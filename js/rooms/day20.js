// Tag 20 · Christkindlesmarkt in Ravensburg
// Winterabend in der Türmestadt: Oben auf dem Hügel leuchtet der weiße Mehlsack, mitten in der Altstadt ragt
// der Blaserturm mit seiner Galerie in den Sternenhimmel. Davor Marktbuden mit Lichterketten, ein dampfender
// Maronen-Ofen, ein nostalgisches Karussell, ein riesiger Christbaum – und ein Tubaspieler, der nicht ganz alleine ist.

let seed = 2020;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d20sparkle)" />
      <rect x="-18" y="-12" width="36" height="28" rx="3" fill="${c}" stroke="#0003" />
      <rect x="-21" y="-18" width="42" height="9" rx="2" fill="${c}" stroke="#0003" />
      <rect x="-3" y="-18" width="6" height="34" fill="${ribbon}" />
      <path d="M0 -18 C -14 -34 -22 -20 0 -18 C 14 -34 22 -20 0 -18" fill="none" stroke="${ribbon}" stroke-width="4" />
      <path class="glint" d="M-24 -30 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3z" fill="#fff" />
    </g>
  </g>`;

const scroll = (x, y, s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="38" fill="url(#d20sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1, c = '#fff8e8') =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="${c}" />`;

const BULBS = ['#ffd84d', '#ff6b5a', '#7fe0ff', '#9dff7a', '#ffb0f0'];

// Lichterkette als Durchhang zwischen zwei Punkten
function lights(x1, y1, x2, y2, sag = 40, n = 12, warm = false) {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag;
  let s = `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#1a1a22" stroke-width="1.6" fill="none" opacity=".8" />`;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    const c = warm ? '#ffe08a' : BULBS[i % BULBS.length];
    s += `<circle class="twinkle" style="--d:${f(r(0, 2.4))}s" cx="${f(x)}" cy="${f(y + 4)}" r="${warm ? 3.2 : 4}" fill="${c}" filter="url(#d20glow)" />`;
  }
  return s;
}

function defs() {
  return `
  <defs>
    <linearGradient id="d20sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1330" /><stop offset=".45" stop-color="#1e2c5c" />
      <stop offset=".75" stop-color="#3e3f72" /><stop offset="1" stop-color="#6a5280" />
    </linearGradient>
    <linearGradient id="d20hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dfe8f6" /><stop offset="1" stop-color="#8f9cc0" />
    </linearGradient>
    <linearGradient id="d20tower" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#c9d0e2" /><stop offset=".45" stop-color="#fbfcff" /><stop offset="1" stop-color="#9aa4c0" />
    </linearGradient>
    <linearGradient id="d20square" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b8c4dc" /><stop offset="1" stop-color="#eef3fb" />
    </linearGradient>
    <linearGradient id="d20wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a6234" /><stop offset="1" stop-color="#5e3618" />
    </linearGradient>
    <linearGradient id="d20copper" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8a3e1c" /><stop offset=".4" stop-color="#e08a4a" /><stop offset="1" stop-color="#7a3416" />
    </linearGradient>
    <linearGradient id="d20iron" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#1c1c22" /><stop offset=".45" stop-color="#4a4a56" /><stop offset="1" stop-color="#18181e" />
    </linearGradient>
    <radialGradient id="d20moon"><stop offset="0" stop-color="#fffbe8" /><stop offset=".5" stop-color="#fff3c8" stop-opacity=".3" /><stop offset="1" stop-color="#fff3c8" stop-opacity="0" /></radialGradient>
    <radialGradient id="d20warm"><stop offset="0" stop-color="#ffcf70" stop-opacity=".7" /><stop offset="1" stop-color="#ffb347" stop-opacity="0" /></radialGradient>
    <radialGradient id="d20ember"><stop offset="0" stop-color="#ffe080" /><stop offset=".5" stop-color="#ff7a1c" /><stop offset="1" stop-color="#7a1a08" /></radialGradient>
    <radialGradient id="d20sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d20vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#0a0c22" stop-opacity=".6" /></radialGradient>
    <pattern id="d20stripes" width="28" height="10" patternUnits="userSpaceOnUse">
      <rect width="14" height="10" fill="#c8102e" /><rect x="14" width="14" height="10" fill="#f8f2e4" />
    </pattern>
    <pattern id="d20greenstripes" width="28" height="10" patternUnits="userSpaceOnUse">
      <rect width="14" height="10" fill="#1f6a3e" /><rect x="14" width="14" height="10" fill="#f8f2e4" />
    </pattern>
    <filter id="d20glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d20soft"><feGaussianBlur stdDeviation="8" /></filter>
  </defs>`;
}

function sky() {
  let stars = '';
  for (let i = 0; i < 90; i++) stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 330))}" r="${f(r(0.6, 1.9))}" fill="#fff" opacity="${f(r(0.4, 0.95))}" />`;
  return `
  <rect width="1600" height="900" fill="url(#d20sky)" />
  ${stars}
  <circle cx="1430" cy="120" r="110" fill="url(#d20moon)" />
  <circle cx="1430" cy="120" r="36" fill="#fff8de" />
  <circle cx="1420" cy="112" r="6" fill="#eadfb8" /><circle cx="1442" cy="130" r="4" fill="#eadfb8" /><circle cx="1428" cy="136" r="3" fill="#eadfb8" />
  <path class="shooting" d="M1100 70 l-90 40" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0" />
  <g class="d20-cloud"><ellipse cx="520" cy="150" rx="120" ry="16" fill="#4a5488" opacity=".45" /><ellipse cx="560" cy="140" rx="60" ry="14" fill="#5a64a0" opacity=".4" /></g>`;
}

