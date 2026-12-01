#!/usr/bin/env node
// Kleines Firestore-Werkzeug für die Bau-Sitzungen (REST, anonyme Anmeldung).
//
//   node tools/firestore.mjs get designs/3        → ein Dokument als JSON
//   node tools/firestore.mjs list designs         → alle Dokumente einer Sammlung
//   node tools/firestore.mjs patch designs/3 '{"status":"gebaut","note":"…"}'
//
// Benötigt Netzwerkzugriff auf identitytoolkit.googleapis.com und firestore.googleapis.com.
import { getDoc, listDocs, patchDoc } from './fsrest.mjs';

const [cmd, path, json] = process.argv.slice(2);
if (cmd === 'get') console.log(JSON.stringify(await getDoc(path), null, 2));
else if (cmd === 'list') console.log(JSON.stringify(await listDocs(path), null, 2));
else if (cmd === 'patch') { await patchDoc(path, JSON.parse(json)); console.log('ok'); }
else console.log('Benutzung: node tools/firestore.mjs get|list|patch <pfad> [json]');
