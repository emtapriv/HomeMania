// Tag 8 · Hafenweihnacht in Lindau
// Nächtlicher Hafen mit bayerischem Löwen, Leuchtturm, Weihnachtsdampfer, Alpenpanorama
// und kleinen Marktbuden an der Promenade.

let seed = 8;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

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

// ── Himmel, Sterne, Mond ──
function sky() {
  let s = '<rect width="1600" height="440" fill="url(#d08sky)" />';
  for (let i = 0; i < 80; i++) {
    s += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${f(r(10, 1590))}" cy="${f(r(10, 300))}" r="${f(r(0.7, 2))}" fill="#fff" opacity="${f(r(0.5, 1))}" />`;
  }
  s += `
    <circle cx="1080" cy="120" r="90" fill="url(#d08moonGlow)" />
    <circle cx="1080" cy="120" r="38" fill="#fff6d8" />
    <circle cx="1068" cy="110" r="7" fill="#ece0b8" /><circle cx="1094" cy="132" r="5" fill="#ece0b8" /><circle cx="1086" cy="104" r="3" fill="#ece0b8" />
    <g class="d08-drift" opacity=".35">
      <path d="M180 150 q 30 -26 70 -10 q 30 -20 60 4 q 30 0 30 18 l-170 0 q -10 -8 10 -12Z" fill="#9fb2d8" />
      <path d="M1260 210 q 30 -22 64 -8 q 24 -18 56 4 q 26 2 24 18 l-150 0Z" fill="#9fb2d8" />
    </g>`;
  return s;
}

// ── Alpenpanorama über dem See ──
function alps() {
  const far = 'M0 360 L80 320 L150 340 L240 270 L300 300 L370 250 L440 300 L520 280 L600 230 L680 290 L760 270 L840 300 L930 240 L1000 285 L1090 260 L1170 300 L1260 250 L1340 290 L1420 270 L1500 310 L1600 290 L1600 440 L0 440Z';
  const near = 'M0 400 L120 360 L210 380 L320 330 L400 370 L500 345 L580 380 L700 340 L790 375 L880 350 L980 385 L1080 340 L1170 372 L1280 335 L1380 378 L1480 352 L1600 380 L1600 440 L0 440Z';
  const caps = [[240, 270, 30], [370, 250, 34], [600, 230, 38], [930, 240, 34], [1260, 250, 32], [1090, 260, 24]]
    .map(([x, y, w]) => `<path d="M${x} ${y} L${x - w} ${y + w * 0.9} L${x - w * 0.4} ${y + w * 0.7} L${x - w * 0.1} ${y + w} L${x + w * 0.3} ${y + w * 0.65} L${x + w} ${y + w * 0.95}Z" fill="#e9f0ff" opacity=".85" />`).join('');
  let lights = '';
  for (let i = 0; i < 60; i++) {
    lights += `<circle class="twinkle" style="--d:${r(0, 4).toFixed(2)}s" cx="${f(r(20, 1580))}" cy="${f(r(412, 428))}" r="${f(r(0.8, 1.8))}" fill="${['#ffd87a', '#fff2c4', '#ffb366'][i % 3]}" />`;
  }
  return `<path d="${far}" fill="#3a4b78" />${caps}<path d="${near}" fill="#223158" />
    <path d="M0 420 Q 400 404 800 416 T 1600 412 L1600 440 L0 440Z" fill="#1a2546" />${lights}`;
}

// ── See mit Mondspiegelung ──
function lake() {
  let s = '<rect x="0" y="430" width="1600" height="250" fill="url(#d08lake)" />';
  for (let i = 0; i < 16; i++) {
    const y = 446 + i * 13, w = 18 + i * 5;
    s += `<rect class="d08-shimmer" style="--d:${(i * 0.23).toFixed(2)}s" x="${1080 - w / 2}" y="${y}" width="${w}" height="3" rx="1.5" fill="#fff2c4" opacity=".4" />`;
  }
  s += '<g class="d08-wave">';
  for (let i = 0; i < 26; i++) {
    const x = r(0, 1560), y = r(450, 660), w = r(30, 90);
    s += `<path d="M${f(x)} ${f(y)} q ${f(w / 4)} -4 ${f(w / 2)} 0 t ${f(w / 2)} 0" stroke="#7ea0d8" stroke-width="1.6" fill="none" opacity="${f(r(0.2, 0.45))}" />`;
  }
  return s + '</g>';
}

// ── Linke Hafenmole mit dem bayerischen Löwen ──
function leftMole() {
  let stones = '';
  for (let x = 0; x < 400; x += 36) stones += `<rect x="${x + 1}" y="478" width="34" height="14" rx="3" fill="#5a6278" /><rect x="${x + 18}" y="494" width="34" height="14" rx="3" fill="#4d5468" />`;
  return `
    <path d="M0 470 L400 470 L420 512 L0 512Z" fill="#3e4458" />${stones}
    <path d="M0 468 L402 468" stroke="#eef4ff" stroke-width="6" stroke-linecap="round" />
    <path d="M0 512 L420 512 L420 520 L0 520Z" fill="#0d1834" opacity=".7" />
    <rect x="40" y="420" width="6" height="50" fill="#2b2f3d" /><circle cx="43" cy="418" r="9" fill="#ffe2a0" filter="url(#d08glow)" class="glow-pulse" />
    <rect x="150" y="420" width="6" height="50" fill="#2b2f3d" /><circle cx="153" cy="418" r="9" fill="#ffe2a0" filter="url(#d08glow)" class="glow-pulse" />`;
}

