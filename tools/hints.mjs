#!/usr/bin/env node
// Hinweise für das Baumeister-Rätsel pflegen (Firestore: designs/hints)
//   node tools/hints.mjs add <wichtel-id> <türchen> "<hinweis>"   → Hinweis zu einem gebauten Türchen (sichtbar ab dem Folgetag)
//   node tools/hints.mjs count                                    → Anzahl Hinweise pro Wichtel (ohne Inhalt)
import { getDoc, patchDoc } from './fsrest.mjs';

const [cmd, id, door, text] = process.argv.slice(2);
const doc = (await getDoc('designs/hints')) || { lines: {} };
doc.lines ||= {};
if (cmd === 'add') {
  if (!id || !door || !text) throw new Error('Benutzung: add <wichtel-id> <türchen> "<hinweis>"');
  (doc.lines[id] ||= []).push({ text, door: Number(door), fromDay: Number(door) + 1 });
  await patchDoc('designs/hints', { lines: doc.lines });
  console.log('Hinweis gespeichert.');
} else if (cmd === 'count') {
  console.log(Object.entries(doc.lines).map(([k, v]) => `${k}: ${v.length}`).join(', ') || 'keine');
} else {
  console.log('Benutzung: node tools/hints.mjs add|count …');
}
