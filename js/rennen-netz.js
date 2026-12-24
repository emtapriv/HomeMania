// Startraum und Mehrspielerrennen: wer ist online, wer wartet, wer fährt gerade wo?
//
// Gäste (Link ?gast) nehmen genauso teil, ihre Kennung beginnt mit gast-.
// Jeder schreibt nur sein eigenes Dokument designs/rennen-<id>:
//   { rennen: true, seen, phase: '' | 'raum' | 'rennen', start: { id, seed, laps, who }, race: { id, s, d, v, ev, done } }
// Angezeigt werden nie Wichtel-Namen, sonst verriete ein gemeinsames Rennen im selben Zimmer, wer wer ist.
//
// Sparsam mit dem Tageskontingent der kostenlosen Datenbank: Lebenszeichen nur alle 90 Sekunden (im Startraum alle 25),
// im Rennen etwa ein Stand pro Sekunde. Dazwischen rechnet jedes Gerät die anderen Schlitten selbst weiter.

const BEAT = 90000, BEAT_ROOM = 25000;

export function createNet(store, me, { bots = 0 } = {}) {
  const subs = new Set();
  const practice = Array.from({ length: bots }, (_, i) => ({ id: `bot${i + 1}`, bot: true, phase: 'raum' }));
  let peers = [], phase = '', last = 0;
  const put = data => {
    last = Date.now();
    return store.putRace(me, { rennen: true, seen: Date.now(), phase, ...data }).catch(e => console.warn('Startraum:', e));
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
    room: () => [...practice, ...fresh(BEAT_ROOM * 2 + 20000).filter(p => p.phase === 'raum')],
    peers: () => peers,
    setPhase(p) { if (p !== phase) { phase = p; put({}); } },
    send: put,
    onChange(f) { subs.add(f); return () => subs.delete(f); },
    end() { clearInterval(timer); stop(); document.removeEventListener('visibilitychange', seen); window.removeEventListener('pagehide', gone); put({ seen: 0, phase: '' }); },
  };
}
