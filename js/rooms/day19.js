// Tag 19 · Ausflug nach Irland
// Ein Winterabend in Connemara: grüne Weiden mit Raureif, Trockensteinmauern, ein weiß gekalktes Cottage
// mit Reetdach und Kerzen im Fenster, Connemara-Ponys, Schafe, ein Steinbrückchen über dem Bach –
// und Trolle. Einer davon hat eindeutig zu viel vom Weihnachtspunsch erwischt.

let seed = 1919;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#1f7a4d', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d19sparkle)" />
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
      <circle r="38" fill="url(#d19sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1, c = '#fff8e8') =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="${c}" />`;

// Trockensteinmauer: Reihe unregelmäßiger Steine entlang einer Linie
function stoneWall(x1, y1, x2, y2, h = 26, s = 1) {
  let out = '';
  const n = Math.max(3, Math.round(Math.hypot(x2 - x1, y2 - y1) / (22 * s)));
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < n; i++) {
      const t = (i + (row ? 0.5 : 0)) / n;
      const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t - row * h * 0.5;
      const w = r(16, 26) * s, hh = r(9, 14) * s;
      const g = Math.round(r(0x6a, 0x98)).toString(16);
      out += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w / 2)}" ry="${f(hh / 2)}" fill="#${g}${g}${(parseInt(g, 16) + 12).toString(16)}" stroke="#3a3a44" stroke-width="${f(1.2 * s)}" />`;
    }
  }
  // Raureif oben drauf
  out += `<path d="M${x1} ${f(y1 - h * 0.62)} L${x2} ${f(y2 - h * 0.62)}" stroke="#eef6ff" stroke-width="${f(3 * s)}" stroke-linecap="round" opacity=".8" />`;
  return out;
}

const sheep = (x, y, s = 1, flip = 1) => `
  <g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <ellipse cx="0" cy="0" rx="20" ry="13" fill="#f2f0ea" />
    <circle cx="-12" cy="-6" r="7" fill="#f8f6f0" /><circle cx="0" cy="-10" r="8" fill="#f8f6f0" /><circle cx="12" cy="-6" r="7" fill="#f8f6f0" />
    <ellipse cx="22" cy="-4" rx="7" ry="6" fill="#2a2a30" />
    <path d="M-12 10 v9 M-4 11 v9 M6 11 v9 M13 10 v9" stroke="#2a2a30" stroke-width="3" />
    <circle cx="6" cy="-2" r="4" fill="#3a8ad8" opacity=".7" />
  </g>`;

const pony = (x, y, s = 1, flip = 1, c = '#9a9aa2', mane = '#e8e6e0') => `
  <g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <ellipse cx="0" cy="0" rx="34" ry="18" fill="${c}" />
    <path d="M24 -8 L40 -34 L52 -30 L36 0Z" fill="${c}" />
    <ellipse cx="50" cy="-30" rx="13" ry="8" transform="rotate(30 50 -30)" fill="${c}" />
    <path d="M24 -10 L38 -36 L32 -36 L20 -12Z" fill="${mane}" />
    <path d="M-26 14 v24 M-16 16 v22 M16 16 v22 M26 14 v24" stroke="${c}" stroke-width="7" />
    <path d="M-34 -4 q -14 10 -8 30" stroke="${mane}" stroke-width="6" fill="none" stroke-linecap="round" />
  </g>`;

function defs() {
  return `
  <defs>
    <linearGradient id="d19sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#16244a" />
      <stop offset=".35" stop-color="#34507e" />
      <stop offset=".62" stop-color="#8a8aa8" />
      <stop offset=".8" stop-color="#e8b48e" />
      <stop offset="1" stop-color="#f6d6a8" />
    </linearGradient>
    <linearGradient id="d19sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8aa6c0" /><stop offset="1" stop-color="#36587a" />
    </linearGradient>
    <linearGradient id="d19mtn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6a7494" /><stop offset="1" stop-color="#3c4a66" />
    </linearGradient>
    <linearGradient id="d19hillFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6e9a72" /><stop offset="1" stop-color="#4a7a56" />
    </linearGradient>
    <linearGradient id="d19hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5e9a5a" /><stop offset="1" stop-color="#3a7444" />
    </linearGradient>
    <linearGradient id="d19meadow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4f8e4c" /><stop offset="1" stop-color="#2c5e34" />
    </linearGradient>
    <linearGradient id="d19thatch" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d8b26a" /><stop offset="1" stop-color="#9a7434" />
    </linearGradient>
    <linearGradient id="d19wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fbf8f0" /><stop offset="1" stop-color="#d8d4ca" />
    </linearGradient>
    <linearGradient id="d19water" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5a86aa" /><stop offset=".5" stop-color="#8ab8d8" /><stop offset="1" stop-color="#5a86aa" />
    </linearGradient>
    <linearGradient id="d19wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a5a32" /><stop offset="1" stop-color="#5a361a" />
    </linearGradient>
    <radialGradient id="d19moon"><stop offset="0" stop-color="#fffbe8" /><stop offset=".5" stop-color="#fff3c8" stop-opacity=".35" /><stop offset="1" stop-color="#fff3c8" stop-opacity="0" /></radialGradient>
    <radialGradient id="d19warm"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75" /><stop offset="1" stop-color="#ffb347" stop-opacity="0" /></radialGradient>
    <radialGradient id="d19sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <linearGradient id="d19beam" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff6c8" stop-opacity=".8" /><stop offset="1" stop-color="#fff6c8" stop-opacity="0" /></linearGradient>
    <radialGradient id="d19vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#0a1426" stop-opacity=".6" /></radialGradient>
    <pattern id="d19tweed" width="10" height="10" patternUnits="userSpaceOnUse">
      <rect width="10" height="10" fill="#6a4a7a" /><path d="M0 5 h10 M5 0 v10" stroke="#8a6a9a" stroke-width="1.5" />
      <path d="M0 0 l10 10" stroke="#4a3a5a" stroke-width="1" />
    </pattern>
    <pattern id="d19thatchLines" width="8" height="14" patternUnits="userSpaceOnUse">
      <rect width="8" height="14" fill="url(#d19thatch)" /><path d="M2 0 v14 M6 3 v11" stroke="#7a5a28" stroke-width="1" opacity=".55" />
    </pattern>
    <filter id="d19glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d19soft"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>`;
}

