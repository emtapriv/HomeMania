// Tag 21 · Wintersonnwende im Strandbad Rorschach
// Die längste Nacht des Jahres im alten Holz-Strandbad auf Pfählen: Raureif auf den Geländern, blau-weiße
// Umkleidekabinen mit Lichterketten, ein Strandkorb mit Lammfell neben dem knisternden Feuerkorb, ein Kiosk mit
// Punsch – und ganz hinten am Steg wartet eine Kamera auf den ersten Sonnenstrahl über dem verschneiten Säntis.

let seed = 2121;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => Number(n).toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d21sparkle)" />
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
      <circle r="38" fill="url(#d21sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1, c = '#fff8e8') =>
  `<path class="twinkle" style="--d:${f(d)}s" d="M${f(x)} ${f(y - 7 * s)} l${f(2 * s)} ${f(5 * s)} l${f(5 * s)} ${f(2 * s)} l${f(-5 * s)} ${f(2 * s)} l${f(-2 * s)} ${f(5 * s)} l${f(-2 * s)} ${f(-5 * s)} l${f(-5 * s)} ${f(-2 * s)} l${f(5 * s)} ${f(-2 * s)}z" fill="${c}" />`;

const BULBS = ['#ff5a5a', '#ffd84d', '#58c8ff', '#8dff7a', '#ff9df0', '#ffffff'];

// Lichterkette mit „Bojen“-Birnen zwischen zwei Punkten
function lights(x1, y1, x2, y2, sag = 30, n = 10) {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag;
  let s = `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#141a26" stroke-width="1.6" fill="none" />`;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    const c = BULBS[(i + Math.round(x1)) % BULBS.length];
    s += `<circle class="twinkle" style="--d:${f(r(0, 2.4))}s" cx="${f(x)}" cy="${f(y + 6)}" r="5" fill="${c}" filter="url(#d21glow)" />`;
    s += `<path d="M${f(x - 5)} ${f(y + 6)} h10" stroke="#fff" stroke-width="1.6" opacity=".7" />`;
  }
  return s;
}

function defs() {
  return `
  <defs>
    <linearGradient id="d21sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#050a1e" /><stop offset=".5" stop-color="#14204a" />
      <stop offset=".82" stop-color="#2f3a6e" /><stop offset="1" stop-color="#6a5a8e" />
    </linearGradient>
    <linearGradient id="d21lake" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#26315e" /><stop offset=".3" stop-color="#121b3c" /><stop offset="1" stop-color="#060b1c" />
    </linearGradient>
    <linearGradient id="d21mount" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6f8ff" /><stop offset=".5" stop-color="#b9c3e2" /><stop offset="1" stop-color="#5c6896" />
    </linearGradient>
    <linearGradient id="d21far" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d88b8" /><stop offset="1" stop-color="#3a4576" />
    </linearGradient>
    <linearGradient id="d21wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a6a3e" /><stop offset="1" stop-color="#5a3a1e" />
    </linearGradient>
    <linearGradient id="d21deck" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a5434" /><stop offset="1" stop-color="#4a301a" />
    </linearGradient>
    <linearGradient id="d21wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e8eef8" /><stop offset="1" stop-color="#b6c2d8" />
    </linearGradient>
    <linearGradient id="d21wicker" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#c8a468" /><stop offset=".5" stop-color="#f0d8a0" /><stop offset="1" stop-color="#b48c50" />
    </linearGradient>
    <linearGradient id="d21dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffb070" stop-opacity="0" /><stop offset="1" stop-color="#ffb070" stop-opacity=".35" />
    </linearGradient>
    <linearGradient id="d21aurora" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5fffc8" stop-opacity="0" /><stop offset=".5" stop-color="#7ab8ff" stop-opacity=".55" /><stop offset="1" stop-color="#c88aff" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="d21moon"><stop offset="0" stop-color="#fffbe8" /><stop offset=".45" stop-color="#fff3c8" stop-opacity=".3" /><stop offset="1" stop-color="#fff3c8" stop-opacity="0" /></radialGradient>
    <radialGradient id="d21fire"><stop offset="0" stop-color="#ffcf60" stop-opacity=".85" /><stop offset=".5" stop-color="#ff8a30" stop-opacity=".3" /><stop offset="1" stop-color="#ff6a20" stop-opacity="0" /></radialGradient>
    <radialGradient id="d21warm"><stop offset="0" stop-color="#ffe08a" stop-opacity=".7" /><stop offset="1" stop-color="#ffb347" stop-opacity="0" /></radialGradient>
    <radialGradient id="d21sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".95" /><stop offset=".6" stop-color="#ffd34d" stop-opacity=".35" /><stop offset="1" stop-color="#ffd34d" stop-opacity="0" /></radialGradient>
    <radialGradient id="d21vignette" cx=".5" cy=".5" r=".75">
      <stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".55" />
    </radialGradient>
    <filter id="d21glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d21soft"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>`;
}

