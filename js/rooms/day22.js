// Tag 22 · Der verspätete Nordpol-Express
// Am kleinen Bahnhof von Immenstadt steckt der Nordpol-Express im Schnee fest. Der Speisewagen leuchtet warm, die Lok
// schnauft beleidigt, der Schaffner ist eingenickt – und die Bahnhofsuhr zeigt schon lange nicht mehr die richtige Zeit.

let seed = 2222;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => Number(n).toFixed(1);
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d22sparkle)" />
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
      <circle r="38" fill="url(#d22sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1, c = '#fff8e8') =>
  `<path class="twinkle" style="--d:${f(d)}s" d="M${f(x)} ${f(y - 7 * s)} l${f(2 * s)} ${f(5 * s)} l${f(5 * s)} ${f(2 * s)} l${f(-5 * s)} ${f(2 * s)} l${f(-2 * s)} ${f(5 * s)} l${f(-2 * s)} ${f(-5 * s)} l${f(-5 * s)} ${f(-2 * s)} l${f(5 * s)} ${f(-2 * s)}z" fill="${c}" />`;

const BULBS = ['#ff5a5a', '#ffd84d', '#58c8ff', '#8dff7a', '#ff9df0'];

function lights(x1, y1, x2, y2, sag = 24, n = 10) {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag;
  return `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#14261c" stroke-width="2" fill="none" />` + times(n - 1, k => {
    const t = (k + 1) / n;
    const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    return `<circle class="twinkle" style="--d:${f(r(0, 2.4))}s" cx="${f(x)}" cy="${f(y + 5)}" r="4.5" fill="${BULBS[k % 5]}" />`;
  });
}

// Kleiner Wichtel (Fußpunkt bei 0/0)
const wichtel = (x, y, s, hat, coat, extra = '') => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-15 -4 h12 v6 h-15 q 0 -5 3 -6Z M15 -4 h-12 v6 h15 q 0 -5 -3 -6Z" fill="#2a1a12" />
    <path d="M-18 -4 L-14 -44 Q 0 -54 14 -44 L18 -4Z" fill="${coat}" />
    <rect x="-17" y="-22" width="34" height="6" fill="#2a1a12" /><rect x="-4" y="-23" width="8" height="8" fill="#e0b040" />
    <circle cy="-54" r="14" fill="#f2c9a0" />
    <path d="M-14 -53 q -2 32 14 34 q 16 -2 14 -34 q -14 12 -28 0Z" fill="#f4efe6" />
    <circle cy="-52" r="4" fill="#e89a80" />
    <circle cx="-6" cy="-58" r="1.8" fill="#222" /><circle cx="6" cy="-58" r="1.8" fill="#222" />
    <path d="M-17 -61 Q -4 -104 14 -100 Q 8 -84 17 -61Z" fill="${hat}" /><rect x="-18" y="-65" width="36" height="8" rx="4" fill="#fff" />
    <circle cx="14" cy="-100" r="5" fill="#fff" />
    ${extra}
  </g>`;

function defs() {
  const lin = (id, ...st) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}" />`).join('')}</linearGradient>`;
  const rad = (id, ...st) => `<radialGradient id="${id}">${st.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}" />`).join('')}</radialGradient>`;
  return `<defs>
    ${lin('d22sky', [0, '#071230'], [0.55, '#1d2f63'], [1, '#6b6a9c'])}
    ${lin('d22mfar', [0, '#c9d4ef'], [1, '#5a6a9c'])}
    ${lin('d22mnear', [0, '#8c9cc8'], [1, '#2f3f6c'])}
    ${lin('d22plat', [0, '#eaf1fb'], [1, '#a9badb'])}
    ${lin('d22wall', [0, '#f0d9a6'], [1, '#c9a468'])}
    ${lin('d22red', [0, '#c4243a'], [1, '#74101f'])}
    ${lin('d22blue', [0, '#2c5a9a'], [1, '#142e58'])}
    ${lin('d22boiler', [0, '#5d8c72'], [0.3, '#2f6a4c'], [1, '#0f2c1e'])}
    ${lin('d22win', [0, '#fff0b8'], [1, '#ffbe5c'])}
    <linearGradient id="d22beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff2b8" stop-opacity=".8" /><stop offset="1" stop-color="#fff2b8" stop-opacity="0" /></linearGradient>
    ${rad('d22warm', [0, '#ffdf90', 0.75], [1, '#ffb347', 0])}
    ${rad('d22moon', [0, '#fffbe8'], [0.4, '#fff3c8', 0.35], [1, '#fff3c8', 0])}
    ${rad('d22sparkle', [0, '#fff7c2', 0.95], [0.6, '#ffd34d', 0.35], [1, '#ffd34d', 0])}
    <radialGradient id="d22vignette" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".5" /></radialGradient>
  </defs>`;
}

