// Tag 13 · Laternenzauber in der Breitachklamm
// Ein Winterabend in der gefrorenen Klamm bei Oberstdorf: Der Wasserfall ist zu einer blauen Eisorgel erstarrt,
// am Holzsteg hängen Laternen (13. Dezember – Tag des Lichterfests), unten gluckert die Breitach unter dem Eis.

let seed = 1313;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d13sparkle)" />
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
      <circle r="38" fill="url(#d13sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1) =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="#fff8d8" />`;

// Eiszapfen-Reihe entlang einer Kante
function icicles(x0, x1, y, maxLen, op = 0.9) {
  let s = '';
  for (let x = x0; x < x1; x += r(7, 15)) {
    const len = r(maxLen * 0.3, maxLen), w = r(3, 7);
    s += `<path d="M${f(x - w)} ${y} L${f(x)} ${f(y + len)} L${f(x + w)} ${y}Z" fill="#dff4ff" opacity="${op}" />`;
    if (rnd() > 0.6) s += `<path d="M${f(x - w * 0.3)} ${y + 2} L${f(x)} ${f(y + len * 0.8)}" stroke="#fff" stroke-width="1.2" opacity=".8" />`;
  }
  return s;
}

// Laterne (Deko) – schwingt sanft; die äußere g positioniert, die innere schwingt
const lantern = (x, y, d = 0, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <g class="d13-sway" style="--d:${d}s">
      <path d="M0 -26 v 8" stroke="#2a2a2a" stroke-width="2" />
      <circle r="34" cy="6" fill="url(#d13lampglow)" />
      <path d="M-10 -18 h20 l4 6 h-28Z" fill="#2c2c34" />
      <rect x="-10" y="-12" width="20" height="28" rx="2" fill="#ffd77a" opacity=".85" />
      <path class="flame" d="M0 -6 C 5 0, 4 6, 0 7 C -4 6, -5 0, 0 -6Z" fill="#fff4c4" />
      <path d="M-10 -12 v28 M10 -12 v28 M0 -12 v28" stroke="#2c2c34" stroke-width="2" />
      <path d="M-13 16 h26 l-3 5 h-20Z" fill="#2c2c34" />
    </g>
  </g>`;

function defs() {
  return `
  <defs>
    <linearGradient id="d13sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1233" />
      <stop offset=".6" stop-color="#1e2d63" />
      <stop offset="1" stop-color="#36508e" />
    </linearGradient>
    <linearGradient id="d13rockL" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#1a2238" />
      <stop offset=".7" stop-color="#2d3a5a" />
      <stop offset="1" stop-color="#46577e" />
    </linearGradient>
    <linearGradient id="d13rockR" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#1a2238" />
      <stop offset=".7" stop-color="#2f3c5e" />
      <stop offset="1" stop-color="#4a5c86" />
    </linearGradient>
    <linearGradient id="d13rockBack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3b4a78" />
      <stop offset="1" stop-color="#22304f" />
    </linearGradient>
    <linearGradient id="d13ice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e9fbff" />
      <stop offset=".5" stop-color="#9fdcf2" />
      <stop offset="1" stop-color="#5fb3d8" />
    </linearGradient>
    <linearGradient id="d13water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2d6f8f" />
      <stop offset="1" stop-color="#173e5c" />
    </linearGradient>
    <linearGradient id="d13deck" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a5a32" />
      <stop offset="1" stop-color="#5a3518" />
    </linearGradient>
    <linearGradient id="d13snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f4f8ff" />
      <stop offset="1" stop-color="#b9c8e6" />
    </linearGradient>
    <radialGradient id="d13moon" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fffbe6" stop-opacity=".55" />
      <stop offset="1" stop-color="#fffbe6" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="d13lampglow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffd36a" stop-opacity=".75" />
      <stop offset=".5" stop-color="#ffb347" stop-opacity=".25" />
      <stop offset="1" stop-color="#ffb347" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="d13iceglow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#9ff0ff" stop-opacity=".55" />
      <stop offset="1" stop-color="#9ff0ff" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="d13tunnel" cx=".5" cy=".75" r=".6">
      <stop offset="0" stop-color="#ffcf6a" stop-opacity=".9" />
      <stop offset=".25" stop-color="#8a5a2a" />
      <stop offset="1" stop-color="#0d0f1a" />
    </radialGradient>
    <linearGradient id="d13mist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0" />
      <stop offset=".5" stop-color="#d8f3ff" stop-opacity=".55" />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="d13sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d13vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#050818" stop-opacity=".6" /></radialGradient>
    <filter id="d13glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d13soft"><feGaussianBlur stdDeviation="8" /></filter>
  </defs>`;
}

function sky() {
  let stars = '';
  for (let i = 0; i < 60; i++) {
    stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(420, 1180))}" cy="${f(r(8, 300))}" r="${f(r(0.6, 2))}" fill="#fff" />`;
  }
  return `
  <rect width="1600" height="900" fill="url(#d13sky)" />
  ${stars}
  <!-- Sternschnuppe -->
  <g class="d13-shoot"><path d="M560 70 l 90 30" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8" /></g>
  <circle cx="930" cy="110" r="90" fill="url(#d13moon)" />
  <circle cx="930" cy="110" r="30" fill="#fdf6dc" />
  <circle cx="920" cy="102" r="5" fill="#e8dfbd" /><circle cx="940" cy="120" r="4" fill="#e8dfbd" /><circle cx="936" cy="96" r="2.5" fill="#e8dfbd" />`;
}

