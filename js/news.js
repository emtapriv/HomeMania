// Eilmeldungen vom Nordpol: werden jedem Wichtel einmal beim nächsten Öffnen gezeigt,
// sobald die zugehörige Funktion freigeschaltet ist (in der Demo immer).

const rentierSvg = `
<svg viewBox="0 0 640 380" class="news-art" role="img" aria-label="Ein Rentier steckt mit dem Geweih im Adressier-O-Mat 3000 fest">
  <defs>
    <linearGradient id="nwWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a66" /><stop offset="1" stop-color="#1b2547" /></linearGradient>
    <linearGradient id="nwSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9d1dc" /><stop offset="1" stop-color="#8793a5" /></linearGradient>
    <radialGradient id="nwSpark"><stop offset="0" stop-color="#fff7b0" /><stop offset="1" stop-color="#ffb300" stop-opacity="0" /></radialGradient>
  </defs>
  <rect width="640" height="380" rx="18" fill="url(#nwWall)" />
  <g fill="#fff" opacity=".7"><circle cx="40" cy="40" r="2" /><circle cx="120" cy="24" r="1.5" /><circle cx="600" cy="36" r="2" /><circle cx="520" cy="20" r="1.5" /></g>
  <rect x="0" y="318" width="640" height="62" fill="#3b2a1f" />
  <rect x="24" y="22" width="150" height="30" rx="6" fill="#c8102e" /><text x="99" y="43" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Nunito, sans-serif">NORDPOL-POST</text>

  <!-- Förderband -->
  <rect x="40" y="290" width="300" height="16" rx="8" fill="#555" />
  ${[60, 100, 140, 180, 220, 260, 300].map(x => `<circle cx="${x}" cy="298" r="6" fill="#888" />`).join('')}
  <rect x="70" y="262" width="40" height="28" rx="3" fill="#d4a017" /><path d="M90 262 v28 M70 276 h40" stroke="#c8102e" stroke-width="4" />
  <rect x="130" y="270" width="34" height="20" fill="#f4ead4" stroke="#b79a62" /><path d="M130 270 l17 10 l17 -10" fill="none" stroke="#b79a62" />

  <!-- Adressier-O-Mat 3000 -->
  <rect x="330" y="96" width="250" height="222" rx="14" fill="url(#nwSteel)" stroke="#5b6577" stroke-width="4" />
  <rect x="352" y="108" width="206" height="30" rx="6" fill="#1f2a44" /><text x="455" y="129" text-anchor="middle" font-size="15" font-weight="900" fill="#7fd1ff" font-family="ui-monospace, monospace">ADRESSIER-O-MAT 3000</text>
  ${[[346, 150], [564, 150], [346, 300], [564, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#5b6577" />`).join('')}
  <circle cx="400" cy="190" r="22" fill="#fff" stroke="#5b6577" stroke-width="4" /><path d="M400 190 l14 -10" stroke="#c8102e" stroke-width="4" stroke-linecap="round" />
  <circle cx="460" cy="190" r="22" fill="#fff" stroke="#5b6577" stroke-width="4" /><path d="M460 190 l-6 16" stroke="#c8102e" stroke-width="4" stroke-linecap="round" />
  <circle class="news-blink" cx="530" cy="176" r="12" fill="#ff3b3b" /><circle cx="530" cy="208" r="12" fill="#3a3" opacity=".35" />
  <rect x="380" y="232" width="150" height="40" rx="6" fill="#1f2a44" /><text x="455" y="258" text-anchor="middle" font-size="14" font-weight="900" fill="#ff6b6b" font-family="ui-monospace, monospace">FEHLER: GEWEIH</text>
  <!-- Einwurfschlitz mit Rentierkopf -->
  <rect x="318" y="150" width="30" height="60" rx="6" fill="#222" />
  <!-- Auswurf mit falsch adressierten Briefen -->
  <path d="M580 280 h34 l10 30 h-44z" fill="#8793a5" />
  <g class="news-fly">
    <g transform="translate(600 238) rotate(-20)"><rect x="-18" y="-12" width="36" height="24" fill="#f4ead4" stroke="#b79a62" /><text x="0" y="5" text-anchor="middle" font-size="9" fill="#333" font-family="cursive">Hrmpf?</text></g>
    <g transform="translate(560 64) rotate(18)"><rect x="-18" y="-12" width="36" height="24" fill="#f4ead4" stroke="#b79a62" /><text x="0" y="5" text-anchor="middle" font-size="9" fill="#333" font-family="cursive">Muuh!</text></g>
    <g transform="translate(616 150) rotate(-35)"><rect x="-16" y="-11" width="32" height="22" fill="#f4ead4" stroke="#b79a62" /></g>
  </g>

  <!-- Geweih bricht oben durch die Maschine -->
  <circle cx="372" cy="94" r="34" fill="url(#nwSpark)" class="news-blink" />
  <g stroke="#8a5a2b" stroke-width="9" stroke-linecap="round" fill="none">
    <path d="M362 98 C 356 60, 336 44, 318 30 M346 66 l-24 -6 M352 52 l6 -26" />
    <path d="M384 98 C 392 58, 414 44, 432 28 M402 64 l24 -4 M396 50 l-4 -26" />
  </g>
  <g fill="#ffd34d"><path d="M330 86 l6 -12 l4 12 l12 2 l-10 6 l2 12 l-8 -8 l-10 6 l4 -10 l-10 -6z" /><path d="M420 84 l5 -10 l3 10 l10 2 l-8 5 l2 10 l-7 -7 l-8 5 l3 -9 l-8 -5z" /></g>

  <!-- Rentier (Kopf steckt im Schlitz) -->
  <g>
    <path d="M300 214 l-16 -10" stroke="#6b4423" stroke-width="10" stroke-linecap="round" />
    <ellipse cx="190" cy="222" rx="110" ry="52" fill="#8a5a2b" />
    <ellipse cx="200" cy="240" rx="70" ry="26" fill="#a87442" />
    <path d="M290 200 C 310 190, 322 180, 332 170" stroke="#8a5a2b" stroke-width="40" stroke-linecap="round" />
    <path d="M296 196 C 306 188, 314 182, 320 176" stroke="#c8102e" stroke-width="44" stroke-dasharray="6 10" opacity=".9" />
    <ellipse cx="318" cy="150" rx="8" ry="18" fill="#8a5a2b" transform="rotate(-35 318 150)" />
    <ellipse cx="318" cy="152" rx="3.5" ry="10" fill="#f2c9a0" transform="rotate(-35 318 152)" />
    <path d="M110 262 l-14 52 M150 268 l-6 48 M230 268 l10 48 M268 258 l22 52" stroke="#6b4423" stroke-width="14" stroke-linecap="round" />
    <path d="M90 316 h18 M138 318 h18 M234 318 h18 M286 314 h18" stroke="#2a1a10" stroke-width="8" stroke-linecap="round" />
    <path d="M84 200 q -18 -8 -10 -24 q 12 8 14 22z" fill="#f4ead4" />
    <path d="M300 160 q -6 -14 6 -22 M318 140 q 6 -8 14 -2" stroke="#7fd1ff" stroke-width="3" fill="none" />
    <circle cx="304" cy="132" r="4" fill="#7fd1ff" /><circle cx="292" cy="146" r="3" fill="#7fd1ff" />
    <path d="M60 230 q -20 -6 -34 6 M64 246 q -24 4 -36 18" stroke="#fff" stroke-width="3" opacity=".6" fill="none" />
  </g>

  <!-- Wichtel-Mechaniker oben auf der Maschine zieht am Seil -->
  <path d="M432 30 C 470 40, 490 50, 506 60" stroke="#e8d9b0" stroke-width="4" fill="none" />
  <g transform="translate(520 52)">
    <path d="M-16 6 l-6 34 M10 6 l8 34" stroke="#1f2a44" stroke-width="7" stroke-linecap="round" />
    <rect x="-16" y="-24" width="30" height="32" rx="9" fill="#2b6cb0" />
    <path d="M-14 -14 l-14 6" stroke="#2b6cb0" stroke-width="8" stroke-linecap="round" />
    <path d="M-18 -26 Q -14 -70 14 -74 Q 26 -74 20 -66 Q 12 -64 16 -26Z" fill="#1f7a4d" /><circle cx="22" cy="-70" r="6" fill="#fff" />
    <rect x="-22" y="-32" width="42" height="10" rx="5" fill="#f7f3ea" />
    <path d="M-16 -22 Q 0 14 16 -22Z" fill="#f4efe6" /><ellipse cx="0" cy="-18" rx="7" ry="6" fill="#f2a08a" />
    <text x="-30" y="-40" font-size="18" font-weight="900" fill="#ffd34d" font-family="Nunito, sans-serif">Hau-ruck!</text>
  </g>
  <!-- Schmierseife auf dem Boden -->
  <g transform="translate(300 330)"><rect x="-12" y="-28" width="24" height="30" rx="5" fill="#ffd34d" /><rect x="-6" y="-34" width="12" height="8" fill="#c7962a" /><text x="0" y="-10" text-anchor="middle" font-size="7" font-weight="900" fill="#7a4a00">SEIFE</text></g>
  <ellipse cx="270" cy="340" rx="30" ry="6" fill="#bfe3ff" opacity=".6" />
