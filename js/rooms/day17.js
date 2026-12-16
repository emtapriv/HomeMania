// Tag 17 · Weihnachtsmarkt in der Altstadt von Wangen im Allgäu
// Abends auf dem Marktplatz: bunt bemalte Giebelhäuser, das Frauentor mit Turmuhr, Lichterketten über dem Platz,
// ein großer Christbaum, Holzbuden mit Bergkäse, Glühwein und Holzspielzeug, ein verschneiter Brunnen,
// ein Schneemann, ein riesiger Nussknacker und eine Katze, die vom Fensterbrett aus alles beaufsichtigt.

let seed = 1717;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d17sparkle)" />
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
      <circle r="38" fill="url(#d17sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1) =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="#fff8d8" />`;

const BULBS = ['#ffd34d', '#ff6b6b', '#7fd6ff', '#9dff9d', '#ffb0e0'];

// Lichterkette als durchhängender Bogen mit blinkenden Birnchen
function garland(x1, y1, x2, y2, sag, n, d0 = 0) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag;
  let s = `<path d="M${x1} ${y1} Q${mx} ${my + sag} ${x2} ${y2}" stroke="#1a1a22" stroke-width="1.5" fill="none" />`;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * (my + sag) + t * t * y2;
    const c = BULBS[i % BULBS.length];
    s += `<circle class="twinkle" style="--d:${f(d0 + i * 0.17)}s" cx="${f(x)}" cy="${f(y + 4)}" r="4" fill="${c}" filter="url(#d17glow)" />`;
  }
  return s;
}

function defs() {
  return `
  <defs>
    <linearGradient id="d17sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1030" />
      <stop offset=".5" stop-color="#22306a" />
      <stop offset="1" stop-color="#5a4a7e" />
    </linearGradient>
    <linearGradient id="d17plaza" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cdd6ec" />
      <stop offset=".4" stop-color="#e8eef9" />
      <stop offset="1" stop-color="#aab6d4" />
    </linearGradient>
    <linearGradient id="d17wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a6a3c" />
      <stop offset="1" stop-color="#5e3a1e" />
    </linearGradient>
    <linearGradient id="d17tower" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e9d6b0" />
      <stop offset=".6" stop-color="#d8bf92" />
      <stop offset="1" stop-color="#b89a6c" />
    </linearGradient>
    <linearGradient id="d17cheese" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7d77a" />
      <stop offset="1" stop-color="#d8a83a" />
    </linearGradient>
    <radialGradient id="d17moon"><stop offset="0" stop-color="#fffbe6" /><stop offset=".6" stop-color="#f5ecc4" /><stop offset="1" stop-color="#f5ecc4" stop-opacity="0" /></radialGradient>
    <radialGradient id="d17warm"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55" /><stop offset="1" stop-color="#ffb347" stop-opacity="0" /></radialGradient>
    <radialGradient id="d17sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d17vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#070a1e" stop-opacity=".7" /></radialGradient>
    <pattern id="d17stripes" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="#b3122a" /><rect width="8" height="16" fill="#f4ecd8" />
    </pattern>
    <pattern id="d17stripesG" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="#1f6a3a" /><rect width="8" height="16" fill="#f4ecd8" />
    </pattern>
    <pattern id="d17cobble" width="40" height="20" patternUnits="userSpaceOnUse">
      <path d="M0 10 h40 M20 0 v10 M0 10 v10 M40 10 v10" stroke="#9aa6c6" stroke-width="1" opacity=".35" fill="none" />
    </pattern>
    <filter id="d17glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d17blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" /></filter>
  </defs>`;
}

function sky() {
  let stars = '';
  for (let i = 0; i < 70; i++) stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 260))}" r="${f(r(0.6, 1.9))}" fill="#fff" opacity="${f(r(0.4, 0.95))}" />`;
  return `
  <rect width="1600" height="900" fill="url(#d17sky)" />
  ${stars}
  <circle cx="1380" cy="110" r="90" fill="url(#d17moon)" opacity=".5" />
  <circle cx="1380" cy="110" r="36" fill="#fbf3d0" />
  <circle cx="1368" cy="100" r="7" fill="#e8dcae" opacity=".6" /><circle cx="1392" cy="122" r="5" fill="#e8dcae" opacity=".6" />
  <g class="d17-shoot"><path d="M260 70 l-60 18" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9" /></g>`;
}

