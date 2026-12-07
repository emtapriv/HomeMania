// Illustrierte Winterkarte: Allgäu, Bodensee, Ostschweiz.
// Die Stationen (Türchen) stehen in js/config.js → STATIONS.

import { STATIONS, GAME } from './config.js';

// Projektion lon/lat → SVG-Koordinaten (viewBox 1600 × 900)
const LON0 = 8.8, LAT0 = 48.02, KY = 1076, KX = 1076 * Math.cos((47.6 * Math.PI) / 180);
export const P = (lon, lat) => [Math.round((lon - LON0) * KX), Math.round((LAT0 - lat) * KY)];
const path = pts => pts.map(([lon, lat], i) => (i ? 'L' : 'M') + P(lon, lat).join(' ')).join(' ');
const smooth = pts => {
  const p = pts.map(([lon, lat]) => P(lon, lat));
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2;
    d += ` Q${p[i][0]} ${p[i][1]} ${mx} ${my}`;
  }
  const l = p[p.length - 1];
  return d + ` L${l[0]} ${l[1]}`;
};

let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const LAKE = [
  [9.03, 47.81], [9.1, 47.79], [9.16, 47.77], [9.22, 47.73], [9.28, 47.7], [9.36, 47.67], [9.48, 47.65], [9.55, 47.6],
  [9.62, 47.57], [9.68, 47.55], [9.73, 47.52], [9.7, 47.49], [9.65, 47.48], [9.58, 47.48], [9.5, 47.5], [9.43, 47.52],
  [9.37, 47.56], [9.31, 47.59], [9.24, 47.62], [9.18, 47.65], [9.2, 47.69], [9.13, 47.73], [9.07, 47.76],
];
const UNTERSEE = [
  [9.17, 47.665], [9.1, 47.67], [9.02, 47.69], [8.95, 47.73], [8.9, 47.74], [8.88, 47.71], [8.95, 47.68], [9.02, 47.66], [9.1, 47.655],
];
const TOWNS = [
  ['Konstanz', 9.175, 47.66], ['Friedrichshafen', 9.48, 47.655], ['Lindau', 9.684, 47.546], ['Bregenz', 9.75, 47.503],
  ['Kempten', 10.315, 47.726], ['Füssen', 10.7, 47.57], ['Ravensburg', 9.61, 47.78], ['Überlingen', 9.16, 47.77],
  ['Memmingen', 10.18, 47.985], ['Appenzell', 9.41, 47.33], ['Dornbirn', 9.74, 47.41],
];

function mountains() {
  seed = 11;
  let s = '';
  // Alpenkette: von West nach Ost, nach Süden dichter
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 26; i++) {
      const x = 380 + i * 50 + rnd() * 30 + row * 20;
      if (x > 1620) continue;
      const southStart = x < 640 ? 730 : x < 900 ? 640 : 590;
      const y = southStart + row * 70 + rnd() * 30;
      if (y > 930) continue;
      const h = 60 + rnd() * 70 + row * 12, w = h * (0.8 + rnd() * 0.4);
      s += `<path d="M${x - w / 2} ${y} L${x} ${y - h} L${x + w / 2} ${y}Z" fill="${row % 2 ? '#8fa3bf' : '#9db1cb'}" />
            <path d="M${x} ${y - h} L${x - w * 0.18} ${y - h * 0.62} L${x - w * 0.05} ${y - h * 0.7} L${x + w * 0.06} ${y - h * 0.58} L${x + w * 0.2} ${y - h * 0.6}Z" fill="#fff" />
            <path d="M${x} ${y - h} L${x + w / 2} ${y} L${x + w * 0.15} ${y}Z" fill="#000" opacity=".07" />`;
    }
  }
  return s;
}

function forests() {
  seed = 23;
  let s = '';
  const avoid = Object.values(STATIONS).map(st => P(st.lon, st.lat));
  const lakeBox = ([x, y]) => x > 150 && x < 720 && y > 300 && y < 600 && y > 0.6 * x - 50;
  for (let i = 0; i < 140; i++) {
    const x = rnd() * 1580 + 10, y = rnd() * 560 + 30;
    if (lakeBox([x, y]) || avoid.some(([ax, ay]) => Math.hypot(ax - x, ay - y) < 70)) continue;
    const h = 14 + rnd() * 12;
    s += `<path d="M${x} ${y - h} L${x - h / 2.6} ${y} L${x + h / 2.6} ${y}Z" fill="${rnd() > 0.5 ? '#2f6b4a' : '#3a7d57'}" />
          <path d="M${x} ${y - h} L${x - h / 6} ${y - h / 2} L${x + h / 6} ${y - h / 2}Z" fill="#fff" opacity=".85" />`;
  }
  return s;
}

function snowflakes() {
  seed = 5;
  let s = '';
  for (let i = 0; i < 40; i++) {
    s += `<circle class="mapsnow" style="--d:${(rnd() * 10).toFixed(1)}s;--t:${(8 + rnd() * 8).toFixed(1)}s" cx="${rnd() * 1600}" cy="-10" r="${1.5 + rnd() * 2.5}" fill="#fff" />`;
  }
  return s;
}

function houseIcon(x, y) {
  return `<g transform="translate(${x} ${y})" opacity=".85"><rect x="-6" y="-8" width="12" height="9" fill="#a0673a" /><path d="M-8 -8 L0 -15 L8 -8Z" fill="#fff" /></g>`;
}

// ── Fernziele (außerhalb der Region) ──
const REGION = { lonMin: 8.8, lonMax: 11.05, latMin: 47.15, latMax: 48.05 };
export const isFar = st => st.lon < REGION.lonMin || st.lon > REGION.lonMax || st.lat < REGION.latMin || st.lat > REGION.latMax;
const HOME = [9.6, 47.6];

// Punkt am Kartenrand in Richtung des Fernziels (für das Flugzeug-Symbol)
function edgePoint(st) {
  const [cx, cy] = P(...HOME);
  const dxw = (st.lon - HOME[0]) * Math.cos((47.6 * Math.PI) / 180), dyw = -(st.lat - HOME[1]);
  const len = Math.hypot(dxw, dyw) || 1, ux = dxw / len, uy = dyw / len;
  const box = [230, 190, 1420, 760];
  const ts = [];
  if (ux) ts.push(((ux > 0 ? box[2] : box[0]) - cx) / ux);
  if (uy) ts.push(((uy > 0 ? box[3] : box[1]) - cy) / uy);
  const t = Math.min(...ts.filter(v => v > 0));
  return { x: Math.round(cx + ux * t), y: Math.round(cy + uy * t), angle: (Math.atan2(uy, ux) * 180) / Math.PI };
}

// Position eines Häuschens auf der Regionalkarte
function regionXY(st, world) {
  if (isFar(st)) {
    if (world) { const e = edgePoint(st); return [e.x, e.y]; }
    const [x, y] = P(st.lon, st.lat); // ohne Weltkarte: an den Rand klemmen (altes Verhalten)
    return [Math.min(1540, Math.max(60, x)), Math.min(840, Math.max(90, y))];
  }
  return P(st.lon, st.lat).map((v, i) => v + (st.offset?.[i] || 0));
}

function jumpMarker(st, state) {
  const e = edgePoint(st);
  const cls = ['pin', 'jump', state.open ? 'open' : 'locked', state.today ? 'today' : '', state.riddle ? 'riddle' : ''].join(' ');
  const lx = e.x > 1200 ? -20 : e.x < 400 ? 20 : 0, anchor = e.x > 1200 ? 'end' : e.x < 400 ? 'start' : 'middle';
  return `
  <g class="${cls}" data-act="world" data-day="${st.day}" transform="translate(${e.x} ${e.y})" role="button" aria-label="Abflug zu Türchen ${st.day}: ${st.name}">
    <rect x="${anchor === 'start' ? -50 : anchor === 'end' ? -170 : -110}" y="-50" width="220" height="140" fill="transparent" />
    <circle class="jump-ring" r="44" fill="#2b6cb0" opacity=".18" />
    <circle r="34" fill="#fbf6ec" stroke="#2b6cb0" stroke-width="4" />
    <g transform="rotate(${e.angle})"><path d="M-20 -3 L6 -3 L14 -16 L20 -16 L14 -3 L22 -3 Q 28 0 22 3 L14 3 L20 16 L14 16 L6 3 L-20 3 L-26 10 L-30 10 L-26 0 L-30 -10 L-26 -10Z" fill="#2b6cb0" /></g>
    ${state.riddle ? '<g class="pin-riddle"><circle cx="26" cy="-28" r="15" fill="#ffd34d" stroke="#7a1420" stroke-width="3" /><text x="26" y="-22" text-anchor="middle" font-size="16">🕵️</text></g>' : ''}
    ${!state.open ? '<text x="18" y="-26" font-size="18">🔒</text>' : ''}
    <text x="${lx}" y="58" text-anchor="${anchor}" class="pin-label">✈ ${st.name} · ${st.day}</text>
    ${state.info ? `<text x="${lx}" y="78" text-anchor="${anchor}" class="pin-info">${state.info}</text>` : ''}
  </g>`;
}