// Veitsburg-Hügel mit dem weißen Mehlsack
function hillAndMehlsack() {
  let trees = '';
  for (let i = 0; i < 16; i++) {
    const x = r(20, 520), y = 330 + Math.abs(x - 250) * 0.45 + r(10, 40), h = r(26, 44);
    trees += `<path d="M${f(x)} ${f(y - h)} L${f(x - h / 3)} ${f(y)} L${f(x + h / 3)} ${f(y)}Z" fill="#2a3c58" /><path d="M${f(x)} ${f(y - h)} L${f(x - h / 6)} ${f(y - h / 2)} L${f(x + h / 6)} ${f(y - h / 2)}Z" fill="#e8f0ff" opacity=".85" />`;
  }
  return `
  <path d="M0 400 C 80 360, 160 300, 250 290 C 340 296, 420 350, 560 430 L560 600 L0 600Z" fill="url(#d20hill)" opacity=".9" />
  <!-- Stadtmauer den Hügel hinauf -->
  <path d="M150 340 L250 300 L360 330" stroke="#8c94b4" stroke-width="10" fill="none" />
  <path d="M150 334 L250 294 L360 324" stroke="#eef4ff" stroke-width="4" fill="none" />
  <g>
    <rect x="226" y="150" width="58" height="160" fill="url(#d20tower)" />
    <ellipse cx="255" cy="150" rx="29" ry="7" fill="#eef2fa" />
    <path d="M226 150 Q 255 108 284 150Z" fill="#7a4a3a" />
    <path d="M232 146 Q 255 114 278 146" fill="none" stroke="#f4f8ff" stroke-width="4" opacity=".8" />
    <line x1="255" y1="118" x2="255" y2="100" stroke="#555" stroke-width="2" />
    <path d="M255 100 l12 4 l-12 4Z" fill="#c8102e" />
    <rect x="248" y="176" width="12" height="18" rx="6" fill="#ffd27a" class="d20-flicker" />
    <rect x="244" y="232" width="10" height="14" rx="5" fill="#3a3a52" />
    <rect x="262" y="262" width="10" height="14" rx="5" fill="#ffd27a" opacity=".85" />
    <rect x="226" y="198" width="58" height="4" fill="#b8c0d6" />
  </g>
  ${trees}`;
}

// Altstadthäuser mit Treppengiebeln und Fachwerk
function house(x, w, h, color, kind) {
  const base = 600, top = base - h;
  let s = `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${color}" stroke="#2a2440" stroke-width="2" />`;
  if (kind === 'step') {
    const steps = 4, sw = w / (steps * 2);
    let d = `M${x} ${top}`;
    for (let i = 0; i < steps; i++) d += ` L${f(x + sw * i)} ${f(top - 22 * (i + 1))} L${f(x + sw * (i + 1))} ${f(top - 22 * (i + 1))}`;
    for (let i = steps - 1; i >= 0; i--) d += ` L${f(x + w - sw * (i + 1))} ${f(top - 22 * (i + 1))} L${f(x + w - sw * i)} ${f(top - 22 * (i + 1))}`;
    d += ` L${x + w} ${top}Z`;
    s += `<path d="${d}" fill="${color}" stroke="#2a2440" stroke-width="2" />`;
    for (let i = 0; i < steps; i++) s += `<rect x="${f(x + sw * i)}" y="${f(top - 22 * (i + 1) - 4)}" width="${f(sw)}" height="5" rx="2" fill="#f4f8ff" /><rect x="${f(x + w - sw * (i + 1))}" y="${f(top - 22 * (i + 1) - 4)}" width="${f(sw)}" height="5" rx="2" fill="#f4f8ff" />`;
  } else {
    s += `<path d="M${x - 6} ${top} L${x + w / 2} ${top - w * 0.55} L${x + w + 6} ${top}Z" fill="#6a3a32" stroke="#2a2440" stroke-width="2" />`;
    s += `<path d="M${x - 2} ${top - 4} L${x + w / 2} ${top - w * 0.55 + 4} L${x + w + 2} ${top - 4}" stroke="#f4f8ff" stroke-width="7" fill="none" stroke-linejoin="round" />`;
    if (kind === 'fach') {
      for (let yy = top + 30; yy < base; yy += 46) s += `<line x1="${x}" y1="${yy}" x2="${x + w}" y2="${yy}" stroke="#4a2a1a" stroke-width="5" />`;
      for (let xx = x + 4; xx < x + w; xx += w / 4) s += `<line x1="${f(xx)}" y1="${top}" x2="${f(xx)}" y2="${base}" stroke="#4a2a1a" stroke-width="4" />`;
      s += `<path d="M${x} ${top + 30} L${x + w / 4} ${top + 76} M${x + w} ${top + 30} L${x + w * 0.75} ${top + 76}" stroke="#4a2a1a" stroke-width="4" />`;
    }
  }
  const cols = Math.max(2, Math.floor(w / 34));
  for (let row = 0; row < Math.floor((h - 40) / 46); row++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + (w / cols) * (c + 0.5) - 8, wy = top + 14 + row * 46;
      const lit = rnd() < 0.6;
      s += `<rect x="${f(wx)}" y="${f(wy)}" width="16" height="22" rx="2" fill="${lit ? '#ffd27a' : '#2c2c48'}" ${lit && rnd() < 0.3 ? `class="d20-flicker" style="animation-delay:-${f(r(0, 3))}s"` : ''} />`;
      if (lit) s += `<line x1="${f(wx + 8)}" y1="${f(wy)}" x2="${f(wx + 8)}" y2="${f(wy + 22)}" stroke="#7a4a2a" stroke-width="1.5" /><rect x="${f(wx - 2)}" y="${f(wy + 21)}" width="20" height="3" fill="#f4f8ff" />`;
    }
  }
  return s;
}

function town() {
  return `
  <g>
    ${house(430, 110, 190, '#d8b878', 'step')}
    ${house(540, 96, 230, '#c98a80', 'gable')}
    ${house(636, 120, 170, '#e8dcc0', 'fach')}
    ${house(900, 120, 210, '#9ab0a0', 'step')}
    ${house(1020, 100, 180, '#e2c48a', 'fach')}
    ${house(1120, 130, 240, '#c47a6a', 'step')}
    ${house(1250, 110, 200, '#ece4d0', 'fach')}
    ${house(1360, 120, 230, '#b8a0c0', 'gable')}
    ${house(1480, 130, 190, '#d8b878', 'step')}
    <!-- Lichterketten über dem Platz -->
    ${lights(430, 430, 760, 410, 60, 14)}
    ${lights(880, 400, 1250, 420, 70, 16)}
    ${lights(1250, 420, 1600, 400, 50, 14)}
    ${lights(0, 470, 430, 430, 50, 12, true)}
  </g>`;
}

