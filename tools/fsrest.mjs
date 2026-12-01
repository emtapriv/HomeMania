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
