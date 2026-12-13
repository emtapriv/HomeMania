// Tag 14 · Weihnachtsbäckerei im Klosterdorf Ottobeuren
// Ein später Abend in der alten Backstube am Marktplatz: Der Holzofen glüht, auf dem großen Knettisch
// liegen Plätzchen, Hefeteig und ein Lebkuchenhaus, und durchs Bogenfenster leuchten die verschneiten
// Türme der Basilika. Am Adventskranz brennen schon drei Kerzen.

let seed = 1414;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d14sparkle)" />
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
      <circle r="38" fill="url(#d14sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1) =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="#fff8d8" />`;

// Plätzchen in verschiedenen Formen
function cookie(x, y, kind, s = 1) {
  const t = `transform="translate(${f(x)} ${f(y)}) scale(${s})"`;
  if (kind === 0) return `<g ${t}><path d="M0 -12 L3.5 -4 L12 -4 L5 2 L8 11 L0 5 L-8 11 L-5 2 L-12 -4 L-3.5 -4Z" fill="#d9a35a" stroke="#a8702e" stroke-width="1" /><path d="M0 -8 L2 -3 L7 -3 L3 1 L5 7 L0 3 L-5 7 L-3 1 L-7 -3 L-2 -3Z" fill="#fff6e6" opacity=".9" /></g>`;
  if (kind === 1) return `<g ${t}><path d="M0 10 C -14 0, -12 -12, 0 -5 C 12 -12, 14 0, 0 10Z" fill="#b5642a" stroke="#7a3d14" stroke-width="1" /><path d="M-6 -3 q 6 6 12 0" stroke="#fff" stroke-width="1.5" fill="none" /></g>`;
  if (kind === 2) return `<g ${t}><circle r="10" fill="#e3b46c" stroke="#a8702e" stroke-width="1" /><circle r="4" fill="#c8102e" /></g>`;
  return `<g ${t}><path d="M0 -12 l4 8 l-2 0 l5 8 l-3 0 l4 8 h-16 l4 -8 h-3 l5 -8 h-2Z" fill="#7aa35a" stroke="#4a6b2e" stroke-width="1" /><circle cx="0" cy="-12" r="2" fill="#ffd34d" /></g>`;
}

function defs() {
  return `
  <defs>
    <linearGradient id="d14wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a3826" />
      <stop offset=".5" stop-color="#8c5c3a" />
      <stop offset="1" stop-color="#a87650" />
    </linearGradient>
    <linearGradient id="d14floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6e4a32" />
      <stop offset="1" stop-color="#3a2416" />
    </linearGradient>
    <linearGradient id="d14night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d1638" />
      <stop offset=".7" stop-color="#26407a" />
      <stop offset="1" stop-color="#4a6aa8" />
    </linearGradient>
    <linearGradient id="d14wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c79258" />
      <stop offset="1" stop-color="#8a5a2e" />
    </linearGradient>
    <linearGradient id="d14woodDark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6b4220" />
      <stop offset="1" stop-color="#3a2210" />
    </linearGradient>
    <linearGradient id="d14brick" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#6e2e1e" />
      <stop offset=".6" stop-color="#9c4a2c" />
      <stop offset="1" stop-color="#7a3622" />
    </linearGradient>
    <linearGradient id="d14copper" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8a4a22" />
      <stop offset=".4" stop-color="#e8955a" />
      <stop offset="1" stop-color="#9a5228" />
    </linearGradient>
    <linearGradient id="d14sack" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#c9b48a" />
      <stop offset=".5" stop-color="#eadbb8" />
      <stop offset="1" stop-color="#b8a074" />
    </linearGradient>
    <radialGradient id="d14fire" cx=".5" cy=".8" r=".7">
      <stop offset="0" stop-color="#fff1a8" />
      <stop offset=".3" stop-color="#ffab3a" />
      <stop offset=".7" stop-color="#c8401a" />
      <stop offset="1" stop-color="#2a0a04" />
    </radialGradient>
    <radialGradient id="d14ovenglow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffb347" stop-opacity=".55" />
      <stop offset="1" stop-color="#ffb347" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="d14candle" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffe08a" stop-opacity=".7" />
      <stop offset="1" stop-color="#ffe08a" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="d14moon" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fffbe6" stop-opacity=".6" />
      <stop offset="1" stop-color="#fffbe6" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="d14sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d14vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#1a0a04" stop-opacity=".65" /></radialGradient>
    <filter id="d14glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <clipPath id="d14win"><path d="M640 440 L640 210 Q 800 90 960 210 L960 440Z" /></clipPath>
  </defs>`;
}

function room() {
  let plaster = '';
  for (let i = 0; i < 40; i++) {
    plaster += `<ellipse cx="${f(r(0, 1600))}" cy="${f(r(110, 560))}" rx="${f(r(10, 40))}" ry="${f(r(4, 12))}" fill="#000" opacity="${f(r(0.03, 0.08))}" />`;
  }
  let tiles = '';
  for (let i = 0; i <= 16; i++) {
    const x = i * 100;
    tiles += `<path d="M${x} 580 L${f(800 + (x - 800) * 1.9)} 900" stroke="#2a180c" stroke-width="2" opacity=".5" />`;
  }
  [600, 640, 700, 780, 880].forEach(y => { tiles += `<path d="M0 ${y} H1600" stroke="#2a180c" stroke-width="2" opacity=".45" />`; });
  return `
  <rect width="1600" height="900" fill="url(#d14wall)" />
  ${plaster}
  <!-- Deckenbalken -->
  <rect x="0" y="0" width="1600" height="60" fill="#3a2210" />
  ${[0, 260, 540, 1060, 1340].map(x => `<rect x="${x}" y="0" width="34" height="80" fill="#4a2c14" />`).join('')}
  <rect x="0" y="56" width="1600" height="16" fill="url(#d14woodDark)" />
  <!-- Fußboden -->
  <path d="M0 580 H1600 V900 H0Z" fill="url(#d14floor)" />
  ${tiles}
  <rect x="0" y="566" width="1600" height="16" fill="#4a2c14" />`;
}