// Blaserturm mit Galerie, Turmuhr und Laterne
function blaserturm() {
  let notes = '';
  [0, 1.3, 2.6].forEach((d, i) => { notes += `<text class="d20-note" style="--d:${d}s" x="${742 - i * 8}" y="200" font-size="20" fill="#ffe8a0">${i % 2 ? '♫' : '♪'}</text>`; });
  return `
  <g>
    <rect x="760" y="300" width="120" height="300" fill="#d8c8a8" stroke="#2a2440" stroke-width="2" />
    <rect x="760" y="300" width="18" height="300" fill="#000" opacity=".12" />
    <rect x="770" y="226" width="100" height="78" fill="#e4d6b8" stroke="#2a2440" stroke-width="2" />
    <!-- Galerie -->
    <rect x="752" y="214" width="136" height="14" fill="#5a4a3a" />
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${756 + i * 11}" y="196" width="4" height="18" fill="#5a4a3a" />`).join('')}
    <rect x="752" y="192" width="136" height="6" fill="#5a4a3a" />
    <rect x="752" y="188" width="136" height="5" rx="2" fill="#f4f8ff" />
    <!-- Laterne und Haube -->
    <rect x="786" y="150" width="68" height="44" fill="#e4d6b8" stroke="#2a2440" stroke-width="2" />
    <rect x="800" y="160" width="12" height="22" rx="6" fill="#ffd27a" class="d20-flicker" />
    <rect x="828" y="160" width="12" height="22" rx="6" fill="#ffd27a" class="d20-flicker" style="animation-delay:-1.4s" />
    <path d="M780 152 Q 820 90 860 152Z" fill="#3e6a5a" stroke="#2a2440" stroke-width="2" />
    <path d="M790 146 Q 820 102 850 146" stroke="#f4f8ff" stroke-width="5" fill="none" opacity=".85" />
    <rect x="812" y="96" width="16" height="22" fill="#3e6a5a" />
    <line x1="820" y1="96" x2="820" y2="70" stroke="#c7962a" stroke-width="3" />
    <circle cx="820" cy="80" r="5" fill="#e5b33a" />
    <path class="twinkle" style="--d:.4s" d="M820 56 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z" fill="#fff4b0" filter="url(#d20glow)" />
    <!-- Turmbläser auf der Galerie -->
    <g transform="translate(770 190)">
      <circle cx="0" cy="-16" r="7" fill="#f2c9a0" />
      <path d="M-7 -20 q 7 -12 14 0Z" fill="#c8102e" /><circle cx="0" cy="-30" r="3" fill="#fff" />
      <rect x="-6" y="-10" width="12" height="12" fill="#2a3a6a" />
      <path d="M4 -16 l-22 -6 l-4 -6 l0 16 l4 -4Z" fill="#e5b33a" />
    </g>
    ${notes}
    <!-- Turmuhr -->
    <circle cx="820" cy="350" r="30" fill="#2a3a5a" stroke="#c7962a" stroke-width="4" />
    ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<circle cx="${f(820 + Math.sin(a) * 23)}" cy="${f(350 - Math.cos(a) * 23)}" r="2" fill="#e5b33a" />`; }).join('')}
    <line x1="820" y1="350" x2="820" y2="332" stroke="#e5b33a" stroke-width="3" stroke-linecap="round" />
    <line x1="820" y1="350" x2="834" y2="356" stroke="#e5b33a" stroke-width="3" stroke-linecap="round" />
    <rect x="806" y="410" width="28" height="40" rx="14" fill="#2c2c48" />
    <rect x="806" y="480" width="28" height="40" rx="14" fill="#ffd27a" opacity=".9" />
    <!-- Kranz am Turm -->
    <circle cx="820" cy="440" r="0" />
  </g>`;
}

// Fensterladen in der Turmstube – Spot
function turmSpot() {
  return `
  <g class="spot" data-spot="turm">
    <rect x="790" y="232" width="62" height="66" fill="transparent" />
    <rect x="800" y="240" width="40" height="52" rx="4" fill="#3a2a1a" />
    ${giftBox(820, 272, '#2b6cb0', '#ffd34d', 0.75)}
    <g class="mover mover-d20shutter">
      <rect x="800" y="240" width="40" height="52" rx="4" fill="#2f5a4a" stroke="#1a3028" stroke-width="2" />
      <path d="M804 248 h32 M804 258 h32 M804 268 h32 M804 278 h32" stroke="#1a3028" stroke-width="2" />
      <circle cx="834" cy="266" r="2.5" fill="#e5b33a" />
    </g>
    <!-- Ein goldenes Schleifenende lugt unter dem Laden hervor -->
    <path d="M824 292 q 4 8 -2 14 l6 0 q 2 -8 -2 -14Z" fill="#ffd34d" />
    ${glitter(842, 296, 0.7, 0.7)}
  </g>`;
}

function stall(x, w, label, roof = 'url(#d20stripes)') {
  const cx = x + w / 2;
  return `
    <rect x="${x + 6}" y="520" width="${w - 12}" height="180" fill="#3a2414" />
    <rect x="${x + 14}" y="528" width="${w - 28}" height="90" fill="#ffcf7a" opacity=".22" />
    <rect x="${x}" y="620" width="${w}" height="80" fill="url(#d20wood)" stroke="#3a2414" stroke-width="2" />
    ${Array.from({ length: Math.floor(w / 26) }, (_, i) => `<line x1="${x + 13 + i * 26}" y1="622" x2="${x + 13 + i * 26}" y2="698" stroke="#3a2414" stroke-width="1.5" opacity=".6" />`).join('')}
    <rect x="${x - 4}" y="612" width="${w + 8}" height="12" rx="2" fill="#7a4a24" />
    <rect x="${x}" y="510" width="10" height="190" fill="#5e3618" /><rect x="${x + w - 10}" y="510" width="10" height="190" fill="#5e3618" />
    <path d="M${x - 24} 516 L${cx} 440 L${x + w + 24} 516Z" fill="#6a3a1e" stroke="#3a2414" stroke-width="2" />
    <path d="M${x - 24} 516 L${cx} 440 L${x + w + 24} 516" stroke="#f4f8ff" stroke-width="12" fill="none" stroke-linejoin="round" />
    <path d="M${x - 20} 516 h${w + 40} v14 ${Array.from({ length: Math.ceil((w + 40) / 20) }, () => 'q -5 8 -10 0 q -5 8 -10 0').join(' ')}" fill="${roof}" />
    <rect x="${cx - 70}" y="476" width="140" height="30" rx="6" fill="#f3e3bf" stroke="#7a4a24" stroke-width="2" />
    <text x="${cx}" y="497" font-family="Georgia, serif" font-size="17" font-weight="bold" text-anchor="middle" fill="#7a1a1a">${label}</text>
    ${lights(x - 20, 532, x + w + 20, 532, 16, 10, true)}
    <path d="M${x - 24} 516 q 10 10 18 0 q 10 12 22 2" fill="#f4f8ff" />`;
}

