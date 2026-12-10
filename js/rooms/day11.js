// Tag 11 · Christkindlesmarkt in Kempten
// Ein verschneiter Weihnachtsmarkt auf dem Platz vor der Basilika: in der Mitte ein riesiger Lichterbaum, links die
// Allgäuer Krämerei und ein Popcorn- und Maronistand, vorn ein Kinderkarussell und ein Bastel-Tisch, rechts ein
// Schneekugel-Stand, ein Filz-und-Wolle-Stand, eine Krippe mit Schaf und Esel und eine verschneite Bank.

let seed = 1111;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#d4202a', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d11sparkle)" />
      <rect x="-18" y="-12" width="36" height="28" rx="3" fill="${c}" stroke="#0003" />
      <rect x="-21" y="-18" width="42" height="9" rx="2" fill="${c}" stroke="#0003" />
      <rect x="-3" y="-18" width="6" height="34" fill="${ribbon}" />
      <path d="M0 -18 C -14 -34 -22 -20 0 -18 C 14 -34 22 -20 0 -18" fill="none" stroke="${ribbon}" stroke-width="4" />
      <path class="glint" d="M-24 -30 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3z" fill="#fff" />
    </g>
  </g>`;

const scroll = (x, y) => `
  <g class="reveal" transform="translate(${x} ${y})">
    <g class="reveal-inner">
      <circle r="38" fill="url(#d11sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const sparkle = (x, y, d = 0, s = 1) =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="#fff" />`;

// ── Nachthimmel ──
function sky() {
  let s = '<rect width="1600" height="620" fill="url(#d11sky)" />';
  for (let i = 0; i < 90; i++) {
    s += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 300))}" r="${f(r(0.6, 1.8))}" fill="#fff" opacity="${f(r(0.4, 1))}" />`;
  }
  s += `
    <circle cx="1360" cy="110" r="90" fill="url(#d11moonGlow)" />
    <circle cx="1360" cy="110" r="34" fill="#fff8de" />
    <circle cx="1350" cy="102" r="6" fill="#efe3bd" /><circle cx="1372" cy="122" r="4" fill="#efe3bd" />
    <g class="d11-cloud"><path d="M180 120 q 28 -22 62 -6 q 28 -18 54 4 q 28 -2 26 16 h -152 q -10 -10 10 -14Z" fill="#5d5a8e" opacity=".5" /></g>
    <g class="d11-cloud" style="animation-duration:58s"><path d="M1040 70 q 24 -20 54 -6 q 26 -16 50 4 q 24 -2 22 14 h -136 q -8 -10 10 -12Z" fill="#5d5a8e" opacity=".45" /></g>`;
  return s;
}

// ── Alpengipfel ganz hinten ──
function alps() {
  return `
    <path d="M0 360 L120 290 L210 320 L330 240 L420 300 L520 260 L600 310 L1000 310 L1090 250 L1180 300 L1290 220 L1380 290 L1480 250 L1600 300 L1600 420 L0 420Z" fill="#3b4277" />
    <path d="M330 240 L304 270 L326 264 L346 280 L420 300Z M1290 220 L1262 254 L1286 248 L1308 262 L1380 290Z M1090 250 L1070 274 L1092 270 L1180 300Z M120 290 L100 312 L122 308 L210 320Z" fill="#e8eeff" opacity=".85" />`;
}

// ── Basilika mit Doppeltürmen in der Mitte ──
function basilica() {
  const tower = x => `
    <rect x="${x - 26}" y="210" width="52" height="220" fill="#e6dccb" />
    <rect x="${x - 26}" y="210" width="52" height="220" fill="url(#d11wall)" />
    <path d="M${x - 30} 212 h60 v-14 h-60Z" fill="#cfc2aa" />
    <path d="M${x - 22} 198 q 22 -40 44 0Z" fill="#3e6a5a" />
    <ellipse cx="${x}" cy="168" rx="12" ry="14" fill="#3e6a5a" />
    <path d="M${x} 154 v-28 M${x - 7} 136 h14" stroke="#ffd34d" stroke-width="3" />
    <path d="M${x - 22} 198 q 22 -40 44 0" stroke="#fff" stroke-width="4" fill="none" opacity=".75" />
    <circle cx="${x}" cy="244" r="13" fill="#f6efe0" stroke="#8a7a5a" stroke-width="2" />
    <path d="M${x} 244 v-9 M${x} 244 l6 3" stroke="#333" stroke-width="2" />
    <rect class="d11-window" style="--d:${(x % 7) * .3}s" x="${x - 7}" y="280" width="14" height="30" rx="7" fill="#ffd27a" />
    <rect class="d11-window" style="--d:${(x % 5) * .4}s" x="${x - 7}" y="336" width="14" height="30" rx="7" fill="#ffd27a" />`;
  return `
  <g>
    <rect x="560" y="300" width="480" height="140" fill="#ddd2bf" />
    <path d="M556 302 L800 226 L1044 302Z" fill="#7a3b2e" />
    <path d="M556 302 L800 226 L1044 302" stroke="#f4f8ff" stroke-width="6" fill="none" stroke-linecap="round" />
    <ellipse cx="800" cy="226" rx="60" ry="46" fill="#3e6a5a" />
    <path d="M744 220 q 56 -60 112 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7" />
    ${[600, 640, 960, 1000].map((x, i) => `<rect class="d11-window" style="--d:${i * .7}s" x="${x - 8}" y="330" width="16" height="40" rx="8" fill="#ffd27a" />`).join('')}
    ${tower(660)}
    ${tower(940)}
    <ellipse cx="800" cy="340" rx="320" ry="140" fill="url(#d11warmGlow)" pointer-events="none" />
  </g>`;
}

