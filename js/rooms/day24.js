// Tag 24 · Heiligabend in der großen Wichtelstube
// Finale: Alle sechs Wichtel sitzen am Polarkreis an einer Tafel. Vier Kerzen am Adventskranz bringen den Baum zum Strahlen.
import { WICHTEL } from '../config.js';
import { gnomeSvg } from '../avatar.js';

let seed = 2424;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => Number(n).toFixed(1);
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

const giftBox = (x, y, c = '#c8102e', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d24sparkle)" />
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
      <circle r="38" fill="url(#d24sparkle)" />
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

const parcel = (x, y, w, h, c, rib) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#0003" stroke-width="2" /><path d="M${x + w / 2} ${y} v${h} M${x} ${y + h * 0.45} h${w}" stroke="${rib}" stroke-width="${f(Math.max(4, w * 0.09))}" /><path d="M${x + w / 2} ${y} q -16 -18 -20 -4 q 4 8 20 4 q 16 4 20 -4 q -4 -14 -20 4" fill="${rib}" />`;

function tree(x, base, h, balls = 40) {
  const tiers = 6;
  return `<rect x="${x - h * 0.03}" y="${base - h * 0.1}" width="${h * 0.06}" height="${h * 0.1}" fill="#4a2e18" />
    ${times(tiers, i => { const k = tiers - 1 - i, w = h * (0.09 + k * 0.045), y = base - h * 0.95 + k * h * 0.14, hh = h * 0.21; return `<path d="M${x} ${f(y)} L${f(x + w)} ${f(y + hh)} q ${f(-w)} ${f(h * 0.035)} ${f(-2 * w)} 0Z" fill="${k % 2 ? '#1c5c3c' : '#22704a'}" /><path d="M${f(x - w)} ${f(y + hh)} q ${f(w)} ${f(h * 0.035)} ${f(2 * w)} 0 l${f(-w * 0.16)} ${f(-hh * 0.18)} q ${f(-w * 0.84)} ${f(h * 0.03)} ${f(-w * 1.68)} 0Z" fill="#fff" opacity=".75" />`; })}
    ${times(balls, () => { const t = r(0.08, 0.97), w = h * (0.05 + t * 0.24); return `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${f(x + r(-1, 1) * w)}" cy="${f(base - h * 0.95 + t * h * 0.88)}" r="${f(h * 0.011 + 1)}" fill="${BULBS[Math.floor(r(0, 5))]}" />`; })}
    <circle class="glow-pulse" cx="${x}" cy="${base - h * 0.97}" r="${h * 0.13}" fill="url(#d24warm)" /><path d="M${x} ${f(base - h * 1.03)} l${f(h * 0.014)} ${f(h * 0.035)} l${f(h * 0.038)} ${f(h * 0.002)} l${f(-h * 0.03)} ${f(h * 0.024)} l${f(h * 0.011)} ${f(h * 0.037)} l${f(-h * 0.033)} ${f(-h * 0.021)} l${f(-h * 0.033)} ${f(h * 0.021)} l${f(h * 0.011)} ${f(-h * 0.037)} l${f(-h * 0.03)} ${f(-h * 0.024)} l${f(h * 0.038)} ${f(-h * 0.002)}Z" fill="#ffe27a" />`;
}

function defs() {
  const stops = st => st.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}" />`).join('');
  const lin = (id, ...st) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops(st)}</linearGradient>`;
  const rad = (id, ...st) => `<radialGradient id="${id}">${stops(st)}</radialGradient>`;
  return `<defs>
    ${lin('d24wall', [0, '#4a2a18'], [1, '#94602f'])}
    ${lin('d24floor', [0, '#8a5630'], [1, '#442412'])}
    ${lin('d24night', [0, '#050a24'], [0.7, '#1c2c64'], [1, '#4a5a94'])}
    ${lin('d24stone', [0, '#a09aa6'], [1, '#5c5664'])}
    ${lin('d24gold', [0, '#fff0b0'], [0.5, '#dba63c'], [1, '#8a5e1c'])}
    ${lin('d24red', [0, '#d8283a'], [1, '#860e1e'])}
    ${lin('d24velvet', [0, '#2f7a56'], [1, '#143c2a'])}
    ${lin('d24ginger', [0, '#c8843e'], [1, '#8a4e1e'])}
    <linearGradient id="d24auroraA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5fffb0" stop-opacity="0" /><stop offset=".5" stop-color="#5fffb0" stop-opacity=".8" /><stop offset="1" stop-color="#a86aff" stop-opacity="0" /></linearGradient>
    ${rad('d24warm', [0, '#ffdf90', 0.75], [1, '#ffb347', 0])}
    ${rad('d24fire', [0, '#ffb050', 0.85], [1, '#ff6a20', 0])}
    ${rad('d24sparkle', [0, '#fff7c2', 0.95], [0.6, '#ffd34d', 0.35], [1, '#ffd34d', 0])}
    <radialGradient id="d24vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#1a0800" stop-opacity=".62" /></radialGradient>
    <clipPath id="d24pane"><path d="M470 400 V220 Q 660 60 850 220 V400Z" /></clipPath>
  </defs>`;
}

const spot = (id, kind, box, inner) => `<g class="spot${kind === 'decoy' ? ' decoy' : ''}" data-spot="${id}"><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="transparent" />${inner}</g>`;

function hall() {
  return `
  <rect width="1600" height="640" fill="url(#d24wall)" />
  ${times(13, i => `<rect y="${i * 50}" width="1600" height="46" rx="20" fill="#7a4a26" opacity=".55" /><path d="M0 ${i * 50 + 8} H1600" stroke="#c89058" stroke-width="2" opacity=".3" />`)}
  ${times(30, () => `<ellipse cx="${f(r(0, 1600))}" cy="${Math.floor(r(0, 12)) * 50 + 24}" rx="9" ry="5" fill="#3e2210" opacity=".45" />`)}
  <!-- Dachbalken -->
  <path d="M0 0 H1600 V34 H0Z" fill="#3a2010" />${[40, 440, 890, 1290, 1560].map(x => `<path d="M${x - 16} 0 h32 v70 h-32Z" fill="#4a2a16" /><path d="M${x - 16} 60 l-44 -40 M${x + 16} 60 l44 -40" stroke="#4a2a16" stroke-width="15" />`).join('')}
  <path d="M0 640 H1600 V900 H0Z" fill="url(#d24floor)" />${times(8, i => `<path d="M0 ${650 + i * 14 + i * i * 3} H1600" stroke="#2e180a" stroke-width="3" opacity=".6" />`)}
  <rect y="626" width="1600" height="16" fill="#3a2010" />
  <!-- großer Teppich -->
  <ellipse cx="760" cy="820" rx="560" ry="66" fill="#7a1424" /><ellipse cx="760" cy="820" rx="530" ry="56" fill="none" stroke="#ffd87a" stroke-width="5" /><ellipse cx="760" cy="820" rx="480" ry="44" fill="none" stroke="#ffd87a" stroke-width="2" stroke-dasharray="14 10" />`;
}

// Fenster: Polarlicht über dem Wichteldorf, der Schlitten startet
function windowScene() {
  const hut = (x, y, k) => `<path d="M${x} ${y} v${-22 * k} h${40 * k} v${22 * k}Z" fill="#5a3420" /><path d="M${x - 7 * k} ${y - 20 * k} L${x + 20 * k} ${y - 46 * k} L${x + 47 * k} ${y - 20 * k}Z" fill="#fff" /><rect class="twinkle" style="--d:${f(r(0, 3))}s" x="${x + 14 * k}" y="${y - 17 * k}" width="${11 * k}" height="${11 * k}" fill="#ffd87a" />`;
  const burst = (x, y, c, d) => `<g class="d24-burst" style="--d:${d}s"><circle cx="${x}" cy="${y}" r="46" fill="transparent" />${times(12, i => { const a = i * Math.PI / 6; return `<path d="M${f(x + 12 * Math.cos(a))} ${f(y + 12 * Math.sin(a))} L${f(x + 42 * Math.cos(a))} ${f(y + 42 * Math.sin(a))}" stroke="${c}" stroke-width="4" stroke-linecap="round" />`; })}</g>`;
  return `
  <g clip-path="url(#d24pane)">
    <rect x="460" y="90" width="400" height="320" fill="url(#d24night)" />
    ${times(60, () => `<circle class="twinkle" style="--d:${f(r(0, 4))}s" cx="${f(r(470, 850))}" cy="${f(r(120, 320))}" r="${f(r(0.6, 2))}" fill="#fff" />`)}
    <g class="aurora"><path d="M440 240 Q 540 140 650 210 T 880 170 V230 Q 760 230 650 270 T 440 300Z" fill="url(#d24auroraA)" opacity=".75" /><path d="M440 200 Q 580 110 700 160 T 880 130 V160 Q 760 190 680 200 T 440 240Z" fill="url(#d24auroraA)" opacity=".5" /></g>
    ${burst(550, 210, '#ffd34d', 0)}${burst(760, 190, '#ff7a9a', 0.6)}${burst(660, 160, '#7ad8ff', 1.2)}${burst(810, 250, '#8dff7a', 1.8)}
    <g class="d24-sleigh"><g fill="#0b1230">${times(4, i => `<path d="M${-i * 26} 0 q 6 -6 15 -3 l6 -8 l5 2 l-3 9 l3 8 l-3 -1 l-4 -5 h-10 l-5 7 l-2 -2Z" />`)}<path d="M-124 -12 q 2 14 14 14 h20 l7 -12 h-18 l-4 -7Z" /><circle cx="-103" cy="-16" r="6" /></g><circle class="twinkle" cx="25" cy="-6" r="3.5" fill="#ff4a4a" /></g>
    <path d="M460 370 Q 560 320 660 350 T 860 335 V410 H460Z" fill="#dfe8fa" />${hut(500, 374, 1)}${hut(585, 384, 1.2)}${hut(700, 372, 0.9)}${hut(770, 386, 1.1)}
    ${times(6, i => { const x = [482, 562, 660, 690, 757, 834][i]; return `<path d="M${x} 330 l15 52 h-30Z" fill="#17402e" /><path d="M${x} 330 l7 24 h-14Z" fill="#fff" />`; })}
    ${times(26, () => `<circle class="snow" style="--d:${f(r(0, 7))}s;--t:${f(r(5, 9))}s;--x:${f(r(-20, 20))}px" cx="${f(r(470, 850))}" cy="100" r="${f(r(1, 2.6))}" fill="#fff" />`)}
  </g>`;
}

// Rentier am Fenster (Ablenkung)
function rentierSpot() {
  return `
  ${spot('rentier', 'decoy', [716, 276, 116, 122], `<g transform="translate(-134 0)"><g class="d24-peek">
      <path d="M892 330 q -26 -14 -22 -42 M880 312 l-16 -8 M926 330 q 26 -14 22 -42 M938 312 l16 -8" stroke="#8a6238" stroke-width="6" fill="none" stroke-linecap="round" />
      <path d="M886 342 l-22 -6 q 4 16 20 16Z M932 342 l22 -6 q -4 16 -20 16Z" fill="#8a5a34" /><path d="M884 336 q 25 -20 50 0 l-5 44 q -20 18 -40 0Z" fill="#9c6a3e" /><ellipse cx="909" cy="378" rx="22" ry="17" fill="#c89a6a" />
      <circle cx="898" cy="348" r="5" fill="#fff" /><circle cx="920" cy="348" r="5" fill="#fff" /><circle cx="899" cy="350" r="3" fill="#111" /><circle cx="919" cy="350" r="3" fill="#111" /><circle class="glow-pulse" cx="909" cy="372" r="20" fill="#ff5a4a" opacity=".35" /><circle cx="909" cy="372" r="9" fill="#e0202a" />
      <path d="M882 330 q 26 -38 54 0Z" fill="#c8102e" /><rect x="880" y="326" width="58" height="9" rx="4" fill="#fff" /><circle cx="910" cy="306" r="6" fill="#fff" /></g></g>`)}
  <path d="M470 400 V220 Q 660 60 850 220 V400Z" fill="none" stroke="#3a2010" stroke-width="18" pointer-events="none" /><path d="M660 142 V400 M470 270 H850" stroke="#3a2010" stroke-width="8" pointer-events="none" />
  <path d="M476 392 q 80 -26 170 -4 h-170Z" fill="#fff" pointer-events="none" /><rect x="446" y="398" width="428" height="15" rx="4" fill="#6e4020" />
  <path d="M452 212 Q 440 330 456 398 h-34 q -10 -110 10 -196Z M868 212 Q 880 330 864 398 h34 q 10 -110 -10 -196Z" fill="url(#d24red)" />
  <g pointer-events="none">${lights(440, 210, 660, 116, -26, 14)}${lights(660, 116, 880, 210, -26, 14)}</g>`;
}

function banner() {
  const word = 'FROHE WEIHNACHTEN';
  return `<path d="M905 96 Q 1100 146 1330 92" stroke="#d8c08c" stroke-width="3" fill="none" />${[...word].map((c, i) => {
    if (c === ' ') return '';
    const t = (i + 0.5) / word.length, x = 912 + t * 412, y = 98 + 100 * t * (1 - t);
    return `<g class="d24-flagge" style="animation-delay:${f(-i * 0.21)}s"><path d="M${f(x - 12)} ${f(y - 4)} h24 v30 l-12 9 l-12 -9Z" fill="${['#c8102e', '#2b8a5a', '#e0a100'][i % 3]}" /><text x="${f(x)}" y="${f(y + 19)}" font-family="Georgia, serif" font-size="19" font-weight="bold" fill="#fff" text-anchor="middle">${c}</text></g>`;
  }).join('')}`;
}

// Kamin mit Strümpfen
function fireplace() {
  const sock = (x, c, i) => `<g class="d24-sock" style="animation-delay:${f(-i * 0.5)}s"><path d="M${x - 14} 322 h28 v42 q 18 4 18 16 q -2 12 -18 12 h-14 q -14 0 -14 -16Z" fill="${c}" /><rect x="${x - 18}" y="314" width="36" height="14" rx="5" fill="#fff" /><path d="M${x + 14} 374 q 12 4 12 12" stroke="#fff" stroke-width="3" fill="none" opacity=".7" /></g>`;
  return `
  <path d="M130 0 H330 V240 H130Z" fill="url(#d24stone)" />${times(24, i => `<rect x="${134 + (i % 4) * 50 + (Math.floor(i / 4) % 2) * 14 - 6}" y="${6 + Math.floor(i / 4) * 40}" width="42" height="32" rx="8" fill="#b8b2be" opacity=".45" />`)}
  <path d="M70 640 V310 H390 V640Z" fill="url(#d24stone)" />${times(40, i => { const y = 330 + Math.floor(i / 8) * 62, x = 74 + (i % 8) * 40 + (Math.floor(i / 8) % 2) * 10; return x > 340 && i % 8 === 7 ? '' : `<rect x="${x}" y="${y}" width="33" height="52" rx="9" fill="#b8b2be" opacity=".4" />`; })}
  <path d="M130 640 V470 Q 230 380 330 470 V640Z" fill="#160a08" /><path d="M130 640 V470 Q 230 380 330 470 V640" fill="none" stroke="#7a7480" stroke-width="12" />
  <circle class="glow-pulse" cx="230" cy="600" r="210" fill="url(#d24fire)" />
  <path d="M164 626 l130 -22 M168 604 l126 22" stroke="#5a2e14" stroke-width="18" stroke-linecap="round" />
  <path class="flame" d="M230 612 C 176 590 196 530 226 480 C 262 530 284 590 230 612Z" fill="#ff7a1e" /><path class="flame f2" d="M200 612 C 166 596 180 560 196 530 C 220 560 230 596 200 612Z" fill="#ffa63a" /><path class="flame f3" d="M260 612 C 226 596 244 560 262 526 C 284 560 294 596 260 612Z" fill="#ffa63a" /><path class="flame f4" d="M230 612 C 208 598 214 570 230 546 C 248 570 254 598 230 612Z" fill="#ffe07a" />
  ${times(7, i => `<circle class="ember e${(i % 3) + 1}" cx="${f(r(190, 270))}" cy="560" r="${f(r(1.4, 3))}" fill="#ffc860" />`)}
  <rect x="50" y="290" width="360" height="26" rx="6" fill="#5a3218" /><path d="M50 292 h360" stroke="#a06a3c" stroke-width="4" />
  <path d="M56 292 q 40 -26 84 -8 t 90 0 t 90 0 t 84 8Z" fill="#1f6a44" />${times(22, i => `<circle class="twinkle" style="--d:${f(r(0, 3))}s" cx="${66 + i * 15.6}" cy="${f(282 + 5 * Math.sin(i))}" r="4" fill="${BULBS[i % 5]}" />`)}
  ${[84, 384].map(x => `<rect x="${x - 8}" y="234" width="16" height="42" fill="#f4e8d0" /><path class="flame" d="M${x} 210 q 11 14 0 24 q -11 -10 0 -24Z" fill="#ffb347" />`).join('')}
  ${sock(96, '#c8102e', 0)}${sock(148, '#1f7a4d', 1)}${sock(202, '#2b6cb0', 2)}${sock(312, '#e0a100', 4)}${sock(364, '#7b2d8b', 5)}`;
}

// Der prall gefüllte Strumpf
function strumpfSpot() {
  return spot('strumpf', 'gift', [226, 306, 66, 96], `
    ${giftBox(258, 336, '#17788a', '#ffd34d', 0.8)}
    <g class="mover d24-m-swing"><path d="M238 324 h38 l4 40 q 16 6 14 20 q -4 14 -22 12 h-20 q -20 0 -18 -20Z" fill="#8b4513" stroke="#5a2a08" stroke-width="2" /><rect x="232" y="312" width="48" height="17" rx="6" fill="#fff" /><circle cx="262" cy="360" r="11" fill="#a85a24" /></g>
    <path d="M270 314 q 6 -18 18 -10 q 2 12 -18 10Z" fill="#ffd34d" stroke="#c89a20" />${glitter(290, 306, 0.4, 0.8)}`);
}

// Gemeinschaftsbild über dem Kamin: dahinter steckt der letzte Brief
function bildSpot() {
  return spot('bild', 'message', [158, 88, 148, 134], `
    <rect x="166" y="98" width="130" height="112" fill="#3a2010" />${scroll(230, 162, 0.95)}
    <path d="M286 200 l24 6 l-5 18 l-24 -7Z" fill="#f3e3bf" stroke="#b79a62" stroke-width="2" /><circle cx="297" cy="213" r="4" fill="#b3122a" />
    <g class="mover d24-m-tilt"><rect x="162" y="94" width="138" height="118" rx="4" fill="url(#d24gold)" stroke="#6a4410" stroke-width="2" /><rect x="174" y="106" width="114" height="94" fill="#bcd8f0" /><path d="M174 172 l30 -40 l24 28 l26 -42 l34 54 v28 h-114Z" fill="#f4f8ff" />${WICHTEL.map((w, i) => `<path d="M${183 + i * 17} 190 l8 -26 l8 26Z" fill="${w.hat}" /><circle cx="${191 + i * 17}" cy="190" r="6" fill="#f2c9a0" /><path d="M${185 + i * 17} 190 q 6 18 12 0Z" fill="${w.beard}" />`).join('')}</g>
    ${glitter(168, 100, 0.1, 0.8)}`);
}

// Pinnwand mit 23 Postkarten der Reise
function tafelSpot() {
  const icons = ['🔨', '🌺', '🌟', '🐴', '⛺', '🫕', '🌋', '⚓', '🗼', '⛸️', '🎪', '🏔️', '🏮', '🥨', '⛵', '🦌', '🎄', '🌄', '☘️', '🏰', '🦢', '🚂', '🚇', '❤️'];
  return spot('tafel', 'decoy', [1322, 150, 250, 256], `
    <rect x="1322" y="150" width="250" height="256" rx="6" fill="#c89a62" stroke="#5a3218" stroke-width="10" /><rect x="1374" y="138" width="146" height="28" rx="5" fill="#17386e" stroke="#ffd87a" stroke-width="2" /><text x="1447" y="158" font-family="Georgia, serif" font-size="16" font-weight="bold" fill="#ffe9a8" text-anchor="middle">Unsere Reise</text>
    <path d="M${times(24, i => `${i ? 'L' : ''}${1350 + (i % 6) * 39} ${198 + Math.floor(i / 6) * 52} `)}" stroke="#c8102e" stroke-width="1.6" fill="none" opacity=".6" />
    ${times(24, i => { const x = 1350 + (i % 6) * 39, y = 198 + Math.floor(i / 6) * 52; return `<g transform="rotate(${f(r(-6, 6))} ${x} ${y})"><rect x="${x - 16}" y="${y - 18}" width="32" height="40" fill="${i === 23 ? '#ffe9a8' : '#fffdf4'}" stroke="#0003" /><text x="${x}" y="${y + 6}" font-size="18" text-anchor="middle">${icons[i]}</text><text x="${x}" y="${y + 18}" font-family="Georgia, serif" font-size="9" font-weight="bold" fill="#8a1a2a" text-anchor="middle">${i + 1}</text><circle cx="${x}" cy="${y - 16}" r="3" fill="#c8102e" /></g>`; })}`);
}

// Christbaumkugel mit Türchen
function kugelSpot() {
  return spot('kugel', 'gift', [1108, 424, 84, 96], `
    <path d="M1150 424 v16" stroke="#c89a20" stroke-width="3" /><rect x="1141" y="436" width="18" height="12" rx="3" fill="url(#d24gold)" /><circle cx="1150" cy="482" r="36" fill="#5a0a18" />${giftBox(1150, 486, '#2b8a5a', '#ffd34d', 0.72)}
    <g class="mover d24-m-door"><circle cx="1150" cy="482" r="36" fill="#d8283a" stroke="#8a0e1e" stroke-width="2" /><path d="M1117 470 q 33 16 66 0 M1117 494 q 33 16 66 0" stroke="#ffd34d" stroke-width="4" fill="none" /><ellipse cx="1137" cy="464" rx="10" ry="6" fill="#fff" opacity=".65" /></g>
    <path d="M1182 498 l12 6 l-7 11 l-11 -7Z" fill="#2b8a5a" />${glitter(1184, 456, 0.6, 0.9)}`);
}

// Festtafel mit allen sechs Wichteln
function table() {
  const seats = WICHTEL.map((w, i) => `<g class="d24-sway" style="animation-delay:${f(-i * 0.47)}s">${gnomeSvg(w, 118).replace('<svg ', `<svg x="${404 + i * 92}" y="566" `)}</g>`).join('');
  const plate = x => `<ellipse cx="${x}" cy="700" rx="29" ry="8" fill="#fff" stroke="#c8d0e0" stroke-width="2" />`;
  const cookie = (x, y, c) => `<path d="M${x} ${y - 9} l3 6 l7 0 l-5 5 l2 7 l-7 -4 l-7 4 l2 -7 l-5 -5 l7 0Z" fill="${c}" stroke="#7a4a1a" />`;
  return `
  <!-- hohe Stuhllehnen -->
  ${times(6, i => `<path d="M${422 + i * 92} 700 V590 q 41 -34 82 0 V700Z" fill="#5a3218" stroke="#3a1e0c" stroke-width="3" />`)}
  ${seats}
  <ellipse cx="690" cy="858" rx="330" ry="14" fill="#000" opacity=".3" />
  <rect x="430" y="730" width="24" height="124" fill="#5a3218" /><rect x="936" y="730" width="24" height="124" fill="#5a3218" />
  <path d="M388 686 H1002 V712 H388Z" fill="#fff" /><path d="M388 700 H1002 V760 ${times(12, i => `q -25.6 26 -51.2 0 `)}Z" fill="url(#d24red)" /><path d="M388 742 h614" stroke="#ffd87a" stroke-width="4" stroke-dasharray="14 9" />
  ${times(6, i => plate(449 + i * 92))}
  ${times(5, i => cookie(440 + i * 9, 696 - (i % 2) * 5, i % 2 ? '#f0c878' : '#e0a050'))}
  <!-- Gans? Nein: Knödelberg -->
  <ellipse cx="541" cy="700" rx="40" ry="9" fill="url(#d24gold)" />${times(9, i => `<circle cx="${518 + (i % 5) * 11 + (i > 4 ? 6 : 0)}" cy="${692 - (i > 4 ? 13 : 0)}" r="9" fill="#fff3dc" stroke="#d8c08c" />`)}<ellipse class="steam" cx="541" cy="664" rx="12" ry="14" fill="#fff" opacity=".45" />
  <path d="M592 676 h34 l-6 26 h-22Z" fill="#b87a3a" stroke="#6a3a14" stroke-width="2" /><ellipse cx="609" cy="676" rx="17" ry="5" fill="#7a1420" /><ellipse class="steam s2" cx="609" cy="654" rx="9" ry="13" fill="#fff" opacity=".45" />`;
}

// Adventskranz: antippen zündet Kerze für Kerze an
function wreath() {
  return `
  <g class="d24-kranz" role="button" aria-label="Kerzen anzünden">
    <rect x="636" y="598" width="150" height="116" fill="transparent" />
    <circle class="d24-aura" cx="711" cy="640" r="120" fill="url(#d24warm)" />
    ${times(4, i => { const x = 660 + i * 34; return `<rect x="${x - 8}" y="${644 - (i % 2) * 6}" width="16" height="${46 + (i % 2) * 6}" fill="#c8102e" /><path d="M${x} ${644 - (i % 2) * 6} v-7" stroke="#222" stroke-width="2" /><g class="d24-licht" data-nr="${i}"><path class="flame f${i + 1}" d="M${x} ${612 - (i % 2) * 6} q 12 15 0 26 q -12 -11 0 -26Z" fill="#ffb347" /><circle cx="${x}" cy="${626 - (i % 2) * 6}" r="17" fill="#ffe07a" opacity=".35" /></g>`; })}
    <ellipse cx="711" cy="696" rx="76" ry="15" fill="#1f6a44" />${times(26, i => `<path d="M${638 + i * 5.8} ${694 + 8 * Math.sin(i)} l-4 -12 l9 9Z" fill="${i % 2 ? '#2f8a58' : '#17503a'}" />`)}${times(7, i => `<circle cx="${650 + i * 20}" cy="${698 + (i % 2) * 5}" r="5" fill="${i % 2 ? '#ffd34d' : '#e0202a'}" />`)}
  </g>`;
}

// Lebkuchenhaus auf der Fensterbank
function lebkuchenSpot() {
  return spot('lebkuchen', 'gift', [822, 588, 132, 118], `
    <path d="M838 702 V648 H938 V702Z" fill="url(#d24ginger)" stroke="#5a2e0c" stroke-width="2" /><rect x="866" y="660" width="44" height="42" fill="#3a1c08" />${giftBox(888, 684, '#2f6fb8', '#ffd34d', 0.74)}
    <path d="M826 652 L888 594 L950 652Z" fill="url(#d24ginger)" stroke="#5a2e0c" stroke-width="2" /><path d="M824 654 L888 592 L952 654" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" />${times(6, i => `<circle cx="${846 + i * 17}" cy="${i === 2 || i === 3 ? 622 : i === 0 || i === 5 ? 642 : 634}" r="5" fill="${BULBS[i % 5]}" />`)}
    <rect x="844" y="662" width="16" height="16" fill="#ffe07a" stroke="#fff" stroke-width="3" /><rect x="916" y="662" width="16" height="16" fill="#ffe07a" stroke="#fff" stroke-width="3" />
    <g class="mover d24-m-door"><path d="M866 702 V676 Q 888 646 910 676 V702Z" fill="#a8622a" stroke="#fff" stroke-width="3" /><circle cx="902" cy="686" r="3" fill="#e0202a" /></g>
    <path d="M908 692 l16 -3 l3 11 l-17 3Z" fill="#2f6fb8" />${glitter(934, 686, 0.8, 0.8)}`);
}

// Weihnachtsmann macht vor der großen Fahrt ein Nickerchen (Ablenkung)
function santaSpot() {
  return spot('santa', 'decoy', [1330, 470, 236, 330], `
    <ellipse cx="1452" cy="806" rx="126" ry="14" fill="#000" opacity=".3" />
    <path d="M1344 790 V600 q -4 -118 108 -118 q 112 0 108 118 V790Z" fill="url(#d24velvet)" stroke="#0e2a1c" stroke-width="4" />${times(9, i => `<circle cx="${1384 + (i % 3) * 68}" cy="${530 + Math.floor(i / 3) * 44}" r="4" fill="#ffd87a" />`)}
    <g class="d24-snore"><path d="M1382 752 q -14 -130 70 -136 q 84 6 70 136Z" fill="url(#d24red)" /><path d="M1444 640 h16 v112 h-16Z" fill="#fff" /><rect x="1380" y="706" width="144" height="16" fill="#1a1210" /><rect x="1438" y="700" width="28" height="28" rx="4" fill="none" stroke="#ffd34d" stroke-width="6" />
      <circle cx="1452" cy="586" r="34" fill="#f2c9a0" /><path d="M1416 584 q -10 86 36 92 q 46 -6 36 -92 q -36 30 -72 0Z" fill="#fff" /><path d="M1434 602 q 18 -12 36 0 q -18 12 -36 0Z" fill="#fff" stroke="#dde3ee" /><circle cx="1452" cy="594" r="7" fill="#e88a78" /><path d="M1433 582 q 6 5 12 0 M1459 582 q 6 5 12 0" stroke="#222" stroke-width="2.6" fill="none" /><path d="M1430 572 q 8 -6 15 0 M1459 572 q 8 -6 15 0" stroke="#fff" stroke-width="5" />
      <path d="M1416 566 Q 1430 508 1486 520 Q 1524 530 1520 566 Q 1500 548 1486 564Z" fill="url(#d24red)" /><rect x="1412" y="558" width="80" height="15" rx="7" fill="#fff" /><circle cx="1520" cy="570" r="11" fill="#fff" /></g>
    <path d="M1332 690 q 0 -30 28 -30 q 26 0 26 30 V794 h-54Z M1572 690 q 0 -30 -28 -30 q -26 0 -26 30 V794 h54Z" fill="url(#d24velvet)" stroke="#0e2a1c" stroke-width="4" />
    <path d="M1400 752 h46 v34 h-46Z M1460 752 h46 v34 h-46Z" fill="#a81c30" /><path d="M1390 780 h58 v24 h-66 q -2 -20 8 -24Z M1458 780 h58 q 10 4 8 24 h-66Z" fill="#1a1210" />
    <g class="d22-zzz" font-family="Georgia, serif" font-style="italic" font-weight="bold" fill="#fff"><text x="1500" y="516" font-size="26">z</text><text x="1524" y="496" font-size="34">Z</text></g>`);
}

// Geschenkesack
function sackSpot() {
  return `
  <ellipse cx="1268" cy="838" rx="92" ry="12" fill="#000" opacity=".3" />
  ${spot('sack', 'gift', [1186, 664, 164, 172], `${parcel(1218, 690, 40, 40, '#2f6fb8', '#fff')}${parcel(1282, 694, 38, 36, '#e0a100', '#c8102e')}${giftBox(1268, 704, '#7b2d8b', '#ffd34d', 1)}
    <g class="mover d24-m-squash"><path d="M1212 716 q 56 20 112 0 q 44 56 24 108 q -80 24 -160 0 q -20 -52 24 -108Z" fill="#a83a2a" stroke="#5a160c" stroke-width="3" /><path d="M1206 720 q 62 22 124 0 l-6 -16 q -56 18 -112 0Z" fill="#c8543e" stroke="#5a160c" stroke-width="2" /><path d="M1234 750 q -12 36 -6 74 M1304 750 q 12 36 6 74" stroke="#5a160c" stroke-width="3" fill="none" opacity=".6" /><path d="M1268 752 l9 18 l20 3 l-15 14 l4 20 l-18 -10 l-18 10 l4 -20 l-15 -14 l20 -3Z" fill="#ffd34d" /></g>
    <path d="M1256 712 q -18 -14 -20 2 q 6 10 20 -2 q -10 14 -2 22 q 8 -10 2 -22Z" fill="#c060d8" />${glitter(1334, 706, 0.3, 0.9)}`)}`;
}

// Truhe vor dem Kamin
function truheSpot() {
  return `
  <ellipse cx="180" cy="842" rx="130" ry="13" fill="#000" opacity=".3" />
  ${spot('truhe', 'gift', [68, 690, 224, 150], `<rect x="76" y="752" width="208" height="86" rx="5" fill="#8a5630" stroke="#3a1e0c" stroke-width="4" /><path d="M76 776 h208" stroke="#3a1e0c" stroke-width="3" />${giftBox(180, 748, '#c8102e', '#fff', 1)}
    <path d="M110 752 v86 M250 752 v86" stroke="url(#d24gold)" stroke-width="14" /><path d="M110 752 v86 M250 752 v86" stroke="#c8963a" stroke-width="12" />
    <g class="mover d24-m-lid"><path d="M72 756 V730 q 0 -34 34 -34 H254 q 34 0 34 34 V756Z" fill="#a06a3c" stroke="#3a1e0c" stroke-width="4" /><path d="M110 698 v58 M250 698 v58" stroke="#c8963a" stroke-width="12" /><text x="180" y="736" font-family="Georgia, serif" font-size="21" font-weight="bold" fill="#ffe9a8" text-anchor="middle">24</text></g>
    <rect x="166" y="748" width="28" height="30" rx="4" fill="#dba63c" stroke="#6a4410" stroke-width="2" /><circle cx="180" cy="760" r="4" fill="#3a1e0c" /><path d="M178 762 h4 v9 h-4Z" fill="#3a1e0c" />
    <path d="M214 750 q 14 0 12 22 l-15 0 q 2 -14 -6 -22Z" fill="#ff7a8a" />${glitter(272, 714, 0.9, 0.9)}`)}`;
}

// Spielzeugtrommel unter dem Baum
function trommelSpot() {
  return `
  ${parcel(1000, 776, 62, 50, '#2f6fb8', '#fff')}${parcel(958, 800, 46, 36, '#e0a100', '#c8102e')}
  ${spot('trommel', 'gift', [1074, 734, 108, 100], `<ellipse cx="1128" cy="830" rx="56" ry="8" fill="#000" opacity=".3" /><path d="M1082 764 v54 q 46 22 92 0 v-54Z" fill="#c8102e" stroke="#5a0a18" stroke-width="3" /><path d="M1084 768 l18 56 l18 -50 l16 52 l18 -54 l18 46" stroke="#ffd34d" stroke-width="4" fill="none" /><ellipse cx="1128" cy="764" rx="46" ry="13" fill="#3a0a12" />${giftBox(1128, 762, '#17788a', '#fff', 0.85)}
    <g class="mover d24-m-up"><ellipse cx="1128" cy="764" rx="48" ry="14" fill="#fff8e6" stroke="#dba63c" stroke-width="5" /><path d="M1100 758 L1150 736 M1156 758 L1108 736" stroke="#8a5630" stroke-width="5" stroke-linecap="round" /><circle cx="1150" cy="736" r="6" fill="#c8102e" /><circle cx="1108" cy="736" r="6" fill="#c8102e" /></g>
    <path d="M1166 772 l16 4 l-4 13 l-14 -4Z" fill="#17788a" stroke="#fff" />${glitter(1178, 752, 0.5, 0.8)}`)}`;
}

// Milch und Kekse für den Weihnachtsmann (Ablenkung)
function kekseSpot() {
  return spot('kekse', 'decoy', [320, 712, 96, 124], `<ellipse cx="368" cy="832" rx="44" ry="7" fill="#000" opacity=".3" /><path d="M340 772 l-10 58 M396 772 l10 58 M368 776 v54" stroke="#5a3218" stroke-width="8" stroke-linecap="round" /><ellipse cx="368" cy="770" rx="46" ry="11" fill="#8a5630" stroke="#3a1e0c" stroke-width="3" /><ellipse cx="354" cy="766" rx="25" ry="6" fill="#fff" /><circle cx="346" cy="760" r="8" fill="#c8843e" /><circle cx="360" cy="761" r="8" fill="#b8742e" /><circle cx="344" cy="758" r="1.6" fill="#3a1c08" /><circle cx="361" cy="759" r="1.6" fill="#3a1c08" /><path d="M362 752 a8 8 0 0 1 -8 6 l3 -8Z" fill="#c8843e" /><path d="M384 734 h22 l-3 32 h-16Z" fill="#fff" stroke="#c8d0e0" stroke-width="2" /><path d="M384 734 h22 l-1 8 h-20Z" fill="#dfeaf6" />`);
}

function buildSvg() {
  seed = 2424;
  return `
