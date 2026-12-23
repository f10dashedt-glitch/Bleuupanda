/* node english/tools/verify-grading.js : a right answer is never refused, a wrong one is never accepted,
   and the explanation always talks about the real mistake. Add a line here for every grading bug that is found. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..'), mem = {}, bad = []; let n = 0;
const w = { console, localStorage: { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } } }; w.window = w; vm.createContext(w);
['content/verbs.js', 'content/course.js', 'js/grade.js', 'js/store.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), w, { filename: f }));
const { SUITES: S, EN, EN_GRADE: G, EN_VERBS: V } = w;
const mark = (e, t, k) => { const r = e.t === 'fill' ? EN.judge(e, t, k) : EN.judgeTiles(e, t, k); return r.again ? 'again' : r.ok ? 'ok' : r.mis; };
const is = (id, t, want, k) => { n++; const got = mark(EN.get(id), t, k); if (got !== want) bad.push(`${id} “${t}”${k ? ' (try 2)' : ''}: ${got}, expected ${want}`); };
const all = (id, want, l) => l.forEach((t) => is(id, t, want));

/* 1. The reported cases */
is('ps6', 'Two men have been arrested by the police.', 'ok');
is('ps4', 'the food was eaten by The dog', 'ok');
is('ps7', 'Couscous is being cooked by my brother.', 'again');   // the passive is right, “brother” is not in the sentence
is('ps7', 'Couscous is being cooked by my brother.', 'copy', 1);

/* 2. The passive: full sentence, part of it, capitals, punctuation, spaces, short forms */
all('ps6', 'ok', ['have been arrested', 'Have been arrested', ' have  been   arrested. ', 'HAVE BEEN ARRESTED!', 'two men have been arrested', 'have been arrested by the police', 'Two men have been arrested by the police', '“Two men have been arrested by the police.”', 'two men’ve been arrested by the police', 'have been\u00a0arrested']);
all('ps6', 'passive-agree', ['has been arrested', 'Two men has been arrested by the police.']);
all('ps6', 'passive-tense', ['were arrested', 'are arrested', 'Two men were arrested by the police', 'had been arrested', 'have being arrested', 'are being arrested', 'been arrested']);
all('ps6', 'passive-be', ['have arrested', 'arrested', 'Two men have arrested by the police']);
all('ps6', 'passive-pp', ['have been arrest', 'have been arresting', 'Two men have been arrest by the police']);
is('ps6', 'have been arested', 'again'); is('ps6', 'have been arested', 'spell', 1); is('ps6', 'Two men have been arested by the police', 'again');
is('ps6', 'two men are have been arrested by the police', 'copy'); is('ps6', 'Two women have been arrested by the police', 'again');
all('ps7', 'ok', ['is being cooked', 'Couscous is being cooked by my mother.', 'couscous’s being cooked by my mother', 'Couscous is being cooked']);
all('ps7', 'passive-tense', ['is cooked', 'was cooked', 'has been cooked', 'was being cooked', 'Couscous is cooked by my mother']); all('ps7', 'passive-pp', ['is being cook', 'is being cooking']); all('ps7', 'passive-be', ['is cooking', 'cooked']); is('ps7', 'are being cooked', 'passive-agree');
all('ps8', 'ok', ['Penicillin was discovered by Fleming in 1928.', 'penicillin was discovered in 1928 by fleming', 'In 1928, penicillin was discovered by Fleming.']);
all('ps8', 'again', ['Penicillin was discovered by Fleming', 'Penicillin was discovered in 1928', 'Penicilin was discovered by Fleming in 1928']); is('ps8', 'Penicillin was discovered by Fleming', 'missing', 1);
all('ps8', 'passive-tense', ['Penicillin is discovered by Fleming in 1928', 'Penicillin has been discovered by Fleming in 1928']); is('ps8', 'Penicillin was discover by Fleming in 1928', 'passive-pp'); is('ps8', 'Fleming was discovered by penicillin in 1928', 'passive-swap'); is('ps8', 'Penicillin discovered by Fleming in 1928', 'passive-be');

