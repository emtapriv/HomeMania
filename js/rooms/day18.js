// Tag 18 · Morgenrot an der Säntis-Hütte
// Kurz vor Sonnenaufgang im Appenzellerland: eine tief verschneite Berghütte unterhalb des Säntis.
// Drinnen blubbert das Raclette-Öfchen, am Fenster wartet eine alte Kamera auf das erste Morgenrot,
// draußen liegt Raureif auf Geländer, Schlitten und einem völlig fehl am Platz wirkenden Strandkorb.

let seed = 1818;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d18sparkle)" />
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
      <circle r="38" fill="url(#d18sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1, c = '#fff8e8') =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="${c}" />`;

// Raureif: viele kleine Eiskristalle entlang einer Linie
function frost(x1, y1, x2, y2, n, d0 = 0) {
  let s = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
    s += `<path d="M${f(x)} ${f(y)} l${f(r(-3, 3))} ${f(r(-7, -3))}" stroke="#f4fbff" stroke-width="1.6" stroke-linecap="round" />`;
    if (i % 4 === 0) s += glitter(f(x), f(y - 4), f(d0 + r(0, 2.5)), 0.6);
  }
  return s;
}

function defs() {
  return `
  <defs>
    <linearGradient id="d18sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#141a44" />
      <stop offset=".28" stop-color="#3c3474" />
      <stop offset=".5" stop-color="#8a4f86" />
      <stop offset=".66" stop-color="#e2768a" />
      <stop offset=".8" stop-color="#ffb070" />
      <stop offset="1" stop-color="#ffd59a" />
    </linearGradient>
    <linearGradient id="d18rockFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a6a9e" />
      <stop offset="1" stop-color="#4a3a6a" />
    </linearGradient>
    <linearGradient id="d18rock" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6a5a8a" />
      <stop offset="1" stop-color="#2e2a4e" />
    </linearGradient>
    <linearGradient id="d18glowSnow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffc2c8" />
      <stop offset="1" stop-color="#e9b6d6" />
    </linearGradient>
    <linearGradient id="d18slope" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6d6e4" />
      <stop offset=".5" stop-color="#d8d4ee" />
      <stop offset="1" stop-color="#a9b2d6" />
    </linearGradient>
    <linearGradient id="d18snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fbf4fa" />
      <stop offset="1" stop-color="#c9cfe8" />
    </linearGradient>
    <linearGradient id="d18log" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a5a32" />
      <stop offset="1" stop-color="#5a361a" />
    </linearGradient>
    <linearGradient id="d18inside" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6a3e1e" />
      <stop offset="1" stop-color="#9a6230" />
    </linearGradient>
    <linearGradient id="d18cheese" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7d77a" />
      <stop offset="1" stop-color="#d8a83a" />
    </linearGradient>
    <linearGradient id="d18glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".22" />
      <stop offset=".4" stop-color="#fff" stop-opacity="0" />
      <stop offset=".6" stop-color="#fff" stop-opacity=".08" />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="d18sun"><stop offset="0" stop-color="#fff2c0" stop-opacity=".95" /><stop offset=".35" stop-color="#ffc070" stop-opacity=".55" /><stop offset="1" stop-color="#ff8a6a" stop-opacity="0" /></radialGradient>
    <radialGradient id="d18warm"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6" /><stop offset="1" stop-color="#ffb347" stop-opacity="0" /></radialGradient>
    <radialGradient id="d18sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d18vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#1a0e2a" stop-opacity=".6" /></radialGradient>
    <pattern id="d18planks" width="60" height="26" patternUnits="userSpaceOnUse">
      <rect width="60" height="26" fill="url(#d18log)" />
      <path d="M0 25 h60" stroke="#3a2210" stroke-width="2" />
      <path d="M0 3 h60" stroke="#a87444" stroke-width="1" opacity=".5" />
      <circle cx="18" cy="13" r="2" fill="#4a2a12" opacity=".5" />
    </pattern>
    <pattern id="d18wicker" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="#e2c890" />
      <path d="M0 6 h12 M6 0 v12" stroke="#b8975a" stroke-width="2" />
    </pattern>
    <pattern id="d18stripe" width="18" height="18" patternUnits="userSpaceOnUse">
      <rect width="18" height="18" fill="#f4f2ea" /><rect width="9" height="18" fill="#2f6ea8" />
    </pattern>
    <pattern id="d18check" width="20" height="20" patternUnits="userSpaceOnUse">
      <rect width="20" height="20" fill="#b3122a" /><rect width="10" height="10" fill="#e8dcc8" /><rect x="10" y="10" width="10" height="10" fill="#e8dcc8" />
    </pattern>
    <filter id="d18glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d18blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10" /></filter>
  </defs>`;
}

function sky() {
  let stars = '';
  for (let i = 0; i < 55; i++) stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 200))}" r="${f(r(0.6, 1.7))}" fill="#fff" opacity="${f(r(0.25, 0.8))}" />`;
  return `
  <rect width="1600" height="900" fill="url(#d18sky)" />
  ${stars}
  <circle cx="230" cy="90" r="16" fill="#f6eed2" opacity=".7" /><circle cx="238" cy="84" r="14" fill="#3c3474" opacity=".85" />
  <g class="d18-sunglow"><circle cx="1470" cy="330" r="420" fill="url(#d18sun)" /></g>
  <g class="d18-clouds">
    <path d="M820 230 q 60 -24 130 -6 q 50 -16 110 4 q -120 14 -240 2Z" fill="#ff9aa6" opacity=".55" />
    <path d="M1060 180 q 80 -20 170 -4 q 60 -12 120 6 q -150 14 -290 -2Z" fill="#ffb0a0" opacity=".5" />
    <path d="M420 250 q 70 -18 140 0 q -70 10 -140 0Z" fill="#f08aa4" opacity=".4" />
  </g>`;
}

