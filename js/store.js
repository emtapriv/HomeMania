// Datenhaltung: Firebase Firestore (online, alle Geräte) oder Demo-Modus (localStorage, nur dieses Gerät).
//
// Sammlungen:
//   wichtel/{id}        Steckbrief + Punkte           { traits:{beruf:{cat,text},…}, points }
//   found/{id}          Gefundenes                    { items:{'d1-uhr':true}, msgs:{'1':true} }
//   gifts/{auto}        Geschenk-Exemplare            { giftId, owner, status, from, sendId, auto, foundDay, deliveredDay }
//                       status: inventory | queued | delivered | kept
//   sends/{auto}        Versandprotokoll (für den Absender) { from, to, giftId, giftDoc, sentDay, deliveredDay, result }
//   found/{id}.wer       Tipps im Zielraum             { wichtelId: pid }
//   found/_finale        Echte Namen (Spielleitung)    { map: { wichtelId: { pid, name } } }
//   wichtel/_finale      Zielraum für alle             { names: [{ pid, name }], revealed, map (erst nach der Auflösung) }
//   designs/rennen-{id} Startraum und Rennstand        siehe rennen-netz.js
//   deliveries/day-N    Sperre, damit die Tagespost nur einmal verteilt wird

import { WICHTEL, GAME } from './config.js';
import { pickFittingGift } from './catalog.js';

const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

// Was die Mitspieler vom Zielraum sehen dürfen: bis zur Auflösung nur die alphabetische Namensliste
function publicFinale(map, revealed) {
  const names = Object.values(map).map(({ pid, name }) => ({ pid, name })).sort((a, b) => a.name.localeCompare(b.name, 'de'));
  return { names, revealed, map: revealed ? map : null, updatedAt: Date.now() };
}

function buildDeliveryPlan(day, queued, profiles, express = false) {
  // queued: [{id, to, sentDay, sentAt, sendId}] → pro Wichtel ein Paket (Express-Post: alle wartenden Pakete)
  const plan = [];
  for (const w of WICHTEL) {
    const mine = queued
      .filter(g => g.owner === w.id && g.sentDay < day)
      .sort((a, b) => (a.sentAt || 0) - (b.sentAt || 0));
    if (mine.length) (express ? mine : mine.slice(0, 1)).forEach(gift => plan.push({ type: 'queued', gift, to: w.id }));
    else plan.push({ type: 'auto', to: w.id, giftId: pickFittingGift(profiles[w.id]) });
  }
  return plan;
}

// ───────────────────────── Demo / localStorage ─────────────────────────
class LocalStore {
  constructor() {
    this.key = 'wichtel-advent-demo-' + GAME.year;
    this.listeners = new Set();
    this.mode = 'demo';
    window.addEventListener('storage', e => { if (e.key === this.key) this.emit(); });
  }
  load() {
    try { return JSON.parse(localStorage.getItem(this.key)) || this.empty(); } catch { return this.empty(); }
  }
  empty() { return { wichtel: {}, found: {}, gifts: {}, sends: {}, deliveries: {}, designs: {} }; }
  save(db) { localStorage.setItem(this.key, JSON.stringify(db)); this.emit(); }
  emit() { for (const l of this.listeners) l(); }
  async init() {}