// Giebelhaus mit bemalter Fassade
function house(x, w, top, col, roof, opts = {}) {
  const base = 600;
  const gable = top - w * 0.42;
  const cx = x + w / 2;
  let win = '';
  const cols = Math.max(2, Math.round(w / 52));
  const rows = Math.floor((base - top - 60) / 62);
  for (let ry = 0; ry < rows; ry++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + 16 + c * ((w - 32) / cols) + ((w - 32) / cols - 26) / 2;
      const wy = top + 22 + ry * 62;
      const lit = rnd() < 0.62;
      win += `<rect x="${f(wx)}" y="${f(wy)}" width="26" height="36" rx="2" fill="${lit ? '#ffcf6a' : '#2a3150'}" stroke="#3a2a1a" stroke-width="2" />`;
      win += `<path d="M${f(wx + 13)} ${f(wy)} v36 M${f(wx)} ${f(wy + 16)} h26" stroke="#3a2a1a" stroke-width="1.5" />`;
      win += `<rect x="${f(wx - 3)}" y="${f(wy + 36)}" width="32" height="4" fill="#f4f8ff" />`;
      if (lit && rnd() < 0.4) win += `<path d="M${f(wx + 6)} ${f(wy + 6)} l7 -4 l7 4" stroke="#ffe8a8" stroke-width="2" fill="none" />`;
    }
  }
  const gwy = top - w * 0.18;
  return `
  <g>
    <path d="M${x} ${base} V${top} L${cx} ${f(gable)} L${x + w} ${top} V${base}Z" fill="${col}" stroke="#00000030" stroke-width="2" />
    <path d="M${x - 8} ${top + 4} L${cx} ${f(gable - 8)} L${x + w + 8} ${top + 4}" stroke="${roof}" stroke-width="12" fill="none" stroke-linejoin="round" />
    <path d="M${x - 6} ${top - 2} L${cx} ${f(gable - 14)} L${x + w + 6} ${top - 2}" stroke="#f4f8ff" stroke-width="6" fill="none" stroke-linejoin="round" />
    ${opts.painted ? `<path d="M${x + 10} ${top + 8} q ${w / 4} -14 ${w / 2 - 10} 0 q ${w / 4} 14 ${w / 2 - 10} 0" stroke="${opts.painted}" stroke-width="4" fill="none" opacity=".7" />` : ''}
    <circle cx="${cx}" cy="${f(gwy)}" r="${f(w * 0.06)}" fill="#ffcf6a" stroke="#3a2a1a" stroke-width="2" />
    ${win}
    ${opts.chimney ? `<rect x="${x + w * 0.7}" y="${f(gable + 20)}" width="16" height="40" fill="#7a4a3a" /><rect x="${x + w * 0.7 - 2}" y="${f(gable + 16)}" width="20" height="7" fill="#f4f8ff" />
      <g class="smoke"><circle cx="${x + w * 0.7 + 8}" cy="${f(gable + 6)}" r="8" fill="#c8cde0" opacity=".45" /></g>
      <g class="smoke" style="animation-delay:2s"><circle cx="${x + w * 0.7 + 10}" cy="${f(gable)}" r="10" fill="#c8cde0" opacity=".35" /></g>` : ''}
  </g>`;
}

function town() {
  seed = 1717;
  return `
  <g>
    <rect x="0" y="420" width="1600" height="200" fill="#1c2346" opacity=".6" />
    ${house(-20, 190, 250, '#d98a7a', '#6a2a22', { painted: '#fff3d0', chimney: true })}
    ${house(170, 170, 280, '#e8c66a', '#5a3a22', { painted: '#8a3a22' })}
    ${house(340, 200, 230, '#9fc3d8', '#3a3a52', { painted: '#fff', chimney: true })}
    ${house(540, 150, 300, '#c9e0b0', '#4a3a22')}
    ${house(870, 170, 270, '#f0b07a', '#6a2a22', { painted: '#fff3d0', chimney: true })}
    ${house(1040, 180, 240, '#b8a6d8', '#3a2a4a', { painted: '#ffd34d' })}
    ${house(1220, 220, 220, '#7fb8a0', '#2a3a2a', { chimney: true })}
    ${house(1440, 190, 260, '#e89aa8', '#5a2232', { painted: '#fff' })}
  </g>`;
}

// Apotheke im grünen Haus: hinter dem Vorhang im oberen Fenster liegt ein Päckchen
function apothekeSpot() {
  return `
  <g class="spot" data-spot="apotheke">
    <rect x="1290" y="232" width="92" height="96" fill="transparent" />
    <rect x="1296" y="240" width="80" height="80" rx="4" fill="#ffd98a" stroke="#3a2a1a" stroke-width="3" />
    <rect x="1290" y="318" width="92" height="7" fill="#f4f8ff" />
    ${giftBox(1336, 292, '#2f7a44', '#fff', 0.72)}
    <path d="M1347 300 l6 -5 l2 7Z" fill="#fff" />
    <g class="mover mover-d17curtain">
      <path d="M1298 242 h76 v74 q -10 -10 -18 0 q -10 -10 -18 0 q -10 -10 -20 0 q -10 -10 -20 0Z" fill="#c8102e" opacity=".92" />
      <path d="M1318 242 v66 M1338 242 v68 M1356 242 v66" stroke="#8c0c1e" stroke-width="2" />
    </g>
    <rect x="1286" y="214" width="100" height="22" rx="4" fill="#1f6a3a" />
    <text x="1336" y="230" font-size="15" font-family="Georgia, serif" fill="#fff" text-anchor="middle">Apotheke</text>
  </g>`;
}