function windowView() {
  let stars = '', snow = '', roofs = '';
  for (let i = 0; i < 30; i++) stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(650, 950))}" cy="${f(r(110, 260))}" r="${f(r(0.6, 1.8))}" fill="#fff" />`;
  for (let i = 0; i < 30; i++) snow += `<circle class="snow" style="--d:${f(r(0, 9))}s;--t:${f(r(6, 10))}s;--x:${f(r(-20, 20))}px" cx="${f(r(640, 960))}" cy="${f(r(110, 160))}" r="${f(r(1.2, 3))}" fill="#fff" opacity="${f(r(0.6, 0.95))}" />`;
  // kleine Häuser des Marktplatzes vor der Basilika
  [[650, 70], [720, 54], [880, 62]].forEach(([x, w]) => {
    roofs += `<rect x="${x}" y="370" width="${w}" height="70" fill="#2d2440" /><path d="M${x - 6} 372 L${x + w / 2} 336 L${x + w + 6} 372Z" fill="#eef4ff" />`;
    roofs += `<rect class="d14-window" style="--d:${f(r(0, 4))}s" x="${x + w / 2 - 8}" y="390" width="16" height="14" fill="#ffcf6a" />`;
  });
  const tower = x => `
    <rect x="${x - 26}" y="200" width="52" height="200" fill="#e9e4d6" />
    <rect x="${x - 26}" y="200" width="52" height="200" fill="#7a86b8" opacity=".25" />
    <rect x="${x - 12}" y="230" width="24" height="36" rx="12" fill="#2d2a3a" />
    <circle cx="${x}" cy="300" r="13" fill="#f4ecd0" stroke="#8a7a50" stroke-width="2" />
    <path d="M${x} 300 v-8 M${x} 300 l6 3" stroke="#3a3020" stroke-width="2" />
    <path d="M${x - 30} 200 h60 l-8 -14 h-44Z" fill="#cfc8b4" />
    <path d="M${x - 22} 186 C ${x - 26} 160, ${x - 6} 158, ${x - 8} 140 L${x + 8} 140 C ${x + 6} 158, ${x + 26} 160, ${x + 22} 186Z" fill="#3d5a52" />
    <path d="M${x - 22} 186 C ${x - 18} 176, ${x + 18} 176, ${x + 22} 186" stroke="#eef4ff" stroke-width="5" fill="none" />
    <circle cx="${x}" cy="136" r="6" fill="#3d5a52" />
    <path d="M${x} 130 v-22 M${x - 7} 116 h14" stroke="#e0b84a" stroke-width="3" />`;
  return `
  <g clip-path="url(#d14win)">
    <rect x="630" y="90" width="340" height="360" fill="url(#d14night)" />
    ${stars}
    <circle cx="700" cy="160" r="40" fill="url(#d14moon)" /><circle cx="700" cy="160" r="13" fill="#fdf6dc" />
    <!-- Basilika mit Doppeltürmen -->
    <rect x="730" y="290" width="140" height="120" fill="#ddd6c4" />
    <rect x="730" y="290" width="140" height="120" fill="#7a86b8" opacity=".25" />
    <path d="M730 292 L800 250 L870 292Z" fill="#cfc8b4" /><path d="M736 290 L800 254 L864 290" stroke="#eef4ff" stroke-width="5" fill="none" />
    <rect x="786" y="340" width="28" height="70" rx="14" fill="#ffcf6a" opacity=".85" class="glow-pulse" />
    ${tower(744)}${tower(856)}
    ${roofs}
    <path d="M630 430 Q 800 410 970 432 V450 H630Z" fill="#eef4ff" />
    <g pointer-events="none">${snow}</g>
  </g>
  <!-- Fensterrahmen mit Sprossen -->
  <path d="M640 440 L640 210 Q 800 90 960 210 L960 440Z" fill="none" stroke="#4a2c14" stroke-width="16" />
  <path d="M800 150 V440 M640 320 H960" stroke="#4a2c14" stroke-width="8" />
  <path d="M664 300 Q 676 220 740 180" stroke="#fff" stroke-width="3" opacity=".25" fill="none" />
  <!-- Eisblumen in den Ecken -->
  <path d="M650 430 q 20 -30 6 -50 M656 410 q 14 -4 22 -18 M660 392 q -8 -10 -4 -22" stroke="#e6f4ff" stroke-width="2" fill="none" opacity=".7" />
  <path d="M950 430 q -20 -30 -6 -50 M944 410 q -14 -4 -22 -18" stroke="#e6f4ff" stroke-width="2" fill="none" opacity=".7" />
  <!-- Fensterbank -->
  <path d="M610 440 H990 L1004 462 H596Z" fill="url(#d14wood)" />
  <rect x="596" y="462" width="408" height="8" fill="#5a3518" />
  <!-- Tannenzweig mit Kerze auf der Fensterbank -->
  <path d="M870 440 q 30 -14 70 -2 M880 440 l -4 -10 M900 436 l -2 -12 M920 436 l 2 -12" stroke="#1f5a34" stroke-width="5" fill="none" stroke-linecap="round" />
  <circle cx="930" cy="430" r="5" fill="#c8102e" /><circle cx="890" cy="434" r="4" fill="#e0b84a" />
  <circle cx="906" cy="410" r="30" fill="url(#d14candle)" />
  <rect x="900" y="408" width="12" height="30" rx="2" fill="#f4ead4" />
  <path class="flame" d="M906 394 C 911 400, 910 406, 906 407 C 902 406, 901 400, 906 394Z" fill="#ffd36a" filter="url(#d14glow)" />`;
}

