// Tag 15 · Lichterhafen in Romanshorn
// Abendnebel am alten Fährsteg: Die letzte Fähre nach Friedrichshafen liegt mit Lichterketten an der Reling
// vertäut, am Kai dampft ein Stand mit roter Thai-Currysuppe, daneben ein Fischerschuppen mit Netzen und Bojen,
// ein trotziger Strandkorb, das Hafenbüro mit selbst gemaltem Plakat – und draußen auf der Mole glimmt der Leuchtturm.

let seed = 1515;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d15sparkle)" />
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
      <circle r="38" fill="url(#d15sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1) =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="#fff8d8" />`;

const BULBS = ['#ffd36a', '#ff6a5a', '#8fe8ff', '#9ff0a0', '#fff4c4', '#ff9de0'];

// Lichterkette als Kurve mit Glühbirnen
function lightString(x0, y0, cx, cy, x1, y1, n, dOff = 0, size = 4) {
  let s = `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="#1a1a22" stroke-width="1.5" fill="none" />`;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
    s += `<circle class="twinkle" style="--d:${f(((i + dOff) * 0.31) % 2)}s" cx="${f(x)}" cy="${f(y + size)}" r="${size}" fill="${BULBS[(i + dOff) % BULBS.length]}" filter="url(#d15glow)" />`;
  }
  return s;
}

function defs() {
  return `
  <defs>
    <linearGradient id="d15sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1230" />
      <stop offset=".55" stop-color="#2a3566" />
      <stop offset="1" stop-color="#6a6f98" />
    </linearGradient>
    <linearGradient id="d15lake" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3c4a78" />
      <stop offset=".5" stop-color="#1e2a4e" />
      <stop offset="1" stop-color="#0e1630" />
    </linearGradient>
    <linearGradient id="d15quay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a3a30" />
      <stop offset="1" stop-color="#22180f" />
    </linearGradient>
    <linearGradient id="d15wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a6a3e" />
      <stop offset="1" stop-color="#5a3a1e" />
    </linearGradient>
    <linearGradient id="d15shed" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4a3424" />
      <stop offset=".5" stop-color="#6a4a32" />
      <stop offset="1" stop-color="#3a281a" />
    </linearGradient>
    <linearGradient id="d15hull" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a3c6a" />
      <stop offset="1" stop-color="#121a34" />
    </linearGradient>
    <linearGradient id="d15white" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eef2f8" />
      <stop offset="1" stop-color="#b8c2d4" />
    </linearGradient>
    <linearGradient id="d15fog" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c8d0e8" stop-opacity="0" />
      <stop offset=".5" stop-color="#c8d0e8" stop-opacity=".35" />
      <stop offset="1" stop-color="#c8d0e8" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="d15beamL" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#fff3b0" stop-opacity=".8" />
      <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="d15beamR" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff3b0" stop-opacity=".6" />
      <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="d15wicker" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b89060" />
      <stop offset=".5" stop-color="#dcb986" />
      <stop offset="1" stop-color="#a07a4a" />
    </linearGradient>
    <radialGradient id="d15lamp"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".9" /><stop offset="1" stop-color="#ffe6a0" stop-opacity="0" /></radialGradient>
    <radialGradient id="d15moon"><stop offset=".3" stop-color="#fdf6dc" stop-opacity=".9" /><stop offset="1" stop-color="#fdf6dc" stop-opacity="0" /></radialGradient>
    <radialGradient id="d15curry" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ff6a3a" /><stop offset="1" stop-color="#b8261a" /></radialGradient>
    <radialGradient id="d15sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d15vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#050818" stop-opacity=".7" /></radialGradient>
    <pattern id="d15check" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="#b81c2a" /><rect width="8" height="8" fill="#e8d8c0" opacity=".55" /><rect x="8" y="8" width="8" height="8" fill="#e8d8c0" opacity=".55" />
    </pattern>
    <pattern id="d15mesh" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0 H10 M0 0 V10" stroke="#c8b48a" stroke-width="1.2" fill="none" />
    </pattern>
    <filter id="d15glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d15blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
  </defs>`;
}

// ───────────── Hintergrund ─────────────

function sky() {
  let stars = '';
  for (let i = 0; i < 60; i++) stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(0, 1600))}" cy="${f(r(10, 250))}" r="${f(r(0.6, 1.8))}" fill="#fff" opacity="${f(r(0.4, 0.9))}" />`;
  // Lichter von Friedrichshafen am anderen Ufer
  let shore = '';
  for (let i = 0; i < 70; i++) {
    const x = r(700, 1600), y = r(392, 404);
    shore += `<circle class="twinkle" style="--d:${f(r(0, 4))}s" cx="${f(x)}" cy="${f(y)}" r="${f(r(1, 2.2))}" fill="${['#ffd890', '#fff4d8', '#ffb870'][i % 3]}" opacity=".85" />`;
  }
  return `
  <rect width="1600" height="460" fill="url(#d15sky)" />
  ${stars}
  <circle cx="1330" cy="120" r="90" fill="url(#d15moon)" opacity=".7" />
  <circle cx="1330" cy="120" r="30" fill="#fbf3d6" opacity=".85" />
  <!-- ferne Hügel und das Ufer gegenüber -->
  <path d="M0 410 Q 200 380 400 396 T 800 386 T 1200 392 T 1600 384 V420 H0Z" fill="#3a4470" opacity=".7" />
  <path d="M700 404 Q 900 394 1100 400 T 1600 396 V412 H700Z" fill="#232a4e" />
  <rect x="1180" y="378" width="10" height="24" fill="#232a4e" /><path d="M1176 380 l9 -14 l9 14Z" fill="#232a4e" />
  <rect x="1240" y="372" width="12" height="30" fill="#232a4e" /><path d="M1236 374 l10 -16 l10 16Z" fill="#232a4e" />
  ${shore}
  <g pointer-events="none"><g class="d15-fog" style="--d:0s"><rect x="-200" y="330" width="2000" height="110" fill="url(#d15fog)" /></g></g>`;
}

function lake() {
  let waves = '';
  for (let i = 0; i < 26; i++) {
    const y = r(420, 600), x = r(0, 1560), w = r(30, 120);
    waves += `<path d="M${f(x)} ${f(y)} q ${f(w / 4)} -3 ${f(w / 2)} 0 t ${f(w / 2)} 0" stroke="#8aa0d0" stroke-width="1.4" fill="none" opacity="${f(r(0.15, 0.45))}" />`;
  }
  // Lichtspiegelungen im Wasser
  let refl = '';
  for (let i = 0; i < 18; i++) {
    const x = r(780, 1450);
    refl += `<rect class="d15-shimmer" style="--d:${f(r(0, 3))}s" x="${f(x)}" y="${f(r(545, 575))}" width="${f(r(3, 6))}" height="${f(r(10, 28))}" rx="2" fill="${BULBS[i % BULBS.length]}" opacity=".5" />`;
  }
  return `
  <rect y="410" width="1600" height="200" fill="url(#d15lake)" />
  <g class="d15-wave">${waves}</g>
  <!-- Mondspur -->
  ${[0, 1, 2, 3, 4].map(i => `<rect class="d15-shimmer" style="--d:${i * 0.5}s" x="${1300 + i * 7 - 14}" y="${420 + i * 12}" width="${30 - i * 3}" height="3" rx="1.5" fill="#fbf3d6" opacity=".45" />`).join('')}
  ${refl}`;
}

