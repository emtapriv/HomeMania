// Tag 4 · Die kunterbunte Pferdefarm im Bodensee
// Eine ganze Pferdefarm schwimmt auf einem riesigen Floß mitten im Bodensee. Aus den Wolken regnet es Einhörner.
// Jeder Spot ist eine <g class="spot" data-spot="…">. Beim Antippen bekommt er die Klasse "open".

let seed = 44;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const RAINBOW = ['#ff5a6e', '#ff9f43', '#ffd93d', '#6bdc7b', '#4cc9f0', '#7b6cff', '#d26bff'];

const giftBox = (x, y, c = '#d4202a', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d04sparkle)" />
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
      <circle r="38" fill="url(#d04sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glint = (x, y, s = 1) =>
  `<path class="twinkle" style="--d:${r(0, 2).toFixed(2)}s" transform="translate(${x} ${y}) scale(${s})" d="M0 -8 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" fill="#fff" />`;

// Pferd / Einhorn / Drachenpony, Blick nach rechts, Mittelpunkt = Bauch
function equine({ body = '#fff', mane = RAINBOW, horn = false, wings = false, spikes = false, hoof = '#5a4636', tailSwish = true } = {}) {
  const maneStrokes = mane.map((c, i) =>
    `<path d="M${33 - i * 1.5} ${-46 + i * 2} C ${20 - i * 2} ${-38 + i * 2}, ${22 - i * 2} ${-20 + i}, ${12 - i} ${-10 + i}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" />`).join('');
  const tail = mane.map((c, i) =>
    `<path d="M-30 ${-6 + i} C ${-46 - i} ${-2 + i}, ${-50 - i * 2} ${16 + i * 2}, ${-42 - i} ${30 + i}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" />`).join('');
  return `
    ${wings ? `<path d="M-6 -12 C -20 -46, 8 -52, 14 -30 C 6 -36, 0 -26, -6 -12Z" fill="#c8f7d8" stroke="#6bbf8a" stroke-width="1.5" />` : ''}
    <g fill="${body}" stroke="#0002">
      <rect x="-24" y="8" width="7" height="30" rx="3" /><rect x="-12" y="8" width="7" height="30" rx="3" />
      <rect x="12" y="8" width="7" height="30" rx="3" /><rect x="22" y="8" width="7" height="30" rx="3" />
    </g>
    <g fill="${hoof}"><rect x="-24" y="34" width="7" height="5" /><rect x="-12" y="34" width="7" height="5" /><rect x="12" y="34" width="7" height="5" /><rect x="22" y="34" width="7" height="5" /></g>
    <g ${tailSwish ? 'class="d04-tail"' : ''}>${tail}</g>
    <ellipse cx="0" cy="0" rx="33" ry="18" fill="${body}" stroke="#0002" />
    <path d="M16 -8 C 22 -24, 26 -36, 30 -44 L44 -34 C 38 -22, 34 -10, 32 2Z" fill="${body}" stroke="#0002" />
    <path d="M28 -42 C 34 -52, 50 -48, 60 -30 C 63 -23, 55 -20, 48 -24 L36 -24Z" fill="${body}" stroke="#0002" />
    <path d="M31 -44 L33 -56 L39 -45Z" fill="${body}" stroke="#0002" />
    ${horn ? '<path d="M37 -46 L48 -74 L43 -44Z" fill="#ffd34d" stroke="#d49a1a" stroke-width="1" /><path d="M39 -52 L45 -50 M40 -58 L46 -57 M42 -64 L47 -63" stroke="#d49a1a" stroke-width="1" />' : ''}
    ${spikes ? '<path d="M30 -46 l-5 -9 l9 4 l-2 -10 l8 6 l1 -9 l5 9" fill="#b26bff" />' : ''}
    ${maneStrokes}
    <circle cx="45" cy="-36" r="2.4" fill="#2b1d3a" /><circle cx="45.8" cy="-36.8" r=".8" fill="#fff" />
    <circle cx="57" cy="-27" r="1.3" fill="#0005" />
    <ellipse cx="48" cy="-29" rx="4" ry="2.4" fill="#ff8fb1" opacity=".5" />`;
}

