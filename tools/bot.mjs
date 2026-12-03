#!/usr/bin/env node
// Stellvertreter-Spieler: spielt einen Wichtel-Link so, wie es ein Mensch im Spiel tun würde – fair,
// also nur mit dem Wissen, das dieser Wichtel selbst hat (eigene gefundene Briefe).
//
//   node tools/bot.mjs play <schlüssel> [<schlüssel> …]        → Tagesrunde spielen
//   node tools/bot.mjs profile <schlüssel> '<traits-json>'       → Steckbrief setzen
//        traits-json: {"beruf":{"cat":"it","text":"…"},"hobby":{…},"genuss":{…},"ort":{…}}
//
// Die Ausgabe nennt keine Wichtel-Namen, nur Link-Endungen. Zeilen mit „AUFGABE:“ brauchen
// menschliche Kreativität (Steckbrief erfinden, Türchen-Plan einreichen) und werden von der Sitzung erledigt.

import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { getDoc, listDocs, patchDoc, commit, autoId } from './fsrest.mjs';

const root = new URL('../', import.meta.url);
const load = rel => import('data:text/javascript,' + encodeURIComponent(readFileSync(new URL(rel, root), 'utf8')));
const { GAME, WICHTEL, TRAITS, WERKSTATT, revealFor, designerFor } = await load('js/config.js');
const { GIFT_BY_ID, giftMatches, pickFittingGift, CATEGORY_BY_ID } = await load('js/catalog.js');

const sha = t => createHash('sha256').update(t).digest('hex');
const idForKey = key => WICHTEL.find(w => w.keyHash === sha(key))?.id;
const tag = key => '…' + key.slice(-3);

// ── Datum (Berlin) ──
const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
  timeZone: GAME.timeZone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23',
}).formatToParts(new Date()).map(p => [p.type, Number(p.value)]));
let realDay = parts.year < GAME.year || (parts.year === GAME.year && parts.month < 12) ? 0 : parts.year > GAME.year ? 25 : Math.min(parts.day, 25);
if (process.env.TAG) realDay = Number(process.env.TAG);
const deliveryDay = realDay, calendarDay = Math.min(realDay, 24);

// ── Räume (nur registrierte) ──
const indexSrc = readFileSync(new URL('js/rooms/index.js', root), 'utf8');
function roomSpots(day) {
  const file = `day${String(day).padStart(2, '0')}.js`;
  if (!indexSrc.includes(file) || !existsSync(new URL('js/rooms/' + file, root))) return null;
  const src = readFileSync(new URL('js/rooms/' + file, root), 'utf8');
  const spots = [];
  for (const m of src.matchAll(/\{\s*id:\s*'([^']+)',\s*kind:\s*'(gift|message|decoy)'(?:,\s*giftId:\s*'([^']+)')?/g)) {
    spots.push({ id: m[1], kind: m[2], giftId: m[3] });
  }
  return spots;
}

// ── Post verteilen (gleiche Logik wie runDeliveries im Spiel) ──
async function runDeliveries() {
  const locks = await listDocs('deliveries');
  let done = 0;
  for (let d = 1; d <= deliveryDay; d++) {
    const lock = locks['day-' + d];
    if (lock?.done) continue;
    if (lock && Date.now() - (lock.claimedAt || 0) < 120000) continue;
    try {
      if (lock) await patchDoc('deliveries/day-' + d, { claimedAt: Date.now(), done: false });
      else await commit([{ create: ['deliveries/day-' + d, { claimedAt: Date.now(), done: false }] }]);
    } catch { continue; } // jemand anderes verteilt gerade
    const [gifts, profiles] = await Promise.all([listDocs('gifts'), listDocs('wichtel')]);
    const queued = Object.entries(gifts).filter(([, g]) => g.status === 'queued').map(([id, g]) => ({ id, ...g }));
    const writes = [];
    for (const w of WICHTEL) {
      const mine = queued.filter(g => g.owner === w.id && g.sentDay < d).sort((a, b) => (a.sentAt || 0) - (b.sentAt || 0));
      if (mine.length) {
        writes.push({ update: ['gifts/' + mine[0].id, { status: 'delivered', deliveredDay: d }] });
        if (mine[0].sendId) writes.push({ update: ['sends/' + mine[0].sendId, { deliveredDay: d }] });
      } else {
        writes.push({ set: ['gifts/' + autoId(), { giftId: pickFittingGift(profiles[w.id]), owner: w.id, status: 'delivered', auto: true, from: 'nordpol', deliveredDay: d, createdAt: Date.now() }] });
      }
    }
    writes.push({ set: ['deliveries/day-' + d, { done: true, claimedAt: Date.now() }] });
    await commit(writes);
    done++;
  }
  return done;
}