  subscribe(me, cb) {
    const fire = () => {
      const db = this.load();
      cb({
        profiles: db.wichtel,
        gifts: Object.entries(db.gifts).filter(([, g]) => g.owner === me).map(([id, g]) => ({ id, ...g })),
        sends: Object.entries(db.sends).filter(([, s]) => s.from === me).map(([id, s]) => ({ id, ...s })),
        found: db.found[me] || { items: {}, msgs: {} },
      });
    };
    this.listeners.add(fire);
    fire();
    return () => this.listeners.delete(fire);
  }
  async saveProfile(me, traits) {
    const db = this.load();
    db.wichtel[me] = { points: 0, ...db.wichtel[me], traits, updatedAt: Date.now() };
    this.save(db);
  }
  async collect(me, itemKey, giftId, day) {
    const db = this.load();
    const f = db.found[me] ||= { items: {}, msgs: {} };
    if (f.items[itemKey]) return false;
    f.items[itemKey] = true;
    db.gifts[rid()] = { giftId, owner: me, status: 'inventory', foundDay: day, createdAt: Date.now() };
    this.save(db);
    return true;
  }
  async readMessage(me, day) {
    const db = this.load();
    const f = db.found[me] ||= { items: {}, msgs: {} };
    f.msgs[day] = true;
    this.save(db);
  }
  async sendGift(me, giftDocId, to, day) {
    const db = this.load();
    const g = db.gifts[giftDocId];
    if (!g || g.owner !== me || g.status !== 'inventory') throw new Error('Geschenk nicht verfügbar');
    const sendId = rid();
    db.sends[sendId] = { from: me, to, giftId: g.giftId, giftDoc: giftDocId, sentDay: day, sentAt: Date.now(), result: null };
    Object.assign(g, { owner: to, status: 'queued', from: me, sendId, sentDay: day, sentAt: Date.now(), auto: false });
    this.save(db);
  }
  async openPackage(me, giftDocId, matches, points) {
    const db = this.load();
    const g = db.gifts[giftDocId];
    if (!g || g.owner !== me || g.status !== 'delivered') return;
    if (g.auto || matches) g.status = 'kept'; else g.status = 'inventory';
    g.openedAt = Date.now();
    if (!g.auto && g.sendId && db.sends[g.sendId]) {
      db.sends[g.sendId].result = matches ? 'match' : 'miss';
      if (matches) {
        const p = db.wichtel[g.from] ||= { points: 0 };
        p.points = (p.points || 0) + points;
      }
    }
    this.save(db);
  }
  async runDeliveries(today, { express = false } = {}) {
    const db = this.load();
    let changed = false;
    for (let d = 1; d <= today; d++) {
      if (db.deliveries['day-' + d]?.done) continue;
      const queued = Object.entries(db.gifts).filter(([, g]) => g.status === 'queued').map(([id, g]) => ({ id, ...g }));
      for (const p of buildDeliveryPlan(d, queued, db.wichtel, express)) {
        if (p.type === 'queued') {
          Object.assign(db.gifts[p.gift.id], { status: 'delivered', deliveredDay: d });
          if (db.sends[p.gift.sendId]) db.sends[p.gift.sendId].deliveredDay = d;
        } else {
          db.gifts[rid()] = { giftId: p.giftId, owner: p.to, status: 'delivered', auto: true, from: 'nordpol', deliveredDay: d, createdAt: Date.now() };
        }
      }
      db.deliveries['day-' + d] = { done: true, at: Date.now() };
      changed = true;
    }
    if (express) {
      // Rückstau auflösen: alles, was vor heute verschickt wurde, liegt spätestens jetzt im Briefkasten
      for (const [id, g] of Object.entries(db.gifts)) {
        if (g.status === 'queued' && g.sentDay < today) {
          Object.assign(g, { status: 'delivered', deliveredDay: today });
          if (db.sends[g.sendId]) db.sends[g.sendId].deliveredDay = today;
          changed = true;
        }
      }
    }
    if (changed) this.save(db);
  }
  async touch(me, data) {
    const db = this.load();
    db.wichtel[me] = { points: 0, ...db.wichtel[me], ...data };
    localStorage.setItem(this.key, JSON.stringify(db));
  }
  async getOverview() {
    const db = this.load();
    const list = o => Object.entries(o || {}).map(([id, v]) => ({ id, ...v }));
    return { profiles: db.wichtel, found: db.found, gifts: list(db.gifts), sends: list(db.sends), designs: db.designs || {}, push: {}, broadcasts: list(db.broadcasts) };
  }
  async saveBroadcast(data) {
    const db = this.load();
    db.broadcasts ||= {};
    db.broadcasts[rid()] = { ...data, status: 'demo' };
    localStorage.setItem(this.key, JSON.stringify(db));
  }
  async savePush() { throw new Error('Erinnerungen gibt es nur im echten Spiel, nicht im Demo-Modus.'); }
  async deletePush() {}
  async getDesign(day) { return this.load().designs?.[day] || null; }
  async saveGuess(me, day, pick, correct, points) {
    const db = this.load();
    const f = db.found[me] ||= { items: {}, msgs: {} };
    (f.guesses ||= {})[day] = { pick, correct, at: Date.now() };
    if (correct) { const p = db.wichtel[me] ||= { points: 0 }; p.points = (p.points || 0) + points; }
    this.save(db);
  }
  async saveDesign(day, me, data) {
    const db = this.load();
    db.designs ||= {};
    db.designs[day] = { ...db.designs[day], ...data, day, by: me, updatedAt: Date.now(), status: 'eingereicht' };
    this.save(db);
  }
  async getFinale() { return this.load().found._finale?.map || {}; }
  async saveFinale(map, revealed) {
    const db = this.load();
    db.found._finale = { map };
    db.wichtel._finale = publicFinale(map, revealed);
    this.save(db);
  }
  async saveWho(me, wer) {
    const db = this.load();
    (db.found[me] ||= { items: {}, msgs: {} }).wer = wer;
    this.save(db);
  }
  // Startraum: In der Demo gibt es keine anderen Geräte
  watchRace(cb) { cb([]); return () => {}; }
  async putRace() {}
  reset() { localStorage.removeItem(this.key); this.emit(); }
}