function sky() {
  let stars = '';
  for (let i = 0; i < 140; i++) {
    stars += `<circle class="twinkle" style="--d:${f(r(0, 4))}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 330))}" r="${f(r(0.6, 2.1))}" fill="#fff" opacity="${f(r(0.5, 1))}" />`;
  }
  // Wintersternbilder: Orion schaut zu
  const orion = [[260, 120], [300, 112], [272, 176], [286, 178], [300, 180], [256, 236], [312, 232]];
  let ori = orion.map(([x, y]) => `<circle class="twinkle" style="--d:${f(r(0, 2))}s" cx="${x}" cy="${y}" r="2.6" fill="#e8f0ff" filter="url(#d21glow)" />`).join('');
  return `
  <rect width="1600" height="470" fill="url(#d21sky)" />
  <rect y="300" width="1600" height="170" fill="url(#d21dawn)" />
  <g class="d21-aurora"><path d="M-40 150 C 200 60, 420 190, 700 110 S 1100 60, 1640 140 L1640 190 C 1200 120, 1000 190, 700 170 S 260 120, -40 210Z" fill="url(#d21aurora)" opacity=".45" /></g>
  ${stars}
  ${ori}
  <g class="d21-shoot"><path d="M560 60 l90 34" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9" /></g>
  <circle cx="1440" cy="110" r="80" fill="url(#d21moon)" />
  <circle cx="1440" cy="110" r="30" fill="#fff7dc" />
  <path d="M1440 80 a30 30 0 0 0 0 60 a22 30 0 0 1 0 -60Z" fill="#14204a" opacity=".55" />`;
}

// Säntis-Kette in der Ferne (Spot: Bergsteiger winkt)
function mountains() {
  return `
  <path d="M0 440 C 120 410, 220 425, 320 405 S 520 420, 640 410 L 640 470 L0 470Z" fill="#2a3462" />
  <!-- deutsches Ufer links mit Lichtern -->
  ${Array.from({ length: 26 }, () => `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(10, 620))}" cy="${f(r(424, 446))}" r="${f(r(0.8, 1.8))}" fill="#ffe09a" />`).join('')}
  <path d="M640 470 L760 400 L840 420 L930 360 L1010 395 L1080 330 L1140 360 L1210 300 L1250 262 L1290 300 L1330 280 L1400 340 L1470 320 L1560 380 L1600 370 L1600 470Z" fill="url(#d21far)" />
  <path d="M840 470 L930 380 L1000 410 L1080 350 L1140 380 L1210 318 L1250 262 L1290 318 L1330 296 L1400 352 L1470 336 L1560 396 L1600 400 L1600 470Z" fill="url(#d21mount)" opacity=".95" />
  <path d="M1250 262 L1236 296 L1246 290 L1252 306 L1262 292 L1272 300Z M1080 350 L1070 372 L1086 366Z M1330 296 L1322 316 L1336 310Z" fill="#fff" />
  <path d="M930 400 Q 1100 360 1250 330 Q 1400 360 1600 420" stroke="#8b98c8" stroke-width="2" fill="none" opacity=".5" />
  <rect x="0" y="456" width="1600" height="18" fill="#9aa6d0" opacity=".25" filter="url(#d21soft)" />`;
}

function saentisSpot() {
  return `
  <g class="spot decoy" data-spot="saentis">
    <rect x="1190" y="226" width="124" height="96" fill="transparent" />
    <!-- Sendeturm auf dem Gipfel -->
    <rect x="1248" y="232" width="4" height="32" fill="#d8dff0" />
    <circle class="twinkle" style="--d:.3s" cx="1250" cy="230" r="3.4" fill="#ff4d4d" filter="url(#d21glow)" />
    <!-- winziger Bergsteiger -->
    <g transform="translate(1276 284)">
      <circle cx="0" cy="-12" r="3" fill="#f2c9a0" />
      <path d="M-3 -15 l3 -7 l3 7Z" fill="#c8102e" />
      <rect x="-3" y="-9" width="6" height="9" fill="#2b6cb0" />
      <g class="d21-wave"><path d="M3 -8 l6 -7" stroke="#2b6cb0" stroke-width="2" stroke-linecap="round" /></g>
      <path d="M-2 0 l-2 6 M2 0 l2 6" stroke="#333" stroke-width="1.6" />
    </g>
    ${glitter(1300, 270, 0.4, 0.6)}
  </g>`;
}

function lake() {
  let ripples = '';
  for (let i = 0; i < 46; i++) {
    const y = r(480, 890), x = r(-40, 1600), w = r(30, 110) * (0.6 + (y - 470) / 500);
    ripples += `<path d="M${f(x)} ${f(y)} q ${f(w / 2)} -4 ${f(w)} 0" stroke="#7d8cc8" stroke-width="${f(r(1, 2.2))}" fill="none" opacity="${f(r(0.15, 0.4))}" />`;
  }
  let glints = '';
  for (let i = 0; i < 30; i++) glints += `<rect class="twinkle" style="--d:${f(r(0, 3))}s" x="${f(1440 + r(-50, 50))}" y="${f(r(480, 640))}" width="${f(r(10, 40))}" height="2" fill="#fff3c8" opacity=".7" />`;
  return `
  <rect y="470" width="1600" height="430" fill="url(#d21lake)" />
  <g class="d21-ripple">${ripples}</g>
  ${glints}
  <!-- Lichter-Bojen -->
  ${[[250, 868, 0], [700, 880, 1.2], [1580, 820, 0.6]].map(([x, y, d]) => `<g transform="translate(${x} ${y})"><g class="d21-buoy" style="animation-delay:${d}s">
    <path d="M-12 0 q 12 -24 24 0Z" fill="#e0302a" /><rect x="-12" y="-2" width="24" height="6" fill="#f4f8ff" />
    <circle class="twinkle" style="--d:${d}s" cx="0" cy="-16" r="4" fill="#ffe7a0" filter="url(#d21glow)" /></g></g>`).join('')}
  <!-- Spiegelung des Säntis -->
  <path d="M930 472 L1080 500 L1250 520 L1400 498 L1600 480 L1600 472Z" fill="#b9c3e2" opacity=".12" />`;
}

// Die Badhütte auf Pfählen mit Umkleidekabinen
function bathhouse() {
  let piles = '';
  for (let x = 70; x < 1130; x += 54) piles += `<rect x="${x}" y="760" width="14" height="150" fill="#3a2614" /><rect x="${x}" y="760" width="14" height="6" fill="#e8f0ff" opacity=".7" />`;
  let reflect = '';
  for (let x = 70; x < 1130; x += 54) reflect += `<rect class="d21-shimmer" style="--d:${f(r(0, 2))}s" x="${x - 2}" y="850" width="18" height="40" fill="#3a2614" opacity=".35" />`;
  // Kabinen
  let cabins = '';
  const stripe = (x, w) => Array.from({ length: Math.floor(w / 12) }, (_, k) => `<rect x="${x + k * 12}" y="420" width="6" height="170" fill="#2f6fb8" opacity=".9" />`).join('');
  for (let i = 0; i < 8; i++) {
    const x = 160 + i * 74;
    if (i === 6) continue; // Kabine 7 ist ein Spot
    cabins += `
      <rect x="${x}" y="420" width="70" height="170" fill="#f4f8ff" />${stripe(x, 70)}
      <rect x="${x + 10}" y="440" width="50" height="146" fill="#e8eef8" stroke="#1d4f8a" stroke-width="3" />
      <circle cx="${x + 35}" cy="460" r="10" fill="#1d4f8a" /><text x="${x + 35}" y="465" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">${i + 1}</text>
      <circle cx="${x + 52}" cy="520" r="3" fill="#c9a23a" />`;
  }
  return `
  <!-- Pfähle -->
  ${piles}
  ${reflect}
  <!-- Rückwand & Dach -->
  <rect x="120" y="400" width="640" height="200" fill="url(#d21wall)" />
  <path d="M90 404 L440 330 L790 404Z" fill="#6a3a22" />
  <path d="M100 402 L440 336 L780 402" stroke="#f4f8ff" stroke-width="9" fill="none" stroke-linecap="round" />
  ${Array.from({ length: 14 }, (_, i) => `<path d="M${130 + i * 46} ${404 - Math.max(0, 70 - Math.abs(i * 46 + 130 - 440) * 0.21)} v${f(r(8, 18))}" stroke="#dff0ff" stroke-width="3" stroke-linecap="round" opacity=".85" />`).join('')}
  <!-- Türmchen mit Fahne -->
  <rect x="420" y="282" width="40" height="56" fill="url(#d21wall)" />
  <path d="M410 284 L440 250 L470 284Z" fill="#6a3a22" /><path d="M412 282 L440 252 L468 282" stroke="#f4f8ff" stroke-width="5" fill="none" />
  <rect x="430" y="296" width="20" height="24" rx="10" fill="#ffd87a" class="glow-pulse" />
  <rect x="438" y="214" width="3" height="40" fill="#222" />
  <g class="d21-flag"><path d="M441 216 q 14 -4 28 2 q -14 4 -28 14Z" fill="#c8102e" /><path d="M450 218 h6 M453 215 v8" stroke="#fff" stroke-width="2" /></g>
  ${cabins}
  <!-- Lichterketten zwischen den Kabinen -->
  ${lights(120, 404, 440, 404, 34, 11)}
  ${lights(440, 404, 760, 404, 34, 11)}
