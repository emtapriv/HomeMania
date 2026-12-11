// Tag 12 · Raureif-Morgen auf der Alpe am Hohen Ifen
// Eine kleine Sennhütte unterm Hohen Ifen, kurz nach Sonnenaufgang: Der Raureif glüht rosa und golden,
// draußen dampft der Raclette-Ofen, drinnen knistert der Kachelofen.

let seed = 1212;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d12sparkle)" />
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
      <circle r="38" fill="url(#d12sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

// kleines Glitzern als Hinweis auf ein Versteck
const glitter = (x, y, d = 0, s = 1) =>
  `<path class="twinkle" style="--d:${d}s" d="M${x} ${y - 7 * s} l${2 * s} ${5 * s} l${5 * s} ${2 * s} l${-5 * s} ${2 * s} l${-2 * s} ${5 * s} l${-2 * s} ${-5 * s} l${-5 * s} ${-2 * s} l${5 * s} ${-2 * s}z" fill="#fff8d8" />`;

function defs() {
  return `
  <defs>
    <linearGradient id="d12sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d2a5c" />
      <stop offset=".28" stop-color="#4b4f8f" />
      <stop offset=".5" stop-color="#c27aa4" />
      <stop offset=".66" stop-color="#f4a98a" />
      <stop offset=".8" stop-color="#ffd59a" />
      <stop offset="1" stop-color="#fff0c9" />
    </linearGradient>
    <radialGradient id="d12sun" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fffbe6" />
      <stop offset=".25" stop-color="#ffe7a3" stop-opacity=".95" />
      <stop offset=".6" stop-color="#ffb27a" stop-opacity=".35" />
      <stop offset="1" stop-color="#ff9a7a" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="d12ifen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7d6a9e" />
      <stop offset=".55" stop-color="#b58fb2" />
      <stop offset="1" stop-color="#e6b2a8" />
    </linearGradient>
    <linearGradient id="d12cliff" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6c3a4" />
      <stop offset="1" stop-color="#9a7aa3" />
    </linearGradient>
    <linearGradient id="d12plateau" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe2cf" />
      <stop offset="1" stop-color="#c9a9c6" />
    </linearGradient>
    <linearGradient id="d12slope" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7dcd6" />
      <stop offset="1" stop-color="#c6c9e4" />
    </linearGradient>
    <linearGradient id="d12snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff3ea" />
      <stop offset=".45" stop-color="#eef0fb" />
      <stop offset="1" stop-color="#c9d1ee" />
    </linearGradient>
    <linearGradient id="d12wood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5a3418" />
      <stop offset=".6" stop-color="#6e4220" />
      <stop offset="1" stop-color="#4a2a12" />
    </linearGradient>
    <radialGradient id="d12inside" cx=".35" cy=".6" r=".8">
      <stop offset="0" stop-color="#ffcf7a" />
      <stop offset=".55" stop-color="#d9813a" />
      <stop offset="1" stop-color="#6b3216" />
    </radialGradient>
    <radialGradient id="d12warm" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffcf6a" stop-opacity=".7" />
      <stop offset="1" stop-color="#ffcf6a" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="d12fog" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0" />
      <stop offset=".5" stop-color="#ffe9e4" stop-opacity=".75" />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="d12sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d12vignette" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#1a0f2e" stop-opacity=".5" /></radialGradient>
    <filter id="d12glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="d12soft"><feGaussianBlur stdDeviation="6" /></filter>
    <clipPath id="d12winClip"><rect x="1190" y="392" width="268" height="180" rx="4" /></clipPath>
    <clipPath id="d12doorClip"><rect x="1012" y="452" width="96" height="206" /></clipPath>
  </defs>`;
}

function sky() {
  let stars = '';
  for (let i = 0; i < 40; i++) {
    const y = r(10, 200);
    stars += `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(r(10, 1590))}" cy="${f(y)}" r="${f(r(0.7, 1.8))}" fill="#fff" opacity="${f(0.9 - y / 260)}" />`;
  }
  // Sonnenstrahlen (Gruppe dreht sich langsam um die Sonne)
  let rays = '';
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2, a2 = a + 0.07;
    const R = i % 2 ? 520 : 380;
    rays += `<path d="M640 330 L${f(640 + Math.cos(a) * R)} ${f(330 + Math.sin(a) * R)} L${f(640 + Math.cos(a2) * R)} ${f(330 + Math.sin(a2) * R)}Z" fill="#fff3c4" opacity=".16" />`;
  }
  const cloud = (x, y, s, cls, op) => `
    <g class="${cls}"><g opacity="${op}">
      <ellipse cx="${x}" cy="${y}" rx="${90 * s}" ry="${14 * s}" fill="#ffc6b8" />
      <ellipse cx="${x + 30 * s}" cy="${y - 8 * s}" rx="${50 * s}" ry="${12 * s}" fill="#ffd9c6" />
      <ellipse cx="${x - 40 * s}" cy="${y + 4 * s}" rx="${40 * s}" ry="${8 * s}" fill="#f2a6a6" />
    </g></g>`;
  return `
  <rect width="1600" height="900" fill="url(#d12sky)" />
  ${stars}
  <circle cx="1380" cy="90" r="16" fill="#f4f1ff" opacity=".45" />
  <circle cx="1386" cy="86" r="16" fill="#4b4f8f" opacity=".35" />
  <g class="d12-rays">${rays}</g>
  <circle class="glow-pulse" cx="640" cy="330" r="190" fill="url(#d12sun)" />
  <circle cx="640" cy="330" r="46" fill="#fff6d2" />
  ${cloud(260, 170, 1.2, 'd12-drift', 0.7)}
  ${cloud(1060, 120, 1, 'd12-drift d12-drift2', 0.6)}
  ${cloud(860, 230, 0.7, 'd12-drift', 0.5)}`;
}

