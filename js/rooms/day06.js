// Tag 6 · Raclette-Abend in der Hütte am Hochgrat
// Blaue Stunde im Oberallgäu: Kachelofen, Raclette, Wäscheleine voller Fotos und ein Schlitten mit verdächtigem Strandgepäck.

let seed = 606;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

// Wichtelpäckchen in Packpapier mit Rotweiß-Kordel, Tannenzweig und Edelweiß-Stempel
const parcel = (x, y, s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="36" fill="url(#d06sparkle)" />
      <rect x="-19" y="-13" width="38" height="29" rx="2" fill="#c9a06b" stroke="#8a6638" />
      <rect x="-22" y="-19" width="44" height="9" rx="2" fill="#d4ad78" stroke="#8a6638" />
      <rect x="-3" y="-19" width="6" height="35" fill="#fff" />
      <rect x="-3" y="-19" width="6" height="35" fill="none" stroke="#c8102e" stroke-width="6" stroke-dasharray="3 3" />
      <path d="M0 -19 C -14 -33 -22 -21 0 -19 C 14 -33 22 -21 0 -19" fill="none" stroke="#c8102e" stroke-width="3" />
      <path d="M-14 -24 l10 -6 M-12 -27 l-3 -5 M-9 -29 l2 -5 M-6 -28 l5 -3" stroke="#2f6b3a" stroke-width="2.4" stroke-linecap="round" />
      <g transform="translate(11 4)" fill="#fff" stroke="#8a6638" stroke-width=".6">
        <path d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6Z" />
        <circle r="1.6" fill="#e8c34a" />
      </g>
      <path class="glint" d="M-26 -30 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3z" fill="#fff" />
    </g>
  </g>`;

// Ein kleiner Zipfel Packpapier mit Kordel – das verräterische Detail
const peek = (x, y, rot = 0) => `
  <g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M-9 0 L9 0 L6 -9 L-6 -8Z" fill="#c9a06b" stroke="#8a6638" stroke-width=".8" />
    <path d="M0 0 L0 -8.5" stroke="#c8102e" stroke-width="2.4" stroke-dasharray="2 2" />
  </g>`;

const letter = (x, y) => `
  <g class="reveal" transform="translate(${x} ${y})">
    <g class="reveal-inner">
      <circle r="38" fill="url(#d06sparkle)" />
      <rect x="-26" y="-17" width="52" height="34" rx="3" fill="#f6ead0" stroke="#b79a62" />
      <path d="M-26 -17 L0 4 L26 -17" fill="none" stroke="#b79a62" stroke-width="1.5" />
      <circle cx="0" cy="4" r="6" fill="#b3122a" />
      <path d="M-2 4 l2 -3 l2 3 l-2 3z" fill="#f6ead0" opacity=".8" />
    </g>
  </g>`;

// ─────────── Hintergrund: Holzstube ───────────
function walls() {
  let s = '<rect width="1600" height="900" fill="url(#d06wall)" />';
  // waagrechte Blockbohlen
  for (let y = 40; y < 650; y += 46) {
    s += `<rect x="0" y="${y}" width="1600" height="46" fill="#000" opacity="${f(0.05 + r(-0.03, 0.04))}" />`;
    s += `<path d="M0 ${y + 45} L1600 ${y + 45}" stroke="#2b170a" stroke-width="3" opacity=".55" />`;
    s += `<path d="M0 ${y + 3} L1600 ${y + 3}" stroke="#c98a52" stroke-width="1.5" opacity=".25" />`;
    for (let k = 0; k < 5; k++) {
      const kx = r(20, 1580), ky = y + r(12, 34);
      s += `<ellipse cx="${f(kx)}" cy="${f(ky)}" rx="${f(r(6, 14))}" ry="${f(r(2, 4))}" fill="none" stroke="#2b170a" stroke-width="1.3" opacity=".35" />`;
    }
  }
  // Deckenbalken
  s += '<rect x="0" y="0" width="1600" height="42" fill="#2a160a" />';
  s += '<rect x="0" y="36" width="1600" height="10" fill="#1a0d05" />';
  for (let x = 40; x < 1600; x += 260) s += `<rect x="${x}" y="0" width="34" height="56" rx="3" fill="#3a200f" stroke="#1a0d05" stroke-width="2" />`;
  // Fußleiste + Boden
  s += '<rect x="0" y="640" width="1600" height="16" fill="#3a1f0e" />';
  s += '<rect x="0" y="652" width="1600" height="248" fill="url(#d06floor)" />';
  for (let i = 0; i < 8; i++) {
    const y = 652 + i * i * 3.8 + i * 7;
    s += `<line x1="0" y1="${y}" x2="1600" y2="${y}" stroke="#25130a" stroke-width="2" opacity=".5" />`;
  }
  for (let i = -8; i <= 24; i++) {
    const x1 = 800 + (i * 100 - 800) * 0.6, x2 = 800 + (i * 100 - 800) * 1.5;
    s += `<line x1="${x1}" y1="652" x2="${x2}" y2="900" stroke="#25130a" stroke-width="1.4" opacity=".35" />`;
  }
  // Flickenteppich
  s += '<ellipse cx="820" cy="820" rx="430" ry="62" fill="#7a2230" opacity=".85" />';
  s += '<ellipse cx="820" cy="820" rx="390" ry="50" fill="none" stroke="#e9d6b0" stroke-width="5" stroke-dasharray="18 10" opacity=".7" />';
  s += '<ellipse cx="820" cy="820" rx="300" ry="34" fill="none" stroke="#2f5d3a" stroke-width="8" opacity=".7" />';
  // warmer Lichtschein vom Ofen
  s += '<ellipse cx="1300" cy="560" rx="520" ry="380" fill="url(#d06ovenGlow)" class="glow-pulse" />';
  return s;
}

// ─────────── Fenster mit Blick auf Nagelfluhkette und Bodensee ───────────
function windowView() {
  let stars = '';
  for (let i = 0; i < 40; i++) {
    stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(135, 505))}" cy="${f(r(185, 300))}" r="${f(r(0.7, 2))}" fill="#fff" />`;
  }
  let glitter = '';
  for (let i = 0; i < 14; i++) {
    glitter += `<rect class="twinkle" style="--d:${f(r(0, 2))}s" x="${f(r(140, 300))}" y="${f(r(331, 338))}" width="${f(r(3, 9))}" height="1.2" fill="#ffe9c2" />`;
  }
  let snow = '';
  for (let i = 0; i < 50; i++) {
    snow += `<circle class="snow" style="--d:${f(r(0, 9))}s;--t:${f(r(6, 11))}s;--x:${r(-18, 18).toFixed(0)}px" cx="${f(r(132, 508))}" cy="160" r="${f(r(1, 3))}" fill="#fff" opacity="${f(r(0.55, 1))}" />`;
  }
  let pines = '';
  for (let i = 0; i < 12; i++) {
    const x = r(135, 505), y = r(405, 445), h = r(24, 52);
    pines += `<path d="M${f(x)} ${f(y - h)} L${f(x - h / 3)} ${f(y)} L${f(x + h / 3)} ${f(y)}Z" fill="#163029" /><path d="M${f(x)} ${f(y - h)} L${f(x - h / 6)} ${f(y - h / 2)} L${f(x + h / 6)} ${f(y - h / 2)}Z" fill="#e8f0ff" opacity=".85"/>`;
  }
  return `
  <g id="d06window">
    <rect x="108" y="128" width="424" height="344" rx="6" fill="#3b210f" />
    <g clip-path="url(#d06winClip)">
      <rect x="130" y="150" width="380" height="300" fill="url(#d06sky)" />
      ${stars}
      <path class="aurora" d="M130 215 C 210 175, 300 235, 380 195 S 470 190, 510 175 L510 205 C 450 230, 390 215, 320 240 S 190 235, 130 255Z" fill="#7fb4ff" opacity=".25" />
      <!-- Mondsichel -->
      <circle cx="455" cy="205" r="15" fill="#fff4cf" />
      <circle cx="462" cy="200" r="14" fill="#33508f" />
      <!-- ganz hinten: Glitzern vom Bodensee -->
      <path d="M130 326 C 200 322, 260 330, 320 326 L320 340 L130 342Z" fill="#6d84b8" />
      ${glitter}
      <!-- Nagelfluhkette -->
      <path d="M130 338 L170 300 L195 312 L225 272 L250 290 L280 258 L305 280 L330 262 L360 292 L390 268 L420 296 L450 276 L480 300 L510 290 L510 380 L130 380Z" fill="#3e5287" />
      <path d="M225 272 L240 290 L232 288 L222 296 L212 286Z M280 258 L294 274 L284 272 L276 280 L268 270Z M330 262 L344 278 L334 276 L326 284Z M390 268 L404 284 L394 282 L384 288 L378 280Z M450 276 L462 290 L452 288 L444 294Z" fill="#e3ebff" />
      <path d="M130 360 L180 330 L230 350 L290 318 L340 345 L400 322 L460 350 L510 335 L510 400 L130 400Z" fill="#5a6fa6" />
      <path d="M130 395 C 200 370, 280 395, 340 380 S 460 372, 510 386 L510 450 L130 450Z" fill="#c8d6f0" />
      <path d="M130 420 C 220 405, 300 428, 510 410 L510 450 L130 450Z" fill="#eef4ff" />
      ${pines}
      <!-- Nachbarhütte mit Licht -->
      <g transform="translate(410 420)">
        <rect x="-14" y="-12" width="28" height="16" fill="#4b2c18" />
        <path d="M-20 -12 L0 -28 L20 -12Z" fill="#f4f8ff" />
        <rect class="flicker" x="-5" y="-8" width="8" height="7" fill="#ffcf5a" />
        <rect x="7" y="-30" width="4" height="10" fill="#4b2c18" />
        <g transform="translate(9 -34)"><circle class="smoke" r="3.5" fill="#cfd8e6" opacity=".6" /></g>
      </g>
      ${snow}
      <!-- Vordach mit Pulverschnee und Eiszapfen -->
      <rect x="130" y="150" width="380" height="16" fill="#3a1f0c" />
      <path d="M130 150 L510 150 L510 166 C 470 176, 430 166, 400 174 C 360 180, 330 168, 290 176 C 250 182, 200 168, 130 176Z" fill="#f3f7ff" />
      <path d="M160 175 l4 22 l4 -22Z M215 172 l3 15 l3 -15Z M262 177 l4 26 l4 -26Z M330 172 l3 14 l3 -14Z M378 176 l4 20 l4 -20Z M450 170 l3 17 l3 -17Z" fill="#dff1ff" opacity=".9" />
      <!-- beschlagene Scheiben -->
      <rect x="130" y="150" width="380" height="300" fill="url(#d06fog)" />
      <path d="M190 412 c -8 -10 -20 0 -10 10 l10 10 l10 -10 c 10 -10 -2 -20 -10 -10Z" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".55" />
      <path d="M455 400 q 4 10 2 22 M470 396 q 4 12 0 26" stroke="#fff" stroke-width="1.5" opacity=".35" fill="none" />
    </g>
    <rect x="316" y="150" width="8" height="300" fill="#4a2a14" />
    <rect x="130" y="296" width="380" height="8" fill="#4a2a14" />
    <!-- Fensterbank -->
    <rect x="94" y="468" width="452" height="20" rx="3" fill="#7a4626" />
    <rect x="94" y="484" width="452" height="7" fill="#4b2a14" />
    <!-- Kerze in der Laterne -->
    <g transform="translate(140 468)">
      <rect x="-14" y="-46" width="28" height="44" rx="3" fill="#ffd98a" opacity=".2" stroke="#2a2a2a" stroke-width="3" />
      <path d="M-16 -46 L0 -58 L16 -46Z" fill="#2a2a2a" />
      <rect x="-5" y="-22" width="10" height="20" fill="#f4ead4" />
      <path class="flame" d="M0 -36 C 6 -28, 4 -22, 0 -22 C -4 -22, -6 -28, 0 -36Z" fill="#ffcf4a" filter="url(#d06glow)" />
    </g>
  </g>`;
}