`;
}

// Plakat in perfekter Typografie
function poster() {
  return `
  <g transform="translate(64 430)">
    <rect x="0" y="0" width="92" height="132" fill="#f3ead6" stroke="#2a3a5a" stroke-width="2" />
    <rect x="6" y="6" width="80" height="44" fill="#14204a" />
    <circle cx="46" cy="40" r="14" fill="#ffb070" /><rect x="6" y="40" width="80" height="10" fill="#2f6fb8" />
    <path d="M10 40 L30 24 L40 32 L52 18 L68 34 L82 28 L82 40Z" fill="#f4f8ff" />
    <text x="46" y="66" font-family="Georgia, serif" font-size="9" font-style="italic" fill="#2a3a5a" text-anchor="middle">Das</text>
    <text x="46" y="80" font-family="Georgia, serif" font-size="10" font-weight="bold" letter-spacing=".5" fill="#c8102e" text-anchor="middle">WINTER-</text>
    <text x="46" y="93" font-family="Georgia, serif" font-size="8.6" font-weight="bold" fill="#c8102e" text-anchor="middle">SONNWEND-BAD</text>
    <line x1="14" y1="99" x2="78" y2="99" stroke="#2a3a5a" stroke-width=".8" />
    <text x="46" y="110" font-family="Helvetica, Arial, sans-serif" font-size="7" letter-spacing=".8" fill="#2a3a5a" text-anchor="middle">EINTRITT FREI</text>
    <text x="46" y="122" font-family="Helvetica, Arial, sans-serif" font-size="7" letter-spacing=".8" fill="#2a3a5a" text-anchor="middle">MUT KOSTET EXTRA</text>
  </g>`;
}

// Umkleidekabine Nr. 7 – Geschenk am Kleiderhaken
function kabineSpot() {
  const x = 160 + 6 * 74;
  const stripes = Array.from({ length: 6 }, (_, k) => `<rect x="${x + k * 12}" y="420" width="6" height="170" fill="#2f6fb8" opacity=".9" />`).join('');
  return `
  <g class="spot" data-spot="kabine">
    <rect x="${x}" y="420" width="70" height="170" fill="#f4f8ff" />${stripes}
    <!-- Innenraum mit Haken und gelbem Ärmel -->
    <rect x="${x + 10}" y="440" width="50" height="146" fill="#2a2a3a" />
    <path d="M${x + 22} 470 q 6 -10 12 0" stroke="#c9a23a" stroke-width="3" fill="none" />
    <path d="M${x + 24} 474 l-6 40 l16 0 l-4 -40Z" fill="#f2c200" />
    ${giftBox(x + 35, 520, '#f2c200', '#1d4f8a', 0.8)}
    <g class="mover mover-d21door">
      <rect x="${x + 10}" y="440" width="50" height="146" fill="#e8eef8" stroke="#1d4f8a" stroke-width="3" />
      <circle cx="${x + 35}" cy="460" r="10" fill="#1d4f8a" /><text x="${x + 35}" y="465" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">7</text>
      <circle cx="${x + 52}" cy="520" r="3" fill="#c9a23a" />
    </g>
    <!-- gelber Ölzeug-Zipfel unter der Tür -->
    <path d="M${x + 26} 576 l6 16 l12 -2 l-4 -14Z" fill="#f2c200" stroke="#a08000" stroke-width="1" />
    ${glitter(x + 44, 590, 0.6, 0.6)}
  </g>`;
}

// Rettungsring an der Badhütte
function ringSpot() {
  return `
  <g class="spot" data-spot="ring">
    <rect x="80" y="580" width="92" height="96" fill="transparent" />
    <path d="M126 586 v12" stroke="#5a3a1e" stroke-width="3" />
    <circle cx="126" cy="584" r="4" fill="#c9a23a" />
    ${giftBox(126, 630, '#2b8a5a', '#ffd34d', 0.7)}
    <g class="mover mover-d21ring">
      <circle cx="126" cy="632" r="34" fill="none" stroke="#f4f8ff" stroke-width="16" />
      <path d="M126 598 a34 34 0 0 1 24 10" stroke="#e0302a" stroke-width="16" fill="none" />
      <path d="M160 632 a34 34 0 0 1 -10 24" stroke="#e0302a" stroke-width="16" fill="none" />
      <path d="M126 666 a34 34 0 0 1 -24 -10" stroke="#e0302a" stroke-width="16" fill="none" />
      <path d="M92 632 a34 34 0 0 1 10 -24" stroke="#e0302a" stroke-width="16" fill="none" />
      <circle cx="126" cy="632" r="34" fill="none" stroke="#c9d6e8" stroke-width="2" stroke-dasharray="6 10" />
      <path d="M98 614 q 28 -14 56 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6" />
      <circle cx="126" cy="632" r="18" fill="#3a2a1a" />
    </g>
    ${glitter(124, 628, 1.1, 0.6)}
  </g>`;
}

// Terrasse (Deck) mit Planken und Raureif-Geländer
function deck() {
  let planks = '';
  for (let i = 0; i < 10; i++) {
    const y = 600 + i * 16;
    planks += `<line x1="40" y1="${y}" x2="1560" y2="${y}" stroke="#2e1c0e" stroke-width="1.6" opacity=".5" />`;
  }
  let frost = '';
  for (let i = 0; i < 60; i++) frost += `<circle cx="${f(r(40, 1120))}" cy="${f(r(600, 760))}" r="${f(r(1, 3))}" fill="#e8f2ff" opacity="${f(r(0.2, 0.5))}" />`;
  let posts = '';
  for (let x = 40; x <= 1120; x += 90) posts += `<rect x="${x}" y="720" width="8" height="44" fill="#6a4628" /><rect x="${x - 1}" y="718" width="10" height="4" fill="#f4f8ff" />`;
  return `
  <!-- Terrassen-Deck -->
  <path d="M30 596 L1130 596 L1130 766 L30 766Z" fill="url(#d21deck)" />
  ${planks}
  ${frost}
  <rect x="30" y="760" width="1100" height="10" fill="#3a2614" />
  <!-- vorderes Geländer mit Raureif -->
  ${posts}
  <rect x="36" y="726" width="1094" height="6" rx="3" fill="#8a5c34" />
  <rect x="36" y="722" width="1094" height="5" rx="2" fill="#f4f8ff" opacity=".85" />
  ${Array.from({ length: 50 }, () => { const x = r(40, 1120); return `<path d="M${f(x)} 731 v${f(r(3, 9))}" stroke="#e8f4ff" stroke-width="1.5" opacity=".8" />`; }).join('')}`;
}

// Strandkorb mit Lammfell – Geschenk darunter
function strandkorbSpot() {
  return `
  <g class="spot" data-spot="strandkorb">
    <rect x="216" y="500" width="160" height="210" fill="transparent" />
    <ellipse cx="296" cy="706" rx="88" ry="10" fill="#000" opacity=".3" />
    <!-- Korb -->
    <path d="M226 540 Q 296 480 366 540 L366 700 L226 700Z" fill="url(#d21wicker)" stroke="#7a5a2a" stroke-width="3" />
    ${Array.from({ length: 10 }, (_, i) => `<line x1="226" y1="${548 + i * 15}" x2="366" y2="${548 + i * 15}" stroke="#9a7a42" stroke-width="1.4" opacity=".6" />`).join('')}
    <!-- blau-weiß gestreiftes Polster innen -->
    <path d="M240 548 Q 296 504 352 548 L352 640 L240 640Z" fill="#f4f8ff" />
    ${Array.from({ length: 5 }, (_, i) => `<rect x="${244 + i * 22}" y="${i === 0 || i === 4 ? 540 : 526}" width="10" height="${i === 0 || i === 4 ? 100 : 114}" fill="#2f6fb8" />`).join('')}
    <rect x="232" y="638" width="128" height="24" rx="4" fill="#c8a468" stroke="#7a5a2a" stroke-width="2" />
    <rect x="232" y="662" width="128" height="38" fill="url(#d21wicker)" stroke="#7a5a2a" stroke-width="2" />
    <rect x="248" y="672" width="40" height="20" rx="3" fill="#9a7a42" /><rect x="304" y="672" width="40" height="20" rx="3" fill="#9a7a42" />
    <!-- Raureif auf dem Dach -->
    <path d="M232 532 Q 296 478 360 532" stroke="#f4f8ff" stroke-width="7" fill="none" stroke-linecap="round" />
    ${giftBox(296, 630, '#c8102e', '#ffd34d', 0.8)}
    <!-- Wolldecke und Lammfell -->
    <g class="mover mover-d21fell">
      <path d="M244 616 q 10 -14 24 -6 q 14 -12 28 -2 q 14 -12 28 0 q 14 -8 24 6 l2 28 q -54 10 -108 0Z" fill="#f6efe0" />
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${250 + i * 7.5}" cy="${618 + (i % 3) * 7}" r="5" fill="#fffaf0" opacity=".9" />`).join('')}
      <path d="M236 640 l124 0 l-6 22 l-112 0Z" fill="#a01e2a" />
      <path d="M236 646 h124 M236 654 h124 M262 640 v22 M290 640 v22 M318 640 v22 M346 640 v22" stroke="#e8c070" stroke-width="2" opacity=".7" />
    </g>
    <!-- Zipfel einer Schleife lugt hervor -->
    <path d="M352 626 q 10 -6 14 4 q -8 2 -14 -4Z" fill="#ffd34d" />
    ${glitter(362, 616, 0.2, 0.7)}
  </g>`;
}

// Feuerkorb mit blubberndem Kokos-Curry
function feuerkorb() {
  let embers = '';
  for (let i = 0; i < 6; i++) embers += `<circle class="ember e${(i % 3) + 1}" cx="${f(470 + r(-14, 14))}" cy="${f(600 + r(-6, 6))}" r="${f(r(1.4, 2.6))}" fill="#ffb347" style="animation-delay:${f(r(0, 2.4))}s" />`;
  return `
  <g>
    <circle class="glow-pulse" cx="470" cy="620" r="150" fill="url(#d21fire)" />
    <!-- Dreibein -->
    <path d="M430 700 L470 560 L510 700" stroke="#222" stroke-width="5" fill="none" />
    <path d="M470 560 v18" stroke="#333" stroke-width="2" />
    <!-- Korb -->
    <path d="M436 620 L504 620 L494 676 L446 676Z" fill="none" stroke="#2a2a2a" stroke-width="4" />
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${442 + i * 11} 622 L${448 + i * 9} 674" stroke="#2a2a2a" stroke-width="3" />`).join('')}
    <path class="flame" d="M470 600 C 490 620, 488 640, 470 650 C 452 640, 450 620, 470 600Z" fill="#ff7a1e" />
    <path class="flame f2" d="M458 612 C 470 628, 468 644, 458 650 C 448 642, 448 628, 458 612Z" fill="#ffb347" />
    <path class="flame f3" d="M482 612 C 494 628, 492 644, 482 650 C 472 642, 472 628, 482 612Z" fill="#ffd84d" />
    <rect x="446" y="640" width="48" height="12" rx="4" fill="#5a2a10" />
    ${embers}
    <!-- Currytopf -->
    <path d="M446 580 h48 l-4 30 h-40Z" fill="#3a3a44" stroke="#111" stroke-width="2" />
    <ellipse cx="470" cy="580" rx="24" ry="6" fill="#e0a020" />
    <circle class="d21-bubble" cx="462" cy="580" r="3" fill="#f4c040" />
    <circle class="d21-bubble b2" cx="478" cy="579" r="2.4" fill="#f4c040" />
    <ellipse class="steam" cx="462" cy="560" rx="8" ry="12" fill="#fff" opacity=".4" />
    <ellipse class="steam s2" cx="480" cy="552" rx="7" ry="11" fill="#fff" opacity=".4" />
    <path d="M490 574 l22 -20" stroke="#8a5c34" stroke-width="4" stroke-linecap="round" />
    <!-- Chilis am Faden -->
    <path d="M508 560 q 6 16 0 30" stroke="#333" stroke-width="1" fill="none" />
    <path d="M505 570 q 4 8 0 12 q -2 -6 0 -12Z M509 582 q 4 8 0 12 q -2 -6 0 -12Z" fill="#d4202a" />
  </g>`;
}

// Bank mit Käsebrot (Ablenkung)
function kaesebrotSpot() {
  return `
  <g class="spot decoy" data-spot="kaesebrot">
    <rect x="560" y="640" width="160" height="80" fill="transparent" />
    <rect x="566" y="672" width="148" height="12" rx="3" fill="#8a5c34" />
    <rect x="566" y="668" width="148" height="5" rx="2" fill="#f4f8ff" opacity=".85" />
    <rect x="574" y="684" width="8" height="32" fill="#5a3a1e" /><rect x="698" y="684" width="8" height="32" fill="#5a3a1e" />
    <rect x="566" y="640" width="148" height="10" rx="3" fill="#8a5c34" />
    <rect x="574" y="648" width="6" height="22" fill="#5a3a1e" /><rect x="700" y="648" width="6" height="22" fill="#5a3a1e" />
    <!-- Teller mit Käsebrot -->
    <ellipse cx="612" cy="666" rx="22" ry="5" fill="#f4f8ff" />
    <path d="M594 664 q 18 -14 36 0Z" fill="#c8904a" />
    <path d="M596 662 l34 0 l-4 -5 l-26 0Z" fill="#ffd860" />
    <circle cx="606" cy="660" r="1.6" fill="#e8b830" /><circle cx="618" cy="659" r="1.4" fill="#e8b830" />
    <!-- Zettel -->
    <g transform="rotate(-6 668 656)">
      <rect x="644" y="640" width="52" height="28" fill="#fffef4" stroke="#bbb" />
      <text x="670" y="651" font-family="Comic Sans MS, cursive" font-size="7.5" fill="#333" text-anchor="middle">Nicht scharf.</text>
      <text x="670" y="662" font-family="Comic Sans MS, cursive" font-size="7.5" fill="#333" text-anchor="middle">Versprochen.</text>
    </g>
  </g>`;
}

// Kiosk mit Punsch – Geschenk zwischen den Tassen
function kioskSpot() {
  let cups = '';
  const cc = ['#c8102e', '#2f6fb8', '#f4f8ff', '#2b8a5a'];
  for (let i = 0; i < 4; i++) {
    const x = 800 + i * 30 + (i > 1 ? 36 : 0);
    cups += `<rect x="${x}" y="566" width="18" height="20" rx="3" fill="${cc[i]}" stroke="#0004" /><path d="M${x + 18} 571 q 7 0 7 6 q 0 6 -7 6" stroke="${cc[i]}" stroke-width="3" fill="none" />
             <ellipse class="steam ${i % 2 ? 's2' : ''}" cx="${x + 9}" cy="554" rx="5" ry="8" fill="#fff" opacity=".35" />`;
  }
  return `
  <!-- Kiosk-Häuschen -->
  <rect x="776" y="430" width="230" height="170" fill="#2f6fb8" />
  ${Array.from({ length: 10 }, (_, i) => `<rect x="${776 + i * 24}" y="430" width="12" height="170" fill="#f4f8ff" opacity=".18" />`).join('')}
  <path d="M760 432 L1022 432 L1000 400 L782 400Z" fill="#c8102e" />
  ${Array.from({ length: 11 }, (_, i) => `<path d="M${762 + i * 24} 432 q 12 16 24 0" fill="#c8102e" stroke="#9a0c22" />`).join('')}
  <path d="M782 402 L1000 402" stroke="#f4f8ff" stroke-width="7" stroke-linecap="round" />
  <rect x="800" y="356" width="182" height="40" rx="6" fill="#14204a" stroke="#ffd87a" stroke-width="2" />
  <text x="891" y="383" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#ffd87a" text-anchor="middle" letter-spacing="2">KIOSK</text>
  <rect x="790" y="452" width="200" height="110" fill="#ffcf70" opacity=".9" />
  <circle cx="890" cy="500" r="110" fill="url(#d21warm)" />
  <!-- Wirt-Wichtel hinter dem Tresen -->
  <g transform="translate(940 520)">
    <path d="M-16 -18 L0 -54 L16 -18Z" fill="#2b8a5a" /><circle cx="0" cy="-56" r="5" fill="#fff" />
    <circle cx="0" cy="-10" r="13" fill="#f2c9a0" />
    <path d="M-12 -4 q 12 26 24 0 q -12 6 -24 0Z" fill="#f4efe6" />
    <circle cx="-4" cy="-12" r="1.6" fill="#222" /><circle cx="4" cy="-12" r="1.6" fill="#222" />
    <rect x="-16" y="12" width="32" height="30" fill="#c8102e" />
  </g>
  <!-- Preistafel -->
  <rect x="802" y="462" width="62" height="50" fill="#222" stroke="#8a5c34" stroke-width="3" />
  <text x="833" y="476" font-family="Comic Sans MS, cursive" font-size="8" fill="#fff" text-anchor="middle">Punsch 3.–</text>
  <text x="833" y="489" font-family="Comic Sans MS, cursive" font-size="8" fill="#fff" text-anchor="middle">Curry 7.–</text>
  <text x="833" y="502" font-family="Comic Sans MS, cursive" font-size="8" fill="#ffd87a" text-anchor="middle">Mut: extra</text>
  <g class="spot" data-spot="kiosk">
    <rect x="786" y="540" width="214" height="60" fill="transparent" />
    <rect x="780" y="586" width="222" height="16" fill="#8a5c34" />
    <rect x="780" y="582" width="222" height="6" fill="#f4f8ff" opacity=".9" />
    ${giftBox(890, 572, '#7b2d8b', '#ffd34d', 0.75)}
    <g class="mover mover-d21cups">${cups}</g>
    <!-- Schleifenende zwischen den Tassen -->
    <path d="M884 586 q 6 -10 12 0Z" fill="#ffd34d" />
    ${glitter(890, 572, 0.5, 0.6)}
  </g>`;
}

// Klapptisch mit halb gespieltem Brettspiel
function spielSpot() {
  return `
  <g class="spot" data-spot="spiel">
    <rect x="1000" y="612" width="128" height="104" fill="transparent" />
    <path d="M1018 666 L1006 716 M1110 666 L1122 716 M1018 666 L1110 716 M1110 666 L1018 716" stroke="#4a4a52" stroke-width="3" />
    <rect x="1004" y="658" width="120" height="10" rx="2" fill="#c8a468" stroke="#7a5a2a" />
    <!-- Spielbrett -->
    <path d="M1014 658 l20 -22 l84 0 l-6 22Z" fill="#f4efe0" stroke="#7a5a2a" />
    <path d="M1026 650 h70 M1034 642 h68 M1046 658 l10 -22 M1066 658 l8 -22 M1086 658 l6 -22" stroke="#c8102e" stroke-width="1" opacity=".6" />
    <circle cx="1052" cy="646" r="3.6" fill="#2f6fb8" /><circle cx="1080" cy="652" r="3.6" fill="#c8102e" />
    <path d="M1066 644 l3 -8 l3 8Z" fill="#2b8a5a" />
    <rect x="1094" y="645" width="8" height="8" rx="1.5" fill="#fff" stroke="#333" stroke-width=".8" /><circle cx="1098" cy="649" r="1.2" fill="#333" />
    <!-- Schachtel -->
    <rect x="1020" y="604" width="66" height="30" rx="2" fill="#14204a" stroke="#0a0f24" />
    ${giftBox(1053, 610, '#e07a1e', '#f4f8ff', 0.6)}
    <g class="mover mover-d21lid">
      <rect x="1016" y="598" width="74" height="16" rx="2" fill="#2f6fb8" stroke="#0a0f24" />
      <text x="1053" y="610" font-family="Georgia, serif" font-size="8.5" font-weight="bold" fill="#ffd87a" text-anchor="middle">LANGE NACHT</text>
    </g>
    ${glitter(1092, 600, 1.3, 0.6)}
  </g>`;
}

// Steg hinaus in den See
function steg() {
  let piles = '';
  for (let x = 1140; x < 1540; x += 50) piles += `<rect x="${x}" y="676" width="10" height="200" fill="#3a2614" /><rect x="${x}" y="676" width="10" height="4" fill="#e8f0ff" opacity=".7" />`;
  let lamps = '';
  for (const x of [1180, 1420]) {
    lamps += `<rect x="${x - 2}" y="560" width="4" height="102" fill="#222" />
      <circle cx="${x}" cy="556" r="34" fill="url(#d21warm)" />
      <circle class="twinkle" style="--d:.6s" cx="${x}" cy="556" r="6" fill="#ffe7a0" filter="url(#d21glow)" />
      <rect class="d21-shimmer" x="${x - 8}" y="700" width="16" height="90" fill="#ffd87a" opacity=".45" filter="url(#d21soft)" />`;
  }
  return `
  ${piles}
  <path d="M1120 640 L1540 640 L1540 676 L1120 676Z" fill="url(#d21deck)" />
  ${Array.from({ length: 10 }, (_, i) => `<line x1="${1130 + i * 42}" y1="640" x2="${1130 + i * 42}" y2="676" stroke="#2e1c0e" stroke-width="1.4" opacity=".5" />`).join('')}
  <rect x="1120" y="636" width="420" height="5" fill="#f4f8ff" opacity=".8" />
  <!-- Geländer des Stegs -->
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${1130 + i * 48}" y="610" width="5" height="30" fill="#6a4628" />`).join('')}
  <rect x="1126" y="608" width="400" height="5" rx="2" fill="#8a5c34" />
  <rect x="1126" y="605" width="400" height="4" rx="2" fill="#f4f8ff" opacity=".85" />
  ${lights(1130, 606, 1330, 606, 22, 8)}
  ${lights(1330, 606, 1526, 606, 22, 8)}
  ${lamps}`;
}

// Sprungbrett am Ende des Stegs – Geschenk darunter
function sprungSpot() {
  return `
  <g class="spot" data-spot="sprung">
    <rect x="1380" y="640" width="100" height="100" fill="transparent" />
    <rect x="1396" y="676" width="10" height="70" fill="#3a2614" />
    <!-- Querbalken unter dem Brett mit Paket -->
    <rect x="1394" y="694" width="80" height="8" fill="#4a301a" />
    ${giftBox(1446, 686, '#2f6fb8', '#ffd34d', 0.7)}
    <g class="mover mover-d21board">
      <path d="M1390 664 L1478 668 L1478 680 L1390 676Z" fill="#e8eef8" stroke="#5a6a8a" stroke-width="2" />
      <path d="M1390 664 L1478 668" stroke="#fff" stroke-width="4" />
      <path d="M1410 676 L1470 679 L1468 694 L1426 694Z" fill="#2f6fb8" opacity=".9" />
    </g>
    <!-- Eiszapfen und Glitzern -->
    <path d="M1452 680 l3 14 l3 -14Z M1462 681 l2 10 l2 -10Z" fill="#dff0ff" />
    ${glitter(1458, 704, 0.8, 0.7)}
  </g>`;
}

// Stativ mit Kamera und Fototasche (Brief)
function stativ() {
  return `
  <g>
    <path d="M1290 640 L1300 540 L1310 640 M1300 540 L1300 640" stroke="#2a2a30" stroke-width="4" fill="none" />
    <rect x="1280" y="514" width="44" height="28" rx="4" fill="#1a1a20" stroke="#555" />
    <rect x="1314" y="520" width="20" height="16" rx="3" fill="#2a2a30" />
    <circle cx="1330" cy="528" r="7" fill="#3a5a8a" stroke="#111" stroke-width="2" />
    <circle cx="1332" cy="526" r="2" fill="#fff" opacity=".6" />
    <rect x="1288" y="508" width="10" height="7" fill="#1a1a20" />
    <circle class="twinkle" style="--d:1s" cx="1288" cy="522" r="2" fill="#ff4d4d" />
    <!-- Mützchen auf der Kamera, damit sie nicht friert -->
    <path d="M1282 514 q 20 -22 40 0Z" fill="#c8102e" /><circle cx="1302" cy="498" r="4" fill="#fff" />
  </g>`;
}

function fototascheSpot() {
  return `
  <g class="spot" data-spot="fototasche">
    <rect x="1220" y="590" width="78" height="56" fill="transparent" />
    <rect x="1228" y="606" width="56" height="34" rx="5" fill="#5a3a24" stroke="#2a1608" stroke-width="2" />
    <path d="M1232 606 q 24 -26 48 0" stroke="#3a2414" stroke-width="3" fill="none" />
    ${scroll(1256, 610, 0.7)}
    <g class="mover mover-d21flap">
      <path d="M1228 606 h56 v14 q -28 10 -56 0Z" fill="#6a4a30" stroke="#2a1608" stroke-width="2" />
      <rect x="1252" y="616" width="8" height="6" rx="1" fill="#c9a23a" />
    </g>
    <!-- Papierzipfel lugt heraus -->
    <path d="M1280 610 l8 -6 l2 8Z" fill="#f3e3bf" />
    ${glitter(1290, 600, 0.3, 0.6)}
  </g>`;
}

// Eisbader-Schwan (Ablenkung)
function schwanSpot() {
  return `
  <g class="spot decoy" data-spot="schwan">
    <rect x="820" y="770" width="140" height="90" fill="transparent" />
    <g class="d21-swim">
      <ellipse cx="890" cy="842" rx="60" ry="8" fill="#9aa6d0" opacity=".25" />
      <path d="M850 836 q 0 -30 40 -30 q 34 0 46 18 q -6 18 -40 18Z" fill="#f8fbff" />
      <path d="M860 826 q 20 -14 50 -6 q -24 4 -40 14Z" fill="#dbe4f2" />
      <path d="M912 816 q 14 -6 10 -30 q -4 -18 8 -24" stroke="#f8fbff" stroke-width="9" fill="none" stroke-linecap="round" />
      <circle cx="930" cy="760" r="8" fill="#f8fbff" />
      <path d="M936 758 l14 4 l-14 4Z" fill="#f08a1e" /><path d="M934 756 l4 4 l-4 4Z" fill="#222" />
      <circle cx="930" cy="758" r="1.4" fill="#222" />
      <!-- Mini-Badekappe -->
      <path d="M922 756 q 8 -14 16 0Z" fill="#ff6a9a" /><circle cx="926" cy="751" r="1.6" fill="#fff" /><circle cx="932" cy="750" r="1.6" fill="#fff" />
    </g>
  </g>`;
}

function foreground() {
  let snow = '';
  for (let i = 0; i < 80; i++) snow += `<circle class="d21-snow" style="--d:${f(r(0, 14))}s;--t:${f(r(10, 18))}s;--x:${f(r(-40, 40))}px" cx="${f(r(0, 1600))}" cy="${f(r(-30, 0))}" r="${f(r(1, 2.8))}" fill="#fff" opacity="${f(r(0.45, 0.95))}" />`;
  let sparkles = '';
  for (let i = 0; i < 14; i++) sparkles += glitter(r(40, 1110), r(728, 734), r(0, 3), r(0.4, 0.7));
  return `
  <g pointer-events="none">
    ${sparkles}
    ${snow}
  </g>`;
}

function buildSvg() {
  seed = 2121;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Altes Holz-Strandbad in Rorschach in der längsten Nacht des Jahres">
  ${defs()}
  ${sky()}
  ${mountains()}
  ${saentisSpot()}
  ${lake()}
  ${bathhouse()}
  ${poster()}
  ${kabineSpot()}
  ${deck()}
  ${ringSpot()}
  ${kioskSpot()}
  ${steg()}
  ${stativ()}
  ${fototascheSpot()}
  ${sprungSpot()}
  ${feuerkorb()}
  ${strandkorbSpot()}
  ${kaesebrotSpot()}
  ${spielSpot()}
  ${schwanSpot()}
  ${foreground()}
  <rect width="1600" height="900" fill="url(#d21vignette)" pointer-events="none" />
</svg>`;
}