function lionSpot() {
  return `
  <g class="spot decoy" data-spot="loewe">
    <rect x="250" y="250" width="110" height="220" fill="transparent" />
    <rect x="262" y="350" width="86" height="120" fill="#8a8f9e" />
    <rect x="256" y="340" width="98" height="14" rx="2" fill="#a2a7b4" />
    <rect x="254" y="458" width="102" height="14" rx="2" fill="#6d7282" />
    <path d="M262 380 h86 M262 410 h86 M262 440 h86" stroke="#6d7282" stroke-width="2" />
    <path d="M256 340 q 49 -10 98 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9" />
    <!-- sitzender Löwe aus Marmor -->
    <g fill="#d8d3c6" stroke="#9c968a" stroke-width="1.5">
      <path d="M272 340 C 270 310, 284 290, 306 286 L 330 290 C 342 300, 344 320, 340 340Z" />
      <path d="M332 340 C 340 330, 350 334, 346 340Z" />
      <path d="M268 336 C 252 330, 250 312, 262 306" fill="none" stroke-width="5" />
      <circle cx="262" cy="304" r="5" />
      ${Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return `<circle cx="${f(318 + Math.cos(a) * 24)}" cy="${f(268 + Math.sin(a) * 26)}" r="11" fill="#cbc4b2" />`; }).join('')}
      <path d="M296 296 C 290 262, 306 240, 326 238 C 346 240, 352 262, 346 280 C 340 296, 316 300, 296 296Z" />
      <path d="M330 248 C 344 244, 356 250, 358 262 C 358 272, 350 276, 340 272Z" />
      <rect x="296" y="300" width="10" height="40" rx="4" /><rect x="320" y="302" width="10" height="38" rx="4" />
    </g>
    <circle cx="348" cy="256" r="2" fill="#555" />
    <path d="M300 244 q 8 -8 20 -6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" />
    <text x="305" y="400" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#4a4f5e">LINDAU</text>
  </g>`;
}

// ── Rechte Mole mit Leuchtturm ──
function rightMole() {
  let stones = '';
  for (let x = 1180; x < 1600; x += 36) stones += `<rect x="${x + 1}" y="486" width="34" height="14" rx="3" fill="#5a6278" /><rect x="${x + 18}" y="502" width="34" height="14" rx="3" fill="#4d5468" />`;
  return `
    <path d="M1200 478 L1600 478 L1600 522 L1180 522Z" fill="#3e4458" />${stones}
    <path d="M1196 476 L1600 476" stroke="#eef4ff" stroke-width="6" stroke-linecap="round" />
    <path d="M1180 522 L1600 522 L1600 530 L1180 530Z" fill="#0d1834" opacity=".7" />`;
}

function lighthouse() {
  let bricks = '';
  for (let y = 200; y < 470; y += 16) bricks += `<path d="M${1336 - (y - 200) * 0.05} ${y} h${48 + (y - 200) * 0.1}" stroke="#a89a80" stroke-width="1" opacity=".5" />`;
  return `
    <!-- Lichtkegel -->
    <g transform="translate(1360 166)"><g class="d08-beam">
      <path d="M0 0 L-420 -60 L-420 60Z" fill="url(#d08beamGrad)" />
    </g></g>
    <path d="M1332 476 L1338 196 L1382 196 L1388 476Z" fill="#d9ccb0" />
    ${bricks}
    <path d="M1332 476 L1338 196 L1346 196 L1342 476Z" fill="#fff" opacity=".18" />
    <!-- Uhr -->
    <circle cx="1360" cy="250" r="15" fill="#f8f2e2" stroke="#6b5b3e" stroke-width="3" />
    <line x1="1360" y1="250" x2="1360" y2="240" stroke="#333" stroke-width="2" /><line x1="1360" y1="250" x2="1367" y2="253" stroke="#333" stroke-width="2" />
    <!-- Fenster -->
    <rect x="1354" y="300" width="12" height="20" rx="6" fill="#ffd877" class="flicker" />
    <rect x="1354" y="370" width="12" height="20" rx="6" fill="#ffd877" />
    <!-- Galerie & Laterne -->
    <rect x="1326" y="186" width="68" height="10" fill="#3b3b44" />
    <path d="M1328 186 v-14 M1340 186 v-14 M1352 186 v-14 M1364 186 v-14 M1376 186 v-14 M1388 186 v-14 M1326 172 h66" stroke="#3b3b44" stroke-width="2" />
    <rect x="1344" y="148" width="32" height="38" fill="#26262e" />
    <rect x="1348" y="152" width="24" height="30" fill="#fff4b0" filter="url(#d08glow)" class="glow-pulse" />
    <path d="M1338 148 L1360 124 L1382 148Z" fill="#7a2a24" />
    <circle cx="1360" cy="120" r="5" fill="#c7962a" />
    <path d="M1338 146 q 22 -6 44 0" stroke="#fff" stroke-width="3" fill="none" />
    <!-- Kranz an der Tür -->
    <g transform="translate(1360 420)">
      <circle r="11" fill="none" stroke="#1f6236" stroke-width="7" />
      <circle cx="-7" cy="6" r="2.5" fill="#d01c2a" /><circle cx="7" cy="6" r="2.5" fill="#d01c2a" />
    </g>`;
}

function lighthouseDoorSpot() {
  return `
  <g class="spot" data-spot="leuchtturm">
    <rect x="1330" y="428" width="60" height="50" fill="transparent" />
    <rect x="1340" y="434" width="40" height="44" rx="18" fill="#1a1208" />
    <rect x="1344" y="446" width="32" height="30" fill="#ffcf6a" opacity=".5" />
    ${giftBox(1360, 458, '#2b6cb0', '#ffd34d', 0.7)}
    <g class="mover mover-d08door">
      <path d="M1340 478 L1340 452 Q 1340 434 1360 434 Q 1380 434 1380 452 L1380 478Z" fill="#6b3f1d" stroke="#3a1f0d" stroke-width="2" />
      <path d="M1350 444 v30 M1360 438 v36 M1370 444 v30" stroke="#3a1f0d" stroke-width="1.5" opacity=".6" />
      <circle cx="1373" cy="462" r="2.5" fill="#e5b33a" />
    </g>
  </g>`;
}

