// Tag 16 · Waldweihnacht am Forsthaus bei Isny
// Blaue Stunde im verschneiten Allgäuer Bergwald unterm Schwarzen Grat: Im Forsthaus brennt Licht, aus dem Kamin
// kringelt Rauch, an der Wildfütterung knabbert ein Reh Heu, eine Tanne ist mit Strohsternen, Äpfeln und Kerzen
// geschmückt, in der alten Buche wohnt eine Eule – und vorne knistert ein Lagerfeuer zum Stockbrotbacken.

let seed = 1616;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d16sparkle)" />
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
      <circle r="38" fill="url(#d16sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1) =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="#fff8d8" />`;

// Tanne aus vier Etagen mit Schneehauben
function fir(x, y, h, w, col, snow = 0.9, shade = '#0003') {
  let s = '';
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const t0 = y - h + (i * h / tiers) * 0.85;
    const tb = t0 + (h / tiers) * 1.35;
    const ww = (w * (0.35 + 0.65 * (i + 1) / tiers)) / 2;
    s += `<path d="M${f(x)} ${f(t0)} L${f(x - ww)} ${f(tb)} Q${f(x)} ${f(tb - 10)} ${f(x + ww)} ${f(tb)}Z" fill="${col}" />`;
    s += `<path d="M${f(x)} ${f(t0)} L${f(x + ww)} ${f(tb)} Q${f(x + ww * 0.4)} ${f(tb - 6)} ${f(x)} ${f(tb - 8)}Z" fill="${shade}" />`;
    if (snow > 0) {
      const sy = t0 + (tb - t0) * 0.5;
      s += `<path d="M${f(x)} ${f(t0)} L${f(x - ww * 0.5)} ${f(sy)} Q${f(x - ww * 0.2)} ${f(sy - 5)} ${f(x)} ${f(sy + 2)} Q${f(x + ww * 0.25)} ${f(sy - 4)} ${f(x + ww * 0.5)} ${f(sy)}Z" fill="#eef4ff" opacity="${snow}" />`;
      s += `<path d="M${f(x - ww)} ${f(tb)} Q${f(x - ww * 0.6)} ${f(tb - 9)} ${f(x - ww * 0.25)} ${f(tb - 7)} L${f(x - ww * 0.4)} ${f(tb - 2)}Z" fill="#eef4ff" opacity="${snow * 0.85}" />`;
      s += `<path d="M${f(x + ww)} ${f(tb)} Q${f(x + ww * 0.6)} ${f(tb - 9)} ${f(x + ww * 0.25)} ${f(tb - 7)} L${f(x + ww * 0.4)} ${f(tb - 2)}Z" fill="#dfe8f6" opacity="${snow * 0.8}" />`;
    }
  }
  return s;
}

function defs() {
  return `
  <defs>
    <linearGradient id="d16sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d1533" />
      <stop offset=".45" stop-color="#26346a" />
      <stop offset=".8" stop-color="#6c6a9e" />
      <stop offset="1" stop-color="#c79aa8" />
    </linearGradient>
    <linearGradient id="d16mount" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c8cfe8" />
      <stop offset="1" stop-color="#7c87b4" />
    </linearGradient>
    <linearGradient id="d16snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9d4ec" />
      <stop offset=".5" stop-color="#e4ebf8" />
      <stop offset="1" stop-color="#a9b6d4" />
    </linearGradient>
    <linearGradient id="d16logs" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a5a34" />
      <stop offset="1" stop-color="#5a361c" />
    </linearGradient>
    <linearGradient id="d16bark" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5a5048" />
      <stop offset=".45" stop-color="#8c8278" />
      <stop offset="1" stop-color="#4a4038" />
    </linearGradient>
    <linearGradient id="d16path" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b4c0dc" />
      <stop offset="1" stop-color="#cfd9ee" />
    </linearGradient>
    <radialGradient id="d16window" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#ffe9a8" /><stop offset="1" stop-color="#f0a040" /></radialGradient>
    <radialGradient id="d16lamp"><stop offset="0" stop-color="#ffd890" stop-opacity=".75" /><stop offset="1" stop-color="#ffd890" stop-opacity="0" /></radialGradient>
    <radialGradient id="d16fire"><stop offset="0" stop-color="#ffb04a" stop-opacity=".75" /><stop offset=".5" stop-color="#ff7a2a" stop-opacity=".25" /><stop offset="1" stop-color="#ff7a2a" stop-opacity="0" /></radialGradient>
    <radialGradient id="d16moon"><stop offset=".3" stop-color="#fdf6dc" stop-opacity=".8" /><stop offset="1" stop-color="#fdf6dc" stop-opacity="0" /></radialGradient>
    <radialGradient id="d16sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d16vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#060a1c" stop-opacity=".7" /></radialGradient>
    <pattern id="d16check" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="#c0222e" /><rect width="6" height="6" fill="#f2e6d0" opacity=".6" /><rect x="6" y="6" width="6" height="6" fill="#f2e6d0" opacity=".6" />
    </pattern>
    <pattern id="d16stripes" width="14" height="14" patternUnits="userSpaceOnUse">
      <rect width="14" height="14" fill="#e8d8b4" /><rect width="5" height="14" fill="#2f7a5a" /><rect x="8" width="3" height="14" fill="#c8503a" />
    </pattern>
    <pattern id="d16knit" width="8" height="8" patternUnits="userSpaceOnUse">
      <rect width="8" height="8" fill="#b81c2a" /><path d="M0 0 L4 4 L8 0 M0 4 L4 8 L8 4" stroke="#8c1220" stroke-width="1.2" fill="none" />
    </pattern>
    <filter id="d16glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d16blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>`;
}

// ───────────── Hintergrund ─────────────

function sky() {
  let stars = '';
  for (let i = 0; i < 70; i++) stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(0, 1600))}" cy="${f(r(8, 280))}" r="${f(r(0.6, 1.9))}" fill="#fff" opacity="${f(r(0.4, 0.95))}" />`;
  return `
  <rect width="1600" height="560" fill="url(#d16sky)" />
  ${stars}
  <circle cx="1180" cy="110" r="95" fill="url(#d16moon)" opacity=".65" />
  <circle cx="1180" cy="110" r="32" fill="#fbf3d6" />
  <circle cx="1194" cy="102" r="28" fill="#26346a" opacity=".85" />
  <g class="d16-shoot"><path d="M380 70 l120 34" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8" /><circle cx="500" cy="104" r="2.5" fill="#fff" /></g>`;
}