</svg>`;

const lineupSvg = `
<svg viewBox="0 0 640 330" class="news-art" role="img" aria-label="Drei verdächtige Wichtel stehen vor einer Messlatte">
  <rect width="640" height="330" rx="18" fill="#2b3a66" />
  ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="40" y1="${70 + i * 38}" x2="600" y2="${70 + i * 38}" stroke="#ffffff22" stroke-width="2" /><text x="22" y="${75 + i * 38}" font-size="12" fill="#ffffff66" font-family="Nunito, sans-serif">${160 - i * 20}</text>`).join('')}
  <rect x="0" y="282" width="640" height="48" fill="#1b2547" />
  <rect x="220" y="18" width="200" height="32" rx="6" fill="#c8102e" /><text x="320" y="40" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito, sans-serif">VERDÄCHTIGE</text>
  ${[[150, '#6b7a90', '1'], [320, '#8a6a4a', '2'], [490, '#4a5568', '3']].map(([x, c, n]) => `
    <g transform="translate(${x} 0)">
      <ellipse cx="0" cy="282" rx="52" ry="10" fill="#0004" />
      <path d="M-46 230 Q -40 120 18 112 Q 46 110 36 128 Q 24 134 34 230Z" fill="${c}" />
      <circle cx="40" cy="120" r="9" fill="#fff" />
      <rect x="-52" y="222" width="100" height="18" rx="9" fill="#f7f3ea" />
      <path d="M-44 238 Q 0 300 44 238 Q 0 256 -44 238Z" fill="#f4efe6" />
      <ellipse cx="0" cy="246" rx="15" ry="13" fill="#f2a08a" />
      <rect x="-26" y="262" width="52" height="22" rx="4" fill="#111" /><text x="0" y="279" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="ui-monospace, monospace">${n}</text>
      <text x="0" y="96" text-anchor="middle" font-size="34" font-weight="900" fill="#ffd34d" font-family="Nunito, sans-serif">?</text>
    </g>`).join('')}
  <g transform="translate(560 220) rotate(-25)"><circle r="30" fill="#bfe3ff55" stroke="#c7962a" stroke-width="8" /><rect x="26" y="-6" width="56" height="14" rx="6" fill="#6b4a2a" /></g>
</svg>`;

