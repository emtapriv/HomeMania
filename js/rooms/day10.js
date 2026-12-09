// Tag 10 · Eislaufnacht am Alpsee
// Ein zugefrorener Bergsee bei Schwangau in der Abenddämmerung: oben auf dem Felsen das Märchenschloss mit
// erleuchteten Fenstern, links eine Punsch- und Maronihütte, auf dem Eis Schlittschuhläufer, ein Eishockeytor,
// ein Eisloch zum Fischen, rechts am Ufer eine Bank, eine Malerstaffelei und ein verschneiter Schneemann.

let seed = 1010;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#d4202a', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d10sparkle)" />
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
      <circle r="38" fill="url(#d10sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const pine = (x, y, h, c = '#173a33', snow = .85) => `
  <path d="M${f(x)} ${f(y - h)} L${f(x - h * .36)} ${f(y)} L${f(x + h * .36)} ${f(y)}Z" fill="${c}" />
  <path d="M${f(x)} ${f(y - h)} L${f(x - h * .18)} ${f(y - h * .52)} Q${f(x)} ${f(y - h * .58)} ${f(x + h * .18)} ${f(y - h * .52)}Z" fill="#eef4ff" opacity="${snow}" />
  <path d="M${f(x - h * .26)} ${f(y - h * .28)} Q${f(x)} ${f(y - h * .36)} ${f(x + h * .26)} ${f(y - h * .28)}" stroke="#eef4ff" stroke-width="${f(h * .04)}" fill="none" opacity="${snow * .8}" stroke-linecap="round" />`;

// ── Dämmerungshimmel mit Sternen, Mond und zarten Polarlichtschleiern ──
function sky() {
  let s = '<rect width="1600" height="560" fill="url(#d10sky)" />';
  for (let i = 0; i < 80; i++) {
    s += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 260))}" r="${f(r(0.6, 1.9))}" fill="#fff" opacity="${f(r(0.4, 1))}" />`;
  }
  s += `
    <path class="aurora" d="M-20 150 C 200 80, 380 170, 600 110 S 900 60, 1000 120 L 1000 160 C 860 120, 760 190, 560 160 S 220 140, -20 200Z" fill="url(#d10aurora)" opacity=".35" />
    <circle cx="300" cy="110" r="80" fill="url(#d10moonGlow)" />
    <circle cx="300" cy="110" r="30" fill="#fff8de" />
    <circle cx="312" cy="104" r="27" fill="#2a3466" opacity=".92" />
    <g class="d10-cloud"><path d="M520 90 q 28 -22 62 -6 q 28 -18 54 4 q 28 -2 26 16 h -152 q -10 -10 10 -14Z" fill="#7a6f9e" opacity=".45" /></g>
    <g class="d10-cloud" style="animation-duration:55s"><path d="M1380 60 q 24 -20 54 -6 q 26 -16 50 4 q 24 -2 22 14 h -136 q -8 -10 10 -12Z" fill="#7a6f9e" opacity=".4" /></g>
    <!-- Sternschnuppe -->
    <path class="d10-shoot" d="M980 60 l 70 26" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0" />`;
  return s;
}

// ── Berge: hinten bläulich, vorn dunkel mit Wald ──
function mountains() {
  let s = `
    <path d="M0 360 L90 300 L170 330 L260 230 L330 280 L420 200 L500 260 L560 230 L640 300 L720 250 L800 320 L860 290 L940 330 L1000 250 L1060 150 L1130 220 L1180 190 L1260 260 L1340 210 L1420 270 L1500 230 L1600 280 L1600 460 L0 460Z" fill="#4a5486" />
    <path d="M1060 150 L1030 190 L1052 184 L1070 200 L1088 182 L1110 204 L1130 220Z M420 200 L395 232 L418 226 L440 244 L460 228 L500 260Z M260 230 L240 258 L262 252 L284 266 L330 280Z M1340 210 L1318 236 L1340 232 L1362 246 L1420 270Z M720 250 L700 274 L722 270 L744 284 L800 320Z" fill="#e8eeff" opacity=".9" />
    <path d="M0 430 C 120 380, 220 400, 330 370 S 520 360, 640 400 S 860 380, 960 360 L1000 470 L0 470Z" fill="#2a3158" />`;
  [[1060, 152], [420, 202], [260, 232], [1340, 212], [720, 252]].forEach(([x, y], i) => {
    s += `<path class="twinkle" style="--d:${(i * 0.51).toFixed(2)}s" d="M${x} ${y - 8} l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" fill="#fff" />`;
  });
  // Waldsaum hinter dem See
  let trees = '';
  for (let x = -10; x < 1620; x += r(16, 28)) {
    const y = 482 + r(-6, 6);
    if (x > 1000 && x < 1520) continue; // dort steht der Schlossfelsen
    trees += pine(x, y, r(34, 62), '#1a2a44', .55);
  }
  return s + trees;
}

