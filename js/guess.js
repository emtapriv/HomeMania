// Baumeister-Rätsel: Wer hat dieses Türchen gestaltet? (ohne Imports, damit es auch in Node nutzbar ist)
// Hinweise liegen in Firestore unter designs/hints: { lines: { <wichtelId>: [{ text, fromDay, door }] } }
//   fromDay: ab welchem Tag der Hinweis gezeigt werden darf · door: zu welchem Türchen er gehört (wird bei diesem Türchen nie gezeigt)

function seeded(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}

// Drei Verdächtige: der echte Gestalter + zwei andere, nie der Rater selbst. Für jeden Spieler und Tag stabil.
export function candidatesFor(wichtel, me, day, designer) {
  const rnd = seeded(`${me}:${day}`);
  const others = wichtel.map(w => w.id).filter(id => id !== me && id !== designer);
  for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [others[i], others[j]] = [others[j], others[i]]; }
  const list = [designer, others[0], others[1]];
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}

// Ersatz-Hinweise, falls (noch) keine geschrieben wurden – bewusst vage
const FALLBACK = [
  'Ich sag nur: Gemütlichkeit ist kein Zufall.',
  'Bei mir muss ein Raum vor allem eins: Geschichten erzählen.',
  'Ein bisschen Chaos gehört für mich zur Einrichtung dazu.',
  'Ich achte immer auf das Licht – der Rest ergibt sich.',
];

export function hintFor(hints, wichtelId, day, today, me) {
  const lines = (hints?.lines?.[wichtelId] || []).filter(l => (l.fromDay || 0) <= today && Number(l.door) !== Number(day));
  const rnd = seeded(`${me}:${day}:${wichtelId}`);
  const pool = lines.length ? lines.map(l => l.text) : FALLBACK;
  return pool[Math.floor(rnd() * pool.length)];
}