function backRocks() {
  // hintere, enge Klammwände mit dem gefrorenen Wasserfall
  let falls = '';
  for (let i = 0; i < 26; i++) {
    const x = r(700, 900), top = r(190, 260), len = r(200, 360);
    falls += `<path d="M${f(x - r(4, 10))} ${f(top)} Q ${f(x + r(-8, 8))} ${f(top + len * 0.6)} ${f(x)} ${f(top + len)} Q ${f(x + r(-6, 6))} ${f(top + len * 0.5)} ${f(x + r(4, 10))} ${f(top)}Z" fill="#effbff" opacity="${f(r(0.25, 0.7))}" />`;
  }
  return `
  <!-- ferne Felsen -->
  <path d="M430 0 L520 120 L560 300 L620 340 L640 620 L960 620 L980 330 L1060 280 L1100 130 L1180 0 L1180 900 L430 900Z" fill="url(#d13rockBack)" />
  <path d="M560 300 q 30 -8 60 10 M1000 282 q 30 -10 60 -2" stroke="#e6eefc" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8" />
  <!-- Schneekappe über dem Eisfall -->
  <path d="M640 214 C 680 170, 740 196, 780 180 C 830 166, 880 196, 960 206 L 950 224 C 880 214, 820 206, 780 214 C 730 222, 690 210, 650 228Z" fill="#eef4ff" />
  <!-- Wasserfall-Eis -->
  <circle cx="800" cy="420" r="220" fill="url(#d13iceglow)" class="glow-pulse" />
  <path d="M660 210 C 700 190, 900 186, 940 212 C 960 300, 950 460, 970 600 L630 600 C 650 460, 640 300, 660 210Z" fill="url(#d13ice)" />
  ${falls}
  <path d="M680 230 C 690 340, 676 460, 690 590 M760 214 C 770 340, 752 480, 770 596 M850 214 C 840 360, 862 480, 850 596 M915 230 C 920 340, 934 470, 930 590" stroke="#fff" stroke-width="3" fill="none" opacity=".55" />
  ${icicles(640, 960, 206, 46)}
  <!-- Nebel/Gischt am Fuß des Eisfalls -->
  <g class="d13-mist"><rect x="560" y="520" width="480" height="110" fill="url(#d13mist)" /></g>
  <g class="d13-mist" style="animation-delay:-4s"><rect x="620" y="480" width="360" height="90" fill="url(#d13mist)" opacity=".7" /></g>`;
}

function leftWall() {
  let cracks = '';
  for (let i = 0; i < 9; i++) {
    const x = r(40, 420), y = r(60, 520);
    cracks += `<path d="M${f(x)} ${f(y)} l ${f(r(10, 30))} ${f(r(20, 50))} l ${f(r(-20, 10))} ${f(r(20, 40))}" stroke="#121829" stroke-width="2" fill="none" opacity=".6" />`;
  }
  return `
  <path d="M0 0 L460 0 L500 90 L470 200 L560 300 L540 430 L620 520 L640 620 L0 700Z" fill="url(#d13rockL)" />
  ${cracks}
  <!-- Schneebänder und Eiszapfen an Felsvorsprüngen -->
  <path d="M60 140 q 120 -20 240 6" stroke="#eef4ff" stroke-width="8" fill="none" stroke-linecap="round" />
  ${icicles(64, 300, 144, 40)}
  <path d="M300 300 q 120 -14 230 12" stroke="#eef4ff" stroke-width="8" fill="none" stroke-linecap="round" />
  ${icicles(310, 520, 304, 54)}
  <path d="M20 470 q 60 -10 120 4" stroke="#eef4ff" stroke-width="6" fill="none" stroke-linecap="round" />
  ${icicles(24, 140, 472, 30)}
  <!-- gefrorene Rinnsale -->
  <path d="M420 330 C 410 400, 440 450, 430 540" stroke="#bfefff" stroke-width="10" fill="none" opacity=".55" stroke-linecap="round" />
  <path d="M90 170 C 100 230, 80 290, 96 340" stroke="#bfefff" stroke-width="7" fill="none" opacity=".45" stroke-linecap="round" />`;
}