// Wollsocken auf der Fensterbank (eine davon ist das Versteck)
function sockRow() {
  const sock = (x, c, stripe, rot) => `
    <g transform="translate(${x} 470) rotate(${rot})">
      <path d="M-9 -44 L9 -44 L9 -8 C 9 0, 18 2, 22 4 C 24 10, 16 12, 4 10 L-9 6Z" fill="${c}" stroke="#0004" />
      <rect x="-9" y="-44" width="18" height="7" fill="${stripe}" />
      <rect x="-9" y="-30" width="18" height="4" fill="${stripe}" />
    </g>`;
  return `
  <g>
    ${sock(220, '#8f2b2b', '#efe6d4', -4)}
    ${sock(262, '#2d5a7b', '#efe6d4', 3)}
    ${sock(304, '#6c7a3a', '#d9b56b', -2)}
    <g transform="translate(262 418)"><path class="steam" d="M0 0 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5" /></g>
    <g transform="translate(304 420)"><path class="steam s2" d="M0 0 q 6 -10 0 -20 q -6 -10 0 -20" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5" /></g>
  </g>`;
}

function sockSpot() {
  return `
  <g class="spot" data-spot="socke">
    <rect x="356" y="392" width="92" height="92" fill="transparent" />
    ${parcel(400, 440, 0.9)}
    <g class="mover mover-d06sock">
      <path d="M380 424 L414 424 L414 460 C 414 470, 432 472, 438 476 C 440 484, 426 486, 404 484 L380 480Z" fill="#c9cfd6" stroke="#0004" />
      <rect x="380" y="424" width="34" height="9" fill="#b3122a" />
      <rect x="380" y="440" width="34" height="5" fill="#b3122a" />
      <path d="M388 452 l6 6 l6 -6 l6 6" stroke="#fff" stroke-width="2" fill="none" opacity=".7" />
      ${peek(397, 425)}
    </g>
  </g>`;
}

