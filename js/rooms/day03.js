// Tag 3 · Sternennacht in St. Gallen
// Weihnachtsmarkt vor der Kathedrale, über den Gassen hängen die leuchtenden Sterne der Altstadt.
// Jeder Spot ist eine <g class="spot" data-spot="…">. Beim Antippen bekommt er die Klasse "open".

let seed = 33;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#d4202a', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d03sparkle)" />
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
      <circle r="38" fill="url(#d03sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

// Fünfzackiger Stern
const starPath = (cx, cy, R, ri = R * 0.45) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? ri : R;
    d += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * rr)} ${f(cy + Math.sin(a) * rr)} `;
  }
  return d + 'Z';
};

function sky() {
  let s = '<rect width="1600" height="900" fill="url(#d03sky)" />';
  for (let i = 0; i < 90; i++) {
    s += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 330))}" r="${f(r(0.6, 2))}" fill="#fff" opacity="${f(r(0.5, 1))}" />`;
  }
  s += `
  <path class="aurora" d="M0 120 C 260 60, 420 160, 700 90 S 1200 60, 1600 110 L1600 150 C 1300 120, 1000 170, 700 140 S 250 160, 0 170Z" fill="url(#d03aurora)" opacity=".25" />
  <circle cx="1400" cy="110" r="70" fill="#fff6d5" opacity=".1" />
  <circle cx="1400" cy="110" r="40" fill="#fff6d5" />
  <circle cx="1388" cy="100" r="7" fill="#e8dcb0" /><circle cx="1412" cy="122" r="5" fill="#e8dcb0" /><circle cx="1414" cy="96" r="3" fill="#e8dcb0" />
  <!-- Hügel rund um die Stadt (Freudenberg) -->
  <path d="M0 420 C 160 330, 330 360, 480 330 S 760 300, 900 330 S 1250 280, 1400 320 S 1560 330, 1600 340 L1600 600 L0 600Z" fill="#26345e" />
  <path d="M0 420 C 160 330, 330 360, 480 330 S 760 300, 900 330 S 1250 280, 1400 320 S 1560 330, 1600 340 L1600 360 C 1400 350, 1250 310, 900 350 S 400 360, 0 440Z" fill="#dfe9fb" opacity=".55" />`;
  for (let i = 0; i < 22; i++) {
    const x = r(0, 1600), y = r(350, 420), h = r(14, 30);
    s += `<path d="M${f(x)} ${f(y - h)} L${f(x - h / 3)} ${f(y)} L${f(x + h / 3)} ${f(y)}Z" fill="#1a2747" />`;
  }
  return s;
}

