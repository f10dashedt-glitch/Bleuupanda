/* node qn/tools/release.js needed: is qn/version.json newer than the announced qn/latest.json? (output for GitHub)
   node qn/tools/release.js write:  announces it, once its APK can be downloaded. */
'use strict';
const fs = require('fs'), path = require('path'), U = require('../app/update.js'), v = U.read(require('../version.json')), file = path.join(__dirname, '../latest.json'), old = fs.existsSync(file) ? U.read(JSON.parse(fs.readFileSync(file, 'utf8'))) : null;
if (!v) { console.error('qn/version.json is not valid'); process.exit(1); } if (old && v.versionCode < old.versionCode) { console.error('The version number went down'); process.exit(1); }
const url = `${U.FILES}qn-v${v.versionName}/BleuPanda-Qn-${v.versionName}.apk`;
if (process.argv[2] === 'write') { const x = U.read({ ...v, url }); if (!x) throw new Error('not valid'); fs.writeFileSync(file, JSON.stringify(x, null, 2) + '\n'); } else console.log(`release=${!old || v.versionCode > old.versionCode}\nname=${v.versionName}\ncode=${v.versionCode}\nurl=${url}`);