function sky() {
  let s = '<rect width="1600" height="900" fill="url(#d04sky)" />';
  for (let i = 0; i < 60; i++) {
    s += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 220))}" r="${f(r(0.6, 1.8))}" fill="#fff" opacity="${f(r(0.5, 1))}" />`;
  }
  // Regenbogen
  s += '<g class="d04-shimmer" opacity=".38">';
  RAINBOW.forEach((c, i) => {
    const R = 560 - i * 14;
    s += `<path d="M${800 - R} 470 A${R} ${R} 0 0 1 ${800 + R} 470" fill="none" stroke="${c}" stroke-width="14" />`;
  });
  s += '</g>';
  // Abendsonne
  s += `<circle cx="1180" cy="420" r="90" fill="#ffd59e" opacity=".25" /><circle cx="1180" cy="425" r="46" fill="#ffe7b8" />`;
  // Wolken
  const cloud = (x, y, sc, c = '#ffe3f1') => `
    <g transform="translate(${x} ${y}) scale(${sc})">
      <ellipse cx="0" cy="10" rx="110" ry="30" fill="${c}" />
      <circle cx="-50" cy="0" r="36" fill="${c}" /><circle cx="0" cy="-20" r="50" fill="${c}" /><circle cx="56" cy="-4" r="38" fill="${c}" />
      <ellipse cx="0" cy="24" rx="100" ry="14" fill="#c9a3e6" opacity=".45" />
    </g>`;
  s += `<g class="d04-drift">${cloud(250, 120, 0.8, '#ffd6ec')}${cloud(1380, 150, 0.7, '#ffe9d1')}</g>`;
  s += cloud(800, 95, 1.3);
  return s;
}

function horizon() {
  let s = `
  <!-- Alpen mit Säntis -->
  <path d="M760 445 L880 360 L940 395 L1040 300 L1110 350 L1200 270 L1290 340 L1380 290 L1480 360 L1600 320 L1600 445Z" fill="#8f7fc4" />
  <path d="M1040 300 L1010 330 L1030 326 L1050 340 L1072 324 Z M1200 270 L1168 304 L1192 300 L1210 318 L1234 300Z M1380 290 L1350 318 L1374 314 L1392 328 L1412 312Z M880 360 L862 376 L882 372 L898 380Z" fill="#fff" opacity=".9" />
  <path d="M0 440 C 120 410, 260 420, 380 405 S 640 420, 800 430 L800 445 L0 445Z" fill="#6a5aa0" />
  <!-- Lindauer Hafen in der Ferne -->
  <g transform="translate(150 382)">
    <rect x="-7" y="0" width="14" height="58" fill="#e9dcc8" />
    <rect x="-10" y="-8" width="20" height="10" fill="#c96a5a" />
    <path d="M-8 -8 L0 -22 L8 -8Z" fill="#3e6b5a" />
    <circle class="glow-pulse" cx="0" cy="-2" r="4" fill="#fff3a6" />
    <path class="d04-beam" d="M0 -2 L-120 -24 L-120 20Z" fill="#fff3a6" opacity=".25" />
  </g>
  <g transform="translate(232 410)" fill="#e9dcc8">
    <rect x="-8" y="0" width="16" height="30" />
    <path d="M-7 0 C -8 -12, 2 -16, 6 -10 C 10 -12, 10 -4, 7 0Z" />
  </g>`;
  return s;
}

function lake() {
  let s = '<rect y="440" width="1600" height="460" fill="url(#d04lake)" />';
  // Spiegelungen
  s += '<g opacity=".28">';
  RAINBOW.forEach((c, i) => { s += `<rect x="${260 + i * 10}" y="${452 + i * 7}" width="${1080 - i * 20}" height="3" fill="${c}" />`; });
  s += '<rect x="1140" y="455" width="80" height="4" fill="#fff4c2" /><rect x="1150" y="470" width="60" height="3" fill="#fff4c2" /><rect x="1160" y="484" width="40" height="3" fill="#fff4c2" /></g>';
  // Wellen
  s += '<g pointer-events="none">';
  for (let i = 0; i < 46; i++) {
    const x = r(-40, 1600), y = r(460, 890), w = r(20, 70) * (0.4 + (y - 440) / 460);
    s += `<g class="d04-wave" style="animation-delay:-${r(0, 5).toFixed(2)}s"><path d="M${f(x)} ${f(y)} q ${f(w / 4)} -5 ${f(w / 2)} 0 t ${f(w / 2)} 0" fill="none" stroke="#e6fbff" stroke-width="2" opacity="${f(r(0.25, 0.6))}" /></g>`;
  }
  return s + '</g>';
}

