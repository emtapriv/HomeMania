// Tag 9 · Leuchtturmnacht am Schwäbischen Meer
// Winterabend an der Lindauer Hafeneinfahrt: Leuchtturm links, Löwe mit Schneemütze rechts,
// dazwischen die Alpen im Mondlicht. Auf der Mole: roter Strandkorb, Curry-Stand, Spieltisch, Fischerboot.

let seed = 909;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = n => n.toFixed(1);

const giftBox = (x, y, c = '#d4202a', ribbon = '#ffd34d', s = 1) => `
  <g class="reveal" transform="translate(${x} ${y}) scale(${s})">
    <g class="reveal-inner">
      <circle r="34" fill="url(#d09sparkle)" />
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
      <circle r="38" fill="url(#d09sparkle)" />
      <rect x="-24" y="-10" width="48" height="22" rx="4" fill="#f3e3bf" stroke="#b79a62" />
      <ellipse cx="-24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <ellipse cx="24" cy="1" rx="5" ry="11" fill="#e6d0a0" stroke="#b79a62" />
      <rect x="-3" y="-10" width="6" height="22" fill="#b3122a" />
      <circle cx="0" cy="14" r="6" fill="#b3122a" />
    </g>
  </g>`;

// ── Himmel, Mond, Sterne ──
function sky() {
  let s = '<rect width="1600" height="520" fill="url(#d09sky)" />';
  for (let i = 0; i < 90; i++) {
    s += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${f(r(0, 1600))}" cy="${f(r(0, 330))}" r="${f(r(0.6, 2))}" fill="#fff" opacity="${f(r(0.4, 1))}" />`;
  }
  s += `
    <circle cx="1130" cy="118" r="90" fill="url(#d09moonGlow)" />
    <circle cx="1130" cy="118" r="38" fill="#fff8de" />
    <circle cx="1118" cy="108" r="7" fill="#ebe1bd" /><circle cx="1142" cy="130" r="5" fill="#ebe1bd" /><circle cx="1140" cy="100" r="3" fill="#ebe1bd" />
    <g class="d09-cloud"><path d="M180 120 q 30 -26 70 -8 q 30 -20 60 4 q 30 -4 30 18 h -170 q -10 -12 10 -14Z" fill="#33456e" opacity=".55" /></g>
    <g class="d09-cloud" style="animation-duration:60s"><path d="M760 70 q 24 -20 56 -6 q 26 -16 50 4 q 26 -2 24 16 h -140 q -8 -10 10 -14Z" fill="#33456e" opacity=".45" /></g>`;
  return s;
}

// ── Alpenpanorama mit Mondglitzern ──
function mountains() {
  let s = `
    <path d="M0 440 L60 400 L120 420 L190 360 L260 410 L330 340 L400 395 L470 330 L540 380 L600 350 L680 300 L760 370 L830 330 L900 380 L960 320 L1040 270 L1110 340 L1180 300 L1260 360 L1330 310 L1400 350 L1480 300 L1560 350 L1600 330 L1600 470 L0 470Z" fill="#2c3d63" />
    <path d="M680 300 L650 330 L668 326 L690 340 L705 322 L730 345 L760 370 L680 300Z M1040 270 L1005 305 L1025 300 L1044 318 L1062 300 L1085 318 L1110 340Z M470 330 L445 352 L470 348 L490 360 L540 380Z M1480 300 L1455 322 L1478 318 L1500 332 L1560 350Z M330 340 L305 362 L330 356 L360 370 L400 395Z M1180 300 L1160 318 L1182 316 L1210 330 L1260 360Z" fill="#dce7fa" opacity=".9" />
    <path d="M0 470 L80 430 L160 450 L240 410 L330 445 L420 415 L520 450 L620 420 L720 455 L820 425 L930 452 L1040 420 L1150 450 L1250 425 L1360 452 L1460 428 L1600 450 L1600 480 L0 480Z" fill="#1c2947" />`;
  // Glitzer auf den Gipfeln
  const peaks = [[680, 302], [1040, 272], [470, 332], [1480, 302], [330, 342], [1180, 302], [960, 322], [600, 352]];
  peaks.forEach(([x, y], i) => {
    s += `<path class="twinkle" style="--d:${(i * 0.43).toFixed(2)}s" d="M${x} ${y - 9} l2 7 l7 2 l-7 2 l-2 7 l-2 -7 l-7 -2 l7 -2z" fill="#fff" opacity=".9" />`;
  });
  // Kleine Uferlichter in der Ferne (Bregenz / Schweizer Ufer)
  for (let i = 0; i < 26; i++) {
    const x = r(380, 1340);
    s += `<circle class="twinkle" style="--d:${r(0, 3).toFixed(2)}s" cx="${f(x)}" cy="${f(r(470, 478))}" r="${f(r(1, 2))}" fill="#ffd98a" />`;
  }
  return s;
}

// ── Wasser mit Mond- und Leuchtturmspiegelung ──
function water() {
  let s = '<rect x="0" y="478" width="1600" height="422" fill="url(#d09lake)" />';
  // Mondspiegelung
  for (let i = 0; i < 14; i++) {
    const y = 490 + i * 14, w = 20 + i * 6;
    s += `<rect class="d09-shimmer" style="--d:${(i * 0.31).toFixed(2)}s" x="${1130 - w / 2}" y="${y}" width="${w}" height="3" rx="1.5" fill="#fff6cc" />`;
  }
  // Leuchtturm-Spiegelung
  for (let i = 0; i < 10; i++) {
    const y = 500 + i * 16, w = 16 + i * 5;
    s += `<rect class="d09-shimmer" style="--d:${(i * 0.27 + 1).toFixed(2)}s" x="${300 - w / 2}" y="${y}" width="${w}" height="3" rx="1.5" fill="#ffcf6a" />`;
  }
  // Wellen
  let waves = '';
  for (let i = 0; i < 40; i++) {
    const x = r(0, 1560), y = r(490, 690), w = r(20, 60);
    waves += `<path d="M${f(x)} ${f(y)} q ${f(w / 4)} -4 ${f(w / 2)} 0 t ${f(w / 2)} 0" stroke="#9fb8e0" stroke-width="1.6" fill="none" opacity="${f(r(0.15, 0.45))}" />`;
  }
  s += `<g class="d09-wave">${waves}</g>`;
  return s;
}

