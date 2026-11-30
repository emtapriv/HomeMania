// Tag 1 · Die Wichtelwerkstatt
// Jeder Spot ist eine <g class="spot" data-spot="…">. Beim Antippen bekommt er die Klasse "open",
// das Element mit class="reveal" (Geschenk oder Brief) erscheint.

import { WICHTEL } from '../config.js';

// Kleiner deterministischer Zufall, damit die Szene immer gleich aussieht
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);

const giftBox = (x, y, c = '#d4202a', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#sparkle)" />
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
      <circle r="38" fill="url(#sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

function planks() {
  let s = '';
  for (let x = 0; x < 1600; x += 92) {
    const shade = r(-0.06, 0.06);
    s += `<rect x="${x}" y="40" width="92" height="610" fill="#000" opacity="${0.08 + shade}" />`;
    s += `<line x1="${x}" y1="40" x2="${x}" y2="650" stroke="#2a180c" stroke-width="3" opacity=".6" />`;
    for (let k = 0; k < 2; k++) {
      const ky = r(80, 600), kx = x + r(20, 70);
      s += `<ellipse cx="${kx}" cy="${ky}" rx="${r(4, 9)}" ry="${r(2, 4)}" fill="none" stroke="#2a180c" stroke-width="1.5" opacity=".45" />`;
    }
  }
  return s;
}

function floor() {
  let s = '<rect x="0" y="640" width="1600" height="260" fill="url(#floorGrad)" />';
  for (let i = 0; i < 9; i++) {
    const y = 640 + i * i * 3.6 + i * 6;
    s += `<line x1="0" y1="${y}" x2="1600" y2="${y}" stroke="#2c1a0d" stroke-width="2" opacity=".5" />`;
  }
  for (let i = -10; i <= 26; i++) {
    const x1 = 800 + (i * 100 - 800) * 0.55, x2 = 800 + (i * 100 - 800) * 1.6;
    s += `<line x1="${x1}" y1="640" x2="${x2}" y2="900" stroke="#2c1a0d" stroke-width="1.5" opacity=".35" />`;
  }
  return s;
}

function garland() {
  const segs = [[0, 64, 400, 150, 800, 64], [800, 64, 1200, 150, 1600, 64]];
  const colors = ['#ff4d4d', '#ffd84d', '#4dd2ff', '#7dff6a', '#ff7de9'];
  let s = '';
  let n = 0;
  for (const [x0, y0, cx, cy, x1, y1] of segs) {
    s += `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="#1c4d2a" stroke-width="22" fill="none" stroke-linecap="round" />`;
    s += `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="#2f7a3e" stroke-width="12" fill="none" stroke-dasharray="3 7" stroke-linecap="round" />`;
    for (let i = 1; i < 14; i++) {
      const t = i / 14;
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
      const c = colors[n++ % colors.length];
      s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 10}" stroke="#123" stroke-width="2" />`;
      s += `<ellipse class="twinkle" style="--d:${(n * 0.37) % 2}s" cx="${x}" cy="${y + 16}" rx="5" ry="8" fill="${c}" filter="url(#glow)" />`;
    }
  }
  return s;
}

function windowScene() {
  let stars = '';
  for (let i = 0; i < 26; i++) {
    stars += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${r(120, 400)}" cy="${r(160, 300)}" r="${r(0.8, 2)}" fill="#fff" />`;
  }
  let snow = '';
  for (let i = 0; i < 45; i++) {
    snow += `<circle class="snow" style="--d:${r(0, 8).toFixed(2)}s;--t:${r(5, 10).toFixed(2)}s;--x:${r(-20, 20).toFixed(0)}px" cx="${r(118, 402)}" cy="150" r="${r(1.2, 3.2)}" fill="#fff" opacity="${r(0.6, 1)}" />`;
  }
  let pines = '';
  for (let i = 0; i < 9; i++) {
    const x = r(125, 395), y = r(345, 380), h = r(22, 46);
    pines += `<path d="M${x} ${y - h} L${x - h / 3} ${y} L${x + h / 3} ${y}Z" fill="#1d3b33" /><path d="M${x} ${y - h} L${x - h / 6} ${y - h / 2} L${x + h / 6} ${y - h / 2}Z" fill="#e9f1ff" opacity=".8"/>`;
  }
  return `
  <g id="window">
    <rect x="96" y="136" width="328" height="308" rx="8" fill="#3a2414" />
    <g clip-path="url(#winClip)">
      <rect x="118" y="158" width="284" height="264" fill="url(#skyGrad)" />
      <path class="aurora" d="M110 230 C 170 180, 250 250, 320 190 S 400 200, 420 170 L 420 210 C 380 240, 330 220, 280 250 S 160 240, 110 270Z" fill="url(#aurora)" opacity=".55" />
      ${stars}
      <circle cx="350" cy="205" r="34" fill="#fff6d5" opacity=".18" />
      <circle cx="350" cy="205" r="22" fill="#fff6d5" />
      <circle cx="343" cy="200" r="4" fill="#e8dcb0" /><circle cx="356" cy="212" r="3" fill="#e8dcb0" />
      <path d="M118 360 C 180 320, 240 350, 300 330 S 380 320, 402 335 L402 422 L118 422Z" fill="#c9d8ef" />
      <path d="M118 385 C 190 360, 260 395, 402 370 L402 422 L118 422Z" fill="#eef4ff" />
      ${pines}
      <g transform="translate(180 352)">
        <rect x="-16" y="-14" width="32" height="20" fill="#5b3a26" />
        <path d="M-22 -14 L0 -32 L22 -14Z" fill="#f4f8ff" />
        <rect class="flicker" x="-5" y="-9" width="9" height="8" fill="#ffcf5a" />
        <rect x="8" y="-34" width="5" height="12" fill="#5b3a26" />
        <circle class="smoke" cx="11" cy="-40" r="4" fill="#cfd8e6" opacity=".6" />
      </g>
      ${snow}
    </g>
    <rect x="256" y="158" width="8" height="264" fill="#4a2e1a" />
    <rect x="118" y="286" width="284" height="8" fill="#4a2e1a" />
    <path d="M118 158 q 40 6 60 40 q -40 -10 -60 10Z M402 158 q -40 6 -60 40 q 40 -10 60 10Z M118 422 q 30 -20 70 -6 q -40 -4 -70 26Z M402 422 q -30 -20 -70 -6 q 40 -4 70 26Z" fill="#ffffff" opacity=".35" filter="url(#soft)" />
    <rect x="84" y="440" width="352" height="20" rx="3" fill="#7a4a2a" />
    <rect x="84" y="456" width="352" height="6" fill="#4d2e18" />
    <!-- Kerze auf der Fensterbank -->
    <rect x="132" y="404" width="14" height="38" rx="2" fill="#f4ead4" />
    <path class="flame" d="M139 386 C 146 396, 144 404, 139 404 C 134 404, 132 396, 139 386Z" fill="#ffcf4a" filter="url(#glow)" />
    <!-- Weihnachtsstern im Topf -->
    <g transform="translate(330 440)">
      <path d="M-18 0 L-14 -26 L14 -26 L18 0Z" fill="#b5532f" />
      <g fill="#c8102e">
        <path d="M0 -40 L-30 -58 L-6 -44Z" /><path d="M0 -40 L30 -60 L6 -44Z" /><path d="M0 -40 L-24 -24 L-4 -36Z" />
        <path d="M0 -40 L26 -22 L4 -36Z" /><path d="M0 -40 L-4 -72 L4 -72Z" />
      </g>
      <circle cx="0" cy="-40" r="5" fill="#ffd34d" />
    </g>
  </g>`;
}