// ── Weihnachtsdampfer ──
function steamerSpot() {
  let lights = '';
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = 660 + t * 300, y = 384 + Math.abs(t - 0.45) * 50 - 6;
    lights += `<circle class="twinkle" style="--d:${(i * 0.31) % 2}s" cx="${f(x)}" cy="${f(y)}" r="3" fill="${['#ff6b6b', '#ffd84d', '#7de0ff', '#9dff7a'][i % 4]}" filter="url(#d08glow)" />`;
  }
  let windows = '';
  for (let x = 700; x < 920; x += 24) windows += `<rect x="${x}" y="428" width="14" height="10" rx="3" fill="#ffd877" />`;
  return `
  <g class="spot decoy" data-spot="dampfer">
    <rect x="640" y="340" width="330" height="140" fill="transparent" />
    <g class="d08-bob">
      <path d="M650 450 L970 450 L944 482 L680 482Z" fill="#f2efe6" />
      <path d="M650 450 L970 450 L966 458 L654 458Z" fill="#b3122a" />
      <rect x="690" y="418" width="250" height="32" rx="3" fill="#f7f4ec" />
      ${windows}
      <rect x="740" y="400" width="150" height="20" rx="3" fill="#e9e4d8" />
      <rect x="760" y="404" width="20" height="10" rx="3" fill="#ffd877" /><rect x="800" y="404" width="20" height="10" rx="3" fill="#ffd877" /><rect x="840" y="404" width="20" height="10" rx="3" fill="#ffd877" />
      <rect x="800" y="362" width="22" height="40" fill="#e5b33a" /><rect x="800" y="362" width="22" height="8" fill="#222" />
      <circle class="smoke" cx="811" cy="352" r="7" fill="#cfd8e6" opacity=".6" />
      <circle class="smoke" style="animation-delay:-2s" cx="815" cy="346" r="6" fill="#cfd8e6" opacity=".5" />
      <line x1="660" y1="380" x2="660" y2="450" stroke="#555" stroke-width="2" /><line x1="958" y1="384" x2="958" y2="450" stroke="#555" stroke-width="2" />
      <!-- Tannenbäumchen am Bug -->
      <path d="M940 418 L930 448 L950 448Z" fill="#1f6236" /><circle cx="940" cy="416" r="2.5" fill="#ffd34d" />
      <path d="M660 380 Q 760 420 811 362 Q 870 410 958 384" stroke="#333" stroke-width="1" fill="none" />
      ${lights}
      <text x="815" y="474" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#7a1420" font-style="italic">Christkindl</text>
    </g>
    <g class="d08-reflect" opacity=".25"><path d="M680 486 L944 486 L930 520 L694 520Z" fill="#ffd877" /></g>
  </g>`;
}

// ── Schwan & Möwe (Ablenkungen) ──
function swanSpot() {
  return `
  <g class="spot decoy" data-spot="schwan"><g transform="translate(840 -6)">
    <rect x="410" y="520" width="110" height="70" fill="transparent" />
    <g class="d08-swim"><g class="d08-bob">
      <path d="M430 572 C 430 552, 470 548, 500 560 C 512 566, 508 578, 494 580 L440 580 C 432 580, 430 576, 430 572Z" fill="#f8f8f4" />
      <path d="M448 562 C 452 554, 476 554, 488 564" stroke="#dcdcd4" stroke-width="2" fill="none" />
      <path d="M494 566 C 504 548, 488 534, 496 524" stroke="#f8f8f4" stroke-width="7" fill="none" stroke-linecap="round" />
      <path d="M496 522 l12 4 l-11 3Z" fill="#e36414" /><circle cx="498" cy="522" r="1.5" fill="#222" />
      <ellipse cx="465" cy="584" rx="42" ry="4" fill="#fff" opacity=".15" />
    </g></g>
  </g></g>`;
}

// ── Ruderboot mit Plane ──
function boatSpot() {
  return `
  <g class="spot" data-spot="boot"><g transform="translate(-143 0) translate(660 605) scale(.78) translate(-660 -605)">
    <rect x="560" y="560" width="200" height="90" fill="transparent" />
    <path d="M600 648 C 602 640, 612 636, 620 640" stroke="#c7962a" stroke-width="3" fill="none" />
    <g class="d08-bob">
      <path d="M566 600 L754 600 C 744 632, 720 640, 660 640 C 600 640, 576 630, 566 600Z" fill="#2b6cb0" stroke="#163f6e" stroke-width="3" />
      <path d="M570 610 L750 610" stroke="#fff" stroke-width="4" />
      <text x="700" y="630" font-family="Georgia, serif" font-size="12" fill="#fff" font-style="italic">Stern</text>
      ${giftBox(660, 588, '#e0a100', '#c8102e', 0.8)}
      <g class="mover mover-d08tarp">
        <path d="M576 602 C 590 568, 730 566, 746 602Z" fill="#7c6a4a" stroke="#4d4030" stroke-width="2" />
        <path d="M610 600 q 10 -16 24 -26 M680 600 q 8 -18 22 -26" stroke="#4d4030" stroke-width="1.5" fill="none" opacity=".6" />
        <path d="M584 590 C 610 574, 720 572, 740 590" stroke="#eef4ff" stroke-width="7" fill="none" stroke-linecap="round" />
        <path d="M641 582 l10 -4 l2 8Z" fill="#e0a100" />
      </g>
    </g>
  </g></g>`;
}