function cathedral() {
  const tower = x => `
    <g>
      <rect x="${x - 48}" y="190" width="96" height="420" fill="#d8cdb8" />
      <rect x="${x - 48}" y="190" width="14" height="420" fill="#bfb39c" />
      <rect x="${x - 56}" y="180" width="112" height="16" fill="#c7bba4" />
      <!-- Haube -->
      <path d="M${x - 50} 180 C ${x - 50} 130, ${x - 20} 120, ${x} 100 C ${x + 20} 120, ${x + 50} 130, ${x + 50} 180Z" fill="#3e6b5a" />
      <path d="M${x - 50} 180 C ${x - 50} 140, ${x - 30} 130, ${x - 14} 116" fill="none" stroke="#eef4ff" stroke-width="6" opacity=".7" />
      <rect x="${x - 10}" y="78" width="20" height="26" fill="#3e6b5a" />
      <path d="M${x - 16} 80 C ${x - 16} 60, ${x} 52, ${x} 46 C ${x} 52, ${x + 16} 60, ${x + 16} 80Z" fill="#3e6b5a" />
      <line x1="${x}" y1="46" x2="${x}" y2="18" stroke="#e5b33a" stroke-width="3" />
      <line x1="${x - 8}" y1="28" x2="${x + 8}" y2="28" stroke="#e5b33a" stroke-width="3" />
      <!-- Uhr -->
      <circle cx="${x}" cy="300" r="28" fill="#1f2b4a" stroke="#e5b33a" stroke-width="4" />
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return `<circle cx="${f(x + Math.sin(a) * 21)}" cy="${f(300 - Math.cos(a) * 21)}" r="1.8" fill="#e5b33a" />`;
      }).join('')}
      <line x1="${x}" y1="300" x2="${x}" y2="282" stroke="#e5b33a" stroke-width="3" stroke-linecap="round" />
      <line x1="${x}" y1="300" x2="${x + 12}" y2="306" stroke="#e5b33a" stroke-width="3" stroke-linecap="round" />
      <!-- Fenster -->
      <path d="M${x - 14} 420 L${x - 14} 384 A14 14 0 0 1 ${x + 14} 384 L${x + 14} 420Z" fill="#ffcf6a" class="glow-pulse" />
      <path d="M${x - 14} 520 L${x - 14} 484 A14 14 0 0 1 ${x + 14} 484 L${x + 14} 520Z" fill="#ffcf6a" />
    </g>`;
  let windows = '';
  for (const wx of [785, 815]) {
    windows += `<path d="M${wx - 10} 470 L${wx - 10} 420 A10 10 0 0 1 ${wx + 10} 420 L${wx + 10} 470Z" fill="#ffd27a" class="glow-pulse" style="animation-delay:${wx / 100}s" />`;
  }
  return `
  <g id="d03kathedrale">
    <rect x="600" y="330" width="400" height="280" fill="#cfc3ad" />
    <path d="M600 330 L800 250 L1000 330Z" fill="#c2b59d" />
    <path d="M630 330 L800 262 L970 330" fill="none" stroke="#eef4ff" stroke-width="10" opacity=".75" stroke-linecap="round" />
    <circle cx="800" cy="305" r="22" fill="#e5b33a" opacity=".9" />
    <circle cx="800" cy="305" r="14" fill="#ffe8a6" />
    ${windows}
    <path d="M760 610 L760 540 A40 40 0 0 1 840 540 L840 610Z" fill="#5b3216" />
    <path d="M760 610 L760 540 A40 40 0 0 1 840 540 L840 610Z" fill="url(#d03doorGlow)" />
    ${tower(680)}
    ${tower(920)}
    <!-- Glockenstube links (Ablenkung) -->
    <g class="spot decoy" data-spot="glocke">
      <rect x="652" y="200" width="56" height="70" fill="#000" opacity="0" />
      <path d="M660 266 L660 222 A20 20 0 0 1 700 222 L700 266Z" fill="#1b2340" />
      <g class="pendulum" style="animation-duration:2.4s">
        <path d="M680 218 C 668 222, 666 246, 662 254 L698 254 C 694 246, 692 222, 680 218Z" fill="#e0a92c" stroke="#8a6414" />
        <circle cx="680" cy="257" r="4" fill="#8a6414" />
      </g>
    </g>
    <path d="M896 266 L896 222 A20 20 0 0 1 936 222 L936 266Z" fill="#1b2340" />
    <path d="M920 218 C 908 222, 906 246, 902 254 L938 254 C 934 246, 932 222, 920 218Z" fill="#e0a92c" opacity=".8" />
  </g>`;
}

function house(x, w, h, wall, roof, opts = {}) {
  const top = 610 - h;
  let s = `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${wall}" />`;
  s += `<path d="M${x - 10} ${top} L${x + w / 2} ${top - w * 0.45} L${x + w + 10} ${top}Z" fill="${roof}" />`;
  s += `<path d="M${x - 6} ${top - 2} L${x + w / 2} ${top - w * 0.45 + 6} L${x + w + 6} ${top - 2}" fill="none" stroke="#f4f8ff" stroke-width="9" stroke-linecap="round" opacity=".9" />`;
  const cols = Math.max(2, Math.floor(w / 46));
  const gap = w / cols;
  for (let row = 0; row < Math.floor((h - 70) / 70); row++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + gap * c + gap / 2 - 13, wy = top + 30 + row * 70;
      const lit = rnd() < 0.6;
      s += `<rect x="${f(wx)}" y="${wy}" width="26" height="36" rx="2" fill="${lit ? '#ffd27a' : '#24304f'}" stroke="#3a2a1a" stroke-width="2" ${lit && rnd() < 0.3 ? `class="flicker" style="animation-delay:${r(0, 3).toFixed(1)}s"` : ''} />`;
      s += `<line x1="${f(wx + 13)}" y1="${wy}" x2="${f(wx + 13)}" y2="${wy + 36}" stroke="#3a2a1a" stroke-width="1.5" />`;
      s += `<rect x="${f(wx - 3)}" y="${wy + 34}" width="32" height="5" fill="#f4f8ff" opacity=".85" />`;
    }
  }
  if (opts.chimney) {
    const cx = x + w * 0.72;
    s += `<rect x="${cx}" y="${top - w * 0.3}" width="16" height="${w * 0.22}" fill="#6b4a3a" />`;
    s += `<circle class="smoke" cx="${cx + 8}" cy="${top - w * 0.3 - 6}" r="6" fill="#cfd8e6" opacity=".6" />`;
    s += `<circle class="smoke" style="animation-delay:2s" cx="${cx + 8}" cy="${top - w * 0.3 - 6}" r="5" fill="#cfd8e6" opacity=".6" />`;
  }
  return s;
}