function curtains() {
  const curtain = (x, flip) => `
    <path d="M${x} 126 C ${x + 40 * flip} 200, ${x + 10 * flip} 300, ${x + 50 * flip} 360 C ${x + 30 * flip} 400, ${x + 60 * flip} 460, ${x + 40 * flip} 500 L ${x - 20 * flip} 500 C ${x - 10 * flip} 400, ${x - 30 * flip} 250, ${x - 20 * flip} 126Z" fill="url(#velvet)" />
    <path d="M${x} 140 C ${x + 10 * flip} 250, ${x - 5 * flip} 350, ${x + 15 * flip} 490" stroke="#5c0712" stroke-width="3" fill="none" opacity=".6" />
    <ellipse cx="${x + 28 * flip}" cy="360" rx="26" ry="8" fill="#e5b33a" />`;
  return `
    <rect x="56" y="118" width="408" height="10" rx="5" fill="#c7962a" />
    <circle cx="56" cy="123" r="10" fill="#e5b33a" /><circle cx="464" cy="123" r="10" fill="#e5b33a" />
    <g>${curtain(90, 1)}</g>`;
  // rechter Vorhang ist ein Spot (siehe unten)
}

function rightCurtainSpot() {
  const x = 430, flip = -1;
  return `
  <g class="spot" data-spot="vorhang">
    ${giftBox(392, 418, '#2b6cb0', '#fff', 0.9)}
    <g class="mover mover-curtain">
      <path d="M${x} 126 C ${x + 40 * flip} 200, ${x + 10 * flip} 300, ${x + 50 * flip} 360 C ${x + 30 * flip} 400, ${x + 60 * flip} 460, ${x + 40 * flip} 500 L ${x - 20 * flip} 500 C ${x - 10 * flip} 400, ${x - 30 * flip} 250, ${x - 20 * flip} 126Z" fill="url(#velvet)" />
      <path d="M${x} 140 C ${x + 10 * flip} 250, ${x - 5 * flip} 350, ${x + 15 * flip} 490" stroke="#5c0712" stroke-width="3" fill="none" opacity=".6" />
      <ellipse cx="${x + 28 * flip}" cy="360" rx="26" ry="8" fill="#e5b33a" />
    </g>
  </g>`;
}

