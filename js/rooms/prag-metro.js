// Tag 23 · Prager Metro: Netzplan, Fahrten und das Türen-Spielchen beim Umsteigen
import { SCENES, wichtel } from './prag-szenen.js';

const COLOR = { A: '#00a562', B: '#f8b322', C: '#cf003d' };
// Jede Fahrt: Abschnitte { Linie, Richtung, Ziel }. Beim Wechsel zwischen zwei Abschnitten wird umgestiegen.
const leg = (line, dir, to) => ({ line, dir, to });
const ROUTES = {
  'hbf>altstadt': [leg('C', 'Háje', 'Muzeum'), leg('A', 'Nemocnice Motol', 'Staroměstská')],
  'hbf>republik': [leg('C', 'Letňany', 'Florenc'), leg('B', 'Zličín', 'Náměstí Republiky')],
  'hbf>vysehrad': [leg('C', 'Háje', 'Vyšehrad')],
  'altstadt>republik': [leg('A', 'Depo Hostivař', 'Můstek'), leg('B', 'Černý Most', 'Náměstí Republiky')],
  'republik>altstadt': [leg('B', 'Zličín', 'Můstek'), leg('A', 'Nemocnice Motol', 'Staroměstská')],
  'altstadt>vysehrad': [leg('A', 'Depo Hostivař', 'Muzeum'), leg('C', 'Háje', 'Vyšehrad')],
  'vysehrad>altstadt': [leg('C', 'Letňany', 'Muzeum'), leg('A', 'Nemocnice Motol', 'Staroměstská')],
  'republik>vysehrad': [leg('B', 'Černý Most', 'Florenc'), leg('C', 'Háje', 'Vyšehrad')],
  'vysehrad>republik': [leg('C', 'Letňany', 'Florenc'), leg('B', 'Zličín', 'Náměstí Republiky')],
};
const MARKETS = ['altstadt', 'republik', 'vysehrad'];
const PASSENGERS = [['#c8102e', '#2b8a5a'], ['#e0a100', '#2f6fb8'], ['#7b2d8b', '#e07a1e']];
const DOORS = 4, NEED = 3, LIVES = 3;

let here = 'hbf', rides = 0; // bleibt beim Verlassen des Raums erhalten
export const currentScene = () => here;

const sleep = ms => new Promise(res => setTimeout(res, ms));
const gnome = (i, cls = '') => `<svg class="pm-gnome ${cls}" viewBox="-24 -108 48 114">${wichtel(0, 0, 1, ...PASSENGERS[i % 3])}</svg>`;
const badge = l => `<b class="pm-line" style="background:${COLOR[l]}">${l}</b>`;
const record = v => { try { if (v) localStorage.setItem('prag-metro-rekord', v); return Number(localStorage.getItem('prag-metro-rekord')) || 0; } catch { return 0; } };

// Netzplan (vereinfacht, Umsteigebahnhöfe wie in echt: Můstek A/B, Muzeum A/C, Florenc B/C)
function mapSvg() {
  const stop = (x, y, name, dx, dy, anchor = 'start') => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#17203c" stroke-width="3" /><text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}">${name}</text>`;
  const market = (id, x, y, dx, dy, anchor) => `<circle class="${id === here ? 'pm-here' : 'pm-goal'}" cx="${x}" cy="${y}" r="13" fill="${COLOR[SCENES[id].line]}" stroke="#fff" stroke-width="4" /><text class="big" x="${x + dx}" y="${y + dy}" text-anchor="${anchor}">${SCENES[id].station}</text>`;
  return `<svg class="pm-map" viewBox="0 0 480 290" role="img" aria-label="Vereinfachter Netzplan der Prager Metro">
    <path d="M84 14 Q 60 90 78 150 T 66 276" fill="none" stroke="#7ab8e0" stroke-width="20" opacity=".35" />
    <g fill="none" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 40 L110 90 L200 150 L280 200 L460 200" stroke="${COLOR.A}" /><path d="M40 210 L130 190 L200 150 L270 110 L350 80 L460 40" stroke="${COLOR.B}" /><path d="M350 15 V80 L330 140 L280 200 L262 270" stroke="${COLOR.C}" />
    </g>
    ${stop(200, 150, 'Můstek', -10, 25, 'end')}${stop(280, 200, 'Muzeum', 14, 24)}${stop(350, 80, 'Florenc', 14, 18)}
    ${here === 'hbf' ? market('hbf', 330, 140, 22, 6, 'start') : stop(330, 140, 'Hlavní nádraží', 14, 6)}
    ${market('altstadt', 110, 90, -8, 32, 'middle')}${market('republik', 270, 110, 12, -27, 'end')}${market('vysehrad', 266, 255, -22, 6, 'end')}
  </svg>`;
}