function oldTown() {
  return `
  <g id="d03gassen">
    ${house(-20, 150, 420, '#7c3b33', '#3d2422', { chimney: true })}
    ${house(140, 190, 380, '#d9b67a', '#5a3524')}
    ${house(340, 220, 330, '#5d6e8c', '#2f2a3a', { chimney: true })}
    ${house(1050, 200, 340, '#8a4f6a', '#3a2230', { chimney: true })}
    ${house(1260, 170, 400, '#c98d4a', '#4b2c1c')}
    ${house(1440, 180, 360, '#4f7a6a', '#24322c', { chimney: true })}
  </g>`;
}

// Der berühmte Erker – Geschenk hinter dem Fensterladen
function erkerSpot() {
  return `
  <g class="spot" data-spot="erker">
    <rect x="186" y="318" width="128" height="160" fill="#000" opacity="0" />
    <path d="M196 330 L304 330 L294 450 L206 450Z" fill="#8a2f22" stroke="#4d1a12" stroke-width="3" />
    <path d="M190 330 L250 300 L310 330Z" fill="#3d2422" />
    <path d="M194 330 L250 304 L306 330" fill="none" stroke="#f4f8ff" stroke-width="6" stroke-linecap="round" />
    <path d="M206 450 L294 450 L250 488Z" fill="#b8862c" stroke="#6d4f12" stroke-width="2" />
    <circle cx="250" cy="466" r="6" fill="#e5b33a" />
    <!-- Schnitzereien -->
    <path d="M200 342 h100 M200 436 h96" stroke="#e5b33a" stroke-width="3" />
    <circle cx="214" cy="440" r="3" fill="#e5b33a" /><circle cx="250" cy="440" r="3" fill="#e5b33a" /><circle cx="286" cy="440" r="3" fill="#e5b33a" />
    <rect x="212" y="352" width="32" height="74" fill="#ffd27a" stroke="#4d1a12" stroke-width="2" />
    <line x1="228" y1="352" x2="228" y2="426" stroke="#4d1a12" stroke-width="2" />
    <rect x="256" y="352" width="32" height="74" fill="#2a2140" stroke="#4d1a12" stroke-width="2" />
    ${giftBox(272, 392, '#1f6fb2', '#ffd34d', 0.7)}
    <!-- Ein Geschenkband baumelt unter dem Laden hervor -->
    <path d="M276 426 q 4 10 -2 18 q -4 6 2 12" fill="none" stroke="#ffd34d" stroke-width="3" stroke-linecap="round" />
    <g class="mover mover-d03shutter">
      <rect x="256" y="352" width="32" height="74" fill="#2f6b45" stroke="#1c3f29" stroke-width="2" />
      <path d="M256 352 L288 426 M288 352 L256 426" stroke="#e8f0e8" stroke-width="3" />
    </g>
    <path d="M206 350 q 8 -6 16 0 M260 350 q 12 -6 24 0" stroke="#f4f8ff" stroke-width="4" fill="none" stroke-linecap="round" />
  </g>`;
}

// Stadttaube auf dem Sims (Ablenkung)
function pigeonSpot() {
  return `
  <g class="spot decoy" data-spot="taube">
    <rect x="1296" y="250" width="70" height="60" fill="#000" opacity="0" />
    <g class="rocker">
      <ellipse cx="1330" cy="290" rx="22" ry="14" fill="#8c93a8" />
      <path d="M1310 290 l-14 6 l14 2z" fill="#6c7288" />
      <circle cx="1350" cy="276" r="9" fill="#8c93a8" />
      <path d="M1344 282 q 6 6 10 0" stroke="#5aa57a" stroke-width="3" fill="none" />
      <circle cx="1353" cy="274" r="2" fill="#e36414" />
      <path d="M1358 276 l7 2 l-7 2z" fill="#d9b67a" />
      <path d="M1326 303 v6 M1336 303 v6" stroke="#e36414" stroke-width="2" />
    </g>
    <rect x="1290" y="306" width="84" height="6" fill="#f4f8ff" />
  </g>`;
}

function starGarland() {
  const wires = [[0, 230, 800, 330, 1600, 230], [120, 120, 800, 200, 1480, 120]];
  let s = '<g pointer-events="none">';
  let n = 0;
  for (const [x0, y0, cx, cy, x1, y1] of wires) {
    s += `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="#1a1f33" stroke-width="2" fill="none" />`;
    const count = 11;
    for (let i = 1; i < count; i++) {
      const t = i / count;
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
      if (y0 === 230 && i === 7) continue; // Platz für den besonderen Stern
      const len = 18 + (n % 3) * 8;
      const big = 16 + (n % 2) * 6;
      s += `<g class="d03-sway" style="animation-delay:${((n * 0.6) % 4).toFixed(1)}s">
        <line x1="${f(x)}" y1="${f(y)}" x2="${f(x)}" y2="${f(y + len)}" stroke="#1a1f33" stroke-width="1.5" />
        <path d="${starPath(x, y + len + big, big)}" fill="#fff8de" filter="url(#d03glow)" class="twinkle" style="--d:${((n * 0.41) % 2.5).toFixed(2)}s" />
      </g>`;
      n++;
    }
  }
  return s + '</g>';
}