// ── Lindau-Silhouette mit Kirchturm (Glocke schwingt) ──
function town() {
  let s = `
    <path d="M0 470 L0 380 L30 380 L30 360 L60 340 L90 360 L90 400 L120 400 L120 375 L150 360 L150 470Z" fill="#141c33" />
    <rect x="34" y="230" width="44" height="150" fill="#18213b" />
    <path d="M28 232 L56 170 L84 232Z" fill="#1f2a49" />
    <path d="M56 150 v24 M48 160 h16" stroke="#e5b33a" stroke-width="3" />
    <rect x="44" y="250" width="24" height="30" rx="12" fill="#ffcf6a" opacity=".85" />
    <g transform="translate(56 254)"><g class="pendulum" style="animation-duration:1.6s"><path d="M-8 0 h16 l3 18 h-22Z" fill="#c9962c" /><circle cx="0" cy="20" r="3" fill="#7a5410" /></g></g>
    <circle cx="56" cy="306" r="11" fill="#f4ead4" /><path d="M56 306 v-8 M56 306 h6" stroke="#333" stroke-width="2" />`;
  for (let i = 0; i < 14; i++) {
    s += `<rect class="twinkle" style="--d:${r(0, 4).toFixed(2)}s" x="${f(r(4, 140))}" y="${f(r(392, 460))}" width="6" height="8" fill="#ffd58a" opacity=".8" />`;
  }
  // Glockenklang
  s += `<g class="zzz"><text x="92" y="240" font-size="20" fill="#ffe39a">♪</text><text x="108" y="222" font-size="16" fill="#ffe39a">♫</text><text x="120" y="204" font-size="14" fill="#ffe39a">♪</text></g>`;
  return s;
}

// ── Leuchtturm (links) mit Lichtkegel ──
function lighthouse() {
  let bands = '';
  for (let y = 240; y < 640; y += 22) bands += `<line x1="${f(196 - (y - 240) * 0.05)}" y1="${y}" x2="${f(304 + (y - 240) * 0.05)}" y2="${y}" stroke="#a79c86" stroke-width="1.5" opacity=".6" />`;
  return `
    <g class="d09-beam" style="transform-origin:250px 168px">
      <path d="M250 168 L1000 90 L1000 260Z" fill="url(#d09beam)" opacity=".55" />
    </g>
    <g class="d09-beam" style="transform-origin:250px 168px;animation-delay:-3.5s">
      <path d="M250 168 L-200 110 L-200 240Z" fill="url(#d09beamL)" opacity=".4" />
    </g>
    <!-- Mole unter dem Leuchtturm -->
    <path d="M0 640 L380 630 L420 700 L0 712Z" fill="#5a6378" />
    <path d="M0 640 L380 630 L384 640 L0 652Z" fill="#eef4ff" />
    <!-- Turm -->
    <path d="M190 640 L210 240 L290 240 L310 640Z" fill="#d9ceb4" />
    <path d="M250 240 L290 240 L310 640 L250 640Z" fill="#bfb398" />
    ${bands}
    <rect x="242" y="300" width="16" height="24" rx="8" fill="#2a3352" /><rect x="244" y="420" width="14" height="22" rx="7" fill="#ffcf6a" opacity=".85" />
    <circle cx="250" cy="372" r="16" fill="#f4ead4" stroke="#7a6a4a" stroke-width="3" /><path d="M250 372 v-10 M250 372 h8" stroke="#333" stroke-width="2" />
    <!-- Galerie und Laterne -->
    <rect x="196" y="226" width="108" height="16" fill="#3a3f52" />
    <path d="M196 226 v-14 M214 226 v-14 M232 226 v-14 M250 226 v-14 M268 226 v-14 M286 226 v-14 M304 226 v-14 M192 212 h116" stroke="#3a3f52" stroke-width="3" />
    <rect x="222" y="150" width="56" height="64" fill="#2a2f40" />
    <rect x="228" y="156" width="44" height="52" fill="#fff1b8" class="glow-pulse" filter="url(#d09glow)" />
    <circle cx="250" cy="182" r="40" fill="url(#d09lamp)" class="glow-pulse" />
    <path d="M214 150 L250 118 L286 150Z" fill="#7a2a22" /><circle cx="250" cy="114" r="5" fill="#e5b33a" />
    <path d="M214 150 L250 118 L286 150Z" fill="#fff" opacity=".7" clip-path="url(#d09roofSnow)" />
    <!-- Schnee auf der Galerie -->
    <path d="M194 226 q 20 -8 40 -2 q 30 -8 50 0 q 14 -6 22 2Z" fill="#f4f8ff" />
    <!-- Tür -->
    <path d="M226 640 v-56 a 24 24 0 0 1 48 0 v56Z" fill="#4a2c18" />
    <path d="M232 640 v-54 a 18 18 0 0 1 36 0 v54Z" fill="#5b3820" />
    <circle cx="262" cy="612" r="3" fill="#e5b33a" />
    <path d="M220 562 q 30 -20 60 0" stroke="#2f6b3a" stroke-width="10" fill="none" stroke-linecap="round" />
    <circle cx="232" cy="560" r="4" fill="#d01c2a" /><circle cx="250" cy="553" r="4" fill="#d01c2a" /><circle cx="268" cy="560" r="4" fill="#d01c2a" />`;
}

