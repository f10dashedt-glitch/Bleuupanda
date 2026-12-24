/* Copies the learning application into www/, the folder packaged by Capacitor. Run: npm run build
   The list of files is app/files.js (made by tools/build-catalog.js), the same list the website uses for its offline copy. */
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), www = path.join(root, 'www'), w = {};
new Function('window', fs.readFileSync(path.join(root, 'app/files.js'), 'utf8'))(w);
const copy = (from, to) => { const t = path.join(www, to); fs.mkdirSync(path.dirname(t), { recursive: true }); fs.copyFileSync(path.join(root, from), t); return fs.statSync(t).size; };
fs.rmSync(www, { recursive: true, force: true });
let size = 0; w.BP_FILES.concat('app/files.js').forEach((f) => { size += copy(f, f); });
size += copy('node_modules/@capacitor/core/dist/capacitor.js', 'vendor/capacitor.js');
fs.writeFileSync(path.join(www, 'index.html'), '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><link rel="icon" href="app/img/icon-192.png"><title>BleuPanda</title><style>html{background:#010b55}</style><script>location.replace("app/index.html")</script></head><body></body></html>\n');

/* Every file that a packaged page or style asks for must be in the package, and nothing may come from the internet. */
const bad = [], has = (p) => fs.existsSync(path.join(www, p));
const walk = (d) => fs.readdirSync(path.join(www, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
walk('').forEach((f) => {
  if (!/\.(html|css)$/.test(f)) return; const s = fs.readFileSync(path.join(www, f), 'utf8'), dir = path.dirname(f), html = f.endsWith('.html');
  const refs = [...s.matchAll(html ? /<(?:script|img|link)\b[^>]*?\s(?:src|href)="([^"]+)"/g : /url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]);
  refs.forEach((r) => { if (/^(data:|#|\$)/.test(r)) return; if (/^(https?:)?\/\//.test(r)) return bad.push(`${f}: ${r} comes from the internet`); const p = path.join(dir, decodeURI(r.split(/[?#]/)[0])); if (!has(p)) bad.push(`${f}: ${r} is missing`); });
});
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`www ready: ${w.BP_FILES.length + 3} files, ${(size / 1e6).toFixed(1)} MB, no missing file, nothing loaded from the internet`);
