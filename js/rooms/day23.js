// Tag 23 · Nachtschicht im Wichtel-Postamt
// Die Nacht vor Heiligabend im Wichtel-Postamt von Pfronten: Fließband, Rohrpost, Sortierregal und der dampfende
// Stempel-O-Mat laufen auf Hochtouren, während draußen ein Rentier ungeduldig durchs Fenster schaut.

let seed = 2323;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => Number(n).toFixed(1);
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d23sparkle)" />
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
      <circle r="38" fill="url(#d23sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

const glitter = (x, y, d = 0, s = 1, c = '#fff8e8') =>
  `<path class="twinkle" style="--d:${f(d)}s" d="M${f(x)} ${f(y - 7 * s)} l${f(2 * s)} ${f(5 * s)} l${f(5 * s)} ${f(2 * s)} l${f(-5 * s)} ${f(2 * s)} l${f(-2 * s)} ${f(5 * s)} l${f(-2 * s)} ${f(-5 * s)} l${f(-5 * s)} ${f(-2 * s)} l${f(5 * s)} ${f(-2 * s)}z" fill="${c}" />`;

const BULBS = ['#ff5a5a', '#ffd84d', '#58c8ff', '#8dff7a', '#ff9df0'];

function lights(x1, y1, x2, y2, sag = 24, n = 10) {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag;
  return `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#14261c" stroke-width="2" fill="none" />` + times(n - 1, k => {
    const t = (k + 1) / n;
    const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    return `<circle class="twinkle" style="--d:${f(r(0, 2.4))}s" cx="${f(x)}" cy="${f(y + 5)}" r="4.5" fill="${BULBS[k % 5]}" />`;
  });
}

// Kleiner Wichtel (Fußpunkt bei 0/0)
const wichtel = (x, y, s, hat, coat, extra = '') => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-15 -4 h12 v6 h-15 q 0 -5 3 -6Z M15 -4 h-12 v6 h15 q 0 -5 -3 -6Z" fill="#2a1a12" />
    <path d="M-18 -4 L-14 -44 Q 0 -54 14 -44 L18 -4Z" fill="${coat}" />
    <rect x="-17" y="-22" width="34" height="6" fill="#2a1a12" /><rect x="-4" y="-23" width="8" height="8" fill="#e0b040" />
    <circle cy="-54" r="14" fill="#f2c9a0" />
    <path d="M-14 -53 q -2 32 14 34 q 16 -2 14 -34 q -14 12 -28 0Z" fill="#f4efe6" />
    <circle cy="-52" r="4" fill="#e89a80" />
    <circle cx="-6" cy="-58" r="1.8" fill="#222" /><circle cx="6" cy="-58" r="1.8" fill="#222" />
    <path d="M-17 -61 Q -4 -104 14 -100 Q 8 -84 17 -61Z" fill="${hat}" /><rect x="-18" y="-65" width="36" height="8" rx="4" fill="#fff" />
    <circle cx="14" cy="-100" r="5" fill="#fff" />
    ${extra}
  </g>`;

function defs() {
  const lin = (id, ...st) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}" />`).join('')}</linearGradient>`;
  const rad = (id, ...st) => `<radialGradient id="${id}">${st.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}" />`).join('')}</radialGradient>`;
  return `<defs>
    ${lin('d23wall', [0, '#5e3720'], [1, '#a06a3c'])}
    ${lin('d23floor', [0, '#8a5a34'], [1, '#4e2e18'])}
    ${lin('d23night', [0, '#0a1638'], [1, '#5566a0'])}
    ${lin('d23snow', [0, '#ffffff'], [1, '#8fa2cc'])}
    ${lin('d23brass', [0, '#f6d98a'], [0.5, '#c8963a'], [1, '#8a5e1c'])}
    ${lin('d23green', [0, '#3f8a72'], [1, '#17483a'])}
    ${lin('d23yellow', [0, '#ffdc4a'], [1, '#d89a10'])}
    ${lin('d23sack', [0, '#d8bc8c'], [1, '#a07c48'])}
    ${lin('d23belt', [0, '#4a4e5c'], [1, '#22242e'])}
    ${rad('d23warm', [0, '#ffdf90', 0.7], [1, '#ffb347', 0])}
    ${rad('d23sparkle', [0, '#fff7c2', 0.95], [0.6, '#ffd34d', 0.35], [1, '#ffd34d', 0])}
    <radialGradient id="d23vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#1a0a00" stop-opacity=".6" /></radialGradient>
    <clipPath id="d23pane"><rect x="630" y="185" width="340" height="215" rx="8" /></clipPath>
  </defs>`;
}

const parcel = (x, y, w, h, c, rib) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#0003" stroke-width="2" /><path d="M${x + w / 2} ${y} v${h} M${x} ${y + h * 0.45} h${w}" stroke="${rib}" stroke-width="${f(Math.max(4, w * 0.09))}" /><path d="M${x + w / 2} ${y} q -16 -18 -20 -4 q 4 8 20 4 q 16 4 20 -4 q -4 -14 -20 4" fill="${rib}" />`;

