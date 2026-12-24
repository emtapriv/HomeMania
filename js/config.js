// ─────────────────────────────────────────────────────────────
//  Wichtel-Advent · zentrale Spiel-Konfiguration
//  Namen, Farben und Geschichten der Wichtel kannst du frei ändern.
// ─────────────────────────────────────────────────────────────

export const GAME = {
  title: 'Wichtel-Advent',
  year: 2026,
  timeZone: 'Europe/Berlin',
  pointsPerCorrectGift: 10,   // Weihnachtsgeister-Punkte für ein passendes Geschenk
  maxSendsPerDay: 3,          // so viele Geschenke darf jeder Wichtel pro Tag verschicken
  // Tag per URL-Parameter ?tag=N vorspulen (nur zum Testen; im Demo-Modus immer erlaubt)
  allowDayOverride: false,
  guessPoints: 5,         // Punkte für den richtig erratenen Türchen-Gestalter
  guessFromDay: 5,        // im echten Spiel erst ab diesem Dezembertag (Demo: immer)
  // Schlusssprint: Wichtel-Dash und Zielraum öffnen sich zu diesem Zeitpunkt (Demo: sobald Tag 24 eingestellt ist)
  finaleFrom: '2026-12-24T12:20:00+01:00',
  // Punktestufen im Rennen: je Stufe einmalig ein Extra-Geschenk samt Extra-Briefmarke
  dashMilestones: [1000, 2500, 4500],
  dashTunes: { '3ga': 'nussknacker' }, // Link-Endung (wie in der Leitung angezeigt) → feste Melodie im Wichtel-Dash
  // Spielleitungs-Übersicht: SHA-256 von 'admin:' + Schlüssel des Spielleiter-Links (verrät nicht, welcher Wichtel es ist)
  // Öffentlicher Absender-Schlüssel für Erinnerungen (Web Push / VAPID), erzeugt mit tools/erinnerungs-schluessel.html.
  // Der private Teil liegt nur als GitHub-Secret VAPID_PRIVATE_KEY.
  vapidPublicKey: 'BMJjk8xvJgXq8gKmg_EGYUw5PI_7LR90xPQoABUdU5sQvnmFQ0pX0sFNact2ztKcsN07b1ZSK60r4gdHdiJUT9I',
  adminKeyHash: '1e2b426a32ffe6b0b33130be18081ff77765a636a5d355e89d533dcb74961a7f',
};