// ── Flaschenpost ──
function bottleSpot() {
  return `
  <g class="spot" data-spot="flasche"><g transform="translate(390 -24)">
    <rect x="1010" y="580" width="80" height="60" fill="transparent" />
    ${scroll(1050, 590)}
    <g class="mover mover-d08bottle"><g class="d08-bob">
      <path d="M1022 616 L1066 600 C 1074 597, 1080 604, 1077 612 L1074 618 L1086 616 L1088 622 L1076 626 C 1070 632, 1062 632, 1058 630 L1030 638 C 1022 640, 1016 622, 1022 616Z" fill="#5fb39a" opacity=".85" stroke="#2f6e5c" stroke-width="2" />
      <rect x="1084" y="613" width="9" height="12" rx="2" fill="#a0673a" transform="rotate(-18 1088 619)" />
      <rect x="1034" y="614" width="26" height="8" rx="3" fill="#f3e3bf" transform="rotate(-18 1047 618)" />
      <path d="M1028 618 l26 -9" stroke="#fff" stroke-width="2" opacity=".5" />
    </g></g>
    <ellipse cx="1052" cy="636" rx="40" ry="4" fill="#fff" opacity=".12" />
  </g></g>`;
}

// ── Kaimauer & Promenade ──
function quay() {
  let s = `<rect x="0" y="650" width="1600" height="30" fill="#5a6278" />
    <rect x="0" y="646" width="1600" height="8" fill="#eef4ff" />
    <rect x="0" y="680" width="1600" height="220" fill="url(#d08cobble)" />`;
  for (let row = 0; row < 9; row++) {
    const y = 690 + row * 24 + row * row * 0.8;
    const h = 18 + row;
    for (let x = (row % 2) * -22; x < 1600; x += 46 + row * 2) {
      s += `<rect x="${x}" y="${f(y)}" width="${40 + row * 2}" height="${h}" rx="7" fill="hsl(${f(r(215, 230))} ${f(r(8, 16))}% ${f(r(26, 34))}%)" />`;
    }
  }
  // Schneewehen
  s += `<path d="M0 690 q 80 -12 160 0 q 120 10 240 -2 q 200 -8 360 4 q 220 6 420 -4 q 200 -6 420 4 L1600 700 L0 700Z" fill="#eef4ff" opacity=".85" />`;
  s += `<path d="M0 900 L0 870 q 120 -20 260 -4 q 140 14 300 -6 q 220 -16 420 4 q 180 14 360 -6 q 140 -10 260 8 L1600 900Z" fill="#eef4ff" opacity=".9" />`;
  // Poller
  [[200, 672], [1250, 672]].forEach(([x, y]) => {
    s += `<rect x="${x - 10}" y="${y - 22}" width="20" height="24" rx="4" fill="#2b2f3d" /><ellipse cx="${x}" cy="${y - 22}" rx="14" ry="5" fill="#3b4052" /><ellipse cx="${x}" cy="${y - 25}" rx="12" ry="4" fill="#eef4ff" />`;
  });
  // Laternen an der Promenade
  [[30, 690], [1572, 700]].forEach(([x, y]) => {
    s += `<rect x="${x - 4}" y="${y - 170}" width="8" height="170" fill="#1d2130" />
      <rect x="${x - 12}" y="${y - 8}" width="24" height="10" rx="3" fill="#1d2130" />
      <path d="M${x - 16} ${y - 170} L${x + 16} ${y - 170} L${x + 10} ${y - 206} L${x - 10} ${y - 206}Z" fill="#ffe2a0" opacity=".9" filter="url(#d08glow)" />
      <path d="M${x - 18} ${y - 206} L${x + 18} ${y - 206} L${x} ${y - 222}Z" fill="#1d2130" />
      <path d="M${x - 16} ${y - 208} L${x + 16} ${y - 208} L${x} ${y - 220}Z" fill="#eef4ff" />
      <circle cx="${x}" cy="${y - 188}" r="60" fill="url(#d08lampGlow)" class="glow-pulse" />
      <path d="M${x - 4} ${y - 150} q -20 10 -22 30 M${x + 4} ${y - 150} q 20 10 22 30" stroke="#1f6236" stroke-width="6" fill="none" />
      <path d="M${x - 8} ${y - 140} l-6 10 l12 0Z" fill="#c8102e" />`;
  });
  return s;
}

function gullSpot() {
  return `
  <g class="spot decoy" data-spot="moewe">
    <rect x="1220" y="590" width="70" height="70" fill="transparent" />
    <g transform="translate(1250 622)">
      <g class="d08-peck">
        <ellipse cx="0" cy="0" rx="18" ry="11" fill="#f4f4f2" />
        <path d="M-16 -2 L-30 -8 L-14 6Z" fill="#7b8290" />
        <path d="M-12 -6 C -2 -12, 10 -10, 14 -4 L-4 2Z" fill="#9aa1ae" />
        <circle cx="14" cy="-12" r="8" fill="#f4f4f2" />
        <path d="M21 -12 l10 2 l-10 3Z" fill="#f0c020" /><circle cx="28" cy="-9" r="1.5" fill="#d0302a" />
        <circle cx="16" cy="-14" r="1.5" fill="#222" />
        <!-- Weihnachtsmütze -->
        <path d="M8 -18 L22 -18 L12 -32Z" fill="#c8102e" /><circle cx="12" cy="-33" r="3" fill="#fff" /><rect x="7" y="-20" width="16" height="4" rx="2" fill="#fff" />
      </g>
      <path d="M-4 10 v14 M4 10 v14" stroke="#f0a020" stroke-width="2" />
    </g>
  </g>`;
}