function room() {
  return `
  <rect width="1600" height="650" fill="url(#d23wall)" />
  ${times(23, i => `<path d="M${i * 72} 0 V650" stroke="#3e2210" stroke-width="3" opacity=".55" /><path d="M${i * 72 + 30} ${f(r(80, 600))} q 8 10 0 20" stroke="#3e2210" stroke-width="2" fill="none" opacity=".4" />`)}
  <rect y="14" width="1600" height="20" fill="#3e2210" /><rect y="622" width="1600" height="28" fill="#4a2a14" />
  <path d="M0 650 H1600 V900 H0Z" fill="url(#d23floor)" />
  ${times(6, i => `<path d="M0 ${672 + i * i * 7 + i * 14} H1600" stroke="#341c0c" stroke-width="3" opacity=".6" />`)}
  ${times(26, i => `<path d="M${f(r(0, 1600))} ${672 + (i % 5) * 38} v24" stroke="#341c0c" stroke-width="3" opacity=".5" />`)}
  <!-- Hängebahn mit Päckchen -->
  <rect y="34" width="1600" height="7" fill="#2a2a34" />
  <g class="d23-rail">${times(12, i => { const x = i * 160 - 100, c = ['#c8102e', '#2b8a5a', '#2f6fb8', '#e0a100'][i % 4]; return `<path d="M${x} 38 v18" stroke="#c8ccd8" stroke-width="3" /><circle cx="${x}" cy="40" r="6" fill="#c8ccd8" />${parcel(x - 19, 60, 38, 28, c, i % 4 === 3 ? '#c8102e' : '#ffd34d')}`; })}</g>`;
}

// Fenster mit Burgruine Falkenstein
function windowScene() {
  return `
  <g clip-path="url(#d23pane)">
    <rect x="630" y="185" width="340" height="215" fill="url(#d23night)" />
    ${times(34, () => `<circle class="twinkle" style="--d:${f(r(0, 4))}s" cx="${f(r(634, 966))}" cy="${f(r(188, 290))}" r="${f(r(0.7, 1.8))}" fill="#fff" />`)}
    <circle cx="690" cy="225" r="18" fill="#fff7dc" /><circle class="glow-pulse" cx="690" cy="225" r="42" fill="url(#d23warm)" />
    <path d="M620 370 L700 300 L750 325 L836 252 L886 320 L930 290 L990 350 V410 H620Z" fill="url(#d23snow)" />
    <!-- Burgruine auf dem Gipfel -->
    <g transform="translate(18 0)"><path d="M800 256 v-26 h6 v6 h7 v-10 h8 v7 h7 v-5 h7 v28Z" fill="#33406a" /><rect x="808" y="240" width="5" height="8" fill="#ffd87a" /><rect x="823" y="238" width="5" height="8" fill="#ffd87a" /></g>
    <path d="M620 385 Q 720 345 800 372 T 990 365 V410 H620Z" fill="#dfe8f8" />
    ${times(9, i => { const x = 640 + i * 26, y = 384 + (i % 3) * 5; return `<path d="M${x} ${y - 38} l12 38 h-24Z" fill="#1c4038" /><path d="M${x} ${y - 38} l5 16 h-10Z" fill="#fff" />`; })}
    ${times(30, () => `<circle class="snow" style="--d:${f(r(0, 7))}s;--t:${f(r(5, 9))}s;--x:${f(r(-20, 20))}px" cx="${f(r(630, 970))}" cy="180" r="${f(r(1, 2.6))}" fill="#fff" />`)}
  </g>`;
}

// Rentier schaut durchs Fenster (Ablenkung)
function rentierSpot() {
  return `
  <g class="spot decoy" data-spot="rentier">
    <rect x="852" y="282" width="112" height="116" fill="transparent" />
    <g class="d23-peek">
      <path d="M892 330 q -26 -14 -22 -42 M880 312 l-16 -8 M926 330 q 26 -14 22 -42 M938 312 l16 -8" stroke="#8a6238" stroke-width="6" fill="none" stroke-linecap="round" />
      <path d="M886 342 l-22 -6 q 4 16 20 16Z M932 342 l22 -6 q -4 16 -20 16Z" fill="#8a5a34" />
      <path d="M884 336 q 25 -20 50 0 l-5 44 q -20 18 -40 0Z" fill="#9c6a3e" /><ellipse cx="909" cy="378" rx="22" ry="17" fill="#c89a6a" />
      <circle cx="898" cy="348" r="5" fill="#fff" /><circle cx="920" cy="348" r="5" fill="#fff" /><circle cx="899" cy="350" r="3" fill="#111" /><circle cx="919" cy="350" r="3" fill="#111" />
      <circle class="glow-pulse" cx="909" cy="372" r="20" fill="#ff5a4a" opacity=".35" /><circle cx="909" cy="372" r="9" fill="#e0202a" />
    </g>
    <ellipse class="steam" cx="880" cy="386" rx="16" ry="8" fill="#fff" opacity=".4" />
  </g>
  <!-- Rahmen -->
  <rect x="624" y="179" width="352" height="227" rx="10" fill="none" stroke="#3e2210" stroke-width="16" /><path d="M800 185 V400 M630 280 H970" stroke="#3e2210" stroke-width="8" pointer-events="none" />
  <path d="M632 398 q 60 -24 120 -4 h-120Z" fill="#fff" pointer-events="none" />
  <rect x="604" y="408" width="392" height="14" rx="3" fill="#6e4020" />
  ${[650, 726, 874, 950].map((x, i) => `<rect x="${x - 6}" y="380" width="12" height="28" fill="#f4e8d0" /><path class="flame f${(i % 3) + 1}" d="M${x} 360 q 9 12 0 20 q -9 -8 0 -20Z" fill="#ffb347" /><circle class="glow-pulse" cx="${x}" cy="370" r="34" fill="url(#d23warm)" pointer-events="none" />`).join('')}
  <g pointer-events="none">${lights(616, 176, 984, 176, 30, 16)}</g>`;
}

