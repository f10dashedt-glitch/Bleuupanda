/* Copies BleuPanda Qn into qn/www, the folder packaged by Capacitor. The list of files is the one of sw.js, the offline copy of the website. */
'use strict';
const fs = require('fs'), path = require('path'), qn = path.join(__dirname, '..'), www = path.join(qn, 'www');
const files = new Function('self', fs.readFileSync(path.join(qn, 'sw.js'), 'utf8') + ';return FILES;')({ addEventListener() {} }), v = require('../version.json'); let size = 0;
fs.rmSync(www, { recursive: true, force: true });
const put = (from, to) => { const t = path.join(www, to); fs.mkdirSync(path.dirname(t), { recursive: true }); fs.copyFileSync(from, t); size += fs.statSync(t).size; };
files.forEach((f) => put(path.join(qn, f), f)); put(path.join(qn, '../node_modules/@capacitor/core/dist/capacitor.js'), 'vendor/capacitor.js'); put(path.join(qn, 'fonts/LICENSE.txt'), 'fonts/LICENSE.txt');
const page = path.join(www, 'app/index.html'), s = fs.readFileSync(page, 'utf8'), at = '<script src="../vendor/perfect-freehand.js'; if (!s.includes(at)) throw new Error('app/index.html changed');
fs.writeFileSync(page, s.replace(at, `<script src="../vendor/capacitor.js"></script>\n  <script>window.QN_VERSION=${JSON.stringify({ versionName: v.versionName, versionCode: v.versionCode })}</script>\n  ${at}`));
fs.writeFileSync(path.join(www, 'index.html'), '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>BleuPanda Qn</title><script>location.replace("app/index.html")</script></head><body></body></html>\n');
console.log(`qn/www ready: ${files.length + 3} files, ${(size / 1e6).toFixed(1)} MB`);