function sky() {
  let stars = '';
  for (let i = 0; i < 70; i++) stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 240))}" r="${f(r(0.6, 1.8))}" fill="#fff" opacity="${f(r(0.4, 0.9))}" />`;
  const clouds = [[200, 190, 1], [620, 120, 1.3], [1040, 200, .9], [1380, 110, 1.1]].map(([x, y, s]) => `
    <g transform="translate(${x} ${y}) scale(${s})" opacity=".55">
      <ellipse cx="0" cy="0" rx="90" ry="18" fill="#c8cee0" /><ellipse cx="-30" cy="-12" rx="40" ry="18" fill="#d8dcea" /><ellipse cx="30" cy="-14" rx="46" ry="20" fill="#dfe2ee" />
    </g>`).join('');
  const rb = ['#e05a5a', '#f0a040', '#f0e060', '#6ac06a', '#5aa0e0', '#8a6ad8'];
  const rainbow = rb.map((c, i) => `<path d="M1170 500 A ${250 - i * 9} ${250 - i * 9} 0 0 1 ${1670 - i * 18} 500" stroke="${c}" stroke-width="9" fill="none" />`).join('');
  return `
  <rect width="1600" height="900" fill="url(#d19sky)" />
  ${stars}
  <circle cx="300" cy="110" r="90" fill="url(#d19moon)" />
  <circle cx="300" cy="110" r="32" fill="#fffbe8" />
  <circle cx="290" cy="102" r="6" fill="#ece4c4" /><circle cx="312" cy="120" r="4" fill="#ece4c4" />
  <g class="d19-clouds">${clouds}</g>
  <g class="d19-rainbow" opacity=".38">${rainbow}</g>
  <!-- Möwen -->
  ${[0, 1, 2].map(i => `<g class="d19-bird" style="--d:${i * 6}s"><path d="M${700 + i * 40} ${150 + i * 18} q 8 -8 16 0 q 8 -8 16 0" stroke="#2a3048" stroke-width="2.4" fill="none" /></g>`).join('')}`;
}