const SX = 72, SY = 160, CW = 68, CH = 80;
const letter = (x, y, w, c, rot = 0) => `<g transform="rotate(${rot} ${x + w / 2} ${y})"><rect x="${x}" y="${y}" width="${w}" height="${f(w * 0.62)}" fill="${c}" stroke="#a89878" /><path d="M${x} ${y} l${w / 2} ${f(w * 0.34)} l${w / 2} ${f(-w * 0.34)}" stroke="#a89878" fill="none" /><circle cx="${x + w / 2}" cy="${f(y + w * 0.34)}" r="3.4" fill="#c8102e" /></g>`;

// Sortierregal
function shelf() {
  const names = ['Arbon', 'Lindau', 'Isny', 'Island', 'Hochgrat', 'Kempten', 'Säntis', 'Wangen', 'Irland', 'Bodensee', 'Nordpol', 'Alpsee', 'Mond', 'Egnach', 'Sofa', 'Ifen', 'St. Gallen', 'Schorn-', 'stein 3', 'Oma', 'Opa', 'Egal', 'Retour', 'Kekse', 'Eilig!', 'Eiliger!', 'Zu spät', 'Ravensb.', 'Tannen', 'Wichtel'];
  const free = { 7: 1, 21: 1 };
  return `
  <rect x="${SX - 14}" y="${SY - 16}" width="${CW * 6 + 28}" height="${CH * 5 + 100}" rx="6" fill="#6e4020" stroke="#3e2210" stroke-width="4" />
  ${times(30, i => {
    const x = SX + (i % 6) * CW, y = SY + Math.floor(i / 6) * CH;
    const inside = free[i] ? '' : times(1 + (i * 7) % 4, k => letter(x + 9 + k * 2, y + 36 - k * 9, 42, ['#fff8e6', '#ffe0e0', '#e0ecff', '#e6f6e0'][(i + k) % 4], (i * 5 + k * 7) % 13 - 6));
    return `<rect x="${x + 3}" y="${y + 3}" width="${CW - 6}" height="${CH - 6}" fill="#2e180a" />${inside}<rect x="${x + 6}" y="${y + CH - 16}" width="${CW - 12}" height="12" rx="2" fill="url(#d23brass)" /><text x="${x + CW / 2}" y="${y + CH - 6.5}" font-family="Georgia, serif" font-size="9.5" font-weight="bold" fill="#3e2210" text-anchor="middle">${names[i]}</text>`;
  })}
  ${times(3, i => `<rect x="${SX + i * 136}" y="${SY + CH * 5 + 8}" width="132" height="66" rx="3" fill="#8a5630" stroke="#3e2210" stroke-width="3" /><circle cx="${SX + 66 + i * 136}" cy="${SY + CH * 5 + 40}" r="6" fill="url(#d23brass)" />`)}
  <g pointer-events="none">${lights(SX - 14, SY - 14, SX + CW * 6 + 14, SY - 14, 18, 16)}</g>`;
}

// Fach „Egal“: Geschenk hinter einem Briefbündel
function fachSpot() {
  const x = SX + 3 * CW, y = SY + 3 * CH;
  return `
  <g class="spot" data-spot="fach">
    <rect x="${x + 2}" y="${y + 2}" width="${CW - 4}" height="${CH - 18}" fill="#2e180a" />
    ${giftBox(x + 34, y + 46, '#2f6fb8', '#ffd34d', 0.72)}
    <g class="mover mover-d23letters">${[0, 1, 2, 3, 4].map(k => `<rect x="${x + 10}" y="${y + 54 - k * 9}" width="48" height="8" fill="${k % 2 ? '#fff8e6' : '#f0dcc0'}" stroke="#a89878" />`).join('')}<path d="M${x + 34} ${y + 17} v46" stroke="#c8102e" stroke-width="4" /></g>
    <path d="M${x + 50} ${y + 62} q 12 -4 12 10 q -4 10 2 18 l-10 -2 q -2 -14 -6 -18Z" fill="#ffd34d" stroke="#c89a20" />
    ${glitter(x + 56, y + 20, 0.4, 0.7)}
  </g>`;
}

