// Tag 7 · Ausflug nach Island
// Polarnacht auf der Vulkaninsel: Polarlichter, ein glühender Vulkan, wilde Islandpferde, ein dampfendes
// Thermalbad, ein Torfhaus – und die Papageitaucher-Band gibt ein Ständchen am Ufer.

let seed = 707;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

// Päckchen im Islandpulli-Look: blau mit weißem Rundpassen-Muster und roter Kordel
const parcel = (x, y, s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="36" fill="url(#d07sparkle)" />
      <rect x="-19" y="-13" width="38" height="29" rx="2" fill="#2c4a7a" stroke="#14243f" />
      <path d="M-19 -2 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l3 -4" stroke="#f4efe4" stroke-width="2.4" fill="none" />
      <path d="M-19 6 h38" stroke="#f4efe4" stroke-width="1.6" stroke-dasharray="2 3" />
      <rect x="-22" y="-19" width="44" height="9" rx="2" fill="#f4efe4" stroke="#14243f" />
      <path d="M-20 -14.5 h40" stroke="#2c4a7a" stroke-width="2" stroke-dasharray="3 2" />
      <rect x="-3" y="-19" width="6" height="35" fill="#c8102e" />
      <path d="M0 -19 C -14 -33 -22 -21 0 -19 C 14 -33 22 -21 0 -19" fill="none" stroke="#c8102e" stroke-width="3" />
      <path class="glint" d="M-26 -30 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3z" fill="#fff" />
    </g>
  </g>`;

// Ein Zipfel Strickpapier mit roter Kordel – das verräterische Detail
const peek = (x, y, rot = 0) => `
  <g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M-9 0 L9 0 L6 -9 L-6 -8Z" fill="#2c4a7a" stroke="#14243f" stroke-width=".8" />
    <path d="M-7 -4 l3 -3 l3 3 l3 -3 l3 3" stroke="#f4efe4" stroke-width="1.4" fill="none" />
    <path d="M0 0 L0 -8.5" stroke="#c8102e" stroke-width="2.4" />
  </g>`;

const letter = (x, y) => `
  <g class="reveal" transform="translate(${x} ${y})">
    <g class="reveal-inner">
      <circle r="38" fill="url(#d07sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

// ─────────── Himmel ───────────
function sky() {
  let s = '<rect width="1600" height="900" fill="url(#d07sky)" />';
  for (let i = 0; i < 110; i++) {
    const big = i % 11 === 0;
    s += `<circle class="${i % 3 ? 'twinkle' : ''}" style="--d:${f(r(0, 3))}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 400))}" r="${f(big ? r(1.8, 2.6) : r(0.6, 1.5))}" fill="#fff" opacity="${f(r(0.45, 1))}" />`;
  }
  // Polarlichter in drei Schleiern
  s += `
  <g filter="url(#d07blur)" opacity=".9">
    <g class="aurora">
      <path d="M-80 210 C 180 90, 420 260, 700 150 S 1180 40, 1700 170" stroke="url(#d07auroraG)" stroke-width="70" fill="none" />
    </g>
    <g class="aurora" style="animation-duration:12s;animation-delay:-4s">
      <path d="M-80 120 C 260 40, 520 170, 820 80 S 1300 10, 1700 90" stroke="#7af7c4" stroke-width="34" fill="none" opacity=".55" />
    </g>
    <g class="aurora" style="animation-duration:15s;animation-delay:-8s">
      <path d="M200 300 C 480 200, 760 320, 1040 230 S 1420 150, 1700 240" stroke="#b483ff" stroke-width="44" fill="none" opacity=".45" />
    </g>
  </g>
  <g opacity=".35" filter="url(#d07blur)">
    ${Array.from({ length: 26 }, (_, i) => { const x = 40 + i * 62; return `<path class="twinkle" style="--d:${f(i * 0.27)}s" d="M${x} ${f(60 + 40 * Math.sin(i * 0.7))} l0 ${f(110 + 40 * Math.cos(i))}" stroke="#9dffcf" stroke-width="8" />`; }).join('')}
  </g>`;
  // ein fliegender Papageitaucher
  s += `
  <g class="d07-fly">
    <g transform="translate(0 160)">
      <g class="d07-flap">
        <ellipse cx="0" cy="0" rx="13" ry="7" fill="#1a1a22" />
        <circle cx="12" cy="-3" r="6" fill="#1a1a22" />
        <circle cx="13" cy="-3" r="3.5" fill="#f2f2f2" />
        <path d="M17 -4 l8 2 l-8 3z" fill="#ff7a1a" />
        <path d="M-4 -2 l-6 -14 l12 10z" fill="#2a2a33" />
      </g>
    </g>
  </g>`;
  return s;
}

// ─────────── Berge und Vulkan ───────────
function mountains() {
  return `
  <path d="M0 480 L90 400 L170 440 L260 360 L360 430 L460 380 L560 450 L660 400 L760 470 L860 420 L960 490 L1600 470 L1600 560 L0 560Z" fill="#2d3c66" />
  <path d="M90 400 L120 420 L140 415 L170 440 L150 425 L120 430Z M260 360 L300 395 L280 392 L262 405 L240 385Z M460 380 L500 410 L470 404 L445 398Z M660 400 L700 430 L670 425 L645 418Z M860 420 L895 447 L860 440 L840 436Z" fill="#dfe8fb" opacity=".9" />
  <path d="M0 520 L140 470 L300 510 L480 468 L640 515 L820 480 L1000 530 L1600 520 L1600 600 L0 600Z" fill="#3f5487" />`;
}

function volcano() {
  let s = `
  <path d="M860 600 C 990 480, 1110 330, 1170 262 L1290 262 C 1350 330, 1470 470, 1600 560 L1600 640 L860 640Z" fill="url(#d07rock)" />
  <!-- Schneefelder -->
  <path d="M1170 262 L1200 300 L1215 286 L1238 312 L1258 288 L1275 305 L1290 262Z" fill="#eaf1ff" opacity=".9" />
  <path d="M1000 480 C 1040 460, 1060 470, 1090 440 C 1080 480, 1040 500, 990 500Z" fill="#eaf1ff" opacity=".85" />
  <path d="M1400 420 C 1440 430, 1470 460, 1520 480 C 1480 490, 1440 470, 1400 450Z" fill="#eaf1ff" opacity=".85" />
  <!-- Krater -->
  <ellipse cx="1230" cy="262" rx="62" ry="12" fill="url(#d07lavaGlow)" class="glow-pulse" />
  <ellipse cx="1230" cy="262" rx="140" ry="70" fill="url(#d07craterHalo)" class="glow-pulse" pointer-events="none" />
  <!-- Lavaströme -->
  <path class="d07-lava" d="M1210 268 C 1200 300, 1180 330, 1176 370 C 1172 410, 1150 440, 1140 480" stroke="#ff7a1a" stroke-width="7" fill="none" filter="url(#d07glow)" />
  <path class="d07-lava" style="animation-delay:-1.3s" d="M1250 268 C 1262 310, 1290 340, 1300 380 C 1310 420, 1340 450, 1352 500" stroke="#ffb02e" stroke-width="5" fill="none" filter="url(#d07glow)" />
  <path class="d07-lava" style="animation-delay:-.6s" d="M1230 268 C 1232 300, 1222 320, 1228 350" stroke="#ff5a1a" stroke-width="4" fill="none" filter="url(#d07glow)" />`;
  // Glutfunken
  for (let i = 0; i < 8; i++) {
    s += `<g transform="translate(${f(1200 + r(0, 60))} 258)"><circle class="ember e${(i % 3) + 1}" style="animation-delay:${f(r(0, 2.4))}s" r="${f(r(2, 3.6))}" fill="${i % 2 ? '#ffd24a' : '#ff6a1a'}" /></g>`;
  }
  // Rauchsäule
  for (let i = 0; i < 9; i++) {
    s += `<g transform="translate(${f(1200 + r(0, 60))} ${f(240 - i * 16)})"><circle class="smoke" style="animation-delay:${f(-i * 0.45)}s;animation-duration:${f(r(4, 6))}s" r="${f(14 + i * 3)}" fill="#5b5a6e" opacity=".55" /></g>`;
  }
  return s;
}

// Geschenk im Vulkan: eine glühende Lavagrotte, verschlossen mit einem Basaltbrocken
function volcanoSpot() {
  return `
  <g class="spot" data-spot="vulkan">
    <rect x="1186" y="352" width="104" height="92" fill="transparent" />
    <path d="M1200 438 C 1200 390, 1216 368, 1240 368 C 1264 368, 1280 390, 1280 438Z" fill="#1a0c08" />
    <path d="M1208 438 C 1208 398, 1222 378, 1240 378 C 1258 378, 1272 398, 1272 438Z" fill="url(#d07caveGlow)" class="glow-pulse" />
    ${parcel(1240, 414, 0.85)}
    <g class="mover mover-d07boulder">
      <path d="M1206 440 C 1200 410, 1214 388, 1242 386 C 1270 386, 1282 408, 1278 440Z" fill="#2a2630" stroke="#120e14" stroke-width="2" />
      <path d="M1220 404 l14 6 l10 -8 M1250 420 l12 4 M1214 428 l10 -4" stroke="#4a4552" stroke-width="2" fill="none" />
      <path d="M1222 392 C 1236 384, 1256 384, 1266 394" stroke="#eaf1ff" stroke-width="5" fill="none" stroke-linecap="round" />
    </g>
    ${peek(1279, 432, 70)}
  </g>`;
}

// ─────────── Boden ───────────
function ground() {
  let s = `
  <path d="M0 560 C 260 540, 520 580, 860 590 C 1100 596, 1350 600, 1600 610 L1600 900 L0 900Z" fill="url(#d07snow)" />`;
  // Lavafeld-Brocken mit Moos und Schnee
  for (let i = 0; i < 26; i++) {
    const x = r(20, 1580), y = r(600, 880);
    if (x > 980 && x < 1500 && y > 650 && y < 820) continue; // Thermalbad frei lassen
    if (x > 560 && x < 920 && y > 720) continue; // Bühne frei
    const w = r(16, 40);
    s += `<g transform="translate(${f(x)} ${f(y)})"><path d="M${f(-w)} 0 C ${f(-w)} -12, ${f(-w / 2)} -${f(w * 0.6)}, 0 -${f(w * 0.6)} C ${f(w / 2)} -${f(w * 0.6)}, ${f(w)} -12, ${f(w)} 0Z" fill="#26232c" />
      <path d="M${f(-w * 0.6)} -${f(w * 0.4)} C ${f(-w / 3)} -${f(w * 0.62)}, ${f(w / 3)} -${f(w * 0.62)}, ${f(w * 0.6)} -${f(w * 0.4)}" stroke="#f2f6ff" stroke-width="5" fill="none" stroke-linecap="round" />
      <ellipse cx="${f(-w * 0.5)}" cy="-3" rx="${f(w * 0.3)}" ry="3" fill="#6f8f4a" opacity=".7" /></g>`;
  }
  // Glitzer im Schnee
  for (let i = 0; i < 40; i++) {
    s += `<circle class="twinkle" style="--d:${f(r(0, 2))}s" cx="${f(r(0, 1600))}" cy="${f(r(610, 890))}" r="1.4" fill="#fff" />`;
  }
  return s;
}

// ─────────── Meer mit Flaschenpost (unten links) ───────────
function sea() {
  let s = `
  <path d="M0 740 C 120 730, 280 760, 420 770 C 480 775, 520 800, 540 900 L0 900Z" fill="url(#d07sea)" />
  <path d="M0 740 C 120 730, 280 760, 420 770 C 480 775, 520 800, 540 900" stroke="#eaf6ff" stroke-width="4" fill="none" opacity=".7" />`;
  for (let i = 0; i < 6; i++) {
    const y = 778 + i * 20, w = 420 - i * 12;
    s += `<g class="d07-wave" style="animation-delay:${f(-i * 0.8)}s"><path d="M${f(-20 + i * 14)} ${y} q 20 -8 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" stroke="#bfe6ff" stroke-width="2" fill="none" opacity="${f(0.5 - i * 0.05)}" stroke-dasharray="${f(w / 6)} 30" /></g>`;
  }
  // Eisschollen
  s += `<path d="M60 820 l40 -6 l26 6 l-12 8 l-50 2z" fill="#eef6ff" opacity=".9" />
        <path d="M400 860 l30 -4 l20 6 l-30 6z" fill="#eef6ff" opacity=".8" />`;
  return s;
}

function bottleSpot() {
  return `
  <g class="spot" data-spot="flasche">
    <rect x="238" y="762" width="110" height="62" fill="transparent" />
    <g transform="translate(292 796)">
      <g class="d07-bob">
        <g transform="rotate(-14)">
          <rect x="-30" y="-11" width="46" height="22" rx="9" fill="#6fb08a" opacity=".85" stroke="#2f5a40" />
          <rect x="16" y="-5" width="14" height="10" rx="2" fill="#6fb08a" opacity=".85" stroke="#2f5a40" />
          <rect x="28" y="-4" width="7" height="8" rx="1.5" fill="#a87a48" />
          <rect x="-22" y="-6" width="30" height="12" rx="3" fill="#f3e3bf" />
          <path d="M-10 -6 v12" stroke="#b3122a" stroke-width="2" />
          <path d="M-24 -8 q 10 -4 22 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6" />
        </g>
      </g>
    </g>
    <path d="M250 812 q 20 -6 40 0 t 40 0" stroke="#eaf6ff" stroke-width="2" fill="none" opacity=".7" />
    ${letter(292, 790)}
  </g>`;
}

// ─────────── Torfhaus ───────────
function turfHouse() {
  return `
  <g>
    <ellipse cx="470" cy="548" rx="170" ry="18" fill="#000" opacity=".2" />
    <!-- Grassodenwall mit Schneedecke -->
    <path d="M318 548 C 320 500, 340 470, 360 452 L590 452 C 610 470, 626 500, 628 548Z" fill="#5a6b3a" />
    <path d="M330 470 C 360 430, 400 420, 470 420 C 540 420, 590 430, 618 470 C 600 466, 560 450, 470 448 C 380 450, 350 462, 330 470Z" fill="#f2f6ff" />
    <path d="M318 548 C 320 520, 326 506, 338 494" stroke="#7d8f4c" stroke-width="6" fill="none" />
    <!-- Zwei Giebelfronten -->
    <g>
      <path d="M368 548 L368 482 L414 444 L460 482 L460 548Z" fill="#7a1f1a" stroke="#3a0f0c" stroke-width="2" />
      <path d="M362 484 L414 440 L466 484" stroke="#f2f6ff" stroke-width="7" fill="none" stroke-linecap="round" />
      ${[378, 390, 402, 426, 438, 450].map(x => `<path d="M${x} 486 V548" stroke="#3a0f0c" stroke-width="1" opacity=".5" />`).join('')}
      <rect x="404" y="456" width="20" height="16" fill="#ffd27a" class="glow-pulse" />
      <path d="M414 456 v16 M404 464 h20" stroke="#3a0f0c" stroke-width="2" />
    </g>
    <g>
      <path d="M476 548 L476 482 L522 444 L568 482 L568 548Z" fill="#efe9da" stroke="#5a5040" stroke-width="2" />
      <path d="M470 484 L522 440 L574 484" stroke="#f2f6ff" stroke-width="7" fill="none" stroke-linecap="round" />
      <rect x="490" y="496" width="22" height="20" fill="#ffd27a" class="glow-pulse" />
      <rect x="532" y="496" width="22" height="20" fill="#ffd27a" class="glow-pulse" style="animation-delay:-1s" />
      <path d="M501 496 v20 M490 506 h22 M543 496 v20 M532 506 h22" stroke="#5a5040" stroke-width="2" />
      <rect x="510" y="526" width="26" height="22" fill="#3a6a8a" stroke="#1d3a4d" />
    </g>
    <!-- Schornstein mit Rauch -->
    <rect x="568" y="410" width="16" height="30" fill="#4a4040" />
    <path d="M566 410 h20" stroke="#f2f6ff" stroke-width="5" stroke-linecap="round" />
    ${[0, 1, 2].map(i => `<g transform="translate(576 ${400 - i * 14})"><circle class="smoke" style="animation-delay:${f(-i * 1.3)}s" r="${8 + i * 3}" fill="#c9cfe0" opacity=".5" /></g>`).join('')}
    <!-- Holzstapel -->
    ${[0, 1, 2].map(i => `<circle cx="${590 + i * 11}" cy="540" r="6" fill="#8a5a30" stroke="#4a2a10" /><circle cx="${595 + i * 11}" cy="530" r="6" fill="#8a5a30" stroke="#4a2a10" />`).join('')}
    <path d="M582 524 h44" stroke="#f2f6ff" stroke-width="4" stroke-linecap="round" />
  </g>`;
}

// Geschenk im Torfhaus: hinter der roten Tür
function doorSpot() {
  return `
  <g class="spot" data-spot="torfhaus">
    <rect x="384" y="490" width="62" height="64" fill="transparent" />
    <rect x="396" y="500" width="36" height="48" fill="#2a1408" />
    <rect x="396" y="500" width="36" height="48" fill="url(#d07doorGlow)" />
    ${parcel(414, 526, 0.72)}
    <g class="mover mover-d07door">
      <rect x="396" y="500" width="36" height="48" fill="#a8281f" stroke="#3a0f0c" stroke-width="2" />
      <path d="M402 506 h24 v16 h-24z M402 528 h24 v16 h-24z" fill="none" stroke="#5a140f" stroke-width="1.5" />
      <circle cx="426" cy="526" r="2.2" fill="#e8c34a" />
      <!-- Kranz -->
      <circle cx="414" cy="514" r="7" fill="none" stroke="#2f6b3a" stroke-width="3.4" />
      <circle cx="414" cy="507" r="1.6" fill="#c8102e" />
    </g>
    ${peek(437, 548, 0)}
  </g>`;
}

// ─────────── Birken ───────────
function birch(x, base, h, lean = 0) {
  let marks = '';
  for (let y = base - 20; y > base - h + 20; y -= r(16, 28)) marks += `<path d="M${f(x - 5 + lean * (base - y) / h)} ${f(y)} h${f(r(4, 8))}" stroke="#222" stroke-width="2.4" />`;
  const top = [x + lean, base - h];
  const br = [0.45, 0.6, 0.75, 0.85].map((t, i) => {
    const bx = x + lean * t, by = base - h * t, dir = i % 2 ? 1 : -1;
    return `<path d="M${f(bx)} ${f(by)} q ${dir * 30} -20 ${dir * 54} -44" stroke="#efece4" stroke-width="3" fill="none" />
      <path d="M${f(bx + dir * 30)} ${f(by - 22)} q ${dir * 8} -4 ${dir * 18} -2" stroke="#efece4" stroke-width="2" fill="none" />
      <path d="M${f(bx + dir * 34)} ${f(by - 30)} q ${dir * 10} -6 ${dir * 20} -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" />`;
  }).join('');
  return `
  <g>
    <path d="M${x - 7} ${base} L${f(top[0] - 2)} ${f(top[1])} L${f(top[0] + 2)} ${f(top[1])} L${x + 7} ${base}Z" fill="#efece4" stroke="#b9b2a2" stroke-width="1" />
    ${marks}
    ${br}
  </g>`;
}

function birches() {
  return `
    ${birch(150, 650, 270, -14)}
    ${birch(232, 640, 300, 8)}
    ${birch(306, 655, 240, 18)}
    <ellipse cx="230" cy="655" rx="140" ry="14" fill="#c9d8f0" opacity=".6" />`;
}

// Geschenk hinter den Bäumen: eine Schneewehe zwischen den Stämmen
function birchSpot() {
  return `
  <g class="spot" data-spot="birken">
    <rect x="166" y="594" width="110" height="70" fill="transparent" />
    ${parcel(222, 628, 0.8)}
    <g class="mover mover-d07drift">
      <path d="M168 660 C 170 630, 196 610, 222 612 C 252 612, 276 632, 276 660Z" fill="#f4f8ff" stroke="#c9d8f0" stroke-width="2" />
      <path d="M186 640 q 18 -12 40 -6" stroke="#c9d8f0" stroke-width="2" fill="none" />
      <circle class="twinkle" cx="250" cy="636" r="2" fill="#fff" />
    </g>
    ${peek(212, 614, -8)}
  </g>`;
}

// ─────────── Islandpferde ───────────
// Ein stämmiges Islandpferd mit Wuschelmähne (Blickrichtung rechts), Hufe bei y=0
function horse(coat, mane, dark) {
  return `
    <ellipse cx="0" cy="2" rx="80" ry="10" fill="#000" opacity=".2" />
    <!-- Beine hinten -->
    <path d="M-50 -60 L-56 -4 L-44 -4 L-38 -58Z M28 -58 L26 -4 L38 -4 L42 -58Z" fill="${dark}" />
    <!-- Schweif -->
    <g transform="translate(-62 -88)"><g class="d07-tail"><path d="M0 0 C -24 10, -26 40, -18 70 C -10 60, -6 50, -4 30 C -2 46, 2 58, 4 64 C 6 40, 8 20, 0 0Z" fill="${mane}" /></g></g>
    <!-- Körper -->
    <ellipse cx="-6" cy="-84" rx="66" ry="36" fill="${coat}" />
    <path d="M-60 -90 C -40 -114, 30 -116, 52 -96" stroke="#fff" stroke-width="3" fill="none" opacity=".25" />
    <!-- Beine vorn -->
    <path d="M-32 -60 L-34 -4 L-22 -4 L-20 -60Z M40 -60 L46 -4 L58 -4 L54 -62Z" fill="${coat}" />
    <path d="M-36 -6 h16 v6 h-16z M-58 -6 h16 v6 h-16z M24 -6 h16 v6 h-16z M44 -6 h16 v6 h-16z" fill="#2a2018" />
    <path d="M-34 -20 h14 M44 -20 h14" stroke="${mane}" stroke-width="7" opacity=".6" />
    <!-- Hals und Kopf -->
    <path d="M36 -100 C 50 -130, 62 -150, 80 -158 C 96 -160, 116 -140, 122 -124 C 126 -114, 118 -108, 108 -112 C 96 -116, 86 -120, 78 -112 C 70 -100, 62 -80, 50 -70Z" fill="${coat}" />
    <ellipse cx="118" cy="-120" rx="9" ry="7" fill="${dark}" opacity=".6" />
    <circle cx="96" cy="-142" r="3.4" fill="#111" /><circle cx="97" cy="-143" r="1" fill="#fff" />
    <path d="M76 -160 l2 -14 l8 12z" fill="${coat}" stroke="${dark}" />
    <!-- Wuschelmähne -->
    <g transform="translate(74 -158)"><g class="d07-mane">
      <path d="M0 0 C 14 -6, 22 4, 14 10 C 20 16, 12 24, 2 20 C -2 30, -14 34, -18 26 C -24 36, -36 38, -38 30 C -44 40, -56 40, -54 32 C -60 34, -64 22, -50 18 C -40 8, -20 -2, 0 0Z" fill="${mane}" />
    </g></g>`;
}

function horses() {
  return `
  <g transform="translate(640 640)">${horse('#8a5a32', '#f0dfae', '#4a2e18')}</g>
  <g transform="translate(870 690) scale(-1 1)">${horse('#d9d4cc', '#5a5550', '#8d8780')}</g>`;
}

// Pferd 1 (braun, schaut nach rechts): Satteltasche am Sattel
function saddleSpot() {
  return `
  <g class="spot" data-spot="sattel">
    <rect x="594" y="508" width="92" height="88" fill="transparent" />
    <!-- Sattel -->
    <path d="M598 526 C 612 508, 660 506, 676 524 C 664 532, 612 534, 598 526Z" fill="#3a1f10" />
    <path d="M598 526 L604 534 L670 534 L676 524" fill="#5a2f18" />
    <rect x="600" y="530" width="76" height="10" fill="#c8102e" />
    <path d="M600 535 h76" stroke="#fff" stroke-width="2" stroke-dasharray="4 3" />
    ${parcel(640, 560, 0.78)}
    <!-- Satteltasche -->
    <rect x="616" y="542" width="48" height="42" rx="6" fill="#6b3a1c" stroke="#3a1f10" stroke-width="2" />
    <g class="mover mover-d07flap">
      <path d="M614 540 h52 v18 q -26 12 -52 0z" fill="#7d4622" stroke="#3a1f10" stroke-width="2" />
      <rect x="636" y="552" width="8" height="8" rx="1" fill="#e8c34a" />
    </g>
    ${peek(664, 584, 30)}
  </g>`;
}

// Pferd 2 (grau, schaut nach links): Gepäckrolle hinter dem Sattel
function blanketSpot() {
  return `
  <g class="spot" data-spot="decke">
    <rect x="846" y="552" width="104" height="80" fill="transparent" />
    <!-- Satteldecke im Pullimuster -->
    <path d="M852 572 h82 v34 h-82z" fill="#2c4a7a" stroke="#14243f" stroke-width="2" />
    <path d="M852 584 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6" stroke="#f4efe4" stroke-width="2.4" fill="none" />
    <path d="M852 598 h82" stroke="#f4efe4" stroke-width="2" stroke-dasharray="3 3" />
    <path d="M862 572 C 874 556, 912 554, 926 572Z" fill="#3a1f10" />
    ${parcel(908, 586, 0.78)}
    <!-- aufgerollte Wolldecke als Gepäckrolle -->
    <g class="mover mover-d07roll">
      <rect x="884" y="560" width="52" height="24" rx="12" fill="#c8102e" stroke="#6a0a18" stroke-width="2" />
      <path d="M894 560 v24 M926 560 v24" stroke="#3a1f10" stroke-width="3" />
      <ellipse cx="936" cy="572" rx="6" ry="12" fill="#e04a5a" stroke="#6a0a18" stroke-width="1.5" />
      <path d="M936 566 q -4 6 0 12" stroke="#6a0a18" fill="none" />
    </g>
    ${peek(884, 586, -40)}
  </g>`;
}

// ─────────── Schaf (Ablenkung) ───────────
function sheepSpot() {
  const puffs = [[0, 0], [14, -4], [28, 0], [8, 10], [22, 10], [-6, 8], [34, 8]];
  return `
  <g class="spot decoy" data-spot="schaf">
    <rect x="452" y="588" width="96" height="74" fill="transparent" />
    <g transform="translate(478 630)">
      <rect x="2" y="12" width="5" height="20" fill="#2a2a2a" /><rect x="28" y="12" width="5" height="20" fill="#2a2a2a" />
      ${puffs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#f3efe6" stroke="#d8d0c0" />`).join('')}
      <g class="d07-chew">
        <ellipse cx="48" cy="-6" rx="11" ry="9" fill="#3a3230" />
        <path d="M40 -12 l-8 -6 M52 -13 l6 -7" stroke="#3a3230" stroke-width="4" stroke-linecap="round" />
        <circle cx="51" cy="-8" r="1.8" fill="#fff" />
        <path d="M44 -1 q 4 3 8 0" stroke="#111" stroke-width="1.4" fill="none" />
        <path d="M54 0 l10 4" stroke="#d8c060" stroke-width="2" />
      </g>
    </g>
  </g>`;
}

// ─────────── Geysir (Ablenkung) ───────────
function geyserSpot() {
  return `
  <g class="spot decoy" data-spot="geysir">
    <rect x="956" y="480" width="80" height="140" fill="transparent" />
    <ellipse cx="996" cy="612" rx="40" ry="10" fill="#8fb8c8" stroke="#5a7a88" stroke-width="2" />
    <ellipse cx="996" cy="610" rx="12" ry="4" fill="#3a6a80" />
    <g transform="translate(996 610)">
      <g class="d07-geyser">
        <path d="M-10 0 C -14 -40, -8 -90, 0 -118 C 8 -90, 14 -40, 10 0Z" fill="#dff4ff" opacity=".85" />
        <circle cx="-8" cy="-110" r="10" fill="#f2fbff" opacity=".8" />
        <circle cx="8" cy="-116" r="12" fill="#f2fbff" opacity=".8" />
      </g>
    </g>
    <g transform="translate(990 590)"><path class="steam" d="M0 0 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" /></g>
    <g transform="translate(1004 592)"><path class="steam s2" d="M0 0 q 6 -10 0 -20 q -6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" /></g>
  </g>`;
}

// ─────────── Thermalbad ───────────
function lagoon() {
  let s = `
  <ellipse cx="1240" cy="742" rx="250" ry="78" fill="#1e1c24" />
  <ellipse cx="1240" cy="740" rx="232" ry="66" fill="url(#d07lagoon)" />
  <ellipse cx="1200" cy="726" rx="150" ry="26" fill="#e9fbff" opacity=".25" />`;
  // Lavasteine am Rand
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, x = 1240 + Math.cos(a) * 240, y = 742 + Math.sin(a) * 74;
    if (x > 1360 && y < 720) continue; // Platz für das Handtuch
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r(14, 24))}" ry="${f(r(8, 13))}" fill="#29262e" stroke="#141218" />`;
    if (y < 742) s += `<path d="M${f(x - 10)} ${f(y - 7)} q 10 -5 20 0" stroke="#f2f6ff" stroke-width="4" fill="none" stroke-linecap="round" />`;
  }
  // Schneemann genießt das warme Wasser
  s += `
  <g transform="translate(1150 742)">
    <g class="d07-float">
      <circle cx="0" cy="-12" r="22" fill="#f8fbff" stroke="#c9d8f0" />
      <circle cx="-7" cy="-16" r="2.4" fill="#222" /><circle cx="7" cy="-16" r="2.4" fill="#222" />
      <path d="M0 -10 l14 3 l-14 3z" fill="#ff7a1a" />
      <path d="M-8 -3 q 8 5 16 0" stroke="#222" stroke-width="2" fill="none" />
      <path d="M-24 -30 C -16 -44, 16 -44, 24 -30Z" fill="#ffe08a" />
      <path d="M-22 -31 h44" stroke="#e8a83a" stroke-width="3" />
      <ellipse cx="0" cy="8" rx="34" ry="8" fill="#7fd6e0" opacity=".7" />
    </g>
  </g>
  <!-- Temperaturschild -->
  <g transform="translate(1030 650)">
    <rect x="-2" y="0" width="4" height="40" fill="#6b4422" />
    <rect x="-34" y="-22" width="68" height="24" rx="3" fill="#efe2c4" stroke="#6b4422" />
    <text x="0" y="-6" text-anchor="middle" font-size="12" font-family="Georgia, serif" fill="#3a2a1a">38 °C ♨</text>
  </g>`;
  // Dampfschwaden
  for (let i = 0; i < 14; i++) {
    const x = r(1040, 1440), y = r(700, 770);
    s += `<g transform="translate(${f(x)} ${f(y)})"><path class="steam${i % 2 ? ' s2' : ''}" style="animation-duration:${f(r(2.4, 4))}s" d="M0 0 q ${i % 2 ? -8 : 8} -14 0 -28 q ${i % 2 ? 8 : -8} -14 0 -28" stroke="#fff" stroke-width="${f(r(3, 6))}" fill="none" stroke-linecap="round" /></g>`;
  }
  return s;
}