/* 3. Tiles */
all('ps4', 'passive-swap', ['The dog was eaten by the food', 'the dog was eaten by The food']); is('ps4', 'The food eaten was by the dog', 'order'); is('ps4', 'food was eaten by the dog', 'missing'); is('ps4', 'The food was ate by the dog', 'passive-pp');
is('ps4', 'The dog ate the food', 'again'); is('ps12', 'Mona is bothering Ali', 'again'); is('ps12', 'Mona is being bothered by Ali', 'passive-swap'); is('ps12', 'Ali is been bothered by Mona', 'passive-tense');
all('yt8', 'ok', ['We should allow young people to express themselves', 'We should let young people express themselves']); all('yt8', 'allow-to', ['We should let young people to express themselves', 'We should allow young people expressing themselves']); is('yt8', 'We should allow young people express themselves', 'missing');
is('wm10', 'in many fields Women are present', 'ok'); is('wm7', 'Women were believed to be emotional and weak', 'ok'); is('ut8', 'Men used to make all decisions', 'ok'); is('ut8', 'Men made all the decisions', 'again'); is('ut8', 'Men used to made all the decisions', 'used-base'); is('ap10', 'Please accept my apologies', 'again');

/* 4. The other typed grammar questions */
all('ut5', 'ok', ['used to write', 'My grandmother used to write letters every week.', 'Used to write letters']); is('ut5', 'use to write', 'did-use'); is('ut5', 'My grandmother used to wrote letters every week', 'used-base');
all('ut7', 'ok', ['didn’t use to', "didn't use to", 'didnt use to', 'did not use to', 'didn’t use to vote', 'Women did not use to vote.', 'never used to', 'used not to']); all('ut7', 'did-use', ['didn’t used to', 'Women didn’t used to vote', 'don’t use to']); is('ut7', 'used to', 'used-meaning');
all('gf7', 'ok', ['for singing', 'Hiba has a gift for singing.', 'a gift for singing']); all('gf7', 'gift-prep', ['for sing', 'Hiba has a gift at singing']);
all('yt10', 'ok', ['develop their gifts', 'We should develop their gifts.', 'help them develop their gifts']); all('yt10', 'modal-base', ['to develop their gifts', 'We should to develop their gifts', 'developing their gifts']); is('yt10', 'develop', 'again');
all('yt7', 'ok', ['to', 'to society', 'towards', 'Youth make a valuable contribution to society']); all('yt7', 'preposition', ['in', 'for', 'Youth make a valuable contribution in society']);
all('cp5', 'ok', ['make', 'I’m afraid I have to make a complaint.', 'I am afraid I have to make a complaint']); is('cp5', 'do', 'fixed'); is('cp5', 'making', 'modal-base'); is('cp5', 'file', 'again'); is('cp5', 'file', 'ok', 1);
all('ap9', 'ok', ['it', 'Forget about it!', 'That’s all right. Forget about it!']); is('ap9', 'you', 'fixed'); is('cp10', 'bit', 'ok'); is('cp10', 'little', 'fixed'); is('ap5', 'blame', 'ok'); is('ap5', 'to blame', 'modal-base'); is('wm6', 'superior', 'ok');

/* 5. Phrasal verbs */
const pv = (v) => `pv:${EN.verbByName[v].id}:t`;
all(pv('cross out'), 'ok', ['cross out', 'cross it out', 'If you write a wrong word, just cross it out with your pen.']); is(pv('hold on'), 'hang on', 'again'); is(pv('set off'), 'set out', 'again'); is(pv('turn down'), 'turn up', 'pv-meaning'); is(pv('look after'), 'look for', 'pv-particle');
V.forEach((v) => V.forEach((o) => { n++; if (o.v !== v.v && mark(EN.get(`pv:${v.id}:t`), o.v) === 'ok') bad.push(`${v.v}: accepts ${o.v}`); const i = (x) => x.split(' ').map((y) => y[0]).join(); if (o.v !== v.v && EN.clash(o, v) && i(o.v) === i(v.v) && mark(EN.get(`pv:${v.id}:t`), o.v) !== 'again') bad.push(`${v.v}: ${o.v} has the same meaning and the same first letters`); }));