// Maus schläft im Fach (Ablenkung)
function mausSpot() {
  const x = SX + CW, y = SY + CH;
  return `
  <g class="spot decoy" data-spot="maus">
    <rect x="${x + 2}" y="${y + 2}" width="${CW - 4}" height="${CH - 4}" fill="transparent" />
    <rect x="${x + 6}" y="${y + 50}" width="56" height="12" rx="6" fill="#c8384a" />
    <g class="d22-breathe"><ellipse cx="${x + 36}" cy="${y + 44}" rx="20" ry="13" fill="#a8a4b0" /><circle cx="${x + 18}" cy="${y + 44}" r="10" fill="#b8b4c0" /><circle cx="${x + 20}" cy="${y + 34}" r="6" fill="#e8a8b4" /><circle cx="${x + 9}" cy="${y + 46}" r="2.4" fill="#e06a7a" /><path d="M${x + 13} ${y + 42} q 3 3 6 0" stroke="#222" stroke-width="1.6" fill="none" /></g>
    <path d="M${x + 24} ${y + 50} q 16 -16 34 0 v8 h-34Z" fill="#2b8a5a" /><path d="M${x + 30} ${y + 46} v12 M${x + 40} ${y + 43} v14 M${x + 50} ${y + 46} v12" stroke="#fff" stroke-width="2" />
    <text class="d22-zzz" x="${x + 8}" y="${y + 24}" font-family="Georgia, serif" font-size="15" font-style="italic" fill="#fff">zZ</text>
  </g>`;
}

// Gelber Briefkasten
function kastenSpot() {
  return `
  <g class="spot" data-spot="kasten">
    <rect x="508" y="440" width="88" height="132" fill="transparent" />
    <rect x="512" y="452" width="80" height="116" rx="6" fill="#7a5608" />
    ${giftBox(552, 520, '#7b2d8b', '#ffd34d', 0.85)}
    <g class="mover mover-d23box">
      <rect x="512" y="482" width="80" height="86" rx="4" fill="url(#d23yellow)" stroke="#9a6a08" stroke-width="2" />
      <path d="M534 520 q 0 -16 18 -16 q 18 0 18 16 M528 528 h48" stroke="#222" stroke-width="5" fill="none" /><circle cx="552" cy="528" r="5" fill="#222" /><circle cx="584" cy="536" r="4" fill="#9a6a08" />
      <text x="552" y="556" font-family="Helvetica, Arial, sans-serif" font-size="11" font-weight="bold" fill="#222" text-anchor="middle">WICHTELPOST</text>
    </g>
    <path d="M508 482 v-22 q 0 -16 16 -16 h56 q 16 0 16 16 v22Z" fill="url(#d23yellow)" stroke="#9a6a08" stroke-width="2" /><rect x="522" y="462" width="60" height="9" rx="4" fill="#33240a" />
    <path d="M560 466 q 10 4 8 20 l-9 -4 q 2 -8 -6 -14Z" fill="#c060d8" />
    ${glitter(586, 484, 1, 0.7)}
  </g>`;
}

// Rohrpost mit geheimem Brief in der Kapsel
function rohrSpot() {
  const tube = 'stroke="url(#d23brass)" stroke-width="22" fill="none" stroke-linejoin="round"';
  return `
  <path d="M276 146 V112 H1050 V196" ${tube.replace('url(#d23brass)', '#8a5e1c').replace('22', '26')} /><path d="M276 146 V112 H1050 V196" ${tube.replace('url(#d23brass)', '#d8a84a')} /><path d="M284 107 H1042" stroke="#fff0c0" stroke-width="4" opacity=".7" />
  <path d="M1050 112 H1310 V262" stroke="#8a5e1c" stroke-width="26" fill="none" /><path d="M1050 112 H1310 V262" stroke="#d8a84a" stroke-width="22" fill="none" />
  ${[420, 560, 1060, 1180].map(x => `<rect x="${x}" y="97" width="12" height="30" rx="2" fill="#8a5e1c" />`).join('')}
  <g class="spot" data-spot="rohr">
    <rect x="1012" y="190" width="76" height="226" fill="transparent" />
    <rect x="1022" y="200" width="56" height="196" rx="10" fill="#bfe4ee" opacity=".35" stroke="#e8f8ff" stroke-width="3" />
    ${scroll(1050, 346, 0.8)}
    <g class="mover mover-d23capsule">
      <rect x="1030" y="312" width="40" height="66" rx="14" fill="#f3e3bf" stroke="#b79a62" stroke-width="2" /><path d="M1038 326 h24 M1038 334 h24 M1038 350 h24" stroke="#b79a62" stroke-width="2" /><circle cx="1050" cy="343" r="5" fill="#b3122a" />
      <rect x="1026" y="304" width="48" height="16" rx="5" fill="url(#d23brass)" stroke="#8a5e1c" /><rect x="1026" y="372" width="48" height="16" rx="5" fill="url(#d23brass)" stroke="#8a5e1c" />
    </g>
    <path d="M1030 212 V380" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round" />
    <rect x="1014" y="190" width="72" height="18" rx="4" fill="url(#d23brass)" stroke="#8a5e1c" /><rect x="1014" y="392" width="72" height="20" rx="4" fill="url(#d23brass)" stroke="#8a5e1c" />
    ${glitter(1072, 300, 0.2, 0.8)}
  </g>
  <!-- Countdown-Schild -->
  <path d="M700 118 v14 M900 118 v14" stroke="#222" stroke-width="3" />
  <rect x="664" y="98" width="272" height="52" rx="8" fill="#17386e" stroke="#ffd87a" stroke-width="4" /><text x="800" y="133" font-family="Georgia, serif" font-size="26" font-weight="bold" fill="#ffe9a8" text-anchor="middle">Noch 1× schlafen!</text>`;
}