// Katze auf dem Fensterbrett des gelben Hauses
function katzeSpot() {
  return `
  <g class="spot decoy" data-spot="katze">
    <rect x="196" y="300" width="96" height="80" fill="transparent" />
    <rect x="210" y="306" width="60" height="62" rx="3" fill="#ffcf6a" stroke="#3a2a1a" stroke-width="2" />
    <rect x="202" y="366" width="76" height="8" fill="#f4f8ff" />
    <g class="d17-cat">
      <ellipse cx="244" cy="352" rx="20" ry="14" fill="#2a2430" />
      <circle cx="230" cy="336" r="11" fill="#2a2430" />
      <path d="M222 330 l2 -12 l7 8Z M233 326 l6 -10 l3 11Z" fill="#2a2430" />
      <circle cx="227" cy="335" r="2" fill="#c8f06a" /><circle cx="234" cy="335" r="2" fill="#c8f06a" />
    </g>
    <g class="d17-tail"><path d="M262 360 q 22 6 18 26 q -2 8 -8 6" stroke="#2a2430" stroke-width="6" fill="none" stroke-linecap="round" /></g>
  </g>`;
}

// Das Frauentor mit Turmuhr in der Mitte hinter dem Platz
function frauentor() {
  return `
  <g>
    <path d="M700 600 V200 H820 V600Z" fill="url(#d17tower)" stroke="#8a6a44" stroke-width="2" />
    <path d="M690 204 L760 70 L830 204Z" fill="#8a2e22" />
    <path d="M760 70 L830 204 L796 204Z" fill="#00000030" />
    <path d="M700 200 L760 86 L770 96 L712 200Z" fill="#f4f8ff" opacity=".85" />
    <line x1="760" y1="70" x2="760" y2="42" stroke="#3a2a1a" stroke-width="3" />
    <circle cx="760" cy="40" r="5" fill="#ffd34d" class="glow-pulse" />
    <path d="M716 300 h88 M716 380 h88" stroke="#b89a6c" stroke-width="3" />
    <path d="M708 410 q 52 -30 104 0" stroke="#3a5aa0" stroke-width="5" fill="none" opacity=".7" />
    <rect x="740" y="320" width="16" height="30" rx="8" fill="#2a3150" /><rect x="764" y="320" width="16" height="30" rx="8" fill="#ffcf6a" />
    <path d="M724 600 V500 q 36 -48 72 0 V600Z" fill="#2a2030" />
    <path d="M730 600 V504 q 30 -40 60 0 V600Z" fill="#ffcf6a" opacity=".25" />
  </g>`;
}

function torUhrSpot() {
  return `
  <g class="spot decoy" data-spot="turmuhr">
    <rect x="718" y="212" width="84" height="84" fill="transparent" />
    <circle cx="760" cy="254" r="34" fill="#f8f2dc" stroke="#c9a238" stroke-width="5" />
    <circle cx="760" cy="254" r="30" fill="none" stroke="#3a2a1a" stroke-width="1" stroke-dasharray="2 13.7" />
    <g class="d17-hand"><line x1="760" y1="254" x2="760" y2="230" stroke="#2a1a10" stroke-width="3" stroke-linecap="round" /></g>
    <line x1="760" y1="254" x2="776" y2="262" stroke="#2a1a10" stroke-width="4" stroke-linecap="round" />
    <circle cx="760" cy="254" r="3" fill="#c9a238" />
  </g>`;
}

function garlands() {
  return `
  <g pointer-events="none">
    ${garland(10, 330, 330, 300, 18, 14, 0)}
    ${garland(330, 300, 700, 330, 22, 16, 0.4)}
    ${garland(820, 330, 1180, 300, 22, 16, 0.8)}
    ${garland(1180, 300, 1600, 340, 20, 18, 1.1)}
    ${garland(150, 420, 700, 440, 26, 22, 0.2)}
    ${garland(820, 440, 1500, 420, 26, 26, 0.6)}
  </g>`;
}

function plaza() {
  return `
  <path d="M0 590 Q 400 570 800 585 T 1600 580 V900 H0Z" fill="url(#d17plaza)" />
  <path d="M0 590 Q 400 570 800 585 T 1600 580 V900 H0Z" fill="url(#d17cobble)" />
  <ellipse cx="560" cy="660" rx="220" ry="40" fill="url(#d17warm)" />
  <ellipse cx="1000" cy="680" rx="240" ry="50" fill="url(#d17warm)" />
  <ellipse cx="1280" cy="660" rx="200" ry="40" fill="url(#d17warm)" />`;
}