function oven() {
  let bricks = '';
  for (let row = 0; row < 12; row++) {
    const y = 140 + row * 36, off = row % 2 ? 0 : 30;
    for (let x = 60 + off; x < 500; x += 60) bricks += `<rect x="${x}" y="${y}" width="56" height="32" rx="2" fill="#000" opacity="${f(r(0.04, 0.14))}" />`;
  }
  let embers = '';
  for (let i = 0; i < 6; i++) embers += `<circle class="ember ${['', 'e2', 'e3'][i % 3]}" cx="${f(r(220, 340))}" cy="${f(r(500, 520))}" r="${f(r(1.5, 3))}" fill="#ffcf6a" />`;
  return `
  <!-- Rauchabzug -->
  <path d="M190 60 L370 60 L410 150 L150 150Z" fill="#5e2a1a" />
  <path d="M150 150 H410" stroke="#3a1a10" stroke-width="8" />
  <!-- gemauerter Holzofen -->
  <path d="M60 140 H500 V580 H60Z" fill="url(#d14brick)" />
  ${bricks}
  <rect x="50" y="130" width="460" height="18" rx="4" fill="#4a2c14" />
  <!-- Ofenmaul mit Feuer -->
  <circle cx="280" cy="470" r="200" fill="url(#d14ovenglow)" class="d14-fireglow" />
  <path d="M170 560 V440 Q 280 330 390 440 V560Z" fill="#1a0a04" />
  <path d="M180 560 V446 Q 280 346 380 446 V560Z" fill="url(#d14fire)" class="d14-fireglow" />
  <path d="M164 562 V438 Q 280 318 396 438 V562" stroke="#3a1a10" stroke-width="14" fill="none" />
  <!-- Holzscheite und Flammen -->
  <path d="M210 548 l 130 -12 M220 534 l 110 14" stroke="#3a2210" stroke-width="14" stroke-linecap="round" />
  <path class="flame" d="M240 540 C 230 500, 262 480, 258 450 C 280 480, 290 510, 276 540Z" fill="#ffab3a" />
  <path class="flame f2" d="M282 540 C 272 494, 306 470, 300 432 C 326 470, 330 514, 318 540Z" fill="#ffcf6a" />
  <path class="flame f3" d="M316 540 C 312 510, 336 498, 334 476 C 350 500, 350 524, 342 540Z" fill="#ff8a3a" />
  <path class="flame f4" d="M262 540 C 262 518, 280 508, 280 492 C 292 510, 296 528, 290 540Z" fill="#fff1a8" />
  ${embers}
  <!-- Backschieber an der Wand -->
  <path d="M520 180 L540 560" stroke="#8a5a2e" stroke-width="8" stroke-linecap="round" />
  <path d="M508 150 q 12 -20 28 0 l 4 40 h-30Z" fill="#c79258" stroke="#6b4220" stroke-width="2" />
  <!-- steinerner Ofensockel -->
  <rect x="44" y="578" width="472" height="100" rx="4" fill="#5e5048" />
  <path d="M44 610 H516 M44 644 H516" stroke="#3e342e" stroke-width="3" />
  ${[110, 190, 380, 460].map((x, i) => `<path d="M${x} ${i % 2 ? 610 : 578} v32" stroke="#3e342e" stroke-width="3" />`).join('')}
  <rect x="44" y="574" width="472" height="10" rx="3" fill="#7a6a5e" />
  <!-- Holzstapel unter dem Regal -->
  ${[0, 1, 2, 3, 4].map(i => `<circle cx="${1270 + (i % 3) * 34 + (i > 2 ? 17 : 0)}" cy="${i > 2 ? 640 : 670}" r="17" fill="#a8703a" stroke="#5a3518" stroke-width="4" /><circle cx="${1270 + (i % 3) * 34 + (i > 2 ? 17 : 0)}" cy="${i > 2 ? 640 : 670}" r="6" fill="none" stroke="#6b4220" stroke-width="2" />`).join('')}`;
}

function wreathAndLights() {
  // Adventskranz: am 14. Dezember brennen drei Kerzen
  const cs = [[-46, 0, true], [-16, 6, true], [16, 6, true], [46, 0, false]];
  const candles = cs.map(([dx, dy, lit]) => `
    <rect x="${1210 + dx - 6}" y="${118 + dy - 30}" width="12" height="30" rx="2" fill="#b3122a" />
    ${lit ? `<circle cx="${1210 + dx}" cy="${118 + dy - 36}" r="16" fill="url(#d14candle)" /><path class="flame ${['', 'f2', 'f3'][Math.abs(dx) % 3]}" d="M${1210 + dx} ${118 + dy - 46} C ${1215 + dx} ${118 + dy - 40}, ${1214 + dx} ${118 + dy - 34}, ${1210 + dx} ${118 + dy - 33} C ${1206 + dx} ${118 + dy - 34}, ${1205 + dx} ${118 + dy - 40}, ${1210 + dx} ${118 + dy - 46}Z" fill="#ffd36a" filter="url(#d14glow)" />` : ''}`).join('');
  let lights = '';
  for (let i = 0; i < 40; i++) {
    const x = 20 + i * 40, y = 78 + Math.sin(i * 0.8) * 8;
    lights += `<circle class="twinkle" style="--d:${f((i * 0.27) % 2)}s" cx="${x}" cy="${f(y)}" r="4" fill="${['#ffd36a', '#ff6a5a', '#9ff0a0', '#fff4c4'][i % 4]}" filter="url(#d14glow)" />`;
  }
  return `
  <path d="M0 76 ${Array.from({ length: 41 }, (_, i) => `L${i * 40} ${f(78 + Math.sin(i * 0.8) * 8 - 3)}`).join(' ')}" stroke="#1a3a24" stroke-width="2" fill="none" />
  ${lights}
  <!-- Adventskranz an roten Bändern -->
  <path d="M1150 72 L1196 118 M1270 72 L1224 118" stroke="#c8102e" stroke-width="4" />
  <ellipse cx="1210" cy="124" rx="66" ry="16" fill="#1f5a34" />
  <ellipse cx="1210" cy="120" rx="58" ry="11" fill="#2d7a48" />
  ${[-50, -28, 0, 28, 50].map(dx => `<circle cx="${1210 + dx}" cy="${126 - Math.abs(dx) / 8}" r="4" fill="#c8102e" />`).join('')}
  ${candles}`;
}

