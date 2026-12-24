/* Content checks for the Suites module. Run: node suites/tools/verify.js
   1. Structure: ids, 4 options, one valid answer, 3 languages, misconception tags, LaTeX delimiters.
   2. Math: every numerical answer is recomputed independently by brute-force iteration. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Usage: node suites/tools/verify.js [course]   (course = suites | continuite, default suites)
// The content files are read from the course page itself, so the check always matches what the page loads.
const COURSE = process.argv[2] || 'suites';
const root = path.join(__dirname, '..', '..', COURSE);
const ctx = { window: {} };
vm.createContext(ctx);
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...page.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1].split('?')[0])
  .filter((f) => !/^https?:/.test(f) && !/^(\.\.\/)*(suites\/)?(app|theme|tutor|magnifier)\.js$/.test(f) && !/^\.\.\/(app|vendor|learn|lessons)\//.test(f));
if (!scripts.length) { console.log('No content scripts found in ' + COURSE + '/index.html'); process.exit(1); }
if (scripts.some((f) => /lab\.js$/.test(f))) scripts.unshift('../learn/sim.js');
scripts.forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const S = ctx.window.SUITES;
const LANGS = ['fr', 'en', 'ar'];
const ALL = S.parts ? [].concat(...S.parts.map((p) => p.ids)) : S.part1.concat(S.part2);
console.log(`Course: ${COURSE} (${scripts.length} files)`);
const errors = [];
const err = (m) => errors.push(m);
let checks = 0;

// Teaching components the engine labels (see decorate() in suites/app.js)
const FOCUS = ['obs', 'cond', 'mistake', 'exam'], BOARD = ['hyp', 'step', 'result', 'concl'];
function checkMarkup(s, where) {
  (s.match(/class="su-focus"[^>]*>/g) || []).forEach((m) => { const k = (m.match(/data-kind="([^"]*)"/) || [])[1]; if (!FOCUS.includes(k)) err(`${where}: su-focus needs data-kind = ${FOCUS.join('|')}`); });
  (s.match(/class="su-board-step"[^>]*>/g) || []).forEach((m) => { const r = (m.match(/data-role="([^"]*)"/) || [])[1]; if (!BOARD.includes(r)) err(`${where}: su-board-step needs data-role = ${BOARD.join('|')}`); });
  (s.match(/<details class="su-think">([\s\S]*?)<\/details>/g) || []).forEach((m) => { if (!/^<details class="su-think"><summary>[\s\S]+?<\/summary>[\s\S]+<\/details>$/.test(m)) err(`${where}: su-think must start with <summary>question</summary> followed by the answer`); });
  ['aside', 'details', 'summary', 'div', 'p', 'ul', 'ol', 'li', 'table', 'strong', 'em'].forEach((tag) => {
    const o = (s.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length, c = (s.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (o !== c) err(`${where}: <${tag}> opened ${o} times, closed ${c} times`);
  });
}
function checkL(o, where) {
  checks++;
  if (!o || typeof o !== 'object') return err(`${where}: missing text object`);
  // fr, en, ar are required; Moroccan Darija (ary) is optional and checked the same way when present.
  LANGS.concat(typeof o.ary === 'string' ? ['ary'] : []).forEach((l) => {
    const s = o[l];
    if (typeof s !== 'string' || !s.trim()) return err(`${where}: missing ${l}`);
    checkMarkup(s, `${where} [${l}]`);
    if (s.includes('${')) err(`${where} [${l}]: contains "\${"`);
    const stripped = s.replace(/\\\$/g, '');
    const dollars = (stripped.match(/\$/g) || []).length;
    if (dollars % 2) err(`${where} [${l}]: odd number of $ delimiters`);
    (stripped.match(/\$\$?[^$]+?\$\$?/g) || []).forEach((m) => { if (/<[A-Za-z]/.test(m)) err(`${where} [${l}]: "<" followed by a letter inside math is parsed as an HTML tag: ${m}`); });
    if (/TODO|lorem|placeholder|XXX/i.test(s)) err(`${where} [${l}]: placeholder text`);
    const opens = (s.match(/\\left\b/g) || []).length, closes = (s.match(/\\right\b/g) || []).length;
    if (opens !== closes) err(`${where} [${l}]: \\left/\\right mismatch`);
    let depth = 0;
    for (const ch of stripped.replace(/\\[{}]/g, '')) { if (ch === '{') depth++; if (ch === '}') depth--; if (depth < 0) break; }
    if (depth !== 0) err(`${where} [${l}]: unbalanced braces`);
  });
}

const ids = new Set();
function checkQ(q, where, concept) {
  checks++;
  if (!q.id) return err(`${where}: no id`);
  if (ids.has(q.id)) err(`${q.id}: duplicate id`);
  ids.add(q.id);
  if (!concept || !S.outline.find((o) => o.id === concept)) err(`${q.id}: unknown concept ${concept}`);
  if (![1, 2, 3].includes(q.difficulty)) err(`${q.id}: difficulty must be 1..3`);
  checkL(q.skill, `${q.id}.skill`);
  checkL(q.stem, `${q.id}.stem`);
  checkL(q.explanation, `${q.id}.explanation`);
  if (!Array.isArray(q.options) || q.options.length !== 4) return err(`${q.id}: needs exactly 4 options`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) err(`${q.id}: answer index out of range`);
  q.options.forEach((o, i) => {
    checkL(o.t, `${q.id}.opt${i}`);
    if (i === q.answer) { if (o.why || o.mis) err(`${q.id}: correct option ${i} carries a misconception`); }
    else {
      if (!o.why) err(`${q.id}: wrong option ${i} has no explanation`); else checkL(o.why, `${q.id}.opt${i}.why`);
      if (!o.mis || !S.misconceptions[o.mis]) err(`${q.id}: wrong option ${i} has unknown misconception "${o.mis}"`);
    }
  });
  LANGS.forEach((l) => {
    const texts = q.options.map((o) => o.t[l].replace(/\s+/g, ''));
    if (new Set(texts).size !== 4) err(`${q.id} [${l}]: options are not distinct`);
  });
  const correct = q.options.filter((o) => !o.why && !o.mis).length;
  if (correct !== 1) err(`${q.id}: ${correct} options look correct (expected exactly 1)`);
}

// Course structure
ALL.forEach((id) => {
  const c = S.concepts[id];
  if (!c) return err(`${id}: no content`);
  checkL(c.sci, `${id}.sci`); checkL(c.child, `${id}.child`);
  // "Explain it differently": each alternative changes the approach and never repeats the original page.
  const ALT = ['analogy', 'visual', 'steps', 'proof', 'example'];
  (c.alt || []).forEach((a, i) => {
    if (!ALT.includes(a.kind)) err(`${id}.alt[${i}]: kind must be ${ALT.join('|')}`);
    checkL(a.text, `${id}.alt[${i}]`);
    if (a.text && [c.sci, c.child].some((x) => x && x.fr === a.text.fr)) err(`${id}.alt[${i}]: repeats an original explanation`);
  });
  if (new Set((c.alt || []).map((a) => a.kind)).size !== (c.alt || []).length) err(`${id}.alt: two alternatives use the same approach`);
  ['understand', 'apply', 'mastery'].forEach((s) => {
    if (!c.stages[s] || !c.stages[s].length) err(`${id}.${s}: no questions`);
    else c.stages[s].forEach((q, i) => checkQ(q, `${id}.${s}[${i}]`, id));
  });
});
S.outline.forEach((o) => { checkL(o.title, `outline.${o.id}`); if (o.ready && !S.concepts[o.id]) err(`${o.id}: ready but no content`); });
S.sourceNotes.forEach((n, i) => checkL(n, `sourceNotes[${i}]`));
Object.keys(S.misconceptions).forEach((k) => checkL(S.misconceptions[k], `mis.${k}`));
S.outline.forEach((o) => { if (o.ready !== ALL.includes(o.id)) err(`${o.id}: ready flag and part lists disagree`); });
S.challenges.forEach((ch) => {
  ch.requires.forEach((c) => { if (!ALL.includes(c)) err(`${ch.id}: requires unknown concept ${c}`); });
  ch.questions.forEach((q) => { if (!ch.requires.includes(q.concept)) err(`${q.id}: concept ${q.concept} not among the challenge's concepts`); });
  checkL(ch.title, `${ch.id}.title`); checkL(ch.intro, `${ch.id}.intro`);
  ch.questions.forEach((q, i) => checkQ(q, `${ch.id}[${i}]`, q.concept));
});
const KINDS = ['definition', 'property', 'theorem', 'condition', 'mistake', 'pattern'];
S.flashcards.forEach((c) => {
  if (ids.has(c.id)) err(`${c.id}: duplicate id`); ids.add(c.id);
  if (!ALL.includes(c.concept)) err(`${c.id}: unknown concept`);
  if (!KINDS.includes(c.kind)) err(`${c.id}: unknown card kind ${c.kind}`);
  checkL(c.front, `${c.id}.front`); checkL(c.back, `${c.id}.back`);
});
S.recall.forEach((r) => {
  if (ids.has(r.id)) err(`${r.id}: duplicate id`); ids.add(r.id);
  if (!ALL.includes(r.concept)) err(`${r.id}: unknown concept`);
  checkL(r.q, `${r.id}.q`); checkL(r.a, `${r.id}.a`);
});
// Every card/recall kind needs a UI label
const uiKeys = Object.keys(S.ui.fr);
LANGS.forEach((l) => uiKeys.forEach((k) => { if (!S.ui[l][k]) err(`ui.${l}.${k} missing`); }));
if (S.ui.ary) Object.keys(S.ui.ary).forEach((k) => { if (!S.ui.fr[k]) err(`ui.ary.${k} has no French key`); });
if (S.courseUi) Object.keys(S.courseUi.fr).forEach((k) => LANGS.forEach((l) => { if (!S.courseUi[l] || !S.courseUi[l][k]) err(`courseUi.${l}.${k} missing`); }));
if (S.parts) S.parts.forEach((p, i) => { checkL(p.title, `parts[${i}].title`); if (p.note) checkL(p.note, `parts[${i}].note`); });
(S.sourceNotes || []).forEach((n, i) => checkL(n, `sourceNotes[${i}]`));
// Tutor help ("Je ne comprends pas"): every entry targets a real question, is complete in every language,
// and no hint or guided step quotes the text of the correct option (that belongs to the full correction only).
function norm(s) {
  return s.replace(/\\(dfrac|tfrac)/g, '\\frac').replace(/\\displaystyle|\\left|\\right|\\,|\\;|\\ |\\!|\s+/g, '')
    .replace(/\\frac\{(\w)\}\{(\w)\}/g, '\\frac$1$2').replace(/\{,\}/g, ',').replace(/\\limits/g, '');
}
const qById = {};
ALL.forEach((id) => ['understand', 'apply', 'mastery'].forEach((s) => S.concepts[id].stages[s].forEach((q) => { qById[q.id] = q; })));
S.challenges.forEach((c) => c.questions.forEach((q) => { qById[q.id] = q; }));
Object.entries(S.tutor || {}).forEach(([qid, h]) => {
  const q = qById[qid]; if (!q) { err(`tutor.${qid}: no such question`); return; }
  if (!(h.hints || []).length || !(h.guidedSteps || []).length || !h.completeSolution) err(`tutor.${qid}: needs hints, guidedSteps and completeSolution`);
  const early = [];
  (h.hints || []).forEach((x, i) => { checkL(x, `tutor.${qid}.hints[${i}]`); early.push(x); });
  (h.guidedSteps || []).forEach((s, i) => { checkL(s.text, `tutor.${qid}.step${i}`); early.push(s.text);
    if (s.goal) checkL(s.goal, `tutor.${qid}.step${i}.goal`);
    if (s.check) { checkL(s.check.q, `tutor.${qid}.step${i}.q`); checkL(s.check.a, `tutor.${qid}.step${i}.a`); early.push(s.check.q, s.check.a); } });
  (h.commonMistakes || []).forEach((x, i) => checkL(x, `tutor.${qid}.mistakes[${i}]`));
  checkL(h.completeSolution, `tutor.${qid}.solution`);
  // The correction must state the answer key: every formula of the correct option appears in it (notation normalised).
  LANGS.forEach((l) => { const sol = norm(h.completeSolution[l]); (q.options[q.answer].t[l].match(/\$[^$]+\$/g) || []).forEach((m) => {
    const f = m.slice(1, -1), key = norm(f.includes('=') ? f.slice(f.indexOf('=') + 1) : f);
    if (!sol.includes(key)) err(`tutor.${qid} [${l}]: the correction never states ${m}`); }); });
  LANGS.forEach((l) => { const ans = q.options[q.answer].t[l].trim(); early.forEach((x) => { if (x[l].includes(ans)) err(`tutor.${qid} [${l}]: a hint or guided step reveals the answer ${ans}`); }); });
});
S.outline.forEach((o) => (o.requires || []).forEach((r) => { if (S.outline.findIndex((x) => x.id === r) >= S.outline.findIndex((x) => x.id === o.id)) err(`${o.id}: prerequisite ${r} must come earlier`); }));
S.flashcards.concat(S.recall).forEach((c) => { if (!S.ui.fr['kind_' + c.kind]) err(`ui label kind_${c.kind} missing`); });
ALL.forEach((id) => { if (S.flashcards.filter((c) => c.concept === id).length < 3) err(`${id}: fewer than 3 flashcards`); if (S.recall.filter((c) => c.concept === id).length < 3) err(`${id}: fewer than 3 recall items`); });

/* ───────── Independent numeric recomputation ───────── */
const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
const iter = (u0, f, n) => { let u = u0; for (let k = 0; k < n; k++) u = f(u, k); return u; };
const seq = (u0, f, n) => { const r = [u0]; for (let k = 0; k < n; k++) r.push(f(r[k], k)); return r; };
const num = [];
const expect = (id, got, want) => { num.push(id); if (!near(got, want)) err(`MATH ${id}: computed ${got}, content says ${want}`); };
if (COURSE !== 'suites') {
  // Each other course keeps its own independent recomputation next to its content.
  require(path.join(root, 'tools', 'math.js'))({ expect, num, err, near });
} else {

// c1
expect('c1-u1 rank of 10th term from u0', 10 - 1, 9);
expect('c1-u2 smallest n with n-3>=0', [0, 1, 2, 3, 4].find((n) => n - 3 >= 0), 3);
{ const u = (n) => n * n - 3 * n; expect('c1-a1 u5-u2', u(5) - u(2), 12); }
{ const u = (n) => (-1) ** n * (n + 1) / n; expect('c1-a2 u3+u4', u(3) + u(4), -1 / 12); }
expect('c1-m1 terms u2..u20', 20 - 2 + 1, 19);
{ const u = (n) => n / (n + 1); expect('c1-m2 v3=u6', u(6), 6 / 7); }
// c2
expect('c2-u1 u2', iter(2, (u) => u * u - 1, 2), 8);
{ const s = seq(5, (u) => u + 3, 5); s.forEach((v, k) => expect(`c2-u3 3n+2 at n=${k + 1}`, v, 3 * (k + 1) + 2)); }
expect('c2-a1 u4 = 31 (u0=1, 2u+1)', iter(1, (u) => 2 * u + 1, 4), 31);
expect('c2-a2 u4 (u1=4, u/2+1)', iter(4, (u) => u / 2 + 1, 3), 9 / 4);
{ const s = seq(3, (u, n) => u + 2 * n + 1, 8); s.forEach((v, n) => expect(`c2-m1 n^2+3 at n=${n}`, v, n * n + 3)); }
expect('c2-m2 u0 from u2=18, q=3', 18 / 9, 2);
// c3
{ const u = (n) => n * n - 6 * n; for (let n = 3; n < 30; n++) if (!(u(n + 1) > u(n))) err(`MATH c3-a1 not increasing at ${n}`); if (!(u(3) < u(2))) err('MATH c3-a1 should decrease before rank 3'); num.push('c3-a1'); }
{ const u = (n) => 2 ** n / n; if (u(2) !== u(1)) err('MATH c3-a2 u2 should equal u1'); for (let n = 2; n < 40; n++) if (!(u(n + 1) > u(n))) err(`MATH c3-a2 at ${n}`); num.push('c3-a2'); }
{ const u = (n) => (3 * n - 1) / (n + 2); for (let n = 0; n < 30; n++) expect(`c3-m1 diff at ${n}`, u(n + 1) - u(n), 7 / ((n + 2) * (n + 3))); }
{ const s = seq(0.5, (u) => u - u * u, 30); s.forEach((v, n) => { if (n && !(v < s[n - 1])) err(`MATH c3-m2 not decreasing at ${n}`); }); num.push('c3-m2'); }
// c4
{ const u = (n) => (2 * n + 3) / (n + 1); let ok = true; for (let n = 0; n < 500; n++) if (!(u(n) > 2 && u(n) <= 3)) ok = false; if (!ok || u(0) !== 3) err('MATH c4-a1 bound 2<u<=3'); num.push('c4-a1'); }
{ // c4-a2: M works iff M/2+2 <= M
  [4, 5, 10].forEach((M) => { if (!(M / 2 + 2 <= M)) err(`MATH c4-a2 M=${M} should work`); });
  [2, 3, 3.9].forEach((M) => { if (M / 2 + 2 <= M) err(`MATH c4-a2 M=${M} should fail`); });
  if (iter(1, (u) => u / 2 + 2, 60) > 4) err('MATH c4-a2 sequence exceeds 4'); num.push('c4-a2'); }
{ const u = (n) => (-1) ** n * n / (n + 1); expect('c4-m1 u1', u(1), -1 / 2); expect('c4-m1 u2', u(2), 2 / 3); }
{ const s = seq(3, (u) => (u * u + 4) / (2 * u), 10); s.forEach((v, k) => { if (v < 2) err(`MATH c4-m2 u${k} < 2`); }); expect('c4-m2 u1', s[1], 13 / 6);
  [2.5, 3, 7].forEach((x) => expect(`c4-m2 identity at ${x}`, (x * x + 4) / (2 * x) - 2, (x - 2) ** 2 / (2 * x))); }
{ const s = seq(0, (u) => Math.sqrt(u + 2), 30); s.forEach((v, k) => { if (v < 0 || v > 2) err(`MATH c4-u3 u${k} out of [0,2]`); }); num.push('c4 example'); }
// c5
{ const s = seq(1, (u) => -2 * u, 4); if (!(s[1] < s[0] && s[2] > s[1])) err('MATH c5-u1 not alternating'); num.push('c5-u1'); }
{ const q = 0.7, n = 6; let S1 = 0; for (let k = 0; k <= n; k++) S1 += q ** k; expect('c5-u3 geometric sum', S1, (1 - q ** (n + 1)) / (1 - q)); }
{ const r = (28 - 7) / 7; let s = 0; for (let k = 2; k <= 9; k++) s += 7 + (k - 2) * r; expect('c5-a1 sum u2..u9', s, 140); expect('c5-a1 distractor 122.5', 7 * 35 / 2, 122.5); expect('c5-a1 distractor 157.5', 9 * 35 / 2, 157.5); }
{ let s = 0; for (let k = 1; k <= 6; k++) s += 3 * 2 ** (k - 1); expect('c5-a2 sum u1..u6', s, 189); }
{ const u = (n) => 5 * 3 ** (n + 1) / 2 ** (2 * n); expect('c5-m1 u0', u(0), 15); for (let n = 0; n < 10; n++) expect(`c5-m1 ratio at ${n}`, u(n + 1) / u(n), 3 / 4); }
{ const u = (n) => -2 * 1.5 ** n; for (let n = 0; n < 20; n++) if (!(u(n + 1) < u(n))) err('MATH c5-m2 not decreasing'); if (!(u(60) < -1e9)) err('MATH c5-m2 not -> -inf'); num.push('c5-m2'); }
// c6
{ const s = seq(1, (u) => u / 2 + 2, 10); s.forEach((v, n) => expect(`c6 example at ${n}`, v, 4 - 3 * 0.5 ** n)); }
{ const s = seq(7, (u) => 3 * u - 4, 6); s.forEach((v, n) => { if (n) expect(`c6-u3 v ratio at ${n}`, (v - 2) / (s[n - 1] - 2), 3); }); }
{ const s = seq(5, (u) => u / 2 + 1, 10); s.forEach((v, n) => expect(`c6-a1 at ${n}`, v, 2 + 3 * 0.5 ** n)); }
{ const s = seq(0, (u) => -2 * u + 3, 6); expect('c6-a2 u5', s[5], 33); s.forEach((v, n) => expect(`c6-a2 closed form at ${n}`, v, 1 - (-2) ** n)); }
{ const s = seq(2, (u) => 2 / 3 * u + 1, 12); let acc = 0; s.forEach((v, n) => { acc += v; expect(`c6-m1 S_${n}`, acc, 3 * n + 3 * (2 / 3) ** (n + 1));
    if (near(acc, 3 * n + 2 * (2 / 3) ** (n + 1))) err(`MATH c6-m1 distractor C coincides at n=${n}`);
    if (near(acc, 3 * (n + 1) - 3 * (2 / 3) ** (n + 1))) err(`MATH c6-m1 distractor A coincides at n=${n}`);
    if (near(acc, 3 * (n + 1) - (2 / 3) ** (n + 1))) err(`MATH c6-m1 distractor D coincides at n=${n}`); }); }
{ const s = seq(6, (u) => u / 2 + 3, 5); s.forEach((v) => expect('c6-m2 constant at 6', v, 6)); [3, 0, 1.5].forEach((x) => { if (near(x / 2 + 3, x)) err(`MATH c6-m2 ${x} is also fixed`); }); }
// ch1
{ const s = seq(0, (u) => 2 / 3 * u + 2, 40);
  s.forEach((v, n) => { if (!(v >= 0 && v < 6)) err(`MATH ch1-q1 u${n} out of [0,6)`); expect(`ch1-q3 closed form at ${n}`, v, 6 - 6 * (2 / 3) ** n); if (n) { expect(`ch1-q2 diff at ${n - 1}`, v - s[n - 1], (6 - s[n - 1]) / 3); expect(`ch1-q6 w at ${n - 1}`, v - s[n - 1], 2 * (2 / 3) ** (n - 1)); } });
  let acc = 0; s.forEach((v, n) => { acc += v; expect(`ch1-q4 S_${n}`, acc, 6 * n - 12 + 18 * (2 / 3) ** (n + 1)); });
  const first = s.findIndex((v) => v > 5.9); expect('ch1-q5 smallest n with u_n > 5.9', first, 11); }
// Flashcard/recall numeric claims
{ const s = seq(1, (u) => 2 * u + 1, 6); s.forEach((v, n) => expect(`r-c2-3 at ${n}`, v, 2 ** (n + 1) - 1)); }
{ const s = seq(1, (u) => 3 * u - 2, 6); s.forEach((v) => expect('r-c6-2 constant', v, 1)); }
{ for (let n = 0; n < 20; n++) expect(`r-c3-2 at ${n}`, (n + 1) / (n + 2) - n / (n + 1), 1 / ((n + 1) * (n + 2))); }
expect('r-c1-2 terms u5..u30', 30 - 5 + 1, 26);

/* ───────── Part 2 ───────── */
const big = 1e7;
const limitNear = (id, f, want, tol) => { // value at a large n, and the trend between two large n
  const a = f(big), b = f(big * 10); num.push(id);
  if (!(Math.abs(b - want) <= Math.abs(a - want) + 1e-12 && Math.abs(b - want) < (tol || 1e-3))) err(`MATH ${id}: f(1e8)=${b}, content says limit ${want}`);
};
const firstN = (pred, from) => { for (let n = from || 0; n < 1e6; n++) if (pred(n)) return n; return -1; };
// c7
expect('c7-a1 smallest N with |u_n-3|<0.01', firstN((n) => 2 / (n + 1) < 0.01), 200);
{ const N = 200; let ok = true; for (let n = N; n < N + 5000; n++) if (!(2 / (n + 1) < 0.01)) ok = false; if (!ok) err('MATH c7-a1 not all n>=200'); }
expect('c7-a2 smallest n>=1 with 1/n^2<1e-4', firstN((n) => 1 / (n * n) < 1e-4, 1), 101);
limitNear('c7-u1 1+1/n', (n) => 1 + 1 / n, 1);
// c8
limitNear('c8-a1', (n) => (3 * n * n - 5 * n + 1) / (2 * n * n + 7), 1.5);
limitNear('c8-a2', (n) => 1 / (Math.sqrt(n + 1) + Math.sqrt(n)), 0); // conjugate form of sqrt(n+1)-sqrt(n)
{ for (let n = 1; n < 50; n++) expect(`c8-a2 conjugate identity at ${n}`, Math.sqrt(n + 1) - Math.sqrt(n), 1 / (Math.sqrt(n + 1) + Math.sqrt(n))); }
{ const f = (n) => ((2 / 3) ** n + 1) / (1 + 3 ** -n); num.push('c8-m1'); if (Math.abs(f(200) - 1) > 1e-12) err('MATH c8-m1'); for (let n = 1; n < 30; n++) expect(`c8-m1 rewrite at ${n}`, (2 ** n + 3 ** n) / (3 ** n + 1), f(n)); }
limitNear('c8-m2', (n) => 1 / (Math.sqrt(1 + 1 / n) + 1), 0.5);
{ for (let n = 1; n < 50; n++) expect(`c8-m2 rewrite at ${n}`, n * (Math.sqrt(1 + 1 / n) - 1), 1 / (Math.sqrt(1 + 1 / n) + 1)); }
{ num.push('c8-u2'); if (!(200 ** 3 / 2 ** 200 < 1e-50)) err('MATH c8-u2'); }
// c9
limitNear('c9-a1', (n) => (n + Math.sin(n)) / n, 1);
limitNear('c9-a2', (n) => (2 * n + Math.cos(n)) / (n + 1), 2);
{ const T = (n) => { let a = 0; for (let k = 1; k <= n; k++) a += n / (n * n + k); return a; };
  [10, 100, 1000, 10000].forEach((n) => { num.push(`c9-m1 bounds at ${n}`); const v = T(n); if (!(v >= n * n / (n * n + n) - 1e-12 && v <= n * n / (n * n + 1) + 1e-12)) err(`MATH c9-m1 bounds at ${n}`); });
  num.push('c9-m1 limit'); if (Math.abs(T(100000) - 1) > 1e-4) err('MATH c9-m1 limit'); }
// c10
{ let u = 0; for (let n = 1; n <= 2000; n++) { u += 1 / (n * n); if (u > 2 - 1 / n + 1e-12) err(`MATH c10-a1 bound fails at ${n}`); } num.push('c10-a1 bound');
  expect('c10-a1 u2 > 1', 1 + 1 / 4, 1.25); num.push('c10-a1 1+1/n false'); if (!(1 + 1 / 4 + 1 / 9 > 1 + 1 / 3)) err('MATH c10-a1 distractor D not refuted'); }
{ const s = seq(0, (u) => Math.sqrt(u + 2), 80); s.forEach((v, n) => { if (!(v >= 0 && v <= 2)) err(`MATH c10-a2 bound ${n}`); if (n && v < s[n - 1]) err(`MATH c10-a2 not increasing ${n}`); }); expect('c10-a2 limit', Math.round(s[80] * 1e9) / 1e9, 2); }
{ const s = seq(3, (u) => (u + 4 / u) / 2, 30); s.forEach((v, n) => { if (v < 2 - 1e-12) err(`MATH c10-m2 below 2 at ${n}`); if (n && v > s[n - 1] + 1e-15) err(`MATH c10-m2 not decreasing ${n}`); }); expect('c10-m2 limit', s[30], 2); }
// c11
{ const u = (n) => { let a = 0; for (let k = 1; k <= n; k++) a += 1 / (k * k); return a; }, v = (n) => u(n) + 1 / n;
  expect('c11-a1 u3', u(3), 49 / 36); expect('c11-a1 v3', v(3), 61 / 36);
  for (let n = 1; n < 60; n++) { expect(`c11-a2 v diff at ${n}`, v(n + 1) - v(n), -1 / (n * (n + 1) ** 2));
    if (near(v(n + 1) - v(n), -1 / (n * (n + 1)))) err(`MATH c11-a2 distractor C coincides at ${n}`); }
  num.push('c11-a1 bracket'); const pi2 = Math.PI ** 2 / 6; if (!(u(3) <= pi2 && pi2 <= v(3))) err('MATH c11-a1 limit outside bracket'); }
{ const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const u = (n) => { let a = 0; for (let k = 0; k <= n; k++) a += 1 / fact(k); return a; }, v = (n) => u(n) + 1 / (n * fact(n));
  const rel = (x, y) => Math.abs(x - y) <= 1e-6 * Math.abs(y); // values get tiny: compare relatively
  for (let n = 1; n < 10; n++) { const d = v(n + 1) - v(n); num.push(`c11-m1 v diff at ${n}`);
    if (!rel(d, -1 / (n * (n + 1) * fact(n + 1)))) err(`MATH c11-m1 v diff at ${n}: ${d}`);
    if (n > 1 && rel(d, -1 / ((n + 1) * fact(n + 1)))) err(`MATH c11-m1 distractor C coincides at ${n}`);
    num.push(`c11-m1 e bracket ${n}`); if (!(u(n) <= Math.E + 1e-15 && Math.E <= v(n) + 1e-15)) err(`MATH c11-m1 e outside [u,v] at ${n}`); }
  expect('c11-m2 smallest n', firstN((n) => 1 / (n * fact(n)) < 1e-3, 1), 6); }
// c12
{ const s = seq(1, (u) => Math.sqrt(2 * u + 3), 80); s.forEach((v, n) => { if (!(v >= 1 && v <= 3)) err(`MATH c12-a1 bound ${n}`); if (n && v < s[n - 1]) err(`MATH c12-a1 monotone ${n}`); }); expect('c12-a1 limit', Math.round(s[80] * 1e9) / 1e9, 3); expect('c12-a1 u1', s[1], Math.sqrt(5)); }
expect('c12-a2', Math.sqrt(2 * 2 + 5), 3);
{ const s = seq(0.5, (u) => u * (2 - u), 12); s.forEach((v, n) => { if (!(v >= 0 && v <= 1)) err(`MATH c12-m1 bound ${n}`); if (n && v < s[n - 1]) err(`MATH c12-m1 monotone ${n}`); }); expect('c12-m1 limit', s[12], 1); expect('c12-m1 f(1/2)', s[1], 0.75); }
// c13
expect('c13-u1 fixed point of 5u-8', -8 / (1 - 5), 2);
expect('c13-a1 u10', iter(-3, (u) => u + 4, 10), 37);
limitNear('c13-a2', (n) => n * n / 3 ** n + (2 / 3) ** n, 0); { num.push('c13-a2 at 100'); if (!((100 ** 2 + 2 ** 100) / 3 ** 100 < 1e-15)) err('MATH c13-a2'); }
{ const s = seq(4, (u) => Math.sqrt(u + 6), 60); s.forEach((v, n) => { if (v < 3) err(`MATH c13-m2 below 3 at ${n}`); if (n && v > s[n - 1]) err(`MATH c13-m2 not decreasing ${n}`); }); expect('c13-m2 limit', Math.round(s[60] * 1e9) / 1e9, 3); expect('c13-m2 u1', s[1], Math.sqrt(10)); }
// ch2: u0 = 2, u_{n+1} = 4 - 3/u_n
{ const f = (u) => 4 - 3 / u, s = seq(2, f, 40);
  expect('ch2-q1 f(2)', f(2), 2.5); expect('ch2-q1 f(3)', f(3), 3); expect('ch2 u2', s[2], 14 / 5);
  for (let x = 2; x < 3; x += 0.01) { if (f(x + 0.01) < f(x)) err('MATH ch2-q1 f not increasing'); }
  s.forEach((v, n) => {
    if (!(v >= 2 && v <= 3)) err(`MATH ch2-q1 u${n} outside [2,3]`);
    if (n < 39) { expect(`ch2-q2 diff at ${n}`, s[n + 1] - v, -(v - 1) * (v - 3) / v); if (s[n + 1] < v) err(`MATH ch2-q2 not increasing at ${n}`); }
    const t = (1 / 3) ** n;
    expect(`ch2-q4 v_n at ${n}`, (v - 3) / (v - 1), -t);
    expect(`ch2-q5 closed form at ${n}`, v, (3 + t) / (1 + t));
    num.push(`ch2-q5 bound at ${n}`); if (!(3 - v >= -1e-15 && 3 - v <= 2 * t + 1e-15)) err(`MATH ch2-q5 bound at ${n}`);
    expect(`ch2-q6 gap at ${n}`, 3 - v, 2 / (3 ** n + 1));
  });
  expect('ch2-q5 n=1 refutes (1/3)^n', 3 - s[1], 0.5);
  expect('ch2-q6 smallest n', s.findIndex((v) => 3 - v < 1e-3), 7);
  expect('ch2-q3 limit', Math.round(s[40] * 1e9) / 1e9, 3);
  [1, 3].forEach((l) => expect(`ch2 fixed point ${l}`, f(l), l)); }
// Part 2 flashcards / recall numeric claims
expect('r-c7-3 smallest n with 1/n<1e-3', firstN((n) => 1 / n < 1e-3, 1), 1001);
limitNear('r-c8-3', (n) => 1 / (Math.sqrt(1 + 1 / n) + 1), 0.5);
{ for (let n = 1; n < 40; n++) expect(`r-c8-3 rewrite at ${n}`, Math.sqrt(n * n + n) - n, 1 / (Math.sqrt(1 + 1 / n) + 1)); }
expect('r-c12-3', 2 * 2 + 3 * 2, 10);
{ const s = seq(4, (u) => 2 * u - 3, 10); num.push('r-c12-2 diverges'); if (!(s[10] > 1000)) err('MATH r-c12-2'); expect('r-c12-2 fixed point', 2 * 3 - 3, 3); }
  // Tutor help: intermediate values quoted in hints, guided steps and corrections
  { const u = seq(7, (v) => v + 3, 7); expect('tutor c5-a1 terms', u.length, 8); expect('tutor c5-a1 sum', u.reduce((x, y) => x + y, 0), 140); expect('tutor c5-a1 u3+u8', u[1] + u[6], 35); expect('tutor c5-a1 half', 35 / 2, 17.5); }
  { const u = (n) => 5 * 3 ** (n + 1) / 2 ** (2 * n); for (let n = 0; n < 12; n++) expect(`tutor c5-m1 form ${n}`, u(n), 15 * 0.75 ** n); expect('tutor c5-m1 u1', u(1), 45 / 4); expect('tutor c5-m1 2^6', 2 ** 6, 4 ** 3); }
  { const u = seq(3, (v, k) => v + 2 * k + 1, 12); [4, 7, 12, 19].forEach((v, i) => expect(`tutor c2-m1 u${i + 1}`, u[i + 1], v)); for (let n = 1; n < 12; n++) { expect(`tutor c2-m1 odd sum ${n}`, (n - 1) * n + n, n * n); expect(`tutor c2-m1 u${n}`, u[n], n * n + 3); } expect('tutor c2-m1 trap', (1 + 1) ** 2 + 2, 6); }
  { const u = seq(5, (v) => v / 2 + 1, 15); u.forEach((v, n) => expect(`tutor c6-a1 u${n}`, v, 2 + 3 * 0.5 ** n)); expect('tutor c6-a1 u1', u[1], 3.5); }
  { const u = (n) => (3 * n - 1) / (n + 2); for (let n = 0; n < 20; n++) { expect(`tutor c3-m1 diff ${n}`, u(n + 1) - u(n), 7 / ((n + 2) * (n + 3))); expect(`tutor c3-m1 expand ${n}`, (3 * n + 2) * (n + 2) - (3 * n - 1) * (n + 3), 7); } expect('tutor c3-m1 u1', u(1), 2 / 3); }
  { let x = 3; for (let n = 0; n < 15; n++) { const y = (x * x + 4) / (2 * x); expect(`tutor c4-m2 identity ${n}`, y - 2, (x - 2) ** 2 / (2 * x)); num.push('c4-m2 >=2'); if (y < 2 - 1e-12) err('MATH tutor c4-m2 bound'); x = y; } }
  { const s = seq(0, (v) => Math.sqrt(v + 2), 60); expect('tutor c10-a2 limit', Math.round(s[60] * 1e9) / 1e9, 2); [2, -1].forEach((l) => expect(`tutor c10-a2 root ${l}`, l * l - l - 2, 0)); }
  { const f = (x) => 4 - 3 / x; expect('tutor ch2-q1 f(2)', f(2), 2.5); expect('tutor ch2-q1 f(3)', f(3), 3); let x = 2; for (let n = 0; n < 30; n++) { x = f(x); num.push('ch2 stable'); if (x < 2 || x > 3) err('MATH tutor ch2-q1 stable'); } }
  // rollout files tutor-2 … tutor-7: intermediate values quoted in hints, steps and corrections
  { const u = (n) => n * n - 6 * n; for (let n = 0; n < 12; n++) expect(`tutor c3-a1 diff ${n}`, u(n + 1) - u(n), 2 * n - 5); }
  { const u = (n) => 2 ** n / n; expect('tutor c3-a2 u1=u2', u(1), u(2)); for (let n = 1; n < 15; n++) expect(`tutor c3-a2 ratio ${n}`, u(n + 1) / u(n), 2 * n / (n + 1)); }
  { const u = (n) => (2 * n + 3) / (n + 1); for (let n = 0; n < 15; n++) expect(`tutor c4-a1 form ${n}`, u(n), 2 + 1 / (n + 1)); expect('tutor c4-a1 u0', u(0), 3); expect('tutor c4-a2 M=2 trap', 0.5 * 2 + 2, 3); }
  { const u = (n) => (-1) ** n * n / (n + 1); expect('tutor c4-m1 u1', u(1), -0.5); expect('tutor c4-m1 u2', u(2), 2 / 3); }
  { expect('tutor c5-a2 sum', [3, 6, 12, 24, 48, 96].reduce((a, b) => a + b), 189); expect('tutor c5-a2 formula', 3 * (1 - 64) / (1 - 2), 189); }
  { const u = seq(0, (v) => -2 * v + 3, 5); [0, 3, -3, 9, -15, 33].forEach((v, i) => expect(`tutor c6-a2 u${i}`, u[i], v)); for (let n = 0; n <= 5; n++) expect(`tutor c6-a2 form ${n}`, u[n], 1 - (-2) ** n); }
  { const u = seq(2, (v) => 2 / 3 * v + 1, 12); let S = 0; for (let n = 0; n <= 12; n++) { S += u[n]; expect(`tutor c6-m1 u${n}`, u[n], 3 - (2 / 3) ** n); expect(`tutor c6-m1 S${n}`, S, 3 * n + 3 * (2 / 3) ** (n + 1)); } expect('tutor c6-m1 S1', 2 + 7 / 3, 13 / 3); expect('tutor c6-m2 u1', 0.5 * 6 + 3, 6); expect('tutor c6-m2 u0=3', 1.5 + 3, 4.5); }
  { expect('tutor c7-a1 n=199', 2 / 200, 0.01); if (!(2 / 201 < 0.01)) err('MATH tutor c7-a1'); expect('tutor c7-a2 n=100', 1 / 100 ** 2, 1e-4); }
  { const g = (n) => n * (Math.sqrt(1 + 1 / n) - 1); expect('tutor c8-m2 limit', Math.round(g(1e7) * 1e5) / 1e5, 0.5); expect('tutor c8-a2 conj', Math.sqrt(101) - 10, 1 / (Math.sqrt(101) + 10)); }
  { for (let n = 1; n < 30; n++) { let T = 0; for (let k = 1; k <= n; k++) T += n / (n * n + k); num.push('c9-m1'); if (T < n * n / (n * n + n) - 1e-12 || T > n * n / (n * n + 1) + 1e-12) err(`MATH tutor c9-m1 bounds ${n}`); } }
  { let u = 0; for (let n = 1; n < 40; n++) { u += 1 / (n * n); num.push('c10-a1'); if (u > 2 - 1 / n + 1e-12) err(`MATH tutor c10-a1 bound ${n}`); } expect('tutor c10-a1 u3', 1 + 1 / 4 + 1 / 9, 49 / 36); expect('tutor c10-m2 u1', 0.5 * (3 + 4 / 3), 13 / 6); }
  { const v = (n) => { let s = 0; for (let k = 1; k <= n; k++) s += 1 / (k * k); return s + 1 / n; }; for (let n = 1; n < 20; n++) expect(`tutor c11-a2 diff ${n}`, v(n + 1) - v(n), -1 / (n * (n + 1) ** 2)); expect('tutor c11-a1 v3', 49 / 36 + 1 / 3, 61 / 36); }
  { const fact = (n) => (n < 2 ? 1 : n * fact(n - 1)); const v = (n) => { let s = 0; for (let k = 0; k <= n; k++) s += 1 / fact(k); return s + 1 / (n * fact(n)); }; for (let n = 1; n < 12; n++) expect(`tutor c11-m1 diff ${n}`, v(n + 1) - v(n), -1 / (n * (n + 1) * fact(n + 1))); expect('tutor c11-m1 n=2', 1 / 6 + 1 / 18 - 1 / 4, -1 / 36); expect('tutor c11-m2 5', 5 * fact(5), 600); expect('tutor c11-m2 6', 6 * fact(6), 4320); }
  { expect('tutor c12-m1 f(1/2)', 0.5 * (2 - 0.5), 0.75); expect('tutor c12-a2', Math.sqrt(2 * 2 + 5), 3); const s = seq(4, (v) => Math.sqrt(v + 6), 60); expect('tutor c13-m2 limit', Math.round(s[60] * 1e9) / 1e9, 3); expect('tutor c13-m2 u1', s[1], Math.sqrt(10)); expect('tutor c13-a1', -3 + 10 * 4, 37); }
  { const u = (n) => 6 - 6 * (2 / 3) ** n, r = seq(0, (v) => 2 / 3 * v + 2, 14); let S = 0; for (let n = 0; n <= 14; n++) { S += r[n]; expect(`tutor ch1-q3 u${n}`, r[n], u(n)); expect(`tutor ch1-q4 S${n}`, S, 6 * n - 12 + 18 * (2 / 3) ** (n + 1)); expect(`tutor ch1-q6 w${n}`, u(n + 1) - u(n), 2 * (2 / 3) ** n); } expect('tutor ch1-q5 (2/3)^10', Math.round((2 / 3) ** 10 * 1e4) / 1e4, 0.0173); expect('tutor ch1-q5 (2/3)^11', Math.round((2 / 3) ** 11 * 1e4) / 1e4, 0.0116); if (!(u(10) <= 5.9 && u(11) > 5.9)) err('MATH tutor ch1-q5'); expect('tutor ch1-q5 u10', Math.round(u(10) * 1e3) / 1e3, 5.896); expect('tutor ch1-q5 u11', Math.round(u(11) * 1e3) / 1e3, 5.931); }
  { const f = (x) => 4 - 3 / x, r = seq(2, f, 14); for (let n = 0; n <= 14; n++) { const t = 3 ** -n; expect(`tutor ch2-q5 u${n}`, r[n], (3 + t) / (1 + t)); expect(`tutor ch2-q6 gap${n}`, 3 - r[n], 2 / (3 ** n + 1)); expect(`tutor ch2-q4 v${n}`, (r[n] - 3) / (r[n] - 1), -t); } expect('tutor ch2-q3 f(5/2)', f(2.5), 14 / 5); if (!(2 / (3 ** 6 + 1) >= 1e-3 && 2 / (3 ** 7 + 1) < 1e-3)) err('MATH tutor ch2-q6'); }
}

