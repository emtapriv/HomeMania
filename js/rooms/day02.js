// Tag 2 · Der Wintergarten in Arbon
// Mit Prolog: Kamerafahrt vom Haus mit Vordach durch den Flur, am Wohnzimmer vorbei, in den Wintergarten.

let seed = 202;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);

const giftBox = (x, y, c = '#d4202a', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d02sparkle)" />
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
      <circle r="38" fill="url(#d02sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const ribbonTip = (x, y, rot = 0, c = '#ffd34d') =>
  `<path d="M${x} ${y} l10 -4 l2 6 l-8 6z" fill="${c}" transform="rotate(${rot} ${x} ${y})" opacity=".95" />`;

// ───────────── Draußen: Nacht am Bodensee ─────────────
function outside() {
  let stars = '';
  for (let i = 0; i < 70; i++) {
    stars += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${r(0, 1600)}" cy="${r(10, 380)}" r="${r(0.8, 2.2)}" fill="#fff" />`;
  }
  let lights = '';
  for (let i = 0; i < 38; i++) {
    const x = r(20, 1580), c = rnd() > 0.5 ? '#ffd27a' : '#ffb35c';
    lights += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${x}" cy="${r(440, 450)}" r="${r(1.2, 2.6)}" fill="${c}" />
               <rect x="${x - 0.8}" y="458" width="1.6" height="${r(6, 22)}" fill="${c}" opacity=".35" />`;
  }
  let snow = '';
  for (let i = 0; i < 70; i++) {
    snow += `<circle class="snow d02-snow" style="--d:${r(0, 9).toFixed(2)}s;--t:${r(7, 13).toFixed(2)}s;--x:${r(-30, 30).toFixed(0)}px" cx="${r(0, 1600)}" cy="-10" r="${r(1.2, 3.4)}" fill="#fff" opacity="${r(0.55, 1).toFixed(2)}" />`;
  }
  return `
    <rect width="1600" height="690" fill="url(#d02sky)" />
    ${stars}
    <circle cx="1380" cy="120" r="70" fill="#fff6d5" opacity=".12" />
    <circle cx="1380" cy="120" r="34" fill="#fff6d5" />
    <circle cx="1370" cy="112" r="5" fill="#e8dcb0" /><circle cx="1392" cy="130" r="4" fill="#e8dcb0" />
    <path d="M0 440 Q 200 418 400 432 T 800 426 T 1200 436 T 1600 428 L1600 458 L0 458Z" fill="#2a2f5a" />
    ${lights}
    <rect x="0" y="456" width="1600" height="70" fill="url(#d02lake)" />
    <g class="d02-shimmer" opacity=".55">
      <rect x="1372" y="462" width="16" height="4" fill="#fff6d5" /><rect x="1362" y="474" width="34" height="3" fill="#fff6d5" />
      <rect x="1376" y="486" width="12" height="3" fill="#fff6d5" /><rect x="1356" y="498" width="44" height="2" fill="#fff6d5" />
    </g>
    <path d="M0 520 C 200 505, 380 530, 600 516 S 1000 508, 1200 522 S 1480 512, 1600 518 L1600 690 L0 690Z" fill="#dfe9f7" />
    <path d="M0 560 C 260 548, 520 575, 820 560 S 1300 552, 1600 566 L1600 690 L0 690Z" fill="#eef4fc" />
    <!-- Zaun -->
    ${Array.from({ length: 30 }, (_, i) => `<rect x="${i * 56 + 8}" y="${508 + Math.sin(i) * 3}" width="8" height="30" rx="3" fill="#6b4f3a" /><rect x="${i * 56 + 6}" y="${504 + Math.sin(i) * 3}" width="12" height="6" rx="3" fill="#fff" />`).join('')}
    <rect x="0" y="518" width="1600" height="5" fill="#6b4f3a" opacity=".8" />
    <!-- verschneite Büsche -->
    <path d="M620 600 q 40 -60 90 -20 q 40 -40 80 10 q 10 20 -10 30 h-150z" fill="#2f5b46" /><path d="M620 594 q 40 -54 90 -16 q 40 -36 80 8" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" />
    <path d="M40 610 q 50 -70 100 -24 q 40 -30 70 14 q 6 18 -12 24 h-150z" fill="#2f5b46" /><path d="M40 604 q 50 -64 100 -20 q 40 -28 70 12" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" />
    <g clip-path="url(#d02glassClip)">${snow}</g>`;
}

function snowmanSpot() {
  return `
  <g class="spot decoy" data-spot="schneemann">
    <g transform="translate(1420 0)">
      <ellipse cx="0" cy="600" rx="56" ry="14" fill="#c9d8ef" />
      <circle cx="0" cy="566" r="46" fill="#fff" stroke="#cfdcef" stroke-width="2" />
      <circle cx="0" cy="500" r="34" fill="#fff" stroke="#cfdcef" stroke-width="2" />
      <circle cx="0" cy="448" r="25" fill="#fff" stroke="#cfdcef" stroke-width="2" />
      <rect x="-22" y="404" width="44" height="10" rx="3" fill="#222" /><rect x="-15" y="372" width="30" height="34" rx="3" fill="#222" /><rect x="-15" y="396" width="30" height="6" fill="#c8102e" />
      <circle cx="-8" cy="442" r="3" fill="#222" /><circle cx="9" cy="442" r="3" fill="#222" class="d02-wink" />
      <path d="M0 450 l26 6 l-26 4z" fill="#f28c28" />
      <path d="M-20 470 q 20 14 40 0" stroke="#c8102e" stroke-width="10" fill="none" stroke-linecap="round" /><path d="M14 474 l8 34" stroke="#c8102e" stroke-width="9" stroke-linecap="round" />
      <circle cx="0" cy="496" r="3.5" fill="#222" /><circle cx="0" cy="516" r="3.5" fill="#222" />
      <path d="M-32 500 l-40 -30 M-62 478 l-8 -14 M32 500 l42 -22" stroke="#6b4f3a" stroke-width="5" stroke-linecap="round" />
    </g>
  </g>`;
}

function birdSpot() {
  return `
  <g class="spot decoy" data-spot="rotkehlchen">
    <rect x="296" y="470" width="8" height="140" fill="#6b4f3a" />
    <path d="M260 470 L300 440 L340 470Z" fill="#8b5a2b" /><path d="M256 472 L300 436 L344 472" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" />
    <rect x="270" y="470" width="60" height="22" fill="#a0673a" /><rect x="276" y="490" width="48" height="5" fill="#e8c48f" />
    <g class="d02-hop">
      <ellipse cx="318" cy="463" rx="12" ry="9" fill="#7a5a3a" /><circle cx="326" cy="456" r="7" fill="#7a5a3a" />
      <ellipse cx="320" cy="466" rx="7" ry="6" fill="#e2552b" /><circle cx="328" cy="455" r="1.6" fill="#111" /><path d="M332 457 l6 1 l-6 2z" fill="#f2a33a" />
    </g>
    <rect x="260" y="430" width="90" height="70" fill="transparent" />
  </g>`;
}

// ───────────── Glashaus ─────────────
function glasshouse() {
  let rafters = '';
  for (let x = 0; x <= 1600; x += 200) {
    const top = 800 + (x - 800) * 1.25;
    rafters += `<path d="M${x} 176 L${top} 0" stroke="#eef2f5" stroke-width="12" /><path d="M${x} 176 L${top} 0" stroke="#c9d3dc" stroke-width="3" />`;
  }
  let mullions = '';
  for (const x of [40, 300, 560, 820, 1080, 1340, 1590]) {
    mullions += `<rect x="${x - 7}" y="176" width="14" height="468" fill="#eef2f5" /><rect x="${x - 2}" y="176" width="3" height="468" fill="#c9d3dc" />`;
  }
  let lights = '';
  for (let seg = 0; seg < 8; seg++) {
    const x0 = seg * 200, x1 = x0 + 200;
    lights += `<path d="M${x0} 188 Q ${x0 + 100} 232 ${x1} 188" stroke="#2c3a2f" stroke-width="2" fill="none" />`;
    for (let i = 1; i < 6; i++) {
      const t = i / 6, x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * (x0 + 100) + t * t * x1, y = (1 - t) ** 2 * 188 + 2 * (1 - t) * t * 232 + t * t * 188;
      lights += `<circle class="twinkle" style="--d:${((seg * 6 + i) * 0.29 % 2.4).toFixed(2)}s" cx="${x}" cy="${y + 4}" r="4.5" fill="#fff1b8" filter="url(#d02glow)" />`;
    }
  }
  let ivy = '';
  for (const x0 of [140, 960, 1250]) {
    let d = `M${x0} 180`;
    for (let y = 180; y < 300; y += 16) d += ` q ${y % 32 ? 8 : -8} 8 0 16`;
    ivy += `<path d="${d}" stroke="#2f6b4a" stroke-width="3" fill="none" />`;
    for (let y = 188; y < 300; y += 14) ivy += `<path d="M${x0 + (y % 28 ? 4 : -4)} ${y} q ${y % 28 ? 12 : -12} -6 ${y % 28 ? 14 : -14} 6 q -8 6 -14 -6z" fill="#3a7d57" />`;
  }
  return `
    <rect x="0" y="0" width="1600" height="176" fill="#9fc3e6" opacity=".1" />
    ${rafters}
    <path d="M0 0 H1600 V30 C 1500 52, 1420 26, 1300 46 S 1100 30, 980 50 S 760 28, 640 48 S 420 30, 300 50 S 100 28, 0 44Z" fill="#fff" />
    <path d="M240 48 q 6 18 0 26 M690 46 q 5 14 0 20 M1150 44 q 6 16 0 24 M1460 40 q 5 12 0 18" stroke="#fff" stroke-width="7" stroke-linecap="round" />
    <path d="M60 120 q 60 -20 120 6 q -50 4 -120 -6z M880 110 q 70 -16 130 8 q -60 2 -130 -8z" fill="#fff" opacity=".7" />
    <rect x="0" y="164" width="1600" height="24" fill="#eef2f5" /><rect x="0" y="184" width="1600" height="4" fill="#c9d3dc" />
    ${mullions}
    <rect x="0" y="330" width="1600" height="8" fill="#eef2f5" opacity=".9" />
    <path d="M120 200 L220 200 L80 620 L-20 620Z M900 200 L960 200 L840 620 L780 620Z" fill="#fff" opacity=".05" />
    ${lights}
    ${ivy}
    <!-- Sockel aus Sandstein -->
    <rect x="0" y="632" width="1600" height="62" fill="#c4ae8e" />
    <rect x="0" y="628" width="1600" height="10" fill="#e8dcc6" />
    ${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 100 + (i % 2 ? 50 : 0)}" y1="638" x2="${i * 100 + (i % 2 ? 50 : 0)}" y2="694" stroke="#a8916f" stroke-width="2" />`).join('')}
    <line x1="0" y1="665" x2="1600" y2="665" stroke="#a8916f" stroke-width="2" />`;
}

function floor() {
  let s = '<rect x="0" y="692" width="1600" height="208" fill="url(#d02floor)" />';
  for (let i = 0; i < 7; i++) {
    const y = 692 + i * i * 4.6 + i * 10;
    s += `<line x1="0" y1="${y}" x2="1600" y2="${y}" stroke="#7d3f22" stroke-width="2" opacity=".45" />`;
  }
  for (let i = -12; i <= 28; i++) {
    const x1 = 800 + (i * 80 - 800) * 0.7, x2 = 800 + (i * 80 - 800) * 1.7;
    s += `<line x1="${x1}" y1="692" x2="${x2}" y2="900" stroke="#7d3f22" stroke-width="1.6" opacity=".35" />`;
  }
  // Schaffell
  let fluff = '';
  for (let a = 0; a < 40; a++) {
    const t = (a / 40) * Math.PI * 2;
    fluff += `<circle cx="${930 + Math.cos(t) * 300}" cy="${810 + Math.sin(t) * 56}" r="14" fill="#f6efe2" />`;
  }
  return s + `<g opacity=".95">${fluff}<ellipse cx="930" cy="810" rx="300" ry="56" fill="#f6efe2" /></g>`;
}

// ───────────── Einrichtung ─────────────
function lanternSpot() {
  return `
  <g class="spot" data-spot="laterne">
    <circle cx="660" cy="250" r="150" fill="url(#d02lanternGlow)" class="glow-pulse" />
    ${scroll(660, 410)}
    <g class="d02-sway">
      <line x1="660" y1="0" x2="660" y2="182" stroke="#3a2a1a" stroke-width="2.5" />
      <g class="mover mover-d02-lantern">
        <rect x="636" y="176" width="48" height="14" rx="3" fill="#d4a017" />
        <ellipse cx="660" cy="250" rx="62" ry="66" fill="url(#d02lantern)" />
        <ellipse cx="660" cy="250" rx="42" ry="66" fill="none" stroke="#8e0f1f" stroke-width="2" opacity=".7" />
        <ellipse cx="660" cy="250" rx="20" ry="66" fill="none" stroke="#8e0f1f" stroke-width="2" opacity=".7" />
        <path d="M600 226 h120 M600 274 h120" stroke="#8e0f1f" stroke-width="1.5" opacity=".5" />
        <text x="660" y="265" text-anchor="middle" font-size="40" fill="#ffd34d" font-family="serif">福</text>
        <rect x="636" y="310" width="48" height="14" rx="3" fill="#d4a017" />
        <circle cx="660" cy="332" r="6" fill="#d4a017" />
        <path d="M660 338 v10 M652 348 h16 l-3 40 h-10z" fill="#e53935" stroke="#d4a017" stroke-width="2" />
        <path d="M654 352 v34 M660 352 v36 M666 352 v34" stroke="#ffd34d" stroke-width="1.5" />
      </g>
    </g>
  </g>`;
}

function armchairSpot() {
  let weave = '';
  for (let y = 560; y < 690; y += 12) {
    for (let x = 120; x < 320; x += 16) weave += `<path d="M${x + (y % 24 ? 8 : 0)} ${y} q 6 5 12 0" stroke="#b8894f" stroke-width="2" fill="none" />`;
  }
  return `
  <g class="spot" data-spot="sessel">
    <defs><clipPath id="d02chairClip"><path d="M110 690 C 90 600, 120 520, 215 520 C 310 520, 340 600, 320 690Z" /></clipPath></defs>
    <path d="M110 690 C 90 600, 120 520, 215 520 C 310 520, 340 600, 320 690Z" fill="#d4a66a" stroke="#a87a43" stroke-width="5" />
    <g clip-path="url(#d02chairClip)">${weave}</g>
    <path d="M98 690 Q 215 720 332 690 L 326 712 Q 215 742 104 712Z" fill="#c4945a" stroke="#a87a43" stroke-width="3" />
    <path d="M120 712 l-12 80 M310 712 l12 80 M170 720 l-6 70 M262 720 l6 70" stroke="#a87a43" stroke-width="8" stroke-linecap="round" />
    ${giftBox(215, 690, '#1f7a4d', '#ffd34d', 0.8)}
    ${ribbonTip(300, 702, -20)}
    <g class="mover mover-d02-cushion">
      <rect x="124" y="668" width="182" height="40" rx="18" fill="#b3122a" />
      <path d="M140 688 h150" stroke="#fff" stroke-width="4" stroke-dasharray="8 8" />
      <path d="M150 676 l8 6 l-8 6 l-8 -6z M190 676 l8 6 l-8 6 l-8 -6z M230 676 l8 6 l-8 6 l-8 -6z M270 676 l8 6 l-8 6 l-8 -6z" fill="#fff" />
    </g>
  </g>`;
}

function orangeTreeSpot() {
  let leaves = '', oranges = '';
  for (let i = 0; i < 26; i++) {
    const a = r(0, Math.PI * 2), d = r(0, 80);
    leaves += `<circle cx="${480 + Math.cos(a) * d}" cy="${500 + Math.sin(a) * d * 0.9}" r="${r(26, 40)}" fill="${rnd() > 0.5 ? '#2f6b4a' : '#3a7d57'}" />`;
  }
  for (let i = 0; i < 12; i++) {
    const a = r(0, Math.PI * 2), d = r(20, 90);
    oranges += `<circle cx="${480 + Math.cos(a) * d}" cy="${500 + Math.sin(a) * d * 0.85}" r="9" fill="#f28c28" /><circle cx="${478 + Math.cos(a) * d}" cy="${497 + Math.sin(a) * d * 0.85}" r="3" fill="#ffd08a" />`;
  }
  return `
  <g class="spot" data-spot="orangenbaum">
    <rect x="410" y="420" width="140" height="240" fill="transparent" />
    <rect x="472" y="560" width="16" height="90" fill="#6b4a2a" />
    <g class="mover mover-d02-crown">${leaves}${oranges}</g>
    ${giftBox(480, 646, '#7b2d8b', '#ffd34d', 0.8)}
    <path d="M414 650 h132 l-14 122 h-104z" fill="#c1663a" />
    <rect x="406" y="640" width="148" height="20" rx="4" fill="#d47a4a" />
    <path d="M420 690 h120 M424 720 h112" stroke="#a5532c" stroke-width="3" opacity=".6" />
    <ellipse cx="480" cy="642" rx="66" ry="7" fill="#4a2e1a" />
    ${ribbonTip(500, 640, -30, '#ffd34d')}
  </g>`;
}

function canSpot() {
  return `
  <g class="spot" data-spot="giesskanne">
    ${giftBox(612, 716, '#2b6cb0', '#fff', 0.75)}
    <g class="mover mover-d02-can">
      <rect x="574" y="738" width="76" height="58" rx="12" fill="#3f8f6a" />
      <path d="M650 760 L706 720" stroke="#3f8f6a" stroke-width="10" stroke-linecap="round" />
      <ellipse cx="710" cy="717" rx="10" ry="7" fill="#2f6b4a" />
      <path d="M582 742 C 586 700, 640 700, 644 742" stroke="#2f6b4a" stroke-width="7" fill="none" />
      <rect x="574" y="752" width="76" height="6" fill="#2f6b4a" />
    </g>
    ${ribbonTip(586, 738, 10, '#fff')}
  </g>`;
}

function table() {
  return `
  <g id="d02table">
    <path d="M730 640 l-10 150 M1090 640 l10 150 M780 650 l-4 120 M1040 650 l4 120" stroke="#7a4a2a" stroke-width="12" stroke-linecap="round" />
    <path d="M700 606 L1120 606 L1150 640 L670 640Z" fill="url(#d02check)" stroke="#b3122a" stroke-width="2" />
    <path d="M670 640 L1150 640 L1150 690 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 q -20 14 -40 0 L670 640Z" fill="url(#d02check)" stroke="#b3122a" stroke-width="2" />
    <!-- Teekanne -->
    <g transform="translate(900 604)">
      <ellipse cx="0" cy="-22" rx="34" ry="26" fill="#f4f0e6" stroke="#c9b99a" />
      <path d="M30 -28 q 26 -6 30 -26" stroke="#f4f0e6" stroke-width="8" fill="none" stroke-linecap="round" />
      <path d="M-32 -30 q -22 4 -18 22" stroke="#f4f0e6" stroke-width="7" fill="none" />
      <ellipse cx="0" cy="-46" rx="16" ry="5" fill="#e7dfcd" /><circle cx="0" cy="-52" r="5" fill="#c8102e" />
      <path d="M-20 -18 q 20 10 40 0" stroke="#1f7a4d" stroke-width="4" fill="none" />
      <path class="steam" d="M58 -60 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".5" />
    </g>
    <!-- Tassen -->
    <g transform="translate(960 606)"><path d="M-12 -18 h24 l-3 18 h-18z" fill="#fff" stroke="#c9b99a" /><path d="M12 -14 q 9 0 8 8 q -2 6 -9 5" stroke="#fff" stroke-width="3" fill="none" /><rect x="-12" y="-14" width="24" height="4" fill="#c8102e" /></g>
    <g transform="translate(850 608)"><path d="M-12 -18 h24 l-3 18 h-18z" fill="#fff" stroke="#c9b99a" /><rect x="-12" y="-14" width="24" height="4" fill="#1f7a4d" /></g>
    <!-- Teller mit Mailänderli -->
    <ellipse cx="1080" cy="626" rx="38" ry="9" fill="#fff" stroke="#c9b99a" />
    <path d="M1060 620 l6 -6 l6 6 l-6 6z M1078 618 l7 -5 l5 7 l-7 5z M1092 622 l5 -6 l7 5 l-5 6z" fill="#f0c36d" />
  </g>`;
}

function wreathSpot() {
  return `
  <g class="spot decoy" data-spot="adventskranz">
    <ellipse cx="780" cy="606" rx="56" ry="16" fill="#1f5e2e" />
    <ellipse cx="780" cy="602" rx="50" ry="12" fill="#2f7a3e" />
    ${[[-34, 0], [-8, -8], [18, -6], [38, 2]].map(([dx, dy], i) => `
      <rect x="${776 + dx}" y="${560 + dy}" width="10" height="${36}" rx="2" fill="#c8102e" />
      ${i === 0 ? `<path class="flame" d="M${781 + dx} ${540 + dy} C ${787 + dx} ${550 + dy}, ${785 + dx} ${558 + dy}, ${781 + dx} ${558 + dy} C ${777 + dx} ${558 + dy}, ${775 + dx} ${550 + dy}, ${781 + dx} ${540 + dy}Z" fill="#ffcf4a" filter="url(#d02glow)" />` : `<line x1="${781 + dx}" y1="${560 + dy}" x2="${781 + dx}" y2="${554 + dy}" stroke="#222" stroke-width="2" />`}`).join('')}
    <circle cx="742" cy="610" r="5" fill="#d01c2a" /><circle cx="812" cy="612" r="5" fill="#d01c2a" /><circle cx="790" cy="594" r="4" fill="#e5b33a" />
  </g>`;
}

function tinSpot() {
  return `
  <g class="spot" data-spot="keksdose">
    ${giftBox(1010, 560, '#c8102e', '#ffd34d', 0.75)}
    <rect x="980" y="572" width="60" height="36" fill="#1f5e8a" />
    <ellipse cx="1010" cy="608" rx="30" ry="8" fill="#174a6e" />
    <path d="M990 584 l3 6 l6 1 l-5 4 l1 6 l-5 -3 l-5 3 l1 -6 l-5 -4 l6 -1z M1022 588 l2 4 l4 1 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -1z" fill="#ffd34d" />
    <g class="mover mover-d02-lid">
      <ellipse cx="1010" cy="572" rx="32" ry="9" fill="#2b6cb0" />
      <rect x="978" y="566" width="64" height="8" fill="#2b6cb0" />
      <ellipse cx="1010" cy="566" rx="32" ry="9" fill="#3d82c7" />
      <path d="M1004 562 l6 -6 l6 6" stroke="#ffd34d" stroke-width="2.5" fill="none" />
    </g>
  </g>`;
}

function flapSpot() {
  return `
  <g class="spot" data-spot="tischdecke">
    ${giftBox(1118, 724, '#e0a100', '#c8102e', 0.75)}
    <rect x="1100" y="690" width="60" height="70" fill="transparent" />
    <g class="mover mover-d02-flap">
      <path d="M1090 640 L1150 640 L1150 690 q -10 7 -20 0 q -10 7 -20 0 q -10 7 -20 0Z" fill="url(#d02check)" stroke="#b3122a" stroke-width="2" />
    </g>
    ${ribbonTip(1132, 694, 25, '#c8102e')}
  </g>`;
}

function bed() {
  let quilt = '';
  const cols = ['#c8102e', '#f4ead4', '#1f7a4d', '#e0a100', '#2b6cb0', '#f4ead4', '#7b2d8b'];
  let k = 0;
  for (let x = 1210; x < 1470; x += 26) {
    for (let y = 646; y < 730; y += 21) quilt += `<rect x="${x}" y="${y}" width="26" height="21" fill="${cols[k++ % cols.length]}" opacity=".9" />`;
  }
  return `
  <g id="d02bed">
    <path d="M1168 780 V 590 Q 1168 556 1200 556 Q 1232 556 1232 590 V 640" fill="#a86b35" stroke="#6b3f1d" stroke-width="4" />
    <circle cx="1200" cy="586" r="8" fill="#e5b33a" />
    <path d="M1480 780 V 610 Q 1480 590 1500 590 Q 1520 590 1520 610 V 780" fill="#a86b35" stroke="#6b3f1d" stroke-width="4" />
    <rect x="1196" y="690" width="300" height="40" fill="#8b5a2b" />
    <rect x="1198" y="640" width="296" height="54" rx="10" fill="#fdf8ee" />
    <g>${quilt}</g>
    <path d="M1206 644 h264 v86 h-264z" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 4" />
    <rect x="1196" y="728" width="300" height="10" fill="#6b3f1d" />
    <path d="M1200 738 v40 M1490 738 v40" stroke="#6b3f1d" stroke-width="10" stroke-linecap="round" />
  </g>`;
}

function pillowSpot() {
  return `
  <g class="spot" data-spot="kissen">
    ${giftBox(1262, 632, '#1f7a4d', '#ffd34d', 0.75)}
    ${ribbonTip(1300, 640, -15)}
    <g class="mover mover-d02-pillow">
      <rect x="1210" y="606" width="104" height="44" rx="20" fill="#fff" stroke="#e2d6c0" stroke-width="2" />
      <path d="M1222 614 q 40 10 80 0" stroke="#e8dcc6" stroke-width="2" fill="none" />
      <path d="M1210 628 q -8 -2 -10 -8 M1314 628 q 8 -2 10 -8" stroke="#e2d6c0" stroke-width="3" fill="none" />
    </g>
  </g>`;
}

function christmasTree() {
  const cx = 960;
  const tiers = [[330, 420, 52], [380, 500, 92], [450, 580, 128], [520, 650, 156]];
  let t = '';
  tiers.slice().reverse().forEach(([top, base, hw], i) => {
    t += `<path d="M${cx} ${top} L${cx - hw} ${base} Q ${cx} ${base + 14} ${cx + hw} ${base}Z" fill="${['#1d5a32', '#226b3a', '#1f6236', '#287a42'][i]}" />`;
    t += `<path d="M${cx - hw + 12} ${base - 4} q ${hw / 2} 10 ${hw} 0 q ${hw / 2} -10 ${hw - 12} 0" stroke="#fff" stroke-width="6" fill="none" opacity=".75" stroke-linecap="round" />`;
  });
  [[400, 40], [470, 70], [545, 100], [610, 128]].forEach(([y, w]) => {
    t += `<path d="M${cx - w} ${y} Q ${cx} ${y + 26} ${cx + w} ${y - 8}" stroke="#e5b33a" stroke-width="3" fill="none" stroke-dasharray="2 4" />`;
  });
  const balls = ['#d01c2a', '#e5b33a', '#2b6cb0', '#c0c0d0', '#7b2d8b'];
  for (let i = 0; i < 22; i++) {
    const y = r(370, 630);
    const tier = tiers.find(([tp, b]) => y >= tp + 20 && y <= b) || tiers[3];
    const frac = (y - tier[0]) / (tier[1] - tier[0]);
    const x = cx + r(-1, 1) * tier[2] * frac * 0.85;
    t += `<circle cx="${x}" cy="${y}" r="${r(5, 8)}" fill="${balls[i % balls.length]}" /><circle cx="${x - 2}" cy="${y - 2}" r="1.8" fill="#fff9" />`;
  }
  for (let i = 0; i < 26; i++) {
    const y = r(350, 640);
    const tier = tiers.find(([tp, b]) => y >= tp + 10 && y <= b) || tiers[3];
    const frac = (y - tier[0]) / (tier[1] - tier[0]);
    const x = cx + r(-1, 1) * tier[2] * frac * 0.9;
    t += `<circle class="twinkle" style="--d:${r(0, 2.5).toFixed(2)}s" cx="${x}" cy="${y}" r="3" fill="${['#fff6a0', '#ffb3b3', '#b3e5ff'][i % 3]}" filter="url(#d02glow)" />`;
  }
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rad = i % 2 ? 9 : 22;
    return `${cx + Math.cos(a) * rad},${326 + Math.sin(a) * rad}`;
  }).join(' ');
  t += `<circle cx="${cx}" cy="326" r="34" fill="url(#d02sparkle)" class="star-glow" /><polygon points="${star}" fill="#ffd34d" stroke="#e0a100" stroke-width="2" />`;
  return `<g id="d02tree">${t}</g>`;
}

function martenSpot() {
  // Der Marder turnt durch die Äste (Animation in .d02-marten)
  return `
  <g class="spot decoy" data-spot="marder">
    <g class="d02-marten">
      <path d="M-40 6 C -70 0, -86 22, -96 10 C -86 30, -60 26, -40 14Z" fill="#5a3a22" />
      <ellipse cx="0" cy="0" rx="42" ry="14" fill="#7a4e2c" />
      <ellipse cx="22" cy="6" rx="16" ry="8" fill="#f2dfb8" />
      <circle cx="40" cy="-4" r="12" fill="#7a4e2c" />
      <circle cx="34" cy="-15" r="5" fill="#7a4e2c" /><circle cx="46" cy="-15" r="5" fill="#7a4e2c" />
      <circle cx="34" cy="-15" r="2.4" fill="#f2dfb8" /><circle cx="46" cy="-15" r="2.4" fill="#f2dfb8" />
      <ellipse cx="46" cy="0" rx="7" ry="5" fill="#f2dfb8" /><circle cx="52" cy="-1" r="2.2" fill="#222" />
      <circle cx="42" cy="-6" r="2" fill="#111" /><circle cx="42.6" cy="-6.6" r=".7" fill="#fff" />
      <path d="M-24 10 l-4 12 M-10 12 l-2 12 M14 12 l2 12 M26 10 l4 12" stroke="#5a3a22" stroke-width="5" stroke-linecap="round" />
      <rect x="-56" y="-30" width="120" height="60" fill="transparent" />
    </g>
  </g>`;
}

function elephantFootSpot() {
  let leaves = '';
  for (let i = 0; i < 46; i++) {
    const a = -Math.PI / 2 + r(-1.5, 1.5), len = r(90, 170);
    const x1 = 70 + Math.cos(a) * len * 0.5, y1 = 270 + Math.sin(a) * len * 0.35;
    const x2 = 70 + Math.cos(a) * len, y2 = 270 + Math.sin(a) * len * 0.2 + len * 0.55;
    leaves += `<path d="M70 270 Q ${x1} ${y1} ${x2} ${y2}" stroke="${rnd() > 0.5 ? '#3f7d4a' : '#5a9a5e'}" stroke-width="${r(2, 4).toFixed(1)}" fill="none" stroke-linecap="round" />`;
  }
  return `
  <g class="spot decoy" data-spot="elefantenfuss" transform="translate(-6 96)">
    <path d="M58 270 C 52 380, 50 520, 36 640 L 104 640 C 90 520, 86 380, 82 270Z" fill="#8a6a4a" />
    <path d="M62 300 q 8 4 16 0 M60 360 q 10 4 20 0 M56 430 q 12 4 24 0 M52 500 q 14 4 28 0" stroke="#6b4f35" stroke-width="2" fill="none" />
    <ellipse cx="70" cy="640" rx="60" ry="48" fill="#8a6a4a" />
    <path d="M24 628 q 46 -26 92 0 M30 652 q 40 -20 80 0" stroke="#6b4f35" stroke-width="3" fill="none" />
    <g class="d02-leaves">${leaves}</g>
    <path d="M-4 676 h148 l-16 118 h-116z" fill="#e8e2d6" /><rect x="-10" y="666" width="160" height="20" rx="5" fill="#f4efe6" />
    <path d="M6 720 h128" stroke="#c9b99a" stroke-width="3" />
  </g>`;
}

function morePlants() {
  // Monstera rechts, Ampelpflanze vom Dach
  let monstera = '';
  for (const [dx, dy, rot, sc] of [[-40, -150, -30, 1], [20, -190, 10, 1.1], [60, -130, 40, .9], [-10, -100, -5, .8]]) {
    monstera += `<g transform="translate(${1545 + dx} ${790 + dy}) rotate(${rot}) scale(${sc})">
      <path d="M0 60 L0 0" stroke="#2f6b4a" stroke-width="4" />
      <path d="M0 0 C -46 -10, -50 -66, 0 -78 C 50 -66, 46 -10, 0 0Z" fill="#2f7a4a" />
      <path d="M0 -4 V -74 M0 -20 l-26 -10 M0 -36 l-30 -10 M0 -52 l-24 -10 M0 -20 l26 -10 M0 -36 l30 -10 M0 -52 l24 -10" stroke="#1d5a32" stroke-width="3" />
      <ellipse cx="-18" cy="-30" rx="4" ry="7" fill="#1d4d36" /><ellipse cx="18" cy="-46" rx="4" ry="7" fill="#1d4d36" /></g>`;
  }
  let hang = '';
  for (let i = 0; i < 14; i++) {
    const dx = r(-50, 50), len = r(40, 110);
    hang += `<path d="M1190 262 q ${dx / 2} ${len / 2} ${dx} ${len}" stroke="#4c8c4a" stroke-width="2.5" fill="none" />
             <path d="M${1190 + dx} ${262 + len} l -5 8 M${1190 + dx} ${262 + len} l 5 8" stroke="#6fae5a" stroke-width="2" />`;
  }
  return `
    <g>${monstera}<path d="M1505 700 h80 l-10 90 h-60z" fill="#c1663a" /><rect x="1498" y="692" width="94" height="14" rx="4" fill="#d47a4a" /></g>
    <line x1="1190" y1="188" x2="1190" y2="240" stroke="#7a5a3a" stroke-width="2" />
    <path d="M1160 240 h60 l-8 26 h-44z" fill="#c1663a" />
    ${hang}
    <g class="d02-hangleaves"><path d="M1170 244 q -18 -16 -6 -30 q 10 10 6 30z M1210 244 q 18 -16 6 -30 q -10 10 -6 30z M1190 240 q 0 -22 0 -34" fill="#4c8c4a" stroke="#4c8c4a" stroke-width="2" /></g>`;
}

function plants() {
  return `
    <!-- Weihnachtssterne auf dem Sockel -->
    <g transform="translate(360 632)"><path d="M-16 0 l4 -22 h24 l4 22z" fill="#b5532f" /><rect x="-18" y="-24" width="36" height="6" rx="2" fill="#c96a40" />
      ${[0, 50, 100, 150, 200, 250, 300].map(a => `<ellipse cx="0" cy="-48" rx="7" ry="20" fill="#c8102e" transform="rotate(${a} 0 -38)" />`).join('')}
      ${[25, 125, 225, 325].map(a => `<ellipse cx="0" cy="-30" rx="5" ry="10" fill="#2f6b4a" transform="rotate(${a} 0 -24)" />`).join('')}
      <circle cx="0" cy="-38" r="5" fill="#ffd34d" /></g>
`;
}

export function buildSvg() {
  seed = 202;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Der Wintergarten in Arbon">
  <defs>
    <linearGradient id="d02sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b24" /><stop offset=".6" stop-color="#1c2552" /><stop offset="1" stop-color="#3b3a6b" /></linearGradient>
    <linearGradient id="d02lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a55" /><stop offset="1" stop-color="#0f1938" /></linearGradient>
    <linearGradient id="d02floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c06a40" /><stop offset="1" stop-color="#8e4a2a" /></linearGradient>
    <radialGradient id="d02lantern" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#ff6b5a" /><stop offset=".6" stop-color="#d81f2a" /><stop offset="1" stop-color="#9e0f1c" /></radialGradient>
    <radialGradient id="d02lanternGlow"><stop offset="0" stop-color="#ff5a3c" stop-opacity=".5" /><stop offset="1" stop-color="#ff5a3c" stop-opacity="0" /></radialGradient>
    <radialGradient id="d02warm" cx=".45" cy=".55" r=".7"><stop offset="0" stop-color="#ffb35c" stop-opacity=".18" /><stop offset="1" stop-color="#ffb35c" stop-opacity="0" /></radialGradient>
    <radialGradient id="d02sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d02vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".5" /></radialGradient>
    <pattern id="d02check" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fff" /><rect width="10" height="10" fill="#e64a4a" opacity=".85" /><rect x="10" y="10" width="10" height="10" fill="#e64a4a" opacity=".85" /></pattern>
    <filter id="d02glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <clipPath id="d02glassClip"><rect x="0" y="0" width="1600" height="632" /></clipPath>
  </defs>
  ${outside()}
  ${birdSpot()}
  ${snowmanSpot()}
  ${glasshouse()}
  ${floor()}
  <rect width="1600" height="900" fill="url(#d02warm)" pointer-events="none" />
  ${plants()}
  ${morePlants()}
  ${christmasTree()}
  ${martenSpot()}
  ${orangeTreeSpot()}
  ${canSpot()}
  ${armchairSpot()}
  ${elephantFootSpot()}
  ${bed()}
  ${pillowSpot()}
  ${table()}
  ${wreathSpot()}
  ${tinSpot()}
  ${flapSpot()}
  ${lanternSpot()}
  <rect width="1600" height="900" fill="url(#d02vignette)" pointer-events="none" />
</svg>`;
}

// ───────────── Prolog: Kamerafahrt ─────────────
function shotHouse() {
  let stars = '';
  for (let i = 0; i < 60; i++) stars += `<circle cx="${r(0, 1600)}" cy="${r(0, 330)}" r="${r(0.8, 2)}" fill="#fff" opacity="${r(0.4, 1).toFixed(2)}" />`;
  let snow = '';
  for (let i = 0; i < 70; i++) snow += `<circle class="snow" style="--d:${r(0, 8).toFixed(2)}s;--t:${r(6, 11).toFixed(2)}s;--x:${r(-20, 20).toFixed(0)}px" cx="${r(0, 1600)}" cy="-10" r="${r(1.5, 4)}" fill="#fff" opacity=".85" />`;
  return `
  <svg class="pro-shot pro-shot1" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
    <g class="pro-cam1">
      <rect width="1600" height="900" fill="url(#pro02sky)" />${stars}
      <circle cx="1350" cy="130" r="40" fill="#fff6d5" /><circle cx="1350" cy="130" r="80" fill="#fff6d5" opacity=".1" />
      <rect x="0" y="560" width="520" height="70" fill="#1b2a55" /><path d="M0 556 Q 260 540 520 556" fill="#2a2f5a" />
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${20 + i * 36}" cy="${552 + (i % 3)}" r="2" fill="#ffd27a" />`).join('')}
      <rect x="0" y="620" width="1600" height="280" fill="#eaf1fb" />
      <path d="M0 640 C 300 620, 600 660, 900 636 S 1400 628, 1600 646 L1600 900 L0 900Z" fill="#f6f9fe" />
      <!-- Tanne mit Lichtern -->
      <g transform="translate(360 640)"><path d="M0 -300 L-110 0 H110Z" fill="#1d4d36" /><path d="M0 -300 L-60 -150 H60Z M-80 -80 h160" fill="#fff" opacity=".8" />
        ${Array.from({ length: 16 }, (_, i) => `<circle class="twinkle" style="--d:${(i * 0.3) % 2}s" cx="${r(-80, 80) * ((i + 3) / 19)}" cy="${-280 + i * 17}" r="4" fill="${['#ffd34d', '#ff6b5a', '#7fd1ff'][i % 3]}" />`).join('')}
        <rect x="-10" y="0" width="20" height="20" fill="#5b3216" /></g>
      <!-- Haus -->
      <rect x="520" y="330" width="660" height="350" fill="#f3efe6" />
      <path d="M470 345 L850 112 L1230 345Z" fill="#7a2e1f" />
      <path d="M470 345 L850 112 L1230 345" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round" />
      <rect x="1000" y="160" width="54" height="110" fill="#8a3a28" /><rect x="994" y="152" width="66" height="14" fill="#fff" />
      <circle class="smoke" cx="1028" cy="140" r="12" fill="#cfd8e6" opacity=".6" /><circle class="smoke" style="animation-delay:1.5s" cx="1036" cy="126" r="10" fill="#cfd8e6" opacity=".6" />
      ${[[600, 380], [1000, 380]].map(([x, y]) => `<rect x="${x}" y="${y}" width="110" height="80" fill="#ffd27a" stroke="#fff" stroke-width="8" /><path d="M${x + 55} ${y} v80 M${x} ${y + 40} h110" stroke="#fff" stroke-width="5" />`).join('')}
      <rect x="580" y="490" width="130" height="100" fill="#ffc35c" stroke="#fff" stroke-width="8" /><path d="M645 560 l-22 26 h44z M645 530 l-16 26 h32z" fill="#1d4d36" /><circle cx="645" cy="524" r="5" fill="#ffd34d" />
      <rect x="990" y="490" width="130" height="100" fill="#ffd27a" stroke="#fff" stroke-width="8" /><path d="M1055 490 v100 M990 540 h130" stroke="#fff" stroke-width="5" />
      <!-- Tür mit Vordach -->
      <rect x="782" y="496" width="116" height="186" fill="#ffcf7a" />
      <g class="pro-door"><rect x="786" y="500" width="108" height="182" rx="4" fill="#1f5e3e" /><rect x="800" y="516" width="80" height="60" rx="4" fill="#2a7a52" /><rect x="800" y="590" width="80" height="76" rx="4" fill="#2a7a52" />
        <circle cx="840" cy="546" r="22" fill="none" stroke="#2f7a3e" stroke-width="9" /><circle cx="840" cy="526" r="5" fill="#d01c2a" /><circle cx="876" cy="610" r="5" fill="#e5b33a" /></g>
      <path d="M744 470 L936 470 L960 502 L720 502Z" fill="#6b4a2a" /><path d="M744 468 L936 468" stroke="#fff" stroke-width="12" stroke-linecap="round" />
      <path d="M740 502 L770 540 M940 502 L910 540" stroke="#6b4a2a" stroke-width="7" />
      <circle cx="840" cy="514" r="9" fill="#fff3b0" /><circle cx="840" cy="514" r="46" fill="#fff3b0" opacity=".25" />
      <rect x="915" y="560" width="34" height="22" rx="3" fill="#fff" stroke="#6b4a2a" /><text x="932" y="576" text-anchor="middle" font-size="14" font-weight="bold" fill="#6b4a2a">24</text>
      <rect x="770" y="680" width="140" height="14" fill="#d8dde6" /><rect x="756" y="692" width="168" height="14" fill="#c9ced8" />
      ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${840 + (i % 2 ? 16 : -16) + i * 6}" cy="${730 + i * 20}" rx="7" ry="4" fill="#cdd8e8" />`).join('')}
      <!-- Postboten-Dreirad -->
      <g transform="translate(1080 660)">
        <ellipse cx="90" cy="86" rx="120" ry="10" fill="#c9d4e4" />
        <circle cx="10" cy="70" r="20" fill="#222" /><circle cx="10" cy="70" r="8" fill="#888" />
        <circle cx="170" cy="70" r="20" fill="#222" /><circle cx="170" cy="70" r="8" fill="#888" />
        <path d="M10 70 L40 20 L60 20" stroke="#333" stroke-width="7" fill="none" stroke-linecap="round" />
        <path d="M34 0 h20 M44 0 v20" stroke="#333" stroke-width="6" stroke-linecap="round" />
        <rect x="50" y="34" width="70" height="20" rx="8" fill="#ffcc00" />
        <path d="M60 34 q 10 -22 34 -22 h10 v22z" fill="#ffcc00" /><rect x="80" y="16" width="22" height="10" rx="4" fill="#333" />
        <rect x="104" y="-6" width="96" height="66" rx="6" fill="#ffcc00" stroke="#c9a200" stroke-width="3" />
        <rect x="116" y="6" width="72" height="20" rx="3" fill="#fff6b8" /><text x="152" y="22" text-anchor="middle" font-size="16" font-weight="900" fill="#1a1a1a">POST</text>
        <path d="M132 40 q 20 -14 40 0 q -6 12 -20 12 q -14 0 -20 -12z" fill="none" stroke="#1a1a1a" stroke-width="3" />
        <rect x="108" y="-14" width="88" height="10" rx="4" fill="#fff" />
        <circle cx="50" cy="40" r="5" fill="#ff5a3c" class="twinkle" />
      </g>
      ${snow}
    </g>
  </svg>`;
}

function shotHall() {
  return `
  <svg class="pro-shot pro-shot2" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
    <g class="pro-cam2">
      <rect width="1600" height="900" fill="#f0e2c8" />
      <path d="M0 0 L560 260 L560 580 L0 900Z" fill="#e8d6b4" />
      <path d="M1600 0 L1040 260 L1040 580 L1600 900Z" fill="#e2cda8" />
      <path d="M0 0 H1600 L1040 260 H560Z" fill="#f6ecd8" />
      <path d="M0 900 H1600 L1040 580 H560Z" fill="#a8784a" />
      ${Array.from({ length: 10 }, (_, i) => { const t = i / 10; const y = 580 + (900 - 580) * t * t; return `<line x1="${560 - 560 * t * t}" y1="${y}" x2="${1040 + 560 * t * t}" y2="${y}" stroke="#8b5f36" stroke-width="2" opacity=".5" />`; }).join('')}
      <path d="M700 580 H900 L1160 900 H440Z" fill="#a3172a" /><path d="M712 588 H888 L1130 900 H470Z" fill="none" stroke="#e5b33a" stroke-width="4" stroke-dasharray="14 10" />
      <!-- Deckenlampen -->
      <ellipse cx="800" cy="120" rx="60" ry="14" fill="#fff8dc" /><ellipse cx="800" cy="210" rx="30" ry="7" fill="#fff8dc" />
      <!-- Ende des Flurs: Glastür zum Wintergarten -->
      <rect x="560" y="260" width="480" height="320" fill="#d9c7a3" />
      <rect x="690" y="300" width="220" height="280" fill="#ff8a5c" opacity=".85" />
      <circle cx="800" cy="380" r="36" fill="#d81f2a" /><circle cx="800" cy="380" r="70" fill="#ff5a3c" opacity=".35" />
      <path d="M690 300 h220 v280 h-220z M800 300 v280" fill="none" stroke="#fff" stroke-width="8" />
      <!-- Garderobe links -->
      <rect x="150" y="300" width="230" height="14" rx="6" fill="#6b4a2a" transform="skewY(14)" />
      <path d="M190 358 q -30 60 -10 190 h70 q 20 -120 -20 -190z" fill="#2b6cb0" />
      <path d="M290 382 q -26 60 -8 170 h60 q 18 -110 -16 -170z" fill="#c8102e" />
      <path d="M330 390 q 10 80 -4 150" stroke="#e0a100" stroke-width="14" fill="none" stroke-linecap="round" />
      <path d="M150 760 h80 v30 h-80z M250 770 h70 v28 h-70z" fill="#3a2a1a" />
      <rect x="430" y="330" width="80" height="120" fill="#fff" stroke="#c7962a" stroke-width="6" transform="skewY(24)" />
      <g transform="translate(470 820)"><path d="M-40 0 h80 l-10 70 h-60z" fill="#c1663a" /><path d="M0 0 C -10 -120, -60 -200, -90 -260 M0 0 C 10 -140, 60 -220, 100 -250 M0 0 C 0 -150, -10 -240, 0 -300" stroke="#2f6b4a" stroke-width="9" fill="none" stroke-linecap="round" />
        <path d="M-90 -260 q -30 -10 -20 -40 q 30 10 20 40z M100 -250 q 30 -14 22 -44 q -30 12 -22 44z M0 -300 q -24 -24 0 -50 q 24 26 0 50z M-50 -170 q -34 -6 -30 -36 q 30 6 30 36z M44 -160 q 34 -8 30 -38 q -30 8 -30 38z" fill="#3a7d57" /></g>
      <!-- Wohnzimmer rechts -->
      <path d="M1150 208 L1300 140 L1300 760 L1150 650Z" fill="#ffcf7a" />
      <g class="pro-tv"><path d="M1150 208 L1300 140 L1300 760 L1150 650Z" fill="#a8d8ff" opacity=".18" /></g>
      <path d="M1170 560 q 40 -40 110 -50 v120 l-110 -20z" fill="#8b2f3a" />
      <path d="M1250 300 l-36 120 h72z M1250 250 l-30 90 h60z" fill="#1d4d36" /><circle cx="1250" cy="246" r="7" fill="#ffd34d" />
      ${Array.from({ length: 8 }, (_, i) => `<circle class="twinkle" style="--d:${i * 0.3}s" cx="${1228 + (i * 13) % 44}" cy="${280 + i * 16}" r="3.5" fill="${['#ff6b5a', '#ffd34d', '#7fd1ff'][i % 3]}" />`).join('')}
      <path d="M1150 208 L1300 140 M1150 650 L1300 760 M1150 208 V650" stroke="#c4a77a" stroke-width="10" fill="none" />
      <rect x="1380" y="250" width="110" height="150" fill="#fff" stroke="#c7962a" stroke-width="6" transform="skewY(-24)" />
    </g>
  </svg>`;
}

function shotDoor() {
  return `
  <svg class="pro-shot pro-shot3" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
    <g class="pro-cam3">
      <rect width="1600" height="900" fill="#d9c7a3" />
      <rect x="380" y="80" width="840" height="820" fill="#3b2f5a" />
      <rect x="380" y="80" width="840" height="820" fill="url(#pro02warm)" />
      <path d="M380 640 H1220 V900 H380Z" fill="#c06a40" />
      <circle cx="800" cy="300" r="200" fill="#ff5a3c" opacity=".35" />
      <g transform="translate(800 140)"><line x1="0" y1="-60" x2="0" y2="40" stroke="#3a2a1a" stroke-width="3" /><ellipse cx="0" cy="110" rx="80" ry="84" fill="url(#pro02lantern)" /><text x="0" y="130" text-anchor="middle" font-size="52" fill="#ffd34d" font-family="serif">福</text><rect x="-30" y="22" width="60" height="16" fill="#d4a017" /><rect x="-30" y="186" width="60" height="16" fill="#d4a017" /></g>
      <path d="M440 640 q 30 -160 120 -180 q -10 120 -20 180z M1080 640 q 40 -170 110 -170 q 10 120 -30 170z" fill="#2f6b4a" />
      <ellipse cx="800" cy="620" rx="200" ry="26" fill="#fff" opacity=".9" />
      <g class="pro-door-l"><rect x="380" y="80" width="420" height="820" fill="#bfe0ff" opacity=".22" /><rect x="380" y="80" width="420" height="820" fill="none" stroke="#fff" stroke-width="26" /><path d="M590 80 v820 M380 470 h420" stroke="#fff" stroke-width="12" /><rect x="760" y="460" width="14" height="70" rx="6" fill="#c7962a" /></g>
      <g class="pro-door-r"><rect x="800" y="80" width="420" height="820" fill="#bfe0ff" opacity=".22" /><rect x="800" y="80" width="420" height="820" fill="none" stroke="#fff" stroke-width="26" /><path d="M1010 80 v820 M800 470 h420" stroke="#fff" stroke-width="12" /><rect x="826" y="460" width="14" height="70" rx="6" fill="#c7962a" /></g>
      <rect class="pro-flash" width="1600" height="900" fill="#fff4dc" />
    </g>
  </svg>`;
}

export function buildPrologue() {
  seed = 777;
  return `
    <svg width="0" height="0" style="position:absolute"><defs>
      <linearGradient id="pro02sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b24" /><stop offset=".6" stop-color="#1c2552" /><stop offset="1" stop-color="#3b3a6b" /></linearGradient>
      <radialGradient id="pro02lantern" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#ff6b5a" /><stop offset=".6" stop-color="#d81f2a" /><stop offset="1" stop-color="#9e0f1c" /></radialGradient>
      <radialGradient id="pro02warm" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffb35c" stop-opacity=".6" /><stop offset="1" stop-color="#ffb35c" stop-opacity="0" /></radialGradient>
    </defs></svg>
    <div class="pro-stage d02-prologue">
      ${shotHouse()}
      ${shotHall()}
      ${shotDoor()}
      <div class="pro-cap pro-cap1">Arbon am Bodensee · 2. Dezember · 17:42 Uhr</div>
      <div class="pro-cap pro-cap2">Durch den Flur, am Wohnzimmer vorbei …</div>
      <div class="pro-cap pro-cap3">… bis in den Wintergarten.</div>
    </div>`;
}

export const DAY02 = {
  day: 2,
  title: 'Der Wintergarten in Arbon',
  intro: 'Hinter der Glastür riecht es nach Orangen und Schwarztee. Draußen glitzert der Bodensee, drinnen schaukelt eine rote ' +
    'Laterne über dem Tisch, und im Christbaum turnt ein frecher Marder herum. Die Rentiere schwören, sie hätten hier etwas versteckt …',
  buildSvg,
  prologue: { duration: 14000, build: buildPrologue },
  spots: [
    { id: 'sessel', kind: 'gift', giftId: 'tastatur' },
    { id: 'orangenbaum', kind: 'gift', giftId: 'gummistiefel' },
    { id: 'giesskanne', kind: 'gift', giftId: 'muschelkette' },
    { id: 'keksdose', kind: 'gift', giftId: 'ausstecher' },
    { id: 'tischdecke', kind: 'gift', giftId: 'espresso' },
    { id: 'kissen', kind: 'gift', giftId: 'sofortbild' },
    { id: 'laterne', kind: 'message' },
    { id: 'marder', kind: 'decoy', text: 'Der Marder hält inne, starrt dich an und klaut eine Christbaumkugel. Geschenke hat er keine – nur Unfug im Kopf.' },
    { id: 'elefantenfuss', kind: 'decoy', text: 'Der Elefantenfuß ist älter als alle Wichtel zusammen und hat schon drei Umzüge überlebt. Er raschelt nur würdevoll.' },
    { id: 'schneemann', kind: 'decoy', text: 'Der Schneemann hat dir gerade zugezwinkert. Oder war das der Glühwein?' },
    { id: 'rotkehlchen', kind: 'decoy', text: 'Das Rotkehlchen pickt seelenruhig Körner. Geschenke? Nicht sein Problem.' },
    { id: 'adventskranz', kind: 'decoy', text: 'Die erste Kerze brennt. Am Sonntag kommt die zweite dazu – Finger weg vom Wachs!' },
  ],
};