// ───────────────────────── Firebase Firestore ─────────────────────────
const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';

class FirebaseStore {
  constructor(config) { this.config = config; this.mode = 'online'; }

  async init() {
    const [{ initializeApp }, auth, fs] = await Promise.all([
      import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js'),
    ]);
    this.fs = fs;
    const app = initializeApp(this.config);
    try {
      const cred = await auth.signInAnonymously(auth.getAuth(app));
      this.uid = cred.user?.uid;
    } catch (e) {
      e.step = 'Anmeldung'; throw e;
    }
    this.db = fs.getFirestore(app);
  }

  subscribe(me, cb, onError = () => {}) {
    const { collection, doc, onSnapshot, query, where } = this.fs;
    const state = { profiles: {}, gifts: [], sends: [], found: { items: {}, msgs: {} } };
    let ready = 0;
    const emit = () => { if (ready >= 4) cb({ ...state }); };
    const once = () => { let first = true; return () => { if (first) { first = false; ready++; } emit(); }; };
    const onErr = what => e => { e.step = `Lesen: ${what} · Projekt ${this.config.projectId} · Nutzer ${this.uid ? 'angemeldet' : 'NICHT angemeldet'}`; console.error('Firestore:', e); onError(e); };
    const t1 = once(), t2 = once(), t3 = once(), t4 = once();
    const unsubs = [
      onSnapshot(collection(this.db, 'wichtel'), s => {
        state.profiles = Object.fromEntries(s.docs.map(d => [d.id, d.data()])); t1();
      }, onErr('wichtel')),
      onSnapshot(query(collection(this.db, 'gifts'), where('owner', '==', me)), s => {
        state.gifts = s.docs.map(d => ({ id: d.id, ...d.data() })); t2();
      }, onErr('gifts')),
      onSnapshot(query(collection(this.db, 'sends'), where('from', '==', me)), s => {
        state.sends = s.docs.map(d => ({ id: d.id, ...d.data() })); t3();
      }, onErr('sends')),
      onSnapshot(doc(this.db, 'found', me), s => {
        state.found = s.exists() ? { items: {}, msgs: {}, ...s.data() } : { items: {}, msgs: {} }; t4();
      }, onErr('found')),
    ];
    return () => unsubs.forEach(u => u());
  }

  async saveProfile(me, traits) {
    const { doc, setDoc } = this.fs;
    await setDoc(doc(this.db, 'wichtel', me), { traits, updatedAt: Date.now() }, { merge: true });
  }

  async collect(me, itemKey, giftId, day) {
    const { doc, collection, runTransaction } = this.fs;
    const foundRef = doc(this.db, 'found', me);
    const giftRef = doc(collection(this.db, 'gifts'));
    return runTransaction(this.db, async tx => {
      const s = await tx.get(foundRef);
      const data = s.exists() ? s.data() : {};
      if (data.items?.[itemKey]) return false;
      tx.set(foundRef, { items: { [itemKey]: true } }, { merge: true });
      tx.set(giftRef, { giftId, owner: me, status: 'inventory', foundDay: day, createdAt: Date.now() });
      return true;
    });
  }

  async readMessage(me, day) {
    const { doc, setDoc } = this.fs;
    await setDoc(doc(this.db, 'found', me), { msgs: { [day]: true } }, { merge: true });
  }

