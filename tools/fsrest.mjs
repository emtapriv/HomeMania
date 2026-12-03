// Firestore per REST (anonyme Anmeldung) – gemeinsam genutzt von firestore.mjs und send-reminders.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cfgSrc = readFileSync(join(root, 'js/firebase-config.js'), 'utf8');
const pick = k => (cfgSrc.match(new RegExp(`${k}:\\s*'([^']*)'`)) || [])[1];
const API_KEY = pick('apiKey'), PROJECT = pick('projectId');
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;

let auth = null;
async function headers() {
  if (!auth) {
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true }),
    });
    if (!r.ok) throw new Error('Anmeldung fehlgeschlagen: ' + r.status + ' ' + await r.text());
    auth = { Authorization: 'Bearer ' + (await r.json()).idToken };
  }
  return auth;
}

const fromValue = v => {
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('mapValue' in v) return fromFields(v.mapValue.fields || {});
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromValue);
  return v;
};
const fromFields = f => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, fromValue(v)]));
const toValue = v => {
  if (v === null) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toValue) } };
  if (typeof v === 'object') return { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, toValue(x)])) } };
  return { stringValue: String(v) };
};

export async function getDoc(path) {
  const r = await fetch(`${BASE}/${path}`, { headers: await headers() });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(r.status + ' ' + await r.text());
  return fromFields((await r.json()).fields || {});
}

export async function listDocs(collection) {
  const out = {};
  let token = '';
  do {
    const r = await fetch(`${BASE}/${collection}?pageSize=300${token ? '&pageToken=' + token : ''}`, { headers: await headers() });
    if (!r.ok) throw new Error(r.status + ' ' + await r.text());
    const j = await r.json();
    for (const d of j.documents || []) out[d.name.split('/').pop()] = fromFields(d.fields || {});
    token = j.nextPageToken || '';
  } while (token);
  return out;
}

export async function patchDoc(path, data) {
  const mask = Object.keys(data).map(k => 'updateMask.fieldPaths=' + encodeURIComponent(k)).join('&');
  const r = await fetch(`${BASE}/${path}?${mask}`, {
    method: 'PATCH', headers: { ...(await headers()), 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, toValue(v)])) }),
  });
  if (!r.ok) throw new Error(r.status + ' ' + await r.text());
}

export async function deleteDoc(path) {
  const r = await fetch(`${BASE}/${path}`, { method: 'DELETE', headers: await headers() });
  if (!r.ok && r.status !== 404) throw new Error(r.status + ' ' + await r.text());
}

// ── Gebündelte Schreibvorgänge (atomar), wie runTransaction/writeBatch im Spiel ──
export const docName = path => `projects/${PROJECT}/databases/(default)/documents/${path}`;
export const toFields = data => Object.fromEntries(Object.entries(data).map(([k, v]) => [k, toValue(v)]));
export const autoId = () => Array.from({ length: 20 }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 62)]).join('');

// writes: [{ set: [path, data] } | { update: [path, data] } | { create: [path, data] } | { increment: [path, field, n] }]
export async function commit(writes) {
  const body = {
    writes: writes.map(w => {
      if (w.set) return { update: { name: docName(w.set[0]), fields: toFields(w.set[1]) } };
      if (w.update) return { update: { name: docName(w.update[0]), fields: toFields(w.update[1]) }, updateMask: { fieldPaths: Object.keys(w.update[1]) } };
      if (w.create) return { update: { name: docName(w.create[0]), fields: toFields(w.create[1]) }, currentDocument: { exists: false } };
      if (w.increment) return { transform: { document: docName(w.increment[0]), fieldTransforms: [{ fieldPath: w.increment[1], increment: toValue(w.increment[2]) }] } };
      throw new Error('Unbekannter Schreibvorgang');
    }),
  };
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents:commit`, {
    method: 'POST', headers: { ...(await headers()), 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  if (!r.ok) { const e = new Error(r.status + ' ' + await r.text()); e.status = r.status; throw e; }
}