// ── Schlossfelsen mit Märchenschloss ──
function castle() {
  const win = (x, y, w = 7, h = 12, d = 0) =>
    `<rect class="d10-window" style="--d:${d.toFixed(2)}s" x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="#ffd27a" />`;
  let windows = '';
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) windows += win(1222 + i * 22, 286 + j * 32, 8, 14, (i * 3 + j) * 0.37);
  for (let j = 0; j < 4; j++) windows += win(1356, 236 + j * 30, 7, 12, j * 0.6);
  for (let j = 0; j < 3; j++) windows += win(1172, 262 + j * 30, 7, 12, j * 0.8 + .3);
  windows += win(1430, 300, 7, 12, 1.1) + win(1430, 330, 7, 12, 2.2);
  return `
  <g>
    <!-- Felsen -->
    <path d="M1000 500 C 1040 440, 1080 430, 1110 400 C 1140 380, 1150 390, 1180 380 L1470 380 C 1500 400, 1530 440, 1560 500Z" fill="#2c3150" />
    <path d="M1040 470 C 1070 450, 1100 440, 1120 420 M1460 400 C 1480 420, 1500 450, 1520 480" stroke="#e8eeff" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round" />
    ${Array.from({ length: 16 }, (_, i) => pine(1010 + i * 34 + r(-6, 6), 500 + r(-4, 4), r(36, 60), '#1a2a44', .6)).join('')}
    <!-- Hauptbau -->
    <rect x="1210" y="270" width="124" height="118" fill="#e9e4f2" />
    <rect x="1210" y="270" width="124" height="118" fill="url(#d10wall)" />
    <path d="M1204 272 L1272 214 L1340 272Z" fill="#3f5f8a" />
    <path d="M1204 272 L1272 214 L1340 272" stroke="#eef4ff" stroke-width="5" fill="none" stroke-linecap="round" />
    <!-- Hoher Turm -->
    <rect x="1344" y="210" width="34" height="178" fill="#e2ddee" />
    <path d="M1338 212 L1361 140 L1384 212Z" fill="#3f5f8a" />
    <path d="M1361 140 v-18" stroke="#888" stroke-width="2" />
    <g transform="translate(1361 124)"><path class="d10-flag" d="M0 0 h18 l-4 5 l4 5 h-18Z" fill="#c8102e" /></g>
    <!-- Linker Turm -->
    <rect x="1162" y="246" width="30" height="142" fill="#e2ddee" />
    <path d="M1156 248 L1177 186 L1198 248Z" fill="#3f5f8a" />
    <circle cx="1177" cy="184" r="3" fill="#ffd34d" />
    <!-- Erker rechts -->
    <rect x="1420" y="286" width="26" height="102" fill="#e2ddee" />
    <path d="M1416 288 L1433 246 L1450 288Z" fill="#3f5f8a" />
    <!-- kleiner Spitzturm -->
    <rect x="1290" y="232" width="18" height="40" fill="#e2ddee" />
    <path d="M1286 234 L1299 196 L1312 234Z" fill="#3f5f8a" />
    <!-- Mauer und Tor -->
    <rect x="1130" y="352" width="340" height="36" fill="#d6d0e2" />
    <path d="M1130 352 ${Array.from({ length: 17 }, (_, i) => `h10 v-8 h10 v8`).join(' ')}" fill="#d6d0e2" />
    <path d="M1260 388 v-22 a12 12 0 0 1 24 0 v22Z" fill="#5b3a26" />
    ${windows}
    <!-- Schneekappen -->
    <path d="M1204 272 q 34 -6 68 -58 q 34 52 68 58" stroke="#fff" stroke-width="3" fill="none" opacity=".7" />
    <path d="M1130 346 h340" stroke="#f4f8ff" stroke-width="5" stroke-linecap="round" />
    <!-- Lichtschein -->
    <ellipse cx="1300" cy="320" rx="200" ry="110" fill="url(#d10castleGlow)" pointer-events="none" />
  </g>`;
}

// ── Zugefrorener See ──
function ice() {
  let s = `
    <path d="M0 500 L1600 500 L1600 900 L0 900Z" fill="url(#d10ice)" />
    <!-- Spiegelung des Schlosses -->
    <g opacity=".12">
      <rect x="1210" y="510" width="124" height="80" fill="#e9e4f2" />
      <rect x="1344" y="510" width="34" height="130" fill="#e2ddee" />
      <rect x="1162" y="510" width="30" height="100" fill="#e2ddee" />
    </g>`;
  // Kufenspuren
  for (let i = 0; i < 14; i++) {
    const x = r(200, 1400), y = r(560, 760), w = r(80, 260);
    s += `<path d="M${f(x)} ${f(y)} q ${f(w / 2)} ${f(r(-30, 30))} ${f(w)} ${f(r(-10, 10))}" stroke="#ffffff" stroke-width="1.4" fill="none" opacity="${f(r(0.15, 0.4))}" />`;
  }
  // Achterschleife
  s += `<path d="M640 660 c 40 -40 100 -40 100 0 s -60 40 -100 0 s -100 -40 -100 0 s 60 40 100 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".35" />`;
  // Risse und Glitzer
  for (let i = 0; i < 40; i++) {
    s += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${f(r(0, 1600))}" cy="${f(r(520, 800))}" r="${f(r(0.8, 1.8))}" fill="#e8f6ff" />`;
  }
  // Uferschnee vorn
  s += `
    <path d="M0 800 C 200 770, 380 800, 560 790 S 900 770, 1100 790 S 1450 772, 1600 790 L1600 900 L0 900Z" fill="#e7eefb" />
    <path d="M0 830 C 250 812, 500 840, 760 826 S 1300 812, 1600 832 L1600 900 L0 900Z" fill="#f6f9ff" />`;
  return s;
}

