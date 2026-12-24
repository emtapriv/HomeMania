// Wichtel-Dash: North Pole Arcade – das 3D-Rennen für den Schlusssprint.
//
// Eigenständiges Modul mit eingebettetem CSS. Alle Modelle entstehen aus Three.js-Geometrien, alle Töne aus der
// Web Audio API. Nur Three.js selbst kommt von einem CDN (mit Ausweich-Adresse).
//
//   openDash({ best, milestones, onResult, onClose, onGoal, net })
//     milestones  [{ score, done }]  Punktestufen, für die es ein Extra-Geschenk gibt
//     onResult    async (score, { versus }) => [{ icon, name }]  meldet das Ergebnis und liefert neu gewonnene Geschenke
//     net         Startraum aus rennen-netz.js für Rennen gegeneinander (optional)
//
// Der Schlitten fährt in Streckenkoordinaten: s = Meter entlang der Strecke (läuft über Runden weiter),
// d = seitlicher Abstand von der Mitte (rechts positiv), a = Blickwinkel gegenüber der Strecke.

const THREE_URLS = [
  'https://unpkg.com/three@0.160.0/build/three.module.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js',
];

const HALF = 7.5;            // halbe Fahrbahnbreite in Metern
const WALL = HALF + 2.6;     // Schneewall
const V_MAX = 30, V_BOOST = 44, V_SNOW = 13;
const START_TIME = 60, GIFT_TIME = 2, LIVES = 3;
const BOOST_TIME = 1.5, BOOST_REFILL = 7, SAFE_TIME = 2.2;
const VIEW = 170;            // so weit voraus wird die Strecke bestückt
const STEP = 1 / 60;

// Rennen gegeneinander. Alle fahren unter Tarnnamen, damit niemand verrät, welcher Wichtel er ist.
const LAP_CHOICES = [1, 2, 3, 5], LAP_LIMIT = 120, // höchstens zwei Minuten je Runde
  V_STAR = 38, STAR_TIME = 5, BLIND_TIME = 3.2, THROW_TIME = 1.3, SEND_GAP = 1.15;
// Abschnitte nach Vorbildern aus dem Adventskalender, in Metern ab der Startlinie
const ZONES = {
  see: { from: 70, to: 260, title: '⛸️ Eislaufsee' },            // Türchen 10
  klamm: { from: 360, to: 530, title: '🏮 Laternenklamm' },     // Türchen 13
  metro: { from: 590, to: 830, title: '🚇 Prager Metro' },      // Türchen 23
  island: { from: 880, to: 1085, title: '🌋 Vulkaninsel' },     // Türchen 7
  irland: { from: 1145, to: 1345, title: '🌈 Irland' },         // Türchen 19
};
const TUNNEL = { from: ZONES.metro.from + 40, to: ZONES.metro.to - 40, dip: 8 };       // so tief liegt die Metro unter dem Schnee
const RAINBOW = { from: ZONES.irland.from + 62, to: ZONES.irland.from + 138 };        // auf dem Regenbogen fährt man schneller
const RAINBOW_COLORS = ['#ff4d5e', '#ff9838', '#ffe04a', '#4fd36b', '#3fb4ff', '#5a6bff', '#b05cff'];
const RAIL = 4.4, TRAIN = { cars: 3, gap: 8.4, speed: 14 };
const V_ICE = 33, V_RAINBOW = 38;
const JUMP_TIME = 1.25;
const PLACE_POINTS = [1000, 600, 300];
const SKINS = [
  { name: 'Roter Racker', color: '#d3182c', dark: '#9c0f20' }, { name: 'Blauer Blitz', color: '#2f7fe0', dark: '#1c539c' },
  { name: 'Grüne Gurke', color: '#22a35a', dark: '#146b39' }, { name: 'Goldene Gans', color: '#f2b632', dark: '#a87812' },
  { name: 'Lila Lawine', color: '#a743d8', dark: '#6d2591' }, { name: 'Weiße Wucht', color: '#e8edf7', dark: '#a9b4cc' },
];
const ITEMS = {
  lebkuchen: { icon: '🍪', name: 'Lebkuchen-Attacke' }, nase: { icon: '🔴', name: 'Rudolf-Blendattacke' },
  punsch: { icon: '🍷', name: 'Punsch-Pfütze' }, stern: { icon: '🌟', name: 'Sternenschutz' },
};

let threePromise = null;
function loadThree() {
  threePromise ||= (async () => {
    let last;
    for (const url of THREE_URLS) {
      try { return await import(url); } catch (e) { last = e; }
    }
    throw last;
  })().catch(e => { threePromise = null; throw e; });
  return threePromise;
}

const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const pick = list => list[Math.floor(Math.random() * list.length)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => Math.round(n).toLocaleString('de-DE');

// Reproduzierbarer Zufall, damit das Dorf bei jedem Rennen gleich aussieht
function seeded(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const HILLS = [2.2, .4]; // Lage der Hügel entlang der Runde

// ───────────────────────── Strecke ─────────────────────────
function buildTrack(T) {
  const pts = [];
  for (let i = 0; i < 48; i++) {
    const w = (i / 48) * Math.PI * 2;
    const r = 185 * (1 + .2 * Math.sin(3 * w + .6) + .07 * Math.sin(5 * w + 2) + .03 * Math.sin(7 * w + 1));
    pts.push(new T.Vector3(Math.cos(w) * r * 1.15, 0, Math.sin(w) * r));
  }
  const curve = new T.CatmullRomCurve3(pts, true, 'centripetal');
  curve.arcLengthDivisions = 2000;
  const length = curve.getLength();
  const n = Math.round(length / 2);
  const step = length / n;
  const X = [], Z = [], H = [], K = [];
  for (let i = 0; i < n; i++) {
    const p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n);
    X.push(p.x); Z.push(p.z); H.push(Math.atan2(t.x, t.z));
  }
  const turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  for (let i = 0; i < n; i++) K.push(-turn(H[(i + n - 1) % n], H[(i + 1) % n]) / (2 * step)); // rechts positiv
  const wrap = s => ((s % length) + length) % length;
  // Hügel: geschlossene Wellen, damit Anfang und Ende der Runde zusammenpassen
  const W1 = Math.PI * 4 / length, W2 = Math.PI * 8 / length;
  const waves = s => 6 * Math.sin(W1 * s + HILLS[0]) + 3.4 * Math.sin(W2 * s + HILLS[1]);
  // Wie weit s in einem Themen-Abschnitt liegt: 0 draußen, 1 mittendrin, mit weichen Rändern
  const zone = (name, s, edge = 24) => { const z = ZONES[name], w = wrap(s); return smooth((w - z.from) / edge) * smooth((z.to - w) / edge); };
  // Der See ist eben, zur Metro geht es unter die Erde
  const { see, metro } = ZONES, level = (waves(see.from) + waves(see.to)) / 2, RAMP = 60;
  const Y = Array.from({ length: n }, (_, i) => {
    const s = i * step, flat = smooth((s - see.from + RAMP) / RAMP) * smooth((see.to + RAMP - s) / RAMP);
    return lerp(waves(s), level, flat) - TUNNEL.dip * smooth((s - metro.from) / RAMP) * smooth((metro.to - s) / RAMP);
  });
  const UPS = Y.map((_, i) => (Y[(i + 1) % n] - Y[(i + n - 1) % n]) / (2 * step));
  const along = (list, s) => { const f = wrap(s) / step, i = Math.floor(f) % n; return lerp(list[i], list[(i + 1) % n], f - Math.floor(f)); };
  const height = s => along(Y, s);
  const at = (s, d = 0) => {
    const f = wrap(s) / step;
    const i = Math.floor(f) % n, j = (i + 1) % n, t = f - Math.floor(f);
    const h = H[i] + turn(H[i], H[j]) * t;
    // Fahrtrichtung (sin h, cos h), rechts davon (-cos h, sin h)
    return { x: lerp(X[i], X[j], t) - Math.cos(h) * d, z: lerp(Z[i], Z[j], t) + Math.sin(h) * d, h, k: lerp(K[i], K[j], t), y: height(s), up: along(UPS, s) };
  };
  const nearest = (x, z) => {
    let m = Infinity, k = 0;
    for (let i = 0; i < n; i++) { const q = (X[i] - x) ** 2 + (Z[i] - z) ** 2; if (q < m) { m = q; k = i; } }
    return { dist: Math.sqrt(m), s: k * step };
  };
  return { length, n, step, at, wrap, height, zone, nearest };
}

// ───────────────────────── Modelle ─────────────────────────
// Fügt eingefärbte Teile zu einer Geometrie zusammen (ein Zeichenaufruf pro Modell).
function modelKit(T) {
  const mat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const glow = new T.MeshBasicMaterial({ vertexColors: true });
  const part = (g, c, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => ({ g, c, p, r, s });
  function merge(parts) {
    const pos = [], nor = [], col = [];
    const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), c = new T.Color();
    for (const it of parts) {
      const g = it.g.index ? it.g.toNonIndexed() : it.g.clone();
      m.compose(new T.Vector3(...it.p), q.setFromEuler(e.set(...it.r)), new T.Vector3(...it.s));
      g.applyMatrix4(m);
      c.set(it.c);
      const P = g.attributes.position.array, N = g.attributes.normal.array;
      for (let i = 0; i < P.length; i++) { pos.push(P[i]); nor.push(N[i]); }
      for (let i = 0; i < P.length / 3; i++) col.push(c.r, c.g, c.b);
      g.dispose();
    }
    const out = new T.BufferGeometry();
    out.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    out.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    return out;
  }
  const box = (w, h, d) => new T.BoxGeometry(w, h, d);
  const cyl = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n);
  const cone = (r, h, n = 8) => new T.ConeGeometry(r, h, n);
  const ball = (r, w = 8, h = 6) => new T.SphereGeometry(r, w, h);
  return { mat, glow, part, merge, box, cyl, cone, ball };
}