function lanternSpot() {
  return `
  <g class="spot" data-spot="laterne">
    <rect x="276" y="560" width="64" height="96" fill="transparent" />
    <path d="M278 586 h30 v6" stroke="#333" stroke-width="4" fill="none" />
    ${giftBox(308, 570, '#2b6cb0', '#ffd34d', 0.85)}
    <g class="mover mover-d09lantern" style="transform-box:view-box;transform-origin:308px 592px">
      <path d="M308 592 v8" stroke="#333" stroke-width="3" />
      <rect x="292" y="600" width="32" height="44" rx="4" fill="#1f2433" />
      <rect x="297" y="606" width="22" height="32" fill="#ffd06a" opacity=".9" filter="url(#d09glow)" />
      <path class="flame" d="M308 612 C 313 620, 312 628, 308 628 C 304 628, 303 620, 308 612Z" fill="#ff9a2a" />
      <path d="M288 600 L308 588 L328 600Z" fill="#1f2433" />
      <rect x="290" y="642" width="36" height="5" fill="#1f2433" />
      <path class="glint" d="M318 624 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2z" fill="#e8f1ff" />
      <rect x="300" y="630" width="16" height="7" rx="1" fill="#2b6cb0" />
    </g>
  </g>`;
}

// ── Löwe auf dem Sockel (rechts) mit Schneemütze ──
function lionPier() {
  return `
    <path d="M1240 650 L1600 640 L1600 680 L1230 690Z" fill="#4c5468" />
    <path d="M1240 650 L1600 640 L1600 650 L1240 660Z" fill="#eef4ff" />
    <!-- Sockel -->
    <path d="M1362 650 L1372 360 L1508 360 L1518 650Z" fill="#a89b84" />
    <path d="M1440 360 L1508 360 L1518 650 L1440 650Z" fill="#8f836c" />
    <rect x="1356" y="344" width="168" height="22" fill="#bcae94" />
    <rect x="1352" y="630" width="176" height="22" fill="#bcae94" />
    <path d="M1356 344 q 36 -8 72 -2 q 50 -6 96 2Z" fill="#f4f8ff" />
    <path d="M1392 420 h96 M1390 500 h100 M1388 580 h104" stroke="#7a6f5a" stroke-width="2" opacity=".6" />
    <path d="M1520 650 q 30 -40 10 -90" stroke="#f4f8ff" stroke-width="3" fill="none" opacity=".0" />`;
}

function lionSpot() {
  return `
  <g class="spot" data-spot="loewe">
   <g transform="translate(0 68) translate(1440 278) scale(1.45) translate(-1440 -278)">
    <!-- Körper des sitzenden Löwen -->
    <path d="M1400 278 C 1396 230, 1410 200, 1440 196 C 1470 200, 1482 236, 1478 278Z" fill="#c9bea6" />
    <path d="M1412 278 v-40 M1466 278 v-40" stroke="#a89b84" stroke-width="10" stroke-linecap="round" />
    <path d="M1478 262 q 26 -10 20 -40 q -2 -10 8 -12" stroke="#c9bea6" stroke-width="7" fill="none" stroke-linecap="round" />
    <!-- Mähne und Kopf -->
    <circle cx="1440" cy="190" r="34" fill="#b3a68c" />
    <circle cx="1446" cy="196" r="22" fill="#d6ccb4" />
    <circle cx="1438" cy="188" r="3" fill="#3a3326" /><circle cx="1454" cy="188" r="3" fill="#3a3326" />
    <path d="M1446 198 l-5 4 h10Z" fill="#5a4c38" />
    <!-- Maul mit zusammengerolltem Brief -->
    <path d="M1436 208 q 10 10 22 0 q -10 4 -22 0Z" fill="#4a3d2c" />
    <rect x="1452" y="204" width="20" height="7" rx="3" fill="#f3e3bf" stroke="#b79a62" transform="rotate(-12 1462 207)" />
    <path class="glint" d="M1478 198 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2z" fill="#fff" />
    <!-- Schneemütze -->
    <g class="mover mover-d09hat">
      <path d="M1408 172 C 1414 130, 1450 126, 1472 166 Z" fill="#c8102e" />
      <path d="M1452 140 q 30 -14 38 10" stroke="#c8102e" stroke-width="10" fill="none" stroke-linecap="round" />
      <circle cx="1492" cy="152" r="9" fill="#fff" />
      <rect x="1402" y="164" width="76" height="14" rx="7" fill="#fff" />
      <path d="M1420 140 q 16 -12 30 -4" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round" />
    </g>
    ${scroll(1440, 160)}
    <rect x="1396" y="140" width="100" height="90" fill="transparent" />
   </g>
  </g>`;
}