function mountains() {
  // Gottesacker: breites, zerfurchtes Karstplateau, hinter dem die Sonne aufgeht
  let karst = '';
  for (let i = 0; i < 26; i++) {
    const x = r(430, 1180), y = r(352, 392);
    karst += `<path d="M${f(x)} ${f(y)} q ${f(r(6, 14))} ${f(r(3, 8))} ${f(r(18, 34))} ${f(r(-2, 3))}" stroke="#a785a6" stroke-width="2" fill="none" opacity=".55" />`;
  }
  // Hoher Ifen: der markante Tafelberg mit steiler Felswand und schräger Gipfelplatte
  let strata = '';
  for (let i = 0; i < 7; i++) {
    const y = 214 + i * 22;
    strata += `<path d="M${120 + i * 8} ${y} L ${520 - i * 4} ${y - 30 + i * 3}" stroke="#7f5d8c" stroke-width="2.5" opacity=".35" />`;
  }
  let gullies = '';
  for (let i = 0; i < 12; i++) {
    const x = r(140, 500);
    gullies += `<path d="M${f(x)} ${f(r(200, 230))} l ${f(r(-8, 8))} ${f(r(60, 120))}" stroke="#fff3ee" stroke-width="${f(r(1.5, 3))}" opacity=".3" />`;
  }
  return `
  <!-- ferne Kette -->
  <path d="M0 330 L60 300 L120 318 L180 290 L240 312 L1100 330 L1180 286 L1260 300 L1330 260 L1400 292 L1480 270 L1600 300 L1600 420 L0 420Z" fill="#b494b8" opacity=".55" />
  <path d="M1180 286 L1210 300 L1240 296 L1260 300 L1300 276 L1330 260 L1350 276 L1330 282 L1300 290 L1270 306 L1220 308Z" fill="#ffe3da" opacity=".7" />
  <!-- Gottesacker-Plateau -->
  <path d="M380 420 L420 368 C 520 350, 700 352, 820 356 C 940 358, 1080 352, 1180 360 L1260 420Z" fill="url(#d12plateau)" />
  <path d="M420 368 C 520 350, 700 352, 820 356 C 940 358, 1080 352, 1180 360" stroke="#fff6e6" stroke-width="5" fill="none" opacity=".9" />
  ${karst}
  <!-- Hoher Ifen -->
  <path d="M60 420 L110 226 C 200 212, 380 192, 540 176 L560 190 L600 420Z" fill="url(#d12ifen)" />
  <path d="M110 226 C 200 212, 380 192, 540 176 L560 190 L540 236 C 400 240, 230 252, 118 262Z" fill="url(#d12cliff)" />
  <path d="M106 226 C 200 210, 380 190, 542 172 L 560 190 C 380 206, 220 220, 110 236Z" fill="#fff8f0" />
  ${strata}
  ${gullies}
  <path d="M540 236 L600 420 L520 420 L500 320Z" fill="#6b5a8e" opacity=".35" />
  <!-- Alpenglühen auf der Westflanke -->
  <path class="glow-pulse" d="M118 262 C 230 252, 400 240, 540 236 L560 250 C 400 258, 240 268, 124 280Z" fill="#ff9e8a" opacity=".35" />
  <!-- Nebelband im Tal -->
  <g class="d12-drift d12-drift3"><rect x="-120" y="392" width="1840" height="64" fill="url(#d12fog)" /></g>`;
}

function slopes() {
  let trees = '';
  const tree = (x, y, h, op = 1) => {
    const w = h * 0.38;
    return `<g opacity="${op}">
      <rect x="${f(x - 2)}" y="${f(y - 4)}" width="4" height="8" fill="#3a2a2a" />
      <path d="M${f(x)} ${f(y - h)} L${f(x - w)} ${f(y)} L${f(x + w)} ${f(y)}Z" fill="#2b4a4c" />
      <path d="M${f(x)} ${f(y - h)} L${f(x - w * 0.6)} ${f(y - h * 0.45)} L${f(x - w * 0.2)} ${f(y - h * 0.5)} L${f(x + w * 0.1)} ${f(y - h * 0.42)} L${f(x + w * 0.55)} ${f(y - h * 0.48)}Z" fill="#fff1ec" opacity=".85" />
      <path d="M${f(x - w * 0.8)} ${f(y - h * 0.12)} L${f(x - w * 0.3)} ${f(y - h * 0.24)} L${f(x)} ${f(y - h * 0.18)} L${f(x + w * 0.5)} ${f(y - h * 0.26)} L${f(x + w * 0.85)} ${f(y - h * 0.1)}" stroke="#ffe8e0" stroke-width="3" fill="none" opacity=".8" />
    </g>`;
  };
  for (let i = 0; i < 22; i++) trees += tree(r(20, 1580), r(470, 505), r(24, 46), 0.75);
  for (let i = 0; i < 8; i++) trees += tree(r(20, 860), r(530, 570), r(46, 80));
  return `
  <path d="M0 470 C 200 430, 420 450, 640 440 C 900 428, 1200 452, 1600 436 L1600 900 L0 900Z" fill="url(#d12slope)" />
  ${trees}
  <path d="M0 560 C 180 530, 420 548, 640 540 C 860 532, 1100 560, 1600 540 L1600 900 L0 900Z" fill="url(#d12snow)" />
  <!-- sonnige Schneefläche mit langem, warmem Licht -->
  <path d="M0 590 C 300 570, 600 600, 900 586 L 900 620 C 600 640, 300 610, 0 640Z" fill="#ffd9c0" opacity=".35" />`;
}

function fence() {
  // Zaunpfähle mit Raureif, rosa und golden angeleuchtet
  let s = '';
  const posts = [120, 200, 280, 360, 440, 520, 600, 680, 760];
  s += `<path d="M110 612 L770 596" stroke="#5a3a22" stroke-width="5" />`;
  s += `<path d="M110 640 L770 626" stroke="#5a3a22" stroke-width="5" />`;
  s += `<path d="M110 609 L770 593" stroke="#ffd7e4" stroke-width="2" opacity=".9" />`;
  posts.forEach((x, i) => {
    const y = 604 - i * 2;
    s += `<rect x="${x - 6}" y="${y - 22}" width="12" height="60" fill="#5d3c22" />`;
    // Raureif-Fransen
    let fr = '';
    for (let k = 0; k < 7; k++) {
      const yy = y - 20 + k * 8;
      fr += `<path d="M${x - 6} ${yy} l -7 -3 M${x - 6} ${yy + 3} l -6 2" stroke="${k % 2 ? '#ffd6a0' : '#ffc4d8'}" stroke-width="1.6" />`;
    }
    s += fr;
    s += `<path d="M${x - 8} ${y - 22} q 8 -12 16 0Z" fill="#fff6f2" />`;
    if (i % 2 === 0) s += glitter(x - 10, y - 10, (i * 0.3) % 2, 0.8);
  });
  return `<g>${s}</g>`;
}