function rightWall() {
  let cracks = '';
  for (let i = 0; i < 9; i++) {
    const x = r(1200, 1580), y = r(60, 460);
    cracks += `<path d="M${f(x)} ${f(y)} l ${f(r(-30, -10))} ${f(r(20, 50))} l ${f(r(-10, 20))} ${f(r(20, 40))}" stroke="#121829" stroke-width="2" fill="none" opacity=".6" />`;
  }
  return `
  <path d="M1600 0 L1150 0 L1110 110 L1140 220 L1060 320 L1080 440 L990 560 L980 640 L1600 660Z" fill="url(#d13rockR)" />
  ${cracks}
  <path d="M1170 250 q 140 -20 280 4" stroke="#eef4ff" stroke-width="8" fill="none" stroke-linecap="round" />
  ${icicles(1176, 1450, 254, 48)}
  <path d="M1090 120 q 60 -8 110 4" stroke="#eef4ff" stroke-width="6" fill="none" stroke-linecap="round" />
  ${icicles(1094, 1200, 122, 32)}
  <!-- Fichten oben am Rand -->
  ${[1250, 1300, 1360, 1430, 1500, 1560].map((x, i) => {
    const h = 60 + (i % 3) * 16, y = 40 + (i % 2) * 10;
    return `<path d="M${x} ${y - h} L${x - h / 3} ${y} L${x + h / 3} ${y}Z" fill="#14281f" /><path d="M${x} ${y - h} L${x - h / 5} ${y - h / 2} L${x + h / 5} ${y - h / 2}Z" fill="#eef4ff" opacity=".85" />`;
  }).join('')}
  <!-- Tunnel im Fels -->
  <path d="M1180 640 L1180 540 Q 1250 440 1320 540 L1320 640Z" fill="url(#d13tunnel)" />
  <path d="M1172 640 L1172 540 Q 1250 428 1328 540 L1328 640" stroke="#5f6f96" stroke-width="10" fill="none" />
  ${icicles(1190, 1312, 506, 22)}
  <circle cx="1250" cy="590" r="6" fill="#ffd36a" filter="url(#d13glow)" class="glow-pulse" />`;
}

function river() {
  let flow = '';
  for (let i = 0; i < 9; i++) {
    const y = 640 + i * 28, x = 640 + i * 40;
    flow += `<path class="d13-flow" style="--d:${f(r(0, 2))}s" d="M${x} ${y} q 60 ${f(r(-8, 8))} 130 6 t 140 4" stroke="#9fdcf2" stroke-width="2.5" fill="none" stroke-dasharray="18 26" opacity=".7" />`;
  }
  let floes = '';
  for (let i = 0; i < 7; i++) {
    const x = r(640, 1200), y = r(660, 820);
    floes += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r(24, 50))}" ry="${f(r(6, 12))}" fill="#e6f6ff" opacity=".85" />`;
  }
  return `
  <path d="M640 600 L960 600 C 1060 700, 1200 780, 1400 900 L520 900 C 560 800, 620 700, 640 600Z" fill="url(#d13water)" />
  ${flow}
  ${floes}
  <!-- Eisränder am Ufer -->
  <path d="M640 600 C 620 700, 560 800, 520 900 L560 900 C 600 800, 650 700, 668 600Z" fill="#dff2ff" opacity=".85" />
  <path d="M960 600 C 1060 700, 1200 780, 1400 900 L1340 900 C 1170 790, 1040 700, 930 600Z" fill="#dff2ff" opacity=".85" />
  <!-- Stein im Fluss (für die Wasseramsel) -->
  <ellipse cx="860" cy="752" rx="54" ry="20" fill="#3d465e" />
  <path d="M812 744 q 48 -24 96 0" fill="#f4f8ff" />`;
}

function bridge() {
  // kleine Holzbrücke vom Steg hinüber zum Tunnel
  let planks = '';
  for (let x = 640; x < 1000; x += 16) planks += `<line x1="${x}" y1="${f(612 + (x - 640) * 0.02)}" x2="${x}" y2="${f(628 + (x - 640) * 0.02)}" stroke="#3a2210" stroke-width="2" />`;
  let posts = '';
  for (let x = 650; x <= 990; x += 68) {
    const y = 612 + (x - 640) * 0.02;
    posts += `<rect x="${x - 3}" y="${f(y - 46)}" width="6" height="46" fill="#4a2c14" /><path d="M${x - 4} ${f(y - 47)} h8" stroke="#f4f8ff" stroke-width="4" stroke-linecap="round" />`;
  }
  return `
  <path d="M640 612 L1000 619 L1000 636 L640 628Z" fill="url(#d13deck)" />
  ${planks}
  <path d="M640 612 L1000 619" stroke="#f4f8ff" stroke-width="4" />
  ${posts}
  <path d="M648 568 L998 574" stroke="#6b4220" stroke-width="5" />
  <path d="M648 590 L998 596" stroke="#6b4220" stroke-width="3" />
  <!-- Weg rechts zum Tunnel -->
  <path d="M1000 619 L1330 628 L1330 646 L1000 636Z" fill="#8f99b8" />
  <path d="M1000 619 L1330 628" stroke="#f4f8ff" stroke-width="6" />
  ${lantern(820, 550, 0.4, 0.8)}
  ${lantern(1120, 588, 1.2, 0.8)}`;
}