function pin(st, state, at = null) {
  const [tx, ty] = at || P(st.lon, st.lat);
  const [dx, dy] = at ? [0, 0] : (st.offset || [0, 0]);
  const x = tx + dx, y = ty + dy;
  const leader = dx || dy ? `<line x1="${tx}" y1="${ty}" x2="${x}" y2="${y}" stroke="#7a1420" stroke-width="2.5" stroke-dasharray="4 4" /><circle cx="${tx}" cy="${ty}" r="6" fill="#7a1420" stroke="#fff" stroke-width="2" />` : '';
  const cls = ['pin', state.open ? 'open' : 'locked', state.today ? 'today' : '', state.done ? 'done' : '', state.riddle ? 'riddle' : ''].join(' ');
  const color = state.open ? '#c8102e' : '#6b7a90';
  return `${leader}
  <g class="${cls}" data-act="door" data-day="${st.day}" transform="translate(${x} ${y})" role="button" aria-label="Türchen ${st.day}: ${st.name}">
    <ellipse cx="0" cy="4" rx="34" ry="9" fill="#000" opacity=".18" />
    <g class="pin-body">
      ${state.today ? '<circle class="pin-glow" cx="0" cy="-36" r="48" fill="url(#pinGlow)" />' : ''}
      <path d="M-34 -48 L0 -82 L34 -48Z" fill="${state.open ? '#7a1420' : '#4a5568'}" />
      <path d="M-38 -46 L0 -86 L38 -46" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="-28" y="-50" width="56" height="52" rx="4" fill="${state.open ? '#f6ecd5' : '#cfd6e0'}" stroke="#0003" />
      <rect x="-17" y="-40" width="34" height="42" rx="3" fill="${color}" />
      <text x="0" y="-9" text-anchor="middle" class="pin-num">${st.day}</text>
      ${!state.open ? '<text x="20" y="-52" font-size="18">🔒</text>' : ''}
      ${state.done ? '<text x="16" y="-52" font-size="20">⭐</text>' : ''}
      ${state.riddle ? '<g class="pin-riddle"><circle cx="-30" cy="-60" r="17" fill="#ffd34d" stroke="#7a1420" stroke-width="3" /><text x="-30" y="-53" text-anchor="middle" font-size="18">🕵️</text></g>' : ''}
    </g>
    <text x="0" y="30" text-anchor="middle" class="pin-label">${st.name}</text>
    ${state.info ? `<text x="0" y="50" text-anchor="middle" class="pin-info">${state.info}</text>` : ''}
  </g>`;
}

// ── Post-Rentier Gustav (mit Helm) fliegt über die Karte und wirft Pakete ab ──
const GUS_PATH = 'M80 150 C 400 40, 800 220, 1520 110 C 1560 300, 1000 380, 500 330 C 240 310, 40 300, 80 150Z';
const GUS_DUR = 26; // Sekunden pro Runde

function gustav() {
  return `
  <g class="gustav">
    <g class="gus-flip">
      <!-- Fahrtwind -->
      <path class="gus-wind" d="M-96 -14 h-40 M-92 0 h-56 M-98 14 h-36" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" />
      <!-- Schal -->
      <path class="gus-scarf" d="M28 -10 C 0 -14, -30 -6, -60 -16 l 4 10 C -28 2, 0 -4, 26 0Z" fill="#c8102e" />
      <!-- Postsack -->
      <g transform="translate(-30 -26)">
        <path d="M-24 4 C -30 -20, -10 -34, 4 -32 C 20 -30, 26 -14, 20 4Z" fill="#c9a36a" stroke="#8a6a3a" stroke-width="2" />
        <rect x="-10" y="-40" width="18" height="14" rx="2" fill="#ffcc00" stroke="#c9a200" /><path d="M-1 -40 v14" stroke="#c8102e" stroke-width="3" />
        <rect x="6" y="-36" width="14" height="12" rx="2" fill="#2b6cb0" /><path d="M13 -36 v12" stroke="#fff" stroke-width="2" />
        <text x="-2" y="-6" text-anchor="middle" font-size="9" font-weight="900" fill="#6b4a2a" font-family="Nunito, sans-serif">POST</text>
      </g>
      <!-- Beine im Galopp -->
      <g stroke="#6b4423" stroke-width="7" stroke-linecap="round">
        <path class="gus-leg l1" d="M-28 14 l-14 22" /><path class="gus-leg l2" d="M-14 16 l-6 24" />
        <path class="gus-leg l3" d="M18 16 l10 22" /><path class="gus-leg l4" d="M30 12 l18 18" />
      </g>
      <!-- Körper -->
      <ellipse cx="0" cy="0" rx="48" ry="21" fill="#8a5a2b" />
      <ellipse cx="4" cy="8" rx="30" ry="10" fill="#a87442" />
      <path d="M-46 -6 q -14 -10 -8 -22 q 10 10 10 20z" fill="#f4ead4" />
      <!-- Hals & Kopf -->
      <path d="M36 -8 C 46 -22, 52 -30, 58 -36" stroke="#8a5a2b" stroke-width="18" stroke-linecap="round" />
      <ellipse cx="64" cy="-40" rx="18" ry="13" fill="#8a5a2b" />
      <ellipse cx="80" cy="-36" rx="9" ry="7" fill="#a87442" /><circle cx="87" cy="-37" r="4.5" fill="#2a1a10" />
      <circle cx="66" cy="-44" r="3" fill="#111" /><circle cx="67" cy="-45" r="1" fill="#fff" />
      <ellipse cx="52" cy="-42" rx="4" ry="9" fill="#8a5a2b" transform="rotate(-40 52 -42)" />
      <!-- Geweih durch den Helm -->
      <g stroke="#8a5a2b" stroke-width="4.5" stroke-linecap="round" fill="none">
        <path d="M58 -54 C 54 -70, 46 -76, 38 -82 M52 -68 l-12 -2 M56 -64 l2 -14" />
        <path d="M70 -54 C 76 -70, 84 -76, 92 -82 M78 -68 l12 -2 M74 -64 l-2 -14" />
      </g>
      <!-- Helm -->
      <path d="M48 -48 C 48 -66, 80 -66, 80 -48Z" fill="#ffcc00" stroke="#c9a200" stroke-width="2" />
      <rect x="46" y="-50" width="36" height="5" rx="2" fill="#c9a200" />
      <path d="M52 -58 h24" stroke="#c8102e" stroke-width="3" />
      <path d="M50 -46 q 4 10 14 10" stroke="#333" stroke-width="1.5" fill="none" />
      <circle cx="64" cy="-60" r="2.5" fill="#fff" class="twinkle" />
    </g>
    <animateMotion dur="${GUS_DUR}s" repeatCount="indefinite" rotate="0" path="${GUS_PATH}" />
  </g>`;
}

function parcelDrops(stations) {
  // Je Station ein Fallschirm-Paket, ungefähr dann, wenn Gustav vorbeifliegt
  return stations.map((st, i) => {
    const [px, py] = P(st.lon, st.lat).map((v, k) => v + (st.offset?.[k] || 0));
    const delay = ((px - 80) / 1440) * (GUS_DUR * 0.47) + (i % 2) * GUS_DUR * 0.5;
    return `<g transform="translate(${px} ${py - 100})"><g class="gus-drop" style="animation-delay:${delay.toFixed(1)}s">
      <path d="M-16 -18 A 16 13 0 0 1 16 -18Z" fill="#fff" stroke="#c8102e" stroke-width="2" /><path d="M-16 -18 A 16 13 0 0 1 0 -31 A 16 13 0 0 1 0 -18Z" fill="#c8102e" />
      <path d="M-15 -18 L-6 -2 M15 -18 L6 -2 M0 -18 V -2" stroke="#666" stroke-width="1" />
      <rect x="-8" y="-3" width="16" height="13" rx="2" fill="#ffcc00" stroke="#c9a200" /><path d="M0 -3 v13" stroke="#c8102e" stroke-width="2.5" />
    </g></g>`;
  }).join('');
}

