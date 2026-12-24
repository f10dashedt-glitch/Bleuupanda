/* Uses the real application on an emulator or a tablet connected by USB: node tools/android-check.js BleuPanda-debug.apk
   Installs the APK, cuts the internet, opens every lesson, works, turns the tablet, closes the application, and checks that nothing is lost.
   Only a debug APK allows this (it talks to the WebView through its debugging port). */
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), APK = process.argv[2], ID = 'com.bleuupanda.app';
const adb = (...a) => execFileSync('adb', a, { encoding: 'utf8', maxBuffer: 5e7, timeout: 60000 }), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bad = [], trouble = []; let n = 0, ws, num = 0, wait = new Map(), lost = true;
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
    if (m.method === 'Network.requestWillBeSent' && lost && /^https?:/.test(m.params.request.url) && !/^https:\/\/localhost\//.test(m.params.request.url)) trouble.push('outside: ' + m.params.request.url);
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
  ok(!trouble.length, 'no error, no missing file, no request to the internet' + (trouble.length ? '\n  ' + [...new Set(trouble)].slice(0, 15).join('\n  ') : ''));
})()]).catch((e) => { bad.push(e.message, ...trouble.slice(0, 5)); console.error('FAILED', e.message); const tell = (n, f) => { try { bad.push(n + ': ' + f()); } catch (x) { bad.push(n + ' not available: ' + x.message.slice(0, 120)); } };
  tell('passed', () => `${n} checks in ${Math.round((Date.now() - T0) / 1000)} s, last: ${step}`); tell('screen', () => adb('shell', 'dumpsys', 'power').split('\n').filter((l) => /mWakefulness=/.test(l)).join().trim()); tell('window', () => adb('shell', 'dumpsys', 'window').split('\n').filter((l) => /mCurrentFocus|mFocusedApp/.test(l)).join().trim());
  tell('process', () => adb('shell', 'ps -A -o PID,S,PCPU,RSS,NAME').split('\n').filter((l) => /bleuupanda|webview|system_server/.test(l)).join(' ; ')); tell('memory', () => adb('shell', 'cat', '/proc/meminfo').split('\n').slice(0, 3).join(' '));
  tell('log', () => adb('logcat', '-d', '-t', '6000').split('\n').filter((l) => /FATAL|lowmemory|lmkd|Killing|ANR in|has died|freez|Render|AndroidRuntime|Fatal signal/i.test(l)).slice(-14).map((l) => l.slice(19, 200)).join(' | '));
  tell('rotation', () => adb('shell', 'dumpsys', 'window').split('\n').filter((l) => /mUserRotation|mRotation=|mLastOrientation|mFixedToUser|ignoreOrientation|mCurrentAppOrientation|SupportsAutoRotation/i.test(l)).map((l) => l.trim()).join(' | ').slice(0, 900) + ' accel ' + adb('shell', 'settings', 'get', 'system', 'accelerometer_rotation').trim() + ' user ' + adb('shell', 'settings', 'get', 'system', 'user_rotation').trim());
  tell('main thread', () => { const pid = adb('shell', 'pidof ' + ID).trim(); adb('root'); execFileSync('adb', ['wait-for-device'], { timeout: 20000 }); adb('shell', 'kill -3 ' + pid); execFileSync(process.execPath, ['-e', 'setTimeout(()=>{},4000)']); const x = adb('shell', 'cat $(ls -t /data/anr/* | head -1)'), i = x.indexOf('"main"'); return x.slice(i, i + 2600).split('\n').filter((l) => /state=|^\s+(at|native:|- )/.test(l)).map((l) => l.trim().slice(0, 130)).slice(0, 22).join(' | '); });
  try { shot('error'); } catch (x) { /* nothing more to show */ } })
  .finally(() => { if (process.env.CI) bad.forEach((m) => console.log('::error::' + m.replace(/\n/g, ' | ').slice(0, 3500))); else adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'disable'); console.log(bad.length ? `${bad.length} problems` : `The application works on the tablet (${n} checks)`); process.exit(bad.length ? 1 : 0); });