// ── Marktbude 1: Glühwein ──
function mulledStall() {
  let mugs = '';
  for (let i = 0; i < 5; i++) {
    const x = 130 + i * 30;
    mugs += `<g transform="translate(${x} 740)"><rect x="-8" y="-16" width="16" height="16" rx="3" fill="${['#c8102e', '#1f6236', '#2b6cb0', '#e0a100', '#7b2d8b'][i]}" /><path d="M8 -12 q 6 0 6 5 q 0 5 -6 5" stroke="${['#c8102e', '#1f6236', '#2b6cb0', '#e0a100', '#7b2d8b'][i]}" stroke-width="3" fill="none" /><path d="M-6 -10 h12" stroke="#fff" stroke-width="2" /></g>`;
  }
  let bulbs = '';
  for (let i = 0; i <= 10; i++) {
    const x = 90 + i * 32, y = 600 + Math.sin((i / 10) * Math.PI) * 12;
    bulbs += `<circle class="twinkle" style="--d:${(i * 0.4) % 2}s" cx="${x}" cy="${f(y)}" r="4" fill="${['#ffd84d', '#ff6b6b', '#fff6c2'][i % 3]}" filter="url(#d08glow)" />`;
  }
  return `
  <g id="d08-stall1">
    <rect x="80" y="600" width="340" height="150" fill="#3a2414" />
    <rect x="92" y="610" width="316" height="130" fill="#ffcf7a" opacity=".22" />
    <!-- Wichtel hinter der Theke -->
    <g class="d08-wave-arm">
      <ellipse cx="360" cy="700" rx="22" ry="26" fill="#1f6236" />
      <circle cx="360" cy="666" r="14" fill="#f2c9a0" />
      <path d="M346 660 L360 628 L374 660Z" fill="#c8102e" /><circle cx="360" cy="626" r="4" fill="#fff" />
      <path d="M348 672 q 12 18 24 0 q -12 26 -24 0Z" fill="#f7f3ea" />
      <circle cx="355" cy="664" r="1.6" fill="#222" /><circle cx="365" cy="664" r="1.6" fill="#222" />
    </g>
    <!-- Topf -->
    <rect x="270" y="704" width="54" height="40" rx="6" fill="#444a5a" />
    <rect x="266" y="700" width="62" height="8" rx="3" fill="#5a6278" />
    <path class="steam" d="M286 694 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".5" />
    <path class="steam s2" d="M306 694 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".5" />
    <path d="M60 604 L240 540 L440 604Z" fill="#7a1420" />
    <path d="M60 604 L240 540 L440 604" stroke="#eef4ff" stroke-width="9" fill="none" stroke-linejoin="round" />
    <path d="M70 604 h360 v14 q -22 12 -45 0 q -22 12 -45 0 q -22 12 -45 0 q -22 12 -45 0 q -22 12 -45 0 q -22 12 -45 0 q -22 12 -45 0 q -22 12 -45 0Z" fill="#f7f3ea" />
    <rect x="166" y="560" width="148" height="30" rx="6" fill="#2a160a" stroke="#e5b33a" stroke-width="2" />
    <text x="240" y="581" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#ffd34d" font-weight="bold">Glühwein</text>
    ${bulbs}
    <rect x="70" y="740" width="360" height="24" rx="3" fill="#8b5a2b" />
    <rect x="80" y="764" width="340" height="110" fill="#6b3f1d" />
    <path d="M80 790 h340 M80 820 h340 M80 850 h340" stroke="#4d2e18" stroke-width="2" />
    ${mugs}
    <path d="M70 740 q 50 -8 100 0 q 60 -8 120 0" stroke="#eef4ff" stroke-width="5" fill="none" stroke-linecap="round" />
    <path d="M90 790 q 20 10 40 0 M380 790 q 14 8 30 0" stroke="#1f6236" stroke-width="7" fill="none" />
    <circle cx="110" cy="794" r="4" fill="#d01c2a" /><circle cx="395" cy="793" r="4" fill="#d01c2a" />
  </g>`;
}

// Schneehaufen neben der Bude – darunter steckt ein Schlitten
function snowpileSpot() {
  return `
  <g class="spot" data-spot="schneehaufen">
    <rect x="440" y="770" width="130" height="100" fill="transparent" />
    <!-- Kufen-Spitze guckt heraus -->
    <path d="M450 852 q -14 -2 -12 -16 q 2 -8 10 -6" stroke="#c7962a" stroke-width="5" fill="none" stroke-linecap="round" />
    ${giftBox(505, 800, '#c8102e', '#fff', 0.85)}
    <g class="mover mover-d08pile">
      <path d="M446 862 C 444 820, 470 786, 506 784 C 544 784, 570 822, 568 862Z" fill="#eef4ff" />
      <path d="M466 820 q 20 -24 50 -20" stroke="#c9d8ef" stroke-width="4" fill="none" />
      <path d="M456 850 q 50 10 106 0" stroke="#c9d8ef" stroke-width="3" fill="none" />
      <!-- Schaufel -->
      <rect x="540" y="756" width="6" height="64" rx="2" fill="#8b5a2b" transform="rotate(18 543 788)" />
      <path d="M548 812 l14 4 l-6 24 l-18 -6Z" fill="#c8102e" />
    </g>
  </g>`;
}