// ── Lichterkette am Ufer ──
function stringLights() {
  let s = '';
  const posts = [[440, 520], [620, 512], [800, 516], [980, 512]];
  posts.forEach(([x, y]) => { s += `<path d="M${x} ${y} v-80" stroke="#4a2e1a" stroke-width="5" /><circle cx="${x}" cy="${y - 82}" r="4" fill="#f4f8ff" />`; });
  let n = 0;
  for (let k = 0; k < posts.length - 1; k++) {
    const [x0, y0] = posts[k], [x1, y1] = posts[k + 1];
    const cx = (x0 + x1) / 2, cy = Math.max(y0, y1) - 40;
    s += `<path d="M${x0} ${y0 - 80} Q${cx} ${cy} ${x1} ${y1 - 80}" stroke="#222" stroke-width="1.5" fill="none" />`;
    for (let i = 1; i < 9; i++) {
      const t = i / 9;
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) ** 2 * (y0 - 80) + 2 * (1 - t) * t * cy + t * t * (y1 - 80);
      s += `<circle class="twinkle" style="--d:${((n++) * 0.29 % 2).toFixed(2)}s" cx="${f(x)}" cy="${f(y + 5)}" r="4" fill="${['#ffd84d', '#ff6b6b', '#7ed8ff', '#9dff8a'][n % 4]}" filter="url(#d10glow)" />`;
    }
  }
  return s;
}

// ── Punsch- & Maronihütte ──
function hut() {
  let planks = '';
  for (let x = 120; x < 430; x += 22) planks += `<line x1="${x}" y1="470" x2="${x}" y2="690" stroke="#3a2414" stroke-width="2" opacity=".55" />`;
  return `
  <g>
    <ellipse cx="275" cy="700" rx="190" ry="18" fill="#0005" />
    <rect x="112" y="470" width="320" height="222" fill="#6b4226" />
    ${planks}
    <!-- Dach -->
    <path d="M86 478 L272 372 L458 478Z" fill="#4a2e1a" />
    <path d="M80 480 Q 272 360 464 480 L464 470 Q 272 352 80 470Z" fill="#f4f8ff" />
    ${[[110, 482], [150, 486], [196, 484], [350, 486], [396, 484], [440, 482]].map(([x, y]) => `<path d="M${x} ${y} l3 14 l3 -14Z" fill="#dff1ff" opacity=".9" />`).join('')}
    <!-- Kamin mit Rauch -->
    <rect x="360" y="392" width="26" height="54" fill="#7a3b2a" />
    <rect x="354" y="386" width="38" height="10" fill="#f4f8ff" />
    <circle class="smoke" cx="374" cy="374" r="7" fill="#cfd8e6" opacity=".55" />
    <circle class="smoke" style="animation-delay:1.3s" cx="378" cy="368" r="6" fill="#cfd8e6" opacity=".5" />
    <circle class="smoke" style="animation-delay:2.6s" cx="372" cy="362" r="8" fill="#cfd8e6" opacity=".45" />
    <!-- Schild -->
    <rect x="186" y="438" width="172" height="34" rx="6" fill="#2b5d3a" stroke="#ffd34d" stroke-width="2" />
    <text x="272" y="461" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#ffe9a8">Punsch &amp; Maroni</text>
    <!-- Verkaufsöffnung mit warmem Licht -->
    <rect x="140" y="500" width="264" height="104" fill="url(#d10hutGlow)" />
    <rect x="140" y="500" width="264" height="104" fill="none" stroke="#3a2414" stroke-width="6" />
    <!-- Wichtel hinter der Theke -->
    <g class="rocker">
      <circle cx="210" cy="560" r="20" fill="#f2c9a0" />
      <circle cx="203" cy="556" r="2.5" fill="#222" /><circle cx="218" cy="556" r="2.5" fill="#222" />
      <path d="M204 568 q 6 5 12 0" stroke="#a33" stroke-width="2" fill="none" />
      <path d="M188 548 q 22 -50 48 -8Z" fill="#c8102e" /><circle cx="238" cy="538" r="6" fill="#fff" />
      <path d="M190 548 h40" stroke="#fff" stroke-width="6" stroke-linecap="round" />
      <path d="M196 580 q 14 8 28 0" stroke="#f4f8ff" stroke-width="10" stroke-linecap="round" />
    </g>
    <!-- Theke -->
    <rect x="126" y="600" width="292" height="18" rx="3" fill="#8a5a33" />
    <rect x="126" y="616" width="292" height="6" fill="#4d2e18" />
    <path d="M126 600 q 40 -6 80 0 q 50 -6 100 0 q 60 -6 112 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
    <!-- Tassenreihe an Haken -->
    ${[0, 1, 2, 3, 4].map(i => `<g class="pendulum" style="animation-duration:${(1.6 + i * .17).toFixed(2)}s"><path d="M${300 + i * 20} 506 v10" stroke="#444" stroke-width="1.5" /><rect x="${294 + i * 20}" y="516" width="12" height="13" rx="2" fill="${['#c8102e', '#f4ead4', '#2b6cb0', '#f4ead4', '#1f7a4d'][i]}" /></g>`).join('')}
    <!-- Laterne neben der Hütte -->
    <path d="M100 700 v-120" stroke="#2b2f3a" stroke-width="5" />
    <rect x="88" y="556" width="24" height="30" rx="3" fill="#2b2f3a" />
    <rect x="92" y="560" width="16" height="22" fill="#ffd27a" />
    <path class="flame" d="M100 562 C 105 570, 104 578, 100 578 C 96 578, 95 570, 100 562Z" fill="#fff4c0" />
    <circle cx="100" cy="572" r="34" fill="url(#d10lamp)" pointer-events="none" />
  </g>`;
}