// Ein Stern ist anders: golden, mit Schleifenband
function starSpot() {
  return `
  <g class="spot" data-spot="stern">
    <rect x="1000" y="270" width="80" height="110" fill="#000" opacity="0" />
    <g class="mover mover-d03star">
      <line x1="1040" y1="276" x2="1040" y2="306" stroke="#1a1f33" stroke-width="1.5" />
      <path d="${starPath(1040, 334, 28)}" fill="#ffcf3a" stroke="#c48a10" stroke-width="2" filter="url(#d03glow)" />
      <path d="M1036 360 q -8 12 -2 22 M1044 360 q 8 12 2 22" stroke="#c8102e" stroke-width="3" fill="none" stroke-linecap="round" />
    </g>
    ${giftBox(1040, 340, '#7b3fb5', '#ffd34d', 0.75)}
  </g>`;
}

function ground() {
  let s = `
  <rect x="0" y="600" width="1600" height="300" fill="url(#d03ground)" />
  <path d="M0 610 C 300 596, 600 616, 800 604 S 1300 596, 1600 612 L1600 640 L0 640Z" fill="#eef4ff" opacity=".8" />`;
  for (let i = 0; i < 140; i++) {
    const y = r(640, 900);
    s += `<ellipse cx="${f(r(0, 1600))}" cy="${f(y)}" rx="${f(8 + (y - 600) / 30)}" ry="${f(3 + (y - 600) / 80)}" fill="#8b97b5" opacity=".18" />`;
  }
  // Fußspuren im Schnee
  for (let i = 0; i < 9; i++) {
    const x = 560 + i * 34, y = 880 - i * 26;
    s += `<ellipse cx="${x + (i % 2) * 14}" cy="${y}" rx="6" ry="9" fill="#b8c4dc" opacity=".6" />`;
  }
  return s;
}

function tree() {
  let t = '<g id="d03baum">';
  t += '<rect x="788" y="690" width="24" height="40" fill="#4a2e1a" />';
  const layers = [[440, 520, 120], [500, 600, 160], [570, 700, 200]];
  for (const [y0, y1, hw] of layers) {
    t += `<path d="M800 ${y0} L${800 - hw} ${y1} Q800 ${y1 + 20} ${800 + hw} ${y1}Z" fill="#1d5a3c" />`;
    t += `<path d="M800 ${y0} L${800 - hw * 0.8} ${y1 - 6} Q800 ${y1 + 6} ${800 - hw * 0.1} ${y1 - 4}Z" fill="#256e4a" />`;
    t += `<path d="M${800 - hw} ${y1} Q800 ${y1 + 20} ${800 + hw} ${y1} Q800 ${y1 + 6} ${800 - hw} ${y1}Z" fill="#f4f8ff" opacity=".85" />`;
  }
  const colors = ['#ff4d4d', '#ffd84d', '#4dd2ff', '#ff7de9', '#ffffff'];
  for (let i = 0; i < 46; i++) {
    const y = r(470, 700), spread = (y - 430) * 0.7;
    t += `<circle class="twinkle" style="--d:${r(0, 2).toFixed(2)}s" cx="${f(800 + r(-spread, spread))}" cy="${f(y)}" r="${f(r(3, 5))}" fill="${colors[i % colors.length]}" filter="url(#d03glow)" />`;
  }
  t += `<path d="${starPath(800, 428, 26)}" fill="#ffd34d" filter="url(#d03glow)" class="star-glow" />`;
  return t + '</g>';
}