// Geschenk im Thermalbad: unter einem Handtuch auf dem warmen Lavastein
function towelSpot() {
  return `
  <g class="spot" data-spot="lagune">
    <rect x="1370" y="642" width="98" height="80" fill="transparent" />
    <path d="M1374 718 C 1372 680, 1396 664, 1420 664 C 1446 664, 1466 684, 1464 718Z" fill="#29262e" stroke="#141218" stroke-width="2" />
    ${parcel(1420, 682, 0.78)}
    <g class="mover mover-d07towel">
      <path d="M1384 700 C 1388 674, 1404 666, 1420 666 C 1440 666, 1456 678, 1458 702 L1450 712 L1392 712Z" fill="#f2f2f2" stroke="#b8c0c8" stroke-width="2" />
      <path d="M1390 704 h64 M1390 710 h62" stroke="#3a8ad0" stroke-width="3" />
      <path d="M1402 684 q 18 -8 40 0" stroke="#d8dde2" stroke-width="2" fill="none" />
    </g>
    ${peek(1460, 712, 40)}
  </g>`;
}

// ─────────── Die Papageitaucher-Band ───────────
function puffin(x, y, s = 1, extra = '', i = 0) {
  return `
  <g transform="translate(${x} ${y}) scale(${s})">
    <g class="d07-bob2" style="animation-delay:${f(-i * 0.35)}s">
      <ellipse cx="-6" cy="-2" rx="7" ry="3" fill="#ff7a1a" /><ellipse cx="6" cy="-2" rx="7" ry="3" fill="#ff7a1a" />
      <ellipse cx="0" cy="-26" rx="17" ry="24" fill="#1a1a22" />
      <ellipse cx="0" cy="-20" rx="11" ry="17" fill="#f6f4ee" />
      <circle cx="0" cy="-54" r="14" fill="#1a1a22" />
      <ellipse cx="0" cy="-53" rx="10" ry="9" fill="#f0eee8" />
      <circle cx="-4" cy="-56" r="2.2" fill="#111" /><circle cx="4" cy="-56" r="2.2" fill="#111" />
      <path d="M-7 -57 l-5 3 M7 -57 l5 3" stroke="#555" stroke-width="1.6" />
      <path d="M-9 -52 Q0 -56 9 -52 L6 -33 Q0 -30 -6 -33Z" fill="#ff5a1a" stroke="#a8300a" stroke-width=".8" />
      <path d="M-9 -52 Q0 -56 9 -52 L8 -47 Q0 -50 -8 -47Z" fill="#4a5a6e" />
      <path d="M-7 -44 Q0 -46.5 7 -44 M-6 -39 Q0 -41 6 -39" stroke="#ffd24a" stroke-width="1.6" fill="none" />
      <circle cx="-4" cy="-56" r="3.6" fill="none" stroke="#e8503a" stroke-width="1.2" /><circle cx="4" cy="-56" r="3.6" fill="none" stroke="#e8503a" stroke-width="1.2" />
      <path d="M-15 -36 C -24 -28, -22 -16, -14 -12" fill="#1a1a22" />
      ${extra}
    </g>
  </g>`;
}

