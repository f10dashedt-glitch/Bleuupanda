/* Used by GitHub Actions (.github/workflows/android.yml).
   node tools/latest.js needed   says whether app/version.json is newer than the version announced in latest-version.json
   node tools/latest.js write    writes latest-version.json. Only after the APK was downloaded from its public address and compared. */
'use strict';
const fs = require('fs'), path = require('path'), U = require('../app/update.js'), root = path.join(__dirname, '..'), out = path.join(root, 'latest-version.json');
const address = (name) => `https://github.com/f10dashedt-glitch/Bleuupanda/releases/download/v${name}/BleuPanda-${name}.apk`;
const announce = (v) => { const { versionName, versionCode, minimumVersionCode, releaseDate, title, changelog, ...rest } = v; return { versionName, versionCode, minimumVersionCode, releaseDate, title, changelog, downloadUrl: address(versionName), ...rest }; };
/* Same number again: nothing to do. Lower number, or another name for the same number: a mistake. */
function needed(v, old) {
  if (!old || v.versionCode > old.versionCode) { if (old && v.versionName === old.versionName) throw new Error('New number, but still the same version name'); return true; }
  if (v.versionCode < old.versionCode || v.versionName !== old.versionName) throw new Error(`Version ${v.versionName} (${v.versionCode}) is not higher than the published one, ${old.versionName} (${old.versionCode})`); return false;
}
if (require.main === module) {
  try {
    const v = JSON.parse(fs.readFileSync(path.join(root, 'app/version.json'), 'utf8')), bad = U.problems(v, true); if (bad.length) throw new Error('app/version.json: ' + bad.join(', '));
    const old = fs.existsSync(out) ? U.parse(fs.readFileSync(out, 'utf8')) : null; if (fs.existsSync(out) && !old) throw new Error('latest-version.json is not valid');
    if (process.argv[2] === 'needed') console.log(`release=${needed(v, old)}\nname=${v.versionName}\ncode=${v.versionCode}\nurl=${address(v.versionName)}`);
    else if (process.argv[2] === 'write') { if (needed(v, old)) { const text = JSON.stringify(announce(v), null, 2) + '\n'; if (!U.parse(text)) throw new Error('The application would refuse this file'); fs.writeFileSync(out, text); } }
    else throw new Error('needed or write');
  } catch (e) { console.error('::error::' + e.message); process.exit(1); }
}
module.exports = { announce, needed, address };