// ── Giebelhäuser links und rechts ──
function houses() {
  const cols = ['#c9a27a', '#b86a5a', '#d8c39a', '#8a9ab8', '#c97f5a', '#9fb58a', '#d6b9c9'];
  const list = [[-20, 120, 300], [90, 130, 270], [200, 120, 320], [330, 110, 330], [450, 120, 340],
    [1040, 120, 340], [1150, 110, 320], [1260, 130, 300], [1380, 120, 280], [1490, 130, 300]];
  let s = '';
  list.forEach(([x, w, top], i) => {
    const c = cols[i % cols.length];
    const peak = top - w * .45;
    s += `
      <rect x="${x}" y="${top}" width="${w}" height="${500 - top}" fill="${c}" />
      <rect x="${x}" y="${top}" width="${w}" height="${500 - top}" fill="#0a0f2a" opacity=".35" />
      <path d="M${x - 6} ${top + 2} L${x + w / 2} ${f(peak)} L${x + w + 6} ${top + 2}Z" fill="#4a2a26" />
      <path d="M${x - 6} ${top + 2} L${x + w / 2} ${f(peak)} L${x + w + 6} ${top + 2}" stroke="#f4f8ff" stroke-width="7" fill="none" stroke-linecap="round" />`;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const wx = x + 14 + col * (w - 28) / 2.6, wy = top + 22 + row * 52;
        if (wy > 470) continue;
        const lit = rnd() > .3;
        s += `<rect ${lit ? `class="d11-window" style="--d:${r(0, 4).toFixed(2)}s"` : ''} x="${f(wx)}" y="${f(wy)}" width="18" height="24" fill="${lit ? '#ffd27a' : '#2a2f52'}" stroke="#3a2a26" stroke-width="2" />`;
        if (lit && rnd() > .6) s += `<path d="M${f(wx + 2)} ${f(wy + 24)} h14" stroke="#c8102e" stroke-width="3" /><circle cx="${f(wx + 9)}" cy="${f(wy + 8)}" r="3" fill="#c8102e" opacity=".7" />`;
      }
    }
  });
  // Rauch aus zwei Kaminen
  s += `
    <rect x="236" y="220" width="14" height="30" fill="#5a3a30" />
    <circle class="smoke" cx="243" cy="214" r="8" fill="#c8cce0" opacity=".5" />
    <circle class="smoke" style="animation-delay:2s" cx="243" cy="214" r="7" fill="#c8cce0" opacity=".5" />
    <rect x="1300" y="230" width="14" height="30" fill="#5a3a30" />
    <circle class="smoke" style="animation-delay:1s" cx="1307" cy="224" r="8" fill="#c8cce0" opacity=".5" />
    <circle class="smoke" style="animation-delay:3s" cx="1307" cy="224" r="7" fill="#c8cce0" opacity=".5" />`;
  return s;
}

// ── Verschneites Kopfsteinpflaster ──
function ground() {
  let s = '<rect x="0" y="490" width="1600" height="410" fill="url(#d11ground)" />';
  for (let i = 0; i < 260; i++) {
    const y = r(520, 890);
    s += `<ellipse cx="${f(r(0, 1600))}" cy="${f(y)}" rx="${f(6 + (y - 500) / 40)}" ry="${f(2 + (y - 500) / 120)}" fill="none" stroke="#8b8fb3" stroke-width="1" opacity="${f(r(0.15, 0.35))}" />`;
  }
  for (let i = 0; i < 12; i++) {
    s += `<ellipse cx="${f(r(0, 1600))}" cy="${f(r(560, 880))}" rx="${f(r(40, 120))}" ry="${f(r(6, 14))}" fill="#f2f6ff" opacity="${f(r(0.4, 0.8))}" />`;
  }
  return s;
}

// ── Lichterketten quer über den Platz ──
function stringLights() {
  const cols = ['#ffd34d', '#ff6b6b', '#7dd3fc', '#a3e635', '#f9a8d4'];
  let s = '';
  [[0, 300, 560, 330, 380], [1040, 330, 1600, 300, 380], [120, 360, 560, 390, 430], [1040, 390, 1480, 360, 430]].forEach(([x1, y1, x2, y2, sag], k) => {
    const mx = (x1 + x2) / 2;
    s += `<path d="M${x1} ${y1} Q ${mx} ${sag + 30} ${x2} ${y2}" stroke="#222" stroke-width="1.5" fill="none" />`;
    for (let t = 0.04; t < 1; t += 0.06) {
      const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * mx + t * t * x2;
      const y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * (sag + 30) + t * t * y2;
      s += `<circle class="twinkle" style="--d:${((t * 10 + k) % 2).toFixed(2)}s" cx="${f(x)}" cy="${f(y + 4)}" r="4" fill="${cols[Math.floor(t * 17 + k) % cols.length]}" filter="url(#d11glow)" />`;
    }
  });
  return s;
}

