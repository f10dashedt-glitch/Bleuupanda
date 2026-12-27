/* Checks the study reminders without a phone: the plan, the texts, the links and the calls to Android, with a pretend plugin.
   node app/verify-reminders.js */
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), w = {}, bad = []; let n = 0;
const ok = (c, m) => { n += 1; if (!c) bad.push(m); }, run = (f) => new Function('window', fs.readFileSync(path.join(root, f), 'utf8'))(w);
['lessons/registry.js', 'app/catalog.js', 'app/insight.js'].forEach(run);
const M = require('./reminders.js'), REG = w.BLEU_LESSONS, CAT = w.BP_CATALOG, DAY = 864e5, LANGS = ['fr', 'en', 'ar', 'ary'];
const insight = (data) => Object.assign(w.BP_INSIGHT({ read: (id) => data[id] || null }, REG, CAT), { REG, CAT });
const NOW = new Date(2026, 11, 28, 9, 0).getTime(), key = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; }, ON = { on: true };
const done = { stages: { mastery: { passed: true } } }, seen = { viewed: { sci: true } };

/* Texts: the same keys in the three languages, three wordings, short enough for a notification */
const keys = Object.keys(M.TX.fr);
['en', 'ar'].forEach((l) => { ok(Object.keys(M.TX[l]).sort().join() === keys.slice().sort().join(), `${l}: same texts`); });
['fr', 'en', 'ar'].forEach((l) => keys.forEach((k) => {
  const v = M.TX[l][k], list = [].concat(v); list.forEach((s, i) => { ok(typeof s === 'string' && s.trim(), `${l}.${k}.${i} empty`); ok(!/[\u{1F000}-\u{1FFFF}\u2600-\u27BF!]/u.test(s), `${l}.${k}.${i}: no emoji, no exclamation`); const holes = (x) => (x.match(/\{\w\}/g) || []).sort().join(); if (!Array.isArray(v)) ok(holes(s) === holes([].concat(M.TX.fr[k])[i]), `${l}.${k}: same blanks`); });
  if (Array.isArray(v)) { ok(v.length === 3 && new Set(v).size === 3, `${l}.${k}: three different wordings`); if (!k.endsWith('_b')) v.forEach((s) => ok(s.length <= 45, `${l}.${k}: title too long`)); }
}));

/* Titles of the concepts: never a piece of LaTeX in a notification */
let cut = 0, none = 0, all = 0;
Object.keys(CAT).forEach((id) => CAT[id].c.forEach((c) => ['fr', 'en', 'ar'].forEach((l) => { all += 1; const p = M.plain(c.t[l]); if (p === null) none += 1; else { ok(p.length > 1 && !/[$\\{}^_\u0001\u0002]/.test(p), `${id}/${c.id} ${l}: "${p}"`); if (p !== c.t[l]) cut += 1; } })));
ok(M.plain('La période propre $T_0$') === 'La période propre T₀', 'T₀'); ok(M.plain('Limites usuelles de $\\ln$') === 'Limites usuelles de ln', 'ln: ' + M.plain('Limites usuelles de $\\ln$')); ok(M.plain('Relation $i=C\\,\\frac{du}{dt}$') === null, 'a fraction is refused'); ok(M.plain('La capacité : $q=C\\,u$') === 'La capacité', 'cut before the formula'); ok(none < all / 6, 'most titles can be written');

/* Rhythm */
const open = { 'circuit-rlc': { concepts: { o1: done, o2: seen }, session: { open: { o2: { i: 3, at: 5, q: [1, 2, 3, 4, 5, 6, 7, 8] } } }, cards: { 'o1-f1': { due: NOW - DAY }, 'o1-f2': { due: NOW + 3 * DAY } }, questions: { 'o1-u1': { attempts: 4, firstCorrect: 1 } }, days: [] } };
const P = (data, set, now, l) => M.plan(insight(data), Object.assign({}, ON, set), now || NOW, l || 'fr');
{ const p = P(open); ok(p.length === 5, 'five reminders at most'); ok(new Set(p.map((x) => key(x.at))).size === 5, 'one a day at most'); p.forEach((x, i) => { const d = new Date(x.at); ok(d.getHours() === 18 && d.getMinutes() === 30, 'at the chosen time'); if (i) { const g = Math.round((x.at - p[i - 1].at) / DAY); ok(g >= [0, 1, 2, 3, 5][i], 'further and further apart'); ok(x.kind !== p[i - 1].kind, 'two different subjects in a row'); ok(x.title !== p[i - 1].title, 'two different titles in a row'); } }); ok(p[4].at - NOW < 20 * DAY, 'then silence');
  ok(new Set(p.map((x) => x.kind)).size === 3, 'lesson, review and weak point'); ok(JSON.stringify(p) === JSON.stringify(P(open)), 'the same day gives the same plan'); }