// Maronenstand links
function maroniStall() {
  let cones = '';
  for (let i = 0; i < 5; i++) {
    const x = 130 + i * 34;
    cones += `<path d="M${x} 612 l-12 -30 l24 0Z" fill="#f3e3bf" stroke="#b79a62" /><circle cx="${x - 5}" cy="582" r="5" fill="#7a3a1a" /><circle cx="${x + 5}" cy="580" r="5" fill="#8a4a24" />`;
  }
  return `
  <g>
    <circle cx="230" cy="600" r="160" fill="url(#d20warm)" opacity=".6" />
    ${stall(110, 220, 'Heiße Maroni')}
    ${cones}
    <!-- Verkäufer mit Pudelmütze -->
    <g transform="translate(230 590)">
      <circle cx="0" cy="-30" r="14" fill="#f2c9a0" />
      <path d="M-14 -34 q 14 -26 28 0Z" fill="#1f6a3e" /><circle cx="0" cy="-54" r="6" fill="#fff" />
      <circle cx="-5" cy="-30" r="1.8" fill="#222" /><circle cx="5" cy="-30" r="1.8" fill="#222" />
      <path d="M-5 -22 q 5 4 10 0" stroke="#7a2a1a" stroke-width="2" fill="none" />
      <circle cx="-9" cy="-25" r="3" fill="#ff8a8a" opacity=".6" /><circle cx="9" cy="-25" r="3" fill="#ff8a8a" opacity=".6" />
      <rect x="-18" y="-16" width="36" height="30" rx="6" fill="#8a2a2a" />
      <path d="M-18 -12 h36" stroke="#fff" stroke-width="5" stroke-dasharray="6 4" />
    </g>
  </g>`;
}

// Maronenofen – Spot
function ofenSpot() {
  return `
  <g class="spot" data-spot="ofen">
    <rect x="324" y="560" width="86" height="150" fill="transparent" />
    <circle class="smoke" cx="378" cy="500" r="9" fill="#c8cede" opacity=".55" />
    <circle class="smoke" style="animation-delay:-1.2s" cx="372" cy="506" r="7" fill="#c8cede" opacity=".5" />
    <rect x="372" y="510" width="12" height="70" fill="#2a2a30" />
    <rect x="368" y="506" width="20" height="8" rx="2" fill="#3a3a44" />
    <rect x="336" y="576" width="64" height="110" rx="10" fill="url(#d20iron)" stroke="#111" stroke-width="2" />
    <ellipse cx="368" cy="578" rx="40" ry="10" fill="#3a3a44" />
    <ellipse cx="368" cy="576" rx="30" ry="6" fill="#1a1a1e" />
    ${[350, 362, 374, 386].map((x, i) => `<circle cx="${x}" cy="${574 - (i % 2) * 2}" r="4.5" fill="#7a3a1a" />`).join('')}
    <rect x="340" y="684" width="8" height="18" fill="#2a2a30" /><rect x="388" y="684" width="8" height="18" fill="#2a2a30" />
    <rect x="346" y="626" width="44" height="40" rx="4" fill="url(#d20ember)" />
    <circle class="ember" cx="358" cy="640" r="2" fill="#ffd34d" /><circle class="ember e2" cx="376" cy="636" r="2" fill="#ffd34d" />
    ${giftBox(368, 646, '#1f6a3e', '#ffd34d', 0.7)}
    <g class="mover mover-d20ovendoor">
      <rect x="344" y="624" width="48" height="44" rx="4" fill="#2a2a30" stroke="#111" stroke-width="2" />
      <path d="M350 634 h36 M350 644 h36 M350 654 h36" stroke="#ff8a3c" stroke-width="2" opacity=".75" />
      <circle cx="386" cy="646" r="3" fill="#c7962a" />
    </g>
    <path d="M340 600 q 28 6 56 0" stroke="#666" stroke-width="2" fill="none" />
  </g>`;
}

// Christkind-Briefkasten – Brief
function briefkastenSpot() {
  return `
  <g class="spot" data-spot="briefkasten">
    <rect x="116" y="692" width="96" height="128" fill="transparent" />
    <rect x="158" y="760" width="12" height="60" fill="#3a3a44" />
    <ellipse cx="164" cy="818" rx="26" ry="5" fill="#000" opacity=".25" />
    <rect x="126" y="702" width="76" height="66" rx="10" fill="#e0b020" stroke="#8a6a10" stroke-width="3" />
    <path d="M126 714 q 38 -26 76 0" fill="#f0c840" />
    <path d="M128 708 q 36 -18 72 0" stroke="#f4f8ff" stroke-width="6" fill="none" stroke-linecap="round" />
    <path d="M146 742 h36" stroke="#c8102e" stroke-width="2" /><text x="164" y="758" font-family="Georgia, serif" font-size="11" text-anchor="middle" fill="#6a1a1a" font-weight="bold">ans Christkind</text>
    <rect x="136" y="722" width="56" height="12" rx="3" fill="#2a2a1a" />
    ${scroll(164, 726, 0.7)}
    <g class="mover mover-d20flap">
      <rect x="134" y="718" width="60" height="16" rx="4" fill="#c89810" stroke="#8a6a10" stroke-width="2" />
      <circle cx="164" cy="726" r="2.5" fill="#6a4a08" />
    </g>
    <!-- Ein Zettelzipfel ragt aus dem Schlitz -->
    <path d="M178 718 l8 -8 l4 6 l-6 4Z" fill="#f3e3bf" stroke="#b79a62" />
    ${glitter(198, 704, 1.4, 0.7)}
  </g>`;
}

