/* Prepares a new version: node tools/release.js 1.2.0 "Title" "First news" "Second news" [--mandatory]
   Writes app/version.json (the only place where the version is written) and adds the news to CHANGELOG.md. Publishes nothing by itself.
   --mandatory: every older version must be updated (minimumVersionCode = this version). */
'use strict';
const fs = require('fs'), path = require('path'), U = require('../app/update.js');
function next(old, name, title, news, must, day) {
  const num = (s) => s.split('.').map(Number), a = num(name), b = num(old.versionName), i = a.findIndex((n, k) => n !== b[k]);
  if (!/^\d+\.\d+\.\d+$/.test(name) || i < 0 || a[i] < b[i]) throw new Error(`The new version must be higher than ${old.versionName}, for example ${b[0]}.${b[1] + 1}.0`);
  const x = { versionName: name, versionCode: old.versionCode + 1, minimumVersionCode: must ? old.versionCode + 1 : old.minimumVersionCode, releaseDate: day, title, changelog: news }, bad = U.problems(x, true);
  if (bad.length) throw new Error('Not valid: ' + bad.join(', ')); return x;
}
if (require.main === module) {
  const root = path.join(__dirname, '..'), file = path.join(root, 'app/version.json'), log = path.join(root, 'CHANGELOG.md'), args = process.argv.slice(2), must = args.includes('--mandatory'), [name, title, ...news] = args.filter((a) => a !== '--mandatory');
  try {
    if (!name || !title || !news.length) throw new Error('node tools/release.js 1.2.0 "Title" "First news" "Second news" [--mandatory]');
    const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, x = next(JSON.parse(fs.readFileSync(file, 'utf8')), name, title, news, must, day);
    fs.writeFileSync(file, JSON.stringify(x, null, 2) + '\n');
    fs.writeFileSync(log, fs.readFileSync(log, 'utf8').replace(/\r\n/g, '\n').replace(/\n## /, `\n## ${name} (${x.versionCode}), ${day}\n\n${title}\n\n${news.map((s) => '- ' + s).join('\n')}\n\n## `));
    console.log(`Version ${name}, number ${x.versionCode}${must ? ', mandatory' : ''}.\nFor English and Arabic, add "translations" in app/version.json (optional).\nThen: npm test, commit, push. GitHub builds, checks, publishes the APK, then announces it.`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
module.exports = { next };