function bandStage() {
  return `
  <!-- Felsbühne -->
  <path d="M590 790 C 600 760, 640 748, 720 746 C 800 744, 880 752, 912 786 L920 812 L580 812Z" fill="#2a2730" stroke="#141218" stroke-width="2" />
  <path d="M600 768 C 650 750, 820 748, 900 772" stroke="#f2f6ff" stroke-width="6" fill="none" stroke-linecap="round" />
  <!-- Bandschild -->
  <g transform="translate(940 720)">
    <rect x="-2" y="0" width="5" height="60" fill="#6b4422" />
    <rect x="-70" y="-46" width="140" height="48" rx="4" fill="#efe2c4" stroke="#6b4422" stroke-width="2" />
    <text x="0" y="-27" text-anchor="middle" font-size="12.5" font-family="Georgia, serif" font-weight="bold" fill="#3a2a1a">Triple Puffins</text>
    <text x="0" y="-11" text-anchor="middle" font-size="11" font-family="Georgia, serif" font-style="italic" fill="#7a1f1a">&amp; Jeffie the Puffin</text>
    <path d="M-66 -46 h132" stroke="#f2f6ff" stroke-width="5" stroke-linecap="round" />
  </g>
  <!-- Lichterkette über der Bühne -->
  <path d="M600 636 Q 750 676 900 636" stroke="#333" stroke-width="1.5" fill="none" />
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const t = (i + 0.5) / 8, x = 600 + 300 * t, y = 636 + 80 * t * (1 - t); return `<circle class="twinkle" style="--d:${f(i * 0.3)}s" cx="${f(x)}" cy="${f(y + 5)}" r="4" fill="${['#ffd84d', '#ff4d6d', '#7af7c4', '#b483ff'][i % 4]}" filter="url(#d07glow)" />`; }).join('')}`;
}