function walkway() {
  // Holzsteg am linken Felsen: oben (0,690) → (650,598), vorne (0,780) → (650,616)
  const topY = x => 690 - x * 0.1415, frontY = x => 780 - x * 0.2523;
  let planks = '';
  for (let x = 0; x <= 650; x += 26) {
    if (x >= 290 && x <= 360) continue; // Lücke: dort liegt die lose Planke (Spot)
    planks += `<line x1="${x}" y1="${f(topY(x))}" x2="${f(x - 4)}" y2="${f(frontY(x))}" stroke="#3a2210" stroke-width="2.5" />`;
  }
  let posts = '', lanterns = '';
  [20, 150, 280, 400, 520, 640].forEach((x, i) => {
    const y = topY(x);
    posts += `<rect x="${x - 4}" y="${f(y - 80)}" width="8" height="80" fill="#4a2c14" /><path d="M${x - 6} ${f(y - 81)} h12" stroke="#f4f8ff" stroke-width="5" stroke-linecap="round" />`;
    if (i !== 3 && i !== 0) lanterns += lantern(x + 22, y - 54, i * 0.5, 0.9);
  });
  let supports = '';
  for (let x = 40; x <= 640; x += 120) supports += `<path d="M${x} ${f(frontY(x))} L${x - 30} 900" stroke="#3a2210" stroke-width="10" />`;
  return `
  <!-- verschneites Ufer unter dem Steg -->
  <path d="M0 760 C 120 740, 260 770, 400 760 C 470 756, 520 800, 560 900 L0 900Z" fill="url(#d13snow)" />
  <path d="M0 760 C 120 740, 260 770, 400 760 C 470 756, 520 800, 560 900" stroke="#fff" stroke-width="3" fill="none" />
  ${[[80, 840], [200, 870], [330, 830], [440, 880]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="12" fill="#c6d4ee" opacity=".7" />`).join('')}
  ${supports}
  <path d="M0 690 L650 598 L650 616 L0 780Z" fill="url(#d13deck)" />
  ${planks}
  <path d="M0 690 L650 598" stroke="#f4f8ff" stroke-width="6" />
  <path d="M0 780 L650 616" stroke="#3a2210" stroke-width="4" />
  <path d="M0 772 L650 612" stroke="#e8f0ff" stroke-width="3" opacity=".7" />
  ${posts}
  <!-- Handlauf -->
  <path d="M10 612 L650 520" stroke="#6b4220" stroke-width="7" />
  <path d="M10 608 L650 516" stroke="#f4f8ff" stroke-width="4" opacity=".9" />
  <path d="M10 650 L650 558" stroke="#6b4220" stroke-width="4" />
  ${lanterns}
  <!-- Lichterkette am Handlauf -->
  ${Array.from({ length: 22 }, (_, i) => {
    const x = 18 + i * 29, y = 614 - x * 0.1438 + 8 + Math.sin(i * 1.1) * 3;
    const c = ['#ffd36a', '#ff8a6a', '#fff4c4'][i % 3];
    return `<circle class="twinkle" style="--d:${f((i * 0.31) % 2)}s" cx="${x}" cy="${f(y)}" r="3.5" fill="${c}" filter="url(#d13glow)" />`;
  }).join('')}
  <!-- Schild -->
  <g transform="translate(560 640)">
    <rect x="-3" y="-10" width="6" height="60" fill="#4a2c14" />
    <path d="M-40 -34 h72 l12 12 l-12 12 h-72Z" fill="#6b4220" stroke="#3a2210" stroke-width="2" />
    <text x="-4" y="-17" font-family="Georgia, serif" font-size="12" fill="#f4e3c4" text-anchor="middle">Klamm →</text>
    <path d="M-40 -34 h76" stroke="#f4f8ff" stroke-width="4" stroke-linecap="round" />
  </g>`;
}

// ───────────── Spots ─────────────

function lanternSpot() {
  // große Laterne am Handlauf: hinter dem Türchen steckt der geheime Brief
  const x = 432, y = 556;
  return `
  <g class="spot" data-spot="laterne">
    <rect x="${x - 34}" y="${y - 50}" width="68" height="100" fill="transparent" />
    <circle cx="${x}" cy="${y + 4}" r="46" fill="url(#d13lampglow)" />
    <path d="M${x} ${y - 44} v 12" stroke="#2a2a2a" stroke-width="2.5" />
    <path d="M${x - 16} ${y - 32} h32 l6 8 h-44Z" fill="#2c2c34" />
    <circle cx="${x}" cy="${y - 38}" r="4" fill="none" stroke="#2c2c34" stroke-width="2" />
    <rect x="${x - 16}" y="${y - 24}" width="32" height="44" rx="2" fill="#ffd77a" opacity=".9" />
    <rect x="${x - 6}" y="${y - 6}" width="12" height="22" rx="2" fill="#f4ead4" />
    <path class="flame" d="M${x} ${y - 18} C ${x + 6} ${y - 10}, ${x + 5} ${y - 4}, ${x} ${y - 4} C ${x - 5} ${y - 4}, ${x - 6} ${y - 10}, ${x} ${y - 18}Z" fill="#fff4c4" filter="url(#d13glow)" />
    <g class="mover mover-d13door">
      <rect x="${x - 16}" y="${y - 24}" width="32" height="44" rx="2" fill="#ffe7a8" opacity=".35" stroke="#2c2c34" stroke-width="3" />
      <path d="M${x} ${y - 24} v44 M${x - 16} ${y - 2} h32" stroke="#2c2c34" stroke-width="2" />
      <circle cx="${x + 12}" cy="${y - 2}" r="2.5" fill="#d9b04a" />
    </g>
    <path d="M${x - 20} ${y + 20} h40 l-4 7 h-32Z" fill="#2c2c34" />
    <!-- ein Zipfel Papier schaut unter der Laterne raus -->
    <path d="M${x + 4} ${y + 26} l 10 10 l 6 -4 l -8 -8Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="1" />
    ${glitter(x + 26, y - 30, 0.5, 0.8)}
    ${scroll(x, y - 2)}
  </g>`;
}

function plankSpot() {
  // lose Planke im Steg – darunter liegt etwas
  const x0 = 294, x1 = 356;
  const topY = x => 690 - x * 0.1415, frontY = x => 780 - x * 0.2523;
  const cx = (x0 + x1) / 2;
  return `
  <g class="spot" data-spot="planke">
    <rect x="${x0 - 6}" y="${f(topY(x1) - 30)}" width="${x1 - x0 + 12}" height="${f(frontY(x0) - topY(x1) + 36)}" fill="transparent" />
    <path d="M${x0} ${f(topY(x0))} L${x1} ${f(topY(x1))} L${x1 - 4} ${f(frontY(x1))} L${x0 - 4} ${f(frontY(x0))}Z" fill="#1b1008" />
    ${giftBox(cx, f((topY(cx) + frontY(cx)) / 2), '#ff7a1a', '#fff', 0.85)}
    <g class="mover mover-d13plank">
      <path d="M${x0} ${f(topY(x0) - 2)} L${x1} ${f(topY(x1) - 5)} L${x1 - 4} ${f(frontY(x1) - 5)} L${x0 - 4} ${f(frontY(x0) - 2)}Z" fill="#80542e" stroke="#3a2210" stroke-width="2" />
      <line x1="${cx}" y1="${f(topY(cx) - 3)}" x2="${cx - 4}" y2="${f(frontY(cx) - 3)}" stroke="#3a2210" stroke-width="2" />
      <circle cx="${x0 + 8}" cy="${f(topY(x0) + 4)}" r="2.5" fill="#bbb" /><circle cx="${x1 - 10}" cy="${f(frontY(x1) - 16)}" r="2.5" fill="#bbb" />
    </g>
    ${glitter(x1 + 6, f(topY(x1) - 16), 1.1, 0.8)}
  </g>`;
}

function benchSpot() {
  // Rastbank am Steg, dick eingeschneit
  const x = 150, y = 640;
  return `
  <g class="spot" data-spot="bank">
    <rect x="${x - 72}" y="${y - 70}" width="148" height="104" fill="transparent" />
    <path d="M${x - 60} ${y} v 30 M${x + 60} ${y - 8} v 28" stroke="#4a2c14" stroke-width="7" />
    <path d="M${x - 66} ${y} L${x + 66} ${y - 16} L${x + 66} ${y - 6} L${x - 66} ${y + 10}Z" fill="#7a4a24" />
    <path d="M${x - 60} ${y - 4} v -44 M${x + 56} ${y - 18} v -40" stroke="#4a2c14" stroke-width="6" />
    <path d="M${x - 64} ${y - 42} L${x + 60} ${y - 56} M${x - 64} ${y - 28} L${x + 60} ${y - 42}" stroke="#7a4a24" stroke-width="7" />
    ${giftBox(x + 2, y - 14, '#2b7bc4', '#ffd34d', 0.85)}
    <g class="mover mover-d13snow">
      <path d="M${x - 66} ${y + 2} C ${x - 60} ${y - 30}, ${x - 20} ${y - 44}, ${x + 4} ${y - 30} C ${x + 30} ${y - 48}, ${x + 64} ${y - 36}, ${x + 66} ${y - 12}Z" fill="url(#d13snow)" />
      <path d="M${x - 40} ${y - 22} q 20 -14 40 -6" stroke="#fff" stroke-width="3" fill="none" />
    </g>
    <!-- ein rotes Bändchen schaut aus dem Schnee -->
    <path d="M${x + 18} ${y - 30} q 6 -12 14 -8" stroke="#d4202a" stroke-width="3.5" fill="none" />
    <path d="M${x - 66} ${y - 44} L${x + 62} ${y - 58}" stroke="#f4f8ff" stroke-width="5" stroke-linecap="round" />
    ${glitter(x + 40, y - 50, 0.2, 0.8)}
  </g>`;
}

function iceCaveSpot() {
  // Eisgrotte rechts am Fuß des Wasserfalls – ein Vorhang aus Eiszapfen
  const x = 936, y = 520;
  let cur = '';
  for (let i = 0; i < 9; i++) {
    const dx = -34 + i * 8.5, len = 46 + ((i * 37) % 22);
    cur += `<path d="M${f(x + dx - 5)} ${y - 30} L${f(x + dx)} ${y - 30 + len} L${f(x + dx + 5)} ${y - 30}Z" fill="#e6f9ff" opacity=".95" />`;
  }
  return `
  <g class="spot" data-spot="grotte">
    <rect x="${x - 44}" y="${y - 44}" width="88" height="90" fill="transparent" />
    <path d="M${x - 40} ${y + 40} L${x - 40} ${y - 18} Q ${x} ${y - 52} ${x + 40} ${y - 18} L${x + 40} ${y + 40}Z" fill="#1d5a7c" />
    <path d="M${x - 40} ${y - 18} Q ${x} ${y - 52} ${x + 40} ${y - 18}" stroke="#effbff" stroke-width="6" fill="none" />
    ${giftBox(x, y + 18, '#7b2d8b', '#ffd34d', 0.8)}
    <g class="mover mover-d13ice">${cur}</g>
    ${glitter(x + 30, y + 30, 0.8, 0.9)}
  </g>`;
}

function rockSpot() {
  // ein loser Stein in der Felswand – mit verdächtig glitzernder Fuge
  const x = 1390, y = 360;
  return `
  <g class="spot" data-spot="stein">
    <rect x="${x - 50}" y="${y - 44}" width="100" height="88" fill="transparent" />
    <path d="M${x - 34} ${y - 26} L${x + 30} ${y - 30} L${x + 36} ${y + 26} L${x - 30} ${y + 30}Z" fill="#0f1322" />
    ${giftBox(x, y + 4, '#1f7a4d', '#fff', 0.85)}
    <g class="mover mover-d13rock">
      <path d="M${x - 38} ${y - 20} C ${x - 30} ${y - 40}, ${x + 26} ${y - 40}, ${x + 38} ${y - 22} C ${x + 46} ${y}, ${x + 34} ${y + 32}, ${x + 6} ${y + 34} C ${x - 24} ${y + 36}, ${x - 46} ${y + 10}, ${x - 38} ${y - 20}Z" fill="#56678f" stroke="#22304f" stroke-width="3" />
      <path d="M${x - 20} ${y - 10} l 14 8 l -4 14 M${x + 10} ${y - 20} l 10 16" stroke="#2d3a5a" stroke-width="2.5" fill="none" />
      <path d="M${x - 34} ${y - 26} q 36 -18 70 -2" stroke="#f4f8ff" stroke-width="6" fill="none" stroke-linecap="round" />
    </g>
    <path d="M${x - 40} ${y + 34} q 40 8 80 -4" stroke="#121829" stroke-width="3" fill="none" />
    ${glitter(x - 42, y + 30, 0.4, 0.9)}
    ${glitter(x + 44, y - 8, 1.3, 0.6)}
  </g>`;
}

function rucksackSpot() {
  // Rucksack hängt am Haken neben dem Tunnel
  const x = 1380, y = 560;
  return `
  <g class="spot" data-spot="rucksack">
    <rect x="${x - 40}" y="${y - 50}" width="80" height="108" fill="transparent" />
    <path d="M${x - 6} ${y - 46} q 6 -8 12 0" stroke="#9aa" stroke-width="4" fill="none" />
    <path d="M${x - 16} ${y - 30} q 16 -24 32 0" stroke="#5a1a1a" stroke-width="5" fill="none" />
    <rect x="${x - 28}" y="${y - 30}" width="56" height="80" rx="14" fill="#a8262c" />
    <rect x="${x - 20}" y="${y + 14}" width="40" height="28" rx="6" fill="#8a1e24" stroke="#5a1a1a" stroke-width="2" />
    <path d="M${x - 18} ${y + 28} h36" stroke="#ffd34d" stroke-width="2" />
    ${giftBox(x, y - 8, '#e0a100', '#c8102e', 0.8)}
    <g class="mover mover-d13flap">
      <path d="M${x - 28} ${y - 16} q 0 -20 28 -20 q 28 0 28 20 l 0 10 q -28 10 -56 0Z" fill="#c23038" />
      <rect x="${x - 5}" y="${y - 10}" width="10" height="8" rx="2" fill="#d9b04a" />
      <path d="M${x - 22} ${y - 24} q 22 -14 44 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
    </g>
    <!-- Dampfwölkchen: da drin ist was Warmes -->
    <circle class="steam" cx="${x + 20}" cy="${y - 40}" r="5" fill="#fff" opacity=".6" />
    ${glitter(x + 34, y - 36, 0.7, 0.8)}
  </g>`;
}

function stumpSpot() {
  // verschneiter Baumstumpf im Vordergrund mit Schneedeckel
  const x = 1180, y = 790;
  return `
  <g class="spot" data-spot="stumpf">
    <rect x="${x - 54}" y="${y - 76}" width="108" height="106" fill="transparent" />
    <path d="M${x - 40} ${y + 20} L${x - 36} ${y - 40} L${x + 36} ${y - 40} L${x + 40} ${y + 20}Z" fill="#5a3a22" />
    <path d="M${x - 24} ${y - 30} v 44 M${x + 4} ${y - 34} v 50 M${x + 24} ${y - 28} v 40" stroke="#3a2210" stroke-width="2" />
    <ellipse cx="${x}" cy="${y - 40}" rx="36" ry="9" fill="#1b1008" />
    ${giftBox(x, y - 46, '#c8102e', '#ffd34d', 0.85)}
    <g class="mover mover-d13lid">
      <ellipse cx="${x}" cy="${y - 42}" rx="38" ry="10" fill="#c79a6a" />
      <ellipse cx="${x}" cy="${y - 42}" rx="24" ry="6" fill="none" stroke="#8a5a32" stroke-width="2" />
      <path d="M${x - 40} ${y - 44} C ${x - 30} ${y - 70}, ${x + 30} ${y - 74}, ${x + 40} ${y - 44}Z" fill="url(#d13snow)" />
    </g>
    <!-- Pilz am Stumpf -->
    <path d="M${x + 34} ${y - 8} q 14 -10 22 2Z" fill="#c8102e" /><circle cx="${x + 44}" cy="${y - 9}" r="1.5" fill="#fff" />
    ${glitter(x - 42, y - 52, 1.6, 0.8)}
  </g>`;
}

function dipperSpot() {
  // Wasseramsel auf dem Stein – knickst ständig
  const x = 860, y = 738;
  return `
  <g class="spot decoy" data-spot="amsel">
    <rect x="${x - 40}" y="${y - 56}" width="80" height="70" fill="transparent" />
    <g class="d13-bob">
      <ellipse cx="${x}" cy="${y - 18}" rx="20" ry="15" fill="#3a2a22" />
      <path d="M${x - 18} ${y - 22} l -14 -10 l 6 14Z" fill="#3a2a22" />
      <circle cx="${x + 14}" cy="${y - 34}" r="10" fill="#5a3a2a" />
      <path d="M${x + 4} ${y - 24} q 12 14 22 -2 q -8 -6 -22 2Z" fill="#fff" />
      <circle cx="${x + 17}" cy="${y - 36}" r="2.2" fill="#111" /><circle cx="${x + 17.6}" cy="${y - 36.6}" r=".8" fill="#fff" />
      <path d="M${x + 23} ${y - 34} l 9 2 l -9 2Z" fill="#222" />
      <path d="M${x - 4} ${y - 4} v 8 M${x + 4} ${y - 4} v 8" stroke="#8a6a5a" stroke-width="2" />
    </g>
  </g>`;
}

function chamoisSpot() {
  // Gämse auf dem Felsvorsprung, schaut mit Mütze in die Klamm hinab
  const x = 520, y = 284;
  return `
  <g class="spot decoy" data-spot="gaemse">
    <rect x="${x - 50}" y="${y - 64}" width="100" height="74" fill="transparent" />
    <path d="M${x - 24} ${y - 22} q 0 -16 30 -14 q 16 2 14 16Z" fill="#5a4030" />
    <path d="M${x - 20} ${y - 12} v 14 M${x - 10} ${y - 10} v 14 M${x + 8} ${y - 10} v 14 M${x + 16} ${y - 12} v 14" stroke="#3a2a20" stroke-width="4" />
    <g class="d13-look">
      <path d="M${x + 14} ${y - 30} q 12 -14 24 -8 l 2 12 q -6 6 -14 4Z" fill="#5a4030" />
      <path d="M${x + 22} ${y - 30} q 8 -2 14 6 q -6 4 -12 2Z" fill="#f1e6d6" />
      <circle cx="${x + 30}" cy="${y - 28}" r="2" fill="#111" />
      <path d="M${x + 24} ${y - 38} q -2 -12 6 -14 M${x + 32} ${y - 38} q 0 -12 8 -12" stroke="#1a1410" stroke-width="3" fill="none" />
      <!-- Bommelmütze -->
      <path d="M${x + 20} ${y - 40} q 10 -16 20 2Z" fill="#2b6cb0" /><circle cx="${x + 30}" cy="${y - 52}" r="4" fill="#fff" />
    </g>
  </g>`;
}

function icicleOrganSpot() {
  // Eiszapfen-Orgel am linken Felsen, die beim Antippen klingt
  const x = 220, y = 380;
  let pipes = '';
  [44, 62, 80, 96, 80, 66, 52, 38].forEach((len, i) => {
    const px = x - 44 + i * 12;
    pipes += `<path d="M${px - 5} ${y - 30} L${px} ${y - 30 + len} L${px + 5} ${y - 30}Z" fill="#d6f4ff" />`;
  });
  return `
  <g class="spot decoy" data-spot="eisorgel">
    <rect x="${x - 56}" y="${y - 40}" width="112" height="112" fill="transparent" />
    <path d="M${x - 56} ${y - 30} q 56 -14 112 0" stroke="#eef4ff" stroke-width="8" fill="none" stroke-linecap="round" />
    ${pipes}
    <g class="d13-notes" fill="#bfefff" font-family="Georgia, serif" font-size="20">
      <text x="${x + 40}" y="${y - 40}">♪</text><text x="${x + 56}" y="${y - 60}" font-size="16">♫</text>
    </g>
    <!-- Tropfen -->
    <circle class="d13-drip" cx="${x + 4}" cy="${y + 68}" r="2.5" fill="#bfefff" />
  </g>`;
}

function snowmanSpot() {
  // Schneemann mit Wanderstöcken und Rucksack am Tunnelausgang
  const x = 1440, y = 760;
  return `
  <g class="spot decoy" data-spot="schneemann">
    <rect x="${x - 40}" y="${y - 140}" width="80" height="160" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 10}" rx="44" ry="8" fill="#9aa9cc" opacity=".6" />
    <circle cx="${x}" cy="${y - 14}" r="30" fill="#f4f8ff" />
    <circle cx="${x}" cy="${y - 62}" r="22" fill="#f4f8ff" />
    <g class="d13-nod">
      <circle cx="${x}" cy="${y - 98}" r="16" fill="#f4f8ff" />
      <circle cx="${x - 6}" cy="${y - 102}" r="2" fill="#222" /><circle cx="${x + 6}" cy="${y - 102}" r="2" fill="#222" />
      <path d="M${x} ${y - 98} l 16 3 l -16 3Z" fill="#ff7a1a" />
      <path d="M${x - 16} ${y - 108} q 16 -26 32 0Z" fill="#1f7a4d" /><circle cx="${x}" cy="${y - 124}" r="4" fill="#fff" />
    </g>
    <path d="M${x - 20} ${y - 80} q 20 10 40 0" stroke="#c8102e" stroke-width="6" fill="none" />
    <circle cx="${x}" cy="${y - 64}" r="2.4" fill="#222" /><circle cx="${x}" cy="${y - 52}" r="2.4" fill="#222" />
    <path d="M${x - 22} ${y - 62} L${x - 38} ${y + 8} M${x + 22} ${y - 62} L${x + 36} ${y + 8}" stroke="#7a4a24" stroke-width="3" />
    <circle cx="${x - 36}" cy="${y + 2}" r="4" fill="none" stroke="#333" stroke-width="1.5" /><circle cx="${x + 34}" cy="${y + 2}" r="4" fill="none" stroke="#333" stroke-width="1.5" />
  </g>`;
}

function snowfall() {
  let s = '';
  for (let i = 0; i < 70; i++) {
    s += `<circle class="snow" style="--d:${f(r(0, 10))}s;--t:${f(r(7, 13))}s;--x:${f(r(-30, 30))}px" cx="${f(r(0, 1600))}" cy="-10" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.5, 0.95))}" />`;
  }
  return s;
}