// Spot: Punschkessel auf der Theke → Sommelier-Kellnermesser
function punschSpot() {
  return `
  <g class="spot" data-spot="punsch">
    <rect x="320" y="540" width="100" height="84" fill="transparent" />
    <!-- Kessel -->
    <path d="M330 576 h70 l-6 28 h-58Z" fill="#8a3a1c" />
    <ellipse cx="365" cy="576" rx="36" ry="7" fill="#5b1e10" />
    <ellipse cx="365" cy="576" rx="30" ry="5" fill="#a8243a" />
    <path d="M330 584 q -10 0 -8 10 M400 584 q 10 0 8 10" stroke="#5b1e10" stroke-width="4" fill="none" />
    <path class="steam" d="M350 568 q -6 -10 2 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".6" />
    <path class="steam s2" d="M378 568 q 6 -10 -2 -20 q -6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".6" />
    <!-- Kelle -->
    <g class="mover mover-d10ladle"><path d="M392 572 l18 -30" stroke="#c0c4cc" stroke-width="4" stroke-linecap="round" /><circle cx="411" cy="540" r="4" fill="#c0c4cc" /></g>
    <!-- Zipfel eines Korkenziehers schaut heraus -->
    <path d="M336 572 l-6 -10 l4 -2 l2 4 l3 -4 l3 3" stroke="#d6b25a" stroke-width="2" fill="none" />
    ${giftBox(365, 560, '#7a1430', '#ffd34d', 0.8)}
  </g>`;
}