if (S.tutor) {
  const ex = S.tutorExcluded || [], ids = Object.keys(qById), missing = ids.filter((id) => !S.tutor[id] && !ex.includes(id));
  ex.forEach((id) => { if (!qById[id]) err(`tutorExcluded: no such question ${id}`); if (S.tutor[id]) err(`${id}: both excluded and tutored`); });
  console.log(`Tutor help: ${Object.keys(S.tutor).length} of ${ids.length - ex.length} eligible exercises (${ex.length} recall questions excluded)`);
  if (missing.length) (process.env.TUTOR_PARTIAL ? console.log : err)(`tutor coverage: ${missing.length} eligible exercises have no help: ${missing.join(' ')}`);
}
{
  const pages = ALL.length * 2, dar = ALL.reduce((n, id) => n + ['sci', 'child'].filter((s) => S.concepts[id][s].ary).length, 0);
  const alts = ALL.reduce((n, id) => n + (S.concepts[id].alt || []).length, 0), withAlt = ALL.filter((id) => (S.concepts[id].alt || []).length).length;
  console.log(`Teaching: Darija on ${dar} of ${pages} explanation pages · ${alts} alternative explanations on ${withAlt} of ${ALL.length} concepts`);
}
const qCount = ALL.reduce((a, id) => a + ['understand', 'apply', 'mastery'].reduce((b, s) => b + S.concepts[id].stages[s].length, 0), 0) + S.challenges.reduce((a, c) => a + c.questions.length, 0);
console.log(`Questions: ${qCount} · flashcards: ${S.flashcards.length} · recall: ${S.recall.length} · text checks: ${checks} · numeric checks: ${num.length}`);
if (errors.length) { console.log(`\n${errors.length} problem(s):`); errors.forEach((e) => console.log(' - ' + e)); process.exit(1); }
console.log('All checks passed.');