ok(P(open, { on: false }).length === 0 && P(open, { days: [] }).length === 0 && P(open, { kinds: [] }).length === 0, 'nothing when it is off');
ok(key(P(open)[0].at) === key(NOW), 'today is possible'); ok(key(P(open, { last: key(NOW) })[0].at) === key(NOW + DAY), 'nothing on a day when a lesson was opened'); ok(key(P(Object.assign({}, open, { suites: { days: [key(NOW)] } }))[0].at) === key(NOW + DAY), 'nothing on a day already worked');
ok(key(P(open, {}, new Date(2026, 11, 28, 19, 0).getTime())[0].at) === key(NOW + DAY), 'the time has passed: tomorrow'); P(open, { days: [6] }).forEach((x) => ok(new Date(x.at).getDay() === 6, 'only the chosen days'));
['unfinished', 'review', 'weak'].forEach((k) => P(open, { kinds: [k] }).forEach((x) => ok(x.kind === k, 'only the chosen subjects')));

/* What is proposed, and where it leads */
const one = (data, k, at, l) => M.proposals(insight(data), at || NOW, l || 'fr').find((x) => x.k === k);
{ const o = one(open, 'unfinished'); ok(o.to === 'circuit-rlc/index.html#/session/o2' && o.v.i === 4 && o.v.n === 5, 'the session left open'); ok(one(open, 'review').v.n === 1 && one(open, 'review', NOW + 4 * DAY).v.n === 2, 'cards counted on the day of the reminder'); ok(one(open, 'review').to === 'circuit-rlc/index.html#/flashcards', 'opens the cards'); ok(one(open, 'weak').to === 'circuit-rlc/index.html#/session/o1', 'opens the difficult concept');
  const later = one({ logarithme: { concepts: { n1: done } } }, 'unfinished'); ok(later.s === 'next' && later.to === 'logarithme/index.html#/session/n2', 'the next concept of a started lesson');
  const full = {}; CAT.logarithme.c.forEach((c) => { full[c.id] = done; }); ok(!one({ logarithme: { concepts: full } }, 'unfinished'), 'a finished lesson is not unfinished'); ok(one({ logarithme: { concepts: full } }, 'practice').s === 'try', 'a finished lesson leads to the challenge');
  ok(one({ grand: { open: { set: [] }, log: [] } }, 'practice').to === 'app/index.html#/challenge', 'the open challenge'); ok(one({ 'circuit-rlc': { book: { 'ex1-courbe': { s: 1, at: 1 } } } }, 'practice').to === 'circuit-rlc/index.html#/cahier/ex1-courbe', 'the exercise left open'); ok(!one({ 'circuit-rlc': { book: { 'ex1-courbe': { s: 5, at: 1 } } } }, 'practice'), 'a finished exercise is not proposed');
  ok(one({ english: { mistakes: { a: { due: NOW - 1 }, b: { due: NOW - 1, done: true } } } }, 'review').to === 'english/index.html#/mistakes', 'English mistakes'); ok(one({ suites: { recall: { a: { due: NOW - 1 } } } }, 'review').to === 'suites/index.html#/recall', 'active recall'); }
{ const p = P({}); ok(p.length === 2 && p.every((x) => x.kind === 'start' && x.to === 'app/index.html#/subjects'), 'a new student gets two invitations, not more'); }
LANGS.forEach((l) => [open, {}, { logarithme: { concepts: { n1: done, n2: done, n3: done } } }].forEach((d) => { for (let i = 0; i < 21; i++) P(d, {}, NOW + i * DAY, l).forEach((x) => { ok(M.safe(x.to, REG), 'safe link ' + x.to); ok(x.title && x.body && x.tag && !/[{}$\\]|undefined|null/.test(x.title + x.body), `${l}: "${x.body}"`); ok(x.body.length <= 150, `${l}: long body "${x.body}"`); }); }));
['https://example.com', '../x', 'javascript:alert(1)', 'nothing/index.html#/a', 'app/index.html', 'suites/index.html#/a?b=//c', null].forEach((x) => ok(!M.safe(x, REG), `refused: ${x}`));
{ const c = M.clean({ on: 'yes', h: 3, m: 99, days: [1, 1, 9, 'x'], kinds: ['weak', 'z'] }); ok(c.on === false && c.h === 7 && c.m === 0 && c.days.join() === '1' && c.kinds.join() === 'weak', 'damaged choices are repaired'); ok(M.clean({ h: 23 }).h === 22, 'never at night'); ok(M.clean(null).on === false, 'off at first'); }