// ── Marktbude 2: Lebkuchen ──
function gingerStall() {
  let hearts = '';
  const hcol = ['#a0602e', '#8b4f24', '#b06a32'];
  [[660, 640], [700, 652], [780, 652], [822, 640], [862, 650]].forEach(([x, y], i) => {
    hearts += `<line x1="${x}" y1="612" x2="${x}" y2="${y - 12}" stroke="#c7962a" stroke-width="1.5" />
      <g class="d06-sway" style="--d:${i * 0.7}s"><path d="M${x} ${y + 12} C ${x - 20} ${y}, ${x - 16} ${y - 14}, ${x} ${y - 8} C ${x + 16} ${y - 14}, ${x + 20} ${y}, ${x} ${y + 12}Z" fill="${hcol[i % 3]}" />
      <path d="M${x - 8} ${y - 4} q 8 6 16 0" stroke="#fff" stroke-width="1.5" fill="none" /></g>`;
  });
  let bulbs = '';
  for (let i = 0; i <= 8; i++) {
    const x = 620 + i * 36, y = 606 + Math.sin((i / 8) * Math.PI) * 10;
    bulbs += `<circle class="twinkle" style="--d:${(i * 0.5) % 2}s" cx="${x}" cy="${f(y)}" r="4" fill="${['#7de0ff', '#ffd84d', '#ff9be0'][i % 3]}" filter="url(#d08glow)" />`;
  }
  return `
  <g id="d08-stall2">
    <rect x="610" y="606" width="300" height="150" fill="#3a2414" />
    <rect x="620" y="614" width="280" height="132" fill="#ffcf7a" opacity=".2" />
    ${hearts}
    <!-- Gläser mit gebrannten Mandeln -->
    <g transform="translate(650 746)"><rect x="-14" y="-30" width="28" height="30" rx="5" fill="#cfe6f5" opacity=".6" /><circle cx="-4" cy="-10" r="5" fill="#a0602e" /><circle cx="5" cy="-8" r="5" fill="#8b4f24" /><circle cx="0" cy="-18" r="5" fill="#b06a32" /><rect x="-16" y="-34" width="32" height="7" rx="2" fill="#c8102e" /></g>
    <g transform="translate(870 746)"><rect x="-14" y="-30" width="28" height="30" rx="5" fill="#cfe6f5" opacity=".6" /><circle cx="-4" cy="-10" r="5" fill="#f2c9a0" /><circle cx="5" cy="-8" r="5" fill="#e8b070" /><circle cx="0" cy="-18" r="5" fill="#f2c9a0" /><rect x="-16" y="-34" width="32" height="7" rx="2" fill="#1f6236" /></g>
    <path d="M590 610 L760 548 L930 610Z" fill="#1f5e2e" />
    <path d="M590 610 L760 548 L930 610" stroke="#eef4ff" stroke-width="9" fill="none" stroke-linejoin="round" />
    <path d="M600 610 h320 v14 q -20 12 -40 0 q -20 12 -40 0 q -20 12 -40 0 q -20 12 -40 0 q -20 12 -40 0 q -20 12 -40 0 q -20 12 -40 0 q -20 12 -40 0Z" fill="#c8102e" />
    <rect x="690" y="568" width="140" height="30" rx="6" fill="#2a160a" stroke="#e5b33a" stroke-width="2" />
    <text x="760" y="589" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#ffd34d" font-weight="bold">Lebkuchen</text>
    ${bulbs}
    <rect x="600" y="746" width="320" height="22" rx="3" fill="#8b5a2b" />
    <rect x="610" y="768" width="300" height="100" fill="#6b3f1d" />
    <path d="M610 796 h300 M610 826 h300" stroke="#4d2e18" stroke-width="2" />
    <path d="M600 746 q 60 -8 120 0 q 80 -8 200 0" stroke="#eef4ff" stroke-width="5" fill="none" stroke-linecap="round" />
  </g>`;
}

function heartSpot() {
  const x = 742, y = 676;
  return `
  <g class="spot" data-spot="herz">
    <rect x="${x - 40}" y="${y - 52}" width="80" height="92" fill="transparent" />
    <line x1="${x}" y1="612" x2="${x}" y2="${y - 24}" stroke="#c7962a" stroke-width="2" />
    ${giftBox(x, y + 2, '#7b2d8b', '#ffd34d', 0.75)}
    <g class="mover mover-d08heart">
      <path d="M${x} ${y + 34} C ${x - 44} ${y + 6}, ${x - 34} ${y - 28}, ${x} ${y - 16} C ${x + 34} ${y - 28}, ${x + 44} ${y + 6}, ${x} ${y + 34}Z" fill="#a0602e" stroke="#6b3f1d" stroke-width="2" />
      <path d="M${x} ${y + 26} C ${x - 34} ${y + 4}, ${x - 26} ${y - 20}, ${x} ${y - 9} C ${x + 26} ${y - 20}, ${x + 34} ${y + 4}, ${x} ${y + 26}Z" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3" />
      <text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#fff" font-weight="bold">Frohe</text>
      <text x="${x}" y="${y + 20}" text-anchor="middle" font-family="Georgia, serif" font-size="9" fill="#fff">Weihnacht</text>
      <circle cx="${x - 16}" cy="${y - 6}" r="2.5" fill="#d01c2a" /><circle cx="${x + 16}" cy="${y - 6}" r="2.5" fill="#1f6236" />
    </g>
  </g>`;
}

