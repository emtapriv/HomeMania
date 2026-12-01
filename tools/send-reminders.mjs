#!/usr/bin/env node
// Verschickt die Erinnerungen (Web Push). Läuft in GitHub Actions (.github/workflows/reminders.yml).
//   MODE=morning   → 7:30 Uhr: neues Türchen, Berufungen in die Adventswerkstatt
//   MODE=deadline  → 17:00 Uhr: Erinnerung an den Abgabeschluss (nur für den Gestalter)
//   MODE=test      → Testnachricht an alle angemeldeten Geräte
// Benötigt die Umgebungsvariable VAPID_PRIVATE_KEY (GitHub-Secret).
import { readFileSync } from 'node:fs';
import webpush from 'web-push';
import { listDocs, deleteDoc } from './fsrest.mjs';

const src = readFileSync(new URL('../js/config.js', import.meta.url), 'utf8');
const { GAME, STATIONS, designerFor } = await import('data:text/javascript,' + encodeURIComponent(src));

const URL_GAME = 'https://emtapriv.github.io/HomeMania/';
if (!process.env.VAPID_PRIVATE_KEY) throw new Error('VAPID_PRIVATE_KEY fehlt (GitHub-Secret anlegen)');
webpush.setVapidDetails(URL_GAME, GAME.vapidPublicKey, process.env.VAPID_PRIVATE_KEY);

const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
  timeZone: GAME.timeZone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23',
}).formatToParts(new Date()).map(p => [p.type, Number(p.value)]));
const day = parts.year === GAME.year && parts.month === 12 ? parts.day : 0;
const mode = process.env.MODE || (parts.hour < 12 ? 'morning' : 'deadline');
console.log(`Modus ${mode}, Dezembertag ${day}`);

const [subs, designs] = await Promise.all([listDocs('push'), listDocs('designs')]);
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
  if (mode === 'deadline') {
    const target = day + 1;
    if (designerFor(target)?.id === wichtel && !hasPlan(target, wichtel)) {
      out.push({ title: '⏰ Noch 3 Stunden in der Adventswerkstatt!', body: `Heute um 20 Uhr ist Abgabeschluss für Türchen ${target}. Sonst bauen die Rentiere frei nach Gusto …`, tag: 'werkstatt' });
    }
  }
  return out;
}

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