function buildModels(T, kit) {
  const { part, merge, box, cyl, cone, ball } = kit;
  const G = {};

  // Schlitten-Kart (Blickrichtung +z)
  const wood = '#8a5a2b', red = '#d3182c', gold = '#f2b632';
  G.sled = (red, dark) => merge([
    part(box(1.5, .22, 2.5), red, [0, .55, 0]),
    part(box(1.56, .5, .16), dark, [0, .85, -1.2], [-.2, 0, 0]),
    part(box(.14, .42, 2.3), red, [-.72, .8, -.05]), part(box(.14, .42, 2.3), red, [.72, .8, -.05]),
    part(box(.17, .07, 2.34), gold, [-.72, 1.03, -.05]), part(box(.17, .07, 2.34), gold, [.72, 1.03, -.05]),
    part(box(1.3, .5, .3), red, [0, .82, 1.15], [.35, 0, 0]), part(ball(.13), '#fff3b0', [-.42, .92, 1.36]), part(ball(.13), '#fff3b0', [.42, .92, 1.36]),
    ...[-.6, .6].flatMap(x => [
      part(box(.13, .12, 2.9), wood, [x, .1, 0]), part(box(.13, .12, .6), wood, [x, .29, 1.63], [-.8, 0, 0]),
      part(box(.1, .4, .1), wood, [x, .3, .75]), part(box(.1, .4, .1), wood, [x, .3, -.75]),
    ]),
  ]);
  // Wichtel: roter Spitzhut, grüner Mantel, braune Stiefel
  G.gnome = hat => merge([
    part(box(.26, .26, .55), '#5c3317', [-.24, .82, .55]), part(box(.26, .26, .55), '#5c3317', [.24, .82, .55]),
    part(cyl(.3, .56, .95, 9), '#1f8a4c', [0, 1.2, 0]), part(cyl(.51, .53, .12, 9), '#3b2412', [0, 1.05, 0]), part(box(.18, .16, .06), gold, [0, 1.05, .52]),
    part(cyl(.11, .13, .62, 6), '#1f8a4c', [-.44, 1.34, .26], [1.05, 0, .25]), part(cyl(.11, .13, .62, 6), '#1f8a4c', [.44, 1.34, .26], [1.05, 0, -.25]),
    part(ball(.13), '#7a1420', [-.36, 1.17, .56]), part(ball(.13), '#7a1420', [.36, 1.17, .56]),
    part(ball(.34), '#f3bd98', [0, 1.88, .02]), part(ball(.1), '#ef8f76', [0, 1.85, .36]),
    part(cone(.3, .62, 7), '#ffffff', [0, 1.55, .2], [Math.PI - .25, 0, 0]),
    part(ball(.045), '#1b1b1b', [-.13, 1.95, .31]), part(ball(.045), '#1b1b1b', [.13, 1.95, .31]),
    part(cyl(.4, .4, .13, 10), '#fff7ee', [0, 2.09, 0]), part(cone(.37, 1.05, 9), hat, [0, 2.62, -.06], [-.13, 0, 0]), part(ball(.13), '#ffffff', [0, 3.14, -.13]),
  ]);

  // Rentier (Blickrichtung +z), Beine einzeln für den Galopp
  const fur = '#8b5a33', horn = '#e3c793';
  const antler = x => [
    part(cyl(.05, .07, .8, 5), horn, [x * .3, 2.85, 1.05], [-.35, 0, -x * .45]),
    part(cyl(.04, .05, .45, 5), horn, [x * .5, 3.02, 1.15], [.7, 0, -x * .3]), part(cyl(.04, .05, .42, 5), horn, [x * .62, 3.12, .85], [-.4, 0, -x * 1.1]),
  ];
  G.deer = merge([
    part(box(.95, .9, 1.9), fur, [0, 1.45, 0]), part(box(.7, .16, 1.6), '#cfa77a', [0, .97, 0]), part(box(1, .3, .3), red, [0, 1.8, .55]), part(box(1.02, .12, .34), gold, [0, 1.66, .55]),
    part(box(.45, .95, .5), fur, [0, 2.05, 1.05], [.45, 0, 0]), part(box(.52, .5, .85), '#9b683d', [0, 2.45, 1.45]),
    part(cone(.13, .35, 5), fur, [-.36, 2.72, 1.2], [0, 0, 1]), part(cone(.13, .35, 5), fur, [.36, 2.72, 1.2], [0, 0, -1]),
    part(ball(.07), '#111111', [-.27, 2.56, 1.62]), part(ball(.07), '#111111', [.27, 2.56, 1.62]), part(ball(.18), '#ffffff', [0, 1.7, -1]),
    ...antler(-1), ...antler(1),
  ]);
  G.nose = merge([part(ball(.19), '#ff2b2b', [0, 2.42, 1.93])]);
  G.leg = merge([part(box(.2, .85, .22), '#6e4526', [0, -.42, 0]), part(box(.23, .2, .27), '#2a1a10', [0, -.93, .02])]);

  G.snowball = new T.IcosahedronGeometry(1.7, 1);
  {
    const p = G.snowball.attributes.position, c = [];
    const rnd = seeded(5);
    for (let i = 0; i < p.count; i += 3) { const v = .74 + rnd() * .26; for (let j = 0; j < 3; j++) c.push(v * .93, v * .97, 1); }
    G.snowball.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  }

  // Zuckerstangen-Barriere, 5 m breit
  const stripes = [];
  for (let i = 0; i < 10; i++) stripes.push(part(cyl(.26, .26, .5, 8), i % 2 ? '#ffffff' : '#e01b2e', [-2.25 + i * .5, 1.25, 0], [0, 0, Math.PI / 2]));
  for (const x of [-2.2, 2.2]) {
    for (let i = 0; i < 5; i++) stripes.push(part(cyl(.2, .2, .42, 8), i % 2 ? '#e01b2e' : '#ffffff', [x, .2 + i * .42, 0]));
    stripes.push(part(ball(.3), gold, [x, 2.3, 0]), part(box(.9, .22, 1), '#e8f1ff', [x, .1, 0]));
  }
  G.barrier = merge(stripes);

  const present = (a, b) => merge([
    part(box(1.25, 1.05, 1.25), a), part(box(1.33, .24, 1.33), a, [0, .5, 0]),
    part(box(.26, 1.32, 1.36), b, [0, .02, 0]), part(box(1.36, 1.32, .26), b, [0, .02, 0]),
    part(ball(.24), b, [-.22, .78, 0], [0, 0, .5], [1.3, .75, .7]), part(ball(.24), b, [.22, .78, 0], [0, 0, -.5], [1.3, .75, .7]),
  ]);
  G.presents = [present('#e01b2e', '#ffe27a'), present('#2f7fe0', '#ffffff'), present('#22a35a', '#ff5c6c'), present('#a743d8', '#7ff0e0'), present('#ff8a1f', '#fff3c4')];

  const shape = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const w = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .48 : 1.08;
    shape[i ? 'lineTo' : 'moveTo'](Math.cos(w) * r, Math.sin(w) * r);
  }
  const star = new T.ExtrudeGeometry(shape, { depth: .34, bevelEnabled: false });
  star.translate(0, 0, -.17);
  G.star = star;

  // Lebkuchenmann zum Werfen
  G.cookie = merge([
    part(ball(.42, 10, 8), '#a8622f', [0, .62, 0], [0, 0, 0], [1, 1, .4]), part(box(.62, .8, .3), '#a8622f'),
    ...[-1, 1].flatMap(x => [part(cyl(.15, .17, .6, 7), '#a8622f', [x * .45, .18, 0], [0, 0, x * 1.15]), part(cyl(.17, .19, .62, 7), '#a8622f', [x * .22, -.6, 0], [0, 0, x * .2]), part(ball(.06), '#ffffff', [x * .15, .7, .17])]),
    part(ball(.08), '#e01b2e', [0, .15, .18]), part(ball(.08), '#57e389', [0, -.12, .18]), part(box(.3, .06, .05), '#ffffff', [0, .5, .17]),
  ]);
  // Tanne mit Schnee
  G.tree = merge([
    part(cyl(.35, .45, 1.4, 6), '#5b3a20', [0, .7, 0]),
    ...[[2.3, 2.8, 2.4], [1.8, 2.5, 4], [1.25, 2.2, 5.5]].flatMap(([r, h, y], i) => [
      part(cone(r, h, 7), ['#17553a', '#1c6644', '#23774f'][i], [0, y, 0], [0, i, 0]),
      part(cone(r * .62, h * .6, 7), '#eef5ff', [0, y + h * .235, 0], [0, i, 0]),
    ]),
  ]);
  // Lebkuchenhäuser (Vorderseite +z)
  const house = (wall, candyA, candyB) => ({
    solid: merge([
      part(box(6, 4, 5), wall, [0, 2, 0]), part(cone(3.62, 2.4, 4), wall, [0, 5.1, 0], [0, Math.PI / 4, 0], [1.1, 1, .95]),
      part(box(4.5, .4, 6), '#f7fbff', [-1.75, 5.05, 0], [0, 0, .75]), part(box(4.5, .4, 6), '#f7fbff', [1.75, 5.05, 0], [0, 0, -.75]),
      part(box(1, 2, 1), '#7d4526', [1.7, 6.3, -1]), part(box(1.2, .3, 1.2), '#ffffff', [1.7, 7.4, -1]),
      part(box(1.4, 2.3, .16), '#6a3517', [0, 1.15, 2.52]), part(ball(.1), gold, [.45, 1.15, 2.64]),
      ...[-3, 3].flatMap(x => [0, 1, 2, 3, 4, 5].map(i => part(cyl(.24, .24, .66, 7), i % 2 ? '#ffffff' : '#e01b2e', [x, .33 + i * .66, 2.5]))),
      ...[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => part(ball(.24), i % 2 ? candyA : candyB, [x, 3.75, 2.55])),
      part(box(7, .3, 6.2), '#eef5ff', [0, .1, 0]),
    ]),
    light: merge([part(box(1.1, 1.1, .12), '#ffd36b', [-1.8, 2.05, 2.52]), part(box(1.1, 1.1, .12), '#ffd36b', [1.8, 2.05, 2.52]), part(box(.12, 1.2, 1.4), '#ffd36b', [-3.02, 2.1, 0]), part(box(.12, 1.2, 1.4), '#ffd36b', [3.02, 2.1, 0])]),
  });
  G.houses = [house('#a8622f', '#ff5c8a', '#5ad1ff'), house('#8f4f27', '#8be35c', '#ffd34d'), house('#bb7440', '#c18bff', '#ff7a4d')];
  // Vulkaninsel: Papageitaucher, Islandpferd, Torfhaus, Basaltbrocken
  G.puffin = merge([
    part(ball(.6), '#1c1c26', [0, .85, 0], [0, 0, 0], [.85, 1.2, .8]), part(ball(.48), '#ffffff', [0, .8, .17], [0, 0, 0], [.8, 1.1, .75]), part(ball(.4), '#1c1c26', [0, 1.75, 0]),
    part(ball(.33), '#f4f4f4', [0, 1.74, .13]), part(cone(.2, .5, 6), '#ff7a1a', [0, 1.7, .55], [Math.PI / 2, 0, 0]), part(ball(.06), '#111111', [-.17, 1.86, .4]), part(ball(.06), '#111111', [.17, 1.86, .4]),
    part(box(.24, .1, .4), '#ff7a1a', [-.2, .08, .15]), part(box(.24, .1, .4), '#ff7a1a', [.2, .08, .15]), part(cone(.3, .6, 7), '#e01b2e', [0, 2.35, 0]), part(ball(.1), '#ffffff', [0, 2.68, 0]),
  ]);
  const mane = '#f0dca4';
  G.horse = merge([
    part(box(1, 1.05, 2.1), '#8a4f28', [0, 1.6, 0]), part(box(.5, 1.25, .6), '#8a4f28', [0, 2.35, 1.1], [.5, 0, 0]), part(box(.48, .5, 1), '#8a4f28', [0, 2.85, 1.6], [.35, 0, 0]),
    part(box(.24, 1.4, .5), mane, [0, 2.6, .85], [.5, 0, 0]), part(box(.52, .3, .4), mane, [0, 3.15, 1.4]), part(box(.24, 1.2, .3), mane, [0, 1.4, -1.15], [.2, 0, 0]),
    part(box(1.08, .2, 1), '#2f5fa8', [0, 2.15, -.1]), part(box(1.1, .5, .12), '#ffffff', [0, 1.95, -.1]),
    ...[[-.33, .75], [.33, .75], [-.33, -.75], [.33, -.75]].map(([x, z]) => part(box(.26, 1.15, .28), '#4a2814', [x, .55, z])),
  ]);
  G.turf = {
    solid: merge([
      part(ball(4.6, 10, 7), '#5f8a3a', [0, 0, -1.4], [0, 0, 0], [1.25, .95, .8]), part(ball(3.6, 10, 6), '#f4f8ff', [0, 2.2, -1.6], [0, 0, 0], [1.25, .65, .8]),
      ...[[-2, '#a3201f'], [2, '#efe6d2']].flatMap(([x, c]) => [part(box(3.2, 2.8, 2.6), c, [x, 1.4, 1.4]), part(cone(2.5, 1.7, 4), c, [x, 3.6, 1.4], [0, Math.PI / 4, 0], [.92, 1, .74]), part(box(2.5, .24, 3), '#ffffff', [x - .9, 3.75, 1.4], [0, 0, .85]), part(box(2.5, .24, 3), '#ffffff', [x + .9, 3.75, 1.4], [0, 0, -.85])]),
      part(box(.9, 1.8, .12), '#5c1513', [-2, .9, 2.74]), part(box(.9, 1.8, .12), '#2f6e8f', [2, .9, 2.74]),
    ]),
    light: merge([part(box(.7, .6, .1), '#ffd36b', [-2, 2.5, 2.74]), part(box(.55, .6, .1), '#ffd36b', [1, 1.7, 2.74]), part(box(.55, .6, .1), '#ffd36b', [3, 1.7, 2.74])]),
  };
  G.basalt = merge([[0, 0, 2.6], [.95, .1, 1.7], [-.85, .3, 2.1], [.4, .9, 1.4], [-.4, -.85, 1.1]].flatMap(([x, z, h]) => [part(cyl(.55, .55, h, 6), '#33313f', [x, h / 2, z]), part(cyl(.5, .55, .16, 6), '#eef4ff', [x, h + .06, z])]));
  // Klamm: Laterne am Holzpfosten und Eiszapfen
  G.lantern = {
    solid: merge([part(box(.24, 3, .24), '#5b3a20', [0, 1.5, 0]), part(box(.9, .16, .16), '#5b3a20', [.35, 2.95, 0]), part(box(.62, .1, .62), '#23232c', [.7, 2.72, 0]), part(cone(.42, .3, 4), '#23232c', [.7, 2.9, 0], [0, Math.PI / 4, 0]), part(box(.62, .1, .62), '#23232c', [.7, 1.98, 0])]),
    light: merge([part(box(.46, .66, .46), '#ffcf5e', [.7, 2.35, 0])]),
  };
  // Eislaufsee und Metro: stehende Wichtel, Punschhütte, Tor, Schloss auf dem Felsen
  G.folk = (coat, hat, skates) => merge([
    part(box(.24, .5, .4), '#3b2412', [-.2, .25, .05]), part(box(.24, .5, .4), '#3b2412', [.2, .25, .05]),
    part(cyl(.28, .62, 1.3, 9), coat, [0, 1.05, 0]), part(cyl(.54, .56, .12, 9), '#3b2412', [0, .85, 0]), part(cyl(.1, .12, .8, 6), coat, [-.6, 1.3, 0], [0, 0, -.9]), part(cyl(.1, .12, .8, 6), coat, [.6, 1.3, 0], [0, 0, .9]),
    part(ball(.34), '#f3bd98', [0, 1.88, .02]), part(ball(.1), '#ef8f76', [0, 1.85, .36]), part(cone(.3, .62, 7), '#ffffff', [0, 1.55, .2], [Math.PI - .25, 0, 0]),
    part(cyl(.4, .4, .13, 10), '#fff7ee', [0, 2.09, 0]), part(cone(.37, 1.05, 9), hat, [0, 2.62, -.06], [-.13, 0, 0]), part(ball(.13), '#ffffff', [0, 3.14, -.13]),
    ...(skates ? [-.2, .2].map(x => part(box(.06, .12, .7), '#dfe8f5', [x, -.02, .05])) : []),
  ]);
  G.hut = {
    solid: merge([
      part(box(6, 1.5, 4), '#6b4226', [0, .75, 0]), part(box(6, 2.6, .3), '#6b4226', [0, 2.6, -1.85]), ...[-2.85, 2.85].map(x => part(box(.3, 2.6, 4), '#7d5030', [x, 2.6, 0])), part(box(6.6, .2, .9), '#a87445', [0, 1.55, 2.1]),
      part(box(7.4, .35, 3), '#5a3820', [0, 4.6, 1.15], [.45, 0, 0]), part(box(7.4, .35, 3), '#5a3820', [0, 4.6, -1.15], [-.45, 0, 0]), part(box(7.6, .3, 3.1), '#f6faff', [0, 4.9, 1.15], [.45, 0, 0]), part(box(7.6, .3, 3.1), '#f6faff', [0, 4.9, -1.15], [-.45, 0, 0]),
      part(cyl(.6, .5, .8, 10), '#a3201f', [1.4, 2, 1.6]), part(box(3.4, .8, .12), '#1f6b3f', [0, 4.1, 2.3]),
    ]),
    light: merge([part(box(5.4, 2.2, .1), '#ffc65c', [0, 2.8, -1.6]), ...[-2, -1, 0, 1, 2].map((x, i) => part(ball(.16), ['#ff4d5e', '#ffd34d', '#57e389', '#58b7ff', '#ff8ae2'][i], [x, 3.6, 2.35]))]),
  };
  G.goal = merge([...[-2, 2].map(x => part(box(.18, 2, .18), '#e01b2e', [x, 1, 0])), part(box(4.18, .18, .18), '#e01b2e', [0, 2, 0]), ...[-1.5, -1, -.5, 0, .5, 1, 1.5].map(x => part(box(.05, 2.3, .05), '#f4f8ff', [x, 1, -.55], [.5, 0, 0])), ...[.4, .9, 1.4].map(y => part(box(4, .05, .05), '#f4f8ff', [0, y, -.9 + y * .5]))]);
  const spire = (x, z, h, w) => [part(cyl(w, w, h, 8), '#f2ecdf', [x, h / 2, z]), part(cone(w * 1.35, w * 3.2, 8), '#33608f', [x, h + w * 1.6, z])];
  G.castle = {
    solid: merge([part(cone(30, 40, 7), '#5a6a94', [0, 6, 0]), part(cyl(15, 19, 9, 7), '#6d7fab', [0, 17, 0]), part(cyl(15.2, 15.2, .8, 7), '#f4f8ff', [0, 21.6, 0]),
      ...[part(box(15, 9, 8), '#f2ecdf', [0, 26, 0]), part(cone(8, 5, 4), '#33608f', [0, 33, 0], [0, Math.PI / 4, 0], [1.35, 1, .75]), part(box(20, 4, 11), '#e6dfd0', [0, 23.5, 0])],
      ...[[-8.5, 3, 34, 1.6], [8.5, 3, 41, 1.9], [9.5, -4, 31, 1.4], [-9, -4, 30, 1.4]].flatMap(a => spire(...a))]),
    light: merge([-5, -2.5, 0, 2.5, 5].flatMap(x => [24.5, 28].map(y => part(box(1, 1.7, .2), '#ffcf5e', [x, y, 4.1])))),
  };
  // Metrowagen, silbern mit rotem Streifen; vorn ist +z
  G.wagon = {
    solid: merge([part(box(2.7, 2.7, 8), '#c4c9d6', [0, 1.75, 0]), part(box(2.4, .4, 7.8), '#9ba2b5', [0, 3.2, 0]), part(box(2.76, .55, 8.04), '#d3182c', [0, 1.05, 0]), part(box(2.2, .5, 7.4), '#23232c', [0, .3, 0]), part(box(2, 1, .1), '#141a30', [0, 2.35, 4.02])]),
    light: merge([...[-1.37, 1.37].flatMap(x => [-2.7, -.9, .9, 2.7].map(z => part(box(.06, .9, 1.2), '#ffe9a8', [x, 2.25, z]))), ...[-.85, .85].map(x => part(ball(.24), '#fffbe0', [x, 1.05, 4.05])), part(box(1, .28, .08), '#ff9d2e', [0, 3, 4.06])]),
  };
  // Irland: Schaf, Cottage, Trockenmauer, Keltenkreuz, Leuchtturm, Goldtopf, Regenbogen
  G.sheep = merge([part(ball(.75), '#f7f4ea', [0, 1.2, 0], [0, 0, 0], [.95, .9, 1.3]), part(ball(.42), '#f7f4ea', [.3, 1.6, .3]), part(ball(.42), '#f7f4ea', [-.3, 1.6, -.2]), part(ball(.4), '#2b2730', [0, 1.6, 1.05], [0, 0, 0], [.8, 1, 1.15]), part(ball(.3), '#f7f4ea', [0, 1.95, .9]),
    part(box(.3, .12, .16), '#2b2730', [-.4, 1.7, .95]), part(box(.3, .12, .16), '#2b2730', [.4, 1.7, .95]), part(ball(.07), '#ffffff', [-.17, 1.7, 1.45]), part(ball(.07), '#ffffff', [.17, 1.7, 1.45]), part(cyl(.44, .44, .16, 9), '#e01b2e', [0, 1.42, .78], [1.2, 0, 0]),
    ...[[-.35, .55], [.35, .55], [-.35, -.55], [.35, -.55]].map(([x, z]) => part(box(.18, .7, .18), '#2b2730', [x, .35, z]))]);
  G.cottage = {
    solid: merge([part(box(9, 3, 5), '#f3f0e6', [0, 1.5, 0]), ...[1, -1].map(q => part(box(9.8, .6, 3.9), '#c79a4b', [0, 4.05, q * 1.45], [q * .72, 0, 0])), part(box(9.9, .5, .8), '#a87b34', [0, 5.35, 0]), ...[-4.3, 4.3].flatMap(x => [part(box(.5, 2.6, 3.4), '#f3f0e6', [x, 3.6, 0], [0, 0, 0], [1, .9, .8]), part(box(1, 1.6, 1.2), '#f3f0e6', [x * .95, 6, 0])]), part(box(1.3, 2.1, .14), '#c8102e', [0, 1.05, 2.54]), part(cyl(.42, .42, .1, 10), '#2f7f3f', [0, 1.55, 2.66], [Math.PI / 2, 0, 0])]),
    light: merge([-2.8, 2.8].map(x => part(box(1.3, 1, .1), '#ffd36b', [x, 1.75, 2.54]))),
  };
  G.wall = merge([[-1.2, .3, .9, 0], [-.35, .3, .7, .1], [.5, .32, .9, -.08], [1.25, .3, .6, 0], [-.9, .85, .8, .05], [0, .88, .95, 0], [.95, .85, .8, -.05], [-.4, 1.3, .7, .1], [.5, 1.3, .8, 0]].map(([z, y, w, x], i) => part(box(.7, .5, w), ['#8b8d95', '#777a84', '#9a9ca3'][i % 3], [x, y, z])));
  G.cross = merge([part(box(1.6, .6, 1), '#7f858c', [0, .3, 0]), part(box(.6, 4, .4), '#959ba2', [0, 2.4, 0]), part(box(2.2, .55, .4), '#959ba2', [0, 3.3, 0]), part(new T.TorusGeometry(.8, .16, 5, 14), '#a8adb3', [0, 3.3, 0])]);
  G.lighthouse = {
    solid: merge([part(cone(22, 16, 8), '#3f7f45', [0, 1, 0]), ...[0, 1, 2, 3, 4].map(i => part(cyl(2.3 - i * .25, 2.5 - i * .25, 4, 10), i % 2 ? '#ffffff' : '#d3182c', [0, 9 + i * 4, 0])), part(cyl(2, 2, .4, 10), '#2b2730', [0, 27.2, 0]), part(cone(1.6, 1.8, 10), '#d3182c', [0, 30.4, 0])]),
    light: merge([part(cyl(1.1, 1.1, 2, 10), '#fff0a8', [0, 28.4, 0])]),
  };
  G.pot = merge([part(ball(1.3, 10, 7), '#24222c', [0, 1.1, 0]), part(cyl(1.15, 1.15, .3, 12), '#35323f', [0, 2, 0]), ...[[0, 0], [.5, .3], [-.5, .2], [.1, -.5], [-.3, -.3]].map(([x, z]) => part(ball(.42), '#ffc928', [x, 2.25, z]))]);
  G.rainbow = merge(RAINBOW_COLORS.map((c, i) => part(new T.TorusGeometry(18.6 - i * .7, .37, 5, 30, Math.PI), c)));
  G.icicle = merge([part(cone(.95, 4.6, 7), '#c9f1ff', [0, 2.3, 0], [Math.PI, 0, 0]), part(cone(.45, 3, 6), '#eafaff', [.75, 3.1, .2], [Math.PI, 0, 0]), part(cone(.4, 2.5, 6), '#eafaff', [-.7, 3.35, -.1], [Math.PI, 0, 0])]);
  G.snowman = merge([
    part(ball(1.1), '#f6faff', [0, .95, 0]), part(ball(.8), '#f6faff', [0, 2.35, 0]), part(ball(.55), '#f6faff', [0, 3.4, 0]),
    part(cone(.12, .6, 6), '#ff8a1f', [0, 3.4, .75], [Math.PI / 2, 0, 0]), part(ball(.08), '#111111', [-.2, 3.58, .48]), part(ball(.08), '#111111', [.2, 3.58, .48]),
    part(cyl(.6, .6, .1, 9), '#1f2a44', [0, 3.85, 0]), part(cyl(.4, .4, .6, 9), '#1f2a44', [0, 4.15, 0]), part(cyl(.6, .6, .22, 9), '#e01b2e', [0, 2.98, 0]),
  ]);
  const cane = [];
  for (let i = 0; i < 8; i++) cane.push(part(cyl(.28, .28, .7, 8), i % 2 ? '#ffffff' : '#e01b2e', [0, .35 + i * .7, 0]));
  for (let i = 0; i < 6; i++) { const w = (i + .5) / 6 * Math.PI; cane.push(part(cyl(.28, .28, .66, 8), i % 2 ? '#ffffff' : '#e01b2e', [1 - Math.cos(w), 5.6 + Math.sin(w), 0], [0, 0, -w])); }
  G.cane = merge(cane);
  G.pole = merge([part(cyl(.1, .14, 5, 6), '#5b3a20', [0, 2.5, 0]), part(ball(.2), '#ffffff', [0, 5.05, 0])]);
  G.mountain = merge([part(cone(60, 62, 6), '#5d78ad', [0, 25, 0]), part(cone(30.5, 31.5, 6), '#e6efff', [0, 40.6, 0])]);
  return G;
}