// ── Eine Tagesrunde für einen Wichtel ──
async function play(key) {
  const me = idForKey(key);
  if (!me) { console.log(`${tag(key)}: unbekannter Schlüssel`); return; }
  const log = [];
  await patchDoc('wichtel/' + me, { lastSeen: Date.now(), linkTag: key.slice(-3), briefing: true });

  const profiles = await listDocs('wichtel');
  const profile = profiles[me];
  if (!profile?.traits) {
    console.log(`${tag(key)}: AUFGABE: Steckbrief fehlt – erst mit „profile“ setzen, dann erneut spielen.`);
    return;
  }

  // 1) Pakete auspacken
  let gifts = await listDocs('gifts');
  const sends = await listDocs('sends');
  const opened = [];
  for (const [id, g] of Object.entries(gifts)) {
    if (g.owner !== me || g.status !== 'delivered') continue;
    const match = giftMatches(g.giftId, profile);
    const writes = [{ update: ['gifts/' + id, { status: g.auto || match ? 'kept' : 'inventory', openedAt: Date.now() }] }];
    if (!g.auto && g.sendId) {
      writes.push({ update: ['sends/' + g.sendId, { result: match ? 'match' : 'miss' }] });
      if (match) writes.push({ increment: ['wichtel/' + g.from, 'points', GAME.pointsPerCorrectGift] });
    }
    await commit(writes);
    opened.push(`${GIFT_BY_ID[g.giftId]?.name} (${g.auto ? 'vom Nordpol' : match ? 'passt ✔' : 'passt nicht ✘ → in den Sack'})`);
  }
  if (opened.length) log.push(`📬 ${opened.length} Paket(e) ausgepackt: ${opened.join('; ')}`);

  // 2) Räume durchsuchen (heute und verpasste Tage)
  const found = (await getDoc('found/' + me)) || {};
  const items = { ...(found.items || {}) }, msgs = { ...(found.msgs || {}) };
  let newGifts = 0, newLetters = 0;
  const writes = [];
  for (let d = 1; d <= calendarDay; d++) {
    const spots = roomSpots(d);
    if (!spots) continue;
    for (const s of spots) {
      if (s.kind === 'gift' && !items[`d${d}-${s.id}`]) {
        items[`d${d}-${s.id}`] = true; newGifts++;
        writes.push({ set: ['gifts/' + autoId(), { giftId: s.giftId, owner: me, status: 'inventory', foundDay: d, createdAt: Date.now() }] });
      }
      if (s.kind === 'message' && !msgs[d]) { msgs[d] = true; newLetters++; }
    }
  }
  if (writes.length || newLetters) {
    writes.push({ update: ['found/' + me, { items, msgs }] });
    await commit(writes);
  }
  if (newGifts || newLetters) log.push(`🔍 gefunden: ${newGifts} Geschenk(e), ${newLetters} Brief(e)`);

  // 3) Wissen aus den eigenen Briefen
  const known = {}; // wichtelId → Set(Kategorie)
  for (const d of Object.keys(msgs)) {
    const { wichtel, trait } = revealFor(Number(d));
    const cat = profiles[wichtel.id]?.traits?.[trait.id]?.cat;
    if (cat && wichtel.id !== me) (known[wichtel.id] ||= new Set()).add(cat);
  }

  // 4) Verschenken (max. pro Tag), nur Treffer laut eigenem Wissen; ab vollem Sack ein Versuch ins Blaue
  if (calendarDay >= 1 && calendarDay <= 24) {
    gifts = await listDocs('gifts');
    const allSends = Object.values(await listDocs('sends')).filter(s => s.from === me);
    let left = GAME.maxSendsPerDay - allSends.filter(s => s.sentDay === calendarDay).length;
    const sentPairs = new Set(allSends.map(s => s.to + ':' + s.giftId));
    const inv = Object.entries(gifts).filter(([, g]) => g.owner === me && g.status === 'inventory');
    const others = WICHTEL.filter(w => w.id !== me).map(w => w.id);
    const out = [], sentIds = new Set();
    for (const [gid, g] of inv) {
      if (left <= 0) break;
      const tags = GIFT_BY_ID[g.giftId]?.tags || [];
      const to = others.find(o => known[o] && tags.some(t => known[o].has(t)) && !sentPairs.has(o + ':' + g.giftId));
      if (!to) continue;
      await sendGift(me, gid, g, to);
      sentPairs.add(to + ':' + g.giftId); sentIds.add(gid); left--;
      out.push(`${GIFT_BY_ID[g.giftId]?.name} (gezielt)`);
    }
    const remaining = inv.filter(([gid]) => !sentIds.has(gid));
    if (left > 0 && remaining.length >= 5) {
      const [gid, g] = remaining[Math.floor(Math.random() * remaining.length)];
      const choices = others.filter(o => !sentPairs.has(o + ':' + g.giftId));
      const to = choices[Math.floor(Math.random() * choices.length)];
      if (to) { await sendGift(me, gid, g, to); out.push(`${GIFT_BY_ID[g.giftId]?.name} (auf gut Glück)`); }
    }
    if (out.length) log.push(`📤 verschickt: ${out.join('; ')}`);
  }

  // 5) Adventswerkstatt
  for (let d = WERKSTATT.firstDay; d <= 24; d++) {
    if (designerFor(d)?.id !== me) continue;
    const open = calendarDay >= d - 2 && (calendarDay < d - 1 || (calendarDay === d - 1 && parts.hour < WERKSTATT.deadlineHour));
    if (!open) continue;
    const plan = await getDoc('designs/' + d);
    if (plan?.by !== me) console.log(`${tag(key)}: AUFGABE: Türchen-Plan einreichen für Tag ${d} (wichtel-id ${me}, Abgabe ${d - 1}. Dez. ${WERKSTATT.deadlineHour}:00)`);
  }

  const p = (await getDoc('wichtel/' + me)) || {};
  console.log(`${tag(key)}: ${log.length ? log.join(' · ') : 'nichts Neues'} · 👻 ${p.points || 0}`);
}

