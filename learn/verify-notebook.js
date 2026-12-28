/* node learn/verify-notebook.js · checks the teacher's notebook (learn/notebook.js) of every course that has one: the answer box, the data in
   three languages, and that no hint, goal or trap gives the expected answer or contradicts it. */
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..');
let n = 0; const bad = []; const ok = (c, m) => { n += 1; if (!c) bad.push(m); };
const NB = require('./notebook.js') && globalThis.BP_NOTEBOOK, near = (a, b) => a && Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9;
[['3-2i', [3, -2]], ['-1/2+3i', [-0.5, 3]], ['-1/2 - i/2', [-0.5, -0.5]], ['-(1+i)/2', [-0.5, -0.5]], ['2√5', [2 * Math.sqrt(5), 0]], ['i√3', [0, Math.sqrt(3)]], ['0,5', [0.5, 0]], ['−4−i', [-4, -1]], ['z=4i', [0, 4]], ['(1+i)^2', [0, 2]], ['√(26)', [Math.sqrt(26), 0]]].forEach(([t, v]) => ok(near(NB.parse(t), v), `parse ${t}`));
['', 'abc', '3+', '1/0', '2x', '√-1', '(1+i'].forEach((t) => ok(NB.parse(t) === null, `parse must refuse "${t}"`));
const keys = Object.keys(NB.UI.fr); ['en', 'ar'].forEach((l) => keys.forEach((k) => ok(NB.UI[l][k], `interface text ${k} missing in ${l}`)));
let items = 0;
fs.readdirSync(ROOT).filter((d) => fs.existsSync(path.join(ROOT, d, 'content', 'notebook.js'))).forEach((course) => {
  const w = {}; w.window = w; vm.createContext(w); vm.runInContext(fs.readFileSync(path.join(__dirname, 'figures.js'), 'utf8'), w); [...fs.readFileSync(path.join(ROOT, course, 'index.html'), 'utf8').matchAll(/src="(content\/[^"?]+)/g)].forEach((m) => vm.runInContext(fs.readFileSync(path.join(ROOT, course, m[1]), 'utf8'), w));
  const S = w.SUITES, N = S.notebook, ids = [].concat(...N.groups.map((g) => g.ids));
  const tex = (o, m) => ['fr', 'en', 'ar'].forEach((l) => { const s = o && o[l]; ok(typeof s === 'string' && s.trim(), `${m}: no ${l} text`); if (!s) return; ok((s.match(/\$/g) || []).length % 2 === 0, `${m}: open $ in ${l}`); ok(!/<[a-zA-Z]/.test((s.match(/\$[^$]+\$/g) || []).join(' ')), `${m}: "<" glued to a letter in a formula (${l})`); let d = 0; for (const ch of s) { if (ch === '{') d += 1; if (ch === '}') d -= 1; } ok(d === 0, `${m}: braces in ${l}`); });
  const CALC = require('./notebook-values.js')[course];
  if (CALC) ids.forEach((id) => { const it = N.items[id], c = CALC[id] && CALC[id](); ok(c, `${course}/${id}: not recomputed`); if (c) [it.parts, it.variant.parts].forEach((ps, j) => { ok(ps.length === c[j].length, `${course}/${id}: number of values`); ps.forEach((x, i) => ok(Math.abs(x.v[0] - c[j][i]) <= Math.abs(x.v[0]) * 0.012, `${course}/${id} ${j ? 'variant' : 'box'} ${i + 1}: ${x.v[0]}, recomputed ${c[j][i]}`)); }); });
  ok(new Set(ids).size === ids.length && ids.length === Object.keys(N.items).length, `${course}: every item is in one group`);
  ids.forEach((id) => {
    const it = N.items[id], m = `${course}/${id}`; items += 1; ok(it, `${m}: missing`); if (!it) return;
    ok(S.concepts[it.c], `${m}: concept ${it.c}`); ok(['ex', 'app', 'demo'].includes(it.type) && it.page, `${m}: type and page`);
    ['title', 'stem', 'notion', 'see', 'goal'].forEach((k) => tex(it[k], `${m}.${k}`)); if (it.flag) tex(it.flag, `${m}.flag`);
    ['todo', 'hints', 'crit'].forEach((k) => { ok(it[k].length >= 1, `${m}: no ${k}`); it[k].forEach((x, i) => tex(x, `${m}.${k}${i}`)); });
    ok(it.sol.length >= 2, `${m}: detailed correction`); it.sol.forEach(([a, b], i) => { tex(a, `${m}.sol${i}`); tex(b, `${m}.why${i}`); });
    ok(it.type === 'demo' || it.parts.length, `${m}: nothing to check`); tex(it.variant.stem, `${m}.variant`); tex(it.variant.hint, `${m}.variant hint`); tex(it.variant.sol, `${m}.variant correction`); ok(it.variant.parts.length, `${m}: variant without an answer`);
    it.parts.concat(it.variant.parts).forEach((p, i) => { tex(p.l, `${m}.part${i}`); ok(p.v.length === 2 && p.v.every(isFinite), `${m}: value ${i}`); ok(NB.judge(p, `${p.v[0]}+(${p.v[1].toFixed(9)})*i`).r === 'ok', `${m}: the right answer ${i} is refused`);
      p.traps.forEach((t, j) => { ok(Math.hypot(t[0] - p.v[0], t[1] - p.v[1]) > 0.05, `${m}: trap ${i}.${j} is the right answer`); ok(['idea', 'calc'].includes(t[2]), `${m}: trap kind`); tex(t[3], `${m}.trap${i}.${j}`); const r = NB.judge(p, `${t[0].toFixed(9)}+(${t[1].toFixed(9)})*i`); ok(r.r === 'ko' && r.kind === t[2], `${m}: trap ${i}.${j} not recognised`); }); });
  });
});
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`Teacher's notebook: ${items} items, ${n} checks passed`);