// Karussell – Ablenkung
function karussellSpot() {
  const horse = (x, y, c, d) => `
    <g transform="translate(${x} ${y})">
      <line x1="0" y1="-110" x2="0" y2="30" stroke="#e5b33a" stroke-width="4" />
      <g class="d20-bob" style="animation-delay:-${d}s">
        <ellipse cx="0" cy="0" rx="26" ry="12" fill="${c}" stroke="#5a3a2a" stroke-width="2" />
        <path d="M18 -6 L30 -28 L40 -24 L28 2Z" fill="${c}" stroke="#5a3a2a" stroke-width="2" />
        <ellipse cx="38" cy="-26" rx="10" ry="6" transform="rotate(25 38 -26)" fill="${c}" stroke="#5a3a2a" stroke-width="2" />
        <path d="M20 -10 L30 -30 L24 -30 L14 -10Z" fill="#c8102e" />
        <path d="M-16 8 l-6 18 M-8 10 l-2 18 M10 10 l4 18 M18 8 l8 16" stroke="${c}" stroke-width="5" stroke-linecap="round" />
        <path d="M-26 -4 q -12 8 -6 22" stroke="#c8102e" stroke-width="5" fill="none" stroke-linecap="round" />
        <rect x="-10" y="-14" width="18" height="6" rx="2" fill="#2b6cb0" />
      </g>
    </g>`;
  let bulbs = '';
  for (let i = 0; i < 14; i++) bulbs += `<circle class="twinkle" style="--d:${f(i * 0.15)}s" cx="${432 + i * 20}" cy="532" r="4" fill="${BULBS[i % BULBS.length]}" filter="url(#d20glow)" />`;
  return `
  <g class="spot decoy" data-spot="karussell">
    <circle cx="560" cy="600" r="170" fill="url(#d20warm)" opacity=".55" pointer-events="none" />
    <ellipse cx="560" cy="712" rx="148" ry="22" fill="#5a3a2a" />
    <ellipse cx="560" cy="704" rx="140" ry="18" fill="#a06a3a" />
    <rect x="552" y="470" width="16" height="236" fill="#e5b33a" />
    ${horse(470, 640, '#f8f2e4', 0)}
    ${horse(640, 640, '#e8d0a8', 1)}
    ${horse(560, 655, '#d0d8f0', 2)}
    <path d="M416 528 L560 430 L704 528Z" fill="url(#d20stripes)" stroke="#7a1a1a" stroke-width="2" />
    <path d="M420 524 L560 434 L700 524" stroke="#f4f8ff" stroke-width="8" fill="none" opacity=".9" stroke-linejoin="round" />
    <rect x="414" y="524" width="292" height="20" fill="#c8102e" stroke="#7a1a1a" stroke-width="2" />
    ${bulbs}
    <path d="M414 544 ${Array.from({ length: 13 }, () => 'q 11 14 22.5 0').join(' ')}" fill="#e5b33a" />
    <circle cx="560" cy="426" r="8" fill="#e5b33a" />
    <path d="M560 418 v-22" stroke="#555" stroke-width="2" /><path d="M560 396 l16 5 l-16 5Z" fill="#1f6a3e" />
  </g>`;
}

