// Wichtel-Dash: North Pole Arcade – das 3D-Rennen für den Schlusssprint.
//
// Eigenständiges Modul mit eingebettetem CSS. Alle Modelle entstehen aus Three.js-Geometrien, alle Töne aus der
// Web Audio API. Nur Three.js selbst kommt von einem CDN (mit Ausweich-Adresse).
//
//   openDash({ best, milestones, onResult, onClose, onGoal, net, tune })
//     milestones  [{ score, done }]  Punktestufen, für die es ein Extra-Geschenk gibt
//     onResult    async (score, { versus }) => [{ icon, name }]  meldet das Ergebnis und liefert neu gewonnene Geschenke
//     tune        feste Melodie aus TUNES, sonst wechselt sie von Rennen zu Rennen
//     net         Startraum aus rennen-netz.js für Rennen gegeneinander (optional)
//
// Der Schlitten fährt in Streckenkoordinaten: s = Meter entlang der Strecke (läuft über Runden weiter),
// d = seitlicher Abstand von der Mitte (rechts positiv), a = Blickwinkel gegenüber der Strecke.

import { HALF, SECTIONS, RAINBOW_COLORS, RAIL, TRAIN, makeCourse, validCourse, clamp, lerp, seeded, canvasTexture, modelKit, buildModels, buildTrack, buildWorldScene } from './dash-strecke.js';

const THREE_URLS = [
  'https://unpkg.com/three@0.160.0/build/three.module.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js',
];

const WALL = HALF + 2.6;     // Schneewall
const V_MAX = 30, V_BOOST = 44, V_SNOW = 13;
const START_TIME = 60, GIFT_TIME = 2, LIVES = 3;
const BOOST_TIME = 1.5, BOOST_REFILL = 7, SAFE_TIME = 2.2;
const VIEW = 170;            // so weit voraus wird die Strecke bestückt
const STEP = 1 / 60;

// Rennen gegeneinander. Alle fahren unter Tarnnamen, damit niemand verrät, welcher Wichtel er ist.
const LAP_CHOICES = [1, 2, 3, 5], LAP_LIMIT = 120, // höchstens zwei Minuten je Runde
  V_STAR = 38, STAR_TIME = 5, BLIND_TIME = 3.2, THROW_TIME = 1.3, SEND_GAP = 1.15;
const JUMP_TIME = 1.25;
const BAND_GAP = 2.1;        // Abstand der Papageitaucher im Gänsemarsch
// Trefferzonen in Metern: längs und quer. Was hier steht, kostet ein Leben.
const HIT = { barrier: [1.5, 3.2], ball: [2.6, 2.2], nudel: [1.9, 4], fass: [2.1, 2], kaese: [2.2, 1.5], wasserball: [2, 2], skater: [1.8, 2.2], schaf: [1.8, 2.2], hund: [1.8, 2.2], moewe: [1.6, 2.6], kuh: [2.1, 2.8], feuer: [1.8, 2], boje: [1.8, 2] };
const LYING = ['barrier', 'ice', 'zapfen', 'geysir', 'einhorn', 'schmelz', 'feuer', 'boje', 'schanze'];
const V_ICE = 33, V_RAINBOW = 38;
const PLACE_POINTS = [1000, 600, 300];
const SKINS = [
  { name: 'Roter Racker', color: '#d3182c', dark: '#9c0f20' }, { name: 'Blauer Blitz', color: '#2f7fe0', dark: '#1c539c' },
  { name: 'Grüne Gurke', color: '#22a35a', dark: '#146b39' }, { name: 'Goldene Gans', color: '#f2b632', dark: '#a87812' },
  { name: 'Lila Lawine', color: '#a743d8', dark: '#6d2591' }, { name: 'Weiße Wucht', color: '#e8edf7', dark: '#a9b4cc' },
];
const ITEMS = {
  lebkuchen: { icon: '🍪', name: 'Lebkuchen-Attacke' }, nase: { icon: '🔴', name: 'Rudolf-Blendattacke' },
  punsch: { icon: '🍷', name: 'Punsch-Pfütze' }, stern: { icon: '🌟', name: 'Sternenschutz' },
};

let threePromise = null;
function loadThree() {
  threePromise ||= (async () => {
    let last;
    for (const url of THREE_URLS) {
      try { return await import(url); } catch (e) { last = e; }
    }
    throw last;
  })().catch(e => { threePromise = null; throw e; });
  return threePromise;
}

const pick = list => list[Math.floor(Math.random() * list.length)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => Math.round(n).toLocaleString('de-DE');


// ───────────────────────── Klang ─────────────────────────
// Alle Melodien sind gemeinfrei. Eine Note ist Tonname, Oktavzeichen (' höher, _ tiefer) und Länge in Vierteln,
// zum Beispiel g_.5; ohne Zahl ein Viertel, - ist eine Pause. up: Auftakt, bar: Viertel je Takt, bass: Grundton je Takt.
const DECK = 'g1.5 f.5 e d c d e c d.5 e.5 f.5 d.5 e1.5 d.5 c b_ c2 ', TANNE = 'g_.5 c.75 c.25 c d e.75 e.25 e1.5 e.5 d.5 e.5 f b_ d c -.5 ';
const FEE = "-.5 g.25 e.25 g.5 f#.5 d#.5 e.5 d.25 d.25 d.5 c#.25 c#.25 c#.5 c.25 c.25 c.5 b_.25 e.25 c.25 e.25 b_ ";
const TUNES = {
  jingle: { beat: .27, bar: 4, bass: 'c c c c f c d g c c c c f c g c', notes: 'e e e2 e e e2 e g c1.5 d.5 e4 f f f1.5 f.5 f e e e.5 e.5 e d d e d2 g2 e e e2 e e e2 e g c1.5 d.5 e4 f f f1.5 f.5 f e e e.5 e.5 g g f d c4' },
  halle: { beat: .29, bar: 4, bass: 'c c g c c c g c g c c g c c f c', notes: `${DECK}${DECK}d1.5 e.5 f d e1.5 f.5 g d e.5 f#.5 g a.5 b.5 c' b a g2 g1.5 f.5 e d c d e c a.5 a.5 a.5 a.5 g1.5 f.5 e d c2` },
  wunsch: { beat: .33, bar: 3, up: 1, bass: 'c f d g e a_ g c c g f g c g g c', notes: 'g_ c c.5 d.5 c.5 b_.5 a_ a_ a_ d d.5 e.5 d.5 c.5 b_ g_ g_ e e.5 f.5 e.5 d.5 c a_ g_.5 g_.5 a_ d b_ c2 g_ c c c b_2 b_ c b_ a_ g_2 d e d c g g_ g_.5 g_.5 a_ d b_ c2' },
  tanne: { beat: .4, bar: 3, up: .5, bass: 'c c g c c c g c c g g c c c g c', notes: `${TANNE}${TANNE}g.5 g.5 e.5 a1.5 g.5 g.5 f.5 f1.5 f.5 f.5 d.5 g1.5 f.5 f.5 e.5 e -.5 ${TANNE}` },
  // Tanz der Zuckerfee aus dem „Nussknacker“ (Tschaikowski, 1892), dazwischen gebrochene Akkorde als Überleitung
  nussknacker: { beat: .42, bar: 2, bell: true, bass: 'e e a_ b_ e e a_ b_ e b_ e_ b_ e e a_ b_', notes: `${FEE}${FEE}e.5 b.5 g.5 b.5 d#.5 b.5 f#.5 b.5 d.5 b.5 g#.5 b.5 c.5 a.5 f#.5 d#.5 ${FEE}` },
};
const STEPS = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
function readTune(name) {
  const { notes, bass, ...rest } = TUNES[name];
  const read = text => text.trim().split(/\s+/).map(x => {
    const [, key, sharp, oct, len] = /^([a-g-])(#?)(['_]?)([\d.]*)$/.exec(x);
    return [key === '-' ? null : STEPS[key] + (sharp ? 1 : 0) + (oct === "'" ? 12 : oct ? -12 : 0), Number(len) || 1];
  });
  const list = read(notes);
  return { up: 0, ...rest, notes: list, bass: read(bass).map(n => n[0]), length: list.reduce((sum, n) => sum + n[1], 0) };
}

function createAudio() {
  let ctx = null, master, music, timer = 0, next = 0, pos = 0;
  let muted = false;
  try { muted = localStorage.getItem('wichtel-dash-stumm') === '1'; } catch { /* egal */ }
  const hz = n => 523.25 * 2 ** (n / 12);

  function tone(freq, t, len, { type = 'square', vol = .1, to = freq, out = master } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to !== freq) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + len + .03);
  }
  function noise(t, len, vol, freq) {
    const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(master);
    s.start(t);
  }
  // Noten immer ein Stück im Voraus einplanen, damit die Melodie auch bei Rucklern im Takt bleibt
  let events = null, tune = null;
  function buildLoop(name) {
    tune = readTune(name);
    events = [];
    const { beat, bar, up, bell } = tune;
    let b = 0;
    for (const [n, l] of tune.notes) {
      if (n !== null) events.push([b, bell
        ? () => { const t = next + b0 * beat; tone(hz(n + 12), t, Math.max(.3, l * beat), { type: 'triangle', vol: .13, out: music }); tone(hz(n + 24), t, .16, { type: 'sine', vol: .05, out: music }); }
        : () => tone(hz(n), next + b0 * beat, l * beat * .9, { vol: .055, out: music })]);
      b += l;
    }
    tune.bass.forEach((n, i) => { for (let q = 0; q < bar; q += bar === 3 ? 1 : bar / 2) events.push([up + i * bar + q, () => tone(hz(n - 24 + (q ? 7 : 0)), next + b0 * beat, beat * (bell ? .6 : 1.5), { type: 'triangle', vol: q && bar === 3 ? .08 : .13, out: music })]); });
    for (let q = up; q < tune.length; q++) events.push([q, () => tone(3600, next + b0 * beat, .05, { type: 'triangle', vol: .02, out: music })]);
    events = events.filter(e => e[0] < tune.length).sort((x, y) => x[0] - y[0]);
  }
  let b0 = 0;
  function schedule() {
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime, loop = tune.length * tune.beat;
    if (next + loop < now) { next = now + .05; pos = 0; }
    for (;;) {
      if (pos >= events.length) { pos = 0; next += loop; }
      b0 = events[pos][0];
      const t = next + b0 * tune.beat;
      if (t > now + .35) break;
      if (t > now - .02) events[pos][1]();
      pos++;
    }
  }
  const safe = fn => (...a) => { try { if (ctx && ctx.state === 'running') fn(ctx.currentTime, ...a); } catch (e) { console.warn('Ton:', e); } };
  return {
    get muted() { return muted; },
    unlock() {
      try {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          ctx = new AC();
          master = ctx.createGain(); master.gain.value = muted ? 0 : .8; master.connect(ctx.destination);
          music = ctx.createGain(); music.connect(master);
        }
        ctx.resume?.().catch?.(() => {});
      } catch (e) { console.warn('Ton:', e); ctx = null; }
    },
    toggle() {
      muted = !muted;
      if (ctx) master.gain.value = muted ? 0 : .8;
      try { localStorage.setItem('wichtel-dash-stumm', muted ? '1' : '0'); } catch { /* egal */ }
      return muted;
    },
    startMusic(name) { if (!ctx) return; buildLoop(name); clearInterval(timer); next = ctx.currentTime + .1; pos = 0; music.gain.value = 1; timer = setInterval(schedule, 90); },
    stopMusic() { clearInterval(timer); if (music) music.gain.value = 0; },
    pause(on) { if (ctx) (on ? ctx.suspend() : ctx.resume()).catch(() => {}); },
    close() { clearInterval(timer); ctx?.close?.().catch?.(() => {}); ctx = null; },
    gift: safe(t => { tone(hz(7), t, .09); tone(hz(12), t + .07, .16); }),
    star: safe(t => [0, 4, 7, 12, 16].forEach((n, i) => tone(hz(n + 5), t + i * .055, .2, { vol: .11 }))),
    boost: safe(t => { tone(160, t, .6, { type: 'sawtooth', vol: .12, to: 900 }); noise(t, .6, .18, 2400); }),
    crash: safe(t => { tone(240, t, .4, { vol: .2, to: 45 }); noise(t, .35, .5, 900); }),
    slip: safe(t => tone(1100, t, .55, { type: 'sine', vol: .12, to: 320 })),
    band: safe(t => { [0, 4, 7, 4, 7, 12].forEach((n, i) => tone(hz(n), t + i * .12, .11, { vol: .09 })); for (let i = 0; i < 6; i++) noise(t + i * .12, .06, i % 2 ? .12 : .3, 500); }),
    horn: safe(t => { for (const f of [311, 370]) tone(f, t, .55, { type: 'sawtooth', vol: .07 }); }),
    beep: safe((t, high) => tone(hz(high ? 12 : 0), t, high ? .45 : .16, { vol: .12 })),
    over: safe(t => [7, 4, 0, -5].forEach((n, i) => tone(hz(n), t + i * .17, .26, { vol: .12 }))),
  };
}