  async sendGift(me, giftDocId, to, day) {
    const { doc, collection, runTransaction } = this.fs;
    const giftRef = doc(this.db, 'gifts', giftDocId);
    const sendRef = doc(collection(this.db, 'sends'));
    await runTransaction(this.db, async tx => {
      const s = await tx.get(giftRef);
      const g = s.data();
      if (!g || g.owner !== me || g.status !== 'inventory') throw new Error('Geschenk nicht verfügbar');
      const now = Date.now();
      tx.set(sendRef, { from: me, to, giftId: g.giftId, giftDoc: giftDocId, sentDay: day, sentAt: now, result: null });
      tx.update(giftRef, { owner: to, status: 'queued', from: me, sendId: sendRef.id, sentDay: day, sentAt: now, auto: false });
    });
  }

  async openPackage(me, giftDocId, matches, points) {
    const { doc, runTransaction, increment } = this.fs;
    const giftRef = doc(this.db, 'gifts', giftDocId);
    await runTransaction(this.db, async tx => {
      const s = await tx.get(giftRef);
      const g = s.data();
      if (!g || g.owner !== me || g.status !== 'delivered') return;
      tx.update(giftRef, { status: g.auto || matches ? 'kept' : 'inventory', openedAt: Date.now() });
      if (!g.auto && g.sendId) {
        tx.update(doc(this.db, 'sends', g.sendId), { result: matches ? 'match' : 'miss' });
        if (matches) tx.set(doc(this.db, 'wichtel', g.from), { points: increment(points) }, { merge: true });
      }
    });
  }

  async touch(me, data) {
    const { doc, setDoc } = this.fs;
    await setDoc(doc(this.db, 'wichtel', me), data, { merge: true });
  }

  async getOverview() {
    const { collection, getDocs } = this.fs;
    const names = ['wichtel', 'found', 'gifts', 'sends', 'designs', 'push', 'broadcast'];
    const [w, f, g, se, de, pu, br] = await Promise.all(names.map(c => getDocs(collection(this.db, c)).catch(() => ({ docs: [] }))));
    const map = snap => Object.fromEntries(snap.docs.map(d => [d.id, d.data()]));
    const list = snap => snap.docs.map(d => ({ id: d.id, ...d.data() }));
    return { profiles: map(w), found: map(f), gifts: list(g), sends: list(se), designs: map(de), push: map(pu), broadcasts: list(br) };
  }

  async saveBroadcast(data) {
    const { collection, addDoc } = this.fs;
    await addDoc(collection(this.db, 'broadcast'), data);
  }

  async savePush(id, data) {
    const { doc, setDoc } = this.fs;
    await setDoc(doc(this.db, 'push', id), data);
  }

  async deletePush(id) {
    const { doc, deleteDoc } = this.fs;
    await deleteDoc(doc(this.db, 'push', id));
  }

  async saveGuess(me, day, pick, correct, points) {
    const { doc, setDoc, increment } = this.fs;
    await setDoc(doc(this.db, 'found', me), { guesses: { [day]: { pick, correct, at: Date.now() } } }, { merge: true });
    if (correct) await setDoc(doc(this.db, 'wichtel', me), { points: increment(points) }, { merge: true });
  }

  // Startraum und Mehrspielerrennen (siehe rennen-netz.js)
  watchRace(cb, onError) {
    const { collection, onSnapshot, query, where } = this.fs;
    return onSnapshot(query(collection(this.db, 'designs'), where('rennen', '==', true)),
      s => cb(s.docs.map(d => ({ ...d.data(), id: d.id.replace('rennen-', '') }))), onError);
  }

  async putRace(me, data) {
    const { doc, setDoc } = this.fs;
    await setDoc(doc(this.db, 'designs', 'rennen-' + me), data, { mergeFields: Object.keys(data) });
  }

  async getFinale() {
    const { doc, getDoc } = this.fs;
    const snap = await getDoc(doc(this.db, 'found', '_finale'));
    return snap.exists() ? snap.data().map || {} : {};
  }

  async saveFinale(map, revealed) {
    const { doc, writeBatch } = this.fs;
    const batch = writeBatch(this.db);
    batch.set(doc(this.db, 'found', '_finale'), { map });
    batch.set(doc(this.db, 'wichtel', '_finale'), publicFinale(map, revealed));
    await batch.commit();
  }

  async saveWho(me, wer) {
    const { doc, setDoc } = this.fs;
    await setDoc(doc(this.db, 'found', me), { wer }, { mergeFields: ['wer'] });
  }

