// Zeichnet einen Wichtel als SVG
export function gnomeSvg(w, size = 56) {
  const extras = {
    glasses: `<circle cx="40" cy="58" r="7" fill="none" stroke="#333" stroke-width="2.5"/><circle cx="60" cy="58" r="7" fill="none" stroke="#333" stroke-width="2.5"/><path d="M47 58h6" stroke="#333" stroke-width="2.5"/>`,
    scarf: `<path d="M24 78 Q50 90 76 78 L76 86 Q50 98 24 86Z" fill="#e0a100"/><path d="M64 84 l6 20 l8 -2 l-6 -18Z" fill="#e0a100"/>`,
    lantern: `<g transform="translate(84 74)"><line x1="0" y1="-14" x2="0" y2="-4" stroke="#555" stroke-width="2"/><rect x="-6" y="-4" width="12" height="16" rx="2" fill="#ffe27a" stroke="#8a6d1d" stroke-width="2"/><circle cx="0" cy="4" r="8" fill="#ffe27a" opacity=".35"/></g>`,
    earmuffs: `<circle cx="22" cy="56" r="8" fill="#fff" stroke="#cfd8e6" stroke-width="2"/><circle cx="78" cy="56" r="8" fill="#fff" stroke="#cfd8e6" stroke-width="2"/>`,
    apron: `<path d="M34 86 h32 v18 h-32z" fill="#fff" opacity=".9"/><path d="M42 92 h16" stroke="#c8102e" stroke-width="2"/>`,
    bell: `<circle cx="86" cy="14" r="6" fill="#ffd34d" stroke="#b8860b" stroke-width="1.5"/><circle cx="86" cy="18" r="1.5" fill="#8a6d1d"/>`,
  };
  return `<svg class="gnome" width="${size}" height="${size}" viewBox="0 0 100 110" aria-hidden="true">
    <ellipse cx="50" cy="96" rx="34" ry="16" fill="${w.hat}" opacity=".75"/>
    <path d="M18 56 Q 22 4 70 6 Q 92 8 86 16 Q 74 18 80 56Z" fill="${w.hat}"/>
    <path d="M30 20 Q 40 30 34 50" stroke="#0002" stroke-width="4" fill="none"/>
    <circle cx="86" cy="14" r="7" fill="#fff"/>
    <rect x="14" y="48" width="72" height="12" rx="6" fill="#f7f3ea"/>
    <path d="M20 60 Q 50 118 80 60 Q 50 72 20 60Z" fill="${w.beard}"/>
    <path d="M30 72 q 4 10 2 20 M50 76 q 2 12 0 22 M70 72 q -4 10 -2 20" stroke="#0001" stroke-width="2" fill="none"/>
    <ellipse cx="34" cy="64" rx="6" ry="3.5" fill="#f4a4a4" opacity=".7"/><ellipse cx="66" cy="64" rx="6" ry="3.5" fill="#f4a4a4" opacity=".7"/>
    <ellipse cx="50" cy="64" rx="10" ry="9" fill="#f2a08a"/><ellipse cx="47" cy="61" rx="3" ry="2" fill="#fff8"/>
    ${extras[w.extra] || ''}
  </svg>`;
}