function shelfAndPots() {
  const jars = [[1110, '#e0b84a', 'Zimt'], [1160, '#c8813a', 'Anis'], [1350, '#f4ead4', 'Mehl'], [1410, '#7a4a24', 'Kakao'], [1460, '#c8102e', 'Sirup']];
  return `
  <!-- Regal rechts -->
  <rect x="1080" y="300" width="440" height="14" fill="url(#d14wood)" />
  <rect x="1080" y="314" width="440" height="6" fill="#4a2c14" />
  <path d="M1100 320 l 20 30 M1490 320 l -20 30" stroke="#4a2c14" stroke-width="6" />
  ${jars.map(([x, c, t]) => `
    <rect x="${x - 18}" y="248" width="36" height="52" rx="6" fill="#dcefff" opacity=".55" stroke="#fff" stroke-width="1.5" />
    <rect x="${x - 15}" y="262" width="30" height="36" rx="4" fill="${c}" />
    <rect x="${x - 20}" y="242" width="40" height="10" rx="3" fill="#6b4220" />
    <rect x="${x - 14}" y="270" width="28" height="14" fill="#f4ead4" />
    <text x="${x}" y="281" font-family="Georgia, serif" font-size="9" text-anchor="middle" fill="#3a2210">${t}</text>`).join('')}
  <!-- Kupferpfannen am Balken über dem Fenster links -->
  ${[[590, 30], [1000, 26]].map(([x, rr]) => `
    <path d="M${x} 72 v 40" stroke="#2a2a2a" stroke-width="2" />
    <circle cx="${x}" cy="${112 + rr}" r="${rr}" fill="url(#d14copper)" stroke="#5a2a10" stroke-width="2" />
    <rect x="${x - 4}" y="106" width="8" height="12" fill="#5a2a10" />
    <path d="M${x - rr * 0.5} ${112 + rr * 0.5} q ${rr * 0.3} ${-rr * 0.6} ${rr * 0.7} ${-rr * 0.5}" stroke="#ffd1a0" stroke-width="3" fill="none" opacity=".7" />`).join('')}
  <!-- Ausstecher-Kranz an der Wand -->
  ${[0, 1, 2, 3, 4, 5].map(i => {
    const a = i / 6 * Math.PI * 2, x = 1180 + Math.cos(a) * 34, y = 430 + Math.sin(a) * 34;
    return `<g transform="translate(${f(x)} ${f(y)})"><circle r="11" fill="none" stroke="#c0c6d0" stroke-width="3" /></g>`;
  }).join('')}
  <circle cx="1180" cy="430" r="6" fill="#c8102e" />
  <!-- Rezepttafel -->
  <g transform="translate(1320 400)">
    <rect x="-70" y="-50" width="140" height="100" rx="6" fill="#2a2a2a" stroke="#6b4220" stroke-width="8" />
    <text x="0" y="-22" font-family="Georgia, serif" font-size="14" fill="#f4f4f4" text-anchor="middle">Heute:</text>
    <text x="0" y="0" font-family="Georgia, serif" font-size="12" fill="#f4f4f4" text-anchor="middle">Vanillekipferl</text>
    <text x="0" y="18" font-family="Georgia, serif" font-size="12" fill="#f4f4f4" text-anchor="middle">Spitzbuben</text>
    <text x="0" y="36" font-family="Georgia, serif" font-size="12" fill="#ffd36a" text-anchor="middle">… und Geduld!</text>
  </g>`;
}