// ── Christbaum an der Promenade ──
function tree() {
  const cx = 1030;
  const tiers = [[520, 610, 50], [570, 690, 80], [640, 780, 110]];
  let s = `<rect x="${cx - 10}" y="770" width="20" height="40" fill="#5b3216" />
    <path d="M${cx - 34} 808 h68 l-8 28 h-52Z" fill="#7a1420" /><rect x="${cx - 38}" y="804" width="76" height="8" rx="3" fill="#c7962a" />`;
  tiers.forEach(([top, base, hw], i) => {
    s += `<path d="M${cx} ${top} L${cx - hw} ${base} Q ${cx} ${base + 14} ${cx + hw} ${base}Z" fill="${['#287a42', '#226b3a', '#1d5a32'][i]}" />`;
    s += `<path d="M${cx - hw + 8} ${base - 2} Q ${cx} ${base + 10} ${cx + hw - 8} ${base - 2}" stroke="#eef4ff" stroke-width="5" fill="none" stroke-linecap="round" />`;
  });
  const lights = ['#fff6a0', '#ffb3b3', '#b3e5ff', '#d4ffb3'];
  for (let i = 0; i < 34; i++) {
    const y = r(540, 770);
    const tier = tiers.slice().reverse().find(([t]) => y >= t + 14) || tiers[0];
    const frac = (y - tier[0]) / (tier[1] - tier[0]);
    const x = cx + r(-1, 1) * tier[2] * Math.min(frac, 1) * 0.85;
    s += `<circle class="twinkle" style="--d:${r(0, 2.5).toFixed(2)}s" cx="${f(x)}" cy="${f(y)}" r="3.5" fill="${lights[i % 4]}" filter="url(#d08glow)" />`;
  }
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 ? 8 : 20;
    return `${f(cx + Math.cos(a) * rad)},${f(512 + Math.sin(a) * rad)}`;
  }).join(' ');
  s += `<circle cx="${cx}" cy="512" r="34" fill="url(#sparkle)" class="star-glow" /><polygon points="${star}" fill="#ffd34d" stroke="#e0a100" stroke-width="2" />`;
  return s;
}

// ── Schneemann mit Zylinder ──
function snowmanSpot() {
  const x = 1180;
  return `
  <g class="spot" data-spot="schneemann">
    <rect x="${x - 60}" y="650" width="120" height="210" fill="transparent" />
    <ellipse cx="${x}" cy="852" rx="62" ry="10" fill="#c9d8ef" />
    <circle cx="${x}" cy="808" r="50" fill="#f6f9ff" stroke="#c9d8ef" stroke-width="2" />
    <circle cx="${x}" cy="738" r="36" fill="#f6f9ff" stroke="#c9d8ef" stroke-width="2" />
    <circle cx="${x}" cy="726" r="3" fill="#222" /><circle cx="${x}" cy="746" r="3" fill="#222" />
    <path d="M${x - 34} 734 L${x - 74} 708 M${x - 60} 716 l-8 -12 M${x + 34} 734 L${x + 70} 712 M${x + 58} 720 l6 -14" stroke="#5b3216" stroke-width="4" stroke-linecap="round" />
    <circle cx="${x}" cy="680" r="28" fill="#f6f9ff" stroke="#c9d8ef" stroke-width="2" />
    <circle cx="${x - 9}" cy="674" r="3" fill="#222" /><circle cx="${x + 9}" cy="674" r="3" fill="#222" />
    <path d="M${x} 680 l22 6 l-22 2Z" fill="#e36414" />
    <path d="M${x - 12} 692 q 12 8 24 0" stroke="#222" stroke-width="2.5" fill="none" stroke-dasharray="1 4" stroke-linecap="round" />
    <!-- Schal -->
    <path d="M${x - 28} 704 q 28 12 56 0 l0 10 q -28 12 -56 0Z" fill="#c8102e" />
    <path d="M${x + 14} 712 l8 34 l-14 2 l-4 -32Z" fill="#c8102e" /><path d="M${x + 10} 740 h14" stroke="#fff" stroke-width="3" />
    ${giftBox(x, 650, '#1f7a4d', '#ffd34d', 0.75)}
    <g class="mover mover-d08hat">
      <rect x="${x - 30}" y="652" width="60" height="7" rx="3" fill="#1d1d24" />
      <rect x="${x - 20}" y="618" width="40" height="38" rx="3" fill="#1d1d24" />
      <rect x="${x - 20}" y="644" width="40" height="7" fill="#c8102e" />
      <path d="M${x + 8} 644 l6 -10 l4 10" fill="#1f6236" /><circle cx="${x + 12}" cy="644" r="3" fill="#d01c2a" />
      <path d="M${x - 20} 620 q 20 -6 40 0" stroke="#eef4ff" stroke-width="4" fill="none" stroke-linecap="round" />
    </g>
  </g>`;
}

// ── Kistenstapel am Kai ──
function cratesSpot() {
  return `
  <g class="spot" data-spot="kisten">
    <rect x="1390" y="690" width="170" height="170" fill="transparent" />
    <g>
      <rect x="1392" y="792" width="80" height="62" fill="#9a6a3a" stroke="#5b3216" stroke-width="3" />
      <path d="M1392 812 h80 M1392 834 h80 M1398 792 l60 62" stroke="#5b3216" stroke-width="2" />
      <text x="1432" y="826" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#3a1f0d" font-weight="bold">ÄPFEL</text>
      <rect x="1476" y="792" width="80" height="62" fill="#8b5a2b" stroke="#5b3216" stroke-width="3" />
      <path d="M1476 812 h80 M1476 834 h80" stroke="#5b3216" stroke-width="2" />
      <text x="1516" y="826" text-anchor="middle" font-family="Georgia, serif" font-size="10" fill="#3a1f0d" font-weight="bold">BODENSEE</text>
      <rect x="1430" y="740" width="90" height="54" fill="#a87440" stroke="#5b3216" stroke-width="3" />
      <path d="M1430 758 h90 M1430 776 h90" stroke="#5b3216" stroke-width="2" />
      <text x="1475" y="771" text-anchor="middle" font-family="Georgia, serif" font-size="10" fill="#3a1f0d" font-weight="bold">FEINKOST</text>
      <circle cx="1412" cy="788" r="7" fill="#d01c2a" /><circle cx="1424" cy="790" r="6" fill="#7fbf3a" />
    </g>
    ${giftBox(1475, 732, '#d4202a', '#fff', 0.8)}
    <g class="mover mover-d08lid">
      <rect x="1424" y="728" width="102" height="14" rx="2" fill="#7a4a2a" stroke="#3a1f0d" stroke-width="2" />
      <path d="M1430 726 q 40 -10 90 0" stroke="#eef4ff" stroke-width="6" fill="none" stroke-linecap="round" />
    </g>
  </g>`;
}