const gear = (x, y, R, cls, c) => `<g transform="translate(${x} ${y})"><g class="${cls}">${times(10, i => `<rect x="-5" y="${-R - 7}" width="10" height="14" fill="${c}" transform="rotate(${i * 36})" />`)}<circle r="${R}" fill="${c}" /><circle r="${f(R * 0.55)}" fill="#17483a" /><path d="M${-R + 3} 0 H${R - 3} M0 ${-R + 3} V${R - 3}" stroke="${c}" stroke-width="6" /><circle r="6" fill="#5a3a10" /></g></g>`;

// Stempel-O-Mat
function machine() {
  return `
  <path d="M1262 262 h96 l-14 34 h-68Z" fill="url(#d23brass)" stroke="#8a5e1c" stroke-width="2" />
  <rect x="1150" y="292" width="330" height="352" rx="16" fill="url(#d23green)" stroke="#0e2e24" stroke-width="5" />
  ${times(9, i => `<circle cx="${1168 + i * 37}" cy="308" r="4" fill="#e0b040" /><circle cx="${1168 + i * 37}" cy="630" r="4" fill="#e0b040" />`)}
  <rect x="1180" y="322" width="270" height="40" rx="6" fill="#0e2e24" stroke="#e0b040" stroke-width="2" /><text x="1315" y="350" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="#ffd87a" text-anchor="middle">STEMPEL-O-MAT 24</text>
  <!-- Stempelfenster -->
  <rect x="1178" y="376" width="116" height="112" rx="8" fill="#ffcf70" stroke="#e0b040" stroke-width="4" /><rect x="1184" y="470" width="104" height="14" fill="#5a3218" />
  <rect x="1204" y="448" width="64" height="24" fill="#fffef4" stroke="#a89878" /><path d="M1212 456 h26 M1212 463 h18" stroke="#888" stroke-width="2" /><circle cx="1254" cy="460" r="8" fill="none" stroke="#c8102e" stroke-width="2.5" />
  <g class="d23-stamp"><rect x="1230" y="378" width="12" height="34" fill="#8a8e9c" /><rect x="1216" y="410" width="40" height="16" rx="3" fill="#c8102e" /></g>
  ${gear(1346, 418, 26, 'd23-gear', '#e0b040')}${gear(1400, 440, 20, 'd23-gear rev', '#c8ccd8')}
  <!-- Druckanzeige -->
  <circle cx="1432" cy="392" r="22" fill="#fffef4" stroke="#e0b040" stroke-width="4" /><path d="M1418 400 a16 16 0 0 1 22 -20" stroke="#2b8a5a" stroke-width="4" fill="none" /><path d="M1440 380 a16 16 0 0 1 7 18" stroke="#c8102e" stroke-width="4" fill="none" /><g class="d23-needle"><circle cx="1432" cy="392" r="14" fill="transparent" /><path d="M1432 392 l10 -10" stroke="#222" stroke-width="3" /></g>
  <text x="1346" y="510" font-family="Georgia, serif" font-size="13" font-style="italic" fill="#cfe8dc" text-anchor="middle">Heute: 24.000 Briefe</text>
  <ellipse class="steam" cx="1478" cy="300" rx="16" ry="12" fill="#fff" opacity=".5" /><ellipse class="steam s2" cx="1160" cy="296" rx="14" ry="10" fill="#fff" opacity=".5" />`;
}

// Wartungsklappe der Maschine
function klappeSpot() {
  return `
  <g class="spot" data-spot="klappe">
    <rect x="1176" y="522" width="112" height="98" fill="transparent" />
    <rect x="1182" y="528" width="100" height="86" rx="4" fill="#0a1a14" />
    ${giftBox(1232, 584, '#c8102e', '#ffd34d', 0.85)}
    <g class="mover mover-d23hatch">
      <rect x="1182" y="528" width="100" height="86" rx="4" fill="#4a9a82" stroke="#e0b040" stroke-width="3" /><path d="M1194 544 h76 M1194 554 h76 M1194 564 h76" stroke="#17483a" stroke-width="4" /><text x="1232" y="592" font-family="Helvetica, Arial, sans-serif" font-size="12" font-weight="bold" fill="#0e2e24" text-anchor="middle">WARTUNG</text><circle cx="1270" cy="600" r="4" fill="#e0b040" />
    </g>
    <!-- eingeklemmtes Geschenkpapier -->
    <path d="M1276 566 l20 -8 l-4 12 l8 8 l-22 4Z" fill="#c8102e" stroke="#7a0818" /><circle cx="1287" cy="570" r="2.4" fill="#fff" />
    ${glitter(1296, 548, 0.7, 0.7)}
  </g>`;
}