// Lebkuchenstand mit großem Herz – Spot
function lebkuchenStall() {
  const heart = (x, y, s, txt, c = '#8a4a24') => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <g class="d20-sway">
        <path d="M0 -30 L0 -16" stroke="#c8102e" stroke-width="2" />
        <path d="M0 26 C -40 0, -36 -22, -18 -22 C -8 -22, 0 -14, 0 -8 C 0 -14, 8 -22, 18 -22 C 36 -22, 40 0, 0 26Z" fill="${c}" />
        <path d="M0 20 C -32 0, -30 -16, -18 -16 C -8 -16, 0 -8, 0 -2 C 0 -8, 8 -16, 18 -16 C 30 -16, 32 0, 0 20Z" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 3" />
        <text x="0" y="2" font-family="Georgia, serif" font-size="7" text-anchor="middle" fill="#fff">${txt}</text>
      </g>
    </g>`;
  return `
  <g>
    ${stall(700, 220, 'Lebkuchen', 'url(#d20greenstripes)')}
    ${heart(724, 560, 1, 'Schatzi', '#a0562a')}
    ${heart(896, 560, 1, 'Servus', '#7a3a1a')}
    <!-- Lebkuchen auf der Theke -->
    ${[730, 760, 790, 850, 880].map((x, i) => `<circle cx="${x}" cy="606" r="11" fill="${i % 2 ? '#9a5a2a' : '#7a4220'}" /><circle cx="${x}" cy="606" r="7" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 2" />`).join('')}
  </g>`;
}

function lebkuchenSpot() {
  return `
  <g class="spot" data-spot="lebkuchen">
    <rect x="766" y="520" width="88" height="96" fill="transparent" />
    ${giftBox(810, 586, '#c8102e', '#fff', 0.75)}
    <line x1="810" y1="520" x2="810" y2="536" stroke="#c8102e" stroke-width="2.5" />
    <g class="mover mover-d20heart">
      <g class="d20-sway" style="animation-delay:-.8s">
        <path d="M810 612 C 756 578, 762 540, 786 540 C 800 540, 810 550, 810 560 C 810 550, 820 540, 834 540 C 858 540, 864 578, 810 612Z" fill="#9a4a20" stroke="#5a2a10" stroke-width="2" />
        <path d="M810 602 C 766 576, 770 548, 786 548 C 798 548, 810 558, 810 566 C 810 558, 822 548, 834 548 C 850 548, 854 576, 810 602Z" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 3" />
        <text x="810" y="580" font-family="Georgia, serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#fff">Frohes</text>
        <text x="810" y="593" font-family="Georgia, serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#fff">Fest</text>
        <circle cx="790" cy="560" r="3" fill="#ff6b8a" /><circle cx="830" cy="560" r="3" fill="#7fe0ff" />
      </g>
    </g>
    ${glitter(854, 606, 0.3, 0.7)}
  </g>`;
}

// Tubaspieler – Ablenkung
function blaeserSpot() {
  return `
  <g class="spot decoy" data-spot="blaeser">
    <rect x="660" y="680" width="110" height="140" fill="transparent" />
    <ellipse cx="712" cy="816" rx="44" ry="7" fill="#000" opacity=".25" />
    <rect x="696" y="760" width="12" height="54" fill="#2a2a3a" /><rect x="714" y="760" width="12" height="54" fill="#2a2a3a" />
    <rect x="690" y="712" width="44" height="56" rx="8" fill="#2a5a3a" />
    <path d="M690 730 h44" stroke="#e5b33a" stroke-width="3" />
    <circle cx="712" cy="696" r="16" fill="#f2c9a0" />
    <ellipse cx="712" cy="704" rx="6" ry="6" fill="#ff9a8a" class="d20-puff" />
    <path d="M694 692 q 18 -26 36 0Z" fill="#3a3a2a" /><rect x="692" y="688" width="40" height="6" rx="2" fill="#2a2a1a" />
    <path d="M702 690 l-4 -12 l8 8Z" fill="#6aa060" />
    <circle cx="706" cy="694" r="1.8" fill="#222" /><circle cx="718" cy="694" r="1.8" fill="#222" />
    <!-- Tuba -->
    <g>
      <ellipse cx="740" cy="760" rx="16" ry="30" fill="#d8a830" stroke="#8a6a10" stroke-width="2" />
      <path d="M740 730 C 760 710, 760 690, 752 676" stroke="#d8a830" stroke-width="14" fill="none" />
      <ellipse cx="752" cy="672" rx="22" ry="8" fill="#f0c840" stroke="#8a6a10" stroke-width="2" />
      <ellipse cx="752" cy="672" rx="15" ry="5" fill="#5a4010" />
      <path d="M722 708 q 8 2 14 16" stroke="#d8a830" stroke-width="4" fill="none" />
    </g>
    <!-- Spatz guckt aus der Tuba -->
    <g class="d20-peek">
      <ellipse cx="752" cy="664" rx="8" ry="7" fill="#8a6a4a" />
      <circle cx="755" cy="661" r="1.6" fill="#111" /><path d="M759 664 l6 1 l-6 2Z" fill="#e5a030" />
    </g>
    <text class="d20-note" style="--d:.6s" x="770" y="660" font-size="22" fill="#ffe8a0">♪</text>
  </g>`;
}

// Riesiger Christbaum
function christbaum() {
  let balls = '', candles = '';
  const layers = [[700, 170], [640, 140], [580, 115], [520, 90], [460, 66], [400, 44]];
  let tree = '';
  layers.forEach(([y, w], i) => {
    tree += `<path d="M1180 ${y - 90} L${1180 - w} ${y} Q 1180 ${y + 16} ${1180 + w} ${y}Z" fill="${i % 2 ? '#1f5a36' : '#246a3e'}" stroke="#123a22" stroke-width="2" />`;
    tree += `<path d="M${1180 - w + 6} ${y - 4} Q 1180 ${y + 12} ${1180 + w - 6} ${y - 4}" stroke="#f4f8ff" stroke-width="6" fill="none" opacity=".8" stroke-linecap="round" />`;
    for (let k = 0; k < 3 + i % 2; k++) {
      const t = (k + 0.5) / (3 + i % 2), bx = 1180 - w * 0.85 + t * w * 1.7, by = y - 14 - Math.abs(t - 0.5) * 10;
      balls += `<circle cx="${f(bx)}" cy="${f(by)}" r="7" fill="${['#c8102e', '#e5b33a', '#2b6cb0', '#d04aa0'][(i + k) % 4]}" /><circle cx="${f(bx - 2)}" cy="${f(by - 2)}" r="2" fill="#fff" opacity=".7" />`;
      candles += `<circle class="twinkle" style="--d:${f(r(0, 2))}s" cx="${f(bx + 16)}" cy="${f(by - 20)}" r="3.4" fill="#ffe08a" filter="url(#d20glow)" />`;
    }
  });
  return `
  <g>
    <circle cx="1180" cy="520" r="230" fill="url(#d20warm)" opacity=".45" />
    <rect x="1166" y="690" width="28" height="34" fill="#5a3418" />
    ${tree}
    ${balls}
    ${candles}
    <g class="glow-pulse"><path d="M1180 262 l8 18 l20 2 l-15 13 l5 20 l-18 -11 l-18 11 l5 -20 l-15 -13 l20 -2z" fill="#ffd84d" stroke="#e5a020" stroke-width="2" filter="url(#d20glow)" /></g>
  </g>`;
}

// Schneewehe unterm Christbaum – Spot
function baumSpot() {
  return `
  <g class="spot" data-spot="baum">
    <rect x="1110" y="676" width="128" height="72" fill="transparent" />
    ${giftBox(1172, 710, '#d04aa0', '#fff', 0.8)}
    <g class="mover mover-d20drift">
      <path d="M1112 742 C 1118 700, 1150 690, 1176 698 C 1200 688, 1232 700, 1236 742Z" fill="#eef4fd" />
      <path d="M1124 730 q 24 -16 50 -6 q 30 -10 50 6" stroke="#fff" stroke-width="4" fill="none" opacity=".8" />
    </g>
    <!-- rosa Schleifenzipfel lugt aus der Wehe -->
    <path d="M1180 698 q -6 -12 4 -16 q 2 8 6 14Z" fill="#d04aa0" />
    ${glitter(1196, 692, 1.1, 0.7)}
  </g>`;
}

// Glühwein- und Punschstand rechts
function punschStall() {
  let mugs = '';
  for (let i = 0; i < 4; i++) {
    const x = 1398 + i * 26;
    mugs += `<rect x="${x}" y="594" width="16" height="18" rx="3" fill="${i % 2 ? '#c8102e' : '#f4f0e6'}" /><path d="M${x + 16} 598 q 6 0 6 5 q 0 5 -6 5" stroke="${i % 2 ? '#c8102e' : '#f4f0e6'}" stroke-width="3" fill="none" />`;
  }
  return `
  <g>
    ${stall(1290, 260, 'Punsch & Glühwein')}
    ${mugs}
    <g transform="translate(1320 590)">
      <circle cx="0" cy="-30" r="14" fill="#f2c9a0" />
      <path d="M-15 -34 q 15 -24 30 0Z" fill="#c8102e" /><path d="M15 -34 q 10 -2 12 12" stroke="#c8102e" stroke-width="6" fill="none" /><circle cx="27" cy="-20" r="5" fill="#fff" />
      <rect x="-15" y="-36" width="30" height="5" rx="2" fill="#fff" />
      <path d="M-6 -30 q 2 2 4 0 M2 -30 q 2 2 4 0" stroke="#222" stroke-width="1.8" fill="none" />
      <path d="M-5 -22 q 5 4 10 0" stroke="#7a2a1a" stroke-width="2" fill="none" />
      <rect x="-18" y="-16" width="36" height="30" rx="6" fill="#2b4a8a" />
    </g>
  </g>`;
}

// Kupferkessel mit Deckel – Spot
function punschSpot() {
  return `
  <g class="spot" data-spot="punsch">
    <rect x="1340" y="520" width="80" height="100" fill="transparent" />
    <path class="steam" d="M1372 538 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".5" />
    <path class="steam s2" d="M1386 540 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".5" />
    <path d="M1346 566 Q 1344 612 1380 614 Q 1416 612 1414 566Z" fill="url(#d20copper)" stroke="#5a2a10" stroke-width="2" />
    <ellipse cx="1380" cy="566" rx="34" ry="8" fill="#5a1020" />
    <path d="M1346 576 q -10 0 -10 10 M1414 576 q 10 0 10 10" stroke="#5a2a10" stroke-width="3" fill="none" />
    ${giftBox(1380, 566, '#e5b33a', '#c8102e', 0.75)}
    <g class="mover mover-d20lid">
      <ellipse cx="1380" cy="562" rx="37" ry="10" fill="url(#d20copper)" stroke="#5a2a10" stroke-width="2" />
      <path d="M1380 552 v-8" stroke="#5a2a10" stroke-width="4" /><circle cx="1380" cy="542" r="5" fill="#e5b33a" stroke="#5a2a10" />
    </g>
    <text x="1380" y="604" font-family="Georgia, serif" font-size="10" text-anchor="middle" fill="#fff4d0">Kinderpunsch</text>
  </g>`;
}

// Schneemann mit Taube – Ablenkung
function schneemannSpot() {
  return `
  <g class="spot decoy" data-spot="schneemann">
    <rect x="910" y="640" width="110" height="180" fill="transparent" />
    <ellipse cx="964" cy="814" rx="50" ry="8" fill="#000" opacity=".2" />
    <circle cx="964" cy="776" r="40" fill="#f4f8ff" stroke="#c8d4ea" stroke-width="2" />
    <circle cx="964" cy="718" r="29" fill="#f8fbff" stroke="#c8d4ea" stroke-width="2" />
    <circle cx="964" cy="672" r="21" fill="#fff" stroke="#c8d4ea" stroke-width="2" />
    <circle cx="957" cy="668" r="2.5" fill="#222" /><circle cx="971" cy="668" r="2.5" fill="#222" />
    <path d="M964 674 l18 4 l-18 3Z" fill="#f08a2a" />
    <path d="M954 682 q 10 6 20 0" stroke="#222" stroke-width="2" fill="none" stroke-dasharray="2 3" />
    <path d="M940 692 q 24 10 48 0 l2 10 q -26 10 -52 0Z" fill="#c8102e" /><path d="M978 698 l6 26 l8 -2 l-6 -24Z" fill="#c8102e" />
    <circle cx="964" cy="712" r="3" fill="#222" /><circle cx="964" cy="728" r="3" fill="#222" /><circle cx="964" cy="766" r="3" fill="#222" />
    <path d="M936 712 l-28 -20 M992 712 l28 -24 M1020 688 l6 -8 M1020 688 l9 0" stroke="#5a3418" stroke-width="4" stroke-linecap="round" />
    <!-- Taube als Mütze -->
    <g class="d20-coo">
      <ellipse cx="964" cy="646" rx="18" ry="10" fill="#9aa0b4" />
      <circle cx="978" cy="640" r="7" fill="#8a90a8" /><circle cx="980" cy="638" r="1.5" fill="#111" />
      <path d="M985 640 l6 2 l-6 2Z" fill="#e5a030" />
      <path d="M950 644 l-12 -4 l4 8Z" fill="#7a8098" />
      <path d="M972 646 q 4 4 8 0" stroke="#6ac0a0" stroke-width="2" fill="none" />
    </g>
  </g>`;
}

// Holzspielzeug-Kiste – Spot
function kisteSpot() {
  return `
  <g class="spot" data-spot="kiste">
    <rect x="1370" y="680" width="112" height="140" fill="transparent" />
    <ellipse cx="1426" cy="808" rx="56" ry="7" fill="#000" opacity=".22" />
    <!-- Schaukelpferdchen daneben -->
    <g transform="translate(1458 760)">
      <path d="M-20 40 q 20 10 40 0" stroke="#7a3a1a" stroke-width="5" fill="none" />
      <path d="M-12 38 l4 -20 M12 38 l-4 -20" stroke="#7a3a1a" stroke-width="4" />
      <ellipse cx="0" cy="12" rx="16" ry="8" fill="#e8d0a8" />
      <path d="M10 8 l10 -16 l8 4 l-8 14Z" fill="#e8d0a8" /><path d="M10 6 l8 -14 l-4 -2 l-8 14Z" fill="#c8102e" />
    </g>
    <rect x="1376" y="736" width="92" height="66" rx="4" fill="url(#d20wood)" stroke="#3a2414" stroke-width="2" />
    <rect x="1376" y="756" width="92" height="6" fill="#c8102e" />
    <text x="1422" y="788" font-family="Georgia, serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#ffe8a0">Spielzeug</text>
    <rect x="1380" y="726" width="84" height="12" fill="#2a1608" />
    ${giftBox(1422, 726, '#2b8a5a', '#ffd34d', 0.75)}
    <g class="mover mover-d20chestlid">
      <path d="M1372 738 L1372 720 Q 1422 696 1472 720 L1472 738Z" fill="#8a5a2a" stroke="#3a2414" stroke-width="2" />
      <path d="M1376 722 Q 1422 700 1468 722" stroke="#f4f8ff" stroke-width="6" fill="none" stroke-linecap="round" />
      <rect x="1416" y="728" width="12" height="10" rx="2" fill="#e5b33a" />
    </g>
    <!-- Bauklotz ist herausgepurzelt -->
    <rect x="1384" y="790" width="16" height="16" fill="#2b6cb0" transform="rotate(14 1392 798)" />
    <text x="1392" y="803" font-size="10" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
    ${glitter(1466, 712, 0.9, 0.7)}
  </g>`;
}

function square() {
  let cobbles = '';
  for (let row = 0; row < 10; row++) {
    const y = 712 + row * row * 1.6 + row * 14;
    for (let x = -20 + (row % 2) * 18; x < 1620; x += 36 + row * 2) {
      cobbles += `<ellipse cx="${f(x + r(-3, 3))}" cy="${f(y)}" rx="${f(14 + row)}" ry="${f(4 + row * 0.6)}" fill="#a8b4cc" opacity="${f(r(0.25, 0.5))}" />`;
    }
  }
  return `
  <rect x="0" y="600" width="1600" height="300" fill="url(#d20square)" />
  ${cobbles}
  <!-- Schneeränder und Fußspuren -->
  <path d="M0 860 C 200 840, 380 870, 600 850 S 1100 870, 1600 846 V900 H0Z" fill="#f4f8ff" />
  ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${560 + i * 42}" cy="${848 - (i % 2) * 10}" rx="5" ry="8" fill="#b8c4dc" opacity=".7" transform="rotate(70 ${560 + i * 42} ${848 - (i % 2) * 10})" />`).join('')}`;
}

