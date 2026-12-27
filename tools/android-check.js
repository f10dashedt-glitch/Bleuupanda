/* Uses the real application on an emulator or a tablet connected by USB: node tools/android-check.js BleuPanda-debug.apk [BleuPanda.apk]
   Installs the APK, cuts the internet, opens every lesson, works, turns the tablet, closes the application, and checks that nothing is lost.
   Then it announces pretend new versions to the real application, and installs the public APK over the test one, as an update does.
   Only a debug APK allows this (it talks to the WebView through its debugging port). */
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), APK = process.argv[2], PUBLIC = process.argv[3], VERSION = require('../app/version.json'), U = require('../app/update.js'), ID = 'com.bleuupanda.app';
const adb = (...a) => execFileSync('adb', a, { encoding: 'utf8', maxBuffer: 5e7, timeout: 60000 }), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bad = [], trouble = []; let answer = null, n = 0, ws, num = 0, wait = new Map(), lost = true;
const ok = (c, m) => { n += 1; if (!c) bad.push(m); console.log(`${Math.round((Date.now() - T0) / 1000)} s ${c ? 'ok    ' : 'FAILED'} ${m}`); step = m; };
const shot = (name) => fs.writeFileSync(`shots/${name}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 5e7, timeout: 30000 }));
const until = async (f, what, s = 45) => { const end = Date.now() + s * 1000; let last = ''; while (Date.now() < end) { try { const x = await f(); if (x) return x; last = 'answer ' + x; } catch (e) { last = e.message; } await sleep(500); } throw new Error(`Too long: ${what} (${last}; connection ${ws ? ws.readyState : 'none'})`); };
const send = (method, params) => new Promise((yes, no) => { const id = ++num; wait.set(id, yes); ws.send(JSON.stringify({ id, method, params })); setTimeout(() => { if (wait.delete(id)) no(new Error(method + ' without answer')); }, 8000); });
const ev = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails.exception || r.exceptionDetails).slice(0, 300)); return r.result.value; };
async function connect() {
  const socket = await until(() => { const pid = adb('shell', 'pidof ' + ID).trim(), name = 'webview_devtools_remote_' + pid; return pid && adb('shell', 'cat', '/proc/net/unix').includes('@' + name) && name; }, 'the application starts', 60);   // other applications also have such a socket
  adb('forward', 'tcp:9333', 'localabstract:' + socket);
  const page = await until(async () => (await (await fetch('http://127.0.0.1:9333/json', { signal: AbortSignal.timeout(5000) })).json()).find((x) => x.type === 'page'), 'the page');
  ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((yes, no) => { ws.onopen = yes; ws.onerror = no; setTimeout(() => no(new Error('the debugging connection does not open')), 10000); });
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { const f = wait.get(m.id); wait.delete(m.id); f(m.result || {}); return; }
    if (m.method === 'Runtime.exceptionThrown') trouble.push('error: ' + JSON.stringify(m.params.exceptionDetails).slice(0, 300));
    if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) trouble.push(m.params.response.status + ' ' + m.params.response.url);
    if (m.method === 'Fetch.requestPaused') { const id = m.params.requestId; send(answer === null ? 'Fetch.failRequest' : 'Fetch.fulfillRequest', answer === null ? { requestId: id, errorReason: 'InternetDisconnected' } : { requestId: id, responseCode: 200, responseHeaders: [{ name: 'Access-Control-Allow-Origin', value: '*' }], body: Buffer.from(answer).toString('base64') }).catch(() => {}); return; }
    if (m.method === 'Network.requestWillBeSent' && lost && !m.params.request.url.startsWith(U.SOURCE) && /^https?:/.test(m.params.request.url) && !/^https:\/\/localhost\//.test(m.params.request.url)) trouble.push('outside: ' + m.params.request.url);
  };
  await send('Runtime.enable', {}); await send('Network.enable', {});
}
const go = async (p, test) => { await ev(`location.href='https://localhost/${p}'`).catch(() => {}); await until(() => ev(`document.readyState==='complete' && location.href.includes(${JSON.stringify(p.split('#')[0])}) && !!(${test})`), p); await sleep(400); };
const start = () => adb('shell', 'am', 'start', '-W', '-n', `${ID}/.MainActivity`);
const turn = (r) => { try { adb('shell', 'wm', 'user-rotation', 'lock', String(r)); } catch (e) { /* older Android */ } adb('shell', 'settings', 'put', 'system', 'user_rotation', String(r)); };

let step = 'start'; const T0 = Date.now(), watch = new Promise((_, no) => setTimeout(() => no(new Error('More than 12 minutes')), 720000));
Promise.race([watch, (async () => {
  fs.mkdirSync('shots', { recursive: true }); adb('install', '-r', APK);
  adb('shell', 'svc', 'power', 'stayon', 'true'); adb('shell', 'settings', 'put', 'system', 'screen_off_timeout', '1800000'); adb('shell', 'input', 'keyevent', 'KEYCODE_WAKEUP'); adb('shell', 'wm', 'dismiss-keyguard');   // a sleeping screen freezes the application
  // A new emulator is very busy for a minute or two, and its own home screen can stop answering and cover the application.
  adb('shell', 'settings', 'put', 'global', 'hide_error_dialogs', '1'); const load = () => Number(adb('shell', 'cat', '/proc/loadavg').split(' ')[0]);
  for (let i = 0; i < 30 && load() > 3; i += 1) await sleep(5000); console.log('load', load());
  adb('shell', 'wm', 'density', '213');                 // 800 x 1280 at 213 dpi: 601 x 962 CSS pixels, as on a small tablet
  adb('shell', 'settings', 'put', 'system', 'accelerometer_rotation', '0'); turn(0);
  adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'enable'); await sleep(8000);
  start(); await connect(); await until(() => ev("!!document.querySelector('.ap-hero')"), 'home');
  lost = false; ok(!(await ev("fetch('https://example.com',{mode:'no-cors'}).then(()=>true,()=>false)")), 'the tablet has no internet'); await sleep(300); lost = true;
  ok(await ev('window.BP_SHELL.native'), 'runs as an Android application'); ok(await ev("document.querySelector('.ap-hero img').naturalWidth>0"), 'the logo is shown');
  console.log('screen', await ev("innerWidth+' x '+innerHeight+', safe area top '+getComputedStyle(document.querySelector('.ap')).paddingTop+', '+navigator.userAgent.match(/Chrome.\\d+/)")); shot('01-home');
  const cat = JSON.parse(await ev('JSON.stringify(Object.fromEntries(Object.entries(BP_CATALOG).map(([k,v])=>[k,v.c.map(c=>c.id)])))'));
  for (const id of Object.keys(cat).filter((x) => x !== 'english')) {
    await go(`${id}/index.html#/session/${cat[id][0]}`, "document.querySelector('.ps')");
    ok(await ev("document.querySelectorAll('.katex-error').length===0 && document.documentElement.scrollWidth<=innerWidth+1"), `${id}: the session opens, formulas are right, nothing is cut`);
  }
  await go(`english/index.html#/c/${cat.english[0]}`, "document.querySelector('main h1, main h2')"); ok(true, 'english: the lesson opens');
  await go('english/index.html#/exam/paper', "document.querySelector('main h1, main h2')"); ok(true, 'english: the exam on paper opens');
  for (const id of ['limites-pdf', 'etude-pdf', 'recall-pdf', 'suites-cours']) { await go(`app/index.html#/doc/${id}`, "document.querySelector('#app h1')"); const b = await ev("(document.querySelector('[data-a=\"d-tab:read\"]')||{click(){}}).click(), new Promise(r=>setTimeout(()=>r([...document.querySelectorAll('.ap-pages img')][0].naturalWidth),900))"); ok(b > 0, `${id}: the pages are shown`); }
  for (const b of ['dipole-rc', 'dipole-rl']) { await go(`need_image/${b}.html`, "document.querySelector('canvas')"); ok(true, `3D book ${b} opens`); }

  const s = `dipole-rc/index.html#/session/${cat['dipole-rc'][9]}`, step = `JSON.parse(localStorage.getItem('bleuupanda.dipole-rc.v1')).session.open['${cat['dipole-rc'][9]}'].i`, tap = (a) => `document.querySelector('[data-p="${a}"]').click()`;
  await go('app/index.html#/', "document.querySelector('.ap-hero')"); await go(s, "document.querySelector('.ps')"); await ev([tap('open'), tap('grade:good'), tap('gate'), tap('sel:1'), tap('keep')].join(';')); await sleep(600); shot('02-session-portrait');
  const at = await ev(step); ok(at >= 2, 'work is saved during the session'); turn(1); await until(async () => { for (let i = 0; i < 12; i += 1) { if (await ev('innerWidth>innerHeight')) return true; await sleep(500); } turn(0); await sleep(1000); turn(1); return false; }, 'landscape', 60);   // an emulator sometimes ignores the first order
  ok(await ev(`${step}===${at} && !!document.querySelector('.ps.at-sim')`), 'turning the tablet keeps the session'); await sleep(600); shot('03-session-landscape'); ok(await ev('document.documentElement.scrollWidth<=innerWidth+1'), 'nothing is cut in landscape');
  await sleep(1500); adb('shell', 'am', 'force-stop', ID); await sleep(1000); start(); await connect(); await until(() => ev("!!document.querySelector('.ap-hero')"), 'home again');
  ok(await ev(step) === at, 'closing the application keeps the work'); ok(await ev(`document.querySelector('.ap-go').getAttribute('href').includes('${s}')`), 'the home screen offers to continue'); shot('04-home-landscape');
  await ev("document.querySelector('.ap-go').click()"); await until(() => ev("!!document.querySelector('.ps.at-sim')"), 'the session again');
  for (let i = 0; i < 3 && !(await ev("!!document.querySelector('.ap-hero')").catch(() => false)); i += 1) { adb('shell', 'input', 'keyevent', '4'); await sleep(1500); }
  ok(await ev("!!document.querySelector('.ap-hero')"), 'the back button returns to the home screen');
  await go('app/index.html#/settings', "document.querySelector('.ap-set')"); shot('05-settings');

  // Sticky Notes: a real finger writes, the page does not move, the application is closed, the note is still there and still editable.
  const c4 = cat['dipole-rc'][3], page = `dipole-rc/index.html#/note/concept/${c4}`, notes = () => ev('BP_NOTES_STORE.all().then(l=>JSON.stringify(l))');
  await go(page, "document.querySelector('.bn-add')"); await ev("document.querySelector('.bn-add').click()"); await until(() => ev("!!document.querySelector('.bn canvas')"), 'the note'); let still = -1; await until(async () => { const y = await ev('scrollY+document.querySelector(".bn").getBoundingClientRect().top'); const same = y === still; still = y; await sleep(700); return same; }, 'the page stops moving');
  const cv = JSON.parse(await ev("(()=>{const r=document.querySelector('.bn canvas').getBoundingClientRect(),d=devicePixelRatio;return JSON.stringify([r.left*d,r.top*d,r.width*d,r.height*d,scrollY])})()")).map(Math.round), pt = (x, y) => [String(Math.round(cv[0] + cv[2] * x)), String(Math.round(cv[1] + cv[3] * y))];
  adb('shell', 'input', 'swipe', ...pt(0.2, 0.3), ...pt(0.8, 0.7), '600'); await sleep(400); adb('shell', 'input', 'stylus', 'swipe', ...pt(0.8, 0.3), ...pt(0.2, 0.7), '600'); await sleep(1200); shot('10-note');
  ok(await ev("(()=>{const p=document.querySelector('[data-note]').getBoundingClientRect(),b=document.querySelector('.bn-bar').getBoundingClientRect();return p.right-b.right<30})()"), 'note: the button is at the end of the line, on old web engines too'); let kept0 = JSON.parse(await notes()); ok(kept0.length === 1 && kept0[0].strokes.length === 2 && kept0[0].strokes.every((x) => x.p.length > 15), `note: handwriting is recorded (${kept0.map((x) => x.strokes.map((y) => y.p.length / 3))} points)`); const now = await ev('scrollY'); ok(Math.abs(now - cv[4]) < 1, `note: writing does not move the page (${cv[4]}, then ${now})`);
  await sleep(1000); adb('shell', 'am', 'force-stop', ID); await sleep(1000); start(); await connect(); await until(() => ev("!!document.querySelector('.ap-hero')"), 'home after the note');
  await go(page, "document.querySelector('.bn')"); ok(await notes() === JSON.stringify(kept0), 'note: it is back in its place after closing the application'); await ev("document.querySelector('.bn').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))"); await sleep(300); await ev("[...document.querySelectorAll('.bn-tools button')].pop().click()"); await sleep(500); ok(JSON.parse(await notes()).length === 0, 'note: it can be deleted'); await ev("document.querySelector('.bn-toast button').click()"); await sleep(600); ok(JSON.parse(await notes()).length === 1, 'note: and brought back');
  await go('app/index.html#/notes', "document.querySelector('.np-card')"); shot('11-notes'); await ev("document.querySelector('.np-backup .button-primary').click()"); await until(() => /ChooserActivity|ResolverActivity/.test(adb('shell', 'dumpsys', 'activity', 'activities').split('\n').filter((l) => /ResumedActivity/.test(l)).join()), 'the share window of Android', 25); ok(true, 'note: the export opens the share window of Android'); adb('shell', 'input', 'keyevent', '4'); await sleep(2000);
  kept0 = await notes(); const file = await ev(`BP_NOTES_STORE.all().then(l=>{const t=BP_NOTES_STORE.pack(l,{},Date.now()),b=BP_NOTES_STORE.unpack(t);return BP_NOTES_STORE.replaceAll([]).then(()=>BP_NOTES_STORE.addAll(BP_NOTES_STORE.merge([],b.notes).add)).then(()=>JSON.stringify(b.notes.length))})`); ok(file === '1' && await notes() === kept0, 'note: the backup file gives back the same handwriting');

  // The same on a telephone: 360 CSS pixels wide, a finger or a basic pen (Android sees both as a finger).
  const adbOk = (...x) => { try { adb(...x); } catch (e) { console.log(e.message.slice(0, 200)); } }, rect = async (q) => JSON.parse(await ev(`(()=>{const r=document.querySelector('${q}').getBoundingClientRect();return JSON.stringify([r.left,r.top,r.width,r.height])})()`)), px = async () => ev('devicePixelRatio');
  adbOk('shell', 'input', 'keyevent', '4'); turn(0); adb('shell', 'wm', 'size', '720x1600'); adb('shell', 'wm', 'density', '320'); await until(() => ev('innerWidth>340 && innerWidth<380 && innerHeight>600'), 'the size of a telephone', 40); await ev("BP_NOTES_STORE.set('pen',{})");
  await go(`dipole-rc/index.html#/note/concept/${cat['dipole-rc'][4]}`, "document.querySelector('.bn-add')"); await ev("document.querySelector('.bn-add').click()"); await until(() => ev("!!document.querySelector('.bn canvas')"), 'the note on a telephone', 15); const nb = await rect('.bn'); ok(nb[0] >= 0 && nb[0] + nb[2] <= await ev('innerWidth'), 'telephone: a note opens and fits on the screen');
  await ev("document.querySelector('.bn-mg').click()"); await sleep(1500); const mr = await rect('.bn-magpaper canvas'), fr = await rect('.bn-frame'), k = await px();      // 24: the status bar of Android
  ok(fr[1] >= 0 && fr[1] + fr[3] < mr[1], 'telephone: the magnified window does not cover the place where the student writes');
  const own = async () => JSON.parse(await notes()).find((x) => x.ctx.item === cat['dipole-rc'][4]), spotAt = (x, y) => [String(Math.round((mr[0] + mr[2] * x) * k)), String(Math.round((mr[1] + mr[3] * y + 24) * k))], y0 = await ev('scrollY');
  adb('shell', 'input', 'swipe', ...spotAt(0.15, 0.4), ...spotAt(0.4, 0.7), '500'); await sleep(900); let o = await own(); ok(o && o.strokes.length === 1 && Math.max(...o.strokes[0].p.filter((v, i) => i % 3 === 0)) - Math.min(...o.strokes[0].p.filter((v, i) => i % 3 === 0)) < 450, 'telephone: large writing below becomes small writing in the note'); ok(Math.abs(await ev('scrollY') - y0) < 1, 'telephone: writing does not move the page');
  const f0 = await ev("document.querySelector('.bn-frame').style.transform"); adb('shell', 'input', 'swipe', ...spotAt(0.8, 0.4), ...spotAt(0.9, 0.7), '400'); await sleep(2200); ok(await ev("document.querySelector('.bn-frame').style.transform") !== f0, 'telephone: the magnified area moves on by itself'); shot('12-phone-magnified');
  adb('shell', 'input', 'keyevent', '4'); await sleep(1200); ok(await ev("document.querySelector('.bn-mag').hidden && !!document.querySelector('.bn')"), 'telephone: the back button closes the magnified window, the note stays open');
  const cr = await rect('.bn canvas'), two = (type, d) => send('Input.dispatchTouchEvent', { type, touchPoints: d ? [-d, d].map((v, id) => ({ id, x: cr[0] + cr[2] / 2 + v, y: cr[1] + cr[3] / 2 })) : [] }); const ink0 = (await own()).strokes.length; await two('touchStart', 30); for (let d = 35; d <= 75; d += 8) await two('touchMove', d); await two('touchEnd'); await sleep(1200);
  o = await own(); const see = JSON.parse(await ev("BP_NOTES_STORE.get('views').then(v=>JSON.stringify(v))"))[o.id]; ok(see && see.z > 1.5, `telephone: two fingers zoom inside the note (${see && see.z})`); ok(o.strokes.length === ink0, 'telephone: zooming draws nothing'); shot('13-phone-zoom');
  adb('shell', 'am', 'force-stop', ID); await sleep(1000); start(); await connect(); await until(() => ev("!!document.querySelector('.ap-hero')"), 'home on a telephone'); await go(`dipole-rc/index.html#/note/concept/${cat['dipole-rc'][4]}`, "document.querySelector('.bn-mark')"); await ev("document.querySelector('.bn-mark').click()"); await sleep(900); ok(await ev("parseInt(document.querySelector('.bn-pct').textContent)") === Math.round(see.z * 100) && JSON.stringify(await own().then((x) => x.strokes)) === JSON.stringify(o.strokes), 'telephone: the zoom and the writing come back after closing the application');
  await ev(`BP_NOTES_STORE.remove('${o.id}').then(()=>BP_NOTES.reload())`); adb('shell', 'wm', 'size', 'reset'); adb('shell', 'wm', 'density', '213'); await sleep(3000); turn(1); await until(() => ev('innerWidth>innerHeight'), 'the tablet again', 40);

  // Updates. The application really asks for latest-version.json; the answer is replaced here, because the tablet has no internet.
  const home = async (clean) => { await go('app/index.html#/settings', "document.querySelector('.ap-set')"); await go('app/index.html#/', "document.querySelector('.ap-hero')"); if (clean) { await sleep(1200); await forget(); } await ev('location.reload()'); await sleep(1500); await until(() => ev("document.readyState==='complete' && !!document.querySelector('.ap-hero') && !!(window.BP_UPDATE && BP_UPDATE.installed())"), 'home with updates'); await sleep(1200); };
  const forget = () => ev("localStorage.removeItem('bleuupanda.update'); sessionStorage.removeItem('bleuupanda.update')"), box = () => ev("(()=>{const d=document.querySelector('dialog.bp-up[open]');return d?(d.dataset.locked?'mandatory':'optional'):''})()"), press = (c) => ev(`document.querySelector('.bp-up-${c}').click()`);
  const news = (o) => JSON.stringify({ ...VERSION, versionName: '9.0.0', versionCode: VERSION.versionCode + 10, downloadUrl: U.SITE + 'x.apk', ...o });
  const data = () => ev("JSON.stringify(Object.keys(localStorage).filter(k=>k!=='bleuupanda.update').sort().map(k=>[k,localStorage.getItem(k)]))");
  ok(await ev(`BP_UPDATE.installed().code===${VERSION.versionCode} && BP_UPDATE.installed().version==='${VERSION.versionName}'`), 'Android gives the version of app/version.json');
  await send('Fetch.enable', { patterns: [{ urlPattern: U.SOURCE + '*' }] }); const before = await data();
  await home(true); ok(await box() === '', 'update: without internet nothing is shown and the application works');
  for (const [name, s] of [['damaged JSON', '{"versionCode": 9'], ['another address', news({ downloadUrl: 'https://example.com/a.apk' })], ['the installed version', news({ versionCode: VERSION.versionCode, minimumVersionCode: 1 })]]) { answer = s; await home(true); ok(await box() === '', `update: nothing is shown for ${name}`); }
  answer = news({}); await home(true); ok(await box() === 'optional', 'update: an optional version is announced'); shot('06-update-optional');
  await press('later'); ok(await box() === '', 'update: "Later" closes the window'); await home(); ok(await box() === '', 'update: it is not announced again at once');
  answer = news({ minimumVersionCode: VERSION.versionCode + 10 }); await home(true); ok(await box() === 'mandatory', 'update: a mandatory version is announced'); turn(0); await sleep(3000); shot('07-update-mandatory');
  adb('shell', 'input', 'keyevent', '4'); await sleep(2000); start(); await sleep(2500); ok(await box() === 'mandatory', 'update: the back button does not remove a mandatory update');
  ok(await data() === before, 'update: the announcements change nothing in the progress');
  await go(s, "document.querySelector('.ps')"); await until(async () => await box() === 'mandatory', 'the mandatory update in a lesson', 20); ok(true, 'update: a mandatory version is announced in a lesson too');
  answer = null; await press('go'); await until(() => ev("document.querySelectorAll('.bp-up footer button').length===2"), 'the way out without connection', 20); await press('later'); ok(await box() === '', 'update: without connection the student can continue');
  answer = news({}); await home(true); adb('logcat', '-c'); await press('go'); await until(() => adb('logcat', '-d').split('\n').some((l) => /act=android\.intent\.action\.VIEW/.test(l) && l.includes('f10dashedt-glitch.github.io')), 'the official page opens in the browser', 20); ok(true, 'update: the button gives the official page to the browser');
  await sleep(1500); start(); await sleep(2500); ok(await ev("document.querySelectorAll('.bp-up ol li').length===4"), 'update: the installation is explained'); shot('08-update-steps');
  if (PUBLIC) {
    const kept = await data(), keptNotes = await notes();
    adb('shell', 'am', 'force-stop', ID); adb('install', '-r', PUBLIC); const pack = adb('shell', 'dumpsys', 'package', ID);
    ok(pack.includes(`versionName=${VERSION.versionName}`) && !/flags=\[[^\]]*DEBUGGABLE/.test(pack), 'the public APK installs over the test APK, without uninstalling');
    start(); await sleep(12000); ok(adb('shell', 'dumpsys', 'activity', 'activities').split('\n').some((l) => /ResumedActivity/.test(l) && l.includes(ID)), 'the public APK opens and stays open'); shot('09-public-apk');
    const seen = await until(() => { adb('shell', 'uiautomator', 'dump', '/sdcard/u.xml'); const x = adb('shell', 'cat', '/sdcard/u.xml'); return /Accueil|Home|الرئيسية/.test(x) && x; }, 'the home screen of the public APK', 60); ok(!!seen, 'the public APK shows its home screen');
    adb('shell', 'am', 'force-stop', ID); adb('install', '-r', APK); start(); await connect(); await until(() => ev("!!document.querySelector('.ap-hero')"), 'home after the installations');
    ok(kept.length > 100 && await data() === kept, 'installing over the old version keeps all the progress, results and settings'); ok(await notes() === keptNotes, 'and the handwritten notes');
  }
  ok(!trouble.length, 'no error, no missing file, no request to the internet' + (trouble.length ? '\n  ' + [...new Set(trouble)].slice(0, 15).join('\n  ') : ''));
})()]).catch((e) => { bad.push(e.message, ...trouble.slice(0, 5)); console.error('FAILED', e.message); const tell = (n, f) => { try { bad.push(n + ': ' + f()); } catch (x) { bad.push(n + ' not available: ' + x.message.slice(0, 120)); } };
  tell('passed', () => `${n} checks in ${Math.round((Date.now() - T0) / 1000)} s, last: ${step}`); tell('screen', () => adb('shell', 'dumpsys', 'power').split('\n').filter((l) => /mWakefulness=/.test(l)).join().trim()); tell('window', () => adb('shell', 'dumpsys', 'window').split('\n').filter((l) => /mCurrentFocus|mFocusedApp/.test(l)).join().trim());
  tell('process', () => adb('shell', 'ps -A -o PID,S,PCPU,RSS,NAME').split('\n').filter((l) => /bleuupanda|webview|system_server/.test(l)).join(' ; ')); tell('memory', () => adb('shell', 'cat', '/proc/meminfo').split('\n').slice(0, 3).join(' '));
  tell('log', () => adb('logcat', '-d', '-t', '6000').split('\n').filter((l) => /FATAL|lowmemory|lmkd|Killing|ANR in|has died|freez|Render|AndroidRuntime|Fatal signal/i.test(l)).slice(-14).map((l) => l.slice(19, 200)).join(' | '));
  tell('rotation', () => adb('shell', 'dumpsys', 'window').split('\n').filter((l) => /mUserRotation|mRotation=|mLastOrientation|mFixedToUser|ignoreOrientation|mCurrentAppOrientation|SupportsAutoRotation/i.test(l)).map((l) => l.trim()).join(' | ').slice(0, 900) + ' accel ' + adb('shell', 'settings', 'get', 'system', 'accelerometer_rotation').trim() + ' user ' + adb('shell', 'settings', 'get', 'system', 'user_rotation').trim());
  tell('main thread', () => { const pid = adb('shell', 'pidof ' + ID).trim(); adb('root'); execFileSync('adb', ['wait-for-device'], { timeout: 20000 }); adb('shell', 'kill -3 ' + pid); execFileSync(process.execPath, ['-e', 'setTimeout(()=>{},4000)']); const x = adb('shell', 'cat $(ls -t /data/anr/* | head -1)'), i = x.indexOf('"main"'); return x.slice(i, i + 2600).split('\n').filter((l) => /state=|^\s+(at|native:|- )/.test(l)).map((l) => l.trim().slice(0, 130)).slice(0, 22).join(' | '); });
  try { shot('error'); } catch (x) { /* nothing more to show */ } })
  .finally(() => { if (process.env.CI) bad.forEach((m) => console.log('::error::' + m.replace(/\n/g, ' | ').slice(0, 3500))); else adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'disable'); console.log(bad.length ? `${bad.length} problems` : `The application works on the tablet (${n} checks)`); process.exit(bad.length ? 1 : 0); });
