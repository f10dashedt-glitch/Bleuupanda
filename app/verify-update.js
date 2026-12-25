/* node app/verify-update.js · the update rules, the publishing tools and the safety of the key. The window itself is checked in the real APK (tools/android-check.js). */
'use strict';
const fs = require('fs'), path = require('path'), U = require('./update.js'), R = require('../tools/release.js'), L = require('../tools/latest.js'), K = require('../tools/signing-key.js');
let n = 0; const bad = [], ok = (c, m) => { n += 1; if (!c) bad.push(m); }, throws = (f, m) => { let t = false; try { f(); } catch (e) { t = true; } ok(t, m); };
const root = path.join(__dirname, '..'), file = (p) => fs.readFileSync(path.join(root, p), 'utf8');
(async () => {
  const good = { versionName: '1.2.0', versionCode: 12, minimumVersionCode: 5, releaseDate: '2027-01-10', title: 'T', changelog: ['a'], downloadUrl: L.address('1.2.0') }, x = (o) => ({ ...good, ...o }), p = (o) => U.parse(JSON.stringify(x(o)));
  // Comparison
  [[12, 'none'], [13, 'none'], [11, 'optional'], [5, 'optional'], [4, 'mandatory'], [1, 'mandatory'], [NaN, 'none'], [0, 'none']].forEach(([c, r]) => ok(U.decide(c, good) === r, `installed ${c}: ${r}`));
  ok(U.decide(9, x({ versionCode: 10, versionName: '1.10.0' })) === 'optional', '10 is higher than 9 (numbers, not text)'); ok(U.decide(5, null) === 'none', 'no information: nothing is shown');
  // The file
  ok(U.parse(JSON.stringify(good)), 'a good file is accepted');
  ['', '{', 'null', '[]', '"x"', '<!DOCTYPE html><title>404</title>', '{}', 'x'.repeat(30000), undefined].forEach((s) => ok(U.parse(s) === null, `refused: ${String(s).slice(0, 20)}`));
  [{ versionName: '1.2' }, { versionName: '<b>1.2.0</b>' }, { versionCode: '12' }, { versionCode: 0 }, { versionCode: 1.5 }, { versionCode: 3e9 }, { minimumVersionCode: 13 }, { minimumVersionCode: undefined }, { releaseDate: '2027-02-31' }, { releaseDate: 'demain' }, { title: '' }, { changelog: [] }, { changelog: 'a' }, { changelog: [1] }, { downloadUrl: undefined }].forEach((o) => ok(p(o) === null, `refused: ${JSON.stringify(o)}`));
  // Addresses
  ok(U.approved(U.PAGE) && U.approved(L.address('1.1.0')) && U.approved(U.SOURCE), 'the official addresses are approved');
  ['http://github.com/f10dashedt-glitch/Bleuupanda/releases/download/v1/a.apk', 'https://github.com/someone/Bleuupanda/releases/a.apk', 'https://github.com.evil.example/f10dashedt-glitch/Bleuupanda/releases/a.apk', 'https://evil.example/https://github.com/f10dashedt-glitch/Bleuupanda/releases/a.apk', 'https://github.com@evil.example/f10dashedt-glitch/Bleuupanda/releases/a.apk', 'https://u:p@github.com/f10dashedt-glitch/Bleuupanda/releases/a.apk', 'https://github.com:8443/f10dashedt-glitch/Bleuupanda/releases/a.apk', 'https://github.com/f10dashedt-glitch/Bleuupanda/releases/../../../evil/x/releases/a.apk', 'https://github.com/f10dashedt-glitch/Bleuupanda/releases/%2e%2e/%2e%2e/a.apk', 'https://github.com/f10dashedt-glitch/Bleuupanda/releases/..%2f..%2fa.apk', 'javascript:alert(1)', 'intent://x', 'file:///sdcard/a.apk', '', null, 5].forEach((u) => ok(!U.approved(u), `address refused: ${u}`));
  // The same optional version is not shown again at once
  const now = 1e12, H = 3600000; ok(!U.snoozed(null, good, now), 'first time: shown'); ok(U.snoozed({ code: 12, at: now - H }, good, now), 'one hour later: not shown'); ok(!U.snoozed({ code: 12, at: now - 25 * H }, good, now), 'one day later: shown'); ok(!U.snoozed({ code: 11, at: now - H }, good, now), 'a still newer version: shown'); ok(!U.snoozed({ code: 12, at: now + 9 * H }, good, now), 'the clock moved back: shown');
  // Network
  const net = (f) => U.download(f), text = (s, o = true) => async () => ({ ok: o, text: async () => s });
  ok((await net(text(JSON.stringify(good)))).versionCode === 12, 'online: read'); ok(await net(async () => { throw new TypeError('offline'); }) === null, 'offline: nothing'); ok(await net(text('x', false)) === null, '404: nothing'); ok(await net(text('{"a":')) === null, 'damaged JSON: nothing');
  let asked = ''; await net(async (u, o) => { asked = u; ok(o.cache === 'no-store' && o.credentials === 'omit' && o.signal, 'no old copy, no cookie, a time limit'); return { ok: false }; }); ok(asked.startsWith(U.SOURCE), 'one fixed address');
  // Languages
  const tr = x({ translations: { ar: { title: 'ع', changelog: ['ب'] }, en: { title: 5 } } }); ok(U.words(tr, 'ary').title === 'ع' && U.words(tr, 'en').title === 'T' && U.words(tr, 'fr').list[0] === 'a', 'translated news, or the original'); const keys = Object.keys(U.texts('fr')).join(); ['en', 'ar'].forEach((l) => ok(Object.keys(U.texts(l)).join() === keys && U.texts(l).steps.length === 4, `texts ${l}`));
  // Publishing
  const old = JSON.parse(file('app/version.json')); ok(U.problems(old, true).length === 0, `app/version.json: ${U.problems(old, true)}`); ok(file('CHANGELOG.md').includes(`## ${old.versionName} (${old.versionCode})`), 'CHANGELOG.md contains the version'); ok(U.parse(JSON.stringify(L.announce(old))), 'the application accepts what will be announced');
  const v = R.next(good, '1.10.0', 'T', ['b'], false, '2027-02-01'); ok(v.versionCode === 13 && v.minimumVersionCode === 5, 'next version'); ok(R.next(good, '2.0.0', 'T', ['b'], true, '2027-02-01').minimumVersionCode === 13, 'mandatory version'); ['1.2.0', '1.1.9', '0.9.9', '1.3', 'x'].forEach((s) => throws(() => R.next(good, s, 'T', ['b'], false, '2027-02-01'), `release ${s} refused`));
  ok(L.needed(good, null) && L.needed(v, good) && !L.needed(good, good), 'published only when higher'); throws(() => L.needed(good, v), 'going back is refused'); throws(() => L.needed(x({ versionName: '9.0.0' }), good), 'same number, other name: refused'); throws(() => L.needed(x({ versionCode: 20 }), good), 'other number, same name: refused');
  // One source
  ok(!('version' in JSON.parse(file('package.json'))) && !/versionName "|versionCode \d/.test(file('android/app/build.gradle')) && !/VERSION = /.test(file('app/app.js')), 'the version is written in app/version.json only'); const files = file('app/files.js'); ok(files.includes('app/update.js') && files.includes('app/update.css') && files.includes('app/version.json') && !files.includes('latest-version.json'), 'the APK contains the update files, not the announcement');
  // Key
  const s = Buffer.from('not a real key'), pass = 'a long enough password'; ok(K.unlock(K.lock(s, pass), pass).equals(s) && !K.lock(s, pass).includes(s), 'the key is locked and unlocked'); throws(() => K.unlock(K.lock(s, pass), 'another password!!'), 'wrong password'); throws(() => K.lock(s, 'short'), 'short password refused');
  console.log(bad.length ? `${bad.length} of ${n} failed\n- ${bad.join('\n- ')}` : `Updates: ${n} checks passed`); process.exit(bad.length ? 1 : 0);
})();