// ─────────── Wäscheleine mit Fotos ───────────
const lineY = x => { const t = x / 1600; return 70 + 4 * t * (1 - t) * 60; };

function photo(x, kind, i) {
  const y = lineY(x);
  const w = 52, h = 60;
  let pic = '';
  if (kind === 'frost') {
    pic = `<rect x="-20" y="6" width="40" height="38" fill="#9fb9d8" />
      <path d="M-14 44 L-6 20 L2 44 M-6 20 l-8 -6 M-6 26 l8 -6 M6 44 L12 26 L18 44 M12 30 l6 -6" stroke="#fff" stroke-width="1.6" fill="none" />`;
  } else if (kind === 'sun') {
    pic = `<rect x="-20" y="6" width="40" height="38" fill="#f6b26b" />
      <rect x="-20" y="6" width="40" height="16" fill="#e98a6a" />
      <circle cx="0" cy="30" r="7" fill="#fff0a6" />
      <path d="M-20 34 L-8 24 L0 30 L10 20 L20 32 L20 44 L-20 44Z" fill="#5b4a7a" />`;
  } else {
    pic = `<rect x="-20" y="6" width="40" height="38" fill="#304a7c" />
      <circle cx="10" cy="16" r="3" fill="#fff6d5" />
      <path d="M-20 44 L-10 26 L-2 36 L8 22 L20 40 L20 44Z" fill="#e8f0ff" />`;
  }
  return `
    <g transform="translate(${x} ${f(y)})">
      <g class="d06-sway" style="--d:${f(i * 0.4)}s">
        <rect x="${-w / 2}" y="0" width="${w}" height="${h}" fill="#fbf8ef" stroke="#0003" />
        ${pic}
        <rect x="-4" y="-8" width="8" height="16" rx="1" fill="#c08a4c" stroke="#6b4422" stroke-width=".8" />
      </g>
    </g>`;
}

function clothesline() {
  const kinds = ['frost', 'sun', 'night', 'frost', 'night', 'sun', 'frost', 'night', 'sun'];
  const xs = [150, 270, 390, 520, 660, 920, 1190, 1330, 1450];
  let s = `<path d="M40 70 Q800 190 1560 70" stroke="#e7dcc4" stroke-width="2.5" fill="none" />`;
  s += '<circle cx="40" cy="70" r="6" fill="#8a8a8a" /><circle cx="1560" cy="70" r="6" fill="#8a8a8a" />';
  xs.forEach((x, i) => { s += photo(x, kinds[i], i); });
  return s;
}

// Der Brief: hinter dem schönsten Foto – Sonnenaufgang über dem Bodensee
function photoSpot() {
  const x = 1010, y = lineY(1010);
  return `
  <g class="spot" data-spot="foto">
    <rect x="${x - 50}" y="${f(y - 14)}" width="100" height="108" fill="transparent" />
    <g class="mover mover-d06photo" style="transform-origin:${x}px ${f(y)}px">
      <rect x="${x - 24}" y="${f(y + 66)}" width="20" height="14" fill="#f6ead0" stroke="#b79a62" transform="rotate(-12 ${x - 14} ${f(y + 72)})" />
      <rect x="${x - 36}" y="${f(y)}" width="72" height="84" fill="#fffdf6" stroke="#c9a24a" stroke-width="2" />
      <rect x="${x - 30}" y="${f(y + 7)}" width="60" height="56" fill="url(#d06sunrise)" />
      <circle cx="${x}" cy="${f(y + 42)}" r="10" fill="#fff2a8" />
      <rect x="${x - 30}" y="${f(y + 44)}" width="60" height="19" fill="#5d79b3" />
      <path d="M${x - 12} ${f(y + 48)} h24 M${x - 8} ${f(y + 53)} h16 M${x - 4} ${f(y + 58)} h8" stroke="#ffe9a8" stroke-width="1.6" />
      <path d="M${x - 30} ${f(y + 44)} L${x - 20} ${f(y + 36)} L${x - 10} ${f(y + 42)} L${x - 30} ${f(y + 44)}Z" fill="#2f3f66" />
      <text x="${x}" y="${f(y + 77)}" font-size="9" text-anchor="middle" fill="#6b4422" font-family="cursive">Sonnenaufgang ♥</text>
      <rect x="${x - 5}" y="${f(y - 9)}" width="10" height="20" rx="1" fill="#c08a4c" stroke="#6b4422" stroke-width=".8" />
    </g>
    ${letter(x, y + 46)}
  </g>`;
}