function foreground() {
  let sparkles = '';
  for (let i = 0; i < 30; i++) {
    sparkles += `<circle class="twinkle" style="--d:${f(r(0, 2.4))}s" cx="${f(r(680, 1590))}" cy="${f(r(820, 890))}" r="${f(r(1, 2.2))}" fill="#fff" />`;
  }
  return `
  <!-- Schneeufer rechts vorne -->
  <path d="M1000 900 C 1040 820, 1200 800, 1320 760 C 1420 728, 1520 720, 1600 716 L1600 900Z" fill="url(#d13snow)" />
  <path d="M1000 900 C 1040 820, 1200 800, 1320 760 C 1420 728, 1520 720, 1600 716" stroke="#ffffff" stroke-width="4" fill="none" />
  <!-- Fichtenzweige an den Bildrändern -->
  <g opacity=".95">
    <path d="M1600 820 C 1560 840, 1520 850, 1480 870 M1600 840 l -40 -6 M1600 860 l -34 10" stroke="#0f2219" stroke-width="5" fill="none" />
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${1600 - i * 10} ${830 + i * 3} l -6 -12 M${1600 - i * 10} ${830 + i * 3} l -4 12" stroke="#1f3d2c" stroke-width="3" />`).join('')}
  </g>
  ${sparkles}`;
}

function buildSvg() {
  seed = 1313;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${defs()}
  ${sky()}
  ${backRocks()}
  ${river()}
  ${leftWall()}
  ${rightWall()}
  ${bridge()}
  ${walkway()}
  ${foreground()}
  ${chamoisSpot()}
  ${icicleOrganSpot()}
  ${iceCaveSpot()}
  ${rockSpot()}
  ${rucksackSpot()}
  ${dipperSpot()}
  ${stumpSpot()}
  ${snowmanSpot()}
  ${benchSpot()}
  ${plankSpot()}
  ${lanternSpot()}
  <g pointer-events="none">${snowfall()}</g>
  <rect width="1600" height="900" fill="url(#d13vignette)" pointer-events="none" />
</svg>`;
}