  async getDesign(day) {
    const { doc, getDoc } = this.fs;
    const snap = await getDoc(doc(this.db, 'designs', String(day)));
    return snap.exists() ? snap.data() : null;
  }

  async saveDesign(day, me, data) {
    const { doc, setDoc } = this.fs;
    await setDoc(doc(this.db, 'designs', String(day)), { ...data, day, by: me, updatedAt: Date.now(), status: 'eingereicht' }, { merge: true });
  }

  async runDeliveries(today, { express = false } = {}) {
    const { doc, collection, getDocs, query, where, runTransaction, writeBatch } = this.fs;
    let snap;
    try { snap = await getDocs(collection(this.db, 'deliveries')); } catch (e) {
      e.step = `Lesen: deliveries · Projekt ${this.config.projectId} · Nutzer ${this.uid ? 'angemeldet' : 'NICHT angemeldet'}`; throw e;
    }
    const done = new Set(snap.docs.filter(d => d.data().done).map(d => d.id));
    for (let d = 1; d <= today; d++) {
      const lockRef = doc(this.db, 'deliveries', 'day-' + d);
      if (done.has(lockRef.id)) continue;
      const claimed = await runTransaction(this.db, async tx => {
        const s = await tx.get(lockRef);
        if (s.exists() && (s.data().done || Date.now() - (s.data().claimedAt || 0) < 120000)) return false;
        tx.set(lockRef, { claimedAt: Date.now(), done: false });
        return true;
      });
      if (!claimed) continue;
      const [qs, ps] = await Promise.all([
        getDocs(query(collection(this.db, 'gifts'), where('status', '==', 'queued'))),
        getDocs(collection(this.db, 'wichtel')),
      ]);
      const queued = qs.docs.map(x => ({ id: x.id, ...x.data() }));
      const profiles = Object.fromEntries(ps.docs.map(x => [x.id, x.data()]));
      const batch = writeBatch(this.db);
      for (const p of buildDeliveryPlan(d, queued, profiles, express)) {
        if (p.type === 'queued') {
          batch.update(doc(this.db, 'gifts', p.gift.id), { status: 'delivered', deliveredDay: d });
          if (p.gift.sendId) batch.update(doc(this.db, 'sends', p.gift.sendId), { deliveredDay: d });
        } else {
          batch.set(doc(collection(this.db, 'gifts')), {
            giftId: p.giftId, owner: p.to, status: 'delivered', auto: true, from: 'nordpol', deliveredDay: d, createdAt: Date.now(),
          });
        }
      }
      batch.set(lockRef, { done: true, claimedAt: Date.now() });
      await batch.commit();
    }
    if (express) {
      // Rückstau auflösen: alles, was vor heute verschickt wurde, liegt spätestens jetzt im Briefkasten
      const qs = await getDocs(query(collection(this.db, 'gifts'), where('status', '==', 'queued')));
      const late = qs.docs.filter(x => x.data().sentDay < today);
      if (late.length) {
        const batch = writeBatch(this.db);
        for (const x of late) {
          batch.update(x.ref, { status: 'delivered', deliveredDay: today });
          if (x.data().sendId) batch.update(doc(this.db, 'sends', x.data().sendId), { deliveredDay: today });
        }
        await batch.commit();
      }
    }
  }
}

export async function createStore() {
  let config = null;
  try { config = (await import('./firebase-config.js?t=' + Date.now())).FIREBASE_CONFIG; } catch { /* keine Konfiguration */ }
  const preview = new URLSearchParams(location.search).has('demo');
  const store = config?.apiKey && !preview ? new FirebaseStore(config) : new LocalStore();
  await store.init();
  return store;
}

// Testkanal: Im Demo-Modus einen Testplan an die echte Datenbank schicken (designs/test).
// Die Zauber-Zimmerei baut diesen Plan nie; er dient nur zum Prüfen der Übergabe.
export async function sendTestDesign(day, wichtelId, data) {
  const config = (await import('./firebase-config.js?t=' + Date.now())).FIREBASE_CONFIG;
  if (!config?.apiKey) throw new Error('Keine Firebase-Konfiguration');
  const fb = new FirebaseStore(config);
  await fb.init();
  const { doc, setDoc } = fb.fs;
  await setDoc(doc(fb.db, 'designs', 'test'), { ...data, day, by: wichtelId, test: true, updatedAt: Date.now(), status: 'test-eingereicht' });
}