function mountains() {
  return `
  <path d="M0 440 L90 380 L170 400 L260 330 L330 360 L420 300 L520 352 L600 330 L700 372 L800 318 L880 336 L960 290 L1060 350 L1150 322 L1260 372 L1360 336 L1450 360 L1530 330 L1600 350 L1600 560 L0 560Z" fill="url(#d16mount)" opacity=".9" />
  <path d="M260 330 L300 346 L284 352 L320 362 L330 360 Z M420 300 L470 330 L446 334 L500 346 L520 352 Z M960 290 L1010 322 L986 324 L1040 340 L1060 350 Z M800 318 L840 330 L826 336 L870 334 L880 336Z" fill="#f4f6ff" opacity=".85" />
  <path d="M0 470 C 200 440, 400 470, 600 445 S 1000 470, 1200 448 S 1500 470, 1600 455 L1600 560 L0 560Z" fill="#5b679a" opacity=".55" />`;
}

function forestRows() {
  let far = '', mid = '';
  for (let x = -20; x < 1630; x += r(18, 30)) far += fir(x, r(492, 508), r(40, 78), r(26, 40), '#3a4c80', 0.55, '#0002');
  for (let x = -30; x < 1640; x += r(34, 54)) mid += fir(x, r(538, 556), r(80, 140), r(48, 70), '#22345c', 0.7, '#0003');
  return `<g>${far}</g><g>${mid}</g>`;
}

function ground() {
  let sparkle = '';
  for (let i = 0; i < 40; i++) sparkle += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(0, 1600))}" cy="${f(r(600, 890))}" r="${f(r(0.8, 1.6))}" fill="#fff" />`;
  let prints = '';
  for (let i = 0; i < 9; i++) {
    const t = i / 9, x = 620 + 120 * t - 60 * Math.sin(t * 3), y = 880 - 210 * t;
    prints += `<ellipse cx="${f(x + (i % 2 ? 8 : -8))}" cy="${f(y)}" rx="${f(5 - t * 2)}" ry="${f(3 - t)}" fill="#8f9cc0" opacity=".5" />`;
  }
  return `
  <path d="M0 548 C 300 525, 600 556, 900 534 S 1400 548, 1600 530 L1600 900 L0 900Z" fill="url(#d16snow)" />
  <path d="M0 640 C 200 610, 360 650, 520 636 L520 660 C 360 680, 160 650, 0 680Z" fill="#fff" opacity=".35" />
  <path d="M1140 760 C 1300 730, 1450 760, 1600 740 L1600 790 C 1450 800, 1300 780, 1140 790Z" fill="#fff" opacity=".35" />
  <!-- Pfad zum Forsthaus -->
  <path d="M640 900 C 650 820, 520 760, 420 700 C 380 676, 330 660, 310 642 L350 642 C 380 660, 440 680, 500 700 C 620 750, 760 820, 760 900Z" fill="url(#d16path)" opacity=".8" />
  ${prints}
  ${sparkle}`;
}

// ───────────── Forsthaus ─────────────