// ── Kai / Mole im Vordergrund ──
function quay() {
  let s = `
    <path d="M0 712 L420 700 L1230 690 L1600 680 L1600 900 L0 900Z" fill="url(#d09stone)" />
    <path d="M0 712 L420 700 L1230 690 L1600 680 L1600 700 Q 1200 716 800 712 Q 400 720 0 730Z" fill="#f2f6ff" />`;
  // Pflastersteine
  for (let row = 0; row < 7; row++) {
    const y = 740 + row * row * 3 + row * 16;
    s += `<line x1="0" y1="${y}" x2="1600" y2="${y - 10}" stroke="#2b3142" stroke-width="2" opacity=".35" />`;
    for (let x = (row % 2) * 40; x < 1600; x += 80 + row * 6) {
      s += `<line x1="${x}" y1="${y}" x2="${x + 4}" y2="${y + 16 + row * 4}" stroke="#2b3142" stroke-width="1.5" opacity=".3" />`;
    }
  }
  // Poller
  for (const x of [650, 1180]) {
    s += `<g><rect x="${x - 12}" y="${700}" width="24" height="26" rx="4" fill="#2b2f3a" /><ellipse cx="${x}" cy="${700}" rx="17" ry="6" fill="#3a3f4d" /><ellipse cx="${x}" cy="${697}" rx="14" ry="4" fill="#f4f8ff" /></g>`;
  }
  return s;
}

