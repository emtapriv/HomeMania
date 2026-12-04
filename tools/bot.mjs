#!/usr/bin/env node
// Spielknöpfe für Stellvertreter-Spieler. Dieses Werkzeug trifft KEINE Entscheidungen – es macht nur genau das,
// was ein Mensch in der App antippen würde. Was wann getan wird, entscheidet die Claude-Sitzung in ihrer Rolle.
//
//   node tools/bot.mjs status <schlüssel>                       → Was sieht dieser Wichtel gerade? (Sack, Post, Briefe, Raum …)
//   node tools/bot.mjs search <schlüssel> <tag> <versteck>      → ein Versteck im Raum antippen
//   node tools/bot.mjs open   <schlüssel> <paket-id>            → ein Paket aus dem Briefkasten auspacken
//   node tools/bot.mjs send   <schlüssel> <geschenk-id> <empfänger-wichtel-id>   → ein Geschenk verschicken
//   node tools/bot.mjs guess  <schlüssel> <tag> <wichtel-id>     → Baumeister-Rätsel: Tipp abgeben
//   node tools/bot.mjs profile <schlüssel> '<traits-json>'      → Steckbrief setzen/ändern
//        {"beruf":{"cat":"it","text":"…"},"hobby":{…},"genuss":{…},"ort":{…}}
//
// Beim ersten Befehl des Tages wird – wie beim Öffnen der App – die Wichtel-Post verteilt.

import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { getDoc, listDocs, patchDoc, commit, autoId } from './fsrest.mjs';

const root = new URL('../', import.meta.url);
const load = rel => import('data:text/javascript,' + encodeURIComponent(readFileSync(new URL(rel, root), 'utf8')));
const { GAME, WICHTEL, TRAITS, WERKSTATT, FEATURES, revealFor, designerFor } = await load('js/config.js');
const EXPRESS = !!FEATURES?.expressPost;
const { GIFT_BY_ID, giftMatches, pickFittingGift, CATEGORY_BY_ID } = await load('js/catalog.js');
const { candidatesFor, hintFor } = await load('js/guess.js');
const GUESS = !!FEATURES?.designerGuess;

// Baumeister-Rätsel: offene Rätsel für vollständig durchsuchte Türchen
async function openGuesses(me, f) {
  if (!GUESS || today < GAME.guessFromDay) return [];
  const hints = await getDoc('designs/hints');
  const list = [];
  for (let d = WERKSTATT.firstDay; d <= today; d++) {
    const r = room(d);
    if (!r || f.guesses?.[d]) continue;
    const complete = r.spots.every(s => s.kind === 'decoy' || (s.kind === 'gift' ? f.items?.[`d${d}-${s.id}`] : f.msgs?.[d]));
    if (!complete) continue;
    const expected = designerFor(d)?.id;
    const plan = await getDoc('designs/' + d);
    if (plan?.by !== expected || expected === me) continue;
    list.push({ day: d, suspects: candidatesFor(WICHTEL, me, d, expected).map(id => ({ id, hint: hintFor(hints, id, d, today, me) })) });
  }
  return list;
}

async function guess(me, day, pick) {
  const f = (await getDoc('found/' + me)) || {};
  const open = (await openGuesses(me, f)).find(g => g.day === day);
  if (!open) return console.log('Für dieses Türchen gibt es gerade kein offenes Rätsel.');
  if (!open.suspects.some(s => s.id === pick)) return console.log('Das ist keiner der drei Verdächtigen.');
  const correct = pick === designerFor(day)?.id;
  const guesses = { ...(f.guesses || {}), [day]: { pick, correct, at: Date.now() } };
  await commit([
    { update: ['found/' + me, { guesses }] },
    ...(correct ? [{ increment: ['wichtel/' + me, 'points', GAME.guessPoints] }] : []),
  ]);
  console.log(correct ? `🎉 Richtig getippt! +${GAME.guessPoints} 👻` : `😅 ${W[pick].name} schüttelt den Kopf: „Ich war's nicht!“`);
}
const W = Object.fromEntries(WICHTEL.map(w => [w.id, w]));

const sha = t => createHash('sha256').update(t).digest('hex');
const idForKey = key => WICHTEL.find(w => w.keyHash === sha(key))?.id;

const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
  timeZone: GAME.timeZone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23',
}).formatToParts(new Date()).map(p => [p.type, Number(p.value)]));
let realDay = parts.year < GAME.year || (parts.year === GAME.year && parts.month < 12) ? 0 : parts.year > GAME.year ? 25 : Math.min(parts.day, 25);
if (process.env.TAG) realDay = Number(process.env.TAG);
const deliveryDay = realDay, today = Math.min(realDay, 24);