// Roter Knopf (Ablenkung)
function knopfSpot() {
  return `
  <g class="spot decoy" data-spot="knopf">
    <rect x="1356" y="524" width="110" height="98" fill="#e8c020" stroke="#222" stroke-width="3" /><path d="M1356 536 l12 -12 h16 l-28 28Z" fill="#222" />
    <circle cx="1411" cy="566" r="27" fill="#444" /><circle class="twinkle" cx="1411" cy="566" r="24" fill="#ff5a4a" /><circle cx="1411" cy="562" r="20" fill="#e0202a" /><ellipse cx="1404" cy="554" rx="8" ry="4" fill="#fff" opacity=".6" />
    <text x="1411" y="612" font-family="Helvetica, Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#222" text-anchor="middle">NICHT DRÜCKEN</text>
  </g>`;
}

function belt() {
  return `
  <!-- Wichtel am Band -->
  ${wichtel(666, 710, 1.95, '#c8102e', '#2b8a5a', '<g class="d23-wave"><path d="M14 -36 L36 -58" stroke="#2b8a5a" stroke-width="9" stroke-linecap="round" /><circle cx="37" cy="-60" r="5" fill="#f2c9a0" /></g>')}
  ${wichtel(836, 710, 1.85, '#2f6fb8', '#e07a1e', '<path d="M-14 -34 L-30 -26 M14 -34 L30 -26" stroke="#e07a1e" stroke-width="8" stroke-linecap="round" />')}
  <ellipse cx="780" cy="800" rx="470" ry="16" fill="#000" opacity=".25" />
  ${[370, 640, 920, 1180].map(x => `<rect x="${x}" y="680" width="16" height="116" fill="#3a3e4c" /><rect x="${x - 8}" y="790" width="32" height="8" fill="#22242e" />`).join('')}
  <rect x="330" y="640" width="900" height="44" rx="22" fill="url(#d23belt)" stroke="#111" stroke-width="3" />
  <path class="d23-belt" d="M350 644 H1210" stroke="#8a90a4" stroke-width="5" stroke-dasharray="22 14" />
  ${times(12, i => `<circle cx="${356 + i * 77}" cy="664" r="12" fill="#8a90a4" stroke="#22242e" stroke-width="3" /><circle cx="${356 + i * 77}" cy="664" r="3" fill="#22242e" />`)}
  ${parcel(548, 592, 62, 48, '#2b8a5a', '#ffd34d')}${parcel(722, 604, 50, 36, '#e0a100', '#c8102e')}${parcel(1100, 584, 66, 56, '#b06ac8', '#fff')}
  ${letter(872, 616, 38, '#fff8e6', -4)}`;
}

// Wichtel hat sich selbst eingepackt (Ablenkung)
function schlaeferSpot() {
  return `
  <g class="spot decoy" data-spot="schlaefer">
    <rect x="388" y="536" width="136" height="104" fill="transparent" />
    <g class="d22-breathe">
      <path d="M404 592 q -22 -30 -4 -48 q 24 6 34 40Z" fill="#e0a100" /><circle cx="399" cy="544" r="7" fill="#fff" /><circle cx="424" cy="588" r="15" fill="#f2c9a0" /><path d="M417 586 q 3 3 6 0 M428 586 q 3 3 6 0" stroke="#222" stroke-width="2" fill="none" /><rect x="402" y="570" width="38" height="8" rx="4" fill="#fff" />
    </g>
    <rect x="396" y="594" width="118" height="46" rx="3" fill="#c89a62" stroke="#8a6430" stroke-width="2" /><path d="M396 594 l-12 -14 h24 l12 14Z M514 594 l12 -14 h-24 l-12 14Z" fill="#dcb27a" stroke="#8a6430" />
    <rect x="440" y="604" width="62" height="26" fill="#fff" /><text x="471" y="615" font-family="Helvetica, Arial, sans-serif" font-size="8.5" fill="#222" text-anchor="middle">An: Südsee</text><text x="471" y="626" font-family="Helvetica, Arial, sans-serif" font-size="8.5" fill="#222" text-anchor="middle">Von: mir</text>
    <path d="M484 594 v-18 h14 q 6 6 -2 8 v10Z" fill="#5a3218" /><path d="M500 594 v-14 h14 q 6 6 -2 8 v6Z" fill="#5a3218" />
  </g>`;
}