// Ablenkung: Jeffie singt
function jeffieSpot() {
  const notes = ['♪', '♫', '♪', '♬'];
  return `
  <g class="spot decoy" data-spot="jeffie">
    <rect x="636" y="666" width="94" height="104" fill="transparent" />
    <!-- Mikrofonständer -->
    <path d="M708 770 V708 M700 770 h16" stroke="#555" stroke-width="3" />
    <rect x="703" y="698" width="10" height="14" rx="5" fill="#333" />
    ${puffin(676, 768, 1.25, '<path d="M14 -40 C 24 -48, 30 -56, 26 -62" stroke="#1a1a22" stroke-width="6" fill="none" stroke-linecap="round" /><path d="M-12 -64 l22 -3 l-4 -9 l-16 4z" fill="#c8102e" /><circle cx="-12" cy="-67" r="3" fill="#fff" />', 0)}
    ${notes.map((n, i) => `<g transform="translate(${700 + i * 14} 660)"><text class="d07-note" style="animation-delay:${f(i * 0.7)}s" font-size="${18 + (i % 2) * 6}" fill="${['#ffd84d', '#7af7c4', '#ff9ad0', '#b483ff'][i]}">${n}</text></g>`).join('')}
  </g>`;
}

// Ablenkung: die Triple Puffins mit Fischeimer-Trommel
function tripleSpot() {
  return `
  <g class="spot decoy" data-spot="triple">
    <rect x="752" y="690" width="150" height="84" fill="transparent" />
    ${puffin(770, 770, 0.9, '', 1)}
    ${puffin(812, 768, 0.9, '<path d="M-10 -66 h20 v3 h-20z" fill="#2c4a7a" /><path d="M-6 -75 h12 v10 h-12z" fill="#2c4a7a" />', 2)}
    ${puffin(854, 770, 0.9, '<path d="M-10 -62 l20 -12" stroke="#c8102e" stroke-width="3" />', 3)}
    <!-- Fischeimer als Trommel -->
    <path d="M868 772 l4 -26 h28 l4 26z" fill="#7a8a9a" stroke="#3a4a5a" stroke-width="2" />
    <ellipse cx="886" cy="746" rx="14" ry="4" fill="#d8e0e8" stroke="#3a4a5a" />
    <g class="d07-stick"><path d="M870 728 l14 14" stroke="#c08a4c" stroke-width="3" stroke-linecap="round" /></g>
  </g>`;
}

