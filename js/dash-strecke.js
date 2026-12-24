// Wichtel-Dash: Strecke, Modelle und Landschaft
//
// Eine Strecke besteht aus mehreren Abschnitten, jeder nach einem Türchen des Kalenders. Welche das sind, wählen die
// Mitspieler im Startraum; der Rest wird ausgelost. Aus derselben Liste baut jedes Gerät genau dieselbe Strecke.

export const HALF = 7.5;     // halbe Fahrbahnbreite in Metern

// len: Länge in Metern · keep: so weit halten Dorf und Wald Abstand
// (\u00AD ist ein weiches Trennzeichen für die schmalen Knöpfe)
export const SECTIONS = {
  gasse:    { day: 3,  icon: '⭐', name: 'Sternen\u00ADgasse', len: 200, keep: 58 },
  farm:     { day: 4,  icon: '🦄', name: 'Pferdefarm', len: 200, keep: 92 },
  camping:  { day: 5,  icon: '🏕️', name: 'Camping Luxburg', len: 200, keep: 88 },
  raclette: { day: 6,  icon: '🧀', name: 'Raclette\u00ADhütte', len: 200, keep: 44 },
  island:   { day: 7,  icon: '🌋', name: 'Vulkan\u00ADinsel', len: 205, keep: 95 },
  hafen:    { day: 8,  icon: '⚓', name: 'Hafen Lindau', len: 200, keep: 92 },
  turm:     { day: 9,  icon: '🔦', name: 'Leuchtturm\u00ADnacht', len: 200, keep: 92 },
  see:      { day: 10, icon: '⛸️', name: 'Eislaufsee', len: 190, keep: 60 },
  alpe:     { day: 12, icon: '🐮', name: 'Raureif-Alpe', len: 200, keep: 44 },
  klamm:    { day: 13, icon: '🏮', name: 'Laternen\u00ADklamm', len: 170, keep: 48 },
  baeckerei: { day: 14, icon: '🍪', name: 'Bäckerei', len: 200, keep: 60 },
  faehre:   { day: 15, icon: '⛴️', name: 'Fähre Romans\u00ADhorn', len: 200, keep: 92 },
  saentis:  { day: 18, icon: '🏔️', name: 'Säntis', len: 230, keep: 40 },
  irland:   { day: 19, icon: '🌈', name: 'Irland', len: 200, keep: 90 },
  markt:    { day: 20, icon: '🎠', name: 'Weihnachts\u00ADmarkt', len: 200, keep: 58 },
  bad:      { day: 21, icon: '🔥', name: 'Strandbad Rorschach', len: 200, keep: 92 },
  metro:    { day: 23, icon: '🚇', name: 'Prager Metro', len: 240, keep: 50 },
};
export const RAINBOW_COLORS = ['#ff4d5e', '#ff9838', '#ffe04a', '#4fd36b', '#3fb4ff', '#5a6bff', '#b05cff'];
export const RAIL = 4.4, TRAIN = { cars: 3, gap: 8.4, speed: 14 };
const WATER = ['hafen', 'farm', 'turm', 'faehre', 'bad'];   // Abschnitte auf dem Bodensee
const MIN_SECTIONS = 4, LEAD = 70, GAP = 60; // Anlauf hinter dem Start und Dorf zwischen den Abschnitten

/** Wünsche der Mitfahrer zuerst, dann auslosen: mindestens vier Abschnitte, bei mehr Fahrern einer je Fahrer */
export function makeCourse(picks = [], riders = 1, rnd = Math.random) {
  const shuffle = list => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  const all = Object.keys(SECTIONS), want = [...new Set(picks)].filter(p => all.includes(p));
  const rest = shuffle(all.filter(n => !want.includes(n)));
  return shuffle([...want, ...rest].slice(0, clamp(Math.max(MIN_SECTIONS, riders), want.length, all.length)));
}
export const validCourse = c => Array.isArray(c) && c.length >= MIN_SECTIONS && c.length <= Object.keys(SECTIONS).length && new Set(c).size === c.length && c.every(n => Object.hasOwn(SECTIONS, n));

export const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