export function buildMap({ today, pinState, meGnome, gustav: withGustav = false, still = false, world = false }) {
  const stations = Object.values(STATIONS).sort((a, b) => a.day - b.day);
  const pts = stations.map(s => regionXY(s, world));
  // Route zwischen den Stationen
  let route = '';
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2 + (y1 - y0) * 0.25, cy = (y0 + y1) / 2 - Math.abs(x1 - x0) * 0.2;
    const reached = stations[i].day <= today;
    const flight = world && (isFar(stations[i]) || isFar(stations[i - 1]));
    route += `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" class="route ${flight ? 'flight' : ''} ${reached ? 'reached' : ''}" />`;
  }
  const last = pts[pts.length - 1];
  route += `<path d="M${last[0]} ${last[1]} Q${last[0] - 160} ${last[1] + 40} ${last[0] - 260} ${last[1] + 170}" class="route unknown" />
    <text x="${last[0] - 290}" y="${last[1] + 210}" class="mystery">? ? ?</text>`;

  const current = stations.filter(s => s.day <= today).pop();
  const curPt = current ? regionXY(current, world) : null;

  const [lx, ly] = P(9.4, 47.6);
  return `
<svg class="map-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="landGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7fb" /><stop offset="1" stop-color="#dfe7f1" /></linearGradient>
    <linearGradient id="lakeGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fb3d9" /><stop offset="1" stop-color="#4d88bf" /></linearGradient>
    <radialGradient id="pinGlow"><stop offset="0" stop-color="#ffe27a" stop-opacity=".9" /><stop offset="1" stop-color="#ffe27a" stop-opacity="0" /></radialGradient>
    <pattern id="paper" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#0001" /></pattern>
    <filter id="mapShadow"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".25" /></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#landGrad)" />
  <rect width="1600" height="900" fill="url(#paper)" />
  <!-- Grenzen -->
  <path d="${smooth([[8.8, 47.7], [8.88, 47.69], [8.95, 47.66], [9.1, 47.65], [9.18, 47.655]])}" class="border" />
  <path d="${smooth([[9.65, 47.48], [9.6, 47.4], [9.53, 47.3], [9.5, 47.2], [9.48, 47.15]])}" class="border" />
  <path d="${smooth([[9.73, 47.53], [9.85, 47.54], [10.0, 47.49], [10.15, 47.38], [10.3, 47.45], [10.45, 47.55], [10.7, 47.55], [10.85, 47.48], [11.05, 47.45]])}" class="border" />
  <text x="${P(10.0, 47.95)[0]}" y="${P(10.0, 47.95)[1]}" class="country">DEUTSCHLAND</text>
  <text x="${P(8.95, 47.42)[0]}" y="${P(8.95, 47.42)[1]}" class="country">SCHWEIZ</text>
  <text x="${P(10.2, 47.3)[0]}" y="${P(10.2, 47.3)[1]}" class="country">ÖSTERREICH</text>
  <!-- Flüsse -->
  <path d="${smooth([[9.5, 47.17], [9.52, 47.3], [9.6, 47.4], [9.66, 47.48]])}" class="river" />
  <path d="${smooth([[10.25, 47.4], [10.3, 47.6], [10.315, 47.726], [10.25, 47.88], [10.18, 48.03]])}" class="river" />
  <path d="${smooth([[10.5, 47.58], [10.6, 47.72], [10.636, 47.833], [10.62, 48.03]])}" class="river" />
  <path d="${smooth([[8.8, 47.69], [8.86, 47.7], [8.9, 47.715]])}" class="river" />
  ${forests()}
  ${mountains()}
  <!-- Bodensee -->
  <path d="${path(LAKE)}Z" fill="url(#lakeGrad)" stroke="#3d6f9e" stroke-width="3" />
  <path d="${path(UNTERSEE)}Z" fill="url(#lakeGrad)" stroke="#3d6f9e" stroke-width="3" />
  <path d="${path(LAKE)}Z" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 10" opacity=".6" transform="translate(0 6)" />
  <text x="${lx}" y="${ly}" class="lake-label" transform="rotate(-24 ${lx} ${ly})">Bodensee</text>
  <g transform="translate(${P(9.35, 47.62).join(' ')})"><g class="boat"><path d="M-14 0 L14 0 L9 7 L-9 7Z" fill="#7a4a2a" /><path d="M0 0 L0 -20 L12 -3Z" fill="#fff" /></g></g>
  ${TOWNS.map(([n, lon, lat]) => {
    const [x, y] = P(lon, lat);
    return houseIcon(x, y) + `<text x="${x}" y="${y + 16}" text-anchor="middle" class="town">${n}</text>`;
  }).join('')}
  <!-- Säntis -->
  <text x="${P(9.343, 47.249)[0]}" y="${P(9.343, 47.249)[1] + 18}" text-anchor="middle" class="town peak">▲ Säntis</text>
  ${route}
  ${stations.map(st => world && isFar(st) ? jumpMarker(st, pinState(st.day)) : pin(st, pinState(st.day), world ? null : (isFar(st) ? regionXY(st, false) : null))).join('')}
  ${curPt && meGnome ? `<g transform="translate(${curPt[0] + 42} ${curPt[1] - 70})"><g class="me-marker">${meGnome}</g></g>` : ''}
  <!-- Kartusche -->
  <g transform="translate(1180 760)" filter="url(#mapShadow)">
    <rect x="0" y="0" width="390" height="110" rx="14" fill="#fbf6ec" stroke="#7a1420" stroke-width="4" />
    <rect x="8" y="8" width="374" height="94" rx="10" fill="none" stroke="#e5b33a" stroke-width="2" stroke-dasharray="6 5" />
    <text x="195" y="52" text-anchor="middle" class="cartouche-title">Die Reise der Wichtel</text>
    <text x="195" y="82" text-anchor="middle" class="cartouche-sub">24 Stationen · Advent ${GAME.year}</text>
  </g>
  <!-- Kompass -->
  <g transform="translate(1520 110)" opacity=".8">
    <circle r="44" fill="#fbf6ec" stroke="#7a1420" stroke-width="3" />
    <path d="M0 -38 L8 0 L0 38 L-8 0Z" fill="#7a1420" /><path d="M-38 0 L0 -8 L38 0 L0 8Z" fill="#c7962a" />
    <text y="-48" text-anchor="middle" class="compass">N</text>
  </g>
  ${withGustav ? (still ? `<g transform="translate(260 150)">${gustav().replace(/<animateMotion[^>]*\/>/, '')}</g>` : parcelDrops(stations.filter(s => s.day <= Math.max(today, 1) && !isFar(s))) + gustav()) : ''}
  ${snowflakes()}
</svg>`;
}

export function stationCenter(day, world = false) {
  const st = STATIONS[day];
  return st ? regionXY(st, world) : null;
}