// Bratwurststand (links vorne)
function grillStand() {
  return `
  <g id="d03grill">
    <rect x="150" y="560" width="300" height="190" fill="#7a4a2a" />
    <rect x="150" y="560" width="300" height="190" fill="url(#d03planks)" opacity=".5" />
    <path d="M130 500 L470 500 L450 470 L150 470Z" fill="#b3122a" />
    <path d="M130 500 q 21 18 42 0 q 21 18 42 0 q 21 18 42 0 q 21 18 42 0 q 21 18 42 0 q 21 18 42 0 q 21 18 42 0 q 21 18 42 0" fill="#f4f0e6" />
    <path d="M150 470 L450 470" stroke="#f4f8ff" stroke-width="8" stroke-linecap="round" />
    <rect x="156" y="500" width="8" height="64" fill="#5b3216" /><rect x="436" y="500" width="8" height="64" fill="#5b3216" />
    <rect x="200" y="436" width="200" height="34" rx="6" fill="#fdf3dc" stroke="#5b3216" stroke-width="2" />
    <text x="300" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#8a1a1a">Olma-Bratwurst</text>
    <rect x="140" y="556" width="320" height="14" fill="#5b3216" />
    <!-- Grill -->
    <rect x="300" y="536" width="130" height="22" rx="3" fill="#2b2b2b" />
    <rect x="304" y="530" width="122" height="8" fill="#ff6a1a" filter="url(#d03glow)" class="glow-pulse" />
    ${[0, 1, 2, 3].map(i => `<rect x="${312 + i * 28}" y="520" width="22" height="10" rx="5" fill="#d9a06a" stroke="#8a4a22" />`).join('')}
    <circle class="smoke" cx="340" cy="514" r="8" fill="#cfd8e6" opacity=".5" />
    <circle class="smoke" style="animation-delay:1.3s" cx="372" cy="514" r="8" fill="#cfd8e6" opacity=".5" />
    <circle class="smoke" style="animation-delay:2.6s" cx="404" cy="514" r="7" fill="#cfd8e6" opacity=".5" />
    <!-- Bürli-Korb -->
    <ellipse cx="260" cy="548" rx="34" ry="10" fill="#a0672e" />
    <circle cx="246" cy="540" r="9" fill="#e0a85a" /><circle cx="264" cy="537" r="9" fill="#d39a4c" /><circle cx="280" cy="542" r="8" fill="#e0a85a" />
  </g>`;
}

// Senftube (Ablenkung – an einer St. Galler Bratwurst undenkbar!)
function mustardSpot() {
  return `
  <g class="spot decoy" data-spot="senf">
    <rect x="168" y="500" width="60" height="62" fill="#000" opacity="0" />
    <rect x="184" y="518" width="26" height="40" rx="6" fill="#f2c214" stroke="#a07c08" stroke-width="2" />
    <path d="M190 518 L197 500 L204 518Z" fill="#c8102e" />
    <text x="197" y="544" text-anchor="middle" font-size="10" font-weight="700" fill="#7a5a00">SENF</text>
  </g>`;
}

// Holzkiste unter dem Bratwurststand
function crateSpot() {
  return `
  <g class="spot" data-spot="kiste">
    <rect x="250" y="660" width="120" height="110" fill="#000" opacity="0" />
    <rect x="262" y="700" width="96" height="62" fill="#a06a35" stroke="#5b3216" stroke-width="3" />
    <path d="M262 720 h96 M262 742 h96" stroke="#5b3216" stroke-width="2" />
    <text x="310" y="737" text-anchor="middle" font-size="11" font-weight="700" fill="#4a2a10">BÜRLI</text>
    ${giftBox(310, 690, '#2a8a4a', '#ffd34d', 0.8)}
    <g class="mover mover-d03cratelid">
      <rect x="256" y="690" width="108" height="12" rx="2" fill="#8b5a2b" stroke="#5b3216" stroke-width="2" />
      <!-- ein roter Zipfel lugt hervor -->
      <path d="M340 690 l10 -10 l4 12z" fill="#c8102e" />
    </g>
    <path d="M262 762 q 48 8 96 0" fill="#f4f8ff" opacity=".8" />
  </g>`;
}

// Punschstand (rechts vorne)
function punchStand() {
  let lights = '';
  for (let i = 0; i < 9; i++) lights += `<circle class="twinkle" style="--d:${(i * 0.3).toFixed(1)}s" cx="${1170 + i * 34}" cy="${494 + (i % 2) * 6}" r="4" fill="${['#ffd84d', '#ff4d4d', '#4dd2ff'][i % 3]}" filter="url(#d03glow)" />`;
  return `
  <g id="d03punsch">
    <rect x="1150" y="560" width="300" height="190" fill="#5e3a22" />
    <rect x="1150" y="560" width="300" height="190" fill="url(#d03planks)" opacity=".5" />
    <path d="M1130 490 L1470 490 L1450 450 L1150 450Z" fill="#1f5f3e" />
    <path d="M1150 450 L1450 450" stroke="#f4f8ff" stroke-width="8" stroke-linecap="round" />
    ${lights}
    <rect x="1156" y="490" width="8" height="70" fill="#3a2210" /><rect x="1436" y="490" width="8" height="70" fill="#3a2210" />
    <rect x="1200" y="416" width="200" height="32" rx="6" fill="#fdf3dc" stroke="#3a2210" stroke-width="2" />
    <text x="1300" y="439" text-anchor="middle" font-family="Georgia, serif" font-size="19" font-weight="700" fill="#1f5f3e">Kinderpunsch &amp; Tee</text>
    <rect x="1140" y="556" width="320" height="14" fill="#3a2210" />
    <!-- Tassen -->
    ${[0, 1, 2].map(i => `<g transform="translate(${1190 + i * 36} 532)"><rect x="-10" y="0" width="20" height="24" rx="3" fill="#f4f0e6" stroke="#8a4a22" /><path d="M10 6 q 8 2 0 12" stroke="#8a4a22" stroke-width="2" fill="none" /><path class="steam ${i % 2 ? 's2' : ''}" d="M-2 -4 q 4 -8 0 -16" stroke="#fff" stroke-width="3" fill="none" opacity=".5" /></g>`).join('')}
    <!-- Lebkuchenherzen -->
    ${[0, 1, 2].map(i => `<g class="d03-sway" style="animation-delay:${i * 0.7}s"><line x1="${1380 + i * 22}" y1="490" x2="${1380 + i * 22}" y2="506" stroke="#c8102e" /><path d="M${1380 + i * 22} 526 l-11 -11 a6 6 0 0 1 11 -6 a6 6 0 0 1 11 6z" fill="#a0581e" stroke="#fff" stroke-width="1.5" /></g>`).join('')}
  </g>`;
}