function shelf() {
  let books = '';
  const cols = ['#7b2d8b', '#1f7a4d', '#2b6cb0', '#c8102e', '#e0a100', '#8b4513'];
  let bx = 660;
  for (let i = 0; i < 6; i++) {
    const w = r(14, 22), h = r(52, 72);
    books += `<rect x="${bx}" y="${196 - h}" width="${w}" height="${h}" rx="2" fill="${cols[i]}" stroke="#0004" />
              <rect x="${bx + 2}" y="${196 - h + 10}" width="${w - 4}" height="4" fill="#ffd34d" opacity=".7" />`;
    bx += w + 2;
  }
  return `
  <g id="shelf">
    <rect x="484" y="196" width="296" height="12" rx="2" fill="#7a4a2a" />
    <rect x="484" y="296" width="296" height="12" rx="2" fill="#7a4a2a" />
    <path d="M500 208 l0 20 l20 -20Z M748 208 l0 20 l20 -20Z M500 308 l0 20 l20 -20Z M748 308 l0 20 l20 -20Z" fill="#4d2e18" />
    <!-- Plätzchengläser -->
    <g transform="translate(520 196)">
      <rect x="-20" y="-56" width="40" height="56" rx="8" fill="#cfe6f5" opacity=".55" stroke="#fff8" />
      <rect x="-22" y="-62" width="44" height="10" rx="3" fill="#c8102e" />
      <circle cx="-8" cy="-14" r="8" fill="#c58a4a" /><circle cx="7" cy="-10" r="8" fill="#a8682e" /><circle cx="0" cy="-28" r="8" fill="#d9a066" />
      <path d="M-6 -30 l3 -5 l3 5 l5 1 l-4 3 l1 5 l-5 -2 l-5 2 l1 -5 l-4 -3z" fill="#fff6" />
    </g>
    <g transform="translate(570 196)">
      <rect x="-16" y="-44" width="32" height="44" rx="7" fill="#cfe6f5" opacity=".55" stroke="#fff8" />
      <rect x="-18" y="-50" width="36" height="9" rx="3" fill="#1f7a4d" />
      <path d="M-8 -10 l0 -20 M0 -8 l0 -24 M8 -10 l0 -20" stroke="#e33" stroke-width="5" stroke-linecap="round" />
      <path d="M-8 -10 l0 -20 M0 -8 l0 -24 M8 -10 l0 -20" stroke="#fff" stroke-width="5" stroke-dasharray="3 3" stroke-linecap="round" />
    </g>
    <!-- Schneekugel -->
    <g transform="translate(622 196)">
      <path d="M-18 0 L-14 -12 L14 -12 L18 0Z" fill="#5b3a26" />
      <circle cx="0" cy="-30" r="20" fill="#bfe3ff" opacity=".5" stroke="#fff" />
      <path d="M-8 -20 L0 -40 L8 -20Z" fill="#1f7a4d" />
      <circle cx="-8" cy="-34" r="1.5" fill="#fff" /><circle cx="9" cy="-26" r="1.5" fill="#fff" /><circle cx="4" cy="-44" r="1.5" fill="#fff" />
    </g>
    ${books}
    <!-- unteres Brett: Nussknacker -->
    <g transform="translate(520 296)">
      <rect x="-9" y="-26" width="18" height="26" fill="#c8102e" />
      <rect x="-8" y="-46" width="16" height="20" rx="3" fill="#f2c9a0" />
      <rect x="-10" y="-62" width="20" height="18" fill="#222" />
      <rect x="-8" y="-34" width="16" height="6" fill="#fff" />
      <rect x="-9" y="-26" width="18" height="4" fill="#ffd34d" />
    </g>
    <!-- Teddy -->
    <g transform="translate(575 296)">
      <ellipse cx="0" cy="-14" rx="16" ry="15" fill="#a0673a" />
      <circle cx="0" cy="-38" r="12" fill="#a0673a" />
      <circle cx="-10" cy="-48" r="5" fill="#a0673a" /><circle cx="10" cy="-48" r="5" fill="#a0673a" />
      <circle cx="-4" cy="-40" r="1.6" fill="#222" /><circle cx="4" cy="-40" r="1.6" fill="#222" />
      <ellipse cx="0" cy="-34" rx="4" ry="3" fill="#e5c39a" />
      <path d="M-10 -27 L10 -27 L6 -22 L-6 -22Z" fill="#c8102e" />
    </g>
    <!-- liegende Bücher -->
    <rect x="690" y="282" width="80" height="14" rx="2" fill="#2b6cb0" />
    <rect x="696" y="270" width="70" height="12" rx="2" fill="#1f7a4d" />
    <rect x="700" y="260" width="60" height="10" rx="2" fill="#e0a100" />
  </g>`;
}

function bookSpot() {
  return `
  <g class="spot" data-spot="buch">
    ${scroll(648, 238)}
    <g class="mover mover-book">
      <rect x="616" y="228" width="22" height="68" rx="2" fill="#8e1b1b" stroke="#0005" />
      <rect x="618" y="240" width="18" height="3" fill="#ffd34d" />
      <rect x="618" y="280" width="18" height="3" fill="#ffd34d" />
      <circle cx="627" cy="262" r="5" fill="#ffd34d" />
    </g>
    <rect x="642" y="234" width="18" height="62" rx="2" fill="#3d5a80" stroke="#0005" />
    <rect x="662" y="240" width="20" height="56" rx="2" fill="#6b4f2a" stroke="#0005" />
  </g>`;
}