// Bergdohlen ziehen am Morgenhimmel vorbei
function birds() {
  const b = (x, y, s, d) => `<g class="d18-bird" style="--d:${d}s"><path d="M${x} ${y} q ${6 * s} ${-7 * s} ${12 * s} 0 q ${6 * s} ${-7 * s} ${12 * s} 0" stroke="#2a1e3a" stroke-width="2.4" fill="none" stroke-linecap="round" /></g>`;
  return `<g pointer-events="none">${b(560, 150, 1.2, 0)}${b(600, 170, 1, 1.5)}${b(530, 180, 0.9, 3)}</g>`;
}

// Alpstein mit Säntisgipfel und Sendeturm, vom Morgenrot angeglüht
function mountains() {
  return `
  <g pointer-events="none">
    <path d="M0 420 L120 330 L210 360 L300 290 L400 340 L470 310 L560 360 L640 330 L760 380 L860 300 L940 340 L1010 260 L1080 300 L1140 210 L1200 150 L1260 120 L1320 170 L1380 230 L1450 260 L1520 300 L1600 280 V520 H0Z" fill="url(#d18rockFar)" />
    <path d="M1140 210 L1200 150 L1260 120 L1320 170 L1380 230 L1350 236 L1300 196 L1262 150 L1222 188 L1176 226Z" fill="url(#d18glowSnow)" />
    <path d="M1010 260 L1060 286 L1080 300 L1050 302 L1030 284Z M860 300 L900 320 L880 326Z M300 290 L340 310 L320 316Z" fill="url(#d18glowSnow)" opacity=".85" />
    <g class="d18-alpenglow">
      <path d="M1140 210 L1200 150 L1260 120 L1320 170 L1380 230 L1350 236 L1300 196 L1262 150 L1222 188 L1176 226Z" fill="#ff8aa0" />
    </g>
    <!-- Säntis-Gipfelgebäude mit Sendeturm -->
    <path d="M1236 136 L1244 104 H1278 L1286 136Z" fill="#d8c6dc" stroke="#6a5a7a" stroke-width="1.5" />
    <rect x="1250" y="112" width="6" height="5" fill="#ffd98a" /><rect x="1266" y="112" width="6" height="5" fill="#ffd98a" />
    <rect x="1256" y="52" width="10" height="54" fill="#e6dcea" stroke="#6a5a7a" stroke-width="1.5" />
    <path d="M1261 52 V20" stroke="#6a5a7a" stroke-width="3" />
    <circle class="d18-blink" cx="1261" cy="18" r="4" fill="#ff3a3a" filter="url(#d18glow)" />
    <circle class="d18-blink" style="animation-delay:.8s" cx="1261" cy="60" r="3" fill="#ff3a3a" filter="url(#d18glow)" />
    <path d="M0 520 L90 450 L180 470 L260 420 L360 470 L460 430 L560 480 L700 440 L820 500 L940 450 L1060 480 L1160 420 L1260 460 L1360 410 L1460 450 L1600 420 V600 H0Z" fill="url(#d18rock)" opacity=".92" />
    <path d="M1160 420 L1200 440 L1180 446Z M1360 410 L1400 430 L1380 436Z M260 420 L300 444 L280 448Z M700 440 L740 460 L720 464Z" fill="#f0c8dc" />
    <path d="M0 560 Q 300 510 620 540 T 1180 520 T 1600 510 V900 H0Z" fill="url(#d18slope)" />
  </g>`;
}