// Teekessel mit Deckel – darunter ein Geschenk
function kettleSpot() {
  return `
  <g class="spot" data-spot="kessel">
    <rect x="1272" y="470" width="96" height="92" fill="#000" opacity="0" />
    ${giftBox(1320, 520, '#c8102e', '#ffd34d', 0.7)}
    <path d="M1286 556 C 1280 520, 1296 506, 1320 506 C 1344 506, 1360 520, 1354 556Z" fill="#b87333" stroke="#6b3f1d" stroke-width="2" />
    <path d="M1354 530 q 16 -2 18 -18" stroke="#b87333" stroke-width="7" fill="none" stroke-linecap="round" />
    <path d="M1296 512 q 24 -34 48 0" stroke="#3a2210" stroke-width="3" fill="none" />
    <path class="steam" d="M1372 506 q 6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".6" />
    <path class="steam s2" d="M1378 504 q -6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".6" />
    <g class="mover mover-d03lid">
      <ellipse cx="1320" cy="506" rx="24" ry="6" fill="#9a5f28" stroke="#6b3f1d" stroke-width="2" />
      <circle cx="1320" cy="498" r="5" fill="#e5b33a" />
    </g>
  </g>`;
}

// Käseschlitten mit Laiben aus dem Appenzellerland
function cheeseSpot() {
  return `
  <g class="spot" data-spot="kaese">
    <rect x="1100" y="740" width="170" height="90" fill="#000" opacity="0" />
    <path d="M1108 806 h150 q 14 0 14 -14" stroke="#7a4a2a" stroke-width="6" fill="none" stroke-linecap="round" />
    <rect x="1114" y="786" width="140" height="12" rx="3" fill="#a06a35" />
    <path d="M1124 798 v8 M1244 798 v8" stroke="#7a4a2a" stroke-width="5" />
    ${giftBox(1150, 768, '#e36414', '#fff', 0.7)}
    <g class="mover mover-d03cheese">
      <ellipse cx="1180" cy="776" rx="44" ry="12" fill="#f0c04a" stroke="#b5861a" stroke-width="2" />
      <rect x="1136" y="760" width="88" height="16" fill="#f0c04a" />
      <ellipse cx="1180" cy="760" rx="44" ry="12" fill="#ffd86a" stroke="#b5861a" stroke-width="2" />
      <ellipse cx="1180" cy="748" rx="38" ry="10" fill="#e8b040" stroke="#b5861a" stroke-width="2" />
      <rect x="1142" y="738" width="76" height="10" fill="#e8b040" />
      <ellipse cx="1180" cy="738" rx="38" ry="10" fill="#ffd86a" stroke="#b5861a" stroke-width="2" />
      <circle cx="1168" cy="760" r="3" fill="#d9a030" /><circle cx="1194" cy="762" r="2.5" fill="#d9a030" />
      <path d="M1150 732 q 30 -10 60 0" stroke="#f4f8ff" stroke-width="5" fill="none" stroke-linecap="round" />
    </g>
  </g>`;
}

// Schneehaufen neben dem Baum – ein Band lugt hervor
function snowPileSpot() {
  return `
  <g class="spot" data-spot="schneehaufen">
    <rect x="590" y="730" width="120" height="80" fill="#000" opacity="0" />
    ${giftBox(650, 778, '#1f6fb2', '#fff', 0.75)}
    <g class="mover mover-d03snow">
      <path d="M594 806 C 600 760, 630 742, 652 744 C 680 740, 708 770, 708 806Z" fill="#eef4ff" />
      <path d="M612 790 C 624 770, 648 760, 668 766" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" />
      <path d="M680 760 l8 -14 l6 12" fill="none" stroke="#c8102e" stroke-width="4" stroke-linecap="round" />
      <ellipse cx="630" cy="800" rx="10" ry="3" fill="#b8c4dc" />
    </g>
    <!-- Schaufel -->
    <line x1="712" y1="806" x2="740" y2="730" stroke="#7a4a2a" stroke-width="5" />
    <path d="M700 812 l20 4 l6 -20 l-18 -6z" fill="#8c93a8" />
  </g>`;
}