// Laternen am Platz
function lamps() {
  const lamp = (x) => `
    <rect x="${x - 4}" y="470" width="8" height="240" fill="#1a1a22" />
    <circle cx="${x}" cy="460" r="40" fill="url(#d20warm)" />
    <path d="M${x - 14} 444 h28 l-4 26 h-20Z" fill="#ffe7a0" stroke="#1a1a22" stroke-width="3" class="d20-flicker" />
    <path d="M${x - 18} 444 L${x} 430 L${x + 18} 444Z" fill="#1a1a22" />
    <path d="M${x - 16} 440 L${x} 428 L${x + 16} 440" stroke="#f4f8ff" stroke-width="4" fill="none" />
    <path d="M${x - 10} 560 q 10 -14 20 0 q -10 8 -20 0Z" fill="#1f5a36" /><circle cx="${x}" cy="564" r="4" fill="#c8102e" />`;
  return `<g>${lamp(60)}${lamp(975)}</g>`;
}

function foreground() {
  let snow = '';
  for (let i = 0; i < 70; i++) snow += `<circle class="d20-snow" style="--d:${f(r(0, 14))}s;--t:${f(r(10, 18))}s;--x:${f(r(-50, 50))}px" cx="${f(r(0, 1600))}" cy="${f(r(-30, 0))}" r="${f(r(1, 2.8))}" fill="#fff" opacity="${f(r(0.45, 0.95))}" />`;
  let sparkles = '';
  for (let i = 0; i < 16; i++) sparkles += glitter(f(r(40, 1560)), f(r(850, 890)), f(r(0, 3)), r(0.4, 0.8));
  return `
  <g pointer-events="none">
    ${sparkles}
    ${snow}
  </g>`;
}