function clothesline() {
  // Wäscheleine mit steif gefrorenen Socken (eine davon ist ein Spot)
  const sock = (x, y, c, rot, d) => `
    <g class="d12-stiff" style="--d:${d}s">
      <g transform="rotate(${rot} ${x} ${y})">
        <rect x="${x - 3}" y="${y - 4}" width="6" height="8" fill="#c9a26a" />
        <path d="M${x - 11} ${y + 2} L${x + 11} ${y + 2} L${x + 11} ${y + 54} C ${x + 11} ${y + 62}, ${x + 30} ${y + 60}, ${x + 32} ${y + 70} C ${x + 33} ${y + 80}, ${x - 6} ${y + 82}, ${x - 11} ${y + 70}Z" fill="${c}" />
        <path d="M${x - 11} ${y + 12} L${x + 11} ${y + 12} M${x - 11} ${y + 20} L${x + 11} ${y + 20}" stroke="#fff" stroke-width="3" opacity=".7" />
        <path d="M${x - 11} ${y + 70} q 4 6 2 10 M${x + 2} ${y + 79} q 1 6 -1 9 M${x + 20} ${y + 76} q 2 5 0 8" stroke="#e8f6ff" stroke-width="2" fill="none" />
        <path d="M${x - 11} ${y + 2} L${x - 11} ${y + 70}" stroke="#ffffff" stroke-width="2" opacity=".5" />
      </g>
    </g>`;
  return `
  <rect x="150" y="430" width="10" height="190" fill="#5d3c22" />
  <rect x="610" y="420" width="10" height="190" fill="#5d3c22" />
  <path d="M146 430 q 9 -10 18 0Z M606 420 q 9 -10 18 0Z" fill="#fff6f2" />
  <path d="M155 444 Q 385 492 615 434" stroke="#e9e1d6" stroke-width="2.5" fill="none" />
  ${sock(220, 460, '#3c6aa8', -4, 0)}
  ${sock(290, 472, '#c23b3b', 3, 0.4)}
  ${sock(470, 470, '#3b8a5a', 5, 0.8)}
  ${sock(540, 456, '#7d4aa8', -3, 1.1)}
  <!-- kleines Handtuch, ebenfalls gefroren -->
  <g class="d12-stiff" style="--d:.6s"><path d="M342 476 L374 478 L372 530 L340 528Z" fill="#f2d35b" /><path d="M342 490 L374 492" stroke="#c23b3b" stroke-width="4" /></g>`;
}

function sockSpot() {
  // die dicke Wintersocke mit dem Zipfel Geschenkband
  const x = 410, y = 476;
  return `
  <g class="spot" data-spot="socke">
    <rect x="${x - 34}" y="${y - 8}" width="78" height="110" fill="transparent" />
    <g class="mover mover-d12sock">
      <rect x="${x - 3}" y="${y - 4}" width="6" height="8" fill="#c9a26a" />
      <path d="M${x - 14} ${y + 2} L${x + 14} ${y + 2} L${x + 14} ${y + 60} C ${x + 14} ${y + 70}, ${x + 36} ${y + 66}, ${x + 38} ${y + 80} C ${x + 39} ${y + 94}, ${x - 8} ${y + 96}, ${x - 14} ${y + 80}Z" fill="#e7d9c0" />
      <path d="M${x - 14} ${y + 14} L${x + 14} ${y + 14} M${x - 14} ${y + 24} L${x + 14} ${y + 24}" stroke="#c23b3b" stroke-width="4" />
      <path d="M${x - 6} ${y + 40} l 6 -8 l 6 8 l -6 8z" fill="#fff" stroke="#9aa" stroke-width="1" />
      <path d="M${x - 14} ${y + 80} q 4 7 1 12 M${x + 4} ${y + 92} q 2 6 -1 10" stroke="#e8f6ff" stroke-width="2.5" fill="none" />
      <path d="M${x + 6} ${y + 2} q 10 -10 16 -2" stroke="#d4202a" stroke-width="4" fill="none" />
    </g>
    ${glitter(x + 26, y - 2, 0.3, 0.9)}
    ${giftBox(x + 6, y + 50, '#3b8a5a', '#ffd34d', 0.95)}
  </g>`;
}

function raclette() {
  // Raclette-Ofen auf einem Holzbock, Pfännchen, Käse, Dampf – davor die freche Dohle
  const x = 760, y = 640;
  let pans = '';
  [-40, -14, 12, 38].forEach((dx, i) => {
    if (i === 2) return; // dieses Pfännchen ist das bewegliche im Spot
    pans += `<rect x="${x + dx - 10}" y="${y - 34}" width="22" height="6" rx="2" fill="#2d2d2d" /><path d="M${x + dx - 8} ${y - 34} q 11 -6 18 0" fill="#ffcc4d" /><rect x="${x + dx + 10}" y="${y - 32}" width="18" height="3" fill="#6b4a2a" />`;
  });
  return `
  <g class="spot" data-spot="ofen">
    <rect x="${x - 80}" y="${y - 120}" width="170" height="140" fill="transparent" />
    <!-- Holzbock -->
    <path d="M${x - 70} ${y + 4} L${x - 56} ${y + 70} M${x + 70} ${y + 4} L${x + 56} ${y + 70} M${x - 60} ${y + 4} L${x - 72} ${y + 70} M${x + 60} ${y + 4} L${x + 72} ${y + 70}" stroke="#4a2c14" stroke-width="7" />
    <rect x="${x - 80}" y="${y - 6}" width="160" height="14" rx="3" fill="#7a4a24" />
    <path d="M${x - 80} ${y - 6} h160" stroke="#fff4ee" stroke-width="3" />
    <!-- Ofen -->
    <rect x="${x - 62}" y="${y - 70}" width="124" height="20" rx="4" fill="#b12a26" />
    <rect x="${x - 56}" y="${y - 66}" width="112" height="10" fill="#ff8a3a" filter="url(#d12glow)" class="glow-pulse" />
    <rect x="${x - 60}" y="${y - 30}" width="120" height="24" rx="4" fill="#3a3a3a" />
    <path d="M${x - 50} ${y - 74} l 0 -8 M${x + 50} ${y - 74} l 0 -8" stroke="#555" stroke-width="4" />
    ${pans}
    <g class="mover mover-d12pan">
      <rect x="${x + 2}" y="${y - 34}" width="22" height="6" rx="2" fill="#2d2d2d" />
      <path d="M${x + 4} ${y - 34} q 11 -8 18 0" fill="#ffcc4d" />
      <rect x="${x + 22}" y="${y - 32}" width="22" height="3" fill="#6b4a2a" />
    </g>
    <!-- Kartoffeln und Käselaib -->
    <ellipse cx="${x - 64}" cy="${y - 12}" rx="9" ry="7" fill="#c8a25a" /><ellipse cx="${x - 50}" cy="${y - 10}" rx="8" ry="6" fill="#d6b06a" />
    <path d="M${x + 44} ${y - 6} a 26 14 0 0 1 36 -14 l 0 14Z" fill="#f4c64a" stroke="#c99a2a" stroke-width="2" />
    <circle class="steam" cx="${x - 30}" cy="${y - 92}" r="9" fill="#fff" opacity=".5" />
    <circle class="steam s2" cx="${x + 10}" cy="${y - 98}" r="11" fill="#fff" opacity=".5" />
    <circle class="steam" style="animation-delay:.6s" cx="${x + 36}" cy="${y - 90}" r="8" fill="#fff" opacity=".5" />
    ${glitter(x + 14, y - 46, 0.7, 0.8)}
    ${giftBox(x + 12, y - 56, '#d4202a', '#ffe680', 0.9)}
  </g>`;
}