function house() {
  let logs = '';
  for (let y = 412; y < 640; y += 20) {
    logs += `<line x1="150" y1="${y}" x2="470" y2="${y}" stroke="#3a2210" stroke-width="2" opacity=".55" />`;
    logs += `<circle cx="150" cy="${y + 10}" r="9" fill="#a8743e" stroke="#5a361c" stroke-width="1.5" /><circle cx="150" cy="${y + 10}" r="3" fill="none" stroke="#5a361c" />`;
    logs += `<circle cx="470" cy="${y + 10}" r="9" fill="#a8743e" stroke="#5a361c" stroke-width="1.5" /><circle cx="470" cy="${y + 10}" r="3" fill="none" stroke="#5a361c" />`;
  }
  const win = (x, y) => `
    <rect x="${x - 6}" y="${y - 6}" width="92" height="82" fill="url(#d16lamp)" opacity=".9" />
    <rect x="${x}" y="${y}" width="80" height="70" rx="3" fill="url(#d16window)" stroke="#3a2210" stroke-width="5" />
    <line x1="${x + 40}" y1="${y}" x2="${x + 40}" y2="${y + 70}" stroke="#3a2210" stroke-width="4" />
    <line x1="${x}" y1="${y + 32}" x2="${x + 80}" y2="${y + 32}" stroke="#3a2210" stroke-width="4" />
    <rect x="${x - 26}" y="${y - 2}" width="22" height="74" fill="#2f5a3a" stroke="#1c3a24" stroke-width="2" />
    <rect x="${x + 84}" y="${y - 2}" width="22" height="74" fill="#2f5a3a" stroke="#1c3a24" stroke-width="2" />
    <path d="M${x - 15} ${y + 26} c -4 -6 4 -10 0 -3 c -4 -7 4 -3 0 3Z M${x + 95} ${y + 26} c -4 -6 4 -10 0 -3 c -4 -7 4 -3 0 3Z" fill="#e8c890" stroke="#e8c890" stroke-width="2" />
    <rect x="${x - 6}" y="${y + 70}" width="92" height="10" rx="3" fill="#6a4426" />
    <path d="M${x - 8} ${y + 72} q 20 -8 46 -2 q 30 -8 50 2 l0 -4 q -26 -8 -96 0Z" fill="#f4f8ff" />`;
  let smoke = '';
  for (let i = 0; i < 5; i++) smoke += `<circle class="smoke" style="animation-delay:${f(i * 0.8)}s" cx="${415 + i * 3}" cy="${292 - i * 4}" r="${7 + i}" fill="#cfd6e6" opacity=".5" />`;
  return `
  <g id="forsthaus">
    <ellipse cx="310" cy="648" rx="230" ry="18" fill="#7e8bb2" opacity=".45" />
    <rect x="150" y="400" width="320" height="240" fill="url(#d16logs)" />
    ${logs}
    <!-- Kamin -->
    <rect x="398" y="296" width="34" height="80" fill="#6c6a72" stroke="#3c3a42" stroke-width="2" />
    <path d="M398 312 h34 M398 330 h34 M398 348 h34 M415 296 v16 M407 312 v18 M423 330 v18" stroke="#3c3a42" stroke-width="1.5" />
    <path d="M392 298 q 22 -14 46 0 l0 4 h-46Z" fill="#f4f8ff" />
    ${smoke}
    <!-- Dach -->
    <path d="M116 418 L310 284 L504 418 L490 428 L310 304 L130 428Z" fill="#4a2a16" />
    <path d="M140 412 L310 296 L480 412 L470 418 L310 310 L150 418Z" fill="#6a3e20" />
    <path d="M108 414 L310 272 L512 414 Q 500 426 486 418 Q 470 410 456 418 Q 440 428 424 414 L310 296 L196 414 Q 180 428 164 418 Q 150 410 134 420 Q 116 426 108 414Z" fill="#f4f8ff" />
    <path d="M150 420 l4 14 l4 -14 M200 416 l3 10 l3 -10 M430 418 l4 16 l4 -16 M470 420 l3 11 l3 -11" fill="#dfefff" stroke="#dfefff" stroke-width="2" />
    <!-- Giebel: Rundfenster und Hirschgeweih -->
    <circle cx="310" cy="360" r="20" fill="url(#d16window)" stroke="#3a2210" stroke-width="4" />
    <path d="M300 360 h20 M310 350 v20" stroke="#3a2210" stroke-width="3" />
    <g stroke="#e8dcc0" stroke-width="4" stroke-linecap="round" fill="none">
      <path d="M300 334 C 290 326, 282 316, 278 302 M286 318 l-10 -4 M282 309 l-8 -8" />
      <path d="M320 334 C 330 326, 338 316, 342 302 M334 318 l10 -4 M338 309 l8 -8" />
    </g>
    <ellipse cx="310" cy="336" rx="14" ry="6" fill="#6a4426" />
    <!-- Schild -->
    <rect x="252" y="412" width="116" height="26" rx="4" fill="#2f5a3a" stroke="#e8c890" stroke-width="2" />
    <text x="310" y="430" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#f4e4b8">FORSTHAUS</text>
    ${win(176, 464)}
    ${win(368, 464)}
    <!-- Schwibbogen im linken Fenster -->
    <path d="M186 532 a30 24 0 0 1 60 0" fill="none" stroke="#3a2210" stroke-width="3" />
    ${[192, 202, 216, 230, 240].map((x, i) => `<circle class="twinkle" style="--d:${i * 0.3}s" cx="${x}" cy="${[524, 514, 509, 514, 524][i]}" r="2.6" fill="#fff4c4" />`).join('')}
    <!-- Tür mit Kranz -->
    <rect x="280" y="508" width="60" height="132" rx="4" fill="#5a3418" stroke="#3a2210" stroke-width="3" />
    <path d="M288 520 h44 v50 h-44Z M288 580 h44 v50 h-44Z" fill="none" stroke="#3a2210" stroke-width="2" opacity=".7" />
    <circle cx="332" cy="584" r="3.5" fill="#e0b84a" />
    <circle cx="310" cy="548" r="18" fill="none" stroke="#1f5a30" stroke-width="9" />
    <circle cx="310" cy="548" r="18" fill="none" stroke="#2f7a44" stroke-width="4" stroke-dasharray="3 5" />
    ${[0, 72, 144, 216, 288].map(a => `<circle cx="${f(310 + 18 * Math.cos(a * Math.PI / 180))}" cy="${f(548 + 18 * Math.sin(a * Math.PI / 180))}" r="3" fill="#d4202a" />`).join('')}
    <path d="M304 530 l6 6 l6 -6 l-2 10 h-8Z" fill="#c8102e" />
    <!-- Laterne neben der Tür -->
    <circle cx="262" cy="530" r="36" fill="url(#d16lamp)" class="glow-pulse" />
    <path d="M262 500 v12" stroke="#222" stroke-width="2" />
    <path d="M252 512 h20 l-3 26 h-14Z" fill="#ffd36a" stroke="#222" stroke-width="2.5" />
    <path d="M250 512 l12 -8 l12 8Z" fill="#222" />
    <!-- Schneewehe vorm Haus -->
    <path d="M140 640 C 160 620, 200 626, 230 636 C 250 626, 270 630, 280 640Z M340 640 C 350 630, 370 632, 380 640Z" fill="#f4f8ff" />
    <!-- Schlitten an der Wand -->
    <g transform="rotate(-8 175 600)">
      <rect x="160" y="560" width="14" height="78" rx="3" fill="#a8743e" stroke="#5a361c" stroke-width="2" />
      <path d="M156 640 q -6 -4 -2 -86 q 4 -10 10 -4" fill="none" stroke="#3a2a20" stroke-width="3" />
    </g>
  </g>`;
}

function benchSpot() {
  // Bank neben der Tür: Thermoskanne und Korb unter einem rot gestrickten Schal – ein Zipfel Geschenkband schaut raus
  return `
  <g class="spot" data-spot="bank">
    <rect x="360" y="568" width="112" height="84" fill="transparent" />
    <rect x="366" y="616" width="100" height="10" rx="3" fill="#8a5a34" stroke="#4a2a16" stroke-width="2" />
    <rect x="372" y="626" width="7" height="22" fill="#5a361c" /><rect x="454" y="626" width="7" height="22" fill="#5a361c" />
    <path d="M364 616 q 50 -8 104 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
    <rect x="440" y="582" width="14" height="34" rx="4" fill="#3a6a8a" stroke="#1c3a4a" stroke-width="1.5" />
    <rect x="438" y="578" width="18" height="8" rx="2" fill="#2a2a32" />
    <g class="steam"><path d="M446 572 q -6 -8 0 -14 q 6 -6 0 -12" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6" /></g>
    ${giftBox(400, 600, '#2f7a44', '#ffd34d', 0.7)}
    <path d="M410 600 l6 -4 l2 6Z" fill="#ffd34d" />
    <g class="mover mover-d16scarf">
      <path d="M376 616 C 372 594, 384 584, 400 584 C 418 584, 430 594, 428 616Z" fill="url(#d16knit)" stroke="#7a0e18" stroke-width="2" />
      <path d="M380 616 l-4 22 M386 616 l-2 20 M392 616 l-3 22" stroke="#b81c2a" stroke-width="3" />
      <circle cx="402" cy="586" r="6" fill="#f2e6d0" />
    </g>
  </g>`;
}