export const DAY21 = {
  day: 21,
  title: 'Wintersonnwende im Strandbad Rorschach',
  intro: 'Heute ist die längste Nacht des Jahres – und wir verbringen sie im alten Holz-Strandbad von Rorschach, ' +
    'das auf Pfählen über dem Bodensee steht. Raureif glitzert auf den Geländern, zwischen den blau-weißen ' +
    'Umkleidekabinen hängen bunte Lichterketten, im Feuerkorb knistert es und ein Topf Kokos-Curry blubbert vor sich hin. ' +
    'Am Kiosk gibt es heißen Punsch, und ganz hinten am Steg wartet eine Kamera geduldig auf den ersten Sonnenstrahl ' +
    'über dem verschneiten Säntis. See auf der einen, Berge auf der anderen Seite: Irgendwo dazwischen warten sechs ' +
    'Geschenke und ein geheimer Brief.',
  buildSvg,
  spots: [
    { id: 'strandkorb', kind: 'gift', giftId: 'ofenkaese' },
    { id: 'kabine', kind: 'gift', giftId: 'oelzeug' },
    { id: 'ring', kind: 'gift', giftId: 'actioncam' },
    { id: 'kiosk', kind: 'gift', giftId: 'kokoscurry' },
    { id: 'spiel', kind: 'gift', giftId: 'nachtkrimi' },
    { id: 'sprung', kind: 'gift', giftId: 'gipfelkarte' },
    { id: 'fototasche', kind: 'message' },
    { id: 'schwan', kind: 'decoy', text: 'Der Eisbader-Schwan faucht dich an: „Ich schwimme hier seit November, mach du erst mal!“ Dann rückt er seine rosa Badekappe zurecht. 🦢🥶' },
    { id: 'saentis', kind: 'decoy', text: 'Ganz oben auf dem Säntis winkt ein winziger Bergsteiger: „Komm doch rauf, hier oben ist es auch schön!“ Vom Strandkorb kommt nur ein tiefes Seufzen. 🏔️👋' },
    { id: 'kaesebrot', kind: 'decoy', text: 'Neben dem Käsebrot liegt ein Zettel: „Nicht scharf. Versprochen.“ Du beißt vorsichtig hinein … es ist tatsächlich nicht scharf. Aber ein Geschenk ist auch nicht drin. 🧀🍞' },
  ],
};
