/* Every check of the project, at the same time. Run: npm test */
'use strict';
const { spawn } = require('child_process'), path = require('path'), root = path.join(__dirname, '..');
const LIST = [...['suites', 'continuite', 'derivabilite', 'primitives', 'logarithme', 'complexes', 'dipole-rc', 'dipole-rl', 'circuit-rlc', 'transformations-limitees', 'etat-equilibre', 'acide-base', 'transmission'].map((c) => ['suites/tools/verify.js', c]), ['dipole-rl/tools/verify-lab.js'], ['nationaux/verify.js'], ['nationaux/verify-revision.js'], ['nationaux/tools/revision.js', '--check'], ['english/tools/verify.js'], ['english/tools/verify-grading.js'], ['english/tools/verify-learning.js'], ['learn/verify-papers.js'], ['learn/verify-session.js'], ['learn/verify-notebook.js'], ['app/verify-sync.js'], ['app/verify-cloud.js'], ['app/verify-notes.js'], ['app/verify-update.js'], ['app/verify-reminders.js'], ['tools/check-escapes.js'], ['qn/verify.js'], ['lessons/check.js'], ['tools/build-catalog.js', '--check']];
const queue = LIST.slice(); let failed = 0;
const next = () => new Promise((done) => {
  const a = queue.shift(); if (!a) return done(); let out = ''; const p = spawn(process.execPath, a, { cwd: root }); p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; });
  p.on('close', (c) => { if (c) failed += 1; const l = out.trim().split('\n'); console.log(`${c ? 'FAILED' : 'ok    '} ${a.join(' ')} : ${(c ? l.slice(0, 12).join('\n') : l.pop()).slice(0, c ? 2500 : 170)}`); if (c && process.env.CI) console.log(`::error::${a.join(' ')}: ${l.slice(0, 12).join(' | ').slice(0, 900)}`); done(next()); });
});
Promise.all([next(), next(), next(), next()]).then(() => { console.log(failed ? `${failed} of ${LIST.length} checks failed` : `All ${LIST.length} checks passed`); process.exit(failed ? 1 : 0); });