function fir(x, y, s = 1, c = '#24405a') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-4" y="0" width="8" height="16" fill="#3a2a2a" />
    <path d="M0 -110 L-30 -60 L-18 -60 L-42 -20 L-26 -20 L-52 10 L52 10 L26 -20 L42 -20 L18 -60 L30 -60Z" fill="${c}" />
    <path d="M0 -110 L-18 -78 Q 0 -84 18 -78Z M-30 -44 Q -6 -52 26 -44 L 18 -60 L-18 -60Z M-44 0 Q 0 -12 44 0 L26 -20 L-26 -20Z" fill="#f4eaf4" opacity=".9" />
  </g>`;
}

function forest() {
  seed = 1818;
  let s = '';
  for (const [x, y, k] of [[60, 600, 0.9], [110, 620, 1.1], [1500, 590, 0.9], [1560, 610, 1.2], [960, 560, 0.55], [1010, 565, 0.6], [1440, 560, 0.6]]) s += fir(x, y, k);
  return `<g pointer-events="none">${s}</g>`;
}

// Die Hütte: Holzwände, dickes Schneedach, Kamin mit Rauch
function hutBody() {
  return `
  <g pointer-events="none">
    <ellipse cx="500" cy="745" rx="460" ry="30" fill="#7a7aa8" opacity=".35" />
    <path d="M150 380 L485 196 L860 380 V735 H150Z" fill="url(#d18planks)" stroke="#3a2210" stroke-width="3" />
    <path d="M150 380 L485 196 L860 380" fill="none" stroke="#2a1608" stroke-width="5" />
    <!-- Kamin -->
    <rect x="664" y="206" width="40" height="80" fill="#7a5a4a" stroke="#3a2a22" stroke-width="2" />
    <path d="M664 222 h40 M664 240 h40 M664 258 h40 M684 206 v16 M674 222 v18 M694 240 v18" stroke="#5a3a2a" stroke-width="1.5" />
    <rect x="658" y="196" width="52" height="14" rx="3" fill="#f8f2fa" />
    <path d="M660 196 q 10 -12 24 -6 q 12 -10 24 4Z" fill="#fff" />
    <g class="smoke"><circle cx="684" cy="186" r="12" fill="#d8cde0" opacity=".55" /></g>
    <g class="smoke" style="animation-delay:1.3s"><circle cx="690" cy="176" r="15" fill="#d8cde0" opacity=".45" /></g>
    <g class="smoke" style="animation-delay:2.6s"><circle cx="680" cy="168" r="18" fill="#d8cde0" opacity=".35" /></g>
    <!-- Dach mit dicker Schneehaube -->
    <path d="M100 392 L485 170 L910 392 L896 404 L485 186 L114 404Z" fill="#5a2a1e" stroke="#2a1208" stroke-width="2" />
    <path d="M92 392 Q 120 360 160 362 L485 150 Q 500 144 512 152 L902 372 Q 930 380 918 396 Q 880 404 850 392 Q 820 408 780 394 Q 740 412 700 392 L485 176 L270 296 Q 220 330 180 380 Q 150 400 120 398 Q 96 404 92 392Z" fill="url(#d18snow)" />
    <path d="M130 398 v14 M170 392 v22 M220 352 v10 M800 398 v16 M860 396 v20 M740 398 v12" stroke="#e8f2ff" stroke-width="4" stroke-linecap="round" />
    <path d="M168 404 l-3 12 l3 -2 l3 2Z M858 406 l-3 14 l3 -2 l3 2Z" fill="#dff0ff" />
    <!-- Hüttenschild -->
    <rect x="390" y="352" width="190" height="34" rx="6" fill="#3a2210" stroke="#c9a238" stroke-width="2" />
    <text x="485" y="376" font-size="20" font-family="Georgia, serif" fill="#ffe8a8" text-anchor="middle">Hütte zum Morgenrot</text>
    <!-- Skier an der Wand -->
    <path d="M166 470 l14 250 M182 468 l14 252" stroke="#c8102e" stroke-width="7" stroke-linecap="round" />
    <path d="M160 466 q 6 -16 14 0 M176 464 q 6 -16 14 0" stroke="#c8102e" stroke-width="5" fill="none" />
    <!-- Brennholzstapel unter dem Fenster -->
    ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${210 + (i % 3) * 22 + (i > 2 ? 11 : 0)}" cy="${724 - (i > 2 ? 20 : 0)}" r="10" fill="#a8784a" stroke="#5a361a" stroke-width="2" /><circle cx="${210 + (i % 3) * 22 + (i > 2 ? 11 : 0)}" cy="${724 - (i > 2 ? 20 : 0)}" r="4" fill="none" stroke="#7a4a24" />`).join('')}
  </g>`;
}

// Das große Stubenfenster: Blick ins warme Innere
function stube() {
  let jars = '';
  const jc = ['#c8102e', '#e0a020', '#7a3a8a', '#2f7a44'];
  for (let i = 0; i < 4; i++) jars += `<g transform="translate(${216 + i * 20} 470)"><rect x="-7" y="-18" width="14" height="18" rx="3" fill="${jc[i]}" opacity=".85" /><rect x="-8" y="-22" width="16" height="5" fill="#f4ecd8" /></g>`;
  return `
  <g pointer-events="none">
    <rect x="196" y="420" width="398" height="268" fill="url(#d18inside)" />
    <path d="M196 450 h398 M196 490 h398 M196 530 h398 M196 570 h398 M196 610 h398 M196 650 h398" stroke="#4a2a12" stroke-width="1.5" opacity=".5" />
    <ellipse cx="420" cy="560" rx="200" ry="140" fill="url(#d18warm)" />
    <!-- Hängelampe -->
    <path d="M420 420 v40" stroke="#2a1608" stroke-width="2" />
    <path d="M398 474 q 22 -20 44 0Z" fill="#2f6a3a" />
    <circle cx="420" cy="478" r="6" fill="#ffe8a0" filter="url(#d18glow)" />
    <!-- Bergbild an der Wand -->
    <rect x="452" y="436" width="62" height="44" fill="#c9a238" /><rect x="456" y="440" width="54" height="36" fill="#9ec4e0" />
    <path d="M456 476 l18 -24 l10 12 l10 -16 l16 28Z" fill="#f4f8ff" />
    <!-- Kachelöfeli rechts hinten -->
    <rect x="482" y="580" width="48" height="104" rx="4" fill="#2f6e8a" stroke="#1a3a4a" stroke-width="2" />
    <path d="M482 606 h48 M482 632 h48 M482 658 h48 M506 580 v104" stroke="#1a3a4a" stroke-width="1.5" />
    <rect x="492" y="640" width="28" height="24" rx="3" fill="#1a1a1a" />
    <g class="flame f2"><path d="M506 662 q -9 -9 0 -20 q 9 11 0 20Z" fill="#ff9a2a" /></g>
    <g class="flame f3"><path d="M501 662 q -5 -6 0 -12 q 5 6 0 12Z" fill="#ffd34d" /></g>
    <!-- Bank und Tisch mit karierter Decke -->
    <rect x="236" y="660" width="40" height="22" fill="#7a4a24" />
    <rect x="318" y="618" width="152" height="12" fill="url(#d18check)" />
    <path d="M318 630 h152 l-8 14 h-136Z" fill="url(#d18check)" opacity=".85" />
    <rect x="330" y="644" width="10" height="44" fill="#5a361a" /><rect x="448" y="644" width="10" height="44" fill="#5a361a" />
    <!-- Käsebrettli, Gschwellti (Kartoffeln) und Gürkli -->
    <ellipse cx="334" cy="614" rx="12" ry="5" fill="#a87a4a" />
    <circle cx="330" cy="608" r="5" fill="#c89a5a" /><circle cx="339" cy="610" r="4" fill="#b8884a" />
    <path d="M452 612 q 8 -8 14 0 Z" fill="#4a7a2a" />
    <rect x="196" y="684" width="398" height="6" fill="#3a2210" />
  </g>`;
}

function regalSpot() {
  return `
  <g class="spot" data-spot="kaese">
    <rect x="200" y="432" width="104" height="186" fill="transparent" />
    <rect x="204" y="436" width="96" height="180" fill="#5a361a" stroke="#3a2210" stroke-width="2" />
    <path d="M204 476 h96 M204 540 h96 M204 610 h96" stroke="#a87444" stroke-width="5" />
    <g transform="translate(0 0)">
      <rect x="210" y="450" width="12" height="24" rx="3" fill="#c8102e" opacity=".85" /><rect x="209" y="446" width="14" height="5" fill="#f4ecd8" />
      <rect x="228" y="454" width="12" height="20" rx="3" fill="#e0a020" opacity=".85" /><rect x="227" y="450" width="14" height="5" fill="#f4ecd8" />
      <rect x="246" y="448" width="12" height="26" rx="3" fill="#7a3a8a" opacity=".85" /><rect x="245" y="444" width="14" height="5" fill="#f4ecd8" />
      <rect x="266" y="456" width="28" height="18" rx="2" fill="#d8c8a8" stroke="#8a7a5a" /><text x="280" y="469" font-size="9" fill="#5a3a1a" text-anchor="middle">Mehl</text>
    </g>
    <path d="M212 608 q 8 -40 16 0Z M232 608 q 8 -34 16 0Z" fill="#c8b070" stroke="#8a7430" />
    <path d="M268 608 v-40 h18 v40Z" fill="#3a5a2a" /><rect x="272" y="560" width="10" height="10" fill="#c9a238" />
    ${giftBox(252, 520, '#2f7a44', '#ffd34d', 0.62)}
    <path d="M288 528 l6 -4 l1 7Z" fill="#ffd34d" />
    <g class="mover mover-d18wheel">
      <ellipse cx="248" cy="530" rx="38" ry="9" fill="#c8962e" />
      <rect x="210" y="506" width="76" height="24" fill="url(#d18cheese)" stroke="#a87a20" stroke-width="2" />
      <ellipse cx="248" cy="506" rx="38" ry="9" fill="#f8e08a" stroke="#a87a20" stroke-width="2" />
      <text x="248" y="524" font-size="9" font-family="Georgia, serif" fill="#7a4a10" text-anchor="middle">APPENZELLER</text>
    </g>
  </g>`;
}

function racletteSpot() {
  return `
  <g class="spot" data-spot="raclette">
   <g transform="translate(-22 0)">
    <rect x="360" y="552" width="110" height="70" fill="transparent" />
    <ellipse cx="415" cy="616" rx="48" ry="5" fill="#0004" />
    ${giftBox(415, 604, '#c8102e', '#fff', 0.5)}
    <g class="mover mover-d18pans">
      <path d="M368 606 h26 l-3 8 h-20Z M436 606 h26 l-3 8 h-20Z" fill="#2a2a2a" />
      <path d="M394 608 l12 -3 M436 608 l-12 -3" stroke="#5a361a" stroke-width="3" stroke-linecap="round" />
      <path d="M372 606 q 9 -5 18 0 M440 606 q 9 -5 18 0" fill="#f8d878" />
    </g>
    <rect x="380" y="568" width="70" height="8" rx="2" fill="#3a3a3a" />
    <rect x="384" y="576" width="62" height="16" fill="#2a2a2a" />
    <rect x="388" y="580" width="54" height="5" rx="2" fill="#ff7a3a" class="glow-pulse" filter="url(#d18glow)" />
    <rect x="386" y="592" width="58" height="6" fill="#444" />
    <path d="M384 598 l-4 8 M446 598 l4 8" stroke="#3a3a3a" stroke-width="3" />
    <path d="M394 568 q 10 -6 16 0 q 8 -6 16 0 q 8 -6 14 0" fill="#f6c84a" />
    <g class="d18-bubble"><circle cx="402" cy="566" r="3" fill="#ffe08a" /></g>
    <g class="d18-bubble" style="animation-delay:.7s"><circle cx="426" cy="565" r="2.6" fill="#ffe08a" /></g>
    <g class="steam"><path d="M404 560 q -6 -10 0 -18 q 6 -8 0 -16" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5" /></g>
    <g class="steam s2"><path d="M430 560 q -6 -10 0 -18 q 6 -8 0 -16" stroke="#fff" stroke-width="2.5" fill="none" opacity=".45" /></g>
   </g>
  </g>`;
}

// Stativ mit alter Kamera am Fenster, daran eine Fototasche
function stativSpot() {
  return `
  <g class="spot" data-spot="fototasche">
    <rect x="526" y="480" width="66" height="176" fill="transparent" />
    <path d="M562 516 L540 686 M562 516 L586 686 M562 516 L566 686" stroke="#2a2a2a" stroke-width="4" stroke-linecap="round" />
    <rect x="548" y="490" width="34" height="24" rx="3" fill="#2a2a2a" />
    <rect x="552" y="494" width="10" height="6" fill="#c0c0c0" />
    <circle cx="582" cy="502" r="9" fill="#4a4a4a" stroke="#1a1a1a" stroke-width="2" />
    <circle cx="584" cy="502" r="4" fill="#7ab0e0" />
    <circle class="d18-blink" cx="572" cy="494" r="2" fill="#ff3a3a" />
    <path d="M556 520 q -18 20 -16 44" stroke="#8a5a2a" stroke-width="2" fill="none" />
    ${giftBox(562, 600, '#3a5aa0', '#ffd34d', 0.55)}
    <rect x="538" y="576" width="46" height="40" rx="5" fill="#6a4a2a" stroke="#3a2210" stroke-width="2" />
    <rect x="548" y="594" width="26" height="12" rx="2" fill="#5a3a1a" />
    <g class="mover mover-d18flap">
      <path d="M536 576 h50 v16 q -25 8 -50 0Z" fill="#7a5a32" stroke="#3a2210" stroke-width="2" />
      <rect x="557" y="586" width="8" height="8" rx="1" fill="#c9a238" />
    </g>
    <path d="M580 600 l6 -3 l1 6Z" fill="#ffd34d" />
  </g>`;
}

// Fensterrahmen, Raureif-Ecken und Glas über der Stube
function stubeFrame() {
  return `
  <g pointer-events="none">
    <rect x="196" y="420" width="398" height="268" fill="url(#d18glass)" />
    <rect x="190" y="414" width="410" height="280" fill="none" stroke="#3a2210" stroke-width="12" />
    <rect x="190" y="414" width="410" height="280" fill="none" stroke="#e8dcc8" stroke-width="3" />
    <path d="M196 426 q 30 0 40 -6 M196 440 q 20 -4 26 -20 M588 426 q -30 0 -40 -6 M588 440 q -20 -4 -26 -20" stroke="#f4fbff" stroke-width="2" fill="none" opacity=".8" />
    <rect x="182" y="692" width="426" height="12" rx="2" fill="#f8f4fa" />
    ${frost(186, 692, 604, 692, 34, 0.2)}
    <!-- Fensterläden -->
    <rect x="152" y="414" width="34" height="280" fill="#2f6a3a" stroke="#1a3a22" stroke-width="2" />
    <rect x="606" y="414" width="34" height="280" fill="#2f6a3a" stroke="#1a3a22" stroke-width="2" />
    <path d="M169 440 v220 M623 440 v220" stroke="#1a3a22" stroke-width="2" />
    <path d="M160 560 l9 -12 l9 12 l-9 12Z M614 560 l9 -12 l9 12 l-9 12Z" fill="#c8102e" />
  </g>`;
}

// Giebelfenster mit kleiner Laterne
function laterneSpot() {
  return `
  <g class="spot" data-spot="laterne">
    <rect x="436" y="236" width="98" height="96" fill="transparent" />
    <rect x="444" y="244" width="82" height="80" rx="4" fill="#4a3060" stroke="#3a2210" stroke-width="6" />
    <path d="M485 244 v80 M444 284 h82" stroke="#3a2210" stroke-width="3" />
    <circle cx="485" cy="292" r="44" fill="url(#d18warm)" />
    <rect x="438" y="324" width="94" height="8" fill="#f8f4fa" />
    <path d="M470 258 h30 l-15 -10Z" fill="#2a2a2a" />
    <path d="M485 248 v-6" stroke="#2a2a2a" stroke-width="2" />
    <rect x="468" y="258" width="34" height="58" rx="3" fill="#ffd98a" stroke="#2a2a2a" stroke-width="3" />
    <g class="flame"><path d="M485 300 q -7 -10 0 -20 q 7 10 0 20Z" fill="#ff9a2a" /></g>
    <g class="flame f4"><path d="M485 300 q -3 -5 0 -10 q 3 5 0 10Z" fill="#fff2b0" /></g>
    ${giftBox(485, 296, '#7a2a8a', '#ffd34d', 0.42)}
    <g class="mover mover-d18lanterndoor">
      <rect x="468" y="258" width="34" height="58" rx="3" fill="#ffe8a8" fill-opacity=".35" stroke="#2a2a2a" stroke-width="3" />
      <path d="M485 258 v58 M468 287 h34" stroke="#2a2a2a" stroke-width="2" />
    </g>
    <rect x="466" y="314" width="38" height="6" fill="#2a2a2a" />
    ${glitter(510, 270, 0.4, 0.9, '#ffe8a0')}
  </g>`;
}

// Steinbock auf dem Dach (Ablenkung)
function steinbockSpot() {
  return `
  <g class="spot decoy" data-spot="steinbock">
    <rect x="254" y="196" width="112" height="100" fill="transparent" />
    <g class="d18-ibex">
      <ellipse cx="312" cy="252" rx="34" ry="16" fill="#8a6a4a" />
      <path d="M288 260 l-4 30 M298 262 l-2 30 M326 262 l2 30 M336 258 l6 28" stroke="#6a4a2a" stroke-width="6" stroke-linecap="round" />
      <path d="M338 246 q 12 -14 22 -12 l6 12 q -6 8 -16 6Z" fill="#8a6a4a" />
      <circle cx="356" cy="240" r="2" fill="#1a1a1a" />
      <path d="M350 234 q -8 -30 -30 -34 q 16 10 22 34" fill="none" stroke="#5a4a3a" stroke-width="6" stroke-linecap="round" />
      <path d="M326 205 l4 2 M332 210 l4 1 M338 216 l4 0" stroke="#3a2a1a" stroke-width="2" />
      <path d="M364 248 q 2 10 -4 14" stroke="#5a4a3a" stroke-width="3" fill="none" />
      <path d="M278 246 q -8 -4 -6 6" stroke="#8a6a4a" stroke-width="4" fill="none" />
    </g>
  </g>`;
}

// Tür mit Thermoskanne darüber (Brief)
function door() {
  return `
  <g pointer-events="none">
    <rect x="652" y="502" width="112" height="233" fill="#3a2210" />
    <rect x="660" y="510" width="96" height="225" rx="2" fill="#7a4424" stroke="#3a2210" stroke-width="2" />
    <path d="M684 510 v225 M708 510 v225 M732 510 v225" stroke="#5a2e14" stroke-width="2" />
    <path d="M668 560 h80 v50 h-80Z" fill="none" stroke="#5a2e14" stroke-width="3" />
    <path d="M674 600 l34 -34 l34 34" fill="none" stroke="#c9a238" stroke-width="3" />
    <circle cx="742" cy="640" r="5" fill="#c9a238" />
    <path d="M654 488 h108 v14 h-108Z" fill="#5a2e14" />
    <path d="M650 486 q 56 -10 116 0 v6 h-116Z" fill="#f8f4fa" />
    <!-- Kranz an der Tür -->
    <circle cx="708" cy="650" r="20" fill="none" stroke="#2f6a3a" stroke-width="9" />
    <circle cx="700" cy="640" r="3" fill="#c8102e" /><circle cx="718" cy="660" r="3" fill="#c8102e" />
    <path d="M702 670 l6 8 l6 -8" stroke="#c8102e" stroke-width="4" fill="none" />
    <!-- Fußmatte -->
    <rect x="652" y="734" width="112" height="8" fill="#8a6a3a" />
  </g>`;
}

function thermosSpot() {
  return `
  <g class="spot" data-spot="thermos">
    <rect x="672" y="402" width="72" height="88" fill="transparent" />
    <path d="M680 410 l28 -6 l28 6" stroke="#5a3a2a" stroke-width="2" fill="none" />
    <circle cx="708" cy="404" r="3" fill="#3a2a2a" />
    <rect x="690" y="420" width="34" height="62" rx="8" fill="#c8102e" stroke="#7a0e18" stroke-width="2" />
    <rect x="690" y="436" width="34" height="4" fill="#fff" opacity=".6" />
    <rect x="694" y="444" width="26" height="24" rx="2" fill="#f4ecd8" stroke="#9a8a6a" />
    <text x="707" y="454" font-size="7" font-family="sans-serif" fill="#3a2a1a" text-anchor="middle">AUTOMATEN</text>
    <text x="707" y="463" font-size="7" font-family="sans-serif" fill="#3a2a1a" text-anchor="middle">KAFFEE ☕</text>
    <path d="M722 432 q 12 10 0 34" stroke="#7a0e18" stroke-width="3" fill="none" />
    ${scroll(707, 430, 0.62)}
    <g class="mover mover-d18cap">
      <rect x="692" y="410" width="30" height="14" rx="4" fill="#8a8a8a" stroke="#4a4a4a" stroke-width="2" />
      <rect x="700" y="406" width="14" height="6" rx="2" fill="#6a6a6a" />
    </g>
    <path d="M718 424 l8 -2 l-2 7Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="1" />
    ${frost(690, 482, 724, 482, 6, 0.5)}
  </g>`;
}

// Flip-Flops neben der Tür (Ablenkung)
function flipflopSpot() {
  return `
  <g class="spot decoy" data-spot="flipflops">
    <rect x="768" y="684" width="90" height="64" fill="transparent" />
    <g transform="rotate(-12 792 722)">
      <ellipse cx="792" cy="722" rx="12" ry="24" fill="#ff5a9a" stroke="#a82a5a" stroke-width="2" />
      <path d="M784 712 l8 -10 l8 10" stroke="#ffd34d" stroke-width="3" fill="none" />
      <circle cx="792" cy="702" r="3" fill="#ffd34d" />
    </g>
    <g transform="rotate(14 830 726)">
      <ellipse cx="830" cy="726" rx="12" ry="24" fill="#3ac0e0" stroke="#1a7a9a" stroke-width="2" />
      <path d="M822 716 l8 -10 l8 10" stroke="#ffd34d" stroke-width="3" fill="none" />
      <circle cx="830" cy="706" r="3" fill="#ffd34d" />
    </g>
    <path d="M778 744 q 30 -8 70 0" stroke="#f4fbff" stroke-width="3" fill="none" />
    ${glitter(842, 704, 1.1, 0.6)}
  </g>`;
}

// Terrasse mit Geländer voller Raureif
function terrace() {
  let posts = '';
  for (let x = 880; x <= 1440; x += 70) posts += `<rect x="${x}" y="640" width="10" height="92" fill="#6a4424" stroke="#3a2210" stroke-width="1.5" /><path d="M${x - 2} 640 q 7 -8 14 0Z" fill="#f8f4fa" />`;
  let deckLegs = '';
  for (let x = 640; x <= 1440; x += 100) deckLegs += `<rect x="${x}" y="748" width="12" height="40" fill="#4a2a12" />`;
  return `
  <g pointer-events="none">
    ${posts}
    <rect x="872" y="652" width="584" height="10" fill="#7a4a24" stroke="#3a2210" stroke-width="1.5" />
    <rect x="872" y="690" width="584" height="8" fill="#7a4a24" stroke="#3a2210" stroke-width="1.5" />
    <path d="M870 650 h588" stroke="#f8f4fa" stroke-width="5" stroke-linecap="round" />
    ${frost(874, 650, 1454, 650, 70, 0)}
    ${frost(874, 690, 1454, 690, 50, 1)}
    ${deckLegs}
    <rect x="620" y="732" width="840" height="18" fill="#8a5a32" stroke="#3a2210" stroke-width="2" />
    <path d="M620 741 h840" stroke="#5a361a" stroke-width="1.5" />
    <path d="M618 732 q 120 -10 260 -2 q 160 -8 320 0 q 140 -8 264 0" stroke="#f8f4fa" stroke-width="5" fill="none" stroke-linecap="round" />
  </g>`;
}

// Verschneiter Holzschlitten
function schlittenSpot() {
  return `
  <g class="spot" data-spot="schlitten">
    <rect x="890" y="664" width="170" height="86" fill="transparent" />
    <path d="M900 730 h140 q 16 0 14 -14" stroke="#6a3a1a" stroke-width="5" fill="none" stroke-linecap="round" />
    <path d="M916 730 v-22 M950 730 v-22 M990 730 v-22 M1024 730 v-22" stroke="#7a4a24" stroke-width="6" />
    <rect x="904" y="696" width="132" height="14" rx="3" fill="#a8703a" stroke="#5a361a" stroke-width="2" />
    <path d="M904 703 h132" stroke="#7a4a24" stroke-width="1.5" />
    ${giftBox(970, 688, '#e0a020', '#c8102e', 0.6)}
    <g class="mover mover-d18sledsnow">
      <path d="M900 700 Q 914 664 950 670 Q 976 652 1006 668 Q 1040 664 1042 700Z" fill="url(#d18snow)" />
      <path d="M920 682 q 30 -10 60 -6" stroke="#fff" stroke-width="4" fill="none" />
      <path d="M1000 676 l10 -12 l6 10Z" fill="#c8102e" />
    </g>
    ${frost(900, 730, 1040, 730, 10, 0.8)}
  </g>`;
}

// Strandkorb mit Decke und Muschelkette (Kompromiss nach zwölf Jahren Diskussion)
function strandkorbSpot() {
  let shells = '';
  for (let i = 0; i < 8; i++) {
    const t = i / 7, x = 1126 + t * 128, y = 556 + Math.sin(t * Math.PI) * 22;
    shells += `<path d="M${f(x)} ${f(y)} l-5 6 q 5 4 10 0Z" fill="${['#ffd8c8', '#f8f0e0', '#ffc0b0'][i % 3]}" stroke="#c8a890" stroke-width="1" />`;
  }
  return `
  <g class="spot" data-spot="strandkorb">
    <rect x="1106" y="520" width="172" height="216" fill="transparent" />
    <ellipse cx="1192" cy="738" rx="92" ry="8" fill="#5a4a6a" opacity=".3" />
    <path d="M1112 730 V600 Q 1112 532 1192 528 Q 1272 532 1272 600 V730Z" fill="url(#d18wicker)" stroke="#8a6a3a" stroke-width="3" />
    <path d="M1126 640 V606 Q 1128 552 1192 548 Q 1256 552 1258 606 V640Z" fill="url(#d18stripe)" stroke="#8a6a3a" stroke-width="2" />
    <rect x="1112" y="640" width="160" height="16" fill="#c8a868" stroke="#8a6a3a" stroke-width="2" />
    <rect x="1112" y="656" width="160" height="74" fill="url(#d18wicker)" stroke="#8a6a3a" stroke-width="2" />
    <rect x="1100" y="636" width="16" height="40" rx="4" fill="#c8a868" stroke="#8a6a3a" stroke-width="2" />
    <rect x="1268" y="636" width="16" height="40" rx="4" fill="#c8a868" stroke="#8a6a3a" stroke-width="2" />
    <path d="M1112 600 Q 1112 532 1192 528 Q 1272 532 1272 600" fill="none" stroke="#f8f4fa" stroke-width="7" stroke-linecap="round" />
    <path d="M1150 532 q 40 -14 84 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" />
    ${frost(1112, 600, 1112, 730, 10, 0.3)}
    ${frost(1272, 600, 1272, 730, 10, 1.3)}
    <path d="M1126 556 Q 1190 600 1254 556" stroke="#c8a890" stroke-width="1.5" fill="none" />
    ${shells}
    ${giftBox(1192, 626, '#2f6ea8', '#fff', 0.62)}
    <g class="mover mover-d18blanket">
      <path d="M1130 642 Q 1150 600 1192 604 Q 1240 598 1256 642 Z" fill="#c8102e" />
      <path d="M1134 636 q 58 -26 118 0 M1144 620 q 48 -16 96 0" stroke="#f4ecd8" stroke-width="3" fill="none" />
      <path d="M1130 642 l-4 10 M1140 642 l-2 10 M1246 642 l2 10 M1256 642 l4 10" stroke="#c8102e" stroke-width="2" />
    </g>
    <path d="M1246 616 l7 -4 l1 7Z" fill="#fff" />
    <text x="1192" y="700" font-size="14" font-family="Georgia, serif" fill="#7a5a2a" text-anchor="middle">Strandkorb Nr. 12</text>
  </g>`;
}

// Murmeltier im Schneeloch (Ablenkung)
function murmeltierSpot() {
  return `
  <g class="spot decoy" data-spot="murmeltier">
    <rect x="1316" y="742" width="128" height="78" fill="transparent" />
    <ellipse cx="1380" cy="806" rx="54" ry="14" fill="#3a3050" opacity=".7" />
    <g class="d18-marmot">
      <ellipse cx="1380" cy="786" rx="24" ry="28" fill="#a07a4e" />
      <ellipse cx="1380" cy="794" rx="14" ry="16" fill="#d8b888" />
      <circle cx="1364" cy="764" r="5" fill="#7a5a34" /><circle cx="1396" cy="764" r="5" fill="#7a5a34" />
      <path d="M1370 774 q -2 -4 4 -4 M1386 770 q 6 0 4 4" stroke="#1a1a1a" stroke-width="2.4" fill="none" stroke-linecap="round" />
      <ellipse cx="1380" cy="782" rx="7" ry="5" fill="#d8b888" />
      <circle cx="1380" cy="779" r="3" fill="#3a2a1a" />
      <path d="M1378 788 h4 v5 h-4Z" fill="#fff" />
      <path d="M1366 800 q -6 4 -2 10 M1394 800 q 6 4 2 10" stroke="#7a5a34" stroke-width="5" fill="none" stroke-linecap="round" />
    </g>
    <path d="M1322 812 Q 1330 790 1352 798 Q 1380 806 1408 798 Q 1432 792 1440 812Z" fill="url(#d18snow)" />
    <g class="zzz" pointer-events="none"><text x="1408" y="758" font-size="16" fill="#5a4a7a" font-family="Georgia, serif">z</text></g>
    <g class="zzz" style="animation-delay:1s" pointer-events="none"><text x="1418" y="744" font-size="13" fill="#5a4a7a" font-family="Georgia, serif">z</text></g>
  </g>`;
}

function foreground() {
  let sparkles = '';
  for (let i = 0; i < 26; i++) sparkles += glitter(f(r(40, 1560)), f(r(800, 880)), f(r(0, 3)), r(0.5, 0.9));
  let crystals = '';
  for (let i = 0; i < 40; i++) crystals += `<circle class="d18-ice" style="--d:${f(r(0, 12))}s;--t:${f(r(10, 18))}s;--x:${f(r(-40, 40))}px" cx="${f(r(0, 1600))}" cy="${f(r(-20, 0))}" r="${f(r(1, 2.4))}" fill="#fff" opacity="${f(r(0.4, 0.85))}" />`;
  return `
  <g pointer-events="none">
    <path d="M0 790 Q 220 770 480 800 Q 620 812 640 790 L1460 780 Q 1520 770 1600 786 V900 H0Z" fill="url(#d18snow)" />
    <path d="M0 850 Q 300 828 640 850 T 1600 846 V900 H0Z" fill="#f8f2fa" />
    <path d="M0 790 Q 220 770 480 800" stroke="#ffd8e4" stroke-width="3" fill="none" opacity=".7" />
    <!-- Fußspuren zur Tür -->
    ${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${560 + i * 26}" cy="${862 - i * 10 + (i % 2) * 6}" rx="6" ry="3" fill="#b8b4d8" />`).join('')}
    <!-- Schneeschaufel -->
    <path d="M90 860 l26 -110" stroke="#6a4424" stroke-width="5" stroke-linecap="round" />
    <path d="M78 870 l28 6 l6 -26 l-28 -6Z" fill="#c8102e" stroke="#7a0e18" stroke-width="2" />
    ${sparkles}
    ${crystals}
  </g>`;
}

function buildSvg() {
  seed = 1818;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Morgenrot an der Säntis-Hütte">
  ${defs()}
  ${sky()}
  ${birds()}
  ${mountains()}
  ${forest()}
  ${hutBody()}
  ${stube()}
  ${regalSpot()}
  ${racletteSpot()}
  ${stativSpot()}
  ${stubeFrame()}
  ${laterneSpot()}
  ${steinbockSpot()}
  ${door()}
  ${thermosSpot()}
  ${terrace()}
  ${flipflopSpot()}
  ${schlittenSpot()}
  ${strandkorbSpot()}
  ${foreground()}
  ${murmeltierSpot()}
  <rect width="1600" height="900" fill="url(#d18vignette)" pointer-events="none" />
</svg>`;
}