function canvasTexture(T, w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

// ───────────────────────── Nordpol-Dorf ─────────────────────────
function buildWorldScene(T, scene, track, kit, G) {
  const rnd = seeded(24);
  const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler();
  const place = (x, y, z, h = 0, s = 1) => M.compose(new T.Vector3(x, y, z), Q.setFromEuler(E.set(0, h, 0)), new T.Vector3(s, s, s)).clone();
  const instances = (geo, mat, list) => {
    const m = new T.InstancedMesh(geo, mat, list.length);
    list.forEach((x, i) => m.setMatrixAt(i, x));
    m.frustumCulled = false;
    scene.add(m);
    return m;
  };

  // Himmel, Mond, Sterne, Nordlicht
  const sky = new T.Mesh(new T.SphereGeometry(600, 24, 16), new T.MeshBasicMaterial({
    side: T.BackSide, fog: false, depthWrite: false,
    map: canvasTexture(T, 1024, 512, (g, w, h) => {
      const l = g.createLinearGradient(0, 0, 0, h);
      l.addColorStop(0, '#0d1440'); l.addColorStop(.28, '#24307a'); l.addColorStop(.42, '#6c5aa8'); l.addColorStop(.5, '#f0a08c'); l.addColorStop(.53, '#a9b7e2'); l.addColorStop(1, '#a9b7e2');
      g.fillStyle = l; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${.3 + rnd() * .7})`; const r = rnd() * 1.5 + .4; g.beginPath(); g.arc(rnd() * w, rnd() * h * .36, r, 0, 7); g.fill(); }
      for (let b = 0; b < 3; b++) for (let x = 0; x < w; x += 4) {
        const y = 80 + b * 26 + Math.sin(x / w * Math.PI * 4 + b * 2) * 20;
        const v = g.createLinearGradient(0, y - 46, 0, y + 14);
        v.addColorStop(0, 'rgba(90,255,190,0)'); v.addColorStop(.8, `rgba(90,255,190,${.13 + .1 * Math.sin(x / w * Math.PI * 6 + b)})`); v.addColorStop(1, 'rgba(120,200,255,0)');
        g.fillStyle = v; g.fillRect(x, y - 46, 4, 60);
      }
      g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(300, 120, 15, 0, 7); g.fill();
    }),
  }));
  sky.renderOrder = -1;
  scene.add(sky);
  scene.fog = new T.Fog('#a3a6da', 70, 330);
  const hemi = new T.HemisphereLight('#dfe6ff', '#a79fce', 2.6);
  scene.add(hemi);
  const sun = new T.DirectionalLight('#ffd9b8', 1.9);
  sun.position.set(-60, 70, 40);
  scene.add(sun);

  // Schneelandschaft mit sanften Hügeln abseits der Strecke
  const ground = new T.PlaneGeometry(1200, 1200, 120, 120).toNonIndexed();
  ground.rotateX(-Math.PI / 2);
  const gp = ground.attributes.position;
  const hill = (x, z) => {
    const near = track.nearest(x, z), flat = 24 + 14 * track.zone('metro', near.s, 10) + 30 * track.zone('see', near.s, 10), away = clamp((near.dist - flat) / 40, 0, 1);
    return track.height(near.s) * (1 - away) - .4 + away * (4 + 3.5 * Math.sin(x * .045) + 3.5 * Math.cos(z * .05 + x * .02));
  };
  const cache = new Map();
  for (let i = 0; i < gp.count; i++) {
    const key = gp.getX(i) + ',' + gp.getZ(i);
    if (!cache.has(key)) cache.set(key, hill(gp.getX(i), gp.getZ(i)));
    gp.setY(i, cache.get(key));
  }
  ground.computeVertexNormals();
  // Schnee, nur am See Eis und in Irland Wiese
  {
    const tones = new Float32Array(gp.count * 3), c = new T.Color(), tint = seeded(19);
    for (let i = 0; i < gp.count; i += 3) {
      const q = track.nearest((gp.getX(i) + gp.getX(i + 1) + gp.getX(i + 2)) / 3, (gp.getZ(i) + gp.getZ(i + 1) + gp.getZ(i + 2)) / 3);
      c.set(q.dist < 52 && track.zone('see', q.s, 1) > 0 ? '#a9d9f0' : q.dist < 88 && track.zone('irland', q.s, 1) > 0 ? ['#4f9a4a', '#5aa653', '#468c45'][Math.floor(tint() * 3)] : '#eaf1ff');
      for (let k = 0; k < 3; k++) tones.set([c.r, c.g, c.b], (i + k) * 3);
    }
    ground.setAttribute('color', new T.BufferAttribute(tones, 3));
  }
  scene.add(new T.Mesh(ground, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })));

  // Fahrbahn, Zuckerstangen-Randsteine und Schneewälle als Bänder
  const ribbon = (d0, d1, y0, y1, color) => {
    const pos = [], col = [], c = new T.Color();
    for (let i = 0; i < track.n; i++) {
      const s0 = i * track.step, s1 = s0 + track.step;
      const a = track.at(s0, d0), b = track.at(s0, d1), e = track.at(s1, d0), f = track.at(s1, d1);
      pos.push(a.x, a.y + y0, a.z, b.x, b.y + y1, b.z, e.x, e.y + y0, e.z, b.x, b.y + y1, b.z, f.x, f.y + y1, f.z, e.x, e.y + y0, e.z);
      c.set(color(i));
      for (let j = 0; j < 6; j++) col.push(c.r, c.g, c.b);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    scene.add(new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })));
  };
  // Jeder Abschnitt hat seinen eigenen Belag: Eis, Holzbohlen, Beton, Lava, Feldweg
  const themed = (normal, by) => i => { const at = i * track.step, name = Object.keys(by).find(z => track.zone(z, at, 4) > .5); return (name ? by[name] : normal)(i); };
  const two = (a, b, every = 8) => i => (i % every < every / 2 ? a : b);
  ribbon(-HALF, HALF, .02, .02, themed(two('#8199cf', '#7b92c8'), { see: two('#bfe8f8', '#b3e0f4'), klamm: two('#93612f', '#835427', 2), metro: two('#565666', '#505060'), island: two('#4d4a63', '#474459'), irland: two('#94805a', '#8b7752') }));
  ribbon(-.14, .14, .04, .04, themed(two('#dce8ff', '#7f96cb', 6), { see: two('#e8f9ff', '#b9e4f6', 6), klamm: two('#93612f', '#835427', 2), metro: two('#ffd34d', '#54545f', 6), island: two('#ff9a4a', '#4a475e', 6), irland: two('#a8946c', '#8f7b55', 6) }));
  for (const side of [-1, 1]) {
    ribbon(side * HALF, side * (HALF + .8), .08, .1, two('#e01b2e', '#ffffff', 4));
    ribbon(side * (HALF + .8), side * (HALF + 3.4), .06, .75, themed(() => '#f4f8ff', { see: () => '#eef9ff', klamm: () => '#dcecff', metro: () => '#6c6c7c', island: two('#4b475b', '#3a3747', 5), irland: two('#5aa653', '#4f9a4a') }));
    ribbon(side * (HALF + 3.4), side * (HALF + 5.6), .75, -1.6, themed(() => '#dfe8fb', { see: () => '#d3ecf9', klamm: () => '#6f86ba', metro: () => '#4a4a58', island: () => '#34313f', irland: () => '#3f7f3c' }));
  }

  // Bäume, Häuser und Figuren – immer mit Abstand zur Strecke
  const used = [];
  // So weit halten Dorf und Wald Abstand von den Abschnitten
  const KEEP = { see: 60, klamm: 48, metro: 50, island: 95, irland: 90 };
  const wild = (x, z) => { const q = track.nearest(x, z); return !Object.keys(KEEP).some(n => q.dist < KEEP[n] && track.zone(n, q.s, 1) > 0); };
  const free = (x, z, r) => track.nearest(x, z).dist > HALF + 5.5 + r && used.every(u => (u[0] - x) ** 2 + (u[1] - z) ** 2 > (u[2] + r) ** 2);
  const beside = (s, d, r) => { const p = track.at(s, d); if (!free(p.x, p.z, r) || !wild(p.x, p.z)) return null; used.push([p.x, p.z, r]); return p; };
  const houses = [[], [], []], trees = [], men = [], canes = [];
  let hi = 0;
  for (let s = 14; s < track.length - 8; s += 24) {
    const side = hi % 2 ? 1 : -1;
    const p = beside(s, side * (HALF + 10.5 + rnd() * 3), 4.4);
    // Vorderseite zur Strecke drehen: Blickrichtung quer zur Fahrtrichtung
    if (p) houses[hi % 3].push(place(p.x, p.y - .2, p.z, p.h + side * Math.PI / 2, .95 + rnd() * .3));
    hi++;
  }
  for (let s = 5; s < track.length; s += 37) { const side = rnd() < .5 ? 1 : -1, p = beside(s, side * (HALF + 7.6), 1.2); if (p) men.push(place(p.x, p.y - .2, p.z, p.h + side * Math.PI / 2 + .5, .75 + rnd() * .3)); }
  for (let s = 20; s < track.length; s += 45) for (const side of [-1, 1]) { const p = beside(s, side * (HALF + 6.6), .7); if (p) canes.push(place(p.x, p.y - .3, p.z, p.h + (side < 0 ? Math.PI : 0), .9)); }
  for (let i = 0; i < 2200 && trees.length < 520; i++) {
    const p = track.at(rnd() * track.length, (rnd() < .5 ? -1 : 1) * (HALF + 8 + rnd() * rnd() * 75));
    if (!free(p.x, p.z, 1.9) || !wild(p.x, p.z)) continue;
    used.push([p.x, p.z, 1.9]);
    trees.push(place(p.x, hill(p.x, p.z) - .2, p.z, rnd() * 6, .7 + rnd() * .8));
  }
  houses.forEach((list, i) => { instances(G.houses[i].solid, kit.mat, list); instances(G.houses[i].light, kit.glow, list); });
  instances(G.tree, kit.mat, trees);
  instances(G.snowman, kit.mat, men);
  instances(G.cane, kit.mat, canes);
  const peaks = [];
  for (let i = 0; i < 16; i++) { const w = i / 16 * Math.PI * 2 + rnd() * .2, r = 410 + rnd() * 60; peaks.push(place(Math.cos(w) * r, -6, Math.sin(w) * r, rnd() * 6, .7 + rnd() * .7)); }
  const mountainMat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false });
  instances(G.mountain, mountainMat, peaks);

  // Riesentanne mit Kugeln im Innenfeld
  const big = new T.Mesh(G.tree, kit.mat);
  big.scale.setScalar(6); big.position.y = hill(0, 0) - 1;
  scene.add(big);

  // Lichterketten: links und rechts von Mast zu Mast, dazu Girlanden quer über die Strecke
  const colors = ['#ff4d5e', '#ffd34d', '#57e389', '#58b7ff', '#ff8ae2'];
  const poles = [], bulbs = [], wire = [];
  const sides = HALF + 3.9, spans = Math.round(track.length / 22), gap = track.length / spans;
  const chain = (a, b, sag, count) => {
    let last = a;
    for (let i = 1; i <= count; i++) {
      const t = i / count, p = [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t)];
      wire.push(...last, ...p);
      if (i < count) bulbs.push([p[0], p[1] - .2, p[2]]);
      last = p;
    }
  };
  // Wo eine Girlande die Strecke quert, sind die Masten höher, damit sie auch an Hügeln über dem Blick hängt
  const tall = i => (i % spans % 3 === 1 ? 1.5 : 1), bare = i => ['klamm', 'metro', 'irland'].some(n => track.zone(n, i * gap, 1) > 0);
  const top = (i, d) => { const p = track.at(i * gap, d); return [p.x, p.y + 5.2 * tall(i), p.z]; };
  for (let i = 0; i < spans; i++) {
    if (bare(i)) continue;
    for (const side of [-1, 1]) {
      const p = track.at(i * gap, side * sides);
      poles.push(place(p.x, p.y + .2, p.z, 0, tall(i)));
      if (!bare(i + 1)) chain(top(i, side * sides), top(i + 1, side * sides), 1.1, 9);
    }
    if (tall(i) > 1) chain(top(i, -sides), top(i, sides), .7, 12);
  }
  for (let i = 0; i < 150; i++) { const t = i / 150, w = t * 50, r = 13.5 * (1 - t) + .4; bulbs.push([Math.cos(w) * r, big.position.y + 9 + t * 29, Math.sin(w) * r]); }
  instances(G.pole, kit.mat, poles);
  const wg = new T.BufferGeometry();
  wg.setAttribute('position', new T.Float32BufferAttribute(wire, 3));
  scene.add(new T.LineSegments(wg, new T.LineBasicMaterial({ color: '#1d2a4d' })));
  const bulbMesh = instances(new T.SphereGeometry(.17, 6, 5), new T.MeshBasicMaterial(), bulbs.map(b => place(...b)));
  const col = new T.Color();
  bulbs.forEach((_, i) => bulbMesh.setColorAt(i, col.set(colors[i % 5])));
  const spark = canvasTexture(T, 64, 64, g => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  });
  const halos = [0, 1].map(k => {
    const pos = [], c = [];
    bulbs.forEach((b, i) => { if (i % 2 !== k) return; pos.push(...b); col.set(colors[i % 5]); c.push(col.r, col.g, col.b); });
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    const m = new T.PointsMaterial({ size: 2.4, map: spark, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
    scene.add(new T.Points(g, m));
    return m;
  });

  // ── Laternenklamm (Türchen 13): Felswände, gefrorene Wasserfälle, Laternen, Felstor ──
  const lamps = [], glowAt = [];
  {
    const Z = ZONES.klamm, len = Z.to - Z.from, cols = Math.round(len / 5), noise = seeded(13);
    // Querschnitt der Wand: Abstand von der Fahrbahn, Höhe, Farbe
    const profile = [[4.4, -1, '#4a5f96'], [5.4, 6, '#40548a'], [7, 12, '#4c639c'], [8.2, 19, '#5a72ac'], [11, 21, '#f4f8ff'], [18, 20, '#f4f8ff'], [30, -4, '#5a72ac']];
    const pos = [], colr = [], c = new T.Color();
    for (const side of [-1, 1]) {
      const grid = [];
      for (let i = 0; i <= cols; i++) {
        const s = Z.from + len * i / cols, rise = smooth(i / 4) * smooth((cols - i) / 4);
        grid.push(profile.map(([d, y], j) => { const wob = j && j < 6 ? (noise() - .5) * 2.4 : 0, q = track.at(s, side * (HALF + d + Math.max(-.6, wob))); return [q.x, q.y + (y > 0 ? y * rise + wob * rise : y), q.z]; }));
      }
      for (let i = 0; i < cols; i++) for (let j = 0; j < profile.length - 1; j++) {
        // gefrorene Wasserfälle alle paar Spalten an der Innenwand
        const ice = j < 4 && (i + (side > 0 ? 4 : 0)) % 9 < 2 && i > 3 && i < cols - 4;
        const [a, b, d, e] = [grid[i][j], grid[i][j + 1], grid[i + 1][j], grid[i + 1][j + 1]];
        pos.push(...a, ...b, ...d, ...b, ...e, ...d);
        c.set(ice ? (i % 2 ? '#a9e6ff' : '#d9f6ff') : profile[j + 1][2]).multiplyScalar(ice ? 1 : .86 + noise() * .24);
        for (let k = 0; k < 6; k++) colr.push(c.r, c.g, c.b);
      }
    }
    // Felstor: ein kurzer Tunnel in der Mitte
    const g0 = Z.from + len * .55, ring = 9;
    for (let i = 0; i < 6; i++) for (let j = 0; j < ring; j++) {
      const pt = (s, w, out) => { const q = track.at(s, Math.cos(w) * (HALF + 5 + out)); return [q.x, q.y + Math.sin(w) * (9.5 + out), q.z]; };
      const s0 = g0 + i * 4, s1 = s0 + 4, w0 = Math.PI * j / ring, w1 = Math.PI * (j + 1) / ring;
      for (const [out, color] of [[0, '#3a4a7c'], [3, '#eef4ff']]) {
        pos.push(...pt(s0, w0, out), ...pt(s0, w1, out), ...pt(s1, w0, out), ...pt(s0, w1, out), ...pt(s1, w1, out), ...pt(s1, w0, out));
        c.set(color).multiplyScalar(.85 + noise() * .25);
        for (let k = 0; k < 6; k++) colr.push(c.r, c.g, c.b);
      }
      if (i === 0 || i === 5) { const e = i ? s1 : s0; pos.push(...pt(e, w0, 0), ...pt(e, w1, 0), ...pt(e, w0, 3), ...pt(e, w1, 0), ...pt(e, w1, 3), ...pt(e, w0, 3)); c.set('#6f86ba'); for (let k = 0; k < 6; k++) colr.push(c.r, c.g, c.b); }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(colr, 3));
    g.computeVertexNormals();
    scene.add(new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })));
    for (let s = Z.from + 4; s < Z.to; s += 12) for (const side of [-1, 1]) {
      const q = track.at(s, side * (HALF + 2.2)), h = q.h + (side > 0 ? 0 : Math.PI); // Arm zeigt zur Fahrbahn
      lamps.push(place(q.x, q.y + .2, q.z, h));
      const l = track.at(s, side * (HALF + 1.5));
      glowAt.push([l.x, l.y + 2.55, l.z]);
    }
  }
  instances(G.lantern.solid, kit.mat, lamps);
  instances(G.lantern.light, kit.glow, lamps);

  // ── Vulkaninsel (Türchen 7): Vulkan, Geysire, Thermalbad, Torfhäuser, Papageitaucher-Band ──
  const I = ZONES.island, geysers = [], smoke = [];
  const column = new T.CylinderGeometry(1.5, .5, 1, 9, 1, true); column.translate(0, .5, 0);
  const steamMat = new T.MeshBasicMaterial({ color: '#dff6ff', transparent: true, opacity: .55, depthWrite: false, side: T.DoubleSide });
  const smokeMat = new T.MeshLambertMaterial({ color: '#8a86a0', transparent: true, opacity: .55, flatShading: true, depthWrite: false });
  {
    const v = track.at(I.from + 168, -128), base = hill(v.x, v.z), noise = seeded(7);
    const steps = [[62, -6, '#3b3547'], [44, 14, '#453d52'], [28, 33, '#4b4056'], [15, 50, '#574558'], [11, 55, '#f2f5ff'], [8.5, 52, '#ff7a1a']];
    const pos = [], col2 = [], c = new T.Color(), ring = 16;
    const pt = steps.map(([rad, y], j) => Array.from({ length: ring }, (_, i) => { const w = i / ring * Math.PI * 2, q = rad * (1 + (j < 4 ? (noise() - .5) * .16 : 0)); return [v.x + Math.cos(w) * q, base + y, v.z + Math.sin(w) * q]; }));
    for (let j = 0; j < steps.length - 1; j++) for (let i = 0; i < ring; i++) {
      const n = (i + 1) % ring, lava = i % 5 === 1 && j < 4 && !(j === 0 && i % 2);
      pos.push(...pt[j][i], ...pt[j + 1][i], ...pt[j][n], ...pt[j + 1][i], ...pt[j + 1][n], ...pt[j][n]);
      c.set(steps[j + 1][2]).multiplyScalar(.85 + noise() * .3);
      for (let k = 0; k < 6; k++) col2.push(c.r, c.g, c.b);
      if (lava) { // schmaler Lavastrom knapp über der Flanke
        const m = (a, b, t) => a.map((x, q) => lerp(x, b[q], t) + (q === 1 ? .6 : 0));
        const quad = [m(pt[j][i], pt[j][n], .38), m(pt[j + 1][i], pt[j + 1][n], .36), m(pt[j][i], pt[j][n], .62), m(pt[j + 1][i], pt[j + 1][n], .64)];
        glowAt.lava ||= []; glowAt.lava.push(...quad[0], ...quad[1], ...quad[2], ...quad[1], ...quad[3], ...quad[2]);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col2, 3)); g.computeVertexNormals();
    scene.add(new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, fog: false })));
    const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(glowAt.lava, 3));
    scene.add(new T.Mesh(lg, new T.MeshBasicMaterial({ color: '#ff7a1a', side: T.DoubleSide, fog: false })));
    const pit = new T.Mesh(new T.CircleGeometry(9.2, 14), new T.MeshBasicMaterial({ color: '#ffb52e', fog: false }));
    pit.rotation.x = -Math.PI / 2; pit.position.set(v.x, base + 52.6, v.z); scene.add(pit);
    const puff = new T.IcosahedronGeometry(6, 1);
    for (let i = 0; i < 7; i++) { const m = new T.Mesh(puff, smokeMat); m.position.set(v.x, base + 54, v.z); scene.add(m); smoke.push({ m, y: base + 54, x: v.x, k: i / 7 }); }
    glowAt.fire = [v.x, base + 58, v.z];

    // Thermalbad mit badendem Schneemann
    const b = track.at(I.from + 62, HALF + 17), pool = new T.Mesh(new T.CircleGeometry(7, 18), new T.MeshBasicMaterial({ color: '#4fd8e6' }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(b.x, b.y + .25, b.z); scene.add(pool);
    const stones = Array.from({ length: 17 }, (_, i) => { const w = i / 17 * Math.PI * 2; return place(b.x + Math.cos(w) * 7.3, b.y - .5, b.z + Math.sin(w) * 7.3, w, .3 + noise() * .08); });
    const bather = new T.Mesh(G.snowman, kit.mat); bather.position.set(b.x, b.y - 1.6, b.z); bather.rotation.y = b.h - Math.PI / 2; scene.add(bather);
    for (let i = 0; i < 26; i++) { const s = I.from + 6 + noise() * (I.to - I.from - 12), side = noise() < .5 ? -1 : 1, q = track.at(s, side * (HALF + 7 + noise() * 16)); if (Math.hypot(q.x - b.x, q.z - b.z) > 11) stones.push(place(q.x, hill(q.x, q.z) - .3, q.z, noise() * 6, .8 + noise() * 1.1)); }
    instances(G.basalt, kit.mat, stones);
    const turf = [[30, -1], [150, 1], [186, 1]].map(([s, side]) => { const q = track.at(I.from + s, side * (HALF + 14)); return place(q.x, q.y - .4, q.z, q.h + side * Math.PI / 2, 1.1); });
    instances(G.turf.solid, kit.mat, turf); instances(G.turf.light, kit.glow, turf);
    const herd = [[52, -1, 9], [60, -1, 13], [112, 1, 10], [172, -1, 11]].map(([s, side, d]) => { const q = track.at(I.from + s, side * (HALF + d)); return place(q.x, q.y - .3, q.z, q.h + side * (1 + noise()), 1.05); });
    instances(G.horse, kit.mat, herd);
    const band = [0, 1, 2, 3].map(i => { const q = track.at(I.from + 88 + i * 2.6, HALF + 7.4); return place(q.x, q.y + .1, q.z, q.h + Math.PI / 2 + .5, i ? 1 : 1.5); });
    instances(G.puffin, kit.mat, band);
    for (const [s, side] of [[18, 1], [78, -1], [128, 1], [160, -1]]) {
      const q = track.at(I.from + s, side * (HALF + 8)), m = new T.Mesh(column, steamMat);
      m.position.set(q.x, q.y - .3, q.z); scene.add(m); geysers.push({ m, phase: s, high: 13 });
    }
  }
  // Streifen entlang eines Teilstücks der Strecke, zum Beispiel Bahnsteig, Gleise oder Regenbogen
  const strips = { matt: [[], []], hell: [[], []] };
  const strip = (kind, from, to, d0, d1, y0, y1, color) => {
    const [pos, col] = strips[kind], c = new T.Color(), count = Math.round((to - from) / 2.5), w = (to - from) / count;
    for (let i = 0; i < count; i++) {
      const tone = color(i); if (!tone) continue;
      const pt = (s, d, y) => { const q = track.at(s, d); return [q.x, q.y + y, q.z]; }, s0 = from + i * w, s1 = s0 + w;
      const a = pt(s0, d0, y0), b = pt(s0, d1, y1), e = pt(s1, d0, y0), f = pt(s1, d1, y1);
      pos.push(...a, ...b, ...e, ...b, ...f, ...e);
      c.set(tone); for (let k = 0; k < 6; k++) col.push(c.r, c.g, c.b);
    }
  };
  // Ein großes Bauwerk abseits, auf der Seite mit mehr Platz zur Strecke
  const landmark = (s, d) => { const [a, b] = [-1, 1].map(side => track.at(s, side * d)); return track.nearest(a.x, a.z).dist > track.nearest(b.x, b.z).dist ? a : b; };
  const facing = (p, s) => { const q = track.at(s); return Math.atan2(q.x - p.x, q.z - p.z); };
  const board = (w, h, draw) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, map: canvasTexture(T, 512, Math.round(512 * h / w), draw) }));
  const upright = (m, s, d, y) => { const q = track.at(s, d); m.position.set(q.x, q.y + y, q.z); m.rotation.y = q.h + Math.PI; scene.add(m); };

  // ── Eislaufsee (Türchen 10): Schloss auf dem Felsen, Punschhütte, Wichtel auf Kufen ──
  const skaters = [];
  {
    const Z = ZONES.see, c = landmark(Z.from + 215, 88), castle = [place(c.x, hill(c.x, c.z) - 4, c.z, facing(c, Z.from + 60), 1.25)];
    instances(G.castle.solid, kit.mat, castle); instances(G.castle.light, kit.glow, castle);
    const huts = [[40, 1], [118, -1]].map(([s, side]) => { const q = track.at(Z.from + s, side * (HALF + 13)); return place(q.x, q.y - .5, q.z, q.h + side * Math.PI / 2, 1.15); });
    instances(G.hut.solid, kit.mat, huts); instances(G.hut.light, kit.glow, huts);
    instances(G.goal, kit.mat, [[78, 1, 0], [100, 1, Math.PI]].map(([s, side, turn]) => { const q = track.at(Z.from + s, side * (HALF + 17)); return place(q.x, q.y - .4, q.z, q.h + turn, 1.3); }));
    const looks = [['#2f7fe0', '#e01b2e'], ['#e01b2e', '#22a35a'], ['#22a35a', '#f2b632'], ['#a743d8', '#58b7ff']].map(([a, b]) => G.folk(a, b, true));
    [[28, -1, 11, 3.5], [66, -1, 12, 4], [88, 1, 12, 4], [96, 1, 16, 6], [132, 1, 11, 3.5], [150, -1, 11, 3.5], [172, 1, 12, 4]].forEach(([s, side, d, r], i) => {
      const q = track.at(Z.from + s, side * (HALF + d)), m = new T.Mesh(looks[i % 4], kit.mat);
      m.scale.setScalar(1.35); scene.add(m); skaters.push({ m, x: q.x, y: q.y - .2, z: q.z, r, w: (i % 2 ? -1 : 1) * (.7 + i * .08), p: i });
    });
  }

  // ── Prager Metro (Türchen 23): Röhre mit den bunten Kuppelkacheln, Bahnsteige, drei Stationen ──
  {
    const { from, to } = TUNNEL, rings = Math.round((to - from) / 5), cols = 16, w = (to - from) / rings;
    const lines = [{ tones: ['#3fae6a', '#d9b64a'], sign: '#1f9d55', id: 'A', name: 'Staroměstská' }, { tones: ['#f2c230', '#e58a2b'], sign: '#d9a400', id: 'B', name: 'Náměstí Republiky' }, { tones: ['#d8394a', '#b9c0d0'], sign: '#d3182c', id: 'C', name: 'Vyšehrad' }];
    const tile = { pos: [], col: [], uv: [] }, mound = { pos: [], col: [] }, c = new T.Color(), noise = seeded(23);
    // Innen eine halbe Ellipse, außen ein verschneiter Hügel darüber
    const inner = (s, k) => { const a = Math.PI * k / cols, q = track.at(s, Math.cos(a) * 20); return [q.x, q.y - .3 + Math.sin(a) * 10.3, q.z]; };
    const outer = (s, k) => { const a = Math.PI * k / cols, bend = track.at(s).k, d = Math.cos(a) * 44, q = track.at(s, d * bend > 0 ? Math.sign(d) * Math.min(Math.abs(d), .8 / Math.abs(bend)) : d); return [q.x, q.y - 1 + Math.sin(a) ** .8 * 14, q.z]; };
    const quad = (o, a, b, d, e, color, f = 1) => { o.pos.push(...a, ...b, ...d, ...b, ...e, ...d); c.set(color).multiplyScalar(f); for (let k = 0; k < 6; k++) o.col.push(c.r, c.g, c.b); };
    for (let i = 0; i < rings; i++) for (let k = 0; k < cols; k++) {
      const s0 = from + i * w, s1 = s0 + w, line = lines[Math.floor(i / rings * 3)];
      quad(tile, inner(s0, k), inner(s0, k + 1), inner(s1, k), inner(s1, k + 1), line.tones[k > 5 && k < 10 ? 1 : (k + i) % 4 ? 0 : 1], .92 + noise() * .16);
      tile.uv.push(0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0);
      quad(mound, outer(s0, k), outer(s0, k + 1), outer(s1, k), outer(s1, k + 1), '#eaf1ff', .95 + noise() * .05);
    }
    for (const s of [from, to]) for (let k = 0; k < cols; k++) quad(mound, inner(s, k), inner(s, k + 1), outer(s, k), outer(s, k + 1), k % 2 ? '#7d7690' : '#736c86');
    const build = (o, mat) => {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(o.pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(o.col, 3));
      if (o.uv) g.setAttribute('uv', new T.Float32BufferAttribute(o.uv, 2));
      g.computeVertexNormals(); scene.add(new T.Mesh(g, mat));
    };
    const dimple = canvasTexture(T, 64, 64, g => {
      g.fillStyle = '#c4c4c4'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#777'; g.lineWidth = 2; g.strokeRect(0, 0, 64, 64);
      const l = g.createRadialGradient(26, 24, 3, 32, 32, 25); l.addColorStop(0, '#ffffff'); l.addColorStop(.7, '#d0d0d0'); l.addColorStop(1, '#848484');
      g.fillStyle = l; g.beginPath(); g.arc(32, 32, 24, 0, 7); g.fill();
    });
    build(tile, new T.MeshBasicMaterial({ vertexColors: true, map: dimple, side: T.DoubleSide }));
    build(mound, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide }));
    for (const side of [-1, 1]) {
      strip('matt', from, to, side * 13, side * 20, 1.1, 1.1, i => (i % 2 ? '#a9a6b4' : '#9d9aa9'));
      strip('matt', from, to, side * 13, side * 13, -.6, 1.1, () => '#5c5868');
      strip('hell', from, to, side * 13.1, side * 13.6, 1.14, 1.14, () => '#ffd34d');
      strip('hell', from, to, side * 4.7, side * 5.5, 9.25, 9.25, i => (i % 3 ? '#fff6d8' : null));
      for (const x of [-.75, .75]) strip('matt', ZONES.metro.from + 6, ZONES.metro.to - 6, side * RAIL + x - .09, side * RAIL + x + .09, .055, .055, () => '#d5d9e4');
    }
    lines.forEach((l, i) => upright(board(9, 1.7, (g, bw, bh) => {
      g.fillStyle = '#14162a'; g.beginPath(); g.roundRect(0, 0, bw, bh, 16); g.fill(); g.fillStyle = l.sign; g.beginPath(); g.arc(50, bh / 2, 34, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.font = '900 46px system-ui, sans-serif'; g.fillText(l.id, 50, bh / 2 + 3); g.textAlign = 'left'; g.font = '800 42px system-ui, sans-serif'; g.fillText(l.name, 104, bh / 2 + 3, bw - 120);
    }), lerp(from, to, (i + .4) / 3), 0, 7.4));
    upright(board(13, 3.6, (g, bw, bh) => {
      g.fillStyle = '#c8102e'; g.beginPath(); g.roundRect(0, 0, bw, bh, 20); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(18, 18, 106, bh - 36, 14); g.fill();
      g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#c8102e'; g.font = '900 92px system-ui, sans-serif'; g.fillText('M', 71, bh / 2 + 5); g.fillStyle = '#fff'; g.font = '900 88px system-ui, sans-serif'; g.fillText('METRO', 318, bh / 2 + 5);
    }), from - .5, 0, 12.2);
    const crowd = [[], [], []];
    for (let i = 0; i < 27; i++) { const side = i % 2 ? 1 : -1, q = track.at(from + 5 + i * (to - from - 10) / 27, side * (14.6 + noise() * 2.6)); crowd[i % 3].push(place(q.x, q.y + 1.1, q.z, q.h + side * Math.PI / 2 + noise() - .5, 1 + noise() * .2)); }
    [['#2f7fe0', '#f2b632'], ['#a3201f', '#58b7ff'], ['#22a35a', '#e01b2e']].forEach(([a, b], i) => instances(G.folk(a, b), kit.mat, crowd[i]));
  }

  // ── Irland (Türchen 19): grüne Hügel, Schafe, Cottages und die Regenbogenstraße ──
  {
    const Z = ZONES.irland, noise = seeded(17), walls = [], flock = [];
    RAINBOW_COLORS.forEach((color, i) => { const w = HALF * 2 / 7; strip('hell', RAINBOW.from, RAINBOW.to, -HALF + i * w, -HALF + (i + 1) * w, .05, .05, () => color); });
    const bows = [0, .5, 1].map(f => { const q = track.at(lerp(RAINBOW.from, RAINBOW.to, f)); return place(q.x, q.y - 1.5, q.z, q.h); });
    instances(G.rainbow, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .78, depthWrite: false }), bows);
    for (let s = Z.from + 4; s < Z.to - 3; s += 3.4) for (const side of [-1, 1]) { if (noise() < .08) continue; const q = track.at(s, side * (HALF + 7)); if (track.nearest(q.x, q.z).dist > HALF + 6) walls.push(place(q.x, q.y - .5, q.z, q.h, 1.1)); }
    instances(G.wall, kit.mat, walls);
    const homes = [[24, -1, 16], [52, 1, 19], [160, -1, 17]].map(([s, side, d]) => { const q = track.at(Z.from + s, side * (HALF + d)); return place(q.x, hill(q.x, q.z), q.z, q.h + side * Math.PI / 2, 1.25); });
    instances(G.cottage.solid, kit.mat, homes); instances(G.cottage.light, kit.glow, homes);
    for (let i = 0; i < 26; i++) { const side = noise() < .5 ? -1 : 1, q = track.at(Z.from + 4 + noise() * (Z.to - Z.from - 8), side * (HALF + 10 + noise() * 22)); if (track.nearest(q.x, q.z).dist > HALF + 9) flock.push(place(q.x, hill(q.x, q.z) - .1, q.z, noise() * 6, .9 + noise() * .4)); }
    instances(G.sheep, kit.mat, flock);
    const crosses = [[76, -1], [178, 1]].map(([s, side]) => { const q = track.at(Z.from + s, side * (HALF + 10)); return place(q.x, q.y - .4, q.z, q.h + Math.PI, 1.3); });
    instances(G.cross, kit.mat, crosses);
    instances(G.pot, kit.mat, [-1, 1].map(side => { const q = track.at(RAINBOW.to, side * (HALF + 4.6)); return place(q.x, q.y + .1, q.z, 0, 1.1); }));
    const l = landmark(Z.from + 110, 74), tower = [place(l.x, hill(l.x, l.z) - 3, l.z)];
    instances(G.lighthouse.solid, kit.mat, tower); instances(G.lighthouse.light, kit.glow, tower);
    glowAt.push([l.x, hill(l.x, l.z) + 25.4, l.z]);
  }
  for (const [kind, Mat] of [['matt', T.MeshLambertMaterial], ['hell', T.MeshBasicMaterial]]) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(strips[kind][0], 3)); g.setAttribute('color', new T.Float32BufferAttribute(strips[kind][1], 3)); g.computeVertexNormals();
    scene.add(new T.Mesh(g, new Mat({ vertexColors: true, side: T.DoubleSide })));
  }
  const lampHalo = new T.BufferGeometry();
  lampHalo.setAttribute('position', new T.Float32BufferAttribute(glowAt.flat(), 3));
  scene.add(new T.Points(lampHalo, new T.PointsMaterial({ size: 5, map: spark, color: '#ffb84d', transparent: true, opacity: .8, depthWrite: false, blending: T.AdditiveBlending })));
  const fire = new T.Sprite(new T.SpriteMaterial({ map: spark, color: '#ff6a1f', transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
  fire.position.set(...glowAt.fire); fire.scale.setScalar(75); scene.add(fire);
  // Polarlicht: Vorhänge, die über der Insel aufleuchten
  const veilMap = canvasTexture(T, 256, 128, (g, w, h) => { for (let x = 0; x < w; x += 2) { const v = g.createLinearGradient(0, 0, 0, h), a = (.35 + .3 * Math.sin(x * .11) + .25 * Math.sin(x * .37)) * Math.sin(Math.PI * x / w); /* an den Enden auslaufend */ v.addColorStop(0, 'rgba(140,90,255,0)'); v.addColorStop(.5, `rgba(110,140,255,${a * .5})`); v.addColorStop(.85, `rgba(80,255,170,${a})`); v.addColorStop(1, 'rgba(80,255,170,0)'); g.fillStyle = v; g.fillRect(x, 0, 2, h); } });
  const veils = [0, 1, 2].map(i => {
    const m = new T.Mesh(new T.CylinderGeometry(300 + i * 60, 300 + i * 60, 130, 48, 1, true, i * 1.9, 2.3), new T.MeshBasicMaterial({ map: veilMap, transparent: true, side: T.BackSide, fog: false, depthWrite: false, blending: T.AdditiveBlending }));
    scene.add(m);
    return m;
  });
  // Licht je Abschnitt: Nebel, Himmel, Umgebungslicht, Sonne, Schneefall
  const MOODS = [['klamm', '#6f86c4', '#a9b8ea', 1.9, 1.3, 1], ['island', '#3a3f7c', '#5a62a8', 1.6, .8, 1], ['see', '#8b9ede', '#b4bff0', 2.3, 1.7, 1], ['metro', '#3d3850', '#ffffff', 2, .5, 0], ['irland', '#93b4c8', '#bcd2ea', 2.4, 1.9, .3]]
    .map(([name, fog, tone, amb, dir, flakes]) => ({ name, fog: new T.Color(fog), tone: new T.Color(tone), amb, dir, flakes }));
  // Stimmung passend zum Abschnitt, dazu Geysire, Rauch, Polarlicht und Eisläufer. Gibt zurück, wie dicht es schneit.
  function mood(s, t, eye) {
    const n = track.zone('island', s + 10, 45);
    let amb = 2.6, dir = 1.9, flakes = 1;
    scene.fog.color.set('#a3a6da'); sky.material.color.set('#ffffff');
    for (const m of MOODS) {
      const k = track.zone(m.name, m.name === 'metro' ? s : s + 10, 45); if (!k) continue;
      scene.fog.color.lerp(m.fog, k); sky.material.color.lerp(m.tone, k);
      amb = lerp(amb, m.amb, k); dir = lerp(dir, m.dir, k); flakes = lerp(flakes, m.flakes, k);
    }
    hemi.intensity = amb; sun.intensity = dir;
    for (const k of skaters) { const w = t * k.w + k.p; k.m.position.set(k.x + Math.cos(w) * k.r, k.y, k.z + Math.sin(w) * k.r); k.m.rotation.set(0, -w + (k.w > 0 ? 0 : Math.PI), k.w > 0 ? .18 : -.18); }
    veils.forEach((m, i) => { m.material.opacity = .15 + .85 * n * (.75 + .25 * Math.sin(t * .8 + i * 2)); m.position.set(eye.x, eye.y + 95 + i * 14, eye.z); m.rotation.y = t * .02 * (i % 2 ? 1 : -1); });
    for (const g of geysers) { const f = Math.max(0, Math.sin(t * 1.1 + g.phase)) ** 2; g.m.scale.set(.7 + f * .5, .3 + f * g.high, .7 + f * .5); }
    for (const q of smoke) { const f = (t * .06 + q.k) % 1; q.m.position.set(q.x + f * 22, q.y + f * 48, q.m.position.z); q.m.scale.setScalar(.7 + f * 2); }
    return flakes;
  }

  // Start- und Zielbogen
  const arch = new T.Group(), a0 = track.at(0);
  const banner = canvasTexture(T, 1024, 128, (g, w, h) => {
    g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < 6; x++) for (let y = 0; y < 4; y++) { g.fillStyle = (x + y) % 2 ? '#111' : '#fff'; g.fillRect(x * 32, y * 32, 32, 32); g.fillRect(w - 192 + x * 32, y * 32, 32, 32); }
    g.fillStyle = '#fff'; g.font = '900 78px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WICHTEL-DASH', w / 2, h / 2 + 4);
  });
  const sign = new T.Mesh(new T.PlaneGeometry(20, 2.5), new T.MeshBasicMaterial({ map: banner, side: T.DoubleSide }));
  sign.position.y = 7.4; sign.rotation.y = Math.PI;
  arch.add(sign);
  for (const x of [-10.2, 10.2]) { const p = new T.Mesh(G.cane, kit.mat); p.position.set(x, 0, .1); p.scale.setScalar(1.35); if (x > 0) p.rotation.y = Math.PI; arch.add(p); }
  arch.position.set(a0.x, a0.y - .2, a0.z); arch.rotation.y = a0.h;
  scene.add(arch);

  return { sky, halos, spark, mood, column, steamMat };
}

// ───────────────────────── Klang ─────────────────────────
function createAudio() {
  let ctx = null, master, music, timer = 0, next = 0, pos = 0;
  let muted = false;
  try { muted = localStorage.getItem('wichtel-dash-stumm') === '1'; } catch { /* egal */ }
  // „Jingle Bells“ (1857, gemeinfrei): [Halbton über C5, Länge in Vierteln], null = Pause
  const E = 4, F = 5, Gn = 7, C = 0, D = 2;
  const TUNE = [[E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [Gn, 1], [C, 1.5], [D, .5], [E, 4],
    [F, 1], [F, 1], [F, 1.5], [F, .5], [F, 1], [E, 1], [E, 1], [E, .5], [E, .5], [E, 1], [D, 1], [D, 1], [E, 1], [D, 2], [Gn, 2],
    [E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [Gn, 1], [C, 1.5], [D, .5], [E, 4],
    [F, 1], [F, 1], [F, 1.5], [F, .5], [F, 1], [E, 1], [E, 1], [E, .5], [E, .5], [Gn, 1], [Gn, 1], [F, 1], [D, 1], [C, 4]];
  const BASS = [0, 0, 0, 0, 5, 0, 2, 7, 0, 0, 0, 0, 5, 0, 7, 0]; // ein Grundton pro Takt
  const BEAT = .27;
  const hz = n => 523.25 * 2 ** (n / 12);

  function tone(freq, t, len, { type = 'square', vol = .1, to = freq, out = master } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to !== freq) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + len + .03);
  }
  function noise(t, len, vol, freq) {
    const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(master);
    s.start(t);
  }
  // Noten immer ein Stück im Voraus einplanen, damit die Melodie auch bei Rucklern im Takt bleibt
  let events = null;
  function buildLoop() {
    events = [];
    let b = 0;
    for (const [n, l] of TUNE) { events.push([b, () => tone(hz(n), next + b0 * BEAT, l * BEAT * .9, { vol: .055, out: music })]); b += l; }
    BASS.forEach((n, bar) => [0, 2].forEach(q => events.push([bar * 4 + q, () => tone(hz(n - 24 + (q ? 7 : 0)), next + b0 * BEAT, BEAT * 1.5, { type: 'triangle', vol: .13, out: music })])));
    for (let q = 0; q < 64; q++) events.push([q, () => tone(3600, next + b0 * BEAT, .05, { type: 'triangle', vol: .02, out: music })]);
    events.sort((x, y) => x[0] - y[0]);
  }
  let b0 = 0;
  function schedule() {
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (next + 64 * BEAT < now) { next = now + .05; pos = 0; }
    for (;;) {
      if (pos >= events.length) { pos = 0; next += 64 * BEAT; }
      b0 = events[pos][0];
      const t = next + b0 * BEAT;
      if (t > now + .35) break;
      if (t > now - .02) events[pos][1]();
      pos++;
    }
  }
  const safe = fn => (...a) => { try { if (ctx && ctx.state === 'running') fn(ctx.currentTime, ...a); } catch (e) { console.warn('Ton:', e); } };
  return {
    get muted() { return muted; },
    unlock() {
      try {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          ctx = new AC();
          master = ctx.createGain(); master.gain.value = muted ? 0 : .8; master.connect(ctx.destination);
          music = ctx.createGain(); music.connect(master);
          buildLoop();
        }
        ctx.resume?.().catch?.(() => {});
      } catch (e) { console.warn('Ton:', e); ctx = null; }
    },
    toggle() {
      muted = !muted;
      if (ctx) master.gain.value = muted ? 0 : .8;
      try { localStorage.setItem('wichtel-dash-stumm', muted ? '1' : '0'); } catch { /* egal */ }
      return muted;
    },
    startMusic() { if (!ctx) return; clearInterval(timer); next = ctx.currentTime + .1; pos = 0; music.gain.value = 1; timer = setInterval(schedule, 90); },
    stopMusic() { clearInterval(timer); if (music) music.gain.value = 0; },
    pause(on) { if (ctx) (on ? ctx.suspend() : ctx.resume()).catch(() => {}); },
    close() { clearInterval(timer); ctx?.close?.().catch?.(() => {}); ctx = null; },
    gift: safe(t => { tone(hz(7), t, .09); tone(hz(12), t + .07, .16); }),
    star: safe(t => [0, 4, 7, 12, 16].forEach((n, i) => tone(hz(n + 5), t + i * .055, .2, { vol: .11 }))),
    boost: safe(t => { tone(160, t, .6, { type: 'sawtooth', vol: .12, to: 900 }); noise(t, .6, .18, 2400); }),
    crash: safe(t => { tone(240, t, .4, { vol: .2, to: 45 }); noise(t, .35, .5, 900); }),
    slip: safe(t => tone(1100, t, .55, { type: 'sine', vol: .12, to: 320 })),
    horn: safe(t => { for (const f of [311, 370]) tone(f, t, .55, { type: 'sawtooth', vol: .07 }); }),
    beep: safe((t, high) => tone(hz(high ? 12 : 0), t, high ? .45 : .16, { vol: .12 })),
    over: safe(t => [7, 4, 0, -5].forEach((n, i) => tone(hz(n), t + i * .17, .26, { vol: .12 }))),
  };
}

// ───────────────────────── Oberfläche ─────────────────────────
const CSS = `
.wd { position: fixed; inset: 0; z-index: 90; background: #24307a; color: #fff; font-family: 'Nunito', system-ui, sans-serif; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: none; }
.wd canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.wd [hidden] { display: none !important; }
.wd-hud { position: absolute; z-index: 2; top: 0; left: 0; right: 0; display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; gap: 8px; padding: calc(10px + env(safe-area-inset-top)) 12px 0; pointer-events: none; text-shadow: 0 2px 0 #0a1238, 0 0 10px #0a1238aa; }
.wd-score { font-size: clamp(1.4rem, 5vw, 2.1rem); font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1.1; }
.wd-lives { font-size: 1.15rem; letter-spacing: 1px; margin-top: 2px; white-space: pre-line; }
.wd-mid { text-align: center; }
.wd-time { font-size: clamp(1.9rem, 7vw, 2.8rem); font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
.wd-time.low { color: #ff8b8b; animation: wd-beat .5s infinite alternate; }
@keyframes wd-beat { to { transform: scale(1.12); } }
.wd-boost { width: clamp(96px, 26vw, 180px); height: 12px; margin: 6px auto 0; border-radius: 9px; background: #0a1238aa; border: 2px solid #fff; overflow: hidden; }
.wd-boost i { display: block; height: 100%; background: #58b7ff; transform-origin: 0 50%; transform: scaleX(1); }
.wd-boost.full i { background: #ffd34d; }
.wd-tools { display: flex; justify-content: flex-end; gap: 8px; pointer-events: auto; }
.wd-tools button { width: 44px; height: 44px; border-radius: 50%; border: 0; background: #0a1238aa; color: #fff; font-size: 1.15rem; }
.wd-pop { position: absolute; left: 50%; top: 40%; transform: translateX(-50%); font-weight: 800; font-size: 1.6rem; pointer-events: none; text-shadow: 0 2px 0 #0a1238; animation: wd-pop .9s ease-out forwards; white-space: nowrap; }
@keyframes wd-pop { from { opacity: 1; } 60% { opacity: 1; } to { opacity: 0; transform: translate(-50%, -80px); } }
.wd-count { position: absolute; inset: 0; display: grid; place-items: center; font-size: 7rem; font-weight: 800; pointer-events: none; text-shadow: 0 6px 0 #0a1238; }
.wd-flash { position: absolute; inset: 0; background: #ff2b2b; opacity: 0; pointer-events: none; transition: opacity .35s; }
.wd-flash.on { opacity: .38; transition: none; }
.wd-steer { position: absolute; inset: 0; display: grid; grid-template-columns: 1fr 1fr; touch-action: none; }
.wd-steer span { display: flex; align-items: center; padding: 0 16px; font-size: 2.6rem; color: #fff; opacity: .28; pointer-events: none; }
.wd-steer span:last-child { justify-content: flex-end; }
.wd-steer span.on { opacity: .8; }
.wd-pad { position: absolute; left: 0; right: 0; bottom: calc(18px + env(safe-area-inset-bottom)); display: flex; justify-content: center; gap: 18px; pointer-events: none; }
.wd-blind { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(circle at 50% 46%, #fff 0, #ff6a6a 9%, #ff2020 30%, #d40000ee 62%, #a0000099 100%); }
.wd-room { border-radius: 14px; background: #1f7a4d; color: #fff; padding: 12px 14px; margin: 14px 0; }
.wd-room p { margin: 0 0 8px; }
.wd-room p:last-child { margin: 0; }
.wd-room button { border: 0; border-radius: 999px; padding: 12px 20px; background: #ffd34d; color: #2b1d12; font-weight: 800; }
.wd-laps { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 0 0 12px; font-weight: 700; }
.wd-room .wd-laps button { width: 46px; height: 46px; padding: 0; background: #ffffff22; color: #fff; }
.wd-room .wd-laps button[aria-pressed=true] { background: #fff; color: #17573a; }
.wd-table { list-style: none; margin: 14px 0; padding: 0; text-align: left; }
.wd-table li { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 10px; font-weight: 700; }
.wd-table li.own { background: #efe3cf; }
.wd-table i { width: 18px; height: 18px; border-radius: 50%; border: 2px solid #0003; }
.wd-table span { flex: 1; }
.wd-pad button { width: 76px; height: 76px; border-radius: 22px; border: 2px solid #ffffff88; background: #0a123877; color: #fff; font-size: 1.7rem; font-weight: 800; pointer-events: auto; touch-action: none; padding: 0; }
.wd-pad button.on { background: #ffffff55; }
.wd-pad .wd-go { border-radius: 50%; border-color: #ffd34d; }
.wd-pad .wd-item.empty { opacity: .45; }
.wd-score small { font-size: .55em; }
.wd-panel { position: absolute; inset: 0; overflow-y: auto; display: flex; background: #0a123866; padding: 60px 14px 20px; touch-action: pan-y; }
.wd-card { margin: auto; width: min(460px, 100%); background: #fbf6ec; color: #2b1d12; border-radius: 22px; padding: 22px 20px; text-align: center; box-shadow: 0 14px 40px #0008; }
.wd-card h1 { margin: 0; font-family: 'Mountains of Christmas', serif; font-size: clamp(2.3rem, 11vw, 3.2rem); line-height: 1; color: #c8102e; }
.wd-card h2 { margin: 0 0 4px; font-size: 1.5rem; }
.wd-card p { margin: 10px 0; }
.wd-sub { font-weight: 800; color: #17573a; margin: 4px 0 12px !important; }
.wd-keys { display: grid; grid-template-columns: auto 1fr; gap: 6px 12px; text-align: left; margin: 14px 0; font-size: .95rem; }
.wd-keys b { white-space: nowrap; }
.wd-steps { display: flex; gap: 8px; margin: 14px 0; padding: 0; list-style: none; }
.wd-steps li { flex: 1; border-radius: 12px; background: #efe3cf; padding: 8px 4px; font-weight: 800; font-size: .92rem; }
.wd-steps li.done { background: #1f7a4d; color: #fff; }
.wd-steps span { display: block; font-size: 1.4rem; }
.wd-final { font-size: 3.2rem; font-weight: 800; line-height: 1.1; color: #c8102e; font-variant-numeric: tabular-nums; }
.wd-won { background: #fff; border-radius: 12px; padding: 10px 12px; margin: 8px 0; font-weight: 700; text-align: left; }
.wd-card button { font: inherit; cursor: pointer; }
.wd-main { border: 0; border-radius: 999px; padding: 14px 28px; font-weight: 800 !important; font-size: 1.15rem !important; color: #fff; background: linear-gradient(#e01b2e, #a90f25); box-shadow: 0 4px 0 #6d0816; }
.wd-main:active { transform: translateY(3px); box-shadow: 0 1px 0 #6d0816; }
.wd-more { display: block; margin: 14px auto 0; min-height: 44px; border: 0; background: none; color: #17573a; font-weight: 800 !important; text-decoration: underline; }
.wd button:focus-visible { outline: 3px solid #ffd34d; outline-offset: 2px; }
@media (min-width: 900px) { .wd-menu .wd-panel { background: none; } .wd-menu .wd-card { margin-right: 7vw; } }
@media (max-height: 460px) { .wd-panel { padding-top: 14px; } .wd-count { font-size: 5rem; } }
`;

let current = null;
/** Das gerade offene Rennen (für Tests), sonst null. */
export const currentRace = () => current;

export async function openDash({ best = 0, milestones = [], onResult = async () => [], onClose = () => {}, onGoal = null, net = null } = {}) {
  if (current) return current;
  if (!document.getElementById('wd-css')) {
    const st = document.createElement('style');
    st.id = 'wd-css'; st.textContent = CSS;
    document.head.appendChild(st);
  }
  const touch = !!window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
  const calm = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const root = document.createElement('div');
  root.className = 'wd';
  root.innerHTML = `
    <div class="wd-blind"></div><div class="wd-flash"></div>
    <div class="wd-steer" hidden><span>◀</span><span>▶</span></div>
    <div class="wd-hud">
      <div data-run hidden><div class="wd-score">0</div><div class="wd-lives" aria-label="Leben"></div></div><span data-idle></span>
      <div class="wd-mid"><div data-run hidden><div class="wd-time">60</div><div class="wd-boost full" title="Turbo"><i></i></div></div></div>
      <div class="wd-tools"><button data-wd="mute" aria-label="Ton an oder aus"></button><button data-wd="close" aria-label="Rennen verlassen">✕</button></div>
    </div>
    <div class="wd-count" hidden></div>
    <div class="wd-pad" hidden>
      <button data-key="item" class="wd-item empty" aria-label="Wunderkugel einsetzen" hidden></button>
      <button data-key="boost" class="wd-go" aria-label="Turbo">🚀</button>
    </div>
    <div class="wd-panel"><div class="wd-card"><p>🛷 Der Schlitten wird aus der Garage geholt …</p></div></div>`;
  document.body.appendChild(root);
  const overflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  const $ = s => root.querySelector(s);
  const audio = createAudio();
  const input = { left: false, right: false, up: false, down: false };
  const listeners = [];
  const on = (el, type, fn, opt) => { el.addEventListener(type, fn, opt); listeners.push(() => el.removeEventListener(type, fn, opt)); };
  let closed = false, engine = null, frame = 0, unwatch = null;

  function close(goal = false) {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(frame);
    listeners.forEach(f => f());
    audio.stopMusic(); audio.close();
    unwatch?.(); net?.setPhase('');
    engine?.dispose();
    root.remove();
    document.documentElement.style.overflow = overflow;
    current = null;
    if (goal && onGoal) onGoal(); else onClose();
  }
  const showMute = () => { $('[data-wd=mute]').textContent = audio.muted ? '🔇' : '🔊'; };
  showMute();
  const panel = html => { $('.wd-panel').hidden = !html; if (html) $('.wd-card').innerHTML = html; };
  const ladder = () => (milestones.length ? `<ul class="wd-steps">${milestones.map(m => `<li class="${m.done ? 'done' : ''}"><span>${m.done ? '✔' : '🎁'}</span>${num(m.score)}</li>`).join('')}</ul>` : '');

  on(root, 'click', e => {
    const b = e.target.closest('[data-wd]');
    if (!b) return;
    const a = b.dataset.wd;
    if (a === 'mute') { audio.toggle(); showMute(); b.blur(); }
    else if (a === 'close') close();
    else if (a === 'goal') close(true);
    else if (a === 'start') start();
    else if (a === 'versus') inviteAll();
    else if (a === 'laps') { laps = Number(b.dataset.n); showRoom(); }
    else if (a === 'menu') menu();
    else if (a === 'retry') { close(); }
    else if (a === 'resume') resume();
  });
  on(root, 'contextmenu', e => e.preventDefault());

  current = { get state() { return engine?.G; }, close, root };

  let T;
  try { T = await loadThree(); } catch (e) {
    console.warn('Three.js:', e);
    if (!closed) panel('<h2>Kein Schnee auf der Strecke</h2><p>Die 3D-Grafik ließ sich nicht laden. Prüfe deine Internetverbindung und öffne das Rennen noch einmal.</p><button class="wd-main" data-wd="retry">Zurück</button>');
    return current;
  }
  if (closed) return null;
  try { engine = createEngine(T, root, { touch, calm, input, audio, hud: createHud(), onOver: finish, send: race => net?.send({ race }) }); } catch (e) {
    console.warn('WebGL:', e);
    panel('<h2>Hier rollt kein Schlitten</h2><p>Dieser Browser kann keine 3D-Grafik anzeigen. Versuche es mit Chrome, Safari oder Firefox in einer aktuellen Version.</p><button class="wd-main" data-wd="retry">Zurück</button>');
    return current;
  }
  Object.assign(current, { engine, step: engine.step, render: engine.render, start, set auto(v) { auto = v; } });

  function createHud() {
    const el = { score: $('.wd-score'), lives: $('.wd-lives'), time: $('.wd-time'), boost: $('.wd-boost'), bar: $('.wd-boost i'), count: $('.wd-count'), flash: $('.wd-flash'), blind: $('.wd-blind'), item: $('.wd-item') };
    const old = {};
    const set = (k, v, fn) => { if (old[k] !== v) { old[k] = v; fn(v); } };
    return {
      update(G) {
        if (G.versus) {
          set('score', `<b>${G.place}.</b> <small>von ${G.rivals.length + 1}</small>`, v => { el.score.innerHTML = v; });
          set('lives', `Runde ${clamp(Math.floor(G.s / G.lap) + 1, 1, G.laps)}/${G.laps}\n🎁 ${num(G.score)}`, v => { el.lives.textContent = v; });
        } else {
          set('score', num(G.score), v => { el.score.textContent = v; });
          set('lives', '❤️'.repeat(G.lives) + '🖤'.repeat(LIVES - G.lives), v => { el.lives.textContent = v; });
        }
        set('item', !G.versus ? null : G.roll > 0 ? Object.values(ITEMS)[Math.floor(G.roll * 12) % 4].icon : G.item ? ITEMS[G.item].icon : '', v => {
          el.item.hidden = v === null; el.item.textContent = v || '·'; el.item.classList.toggle('empty', !v);
          $('.wd-pad').hidden = G.mode === 'over' || (!touch && v === null);
        });
        set('blind', Math.round(clamp(G.blind / .7, 0, 1) * 18) / 20, v => { el.blind.style.opacity = v; });
        const t = G.versus ? Math.floor(G.clock) : Math.ceil(G.time);
        set('time', t, v => { el.time.textContent = v; });
        set('low', !G.versus && t <= 10, v => el.time.classList.toggle('low', v));
        set('bar', Math.round(G.energy * 50), v => { el.bar.style.transform = `scaleX(${v / 50})`; });
        set('full', G.energy >= 1, v => el.boost.classList.toggle('full', v));
        const c = G.mode === 'count' ? Math.ceil(G.count) : G.mode === 'run' && G.age < .7 ? 'LOS!' : '';
        set('count', c, v => { el.count.hidden = !v; el.count.textContent = v; if (v) audio.beep(v === 'LOS!'); });
      },
      pop(text, color) {
        const p = document.createElement('div');
        p.className = 'wd-pop'; p.textContent = text; p.style.color = color; p.style.marginLeft = `${Math.random() * 80 - 40}px`;
        root.appendChild(p);
        setTimeout(() => p.remove(), 900);
      },
      flash() { el.flash.classList.add('on'); setTimeout(() => el.flash.classList.remove('on'), 60); },
    };
  }

  // ── Startraum ──
  let laps = 2; // es gilt die Wahl dessen, der startet
  const known = new Set((net?.peers() || []).map(p => p.start?.id).filter(Boolean)); // alte Startsignale überhören
  const waiting = () => !closed && engine && ['menu', 'over'].includes(engine.G.mode);
  function roomHtml() {
    if (!net) return '';
    const here = net.room().length, on = net.online().length - here;
    const bots = net.room().some(p => p.bot);
    if (here) return `<p>${bots ? `🧪 Demo: Im Startraum warten ${here} Übungswichtel.` : here === 1 ? '🟢 Ein Mitspieler ist mit dir im Startraum!' : `🟢 ${here} Mitspieler sind mit dir im Startraum!`}</p><div class="wd-laps" role="group" aria-label="Rundenzahl"><span>Runden</span>${LAP_CHOICES.map(n => `<button data-wd="laps" data-n="${n}" aria-pressed="${n === laps}">${n}</button>`).join('')}</div><button data-wd="versus">Gemeinsam starten</button>`;
    if (on > 0) return `<p>🟢 ${on === 1 ? 'Ein Mitspieler ist' : `${on} Mitspieler sind`} gerade online. Sobald jemand Wichtel-Dash öffnet, könnt ihr gemeinsam starten.</p>`;
    return '';
  }
  function showRoom() {
    const el = $('[data-room]');
    if (!el) return;
    const html = roomHtml();
    if (el.dataset.was !== html) { el.dataset.was = html; el.innerHTML = html; el.hidden = !html; }
  }
  function inviteAll() {
    const others = net.room().slice(0, SKINS.length - 1);
    if (!others.length || !waiting()) return;
    const skins = SKINS.map((_, i) => i).sort(() => Math.random() - .5);
    const who = [{ id: net.me }, ...others.map(p => ({ id: p.id, ...(p.bot ? { bot: true } : {}) }))].sort(() => Math.random() - .5).map((p, i) => ({ ...p, skin: skins[i] }));
    const signal = { id: Math.random().toString(36).slice(2, 10), seed: Math.floor(Math.random() * 1e9), laps, who };
    known.add(signal.id);
    net.send({ start: signal, race: null });
    startVersus(signal, 4);
  }
  function startVersus(signal, count) {
    net.setPhase('rennen');
    begin();
    engine.reset({ ...signal, me: net.me, count });
  }
  unwatch = net?.onChange(() => {
    if (closed) return;
    showRoom();
    for (const p of net.peers()) {
      const s = p.start;
      if (s?.id && !known.has(s.id)) {
        known.add(s.id);
        // Haben zwei gleichzeitig gestartet, gilt überall das Signal mit der kleineren Kennung.
        const G = engine.G, clash = G.mode === 'count' && G.versus && s.id < G.versus.id;
        if (s.who?.some(w => w.id === net.me) && (waiting() || clash)) startVersus(s, 3.6);
      }
      if (p.race) engine.receive(p.id, p.race);
    }
    if (engine.G.mode === 'over' && engine.G.versus) showTable();
  });
  function tableHtml() {
    return `<ol class="wd-table">${engine.standings().map((x, i) => `<li class="${x.me ? 'own' : ''}"><b>${i + 1}.</b><i style="background:${SKINS[x.skin].color}"></i><span>${SKINS[x.skin].name}${x.me ? ' (du)' : ''}</span><b>${x.done ? `${x.done.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s` : x.lost ? 'ausgestiegen' : 'fährt noch'}</b></li>`).join('')}</ol>`;
  }
  function showTable() { const el = $('[data-table]'); if (el) el.innerHTML = tableHtml(); }

  function menu() {
    net?.setPhase('raum');
    root.classList.add('wd-menu');
    panel(`
      <h1>Wichtel-Dash</h1><p class="wd-sub">North Pole Arcade</p>
      <p>Sammle auf der Strecke Geschenke und Sterne und weiche allem aus, was rollt oder ein Geweih hat.</p>
      <button class="wd-main" data-wd="start">Spiel starten</button>
      <div class="wd-room" data-room hidden></div>
      <div class="wd-keys">${touch
        ? '<b>◀ ▶</b><span>Links oder rechts auf den Bildschirm drücken, Gas gibt der Schlitten selbst</span><b>◀ + ▶</b><span>Beide Seiten drücken: bremsen</span><b>🚀</b><span>Turbo, sobald die Leiste gelb ist</span>'
        : '<b>← → / A D</b><span>Lenken</span><b>↑ ↓ / W S</b><span>Gas geben, bremsen</span><b>Leertaste</b><span>Turbo, sobald die Leiste gelb ist</span>'}
        <b>🎁 100</b><span>Geschenk, bringt 2 Sekunden</span><b>⭐ 500</b><span>Stern, füllt den Turbo</span>
        ${net ? `<b>❓</b><span>Nur gemeinsam: Wunderkugel mit Lebkuchen, Rudolf-Nase, Punsch oder Sternenschutz${touch ? '' : ', einsetzen mit E'}</span>` : ''}</div>
      ${milestones.length ? `<p>Für jede Punktestufe kommt ein Extra-Geschenk in deinen Sack:</p>${ladder()}` : ''}
      ${best ? `<p>Dein Rekord: <b>${num(best)}</b></p>` : ''}`);
    showRoom();
  }
  function start() {
    net?.setPhase('');
    begin();
    engine.reset();
  }
  function begin() {
    document.activeElement?.blur?.();
    panel('');
    root.classList.remove('wd-menu');
    audio.unlock(); audio.pause(false); audio.startMusic();
    root.querySelectorAll('[data-run]').forEach(e => { e.hidden = false; });
    $('[data-idle]').hidden = true;
    $('.wd-pad').hidden = !touch;
    $('.wd-steer').hidden = !touch;
    Object.keys(input).forEach(k => { input[k] = false; });
  }
  async function finish(G) {
    audio.stopMusic(); audio.over();
    $('.wd-pad').hidden = true; $('.wd-steer').hidden = true; $('.wd-blind').style.opacity = 0;
    const versus = !!G.versus, score = G.score, record = !versus && score > best;
    if (!versus) best = Math.max(best, score);
    net?.setPhase('raum');
    const why = G.lives <= 0 ? 'Der Schlitten braucht eine Pause.' : 'Die Zeit ist um.';
    const view = (extra, ready) => { panel(versus ? `
      <h2>${G.done ? `Ziel! Platz ${G.place}` : 'Rennen beendet'}</h2><div data-table>${tableHtml()}</div>
      <p><b>${num(score)} Punkte</b>${G.bonus ? `, davon ${num(G.bonus)} für deinen Platz` : ''}</p>
      ${extra}${ladder()}
      <button class="wd-main" data-wd="menu" ${ready ? '' : 'disabled'}>Zurück in den Startraum</button>
      ${onGoal ? '<button class="wd-more" data-wd="goal">Weiter in den Zielraum</button>' : ''}` : `
      <h2>Game Over</h2><p>${why}</p>
      <div class="wd-final">${num(score)}</div><p>${record && score ? '<b>Neuer Rekord!</b>' : `Dein Rekord: <b>${num(best)}</b>`}</p>
      ${extra}${ladder()}
      <button class="wd-main" data-wd="start" ${ready ? '' : 'disabled'}>Nochmal spielen</button>
      <div class="wd-room" data-room hidden></div>
      ${onGoal ? '<button class="wd-more" data-wd="goal">Weiter in den Zielraum</button>' : ''}`); showRoom(); };
    view('<p>Der Nordpol zählt nach …</p>', false);
    let extra = '';
    try {
      const won = await onResult(score, { versus });
      milestones.forEach(m => { if (score >= m.score) m.done = true; });
      extra = won.length ? `<p><b>Neu in deinem Sack:</b></p>${won.map(g => `<div class="wd-won">${esc(g.icon)} ${esc(g.name)}</div>`).join('')}` : '';
    } catch (e) {
      console.warn('Ergebnis:', e);
      extra = '<p><b>Dein Ergebnis konnte nicht gespeichert werden.</b> Prüfe deine Internetverbindung und fahr noch eine Runde.</p>';
    }
    if (!closed && engine.G.mode === 'over') view(extra, true); // vielleicht läuft schon das nächste gemeinsame Rennen
  }
  function pause() {
    if (!engine.pause()) return;
    audio.pause(true);
    panel('<h2>Pause</h2><p>Die Rentiere scharren schon mit den Hufen.</p><button class="wd-main" data-wd="resume">Weiterfahren</button>');
  }
  function resume() { panel(''); audio.pause(false); document.activeElement?.blur?.(); engine.resume(); last = 0; }

  // ── Eingabe ──
  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'boost', KeyE: 'item' };
  const press = { boost: () => engine.boost(), item: () => engine.useItem() };
  on(window, 'keydown', e => {
    if (e.code === 'Escape') { if (engine.G.mode === 'pause') resume(); else pause(); return; }
    const k = KEYS[e.code];
    if (!k || !engine.active()) return;
    e.preventDefault();
    if (press[k]) { if (!e.repeat) press[k](); } else input[k] = true;
  });
  on(window, 'keyup', e => { const k = KEYS[e.code]; if (k && !press[k]) input[k] = false; });
  root.querySelectorAll('[data-key]').forEach(b => {
    const k = b.dataset.key;
    on(b, 'pointerdown', e => { e.preventDefault(); b.classList.add('on'); press[k](); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => on(b, t, () => b.classList.remove('on')));
  });
  // Lenken mit der linken und rechten Bildschirmhälfte, beide zusammen bremsen
  const fingers = new Map(), steer = $('.wd-steer');
  const steerNow = () => {
    const sides = [...fingers.values()], l = sides.includes('left'), r = sides.includes('right');
    input.left = l && !r; input.right = r && !l; input.down = l && r;
    steer.children[0].classList.toggle('on', l); steer.children[1].classList.toggle('on', r);
  };
  const touchAt = e => { fingers.set(e.pointerId, e.clientX < window.innerWidth / 2 ? 'left' : 'right'); steerNow(); };
  on(steer, 'pointerdown', e => { e.preventDefault(); try { steer.setPointerCapture(e.pointerId); } catch { /* egal */ } touchAt(e); });
  on(steer, 'pointermove', e => { if (fingers.has(e.pointerId)) touchAt(e); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => on(steer, t, e => { fingers.delete(e.pointerId); steerNow(); }));
  on(window, 'blur', () => { fingers.clear(); Object.keys(input).forEach(k => { input[k] = false; }); });
  on(document, 'visibilitychange', () => { if (document.hidden) pause(); });
  on(window, 'resize', engine.resize);
  on(engine.canvas, 'webglcontextlost', e => { e.preventDefault(); engine.stop(); });

  // ── Bildschleife ──
  let last = 0, auto = true, slow = 0;
  function loop(now) {
    if (closed) return;
    frame = requestAnimationFrame(loop);
    if (!auto) return;
    const dt = last ? Math.min((now - last) / 1000, .1) : STEP;
    last = now;
    // Schwache Geräte: Auflösung senken, wenn die Bildrate länger unter etwa 40 Bilder fällt
    slow = clamp(slow + (dt > .025 ? 1 : -.5), 0, 60);
    if (slow >= 60) { slow = 0; engine.lowerQuality(); }
    engine.step(dt);
    engine.render();
  }
  menu();
  frame = requestAnimationFrame(loop);
  return current;
}

// ───────────────────────── Rennen ─────────────────────────
function createEngine(T, root, { touch, calm, input, audio, hud, onOver, send }) {
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  let ratio = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(ratio);
  const canvas = renderer.domElement;
  root.prepend(canvas);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(62, 1, .3, 900);
  const kit = modelKit(T), models = buildModels(T, kit);
  const track = buildTrack(T);
  const world = buildWorldScene(T, scene, track, kit, models);

  // Weicher Schatten unter allem, was sich bewegt
  const shadowMat = new T.MeshBasicMaterial({ color: '#1b2a5c', transparent: true, opacity: .32, depthWrite: false });
  const shadowGeo = new T.CircleGeometry(1, 16); shadowGeo.rotateX(-Math.PI / 2);
  const shadow = (rx, rz) => { const m = new T.Mesh(shadowGeo, shadowMat); m.scale.set(rx, 1, rz); m.position.y = .06; return m; };

  // Dreht ein Objekt in Fahrtrichtung und kippt es mit der Steigung
  const UP = new T.Vector3(0, 1, 0), axis = new T.Vector3(), tilt = new T.Quaternion();
  const orient = (m, yaw, q) => { axis.set(-Math.cos(q.h), 0, Math.sin(q.h)); m.quaternion.setFromAxisAngle(UP, yaw).premultiply(tilt.setFromAxisAngle(axis, Math.atan(q.up))); };

  const kart = new T.Group(), body = new T.Group();
  const sledGeo = SKINS.map(s => models.sled(s.color, s.dark)), gnomeGeo = SKINS.map((s, i) => models.gnome(i ? s.color : '#e01b2e'));
  const gnome = new T.Mesh(gnomeGeo[0], kit.mat), sled = new T.Mesh(sledGeo[0], kit.mat);
  gnome.position.set(0, -.05, -.3);
  body.add(sled, gnome);
  kart.add(body, shadow(1.3, 1.9));
  scene.add(kart);

  // ── Dinge auf der Strecke (wiederverwendet statt neu erzeugt) ──
  const starMat = new T.MeshLambertMaterial({ color: '#ffc21a', emissive: '#d98200', emissiveIntensity: .75, flatShading: true });
  const iceMat = new T.MeshLambertMaterial({ color: '#d6fbff', emissive: '#3fb6dd', emissiveIntensity: .45, transparent: true, opacity: .85, polygonOffset: true, polygonOffsetFactor: -2 });
  const iceGeo = new T.CircleGeometry(1, 11); iceGeo.rotateX(-Math.PI / 2);
  const flat = (w, h, tex, opt) => { const g = new T.PlaneGeometry(w, h); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI); return [g, new T.MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, ...opt })]; };
  const [padGeo, padMat] = flat(4.4, 6, canvasTexture(T, 128, 176, (g, w, h) => {
    g.fillStyle = '#e0651acc'; g.beginPath(); g.roundRect(0, 0, w, h, 18); g.fill();
    g.strokeStyle = '#ffe27a'; g.lineWidth = 16; g.lineJoin = 'round';
    for (const y of [30, 80, 130]) { g.beginPath(); g.moveTo(24, y + 26); g.lineTo(w / 2, y - 12); g.lineTo(w - 24, y + 26); g.stroke(); }
  }));
  const [punchGeo, punchMat] = flat(4.6, 4.6, canvasTexture(T, 128, 128, g => {
    g.fillStyle = '#8e1238ee'; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, r = 52 + 8 * Math.sin(a * 5); g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.fill();
    for (const [x, y] of [[44, 50], [82, 74]]) { g.fillStyle = '#ff9d2e'; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.strokeStyle = '#ffe2b0'; g.lineWidth = 3; g.stroke(); }
  }));
  const kugelGeo = new T.SphereGeometry(1.05, 14, 10), kugelMat = new T.MeshLambertMaterial({ emissive: '#5a2a90', emissiveIntensity: .5, map: canvasTexture(T, 256, 128, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, w, 0); ['#ff4d8d', '#ffb01a', '#38c98a', '#4a9dff', '#ff4d8d'].forEach((c, i) => l.addColorStop(i / 4, c));
    g.fillStyle = l; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '900 78px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const x of [.125, .375, .625, .875]) g.fillText('?', x * w, h / 2 + 4);
  }) });
  const ventMat = new T.MeshBasicMaterial({ color: '#7fe9f5', transparent: true, opacity: .9, polygonOffset: true, polygonOffsetFactor: -2 });
  const make = {
    kugel() { const g = new T.Group(), m = new T.Mesh(kugelGeo, kugelMat); g.add(m, shadow(.9, .9)); g.userData.spin = m; return g; },
    pad() { const g = new T.Group(), m = new T.Mesh(padGeo, padMat); m.position.y = .055; g.add(m); return g; },
    punsch() { const g = new T.Group(), m = new T.Mesh(punchGeo, punchMat); m.position.y = .055; g.add(m); return g; },
    gift() { const g = new T.Group(), m = new T.Mesh(pick(models.presents), kit.mat); g.add(m, shadow(.9, .9)); g.userData.spin = m; return g; },
    star() { const g = new T.Group(), m = new T.Mesh(models.star, starMat); g.add(m, shadow(.9, .5)); g.userData.spin = m; return g; },
    deer() {
      const g = new T.Group(), b = new T.Group(), legs = [];
      b.add(new T.Mesh(models.deer, kit.mat), new T.Mesh(models.nose, kit.glow));
      for (const [x, z] of [[-.32, .72], [.32, .72], [-.32, -.72], [.32, -.72]]) { const l = new T.Mesh(models.leg, kit.mat); l.position.set(x, 1.05, z); b.add(l); legs.push(l); }
      g.add(b, shadow(.9, 1.6));
      Object.assign(g.userData, { body: b, legs });
      return g;
    },
    ball() { const g = new T.Group(), m = new T.Mesh(models.snowball, kit.mat); m.position.y = 1.65; g.add(m, shadow(1.7, 1.7)); g.userData.roll = m; return g; },
    barrier() { const g = new T.Group(); g.add(new T.Mesh(models.barrier, kit.mat), shadow(2.8, .6)); return g; },
    zapfen() { const g = new T.Group(), m = new T.Mesh(models.icicle, kit.mat), ring = shadow(1.9, 1.9); g.add(m, ring); Object.assign(g.userData, { drop: m, ring }); return g; },
    geysir() { const g = new T.Group(), hole = new T.Mesh(iceGeo, ventMat), jet = new T.Mesh(world.column, world.steamMat); hole.scale.set(2.3, 1, 2.3); hole.position.y = .05; g.add(hole, jet); g.userData.jet = jet; return g; },
    skater() { const g = new T.Group(), m = new T.Mesh(models.folk('#d3182c', '#2f7fe0', true), kit.mat); m.scale.setScalar(1.25); g.add(m, shadow(.8, .8)); g.userData.twirl = m; return g; },
    schaf() { const g = new T.Group(), m = new T.Mesh(models.sheep, kit.mat); m.scale.setScalar(1.15); g.add(m, shadow(.9, 1.3)); g.userData.trot = m; return g; },
    metro() {
      const g = new T.Group(), cars = Array.from({ length: TRAIN.cars }, () => { const c = new T.Group(); c.add(new T.Mesh(models.wagon.solid, kit.mat), new T.Mesh(models.wagon.light, kit.glow)); g.add(c); return c; });
      const beam = new T.Sprite(new T.SpriteMaterial({ map: world.spark, color: '#fff3c0', transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
      beam.position.set(0, 1.3, 4.6); beam.scale.setScalar(7); cars[0].add(beam);
      g.userData.cars = cars;
      return g;
    },
    ice() { const g = new T.Group(), m = new T.Mesh(iceGeo, iceMat); m.scale.set(3, 1, 4.4); m.position.y = .05; g.add(m); return g; },
  };
  const pools = {}, items = [];
  function spawn(type, s, d, extra = {}) {
    const mesh = (pools[type] ||= []).pop() || make[type]();
    mesh.visible = true;
    if (!mesh.parent) scene.add(mesh);
    const it = { type, s, d, vs: 0, vd: 0, t: Math.random() * 6, mesh, ...extra };
    items.push(it);
    return it;
  }
  function recycle(i) { const it = items[i]; it.mesh.visible = false; (pools[it.type] ||= []).push(it.mesh); items.splice(i, 1); }

  // ── Schneeflocken und Funken ──
  const points = (n, size, color, additive) => {
    const g = new T.BufferGeometry(), a = new Float32Array(n * 3);
    g.setAttribute('position', new T.BufferAttribute(a, 3));
    const m = new T.PointsMaterial({ size, map: world.spark, color, transparent: true, depthWrite: false, fog: false, ...(additive ? { vertexColors: true, blending: T.AdditiveBlending } : {}) });
    const p = new T.Points(g, m);
    p.frustumCulled = false;
    scene.add(p);
    return { a, g, m };
  };
  const FLAKES = 900, BOX = 60;
  const snow = points(FLAKES, .42, '#ffffff');
  for (let i = 0; i < FLAKES * 3; i++) snow.a[i] = Math.random() * BOX;
  const SPARKS = 160, sparks = points(SPARKS, .9, '#ffffff', true);
  const sparkCol = new Float32Array(SPARKS * 3);
  sparks.g.setAttribute('color', new T.BufferAttribute(sparkCol, 3));
  const sparkState = Array.from({ length: SPARKS }, () => ({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, r: 0, g: 0, b: 0 }));
  let sparkNext = 0;
  const tint = new T.Color();
  // y zählt ab der Fahrbahn
  function burst(x, y, z, color, n, power, life = .6) {
    tint.set(color);
    const floor = track.height(G.s);
    y += floor;
    for (let i = 0; i < n; i++) {
      const k = sparkNext; sparkNext = (sparkNext + 1) % SPARKS;
      const w = Math.random() * 6.28, e = Math.random();
      Object.assign(sparkState[k], { life, max: life, vx: Math.cos(w) * power * e, vy: Math.random() * power, vz: Math.sin(w) * power * e, r: tint.r, g: tint.g, b: tint.b, floor });
      sparks.a.set([x, y, z], k * 3);
    }
  }

  const G = { mode: 'menu' };
  const cam = { h: 0, lean: 0, fov: 62, shake: 0, clock: 0 };
  let resumeTo = 'run';

  // ── Mitfahrer ──
  // Zwischen zwei Meldungen fährt jeder fremde Schlitten mit seinem letzten Tempo weiter; sichtbar nähert er sich dem Stand weich an.
  const rivals = [];
  function nameplate(skin) {
    const t = canvasTexture(T, 256, 56, (g, w, h) => { g.fillStyle = '#0a1238cc'; g.beginPath(); g.roundRect(0, 0, w, h, 26); g.fill(); g.fillStyle = '#fff'; g.font = '800 30px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(SKINS[skin].name, w / 2, h / 2 + 2); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, fog: false, depthWrite: false }));
    s.scale.set(3.2, .7, 1); s.position.y = 4.1;
    return s;
  }
  function setRivals(race) {
    for (const r of rivals) { scene.remove(r.mesh); r.plate.material.map.dispose(); r.plate.material.dispose(); }
    rivals.length = 0;
    const mine = race?.who.find(p => p.id === race.me)?.skin || 0;
    sled.geometry = sledGeo[mine]; gnome.geometry = gnomeGeo[mine];
    race?.who.forEach((p, i) => {
      const grid = { s: -8 - (i >> 1) * 5, d: i % 2 ? 2.6 : -2.6 };
      if (p.id === race.me) return Object.assign(G, grid);
      const mesh = new T.Group(), wag = new T.Mesh(gnomeGeo[p.skin], kit.mat), plate = nameplate(p.skin);
      wag.position.set(0, -.05, -.3);
      mesh.add(new T.Mesh(sledGeo[p.skin], kit.mat), wag, shadow(1.3, 1.9), plate);
      scene.add(mesh);
      rivals.push({ id: p.id, skin: p.skin, bot: !!p.bot, mesh, plate, ...grid, S: grid.s, D: grid.d, v: 0, n: 0, quiet: 0, spin: 0, done: null, pace: 25 + Math.random() * 3, lane: grid.d, act: 7 + Math.random() * 6, safe: 0 });
    });
  }
  const standings = () => [{ id: G.versus?.me, me: true, skin: G.skin, s: G.s, done: G.done }, ...rivals.map(r => ({ id: r.id, skin: r.skin, s: r.s, done: r.done, lost: !r.bot && r.quiet > 12 }))]
    .sort((a, b) => (a.done || 1e9) - (b.done || 1e9) || b.s - a.s);

  // Fliegende Lebkuchen
  const shots = [], cookies = [];
  function throwCookie(s, d, target, onHit) {
    const mesh = cookies.pop() || new T.Mesh(models.cookie, kit.mat);
    mesh.scale.setScalar(1.3); mesh.visible = true; scene.add(mesh);
    shots.push({ mesh, s, d, target, onHit, t: 0 });
  }
  function moveShots(dt) {
    for (let i = shots.length - 1; i >= 0; i--) {
      const c = shots[i];
      c.t = Math.min(1, c.t + dt / THROW_TIME);
      const to = c.target(), q = track.at(lerp(c.s, to.s, c.t), lerp(c.d, to.d, c.t));
      c.mesh.position.set(q.x, q.y + 1.3 + Math.sin(c.t * Math.PI) * 2.2, q.z);
      c.mesh.rotation.set(c.t * 14, q.h, 0);
      if (c.t >= 1) { burst(q.x, 1.3, q.z, '#c98a4d', 16, 7); scene.remove(c.mesh); cookies.push(c.mesh); shots.splice(i, 1); c.onHit(); }
    }
  }

  // ── Wunderkugeln und Attacken ──
  function emitEvent(ev) { G.ev = [...G.ev, { n: ++G.evn, ...ev }].slice(-6); G.urgent = true; }
  function rollItem() {
    // Wer hinten liegt, bekommt eher Angriffe, wer führt, eher etwas zum Verteidigen.
    const r = Math.random();
    return G.place === 1 ? (r < .5 ? 'punsch' : r < .75 ? 'lebkuchen' : 'stern') : r < .36 ? 'lebkuchen' : r < .68 ? 'nase' : r < .87 ? 'stern' : 'punsch';
  }
  function useItem() {
    if (G.mode !== 'run' || !G.item) return;
    const kind = G.item, open = rivals.filter(r => !r.done && r.quiet < 12);
    const ahead = open.filter(r => r.s > G.s).sort((a, b) => a.s - b.s);
    G.item = null;
    if (kind === 'stern') { G.star = STAR_TIME; audio.star(); hud.pop('🌟 Unverwundbar!', '#ffd34d'); return; }
    if (kind === 'punsch') { const s = G.s - 5; emitEvent({ t: 'punsch', s: Math.round(s * 10) / 10, d: Math.round(G.d * 10) / 10 }); spawn('punsch', s, G.d, { mine: true }); audio.slip(); return; }
    if (!open.length) return;
    if (kind === 'nase') {
      const to = (ahead.length ? ahead : open).map(r => r.id);
      emitEvent({ t: 'nase', to }); audio.boost(); hud.pop('🔴 Rudolf blendet!', '#ff8b8b');
      rivals.filter(r => r.bot && to.includes(r.id)).forEach(r => { r.v *= .55; });
      return;
    }
    const r = ahead[0] || open.sort((a, b) => b.s - a.s)[0];
    emitEvent({ t: 'lebkuchen', to: r.id });
    audio.boost();
    throwCookie(G.s + 1, G.d, () => ({ s: r.S, d: r.D }), () => { if (r.bot) knock(r); });
  }
  function knock(r) { if (r.safe > 0) return; r.v *= .25; r.spin = 1; r.safe = 2.5; }
  function suffer(ev, from) {
    if (G.mode !== 'run') return;
    if (ev.t === 'lebkuchen' && ev.to === G.versus.me) {
      hud.pop('🍪 Lebkuchen von hinten!', '#ffd9a0'); audio.slip();
      const back = clamp(from.S, G.s - 28, G.s + 28);
      throwCookie(Math.abs(back - G.s) < 8 ? G.s - 10 : back, from.D, () => G, () => { if (G.star > 0) hud.pop('🌟 Abgewehrt!', '#ffd34d'); else hit(); });
    } else if (ev.t === 'nase' && ev.to?.includes(G.versus.me)) {
      if (G.star > 0) hud.pop('🌟 Abgewehrt!', '#ffd34d'); else { G.blind = BLIND_TIME; audio.crash(); hud.pop('🔴 Rudolfs Nase!', '#ffffff'); }
    } else if (ev.t === 'punsch') {
      // Auf die eigene Runde umrechnen: die nächste Stelle vor mir
      const L = track.length, s = ev.s + Math.ceil((G.s - 3 - ev.s) / L) * L;
      spawn('punsch', s, ev.d);
    } else if (ev.t === 'autsch') from.spin = 1;
  }
  function receive(id, msg) {
    const r = rivals.find(x => x.id === id);
    if (!r || !G.versus || msg.id !== G.versus.id) return;
    if (msg.t !== r.t) { r.t = msg.t; r.s = msg.s + (msg.done ? 0 : msg.v * .3); r.d = msg.d; r.v = msg.v; r.quiet = 0; if (msg.done) r.done = msg.done; }
    for (const ev of msg.ev || []) if (ev.n > r.n) { r.n = ev.n; suffer(ev, r); }
  }
  function report(final) {
    G.sendIn = SEND_GAP; G.urgent = false; G.sinceSend = 0;
    if (rivals.some(r => !r.bot)) send({ id: G.versus.id, t: ++G.sent, s: Math.round(G.s * 10) / 10, d: Math.round(G.d * 10) / 10, v: Math.round(G.v * 10) / 10, ev: G.ev, done: final ? G.done : null });
  }
  function moveRivals(dt) {
    for (const r of rivals) {
      r.quiet += dt; r.spin = Math.max(0, r.spin - dt / .95); r.safe = Math.max(0, r.safe - dt);
      if (r.bot && !r.done && G.mode === 'run') {
        const gap = r.s - G.s, want = r.pace + (gap < -30 ? 3 : gap > 40 ? -4 : 0);
        r.v = Math.min(want, r.v + 13 * dt);
        if (Math.random() < dt * .6) r.lane = (Math.random() * 2 - 1) * 5;
        r.d += clamp(r.lane - r.d, -3 * dt, 3 * dt);
        r.act -= dt;
        if (r.act < 0) {
          r.act = 11 + Math.random() * 8;
          const kind = pick(gap < 0 ? ['lebkuchen', 'nase', 'punsch'] : ['punsch', 'lebkuchen']);
          suffer({ t: kind, to: kind === 'nase' ? [G.versus.me] : G.versus.me, s: r.s - 5, d: r.d }, r);
        }
      }
      if (!r.done && r.quiet < 4 || r.bot && !r.done) r.s += r.v * dt;
      if (r.bot && !r.done && r.s >= G.goal) r.done = Math.round(G.clock * 10) / 10;
      const k = 1 - Math.exp(-3.5 * dt);
      if (r.done) r.S += Math.max(0, 10 - (r.S - G.goal)) * dt; // rollt hinter dem Ziel aus
      else r.S += r.v * dt * (r.quiet < 4 || r.bot ? 1 : 0) + (r.s - r.S) * k;
      r.D += (r.d - r.D) * k;
      // Rempeln: sanft zur Seite schieben
      const y = G.d - r.D;
      if (G.mode === 'run' && Math.abs(r.S - G.s) < 2.4 && Math.abs(y) < 1.9) G.d = clamp(G.d + (Math.sign(y) || 1) * 5 * dt, -WALL, WALL);
    }
  }

  function clearState(race) {
    const rounds = LAP_CHOICES.includes(race?.laps) ? race.laps : 2; // was übers Netz kommt, wird geprüft
    while (items.length) recycle(items.length - 1);
    while (shots.length) scene.remove(shots.pop().mesh);
    Object.assign(G, {
      s: 6, d: 0, a: 0, v: 0, steer: 0, score: 0, gifts: 0, stars: 0, lives: LIVES, time: START_TIME, energy: 1, boost: 0, safe: 0,
      spin: 0, slip: 0, age: 0, count: 3, nextGift: 45, nextStar: 150, nextHazard: 85, lane: 0, hop: 0,
      nextPad: 190, nextKugel: 70, versus: race || null, rivals, skin: race?.who.find(p => p.id === race.me)?.skin || 0, clock: 0, lap: track.length, laps: rounds, goal: track.length * rounds, air: 0, zoneName: '', nextGeyser: ZONES.island.from + 34, nextMetro: ZONES.metro.from + 120, metroSide: 1, done: null, bonus: 0,
      place: 1, item: null, roll: 0, star: 0, blind: 0, ev: [], evn: 0, sent: 0, sendIn: 0, sinceSend: 0, urgent: false,
    });
    if (race) G.count = race.count;
    setRivals(race);
    // Im gemeinsamen Rennen würfeln alle Geräte dieselbe Strecke, je Sorte mit eigener Zahlenfolge
    dice = Object.fromEntries(['hazard', 'gift', 'star', 'pad', 'kugel', 'metro'].map((k, i) => [k, race ? seeded(race.seed + i) : Math.random]));
    cam.h = track.at(G.s).h;
  }
  let dice;
  clearState();

  // ── Bestückung ──
  // Höchstens ein Hindernis je Abschnitt: Es bleibt immer eine freie Spur. Mit der Zeit folgen Hindernisse dichter
  // und Geschenke seltener, damit jedes Rennen ein Ende findet.
  function populate() {
    const horizon = Math.min(G.s + VIEW, G.versus ? G.goal - 25 : Infinity);
    const { hazard, gift, star, pad, kugel, metro } = dice, choose = (rnd, list) => list[Math.floor(rnd() * list.length)];
    while (G.nextHazard < horizon) {
      const s = G.nextHazard, r = hazard(), hard = clamp(s / 2500, 0, 1);
      // Jeder Abschnitt hat eigene Hindernisse: Eiszapfen in der Klamm, Eisläufer am See, Schafe in Irland, Züge in der Metro
      const inside = name => track.zone(name, s, 1) > 0, gorge = inside('klamm');
      if (inside('metro')) { G.nextHazard += ZONES.metro.to + 12 - track.wrap(s); continue; }
      if (inside('see') && r < .7) { const side = choose(hazard, [-1, 1]); spawn('skater', s, side * (HALF + 1), { vd: -side * (4 + 3 * hard) }); }
      else if (inside('irland') && r < .8) { const side = choose(hazard, [-1, 1]), vd = -side * (3.4 + 2 * hard); for (const back of [0, 2.4]) spawn('schaf', s + back, side * (HALF + 1 + back * .8), { vd }); }
      else if (gorge && r < .75) spawn('zapfen', s, (hazard() * 2 - 1) * 5.4);
      else if (gorge) spawn('ice', s, (hazard() * 2 - 1) * (HALF - 3));
      else if (r < .24) spawn('barrier', s, choose(hazard, [-1, 0, 1]) * 4.7);
      else if (r < .42) spawn('ice', s, (hazard() * 2 - 1) * (HALF - 3));
      else if (r < .62) spawn('ball', s, (hazard() * 2 - 1) * 5, { vd: choose(hazard, [-1, 1]) * (4 + 3 * hard), vs: hazard() < .5 ? -5 : 0 });
      else if (r < .82) { const side = choose(hazard, [-1, 1]); spawn('deer', s, side * (HALF + 1), { vd: -side * (4.5 + 3 * hard) }); }
      else spawn('deer', s, choose(hazard, [-1, 0, 1]) * 4.3, { vs: -(8 + 5 * hard) });
      G.nextHazard += gorge ? 26 + hazard() * 8 : (G.versus ? 78 : lerp(60, 34, hard)) + hazard() * 10;
    }
    while (G.nextGift < horizon) {
      const lane = clamp(G.lane + (gift() * 2 - 1) * 5, -5.4, 5.4);
      const n = gift() < .5 ? 3 : 2, bend = (gift() * 2 - 1) * 1.4;
      for (let i = 0; i < n; i++) placeLoot('gift', G.nextGift + i * 7, clamp(lane + bend * i, -5.8, 5.8));
      G.lane = lane;
      G.nextGift += n * 7 + n * (24 + G.nextGift * .028);
    }
    while (G.nextStar < horizon) { placeLoot('star', G.nextStar, (star() * 2 - 1) * 5.5); G.nextStar += 230 + star() * 120; }
    // Sprung-Geysire auf der Insel, jede Runde an denselben Stellen
    while (G.nextGeyser < horizon) {
      const w = track.wrap(G.nextGeyser) - ZONES.island.from;
      spawn('geysir', G.nextGeyser, w < 60 ? -4 : w < 120 ? 4 : 0);
      G.nextGeyser += w < 120 ? 58 : track.length - 116;
    }
    // Zwei Züge je Durchfahrt, erst auf dem einen, dann auf dem anderen Gleis
    while (G.nextMetro < horizon) {
      const first = track.wrap(G.nextMetro) < ZONES.metro.from + 150;
      if (first) G.metroSide = metro() < .5 ? -1 : 1;
      spawn('metro', G.nextMetro, (first ? G.metroSide : -G.metroSide) * RAIL, { vs: -TRAIN.speed });
      G.nextMetro += first ? 70 : track.length - 70;
    }
    while (G.nextPad < horizon) { placeLoot('pad', G.nextPad, choose(pad, [-1, 0, 1]) * 4.4); G.nextPad += 210 + pad() * 110; }
    while (G.versus && G.nextKugel < horizon) { for (const d of [-4.6, 0, 4.6]) placeLoot('kugel', G.nextKugel, d); G.nextKugel += 170 + kugel() * 40; }
  }
  // Beute nie in eine Barriere oder auf Eis legen
  function placeLoot(type, s, d) {
    for (const it of items) {
      if ((it.type === 'barrier' || it.type === 'ice' || it.type === 'zapfen' || it.type === 'geysir') && Math.abs(it.s - s) < 7 && Math.abs(it.d - d) < 4.2) d = it.d > 0 ? it.d - 4.9 : it.d + 4.9;
    }
    spawn(type, s, d);
  }

  function boost() {
    if (G.mode !== 'run' || G.energy < 1 || G.boost > 0) return;
    G.energy = 0; G.boost = BOOST_TIME;
    G.v = Math.max(G.v, V_MAX);
    audio.boost();
  }
  function hit() {
    if (G.safe > 0 || G.star > 0) return;
    if (G.versus) { G.spin = 1; emitEvent({ t: 'autsch' }); } else G.lives--;
    G.safe = SAFE_TIME; G.boost = 0; G.v *= .35; G.hop = 1; cam.shake = calm ? 0 : 1;
    audio.crash(); hud.flash();
    burst(kart.position.x, 1.2, kart.position.z, '#cfe3ff', 26, 9);
    if (G.lives <= 0) over();
  }
  function over() {
    if (G.mode === 'over') return;
    if (G.versus) {
      G.place = standings().findIndex(x => x.me) + 1;
      if (G.done) { G.bonus = PLACE_POINTS[G.place - 1] || 100; G.score += G.bonus; }
      report(true);
    }
    G.mode = 'over';
    hud.update(G);
    onOver(G);
  }

  function drive(dt) {
    G.age += dt;
    if (G.versus) {
      G.clock += dt; G.sinceSend += dt; G.sendIn -= dt;
      if (G.s >= G.goal) { G.done = Math.round(G.clock * 10) / 10; return over(); }
      if (G.clock > G.laps * LAP_LIMIT) return over();
      G.place = standings().findIndex(x => x.me) + 1;
      if (G.roll > 0) { G.roll -= dt; if (G.roll <= 0) { G.roll = 0; G.item = rollItem(); hud.pop(`${ITEMS[G.item].icon} ${ITEMS[G.item].name}`, '#ffffff'); audio.gift(); } }
      if (G.sendIn <= 0 || (G.urgent && G.sinceSend > .35)) report(false);
    } else {
      G.time -= dt;
      if (G.time <= 0) { G.time = 0; return over(); }
    }
    G.star = Math.max(0, G.star - dt); G.blind = Math.max(0, G.blind - dt);
    const p = track.at(G.s);
    const want = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const gas = (input.up || touch) && !input.down;
    G.steer = lerp(G.steer, want, 1 - Math.exp(-11 * dt));
    G.boost = Math.max(0, G.boost - dt);
    if (!G.boost && G.energy < 1) G.energy = Math.min(1, G.energy + dt / BOOST_REFILL);
    G.safe = Math.max(0, G.safe - dt);
    G.slip = Math.max(0, G.slip - dt);
    G.hop = Math.max(0, G.hop - dt * 2.4);

    const off = Math.abs(G.d) > HALF, icy = track.zone('see', G.s, 1) > 0, w = track.wrap(G.s), bow = w > RAINBOW.from && w < RAINBOW.to;
    const top = G.boost ? V_BOOST : G.star ? V_STAR : off ? V_SNOW : bow ? V_RAINBOW : icy ? V_ICE : V_MAX;
    if (bow && !off && Math.random() < .5) burst(kart.position.x, .4, kart.position.z, pick(RAINBOW_COLORS), 1, 4, .5);
    if (input.down) G.v = Math.max(0, G.v - 34 * dt);
    else if (G.v > top) G.v = Math.max(top, G.v - (off ? 34 : 15) * dt);
    else if (gas || G.boost) G.v = Math.min(top, G.v + (G.boost ? 60 : G.star ? 34 : 17) * dt);
    else G.v = Math.max(0, G.v - 9 * dt);

    // Lenkhilfe: Der Schlitten folgt der Kurve zum größten Teil von selbst, den Rest lenkt der Spieler.
    const grip = G.slip > 0 ? .25 : icy ? .55 : 1; // auf dem See rutscht der Schlitten länger nach
    const ds = G.v * Math.cos(G.a) / (1 - p.k * G.d) * dt;
    const roll = Math.min(1, G.v / 10);
    G.a += G.steer * 2.3 * grip * roll * dt - p.k * ds * (G.slip > 0 ? .8 : .4);
    if (!want) G.a *= Math.exp(-3.4 * grip * dt);
    G.a = clamp(G.a, -.62, .62);
    if (G.air > 0) { G.air = Math.max(0, G.air - dt); if (!G.air) { G.boost = Math.max(G.boost, .7); cam.shake = calm ? 0 : .5; burst(kart.position.x, .3, kart.position.z, '#ffffff', 22, 7); } }
    const here = Object.keys(ZONES).find(n => track.zone(n, G.s, 1) > 0) || '';
    if (here !== G.zoneName) { G.zoneName = here; if (here) hud.pop(ZONES[here].title, '#ffe27a'); }
    G.d += G.v * Math.sin(G.a) * dt;
    if (Math.abs(G.d) > WALL) { G.d = Math.sign(G.d) * WALL; G.a *= .5; }
    G.s += ds;

    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.t += dt;
      // Bewegliches wartet, bis der Schlitten in die Nähe kommt
      if (it.s - G.s < (it.vs ? 120 : 62)) {
        it.s += it.vs * dt;
        it.d += it.vd * dt;
        if (it.type === 'ball' && Math.abs(it.d) > HALF - 1.4) { it.d = Math.sign(it.d) * (HALF - 1.4); it.vd = -Math.sign(it.d) * Math.abs(it.vd); }
      }
      const x = it.s - G.s, y = Math.abs(it.d - G.d), near = Math.abs(x);
      if (it.type === 'zapfen' && x < 36) it.fall = Math.min(1, (it.fall || 0) + dt / .75);
      if (it.type === 'metro') {
        // it.s ist die Zugspitze, die Wagen folgen dahinter
        if (x < 118 && !it.warned) { it.warned = true; audio.horn(); hud.pop(`🚇 Zug auf dem ${it.d < 0 ? 'linken' : 'rechten'} Gleis!`, '#ffe27a'); }
        if (x < 1.8 && x > -TRAIN.cars * TRAIN.gap - .5 && y < 2.4) { hit(); if (G.mode !== 'run') return; }
        if (x < -40 || track.wrap(it.s) < ZONES.metro.from + 10) recycle(i);
        continue;
      }
      if (G.air > 0 && it.type !== 'gift' && it.type !== 'star' && it.type !== 'kugel') { if (x < -14) recycle(i); continue; } // im Flug über allem
      if (it.type === 'gift' || it.type === 'star') {
        if (near < 2.3 && y < 2.1) {
          const w = it.mesh.position;
          if (it.type === 'gift') { G.score += 100; G.gifts++; G.time += GIFT_TIME; audio.gift(); hud.pop('+100', '#ffffff'); burst(w.x, 1.4, w.z, '#ff8ae2', 12, 6); }
          else { G.score += 500; G.stars++; G.energy = 1; audio.star(); hud.pop('+500 ⭐', '#ffd34d'); burst(w.x, 1.6, w.z, '#ffc21a', 24, 8); }
          recycle(i);
          continue;
        }
      } else if (it.type === 'kugel') {
        if (near < 2.3 && y < 2.1) { if (!G.item && !G.roll) G.roll = 1; audio.gift(); burst(it.mesh.position.x, 1.4, it.mesh.position.z, '#7ff0e0', 14, 7); recycle(i); continue; }
      } else if (it.type === 'zapfen') {
        if ((it.fall || 0) > .8 && near < 1.7 && y < 1.9) { hit(); if (G.mode !== 'run') return; }
      } else if (it.type === 'geysir') {
        if (near < 2.4 && y < 2.9) { G.air = JUMP_TIME; G.v = Math.max(G.v, V_MAX); audio.boost(); hud.pop('Huiii!', '#dff6ff'); burst(kart.position.x, .5, kart.position.z, '#dff6ff', 30, 12); }
      } else if (it.type === 'pad') {
        if (near < 3.4 && y < 2.9 && !it.done) { it.done = true; G.boost = Math.max(G.boost, 1); G.v = Math.max(G.v, V_MAX); audio.boost(); }
      } else if (it.type === 'ice' || it.type === 'punsch') {
        const [rs, rd] = it.type === 'ice' ? [4, 2.9] : [2.6, 2.5];
        if (it.type === 'punsch' && near < rs && y < rd && !it.done && !it.mine && !G.safe && !G.star) { it.done = true; G.v *= .5; hud.pop('🍷 Ausgerutscht!', '#ffb3c8'); emitEvent({ t: 'autsch' }); }
        else if (it.type === 'punsch') { if (x < -14) recycle(i); continue; }
        if (near < rs && y < rd && (it.type === 'punsch' || !it.done) && !G.safe && !G.star) { it.done = true; G.slip = 1.1; G.spin = 1; G.a = clamp(G.a + pick([-1, 1]) * .32, -.62, .62); audio.slip(); }
      } else {
        const across = it.type === 'skater' || it.type === 'schaf' || (it.type === 'deer' && !it.vs);
        const [rs, rd] = it.type === 'barrier' ? [1.5, 3.2] : it.type === 'ball' ? [2.6, 2.2] : across ? [1.8, 2.2] : [2.7, 1.3];
        if (near < rs && y < rd) { hit(); if (G.mode !== 'run') return; }
      }
      if (x < -14 || Math.abs(it.d) > HALF + 9) recycle(i);
    }
    populate();
  }

  function step(dt) {
    cam.clock += dt;
    let left = dt;
    while (left > 1e-6) {
      const h = Math.min(STEP, left);
      left -= h;
      if (G.mode === 'count') { G.count -= h; if (G.count <= 0) G.mode = 'run'; }
      else if (G.mode === 'run') drive(h);
      if (G.versus && G.mode !== 'count') { if (G.mode === 'over') G.clock += h; moveRivals(h); moveShots(h); }
    }
    if (G.mode === 'pause') return;
    animate(dt);
    if (G.mode !== 'menu' && G.mode !== 'over') hud.update(G);
  }

  const look = new T.Vector3();
  function animate(dt) {
    const t = cam.clock, p = track.at(G.s, G.d);
    const yaw = p.h - G.a; // Winkel um die Hochachse; rechts ist hier negativ
    const lift = G.air > 0 ? Math.sin(Math.PI * (1 - G.air / JUMP_TIME)) * 5.5 : 0;
    kart.position.set(p.x, p.y + .05 + Math.sin(G.hop * Math.PI) * .9 + lift, p.z);
    kart.children[1].position.y = .06 - lift; // der Schatten bleibt am Boden
    if (G.spin > 0) G.spin = Math.max(0, G.spin - dt / .95);
    orient(kart, yaw - G.steer * .16 + (1 - (1 - G.spin) ** 2) * Math.PI * 2, p);
    body.rotation.z = G.steer * .13 * Math.min(1, G.v / 15);
    body.rotation.x = G.boost ? -.1 : 0;
    body.position.y = Math.abs(Math.sin(t * 17)) * .05 * Math.min(1, G.v / 20);
    gnome.rotation.z = -G.steer * .2;
    body.visible = !(G.safe > 0 && G.mode === 'run' && Math.floor(G.safe * 9) % 2);

    for (const r of rivals) {
      const q = track.at(r.S, r.D);
      r.mesh.position.set(q.x, q.y + .05 + Math.abs(Math.sin(t * 16 + r.skin)) * .05, q.z);
      orient(r.mesh, q.h + (1 - (1 - r.spin) ** 2) * Math.PI * 2, q);
    }
    if (G.star && G.mode === 'run') burst(p.x, 1.2, p.z, pick(['#ffd34d', '#fff3b0', '#ff8ae2', '#7ff0e0']), 1, 4, .5);

    for (const it of items) {
      const q = track.at(it.s, it.d), m = it.mesh, u = m.userData;
      m.position.set(q.x, q.y, q.z);
      if (u.cars) {
        m.position.set(0, 0, 0);
        u.cars.forEach((c, i) => { const b = track.at(it.s + 4 + i * TRAIN.gap, it.d); c.position.set(b.x, b.y, b.z); orient(c, b.h + Math.PI, b); });
        continue;
      }
      if (u.twirl) { u.twirl.rotation.y = it.t * 5; u.twirl.position.y = .12; }
      else if (u.trot) { orient(m, q.h - Math.sign(it.vd) * Math.PI / 2, q); u.trot.position.y = Math.abs(Math.sin(it.t * 8)) * .35; }
      else if (u.spin) { u.spin.position.y = 1.25 + Math.sin(it.t * 3) * .18; u.spin.rotation.y = it.t * 2.4; }
      else if (it.type === 'deer') {
        orient(m, it.vs ? q.h + Math.PI : q.h - Math.sign(it.vd) * Math.PI / 2, q);
        u.body.position.y = Math.abs(Math.sin(it.t * 9)) * .28;
        u.legs.forEach((l, i) => { l.rotation.x = Math.sin(it.t * 18 + (i < 2 ? 0 : 2.4) + (i % 2) * .5) * .75; });
      } else if (it.type === 'ball') { orient(m, q.h - Math.sign(it.vd) * Math.PI / 2, q); u.roll.rotation.x = it.t * Math.abs(it.vd) / 1.7; }
      else orient(m, q.h, q);
      if (u.drop) { const f = it.fall || 0; u.drop.position.y = f < 1 ? 16 * (1 - f * f) : -.3; u.ring.scale.setScalar(1.1 + f); }
      if (u.jet) { const f = .55 + .45 * Math.sin(t * 7 + it.s); u.jet.scale.set(.8, 2 + f * 3.5, .8); }
    }

    // Kamera
    if (G.mode === 'menu') {
      const w = t * .22 + 2.5, r = 8.5;
      camera.position.set(p.x + Math.sin(w) * r, p.y + 3.4, p.z + Math.cos(w) * r);
      // Auf breiten Bildschirmen steht der Schlitten links neben der Startkarte
      const shift = camera.aspect > 1.25 ? 2.6 : 0;
      look.set(p.x + Math.cos(w) * shift, p.y + 1.6, p.z - Math.sin(w) * shift);
      camera.up.set(0, 1, 0);
    } else {
      const ease = k => 1 - Math.exp(-k * dt);
      cam.h += Math.atan2(Math.sin(yaw - cam.h), Math.cos(yaw - cam.h)) * ease(4.6);
      cam.lean = lerp(cam.lean, G.steer, ease(4));
      cam.shake = Math.max(0, cam.shake - dt * 2.5);
      const back = 8.2 + (G.boost ? 1.6 : 0), j = cam.shake * .5;
      const sx = Math.sin(cam.h), sz = Math.cos(cam.h);
      const side = -cam.lean * .9, eyeY = Math.max(p.y, track.height(G.s - back)) + lift * .6;
      camera.position.set(p.x - sx * back - sz * side + (Math.random() - .5) * j, eyeY + 4.3 + (Math.random() - .5) * j, p.z - sz * back + sx * side + (Math.random() - .5) * j);
      look.set(p.x + sx * 9, track.height(G.s + 9) + 1.5 + lift * .7, p.z + sz * 9);
      const tilt = calm ? 0 : cam.lean * .035;
      camera.up.set(-sz * tilt, 1, sx * tilt);
    }
    camera.lookAt(look);
    const base = camera.aspect < 1 ? 74 : 62;
    cam.fov = lerp(cam.fov, base + (G.boost ? 13 : 0), 1 - Math.exp(-6 * dt));
    if (Math.abs(camera.fov - cam.fov) > .02) { camera.fov = cam.fov; camera.updateProjectionMatrix(); }
    world.sky.position.set(camera.position.x, camera.position.y - 4, camera.position.z);
    snow.m.opacity = world.mood(G.s, t, camera.position);
    world.halos[0].opacity = .55 + .45 * Math.sin(t * 4);
    world.halos[1].opacity = .55 - .45 * Math.sin(t * 4);

    // Schnee: ein Würfel voller Flocken, der mit der Kamera wandert
    const c = camera.position, wrap = (v, o) => o + ((((v - o) % BOX) + BOX) % BOX);
    for (let i = 0; i < FLAKES; i++) {
      const k = i * 3;
      snow.a[k] = wrap(snow.a[k] + Math.sin(t + i) * dt * 1.2, c.x - BOX / 2);
      snow.a[k + 1] = wrap(snow.a[k + 1] - (3.2 + (i % 5) * .6) * dt, c.y - 22);
      snow.a[k + 2] = wrap(snow.a[k + 2] + Math.cos(t * .7 + i) * dt, c.z - BOX / 2);
    }
    snow.g.attributes.position.needsUpdate = true;

    if (G.boost && G.mode === 'run') for (const x of [-.6, .6]) burst(p.x - Math.sin(yaw) * 1.7 - Math.cos(yaw) * x, .5, p.z - Math.cos(yaw) * 1.7 + Math.sin(yaw) * x, pick(['#ffb01a', '#ff5a1f', '#ffe27a']), 1, 2, .4);
    for (let i = 0; i < SPARKS; i++) {
      const s = sparkState[i], k = i * 3;
      if (s.life <= 0) { if (s.r >= 0) { sparkCol[k] = sparkCol[k + 1] = sparkCol[k + 2] = 0; s.r = -1; } continue; }
      s.life -= dt; s.vy -= 12 * dt;
      sparks.a[k] += s.vx * dt; sparks.a[k + 1] = Math.max(s.floor + .1, sparks.a[k + 1] + s.vy * dt); sparks.a[k + 2] += s.vz * dt;
      const f = Math.max(0, s.life / s.max);
      sparkCol[k] = s.r * f; sparkCol[k + 1] = s.g * f; sparkCol[k + 2] = s.b * f;
    }
    sparks.g.attributes.position.needsUpdate = true;
    sparks.g.attributes.color.needsUpdate = true;
  }

  function resize() {
    const w = root.clientWidth || window.innerWidth, h = root.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  return {
    G, canvas, track, items, spawn, step, resize, boost, useItem, receive, standings,
    render: () => renderer.render(scene, camera),
    active: () => G.mode === 'run' || G.mode === 'count',
    reset(race) { clearState(race); G.mode = 'count'; populate(); hud.update(G); },
    pause() { if (G.versus) return false; if (G.mode !== 'run' && G.mode !== 'count') return false; resumeTo = G.mode; G.mode = 'pause'; return true; },
    resume() { if (G.mode === 'pause') G.mode = resumeTo; },
    stop() { if (G.mode === 'run' || G.mode === 'count' || G.mode === 'pause') over(); },
    lowerQuality() { if (ratio <= .7) return; ratio = Math.max(.7, ratio * .8); renderer.setPixelRatio(ratio); resize(); },
    dispose() {
      const seen = new Set();
      const drop = x => { if (x && !seen.has(x)) { seen.add(x); x.dispose?.(); } };
      scene.traverse(o => { drop(o.geometry); if (o.material) { drop(o.material.map); drop(o.material); } if (o.isInstancedMesh) o.dispose(); });
      [...sledGeo, ...gnomeGeo, models.cookie, padGeo, padMat, padMat.map, punchGeo, punchMat, punchMat.map, kugelGeo, kugelMat, kugelMat.map, ventMat, models.icicle, models.sheep, models.wagon.solid, models.wagon.light].forEach(drop);
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