function distance() {
  // Twelve Bens (Berge links), Atlantik rechts mit Klippen und Leuchtturm
  let waves = '';
  for (let i = 0; i < 26; i++) waves += `<path class="twinkle" style="--d:${f(r(0, 2.5))}s" d="M${f(r(920, 1580))} ${f(r(392, 440))} h${f(r(12, 34))}" stroke="#e8f2ff" stroke-width="1.6" opacity=".7" />`;
  return `
  <rect x="880" y="380" width="720" height="80" fill="url(#d19sea)" />
  ${waves}
  <path d="M0 400 L60 330 L120 360 L200 250 L260 300 L330 220 L400 290 L470 260 L560 330 L640 290 L720 350 L820 330 L900 400Z" fill="url(#d19mtn)" />
  <path d="M200 250 L222 270 L210 272 L196 284 L186 266Z M330 220 L356 248 L340 250 L326 262 L314 240Z M470 260 L490 276 L476 280 L462 272Z M640 290 L660 306 L646 308Z" fill="#eef2fa" />
  <!-- Klippen mit Leuchtturm -->
  <path d="M1400 470 L1420 380 L1460 360 L1530 356 L1600 362 V470Z" fill="#4a5a52" />
  <path d="M1420 380 L1460 360 L1530 356 L1600 362 L1600 372 L1530 366 L1462 372Z" fill="#6a9a62" />
  <g transform="translate(1520 356)">
    <path d="M-10 0 L-7 -56 L7 -56 L10 0Z" fill="#f4f2ea" />
    <rect x="-8" y="-40" width="16" height="8" fill="#c8102e" /><rect x="-9" y="-18" width="18" height="8" fill="#c8102e" />
    <rect x="-9" y="-68" width="18" height="12" fill="#2a3040" />
    <circle class="d19-blink" cx="0" cy="-62" r="5" fill="#fff6c8" filter="url(#d19glow)" />
    <path d="M-12 -68 L0 -78 L12 -68Z" fill="#c8102e" />
    <g class="d19-beam"><path d="M0 -62 L-220 -96 L-220 -28Z" fill="url(#d19beam)" opacity=".5" /></g>
  </g>
  <!-- Ferne Hügel mit Mauer-Flickenteppich -->
  <path d="M0 420 Q 200 380 420 400 T 900 395 Q 1100 410 1300 440 T 1600 460 V560 H0Z" fill="url(#d19hillFar)" />
  <g stroke="#3e5a46" stroke-width="2" fill="none" opacity=".7">
    <path d="M60 430 Q 120 470 100 540" /><path d="M240 400 Q 260 460 300 540" /><path d="M0 470 Q 300 450 600 470" />
    <path d="M520 410 Q 540 470 520 540" /><path d="M700 400 Q 760 460 740 540" /><path d="M600 480 Q 800 470 1000 490" />
    <path d="M1000 420 Q 1040 470 1020 540" />
  </g>
  ${sheep(140, 470, .45)}${sheep(190, 490, .4, -1)}${sheep(650, 450, .42)}${sheep(860, 470, .38, -1)}
  ${pony(420, 455, .4, 1, '#c8c4bc')}${pony(470, 462, .36, -1, '#6a5446', '#3a2a20')}
  <!-- Steintroll auf dem Hügel (blinzelt) -->
  <g transform="translate(770 430)">
    <path d="M-34 20 Q -40 -16 -10 -26 Q 20 -34 34 -6 Q 42 14 34 20Z" fill="#7a7e86" />
    <path d="M-14 -24 q 10 -10 20 0" stroke="#5a8a52" stroke-width="5" fill="none" />
    <g class="d19-eyes"><circle cx="-6" cy="-6" r="2.6" fill="#ffe27a" /><circle cx="8" cy="-6" r="2.6" fill="#ffe27a" /></g>
    <path d="M10 2 q 6 8 -2 10" stroke="#5a5e66" stroke-width="3" fill="none" />
  </g>
  <!-- Fernes Cottage mit blauer Tür -->
  <g transform="translate(1250 452)">
    <rect x="-40" y="-20" width="80" height="34" fill="url(#d19wall)" />
    <path d="M-46 -18 Q 0 -50 46 -18 L40 -20 L-40 -20Z" fill="url(#d19thatch)" />
    <rect x="-6" y="-8" width="12" height="22" fill="#2a5aa8" />
    <rect x="-28" y="-10" width="10" height="10" fill="#ffd27a" class="d19-flicker" />
    <rect x="18" y="-10" width="10" height="10" fill="#ffd27a" class="d19-flicker" style="animation-delay:.7s" />
    <rect x="30" y="-38" width="8" height="18" fill="#cfc8bc" />
    <circle class="smoke" cx="34" cy="-44" r="5" fill="#cfd0d8" opacity=".6" />
  </g>`;
}

function rainbowPotSpot() {
  return `
  <g class="spot decoy" data-spot="regenbogen">
    <rect x="1150" y="460" width="70" height="60" fill="transparent" />
    <g transform="translate(1185 500)">
      <ellipse cx="0" cy="12" rx="24" ry="5" fill="#000" opacity=".25" />
      <path d="M-18 -8 Q -22 14 0 14 Q 22 14 18 -8Z" fill="#2a2a30" />
      <ellipse cx="0" cy="-8" rx="19" ry="5" fill="#5a8ab8" />
      <path d="M-8 -9 q 8 -3 16 0" stroke="#dfeeff" stroke-width="1.6" fill="none" />
      ${glitter(14, -16, 0.4, 0.6, '#ffe27a')}
    </g>
  </g>`;
}