function mole() {
  // steinerne Hafenmole mit dem kleinen Leuchtturm
  let stones = '';
  for (let x = 450; x < 800; x += 26) stones += `<rect x="${x}" y="${468 + (x % 3)}" width="24" height="12" rx="2" fill="#4a4e64" stroke="#2a2c3c" stroke-width="1" />`;
  return `
  <path d="M440 466 L800 466 L790 490 L440 490Z" fill="#3a3e54" />
  ${stones}
  <path d="M440 466 h360" stroke="#e8eef8" stroke-width="3" opacity=".8" />
  <!-- Leuchtturm -->
  <path d="M598 468 L606 270 L634 270 L642 468Z" fill="#f2f2f4" />
  <path d="M600 420 L640 420 L642 468 L598 468Z M603 340 L637 340 L639 380 L601 380Z M605 286 L635 286 L636 310 L604 310Z" fill="#c8202e" />
  <rect x="594" y="262" width="52" height="10" fill="#2a2c3c" />
  <path d="M592 262 h56" stroke="#e8eef8" stroke-width="2" />
  <path d="M594 262 v-6 M604 262 v-6 M614 262 v-6 M626 262 v-6 M636 262 v-6 M646 262 v-6" stroke="#2a2c3c" stroke-width="1.5" />
  <rect x="603" y="226" width="34" height="36" fill="#fff3b0" class="glow-pulse" filter="url(#d15glow)" />
  <path d="M603 226 v36 M614 226 v36 M626 226 v36 M637 226 v36" stroke="#2a2c3c" stroke-width="2" />
  <path d="M598 226 L620 202 L642 226Z" fill="#c8202e" stroke="#7a1018" stroke-width="1.5" />
  <path d="M600 224 L620 204 L628 212" stroke="#fff" stroke-width="3" fill="none" opacity=".85" />
  <circle cx="620" cy="198" r="4" fill="#2a2c3c" />
  <path d="M598 468 h44" stroke="#fff" stroke-width="3" opacity=".7" />
  <circle cx="620" cy="244" r="70" fill="url(#d15lamp)" opacity=".5" pointer-events="none" />`;
}

function beam() {
  // Lichtkegel, der über den See streicht (eine innere Gruppe wird animiert)
  return `
  <g pointer-events="none">
    <g class="d15-beam">
      <path d="M620 244 L-40 170 L-40 320Z" fill="url(#d15beamL)" />
      <path d="M620 244 L1100 214 L1100 270Z" fill="url(#d15beamR)" />
    </g>
  </g>`;
}

function ferry() {
  // Die letzte Fähre, vertäut am Steg
  let windows = '';
  for (let x = 870; x < 1390; x += 34) windows += `<rect x="${x}" y="366" width="22" height="22" rx="4" fill="#ffd890" opacity="${f(r(0.65, 1))}" />`;
  let windows2 = '';
  for (let x = 970; x < 1290; x += 32) windows2 += `<rect x="${x}" y="312" width="20" height="18" rx="3" fill="#ffe4a8" opacity="${f(r(0.55, 1))}" />`;
  let portholes = '';
  for (let x = 860; x < 1420; x += 46) portholes += `<circle cx="${x}" cy="468" r="6" fill="#ffd890" opacity=".7" stroke="#0b1022" stroke-width="2" />`;
  let rail = '';
  for (let x = 846; x <= 1404; x += 12) rail += `<line x1="${x}" y1="348" x2="${x}" y2="336" stroke="#dfe6f2" stroke-width="1.2" />`;
  let rail2 = '';
  for (let x = 790; x <= 1450; x += 12) rail2 += `<line x1="${x}" y1="420" x2="${x}" y2="404" stroke="#dfe6f2" stroke-width="1.2" />`;
  return `
  <g id="d15ferry">
    <!-- Rumpf -->
    <path d="M760 420 L1470 420 L1452 540 L840 540 Q 790 510 760 420Z" fill="url(#d15hull)" />
    <path d="M766 432 L1466 432" stroke="#c8202e" stroke-width="7" />
    <path d="M840 530 L1452 530" stroke="#c8202e" stroke-width="5" opacity=".8" />
    ${portholes}
    <text x="1050" y="508" font-family="Georgia, serif" font-size="18" fill="#e8eef8" text-anchor="middle" letter-spacing="3">MS WINTERSONNE</text>
    <text x="1050" y="524" font-family="Georgia, serif" font-size="10" fill="#a8b4d0" text-anchor="middle" letter-spacing="2">ROMANSHORN · FRIEDRICHSHAFEN</text>
    <!-- Hauptdeck -->
    <rect x="846" y="348" width="560" height="72" fill="url(#d15white)" />
    ${windows}
    <path d="M790 404 H1450" stroke="#dfe6f2" stroke-width="2" />${rail2}
    <!-- Oberdeck & Brücke -->
    <rect x="950" y="300" width="360" height="48" fill="url(#d15white)" />
    ${windows2}
    <path d="M846 336 H1404" stroke="#dfe6f2" stroke-width="2" />${rail}
    <rect x="1010" y="262" width="130" height="38" fill="#eef2f8" />
    <path d="M1016 270 h118 v16 h-118Z" fill="#1a2648" />
    <rect x="1024" y="272" width="22" height="12" fill="#ffe4a8" opacity=".8" /><rect x="1066" y="272" width="22" height="12" fill="#ffe4a8" opacity=".6" />
    <!-- Schornstein mit Rauch -->
    <path d="M1222 300 L1230 236 L1268 236 L1276 300Z" fill="#c8202e" />
    <path d="M1229 246 h40" stroke="#fff" stroke-width="6" />
    <rect x="1226" y="230" width="46" height="8" fill="#1a1a22" />
    <circle class="smoke" cx="1250" cy="222" r="10" fill="#c8cce0" opacity=".6" />
    <circle class="smoke" style="animation-delay:1.3s" cx="1256" cy="218" r="8" fill="#c8cce0" opacity=".6" />
    <circle class="smoke" style="animation-delay:2.6s" cx="1246" cy="214" r="12" fill="#c8cce0" opacity=".5" />
    <!-- Mast mit Lichterketten zum Bug und zum Heck -->
    <path d="M900 348 V190" stroke="#dfe6f2" stroke-width="4" />
    <path d="M884 214 h32" stroke="#dfe6f2" stroke-width="3" />
    <circle cx="900" cy="186" r="5" fill="#ff4a3a" class="twinkle" style="--d:.4s" filter="url(#d15glow)" />
    ${lightString(900, 194, 830, 300, 768, 420, 14, 0, 4)}
    ${lightString(900, 194, 1200, 210, 1466, 420, 26, 3, 4)}
    <!-- Lichterkette an der Reling -->
    ${lightString(790, 404, 1120, 420, 1450, 404, 30, 7, 3)}
    ${lightString(846, 336, 1125, 346, 1404, 336, 24, 11, 3)}
    <!-- kleine Weihnachtsbäume an Deck -->
    ${[1300, 1350].map(x => `<path d="M${x} 300 l-12 0 l12 -34 l12 34Z" fill="#1f5a3a" /><circle cx="${x}" cy="264" r="3" fill="#ffd34d" filter="url(#d15glow)" />`).join('')}
  </g>
  <!-- Spiegelung der Fähre -->
  <g opacity=".25" pointer-events="none"><path d="M840 544 L1452 544 L1440 600 L860 600Z" fill="#2a3c6a" filter="url(#d15blur)" /></g>
  <!-- Tau zum Poller -->
  <path d="M800 440 Q 860 560 960 622" stroke="#c8b48a" stroke-width="3" fill="none" />`;
}