// ─────────── Wand: Fernglas, Radio, Kuckucksuhr ───────────
function binoSpot() {
  return `
  <g class="spot" data-spot="fernglas">
    <rect x="572" y="196" width="140" height="132" fill="transparent" />
    <circle cx="605" cy="208" r="4" fill="#9a9a9a" /><circle cx="680" cy="208" r="4" fill="#9a9a9a" />
    <!-- Fernglas -->
    <path d="M605 208 L584 250 M605 208 L626 250" stroke="#4a2a14" stroke-width="2.5" fill="none" />
    <g transform="translate(605 262)">
      <rect x="-24" y="-12" width="20" height="40" rx="5" fill="#2a2a2a" />
      <rect x="4" y="-12" width="20" height="40" rx="5" fill="#2a2a2a" />
      <rect x="-4" y="-2" width="8" height="12" fill="#555" />
      <ellipse cx="-14" cy="28" rx="10" ry="4" fill="#6c8fb5" /><ellipse cx="14" cy="28" rx="10" ry="4" fill="#6c8fb5" />
      <rect x="-24" y="0" width="20" height="10" fill="#6b4a2a" /><rect x="4" y="0" width="20" height="10" fill="#6b4a2a" />
    </g>
    <!-- Lederfutteral -->
    <path d="M680 208 L664 236 M680 208 L696 236" stroke="#4a2a14" stroke-width="2.5" fill="none" />
    ${parcel(680, 278, 0.85)}
    <rect x="656" y="246" width="48" height="62" rx="8" fill="#7a4b26" stroke="#3e2410" stroke-width="2" />
    <path d="M662 252 h36" stroke="#a87444" stroke-width="1.4" stroke-dasharray="3 3" />
    ${peek(680, 250)}
    <g class="mover mover-d06flap">
      <path d="M654 236 h52 v18 c 0 8 -10 12 -26 12 c -16 0 -26 -4 -26 -12Z" fill="#8a5a2e" stroke="#3e2410" stroke-width="2" />
      <circle cx="680" cy="258" r="3.5" fill="#d4a63a" />
    </g>
  </g>`;
}

function radio() {
  return `
  <g>
    <rect x="566" y="404" width="190" height="12" rx="2" fill="#6b3d1e" />
    <path d="M580 416 l10 20 M742 416 l-10 20" stroke="#4a2a14" stroke-width="5" />
    <g transform="translate(620 404)">
      <path d="M0 0 L0 -54 C 0 -78, 76 -78, 76 -54 L76 0Z" fill="#8b5a2b" stroke="#3e2410" stroke-width="2" />
      <path d="M8 -6 L8 -52 C 8 -68, 68 -68, 68 -52 L68 -6Z" fill="#d9c08f" />
      <path d="M14 -52 C 14 -62, 62 -62, 62 -52 M14 -42 h48 M14 -32 h48 M14 -22 h48" stroke="#a88552" stroke-width="2" fill="none" />
      <rect x="18" y="-16" width="40" height="8" rx="2" fill="#ffd98a" class="glow-pulse" />
    </g>
    <g class="zzz" fill="#ffe7a8" font-size="20" font-family="serif">
      <text x="700" y="342">♪</text><text x="716" y="326">♫</text><text x="732" y="308">♪</text>
    </g>
    <!-- kleine Zither daneben -->
    <g transform="translate(560 398)">
      <path d="M0 0 L40 0 L36 -18 L4 -24Z" fill="#a8743f" stroke="#4a2a14" />
      <circle cx="20" cy="-10" r="5" fill="#3a200f" />
      <path d="M4 -20 L38 -3 M6 -22 L39 -6" stroke="#eee" stroke-width=".7" />
    </g>
  </g>`;
}

function cuckooSpot() {
  return `
  <g class="spot decoy" data-spot="kuckuck">
    <rect x="782" y="120" width="116" height="300" fill="transparent" />
    <g transform="translate(840 0)">
      <path d="M-56 150 L0 112 L56 150Z" fill="#4a2a14" />
      <path d="M-46 146 L0 118 L46 146" stroke="#8a5a2e" stroke-width="4" fill="none" />
      <rect x="-44" y="146" width="88" height="98" fill="#7a4a24" stroke="#3e2410" stroke-width="2" />
      <path d="M-28 132 l6 -8 l6 8 M10 132 l6 -8 l6 8" stroke="#2f6b3a" stroke-width="4" fill="none" />
      <rect x="-12" y="150" width="24" height="20" fill="#2a160a" />
      <circle cx="0" cy="204" r="28" fill="#f3e7cc" stroke="#3e2410" stroke-width="2" />
      <path d="M0 204 L0 184 M0 204 L13 210" stroke="#222" stroke-width="3" stroke-linecap="round" />
      <path d="M-34 246 c 10 8 58 8 68 0" stroke="#3e2410" stroke-width="3" fill="none" />
      <g class="pendulum"><path d="M0 244 L0 326" stroke="#c9a24a" stroke-width="2" /><circle cx="0" cy="330" r="10" fill="#d4a63a" /></g>
      <path d="M-20 244 L-20 360 M20 244 L20 340" stroke="#555" stroke-width="1.5" />
      <path d="M-26 360 l12 0 l-2 32 l-8 0Z M14 340 l12 0 l-2 32 l-8 0Z" fill="#6b4a2a" />
    </g>
  </g>`;
}