const indexSrc = readFileSync(new URL('js/rooms/index.js', root), 'utf8');
function room(day) {
  const file = `day${String(day).padStart(2, '0')}.js`;
  if (!indexSrc.includes(file) || !existsSync(new URL('js/rooms/' + file, root))) return null;
  const src = readFileSync(new URL('js/rooms/' + file, root), 'utf8');
  const title = (src.match(/title:\s*'([^']+)'/) || [])[1] || '';
  const spots = [...src.matchAll(/\{\s*id:\s*'([^']+)',\s*kind:\s*'(gift|message|decoy)'(?:,\s*giftId:\s*'([^']+)')?(?:,\s*text:\s*'((?:[^'\\]|\\.)*)')?/g)]
    .map(m => ({ id: m[1], kind: m[2], giftId: m[3], text: m[4] }));
  return { title, spots };
}

async function runDeliveries() {
  const locks = await listDocs('deliveries');
  for (let d = 1; d <= deliveryDay; d++) {
    const lock = locks['day-' + d];
    if (lock?.done || (lock && Date.now() - (lock.claimedAt || 0) < 120000)) continue;
    try {
      if (lock) await patchDoc('deliveries/day-' + d, { claimedAt: Date.now(), done: false });
      else await commit([{ create: ['deliveries/day-' + d, { claimedAt: Date.now(), done: false }] }]);
    } catch { continue; }
    const [gifts, profiles] = await Promise.all([listDocs('gifts'), listDocs('wichtel')]);
    const queued = Object.entries(gifts).filter(([, g]) => g.status === 'queued').map(([id, g]) => ({ id, ...g }));
    const writes = [];
    for (const w of WICHTEL) {
      const mine = queued.filter(g => g.owner === w.id && g.sentDay < d).sort((a, b) => (a.sentAt || 0) - (b.sentAt || 0));
      if (mine.length) {
        for (const g of EXPRESS ? mine : mine.slice(0, 1)) {
          writes.push({ update: ['gifts/' + g.id, { status: 'delivered', deliveredDay: d }] });
          if (g.sendId) writes.push({ update: ['sends/' + g.sendId, { deliveredDay: d }] });
        }
      } else {
        writes.push({ set: ['gifts/' + autoId(), { giftId: pickFittingGift(profiles[w.id]), owner: w.id, status: 'delivered', auto: true, from: 'nordpol', deliveredDay: d, createdAt: Date.now() }] });
      }
    }
    writes.push({ set: ['deliveries/day-' + d, { done: true, claimedAt: Date.now() }] });
    await commit(writes);
  }
  if (EXPRESS) {
    const late = Object.entries(await listDocs('gifts')).filter(([, g]) => g.status === 'queued' && g.sentDay < deliveryDay);
    if (late.length) await commit(late.flatMap(([id, g]) => [
      { update: ['gifts/' + id, { status: 'delivered', deliveredDay: deliveryDay }] },
      ...(g.sendId ? [{ update: ['sends/' + g.sendId, { deliveredDay: deliveryDay }] }] : []),
    ]));
  }
}

function catLabel(c) { const x = CATEGORY_BY_ID[c]; return x ? `${x.icon} ${x.label}` : c; }

