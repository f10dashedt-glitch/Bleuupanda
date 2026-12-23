/* node english/tools/verify.js : checks the content and simulates the learning engine. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..'), bad = []; const err = (m) => bad.push(m);
const mem = {}; const w = { localStorage: { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } } };
w.window = w; w.console = console; vm.createContext(w);
['content/verbs.js', 'content/course.js', 'js/grade.js', 'js/store.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), w, { filename: f }));
const S = w.SUITES, EN = w.EN, V = w.EN_VERBS; let n = 0; const ok = (c, m) => { n++; if (!c) err(m); };

// Verbs
ok(V.length === 90, `expected 90 verbs, got ${V.length}`); ok(new Set(V.map((v) => v.id)).size === V.length, 'duplicate verb');
V.forEach((v) => {
  ['m', 'fr', 'ar', 's'].forEach((k) => ok(v[k] && v[k].trim(), `${v.v}: missing ${k}`)); ok(/^pv[123]$/.test(v.g), `${v.v}: group`);
  ok(v.s.includes('___'), `${v.v}: no blank`); ok(v.d.length === 3 && new Set(v.d).size === 3, `${v.v}: needs 3 different distractors`);
  v.d.forEach((d) => { ok(EN.verbByName[d], `${v.v}: unknown distractor ${d}`); ok(d !== v.v, `${v.v}: itself as distractor`); if (EN.verbByName[d]) ok(!EN.clash(v, EN.verbByName[d]), `${v.v}: distractor ${d} has an overlapping meaning`); });
  if (v.s.split('___').length === 3) ok(v.v.split(' ').length === 2, `${v.v}: separated blank needs 2 words`);
  ['c', 'm', 'r', 'g', 't'].forEach((k) => check(EN.get(`pv:${v.id}:${k}`)));
});
w.EN_VERB_SYN.flat().forEach((x) => ok(EN.verbByName[x], `synonym list: unknown ${x}`));

// Exercises
function check(e) {
  const at = e.id; ok(e.why && e.q, `${at}: q/why`); ok([1, 2, 3].includes(e.l), `${at}: level`); ok(S.mis[e.tag], `${at}: tag ${e.tag}`); ok(S.outline.some((o) => o.id === e.c), `${at}: concept`);
  if (e.o) { const t = [e.a].concat(e.o.map((o) => o[0])); ok(new Set(t.map((x) => x.toLowerCase())).size === t.length, `${at}: duplicate option`); e.o.forEach((o) => ok(S.mis[o[1]], `${at}: unknown misconception ${o[1]}`)); }
  if (e.t === 'mc') ok(e.o && e.o.length >= 2, `${at}: options`);
  if (e.t === 'error') ok(e.w.split(' ').filter((x) => x === e.bad).length === 1, `${at}: wrong word must appear once`);
  if (e.t === 'fill') { e.a.forEach((a) => { ok(EN.judge(e, a).ok, `${at}: own answer refused`); (e.bad || []).forEach(([re]) => ok(!new RegExp(re).test(EN.norm(a)), `${at}: /${re}/ catches the right answer`)); }); (e.bad || []).forEach((b) => ok(S.mis[b[1]], `${at}: ${b[1]}`)); }
  if (e.t === 'build' || e.t === 'listen') { const ws = e.a.split(' '); (e.x || []).forEach((x) => ok(!ws.includes(x), `${at}: extra word ${x} is in the answer`)); if (e.from) ok(e.from.fr && e.from.ar, `${at}: translation source`); }
  if (e.t === 'match') { ok(new Set(e.p.map((p) => p[0])).size === e.p.length && new Set(e.p.map((p) => p[1])).size === e.p.length, `${at}: pairs`); }
  if (e.t === 'sort') e.p.forEach((p) => ok(e.b[p[1]], `${at}: bucket`));
}
ok(new Set(S.ex.map((e) => e.id)).size === S.ex.length, 'duplicate exercise id'); S.ex.forEach(check);
Object.entries(S.mis).forEach(([k, m]) => ['en', 'fr', 'ar'].forEach((l) => ok(m.x[l], `mis ${k}: ${l}`)));
S.outline.forEach((o) => {
  const d = S.disc[o.id] || S.disc.pv; ok(d.see.o.length >= 2 && d.rule.o.length >= 2 && d.again && d.say.fr && d.say.ar, `disc ${o.id}`); o.diag.forEach((i) => ok(EN.get(i), `diag ${i}`));
  if (!EN.isPv(o.id)) { const l = S.ex.filter((e) => e.c === o.id && !e.read); [1, 2, 3].forEach((k) => ok(l.some((e) => e.l === k), `${o.id}: no level ${k}`)); ok(new Set(l.map((e) => e.t)).size >= 5, `${o.id}: fewer than 5 kinds`); ok(EN.sibling(l[0], []), `${o.id}: sibling`); }
});
S.writing.forEach((x) => { const m = x.model.replace(/’/g, "'"); ok(m.split(/\s+/).length >= x.min, `${x.id}: model too short`); x.look.forEach(([k, re]) => ok(new RegExp(re, 'i').test(m), `${x.id}: the model fails its own check “${k}”`)); });

// Typed answers: the usual errors must reach the right explanation
[['ut7', "didn't used to", 'did-use'], ['ut7', 'didn’t use to', 1], ['ut5', 'use to write', 'did-use'], ['ut5', 'used to wrote', 'used-base'], ['ps7', 'is cooked', 'passive-tense'], ['ps6', 'has been arrested', 'passive-agree'], ['ps6', 'have been arested', 'slip'], ['ps8', 'Penicillin was discovered in 1928 by Fleming.', 1], ['ps8', 'Penicillin is discovered by Fleming in 1928', 'passive-tense'], ['pv:give-up:t', 'give in', 'pv-particle'], ['yt10', 'to develop their gifts', 'modal-base'], ['gf7', 'for sing', 'gift-prep']].forEach(([i, a, x]) => { const r = EN.judge(EN.get(i), a); ok(x === 1 ? r.ok : x === 'slip' ? r.again : r.mis === x, `${i} “${a}” → ${JSON.stringify(r)}`); });

// Engine
{ const m = EN.get('pvm:give-in+let-down+act-up+break-up'); ok(EN.sibling(m, []) === 'pv:give-in:g', 'retry after a matching game'); ok(EN.sibling(m, ['pv:give-in:g']) === 'pv:give-in:r', 'retry never repeats a used question'); }
let t = new Date(2026, 11, 22, 10).getTime(); const play = (id, good, ctx) => EN.record(EN.get(id), { ok: good, mis: good ? '' : 'passive-tense', given: 'x' }, ctx, t);
ok(EN.recommend(t).go === 'diag', 'first recommendation'); play('ps1', true); ok(EN.status('passive').k === 'learning', 'one right answer must not mean mastery');
const x1 = EN.state.xp; play('ps1', true); ok(EN.state.xp - x1 === 1, 'repeating gives 1 XP only');
play('ps2', false); play('ps7', false); ok(EN.mistakes().length === 2, 'mistakes stored'); let r = play('ps6', true, { mk: 'ps2' }); ok(r.fixed && r.xp === 32, 'repair bonus');
r = play('ps8', true, { mk: 'ps2' }); ok(EN.state.mistakes.ps2.box === 1, 'an early repeat must not advance the spacing'); t += 9 * 3600000; play('ps10', true, { mk: 'ps2' }); ok(EN.state.mistakes.ps2.box === 2, 'spacing advances when due');
['ps3', 'ps4', 'ps5', 'ps9', 'ps11', 'ps12', 'ps13', 'ps14'].forEach((i) => play(i, true)); ok(EN.status('passive').k === 'mastered', 'mastery reached: ' + JSON.stringify(EN.status('passive')));
['wm1', 'wm4', 'wm9'].forEach((i) => play(i, false)); ok(EN.status('women').k === 'weak', 'weak'); EN.state.diag = { at: t }; ok(EN.recommend(t).go === 'c:women', 'recommend weak');
EN.finish('concept', { right: 1, total: 2 }, t); ok(EN.state.streak.n === 1, 'streak 1'); t += 86400000; EN.finish('concept', { right: 1, total: 2 }, t); ok(EN.state.streak.n === 2, 'streak 2'); t += 3 * 86400000; ok(EN.streakNow(t) === 0, 'streak pause'); EN.finish('concept', { right: 1, total: 2 }, t); ok(EN.state.streak.n === 1 && EN.state.streak.best === 2, 'streak restart keeps the record');
{ const q = EN.reviewSession(EN.mistakes().map((m) => m.key)).map((i) => i.id); ok(q.length && new Set(q).size === q.length, 'review repeats a question: ' + q); }
EN.save(); const xp = EN.state.xp; EN.load(); ok(EN.state.xp === xp && EN.status('passive').k === 'mastered', 'reload keeps progress');
mem[EN.KEY] = '{"xp":"bad","concepts":null}'; EN.load(); ok(EN.state.xp === 0, 'damaged storage'); mem[EN.KEY] = 'not json'; EN.load(); ok(EN.state.xp === 0, 'unreadable storage');
for (let k = 0; k < 300; k++) { S.outline.forEach((o) => { const q = EN.conceptSession(o.id); q.forEach((i) => ok(i.type === 'disc' || EN.get(i.id), `session ${o.id}: ${i.id}`)); ok(new Set(q.map((i) => i.id)).size === q.length, `session ${o.id}: repeats`); }); const m = EN.mixed(15, 2, false); ok(m.length === 15 && new Set(m.map((i) => i.id)).size === 15, 'final challenge size'); ok(m.every((i) => EN.get(i.id).t !== 'listen'), 'listen without a voice'); }
console.log(`English: ${S.outline.length} stages · ${S.ex.length} exercises + ${V.length * 5} from ${V.length} verbs · ${n} checks`);
if (bad.length) { console.log([...new Set(bad)].map((b) => ' - ' + b).join('\n')); process.exit(1); } console.log('All checks passed.');