// Bücherkiste vom Antiquar – der geheime Brief
function booksSpot() {
  const books = [['#8a1a1a', 34], ['#1f4f7a', 30], ['#3e6b3a', 38], ['#6b3f8a', 28], ['#a0672e', 34], ['#7a2a4a', 30]];
  let b = '';
  let x = 452;
  for (const [c, h] of books) {
    b += `<rect x="${x}" y="${770 - h}" width="14" height="${h}" fill="${c}" stroke="#0004" /><rect x="${x + 2}" y="${774 - h}" width="10" height="2" fill="#e5b33a" />`;
    x += 15;
  }
  return `
  <g class="spot" data-spot="buecher">
    <rect x="436" y="708" width="122" height="102" fill="#000" opacity="0" />
    ${b}
    ${scroll(497, 740)}
    <g class="mover mover-d03book">
      <rect x="490" y="728" width="16" height="44" fill="#c49a3a" stroke="#6d4f12" />
      <path d="M492 736 h12 M492 762 h12" stroke="#6d4f12" stroke-width="2" />
    </g>
    <rect x="444" y="768" width="106" height="40" fill="#7a4a2a" stroke="#4d2e18" stroke-width="3" />
    <text x="497" y="794" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#f3e3bf">ANTIQUARIAT</text>
    <path d="M444 768 q 53 -6 106 0" stroke="#f4f8ff" stroke-width="4" fill="none" />
  </g>`;
}

// Der Bär des heiligen Gallus mit seinem Holzscheit (Ablenkung)
function bearSpot() {
  return `
  <g class="spot decoy" data-spot="baer">
    <rect x="944" y="640" width="110" height="140" fill="#000" opacity="0" />
    <g class="rocker">
      <ellipse cx="1000" cy="730" rx="40" ry="44" fill="#6b4226" />
      <ellipse cx="1000" cy="742" rx="24" ry="28" fill="#8a5a36" />
      <circle cx="1000" cy="674" r="28" fill="#6b4226" />
      <circle cx="978" cy="652" r="10" fill="#6b4226" /><circle cx="1022" cy="652" r="10" fill="#6b4226" />
      <circle cx="978" cy="652" r="5" fill="#a87048" /><circle cx="1022" cy="652" r="5" fill="#a87048" />
      <ellipse cx="1000" cy="684" rx="12" ry="9" fill="#a87048" />
      <circle cx="1000" cy="680" r="4" fill="#222" />
      <circle cx="990" cy="668" r="3" fill="#222" /><circle cx="1010" cy="668" r="3" fill="#222" />
      <!-- Zipfelmütze -->
      <path d="M978 652 Q 1000 610 1036 628 L1022 652Z" fill="#c8102e" />
      <circle cx="1036" cy="628" r="6" fill="#fff" />
      <path d="M974 652 h52" stroke="#fff" stroke-width="7" stroke-linecap="round" />
      <!-- Holzscheit -->
      <rect x="962" y="712" width="80" height="18" rx="9" fill="#9a6a3a" stroke="#5b3216" stroke-width="2" transform="rotate(-12 1002 721)" />
      <circle cx="966" cy="728" r="8" fill="#c49a6a" stroke="#5b3216" stroke-width="2" />
      <ellipse cx="980" cy="774" rx="14" ry="7" fill="#5a361e" /><ellipse cx="1020" cy="774" rx="14" ry="7" fill="#5a361e" />
    </g>
  </g>`;
}

// Kleiner Wichtelchor vor der Kathedrale
function choir() {
  const singer = (x, color, d) => `
    <g class="d03-sing" style="--d:${d}s; animation-delay:${d}s">
      <path d="M${x - 16} 700 Q${x} 640 ${x + 16} 700Z" fill="${color}" />
      <circle cx="${x}" cy="642" r="11" fill="#f2c9a0" />
      <ellipse cx="${x}" cy="648" rx="3" ry="4" fill="#5a2a1a" />
      <path d="M${x - 12} 636 Q${x + 2} 600 ${x + 18} 616 L${x + 12} 636Z" fill="${color}" />
      <path d="M${x - 13} 636 h26" stroke="#fff" stroke-width="5" stroke-linecap="round" />
      <rect x="${x - 10}" y="664" width="20" height="14" fill="#f3e3bf" stroke="#8a6a3a" />
    </g>`;
  const notes = [[880, 0], [905, 1.2], [930, 2.4], [895, 1.8]].map(([x, d]) =>
    `<text class="d03-note" style="animation-delay:${d}s" x="${x}" y="610" font-size="22" fill="#ffe8a6">${d % 1.2 ? '♪' : '♫'}</text>`).join('');
  return `<g id="d03chor" pointer-events="none">${singer(872, '#2a6a4a', 0)}${singer(904, '#b3122a', 0.4)}${singer(936, '#1f4f7a', 0.8)}${notes}</g>`;
}