// ─────────── Schneefall ───────────
function snowfall() {
  let s = '';
  for (let i = 0; i < 70; i++) {
    s += `<circle class="d04-snow" style="--d:${f(r(0, 14))}s;--t:${f(r(10, 18))}s;--x:${Math.round(r(-50, 50))}px" cx="${f(r(0, 1600))}" cy="-20" r="${f(r(1.2, 3.2))}" fill="#fff" opacity="${f(r(0.5, 0.95))}" />`;
  }
  return `<g pointer-events="none">${s}</g>`;
}

export function buildSvg() {
  seed = 707;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Polarnacht in Island mit Vulkan, Islandpferden und Thermalbad">
  <defs>
    <linearGradient id="d07sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04081c" /><stop offset=".45" stop-color="#0d1f45" /><stop offset=".75" stop-color="#1d3d6a" /><stop offset="1" stop-color="#3a5a88" /></linearGradient>
    <linearGradient id="d07auroraG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3dffa0" stop-opacity=".1" /><stop offset=".3" stop-color="#3dffa0" /><stop offset=".65" stop-color="#5ad8ff" /><stop offset="1" stop-color="#c07aff" stop-opacity=".3" /></linearGradient>
    <linearGradient id="d07rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2232" /><stop offset="1" stop-color="#3d3a52" /></linearGradient>
    <linearGradient id="d07snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9cbe8" /><stop offset=".4" stop-color="#dfe9f8" /><stop offset="1" stop-color="#9fb3d6" /></linearGradient>
    <linearGradient id="d07sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d4a78" /><stop offset="1" stop-color="#0c2140" /></linearGradient>
    <radialGradient id="d07lagoon" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#bff4ff" /><stop offset=".55" stop-color="#6fd0e0" /><stop offset="1" stop-color="#2f8aa8" /></radialGradient>
    <radialGradient id="d07lavaGlow"><stop offset="0" stop-color="#fff2a0" /><stop offset=".5" stop-color="#ff8a1a" /><stop offset="1" stop-color="#b02a0a" /></radialGradient>
    <radialGradient id="d07craterHalo"><stop offset="0" stop-color="#ff7a2a" stop-opacity=".55" /><stop offset="1" stop-color="#ff5a1a" stop-opacity="0" /></radialGradient>
    <radialGradient id="d07caveGlow" cx=".5" cy=".8" r=".8"><stop offset="0" stop-color="#ffcf4a" /><stop offset=".5" stop-color="#e0501a" /><stop offset="1" stop-color="#3a0a04" /></radialGradient>
    <radialGradient id="d07doorGlow" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".9" /><stop offset="1" stop-color="#ff9a3a" stop-opacity=".2" /></radialGradient>
    <radialGradient id="d07sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d07vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".5" /></radialGradient>
    <filter id="d07glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d07blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
  </defs>
  ${sky()}
  ${mountains()}
  ${volcano()}
  ${volcanoSpot()}
  ${ground()}
  ${turfHouse()}
  ${doorSpot()}
  ${birches()}
  ${birchSpot()}
  ${sheepSpot()}
  ${geyserSpot()}
  ${horses()}
  ${saddleSpot()}
  ${blanketSpot()}
  ${lagoon()}
  ${towelSpot()}
  ${sea()}
  ${bottleSpot()}
  ${bandStage()}
  ${jeffieSpot()}
  ${tripleSpot()}
  ${snowfall()}
  <rect width="1600" height="900" fill="url(#d07vignette)" pointer-events="none" />
</svg>`;
}

export const DAY07 = {
  day: 7,
  title: 'Ausflug nach Island',
  intro: 'Polarnacht auf der Vulkaninsel im Nordatlantik: Über dem Himmel tanzen grüne und violette Polarlichter, ' +
    'der Vulkan glüht leise vor sich hin, wilde Islandpferde schütteln ihre Wuschelmähnen und im Thermalbad ' +
    'dampft das Wasser bei 38 Grad. Am Ufer gibt die Papageitaucher-Band ein Ständchen. ' +
    'Sechs Päckchen im Islandpulli-Muster und eine Flaschenpost warten auf dich – schau genau hin!',
  buildSvg,
  spots: [
    { id: 'sattel', kind: 'gift', giftId: 'reisefuehrer' },
    { id: 'decke', kind: 'gift', giftId: 'wolle' },
    { id: 'vulkan', kind: 'gift', giftId: 'currygewuerz' },
    { id: 'birken', kind: 'gift', giftId: 'pilzbuch' },
    { id: 'lagune', kind: 'gift', giftId: 'gummiente' },
    { id: 'torfhaus', kind: 'gift', giftId: 'yogamatte' },
    { id: 'flasche', kind: 'message' },
    { id: 'jeffie', kind: 'decoy', text: 'Jeffie the Puffin tritt ans Mikro und schmettert „Puff-puff-puffin in the snooow!“ – die Triple Puffins schnattern den Refrain. Standing Ovations, aber kein Geschenk. 🎤🎶' },
    { id: 'triple', kind: 'decoy', text: 'Ba-dum-tss! Die Triple Puffins legen ein Trommelsolo auf dem Fischeimer hin. Darin: nur ein Hering, der begeistert mitwippt. 🐟🥁' },
    { id: 'geysir', kind: 'decoy', text: 'PFFFSCHHH! Der Geysir verpasst dir eine warme Gratis-Dusche. Erfrischend – aber leider nur Wasser. 💦' },
    { id: 'schaf', kind: 'decoy', text: 'Ein isländisches Schaf mustert dich von oben bis unten und kaut ungerührt weiter. In seiner Wolle steckt nur Heu. 🐑' },
  ],
};
