// Tag 5 · Zuhause am See – Campingplatz bei Luxburg (Egnach) am Bodensee
// Mitten im Dezember ist hier Sommer: Wohnwagen, großer Garten, Feuerschale mit Würsten, Badehosen am Hag,
// ein Border Collie mit Hühnchen-Mütze – und am Himmel fliegt ein Rentier mit Helm vorbei.
// Jeder Spot ist eine <g class="spot" data-spot="…">. Beim Antippen bekommt er die Klasse "open".

let seed = 55;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#d4202a', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d05sparkle)" />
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
      <circle r="38" fill="url(#d05sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glint = (x, y, s = 1) =>
  `<path class="twinkle" style="--d:${r(0, 2).toFixed(2)}s" transform="translate(${x} ${y}) scale(${s})" d="M0 -8 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" fill="#fff" />`;

const cloud = (x, y, sc) => `
  <g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="10" rx="100" ry="26" fill="#fff" />
    <circle cx="-46" cy="0" r="30" fill="#fff" /><circle cx="0" cy="-16" r="42" fill="#fff" /><circle cx="50" cy="-2" r="32" fill="#fff" />
    <ellipse cx="0" cy="22" rx="90" ry="10" fill="#cfe3f5" opacity=".7" />
  </g>`;

function sky() {
  let s = '<rect width="1600" height="900" fill="url(#d05sky)" />';
  // Sommersonne
  s += `<g transform="translate(1310 120)"><g class="d05-spin">
    ${Array.from({ length: 12 }, (_, i) => `<path d="M0 -70 L8 -100 L-8 -100Z" fill="#ffe27a" opacity=".7" transform="rotate(${i * 30})" />`).join('')}
  </g></g>
  <circle cx="1310" cy="120" r="80" fill="#fff6c8" opacity=".35" />
  <circle cx="1310" cy="120" r="54" fill="#ffe066" />
  <path d="M1290 110 q 6 -6 12 0 M1318 110 q 6 -6 12 0" stroke="#e0a100" stroke-width="3" fill="none" />
  <path d="M1292 134 q 18 14 36 0" stroke="#e0a100" stroke-width="3" fill="none" />`;
  s += `<g class="d04-drift">${cloud(260, 110, 0.9)}${cloud(860, 70, 0.6)}</g>`;
  s += `<g class="d05-drift2">${cloud(620, 170, 0.5)}${cloud(1500, 250, 0.45)}</g>`;
  // Möwen
  s += '<g pointer-events="none" fill="none" stroke="#3a4a5a" stroke-width="2.5" stroke-linecap="round">';
  [[480, 230], [520, 250], [1040, 200], [180, 260]].forEach(([x, y], i) => {
    s += `<g class="d05-gull" style="animation-delay:-${i * 0.7}s"><path d="M${x - 14} ${y} q 7 -9 14 0 q 7 -9 14 0" /></g>`;
  });
  return s + '</g>';
}

// Rentier mit Helm (Ablenkung) – fliegt quer über den Himmel
function reindeerSpot() {
  return `
  <g class="spot decoy" data-spot="rentier">
    <g class="d05-fly"><g class="d05-flybob">
      <rect x="-70" y="-60" width="150" height="110" fill="#000" opacity="0" />
      <!-- Schal -->
      <path d="M22 -14 C 10 -6, -4 4, -22 2" fill="none" stroke="#c8102e" stroke-width="7" stroke-linecap="round" class="d05-scarf" />
      <!-- Körper -->
      <ellipse cx="0" cy="0" rx="40" ry="17" fill="#9a6b42" />
      <ellipse cx="2" cy="6" rx="28" ry="8" fill="#e8d2b0" />
      <path d="M-34 4 l-22 12 M-28 8 l-18 18 M26 8 l14 18 M32 4 l20 12" stroke="#7a5030" stroke-width="7" stroke-linecap="round" />
      <path d="M-40 -6 l-10 -6 l4 10Z" fill="#e8d2b0" />
      <!-- Kopf -->
      <path d="M28 -8 C 36 -24, 44 -30, 50 -32 L60 -20 C 52 -16, 44 -8, 38 4Z" fill="#9a6b42" />
      <ellipse cx="62" cy="-28" rx="16" ry="11" fill="#9a6b42" />
      <circle cx="76" cy="-26" r="5" fill="#e1262c" class="glow-pulse" />
      <circle cx="60" cy="-32" r="2.4" fill="#222" />
      <!-- Geweih -->
      <path d="M52 -40 l-6 -18 l-8 -4 M47 -54 l6 -8 M60 -40 l4 -20 l8 -6 M63 -54 l-6 -8" fill="none" stroke="#6a4424" stroke-width="3" stroke-linecap="round" />
      <!-- Helm -->
      <path d="M44 -36 C 46 -52, 76 -52, 76 -34Z" fill="#2b6cb0" stroke="#1a3f6a" stroke-width="2" />
      <path d="M50 -44 C 56 -50, 66 -50, 72 -44" stroke="#fff" stroke-width="3" fill="none" />
      <path d="M46 -34 L76 -34" stroke="#1a3f6a" stroke-width="3" />
      <path d="M50 -34 L56 -22" stroke="#1a3f6a" stroke-width="2" />
      <!-- Postpaket -->
      <rect x="-14" y="-28" width="22" height="16" rx="2" fill="#d9a066" stroke="#8a5a2a" />
      <path d="M-3 -28 v16 M-14 -20 h22" stroke="#c8102e" stroke-width="2" />
    </g></g>
  </g>`;
}