function quay() {
  let planks = '';
  for (let y = 612; y < 900; y += 22 + (y - 612) * 0.08) planks += `<line x1="0" y1="${f(y)}" x2="1600" y2="${f(y)}" stroke="#1a120a" stroke-width="2" opacity=".55" />`;
  for (let i = -6; i <= 22; i++) {
    const x1 = 800 + (i * 90 - 800) * 0.7, x2 = 800 + (i * 90 - 800) * 1.5;
    planks += `<line x1="${f(x1)}" y1="612" x2="${f(x2)}" y2="900" stroke="#1a120a" stroke-width="1.2" opacity=".3" />`;
  }
  let snow = '';
  for (let i = 0; i < 30; i++) snow += `<ellipse cx="${f(r(0, 1600))}" cy="${f(r(625, 890))}" rx="${f(r(14, 50))}" ry="${f(r(3, 8))}" fill="#eef2fa" opacity="${f(r(0.4, 0.8))}" />`;
  // Pfützen mit Lichtspiegelung
  const puddles = [[560, 840, '#ffd890'], [1000, 870, '#ff9de0'], [260, 860, '#8fe8ff']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="60" ry="10" fill="#2a3456" opacity=".7" /><ellipse class="d15-shimmer" style="--d:${x / 400}s" cx="${x}" cy="${y}" rx="14" ry="3" fill="${c}" opacity=".5" />`).join('');
  return `
  <rect y="596" width="1600" height="20" fill="#3a3e54" />
  <path d="M0 596 H1600" stroke="#eef2fa" stroke-width="4" />
  <rect y="614" width="1600" height="286" fill="url(#d15quay)" />
  ${planks}
  ${puddles}
  ${snow}
  <!-- Fußspuren im Schnee -->
  ${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${640 + i * 34}" cy="${880 - i * 18 + (i % 2) * 8}" rx="7" ry="4" fill="#1a120a" opacity=".35" />`).join('')}`;
}

function lampPost(x, y0) {
  return `
  <circle cx="${x}" cy="${y0 + 14}" r="90" fill="url(#d15lamp)" opacity=".55" class="glow-pulse" pointer-events="none" />
  <rect x="${x - 4}" y="${y0 + 20}" width="8" height="${760 - y0 - 20}" fill="#1a1e2c" />
  <rect x="${x - 12}" y="${750}" width="24" height="12" rx="2" fill="#1a1e2c" />
  <path d="M${x - 14} ${y0 + 20} h28 l-5 -26 h-18Z" fill="#fff1b8" stroke="#1a1e2c" stroke-width="3" filter="url(#d15glow)" />
  <path d="M${x - 16} ${y0 - 6} h32 l-16 -12Z" fill="#1a1e2c" />
  <path d="M${x - 16} ${y0 - 8} q 16 -14 32 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
  <!-- Tannengirlande mit Schleife -->
  <path d="M${x - 6} ${y0 + 60} q 6 10 12 0" stroke="#1f5a3a" stroke-width="7" fill="none" />
  <path d="M${x} ${y0 + 66} l-9 8 l9 -2 l9 2Z" fill="#c8102e" />`;
}

function office() {
  // Hafenbüro mit verschneitem Dach – im Fenster hängt das selbst gestaltete Plakat (Spot weiter unten)
  return `
  <path d="M20 390 L150 300 L280 390Z" fill="#3a2a22" />
  <path d="M14 394 L150 296 L286 394 L276 398 L150 312 L24 398Z" fill="#f4f8ff" />
  <rect x="30" y="390" width="250" height="372" fill="#7a5a44" />
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<line x1="30" y1="${410 + i * 30}" x2="280" y2="${410 + i * 30}" stroke="#5a3e2c" stroke-width="2" />`).join('')}
  <rect x="70" y="402" width="170" height="26" rx="3" fill="#1a2648" />
  <text x="155" y="421" font-family="Georgia, serif" font-size="15" fill="#ffd890" text-anchor="middle" letter-spacing="2">HAFENBÜRO</text>
  <!-- Fensterrahmen -->
  <rect x="50" y="444" width="150" height="132" fill="#ffcf7a" class="glow-pulse" />
  <rect x="50" y="444" width="150" height="132" fill="none" stroke="#3a2414" stroke-width="8" />
  <rect x="44" y="576" width="162" height="10" fill="#f4f8ff" />
  <!-- Tür mit Kranz -->
  <rect x="214" y="580" width="54" height="182" fill="#2a4a6a" stroke="#1a2a3a" stroke-width="3" />
  <rect x="222" y="592" width="38" height="40" fill="#ffd890" opacity=".7" />
  <circle cx="260" cy="680" r="3.5" fill="#e0b84a" />
  <circle cx="241" cy="660" r="16" fill="none" stroke="#1f5a3a" stroke-width="8" />
  <path d="M241 674 l-6 10 M241 674 l6 10" stroke="#c8102e" stroke-width="3" />
  ${[0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2; return `<circle cx="${f(241 + Math.sin(a) * 16)}" cy="${f(660 - Math.cos(a) * 16)}" r="2.5" fill="#c8102e" />`; }).join('')}
  <!-- Lichterkette unter dem Dachrand -->
  ${lightString(30, 394, 155, 404, 280, 394, 12, 2, 3)}`;
}

function curryStand() {
  // Stand mit roter Thai-Currysuppe
  const stripes = [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${316 + i * 32} 486 h32 v34 q -16 10 -32 0Z" fill="${i % 2 ? '#f4f0e6' : '#c8202e'}" />`).join('');
  return `
  <rect x="326" y="500" width="8" height="250" fill="#5a3a1e" />
  <rect x="566" y="500" width="8" height="250" fill="#5a3a1e" />
  <rect x="330" y="520" width="240" height="80" fill="#2a1a12" opacity=".8" />
  <!-- Speisekarte -->
  <rect x="440" y="530" width="110" height="60" rx="4" fill="#1a1a1a" stroke="#8a6a3a" stroke-width="3" />
  <text x="495" y="550" font-family="Georgia, serif" font-size="11" fill="#fff" text-anchor="middle">Rotes Curry</text>
  <text x="495" y="566" font-family="Georgia, serif" font-size="10" fill="#ffd890" text-anchor="middle">mit Kokos 🌶🌶🌶</text>
  <text x="495" y="582" font-family="Georgia, serif" font-size="9" fill="#9ff0a0" text-anchor="middle">wärmt bis in die Zehen</text>
  <!-- Markise -->
  <path d="M306 470 L594 470 L590 486 L310 486Z" fill="#7a1018" />
  ${stripes}
  <path d="M306 468 L594 468" stroke="#f4f8ff" stroke-width="6" stroke-linecap="round" />
  <text x="450" y="463" font-family="Georgia, serif" font-size="16" font-weight="bold" fill="#ffd890" text-anchor="middle" filter="url(#d15glow)">CURRY AM KAI</text>
  ${lightString(316, 520, 450, 548, 584, 520, 12, 5, 3)}
  <!-- Chili-Girlande -->
  ${[0, 1, 2, 3, 4].map(i => `<path d="M${352 + i * 9} ${528 + i * 8} q 6 4 3 12 q -6 -2 -3 -12Z" fill="#e0201a" /><path d="M${352 + i * 9} ${528 + i * 8} l2 -4" stroke="#2a7a2a" stroke-width="2" />`).join('')}
  <!-- Theke -->
  <rect x="320" y="600" width="260" height="20" rx="3" fill="#a8703a" />
  <rect x="326" y="620" width="248" height="130" fill="url(#d15wood)" />
  ${[0, 1, 2, 3, 4].map(i => `<line x1="${326 + i * 62}" y1="620" x2="${326 + i * 62}" y2="750" stroke="#3a2210" stroke-width="2" />`).join('')}
  <!-- Suppentopf mit Dampf -->
  <ellipse cx="372" cy="600" rx="34" ry="6" fill="#000" opacity=".3" />
  <path d="M340 560 h64 v38 q -32 8 -64 0Z" fill="#9aa4b4" stroke="#5a6474" stroke-width="2" />
  <ellipse cx="372" cy="560" rx="32" ry="7" fill="url(#d15curry)" />
  <path d="M398 556 l26 -40" stroke="#5a6474" stroke-width="4" stroke-linecap="round" />
  <circle class="steam" cx="360" cy="544" r="8" fill="#fff" opacity=".5" />
  <circle class="steam s2" cx="382" cy="540" r="10" fill="#fff" opacity=".5" />
  <circle class="steam" style="animation-delay:.6s" cx="370" cy="530" r="7" fill="#fff" opacity=".4" />
  <!-- Schalen auf der Theke -->
  ${[430, 470, 510].map((x, i) => `<path d="M${x - 16} 596 h32 q -2 14 -16 14 q -14 0 -16 -14Z" fill="${['#f4f0e6', '#2b7bc4', '#f4f0e6'][i]}" stroke="#8a8a8a" stroke-width="1" /><ellipse cx="${x}" cy="596" rx="16" ry="3" fill="#e0502a" />`).join('')}
  <path d="M540 588 l14 -10 M546 590 l14 -10" stroke="#3a2210" stroke-width="2" />`;
}

