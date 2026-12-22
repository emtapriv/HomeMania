#!/usr/bin/env node
// Prüft einen Tagesraum gegen die Spielmechanik und spielt ihn im Browser durch.
//   node tools/test-room.cjs <tag> [screenshot.png]
// Exit-Code 0 = alles in Ordnung, 1 = Fehler (werden aufgelistet).

const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

const day = Number(process.argv[2]);
const shot = process.argv[3] || path.join(process.cwd(), `room-${day}.png`);
const root = path.join(__dirname, '..');
const port = 8200 + Math.floor(Math.random() * 500);

(async () => {
  const problems = [];
  const server = spawn('python3', ['-m', 'http.server', String(port)], { cwd: root, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    const base = `http://localhost:${port}/?demo&tag=${day}&wichtel=testwichtel`;

    // ── Statische Prüfung der Raumdaten ──
    await page.goto(`http://localhost:${port}/index.html?demo`);
    const info = await page.evaluate(async d => {
      const { ROOMS } = await import('./js/rooms/index.js');
      const { GIFT_BY_ID } = await import('./js/catalog.js');
      const { STATIONS } = await import('./js/config.js');
      const { P, isFar } = await import('./js/map.js');
      const room = ROOMS[d];
      if (!room) return { missing: true };
      const svg = room.buildSvg();
      const spots = room.spots.map(s => ({ ...s, inSvg: svg.includes(`data-spot="${s.id}"`), known: s.kind !== 'gift' || !!GIFT_BY_ID[s.giftId] }));
      const st = STATIONS[d];
      return { day: room.day, title: room.title, intro: room.intro, spots, station: st || null, stationXY: st && !isFar(st) ? P(st.lon, st.lat) : null, far: st ? isFar(st) : false, svgLen: svg.length, hasPrologue: !!room.prologue };
    }, day);
    if (info.missing) throw new Error(`Kein Raum für Tag ${day} in js/rooms/index.js registriert.`);
    const gifts = info.spots.filter(s => s.kind === 'gift');
    const msgs = info.spots.filter(s => s.kind === 'message');
    const decoys = info.spots.filter(s => s.kind === 'decoy');
    if (info.day !== day) problems.push(`room.day ist ${info.day}, erwartet ${day}`);
    if (!info.title || !info.intro) problems.push('Titel oder Einleitung fehlt');
    if (gifts.length < 5 || gifts.length > 7) problems.push(`${gifts.length} Geschenke – erlaubt sind 5 bis 7 (Ziel: 6)`);
    if (msgs.length !== 1) problems.push(`${msgs.length} Briefe – es muss genau 1 sein`);
    if (decoys.length < 1) problems.push('Mindestens eine Ablenkung (decoy) mit Text einbauen');
    for (const s of decoys) if (!s.text) problems.push(`Ablenkung "${s.id}" hat keinen Text`);
    const ids = info.spots.map(s => s.id);
    if (new Set(ids).size !== ids.length) problems.push('Doppelte Spot-IDs');
    for (const s of info.spots) {
      if (!s.inSvg) problems.push(`Spot "${s.id}" fehlt im SVG (data-spot)`);
      if (!s.known) problems.push(`Geschenk "${s.giftId}" gibt es nicht in js/catalog.js`);
    }
    if (new Set(gifts.map(g => g.giftId)).size !== gifts.length) problems.push('Ein Geschenk kommt doppelt vor');
    if (!info.station) problems.push(`Keine Station für Tag ${day} in js/config.js → STATIONS`);
    else if (!info.far) {
      const [x, y] = info.stationXY;
      if (x < 40 || x > 1560 || y < 60 || y > 860) problems.push(`Station ${info.station.name} liegt außerhalb der Karte (${x}, ${y})`);
    }

    // ── Durchspielen im Browser ──
    await page.evaluate(() => localStorage.clear());
    await page.evaluate(() => localStorage.setItem('wichtel-advent-demo-2026', JSON.stringify({
      wichtel: { tannenzapf: { points: 0, briefing: true, traits: { beruf: { cat: 'it' }, hobby: { cat: 'musik' }, genuss: { cat: 'schoko' }, ort: { cat: 'berge' } } } },
      found: {}, gifts: {}, sends: {}, deliveries: {}, designs: {},
    })));
    await page.goto(base.replace('testwichtel', 'tannenzapf'));
    await page.waitForTimeout(1000);
    for (let i = 0; i < 4 && await page.$('#sheet:not([hidden])'); i++) { await page.click('#sheet .close'); await page.waitForTimeout(300); }
    await page.click(`[data-day="${day}"]`, { force: true });
    if (await page.$('.map.show-world')) { await page.waitForTimeout(1000); await page.click(`.world-svg .pin[data-day="${day}"]`, { force: true }); } // Fernziel: über die Europa-Ansicht
    await page.waitForTimeout(1000);
    if (info.hasPrologue) {
      if (!(await page.$('.prologue'))) problems.push('Prolog startet nicht automatisch');
      await page.waitForTimeout(2500);
      await page.screenshot({ path: shot.replace(/\.png$/, '-prolog.png') });
      await page.click('.prologue-skip');
      await page.waitForTimeout(900);
      if (await page.$('.prologue')) problems.push('Prolog lässt sich nicht überspringen');
    }
    if (!(await page.$('.scene-svg'))) problems.push('Raum öffnet sich nicht über die Karte');
    else {
      for (const s of [...gifts, ...msgs]) {
        const sel = `.spot[data-spot="${s.id}"]`;
        await page.$eval('.scene-svg', (e, id) => e.dispatchEvent(new CustomEvent('zeige-spot', { detail: id })), s.id); // Räume mit mehreren Szenen
        await page.$eval(sel, e => e.scrollIntoView({ block: 'center', inline: 'center' }));
        await page.waitForTimeout(150);
        const hit = await page.$eval(sel, e => {
          const r = e.getBoundingClientRect();
          if (r.width < 18 || r.height < 18) return `zu klein (${Math.round(r.width)}×${Math.round(r.height)} px) – kaum antippbar`;
          const pts = [[.5, .5], [.3, .5], [.7, .5], [.5, .3], [.5, .7]];
          const hits = pts.filter(([fx, fy]) => document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy)?.closest('.spot') === e);
          if (!hits.length) return 'wird von anderen Elementen verdeckt';
          if (hits.length < 3) return `nur an ${hits.length} von 5 Prüfpunkten antippbar – Trefferfläche vergrößern (z. B. transparentes rect)`;
          return 'ok';
        });
        if (hit !== 'ok') { problems.push(`Spot "${s.id}": ${hit}`); continue; }
        await page.click(sel, { force: true });
        await page.waitForTimeout(1300);
        const sheetText = await page.textContent('#sheetBody').catch(() => '');
        if (s.kind === 'gift' && !sheetText.includes('Gefunden')) problems.push(`Spot "${s.id}": Geschenk wird nicht gefunden`);
        if (s.kind === 'message' && !sheetText.includes('Brief vom')) problems.push(`Spot "${s.id}": Brief öffnet sich nicht`);
        if (await page.$('#sheet:not([hidden])')) await page.click('#sheetBody [data-act=close]').catch(() => page.click('#sheet .close'));
        await page.waitForTimeout(200);
      }
      const progress = await page.textContent('#roomProgress');
      if (!progress.includes(`${gifts.length} von ${gifts.length}`)) problems.push(`Fortschritt stimmt nicht: "${progress}"`);
      await page.$eval('.scene', e => e.scrollIntoView({ block: 'center' }));
      await page.screenshot({ path: shot });
    }
    // Handy-Ansicht
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    mobile.on('pageerror', e => errors.push('mobil: ' + e.message));
    await mobile.goto(base.replace('testwichtel', 'tannenzapf'));
    await mobile.waitForTimeout(800);
    for (let i = 0; i < 4 && await mobile.$('#sheet:not([hidden])'); i++) { await mobile.click('#sheet .close'); await mobile.waitForTimeout(300); }
    await mobile.click(`[data-day="${day}"]`, { force: true });
    if (await mobile.$('.map.show-world')) { await mobile.waitForTimeout(1000); await mobile.click(`.world-svg .pin[data-day="${day}"]`, { force: true }); } // Fernziel: über die Europa-Ansicht
    await mobile.waitForTimeout(800);
    if (await mobile.$('.prologue-skip')) { await mobile.click('.prologue-skip'); await mobile.waitForTimeout(900); }
    await mobile.screenshot({ path: shot.replace(/\.png$/, '-mobil.png') });

    for (const e of errors) problems.push('Browserfehler: ' + e);
    console.log(`Tag ${day}: „${info.title}“ – ${gifts.length} Geschenke, ${msgs.length} Brief, ${decoys.length} Ablenkungen, Station: ${info.station?.name || '–'}`);
    console.log(`Screenshots: ${shot} (+ -mobil.png)`);
  } catch (e) {
    problems.push(e.message);
  } finally {
    await browser.close();
    server.kill();
  }
  if (problems.length) {
    console.log('\n❌ PROBLEME:\n- ' + problems.join('\n- '));
    process.exit(1);
  }
  console.log('✅ Alle Prüfungen bestanden.');
})();