// ── Lichterkette quer über den Hafen ──
function garland() {
  const colors = ['#ff4d4d', '#ffd84d', '#4dd2ff', '#7dff6a', '#ff7de9'];
  let s = '<path d="M0 40 Q 400 140 800 60 Q 1200 140 1600 40" stroke="#222a" stroke-width="2" fill="none" />';
  const pts = [[0, 40, 400, 140, 800, 60], [800, 60, 1200, 140, 1600, 40]];
  let n = 0;
  for (const [x0, y0, cx, cy, x1, y1] of pts) {
    for (let i = 1; i < 16; i++) {
      const t = i / 16;
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
      s += `<ellipse class="twinkle" style="--d:${((n++) * 0.29) % 2}s" cx="${f(x)}" cy="${f(y + 8)}" rx="5" ry="7" fill="${colors[n % 5]}" filter="url(#d08glow)" />`;
    }
  }
  return s;
}

function snow() {
  let s = '';
  for (let i = 0; i < 110; i++) {
    s += `<circle class="snow" style="--d:${r(0, 9).toFixed(2)}s;--t:${r(6, 11).toFixed(2)}s;--x:${r(-30, 30).toFixed(0)}px" cx="${f(r(0, 1600))}" cy="${f(r(-60, 640))}" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.5, 0.95))}" />`;
  }
  return `<g pointer-events="none">${s}</g>`;
}

export function buildSvg() {
  seed = 8;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hafenweihnacht in Lindau">
  <defs>
    <linearGradient id="d08sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060c24" /><stop offset=".7" stop-color="#1b2c5a" /><stop offset="1" stop-color="#3a4f85" /></linearGradient>
    <linearGradient id="d08lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22366a" /><stop offset="1" stop-color="#0a1430" /></linearGradient>
    <linearGradient id="d08cobble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4256" /><stop offset="1" stop-color="#262a38" /></linearGradient>
    <linearGradient id="d08beamGrad" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff4b0" stop-opacity=".45" /><stop offset="1" stop-color="#fff4b0" stop-opacity="0" /></linearGradient>
    <radialGradient id="d08moonGlow"><stop offset="0" stop-color="#fff6d8" stop-opacity=".45" /><stop offset="1" stop-color="#fff6d8" stop-opacity="0" /></radialGradient>
    <radialGradient id="d08lampGlow"><stop offset="0" stop-color="#ffd877" stop-opacity=".4" /><stop offset="1" stop-color="#ffd877" stop-opacity="0" /></radialGradient>
    <radialGradient id="sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d08vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".55" /></radialGradient>
    <filter id="d08glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  </defs>
  ${sky()}
  ${alps()}
  ${lake()}
  ${lighthouse()}
  ${rightMole()}
  ${lighthouseDoorSpot()}
  ${leftMole()}
  ${lionSpot()}
  ${steamerSpot()}
  ${swanSpot()}
  ${boatSpot()}
  ${bottleSpot()}
  ${quay()}
  ${gullSpot()}
  ${tree()}
  ${mulledStall()}
  ${snowpileSpot()}
  ${gingerStall()}
  ${heartSpot()}
  ${snowmanSpot()}
  ${cratesSpot()}
  ${garland()}
  ${snow()}
  <rect width="1600" height="900" fill="url(#d08vignette)" pointer-events="none" />
</svg>`;
}

export const DAY08 = {
  day: 8,
  title: 'Hafenweihnacht in Lindau',
  intro: 'Der Löwe wacht über die Hafeneinfahrt, der Leuchtturm schickt sein Licht über den verschneiten See, ' +
    'und hinter den Bergen geht der Mond auf. Zwischen Glühweinduft und Lebkuchenherzen haben die Rentiere ' +
    'Geschenke versteckt – und irgendwo treibt ein Brief. Halte die Augen offen!',
  buildSvg,
  spots: [
    { id: 'herz', kind: 'gift', giftId: 'stethoskop' },
    { id: 'boot', kind: 'gift', giftId: 'ukulele' },
    { id: 'leuchtturm', kind: 'gift', giftId: 'koffer' },
    { id: 'schneemann', kind: 'gift', giftId: 'controller' },
    { id: 'kisten', kind: 'gift', giftId: 'feinkostkorb' },
    { id: 'schneehaufen', kind: 'gift', giftId: 'schlitten' },
    { id: 'flasche', kind: 'message' },
    { id: 'loewe', kind: 'decoy', text: 'Der Löwe schaut würdevoll auf den See hinaus. Er bewacht die Hafeneinfahrt – Geschenke bewacht er nicht.' },
    { id: 'moewe', kind: 'decoy', text: 'Die Möwe mit Zipfelmütze schaut dich streng an: „Das ist MEIN Poller!“' },
    { id: 'schwan', kind: 'decoy', text: 'Der Schwan zischt beleidigt und paddelt davon. Sein Gefieder ist eindeutig geschenkfrei.' },
    { id: 'dampfer', kind: 'decoy', text: 'Tuuuuut! Der Christkindl-Dampfer grüßt. Die Geschenke an Bord gehören leider den Fahrgästen.' },
  ],
};