function table() {
  let trayCookies = '';
  for (let i = 0; i < 12; i++) trayCookies += cookie(1000 + (i % 4) * 34, 528 + Math.floor(i / 4) * 16 - (i % 4) * 2, i % 4, 0.8);
  let flour = '';
  for (let i = 0; i < 26; i++) flour += `<circle cx="${f(r(700, 900))}" cy="${f(r(540, 572))}" r="${f(r(1, 3))}" fill="#fff" opacity="${f(r(0.4, 0.8))}" />`;
  return `
  <!-- großer Knettisch -->
  <path d="M500 520 L1180 520 L1230 590 L460 590Z" fill="url(#d14wood)" />
  <path d="M460 590 H1230 V616 H460Z" fill="#6b4220" />
  <path d="M500 520 L1180 520" stroke="#e8c088" stroke-width="3" />
  <rect x="486" y="616" width="26" height="200" fill="#5a3518" />
  <rect x="1180" y="616" width="26" height="200" fill="#5a3518" />
  <rect x="560" y="616" width="18" height="150" fill="#3a2210" />
  <rect x="1110" y="616" width="18" height="150" fill="#3a2210" />
  <path d="M500 760 H1190" stroke="#3a2210" stroke-width="10" />
  <!-- Mehlstaub und ausgerollter Teig -->
  <ellipse cx="800" cy="556" rx="110" ry="22" fill="#f4e2c0" />
  ${flour}
  ${cookie(760, 552, 0, 0.8)}${cookie(800, 560, 1, 0.8)}${cookie(840, 550, 3, 0.8)}
  <!-- Nudelholz -->
  <g transform="rotate(-6 700 560)"><rect x="650" y="552" width="110" height="16" rx="8" fill="#e0b880" stroke="#8a5a2e" stroke-width="1.5" /><rect x="630" y="556" width="24" height="8" rx="4" fill="#8a5a2e" /><rect x="756" y="556" width="24" height="8" rx="4" fill="#8a5a2e" /></g>
  <!-- Backblech mit frischen Plätzchen, dampft noch -->
  <path d="M976 516 L1130 516 L1146 570 L966 570Z" fill="#8a8f9a" stroke="#4a4e58" stroke-width="2" />
  ${trayCookies}
  <circle class="steam" cx="1030" cy="500" r="7" fill="#fff" opacity=".6" />
  <circle class="steam s2" cx="1080" cy="496" r="6" fill="#fff" opacity=".6" />
  <circle class="steam" style="animation-delay:.6s" cx="1110" cy="502" r="5" fill="#fff" opacity=".6" />
  <!-- Kerze auf dem Tisch -->
  <circle cx="900" cy="502" r="30" fill="url(#d14candle)" />
  <rect x="894" y="500" width="12" height="34" rx="2" fill="#f4ead4" />
  <rect x="884" y="532" width="32" height="6" rx="3" fill="#c8b07a" />
  <path class="flame f2" d="M900 486 C 905 492, 904 498, 900 499 C 896 498, 895 492, 900 486Z" fill="#ffd36a" filter="url(#d14glow)" />`;
}

// ───────────── Spots ─────────────

function ovenDoorSpot() {
  // Klappe des kleinen Nachback-Fachs unter dem Ofenmaul
  const x = 280, y = 626;
  return `
  <g class="spot" data-spot="ofenfach">
    <rect x="${x - 60}" y="${y - 36}" width="120" height="76" fill="transparent" />
    <rect x="${x - 50}" y="${y - 26}" width="100" height="56" rx="4" fill="#1a0a04" />
    <rect x="${x - 46}" y="${y - 22}" width="92" height="48" fill="#5a1a08" />
    <circle cx="${x}" cy="${y + 2}" r="26" fill="url(#d14ovenglow)" />
    ${giftBox(x, y + 2, '#c8102e', '#ffd34d', 0.8)}
    <g class="mover mover-d14hatch">
      <rect x="${x - 50}" y="${y - 26}" width="100" height="56" rx="4" fill="#2e2e36" stroke="#111" stroke-width="3" />
      <path d="M${x - 40} ${y - 14} h80 M${x - 40} ${y + 18} h80" stroke="#55555f" stroke-width="2" />
      <rect x="${x - 18}" y="${y - 4}" width="36" height="8" rx="4" fill="#c0a060" />
    </g>
    <!-- es duftet verdächtig aus dem Fach -->
    <circle class="steam" cx="${x + 44}" cy="${y - 34}" r="5" fill="#fff" opacity=".5" />
    ${glitter(x + 58, y - 26, 0.6, 0.8)}
  </g>`;
}

function flourSackSpot() {
  // großer Mehlsack vorne links, oben umgeschlagen
  const x = 210, y = 770;
  return `
  <g class="spot" data-spot="mehlsack">
    <rect x="${x - 76}" y="${y - 110}" width="152" height="150" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 34}" rx="80" ry="12" fill="#000" opacity=".3" />
    <path d="M${x - 64} ${y + 34} C ${x - 80} ${y - 20}, ${x - 70} ${y - 76}, ${x - 54} ${y - 84} L${x + 54} ${y - 84} C ${x + 70} ${y - 76}, ${x + 80} ${y - 20}, ${x + 64} ${y + 34}Z" fill="url(#d14sack)" />
    <text x="${x}" y="${y - 10}" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#8a5a2e" text-anchor="middle">MEHL</text>
    <text x="${x}" y="${y + 12}" font-family="Georgia, serif" font-size="11" fill="#8a5a2e" text-anchor="middle">Type 405 · 25 kg</text>
    <ellipse cx="${x}" cy="${y - 84}" rx="54" ry="12" fill="#f8f4ea" />
    ${giftBox(x, y - 90, '#2b7bc4', '#fff', 0.85)}
    <g class="mover mover-d14sack">
      <path d="M${x - 58} ${y - 84} C ${x - 40} ${y - 110}, ${x + 40} ${y - 110}, ${x + 58} ${y - 84} L${x + 52} ${y - 70} C ${x + 20} ${y - 80}, ${x - 20} ${y - 80}, ${x - 52} ${y - 70}Z" fill="#d8c69e" stroke="#a8906a" stroke-width="2" />
      <path d="M${x - 40} ${y - 96} q 40 -10 80 0" stroke="#a8906a" stroke-width="1.5" fill="none" />
    </g>
    <!-- Mehlwölkchen und ein blauer Bandzipfel -->
    <path d="M${x + 30} ${y - 98} q 10 -12 18 -4" stroke="#2b7bc4" stroke-width="3.5" fill="none" />
    <circle cx="${x - 70}" cy="${y + 30}" r="10" fill="#fff" opacity=".5" /><circle cx="${x - 84}" cy="${y + 26}" r="6" fill="#fff" opacity=".4" />
    ${glitter(x + 64, y - 96, 1.2, 0.8)}
  </g>`;
}