<svg class="scene-svg d24-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Heiligabend in der großen Wichtelstube am Polarkreis">
  ${defs()}
  ${hall()}
  ${windowScene()}
  ${rentierSpot()}
  <g transform="translate(-334 -304)">${lebkuchenSpot()}</g>
  ${banner()}
  ${fireplace()}
  ${strumpfSpot()}
  ${bildSpot()}
  ${tafelSpot()}
  <g class="d24-baum">${tree(1120, 790, 600, 130)}</g>
  <g class="d24-strahlen" pointer-events="none"><circle cx="1120" cy="208" r="150" fill="transparent" />${times(12, i => { const a = i * Math.PI / 6; return `<path d="M${f(1120 + 40 * Math.cos(a))} ${f(208 + 40 * Math.sin(a))} L${f(1120 + 140 * Math.cos(a))} ${f(208 + 140 * Math.sin(a))}" stroke="#ffe9a0" stroke-width="6" stroke-linecap="round" />`; })}</g>
  ${kugelSpot()}
  ${table()}
  ${wreath()}
  ${truheSpot()}
  ${kekseSpot()}
  ${santaSpot()}
  ${trommelSpot()}
  ${sackSpot()}
  <g class="d24-konfetti" pointer-events="none">${times(70, i => `<rect class="d21-snow" style="--d:${f(r(0, 9))}s;--t:${f(r(6, 11))}s;--x:${f(r(-80, 80))}px" x="${f(r(0, 1600))}" y="-20" width="9" height="14" rx="2" fill="${BULBS[i % 5]}" />`)}</g>
  <rect width="1600" height="900" fill="url(#d24vignette)" pointer-events="none" />