// ───────────────────────── Oberfläche ─────────────────────────
const CSS = `
.wd { position: fixed; inset: 0; z-index: 90; background: #24307a; color: #fff; font-family: 'Nunito', system-ui, sans-serif; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: none; }
.wd canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.wd [hidden] { display: none !important; }
.wd-hud { position: absolute; z-index: 2; top: 0; left: 0; right: 0; display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; gap: 8px; padding: calc(10px + env(safe-area-inset-top)) 12px 0; pointer-events: none; text-shadow: 0 2px 0 #0a1238, 0 0 10px #0a1238aa; }
.wd-score { font-size: clamp(1.4rem, 5vw, 2.1rem); font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1.1; }
.wd-lives { font-size: 1.15rem; letter-spacing: 1px; margin-top: 2px; white-space: pre-line; }
.wd-mid { text-align: center; }
.wd-time { font-size: clamp(1.9rem, 7vw, 2.8rem); font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
.wd-time.low { color: #ff8b8b; animation: wd-beat .5s infinite alternate; }
@keyframes wd-beat { to { transform: scale(1.12); } }
.wd-boost { width: clamp(96px, 26vw, 180px); height: 12px; margin: 6px auto 0; border-radius: 9px; background: #0a1238aa; border: 2px solid #fff; overflow: hidden; }
.wd-boost i { display: block; height: 100%; background: #58b7ff; transform-origin: 0 50%; transform: scaleX(1); }
.wd-boost.full i { background: #ffd34d; }
.wd-tools { display: flex; justify-content: flex-end; gap: 8px; pointer-events: auto; }
.wd-tools button { width: 44px; height: 44px; border-radius: 50%; border: 0; background: #0a1238aa; color: #fff; font-size: 1.15rem; }
.wd-pop { position: absolute; left: 50%; top: 40%; transform: translateX(-50%); font-weight: 800; font-size: 1.6rem; pointer-events: none; text-shadow: 0 2px 0 #0a1238; animation: wd-pop .9s ease-out forwards; white-space: nowrap; }
@keyframes wd-pop { from { opacity: 1; } 60% { opacity: 1; } to { opacity: 0; transform: translate(-50%, -80px); } }
.wd-count { position: absolute; inset: 0; display: grid; place-items: center; font-size: 7rem; font-weight: 800; pointer-events: none; text-shadow: 0 6px 0 #0a1238; }
.wd-flash { position: absolute; inset: 0; background: #ff2b2b; opacity: 0; pointer-events: none; transition: opacity .35s; }
.wd-flash.on { opacity: .38; transition: none; }
.wd-steer { position: absolute; inset: 0; display: grid; grid-template-columns: 1fr 1fr; touch-action: none; }
.wd-steer span { display: flex; align-items: center; padding: 0 16px; font-size: 2.6rem; color: #fff; opacity: .28; pointer-events: none; }
.wd-steer span:last-child { justify-content: flex-end; }
.wd-steer span.on { opacity: .8; }
.wd-pad { position: absolute; left: 0; right: 0; bottom: calc(18px + env(safe-area-inset-bottom)); display: flex; justify-content: center; gap: 18px; pointer-events: none; }
.wd-blind { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(circle at 50% 46%, #fff 0, #ff6a6a 9%, #ff2020 30%, #d40000ee 62%, #a0000099 100%); }
.wd-room { border-radius: 14px; background: #1f7a4d; color: #fff; padding: 12px 14px; margin: 14px 0; }
.wd-room p { margin: 0 0 8px; }
.wd-room p:last-child { margin: 0; }
.wd-room button { border: 0; border-radius: 999px; padding: 12px 20px; background: #ffd34d; color: #2b1d12; font-weight: 800; }
.wd-picker { margin: 14px 0; }
.wd-picker p { margin: 0 0 8px; }
.wd-picks { display: grid; grid-template-columns: repeat(auto-fill, minmax(74px, 1fr)); gap: 6px; }
.wd .wd-picks button { border: 2px solid #2b1d1222; border-radius: 12px; background: #fff; color: #2b1d12; padding: 5px 3px; min-height: 58px; font-size: .72rem; font-weight: 700; line-height: 1.15; }
.wd .wd-picks i { display: block; font-style: normal; font-size: 1.25rem; }
.wd .wd-picks button[aria-pressed=true] { border-color: #c8102e; background: #ffe9ec; }
.wd .wd-picks button:disabled { opacity: .4; }
.wd-laps { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 0 0 12px; font-weight: 700; }
.wd-room .wd-laps button { width: 46px; height: 46px; padding: 0; background: #ffffff22; color: #fff; }
.wd-room .wd-laps button[aria-pressed=true] { background: #fff; color: #17573a; }
.wd-table { list-style: none; margin: 14px 0; padding: 0; text-align: left; }
.wd-table li { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 10px; font-weight: 700; }
.wd-table li.own { background: #efe3cf; }
.wd-table i { width: 18px; height: 18px; border-radius: 50%; border: 2px solid #0003; }
.wd-table span { flex: 1; }
.wd-pad button { width: 76px; height: 76px; border-radius: 22px; border: 2px solid #ffffff88; background: #0a123877; color: #fff; font-size: 1.7rem; font-weight: 800; pointer-events: auto; touch-action: none; padding: 0; }
.wd-pad button.on { background: #ffffff55; }
.wd-pad .wd-go { border-radius: 50%; border-color: #ffd34d; }
.wd-pad .wd-item.empty { opacity: .45; }
.wd-score small { font-size: .55em; }
.wd-panel { position: absolute; inset: 0; overflow-y: auto; display: flex; background: #0a123866; padding: 60px 14px 20px; touch-action: pan-y; }
.wd-card { margin: auto; width: min(460px, 100%); background: #fbf6ec; color: #2b1d12; border-radius: 22px; padding: 22px 20px; text-align: center; box-shadow: 0 14px 40px #0008; }
.wd-card h1 { margin: 0; font-family: 'Mountains of Christmas', serif; font-size: clamp(2.3rem, 11vw, 3.2rem); line-height: 1; color: #c8102e; }
.wd-card h2 { margin: 0 0 4px; font-size: 1.5rem; }
.wd-card p { margin: 10px 0; }
.wd-sub { font-weight: 800; color: #17573a; margin: 4px 0 12px !important; }
.wd-keys { display: grid; grid-template-columns: auto 1fr; gap: 6px 12px; text-align: left; margin: 14px 0; font-size: .95rem; }
.wd-keys b { white-space: nowrap; }
.wd-steps { display: flex; gap: 8px; margin: 14px 0; padding: 0; list-style: none; }
.wd-steps li { flex: 1; border-radius: 12px; background: #efe3cf; padding: 8px 4px; font-weight: 800; font-size: .92rem; }
.wd-steps li.done { background: #1f7a4d; color: #fff; }
.wd-steps span { display: block; font-size: 1.4rem; }
.wd-final { font-size: 3.2rem; font-weight: 800; line-height: 1.1; color: #c8102e; font-variant-numeric: tabular-nums; }
.wd-won { background: #fff; border-radius: 12px; padding: 10px 12px; margin: 8px 0; font-weight: 700; text-align: left; }
.wd-card button { font: inherit; cursor: pointer; }
.wd-main { border: 0; border-radius: 999px; padding: 14px 28px; font-weight: 800 !important; font-size: 1.15rem !important; color: #fff; background: linear-gradient(#e01b2e, #a90f25); box-shadow: 0 4px 0 #6d0816; }
.wd-main:active { transform: translateY(3px); box-shadow: 0 1px 0 #6d0816; }
.wd-more { display: block; margin: 14px auto 0; min-height: 44px; border: 0; background: none; color: #17573a; font-weight: 800 !important; text-decoration: underline; }
.wd button:focus-visible { outline: 3px solid #ffd34d; outline-offset: 2px; }
@media (min-width: 900px) { .wd-menu .wd-panel { background: none; } .wd-menu .wd-card { margin-right: 7vw; } }
@media (max-height: 460px) { .wd-panel { padding-top: 14px; } .wd-count { font-size: 5rem; } }
`;

let current = null;
/** Das gerade offene Rennen (für Tests), sonst null. */
export const currentRace = () => current;