function background() {
  const house = (x, y, w, h, c) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" /><path d="M${x - 6} ${y + 2} L${x + w / 2} ${y - h * 0.6} L${x + w + 6} ${y + 2}Z" fill="#eef4ff" />
    ${times(Math.floor(w / 18), i => `<rect class="twinkle" style="--d:${f(r(0, 5))}s" x="${x + 7 + i * 18}" y="${y + 10}" width="8" height="10" fill="#ffd87a" />`)}`;
  const tree = (x, y, s) => `<path d="M${f(x)} ${f(y - 60 * s)} l${f(15 * s)} ${f(26 * s)} h${f(-6 * s)} l${f(14 * s)} ${f(34 * s)} h${f(-46 * s)} l${f(14 * s)} ${f(-34 * s)} h${f(-6 * s)}Z" fill="#1c3a40" /><path d="M${f(x)} ${f(y - 60 * s)} l${f(9 * s)} ${f(16 * s)} q ${f(-9 * s)} ${f(-5 * s)} ${f(-18 * s)} 0Z" fill="#eef4ff" />`;
  return `
  <rect width="1600" height="680" fill="url(#d22sky)" />
  ${times(130, () => `<circle class="twinkle" style="--d:${f(r(0, 4))}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 300))}" r="${f(r(0.6, 2))}" fill="#fff" />`)}
  <circle cx="1290" cy="110" r="95" fill="url(#d22moon)" /><circle cx="1290" cy="110" r="36" fill="#fff7dc" />
  <circle cx="1278" cy="100" r="6" fill="#e8dcb4" /><circle cx="1302" cy="122" r="8" fill="#e8dcb4" /><circle cx="1300" cy="94" r="4" fill="#e8dcb4" />
  <!-- Rentierschlitten vor dem Mond: fliegt pünktlich, im Gegensatz zum Zug -->
  <g class="d22-sleigh"><g fill="#8fa4dc">
    ${times(3, i => `<path d="M${-i * 34} 0 q 8 -8 20 -4 l8 -10 l6 2 l-4 12 l4 10 l-4 -1 l-5 -7 h-14 l-6 9 l-3 -2Z M${22 - i * 34} -14 l-2 -9 m2 9 l7 -8" stroke="#8fa4dc" stroke-width="1.5" />`)}
    <path d="M-124 -14 q 2 16 16 16 h24 l8 -14 h-22 l-4 -8Z M-128 8 h56 q 8 0 8 -6" stroke="#8fa4dc" stroke-width="2" /><circle cx="-98" cy="-18" r="7" />
  </g></g>
  <path d="M0 470 L110 350 L190 400 L330 270 L420 340 L520 250 L640 360 L760 290 L880 380 L1010 260 L1090 320 L1190 215 L1300 320 L1400 260 L1600 400 V680 H0Z" fill="url(#d22mfar)" />
  <path d="M330 270 l-34 60 l30 -14 l14 30 l22 -34 l24 14Z M520 250 l-40 64 l34 -16 l18 36 l20 -40 l28 18Z M1010 260 l-34 58 l28 -12 l16 28 l18 -32 l22 14Z M1190 215 l-46 74 l36 -18 l20 40 l24 -46 l32 24Z" fill="#fff" opacity=".9" />
  <!-- Gipfelkreuz -->
  <path d="M1190 216 v-20 M1183 203 h14" stroke="#33406a" stroke-width="3" />
  <path d="M0 520 Q 200 400 420 470 T 860 440 T 1240 430 T 1600 450 V680 H0Z" fill="url(#d22mnear)" />
  ${times(34, i => tree(r(i * 47, i * 47 + 40), r(500, 540), r(0.7, 1.3)))}
  <!-- Städtchen mit Zwiebelturm -->
  <rect x="1050" y="385" width="26" height="130" fill="#e8dcc0" /><path d="M1046 387 q -6 -20 17 -32 q 23 12 17 32Z" fill="#3e7a6a" /><path d="M1063 356 v-24 M1057 341 h12" stroke="#e0b040" stroke-width="3" />
  <circle cx="1063" cy="410" r="8" fill="#fff" stroke="#333" />
  ${house(1090, 440, 62, 60, '#a07a5a')}${house(1165, 452, 48, 60, '#c8a070')}${house(1290, 440, 66, 60, '#8c6a58')}${house(1370, 455, 54, 60, '#b48a60')}${house(1500, 440, 74, 70, '#a07a5a')}
  <path d="M0 560 Q 500 520 900 545 T 1600 520 V700 H0Z" fill="#c6d3ec" />`;
}

// Abfahrtstafel (Ablenkung)
function tafelSpot() {
  const row = (y, a, b, c, col = '#ffc94a') => `<text x="548" y="${y}" fill="#ffc94a">${a}</text><text x="600" y="${y}" fill="#ffc94a">${b}</text><text x="832" y="${y}" text-anchor="end" fill="${col}">${c}</text>`;
  return `
  <rect x="560" y="370" width="9" height="90" fill="#222a3a" /><rect x="806" y="370" width="9" height="90" fill="#222a3a" />
  <g class="spot decoy" data-spot="tafel">
    <rect x="532" y="246" width="312" height="128" rx="8" fill="#0d1424" stroke="#46536e" stroke-width="5" />
    <path d="M530 246 q 40 -16 90 -8 t 110 -2 t 116 10Z" fill="#f4f8ff" />
    <text x="548" y="274" font-family="Helvetica, Arial, sans-serif" font-size="16" font-weight="bold" fill="#fff">ABFAHRT · IMMENSTADT</text>
    <g font-family="Courier New, monospace" font-size="15" font-weight="bold">
      ${row(300, '06:00', 'Nordpol-Express', '+9 Std', '#ff6a5a')}
      ${row(322, '12:22', 'Lummerland', 'fällt aus', '#ff6a5a')}
      ${row(344, '24:12', 'Bescherung', 'pünktlich', '#8dff7a')}
    </g>
    <text class="twinkle" x="688" y="365" font-family="Courier New, monospace" font-size="12" fill="#fff" text-anchor="middle">Grund: Schneeflocke im Betriebsablauf</text>
  </g>`;
}

const wheel = (x, y, rad, spokes = 8) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="#1a1a20" stroke="#b3283a" stroke-width="5" />${times(spokes, i => `<path d="M${x} ${y} L${f(x + (rad - 4) * Math.cos(i * 2 * Math.PI / spokes))} ${f(y + (rad - 4) * Math.sin(i * 2 * Math.PI / spokes))}" stroke="#b3283a" stroke-width="3" />`)}<circle cx="${x}" cy="${y}" r="5" fill="#d8a83a" />`;

function track() {
  return `
  <path d="M0 640 H1600 V690 H0Z" fill="#8e9cbc" />
  ${times(42, i => `<rect x="${i * 40}" y="655" width="24" height="9" fill="#4a3424" />`)}
  <rect y="650" width="1600" height="6" fill="#5c6478" /><rect y="650" width="1600" height="2" fill="#dfe8f8" />`;
}

function wagons() {
  const passengers = ['#2f6fb8', '#2b8a5a', '#e0a100', '#7b2d8b', '#c8102e'];
  const win = (x, i) => i === 3 ? '' : `
    <rect x="${x}" y="474" width="52" height="60" rx="6" fill="url(#d22win)" stroke="#e0b040" stroke-width="3" />
    <path d="M${x + 14} 534 q 0 -22 12 -22 q 12 0 12 22Z" fill="${passengers[i % 5]}" /><circle cx="${x + 26}" cy="508" r="8" fill="#f2c9a0" /><path d="M${x + 17} 505 l10 -23 l9 23Z" fill="${passengers[(i + 2) % 5]}" />
    <path d="M${x + 2} 476 q 10 14 0 34Z M${x + 50} 476 q -10 14 0 34Z" fill="#b3283a" />`;
  return `
  <!-- Schlafwagen, halb hinter dem Bahnhof -->
  <path d="M300 446 h206 v156 h-206Z" fill="url(#d22blue)" /><path d="M296 448 q 4 -26 30 -26 h160 q 22 0 24 26Z" fill="#3a4456" /><path d="M296 436 q 60 -26 212 -8 l2 10 q -110 -10 -214 6Z" fill="#fff" />
  <rect x="446" y="474" width="44" height="60" rx="6" fill="#24345c" stroke="#e0b040" stroke-width="3" />
  <text class="d22-zzz" x="456" y="510" font-family="Georgia, serif" font-size="20" font-style="italic" fill="#cfe0ff">zZ</text>
  ${wheel(470, 628, 22)}
  <rect x="504" y="588" width="22" height="7" fill="#222" />
  <!-- Speisewagen -->
  <ellipse cx="766" cy="660" rx="270" ry="26" fill="url(#d22warm)" />
  <rect x="522" y="446" width="490" height="156" rx="6" fill="url(#d22red)" stroke="#4a0812" stroke-width="2" />
  <rect x="522" y="462" width="490" height="4" fill="#e0b040" /><rect x="522" y="546" width="490" height="4" fill="#e0b040" />
  <path d="M514 448 q 4 -28 34 -28 h438 q 30 0 34 28Z" fill="#4a4a56" />
  <path d="M512 440 q 30 -30 120 -26 t 180 -2 t 140 4 q 60 0 70 26 q -30 -10 -60 -2 t -90 0 t -120 0 t -130 0 t -110 0Z" fill="#fff" />
  ${times(18, i => `<path d="M${530 + i * 27} 444 v${f(r(8, 20))}" stroke="#dff0ff" stroke-width="3" stroke-linecap="round" />`)}
  ${times(7, i => win(536 + i * 67, i))}
  <text x="767" y="580" font-family="Georgia, serif" font-size="24" font-weight="bold" letter-spacing="7" fill="#f4d078" text-anchor="middle">SPEISEWAGEN</text>
  ${lights(524, 550, 767, 550, 16, 12)}${lights(767, 550, 1010, 550, 16, 12)}
  ${[570, 630, 900, 960].map(x => wheel(x, 628, 22)).join('')}
  <rect x="550" y="600" width="440" height="8" fill="#222" /><rect x="1010" y="588" width="28" height="7" fill="#222" />`;
}

// Zugezogener Vorhang im Speisewagen
function vorhangSpot() {
  return `
  <g class="spot" data-spot="vorhang">
    <rect x="730" y="467" width="66" height="76" fill="transparent" />
    <rect x="737" y="474" width="52" height="60" rx="6" fill="url(#d22win)" stroke="#e0b040" stroke-width="3" />
    <path d="M740 526 h46 v6 h-46Z" fill="#fff" />
    ${giftBox(763, 516, '#2b8a5a', '#ffd34d', 0.7)}
    <g class="mover mover-d22curtain">
      <path d="M738 476 h50 v50 q -6 6 -12 0 t -13 0 t -13 0 t -12 0Z" fill="#c8384a" />
      <path d="M750 478 v48 M763 478 v48 M776 478 v48" stroke="#8a1a2a" stroke-width="2" />
    </g>
    <path d="M756 529 q 7 -9 14 0 q -7 6 -14 0Z" fill="#ffd34d" />
    ${glitter(781, 526, 0.4, 0.7)}
  </g>`;
}

function locomotive() {
  return `
  <!-- Tender -->
  <path d="M1036 500 h136 v104 h-136Z" fill="url(#d22boiler)" stroke="#0c2016" stroke-width="2" />
  <rect x="1044" y="512" width="120" height="78" fill="none" stroke="#e0b040" stroke-width="2" />
  <text x="1112" y="574" font-family="Georgia, serif" font-size="26" font-weight="bold" fill="#f4d078" text-anchor="middle">24·12</text>
  ${[1068, 1140].map(x => wheel(x, 628, 22)).join('')}
  <rect x="1170" y="588" width="16" height="8" fill="#222" />
  <!-- Führerstand -->
  <rect x="1184" y="440" width="92" height="164" fill="url(#d22boiler)" stroke="#0c2016" stroke-width="2" />
  <path d="M1174 442 q 56 -30 112 0Z" fill="#33333c" /><path d="M1172 438 q 30 -32 62 -26 q 40 -4 54 26 q -20 -8 -58 -6 t -58 6Z" fill="#fff" />
  <rect x="1202" y="466" width="56" height="50" rx="8" fill="url(#d22win)" stroke="#e0b040" stroke-width="3" />
  <circle class="glow-pulse" cx="1230" cy="495" r="60" fill="url(#d22warm)" />
  <path d="M1216 516 q 0 -20 14 -20 q 14 0 14 20Z" fill="#33486c" /><circle cx="1230" cy="492" r="9" fill="#f2c9a0" /><path d="M1220 487 h20 l-2 -8 h-16Z" fill="#1a2440" /><rect x="1218" y="486" width="26" height="3" fill="#111" />
  <!-- Kessel -->
  <path d="M1276 484 h196 q 18 4 18 46 q 0 44 -18 50 h-196Z" fill="url(#d22boiler)" stroke="#0c2016" stroke-width="2" />
  ${[1312, 1366, 1420].map(x => `<rect x="${x}" y="484" width="6" height="96" fill="#e0b040" />`).join('')}
  <path d="M1326 486 q 0 -32 22 -32 q 22 0 22 32Z" fill="#e0b040" /><path d="M1332 462 q 16 -16 32 0 q -16 -4 -32 0Z" fill="#fff" />
  <rect x="1296" y="462" width="12" height="24" fill="#e0b040" /><circle cx="1302" cy="460" r="6" fill="#e0b040" />
  <path d="M1426 486 l4 -56 h28 l4 56Z" fill="#202028" /><path d="M1420 432 l4 -16 h40 l4 16Z" fill="#b3283a" />
  <path d="M1276 486 q 24 -10 48 -2 t 50 0 t 48 0 l0 4 h-146Z" fill="#fff" />
  ${lights(1278, 500, 1380, 500, 44, 8)}${lights(1380, 500, 1484, 500, 44, 8)}
  <rect x="1184" y="586" width="310" height="16" fill="#b3283a" />
  ${wheel(1236, 616, 34, 12)}${wheel(1312, 616, 34, 12)}${wheel(1388, 616, 34, 12)}${wheel(1456, 630, 20)}
  <rect x="1232" y="612" width="162" height="8" rx="4" fill="#c8ccd8" /><rect x="1390" y="606" width="60" height="18" rx="4" fill="#3a3a44" />
  <!-- Kranz und Laterne vorne -->
  <circle cx="1470" cy="532" r="17" fill="none" stroke="#2f8a4a" stroke-width="9" /><path d="M1470 552 q -16 -10 -14 6 q 8 2 14 -6 q 6 8 14 6 q 2 -16 -14 -6Z" fill="#e0302a" />
  <path class="glow-pulse" d="M1498 508 L1600 460 V600 L1498 522Z" fill="url(#d22beam)" />
  <rect x="1484" y="502" width="16" height="24" rx="4" fill="#e0b040" /><rect x="1496" y="505" width="6" height="18" rx="3" fill="#fff8d0" />
  <path d="M1490 600 L1530 652 H1476Z" fill="#8a1a2a" />
  <!-- Dampf an den Zylindern -->
  <ellipse class="steam" cx="1420" cy="640" rx="24" ry="12" fill="#fff" opacity=".5" /><ellipse class="steam s2" cx="1450" cy="646" rx="28" ry="12" fill="#fff" opacity=".5" />`;
}

// Schornstein: Lok schnauft (Ablenkung)
function lokSpot() {
  return `
  <g class="d22-smoke">${times(6, i => `<circle class="smoke" style="animation-delay:${f(-i * 0.68)}s" cx="${1444 - (i % 3) * 5}" cy="400" r="${18 + (i % 3) * 6}" fill="#dfe6f6" opacity=".6" />`)}</g>
  <g class="spot decoy" data-spot="lok">
    <rect x="1412" y="410" width="64" height="76" fill="transparent" />
    <path d="M1426 486 l4 -56 h28 l4 56Z" fill="#202028" /><path d="M1420 432 l4 -16 h40 l4 16Z" fill="#b3283a" />
    <circle cx="1437" cy="454" r="5" fill="#fff" /><circle cx="1452" cy="454" r="5" fill="#fff" /><circle cx="1438" cy="455" r="2.4" fill="#111" /><circle cx="1451" cy="455" r="2.4" fill="#111" />
    <path d="M1431 447 l10 3 M1458 447 l-10 3" stroke="#fff" stroke-width="2" /><path d="M1438 471 q 6 -6 13 0" stroke="#fff" stroke-width="2" fill="none" />
  </g>`;
}

// Kohlentender: Geschenk unter der Kohle
function kohleSpot() {
  const lumps = times(24, i => {
    const x = 1052 + (i % 8) * 15 + r(-4, 4), row = Math.floor(i / 8), y = 498 - row * 11 - (row ? 5 - Math.abs((i % 8) - 3.5) * 2 : 0);
    return `<path d="M${f(x - 10)} ${f(y + 6)} l5 -14 l11 -2 l8 9 l-4 10Z" fill="${['#1a1a22', '#2a2a36', '#101018'][i % 3]}" stroke="#454558" stroke-width="1" />`;
  });
  return `
  <g class="spot" data-spot="kohle">
    <rect x="1042" y="450" width="126" height="62" fill="transparent" />
    ${giftBox(1106, 486, '#e07a1e', '#fff', 0.75)}
    <g class="mover mover-d22coal">${lumps}<path d="M1052 480 q 20 -12 36 -6 q -14 2 -22 8Z" fill="#fff" /></g>
    <path d="M1118 488 q 12 -12 16 0 q -8 6 -16 0 q -10 10 -14 -2 q 6 -6 14 2Z" fill="#ff9a3a" />
    ${glitter(1138, 474, 0.9, 0.8)}
  </g>`;
}

// Bahnhofsuhr: der geheime Brief steckt hinter dem Zifferblatt
function uhrSpot() {
  return `
  <rect x="1019" y="340" width="10" height="400" fill="#28344a" /><rect x="1008" y="728" width="32" height="14" rx="4" fill="#28344a" />
  <g class="spot" data-spot="uhr">
    <circle cx="1024" cy="318" r="54" fill="#28344a" />
    <circle cx="1024" cy="318" r="44" fill="#5a3a1e" />
    ${scroll(1024, 322, 0.85)}
    <!-- Papierzipfel lugt heraus -->
    <path d="M1060 346 l20 10 l-10 12 l-20 -12Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="1.5" />
    <g class="mover mover-d22clock">
      <circle cx="1024" cy="318" r="45" fill="#fffdf2" stroke="#e0b040" stroke-width="4" />
      ${times(12, i => { const a = i * Math.PI / 6; return `<path d="M${f(1024 + 34 * Math.sin(a))} ${f(318 - 34 * Math.cos(a))} L${f(1024 + 40 * Math.sin(a))} ${f(318 - 40 * Math.cos(a))}" stroke="#222" stroke-width="${i % 3 ? 2 : 5}" />`; })}
      <path d="M1024 318 L1008 300" stroke="#222" stroke-width="6" stroke-linecap="round" /><path d="M1024 318 L1040 288" stroke="#222" stroke-width="4" stroke-linecap="round" />
      <g class="d22-tick"><circle cx="1024" cy="318" r="32" fill="transparent" /><path d="M1024 318 V292" stroke="#c8102e" stroke-width="2.4" /><circle cx="1024" cy="292" r="4" fill="#c8102e" /></g>
    </g>
    <path d="M974 298 q 14 -46 50 -46 q 36 0 50 46 q -20 -28 -50 -26 q -30 -2 -50 26Z" fill="#fff" />
    ${glitter(1078, 350, 0.2, 0.8)}
  </g>`;
}

function platform() {
  return `
  <path d="M0 672 H1600 V900 H0Z" fill="url(#d22plat)" />
  <rect y="672" width="1600" height="9" fill="#7e8cab" /><rect y="672" width="1600" height="3" fill="#fff" />
  <path d="M0 694 H1600" stroke="#e8c04a" stroke-width="5" stroke-dasharray="46 26" opacity=".6" />
  ${times(12, i => `<ellipse cx="${f(r(0, 1600))}" cy="${f(r(720, 880))}" rx="${f(r(50, 130))}" ry="${f(r(4, 9))}" fill="#fff" opacity=".55" />`)}
  <!-- Fußspuren -->
  ${times(20, i => `<ellipse cx="${330 + i * 34}" cy="${822 + (i % 2) * 11 + Math.sin(i / 3) * 14}" rx="8" ry="4" fill="#8fa2c8" opacity=".6" />`)}
  <!-- Schneewehe vor der Lok -->
  <path d="M1478 690 Q 1510 580 1560 572 Q 1590 566 1600 556 V728 Q 1530 734 1470 712Z" fill="#fff" /><path d="M1500 690 Q 1530 610 1600 596 V726 Q 1540 730 1500 716Z" fill="#cfdcf2" opacity=".7" />`;
}

function station() {
  return `
  <!-- Bahnhofsgebäude -->
  <rect x="50" y="410" width="380" height="294" fill="url(#d22wall)" />
  ${times(6, i => `<rect x="50" y="${650 + i * 9}" width="380" height="9" fill="${i % 2 ? '#8a7a68' : '#9a8a76'}" />`)}
  <path d="M50 410 v294 M430 410 v294 M50 470 h380" stroke="#6a4226" stroke-width="10" />
  <path d="M10 416 L110 290 H370 L470 416Z" fill="#6e3424" />
  <path d="M4 416 L104 284 q 60 -14 136 -6 t 136 4 L476 416 q -30 10 -50 -4 q -34 14 -66 0 q -36 14 -70 0 q -34 14 -70 0 q -34 14 -70 0 q -34 14 -70 0 q -30 14 -76 4Z" fill="#fff" />
  <path d="M104 284 q 60 -14 136 -6 t 136 4 l20 28 q -160 -14 -310 0Z" fill="#dce8fa" />
  <!-- Giebel -->
  <path d="M176 400 V330 L240 270 L304 330 V400Z" fill="url(#d22wall)" /><path d="M162 338 L240 262 L318 338" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round" />
  <rect x="216" y="326" width="48" height="50" rx="4" fill="url(#d22win)" stroke="#6a4226" stroke-width="4" /><path d="M240 326 v50 M216 350 h48" stroke="#6a4226" stroke-width="3" />
  <!-- Kamin -->
  <rect x="346" y="248" width="34" height="50" fill="#8a4a34" /><path d="M340 250 q 23 -18 46 0Z" fill="#fff" />
  ${times(3, i => `<circle class="smoke" style="animation-delay:${f(-i * 1.3)}s" cx="363" cy="236" r="12" fill="#dfe6f6" opacity=".45" />`)}
  ${times(13, i => `<path d="M${40 + i * 34} 420 v${f(r(12, 30))}" stroke="#e4f2ff" stroke-width="4" stroke-linecap="round" />`)}
  <rect x="130" y="432" width="220" height="32" rx="3" fill="#17386e" stroke="#fff" stroke-width="3" /><text x="240" y="456" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="bold" fill="#fff" text-anchor="middle" letter-spacing="2">IMMENSTADT</text>
  ${lights(52, 474, 240, 474, 22, 10)}${lights(240, 474, 428, 474, 22, 10)}
  <!-- Tür mit Kranz -->
  <rect x="236" y="516" width="84" height="188" rx="4" fill="#2f5a44" stroke="#6a4226" stroke-width="6" /><rect x="250" y="530" width="56" height="60" rx="4" fill="url(#d22win)" />
  <circle cx="278" cy="622" r="17" fill="none" stroke="#5ab070" stroke-width="9" /><circle cx="266" cy="612" r="3" fill="#ff5a5a" /><circle cx="292" cy="630" r="3" fill="#ff5a5a" /><circle cx="278" cy="640" r="4" fill="#ffd84d" />
  <circle cx="308" cy="616" r="4" fill="#e0b040" />
  <!-- Fenster rechts -->
  <rect x="350" y="524" width="56" height="70" rx="4" fill="url(#d22win)" stroke="#6a4226" stroke-width="5" /><path d="M378 524 v70 M350 558 h56" stroke="#6a4226" stroke-width="3" />
  <path d="M346 600 h64" stroke="#6a4226" stroke-width="8" /><path d="M344 596 q 34 -12 68 0Z" fill="#fff" />
  <ellipse cx="278" cy="714" rx="120" ry="14" fill="url(#d22warm)" />`;
}

// Fahrkartenschalter mit Rollo
function schalterSpot() {
  return `
  <g class="spot" data-spot="schalter">
    <rect x="84" y="500" width="126" height="144" fill="transparent" />
    <rect x="92" y="526" width="110" height="92" rx="4" fill="#5a3218" stroke="#6a4226" stroke-width="6" />
    <rect x="98" y="532" width="98" height="80" fill="#ffcf70" />
    ${giftBox(147, 590, '#17386e', '#ffd34d', 0.85)}
    <g class="mover mover-d22blind">
      <rect x="98" y="532" width="98" height="74" fill="#d8c08c" />${times(8, i => `<path d="M98 ${540 + i * 9} h98" stroke="#a88a50" stroke-width="2" />`)}
      <g transform="rotate(-5 147 566)"><rect x="112" y="550" width="70" height="34" fill="#fffef4" stroke="#999" /><text x="147" y="565" font-family="Comic Sans MS, cursive" font-size="10" fill="#333" text-anchor="middle">Bin gleich</text><text x="147" y="578" font-family="Comic Sans MS, cursive" font-size="10" fill="#333" text-anchor="middle">zurück! (1987)</text></g>
    </g>
    <rect x="84" y="616" width="126" height="12" fill="#7a4e2c" /><path d="M82 616 q 60 -10 130 0Z" fill="#fff" />
    <path d="M166 616 q 4 -14 14 -10 q 4 10 -14 10 q 18 2 22 14 l-10 -2 l-4 8Z" fill="#ffd34d" stroke="#c89a20" />
    <text x="147" y="518" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#5a3218" text-anchor="middle">Fahrkarten</text>
    ${glitter(192, 606, 0.7, 0.7)}
  </g>`;
}

// Bahnhofskatze (Ablenkung)
function katzeSpot() {
  return `
  <g class="spot decoy" data-spot="katze">
    <rect x="352" y="640" width="76" height="80" fill="transparent" />
    <g class="d22-tail"><path d="M408 708 q 26 -6 14 -34" stroke="#e08a3a" stroke-width="9" fill="none" stroke-linecap="round" /></g>
    <path d="M364 714 q -2 -40 26 -42 q 26 2 24 42Z" fill="#e89a4a" /><path d="M378 714 q 0 -22 12 -22 q 12 0 12 22Z" fill="#fff0dc" />
    <circle cx="388" cy="664" r="18" fill="#e89a4a" /><path d="M372 656 l-1 -20 l14 9Z M404 656 l1 -20 l-14 9Z" fill="#e89a4a" />
    <path d="M372 652 q 16 -20 32 0Z" fill="#17386e" /><rect x="370" y="650" width="36" height="4" rx="2" fill="#0d1f40" /><circle cx="388" cy="645" r="3" fill="#e0b040" />
    <path d="M378 664 q 3 -4 6 0 M392 664 q 3 -4 6 0" stroke="#222" stroke-width="2" fill="none" /><path d="M385 670 h6 l-3 3Z" fill="#d85a6a" /><path d="M368 670 h-12 M368 674 l-11 4 M408 670 h12 M408 674 l11 4" stroke="#fff" stroke-width="1.2" />
  </g>`;
}

function christmasTree() {
  const tier = (y, w, h) => `<path d="M480 ${y} L${480 + w} ${y + h} q ${-w} 14 ${-2 * w} 0Z" fill="#1f6a44" /><path d="M480 ${y} L${480 + w * 0.5} ${y + h * 0.5} q ${-w * 0.5} -8 ${-w} 0Z" fill="#f4f8ff" opacity=".9" />`;
  return `
  <rect x="472" y="726" width="16" height="30" fill="#5a3a1e" /><path d="M460 750 h40 l-5 24 h-30Z" fill="#b3283a" />
  ${tier(640, 52, 90)}${tier(596, 42, 76)}${tier(556, 30, 60)}
  ${times(18, i => { const y = 590 + i * 7.6; return `<circle class="twinkle" style="--d:${f(r(0, 2.5))}s" cx="${f(480 + r(-1, 1) * (y - 556) * 0.24)}" cy="${f(y)}" r="4.5" fill="${BULBS[i % 5]}" />`; })}
  <path class="glow-pulse" d="M480 536 l5 12 l13 1 l-10 8 l4 13 l-12 -7 l-12 7 l4 -13 l-10 -8 l13 -1Z" fill="#ffe27a" />`;
}

// Gepäckwagen mit Koffern
function kofferSpot() {
  return `
  <ellipse cx="650" cy="812" rx="110" ry="10" fill="#6f82ac" opacity=".5" />
  <path d="M548 780 h196 M744 780 l24 -82" stroke="#7a4e2c" stroke-width="9" stroke-linecap="round" /><circle cx="590" cy="796" r="15" fill="#2a2a32" stroke="#c8ccd8" stroke-width="4" /><circle cx="706" cy="796" r="15" fill="#2a2a32" stroke="#c8ccd8" stroke-width="4" />
  <rect x="562" y="734" width="108" height="42" rx="5" fill="#2f6fb8" stroke="#17386e" stroke-width="3" /><path d="M584 734 v42 M648 734 v42" stroke="#e8c070" stroke-width="6" /><circle cx="616" cy="756" r="10" fill="#f4f8ff" /><text x="616" y="761" font-size="12" text-anchor="middle">❄</text>
  <rect x="678" y="722" width="56" height="54" rx="5" fill="#3a8a5a" stroke="#1a4a2e" stroke-width="3" /><path d="M694 722 q 12 -16 24 0" stroke="#1a4a2e" stroke-width="5" fill="none" /><rect x="686" y="742" width="26" height="14" fill="#ffd84d" transform="rotate(-8 699 749)" />
  <g class="spot" data-spot="koffer">
    <rect x="570" y="672" width="98" height="64" fill="transparent" />
    <rect x="574" y="700" width="90" height="34" rx="4" fill="#9a5a30" stroke="#5a3018" stroke-width="3" />
    ${giftBox(619, 706, '#7b2d8b', '#ffd34d', 0.8)}
    <g class="mover mover-d22lid">
      <path d="M574 706 v-14 q 0 -8 8 -8 h74 q 8 0 8 8 v14Z" fill="#b06a3a" stroke="#5a3018" stroke-width="3" />
      <path d="M606 684 q 13 -14 26 0" stroke="#5a3018" stroke-width="5" fill="none" />
    </g>
    <rect x="612" y="702" width="14" height="10" rx="2" fill="#e0b040" /><path d="M590 712 v20 M648 712 v20" stroke="#5a3018" stroke-width="5" />
    <!-- eingeklemmter Schalzipfel -->
    <path d="M650 704 q 14 2 12 24 l-14 0 q 4 -14 -6 -24Z" fill="#c060d8" /><path d="M648 728 v6 M653 728 v6 M658 728 v6" stroke="#c060d8" stroke-width="2.4" />
    ${glitter(582, 690, 0.1, 0.7)}
  </g>`;
}

// Schlafender Schaffner auf der Bank (Ablenkung)
function schaffnerSpot() {
  return `
  <g class="spot decoy" data-spot="schaffner">
    <rect x="800" y="660" width="184" height="136" fill="transparent" />
    <rect x="806" y="700" width="172" height="10" rx="3" fill="#8a5c34" /><rect x="806" y="718" width="172" height="10" rx="3" fill="#8a5c34" />
    <rect x="800" y="748" width="184" height="12" rx="3" fill="#a06c3e" /><path d="M814 696 v96 M970 696 v96" stroke="#28344a" stroke-width="8" />
    <path d="M800 748 q 40 -10 60 0Z M930 748 q 30 -10 54 0Z" fill="#fff" />
    <g class="d22-breathe">
      <path d="M862 752 q -4 -56 32 -56 q 36 0 32 56Z" fill="#17386e" /><circle cx="894" cy="720" r="3" fill="#e0b040" /><circle cx="894" cy="734" r="3" fill="#e0b040" />
      <circle cx="898" cy="684" r="17" fill="#f2c9a0" /><path d="M882 686 q 0 34 18 34 q 16 -2 15 -34 q -16 10 -33 0Z" fill="#f4efe6" />
      <path d="M888 682 q 4 4 8 0 M901 682 q 4 4 8 0" stroke="#222" stroke-width="2" fill="none" /><circle cx="899" cy="689" r="4.5" fill="#e89a80" />
      <path d="M880 672 q 18 -26 38 0Z" fill="#b3122a" /><rect x="878" y="668" width="42" height="7" rx="3" fill="#6a0a18" /><circle cx="899" cy="663" r="4" fill="#e0b040" />
    </g>
    <path d="M868 750 q -6 30 -4 40 h16 l2 -38Z M906 750 q -2 30 2 40 h16 l0 -40Z" fill="#0f2648" /><path d="M856 786 h26 v9 h-26Z M902 786 h26 v9 h-26Z" fill="#1a1210" />
    <!-- Kelle -->
    <path d="M936 748 l16 -26" stroke="#7a4e2c" stroke-width="5" /><circle cx="957" cy="714" r="13" fill="#fff" stroke="#2b8a5a" stroke-width="5" />
    <g class="d22-zzz" font-family="Georgia, serif" font-style="italic" font-weight="bold" fill="#fff" stroke="#17386e" stroke-width=".8"><text x="926" y="684" font-size="18">z</text><text x="942" y="672" font-size="22">Z</text></g>
  </g>`;
}

// Schneemann mit Schaffnermütze
function schneemannSpot() {
  return `
  <ellipse cx="1164" cy="822" rx="62" ry="9" fill="#6f82ac" opacity=".5" />
  <g class="spot" data-spot="schneemann">
    <rect x="1112" y="640" width="104" height="182" fill="transparent" />
    <circle cx="1164" cy="782" r="42" fill="#fff" stroke="#c4d2ea" stroke-width="2" /><circle cx="1164" cy="722" r="30" fill="#fff" stroke="#c4d2ea" stroke-width="2" />
    <path d="M1138 718 l-30 -20 m10 7 l-4 -12 M1190 718 l26 -26 m-9 9 l12 0" stroke="#5a3a1e" stroke-width="5" stroke-linecap="round" fill="none" />
    <circle cx="1164" cy="678" r="23" fill="#fff" stroke="#c4d2ea" stroke-width="2" />
    <circle cx="1156" cy="674" r="3" fill="#222" /><circle cx="1172" cy="674" r="3" fill="#222" /><path d="M1164 679 l24 5 l-24 4Z" fill="#f08a1e" /><path d="M1154 691 q 9 6 18 0" stroke="#222" stroke-width="2" fill="none" />
    <path d="M1142 698 q 22 12 44 0 l2 10 q -24 12 -48 0Z" fill="#2b8a5a" /><path d="M1178 706 l10 32 l-13 2 l-6 -30Z" fill="#2b8a5a" />
    <circle cx="1164" cy="726" r="3.4" fill="#222" /><circle cx="1164" cy="742" r="3.4" fill="#222" /><circle cx="1164" cy="776" r="3.4" fill="#222" />
    ${giftBox(1164, 660, '#c8102e', '#ffd34d', 0.8)}
    <g class="mover mover-d22cap">
      <path d="M1136 640 q 28 -18 56 0 l-4 20 h-48Z" fill="#17386e" /><rect x="1138" y="652" width="52" height="8" fill="#b3122a" /><path d="M1136 660 h56 q -4 8 -28 8 t -28 -8Z" fill="#0d1424" /><circle cx="1164" cy="646" r="6" fill="#e0b040" />
    </g>
    <!-- Schleife unter der Mütze -->
    <path d="M1186 658 q 16 -8 16 4 q -8 6 -16 -4 q 10 14 2 18 q -6 -6 -2 -18Z" fill="#ff5a6a" />
    ${glitter(1204, 650, 0.5, 0.7)}
  </g>`;
}

// Schneehaufen mit Schaufel
function schneeSpot() {
  return `
  ${wichtel(1500, 806, 1.15, '#e0a100', '#7b2d8b', '<g class="d22-shovel"><path d="M10 -36 L-40 -8" stroke="#8a5c34" stroke-width="5" stroke-linecap="round" /><path d="M-36 -18 l-22 8 l8 18 l20 -14Z" fill="#9aa6bc" /><path d="M-52 -14 q 6 -14 16 -4 l-8 14Z" fill="#fff" /></g>')}
  <g class="spot" data-spot="schnee">
    <rect x="1306" y="722" width="126" height="96" fill="transparent" />
    <ellipse cx="1369" cy="814" rx="76" ry="9" fill="#6f82ac" opacity=".5" />
    ${giftBox(1369, 782, '#17788a', '#ffd34d', 0.9)}
    <g class="mover mover-d22pile">
      <path d="M1298 814 Q 1318 766 1346 758 Q 1370 730 1396 758 Q 1426 772 1440 814Z" fill="#fff" stroke="#c4d2ea" stroke-width="2" /><path d="M1346 814 Q 1380 780 1396 762 Q 1426 774 1440 814Z" fill="#d3dff3" />
      <path d="M1390 764 L1412 690" stroke="#8a5c34" stroke-width="6" stroke-linecap="round" /><path d="M1404 688 l18 5" stroke="#8a5c34" stroke-width="7" stroke-linecap="round" />
    </g>
    <!-- Paketkante lugt heraus -->
    <path d="M1322 796 l20 -8 l10 18 l-22 8Z" fill="#17788a" stroke="#0a4450" stroke-width="1.5" /><path d="M1332 792 l10 18" stroke="#ffd34d" stroke-width="5" />
    ${glitter(1326, 782, 1, 0.8)}
  </g>`;
}

function foreground() {
  const lamp = (x, y) => `<circle class="glow-pulse" cx="${x}" cy="${y}" r="90" fill="url(#d22warm)" /><path d="M${x} ${y + 20} V850" stroke="#1c2638" stroke-width="9" /><path d="M${x - 16} ${y - 20} h32 l-6 42 h-20Z" fill="#ffe7a0" stroke="#1c2638" stroke-width="4" /><path d="M${x - 22} ${y - 20} L${x} ${y - 42} L${x + 22} ${y - 20}Z" fill="#fff" /><path d="M${x - 14} 850 h28 v10 h-28Z" fill="#1c2638" />`;
  return `
  <g pointer-events="none">
    ${lamp(26, 520)}${lamp(1262, 706).replace('r="90"', 'r="54"')}
    <path d="M0 900 V856 Q 160 826 360 860 T 760 862 T 1160 856 T 1600 846 V900Z" fill="#fff" />
    ${times(16, () => glitter(r(20, 1580), r(864, 890), r(0, 3), r(0.4, 0.8), '#b8d4ff'))}
    ${times(90, () => `<circle class="d21-snow" style="--d:${f(r(0, 14))}s;--t:${f(r(8, 16))}s;--x:${f(r(-60, 40))}px" cx="${f(r(0, 1640))}" cy="${f(r(-30, 0))}" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.5, 0.95))}" />`)}
  </g>`;
}

function buildSvg() {
  seed = 2222;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Verschneiter Bahnhof Immenstadt bei Nacht mit dem eingeschneiten Nordpol-Express">
  ${defs()}
  ${background()}
  ${tafelSpot()}
  ${track()}
  ${wagons()}
  ${vorhangSpot()}
  ${locomotive()}
  ${lokSpot()}
  ${kohleSpot()}
  ${platform()}
  ${uhrSpot()}
  ${station()}
  ${schalterSpot()}
  ${katzeSpot()}
  ${christmasTree()}
  ${kofferSpot()}
  ${schaffnerSpot()}
  ${schneemannSpot()}
  ${schneeSpot()}
  ${foreground()}
  <rect width="1600" height="900" fill="url(#d22vignette)" pointer-events="none" />
</svg>`;
}