// Reproduzierbarer Zufall, damit das Dorf bei jedem Rennen gleich aussieht
export function seeded(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ───────────────────────── Strecke ─────────────────────────
export function buildTrack(T, course) {
  const zones = {};
  let end = LEAD;
  for (const name of course) { const { len, icon, name: title } = SECTIONS[name]; zones[name] = { from: end, to: end + len, title: `${icon} ${title}` }; end += len + GAP; }

  // Geschwungene Runde, so groß, dass alle Abschnitte genau hineinpassen
  const loop = R => {
    const pts = [];
    for (let i = 0; i < 48; i++) {
      const w = (i / 48) * Math.PI * 2;
      const r = R * (1 + .2 * Math.sin(3 * w + .6) + .07 * Math.sin(5 * w + 2) + .03 * Math.sin(7 * w + 1));
      pts.push(new T.Vector3(Math.cos(w) * r * 1.15, 0, Math.sin(w) * r));
    }
    const c = new T.CatmullRomCurve3(pts, true, 'centripetal');
    c.arcLengthDivisions = 2000;
    return c;
  };
  const curve = loop(100 * end / loop(100).getLength());
  const length = curve.getLength(), n = Math.round(length / 2), step = length / n;
  let X = [], Z = [], H = [], K = [];
  for (let i = 0; i < n; i++) {
    const p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n);
    X.push(p.x); Z.push(p.z); H.push(Math.atan2(t.x, t.z));
  }
  const turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  for (let i = 0; i < n; i++) K.push(-turn(H[(i + n - 1) % n], H[(i + 1) % n]) / (2 * step)); // rechts positiv
  // Die Startlinie so legen, dass die engsten Kurven zwischen den Abschnitten liegen: Wände, Tunnel und Häuser brauchen Platz
  {
    let best = 0, least = Infinity;
    for (let o = 0; o < n; o += 3) {
      let worst = 0;
      for (const z of Object.values(zones)) for (let i = Math.floor(z.from / step); i * step < z.to; i += 2) worst = Math.max(worst, Math.abs(K[(i + o) % n]));
      if (worst < least) { least = worst; best = o; }
    }
    [X, Z, H, K] = [X, Z, H, K].map(list => [...list.slice(best), ...list.slice(0, best)]);
  }
  const wrap = s => ((s % length) + length) % length;
  // Hügel: geschlossene Wellen, damit Anfang und Ende der Runde zusammenpassen
  const W1 = Math.PI * 4 / length, W2 = Math.PI * 8 / length;
  const waves = s => 5 * Math.sin(W1 * s + 2.2) + 2.6 * Math.sin(W2 * s + .4);
  // Wie weit s in einem Themen-Abschnitt liegt: 0 draußen, 1 mittendrin, mit weichen Rändern
  const zone = (name, s, edge = 24) => { const z = zones[name], w = wrap(s); return !z ? 0 : smooth((w - z.from) / edge) * smooth((z.to - w) / edge); };
  // Wasser ist eben, zur Metro geht es unter die Erde, zum Säntis über einen Pass
  const RAMP = 60, bump = (z, ramp, s) => smooth((s - z.from) / ramp) * smooth((z.to - s) / ramp);
  const Y = Array.from({ length: n }, (_, i) => {
    const s = i * step;
    let y = waves(s);
    for (const z of ['see', ...WATER].map(n => zones[n])) if (z) y = lerp(y, (waves(z.from) + waves(z.to)) / 2, smooth((s - z.from + RAMP) / RAMP) * smooth((z.to + RAMP - s) / RAMP));
    if (zones.metro) y -= 8 * bump(zones.metro, RAMP, s);
    if (zones.saentis) y += 15 * bump(zones.saentis, 105, s);
    return y;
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
  const tunnel = zones.metro && { from: zones.metro.from + 40, to: zones.metro.to - 40 };
  const rainbow = zones.irland && { from: zones.irland.from + 62, to: zones.irland.from + 138 }; // hier fährt man schneller
  // Was in jeder Runde an derselben Stelle steht: Geysire, Züge und der Sternenregen in der Gasse
  const marks = [];
  if (zones.island) for (const [s, d] of [[34, -4], [92, 4], [150, 0]]) marks.push({ type: 'geysir', s: zones.island.from + s, d });
  if (zones.metro) for (const [s, second] of [[120, false], [190, true]]) marks.push({ type: 'metro', s: zones.metro.from + s, second });
  if (zones.gasse) [-4, 4, -1.5, 4.5, -4.5].forEach((d, i) => marks.push({ type: 'star', s: zones.gasse.from + 22 + i * 38, d }));
  if (zones.island) marks.push({ type: 'band', s: zones.island.from + 122, d: 0 }); // die Papageitaucher-Band spaziert über die Straße
  if (zones.faehre) for (const [s, d] of [[70, -3.6], [118, 3.6], [168, 0]]) marks.push({ type: 'schanze', s: zones.faehre.from + s, d });
  if (zones.bad) for (const [s, d] of [[36, 3.8], [84, -3.8], [130, 3.8], [174, 0]]) marks.push({ type: 'reifen', s: zones.bad.from + s, d });
  marks.sort((a, b) => a.s - b.s);
  return { course, zones, tunnel, rainbow, marks, length, n, step, at, wrap, height, zone, nearest };
}

// ───────────────────────── Modelle ─────────────────────────
// Fügt eingefärbte Teile zu einer Geometrie zusammen (ein Zeichenaufruf pro Modell).
export function modelKit(T) {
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

export function buildModels(T, kit) {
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
  // Hafen Lindau: Löwe, Leuchtturm, Schiff, Welle
  G.lion = merge([part(box(4, 6, 4), '#8c93a3', [0, 3, 0]), part(box(4.6, .6, 4.6), '#a3aab8', [0, 6.2, 0]), part(box(4.4, .3, 4.4), '#f4f8ff', [0, 6.6, 0]),
    part(ball(1.35, 8, 6), '#ddd6c3', [0, 7.9, -.5], [0, 0, 0], [.9, 1, 1.25]), part(cyl(.75, 1.05, 2.6, 8), '#ddd6c3', [0, 8.6, .55]), part(ball(1.25, 9, 7), '#c4bba4', [0, 10.3, .5]), part(ball(.85, 8, 6), '#e6dfcd', [0, 10.4, 1.15]), part(box(.7, .5, .6), '#e6dfcd', [0, 10.1, 1.9]), part(box(.3, .2, .15), '#4a4438', [0, 10.35, 2.2]),
    ...[-.5, .5].flatMap(x => [part(box(.5, 2.2, .5), '#ddd6c3', [x, 7.7, 1.35]), part(ball(.28), '#c4bba4', [x * 1.6, 11.35, .6]), part(ball(.1), '#2b2730', [x * .6, 10.7, 1.85])]), part(cyl(.6, .75, .25, 9), '#e01b2e', [0, 11.5, .5]), part(cone(.55, 1.3, 9), '#e01b2e', [0, 12.2, .5])]);
  G.beacon = {
    solid: merge([part(box(6, 3, 6), '#8c93a3', [0, 1, 0]), part(cyl(1.7, 2.5, 17, 8), '#e8dcbc', [0, 11, 0]), part(cyl(2.3, 2.3, .5, 8), '#5a4a38', [0, 19.6, 0]), part(cone(2.1, 3, 8), '#4f7f6a', [0, 23.4, 0]), part(cyl(.9, .9, .2, 14), '#23232c', [0, 15.6, 1.75], [Math.PI / 2, 0, 0]), part(cyl(.75, .75, .24, 14), '#fff6e0', [0, 15.6, 1.77], [Math.PI / 2, 0, 0]), part(box(.1, .55, .1), '#23232c', [0, 15.8, 1.92]), part(cyl(.8, .8, .2, 10), '#2f7f3f', [0, 5.4, 2.3], [Math.PI / 2, 0, 0])]),
    light: merge([part(cyl(1.3, 1.3, 2.1, 8), '#fff0a8', [0, 20.9, 0])]),
  };
  G.ship = {
    solid: merge([part(box(5.4, 2.4, 20), '#f4f6fb', [0, 1.4, 0]), part(cone(3.8, 6, 4), '#f4f6fb', [0, 1.4, 12.6], [Math.PI / 2, Math.PI / 4, 0], [1, 1, .45]), part(box(5.5, .6, 20.1), '#c8102e', [0, .5, 0]), part(box(4.6, 2, 15), '#ffffff', [0, 3.6, -.5]), part(box(4, 1.7, 9), '#f4efe2', [0, 5.4, 0]), part(box(4.9, .2, 15.6), '#c79a4b', [0, 4.7, -.5]), part(cyl(.7, .8, 2.6, 9), '#f2b632', [0, 7.2, -1.5]), part(cyl(.72, .72, .6, 9), '#23232c', [0, 8.4, -1.5])]),
    light: merge([-1, 1].flatMap(q => [...[-6, -4, -2, 0, 2, 4, 6].map(z => part(box(.1, .8, 1.1), '#ffd36b', [q * 2.32, 3.7, z - .5])), ...[-3, -1, 1, 3].map(z => part(box(.1, .7, 1), '#ffd36b', [q * 2.02, 5.5, z]))])),
  };
  G.wave = merge([part(ball(1, 9, 6), '#3f86d8', [0, .1, 0], [0, 0, 0], [2.9, 1.5, 1.2]), part(ball(1, 9, 6), '#6fb4f0', [0, .7, .35], [.4, 0, 0], [2.6, .95, .7]), ...[-2, -1, 0, 1, 2].map(x => part(ball(.5), '#f2fbff', [x, 1.45 - Math.abs(x) * .22, .75]))]);
  // Marktbude, Gassenhäuser, Türme und Karussell für St. Gallen und Ravensburg
  G.stall = color => ({
    solid: merge([part(box(4.6, 1.3, 2.8), '#6b4226', [0, .65, 0]), part(box(4.6, 2.4, .2), '#5a3820', [0, 2.4, -1.3]), ...[-2.2, 2.2].map(x => part(box(.2, 2.4, 2.6), '#5a3820', [x, 2.4, 0])), part(box(5, .16, .8), '#a87445', [0, 1.38, 1.5]),
      ...[-2, -1, 0, 1, 2].map(i => part(box(1.06, .22, 3.6), i % 2 ? '#ffffff' : color, [i * 1.06, 3.85, .25], [.3, 0, 0])), part(box(5.4, .24, 1.7), '#f6faff', [0, 4.35, -.75], [.3, 0, 0]), part(ball(.32), '#a8622f', [-1.2, 1.75, 1.3]), part(ball(.32), '#e01b2e', [0, 1.75, 1.3]), part(ball(.32), '#f2b632', [1.2, 1.75, 1.3])]),
    light: merge([part(box(4.2, 1.9, .1), '#ffc65c', [0, 2.5, -1.15])]),
  });
  G.town = [['#e0b45c', '#8a5a2b'], ['#5f7fb8', '#33406b'], ['#b2574c', '#6b2a24'], ['#8a5fa8', '#4d2f63'], ['#5da08a', '#2f5d4e']].map(([wall, trim], i) => {
    const tall = 8 + (i % 3) * 1.6, stepped = i % 2 === 0;
    return {
      solid: merge([part(box(7, tall, 6), wall, [0, tall / 2, 0]), ...[1, -1].flatMap(q => [part(box(4.9, .4, 6.5), trim, [q * 1.75, tall + 1.5, 0], [0, 0, -q * .78]), part(box(4.9, .3, 6.2), '#f4f8ff', [q * 1.8, tall + 1.85, -.2], [0, 0, -q * .78])]),
        ...(stepped ? [[7, .6], [5.2, 1.8], [3.4, 3], [1.7, 4.2]].map(([w, y]) => part(box(w, 1.25, .5), wall, [0, tall + y, 3])) : [part(cone(4.95, 3.3, 4), wall, [0, tall + 1.6, 2.7], [0, Math.PI / 4, 0], [1, 1, .1]), ...[-3.3, 0, 3.3].map(x => part(box(.24, tall, .12), trim, [x, tall / 2, 3.03])), part(box(7, .24, .12), trim, [0, tall * .5, 3.03])]),
        part(box(1.5, 2.4, .14), trim, [0, 1.2, 3.04]), part(cyl(.4, .4, .12, 10), '#2f7f3f', [0, 1.8, 3.14], [Math.PI / 2, 0, 0])]),
      light: merge([-2.2, 0, 2.2].flatMap(x => (stepped ? [3.6, 6] : [3.4, 5.8]).map(y => part(box(1, 1.3, .1), (x + y + i) % 3 < 1 ? '#6d5a78' : '#ffcf5e', [x, y, 3.06])))),
    };
  });
  const clock = (y, z) => [part(cyl(1.3, 1.3, .16, 16), '#23232c', [0, y, z], [Math.PI / 2, 0, 0]), part(cyl(1.12, 1.12, .2, 16), '#fff6e0', [0, y, z + .02], [Math.PI / 2, 0, 0]), part(box(.14, .8, .1), '#23232c', [0, y + .35, z + .15]), part(box(.6, .14, .1), '#23232c', [.25, y, z + .15])];
  G.tower = {
    solid: merge([part(box(6, 20, 6), '#efe0b8', [0, 10, 0]), part(cyl(3.9, 3.9, .7, 8), '#b99a5c', [0, 20.2, 0]), part(cyl(2.7, 2.9, 5, 8), '#f6ecd0', [0, 22.8, 0]), part(cyl(2.9, 2.9, .4, 8), '#b99a5c', [0, 25.4, 0]), part(ball(2.7, 10, 7), '#4f9a7f', [0, 25.8, 0], [0, 0, 0], [1, .85, 1]), part(cone(.5, 2.4, 6), '#4f9a7f', [0, 28.9, 0]), ...clock(15.5, 3.02), part(box(2, 3.2, .15), '#6b4226', [0, 1.6, 3.04])]),
    light: merge([[0, 10.5], [0, 6.5]].map(([x, y]) => part(box(1.3, 2, .1), '#ffcf5e', [x, y, 3.05])).concat([part(box(1.2, 2.4, .1), '#ffcf5e', [0, 22.8, 2.85])])),
  };
  G.cathedral = {
    solid: merge([part(box(11, 15, 12), '#efe6d0', [0, 7.5, -3]), part(cyl(5.4, 5.4, 1, 16), '#e2d6ba', [0, 15, 2.4], [Math.PI / 2, 0, 0], [1, 1, .6]), ...[-8, 8].flatMap(x => [part(box(5.4, 23, 5.4), '#f6eedb', [x, 11.5, 0]), part(box(6, .7, 6), '#cdbf9c', [x, 23.2, 0]), part(ball(3.1, 9, 7), '#4f9a7f', [x, 24, 0], [0, 0, 0], [1, 1.05, 1]), part(cyl(1, 1.2, 1.8, 8), '#f6eedb', [x, 27.6, 0]), part(cone(1.2, 2.6, 8), '#4f9a7f', [x, 29.7, 0]), ...clock(17.5, 2.75).map(c => ({ ...c, p: [c.p[0] + x, c.p[1], c.p[2]] }))]), part(box(2.6, 4.6, .3), '#6b4226', [0, 2.3, 3.1])]),
    light: merge([...[-3.2, 0, 3.2].map(x => part(box(1.4, 3.4, .2), '#ffcf5e', [x, 9.5, 3.1])), ...[-8, 8].map(x => part(box(1.6, 3, .2), '#ffcf5e', [x, 21, 2.7]))]),
  };
  const horse = [part(box(.5, .7, 1.5), '#ffffff', [0, 1.9, 0]), part(box(.3, .9, .4), '#ffffff', [0, 2.5, .7], [.5, 0, 0]), part(box(.3, .35, .7), '#ffffff', [0, 2.9, 1.05]), part(box(.54, .3, .6), '#e01b2e', [0, 2.3, 0]), ...[-.45, .45].map(z => part(box(.4, .8, .18), '#ffffff', [0, 1.2, z], [z, 0, 0])), part(cyl(.06, .06, 4.4, 5), '#f2b632', [0, 2.8, 0])];
  G.carousel = {
    turn: merge([part(cyl(4.8, 5, .5, 16), '#a87445', [0, .5, 0]), part(cyl(.7, .7, 5, 10), '#f2b632', [0, 3, 0]), ...Array.from({ length: 12 }, (_, i) => { const w = i / 12 * Math.PI * 2; return part(box(2.75, .2, 5.6), i % 2 ? '#ffffff' : '#e01b2e', [Math.sin(w) * 2.6, 6.2, Math.cos(w) * 2.6], [.42, w, 0].slice(), [.95, 1, .95]); }), part(cyl(5.1, 5.1, .5, 16), '#f2b632', [0, 5.1, 0]), part(ball(.5), '#ffd34d', [0, 7.9, 0]),
      ...Array.from({ length: 6 }, (_, i) => { const w = i / 6 * Math.PI * 2, x = Math.cos(w) * 3.6, z = Math.sin(w) * 3.6; return horse.map(q => { const v = new T.Vector3(...q.p).applyAxisAngle(new T.Vector3(0, 1, 0), -w); return { ...q, p: [v.x + x, v.y + (i % 2) * .4, v.z + z], r: q.r[0] ? [0, -w, 0] : [0, -w, 0] }; }); }).flat()]),
  };
  G.barrel = merge([part(cyl(1.05, 1.05, 2.4, 11), '#8a5a2b', [0, 0, 0], [0, 0, Math.PI / 2]), part(cyl(1.15, 1.15, .9, 11), '#9c6832', [0, 0, 0], [0, 0, Math.PI / 2]), ...[-.95, -.5, .5, .95].map(x => part(cyl(1.19, 1.19, .16, 11), '#5a5f6b', [x, 0, 0], [0, 0, Math.PI / 2])), part(cyl(.75, .75, 2.44, 11), '#c79a5b', [0, 0, 0], [0, 0, Math.PI / 2]), part(box(2.5, .3, .3), '#6b4226', [0, .5, 0])]);
  // Klosterbäckerei: Nudelholz, Donut, Lolli, Riesenkeks, Mehlsack und Backofen als Tor
  G.pin = merge([part(cyl(.95, .95, 5, 12), '#d8a860', [0, 0, 0], [0, 0, Math.PI / 2]), ...[-2.2, 2.2].map(x => part(cyl(.98, .98, .3, 12), '#b98440', [x, 0, 0], [0, 0, Math.PI / 2])), ...[-3.1, 3.1].map(x => part(cyl(.32, .4, 1.3, 8), '#c8102e', [x, 0, 0], [0, 0, Math.PI / 2])), part(box(5.02, .2, .2), '#f6e3c0', [0, .9, 0])]);
  G.donut = merge([part(new T.TorusGeometry(2, .95, 8, 18), '#c98a4d', [0, 2.7, 0]), part(new T.TorusGeometry(2, .98, 8, 18), '#ff8ac0', [0, 2.7, .18], [0, 0, 0], [1, 1, .9]), ...Array.from({ length: 16 }, (_, i) => { const w = i / 16 * 6.283, q = 2 + (i % 3 - 1) * .45; return part(box(.14, .42, .14), ['#ffffff', '#ffd34d', '#58b7ff', '#57e389'][i % 4], [Math.cos(w) * q, 2.7 + Math.sin(w) * q, 1.05], [0, 0, i]); })]);
  G.lolli = merge([part(cyl(.16, .16, 5, 6), '#ffffff', [0, 2.5, 0]), ...['#ff5c8a', '#ffffff', '#ff5c8a', '#ffffff', '#ff5c8a'].map((c, i) => part(cyl(1.9 - i * .38, 1.9 - i * .38, .5 + i * .06, 16), c, [0, 6.2, 0], [Math.PI / 2, 0, 0]))]);
  G.biscuit = merge([part(cyl(3, 3, .8, 16), '#b9773a', [0, 2.6, 0], [Math.PI / 2, 0, 0]), part(cyl(2.4, 2.4, .9, 16), '#f7e6d2', [0, 2.6, 0], [Math.PI / 2, 0, 0]), ...['#e01b2e', '#57e389', '#ffd34d', '#58b7ff', '#ff8ae2'].map((c, i) => part(ball(.42), c, [Math.cos(i * 1.257) * 1.4, 2.6 + Math.sin(i * 1.257) * 1.4, .5]))]);
  G.sack = merge([part(ball(1.7, 9, 7), '#e9dcc0', [0, 1.5, 0], [0, 0, 0], [1, 1.1, .85]), part(cyl(.9, .6, .8, 9), '#e9dcc0', [0, 3.5, 0]), part(cyl(.68, .68, .2, 9), '#8a5a2b', [0, 3.15, 0]), part(ball(.8), '#ffffff', [0, 3.7, 0], [0, 0, 0], [1, .5, 1]), part(box(1.8, 1, .1), '#c8102e', [0, 1.6, 1.42])]);
  G.oven = { // Ziegelbogen über der Straße, dahinter glüht das Feuer
    solid: merge([...Array.from({ length: 15 }, (_, i) => { const w = (i + .5) / 15 * Math.PI; return part(box(3.4, 2.75, 5), ['#a3452f', '#8f3a28', '#b5533a'][i % 3], [Math.cos(w) * 13, Math.sin(w) * 10.6, 0], [0, 0, w]); }), part(box(5, 9, 4.4), '#8f3a28', [0, 15, 0]), part(box(6, .8, 5.2), '#f4f8ff', [0, 19.6, 0]), ...[-14.5, 14.5].map(x => part(box(5, 2.4, 6), '#6d727c', [x, .8, 0]))]),
    light: merge(Array.from({ length: 13 }, (_, i) => { const w = (i + .5) / 13 * Math.PI; return part(cone(.55, 1.9, 5), i % 2 ? '#ffb52e' : '#ff6a1f', [Math.cos(w) * 11, Math.sin(w) * 8.7, 0], [0, 0, w - Math.PI / 2 + Math.PI]); })),
  };
  // Säntis: Gipfel mit Sendeturm im Morgenrot, Hütte, Gondel
  G.peak = merge([part(cone(58, 74, 7), '#7d6696', [0, 24, 0]), part(cone(26.5, 34, 7), '#ffc4cc', [0, 44.4, 0]), part(cone(30, 40, 6), '#6f5a8a', [36, 10, 12]), part(cone(12.5, 16.5, 6), '#ffc4cc', [36, 22, 12]), part(box(9, 3, 4), '#d9dce6', [0, 60, 0]), part(cyl(.7, 1, 9, 8), '#f4f6fb', [0, 66, 0]), ...[0, 1, 2, 3].map(i => part(cyl(.3, .34, 2.2, 6), i % 2 ? '#ffffff' : '#d3182c', [0, 71.5 + i * 2.2, 0]))]);
  G.chalet = {
    solid: merge([part(box(9, 1, 7.4), '#8c8f9c', [0, .4, 0]), part(box(8.6, 4, 7), '#7a4a26', [0, 2.8, 0]), ...[.9, 1.8, 2.7, 3.6, 4.5].map(y => part(box(8.7, .12, 7.1), '#5a3318', [0, y, 0])), part(cone(6.2, 3.2, 4), '#7a4a26', [0, 6.2, 0], [0, Math.PI / 4, 0], [1, 1, .8]), ...[1, -1].flatMap(q => [part(box(6.6, .5, 9), '#5a3318', [q * 2.7, 6.2, 0], [0, 0, -q * .6]), part(box(6.6, .5, 9.1), '#ffeef2', [q * 2.75, 6.65, 0], [0, 0, -q * .6])]), part(box(1.4, 2.4, .14), '#5a3318', [0, 1.9, 3.56]), ...[-2.6, 2.6].flatMap(x => [-1, 1].map(q => part(box(.5, 1.5, .14), '#2f7f4a', [x + q * 1.05, 3, 3.56]))), part(box(1, 2, 1), '#8c8f9c', [2.6, 8.2, -1.5])]),
    light: merge([-2.6, 2.6].map(x => part(box(1.5, 1.4, .1), '#ffcf5e', [x, 3, 3.56]))),
  };
  G.gondola = merge([part(box(2.6, 2.4, 4), '#d3182c', [0, 0, 0]), part(box(2.66, 1, 3.4), '#bfe4f5', [0, .3, 0]), part(box(2.2, .9, 4.06), '#bfe4f5', [0, .3, 0]), part(box(2.8, .3, 4.2), '#ffffff', [0, 1.35, 0]), part(box(.2, 2.2, .2), '#3a3d48', [0, 2.4, 0])]);
  G.fence = merge([...[-1.5, 1.5].map(z => part(box(.24, 1.7, .24), '#6b4226', [0, .85, z])), ...[.6, 1.3].map(y => part(box(.14, .2, 3.4), '#7d5030', [0, y, 0])), ...[-1.5, 1.5].map(z => part(box(.34, .16, .34), '#ffffff', [0, 1.75, z]))]);
  // Papageitaucher-Band mit Pauke, Trompete, Gitarre und Akkordeon
  const bird = { g: G.puffin };
  G.band = [
    [part(cyl(.8, .8, .6, 12), '#e01b2e', [0, 1.05, .85], [Math.PI / 2, 0, 0]), part(cyl(.72, .72, .64, 12), '#fff6e0', [0, 1.05, .85], [Math.PI / 2, 0, 0])],
    [part(cyl(.08, .12, 1.1, 7), '#f2b632', [0, 1.55, 1.15], [1.35, 0, 0]), part(cone(.36, .5, 9), '#f2b632', [0, 1.4, 1.75], [-1.75, 0, 0])],
    [part(ball(.42, 9, 6), '#c9772e', [-.15, .95, .62], [0, 0, 0], [1, 1.1, .35]), part(ball(.3, 9, 6), '#c9772e', [.18, 1.25, .62], [0, 0, 0], [1, 1, .35]), part(box(.12, 1.2, .1), '#5a3318', [.55, 1.65, .62], [0, 0, -.75])],
    [part(box(.4, .75, .4), '#c8102e', [-.42, 1.05, .7]), part(box(.55, .66, .34), '#2b2730', [0, 1.05, .7]), part(box(.4, .75, .4), '#c8102e', [.42, 1.05, .7]), part(box(.1, .6, .06), '#ffffff', [.42, 1.05, .93])],
  ].map(list => ({ bird: bird.g, tool: merge(list) }));
  // Pferdefarm: Einhorn, Stall, Heuballen, Wolke
  G.unicorn = merge([
    part(box(1, 1.05, 2.1), '#ffffff', [0, 1.6, 0]), part(box(.5, 1.25, .6), '#ffffff', [0, 2.35, 1.1], [.5, 0, 0]), part(box(.48, .5, 1), '#ffffff', [0, 2.85, 1.6], [.35, 0, 0]), part(cone(.13, 1, 6), '#ffc928', [0, 3.5, 1.75], [.35, 0, 0]),
    ...['#ff4d5e', '#ffe04a', '#3fb4ff', '#b05cff'].map((c, i) => part(box(.28, .42, .5), c, [0, 3.05 - i * .34, 1.1 - i * .16], [.5, 0, 0])), ...['#ff4d5e', '#4fd36b', '#b05cff'].map((c, i) => part(box(.14, 1.2, .3), c, [(i - 1) * .14, 1.4, -1.15], [.2, 0, 0])),
    part(ball(.08), '#2b2730', [-.25, 2.95, 1.75]), part(ball(.08), '#2b2730', [.25, 2.95, 1.75]), ...[[-.33, .75], [.33, .75], [-.33, -.75], [.33, -.75]].flatMap(([x, z]) => [part(box(.26, 1, .28), '#ffffff', [x, .62, z]), part(box(.3, .22, .32), '#ff8ac0', [x, .12, z])]),
  ]);
  G.barn = {
    solid: merge([part(box(10, 6, 9), '#e0408a', [0, 3, 0]), part(cone(7.2, 3.6, 4), '#e0408a', [0, 7.7, 0], [0, Math.PI / 4, 0], [1, 1, .9]), ...[1, -1].map(q => part(box(7.4, .5, 10), '#5fd0c0', [q * 2.9, 7.7, 0], [0, 0, -q * .62])), part(box(3.6, 4.2, .2), '#ffffff', [0, 2.1, 4.52]), part(box(3, 3.8, .24), '#c22f74', [0, 1.95, 4.54]), part(box(.3, 4.6, .28), '#ffffff', [0, 1.95, 4.56], [0, 0, .66]), part(box(.3, 4.6, .28), '#ffffff', [0, 1.95, 4.56], [0, 0, -.66]), part(cyl(1, 1, .3, 14), '#ffffff', [0, 6.6, 4.4], [Math.PI / 2, 0, 0]), ...RAINBOW_COLORS.map((c, i) => part(cyl(1.7, 1.7, 1.15, 10), c, [-7.4, .6 + i * 1.12, 0])), part(cone(2, 1.8, 10), '#ff8ac0', [-7.4, 8.8, 0])]),
    light: merge([part(cyl(.75, .75, .34, 14), '#ffd36b', [0, 6.6, 4.42], [Math.PI / 2, 0, 0]), ...[-3.5, 3.5].map(x => part(box(1.4, 1.4, .1), '#ffd36b', [x, 3.4, 4.54]))]),
  };
  G.hay = merge([part(cyl(1.2, 1.2, 1.7, 12), '#e3b94a', [0, 1.1, 0], [0, 0, Math.PI / 2]), part(cyl(.8, .8, 1.74, 12), '#d0a236', [0, 1.1, 0], [0, 0, Math.PI / 2]), part(cyl(1.24, 1.24, .16, 12), '#b98a2a', [.4, 1.1, 0], [0, 0, Math.PI / 2]), part(cyl(1.24, 1.24, .16, 12), '#b98a2a', [-.4, 1.1, 0], [0, 0, Math.PI / 2])]);
  G.cloud = merge([[0, 0, 0, 3], [2.8, -.4, .3, 2.2], [-2.8, -.5, 0, 2.3], [1.2, 1.2, -.3, 2.2], [-1.4, 1, .4, 2]].map(([x, y, z, q]) => part(ball(q, 8, 6), '#ffffff', [x, y, z], [0, 0, 0], [1, .75, .8])));
  // Camping: Wohnwagen, Hund mit Hühnermütze, Wäscheleine, Feuerschale, Baum, Sonnenschirm, Planschbecken, Wasserball
  G.caravan = {
    solid: merge([part(box(8, 3.4, 3.4), '#fbf6e8', [0, 2.6, 0]), part(box(8.04, .9, 3.44), '#3f9aa0', [0, 1.6, 0]), part(box(7, .4, 3), '#ffffff', [0, 4.45, 0]), part(cyl(.75, .75, 3.6, 12), '#2b2730', [-1.4, .75, 0], [Math.PI / 2, 0, 0]), part(cyl(.38, .38, 3.66, 10), '#d9dce6', [-1.4, .75, 0], [Math.PI / 2, 0, 0]), part(box(2, .2, .2), '#6d727c', [4.8, .8, 0]), part(box(1.3, 2.7, .1), '#e9e0c8', [1.9, 2.25, 1.73]),
      ...[-3, -2, -1, 0, 1].map((x, i) => part(box(1, .14, 2.6), i % 2 ? '#ffffff' : '#ff7a4d', [x, 4, 2.85], [.28, 0, 0])), ...[-3.4, 1.4].map(x => part(cyl(.06, .06, 3.6, 5), '#d9dce6', [x, 1.8, 4])), part(cyl(.42, .42, .12, 10), '#2f7f3f', [1.9, 2.9, 1.82], [Math.PI / 2, 0, 0])]),
    light: merge([part(box(2.4, 1.2, .1), '#bfe9ff', [-2, 3, 1.73]), part(box(1.1, 1.1, .1), '#bfe9ff', [3.2, 3, 1.73])]),
  };
  G.dog = merge([part(box(.62, .75, 1.7), '#1f1f28', [0, 1.05, 0]), part(box(.66, .4, .5), '#ffffff', [0, .95, .7]), part(box(.55, .55, .6), '#1f1f28', [0, 1.65, 1.1]), part(box(.2, .56, .62), '#ffffff', [0, 1.66, 1.12]), part(box(.3, .28, .4), '#ffffff', [0, 1.5, 1.5]), part(ball(.09), '#111111', [0, 1.6, 1.72]), part(box(.14, .2, .9), '#1f1f28', [0, 1.35, -1.15], [.6, 0, 0]), part(ball(.14), '#ffffff', [0, 1.65, -1.5]), ...[-.32, .32].map(x => part(box(.14, .4, .2), '#1f1f28', [x, 1.75, 1])),
    part(ball(.42), '#fff6e0', [0, 2.1, 1.05]), part(cone(.1, .3, 5), '#ff9d2e', [0, 2.1, 1.5], [Math.PI / 2, 0, 0]), ...[-.12, 0, .12].map(z => part(ball(.13), '#e01b2e', [0, 2.52, 1.05 + z])), ...[[-.22, .55], [.22, .55], [-.22, -.6], [.22, -.6]].map(([x, z]) => part(box(.18, .75, .2), '#ffffff', [x, .38, z]))]);
  G.washing = merge([...[-4, 4].map(z => part(cyl(.09, .11, 3.4, 6), '#8a5a2b', [0, 1.7, z])), part(box(.05, .05, 8), '#ffffff', [0, 3.2, 0]), ...['#e01b2e', '#2f7fe0', '#ffd34d', '#22a35a', '#a743d8'].flatMap((c, i) => { const z = -3 + i * 1.5; return [part(box(.1, .5, 1), c, [0, 2.9, z]), part(box(.1, .5, .42), c, [0, 2.5, z - .28]), part(box(.1, .5, .42), c, [0, 2.5, z + .28])]; })]);
  G.fire = {
    solid: merge([part(cyl(1.15, .7, .7, 10), '#3a3d48', [0, .95, 0]), ...[0, 1, 2].map(i => part(cyl(.08, .08, 1, 5), '#2b2730', [Math.cos(i * 2.1) * .7, .4, Math.sin(i * 2.1) * .7])), ...[0, 1, 2].map(i => part(cyl(.16, .16, 1.6, 6), '#6b4226', [0, 1.35, 0], [0, i * 1.05, Math.PI / 2]))]),
    light: merge([[0, 0, 1], [.35, .2, .7], [-.35, .1, .75], [0, -.35, .65]].flatMap(([x, z, q]) => [part(cone(.42 * q, 1.9 * q, 6), '#ff7a1a', [x, 1.4 + .9 * q, z]), part(cone(.24 * q, 1.2 * q, 6), '#ffe27a', [x, 1.4 + .62 * q, z + .12])])),
  };
  G.apple = merge([part(cyl(.4, .6, 3, 7), '#7a4a26', [0, 1.5, 0]), ...[[0, 4.6, 0, 2.3], [1.5, 4, .4, 1.6], [-1.5, 4.1, -.3, 1.7], [0, 5.9, .2, 1.5]].map(([x, y, z, q]) => part(ball(q, 8, 6), '#4ea83a', [x, y, z])), ...[[1.2, 4.6, 1.6], [-1, 4.4, 1.5], [.1, 5.6, 1.7], [-1.9, 5, 1], [2.2, 4.1, 1.4]].map(p => part(ball(.24), '#e01b2e', p))]);
  G.parasol = merge([part(cyl(.08, .08, 4, 6), '#ffffff', [0, 2, 0]), ...Array.from({ length: 8 }, (_, i) => { const w = i / 8 * Math.PI * 2; return part(box(1.5, .1, 2), i % 2 ? '#ffffff' : '#ff8a2a', [Math.sin(w) * .95, 3.75, Math.cos(w) * .95], [.35, w, 0]); }), part(box(3, .08, 2), '#e01b2e', [1.6, .3, .6]), part(box(1, .1, 2.02), '#ffffff', [1.6, .31, .6])]);
  G.pool = merge([part(new T.TorusGeometry(2.4, .45, 7, 18), '#ff8ac0', [0, .5, 0], [Math.PI / 2, 0, 0]), part(cyl(2.4, 2.4, .3, 18), '#7fe0f5', [0, .5, 0]), part(ball(.4), '#ffd34d', [.5, .85, .3]), part(ball(.26), '#ffd34d', [.5, 1.3, .5])]);
  G.beachball = merge(Array.from({ length: 6 }, (_, i) => part(new T.SphereGeometry(1.35, 3, 8, i / 6 * Math.PI * 2, Math.PI / 3), ['#e01b2e', '#ffffff', '#ffd34d', '#ffffff', '#2f7fe0', '#ffffff'][i], [0, 0, 0], [0, 0, Math.PI / 2])));
  // Raclettehütte: Käserad, Raclette-Ofen, Fotoleine, Kachelofen
  G.cheese = merge([part(cyl(1.6, 1.6, 1.1, 16), '#e8a93a', [0, 0, 0], [0, 0, Math.PI / 2]), part(cyl(1.42, 1.42, 1.14, 16), '#ffe07a', [0, 0, 0], [0, 0, Math.PI / 2]), ...[[.7, .3], [-.5, .7], [-.2, -.8], [.6, -.6], [-.9, -.1]].flatMap(([y, z]) => [-.56, .56].map(x => part(ball(.26, 7, 5), '#d99a2a', [x, y, z], [0, 0, 0], [.3, 1, 1])))]);
  G.grill = {
    solid: merge([part(box(6, .4, 3), '#6b4226', [0, 1.9, 0]), ...[-2.6, 2.6].flatMap(x => [-1.1, 1.1].map(z => part(box(.3, 1.9, .3), '#5a3318', [x, .95, z]))), part(box(4.4, .4, 1.8), '#2b2730', [0, 2.5, 0]), part(box(4.6, .3, 2), '#c8102e', [0, 3.5, 0]), ...[-2, 2].map(x => part(box(.2, 1.2, .2), '#2b2730', [x, 3, 0])), ...[-1.4, 0, 1.4].map(x => part(box(1, .2, 1.1), '#ffd75a', [x, 2.75, .5])), ...[-1.4, 0, 1.4].map(x => part(box(.18, .16, 1), '#8a5a2b', [x, 2.7, 1.5]))]),
    light: merge([part(box(4.2, .12, 1.6), '#ff7a1a', [0, 3.32, 0])]),
  };
  G.photos = merge([part(box(.05, .05, 1), '#e9dcc0', [0, 0, 0], [0, 0, 0], [1, 1, 22]), ...Array.from({ length: 9 }, (_, i) => i - 4).flatMap(i => [part(box(.08, 1.5, 1.3), '#ffffff', [0, -.8, i * 2.3], [i % 2 * .12, 0, 0]), part(box(.12, .95, 1.05), ['#ff9a6a', '#4a7fd0', '#ffd34d', '#7fc4e8'][(i + 8) % 4], [0, -.66, i * 2.3], [i % 2 * .12, 0, 0])])]);
  G.stove = {
    solid: merge([part(box(4.4, 7, 3.4), '#1f7a63', [0, 3.5, 0]), ...[1.1, 2.4, 3.7, 5, 6.3].flatMap(y => [-1.6, -.55, .55, 1.6].map(x => (y < 2.6 && Math.abs(x) < 1 ? null : part(box(.85, 1.05, .16), '#3fa88a', [x, y, 1.72])))).filter(Boolean), part(box(4.8, .4, 3.8), '#17604e', [0, 7.1, 0]), part(cyl(.5, .5, 4, 8), '#3a3d48', [0, 9, 0]), part(box(5.4, .5, 1.6), '#6b4226', [0, .9, 2.4])]),
    light: merge([part(box(1.8, 1.7, .2), '#ff8a2a', [0, 2, 1.74])]),
  };
  // Leuchtturmnacht: Strandkorb, Fischerboot, Möwe, Lichtkegel
  G.korb = (a, b) => merge([part(box(3.2, 1.2, 2), '#c9a35c', [0, .7, 0]), ...[-1.2, -.6, 0, .6, 1.2].flatMap((x, i) => [part(box(.6, 2.6, .3), i % 2 ? b : a, [x, 2.4, -.75], [-.15, 0, 0]), part(box(.6, .24, 1.9), i % 2 ? b : a, [x, 3.8, .1], [.2, 0, 0])]), ...[-1.55, 1.55].map(x => part(box(.2, 2.6, 1.8), '#c9a35c', [x, 2.3, -.1])), part(box(2.9, .5, 1.5), '#ffffff', [0, 1.5, .25])]);
  G.boat = merge([part(box(2.8, 1.3, 8), '#2f6eb0', [0, .9, 0]), part(cone(2, 3, 4), '#2f6eb0', [0, .9, 5.3], [Math.PI / 2, Math.PI / 4, 0], [1, 1, .46]), part(box(2.9, .3, 8.1), '#ffffff', [0, 1.5, 0]), part(box(2, 2, 2.2), '#f4f6fb', [0, 2.6, -1.8]), part(box(2.3, .24, 2.6), '#e01b2e', [0, 3.7, -1.8]), part(cyl(.09, .12, 6, 6), '#8a5a2b', [0, 4.4, 1.4]), part(box(.08, 2.6, 2.4), '#ff9d5a', [0, 4.4, .1], [.3, 0, 0])]);
  G.gull = merge([part(ball(.55, 8, 6), '#ffffff', [0, 1.7, 0], [0, 0, 0], [.8, .8, 1.5]), part(ball(.34), '#ffffff', [0, 2.1, .85]), part(cone(.12, .5, 5), '#ff9d2e', [0, 2.05, 1.35], [Math.PI / 2, 0, 0]), ...[-1, 1].flatMap(q => [part(box(1.5, .1, .8), '#c3cad9', [q * 1.05, 2, 0], [0, 0, q * .35]), part(box(1, .1, .6), '#6d7488', [q * 2.1, 2.2, -.05], [0, 0, -q * .15])]), part(ball(.07), '#111111', [-.2, 2.2, 1.05]), part(ball(.07), '#111111', [.2, 2.2, 1.05]), part(cone(.26, .5, 7), '#e01b2e', [0, 2.6, .8])]);
  // Raureif-Alpe: Kuh, Tafelberg, Sonne
  G.cow = merge([part(box(1.5, 1.5, 2.9), '#a87850', [0, 1.9, 0]), part(box(1.54, .8, 1), '#fff6ee', [0, 1.9, .3]), part(box(.9, .9, 1.1), '#a87850', [0, 2.6, 1.9]), part(box(.8, .5, .4), '#f3d6c0', [0, 2.35, 2.5]), ...[-1, 1].flatMap(q => [part(cone(.12, .6, 5), '#fff6e0', [q * .42, 3.25, 1.8], [0, 0, -q * .5]), part(box(.5, .16, .3), '#7a5232', [q * .7, 2.85, 1.7]), part(ball(.08), '#111111', [q * .46, 2.75, 2.25])]), part(cyl(.3, .4, .55, 8), '#f2b632', [0, 1.55, 1.95]), part(box(1.1, .16, 1.1), '#c8102e', [0, 2.1, 1.6]), part(box(.12, 1.4, .12), '#7a5232', [0, 1.9, -1.5]), part(ball(.2), '#fff6ee', [0, 1.2, -1.5]), ...[[-.5, 1], [.5, 1], [-.5, -1], [.5, -1]].map(([x, z]) => part(box(.36, 1.3, .36), '#8a6040', [x, .65, z]))]);
  G.mesa = merge([part(box(110, 20, 46), '#a58fb4', [0, 4, 0]), part(box(88, 26, 34), '#c79fae', [0, 18, 0], [0, 0, .05]), part(box(86, 5, 33), '#ffe9e4', [0, 32.4, 0], [0, 0, .05]), ...[-34, -20, -6, 8, 22, 36].map((x, i) => part(box(3, 16 + i % 3 * 4, 1.2), '#e9c8cf', [x, 21, 17.2]))]);
  // Fähre: Brücke quer über die Fahrbahn, Sprungrampe, Boje
  G.bridge = {
    solid: merge([...[-12.6, 12.6].flatMap(x => [part(box(4, 11, 9), '#f4f6fb', [x, 5, 0]), part(box(4.1, 1, 9.1), '#2f6eb0', [x, 2.6, 0])]), part(box(29.2, 3.6, 9), '#ffffff', [0, 12, 0]), part(box(30, .4, 10), '#c79a4b', [0, 14, 0]), part(box(14, 3, 6), '#f4f6fb', [0, 15.6, 0]), part(cyl(1.5, 1.7, 5, 12), '#f2b632', [8.5, 17, 0]), part(cyl(1.52, 1.52, 1.1, 12), '#23232c', [8.5, 19, 0]), part(cyl(.14, .18, 9, 6), '#d9dce6', [-6, 20, 0]), ...[-10, -5, 0, 5, 10].map(x => part(new T.TorusGeometry(.75, .24, 6, 12), '#ff7a3a', [x, 10.9, -4.7]))]),
    light: merge([...[-12, -9, -6, -3, 0, 3, 6, 9, 12].map(x => part(box(1.9, 1.3, .1), '#ffd36b', [x, 12.4, -4.55])), ...[-5, -2.5, 0, 2.5, 5].map(x => part(box(1.7, 1.3, .1), '#ffe9a8', [x, 15.8, -3.05]))]),
  };
  G.ramp = merge([part(box(5.4, .24, 5), '#e8b13a', [0, .72, 0], [-.27, 0, 0]), ...[-1.6, 0, 1.6].map(z => part(box(5.42, .06, .7), '#23232c', [0, .86 + z * .277, z], [-.27, 0, 0])), ...[-2.6, 2.6].map(x => part(box(.2, 1.1, 1.6), '#8a93a3', [x, .55, 1.5]))]);
  G.buoy = merge([part(cyl(1.15, 1.3, .9, 10), '#e01b2e', [0, .5, 0]), part(cone(1, 2.4, 10), '#e01b2e', [0, 2.1, 0]), part(cyl(.68, .82, .5, 10), '#ffffff', [0, 1.7, 0]), part(ball(.24), '#ffe27a', [0, 3.4, 0])]);
  // Strandbad: blau-weiße Kabinen, Feuerreifen, Badehaus-Giebel
  G.cabins = {
    solid: merge([part(box(15, 4.4, 4), '#f4f6fb', [0, 2.4, 0]), ...Array.from({ length: 5 }, (_, i) => -6 + i * 3).flatMap(x => [part(box(2, 3.4, .14), '#2f6eb0', [x, 1.9, 2.03]), ...[-.66, 0, .66].map(q => part(box(.3, 3.2, .16), '#ffffff', [x + q, 1.9, 2.05])), part(cyl(.3, .3, .1, 10), '#ffffff', [x, 4.05, 2.06], [Math.PI / 2, 0, 0])]), ...[1, -1].map(q => part(box(15.8, .4, 3.4), '#8a4a30', [0, 5.4, q * 1.4], [q * .42, 0, 0])), part(box(15.8, .3, 3.2), '#f4f8ff', [0, 5.75, -1.35], [-.42, 0, 0]), part(box(2, 2, 2), '#f4f6fb', [0, 7, 0]), part(cone(1.8, 1.6, 4), '#8a4a30', [0, 8.7, 0], [0, Math.PI / 4, 0])]),
    light: merge(Array.from({ length: 11 }, (_, i) => part(ball(.17), ['#ff4d5e', '#ffd34d', '#57e389', '#58b7ff'][i % 4], [-7 + i * 1.4, 4.75, 2.9]))),
  };
  G.hoop = merge(Array.from({ length: 18 }, (_, i) => { const w = i / 18 * Math.PI * 2; return [part(cone(.42, 1.5, 5), '#ff7a1a', [Math.cos(w) * 3.3, 3.1 + Math.sin(w) * 3.3, 0], [0, 0, w - Math.PI / 2]), part(ball(.36), '#ffe27a', [Math.cos(w) * 3, 3.1 + Math.sin(w) * 3, 0])]; }).flat());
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
  // Weicher Lichtfleck und Dampfsäule, die sich Landschaft und Dinge auf der Strecke teilen
  G.spark = canvasTexture(T, 64, 64, g => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  });
  G.column = new T.CylinderGeometry(1.5, .5, 1, 9, 1, true); G.column.translate(0, .5, 0);
  G.steamMat = new T.MeshBasicMaterial({ color: '#dff6ff', transparent: true, opacity: .55, depthWrite: false, side: T.DoubleSide });
  return G;
}

export function canvasTexture(T, w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

// ───────────────────────── Nordpol-Dorf ─────────────────────────
// Legt alles in eine Gruppe, damit die Landschaft für die nächste Strecke wieder verschwinden kann
export function buildWorldScene(T, stage, track, kit, G) {
  const scene = new T.Group(), { zones: ZONES, tunnel: TUNNEL, rainbow: RAINBOW } = track, { spark, column, steamMat } = G;
  const inside = (list, s) => list.some(n => track.zone(n, s, 1) > 0);
  stage.add(scene);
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
  stage.fog = new T.Fog('#a3a6da', 70, 330);
  const hemi = new T.HemisphereLight('#dfe6ff', '#a79fce', 2.6);
  scene.add(hemi);
  const sun = new T.DirectionalLight('#ffd9b8', 1.9);
  sun.position.set(-60, 70, 40);
  scene.add(sun);

  // Schneelandschaft mit sanften Hügeln abseits der Strecke
  const ground = new T.PlaneGeometry(1200, 1200, 120, 120).toNonIndexed();
  ground.rotateX(-Math.PI / 2);
  const gp = ground.attributes.position;
  const lake = s => Math.max(...WATER.map(n => track.zone(n, s, 10)));
  const hill = (x, z) => {
    const near = track.nearest(x, z), flat = 24 + 14 * track.zone('metro', near.s, 10) + 30 * track.zone('see', near.s, 10) + 60 * lake(near.s), away = clamp((near.dist - flat) / 40, 0, 1);
    return track.height(near.s) * (1 - away) - .4 - 1.1 * lake(near.s) + away * (4 + 3.5 * Math.sin(x * .045) + 3.5 * Math.cos(z * .05 + x * .02));
  };
  const cache = new Map();
  for (let i = 0; i < gp.count; i++) {
    const key = gp.getX(i) + ',' + gp.getZ(i);
    if (!cache.has(key)) cache.set(key, hill(gp.getX(i), gp.getZ(i)));
    gp.setY(i, cache.get(key));
  }
  ground.computeVertexNormals();
  // Schnee, in manchen Abschnitten Eis, Wasser, Wiese oder Zuckerguss: Breite und Farben
  const SOIL = { see: [52, ['#a9d9f0']], irland: [88, ['#4f9a4a', '#5aa653', '#468c45']], hafen: [88, ['#234a86', '#27508f', '#20447c']], baeckerei: [58, ['#f8dfc8', '#f5d5bb', '#ffe6ef']], saentis: [70, ['#f7dde8', '#f1d2e2']], markt: [30, ['#c9d2e6', '#bfc9e0']], gasse: [30, ['#b9c3dd', '#aeb9d6']],
    farm: [88, ['#2f9fb8', '#35a9c0', '#2a94ae']], camping: [84, ['#6cbf45', '#76c94e', '#62b23e']], raclette: [40, ['#cfd9f2', '#c3cfec']], turm: [88, ['#152a5c', '#182f64', '#132653']],
    alpe: [70, ['#fbe6d2', '#f7dcc9', '#ffeede']], faehre: [88, ['#4c6f8c', '#527694', '#476985']], bad: [88, ['#16305c', '#1a3666', '#142b54']] };
  {
    const tones = new Float32Array(gp.count * 3), c = new T.Color(), tint = seeded(19);
    for (let i = 0; i < gp.count; i += 3) {
      const q = track.nearest((gp.getX(i) + gp.getX(i + 1) + gp.getX(i + 2)) / 3, (gp.getZ(i) + gp.getZ(i + 1) + gp.getZ(i + 2)) / 3);
      const soil = track.course.find(n => SOIL[n] && q.dist < SOIL[n][0] && track.zone(n, q.s, 10) > .6), list = soil ? SOIL[soil][1] : ['#eaf1ff'];
      c.set(list[Math.floor(tint() * list.length)]);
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
  ribbon(-HALF, HALF, .02, .02, themed(two('#8199cf', '#7b92c8'), { see: two('#bfe8f8', '#b3e0f4'), klamm: two('#93612f', '#835427', 2), metro: two('#565666', '#505060'), island: two('#4d4a63', '#474459'), irland: two('#94805a', '#8b7752'), hafen: two('#a07a4e', '#946f45', 2), baeckerei: two('#b9773a', '#ae6d33'), saentis: two('#d9c2da', '#cfb6d2'), markt: two('#8d8797', '#837d8e', 2), gasse: two('#6f7391', '#666a88', 2),
    farm: i => ['#ff9fc6', '#ffc48a', '#fff0a0', '#a8e6b0', '#9fd4ff', '#c9b0ff'][Math.floor(i / 2) % 6], camping: two('#d9bf8c', '#d1b57f'), raclette: two('#f2c84b', '#ecbf3e'), turm: two('#6d7488', '#646b80', 4), alpe: two('#e6cfc4', '#dec5ba'), faehre: two('#4f7468', '#4a6d62', 10), bad: two('#8a6844', '#80603d', 2) }));
  ribbon(-.14, .14, .04, .04, themed(two('#dce8ff', '#7f96cb', 6), { see: two('#e8f9ff', '#b9e4f6', 6), klamm: two('#93612f', '#835427', 2), metro: two('#ffd34d', '#54545f', 6), island: two('#ff9a4a', '#4a475e', 6), irland: two('#a8946c', '#8f7b55', 6), hafen: two('#a07a4e', '#946f45', 2), baeckerei: two('#ffffff', '#ffe6ef', 4), saentis: two('#ffeef2', '#d3bad6', 6), markt: two('#a59fb0', '#837d8e', 2), gasse: two('#ffe27a', '#6a6e8c', 6),
    farm: two('#ffffff', '#ffe6f2', 4), camping: two('#ece0bd', '#d5ba84', 6), raclette: two('#fff0b0', '#eec344', 6), turm: two('#c9d0e4', '#686f84', 6), alpe: two('#fff6ee', '#e2cabf', 6), faehre: () => '#f4f6fb', bad: two('#8a6844', '#80603d', 2) }));
  for (const side of [-1, 1]) {
    ribbon(side * HALF, side * (HALF + .8), .08, .1, two('#e01b2e', '#ffffff', 4));
    ribbon(side * (HALF + .8), side * (HALF + 3.4), .06, .75, themed(() => '#f4f8ff', { see: () => '#eef9ff', klamm: () => '#dcecff', metro: () => '#6c6c7c', island: two('#4b475b', '#3a3747', 5), irland: two('#5aa653', '#4f9a4a'), hafen: two('#8c93a3', '#7f8696', 3), baeckerei: two('#ff9fc6', '#ffd9e8', 6), saentis: () => '#ffe3ec', markt: two('#b3adc0', '#a59fb4', 4), gasse: two('#9aa0bd', '#8d93b2', 4),
    farm: two('#ffffff', '#ff9fc6', 4), camping: two('#6cbf45', '#62b23e'), raclette: two('#fbe9b0', '#f4f8ff', 6), turm: two('#8c93a3', '#7f8696', 3), alpe: () => '#fff2e6', faehre: two('#f4f6fb', '#dfe5ee', 4), bad: two('#9a7850', '#8f6e48', 2) }));
    ribbon(side * (HALF + 3.4), side * (HALF + 5.6), .75, -1.6, themed(() => '#dfe8fb', { see: () => '#d3ecf9', klamm: () => '#6f86ba', metro: () => '#4a4a58', island: () => '#34313f', irland: () => '#3f7f3c', hafen: () => '#5d6474', baeckerei: () => '#c98a4d', saentis: () => '#dcbfd6', markt: () => '#8d8797', gasse: () => '#7d83a0', farm: () => '#8b6840', camping: () => '#58a338', raclette: () => '#dfe8fb', turm: () => '#5d6474', alpe: () => '#f0d9c8', faehre: () => '#c8102e', bad: () => '#5a4128' }));
  }

  // Bäume, Häuser und Figuren – immer mit Abstand zur Strecke
  const used = [];
  // So weit halten Dorf und Wald Abstand von den Abschnitten
  const wild = (x, z) => { const q = track.nearest(x, z); return !track.course.some(n => q.dist < SECTIONS[n].keep && track.zone(n, q.s, 1) > 0); };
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
  const tall = i => (i % spans % 3 === 1 ? 1.5 : 1), bare = i => inside(['klamm', 'metro', 'irland', 'gasse', 'saentis', 'hafen', 'farm', 'turm', 'faehre', 'raclette'], i * gap);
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
  // Ein großes Bauwerk abseits: die erste Stelle, an der es weder die Strecke noch ein anderes Bauwerk berührt
  const sites = [[0, 0, 24]];
  const landmark = (s, d, size) => {
    let best = null, most = -Infinity;
    for (const far of [d, d + 18, d + 40, d - 14]) for (const side of [-1, 1]) {
      const p = track.at(s, side * far), room = Math.min(track.nearest(p.x, p.z).dist - size, ...sites.map(([x, z, r]) => Math.hypot(p.x - x, p.z - z) - r - size));
      if (room > most) { most = room; best = p; }
      if (room >= 0) { sites.push([p.x, p.z, size]); return p; }
    }
    sites.push([best.x, best.z, size]);
    return best;
  };
  const facing = (p, s) => { const q = track.at(s); return Math.atan2(q.x - p.x, q.z - p.z); };
  const board = (w, h, draw) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, map: canvasTexture(T, 512, Math.round(512 * h / w), draw) }));
  const upright = (m, s, d, y) => { const q = track.at(s, d); m.position.set(q.x, q.y + y, q.z); m.rotation.y = q.h + Math.PI; scene.add(m); };

  // In engen Kurven nicht über den Mittelpunkt hinaus bauen
  const bend = (s, d) => { const k = track.at(s).k; return d * k > 0 ? Math.sign(d) * Math.min(Math.abs(d), .8 / Math.abs(k)) : d; };
  // ── Laternenklamm (Türchen 13): Felswände, gefrorene Wasserfälle, Laternen, Felstor ──
  const lamps = [], glowAt = [];
  if (ZONES.klamm) {
    const Z = ZONES.klamm, len = Z.to - Z.from, cols = Math.round(len / 5), noise = seeded(13);
    // Querschnitt der Wand: Abstand von der Fahrbahn, Höhe, Farbe
    const profile = [[4.4, -1, '#4a5f96'], [5.4, 6, '#40548a'], [7, 12, '#4c639c'], [8.2, 19, '#5a72ac'], [11, 21, '#f4f8ff'], [18, 20, '#f4f8ff'], [30, -4, '#5a72ac']];
    const pos = [], colr = [], c = new T.Color();
    for (const side of [-1, 1]) {
      const grid = [];
      for (let i = 0; i <= cols; i++) {
        const s = Z.from + len * i / cols, rise = smooth(i / 4) * smooth((cols - i) / 4);
        grid.push(profile.map(([d, y], j) => { const wob = j && j < 6 ? (noise() - .5) * 2.4 : 0, q = track.at(s, bend(s, side * (HALF + d + Math.max(-.6, wob)))); return [q.x, q.y + (y > 0 ? y * rise + wob * rise : y), q.z]; }));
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
  // ── Vulkaninsel (Türchen 7): Vulkan, Geysire, Thermalbad, Torfhäuser, Papageitaucher-Band ──
  const I = ZONES.island, geysers = [], smoke = [];
  if (I) {
    const smokeMat = new T.MeshLambertMaterial({ color: '#8a86a0', transparent: true, opacity: .55, flatShading: true, depthWrite: false });
    const v = landmark(I.from + 168, 128, 72), base = hill(v.x, v.z), noise = seeded(7);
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
    for (const [s, side] of [[18, 1], [78, -1], [128, 1], [160, -1]]) {
      const q = track.at(I.from + s, side * (HALF + 8)), m = new T.Mesh(column, steamMat);
      m.position.set(q.x, q.y - .3, q.z); scene.add(m); geysers.push({ m, phase: s, high: 13 });
    }
  }
  // ── Eislaufsee (Türchen 10): Schloss auf dem Felsen, Punschhütte, Wichtel auf Kufen ──
  const skaters = [];
  if (ZONES.see) {
    const Z = ZONES.see, c = landmark(Z.from + 215, 88, 42), castle = [place(c.x, hill(c.x, c.z) - 4, c.z, facing(c, Z.from + 60), 1.25)];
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
  if (ZONES.metro) {
    const { from, to } = TUNNEL, rings = Math.round((to - from) / 5), cols = 16, w = (to - from) / rings;
    const lines = [{ tones: ['#3fae6a', '#d9b64a'], sign: '#1f9d55', id: 'A', name: 'Staroměstská' }, { tones: ['#f2c230', '#e58a2b'], sign: '#d9a400', id: 'B', name: 'Náměstí Republiky' }, { tones: ['#d8394a', '#b9c0d0'], sign: '#d3182c', id: 'C', name: 'Vyšehrad' }];
    const tile = { pos: [], col: [], uv: [] }, mound = { pos: [], col: [] }, c = new T.Color(), noise = seeded(23);
    // Innen eine halbe Ellipse, außen ein verschneiter Hügel darüber
    const inner = (s, k) => { const a = Math.PI * k / cols, q = track.at(s, Math.cos(a) * 20); return [q.x, q.y - .3 + Math.sin(a) * 10.3, q.z]; };
    const outer = (s, k) => { const a = Math.PI * k / cols, q = track.at(s, bend(s, Math.cos(a) * 44)); return [q.x, q.y - 1 + Math.sin(a) ** .8 * 14, q.z]; };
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
  if (ZONES.irland) {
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
    const l = landmark(Z.from + 110, 74, 34), tower = [place(l.x, hill(l.x, l.z) - 3, l.z)];
    instances(G.lighthouse.solid, kit.mat, tower); instances(G.lighthouse.light, kit.glow, tower);
    glowAt.push([l.x, hill(l.x, l.z) + 25.4, l.z]);
  }
  // Setzt Dinge an den Streckenrand: Meter im Abschnitt, Seite, Abstand; Vorderseite zur Fahrbahn
  const fringe = (Z, list, { size = 1, turn = 0, dy = -.4 } = {}) => list.map(([s, side, d, scale = 1]) => { const q = track.at(Z.from + s, side * (HALF + d)); return place(q.x, q.y + dy, q.z, q.h + side * Math.PI / 2 + turn, size * scale); });
  const both = (model, list) => { instances(model.solid, kit.mat, list); instances(model.light, kit.glow, list); };
  const moving = [], posts = [], summer = []; // summer: Sonnen, die nur in ihrem Abschnitt scheinen
  // Häuserzeile links und rechts
  const street = (Z, d, first) => {
    const rows = G.town.map(() => []);
    for (let s = 6, i = first; s < Z.to - Z.from - 4; s += 8.2, i++) for (const side of [-1, 1]) rows[(i * 2 + (side > 0 ? 3 : 0)) % 5].push(...fringe(Z, [[s, side, d]], { size: 1.08 }));
    rows.forEach((list, i) => both(G.town[i], list));
  };

  // ── Sternengasse in St. Gallen (Türchen 3): bunte Häuser, Kathedrale, leuchtende Sterne über der Gasse ──
  if (ZONES.gasse) {
    const Z = ZONES.gasse, stars = [], noise = seeded(3);
    street(Z, 11, 0);
    const c = landmark(Z.to + 26, 46, 17);
    both(G.cathedral, [place(c.x, hill(c.x, c.z) - .5, c.z, facing(c, Z.to - 60), 1.5)]);
    const line = [];
    for (let s = 10; s < Z.to - Z.from - 6; s += 13) {
      const span = [-11, -7.4, -3.7, 0, 3.7, 7.4, 11].map((d, i) => { const q = track.at(Z.from + s, d); return [q.x, q.y + 10.4 - 1.5 * (1 - (d / 11) ** 2), q.z, q.h, i]; });
      span.forEach((p, i) => { if (i) line.push(...span[i - 1].slice(0, 3), ...p.slice(0, 3)); if (i > 0 && i < 6) { stars.push(place(p[0], p[1] - .9, p[2], p[3], 0.62 + noise() * .3)); glowAt.push([p[0], p[1] - .9, p[2]]); } });
    }
    instances(G.star, new T.MeshBasicMaterial({ color: '#ffe48a' }), stars);
    const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(line, 3));
    scene.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: '#1d2a4d' })));
    both(G.stall('#c8102e'), fringe(Z, [[40, -1, 5.6], [126, 1, 5.6]])); both(G.stall('#1f7a4d'), fringe(Z, [[84, 1, 5.6], [168, -1, 5.6]]));
    instances(G.folk('#2f7fe0', '#e01b2e'), kit.mat, fringe(Z, [[60, -1, 5], [62.5, -1, 5.4], [65, -1, 5], [108, 1, 5]], { size: 1.15 }));
    instances(G.tree, kit.mat, fringe(Z, [[22, 1, 5.4, .8], [104, -1, 5.4, .8], [150, 1, 5.4, .8]]));
  }

  // ── Hafen Lindau (Türchen 8): Holzsteg über den See, Löwe und Leuchtturm an der Einfahrt, Schiff ──
  if (ZONES.hafen) {
    const Z = ZONES.hafen, q0 = track.at(Z.from + 46);
    for (const [model, d] of [['lion', -HALF - 7.5], ['beacon', HALF + 8]]) { const q = track.at(Z.from + 46, d), at = [place(q.x, q.y - 1.2, q.z, q0.h + Math.PI, 1.15)]; if (model === 'lion') instances(G.lion, kit.mat, at); else { both(G.beacon, at); glowAt.push([q.x, q.y + 22.8, q.z]); } }
    const ship = new T.Group(), berth = track.at(Z.from + 128, -46);
    ship.add(new T.Mesh(G.ship.solid, kit.mat), new T.Mesh(G.ship.light, kit.glow)); ship.scale.setScalar(1.25); ship.rotation.y = berth.h + .5; scene.add(ship);
    moving.push(t => { ship.position.set(berth.x, berth.y - 1.3 + Math.sin(t * .9) * .25, berth.z); ship.rotation.z = Math.sin(t * .7) * .03; });
    const huts = fringe(Z, [[88, 1, 12], [150, 1, 12], [182, -1, 12]], { size: 1.1, dy: .3 }); both(G.hut, huts);
    // Bohlenplätze unter den Buden und Dalben im Wasser
    for (const [s, side] of [[88, 1], [150, 1], [182, -1]]) strip('matt', Z.from + s - 7, Z.from + s + 7, side * (HALF + 3.4), side * (HALF + 17), .5, .5, i => (i % 2 ? '#8b6840' : '#7f5e39'));
    for (let s = 8; s < Z.to - Z.from; s += 14) for (const side of [-1, 1]) { const q = track.at(Z.from + s, side * (HALF + 2.2)); lamps.push(place(q.x, q.y + .2, q.z, q.h + (side > 0 ? 0 : Math.PI))); const l = track.at(Z.from + s, side * (HALF + 1.5)); glowAt.push([l.x, l.y + 2.55, l.z]); }
    instances(G.puffin, kit.mat, fringe(Z, [[70, -1, 3], [118, 1, 3], [121, 1, 3]], { size: .8, dy: .7 })); // die Papageitaucher machen Urlaub am Bodensee
  }

  // ── Klosterbäckerei (Türchen 14): Lebkuchenstraße, Riesengebäck und ein Backofen als Tor ──
  if (ZONES.baeckerei) {
    const Z = ZONES.baeckerei, noise = seeded(14), goods = { donut: [], lolli: [], biscuit: [], sack: [], cane: [] }, names = Object.keys(goods);
    for (const s of [26, 172]) { const q = track.at(Z.from + s); both(G.oven, [place(q.x, q.y - .4, q.z, q.h)]); glowAt.push([q.x, q.y + 9, q.z]); }
    for (let s = 6, i = 0; s < Z.to - Z.from - 4; s += 9.5, i++) for (const side of [-1, 1]) { if ([26, 172].some(o => Math.abs(o - s) < 7)) continue; const name = names[(i * 2 + (side > 0 ? 1 : 0)) % 5]; goods[name].push(...fringe(Z, [[s, side, 7.5 + noise() * 3, 1 + noise() * .35]], { turn: side * -.5 })); }
    for (const n of names) instances(G[n], kit.mat, goods[n]);
    G.houses.forEach((h, i) => both(h, fringe(Z, [[44 + i * 48, i % 2 ? 1 : -1, 24, 1.9], [60 + i * 40, i % 2 ? -1 : 1, 25, 1.7]])));
    instances(G.folk('#ffffff', '#ffffff'), kit.mat, fringe(Z, [[52, 1, 5], [96, -1, 5], [140, 1, 5]], { size: 1.3 }));
  }

  // ── Säntis (Türchen 18): Passstraße im Morgenrot, Hütte, Seilbahn ──
  if (ZONES.saentis) {
    const Z = ZONES.saentis, c = landmark(Z.from + 190, 118, 66), rocks = [], fence = [], noise = seeded(18);
    instances(G.peak, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false }), [place(c.x, hill(c.x, c.z) - 6, c.z, noise() * 6)]);
    both(G.chalet, fringe(Z, [[70, -1, 13, 1.15], [128, 1, 14, 1.25], [196, -1, 13, 1.1]]));
    for (let s = 3; s < Z.to - Z.from - 2; s += 3.7) for (const side of [-1, 1]) { const q = track.at(Z.from + s, side * (HALF + 3)); fence.push(place(q.x, q.y + .4, q.z, q.h, 1.05)); }
    instances(G.fence, kit.mat, fence);
    for (let i = 0; i < 26; i++) { const q = track.at(Z.from + noise() * (Z.to - Z.from), (noise() < .5 ? -1 : 1) * (HALF + 9 + noise() * 22)); rocks.push(place(q.x, hill(q.x, q.z) - .6, q.z, noise() * 6, .8 + noise() * 1.4)); }
    instances(G.basalt, kit.mat, rocks);
    // Zwei Gondeln pendeln quer über die Straße
    const A = track.at(Z.from + 96, -34), B = track.at(Z.from + 96, 34), up = 19, cable = new T.BufferGeometry();
    cable.setAttribute('position', new T.Float32BufferAttribute([A.x, A.y + up, A.z, B.x, B.y + up, B.z], 3));
    scene.add(new T.LineSegments(cable, new T.LineBasicMaterial({ color: '#2b2730' })));
    for (const p of [0, .5]) { const m = new T.Mesh(G.gondola, kit.mat); m.rotation.y = A.h + Math.PI / 2; scene.add(m); moving.push(t => { const f = .5 - .5 * Math.cos((t * .05 + p) * Math.PI * 2); m.position.set(lerp(A.x, B.x, f), lerp(A.y, B.y, f) + up - 3.5, lerp(A.z, B.z, f)); }); }
    for (const q of [A, B]) { const m = new T.Mesh(G.pole, kit.mat); m.position.set(q.x, q.y - 1, q.z); m.scale.set(4, 4.1, 4); scene.add(m); }
  }

  // ── Christkindlesmarkt Ravensburg (Türchen 20): Buden, Blaserturm, Karussell ──
  if (ZONES.markt) {
    const Z = ZONES.markt, colors = ['#c8102e', '#1f7a4d', '#d9a400'], stalls = colors.map(() => []);
    for (let s = 8, i = 0; s < Z.to - Z.from - 6; s += 10.5, i++) for (const side of [-1, 1]) { if (side > 0 && Math.abs(s - 98) < 14) continue; stalls[(i + (side > 0 ? 1 : 0)) % 3].push(...fringe(Z, [[s, side, 6.4]], { size: 1.1 })); }
    colors.forEach((c, i) => both(G.stall(c), stalls[i]));
    street(Z, 17.5, 1);
    const c = landmark(Z.to + 22, 40, 10); both(G.tower, [place(c.x, hill(c.x, c.z) - .5, c.z, facing(c, Z.to - 50), 1.7)]);
    const q = track.at(Z.from + 98, HALF + 9), ride = new T.Mesh(G.carousel.turn, kit.mat);
    ride.position.set(q.x, q.y - .4, q.z); scene.add(ride); moving.push(t => { ride.rotation.y = t * .6; });
    glowAt.push([q.x, q.y + 4.6, q.z]);
    instances(G.tree, kit.mat, fringe(Z, [[52, -1, 5, .8], [146, 1, 5, .8]]));
    instances(G.folk('#a3201f', '#f2b632'), kit.mat, fringe(Z, [[20, 1, 4.4], [66, -1, 4.4], [84, 1, 4.6], [112, 1, 4.6], [160, -1, 4.4]], { size: 1.15 }));
  }
  // Bohlenplatz neben der Straße, damit Buden und Häuser nicht im Wasser stehen
  const deck = (Z, s, side, half, depth, colors = ['#8b6840', '#7f5e39']) => { strip('matt', Z.from + s - half, Z.from + s + half, side * (HALF + 3.4), side * (HALF + depth), .5, .5, i => colors[i % 2]); strip('matt', Z.from + s - half, Z.from + s + half, side * (HALF + depth), side * (HALF + depth), .5, -1.6, () => '#4a3520'); };
  const lampRow = (Z, gap) => { for (let s = 8; s < Z.to - Z.from; s += gap) for (const side of [-1, 1]) { const q = track.at(Z.from + s, side * (HALF + 2.2)), l = track.at(Z.from + s, side * (HALF + 1.5)); lamps.push(place(q.x, q.y + .2, q.z, q.h + (side > 0 ? 0 : Math.PI))); glowAt.push([l.x, l.y + 2.55, l.z]); } };
  const float = (geo, Z, s, d, size, turn, light) => { const q = track.at(Z.from + s, d), m = new T.Group(); m.add(new T.Mesh(geo, kit.mat)); if (light) m.add(new T.Mesh(light, kit.glow)); m.scale.setScalar(size); m.rotation.y = q.h + turn; scene.add(m); moving.push(t => { m.position.set(q.x, q.y - 1.4 + Math.sin(t * .9 + s) * .25, q.z); m.rotation.z = Math.sin(t * .8 + s) * .04; }); };

  // ── Pferdefarm im Bodensee (Türchen 4): kunterbuntes Floß, Einhörner fallen aus den Wolken ──
  if (ZONES.farm) {
    const Z = ZONES.farm, noise = seeded(4);
    for (const [s, side] of [[44, -1], [112, 1], [168, -1]]) deck(Z, s, side, 15, 24, ['#ffc6dd', '#c9e8ff']);
    both(G.barn, fringe(Z, [[44, -1, 15], [112, 1, 15], [168, -1, 15]], { size: 1.15, dy: .4 }));
    instances(G.hay, kit.mat, fringe(Z, [[33, -1, 6.5], [56, -1, 6.5], [100, 1, 6.5], [124, 1, 6.5], [157, -1, 6.5]], { dy: .5 }));
    instances(G.horse, kit.mat, fringe(Z, [[57, -1, 10], [101, 1, 10], [180, -1, 9]], { turn: 1.1, dy: .4, size: 1.1 }));
    instances(G.unicorn, kit.mat, fringe(Z, [[32, -1, 11], [125, 1, 11], [156, -1, 11]], { turn: -.8, dy: .4, size: 1.15 }));
    const rails = RAINBOW_COLORS.map(() => []);
    for (let s = 3, i = 0; s < Z.to - Z.from; s += 3.7, i++) for (const side of [-1, 1]) { const q = track.at(Z.from + s, side * (HALF + 3)); rails[i % 7].push(place(q.x, q.y + .3, q.z, q.h, 1.05)); }
    rails.forEach((list, i) => { const paint = kit.mat.clone(); paint.vertexColors = false; paint.color.set(RAINBOW_COLORS[i]); instances(G.fence, paint, list); });
    const sky2 = []; for (let i = 0; i < 12; i++) { const q = track.at(Z.from + i * 17, (noise() - .5) * 90); sky2.push(place(q.x, q.y + 24 + noise() * 10, q.z, noise() * 6, .9 + noise() * .7)); }
    instances(G.cloud, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: '#c9a8e8', emissiveIntensity: .35 }), sky2);
    const q = track.at(Z.from + 6); instances(G.rainbow, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .8, depthWrite: false }), [place(q.x, q.y - 1.5, q.z, q.h)]);
  }

  // ── Camping in Luxburg (Türchen 5): Mitten im Dezember ist hier Sommer ──
  if (ZONES.camping) {
    const Z = ZONES.camping, noise = seeded(5);
    both(G.caravan, fringe(Z, [[30, -1, 14], [70, 1, 14], [118, -1, 14], [164, 1, 14]], { size: 1.3 }));
    instances(G.washing, kit.mat, fringe(Z, [[50, -1, 8], [98, 1, 8], [146, -1, 8]], { turn: Math.PI / 2, size: 1.05 }));
    const fires = fringe(Z, [[47, 1, 8], [94, -1, 9], [184, -1, 8]], { size: 1.15 }); both(G.fire, fires);
    instances(G.apple, kit.mat, [...fringe(Z, [[12, 1, 12, 1.2], [86, -1, 18, 1.4], [138, 1, 13, 1.2], [190, 1, 14, 1.3]]), ...Array.from({ length: 14 }, () => { const q = track.at(Z.from + noise() * (Z.to - Z.from), (noise() < .5 ? -1 : 1) * (HALF + 28 + noise() * 26)); return place(q.x, hill(q.x, q.z) - .2, q.z, noise() * 6, 1.1 + noise() * .6); })]);
    instances(G.parasol, kit.mat, fringe(Z, [[18, -1, 7.5], [84, 1, 8], [132, -1, 8], [150, 1, 7]], { size: 1.1 }));
    instances(G.pool, kit.mat, fringe(Z, [[60, -1, 9], [110, 1, 9], [176, 1, 8]]));
    instances(G.folk('#ffd34d', '#e01b2e'), kit.mat, fringe(Z, [[44, 1, 6], [50.5, 1, 6.4], [91, -1, 6.5], [181, -1, 6]], { size: 1.2 }));
    instances(G.cloud, new T.MeshBasicMaterial({ color: '#ffffff', fog: false }), Array.from({ length: 9 }, (_, i) => { const q = track.at(Z.from + i * 26, (noise() - .5) * 190); return place(q.x, q.y + 46 + noise() * 16, q.z, noise() * 6, 1.6 + noise()); }));
    const c = track.at(Z.to + 90, 60), sunny = new T.Sprite(new T.SpriteMaterial({ map: spark, color: '#fff0a0', transparent: true, depthWrite: false, fog: false }));
    sunny.position.set(c.x, c.y + 78, c.z); sunny.scale.setScalar(85); scene.add(sunny); summer.push(sunny);
  }

  // ── Raclettehütte am Hochgrat (Türchen 6): Käsestraße, Kachelöfen, Fotoleinen ──
  if (ZONES.raclette) {
    const Z = ZONES.raclette;
    both(G.chalet, fringe(Z, [[24, -1, 13, 1.2], [78, 1, 13, 1.25], [132, -1, 13, 1.2], [182, 1, 13, 1.2]]));
    both(G.stove, fringe(Z, [[50, 1, 9], [104, -1, 9], [156, 1, 9]], { size: 1.1 }));
    both(G.grill, fringe(Z, [[24, 1, 7], [78, -1, 7], [130, 1, 7], [180, -1, 7]], { size: 1.15 }));
    const rolls = fringe(Z, [[10, -1, 6], [38, -1, 6.5], [64, 1, 6], [92, 1, 7], [118, -1, 6], [146, -1, 7], [170, 1, 6]], { size: 1.3, dy: 1.9 }); instances(G.cheese, kit.mat, rolls);
    instances(G.folk('#2f7fe0', '#f2b632'), kit.mat, fringe(Z, [[20, 1, 4.6], [74, -1, 4.6], [134, 1, 4.6]], { size: 1.15 }));
    const lines = []; for (let s = 14; s < Z.to - Z.from; s += 27) { const q = track.at(Z.from + s); lines.push(place(q.x, q.y + 9.4, q.z, q.h + Math.PI / 2, 1.05)); for (const d of [-11.4, 11.4]) { const w = track.at(Z.from + s, d); posts.push(place(w.x, w.y - .3, w.z, 0, 1.95)); } }
    instances(G.photos, kit.mat, lines);
  }

  // ── Leuchtturmnacht (Türchen 9): stockdunkel, nur der Lichtkegel wandert über die Mole ──
  if (ZONES.turm) {
    const Z = ZONES.turm, q = track.at(Z.from + 100, -HALF - 17), l = track.at(Z.from + 172, HALF + 8);
    deck(Z, 100, -1, 10, 26, ['#7f8696', '#767d8e']);
    both(G.beacon, [place(q.x, q.y - .8, q.z, q.h - Math.PI / 2, 1.4)]); glowAt.push([q.x, q.y + 28.5, q.z]);
    const cone = new T.CylinderGeometry(.8, 13, 120, 12, 1, true); cone.translate(0, -60, 0); cone.rotateX(-Math.PI / 2 - .2);
    const light = new T.Group(), shine = new T.MeshBasicMaterial({ color: '#fff0b0', transparent: true, opacity: .13, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, fog: false });
    for (const w of [0, Math.PI]) { const m = new T.Mesh(cone, shine); m.rotation.y = w; light.add(m); }
    light.position.set(q.x, q.y + 28.5, q.z); scene.add(light); moving.push(t => { light.rotation.y = t * .7; });
    instances(G.lion, kit.mat, [place(l.x, l.y - 1.2, l.z, l.h + Math.PI, 1.15)]);
    for (const [s, side] of [[44, 1], [66, -1], [130, 1], [150, -1]]) deck(Z, s, side, 7, 15);
    both(G.stall('#1f7a4d'), fringe(Z, [[44, 1, 9.5], [150, -1, 9.5]], { size: 1.25, dy: .5 }));
    instances(G.korb('#c8102e', '#e8485a'), kit.mat, fringe(Z, [[66, -1, 8], [127, 1, 8]], { size: 1.25, dy: .5 }));
    instances(G.snowman, kit.mat, fringe(Z, [[71, -1, 7], [134, 1, 7]], { size: 1, dy: .5 }));
    float(G.boat, Z, 88, HALF + 22, 1.5, .5); float(G.boat, Z, 24, -HALF - 20, 1.4, -.4);
    lampRow(Z, 22);
  }

  // ── Raureif-Alpe am Hohen Ifen (Türchen 12): Sonnenaufgang, Sennhütten, Kühe ──
  if (ZONES.alpe) {
    const Z = ZONES.alpe, noise = seeded(12), c = landmark(Z.from + 190, 135, 62), fence = [];
    instances(G.mesa, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false }), [place(c.x, hill(c.x, c.z) - 2, c.z, facing(c, Z.from + 80))]);
    both(G.chalet, fringe(Z, [[40, 1, 14, 1.3], [104, -1, 14, 1.25], [166, 1, 14, 1.3]]));
    for (let s = 3; s < Z.to - Z.from - 2; s += 3.7) for (const side of [-1, 1]) { if (noise() < .12) continue; const q = track.at(Z.from + s, side * (HALF + 4.6)); fence.push(place(q.x, q.y - .2, q.z, q.h, 1.05)); }
    instances(G.fence, kit.mat, fence);
    instances(G.washing, kit.mat, fringe(Z, [[66, -1, 9], [134, 1, 9]], { turn: Math.PI / 2, size: 1.1 }));
    both(G.grill, fringe(Z, [[60, 1, 9], [184, -1, 9]], { size: 1.1 }));
    instances(G.cow, kit.mat, Array.from({ length: 11 }, () => { const q = track.at(Z.from + 6 + noise() * (Z.to - Z.from - 12), (noise() < .5 ? -1 : 1) * (HALF + 20 + noise() * 16)); return place(q.x, hill(q.x, q.z) - .1, q.z, noise() * 6, 1 + noise() * .2); }));
    const d = track.at(Z.to + 100, -40), dawn = new T.Sprite(new T.SpriteMaterial({ map: spark, color: '#ffc870', transparent: true, depthWrite: false, fog: false }));
    dawn.position.set(d.x, d.y + 26, d.z); dawn.scale.setScalar(120); scene.add(dawn); summer.push(dawn);
  }

  // ── Lichterhafen Romanshorn (Türchen 15): im Nebel über das Deck der Fähre, mit Sprungrampen ──
  if (ZONES.faehre) {
    const Z = ZONES.faehre, a = Z.from + 14, b = Z.to - 14;
    for (const side of [-1, 1]) {
      const d = side * (HALF + 4.2), e = side * (HALF + 5.4);
      strip('matt', a, b, d, d, -.2, 2.3, i => (i % 6 < 1 ? '#dfe5ee' : '#ffffff')); strip('matt', a, b, d, e, 2.3, 2.3, () => '#c79a4b'); strip('matt', a, b, e, e, 2.3, -.2, () => '#ffffff'); strip('matt', a, b, e, e, -.2, -2, () => '#c8102e');
      strip('hell', a, b, side * (HALF + 4.15), side * (HALF + 4.15), 1.5, 1.9, i => (i % 3 ? null : ['#ff4d5e', '#ffd34d', '#57e389', '#58b7ff'][i / 3 % 4]));
    }
    const mid = track.at(Z.from + 96); both(G.bridge, [place(mid.x, mid.y - .3, mid.z, mid.h)]);
    float(G.boat, Z, 50, -HALF - 24, 1.5, .7); float(G.ship.solid, Z, 150, HALF + 34, 1.1, 2.6, G.ship.light);
    instances(G.buoy, kit.mat, fringe(Z, [[20, 1, 14, 1.4], [66, -1, 15, 1.3], [120, 1, 13, 1.4], [176, -1, 14, 1.3]], { dy: -1.4 }));
    lampRow(Z, 26);
  }

  // ── Strandbad Rorschach (Türchen 21): Wintersonnwende mit Feuerreifen und blau-weißen Kabinen ──
  if (ZONES.bad) {
    const Z = ZONES.bad;
    for (const [s, side] of [[26, -1], [62, 1], [98, -1], [134, 1], [170, -1]]) deck(Z, s, side, 13, 17);
    both(G.cabins, fringe(Z, [[26, -1, 13], [62, 1, 13], [98, -1, 13], [134, 1, 13], [170, -1, 13]], { size: 1.25, dy: .4 }));
    instances(G.korb('#2f6eb0', '#ffffff'), kit.mat, fringe(Z, [[34, -1, 6.4], [55, 1, 6.4], [106, -1, 6.4], [142, 1, 6.4]], { size: 1.05, dy: .5 }));
    const spots = [[18, -1, 5.6], [70, 1, 5.6], [90, -1, 5.6], [126, 1, 5.6], [178, -1, 5.6]]; both(G.fire, fringe(Z, spots, { size: 1.2, dy: .5 }));
    for (const [s, side, d] of spots) { const q = track.at(Z.from + s, side * (HALF + d)); glowAt.push([q.x, q.y + 3.4, q.z]); }
    instances(G.folk('#22a35a', '#58b7ff'), kit.mat, fringe(Z, [[21, -1, 5.4], [73, 1, 5.4], [129, 1, 5.4]], { size: 1.15, dy: .5 }));
  }
  if (posts.length) instances(G.pole, kit.mat, posts);
  if (lamps.length) both(G.lantern, lamps);
  for (const [kind, Mat] of [['matt', T.MeshLambertMaterial], ['hell', T.MeshBasicMaterial]]) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(strips[kind][0], 3)); g.setAttribute('color', new T.Float32BufferAttribute(strips[kind][1], 3)); g.computeVertexNormals();
    scene.add(new T.Mesh(g, new Mat({ vertexColors: true, side: T.DoubleSide })));
  }
  if (!glowAt.length) glowAt.push([0, -99, 0]);
  const lampHalo = new T.BufferGeometry();
  lampHalo.setAttribute('position', new T.Float32BufferAttribute(glowAt.flat(), 3));
  scene.add(new T.Points(lampHalo, new T.PointsMaterial({ size: 5, map: spark, color: '#ffb84d', transparent: true, opacity: .8, depthWrite: false, blending: T.AdditiveBlending })));
  if (glowAt.fire) {
    const fire = new T.Sprite(new T.SpriteMaterial({ map: spark, color: '#ff6a1f', transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
    fire.position.set(...glowAt.fire); fire.scale.setScalar(75); scene.add(fire);
  }
  // Polarlicht: Vorhänge, die über der Insel aufleuchten
  const veilMap = canvasTexture(T, 256, 128, (g, w, h) => { for (let x = 0; x < w; x += 2) { const v = g.createLinearGradient(0, 0, 0, h), a = (.35 + .3 * Math.sin(x * .11) + .25 * Math.sin(x * .37)) * Math.sin(Math.PI * x / w); /* an den Enden auslaufend */ v.addColorStop(0, 'rgba(140,90,255,0)'); v.addColorStop(.5, `rgba(110,140,255,${a * .5})`); v.addColorStop(.85, `rgba(80,255,170,${a})`); v.addColorStop(1, 'rgba(80,255,170,0)'); g.fillStyle = v; g.fillRect(x, 0, 2, h); } });
  const veils = [0, 1, 2].map(i => {
    const m = new T.Mesh(new T.CylinderGeometry(300 + i * 60, 300 + i * 60, 130, 48, 1, true, i * 1.9, 2.3), new T.MeshBasicMaterial({ map: veilMap, transparent: true, side: T.BackSide, fog: false, depthWrite: false, blending: T.AdditiveBlending }));
    scene.add(m);
    return m;
  });
  // Licht je Abschnitt: Nebel, Himmel, Umgebungslicht, Sonne, Schneefall
  const MOODS = [['klamm', '#6f86c4', '#a9b8ea', 1.9, 1.3, 1], ['island', '#3a3f7c', '#5a62a8', 1.6, .8, 1], ['see', '#8b9ede', '#b4bff0', 2.3, 1.7, 1], ['metro', '#3d3850', '#ffffff', 2, .5, 0], ['irland', '#93b4c8', '#bcd2ea', 2.4, 1.9, .3], ['gasse', '#4b4a86', '#6f73b8', 1.9, 1, 1], ['hafen', '#4a5f9c', '#7f90d0', 2, 1.1, .8], ['baeckerei', '#e9b79a', '#ffd9c4', 2.6, 1.9, .5], ['saentis', '#f0b3b8', '#ffd2c8', 2.4, 2.4, .3], ['markt', '#6e6aa6', '#8f8fd0', 2.1, 1.2, 1],
    ['farm', '#9a7ad0', '#d8a8ff', 2.5, 1.8, .15], ['camping', '#b9e4f7', [1.5, 2.7, 2.2], 3, 2.8, 0], ['raclette', '#7f8fd0', '#a9b4ea', 2.3, 1.5, 1], ['turm', '#0e1838', '#2c3870', 1.25, .5, .6], ['alpe', '#ffd0a8', '#ffe0c0', 2.6, 2.6, .25], ['faehre', '#9aa6b8', '#a4b0c4', 2.2, 1, .3, 105], ['bad', '#1a2550', '#4a5aa0', 1.6, .8, .3]]
    .map(([name, fog, tone, amb, dir, flakes, far = 330]) => ({ name, fog: new T.Color(fog), tone: Array.isArray(tone) ? new T.Color(...tone) : new T.Color(tone), amb, dir, flakes, far }));
  // Stimmung passend zum Abschnitt, dazu Geysire, Rauch, Polarlicht und Eisläufer. Gibt zurück, wie dicht es schneit.
  function mood(s, t, eye) {
    const n = Math.max(track.zone('island', s + 10, 45), .6 * track.zone('gasse', s + 10, 45));
    let amb = 2.6, dir = 1.9, flakes = 1, far = 330;
    stage.fog.color.set('#a3a6da'); sky.material.color.set('#ffffff');
    for (const m of MOODS) {
      const k = track.zone(m.name, m.name === 'metro' ? s : s + 10, 45); if (!k) continue;
      stage.fog.color.lerp(m.fog, k); sky.material.color.lerp(m.tone, k);
      amb = lerp(amb, m.amb, k); dir = lerp(dir, m.dir, k); flakes = lerp(flakes, m.flakes, k); far = lerp(far, m.far, k);
    }
    stage.fog.far = far; stage.fog.near = far * .21;
    const warm = Math.max(track.zone('camping', s + 10, 45), track.zone('alpe', s + 10, 45));
    for (const m of summer) { m.material.opacity = warm; m.visible = warm > 0; }
    hemi.intensity = amb; sun.intensity = dir;
    for (const f of moving) f(t);
    for (const k of skaters) { const w = t * k.w + k.p; k.m.position.set(k.x + Math.cos(w) * k.r, k.y, k.z + Math.sin(w) * k.r); k.m.rotation.set(0, -w + (k.w > 0 ? 0 : Math.PI), k.w > 0 ? .18 : -.18); }
    veils.forEach((m, i) => { m.material.opacity = .15 * (1 - warm) + .85 * n * (.75 + .25 * Math.sin(t * .8 + i * 2)); m.position.set(eye.x, eye.y + 95 + i * 14, eye.z); m.rotation.y = t * .02 * (i % 2 ? 1 : -1); });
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

  // Räumt nur weg, was zu dieser Landschaft gehört; die Modelle in G bleiben für die nächste
  function dispose() {
    stage.remove(scene);
    const keep = new Set([kit.mat, kit.glow, steamMat, spark]), collect = v => { if (v?.isBufferGeometry) keep.add(v); else if (Array.isArray(v) || v?.constructor === Object) Object.values(v).forEach(collect); };
    collect(G);
    const drop = x => { if (x && !keep.has(x)) { keep.add(x); x.dispose(); } };
    scene.traverse(o => { drop(o.geometry); if (o.material) { drop(o.material.map); drop(o.material); } if (o.isInstancedMesh) o.dispose(); });
  }
  return { sky, halos, mood, dispose };
}