// ─────────── Tür und Garderobe mit Kameratäschchen ───────────
function door() {
  return `
  <g>
    <rect x="900" y="246" width="164" height="400" fill="#2a160a" />
    <rect x="910" y="256" width="144" height="390" fill="#6b3d1e" />
    ${[0, 1, 2, 3].map(i => `<rect x="${912 + i * 36}" y="258" width="34" height="388" fill="#000" opacity="${0.05 + (i % 2) * 0.06}" />`).join('')}
    <path d="M916 310 h132 M916 590 h132 M920 590 L1044 316" stroke="#4a2a14" stroke-width="12" />
    <rect x="950" y="270" width="64" height="44" rx="4" fill="#33508f" stroke="#3e2410" stroke-width="3" />
    <path d="M950 300 C 970 296, 990 304, 1014 298 L1014 314 L950 314Z" fill="#eef4ff" />
    <circle cx="1040" cy="460" r="7" fill="#c9a24a" />
    <path d="M892 244 Q982 274 1072 244" stroke="#1c4d2a" stroke-width="16" fill="none" stroke-linecap="round" />
    <path d="M892 244 Q982 274 1072 244" stroke="#2f7a3e" stroke-width="8" fill="none" stroke-dasharray="3 6" stroke-linecap="round" />
    ${[0, 1, 2, 3, 4, 5, 6].map(i => { const t = (i + 0.5) / 7, x = 892 + 180 * t, y = 244 + 60 * t * (1 - t); return `<circle class="twinkle" style="--d:${(i * 0.4).toFixed(1)}s" cx="${x.toFixed(1)}" cy="${(y + 6).toFixed(1)}" r="4.5" fill="${['#ffd84d', '#ff4d4d', '#fff'][i % 3]}" filter="url(#d06glow)" />`; }).join('')}
    <path d="M982 258 l-10 18 l10 -6 l10 6Z" fill="#c8102e" />
    <!-- Bergschuhe -->
    <g transform="translate(938 646)">
      <path d="M0 0 L0 -26 L18 -26 L22 -10 L42 -6 L42 0Z" fill="#4a2a14" />
      <path d="M50 0 L50 -24 L68 -24 L72 -8 L90 -4 L90 0Z" fill="#3e2410" />
      <path d="M4 -22 h12 M4 -16 h12 M54 -20 h12 M54 -14 h12" stroke="#d9b56b" stroke-width="1.5" />
      <ellipse cx="45" cy="2" rx="56" ry="5" fill="#9fc3e6" opacity=".35" />
    </g>
  </g>`;
}

function hookRail() {
  return `
  <g>
    <rect x="1074" y="300" width="96" height="14" rx="3" fill="#4a2a14" />
    <path d="M1090 314 q 0 14 8 14 M1150 314 q 0 14 8 14" stroke="#9a9a9a" stroke-width="3" fill="none" />
    <!-- Wollmütze mit Bommel -->
    <g transform="translate(1154 330)">
      <path d="M-18 30 C -20 6, -10 -4, 0 -4 C 10 -4, 20 6, 18 30Z" fill="#2b6cb0" />
      <path d="M-12 10 h24 M-16 18 h32" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 3" />
      <rect x="-20" y="26" width="40" height="10" rx="4" fill="#f3efe6" />
      <circle cx="0" cy="-8" r="8" fill="#f3efe6" />
    </g>
    <!-- Schal -->
    <path d="M1146 368 l-6 80 l12 0 l4 -78Z" fill="#b3122a" />
    <path d="M1140 448 l2 8 M1146 448 l1 9 M1151 448 l0 8" stroke="#b3122a" stroke-width="2" />
  </g>`;
}

function cameraSpot() {
  return `
  <g class="spot" data-spot="kamera">
    <rect x="1060" y="320" width="76" height="110" fill="transparent" />
    ${parcel(1096, 392, 0.82)}
    <path d="M1096 328 L1080 370 M1096 328 L1112 370" stroke="#3a3a3a" stroke-width="3" fill="none" />
    <rect x="1074" y="368" width="44" height="50" rx="7" fill="#3c3c3c" stroke="#1a1a1a" stroke-width="2" />
    <circle cx="1096" cy="398" r="9" fill="#555" stroke="#222" stroke-width="2" />
    <circle cx="1096" cy="398" r="4" fill="#6c8fb5" />
    ${peek(1110, 372, 20)}
    <g class="mover mover-d06camflap">
      <path d="M1072 362 h48 v12 c 0 6 -10 8 -24 8 c -14 0 -24 -2 -24 -8Z" fill="#4c4c4c" stroke="#1a1a1a" stroke-width="2" />
      <rect x="1090" y="374" width="12" height="6" rx="2" fill="#b3122a" />
    </g>
  </g>`;
}

// ─────────── Kachelofen mit Holzkiste dahinter ───────────
function woodCrateSpot() {
  let logs = '';
  for (let i = 0; i < 4; i++) {
    logs += `<g transform="translate(${1140 + i * 15} ${588 - (i % 2) * 8})"><rect x="-8" y="-24" width="16" height="30" rx="3" fill="#8b5a2b" /><ellipse cx="0" cy="-24" rx="8" ry="5" fill="#d9a46b" stroke="#8b5a2b" /><circle cx="0" cy="-24" r="2" fill="none" stroke="#8b5a2b" /></g>`;
  }
  return `
  <g class="spot" data-spot="holzkiste">
    <rect x="1112" y="530" width="100" height="126" fill="transparent" />
    ${parcel(1158, 592, 0.82)}
    <g class="mover mover-d06logs">${logs}</g>
    <rect x="1116" y="590" width="96" height="62" fill="#7a4a24" stroke="#3e2410" stroke-width="2" />
    <path d="M1118 610 h92 M1118 632 h92" stroke="#3e2410" stroke-width="2" opacity=".6" />
    ${peek(1136, 590, -8)}
  </g>`;
}