function cuckooSpot() {
  return `
  <g class="spot" data-spot="kuckuck">
    <g transform="translate(630 0)">
      <!-- Ketten & Tannenzapfen-Gewichte -->
      <line x1="-14" y1="470" x2="-14" y2="560" stroke="#c7962a" stroke-width="2" stroke-dasharray="3 2" />
      <line x1="14" y1="470" x2="14" y2="540" stroke="#c7962a" stroke-width="2" stroke-dasharray="3 2" />
      <ellipse cx="-14" cy="572" rx="7" ry="14" fill="#6b3f1d" /><ellipse cx="14" cy="552" rx="7" ry="14" fill="#6b3f1d" />
      <g class="pendulum">
        <line x1="0" y1="470" x2="0" y2="540" stroke="#c7962a" stroke-width="3" />
        <circle cx="0" cy="546" r="11" fill="#e5b33a" stroke="#a37a1c" />
      </g>
      <path d="M-66 360 L0 312 L66 360Z" fill="#5b3216" />
      <path d="M-70 362 L0 308 L70 362" fill="none" stroke="#3a1f0d" stroke-width="8" stroke-linecap="round" />
      <rect x="-54" y="358" width="108" height="114" rx="4" fill="#8b5a2b" stroke="#5b3216" stroke-width="3" />
      <path d="M-54 472 q 27 14 54 0 q 27 14 54 0" fill="#5b3216" />
      <path d="M-40 330 l-8 -10 l8 2 l2 -10 l4 10Z M40 330 l8 -10 l-8 2 l-2 -10 l-4 10Z" fill="#1f7a4d" />
      ${giftBox(0, 334, '#c8102e', '#ffd34d', 0.75)}
      <rect x="-14" y="362" width="28" height="24" fill="#2a160a" />
      <g class="mover mover-bird">
        <ellipse cx="0" cy="378" rx="11" ry="8" fill="#f4c542" />
        <circle cx="8" cy="372" r="6" fill="#f4c542" /><path d="M13 371 l7 2 l-7 2z" fill="#e36414" /><circle cx="9" cy="370" r="1.3" fill="#222" />
      </g>
      <g class="mover mover-door"><rect x="-14" y="362" width="28" height="24" fill="#a06a35" stroke="#5b3216" /><circle cx="8" cy="374" r="2" fill="#e5b33a" /></g>
      <circle cx="0" cy="424" r="34" fill="#f6ecd5" stroke="#5b3216" stroke-width="4" />
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return `<line x1="${Math.sin(a) * 26}" y1="${424 - Math.cos(a) * 26}" x2="${Math.sin(a) * 30}" y2="${424 - Math.cos(a) * 30}" stroke="#3a1f0d" stroke-width="2" />`;
      }).join('')}
      <line x1="0" y1="424" x2="0" y2="400" stroke="#3a1f0d" stroke-width="3" stroke-linecap="round" />
      <line x1="0" y1="424" x2="16" y2="430" stroke="#3a1f0d" stroke-width="3" stroke-linecap="round" />
      <circle cx="0" cy="424" r="3" fill="#3a1f0d" />
    </g>
  </g>`;
}

function workbench() {
  return `
  <g id="bench">
    <rect x="90" y="610" width="22" height="190" fill="#5b3216" />
    <rect x="500" y="610" width="22" height="190" fill="#5b3216" />
    <rect x="90" y="740" width="432" height="14" fill="#6b3f1d" />
    <rect x="70" y="582" width="472" height="30" rx="3" fill="#9a6232" />
    <rect x="70" y="604" width="472" height="8" fill="#6b3f1d" />
    <!-- Holzspielzeug-Zug -->
    <g transform="translate(120 582)">
      <rect x="0" y="-40" width="56" height="30" rx="3" fill="#c8102e" />
      <rect x="34" y="-62" width="22" height="24" fill="#c8102e" /><rect x="30" y="-66" width="30" height="6" fill="#222" />
      <rect x="6" y="-54" width="10" height="16" fill="#222" /><rect x="2" y="-58" width="18" height="5" fill="#222" />
      <circle cx="14" cy="-8" r="9" fill="#222" /><circle cx="44" cy="-8" r="9" fill="#222" />
      <circle cx="14" cy="-8" r="3" fill="#e5b33a" /><circle cx="44" cy="-8" r="3" fill="#e5b33a" />
      <rect x="62" y="-34" width="46" height="24" rx="3" fill="#1f7a4d" /><circle cx="74" cy="-8" r="8" fill="#222" /><circle cx="98" cy="-8" r="8" fill="#222" />
      <rect x="114" y="-34" width="46" height="24" rx="3" fill="#2b6cb0" /><circle cx="126" cy="-8" r="8" fill="#222" /><circle cx="150" cy="-8" r="8" fill="#222" />
      <circle cx="118" cy="-42" r="7" fill="#e0a100" /><rect x="128" y="-48" width="14" height="14" fill="#7b2d8b" />
    </g>
    <!-- Hammer & Späne -->
    <g transform="translate(320 574) rotate(-12)"><rect x="0" y="-3" width="60" height="7" rx="2" fill="#c58a4a" /><rect x="56" y="-10" width="16" height="22" rx="2" fill="#666" /></g>
    <path d="M290 582 q 6 -10 12 0 q 6 -10 12 0 M260 584 q 5 -8 10 0" stroke="#e8c48f" stroke-width="3" fill="none" />
    <!-- dampfender Becher -->
    <g transform="translate(420 582)">
      <rect x="-12" y="-26" width="24" height="26" rx="4" fill="#f4f0e6" />
      <path d="M12 -20 q 10 0 10 8 q 0 8 -10 8" stroke="#f4f0e6" stroke-width="4" fill="none" />
      <rect x="-12" y="-18" width="24" height="5" fill="#c8102e" />
      <path class="steam" d="M-4 -32 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".5" />
      <path class="steam s2" d="M5 -32 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".5" />
    </g>
    <!-- Lampe -->
    <g transform="translate(500 582)">
      <ellipse cx="0" cy="-3" rx="16" ry="5" fill="#333" />
      <line x1="0" y1="-4" x2="-16" y2="-60" stroke="#333" stroke-width="5" />
      <line x1="-16" y1="-60" x2="-50" y2="-74" stroke="#333" stroke-width="5" />
      <path d="M-50 -74 l-22 6 l12 24Z" fill="#1f7a4d" />
      <path d="M-66 -54 L-140 30 L-20 30Z" fill="#fff3b0" opacity=".12" />
    </g>
  </g>`;
}