// Bude mit verschneitem Dach
function stall(x, w, label, stripe = 'd17stripes') {
  return `
  <g>
    <rect x="${x + 6}" y="500" width="${w - 12}" height="150" fill="url(#d17wood)" stroke="#3a2210" stroke-width="2" />
    <rect x="${x + 16}" y="520" width="${w - 32}" height="66" fill="#ffcf6a" opacity=".55" />
    <ellipse cx="${x + w / 2}" cy="550" rx="${w / 2}" ry="40" fill="url(#d17warm)" />
    <rect x="${x + 6}" y="586" width="${w - 12}" height="14" fill="#7a4a24" stroke="#3a2210" stroke-width="2" />
    <path d="M${x - 14} 504 L${x + w / 2} 440 L${x + w + 14} 504Z" fill="#6a3a1e" stroke="#3a2210" stroke-width="2" />
    <path d="M${x - 16} 504 L${x + w / 2} 438 L${x + w + 16} 504 Q ${x + w * 0.75} 494 ${x + w / 2} 500 Q ${x + w * 0.25} 494 ${x - 16} 504Z" fill="#f4f8ff" />
    <path d="M${x - 10} 504 h${w + 20} v14 q -${(w + 20) / 8} 10 -${(w + 20) / 4} 0 q -${(w + 20) / 8} 10 -${(w + 20) / 4} 0 q -${(w + 20) / 8} 10 -${(w + 20) / 4} 0 q -${(w + 20) / 8} 10 -${(w + 20) / 4} 0Z" fill="url(#${stripe})" />
    <rect x="${x + w / 2 - 60}" y="462" width="120" height="26" rx="5" fill="#2a1a10" stroke="#c9a238" stroke-width="2" />
    <text x="${x + w / 2}" y="481" font-size="16" font-family="Georgia, serif" fill="#ffe8a8" text-anchor="middle">${label}</text>
    ${garland(x - 10, 520, x + w + 10, 520, 6, 9, x / 300)}
  </g>`;
}

// Käsebude: ein Laib Bergkäse ist angeschnitten – darin blitzt ein Band
function kaeseSpot() {
  return `
  <g class="spot" data-spot="kaese">
    <rect x="214" y="530" width="120" height="78" fill="transparent" />
    <ellipse cx="250" cy="580" rx="32" ry="12" fill="url(#d17cheese)" stroke="#a87a20" stroke-width="2" />
    <rect x="218" y="566" width="64" height="14" fill="url(#d17cheese)" />
    <ellipse cx="250" cy="566" rx="32" ry="12" fill="#f8e08a" stroke="#a87a20" stroke-width="2" />
    <ellipse cx="244" cy="550" rx="26" ry="10" fill="url(#d17cheese)" stroke="#a87a20" stroke-width="2" />
    <rect x="218" y="538" width="52" height="12" fill="url(#d17cheese)" />
    <ellipse cx="244" cy="538" rx="26" ry="10" fill="#f8e08a" stroke="#a87a20" stroke-width="2" />
    ${giftBox(306, 572, '#c8102e', '#ffd34d', 0.62)}
    <path d="M314 575 l7 -4 l2 7Z" fill="#ffd34d" />
    <g class="mover mover-d17wheel">
      <path d="M290 586 a26 14 0 1 0 0 -1Z" fill="url(#d17cheese)" stroke="#a87a20" stroke-width="2" />
      <path d="M296 572 h24 v14 h-24Z" fill="#f8e08a" stroke="#a87a20" stroke-width="2" />
      <circle cx="304" cy="578" r="2" fill="#d8a83a" /><circle cx="312" cy="582" r="1.6" fill="#d8a83a" />
    </g>
  </g>`;
}

// Glühweinbude: großer Kupfertopf mit Deckel, Tassen am Haken
function gluehweinSpot() {
  let mugs = '';
  for (let i = 0; i < 5; i++) mugs += `<g transform="translate(${470 + i * 22} 534)"><line x1="0" y1="-10" x2="0" y2="0" stroke="#3a2210" stroke-width="1.5" /><rect x="-7" y="0" width="14" height="16" rx="3" fill="${['#c8102e', '#2f7a44', '#3a5aa0', '#c8102e', '#e0a020'][i]}" /><path d="M7 4 q 6 4 0 9" stroke="#3a2210" stroke-width="2" fill="none" /></g>`;
  return `
  <g class="spot" data-spot="gluehwein">
    <rect x="510" y="540" width="110" height="70" fill="transparent" />
    <path d="M520 592 V566 Q 520 556 532 556 H598 Q 610 556 610 566 V592Z" fill="#b8642e" stroke="#6a3010" stroke-width="2" />
    <path d="M522 572 h86" stroke="#e8a060" stroke-width="3" opacity=".6" />
    ${giftBox(564, 566, '#7a2a8a', '#ffd34d', 0.6)}
    <g class="mover mover-d17lid">
      <ellipse cx="565" cy="556" rx="46" ry="8" fill="#9a5222" stroke="#6a3010" stroke-width="2" />
      <circle cx="565" cy="546" r="6" fill="#6a3010" />
      <path d="M548 553 l5 -3 l2 5Z" fill="#ffd34d" />
    </g>
    <g class="steam"><path d="M540 548 q -8 -12 0 -22 q 8 -10 0 -22" stroke="#fff" stroke-width="3" fill="none" opacity=".55" /></g>
    <g class="steam s2"><path d="M590 548 q -8 -12 0 -22 q 8 -10 0 -22" stroke="#fff" stroke-width="3" fill="none" opacity=".5" /></g>
  </g>
  <g pointer-events="none">${mugs}</g>`;
}

