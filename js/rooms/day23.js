// Tag 23 · Mit der Metro durchs weihnachtliche Prag
// Vom Hauptbahnhof geht es mit der U-Bahn zu drei Weihnachtsmärkten: Altstädter Ring (mit Baumstriezel-Stand),
// Platz der Republik und Vyšehrad. Beim Umsteigen muss man die Tür erwischen, die gerade aufgeht.
// Szenen: prag-szenen.js · Netzplan, Fahrten und Türen-Spiel: prag-metro.js
import { buildScenes } from './prag-szenen.js';
import { mountMetro, currentScene } from './prag-metro.js';

export const DAY23 = {
  day: 23,
  title: 'Mit der Metro durchs weihnachtliche Prag',
  intro: 'Der Nordpol-Express hat es geschafft: Endstation Prag! Vom Hauptbahnhof geht es mit der Metro weiter zu drei ' +
    'Weihnachtsmärkten. Am Altstädter Ring duftet es nach Baumstriezel, am Platz der Republik tanzen die Marionetten, und ' +
    'hoch über der Moldau leuchtet der Vyšehrad. Aber Vorsicht beim Umsteigen: Die Türen der Prager U-Bahn warten auf ' +
    'niemanden! Sechs Geschenke und ein geheimer Brief sind über die drei Märkte verteilt.',
  buildSvg: () => buildScenes(currentScene()),
  mount: mountMetro,
  farHint: 'Hier hast du schon alles entdeckt. Steig in die Metro und such auf einem anderen Markt weiter! 🚇',
  spots: [
    { id: 'striezel', kind: 'gift', giftId: 'striezelwalze' },
    { id: 'orloj', kind: 'gift', giftId: 'uhrbausatz' },
    { id: 'theater', kind: 'gift', giftId: 'marionette' },
    { id: 'automat', kind: 'gift', giftId: 'metroled' },
    { id: 'fass', kind: 'gift', giftId: 'pragerschinken' },
    { id: 'kanone', kind: 'gift', giftId: 'moldauspieldose' },
    { id: 'laterne', kind: 'message' },
    { id: 'taube', kind: 'decoy', text: 'Die Bahnhofstaube gurrt: „Immer der Rolltreppe nach, rechts stehen, links gehen!“ Dann klaut sie dir einen Krümel. 🐦🥐' },
    { id: 'gerippe', kind: 'decoy', text: 'Das Gerippe an der Rathausuhr bimmelt: „Memento mori! Und denk an die Plätzchen im Ofen!“ 💀🔔' },
    { id: 'pferd', kind: 'decoy', text: 'Das Kutschpferd schnaubt: „Einmal um den Ring macht drei Möhren. Und einen Baumstriezel, aber ohne Zimt.“ 🐴🥕' },
    { id: 'tram', kind: 'decoy', text: 'Bimmel-bimmel! Die 23 fährt nur bis Heiligabend, dann hat sie keine Nummern mehr übrig. 🚋🎄' },
    { id: 'blaeser', kind: 'decoy', text: 'Die zwei Bläser spielen „Stille Nacht“. So laut, dass die Nacht jetzt offiziell nicht mehr still ist. 🎺🎷' },
    { id: 'karpfen', kind: 'decoy', text: 'Der Weihnachtskarpfen blubbert: „Ich bin Vegetarier, stubenrein und liebe Badewannen. Nimmst du mich mit?“ 🐟🛁' },
    { id: 'fernrohr', kind: 'decoy', text: 'Der Wichtel am Fernrohr flüstert: „Ich kann das Christkind schon sehen! Ach nein. Das ist eine Straßenlaterne.“ 🔭✨' },
  ],
};