export const DAY13 = {
  day: 13,
  title: 'Laternenzauber in der Breitachklamm',
  intro: 'Heute ist der 13. Dezember – der Tag der Lichter! In der Breitachklamm bei Oberstdorf ist der Wasserfall ' +
    'zu einer blauen Eisorgel gefroren, am Holzsteg schaukeln Laternen und unten gluckert die Breitach unter dem Eis. ' +
    'Irgendwo zwischen Eiszapfen, Felsen und Schneehauben warten sechs Geschenke und ein geheimer Brief. ' +
    'Mütze auf, Laterne hoch – und Vorsicht, der Steg ist rutschig!',
  buildSvg,
  spots: [
    { id: 'stein', kind: 'gift', giftId: 'geohammer' },
    { id: 'bank', kind: 'gift', giftId: 'kirschkernkissen' },
    { id: 'planke', kind: 'gift', giftId: 'stirnlampe' },
    { id: 'grotte', kind: 'gift', giftId: 'mundharmonika' },
    { id: 'rucksack', kind: 'gift', giftId: 'ingwerchai' },
    { id: 'stumpf', kind: 'gift', giftId: 'bratapfelform' },
    { id: 'laterne', kind: 'message' },
    { id: 'amsel', kind: 'decoy', text: 'Die Wasseramsel knickst höflich – und taucht dann kopfüber ins eiskalte Wasser. Brrr! Mit Geschenken hat sie nichts am Hut. 🐦' },
    { id: 'gaemse', kind: 'decoy', text: 'Die Gämse mustert dich von oben herab. „Steg? Geländer? Wir Gämsen nehmen einfach die Wand.“ 🐐' },
    { id: 'eisorgel', kind: 'decoy', text: 'Pling, plong, plöng! Du spielst „Leise rieselt der Schnee“ auf den Eiszapfen – die Klamm antwortet mit dreifachem Echo. 🎶' },
    { id: 'schneemann', kind: 'decoy', text: 'Ein Schneemann mit Wanderstöcken. Er wartet hier seit Oktober auf den Bus nach Oberstdorf. Der kommt bestimmt gleich. ⛄' },
  ],
};