function shed() {
  // Holzschuppen mit Fischernetzen, Bojen und Rudern
  let boards = '';
  for (let x = 1260; x < 1580; x += 22) boards += `<line x1="${x}" y1="430" x2="${x}" y2="770" stroke="#2a1a10" stroke-width="2" opacity=".6" />`;
  const buoys = [[1296, 520, '#e0402a'], [1536, 540, '#f08a2a'], [1330, 600, '#f4f0e6']].map(([x, y, c], i) => `
    <path d="M${x} 452 V${y - 18}" stroke="#c8b48a" stroke-width="2" />
    <g transform="translate(${x} ${y})"><g class="d15-swing" style="--d:${i * 0.7}s">
      <ellipse rx="16" ry="20" fill="${c}" stroke="#0004" stroke-width="2" />
      <path d="M-16 0 h32" stroke="${c === '#f4f0e6' ? '#c8202e' : '#fff'}" stroke-width="5" />
    </g></g>`).join('');
  return `
  <path d="M1240 440 L1410 360 L1590 440Z" fill="#3a2418" />
  <path d="M1232 444 L1410 356 L1598 444 L1586 450 L1410 372 L1244 450Z" fill="#f4f8ff" />
  <rect x="1250" y="440" width="330" height="330" fill="url(#d15shed)" />
  ${boards}
  <!-- offene Front -->
  <rect x="1360" y="470" width="150" height="190" fill="#1a1008" />
  <circle cx="1435" cy="500" r="60" fill="url(#d15lamp)" opacity=".5" />
  <path d="M1435 470 v14" stroke="#222" stroke-width="2" />
  <rect x="1426" y="484" width="18" height="22" rx="3" fill="#ffe08a" stroke="#222" stroke-width="2" filter="url(#d15glow)" />
  <!-- hängendes Netz im Schuppen -->
  <path d="M1370 480 Q 1400 600 1380 650 L1460 650 Q 1440 560 1500 480Z" fill="url(#d15mesh)" opacity=".8" />
  <circle cx="1388" cy="560" r="7" fill="#e0b84a" /><circle cx="1470" cy="540" r="6" fill="#e0b84a" />
  <!-- Ruder an der Wand -->
  <path d="M1270 470 L1300 720" stroke="#c89a5a" stroke-width="7" stroke-linecap="round" />
  <path d="M1296 690 q 10 30 6 60 q -14 -20 -12 -58Z" fill="#c89a5a" />
  <path d="M1556 470 L1530 720" stroke="#a87a3a" stroke-width="7" stroke-linecap="round" />
  ${buoys}
  <!-- Schild -->
  <rect x="1300" y="452" width="150" height="20" rx="3" fill="#2a4a6a" />
  <text x="1375" y="467" font-family="Georgia, serif" font-size="12" fill="#f4f8ff" text-anchor="middle" letter-spacing="1">FISCHEREI SEEBLICK</text>
  <!-- Lichterkette am Schuppen -->
  ${lightString(1250, 446, 1415, 452, 1580, 446, 14, 9, 3)}`;
}

