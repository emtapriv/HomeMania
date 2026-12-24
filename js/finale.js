// Rechenregeln für den Zielraum (ohne Imports und ohne Oberfläche)

// Rangliste mit geteilten Plätzen: gleiche Punktzahl = gleicher Platz, der nächste Platz wird übersprungen.
export function podium(wichtel, profiles) {
  const list = wichtel.map(w => ({ w, points: profiles?.[w.id]?.points || 0 })).sort((a, b) => b.points - a.points);
  return list.map(x => ({ ...x, place: 1 + list.filter(y => y.points > x.points).length }));
}

// Tipps auswerten: { right, total }. Gezählt werden nur Wichtel, deren Name bekannt ist, nie der eigene.
export function whoSolved(wer, map, me) {
  const ids = Object.keys(map || {}).filter(id => id !== me);
  return { right: ids.filter(id => wer?.[id] && wer[id] === map[id].pid).length, total: ids.length };
}

// Doppelt vergebene Namen
export function doubleNames(wer) {
  const used = Object.values(wer).filter(Boolean);
  return used.filter((pid, i) => used.indexOf(pid) !== i);
}