function drawerSpot() {
  return `
  <g class="spot" data-spot="schublade">
    <rect x="216" y="612" width="168" height="54" fill="#2a160a" />
    ${giftBox(300, 618, '#1f7a4d', '#ffd34d', 0.85)}
    <g class="mover mover-drawer">
      <rect x="216" y="612" width="168" height="50" rx="3" fill="#a86b35" stroke="#5b3216" stroke-width="3" />
      <rect x="282" y="630" width="36" height="10" rx="5" fill="#e5b33a" />
    </g>
  </g>`;
}

function rockingChair() {
  return `
  <g class="spot decoy" data-spot="katze">
    <g class="rocker">
      <path d="M600 800 Q 710 840 830 790" stroke="#5b3216" stroke-width="10" fill="none" stroke-linecap="round" />
      <rect x="640" y="700" width="10" height="100" fill="#6b3f1d" /><rect x="780" y="700" width="10" height="96" fill="#6b3f1d" />
      <rect x="760" y="520" width="14" height="200" rx="4" fill="#7a4a2a" transform="rotate(8 767 620)" />
      <rect x="800" y="520" width="14" height="200" rx="4" fill="#7a4a2a" transform="rotate(8 807 620)" />
      <path d="M752 532 Q 795 512 830 540" stroke="#7a4a2a" stroke-width="14" fill="none" stroke-linecap="round" />
      <path d="M640 650 Q 700 630 790 640" stroke="#6b3f1d" stroke-width="9" fill="none" stroke-linecap="round" />
      <rect x="642" y="648" width="8" height="40" fill="#6b3f1d" />
      <path d="M770 600 L 816 606" stroke="#7a4a2a" stroke-width="8" />
      <rect x="630" y="690" width="180" height="18" rx="6" fill="#8b5a2b" />
      <rect x="640" y="672" width="160" height="22" rx="10" fill="#c8102e" />
      <path d="M650 682 h140" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" opacity=".6" />
      <!-- schlafende Katze -->
      <g transform="translate(712 662)">
        <path d="M44 4 C 70 6, 66 -24, 40 -18" stroke="#e08a3c" stroke-width="10" fill="none" stroke-linecap="round" />
        <ellipse cx="0" cy="-6" rx="46" ry="22" fill="#e08a3c" />
        <path d="M-20 -26 q 6 12 0 30 M0 -28 q 6 12 0 30 M20 -26 q 6 12 0 30" stroke="#b5651d" stroke-width="5" fill="none" />
        <circle cx="-40" cy="-14" r="18" fill="#e08a3c" />
        <path d="M-54 -26 l4 -16 l10 10Z M-34 -30 l8 -14 l4 14Z" fill="#e08a3c" />
        <path d="M-48 -14 q 4 3 8 0 M-36 -14 q 4 3 8 0" stroke="#3a1f0d" stroke-width="2" fill="none" />
        <circle cx="-40" cy="-8" r="2" fill="#c0506a" />
      </g>
    </g>
    <g class="zzz" font-family="Georgia, serif" font-weight="bold" fill="#fff">
      <text x="660" y="620" font-size="18">z</text><text x="672" y="600" font-size="22">z</text><text x="688" y="576" font-size="28">Z</text>
    </g>
  </g>`;
}

function stonePattern() {
  let s = '';
  for (let row = 0; row < 12; row++) {
    const y = 346 + row * 28;
    const off = row % 2 ? 0 : 30;
    for (let x = 836 - off; x < 1184; x += 60) {
      const w = r(48, 58);
      s += `<rect x="${Math.max(840, x)}" y="${y}" width="${Math.min(w, 1180 - Math.max(840, x))}" height="24" rx="6" fill="hsl(${r(15, 30)} ${r(5, 15)}% ${r(38, 50)}%)" />`;
    }
  }
  return s;
}