// ───────────── Spots ─────────────

function lighthouseSpot() {
  // Kleines Turmfenster unter der Laterne – dahinter steckt der geheime Brief
  const x = 620, y = 324;
  return `
  <g class="spot" data-spot="leuchtturm">
    <rect x="${x - 34}" y="${y - 32}" width="68" height="64" fill="transparent" />
    <rect x="${x - 10}" y="${y - 14}" width="20" height="26" rx="10" fill="#1a1e2c" />
    ${scroll(x, y - 2, 0.55)}
    <g class="mover mover-d15shutter">
      <rect x="${x - 10}" y="${y - 14}" width="20" height="26" rx="10" fill="#2a4a6a" stroke="#1a2a3a" stroke-width="2" />
      <path d="M${x - 6} ${y - 4} h12 M${x - 6} ${y + 2} h12" stroke="#1a2a3a" stroke-width="1.5" />
    </g>
    <!-- ein Papierzipfel klemmt im Fensterladen -->
    <path d="M${x + 8} ${y + 4} l 9 3 l -2 6 l -8 -3Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="1" />
    ${glitter(x + 22, y - 16, 0.8, 0.8)}
  </g>`;
}

function ringSpot() {
  // rot-weißer Rettungsring an der Reling der Fähre
  const x = 812, y = 382;
  return `
  <g class="spot" data-spot="rettungsring">
    <rect x="${x - 38}" y="${y - 38}" width="76" height="76" fill="transparent" />
    <rect x="${x - 26}" y="${y - 26}" width="52" height="52" rx="4" fill="#dfe6f2" opacity=".9" />
    ${giftBox(x, y + 2, '#1f7a4d', '#ffd34d', 0.7)}
    <g class="mover mover-d15ring">
      <circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#f4f0e6" stroke-width="13" />
      <circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#c8202e" stroke-width="13" stroke-dasharray="18.85 18.85" />
      <circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#c8b48a" stroke-width="2" stroke-dasharray="4 6" />
      <circle cx="${x}" cy="${y}" r="17" fill="#2a3c6a" />
    </g>
    <!-- ein grüner Schleifenzipfel lugt hervor -->
    <path d="M${x + 24} ${y - 22} q 10 -6 12 4 q -6 2 -10 0" fill="#1f7a4d" />
    ${glitter(x - 30, y - 30, 0.2, 0.8)}
  </g>`;
}

function potShelfSpot() {
  // Regal mit gestapelten Suppentöpfen in der Theke – ein Deckel sitzt schief
  const x = 480, y = 690;
  return `
  <g class="spot" data-spot="suppenregal">
    <rect x="${x - 70}" y="${y - 60}" width="140" height="100" fill="transparent" />
    <rect x="${x - 68}" y="${y - 54}" width="136" height="90" fill="#2a1a10" />
    <path d="M${x - 68} ${y - 8} h136" stroke="#8a5a2e" stroke-width="5" />
    <path d="M${x - 68} ${y + 34} h136" stroke="#8a5a2e" stroke-width="5" />
    <!-- kleine Töpfe oben -->
    ${[-44, -10].map(dx => `<path d="M${x + dx - 14} ${y - 36} h28 v26 h-28Z" fill="#8a94a4" stroke="#4a5464" stroke-width="1.5" /><rect x="${x + dx - 16}" y="${y - 40}" width="32" height="5" rx="2" fill="#a8b2c2" />`).join('')}
    <!-- großer Topf unten links -->
    <path d="M${x - 58} ${y - 2} h50 v34 h-50Z" fill="#9aa4b4" stroke="#5a6474" stroke-width="1.5" />
    <!-- der verdächtige Topf rechts -->
    <path d="M${x + 6} ${y - 2} h52 v34 h-52Z" fill="#b84a2a" stroke="#6a2010" stroke-width="1.5" />
    <path d="M${x + 2} ${y + 6} h4 M${x + 58} ${y + 6} h4" stroke="#6a2010" stroke-width="4" stroke-linecap="round" />
    ${giftBox(x + 32, y - 6, '#e0a100', '#c8102e', 0.6)}
    <g class="mover mover-d15lid">
      <path d="M${x + 2} ${y - 4} q 30 -14 60 0Z" fill="#d86a4a" stroke="#6a2010" stroke-width="1.5" transform="rotate(-6 ${x + 32} ${y - 6})" />
      <circle cx="${x + 32}" cy="${y - 12}" r="3.5" fill="#3a2210" />
    </g>
    <!-- Schleifenzipfel lugt unter dem Deckel hervor -->
    <path d="M${x + 52} ${y - 4} q 8 -4 10 2" stroke="#c8102e" stroke-width="3" fill="none" />
    ${glitter(x + 62, y - 22, 1.1, 0.8)}
  </g>`;
}

function lampCrateSpot() {
  // Taschenlampen-Kiste des Hafenmeisters vor dem Hafenbüro
  const x = 130, y = 790;
  return `
  <g class="spot" data-spot="lampenkiste">
    <rect x="${x - 70}" y="${y - 60}" width="140" height="100" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 34}" rx="70" ry="9" fill="#000" opacity=".35" />
    <rect x="${x - 60}" y="${y - 30}" width="120" height="62" fill="#7a5a34" stroke="#3a2210" stroke-width="2" />
    <path d="M${x - 60} ${y - 10} h120 M${x - 60} ${y + 12} h120" stroke="#3a2210" stroke-width="1.5" opacity=".6" />
    <rect x="${x - 44}" y="${y - 6}" width="88" height="22" fill="#e8d8b0" />
    <text x="${x}" y="${y + 4}" font-family="Georgia, serif" font-size="9" fill="#3a2210" text-anchor="middle">TASCHENLAMPEN</text>
    <text x="${x}" y="${y + 13}" font-family="Georgia, serif" font-size="7" fill="#3a2210" text-anchor="middle">Eigentum des Hafenmeisters</text>
    <rect x="${x - 56}" y="${y - 32}" width="112" height="8" fill="#1a1008" />
    ${giftBox(x, y - 40, '#2b7bc4', '#fff', 0.7)}
    <g class="mover mover-d15cratelid">
      <rect x="${x - 64}" y="${y - 42}" width="128" height="14" rx="2" fill="#8a6a3e" stroke="#3a2210" stroke-width="2" />
      <ellipse cx="${x - 20}" cy="${y - 42}" rx="40" ry="5" fill="#f4f8ff" />
    </g>
    <!-- Lichtstrahl aus dem Spalt -->
    <path d="M${x + 40} ${y - 34} l 30 -24 l 8 6Z" fill="#fff3b0" opacity=".5" class="twinkle" style="--d:.9s" />
    ${glitter(x - 62, y - 44, 0.5, 0.8)}
  </g>`;
}