// Holzspielzeug-Bude: ein Nussknacker steht etwas zu weit vorne
function spielzeugSpot() {
  return `
  <g class="spot" data-spot="spielzeug">
    <rect x="1230" y="520" width="110" height="88" fill="transparent" />
    <rect x="1240" y="556" width="26" height="30" fill="#c8102e" stroke="#7a0e18" /><rect x="1240" y="548" width="26" height="8" fill="#3a5aa0" />
    <circle cx="1253" cy="542" r="7" fill="#f0c8a0" />
    ${giftBox(1300, 578, '#3a5aa0', '#fff', 0.62)}
    <g class="mover mover-d17nut">
      <rect x="1290" y="566" width="22" height="22" fill="#2f7a44" stroke="#174a24" stroke-width="1.5" />
      <rect x="1290" y="548" width="22" height="18" fill="#f0c8a0" stroke="#a07050" stroke-width="1.5" />
      <rect x="1288" y="528" width="26" height="20" fill="#1a1a22" />
      <rect x="1286" y="546" width="30" height="4" fill="#c9a238" />
      <path d="M1294 558 h14 v6 h-14Z" fill="#f4f4f4" />
      <circle cx="1296" cy="554" r="1.6" fill="#1a1a22" /><circle cx="1306" cy="554" r="1.6" fill="#1a1a22" />
      <path d="M1290 588 h8 v4 h-8Z M1304 588 h8 v4 h-8Z" fill="#1a1a22" />
    </g>
    <path d="M1316 562 l6 -4 l1 7Z" fill="#fff" />
    <circle cx="1328" cy="576" r="8" fill="#e0a020" stroke="#8a5a10" /><path d="M1328 568 v-8" stroke="#8a5a10" stroke-width="2" />
  </g>`;
}

// Großer Christbaum auf dem Marktplatz
function tree() {
  const cx = 1000;
  let s = '';
  const tiers = [[230, 300, 70], [280, 370, 110], [340, 450, 150], [410, 540, 190], [480, 630, 230]];
  for (const [t, b, w] of tiers) {
    s += `<path d="M${cx} ${t} L${cx - w} ${b} Q ${cx} ${b - 18} ${cx + w} ${b}Z" fill="#1d5a34" />`;
    s += `<path d="M${cx} ${t} L${cx + w} ${b} Q ${cx + w * 0.4} ${b - 10} ${cx} ${b - 14}Z" fill="#0003" />`;
    s += `<path d="M${cx - w} ${b} Q ${cx - w * 0.5} ${b - 16} ${cx - w * 0.1} ${b - 12} L${cx - w * 0.3} ${b - 4}Z" fill="#eef4ff" opacity=".85" />`;
  }
  let lights = '';
  for (let i = 0; i < 46; i++) {
    const y = r(250, 620);
    const half = 40 + (y - 230) * 0.5;
    const x = cx + r(-half, half) * 0.85;
    lights += `<circle class="twinkle" style="--d:${f(r(0, 2))}s" cx="${f(x)}" cy="${f(y)}" r="${f(r(3, 5))}" fill="${BULBS[i % 5]}" filter="url(#d17glow)" />`;
  }
  let balls = '';
  for (let i = 0; i < 14; i++) {
    const y = r(300, 600);
    const half = 40 + (y - 230) * 0.45;
    balls += `<circle cx="${f(cx + r(-half, half) * 0.8)}" cy="${f(y)}" r="7" fill="${['#c8102e', '#ffd34d', '#c0c8e0'][i % 3]}" stroke="#0003" />`;
  }
  return `
  <g>
    <rect x="986" y="620" width="28" height="40" fill="#5a3a1e" />
    ${s}
    ${balls}
    ${lights}
    <g class="glow-pulse"><path d="M1000 196 l9 22 l23 2 l-18 14 l6 22 l-20 -12 l-20 12 l6 -22 l-18 -14 l23 -2z" fill="#ffd34d" stroke="#c9a238" stroke-width="2" filter="url(#d17glow)" /></g>
  </g>`;
}