function kachelofen() {
  let tiles = '';
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 5; col++) {
      const x = 1196 + col * 50, y = 300 + row * 50;
      tiles += `<rect x="${x}" y="${y}" width="48" height="48" rx="4" fill="#2f6b55" stroke="#1d4637" stroke-width="2" />`;
      tiles += `<rect x="${x + 6}" y="${y + 6}" width="36" height="36" rx="10" fill="none" stroke="#5fa58a" stroke-width="2" opacity=".7" />`;
      tiles += `<circle cx="${x + 24}" cy="${y + 24}" r="5" fill="#cde8d9" opacity=".55" />`;
    }
  }
  return `
  <g>
    <!-- Ofenrohr -->
    <rect x="1300" y="46" width="40" height="230" fill="#2b2b2b" />
    <rect x="1294" y="120" width="52" height="8" fill="#444" />
    <!-- Ofenbank -->
    <rect x="1170" y="640" width="330" height="20" rx="3" fill="#6b3d1e" />
    <rect x="1180" y="660" width="16" height="72" fill="#4a2a14" /><rect x="1474" y="660" width="16" height="72" fill="#4a2a14" />
    <!-- Ofenkörper -->
    <rect x="1186" y="270" width="270" height="20" rx="4" fill="#1d4637" />
    ${tiles}
    <rect x="1186" y="636" width="270" height="12" fill="#1d4637" />
    <!-- Feuertür -->
    <rect x="1276" y="500" width="92" height="76" rx="6" fill="#222" stroke="#111" stroke-width="3" />
    <rect x="1286" y="510" width="72" height="56" rx="4" fill="url(#d06fire)" />
    <g transform="translate(1310 562)"><path class="flame" d="M0 0 C -8 -14, 4 -24, 0 -40 C 12 -28, 14 -12, 8 0Z" fill="#ffb02e" /></g>
    <g transform="translate(1330 562)"><path class="flame f2" d="M0 0 C -10 -16, 6 -30, 2 -46 C 16 -30, 16 -12, 10 0Z" fill="#ff7b1c" /></g>
    <g transform="translate(1346 562)"><path class="flame f3" d="M0 0 C -6 -10, 4 -18, 0 -30 C 10 -20, 10 -8, 6 0Z" fill="#ffd34d" /></g>
    <path d="M1290 520 L1354 520 M1290 540 L1354 540" stroke="#111" stroke-width="2" opacity=".6" />
    <g transform="translate(1322 498)"><circle class="ember" r="2.5" fill="#ffb02e" /><circle class="ember e2" cx="10" r="2" fill="#ffd34d" /><circle class="ember e3" cx="-8" r="2" fill="#ff7b1c" /></g>
    <!-- Hund schläft auf der Ofenbank -->
    <g transform="translate(1410 640)">
      <ellipse cx="0" cy="-14" rx="40" ry="16" fill="#c08a4c" />
      <circle cx="-34" cy="-20" r="13" fill="#c08a4c" />
      <path d="M-44 -28 q -8 10 -2 22 q 6 -6 6 -18Z" fill="#8a5a2e" />
      <path d="M-38 -20 q 4 2 8 0" stroke="#3e2410" stroke-width="1.6" fill="none" />
      <circle cx="-46" cy="-16" r="3" fill="#2a160a" />
      <path d="M38 -14 q 14 -4 10 -16" stroke="#c08a4c" stroke-width="6" fill="none" stroke-linecap="round" />
      <g class="zzz" fill="#fff" font-size="14" font-family="sans-serif"><text x="-30" y="-44">z</text><text x="-22" y="-56">z</text><text x="-12" y="-68">Z</text></g>
    </g>
    <!-- Bratapfel oben auf dem Ofen -->
    <g transform="translate(1240 270)">
      <circle cx="0" cy="-10" r="11" fill="#b3122a" /><path d="M0 -21 l2 -6" stroke="#4a2a14" stroke-width="2" />
      <g transform="translate(0 -26)"><path class="steam" d="M0 0 q -4 -8 0 -16" stroke="#fff" stroke-width="2" fill="none" /></g>
    </g>
  </g>`;
}

// ─────────── Tisch mit Raclette und Kartoffelkorb ───────────
function table() {
  return `
  <g>
    <!-- Tischbeine -->
    <rect x="480" y="600" width="22" height="170" fill="#4a2a14" />
    <rect x="1020" y="600" width="22" height="170" fill="#4a2a14" />
    <rect x="520" y="598" width="16" height="130" fill="#3a200f" />
    <rect x="986" y="598" width="16" height="130" fill="#3a200f" />
    <!-- Tischplatte -->
    <path d="M470 566 L1060 566 L1078 600 L452 600Z" fill="#9a6232" />
    <rect x="452" y="598" width="626" height="16" fill="#6b3d1e" />
    <!-- Tischläufer -->
    <path d="M560 566 L960 566 L968 600 L552 600Z" fill="#e9dcc0" opacity=".9" />
    <path d="M552 600 L968 600 L968 612 L552 612Z" fill="#c8102e" opacity=".85" />
    <!-- Teller und Gläser -->
    <ellipse cx="520" cy="586" rx="30" ry="8" fill="#f3f0ea" stroke="#bbb" />
    <ellipse cx="520" cy="585" rx="12" ry="3" fill="#ffd34d" opacity=".7" />
    <ellipse cx="1010" cy="586" rx="30" ry="8" fill="#f3f0ea" stroke="#bbb" />
    <path d="M572 556 l4 24 h10 l4 -24Z" fill="#cfe6ff" opacity=".6" stroke="#fff" stroke-width=".8" />
    <path d="M574 566 l2 14 h10 l2 -14Z" fill="#f0c36a" opacity=".8" />
    <path d="M1048 552 l4 28 h10 l4 -28Z" fill="#cfe6ff" opacity=".6" stroke="#fff" stroke-width=".8" />
    <!-- Gurkenglas -->
    <g transform="translate(606 548)">
      <rect x="-12" y="0" width="24" height="32" rx="4" fill="#cfe6d8" opacity=".75" stroke="#fff" />
      <rect x="-13" y="-6" width="26" height="8" rx="2" fill="#c8102e" />
      <path d="M-6 10 q 2 10 0 18 M2 8 q 3 12 0 22 M7 12 q -2 8 0 14" stroke="#3f6b2a" stroke-width="4" stroke-linecap="round" />
    </g>
    <!-- Kerze -->
    <rect x="896" y="540" width="12" height="34" rx="2" fill="#f4ead4" />
    <path class="flame" d="M902 522 C 908 532, 906 540, 902 540 C 898 540, 896 532, 902 522Z" fill="#ffcf4a" filter="url(#d06glow)" />
  </g>`;
}