function farShore() {
  return `
  <!-- Alpen im Dunst (immerhin ein bisschen Schnee!) -->
  <path d="M1000 380 L1080 300 L1130 330 L1210 250 L1270 300 L1340 240 L1420 310 L1500 270 L1600 320 L1600 380Z" fill="#a9bfd8" />
  <path d="M1210 250 L1186 276 L1206 272 L1222 286 L1240 270Z M1340 240 L1314 268 L1336 264 L1352 278 L1370 262Z M1080 300 L1062 318 L1082 314 L1096 322Z M1500 270 L1478 292 L1500 288 L1518 298Z" fill="#fff" />
  <!-- Deutsches Ufer -->
  <path d="M0 372 C 120 352, 260 360, 400 350 S 700 362, 860 356 S 1100 368, 1300 362 L1600 366 L1600 384 L0 384Z" fill="#7d9bb8" />
  <g fill="#e9eef4" opacity=".9">
    <rect x="340" y="344" width="6" height="14" /><path d="M338 344 l5 -12 l5 12Z" />
    <rect x="360" y="350" width="16" height="8" /><rect x="380" y="352" width="10" height="6" />
    <rect x="700" y="348" width="22" height="9" /><rect x="726" y="350" width="10" height="7" />
  </g>
  <!-- Zeppelin über Friedrichshafen -->
  <g class="d05-zep" pointer-events="none">
    <ellipse cx="520" cy="300" rx="40" ry="11" fill="#eef2f6" stroke="#b8c4d2" />
    <rect x="512" y="309" width="14" height="5" rx="2" fill="#9aa8b8" />
    <path d="M478 300 l-8 -8 l0 16Z" fill="#c9d3de" />
  </g>`;
}

function lake() {
  let s = '<rect y="380" width="1600" height="160" fill="url(#d05lake)" />';
  // Sonnenglitzern
  s += '<g pointer-events="none">';
  for (let i = 0; i < 26; i++) {
    s += `<rect class="twinkle" style="--d:${r(0, 2).toFixed(2)}s" x="${f(r(1180, 1440))}" y="${f(r(390, 500))}" width="${f(r(10, 30))}" height="2" fill="#fff8c8" opacity=".8" />`;
  }
  for (let i = 0; i < 30; i++) {
    const x = r(0, 1600), y = r(392, 520), w = r(16, 44);
    s += `<g class="d04-wave" style="animation-delay:-${r(0, 5).toFixed(2)}s"><path d="M${f(x)} ${f(y)} q ${f(w / 4)} -4 ${f(w / 2)} 0 t ${f(w / 2)} 0" fill="none" stroke="#e6fbff" stroke-width="2" opacity="${f(r(0.3, 0.7))}" /></g>`;
  }
  s += '</g>';
  // Segelboote
  const sail = (x, y, sc, c, d) => `
    <g transform="translate(${x} ${y}) scale(${sc})"><g class="d04-bob" style="animation-delay:${d}s">
      <path d="M-30 0 L30 0 L22 10 L-22 10Z" fill="#fff" stroke="#5a6a7a" />
      <line x1="0" y1="0" x2="0" y2="-62" stroke="#5a6a7a" stroke-width="2" />
      <path d="M2 -60 L2 -4 L32 -4Z" fill="${c}" /><path d="M-2 -54 L-2 -6 L-24 -6Z" fill="#fff" />
    </g></g>`;
  s += sail(300, 440, 0.8, '#ff6b6b', -0.5) + sail(760, 420, 0.55, '#ffd93d', -1.4) + sail(1080, 462, 0.9, '#4cc9f0', -2);
  // Kursschiff
  s += `<g transform="translate(560 404)"><g class="d05-ship">
    <path d="M-60 0 L60 0 L50 12 L-52 12Z" fill="#fff" stroke="#3a4a5a" />
    <rect x="-40" y="-12" width="70" height="12" fill="#f4f7fb" stroke="#3a4a5a" />
    <rect x="-34" y="-9" width="58" height="5" fill="#4d88bf" />
    <rect x="6" y="-24" width="10" height="12" fill="#c8102e" />
    <g class="smoke" style="animation-duration:5s"><circle cx="11" cy="-28" r="5" fill="#fff" opacity=".7" /></g>
  </g></g>`;
  return s;
}

// Luxburg-Hafen mit Steg und Schlösschen rechts
function harbor() {
  return `
  <g transform="translate(1440 392)">
    <rect x="-40" y="0" width="80" height="60" fill="#f1e6d2" stroke="#c2ad8a" />
    <path d="M-48 2 L0 -36 L48 2Z" fill="#b45a3a" />
    <rect x="30" y="-40" width="26" height="100" fill="#efe1c6" stroke="#c2ad8a" />
    <path d="M26 -40 L43 -66 L60 -40Z" fill="#7a4030" />
    <rect x="38" y="-26" width="10" height="14" rx="5" fill="#ffd27a" class="glow-pulse" />
    ${[-28, -8, 12].map(x => `<rect x="${x}" y="18" width="12" height="16" fill="#8fb4d6" stroke="#fff" stroke-width="2" />`).join('')}
    <path d="M-30 -14 l60 0" stroke="#5a8a4a" stroke-width="4" stroke-dasharray="4 6" />
    <!-- Schweizer Fähnchen -->
    <line x1="43" y1="-66" x2="43" y2="-90" stroke="#555" stroke-width="2" />
    <g class="d05-flag"><rect x="43" y="-90" width="22" height="16" fill="#d52b1e" /><path d="M54 -86 v8 M50 -82 h8" stroke="#fff" stroke-width="3" /></g>
  </g>
  <rect x="1180" y="498" width="260" height="10" fill="#8a6a4a" />
  ${[1190, 1240, 1290, 1340, 1390, 1430].map(x => `<rect x="${x}" y="498" width="6" height="26" fill="#6a4a2a" />`).join('')}
  <g transform="translate(1310 494)"><g class="d04-bob" style="animation-delay:-.8s">
    <path d="M-26 0 L26 0 L20 8 L-20 8Z" fill="#fff" stroke="#5a6a7a" /><line x1="0" y1="0" x2="0" y2="-48" stroke="#5a6a7a" stroke-width="2" />
  </g></g>`;
}