// Unter dem Christbaum: viele Deko-Päckchen – nur eins hat ein echtes Glitzern
function baumSpot() {
  return `
  <g class="spot" data-spot="baum">
    <rect x="930" y="616" width="150" height="68" fill="transparent" />
    <rect x="934" y="640" width="34" height="30" fill="#c0c8e0" stroke="#7a84a0" /><rect x="948" y="640" width="6" height="30" fill="#c8102e" />
    <rect x="1040" y="646" width="36" height="26" fill="#c8102e" stroke="#7a0e18" /><rect x="1040" y="656" width="36" height="6" fill="#ffd34d" />
    ${giftBox(1004, 650, '#ffd34d', '#c8102e', 0.66)}
    ${glitter(1020, 636, 0.3, 1)}
    <g class="mover mover-d17branch">
      <path d="M966 648 Q 1004 618 1046 646 Q 1004 640 966 660Z" fill="#1d5a34" />
      <path d="M968 650 Q 1004 626 1044 646" stroke="#eef4ff" stroke-width="4" fill="none" />
    </g>
  </g>`;
}

// Verschneiter Marktbrunnen: unter der Schneehaube steckt etwas Papierenes
function brunnenSpot() {
  return `
  <g class="spot" data-spot="brunnen">
    <rect x="660" y="660" width="200" height="140" fill="transparent" />
    <ellipse cx="760" cy="786" rx="100" ry="16" fill="#8a96bc" opacity=".45" />
    <path d="M664 720 h192 v52 q -96 18 -192 0Z" fill="#a8a29a" stroke="#6a645c" stroke-width="2" />
    <path d="M664 734 h192 M664 752 h192" stroke="#8a847c" stroke-width="1.5" />
    <ellipse cx="760" cy="720" rx="96" ry="14" fill="#bdb6ac" stroke="#6a645c" stroke-width="2" />
    <ellipse cx="760" cy="718" rx="86" ry="9" fill="#9ec4e0" />
    <rect x="752" y="650" width="16" height="68" fill="#a8a29a" stroke="#6a645c" stroke-width="2" />
    <circle cx="760" cy="646" r="14" fill="#c9a238" stroke="#8a6a20" stroke-width="2" />
    <path d="M748 640 q 12 -14 24 0" fill="#f4f8ff" />
    <path d="M766 684 q 10 4 18 0" stroke="#bcdcf4" stroke-width="3" fill="none" />
    <path d="M790 728 l4 18 M800 726 l3 14 M716 728 l-3 16" stroke="#dff0ff" stroke-width="3" stroke-linecap="round" />
    ${scroll(820, 706, 0.6)}
    
    <g class="mover mover-d17snowcap">
      <path d="M670 716 Q 700 698 740 708 Q 790 696 850 712 L850 720 Q 760 730 670 722Z" fill="#f4f8ff" />
      <path d="M800 708 Q 826 694 850 708 L850 716 Q 826 712 800 714Z" fill="#fff" />
    </g>
    <path d="M836 722 l12 3 l-4 9 l-10 -4Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="1.2" />
    <circle cx="842" cy="731" r="3" fill="#b3122a" />
  </g>`;
}

// Schneehaufen: ein Lenker ragt heraus
function schneehaufenSpot() {
  return `
  <g class="spot" data-spot="schneehaufen">
    <rect x="300" y="712" width="160" height="100" fill="transparent" />
    <path d="M380 726 v-26 M366 700 h28" stroke="#3a3a46" stroke-width="5" stroke-linecap="round" />
    <circle cx="366" cy="700" r="4" fill="#c8102e" /><circle cx="394" cy="700" r="4" fill="#c8102e" />
    ${giftBox(380, 742, '#3a8a9a', '#ffd34d', 0.66)}
    <g class="mover mover-d17pile">
      <path d="M306 800 Q 318 740 360 732 Q 384 720 410 734 Q 450 744 456 800Z" fill="#eef4ff" />
      <path d="M330 760 Q 360 748 392 752" stroke="#c9d4ec" stroke-width="4" fill="none" />
      <path d="M410 734 Q 450 744 456 800 L436 800 Q 430 754 404 742Z" fill="#c9d4ec" />
    </g>
  </g>`;
}