function woodpileSpot() {
  // Holzstapel unterm Vordach: ein Scheit liegt verdächtig schief, dahinter glitzert es
  let logs = '';
  const rows = [[640, 6], [614, 5], [588, 4]];
  rows.forEach(([y, n], ri) => {
    for (let i = 0; i < n; i++) {
      const x = 520 + ri * 12 + i * 24;
      if (ri === 2 && i === 3) continue;
      logs += `<circle cx="${x}" cy="${y}" r="12" fill="#c8945a" stroke="#6a4020" stroke-width="2" /><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#8a5a30" stroke-width="1.2" /><circle cx="${x}" cy="${y}" r="1.5" fill="#6a4020" />`;
    }
  });
  return `
  <g class="spot" data-spot="holzstapel">
    <rect x="496" y="540" width="160" height="118" fill="transparent" />
    <path d="M498 560 L650 548 L654 556 L500 570Z" fill="#4a2a16" />
    <path d="M494 558 Q 570 540 656 546 L656 552 Q 570 552 494 564Z" fill="#f4f8ff" />
    <rect x="502" y="566" width="6" height="88" fill="#4a2a16" /><rect x="640" y="556" width="6" height="98" fill="#4a2a16" />
    ${logs}
    ${glitter(608, 586, 0.4, 1)}
    ${giftBox(604, 590, '#c8102e', '#fff', 0.62)}
    <g class="mover mover-d16log">
      <circle cx="604" cy="590" r="12" fill="#c8945a" stroke="#6a4020" stroke-width="2" /><circle cx="604" cy="590" r="5" fill="none" stroke="#8a5a30" stroke-width="1.2" />
      <path d="M594 584 q 10 -10 20 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
    </g>
    <path d="M510 628 q 60 -10 130 -6" stroke="#f4f8ff" stroke-width="3" fill="none" opacity=".7" />
  </g>
  <!-- Hackklotz mit Axt (Deko) -->
  <g>
    <ellipse cx="560" cy="700" rx="30" ry="9" fill="#7e8bb2" opacity=".5" />
    <path d="M534 672 v24 a26 8 0 0 0 52 0 v-24Z" fill="#8a5a34" stroke="#4a2a16" stroke-width="2" />
    <ellipse cx="560" cy="672" rx="26" ry="8" fill="#c8945a" stroke="#6a4020" stroke-width="2" />
    <path d="M548 668 l-8 -50" stroke="#7a4a24" stroke-width="5" stroke-linecap="round" />
    <path d="M532 612 l18 -6 l2 14 l-16 4Z" fill="#9aa4b4" stroke="#4a5060" stroke-width="1.5" />
  </g>`;
}

// ───────────── Mitte: Hochsitz, Reh, Futterkrippe ─────────────

function hochsitzSpot() {
  return `
  <g class="spot decoy" data-spot="hochsitz">
    <rect x="648" y="222" width="124" height="306" fill="transparent" />
    <path d="M662 528 L690 300 M758 528 L730 300" stroke="#5a3a20" stroke-width="7" stroke-linecap="round" />
    ${[500, 465, 430, 395, 360, 325].map(y => { const k = (528 - y) / 228 * 28; return `<line x1="${f(662 + k)}" y1="${y}" x2="${f(758 - k)}" y2="${y}" stroke="#6a4426" stroke-width="4" />`; }).join('')}
    <rect x="672" y="250" width="76" height="56" fill="#6a4426" stroke="#3a2210" stroke-width="2" />
    <rect x="684" y="262" width="52" height="22" fill="#1a1428" />
    <path d="M662 254 L710 226 L758 254Z" fill="#4a2a16" />
    <path d="M660 252 L710 222 L760 252 Q 740 258 724 250 Q 700 260 680 250 Q 668 258 660 252Z" fill="#f4f8ff" />
    <!-- Schneehase späht heraus -->
    <g class="d16-peek">
      <ellipse cx="712" cy="282" rx="12" ry="9" fill="#f4f6fb" />
      <ellipse cx="706" cy="266" rx="3.5" ry="11" fill="#f4f6fb" transform="rotate(-10 706 266)" />
      <ellipse cx="717" cy="266" rx="3.5" ry="11" fill="#f4f6fb" transform="rotate(12 717 266)" />
      <circle cx="708" cy="280" r="1.8" fill="#222" /><circle cx="716" cy="280" r="1.8" fill="#222" />
      <circle cx="712" cy="285" r="1.6" fill="#e89aa8" />
    </g>
    <path d="M672 306 h76" stroke="#f4f8ff" stroke-width="4" />
  </g>`;
}

function rehSpot() {
  return `
  <g class="spot decoy" data-spot="reh">
    <rect x="676" y="536" width="140" height="118" fill="transparent" />
    <ellipse cx="740" cy="652" rx="60" ry="8" fill="#7e8bb2" opacity=".45" />
    <path d="M708 612 l-6 40 M720 614 l2 38 M764 612 l-4 40 M776 610 l6 40" stroke="#6a4224" stroke-width="6" stroke-linecap="round" />
    <ellipse cx="742" cy="598" rx="44" ry="22" fill="#9a6238" />
    <ellipse cx="742" cy="606" rx="34" ry="10" fill="#c8946a" opacity=".6" />
    <ellipse cx="700" cy="590" rx="8" ry="9" fill="#f4f0ea" />
    <g class="d16-nibble">
      <path d="M776 590 C 790 580, 796 572, 800 566 L812 574 C 806 584, 796 596, 782 604Z" fill="#9a6238" />
      <ellipse cx="808" cy="580" rx="13" ry="9" fill="#9a6238" transform="rotate(30 808 580)" />
      <ellipse cx="796" cy="562" rx="4.5" ry="10" fill="#8a5430" transform="rotate(-30 796 562)" />
      <ellipse cx="806" cy="560" rx="4.5" ry="10" fill="#8a5430" transform="rotate(10 806 560)" />
      <circle cx="808" cy="576" r="2" fill="#1a1010" />
      <circle cx="816" cy="588" r="2.5" fill="#2a1a14" />
      <path d="M814 592 l10 -2 m-10 2 l9 4" stroke="#d8c060" stroke-width="2" />
    </g>
  </g>`;
}