function swans() {
  const swan = (x, y, sc, flip = 1) => `
    <g transform="translate(${x} ${y}) scale(${sc * flip} ${sc})"><g class="d04-bob">
      <ellipse cx="0" cy="0" rx="26" ry="11" fill="#fff" />
      <path d="M14 -2 C 22 -10, 14 -30, 22 -34 C 28 -36, 32 -30, 28 -28 C 24 -28, 22 -20, 24 -4Z" fill="#fff" />
      <path d="M28 -32 l9 3 l-9 2Z" fill="#ff9f43" /><circle cx="25" cy="-32" r="1.4" fill="#222" />
      <path d="M-24 -2 C -10 -16, 6 -12, 10 -4" fill="none" stroke="#dfe7f2" stroke-width="3" />
    </g></g>`;
  const duck = (x, y) => `
    <g transform="translate(${x} ${y})"><g class="d04-bob" style="animation-delay:-1s">
      <ellipse rx="13" ry="7" fill="#ffd93d" /><circle cx="10" cy="-9" r="7" fill="#ffd93d" />
      <path d="M16 -9 l7 2 l-7 2Z" fill="#ff7a2e" /><circle cx="12" cy="-11" r="1.2" fill="#222" />
    </g></g>`;
  return `<g pointer-events="none">${swan(960, 800, 1)}${swan(1020, 830, 0.7)}${duck(1080, 860)}${duck(1110, 866)}${duck(1135, 872)}
    <g transform="translate(700 840)"><g class="d04-fish">
      <path d="M0 0 C 10 -10, 30 -10, 36 0 C 30 10, 10 10, 0 0Z M0 0 L-10 -8 L-10 8Z" fill="#ff8fb1" /><circle cx="28" cy="-2" r="1.6" fill="#222" />
    </g></g></g>`;
}

function raft() {
  let s = `
  <!-- Schwimmkörper -->
  <g fill="#6bdc7b" stroke="#2f8f4a" stroke-width="2">
    ${[220, 420, 620, 820, 1020, 1220, 1380].map((x, i) => `<rect x="${x - 40}" y="712" width="${i % 2 ? 90 : 80}" height="34" rx="17" fill="${RAINBOW[i]}" stroke="#0003" />`).join('')}
  </g>
  <!-- Deck -->
  <path d="M210 590 L1390 590 L1440 690 L160 690Z" fill="url(#d04deck)" />`;
  for (let i = 1; i < 9; i++) {
    const y = 590 + i * 11;
    const k = (y - 590) / 100;
    s += `<line x1="${f(210 - 50 * k)}" y1="${y}" x2="${f(1390 + 50 * k)}" y2="${y}" stroke="#7a4a26" stroke-width="1.5" opacity=".5" />`;
  }
  s += `<rect x="160" y="690" width="1280" height="26" fill="#7a4a26" />
  <rect x="160" y="690" width="1280" height="5" fill="#f4f8ff" opacity=".8" />
  <path d="M210 590 L1390 590" stroke="#f4f8ff" stroke-width="5" opacity=".8" />
  <g pointer-events="none">${[250, 600, 950, 1300].map(x => `<path d="M${x - 70} 744 q 20 -6 40 0 t 40 0 t 40 0" fill="none" stroke="#e6fbff" stroke-width="2" opacity=".6" />`).join('')}</g>`;
  return s;
}

function silo() {
  let stripes = '';
  RAINBOW.forEach((c, i) => { stripes += `<rect x="290" y="${400 + i * 28}" width="74" height="28" fill="${c}" opacity=".85" />`; });
  return `
  <g>
    ${stripes}
    <rect x="290" y="596" width="74" height="10" fill="#7b6cff" />
    <rect x="290" y="400" width="12" height="206" fill="#0002" />
    <path d="M286 402 C 290 350, 364 350, 368 402Z" fill="#4cc9f0" />
    <path d="M296 380 C 310 360, 340 358, 356 372" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" />
    <circle cx="327" cy="350" r="5" fill="#ffd34d" />
  </g>`;
}