function buildSvg() {
  seed = 2020;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Christkindlesmarkt in Ravensburg bei Nacht">
  ${defs()}
  ${sky()}
  ${hillAndMehlsack()}
  ${town()}
  ${blaserturm()}
  ${turmSpot()}
  ${square()}
  ${lamps()}
  ${maroniStall()}
  ${ofenSpot()}
  ${karussellSpot()}
  ${lebkuchenStall()}
  ${lebkuchenSpot()}
  ${christbaum()}
  ${baumSpot()}
  ${punschStall()}
  ${punschSpot()}
  ${briefkastenSpot()}
  ${blaeserSpot()}
  ${schneemannSpot()}
  ${kisteSpot()}
  ${foreground()}
  <rect width="1600" height="900" fill="url(#d20vignette)" pointer-events="none" />
</svg>`;
}

export const DAY20 = {
  day: 20,
  title: 'Christkindlesmarkt in Ravensburg',
  intro: 'Heute geht es in die Stadt der Türme! Oben auf dem Hügel leuchtet der weiße Mehlsack, mitten in der ' +
    'Altstadt ragt der Blaserturm in den Sternenhimmel, und von seiner Galerie bläst ein Turmbläser Weihnachtslieder ' +
    'über die Dächer. Unten auf dem Marktplatz duftet es nach gerösteten Maroni, Lebkuchen und Kinderpunsch, das ' +
    'Karussell dreht seine Runden und unter dem großen Christbaum knirscht der Schnee. Zwischen Buden, Lichterketten ' +
    'und Treppengiebeln warten sechs Geschenke und ein geheimer Brief.',
  buildSvg,
  spots: [
    { id: 'ofen', kind: 'gift', giftId: 'maronenpfanne' },
    { id: 'lebkuchen', kind: 'gift', giftId: 'notizbuch-kunde' },
    { id: 'turm', kind: 'gift', giftId: 'sternkarte' },
    { id: 'baum', kind: 'gift', giftId: 'scherenschnitt' },
    { id: 'punsch', kind: 'gift', giftId: 'punschset' },
    { id: 'kiste', kind: 'gift', giftId: 'turmpuzzle' },
    { id: 'briefkasten', kind: 'message' },
    { id: 'karussell', kind: 'decoy', text: 'Du drehst eine Runde auf dem Karussellpferd. Dann noch eine. Und noch eine … Jetzt dreht sich der ganze Marktplatz – Geschenke gab es aber keine. 🎠😵‍💫' },
    { id: 'blaeser', kind: 'decoy', text: 'Der Tubaspieler holt tief Luft: „PÖÖÖÖP!“ Aus dem Schalltrichter schaut empört ein Spatz, der dort eigentlich überwintern wollte. Ein Geschenk war leider nicht drin. 🎺🐦' },
    { id: 'schneemann', kind: 'decoy', text: 'Der Schneemann trägt eine Taube als Mütze. Die Taube findet das völlig normal. Der Schneemann hat aufgehört zu diskutieren. ☃️🕊️' },
  ],
};
