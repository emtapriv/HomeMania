#!/usr/bin/env node
// Verschickt die Erinnerungen (Web Push). Läuft in GitHub Actions (.github/workflows/reminders.yml).
//   MODE=morning   → 7:30 Uhr: neues Türchen, Berufungen in die Adventswerkstatt
//   MODE=deadline  → 17:00 Uhr: Erinnerung an den Abgabeschluss (nur für den Gestalter)
//   MODE=evening   → 20:00 Uhr: persönliche Türchen-Erinnerung (was ist heute noch offen?)
//   MODE=test      → Testnachricht an alle angemeldeten Geräte
//   MODE=broadcast → Nachrichten der Spielleitung aus der Sammlung broadcast verschicken (alle 5 Minuten)
// Für broadcast zusätzlich ADMIN_KEY (Schlüssel des Spielleiter-Links) zum Prüfen der Signatur.
// Benötigt die Umgebungsvariable VAPID_PRIVATE_KEY (GitHub-Secret).
import { readFileSync, existsSync } from 'node:fs';
import { createHmac } from 'node:crypto';
import webpush from 'web-push';
import { listDocs, deleteDoc, patchDoc } from './fsrest.mjs';

const src = readFileSync(new URL('../js/config.js', import.meta.url), 'utf8');
const { GAME, STATIONS, designerFor } = await import('data:text/javascript,' + encodeURIComponent(src));

const URL_GAME = 'https://emtapriv.github.io/HomeMania/';
function vapid() {
  if (!process.env.VAPID_PRIVATE_KEY) throw new Error('VAPID_PRIVATE_KEY fehlt (GitHub-Secret anlegen)');
  webpush.setVapidDetails(URL_GAME, GAME.vapidPublicKey, process.env.VAPID_PRIVATE_KEY);
}

const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
  timeZone: GAME.timeZone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23',
}).formatToParts(new Date()).map(p => [p.type, Number(p.value)]));
const day = parts.year === GAME.year && parts.month === 12 ? parts.day : 0;
const SCHEDULES = {
  '24 6 1-25 12 *': 'morning', '54 15 1-23 12 *': 'deadline', '54 18 1-24 12 *': 'evening', '*/5 * 1-25 12 *': 'broadcast',
};
const mode = process.env.MODE || SCHEDULES[process.env.SCHEDULE] || (parts.hour < 12 ? 'morning' : 'deadline');
console.log(`Modus ${mode}, Dezembertag ${day}`);

const [subs, designs] = await Promise.all([listDocs('push'), listDocs('designs')]);

// Für die Abend-Erinnerung: Fortschritt jedes Wichtels am heutigen Tag
let evening = null;
if (mode === 'evening' && day >= 1 && day <= 24) {
  const roomFile = new URL(`../js/rooms/day${String(day).padStart(2, '0')}.js`, import.meta.url);
  if (existsSync(roomFile)) {
    const total = (readFileSync(roomFile, 'utf8').match(/kind: 'gift'/g) || []).length;
    const [found, sends, gifts] = await Promise.all([listDocs('found'), listDocs('sends'), listDocs('gifts')]);
    evening = { total, found, sends: Object.values(sends), gifts: Object.values(gifts) };
  }
}

async function sendTo(s, id, msg) {
  try {
    await webpush.sendNotification({ endpoint: s.endpoint, keys: s.keys }, JSON.stringify({ ...msg, url: './' }), { TTL: 6 * 3600 });
    return 'ok';
  } catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) { await deleteDoc('push/' + id); return 'gone'; }
    console.error('Fehler', e.statusCode, e.body || e.message);
    return 'fail';
  }
}

if (mode === 'broadcast') {
  const pending = Object.entries(await listDocs('broadcast')).filter(([, b]) => b.status === 'offen');
  if (!pending.length) { console.log('Keine offenen Nachrichten.'); process.exit(0); }
  if (!process.env.ADMIN_KEY) throw new Error('ADMIN_KEY fehlt (GitHub-Secret anlegen)');
  vapid();
  const profiles = await listDocs('wichtel');
  for (const [bid, b] of pending) {
    const targets = b.targets || ['alle'];
    const expected = createHmac('sha256', process.env.ADMIN_KEY).update(`${b.title}|${b.body}|${b.createdAt}|${targets.join(',')}`).digest('hex');
    if (expected !== b.proof) { await patchDoc('broadcast/' + bid, { status: 'abgelehnt' }); console.log('Abgelehnt (Signatur):', bid); continue; }
    let devices = 0;
    for (const [id, s] of Object.entries(subs)) {
      const tag = profiles[s.wichtel]?.linkTag;
      if (!targets.includes('alle') && !targets.includes(tag)) continue;
      if (await sendTo(s, id, { title: String(b.title).slice(0, 60), body: String(b.body).slice(0, 200), tag: 'leitung-' + bid }) === 'ok') devices++;
    }
    await patchDoc('broadcast/' + bid, { status: 'gesendet', sentAt: Date.now(), devices });
    console.log(`Nachricht ${bid} an ${devices} Gerät(e) gesendet.`);
  }
  process.exit(0);
}
const hasPlan = (d, id) => designs[String(d)]?.by === id;