function meadow() {
  let grass = '';
  for (let i = 0; i < 160; i++) {
    const x = r(0, 1600), y = r(560, 890);
    grass += `<path d="M${f(x)} ${f(y)} l${f(r(-3, 3))} ${f(r(-10, -5))}" stroke="${rnd() > .5 ? '#6ab06a' : '#e8f4f0'}" stroke-width="1.6" opacity=".7" />`;
  }
  return `
  <path d="M0 520 Q 260 490 520 510 Q 820 530 1060 520 Q 1300 500 1600 530 V900 H0Z" fill="url(#d19hill)" />
  <path d="M0 610 Q 400 580 800 600 T 1600 610 V900 H0Z" fill="url(#d19meadow)" />
  <!-- Raureif-Flecken und Schneereste -->
  ${[[180, 600, 80], [920, 560, 60], [1400, 600, 90], [520, 860, 120], [1300, 860, 110]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${f(w / 6)}" fill="#eaf4f6" opacity=".55" />`).join('')}
  ${grass}
  <!-- mittlere Mauern -->
  ${stoneWall(0, 560, 300, 545, 20, .8)}
  ${stoneWall(1180, 560, 1600, 575, 20, .8)}
  <!-- Bach -->
  <path d="M1150 520 Q 1110 570 1090 620 Q 1070 680 1060 720 Q 1040 800 1000 900 L1110 900 Q 1130 800 1120 720 Q 1120 660 1130 620 Q 1150 570 1170 520Z" fill="url(#d19water)" />
  <path class="d19-flow" d="M1160 522 Q 1125 580 1110 630 Q 1095 700 1085 760 Q 1070 830 1050 900" stroke="#e4f4ff" stroke-width="3" fill="none" stroke-dasharray="14 22" opacity=".8" />
  <path class="d19-flow" style="animation-duration:2.6s" d="M1150 540 Q 1118 600 1104 660 Q 1090 740 1070 820" stroke="#ffffff" stroke-width="2" fill="none" stroke-dasharray="6 30" opacity=".7" />
  <!-- Keltisches Kreuz -->
  <g transform="translate(940 520)">
    <rect x="-5" y="-50" width="10" height="56" fill="#8a8e96" />
    <rect x="-20" y="-40" width="40" height="9" fill="#8a8e96" />
    <circle cx="0" cy="-36" r="12" fill="none" stroke="#8a8e96" stroke-width="4" />
    <rect x="-10" y="4" width="20" height="8" fill="#6a6e76" />
    <path d="M-5 -50 h10" stroke="#eef6ff" stroke-width="3" />
  </g>`;
}

function cottage() {
  return `
  <!-- Cottage: weiß gekalkt, Reetdach, rote Tür -->
  <ellipse cx="590" cy="630" rx="270" ry="20" fill="#1e3a24" opacity=".5" />
  <rect x="390" y="440" width="400" height="190" fill="url(#d19wall)" />
  <path d="M390 600 h400" stroke="#c8c2b4" stroke-width="2" opacity=".6" />
  <!-- Giebelkamine -->
  <rect x="384" y="350" width="34" height="100" fill="#e8e4da" />
  <rect x="762" y="350" width="34" height="100" fill="#e8e4da" />
  <rect x="380" y="344" width="42" height="10" fill="#cfc8bc" />
  <rect x="758" y="344" width="42" height="10" fill="#cfc8bc" />
  <circle class="smoke" cx="401" cy="334" r="9" fill="#cfd0d8" opacity=".65" />
  <circle class="smoke" style="animation-delay:1.4s" cx="404" cy="326" r="8" fill="#d8d8e0" opacity=".5" />
  <circle class="smoke" style="animation-delay:2.6s" cx="398" cy="330" r="7" fill="#d8d8e0" opacity=".5" />
  <circle class="smoke" cx="779" cy="334" r="8" fill="#cfd0d8" opacity=".55" style="animation-delay:.8s" />
  <circle class="smoke" cx="782" cy="326" r="7" fill="#d8d8e0" opacity=".45" style="animation-delay:2.1s" />
  <!-- Reetdach -->
  <path d="M370 462 Q 380 380 430 362 L750 362 Q 800 380 810 462 Q 590 478 370 462Z" fill="url(#d19thatchLines)" />
  <path d="M370 462 Q 590 478 810 462" stroke="#7a5a28" stroke-width="5" fill="none" />
  <path d="M430 362 L750 362" stroke="#b08a44" stroke-width="6" />
  <path d="M440 364 Q 590 352 740 364" stroke="#f4f8ff" stroke-width="5" fill="none" opacity=".75" />
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${440 + i * 40} 364 l-6 12 l12 0Z" fill="#c09850" opacity=".8" />`).join('')}
  <!-- Linkes Fenster -->
  <rect x="430" y="490" width="62" height="64" fill="#2a1e14" />
  <rect x="434" y="494" width="54" height="56" fill="#ffcf72" opacity=".85" />
  <circle cx="461" cy="522" r="40" fill="url(#d19warm)" />
  <path d="M461 494 v56 M434 522 h54" stroke="#e8e4da" stroke-width="4" />
  <rect x="455" y="530" width="10" height="18" fill="#f4ead4" />
  <path class="flame" d="M460 516 C 465 523, 464 529, 460 529 C 456 529, 455 523, 460 516Z" fill="#ffb02a" filter="url(#d19glow)" />
  <rect x="424" y="552" width="74" height="8" fill="#cfc8bc" />
  <!-- Tür mit Kranz -->
  <rect x="560" y="500" width="60" height="130" rx="4" fill="#b3122a" />
  <rect x="566" y="508" width="48" height="50" rx="3" fill="#9a0e22" />
  <rect x="566" y="566" width="48" height="56" rx="3" fill="#9a0e22" />
  <circle cx="608" cy="574" r="3.5" fill="#e5b33a" />
  <path d="M560 500 Q 590 470 620 500" fill="#ffcf72" opacity=".85" stroke="#e8e4da" stroke-width="3" />
  <g transform="translate(590 535)">
    <circle r="15" fill="none" stroke="#1f5a34" stroke-width="8" />
    ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${f(15 * Math.cos(i))}" cy="${f(15 * Math.sin(i))}" r="2.4" fill="#e0202a" />`).join('')}
    <path d="M-6 14 l6 -5 l6 5 l-2 10 M-4 14 l-4 10" stroke="#c8102e" stroke-width="3" fill="none" />
  </g>
  <rect x="552" y="626" width="76" height="8" fill="#9a968c" />
  <!-- Stechpalme an der Hauswand -->
  ${[[530, 612], [650, 614], [520, 622], [660, 622]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-12 0 q 6 -10 12 0 q 6 -10 12 0 q -6 10 -12 6 q -6 4 -12 -6Z" fill="#1a5a32" /><circle cx="0" cy="-2" r="2.6" fill="#e0202a" /><circle cx="4" cy="1" r="2.6" fill="#e0202a" /></g>`).join('')}
  <!-- Rotkehlchen auf dem Fensterbrett -->
  <g class="d19-robin" transform="translate(484 552)">
    <g class="d19-hop"><ellipse cx="0" cy="-6" rx="8" ry="6" fill="#7a5a3a" /><ellipse cx="2" cy="-5" rx="4" ry="4" fill="#e0602a" /><circle cx="5" cy="-11" r="4" fill="#7a5a3a" /><path d="M9 -11 l4 1 l-4 1Z" fill="#e5b33a" /><circle cx="6" cy="-12" r="1" fill="#000" /></g>
  </g>`;
}

// Rechtes Fenster: Kerze, dahinter ein Vorhang mit Paketzipfel (Geschenk)
function fensterSpot() {
  return `
  <g class="spot" data-spot="fenster">
    <rect x="676" y="482" width="78" height="84" fill="transparent" />
    <rect x="684" y="490" width="62" height="64" fill="#2a1e14" />
    <rect x="688" y="494" width="54" height="56" fill="#ffcf72" opacity=".85" />
    <circle cx="715" cy="522" r="40" fill="url(#d19warm)" />
    <rect x="718" y="532" width="16" height="16" fill="#1f7a4d" /><rect x="724" y="532" width="4" height="16" fill="#ffd34d" />
    <g class="mover mover-d19curtain">
      <path d="M688 494 h54 v40 q -14 6 -27 0 q -13 6 -27 0Z" fill="#e8d8c0" />
      <path d="M700 494 v38 M715 494 v40 M730 494 v38" stroke="#c8b49a" stroke-width="1.4" />
    </g>
    <path d="M715 494 v56 M688 522 h54" stroke="#e8e4da" stroke-width="4" />
    <rect x="700" y="532" width="9" height="16" fill="#f4ead4" />
    <path class="flame" d="M704 518 C 709 525, 708 531, 704 531 C 700 531, 699 525, 704 518Z" fill="#ffb02a" filter="url(#d19glow)" />
    <rect x="678" y="552" width="74" height="8" fill="#cfc8bc" />
    ${giftBox(715, 520, '#1f7a4d', '#ffd34d')}
  </g>`;
}

// Torfstapel neben dem Haus
function torfSpot() {
  let sods = '';
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 5 - row; i++) {
      const x = 252 + row * 11 + i * 22, y = 586 - row * 14;
      sods += `<rect x="${x}" y="${y}" width="21" height="13" rx="3" fill="${row % 2 ? '#4a3020' : '#5a3a26'}" stroke="#2a1a10" stroke-width="1.2" />`;
    }
  }
  return `
  <g class="spot" data-spot="torf">
    <rect x="240" y="506" width="130" height="100" fill="transparent" />
    ${sods}
    <rect x="300" y="540" width="16" height="12" fill="#c8102e" /><rect x="306" y="540" width="4" height="12" fill="#ffd34d" />
    <g class="mover mover-d19sods">
      <rect x="296" y="528" width="21" height="13" rx="3" fill="#5a3a26" stroke="#2a1a10" stroke-width="1.2" />
      <rect x="286" y="516" width="24" height="12" rx="3" fill="#4a3020" stroke="#2a1a10" stroke-width="1.2" />
      <path d="M288 516 q 10 -6 22 0" stroke="#eef6ff" stroke-width="3" fill="none" />
    </g>
    <path d="M354 604 l10 -60 M358 566 l14 -8" stroke="#6a4424" stroke-width="4" stroke-linecap="round" />
    <path d="M360 544 l-4 -14 l12 -2 l2 14Z" fill="#9a9ea6" />
    ${giftBox(308, 546, '#c8102e', '#ffd34d')}
  </g>`;
}

// Pferdekarren mit Decke
function karrenSpot() {
  return `
  <g class="spot" data-spot="karren">
    <rect x="830" y="540" width="140" height="110" fill="transparent" />
    <path d="M840 606 h110 l-6 -40 h-98Z" fill="url(#d19wood)" stroke="#3a2210" stroke-width="2" />
    <path d="M846 580 h98 M844 594 h104" stroke="#3a2210" stroke-width="1.5" opacity=".6" />
    <path d="M950 590 l40 22" stroke="#5a361a" stroke-width="5" stroke-linecap="round" />
    <circle cx="866" cy="618" r="24" fill="none" stroke="#3a2210" stroke-width="5" />
    <path d="M866 594 v48 M842 618 h48 M849 601 l34 34 M883 601 l-34 34" stroke="#3a2210" stroke-width="2.4" />
    <circle cx="866" cy="618" r="5" fill="#3a2210" />
    <rect x="908" y="558" width="10" height="14" fill="#1f5ab0" />
    <g class="mover mover-d19blanket">
      <path d="M848 566 Q 870 540 900 548 Q 930 544 944 566 Z" fill="url(#d19tweed)" stroke="#3a2a4a" stroke-width="1.5" />
      <path d="M848 566 Q 896 556 944 566" stroke="#eef6ff" stroke-width="3" fill="none" opacity=".75" />
    </g>
    ${giftBox(900, 560, '#1f5ab0', '#ffffff')}
  </g>`;
}

// Steinbrücke über dem Bach – unter dem Bogen glitzert es
function brueckeSpot() {
  return `
  <g class="spot" data-spot="bruecke">
    <rect x="1010" y="630" width="180" height="90" fill="transparent" />
    <path d="M1010 680 Q 1100 610 1190 680 L1190 712 L1150 712 Q 1100 660 1050 712 L1010 712Z" fill="#8a8e96" stroke="#3a3a44" stroke-width="2" />
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${1020 + i * 24} ${f(670 - Math.sin((i + .5) / 7 * Math.PI) * 30)} v14" stroke="#5a5e66" stroke-width="1.5" />`).join('')}
    <path d="M1010 680 Q 1100 610 1190 680" stroke="#eef6ff" stroke-width="5" fill="none" opacity=".85" />
    <ellipse cx="1100" cy="706" rx="38" ry="12" fill="#1e2a36" opacity=".55" />
    <g class="teaser">${glitter(1092, 700, 0.2, 0.8, '#ffe27a')}${glitter(1112, 704, 1.1, 0.6, '#ffe27a')}</g>
    ${giftBox(1100, 690, '#7b2d8b', '#ffd34d', .9)}
  </g>`;
}

// Heuraufe für die Ponys
function heuSpot() {
  let hay = '';
  for (let i = 0; i < 26; i++) hay += `<path d="M${f(r(1252, 1346))} ${f(r(604, 616))} l${f(r(-8, 8))} ${f(r(-18, -6))}" stroke="#e0c070" stroke-width="2" />`;
  return `
  <g class="spot" data-spot="heu">
    <rect x="1240" y="570" width="120" height="100" fill="transparent" />
    <path d="M1250 610 L1240 660 M1350 610 L1360 660" stroke="#5a361a" stroke-width="6" />
    <path d="M1246 612 h108 l-10 36 h-88Z" fill="#7a4a24" stroke="#3a2210" stroke-width="2" />
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${1262 + i * 16} 612 v34" stroke="#3a2210" stroke-width="3" />`).join('')}
    <ellipse cx="1300" cy="608" rx="54" ry="12" fill="#d8b860" />
    ${hay}
    <rect x="1312" y="596" width="14" height="10" fill="#e07a1a" />
    <g class="mover mover-d19hay">
      <ellipse cx="1312" cy="598" rx="22" ry="10" fill="#e8c870" />
      <path d="M1296 598 l-4 -10 M1306 596 l0 -12 M1318 596 l4 -12 M1328 598 l6 -8" stroke="#c8a040" stroke-width="2" />
    </g>
    ${giftBox(1310, 590, '#e07a1a', '#ffffff')}
  </g>`;
}

// Connemara-Pony (Ablenkung)
function ponySpot() {
  return `
  <g class="spot decoy" data-spot="pony">
    <rect x="1370" y="540" width="150" height="140" fill="transparent" />
    <ellipse cx="1440" cy="672" rx="60" ry="8" fill="#1e3a24" opacity=".5" />
    <g transform="translate(1430 620) scale(-1.25 1.25)">
      <g class="d19-tail"><path d="M-34 -4 q -16 10 -10 34" stroke="#e8e6e0" stroke-width="7" fill="none" stroke-linecap="round" /></g>
      <ellipse cx="0" cy="0" rx="34" ry="18" fill="#a8a8b0" />
      <ellipse cx="-6" cy="-4" rx="20" ry="8" fill="#c8c8d0" opacity=".6" />
      <path d="M-26 14 v26 M-16 16 v24 M16 16 v24 M26 14 v26" stroke="#a8a8b0" stroke-width="7" />
      <path d="M-26 38 v4 M-16 38 v4 M16 38 v4 M26 38 v4" stroke="#3a3a40" stroke-width="7" />
      <g class="d19-ponyhead">
        <path d="M24 -8 L40 -34 L52 -30 L36 0Z" fill="#a8a8b0" />
        <ellipse cx="52" cy="-30" rx="14" ry="8" transform="rotate(30 52 -30)" fill="#a8a8b0" />
        <path d="M24 -10 L38 -38 L30 -38 L18 -12Z" fill="#f4f2ea" />
        <path d="M40 -40 l2 -8 l4 7Z" fill="#a8a8b0" />
        <circle cx="48" cy="-34" r="2" fill="#1a1a1a" />
        <ellipse cx="60" cy="-22" rx="3" ry="2" fill="#5a5a60" />
        <path d="M28 -22 q 8 8 18 4" stroke="#c8102e" stroke-width="4" fill="none" />
        <circle cx="38" cy="-17" r="3" fill="#e5b33a" />
      </g>
    </g>
  </g>`;
}

// Torkelnder Troll an der Mauer (Ablenkung, Wunsch des Gestalters)
function trollSpot() {
  return `
  <g class="spot decoy" data-spot="troll">
    <g transform="translate(-34 16)">
    <rect x="160" y="600" width="170" height="170" fill="transparent" />
    <g class="d19-sway">
      <ellipse cx="240" cy="760" rx="60" ry="10" fill="#1e3a24" opacity=".5" />
      <!-- Beine -->
      <path d="M222 720 q -10 24 -20 40 M256 720 q 6 22 22 38" stroke="#6a7a5a" stroke-width="16" stroke-linecap="round" fill="none" />
      <ellipse cx="198" cy="762" rx="16" ry="7" fill="#4a5a3e" /><ellipse cx="284" cy="760" rx="16" ry="7" fill="#4a5a3e" />
      <!-- Bauch -->
      <ellipse cx="240" cy="690" rx="46" ry="44" fill="#7e8e6a" />
      <path d="M202 700 q 38 22 76 0 l0 18 q -38 20 -76 0Z" fill="#6a4424" />
      <!-- Kopf -->
      <ellipse cx="236" cy="630" rx="32" ry="28" fill="#8a9a76" />
      <path d="M206 616 q -16 -14 -10 -30 q 10 12 18 16Z M264 614 q 18 -12 14 -30 q -12 10 -18 16Z" fill="#8a9a76" />
      <ellipse cx="240" cy="640" rx="12" ry="10" fill="#c87a6a" />
      <path d="M220 622 q 6 4 12 0 M244 622 q 6 4 12 0" stroke="#2a2a2a" stroke-width="2.6" fill="none" stroke-linecap="round" />
      <ellipse cx="224" cy="632" rx="6" ry="3" fill="#e08a8a" opacity=".7" /><ellipse cx="258" cy="632" rx="6" ry="3" fill="#e08a8a" opacity=".7" />
      <path d="M226 654 q 14 10 28 0" stroke="#3a2a1a" stroke-width="2.6" fill="none" stroke-linecap="round" />
      <path d="M232 656 l2 5 l3 -4" fill="#fff" />
      <!-- Haarbüschel und Mütze -->
      <path d="M214 608 Q 236 560 262 606Z" fill="#1f7a4d" />
      <circle cx="238" cy="574" r="6" fill="#fff" />
      <path d="M214 606 q 24 8 48 0" stroke="#e8e6e0" stroke-width="5" fill="none" />
      <!-- Arme: einer umarmt den Zaunpfahl, einer hält den Krug -->
      <path d="M200 680 q -30 -4 -24 -38" stroke="#8a9a76" stroke-width="14" stroke-linecap="round" fill="none" />
      <path d="M280 680 q 26 6 30 -14" stroke="#8a9a76" stroke-width="14" stroke-linecap="round" fill="none" />
      <g transform="translate(312 648) rotate(-18)">
        <rect x="-10" y="-20" width="20" height="26" rx="3" fill="#b8a07a" stroke="#6a5434" stroke-width="2" />
        <path d="M10 -14 q 10 0 10 8 q 0 8 -10 8" stroke="#6a5434" stroke-width="3" fill="none" />
        <path d="M-10 -20 q 5 -8 10 -2 q 5 -8 10 2" fill="#fffbe8" />
      </g>
    </g>
    <path d="M174 640 l-4 120" stroke="#6a4424" stroke-width="10" stroke-linecap="round" />
    <path d="M168 640 h12" stroke="#eef6ff" stroke-width="4" stroke-linecap="round" />
    <g pointer-events="none">
      <circle class="d19-hic" cx="300" cy="610" r="6" fill="#dff2ff" stroke="#9ab8d0" opacity=".8" />
      <circle class="d19-hic" style="animation-delay:1.1s" cx="290" cy="604" r="4" fill="#dff2ff" stroke="#9ab8d0" opacity=".8" />
      <text class="d19-hictext" x="272" y="590" font-size="18" fill="#fff8e0" font-family="Georgia, serif" font-style="italic">hicks!</text>
    </g>
    </g>
  </g>`;
}

// Vordere Trockensteinmauer mit losem Stein (Brief)
function frontWall() {
  return `
  <g>
    ${stoneWall(0, 806, 760, 790, 34, 1.4)}
    <path d="M0 812 Q 380 800 760 796 L760 830 H0Z" fill="#2c5e34" />
  </g>`;
}

function mauerSpot() {
  return `
  <g class="spot" data-spot="mauer">
    <rect x="580" y="742" width="90" height="70" fill="transparent" />
    <ellipse cx="625" cy="780" rx="24" ry="13" fill="#1a1a22" />
    <g class="teaser">${glitter(632, 778, 0.6, 0.7, '#ffe27a')}</g>
    <g class="mover mover-d19stone">
      <ellipse cx="626" cy="779" rx="25" ry="14" fill="#8a8a96" stroke="#3a3a44" stroke-width="1.8" />
      <path d="M610 774 q 8 -4 18 0" stroke="#aaaab4" stroke-width="2" fill="none" />
      <path d="M612 768 q 4 -2 10 2" stroke="#6aa060" stroke-width="3" fill="none" />
    </g>
    ${scroll(625, 770)}
  </g>`;
}

// Schaf im Vordergrund – sitzt verdächtig bequem auf etwas
function schafSpot() {
  return `
  <g class="spot" data-spot="schaf">
    <rect x="800" y="700" width="140" height="110" fill="transparent" />
    <ellipse cx="870" cy="796" rx="56" ry="9" fill="#1e3a24" opacity=".5" />
    <rect x="876" y="770" width="22" height="18" fill="#b3122a" /><rect x="884" y="770" width="5" height="18" fill="#ffd34d" />
    <g class="mover mover-d19sheep">
      <g transform="translate(864 758) scale(2)">
        <ellipse cx="0" cy="0" rx="20" ry="13" fill="#f2f0ea" />
        <circle cx="-12" cy="-6" r="7" fill="#f8f6f0" /><circle cx="0" cy="-10" r="8" fill="#f8f6f0" /><circle cx="12" cy="-6" r="7" fill="#f8f6f0" />
        <circle cx="-16" cy="4" r="6" fill="#f8f6f0" /><circle cx="14" cy="5" r="6" fill="#f8f6f0" />
        <ellipse cx="-22" cy="-4" rx="7" ry="6" fill="#2a2a30" />
        <ellipse cx="-27" cy="-9" rx="4" ry="2" fill="#2a2a30" transform="rotate(-30 -27 -9)" />
        <circle cx="-24" cy="-6" r="1.4" fill="#fff" />
        <path d="M-10 10 v8 M-2 11 v8 M8 11 v8 M14 10 v8" stroke="#2a2a30" stroke-width="3" />
        <circle cx="6" cy="-2" r="4" fill="#3a8ad8" opacity=".7" />
        <path d="M-4 -20 q 4 -6 8 0" stroke="#c8102e" stroke-width="2" fill="none" />
      </g>
    </g>
    ${giftBox(887, 760, '#b3122a', '#ffd34d')}
  </g>`;
}

function foreground() {
  let snow = '';
  for (let i = 0; i < 55; i++) snow += `<circle class="d19-snow" style="--d:${f(r(0, 14))}s;--t:${f(r(11, 18))}s;--x:${f(r(-50, 50))}px" cx="${f(r(0, 1600))}" cy="${f(r(-30, 0))}" r="${f(r(1, 2.6))}" fill="#fff" opacity="${f(r(0.45, 0.9))}" />`;
  let sparkles = '';
  for (let i = 0; i < 18; i++) sparkles += glitter(f(r(40, 1560)), f(r(830, 890)), f(r(0, 3)), r(0.4, 0.8));
  return `
  <g pointer-events="none">
    <path d="M760 870 Q 1000 850 1200 870 T 1600 860 V900 H760Z" fill="#285630" />
    <!-- Kleeblätter im Gras -->
    ${[[1240, 830], [1380, 850], [1500, 820], [960, 860], [420, 870]].map(([x, y]) => `<g transform="translate(${x} ${y})" fill="#4aaa5a"><circle cx="-4" cy="-4" r="4" /><circle cx="4" cy="-4" r="4" /><circle cx="0" cy="3" r="4" /><path d="M0 3 q 2 8 6 10" stroke="#3a8a4a" stroke-width="1.5" fill="none" /></g>`).join('')}
    ${sparkles}
    ${snow}
  </g>`;
}

function buildSvg() {
  seed = 1919;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ausflug nach Irland: Winterabend in Connemara">
  ${defs()}
  ${sky()}
  ${distance()}
  ${rainbowPotSpot()}
  ${meadow()}
  ${cottage()}
  ${fensterSpot()}
  ${torfSpot()}
  ${karrenSpot()}
  ${brueckeSpot()}
  ${heuSpot()}
  ${ponySpot()}
  ${frontWall()}
  ${trollSpot()}
  ${mauerSpot()}
  ${schafSpot()}
  ${foreground()}
  <rect width="1600" height="900" fill="url(#d19vignette)" pointer-events="none" />
</svg>`;
}

export const DAY19 = {
  day: 19,
  title: 'Ausflug nach Irland',
  intro: 'Die Wichtel sind übers Meer geflogen – nach Connemara im Westen Irlands! Über den Weiden glitzert Raureif, ' +
    'Trockensteinmauern ziehen sich über die Hügel, Ponys und Schafe grasen im Abendlicht, und im Fenster des weiß ' +
    'gekalkten Cottages brennt nach irischem Brauch eine Weihnachtskerze. Aus den Kaminen duftet Torfrauch, und ein ' +
    'Troll an der Mauer hat den Weihnachtspunsch etwas zu gründlich probiert. Irgendwo zwischen Reetdach, Bach und ' +
    'Weide warten sechs Geschenke und ein geheimer Brief.',
  buildSvg,
  spots: [
    { id: 'fenster', kind: 'gift', giftId: 'irishtea' },
    { id: 'torf', kind: 'gift', giftId: 'sodabrot' },
    { id: 'karren', kind: 'gift', giftId: 'tinwhistle' },
    { id: 'bruecke', kind: 'gift', giftId: 'trollsagen' },
    { id: 'heu', kind: 'gift', giftId: 'ponystriegel' },
    { id: 'schaf', kind: 'gift', giftId: 'aranpulli' },
    { id: 'mauer', kind: 'message' },
    { id: 'troll', kind: 'decoy', text: 'Der Troll umarmt schwankend den Zaunpfahl. „Hicks! Frohe Weihnachten … oder ist schon Ostern? Ich hab dich lieb, Pfahl!“ Geschenke hat er keine – nur einen hartnäckigen Schluckauf. 🍺😵' },
    { id: 'pony', kind: 'decoy', text: 'Das Connemara-Pony schnaubt dir warm ins Gesicht und durchsucht deine Taschen nach Karotten. Keine dabei? Dann ist das Gespräch für das Pony hiermit beendet. 🐴' },
    { id: 'regenbogen', kind: 'decoy', text: 'Am Ende des Regenbogens steht tatsächlich ein Topf! Darin: kein Gold, sondern … Regenwasser. Willkommen in Irland. ☔🌈' },
  ],
};
