/* Checks of BleuPanda Qn without a screen: node qn/verify.js. The first part protects the text of the Quran: one changed character stops everything. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), X = require('./app/quran.js'), L = require('./app/plan.js'), S = require('./app/store.js'), U = require('./app/update.js'), at = (f) => path.join(__dirname, f);
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'), bad = []; let n = 0; const ok = (c, m) => { n += 1; if (!c && bad.length < 20) bad.push(m); };
/* SHA-256 of the whole text of the Complex's own data files, and of the fonts (the licence forbids changing them). */
const TEXT = { warsh: '1f8d441c055b9e8fe3db8953b8f60b27bfef851651a932accdd2aa3e9fc4ae05', hafs: '5a583b872a8dcded10bad6eea6554dba01513a90289778dc79a7b454a34d6a32' }, AYAT = { warsh: 6214, hafs: 6236 }, AR = (s) => Number(s.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660)), Q = {};
const FONT = { warsh: '6406832cf9c34312aae5903ec34220a3aa80b83088d6a91c2d89c71684b99995', hafs: '9ccd82324319bfe9e57efd34c830770ce86655f01661ca06b50e3b0c20073c57' };
for (const r of ['warsh', 'hafs']) {
  const b = fs.readFileSync(at(`data/${r}.json`)); ok(sha(b) === X.SHA[r], `${r}: the data file changed`); ok(sha(fs.readFileSync(at(`fonts/kfgqpc_${r}_v30.ttf`))) === FONT[r], `${r}: the font changed`);
  const q = Q[r] = X.index(JSON.parse(b)), words = q.pages.flatMap((p) => p.lines.filter((l) => l.k === 't').flatMap((l) => l.w)), flat = (s) => s.replace(/[ \u00a0]+/g, ' ').trim();
  ok(sha(flat(words.map((w) => w.t).join(' '))) === TEXT[r], `${r}: the text differs from the official data`); ok(q.ayat.length === AYAT[r] && q.pages.length === 604 && q.surahs.length === 114 && q.juz.length === 30, `${r}: numbers`);
  q.ayat.forEach((a, i) => { const e = a.w.join(' ').match(/\u06dd([٠-٩]+)$/); ok(e && AR(e[1]) === a.n, `${r}: number of ayah ${a.s + 1}:${a.n}`); ok(a.page < 604 && (!i || a.page >= q.ayat[i - 1].page), `${r}: page of ${a.s + 1}:${a.n}`); ok(!q.text(i).includes('\u06dd'), 'end mark'); });
  const lines = q.pages.flatMap((p) => p.lines); ok(lines.filter((l) => l.k === 's').length === 114, `${r}: titles`); ok(lines.filter((l) => l.k === 'b').length === (r === 'warsh' ? 113 : 112), `${r}: basmala`); q.pages.forEach((p, i) => ok(p.lines.length === (i < 2 ? 8 : 15), `${r}: lines of page ${i + 1}`));
  lines.forEach((l, i) => { if (l.k === 'b') ok(lines[i - 1].k === 's' && lines[i - 1].s !== 8, `${r}: basmala without title, or before At-Tawbah`); });
  /* plans: everything once, in order, never a stop outside a surah or a ruku */
  const good = new Set([...q.ruku, ...q.surahs.map((s) => s.start), q.ayat.length]);
  for (let d = 1; d <= 120; d += d < 32 ? 1 : 11) { const p = L.make(q, d); ok(p.length === d, `${r}: plan of ${d} days has ${p.length}`); let next = 0; p.forEach((x) => { ok(x.from === next && x.to >= x.from, `${r}: plan ${d} has a hole`); let m = x.from; x.parts.forEach(([a, b]) => { ok(a === m && b >= a && good.has(b + 1), `${r}: plan ${d} stops inside a section`); m = b + 1; }); ok(m === x.to + 1, `${r}: sittings of plan ${d}`); next = x.to + 1; }); ok(next === q.ayat.length, `${r}: plan ${d} does not reach the end`); if (d === 3) { const g = p.map((x) => L.pages(q, x.from, x.to)); ok(Math.max(...g) - Math.min(...g) < 30, `${r}: days of very different length ${g}`); } }
  q.ayat.forEach((a, i) => { const [f, t] = q.section(i); ok(f <= i && t >= i && q.ayat[f].s === a.s && q.ayat[t].s === a.s, `${r}: section of ${i}`); });
  /* search: today's spelling finds the spelling of the Mushaf */
  const first = (s) => { const x = X.search(q, s).list[0]; return x === undefined ? 'none' : `${q.ayat[x].s + 1}:${q.ayat[x].n}`; }, h = r === 'hafs';
  ok(first('إياك نعبد وإياك نستعين') === (h ? '1:5' : '1:4'), `${r}: search 1 ${first('إياك نعبد وإياك نستعين')}`); ok(first('الله الصمد') === '112:2', `${r}: search 2`); ok(first('الله لا إله إلا هو الحي القيوم') === (h ? '2:255' : '2:253'), `${r}: search 3 ${first('الله لا إله إلا هو الحي القيوم')}`);
  ['يا أيها الناس', 'الصلاة', 'السماوات', 'التوراة', 'يا بني إسرائيل', 'موسى', 'الرحمن', 'يوم القيامة', 'الجنة'].forEach((s) => ok(X.search(q, s).n > 5, `${r}: search ${s}`)); ok(X.search(q, 'ا').n === 0 && X.search(q, 'zzz').n === 0, 'empty search');
  q.surahs.forEach((s, i) => { ok(X.place(q, s.ar) === s.start, `${r}: place ${s.ar}`); ok(X.place(q, `${i + 1}:${s.n}`) === s.start + s.n - 1, `${r}: place ${i + 1}:${s.n}`); }); ok(X.place(q, '2:999') === null && X.place(q, '115:1') === null, 'place outside');
}
/* the same place in the other riwaya: same surah, and almost the same words */
Q.warsh.ayat.forEach((a, i) => { const h = X.move(Q.warsh, Q.hafs, i); ok(Q.hafs.ayat[h].s === a.s, `move ${i}`); const b = X.move(Q.hafs, Q.warsh, h); ok(Q.warsh.ayat[b].s === a.s && Math.abs(b - i) <= 3, `move back ${i} ${b}`); });
ok(X.move(Q.hafs, Q.warsh, Q.hafs.at(1, 255)) === Q.warsh.at(1, 253), 'Ayat al-Kursi in Warsh');
/* what is read from the device or from a backup */
[null, 5, [], {}, { set: 7, last: [], marks: 'x', saved: {}, notes: null, plan: [] }, { r: 'x', plan: { r: 'warsh', days: 1e9, done: [] } }].forEach((x) => ok(JSON.stringify(S.clean(x)) === JSON.stringify(S.EMPTY), 'broken state'));
const st = { v: 1, set: { lang: 'fr', theme: 'night', turn: false, sound: false, volume: 0, finger: 'no' }, r: 'warsh', last: { warsh: { a: 6213, t: 3, put: true } }, marks: { 'warsh:2:255': 3 }, saved: [{ k: 'hafs:2:255', t: 1 }], notes: { 'warsh:1:1': 'x' }, plan: { r: 'hafs', days: 3, t: 1, done: ['0:1'] } }; ok(JSON.stringify(S.clean(st)) === JSON.stringify(st), 'a good state is kept'); ok(!S.clean({ last: { warsh: { a: 6214 } } }).last.warsh, 'ayah outside');
ok(S.inkOk('nb:warsh:12', [{ t: 'pen', c: '#1b2a4a', w: 0.01, p: [0, 0, 0.5] }]) && !S.inkOk('x', []) && !S.inkOk('warsh:1', [{ t: 'pen', c: 'url(x)', w: 1, p: [] }]) && !S.inkOk('warsh:1', [{ t: 'pen', c: '#000000', w: 0.01, p: [0, NaN, 1] }]), 'ink of a backup');
/* versions, words, files */
const v = require('./version.json'); ok(U.read(v), 'version.json'); const url = U.FILES + 'qn-v1.0.0/BleuPanda-Qn-1.0.0.apk'; ok(U.read({ ...v, url }) && !U.read({ ...v, url: 'https://example.com/a.apk' }) && !U.read({ ...v, versionCode: 0 }) && !U.read({ ...v, news: { ar: [] } }), 'update rules');
const w = {}; new Function('window', fs.readFileSync(at('app/text.js'), 'utf8'))(w); Object.entries(w.QN_WORDS).forEach(([k, a]) => ok(a.length === 3 && a.every((s) => s && !/[—–]/.test(s)), `words: ${k}`)); const code = ['app.js', 'reader.js'].map((f) => fs.readFileSync(at('app/' + f), 'utf8')).join(''); [...code.matchAll(/\bt\('(\w+)'\)/g)].forEach((m) => ok(w.QN_WORDS[m[1]], `word missing: ${m[1]}`));
const files = new Function('self', fs.readFileSync(at('sw.js'), 'utf8') + ';return FILES;')({ addEventListener() {} }); files.forEach((f) => ok(fs.existsSync(at(f)), `missing ${f}`)); [...fs.readFileSync(at('app/index.html'), 'utf8').matchAll(/(?:src|href)="([^"#]+)"/g)].forEach((m) => ok(files.includes(path.posix.join('app', m[1].split('?')[0])), `not offline: ${m[1]}`));
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`BleuPanda Qn OK (${n} checks): Warsh 6214 and Hafs 6236 ayat identical to the official data, 604 pages each`);
