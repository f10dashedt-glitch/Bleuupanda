/* Turns the folder « National_Analyse_2008_2011 » (Sujets.md, Corriges.md, Index.md) into nationaux/tools/inventaire.json:
   every question with its year, session, number, points, statement, official answer elements and reference correction.
   node nationaux/tools/inventaire.js "<folder>"      Text is copied, never rewritten. */
'use strict';
const fs = require('fs'), path = require('path'), dir = process.argv[2];
if (!dir) { console.error('Give the folder that contains Sujets.md'); process.exit(1); }
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n'), cut = (s) => s.split(/\n(?=### Q\d+ · )/).slice(1);
const id = (s) => /^### Q(\d+) · (\S+)/.exec(s), clean = (s) => s.replace(/&nbsp;/g, ' ').replace(/[ \t]+\n/g, '\n').trim();
const official = {}, model = {}, bad = [];
cut(read('Corriges.md')).forEach((s) => {
  const k = id(s)[2], body = s.split('\n').slice(1).join('\n').split(/\n---\n/)[0];
  const [, o, p] = /\*\*Éléments de réponse officiels\*\*([\s\S]*?)\*\*Correction pédagogique \(non officielle\)\*\*([\s\S]*)/.exec(body) || [];
  if (!p) return bad.push(k + ': correction not found'); official[k] = clean(o); model[k] = clean(p);
});
const rows = {}; read('Index.md').split('\n').forEach((l) => { const c = l.split('|').map((x) => x.trim()), m = /^Q\d+ · (\S+)$/.exec(c[1] || ''); if (m && c.length === 11) rows[m[1]] = c; });
const list = cut(read('Sujets.md')).map((s) => {
  const [, n, k] = id(s), r = rows[k], o = official[k] || ''; if (!r || !model[k]) { bad.push(k + ': incomplete'); return null; }
  const stem = clean(s.split('\n').slice(1).join('\n').split('<sub>')[0]);
  const kind = /non retrouvé/.test(o) ? 'absent' : /barème seul|ne donne que ces points/i.test(o) ? 'bareme' : 'elements';
  return { id: k, n: Number(n), year: Number(r[2]), session: r[3], question: r[4], page: Number(r[5]), points: Number(r[6].replace(',', '.')), themes: r[7].split(' ; '), needs: r[8], level: (r[9].match(/★/g) || []).length, stem, official: { kind, text: o }, correction: model[k] };
}).filter(Boolean);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(__dirname, 'inventaire.json'), JSON.stringify(list, null, 1) + '\n');
const count = (f) => list.reduce((a, q) => { [].concat(f(q)).forEach((x) => { a[x] = (a[x] || 0) + 1; }); return a; }, {});
console.log(list.length, 'questions,', list.reduce((a, q) => a + q.points, 0), 'points'); console.log(count((q) => `${q.year} ${q.session}`)); console.log('official:', count((q) => q.official.kind));
console.log('per session:', count((q) => `${q.year}${q.session[0]} ${q.official.kind}`)); console.log(count((q) => q.themes.map((t) => t.replace(/ \(.*/, ''))));