function benchSpot() {
  // Bank mit der vergessenen Kamera – darunter liegt ein Geschenk im Schnee
  const x = 870, y = 720;
  return `
  <g class="spot" data-spot="bank">
    <rect x="${x - 96}" y="${y - 70}" width="192" height="116" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 44}" rx="100" ry="10" fill="#000" opacity=".3" />
    <!-- Rückenlehne -->
    <rect x="${x - 88}" y="${y - 58}" width="176" height="12" rx="3" fill="#6a4a2a" />
    <rect x="${x - 88}" y="${y - 40}" width="176" height="12" rx="3" fill="#6a4a2a" />
    <path d="M${x - 88} ${y - 60} h176" stroke="#f4f8ff" stroke-width="4" stroke-linecap="round" />
    <!-- Beine -->
    <path d="M${x - 76} ${y - 60} v100 M${x + 76} ${y - 60} v100" stroke="#1a1e2c" stroke-width="7" />
    ${giftBox(x - 24, y + 26, '#c8102e', '#ffd34d', 0.7)}
    <g class="mover mover-d15drift">
      <path d="M${x - 64} ${y + 42} q 10 -34 40 -30 q 26 -6 34 30Z" fill="#eef2fa" />
      <ellipse cx="${x - 30}" cy="${y + 20}" rx="18" ry="6" fill="#fff" opacity=".8" />
    </g>
    <!-- Sitzfläche -->
    <rect x="${x - 94}" y="${y - 12}" width="188" height="14" rx="3" fill="#8a5a2e" />
    <path d="M${x - 94} ${y - 13} h188" stroke="#f4f8ff" stroke-width="5" stroke-linecap="round" />
    <!-- vergessene Kamera mit Raureif -->
    <rect x="${x + 22}" y="${y - 40}" width="52" height="30" rx="5" fill="#2a2a30" stroke="#111" stroke-width="2" />
    <rect x="${x + 28}" y="${y - 46}" width="16" height="8" rx="2" fill="#2a2a30" />
    <circle cx="${x + 48}" cy="${y - 25}" r="11" fill="#444" stroke="#888" stroke-width="2" />
    <circle cx="${x + 48}" cy="${y - 25}" r="7" fill="#9ab8d8" />
    <path d="M${x + 42} ${y - 30} l4 3 l-3 2 M${x + 50} ${y - 22} l3 3 M${x + 46} ${y - 32} l2 -2" stroke="#fff" stroke-width="1.4" />
    <circle cx="${x + 66}" cy="${y - 36}" r="2.5" fill="#c8202e" />
    <path d="M${x + 22} ${y - 30} q -20 10 -28 22" stroke="#7a1018" stroke-width="2.5" fill="none" />
    <!-- roter Bandzipfel im Schnee -->
    <path d="M${x - 2} ${y + 20} q 8 -10 14 -2" stroke="#ffd34d" stroke-width="3" fill="none" />
    ${glitter(x - 86, y + 24, 1.4, 0.8)}
  </g>`;
}