function cookieTinSpot() {
  // Blechdose auf dem Regal – der Deckel sitzt ein bisschen schief
  const x = 1250, y = 272;
  return `
  <g class="spot" data-spot="keksdose">
    <rect x="${x - 46}" y="${y - 50}" width="92" height="80" fill="transparent" />
    <rect x="${x - 36}" y="${y - 24}" width="72" height="52" rx="6" fill="#1f6b4a" stroke="#0f3a28" stroke-width="2" />
    <path d="M${x - 36} ${y - 6} h72 M${x - 36} ${y + 14} h72" stroke="#e0b84a" stroke-width="3" />
    <text x="${x}" y="${y + 9}" font-family="Georgia, serif" font-size="10" fill="#f4ead4" text-anchor="middle">Plätzchen</text>
    ${giftBox(x, y - 20, '#7b2d8b', '#ffd34d', 0.75)}
    <g class="mover mover-d14lid">
      <rect x="${x - 40}" y="${y - 34}" width="80" height="14" rx="4" fill="#257a56" stroke="#0f3a28" stroke-width="2" transform="rotate(-5 ${x} ${y - 27})" />
      <circle cx="${x}" cy="${y - 30}" r="4" fill="#e0b84a" />
    </g>
    ${glitter(x + 42, y - 40, 0.3, 0.8)}
  </g>`;
}

function drawerSpot() {
  // Schublade im Knettisch – mit Messingknauf
  const x = 900, y = 603;
  return `
  <g class="spot" data-spot="schublade">
    <rect x="${x - 60}" y="${y - 30}" width="120" height="66" fill="transparent" />
    <rect x="${x - 50}" y="${y - 12}" width="100" height="26" fill="#1a0e06" />
    ${giftBox(x, y + 18, '#e0a100', '#c8102e', 0.75)}
    <g class="mover mover-drawer">
      <rect x="${x - 50}" y="${y - 12}" width="100" height="26" rx="2" fill="#8a5a2e" stroke="#3a2210" stroke-width="2" />
      <circle cx="${x}" cy="${y + 1}" r="5" fill="#e0b84a" stroke="#8a6a20" stroke-width="1.5" />
    </g>
    ${glitter(x + 56, y - 4, 1.5, 0.7)}
  </g>`;
}

function gingerHouseSpot() {
  // Lebkuchenhaus auf dem Tisch – das Dach lässt sich abheben
  const x = 600, y = 520;
  return `
  <g class="spot" data-spot="lebkuchenhaus">
    <rect x="${x - 56}" y="${y - 96}" width="112" height="110" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 4}" rx="56" ry="8" fill="#fff" opacity=".85" />
    <rect x="${x - 40}" y="${y - 50}" width="80" height="54" fill="#b5642a" stroke="#7a3d14" stroke-width="2" />
    <path d="M${x - 10} ${y + 4} v-26 q 10 -12 20 0 v26Z" fill="#5a2a10" />
    <rect x="${x - 32}" y="${y - 40}" width="16" height="14" fill="#ffcf6a" stroke="#fff" stroke-width="2" />
    <rect x="${x + 16}" y="${y - 40}" width="16" height="14" fill="#ffcf6a" stroke="#fff" stroke-width="2" />
    ${[-30, -14, 2, 18].map((dx, i) => `<circle cx="${x + dx + 6}" cy="${y - 6}" r="3" fill="${['#c8102e', '#2b7bc4', '#e0b84a', '#1f7a4d'][i]}" />`).join('')}
    ${giftBox(x, y - 54, '#1f7a4d', '#fff', 0.7)}
    <g class="mover mover-d14roof">
      <path d="M${x - 52} ${y - 46} L${x} ${y - 90} L${x + 52} ${y - 46}Z" fill="#9a5222" stroke="#7a3d14" stroke-width="2" />
      <path d="M${x - 52} ${y - 46} L${x} ${y - 90} L${x + 52} ${y - 46}" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round" />
      <path d="M${x - 36} ${y - 54} q 6 6 12 0 q 6 6 12 0 q 6 6 12 0 q 6 6 12 0 q 6 6 12 0 q 6 6 12 0" stroke="#fff" stroke-width="2.5" fill="none" />
      <rect x="${x + 18}" y="${y - 88}" width="12" height="22" fill="#b5642a" stroke="#fff" stroke-width="2" />
    </g>
    ${glitter(x - 54, y - 70, 0.9, 0.8)}
  </g>`;
}

function apronSpot() {
  // Bäckerschürze am Haken an der rechten Wand – die Tasche beult sich
  const x = 1440, y = 500;
  return `
  <g class="spot" data-spot="schuerze">
    <rect x="${x - 50}" y="${y - 80}" width="100" height="160" fill="transparent" />
    <path d="M${x - 8} ${y - 74} q 8 -10 16 0" stroke="#999" stroke-width="4" fill="none" />
    <path d="M${x - 24} ${y - 66} q 24 -20 48 0" stroke="#f4f4f4" stroke-width="4" fill="none" />
    <path d="M${x - 24} ${y - 66} L${x + 24} ${y - 66} L${x + 26} ${y - 26} L${x + 42} ${y - 20} L${x + 38} ${y + 70} L${x - 38} ${y + 70} L${x - 42} ${y - 20} L${x - 26} ${y - 26}Z" fill="#f4f0e6" stroke="#c8beaa" stroke-width="2" />
    <path d="M${x - 38} ${y + 58} h76" stroke="#c8102e" stroke-width="4" />
    <circle cx="${x - 10}" cy="${y - 44}" r="5" fill="#f2d8b0" /><circle cx="${x + 8}" cy="${y - 50}" r="3" fill="#f2d8b0" />
    ${giftBox(x, y + 12, '#c8102e', '#fff', 0.75)}
    <g class="mover mover-d14pocket">
      <path d="M${x - 30} ${y - 4} h60 v40 q -30 10 -60 0Z" fill="#e8e0cc" stroke="#c8beaa" stroke-width="2" />
      <path d="M${x - 30} ${y + 2} h60" stroke="#c8102e" stroke-width="3" stroke-dasharray="6 4" />
    </g>
    <!-- rote Schleife lugt aus der Tasche -->
    <path d="M${x + 14} ${y - 4} q 4 -12 12 -8 q -2 6 -6 8" fill="#c8102e" />
    ${glitter(x - 40, y - 4, 0.4, 0.8)}
  </g>`;
}