function racletteSpot() {
  let pans = '';
  for (let i = 0; i < 8; i++) {
    if (i === 3) continue;
    const x = 650 + i * 30;
    pans += `<path d="M${x} 568 l-6 18" stroke="#2a2a2a" stroke-width="4" stroke-linecap="round" /><rect x="${x - 12}" y="556" width="24" height="10" rx="2" fill="#333" />`;
  }
  return `
  <g class="spot decoy" data-spot="pfaennchen">
    <rect x="620" y="480" width="270" height="116" fill="transparent" />
    <!-- Raclette-Ofen -->
    <rect x="630" y="520" width="250" height="16" rx="4" fill="#2a2a2a" />
    <rect x="630" y="514" width="250" height="8" rx="3" fill="#7a2a1a" />
    <rect x="636" y="536" width="238" height="22" fill="#1a1a1a" />
    <rect x="642" y="540" width="226" height="6" fill="#ff7b1c" opacity=".55" class="glow-pulse" />
    <!-- Kartoffelscheiben oben drauf -->
    <ellipse cx="672" cy="512" rx="12" ry="4" fill="#e8c36a" /><ellipse cx="702" cy="511" rx="11" ry="4" fill="#e8c36a" />
    <ellipse cx="820" cy="512" rx="12" ry="4" fill="#d9a85a" /><ellipse cx="850" cy="511" rx="10" ry="4" fill="#e8c36a" />
    ${pans}
    <!-- herausgezogenes Pfännchen mit Käse -->
    <g transform="translate(740 574)">
      <rect x="-14" y="0" width="28" height="11" rx="2" fill="#333" />
      <path d="M-12 1 q 6 -6 12 -1 q 6 -6 12 0 v4 h-24Z" fill="#ffd34d" />
      <path d="M0 11 l-6 22" stroke="#2a2a2a" stroke-width="4" stroke-linecap="round" />
      <path d="M8 10 q 2 6 0 10" stroke="#ffd34d" stroke-width="3" fill="none" stroke-linecap="round" />
    </g>
    <g transform="translate(700 506)"><path class="steam" d="M0 0 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="2.5" fill="none" /></g>
    <g transform="translate(790 506)"><path class="steam s2" d="M0 0 q 6 -10 0 -20 q -6 -10 0 -20" stroke="#fff" stroke-width="2.5" fill="none" /></g>
  </g>`;
}

function basketSpot() {
  let potatoes = '';
  const pts = [[960, 530], [978, 524], [996, 532], [970, 516], [990, 514], [1012, 526], [982, 504]];
  for (const [x, y] of pts) potatoes += `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="#c9a060" stroke="#8a6638" /><circle cx="${x - 3}" cy="${y - 2}" r="1" fill="#8a6638" />`;
  return `
  <g class="spot" data-spot="korb">
    <rect x="934" y="468" width="104" height="102" fill="transparent" />
    ${parcel(986, 528, 0.8)}
    <g class="mover mover-d06potatoes">${potatoes}</g>
    <path d="M944 530 L1028 530 L1020 566 L952 566Z" fill="#b07a3c" stroke="#6b4422" stroke-width="2" />
    <path d="M948 542 h76 M950 554 h72" stroke="#6b4422" stroke-width="2" opacity=".6" />
    <path d="M944 530 c 10 -8 74 -8 84 0" stroke="#e9dcc0" stroke-width="4" fill="none" />
    <path d="M944 530 c 6 4 14 4 20 0 c 6 4 14 4 20 0 c 6 4 14 4 20 0 c 6 4 14 4 24 0" stroke="#c8102e" stroke-width="2" fill="none" />
    ${peek(1022, 528, 30)}
    <g transform="translate(970 498)"><path class="steam" d="M0 0 q -6 -10 0 -20 q 6 -10 0 -20" stroke="#fff" stroke-width="2.5" fill="none" /></g>
    <g transform="translate(1000 496)"><path class="steam s2" d="M0 0 q 6 -10 0 -20 q -6 -10 0 -20" stroke="#fff" stroke-width="2.5" fill="none" /></g>
  </g>`;
}

// ─────────── Sitzbank mit kariertem Kissen ───────────
function benchSpot() {
  return `
  <g class="spot" data-spot="bank">
    <rect x="560" y="680" width="380" height="120" fill="transparent" />
    <!-- Schatten unter der Bank -->
    <rect x="590" y="724" width="320" height="64" fill="#1a0d05" opacity=".55" />
    ${parcel(760, 762, 0.85)}
    <rect x="580" y="700" width="340" height="22" rx="3" fill="#8b5a2b" stroke="#4a2a14" stroke-width="2" />
    <rect x="596" y="722" width="18" height="70" fill="#5a3418" /><rect x="886" y="722" width="18" height="70" fill="#5a3418" />
    <!-- kariertes Kissen -->
    <g>
      <rect x="640" y="682" width="160" height="22" rx="8" fill="#c8102e" />
      <path d="M660 682 v22 M680 682 v22 M700 682 v22 M720 682 v22 M740 682 v22 M760 682 v22 M780 682 v22" stroke="#fff" stroke-width="5" opacity=".55" />
      <path d="M640 690 h160 M640 698 h160" stroke="#fff" stroke-width="4" opacity=".45" />
    </g>
    ${peek(812, 776, -6)}
    <g class="mover mover-d06slippers">
      <path d="M700 788 c 0 -12 34 -12 34 0Z" fill="#8a9aa8" stroke="#3e4a55" /><path d="M738 790 c 0 -12 34 -12 34 0Z" fill="#8a9aa8" stroke="#3e4a55" />
      <circle cx="717" cy="780" r="3" fill="#fff" /><circle cx="755" cy="782" r="3" fill="#fff" />
    </g>
  </g>`;
}

// ─────────── Schlitten mit Strandgepäck ───────────
function sled() {
  return `
  <g>
    <path d="M140 790 L420 790 C 450 790, 456 760, 440 750" stroke="#3a3a3a" stroke-width="6" fill="none" stroke-linecap="round" />
    <path d="M170 790 L180 750 M250 790 L256 750 M330 790 L334 750 M400 790 L404 750" stroke="#7a4a24" stroke-width="8" />
    <rect x="158" y="738" width="268" height="16" rx="3" fill="#a8743f" stroke="#5a3418" stroke-width="2" />
    <path d="M170 746 h244" stroke="#5a3418" stroke-width="1.5" opacity=".6" />
    <path d="M426 742 C 446 736, 452 716, 440 704" stroke="#7a4a24" stroke-width="7" fill="none" stroke-linecap="round" />
    <path d="M440 704 C 430 690, 420 700, 418 710" stroke="#d6c08a" stroke-width="3" fill="none" />
  </g>`;
}