export const DAY18 = {
  day: 18,
  title: 'Morgenrot an der Säntis-Hütte',
  intro: 'Kurz vor Sonnenaufgang unterhalb des Säntis: Die Hütte ist tief verschneit, aus dem Kamin steigt Rauch, ' +
    'und drinnen blubbert schon das Raclette-Öfchen. Am Fenster wartet eine alte Kamera auf das erste Morgenrot über ' +
    'dem Alpstein, draußen glitzert Raureif auf Geländer, Schlitten – und auf einem Strandkorb, der hier oben ' +
    'eigentlich nichts verloren hat. Irgendwo zwischen Käseduft und Ofenknistern warten sechs Geschenke und ein geheimer Brief.',
  buildSvg,
  spots: [
    { id: 'fototasche', kind: 'gift', giftId: 'verlaufsfilter' },
    { id: 'raclette', kind: 'gift', giftId: 'racletteset' },
    { id: 'schlitten', kind: 'gift', giftId: 'schneeschuhe' },
    { id: 'kaese', kind: 'gift', giftId: 'nachtschichtbecher' },
    { id: 'strandkorb', kind: 'gift', giftId: 'strandkorbflasche' },
    { id: 'laterne', kind: 'gift', giftId: 'leselaterne' },
    { id: 'thermos', kind: 'message' },
    { id: 'murmeltier', kind: 'decoy', text: 'Das Murmeltier blinzelt verschlafen. Eigentlich hält es Winterschlaf – nur der Raclette-Duft hat es kurz geweckt. „Wenn’s kein Käse ist, weck mich im April.“ 💤' },
    { id: 'steinbock', kind: 'decoy', text: 'Der Steinbock auf dem Dach dreht sich elegant ins Morgenlicht und posiert für ein Foto. Geschenke hat er keine – nur sein bestes Profil. 📸' },
    { id: 'flipflops', kind: 'decoy', text: 'Flip-Flops. Auf 2000 Metern. Im Dezember. Daneben eine Notiz: „Für den Strandkorb, falls es doch noch Sommer wird.“ 🩴' },
  ],
};