function krippeSpot() {
  // Wildfütterung: im Heu blitzt ein goldenes Band
  let bars = '';
  for (let x = 846; x <= 956; x += 11) bars += `<line x1="${x}" y1="510" x2="${x + 6}" y2="580" stroke="#5a3a20" stroke-width="3" />`;
  let hay = '';
  for (let i = 0; i < 26; i++) {
    const x = r(846, 962), y = r(514, 572);
    hay += `<path d="M${f(x)} ${f(y)} l${f(r(-8, 8))} ${f(r(6, 14))}" stroke="${['#d8b860', '#c8a048', '#e8cc78'][i % 3]}" stroke-width="2" />`;
  }
  return `
  <g class="spot" data-spot="krippe">
    <rect x="816" y="440" width="172" height="200" fill="transparent" />
    <ellipse cx="902" cy="640" rx="90" ry="10" fill="#7e8bb2" opacity=".45" />
    <rect x="830" y="482" width="9" height="156" fill="#5a3a20" /><rect x="966" y="482" width="9" height="156" fill="#5a3a20" />
    <path d="M810 494 L902 446 L994 494 L986 500 L902 458 L818 500Z" fill="#4a2a16" />
    <path d="M806 492 L902 440 L998 492 Q 980 502 962 494 Q 940 504 920 494 Q 902 504 884 494 Q 860 504 840 494 Q 820 502 806 492Z" fill="#f4f8ff" />
    <rect x="840" y="506" width="126" height="76" fill="#d8b860" opacity=".85" />
    ${hay}
    ${glitter(920, 548, 0.7, 1.1)}
    <path d="M916 556 q 6 -8 12 0" stroke="#ffd34d" stroke-width="3" fill="none" />
    ${giftBox(918, 548, '#7b2d8b', '#ffd34d', 0.66)}
    <g class="mover mover-d16hay">
      <path d="M896 582 C 892 556, 906 528, 922 526 C 940 528, 950 556, 946 582Z" fill="#e0c06a" />
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${902 + i * 7} 580 l${i % 2 ? 4 : -4} -44" stroke="#c8a048" stroke-width="2" />`).join('')}
    </g>
    ${bars}
    <rect x="836" y="586" width="134" height="26" fill="#6a4426" stroke="#3a2210" stroke-width="2" />
    <path d="M836 586 q 66 -10 134 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
    <!-- Salzleckstein -->
    <rect x="954" y="616" width="20" height="16" rx="3" fill="#e8d8e0" stroke="#a898a8" />
  </g>`;
}

// ───────────── Rechts: Buche mit Eule, Weihnachtstanne, Hängematte ─────────────

function beech() {
  let bark = '';
  for (let i = 0; i < 10; i++) bark += `<path d="M${f(r(1060, 1110))} ${f(r(220, 700))} q ${f(r(-3, 3))} 14 0 28" stroke="#4a4038" stroke-width="1.5" fill="none" opacity=".6" />`;
  return `
  <g id="buche">
    <ellipse cx="1088" cy="722" rx="70" ry="12" fill="#7e8bb2" opacity=".5" />
    <path d="M1050 726 C 1060 640, 1066 400, 1076 160 Q 1088 60 1100 160 C 1112 400, 1116 640, 1128 726Z" fill="url(#d16bark)" />
    <path d="M1072 240 C 1030 220, 1000 200, 980 160 M1068 300 C 1020 290, 990 280, 960 250 M1102 230 C 1140 210, 1170 180, 1190 140 M1106 310 C 1150 310, 1190 304, 1222 300 M1090 190 C 1090 150, 1100 120, 1110 90" stroke="#6a6058" stroke-width="10" stroke-linecap="round" fill="none" />
    <path d="M1000 200 l-30 -30 M985 268 l-26 -4 M1160 180 l20 -30 M1180 304 l10 -26 M1102 120 l-16 -20" stroke="#6a6058" stroke-width="5" stroke-linecap="round" />
    <path d="M1024 210 q 20 -8 40 18 M970 248 q 20 -10 50 26 M1140 200 q 20 -16 40 -50 M1130 304 q 40 -10 90 -8" stroke="#f4f8ff" stroke-width="5" fill="none" stroke-linecap="round" />
    ${bark}
    <path d="M1040 726 q 16 -26 30 -10 M1110 726 q 14 -20 28 0" stroke="#5a5048" stroke-width="8" fill="none" stroke-linecap="round" />
    <path d="M1036 724 q 50 -14 100 0" stroke="#f4f8ff" stroke-width="6" fill="none" />
  </g>`;
}

function hoehleSpot() {
  // Baumhöhle in der Buche: ein Pergamentzipfel schaut heraus
  return `
  <g class="spot" data-spot="baumhoehle">
    <rect x="1052" y="408" width="72" height="92" fill="transparent" />
    <ellipse cx="1088" cy="452" rx="20" ry="28" fill="#4a3c32" />
    <ellipse cx="1088" cy="454" rx="15" ry="23" fill="#140e0a" />
    <path d="M1070 428 q 18 -10 36 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
    <path d="M1082 470 l14 -6 l4 10 l-14 5Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="1" />
    <circle cx="1094" cy="474" r="2.5" fill="#b3122a" />
    ${scroll(1088, 452, 0.85)}
  </g>`;
}

function euleSpot() {
  return `
  <g class="spot decoy" data-spot="eule">
    <rect x="1140" y="236" width="70" height="72" fill="transparent" />
    <g class="d16-owl">
      <ellipse cx="1175" cy="276" rx="20" ry="25" fill="#8a6a4a" />
      <ellipse cx="1175" cy="284" rx="13" ry="15" fill="#c8ac84" />
      <path d="M1158 256 l4 -12 l8 9Z M1192 256 l-4 -12 l-8 9Z" fill="#7a5a3a" />
      <circle cx="1167" cy="264" r="7.5" fill="#f4e0a0" /><circle cx="1183" cy="264" r="7.5" fill="#f4e0a0" />
      <g class="d16-blink"><circle cx="1167" cy="264" r="3.5" fill="#1a1410" /><circle cx="1183" cy="264" r="3.5" fill="#1a1410" /></g>
      <path d="M1172 270 l3 6 l3 -6Z" fill="#e0a040" />
      <path d="M1168 282 l2 3 l2 -3 M1176 288 l2 3 l2 -3 M1170 292 l2 3 l2 -3" stroke="#8a6a4a" stroke-width="1.2" fill="none" />
      <path d="M1168 300 l-3 4 m3 -4 l0 5 m0 -5 l3 4 M1182 300 l-3 4 m3 -4 l0 5 m0 -5 l3 4" stroke="#e0a040" stroke-width="1.6" />
    </g>
  </g>`;
}

function christmasFir() {
  // geschmückte Waldweihnachtstanne
  const x = 1300, y = 630, h = 480, w = 250;
  let deco = '';
  const pts = [[1300, 240], [1278, 300], [1322, 318], [1262, 372], [1300, 380], [1340, 392], [1240, 450], [1286, 462], [1330, 470], [1370, 476],
    [1220, 540], [1262, 556], [1306, 566], [1348, 560], [1390, 548], [1236, 606], [1366, 610]];
  pts.forEach(([px, py], i) => {
    if (i % 3 === 0) deco += `<path d="M${px} ${py - 9} l2.5 6.5 l6.5 2.5 l-6.5 2.5 l-2.5 6.5 l-2.5 -6.5 l-6.5 -2.5 l6.5 -2.5z" fill="#e8c86a" stroke="#b8902a" stroke-width=".8" />`;
    else if (i % 3 === 1) deco += `<circle cx="${px}" cy="${py}" r="6" fill="#c8202a" /><path d="M${px} ${py - 6} l1 -4" stroke="#4a2a16" stroke-width="1.5" />`;
    else deco += `<rect x="${px - 2}" y="${py - 10}" width="4" height="10" fill="#f4ead4" /><path class="flame" d="M${px} ${py - 20} C ${px + 4} ${py - 14}, ${px + 3} ${py - 10}, ${px} ${py - 10} C ${px - 3} ${py - 10}, ${px - 4} ${py - 14}, ${px} ${py - 20}Z" fill="#ffcf4a" filter="url(#d16glow)" />`;
  });
  return `
  <g id="weihnachtstanne">
    <ellipse cx="1300" cy="740" rx="110" ry="14" fill="#7e8bb2" opacity=".5" />
    <rect x="1290" y="610" width="22" height="132" fill="#4a3020" />
    ${fir(x, y, h, w, '#1d4a36', 0.85, '#0004')}
    ${deco}
    <path d="M1300 150 l6 14 l15 1 l-12 9 l4 15 l-13 -8 l-13 8 l4 -15 l-12 -9 l15 -1z" fill="#ffd34d" class="glow-pulse" filter="url(#d16glow)" />
  </g>
  <g id="tanne2">
    <ellipse cx="1530" cy="748" rx="90" ry="12" fill="#7e8bb2" opacity=".5" />
    <rect x="1520" y="630" width="22" height="118" fill="#4a3020" />
    ${fir(1530, 650, 520, 240, '#1a3a30', 0.85, '#0004')}
  </g>`;
}

function kameraSpot() {
  // Wildkamera am Tannenstamm, halb hinter einem verschneiten Zweig – nur das rote Lämpchen verrät sie
  return `
  <g class="spot" data-spot="wildkamera">
    <rect x="1246" y="636" width="72" height="84" fill="transparent" />
    <path d="M1272 674 h40" stroke="#3a3a2a" stroke-width="4" />
    <rect x="1264" y="660" width="30" height="40" rx="5" fill="#4a5a32" stroke="#2a3220" stroke-width="2" />
    <path d="M1266 668 q 8 4 14 -2 q 6 8 12 2 M1268 690 q 8 -4 12 4 q 6 -6 12 -2" stroke="#6a7a46" stroke-width="3" fill="none" />
    <circle cx="1279" cy="678" r="7" fill="#1a1e24" stroke="#8a9098" stroke-width="1.5" /><circle cx="1277" cy="676" r="2" fill="#a8c0e0" />
    <circle class="d16-led" cx="1288" cy="666" r="2.4" fill="#ff3030" filter="url(#d16glow)" />
    ${giftBox(1282, 668, '#2b6cb0', '#fff', 0.66)}
    <g class="mover mover-d16twig">
      <path d="M1318 650 C 1290 654, 1266 664, 1246 684 C 1262 682, 1272 686, 1282 696 C 1290 680, 1300 672, 1318 668Z" fill="#1d4a36" />
      <path d="M1318 652 C 1290 650, 1266 662, 1248 680 Q 1262 670 1280 668 Q 1300 660 1318 660Z" fill="#eef4ff" />
      ${[0, 1, 2, 3].map(i => `<path d="M${1310 - i * 18} ${656 + i * 6} l-6 12" stroke="#163a2a" stroke-width="3" />`).join('')}
    </g>
  </g>`;
}

function haengematteSpot() {
  // zwischen den beiden Tannen hängt ein zusammengerolltes Bündel an einem Seil
  return `
  <g class="spot" data-spot="haengematte">
    <rect x="1344" y="646" width="136" height="84" fill="transparent" />
    <path d="M1312 668 Q 1416 704 1520 668" stroke="#c8b48a" stroke-width="3" fill="none" />
    <path d="M1312 668 Q 1416 704 1520 668" stroke="#8a7650" stroke-width="1" fill="none" stroke-dasharray="3 3" />
    ${giftBox(1418, 682, '#e0a100', '#c8102e', 0.7)}
    <g class="mover mover-d16roll">
      <rect x="1372" y="684" width="92" height="22" rx="11" fill="url(#d16stripes)" stroke="#5a4a30" stroke-width="2" />
      <ellipse cx="1464" cy="695" rx="6" ry="11" fill="#d8c8a0" stroke="#5a4a30" stroke-width="1.5" />
      <path d="M1390 684 v22 M1446 684 v22" stroke="#8a7650" stroke-width="3" />
      <path d="M1374 686 q 46 -10 88 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
    </g>
    <path d="M1452 706 l6 10 l4 -8" fill="#e0a100" />
  </g>`;
}

// ───────────── Vordergrund ─────────────

function campfire() {
  const x = 770, y = 806;
  let stones = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    stones += `<ellipse cx="${f(x + Math.cos(a) * 58)}" cy="${f(y + Math.sin(a) * 18)}" rx="12" ry="8" fill="${i % 2 ? '#7a7a86' : '#8c8c98'}" stroke="#4a4a54" stroke-width="1.5" />`;
  }
  return `
  <g pointer-events="none">
    <ellipse class="d16-fireglow" cx="${x}" cy="${y - 40}" rx="230" ry="150" fill="url(#d16fire)" />
  </g>
  <g id="lagerfeuer">
    ${stones}
    <path d="M${x - 44} ${y + 6} L${x + 40} ${y - 12} M${x - 40} ${y - 12} L${x + 44} ${y + 6}" stroke="#5a3418" stroke-width="12" stroke-linecap="round" />
    <path class="flame" d="M${x} ${y - 90} C ${x + 30} ${y - 50}, ${x + 34} ${y - 10}, ${x} ${y - 6} C ${x - 34} ${y - 10}, ${x - 30} ${y - 50}, ${x} ${y - 90}Z" fill="#ff7a2a" filter="url(#d16glow)" />
    <path class="flame f2" d="M${x - 14} ${y - 60} C ${x + 6} ${y - 34}, ${x + 8} ${y - 10}, ${x - 12} ${y - 8} C ${x - 30} ${y - 12}, ${x - 28} ${y - 36}, ${x - 14} ${y - 60}Z" fill="#ffb84a" />
    <path class="flame f3" d="M${x + 14} ${y - 54} C ${x + 30} ${y - 30}, ${x + 28} ${y - 10}, ${x + 12} ${y - 8} C ${x - 4} ${y - 12}, ${x - 2} ${y - 30}, ${x + 14} ${y - 54}Z" fill="#ffd36a" />
    <path class="flame f4" d="M${x} ${y - 40} C ${x + 12} ${y - 24}, ${x + 10} ${y - 10}, ${x} ${y - 8} C ${x - 10} ${y - 10}, ${x - 12} ${y - 24}, ${x} ${y - 40}Z" fill="#fff4c4" />
    <circle class="ember" cx="${x - 10}" cy="${y - 70}" r="2.2" fill="#ffb84a" />
    <circle class="ember e2" cx="${x + 12}" cy="${y - 76}" r="1.8" fill="#ffd36a" />
    <circle class="ember e3" cx="${x + 2}" cy="${y - 66}" r="2" fill="#ff8a3a" />
    <!-- Stockbrot-Stecken -->
    <path d="M${x - 130} ${y + 40} L${x - 30} ${y - 40}" stroke="#7a5030" stroke-width="5" stroke-linecap="round" />
    <path d="M${x - 66} ${y - 6} q 8 -12 18 -16 q -2 10 -18 16Z M${x - 56} ${y - 14} q 8 -12 18 -16 q -2 10 -18 16Z" fill="#e8c890" stroke="#b8904a" />
    <path d="M${x + 140} ${y + 30} L${x + 40} ${y - 44}" stroke="#7a5030" stroke-width="5" stroke-linecap="round" />
    <path d="M${x + 60} ${y - 28} q -8 -10 -18 -12 q 4 10 18 12Z" fill="#e8c890" stroke="#b8904a" />
  </g>`;
}

function korbSpot() {
  // Picknickkorb auf dem Baumstamm am Feuer, Deckel mit kariertem Tuch
  return `
  <g>
    <rect x="860" y="808" width="260" height="34" rx="17" fill="#6a4426" stroke="#3a2210" stroke-width="2" />
    <ellipse cx="1120" cy="825" rx="10" ry="17" fill="#c8945a" stroke="#6a4020" stroke-width="2" />
    <path d="M864 810 q 120 -12 250 0" stroke="#f4f8ff" stroke-width="5" fill="none" />
  </g>
  <g class="spot" data-spot="korb">
    <rect x="876" y="736" width="112" height="80" fill="transparent" />
    <path d="M892 772 h76 l-8 38 h-60Z" fill="#c89a5a" stroke="#7a5428" stroke-width="2" />
    <path d="M894 782 h72 M896 792 h68 M898 802 h64" stroke="#9a7038" stroke-width="2" />
    <path d="M902 772 C 904 742, 956 742, 958 772" stroke="#7a5428" stroke-width="4" fill="none" />
    <path d="M924 770 l-6 -8 l10 2Z" fill="#ffd34d" />
    ${giftBox(930, 770, '#c8102e', '#ffd34d', 0.66)}
    <g class="mover mover-d16lid">
      <path d="M888 774 C 900 758, 960 758, 972 774 L968 780 L892 780Z" fill="url(#d16check)" stroke="#7a0e18" stroke-width="1.5" />
      <path d="M892 780 l-6 14 l10 -6 M968 780 l6 14 l-10 -6" fill="#c0222e" />
    </g>
  </g>`;
}

function eichhornSpot() {
  // Baumstumpf vorne links mit Eichhörnchen
  return `
  <g class="spot decoy" data-spot="eichhoernchen">
    <rect x="352" y="716" width="124" height="104" fill="transparent" />
    <ellipse cx="412" cy="812" rx="60" ry="10" fill="#7e8bb2" opacity=".5" />
    <path d="M370 760 v46 a42 10 0 0 0 84 0 v-46Z" fill="#7a5030" stroke="#3a2210" stroke-width="2" />
    <path d="M384 770 v34 M404 772 v36 M432 770 v34" stroke="#4a2a16" stroke-width="2" opacity=".6" />
    <ellipse cx="412" cy="760" rx="42" ry="10" fill="#c8945a" stroke="#6a4020" stroke-width="2" />
    <ellipse cx="412" cy="760" rx="26" ry="5" fill="none" stroke="#8a5a30" />
    <path d="M372 758 q 20 -10 40 -6 q 20 -6 38 4" stroke="#f4f8ff" stroke-width="5" fill="none" />
    <g class="d16-tail"><path d="M436 752 C 466 748, 470 716, 452 706 C 444 702, 440 712, 448 716 C 456 724, 448 738, 432 742Z" fill="#c0561e" /></g>
    <ellipse cx="426" cy="744" rx="12" ry="14" fill="#c8602a" />
    <circle cx="418" cy="728" r="9" fill="#c8602a" />
    <path d="M414 720 l-2 -8 l6 5Z" fill="#c0561e" />
    <circle cx="414" cy="727" r="1.8" fill="#1a1010" />
    <ellipse cx="410" cy="742" rx="5" ry="6" fill="#8a5a24" />
    <ellipse cx="426" cy="748" rx="6" ry="8" fill="#f0d8b8" opacity=".7" />
  </g>`;
}

function foreground() {
  // verschneiter Zweig oben links, Zaunpfähle und Schneemann im Försterhut
  let posts = '';
  for (let i = 0; i < 4; i++) {
    const x = 1160 + i * 50, y = 860 - i * 4;
    posts += `<rect x="${x}" y="${y - 50}" width="10" height="60" fill="#6a4426" /><path d="M${x - 2} ${y - 50} q 7 -8 14 0Z" fill="#f4f8ff" />`;
  }
  return `
  ${posts}
  <path d="M1160 832 Q 1235 822 1310 818" stroke="#6a4426" stroke-width="4" fill="none" />
  <g id="schneemann">
    <ellipse cx="200" cy="860" rx="54" ry="10" fill="#7e8bb2" opacity=".5" />
    <circle cx="200" cy="826" r="38" fill="#f4f8ff" stroke="#c8d4ec" stroke-width="2" />
    <circle cx="200" cy="772" r="26" fill="#f4f8ff" stroke="#c8d4ec" stroke-width="2" />
    <circle cx="193" cy="768" r="2.5" fill="#222" /><circle cx="208" cy="768" r="2.5" fill="#222" />
    <path d="M200 774 l16 4 l-16 2Z" fill="#e8742a" />
    <path d="M178 748 h44 l-6 -14 h-32Z" fill="#3a5a32" /><path d="M174 748 h52" stroke="#2a4222" stroke-width="4" />
    <path d="M216 738 l8 -10 l2 12" fill="#c8202a" />
    <path d="M182 790 q 18 8 36 0 l2 8 q -20 8 -40 0Z" fill="#c8202a" />
    <path d="M170 810 l-34 -20 M230 810 l30 -24" stroke="#5a3418" stroke-width="3" />
  </g>
  <g pointer-events="none">
    <path d="M-10 30 C 70 46, 150 70, 230 110" stroke="#3a2a1a" stroke-width="6" fill="none" stroke-linecap="round" />
    ${Array.from({ length: 22 }, (_, i) => { const t = i / 21, x = -10 + 240 * t, y = 30 + 80 * t * t + 16 * t; return `<path d="M${f(x)} ${f(y)} l${f(-6 - (1 - t) * 8)} ${f(14 + (1 - t) * 10)} M${f(x)} ${f(y)} l${f(8 + (1 - t) * 6)} ${f(12 + (1 - t) * 10)} M${f(x)} ${f(y)} l${f(-4)} ${f(-12 - (1 - t) * 6)}" stroke="${i % 2 ? '#1d4a36' : '#163a2a'}" stroke-width="4" stroke-linecap="round" />`; }).join('')}
    <path d="M-10 24 C 70 38, 150 60, 232 102 Q 200 96 170 84 Q 120 70 90 64 Q 40 52 -10 40Z" fill="#eef4ff" opacity=".9" />
    <path d="M150 74 v26" stroke="#c8a048" stroke-width="1.5" /><circle cx="150" cy="108" r="9" fill="#c8202a" /><circle cx="147" cy="105" r="2.5" fill="#fff" opacity=".6" />
    <path d="M70 52 v20" stroke="#c8a048" stroke-width="1.5" /><path d="M70 72 l3 7 l7 1 l-5 5 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -5 l7 -1z" fill="#e8c86a" />
  </g>`;
}

function snowfall() {
  let s = '';
  for (let i = 0; i < 100; i++) s += `<circle class="d16-snow" style="--d:${f(r(0, 14))}s;--t:${f(r(9, 17))}s;--x:${f(r(-50, 50))}px" cx="${f(r(0, 1600))}" cy="${f(r(-40, 0))}" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.5, 0.95))}" />`;
  return `<g pointer-events="none">${s}</g>`;
}

