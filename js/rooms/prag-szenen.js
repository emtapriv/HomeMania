// Tag 23 · Szenen: Prager Hauptbahnhof und die drei Weihnachtsmärkte (Altstädter Ring, Platz der Republik, Vyšehrad)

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
export const wichtel = (x, y, s, hat, coat, extra = '') => `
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

const parcel = (x, y, w, h, c, rib) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#0003" stroke-width="2" /><path d="M${x + w / 2} ${y} v${h} M${x} ${y + h * 0.45} h${w}" stroke="${rib}" stroke-width="${f(Math.max(4, w * 0.09))}" /><path d="M${x + w / 2} ${y} q -16 -18 -20 -4 q 4 8 20 4 q 16 4 20 -4 q -4 -14 -20 4" fill="${rib}" />`;

function defs() {
  const stops = st => st.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}" />`).join('');
  const lin = (id, ...st) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops(st)}</linearGradient>`;
  const rad = (id, ...st) => `<radialGradient id="${id}">${stops(st)}</radialGradient>`;
  return `<defs>
    ${lin('d23sky', [0, '#060c26'], [0.6, '#1c2a5e'], [1, '#6a5a8e'])}
    ${lin('d23dusk', [0, '#0c1238'], [0.5, '#3c3a78'], [0.8, '#a8648a'], [1, '#f0a878'])}
    ${lin('d23snow', [0, '#f2f6ff'], [1, '#a4b4d8'])}
    ${lin('d23cobble', [0, '#8c93b0'], [1, '#4c5272'])}
    ${lin('d23win', [0, '#fff0b8'], [1, '#ffb84e'])}
    ${lin('d23stone', [0, '#8d8794'], [1, '#4e4a5c'])}
    ${lin('d23dark', [0, '#5a5462'], [1, '#2e2a38'])}
    ${lin('d23wood', [0, '#a06a3c'], [1, '#5e3a1c'])}
    ${lin('d23gold', [0, '#ffe9a0'], [0.5, '#d8a43a'], [1, '#8a5e1c'])}
    ${lin('d23copper', [0, '#7ac0a4'], [1, '#2e6a5a'])}
    ${lin('d23striezel', [0, '#e8a854'], [0.5, '#c87a30'], [1, '#8a4a18'])}
    ${lin('d23tram', [0, '#d8283a'], [1, '#8a0e1e'])}
    ${lin('d23river', [0, '#8a6a9a'], [0.4, '#33407a'], [1, '#141c46'])}
    ${lin('d23hall', [0, '#d8b888'], [1, '#a07850'])}
    ${rad('d23warm', [0, '#ffdf90', 0.75], [1, '#ffb347', 0])}
    ${rad('d23fire', [0, '#ff9a40', 0.9], [1, '#ff5a10', 0])}
    ${rad('d23moon', [0, '#fffbe8'], [0.4, '#fff3c8', 0.35], [1, '#fff3c8', 0])}
    ${rad('d23sparkle', [0, '#fff7c2', 0.95], [0.6, '#ffd34d', 0.35], [1, '#ffd34d', 0])}
    <radialGradient id="d23vignette" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#050414" stop-opacity=".6" /></radialGradient>
  </defs>`;
}

// ───────────────────────── Bausteine ─────────────────────────
const stars = (n, h) => times(n, () => `<circle class="twinkle" style="--d:${f(r(0, 4))}s" cx="${f(r(0, 1600))}" cy="${f(r(0, h))}" r="${f(r(0.6, 2))}" fill="#fff" />`);
const snow = (n, op = 1) => `<g pointer-events="none" opacity="${op}">${times(n, () => `<circle class="d21-snow" style="--d:${f(r(0, 14))}s;--t:${f(r(8, 16))}s;--x:${f(r(-60, 40))}px" cx="${f(r(0, 1640))}" cy="${f(r(-30, 0))}" r="${f(r(1.2, 3.4))}" fill="#fff" opacity="${f(r(0.5, 0.95))}" />`)}</g>`;
const windows = (x, y, cols, rows, dx, dy, w, h, arch = 0) => times(cols * rows, i => {
  const wx = x + (i % cols) * dx, wy = y + Math.floor(i / cols) * dy, lit = rnd() > 0.3;
  return `<rect x="${f(wx - 2)}" y="${f(wy - 2)}" width="${w + 4}" height="${h + 6}" rx="${arch ? w / 2 : 1}" fill="#fff" opacity=".55" /><rect x="${f(wx)}" y="${f(wy)}" width="${w}" height="${h}" rx="${arch ? w / 2 : 1}" fill="${lit ? 'url(#d23win)' : '#33406a'}" /><path d="M${f(wx + w / 2)} ${f(wy)} v${h} M${f(wx)} ${f(wy + h * 0.45)} h${w}" stroke="#5a4636" stroke-width="1.4" />`;
});

// Barockes Bürgerhaus mit geschweiftem Giebel oder Satteldach
function house(x, base, w, h, col, roof, type = 0) {
  const y = base - h, cols = Math.max(2, Math.round(w / 34)), dx = w / cols, rows = Math.floor((h - 50) / 48);
  const gable = type === 1
    ? `<path d="M${x} ${y} q 4 -26 ${w * 0.2} -28 q 4 -30 ${w * 0.3} -34 q ${w * 0.26} 4 ${w * 0.3} 34 q ${w * 0.16} 2 ${w * 0.2} 28Z" fill="${col}" stroke="#fff" stroke-width="3" /><circle cx="${x + w / 2}" cy="${y - 28}" r="8" fill="url(#d23win)" stroke="#fff" stroke-width="2" /><path d="M${x + w * 0.2} ${y - 28} q 4 -30 ${w * 0.3} -34 q ${w * 0.26} 4 ${w * 0.3} 34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" />`
    : type === 2
      ? `<path d="M${x} ${y} V${y - 14} h${w * 0.18} v-20 h${w * 0.18} v-20 h${w * 0.28} v20 h${w * 0.18} v20 h${w * 0.18} V${y}Z" fill="${col}" /><path d="M${x} ${y - 14} h${w * 0.18} m0 -20 h${w * 0.18} m0 -20 h${w * 0.28} m0 20 h${w * 0.18} m0 20 h${w * 0.18}" stroke="#fff" stroke-width="7" stroke-linecap="round" />`
      : `<path d="M${x - 5} ${y + 2} L${x + w * 0.14} ${y - 44} H${x + w * 0.86} L${x + w + 5} ${y + 2}Z" fill="${roof}" /><path d="M${x + w * 0.08} ${y - 26} L${x + w * 0.14} ${y - 46} H${x + w * 0.86} L${x + w * 0.93} ${y - 22} q -${w * 0.2} 10 -${w * 0.42} 2 t -${w * 0.42} -4Z" fill="#fff" /><rect x="${x + w * 0.4}" y="${y - 34}" width="${w * 0.2}" height="24" fill="${col}" /><rect x="${x + w * 0.45}" y="${y - 28}" width="${w * 0.1}" height="14" fill="url(#d23win)" />`;
  return `${gable}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" /><path d="M${x} ${y} h${w} M${x} ${base - 50} h${w}" stroke="#fff" stroke-width="5" opacity=".8" /><path d="M${x} ${y} v${h}" stroke="#0003" stroke-width="5" />
    ${windows(x + dx / 2 - 8, y + 14, cols, rows, dx, 48, 16, 26, type === 1)}
    <path d="M${x + w * 0.38} ${base} v-28 q ${w * 0.12} -18 ${w * 0.24} 0 v28Z" fill="#4a2e1c" />`;
}

function tree(x, base, h, balls = 40) {
  const tiers = 6;
  return `<rect x="${x - h * 0.03}" y="${base - h * 0.1}" width="${h * 0.06}" height="${h * 0.1}" fill="#4a2e18" />
    ${times(tiers, i => { const k = tiers - 1 - i, w = h * (0.09 + k * 0.045), y = base - h * 0.95 + k * h * 0.14, hh = h * 0.21; return `<path d="M${x} ${f(y)} L${f(x + w)} ${f(y + hh)} q ${f(-w)} ${f(h * 0.035)} ${f(-2 * w)} 0Z" fill="${k % 2 ? '#1c5c3c' : '#22704a'}" /><path d="M${f(x - w)} ${f(y + hh)} q ${f(w)} ${f(h * 0.035)} ${f(2 * w)} 0 l${f(-w * 0.16)} ${f(-hh * 0.18)} q ${f(-w * 0.84)} ${f(h * 0.03)} ${f(-w * 1.68)} 0Z" fill="#fff" opacity=".75" />`; })}
    ${times(balls, () => { const t = r(0.08, 0.97), w = h * (0.05 + t * 0.24); return `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(x + r(-1, 1) * w)}" cy="${f(base - h * 0.95 + t * h * 0.88)}" r="${f(h * 0.011 + 1)}" fill="${BULBS[Math.floor(r(0, 5))]}" />`; })}
    <circle class="glow-pulse" cx="${x}" cy="${base - h * 0.97}" r="${h * 0.13}" fill="url(#d23warm)" /><path d="M${x} ${f(base - h * 1.03)} l${f(h * 0.014)} ${f(h * 0.035)} l${f(h * 0.038)} ${f(h * 0.002)} l${f(-h * 0.03)} ${f(h * 0.024)} l${f(h * 0.011)} ${f(h * 0.037)} l${f(-h * 0.033)} ${f(-h * 0.021)} l${f(-h * 0.033)} ${f(h * 0.021)} l${f(h * 0.011)} ${f(-h * 0.037)} l${f(-h * 0.03)} ${f(-h * 0.024)} l${f(h * 0.038)} ${f(-h * 0.002)}Z" fill="#ffe27a" />`;
}

// Marktstand: x/base links unten, inner = Auslage
function stall(x, base, w, h, c1, c2, name, inner = '', tw = 0) {
  const top = base - h, n = Math.round(w / 30), sw = w / n + 2;
  return `<ellipse cx="${x + w / 2}" cy="${base + 4}" rx="${w * 0.56}" ry="11" fill="#1a1c38" opacity=".4" />
    <rect x="${x + 6}" y="${top + 40}" width="${w - 12}" height="${h - 40}" fill="#4a2a14" /><rect x="${x + 12}" y="${top + 48}" width="${w - 24}" height="${h - 112}" fill="#ffca6a" />
    <circle cx="${x + w / 2}" cy="${top + h * 0.45}" r="${w * 0.5}" fill="url(#d23warm)" />${inner}
    <rect x="${x}" y="${base - 66}" width="${w}" height="66" fill="url(#d23wood)" />${times(Math.floor(w / 22), i => `<path d="M${x + 11 + i * 22} ${base - 58} v56" stroke="#3e2410" stroke-width="2" opacity=".6" />`)}
    <rect x="${x - 8}" y="${base - 74}" width="${w + 16}" height="12" rx="3" fill="#7a4a24" /><path d="M${x - 8} ${base - 73} h${w + 16}" stroke="#fff" stroke-width="4" stroke-linecap="round" />
    <rect x="${x}" y="${top + 34}" width="9" height="${h - 34}" fill="#5e3a1c" /><rect x="${x + w - 9}" y="${top + 34}" width="9" height="${h - 34}" fill="#5e3a1c" />
    ${times(n, i => { const a = x - 14 + i * (w + 28) / n, b = (w + 28) / n; return `<path d="M${f(x + 14 + i * (w - 28) / n)} ${top} h${f((w - 28) / n)} L${f(a + b)} ${top + 44} q ${f(-b / 2)} 16 ${f(-b)} 0Z" fill="${i % 2 ? c2 : c1}" />`; })}
    <path d="M${x + 8} ${top + 4} q ${w * 0.25} -20 ${w * 0.5} -8 t ${w * 0.46} 6 l4 12 q -${w * 0.2} 8 -${w * 0.45} 0 t -${w * 0.52} 0Z" fill="#fff" />
    ${name ? `<rect x="${x + w / 2 - tw / 2}" y="${top - 34}" width="${tw}" height="32" rx="6" fill="#3e2010" stroke="#ffd87a" stroke-width="3" /><text x="${x + w / 2}" y="${top - 11}" font-family="Georgia, serif" font-size="19" font-weight="bold" fill="#ffe9a8" text-anchor="middle">${name}</text>` : ''}
    <g pointer-events="none">${lights(x - 10, top + 48, x + w + 10, top + 48, 18, Math.round(w / 22))}</g>`;
}

const COLS = ['#c8102e', '#2b8a5a', '#2f6fb8', '#e0a100', '#7b2d8b', '#e07a1e', '#17788a'];
const crowd = list => list.map(([x, y, s, a, b, d = 0]) => `<g class="d23-bob" pointer-events="none" style="animation-delay:${f(-d)}s"><ellipse cx="${x}" cy="${y + 3}" rx="${22 * s}" ry="${5 * s}" fill="#1a1c38" opacity=".35" />${wichtel(x, y, s, COLS[a], COLS[b], '<path d="M16 -34 l12 -4" stroke="#222" stroke-width="0" />')}</g>`).join('');
const lamp = (x, base, h = 200) => `<circle class="glow-pulse" cx="${x}" cy="${base - h}" r="80" fill="url(#d23warm)" pointer-events="none" /><path d="M${x} ${base} V${base - h + 24}" stroke="#1c1e30" stroke-width="8" /><path d="M${x - 14} ${base} h28 l-7 -22 h-14Z" fill="#1c1e30" /><path d="M${x - 15} ${base - h - 14} h30 l-6 40 h-18Z" fill="#ffe7a0" stroke="#1c1e30" stroke-width="4" /><path d="M${x - 20} ${base - h - 14} L${x} ${base - h - 36} L${x + 20} ${base - h - 14}Z" fill="#fff" />`;
const cobbles = (y, n = 60) => `<rect y="${y}" width="1600" height="${900 - y}" fill="url(#d23cobble)" />${times(n, () => { const yy = r(y + 8, 890), s = (yy - y) / (900 - y) + 0.5; return `<path d="M${f(r(-20, 1600))} ${f(yy)} q ${f(14 * s)} ${f(-9 * s)} ${f(28 * s)} 0" stroke="#3a3f5e" stroke-width="2" fill="none" opacity=".6" />`; })}${times(16, () => `<ellipse cx="${f(r(0, 1600))}" cy="${f(r(y + 10, 890))}" rx="${f(r(50, 150))}" ry="${f(r(5, 12))}" fill="#eef3ff" opacity=".65" />`)}<path d="M0 ${y} H1600" stroke="#eef3ff" stroke-width="7" opacity=".8" />`;

// Metro-Abgang: anklickbar, öffnet den Netzplan
const LINE = { A: '#00a562', B: '#f8b322', C: '#cf003d' };
const metro = (x, base, line, name) => `
  <g class="d23-metro" data-metro="1" role="button" aria-label="Zur Metro">
    <rect x="${x - 78}" y="${base - 222}" width="156" height="226" fill="transparent" />
    <circle class="glow-pulse" cx="${x}" cy="${base - 176}" r="78" fill="url(#d23warm)" />
    <path d="M${x} ${base - 90} V${base - 150}" stroke="#2a2e44" stroke-width="9" />
    <path d="M${x - 40} ${base - 214} h80 v44 l-40 34 l-40 -34Z" fill="${LINE[line]}" stroke="#fff" stroke-width="5" stroke-linejoin="round" /><text x="${x}" y="${base - 170}" font-family="Helvetica, Arial, sans-serif" font-size="42" font-weight="bold" fill="#fff" text-anchor="middle">M</text>
    <path d="M${x - 72} ${base} V${base - 62} H${x + 72} V${base}Z" fill="#10121e" />${times(5, i => `<path d="M${x - 66 + i * 7} ${base - 6 - i * 11} H${x + 66 - i * 7}" stroke="#8a90b0" stroke-width="5" />`)}
    <path d="M${x - 76} ${base} V${base - 84} H${x + 76} V${base}" fill="none" stroke="#4a5070" stroke-width="9" /><rect x="${x - 76}" y="${base - 98}" width="152" height="26" rx="3" fill="#17203c" /><text x="${x}" y="${base - 80}" font-family="Helvetica, Arial, sans-serif" font-size="${name.length > 15 ? 13 : 16}" font-weight="bold" fill="#fff" text-anchor="middle">${name}</text>
    <path d="M${x - 80} ${base - 98} q 40 -12 80 -4 t 80 4Z" fill="#fff" />
  </g>`;

const spot = (id, kind, box, inner) => `<g class="spot${kind === 'decoy' ? ' decoy' : ''}" data-spot="${id}"><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="transparent" />${inner}</g>`;

// ───────────────────────── Szene 0: Hauptbahnhof ─────────────────────────
function hauptbahnhof() {
  seed = 1234;
  const arc = (R, w, c) => `<path d="M${800 - R} 560 V${470} A${R} ${R} 0 0 1 ${800 + R} 470 V560" fill="none" stroke="${c}" stroke-width="${w}" />`;
  return `
  <rect width="1600" height="900" fill="url(#d23hall)" />
  ${times(9, i => `<path d="M${i * 200} 0 V640" stroke="#8a6440" stroke-width="3" opacity=".4" />`)}
  <!-- großes Jugendstil-Fenster, dahinter der Nordpol-Express -->
  <path d="M430 560 V470 A370 370 0 0 1 1170 470 V560Z" fill="url(#d23sky)" />
  ${times(50, () => `<circle class="twinkle" style="--d:${f(r(0, 4))}s" cx="${f(r(560, 1040))}" cy="${f(r(140, 360))}" r="${f(r(0.7, 2))}" fill="#fff" />`)}
  <circle cx="960" cy="230" r="60" fill="url(#d23moon)" /><circle cx="960" cy="230" r="22" fill="#fff7dc" />
  <path d="M432 470 L520 400 L560 420 L600 330 L612 330 L624 410 L700 390 L740 300 L752 390 L860 400 L900 340 L910 400 L1010 380 L1060 420 L1168 440 V560 H432Z" fill="#2a3466" />
  ${windows(470, 440, 17, 2, 40, 28, 7, 10)}
  <g class="d23-express"><rect x="440" y="486" width="210" height="62" rx="6" fill="#a81c30" /><rect x="660" y="486" width="210" height="62" rx="6" fill="#a81c30" /><path d="M436 488 q 100 -16 218 0Z M656 488 q 100 -16 218 0Z" fill="#fff" />${times(10, i => `<rect x="${454 + i * 40 + (i > 4 ? 18 : 0)}" y="498" width="24" height="24" rx="3" fill="url(#d23win)" />`)}
    <rect x="884" y="478" width="50" height="70" fill="#2f6a4c" /><rect x="894" y="488" width="28" height="24" fill="url(#d23win)" /><rect x="934" y="500" width="110" height="48" rx="12" fill="#2f6a4c" /><rect x="1014" y="470" width="18" height="34" fill="#222" /><circle cx="1046" cy="520" r="8" fill="#fff2b8" />
    <circle class="smoke" cx="1023" cy="462" r="14" fill="#dfe6f6" opacity=".6" /><circle class="smoke" style="animation-delay:-2s" cx="1023" cy="462" r="18" fill="#dfe6f6" opacity=".5" /></g>
  ${arc(370, 22, '#6a4426')}${arc(352, 6, '#e0b050')}${arc(240, 7, '#6a4426')}${arc(120, 7, '#6a4426')}
  ${times(7, i => { const a = Math.PI * (i + 1) / 8; return `<path d="M${f(800 - 120 * Math.cos(a))} ${f(470 - 120 * Math.sin(a))} L${f(800 - 360 * Math.cos(a))} ${f(470 - 360 * Math.sin(a))}" stroke="#6a4426" stroke-width="7" />`; })}
  <path d="M430 470 H1170" stroke="#6a4426" stroke-width="9" /><rect x="410" y="554" width="780" height="16" fill="#6a4426" />
  <!-- Kuppelbogen mit goldenem Schriftzug -->
  <path id="d23arc" d="M406 470 A394 394 0 0 1 1194 470" fill="none" /><text font-family="Georgia, serif" font-size="32" font-weight="bold" letter-spacing="8" fill="#7a3a1a"><textPath href="#d23arc" startOffset="50%" text-anchor="middle">PRAHA · HLAVNÍ NÁDRAŽÍ · PRAG HBF</textPath></text>
  ${[250, 1350].map(x => `<rect x="${x - 44}" y="150" width="88" height="500" fill="#e6cda0" stroke="#a07850" stroke-width="3" /><rect x="${x - 58}" y="130" width="116" height="28" rx="4" fill="url(#d23gold)" /><rect x="${x - 58}" y="630" width="116" height="26" fill="#8a6440" />${times(3, i => `<path d="M${x - 22 + i * 22} 168 V622" stroke="#c8a470" stroke-width="7" />`)}<circle cx="${x}" cy="230" r="34" fill="#a07850" /><circle cx="${x}" cy="226" r="16" fill="#f0dcb4" /><path d="M${x - 22} 252 q 22 -26 44 0 q -22 14 -44 0Z M${x - 20} 222 q 2 -28 20 -26 q 18 -2 20 26 q -6 -14 -20 -14 q -14 0 -20 14Z" fill="#7a5a30" />`).join('')}
  <!-- Boden -->
  <path d="M0 650 H1600 V900 H0Z" fill="#c8b090" />${times(15, i => `<path d="M${800 + (i - 7) * 90} 650 L${800 + (i - 7) * 230} 900" stroke="#8a6a4a" stroke-width="3" opacity=".6" />`)}${[676, 716, 776, 850].map(y => `<path d="M0 ${y} H1600" stroke="#8a6a4a" stroke-width="3" opacity=".6" />`).join('')}
  ${tree(420, 740, 400, 50)}${parcel(350, 700, 60, 46, '#2f6fb8', '#fff')}${parcel(430, 708, 50, 40, '#c8102e', '#ffd34d')}${parcel(384, 730, 44, 34, '#e0a100', '#c8102e')}
  <!-- Wegweiser -->
  <path d="M1160 760 V500" stroke="#2a2e44" stroke-width="10" />
  ${[['A', 'Altstädter Ring', 508], ['B', 'Platz der Republik', 556], ['C', 'Vyšehrad', 604]].map(([l, t, y]) => `<path d="M1010 ${y} H1230 V${y + 40} H1010 L988 ${y + 20}Z" fill="#17203c" stroke="#fff" stroke-width="2" /><circle cx="1026" cy="${y + 20}" r="14" fill="${LINE[l]}" /><text x="1026" y="${y + 26}" font-family="Helvetica, Arial, sans-serif" font-size="17" font-weight="bold" fill="#fff" text-anchor="middle">${l}</text><text x="1048" y="${y + 26}" font-family="Helvetica, Arial, sans-serif" font-size="17" font-weight="bold" fill="#fff">${t}</text>`).join('')}
  ${metro(800, 810, 'C', 'HLAVNÍ NÁDRAŽÍ')}
  <g class="d23-arrow" pointer-events="none"><path d="M800 530 v40 m-18 -18 l18 22 l18 -22" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M800 530 v40 m-18 -18 l18 22 l18 -22" stroke="#c8102e" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" /></g>
  ${crowd([[590, 800, 1.3, 1, 0, 0.2], [650, 830, 1.1, 3, 2, 0.9], [1010, 820, 1.35, 4, 5, 0.5], [1420, 840, 1.6, 2, 1, 1.2], [180, 830, 1.5, 0, 6, 0.7]])}
  <rect x="1460" y="796" width="70" height="46" rx="6" fill="#8a4a2a" stroke="#4a2410" stroke-width="3" /><path d="M1480 796 q 15 -18 30 0" stroke="#4a2410" stroke-width="5" fill="none" />
  ${spot('taube', 'decoy', [900, 770, 90, 90], `<ellipse cx="944" cy="850" rx="30" ry="6" fill="#000" opacity=".25" /><g class="d23-bob"><path d="M914 826 q 6 -30 36 -24 q 24 4 20 26 q -26 18 -56 -2 l-14 6 q 2 -8 14 -6Z" fill="#8a90b0" /><path d="M930 818 q 16 -10 28 4 q -14 12 -28 -4Z" fill="#6a7094" /><circle cx="966" cy="798" r="12" fill="#5a7a8a" /><path d="M976 798 l12 3 l-12 4Z" fill="#e0a040" /><circle cx="969" cy="795" r="2.6" fill="#ff8a3a" /><path d="M956 790 q 10 -14 22 0Z" fill="#c8102e" /><circle cx="966" cy="780" r="4" fill="#fff" /><path d="M940 838 v10 m10 -10 v10" stroke="#e07a5a" stroke-width="3" /></g>`)}`;
}

// ───────────────────────── Szene A: Altstädter Ring ─────────────────────────
function tyn(x, base) {
  const tower = tx => `
    <rect x="${tx}" y="${base - 330}" width="74" height="330" fill="url(#d23dark)" />${times(3, i => `<path d="M${tx + 24} ${base - 60 - i * 92} v-40 q 13 -22 26 0 v40Z" fill="${i ? 'url(#d23win)' : '#222'}" stroke="#8a8494" stroke-width="3" />`)}
    <path d="M${tx - 6} ${base - 330} h86 v-12 h-86Z" fill="#7a7484" /><path d="M${tx} ${base - 342} L${tx + 37} ${base - 500} L${tx + 74} ${base - 342}Z" fill="#26243a" /><path d="M${tx + 14} ${base - 400} L${tx + 37} ${base - 500} L${tx + 46} ${base - 462} q -16 20 -32 62Z" fill="#fff" opacity=".8" />
    ${[[2, -342, 60], [72, -342, 60], [18, -410, 42], [56, -410, 42]].map(([a, b, c]) => `<path d="M${tx + a - 8} ${base + b} l8 ${-c} l8 ${c}Z" fill="#26243a" /><circle cx="${tx + a}" cy="${base + b - c}" r="3.5" fill="#ffd34d" />`).join('')}
    <path d="M${tx + 37} ${base - 498} v-26" stroke="#ffd34d" stroke-width="3" /><circle cx="${tx + 37}" cy="${base - 526}" r="6" fill="#ffd34d" />`;
  return `<circle cx="${x + 130}" cy="${base - 250}" r="280" fill="url(#d23warm)" opacity=".5" />${tower(x)}${tower(x + 186)}
    <path d="M${x + 74} ${base} V${base - 230} L${x + 130} ${base - 320} L${x + 186} ${base - 230} V${base}Z" fill="#5a5462" /><path d="M${x + 74} ${base - 230} L${x + 130} ${base - 320} L${x + 186} ${base - 230}" stroke="#fff" stroke-width="7" fill="none" /><path d="M${x + 100} ${base - 90} v-90 q 30 -46 60 0 v90Z" fill="url(#d23win)" stroke="#8a8494" stroke-width="4" /><path d="M${x + 120} ${base - 90} v-108 M${x + 140} ${base - 90} v-108" stroke="#5a5462" stroke-width="4" /><circle cx="${x + 130}" cy="${base - 252}" r="16" fill="#ffd34d" />`;
}

function altstadt() {
  seed = 4711;
  const roll = (x, y, w, d) => `<g><rect x="${x}" y="${y - 3}" width="${w + 34}" height="6" rx="3" fill="#6a4020" /><rect x="${x + 14}" y="${y - 14}" width="${w}" height="28" rx="9" fill="url(#d23striezel)" stroke="#6a3410" stroke-width="2" /><clipPath id="d23r${d}"><rect x="${x + 14}" y="${y - 14}" width="${w}" height="28" rx="9" /></clipPath><g clip-path="url(#d23r${d})"><g class="d23-roll" style="animation-delay:${-d * 0.4}s">${times(Math.ceil(w / 14) + 3, i => `<path d="M${x - 14 + i * 14} ${y - 15} q 10 15 4 30" stroke="#7a3e12" stroke-width="3" fill="none" />`)}</g>${times(16, () => `<circle cx="${f(r(x + 16, x + w + 10))}" cy="${f(r(y - 11, y + 8))}" r="1.5" fill="#fff" />`)}</g><path d="M${x + w + 30} ${y} v10 h10" stroke="#444" stroke-width="4" fill="none" /></g>`;
  const inner = `
    ${wichtel(150, 706, 2, '#fff', '#c8102e', '<path d="M-14 -40 L-10 -6 H10 L14 -40Z" fill="#fff" /><g class="d23-wave"><path d="M14 -38 L40 -50" stroke="#c8102e" stroke-width="9" stroke-linecap="round" /></g>')}
    <!-- Glutkasten mit drehenden Walzen -->
    <circle class="glow-pulse" cx="345" cy="690" r="150" fill="url(#d23fire)" />
    ${roll(230, 584, 190, 1)}${roll(230, 622, 190, 2)}${roll(230, 660, 190, 3)}
    ${times(9, i => `<path class="flame f${(i % 3) + 1}" d="M${246 + i * 24} 704 q -11 -14 0 -32 q 11 18 0 32Z" fill="${i % 2 ? '#ffb347' : '#ff7a1e'}" />`)}
    ${times(20, i => `<circle cx="${236 + i * 11}" cy="${704 + (i % 2) * 5}" r="7" fill="${i % 3 ? '#3a1a14' : '#ff5a1e'}" />`)}`;
  return `
  <rect width="1600" height="700" fill="url(#d23sky)" />${stars(110, 330)}
  <circle cx="250" cy="110" r="90" fill="url(#d23moon)" /><circle cx="250" cy="110" r="32" fill="#fff7dc" />
  ${house(-20, 640, 130, 330, '#c89a6a', '#7a3a28', 0)}${house(110, 640, 120, 300, '#8ab09a', '#7a3a28', 1)}${house(230, 640, 130, 340, '#d8b070', '#7a3a28', 2)}
  ${tyn(400, 640)}
  ${house(350, 640, 116, 230, '#e0a08a', '#7a3a28', 1)}${house(466, 640, 124, 210, '#e8d8a8', '#7a3a28', 2)}${house(590, 640, 110, 240, '#a8b8d8', '#7a3a28', 1)}
  ${house(700, 640, 130, 300, '#e6b8a0', '#7a3a28', 0)}${house(980, 640, 150, 320, '#b8c8a0', '#7a3a28', 1)}
  <!-- Rathausturm mit astronomischer Uhr -->
  <rect x="1150" y="190" width="190" height="450" fill="url(#d23stone)" />${times(26, () => `<rect x="${f(r(1152, 1310))}" y="${f(r(200, 620))}" width="26" height="12" fill="#a8a2b0" opacity=".35" />`)}
  <path d="M1140 192 h210 v-16 h-210Z" fill="#a8a2b0" /><path d="M1150 178 L1186 70 H1304 L1340 178Z" fill="#2e2c44" /><path d="M1168 122 L1186 68 H1304 L1312 92 q -60 26 -144 30Z" fill="#fff" /><path d="M1245 70 V26" stroke="#ffd34d" stroke-width="4" /><circle cx="1245" cy="28" r="7" fill="#ffd34d" />
  ${[1150, 1340].map(x => `<path d="M${x - 15} 178 l15 -66 l15 66Z" fill="#2e2c44" /><circle cx="${x}" cy="112" r="4" fill="#ffd34d" />`).join('')}
  <path d="M1190 280 v-44 q 16 -22 32 0 v44Z M1268 280 v-44 q 16 -22 32 0 v44Z" fill="url(#d23win)" stroke="#5a5462" stroke-width="4" />
  ${house(1340, 640, 130, 300, '#d8a0a0', '#7a3a28', 0)}${house(1470, 640, 150, 340, '#e6cfa0', '#7a3a28', 2)}
  <path d="M1172 372 L1245 296 L1318 372Z" fill="#6a6474" stroke="#ffd34d" stroke-width="3" />
  <circle cx="1245" cy="446" r="66" fill="#c8963a" /><circle cx="1245" cy="446" r="58" fill="#17386e" /><path d="M1192 462 A56 56 0 0 0 1298 462 Q 1245 420 1192 462Z" fill="#e07a3a" /><circle cx="1252" cy="440" r="34" fill="none" stroke="#ffd34d" stroke-width="6" />
  ${times(24, i => { const a = i * Math.PI / 12; return `<path d="M${f(1245 + 52 * Math.sin(a))} ${f(446 - 52 * Math.cos(a))} L${f(1245 + 60 * Math.sin(a))} ${f(446 - 60 * Math.cos(a))}" stroke="#ffe9a0" stroke-width="3" />`; })}
  <g class="d23-clock"><circle cx="1245" cy="446" r="50" fill="transparent" /><path d="M1245 446 V398" stroke="#ffd34d" stroke-width="5" /><circle cx="1245" cy="402" r="8" fill="#ffd34d" /></g><g class="d23-clock slow"><circle cx="1245" cy="446" r="50" fill="transparent" /><path d="M1245 446 L1284 468" stroke="#e8ecf8" stroke-width="4" /><circle cx="1280" cy="466" r="7" fill="#e8ecf8" /></g>
  <circle cx="1245" cy="572" r="46" fill="#c8963a" /><circle cx="1245" cy="572" r="39" fill="#f0dcb0" />${times(12, i => { const a = i * Math.PI / 6; return `<circle cx="${f(1245 + 28 * Math.sin(a))}" cy="${f(572 - 28 * Math.cos(a))}" r="6" fill="${COLS[i % 7]}" />`; })}<circle cx="1245" cy="572" r="12" fill="#17386e" />
  ${spot('orloj', 'gift', [1196, 312, 98, 62], `<rect x="1204" y="330" width="36" height="42" rx="3" fill="#1a1424" /><rect x="1250" y="330" width="36" height="42" rx="3" fill="#1a1424" />${giftBox(1222, 354, '#7b2d8b', '#ffd34d', 0.7)}<circle cx="1268" cy="348" r="7" fill="#f2c9a0" /><path d="M1258 372 v-12 q 10 -8 20 0 v12Z" fill="#c8963a" /><g class="mover d23-m-door"><rect x="1204" y="330" width="36" height="42" rx="3" fill="#2f6fb8" stroke="#ffd34d" stroke-width="3" /><circle cx="1233" cy="352" r="3" fill="#ffd34d" /></g><path d="M1238 366 l12 5 l-5 9 l-11 -7Z" fill="#c060d8" />${glitter(1206, 326, 0.3, 0.8)}`)}
  ${spot('gerippe', 'decoy', [1310, 400, 50, 96], `<rect x="1318" y="482" width="34" height="8" fill="#c8963a" /><g class="d23-bob"><circle cx="1334" cy="420" r="11" fill="#fffef0" /><circle cx="1330" cy="419" r="3" fill="#222" /><circle cx="1338" cy="419" r="3" fill="#222" /><path d="M1329 427 h10" stroke="#222" stroke-width="2" /><path d="M1322 412 q 10 -20 24 -6 l6 -4 l-2 10Z" fill="#c8102e" /><path d="M1334 432 v28 M1326 438 h16 M1326 445 h16 M1328 452 h12 M1334 460 l-7 22 M1334 460 l7 22" stroke="#fffef0" stroke-width="4" /><path d="M1342 438 l12 -8" stroke="#fffef0" stroke-width="3" /><path d="M1350 432 q 0 -12 8 -12 q 8 0 8 12Z" fill="#ffd34d" /></g>`)}
  ${cobbles(640)}
  ${tree(890, 720, 470, 90)}
  <path d="M800 716 h180 l-10 24 h-160Z" fill="#7a4a24" /><path d="M798 716 q 92 -14 184 0Z" fill="#fff" />
  ${stall(1010, 740, 170, 190, '#2b8a5a', '#fff', 'Punč', `<rect x="1040" y="630" width="110" height="38" rx="6" fill="#b87a3a" /><ellipse cx="1095" cy="630" rx="54" ry="9" fill="#7a1420" /><ellipse class="steam" cx="1080" cy="612" rx="12" ry="16" fill="#fff" opacity=".5" /><ellipse class="steam s2" cx="1112" cy="610" rx="12" ry="16" fill="#fff" opacity=".5" />`, 90)}
  <!-- Kutsche mit Pferd -->
  <g><ellipse cx="1420" cy="836" rx="170" ry="13" fill="#1a1c38" opacity=".4" /><path d="M1440 720 q 4 50 40 56 h70 q 26 -8 30 -56 l-26 0 q -10 24 -40 24 h-30 q -10 -24 -44 -24Z" fill="#7a1420" stroke="#ffd34d" stroke-width="3" /><path d="M1520 730 q 4 -66 70 -62 v62Z" fill="#2a1a24" /><circle cx="1470" cy="800" r="30" fill="none" stroke="#3a2010" stroke-width="7" /><circle cx="1562" cy="796" r="36" fill="none" stroke="#3a2010" stroke-width="7" />${times(8, i => `<path d="M1470 800 l${f(28 * Math.cos(i * 0.785))} ${f(28 * Math.sin(i * 0.785))} M1562 796 l${f(34 * Math.cos(i * 0.785))} ${f(34 * Math.sin(i * 0.785))}" stroke="#ffd34d" stroke-width="3" />`)}${wichtel(1480, 740, 1.2, '#222', '#17386e')}<path d="M1440 760 L1380 756" stroke="#5a3a1c" stroke-width="6" /></g>
  ${spot('pferd', 'decoy', [1238, 664, 160, 172], `<path d="M1290 760 v66 M1306 762 v66 M1364 760 v66 M1380 756 v70" stroke="#e8e4ec" stroke-width="11" stroke-linecap="round" /><path d="M1284 830 h14 M1300 832 h14 M1358 830 h14 M1374 830 h14" stroke="#33303c" stroke-width="7" /><path d="M1282 730 q 50 -24 104 0 q 14 22 0 42 q -52 16 -104 0 q -10 -20 0 -42Z" fill="#f4f1f8" /><path d="M1386 734 q 20 14 12 56" stroke="#c8c2d4" stroke-width="9" fill="none" stroke-linecap="round" /><g class="d23-nod"><path d="M1292 748 q -20 -40 -26 -64 q 14 -16 32 -6 q 14 30 22 56Z" fill="#f4f1f8" /><path d="M1284 676 l-38 26 q -8 10 4 16 q 16 4 40 -14Z" fill="#f4f1f8" /><path d="M1290 674 q 20 20 26 56" stroke="#c8c2d4" stroke-width="9" fill="none" /><circle cx="1272" cy="694" r="3.4" fill="#222" /><path d="M1282 678 l2 -18 l10 14Z" fill="#f4f1f8" /><path d="M1268 676 q 10 -30 34 -20 l-6 22 q -12 -8 -28 -2Z" fill="#c8102e" /><circle cx="1304" cy="654" r="6" fill="#fff" /></g><path d="M1300 732 h60 v34 h-60Z" fill="#c8102e" /><path d="M1300 766 h60" stroke="#ffd34d" stroke-width="4" />`)}
  <!-- Baumstriezel-Stand -->
  ${stall(60, 800, 440, 350, '#c8102e', '#fff3dc', 'BAUMSTRIEZEL · TRDELNÍK', inner, 300)}
  <g transform="translate(470 416)"><g class="d23-bob"><rect x="-22" y="-44" width="44" height="92" rx="12" fill="url(#d23striezel)" stroke="#6a3410" stroke-width="3" />${times(5, i => `<path d="M-22 ${-28 + i * 16} q 22 14 44 0" stroke="#7a3e12" stroke-width="4" fill="none" />`)}<ellipse cy="-44" rx="22" ry="8" fill="#5a2a0c" /><path d="M-20 -46 q -4 -20 12 -20 q 6 -18 20 -8 q 16 2 8 28 q -20 10 -40 0Z" fill="#fff8ec" /><circle cx="8" cy="-66" r="6" fill="#e0202a" /></g></g>
  <!-- Auslage: fertige Striezel -->
  ${times(5, i => `<g><rect x="${84 + i * 34}" y="684" width="28" height="44" rx="7" fill="url(#d23striezel)" stroke="#6a3410" stroke-width="2" /><path d="M${84 + i * 34} 696 q 14 8 28 0 M${84 + i * 34} 708 q 14 8 28 0" stroke="#7a3e12" stroke-width="3" fill="none" /><ellipse cx="${98 + i * 34}" cy="685" rx="13" ry="5" fill="#4a200a" /></g>`)}
  ${spot('striezel', 'gift', [396, 640, 88, 96], `${giftBox(440, 706, '#2f6fb8', '#ffd34d', 0.9)}<g class="mover d23-m-up"><rect x="408" y="656" width="64" height="72" rx="14" fill="url(#d23striezel)" stroke="#6a3410" stroke-width="3" />${times(4, i => `<path d="M408 ${672 + i * 14} q 32 14 64 0" stroke="#7a3e12" stroke-width="4" fill="none" />`)}<ellipse cx="440" cy="657" rx="31" ry="9" fill="#4a200a" />${times(14, () => `<circle cx="${f(r(412, 468))}" cy="${f(r(668, 722))}" r="1.8" fill="#fff" />`)}</g><path d="M466 712 q 16 -8 16 6 q -2 8 6 14 l-12 2 q -2 -12 -10 -22Z" fill="#ffd34d" stroke="#c89a20" />${glitter(476, 664, 0.6, 0.9)}`)}
  <text x="280" y="776" font-family="Georgia, serif" font-size="21" font-style="italic" font-weight="bold" fill="#ffe9a8" text-anchor="middle">Zimt · Nuss · Kakao · Wichtelstaub</text>
  <g pointer-events="none"><ellipse class="steam" cx="300" cy="540" rx="16" ry="22" fill="#fff" opacity=".4" /><ellipse class="steam s2" cx="380" cy="536" rx="16" ry="22" fill="#fff" opacity=".4" /></g>
  ${metro(640, 800, 'A', 'STAROMĚSTSKÁ')}
  ${lamp(760, 840, 230)}
  ${crowd([[540, 850, 1.5, 2, 3, 0.3], [772, 868, 1.2, 0, 1, 1.1], [870, 830, 1.4, 5, 2, 0.6], [930, 846, 1.2, 1, 4, 0], [1080, 820, 1.4, 3, 0, 0.8], [1150, 846, 1.3, 4, 6, 1.4]])}
  ${snow(80)}`;
}

// ───────────────────────── Szene B: Platz der Republik ─────────────────────────
function republik() {
  seed = 2323;
  const puppet = (x, y, c, d) => `<g class="d23-puppet" style="animation-delay:${-d}s"><path d="M${x - 12} ${y - 60} L${x - 12} ${y} M${x + 12} ${y - 60} L${x + 12} ${y} M${x} ${y - 60} V${y - 22}" stroke="#ddd" stroke-width="1.4" /><circle cx="${x}" cy="${y - 14}" r="10" fill="#f2c9a0" /><path d="M${x - 11} ${y - 18} L${x} ${y - 38} L${x + 11} ${y - 18}Z" fill="${c}" /><path d="M${x - 9} ${y - 4} h18 l5 26 h-28Z" fill="${c}" /><path d="M${x - 5} ${y + 22} v14 M${x + 5} ${y + 22} v14 M${x - 9} ${y} l-10 8 M${x + 9} ${y} l10 8" stroke="#5a3a1c" stroke-width="4" stroke-linecap="round" /><circle cx="${x - 4}" cy="${y - 14}" r="1.6" fill="#222" /><circle cx="${x + 4}" cy="${y - 14}" r="1.6" fill="#222" /></g>`;
  const theater = `
    <rect x="100" y="470" width="290" height="190" fill="#2a0e1c" /><path d="M100 640 h290 v20 h-290Z" fill="#8a5a30" />
    <circle cx="245" cy="560" r="110" fill="url(#d23warm)" /><path d="M150 640 l40 -60 l30 30 l40 -70 l50 100Z" fill="#33406a" opacity=".7" />
    ${puppet(190, 594, '#c8102e', 0)}${puppet(245, 590, '#ffd34d', 0.7)}
    <path d="M100 470 h60 q -6 90 -40 170 h-20Z" fill="#b3122a" /><path d="M116 470 q 0 90 -8 170 M136 470 q 0 80 -20 170" stroke="#7a0a1a" stroke-width="4" fill="none" />
    <path d="M100 470 h290 v18 q -24 22 -48 0 q -24 22 -48 0 q -24 22 -49 0 q -24 22 -48 0 q -24 22 -48 0 q -24 22 -49 0Z" fill="#d8283a" stroke="#ffd34d" stroke-width="3" />`;
  return `
  <rect width="1600" height="700" fill="url(#d23sky)" />${stars(110, 300)}
  <path d="M0 640 V420 L80 400 L120 430 L190 380 L260 430 V640Z" fill="#26305e" />
  ${house(-30, 640, 150, 360, '#b89ac0', '#5a3040', 2)}${house(120, 640, 140, 320, '#e0c090', '#7a3a28', 0)}${house(260, 640, 130, 350, '#a0b8c8', '#5a3040', 1)}
  <!-- Gemeindehaus (Obecní dům) mit Kuppel und Mosaik -->
  <circle cx="720" cy="360" r="330" fill="url(#d23warm)" opacity=".5" />
  <path d="M600 300 Q 604 170 720 150 Q 836 170 840 300Z" fill="url(#d23copper)" />${times(7, i => `<path d="M${612 + i * 36} 298 Q ${640 + i * 27} 190 720 152" stroke="#2e6a5a" stroke-width="3" fill="none" />`)}<path d="M640 214 Q 670 160 720 152 Q 780 160 806 226 Q 730 176 640 214Z" fill="#fff" opacity=".9" />
  <rect x="702" y="112" width="36" height="42" fill="url(#d23gold)" /><path d="M698 114 Q 720 76 742 114Z" fill="url(#d23copper)" /><path d="M720 92 V62" stroke="#ffd34d" stroke-width="4" /><circle cx="720" cy="64" r="6" fill="#ffd34d" />
  <rect x="400" y="350" width="640" height="290" fill="#ecdcb4" /><path d="M392 354 h656 v-16 h-656Z" fill="url(#d23gold)" /><path d="M392 338 q 80 -14 160 -4 t 336 0 t 160 4Z" fill="#fff" />
  <path d="M560 354 V330 A160 160 0 0 1 880 330 V354Z" fill="#d8b878" stroke="#a87a30" stroke-width="5" /><path d="M582 340 A138 138 0 0 1 858 340Z" fill="#2f6fb8" />
  <!-- Mosaik -->
  ${times(60, () => { const a = r(0.1, 3.04), R = r(20, 126); return `<rect x="${f(720 + R * Math.cos(a) - 5)}" y="${f(338 - R * Math.sin(a))}" width="9" height="9" fill="${['#ffd34d', '#e07a3a', '#7ac0e8', '#f4e8c8', '#2b8a5a'][Math.floor(r(0, 5))]}" opacity=".9" />`; })}
  <circle cx="720" cy="286" r="24" fill="#ffd34d" /><path d="M696 340 q 24 -60 48 0Z" fill="#fff3dc" /><circle cx="720" cy="292" r="13" fill="#f2c9a0" />
  ${times(9, i => `<rect x="${412 + i * 72 - (i > 3 ? 0 : 0)}" y="354" width="14" height="286" fill="#d8c08c" />`)}
  ${times(8, i => `<path d="M${436 + i * 72} 470 v-66 q 20 -30 40 0 v66Z" fill="url(#d23win)" stroke="#a87a30" stroke-width="4" /><path d="M${456 + i * 72} 388 v82" stroke="#a87a30" stroke-width="3" /><path d="M${432 + i * 72} 478 h48" stroke="#fff" stroke-width="6" stroke-linecap="round" /><rect x="${438 + i * 72}" y="500" width="36" height="56" fill="url(#d23win)" stroke="#a87a30" stroke-width="3" />`)}
  <path d="M560 640 V590 H880 V640" fill="#8a6430" /><path d="M548 592 h344 l-20 -26 h-304Z" fill="url(#d23copper)" /><path d="M560 572 q 160 -16 320 0 l6 8 h-332Z" fill="#fff" />
  <!-- Pulverturm -->
  <rect x="1080" y="230" width="190" height="410" fill="url(#d23dark)" /><path d="M1112 640 V540 Q 1175 450 1238 540 V640Z" fill="#141220" /><path d="M1112 640 V540 Q 1175 450 1238 540 V640" fill="none" stroke="#8a8494" stroke-width="6" />
  ${times(2, i => `<path d="M${1108 + i * 76} 420 v-90 q 28 -44 56 0 v90Z" fill="url(#d23win)" stroke="#8a8494" stroke-width="5" /><path d="M${1136 + i * 76} 312 v108" stroke="#5a5462" stroke-width="4" />`)}<path d="M1080 440 h190 M1080 300 h190" stroke="#8a8494" stroke-width="7" /><path d="M1080 298 h190 M1080 438 h190" stroke="#fff" stroke-width="3" />
  ${times(5, i => `<path d="M${1090 + i * 38} 480 v-20 q 9 -14 18 0 v20Z" fill="#7a7484" />`)}
  <path d="M1070 232 h210 v-16 h-210Z" fill="#7a7484" /><path d="M1084 218 L1140 60 H1210 L1266 218Z" fill="#26243a" /><path d="M1112 138 L1140 58 H1210 L1226 104 q -40 40 -114 34Z" fill="#fff" />
  ${[1076, 1274].map(x => `<rect x="${x - 14}" y="180" width="28" height="60" fill="#5a5462" /><path d="M${x - 18} 182 l18 -92 l18 92Z" fill="#26243a" /><path d="M${x - 8} 132 l8 -42 l6 32Z" fill="#fff" /><circle cx="${x}" cy="88" r="5" fill="#ffd34d" />`).join('')}<path d="M1150 60 v-18 M1200 60 v-18" stroke="#ffd34d" stroke-width="4" />
  ${house(1290, 640, 150, 330, '#d8a890', '#7a3a28', 1)}${house(1440, 640, 170, 370, '#98a8c8', '#5a3040', 0)}
  <g pointer-events="none">${lights(260, 330, 700, 330, 90, 24)}${lights(1040, 360, 1440, 340, 70, 20)}</g>
  ${cobbles(640)}
  <!-- Straßenbahn Linie 23 -->
  <path d="M0 716 H1600 M0 724 H1600" stroke="#2a2e44" stroke-width="4" /><path d="M0 466 H1600" stroke="#1c1e30" stroke-width="2.5" />
  ${spot('tram', 'decoy', [630, 480, 390, 242], `<path d="M800 500 l24 -32 h-40" stroke="#333" stroke-width="5" fill="none" /><rect x="640" y="500" width="370" height="204" rx="22" fill="url(#d23tram)" stroke="#5a0814" stroke-width="3" /><rect x="640" y="526" width="370" height="100" fill="#fff3dc" /><path d="M646 510 q 10 -18 60 -16 q 120 -10 240 0 q 50 0 60 16Z" fill="#fff" />${times(4, i => `<rect x="${724 + i * 66}" y="540" width="54" height="66" rx="7" fill="url(#d23win)" stroke="#5a0814" stroke-width="3" />${i === 1 ? '' : `<path d="M${738 + i * 66} 606 q 0 -24 13 -24 q 13 0 13 24Z" fill="${COLS[i + 1]}" /><circle cx="${751 + i * 66}" cy="576" r="8" fill="#f2c9a0" /><path d="M${742 + i * 66} 572 l9 -20 l9 20Z" fill="${COLS[i]}" />`}`)}<rect x="652" y="538" width="58" height="76" rx="8" fill="#bfe4ee" stroke="#5a0814" stroke-width="3" />${wichtel(682, 640, 0.95, '#17386e', '#17386e').replace('<g', '<g clip-path="none"')}<rect x="646" y="614" width="70" height="30" fill="#c8202e" /><rect x="654" y="502" width="54" height="26" rx="4" fill="#111" /><text x="681" y="522" font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="bold" fill="#ffd34d" text-anchor="middle">23</text><text x="870" y="520" font-family="Helvetica, Arial, sans-serif" font-size="15" font-weight="bold" fill="#fff" text-anchor="middle">NORDPOL · přes Vánoce</text><circle class="twinkle" cx="660" cy="664" r="11" fill="#fff8d0" /><circle cx="700" cy="664" r="7" fill="#ff8a3a" /><text x="850" y="674" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="#ffd87a" text-anchor="middle">Dopravní podnik Wichtel</text>${[700, 750, 900, 950].map(x => `<circle cx="${x}" cy="706" r="15" fill="#22242e" stroke="#8a90a4" stroke-width="4" />`).join('')}`)}
  <!-- Marionettentheater -->
  ${stall(80, 800, 330, 360, '#7b2d8b', '#ffd34d', 'MARIONETTEN', theater, 190)}
  ${spot('theater', 'gift', [296, 474, 96, 176], `${giftBox(342, 604, '#2b8a5a', '#ffd34d', 0.95)}<g class="mover d23-m-side"><path d="M302 492 h88 v150 h-104 q 26 -70 16 -150Z" fill="#b3122a" /><path d="M322 494 q 4 80 -10 146 M346 494 q 2 80 -4 146 M370 494 v146" stroke="#7a0a1a" stroke-width="4" fill="none" /></g><path d="M300 634 l22 -4 l3 12 l-22 5Z" fill="#2b8a5a" /><path d="M310 632 l3 12" stroke="#ffd34d" stroke-width="5" />${glitter(306, 620, 0.2, 0.9)}`)}
  <g transform="translate(244 770)"><text text-anchor="middle" font-family="Georgia, serif" font-size="20" font-style="italic" font-weight="bold" fill="#ffe9a8">Heute: „Der gestiefelte Karpfen“</text></g>
  <!-- Glaskugel-Stand -->
  ${stall(1130, 780, 250, 280, '#2f6fb8', '#eef3ff', 'BÖHMISCHES GLAS', times(18, i => { const x = 1158 + (i % 6) * 39, y = 562 + Math.floor(i / 6) * 42; return `<path d="M${x} ${y - 26} v12" stroke="#7a5a2a" stroke-width="1.6" /><circle class="${i % 4 ? '' : 'twinkle'}" cx="${x}" cy="${y}" r="13" fill="${COLS[i % 7]}" opacity=".92" /><ellipse cx="${x - 4}" cy="${y - 5}" rx="4" ry="3" fill="#fff" opacity=".8" />`; }), 210)}
  <!-- Fahrkartenautomat -->
  ${spot('automat', 'gift', [1424, 588, 104, 214], `<ellipse cx="1476" cy="800" rx="54" ry="9" fill="#1a1c38" opacity=".4" /><rect x="1430" y="600" width="92" height="198" rx="8" fill="#f8b322" stroke="#7a5608" stroke-width="4" /><path d="M1424 602 q 50 -24 104 0Z" fill="#fff" /><rect x="1442" y="616" width="68" height="44" rx="4" fill="#17386e" /><text x="1476" y="635" font-family="Helvetica, Arial, sans-serif" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">JÍZDENKY</text><text class="twinkle" x="1476" y="652" font-family="Helvetica, Arial, sans-serif" font-size="12" fill="#8dff7a" text-anchor="middle">Fahrkarten</text>${times(9, i => `<rect x="${1446 + (i % 3) * 16}" y="${670 + Math.floor(i / 3) * 13}" width="11" height="9" rx="2" fill="#fff" />`)}<rect x="1498" y="672" width="8" height="26" rx="3" fill="#222" /><rect x="1444" y="720" width="64" height="60" rx="4" fill="#241a08" />${giftBox(1476, 756, '#cf003d', '#fff', 0.85)}<g class="mover d23-m-door"><rect x="1444" y="720" width="64" height="60" rx="4" fill="#d89a10" stroke="#7a5608" stroke-width="3" /><text x="1476" y="755" font-family="Helvetica, Arial, sans-serif" font-size="12" font-weight="bold" fill="#5a3e04" text-anchor="middle">VÝDEJ</text></g><path d="M1500 774 l16 8 l-10 14 l-12 -10Z" fill="#cf003d" stroke="#7a0020" />${glitter(1514, 716, 0.8, 0.9)}`)}
  <!-- Bläser-Wichtel -->
  ${spot('blaeser', 'decoy', [880, 740, 160, 120], `<ellipse cx="960" cy="852" rx="76" ry="9" fill="#1a1c38" opacity=".4" /><g class="d23-bob">${wichtel(920, 850, 1.15, '#c8102e', '#17386e', '<path d="M4 -46 L34 -56 l12 -10 v26 l-12 -10 L4 -42Z" fill="#ffd34d" stroke="#a87a20" stroke-width="1.5" />')}</g><g class="d23-bob" style="animation-delay:-.5s">${wichtel(990, 852, 1.1, '#2b8a5a', '#17386e', '<path d="M-6 -44 q 30 10 20 -34" stroke="#ffd34d" stroke-width="7" fill="none" /><ellipse cx="14" cy="-80" rx="18" ry="8" fill="#ffd34d" stroke="#a87a20" />')}</g><text class="d22-zzz" x="956" y="762" font-size="26" fill="#fff">♪</text><text class="d22-zzz" style="animation-delay:-1.2s" x="1016" y="766" font-size="22" fill="#ffe9a8">♫</text>`)}
  ${metro(560, 810, 'B', 'NÁM. REPUBLIKY')}
  ${lamp(1078, 800, 200)}
  ${crowd([[440, 850, 1.45, 3, 4, 0.4], [690, 850, 1.35, 6, 0, 1], [760, 862, 1.2, 0, 2, 0.2], [1180, 850, 1.4, 1, 5, 0.7], [1260, 860, 1.2, 4, 3, 1.3], [1560, 860, 1.5, 2, 1, 0.5]])}
  ${snow(80)}`;
}

// ───────────────────────── Szene C: Vyšehrad ─────────────────────────
function vysehrad() {
  seed = 777;
  const spire = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#d23dark)" />${times(3, i => `<path d="M${x + w * 0.28} ${y + 66 + i * 84} v-34 q ${w * 0.22} -26 ${w * 0.44} 0 v34Z" fill="url(#d23win)" stroke="#9a94a4" stroke-width="3" />`)}<path d="M${x - 5} ${y} h${w + 10} v-10 h${-w - 10}Z" fill="#8a8494" /><path d="M${x} ${y - 8} L${x + w / 2} ${y - 160} L${x + w} ${y - 8}Z" fill="#33304a" /><path d="M${x + w * 0.2} ${y - 68} L${x + w / 2} ${y - 160} L${x + w * 0.64} ${y - 118} q -${w * 0.2} 18 -${w * 0.44} 50Z" fill="#fff" />${[0, w].map(a => `<path d="M${x + a - 7} ${y - 8} l7 -48 l7 48Z" fill="#33304a" />`).join('')}<path d="M${x + w / 2} ${y - 156} v-28 M${x + w / 2 - 8} ${y - 176} h16" stroke="#ffd34d" stroke-width="4" />`;
  return `
  <rect width="1600" height="700" fill="url(#d23dusk)" />${stars(90, 250)}
  <circle cx="640" cy="130" r="90" fill="url(#d23moon)" /><circle cx="640" cy="130" r="30" fill="#fff7dc" />
  <!-- Prager Burg und Veitsdom in der Ferne -->
  <g fill="#3a3470"><path d="M0 420 Q 200 330 480 372 T 900 420 L1100 440 V480 H0Z" /><rect x="170" y="318" width="330" height="44" /><path d="M280 318 V258 L292 206 L304 258 V318Z M316 318 V258 L328 206 L340 258 V318Z M348 318 V276 h80 v42Z M392 276 V236 L406 168 L420 236 V276Z" /><path d="M170 318 l12 -16 h306 l12 16Z" /></g>
  ${windows(182, 330, 14, 1, 23, 20, 8, 11)}<path d="M282 258 l10 -52 l6 26Z M318 258 l10 -52 l6 26Z M395 232 l11 -64 l7 34Z M182 302 h306" stroke="#fff" stroke-width="2" fill="#fff" />
  ${times(60, () => `<circle class="twinkle" style="--d:${f(r(0, 4))}s" cx="${f(r(0, 880))}" cy="${f(r(390, 460))}" r="${f(r(1, 2.2))}" fill="#ffd87a" />`)}
  <!-- Moldau mit Karlsbrücke -->
  <rect y="452" width="1100" height="220" fill="url(#d23river)" />${times(40, () => `<path d="M${f(r(0, 1000))} ${f(r(470, 650))} h${f(r(20, 80))}" stroke="#ffc890" stroke-width="2" opacity="${f(r(0.15, 0.5))}" />`)}
  <path d="M0 486 H1100 V512 H0Z" fill="#544a78" /><path d="M0 484 H1100" stroke="#fff" stroke-width="4" />${times(11, i => `<path d="M${i * 100 - 4} 512 h24 v34 h-24Z" fill="#544a78" /><path d="M${20 + i * 100} 512 q 38 -4 76 0 q -4 30 -4 34 q -34 -46 -68 0Z" fill="#544a78" /><path d="M${46 + i * 100} 484 v-14 q 5 -10 10 0 v14Z" fill="#3a3470" /><circle class="twinkle" style="--d:${i * 0.3}s" cx="${76 + i * 100}" cy="474" r="4" fill="#ffe7a0" />`)}
  <path d="M96 486 v-70 h40 v70Z M92 418 l24 -46 l24 46Z" fill="#3a3470" /><path d="M104 396 l12 -24 l10 18Z" fill="#fff" />
  <!-- Dampfer mit Lichterkette -->
  <g class="d23-boat"><path d="M300 590 h210 l-20 30 h-176Z" fill="#fff3dc" stroke="#7a1420" stroke-width="4" /><rect x="340" y="562" width="120" height="28" fill="#c8202e" />${times(5, i => `<rect x="${348 + i * 23}" y="568" width="14" height="14" fill="url(#d23win)" />`)}<rect x="384" y="528" width="20" height="36" fill="#222" /><path d="M384 536 h20" stroke="#c8102e" stroke-width="7" /><circle class="smoke" cx="394" cy="520" r="10" fill="#dfe6f6" opacity=".6" />${lights(306, 588, 394, 534, 10, 7)}${lights(394, 534, 504, 588, 10, 8)}</g>
  <!-- Basilika St. Peter und Paul -->
  <circle cx="1240" cy="380" r="300" fill="url(#d23warm)" opacity=".45" />
  ${spire(1090, 270, 92, 370)}${spire(1300, 270, 92, 370)}<path d="M1182 640 V400 L1241 310 L1300 400 V640Z" fill="#6a6474" /><path d="M1182 400 L1241 310 L1300 400" stroke="#fff" stroke-width="8" fill="none" /><circle cx="1241" cy="430" r="28" fill="url(#d23win)" stroke="#9a94a4" stroke-width="5" />${times(8, i => `<path d="M1241 430 l${f(27 * Math.cos(i * 0.785))} ${f(27 * Math.sin(i * 0.785))}" stroke="#6a6474" stroke-width="3" />`)}<path d="M1212 640 V540 Q 1241 490 1270 540 V640Z" fill="#4a2a18" stroke="#9a94a4" stroke-width="5" /><path d="M1200 480 h82" stroke="#ffd34d" stroke-width="5" />
  ${times(7, i => { const x = [960, 1010, 1060, 1430, 1480, 1530, 1580][i]; return `<path d="M${x} 640 v-60" stroke="#2a1c24" stroke-width="8" /><path d="M${x} 590 l-26 -50 M${x} 590 l28 -56 M${x} 584 v-70 M${x - 14} 560 l-16 -8 M${x + 14} 560 l16 -10" stroke="#2a1c24" stroke-width="5" stroke-linecap="round" /><path d="M${x - 26} 538 l12 22 M${x + 28} 532 l-12 24 M${x} 512 v26" stroke="#fff" stroke-width="3" stroke-linecap="round" />`; })}
  <!-- Festungsmauer -->
  <path d="M0 640 H920 L980 600 H1600 V700 H0Z" fill="#9a5a4a" />${times(90, i => `<rect x="${(i % 30) * 54 + (Math.floor(i / 30) % 2) * 27 - 20}" y="${646 + Math.floor(i / 30) * 16}" width="50" height="12" fill="#b06a56" opacity=".8" />`)}<path d="M0 640 H920 L980 602 H1600" stroke="#fff" stroke-width="12" fill="none" stroke-linejoin="round" />
  ${cobbles(692, 40)}
  <!-- Schinken-Stand -->
  ${stall(70, 800, 300, 300, '#e07a1e', '#fff3dc', 'PRAŽSKÁ ŠUNKA', `${wichtel(140, 730, 1.7, '#e0a100', '#fff')}<circle class="glow-pulse" cx="265" cy="680" r="90" fill="url(#d23fire)" /><path d="M190 640 h160" stroke="#444" stroke-width="7" /><g class="d23-ham"><ellipse cx="268" cy="640" rx="54" ry="34" fill="#c8603a" stroke="#7a2e14" stroke-width="4" /><path d="M232 622 l70 40 M232 658 l70 -40 M250 612 l46 58 M288 610 l-48 60" stroke="#8a3a1a" stroke-width="3" /></g>${times(6, i => `<path class="flame f${(i % 3) + 1}" d="M${222 + i * 18} 722 q -10 -14 0 -30 q 10 16 0 30Z" fill="${i % 2 ? '#ffb347' : '#ff7a1e'}" />`)}`, 200)}
  <text x="220" y="776" font-family="Georgia, serif" font-size="18" font-style="italic" font-weight="bold" fill="#ffe9a8" text-anchor="middle">Prager Schinken vom Spieß</text>
  <!-- Fass mit Deckel -->
  ${spot('fass', 'gift', [400, 686, 116, 142], `<ellipse cx="458" cy="826" rx="60" ry="10" fill="#1a1c38" opacity=".4" />${giftBox(458, 716, '#c8102e', '#ffd34d', 1)}<path d="M412 718 q -12 52 4 106 h84 q 16 -54 4 -106Z" fill="url(#d23wood)" stroke="#3e2410" stroke-width="3" /><path d="M430 720 q -6 50 2 104 M458 720 v104 M486 720 q 6 50 -2 104" stroke="#3e2410" stroke-width="3" fill="none" opacity=".6" /><path d="M408 744 q 50 12 100 0 M408 800 q 50 12 100 0" stroke="#8a90a4" stroke-width="8" fill="none" /><g class="mover d23-m-lid"><ellipse cx="458" cy="716" rx="50" ry="13" fill="#b87a44" stroke="#3e2410" stroke-width="3" /><path d="M416 712 q 42 -16 84 0 q -40 8 -84 0Z" fill="#fff" /></g><path d="M498 722 q 18 -8 18 6 q -4 8 4 16 l-12 0 q 0 -12 -10 -22Z" fill="#ffd34d" stroke="#c89a20" />${glitter(414, 700, 0.3, 0.9)}`)}
  <!-- Karpfenbottich -->
  ${spot('karpfen', 'decoy', [820, 706, 190, 130], `<ellipse cx="915" cy="832" rx="94" ry="11" fill="#1a1c38" opacity=".4" /><path d="M830 756 l14 74 h142 l14 -74Z" fill="#6a90b0" stroke="#33506a" stroke-width="4" /><ellipse cx="915" cy="756" rx="85" ry="17" fill="#33608a" stroke="#33506a" stroke-width="4" /><path d="M850 756 h30 M930 762 h40" stroke="#bfe4ee" stroke-width="3" /><g class="d23-carp"><path d="M884 752 q 4 -44 34 -46 q 26 2 26 46Z" fill="#c89a3a" stroke="#7a5a1a" stroke-width="2" /><circle cx="904" cy="726" r="6" fill="#fff" /><circle cx="926" cy="726" r="6" fill="#fff" /><circle cx="905" cy="727" r="3" fill="#111" /><circle cx="925" cy="727" r="3" fill="#111" /><ellipse cx="915" cy="742" rx="9" ry="6" fill="#7a3a1a" /><path d="M896 712 q 18 -28 38 -2Z" fill="#c8102e" /><circle cx="916" cy="696" r="5" fill="#fff" /></g><rect x="862" y="784" width="106" height="28" rx="4" fill="#fffef4" stroke="#999" /><text x="915" y="803" font-family="Comic Sans MS, cursive" font-size="14" fill="#222" text-anchor="middle">Bitte adoptieren!</text>`)}
  <!-- Kanone -->
  ${spot('kanone', 'gift', [1010, 684, 190, 140], `<ellipse cx="1110" cy="822" rx="90" ry="10" fill="#1a1c38" opacity=".4" /><path d="M1096 800 l84 6 l14 14 h-90Z" fill="#5a3a1c" />${giftBox(1036, 722, '#17788a', '#ffd34d', 0.95)}<path d="M1026 700 L1170 742 q 18 14 6 34 q -10 14 -28 8 L1014 742Z" fill="#3a3e50" stroke="#16182a" stroke-width="3" /><path d="M1060 710 l-12 44 M1110 726 l-12 44" stroke="#8a90a4" stroke-width="7" /><circle cx="1184" cy="768" r="9" fill="#3a3e50" /><path d="M1036 700 q 60 6 120 34 q -60 -10 -120 -34Z" fill="#fff" /><ellipse cx="1020" cy="721" rx="11" ry="23" fill="#0a0a14" transform="rotate(16 1020 721)" /><circle cx="1124" cy="790" r="32" fill="#6a4424" stroke="#2a1808" stroke-width="6" />${times(8, i => `<path d="M1124 790 l${f(29 * Math.cos(i * 0.785))} ${f(29 * Math.sin(i * 0.785))}" stroke="#2a1808" stroke-width="5" />`)}<g class="mover d23-m-down"><circle cx="1020" cy="721" r="19" fill="#eef3ff" stroke="#a4b4d8" stroke-width="2" /></g><path d="M1012 738 q -14 6 -8 20 l10 -4 q -4 -8 4 -14Z" fill="#17a0b8" />${glitter(1024, 696, 0.5, 0.9)}`)}
  <!-- Laternenbaum mit Brief -->
  ${stall(1240, 790, 220, 250, '#2b8a5a', '#fff3dc', 'LATERNEN', times(4, i => `<g><path d="M${1276 + i * 49} 592 v14" stroke="#5a3a1c" stroke-width="3" /><path d="M${1262 + i * 49} 610 h28 l-4 44 h-20Z" fill="${['#ff8a5a', '#8dd0ff', '#ffd34d', '#d89aff'][i]}" stroke="#333" stroke-width="3" /><circle class="twinkle" style="--d:${i * 0.5}s" cx="${1276 + i * 49}" cy="634" r="8" fill="#fffbe0" /></g>`), 140)}
  ${spot('laterne', 'message', [1482, 620, 104, 194], `<ellipse cx="1534" cy="812" rx="52" ry="9" fill="#1a1c38" opacity=".4" /><circle class="glow-pulse" cx="1534" cy="722" r="50" fill="url(#d23warm)" /><path d="M1492 802 h84 v10 h-84Z M1488 654 h92 l-22 -26 h-48Z" fill="#2a2e44" /><path d="M1520 630 q 14 -22 28 0" stroke="#2a2e44" stroke-width="6" fill="none" /><path d="M1500 628 q 34 -16 68 0 l12 22 q -46 -10 -92 0Z" fill="#fff" /><rect x="1498" y="656" width="72" height="146" fill="#ffd98a" />${scroll(1534, 746, 0.85)}<path d="M1518 756 h32 v46 h-32Z" fill="#fff8e6" /><path class="flame" d="M1534 756 q -11 -14 0 -32 q 11 18 0 32Z" fill="#ff8a30" /><g class="mover d23-m-door"><rect x="1498" y="656" width="72" height="146" fill="#ffc85a" opacity=".45" stroke="#2a2e44" stroke-width="6" /><path d="M1534 656 v146 M1498 730 h72" stroke="#2a2e44" stroke-width="4" /></g><path d="M1562 782 l18 -8 l6 15 l-18 8Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="2" /><circle cx="1574" cy="786" r="4" fill="#b3122a" />${glitter(1582, 766, 0.1, 0.9)}`)}
  <!-- Fernrohr-Wichtel -->
  ${spot('fernrohr', 'decoy', [540, 622, 100, 196], `<ellipse cx="592" cy="816" rx="46" ry="8" fill="#1a1c38" opacity=".4" />${wichtel(604, 814, 1.55, '#2f6fb8', '#e0a100')}<path d="M566 812 L574 710 L592 812" stroke="#4a5070" stroke-width="6" fill="none" /><path d="M546 690 L604 716 L600 728 L542 706Z" fill="url(#d23gold)" stroke="#7a5608" stroke-width="2" /><ellipse cx="544" cy="698" rx="5" ry="9" fill="#bfe4ee" />`)}
  ${metro(730, 810, 'C', 'VYŠEHRAD')}
  ${lamp(1216, 860, 210)}
  ${crowd([[34, 866, 1.4, 0, 2, 0.3], [386, 872, 1.15, 4, 1, 1], [1010, 876, 1.2, 3, 6, 0.6], [1290, 862, 1.4, 5, 4, 0.1], [1360, 868, 1.2, 1, 0, 0.9], [1440, 864, 1.35, 6, 3, 1.4]])}
  ${snow(70)}`;
}

export const SCENES = {
  hbf: { build: hauptbahnhof, name: 'Prag Hauptbahnhof', station: 'Hlavní nádraží', line: 'C' },
  altstadt: { build: altstadt, name: 'Altstädter Ring', station: 'Staroměstská', line: 'A' },
  republik: { build: republik, name: 'Platz der Republik', station: 'Náměstí Republiky', line: 'B' },
  vysehrad: { build: vysehrad, name: 'Vyšehrad', station: 'Vyšehrad', line: 'C' },
};

export const buildScenes = here => `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Weihnachtliches Prag mit drei Weihnachtsmärkten">
  ${defs()}
  ${Object.entries(SCENES).map(([id, s]) => `<g class="d23-scene${id === here ? ' here' : ''}" data-scene="${id}">${s.build()}</g>`).join('')}
  <rect width="1600" height="900" fill="url(#d23vignette)" pointer-events="none" />
</svg>`;