function fireplace() {
  return `
  <g id="fireplace">
    <circle cx="1010" cy="610" r="340" fill="url(#fireGlow)" class="glow-pulse" />
    <rect x="836" y="340" width="348" height="345" fill="#4d3d35" />
    ${stonePattern()}
    <path d="M900 690 L900 500 Q 900 440 960 440 L1060 440 Q 1120 440 1120 500 L1120 690Z" fill="#170a05" />
    <path d="M910 690 L910 500 Q 910 452 962 452 L1058 452 Q 1110 452 1110 500 L1110 690Z" fill="url(#hearthGrad)" />
    <!-- Holzscheite -->
    <rect x="930" y="650" width="160" height="22" rx="11" fill="#5b3216" />
    <rect x="950" y="636" width="120" height="20" rx="10" fill="#6b3f1d" transform="rotate(-8 1010 646)" />
    <circle cx="935" cy="661" r="9" fill="#c58a4a" /><circle cx="1085" cy="661" r="9" fill="#c58a4a" />
    <g class="spot decoy" data-spot="feuer">
      <rect x="912" y="520" width="196" height="160" fill="transparent" />
      <path class="flame f1" d="M1010 520 C 1060 580, 1060 630, 1010 650 C 960 630, 960 580, 1010 520Z" fill="#ff7b1c" filter="url(#glow)" />
      <path class="flame f2" d="M970 560 C 1000 600, 1000 640, 970 652 C 940 640, 945 600, 970 560Z" fill="#ff9f1c" />
      <path class="flame f3" d="M1052 556 C 1082 600, 1080 640, 1050 652 C 1020 640, 1025 600, 1052 556Z" fill="#ff9f1c" />
      <path class="flame f4" d="M1010 570 C 1036 610, 1036 636, 1010 648 C 984 636, 984 610, 1010 570Z" fill="#ffe066" />
      <circle class="ember" cx="990" cy="600" r="2.5" fill="#ffd34d" /><circle class="ember e2" cx="1030" cy="590" r="2" fill="#ffd34d" />
      <circle class="ember e3" cx="1010" cy="610" r="2" fill="#fff0a0" />
    </g>
    <rect x="890" y="676" width="240" height="8" fill="#222" />
    <rect x="812" y="680" width="396" height="26" rx="4" fill="#6c5c54" />
    <rect x="816" y="316" width="388" height="28" rx="4" fill="#7a4a2a" />
    <rect x="816" y="338" width="388" height="8" fill="#4d2e18" />
    <!-- Girlande auf dem Kaminsims -->
    <path d="M820 318 q 40 18 80 0 q 40 18 80 0 q 40 18 80 0 q 40 18 80 0 q 40 18 80 0" stroke="#1f5e2e" stroke-width="12" fill="none" />
    ${[840, 900, 960, 1020, 1080, 1140, 1190].map(x => `<circle cx="${x}" cy="${322 + (x % 80 ? 6 : 0)}" r="4" fill="#d01c2a" />`).join('')}
    <!-- Kerzen -->
    <rect x="846" y="262" width="16" height="54" rx="2" fill="#f4ead4" />
    <path class="flame" d="M854 240 C 862 252, 860 262, 854 262 C 848 262, 846 252, 854 240Z" fill="#ffcf4a" filter="url(#glow)" />
    <rect x="1160" y="272" width="16" height="44" rx="2" fill="#f4ead4" />
    <path class="flame" d="M1168 250 C 1176 262, 1174 272, 1168 272 C 1162 272, 1160 262, 1168 250Z" fill="#ffcf4a" filter="url(#glow)" />
    <!-- Lebkuchenhaus -->
    <g transform="translate(1010 316)">
      <rect x="-30" y="-36" width="60" height="36" fill="#b87333" />
      <path d="M-38 -34 L0 -66 L38 -34Z" fill="#8b4513" />
      <path d="M-38 -34 L0 -66 L38 -34" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="4 4" stroke-linecap="round" />
      <rect x="-8" y="-22" width="16" height="22" rx="8" fill="#5b3216" />
      <rect x="-24" y="-28" width="10" height="10" fill="#ffe066" /><rect x="14" y="-28" width="10" height="10" fill="#ffe066" />
      <circle cx="-20" cy="-48" r="3" fill="#e33" /><circle cx="0" cy="-58" r="3" fill="#3c3" /><circle cx="20" cy="-48" r="3" fill="#33e" />
    </g>
    <!-- Kranz -->
    <g transform="translate(1010 168) scale(.8)">
      ${Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        return `<ellipse cx="${Math.cos(a) * 62}" cy="${Math.sin(a) * 62}" rx="26" ry="14" fill="${i % 2 ? '#1f5e2e' : '#2f7a3e'}" transform="rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * 62} ${Math.sin(a) * 62})" />`;
      }).join('')}
      ${Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.3;
        return `<circle cx="${Math.cos(a) * 64}" cy="${Math.sin(a) * 64}" r="6" fill="#d01c2a" /><circle cx="${Math.cos(a) * 64 - 2}" cy="${Math.sin(a) * 64 - 2}" r="2" fill="#fff8" />`;
      }).join('')}
      <path d="M0 52 L-30 96 L-14 92 L-8 108Z M0 52 L30 96 L14 92 L8 108Z" fill="#c8102e" />
      <path d="M0 56 C -40 30, -40 76, 0 60 C 40 76, 40 30, 0 56Z" fill="#e01b2e" />
      <circle cx="0" cy="58" r="7" fill="#b3122a" />
    </g>
  </g>`;
}

function stockings() {
  let s = '';
  WICHTEL.forEach((w, i) => {
    if (i === 3) return; // Strumpf 4 ist ein Spot
    s += stocking(868 + i * 58, w);
  });
  return s;
}

function stocking(x, w) {
  return `
  <g transform="translate(${x} 344)">
    <line x1="0" y1="-2" x2="0" y2="8" stroke="#c7962a" stroke-width="3" />
    <path d="M-14 14 L14 14 L14 62 C 14 78, 4 86, -10 86 C -26 86, -32 72, -20 64 L-14 60Z" fill="${w.hat}" stroke="#0004" />
    <rect x="-17" y="8" width="34" height="14" rx="5" fill="#f7f3ea" />
    <text x="0" y="48" text-anchor="middle" font-size="16" font-family="Georgia, serif" font-weight="bold" fill="#fff9">${w.name[0]}</text>
  </g>`;
}

function stockingSpot() {
  const w = WICHTEL[3];
  const x = 868 + 3 * 58;
  return `
  <g class="spot" data-spot="strumpf">
    ${giftBox(x, 330, '#7b2d8b', '#ffd34d', 0.7)}
    <g class="mover mover-stocking" style="transform-origin:${x}px 344px">
      <g transform="translate(${x} 344)">
        <line x1="0" y1="-2" x2="0" y2="8" stroke="#c7962a" stroke-width="3" />
        <path d="M-15 14 L15 14 L17 62 C 18 80, 4 90, -12 90 C -30 90, -34 72, -21 64 L-16 60Z" fill="${w.hat}" stroke="#0004" />
        <rect x="-18" y="8" width="36" height="14" rx="5" fill="#f7f3ea" />
        <path d="M-6 5 l-4 -9 l8 4 l4 -8 l2 10Z" fill="#ffd34d" />
        <text x="0" y="50" text-anchor="middle" font-size="16" font-family="Georgia, serif" font-weight="bold" fill="#fff9">${w.name[0]}</text>
      </g>
    </g>
  </g>`;
}