function beachChairSpot() {
  // verwitterter Strandkorb mit karierter Decke
  const x = 1150, y = 700;
  return `
  <g class="spot" data-spot="strandkorb">
    <rect x="${x - 80}" y="${y - 110}" width="160" height="200" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 86}" rx="84" ry="10" fill="#000" opacity=".35" />
    <!-- Korbschale mit Haube -->
    <path d="M${x - 72} ${y + 80} V${y - 40} Q ${x - 72} ${y - 108} ${x} ${y - 108} Q ${x + 72} ${y - 108} ${x + 72} ${y - 40} V${y + 80}Z" fill="url(#d15wicker)" stroke="#7a5a2a" stroke-width="3" />
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${x - 72} ${y - 40 + i * 14} h144" stroke="#8a6a3a" stroke-width="1.5" opacity=".5" />`).join('')}
    <path d="M${x - 70} ${y - 58} Q ${x} ${y - 140} ${x + 70} ${y - 58}" stroke="#f4f8ff" stroke-width="10" fill="none" stroke-linecap="round" />
    <!-- Innenraum mit Streifenpolster -->
    <path d="M${x - 56} ${y + 20} V${y - 36} Q ${x - 56} ${y - 90} ${x} ${y - 90} Q ${x + 56} ${y - 90} ${x + 56} ${y - 36} V${y + 20}Z" fill="#2a4a7a" />
    ${[-40, -20, 0, 20, 40].map(dx => `<rect x="${x + dx - 5}" y="${y - 80}" width="10" height="100" fill="#f4f0e6" opacity=".85" />`).join('')}
    <!-- Sitz -->
    <rect x="${x - 60}" y="${y + 14}" width="120" height="22" rx="4" fill="#c8a070" stroke="#7a5a2a" stroke-width="2" />
    <rect x="${x - 72}" y="${y + 36}" width="144" height="44" fill="url(#d15wicker)" stroke="#7a5a2a" stroke-width="2" />
    ${giftBox(x, y - 4, '#7b2d8b', '#ffd34d', 0.8)}
    <g class="mover mover-d15blanket">
      <path d="M${x - 58} ${y + 18} Q ${x - 40} ${y - 30} ${x} ${y - 26} Q ${x + 44} ${y - 34} ${x + 58} ${y + 18} L${x + 62} ${y + 40} L${x - 62} ${y + 40}Z" fill="url(#d15check)" stroke="#7a1018" stroke-width="2" />
      <path d="M${x - 62} ${y + 40} l 6 8 l 6 -8 l 6 8 l 6 -8 M${x + 38} ${y + 40} l 6 8 l 6 -8 l 6 8 l 6 -8" stroke="#e8d8c0" stroke-width="2" fill="none" />
    </g>
    <!-- Schnee auf dem Dach -->
    <path d="M${x - 64} ${y - 76} Q ${x} ${y - 132} ${x + 64} ${y - 76} q -20 -4 -30 2 q -34 -14 -60 0 q -20 -6 -38 -2Z" fill="#f4f8ff" />
    <!-- Schildchen -->
    <rect x="${x - 24}" y="${y + 50}" width="48" height="16" rx="2" fill="#f4f0e6" />
    <text x="${x}" y="${y + 62}" font-family="Georgia, serif" font-size="10" fill="#2a4a7a" text-anchor="middle">Nr. 24</text>
    <!-- ein lila Schleifenzipfel unter der Decke -->
    <path d="M${x + 10} ${y - 26} q 6 -12 14 -6" stroke="#7b2d8b" stroke-width="3.5" fill="none" />
    ${glitter(x + 76, y - 40, 0.7, 0.8)}
  </g>`;
}

function netSpot() {
  // aufgerolltes Fischernetz vor dem Schuppen
  const x = 1430, y = 730;
  return `
  <g class="spot" data-spot="fischernetz">
    <rect x="${x - 80}" y="${y - 60}" width="160" height="104" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 38}" rx="80" ry="10" fill="#000" opacity=".35" />
    ${giftBox(x - 10, y + 4, '#c8102e', '#fff', 0.75)}
    <g class="mover mover-d15net">
      <ellipse cx="${x}" cy="${y + 6}" rx="70" ry="34" fill="#6a5a3a" />
      <ellipse cx="${x}" cy="${y + 6}" rx="70" ry="34" fill="url(#d15mesh)" />
      <ellipse cx="${x}" cy="${y - 4}" rx="44" ry="18" fill="none" stroke="#c8b48a" stroke-width="3" />
      <ellipse cx="${x}" cy="${y - 2}" rx="24" ry="10" fill="none" stroke="#c8b48a" stroke-width="3" />
      ${[-50, -24, 4, 30, 54].map((dx, i) => `<ellipse cx="${x + dx}" cy="${y + 28 - Math.abs(dx) * 0.2}" rx="8" ry="5" fill="${i % 2 ? '#f08a2a' : '#e0b84a'}" stroke="#0004" />`).join('')}
      <path d="M${x - 40} ${y - 26} q 20 -10 50 0" fill="#f4f8ff" />
    </g>
    <!-- ein weißes Bändchen hängt aus den Maschen -->
    <path d="M${x - 62} ${y + 14} q -10 8 -6 18" stroke="#fff" stroke-width="3" fill="none" />
    ${glitter(x + 70, y - 34, 1.6, 0.8)}
  </g>`;
}

function posterSpot() {
  // selbst gestaltetes Plakat im Fenster des Hafenbüros
  const x = 125, y = 510;
  return `
  <g class="spot decoy" data-spot="plakat">
    <rect x="${x - 70}" y="${y - 62}" width="140" height="124" fill="transparent" />
    <rect x="${x - 46}" y="${y - 54}" width="92" height="112" fill="#f4ecd8" stroke="#c8b48a" stroke-width="2" transform="rotate(-3 ${x} ${y})" />
    <g transform="rotate(-3 ${x} ${y})">
      <circle cx="${x}" cy="${y - 26}" r="14" fill="#ffd34d" />
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return `<path d="M${f(x + Math.sin(a) * 17)} ${f(y - 26 - Math.cos(a) * 17)} L${f(x + Math.sin(a) * 23)} ${f(y - 26 - Math.cos(a) * 23)}" stroke="#e0a100" stroke-width="2.5" />`; }).join('')}
      <path d="M${x - 40} ${y - 4} q 10 -6 20 0 t 20 0 t 20 0 t 20 0" stroke="#2b7bc4" stroke-width="3" fill="none" />
      <text x="${x}" y="${y + 14}" font-family="Georgia, serif" font-size="9" font-weight="bold" fill="#2a4a7a" text-anchor="middle">Wintersonnwende</text>
      <text x="${x}" y="${y + 25}" font-family="Georgia, serif" font-size="9" font-weight="bold" fill="#2a4a7a" text-anchor="middle">am See</text>
      <text x="${x}" y="${y + 37}" font-family="Georgia, serif" font-size="7" fill="#7a1018" text-anchor="middle">Eintritt frei!</text>
      <text x="${x}" y="${y + 47}" font-family="Georgia, serif" font-size="6" fill="#3a2210" text-anchor="middle">Käsebrot mitbringen erlaubt 🧀</text>
    </g>
    <circle cx="${x - 42}" cy="${y - 54}" r="3" fill="#c8202e" /><circle cx="${x + 44}" cy="${y - 50}" r="3" fill="#c8202e" />
  </g>`;
}

function gullSpot() {
  // Möwe auf dem Poller – hat es auf dein Brötchen abgesehen
  const x = 986, y = 628;
  return `
  <g class="spot decoy" data-spot="moewe">
    <rect x="${x - 40}" y="${y - 96}" width="80" height="120" fill="transparent" />
    <!-- Poller -->
    <path d="M${x - 18} ${y + 20} V${y - 14} h36 V${y + 20}Z" fill="#2a2c3c" />
    <ellipse cx="${x}" cy="${y - 14}" rx="24" ry="8" fill="#3a3e54" />
    <ellipse cx="${x}" cy="${y - 18}" rx="22" ry="6" fill="#f4f8ff" />
    <path d="M${x - 18} ${y} q 18 8 36 0" stroke="#c8b48a" stroke-width="4" fill="none" />
    <g class="d15-gull">
      <ellipse cx="${x}" cy="${y - 40}" rx="22" ry="15" fill="#f4f6fa" />
      <path d="M${x - 4} ${y - 46} q 18 -6 30 8 q -14 4 -30 0Z" fill="#9aa4b8" />
      <path d="M${x + 20} ${y - 38} l 12 6 l -12 2Z" fill="#2a2c3c" />
      <circle cx="${x - 16}" cy="${y - 58}" r="12" fill="#f4f6fa" />
      <circle cx="${x - 20}" cy="${y - 61}" r="2.2" fill="#111" />
      <path d="M${x - 26} ${y - 66} l 9 3" stroke="#111" stroke-width="1.6" />
      <path d="M${x - 27} ${y - 58} l -16 3 l 16 3Z" fill="#f0b020" />
      <circle cx="${x - 38}" cy="${y - 56}" r="1.6" fill="#e0201a" />
      <path d="M${x - 6} ${y - 26} v12 M${x + 6} ${y - 26} v12" stroke="#f0a040" stroke-width="2.5" />
    </g>
  </g>`;
}

function snowmanSpot() {
  // Schneemann mit Kapitänsmütze – schwört auf die Berge
  const x = 700, y = 820;
  return `
  <g class="spot decoy" data-spot="schneemann">
    <rect x="${x - 56}" y="${y - 190}" width="112" height="210" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 12}" rx="56" ry="8" fill="#000" opacity=".3" />
    <g class="d15-sway">
      <circle cx="${x}" cy="${y - 30}" r="44" fill="#eef2fa" />
      <circle cx="${x}" cy="${y - 96}" r="32" fill="#f4f8ff" />
      <circle cx="${x}" cy="${y - 148}" r="24" fill="#f8fbff" />
      ${[-80, -100, -116].map(dy => `<circle cx="${x}" cy="${y + dy}" r="3.5" fill="#1a1e2c" />`).join('')}
      <circle cx="${x - 8}" cy="${y - 154}" r="3" fill="#1a1e2c" /><circle cx="${x + 8}" cy="${y - 154}" r="3" fill="#1a1e2c" />
      <path d="M${x} ${y - 146} l 22 4 l -22 4Z" fill="#f08a2a" />
      <path d="M${x - 10} ${y - 136} q 10 6 20 0" stroke="#1a1e2c" stroke-width="2" fill="none" />
      <path d="M${x - 24} ${y - 122} q 24 12 48 0 l -4 10 q -20 8 -40 0Z" fill="#2b7bc4" />
      <path d="M${x + 14} ${y - 116} l 6 30 l 8 -2 l -6 -28Z" fill="#2b7bc4" />
      <!-- Kapitänsmütze -->
      <path d="M${x - 26} ${y - 166} h52 v-10 q -26 -20 -52 0Z" fill="#f4f8ff" stroke="#1a2648" stroke-width="2" />
      <rect x="${x - 28}" y="${y - 168}" width="56" height="8" fill="#1a2648" />
      <path d="M${x - 30} ${y - 160} q 26 10 50 0" fill="#111" />
      <circle cx="${x}" cy="${y - 172}" r="4" fill="#e0b84a" />
      <!-- Ästchen-Arme, einer zeigt zu den Bergen -->
      <path d="M${x - 30} ${y - 96} L${x - 76} ${y - 132} M${x - 64} ${y - 122} l -4 -12" stroke="#5a3a1e" stroke-width="4" stroke-linecap="round" />
      <path d="M${x + 30} ${y - 96} L${x + 70} ${y - 80} M${x + 60} ${y - 84} l 8 -8" stroke="#5a3a1e" stroke-width="4" stroke-linecap="round" />
    </g>
  </g>`;
}

function buoySpot() {
  // kleine Glockenboje im Wasser, die nur leise bimmelt
  const x = 700, y = 560;
  return `
  <g class="spot decoy" data-spot="boje">
    <rect x="${x - 34}" y="${y - 58}" width="68" height="72" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 8}" rx="30" ry="5" fill="#8aa0d0" opacity=".35" />
    <g class="d15-bob">
      <path d="M${x - 20} ${y + 6} L${x - 14} ${y - 18} h28 L${x + 20} ${y + 6}Z" fill="#e0402a" stroke="#7a1018" stroke-width="2" />
      <path d="M${x - 17} ${y - 6} h34" stroke="#fff" stroke-width="4" />
      <path d="M${x - 10} ${y - 18} L${x} ${y - 42} L${x + 10} ${y - 18}" stroke="#2a2c3c" stroke-width="3" fill="none" />
      <path d="M${x - 7} ${y - 26} q 7 -14 14 0Z" fill="#e0b84a" />
      <circle cx="${x}" cy="${y - 44}" r="4" fill="#ffd34d" class="twinkle" style="--d:.2s" filter="url(#d15glow)" />
    </g>
    <text class="d15-ding" x="${x + 18}" y="${y - 40}" font-family="Georgia, serif" font-size="12" fill="#fff4c4" font-style="italic">bimm</text>
  </g>`;
}

function snowfall() {
  let s = '';
  for (let i = 0; i < 90; i++) s += `<circle class="d15-snow" style="--d:${f(r(0, 12))}s;--t:${f(r(9, 16))}s;--x:${f(r(-40, 40))}px" cx="${f(r(0, 1600))}" cy="${f(r(-40, 0))}" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.5, 0.95))}" />`;
  return `<g pointer-events="none">${s}</g>`;
}