// Spot: Maronipfanne (Ablenkung)
function maroniSpot() {
  return `
  <g class="spot decoy" data-spot="maroni">
    <rect x="132" y="560" width="76" height="60" fill="transparent" />
    <rect x="140" y="590" width="60" height="10" rx="2" fill="#2b2f3a" />
    <path d="M140 590 q 30 -16 60 0" fill="#1c1f27" />
    ${[[152, 588], [164, 584], [176, 586], [188, 588], [158, 592], [172, 592], [186, 592]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#6b3a1c" /><path d="M${x - 2} ${y - 1} l4 2" stroke="#e8c48a" stroke-width="1.4" />`).join('')}
    <circle class="ember" cx="160" cy="602" r="2" fill="#ff8a2a" /><circle class="ember e2" cx="180" cy="602" r="2" fill="#ffb14a" />
    <path class="steam" d="M170 580 q -4 -8 2 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".5" />
  </g>`;
}

// Spot: Lebkuchenherz am Hüttenbalken → Lebkuchenherz
function herzSpot() {
  return `
  <g class="spot" data-spot="herz" transform="translate(20 0)">
    <rect x="100" y="470" width="70" height="80" fill="transparent" />
    <path d="M118 476 v12 M150 476 v12" stroke="#c8102e" stroke-width="2" />
    <g class="pendulum" style="animation-duration:2.4s">
      <g class="mover mover-d10heart">
        <path d="M134 534 C 104 512, 108 488, 124 488 C 130 488, 134 494, 134 498 C 134 494, 138 488, 144 488 C 160 488, 164 512, 134 534Z" fill="#a8622a" stroke="#6b3a1c" stroke-width="2" />
        <path d="M120 498 q 6 -6 14 2 q 8 -8 14 -2" stroke="#fff" stroke-width="2.4" fill="none" stroke-dasharray="3 3" />
        <text x="134" y="516" text-anchor="middle" font-family="Georgia, serif" font-size="8.5" fill="#fff">Servus</text>
        <circle cx="126" cy="522" r="1.6" fill="#ffd34d" /><circle cx="142" cy="522" r="1.6" fill="#ffd34d" />
      </g>
    </g>
    ${giftBox(134, 510, '#c8102e', '#f4f8ff', 0.75)}
  </g>`;
}

// ── Schlittschuhläufer, die übers Eis gleiten ──
function skaters() {
  const skater = (cls, x, y, coat, hat, scarf) => `
    <g class="${cls}">
      <g transform="translate(${x} ${y})">
        <ellipse cx="0" cy="44" rx="20" ry="4" fill="#0003" />
        <path d="M-4 22 l-10 20 M4 22 l12 18" stroke="#2b2f3a" stroke-width="6" stroke-linecap="round" />
        <path d="M-20 42 h14 M10 40 h14" stroke="#c0c4cc" stroke-width="3" stroke-linecap="round" />
        <path d="M-10 -10 L10 -10 L14 24 L-14 24Z" fill="${coat}" />
        <path d="M-10 -4 l-18 12 M10 -4 l20 -8" stroke="${coat}" stroke-width="6" stroke-linecap="round" />
        <circle cx="0" cy="-20" r="10" fill="#f2c9a0" />
        <path d="M-10 -22 q 10 -18 20 0Z" fill="${hat}" /><circle cx="0" cy="-32" r="4" fill="#fff" />
        <path d="M-9 -10 h18 l14 6" stroke="${scarf}" stroke-width="5" stroke-linecap="round" fill="none" />
      </g>
    </g>`;
  return `
    ${skater('d10-glide', 560, 600, '#2b6cb0', '#c8102e', '#ffd34d')}
    ${skater('d10-glide d10-glide2', 820, 640, '#c8102e', '#1f7a4d', '#f4f8ff')}
    <!-- kleiner Wichtel mit Eislauf-Pinguin-Hilfe -->
    <g class="d10-glide d10-glide3">
      <g transform="translate(980 700)">
        <ellipse cx="0" cy="30" rx="26" ry="4" fill="#0003" />
        <ellipse cx="14" cy="10" rx="14" ry="20" fill="#1c1f27" /><ellipse cx="16" cy="12" rx="9" ry="14" fill="#fff" />
        <circle cx="12" cy="-8" r="9" fill="#1c1f27" /><circle cx="15" cy="-10" r="2" fill="#fff" /><path d="M20 -8 l6 2 l-6 2Z" fill="#f0b020" />
        <path d="M2 28 h10 M16 28 h10" stroke="#f0b020" stroke-width="3" stroke-linecap="round" />
        <path d="M-14 6 h18" stroke="#c8102e" stroke-width="4" />
        <circle cx="-16" cy="-2" r="8" fill="#f2c9a0" /><path d="M-24 -4 q 8 -16 16 0Z" fill="#7a3ea8" />
        <path d="M-20 6 l-4 20 M-12 6 l2 20" stroke="#2b2f3a" stroke-width="4" stroke-linecap="round" />
      </g>
    </g>`;
}

// Spot: Eishockeytor mit Schlittschuhen am Netz → neue Schlittschuhe
function torSpot() {
  let net = '';
  for (let i = 0; i <= 8; i++) net += `<line x1="${1090 + i * 12}" y1="584" x2="${1100 + i * 10}" y2="642" stroke="#f4f8ff" stroke-width="1" opacity=".55" />`;
  for (let j = 0; j <= 5; j++) net += `<line x1="${1090 + j * 2}" y1="${584 + j * 11.6}" x2="${1186 - j * 1}" y2="${584 + j * 11.6}" stroke="#f4f8ff" stroke-width="1" opacity=".55" />`;
  return `
  <g class="spot" data-spot="tor">
    <rect x="1070" y="560" width="140" height="100" fill="transparent" />
    <ellipse cx="1138" cy="650" rx="70" ry="8" fill="#0003" />
    ${net}
    <path d="M1086 646 V584 H1190 V646" stroke="#d01c2a" stroke-width="6" fill="none" stroke-linejoin="round" />
    <path d="M1084 584 h108" stroke="#f4f8ff" stroke-width="5" stroke-linecap="round" />
    <!-- Schlittschuhe hängen an den Schnürsenkeln -->
    <g class="mover mover-d10skates">
      <path d="M1120 586 q 10 14 22 0" stroke="#f4f8ff" stroke-width="1.6" fill="none" />
      <path d="M1112 600 h14 v14 h8 v6 h-22Z" fill="#f4ead4" stroke="#999" />
      <path d="M1110 624 h28" stroke="#c0c4cc" stroke-width="2.5" stroke-linecap="round" />
      <path d="M1138 598 h14 v14 h8 v6 h-22Z" fill="#f4ead4" stroke="#999" />
      <path d="M1136 622 h28" stroke="#c0c4cc" stroke-width="2.5" stroke-linecap="round" />
    </g>
    <!-- Puck und Schläger -->
    <ellipse cx="1060" cy="650" rx="8" ry="3" fill="#111" />
    <path d="M1200 600 l-14 50 h-22" stroke="#8a5a33" stroke-width="5" stroke-linecap="round" fill="none" />
    ${giftBox(1138, 618, '#2b6cb0', '#f4f8ff', 0.8)}
  </g>`;
}

// Spot: Eisloch mit Angel und Flaschenpost → geheimer Brief
function eislochSpot() {
  return `
  <g class="spot" data-spot="eisloch">
    <rect x="610" y="700" width="140" height="90" fill="transparent" />
    <ellipse cx="680" cy="752" rx="46" ry="14" fill="#0b1a33" />
    <ellipse cx="680" cy="750" rx="46" ry="14" fill="none" stroke="#dff1ff" stroke-width="4" />
    <ellipse class="d10-ripple" cx="680" cy="752" rx="20" ry="5" fill="none" stroke="#7ed8ff" stroke-width="1.4" />
    <!-- Angel -->
    <path d="M736 780 L668 702" stroke="#8a5a33" stroke-width="4" stroke-linecap="round" />
    <path d="M668 702 Q 672 726 674 748" stroke="#ddd" stroke-width="1" fill="none" />
    <circle cx="674" cy="744" r="3.5" fill="#d01c2a" />
    <!-- Eimer -->
    <path d="M714 740 h26 l-4 30 h-18Z" fill="#2b6cb0" /><path d="M714 740 q 13 -14 26 0" stroke="#999" stroke-width="1.5" fill="none" />
    <!-- Flaschenhals ragt aus dem Wasser -->
    <g class="mover mover-d10bottle">
      <path d="M648 752 l-8 -22 l6 -2 l8 22Z" fill="#5fae8c" opacity=".85" />
      <rect x="637" y="724" width="7" height="6" rx="1" transform="rotate(-20 640 727)" fill="#a8622a" />
      <path d="M646 742 l-3 -8" stroke="#f3e3bf" stroke-width="3" />
    </g>
    ${scroll(680, 736)}
  </g>`;
}

// Spot: Fuchs auf Schlittschuhen (Ablenkung)
function fuchsSpot() {
  return `
  <g class="spot decoy" data-spot="fuchs">
    <rect x="400" y="660" width="110" height="90" fill="transparent" />
    <ellipse cx="452" cy="738" rx="40" ry="6" fill="#0003" />
    <g class="d10-twirl">
      <path d="M470 708 q 40 -6 38 -34 q -18 18 -34 16Z" fill="#d9692a" /><path d="M506 676 q -4 8 -12 10 q 8 -2 14 -10Z" fill="#fff" />
      <ellipse cx="452" cy="704" rx="22" ry="18" fill="#d9692a" />
      <ellipse cx="450" cy="710" rx="12" ry="11" fill="#fff4e6" />
      <path d="M440 720 l-4 14 M462 720 l4 14" stroke="#3a2414" stroke-width="4" stroke-linecap="round" />
      <path d="M428 734 h14 M460 734 h14" stroke="#c0c4cc" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="446" cy="680" r="14" fill="#d9692a" />
      <path d="M434 672 l-4 -14 l10 8Z M454 670 l6 -12 l2 14Z" fill="#d9692a" />
      <path d="M440 686 l-12 4 l12 2Z" fill="#fff4e6" /><circle cx="428" cy="690" r="2" fill="#111" />
      <circle cx="444" cy="678" r="2" fill="#111" />
      <path d="M436 694 q 12 6 26 0" stroke="#2b6cb0" stroke-width="6" stroke-linecap="round" fill="none" />
      <path d="M460 694 l6 14" stroke="#2b6cb0" stroke-width="5" stroke-linecap="round" />
    </g>
  </g>`;
}

// ── Ufer rechts: verschneite Tanne, Bank, Staffelei, Schneemann ──
function shoreTrees() {
  let s = '';
  s += pine(1540, 830, 260, '#173a33');
  s += pine(1480, 840, 170, '#1c4438');
  s += pine(40, 840, 220, '#173a33');
  return s;
}

// Spot: Bonsai im Topf unter der großen Tanne links → Winterharter Bonsai
function tanneSpot() {
  return `
  <g class="spot" data-spot="tanne" transform="translate(110 0)">
    <rect x="30" y="740" width="110" height="100" fill="transparent" />
    <!-- Schneehaufen, aus dem ein Topf lugt -->
    <path d="M30 830 q 20 -50 60 -46 q 40 -4 52 46Z" fill="#f4f8ff" />
    <g class="mover mover-d10snowpile"><path d="M44 826 q 14 -36 46 -34 q 30 2 40 34Z" fill="#e7eefb" /><circle cx="70" cy="800" r="10" fill="#f6f9ff" /></g>
    <path d="M92 800 l6 -18 l6 18Z" fill="#b5532f" />
    <path d="M98 782 q -6 -12 4 -18 q 10 0 6 10" stroke="#2f6b3a" stroke-width="4" fill="none" stroke-linecap="round" />
    <circle cx="104" cy="764" r="5" fill="#2f6b3a" /><circle cx="96" cy="768" r="4" fill="#3a7a46" />
    ${giftBox(86, 792, '#1f7a4d', '#ffd34d', 0.8)}
  </g>`;
}

// Spot: Bank mit Buch → Lesezeichen mit Mini-Leselampe
function bankSpot() {
  return `
  <g class="spot" data-spot="bank">
    <rect x="1150" y="720" width="190" height="100" fill="transparent" />
    <ellipse cx="1245" cy="816" rx="100" ry="10" fill="#0003" />
    <rect x="1160" y="722" width="170" height="10" rx="3" fill="#7a4a2a" />
    <rect x="1160" y="738" width="170" height="10" rx="3" fill="#7a4a2a" />
    <rect x="1156" y="764" width="178" height="12" rx="3" fill="#8a5a33" />
    <path d="M1172 776 v36 M1318 776 v36 M1172 732 v32 M1318 732 v32" stroke="#3a2414" stroke-width="6" />
    <path d="M1158 722 q 40 -10 86 -2 q 44 -6 86 2" stroke="#f4f8ff" stroke-width="5" fill="none" stroke-linecap="round" />
    <path d="M1156 764 q 50 -8 90 -2 q 50 -6 88 2" stroke="#f4f8ff" stroke-width="5" fill="none" stroke-linecap="round" />
    <!-- karierte Decke -->
    <path d="M1260 756 h56 l4 22 h-60Z" fill="#c8102e" /><path d="M1270 756 v22 M1284 756 v22 M1298 756 v22 M1260 764 h58 M1262 772 h58" stroke="#7a0d18" stroke-width="2" />
    <!-- Buch -->
    <rect x="1196" y="754" width="44" height="10" rx="2" fill="#f4ead4" />
    <g class="mover mover-book"><rect x="1196" y="748" width="44" height="8" rx="2" fill="#2b5d3a" /><rect x="1212" y="748" width="4" height="8" fill="#ffd34d" /></g>
    <path d="M1230 764 l2 10 l3 -4 l3 4 l1 -10" fill="#c8102e" />
    <!-- Thermoskanne -->
    <rect x="1300" y="732" width="14" height="32" rx="3" fill="#2b6cb0" /><rect x="1302" y="726" width="10" height="7" rx="2" fill="#c0c4cc" />
    ${giftBox(1218, 744, '#7a3ea8', '#ffd34d', 0.75)}
  </g>`;
}

// Spot: Staffelei mit Schlossbild → Aquarellkasten
function staffeleiSpot() {
  return `
  <g class="spot" data-spot="staffelei">
    <rect x="1370" y="580" width="110" height="200" fill="transparent" />
    <path d="M1392 780 L1424 590 L1456 780 M1424 590 L1424 780" stroke="#8a5a33" stroke-width="5" stroke-linecap="round" fill="none" />
    <rect x="1384" y="680" width="80" height="6" fill="#6b4226" />
    <!-- Bild -->
    <rect x="1386" y="614" width="76" height="64" fill="#f8f4ea" stroke="#6b4226" stroke-width="3" />
    <rect x="1390" y="618" width="68" height="34" fill="#4a5486" />
    <rect x="1390" y="652" width="68" height="22" fill="#cfe4f5" />
    <path d="M1416 652 v-16 h12 v16 M1432 652 v-24 h6 v24" fill="#e9e4f2" />
    <path d="M1414 636 l8 -8 l8 8Z M1430 628 l5 -10 l5 10Z" fill="#3f5f8a" />
    <circle cx="1446" cy="626" r="4" fill="#fff8de" />
    <!-- Tuch über der Ecke -->
    <g class="mover mover-d10cloth"><path d="M1380 610 q 40 -6 50 6 q -6 24 -20 34 q -18 -6 -30 -14Z" fill="#c8102e" /><path d="M1388 616 q 10 14 22 30" stroke="#7a0d18" stroke-width="1.5" fill="none" /></g>
    <!-- Pinsel im Becher -->
    <rect x="1446" y="690" width="12" height="16" rx="2" fill="#f4ead4" /><path d="M1450 690 l-3 -14 M1454 690 l3 -12" stroke="#8a5a33" stroke-width="2" /><circle cx="1447" cy="675" r="2" fill="#2b6cb0" /><circle cx="1457" cy="677" r="2" fill="#d01c2a" />
    ${giftBox(1402, 648, '#ffb000', '#c8102e', 0.75)}
  </g>`;
}

// Spot: Schneemann (Ablenkung)
function schneemannSpot() {
  return `
  <g class="spot decoy" data-spot="schneemann">
    <rect x="860" y="700" width="110" height="130" fill="transparent" />
    <ellipse cx="914" cy="826" rx="50" ry="8" fill="#0003" />
    <circle cx="914" cy="792" r="36" fill="#f6f9ff" stroke="#c9d8ef" stroke-width="2" />
    <circle cx="914" cy="744" r="26" fill="#f6f9ff" stroke="#c9d8ef" stroke-width="2" />
    <circle cx="914" cy="782" r="3" fill="#333" /><circle cx="914" cy="798" r="3" fill="#333" />
    <circle cx="905" cy="738" r="2.6" fill="#222" /><circle cx="922" cy="738" r="2.6" fill="#222" />
    <path d="M912 746 l20 4 l-20 3Z" fill="#f07a1c" />
    <path d="M904 756 q 10 6 20 0" stroke="#333" stroke-width="2" fill="none" stroke-dasharray="2 3" />
    <!-- Ohrenschützer -->
    <path d="M890 734 q 24 -34 48 0" stroke="#7a3ea8" stroke-width="4" fill="none" />
    <circle cx="890" cy="738" r="8" fill="#ff7de9" /><circle cx="938" cy="738" r="8" fill="#ff7de9" />
    <path d="M896 766 q 18 8 36 0 l4 30" stroke="#1f7a4d" stroke-width="8" stroke-linecap="round" fill="none" />
    <path d="M880 784 l-30 -24 M948 784 l26 -30" stroke="#6b4226" stroke-width="4" stroke-linecap="round" />
    <!-- Schlittschuhe auf dem Kopf? Nein: ein Eisstock -->
    <g transform="translate(966 812)"><ellipse rx="14" ry="6" fill="#c0392b" /><rect x="-3" y="-16" width="6" height="12" fill="#3a2414" /><path d="M0 -16 q 10 -4 12 4" stroke="#3a2414" stroke-width="4" fill="none" /></g>
  </g>`;
}

// ── Schneefall über die ganze Szene ──
function snowfall() {
  let s = '';
  for (let i = 0; i < 120; i++) {
    s += `<circle class="d10-snow" style="--d:${r(0, 14).toFixed(2)}s;--t:${r(9, 16).toFixed(2)}s;--x:${r(-50, 50).toFixed(0)}px" cx="${f(r(0, 1600))}" cy="-20" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.55, 1))}" />`;
  }
  return `<g pointer-events="none">${s}</g>`;
}