function barn() {
  const lights = [];
  const edges = [[384, 412, 562, 290], [562, 290, 740, 412]];
  let n = 0;
  for (const [x0, y0, x1, y1] of edges) {
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      lights.push(`<circle class="twinkle" style="--d:${(n * 0.23).toFixed(2)}s" cx="${f(x0 + (x1 - x0) * t)}" cy="${f(y0 + (y1 - y0) * t + 8)}" r="5" fill="${RAINBOW[n % 7]}" />`);
      n++;
    }
  }
  return `
  <g id="d04stall">
    <rect x="410" y="400" width="304" height="200" fill="#e9487f" />
    <rect x="410" y="400" width="18" height="200" fill="#0002" />
    <path d="M410 404 L562 300 L714 404Z" fill="#f06b98" />
    <!-- Dach -->
    <path d="M384 414 L562 286 L740 414 L726 420 L562 304 L398 420Z" fill="#2bb3b1" />
    <path d="M384 414 L562 286 L740 414" fill="none" stroke="#f4f8ff" stroke-width="10" stroke-linejoin="round" opacity=".9" />
    <path d="M520 316 C 540 300, 586 300, 604 316" fill="none" stroke="#f4f8ff" stroke-width="10" stroke-linecap="round" />
    ${lights.join('')}
    <!-- Wetterfahne mit Einhorn -->
    <line x1="562" y1="286" x2="562" y2="238" stroke="#5a4636" stroke-width="3" />
    <g class="d04-vane"><g transform="translate(560 236) scale(.32)" >${equine({ body: '#ffd34d', mane: ['#e0a92c'], horn: true, hoof: '#e0a92c', tailSwish: false })}</g></g>
    <!-- Tor -->
    <rect x="500" y="470" width="124" height="130" fill="#ffcf6a" />
    <rect x="500" y="470" width="124" height="130" fill="url(#d04doorGlow)" />
    <g transform="translate(548 560) scale(.55)" opacity=".85">${equine({ body: '#c58a52', mane: ['#6b3e1f', '#6b3e1f'], tailSwish: false })}</g>
    <g fill="#fff3f7" stroke="#b8335f" stroke-width="3">
      <rect x="484" y="470" width="40" height="130" /><rect x="600" y="470" width="40" height="130" />
    </g>
    <path d="M484 470 L524 600 M524 470 L484 600 M600 470 L640 600 M640 470 L600 600" stroke="#b8335f" stroke-width="3" />
    <rect x="490" y="458" width="144" height="12" fill="#fff3f7" />
    <!-- Stallfenster -->
    <rect x="436" y="460" width="38" height="34" fill="#ffd27a" class="glow-pulse" stroke="#fff3f7" stroke-width="4" />
    <rect x="650" y="460" width="38" height="34" fill="#ffd27a" class="glow-pulse" stroke="#fff3f7" stroke-width="4" style="animation-delay:1.2s" />
    <!-- Schild -->
    <rect x="510" y="420" width="104" height="28" rx="6" fill="#fff3f7" stroke="#7b6cff" stroke-width="3" />
    <text x="562" y="440" text-anchor="middle" font-size="15" font-family="Georgia, serif" font-weight="bold" fill="#7b6cff">Ponyhof</text>
    <!-- Kranz -->
    <circle cx="562" cy="514" r="18" fill="none" stroke="#2f8f4a" stroke-width="8" />
    <circle cx="552" cy="502" r="3" fill="#ff5a6e" /><circle cx="574" cy="508" r="3" fill="#ff5a6e" /><circle cx="560" cy="530" r="3" fill="#ff5a6e" />
  </g>`;
}

// Geschenk 1: Taubenschlag im Giebel
function gableSpot() {
  return `
  <g class="spot" data-spot="giebel">
    <rect x="530" y="330" width="64" height="64" fill="#000" opacity="0" />
    <circle cx="562" cy="362" r="24" fill="#3a2048" />
    ${giftBox(562, 366, '#4cc9f0', '#ff5a6e', 0.85)}
    <path d="M576 352 c 6 -8 12 -4 8 2" fill="none" stroke="#ffd34d" stroke-width="3" />
    <g class="mover mover-d04hatch">
      <circle cx="562" cy="362" r="24" fill="#ffd93d" stroke="#e0a92c" stroke-width="3" />
      <path d="M562 340 L562 384 M540 362 L584 362" stroke="#e0a92c" stroke-width="2" />
      <circle cx="580" cy="364" r="3" fill="#8a6414" />
    </g>
    <path d="M536 388 L588 388" stroke="#fff3f7" stroke-width="5" stroke-linecap="round" />
    <g transform="translate(590 384)"><ellipse rx="9" ry="6" fill="#e8e3f0" /><circle cx="7" cy="-5" r="4" fill="#e8e3f0" /><path d="M10 -5 l4 1 l-4 1Z" fill="#ff9f43" /></g>
  </g>`;
}