function frontFog() {
  return `
  <g pointer-events="none" opacity=".7">
    <g class="d15-fog" style="--d:-8s"><rect x="-200" y="520" width="2000" height="140" fill="url(#d15fog)" /></g>
    <g class="d15-fog2"><rect x="-200" y="250" width="2000" height="120" fill="url(#d15fog)" opacity=".6" /></g>
  </g>`;
}

function buildSvg() {
  seed = 1515;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lichterhafen in Romanshorn">
  ${defs()}
  ${sky()}
  ${lake()}
  ${mole()}
  ${beam()}
  ${ferry()}
  ${quay()}
  ${frontFog()}
  ${lampPost(300, 380)}
  ${lampPost(1236, 400)}
  ${office()}
  ${curryStand()}
  ${shed()}
  ${lighthouseSpot()}
  ${ringSpot()}
  ${buoySpot()}
  ${posterSpot()}
  ${gullSpot()}
  ${snowmanSpot()}
  ${potShelfSpot()}
  ${benchSpot()}
  ${beachChairSpot()}
  ${netSpot()}
  ${lampCrateSpot()}
  ${snowfall()}
  <rect width="1600" height="900" fill="url(#d15vignette)" pointer-events="none" />
</svg>`;
}

export const DAY15 = {
  day: 15,
  title: 'Lichterhafen in Romanshorn',
  intro: 'Abendnebel über dem Bodensee: Am alten Fährsteg von Romanshorn liegt die letzte Fähre nach Friedrichshafen ' +
    'vertäut, ihre Reling funkelt voller Lichterketten. Am Kai dampft scharfe rote Currysuppe, im Schuppen hängen ' +
    'Netze und Bojen, und draußen auf der Mole glimmt der Leuchtturm. Irgendwo zwischen Strandkorb, Poller und ' +
    'Hafenbüro warten sechs Geschenke und ein geheimer Brief. Hände an der Suppe wärmen – und los!',
  buildSvg,
  spots: [
    { id: 'strandkorb', kind: 'gift', giftId: 'treibholzbrett' },
    { id: 'fischernetz', kind: 'gift', giftId: 'mostaepfel' },
    { id: 'rettungsring', kind: 'gift', giftId: 'segelkurs' },
    { id: 'suppenregal', kind: 'gift', giftId: 'suppenkelle' },
    { id: 'lampenkiste', kind: 'gift', giftId: 'leuchtturmbausatz' },
    { id: 'bank', kind: 'gift', giftId: 'kleinbildkamera' },
    { id: 'leuchtturm', kind: 'message' },
    { id: 'moewe', kind: 'decoy', text: 'Die Möwe mustert dein Brötchen sehr, sehr genau. „Nur mal kosten“, sagt ihr Blick. Du versteckst es lieber schnell in der Jackentasche. 🐦' },
    { id: 'schneemann', kind: 'decoy', text: 'Der Schneemann rückt seine Kapitänsmütze zurecht: „Seefahrt? Pah! Die Berge sind viel schöner als das Meer.“ Dass er mitten im Hafen steht, ignoriert er tapfer. ⛄' },
    { id: 'boje', kind: 'decoy', text: '*Bimm …* Die Boje bimmelt ganz leise vor sich hin. Mehr hat sie heute Abend nicht zu sagen. 🔔' },
    { id: 'plakat', kind: 'decoy', text: '„Wintersonnwende am See – Eintritt frei, Käsebrot mitbringen erlaubt.“ Du merkst dir den Termin schon mal. Hinter dem Plakat ist aber nur die Fensterscheibe. 🧀' },
  ],
};