const sprintSvg = `
<svg viewBox="0 0 640 260" class="news-art" role="img" aria-label="Ein roter Schlitten saust durch den Schnee auf das Ziel zu">
  <defs><linearGradient id="nwDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18215c" /><stop offset="1" stop-color="#e59a8e" /></linearGradient></defs>
  <rect width="640" height="260" rx="18" fill="url(#nwDusk)" />
  <g fill="#fff"><circle cx="60" cy="40" r="2" /><circle cx="180" cy="70" r="2" /><circle cx="330" cy="30" r="2" /><circle cx="590" cy="60" r="2" /></g>
  <path d="M0 200 Q 160 150 320 190 T 640 170 V 242 Q 640 260 622 260 H 18 Q 0 260 0 242Z" fill="#f4f8ff" />
  ${[40, 110, 380].map((x, i) => `<path d="M${x} ${186 - i * 4} l24 -62 l24 62z M${x + 5} ${150 - i * 4} l19 -46 l19 46z" fill="#1c6644" />`).join('')}
  <g><rect x="470" y="70" width="10" height="130" fill="#c8102e" /><rect x="600" y="70" width="10" height="120" fill="#c8102e" /><rect x="462" y="58" width="156" height="36" rx="6" fill="#c8102e" /><text x="540" y="84" text-anchor="middle" font-size="24" font-weight="900" fill="#fff" font-family="Nunito, sans-serif">ZIEL</text></g>
  <g stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M90 206 h70 M70 222 h84 M110 190 h44" /></g>
  <g transform="translate(240 200)"><path d="M-62 18 H 60 q 22 0 20 -22" fill="none" stroke="#6b4a2a" stroke-width="7" stroke-linecap="round" /><path d="M-56 -20 H 54 L 44 8 H -48Z" fill="#d3182c" /><path d="M-22 -20 L -12 -62 H 14 L 24 -20Z" fill="#1f8a4c" /><circle cx="1" cy="-68" r="14" fill="#f3bd98" /><path d="M-16 -74 L -26 -122 L 18 -74Z" fill="#e01b2e" /><rect x="-18" y="-80" width="38" height="9" rx="4" fill="#fff" /><circle cx="-26" cy="-122" r="6" fill="#fff" /></g>
</svg>`;