// Geschenk 2: Heuballen
function haySpot() {
  const bale = (x, y, w = 70, h = 44) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#f2c84b" stroke="#c99a22" stroke-width="2" />
    <path d="M${x + 6} ${y + 12} l${w - 12} 0 M${x + 6} ${y + 24} l${w - 12} 0 M${x + 6} ${y + 34} l${w - 12} 0" stroke="#d8a93a" stroke-width="2" />
    <rect x="${x + w * 0.3}" y="${y}" width="5" height="${h}" fill="#ff5a6e" /><rect x="${x + w * 0.65}" y="${y}" width="5" height="${h}" fill="#ff5a6e" />
    <path d="M${x} ${y + 6} C ${x + 20} ${y - 6}, ${x + w - 20} ${y - 6}, ${x + w} ${y + 6}" fill="none" stroke="#fff" stroke-width="5" opacity=".8" />`;
  return `
  <g>${bale(748, 512)}${bale(800, 470, 66, 42)}</g>
  <g class="spot" data-spot="heu">
    <rect x="800" y="550" width="80" height="54" fill="#000" opacity="0" />
    ${giftBox(840, 578, '#7b6cff', '#ffd93d', 0.9)}
    <path d="M872 556 c 10 -10 18 -2 10 4" fill="none" stroke="#ffd93d" stroke-width="4" />
    <g class="mover mover-d04hay">${bale(808, 556, 72, 46)}</g>
    <g pointer-events="none"><path d="M760 604 l6 -8 M790 606 l4 -10 M880 604 l-3 -9" stroke="#e8c04a" stroke-width="2" /></g>
  </g>`;
}

// Geschenk 3: Regenbogen-Teppich vor dem Stall (Wunsch: „unter dem Teppich“)
function rugSpot() {
  let stripes = '';
  RAINBOW.forEach((c, i) => {
    const y0 = 626 + i * 6;
    stripes += `<path d="M${f(476 - i * 2)} ${y0} L${f(660 + i * 2)} ${y0} L${f(660 + (i + 1) * 2)} ${y0 + 6} L${f(476 - (i + 1) * 2)} ${y0 + 6}Z" fill="${c}" />`;
  });
  let fringe = '';
  for (let i = 0; i < 18; i++) fringe += `<line x1="${462 + i * 12}" y1="668" x2="${460 + i * 12}" y2="676" stroke="#fff3f7" stroke-width="2" />`;
  return `
  <g class="spot" data-spot="teppich">
    <rect x="456" y="610" width="222" height="70" fill="#000" opacity="0" />
    ${giftBox(568, 648, '#ff5a6e', '#6bdc7b', 0.9)}
    <g class="mover mover-d04rug">
      ${stripes}
      ${fringe}
      <path d="M548 640 C 556 628, 584 628, 592 640" fill="#fff" opacity=".35" />
      <path d="M476 626 L660 626 L674 668 L462 668Z" fill="none" stroke="#fff3f7" stroke-width="3" />
    </g>
    ${glint(598, 634, 0.9)}
  </g>`;
}

// Geschenk 4: Satteltasche am Zaun
function saddleSpot() {
  return `
  <g class="spot" data-spot="sattel">
    <rect x="880" y="566" width="86" height="96" fill="#000" opacity="0" />
    <path d="M884 590 C 896 566, 948 566, 962 590 L956 600 L890 600Z" fill="#8b4a22" stroke="#5a2e12" stroke-width="2" />
    <path d="M896 582 C 910 574, 936 574, 950 582" fill="none" stroke="#c97a3a" stroke-width="3" />
    <path d="M900 600 L900 640 M946 600 L946 640" stroke="#5a2e12" stroke-width="3" />
    <rect x="904" y="612" width="40" height="40" rx="6" fill="#a8602e" stroke="#5a2e12" stroke-width="2" />
    ${giftBox(924, 628, '#ff9f43', '#d4202a', 0.8)}
    <g class="mover mover-d04flap">
      <path d="M902 610 L946 610 L946 632 C 946 640, 902 640, 902 632Z" fill="#c97a3a" stroke="#5a2e12" stroke-width="2" />
      <rect x="920" y="628" width="8" height="8" rx="2" fill="#ffd34d" />
    </g>
    <path d="M938 652 l4 6 l3 -5" fill="none" stroke="#d4202a" stroke-width="3" />
  </g>`;
}

function fence() {
  let s = '<g>';
  for (let i = 0; i <= 8; i++) {
    const x = 880 + i * 58;
    s += `<rect x="${x}" y="588" width="10" height="66" rx="3" fill="${RAINBOW[i % 7]}" stroke="#0003" />
          <path d="M${x - 1} 590 l6 -8 l6 8" fill="#f4f8ff" />`;
  }
  s += '<rect x="876" y="600" width="478" height="8" rx="3" fill="#fff3f7" /><rect x="876" y="626" width="478" height="8" rx="3" fill="#fff3f7" />';
  return s + '</g>';
}

// Ablenkung: Pony
function ponySpot() {
  return `
  <g class="spot decoy" data-spot="pony">
    <rect x="1010" y="510" width="120" height="96" fill="#000" opacity="0" />
    <g transform="translate(1060 566) scale(1.05)">${equine({ body: '#b8794a', mane: ['#ff5a6e', '#ffd93d', '#4cc9f0'] })}</g>
    <g pointer-events="none" transform="translate(1118 520)"><path d="M0 0 C -10 -4, -10 -16, 0 -14 C 4 -22, 16 -20, 14 -12 C 22 -12, 22 0, 12 0Z" fill="#fff" opacity=".8" class="steam" /></g>
  </g>`;
}

// Ablenkung: Drachenpony (Wunsch nach einem Flammenwerfer – hier kommen nur Glitzerwolken heraus)
function dragonSpot() {
  let puffs = '';
  for (let i = 0; i < 5; i++) {
    puffs += `<circle class="d04-puff" style="animation-delay:${(i * 0.5).toFixed(1)}s" cx="1292" cy="${532 + (i % 2) * 4}" r="${5 + (i % 3) * 2}" fill="${RAINBOW[(i * 2) % 7]}" />`;
  }
  return `
  <g class="spot decoy" data-spot="drache">
    <rect x="1180" y="500" width="130" height="104" fill="#000" opacity="0" />
    <g transform="translate(1236 562) scale(.9)">${equine({ body: '#7fd8a6', mane: ['#b26bff', '#7b6cff'], wings: true, spikes: true, hoof: '#3c7a57' })}</g>
    <g pointer-events="none">${puffs}</g>
  </g>`;
}

// Geschenk 5: Futtertrog
function troughSpot() {
  return `
  <g class="spot" data-spot="trog">
    <rect x="1130" y="620" width="120" height="66" fill="#000" opacity="0" />
    <path d="M1138 646 L1242 646 L1232 680 L1148 680Z" fill="#7a4a26" stroke="#4a2a12" stroke-width="2" />
    ${giftBox(1190, 652, '#6bdc7b', '#ff5a6e', 0.85)}
    <g class="mover mover-d04carrots">
      <path d="M1150 646 C 1170 628, 1210 628, 1230 646Z" fill="#c9e36b" />
      <g fill="#ff8a2a"><path d="M1160 640 l26 -18 l3 5Z" /><path d="M1196 644 l22 -22 l4 4Z" /><path d="M1176 646 l6 -28 l5 1Z" /></g>
      <g fill="#2f8f4a"><path d="M1186 622 l6 -8 l2 6Z" /><path d="M1218 622 l8 -6 l-2 7Z" /><path d="M1182 618 l-2 -9 l5 4Z" /></g>
      <circle cx="1212" cy="640" r="7" fill="#ff5a6e" /><circle cx="1166" cy="642" r="6" fill="#6bdc7b" />
    </g>
    <path d="M1222 634 c 8 -6 14 0 6 4" fill="none" stroke="#ff5a6e" stroke-width="3" />
    <rect x="1138" y="646" width="104" height="6" fill="#4a2a12" opacity=".6" />
  </g>`;
}

// Geschenk 6: Rettungsring am Floß
function ringSpot() {
  return `
  <g class="spot" data-spot="ring">
    <rect x="1270" y="660" width="80" height="80" fill="#000" opacity="0" />
    ${giftBox(1310, 698, '#4cc9f0', '#ffd93d', 0.8)}
    <g class="mover mover-d04ring">
      <circle cx="1310" cy="700" r="30" fill="none" stroke="#fff" stroke-width="14" />
      <circle cx="1310" cy="700" r="30" fill="none" stroke="#ff5a6e" stroke-width="14" stroke-dasharray="23.6 23.6" />
      <circle cx="1310" cy="700" r="16" fill="#7a4a26" />
      <path d="M1310 662 L1310 670" stroke="#5a2e12" stroke-width="3" />
    </g>
    <path d="M1296 702 l-6 6 M1324 702 l6 6" stroke="#ffd93d" stroke-width="3" opacity=".9" />
  </g>`;
}

// Ablenkung: frisch gelandetes Einhorn mit Regenschirm
function unicornSpot() {
  let canopy = '';
  RAINBOW.forEach((c, i) => {
    const a0 = Math.PI + (i * Math.PI) / 7, a1 = Math.PI + ((i + 1) * Math.PI) / 7;
    canopy += `<path d="M0 0 L${f(Math.cos(a0) * 46)} ${f(Math.sin(a0) * 30)} A46 30 0 0 1 ${f(Math.cos(a1) * 46)} ${f(Math.sin(a1) * 30)}Z" fill="${c}" />`;
  });
  return `
  <g class="spot decoy" data-spot="einhorn">
    <rect x="176" y="470" width="110" height="130" fill="#000" opacity="0" />
    <g transform="translate(230 482)"><g class="d04-umbrella">${canopy}<line x1="0" y1="0" x2="0" y2="62" stroke="#5a4636" stroke-width="3" /></g></g>
    <g transform="translate(218 556) scale(.8)">${equine({ horn: true })}</g>
  </g>`;
}

// Brief: Flaschenpost im Wasser
function bottleSpot() {
  return `
  <g class="spot" data-spot="flasche">
    <rect x="190" y="768" width="96" height="70" fill="#000" opacity="0" />
    <ellipse cx="238" cy="818" rx="46" ry="8" fill="#e6fbff" opacity=".35" />
    ${scroll(238, 800)}
    <g class="d04-bob" style="animation-duration:2.4s"><g class="mover mover-d04bottle">
      <path d="M206 806 C 206 794, 250 792, 262 798 L282 796 L284 810 L262 810 C 250 818, 206 818, 206 806Z" fill="#8fe3c8" opacity=".85" stroke="#3a9d84" stroke-width="2" />
      <rect x="282" y="794" width="8" height="18" rx="2" fill="#a8602e" />
      <rect x="218" y="800" width="30" height="10" rx="3" fill="#f3e3bf" />
      <path d="M214 800 C 226 796, 244 796, 254 798" stroke="#fff" stroke-width="2" opacity=".7" fill="none" />
    </g></g>
  </g>`;
}

// Ablenkung: aufblasbares Gummi-Einhorn
function floatSpot() {
  return `
  <g class="spot decoy" data-spot="gummieinhorn">
    <rect x="1350" y="740" width="140" height="110" fill="#000" opacity="0" />
    <g transform="translate(1420 812)"><g class="d04-bob" style="animation-delay:-1.4s">
      <ellipse cx="0" cy="0" rx="58" ry="20" fill="#ff9fc8" stroke="#e05a96" stroke-width="2" />
      <ellipse cx="0" cy="-2" rx="30" ry="9" fill="#5fb6d6" />
      <path d="M40 -6 C 44 -36, 48 -54, 60 -60 C 72 -62, 80 -54, 74 -46 C 66 -44, 60 -40, 56 -8Z" fill="#ff9fc8" stroke="#e05a96" stroke-width="2" />
      <path d="M62 -60 L66 -84 L70 -59Z" fill="#ffd34d" />
      <circle cx="66" cy="-52" r="2.4" fill="#222" />
      <path d="M50 -56 C 40 -50, 40 -30, 44 -16" fill="none" stroke="#7b6cff" stroke-width="5" stroke-linecap="round" />
      <path d="M-56 -4 C -70 -16, -72 -30, -62 -36" fill="none" stroke="#ffd93d" stroke-width="6" stroke-linecap="round" />
      <ellipse cx="-20" cy="-10" rx="14" ry="4" fill="#fff" opacity=".6" />
    </g></g>
  </g>`;
}

// Es regnet Einhörner (Wunsch des Gestalters) – plus ein bisschen Schnee
function unicornRain() {
  let s = '<g pointer-events="none">';
  const xs = [120, 380, 640, 980, 1240, 1500, 820, 300];
  xs.forEach((x, i) => {
    let canopy = '';
    RAINBOW.forEach((c, k) => {
      const a0 = Math.PI + (k * Math.PI) / 7, a1 = Math.PI + ((k + 1) * Math.PI) / 7;
      canopy += `<path d="M0 0 L${f(Math.cos(a0) * 40)} ${f(Math.sin(a0) * 26)} A40 26 0 0 1 ${f(Math.cos(a1) * 40)} ${f(Math.sin(a1) * 26)}Z" fill="${c}" />`;
    });
    const sc = 0.42 + (i % 3) * 0.08;
    s += `<g transform="translate(${x} 0) scale(${sc})"><g class="d04-fall" style="--t:${(18 + (i % 4) * 3)}s;--d:${(i * 3.1).toFixed(1)}s">
      <g transform="translate(0 -60)">${canopy}<path d="M-38 0 L0 60 M38 0 L0 60" stroke="#fff" stroke-width="1.5" /></g>
      <g transform="translate(-10 30)">${equine({ horn: true, body: i % 2 ? '#fff' : '#ffe1f0', tailSwish: false })}</g>
    </g></g>`;
  });
  for (let i = 0; i < 90; i++) {
    s += `<circle class="d04-snow" style="--d:${r(0, 14).toFixed(2)}s;--t:${r(10, 17).toFixed(2)}s;--x:${r(-40, 40).toFixed(0)}px" cx="${f(r(0, 1600))}" cy="-20" r="${f(r(1.2, 3.4))}" fill="${i % 9 === 0 ? RAINBOW[i % 7] : '#fff'}" opacity="${f(r(0.55, 1))}" />`;
  }
  return s + '</g>';
}

export function buildSvg() {
  seed = 44;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kunterbunte Pferdefarm im Bodensee">
  <defs>
    <linearGradient id="d04sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23184f" /><stop offset=".35" stop-color="#6a3a9a" /><stop offset=".7" stop-color="#ff86b0" /><stop offset="1" stop-color="#ffc98f" /></linearGradient>
    <linearGradient id="d04lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb6d6" /><stop offset=".4" stop-color="#2f7fb0" /><stop offset="1" stop-color="#1b3f73" /></linearGradient>
    <linearGradient id="d04deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a066" /><stop offset="1" stop-color="#b57a42" /></linearGradient>
    <radialGradient id="d04doorGlow" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#fff2c4" stop-opacity=".9" /><stop offset="1" stop-color="#ff9f43" stop-opacity=".2" /></radialGradient>
    <radialGradient id="d04sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d04vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#1a0a2a" stop-opacity=".5" /></radialGradient>
  </defs>
  ${sky()}
  ${horizon()}
  ${lake()}
  ${swans()}
  ${raft()}
  ${silo()}
  ${barn()}
  ${gableSpot()}
  ${haySpot()}
  ${unicornSpot()}
  ${ponySpot()}
  ${dragonSpot()}
  ${fence()}
  ${saddleSpot()}
  ${rugSpot()}
  ${troughSpot()}
  ${ringSpot()}
  ${bottleSpot()}
  ${floatSpot()}
  ${unicornRain()}
  <rect width="1600" height="900" fill="url(#d04vignette)" pointer-events="none" />
</svg>`;
}