function snowfall() {
  let s = '<g pointer-events="none">';
  for (let i = 0; i < 110; i++) {
    s += `<circle class="d03-snow" style="--d:${r(0, 12).toFixed(2)}s;--t:${r(9, 16).toFixed(2)}s;--x:${r(-40, 40).toFixed(0)}px" cx="${f(r(0, 1600))}" cy="-20" r="${f(r(1.2, 3.6))}" fill="#fff" opacity="${f(r(0.55, 1))}" />`;
  }
  return s + '</g>';
}

export function buildSvg() {
  seed = 33;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sternennacht in St. Gallen">
  <defs>
    <linearGradient id="d03sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a22" /><stop offset=".55" stop-color="#16224d" /><stop offset="1" stop-color="#3a3f72" /></linearGradient>
    <linearGradient id="d03ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d5ec" /><stop offset="1" stop-color="#8e9cc0" /></linearGradient>
    <linearGradient id="d03aurora" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3dffb0" /><stop offset=".5" stop-color="#5ad1ff" /><stop offset="1" stop-color="#b26bff" /></linearGradient>
    <radialGradient id="d03doorGlow" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".9" /><stop offset="1" stop-color="#ffcf6a" stop-opacity="0" /></radialGradient>
    <radialGradient id="d03sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d03warm" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#ffb35c" stop-opacity=".22" /><stop offset="1" stop-color="#ffb35c" stop-opacity="0" /></radialGradient>
    <radialGradient id="d03vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".5" /></radialGradient>
    <pattern id="d03planks" width="30" height="190" patternUnits="userSpaceOnUse"><rect width="30" height="190" fill="none" /><line x1="0" y1="0" x2="0" y2="190" stroke="#2a180c" stroke-width="2" /></pattern>
    <filter id="d03glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  </defs>
  ${sky()}
  ${cathedral()}
  ${oldTown()}
  ${erkerSpot()}
  ${pigeonSpot()}
  ${ground()}
  <rect x="300" y="420" width="1000" height="420" fill="url(#d03warm)" pointer-events="none" />
  ${starGarland()}
  ${starSpot()}
  ${tree()}
  ${choir()}
  ${grillStand()}
  ${mustardSpot()}
  ${crateSpot()}
  ${punchStand()}
  ${kettleSpot()}
  ${cheeseSpot()}
  ${snowPileSpot()}
  ${booksSpot()}
  ${bearSpot()}
  ${snowfall()}
  <rect width="1600" height="900" fill="url(#d03vignette)" pointer-events="none" />
</svg>`;
}

export const DAY03 = {
  day: 3,
  title: 'Sternennacht in St. Gallen',
  intro: 'Über den Gassen der St. Galler Altstadt leuchten hunderte Sterne, vor der Kathedrale duftet es nach ' +
    'Bratwurst und Punsch, und ein kleiner Wichtelchor singt gegen die Kälte an. Zwischen Marktständen, Erkern und ' +
    'Schneehaufen sind Geschenke versteckt – und irgendwo wartet ein geheimer Brief. Halte die Augen offen!',
  buildSvg,
  spots: [
    { id: 'erker', kind: 'gift', giftId: 'fueller' },
    { id: 'stern', kind: 'gift', giftId: 'citymap' },
    { id: 'kiste', kind: 'gift', giftId: 'gusseisen' },
    { id: 'kessel', kind: 'gift', giftId: 'teedose' },
    { id: 'kaese', kind: 'gift', giftId: 'kaesefondue' },
    { id: 'schneehaufen', kind: 'gift', giftId: 'mikroskop' },
    { id: 'buecher', kind: 'message' },
    { id: 'senf', kind: 'decoy', text: 'Senf zur St. Galler Bratwurst?! Der Grillmeister fällt fast in Ohnmacht. Hier gibt es nur Bürli – und keine Geschenke.' },
    { id: 'baer', kind: 'decoy', text: 'Der Bär des heiligen Gallus schleppt brav sein Holzscheit. Geschenke trägt er nicht – er ist schon genug beschäftigt.' },
    { id: 'taube', kind: 'decoy', text: 'Gurr! Die Stadttaube plustert sich auf und schaut dich vorwurfsvoll an. Sie hat nur Brotkrümel versteckt.' },
    { id: 'glocke', kind: 'decoy', text: 'BIMM-BAMM! Die Domglocke dröhnt dir in den Ohren. Leider bimmelt sie nur – Geschenke hat sie keine.' },
  ],
};