async function status(key, me) {
  const [profiles, gifts, sends, found] = await Promise.all([listDocs('wichtel'), listDocs('gifts'), listDocs('sends'), getDoc('found/' + me)]);
  const p = profiles[me] || {};
  const f = found || {};
  const out = [];
  out.push(`=== Du bist ${W[me].name} (wichtel-id ${me}, Link …${key.slice(-3)}) · heute ist der ${today}. Dezember · deine Punkte: ${p.points || 0} 👻`);
  out.push(`Dein Steckbrief: ${p.traits ? TRAITS.map(t => `${t.label}: ${catLabel(p.traits[t.id]?.cat)} „${p.traits[t.id]?.text || ''}“`).join(' | ') : 'FEHLT'}`);

  out.push('\n--- Briefkasten (ungeöffnete Pakete) ---');
  const mail = Object.entries(gifts).filter(([, g]) => g.owner === me && g.status === 'delivered');
  out.push(mail.length ? mail.map(([id, g]) => `  paket ${id} · angekommen am ${g.deliveredDay}. Dez. · ${g.auto ? 'vom Nordpol' : 'von ???'}`).join('\n') : '  (leer)');

  out.push('\n--- Dein Sack (verschenkbar) ---');
  const sack = Object.entries(gifts).filter(([, g]) => g.owner === me && g.status === 'inventory');
  out.push(sack.length ? sack.map(([id, g]) => `  geschenk ${id} · ${GIFT_BY_ID[g.giftId]?.icon} ${GIFT_BY_ID[g.giftId]?.name}${g.openedAt ? ' (wurde dir geschenkt, passte nicht)' : ''}`).join('\n') : '  (leer)');
  const kept = Object.values(gifts).filter(g => g.owner === me && g.status === 'kept');
  if (kept.length) out.push(`Gabentisch: ${kept.map(g => GIFT_BY_ID[g.giftId]?.name).join(', ')}`);

  const mySends = Object.values(sends).filter(s => s.from === me).sort((a, b) => a.sentAt - b.sentAt);
  const todaySends = mySends.filter(s => s.sentDay === today).length;
  out.push(`\n--- Verschickt (heute ${todaySends} von max. ${GAME.maxSendsPerDay}) ---`);
  out.push(mySends.length ? mySends.map(s => `  ${s.sentDay}. Dez.: ${GIFT_BY_ID[s.giftId]?.name} → ${W[s.to]?.name} · ${s.result === 'match' ? '✔ passte' : s.result === 'miss' ? '✘ passte nicht' : s.deliveredDay ? 'zugestellt, noch nicht ausgepackt' : 'unterwegs'}`).join('\n') : '  (noch nichts)');

  out.push('\n--- Gefundene geheime Briefe (dein Wissen über die anderen) ---');
  const days = Object.keys(f.msgs || {}).map(Number).sort((a, b) => a - b);
  out.push(days.length ? days.map(d => {
    const { wichtel, trait } = revealFor(d);
    const t = profiles[wichtel.id]?.traits?.[trait.id];
    return `  Brief vom ${d}. Dez.: ${wichtel.name} – ${trait.label}: ${t?.cat ? `${catLabel(t.cat)} „${t.text || ''}“` : '(noch nicht ausgefüllt)'}`;
  }).join('\n') : '  (noch keine)');

  out.push('\n--- Mitspieler (Empfänger-IDs) und Rangliste ---');
  out.push(WICHTEL.filter(w => w.id !== me).map(w => `  ${w.id} = ${w.name} · ${profiles[w.id]?.points || 0} 👻`).join('\n'));

  out.push('\n--- Tagesräume ---');
  for (let d = 1; d <= today; d++) {
    const r = room(d);
    if (!r) { out.push(`  Tag ${d}: (noch im Bau)`); continue; }
    const spots = r.spots.map(s => {
      const done = (s.kind === 'gift' && f.items?.[`d${d}-${s.id}`]) || (s.kind === 'message' && f.msgs?.[d]);
      return done ? `${s.id} ✓` : s.id;
    });
    const gotG = r.spots.filter(s => s.kind === 'gift' && f.items?.[`d${d}-${s.id}`]).length;
    out.push(`  Tag ${d} „${r.title}“ – ${gotG}/${r.spots.filter(s => s.kind === 'gift').length} Geschenke, Brief ${f.msgs?.[d] ? 'gefunden' : 'nicht gefunden'} · Verstecke zum Antippen: ${spots.join(', ')}`);
  }

  const riddles = await openGuesses(me, f);
  if (riddles.length) {
    out.push('\n--- Baumeister-Rätsel (wer hat das Türchen gebaut? ein Tipp pro Türchen) ---');
    for (const r of riddles) out.push(`  Türchen ${r.day}: ${r.suspects.map(s => `${s.id} = ${W[s.id].name} sagt „${s.hint}“`).join(' | ')}`);
  }

  out.push('\n--- Adventswerkstatt ---');
  let any = false;
  for (let d = WERKSTATT.firstDay; d <= 24; d++) {
    if (designerFor(d)?.id !== me) continue;
    const open = today >= d - 2 && (today < d - 1 || (today === d - 1 && parts.hour < WERKSTATT.deadlineHour));
    const plan = await getDoc('designs/' + d);
    if (open) { any = true; out.push(`  BERUFEN für Türchen ${d} (Abgabe ${d - 1}. Dez., ${WERKSTATT.deadlineHour}:00) · Plan ${plan?.by === me ? 'eingereicht' : 'FEHLT'}`); }
  }
  if (!any) out.push('  gerade kein offener Auftrag');
  console.log(out.join('\n'));
}