// ───────────── Weltansicht (für Fernziele) – stilisiert und voller Leben ─────────────
const WX = lon => Math.round((lon + 150) * 5), WY = lat => Math.round((80 - lat) * 6.43);
const wsmooth = pts => {
  const p = pts.map(([lon, lat]) => [WX(lon), WY(lat)]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${mid(p[p.length - 1], p[0]).join(' ')}`;
  for (let i = 0; i < p.length; i++) { const m = mid(p[i], p[(i + 1) % p.length]); d += ` Q${p[i][0]} ${p[i][1]} ${m[0]} ${m[1]}`; }
  return d + 'Z';
};
const LAND = {
  northAmerica: [[-168, 66], [-162, 70], [-140, 70], [-125, 70], [-110, 73], [-95, 72], [-82, 73], [-75, 68], [-64, 60], [-55, 52], [-66, 45], [-70, 41], [-76, 35], [-81, 31], [-80, 25], [-82, 27], [-85, 30], [-90, 29], [-97, 26], [-97, 22], [-92, 18.5], [-88, 21], [-87, 16], [-83, 10], [-79, 9], [-77, 8], [-80, 7.5], [-85, 11], [-92, 14.5], [-105, 20], [-110, 24], [-112, 29], [-115, 32], [-117, 33], [-121, 35], [-124, 40], [-124, 47], [-130, 55], [-140, 60], [-150, 61], [-158, 57], [-165, 60]],
  greenland: [[-45, 60], [-40, 65], [-25, 70], [-20, 76], [-30, 83], [-55, 82], [-70, 78], [-60, 75], [-55, 70], [-50, 64]],
  southAmerica: [[-77, 8], [-72, 12], [-62, 11], [-50, 1], [-35, -5], [-39, -15], [-48, -25], [-58, -35], [-65, -42], [-68, -52], [-74, -52], [-73, -40], [-71, -30], [-70, -18], [-76, -13], [-81, -5], [-80, 0], [-78, 5]],
  eurasia: [[-9.5, 43.6], [-9, 37], [-6, 36.4], [-2, 36.7], [3, 42], [7.6, 43.8], [12, 41.9], [15.6, 40], [16, 38], [18.5, 40.1], [12.3, 45.4], [19.4, 41.9], [22, 37], [24, 40.5], [26, 40], [27, 37], [36, 36.5], [35, 33], [34, 31.5], [32.5, 30], [35, 28], [39, 22], [43, 13], [45, 13], [52, 16], [57, 19], [59, 22.5], [56, 26], [51, 24], [48, 30], [50, 30], [56, 27], [61, 25], [67, 24.5], [70, 21], [73, 16], [76, 9], [78, 8], [80, 13], [80, 16], [86, 20], [89, 22], [92, 22], [94, 17], [98, 16], [98, 8], [100, 4], [103, 1.5], [104, 1.3], [103, 4], [105, 10], [109, 12], [106, 20], [110, 21], [117, 23], [121, 29], [122, 31], [119, 35], [122, 37], [121, 40], [125, 40], [129, 35], [130, 42.5], [135, 43], [140, 48], [141, 52], [135, 55], [140, 59], [156, 59], [160, 61], [163, 60], [170, 60], [178, 64], [180, 66], [180, 71], [160, 70], [140, 72], [130, 71], [113, 73], [105, 77], [100, 78], [90, 76], [80, 73], [72, 72], [68, 68], [60, 69], [50, 68], [44, 68], [40, 67], [33, 69], [25, 71], [19, 70], [12, 66], [5, 62], [5, 58], [8, 58], [10.5, 59.3], [12.5, 56.5], [14.3, 55.5], [16, 56.2], [18.5, 59.4], [17.5, 62.5], [22.3, 65.8], [21.5, 60.8], [29.8, 60.2], [23.5, 58.3], [21, 55.6], [18, 54.8], [11, 54.2], [10.5, 57.7], [8.6, 55.3], [8.6, 53.6], [4.8, 52.9], [1.6, 50.9], [-1.3, 49.7], [-4.7, 48.4], [-1.2, 46.1], [-1.8, 43.4]],
  africa: [[-17, 21], [-16, 28], [-10, 30], [-9.8, 32.5], [-6, 35.8], [0, 35.8], [10.2, 37.2], [11, 33.6], [15.5, 31.8], [20, 30.5], [25, 31.5], [32, 31.2], [34, 27.5], [37, 22], [39, 15.5], [43, 12], [51, 11.5], [48, 5], [41, -2], [40, -10], [40.5, -15], [35, -24], [32.5, -29], [27, -34], [20, -35], [18, -32], [12, -17], [13, -8], [9, -1], [10, 4], [5, 6], [-3, 5], [-8, 4.5], [-13, 8], [-17, 14]],
  madagascar: [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  britain: [[-5.7, 50], [1.4, 51.2], [1.7, 52.7], [-1.6, 55.6], [-2, 57.6], [-5, 58.6], [-6.2, 56.5], [-3, 54.9], [-4.6, 53.3], [-5.2, 51.7]],
  ireland: [[-6, 52.2], [-6.1, 54], [-7.5, 55.3], [-10, 54.2], [-10.3, 52]],
  iceland: [[-22, 63.9], [-24.2, 65.5], [-22.5, 66.4], [-16, 66.5], [-13.5, 65.2], [-14.5, 64.3], [-18.5, 63.4]],
  australia: [[114, -22], [122, -18], [130, -12], [137, -12], [141, -11], [145, -15], [150, -23], [153, -28], [150, -37], [141, -38], [135, -34], [129, -32], [115, -34]],
  newZealand: [[172, -34], [178, -38], [174, -41.5], [167, -46], [171, -44]],
  japan: [[130, 31], [135, 34], [140, 36], [141, 41], [142, 45], [140, 43], [137, 37], [131, 34]],
  sumatra: [[95, 5], [106, -6], [104, -5], [95, 3]],
  borneo: [[109, 1], [117, 7], [119, 1], [116, -4], [110, -3]],
  newGuinea: [[131, -1], [141, -2.5], [150, -10], [141, -9], [135, -4]],
  sriLanka: [[80, 9.8], [81.8, 7.5], [80.5, 6]],
};

export const WORLD_HOME = [WX(HOME[0]), WY(HOME[1])];

// ── Weltszenen: Wichtel-Figur mit Körper und Armen ──
// x, y = Fußpunkt; s = Höhe in Pixeln; o: { hat, coat, wave, beard, extra }
function figure(x, y, s, o = {}) {
  const hat = o.hat || '#c8102e', coat = o.coat || '#2b6cb0', skin = '#f2c9a0', k = s / 48;
  const arm = (side, wave) => `<g class="${wave ? 'f-wave' : ''}${side < 0 ? ' f-left' : ''}"><path d="M${6 * side} -17 L${15 * side} ${wave ? -27 : -8}" stroke="${coat}" stroke-width="4.5" stroke-linecap="round" /><circle cx="${15 * side}" cy="${wave ? -28 : -7}" r="2.6" fill="${skin}" /></g>`;
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <ellipse cx="0" cy="1" rx="11" ry="2.5" fill="#000" opacity=".18" />
    <ellipse cx="-4" cy="-1" rx="4" ry="2.2" fill="#3a2a1a" /><ellipse cx="4" cy="-1" rx="4" ry="2.2" fill="#3a2a1a" />
    ${arm(-1, o.wave === 'left')}
    <path d="M-9 -2 Q -11 -15 -6 -19 L6 -19 Q 11 -15 9 -2Z" fill="${coat}" />
    <path d="M-9 -2 Q -11 -15 -6 -19 L-2 -19 Q -6 -12 -5 -2Z" fill="#fff" opacity=".18" />
    <rect x="-9.5" y="-8" width="19" height="3.2" rx="1" fill="#3a2a1a" /><rect x="-2" y="-8.4" width="4" height="4" rx="1" fill="#e5b33a" />
    ${arm(1, o.wave === 'right' || o.wave === true)}
    <path d="M-7.5 -21 Q 0 -4 7.5 -21Z" fill="${o.beard || '#f4efe6'}" />
    <circle cx="0" cy="-23.5" r="6.2" fill="${skin}" />
    <ellipse cx="-3.6" cy="-22" rx="1.8" ry="1.1" fill="#f4a4a4" opacity=".8" /><ellipse cx="3.6" cy="-22" rx="1.8" ry="1.1" fill="#f4a4a4" opacity=".8" />
    <ellipse cx="0" cy="-22.6" rx="2.7" ry="2.3" fill="#f2a08a" />
    <circle cx="-2.4" cy="-25.5" r=".9" fill="#222" /><circle cx="2.4" cy="-25.5" r=".9" fill="#222" />
    <path d="M-8.5 -26 Q -7 -42 5 -47 Q 11 -48.5 9 -43 Q 4 -38 8.5 -26Z" fill="${hat}" />
    <path d="M-6 -28 Q -4 -40 3 -44" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" fill="none" />
    <circle cx="9" cy="-45" r="2.8" fill="#fff" />
    <rect x="-9.5" y="-28.5" width="19" height="4" rx="2" fill="#f7f3ea" />
    ${o.extra || ''}
  </g>`;
}

const ship = flag => `
  <path d="M-40 -2 Q -20 6 0 6 Q 22 6 42 -4 L36 12 Q 0 20 -34 12Z" fill="url(#wlWood)" stroke="#3a1f0d" stroke-width="2" />
  <path d="M-34 4 H 34" stroke="#e5b33a" stroke-width="2" /><circle cx="-18" cy="9" r="2" fill="#222" /><circle cx="0" cy="10" r="2" fill="#222" /><circle cx="18" cy="9" r="2" fill="#222" />
  <rect x="-2" y="-62" width="4" height="62" fill="#3a1f0d" />
  <g class="wl-sail"><path d="M2 -58 Q 34 -42 2 -18Z" fill="#f4ead4" stroke="#b79a62" /><path d="M-2 -54 Q -28 -40 -2 -22Z" fill="#efe2c4" stroke="#b79a62" /></g>
  <rect x="2" y="-74" width="22" height="13" fill="#111" /><text x="13" y="-64" text-anchor="middle" font-size="10" fill="#fff">${flag}</text>
  ${figure(-20, -2, 26, { hat: '#111', coat: '#7a1420', wave: 'left' })}
  ${figure(22, -2, 24, { hat: '#c8102e', coat: '#3d5a80', extra: '<rect x="8" y="-28" width="12" height="3" rx="1.5" fill="#c7962a" transform="rotate(-20 8 -28)" />' })}
  <path class="wl-foam" d="M-46 14 q 6 -4 12 0 t 12 0 t 12 0 t 12 0 t 12 0 t 12 0 t 12 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8" />`;

function pirateShip(lon, lat, r, dur, delay = 0, flag = '☠') {
  const x = WX(lon), y = WY(lat);
  const loop = `M${x - r} ${y} a${r} ${r * 0.45} 0 1 0 ${2 * r} 0 a${r} ${r * 0.45} 0 1 0 ${-2 * r} 0`;
  return `<g><g class="wl-bob"><g transform="scale(1.25)">${ship(flag)}</g></g><animateMotion dur="${dur}s" begin="${-delay}s" repeatCount="indefinite" path="${loop}" /></g>`;
}

const cow = (x, y, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="12" rx="18" ry="3" fill="#000" opacity=".15" />
    <path d="M-10 6 v8 M-4 6 v8 M6 6 v8 M12 6 v8" stroke="#6b4423" stroke-width="3" stroke-linecap="round" />
    <ellipse cx="0" cy="0" rx="17" ry="10" fill="#f8f3ea" stroke="#8a6a4a" />
    <ellipse cx="-5" cy="-3" rx="6" ry="4" fill="#6b4423" /><ellipse cx="8" cy="2" rx="4.5" ry="3.5" fill="#6b4423" />
    <path class="wl-tail" d="M-17 -2 q -6 6 -3 12" stroke="#6b4423" stroke-width="2" fill="none" />
    <g class="wl-nod"><ellipse cx="19" cy="-6" rx="7" ry="6" fill="#f8f3ea" stroke="#8a6a4a" /><ellipse cx="23" cy="-3" rx="4" ry="3" fill="#f2b8a0" />
      <path d="M15 -11 q -3 -5 -6 -6 M22 -11 q 3 -5 6 -6" stroke="#d4a017" stroke-width="2.2" fill="none" /><circle cx="18" cy="-8" r="1.2" fill="#222" />
      <path d="M16 0 v4" stroke="#8a6a4a" /><circle cx="16" cy="5" r="2.3" fill="#e5b33a" /></g>
  </g>`;

const big = (x, y, k, content) => `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${content}</g>`;

// Echter chinesischer Drache: Kopf + Körpersegmente folgen derselben Flugbahn
function dragon() {
  const cx = WX(108), cy = WY(36);
  const p = `M${cx - 110} ${cy} C ${cx - 80} ${cy - 70}, ${cx - 20} ${cy - 70}, ${cx} ${cy} S ${cx + 80} ${cy + 70}, ${cx + 110} ${cy} S ${cx + 40} ${cy - 80}, ${cx} ${cy} S ${cx - 140} ${cy + 70}, ${cx - 110} ${cy}`;
  const DUR = 11, BASE = 4, N = 22;
  const segs = Array.from({ length: N }, (_, i) => {
    const r = 11 - i * 0.36, begin = -(BASE - (i + 1) * 0.13);
    return `<g><g>
      <path d="M${-r * 0.4} ${-r} L0 ${-r - 7} L${r * 0.4} ${-r}Z" fill="#e5b33a" />
      <circle r="${r}" fill="url(#wlDragon)" />
      <path d="M${-r * 0.7} ${r * 0.3} Q 0 ${r} ${r * 0.7} ${r * 0.3}" fill="#ffd34d" opacity=".85" />
      ${i % 3 === 0 ? `<path d="M${-r * 0.3} ${r * 0.8} l-4 8 M${r * 0.3} ${r * 0.8} l4 8" stroke="#c8102e" stroke-width="2.5" stroke-linecap="round" />` : ''}
    </g><animateMotion dur="${DUR}s" begin="${begin.toFixed(2)}s" repeatCount="indefinite" rotate="auto" path="${p}" /></g>`;
  }).reverse().join('');
  const tail = `<g><g><path d="M0 0 L-16 -10 L-10 0 L-16 10Z" fill="#e5b33a" /><path d="M-6 0 l-10 -14 M-6 0 l-10 14" stroke="#ff7b1c" stroke-width="3" /></g>
    <animateMotion dur="${DUR}s" begin="${(-(BASE - (N + 1) * 0.13)).toFixed(2)}s" repeatCount="indefinite" rotate="auto" path="${p}" /></g>`;
  const head = `<g><g transform="scale(1.15)">
      <path d="M-4 -12 C -12 -26, -22 -28, -30 -32 M-8 -10 C -18 -18, -24 -20, -30 -20" stroke="#e5b33a" stroke-width="3" fill="none" stroke-linecap="round" />
      <path d="M-8 -6 Q -20 -14 -26 -6 Q -20 0 -10 2Z" fill="#ff7b1c" opacity=".9" />
      <path d="M-10 -10 Q 4 -16 18 -8 L26 -6 Q 28 -1 24 2 L14 4 Q 20 6 24 10 L12 10 Q 0 12 -10 8Z" fill="url(#wlDragon)" stroke="#8e0f1f" stroke-width="1.2" />
      <path d="M12 4 L24 4" stroke="#fff" stroke-width="1.5" />
      <circle cx="8" cy="-6" r="3.2" fill="#ffd34d" /><circle cx="9" cy="-6" r="1.4" fill="#111" />
      <g class="wl-whisker"><path d="M22 -4 C 34 -10, 40 -2, 50 -8" stroke="#ffd34d" stroke-width="1.6" fill="none" /><path d="M22 8 C 34 14, 42 6, 52 12" stroke="#ffd34d" stroke-width="1.6" fill="none" /></g>
      <path d="M0 -12 L-2 -18 L4 -13 L6 -19 L10 -12" fill="#ffd34d" />
    </g><animateMotion dur="${DUR}s" begin="-${BASE}s" repeatCount="indefinite" rotate="auto" path="${p}" /></g>`;
  const pearl = `<g><circle r="12" fill="url(#wlPearl)" class="wl-glow" /><circle r="6" fill="#fff8d0" />
    <path class="wl-pearlflame" d="M0 -6 Q 8 -16 2 -24 Q 10 -14 6 -4Z M0 -6 Q -8 -16 -2 -24 Q -10 -14 -6 -4Z" fill="#ff9f1c" opacity=".8" />
    <animateMotion dur="${DUR}s" begin="-${BASE + 0.55}s" repeatCount="indefinite" path="${p}" /></g>`;
  return `<g class="wl-dragon">${tail}${segs}${head}${pearl}</g>`;
}

function worldLife() {
  const L = [];
  const K = 1.6;
  // ── Ozeane ──
  L.push(pirateShip(-38, 28, 60, 26));
  L.push(pirateShip(-135, 8, 70, 32, 12));
  L.push(pirateShip(72, -22, 60, 28, 7));
  // Delfine im Südatlantik
  { const x = WX(-25), y = WY(-18);
    L.push(`<g transform="translate(${x} ${y})">${[0, 1].map(i => `<g class="wl-dolphin" style="animation-delay:${i * 1.1}s"><g transform="translate(${i * 34} ${i * 10})"><path d="M-14 0 Q 0 -14 16 -2 Q 8 0 6 4 Q 2 0 -2 2 Q -8 4 -14 0Z" fill="#5b7fa6" /><path d="M2 -8 l2 -6 l3 6" fill="#5b7fa6" /><path d="M-14 0 l-6 -4 l1 6z" fill="#5b7fa6" /><circle cx="10" cy="-4" r="1" fill="#111" /></g></g>`).join('')}<path class="wl-foam" d="M-20 10 q 10 -6 20 0 t 20 0 t 20 0" stroke="#fff" stroke-width="2" fill="none" /></g>`); }
  // Wal mit Fontäne
  { const x = WX(-120), y = WY(-30);
    L.push(big(x, y, K, `<g class="wl-bob"><path d="M${x - 34} ${y} q 22 -24 58 -6 q 12 -12 20 -2 q -8 4 -10 10 q -34 14 -68 -2z" fill="url(#wlWhale)" /><path d="M${x - 28} ${y + 2} q 30 8 56 -2" stroke="#e8f4ff" stroke-width="3" fill="none" opacity=".6" /><circle cx="${x + 12}" cy="${y - 8}" r="2" fill="#fff" /></g><g class="wl-spout"><path d="M${x - 6} ${y - 16} q -6 -16 0 -26 q 6 10 0 26 M${x - 6} ${y - 42} q -12 -6 -16 4 M${x - 6} ${y - 42} q 12 -6 16 4" stroke="#e8f4ff" stroke-width="3" fill="none" /></g>`)); }
  // Seeungeheuer vor Schottland
  { const x = WX(-15), y = WY(54);
    L.push(big(x, y, 1.3, `<g class="wl-nessie"><path d="M${x - 30} ${y} q 6 -14 12 0 M${x - 10} ${y} q 8 -18 16 0" stroke="#3a7d57" stroke-width="7" fill="none" stroke-linecap="round" /><path d="M${x + 10} ${y} q 4 -28 14 -34 q 8 -4 12 2 q -4 2 -6 6" stroke="#3a7d57" stroke-width="7" fill="none" stroke-linecap="round" /><circle cx="${x + 32}" cy="${y - 34}" r="1.5" fill="#111" />${figure(x + 24, y - 36, 18, { hat: '#2b6cb0', coat: '#c8102e', wave: true })}</g><path class="wl-foam" d="M${x - 36} ${y + 2} q 6 -3 12 0 t 12 0 t 12 0 t 12 0 t 12 0" stroke="#fff" stroke-width="2" fill="none" />`)); }
  // ── Polarregionen ──
  // Polarlichter über Kanada
  L.push(`<g class="wl-aurora"><path d="M${WX(-140)} ${WY(78)} C ${WX(-120)} ${WY(70)}, ${WX(-100)} ${WY(80)}, ${WX(-80)} ${WY(73)} S ${WX(-60)} ${WY(78)}, ${WX(-50)} ${WY(72)}" stroke="url(#wlAurora)" stroke-width="22" fill="none" stroke-linecap="round" opacity=".55" />
    <path d="M${WX(-135)} ${WY(74)} C ${WX(-115)} ${WY(68)}, ${WX(-95)} ${WY(76)}, ${WX(-75)} ${WY(69)}" stroke="url(#wlAurora)" stroke-width="12" fill="none" stroke-linecap="round" opacity=".4" /></g>`);
  // Nordpol-Werkstatt
  { const x = WX(20), y = WY(77);
    L.push(big(x, y, K, `<g transform="translate(${x} ${y})"><rect x="-18" y="-12" width="36" height="22" fill="url(#wlWood)" /><path d="M-22 -12 L0 -30 L22 -12Z" fill="#fff" stroke="#cfdcef" /><rect x="-5" y="-2" width="10" height="12" fill="#ffd34d" class="flicker" /><rect x="8" y="-28" width="6" height="12" fill="#8a3a28" /><circle class="smoke" cx="11" cy="-32" r="5" fill="#cfd8e6" /><rect x="26" y="-30" width="4" height="40" fill="#fff" stroke="#c8102e" stroke-dasharray="4 4" stroke-width="4" /><circle cx="28" cy="-32" r="4" fill="#ffd34d" class="twinkle" /><text x="0" y="24" text-anchor="middle" class="world-tag">Nordpol</text></g>${figure(x - 30, y + 10, 18, { hat: '#1f7a4d', coat: '#c8102e', wave: true })}`)); }
  // Grönland: Iglu und Eisbär
  { const x = WX(-42), y = WY(72);
    L.push(big(x, y, K, `<g transform="translate(${x} ${y})"><path d="M-18 6 A18 18 0 0 1 18 6Z" fill="#fff" stroke="#9bb0c8" /><path d="M-5 6 a5 7 0 0 1 10 0" fill="#7f97b4" /><path d="M-16 0 h32 M-13 -7 h26 M-6 -12 v6 M6 -12 v6" stroke="#cfdcef" /></g><g class="wl-walk"><g transform="translate(${x + 32} ${y + 2})"><ellipse rx="13" ry="8" fill="#fff" stroke="#cfdcef" /><circle cx="12" cy="-4" r="5.5" fill="#fff" stroke="#cfdcef" /><circle cx="15" cy="-5" r="1" fill="#111" /><circle cx="17.5" cy="-3" r="1" fill="#111" /><path d="M-8 6 v5 M-3 6 v5 M4 6 v5 M9 6 v5" stroke="#e8eef6" stroke-width="3.5" stroke-linecap="round" /></g></g>${figure(x - 24, y + 10, 18, { hat: '#c8102e', coat: '#2b6cb0' })}`)); }
  // Pinguine
  { const x = WX(24), y = WY(-55);
    L.push(big(x, y, K, `${[0, 1, 2].map(i => `<g class="wl-waddle" style="animation-delay:${i * 0.3}s"><g transform="translate(${x - 6 + i * 10} ${y})"><ellipse rx="6" ry="9" fill="#111" /><ellipse cx="0" cy="2" rx="4" ry="6" fill="#fff" /><path d="M-2 -6 l4 0 l-2 3z" fill="#e0a100" /><path d="M-4 9 l-2 2 M4 9 l2 2" stroke="#e0a100" stroke-width="2" /></g></g>`).join('')}<g class="wl-slide"><g transform="translate(${x + 30} ${y + 6}) rotate(-80)"><ellipse rx="5" ry="8" fill="#111" /><ellipse cx="0" cy="2" rx="3.5" ry="5" fill="#fff" /></g></g>${figure(x - 20, y + 10, 18, { hat: '#c8102e', coat: '#1f7a4d', wave: true })}`)); }
  // ── Amerika ──
  // New York: Skyline mit blinkenden Fenstern
  { const x = WX(-74), y = WY(41);
    const towers = [[-30, 40], [-18, 58], [-6, 34], [6, 70], [18, 46], [30, 30]];
    L.push(big(x, y, 1.4, `<g transform="translate(${x} ${y})">${towers.map(([dx, h], i) => `<rect x="${dx - 5}" y="${-h}" width="10" height="${h}" fill="${i % 2 ? '#4a5a78' : '#3b4a66'}" />${Array.from({ length: Math.floor(h / 8) }, (_, j) => `<rect class="twinkle" style="--d:${((i * 7 + j * 3) % 10) / 4}s" x="${dx - 3}" y="${-h + 4 + j * 8}" width="2.5" height="3" fill="#ffd34d" /><rect class="twinkle" style="--d:${((i * 5 + j * 7) % 10) / 3}s" x="${dx + 0.5}" y="${-h + 4 + j * 8}" width="2.5" height="3" fill="#ffd34d" />`).join('')}`).join('')}<path d="M6 -70 v-10" stroke="#ccc" stroke-width="1.5" /><circle cx="6" cy="-80" r="1.5" fill="#ff3b3b" class="news-blink" /></g>${figure(x + 6, y - 70, 16, { hat: '#c8102e', coat: '#e0a100', wave: true })}`)); }
  // Kanada: Kanu und Elch
  { const x = WX(-92), y = WY(54);
    L.push(big(x, y, K, `<g class="wl-walk"><g transform="translate(${x} ${y})"><path d="M-22 0 Q0 11 22 0 Z" fill="url(#wlWood)" /><g class="wl-paddle"><path d="M6 -16 l10 20" stroke="#6b4a2a" stroke-width="2.5" /><ellipse cx="17" cy="5" rx="2.5" ry="5" fill="#6b4a2a" transform="rotate(-26 17 5)" /></g>${figure(0, 1, 20, { hat: '#c8102e', coat: '#1f7a4d' })}</g></g><g transform="translate(${x - 48} ${y - 4})"><ellipse rx="13" ry="8" fill="#6b4423" /><path d="M10 -4 l7 -7" stroke="#6b4423" stroke-width="7" /><ellipse cx="20" cy="-12" rx="6" ry="4.5" fill="#6b4423" /><path d="M17 -15 l-7 -9 m3 4 l-7 -2 M22 -15 l7 -9 m-3 4 l7 -2" stroke="#c9a36a" stroke-width="2.4" /><path d="M-8 6 v10 M-3 6 v10 M4 6 v10 M9 6 v10" stroke="#4a2e1a" stroke-width="2.8" /></g>`)); }
  // Cowboy mit Lasso
  { const x = WX(-106), y = WY(38);
    L.push(big(x, y, K, `${figure(x, y + 10, 28, { hat: '#8b4513', coat: '#3d5a80', wave: true, extra: '<path d="M-14 -27 h28 M-8 -27 q8 -10 16 0" stroke="#6b4423" stroke-width="4" fill="#8a5a2b" />' })}<g class="wl-lasso"><ellipse cx="${x + 12}" cy="${y - 24}" rx="16" ry="5" stroke="#c9a36a" stroke-width="2" fill="none" /></g>`)); }
  // Florida: Raketenstart
  { const x = WX(-80.6), y = WY(28.5);
    L.push(big(x, y, 1.4, `<path d="M${x - 10} ${y} h20 l-4 -8 h-12z" fill="#8793a5" /><g class="wl-rocket"><g transform="translate(${x} ${y - 8})"><path d="M0 -34 Q 7 -26 7 -12 L7 0 L-7 0 L-7 -12 Q -7 -26 0 -34Z" fill="#f4f7fb" stroke="#8793a5" /><circle cx="0" cy="-18" r="3" fill="#7fd1ff" stroke="#3d5a80" /><path d="M-7 -6 l-6 8 h6z M7 -6 l6 8 h-6z" fill="#c8102e" /><path class="flame" d="M-5 0 Q 0 18 5 0Z" fill="#ff9f1c" /></g></g><g class="wl-smoke"><circle cx="${x - 8}" cy="${y - 4}" r="6" fill="#e8eef6" /><circle cx="${x + 8}" cy="${y - 2}" r="7" fill="#e8eef6" /></g>${figure(x - 24, y + 2, 16, { hat: '#e0a100', coat: '#fff', wave: true })}`)); }
  // Mexiko: Mariachi
  { const x = WX(-102), y = WY(21);
    L.push(big(x, y, K, `<g transform="translate(${x + 22} ${y + 6})"><rect x="-3.5" y="-26" width="7" height="28" rx="3.5" fill="#3a7d57" /><path d="M-3 -13 h-7 v-9 M3 -17 h7 v-9" stroke="#3a7d57" stroke-width="6" stroke-linecap="round" fill="none" /><circle cx="0" cy="-27" r="3" fill="#e53965" /></g>${figure(x - 6, y + 8, 26, { hat: '#e0a100', coat: '#7a1420', extra: '<ellipse class="wl-hat" cx="0" cy="-30" rx="17" ry="4.5" fill="#c8102e" /><path d="M10 -14 q 8 -2 10 6" stroke="#8a5a2b" stroke-width="5" fill="none" />' })}<text class="wl-note" x="${x - 34}" y="${y - 22}" font-size="13" fill="#fff">♪</text><text class="wl-note n2" x="${x + 6}" y="${y - 34}" font-size="11" fill="#fff">♫</text>`)); }
  // Hawaii: Surfer
  { const x = Math.max(WX(-157), 44), y = WY(21);
    L.push(big(x, y, K, `<g class="wl-surf"><g transform="translate(${x} ${y})"><path d="M-34 10 q 10 -22 30 -10 q -10 -2 -14 10z" fill="#7fb0d8" /><path d="M-30 10 q 15 -14 30 0 t 30 0" stroke="#fff" stroke-width="4" fill="none" /><ellipse cx="0" cy="3" rx="20" ry="4" fill="#e0a100" stroke="#c8102e" />${figure(0, 2, 20, { hat: '#3a7d57', coat: '#e53965', wave: true })}</g></g>`)); }
  // Karibik: Schatzinsel
  { const x = WX(-75), y = WY(17);
    L.push(big(x, y, K, `<ellipse cx="${x}" cy="${y + 6}" rx="30" ry="8" fill="#f0d79a" /><g class="wl-palm"><path d="M${x - 8} ${y + 4} q 2 -20 -4 -32" stroke="#8a5a2b" stroke-width="4" fill="none" /><g transform="translate(${x - 12} ${y - 28})">${[-60, -20, 20, 60, 100].map(a => `<path d="M0 0 q ${Math.cos((a * Math.PI) / 180) * 14} ${-8 + Math.sin((a * Math.PI) / 180) * 6} ${Math.cos((a * Math.PI) / 180) * 22} ${Math.sin((a * Math.PI) / 180) * 12}" stroke="#2f7a3e" stroke-width="4" fill="none" stroke-linecap="round" />`).join('')}</g></g><g transform="translate(${x + 12} ${y + 2})"><rect x="-8" y="-6" width="16" height="9" rx="2" fill="url(#wlWood)" /><g class="wl-lid"><path d="M-8 -6 q 8 -8 16 0z" fill="#6b3f1d" /></g><circle class="twinkle" cx="0" cy="-8" r="2.5" fill="#ffd34d" /></g><g class="wl-hop"><g transform="translate(${x - 6} ${y - 30})"><ellipse rx="4" ry="6" fill="#e53935" /><path d="M2 -4 l4 1 l-4 2z" fill="#ffd34d" /><path d="M-3 4 l-4 8" stroke="#2b6cb0" stroke-width="3" /></g></g>${figure(x + 28, y + 8, 18, { hat: '#111', coat: '#7a1420' })}`)); }
  // Amazonas: Tukan · Anden: Lama
  { const x = WX(-60), y = WY(-4);
    L.push(big(x, y, K, `<g class="wl-hop slow"><g transform="translate(${x} ${y})"><ellipse rx="7" ry="10" fill="#111" /><ellipse cx="0" cy="-4" rx="5" ry="4" fill="#fff" /><path d="M4 -7 q 14 -2 16 4 q -8 2 -16 0z" fill="#f28c28" /><path d="M4 -7 q 10 -1 14 2" stroke="#c8102e" stroke-width="1.5" fill="none" /><circle cx="2" cy="-7" r="1.4" fill="#2b6cb0" /></g></g>${figure(x - 20, y + 10, 18, { hat: '#1f7a4d', coat: '#e0a100', wave: true })}`)); }
  { const x = WX(-60), y = WY(-20);
    L.push(big(x, y, K, `<g class="wl-hop slow"><g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="14" ry="8" fill="#f4ead4" /><path d="M10 -4 L14 -24" stroke="#f4ead4" stroke-width="7" stroke-linecap="round" /><ellipse cx="17" cy="-25" rx="6" ry="4" fill="#f4ead4" /><path d="M14 -29 l1 -5 M18 -29 l2 -5" stroke="#f4ead4" stroke-width="2" /><path d="M-8 6 v10 M-2 6 v10 M5 6 v10 M10 6 v10" stroke="#e0d2b6" stroke-width="3" /><path d="M-12 -7 h22" stroke="#c8102e" stroke-width="5" /><path d="M-12 -4 h22" stroke="#e0a100" stroke-width="2" /></g></g>${figure(x - 28, y + 16, 24, { hat: '#c8102e', coat: '#7b2d8b', extra: '<path d="M-10 -27 h20" stroke="#e0a100" stroke-width="3" />' })}`)); }
  // ── Europa / Afrika / Asien ──
  // Wikingerschiff vor Norwegen
  { const x = WX(4), y = WY(63.5);
    L.push(`<g class="wl-walk"><g class="wl-bob">${big(x, y, 1.4, `<g transform="translate(${x} ${y})"><path d="M-34 0 Q0 16 34 0 L38 -12 Q32 -2 24 -2 L-24 -2 Q-32 -2 -38 -12Z" fill="url(#wlWood)" stroke="#3a1f0d" /><path d="M-38 -12 q -4 -8 2 -10 M38 -12 q 4 -8 -2 -10" stroke="#3a1f0d" stroke-width="3" fill="none" /><rect x="-1.5" y="-42" width="3" height="40" fill="#3a1f0d" /><g class="wl-sail"><rect x="-18" y="-38" width="36" height="26" fill="#c8102e" /><path d="M-18 -32 h36 M-18 -25 h36 M-18 -18 h36" stroke="#fff" stroke-width="3" /></g>${[-24, -12, 0, 12, 24].map(cx => `<circle cx="${cx}" cy="-2" r="4.5" fill="#e5b33a" stroke="#8a6a3a" />`).join('')}${figure(-16, -2, 20, { hat: '#8793a5', coat: '#1f7a4d', extra: '<path d="M-8 -30 l-4 -8 M8 -30 l4 -8" stroke="#f4ead4" stroke-width="2.5" />' })}${figure(16, -2, 20, { hat: '#8793a5', coat: '#2b6cb0', wave: true })}</g>`)}</g></g>`); }
  // Heißluftballon über dem Atlantik
  { const x = WX(-18), y = WY(42);
    L.push(`<g class="wl-drift"><g transform="translate(${x} ${y}) scale(${K})"><path d="M-17 0 a17 18 0 1 1 34 0 Q 10 16 4 24 h-8 Q -10 16 -17 0Z" fill="url(#wlBalloon)" /><path d="M0 -18 v42 M-10 -14 Q -12 6 -4 24 M10 -14 Q 12 6 4 24" stroke="#fff" stroke-opacity=".5" fill="none" /><path d="M-5 24 L-6 30 M5 24 L6 30" stroke="#6b4a2a" /><rect x="-7" y="30" width="14" height="9" rx="2" fill="url(#wlWood)" />${figure(0, 33, 14, { hat: '#2b6cb0', coat: '#c8102e', wave: true })}</g></g>`); }
  // Marokko: Schlangenbeschwörer
  { const x = WX(-7), y = WY(31);
    L.push(big(x, y, K, `<g transform="translate(${x} ${y})"><path d="M-11 14 Q -12 0 0 0 Q 12 0 11 14Z" fill="#b5532f" /><path d="M-11 5 h22 M-11 10 h22" stroke="#e5b33a" stroke-width="1.6" /><g class="wl-snake"><path d="M0 2 C -9 -8, 9 -15, 0 -23 C -7 -29, 5 -33, 2 -38" stroke="#3a7d57" stroke-width="5.5" fill="none" stroke-linecap="round" /><path d="M0 2 C -9 -8, 9 -15, 0 -23" stroke="#a5d66a" stroke-width="1.5" fill="none" stroke-dasharray="2 3" /><ellipse cx="3" cy="-39" rx="5" ry="3.5" fill="#3a7d57" /><circle cx="5" cy="-40" r="1" fill="#ffd34d" /><path class="wl-tongue" d="M8 -39 l5 0 l2 -2 M13 -39 l2 2" stroke="#c8102e" stroke-width="1.2" fill="none" /></g><text class="wl-note" x="-30" y="-20" font-size="12" fill="#fff">♪</text><text class="wl-note n2" x="-38" y="-30" font-size="10" fill="#fff">♫</text></g>${figure(x - 22, y + 16, 26, { hat: '#7b2d8b', coat: '#e0a100', extra: '<rect x="6" y="-20" width="14" height="3" rx="1.5" fill="#8a5a2b" transform="rotate(-18 6 -20)" /><path d="M-10 -28 q 10 -6 20 0" stroke="#fff" stroke-width="3" fill="none" />' })}`)); }
  // Ägypten: Pyramiden und Karawane
  { const x = WX(31), y = WY(27);
    L.push(big(x, y, K, `<path d="M${x - 32} ${y + 14} l20 -28 l20 28z" fill="url(#wlSand)" /><path d="M${x - 12} ${y - 14} l20 28 h-8z" fill="#b98d3c" opacity=".5" /><path d="M${x - 6} ${y + 14} l15 -21 l15 21z" fill="url(#wlSand)" /><g class="wl-walk slow"><g transform="translate(${x - 56} ${y + 22})"><path d="M-14 0 q 4 -13 11 -7 q 4 -10 11 -2 q 7 -4 9 5 l-2 0 l0 9 m-7 -9 l0 9 m-13 -9 l0 9 m-7 -9 l0 9" stroke="#a0673a" stroke-width="3" fill="#c9965a" />${figure(-2, -8, 18, { hat: '#1f7a4d', coat: '#f4ead4' })}</g></g>`)); }
  // Arabien: fliegender Teppich
  { const x = WX(48), y = WY(24);
    L.push(`<g class="wl-drift fast"><g class="wl-carpet">${big(x, y, K, `<g transform="translate(${x} ${y})"><path d="M-24 0 Q -12 -6 0 0 T 24 0 L 24 7 Q 12 1 0 7 T -24 7Z" fill="#7b2d8b" stroke="#e5b33a" stroke-width="2" /><path d="M-20 3 h40" stroke="#e5b33a" stroke-dasharray="3 3" /><path d="M-26 3 l-5 3 M26 3 l5 3" stroke="#e5b33a" stroke-width="2" />${figure(0, 1, 22, { hat: '#e0a100', coat: '#2b6cb0', wave: true })}</g>`)}</g></g>`); }
  // Kappadokien: Ballonfahrt
  { const x = WX(35), y = WY(39);
    L.push(big(x, y, 1.3, [['#e53935', -16, 0], ['#e0a100', 6, -14], ['#2b6cb0', 20, 4]].map(([c, dx, dy], i) => `<g class="wl-float" style="animation-delay:${i * 0.8}s"><g transform="translate(${x + dx} ${y + dy})"><path d="M-8 0 a8 9 0 1 1 16 0 Q 4 8 2 12 h-4 Q -4 8 -8 0Z" fill="${c}" /><path d="M-2 12 v4 M2 12 v4" stroke="#6b4a2a" /><rect x="-3" y="16" width="6" height="4" fill="#8a5a2b" /></g></g>`).join(''))); }
  // Savanne: Giraffe und Elefant mit Fontäne
  { const x = WX(36), y = WY(-3);
    L.push(big(x, y, K, `<g class="wl-walk slow"><g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="14" ry="8" fill="url(#wlSand)" /><path d="M10 -4 L22 -38" stroke="#e5b33a" stroke-width="7" stroke-linecap="round" /><ellipse cx="25" cy="-40" rx="7" ry="4" fill="#e5b33a" /><path d="M23 -44 v-5 M27 -44 v-5" stroke="#8a5a2b" stroke-width="2" /><path d="M-9 6 v16 M-3 6 v16 M5 6 v16 M10 6 v16" stroke="#c9963a" stroke-width="3" />${[[-6, -2], [4, 1], [14, -18], [18, -28], [0, -4], [-10, 2], [16, -10]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.4" fill="#a0673a" />`).join('')}${figure(20, -42, 16, { hat: '#c8102e', coat: '#1f7a4d', wave: true })}</g></g>`)); }
  { const x = WX(22), y = WY(-20);
    L.push(big(x, y, K, `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="12" rx="22" ry="3" fill="#000" opacity=".15" /><ellipse cx="0" cy="0" rx="18" ry="12" fill="#8793a5" /><path d="M-12 8 v6 M-4 8 v6 M6 8 v6 M13 8 v6" stroke="#6b7a90" stroke-width="5" stroke-linecap="round" /><circle cx="18" cy="-4" r="9" fill="#8793a5" /><ellipse cx="14" cy="-4" rx="5" ry="8" fill="#6b7a90" /><g class="wl-trunk"><path d="M25 -2 q 8 -6 6 -18" stroke="#8793a5" stroke-width="5" fill="none" stroke-linecap="round" /></g><circle cx="20" cy="-7" r="1.2" fill="#111" /><g class="wl-spout"><path d="M31 -22 q -4 -10 2 -16 M31 -22 q 6 -8 12 -6" stroke="#7fd1ff" stroke-width="2.5" fill="none" /></g>${figure(-2, -10, 18, { hat: '#e0a100', coat: '#c8102e', wave: true })}</g>`)); }
  // Madagaskar: Lemur
  { const x = WX(47), y = WY(-19);
    L.push(big(x, y, K, `<g transform="translate(${x} ${y})"><ellipse rx="6" ry="8" fill="#8793a5" /><circle cx="0" cy="-10" r="5" fill="#8793a5" /><ellipse cx="0" cy="-9" rx="3" ry="2.5" fill="#fff" /><circle cx="-2" cy="-11" r="1.4" fill="#ff9f1c" /><circle cx="2" cy="-11" r="1.4" fill="#ff9f1c" /><g class="wl-lemurtail"><path d="M4 6 C 18 6, 20 -10, 12 -22" stroke="#222" stroke-width="5" fill="none" stroke-linecap="round" /><path d="M4 6 C 18 6, 20 -10, 12 -22" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="3 3" stroke-linecap="butt" /></g></g>`)); }
  // Indien: Kühe und Wichtel
  { const x = WX(76), y = WY(18);
    L.push(big(x, y, K, `<g class="wl-walk">${cow(x - 30, y + 4, 0.95)}</g><g class="wl-walk rev">${cow(x + 28, y + 12, 0.85)}</g>${figure(x, y + 14, 28, { hat: '#e0a100', coat: '#e53965', wave: true, extra: '<path d="M-9 -12 q 9 6 18 0" stroke="#ffd34d" stroke-width="3" fill="none" />' })}<g class="wl-walk slow">${cow(x + 4, y + 32, 0.8)}</g>`)); }
  // Himalaya: Gipfelfahne und Yeti
  { const x = WX(88), y = WY(32);
    L.push(big(x, y, 1.5, `<g transform="translate(${x} ${y})"><path d="M-36 14 L-8 -30 L0 -22 L10 -36 L40 14Z" fill="#8793a5" /><path d="M-8 -30 L0 -22 L10 -36 L18 -24 L12 -20 L6 -26 L0 -16 L-6 -22 L-14 -20Z" fill="#fff" /><path d="M-14 -20 L-20 -10 L-14 -12 L-10 -6" fill="#fff" opacity=".7" /><g class="wl-flag"><path d="M10 -36 v-16" stroke="#6b4a2a" stroke-width="1.5" /><path d="M10 -52 h12 l-3 4 l3 4 h-12z" fill="#c8102e" /></g><g class="wl-peek"><g transform="translate(28 8)"><ellipse rx="8" ry="10" fill="#fff" stroke="#cfdcef" /><circle cx="-3" cy="-3" r="1.2" fill="#111" /><circle cx="3" cy="-3" r="1.2" fill="#111" /><path d="M-2 2 q 2 2 4 0" stroke="#111" fill="none" /></g></g></g>${figure(x + 6, y - 34, 14, { hat: '#2b6cb0', coat: '#c8102e', wave: true })}<g class="wl-snowdrift">${[0, 1, 2, 3, 4].map(i => `<circle cx="${x + 10 + i * 8}" cy="${y - 36 + i * 3}" r="1.3" fill="#fff" />`).join('')}</g>`)); }
  // Sibirien: Troika
  { const x = WX(95), y = WY(62);
    L.push(`<g class="wl-walk long"><g transform="translate(${x} ${y}) scale(${K})">${[0, 1, 2].map(i => `<g transform="translate(${32 + i * 13} ${i % 2 ? -5 : 0})"><g class="wl-gallop" style="animation-delay:${i * 0.15}s"><ellipse rx="9" ry="5.5" fill="#6b4423" /><path d="M7 -3 l5 -6" stroke="#6b4423" stroke-width="3.5" /><ellipse cx="13" cy="-10" rx="3.5" ry="2.5" fill="#6b4423" /><path d="M-6 4 l-3 6 M6 4 l3 6" stroke="#4a2e1a" stroke-width="2" /></g></g>`).join('')}<path d="M30 -2 L 12 0" stroke="#c7962a" stroke-width="1" /><path d="M-16 7 h32 q7 0 5 -7" stroke="#c7962a" stroke-width="3" fill="none" /><rect x="-14" y="-7" width="26" height="11" rx="3" fill="#c8102e" /><path d="M-14 -2 h26" stroke="#ffd34d" stroke-width="1.5" />${figure(0, -4, 20, { hat: '#1f7a4d', coat: '#7a1420', extra: '<ellipse cx="-7" cy="-23" rx="2.5" ry="3" fill="#fff" /><ellipse cx="7" cy="-23" rx="2.5" ry="3" fill="#fff" />' })}</g></g>`); }
  // China: echter Drache + staunender Wichtel
  L.push(dragon());
  { const x = WX(116), y = WY(30); L.push(big(x, y, K, figure(x, y, 26, { hat: '#c8102e', coat: '#e0a100', wave: true }))); }
  // Japan: Fuji und Schneeaffen im heißen Bad
  { const x = WX(138.7), y = WY(38);
    L.push(big(x, y, K, `<g transform="translate(${x} ${y})"><path d="M-22 10 L-6 -16 L6 -16 L22 10Z" fill="#8793a5" /><path d="M-6 -16 L6 -16 L10 -7 L4 -10 L0 -6 L-4 -10 L-10 -7Z" fill="#fff" /><ellipse cx="22" cy="14" rx="16" ry="5" fill="#7fd1ff" stroke="#8793a5" /><g class="wl-bob"><circle cx="16" cy="11" r="4" fill="#a0673a" /><circle cx="16" cy="11" r="2.5" fill="#f2b8a0" /></g><g class="wl-steam"><path d="M20 6 q -3 -6 0 -12 q 3 -6 0 -12 M28 6 q -3 -6 0 -12" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7" /></g></g>${figure(x + 30, y + 16, 14, { hat: '#2b6cb0', coat: '#f4ead4' })}`)); }
  // Australien: Känguru-Reiter
  { const x = WX(134), y = WY(-25);
    L.push(`<g class="wl-hop"><g transform="translate(${x} ${y}) scale(${K})"><ellipse cx="0" cy="0" rx="10" ry="16" fill="#c1663a" /><ellipse cx="0" cy="4" rx="6" ry="9" fill="#e0a070" /><ellipse cx="6" cy="-18" rx="6" ry="5" fill="#c1663a" /><path d="M4 -22 l-2 -8 M8 -22 l2 -8" stroke="#c1663a" stroke-width="3" /><circle cx="9" cy="-19" r="1" fill="#111" /><path d="M-6 14 l-12 6 M-8 10 q -14 4 -22 -4" stroke="#c1663a" stroke-width="4" fill="none" />${figure(-2, -6, 18, { hat: '#2b6cb0', coat: '#1f7a4d', wave: true })}</g></g>`); }
  // Weihnachtsschlitten quer über die Welt
  L.push(`<g class="wl-sleigh"><g transform="scale(1.3)">${[0, 1, 2, 3].map(i => `<g transform="translate(${28 + i * 16} ${i % 2 ? -4 : 0})"><g class="wl-gallop" style="animation-delay:${i * 0.12}s"><ellipse rx="7" ry="4" fill="#8a5a2b" /><path d="M5 -2 l4 -5" stroke="#8a5a2b" stroke-width="3" /><path d="M9 -8 l2 -5 m-2 5 l-3 -4" stroke="#c9a36a" stroke-width="1.4" /><path d="M-5 3 l-3 4 M5 3 l3 4" stroke="#6b4423" stroke-width="1.6" /></g></g>`).join('')}<path d="M-18 6 h30 q6 0 4 -6" stroke="#e5b33a" stroke-width="2.5" fill="none" /><path d="M-16 -8 h24 l-4 12 h-16z" fill="#c8102e" /><path d="M-12 -12 h8 v4 h-8z" fill="#2b6cb0" /><path d="M-4 -14 h6 v6 h-6z" fill="#1f7a4d" />${figure(-8, -6, 16, { hat: '#c8102e', coat: '#c8102e', beard: '#fff', wave: true })}</g>
    <animateMotion dur="40s" repeatCount="indefinite" path="M-120 120 C 300 40, 700 160, 1000 60 S 1500 120, 1720 70" /></g>`);
  return `<g class="world-life">${L.join('')}</g>`;
}

const WORLD_DEFS = `
  <radialGradient id="seaGrad" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#9cc6e6" /><stop offset="1" stop-color="#4f84b8" /></radialGradient>
  <linearGradient id="wlLand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" /><stop offset="1" stop-color="#e6edf6" /></linearGradient>
  <linearGradient id="wlWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a0673a" /><stop offset="1" stop-color="#5b3216" /></linearGradient>
  <linearGradient id="wlSand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d48b" /><stop offset="1" stop-color="#c99a45" /></linearGradient>
  <linearGradient id="wlWhale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f6f96" /><stop offset="1" stop-color="#2c4466" /></linearGradient>
  <radialGradient id="wlDragon" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ff6b5a" /><stop offset=".7" stop-color="#d81f2a" /><stop offset="1" stop-color="#8e0f1f" /></radialGradient>
  <radialGradient id="wlPearl"><stop offset="0" stop-color="#fff6c2" /><stop offset=".6" stop-color="#ffd34d" stop-opacity=".7" /><stop offset="1" stop-color="#ffd34d" stop-opacity="0" /></radialGradient>
  <linearGradient id="wlBalloon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c8102e" /><stop offset=".5" stop-color="#ffd34d" /><stop offset="1" stop-color="#c8102e" /></linearGradient>
  <linearGradient id="wlAurora" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3dffb0" /><stop offset=".5" stop-color="#5ad1ff" /><stop offset="1" stop-color="#b26bff" /></linearGradient>
  <filter id="wlShadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#1b3555" flood-opacity=".35" /></filter>`;

export function buildWorld({ today, pinState, gustav: withGustav = false }) {
  const far = Object.values(STATIONS).filter(isFar).sort((a, b) => a.day - b.day);
  const [hx, hy] = WORLD_HOME;
  const routes = far.map(st => {
    const x = WX(st.lon), y = WY(st.lat);
    const cx = (hx + x) / 2, cy = Math.min(hy, y) - 90;
    const d = `M${hx} ${hy} Q${cx} ${cy} ${x} ${y}`;
    return `<path d="${d}" class="world-route ${st.day <= today ? 'reached' : ''}" />
      <g class="world-plane"><path d="M-20 -3 L6 -3 L14 -16 L20 -16 L14 -3 L22 -3 Q 28 0 22 3 L14 3 L20 16 L14 16 L6 3 L-20 3 L-26 10 L-30 10 L-26 0 L-30 -10 L-26 -10Z" fill="#c8102e" />
        <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" path="${d}" /></g>`;
  }).join('');
  return `
<svg class="map-svg world-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
  <defs>${WORLD_DEFS}</defs>
  <rect width="1600" height="900" fill="url(#seaGrad)" />
  ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 140 + 20} ${120 + (i % 3) * 230} q 10 -6 20 0 q 10 6 20 0" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" class="wl-wave" style="animation-delay:${i * 0.4}s" />`).join('')}
  <g filter="url(#wlShadow)">${Object.values(LAND).map(pts => `<path d="${wsmooth(pts)}" class="world-land" />`).join('')}</g>
  <path d="M0 ${WY(-60)} H1600 V900 H0Z" fill="#f4f8fd" /><path d="M0 ${WY(-60)} q 100 -14 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0" fill="#f4f8fd" />
  <text x="${WX(-40)}" y="${WY(12)}" class="world-sea">Atlantik</text>
  <text x="${WX(-125)}" y="${WY(28)}" class="world-sea">Pazifik</text>
  <text x="${WX(78)}" y="${WY(-8)}" class="world-sea">Indischer Ozean</text>
  ${worldLife()}
  <g class="world-home" data-act="region" role="button" aria-label="Zurück zur Bodensee-Region">
    <circle cx="${hx}" cy="${hy}" r="30" fill="#ffd34d" opacity=".4" class="glow-pulse" />
    <rect x="${hx - 12}" y="${hy - 8}" width="24" height="16" rx="3" fill="#c8102e" stroke="#fff" stroke-width="3" />
    <text x="${hx + 34}" y="${hy + 6}" class="pin-label world-home-label">🏠 Wichtel-Heimat</text>
  </g>
  ${routes}
  ${far.map(st => pin(st, pinState(st.day), [WX(st.lon), WY(st.lat)])).join('')}
  ${withGustav ? gustav() : ''}
  <g transform="translate(1180 760)">
    <rect x="0" y="0" width="390" height="110" rx="14" fill="#fbf6ec" stroke="#2b6cb0" stroke-width="4" />
    <text x="195" y="52" text-anchor="middle" class="cartouche-title">Die große Reise</text>
    <text x="195" y="82" text-anchor="middle" class="cartouche-sub">Wichtel in aller Welt</text>
  </g>
</svg>`;
}