function snowmanSpot() {
  return `
  <g class="spot decoy" data-spot="schneemann">
    <rect x="1140" y="660" width="120" height="170" fill="transparent" />
    <ellipse cx="1200" cy="824" rx="56" ry="9" fill="#8a96bc" opacity=".4" />
    <circle cx="1200" cy="786" r="40" fill="#f4f8ff" stroke="#c9d4ec" stroke-width="2" />
    <circle cx="1200" cy="730" r="30" fill="#f4f8ff" stroke="#c9d4ec" stroke-width="2" />
    <g class="d17-snowhead">
      <circle cx="1200" cy="686" r="22" fill="#f4f8ff" stroke="#c9d4ec" stroke-width="2" />
      <circle cx="1192" cy="682" r="2.6" fill="#1a1a22" /><circle cx="1208" cy="682" r="2.6" fill="#1a1a22" />
      <path d="M1200 688 l20 5 l-20 2Z" fill="#f07a20" />
      <path d="M1180 668 h40 l-4 -20 h-32Z" fill="#2a2a32" /><rect x="1174" y="666" width="52" height="6" rx="2" fill="#2a2a32" />
      <rect x="1184" y="660" width="32" height="5" fill="#c8102e" />
    </g>
    <path d="M1178 712 q 22 12 44 0 l-2 10 q -20 8 -40 0Z" fill="#2f7a44" /><path d="M1214 718 l6 26 l8 -2 l-6 -24Z" fill="#2f7a44" />
    <circle cx="1200" cy="740" r="3" fill="#1a1a22" /><circle cx="1200" cy="756" r="3" fill="#1a1a22" /><circle cx="1200" cy="780" r="3" fill="#1a1a22" />
    <path d="M1170 728 l-34 -22 M1144 711 l-8 -10 M1230 730 l34 -16 M1256 718 l6 -10" stroke="#5a3a1e" stroke-width="4" stroke-linecap="round" />
  </g>`;
}

// Riesiger Nussknacker-Wächter am rechten Rand
function nussknackerSpot() {
  return `
  <g class="spot decoy" data-spot="nussknacker">
    <rect x="1380" y="580" width="100" height="240" fill="transparent" />
    <ellipse cx="1430" cy="818" rx="50" ry="8" fill="#8a96bc" opacity=".4" />
    <rect x="1394" y="796" width="72" height="20" rx="4" fill="#2f7a44" stroke="#174a24" stroke-width="2" />
    <rect x="1404" y="740" width="22" height="56" fill="#f4ecd8" stroke="#a09078" /><rect x="1434" y="740" width="22" height="56" fill="#f4ecd8" stroke="#a09078" />
    <rect x="1400" y="784" width="28" height="12" fill="#1a1a22" /><rect x="1432" y="784" width="28" height="12" fill="#1a1a22" />
    <rect x="1398" y="672" width="64" height="72" rx="4" fill="#c8102e" stroke="#7a0e18" stroke-width="2" />
    <path d="M1430 676 v66" stroke="#ffd34d" stroke-width="4" /><rect x="1398" y="724" width="64" height="8" fill="#1a1a22" />
    <rect x="1386" y="676" width="14" height="52" rx="6" fill="#c8102e" /><rect x="1460" y="676" width="14" height="52" rx="6" fill="#c8102e" />
    <rect x="1406" y="632" width="48" height="42" fill="#f0c8a0" stroke="#a07050" stroke-width="2" />
    <g class="d17-jaw"><rect x="1414" y="658" width="32" height="12" fill="#f4f4f4" stroke="#a0a0a0" /></g>
    <path d="M1412 652 q 18 8 36 0 q -18 -2 -36 0Z" fill="#f4f4f4" />
    <circle cx="1420" cy="646" r="3" fill="#1a1a22" /><circle cx="1440" cy="646" r="3" fill="#1a1a22" />
    <rect x="1402" y="590" width="56" height="44" fill="#1a1a22" /><rect x="1398" y="628" width="64" height="7" fill="#c9a238" />
    <path d="M1430 594 l-6 -12 h12Z" fill="#ffd34d" />
    <path d="M1402 590 q 28 -10 56 0" stroke="#f4f8ff" stroke-width="5" fill="none" />
  </g>`;
}

function lantern(x, y) {
  return `
  <g pointer-events="none">
    <rect x="${x - 3}" y="${y}" width="6" height="${830 - y}" fill="#2a2a32" />
    <path d="M${x - 14} ${y} h28 l-4 -30 h-20Z" fill="#ffd98a" stroke="#2a2a32" stroke-width="3" />
    <path d="M${x - 18} ${y - 30} h36 l-18 -14Z" fill="#2a2a32" /><path d="M${x - 18} ${y - 30} h36 l-18 -12Z" fill="#f4f8ff" opacity=".9" transform="translate(0 -4)" />
    <g class="flame"><path d="M${x} ${y - 6} q -6 -8 0 -16 q 6 8 0 16Z" fill="#ff9a2a" /></g>
    <circle cx="${x}" cy="${y - 14}" r="40" fill="url(#d17warm)" />
  </g>`;
}