function hut() {
  // Sennhütte: Holzwände, verschneites Dach, Kamin mit Rauch
  let logs = '';
  for (let y = 336; y < 664; y += 18) {
    logs += `<path d="M960 ${y} H1560" stroke="#3a200d" stroke-width="2" opacity=".55" />`;
    logs += `<path d="M960 ${y + 5} H1560" stroke="#8a5a30" stroke-width="1" opacity=".3" />`;
  }
  let shingles = '';
  for (let i = 0; i < 6; i++) {
    shingles += `<path d="M${930 + i * 2} ${330 - i * 20} L1260 ${150 - i * 3}" stroke="#3b2414" stroke-width="1" opacity=".0" />`;
  }
  let icicles = '';
  for (let x = 950; x < 1580; x += r(16, 26)) {
    icicles += `<path d="M${f(x)} 338 l 3 ${f(r(10, 30))} l 3 ${f(-r(10, 30))}Z" fill="#eaf6ff" opacity=".9" />`;
  }
  return `
  <!-- Schatten der Hütte -->
  <ellipse cx="1260" cy="680" rx="360" ry="34" fill="#8d8fc0" opacity=".45" />
  <!-- Kamin -->
  <rect x="1380" y="170" width="44" height="100" fill="#8a7a72" />
  <path d="M1380 190 h44 M1380 212 h44 M1380 234 h44 M1402 170 v20 M1392 190 v22 M1412 212 v22" stroke="#5d504a" stroke-width="2" />
  <rect x="1372" y="162" width="60" height="14" rx="3" fill="#fff6f2" />
  <circle class="smoke" cx="1402" cy="150" r="12" fill="#e9dfe6" opacity=".7" />
  <circle class="smoke" style="animation-delay:1.3s" cx="1398" cy="140" r="10" fill="#e9dfe6" opacity=".6" />
  <circle class="smoke" style="animation-delay:2.6s" cx="1406" cy="146" r="9" fill="#e9dfe6" opacity=".6" />
  <!-- Wand -->
  <rect x="960" y="330" width="600" height="334" fill="url(#d12wood)" />
  ${logs}
  <path d="M960 330 v334" stroke="#2c170a" stroke-width="6" />
  <!-- Dach mit dicker Schneedecke -->
  <path d="M920 344 L1260 160 L1600 344 L1600 360 L1260 178 L920 362Z" fill="#3b2414" />
  <path d="M912 346 C 930 330, 960 330, 990 316 L1260 150 L1600 330 L1600 350 L1260 166 L1000 328 C 970 344, 940 350, 912 346Z" fill="#fff6f4" />
  <path d="M1260 150 L1600 330" stroke="#ffd5c4" stroke-width="5" opacity=".9" />
  <path d="M1000 316 L1260 150" stroke="#ffe2d6" stroke-width="4" opacity=".7" />
  ${icicles}
  ${shingles}
  <!-- Giebel mit Herz und Jahreszahl -->
  <path d="M1110 300 L1260 196 L1410 300Z" fill="#6a3e1e" />
  <path d="M1110 300 L1260 196 L1410 300" stroke="#3b2414" stroke-width="4" fill="none" />
  <path d="M1260 240 c -10 -12 -26 -2 -14 12 l 14 12 l 14 -12 c 12 -14 -4 -24 -14 -12Z" fill="#c8102e" />
  <text x="1260" y="292" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="#f3dcb0" opacity=".85">ALPE · 1798</text>
  <!-- Schild -->
  <g>
    <rect x="1140" y="344" width="96" height="28" rx="4" fill="#d9b78a" stroke="#5a3418" stroke-width="2" />
    <text x="1188" y="364" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#5a3418">Sennerei</text>
  </g>`;
}