export const DAY04 = {
  day: 4,
  title: 'Die kunterbunte Pferdefarm im Bodensee',
  intro: 'Mitten auf dem Bodensee schaukelt eine ganze Pferdefarm auf einem riesigen Floß! Die Ponys tragen ' +
    'Regenbogenmähnen, ein Drachenpony übt Feuerspucken, und aus den Wolken regnet es Einhörner mit Regenschirmen. ' +
    'Zwischen Heu, Sattel und Teppich sind Geschenke versteckt – und irgendwo schaukelt ein geheimer Brief. Gut festhalten!',
  buildSvg,
  spots: [
    { id: 'teppich', kind: 'gift', giftId: 'kreide' },
    { id: 'giebel', kind: 'gift', giftId: 'vogelhaus' },
    { id: 'heu', kind: 'gift', giftId: 'brettspiel' },
    { id: 'sattel', kind: 'gift', giftId: 'chilisauce' },
    { id: 'trog', kind: 'gift', giftId: 'smoothie' },
    { id: 'ring', kind: 'gift', giftId: 'strandtuch' },
    { id: 'flasche', kind: 'message' },
    { id: 'drache', kind: 'decoy', text: 'Das Drachenpony will unbedingt Feuer spucken wie ein echter Flammenwerfer – heraus kommen nur Glitzerwölkchen. Hicks!' },
    { id: 'gummieinhorn', kind: 'decoy', text: 'Quiiietsch! Das aufblasbare Einhorn treibt grinsend vorbei. Drin ist nur heiße Luft – und ein bisschen Bodensee.' },
    { id: 'einhorn', kind: 'decoy', text: 'Plopp! Ein Einhorn landet mit seinem Regenbogenschirm auf dem Floß, verbeugt sich höflich und wartet auf das nächste Wölkchen.' },
    { id: 'pony', kind: 'decoy', text: 'Das Pony schnaubt dir warm ins Gesicht und knabbert an deiner Mütze. Geschenke? Nur Karotten – und die behält es.' },
  ],
};
