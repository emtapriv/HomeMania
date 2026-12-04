#!/usr/bin/env node
// Setzt vor jeder Veröffentlichung neue Versionsnummern für alle Spieldateien,
// damit Browser keine veralteten Dateien aus dem Zwischenspeicher benutzen (GitHub Pages: bis zu 10 Minuten).
//
//   node tools/bump-version.mjs
//
// Schreibt in index.html eine Import-Map (jede js-Datei → datei.js?v=…) und versioniert style.css und app.js.

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(import.meta.url), '..', '..');
const v = new Date().toISOString().replace(/\D/g, '').slice(0, 12);

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.js')) files.push(relative(root, p).split('\\').join('/'));
  }
})(join(root, 'js'));

const imports = Object.fromEntries(files.sort().map(f => [`./${f}`, `./${f}?v=${v}`]));
const map = `<script type="importmap">\n${JSON.stringify({ imports }, null, 2)}\n  </script>`;

const indexPath = join(root, 'index.html');
let html = readFileSync(indexPath, 'utf8');
html = html.replace(/\s*<script type="importmap">[\s\S]*?<\/script>/, '');
html = html.replace(/css\/style\.css(\?v=[^"]*)?"/, `css/style.css?v=${v}"`);
html = html.replace(/(\s*)<script type="module" src="js\/app\.js(\?v=[^"]*)?"><\/script>/, `$1${map}$1<script type="module" src="js/app.js?v=${v}"></script>`);
writeFileSync(indexPath, html);
console.log(`Version ${v} gesetzt (${files.length} Skripte + style.css).`);