// Verdächtiges Paket auf dem Band
function paketSpot() {
  return `
  <g class="spot" data-spot="paket">
    <rect x="928" y="542" width="134" height="98" fill="transparent" />
    <rect x="938" y="566" width="112" height="74" fill="#6a4820" />
    ${giftBox(994, 596, '#17788a', '#ffd34d', 0.9)}
    <path d="M938 586 h112 v54 h-112Z" fill="#c89a62" stroke="#8a6430" stroke-width="2" />
    <g transform="rotate(-3 994 614)"><rect x="948" y="597" width="92" height="34" fill="#fffef4" stroke="#999" /><text x="994" y="611" font-family="Comic Sans MS, cursive" font-size="10" fill="#222" text-anchor="middle">Hier ist ganz</text><text x="994" y="624" font-family="Comic Sans MS, cursive" font-size="10" fill="#222" text-anchor="middle">sicher nix drin!</text></g>
    <g class="mover mover-d23lid"><path d="M930 566 h128 v22 h-128Z" fill="#dcb27a" stroke="#8a6430" stroke-width="2" /><path d="M986 566 h16 v22 h-16Z" fill="#e8d8a0" opacity=".8" /></g>
    <path d="M1046 584 q 14 2 10 18 l-9 -4 q 2 -6 -6 -12Z" fill="#17a0b8" />
    ${glitter(1050, 560, 0.1, 0.7)}
  </g>`;
}

// Prall gefüllter Postsack
function sackSpot() {
  return `
  <ellipse cx="196" cy="838" rx="106" ry="13" fill="#000" opacity=".3" />
  <g class="spot" data-spot="sack">
    <rect x="104" y="660" width="184" height="176" fill="transparent" />
    ${letter(140, 682, 46, '#fff8e6', -18)}${letter(204, 678, 46, '#e0ecff', 14)}${letter(172, 670, 46, '#ffe0e0', -3)}
    ${giftBox(196, 700, '#e07a1e', '#fff', 1)}
    <g class="mover mover-d23sack">
      <path d="M136 712 q 60 22 120 0 q 46 60 26 112 q -86 24 -172 0 q -20 -52 26 -112Z" fill="url(#d23sack)" stroke="#7a5a2a" stroke-width="3" /><path d="M132 714 q 64 24 128 0 l-4 -14 q -60 20 -120 0Z" fill="#c8a870" stroke="#7a5a2a" stroke-width="2" />
      <path d="M150 740 q -14 40 -8 76 M240 740 q 14 40 8 76" stroke="#7a5a2a" stroke-width="3" fill="none" opacity=".6" /><text x="196" y="784" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="#8a1a2a" text-anchor="middle">NORDPOL</text>
    </g>
    <path d="M240 702 q 16 -14 20 0 q -6 10 -20 0 q 12 12 6 22 q -12 -6 -6 -22Z" fill="#ff9a3a" stroke="#b05a10" />
    ${glitter(270, 694, 0.9, 0.9)}
  </g>`;
}

// Teppich mit Beule
function teppichSpot() {
  return `
  <path d="M500 868 L560 812 H980 L1040 868Z" fill="#8a1a2a" /><path d="M520 862 L566 818 H974 L1020 862Z" fill="none" stroke="#ffd87a" stroke-width="3" />
  ${times(7, i => `<path d="M${590 + i * 60} 840 l10 -9 l10 9 l-10 9Z" fill="#ffd87a" opacity=".8" />`)}
  ${times(38, i => `<path d="M${502 + i * 14.4} 868 v7" stroke="#ffd87a" stroke-width="3" />`)}
  <g class="spot" data-spot="teppich">
    <rect x="850" y="770" width="150" height="92" fill="transparent" />
    <ellipse cx="926" cy="846" rx="66" ry="10" fill="#2a0a0a" opacity=".6" />
    ${giftBox(926, 824, '#2b8a5a', '#ffd34d', 0.9)}
    <g class="mover mover-d23rug"><path d="M854 850 q 22 -10 34 -44 q 38 -26 76 0 q 12 34 34 44 q -72 14 -144 0Z" fill="#a8243a" stroke="#6a0a18" stroke-width="2" /><path d="M886 816 q 40 -22 80 0 M874 836 q 52 -14 104 0" stroke="#ffd87a" stroke-width="3" fill="none" /></g>
    <path d="M980 846 l22 -2 l2 14 l-22 2Z" fill="#2b8a5a" /><path d="M990 845 l3 14" stroke="#ffd34d" stroke-width="4" />
    ${glitter(1008, 836, 0.5, 0.8)}
  </g>`;
}