function messagesFor(wichtel) {
  const out = [];
  if (mode === 'test') {
    out.push({ title: '🧪 Test vom Nordpol', body: 'Wenn du das liest, funktionieren deine Erinnerungen. 🎉', tag: 'test' });
    return out;
  }
  if (mode === 'morning') {
    if (day >= 1 && day <= 24) {
      const st = STATIONS[day];
      out.push({
        title: `🎄 Türchen ${day} ist offen!`,
        body: st ? `In ${st.name} sind Geschenke und ein geheimer Brief versteckt. Die Wichtel-Post war auch schon da 📬`
                 : 'Eine geheime Station wartet mit Geschenken und einem Brief. Die Wichtel-Post war auch schon da 📬',
        tag: 'tuerchen',
      });
    } else if (day === 25) {
      out.push({ title: '🎅 Frohe Weihnachten!', body: 'Die letzte Wichtel-Post ist angekommen – schau, wer die meisten Weihnachtsgeister-Punkte hat.', tag: 'tuerchen' });
    }
    const target = day + 2;
    if (designerFor(target)?.id === wichtel && !hasPlan(target, wichtel)) {
      out.push({ title: '🛠️ Du wurdest in die Adventswerkstatt berufen!', body: `Gestalte Türchen ${target} – Abgabe bis ${target - 1}. Dezember, 20 Uhr. Psst: streng geheim!`, tag: 'werkstatt' });
    }
  }
  if (mode === 'evening' && evening) {
    const f = evening.found[wichtel] || {};
    const got = Object.keys(f.items || {}).filter(k => k.startsWith(`d${day}-`)).length;
    const letter = !!(f.msgs || {})[day];
    const sentToday = evening.sends.filter(x => x.from === wichtel && x.sentDay === day).length;
    const canSend = Math.max(0, GAME.maxSendsPerDay - sentToday);
    const inSack = evening.gifts.filter(g => g.owner === wichtel && g.status === 'inventory').length;
    const unopened = evening.gifts.filter(g => g.owner === wichtel && g.status === 'delivered').length;
    const todo = [];
    if (got < evening.total) todo.push(got === 0 ? `alle ${evening.total} Geschenke sind noch versteckt` : `noch ${evening.total - got} von ${evening.total} Geschenken versteckt`);
    if (!letter) todo.push('der geheime Brief wartet noch');
    if (canSend && inSack) todo.push(`du kannst heute noch ${canSend} Geschenk${canSend > 1 ? 'e' : ''} verschicken`);
    if (unopened) todo.push(`${unopened} Paket${unopened > 1 ? 'e' : ''} ungeöffnet im Briefkasten`);
    if (todo.length) {
      const text = todo.join(', ');
      out.push({ title: `🌙 Türchen ${day}: Abendrunde am Nordpol`, body: text.charAt(0).toUpperCase() + text.slice(1) + '. Um Mitternacht beginnt ein neuer Tag!', tag: 'abend' });
    }
  }
  if (mode === 'deadline') {
    const target = day + 1;
    if (designerFor(target)?.id === wichtel && !hasPlan(target, wichtel)) {
      out.push({ title: '⏰ Noch 3 Stunden in der Adventswerkstatt!', body: `Heute um 20 Uhr ist Abgabeschluss für Türchen ${target}. Sonst bauen die Rentiere frei nach Gusto …`, tag: 'werkstatt' });
    }
  }
  return out;
}

vapid();
let sent = 0, removed = 0, failed = 0;
for (const [id, s] of Object.entries(subs)) {
  for (const msg of messagesFor(s.wichtel)) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: s.keys }, JSON.stringify({ ...msg, url: './' }), { TTL: 6 * 3600 });
      sent++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) { await deleteDoc('push/' + id); removed++; break; }
      failed++; console.error('Fehler', e.statusCode, e.body || e.message);
    }
  }
}
console.log(`Geräte: ${Object.keys(subs).length}, gesendet: ${sent}, abgemeldet entfernt: ${removed}, Fehler: ${failed}`);