function interior() {
  // Blick durchs große Fenster: Kachelofen, Brettspiel, Strandkorb-Bezug
  let tiles = '';
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 4; col++) {
      tiles += `<rect x="${1206 + col * 18}" y="${452 + row * 18}" width="17" height="17" rx="2" fill="${(row + col) % 2 ? '#3f7a62' : '#4b8c71'}" stroke="#244a3a" stroke-width="1" />`;
    }
  }
  return `
  <!-- Fensterrahmen -->
  <rect x="1176" y="378" width="296" height="208" rx="6" fill="#3a200d" />
  <g clip-path="url(#d12winClip)">
    <rect x="1190" y="392" width="268" height="180" fill="url(#d12inside)" />
    <!-- Holzwand innen, Bilder, Lampe -->
    <path d="M1190 420 H1458 M1190 450 H1458 M1190 480 H1458" stroke="#8a4a20" stroke-width="1.5" opacity=".4" />
    <rect x="1300" y="404" width="34" height="26" fill="#f3dcb0" stroke="#6b3a1a" stroke-width="3" />
    <path d="M1304 426 l 9 -14 l 6 8 l 4 -5 l 7 11Z" fill="#7d6a9e" />
    <path d="M1376 392 v18" stroke="#3a200d" stroke-width="2" />
    <path d="M1364 410 h24 l -6 12 h-12Z" fill="#c8102e" />
    <circle class="glow-pulse" cx="1376" cy="428" r="24" fill="url(#d12warm)" />
    <!-- Kachelofen -->
    <rect x="1200" y="440" width="84" height="132" rx="4" fill="#244a3a" />
    ${tiles}
    <rect x="1226" y="508" width="34" height="26" rx="3" fill="#1a1a1a" />
    <path class="flame" d="M1243 532 C 1232 524, 1238 514, 1243 510 C 1248 516, 1254 524, 1243 532Z" fill="#ffb02e" filter="url(#d12glow)" />
    <path class="flame f2" d="M1236 532 C 1230 526, 1234 520, 1236 518 C 1240 522, 1242 528, 1236 532Z" fill="#ff7a2e" />
    <path class="flame f3" d="M1251 532 C 1246 526, 1250 520, 1252 518 C 1256 522, 1258 528, 1251 532Z" fill="#ffd24a" />
    <rect x="1196" y="434" width="92" height="10" rx="3" fill="#2e5e4a" />
    <path d="M1206 440 q 4 -10 0 -18 M1216 440 q -4 -10 0 -18" stroke="#fff" stroke-width="2" fill="none" opacity=".3" class="steam" />
    <!-- Ofenbank mit Kissen -->
    <rect x="1284" y="528" width="30" height="10" fill="#6b3a1a" />
    <!-- Tisch -->
    <rect x="1300" y="536" width="120" height="10" rx="2" fill="#8a5a30" />
    <rect x="1310" y="546" width="8" height="30" fill="#6b3a1a" /><rect x="1402" y="546" width="8" height="30" fill="#6b3a1a" />
    <!-- Strandkorb-Bezug hinten in der Ecke (wird als Spot darüber gezeichnet) -->
  </g>
  <!-- Fensterkreuz -->
  <rect x="1320" y="392" width="8" height="180" fill="#3a200d" opacity=".9" />
  <rect x="1190" y="476" width="268" height="6" fill="#3a200d" opacity=".9" />
  <!-- Eisblumen in den Ecken -->
  <path d="M1190 392 q 34 4 44 34 q -26 -12 -44 2Z M1458 392 q -34 4 -44 34 q 26 -12 44 2Z M1190 572 q 26 -16 56 -6 q -30 0 -56 22Z" fill="#ffffff" opacity=".35" filter="url(#d12soft)" />
  <path d="M1196 398 l 14 10 m -6 -2 l 4 -8 m -2 12 l -8 2 M1450 398 l -12 12 m 4 -4 l 6 4" stroke="#fff" stroke-width="1.5" opacity=".6" />
  <!-- Fensterläden -->
  <rect x="1140" y="378" width="34" height="208" rx="2" fill="#2f5a46" />
  <rect x="1474" y="378" width="34" height="208" rx="2" fill="#2f5a46" />
  <path d="M1146 400 h22 M1146 420 h22 M1146 440 h22 M1146 460 h22 M1146 480 h22 M1146 500 h22 M1146 520 h22 M1146 540 h22 M1146 560 h22 M1480 400 h22 M1480 420 h22 M1480 440 h22 M1480 460 h22 M1480 480 h22 M1480 500 h22 M1480 520 h22 M1480 540 h22 M1480 560 h22" stroke="#1f3f31" stroke-width="3" />
  <path d="M1150 488 c -6 -8 -16 -1 -8 7 l 8 7 l 8 -7 c 8 -8 -2 -15 -8 -7Z M1490 488 c -6 -8 -16 -1 -8 7 l 8 7 l 8 -7 c 8 -8 -2 -15 -8 -7Z" fill="#c8102e" />
  <!-- Fensterbank mit Schnee -->
  <rect x="1166" y="584" width="316" height="14" rx="3" fill="#5a3418" />
  <path d="M1164 586 q 40 -10 80 -2 q 50 -8 100 0 q 60 -10 140 0 l 0 4 h -320Z" fill="#fff6f4" />
  <!-- warmes Licht fällt in den Schnee -->
  <path d="M1190 600 L1458 600 L1520 700 L1140 700Z" fill="#ffcf6a" opacity=".12" />`;
}

function strandkorbSpot() {
  // völlig fehl am Platz: ein zusammengeklappter, blau-weiß gestreifter Strandkorb-Bezug
  return `
  <g class="spot decoy" data-spot="strandkorb">
    <rect x="1414" y="482" width="44" height="86" fill="transparent" />
    <g transform="rotate(8 1436 530)">
      <rect x="1420" y="488" width="30" height="80" rx="5" fill="#fff" />
      <path d="M1420 498 h30 M1420 514 h30 M1420 530 h30 M1420 546 h30 M1420 562 h30" stroke="#2b7bc4" stroke-width="7" />
      <rect x="1420" y="488" width="30" height="80" rx="5" fill="none" stroke="#1b4f80" stroke-width="2" />
      <path d="M1422 492 q 14 -10 26 0" stroke="#d4a64a" stroke-width="3" fill="none" />
    </g>
  </g>`;
}

function gameSpot() {
  // angefangenes Brettspiel auf dem Tisch – Figuren durcheinander, Würfel umgefallen
  return `
  <g class="spot" data-spot="spiel">
    <rect x="1330" y="494" width="84" height="56" fill="transparent" />
    <rect x="1334" y="526" width="74" height="12" rx="2" fill="#2e6aa8" />
    <path d="M1338 530 h66" stroke="#ffd34d" stroke-width="2" stroke-dasharray="6 4" />
    <!-- Figuren und Würfel, im Streit verschoben -->
    <path d="M1342 526 l 3 -10 l 3 10Z" fill="#c8102e" /><circle cx="1345" cy="514" r="3" fill="#c8102e" />
    <path d="M1396 526 l 3 -10 l 3 10Z" fill="#ffd34d" /><circle cx="1399" cy="514" r="3" fill="#ffd34d" />
    <rect x="1382" y="519" width="8" height="8" rx="1" fill="#fff" transform="rotate(20 1386 523)" /><circle cx="1386" cy="523" r="1.2" fill="#111" />
    <g class="mover mover-d12lid">
      <rect x="1350" y="508" width="40" height="18" rx="2" fill="#c8102e" />
      <path d="M1356 518 l 6 -6 l 4 4 l 6 -8 l 8 10" stroke="#fff" stroke-width="2" fill="none" />
      <text x="1370" y="524" text-anchor="middle" font-family="Georgia, serif" font-size="6" fill="#ffd34d">REGELN?!</text>
    </g>
    ${glitter(1392, 506, 1.1, 0.7)}
    ${giftBox(1370, 506, '#ffd34d', '#c8102e', 0.75)}
  </g>`;
}

function thermosSpot() {
  return `
  <g class="spot decoy" data-spot="thermos">
    <rect x="1190" y="540" width="48" height="46" fill="transparent" />
    <rect x="1206" y="548" width="18" height="36" rx="5" fill="#8a9aa6" />
    <rect x="1206" y="556" width="18" height="10" fill="#c23b3b" />
    <rect x="1209" y="542" width="12" height="8" rx="2" fill="#4a4a4a" />
    <path d="M1212 552 v 28" stroke="#fff" stroke-width="2" opacity=".5" />
    <text x="1215" y="576" text-anchor="middle" font-family="sans-serif" font-size="5" fill="#fff">AUTOMAT</text>
  </g>`;
}

