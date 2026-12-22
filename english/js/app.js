/* English · pages and player. Routes: #/ journey, #/c/<id> stage, #/exam, #/sheet, #/mistakes, #/verbs, #/me, #/write/<id>.
   Sessions run in a full-screen player; every answer is saved at once, so leaving never loses progress. */
(function () {
  'use strict';
  const S = window.SUITES, EN = window.EN, EX = window.EN_EX, SND = window.EN_SOUND, ART = window.EN_ART, VERBS = window.EN_VERBS;
  const { esc, md, h, plain } = EX, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const view = $('#view'), stage = $('#player'), page = $('#page');
  const now = () => Date.now(), st = () => EN.state, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const info = (id) => S.outline.find((o) => o.id === id), discOf = (id) => S.disc[id] || S.disc.pv;
  const chip = (s) => `<span class="chip chip-${s.k}">${EN.LABEL[s.k]}</span>`;
  const bar = (p, label) => `<span class="bar" role="img" aria-label="${label || p + ' %'}"><i style="width:${p}%"></i></span>`;
  const help = (x) => { const l = EX.helpLang(); return `<p class="help" lang="${l}" dir="auto">${esc(x[l])}</p>`; };

  /* ───── Header counters ───── */
  function head(pop) {
    const s = st(); $('#xp').textContent = s.xp; $('#streak').textContent = EN.streakNow(now());
    const n = EN.mistakes().filter((m) => !m.done).length, b = $('#mk-count'); b.hidden = !n; b.textContent = n;
    const snd = $('#sound'); snd.innerHTML = ART.icon(s.set.sound ? 'sound' : 'mute'); snd.setAttribute('aria-pressed', String(s.set.sound)); snd.setAttribute('aria-label', s.set.sound ? 'Mute sounds' : 'Turn sounds on');
    $('#storage-warning').hidden = !EN.blocked;
    if (pop) { const c = $('#xp').parentNode; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  }
  function confetti() {
    if (calm()) return;
    const box = h('<div class="confetti" aria-hidden="true"></div>');
    for (let i = 0; i < 28; i++) box.append(h(`<i style="left:${(i * 37) % 100}%;--d:${(i % 7) * 0.09}s;--r:${(i * 53) % 360}deg;--x:${((i * 29) % 80) - 40}px" class="c${i % 4}"></i>`));
    document.body.append(box); setTimeout(() => box.remove(), 2600);
  }

  /* ───── Rule card, used on stage pages, in the player and on the revision sheet ───── */
  const ruleTable = (d) => `<table class="rule">${d.table.map((r) => `<tr><th scope="row">${md(r[0])}</th><td>${md(r[1])}</td><td class="tagc">${esc(r[2])}</td></tr>`).join('')}</table>`;
  const listsOf = (id) => (S.lists[id] || []).map(([t, l]) => `<section class="phr"><h3>${esc(t)}</h3><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('');
  const TENSES = [['Present', 'eat', 'is', 'Animals', 'grass'], ['Past', 'ate', 'was', 'Animals', 'grass'], ['Present perfect', 'have eaten', 'has been', 'Animals', 'grass'], ['Present continuous', 'are eating', 'is being', 'Animals', 'grass']];
  function demo() {
    const el = h(`<div class="demo"><p class="demo-t">Turn the clock: change the tense and watch BE.</p><div class="seg" role="radiogroup" aria-label="Tense">${TENSES.map((t, i) => `<button type="button" role="radio" aria-checked="${!i}" data-i="${i}">${t[0]}</button>`).join('')}</div><p class="act"></p><button type="button" class="btn ghost flip">Turn the camera</button><p class="pas" aria-live="polite"></p></div>`);
    let i = 0, on = false;
    const draw = () => { const t = TENSES[i]; $('.act', el).innerHTML = `<b class="doer">${t[3]}</b> <b class="vb">${t[1]}</b> <b class="obj">${t[4]}</b>`; $('.pas', el).innerHTML = on ? `<b class="obj">Grass</b> <b class="be">${t[2]}</b> <b class="pp">eaten</b> <b class="doer">by animals</b><small><span class="be">be</span> shows the tense · <span class="pp">eaten</span> never changes</small>` : ''; $('.pas', el).classList.toggle('in', on); $('.flip', el).hidden = on; };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { i = Number(b.dataset.i); $$('[data-i]', el).forEach((x) => x.setAttribute('aria-checked', String(x === b))); SND.play('tap'); draw(); } else if (e.target.closest('.flip')) { on = true; SND.play('xp'); draw(); } });
    draw(); return el;
  }

  /* ───── Player ───── */
  let P = null, back = null;
  function start(kind, title, queue, opt) {
    if (!queue.length) return;
    back = document.activeElement;
    P = Object.assign({ kind, title, queue, i: 0, right: 0, total: 0, xp: 0, retries: 0, used: new Set(), hearts: 3, hearted: false, scored: true, miss: {}, by: {} }, opt);
    P.hearted = !!P.hearts3 && st().set.hearts;
    page.hidden = true; stage.hidden = false; document.body.classList.add('playing');
    history.pushState({ play: 1 }, '');
    step();
  }
  function quit(go) {
    SND.hush(); P = null; stage.hidden = true; stage.innerHTML = ''; page.hidden = false; document.body.classList.remove('playing');
    if (history.state && history.state.play) history.replaceState(null, '');
    if (go !== undefined && location.hash !== go) location.hash = go; else render();
    if (back && back.isConnected) back.focus({ preventScroll: true });
  }
  window.addEventListener('popstate', () => { if (P) quit(); });

  function frame(html, foot) {
    const pct = Math.round((P.i / P.queue.length) * 100);
    stage.innerHTML = `<div class="top"><button type="button" class="icon" data-x aria-label="Leave the session (your answers are saved)">${ART.icon('x')}</button><span class="track" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></span>${P.hearted ? `<span class="hearts" aria-label="${P.hearts} hearts left">${[0, 1, 2].map((k) => `<b class="${k < P.hearts ? '' : 'lost'}">${ART.icon('heart')}</b>`).join('')}</span>` : ''}</div><div class="scene hue-${P.hue || 1}"><div class="card-in">${html}</div></div><div class="foot">${foot || ''}</div>`;
    $('[data-x]', stage).addEventListener('click', () => quit());
    window.scrollTo(0, 0);
  }
  const foot = (label, cls) => `<div class="foot-in"><button type="button" class="btn main ${cls || ''}" data-go>${label}</button></div>`;
  function next() { P.i += 1; step(); }
  function step() {
    const it = P.queue[P.i];
    if (!it) return done();
    P.hue = (info(it.c || (it.id && (EN.get(it.id) || {}).c)) || {}).hue || P.hue;
    ({ disc: stepDisc, contrast: stepContrast, text: stepText, ex: stepEx })[it.type](it);
  }

  /* Guided discovery: look → notice → build the rule → confirm */
  function stepDisc(it) {
    const d = discOf(it.c); let part = 0, clean = true;
    const exs = `<ul class="exs">${d.ex.map((x, i) => `<li style="--i:${i}"><span class="num">${i + 1}</span>${md(x)}</li>`).join('')}</ul>`;
    const ask = (q, say, then) => {
      frame(`<p class="kick">${part ? 'Build the rule' : 'Look closely'}</p>${part ? '' : `<h2 class="q" tabindex="-1">${esc(d.hook)}</h2>`}${exs}<h3 class="q2">${esc(q.q)}</h3><div class="opts">${EN.shuffle([q.a].concat(q.o)).map((o) => `<button type="button" class="opt" data-o="${esc(o)}"><span>${esc(o)}</span></button>`).join('')}</div><div class="talk" aria-live="polite">${ART.bleu('think')}<p>${esc(say)}</p></div>`);
      const talk = $('.talk', stage);
      $$('.opt', stage).forEach((b) => b.addEventListener('click', () => {
        const ok = b.dataset.o === q.a; b.classList.add(ok ? 'is-ok' : 'is-no');
        if (!ok) { clean = false; b.disabled = true; SND.play('bad'); talk.innerHTML = `${ART.bleu('kind')}<p>Not that one. Look at the coloured words again: what is different?</p>`; return; }
        SND.play('good'); $$('.opt', stage).forEach((x) => { x.disabled = true; }); talk.innerHTML = `${ART.bleu('happy')}<p>${esc(q.ok)}</p>`; $('.foot', stage).innerHTML = foot('Continue'); const g = $('[data-go]', stage); g.addEventListener('click', then); g.focus({ preventScroll: true }); g.scrollIntoView({ block: 'nearest' });
      }));
    };
    ask(d.see, 'I am not going to tell you the rule. I think you can find it.', () => { part = 1; ask(d.rule, 'Now put what you saw into words.', confirm); });
    function confirm() {
      const xp = EN.discovered(it.c, clean, now()); P.xp += xp; if (xp) { SND.play('xp'); head(true); }
      frame(`<p class="kick">Your rule, confirmed${xp ? ` · +${xp} XP` : ''}</p><div class="pic">${ART.get((info(it.c) || {}).art)}</div><div class="rulebox"><p>${esc(d.say.en)}</p>${help(d.say)}${ruleTable(d)}</div><div class="demo-slot"></div>`, foot('Try it in a new context'));
      if (d.demo) $('.demo-slot', stage).append(demo());
      const g = $('[data-go]', stage); g.addEventListener('click', next); g.focus({ preventScroll: true });
    }
  }

  /* When the same confusion comes back: compare, then look at it another way */
  function stepContrast(it) {
    const m = S.mis[it.mis], d = discOf(it.c);
    frame(`<p class="kick">Let us look at it another way</p><h2 class="q" tabindex="-1">${esc(m.n)}</h2>${m.c ? `<div class="vs">${m.c.map(([a, b]) => `<div><p class="no">${esc(a)}</p><p class="yes">${esc(b)}</p></div>`).join('')}</div>` : ''}<div class="talk">${ART.bleu('kind')}<p>${esc(d.again)}</p></div>${help(m.x)}`, foot('Got it, give me a new one'));
    $('[data-go]', stage).addEventListener('click', next); $('.q', stage).focus({ preventScroll: true });
  }

  const passage = (r) => `<article class="text"><h3>${esc(r.title)}</h3>${r.text.map((p) => `<p>${esc(p)}</p>`).join('')}</article>`;
  function stepText(it) {
    const r = S.readings.find((x) => x.id === it.r);
    frame(`<p class="kick">Reading</p><div class="pic">${ART.get(r.art)}</div>${passage(r)}<p class="tip">Read once for the story. You can open the text again under each question.</p>`, foot('Answer the questions'));
    $('[data-go]', stage).addEventListener('click', next);
  }

  function stepEx(it) {
    const e = EN.get(it.id); if (!e) return next();
    P.used.add(e.id);
    const r = e.read && S.readings.find((x) => x.id === e.read), c = info(e.c);
    let ready = false, over = false;
    frame(`<p class="kick">${it.retry ? 'New question, same idea' : it.mk ? 'A mistake comes back in a new form' : r ? 'Reading' : esc(c.title)}</p>${r ? `<details class="again"${innerWidth > 900 ? ' open' : ''}><summary>The text</summary>${passage(r)}</details>` : ''}<div class="slot-ex"></div>`, foot('Check', 'wait'));
    const go = $('[data-go]', stage); go.disabled = true;
    const ui = EX.make(e, { ready: (v) => { if (over) return; ready = v; go.disabled = !v; }, auto: () => { if (P && !over) answer(); } });
    $('.slot-ex', stage).append(ui.el); if (ui.auto) $('.foot', stage).classList.add('none');
    P.keys = (n) => { if (!over && ui.key) ui.key(n); }; P.enter = () => { if (over) next(); else if (ready) answer(); };
    go.addEventListener('click', () => (over ? next() : answer()));
    if (ui.focus && matchMedia('(hover: hover)').matches) ui.focus(); else { const q = $('.q', stage); if (q) q.focus({ preventScroll: true }); }

    function answer() {
      const res = ui.check(); if (res.again) { ready = false; go.disabled = true; return; }
      over = true; P.enter = next;
      const rec = EN.record(e, res, it, now()); EN.save(); P.xp += rec.xp;
      if (!it.retry) { P.total += 1; if (res.ok) P.right += 1; const b = P.by[e.c] || (P.by[e.c] = [0, 0]); b[1] += 1; if (res.ok) b[0] += 1; }
      if (!res.ok) plan(res, rec);
      SND.play(res.ok ? 'good' : 'bad'); if (rec.xp) head(true); else head();
      feedback(res, rec);
    }
    /* What comes next after a mistake */
    function plan(res, rec) {
      if (it.diag) { if (it.diag !== it.id) P.queue.splice(P.i + 1, 0, { type: 'ex', id: it.diag, retry: true }); return; }
      if (P.hearted) { P.hearts -= 1; const b = $$('.hearts b', stage)[P.hearts]; if (b) b.classList.add('lost'); }
      if (e.read || P.kind === 'boss' || P.kind === 'mixed' || P.retries >= 5) return;
      e.miss = e.vids ? res.vid : res.mis; const ahead = P.queue.slice(P.i + 1).map((q) => q.id).filter(Boolean), used = [...P.used];
      let sib = EN.sibling(e, used.concat(ahead));
      // Nothing fresh left: bring a planned question forward instead of asking it twice.
      if (!sib) { sib = EN.sibling(e, used); const dup = sib ? P.queue.findIndex((q, k) => k > P.i && q.id === sib) : -1; if (dup > 0) P.queue.splice(dup, 1); }
      delete e.miss; if (!sib) return;
      P.retries += 1; const at = Math.min(P.i + 3, P.queue.length), key = it.mk || (e.verb ? 'pv:' + e.verb : e.id), add = [{ type: 'ex', id: sib, retry: true, mk: key }];
      const mis = res.mis || e.tag; if (rec.repeated && !P.miss[mis] && S.mis[mis]) { P.miss[mis] = 1; add.unshift({ type: 'contrast', mis, c: e.c }); }
      P.queue.splice(at, 0, ...add);
    }
    function feedback(res, rec) {
      const m = S.mis[res.mis || e.tag], right = res.fix || EX.answer(e), other = res.other && EN.verbByName[res.other];
      const good = ['Yes!', 'Well spotted.', 'Exactly.', 'You have got it.', 'Nice thinking.'][P.i % 5];
      const f = $('.foot', stage); f.className = 'foot ' + (res.ok ? 'ok' : 'no');
      f.innerHTML = `<div class="foot-in"><div class="fb" role="status">${ART.bleu(res.ok ? 'happy' : 'kind')}<div>
        <h3>${res.ok ? good : 'Not yet. Here is why.'}${rec.xp ? ` <span class="plus">+${rec.xp} XP</span>` : ''}</h3>
        ${rec.fixed ? '<p class="fixed">Mistake repaired.</p>' : ''}
        ${res.ok ? `<p>${md(e.why)}</p>` : `${plain(e.why).includes(right) ? '' : `<p class="right">${esc(right).replace(/\n/g, '<br>')}</p>`}${other ? `<p><b>${esc(other.v)}</b> means “${esc(other.m)}”.</p>` : ''}<p>${md(e.why)}</p>${e.verb ? help(EN.verbById[e.verb]) : `<details><summary>${esc(m.n)}</summary><p>${esc(m.x.en)}</p>${help(m.x)}</details>`}`}
        </div></div><div class="acts">${SND.canSpeak && !['match', 'sort', 'order'].includes(e.t) ? `<button type="button" class="icon" data-say aria-label="Listen to the answer">${ART.icon('sound')}</button>` : ''}<button type="button" class="btn main" data-go>Continue</button></div></div>`;
      const say = $('[data-say]', f); if (say) say.addEventListener('click', () => SND.say(e.t === 'mc' && e.q.includes('___') && !e.verb ? plain(e.q).split('→').pop().replace('___', e.a) : e.verb ? EN.fillGap(EN.verbById[e.verb]) : EX.answer(e)));
      const g = $('[data-go]', f); g.addEventListener('click', () => { if (P.hearted && P.hearts <= 0) noHearts(); else next(); }); g.focus({ preventScroll: true });
      if (P.hearted && P.hearts <= 0) P.enter = noHearts;
    }
  }
  function noHearts() {
    P.enter = null;
    frame(`<div class="mid">${ART.bleu('kind')}<h2 class="q" tabindex="-1">Three hearts used</h2><p>You answered ${P.right} of ${P.total} correctly so far. Nothing is locked: finish the challenge as practice, or start a new one later.</p></div>`, `<div class="foot-in"><button type="button" class="btn ghost" data-stop>Stop here</button><button type="button" class="btn main" data-go>Continue as practice</button></div>`);
    P.hearted = false; P.scored = false;
    $('[data-go]', stage).addEventListener('click', next); $('[data-stop]', stage).addEventListener('click', () => { P.i = P.queue.length; done(); });
  }

  function done() {
    if (P.go in PARTS && P.total >= 3) planDone(P.go);
    const kind = P.kind === 'boss' && !P.scored ? 'practice' : P.kind, total = P.total, right = P.right;
    const before = P.c ? P.was : '', r = EN.finish(kind, { right, total, c: P.c }, now()); P.xp += r.bonus;
    const s = P.c && EN.status(P.c), won = s && s.k === 'mastered' && before !== 'mastered', pct = total ? Math.round((right / total) * 100) : 0;
    P.enter = null; P.i = P.queue.length;
    const big = won || r.ach.length || (kind === 'boss' && pct >= 80);
    SND.play(r.ach.length ? 'award' : 'stage'); if (big) confetti();
    const rows = Object.keys(P.by).map((id) => ({ id, b: P.by[id], s: EN.status(id) })).sort((a, b) => a.b[0] / a.b[1] - b.b[0] / b.b[1]);
    const line = P.kind === 'diag' ? 'Now the path knows you. It starts with what is still unclear.' : won ? 'This stage is mastered. You proved it on different kinds of questions.' : pct === 100 ? 'Not a single mistake.' : pct >= 70 ? 'Solid work. Your mistakes will come back in a new form.' : 'You found out what to work on. That is what practice is for.';
    frame(`<div class="mid end">${won || kind === 'boss' ? `<div class="pic">${ART.get(won ? info(P.c).art : 'trophy')}</div>` : ART.bleu('happy')}<h2 class="q" tabindex="-1">${P.kind === 'diag' ? 'Your starting point' : won ? esc(info(P.c).title) + ': mastered' : esc(P.title)}</h2><p>${line}</p>
      <dl class="score">${total ? `<div><dt>First try</dt><dd>${right}/${total}</dd></div>` : ''}<div><dt>XP</dt><dd>+${P.xp}</dd></div><div><dt>Day streak</dt><dd>${EN.streakNow(now())}</dd></div></dl>
      ${r.ach.map((a) => `<p class="medal">${ART.icon('star')}<span><b>${esc(a.n)}</b> ${esc(a.d)}</span></p>`).join('')}
      ${rows.length > 1 ? `<ul class="rows">${rows.map((x) => `<li><span>${esc(info(x.id).title)}</span>${chip(x.s)}<b>${x.b[0]}/${x.b[1]}</b></li>`).join('')}</ul>` : s ? `<p>${chip(s)}</p>` : ''}</div>`,
      `<div class="foot-in"><button type="button" class="btn ghost" data-home>${P.from === 'exam' ? 'Exam mode' : 'Journey'}</button><button type="button" class="btn main" data-go>${P.c && s.k !== 'mastered' ? 'One more round' : 'Next step'}</button></div>`);
    head(true); const g = $('[data-go]', stage), from = P.from, c = P.c; g.focus({ preventScroll: true });
    $('[data-home]', stage).addEventListener('click', () => quit(from === 'exam' ? '#/exam' : '#/'));
    g.addEventListener('click', () => { if (c && s.k !== 'mastered') { again(() => run('c:' + c, from)); } else again(() => run(EN.recommend(now()).go, from)); });
  }
  function again(f) { P = null; if (history.state && history.state.play) history.replaceState(null, ''); f(); }

  /* Every start button goes through here */
  function run(go, from) {
    const L = SND.canSpeak, opt = { from, go };
    if (go === 'diag') return start('diag', 'Diagnostic', EN.diagSession(), opt);
    if (go === 'review') { const d = EN.due(now()), all = EN.mistakes().filter((m) => !m.done); return start('review', 'Mistakes repaired', EN.reviewSession((d.length ? d : all).sort((a, b) => b.n - a.n).map((m) => m.key)), opt); }
    if (go === 'boss') return start('boss', 'Final challenge', EN.mixed(15, 2, L), Object.assign(opt, { hearts3: true }));
    if (go === 'mixed') return start('mixed', 'Mixed exam-style set', EN.mixed(12, 2, L), opt);
    if (go === 'weak') { const w = EN.weakest().slice(0, 3); return start('weak', 'Weak points', w.flatMap(({ o }) => EN.conceptSession(o.id, { listen: L, n: 4 }).slice(0, 5)), opt); }
    if (go === 'grammar') return start('grammar', 'Grammar', ['passive', 'usedto'].flatMap((c) => EN.conceptSession(c, { listen: L, n: 6 })), opt);
    if (go === 'words') return start('words', 'Key verbs', EN.verbItems(EN.essentials(), 5), opt);
    if (go === 'functions') return start('functions', 'Complaints and apologies', ['complaints', 'apologies'].flatMap((c) => EN.conceptSession(c, { listen: L, n: 5 })), opt);
    if (go.startsWith('r:')) { const r = S.readings.find((x) => x.id === go.slice(2)); return start('reading', r.title, [{ type: 'text', r: r.id, c: r.c }].concat(r.qs.map((q) => ({ type: 'ex', id: q.id }))), opt); }
    if (go.startsWith('m:')) return start('review', 'Mistake repaired', EN.reviewSession([go.slice(2)]), opt);
    if (go.startsWith('c:')) { const id = go.slice(2); return start('concept', info(id).title, EN.conceptSession(id, { listen: L }), Object.assign(opt, { c: id, was: EN.status(id).k, hue: info(id).hue })); }
  }

  /* ───── Pages ───── */
  function home() {
    const rec = EN.recommend(now()), list = S.outline.map((o) => ({ o, s: EN.status(o.id) })), m = list.filter((x) => x.s.k === 'mastered').length, cur = rec.go.startsWith('c:') ? rec.go.slice(2) : '';
    view.innerHTML = `<section class="hello"><div class="hello-b">${ART.bleu(m ? 'happy' : 'calm')}</div><div><p class="kick">English · 2 Bac</p><h1>${esc(rec.title)}</h1><p>${esc(rec.text)}</p><div class="btns"><button type="button" class="btn main" data-run="${rec.go}">${rec.go === 'diag' ? 'Start the diagnostic' : 'Continue'}</button><a class="btn ghost" href="#/exam">Exam tomorrow?</a></div></div></section>
      <section aria-labelledby="j"><div class="sec-h"><h2 id="j">Your journey</h2><p>${m} of ${list.length} stages mastered. Every stage is open.</p></div>
      <div class="path"><svg class="road" aria-hidden="true"><path class="r0"/><path class="r1"/></svg><ol>${list.map(({ o, s }, i) => `<li class="hue-${o.hue} st-${s.k}${o.id === cur ? ' cur' : ''}"><a class="node" href="#/c/${o.id}"><span class="disc" style="--p:${s.pct}">${ART.get(o.art)}${s.k === 'mastered' ? `<b class="ok">${ART.icon('check')}</b>` : ''}</span><span class="lab"><small>${esc(o.unit)}</small><strong>${esc(o.title)}</strong><span>${esc(o.sub)}</span>${chip(s)}</span></a></li>`).join('')}
      <li class="hue-3 st-boss"><button type="button" class="node" data-run="boss"><span class="disc" style="--p:${st().boss.best}">${ART.get('trophy')}</span><span class="lab"><small>All stages</small><strong>Final challenge</strong><span>15 mixed questions</span>${st().boss.n ? `<span class="chip">Best ${st().boss.best} %</span>` : ''}</span></button></li></ol></div></section>`;
    road(m);
  }
  function road(m) {
    const p = $('.path'); if (!p) return;
    const b = p.getBoundingClientRect(), pts = $$('.disc', p).map((d) => { const r = d.getBoundingClientRect(); return [r.left - b.left + r.width / 2, r.top - b.top + r.height / 2]; });
    const d = pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, c] = pts[i - 1], k = (y - c) / 2; return `C${a} ${c + k} ${x} ${y - k} ${x} ${y}`; }).join('');
    const g = $('.road', p); g.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`); $('.r0', g).setAttribute('d', d);
    const r = $('.r1', g); r.setAttribute('d', d); const len = r.getTotalLength(), sum = S.outline.reduce((a, o) => a + EN.status(o.id).pct, 0) / (S.outline.length * 100);
    r.style.strokeDasharray = len; r.style.strokeDashoffset = len * (1 - sum);
  }
  addEventListener('resize', () => road());

  function concept(id) {
    const o = info(id); if (!o) return home();
    const s = EN.status(id), d = discOf(id), pv = EN.isPv(id), found = EN.concept(id).found;
    const vs = pv ? VERBS.filter((v) => v.g === id) : [], known = vs.filter((v) => (st().verbs[v.id] || 0) >= 2).length, r = S.readings.filter((x) => x.c === id);
    view.innerHTML = `<p class="crumb"><a href="#/">${ART.icon('back')} Journey</a></p><section class="stagehead hue-${o.hue}"><div class="pic">${ART.get(o.art)}</div><div><p class="kick">${esc(o.unit)}</p><h1>${esc(o.title)}</h1><p>${esc(d.hook)}</p><p class="meter">${bar(s.pct)}${chip(s)}</p>${pv ? `<p>${known} of ${vs.length} verbs used correctly in a sentence.</p>` : ''}
      <div class="btns"><button type="button" class="btn main" data-run="c:${id}">${s.n ? 'Practise' : 'Discover'}</button>${r.map((x) => `<button type="button" class="btn ghost" data-run="r:${x.id}">Read: ${esc(x.title)}</button>`).join('')}</div></div></section>
      <details class="fold hue-${o.hue}"${found ? ' open' : ''}><summary>The explanation</summary><div class="rulebox"><p>${esc(d.say.en)}</p>${help(d.say)}${ruleTable(d)}</div><div class="demo-slot"></div><details class="other"><summary>Explain it another way</summary><p>${esc(d.again)}</p></details></details>
      ${pv ? `<details class="fold" open><summary>The ${vs.length} verbs</summary><ul class="verbs">${vs.map(verbCard).join('')}</ul></details>` : `<details class="fold"${found ? ' open' : ''}><summary>From your notebook</summary><div class="lists">${listsOf(id) || '<p>The rule above contains everything from this lesson.</p>'}</div></details>`}`;
    if (d.demo) $('.demo-slot', view).append(demo());
  }

  function verbCard(v) {
    const l = EX.helpLang(), k = st().verbs[v.id] || 0;
    return `<li><details class="verb"><summary><b>${esc(v.v)}</b><span class="dots" role="img" aria-label="${['not practised', 'recognised', 'used in a sentence', 'written from memory'][k]}">${[1, 2, 3].map((n) => `<i class="${k >= n ? 'on' : ''}"></i>`).join('')}</span></summary><p>${esc(v.m)}</p><p class="help" lang="${l}" dir="auto">${esc(v[l])}</p><p class="quote">${md(EN.fillGap(v))}</p>${SND.canSpeak ? `<button type="button" class="link" data-speak="${v.id}">${ART.icon('sound')} Listen</button>` : ''}</details></li>`;
  }
  function verbs() {
    view.innerHTML = `<div class="sec-h"><h1>Phrasal verbs</h1><p>The ${VERBS.length} verbs of your class sheet. Guess first, then open.</p></div><div class="tools"><label class="sr" for="vq">Search a verb or a meaning</label><input id="vq" class="typed" type="search" placeholder="Search a verb or a meaning"><div class="seg" role="radiogroup" aria-label="Filter">${[['all', 'All'], ['key', 'Key verbs'], ['new', 'To learn'], ['pv1', 'Everyday'], ['pv2', 'People'], ['pv3', 'Problems']].map(([k, t], i) => `<button type="button" role="radio" aria-checked="${!i}" data-f="${k}">${t}</button>`).join('')}</div></div><p class="tip" id="vn" role="status"></p><ul class="verbs" id="vl"></ul>`;
    let f = 'all';
    const draw = () => { const q = $('#vq').value.trim().toLowerCase(), l = VERBS.filter((v) => (f === 'all' || (f === 'key' ? v.page : f === 'new' ? (st().verbs[v.id] || 0) < 2 : v.g === f)) && (!q || [v.v, v.m, v.fr, v.ar].some((x) => x.toLowerCase().includes(q)))); $('#vl').innerHTML = l.map(verbCard).join(''); $('#vn').textContent = f === 'key' ? `${l.length} verbs that have a page number on your sheet.` : `${l.length} verbs`; };
    $('#vq').addEventListener('input', draw); $$('[data-f]').forEach((b) => b.addEventListener('click', () => { f = b.dataset.f; $$('[data-f]').forEach((x) => x.setAttribute('aria-checked', String(x === b))); draw(); })); draw();
  }

  /* ───── Exam mode ───── */
  const PLANS = { 20: ['diag', 'weak', 'sheet'], 45: ['diag', 'weak', 'grammar', 'words', 'sheet'], 90: ['diag', 'grammar', 'functions', 'words', 'r:rd2', 'write', 'weak', 'boss'] };
  const PARTS = {
    diag: ['lens', 'Diagnostic', 'Find your weak points first', 5], grammar: ['swap', 'Essential grammar', 'The passive and “used to”', 10], words: ['backpack', 'Key verbs', 'Verbs with a page number on your sheet', 6], functions: ['cup', 'Complaints and apologies', 'What to say, when', 8],
    'r:rd1': ['megaphone', 'Reading · Youth', 'The club that changed a street', 7], 'r:rd2': ['scales', 'Reading · Women', 'My grandmother’s notebook', 7], write: ['book', 'Writing', 'A paragraph or an email, with a model', 20], weak: ['puzzle', 'My weak points', 'Three stages that need you most', 8], mixed: ['clock', 'Mixed exam-style set', '12 questions, no hearts', 8], boss: ['trophy', 'Final challenge', '15 questions, 3 hearts', 10], sheet: ['book', 'Revision sheet', 'Everything on one page, printable', 5]
  };
  /* The plan belongs to one day. Finished sessions tick themselves. */
  function planDone(k) {
    const p = st().plan, d = EN.today(now()).d; if (p.d !== d) { p.d = d; p.done = []; }
    p.done = p.done || []; if (k && !p.done.includes(k)) { p.done.push(k); EN.save(); } return p.done;
  }
  function exam() {
    const t = st().plan.t || 45, d = EN.today(now()).d, ok = planDone(), left = EN.weakest().slice(0, 3);
    const card = (k) => { const p = PARTS[k], tag = k === 'sheet' || k === 'write' ? `a href="#/${k === 'write' ? 'write/wr1' : 'sheet'}"` : `button type="button" data-run="${k}" data-from="exam"`; return `<li><${tag} class="part">${ART.get(p[0])}<span><strong>${p[1]}</strong><small>${p[2]}</small></span><em>${p[3]} min</em></${tag.split(' ')[0]}></li>`; };
    view.innerHTML = `<div class="sec-h"><h1>Exam mode</h1><p>Only what your notebook covers: Units 3 and 4, phrasal verbs, complaints, apologies and the passive.</p></div>
      <section class="planbox"><h2>How much time do you have?</h2><div class="seg" role="radiogroup" aria-label="Time">${[20, 45, 90].map((n) => `<button type="button" role="radio" aria-checked="${n === t}" data-t="${n}">${n} min</button>`).join('')}</div><ol class="todo">${PLANS[t].map((k) => `<li><label><input type="checkbox" data-k="${k}"${ok.includes(k) ? ' checked' : ''}><span>${PARTS[k][1]} <small>${PARTS[k][3]} min</small></span></label>${k === 'sheet' || k === 'write' ? `<a class="link" href="#/${k === 'write' ? 'write/wr1' : 'sheet'}">Open</a>` : `<button type="button" class="link" data-run="${k}" data-from="exam">Start<span class="sr"> ${PARTS[k][1]}</span></button>`}</li>`).join('')}</ol></section>
      <section><h2>Your weak points</h2>${st().diag || left.some((x) => x.s.n) ? `<ul class="rows">${left.map((x) => `<li><a href="#/c/${x.o.id}">${esc(x.o.title)}</a>${chip(x.s)}</li>`).join('') || '<li>Everything is mastered.</li>'}</ul>` : '<p>Take the diagnostic and they will appear here.</p>'}</section>
      <section><h2>Choose what to revise</h2><p>Do them in any order. You do not need to finish the journey first.</p><ul class="parts">${Object.keys(PARTS).map(card).join('')}</ul></section>
      <p class="tip">These are practice questions written for bleuupanda from your notes. They are not official exam papers.</p>`;
    $$('[data-t]').forEach((b) => b.addEventListener('click', () => { st().plan.t = Number(b.dataset.t); EN.save(); exam(); $(`[data-t="${b.dataset.t}"]`).focus(); }));
    $$('[data-k]').forEach((b) => b.addEventListener('change', () => { const p = st().plan; p.done = $$('[data-k]').filter((x) => x.checked).map((x) => x.dataset.k); p.d = d; EN.save(); }));
  }
  function sheet() {
    const g = S.outline.filter((o) => !EN.isPv(o.id));
    view.innerHTML = `<p class="crumb"><a href="#/exam">${ART.icon('back')} Exam mode</a></p><div class="sec-h"><h1>Revision sheet</h1><button type="button" class="btn ghost" data-print>${ART.icon('print')} Print or save as PDF</button></div>
      <div class="sheet">${g.map((o) => `<section class="sh hue-${o.hue}"><h2>${esc(o.title)}</h2><p>${esc(discOf(o.id).say.en)}</p>${ruleTable(discOf(o.id))}${listsOf(o.id)}</section>`).join('')}
      <section class="sh wide"><h2>Corrections to your notes</h2><p>Learn the right-hand column.</p><div class="scroll"><table class="fixes-t"><thead><tr><th>In the notebook</th><th>Correct</th><th>Why</th></tr></thead><tbody>${S.fixes.map((f) => `<tr><td>${esc(f[0])}</td><td><b>${esc(f[1])}</b></td><td>${esc(f[2])}</td></tr>`).join('')}</tbody></table></div></section>
      <section class="sh wide"><h2>The ${VERBS.length} phrasal verbs</h2><dl class="vt">${VERBS.slice().sort((a, b) => a.v.localeCompare(b.v)).map((v) => `<div><dt>${esc(v.v)}${v.page ? ' <i>key</i>' : ''}</dt><dd>${esc(v.m)}</dd></div>`).join('')}</dl></section></div>`;
    $('[data-print]').addEventListener('click', () => print());
  }

  function write(id) {
    const w = S.writing.find((x) => x.id === id) || S.writing[0];
    view.innerHTML = `<p class="crumb"><a href="#/exam">${ART.icon('back')} Exam mode</a></p><div class="sec-h"><h1>Writing</h1></div><nav class="seg" aria-label="Writing tasks">${S.writing.map((x) => `<a href="#/write/${x.id}"${x === w ? ' aria-current="page"' : ''}>${esc(x.kind === 'Email' ? 'Email of complaint' : x.id === 'wr1' ? 'Youth' : 'Women')}</a>`).join('')}</nav>
      <section class="wr"><h2>${esc(w.title)}</h2><p>${esc(w.brief)} About ${w.min} to ${w.min + 50} words.</p><details open><summary>A plan</summary><ol>${w.plan.map((p) => `<li>${esc(p)}</li>`).join('')}</ol></details><p class="tip">Useful blocks: tap one to add it.</p><div class="blocks">${w.blocks.map((b) => `<button type="button" class="tile" data-b>${esc(b)}</button>`).join('')}</div><label class="sr" for="wt">Your text</label><textarea id="wt" rows="10" lang="en" placeholder="Write here. Your text is saved on this device."></textarea><p class="cnt" role="status"></p><ul class="looks"></ul><p class="tip">These checks look at length and key language only. They cannot judge your grammar: compare with the model, or show your text to your teacher.</p><button type="button" class="btn main" data-m>Compare with a model</button><div class="model" hidden><h3>One possible answer</h3>${w.model.split('\n\n').map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('')}<p class="help-q">Read it once more: which two phrases can you borrow?</p></div></section>`;
    const t = $('#wt'); t.value = st().drafts[w.id] || '';
    const look = () => { const n = (t.value.match(/[A-Za-z’'-]+/g) || []).length, x = t.value.replace(/’/g, "'"); $('.cnt').textContent = `${n} words`; $('.looks').innerHTML = [[`at least ${w.min} words`, n >= w.min]].concat(w.look.map(([k, re]) => [k, new RegExp(re, 'i').test(x)])).map(([k, v]) => `<li class="${v ? 'on' : ''}">${ART.icon(v ? 'check' : 'bolt')} ${esc(k)}<span class="sr">${v ? ' found' : ' not yet'}</span></li>`).join(''); return n; };
    let timer; t.addEventListener('input', () => { look(); clearTimeout(timer); timer = setTimeout(() => { st().drafts[w.id] = t.value.slice(0, 5000); EN.save(); }, 300); });
    $$('[data-b]').forEach((b) => b.addEventListener('click', () => { const p = t.selectionStart, a = t.value.slice(0, p), s = a && !/\s$/.test(a) ? ' ' : ''; t.value = a + s + b.textContent + ' ' + t.value.slice(p).replace(/^\s/, ''); t.focus(); t.selectionStart = t.selectionEnd = p + s.length + b.textContent.length + 1; t.dispatchEvent(new Event('input')); }));
    $('[data-m]').addEventListener('click', (e) => { const n = look(), key = 'wr:' + w.id, d = EN.today(now()); $('.model').hidden = false; e.target.hidden = true; if (n >= w.min && !d.ids.includes(key)) { d.ids.push(key); planDone('write'); EN.gain(30, now()); EN.finish('write', { right: 0, total: 0 }, now()); SND.play('xp'); head(true); } $('.model').scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); });
    look();
  }

  function mistakes() {
    const all = EN.mistakes().sort((a, b) => a.done - b.done || a.due - b.due), open = all.filter((m) => !m.done), t = now(), d = open.filter((m) => m.due <= t);
    const when = (m) => { if (m.done) return 'Repaired for good'; const x = m.due - t; if (x <= 0) return 'Ready to repair'; const n = Math.ceil(x / 60000); return 'Comes back in ' + (n < 60 ? `${n} min` : n < 1440 ? `${Math.round(n / 60)} h` : `${Math.round(n / 1440)} days`); };
    const groups = {}; open.forEach((m) => { groups[m.mis] = (groups[m.mis] || 0) + 1; });
    view.innerHTML = `<div class="sec-h"><h1>My mistakes</h1><p>Each one comes back as a different question: after 10 minutes, 8 hours, 2 days, then 5 days.</p></div>${all.length ? `<div class="btns">${open.length ? `<button type="button" class="btn main" data-run="review">${d.length ? `Repair ${Math.min(10, d.length)} now` : `Review ${Math.min(10, open.length)} early`}</button>` : ''}</div>
      ${open.length ? `<h2>What they tell you</h2><ul class="tells">${Object.keys(groups).sort((a, b) => groups[b] - groups[a]).filter((k) => S.mis[k]).map((k) => `<li><details><summary>${esc(S.mis[k].n)} <b>× ${groups[k]}</b></summary><p>${esc(S.mis[k].x.en)}</p>${help(S.mis[k].x)}</details></li>`).join('')}</ul>` : ''}
      <h2>The collection</h2><ul class="mks">${all.map((m) => { const e = EN.get(m.ex); return `<li class="${m.done ? 'done' : ''}"><p class="kick">${esc(info(m.c).title)} · ${when(m)}</p><p class="mq">${md(e.q)}</p><p class="no">${esc(m.given || '(empty)')}</p><p class="yes">${esc(EX.answer(e)).replace(/\n/g, '<br>')}</p>${m.done ? '' : `<button type="button" class="link" data-run="m:${esc(m.key)}">Try a different question</button>`}</li>`; }).join('')}</ul>` : `<div class="mid">${ART.bleu('calm')}<p>Nothing here yet. When you make a mistake, it will wait for you here with its explanation.</p><a class="btn main" href="#/">Go to the journey</a></div>`}`;
  }

  function me() {
    const s = st();
    view.innerHTML = `<div class="sec-h"><h1>My progress</h1></div><dl class="score left"><div><dt>XP</dt><dd>${s.xp}</dd></div><div><dt>Today</dt><dd>+${EN.today(now()).xp}</dd></div><div><dt>Day streak</dt><dd>${EN.streakNow(now())}</dd></div><div><dt>Best streak</dt><dd>${s.streak.best}</dd></div><div><dt>Verbs used</dt><dd>${Object.values(s.verbs).filter((l) => l >= 2).length}/${VERBS.length}</dd></div></dl>
      <h2>What you know</h2><ul class="rows">${S.outline.map((o) => { const x = EN.status(o.id); return `<li><a href="#/c/${o.id}">${esc(o.title)}</a>${bar(x.pct)}${chip(x)}</li>`; }).join('')}</ul><p class="tip">Mastered means: at least 5 different questions right, including a new situation, 80 % of your last answers, and no repeated confusion.</p>
      <h2>Achievements</h2><ul class="badges">${EN.ACH.map((a) => `<li class="${s.ach[a.id] ? 'on' : ''}">${ART.icon(s.ach[a.id] ? 'star' : 'lock')}<span><b>${esc(a.n)}</b><small>${esc(a.d)}</small></span></li>`).join('')}</ul>
      <h2>Settings</h2><div class="sets"><label><input type="checkbox" id="s-sound"${s.set.sound ? ' checked' : ''}> Sound effects</label><label>Volume <input type="range" id="s-vol" min="0" max="100" step="5" value="${Math.round(s.set.vol * 100)}"></label><label><input type="checkbox" id="s-hearts"${s.set.hearts ? ' checked' : ''}> Three hearts in the final challenge</label><label>Help and translations in <select id="s-help"><option value="fr"${s.set.help === 'fr' ? ' selected' : ''}>Français</option><option value="ar"${s.set.help === 'ar' ? ' selected' : ''}>العربية</option></select></label></div>${SND.canSpeak ? '' : '<p class="tip">This device has no English voice, so listening questions are left out.</p>'}`;
    const on = (id, f) => $(id).addEventListener('change', (e) => { f(e.target); EN.save(); head(); });
    on('#s-sound', (x) => { s.set.sound = x.checked; SND.play('good'); }); on('#s-vol', (x) => { s.set.vol = x.value / 100; SND.play('good'); }); on('#s-hearts', (x) => { s.set.hearts = x.checked; }); on('#s-help', (x) => { s.set.help = x.value; });
  }

  const TITLES = { '': 'Journey', c: 'Stage', exam: 'Exam mode', sheet: 'Revision sheet', write: 'Writing', mistakes: 'My mistakes', verbs: 'Phrasal verbs', me: 'My progress' };
  function render(e) {
    const [r, a] = location.hash.replace(/^#\/?/, '').split('/');
    ({ '': home, c: () => concept(a), exam, sheet, write: () => write(a), mistakes, verbs, me }[r] || home)();
    document.title = `${TITLES[r] || 'Journey'} · English | bleuupanda`;
    const tab = { c: '', sheet: 'exam', write: 'exam' }[r]; $$('.en-tabs a').forEach((x) => { if (x.dataset.tab === (tab === undefined ? r : tab)) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    head(); if (e && e.type === 'hashchange') { scrollTo(0, 0); view.focus({ preventScroll: true }); }
  }
  addEventListener('hashchange', (e) => { if (P) { P = null; stage.hidden = true; stage.innerHTML = ''; page.hidden = false; document.body.classList.remove('playing'); } render(e); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-run]'); if (b) { SND.play('tap'); return run(b.dataset.run, b.dataset.from); }
    const v = e.target.closest('[data-speak]'); if (v) SND.say(EN.fillGap(EN.verbById[v.dataset.speak]));
  });
  document.addEventListener('keydown', (e) => {
    if (!P || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') return quit();
    if (/^[1-9]$/.test(e.key) && P.keys && e.target.tagName !== 'INPUT') P.keys(Number(e.key));
    if (e.key === 'Enter' && P.enter && !e.target.closest('summary, [data-go], [data-say], [data-x], .tile, .turn, .word, .pair, .bucket, .ear')) { e.preventDefault(); P.enter(); }
  });
  $('#sound').addEventListener('click', () => { st().set.sound = !st().set.sound; EN.save(); head(); SND.play('good'); });
  window.EN_APP = { run, render, get player() { return P; } };
  if (window.BleuHub) window.BleuHub.mountSwitcher($('.site-header .nav'), { base: '../', lang: 'en', current: 'english' });
  render();
  document.fonts && document.fonts.ready.then(() => road());
})();