// Endloser Wunschzettel (Ablenkung)
function wunschSpot() {
  return `
  ${wichtel(1322, 846, 1.75, '#7b2d8b', '#c8102e', '<circle cx="-6" cy="-58" r="5" fill="none" stroke="#222" stroke-width="1.6" /><circle cx="6" cy="-58" r="5" fill="none" stroke="#222" stroke-width="1.6" /><path d="M-1 -58 h2" stroke="#222" stroke-width="1.6" /><path d="M-14 -36 L-32 -42" stroke="#c8102e" stroke-width="8" stroke-linecap="round" />')}
  <g class="spot decoy" data-spot="wunsch">
    <path d="M1212 750 L1268 742 L1274 822 Q 1276 846 1240 852 H1130 Q 1100 852 1104 866 L1050 866 Q 1050 828 1110 826 H1210 Q 1222 826 1220 812Z" fill="#fff8e6" stroke="#b79a62" stroke-width="2" />
    <path d="M1206 742 q 34 -10 68 -8 v12 q -34 -2 -68 8Z" fill="#e6d0a0" stroke="#b79a62" />
    ${times(6, i => `<path d="M${1224 + i * 0.8} ${764 + i * 9} h${26 + (i * 7) % 14}" stroke="#7a6a8a" stroke-width="2.6" />`)}${times(9, i => `<path d="M${1112 + i * 11} 834 v${8 + (i % 3) * 2}" stroke="#7a6a8a" stroke-width="2.4" />`)}
  </g>
  <!-- Paketstapel rechts -->
  <g pointer-events="none"><ellipse cx="1505" cy="848" rx="100" ry="12" fill="#000" opacity=".3" />${parcel(1420, 768, 90, 78, '#2f6fb8', '#fff')}${parcel(1514, 780, 76, 66, '#c8102e', '#ffd34d')}${parcel(1462, 704, 84, 62, '#2b8a5a', '#ffd34d')}</g>`;
}

function foreground() {
  const lamp = x => `<circle class="glow-pulse" cx="${x}" cy="150" r="150" fill="url(#d23warm)" />`;
  return `
  <g pointer-events="none">
    ${lamp(560)}${lamp(1130)}
    ${times(6, i => { const x = [520, 600, 1110, 1130, 560, 1000][i]; return `<g class="d23-fly" style="animation-delay:${f(-i * 2.3)}s">${letter(x, 480, 26, '#fff8e6', i * 14 - 30)}</g>`; })}
    ${times(26, () => glitter(r(20, 1580), r(110, 640), r(0, 3), r(0.2, 0.4), '#ffe9a8'))}
  </g>`;
}

function buildSvg() {
  seed = 2323;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wichtel-Postamt in Pfronten in der Nacht vor Heiligabend">
  ${defs()}
  ${room()}
  ${windowScene()}
  ${rentierSpot()}
  ${shelf()}
  ${fachSpot()}
  ${mausSpot()}
  ${kastenSpot()}
  ${rohrSpot()}
  ${machine()}
  ${klappeSpot()}
  ${knopfSpot()}
  ${belt()}
  ${schlaeferSpot()}
  ${paketSpot()}
  ${sackSpot()}
  ${teppichSpot()}
  ${wunschSpot()}
  ${foreground()}
  <rect width="1600" height="900" fill="url(#d23vignette)" pointer-events="none" />
</svg>`;
}

export const DAY23 = {
  day: 23,
  title: 'Nachtschicht im Wichtel-Postamt',
  intro: 'Noch einmal schlafen! Aber im Wichtel-Postamt von Pfronten schläft heute fast niemand: Das Fließband rattert, ' +
    'die Rohrpost zischt, und der Stempel-O-Mat 24 dampft wie eine Suppenküche. Draußen schneit es auf die Burgruine ' +
    'Falkenstein, und ein gewisses Rentier drückt sich ungeduldig die Nase an der Scheibe platt. In der ganzen Hektik sind ' +
    'sechs Geschenke und ein geheimer Brief nicht dort gelandet, wo sie hingehören. Hilfst du beim Nachsortieren?',
  buildSvg,
  spots: [
    { id: 'fach', kind: 'gift', giftId: 'tischkicker' },
    { id: 'kasten', kind: 'gift', giftId: 'kurbelspieluhr' },
    { id: 'klappe', kind: 'gift', giftId: 'mangochili' },
    { id: 'paket', kind: 'gift', giftId: 'kaesereifer' },
    { id: 'sack', kind: 'gift', giftId: 'stadtkaffee' },
    { id: 'teppich', kind: 'gift', giftId: 'fichtenbad' },
    { id: 'rohr', kind: 'message' },
    { id: 'knopf', kind: 'decoy', text: 'Du hast gedrückt. Natürlich hast du gedrückt. Irgendwo in Australien bekommt jetzt ein Känguru 24.000 Weihnachtskarten. 🔴🦘' },
    { id: 'schlaefer', kind: 'decoy', text: 'Ein Wichtel hat sich selbst eingepackt und an die Südsee adressiert. Leider fehlt das Porto. „Weck mich in Tahiti“, murmelt er. 📦🌴' },
    { id: 'maus', kind: 'decoy', text: 'Pssst! Die Postmaus hat 23 Nachtschichten hinter sich und schläft im Fach „Wangen“, vermutlich wegen der weichen Wangen. 🐭💤' },
    { id: 'rentier', kind: 'decoy', text: 'Das Rentier haucht an die Scheibe und malt mit der Nase: „WANN GEHT ES LOS?“ Morgen, mein Lieber. Morgen! 🦌❤️' },
    { id: 'wunsch', kind: 'decoy', text: 'Der Wunschzettel ist drei Meter lang. Ganz unten steht: „… und falls das zu viel ist, reicht auch ein Plätzchen.“ 📜🍪' },
  ],
};