// ── Fischerboot mit Tannenzweigen ──
function boatSpot() {
  return `
  <g class="d09-bob">
    <g class="spot" data-spot="netz">
      <rect x="760" y="540" width="120" height="110" fill="transparent" />
      <!-- Mast und Wimpel -->
      <path d="M800 610 V470" stroke="#5b3a26" stroke-width="5" />
      <path d="M800 474 L842 484 L800 494Z" fill="#2b6cb0" />
      <path d="M800 480 L700 604 M800 480 L900 604" stroke="#c9b48a" stroke-width="1.5" />
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle class="twinkle" style="--d:${(i * 0.3).toFixed(1)}s" cx="${800 - 14 * (i + 1)}" cy="${480 + 17.7 * (i + 1)}" r="3.2" fill="${['#ffd84d', '#ff6b6b', '#7dd3ff'][i % 3]}" filter="url(#d09glow)" />`).join('')}
      <!-- Rumpf -->
      <path d="M660 600 L940 600 Q 930 646 880 652 L720 652 Q 676 646 660 600Z" fill="#1f5f8f" />
      <path d="M660 600 L940 600 L936 612 L664 612Z" fill="#f4ead4" />
      <path d="M672 628 L928 628" stroke="#c8102e" stroke-width="4" />
      <text x="720" y="646" font-size="14" font-family="Georgia, serif" fill="#f4ead4" font-style="italic">Seeschwalbe</text>
      <!-- Kajüte -->
      <rect x="840" y="560" width="60" height="40" fill="#e9dcc0" />
      <path d="M834 562 L906 562 L900 550 L840 550Z" fill="#7a2a22" />
      <path d="M836 550 h68" stroke="#fff" stroke-width="5" stroke-linecap="round" />
      <rect x="852" y="570" width="16" height="14" fill="#ffd06a" filter="url(#d09glow)" />
      <rect x="874" y="570" width="16" height="14" fill="#ffd06a" filter="url(#d09glow)" />
      <!-- Tannenzweige am Bug -->
      <path d="M930 600 q 14 -18 30 -14 M934 600 q 18 -6 26 8 M926 604 q 6 -22 20 -26" stroke="#2f6b3a" stroke-width="7" fill="none" stroke-linecap="round" />
      <circle cx="946" cy="588" r="4" fill="#d01c2a" /><circle cx="954" cy="602" r="4" fill="#e5b33a" />
      ${giftBox(796, 590, '#c8102e', '#fff', 0.8)}
      <!-- Netz über der Bordwand -->
      <g class="mover mover-d09net">
        <path d="M760 596 Q 790 584 830 598 L826 648 Q 794 656 764 646Z" fill="#8a7454" opacity=".9" />
        <path d="M764 604 L826 640 M770 596 L822 648 M780 592 L814 650 M792 590 L804 652 M826 604 L764 640 M822 598 L768 648 M814 594 L776 650" stroke="#d9c79a" stroke-width="1.5" opacity=".8" />
        <circle cx="772" cy="600" r="4" fill="#e85a2a" /><circle cx="820" cy="600" r="4" fill="#e85a2a" />
        <path d="M790 616 l6 -4 l6 4 l-6 4Z" fill="#c8102e" opacity=".85" />
      </g>
    </g>
  </g>
  <ellipse cx="800" cy="656" rx="150" ry="8" fill="#0b1630" opacity=".5" />`;
}

// ── Schneemann mit Taucherbrille ──
function snowmanSpot() {
  return `
  <g class="spot decoy" data-spot="schneemann">
    <ellipse cx="420" cy="812" rx="62" ry="12" fill="#0003" />
    <circle cx="420" cy="770" r="50" fill="#f4f8ff" />
    <circle cx="420" cy="700" r="38" fill="#f8fbff" />
    <circle cx="420" cy="640" r="30" fill="#fff" />
    <circle cx="420" cy="700" r="4" fill="#223" /><circle cx="420" cy="718" r="4" fill="#223" /><circle cx="420" cy="760" r="4" fill="#223" />
    <!-- Taucherbrille -->
    <path d="M394 630 h52" stroke="#1b1b1b" stroke-width="4" />
    <rect x="398" y="622" width="44" height="20" rx="9" fill="#5ad1ff" opacity=".85" stroke="#f08a1c" stroke-width="4" />
    <path d="M404 628 l8 -3" stroke="#fff" stroke-width="2" opacity=".8" />
    <!-- Schnorchel -->
    <path d="M444 640 q 10 6 10 -10 v-44" stroke="#f08a1c" stroke-width="7" fill="none" stroke-linecap="round" />
    <path d="M454 586 v-4" stroke="#1b1b1b" stroke-width="8" stroke-linecap="round" />
    <path d="M420 646 l18 4 l-18 4Z" fill="#f08a1c" />
    <path d="M410 658 q 10 6 20 0" stroke="#223" stroke-width="3" fill="none" stroke-linecap="round" />
    <!-- Arme und Koffer-Schild -->
    <path d="M384 700 l-44 -24 M456 700 l40 -10" stroke="#5b3a26" stroke-width="5" stroke-linecap="round" />
    <g transform="translate(470 738) rotate(6)"><rect x="0" y="0" width="70" height="34" rx="3" fill="#f3e3bf" stroke="#8b6a3a" stroke-width="2" /><text x="35" y="15" text-anchor="middle" font-size="11" font-family="Georgia, serif" fill="#5b3a26">→ SÜDEN</text><text x="35" y="28" text-anchor="middle" font-size="10" fill="#5b3a26">☀️🌴</text></g>
    <!-- Schal -->
    <path d="M394 666 q 26 12 52 0 l0 10 q -26 12 -52 0Z" fill="#2b6cb0" />
    <path d="M436 674 l6 30 l10 -2 l-6 -28Z" fill="#2b6cb0" />
  </g>`;
}

// ── Roter Strandkorb mit Lammfelldecke und Lichterkette ──
function beachChairSpot() {
  const lights = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = 530 + 160 * t, y = 552 + Math.sin(t * Math.PI) * 18;
    lights.push(`<circle class="twinkle" style="--d:${(i * 0.23).toFixed(2)}s" cx="${f(x)}" cy="${f(y)}" r="3.5" fill="${['#fff3a0', '#ffb3b3', '#b3e5ff'][i % 3]}" filter="url(#d09glow)" />`);
  }
  let wicker = '';
  for (let y = 566; y < 690; y += 10) wicker += `<line x1="542" y1="${y}" x2="678" y2="${y}" stroke="#a20f22" stroke-width="2" opacity=".6" />`;
  return `
  <g class="spot" data-spot="strandkorb">
    <ellipse cx="610" cy="788" rx="110" ry="14" fill="#0004" />
    <!-- Korbkörper -->
    <path d="M530 552 Q 610 520 690 552 L696 690 L524 690Z" fill="#d01c2a" />
    <path d="M542 566 Q 610 540 678 566 L678 690 L542 690Z" fill="#7a0d18" />
    ${wicker}
    <path d="M530 552 Q 610 520 690 552" stroke="#f4f8ff" stroke-width="10" fill="none" stroke-linecap="round" />
    <path d="M530 552 Q 610 520 690 552" stroke="#a20f22" stroke-width="2" fill="none" />
    <path d="M528 552 C 560 548, 660 548, 692 552" stroke="#333" stroke-width="1" fill="none" />
    ${lights.join('')}
    <!-- Sitz und Fußteil -->
    <rect x="520" y="690" width="180" height="30" rx="4" fill="#e8e0d0" />
    <path d="M520 700 h180 M520 710 h180" stroke="#d01c2a" stroke-width="3" />
    <rect x="520" y="720" width="180" height="58" fill="#b5182a" />
    <path d="M520 730 h180 M520 742 h180 M520 754 h180 M520 766 h180" stroke="#8a0f1e" stroke-width="2" />
    <rect x="516" y="776" width="188" height="8" rx="3" fill="#5b3a26" />
    <!-- Kissen -->
    <rect x="556" y="640" width="46" height="40" rx="12" fill="#2b6cb0" transform="rotate(-8 579 660)" />
    <path d="M566 650 l26 24 M592 650 l-26 24" stroke="#fff" stroke-width="2" opacity=".6" transform="rotate(-8 579 660)" />
    <!-- Wärmflasche-Becher -->
    <rect x="660" y="672" width="16" height="18" rx="3" fill="#f4ead4" /><path class="steam" d="M664 668 q -4 -8 2 -14 M672 668 q 4 -8 -2 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".6" />
    <!-- Lammfelldecke -->
    <g class="mover mover-d09blanket">
      <path d="M560 668 C 580 654, 640 654, 664 672 C 676 690, 672 712, 660 722 C 630 730, 590 730, 562 722 C 548 704, 548 684, 560 668Z" fill="#f2ead8" />
      ${[[570, 676], [590, 668], [612, 664], [636, 668], [656, 680], [662, 702], [574, 704], [600, 690], [626, 688], [648, 710], [590, 716], [620, 714]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fbf6ea" />`).join('')}
      <path d="M640 690 l8 -6 l6 4" stroke="#1f7a4d" stroke-width="5" stroke-linecap="round" opacity=".9" />
    </g>
    ${giftBox(618, 676, '#1f7a4d', '#ffd34d', 0.85)}
  </g>`;
}

// ── Holztisch mit Spielbrett ──
function tableSpot() {
  let board = '';
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
    if ((i + j) % 2) board += `<path d="M${758 + i * 14 + j * 4} ${734 + j * 6} h14 l4 6 h-14Z" fill="#3a2414" />`;
  }
  return `
  <g class="spot" data-spot="spiel">
    <rect x="730" y="690" width="210" height="120" fill="transparent" />
    <ellipse cx="840" cy="822" rx="110" ry="12" fill="#0004" />
    <!-- Tisch -->
    <path d="M740 730 L940 730 L956 754 L724 754Z" fill="#8a5a33" />
    <path d="M724 754 h232 v10 h-232Z" fill="#5b3820" />
    <path d="M740 764 l-6 54 M940 764 l6 54 M760 764 l-2 46 M920 764 l2 46" stroke="#5b3820" stroke-width="8" stroke-linecap="round" />
    <path d="M740 728 q 60 -8 100 -2 q 50 -6 100 2" stroke="#f4f8ff" stroke-width="5" fill="none" stroke-linecap="round" />
    <!-- Spielbrett mit halb gespielter Partie -->
    <path d="M754 734 L848 734 L860 752 L742 752Z" fill="#e8d6ae" />
    ${board}
    <circle cx="772" cy="740" r="4" fill="#d01c2a" /><circle cx="804" cy="746" r="4" fill="#d01c2a" /><circle cx="790" cy="737" r="4" fill="#f4f8ff" stroke="#999" /><circle cx="836" cy="744" r="4" fill="#f4f8ff" stroke="#999" />
    <path d="M820 728 l4 -14 l4 14Z" fill="#2b6cb0" /><circle cx="824" cy="712" r="3.5" fill="#2b6cb0" />
    <rect x="866" y="738" width="10" height="10" rx="2" fill="#fff" stroke="#999" /><circle cx="871" cy="743" r="1.3" fill="#333" />
    <!-- Becher Punsch -->
    <rect x="752" y="716" width="14" height="16" rx="3" fill="#7a2a22" /><path class="steam s2" d="M756 712 q -4 -8 2 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".6" />
    ${giftBox(906, 712, '#7b2d8b', '#ffd34d', 0.8)}
    <!-- Spieleschachtel -->
    <rect x="882" y="716" width="54" height="20" rx="2" fill="#1f5f8f" />
    <g class="mover mover-d09lid">
      <rect x="878" y="706" width="62" height="14" rx="2" fill="#2b7cc0" stroke="#163f63" />
      <text x="909" y="717" text-anchor="middle" font-size="9" font-weight="700" fill="#ffd34d" font-family="sans-serif">SPIEL</text>
    </g>
  </g>`;
}

// ── Weihnachtsmarkt-Stand mit Thai-Curry ──
function stallSpot() {
  let stripes = '';
  for (let i = 0; i < 8; i++) stripes += `<path d="M${980 + i * 30} 520 h30 v36 q -15 14 -30 0Z" fill="${i % 2 ? '#f4ead4' : '#1f7a4d'}" />`;
  let bulbs = '';
  for (let i = 0; i < 12; i++) bulbs += `<circle class="twinkle" style="--d:${(i * 0.21).toFixed(2)}s" cx="${984 + i * 21}" cy="${566 + (i % 2) * 4}" r="4" fill="${['#ffd84d', '#ff6b6b', '#7dff6a'][i % 3]}" filter="url(#d09glow)" />`;
  return `
    <!-- Bude -->
    <rect x="980" y="556" width="240" height="160" fill="#6b4226" />
    <path d="M980 560 h240" stroke="#4a2c18" stroke-width="4" />
    <rect x="994" y="580" width="212" height="80" fill="#2a1a0e" />
    <rect x="994" y="580" width="212" height="80" fill="url(#d09stallGlow)" />
    <path d="M966 524 L1000 470 L1200 470 L1234 524Z" fill="#5b3820" />
    <path d="M966 524 L1000 470 L1200 470 L1234 524" stroke="#f4f8ff" stroke-width="8" fill="none" stroke-linejoin="round" />
    ${stripes}
    ${bulbs}
    <rect x="1040" y="482" width="120" height="30" rx="5" fill="#f4ead4" stroke="#8b6a3a" stroke-width="2" />
    <text x="1100" y="503" text-anchor="middle" font-size="18" font-family="Georgia, serif" font-weight="700" fill="#b3122a">Thai-Curry 🌶️</text>
    <!-- Gewürzgläser und Laternen im Stand -->
    <rect x="1010" y="610" width="12" height="20" rx="2" fill="#e8a020" /><rect x="1026" y="614" width="12" height="16" rx="2" fill="#c8102e" /><rect x="1042" y="608" width="12" height="22" rx="2" fill="#7a9a2a" />
    <path d="M1180 586 v10" stroke="#333" stroke-width="2" /><rect x="1172" y="596" width="16" height="22" rx="3" fill="#ffd06a" filter="url(#d09glow)" />
    <!-- Theke -->
    <rect x="970" y="660" width="260" height="20" rx="3" fill="#8a5a33" />
    <path d="M970 660 q 60 -6 130 -2 q 70 -4 130 2" stroke="#f4f8ff" stroke-width="5" fill="none" stroke-linecap="round" />
    <rect x="980" y="680" width="240" height="40" fill="#5b3820" />
    <path d="M990 690 l40 24 M1030 690 l-40 24 M1170 690 l40 24 M1210 690 l-40 24" stroke="#3a2414" stroke-width="3" />
    <!-- Reisschüssel und Löffel -->
    <ellipse cx="1180" cy="656" rx="22" ry="8" fill="#f4f8ff" /><ellipse cx="1180" cy="652" rx="16" ry="6" fill="#fff" />
    <path d="M1150 650 l-14 -16" stroke="#a0673a" stroke-width="4" stroke-linecap="round" />`;
}

function curryPotSpot() {
  return `
  <g class="spot" data-spot="curry">
    <rect x="1052" y="600" width="104" height="64" fill="transparent" />
    ${giftBox(1072, 628, '#e0a100', '#c8102e', 0.75)}
    <g class="mover mover-d09pot">
      <path d="M1066 618 h66 l-6 40 h-54Z" fill="#3a3f4d" />
      <ellipse cx="1099" cy="618" rx="35" ry="9" fill="#e8a020" />
      <ellipse cx="1099" cy="618" rx="28" ry="6" fill="#f0b83a" />
      <circle cx="1088" cy="617" r="3" fill="#2f8a3a" /><circle cx="1106" cy="619" r="2.5" fill="#d01c2a" /><circle cx="1114" cy="616" r="2" fill="#2f8a3a" />
      <path d="M1060 626 h-8 M1138 626 h8" stroke="#3a3f4d" stroke-width="5" stroke-linecap="round" />
      <path d="M1114 616 l18 -30" stroke="#a0673a" stroke-width="4" stroke-linecap="round" />
    </g>
    <path class="steam" d="M1086 604 q -8 -12 0 -24 q 8 -12 0 -24" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round" />
    <path class="steam s2" d="M1104 604 q 8 -12 0 -24 q -8 -12 0 -24" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round" />
    <path class="glint" d="M1060 652 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2z" fill="#fff6c2" />
  </g>`;
}

function cheeseBreadSpot() {
  return `
  <g class="spot decoy" data-spot="kaesebrot">
    <rect x="1236" y="670" width="70" height="80" fill="transparent" />
    <!-- Fass -->
    <path d="M1244 690 q -6 30 0 60 h52 q 6 -30 0 -60Z" fill="#7a4a2a" />
    <path d="M1242 702 h56 M1242 738 h56" stroke="#3a3f4d" stroke-width="4" />
    <ellipse cx="1270" cy="690" rx="26" ry="6" fill="#5b3820" />
    <!-- Käsebrot, einmal angebissen -->
    <path d="M1252 684 q 2 -10 14 -10 h12 q 10 0 10 10 Z" fill="#b07a3a" />
    <path d="M1254 682 l30 0 l-4 -6 h-22Z" fill="#ffd34d" />
    <circle cx="1262" cy="679" r="1.6" fill="#e0a100" /><circle cx="1274" cy="678" r="1.4" fill="#e0a100" />
    <path d="M1282 676 a 4 4 0 0 1 6 6" fill="#2a1a0e" />
    <!-- Zettel -->
    <g transform="translate(1250 712) rotate(-6)"><rect width="38" height="18" fill="#fff" opacity=".9" /><text x="19" y="13" text-anchor="middle" font-size="9" fill="#b3122a">zu scharf!</text></g>
  </g>`;
}

// ── Kaimauer mit Rettungsboje ──
function buoySpot() {
  return `
  <g class="spot" data-spot="boje">
    <rect x="1322" y="728" width="96" height="100" fill="transparent" />
    <!-- Mauerstück -->
    <path d="M1310 720 h130 v110 h-130Z" fill="#4c5468" />
    <path d="M1310 760 h130 M1310 800 h130 M1350 720 v40 M1400 760 v40 M1340 800 v30 M1420 800 v30" stroke="#2e3446" stroke-width="2" />
    <path d="M1306 720 q 40 -10 70 -2 q 40 -8 68 2Z" fill="#f4f8ff" />
    <path d="M1370 730 v10" stroke="#888" stroke-width="4" />
    <g class="mover mover-d09buoy" style="transform-box:view-box;transform-origin:1370px 740px">
      <circle cx="1370" cy="782" r="38" fill="#f08a1c" />
      <circle cx="1370" cy="782" r="18" fill="#3a3f4d" />
      <path d="M1370 744 a 38 38 0 0 1 27 11 l-13 13 a 18 18 0 0 0 -14 -6Z M1370 820 a 38 38 0 0 1 -27 -11 l13 -13 a 18 18 0 0 0 14 6Z M1332 782 a 38 38 0 0 1 11 -27 l13 13 a 18 18 0 0 0 -6 14Z M1408 782 a 38 38 0 0 1 -11 27 l-13 -13 a 18 18 0 0 0 6 -14Z" fill="#fff" />
      <path d="M1340 760 q 30 -14 60 0" stroke="#e7dcc0" stroke-width="3" fill="none" />
      <path d="M1352 750 q 18 -10 36 0" stroke="#fff" stroke-width="5" fill="none" opacity=".9" stroke-linecap="round" />
      <text x="1370" y="806" text-anchor="middle" font-size="8" font-weight="700" fill="#3a3f4d">LINDAU</text>
    </g>
    ${giftBox(1370, 784, '#c8102e', '#ffd34d', 0.85)}
    <path class="glint" d="M1360 784 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2z" fill="#ffe27a" />
  </g>`;
}

// ── Beleidigte Möwe mit Fischbrötchen ──
function gullSpot() {
  return `
  <g class="spot decoy" data-spot="moewe">
    <rect x="1140" y="610" width="90" height="90" fill="transparent" />
    <g class="d09-peck">
      <ellipse cx="1180" cy="676" rx="26" ry="16" fill="#f4f6fa" />
      <path d="M1160 672 q 24 -14 44 0 q -20 4 -44 0Z" fill="#9aa4b6" />
      <circle cx="1196" cy="656" r="12" fill="#fff" />
      <circle cx="1200" cy="653" r="2.4" fill="#111" />
      <path d="M1194 649 l10 2" stroke="#111" stroke-width="2" stroke-linecap="round" />
      <path d="M1206 658 l14 2 l-14 4Z" fill="#f0b020" /><circle cx="1216" cy="661" r="1.4" fill="#d01c2a" />
      <path d="M1156 680 l-14 4 l14 -10Z" fill="#2b2f3a" />
      <!-- Wichtelmütze -->
      <path d="M1186 648 q 6 -18 22 -12 l-6 10Z" fill="#c8102e" /><circle cx="1210" cy="636" r="3" fill="#fff" />
    </g>
    <path d="M1174 690 v6 M1186 690 v6" stroke="#f0b020" stroke-width="2.5" />
    <!-- Fischbrötchen-Rest -->
    <g transform="translate(1146 692)"><ellipse rx="14" ry="6" fill="#d6a15a" /><path d="M-10 -3 q 10 -5 20 0" stroke="#e8e0d0" stroke-width="3" fill="none" /><path d="M6 -4 l8 -3" stroke="#7aa040" stroke-width="2" /></g>
  </g>`;
}

// ── Schneefall über die ganze Szene ──
function snowfall() {
  let s = '';
  for (let i = 0; i < 110; i++) {
    s += `<circle class="d09-snow" style="--d:${r(0, 14).toFixed(2)}s;--t:${r(9, 16).toFixed(2)}s;--x:${r(-50, 50).toFixed(0)}px" cx="${f(r(0, 1600))}" cy="-20" r="${f(r(1.2, 3.6))}" fill="#fff" opacity="${f(r(0.55, 1))}" />`;
  }
  // dichtere Flocken im Lichtkegel des Leuchtturms
  for (let i = 0; i < 24; i++) {
    s += `<circle class="d09-snow" style="--d:${r(0, 10).toFixed(2)}s;--t:${r(7, 11).toFixed(2)}s;--x:${r(-30, 60).toFixed(0)}px" cx="${f(r(320, 900))}" cy="-20" r="${f(r(1.5, 3))}" fill="#fff6cc" opacity=".9" />`;
  }
  return `<g pointer-events="none">${s}</g>`;
}

export function buildSvg() {
  seed = 909;
  return `
<svg class="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leuchtturmnacht am Schwäbischen Meer">
  <defs>
    <linearGradient id="d09sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b22" /><stop offset=".6" stop-color="#172a55" /><stop offset="1" stop-color="#3b4f80" /></linearGradient>
    <linearGradient id="d09lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22355f" /><stop offset=".4" stop-color="#132244" /><stop offset="1" stop-color="#08122a" /></linearGradient>
    <linearGradient id="d09stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7286" /><stop offset="1" stop-color="#3a4052" /></linearGradient>
    <linearGradient id="d09beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3b8" stop-opacity=".9" /><stop offset="1" stop-color="#fff3b8" stop-opacity="0" /></linearGradient>
    <linearGradient id="d09beamL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff3b8" stop-opacity=".9" /><stop offset="1" stop-color="#fff3b8" stop-opacity="0" /></linearGradient>
    <radialGradient id="d09moonGlow"><stop offset="0" stop-color="#fff6d5" stop-opacity=".5" /><stop offset="1" stop-color="#fff6d5" stop-opacity="0" /></radialGradient>
    <radialGradient id="d09lamp"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".8" /><stop offset="1" stop-color="#ffe9a0" stop-opacity="0" /></radialGradient>
    <radialGradient id="d09stallGlow" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#ffb84a" stop-opacity=".55" /><stop offset="1" stop-color="#ff8a1c" stop-opacity=".05" /></radialGradient>
    <radialGradient id="d09sparkle"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9" /><stop offset="1" stop-color="#fff7c2" stop-opacity="0" /></radialGradient>
    <radialGradient id="d09vignette" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".55" /></radialGradient>
    <filter id="d09glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <clipPath id="d09roofSnow"><rect x="200" y="110" width="100" height="22" /></clipPath>
  </defs>
  ${sky()}
  ${mountains()}
  ${water()}
  ${town()}
  ${lighthouse()}
  ${lanternSpot()}
  ${lionPier()}
  ${lionSpot()}
  ${boatSpot()}
  ${quay()}
  ${stallSpot()}
  ${curryPotSpot()}
  ${gullSpot()}
  ${cheeseBreadSpot()}
  ${buoySpot()}
  ${beachChairSpot()}
  ${tableSpot()}
  ${snowmanSpot()}
  ${snowfall()}
  <rect width="1600" height="900" fill="url(#d09vignette)" pointer-events="none" />
</svg>`;
}

export const DAY09 = {
  day: 9,
  title: 'Leuchtturmnacht am Schwäbischen Meer',
  intro: 'Ein verschneiter Winterabend an der Hafeneinfahrt: Der alte Leuchtturm wirft sein warmes Licht übers Wasser, ' +
    'der Löwe trägt heute Schneemütze, und die Glocken läuten über den See. Auf der Mole steht ein knallroter Strandkorb – ' +
    'mitten im Dezember! Am Horizont glitzern die Berge, als würden Meer und Berge sich die Hand geben. ' +
    'Irgendwo hier warten sechs Geschenke und ein geheimer Brief.',
  buildSvg,
  spots: [
    { id: 'strandkorb', kind: 'gift', giftId: 'lammfellkissen' },
    { id: 'laterne', kind: 'gift', giftId: 'gipfelbuch' },
    { id: 'netz', kind: 'gift', giftId: 'fernglas' },
    { id: 'spiel', kind: 'gift', giftId: 'reiseschach' },
    { id: 'curry', kind: 'gift', giftId: 'currypaste' },
    { id: 'boje', kind: 'gift', giftId: 'erstehilfe' },
    { id: 'loewe', kind: 'message' },
    { id: 'moewe', kind: 'decoy', text: 'KRÄÄÄH! Die Möwe plustert sich beleidigt auf und bewacht ihr Fischbrötchen. Das ist IHR Abendessen – und ganz bestimmt kein Geschenk.' },
    { id: 'schneemann', kind: 'decoy', text: '„Ich bin auf dem Weg in den Süden!“, nuschelt der Schneemann durch seinen Schnorchel. „Geschenke? Hab ich nicht. Nur Sonnencreme.“' },
    { id: 'kaesebrot', kind: 'decoy', text: 'Ein angebissenes Käsebrot. Da war wohl jemandem das Curry zu scharf … Geschenk ist das keins.' },
  ],
};
