// Illustrierte Winterkarte: Allgäu, Bodensee, Ostschweiz.
// Die Stationen (Türchen) stehen in js/config.js → STATIONS.

import { STATIONS, GAME } from './config.js';
import { gnomeSvg } from './avatar.js';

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

// Ein kleiner Wichtel für die Weltszenen
const mini = (x, y, size, hat, extra = '') =>
  gnomeSvg({ hat, beard: '#f4efe6', extra }, size).replace('<svg ', `<svg x="${x - size / 2}" y="${y - size}" `);

const shipShape = flag => `
  <path d="M-34 0 L34 0 L26 14 L-26 14Z" fill="#6b3f1d" stroke="#3a1f0d" stroke-width="2" />
  <rect x="-2" y="-46" width="4" height="46" fill="#3a1f0d" />
  <path d="M2 -42 Q 26 -30 2 -12Z" fill="#f4ead4" stroke="#b79a62" />
  <path d="M-2 -40 Q -22 -28 -2 -14Z" fill="#f4ead4" stroke="#b79a62" />
  <rect x="2" y="-56" width="18" height="11" fill="#111" />
  <text x="11" y="-47.5" text-anchor="middle" font-size="9" fill="#fff">${flag}</text>
  ${mini(-18, 2, 22, '#111')}
  ${mini(18, 2, 22, '#c8102e')}`;

function pirateShip(lon, lat, r, dur, delay = 0, flag = '☠') {
  const x = WX(lon), y = WY(lat);
  const loop = `M${x - r} ${y} a${r} ${r * 0.45} 0 1 0 ${2 * r} 0 a${r} ${r * 0.45} 0 1 0 ${-2 * r} 0`;
  return `<g class="wl-ship"><g class="wl-bob"><g transform="scale(1.5)">${shipShape(flag)}</g></g><animateMotion dur="${dur}s" begin="${-delay}s" repeatCount="indefinite" path="${loop}" /></g>`;
}