function door() {
  // Tür einen Spalt offen, warmes Licht fällt heraus
  return `
  <rect x="1000" y="440" width="120" height="226" rx="4" fill="#3a200d" />
  <rect x="1012" y="452" width="96" height="206" fill="url(#d12inside)" />
  <g clip-path="url(#d12doorClip)">
    <rect x="1040" y="470" width="30" height="40" fill="#ffe2a0" opacity=".6" />
    <path d="M1080 658 L1086 560 L1108 560 L1108 658Z" fill="#6b3a1a" opacity=".6" />
  </g>
  <path d="M1012 452 L1062 462 L1062 668 L1012 658Z" fill="#6e4220" />
  <path d="M1016 470 L1058 478 M1016 520 L1058 528 M1016 570 L1058 578 M1016 620 L1058 628" stroke="#3a200d" stroke-width="3" />
  <circle cx="1054" cy="566" r="4" fill="#d9b04a" />
  <path d="M1062 668 L1150 720 L1108 658Z" fill="#ffcf6a" opacity=".25" />
  <!-- Fußabtreter und Schneeschuhe -->
  <rect x="1010" y="664" width="104" height="10" rx="3" fill="#8a2a26" />
  <g transform="rotate(-12 1138 560)">
    <ellipse cx="1138" cy="560" rx="12" ry="34" fill="none" stroke="#6b3a1a" stroke-width="4" />
    <path d="M1128 548 l 20 0 M1126 562 l 24 0 M1128 576 l 20 0" stroke="#8a6a4a" stroke-width="2" />
  </g>
  <!-- Laterne neben der Tür -->
  <path d="M1124 452 h18" stroke="#2c170a" stroke-width="4" />
  <rect x="1132" y="456" width="16" height="22" rx="2" fill="#2c170a" />
  <rect class="glow-pulse" x="1135" y="460" width="10" height="15" fill="#ffd36a" filter="url(#d12glow)" />`;
}

function woodSpot() {
  // Holzstapel neben der Tür, mit Schneehaube
  let logs = '';
  const rows = [[0, 6], [1, 5], [2, 5], [3, 4]];
  for (const [row, n] of rows) {
    for (let i = 0; i < n; i++) {
      const cx = 874 + i * 24 + (row % 2) * 12, cy = 652 - row * 22;
      if (row === 3 && i === 2) continue; // das lose Scheit ist der Mover
      logs += `<circle cx="${cx}" cy="${cy}" r="11" fill="#b78452" stroke="#6b4423" stroke-width="2" /><circle cx="${cx}" cy="${cy}" r="5" fill="none" stroke="#8a5e34" stroke-width="1.2" />`;
    }
  }
  return `
  <g class="spot" data-spot="holz">
    <rect x="856" y="560" width="152" height="108" fill="transparent" />
    <rect x="858" y="662" width="146" height="6" fill="#4a2c14" />
    ${logs}
    <g class="mover mover-d12log">
      <circle cx="934" cy="586" r="11" fill="#c08c58" stroke="#6b4423" stroke-width="2" />
      <circle cx="934" cy="586" r="5" fill="none" stroke="#8a5e34" stroke-width="1.2" />
    </g>
    <path d="M860 578 C 880 560, 900 572, 920 562 C 950 556, 980 568, 1002 580 L 1002 586 L 860 586Z" fill="#fff6f4" />
    <!-- ein Zipfel Geschenkpapier zwischen den Scheiten -->
    <path d="M940 600 l 10 -6 l 2 10Z" fill="#c8102e" />
    ${glitter(952, 594, 0.5, 0.8)}
    ${giftBox(934, 600, '#7d4aa8', '#ffd34d', 0.9)}
  </g>`;
}

function bench() {
  // Holzbank unter dem Fenster mit zwei dampfenden Tassen und der beschlagenen Kamera
  return `
  <rect x="1176" y="660" width="300" height="14" rx="3" fill="#7a4a24" />
  <path d="M1176 660 h300" stroke="#fff4ee" stroke-width="3" />
  <rect x="1190" y="674" width="12" height="42" fill="#5a3418" /><rect x="1450" y="674" width="12" height="42" fill="#5a3418" />
  <!-- Schaffell -->
  <path d="M1300 662 q 20 -12 46 -4 q 20 -8 36 4 l -2 6 q -40 6 -80 0Z" fill="#f2ead8" />
  <!-- zwei Tassen -->
  <g>
    <rect x="1350" y="640" width="18" height="20" rx="3" fill="#c8102e" />
    <path d="M1368 645 q 8 0 8 6 q 0 6 -8 6" stroke="#c8102e" stroke-width="3" fill="none" />
    <circle cx="1354" cy="646" r="2" fill="#fff" />
    <rect x="1378" y="642" width="18" height="18" rx="3" fill="#2b7bc4" />
    <path d="M1396 647 q 7 0 7 5 q 0 5 -7 5" stroke="#2b7bc4" stroke-width="3" fill="none" />
    <path d="M1384 650 q 3 -4 6 0" stroke="#fff" stroke-width="1.5" fill="none" />
    <circle class="steam" cx="1359" cy="630" r="6" fill="#fff" />
    <circle class="steam s2" cx="1387" cy="630" r="6" fill="#fff" />
  </g>
  <!-- alte Kamera mit beschlagenem Objektiv -->
  <g>
    <rect x="1306" y="636" width="38" height="24" rx="3" fill="#2a2a2a" />
    <rect x="1312" y="630" width="14" height="8" rx="1" fill="#3a3a3a" />
    <circle cx="1325" cy="648" r="9" fill="#555" />
    <circle cx="1325" cy="648" r="6" fill="#d8e4ee" opacity=".85" />
    <circle cx="1322" cy="645" r="2" fill="#fff" />
    <rect x="1306" y="642" width="38" height="3" fill="#b78452" />
  </g>`;
}

function cameraBagSpot() {
  // Kameratasche: hinter dem Ersatzfilm steckt der geheime Brief
  return `
  <g class="spot" data-spot="kamera">
    <rect x="1222" y="610" width="76" height="56" fill="transparent" />
    <path d="M1232 630 q 28 -26 56 0" stroke="#4a2c14" stroke-width="4" fill="none" />
    <rect x="1230" y="628" width="60" height="34" rx="6" fill="#8a5a30" />
    <g class="mover mover-d12film">
      <rect x="1266" y="616" width="16" height="20" rx="3" fill="#ffd34d" />
      <rect x="1266" y="622" width="16" height="6" fill="#c8102e" />
      <path d="M1270 616 v -4 h8 v 4" fill="#333" />
    </g>
    <g class="mover mover-d12bagflap">
      <path d="M1228 626 h64 v12 q -32 12 -64 0Z" fill="#6b4423" />
      <rect x="1256" y="634" width="8" height="8" rx="1" fill="#d9b04a" />
    </g>
    <path d="M1236 652 h48" stroke="#5a3418" stroke-width="2" stroke-dasharray="3 3" />
    ${scroll(1258, 630)}
  </g>`;
}