// ── Großer Christbaum ──
function tree() {
  let s = `<rect x="788" y="560" width="24" height="50" fill="#4a2e1a" />`;
  const layers = [[600, 170], [530, 140], [460, 112], [390, 84], [320, 58], [260, 36]];
  layers.forEach(([y, w], i) => {
    s += `<path d="M800 ${y - 110} L${800 - w} ${y} Q 800 ${y + 16} ${800 + w} ${y}Z" fill="${i % 2 ? '#1d5a3a' : '#17482f'}" />
      <path d="M${800 - w + 10} ${y - 2} Q 800 ${y + 12} ${800 + w - 10} ${y - 2}" stroke="#f4f8ff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85" />`;
  });
  // Lichter in Girlanden
  const cols = ['#ffd34d', '#ff8080', '#fff3c4', '#ffd34d'];
  layers.forEach(([y, w], i) => {
    for (let k = 0; k < 9; k++) {
      const t = (k + .5) / 9;
      const x = 800 - w * .85 + t * w * 1.7;
      const yy = y - 40 + Math.sin(t * Math.PI) * 12 + (t - .5) * 18;
      s += `<circle class="twinkle" style="--d:${((k + i) * .23 % 1.8).toFixed(2)}s" cx="${f(x)}" cy="${f(yy)}" r="4.5" fill="${cols[(k + i) % 4]}" filter="url(#d11glow)" />`;
    }
  });
  // Kugeln
  [[740, 560, '#c8102e'], [860, 545, '#ffd34d'], [770, 480, '#7dd3fc'], [840, 420, '#c8102e'], [770, 360, '#ffd34d'], [820, 300, '#c8102e'], [700, 590, '#7dd3fc'], [900, 590, '#c8102e']]
    .forEach(([x, y, c]) => { s += `<circle cx="${x}" cy="${y}" r="9" fill="${c}" /><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff" opacity=".6" />`; });
  // Stern
  s += `
    <circle class="glow-pulse" cx="800" cy="146" r="46" fill="url(#d11sparkle)" />
    <path d="M800 118 l8 20 l22 2 l-17 14 l6 21 l-19 -12 l-19 12 l6 -21 l-17 -14 l22 -2Z" fill="#ffd34d" stroke="#c99a1c" stroke-width="2" />`;
  // Deko-Päckchen unter dem Baum
  s += `
    <rect x="720" y="592" width="40" height="30" rx="2" fill="#2a6fb8" /><rect x="737" y="592" width="6" height="30" fill="#ffd34d" />
    <rect x="846" y="598" width="34" height="26" rx="2" fill="#8a2be2" /><rect x="860" y="598" width="6" height="26" fill="#fff" />
    <rect x="770" y="604" width="28" height="22" rx="2" fill="#2e8b57" /><rect x="782" y="604" width="5" height="22" fill="#c8102e" />`;
  return s;
}

// ── Marktbuden ──
function stall(x, w, roof, sign) {
  const top = 470, cy = 560;
  return `
    <rect x="${x}" y="${top}" width="${w}" height="${cy - top}" fill="url(#d11booth)" />
    <rect x="${x + 6}" y="${top}" width="10" height="${640 - top}" fill="#6b4226" />
    <rect x="${x + w - 16}" y="${top}" width="10" height="${640 - top}" fill="#6b4226" />
    <rect x="${x}" y="${cy}" width="${w}" height="80" fill="#8a5a36" />
    ${Array.from({ length: Math.floor(w / 22) }, (_, i) => `<path d="M${x + 11 + i * 22} ${cy + 4} v72" stroke="#6b4226" stroke-width="2" />`).join('')}
    <rect x="${x - 6}" y="${cy - 6}" width="${w + 12}" height="10" rx="2" fill="#a8703e" />
    <path d="M${x - 20} ${top + 4} L${x + w / 2} ${top - 54} L${x + w + 20} ${top + 4}Z" fill="${roof}" />
    <path d="M${x - 20} ${top + 4} L${x + w / 2} ${top - 54} L${x + w + 20} ${top + 4}" stroke="#f6f9ff" stroke-width="9" fill="none" stroke-linecap="round" />
    ${Array.from({ length: Math.floor(w / 20) }, (_, i) => `<path d="M${x - 8 + i * 20 + 10} ${top + 6} v${8 + (i % 3) * 5}" stroke="#dff2ff" stroke-width="3" stroke-linecap="round" />`).join('')}
    <rect x="${x + w / 2 - 70}" y="${top + 8}" width="140" height="24" rx="5" fill="#2f1d12" stroke="#d6b25a" stroke-width="2" />
    <text x="${x + w / 2}" y="${top + 25}" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#ffe08a">${sign}</text>
    ${Array.from({ length: Math.floor(w / 26) }, (_, i) => `<circle class="twinkle" style="--d:${(i * .31 % 1.6).toFixed(2)}s" cx="${x + 10 + i * 26}" cy="${top + 6}" r="3.5" fill="#ffd34d" filter="url(#d11glow)" />`).join('')}
    <path d="M${x + w / 2 - 20} ${top - 30} l6 -16 l6 16 l-6 -4Z M${x + w / 2 + 20} ${top - 30} l4 -12 l4 12 l-4 -3Z" fill="#1d5a3a" />`;
}