function flipflopSpot() {
  return `
  <g class="spot decoy" data-spot="flipflops">
    <rect x="170" y="676" width="130" height="66" fill="transparent" />
    <g transform="translate(206 722) rotate(-12)">
      <ellipse rx="26" ry="11" fill="#ff7bb0" stroke="#b4416f" />
      <path d="M-4 0 L-18 -6 M-4 0 L-16 8" stroke="#2fb8d6" stroke-width="3" stroke-linecap="round" />
      <circle cx="-4" cy="0" r="3" fill="#ffd34d" />
    </g>
    <g transform="translate(262 712) rotate(10)">
      <ellipse rx="26" ry="11" fill="#ff7bb0" stroke="#b4416f" />
      <path d="M-4 0 L-18 -6 M-4 0 L-16 8" stroke="#2fb8d6" stroke-width="3" stroke-linecap="round" />
      <circle cx="-4" cy="0" r="3" fill="#ffd34d" />
    </g>
    <path d="M232 734 q 10 -4 20 0" stroke="#e8d39a" stroke-width="3" fill="none" opacity=".8" />
  </g>`;
}

function chiliSpot() {
  return `
  <g class="spot decoy" data-spot="chili">
    <rect x="318" y="666" width="80" height="76" fill="transparent" />
    <g transform="translate(358 738)">
      <rect x="-20" y="-56" width="40" height="56" rx="6" fill="#f5d8d0" opacity=".55" stroke="#fff" />
      <rect x="-17" y="-40" width="34" height="38" rx="4" fill="#c8241a" />
      <g fill="#ff8a3a"><circle cx="-8" cy="-30" r="2" /><circle cx="6" cy="-24" r="2" /><circle cx="-2" cy="-14" r="2" /><circle cx="9" cy="-10" r="1.6" /><circle cx="-10" cy="-8" r="1.6" /></g>
      <rect x="-22" y="-64" width="44" height="10" rx="2" fill="#2a2a2a" />
      <rect x="-14" y="-36" width="28" height="14" rx="2" fill="#fff6d5" />
      <text x="0" y="-25.5" font-size="8" text-anchor="middle" fill="#c8241a" font-weight="bold" font-family="sans-serif">SCHARF</text>
    </g>
  </g>`;
}

export function buildSvg() {
  seed = 606;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Raclette-Abend in der Hütte am Hochgrat">
  <defs>
    <linearGradient id="d06wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a321a" /><stop offset="1" stop-color="#8a5530" /></linearGradient>
    <linearGradient id="d06floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4022" /><stop offset="1" stop-color="#3a2210" /></linearGradient>
    <linearGradient id="d06sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a44" /><stop offset=".55" stop-color="#33508f" /><stop offset="1" stop-color="#8f8fc4" /></linearGradient>
    <linearGradient id="d06sunrise" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5fa6" /><stop offset=".55" stop-color="#f29a6b" /><stop offset="1" stop-color="#ffd98a" /></linearGradient>
    <radialGradient id="d06fog" cx=".5" cy=".5" r=".72"><stop offset=".45" stop-color="#e8eef8" stop-opacity="0" /><stop offset="1" stop-color="#e8eef8" stop-opacity=".6" /></radialGradient>
    <radialGradient id="d06fire" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#ffcf4a" /><stop offset=".5" stop-color="#d4501a" /><stop offset="1" stop-color="#2a0a04" /></radialGradient>
    <radialGradient id="d06ovenGlow"><stop offset="0" stop-color="#ffb35a" stop-opacity=".35" /><stop offset="1" stop-color="#ff8a2a" stop-opacity="0" /></radialGradient>
    <radialGradient id="d06sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d06vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".5" /></radialGradient>
    <filter id="d06glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <clipPath id="d06winClip"><rect x="130" y="150" width="380" height="300" /></clipPath>
  </defs>
  ${walls()}
  ${windowView()}
  ${sockRow()}
  ${sockSpot()}
  ${radio()}
  ${binoSpot()}
  ${cuckooSpot()}
  ${door()}
  ${hookRail()}
  ${cameraSpot()}
  ${woodCrateSpot()}
  ${kachelofen()}
  ${table()}
  ${racletteSpot()}
  ${basketSpot()}
  ${sled()}
  ${flipflopSpot()}
  ${chiliSpot()}
  ${benchSpot()}
  ${clothesline()}
  ${photoSpot()}
  <rect width="1600" height="900" fill="url(#d06vignette)" pointer-events="none" />
</svg>`;
}

export const DAY06 = {
  day: 6,
  title: 'Raclette-Abend in der Hütte am Hochgrat',
  intro: 'Blaue Stunde im Oberallgäu: Draußen knirscht frischer Pulverschnee, drinnen bullert der Kachelofen und ' +
    'der Raclette-Ofen duftet nach geschmolzenem Käse. Auf der Wäscheleine trocknen Fotos von Raureif und Sonnenaufgängen. ' +
    'Sechs Päckchen in Packpapier mit Rotweiß-Kordel und ein geheimer Brief verstecken sich in der Stube – schau genau hin!',
  buildSvg,
  spots: [
    { id: 'korb', kind: 'gift', giftId: 'brezel' },
    { id: 'holzkiste', kind: 'gift', giftId: 'zollstock' },
    { id: 'socke', kind: 'gift', giftId: 'kompressionssocken' },
    { id: 'kamera', kind: 'gift', giftId: 'stativ' },
    { id: 'bank', kind: 'gift', giftId: 'tassenwaermer' },
    { id: 'fernglas', kind: 'gift', giftId: 'skizzenbuch' },
    { id: 'foto', kind: 'message' },
    { id: 'pfaennchen', kind: 'decoy', text: 'Du ziehst ein Pfännchen heraus – nur perfekt geschmolzener Käse. Kein Geschenk, aber ehrlich gesagt auch kein Grund zur Klage. 🧀' },
    { id: 'flipflops', kind: 'decoy', text: 'Wer hat die denn hier hochgeschleppt? Darin nur Sand von der Nordsee – und ein Zettel: „Nächstes Jahr ans Meer. Versprochen?“ 🩴' },
    { id: 'kuckuck', kind: 'decoy', text: 'Kuckuck! Kuckuck! Kuckuck! Der Kuckuck springt heraus, ruft dreimal und verschwindet beleidigt wieder.' },
    { id: 'chili', kind: 'decoy', text: 'Vorsicht, scharf! 🌶️ Deine Augen tränen, aber gefunden hast du nichts.' },
  ],
};