export const NEWS = [
  {
    id: 'rentier',
    feature: 'expressPost',
    button: 'Zum Briefkasten 📬',
    goTo: 'post',
    title: '📣 Eilmeldung aus dem Nordpol-Postamt',
    html: `
      ${rentierSvg}
      <p>Rentier <b>Gustav</b> wollte nur kurz am neuen <b>Adressier-O-Mat 3000</b> schnuppern. Dann machte es <i>KNIRSCH</i> – und Gustav steckte mit dem Geweih fest.</p>
      <p>Drei Tage lang wurden Pakete an „Hrmpf?“ und „Muuh!“ adressiert und stapelten sich bis unter die Decke. Erst mit zwei Eimern Schmierseife und viel gutem Zureden haben die Wichtel-Mechaniker Gustav wieder befreit. Ihm geht es gut, er trägt jetzt einen Helm.</p>
      <p><b>Die gute Nachricht:</b> Alle liegengebliebenen Pakete sind zugestellt – schau in deinen Briefkasten 📬. Und ab sofort gilt die <b>Express-Post</b>: <b>Jedes</b> Geschenk, das du verschickst, ist am nächsten Morgen da. Keine Warteschlange mehr!</p>`,
  },
  {
    id: 'raetsel',
    feature: 'designerGuess',
    fromDay: 5, // im echten Spiel erst ab dem 5. Dezember (wie das Rätsel selbst)
    button: 'Ich ermittle! 🔍',
    title: '🕵️ Amtliche Mitteilung der Detektiv-Abteilung',
    html: `
      ${lineupSvg}
      <p>Oberwichtel Knut Lametta ist empört: Jemand baut heimlich Türchen – und keiner will es gewesen sein! Ab heute ermittelt deshalb die <b>Detektiv-Abteilung des Nordpols</b>.</p>
      <p><b>So geht's:</b> Hast du in einem Türchen <b>alle Geschenke und den Brief</b> gefunden, treten <b>drei Verdächtige</b> auf. Sie posieren unschuldig und lassen eine kleine Bemerkung über ihre Einrichtungs-Vorlieben fallen. Einer von ihnen hat das Türchen gebaut.</p>
      <p>Tippe auf den Schuldigen – <b>ein Versuch pro Türchen</b>. Richtig geraten gibt <b>+5 Weihnachtsgeister-Punkte 👻</b>. Die Auflösung bleibt bis Weihnachten unter Verschluss. Und Türchen, die die Zauber-Zimmerei selbst gebaut hat, sind natürlich unverdächtig.</p>
      <p class="muted">PS: Dein eigenes Türchen musst du nicht erraten. Wir gehen davon aus, dass du weißt, was du getan hast.</p>`,
  },
  {
    id: 'schlusssprint',
    feature: 'finale', // erscheint erst, wenn der Schlusssprint offen ist (GAME.finaleFrom)
    fromDay: 24,
    button: 'Ab auf die Piste! 🛷',
    goTo: 'dash',
    title: '🏁 Schlusssprint am Nordpol!',
    html: `
      ${sprintSvg}
      <p>Auf den letzten Metern sind dem Weihnachtsmann Geschenke vom Schlitten gefallen. Schnapp dir das Kart und sammle sie bei <b>Wichtel-Dash</b> ein!</p>
      <p>Je nach Punktzahl landen <b>bis zu drei Extra-Geschenke</b> in deinem Sack, jedes mit einer <b>Extra-Briefmarke</b> zum Verschicken.</p>
      <p>Danach geht es in den <b>Zielraum</b>: Dort werden die Sieger geehrt, und du kannst raten, <b>welcher Mensch hinter welchem Wichtel steckt</b>.</p>`,
  },
];