/* 6. Every written question: the correction on screen is accepted in every shape, and no known error is */
const written = S.ex.filter((e) => ['fill', 'build', 'listen'].includes(e.t)).concat(V.map((v) => EN.get(`pv:${v.id}:t`))), before = bad.length;
written.forEach((e) => {
  const shown = e.t !== 'fill' ? [e.a].concat(e.alt || []) : e.a.concat(G.sentence(e).split('___').length === 2 ? e.a.map((a) => G.sentence(e).replace('___', a)) : e.verb ? [EN.fillGap(EN.verbById[e.verb]).replace(/\*/g, '')] : []);
  shown.forEach((t) => [t, t.toUpperCase(), t.toLowerCase(), t + '.', `  ${t.replace(/ /g, '  ')} `, t.replace(/’/g, "'"), t.replace(/[.,!?]/g, '')].forEach((x) => is(e.id, x, 'ok')));
  (e.also || []).concat(e.part || []).forEach(([t]) => { is(e.id, t, 'again'); });
  if (e.t === 'fill') shown.forEach((t) => { const ws = t.split(' '); if (e.a.includes(t) && ws.length > 1) ws.forEach((_, i) => { const x = ws.filter((_, k) => k !== i).join(' '); n++; if (!e.a.includes(x) && mark(e, x, 1) === 'ok') bad.push(`${e.id}: accepts “${x}”`); }); });
  else { // every pair of different words exchanged, every word removed or replaced by a trap
    const ws = e.a.split(' '), try1 = (l) => { n++; const x = l.join(' '), good = [e.a].concat(e.alt || [], (e.also || []).map((y) => y[0])).map(G.norm); if (!good.includes(G.norm(x)) && mark(e, x, 1) === 'ok') bad.push(`${e.id}: accepts “${x}”`); };
    ws.forEach((_, i) => { try1(ws.filter((_, k) => k !== i)); (e.x || []).forEach((y) => try1(ws.map((z, k) => (k === i ? y : z)))); ws.forEach((_, j) => { const l = ws.slice(); [l[i], l[j]] = [l[j], l[i]]; try1(l); }); });
  }
});
['copy', 'missing', 'spell'].forEach((k) => { n++; const m = S.mis[k]; if (!m || !m.x.en || !m.x.fr || !m.x.ar) bad.push(`no explanation for ${k}`); });

/* 7. Mistakes saved by the old checker are repaired once, and real ones stay */
const at = 1e12, h = (id, ok, mis, t) => ({ id, ok, l: 2, mis, at: t });
mem[EN.KEY] = JSON.stringify({ v: 1, xp: 50, drafts: { wr1: 'my text' }, concepts: { passive: { hist: [h('ps6', false, 'passive-agree', at), h('ps4', false, 'order', at + 1), h('ps2', false, 'passive-tense', at + 2), h('ps7', false, 'passive-tense', at + 3)], right: {}, viewed: {}, stages: {} } }, mistakes: {
  ps6: { ex: 'ps6', c: 'passive', mis: 'passive-agree', given: 'Two men have been arrested by the police.', n: 1, box: 0, due: at, at, done: false }, ps4: { ex: 'ps4', c: 'passive', mis: 'order', given: 'the food was eaten by The dog', n: 2, box: 0, due: at, at: at + 1, done: false },
  ps2: { ex: 'ps2', c: 'passive', mis: 'passive-tense', given: 'was caught', n: 1, box: 0, due: at, at: at + 2, done: false }, ps7: { ex: 'ps7', c: 'passive', mis: 'passive-tense', given: 'is cooked', n: 1, box: 0, due: at, at: at + 3, done: false } } });
for (let i = 0; i < 2; i++) { const s = EN.load(), k = Object.keys(s.mistakes).sort().join(); n++; if (k !== 'ps2,ps4,ps7' || s.mistakes.ps4.box !== 1 || s.xp !== 74 || s.drafts.wr1 !== 'my text' || s.concepts.passive.hist.filter((x) => x.ok).length !== 2) bad.push(`repair of old answers, load ${i + 1}: ${k}, xp ${s.xp}`); }

console.log(bad.length ? bad.slice(0, 40).join('\n') + `\n${bad.length} problems in ${n} checks` : `Grading: ${n} checks passed on ${written.length} written questions`); process.exit(bad.length ? 1 : 0);