function buildSvg() {
  seed = 1616;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Waldweihnacht am Forsthaus bei Isny">
  ${defs()}
  ${sky()}
  ${mountains()}
  ${forestRows()}
  ${ground()}
  ${hochsitzSpot()}
  ${house()}
  ${beech()}
  ${christmasFir()}
  ${rehSpot()}
  ${krippeSpot()}
  ${hoehleSpot()}
  ${euleSpot()}
  ${benchSpot()}
  ${woodpileSpot()}
  ${kameraSpot()}
  ${haengematteSpot()}
  ${campfire()}
  ${foreground()}
  ${korbSpot()}
  ${eichhornSpot()}
  ${snowfall()}
  <rect width="1600" height="900" fill="url(#d16vignette)" pointer-events="none" />
</svg>`;
}

export const DAY16 = {
  day: 16,
  title: 'Waldweihnacht am Forsthaus bei Isny',
  intro: 'Blaue Stunde im verschneiten Bergwald unterm Schwarzen Grat: Im Forsthaus brennt Licht, aus dem Kamin ' +
    'kringelt Rauch, an der Wildfütterung knabbert ein Reh sein Abendheu, und eine Tanne trägt heute Strohsterne, ' +
    'Äpfel und echte Kerzen. Vorne knistert das Lagerfeuer, das Stockbrot wird langsam goldbraun. Zwischen Holzstapel, ' +
    'Buche und Tannen warten sechs Geschenke und ein geheimer Brief. Leise auftreten – und los!',
  buildSvg,
  spots: [
    { id: 'bank', kind: 'gift', giftId: 'waldtee' },
    { id: 'holzstapel', kind: 'gift', giftId: 'schnitzmesser' },
    { id: 'krippe', kind: 'gift', giftId: 'saatbomben' },
    { id: 'wildkamera', kind: 'gift', giftId: 'wildkamera' },
    { id: 'haengematte', kind: 'gift', giftId: 'haengematte' },
    { id: 'korb', kind: 'gift', giftId: 'stockbrot' },
    { id: 'baumhoehle', kind: 'message' },
    { id: 'reh', kind: 'decoy', text: 'Das Reh hebt kurz den Kopf, kaut gemütlich weiter und schaut dich an, als wolltest du ihm das Abendheu streitig machen. Keine Sorge, du gehst ja schon. 🦌' },
    { id: 'eule', kind: 'decoy', text: '„Huhu!“ Die Eule dreht den Kopf einmal fast ganz herum und blinzelt. Mehr Auskunft gibt es heute Abend nicht – Nachtschicht ist Nachtschicht. 🦉' },
    { id: 'hochsitz', kind: 'decoy', text: 'Oben auf dem Hochsitz hat sich ein Schneehase eingerichtet. Er hält Ausschau – nach Möhren, nicht nach Geschenken. 🐇' },
    { id: 'eichhoernchen', kind: 'decoy', text: 'Das Eichhörnchen hat im Herbst 47 Nüsse vergraben und weiß noch genau, wo drei davon liegen. Für Geschenke ist da leider kein Platz mehr im Gedächtnis. 🐿️' },
  ],
};
