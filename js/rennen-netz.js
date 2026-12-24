// Startraum und Mehrspielerrennen: wer ist online, wer wartet, wer fährt gerade wo?
//
// Gäste (Link ?gast) nehmen genauso teil, ihre Kennung beginnt mit gast-.
// Jeder schreibt nur sein eigenes Dokument designs/rennen-<id>:
//   { rennen: true, v, seen, phase: '' | 'raum' | 'rennen', pick, start: { id, seed, laps, who, course }, race: { id, s, d, v, ev, done } }
// Angezeigt werden nie Wichtel-Namen, sonst verriete ein gemeinsames Rennen im selben Zimmer, wer wer ist.
//
// Sparsam mit dem Tageskontingent der kostenlosen Datenbank: Lebenszeichen nur alle 90 Sekunden (im Startraum alle 25),
// im Rennen etwa ein Stand pro Sekunde. Dazwischen rechnet jedes Gerät die anderen Schlitten selbst weiter.

import { SECTIONS } from './dash-strecke.js';

// Geräte mit einer älteren Fassung kennen die Strecken nicht und fahren deshalb nicht mit. Bei Änderungen an Strecke
// oder Startsignal erhöhen.
const VERSION = 2;
const BEAT = 90000, BEAT_ROOM = 25000;

const SECTION_IDS = Object.keys(SECTIONS);

export function createNet(store, me, { bots = 0 } = {}) {
  const subs = new Set();
  const practice = Array.from({ length: bots }, (_, i) => ({ id: `bot${i + 1}`, bot: true, phase: 'raum', v: VERSION, pick: SECTION_IDS[Math.floor(Math.random() * SECTION_IDS.length)] }));
  let peers = [], phase = '', pick = '', last = 0;
  const put = data => {
    last = Date.now();
    return store.putRace(me, { rennen: true, v: VERSION, seen: Date.now(), phase, pick, ...data }).catch(e => console.warn('Startraum:', e));
  };
  const emit = () => { for (const f of subs) f(); };
  const stop = store.watchRace(list => { peers = list.filter(p => p.id !== me); emit(); }, e => console.warn('Startraum:', e));
  const fresh = ms => peers.filter(p => Math.abs(Date.now() - (p.seen || 0)) < ms);
  const timer = setInterval(() => {
    if (!document.hidden && phase !== 'rennen' && Date.now() - last > (phase ? BEAT_ROOM : BEAT) - 2000) put({});
    emit(); // Abgelaufene Mitspieler verschwinden auch ohne neue Nachricht
  }, 12000);
  const seen = () => { if (document.hidden) put({ seen: 0, phase: '' }); else put({}); };
  const gone = () => put({ seen: 0, phase: '' });
  document.addEventListener('visibilitychange', seen);
  window.addEventListener('pagehide', gone);
  put({ start: null, race: null });

  return {
    me,
    /** Andere Wichtel, die das Spiel gerade offen haben */
    online: () => [...practice, ...fresh(BEAT * 2 + 20000)],
    /** Andere Wichtel im Startraum */
    room: () => [...practice, ...fresh(BEAT_ROOM * 2 + 20000).filter(p => p.phase === 'raum' && p.v === VERSION)],
    /** Wartet jemand mit einer älteren Fassung der Seite? */
    outdated: () => fresh(BEAT_ROOM * 2 + 20000).some(p => p.phase === 'raum' && p.v !== VERSION),
    /** Gewünschter Streckenabschnitt, '' = Zufall */
    setPick(p) { if (p !== pick) { pick = p; put({}); } },
    peers: () => peers,
    setPhase(p) { if (p !== phase) { phase = p; put({}); } },
    send: put,
    onChange(f) { subs.add(f); return () => subs.delete(f); },
    end() { clearInterval(timer); stop(); document.removeEventListener('visibilitychange', seen); window.removeEventListener('pagehide', gone); put({ seen: 0, phase: '' }); },
  };
}