async function sendGift(me, giftDocId, g, to) {
  const sendId = autoId(), now = Date.now();
  await commit([
    { set: ['sends/' + sendId, { from: me, to, giftId: g.giftId, giftDoc: giftDocId, sentDay: calendarDay, sentAt: now, result: null }] },
    { update: ['gifts/' + giftDocId, { owner: to, status: 'queued', from: me, sendId, sentDay: calendarDay, sentAt: now, auto: false }] },
  ]);
}

// ── Kommandos ──
const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'play') {
  const n = await runDeliveries();
  if (n) console.log(`Post für ${n} Tag(e) verteilt.`);
  for (const key of args) await play(key);
} else if (cmd === 'profile') {
  const [key, json] = args;
  const me = idForKey(key);
  if (!me) throw new Error('unbekannter Schlüssel');
  const traits = JSON.parse(json);
  for (const t of TRAITS) {
    if (!CATEGORY_BY_ID[traits[t.id]?.cat] || CATEGORY_BY_ID[traits[t.id].cat].trait !== t.id) throw new Error(`Ungültige Kategorie für ${t.id}`);
  }
  await patchDoc('wichtel/' + me, { traits, updatedAt: Date.now() });
  console.log(`${tag(key)}: Steckbrief gespeichert.`);
} else {
  console.log('Benutzung: node tools/bot.mjs play <schlüssel…> | profile <schlüssel> <json>');
}
