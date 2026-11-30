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

function pin(st, state) {
  const [tx, ty] = P(st.lon, st.lat);
  const [dx, dy] = st.offset || [0, 0];
  const x = tx + dx, y = ty + dy;
  const leader = dx || dy ? `<line x1="${tx}" y1="${ty}" x2="${x}" y2="${y}" stroke="#7a1420" stroke-width="2.5" stroke-dasharray="4 4" /><circle cx="${tx}" cy="${ty}" r="6" fill="#7a1420" stroke="#fff" stroke-width="2" />` : '';
  const cls = ['pin', state.open ? 'open' : 'locked', state.today ? 'today' : '', state.done ? 'done' : ''].join(' ');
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
    </g>
    <text x="0" y="30" text-anchor="middle" class="pin-label">${st.name}</text>
    ${state.info ? `<text x="0" y="50" text-anchor="middle" class="pin-info">${state.info}</text>` : ''}
  </g>`;
}

export function buildMap({ today, pinState, meGnome }) {
  const stations = Object.values(STATIONS).sort((a, b) => a.day - b.day);
  const pts = stations.map(s => P(s.lon, s.lat));
  // Route zwischen den Stationen
  let route = '';
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2 + (y1 - y0) * 0.25, cy = (y0 + y1) / 2 - Math.abs(x1 - x0) * 0.2;
    const reached = stations[i].day <= today;
    route += `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" class="route ${reached ? 'reached' : ''}" />`;
  }
  const last = pts[pts.length - 1];
  route += `<path d="M${last[0]} ${last[1]} Q${last[0] - 160} ${last[1] + 40} ${last[0] - 260} ${last[1] + 170}" class="route unknown" />
    <text x="${last[0] - 290}" y="${last[1] + 210}" class="mystery">? ? ?</text>`;

  const current = stations.filter(s => s.day <= today).pop();
  const curPt = current ? P(current.lon, current.lat).map((v, i) => v + (current.offset?.[i] || 0)) : null;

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
  ${stations.map(st => pin(st, pinState(st.day))).join('')}
  ${curPt && meGnome ? `<g transform="translate(${curPt[0] + 42} ${curPt[1] - 70})"><g class="me-marker">${meGnome}</g></g>` : ''}
  <!-- Kartusche -->
  <g transform="translate(1180 760)" filter="url(#mapShadow)">
    <rect x="0" y="0" width="390" height="110" rx="14" fill="#fbf6ec" stroke="#7a1420" stroke-width="4" />
    <rect x="8" y="8" width="374" height="94" rx="10" fill="none" stroke="#e5b33a" stroke-width="2" stroke-dasharray="6 5" />
    <text x="195" y="52" text-anchor="middle" class="cartouche-title">Die Reise der Wichtel</text>
    <text x="195" y="82" text-anchor="middle" class="cartouche-sub">24 Stationen · Advent ${GAME.year}</text>
  </g>
  <!-- Kompass -->
  <g transform="translate(90 110)" opacity=".8">
    <circle r="44" fill="#fbf6ec" stroke="#7a1420" stroke-width="3" />
    <path d="M0 -38 L8 0 L0 38 L-8 0Z" fill="#7a1420" /><path d="M-38 0 L0 -8 L38 0 L0 8Z" fill="#c7962a" />
    <text y="-48" text-anchor="middle" class="compass">N</text>
  </g>
  ${snowflakes()}
</svg>`;
}

export function stationCenter(day) {
  const st = STATIONS[day];
  return st ? P(st.lon, st.lat).map((v, i) => v + (st.offset?.[i] || 0)) : null;
}