/* The calls to Android, with a pretend plugin */
(async () => {
  const store = {}, calls = [], pend = new Map(); let grant = 'prompt', tap = null;
  global.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; } }; global.location = { href: '' }; global.document = { documentElement: { dataset: {} }, addEventListener() {}, hidden: false };
  Object.assign(global, { addEventListener() {}, BLEU_LESSONS: REG, BP_CATALOG: CAT, BP_INSIGHT: w.BP_INSIGHT, BP_PROGRESS: { read: (id) => open[id] || null }, BP_SHELL: { lang: () => 'fr' } });
  const LN = { addListener: (e, f) => { tap = f; }, checkPermissions: async () => ({ display: grant }), areEnabled: async () => ({ value: grant === 'granted' }), requestPermissions: async () => { calls.push('ask'); grant = LN.answer; return { display: grant }; }, createChannel: async (c) => { calls.push('channel ' + c.id); }, getPending: async () => ({ notifications: [...pend.values()] }), cancel: async (o) => o.notifications.forEach((x) => pend.delete(x.id)), schedule: async (o) => { calls.push('schedule'); o.notifications.forEach((x) => pend.set(x.id, x)); }, removeDeliveredNotificationsById: async () => {} };
  await M.start(LN); ok(!calls.includes('ask') && !pend.size, 'opening the application asks nothing and plans nothing'); ok(M.get().last === key(Date.now()), 'a lesson opened today is remembered');
  ok(!calls.length, 'while the reminders are off, Android is not called at all');
  LN.answer = 'denied'; ok(await M.enable() === false && M.get().on === false && !pend.size, 'refused: it stays off');
  LN.answer = 'granted'; ok(await M.enable() === true && M.get().on && pend.size === 5, 'accepted: planned');
  [...pend.values()].forEach((x) => ok(x.isExactNotification === false && x.channelId === 'reminders' && x.smallIcon === 'ic_stat_bleupanda' && x.schedule.at > new Date() && M.safe(x.extra.to, REG), 'a complete notification'));
  const c = calls.length; await Promise.all([M.refresh(), M.refresh()]); ok(calls.length === c && pend.size === 5, 'an unchanged plan is not sent again'); M.put({ kinds: ['weak'] }); await M.refresh(); ok([...pend.values()].every((x) => x.extra.to.endsWith('/session/o1')), 'a new choice changes the plan');
  tap({ notification: { extra: { to: 'circuit-rlc/index.html#/session/o2' } } }); ok(global.location.href === '../circuit-rlc/index.html#/session/o2', 'touching it opens the lesson'); tap({ notification: { extra: { to: 'https://example.com' } } }); ok(global.location.href.startsWith('../circuit'), 'a strange link is ignored');
  await M.sample(); ok(pend.has(7100), 'the example'); await M.disable(); ok([...pend.keys()].every((k) => k === 7100) && !M.get().on, 'turned off: nothing stays planned');
  const PR = fs.readFileSync(path.join(root, 'app/progress.js'), 'utf8'); ok(!PR.includes('bleuupanda.reminders') && !/^bleuupanda\.([a-z0-9-]+)\.v1$/.test('bleuupanda.reminders'), 'the choices are not synchronized');
  const man = fs.readFileSync(path.join(root, 'android/app/src/main/AndroidManifest.xml'), 'utf8'); ok(/POST_NOTIFICATIONS/.test(man) && /SCHEDULE_EXACT_ALARM" tools:node="remove"/.test(man), 'the right permissions'); ['drawable/ic_stat_bleupanda.xml', 'drawable-nodpi/notif_large.png'].forEach((f) => ok(fs.existsSync(path.join(root, 'android/app/src/main/res', f)), f));
  if (bad.length) { console.error([...new Set(bad)].slice(0, 30).join('\n')); process.exit(1); }
  console.log(`Reminders OK (${n} checks, pretend Android). Titles: ${all}, simplified ${cut}, replaced by the lesson ${none}`);
})().catch((e) => { console.error(e); process.exit(1); });