// keyHash = SHA-256 des geheimen Schlüssels aus dem persönlichen Link (?w=SCHLÜSSEL).
// Neue Schlüssel erzeugst du mit tools/neue-links.html
export const WICHTEL = [
  {
    id: 'tannenzapf', name: 'Tannenzapf', hat: '#c8102e', beard: '#f4efe6', extra: 'glasses',
    keyHash: '2c1b92e0bf28e3c631da9a9751d01b48750effade5d6a27ece670cff5384cfb9',
    story: 'Tannenzapf wohnt seit dreihundert Wintern in einem hohlen Fichtenstamm am Rand des Nordwalds. ' +
      'Man sagt, Tannenzapf könne am Knacken des Holzes hören, ob es morgen schneit – und liege damit fast nie daneben.',
  },
  {
    id: 'zimtstern', name: 'Zimtstern', hat: '#1f7a4d', beard: '#e9dcc7', extra: 'scarf',
    keyHash: 'a909627a23bef2104e50e3b83eb5c85707ed29d60b614994672696e5b7d821b7',
    story: 'Zimtstern kam als Findelkind in einer Plätzchendose an den Nordpol und duftet bis heute leicht nach Weihnachtsbäckerei. ' +
      'Niemand weiß genau, woher Zimtstern stammt – vielleicht verraten es die Briefe.',
  },
  {
    id: 'gluehwurm', name: 'Glühwürmchen', hat: '#e0a100', beard: '#f7f3ea', extra: 'lantern',
    keyHash: 'cc8ff62c01badd68e2fd3633db3c8f24923451debb740583ab251cc86198c4ae',
    story: 'Glühwürmchen trägt immer eine kleine Laterne und ist zuständig dafür, dass in der langen Polarnacht niemand den Heimweg verliert. ' +
      'Ein Gerücht besagt, die Laterne sei ein Geschenk der Nordlichter.',
  },
  {
    id: 'schneeflocke', name: 'Schneeflocke', hat: '#2b6cb0', beard: '#ffffff', extra: 'earmuffs',
    keyHash: '5582fc0d53da93abedffa2e1c8d071d49488f97dfdeb751cda25d8ac83df8a46',
    story: 'Schneeflocke war früher Briefträger-Wichtel und kennt jeden Schornstein zwischen Lappland und Lindau. ' +
      'Seit einem Sturz in einen Schneeberg trägt Schneeflocke stets plüschige Ohrenschützer.',
  },
  {
    id: 'lebkuchen', name: 'Lebkuchen', hat: '#8b4513', beard: '#efe3cf', extra: 'apron',
    keyHash: '28cc03f35cd93f5fedc06c6b1a8d92edddf121998563d110dd590f99d99bd005',
    story: 'Lebkuchen hütet das geheime Rezeptbuch der Wichtelküche – ein Buch, das sich nur öffnet, wenn man ihm ein Lied vorsingt. ' +
      'Was Lebkuchen außerhalb der Küche treibt, ist ein gut gehütetes Geheimnis.',
  },
  {
    id: 'mistelzweig', name: 'Mistelzweig', hat: '#7b2d8b', beard: '#f2ece0', extra: 'bell',
    keyHash: '12b0def2fb34ab739b5f0d983539e05b964672e8e8ef15890dbdf5af71f3d99d',
    story: 'Mistelzweig hat ein Glöckchen an der Mütze, damit man immer hört, wenn Mistelzweig sich anschleicht. ' +
      'Geholfen hat es wenig – Mistelzweig ist der beste Versteckspieler des ganzen Nordpols.',
  },
];

// Die Türchen als Stationen auf der Karte. Neue Stationen einfach ergänzen:
// Tag: { name, lat, lon, offset? }  offset = [dx, dy] verschiebt das Häuschen, wenn Orte zu nah beieinander liegen
//                                   (Koordinaten z. B. aus Google Maps: Rechtsklick → Koordinaten kopieren)
// Die Karte zeigt Allgäu, Bodensee und Ostschweiz (ca. lon 8.8–11.0, lat 47.2–48.0).
export const STATIONS = Object.fromEntries(Object.entries({
  1: { name: 'Biessenhofen', lat: 47.8336, lon: 10.6372 },
  2: { name: 'Arbon', lat: 47.5161, lon: 9.4334, offset: [90, -40] },
  3: { name: 'St. Gallen', lat: 47.4245, lon: 9.3767, offset: [-110, 40] },
  4: { name: 'Bodensee', lat: 47.61, lon: 9.36 },
  5: { name: 'Luxburg (Egnach)', lat: 47.548, lon: 9.392, offset: [-130, 20] },
  6: { name: 'Hochgrat', lat: 47.4925, lon: 10.0731 },
  7: { name: 'Island', lat: 64.1466, lon: -21.9426 }, // Reykjavík – außerhalb der Region → Flugzeug-Sprung
  8: { name: 'Lindau', lat: 47.5459, lon: 9.6844, offset: [60, -30] },
  9: { name: 'Lindauer Hafen', lat: 47.5432, lon: 9.6847, offset: [40, 110] },
  10: { name: 'Alpsee (Schwangau)', lat: 47.5562, lon: 10.7343 },
  11: { name: 'Kempten', lat: 47.7267, lon: 10.3139 },
  12: { name: 'Hoher Ifen (Kleinwalsertal)', lat: 47.3542, lon: 10.1056 },
  13: { name: 'Breitachklamm (Oberstdorf)', lat: 47.3858, lon: 10.2476, offset: [70, -30] },
  14: { name: 'Ottobeuren', lat: 47.9414, lon: 10.2994 },
  15: { name: 'Romanshorn', lat: 47.5656, lon: 9.3794, offset: [-140, -100] },
  16: { name: 'Forsthaus bei Isny', lat: 47.6930, lon: 10.0396 },
  17: { name: 'Wangen im Allgäu', lat: 47.6858, lon: 9.8339 },
  18: { name: 'Säntis (Appenzellerland)', lat: 47.2494, lon: 9.3433 },
  19: { name: 'Connemara (Irland)', lat: 53.4888, lon: -10.0197 }, // Clifden – außerhalb der Region → Flugzeug-Sprung
  20: { name: 'Ravensburg', lat: 47.7816, lon: 9.6114 },
  21: { name: 'Strandbad Rorschach', lat: 47.4783, lon: 9.4919, offset: [0, 90] },
  22: { name: 'Bahnhof Immenstadt', lat: 47.5594, lon: 10.2186 },
  23: { name: 'Prag', lat: 50.0755, lon: 14.4378 }, // außerhalb der Region → Flugzeug-Sprung
  24: { name: 'Rovaniemi (Polarkreis)', lat: 66.5436, lon: 25.8473 }, // außerhalb der Region → Flugzeug-Sprung
}).map(([day, s]) => [day, { ...s, day: Number(day) }]));