function cuckooSpot() {
  // Kuckucksuhr zwischen Fenster und Regal – hinter dem Türchen wartet der geheime Brief
  const x = 1060, y = 210;
  return `
  <g class="spot" data-spot="kuckucksuhr">
    <rect x="${x - 46}" y="${y - 66}" width="92" height="180" fill="transparent" />
    <path d="M${x - 44} ${y - 26} L${x} ${y - 66} L${x + 44} ${y - 26}Z" fill="#4a2c14" />
    <path d="M${x - 40} ${y - 30} L${x} ${y - 62} L${x + 40} ${y - 30}" stroke="#eef4ff" stroke-width="4" fill="none" />
    <rect x="${x - 34}" y="${y - 30}" width="68" height="74" fill="#8a5a2e" stroke="#4a2c14" stroke-width="3" />
    <circle cx="${x}" cy="${y + 16}" r="20" fill="#f4ead4" stroke="#4a2c14" stroke-width="2" />
    <path d="M${x} ${y + 16} v-13 M${x} ${y + 16} l 9 4" stroke="#2a2a2a" stroke-width="2.5" stroke-linecap="round" />
    ${[0, 3, 6, 9].map(h => { const a = h / 12 * Math.PI * 2; return `<circle cx="${f(x + Math.sin(a) * 16)}" cy="${f(y + 16 - Math.cos(a) * 16)}" r="1.6" fill="#2a2a2a" />`; }).join('')}
    <rect x="${x - 10}" y="${y - 26}" width="20" height="20" fill="#2a1408" />
    ${scroll(x, y - 16)}
    <g class="mover mover-d14cuckoo">
      <rect x="${x - 10}" y="${y - 26}" width="20" height="20" fill="#6b4220" stroke="#3a2210" stroke-width="1.5" />
      <circle cx="${x + 6}" cy="${y - 16}" r="1.5" fill="#e0b84a" />
    </g>
    <!-- Pendel und Tannenzapfen-Gewichte -->
    <g transform="translate(${x} ${y + 44})"><g class="pendulum"><path d="M0 0 v 50" stroke="#c0a060" stroke-width="2" /><circle cy="56" r="9" fill="#e0b84a" stroke="#8a6a20" stroke-width="1.5" /></g></g>
    <path d="M${x - 18} ${y + 44} v 34 M${x + 18} ${y + 44} v 50" stroke="#2a2a2a" stroke-width="1.5" />
    <ellipse cx="${x - 18}" cy="${y + 86}" rx="6" ry="11" fill="#6b4220" /><ellipse cx="${x + 18}" cy="${y + 102}" rx="6" ry="11" fill="#6b4220" />
    <!-- ein Papierzipfel klemmt im Türchen -->
    <path d="M${x + 10} ${y - 12} l 9 4 l -2 6 l -7 -3Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="1" />
    ${glitter(x + 40, y - 40, 1.0, 0.7)}
  </g>`;
}

function catSpot() {
  // rote Katze schläft auf der Fensterbank
  const x = 700, y = 440;
  return `
  <g class="spot decoy" data-spot="katze">
    <rect x="${x - 52}" y="${y - 50}" width="104" height="56" fill="transparent" />
    <g transform="translate(${x + 40} ${y - 8})"><g class="d14-tail"><path d="M0 0 q 22 -4 20 -28 q -2 -10 -8 -8" stroke="#d9782e" stroke-width="9" fill="none" stroke-linecap="round" /></g></g>
    <ellipse cx="${x}" cy="${y - 16}" rx="44" ry="18" fill="#e0863a" />
    <path d="M${x - 20} ${y - 30} q 6 10 0 24 M${x} ${y - 33} q 6 12 0 28 M${x + 20} ${y - 30} q 6 10 0 24" stroke="#b8621e" stroke-width="3" fill="none" />
    <circle cx="${x - 38}" cy="${y - 20}" r="16" fill="#e0863a" />
    <path d="M${x - 50} ${y - 30} l 2 -14 l 9 9Z M${x - 34} ${y - 34} l 6 -12 l 5 12Z" fill="#e0863a" />
    <path d="M${x - 46} ${y - 20} q 4 3 8 0 M${x - 34} ${y - 20} q 4 3 8 0" stroke="#3a2210" stroke-width="2" fill="none" />
    <circle cx="${x - 40}" cy="${y - 13}" r="2" fill="#c8506a" />
    <g class="zzz" font-family="Georgia, serif" fill="#fff4c4" font-size="14"><text x="${x - 26}" y="${y - 44}">z</text><text x="${x - 16}" y="${y - 54}">z</text><text x="${x - 6}" y="${y - 64}" font-size="18">Z</text></g>
  </g>`;
}

function doughSpot() {
  // Schüssel mit Hefeteig, der langsam über den Rand quillt
  const x = 720, y = 516;
  return `
  <g class="spot decoy" data-spot="hefeteig">
    <rect x="${x - 50}" y="${y - 58}" width="100" height="74" fill="transparent" />
    <g transform="translate(${x} ${y - 16})"><g class="d14-rise"><ellipse cx="0" cy="0" rx="40" ry="24" fill="#f6e7c4" /><ellipse cx="-12" cy="-8" rx="10" ry="5" fill="#fff" opacity=".6" /><circle cx="14" cy="-6" r="3" fill="#e6d2a4" /><circle cx="-4" cy="4" r="2" fill="#e6d2a4" /></g></g>
    <path d="M${x - 44} ${y - 16} L${x + 44} ${y - 16} L${x + 32} ${y + 12} L${x - 32} ${y + 12}Z" fill="#3d6aa8" stroke="#24426e" stroke-width="2" />
    <path d="M${x - 36} ${y - 4} h72" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" opacity=".8" />
    <path d="M${x - 46} ${y - 16} h92" stroke="#5a86c4" stroke-width="5" stroke-linecap="round" />
  </g>`;
}