function rucksackSpot() {
  // Fotorucksack an die Bank gelehnt
  return `
  <g class="spot" data-spot="rucksack">
    <rect x="1404" y="608" width="70" height="104" fill="transparent" />
    <path d="M1416 640 q -10 30 -2 66" stroke="#1d3b33" stroke-width="5" fill="none" />
    <rect x="1414" y="628" width="54" height="80" rx="14" fill="#2f6a5a" />
    <rect x="1422" y="672" width="38" height="26" rx="6" fill="#265a4c" stroke="#1d3b33" stroke-width="2" />
    <path d="M1424 685 h34" stroke="#ffd34d" stroke-width="2" />
    <circle cx="1450" cy="644" r="7" fill="#1d3b33" /><circle cx="1450" cy="644" r="4" fill="#8aa" />
    <g class="mover mover-d12flap">
      <path d="M1414 640 q 0 -20 27 -20 q 27 0 27 20 l 0 8 q -27 10 -54 0Z" fill="#3d806c" />
      <rect x="1436" y="642" width="10" height="8" rx="2" fill="#d9b04a" />
    </g>
    <path d="M1420 620 l 4 -8 l 4 8" stroke="#c8102e" stroke-width="3" fill="none" />
    ${glitter(1470, 622, 0.9, 0.8)}
    ${giftBox(1441, 646, '#2b7bc4', '#fff', 0.9)}
  </g>`;
}

function kettleSpot() {
  // Milchkessel der Sennerei aus Kupfer, Deckel leicht schief
  const x = 1170, y = 760;
  return `
  <g class="spot" data-spot="kessel">
    <rect x="${x - 54}" y="${y - 84}" width="108" height="112" fill="transparent" />
    <ellipse cx="${x}" cy="${y + 22}" rx="56" ry="10" fill="#8d8fc0" opacity=".45" />
    <path d="M${x - 40} ${y - 50} C ${x - 50} ${y}, ${x - 44} ${y + 20}, ${x} ${y + 22} C ${x + 44} ${y + 20}, ${x + 50} ${y}, ${x + 40} ${y - 50}Z" fill="#c4743a" />
    <path d="M${x - 30} ${y - 44} C ${x - 36} ${y - 4}, ${x - 30} ${y + 12}, ${x - 12} ${y + 18}" stroke="#ffd0a0" stroke-width="5" fill="none" opacity=".6" />
    <path d="M${x - 40} ${y - 50} q -24 -2 -22 20 q 2 14 18 12" stroke="#8a4a20" stroke-width="5" fill="none" />
    <path d="M${x - 44} ${y - 54} h88" stroke="#8a4a20" stroke-width="6" />
    <path d="M${x - 30} ${y - 20} h60" stroke="#8a4a20" stroke-width="3" opacity=".6" />
    <g class="mover mover-d12kettlelid">
      <ellipse cx="${x + 4}" cy="${y - 60}" rx="42" ry="9" fill="#a85e2a" transform="rotate(-6 ${x + 4} ${y - 60})" />
      <rect x="${x - 4}" y="${y - 76}" width="16" height="10" rx="3" fill="#6b3a1a" />
      <path d="M${x - 34} ${y - 66} q 30 -10 70 -4" stroke="#fff6f4" stroke-width="4" fill="none" />
    </g>
    <circle class="steam" cx="${x - 30}" cy="${y - 66}" r="6" fill="#fff" />
    <path d="M${x + 38} ${y - 58} l 8 -2 l -2 8Z" fill="#ffd34d" />
    ${glitter(x + 50, y - 64, 0.2, 0.8)}
    ${giftBox(x, y - 50, '#c8102e', '#fff', 0.95)}
  </g>`;
}

function marmotSpot() {
  // Murmeltier, das eigentlich Winterschlaf halten sollte – beleidigt
  const x = 330, y = 770;
  return `
  <g class="spot decoy" data-spot="murmel">
    <rect x="${x - 54}" y="${y - 74}" width="108" height="90" fill="transparent" />
    <g class="d12-peek">
      <ellipse cx="${x}" cy="${y - 24}" rx="26" ry="32" fill="#8a6a4a" />
      <ellipse cx="${x}" cy="${y - 14}" rx="16" ry="18" fill="#c4a27a" />
      <circle cx="${x - 18}" cy="${y - 50}" r="6" fill="#6b4a2a" /><circle cx="${x + 18}" cy="${y - 50}" r="6" fill="#6b4a2a" />
      <!-- beleidigte Augen: halb geschlossen -->
      <circle cx="${x - 9}" cy="${y - 34}" r="4" fill="#1a1a1a" /><circle cx="${x + 9}" cy="${y - 34}" r="4" fill="#1a1a1a" />
      <path d="M${x - 14} ${y - 37} h10 M${x + 4} ${y - 37} h10" stroke="#8a6a4a" stroke-width="4" />
      <path d="M${x - 15} ${y - 43} l 10 3 M${x + 15} ${y - 43} l -10 3" stroke="#3a2a1a" stroke-width="2" />
      <ellipse cx="${x}" cy="${y - 24}" rx="5" ry="3.5" fill="#3a2a1a" />
      <path d="M${x - 4} ${y - 16} q 4 -3 8 0" stroke="#3a2a1a" stroke-width="2" fill="none" />
      <rect x="${x - 4}" y="${y - 18}" width="8" height="5" fill="#fff" />
      <path d="M${x - 12} ${y - 22} l -16 -3 M${x - 12} ${y - 20} l -16 2 M${x + 12} ${y - 22} l 16 -3 M${x + 12} ${y - 20} l 16 2" stroke="#3a2a1a" stroke-width="1" />
      <!-- Zipfelmütze, weil kalt -->
      <path d="M${x - 22} ${y - 50} q 22 -30 46 -4 q -6 -26 -26 -26 q -14 4 -20 30Z" fill="#c8102e" />
      <circle cx="${x + 22}" cy="${y - 78}" r="5" fill="#fff" />
    </g>
    <!-- Schneeloch -->
    <ellipse cx="${x}" cy="${y + 4}" rx="48" ry="12" fill="#b8bde0" />
    <path d="M${x - 52} ${y + 2} q 18 -16 34 -2 M${x + 18} ${y} q 18 -14 34 2" fill="#fff" stroke="#fff" stroke-width="6" />
    <g class="zzz" fill="#6a5a9e" font-family="Georgia, serif" font-weight="bold">
      <text x="${x + 32}" y="${y - 70}" font-size="16">z</text><text x="${x + 44}" y="${y - 86}" font-size="20">z</text><text x="${x + 58}" y="${y - 104}" font-size="24">Z</text>
    </g>
  </g>`;
}