export function buildSvg() {
  seed = 1010;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eislaufnacht am Alpsee">
  <defs>
    <linearGradient id="d10sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1435" /><stop offset=".55" stop-color="#3b3f7a" /><stop offset=".85" stop-color="#9a6f9e" /><stop offset="1" stop-color="#e3a08a" /></linearGradient>
    <linearGradient id="d10ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb6d8" /><stop offset=".35" stop-color="#7b95c2" /><stop offset="1" stop-color="#4c6496" /></linearGradient>
    <linearGradient id="d10wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0" /><stop offset="1" stop-color="#6a6a9a" stop-opacity=".35" /></linearGradient>
    <linearGradient id="d10aurora" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5fffc0" stop-opacity="0" /><stop offset=".5" stop-color="#7dffd0" /><stop offset="1" stop-color="#b07dff" stop-opacity="0" /></linearGradient>
    <radialGradient id="d10moonGlow"><stop offset="0" stop-color="#fff6d5" stop-opacity=".45" /><stop offset="1" stop-color="#fff6d5" stop-opacity="0" /></radialGradient>
    <radialGradient id="d10castleGlow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".25" /><stop offset="1" stop-color="#ffd27a" stop-opacity="0" /></radialGradient>
    <radialGradient id="d10hutGlow" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#ffcf6a" /><stop offset="1" stop-color="#c96a1c" /></radialGradient>
    <radialGradient id="d10lamp"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".7" /><stop offset="1" stop-color="#ffe9a0" stop-opacity="0" /></radialGradient>
    <radialGradient id="d10sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d10vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".5" /></radialGradient>
    <filter id="d10glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  </defs>
  ${sky()}
  ${mountains()}
  ${castle()}
  ${ice()}
  ${stringLights()}
  ${skaters()}
  ${hut()}
  ${maroniSpot()}
  ${punschSpot()}
  ${herzSpot()}
  ${torSpot()}
  ${fuchsSpot()}
  ${eislochSpot()}
  ${schneemannSpot()}
  ${shoreTrees()}
  ${tanneSpot()}
  ${bankSpot()}
  ${staffeleiSpot()}
  ${snowfall()}
  <rect width="1600" height="900" fill="url(#d10vignette)" pointer-events="none" />
</svg>`;
}

export const DAY10 = {
  day: 10,
  title: 'Eislaufnacht am Alpsee',
  intro: 'Der Bergsee ist zugefroren, und hoch oben auf dem Felsen leuchtet das Märchenschloss in der Dämmerung. ' +
    'Am Ufer duftet es nach Punsch und heißen Maroni, auf dem Eis drehen Wichtel und ein sehr ehrgeiziger Fuchs ihre Runden. ' +
    'Zwischen Kufenspuren und Schneehaufen sind sechs Geschenke und ein geheimer Brief versteckt – schau genau hin!',
  buildSvg,
  spots: [
    { id: 'tor', kind: 'gift', giftId: 'schlittschuhe' },
    { id: 'herz', kind: 'gift', giftId: 'lebkuchenherz' },
    { id: 'punsch', kind: 'gift', giftId: 'sommelier' },
    { id: 'staffelei', kind: 'gift', giftId: 'aquarell' },
    { id: 'tanne', kind: 'gift', giftId: 'bonsai' },
    { id: 'bank', kind: 'gift', giftId: 'lesezeichen' },
    { id: 'eisloch', kind: 'message' },
    { id: 'fuchs', kind: 'decoy', text: 'Der Fuchs setzt zur dreifachen Pirouette an … und landet elegant auf dem Hosenboden. „Das war Absicht!“ Geschenke hat er keine, nur blaue Flecken.' },
    { id: 'maroni', kind: 'decoy', text: 'Autsch, heiß! Die Maroni knistern fröhlich in der Pfanne. Lecker – aber leider kein Geschenk.' },
    { id: 'schneemann', kind: 'decoy', text: '„Psst, ich warte auf meinen Eisstock-Partner“, flüstert der Schneemann. „Der ist allerdings schon im März geschmolzen …“' },
  ],
};