export async function openDash({ best = 0, milestones = [], onResult = async () => [], onClose = () => {}, onGoal = null, net = null, tune = '' } = {}) {
  if (current) return current;
  if (!document.getElementById('wd-css')) {
    const st = document.createElement('style');
    st.id = 'wd-css'; st.textContent = CSS;
    document.head.appendChild(st);
  }
  const touch = !!window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
  const calm = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const root = document.createElement('div');
  root.className = 'wd';
  root.innerHTML = `
    <div class="wd-blind"></div><div class="wd-flash"></div>
    <div class="wd-steer" hidden><span>◀</span><span>▶</span></div>
    <div class="wd-hud">
      <div data-run hidden><div class="wd-score">0</div><div class="wd-lives" aria-label="Leben"></div></div><span data-idle></span>
      <div class="wd-mid"><div data-run hidden><div class="wd-time">60</div><div class="wd-boost full" title="Turbo"><i></i></div></div></div>
      <div class="wd-tools"><button data-wd="mute" aria-label="Ton an oder aus"></button><button data-wd="close" aria-label="Rennen verlassen">✕</button></div>
    </div>
    <div class="wd-count" hidden></div>
    <div class="wd-pad" hidden>
      <button data-key="item" class="wd-item empty" aria-label="Wunderkugel einsetzen" hidden></button>
      <button data-key="boost" class="wd-go" aria-label="Turbo">🚀</button>
    </div>
    <div class="wd-panel"><div class="wd-card"><p>🛷 Der Schlitten wird aus der Garage geholt …</p></div></div>`;
  document.body.appendChild(root);
  const overflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  const $ = s => root.querySelector(s);
  const audio = createAudio();
  const input = { left: false, right: false, up: false, down: false };
  const listeners = [];
  const on = (el, type, fn, opt) => { el.addEventListener(type, fn, opt); listeners.push(() => el.removeEventListener(type, fn, opt)); };
  let closed = false, choice = '', engine = null, frame = 0, unwatch = null;

  function close(goal = false) {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(frame);
    listeners.forEach(f => f());
    audio.stopMusic(); audio.close();
    unwatch?.(); net?.setPhase('');
    engine?.dispose();
    root.remove();
    document.documentElement.style.overflow = overflow;
    current = null;
    if (goal && onGoal) onGoal(); else onClose();
  }
  const showMute = () => { $('[data-wd=mute]').textContent = audio.muted ? '🔇' : '🔊'; };
  showMute();
  const panel = html => { $('.wd-panel').hidden = !html; if (html) $('.wd-card').innerHTML = html; };
  const ladder = () => (milestones.length ? `<ul class="wd-steps">${milestones.map(m => `<li class="${m.done ? 'done' : ''}"><span>${m.done ? '✔' : '🎁'}</span>${num(m.score)}</li>`).join('')}</ul>` : '');

  on(root, 'click', e => {
    const b = e.target.closest('[data-wd]');
    if (!b) return;
    const a = b.dataset.wd;
    if (a === 'mute') { audio.toggle(); showMute(); b.blur(); }
    else if (a === 'close') close();
    else if (a === 'goal') close(true);
    else if (a === 'start') start();
    else if (a === 'versus') inviteAll();
    else if (a === 'pick') { choice = b.dataset.n; net?.setPick(choice); showPicker(); }
    else if (a === 'laps') { laps = Number(b.dataset.n); showRoom(); }
    else if (a === 'menu') menu();
    else if (a === 'retry') { close(); }
    else if (a === 'resume') resume();
  });
  on(root, 'contextmenu', e => e.preventDefault());

  current = { get state() { return engine?.G; }, close, root };

  let T;
  try { T = await loadThree(); } catch (e) {
    console.warn('Three.js:', e);
    if (!closed) panel('<h2>Kein Schnee auf der Strecke</h2><p>Die 3D-Grafik ließ sich nicht laden. Prüfe deine Internetverbindung und öffne das Rennen noch einmal.</p><button class="wd-main" data-wd="retry">Zurück</button>');
    return current;
  }
  if (closed) return null;
  try { engine = createEngine(T, root, { course: makeCourse(), touch, calm, input, audio, hud: createHud(), onOver: finish, send: race => net?.send({ race }) }); } catch (e) {
    console.warn('WebGL:', e);
    panel('<h2>Hier rollt kein Schlitten</h2><p>Dieser Browser kann keine 3D-Grafik anzeigen. Versuche es mit Chrome, Safari oder Firefox in einer aktuellen Version.</p><button class="wd-main" data-wd="retry">Zurück</button>');
    return current;
  }
  Object.defineProperty(current, 'song', { get: () => song });
  Object.assign(current, { engine, step: engine.step, render: engine.render, start, set auto(v) { auto = v; } });

  function createHud() {
    const el = { score: $('.wd-score'), lives: $('.wd-lives'), time: $('.wd-time'), boost: $('.wd-boost'), bar: $('.wd-boost i'), count: $('.wd-count'), flash: $('.wd-flash'), blind: $('.wd-blind'), item: $('.wd-item') };
    const old = {};
    const set = (k, v, fn) => { if (old[k] !== v) { old[k] = v; fn(v); } };
    return {
      update(G) {
        if (G.versus) {
          set('score', `<b>${G.place}.</b> <small>von ${G.rivals.length + 1}</small>`, v => { el.score.innerHTML = v; });
          set('lives', `Runde ${clamp(Math.floor(G.s / G.lap) + 1, 1, G.laps)}/${G.laps}\n🎁 ${num(G.score)}`, v => { el.lives.textContent = v; });
        } else {
          set('score', num(G.score), v => { el.score.textContent = v; });
          set('lives', '❤️'.repeat(G.lives) + '🖤'.repeat(LIVES - G.lives), v => { el.lives.textContent = v; });
        }
        set('item', !G.versus ? null : G.roll > 0 ? Object.values(ITEMS)[Math.floor(G.roll * 12) % 4].icon : G.item ? ITEMS[G.item].icon : '', v => {
          el.item.hidden = v === null; el.item.textContent = v || '·'; el.item.classList.toggle('empty', !v);
          $('.wd-pad').hidden = G.mode === 'over' || (!touch && v === null);
        });
        set('blind', Math.round(clamp(G.blind / .7, 0, 1) * 18) / 20, v => { el.blind.style.opacity = v; });
        const t = G.versus ? Math.floor(G.clock) : Math.ceil(G.time);
        set('time', t, v => { el.time.textContent = v; });
        set('low', !G.versus && t <= 10, v => el.time.classList.toggle('low', v));
        set('bar', Math.round(G.energy * 50), v => { el.bar.style.transform = `scaleX(${v / 50})`; });
        set('full', G.energy >= 1, v => el.boost.classList.toggle('full', v));
        const c = G.mode === 'count' ? Math.ceil(G.count) : G.mode === 'run' && G.age < .7 ? 'LOS!' : '';
        set('count', c, v => { el.count.hidden = !v; el.count.textContent = v; if (v) audio.beep(v === 'LOS!'); });
      },
      pop(text, color) {
        const p = document.createElement('div');
        p.className = 'wd-pop'; p.textContent = text; p.style.color = color; p.style.marginLeft = `${Math.random() * 80 - 40}px`;
        root.appendChild(p);
        setTimeout(() => p.remove(), 900);
      },
      flash() { el.flash.classList.add('on'); setTimeout(() => el.flash.classList.remove('on'), 60); },
    };
  }

  // ── Startraum ──
  let raced = false;
  // Jedes Rennen hat eine andere Melodie als das vorige, außer es ist eine feste vorgegeben
  let song = '';
  const nextSong = () => (Object.hasOwn(TUNES, tune) ? tune : pick(Object.keys(TUNES).filter(n => n !== song)));
  let laps = 2; // es gilt die Wahl dessen, der startet
  const known = new Set((net?.peers() || []).map(p => p.start?.id).filter(Boolean)); // alte Startsignale überhören
  const waiting = () => !closed && engine && ['menu', 'over'].includes(engine.G.mode);
  // Jeder wünscht sich einen Abschnitt; was schon ein anderer gewählt hat, ist vergeben
  function showPicker() {
    const el = $('[data-picker]');
    if (!el) return;
    const taken = net ? net.room().map(p => p.pick).filter(Boolean) : [], total = Math.max(4, Math.min(SKINS.length, (net?.room().length || 0) + 1));
    if (taken.includes(choice) && net.room().some(p => p.pick === choice && p.id < net.me)) { choice = ''; net.setPick(''); }
    const button = (n, icon, name) => `<button data-wd="pick" data-n="${n}" aria-pressed="${n === choice}" ${n && n !== choice && taken.includes(n) ? 'disabled' : ''}><i>${icon}</i>${name}</button>`;
    const html = `<p><b>Wähle deinen Abschnitt</b><br>Die Strecke hat ${total} Abschnitte, der Rest wird ausgelost.</p><div class="wd-picks">${button('', '🎲', 'Zufall')}${Object.entries(SECTIONS).map(([n, x]) => button(n, x.icon, x.name)).join('')}</div>`;
    if (el.dataset.was !== html) { el.dataset.was = html; el.innerHTML = html; }
  }
  function roomHtml() {
    if (!net) return '';
    if (!net.room().length && net.outdated()) return '<p>🔄 Ein Mitspieler hat noch eine ältere Fassung offen. Er muss die Seite neu laden, dann könnt ihr gemeinsam starten.</p>';
    const here = net.room().length, on = net.online().length - here;
    const bots = net.room().some(p => p.bot);
    if (here) return `<p>${bots ? `🧪 Demo: Im Startraum warten ${here} Übungswichtel.` : here === 1 ? '🟢 Ein Mitspieler ist mit dir im Startraum!' : `🟢 ${here} Mitspieler sind mit dir im Startraum!`}</p><div class="wd-laps" role="group" aria-label="Rundenzahl"><span>Runden</span>${LAP_CHOICES.map(n => `<button data-wd="laps" data-n="${n}" aria-pressed="${n === laps}">${n}</button>`).join('')}</div><button data-wd="versus">Gemeinsam starten</button>`;
    if (on > 0) return `<p>🟢 ${on === 1 ? 'Ein Mitspieler ist' : `${on} Mitspieler sind`} gerade online. Sobald jemand Wichtel-Dash öffnet, könnt ihr gemeinsam starten.</p>`;
    return '';
  }
  function showRoom() {
    showPicker();
    const solo = root.classList.contains('wd-menu') && $('.wd-main[data-wd=start]');
    if (solo) solo.textContent = net?.room().length ? 'Allein fahren' : 'Spiel starten';
    const el = $('[data-room]');
    if (!el) return;
    const html = roomHtml();
    if (el.dataset.was !== html) { el.dataset.was = html; el.innerHTML = html; el.hidden = !html; }
  }
  function inviteAll() {
    const others = net.room().slice(0, SKINS.length - 1);
    if (!others.length || !waiting()) return;
    const skins = SKINS.map((_, i) => i).sort(() => Math.random() - .5);
    const who = [{ id: net.me }, ...others.map(p => ({ id: p.id, ...(p.bot ? { bot: true } : {}) }))].sort(() => Math.random() - .5).map((p, i) => ({ ...p, skin: skins[i] }));
    const signal = { id: Math.random().toString(36).slice(2, 10), seed: Math.floor(Math.random() * 1e9), laps, who, course: makeCourse([choice, ...others.map(p => p.pick)], who.length) };
    known.add(signal.id);
    net.send({ start: signal, race: null });
    startVersus(signal, 4);
  }
  function startVersus(signal, count) {
    net.setPhase('rennen');
    begin();
    engine.reset({ ...signal, me: net.me, count });
  }
  unwatch = net?.onChange(() => {
    if (closed) return;
    showRoom();
    for (const p of net.peers()) {
      const s = p.start;
      if (s?.id && !known.has(s.id)) {
        known.add(s.id);
        // Haben zwei gleichzeitig gestartet, gilt überall das Signal mit der kleineren Kennung.
        const G = engine.G, clash = G.mode === 'count' && G.versus && s.id < G.versus.id;
        if (validCourse(s.course) && s.who?.some(w => w.id === net.me) && (waiting() || clash)) startVersus(s, 3.6);
      }
      if (p.race) engine.receive(p.id, p.race);
    }
    if (engine.G.mode === 'over' && engine.G.versus) showTable();
  });
  function tableHtml() {
    return `<ol class="wd-table">${engine.standings().map((x, i) => `<li class="${x.me ? 'own' : ''}"><b>${i + 1}.</b><i style="background:${SKINS[x.skin].color}"></i><span>${SKINS[x.skin].name}${x.me ? ' (du)' : ''}</span><b>${x.done ? `${x.done.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s` : x.lost ? 'ausgestiegen' : 'fährt noch'}</b></li>`).join('')}</ol>`;
  }
  function showTable() { const el = $('[data-table]'); if (el) el.innerHTML = tableHtml(); }

  function menu() {
    net?.setPhase('raum');
    root.classList.add('wd-menu');
    panel(`
      <h1>Wichtel-Dash</h1><p class="wd-sub">North Pole Arcade</p>
      <p>Sammle auf der Strecke Geschenke und Sterne und weiche allem aus, was rollt oder ein Geweih hat.</p>
      <div class="wd-picker" data-picker></div>
      <button class="wd-main" data-wd="start">Spiel starten</button>
      <div class="wd-room" data-room hidden></div>
      <div class="wd-keys">${touch
        ? '<b>◀ ▶</b><span>Links oder rechts auf den Bildschirm drücken, Gas gibt der Schlitten selbst</span><b>◀ + ▶</b><span>Beide Seiten drücken: bremsen</span><b>🚀</b><span>Turbo, sobald die Leiste gelb ist</span>'
        : '<b>← → / A D</b><span>Lenken</span><b>↑ ↓ / W S</b><span>Gas geben, bremsen</span><b>Leertaste</b><span>Turbo, sobald die Leiste gelb ist</span>'}
        <b>🎁 100</b><span>Geschenk, bringt 2 Sekunden</span><b>⭐ 500</b><span>Stern, füllt den Turbo</span>
        ${net ? `<b>❓</b><span>Nur gemeinsam: Wunderkugel mit Lebkuchen, Rudolf-Nase, Punsch oder Sternenschutz${touch ? '' : ', einsetzen mit E'}</span>` : ''}</div>
      ${milestones.length ? `<p>Für jede Punktestufe kommt ein Extra-Geschenk in deinen Sack:</p>${ladder()}` : ''}
      ${best ? `<p>Dein Rekord: <b>${num(best)}</b></p>` : ''}`);
    showRoom();
  }
  function start() {
    net?.setPhase('');
    begin();
    // Die erste Fahrt nutzt die schon gebaute Strecke, wenn der Wunsch darauf vorkommt
    const same = engine.G.mode === 'menu' && !raced && (!choice || engine.track.course.includes(choice));
    raced = true;
    engine.reset(null, same ? engine.track.course : makeCourse([choice]));
  }
  function begin() {
    document.activeElement?.blur?.();
    panel('');
    root.classList.remove('wd-menu');
    audio.unlock(); audio.pause(false); audio.startMusic(song = nextSong());
    root.querySelectorAll('[data-run]').forEach(e => { e.hidden = false; });
    $('[data-idle]').hidden = true;
    $('.wd-pad').hidden = !touch;
    $('.wd-steer').hidden = !touch;
    Object.keys(input).forEach(k => { input[k] = false; });
  }
  async function finish(G) {
    audio.stopMusic(); audio.over();
    $('.wd-pad').hidden = true; $('.wd-steer').hidden = true; $('.wd-blind').style.opacity = 0;
    const versus = !!G.versus, score = G.score, record = !versus && score > best;
    if (!versus) best = Math.max(best, score);
    net?.setPhase('raum');
    const why = G.lives <= 0 ? 'Der Schlitten braucht eine Pause.' : 'Die Zeit ist um.';
    const view = (extra, ready) => { panel(versus ? `
      <h2>${G.done ? `Ziel! Platz ${G.place}` : 'Rennen beendet'}</h2><div data-table>${tableHtml()}</div>
      <p><b>${num(score)} Punkte</b>${G.bonus ? `, davon ${num(G.bonus)} für deinen Platz` : ''}</p>
      ${extra}${ladder()}
      <button class="wd-main" data-wd="menu" ${ready ? '' : 'disabled'}>Zurück in den Startraum</button>
      ${onGoal ? '<button class="wd-more" data-wd="goal">Weiter in den Zielraum</button>' : ''}` : `
      <h2>Game Over</h2><p>${why}</p>
      <div class="wd-final">${num(score)}</div><p>${record && score ? '<b>Neuer Rekord!</b>' : `Dein Rekord: <b>${num(best)}</b>`}</p>
      ${extra}${ladder()}
      <button class="wd-main" data-wd="start" ${ready ? '' : 'disabled'}>Nochmal spielen</button>
      <div class="wd-room" data-room hidden></div>
      <div class="wd-picker" data-picker></div>
      ${onGoal ? '<button class="wd-more" data-wd="goal">Weiter in den Zielraum</button>' : ''}`); showRoom(); };
    view('<p>Der Nordpol zählt nach …</p>', false);
    let extra = '';
    try {
      const won = await onResult(score, { versus });
      milestones.forEach(m => { if (score >= m.score) m.done = true; });
      extra = won.length ? `<p><b>Neu in deinem Sack:</b></p>${won.map(g => `<div class="wd-won">${esc(g.icon)} ${esc(g.name)}</div>`).join('')}` : '';
    } catch (e) {
      console.warn('Ergebnis:', e);
      extra = '<p><b>Dein Ergebnis konnte nicht gespeichert werden.</b> Prüfe deine Internetverbindung und fahr noch eine Runde.</p>';
    }
    if (!closed && engine.G.mode === 'over') view(extra, true); // vielleicht läuft schon das nächste gemeinsame Rennen
  }
  function pause() {
    if (!engine.pause()) return;
    audio.pause(true);
    panel('<h2>Pause</h2><p>Die Rentiere scharren schon mit den Hufen.</p><button class="wd-main" data-wd="resume">Weiterfahren</button>');
  }
  function resume() { panel(''); audio.pause(false); document.activeElement?.blur?.(); engine.resume(); last = 0; }

  // ── Eingabe ──
  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'boost', KeyE: 'item' };
  const press = { boost: () => engine.boost(), item: () => engine.useItem() };
  on(window, 'keydown', e => {
    if (e.code === 'Escape') { if (engine.G.mode === 'pause') resume(); else pause(); return; }
    const k = KEYS[e.code];
    if (!k || !engine.active()) return;
    e.preventDefault();
    if (press[k]) { if (!e.repeat) press[k](); } else input[k] = true;
  });
  on(window, 'keyup', e => { const k = KEYS[e.code]; if (k && !press[k]) input[k] = false; });
  root.querySelectorAll('[data-key]').forEach(b => {
    const k = b.dataset.key;
    on(b, 'pointerdown', e => { e.preventDefault(); b.classList.add('on'); press[k](); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => on(b, t, () => b.classList.remove('on')));
  });
  // Lenken mit der linken und rechten Bildschirmhälfte, beide zusammen bremsen
  const fingers = new Map(), steer = $('.wd-steer');
  const steerNow = () => {
    const sides = [...fingers.values()], l = sides.includes('left'), r = sides.includes('right');
    input.left = l && !r; input.right = r && !l; input.down = l && r;
    steer.children[0].classList.toggle('on', l); steer.children[1].classList.toggle('on', r);
  };
  const touchAt = e => { fingers.set(e.pointerId, e.clientX < window.innerWidth / 2 ? 'left' : 'right'); steerNow(); };
  on(steer, 'pointerdown', e => { e.preventDefault(); try { steer.setPointerCapture(e.pointerId); } catch { /* egal */ } touchAt(e); });
  on(steer, 'pointermove', e => { if (fingers.has(e.pointerId)) touchAt(e); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => on(steer, t, e => { fingers.delete(e.pointerId); steerNow(); }));
  on(window, 'blur', () => { fingers.clear(); Object.keys(input).forEach(k => { input[k] = false; }); });
  on(document, 'visibilitychange', () => { if (document.hidden) pause(); });
  on(window, 'resize', engine.resize);
  on(engine.canvas, 'webglcontextlost', e => { e.preventDefault(); engine.stop(); });

  // ── Bildschleife ──
  let last = 0, auto = true, slow = 0;
  function loop(now) {
    if (closed) return;
    frame = requestAnimationFrame(loop);
    if (!auto) return;
    const dt = last ? Math.min((now - last) / 1000, .1) : STEP;
    last = now;
    // Schwache Geräte: Auflösung senken, wenn die Bildrate länger unter etwa 40 Bilder fällt
    slow = clamp(slow + (dt > .025 ? 1 : -.5), 0, 60);
    if (slow >= 60) { slow = 0; engine.lowerQuality(); }
    engine.step(dt);
    engine.render();
  }
  menu();
  frame = requestAnimationFrame(loop);
  return current;
}

// ───────────────────────── Rennen ─────────────────────────
function createEngine(T, root, { course, touch, calm, input, audio, hud, onOver, send }) {
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  let ratio = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(ratio);
  const canvas = renderer.domElement;
  root.prepend(canvas);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(62, 1, .3, 900);
  const kit = modelKit(T), models = buildModels(T, kit);
  // Strecke und Landschaft wechseln mit der Auswahl der Abschnitte
  let track, world;
  function setCourse(course) {
    if (track && track.course.join() === course.join()) return;
    world?.dispose();
    track = buildTrack(T, course);
    world = buildWorldScene(T, scene, track, kit, models);
  }
  setCourse(course);

  // Weicher Schatten unter allem, was sich bewegt
  const shadowMat = new T.MeshBasicMaterial({ color: '#1b2a5c', transparent: true, opacity: .32, depthWrite: false });
  const shadowGeo = new T.CircleGeometry(1, 16); shadowGeo.rotateX(-Math.PI / 2);
  const shadow = (rx, rz) => { const m = new T.Mesh(shadowGeo, shadowMat); m.scale.set(rx, 1, rz); m.position.y = .06; return m; };

  // Dreht ein Objekt in Fahrtrichtung und kippt es mit der Steigung
  const UP = new T.Vector3(0, 1, 0), axis = new T.Vector3(), tilt = new T.Quaternion();
  const orient = (m, yaw, q) => { axis.set(-Math.cos(q.h), 0, Math.sin(q.h)); m.quaternion.setFromAxisAngle(UP, yaw).premultiply(tilt.setFromAxisAngle(axis, Math.atan(q.up))); };

  const kart = new T.Group(), body = new T.Group();
  const sledGeo = SKINS.map(s => models.sled(s.color, s.dark)), gnomeGeo = SKINS.map((s, i) => models.gnome(i ? s.color : '#e01b2e'));
  const gnome = new T.Mesh(gnomeGeo[0], kit.mat), sled = new T.Mesh(sledGeo[0], kit.mat);
  gnome.position.set(0, -.05, -.3);
  body.add(sled, gnome);
  kart.add(body, shadow(1.3, 1.9));
  scene.add(kart);

  // ── Dinge auf der Strecke (wiederverwendet statt neu erzeugt) ──
  const starMat = new T.MeshLambertMaterial({ color: '#ffc21a', emissive: '#d98200', emissiveIntensity: .75, flatShading: true });
  const iceMat = new T.MeshLambertMaterial({ color: '#d6fbff', emissive: '#3fb6dd', emissiveIntensity: .45, transparent: true, opacity: .85, polygonOffset: true, polygonOffsetFactor: -2 });
  const iceGeo = new T.CircleGeometry(1, 11); iceGeo.rotateX(-Math.PI / 2);
  const flat = (w, h, tex, opt) => { const g = new T.PlaneGeometry(w, h); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI); return [g, new T.MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, ...opt })]; };
  const [padGeo, padMat] = flat(4.4, 6, canvasTexture(T, 128, 176, (g, w, h) => {
    g.fillStyle = '#e0651acc'; g.beginPath(); g.roundRect(0, 0, w, h, 18); g.fill();
    g.strokeStyle = '#ffe27a'; g.lineWidth = 16; g.lineJoin = 'round';
    for (const y of [30, 80, 130]) { g.beginPath(); g.moveTo(24, y + 26); g.lineTo(w / 2, y - 12); g.lineTo(w - 24, y + 26); g.stroke(); }
  }));
  const [punchGeo, punchMat] = flat(4.6, 4.6, canvasTexture(T, 128, 128, g => {
    g.fillStyle = '#8e1238ee'; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, r = 52 + 8 * Math.sin(a * 5); g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.fill();
    for (const [x, y] of [[44, 50], [82, 74]]) { g.fillStyle = '#ff9d2e'; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.strokeStyle = '#ffe2b0'; g.lineWidth = 3; g.stroke(); }
  }));
  const kugelGeo = new T.SphereGeometry(1.05, 14, 10), kugelMat = new T.MeshLambertMaterial({ emissive: '#5a2a90', emissiveIntensity: .5, map: canvasTexture(T, 256, 128, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, w, 0); ['#ff4d8d', '#ffb01a', '#38c98a', '#4a9dff', '#ff4d8d'].forEach((c, i) => l.addColorStop(i / 4, c));
    g.fillStyle = l; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '900 78px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const x of [.125, .375, .625, .875]) g.fillText('?', x * w, h / 2 + 4);
  }) });
  const ventMat = new T.MeshBasicMaterial({ color: '#7fe9f5', transparent: true, opacity: .9, polygonOffset: true, polygonOffsetFactor: -2 });
  const meltMat = new T.MeshLambertMaterial({ color: '#ffd23f', emissive: '#c98a10', emissiveIntensity: .4, polygonOffset: true, polygonOffsetFactor: -2 });
  const walker = (geo, size, rx, rz) => { const g = new T.Group(), m = new T.Mesh(geo, kit.mat); m.scale.setScalar(size); g.add(m, shadow(rx, rz)); g.userData.trot = m; return g; };
  const make = {
    kugel() { const g = new T.Group(), m = new T.Mesh(kugelGeo, kugelMat); g.add(m, shadow(.9, .9)); g.userData.spin = m; return g; },
    pad() { const g = new T.Group(), m = new T.Mesh(padGeo, padMat); m.position.y = .055; g.add(m); return g; },
    punsch() { const g = new T.Group(), m = new T.Mesh(punchGeo, punchMat); m.position.y = .055; g.add(m); return g; },
    gift() { const g = new T.Group(), m = new T.Mesh(pick(models.presents), kit.mat); g.add(m, shadow(.9, .9)); g.userData.spin = m; return g; },
    star() { const g = new T.Group(), m = new T.Mesh(models.star, starMat); g.add(m, shadow(.9, .5)); g.userData.spin = m; return g; },
    deer() {
      const g = new T.Group(), b = new T.Group(), legs = [];
      b.add(new T.Mesh(models.deer, kit.mat), new T.Mesh(models.nose, kit.glow));
      for (const [x, z] of [[-.32, .72], [.32, .72], [-.32, -.72], [.32, -.72]]) { const l = new T.Mesh(models.leg, kit.mat); l.position.set(x, 1.05, z); b.add(l); legs.push(l); }
      g.add(b, shadow(.9, 1.6));
      Object.assign(g.userData, { body: b, legs });
      return g;
    },
    ball() { const g = new T.Group(), m = new T.Mesh(models.snowball, kit.mat); m.position.y = 1.65; g.add(m, shadow(1.7, 1.7)); g.userData.roll = m; return g; },
    barrier() { const g = new T.Group(); g.add(new T.Mesh(models.barrier, kit.mat), shadow(2.8, .6)); return g; },
    zapfen() { const g = new T.Group(), m = new T.Mesh(models.icicle, kit.mat), ring = shadow(1.9, 1.9); g.add(m, ring); Object.assign(g.userData, { drop: m, ring }); return g; },
    geysir() { const g = new T.Group(), hole = new T.Mesh(iceGeo, ventMat), jet = new T.Mesh(models.column, models.steamMat); hole.scale.set(2.3, 1, 2.3); hole.position.y = .05; g.add(hole, jet); g.userData.jet = jet; return g; },
    skater() { const g = new T.Group(), m = new T.Mesh(models.folk('#d3182c', '#2f7fe0', true), kit.mat); m.scale.setScalar(1.25); g.add(m, shadow(.8, .8)); g.userData.twirl = m; return g; },
    schaf() { const g = new T.Group(), m = new T.Mesh(models.sheep, kit.mat); m.scale.setScalar(1.15); g.add(m, shadow(.9, 1.3)); g.userData.trot = m; return g; },
    metro() {
      const g = new T.Group(), cars = Array.from({ length: TRAIN.cars }, () => { const c = new T.Group(); c.add(new T.Mesh(models.wagon.solid, kit.mat), new T.Mesh(models.wagon.light, kit.glow)); g.add(c); return c; });
      const beam = new T.Sprite(new T.SpriteMaterial({ map: models.spark, color: '#fff3c0', transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
      beam.position.set(0, 1.3, 4.6); beam.scale.setScalar(7); cars[0].add(beam);
      g.userData.cars = cars;
      return g;
    },
    fass() { const g = new T.Group(), m = new T.Mesh(models.barrel, kit.mat); m.position.y = 1.2; g.add(m, shadow(1.4, 1.3)); g.userData.wheel = m; return g; },
    nudel() { const g = new T.Group(), m = new T.Mesh(models.pin, kit.mat); m.position.y = 1; g.add(m, shadow(3.6, 1.1)); g.userData.wheel = m; return g; },
    kaese() { const g = new T.Group(), m = new T.Mesh(models.cheese, kit.mat); m.position.y = 1.6; g.add(m, shadow(.9, 1.6)); g.userData.wheel = m; return g; },
    wasserball() { const g = new T.Group(), m = new T.Mesh(models.beachball, kit.mat); m.position.y = 1.35; g.add(m, shadow(1.3, 1.3)); g.userData.wheel = m; return g; },
    schmelz() { const g = new T.Group(), m = new T.Mesh(iceGeo, meltMat); m.scale.set(3, 1, 3.8); m.position.y = .05; g.add(m); return g; },
    einhorn() { const g = new T.Group(), m = new T.Mesh(models.unicorn, kit.mat), ring = shadow(1.9, 1.9); g.add(m, ring); Object.assign(g.userData, { drop: m, ring }); return g; },
    hund: () => walker(models.dog, 1.25, .8, 1.4), kuh: () => walker(models.cow, 1.1, 1.3, 2.1), moewe: () => walker(models.gull, 1.1, 1.4, .8),
    feuer() { const g = new T.Group(); g.add(new T.Mesh(models.fire.solid, kit.mat), new T.Mesh(models.fire.light, kit.glow), shadow(1.5, 1.5)); g.scale.setScalar(1.15); return g; },
    boje() { const g = new T.Group(); g.add(new T.Mesh(models.buoy, kit.mat), shadow(1.5, 1.5)); return g; },
    reifen() { const g = new T.Group(); g.add(new T.Mesh(models.hoop, kit.glow)); return g; },
    schanze() { const g = new T.Group(); g.add(new T.Mesh(models.ramp, kit.mat)); return g; },
    band() { const g = new T.Group(), birds = models.band.map(({ bird, tool }, i) => { const b = new T.Group(); b.add(new T.Mesh(bird, kit.mat), new T.Mesh(tool, kit.mat), shadow(.7, .8)); b.position.z = -i * BAND_GAP; b.scale.setScalar(1.15); g.add(b); return b; }); g.userData.birds = birds; return g; },
    welle() { const g = new T.Group(), m = new T.Mesh(models.wave, kit.mat); g.add(m); g.userData.surf = m; return g; },
    ice() { const g = new T.Group(), m = new T.Mesh(iceGeo, iceMat); m.scale.set(3, 1, 4.4); m.position.y = .05; g.add(m); return g; },
  };
  const pools = {}, items = [];
  function spawn(type, s, d, extra = {}) {
    const mesh = (pools[type] ||= []).pop() || make[type]();
    mesh.visible = true;
    if (!mesh.parent) scene.add(mesh);
    const it = { type, s, d, vs: 0, vd: 0, t: Math.random() * 6, mesh, ...extra };
    items.push(it);
    return it;
  }
  function recycle(i) { const it = items[i]; it.mesh.visible = false; (pools[it.type] ||= []).push(it.mesh); items.splice(i, 1); }

  // ── Schneeflocken und Funken ──
  const points = (n, size, color, additive) => {
    const g = new T.BufferGeometry(), a = new Float32Array(n * 3);
    g.setAttribute('position', new T.BufferAttribute(a, 3));
    const m = new T.PointsMaterial({ size, map: models.spark, color, transparent: true, depthWrite: false, fog: false, ...(additive ? { vertexColors: true, blending: T.AdditiveBlending } : {}) });
    const p = new T.Points(g, m);
    p.frustumCulled = false;
    scene.add(p);
    return { a, g, m };
  };
  const FLAKES = 900, BOX = 60;
  const snow = points(FLAKES, .42, '#ffffff');
  for (let i = 0; i < FLAKES * 3; i++) snow.a[i] = Math.random() * BOX;
  const SPARKS = 160, sparks = points(SPARKS, .9, '#ffffff', true);
  const sparkCol = new Float32Array(SPARKS * 3);
  sparks.g.setAttribute('color', new T.BufferAttribute(sparkCol, 3));
  const sparkState = Array.from({ length: SPARKS }, () => ({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, r: 0, g: 0, b: 0 }));
  let sparkNext = 0;
  const tint = new T.Color();
  // y zählt ab der Fahrbahn
  function burst(x, y, z, color, n, power, life = .6) {
    tint.set(color);
    const floor = track.height(G.s);
    y += floor;
    for (let i = 0; i < n; i++) {
      const k = sparkNext; sparkNext = (sparkNext + 1) % SPARKS;
      const w = Math.random() * 6.28, e = Math.random();
      Object.assign(sparkState[k], { life, max: life, vx: Math.cos(w) * power * e, vy: Math.random() * power, vz: Math.sin(w) * power * e, r: tint.r, g: tint.g, b: tint.b, floor });
      sparks.a.set([x, y, z], k * 3);
    }
  }

  const G = { mode: 'menu' };
  const cam = { h: 0, lean: 0, fov: 62, shake: 0, clock: 0 };
  let resumeTo = 'run';

  // ── Mitfahrer ──
  // Zwischen zwei Meldungen fährt jeder fremde Schlitten mit seinem letzten Tempo weiter; sichtbar nähert er sich dem Stand weich an.
  const rivals = [];
  function nameplate(skin) {
    const t = canvasTexture(T, 256, 56, (g, w, h) => { g.fillStyle = '#0a1238cc'; g.beginPath(); g.roundRect(0, 0, w, h, 26); g.fill(); g.fillStyle = '#fff'; g.font = '800 30px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(SKINS[skin].name, w / 2, h / 2 + 2); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, fog: false, depthWrite: false }));
    s.scale.set(3.2, .7, 1); s.position.y = 4.1;
    return s;
  }
  function setRivals(race) {
    for (const r of rivals) { scene.remove(r.mesh); r.plate.material.map.dispose(); r.plate.material.dispose(); }
    rivals.length = 0;
    const mine = race?.who.find(p => p.id === race.me)?.skin || 0;
    sled.geometry = sledGeo[mine]; gnome.geometry = gnomeGeo[mine];
    race?.who.forEach((p, i) => {
      const grid = { s: -8 - (i >> 1) * 5, d: i % 2 ? 2.6 : -2.6 };
      if (p.id === race.me) return Object.assign(G, grid);
      const mesh = new T.Group(), wag = new T.Mesh(gnomeGeo[p.skin], kit.mat), plate = nameplate(p.skin);
      wag.position.set(0, -.05, -.3);
      mesh.add(new T.Mesh(sledGeo[p.skin], kit.mat), wag, shadow(1.3, 1.9), plate);
      scene.add(mesh);
      rivals.push({ id: p.id, skin: p.skin, bot: !!p.bot, mesh, plate, ...grid, S: grid.s, D: grid.d, v: 0, n: 0, quiet: 0, spin: 0, done: null, pace: 25 + Math.random() * 3, lane: grid.d, act: 7 + Math.random() * 6, safe: 0 });
    });
  }
  const standings = () => [{ id: G.versus?.me, me: true, skin: G.skin, s: G.s, done: G.done }, ...rivals.map(r => ({ id: r.id, skin: r.skin, s: r.s, done: r.done, lost: !r.bot && r.quiet > 12 }))]
    .sort((a, b) => (a.done || 1e9) - (b.done || 1e9) || b.s - a.s);

  // Fliegende Lebkuchen
  const shots = [], cookies = [];
  function throwCookie(s, d, target, onHit) {
    const mesh = cookies.pop() || new T.Mesh(models.cookie, kit.mat);
    mesh.scale.setScalar(1.3); mesh.visible = true; scene.add(mesh);
    shots.push({ mesh, s, d, target, onHit, t: 0 });
  }
  function moveShots(dt) {
    for (let i = shots.length - 1; i >= 0; i--) {
      const c = shots[i];
      c.t = Math.min(1, c.t + dt / THROW_TIME);
      const to = c.target(), q = track.at(lerp(c.s, to.s, c.t), lerp(c.d, to.d, c.t));
      c.mesh.position.set(q.x, q.y + 1.3 + Math.sin(c.t * Math.PI) * 2.2, q.z);
      c.mesh.rotation.set(c.t * 14, q.h, 0);
      if (c.t >= 1) { burst(q.x, 1.3, q.z, '#c98a4d', 16, 7); scene.remove(c.mesh); cookies.push(c.mesh); shots.splice(i, 1); c.onHit(); }
    }
  }

  // ── Wunderkugeln und Attacken ──
  function emitEvent(ev) { G.ev = [...G.ev, { n: ++G.evn, ...ev }].slice(-6); G.urgent = true; }
  function rollItem() {
    // Wer hinten liegt, bekommt eher Angriffe, wer führt, eher etwas zum Verteidigen.
    const r = Math.random();
    return G.place === 1 ? (r < .5 ? 'punsch' : r < .75 ? 'lebkuchen' : 'stern') : r < .36 ? 'lebkuchen' : r < .68 ? 'nase' : r < .87 ? 'stern' : 'punsch';
  }
  function useItem() {
    if (G.mode !== 'run' || !G.item) return;
    const kind = G.item, open = rivals.filter(r => !r.done && r.quiet < 12);
    const ahead = open.filter(r => r.s > G.s).sort((a, b) => a.s - b.s);
    G.item = null;
    if (kind === 'stern') { G.star = STAR_TIME; audio.star(); hud.pop('🌟 Unverwundbar!', '#ffd34d'); return; }
    if (kind === 'punsch') { const s = G.s - 5; emitEvent({ t: 'punsch', s: Math.round(s * 10) / 10, d: Math.round(G.d * 10) / 10 }); spawn('punsch', s, G.d, { mine: true }); audio.slip(); return; }
    if (!open.length) return;
    if (kind === 'nase') {
      const to = (ahead.length ? ahead : open).map(r => r.id);
      emitEvent({ t: 'nase', to }); audio.boost(); hud.pop('🔴 Rudolf blendet!', '#ff8b8b');
      rivals.filter(r => r.bot && to.includes(r.id)).forEach(r => { r.v *= .55; });
      return;
    }
    const r = ahead[0] || open.sort((a, b) => b.s - a.s)[0];
    emitEvent({ t: 'lebkuchen', to: r.id });
    audio.boost();
    throwCookie(G.s + 1, G.d, () => ({ s: r.S, d: r.D }), () => { if (r.bot) knock(r); });
  }
  function knock(r) { if (r.safe > 0) return; r.v *= .25; r.spin = 1; r.safe = 2.5; }
  function suffer(ev, from) {
    if (G.mode !== 'run') return;
    if (ev.t === 'lebkuchen' && ev.to === G.versus.me) {
      hud.pop('🍪 Lebkuchen von hinten!', '#ffd9a0'); audio.slip();
      const back = clamp(from.S, G.s - 28, G.s + 28);
      throwCookie(Math.abs(back - G.s) < 8 ? G.s - 10 : back, from.D, () => G, () => { if (G.star > 0) hud.pop('🌟 Abgewehrt!', '#ffd34d'); else hit(); });
    } else if (ev.t === 'nase' && ev.to?.includes(G.versus.me)) {
      if (G.star > 0) hud.pop('🌟 Abgewehrt!', '#ffd34d'); else { G.blind = BLIND_TIME; audio.crash(); hud.pop('🔴 Rudolfs Nase!', '#ffffff'); }
    } else if (ev.t === 'punsch') {
      // Auf die eigene Runde umrechnen: die nächste Stelle vor mir
      const L = track.length, s = ev.s + Math.ceil((G.s - 3 - ev.s) / L) * L;
      spawn('punsch', s, ev.d);
    } else if (ev.t === 'autsch') from.spin = 1;
  }
  function receive(id, msg) {
    const r = rivals.find(x => x.id === id);
    if (!r || !G.versus || msg.id !== G.versus.id) return;
    if (msg.t !== r.t) { r.t = msg.t; r.s = msg.s + (msg.done ? 0 : msg.v * .3); r.d = msg.d; r.v = msg.v; r.quiet = 0; if (msg.done) r.done = msg.done; }
    for (const ev of msg.ev || []) if (ev.n > r.n) { r.n = ev.n; suffer(ev, r); }
  }
  function report(final) {
    G.sendIn = SEND_GAP; G.urgent = false; G.sinceSend = 0;
    if (rivals.some(r => !r.bot)) send({ id: G.versus.id, t: ++G.sent, s: Math.round(G.s * 10) / 10, d: Math.round(G.d * 10) / 10, v: Math.round(G.v * 10) / 10, ev: G.ev, done: final ? G.done : null });
  }
  function moveRivals(dt) {
    for (const r of rivals) {
      r.quiet += dt; r.spin = Math.max(0, r.spin - dt / .95); r.safe = Math.max(0, r.safe - dt);
      if (r.bot && !r.done && G.mode === 'run') {
        const gap = r.s - G.s, want = r.pace + (gap < -30 ? 3 : gap > 40 ? -4 : 0);
        r.v = Math.min(want, r.v + 13 * dt);
        if (Math.random() < dt * .6) r.lane = (Math.random() * 2 - 1) * 5;
        r.d += clamp(r.lane - r.d, -3 * dt, 3 * dt);
        r.act -= dt;
        if (r.act < 0) {
          r.act = 11 + Math.random() * 8;
          const kind = pick(gap < 0 ? ['lebkuchen', 'nase', 'punsch'] : ['punsch', 'lebkuchen']);
          suffer({ t: kind, to: kind === 'nase' ? [G.versus.me] : G.versus.me, s: r.s - 5, d: r.d }, r);
        }
      }
      if (!r.done && r.quiet < 4 || r.bot && !r.done) r.s += r.v * dt;
      if (r.bot && !r.done && r.s >= G.goal) r.done = Math.round(G.clock * 10) / 10;
      const k = 1 - Math.exp(-3.5 * dt);
      if (r.done) r.S += Math.max(0, 10 - (r.S - G.goal)) * dt; // rollt hinter dem Ziel aus
      else r.S += r.v * dt * (r.quiet < 4 || r.bot ? 1 : 0) + (r.s - r.S) * k;
      r.D += (r.d - r.D) * k;
      // Rempeln: sanft zur Seite schieben
      const y = G.d - r.D;
      if (G.mode === 'run' && Math.abs(r.S - G.s) < 2.4 && Math.abs(y) < 1.9) G.d = clamp(G.d + (Math.sign(y) || 1) * 5 * dt, -WALL, WALL);
    }
  }

  function clearState(race) {
    const rounds = LAP_CHOICES.includes(race?.laps) ? race.laps : 2; // was übers Netz kommt, wird geprüft
    while (items.length) recycle(items.length - 1);
    while (shots.length) scene.remove(shots.pop().mesh);
    Object.assign(G, {
      s: 6, d: 0, a: 0, v: 0, steer: 0, score: 0, gifts: 0, stars: 0, lives: LIVES, time: START_TIME, energy: 1, boost: 0, safe: 0,
      spin: 0, slip: 0, age: 0, count: 3, nextGift: 45, nextStar: 150, nextHazard: 85, lane: 0, hop: 0,
      nextPad: 190, nextKugel: 70, versus: race || null, rivals, skin: race?.who.find(p => p.id === race.me)?.skin || 0, clock: 0, lap: track.length, laps: rounds, goal: track.length * rounds, air: 0, zoneName: '', nextMark: 0, metroSide: 1, done: null, bonus: 0,
      place: 1, item: null, roll: 0, star: 0, blind: 0, ev: [], evn: 0, sent: 0, sendIn: 0, sinceSend: 0, urgent: false,
    });
    if (race) G.count = race.count;
    setRivals(race);
    // Im gemeinsamen Rennen würfeln alle Geräte dieselbe Strecke, je Sorte mit eigener Zahlenfolge
    dice = Object.fromEntries(['hazard', 'gift', 'star', 'pad', 'kugel', 'metro'].map((k, i) => [k, race ? seeded(race.seed + i) : Math.random]));
    cam.h = track.at(G.s).h;
  }
  let dice;
  clearState();

  // ── Bestückung ──
  // Höchstens ein Hindernis je Abschnitt: Es bleibt immer eine freie Spur. Mit der Zeit folgen Hindernisse dichter
  // und Geschenke seltener, damit jedes Rennen ein Ende findet.
  const choose = (rnd, list) => list[Math.floor(rnd() * list.length)];
  const crossing = (type, s, rnd, v, off = 1) => { const side = choose(rnd, [-1, 1]); return spawn(type, s, side * (HALF + off), { vd: -side * v }); };
  const icePatch = (s, rnd) => spawn('ice', s, (rnd() * 2 - 1) * (HALF - 3));
  // Eigene Hindernisse je Abschnitt; ohne Eintrag oder ohne Treffer gelten die üblichen vom Nordpol
  const OBSTACLES = {
    see: (s, r, rnd, hard) => r < .7 && crossing('skater', s, rnd, 4 + 3 * hard),
    klamm: (s, r, rnd) => (r < .75 ? spawn('zapfen', s, (rnd() * 2 - 1) * 5.4) : icePatch(s, rnd)),
    irland: (s, r, rnd, hard) => { if (r > .8) return null; const a = crossing('schaf', s, rnd, 3.4 + 2 * hard); return spawn('schaf', s + 2.4, a.d - Math.sign(a.vd) * 1.9, { vd: a.vd }); },
    hafen: (s, r, rnd, hard) => (r < .75 ? crossing('welle', s, rnd, 5 + 2 * hard, 5) : icePatch(s, rnd)),
    baeckerei: (s, r, rnd, hard) => (r < .7 ? spawn('nudel', s, choose(rnd, [-1, 1]) * 3.7, { vs: -(6 + 4 * hard) }) : icePatch(s, rnd)),
    saentis: (s, r, rnd, hard) => { if (r > .75) return icePatch(s, rnd); const lane = choose(rnd, [-1, 0, 1]); if (r < .35) spawn('ball', s + 9, (lane > 0 ? -1 : 1) * 4.6, { vs: -(8 + 4 * hard) }); return spawn('ball', s, lane * 4.6, { vs: -(8 + 4 * hard) }); },
    farm: (s, r, rnd) => (r < .8 ? spawn('einhorn', s, (rnd() * 2 - 1) * 5.2) : icePatch(s, rnd)),
    camping: (s, r, rnd, hard) => (r < .55 ? crossing('hund', s, rnd, 5.5 + 3 * hard) : spawn('wasserball', s, choose(rnd, [-1, 0, 1]) * 4.4, { vs: -(7 + 4 * hard) })),
    raclette: (s, r, rnd, hard) => (r < .6 ? spawn('kaese', s, choose(rnd, [-1, 0, 1]) * 4.4, { vs: -(9 + 5 * hard) }) : spawn('schmelz', s, (rnd() * 2 - 1) * (HALF - 3))),
    turm: (s, r, rnd, hard) => (r < .65 ? crossing('moewe', s, rnd, 5 + 3 * hard) : icePatch(s, rnd)),
    alpe: (s, r, rnd, hard) => (r < .65 ? crossing('kuh', s, rnd, 2.6 + 1.4 * hard) : icePatch(s, rnd)),
    faehre: (s, r, rnd) => (r < .6 ? spawn('boje', s, choose(rnd, [-1, 0, 1]) * 4.6) : icePatch(s, rnd)),
    bad: (s, r, rnd) => (r < .65 ? spawn('feuer', s, choose(rnd, [-1, 0, 1]) * 4.4) : icePatch(s, rnd)),
    markt: (s, r, rnd, hard) => r < .75 && spawn('fass', s, choose(rnd, [-1, 0, 1]) * 4.4, { vs: -(8 + 5 * hard) }),
  };
  function populate() {
    const horizon = Math.min(G.s + VIEW, G.versus ? G.goal - 25 : Infinity);
    const { hazard, gift, star, pad, kugel, metro } = dice;
    while (G.nextHazard < horizon) {
      const s = G.nextHazard, r = hazard(), hard = clamp(s / 2500, 0, 1);
      const here = track.course.find(n => track.zone(n, s, 1) > 0);
      if (here === 'metro') { G.nextHazard += track.zones.metro.to + 12 - track.wrap(s); continue; } // dort fahren schon die Züge
      if (OBSTACLES[here]?.(s, r, hazard, hard)) { G.nextHazard += here === 'klamm' ? 26 + hazard() * 8 : (G.versus ? 62 : lerp(52, 34, hard)) + hazard() * 10; continue; }
      if (r < .24) spawn('barrier', s, choose(hazard, [-1, 0, 1]) * 4.7);
      else if (r < .42) spawn('ice', s, (hazard() * 2 - 1) * (HALF - 3));
      else if (r < .62) spawn('ball', s, (hazard() * 2 - 1) * 5, { vd: choose(hazard, [-1, 1]) * (4 + 3 * hard), vs: hazard() < .5 ? -5 : 0 });
      else if (r < .82) { const side = choose(hazard, [-1, 1]); spawn('deer', s, side * (HALF + 1), { vd: -side * (4.5 + 3 * hard) }); }
      else spawn('deer', s, choose(hazard, [-1, 0, 1]) * 4.3, { vs: -(8 + 5 * hard) });
      G.nextHazard += (G.versus ? 78 : lerp(60, 34, hard)) + hazard() * 10;
    }
    while (G.nextGift < horizon) {
      const lane = clamp(G.lane + (gift() * 2 - 1) * 5, -5.4, 5.4);
      const n = gift() < .5 ? 3 : 2, bend = (gift() * 2 - 1) * 1.4;
      for (let i = 0; i < n; i++) placeLoot('gift', G.nextGift + i * 7, clamp(lane + bend * i, -5.8, 5.8));
      G.lane = lane;
      G.nextGift += n * 7 + n * (24 + G.nextGift * .028);
    }
    while (G.nextStar < horizon) { placeLoot('star', G.nextStar, (star() * 2 - 1) * 5.5); G.nextStar += 230 + star() * 120; }
    // Feste Stellen, jede Runde wieder. In der Metro kommen die zwei Züge auf verschiedenen Gleisen.
    for (const { marks } = track; marks.length; G.nextMark++) {
      const m = marks[G.nextMark % marks.length], s = m.s + Math.floor(G.nextMark / marks.length) * track.length;
      if (s >= horizon) break;
      if (m.type === 'metro') {
        if (!m.second) G.metroSide = metro() < .5 ? -1 : 1;
        spawn('metro', s, (m.second ? -G.metroSide : G.metroSide) * RAIL, { vs: -TRAIN.speed });
      } else if (m.type === 'star') placeLoot('star', s, m.d);
      else if (m.type === 'band') { const side = metro() < .5 ? -1 : 1; spawn('band', s, side * (HALF + .5), { vd: -side * 2.7 }); }
      else spawn(m.type, s, m.d);
    }
    while (G.nextPad < horizon) { placeLoot('pad', G.nextPad, choose(pad, [-1, 0, 1]) * 4.4); G.nextPad += 210 + pad() * 110; }
    while (G.versus && G.nextKugel < horizon) { for (const d of [-4.6, 0, 4.6]) placeLoot('kugel', G.nextKugel, d); G.nextKugel += 170 + kugel() * 40; }
  }
  // Beute nie in eine Barriere oder auf Eis legen
  function placeLoot(type, s, d) {
    for (const it of items) {
      if (LYING.includes(it.type) && Math.abs(it.s - s) < 7 && Math.abs(it.d - d) < 4.2) d = it.d > 0 ? it.d - 4.9 : it.d + 4.9;
    }
    spawn(type, s, d);
  }

  function boost() {
    if (G.mode !== 'run' || G.energy < 1 || G.boost > 0) return;
    G.energy = 0; G.boost = BOOST_TIME;
    G.v = Math.max(G.v, V_MAX);
    audio.boost();
  }
  function hit() {
    if (G.safe > 0 || G.star > 0) return;
    if (G.versus) { G.spin = 1; emitEvent({ t: 'autsch' }); } else G.lives--;
    G.safe = SAFE_TIME; G.boost = 0; G.v *= .35; G.hop = 1; cam.shake = calm ? 0 : 1;
    audio.crash(); hud.flash();
    burst(kart.position.x, 1.2, kart.position.z, '#cfe3ff', 26, 9);
    if (G.lives <= 0) over();
  }
  function over() {
    if (G.mode === 'over') return;
    if (G.versus) {
      G.place = standings().findIndex(x => x.me) + 1;
      if (G.done) { G.bonus = PLACE_POINTS[G.place - 1] || 100; G.score += G.bonus; }
      report(true);
    }
    G.mode = 'over';
    hud.update(G);
    onOver(G);
  }

  function drive(dt) {
    G.age += dt;
    if (G.versus) {
      G.clock += dt; G.sinceSend += dt; G.sendIn -= dt;
      if (G.s >= G.goal) { G.done = Math.round(G.clock * 10) / 10; return over(); }
      if (G.clock > G.laps * LAP_LIMIT) return over();
      G.place = standings().findIndex(x => x.me) + 1;
      if (G.roll > 0) { G.roll -= dt; if (G.roll <= 0) { G.roll = 0; G.item = rollItem(); hud.pop(`${ITEMS[G.item].icon} ${ITEMS[G.item].name}`, '#ffffff'); audio.gift(); } }
      if (G.sendIn <= 0 || (G.urgent && G.sinceSend > .35)) report(false);
    } else {
      G.time -= dt;
      if (G.time <= 0) { G.time = 0; return over(); }
    }
    G.star = Math.max(0, G.star - dt); G.blind = Math.max(0, G.blind - dt);
    const p = track.at(G.s);
    const want = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const gas = (input.up || touch) && !input.down;
    G.steer = lerp(G.steer, want, 1 - Math.exp(-11 * dt));
    G.boost = Math.max(0, G.boost - dt);
    if (!G.boost && G.energy < 1) G.energy = Math.min(1, G.energy + dt / BOOST_REFILL);
    G.safe = Math.max(0, G.safe - dt);
    G.slip = Math.max(0, G.slip - dt);
    G.hop = Math.max(0, G.hop - dt * 2.4);

    const off = Math.abs(G.d) > HALF, icy = track.zone('see', G.s, 1) > 0, w = track.wrap(G.s), bow = !!track.rainbow && w > track.rainbow.from && w < track.rainbow.to;
    const pass = track.zone('saentis', G.s, 1) > 0 ? -p.up * 26 : 0; // am Säntis zählt das Gefälle
    const top = G.boost ? V_BOOST : G.star ? V_STAR : off ? V_SNOW : bow ? V_RAINBOW : icy ? V_ICE : V_MAX + pass;
    if (bow && !off && Math.random() < .5) burst(kart.position.x, .4, kart.position.z, pick(RAINBOW_COLORS), 1, 4, .5);
    if (input.down) G.v = Math.max(0, G.v - 34 * dt);
    else if (G.v > top) G.v = Math.max(top, G.v - (off ? 34 : 15) * dt);
    else if (gas || G.boost) G.v = Math.min(top, G.v + (G.boost ? 60 : G.star ? 34 : 17) * dt);
    else G.v = Math.max(0, G.v - 9 * dt);

    // Lenkhilfe: Der Schlitten folgt der Kurve zum größten Teil von selbst, den Rest lenkt der Spieler.
    const grip = G.slip > 0 ? .25 : icy ? .55 : 1; // auf dem See rutscht der Schlitten länger nach
    const ds = G.v * Math.cos(G.a) / (1 - p.k * G.d) * dt;
    const roll = Math.min(1, G.v / 10);
    G.a += G.steer * 2.3 * grip * roll * dt - p.k * ds * (G.slip > 0 ? .8 : .4);
    if (!want) G.a *= Math.exp(-3.4 * grip * dt);
    G.a = clamp(G.a, -.62, .62);
    if (G.air > 0) { G.air = Math.max(0, G.air - dt); if (!G.air) { G.boost = Math.max(G.boost, .7); cam.shake = calm ? 0 : .5; burst(kart.position.x, .3, kart.position.z, '#ffffff', 22, 7); } }
    const here = track.course.find(n => track.zone(n, G.s, 1) > 0) || '';
    if (here !== G.zoneName) { G.zoneName = here; if (here) hud.pop(track.zones[here].title, '#ffe27a'); }
    G.d += G.v * Math.sin(G.a) * dt;
    if (Math.abs(G.d) > WALL) { G.d = Math.sign(G.d) * WALL; G.a *= .5; }
    G.s += ds;

    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.t += dt;
      // Bewegliches wartet, bis der Schlitten in die Nähe kommt
      if (it.s - G.s < (it.vs ? 120 : it.type === 'band' ? 95 : 62)) {
        it.s += it.vs * dt;
        it.d += it.vd * dt;
        if (it.type === 'ball' && Math.abs(it.d) > HALF - 1.4) { it.d = Math.sign(it.d) * (HALF - 1.4); it.vd = -Math.sign(it.d) * Math.abs(it.vd); }
      }
      const x = it.s - G.s, y = Math.abs(it.d - G.d), near = Math.abs(x);
      if ((it.type === 'zapfen' || it.type === 'einhorn') && x < 36) it.fall = Math.min(1, (it.fall || 0) + dt / .75);
      if (it.type === 'metro') {
        // it.s ist die Zugspitze, die Wagen folgen dahinter
        if (x < 118 && !it.warned) { it.warned = true; audio.horn(); hud.pop(`🚇 Zug auf dem ${it.d < 0 ? 'linken' : 'rechten'} Gleis!`, '#ffe27a'); }
        if (x < 1.8 && x > -TRAIN.cars * TRAIN.gap - .5 && y < 2.4) { hit(); if (G.mode !== 'run') return; }
        if (x < -40 || track.wrap(it.s) < track.zones.metro.from + 10) recycle(i);
        continue;
      }
      if (G.air > 0 && it.type !== 'gift' && it.type !== 'star' && it.type !== 'kugel') { if (x < -14) recycle(i); continue; } // im Flug über allem
      if (it.type === 'gift' || it.type === 'star') {
        if (near < 2.3 && y < 2.1) {
          const w = it.mesh.position;
          if (it.type === 'gift') { G.score += 100; G.gifts++; G.time += GIFT_TIME; audio.gift(); hud.pop('+100', '#ffffff'); burst(w.x, 1.4, w.z, '#ff8ae2', 12, 6); }
          else { G.score += 500; G.stars++; G.energy = 1; audio.star(); hud.pop('+500 ⭐', '#ffd34d'); burst(w.x, 1.6, w.z, '#ffc21a', 24, 8); }
          recycle(i);
          continue;
        }
      } else if (it.type === 'kugel') {
        if (near < 2.3 && y < 2.1) { if (!G.item && !G.roll) G.roll = 1; audio.gift(); burst(it.mesh.position.x, 1.4, it.mesh.position.z, '#7ff0e0', 14, 7); recycle(i); continue; }
      } else if (it.type === 'band') {
        // Die Band zieht im Gänsemarsch; hinter und vor ihr ist Platz
        if (x < 60 && !it.warned) { it.warned = true; audio.band(); hud.pop('🥁 Die Papageitaucher-Band!', '#ffe27a'); }
        const back = (it.d - G.d) * Math.sign(it.vd);
        if (near < 1.8 && back > -1.7 && back < BAND_GAP * 3 + 1.7) { hit(); if (G.mode !== 'run') return; }
        if (x < -14 || Math.abs(it.d) > HALF + 9) recycle(i);
        continue;
      } else if (it.type === 'schmelz') {
        if (near < 3.6 && y < 2.9 && !it.done && !G.safe && !G.star) { it.done = true; G.v *= .45; audio.slip(); hud.pop('🧀 Klebt!', '#ffe27a'); }
      } else if (it.type === 'reifen') {
        if (near < 2 && y < 2.7 && !it.done) { it.done = true; G.boost = Math.max(G.boost, 1); G.v = Math.max(G.v, V_MAX); audio.boost(); hud.pop('🔥 Durch den Feuerreifen!', '#ffb84d'); }
      } else if (it.type === 'zapfen' || it.type === 'einhorn') {
        if ((it.fall || 0) > .8 && near < 1.7 && y < 1.9) { hit(); if (G.mode !== 'run') return; }
      } else if (it.type === 'welle') {
        if (near < 3 && y < 2 && !it.done && !G.safe && !G.star) { it.done = true; G.a = clamp(G.a + Math.sign(it.vd) * .45, -.62, .62); G.v *= .62; G.slip = .7; audio.slip(); hud.pop('🌊 Platsch!', '#bfe4ff'); burst(kart.position.x, 1, kart.position.z, '#bfe4ff', 26, 9); }
      } else if (it.type === 'geysir' || it.type === 'schanze') {
        if (near < 2.4 && y < 2.9) { G.air = JUMP_TIME; G.v = Math.max(G.v, V_MAX); audio.boost(); hud.pop('Huiii!', '#dff6ff'); burst(kart.position.x, .5, kart.position.z, '#dff6ff', 30, 12); }
      } else if (it.type === 'pad') {
        if (near < 3.4 && y < 2.9 && !it.done) { it.done = true; G.boost = Math.max(G.boost, 1); G.v = Math.max(G.v, V_MAX); audio.boost(); }
      } else if (it.type === 'ice' || it.type === 'punsch') {
        const [rs, rd] = it.type === 'ice' ? [4, 2.9] : [2.6, 2.5];
        if (it.type === 'punsch' && near < rs && y < rd && !it.done && !it.mine && !G.safe && !G.star) { it.done = true; G.v *= .5; hud.pop('🍷 Ausgerutscht!', '#ffb3c8'); emitEvent({ t: 'autsch' }); }
        else if (it.type === 'punsch') { if (x < -14) recycle(i); continue; }
        if (near < rs && y < rd && (it.type === 'punsch' || !it.done) && !G.safe && !G.star) { it.done = true; G.slip = 1.1; G.spin = 1; G.a = clamp(G.a + pick([-1, 1]) * .32, -.62, .62); audio.slip(); }
      } else {
        const [rs, rd] = it.type === 'deer' ? (it.vs ? [2.7, 1.3] : [1.8, 2.2]) : HIT[it.type];
        if (near < rs && y < rd) { hit(); if (G.mode !== 'run') return; }
      }
      if (x < -14 || Math.abs(it.d) > HALF + 9) recycle(i);
    }
    populate();
  }

  function step(dt) {
    cam.clock += dt;
    let left = dt;
    while (left > 1e-6) {
      const h = Math.min(STEP, left);
      left -= h;
      if (G.mode === 'count') { G.count -= h; if (G.count <= 0) G.mode = 'run'; }
      else if (G.mode === 'run') drive(h);
      if (G.versus && G.mode !== 'count') { if (G.mode === 'over') G.clock += h; moveRivals(h); moveShots(h); }
    }
    if (G.mode === 'pause') return;
    animate(dt);
    if (G.mode !== 'menu' && G.mode !== 'over') hud.update(G);
  }

  const look = new T.Vector3();
  function animate(dt) {
    const t = cam.clock, p = track.at(G.s, G.d);
    const yaw = p.h - G.a; // Winkel um die Hochachse; rechts ist hier negativ
    const lift = G.air > 0 ? Math.sin(Math.PI * (1 - G.air / JUMP_TIME)) * 5.5 : 0;
    kart.position.set(p.x, p.y + .05 + Math.sin(G.hop * Math.PI) * .9 + lift, p.z);
    kart.children[1].position.y = .06 - lift; // der Schatten bleibt am Boden
    if (G.spin > 0) G.spin = Math.max(0, G.spin - dt / .95);
    orient(kart, yaw - G.steer * .16 + (1 - (1 - G.spin) ** 2) * Math.PI * 2, p);
    body.rotation.z = G.steer * .13 * Math.min(1, G.v / 15);
    body.rotation.x = G.boost ? -.1 : 0;
    body.position.y = Math.abs(Math.sin(t * 17)) * .05 * Math.min(1, G.v / 20);
    gnome.rotation.z = -G.steer * .2;
    body.visible = !(G.safe > 0 && G.mode === 'run' && Math.floor(G.safe * 9) % 2);

    for (const r of rivals) {
      const q = track.at(r.S, r.D);
      r.mesh.position.set(q.x, q.y + .05 + Math.abs(Math.sin(t * 16 + r.skin)) * .05, q.z);
      orient(r.mesh, q.h + (1 - (1 - r.spin) ** 2) * Math.PI * 2, q);
    }
    if (G.star && G.mode === 'run') burst(p.x, 1.2, p.z, pick(['#ffd34d', '#fff3b0', '#ff8ae2', '#7ff0e0']), 1, 4, .5);

    for (const it of items) {
      const q = track.at(it.s, it.d), m = it.mesh, u = m.userData;
      m.position.set(q.x, q.y, q.z);
      if (u.cars) {
        m.position.set(0, 0, 0);
        u.cars.forEach((c, i) => { const b = track.at(it.s + 4 + i * TRAIN.gap, it.d); c.position.set(b.x, b.y, b.z); orient(c, b.h + Math.PI, b); });
        continue;
      }
      if (u.twirl) { u.twirl.rotation.y = it.t * 5; u.twirl.position.y = .12; }
      else if (u.birds) { orient(m, q.h - Math.sign(it.vd) * Math.PI / 2, q); u.birds.forEach((b, i) => { b.position.y = Math.abs(Math.sin(it.t * 6 + i * .8)) * .22; b.rotation.z = Math.sin(it.t * 6 + i * .8) * .14; }); }
      else if (u.wheel) { orient(m, q.h + Math.PI, q); u.wheel.rotation.x = it.t * 7; }
      else if (u.surf) { orient(m, q.h - Math.sign(it.vd) * Math.PI / 2, q); u.surf.position.y = Math.sin(it.t * 5) * .15 - .1; }
      else if (u.trot) { orient(m, q.h - Math.sign(it.vd) * Math.PI / 2, q); u.trot.position.y = Math.abs(Math.sin(it.t * 8)) * .35; }
      else if (u.spin) { u.spin.position.y = 1.25 + Math.sin(it.t * 3) * .18; u.spin.rotation.y = it.t * 2.4; }
      else if (it.type === 'deer') {
        orient(m, it.vs ? q.h + Math.PI : q.h - Math.sign(it.vd) * Math.PI / 2, q);
        u.body.position.y = Math.abs(Math.sin(it.t * 9)) * .28;
        u.legs.forEach((l, i) => { l.rotation.x = Math.sin(it.t * 18 + (i < 2 ? 0 : 2.4) + (i % 2) * .5) * .75; });
      } else if (it.type === 'ball') { orient(m, it.vd ? q.h - Math.sign(it.vd) * Math.PI / 2 : q.h + Math.PI, q); u.roll.rotation.x = it.t * Math.abs(it.vd || it.vs) / 1.7; }
      else orient(m, q.h, q);
      if (u.drop) { const f = it.fall || 0; u.drop.position.y = f < 1 ? 16 * (1 - f * f) : -.3; u.ring.scale.setScalar(1.1 + f); }
      if (u.jet) { const f = .55 + .45 * Math.sin(t * 7 + it.s); u.jet.scale.set(.8, 2 + f * 3.5, .8); }
    }

    // Kamera
    if (G.mode === 'menu') {
      const w = t * .22 + 2.5, r = 8.5;
      camera.position.set(p.x + Math.sin(w) * r, p.y + 3.4, p.z + Math.cos(w) * r);
      // Auf breiten Bildschirmen steht der Schlitten links neben der Startkarte
      const shift = camera.aspect > 1.25 ? 2.6 : 0;
      look.set(p.x + Math.cos(w) * shift, p.y + 1.6, p.z - Math.sin(w) * shift);
      camera.up.set(0, 1, 0);
    } else {
      const ease = k => 1 - Math.exp(-k * dt);
      cam.h += Math.atan2(Math.sin(yaw - cam.h), Math.cos(yaw - cam.h)) * ease(4.6);
      cam.lean = lerp(cam.lean, G.steer, ease(4));
      cam.shake = Math.max(0, cam.shake - dt * 2.5);
      const back = 8.2 + (G.boost ? 1.6 : 0), j = cam.shake * .5;
      const sx = Math.sin(cam.h), sz = Math.cos(cam.h);
      const side = -cam.lean * .9, eyeY = Math.max(p.y, track.height(G.s - back)) + lift * .6;
      camera.position.set(p.x - sx * back - sz * side + (Math.random() - .5) * j, eyeY + 4.3 + (Math.random() - .5) * j, p.z - sz * back + sx * side + (Math.random() - .5) * j);
      look.set(p.x + sx * 9, track.height(G.s + 9) + 1.5 + lift * .7, p.z + sz * 9);
      const tilt = calm ? 0 : cam.lean * .035;
      camera.up.set(-sz * tilt, 1, sx * tilt);
    }
    camera.lookAt(look);
    const base = camera.aspect < 1 ? 74 : 62;
    cam.fov = lerp(cam.fov, base + (G.boost ? 13 : 0), 1 - Math.exp(-6 * dt));
    if (Math.abs(camera.fov - cam.fov) > .02) { camera.fov = cam.fov; camera.updateProjectionMatrix(); }
    world.sky.position.set(camera.position.x, camera.position.y - 4, camera.position.z);
    snow.m.opacity = world.mood(G.s, t, camera.position);
    world.halos[0].opacity = .55 + .45 * Math.sin(t * 4);
    world.halos[1].opacity = .55 - .45 * Math.sin(t * 4);

    // Schnee: ein Würfel voller Flocken, der mit der Kamera wandert
    const c = camera.position, wrap = (v, o) => o + ((((v - o) % BOX) + BOX) % BOX);
    for (let i = 0; i < FLAKES; i++) {
      const k = i * 3;
      snow.a[k] = wrap(snow.a[k] + Math.sin(t + i) * dt * 1.2, c.x - BOX / 2);
      snow.a[k + 1] = wrap(snow.a[k + 1] - (3.2 + (i % 5) * .6) * dt, c.y - 22);
      snow.a[k + 2] = wrap(snow.a[k + 2] + Math.cos(t * .7 + i) * dt, c.z - BOX / 2);
    }
    snow.g.attributes.position.needsUpdate = true;

    if (G.boost && G.mode === 'run') for (const x of [-.6, .6]) burst(p.x - Math.sin(yaw) * 1.7 - Math.cos(yaw) * x, .5, p.z - Math.cos(yaw) * 1.7 + Math.sin(yaw) * x, pick(['#ffb01a', '#ff5a1f', '#ffe27a']), 1, 2, .4);
    for (let i = 0; i < SPARKS; i++) {
      const s = sparkState[i], k = i * 3;
      if (s.life <= 0) { if (s.r >= 0) { sparkCol[k] = sparkCol[k + 1] = sparkCol[k + 2] = 0; s.r = -1; } continue; }
      s.life -= dt; s.vy -= 12 * dt;
      sparks.a[k] += s.vx * dt; sparks.a[k + 1] = Math.max(s.floor + .1, sparks.a[k + 1] + s.vy * dt); sparks.a[k + 2] += s.vz * dt;
      const f = Math.max(0, s.life / s.max);
      sparkCol[k] = s.r * f; sparkCol[k + 1] = s.g * f; sparkCol[k + 2] = s.b * f;
    }
    sparks.g.attributes.position.needsUpdate = true;
    sparks.g.attributes.color.needsUpdate = true;
  }

  function resize() {
    const w = root.clientWidth || window.innerWidth, h = root.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  return {
    G, canvas, items, setCourse,
    get track() { return track; }, spawn, step, resize, boost, useItem, receive, standings,
    render: () => renderer.render(scene, camera),
    active: () => G.mode === 'run' || G.mode === 'count',
    reset(race, course) {
      const since = performance.now();
      setCourse(race?.course || course || track.course);
      if (race) race = { ...race, count: Math.max(1.5, race.count - (performance.now() - since) / 1000) }; // Bauzeit vom Countdown abziehen
      clearState(race); G.mode = 'count'; populate(); hud.update(G); },
    pause() { if (G.versus) return false; if (G.mode !== 'run' && G.mode !== 'count') return false; resumeTo = G.mode; G.mode = 'pause'; return true; },
    resume() { if (G.mode === 'pause') G.mode = resumeTo; },
    stop() { if (G.mode === 'run' || G.mode === 'count' || G.mode === 'pause') over(); },
    lowerQuality() { if (ratio <= .7) return; ratio = Math.max(.7, ratio * .8); renderer.setPixelRatio(ratio); resize(); },
    dispose() {
      world.dispose();
      const seen = new Set();
      const drop = x => { if (x && !seen.has(x)) { seen.add(x); x.dispose?.(); } };
      scene.traverse(o => { drop(o.geometry); if (o.material) { drop(o.material.map); drop(o.material); } if (o.isInstancedMesh) o.dispose(); });
      [...sledGeo, ...gnomeGeo, models.cookie, padGeo, padMat, padMat.map, punchGeo, punchMat, punchMat.map, kugelGeo, kugelMat, kugelMat.map, ventMat, models.icicle, models.sheep, models.wagon.solid, models.wagon.light, models.barrel, models.pin, models.wave, meltMat, ...Object.values(models).flatMap(v => (v?.isBufferGeometry ? [v] : [])), ...models.band.map(b => b.tool), models.fire.solid, models.fire.light, models.spark, models.column, models.steamMat].forEach(drop);
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