export const DAY22 = {
  day: 22,
  title: 'Der verspätete Nordpol-Express',
  intro: 'Achtung an Gleis 1: Türchen 22 hat heute leider ein paar Stunden Verspätung. Grund dafür ist eine Schneeflocke im ' +
    'Betriebsablauf! Der Nordpol-Express steckt am Bahnhof von Immenstadt in einer Schneewehe fest. Die Lok schnauft ' +
    'beleidigt, im Speisewagen wird trotzdem geschlemmt, der Schaffner ist auf der Bank eingenickt, und die Bahnhofsuhr ' +
    'macht sowieso, was sie will. Beim Rangieren sind sechs Geschenke und ein geheimer Brief aus der Post gepurzelt. ' +
    'Bitte zurückbleiben – und gut hinschauen!',
  buildSvg,
  spots: [
    { id: 'koffer', kind: 'gift', giftId: 'nachtzugroman' },
    { id: 'schalter', kind: 'gift', giftId: 'stempelkarussell' },
    { id: 'vorhang', kind: 'gift', giftId: 'speisewagengulasch' },
    { id: 'kohle', kind: 'gift', giftId: 'modellbahn' },
    { id: 'schneemann', kind: 'gift', giftId: 'zugfilme' },
    { id: 'schnee', kind: 'gift', giftId: 'christrosen' },
    { id: 'uhr', kind: 'message' },
    { id: 'tafel', kind: 'decoy', text: 'Die Tafel rattert und rattert … „Nordpol-Express: heute ca. 9 Stunden später. Wir bitten um Verständnis und um Plätzchen.“ 🚉🍪' },
    { id: 'schaffner', kind: 'decoy', text: 'Der Schaffner murmelt im Schlaf: „Die Fahrkarten, bitte … chrrr … und einmal Lebkuchen mit Sitzplatzreservierung …“ 😴🎫' },
    { id: 'lok', kind: 'decoy', text: 'Die Lok macht beleidigt „Pfffffft!“ und pustet dir eine Rußwolke ins Gesicht. Jetzt siehst du aus wie ein Schornsteinfeger. Das bringt immerhin Glück! 🚂💨' },
    { id: 'katze', kind: 'decoy', text: 'Die Bahnhofskatze ist hier die eigentliche Chefin. Sie prüft deine Fahrkarte, gähnt und erklärt sie für ungültig. Miau. 🐈🧢' },
  ],
};