// Spot: Krämerei mit Tuch → Registrierkasse
function kasseSpot() {
  return `
  <g class="spot" data-spot="kasse">
    <rect x="250" y="490" width="110" height="80" fill="transparent" />
    <!-- Glöckchen der Kasse lugt unter dem Tuch hervor -->
    <circle cx="332" cy="534" r="5" fill="#ffd34d" stroke="#a87a1a" stroke-width="1.5" />
    <path d="M327 532 h10" stroke="#a87a1a" stroke-width="1" />
    ${giftBox(304, 532, '#c8102e', '#ffd34d', 0.8)}
    <g class="mover mover-d11cloth">
      <path d="M270 556 q -4 -40 20 -44 q 20 -6 34 4 q 12 8 8 40Z" fill="#3a6fb0" />
      <path d="M276 548 h56 M280 532 h48" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" opacity=".7" />
      <path d="M270 556 l-6 10 M332 556 l6 10" stroke="#3a6fb0" stroke-width="5" stroke-linecap="round" />
    </g>
  </g>`;
}

function kraemerGoods() {
  return `
    <ellipse cx="160" cy="546" rx="22" ry="10" fill="#f2c94c" /><rect x="138" y="536" width="44" height="10" fill="#f2c94c" /><ellipse cx="160" cy="536" rx="22" ry="8" fill="#ffe08a" />
    <rect x="196" y="522" width="14" height="30" rx="3" fill="#c8102e" opacity=".85" /><rect x="214" y="526" width="14" height="26" rx="3" fill="#e08a1c" opacity=".85" />
    <rect x="194" y="518" width="18" height="6" fill="#f3e3bf" /><rect x="212" y="522" width="18" height="6" fill="#f3e3bf" />
    <path d="M236 552 q 6 -22 12 0Z" fill="#6b3a1c" />
    <g class="pendulum" style="animation-duration:2.8s"><path d="M150 500 v14" stroke="#555" stroke-width="1.5" /><path d="M150 514 l-10 18 h20Z" fill="#c4a35a" /></g>
    <g class="pendulum" style="animation-duration:3.3s"><path d="M200 500 v10" stroke="#555" stroke-width="1.5" /><circle cx="200" cy="516" r="7" fill="#7a1430" /></g>`;
}