export function mountMetro(box, { toast }) {
  const svg = box.querySelector('.scene-svg'), wrap = box.querySelector('.scene-wrap');
  const stage = document.createElement('div');
  stage.className = 'pm-stage'; stage.hidden = true;
  const btn = document.createElement('button');
  btn.className = 'pm-btn'; btn.innerHTML = '<b>M</b> Metro fahren';
  box.append(btn, stage);
  const alive = () => stage.isConnected;
  const calm = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let busy = false;

  const center = () => { wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2; };
  function show(id) {
    here = id;
    svg.querySelectorAll('.d23-scene').forEach(g => g.classList.toggle('here', g.dataset.scene === id));
    center();
  }
  // Fundstücke pro Markt direkt aus der Szene ablesen
  function tally(id) {
    const all = [...svg.querySelectorAll(`[data-scene="${id}"] .spot:not(.decoy)`)];
    const got = all.filter(e => e.classList.contains('taken')).length;
    return got === all.length ? '✅ alles gefunden' : `🔎 ${got} von ${all.length} gefunden`;
  }

  function openMap() {
    if (busy) return;
    stage.hidden = false;
    stage.innerHTML = `
      <div class="pm-panel">
        <button class="pm-close" aria-label="Schließen">✕</button>
        <h3>🚇 Wohin soll es gehen?</h3>
        ${mapSvg()}
        <div class="pm-goals">${MARKETS.map(id => `<button class="pm-go" data-to="${id}" ${id === here ? 'disabled' : ''}>${badge(SCENES[id].line)}<span><strong>${SCENES[id].name}</strong><small>${id === here ? '📍 Hier bist du · ' : ''}${tally(id)}</small></span></button>`).join('')}</div>
      </div>`;
    stage.querySelector('.pm-close').onclick = () => { stage.hidden = true; };
    stage.querySelectorAll('.pm-go').forEach(b => { b.onclick = () => travel(b.dataset.to); });
  }

  async function travel(to) {
    const route = ROUTES[`${here}>${to}`];
    if (!route || busy) return;
    busy = true; btn.hidden = true;
    try {
      // Direktfahrt ab Hauptbahnhof: das Türen-Spiel kommt gleich beim Einsteigen
      if (route.length === 1) await doorGame(SCENES[here].station, null, route[0]);
      for (let i = 0; i < route.length && alive(); i++) {
        await ride(route[i]);
        if (route[i + 1] && alive()) await doorGame(route[i].to, route[i].line, route[i + 1]);
      }
      if (!alive()) return;
      rides++;
      show(to);
      toast(`Willkommen: ${SCENES[to].name}! 🎄`);
    } finally {
      busy = false; btn.hidden = false; stage.hidden = true; stage.innerHTML = '';
    }
  }

  // Fahrt durch den Tunnel
  async function ride(l) {
    stage.hidden = false;
    stage.innerHTML = `
      <div class="pm-ride" style="--line:${COLOR[l.line]}">
        <div class="pm-sign">${badge(l.line)} Richtung ${l.dir}</div>
        <div class="pm-window"><div class="pm-tunnel"></div><div class="pm-tunnel two"></div></div>
        <div class="pm-window"><div class="pm-tunnel"></div><div class="pm-tunnel two"></div></div>
        <div class="pm-seats">${gnome(0)}${gnome(1)}${gnome(2)}</div>
        <div class="pm-say">„Příští stanice: <b>${l.to}</b>“<small>Nächste Station: ${l.to}</small></div>
      </div>`;
    await sleep(calm ? 1200 : 2400);
  }

  // Das Spielchen: Immer die Tür antippen, die gerade aufgeht. 3 Treffer = alle Wichtel an Bord.
  function doorGame(station, from, l) {
    return new Promise(resolve => {
      const level = Math.min(rides, 3);
      let hits = 0, lives = LIVES, fails = 0, open = null, last = -1, run = 0, times = [], lock = false;
      stage.hidden = false;
      stage.innerHTML = `
        <div class="pm-game" style="--line:${COLOR[l.line]}">
          <div class="pm-head"><div class="pm-sign">${station}</div><div class="pm-sub">${from ? `Umsteigen ${badge(from)} → ${badge(l.line)}` : `Einsteigen ${badge(l.line)}`} Richtung ${l.dir}</div></div>
          <div class="pm-status"><span class="pm-in"></span><span class="pm-lives"></span></div>
          <div class="pm-track"><div class="pm-train">${Array.from({ length: DOORS }, (_, i) => `
            <button class="pm-door" data-i="${i}" aria-label="Tür ${i + 1}"><i class="pm-lamp"></i><span class="pm-inside"></span><span class="pm-leaf l"></span><span class="pm-leaf r"></span><em></em></button>`).join('')}</div></div>
          <div class="pm-floor"><div class="pm-queue"></div></div>
          <div class="pm-msg" aria-live="polite"></div>
          <div class="pm-card"></div>
        </div>`;
      const $ = s => stage.querySelector(s), doors = [...stage.querySelectorAll('.pm-door')];
      const train = $('.pm-train'), msg = $('.pm-msg'), card = $('.pm-card');
      const status = () => {
        $('.pm-in').textContent = `An Bord: ${hits} von ${NEED}`;
        $('.pm-lives').textContent = '❤️'.repeat(lives) + '🤍'.repeat(LIVES - lives);
        $('.pm-queue').innerHTML = Array.from({ length: NEED - hits }, (_, i) => gnome(i + hits)).join('');
      };
      const say = (t, cls = '') => { msg.textContent = t; msg.className = 'pm-msg ' + cls; void msg.offsetWidth; msg.classList.add('pop'); };
      const shut = () => { doors.forEach(d => d.classList.remove('open', 'full')); open = null; };
      const flash = (d, cls, t) => { d.classList.remove('hit', 'bonk'); void d.offsetWidth; d.classList.add(cls); d.querySelector('em').textContent = t; setTimeout(() => d.classList.remove(cls), 650); };

      function lose(text, d) {
        lives--; status(); say(text, 'bad'); if (d) flash(d, 'bonk', '✖');
        if (lives > 0) return true;
        run++; shut(); lock = true; fails++;
        train.className = 'pm-train leaving';
        setTimeout(() => alive() && intro(true), 1000);
        return false;
      }

      async function loop(id) {
        const ok = () => alive() && id === run;
        await sleep(700);
        while (ok()) {
          await sleep(320 + Math.random() * 650);
          if (!ok()) return;
          const pick = not => { let i; do i = Math.floor(Math.random() * DOORS); while (not.includes(i)); return i; };
          const good = pick([last]); last = good;
          const trap = level >= 1 && Math.random() < 0.25 + level * 0.12 ? pick([good]) : -1; // überfüllter Wagen
          const span = ([1250, 1050, 900, 800][level]) * (1 + fails * 0.25) * (calm ? 1.3 : 1);
          doors[good].classList.add('open');
          if (trap >= 0) doors[trap].classList.add('open', 'full');
          open = { good, trap, at: performance.now(), taken: false };
          const mine = open;
          await sleep(span);
          if (!ok()) return;
          if (!mine.taken) { shut(); shut.at = performance.now(); if (!lose('Zu langsam – Tür zu!')) return; }
          await sleep(180);
        }
      }

      function tap(i) {
        if (lock || !alive()) return;
        const d = doors[i];
        if (open && !open.taken && i === open.good) {
          const ms = Math.round(performance.now() - open.at);
          open.taken = true; hits++; times.push(ms);
          flash(d, 'hit', `${ms} ms`); shut(); status();
          say(['Hopp, drin!', 'Geschafft!', 'Alle an Bord!'][hits - 1] || 'Drin!', 'good');
          if (hits >= NEED) win();
        } else if (open && i === open.trap) { open.taken = true; shut(); lose('Der Wagen ist voll!', d); }
        else if (!open && performance.now() - (shut.at || 0) < 350) return; // nur knapp verpasst, nicht doppelt bestrafen
        else if (open?.taken) return;
        else lose('Autsch, die ist noch zu!', d);
      }

      function win() {
        run++; lock = true;
        const best = Math.min(...times), old = record();
        const isNew = !old || best < old;
        if (isNew) record(best);
        setTimeout(() => {
          if (!alive()) return resolve();
          say('„Ukončete výstup a nástup, dveře se zavírají!“', 'good');
          train.className = 'pm-train leaving';
        }, 700);
        setTimeout(() => { if (alive()) toast(`⚡ Schnellster Türgriff: ${best} ms${isNew ? ' – neuer Rekord!' : ` · Rekord: ${old} ms`}`); resolve(); }, 2300);
      }

      function begin() {
        card.hidden = true; hits = 0; lives = LIVES; times = []; last = -1; lock = false; shut(); status();
        train.className = 'pm-train arriving'; say('Achtung …');
        loop(++run);
      }

      function intro(again) {
        status(); card.hidden = false;
        card.innerHTML = again
          ? `<h3>Zug verpasst! 🚇💨</h3><p>Kein Problem, der nächste kommt sofort. Die Türen bleiben jetzt etwas länger offen.</p><button class="btn" data-go>Nächster Zug</button>${fails >= 2 ? '<button class="btn ghost" data-skip>🎫 Schaffner um Hilfe bitten</button>' : ''}`
          : `<h3>${from ? 'Schnell umsteigen!' : 'Schnell einsteigen!'}</h3><p>Tippe immer auf die Tür, die <b>gerade aufgeht</b>. Bring alle 3 Wichtel an Bord, bevor 3 Versuche daneben gehen.${level >= 1 ? '<br>Vorsicht: <b class="pm-red">Rote Türen</b> gehören zu vollen Wagen!' : ''}</p><button class="btn" data-go>Los geht’s!</button>`;
        card.querySelector('[data-go]').onclick = begin;
        const skip = card.querySelector('[data-skip]');
        if (skip) skip.onclick = () => { run++; toast('Der Schaffner hält euch lächelnd die Tür auf. 🎫'); resolve(); };
      }

      doors.forEach((d, i) => {
        d.addEventListener('pointerdown', e => { e.preventDefault(); tap(i); });
        d.addEventListener('click', e => { if (e.detail === 0) tap(i); }); // Tastatur
      });
      intro(false);
    });
  }

  btn.onclick = openMap;
  svg.addEventListener('click', e => { if (e.target.closest('[data-metro]')) openMap(); });
  // Prüfwerkzeug (tools/test-room.cjs): Szene mit einem bestimmten Versteck zeigen
  svg.addEventListener('zeige-spot', e => { const g = svg.querySelector(`.spot[data-spot="${e.detail}"]`)?.closest('.d23-scene'); if (g) show(g.dataset.scene); });
}