async function search(me, day, spotId) {
  if (day > today) return console.log('Dieses Türchen ist noch zu.');
  const r = room(day);
  const s = r?.spots.find(x => x.id === spotId);
  if (!s) return console.log('Dort gibt es nichts zum Antippen.');
  const f = (await getDoc('found/' + me)) || {};
  const items = { ...(f.items || {}) }, msgs = { ...(f.msgs || {}) };
  if (s.kind === 'decoy') return console.log(`Ablenkung: ${s.text?.replace(/\\'/g, "'") || 'Hier ist nichts.'}`);
  if (s.kind === 'message') {
    if (msgs[day]) return console.log('Den Brief hast du schon.');
    msgs[day] = true;
    await patchDoc('found/' + me, { items, msgs });
    const { wichtel, trait } = revealFor(day);
    const t = (await getDoc('wichtel/' + wichtel.id))?.traits?.[trait.id];
    return console.log(`✉️ Geheimer Brief gefunden! ${wichtel.name} – ${trait.label}: ${t?.cat ? `${catLabel(t.cat)} „${t.text || ''}“` : '(noch nicht ausgefüllt)'}`);
  }
  const k = `d${day}-${s.id}`;
  if (items[k]) return console.log('Hier hast du schon alles gefunden.');
  items[k] = true;
  await commit([
    { set: ['gifts/' + autoId(), { giftId: s.giftId, owner: me, status: 'inventory', foundDay: day, createdAt: Date.now() }] },
    { update: ['found/' + me, { items, msgs }] },
  ]);
  console.log(`🎁 Gefunden: ${GIFT_BY_ID[s.giftId]?.icon} ${GIFT_BY_ID[s.giftId]?.name}`);
}

async function open(me, id) {
  const g = await getDoc('gifts/' + id);
  if (!g || g.owner !== me || g.status !== 'delivered') return console.log('Dieses Paket liegt nicht in deinem Briefkasten.');
  const profile = await getDoc('wichtel/' + me);
  const match = giftMatches(g.giftId, profile);
  const writes = [{ update: ['gifts/' + id, { status: g.auto || match ? 'kept' : 'inventory', openedAt: Date.now() }] }];
  if (!g.auto && g.sendId) {
    writes.push({ update: ['sends/' + g.sendId, { result: match ? 'match' : 'miss' }] });
    if (match) writes.push({ increment: ['wichtel/' + g.from, 'points', GAME.pointsPerCorrectGift] });
  }
  await commit(writes);
  const name = `${GIFT_BY_ID[g.giftId]?.icon} ${GIFT_BY_ID[g.giftId]?.name}`;
  console.log(g.auto ? `Ein Gruß vom Nordpol: ${name} – auf den Gabentisch.` : match ? `${name} – passt perfekt! Der Absender bekommt Punkte.` : `${name} – passt nicht so recht. Liegt jetzt in deinem Sack zum Weiterverschenken.`);
}

async function send(me, id, to) {
  if (today < 1 || today > 24) return console.log('Verschicken geht nur vom 1. bis 24. Dezember.');
  if (to === me || !W[to]) return console.log('Ungültiger Empfänger.');
  const g = await getDoc('gifts/' + id);
  if (!g || g.owner !== me || g.status !== 'inventory') return console.log('Dieses Geschenk ist nicht in deinem Sack.');
  const n = Object.values(await listDocs('sends')).filter(s => s.from === me && s.sentDay === today).length;
  if (n >= GAME.maxSendsPerDay) return console.log('Für heute ist dein Postkontingent aufgebraucht.');
  const sendId = autoId(), now = Date.now();
  await commit([
    { set: ['sends/' + sendId, { from: me, to, giftId: g.giftId, giftDoc: id, sentDay: today, sentAt: now, result: null }] },
    { update: ['gifts/' + id, { owner: to, status: 'queued', from: me, sendId, sentDay: today, sentAt: now, auto: false }] },
  ]);
  console.log(`📮 ${GIFT_BY_ID[g.giftId]?.name} geht an ${W[to].name} – Ankunft morgen früh.`);
}

const [cmd, key, ...args] = process.argv.slice(2);
const me = key && idForKey(key);
if (!me) { console.log('Benutzung: node tools/bot.mjs status|search|open|send|profile <schlüssel> …'); process.exit(1); }
await patchDoc('wichtel/' + me, { lastSeen: Date.now(), linkTag: key.slice(-3), briefing: true });
await runDeliveries();
if (cmd === 'status') await status(key, me);
else if (cmd === 'search') await search(me, Number(args[0]), args[1]);
else if (cmd === 'open') await open(me, args[0]);
else if (cmd === 'send') await send(me, args[0], args[1]);
else if (cmd === 'guess') await guess(me, Number(args[0]), args[1]);
else if (cmd === 'profile') {
  const traits = JSON.parse(args[0]);
  for (const t of TRAITS) if (CATEGORY_BY_ID[traits[t.id]?.cat]?.trait !== t.id) throw new Error(`Ungültige Kategorie für ${t.id}`);
  await patchDoc('wichtel/' + me, { traits, updatedAt: Date.now() });
  console.log('Steckbrief gespeichert.');
} else console.log('Unbekannter Befehl.');
