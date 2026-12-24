import { GAME, WICHTEL, TRAITS, STATIONS, WERKSTATT, FEATURES, designerFor, revealFor } from './config.js';
import { NEWS } from './news.js';
import { candidatesFor, hintFor } from './guess.js';
import { buildMap, buildWorld, stationCenter, isFar, WORLD_HOME } from './map.js';
import { CATEGORIES, CATEGORY_BY_ID, GIFT_BY_ID, giftMatches, pickFittingGift } from './catalog.js';
// Raumliste wird beim Start frisch geladen (ohne Browser-Zwischenspeicher), damit neue Türchen sofort erscheinen.
let ROOMS = {};
import { createStore, sendTestDesign } from './store.js';
import { gnomeSvg } from './avatar.js';
import { BRIEFING, helpFor } from './help.js';
import { createNet } from './rennen-netz.js';
import { podium, doubleNames, whoSolved } from './finale.js';
import { isIOS, isStandalone, pushSupported, currentSubscription, enablePush, disablePush } from './push.js';

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const W = Object.fromEntries(WICHTEL.map(w => [w.id, w]));
const sleep = ms => new Promise(r => setTimeout(r, ms));

const app = {
  store: null, me: null, state: null,
  view: 'calendar', roomDay: null,
  calendarDay: 0, deliveryDay: 0,
};

// ───────────────────────── Datum ─────────────────────────
function realDayNumber() {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: GAME.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(new Date()).split('-').map(Number);
  if (y < GAME.year || (y === GAME.year && m < 12)) return 0;
  if (y > GAME.year) return 25;
  return Math.min(d, 25);
}

function computeDays() {
  let n = realDayNumber();
  const override = new URLSearchParams(location.search).get('tag');
  if (override && (GAME.allowDayOverride || app.store.mode === 'demo')) n = Math.max(0, Math.min(25, Number(override) || 0));
  app.deliveryDay = n;              // bis 25: Post an Heiligabend kommt am 25. an
  app.calendarDay = Math.min(n, 24);
}

// ───────────────────────── Anmeldung ─────────────────────────
async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function identify() {
  const params = new URLSearchParams(location.search);
  if (app.store.mode === 'demo') {
    const id = params.get('wichtel') || localStorage.getItem('wichtel-demo-me');
    app.isAdmin = params.has('leitung');
    return W[id] ? id : null;
  }
  let key = params.get('w');
  if (key) localStorage.setItem('wichtel-key', key);
  else key = localStorage.getItem('wichtel-key');
  if (!key) return null;
  // Persönlichen Link in der Adresse behalten: So öffnet ein App-Symbol auf dem Home-Bildschirm
  // (das die aktuelle Adresse übernimmt) direkt den richtigen Wichtel – ohne Eintippen.
  if (!params.get('w')) {
    params.set('w', key.trim());
    history.replaceState(null, '', location.pathname + '?' + params);
  }
  app.key = key.trim();
  app.isAdmin = (await sha256('admin:' + app.key)) === GAME.adminKeyHash;
  const h = await sha256(app.key);
  return WICHTEL.find(w => w.keyHash === h)?.id || null;
}