function tree() {
  const tiers = [[110, 260, 70], [180, 380, 110], [290, 510, 140], [400, 640, 168]];
  const cx = 1390;
  let s = `<rect x="1376" y="630" width="28" height="50" fill="#5b3216" />
    <path d="M1340 680 L1440 680 L1428 712 L1352 712Z" fill="#a83232" /><rect x="1336" y="674" width="108" height="10" rx="3" fill="#c7962a" />`;
  tiers.slice().reverse().forEach(([top, base, hw], i) => {
    s += `<path d="M${cx} ${top} L${cx - hw} ${base} Q ${cx} ${base + 18} ${cx + hw} ${base}Z" fill="${['#1d5a32', '#226b3a', '#1f6236', '#287a42'][i]}" />`;
    s += `<path d="M${cx} ${top + 20} L${cx - hw + 30} ${base - 6}" stroke="#14492a" stroke-width="3" opacity=".6" />`;
  });
  // Lametta
  [[230, 60], [340, 90], [460, 120], [580, 150]].forEach(([y, w]) => {
    s += `<path d="M${cx - w} ${y} Q ${cx} ${y + 34} ${cx + w} ${y - 10}" stroke="#e5b33a" stroke-width="3" fill="none" stroke-dasharray="2 4" />`;
  });
  const balls = ['#d01c2a', '#e5b33a', '#2b6cb0', '#c0c0d0', '#7b2d8b'];
  for (let i = 0; i < 30; i++) {
    const y = r(150, 620);
    const tier = tiers.find(([t, b]) => y >= t + 20 && y <= b) || tiers[3];
    const frac = (y - tier[0]) / (tier[1] - tier[0]);
    const x = cx + r(-1, 1) * tier[2] * frac * 0.85;
    const c = balls[i % balls.length];
    s += `<circle cx="${x}" cy="${y}" r="${r(6, 10)}" fill="${c}" /><circle cx="${x - 2}" cy="${y - 3}" r="2" fill="#fff9" />`;
  }
  const lights = ['#fff6a0', '#ffb3b3', '#b3e5ff', '#d4ffb3'];
  for (let i = 0; i < 40; i++) {
    const y = r(140, 630);
    const tier = tiers.find(([t, b]) => y >= t + 10 && y <= b) || tiers[3];
    const frac = (y - tier[0]) / (tier[1] - tier[0]);
    const x = cx + r(-1, 1) * tier[2] * frac * 0.9;
    s += `<circle class="twinkle" style="--d:${r(0, 2.5).toFixed(2)}s" cx="${x}" cy="${y}" r="3.5" fill="${lights[i % 4]}" filter="url(#glow)" />`;
  }
  // Stern
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 ? 12 : 28;
    return `${cx + Math.cos(a) * rad},${100 + Math.sin(a) * rad}`;
  }).join(' ');
  s += `<circle cx="${cx}" cy="100" r="46" fill="url(#sparkle)" class="star-glow" /><polygon points="${star}" fill="#ffd34d" stroke="#e0a100" stroke-width="2" />`;
  // Geschenke unter dem Baum
  s += `
    <g transform="translate(1440 700)">
      <rect x="0" y="-48" width="70" height="52" rx="3" fill="#1f7a4d" /><rect x="30" y="-48" width="10" height="52" fill="#d01c2a" />
      <rect x="-4" y="-58" width="78" height="14" rx="3" fill="#2a8f5c" /><path d="M35 -58 c -20 -20 -30 0 0 0 c 20 -20 30 0 0 0" stroke="#d01c2a" stroke-width="5" fill="none" />
    </g>`;
  return s;
}

function treeGiftSpot() {
  return `
  <g class="spot" data-spot="baum">
    ${giftBox(1318, 640, '#e0a100', '#c8102e', 0.8)}
    <g class="teaser"><path d="M1300 676 l14 -10 l6 12Z" fill="#e0a100" /><rect x="1316" y="664" width="18" height="10" rx="2" fill="#f7f3ea" transform="rotate(-20 1325 669)" /></g>
    <g class="mover mover-box">
      <rect x="1262" y="660" width="92" height="66" rx="3" fill="#c8102e" />
      <rect x="1300" y="660" width="14" height="66" fill="#ffd34d" />
      <rect x="1256" y="648" width="104" height="18" rx="3" fill="#e01b2e" />
      <path d="M1307 648 c -26 -26 -40 0 0 0 c 26 -26 40 0 0 0" stroke="#ffd34d" stroke-width="6" fill="none" />
    </g>
  </g>`;
}

