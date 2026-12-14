/* Checks lessons/registry.js against the site: node lessons/check.js
   - every subject and lesson id is unique, every lesson names a known subject and has fr/en/ar title and desc;
   - every href and extras href points to an existing file;
   - for an interactive course: storageKey and courseId match the course's own config, and `concepts`
     equals the number of concepts in the course outline (the denominator of the progress bars). */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const problems = [];
const err = (m) => problems.push(m);

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'registry.js'), 'utf8'), sandbox);
const REG = sandbox.window.BLEU_LESSONS;
if (!REG) { console.error('registry.js did not define window.BLEU_LESSONS'); process.exit(1); }

const LANGS = ['fr', 'en', 'ar'];
const full = (o, where) => LANGS.forEach((l) => { if (!o || !String(o[l] || '').trim()) err(`${where}: missing ${l}`); });
const exists = (href, where) => { if (!fs.existsSync(path.join(root, href.split(/[?#]/)[0]))) err(`${where}: file not found ${href}`); };

const subjectIds = REG.subjects.map((s) => s.id);
if (new Set(subjectIds).size !== subjectIds.length) err('duplicate subject id');
REG.subjects.forEach((s) => full(s.title, `subject ${s.id}.title`));

const ids = new Set();
REG.lessons.forEach((L) => {
  const at = `lesson ${L.id}`;
  if (ids.has(L.id)) err(`${at}: duplicate id`); ids.add(L.id);
  if (!subjectIds.includes(L.subject)) err(`${at}: unknown subject ${L.subject}`);
  full(L.title, `${at}.title`); full(L.desc, `${at}.desc`);
  exists(L.href, at);
  (L.extras || []).forEach((x, i) => { exists(x.href, `${at}.extras[${i}]`); full(x.label, `${at}.extras[${i}].label`); });
  if (L.kind !== 'course') return;
  // Load the course's content scripts (everything under content/) exactly as its index.html lists them.
  const dir = path.join(root, path.dirname(L.href));
  const html = fs.readFileSync(path.join(root, L.href), 'utf8');
  const box = { window: {} }; vm.createContext(box);
  [...html.matchAll(/<script src="(content\/[^"?]+)/g)].forEach((m) => vm.runInContext(fs.readFileSync(path.join(dir, m[1]), 'utf8'), box));
  const S = box.window.SUITES;
  if (!S || !S.config) { err(`${at}: course content not found`); return; }
  if (S.config.storageKey !== L.storageKey) err(`${at}: storageKey ${L.storageKey} ≠ course ${S.config.storageKey}`);
  if (S.config.courseId && S.config.courseId !== L.id) err(`${at}: id ≠ course courseId ${S.config.courseId}`);
  const n = (S.outline || []).filter((o) => o.ready !== false).length;
  if (n !== L.concepts) err(`${at}: concepts ${L.concepts} ≠ ${n} in the course outline`);
});

console.log(`Registry: ${REG.subjects.length} subjects, ${REG.lessons.length} lessons`);
if (problems.length) { console.log(`${problems.length} problem(s):`); problems.forEach((p) => console.log(' - ' + p)); process.exit(1); }
console.log('All checks passed.');