// Neue Funktionen werden zuerst in der Demo (?demo) gezeigt und erst nach dem „Go“ der Spielleitung
// für das echte Spiel freigeschaltet: dann hier auf true setzen. In der Demo sind immer alle an.
export const FEATURES = {
  worldMap: true,        // Fernziele (z. B. Island) per Flugzeug-Symbol und Europa-Ansicht statt am Kartenrand
  designerGuess: true,  // Baumeister-Rätsel: nach dem Fund aller Geschenke raten, wer das Türchen gestaltet hat
  mapGustav: true,   // Post-Rentier Gustav mit Helm fliegt über die Karte und wirft Pakete ab
  finale: true,      // Schlusssprint: Wichtel-Dash (3D-Rennen) und Zielraum mit Siegerehrung und „Wer war wer?“
  expressPost: true, // alle Pakete kommen am nächsten Morgen an (statt eins pro Tag) + Eilmeldung „Rentier im Adressier-O-Mat“
};

// Steckbrief-Eigenschaften, die jeder Spieler selbst festlegt.
// 4 Eigenschaften × 6 Wichtel = 24 Briefe (01.–24. Dezember)
export const TRAITS = [
  { id: 'beruf', label: 'Beruf', question: 'Womit verbringst du deinen Arbeitstag?' },
  { id: 'hobby', label: 'Hobby', question: 'Was machst du am liebsten in deiner Freizeit?' },
  { id: 'genuss', label: 'Leibspeise', question: 'Womit kann man dich kulinarisch glücklich machen?' },
  { id: 'ort', label: 'Sehnsuchtsort', question: 'Wohin träumst du dich am liebsten?' },
];

// Welcher Brief an welchem Tag über wen etwas verrät:
// Tag d → Wichtel WICHTEL[(d-1) % 6], Eigenschaft TRAITS[floor((d-1) / 6)]
export function revealFor(day) {
  const w = WICHTEL[(day - 1) % WICHTEL.length];
  const t = TRAITS[Math.floor((day - 1) / WICHTEL.length)];
  return { wichtel: w, trait: t };
}

// ─────────────────────────────────────────────────────────────
//  Adventswerkstatt: Ab Türchen 3 gestalten die Wichtel reihum (in geheimer Reihenfolge) die Räume.
//  Der Gestalter von Tag d wird ab Tag d-2 berufen; Abgabe bis Tag d-1 um deadlineHour Uhr.
//  Danach baut Claude den Raum (siehe werkstatt/BAUANLEITUNG.md).
// ─────────────────────────────────────────────────────────────
export const WERKSTATT = { firstDay: 3, deadlineHour: 20 };

// Die Reihenfolge der Gestalter ist bewusst gemischt und nicht an die Reihenfolge der Links gekoppelt –
// wer welches Türchen gestaltet hat, ist am Ende Teil des Rätsels.
const DESIGN_ORDER = [...WICHTEL].sort((a, b) => a.keyHash.localeCompare(b.keyHash));

export function designerFor(day) {
  if (day < WERKSTATT.firstDay || day > 24) return null;
  return DESIGN_ORDER[(day - WERKSTATT.firstDay) % DESIGN_ORDER.length];
}