function people() {
  // Besucher als warme Silhouetten im Hintergrund
  const ppl = [[460, 640, '#3a5aa0'], [655, 636, '#7a2a3a'], [140, 660, '#6a4a8a']];
  return `<g pointer-events="none" opacity=".88">${ppl.map(([x, y, c]) => `
    <g><rect x="${x - 11}" y="${y - 44}" width="22" height="44" rx="9" fill="${c}" /><circle cx="${x}" cy="${y - 54}" r="10" fill="#e8c0a0" />
    <path d="M${x - 10} ${y - 58} q 10 -16 20 0Z" fill="${c === '#b3122a' ? '#fff' : '#b3122a'}" /><circle cx="${x}" cy="${y - 70}" r="3" fill="#fff" /></g>`).join('')}</g>`;
}

function foreground() {
  return `
  <g pointer-events="none">
    <path d="M0 860 Q 200 820 420 850 T 900 846 T 1600 840 V900 H0Z" fill="#f4f8ff" />
    <path d="M0 880 Q 300 860 600 878 T 1600 870 V900 H0Z" fill="#dfe8f6" />
    <path d="M90 820 l-6 -30 l6 -4 l6 4Z M110 826 l-4 -22 l4 -3 l4 3Z" fill="#2f7a44" />
    <circle cx="96" cy="780" r="4" fill="#c8102e" />
  </g>`;
}

function snowfall() {
  let s = '';
  for (let i = 0; i < 110; i++) s += `<circle class="d17-snow" style="--d:${f(r(0, 14))}s;--t:${f(r(9, 17))}s;--x:${f(r(-50, 50))}px" cx="${f(r(0, 1600))}" cy="${f(r(-40, 0))}" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.5, 0.95))}" />`;
  return `<g pointer-events="none">${s}</g>`;
}

function buildSvg() {
  seed = 1717;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Weihnachtsmarkt in Wangen im Allgäu">
  ${defs()}
  ${sky()}
  ${town()}
  ${frauentor()}
  ${torUhrSpot()}
  ${katzeSpot()}
  ${apothekeSpot()}
  ${garlands()}
  ${plaza()}
  ${stall(170, 200, 'Bergkäse')}
  ${stall(440, 200, 'Glühwein', 'd17stripesG')}
  ${stall(1200, 200, 'Holzspielzeug')}
  ${people()}
  ${tree()}
  ${kaeseSpot()}
  ${gluehweinSpot()}
  ${spielzeugSpot()}
  ${baumSpot()}
  ${lantern(560, 700)}
  ${lantern(1080, 720)}
  ${brunnenSpot()}
  ${schneehaufenSpot()}
  ${snowmanSpot()}
  ${nussknackerSpot()}
  ${foreground()}
  ${snowfall()}
  <rect width="1600" height="900" fill="url(#d17vignette)" pointer-events="none" />
</svg>`;
}

export const DAY17 = {
  day: 17,
  title: 'Weihnachtsmarkt in Wangen im Allgäu',
  intro: 'Abend in der Altstadt: Über dem Marktplatz schaukeln Lichterketten zwischen den bunt bemalten Giebelhäusern, ' +
    'die Turmuhr am Frauentor wacht über das Treiben, und vor dem großen Christbaum duftet es nach Glühwein, ' +
    'Bergkäse und gebrannten Mandeln. Zwischen Buden, Brunnen und Schneehaufen sind sechs Geschenke und ein geheimer ' +
    'Brief versteckt. Ein riesiger Nussknacker hält Wache – lass dich nicht von ihm einschüchtern!',
  buildSvg,
  spots: [
    { id: 'kaese', kind: 'gift', giftId: 'bergkaese' },
    { id: 'gluehwein', kind: 'gift', giftId: 'gluehweingewuerz' },
    { id: 'spielzeug', kind: 'gift', giftId: 'schneeroboter' },
    { id: 'baum', kind: 'gift', giftId: 'glockenspiel' },
    { id: 'apotheke', kind: 'gift', giftId: 'periodensystem' },
    { id: 'schneehaufen', kind: 'gift', giftId: 'scooter' },
    { id: 'brunnen', kind: 'message' },
    { id: 'nussknacker', kind: 'decoy', text: 'Der Nussknacker klappert streng mit dem Kiefer. „Halt! Wer hier vorbei will, braucht eine Walnuss.“ Du hast leider nur Fusseln in der Tasche. 🥜' },
    { id: 'katze', kind: 'decoy', text: 'Die Katze auf dem Fensterbrett mustert dich von oben herab. Sie hat den ganzen Markt im Blick – verraten wird aber nichts. Nicht mal gegen ein Stück Käse. 🐈‍⬛' },
    { id: 'schneemann', kind: 'decoy', text: 'Der Schneemann schaut sehr wichtig. Unter seinem Zylinder ist allerdings nur noch mehr Schnee – und ein bisschen kalte Luft. ☃️' },
    { id: 'turmuhr', kind: 'decoy', text: 'Bimm, bamm! Die Turmuhr am Frauentor verkündet: Es ist genau Viertel nach Glühwein. Geschenke hängen hier oben keine. 🕰️' },
  ],
};