function shore() {
  let s = `
  <!-- Kiesstrand -->
  <path d="M0 520 C 200 506, 420 520, 700 512 S 1200 522, 1600 514 L1600 560 L0 560Z" fill="#e8d8b4" />
  <!-- Rasen -->
  <path d="M0 556 C 300 540, 600 552, 900 544 S 1400 552, 1600 546 L1600 900 L0 900Z" fill="url(#d05grass)" />`;
  // Schilf
  s += '<g class="d05-reed" pointer-events="none">';
  for (let i = 0; i < 16; i++) {
    const x = 20 + i * 9 + r(-3, 3);
    s += `<path d="M${f(x)} 540 q ${f(r(-6, 6))} -30 ${f(r(-4, 4))} -${f(r(36, 56))}" stroke="#7a9a4a" stroke-width="2.5" fill="none" />`;
    if (i % 3 === 0) s += `<rect x="${f(x - 2)}" y="${f(500 - r(0, 10))}" width="5" height="14" rx="2" fill="#7a4a26" />`;
  }
  s += '</g>';
  // Grashalme und Blumen
  s += '<g pointer-events="none">';
  for (let i = 0; i < 70; i++) {
    const x = r(0, 1600), y = r(580, 890);
    s += `<path d="M${f(x)} ${f(y)} l -3 -9 M${f(x)} ${f(y)} l 3 -10" stroke="#3f8a3a" stroke-width="2" />`;
  }
  const colors = ['#fff', '#ffd93d', '#ff8fb1', '#c58bff'];
  for (let i = 0; i < 40; i++) {
    const x = r(0, 1600), y = r(600, 890);
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r(2.5, 4))}" fill="${colors[i % 4]}" /><circle cx="${f(x)}" cy="${f(y)}" r="1.3" fill="#e0a100" />`;
  }
  return s + '</g>';
}

// Sand-Schneemann am Strand – der einzige Schneemann weit und breit
function sandman() {
  return `
  <g transform="translate(980 530)" pointer-events="none">
    <circle cx="0" cy="10" r="14" fill="#e2c891" stroke="#c6a868" />
    <circle cx="0" cy="-10" r="10" fill="#e2c891" stroke="#c6a868" />
    <path d="M2 -10 l10 2 l-10 2Z" fill="#ff8a2a" /><circle cx="-3" cy="-13" r="1.4" fill="#333" /><circle cx="4" cy="-13" r="1.4" fill="#333" />
    <path d="M-8 -18 L8 -18 L5 -28 L-5 -28Z" fill="#ffcc33" /><ellipse cx="0" cy="-18" rx="11" ry="2.5" fill="#ffcc33" />
    <path d="M-6 -12 h12" stroke="#222" stroke-width="2.5" />
    <circle cx="-6" cy="-12" r="3.5" fill="none" stroke="#222" stroke-width="1.5" /><circle cx="6" cy="-12" r="3.5" fill="none" stroke="#222" stroke-width="1.5" />
  </g>`;
}