// Spot: Popcorneimer → Popcorn-Maschine
function popcornSpot() {
  return `
  <g class="spot" data-spot="popcorn">
    <rect x="440" y="478" width="100" height="96" fill="transparent" />
    <g transform="translate(74 92) scale(.85)">
    ${giftBox(490, 530, '#1f6fb0', '#fff', 0.78)}
    <g class="mover mover-d11bucket">
      <path d="M462 556 l-8 -52 h72 l-8 52Z" fill="#fff" />
      <path d="M466 556 l-6 -52 h10 l4 52Z M484 556 l-2 -52 h10 l0 52Z M502 556 l2 -52 h10 l-4 52Z" fill="#d4202a" />
      ${[[460, 500], [472, 494], [486, 498], [498, 492], [512, 497], [522, 501], [478, 488], [506, 486], [492, 484]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff6d0" stroke="#e8d38a" />`).join('')}
    </g>
    <!-- Ein Geschenkband-Zipfel schaut unten heraus -->
    <path d="M520 556 q 8 -2 10 6" stroke="#fff" stroke-width="3" fill="none" />
    </g>
  </g>`;
}

function maroniPan() {
  return `
    <rect x="560" y="542" width="60" height="10" rx="2" fill="#2b2f3a" />
    <path d="M560 542 q 30 -14 60 0" fill="#1c1f27" />
    ${[[572, 540], [584, 536], [596, 538], [608, 540], [590, 542]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#6b3a1c" />`).join('')}
    <path class="steam" d="M580 530 q -4 -8 2 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".5" />
    <path class="steam s2" d="M600 530 q 4 -8 -2 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".5" />
    <circle class="ember" cx="580" cy="552" r="2" fill="#ff8a2a" /><circle class="ember e2" cx="600" cy="552" r="2" fill="#ffb14a" />`;
}

// Spot: Schneekugel-Regal → Schneekugel
function schneekugelSpot() {
  const globe = (x, y, inner, extra = '') => `
    <rect x="${x - 14}" y="${y + 12}" width="28" height="10" rx="3" fill="#6b4226" />
    <circle cx="${x}" cy="${y}" r="16" fill="#cfe8ff" opacity=".55" stroke="#fff" stroke-width="1.5" />
    ${inner}
    <path d="M${x - 9} ${y - 8} q 4 -5 9 -6" stroke="#fff" stroke-width="2" fill="none" opacity=".8" />${extra}`;
  return `
  <g class="spot" data-spot="schneekugel">
    <rect x="1120" y="490" width="74" height="84" fill="transparent" />
    ${giftBox(1156, 532, '#2e8b57', '#ffd34d', 0.75)}
    <g class="mover mover-d11globe">
      ${globe(1156, 536, `<rect x="1148" y="536" width="16" height="10" fill="#c8102e" /><rect x="1154" y="536" width="4" height="10" fill="#ffd34d" /><circle cx="1150" cy="530" r="1.5" fill="#fff" /><circle cx="1162" cy="528" r="1.5" fill="#fff" />`,
        sparkle(1172, 518, 0.4, 0.8))}
    </g>
  </g>`;
}

function globeShelf() {
  let s = '';
  [[1040, '#1d5a3a'], [1076, '#8a2be2'], [1110, '#c8102e'], [1196, '#2a6fb8']].forEach(([x, c], i) => {
    const y = 536;
    s += `<rect x="${x - 14}" y="${y + 12}" width="28" height="10" rx="3" fill="#6b4226" />
      <circle cx="${x}" cy="${y}" r="16" fill="#cfe8ff" opacity=".55" stroke="#fff" stroke-width="1.5" />
      <path d="M${x} ${y - 8} l-7 14 h14Z" fill="${c}" />
      <circle class="twinkle" style="--d:${i * .4}s" cx="${x - 5}" cy="${y - 4}" r="1.4" fill="#fff" /><circle class="twinkle" style="--d:${i * .4 + .6}s" cx="${x + 6}" cy="${y + 2}" r="1.4" fill="#fff" />`;
  });
  return s;
}

// Spot: Filzkorb → Rentier-Hausschuhe
function hausschuheSpot() {
  return `
  <g class="spot" data-spot="hausschuhe">
    <rect x="1318" y="484" width="104" height="90" fill="transparent" />
    ${giftBox(1370, 528, '#a8243a', '#fff', 0.8)}
    <path d="M1324 516 h92 l-8 44 h-76Z" fill="#b07a3a" />
    ${[0, 1, 2, 3].map(i => `<path d="M1328 ${524 + i * 10} h84" stroke="#7a4e22" stroke-width="2" />`).join('')}
    <!-- ein Geweih-Zipfel ragt aus dem Korb -->
    <path d="M1398 516 l4 -16 l-4 -6 M1402 500 l6 -6" stroke="#8a5a2a" stroke-width="3" fill="none" stroke-linecap="round" />
    <g class="mover mover-d11lid">
      <ellipse cx="1370" cy="514" rx="50" ry="9" fill="#c99252" stroke="#7a4e22" stroke-width="2" />
      <circle cx="1370" cy="508" r="5" fill="#7a4e22" />
    </g>
  </g>`;
}

function feltGoods() {
  return `
    ${[[1290, 500, '#c8102e'], [1290, 520, '#2e8b57'], [1440, 498, '#f2c94c'], [1440, 520, '#7a3ea8']].map(([x, y, c]) => `<path d="M${x - 12} ${y} h24 l-4 14 h-16Z" fill="${c}" /><path d="M${x - 12} ${y} h24" stroke="#fff" stroke-width="2" stroke-dasharray="2 2" />`).join('')}
    <circle cx="1460" cy="548" r="10" fill="#e08a1c" /><circle cx="1442" cy="550" r="9" fill="#7dd3fc" /><path d="M1452 548 q 6 8 -4 10" stroke="#e08a1c" stroke-width="1.5" fill="none" />
    <path d="M1282 548 q 8 -16 18 0Z" fill="#c8102e" /><circle cx="1291" cy="532" r="4" fill="#fff" />`;
}

// Spot: Taube auf dem Budendach (Ablenkung)
function taubeSpot() {
  return `
  <g class="spot decoy" data-spot="taube">
    <rect x="1376" y="386" width="64" height="58" fill="transparent" />
    <g class="d11-peck">
      <ellipse cx="1406" cy="424" rx="18" ry="12" fill="#9aa3b8" />
      <circle cx="1422" cy="410" r="8" fill="#9aa3b8" />
      <path d="M1428 410 l7 2 l-7 2Z" fill="#e0a040" />
      <circle cx="1424" cy="408" r="1.6" fill="#222" />
      <path d="M1388 424 l-12 6 l12 2Z" fill="#7a8398" />
      <path d="M1418 416 q 4 6 8 2" stroke="#5fb38a" stroke-width="3" fill="none" />
      <path d="M1400 436 v6 M1410 436 v6" stroke="#e07a6a" stroke-width="2" />
      <!-- Weihnachtsmütze -->
      <path d="M1414 404 l8 -16 l10 14Z" fill="#c8102e" /><circle cx="1422" cy="388" r="3" fill="#fff" /><path d="M1412 404 h22" stroke="#fff" stroke-width="3" stroke-linecap="round" />
    </g>
  </g>`;
}

// Spot: Kinderkarussell (Ablenkung)
function karussellSpot() {
  const horse = (x, c, d) => `
    <path d="M${x} 662 v70" stroke="#d6b25a" stroke-width="3" />
    <g class="d11-bob" style="animation-delay:${d}s">
      <path d="M${x - 18} 706 q 4 -14 20 -12 l8 -12 q 8 -4 10 4 l-4 12 q 2 10 -6 12 l4 12 h-6 l-4 -10 h-14 l-4 10 h-6 l2 -12 q -6 -2 -4 -4Z" fill="${c}" stroke="#7a5a3a" stroke-width="1.5" />
      <path d="M${x + 8} 684 q 6 -4 10 0" stroke="#c8102e" stroke-width="3" fill="none" />
    </g>`;
  return `
  <g class="spot decoy" data-spot="karussell">
    <rect x="150" y="600" width="280" height="230" fill="transparent" />
    <ellipse cx="290" cy="790" rx="136" ry="26" fill="#6b4226" />
    <ellipse cx="290" cy="782" rx="136" ry="24" fill="#c8102e" />
    <ellipse cx="290" cy="778" rx="120" ry="18" fill="#e8c48a" />
    ${horse(200, '#fff', 0)}${horse(290, '#f2c94c', .5)}${horse(380, '#9fd3f5', 1)}
    <path d="M290 640 v140" stroke="#d6b25a" stroke-width="8" />
    <path d="M150 662 L290 600 L430 662Z" fill="#c8102e" />
    <path d="M150 662 L290 600 L200 662Z M245 662 L290 600 L290 662Z M335 662 L290 600 L380 662Z" fill="#fff" />
    <path d="M148 662 h284" stroke="#d6b25a" stroke-width="6" stroke-linecap="round" />
    ${Array.from({ length: 12 }, (_, i) => `<circle class="twinkle" style="--d:${(i * .25).toFixed(2)}s" cx="${156 + i * 24}" cy="668" r="4" fill="${i % 2 ? '#ffd34d' : '#fff3c4'}" filter="url(#d11glow)" />`).join('')}
    <path d="M290 600 v-20" stroke="#d6b25a" stroke-width="3" />
    <g transform="translate(290 580)"><path class="d11-flag" d="M0 0 h20 l-5 6 l5 6 h-20Z" fill="#ffd34d" /></g>
  </g>`;
}

// Spot: Dackel beim Popcornstand (Ablenkung)
function dackelSpot() {
  return `
  <g class="spot decoy" data-spot="dackel">
    <rect x="530" y="680" width="110" height="80" fill="transparent" />
    <ellipse cx="584" cy="754" rx="46" ry="6" fill="#0003" />
    <rect x="548" y="718" width="66" height="22" rx="11" fill="#7a3e1c" />
    <path d="M556 738 v14 M568 738 v14 M598 738 v14 M608 738 v14" stroke="#5a2a10" stroke-width="5" stroke-linecap="round" />
    <g class="d11-wag"><path d="M548 724 q -14 -6 -18 -20" stroke="#7a3e1c" stroke-width="5" fill="none" stroke-linecap="round" /></g>
    <circle cx="616" cy="712" r="14" fill="#7a3e1c" />
    <path d="M622 716 q 14 2 14 8 q -6 4 -14 0Z" fill="#7a3e1c" /><circle cx="636" cy="720" r="3" fill="#222" />
    <path d="M608 704 q -10 4 -6 22 q 8 -4 8 -14Z" fill="#5a2a10" />
    <circle cx="620" cy="708" r="2.2" fill="#222" />
    <!-- rot-weißer Strickpulli -->
    <rect x="566" y="718" width="34" height="22" fill="#c8102e" /><path d="M566 724 h34 M566 734 h34" stroke="#fff" stroke-width="3" stroke-dasharray="4 3" />
    <text x="640" y="696" font-family="Georgia, serif" font-size="14" fill="#fff" opacity=".9">?</text>
  </g>`;
}

// Spot: Bastel-Tisch → Stempelset
function stempelSpot() {
  return `
  <g class="spot" data-spot="stempel">
    <rect x="600" y="700" width="170" height="130" fill="transparent" />
    <rect x="608" y="760" width="156" height="12" rx="3" fill="#a8703e" />
    <path d="M620 772 v52 M752 772 v52" stroke="#6b4226" stroke-width="7" />
    ${giftBox(684, 742, '#e08a1c', '#c8102e', 0.75)}
    <!-- roter Apfelgriff lugt hervor -->
    <circle cx="716" cy="748" r="7" fill="#d4202a" /><path d="M716 741 q 2 -5 5 -6" stroke="#2e8b57" stroke-width="2" fill="none" />
    <g class="mover mover-d11papers">
      <rect x="650" y="740" width="64" height="20" fill="#fffaf0" stroke="#ccc" transform="rotate(-6 682 750)" />
      <rect x="652" y="736" width="64" height="24" fill="#fff" stroke="#ccc" transform="rotate(4 684 748)" />
      <path d="M662 752 l8 -10 l8 10Z" fill="#2e8b57" /><circle cx="694" cy="746" r="5" fill="#ffd34d" /><path d="M686 756 q 10 4 20 0" stroke="#c8102e" stroke-width="2" fill="none" />
    </g>
    <path d="M736 756 l18 -4 M738 762 l20 -2" stroke-width="4" stroke-linecap="round" stroke="#7a3ea8" /><path d="M736 762 l22 -2" stroke="#2a6fb8" stroke-width="4" stroke-linecap="round" />
    <path d="M620 756 l8 -18 l8 18Z" fill="#ffd34d" />
  </g>`;
}

// Spot: Krippe → geheimer Brief
function krippeSpot() {
  return `
  <g class="spot" data-spot="krippe">
    <rect x="950" y="640" width="170" height="150" fill="transparent" />
    <rect x="964" y="672" width="8" height="110" fill="#6b4226" /><rect x="1098" y="672" width="8" height="110" fill="#6b4226" />
    <path d="M952 680 L1035 632 L1118 680Z" fill="#8a5a36" />
    <path d="M952 680 L1035 632 L1118 680" stroke="#f6f9ff" stroke-width="8" fill="none" stroke-linecap="round" />
    <rect x="972" y="680" width="126" height="100" fill="#3a2414" opacity=".5" />
    <circle class="glow-pulse" cx="1035" cy="618" r="20" fill="url(#d11sparkle)" />
    <path d="M1035 606 l3 8 l9 1 l-7 6 l2 9 l-7 -5 l-7 5 l2 -9 l-7 -6 l9 -1Z" fill="#ffd34d" />
    <!-- Schaf -->
    <ellipse cx="992" cy="762" rx="16" ry="11" fill="#f6f2e6" /><circle cx="980" cy="756" r="6" fill="#3a3030" /><path d="M988 772 v8 M998 772 v8" stroke="#3a3030" stroke-width="3" />
    <!-- Esel -->
    <ellipse cx="1078" cy="742" rx="18" ry="12" fill="#8a8a8a" /><path d="M1088 736 l10 -16 q 6 -2 6 6 l-6 14Z" fill="#8a8a8a" /><path d="M1096 722 l2 -12 M1102 724 l4 -10" stroke="#6a6a6a" stroke-width="3" /><path d="M1070 752 v24 M1086 752 v24" stroke="#6a6a6a" stroke-width="4" />
    ${scroll(1035, 748)}
    <!-- Futterkrippe mit Heu -->
    <path d="M1004 760 l8 24 h46 l8 -24Z" fill="#a8703e" stroke="#6b4226" stroke-width="2" />
    <g class="mover mover-d11hay">
      <path d="M1000 762 q 10 -18 20 -6 q 8 -14 18 -2 q 10 -14 18 0 q 10 -10 14 8Z" fill="#e8c45a" />
      ${[1008, 1020, 1032, 1046, 1058].map(x => `<path d="M${x} 760 l${(x % 3) * 3 - 3} -10" stroke="#c99a2a" stroke-width="1.5" />`).join('')}
    </g>
    <!-- Pergamentzipfel -->
    <path d="M1056 758 l8 -4 l2 6Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="1" />
  </g>`;
}

// Spot: verschneite Bank → Laufschuhe
function bankSpot() {
  return `
  <g class="spot" data-spot="bank">
    <rect x="1230" y="700" width="210" height="130" fill="transparent" />
    <rect x="1240" y="736" width="190" height="10" rx="3" fill="#6b4226" />
    <rect x="1240" y="712" width="190" height="9" rx="3" fill="#7a4e2a" />
    <path d="M1250 746 v60 M1420 746 v60 M1250 712 v34 M1420 712 v34" stroke="#3a2a1a" stroke-width="6" />
    <path d="M1240 712 q 95 -14 190 0" stroke="#f6f9ff" stroke-width="7" fill="none" stroke-linecap="round" />
    ${giftBox(1320, 724, '#2a6fb8', '#a3e635', 0.8)}
    <!-- neongrüner Schnürsenkel -->
    <path d="M1352 736 q 10 6 6 16 q -4 8 4 12" stroke="#a3e635" stroke-width="3" fill="none" stroke-linecap="round" />
    <g class="mover mover-d11snow">
      <path d="M1278 738 q 10 -40 44 -40 q 38 0 48 40Z" fill="#eef4ff" />
      <circle cx="1300" cy="712" r="10" fill="#f6f9ff" /><circle cx="1338" cy="706" r="12" fill="#f6f9ff" />
    </g>
    <!-- Mütze vergessen -->
    <path d="M1400 736 q 4 -18 18 -18 q 10 2 8 18Z" fill="#7a3ea8" /><circle cx="1414" cy="716" r="5" fill="#fff" />
  </g>`;
}

// ── Bummelnde Wichtel mit Laternen im Hintergrund ──
function strollers() {
  const wichtel = (x, y, c, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-10 0 q 0 -30 10 -36 q 10 6 10 36Z" fill="${c}" />
      <circle cx="0" cy="-38" r="7" fill="#f2c8a0" />
      <path d="M-8 -42 l8 -22 l8 22Z" fill="${c}" /><circle cx="0" cy="-64" r="3" fill="#fff" />
      <path d="M10 -20 l8 6 v10" stroke="#333" stroke-width="1.5" fill="none" />
      <circle class="flicker" cx="18" cy="-2" r="5" fill="#ffd27a" filter="url(#d11glow)" />
    </g>`;
  return `
    <g class="d11-stroll">${wichtel(620, 640, '#c8102e', .9)}${wichtel(648, 644, '#2e8b57', .85)}</g>
    <g class="d11-stroll d11-stroll2">${wichtel(960, 630, '#2a6fb8', .85)}</g>`;
}

// ── Schneefall ──
function snowfall() {
  let s = '';
  for (let i = 0; i < 120; i++) {
    s += `<circle class="d11-snow" style="--d:${r(0, 14).toFixed(2)}s;--t:${r(9, 16).toFixed(2)}s;--x:${r(-50, 50).toFixed(0)}px" cx="${f(r(0, 1600))}" cy="-20" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.55, 1))}" />`;
  }
  return `<g pointer-events="none">${s}</g>`;
}

export function buildSvg() {
  seed = 1111;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Christkindlesmarkt in Kempten">
  <defs>
    <linearGradient id="d11sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1236" /><stop offset=".6" stop-color="#2c2f6a" /><stop offset="1" stop-color="#6a4a7a" /></linearGradient>
    <linearGradient id="d11ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c4e0" /><stop offset=".4" stop-color="#d4dcf0" /><stop offset="1" stop-color="#9aa6cc" /></linearGradient>
    <linearGradient id="d11wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0" /><stop offset="1" stop-color="#4a4a7a" stop-opacity=".4" /></linearGradient>
    <linearGradient id="d11booth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf6a" /><stop offset="1" stop-color="#c96a1c" /></linearGradient>
    <radialGradient id="d11moonGlow"><stop offset="0" stop-color="#fff6d5" stop-opacity=".45" /><stop offset="1" stop-color="#fff6d5" stop-opacity="0" /></radialGradient>
    <radialGradient id="d11warmGlow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".22" /><stop offset="1" stop-color="#ffd27a" stop-opacity="0" /></radialGradient>
    <radialGradient id="d11sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d11vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".5" /></radialGradient>
    <filter id="d11glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  </defs>
  ${sky()}
  ${alps()}
  ${basilica()}
  ${houses()}
  ${ground()}
  ${stringLights()}
  ${strollers()}
  ${tree()}
  ${stall(120, 250, '#7a1430', 'Allgäuer Krämerei')}
  ${kraemerGoods()}
  ${kasseSpot()}
  ${stall(420, 210, '#1d5a3a', 'Popcorn · Maroni')}
  ${maroniPan()}
  ${popcornSpot()}
  ${stall(1010, 220, '#2a4a8a', 'Schneekugeln')}
  ${globeShelf()}
  ${schneekugelSpot()}
  ${stall(1260, 220, '#7a3e1c', 'Filz &amp; Wolle')}
  ${feltGoods()}
  ${hausschuheSpot()}
  ${taubeSpot()}
  ${krippeSpot()}
  ${dackelSpot()}
  ${stempelSpot()}
  ${karussellSpot()}
  ${bankSpot()}
  ${snowfall()}
  <rect width="1600" height="900" fill="url(#d11vignette)" pointer-events="none" />
</svg>`;
}

export const DAY11 = {
  day: 11,
  title: 'Christkindlesmarkt in Kempten',
  intro: 'Vor der Basilika leuchtet ein riesiger Christbaum, aus den Buden duftet es nach Popcorn und Maroni, ' +
    'und das Kinderkarussell dreht unermüdlich seine Runden. Zwischen Krämerwaren, Schneekugeln und Filzpantoffeln ' +
    'haben die Marktwichtel sechs Geschenke und einen geheimen Brief versteckt – stöbere dich durch!',
  buildSvg,
  spots: [
    { id: 'kasse', kind: 'gift', giftId: 'kasse' },
    { id: 'popcorn', kind: 'gift', giftId: 'popcorn' },
    { id: 'schneekugel', kind: 'gift', giftId: 'schneekugel' },
    { id: 'hausschuhe', kind: 'gift', giftId: 'hausschuhe' },
    { id: 'stempel', kind: 'gift', giftId: 'apfelstempel' },
    { id: 'bank', kind: 'gift', giftId: 'laufschuhe' },
    { id: 'krippe', kind: 'message' },
    { id: 'karussell', kind: 'decoy', text: 'Hüa, hopp! Das Karussellpferd galoppiert schon seit 1987 im Kreis – und ist immer noch nicht angekommen. Geschenke trägt es keine, nur einen sehr stolzen Gesichtsausdruck.' },
    { id: 'dackel', kind: 'decoy', text: 'Der Dackel im Weihnachtspulli schaut dich mit Riesenaugen an. „Popcorn?“ Leider nein – und ein Geschenk hat er auch nicht. Nur Hunger.' },
    { id: 'taube', kind: 'decoy', text: 'Gurr! Die Taube mit Weihnachtsmütze hält Wache auf dem Budendach. Sie bewacht ausschließlich Brezelkrümel.' },
  ],
};