function renderLogin() {
  const demo = app.store.mode === 'demo';
  $('#app').innerHTML = `
    <div class="login">
      <div class="login-card">
        <button class="help-btn login-help" data-act="loginhelp" aria-label="Hilfe">?</button>
        <h1 class="title">${GAME.title}</h1>
        <p class="note login-helptext" hidden>🔑 Zum Mitspielen brauchst du deinen <b>persönlichen Wichtel-Link</b> – du bekommst ihn von der Spielleitung. Öffne ihn einmal auf deinem Gerät, danach erkennt dich das Spiel automatisch. Ziel des Spiels: in täglichen Türchen Geschenke finden, sie dem richtigen Wichtel schenken und Weihnachtsgeister-Punkte sammeln. 🎁</p>
        <p class="subtitle">Sechs Wichtel · 24 Tage · unzählige Geheimnisse</p>
        <div class="gnome-row">${WICHTEL.map(w => gnomeSvg(w, 64)).join('')}</div>
        ${demo ? `
          <p class="note">🧪 <b>Demo-Modus</b>: Alles wird nur auf diesem Gerät gespeichert, die echten Spieldaten bleiben unberührt.
          Wähle einen Wichtel zum Ausprobieren:</p>
          <div class="pick-grid">${WICHTEL.map(w => `<button class="pick" data-pick="${w.id}">${gnomeSvg(w, 48)}<span>${w.name}</span></button>`).join('')}</div>
        ` : `
          ${isStandalone ? '<p>📲 Willkommen in der Wichtel-App! Füge hier einmal deinen <b>Wichtel-Schlüssel</b> ein (die Zeichen nach <code>?w=</code> in deinem Link).</p>' : ''}<p>Zum Mitspielen brauchst du deinen <b>persönlichen Wichtel-Link</b>.<br>Öffne ihn einfach auf deinem Gerät – danach erkennt dich das Spiel automatisch.</p>
          <form class="keyform"><input name="key" placeholder="Wichtel-Schlüssel oder Link einfügen" autocomplete="off"><button class="btn">Los</button></form>
          <p class="error" hidden>Dieser Schlüssel passt zu keinem Wichtel.</p>
        `}
      </div>
    </div>`;
  $('#app').onclick = e => {
    if (e.target.closest('[data-act="loginhelp"]')) { const t = $('.login-helptext'); t.hidden = !t.hidden; return; }
    const b = e.target.closest('[data-pick]');
    if (b) { localStorage.setItem('wichtel-demo-me', b.dataset.pick); start(); }
  };
  const form = $('.keyform');
  if (form) form.onsubmit = async e => {
    e.preventDefault();
    const raw = form.key.value.trim();
    const key = (raw.match(/[?&]w=([^&\s#]+)/) || [])[1] || raw;
    const h = await sha256(key);
    if (WICHTEL.some(w => w.keyHash === h)) { localStorage.setItem('wichtel-key', key); start(); }
    else $('.error').hidden = false;
  };
}

// ───────────────────────── Start ─────────────────────────
async function boot() {
  try {
    ROOMS = (await import('./rooms/index.js?t=' + Date.now())).ROOMS;
    app.store = await createStore();
  } catch (e) {
    console.error(e);
    $('#app').innerHTML = `<div class="login"><div class="login-card"><h1 class="title">Oje!</h1><p>Die Verbindung zum Nordpol ist gestört. Bitte später nochmal versuchen.</p><pre class="note">${esc(e.message)}</pre></div></div>`;
    return;
  }
  computeDays();
  // Offene Seiten schalten den Schlusssprint zur richtigen Zeit von selbst frei
  const wait = new Date(GAME.finaleFrom) - Date.now();
  if (wait > 0 && wait < 86400000) setTimeout(() => { if (app.guest) renderGuest(); else if (app.view === 'calendar') render(); }, wait + 500);
  if (new URLSearchParams(location.search).has('gast')) return startGuest();
  start();
}

let unsub = null;
async function start() {
  app.net?.end(); app.net = null;
  app.me = await identify();
  if (!app.me) return renderLogin();
  app.store.touch(app.me, { lastSeen: Date.now(), ...(app.key ? { linkTag: app.key.slice(-3) } : {}) }).catch(e => console.warn('touch', e));
  setLoading('📬 Die Wichtel-Post wird sortiert …');
  try {
    await Promise.race([app.store.runDeliveries(app.deliveryDay, { express: feature('expressPost') }), sleep(12000).then(() => { throw new Error('Zeitüberschreitung'); })]);
  } catch (e) {
    console.warn('Post-Verteilung:', e);
    if (/permission|PERMISSION|not.?found|NOT_FOUND|does not exist/i.test(e.code + ' ' + e.message)) return showError(e);
  }
  setLoading('🎁 Geschenke werden geladen …');
  const slow = setTimeout(() => showError({ code: 'timeout', message: 'Keine Antwort von der Datenbank nach 20 Sekunden.' }), 20000);
  unsub?.();
  let first = true;
  unsub = app.store.subscribe(app.me, state => {
    clearTimeout(slow);
    app.state = state;
    if (first) {
      first = false;
      renderShell();
      if (!myProfile()?.briefing) showBriefing(0);
      else afterBriefing();
    }
    render();
  }, err => { clearTimeout(slow); if (!app.state) showError(err); });
}

function setLoading(text) {
  $('#app').innerHTML = `<div class="loading">${esc(text)}</div>`;
}

function showError(e) {
  const code = String(e?.code || '');
  let hint = 'Bitte später nochmal versuchen.';
  if (/permission/i.test(code)) hint = 'Die Datenbank verweigert den Zugriff. In der Firebase-Konsole unter <b>Firestore Database → Regeln</b> die Spielregeln einfügen und veröffentlichen.';
  else if (/not-found|NOT_FOUND/i.test(code) || /does not exist/i.test(e?.message)) hint = 'Die Firestore-Datenbank existiert noch nicht. In der Firebase-Konsole unter <b>Firestore Database</b> „Datenbank erstellen“ klicken.';
  else if (/admin-restricted|operation-not-allowed/i.test(code)) hint = 'Die anonyme Anmeldung ist nicht aktiviert: <b>Authentication → Anmeldemethode → Anonym</b> einschalten.';
  else if (/unauthorized-domain|requests-from-referer/i.test(code + e?.message)) hint = 'Diese Domain ist nicht freigegeben: <b>Authentication → Einstellungen → Autorisierte Domains</b>.';
  else if (code === 'timeout') hint = 'Die Datenbank antwortet nicht. Ist unter <b>Firestore Database</b> eine Datenbank angelegt und sind die Regeln veröffentlicht?';
  $('#app').innerHTML = `<div class="login"><div class="login-card"><h1 class="title">Oje!</h1>
    <p>Die Verbindung zum Nordpol ist gestört${e?.step ? ' (' + esc(e.step) + ')' : ''}.</p>
    <p>${hint}</p><pre class="note">${esc(code)} ${esc(e?.message)}</pre>
    <button class="btn" onclick="location.reload()">Nochmal versuchen</button></div></div>`;
}

const myProfile = () => app.state?.profiles?.[app.me];

// ───────────────────────── Grundgerüst ─────────────────────────
function renderShell() {
  const w = W[app.me];
  $('#app').innerHTML = `
    <header class="topbar">
      <button class="me" data-nav="menu" title="Menü"><span class="burger">☰<i class="dot" id="menuDot" hidden></i></span><span>Menü</span></button>
      <div class="day-badge" id="dayBadge"></div>
      <div class="top-right"><div class="points" title="Weihnachtsgeister-Punkte">👻 <b id="points">0</b></div><button class="help-btn" data-nav="help" aria-label="Hilfe zu dieser Seite">?</button></div>
    </header>
    ${app.store.mode === 'demo' ? `<div class="demo-bar">🧪 Demo-Modus · <a href="#" data-act="switch">Wichtel wechseln</a> · <a href="#" data-act="reset">Zurücksetzen</a> · Tag testen: <a href="?demo&tag=1">1</a> <a href="?demo&tag=2">2</a> <a href="?demo&tag=5">5</a></div>` : ''}
    <main id="main"></main>
    <nav class="bottombar">
      <button data-nav="calendar"><span>🗓️</span>Kalender</button>
      <button data-nav="sack"><span>🎒</span>Sack<i class="badge" id="sackBadge"></i></button>
      <button data-nav="post"><span>📬</span>Post<i class="badge" id="postBadge"></i></button>
      <button data-nav="journal"><span>📜</span>Steckbriefe</button>
      <button data-nav="ranking"><span>🏆</span>Rangliste</button>
    </nav>
    <div id="sheet" class="sheet" hidden><div class="sheet-card"><button class="close" data-act="close">✕</button><div id="sheetBody"></div></div></div>
    <div id="toast" class="toast" hidden></div>`;

  $('#app').onclick = onClick;
}

function onClick(e) {
  const nav = e.target.closest('[data-nav]');
  if (nav) {
    const v = nav.dataset.nav;
    if (v === 'calendar') { app.view = 'calendar'; closeSheet(); render(); }
    else if (v === 'ziel') openZiel();
    else if (v === 'namen') openNames();
    else if (v === 'profile') openProfile(false);
    else if (v === 'menu') openMenu();
    else if (v === 'whoami') openWhoAmI();
    else if (v === 'werkstatt') openWerkstatt();
    else if (v === 'push') openPush();
    else if (v === 'help') openHelp();
    else if (v === 'leitung') openLeitung();
    else openPanel(v);
    return;
  }
  const act = e.target.closest('[data-act]');
  if (!act) {
    if (e.target.id === 'sheet') { if (app.panel === 'briefing') finishBriefing(); else if (app.panel?.startsWith('news:')) finishNews(app.panel.slice(5)); else closeSheet(); }
    return;
  }
  e.preventDefault();
  const a = act.dataset.act;
  if (a === 'close') { if (app.panel === 'briefing') finishBriefing(); else if (app.panel?.startsWith('news:')) finishNews(app.panel.slice(5)); else closeSheet(); }
  else if (a === 'switch') { localStorage.removeItem('wichtel-demo-me'); unsub?.(); renderLogin(); }
  else if (a === 'reset') { if (confirm('Alle Demo-Daten löschen?')) { app.store.reset(); location.reload(); } }
  else if (a === 'door') openDoor(Number(act.dataset.day));
  else if (a === 'dash') startDash();
  else if (a === 'whoSave') saveWho();
  else if (a === 'guestCopy') navigator.clipboard.writeText(guestLink()).then(() => toast('Gast-Link kopiert. 🎟️'), () => toast('Kopieren ging nicht. Halte den Link gedrückt, um ihn zu markieren.'));
  else if (a === 'hint') showHint();
  else if (a === 'guessOpen') startGuess(app.roomDay);
  else if (a === 'world') { app.mapMode = 'world'; $('.map')?.classList.add('show-world'); }
  else if (a === 'region') { app.mapMode = 'region'; $('.map')?.classList.remove('show-world'); }
  else if (a === 'riddleGo') { closeSheet(); openDoor(Number(act.dataset.day)); }
  else if (a === 'guessClose') { $('#guessStage').innerHTML = ''; }
  else if (a === 'guessPick') pickGuess(Number(act.dataset.day), act.dataset.pick);
  else if (a === 'brief') showBriefing(Number(act.dataset.i));
  else if (a === 'briefDone') finishBriefing();
  else if (a === 'newsDone') finishNews(act.dataset.id, NEWS.find(n => n.id === act.dataset.id)?.goTo);
  else if (a === 'helpBack') helpBack();
  else if (a === 'prologue') playPrologue(ROOMS[app.roomDay]);
  else if (a === 'send') openSend(act.dataset.id);
  else if (a === 'sendTo') { if (act.dataset.to === app.me) toast('Sich selbst beschenken gilt nicht – such dir einen anderen Wichtel aus! 😉'); else doSend(act.dataset.id, act.dataset.to); }
  else if (a === 'pushOn') togglePush(true, act);
  else if (a === 'pushOff') togglePush(false, act);
  else if (a === 'reveal') act.closest('.whoami').classList.add('revealed');
  else if (a === 'designDay') openDesignForm(Number(act.dataset.day));
  else if (a === 'unwrap') unwrap(act.dataset.id);
  else if (a === 'letter') showLetter(Number(act.dataset.day));
}

function render() {
  if (!app.state) return;
  if (finaleOpen()) openNet();
  const p = myProfile();
  $('#points').textContent = p?.points || 0;
  $('#dayBadge').innerHTML = app.calendarDay ? `${app.calendarDay}. Dezember` : 'Noch nicht Advent';
  const inv = app.state.gifts.filter(g => g.status === 'inventory').length;
  const mail = app.state.gifts.filter(g => g.status === 'delivered').length;
  setBadge('#sackBadge', inv); setBadge('#postBadge', mail);
  $('#menuDot').hidden = !openAssignments().length;
  document.querySelectorAll('.bottombar [data-nav]').forEach(b => b.classList.toggle('active', b.dataset.nav === app.view));
  if (app.view === 'calendar') renderCalendar();
  else if (app.view === 'room') renderRoomState();
  else if (app.view === 'ziel') renderZiel();
  if (!$('#sheet').hidden && app.panel) openPanel(app.panel, true);
}

function setBadge(sel, n) { const b = $(sel); b.textContent = n || ''; b.hidden = !n; }

// ───────────────────────── Kalender ─────────────────────────
function pinState(day) {
  const found = app.state.found;
  const room = ROOMS[day];
  const open = day <= app.calendarDay;
  const gifts = room ? room.spots.filter(s => s.kind === 'gift') : [];
  const got = gifts.filter(s => found.items?.[`d${day}-${s.id}`]).length;
  const msg = !!found.msgs?.[day];
  let info = '';
  if (!open) info = `${day}. Dezember`;
  else if (!room) info = '🔨 im Bau';
  else info = `🎁 ${got}/${gifts.length}${msg ? ' · ✉️' : ''}`;
  return { open, today: day === app.calendarDay, done: room && got === gifts.length && msg, info, riddle: !!app.pendingRiddles?.has(day) };
}

function renderCalendar() {
  const today = app.calendarDay;
  const worldOn = feature('worldMap') && Object.values(STATIONS).some(isFar);
  let countdown = '';
  if (today === 0) {
    countdown = `<div class="welcome"><h2>Willkommen, kleiner Wichtel!</h2>
      <p>Am <b>1. Dezember</b> beginnt die Reise der Wichtel in <b>${esc(STATIONS[1]?.name || '')}</b>. Bis dahin: Füll deinen Steckbrief aus, damit die anderen Wichtel dich (Stück für Stück) kennenlernen können.</p>
      <button class="btn" data-nav="profile">📝 Steckbrief ausfüllen</button></div>`;
  } else if (app.deliveryDay === 25) {
    countdown = `<div class="welcome"><h2>Frohe Weihnachten! 🎄</h2><p>Die letzte Post ist angekommen. Schau in die Rangliste, wer am meisten Weihnachtsgeister-Punkte gesammelt hat.</p></div>`;
  }
  countdown += finaleBanner();
  const secret = [];
  for (let d = 1; d <= 24; d++) if (!STATIONS[d]) secret.push(d);
  $('#main').innerHTML = `
    ${countdown}
    <section class="calendar">
      <h1 class="title small">${GAME.title} ${GAME.year}</h1>
      <div class="map-wrap"><div class="map ${worldOn && app.mapMode === 'world' ? 'show-world' : ''}" style="--wx:${(WORLD_HOME[0] / 16).toFixed(1)}%;--wy:${(WORLD_HOME[1] / 9).toFixed(1)}%">
        <div class="map-layer region">${buildMap({ today, pinState, world: worldOn, gustav: feature('mapGustav'), still: !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, meGnome: gnomeSvg(INCOGNITO, 56).replace('<svg ', '<svg x="-28" y="-60" ') })}</div>
        ${worldOn ? `<div class="map-layer world">${buildWorld({ today, pinState, gustav: feature('mapGustav') && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches })}</div><button class="map-back btn" data-act="region">↩ Zurück zur Bodensee-Region</button>` : ''}
      </div></div>
      <p class="swipe-hint">↔ Karte seitlich verschieben · Tippe auf ein Häuschen, um das Türchen zu öffnen</p>
      ${secret.length ? `<h3 class="secret-title">Geheime Stationen</h3>
      <div class="secret-days">${secret.map(d => `<button class="secret ${d <= today ? 'open' : ''}" data-act="door" data-day="${d}"><b>${d}</b><span>${d <= today ? '🔨' : '❔'}</span></button>`).join('')}</div>` : ''}
    </section>`;
  const wrap = $('.map-wrap');
  const center = stationCenter(today, worldOn) || stationCenter(1, worldOn);
  if (center && wrap.scrollWidth > wrap.clientWidth) {
    wrap.scrollLeft = (center[0] / 1600) * wrap.scrollWidth - wrap.clientWidth / 2;
  }
  refreshRiddles();
}

// Offene Baumeister-Rätsel (alle Türchen komplett durchsucht, aber noch nicht geraten) – auf der Karte markieren
// und beim Öffnen des Spiels daran erinnern, bis getippt wurde.
async function refreshRiddles() {
  if (!feature('designerGuess')) return;
  const pending = [];
  for (let d = WERKSTATT.firstDay; d <= app.calendarDay; d++) {
    if (!ROOMS[d] || app.state.found.guesses?.[d] || !roomComplete(d)) continue;
    if (await guessInfo(d)) pending.push(d);
  }
  const key = pending.join(',');
  const changed = key !== [...(app.pendingRiddles || [])].join(',');
  app.pendingRiddles = new Set(pending);
  if (changed && app.view === 'calendar') renderCalendar();
  if (pending.length) setTimeout(maybeRiddleReminder, 1200);
}

function maybeRiddleReminder() {
  if (app.riddleReminded || app.view !== 'calendar' || !$('#sheet').hidden || !app.pendingRiddles?.size) return;
  app.riddleReminded = true;
  const days = [...app.pendingRiddles];
  openSheet(`
    <div class="found">
      <div class="big-icon pop">🕵️</div>
      <h2>Offene Ermittlung${days.length > 1 ? 'en' : ''}!</h2>
      <p>Die Detektiv-Abteilung wartet noch auf deinen Tipp: Wer hat ${days.length > 1 ? 'diese Türchen' : 'dieses Türchen'} gebaut? Richtig geraten gibt <b>+${GAME.guessPoints} 👻</b>.</p>
      <div class="riddle-list">${days.map(d => `<button class="btn" data-act="riddleGo" data-day="${d}">🔍 Türchen ${d}${STATIONS[d] ? ' · ' + esc(STATIONS[d].name) : ''}</button>`).join('')}</div>
      <button class="btn ghost dark" data-act="close">Später</button>
    </div>`, 'riddles');
}

function openDoor(day) {
  if (day > app.calendarDay) return toast(`Geduld, kleiner Wichtel! Dieses Türchen öffnet sich am ${day}. Dezember. ⏳`);
  if (!ROOMS[day]) return toast('Die Rentiere bauen diesen Raum noch auf. 🔨 Schau bald wieder vorbei!');
  app.view = 'room'; app.roomDay = day;
  renderRoom();
}

// ───────────────────────── Tagesraum ─────────────────────────
function renderRoom() {
  const room = ROOMS[app.roomDay];
  app.autoGuessed.delete(app.roomDay); // offenes Rätsel bei jedem Betreten erneut zeigen
  $('#main').innerHTML = `
    <section class="room">
      <div class="room-head">
        <button class="btn ghost" data-nav="calendar">← Kalender</button>
        <div><h2>${app.roomDay}. Dezember · ${esc(room.title)}</h2>${STATIONS[app.roomDay] ? `<div class="room-place">📍 ${esc(STATIONS[app.roomDay].name)}</div>` : ''}<div class="room-progress" id="roomProgress"></div></div>
        <div class="room-btns"><span id="guessBtn"></span>${room.prologue ? '<button class="btn ghost" data-act="prologue" title="Prolog ansehen">🎬</button>' : ''}<button class="btn ghost" data-act="hint">💡 Tipp</button></div>
      </div>
      <p class="room-intro">${esc(room.intro)}</p>
      <div class="scene-box"><div class="scene-wrap"><div class="scene">${room.buildSvg()}</div></div><div id="guessStage"></div></div>
      <p class="swipe-hint">↔ Auf dem Handy kannst du die Werkstatt seitlich verschieben</p>
    </section>`;
  const svg = $('.scene-svg');
  svg.addEventListener('click', e => {
    const g = e.target.closest('.spot');
    if (g) onSpot(g);
  });
  room.mount?.($('.scene-box'), { toast }); // Räume mit mehreren Szenen oder kleinen Spielen (z. B. Türchen 23)
  const seenKey = `prolog-${app.me}-${app.roomDay}`;
  let seen = false;
  try { seen = !!localStorage.getItem(seenKey); localStorage.setItem(seenKey, '1'); } catch { /* egal */ }
  if (room.prologue && !seen) playPrologue(room);
  // Raum auf dem Handy in der Mitte starten
  const wrap = $('.scene-wrap');
  wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2;
  renderRoomState();
}

function playPrologue(room) {
  if (!room?.prologue) return;
  document.querySelector('.prologue')?.remove();
  const el = document.createElement('div');
  el.className = 'prologue';
  el.innerHTML = room.prologue.build() + '<button class="prologue-skip">Überspringen ⏭</button>';
  document.body.appendChild(el);
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let done = false;
  const close = () => {
    if (done) return;
    done = true;
    el.classList.add('closing');
    setTimeout(() => el.remove(), 700);
  };
  el.querySelector('.prologue-skip').onclick = close;
  setTimeout(close, reduced ? 1500 : room.prologue.duration);
}

function renderRoomState() {
  const room = ROOMS[app.roomDay];
  if (!room || !$('.scene-svg')) return;
  const f = app.state.found;
  let got = 0, total = 0;
  for (const s of room.spots) {
    const el = $(`.spot[data-spot="${s.id}"]`);
    if (s.kind === 'gift') {
      total++;
      const taken = !!f.items?.[`d${room.day}-${s.id}`];
      if (taken) got++;
      el?.classList.toggle('taken', taken);
      if (taken) el?.classList.add('open');
    }
    if (s.kind === 'message') {
      const taken = !!f.msgs?.[room.day];
      el?.classList.toggle('taken', taken);
      if (taken) el?.classList.add('open');
    }
  }
  const msg = f.msgs?.[room.day];
  $('#roomProgress').innerHTML = `🎁 ${got} von ${total} Geschenken · ${msg ? '✉️ Brief gefunden' : '✉️ Brief noch versteckt'}`;
  updateGuessButton(room.day, got === total && !!msg);
}

// ───────────────────────── Baumeister-Rätsel ─────────────────────────
app.designCache = {};
app.autoGuessed = new Set();

async function guessInfo(day) {
  if (!feature('designerGuess') || day < WERKSTATT.firstDay || !ROOMS[day]) return null;
  if (app.store.mode !== 'demo' && app.calendarDay < GAME.guessFromDay) return null;
  const expected = designerFor(day)?.id;
  let designer = null;
  if (app.store.mode === 'demo') designer = expected;
  else {
    if (!(day in app.designCache)) app.designCache[day] = await app.store.getDesign(day).catch(() => null);
    if (app.designCache[day]?.by === expected) designer = expected;
  }
  if (!designer || designer === app.me) return null;
  return { designer };
}

async function getHints() {
  if (!('hints' in app.designCache)) app.designCache.hints = await app.store.getDesign('hints').catch(() => null);
  return app.designCache.hints;
}

function roomComplete(day) {
  const room = ROOMS[day], f = app.state.found;
  return !!room && room.spots.every(s => s.kind === 'decoy' || (s.kind === 'gift' ? f.items?.[`d${day}-${s.id}`] : f.msgs?.[day]));
}

async function updateGuessButton(day, complete) {
  const el = $('#guessBtn');
  if (!el) return;
  const info = complete ? await guessInfo(day) : null;
  if (!info || app.roomDay !== day) { el.innerHTML = ''; return; }
  const g = app.state.found.guesses?.[day];
  el.innerHTML = g
    ? `<button class="btn ghost" data-act="guessOpen" title="Baumeister-Rätsel">${g.correct ? '🕵️✅' : '🕵️❌'}</button>`
    : '<button class="btn ghost guess-pulse" data-act="guessOpen" title="Wer hat dieses Türchen gebaut?">🕵️</button>';
  if (!g && !app.autoGuessed.has(day) && $('#sheet').hidden) { app.autoGuessed.add(day); setTimeout(() => startGuess(day), 600); }
}

function maybeAutoGuess() {
  if (app.view === 'room' && roomComplete(app.roomDay)) updateGuessButton(app.roomDay, true);
}

async function startGuess(day) {
  const info = await guessInfo(day);
  const stage = $('#guessStage');
  if (!info || !stage || app.roomDay !== day) return;
  const hints = await getHints();
  const done = app.state.found.guesses?.[day];
  const cands = candidatesFor(WICHTEL, app.me, day, info.designer);
  const poses = ['pose-hop', 'pose-lean', 'pose-spin'];
  stage.innerHTML = `
    <div class="guess-stage">
      <button class="guess-close" data-act="guessClose" aria-label="Schließen">✕</button>
      <div class="guess-title">🕵️ Wer hat dieses Türchen gebaut?</div>
      <div class="guess-row">
        ${cands.map((id, i) => `
          <div class="guess-col ${poses[i]}" style="--i:${i}">
            <div class="guess-bubble">„${esc(hintFor(hints, id, day, app.calendarDay, app.me))}“</div>
            <div class="guess-gnome">${gnomeSvg(W[id], 84)}</div>
            <div class="guess-name">${esc(W[id].name)}</div>
            ${done ? (done.pick === id ? `<div class="guess-result ${done.correct ? 'ok' : 'miss'}">${done.correct ? '✔ dein Tipp – richtig!' : '✘ dein Tipp'}</div>` : '')
                   : `<button class="btn small guess-pick" data-act="guessPick" data-day="${day}" data-pick="${id}" disabled>Der war's!</button>`}
          </div>`).join('')}
      </div>
      ${done ? `<p class="guess-foot">${done.correct ? `Richtig getippt! +${GAME.guessPoints} 👻` : 'Diesmal daneben – die Auflösung gibt es an Weihnachten.'}</p>` : `<p class="guess-foot">Ein Tipp pro Türchen · richtig = +${GAME.guessPoints} 👻 · die Auflösung bleibt bis Weihnachten geheim</p>`}
    </div>`;
  if (!done) setTimeout(() => stage.querySelectorAll('.guess-pick').forEach(b => { b.disabled = false; }), 4300);
}

async function pickGuess(day, pick) {
  const info = await guessInfo(day);
  if (!info || app.state.found.guesses?.[day]) return;
  const correct = pick === info.designer;
  try {
    await app.store.saveGuess(app.me, day, pick, correct, GAME.guessPoints);
  } catch (e) { console.error(e); return toast('Das hat nicht geklappt: ' + (e.code || e.message)); }
  app.state.found = { ...app.state.found, guesses: { ...(app.state.found.guesses || {}), [day]: { pick, correct } } };
  const stage = $('#guessStage .guess-stage');
  stage?.classList.add(correct ? 'is-right' : 'is-wrong');
  toast(correct ? `🎉 Richtig! ${W[pick].name} hat gebaut. +${GAME.guessPoints} 👻` : `😅 ${W[pick].name} schüttelt den Kopf: „Ich war's nicht!“`);
  setTimeout(() => startGuess(day), 1600);
}

const busy = new Set();
async function onSpot(el) {
  const room = ROOMS[app.roomDay];
  const spot = room.spots.find(s => s.id === el.dataset.spot);
  if (!spot || busy.has(spot.id)) return;
  if (spot.kind === 'decoy') {
    el.classList.remove('poke'); void el.getBBox(); el.classList.add('poke');
    return toast(spot.text);
  }
  if (el.classList.contains('taken')) return toast('Hier hast du schon alles gefunden. 😉');
  busy.add(spot.id);
  el.classList.add('open');
  await sleep(900);
  try {
    if (spot.kind === 'gift') {
      const ok = await app.store.collect(app.me, `d${room.day}-${spot.id}`, spot.giftId, room.day);
      if (ok) showFoundGift(spot.giftId);
    } else if (spot.kind === 'message') {
      await app.store.readMessage(app.me, room.day);
      showLetter(room.day);
    }
  } catch (e) {
    console.error(e); toast('Hoppla, da ist etwas schiefgegangen. Versuch es nochmal.');
    el.classList.remove('open');
  }
  busy.delete(spot.id);
}

function showHint() {
  const room = ROOMS[app.roomDay];
  const open = room.spots.filter(s => s.kind !== 'decoy' && !$(`.spot[data-spot="${s.id}"]`)?.classList.contains('taken'));
  if (!open.length) return toast('Du hast in diesem Raum schon alles entdeckt! 🌟');
  const near = open.filter(s => $(`.spot[data-spot="${s.id}"]`)?.getClientRects().length); // nur Verstecke der sichtbaren Szene
  if (!near.length) return toast(room.farHint || 'Hier hast du schon alles entdeckt! 🌟');
  const s = near[Math.floor(Math.random() * near.length)];
  const el = $(`.spot[data-spot="${s.id}"]`);
  el.classList.add('hint');
  const box = el.getBoundingClientRect(), wrap = $('.scene-wrap');
  wrap.scrollBy({ left: box.left + box.width / 2 - window.innerWidth / 2, behavior: 'smooth' });
  setTimeout(() => el.classList.remove('hint'), 3500);
  toast('Psst … schau mal dort, wo es gerade funkelt! ✨');
}

// ───────────────────────── Anzeigen ─────────────────────────

function showFoundGift(giftId) {
  const g = GIFT_BY_ID[giftId];
  openSheet(`
    <div class="found">
      <div class="big-icon pop">${g.icon}</div>
      <h2>Gefunden: ${esc(g.name)}</h2>
      <p class="muted">Für wen könnte das wohl passen? 🤔</p>
      <p class="muted">Das Geschenk liegt jetzt in deinem Sack 🎒. Verschenke es an den Wichtel, zu dem es am besten passt!</p>
      <button class="btn" data-act="close">Weitersuchen</button>
    </div>`);
}

function letterText(day) {
  const { wichtel, trait } = revealFor(day);
  const t = app.state.profiles?.[wichtel.id]?.traits?.[trait.id];
  const cat = t?.cat ? CATEGORY_BY_ID[t.cat] : null;
  const self = wichtel.id === app.me;
  let body;
  if (!cat) {
    body = `<p>Liebe Wichtel,</p><p>eigentlich wollte ich euch heute etwas über <b>${esc(wichtel.name)}</b> verraten (Thema: <b>${trait.label}</b>) – aber ${esc(wichtel.name)} hat den Steckbrief noch nicht ausgefüllt! Die Tinte erscheint, sobald das passiert ist.</p>`;
  } else {
    const phrases = {
      beruf: `Wenn bei ${esc(wichtel.name)} der Wecker klingelt, geht es in die Welt von <b>${cat.icon} ${esc(cat.label)}</b>.`,
      hobby: `In der freien Zeit findet man ${esc(wichtel.name)} meistens bei: <b>${cat.icon} ${esc(cat.label)}</b>.`,
      genuss: `Wer ${esc(wichtel.name)} eine Freude machen will, setzt auf <b>${cat.icon} ${esc(cat.label)}</b>.`,
      ort: `Wenn ${esc(wichtel.name)} die Augen schließt, ist ${esc(wichtel.name)} am liebsten: <b>${cat.icon} ${esc(cat.label)}</b>.`,
    };
    body = `<p>Liebe Wichtel,</p><p>${phrases[trait.id]}</p>${t.text ? `<blockquote>„${esc(t.text)}“</blockquote>` : ''}`;
  }
  return `
    <div class="letter">
      <div class="seal">✉</div>
      <h2>Brief vom ${day}. Dezember</h2>
      <div class="letter-about">${gnomeSvg(wichtel, 54)}<span>Über ${esc(wichtel.name)} · ${trait.label}</span></div>
      ${body}
      <p class="sign">Herzlichst, die Nordpol-Post 🦌</p>
      <button class="btn" data-act="close">Brief einstecken</button>
    </div>`;
}
function showLetter(day) { app.panel = null; openSheet(letterText(day)); }

// ───────────────────────── Panels ─────────────────────────
function openPanel(name, refresh = false) {
  app.panel = name;
  const body = { sack: panelSack, post: panelPost, journal: panelJournal, ranking: panelRanking }[name]?.();
  if (!body) return;
  if (refresh) $('#sheetBody').innerHTML = body;
  else openSheet(body, name);
}

function openSheet(html, panel = null) {
  app.panel = panel;
  $('#sheetBody').innerHTML = html;
  $('#sheet').hidden = false;
  $('#sheet .sheet-card').scrollTop = 0;
}
function closeSheet() { $('#sheet').hidden = true; app.panel = null; setTimeout(maybeAutoGuess, 350); setTimeout(maybeRiddleReminder, 1200); }

// Jedes Extra-Geschenk aus Wichtel-Dash bringt eine Extra-Briefmarke mit, sonst könnte man es nicht mehr verschicken.
const dashGifts = () => GAME.dashMilestones.filter((_, i) => app.state.found.items?.[`dash-${i + 1}`]).length;
const sendLimit = () => GAME.maxSendsPerDay + (app.calendarDay === 24 ? dashGifts() : 0);
function sendsToday() { return app.state.sends.filter(s => s.sentDay === app.calendarDay).length; }

function panelSack() {
  const inv = app.state.gifts.filter(g => g.status === 'inventory').sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  const kept = app.state.gifts.filter(g => g.status === 'kept');
  const left = sendLimit() - sendsToday();
  return `
    <h2>🎒 Dein Geschenkesack</h2>
    <p class="muted">${app.calendarDay >= 1 && app.calendarDay <= 24
      ? `Heute kannst du noch <b>${Math.max(0, left)}</b> von ${sendLimit()} Geschenken verschicken.${sendLimit() > GAME.maxSendsPerDay ? ' Deine Extra-Briefmarken aus Wichtel-Dash sind schon dabei.' : ''} Verschickte Geschenke kommen am nächsten Morgen an.`
      : 'Verschicken ist vom 1. bis 24. Dezember möglich.'}</p>
    ${inv.length ? `<div class="gift-list">${inv.map(g => {
      const gi = GIFT_BY_ID[g.giftId];
      return `<div class="gift-card">
        <div class="gift-icon">${gi.icon}</div>
        <div class="gift-info"><b>${esc(gi.name)}</b>
        ${g.openedAt ? '<small class="muted">Hat nicht gepasst – weiterverschenken!</small>' : ''}</div>
        <button class="btn small" data-act="send" data-id="${g.id}" ${left <= 0 || !app.calendarDay || app.calendarDay > 24 ? 'disabled' : ''}>Verschenken</button>
      </div>`;
    }).join('')}</div>` : '<p class="empty">Dein Sack ist leer. Durchsuche den Tagesraum nach Geschenken! 🔍</p>'}
    <h3>🎄 Dein Gabentisch</h3>
    ${kept.length ? `<div class="shelf">${kept.map(g => `<span class="kept" title="${esc(GIFT_BY_ID[g.giftId].name)}">${GIFT_BY_ID[g.giftId].icon}</span>`).join('')}</div>`
      : '<p class="empty">Hier landen Geschenke, die perfekt zu dir passen.</p>'}`;
}

function openSend(giftDocId) {
  const g = app.state.gifts.find(x => x.id === giftDocId);
  if (!g) return;
  const gi = GIFT_BY_ID[g.giftId];
  openSheet(`
    <h2>${gi.icon} ${esc(gi.name)} verschenken</h2>
        <p>An welchen Wichtel soll das Geschenk gehen? Passt es zu dessen Steckbrief (Beruf, Hobby, Leibspeise oder Sehnsuchtsort), bekommst du <b>${GAME.pointsPerCorrectGift} Weihnachtsgeister-Punkte</b> 👻.</p>
    <div class="pick-grid">
      ${WICHTEL.map(w => `<button class="pick" data-act="sendTo" data-id="${g.id}" data-to="${w.id}">${gnomeSvg(w, 48)}<span>${esc(w.name)}</span></button>`).join('')}
    </div>
    <button class="btn ghost" data-nav="sack">Abbrechen</button>`, 'send');
}

async function doSend(giftDocId, to) {
  if (sendsToday() >= sendLimit()) return toast('Für heute ist dein Postkontingent aufgebraucht. 📮');
  try {
    await app.store.sendGift(app.me, giftDocId, to, app.calendarDay);
    openPanel('sack');
    toast(`📮 Ab in den Postsack! ${W[to].name} bekommt das Geschenk bald per Wichtel-Post.`);
  } catch (e) { console.error(e); toast('Das hat nicht geklappt: ' + e.message); }
}

function panelPost() {
  const mail = app.state.gifts.filter(g => g.status === 'delivered').sort((a, b) => a.deliveredDay - b.deliveredDay);
  const sends = app.state.sends.slice().sort((a, b) => b.sentAt - a.sentAt);
  return `
    <h2>📬 Dein Briefkasten</h2>
    <p class="muted">${feature('expressPost') ? 'Express-Post: Jedes Geschenk, das dir jemand schickt, liegt am nächsten Morgen hier. Hat dir niemand etwas geschickt, packt der Nordpol selbst eins für dich.' : 'Jeden Morgen bringt die Wichtel-Post genau ein Paket. Hat dir niemand etwas geschickt, packt der Nordpol selbst eins für dich.'}</p>
    ${mail.length ? `<div class="parcels">${mail.map(g => `
      <button class="parcel" data-act="unwrap" data-id="${g.id}">
        <span class="parcel-box">🎁</span>
        <span>${g.auto ? 'Vom Nordpol' : 'Von ???'}<br><small>${g.deliveredDay}. Dezember</small></span>
        <span class="btn small">Auspacken</span>
      </button>`).join('')}</div>` : '<p class="empty">Gerade keine neue Post. Morgen früh kommt das nächste Paket!</p>'}
    <h3>📤 Deine verschickten Geschenke</h3>
    ${sends.length ? `<ul class="sent">${sends.map(s => {
      const gi = GIFT_BY_ID[s.giftId];
      const status = s.result === 'match' ? `<span class="ok">✔ Passt perfekt! +${GAME.pointsPerCorrectGift} 👻</span>`
        : s.result === 'miss' ? '<span class="miss">✘ Hat nicht gepasst</span>'
        : s.deliveredDay ? '<span>📭 zugestellt, noch nicht ausgepackt</span>' : '<span>🛷 unterwegs</span>';
      return `<li>${gi.icon} <b>${esc(gi.name)}</b> → ${esc(W[s.to].name)} <small>(${s.sentDay}. Dez.)</small><br>${status}</li>`;
    }).join('')}</ul>` : '<p class="empty">Du hast noch nichts verschickt.</p>'}`;
}

async function unwrap(giftDocId) {
  const g = app.state.gifts.find(x => x.id === giftDocId);
  if (!g) return;
  const gi = GIFT_BY_ID[g.giftId];
  const matches = giftMatches(g.giftId, myProfile());
  openSheet(`<div class="found"><div class="big-icon shake">🎁</div><h2>Schnür … Raschel … Ratsch!</h2></div>`);
  await sleep(1200);
  try { await app.store.openPackage(app.me, g.id, matches, GAME.pointsPerCorrectGift); }
  catch (e) { console.error(e); return toast('Das Paket klemmt. Bitte nochmal versuchen.'); }
  let verdict;
  if (g.auto) verdict = `<p>Ein Gruß direkt vom Nordpol! Das Geschenk wandert auf deinen Gabentisch. 🎄</p>`;
  else if (matches) verdict = `<p class="ok">Das passt perfekt zu dir! 🎉 Ein geheimer Wichtel bekommt dafür ${GAME.pointsPerCorrectGift} Weihnachtsgeister-Punkte.</p>`;
  else verdict = `<p class="miss">Hmm … so richtig passt das nicht zu dir. Kein Problem: Es liegt jetzt in deinem Sack und kann <b>weiterverschenkt</b> werden.</p>`;
  openSheet(`
    <div class="found">
      <div class="big-icon pop">${gi.icon}</div>
      <h2>${esc(gi.name)}</h2>
            ${verdict}
      <button class="btn" data-nav="post">Zurück zum Briefkasten</button>
    </div>`);
}

function traitDay(wIdx, tIdx) { return tIdx * WICHTEL.length + wIdx + 1; }

function panelJournal() {
  const f = app.state.found;
  return `
    <h2>📜 Die Steckbriefe der Wichtel</h2>
    <p class="muted">Jeden Tag ist im Raum ein Brief versteckt, der etwas über einen Wichtel verrät. Gefundene Briefe kannst du hier nachlesen.</p>
    <div class="journal">
      ${WICHTEL.map((w, wi) => {
        const prof = app.state.profiles?.[w.id];
        return `<article class="wcard" style="--c:${w.hat}">
          <header>${gnomeSvg(w, 64)}<div><h3>${esc(w.name)}</h3>
            <span class="muted">${prof?.traits ? '' : 'Steckbrief noch leer'}</span></div></header>
          <p class="story">${esc(w.story)}</p>
          <ul class="traits">${TRAITS.map((t, ti) => {
            const day = traitDay(wi, ti);
            const known = f.msgs?.[day];
            const tr = prof?.traits?.[t.id];
            if (known && tr?.cat) {
              const c = CATEGORY_BY_ID[tr.cat];
              return `<li><b>${t.label}:</b> ${c.icon} ${esc(c.label)}${tr.text ? ` – <i>„${esc(tr.text)}“</i>` : ''} ${f.msgs?.[day] ? `<a href="#" data-act="letter" data-day="${day}">✉️</a>` : ''}</li>`;
            }
            if (known) return `<li><b>${t.label}:</b> <span class="muted">noch nicht ausgefüllt</span></li>`;
            if (day <= app.calendarDay) return `<li><b>${t.label}:</b> <span class="muted">🔍 Brief im Raum vom ${day}. Dezember suchen</span></li>`;
            return `<li><b>${t.label}:</b> <span class="muted">🔒 wird am ${day}. Dezember verraten</span></li>`;
          }).join('')}</ul>
        </article>`;
      }).join('')}
    </div>`;
}

function panelRanking() {
  const list = WICHTEL.map(w => ({ w, p: app.state.profiles?.[w.id]?.points || 0 })).sort((a, b) => b.p - a.p);
  const medals = ['🥇', '🥈', '🥉'];
  return `
    <h2>🏆 Weihnachtsgeister-Rangliste</h2>
    <p class="muted">Für jedes Geschenk, das perfekt zum Beschenkten passt, gibt es ${GAME.pointsPerCorrectGift} Punkte.</p>
    <ol class="ranking">${list.map(({ w, p }, i) => `
      <li><span class="rank">${medals[i] || i + 1}</span>${gnomeSvg(w, 40)}<b>${esc(w.name)}</b><span class="pts">${p} 👻</span></li>`).join('')}
    </ol>`;
}

// ───────────────────────── Menü / geheime Identität ─────────────────────────
const INCOGNITO = { hat: '#6b7a90', beard: '#f4efe6', extra: '' };

function openMenu() {
  openSheet(`
    <h2>☰ Menü</h2>
    <div class="menu-list">
      <button class="menu-item" data-nav="whoami"><span>🎭</span><div><b>Wer bin ich?</b><small>Deinen geheimen Wichtel anzeigen</small></div></button>
      ${myAssignments().length ? `<button class="menu-item ${openAssignments().length ? 'werkstatt-item' : ''}" data-nav="werkstatt"><span>🛠️</span><div><b>Adventswerkstatt</b><small>${openAssignments().length ? 'Du bist berufen! Gestalte dein Türchen' : `Nächster Auftrag: Türchen ${myAssignments()[0]} (ab ${myAssignments()[0] - 2}. Dez.)`}</small></div></button>` : ''}
      ${app.isAdmin ? `<button class="menu-item" data-nav="leitung"><span>📊</span><div><b>Spielleitung</b><small>Fortschritt aller Links – ohne Wichtel-Namen</small></div></button>` : ''}
      ${finaleOpen() ? `<button class="menu-item" data-act="dash"><span>🛷</span><div><b>Wichtel-Dash</b><small>Schlusssprint: Extra-Geschenke erfahren</small></div></button>
      <button class="menu-item" data-nav="ziel"><span>🏁</span><div><b>Zielraum</b><small>Siegerehrung und „Wer war wer?“</small></div></button>` : ''}
      <button class="menu-item" data-nav="push"><span>🔔</span><div><b>Erinnerungen</b><small>Morgens Bescheid bekommen, wenn ein Türchen aufgeht</small></div></button>
      <button class="menu-item" data-nav="profile"><span>📝</span><div><b>Mein Steckbrief</b><small>Beruf, Hobby, Leibspeise, Sehnsuchtsort</small></div></button>
      <button class="menu-item" data-nav="journal"><span>📜</span><div><b>Steckbriefe aller Wichtel</b><small>Gefundene Briefe nachlesen</small></div></button>
      <button class="menu-item" data-nav="ranking"><span>🏆</span><div><b>Rangliste</b><small>Weihnachtsgeister-Punkte</small></div></button>
    </div>
    <p class="muted small-note">Psst: Damit niemand über deine Schulter spickt, zeigt das Spiel deinen Wichtel-Namen nur hier im Menü.</p>`, 'menu');
}

function openWhoAmI() {
  const w = W[app.me];
  openSheet(`
    <h2>🎭 Wer bin ich?</h2>
    <div class="whoami">
      <div class="whoami-secret">${gnomeSvg(w, 96)}<h3>${esc(w.name)}</h3><p class="story">${esc(w.story)}</p></div>
      <button class="whoami-cover" data-act="reveal"><span>🤫</span><b>Zum Aufdecken tippen</b><small>Schau, dass niemand mitliest!</small></button>
    </div>
    <p class="muted small-note">Verrate niemandem, welcher Wichtel du bist – am Ende wird gerätselt!</p>`, 'whoami');
}

// ───────────────────────── Adventswerkstatt ─────────────────────────
function berlinHour() {
  return Number(new Intl.DateTimeFormat('en-GB', { timeZone: GAME.timeZone, hour: '2-digit', hourCycle: 'h23' }).format(new Date()));
}

// Status eines Gestaltungsauftrags: 'later' (noch nicht berufen), 'open' (Abgabe möglich), 'closed' (Frist vorbei)
function designWindow(day) {
  const t = app.calendarDay;
  if (t < day - 2) return 'later';
  if (t < day - 1 || (t === day - 1 && berlinHour() < WERKSTATT.deadlineHour)) return 'open';
  return 'closed';
}

function myAssignments() {
  const list = [];
  for (let d = WERKSTATT.firstDay; d <= 24; d++) {
    if (designerFor(d)?.id === app.me && designWindow(d) !== 'closed') list.push(d);
  }
  return list;
}

function openAssignments() { return myAssignments().filter(d => designWindow(d) === 'open'); }

function berufungText(day) {
  const w = W[app.me];
  const st = STATIONS[day];
  return `
    <div class="letter berufung">
      <div class="seal">🛠️</div>
      <p class="amt">Oberste Wichtelbehörde · Abteilung Türchenbau<br>Nordpol, Eiszapfengasse 24, 3. Schneewehe links</p>
      <h2>Amtliche Berufung</h2>
      <p>Hochverehrte Hoheit <b>${esc(w.name)}</b>,</p>
      <p>nach eingehender Prüfung durch den Rentier-Rat (vier Stimmen dafür, eine Enthaltung, ein Rentier hat am Antrag geknabbert) werden Sie mit sofortiger Wirkung in die <b>ADVENTSWERKSTATT</b> berufen.</p>
      <p>Ihre Mission: Sie gestalten <b>Türchen Nr. ${day}</b> – den Ort, an dem am ${day}. Dezember alle Wichtel nach Geschenken und einem geheimen Brief suchen werden.
      ${st ? `Die Reiseroute führt an diesem Tag nach <b>${esc(st.name)}</b> – Sie dürfen den Ort aber frei ändern.` : 'Wohin die Reise an diesem Tag geht, entscheiden <b>Sie</b>!'}</p>
      <p>Es gelten praktisch keine Regeln: Ort, Szenerie, Verstecke, Wetter, sprechende Tiere – alles erlaubt. Die Zauber-Zimmerei <i>Claude &amp; Söhne</i> zimmert Ihre Beschreibung über Nacht zusammen und achtet darauf, dass die Spielregeln eingehalten werden.</p>
      <p><b>Abgabefrist: ${day - 1}. Dezember, ${WERKSTATT.deadlineHour}:00 Uhr.</b> Verspätete Pläne werden von den Rentieren gefressen. In diesem Fall baut die Werkstatt ein Türchen nach eigenem Gusto – und das kann unberechenbar werden.</p>
      <p>⚠️ <b>Strengste Geheimhaltung!</b> Niemand darf erfahren, dass Sie dieses Türchen gestaltet haben.</p>
      <p class="sign">Hochachtungsvoll<br>Oberwichtel Knut Lametta<br><small>Leiter Türchenbau, Träger des Goldenen Nussknackers</small></p>
    </div>`;
}

async function maybeShowBerufung() {
  const open = openAssignments();
  if (!open.length) return;
  const day = open[0];
  const key = `berufung-${app.me}-${day}-${app.calendarDay}`;
  try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch { /* egal */ }
  const design = await app.store.getDesign(day).catch(() => null);
  if (design?.by === app.me) return;
  openSheet(`${berufungText(day)}
    <div class="berufung-actions"><button class="btn" data-act="designDay" data-day="${day}">🛠️ Türchen gestalten</button>
    <button class="btn ghost dark" data-act="close">Später</button></div>`, 'berufung');
}

async function openWerkstatt() {
  const days = myAssignments();
  const rows = await Promise.all(days.map(async d => ({ d, design: await app.store.getDesign(d).catch(() => null) })));
  openSheet(`
    <h2>🛠️ Adventswerkstatt</h2>
    <p class="muted">Deine Aufträge als geheimer Türchen-Gestalter:</p>
    <div class="menu-list">
      ${rows.map(({ d, design }) => {
        const win = designWindow(d);
        const status = design?.by === app.me ? (design.status === 'gebaut' ? '✅ gebaut' : '📨 eingereicht – noch änderbar') : win === 'open' ? '✏️ offen' : `🔒 ab ${d - 2}. Dezember`;
        return `<button class="menu-item" data-act="designDay" data-day="${d}" ${win === 'later' ? 'disabled' : ''}><span>🚪</span><div><b>Türchen ${d}</b><small>Abgabe bis ${d - 1}. Dez., ${WERKSTATT.deadlineHour}:00 · ${status}</small>${design?.by === app.me && design.note ? `<small class="zimmerei-note">🪚 Zimmerei: ${esc(design.note)}</small>` : ''}</div></button>`;
      }).join('')}
    </div>`, 'werkstatt');
}

const DESIGN_FIELDS = [
  ['titel', 'Name des Raums', 'z. B. „Der Nebelhafen von Arbon“', false],
  ['ort', 'Ort / Station auf der Karte', 'z. B. Arbon, alter Hafen – oder ein ganz anderer Ort', false],
  ['szene', 'Wie sieht es dort aus?', 'Beschreibe die Szene: Gebäude, Natur, Gegenstände, Figuren, Tiere …', true],
  ['verstecke', 'Wo sind Geschenke und der geheime Brief versteckt?', 'z. B. Geschenk im Fischernetz, eins unter dem Ruderboot, der Brief steckt in einer Flaschenpost …', true],
  ['geschenke', 'Geschenkideen (optional)', 'z. B. etwas für Wasserratten, Kaffee, Fischbrötchen …', true],
  ['ablenkungen', 'Lustige Ablenkungen (optional)', 'Was passiert, wenn man auf etwas ohne Geschenk tippt? z. B. „Die Möwe klaut dir die Pommes.“', true],
  ['stimmung', 'Stimmung, Wetter, Tageszeit (optional)', 'z. B. Abenddämmerung, Nebel, Polarlichter …', false],
  ['wunsch', 'Sonstige Wünsche an die Zauber-Zimmerei (optional)', 'Alles, was dir noch einfällt.', true],
];

async function openDesignForm(day) {
  if (designerFor(day)?.id !== app.me) return;
  const win = designWindow(day);
  if (win === 'later') return toast(`Die Werkstatt öffnet für Türchen ${day} am ${day - 2}. Dezember.`);
  const design = (await app.store.getDesign(day).catch(() => null)) || {};
  const mine = design.by === app.me ? design : {};
  const locked = win === 'closed';
  openSheet(`
    <h2>🚪 Türchen ${day} gestalten</h2>
    ${locked ? '<p class="miss">Die Abgabefrist ist vorbei – die Zauber-Zimmerei ist schon am Werk!</p>'
      : `<p class="muted">Abgabe bis <b>${day - 1}. Dezember, ${WERKSTATT.deadlineHour}:00 Uhr</b>. Bis dahin kannst du alles beliebig oft ändern. Je bildhafter, desto besser!</p>`}
    <details class="rules"><summary>📏 Was die Zimmerei garantiert</summary>
      <ul>
        <li>Im Raum sind <b>6 Geschenke</b> und <b>genau ein geheimer Brief</b> versteckt. Nennst du mehr oder weniger Verstecke, passt die Zimmerei das an.</li>
        <li>Der Inhalt des Briefs wird automatisch bestimmt (er verrät eine Eigenschaft eines Wichtels).</li>
        <li>Alles muss durch Antippen zu finden sein – nichts komplett Unsichtbares, keine Rätsel ohne Lösung.</li>
        <li>Keine Sonderpunkte, keine Änderungen an den Spielregeln.</li>
      </ul>
    </details>
    <form id="designForm" class="design-form">
      ${DESIGN_FIELDS.map(([id, label, ph, big]) => `
        <label><b>${label}</b>
          ${big ? `<textarea name="${id}" rows="4" maxlength="2000" placeholder="${esc(ph)}" ${locked ? 'disabled' : ''}>${esc(mine[id] || '')}</textarea>`
                : `<input name="${id}" maxlength="200" placeholder="${esc(ph)}" value="${esc(mine[id] || '')}" ${locked ? 'disabled' : ''}>`}
        </label>`).join('')}
      ${locked ? '' : '<button class="btn" type="submit">📨 An die Zauber-Zimmerei schicken</button>'}
      ${app.store.mode === 'demo' ? `<div class="testkanal"><b>🧪 Testkanal</b><p>Im Demo-Modus bleibt der Plan oben nur in diesem Browser. Mit diesem Knopf geht er als <b>Testplan</b> an die echte Datenbank – die Zimmerei liest ihn, baut ihn aber nie.</p>
        <button class="btn" type="button" id="sendTest">🧪 Testplan an die Zimmerei schicken</button></div>` : ''}
    </form>`, 'designform');
  const form = $('#designForm');
  const testBtn = $('#sendTest');
  if (testBtn) testBtn.onclick = async () => {
    const fd = new FormData(form);
    const data = Object.fromEntries(DESIGN_FIELDS.map(([id]) => [id, (fd.get(id) || '').trim()]));
    testBtn.disabled = true; testBtn.textContent = '⏳ Wird gesendet …';
    try {
      await sendTestDesign(day, app.me, data);
      testBtn.textContent = '✅ Testplan angekommen!';
      toast('🧪 Testplan liegt bei der Zauber-Zimmerei (designs/test).');
    } catch (err) {
      console.error(err); testBtn.disabled = false; testBtn.textContent = '🧪 Testplan an die Zimmerei schicken';
      toast('Senden fehlgeschlagen: ' + (err.code || err.message));
    }
  };
  form.onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(form);
    const data = Object.fromEntries(DESIGN_FIELDS.map(([id]) => [id, (fd.get(id) || '').trim()]));
    if (!data.szene && !data.verstecke) return toast('Beschreibe mindestens die Szene oder die Verstecke. ✏️');
    try {
      await app.store.saveDesign(day, app.me, data);
      openSheet(`<div class="found"><div class="big-icon pop">📨</div><h2>Plan eingereicht!</h2>
        <p>Oberwichtel Knut Lametta hat deinen Plan für Türchen ${day} gestempelt, gefaltet und dem schnellsten Rentier mitgegeben.
        Am Abend des ${day - 1}. Dezember beginnt die Zauber-Zimmerei mit dem Bau.</p>
        <p class="muted">Du kannst bis zur Frist noch Änderungen machen.</p>
        <button class="btn" data-nav="werkstatt">Zurück zur Werkstatt</button></div>`);
    } catch (err) { console.error(err); toast('Einreichen hat nicht geklappt: ' + (err.code || err.message)); }
  };
}

// ───────────────────────── Willkommens-Briefing & Hilfe ─────────────────────────
// Funktionen sind in der Demo immer an, im echten Spiel erst nach Freigabe (FEATURES in config.js)
function feature(name) { return app.store?.mode === 'demo' || !!FEATURES?.[name]; }

function afterBriefing() {
  if (!myProfile()?.traits) return openProfile(true);
  const news = NEWS.find(n => feature(n.feature) && !myProfile()?.['news_' + n.id]
    && (app.store.mode === 'demo' || !n.fromDay || app.calendarDay >= n.fromDay)
    && (n.feature !== 'finale' || app.calendarDay === 24));
  const early = news?.feature === 'finale' && !finaleOpen();
  if (news) return openSheet(`<div class="news"><h2>${news.title}</h2>${news.html.replace('{{WANN}}', early ? `Heute Abend ab <b>${finaleTime()} Uhr</b>` : 'Ab sofort')}<div class="brief-actions"><span></span><button class="btn" data-act="newsDone" data-id="${news.id}">${(early && news.buttonEarly) || news.button || 'Weiter'}</button></div></div>`, 'news:' + news.id);
  maybeShowBerufung();
}

function finishNews(id, goTo) {
  app.store.touch(app.me, { ['news_' + id]: true }).catch(e => console.warn('news', e));
  if (app.state?.profiles) app.state.profiles[app.me] = { ...myProfile(), ['news_' + id]: true };
  closeSheet();
  if (goTo === 'post') openPanel('post'); else if (goTo === 'dash' && finaleOpen()) startDash(); else afterBriefing();
}

function showBriefing(i) {
  const b = BRIEFING[i];
  const last = i === BRIEFING.length - 1;
  openSheet(`
    <div class="briefing">
      <div class="big-icon pop">${b.icon}</div>
      <h2>${b.title}</h2>
      ${b.html}
      <div class="brief-dots">${BRIEFING.map((_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('')}</div>
      <div class="brief-actions">
        ${i > 0 ? `<button class="btn ghost dark" data-act="brief" data-i="${i - 1}">Zurück</button>` : '<span></span>'}
        ${last ? '<button class="btn" data-act="briefDone">Los geht\'s! 🎄</button>' : `<button class="btn" data-act="brief" data-i="${i + 1}">Weiter</button>`}
      </div>
    </div>`, 'briefing');
}

function finishBriefing() {
  app.store.touch(app.me, { briefing: true }).catch(e => console.warn('briefing', e));
  if (app.state?.profiles) app.state.profiles[app.me] = { ...myProfile(), briefing: true };
  closeSheet();
  afterBriefing();
}

const REOPEN = {
  sack: () => openPanel('sack'), post: () => openPanel('post'), journal: () => openPanel('journal'), ranking: () => openPanel('ranking'),
  menu: () => openMenu(), whoami: () => openWhoAmI(), werkstatt: () => openWerkstatt(), push: () => openPush(),
  leitung: () => openLeitung(), namen: () => openNames(), profile: () => openProfile(false),
};

function openHelp() {
  const ctx = app.panel === 'help' ? app.helpFrom : (app.panel || ({ room: 'room', ziel: 'ziel' }[app.view] || 'calendar'));
  if (app.panel === 'briefing') return;
  app.helpFrom = ctx;
  const h = helpFor(ctx, { express: feature('expressPost') });
  openSheet(`
    <div class="help">
      <h2>❓ ${h.title}</h2>
      ${h.html}
      <div class="brief-actions"><button class="btn ghost dark" data-act="${REOPEN[ctx] ? 'helpBack' : 'close'}">${REOPEN[ctx] ? '← Zurück' : 'Alles klar'}</button>
      <button class="btn" data-act="brief" data-i="0">🎅 Briefing nochmal</button></div>
    </div>`, 'help');
}

function helpBack() {
  const fn = REOPEN[app.helpFrom];
  if (fn) fn(); else closeSheet();
}

// ───────────────────────── Erinnerungen ─────────────────────────
async function openPush() {
  const demo = app.store.mode === 'demo';
  let body;
  if (demo) {
    body = '<p>Erinnerungen gibt es nur im echten Spiel (mit deinem persönlichen Link), nicht im Demo-Modus.</p>';
  } else if (isIOS && !isStandalone) {
    body = `
      <p>Auf dem iPhone funktionieren Erinnerungen nur, wenn das Spiel als <b>App-Symbol</b> auf dem Home-Bildschirm liegt (ab iOS 16.4):</p>
      <ol class="steps">
        <li>Unten in Safari auf <b>Teilen</b> <span class="ios-share">⬆︎</span> tippen.</li>
        <li><b>„Zum Home-Bildschirm“</b> wählen und <b>Hinzufügen</b> tippen.</li>
        <li>Das neue <b>Wichtel</b>-Symbol öffnen – du bist automatisch angemeldet.</li>
        <li>Dort: ☰ Menü → 🔔 Erinnerungen → <b>aktivieren</b>.</li>
      </ol>`;
  } else if (!GAME.vapidPublicKey) {
    body = '<p>Die Erinnerungen werden gerade eingerichtet. Schau bald wieder vorbei! 🔧</p>';
  } else if (!pushSupported) {
    body = '<p>Dieser Browser kann leider keine Erinnerungen empfangen. Auf Android klappt es mit Chrome, Firefox oder Samsung Internet.</p>';
  } else {
    const sub = await currentSubscription().catch(() => null);
    const blocked = Notification.permission === 'denied';
    body = sub && Notification.permission === 'granted'
      ? `<p class="ok">✅ Erinnerungen sind auf diesem Gerät aktiv.</p>
         <p>Du bekommst jeden Morgen um <b>7:30 Uhr</b> Bescheid, wenn ein neues Türchen aufgeht – und eine Extra-Nachricht, falls du in die Adventswerkstatt berufen wirst.</p>
         <button class="btn ghost dark" data-act="pushOff">🔕 Erinnerungen ausschalten</button>`
      : blocked
        ? '<p class="miss">Benachrichtigungen sind für diese Seite blockiert.</p><p>Erlaube sie in den Browser- bzw. Handy-Einstellungen für diese Seite und versuche es dann erneut.</p>'
        : `<p>Soll dich der Nordpol erinnern? Du bekommst:</p>
           <ul class="steps"><li>🎄 jeden Morgen um <b>7:30 Uhr</b>: das neue Türchen ist offen</li>
           <li>🛠️ eine Nachricht, wenn du in die Adventswerkstatt berufen wirst, und eine kurz vor Abgabeschluss</li></ul>
           <button class="btn" data-act="pushOn">🔔 Erinnerungen aktivieren</button>`;
  }
  openSheet(`<h2>🔔 Erinnerungen</h2>${body}`, 'push');
}

async function togglePush(on, btn) {
  btn.disabled = true;
  try {
    if (on) { await enablePush(app.store, app.me); toast('🔔 Erinnerungen aktiviert! Bis morgen früh.'); }
    else { await disablePush(app.store); toast('🔕 Erinnerungen ausgeschaltet.'); }
  } catch (e) {
    console.error(e);
    toast(e.message === 'blocked' ? 'Benachrichtigungen wurden abgelehnt.' : e.message === 'dismissed' ? 'Keine Erlaubnis erteilt.' : 'Das hat nicht geklappt: ' + (e.code || e.message));
  }
  openPush();
}

// ───────────────────────── Spielleitung ─────────────────────────
function ago(ts) {
  if (!ts) return 'nie';
  const min = Math.round((Date.now() - ts) / 60000);
  if (min < 2) return 'gerade eben';
  if (min < 60) return `vor ${min} Min.`;
  const h = Math.round(min / 60);
  if (h < 24) return `vor ${h} Std.`;
  return `vor ${Math.round(h / 24)} Tag(en)`;
}

async function hmacHex(secret, text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('');
}

const guestLink = () => `${location.origin}${location.pathname}?${app.store.mode === 'demo' ? 'demo&tag=24&' : ''}gast`;

async function openLeitung() {
  if (!app.isAdmin) return;
  openSheet('<h2>📊 Spielleitung</h2><p class="muted">Lade Daten …</p>', 'leitung');
  let o;
  try { o = await app.store.getOverview(); } catch (e) { return openSheet(`<h2>📊 Spielleitung</h2><p class="miss">Laden fehlgeschlagen: ${esc(e.code || e.message)}</p>`, 'leitung'); }
  const today = app.calendarDay;
  const room = ROOMS[today];
  const roomGifts = room ? room.spots.filter(s => s.kind === 'gift').length : 0;
  const rows = (WICHTEL.map(w => {
    const p = o.profiles[w.id] || {};
    const f = o.found[w.id] || {};
    const items = Object.keys(f.items || {});
    const sent = o.sends.filter(x => x.from === w.id);
    const devices = Object.values(o.push || {}).filter(d => d.wichtel === w.id).length;
    const mailbox = o.gifts.filter(g => g.owner === w.id && g.status === 'delivered').length;
    const sack = o.gifts.filter(g => g.owner === w.id && g.status === 'inventory').length;
    return {
      tag: p.linkTag ? '…' + p.linkTag : null,
      profile: !!p.traits,
      lastSeen: p.lastSeen || p.updatedAt || 0,
      todayFound: items.filter(k => k.startsWith(`d${today}-`)).length,
      totalFound: items.length,
      letters: Object.keys(f.msgs || {}).length,
      sentToday: sent.filter(x => x.sentDay === today).length,
      sentTotal: sent.length,
      mailbox, sack, devices,
    };
  })).map(r => ({ ...r, rnd: Math.random() }))
    .sort((a, b) => (a.tag && b.tag) ? a.tag.localeCompare(b.tag) : a.tag ? -1 : b.tag ? 1 : a.rnd - b.rnd);
  let unknown = 0;
  const designDays = [];
  for (let d = WERKSTATT.firstDay; d <= 24; d++) if (d - 2 <= today) designDays.push(d);
  openSheet(`
    <h2>📊 Spielleitung</h2>
    <p class="muted">Stand: ${new Date().toLocaleString('de-DE', { timeZone: GAME.timeZone })} · ${today ? `${today}. Dezember` : 'vor dem Start'}.
      Sortiert nach Link-Endung. Punkte, Steckbrief-Inhalte und Empfänger werden bewusst nicht gezeigt, damit nichts über die Wichtel-Zuordnung verraten wird.</p>
    <div class="leitung">
      ${rows.map(r => `
        <div class="lrow">
          <div class="ltag">${r.tag ? esc(r.tag) : `Link ? #${++unknown}`}</div>
          <div class="lstats">
            <span title="Steckbrief">${r.profile ? '✅ Steckbrief' : '❌ kein Steckbrief'}</span>
            <span title="Zuletzt aktiv">🕒 ${ago(r.lastSeen)}</span>
            <span title="Heute gefunden">🎁 heute ${r.todayFound}/${roomGifts}</span>
            <span title="Insgesamt gefunden">🧺 gesamt ${r.totalFound}</span>
            <span title="Briefe gefunden">✉️ ${r.letters}</span>
            <span title="Verschickt">📤 heute ${r.sentToday} · gesamt ${r.sentTotal}</span>
            <span title="Ungeöffnete Pakete">📬 ${r.mailbox} ungeöffnet</span>
            <span title="Im Sack">🎒 ${r.sack} im Sack</span>
            <span title="Geräte mit Erinnerungen">${r.devices ? `🔔 ${r.devices} Gerät${r.devices > 1 ? 'e' : ''}` : '🔕 keine Erinnerungen'}</span>
          </div>
        </div>`).join('')}
    </div>
    ${unknown ? '<p class="muted small-note">„Link ?“ = dieser Link wurde seit dem letzten Update noch nicht wieder geöffnet; die Endung erscheint beim nächsten Öffnen.</p>' : ''}
    ${designDays.length ? `<h3>🛠️ Adventswerkstatt</h3><ul class="sent">${designDays.map(d => {
      const de = o.designs[String(d)];
      const status = de?.status === 'gebaut' ? '✅ gebaut' : de && de.by ? '📨 Plan eingereicht' : d - 1 < today ? '⏰ ohne Plan' : '⏳ noch kein Plan';
      return `<li><b>Türchen ${d}</b> · ${status}</li>`;
    }).join('')}</ul>` : ''}
    ${feature('finale') ? `<h3>🏁 Zielraum</h3>
    <p>${WICHTEL.filter(w => o.found[w.id]?.wer).length} von ${WICHTEL.length} Wichteln haben schon getippt, wer wer war. ${o.profiles._finale?.revealed ? '<b>Die Auflösung ist für alle sichtbar.</b>' : 'Die Auflösung ist noch geheim.'}</p>
    <button class="btn" data-nav="namen">✍️ Echte Namen eintragen</button>
    <h3>🎟️ Gast-Link für Wichtel-Dash</h3>
    <p>Wer diesen Link öffnet, kann nur beim Rennen mitfahren. Punkte, Geschenke und Türchen bleiben den Wichteln vorbehalten.</p>
    <p class="guest-link">${esc(guestLink())}</p><button class="btn" data-act="guestCopy">Gast-Link kopieren</button>` : ''}
    <h3>📣 Nachricht an die Wichtel</h3>
    <form id="broadcastForm" class="design-form">
      <label><b>Überschrift</b><input name="title" maxlength="60" required placeholder="z. B. 🎅 Wichtel-Alarm!"></label>
      <label><b>Text</b><textarea name="body" rows="3" maxlength="200" required placeholder="z. B. Heute Abend um 20 Uhr ist Abgabeschluss in der Werkstatt …"></textarea></label>
      <div><b>An</b>
        <div class="cat-grid">
          <label class="cat"><input type="checkbox" name="target" value="alle" checked><span>Alle Wichtel</span></label>
          ${rows.filter(r => r.tag).map(r => `<label class="cat"><input type="checkbox" name="target" value="${esc(r.tag.slice(1))}"><span>${esc(r.tag)}${r.devices ? '' : ' (🔕)'}</span></label>`).join('')}
        </div>
      </div>
      <button class="btn" type="submit">📣 Senden</button>
      <p class="muted small-note">Wird innerhalb von ca. 5–15 Minuten zugestellt – an alle Geräte, auf denen Erinnerungen aktiviert sind.</p>
    </form>
    ${o.broadcasts?.length ? `<ul class="sent">${o.broadcasts.sort((a, b) => b.createdAt - a.createdAt).slice(0, 8).map(b => `
      <li><b>${esc(b.title)}</b> – ${esc(b.body)}<br><small>${new Date(b.createdAt).toLocaleString('de-DE', { timeZone: GAME.timeZone })} · an ${b.targets?.includes('alle') ? 'alle' : esc((b.targets || []).map(t => '…' + t).join(', '))} ·
      ${b.status === 'gesendet' ? `✅ gesendet an ${b.devices ?? 0} Gerät(e)` : b.status === 'abgelehnt' ? '⛔ abgelehnt (Signatur)' : b.status === 'demo' ? '🧪 Demo' : '⏳ wartet auf Versand'}</small></li>`).join('')}</ul>` : ''}
    <button class="btn" data-nav="leitung">🔄 Aktualisieren</button>`, 'leitung');
  const bf = $('#broadcastForm');
  bf.onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(bf);
    let targets = fd.getAll('target');
    if (targets.includes('alle') || !targets.length) targets = ['alle'];
    const msg = { title: fd.get('title').trim(), body: fd.get('body').trim(), targets, createdAt: Date.now(), status: 'offen' };
    msg.proof = await hmacHex(app.key || 'demo', `${msg.title}|${msg.body}|${msg.createdAt}|${targets.join(',')}`);
    try { await app.store.saveBroadcast(msg); toast('📣 Nachricht liegt im Postausgang.'); openLeitung(); }
    catch (err) { console.error(err); toast('Senden fehlgeschlagen: ' + (err.code || err.message)); }
  };
}

// ───────────────────────── Schlusssprint: Wichtel-Dash ─────────────────────────
function finaleOpen() {
  if (!feature('finale') || app.calendarDay < 24) return false;
  return app.store.mode === 'demo' || Date.now() >= new Date(GAME.finaleFrom).getTime();
}

const finaleTime = () => new Date(GAME.finaleFrom).toLocaleTimeString('de-DE', { timeZone: GAME.timeZone, hour: 'numeric', minute: '2-digit' });

function finaleBanner() {
  if (!feature('finale') || app.calendarDay < 24) return '';
  if (!finaleOpen()) {
    return `<div class="welcome sprint"><h2>🏁 Heute Abend: Schlusssprint!</h2><p>Um <b>${finaleTime()} Uhr</b> startet das Rennen um die letzten Extra-Geschenke. Danach ist Siegerehrung im Zielraum.</p></div>`;
  }
  setTimeout(showOnline);
  const left = GAME.dashMilestones.length - dashGifts();
  return `<div class="welcome sprint"><h2>🏁 Schlusssprint!</h2>
    <p>${left ? `Bei Wichtel-Dash ${left > 1 ? `warten noch <b>${left} Extra-Geschenke</b>` : 'wartet noch <b>ein Extra-Geschenk</b>'} auf dich.` : 'Du hast alle Extra-Geschenke erfahren. Verschick sie, bevor die Post schließt!'}</p>
    <p id="onlineHint" class="online" hidden></p>
    <div class="sprint-btns"><button class="btn" data-act="dash">🛷 Wichtel-Dash starten</button><button class="btn ghost" data-nav="ziel">🏆 Zum Zielraum</button></div></div>`;
}

// Wer ist gerade online? Nur Anzahlen, nie Namen, damit niemand über die Uhrzeit enttarnt wird.
function openNet() {
  if (app.net) return;
  app.net = createNet(app.store, app.me, { bots: app.store.mode === 'demo' ? 2 : 0 });
  let before = 0;
  app.net.onChange(() => {
    showOnline();
    const here = app.net.room().length;
    if (here > before && !document.querySelector('.wd')) toast('🏎️ Im Startraum von Wichtel-Dash wartet jemand auf Gegner!');
    before = here;
  });
}

function showOnline() {
  const el = $('#onlineHint');
  if (!el || !app.net) return;
  const here = app.net.room().length, all = app.net.online().length, demo = app.store.mode === 'demo';
  const text = demo ? `🧪 Demo: ${here} Übungswichtel warten im Startraum. Ihr könnt gemeinsam starten!`
    : here ? `🏎️ ${here === 1 ? 'Ein Mitspieler wartet' : `${here} Mitspieler warten`} im Startraum. Ihr könnt gemeinsam starten!`
    : all ? `🟢 ${all === 1 ? 'Ein Mitspieler ist' : `${all} Mitspieler sind`} gerade online. Öffnet Wichtel-Dash, dann könnt ihr gemeinsam starten!` : '';
  el.hidden = !text;
  el.textContent = text;
}

async function startDash() {
  if (!finaleOpen()) return toast('Der Schlusssprint beginnt heute Abend. 🏁');
  closeSheet();
  try {
    const { openDash } = await import('./wichtel-dash.js');
    await openDash({
      best: myProfile()?.dashBest || 0,
      milestones: GAME.dashMilestones.map((score, i) => ({ score, done: !!app.state.found.items?.[`dash-${i + 1}`] })),
      onResult: dashResult,
      tune: GAME.dashTunes[app.key?.slice(-3)], // feste Melodie für einzelne Links
      net: app.net,
      onClose: render,
      onGoal: openZiel,
    });
  } catch (e) { console.error(e); toast('Das Rennen konnte nicht geladen werden. Versuch es nochmal.'); }
}

// Ergebnis eines Rennens: Rekord merken und für neu erreichte Stufen je ein Geschenk in den Sack legen.
// Jedes passt zu einem zufälligen anderen Wichtel. Zu welchem, muss der Spieler selbst herausfinden.
async function dashResult(score, { versus } = {}) {
  if (!versus && score > (myProfile()?.dashBest || 0)) {
    await app.store.touch(app.me, { dashBest: score });
    app.state.profiles[app.me] = { ...myProfile(), dashBest: score };
  }
  const others = WICHTEL.filter(w => w.id !== app.me && app.state.profiles[w.id]?.traits).sort(() => Math.random() - .5);
  const won = [];
  for (const [i, need] of GAME.dashMilestones.entries()) {
    const key = `dash-${i + 1}`;
    if (score < need || app.state.found.items?.[key]) continue;
    const giftId = pickFittingGift(others.length ? app.state.profiles[others[i % others.length].id] : null);
    if (await app.store.collect(app.me, key, giftId, 24)) won.push(GIFT_BY_ID[giftId]);
  }
  return won;
}

// ───────────────────────── Gäste: nur das Rennen ─────────────────────────
// Der Link ?gast führt an Anmeldung, Post, Türchen und Rangliste vorbei. Ein Gast schreibt nur seinen Rennstand.
function startGuest() {
  let id = null;
  try { id = localStorage.getItem('wichtel-gast'); } catch { /* egal */ }
  id ||= 'gast-' + Math.random().toString(36).slice(2, 10);
  try { localStorage.setItem('wichtel-gast', id); } catch { /* egal */ }
  app.guest = true;
  app.me = id;
  $('#app').onclick = e => { if (e.target.closest('[data-act="guestDash"]')) guestDash(); };
  renderGuest();
}

function renderGuest() {
  const open = finaleOpen();
  if (open) openNet();
  $('#app').innerHTML = `<div class="login"><div class="login-card">
    <h1 class="title">Wichtel-Dash</h1><p class="subtitle">Willkommen als Gast am Nordpol!</p>
    <div class="gnome-row">${WICHTEL.map(w => gnomeSvg(w, 56)).join('')}</div>
    ${open ? `<p>Fahr allein oder gegen alle, die gerade im Startraum sind. Als Gast sammelst du nur Ruhm: Der Wichtel-Wettkampf bleibt davon unberührt.</p>
      <p id="onlineHint" class="online" hidden></p><button class="btn" data-act="guestDash">🛷 Zum Startraum</button>`
    : feature('finale') && app.calendarDay === 24 ? `<p>Das Rennen startet heute um <b>${finaleTime()} Uhr</b>. Lass die Seite einfach offen!</p>` : '<p>Das Rennen ist noch nicht eröffnet. Schau später wieder vorbei!</p>'}
  </div><div id="toast" class="toast" hidden></div></div>`;
  showOnline();
}

async function guestDash() {
  let best = 0;
  try { best = Number(localStorage.getItem('wichtel-gast-rekord')) || 0; } catch { /* egal */ }
  try {
    const { openDash } = await import('./wichtel-dash.js');
    await openDash({
      best, net: app.net, onClose: renderGuest,
      onResult: async (score, { versus }) => {
        if (!versus && score > best) { best = score; try { localStorage.setItem('wichtel-gast-rekord', String(score)); } catch { /* egal */ } }
        return [];
      },
    });
  } catch (e) { console.error(e); toast('Das Rennen konnte nicht geladen werden. Versuch es nochmal.'); }
}

// ───────────────────────── Zielraum: Siegerehrung und „Wer war wer?“ ─────────────────────────
const finaleInfo = () => app.state.profiles?._finale || { names: [], revealed: false, map: null };

function openZiel() {
  if (!finaleOpen()) return toast('Der Zielraum öffnet heute Abend. 🏁');
  closeSheet();
  app.view = 'ziel';
  app.zielKey = null;
  app.whoDraft = { ...(app.state.found.wer || {}) };
  render();
  window.scrollTo(0, 0);
}

function renderZiel() {
  const info = finaleInfo(), P = app.state.profiles, wer = app.state.found.wer;
  // Nur neu zeichnen, wenn sich etwas Sichtbares geändert hat, sonst klappt eine offene Auswahl wieder zu
  const key = JSON.stringify([info, wer, WICHTEL.map(w => [P[w.id]?.points, P[w.id]?.dashBest])]);
  if (app.zielKey === key && $('.ziel')) return;
  app.zielKey = key;
  const map = info.revealed ? info.map || {} : {};
  const real = id => (map[id] ? `<div class="real-name">${esc(map[id].name)}</div>` : '');
  const list = podium(WICHTEL, P);
  const steps = [2, 1, 3].map(place => ({ place, who: list.filter(x => x.place === place) })).filter(x => x.who.length);
  const rest = list.filter(x => x.place > 3);
  const fastest = Math.max(0, ...WICHTEL.map(w => P[w.id]?.dashBest || 0));
  $('#main').innerHTML = `
    <section class="ziel">
      <div class="room-head"><button class="btn ghost" data-nav="calendar">← Kalender</button><button class="btn ghost" data-act="dash">🛷 Wichtel-Dash</button></div>
      <h1 class="title small">Der Zielraum</h1>
      <div class="podium">${steps.map(({ place, who }) => `
        <div class="podium-step p${place}">
          <div class="podium-who">${who.map(({ w }) => `<div>${gnomeSvg(w, place === 1 ? 84 : 66)}<b>${esc(w.name)}</b>${real(w.id)}</div>`).join('')}</div>
          <div class="podium-block"><span>${['🥇', '🥈', '🥉'][place - 1]}</span><b>${who[0].points} 👻</b></div>
        </div>`).join('')}</div>
      ${rest.length ? `<ol class="podium-rest">${rest.map(x => `<li><b>${x.place}.</b> ${gnomeSvg(x.w, 34)}<span>${esc(x.w.name)}${real(x.w.id)}</span><b>${x.points} 👻</b></li>`).join('')}</ol>` : ''}
      ${fastest ? `<p class="podium-note">🛷 Schnellster Schlitten: <b>${WICHTEL.filter(w => P[w.id]?.dashBest === fastest).map(w => esc(w.name)).join(' und ')}</b> mit ${fastest.toLocaleString('de-DE')} Punkten bei Wichtel-Dash</p>` : ''}
      ${info.revealed ? '' : '<p class="podium-note">Solange noch Pakete ungeöffnet sind, kann sich die Reihenfolge ändern.</p>'}
      <div class="who">${info.revealed ? whoResult(info, wer) : whoForm(info, wer)}</div>
    </section>`;
  const form = $('#whoForm');
  if (form) form.onchange = e => { app.whoDraft[e.target.name] = e.target.value; };
}

function whoForm(info, wer) {
  if (!info.names?.length) return '<h2>🎭 Wer war wer?</h2><p>Gleich darfst du raten. Die Spielleitung trägt noch die echten Namen ein.</p>';
  const others = WICHTEL.filter(w => w.id !== app.me);
  return `
    <h2>🎭 Wer war wer?</h2>
    <p>Welcher Mensch steckt hinter welchem Wichtel? Du kannst deinen Tipp ändern, bis die Spielleitung auflöst.</p>
    <form id="whoForm">${others.map(w => `
      <label class="who-row">${gnomeSvg(w, 48)}<b>${esc(w.name)}</b>
        <select name="${w.id}"><option value="">Wer ist das?</option>${info.names.map(n => `<option value="${esc(n.pid)}" ${app.whoDraft?.[w.id] === n.pid ? 'selected' : ''}>${esc(n.name)}</option>`).join('')}</select>
      </label>`).join('')}</form>
    <button class="btn" data-act="whoSave">${wer ? 'Tipp ändern' : 'Tipp abgeben'}</button>
    ${wer ? '<p>✅ Dein Tipp ist gespeichert.</p>' : ''}`;
}

function whoResult(info, wer) {
  const map = info.map || {}, name = pid => info.names.find(n => n.pid === pid)?.name;
  const { right, total } = whoSolved(wer, map, app.me);
  return `
    <h2>🎭 Das war wer!</h2>
    ${wer ? `<p>Du hast <b>${right} von ${total}</b> Wichteln enttarnt. ${right === total ? 'Meisterdetektiv! 🕵️' : right ? 'Gute Spürnase!' : 'Die anderen haben sich gut getarnt.'}</p>` : ''}
    <div class="who-list">${WICHTEL.map(w => {
      const hit = wer?.[w.id] && wer[w.id] === map[w.id]?.pid, guess = name(wer?.[w.id]);
      return `<div class="who-row">${gnomeSvg(w, 48)}<span><b>${esc(w.name)}</b>${w.id === app.me ? '<small>Das bist du</small>' : guess && map[w.id] ? `<small>${hit ? '✔ richtig getippt' : `✘ dein Tipp: ${esc(guess)}`}</small>` : ''}</span><strong>${map[w.id] ? esc(map[w.id].name) : 'bleibt geheim'}</strong></div>`;
    }).join('')}</div>`;
}

async function saveWho() {
  const names = new Set(finaleInfo().names.map(n => n.pid));
  const wer = Object.fromEntries(Object.entries(app.whoDraft || {}).filter(([, pid]) => names.has(pid)));
  if (!Object.keys(wer).length) return toast('Ordne mindestens einem Wichtel einen Namen zu. 🎭');
  if (doubleNames(wer).length) return toast('Ein Name kommt doppelt vor. Jeder Mensch steckt hinter genau einem Wichtel.');
  try { await app.store.saveWho(app.me, wer); toast('Tipp gespeichert! 🕵️'); }
  catch (e) { console.error(e); toast('Das hat nicht geklappt: ' + (e.code || e.message)); }
}

// Spielleitung: echte Namen je Link eintragen. Wie in der Übersicht steht dort nie, welcher Wichtel zu welchem Link gehört.
async function openNames() {
  if (!app.isAdmin) return;
  let map;
  try { map = await app.store.getFinale(); } catch (e) { return toast('Laden fehlgeschlagen: ' + (e.code || e.message)); }
  const demo = app.store.mode === 'demo';
  const rows = WICHTEL.map(w => ({ id: w.id, tag: demo ? w.name : app.state.profiles[w.id]?.linkTag, rnd: Math.random() }))
    .sort((a, b) => (a.tag && b.tag) ? a.tag.localeCompare(b.tag) : a.tag ? -1 : b.tag ? 1 : a.rnd - b.rnd);
  const lonely = rows.filter(r => !r.tag).length > 1; // mehrere unbekannte Links lassen sich nicht unterscheiden
  const { revealed } = finaleInfo();
  openSheet(`
    <h2>✍️ Echte Namen</h2>
    <p class="muted">Wem hast du welchen Link geschickt? Die Wichtel-Namen fehlen hier absichtlich, damit auch du mitraten kannst.</p>
    <form id="namesForm" class="design-form">
      ${rows.map((r, i) => `<label><b>${r.tag ? (demo ? `Demo: ${esc(r.tag)}` : `Link …${esc(r.tag)}`) : 'Link ?'}</b>
        <input name="n${i}" maxlength="40" autocomplete="off" value="${esc(map[r.id]?.name || '')}" ${!r.tag && lonely ? 'disabled placeholder="Dieser Link muss erst einmal geöffnet werden"' : 'placeholder="Vorname"'}></label>`).join('')}
      <button class="btn" type="submit" value="save">Namen speichern</button>
      ${revealed
        ? '<p class="ok">Die Auflösung ist für alle sichtbar.</p><button class="btn ghost dark" type="submit" value="hide">Auflösung wieder verbergen</button>'
        : '<button class="btn ghost dark" type="submit" value="reveal">🎭 Speichern und für alle auflösen</button>'}
    </form>`, 'namen');
  const form = $('#namesForm');
  form.onsubmit = async e => {
    e.preventDefault();
    const action = e.submitter?.value || 'save';
    const next = {};
    rows.forEach((r, i) => {
      const name = form[`n${i}`].value.trim();
      if (name) next[r.id] = { pid: map[r.id]?.pid || crypto.randomUUID().slice(0, 8), name };
    });
    const names = Object.values(next).map(x => x.name.toLowerCase());
    if (new Set(names).size !== names.length) return toast('Zwei Links haben denselben Namen. Ergänze zum Beispiel den ersten Buchstaben des Nachnamens.');
    if (action === 'reveal') {
      if (!names.length) return toast('Trage zuerst die Namen ein.');
      if (!confirm('Jetzt für alle auflösen, wer wer war? Danach kann niemand mehr tippen.')) return;
    }
    try {
      await app.store.saveFinale(next, action === 'reveal' || (action === 'save' && revealed));
      toast(action === 'reveal' ? '🎭 Aufgelöst! Alle sehen jetzt, wer wer war.' : action === 'hide' ? 'Die Auflösung ist wieder geheim.' : 'Namen gespeichert.');
      openNames();
    } catch (err) { console.error(err); toast('Speichern hat nicht geklappt: ' + (err.code || err.message)); }
  };
}

// ───────────────────────── Steckbrief ─────────────────────────
function openProfile(firstTime) {
  const traits = myProfile()?.traits || {};
  openSheet(`
    <h2>📝 Dein Steckbrief</h2>
    ${firstTime ? `<p>Willkommen am Nordpol, <b>${esc(W[app.me].name)}</b>! (Psst – das ist dein geheimer Wichtel-Name. Verrate ihn niemandem!) Bevor es losgeht: Erzähl den anderen Wichteln etwas über dich.
      Diese Angaben werden <b>nach und nach</b> in den täglichen Briefen verraten – und entscheiden, welche Geschenke zu dir passen.</p>` : '<p class="muted">Du kannst deinen Steckbrief jederzeit anpassen.</p>'}
    ${firstTime ? `<div class="story-box">${gnomeSvg(W[app.me], 54)}<p>${esc(W[app.me].story)}</p></div>` : ''}
    <form id="profileForm">
      ${TRAITS.map(t => `
        <fieldset>
          <legend>${t.label}</legend>
          <p class="muted">${t.question}</p>
          <div class="cat-grid">
            ${CATEGORIES[t.id].map(c => `<label class="cat"><input type="radio" name="${t.id}" value="${c.id}" ${traits[t.id]?.cat === c.id ? 'checked' : ''} required><span>${c.icon} ${esc(c.label)}</span></label>`).join('')}
          </div>
          <input type="text" name="${t.id}_text" maxlength="120" placeholder="Erzähl mehr (optional) …" value="${esc(traits[t.id]?.text || '')}">
        </fieldset>`).join('')}
      <button class="btn" type="submit">Steckbrief speichern</button>
    </form>`, 'profile');
  $('#profileForm').onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = {};
    for (const t of TRAITS) data[t.id] = { cat: fd.get(t.id), text: (fd.get(t.id + '_text') || '').trim() };
    try {
      await app.store.saveProfile(app.me, data);
      closeSheet();
      toast('Steckbrief gespeichert! 🎉');
    } catch (err) { console.error(err); toast('Speichern hat nicht geklappt.'); }
  };
}

// ───────────────────────── Toast ─────────────────────────
let toastTimer;
function toast(text) {
  const t = $('#toast');
  t.textContent = text; t.hidden = false;
  t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 3600);
}

boot();