</svg>`;
}

// Der Adventskranz ist reine Freude: vier Kerzen anzünden, dann strahlt der Baum und draußen gibt es ein Feuerwerk.
function mount(box, { toast }) {
  const svg = box.querySelector('.scene-svg');
  let lit = 0;
  svg.querySelector('.d24-kranz').addEventListener('click', () => {
    if (lit >= 4) return toast('Alle vier Kerzen brennen. Frohe Weihnachten! 🎄');
    svg.querySelector(`.d24-licht[data-nr="${lit}"]`).classList.add('an');
    lit++;
    if (lit < 4) return toast(['', 'Advent, Advent, ein Lichtlein brennt … 🕯️', 'Erst eins, dann zwei … 🕯️🕯️', 'Dann drei … gleich ist es so weit! 🕯️🕯️🕯️'][lit]);
    svg.classList.add('glanz');
    toast('Dann vier – dann steht das Christkind vor der Tür! ✨🎆 Frohe Weihnachten, ihr Wichtel!');
  });
}

export const DAY24 = {
  day: 24,
  title: 'Heiligabend in der großen Wichtelstube',
  intro: 'Angekommen! Nach 23 Stationen sitzen alle sechs Wichtel endlich zusammen an einer Tafel, oben am Polarkreis in ' +
    'Rovaniemi. Der Kamin knistert, das Polarlicht tanzt vor dem Fenster, und der Weihnachtsmann macht noch schnell ein ' +
    'Nickerchen vor der großen Fahrt. Zündet am Adventskranz die vier Kerzen an und schaut, was dann passiert. Und natürlich ' +
    'sind auch heute sechs Geschenke und der allerletzte geheime Brief versteckt. Frohe Weihnachten!',
  buildSvg,
  mount,
  spots: [
    { id: 'strumpf', kind: 'gift', giftId: 'stadtkaffee' },
    { id: 'kugel', kind: 'gift', giftId: 'kurbelspieluhr' },
    { id: 'lebkuchen', kind: 'gift', giftId: 'mangochili' },
    { id: 'truhe', kind: 'gift', giftId: 'kaesereifer' },
    { id: 'trommel', kind: 'gift', giftId: 'tischkicker' },
    { id: 'sack', kind: 'gift', giftId: 'fichtenbad' },
    { id: 'bild', kind: 'message' },
    { id: 'santa', kind: 'decoy', text: 'Der Weihnachtsmann schnarcht: „Nur noch fünf Minuten … chrrr … oder fünf Kekse …“ Psst, er hat heute Nacht noch viel vor! 🎅💤' },
    { id: 'rentier', kind: 'decoy', text: 'Das Rentier klopft mit dem Geweih ans Fenster: „Der Schlitten läuft schon warm! Weckt mal jemand den Chef?“ 🦌🛷' },
    { id: 'tafel', kind: 'decoy', text: '24 Stationen: von der Werkstatt über Island, Irland und Prag bis hierher. Was für eine Reise! Und ihr wart überall dabei. 🗺️❤️' },
    { id: 'kekse', kind: 'decoy', text: 'Milch und Kekse für den Weihnachtsmann. Einer ist schon angebissen. Alle sechs Wichtel schauen unschuldig zur Decke. 🍪🥛' },
  ],
};