const cow = (x, y, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="16" ry="9" fill="#f4efe6" stroke="#8a6a4a" />
    <ellipse cx="-4" cy="-2" rx="5" ry="3" fill="#6b4423" /><ellipse cx="7" cy="2" rx="4" ry="3" fill="#6b4423" />
    <ellipse cx="17" cy="-5" rx="6" ry="5" fill="#f4efe6" stroke="#8a6a4a" />
    <path d="M14 -10 l-3 -5 M20 -10 l3 -5" stroke="#d4a017" stroke-width="2" />
    <path d="M-10 8 v8 M-4 8 v8 M6 8 v8 M12 8 v8" stroke="#6b4423" stroke-width="2.5" />
    <circle cx="17" cy="2" r="2" fill="#e5b33a" />
  </g>`;

const big = (x, y, k, content) => `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${content}</g>`;

function worldLife() {
  const L = [];
  const K = 1.6; // Szenen größer, damit es auf dem Handy wuselt
  // Piraten auf allen Meeren
  L.push(pirateShip(-38, 28, 60, 26));
  L.push(pirateShip(-135, 8, 70, 32, 4));
  L.push(pirateShip(72, -22, 60, 28, 9));
  // Indien: Wichtel zwischen Kühen
  const [ix, iy] = [WX(78), WY(22)];
  L.push(big(ix, iy, K, `<g class="wl-walk">${cow(ix - 28, iy + 4, 0.9)}</g><g class="wl-walk rev">${cow(ix + 26, iy + 12, 0.8)}</g>${mini(ix, iy + 10, 30, '#e0a100', 'scarf')}<g class="wl-walk slow">${cow(ix + 6, iy + 30, 0.75)}</g>`));
  // Marokko: Schlangenbeschwörer
  const [mx, my] = [WX(-7), WY(31)];
  L.push(big(mx, my, K, `<g transform="translate(${mx} ${my})">
    <path d="M-10 14 Q -10 0 0 0 Q 10 0 10 14Z" fill="#b5532f" /><path d="M-10 4 h20" stroke="#e5b33a" stroke-width="2" />
    <g class="wl-snake"><path d="M0 2 C -8 -8, 8 -14, 0 -22 C -6 -28, 4 -32, 2 -36" stroke="#3a7d57" stroke-width="5" fill="none" stroke-linecap="round" /><circle cx="2" cy="-37" r="4" fill="#3a7d57" /><path d="M5 -37 l4 1" stroke="#c8102e" stroke-width="1.5" /></g>
    <text class="wl-note" x="-26" y="-20" font-size="12" fill="#fff">♪</text><text class="wl-note n2" x="-34" y="-28" font-size="10" fill="#fff">♫</text>
  </g>${mini(mx - 22, my + 16, 30, '#7b2d8b', 'scarf')}<rect x="${mx - 16}" y="${my + 2}" width="12" height="3" rx="1.5" fill="#8a5a2b" transform="rotate(-20 ${mx - 16} ${my + 2})" />`));
  // Ägypten: Pyramiden und Karawane
  const [ex, ey] = [WX(31), WY(27)];
  L.push(big(ex, ey, K, `<path d="M${ex - 30} ${ey + 14} l18 -26 l18 26z M${ex - 4} ${ey + 14} l14 -20 l14 20z" fill="#e5c07a" stroke="#b98d3c" />
    <g class="wl-walk slow"><g transform="translate(${ex - 50} ${ey + 22})"><path d="M-12 0 q4 -12 10 -6 q4 -10 10 -2 q6 -4 8 4 l-2 0 l0 8 m-6 -8 l0 8 m-12 -8 l0 8 m-6 -8 l0 8" stroke="#a0673a" stroke-width="3" fill="#c9965a" />${mini(-2, -8, 20, '#1f7a4d')}</g></g>`));
  // Nordpol-Werkstatt
  const [nx, ny] = [WX(20), WY(77)];
  L.push(big(nx, ny, K, `<g transform="translate(${nx} ${ny})">
    <rect x="-16" y="-12" width="32" height="20" fill="#a0673a" /><path d="M-20 -12 L0 -28 L20 -12Z" fill="#fff" /><rect x="-4" y="-2" width="8" height="10" fill="#ffd34d" />
    <circle class="smoke" cx="12" cy="-30" r="5" fill="#cfd8e6" /><rect x="24" y="-30" width="4" height="38" fill="#fff" stroke="#c8102e" stroke-dasharray="4 4" stroke-width="4" /><circle cx="26" cy="-32" r="4" fill="#ffd34d" />
    <text x="0" y="22" text-anchor="middle" class="world-tag">Nordpol</text></g>`));
  // Heißluftballon über Europa
  L.push(`<g class="wl-drift"><g transform="translate(${WX(-18)} ${WY(42)}) scale(${K})"><circle r="16" fill="#c8102e" /><path d="M-16 0 Q0 26 16 0" fill="#ffd34d" /><path d="M-8 14 L-5 26 M8 14 L5 26" stroke="#6b4a2a" /><rect x="-7" y="24" width="14" height="9" fill="#8a5a2b" />${mini(0, 26, 16, '#2b6cb0')}</g></g>`);
  // Sibirien: Troika-Schlitten
  L.push(`<g class="wl-walk long"><g transform="translate(${WX(95)} ${WY(62)}) scale(${K})">${[0, 1, 2].map(i => `<g transform="translate(${30 + i * 12} ${i % 2 ? -4 : 0})"><ellipse rx="8" ry="5" fill="#6b4423" /><path d="M6 -3 l4 -5" stroke="#6b4423" stroke-width="3" /></g>`).join('')}<path d="M-14 6 h30 q6 0 4 -6" stroke="#c7962a" stroke-width="3" fill="none" /><rect x="-12" y="-6" width="24" height="10" rx="3" fill="#c8102e" />${mini(0, -4, 20, '#1f7a4d', 'earmuffs')}</g></g>`);
  // China: Drachen steigen lassen
  const [cx, cy] = [WX(112), WY(32)];
  L.push(big(cx, cy, K, `${mini(cx, cy + 12, 26, '#c8102e')}<path d="M${cx + 8} ${cy - 6} Q ${cx + 30} ${cy - 40} ${cx + 44} ${cy - 56}" stroke="#666" stroke-width="1" fill="none" /><g class="wl-kite"><g transform="translate(${cx + 44} ${cy - 56})"><path d="M0 -12 L10 0 L0 14 L-10 0Z" fill="#e0a100" stroke="#c8102e" stroke-width="2" /><path d="M0 14 q -6 8 0 14 q 6 6 0 12" stroke="#c8102e" stroke-width="2" fill="none" /></g></g>`));
  // Nordamerika: Cowboy-Wichtel mit Lasso
  const [ax, ay] = [WX(-103), WY(38)];
  L.push(big(ax, ay, K, `${mini(ax, ay + 10, 30, '#8b4513')}<g class="wl-lasso"><ellipse cx="${ax + 6}" cy="${ay - 24}" rx="16" ry="5" stroke="#c9a36a" stroke-width="2" fill="none" /></g><path d="M${ax - 14} ${ay - 22} h28 M${ax - 8} ${ay - 22} q8 -10 16 0" stroke="#6b4423" stroke-width="4" fill="#8a5a2b" />`));
  // Südamerika: Lama
  const [sx, sy] = [WX(-68), WY(-15)];
  L.push(big(sx, sy, K, `<g class="wl-hop slow"><g transform="translate(${sx} ${sy})"><ellipse cx="0" cy="0" rx="14" ry="8" fill="#f4ead4" /><path d="M10 -4 L14 -24" stroke="#f4ead4" stroke-width="7" stroke-linecap="round" /><ellipse cx="17" cy="-25" rx="6" ry="4" fill="#f4ead4" /><path d="M-8 6 v10 M-2 6 v10 M5 6 v10 M10 6 v10" stroke="#e0d2b6" stroke-width="3" /><path d="M-10 -6 h20" stroke="#c8102e" stroke-width="4" /></g></g>${mini(sx - 26, sy + 16, 26, '#1f7a4d', 'scarf')}`));
  // Australien: Känguru-Reiter
  L.push(`<g class="wl-hop"><g transform="translate(${WX(134)} ${WY(-25)}) scale(${K})"><ellipse cx="0" cy="0" rx="10" ry="16" fill="#c1663a" /><ellipse cx="6" cy="-18" rx="6" ry="5" fill="#c1663a" /><path d="M4 -22 l-2 -8 M8 -22 l2 -8" stroke="#c1663a" stroke-width="3" /><path d="M-6 14 l-12 6 M-8 10 q -14 4 -22 -4" stroke="#c1663a" stroke-width="4" fill="none" />${mini(-2, -6, 18, '#2b6cb0')}</g></g>`);
  // Pazifik: Wal mit Fontäne
  const [wx, wy] = [WX(-120), WY(-28)];
  L.push(big(wx, wy, K, `<g class="wl-bob"><path d="M${wx - 30} ${wy} q 20 -22 52 -6 q 10 -10 18 -2 q -8 4 -10 10 q -30 12 -60 -2z" fill="#3d5a80" /><circle cx="${wx + 10}" cy="${wy - 8}" r="2" fill="#fff" /></g><g class="wl-spout"><path d="M${wx - 6} ${wy - 16} q -6 -16 0 -24 q 6 8 0 24 M${wx - 6} ${wy - 40} q -10 -4 -14 2 M${wx - 6} ${wy - 40} q 10 -4 14 2" stroke="#e8f4ff" stroke-width="3" fill="none" /></g>`));
  // Südlicher Ozean: Pinguine
  L.push(big(WX(23), WY(-55), K, `${[0, 1, 2].map(i => `<g class="wl-waddle" style="animation-delay:${i * 0.3}s"><g transform="translate(${WX(20 + i * 6)} ${WY(-55)})"><ellipse rx="6" ry="9" fill="#111" /><ellipse cx="0" cy="2" rx="4" ry="6" fill="#fff" /><path d="M-2 -6 l4 0 l-2 3z" fill="#e0a100" /></g></g>`).join('')}${mini(WX(17), WY(-54), 22, '#c8102e', 'earmuffs')}`));
  // Nordsee: Wikingerschiff
  { const x = WX(4), y = WY(63.5); L.push(`<g class="wl-walk"><g class="wl-bob">${big(x, y, K, `<g transform="translate(${x} ${y})"><path d="M-30 0 Q0 16 30 0 L34 -10 Q28 -2 22 -2 L-22 -2 Q-28 -2 -34 -10Z" fill="#8a5a2b" stroke="#3a1f0d" /><rect x="-1.5" y="-36" width="3" height="34" fill="#3a1f0d" /><rect x="-16" y="-32" width="32" height="22" fill="#c8102e" /><path d="M-16 -27 h32 M-16 -21 h32 M-16 -15 h32" stroke="#fff" stroke-width="2.5" />${[-20, -10, 0, 10, 20].map(cx => `<circle cx="${cx}" cy="-2" r="4" fill="#e5b33a" stroke="#8a6a3a" />`).join('')}${mini(-14, -2, 18, '#1f7a4d')}${mini(14, -2, 18, '#2b6cb0')}</g>`)}</g></g>`); }
  // Arabien: fliegender Teppich
  { const x = WX(48), y = WY(24); L.push(`<g class="wl-drift fast"><g class="wl-bob">${big(x, y, K, `<g transform="translate(${x} ${y})"><path d="M-22 0 Q -11 -6 0 0 T 22 0 L 22 6 Q 11 0 0 6 T -22 6Z" fill="#7b2d8b" stroke="#e5b33a" stroke-width="2" /><path d="M-24 3 l-4 2 M24 3 l4 2" stroke="#e5b33a" stroke-width="2" />${mini(0, 0, 24, '#e0a100', 'lantern')}</g>`)}</g></g>`); }
  // Savanne: Giraffe mit Wichtel
  { const x = WX(36), y = WY(-3); L.push(big(x, y, K, `<g class="wl-walk slow"><g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="14" ry="8" fill="#e5b33a" /><path d="M10 -4 L22 -38" stroke="#e5b33a" stroke-width="7" stroke-linecap="round" /><ellipse cx="25" cy="-40" rx="7" ry="4" fill="#e5b33a" /><path d="M23 -44 v-5 M27 -44 v-5" stroke="#8a5a2b" stroke-width="2" /><path d="M-9 6 v16 M-3 6 v16 M5 6 v16 M10 6 v16" stroke="#c9963a" stroke-width="3" />${[[-6, -2], [4, 1], [14, -18], [18, -28], [0, -4]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.5" fill="#a0673a" />`).join('')}${mini(20, -40, 16, '#c8102e')}</g></g>`)); }
  // Hawaii: Surfer-Wichtel
  { const x = WX(-157), y = WY(21); L.push(big(Math.max(x, 40), y, K, `<g class="wl-surf"><g transform="translate(${Math.max(x, 40)} ${y})"><path d="M-30 8 q 15 -14 30 0 t 30 0" stroke="#fff" stroke-width="4" fill="none" /><ellipse cx="0" cy="2" rx="18" ry="4" fill="#e0a100" stroke="#c8102e" />${mini(0, 1, 20, '#3a7d57')}</g></g>`)); }
  // Grönland: Iglu mit Eisbär
  { const x = WX(-42), y = WY(72); L.push(big(x, y, K, `<g transform="translate(${x} ${y})"><path d="M-16 6 A16 16 0 0 1 16 6Z" fill="#fff" stroke="#9bb0c8" /><path d="M-4 6 a4 6 0 0 1 8 0" fill="#9bb0c8" /><path d="M-14 0 h28 M-12 -6 h24" stroke="#cfdcef" /></g><g class="wl-walk"><g transform="translate(${x + 30} ${y + 2})"><ellipse rx="12" ry="7" fill="#fff" stroke="#cfdcef" /><circle cx="11" cy="-4" r="5" fill="#fff" stroke="#cfdcef" /><circle cx="14" cy="-4" r="1" fill="#111" /><path d="M-7 6 v5 M-2 6 v5 M4 6 v5 M8 6 v5" stroke="#e8eef6" stroke-width="3" /></g></g>${mini(x - 22, y + 8, 20, '#c8102e', 'earmuffs')}`)); }
  // Kanada: Kanu und Elch
  { const x = WX(-85), y = WY(52); L.push(big(x, y, K, `<g class="wl-walk"><g transform="translate(${x} ${y})"><path d="M-20 0 Q0 10 20 0 Z" fill="#a0673a" /><path d="M8 -12 l10 16" stroke="#6b4a2a" stroke-width="2.5" />${mini(0, 1, 20, '#c8102e', 'scarf')}</g></g><g transform="translate(${x - 44} ${y - 4})"><ellipse rx="12" ry="7" fill="#6b4423" /><path d="M10 -4 l6 -6" stroke="#6b4423" stroke-width="6" /><ellipse cx="18" cy="-11" rx="5" ry="4" fill="#6b4423" /><path d="M16 -14 l-6 -8 m2 4 l-6 -2 M20 -14 l6 -8 m-2 4 l6 -2" stroke="#c9a36a" stroke-width="2" /><path d="M-7 6 v9 M-2 6 v9 M4 6 v9 M8 6 v9" stroke="#4a2e1a" stroke-width="2.5" /></g>`)); }
  // Mexiko: Mariachi-Wichtel mit Kaktus
  { const x = WX(-102), y = WY(22); L.push(big(x, y, K, `<g transform="translate(${x + 20} ${y + 6})"><rect x="-3" y="-24" width="6" height="26" rx="3" fill="#3a7d57" /><path d="M-3 -12 h-6 v-8 M3 -16 h6 v-8" stroke="#3a7d57" stroke-width="5" stroke-linecap="round" fill="none" /></g>${mini(x - 6, y + 8, 26, '#e0a100')}<ellipse class="wl-hat" cx="${x - 6}" cy="${y - 20}" rx="16" ry="4" fill="#c8102e" /><text class="wl-note" x="${x - 30}" y="${y - 20}" font-size="12" fill="#fff">♪</text>`)); }
  // Amazonas: Tukan
  { const x = WX(-60), y = WY(-4); L.push(big(x, y, K, `<g class="wl-hop slow"><g transform="translate(${x} ${y})"><ellipse rx="7" ry="10" fill="#111" /><ellipse cx="0" cy="-4" rx="5" ry="4" fill="#fff" /><path d="M4 -7 q 14 -2 16 4 q -8 2 -16 0z" fill="#f28c28" /><circle cx="2" cy="-7" r="1.4" fill="#2b6cb0" /></g></g>${mini(x - 18, y + 10, 20, '#1f7a4d')}`)); }
  // Japan: Fuji mit Wichtel
  { const x = WX(138.7), y = WY(35.4); L.push(big(x, y, K, `<g transform="translate(${x} ${y})"><path d="M-20 10 L-5 -14 L5 -14 L20 10Z" fill="#8793a5" /><path d="M-5 -14 L5 -14 L9 -6 L4 -9 L0 -5 L-4 -9 L-9 -6Z" fill="#fff" /></g><g class="wl-hop">${mini(x, y - 14, 16, '#c8102e')}</g>`)); }
  return `<g class="world-life">${L.join('')}</g>`;
}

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
  <defs><radialGradient id="seaGrad" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#9cc6e6" /><stop offset="1" stop-color="#4f84b8" /></radialGradient></defs>
  <rect width="1600" height="900" fill="url(#seaGrad)" />
  ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 140 + 20} ${120 + (i % 3) * 230} q 10 -6 20 0 q 10 6 20 0" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" class="wl-wave" style="animation-delay:${i * 0.4}s" />`).join('')}
  ${Object.values(LAND).map(pts => `<path d="${wsmooth(pts)}" class="world-land" />`).join('')}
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