function dohleSpot() {
  // Bergdohle auf dem Zaunpfahl, schielt gierig auf den Raclettekäse
  const x = 664, y = 556;
  return `
  <g class="spot decoy" data-spot="dohle">
    <rect x="${x - 34}" y="${y - 48}" width="70" height="72" fill="transparent" />
    <rect x="${x - 6}" y="${y + 6}" width="12" height="40" fill="#5d3c22" />
    <path d="M${x - 8} ${y + 6} q 8 -10 16 0Z" fill="#fff6f2" />
    <g class="d12-peck">
      <path d="M${x - 20} ${y - 6} C ${x - 20} ${y - 30}, ${x + 14} ${y - 34}, ${x + 16} ${y - 10} L ${x + 4} ${y + 6} L ${x - 30} ${y + 8}Z" fill="#1d1d24" />
      <path d="M${x - 30} ${y + 8} l -14 6 l 16 -2Z" fill="#1d1d24" />
      <circle cx="${x + 6}" cy="${y - 26}" r="12" fill="#22222a" />
      <circle cx="${x + 10}" cy="${y - 28}" r="3" fill="#fff" /><circle cx="${x + 11}" cy="${y - 28}" r="1.5" fill="#111" />
      <path d="M${x + 16} ${y - 26} l 14 4 l -14 3Z" fill="#ffd21f" />
      <path d="M${x - 2} ${y + 6} v 6 M${x + 4} ${y + 6} v 6" stroke="#d43b2a" stroke-width="2.5" />
      <path d="M${x - 14} ${y - 12} q 10 -10 20 0" stroke="#3a3a48" stroke-width="2" fill="none" />
    </g>
  </g>`;
}

function foreground() {
  // Fußspuren, die zur Hütte führen, Glitzerschnee, Diamantstaub in der Luft
  let steps = '';
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const x = 120 + t * 860 + (i % 2 ? 10 : -10), y = 880 - t * 170 + (i % 2 ? 6 : 0);
    steps += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(10 - t * 4)}" ry="${f(5 - t * 2)}" fill="#a9b0dc" opacity=".6" />`;
  }
  let sparkles = '';
  for (let i = 0; i < 40; i++) {
    sparkles += `<circle class="twinkle" style="--d:${f(r(0, 2.4))}s" cx="${f(r(20, 1580))}" cy="${f(r(690, 890))}" r="${f(r(1, 2.2))}" fill="#fff" />`;
  }
  let dust = '';
  for (let i = 0; i < 34; i++) {
    dust += `<g class="d12-dust" style="--d:${f(r(0, 9))}s;--t:${f(r(8, 14))}s"><path class="twinkle" style="--d:${f(r(0, 2))}s" d="M${f(r(40, 1560))} ${f(r(140, 720))} l 1.5 3.5 l 3.5 1.5 l -3.5 1.5 l -1.5 3.5 l -1.5 -3.5 l -3.5 -1.5 l 3.5 -1.5z" fill="#fffbe8" opacity=".85" /></g>`;
  }
  return `
  <!-- Schneewehen im Vordergrund -->
  <path d="M0 820 C 200 790, 420 830, 640 808 C 860 788, 1100 830, 1600 800 L1600 900 L0 900Z" fill="#f6f4ff" />
  <path d="M0 820 C 200 790, 420 830, 640 808 C 860 788, 1100 830, 1600 800" stroke="#ffe0d0" stroke-width="3" fill="none" />
  ${steps}
  ${sparkles}
  <!-- Schneeschaufel und Schlitten -->
  <g transform="rotate(-18 560 740)">
    <rect x="556" y="660" width="8" height="90" fill="#7a4a24" />
    <path d="M540 746 h40 l -4 34 h -32Z" fill="#c8102e" />
  </g>
  <g>
    <path d="M40 760 q 0 24 30 24 h 150" stroke="#5a3418" stroke-width="5" fill="none" />
    <rect x="60" y="740" width="150" height="12" rx="3" fill="#a8643a" />
    <path d="M80 752 v 28 M190 752 v 28" stroke="#5a3418" stroke-width="5" />
    <path d="M60 738 q 75 -12 150 0" stroke="#fff6f4" stroke-width="6" fill="none" />
  </g>
  ${dust}`;
}

function buildSvg() {
  seed = 1212;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${defs()}
  ${sky()}
  ${mountains()}
  ${slopes()}
  ${fence()}
  ${clothesline()}
  ${hut()}
  ${interior()}
  ${door()}
  ${bench()}
  ${foreground()}
  ${raclette()}
  ${dohleSpot()}
  ${sockSpot()}
  ${woodSpot()}
  ${strandkorbSpot()}
  ${gameSpot()}
  ${thermosSpot()}
  ${cameraBagSpot()}
  ${rucksackSpot()}
  ${kettleSpot()}
  ${marmotSpot()}
  <rect width="1600" height="900" fill="url(#d12vignette)" pointer-events="none" />
</svg>`;
}

export const DAY12 = {
  day: 12,
  title: 'Raureif-Morgen auf der Alpe am Hohen Ifen',
  intro: 'Die Nacht war lang, aber jetzt geht über dem Gottesacker die Sonne auf und taucht den Raureif an jedem ' +
    'Zaunpfahl in Rosa und Gold. Der Raclette-Ofen dampft, drinnen knistert der Kachelofen – und irgendwo zwischen ' +
    'gefrorenen Socken, Holzscheiten und Milchkessel warten sechs Geschenke und ein geheimer Brief. Hände an die Tasse, Augen auf!',
  buildSvg,
  spots: [
    { id: 'ofen', kind: 'gift', giftId: 'raclette' },
    { id: 'rucksack', kind: 'gift', giftId: 'fotorucksack' },
    { id: 'socke', kind: 'gift', giftId: 'wollsocken' },
    { id: 'holz', kind: 'gift', giftId: 'spaltaxt' },
    { id: 'spiel', kind: 'gift', giftId: 'gipfelsturm' },
    { id: 'kessel', kind: 'gift', giftId: 'alpkakao' },
    { id: 'kamera', kind: 'message' },
    { id: 'murmel', kind: 'decoy', text: 'Das Murmeltier guckt dich beleidigt an. „Es ist DEZEMBER. Ich schlafe. Geh weg.“ 😤' },
    { id: 'thermos', kind: 'decoy', text: 'Automatenkaffee, lauwarm. Nur für Notfälle. ☕ (Den hat tatsächlich jemand den ganzen Weg hochgeschleppt.)' },
    { id: 'strandkorb', kind: 'decoy', text: 'Ein Strandkorb-Bezug? Nein. Hier oben nicht. Vielleicht im Sommer. Vielleicht. 🏖️' },
    { id: 'dohle', kind: 'decoy', text: 'Die Bergdohle schielt auf den Raclettekäse und tut ganz unschuldig. Krrr! Hier ist nur Diebesgut in Planung.' },
  ],
};
