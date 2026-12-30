/* Helpers to write data/<id>.json from a Node script (String.raw for LaTeX). Run from the root of the site. Not packaged in the application */
const fs = require('fs'), inv = require(process.cwd() + '/nationaux/tools/inventaire.json');
const o = (t, err) => (err ? { t, err } : { t, ok: true }), need = (t, err) => ({ t, need: true, err });
const err = (type, skill, cause, q, right, a, b) => ({ type, skill, cause, diag: { q, o: [o(right), { t: a[0], skill: a[1] || skill }, { t: b[0], skill: b[1] || skill }] } });
const tex = (s) => s.replace(/\$\$([\s\S]*?)\$\$/g, (m, x) => `$\\displaystyle ${x.trim()}$`).split('$').map((p, i) => (i % 2 ? p.replace(/</g, '\\lt ').replace(/>/g, '\\gt ') : p)).join('$').replace(/\n+/g, ' ').trim();
const Q = (id, x) => { const s = inv.find((q) => q.id === id); return Object.assign({ id, num: s.question, points: s.points, page: s.page, stem: tex(s.stem.replace(/^\*\*[^$]*?\*\*\s*/, '').replace(/\s*\*\*\[.*?\]\*\*/, '')), official: { kind: s.official.kind, text: s.official.kind === 'elements' ? s.official.text.split(/\n\n+/).map(tex).join('<br>') : '' }, themes: s.themes }, x); };
const help = (skill, hints, steps) => ({ hints, steps, skill }), C = 'calcul', J = 'justification';
const save = (n, x) => fs.writeFileSync(`nationaux/data/${n}.json`, JSON.stringify(x, null, 1) + '\n'), read = (n) => JSON.parse(fs.readFileSync(`nationaux/data/${n}.json`, 'utf8'));
module.exports = { fs, o, need, err, Q, help, C, J, save, read, ai: { beforeTry: 'indice', afterTry: 'explication', afterCorrection: 'complet', never: ['donner la réponse d’une question suivante', 'donner la réponse finale avant l’essai de l’élève'] } };