function sledSpot() {
  return `
  <g class="spot" data-spot="sack">
    <path d="M1050 852 L1250 852 Q 1290 852 1280 820" stroke="#c7962a" stroke-width="8" fill="none" stroke-linecap="round" />
    <path d="M1068 852 L1076 822 M1232 852 L1226 822" stroke="#c7962a" stroke-width="6" />
    <rect x="1050" y="806" width="200" height="22" rx="6" fill="#c8102e" />
    <path d="M1060 812 h180" stroke="#ffd34d" stroke-width="2" stroke-dasharray="10 6" />
    ${giftBox(1150, 700, '#c8102e', '#fff', 0.85)}
    <g class="mover mover-sack" style="transform-origin:1150px 810px">
      <path d="M1090 810 C 1070 760, 1100 720, 1130 716 L1170 716 C 1200 720, 1230 760, 1210 810Z" fill="#a0673a" stroke="#6b3f1d" stroke-width="3" />
      <path d="M1124 718 C 1130 704, 1170 704, 1176 718" fill="#8b5a2b" />
      <path d="M1124 726 Q 1150 736 1176 726" stroke="#e5b33a" stroke-width="5" fill="none" />
      <path d="M1110 760 q 10 20 0 40 M1190 760 q -10 20 0 40" stroke="#6b3f1d" stroke-width="3" fill="none" opacity=".6" />
      <circle cx="1142" cy="708" r="10" fill="#a0673a" /><circle cx="1134" cy="700" r="4" fill="#a0673a" /><circle cx="1150" cy="700" r="4" fill="#a0673a" />
    </g>
  </g>`;
}

function rug() {
  return `
    <ellipse cx="760" cy="820" rx="360" ry="72" fill="#7a1420" />
    <ellipse cx="760" cy="820" rx="340" ry="62" fill="none" stroke="#e5b33a" stroke-width="5" stroke-dasharray="14 8" />
    <ellipse cx="760" cy="820" rx="250" ry="40" fill="#9b1c2b" />
    <ellipse cx="760" cy="820" rx="250" ry="40" fill="none" stroke="#f4ead4" stroke-width="3" stroke-dasharray="4 10" />`;
}

function moonSpot() {
  return `<g class="spot decoy" data-spot="mond"><circle cx="350" cy="205" r="30" fill="transparent" /><path class="shooting" d="M140 175 l60 22" stroke="#fff" stroke-width="3" stroke-linecap="round" /></g>`;
}

export function buildSvg() {
  seed = 7;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Die Wichtelwerkstatt">
  <defs>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2c18" /><stop offset="1" stop-color="#6e4427" /></linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a371d" /><stop offset="1" stop-color="#3a2210" /></linearGradient>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07122e" /><stop offset="1" stop-color="#2c4475" /></linearGradient>
    <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3dffb0" /><stop offset=".5" stop-color="#5ad1ff" /><stop offset="1" stop-color="#b26bff" /></linearGradient>
    <linearGradient id="velvet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d0a1a" /><stop offset=".5" stop-color="#b3122a" /><stop offset="1" stop-color="#6d0816" /></linearGradient>
    <radialGradient id="fireGlow"><stop offset="0" stop-color="#ffa53a" stop-opacity=".55" /><stop offset=".5" stop-color="#ff7b1c" stop-opacity=".15" /><stop offset="1" stop-color="#ff7b1c" stop-opacity="0" /></radialGradient>
    <radialGradient id="hearthGrad" cx=".5" cy=".9" r=".8"><stop offset="0" stop-color="#7a2a08" /><stop offset="1" stop-color="#170a05" /></radialGradient>
    <radialGradient id="sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".55" /></radialGradient>
    <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="4" /></filter>
    <clipPath id="winClip"><rect x="118" y="158" width="284" height="264" /></clipPath>
  </defs>
  <rect width="1600" height="900" fill="url(#wallGrad)" />
  ${planks()}
  <rect x="0" y="0" width="1600" height="44" fill="#2e1a0c" />
  <rect x="0" y="40" width="1600" height="8" fill="#1d1007" />
  <rect x="0" y="626" width="1600" height="18" fill="#3a2210" />
  ${floor()}
  ${rug()}
  ${windowScene()}
  ${moonSpot()}
  ${curtains()}
  ${rightCurtainSpot()}
  ${shelf()}
  ${bookSpot()}
  ${cuckooSpot()}
  ${fireplace()}
  ${stockings()}
  ${stockingSpot()}
  ${tree()}
  ${treeGiftSpot()}
  ${workbench()}
  ${drawerSpot()}
  ${rockingChair()}
  ${sledSpot()}
  ${garland()}
  <rect width="1600" height="900" fill="url(#vignette)" pointer-events="none" />
</svg>`;
}

export const DAY01 = {
  day: 1,
  title: 'Die Wichtelwerkstatt',
  intro: 'Das Kaminfeuer knistert, draußen tanzen die Nordlichter. Irgendwo in dieser Werkstatt haben die Rentiere ' +
    'heute Nacht Geschenke versteckt – und ein versiegelter Brief wartet darauf, gefunden zu werden. Schau dich genau um!',
  buildSvg,
  spots: [
    { id: 'vorhang', kind: 'gift', giftId: 'kuscheldecke' },
    { id: 'kuckuck', kind: 'gift', giftId: 'kopfhoerer' },
    { id: 'schublade', kind: 'gift', giftId: 'werkzeuggurt' },
    { id: 'strumpf', kind: 'gift', giftId: 'pralinen' },
    { id: 'baum', kind: 'gift', giftId: 'wanderstoecke' },
    { id: 'sack', kind: 'gift', giftId: 'krimi' },
    { id: 'buch', kind: 'message' },
    { id: 'katze', kind: 'decoy', text: 'Mrrrau … Die Katze blinzelt kurz und schläft weiter. Hier ist nichts.' },
    { id: 'feuer', kind: 'decoy', text: 'Knister, knaster! Das Feuer ist schön warm – aber Geschenke würden hier verbrennen.' },
    { id: 'mond', kind: 'decoy', text: 'Eine Sternschnuppe! Schnell, wünsch dir was. ✨' },
  ],
};
