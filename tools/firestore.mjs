#!/usr/bin/env node
// Kleines Firestore-Werkzeug für die Bau-Sitzungen (liest/schreibt per REST, anonyme Anmeldung).
//
//   node tools/firestore.mjs get designs/3        → ein Dokument als JSON
//   node tools/firestore.mjs list designs         → alle Dokumente einer Sammlung
//   node tools/firestore.mjs patch designs/3 '{"status":"gebaut","note":"…"}'
//
// Benötigt Netzwerkzugriff auf identitytoolkit.googleapis.com und firestore.googleapis.com.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cfgSrc = readFileSync(join(root, 'js/firebase-config.js'), 'utf8');
const pick = k => (cfgSrc.match(new RegExp(`${k}:\\s*'([^']*)'`)) || [])[1];
const API_KEY = pick('apiKey'), PROJECT = pick('projectId');
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;

async function token() {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true }),
  });
  if (!r.ok) throw new Error('Anmeldung fehlgeschlagen: ' + r.status + ' ' + await r.text());
  return (await r.json()).idToken;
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

const [cmd, path, json] = process.argv.slice(2);
const auth = { Authorization: 'Bearer ' + await token() };

if (cmd === 'get') {
  const r = await fetch(`${BASE}/${path}`, { headers: auth });
  if (r.status === 404) { console.log('null'); process.exit(0); }
  if (!r.ok) throw new Error(r.status + ' ' + await r.text());
  console.log(JSON.stringify(fromFields((await r.json()).fields || {}), null, 2));
} else if (cmd === 'list') {
  const r = await fetch(`${BASE}/${path}?pageSize=300`, { headers: auth });
  if (!r.ok) throw new Error(r.status + ' ' + await r.text());
  const docs = (await r.json()).documents || [];
  console.log(JSON.stringify(Object.fromEntries(docs.map(d => [d.name.split('/').pop(), fromFields(d.fields || {})])), null, 2));
} else if (cmd === 'patch') {
  const data = JSON.parse(json);
  const mask = Object.keys(data).map(k => 'updateMask.fieldPaths=' + encodeURIComponent(k)).join('&');
  const r = await fetch(`${BASE}/${path}?${mask}`, {
    method: 'PATCH', headers: { ...auth, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, toValue(v)])) }),
  });
  if (!r.ok) throw new Error(r.status + ' ' + await r.text());
  console.log('ok');
} else {
  console.log('Benutzung: node tools/firestore.mjs get|list|patch <pfad> [json]');
}