function mouseSpot() {
  // Maus unter dem Tisch knabbert ein Plätzchen
  const x = 1330, y = 800;
  return `
  <g class="spot decoy" data-spot="maus">
    <rect x="${x - 50}" y="${y - 40}" width="100" height="56" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 10}" rx="44" ry="7" fill="#000" opacity=".3" />
    <g class="d14-nibble">
      <ellipse cx="${x}" cy="${y - 6}" rx="22" ry="14" fill="#9a9aa6" />
      <circle cx="${x + 20}" cy="${y - 12}" r="10" fill="#9a9aa6" />
      <circle cx="${x + 16}" cy="${y - 24}" r="7" fill="#c0a0b0" stroke="#9a9aa6" stroke-width="2" />
      <circle cx="${x + 24}" cy="${y - 14}" r="1.8" fill="#111" />
      <circle cx="${x + 30}" cy="${y - 10}" r="2" fill="#e08a9a" />
      <path d="M${x + 28} ${y - 10} l 12 -4 M${x + 28} ${y - 8} l 12 2" stroke="#666" stroke-width="1" />
    </g>
    <path d="M${x - 22} ${y - 2} q -20 4 -24 -14" stroke="#b08090" stroke-width="2.5" fill="none" />
    ${cookie(x + 40, y - 2, 2, 0.9)}
    <circle cx="${x + 48}" cy="${y + 6}" r="1.5" fill="#e3b46c" /><circle cx="${x + 32}" cy="${y + 8}" r="1.2" fill="#e3b46c" />
  </g>`;
}

function foreground() {
  let dust = '';
  for (let i = 0; i < 22; i++) dust += `<circle class="d14-dust" style="--d:${f(r(0, 6))}s" cx="${f(r(150, 1450))}" cy="${f(r(200, 700))}" r="${f(r(1, 2.2))}" fill="#fff4d8" opacity=".6" />`;
  return `
  <!-- Korb mit Tannenzapfen und Plätzchenteller vorne rechts -->
  <path d="M1460 900 L1470 820 Q 1530 800 1590 820 L1600 900Z" fill="#a8703a" />
  <path d="M1470 836 h120 M1468 856 h124 M1466 876 h128" stroke="#6b4220" stroke-width="3" />
  ${[1490, 1520, 1550, 1575].map(x => `<ellipse cx="${x}" cy="812" rx="12" ry="16" fill="#6b4220" stroke="#3a2210" stroke-width="2" />`).join('')}
  <!-- Mehlspuren am Boden -->
  ${[[400, 840], [460, 870], [980, 860], [1040, 830]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="#fff" opacity=".18" />`).join('')}
  <g pointer-events="none">${dust}</g>`;
}

function buildSvg() {
  seed = 1414;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${defs()}
  ${room()}
  ${windowView()}
  ${oven()}
  ${shelfAndPots()}
  ${wreathAndLights()}
  ${table()}
  ${foreground()}
  ${catSpot()}
  ${doughSpot()}
  ${mouseSpot()}
  ${cuckooSpot()}
  ${cookieTinSpot()}
  ${gingerHouseSpot()}
  ${drawerSpot()}
  ${apronSpot()}
  ${ovenDoorSpot()}
  ${flourSackSpot()}
  <rect width="1600" height="900" fill="url(#d14vignette)" pointer-events="none" />
</svg>`;
}

export const DAY14 = {
  day: 14,
  title: 'Weihnachtsbäckerei im Klosterdorf Ottobeuren',
  intro: 'Spätabends in der alten Backstube am Marktplatz von Ottobeuren: Der Holzofen knistert, auf dem großen ' +
    'Knettisch dampfen die ersten Plätzchen, und durchs Bogenfenster leuchten die verschneiten Türme der Basilika. ' +
    'Zwischen Mehlsäcken, Keksdosen und Lebkuchen haben die Bäckerwichtel sechs Geschenke und einen geheimen Brief ' +
    'versteckt. Schürze an, Ärmel hoch – und bitte nicht alle Plätzchen vor dem Suchen naschen!',
  buildSvg,
  spots: [
    { id: 'ofenfach', kind: 'gift', giftId: 'chililebkuchen' },
    { id: 'mehlsack', kind: 'gift', giftId: 'backwaage' },
    { id: 'keksdose', kind: 'gift', giftId: 'zimtsterne' },
    { id: 'schublade', kind: 'gift', giftId: 'heissklebepistole' },
    { id: 'lebkuchenhaus', kind: 'gift', giftId: 'kinogutschein' },
    { id: 'schuerze', kind: 'gift', giftId: 'baeckerschuerze' },
    { id: 'kuckucksuhr', kind: 'message' },
    { id: 'katze', kind: 'decoy', text: 'Die Backstubenkatze blinzelt nur kurz. „Ich bewache hier die Butter. Seit Stunden. Sehr anstrengend.“ Dann schläft sie weiter. 🐈' },
    { id: 'hefeteig', kind: 'decoy', text: 'Du stupst den Hefeteig an – er seufzt, plustert sich auf und wächst beleidigt noch ein Stückchen weiter. 🍞' },
    { id: 'maus', kind: 'decoy', text: 'Die Maus hält dir ein angeknabbertes Plätzchen hin: „Qualitätskontrolle! Leider nur noch ein halbes übrig.“ 🐭' },
  ],
};