function trees() {
  const palm = (x, y, sc) => `
    <g transform="translate(${x} ${y}) scale(${sc})">
      <path d="M0 0 C -4 -40, 4 -80, 10 -120" stroke="#8a5a2a" stroke-width="12" fill="none" />
      <g class="d05-palm"><g transform="translate(10 -120)">
        ${[-150, -110, -60, -20, 20].map(a => `<path d="M0 0 q ${f(Math.cos((a * Math.PI) / 180) * 40)} ${f(Math.sin((a * Math.PI) / 180) * 40 - 10)} ${f(Math.cos((a * Math.PI) / 180) * 70)} ${f(Math.sin((a * Math.PI) / 180) * 70 + 20)}" stroke="#2f9a4a" stroke-width="14" fill="none" stroke-linecap="round" />`).join('')}
        <circle cx="-6" cy="6" r="6" fill="#c8102e" /><circle cx="8" cy="8" r="6" fill="#ffd34d" /><circle cx="0" cy="14" r="5" fill="#2b6cb0" />
      </g></g>
    </g>`;
  return `
  <!-- großer Apfelbaum hinten links -->
  <g pointer-events="none">
    <rect x="96" y="420" width="22" height="130" fill="#7a4a26" />
    <circle cx="106" cy="400" r="70" fill="#3f8a3a" /><circle cx="60" cy="430" r="46" fill="#4a9a44" /><circle cx="150" cy="430" r="50" fill="#4a9a44" />
    ${[[80, 390], [130, 410], [100, 440], [150, 380], [60, 420]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#e1262c" />`).join('')}
  </g>
  <!-- Palme im Kübel mit Christbaumkugeln -->
  <g pointer-events="none">
    ${palm(1530, 700, 1)}
    <path d="M1500 700 L1564 700 L1556 744 L1508 744Z" fill="#c96a3a" stroke="#8a4020" stroke-width="2" />
  </g>`;
}

// Wohnwagen
function caravan() {
  let lights = '';
  for (let i = 0; i <= 14; i++) {
    const x = 230 + i * 26;
    const y = 468 + Math.sin(i * 0.9) * 4 + 6;
    lights += `<circle class="twinkle" style="--d:${(i * 0.21).toFixed(2)}s" cx="${x}" cy="${f(y)}" r="5" fill="${['#ff5a6e', '#ffd93d', '#6bdc7b', '#4cc9f0'][i % 4]}" />`;
  }
  return `
  <g>
    <ellipse cx="420" cy="712" rx="230" ry="16" fill="#0003" />
    <!-- Aufbau -->
    <path d="M210 500 C 210 470, 230 460, 260 460 L600 460 C 630 460, 640 480, 640 510 L640 690 L210 690Z" fill="#fbf7ee" stroke="#b9ad96" stroke-width="3" />
    <path d="M210 600 L640 600 L640 640 L210 640Z" fill="#4aa3a0" />
    <path d="M210 646 L640 646" stroke="#e0a100" stroke-width="5" />
    <path d="M226 476 C 236 468, 248 466, 262 466" stroke="#fff" stroke-width="5" fill="none" />
    <!-- Fenster -->
    <rect x="236" y="510" width="90" height="62" rx="16" fill="#9fd0ec" stroke="#6a7a8a" stroke-width="4" />
    <path d="M244 520 l26 0 l-26 30Z" fill="#fff" opacity=".5" />
    <path d="M236 528 C 260 536, 300 536, 326 528" fill="none" stroke="#ff8fb1" stroke-width="10" />
    <!-- Kaktus im Fenster -->
    <rect x="296" y="548" width="16" height="14" fill="#c96a3a" />
    <path d="M304 548 v-22 M304 536 h-8 v-8 M304 532 h8 v-8" stroke="#3f8a3a" stroke-width="6" stroke-linecap="round" fill="none" />
    <!-- Tür -->
    <rect x="472" y="500" width="74" height="168" rx="10" fill="#f4ecdc" stroke="#6a7a8a" stroke-width="3" />
    <rect x="484" y="514" width="50" height="40" rx="10" fill="#9fd0ec" stroke="#6a7a8a" stroke-width="2" />
    <circle cx="534" cy="600" r="4" fill="#6a7a8a" />
    <!-- Türkranz mit Sonnenbrille -->
    <circle cx="509" cy="584" r="15" fill="none" stroke="#2f8f4a" stroke-width="7" />
    <circle cx="500" cy="574" r="3" fill="#ff5a6e" /><circle cx="520" cy="590" r="3" fill="#ff5a6e" />
    <path d="M498 582 h22" stroke="#222" stroke-width="2" /><rect x="496" y="580" width="9" height="6" rx="2" fill="#222" /><rect x="512" y="580" width="9" height="6" rx="2" fill="#222" />
    <!-- Treppchen -->
    <rect x="474" y="676" width="70" height="10" fill="#9aa8b8" /><rect x="480" y="690" width="58" height="8" fill="#8a98a8" />
    <!-- Fenster rechts -->
    <rect x="566" y="510" width="56" height="50" rx="12" fill="#9fd0ec" stroke="#6a7a8a" stroke-width="4" />
    <!-- Räder -->
    <circle cx="350" cy="692" r="28" fill="#333" /><circle cx="350" cy="692" r="12" fill="#bbb" />
    <path d="M314 664 C 324 646, 376 646, 386 664" fill="#e6dfd0" stroke="#b9ad96" stroke-width="3" />
    <!-- Lichterkette -->
    <path d="M230 474 ${Array.from({ length: 15 }, (_, i) => `L${230 + i * 26} ${f(468 + Math.sin(i * 0.9) * 4 + 6)}`).join(' ')}" fill="none" stroke="#333" stroke-width="1.5" />
    ${lights}
    <!-- Deichsel -->
    <path d="M640 670 L716 690" stroke="#555" stroke-width="7" stroke-linecap="round" />
    <circle cx="718" cy="690" r="7" fill="#444" />
    <rect x="700" y="690" width="8" height="24" fill="#555" />
  </g>`;
}

// Ablenkung: Die Markise wird von einem Geist aus- und eingefahren
function awningSpot() {
  let stripes = '';
  for (let i = 0; i < 9; i++) stripes += `<rect x="${380 + i * 28}" y="0" width="14" height="70" fill="#ff7a59" />`;
  let scallop = '';
  for (let i = 0; i < 18; i++) scallop += `<path d="M${376 + i * 14} 70 q 7 12 14 0Z" fill="${i % 2 ? '#fff' : '#ff7a59'}" />`;
  return `
  <g class="spot decoy" data-spot="markise">
    <rect x="370" y="462" width="270" height="44" fill="#000" opacity="0" />
    <rect x="370" y="462" width="266" height="12" rx="6" fill="#8a98a8" />
    <g transform="translate(0 470)"><g class="d05-awning">
      <rect x="376" y="0" width="252" height="70" fill="#fff" />
      ${stripes}
      ${scallop}
      <!-- Geist -->
      <g class="d05-ghost">
        <path d="M600 72 C 600 52, 628 52, 628 72 L628 96 l-5 -5 l-4 5 l-5 -5 l-4 5 l-5 -5 l-5 5Z" fill="#fff" opacity=".9" stroke="#cfd8e3" />
        <circle cx="609" cy="70" r="2.4" fill="#333" /><circle cx="619" cy="70" r="2.4" fill="#333" />
        <ellipse cx="614" cy="80" rx="3" ry="4" fill="#333" />
      </g>
    </g></g>
  </g>`;
}

// Brief: Briefkasten am Stellplatz
function mailboxSpot() {
  return `
  <g class="spot" data-spot="briefkasten">
    <rect x="120" y="566" width="80" height="130" fill="#000" opacity="0" />
    <rect x="154" y="610" width="10" height="90" fill="#7a4a26" />
    <path d="M128 588 C 128 568, 190 568, 190 588 L190 620 L128 620Z" fill="#ffcc33" stroke="#b08a1a" stroke-width="2" />
    <text x="159" y="612" text-anchor="middle" font-size="11" font-family="Georgia, serif" font-weight="bold" fill="#8a5a0a">Platz 24</text>
    ${scroll(159, 590)}
    <g class="mover mover-d05flap">
      <path d="M128 588 C 128 570, 136 572, 140 574 L140 620 L128 620Z" fill="#f0b820" stroke="#b08a1a" stroke-width="2" />
    </g>
    <rect x="190" y="574" width="5" height="22" fill="#c8102e" />
    <path d="M190 574 l14 0 l0 9 l-14 0Z" fill="#c8102e" />
    <path d="M176 588 l10 -4" stroke="#f3e3bf" stroke-width="3" />
  </g>`;
}

// Geschenk: Gasflaschenkasten an der Deichsel
function gasboxSpot() {
  return `
  <g class="spot" data-spot="gaskasten">
    <rect x="644" y="616" width="74" height="70" fill="#000" opacity="0" />
    <rect x="652" y="634" width="58" height="44" rx="4" fill="#dfe6ee" stroke="#8a98a8" stroke-width="2" />
    ${giftBox(681, 650, '#2b6cb0', '#ffd34d', 0.75)}
    <g class="mover mover-d05lid">
      <rect x="648" y="626" width="66" height="12" rx="4" fill="#b9c4d0" stroke="#8a98a8" stroke-width="2" />
      <rect x="674" y="622" width="14" height="5" rx="2" fill="#8a98a8" />
    </g>
    <path d="M704 640 c 6 -6 12 0 6 4" fill="none" stroke="#ffd34d" stroke-width="3" />
  </g>`;
}

// Gartentisch mit Wassermelone (Geschenk: Melone fällt herunter)
function tableSpot() {
  return `
  <g>
    <!-- Campingstühle -->
    <g transform="translate(790 650)">
      <path d="M0 0 L30 60 M30 0 L0 60" stroke="#666" stroke-width="4" />
      <path d="M-4 -40 L34 -40 L32 10 L-2 10Z" fill="#4cc9f0" stroke="#2a7aa0" stroke-width="2" />
    </g>
    <!-- Tisch -->
    <rect x="700" y="640" width="140" height="10" rx="3" fill="#d9a066" stroke="#8a5a2a" />
    <path d="M714 650 L736 716 M826 650 L804 716" stroke="#8a5a2a" stroke-width="5" />
    <rect x="712" y="626" width="20" height="14" rx="3" fill="#fff" stroke="#bbb" /><path d="M732 630 c 6 0 6 8 0 8" stroke="#bbb" stroke-width="2" fill="none" />
    <!-- Adventskranz mit Sonnenschirmchen -->
    <ellipse cx="800" cy="634" rx="26" ry="8" fill="#2f8f4a" />
    ${[[784, 626], [796, 622], [808, 622], [820, 626]].map(([x, y], i) => `<rect x="${x - 3}" y="${y - 14}" width="6" height="14" fill="#c8102e" />${i < 1 ? `<path class="flame" d="M${x} ${y - 22} q 4 5 0 8 q -4 -3 0 -8Z" fill="#ffb02e" />` : ''}`).join('')}
    <path d="M820 612 l0 -24" stroke="#666" stroke-width="1.5" /><path d="M808 590 q 12 -14 24 0Z" fill="#ff8fb1" />
  </g>
  <g class="spot" data-spot="melone">
    <rect x="730" y="586" width="70" height="132" fill="#000" opacity="0" />
    ${giftBox(762, 700, '#c8102e', '#6bdc7b', 0.8)}
    <g class="mover mover-d05melon">
      <ellipse cx="765" cy="622" rx="26" ry="20" fill="#2f8f4a" stroke="#1f5f2a" stroke-width="2" />
      <path d="M745 612 q 20 -6 40 0 M742 624 q 23 -6 46 0 M746 634 q 19 -4 38 0" stroke="#7ac35a" stroke-width="3" fill="none" />
      <path d="M760 602 q 2 -8 8 -10" stroke="#5a3a1a" stroke-width="3" fill="none" />
    </g>
    ${glint(786, 606, 0.8)}
  </g>`;
}

// Feuerschale mit Würsten (Ablenkung)
function fireSpot() {
  return `
  <g class="spot decoy" data-spot="wurst">
    <rect x="860" y="636" width="130" height="110" fill="#000" opacity="0" />
    <ellipse cx="925" cy="736" rx="56" ry="9" fill="#0003" />
    <path d="M884 724 L966 724 L950 736 L900 736Z" fill="#333" />
    <path d="M870 700 C 880 730, 970 730, 980 700Z" fill="#5a3a2a" stroke="#2a1a10" stroke-width="2" />
    <g>
      <path class="flame" d="M900 702 C 896 680, 910 666, 912 650 C 918 668, 930 680, 926 702Z" fill="#ff7a1a" />
      <path class="flame f2" d="M920 702 C 918 678, 936 664, 940 646 C 946 666, 956 682, 950 702Z" fill="#ffb02e" />
      <path class="flame f3" d="M910 702 C 910 688, 922 680, 924 668 C 930 682, 938 690, 934 702Z" fill="#ffe066" />
    </g>
    <rect x="872" y="688" width="106" height="4" fill="#888" />
    ${[892, 916, 940, 960].map((x, i) => `<rect x="${x - 10}" y="${682 - (i % 2) * 2}" width="22" height="8" rx="4" fill="${i === 2 ? '#3a1a10' : '#c0603a'}" stroke="#7a3018" />`).join('')}
    <g class="ember"><circle cx="930" cy="650" r="2" fill="#ffb02e" /></g>
    <g class="ember e2"><circle cx="912" cy="652" r="1.6" fill="#ffd34d" /></g>
    <g class="ember e3"><circle cx="944" cy="648" r="1.8" fill="#ff7a1a" /></g>
    <g class="smoke"><circle cx="926" cy="630" r="10" fill="#ddd" opacity=".5" /></g>
  </g>`;
}

// Geschenk: Holzkorb neben der Feuerschale
function woodSpot() {
  return `
  <g class="spot" data-spot="holzkorb">
    <rect x="984" y="676" width="80" height="74" fill="#000" opacity="0" />
    <path d="M992 702 L1056 702 L1050 746 L998 746Z" fill="#a8722e" stroke="#6a4a1a" stroke-width="2" />
    <path d="M996 716 h56 M998 730 h52" stroke="#6a4a1a" stroke-width="2" />
    ${giftBox(1024, 702, '#ffcc33', '#c8102e', 0.75)}
    <g class="mover mover-d05logs">
      ${[[1000, 694], [1022, 690], [1042, 694], [1010, 680], [1034, 680]].map(([x, y]) => `<rect x="${x - 2}" y="${y - 2}" width="22" height="13" rx="6" fill="#8a5a2a" stroke="#5a3a1a" /><circle cx="${x + 2}" cy="${y + 4}" r="5" fill="#d9a066" />`).join('')}
    </g>
    <path d="M1054 684 c 6 -8 12 -2 6 2" fill="none" stroke="#c8102e" stroke-width="3" />
  </g>`;
}

// Hag mit Badehosen
function fence() {
  let s = '<g>';
  for (let i = 0; i <= 10; i++) {
    const x = 1060 + i * 30;
    s += `<rect x="${x}" y="540" width="8" height="64" rx="3" fill="#c8a070" stroke="#8a6a40" /><path d="M${x - 1} 541 l5 -8 l5 8" fill="#c8a070" />`;
  }
  s += '<rect x="1056" y="552" width="316" height="7" rx="3" fill="#b08a5a" /><rect x="1056" y="584" width="316" height="7" rx="3" fill="#b08a5a" />';
  const trunks = (x, c, stripe) => `
    <g transform="translate(${x} 552)"><g class="d05-sway" style="animation-delay:-${(x % 7) * 0.3}s">
      <path d="M-16 0 L16 0 L18 26 L4 26 L0 14 L-4 26 L-18 26Z" fill="${c}" stroke="#0003" />
      <path d="M-16 4 L16 4" stroke="${stripe}" stroke-width="3" />
    </g></g>`;
  s += trunks(1094, '#2b6cb0', '#fff') + trunks(1150, '#ff5a6e', '#ffd93d') + trunks(1300, '#6bdc7b', '#2b6cb0');
  // Bikini-Oberteil, eine Wäscheklammer
  s += `<g transform="translate(1346 554)"><path d="M-14 0 q 7 14 14 0 q 7 14 14 0" fill="#c58bff" stroke="#0003" /></g>`;
  return s + '</g>';
}

// Geschenk: Die etwas zu ausgebeulte Badehose
function trunksSpot() {
  return `
  <g class="spot" data-spot="badehose">
    <rect x="1196" y="540" width="70" height="74" fill="#000" opacity="0" />
    ${giftBox(1230, 584, '#6bdc7b', '#c8102e', 0.75)}
    <g class="mover mover-d05trunks">
      <path d="M1206 552 L1254 552 L1258 596 L1236 596 L1230 578 L1224 596 L1202 596Z" fill="#ffd93d" stroke="#c99a22" stroke-width="2" />
      ${[[1214, 566], [1240, 564], [1226, 584], [1248, 584]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#ff5a6e" />`).join('')}
      <path d="M1206 558 L1254 558" stroke="#fff" stroke-width="3" />
      <path d="M1230 572 q 12 -4 18 6" stroke="#c99a22" stroke-width="2" fill="none" />
    </g>
    <rect x="1225" y="546" width="10" height="10" rx="2" fill="#e1262c" />
  </g>`;
}

// Geschenk: Kanu kieloben am Strand
function canoeSpot() {
  return `
  <g class="spot" data-spot="kanu">
    <rect x="1390" y="506" width="140" height="62" fill="#000" opacity="0" />
    ${giftBox(1458, 540, '#ff9f43', '#2b6cb0', 0.8)}
    <g class="mover mover-d05canoe">
      <path d="M1396 552 C 1420 520, 1500 520, 1524 552Z" fill="#e1262c" stroke="#8a1010" stroke-width="2" />
      <path d="M1404 546 C 1430 530, 1490 530, 1516 546" stroke="#fff" stroke-width="3" fill="none" />
    </g>
    <path d="M1404 556 l40 -2 M1470 556 l40 2" stroke="#8a6a4a" stroke-width="5" stroke-linecap="round" />
    <path d="M1526 548 l-10 -10 m4 12 l-8 -4" stroke="#2b6cb0" stroke-width="3" />
  </g>`;
}

// Ablenkung: Plastikflamingo mit Zipfelmütze
function flamingoSpot() {
  return `
  <g class="spot decoy" data-spot="flamingo">
    <rect x="1100" y="604" width="70" height="120" fill="#000" opacity="0" />
    <g transform="translate(1134 720)"><g class="d05-tilt">
      <path d="M0 0 L0 -50 M0 -40 l-10 -10" stroke="#e05a96" stroke-width="3" />
      <ellipse cx="0" cy="-60" rx="22" ry="13" fill="#ff8fb1" />
      <path d="M14 -64 C 22 -80, 8 -96, 16 -102" stroke="#ff8fb1" stroke-width="7" fill="none" stroke-linecap="round" />
      <circle cx="18" cy="-104" r="8" fill="#ff8fb1" /><path d="M24 -104 l10 4 l-8 4Z" fill="#333" />
      <circle cx="18" cy="-106" r="1.6" fill="#222" />
      <path d="M10 -110 L26 -110 L14 -126Z" fill="#c8102e" /><circle cx="14" cy="-126" r="3" fill="#fff" /><rect x="9" y="-112" width="18" height="4" rx="2" fill="#fff" />
    </g></g>
  </g>`;
}

// Hühnchen, das durch den Garten pickt
function chicken() {
  return `
  <g transform="translate(600 770)" pointer-events="none"><g class="d05-peck">
    <ellipse cx="0" cy="0" rx="16" ry="12" fill="#fff" stroke="#ccc" />
    <circle cx="14" cy="-12" r="8" fill="#fff" stroke="#ccc" />
    <path d="M12 -20 l2 -6 l3 5 l3 -5 l1 6Z" fill="#e1262c" />
    <path d="M22 -12 l6 2 l-6 2Z" fill="#ffb02e" /><circle cx="16" cy="-13" r="1.4" fill="#222" />
    <path d="M-16 -4 l-8 -8 l2 10Z" fill="#eee" />
    <path d="M-2 12 v8 M4 12 v8" stroke="#ffb02e" stroke-width="2" />
  </g></g>`;
}

// Geschenk: Border Collie mit Hühnchen-Mütze – ein Klick und er buddelt los
function dogSpot() {
  return `
  <g class="spot" data-spot="hund">
    <rect x="1186" y="660" width="196" height="150" fill="#000" opacity="0" />
    <!-- Loch / Erdhaufen -->
    <ellipse cx="1240" cy="784" rx="34" ry="10" fill="#5a3a1a" />
    <g class="mover mover-d05dirt">
      <path d="M1206 786 C 1210 764, 1270 764, 1274 786Z" fill="#7a5030" />
      <circle cx="1226" cy="772" r="4" fill="#5a3a1a" /><circle cx="1252" cy="776" r="3" fill="#5a3a1a" />
    </g>
    ${giftBox(1240, 770, '#7b6cff', '#ffd34d', 0.8)}
    <g class="d05-dirtfly">
      <circle cx="1230" cy="770" r="5" fill="#7a5030" /><circle cx="1250" cy="768" r="4" fill="#7a5030" /><circle cx="1240" cy="772" r="3" fill="#7a5030" />
    </g>
    <!-- Hund -->
    <g transform="translate(1310 760)"><g class="d05-dog">
      <path class="d05-wag" d="M40 -14 C 58 -30, 66 -40, 60 -52" stroke="#222" stroke-width="10" fill="none" stroke-linecap="round" />
      <path d="M60 -52 l-4 -6" stroke="#fff" stroke-width="8" stroke-linecap="round" />
      <rect x="-30" y="-4" width="10" height="30" rx="4" fill="#fff" /><rect x="-12" y="-4" width="10" height="30" rx="4" fill="#222" />
      <rect x="18" y="-4" width="10" height="30" rx="4" fill="#222" /><rect x="32" y="-4" width="10" height="30" rx="4" fill="#fff" />
      <ellipse cx="6" cy="-14" rx="42" ry="20" fill="#222" />
      <path d="M-30 -12 C -24 -4, 10 2, 30 -6 L30 2 C 10 10, -24 6, -36 -4Z" fill="#fff" />
      <!-- Kopf -->
      <path d="M-30 -26 C -40 -44, -60 -46, -72 -36 C -80 -28, -76 -14, -62 -12 C -50 -10, -36 -14, -30 -18Z" fill="#222" />
      <path d="M-56 -42 C -58 -30, -66 -18, -78 -22 C -80 -30, -76 -34, -70 -36Z" fill="#fff" />
      <path d="M-34 -20 C -30 -10, -24 0, -20 4 L -40 -4Z" fill="#fff" />
      <circle cx="-79" cy="-24" r="5" fill="#111" />
      <circle cx="-62" cy="-36" r="3" fill="#5a3a1a" /><circle cx="-61" cy="-37" r="1" fill="#fff" />
      <path d="M-70 -14 q 4 8 8 0" fill="#ff8fb1" />
      <!-- Hühnchen-Mütze -->
      <path d="M-74 -42 C -72 -66, -40 -70, -34 -46Z" fill="#fff" stroke="#ccc" stroke-width="2" />
      <path d="M-62 -66 l2 -10 l5 8 l4 -9 l3 9 l4 -6 l0 8Z" fill="#e1262c" />
      <path d="M-76 -50 l-12 3 l11 4Z" fill="#ffb02e" />
      <circle cx="-66" cy="-54" r="2" fill="#222" />
      <path d="M-36 -48 l10 -6 l-2 10Z" fill="#fff" stroke="#ccc" />
      <path d="M-50 -44 C -48 -34, -42 -30, -36 -36" fill="#222" />
    </g></g>
    <!-- Hundenapf -->
    <ellipse cx="1376" cy="796" rx="18" ry="6" fill="#c8102e" />
    ${glint(1268, 760, 0.8)}
  </g>`;
}

// Großer Garten im Vordergrund: Trittsteine, Picknickdecke, Sonnenschirm, Planschbecken, Gemüsebeet, Gartenschlauch
function garden() {
  let checks = '';
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) checks += `<rect x="${250 + i * 30}" y="${790 + j * 18}" width="30" height="18" fill="#e1262c" />`;
  let beet = '';
  for (let i = 0; i < 7; i++) beet += `<g transform="translate(${1390 + i * 26} ${828 + (i % 2) * 8})"><path d="M0 0 l-6 -16 M0 0 l0 -20 M0 0 l6 -16" stroke="#3f8a3a" stroke-width="3" />${i % 3 === 0 ? '<circle cx="0" cy="4" r="9" fill="#ff8a2a" />' : i % 3 === 1 ? '<path d="M-3 0 l3 18 l3 -18Z" fill="#ff8a2a" />' : '<circle cx="0" cy="2" r="7" fill="#e1262c" />'}</g>`;
  return `
  <g pointer-events="none">
    <!-- Trittsteine -->
    ${[[520, 716], [560, 740], [610, 756], [664, 762], [720, 770]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="8" fill="#c9c2b4" stroke="#9a9384" />`).join('')}
    <!-- Sonnenschirm -->
    <line x1="440" y1="760" x2="440" y2="850" stroke="#777" stroke-width="5" />
    <g class="d05-tilt"><path d="M350 778 Q 440 712 530 778Z" fill="#ffd93d" /><path d="M380 772 Q 440 722 440 778 M500 772 Q 440 722 440 778" fill="#ff8a2a" opacity=".85" /><circle cx="440" cy="732" r="5" fill="#ff8a2a" /></g>
    <!-- Picknickdecke -->
    <rect x="250" y="790" width="180" height="72" fill="#fff" />
    ${checks}
    <rect x="270" y="796" width="34" height="14" rx="3" fill="#fff8e0" stroke="#cbb" /><text x="287" y="807" text-anchor="middle" font-size="8" fill="#e0a100">LSF 50</text>
    <g transform="translate(360 820)"><circle r="16" fill="#fff" stroke="#ccc" />${[[-6, -4], [5, -6], [0, 6], [8, 4]].map(([x, y]) => `<path d="M${x} ${y - 5} l1.5 4 l4 .5 l-3 2.5 l1 4 l-3.5 -2 l-3.5 2 l1 -4 l-3 -2.5 l4 -.5Z" fill="#c98a3a" />`).join('')}</g>
    <g transform="translate(400 846)"><rect x="-12" y="-6" width="10" height="6" rx="2" fill="#222" /><rect x="2" y="-6" width="10" height="6" rx="2" fill="#222" /><path d="M-2 -4 h4" stroke="#222" stroke-width="2" /></g>
    <rect x="296" y="830" width="34" height="24" rx="2" fill="#2b6cb0" transform="rotate(-8 313 842)" />
    <!-- Gartenschlauch -->
    <path d="M630 690 C 600 720, 560 780, 620 800 S 760 790, 720 840 S 560 860, 520 880" fill="none" stroke="#3faa4a" stroke-width="6" stroke-linecap="round" />
    <path d="M516 880 l-10 6" stroke="#ffb02e" stroke-width="8" stroke-linecap="round" />
    <!-- Planschbecken mit Badeente -->
    <ellipse cx="890" cy="830" rx="90" ry="26" fill="#4cc9f0" stroke="#ff8fb1" stroke-width="10" />
    <ellipse cx="890" cy="830" rx="70" ry="16" fill="#8fe3f8" />
    <g transform="translate(870 828)"><g class="d04-bob"><ellipse rx="11" ry="6" fill="#ffd93d" /><circle cx="8" cy="-8" r="6" fill="#ffd93d" /><path d="M13 -8 l6 2 l-6 2Z" fill="#ff7a2e" /><circle cx="9" cy="-9" r="1.1" fill="#222" /><path d="M2 -14 L14 -14 L8 -22Z" fill="#c8102e" /></g></g>
    ${[0, 1, 2].map(i => `<path class="twinkle" style="--d:${i * .6}s" d="M${900 + i * 22} ${824 - (i % 2) * 6} h10" stroke="#fff" stroke-width="2" />`).join('')}
    <!-- Gemüsebeet -->
    <rect x="1370" y="812" width="200" height="40" rx="6" fill="#7a5030" stroke="#5a3a1a" stroke-width="3" />
    ${beet}
    <!-- Gartenzwerg in Badehose -->
    <g transform="translate(1066 836)"><path d="M-10 -26 L10 -26 L0 -52Z" fill="#c8102e" /><circle cx="0" cy="-20" r="9" fill="#ffd2b0" /><path d="M-9 -16 q 9 16 18 0 q -4 12 -9 12 q -5 0 -9 -12Z" fill="#fff" /><rect x="-10" y="-6" width="20" height="16" rx="4" fill="#2b6cb0" /><rect x="-8" y="10" width="16" height="8" fill="#ff8a2a" /></g>
  </g>`;
}

// Ein paar Schneeflocken verirren sich trotzdem – sie schmelzen auf halbem Weg
function flakes() {
  let s = '<g pointer-events="none">';
  for (let i = 0; i < 24; i++) {
    s += `<circle class="d05-melt" style="--d:${r(0, 10).toFixed(2)}s;--t:${r(7, 11).toFixed(2)}s;--x:${r(-30, 30).toFixed(0)}px" cx="${f(r(0, 1600))}" cy="-10" r="${f(r(1.5, 3.2))}" fill="#fff" />`;
  }
  // Schmetterlinge
  for (const [x, y, c, d] of [[700, 560, '#ffd93d', 0], [1460, 640, '#ff8fb1', -2], [420, 760, '#4cc9f0', -4]]) {
    s += `<g transform="translate(${x} ${y})"><g class="d05-butterfly" style="animation-delay:${d}s"><g class="d05-flap">
      <ellipse cx="-5" cy="0" rx="6" ry="8" fill="${c}" /><ellipse cx="5" cy="0" rx="6" ry="8" fill="${c}" /><rect x="-1" y="-6" width="2" height="12" fill="#333" />
    </g></g></g>`;
  }
  return s + '</g>';
}

export function buildSvg() {
  seed = 55;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sommerlicher Campingplatz am Bodensee mitten im Dezember">
  <defs>
    <linearGradient id="d05sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9ae0" /><stop offset=".6" stop-color="#8fd0f5" /><stop offset="1" stop-color="#e6f6ff" /></linearGradient>
    <linearGradient id="d05lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb6d6" /><stop offset="1" stop-color="#2f8fb0" /></linearGradient>
    <linearGradient id="d05grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd06a" /><stop offset="1" stop-color="#4f9a3a" /></linearGradient>
    <radialGradient id="d05sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d05vignette" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#0a2a3a" stop-opacity=".45" /></radialGradient>
  </defs>
  ${sky()}
  ${farShore()}
  ${lake()}
  ${harbor()}
  ${shore()}
  ${sandman()}
  ${trees()}
  ${garden()}
  ${caravan()}
  ${awningSpot()}
  ${mailboxSpot()}
  ${gasboxSpot()}
  ${fence()}
  ${trunksSpot()}
  ${canoeSpot()}
  ${tableSpot()}
  ${fireSpot()}
  ${woodSpot()}
  ${flamingoSpot()}
  ${chicken()}
  ${dogSpot()}
  ${flakes()}
  ${reindeerSpot()}
  <rect width="1600" height="900" fill="url(#d05vignette)" pointer-events="none" />
</svg>`;
}

export const DAY05 = {
  day: 5,
  title: 'Zuhause am See – Camping in Luxburg',
  intro: 'Mitten im Dezember ist auf dem Campingplatz bei Luxburg einfach Sommer: Die Würste brutzeln in der Feuerschale, ' +
    'die Badehosen trocknen am Hag, und ein Border Collie mit Hühnchen-Mütze tobt durch den Garten. ' +
    'Am Himmel fliegt ein Rentier mit Helm vorbei – keiner weiß, warum. Sechs Geschenke und ein geheimer Brief warten zwischen Wohnwagen und Seeufer!',
  buildSvg,
  spots: [
    { id: 'hund', kind: 'gift', giftId: 'hundespielzeug' },
    { id: 'melone', kind: 'gift', giftId: 'obstkorb' },
    { id: 'kanu', kind: 'gift', giftId: 'gummiboot' },
    { id: 'badehose', kind: 'gift', giftId: 'vogelpfeife' },
    { id: 'holzkorb', kind: 'gift', giftId: 'salami' },
    { id: 'gaskasten', kind: 'gift', giftId: 'kochmesser' },
    { id: 'briefkasten', kind: 'message' },
    { id: 'markise', kind: 'decoy', text: 'Surrr – rein. Surrr – raus. In der Markise wohnt ein kleiner Geist, der das Ausfahren einfach zu lustig findet. Buuuh!' },
    { id: 'rentier', kind: 'decoy', text: 'Das Rentier mit Helm winkt kurz und ruft: „Sicherheit geht vor – auch im Sommerurlaub!“ Schon ist es über dem See verschwunden.' },
    { id: 'wurst', kind: 'decoy', text: 'Tsss! Die Würste sind noch nicht durch. Und die schwarze da hinten … die nimmt freiwillig niemand.' },
    { id: 'flamingo', kind: 'decoy', text: 'Der Plastikflamingo trägt stolz seine Zipfelmütze und steht auf einem Bein. Geschenke? Er hat nicht mal Taschen.' },
  ],
};
