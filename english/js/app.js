/* English · pages and player. Routes: #/ the lab, #/c/<id> stage, #/exam, #/sheet, #/mistakes, #/verbs, #/me, #/write/<id>.
   Learning-engine sessions (learn/engine.js) use the same player with the activities of activities.js.
   Sessions run in a full-screen player; every answer is saved at once, so leaving never loses progress. */
(function () {
  'use strict';
  const S = window.SUITES, EN = window.EN, EX = window.EN_EX, SND = window.EN_SOUND, ART = window.EN_ART, DIA = window.EN_DIA, VERBS = window.EN_VERBS;
  const { esc, md, h, plain } = EX, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const view = $('#view'), stage = $('#player'), page = $('#page');
  const now = () => Date.now(), st = () => EN.state, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const info = (id) => S.outline.find((o) => o.id === id), discOf = (id) => S.disc[id] || S.disc.pv;
  /* Colour means the kind of knowledge: 1 grammar, 2 ideas, 3 conversation, 4 phrasal verbs. */
  const FAMILY = { passive: 1, usedto: 1, gifts: 2, youth: 2, women: 2, complaints: 3, apologies: 3, pv1: 4, pv2: 4, pv3: 4 };
  S.outline.forEach((o) => { o.hue = FAMILY[o.id]; });
  const LEARN = window.LEARN, MOD = window.EN_MOD, X = window.EN_METH, GOALS = window.BP_ENGINE.GOALS, METHODS = window.BP_METHODS;
  const model = (id) => LEARN.model(id, now()), chip = (id) => { const m = model(id); return `<span class="chip chip-${m.k}">${m.label}</span>`; };
  const inDays = (t) => { const n = Math.round((t - now()) / 864e5); return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`; };
  const errors = (l) => (l.length ? `<ul class="errs">${l.map((x) => `<li><b>${esc(x.found)}</b> <span>${esc(x.name)}</span><p>${esc(x.fix)}</p></li>`).join('')}</ul>` : '');
  const help = (x) => { const l = EX.helpLang(); return `<p class="help" lang="${l}" dir="auto">${esc(x[l])}</p>`; };

  const GRAMMAR = ['passive', 'usedto', 'youth'];   // diagrams small enough to appear during a session

  /* ───── Header counters ───── */
  function head(pop) {
    const s = st(); $('#xp').textContent = s.xp; $('#streak').textContent = EN.streakNow(now());
    const n = EN.mistakes().filter((m) => !m.done).length, b = $('#mk-count'); b.hidden = !n; b.textContent = n;
    const snd = $('#sound'); snd.innerHTML = ART.icon(s.set.sound ? 'sound' : 'mute'); snd.setAttribute('aria-pressed', String(s.set.sound)); snd.setAttribute('aria-label', s.set.sound ? 'Mute sounds' : 'Turn sounds on');
    $('#storage-warning').hidden = !EN.blocked;
    if (pop) { const c = $('.log'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  }
  function sparkle() {
    if (calm()) return;
    const box = h('<div class="sparkles" aria-hidden="true"></div>');
    for (let i = 0; i < 16; i++) box.append(h(`<i style="left:${(i * 37 + 8) % 100}%;top:${(i * 23 + 6) % 80}%;--d:${(i % 8) * 0.11}s;--z:${14 + (i % 4) * 10}px">${ART.spark}</i>`));
    document.body.append(box); setTimeout(() => box.remove(), 2400);
  }

  /* ───── Mastery map: one pixel per question, lit when it has been answered correctly ───── */
  function pixels(id) {
    const c = EN.concept(id), open = new Set(EN.mistakes().filter((m) => !m.done && m.c === id).map((m) => m.key));
    if (EN.isPv(id)) return VERBS.filter((v) => v.g === id).map((v) => ({ on: st().verbs[v.id] || 0, bad: open.has('pv:' + v.id) }));
    return S.ex.filter((e) => e.c === id).map((e) => ({ on: c.right[e.id] ? 3 : 0, bad: open.has(e.id) }));
  }
  const lit = () => S.outline.reduce((n, o) => n + pixels(o.id).filter((x) => x.on).length, 0);
  const strip = (id) => { const l = pixels(id), n = l.filter((x) => x.on).length, b = l.filter((x) => x.bad).length; return `<span class="px" role="img" aria-label="${n} of ${l.length} answered correctly${b ? `, ${b} to repair` : ''}">${l.map((x) => `<i class="v${x.on}${x.bad ? ' bad' : ''}"></i>`).join('')}</span>`; };
  const mapRows = (ids) => `<ul class="map">${ids.map((id) => { const o = info(id); return `<li class="hue-${o.hue}"><a href="#/c/${id}"><span>${esc(o.title)}</span>${strip(id)}</a></li>`; }).join('')}</ul>`;

  /* ───── Rule card, used on stage pages, in the player and on the revision sheet ───── */
  const ruleTable = (d) => `<table class="rule">${d.table.map((r) => `<tr><th scope="row">${md(r[0])}</th><td>${md(r[1])}</td><td class="tagc">${esc(r[2])}</td></tr>`).join('')}</table>`;
  const listsOf = (id) => (S.lists[id] || []).map(([t, l]) => `<section class="phr"><h3>${esc(t)}</h3><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('');

  /* ───── Player ───── */
  let P = null, back = null;
  function start(kind, title, queue, opt) {
    if (!queue.length) return;
    back = document.activeElement;
    P = Object.assign({ kind, title, queue, i: 0, right: 0, total: 0, xp: 0, retries: 0, used: new Set(), hearts: 3, hearted: false, scored: true, miss: {}, by: {}, marks: {}, run: 0, mem: {}, guess: {}, saw: {}, trim: {}, say: '', lit0: lit() }, opt);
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

  /* The worksheet: a title line with one small square per step, the question, a note that opens under it. */
  function frame(html, foot) {
    const n = P.queue.length, it = P.queue[P.i], meth = P.learn && it && METHODS[it.m]; P.keys = P.enter = null;
    if (meth) html = `<div class="meth">${ART.method(it.m, it.c && EN.isPv(it.c))}<p><b>${meth.name}</b>${it.why ? ` ${esc(it.why)}` : ''}</p></div>${P.say ? `<p class="tip adapt">${esc(P.say)}</p>` : ''}${html}`; P.say = '';
    stage.innerHTML = `<div class="top"><p><b>${esc(P.title)}</b> <span>${P.i < n ? `${P.i + 1} of ${n}` : ''}</span></p>${P.hearted ? `<span class="hearts" role="img" aria-label="${P.hearts} sparks left">${[0, 1, 2].map((k) => `<b class="${k < P.hearts ? '' : 'lost'}">${ART.spark}</b>`).join('')}</span>` : ''}<button type="button" class="link" data-x>Save and leave</button><span class="steps" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${P.i}">${P.queue.map((q, k) => `<i class="${k === P.i ? 'now' : P.marks[k] || ''}"></i>`).join('')}</span></div><div class="scene hue-${P.hue || 1}"><div class="card-in">${html}</div><div class="note" role="status"></div><div class="foot">${foot || ''}</div></div>`;
    $('[data-x]', stage).addEventListener('click', () => quit());
    window.scrollTo(0, 0);
  }
  const mark = (v) => { P.marks[P.i] = v; const i = $$('.steps i', stage)[P.i]; if (i) i.classList.add(v); };
  const foot = (label, cls) => `<div class="foot-in"><button type="button" class="btn main ${cls || ''}" data-go>${label}</button></div>`;
  function next() { if (!P.marks[P.i]) P.marks[P.i] = 'seen'; P.i += 1; adapt(); step(); }
  /* The session reacts to the answers: shorter when it is easy, another picture when it is not clear. */
  function adapt() {
    const it = P.queue[P.i]; if (!P.learn || !it) return;
    const c = it.c || (it.id && (EN.get(it.id) || {}).c), b = P.by[c] || [0, 0], mem = P.mem[c];
    if (it.type === 'visual' && !it.again && mem >= 0.75) { P.queue.splice(P.i, 1); P.say = 'You remembered it well, so I skipped the picture.'; return adapt(); }
    const again = (why) => { P.saw[c] = 1; P.queue.splice(P.i, 0, { type: 'visual', c, again: 1, m: 'visual', why }); };
    if (c && !P.saw[c] && it.type !== 'visual' && it.type !== 'disc') {
      if (mem < 0.5) return again('little came back from memory, so look at it another way');
      if (it.m === 'transfer' && b[1] >= 3 && b[0] / b[1] < 0.5) return again('the practice was difficult, so look again before a new situation');
    }
    const same = P.queue.slice(P.i).filter((q) => q.m === 'practice' && q.id && !q.retry && (EN.get(q.id) || {}).c === c);
    if (it.m === 'practice' && it.id && !it.retry && !P.trim[c] && b[1] >= 3 && b[0] === b[1] && same.length > 1 && EN.get(it.id).l < 3) { P.trim[c] = 1; P.queue.splice(P.i, 1); P.say = 'All correct so far, so I removed an easy question.'; }
  }
  function keep() { LEARN.data.open = P.i ? { plan: P.learn, title: P.title, queue: P.queue, i: P.i, right: P.right, total: P.total, xp: P.xp, by: P.by, mem: P.mem, guess: P.guess, marks: P.marks, saw: P.saw, at: now() } : null; LEARN.save(); }
  function step() {
    const it = P.queue[P.i];
    if (!it) return done();
    P.hue = (info(it.c || (it.id && (EN.get(it.id) || {}).c)) || {}).hue || P.hue;
    if (P.learn) keep(); if (it.type === 'visual' && it.c) P.saw[it.c] = 1;
    (ACT.steps[it.type] || { disc: stepDisc, contrast: stepContrast, text: stepText, ex: stepEx }[it.type])(it);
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
      const xp = EN.discovered(it.c, clean, now()), idea = P.guess[it.c]; P.xp += xp; if (xp) { SND.play('xp'); head(true); }
      frame(`<p class="kick">Your rule, confirmed${xp ? ` · +${xp} XP` : ''}</p><div class="found-it">${ART.learn('bleupanda_discovering', 'lp-side')}<div class="rulebox"><p>${esc(d.say.en)}</p>${help(d.say)}${ruleTable(d)}</div></div>${idea ? `<p class="tip">Your first idea was “${esc(idea[0])}”. ${idea[1] ? 'The examples confirm it.' : 'The examples say something else, and now you know why.'}</p>` : ''}<div class="demo-slot"></div>`, foot('Try it in a new context'));
      if (GRAMMAR.includes(it.c)) $('.demo-slot', stage).append(DIA.get(it.c));
      const g = $('[data-go]', stage); g.addEventListener('click', next); g.focus({ preventScroll: true });
    }
  }

  /* When the same confusion comes back: compare, then look at it another way */
  function stepContrast(it) {
    const m = S.mis[it.mis], d = discOf(it.c);
    frame(`<p class="kick">Let us look at it another way</p><h2 class="q" tabindex="-1">${esc(m.n)}</h2>${m.c ? `<div class="vs">${m.c.map(([a, b]) => `<div><p class="no">${esc(a)}</p><p class="yes">${esc(b)}</p></div>`).join('')}</div>` : ''}<div class="talk">${ART.bleu('kind')}<p>${esc(d.again)}</p></div>${help(m.x)}`, foot('Got it, give me a new one'));
    $('[data-go]', stage).addEventListener('click', next); $('.q', stage).focus({ preventScroll: true });
  }

  const passage = (r) => `<article class="text"><h3>${esc(r.title)}</h3>${r.text.map((p) => `<p>${gloss(r.id, p)}</p>`).join('')}</article>`;
  /* Words with help: tap to see the meaning under the paragraph */
  function gloss(id, p) { const g = X.gloss[id] || {}, ks = Object.keys(g).sort((a, b) => b.length - a.length); return esc(p).replace(new RegExp('\\b(' + ks.join('|') + ')\\b', 'gi'), (w) => `<button type="button" class="gl" data-gl="${id}" data-w="${w.toLowerCase()}" aria-expanded="false">${w}</button>`); }
  function stepText(it) {
    const r = S.readings.find((x) => x.id === it.r);
    frame(`<div class="mag"><div class="pic">${ART.get(r.art)}</div>${passage(r)}</div><p class="tip">Read once for the story and guess the underlined words. Then tap them to check. The text stays available under each question.</p>`, foot('Answer the questions'));
    $('[data-go]', stage).addEventListener('click', next);
  }

  function stepEx(it) {
    const e = EN.get(it.id); if (!e) return next();
    P.used.add(e.id);
    if (it.gate && !it.open) return ACT.gate(it, e, (sure) => { it.open = 1; it.sure = sure; stepEx(it); });
    const r = e.read && S.readings.find((x) => x.id === e.read), c = info(e.c);
    let ready = false, over = false;
    frame(`<p class="kick">${it.open ? 'Now enter your result' : it.retry ? 'New question, same idea' : it.mk ? 'A mistake comes back in a new form' : r ? 'Reading' : esc(c.title)}</p>${r ? `<details class="again"${innerWidth > 900 ? ' open' : ''}><summary>The text</summary>${passage(r)}</details>` : ''}<div class="slot-ex" data-note="exercise/${e.id}/stem" data-note-c="${e.c}"></div>`, foot('Check', 'wait'));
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
      if (it.open) { LEARN.observe(e.c, 'paper'); LEARN.observe(e.c, 'conf', { sure: !!it.sure, ok: res.ok }); }
      if (!res.ok) plan(res, rec);
      SND.play(res.ok ? 'good' : 'bad'); if (rec.xp) head(true); else head();
      feedback(res, rec);
    }
    /* What comes next after a mistake */
    function plan(res, rec) {
      if (it.diag) { if (it.diag !== it.id) P.queue.splice(P.i + 1, 0, { type: 'ex', id: it.diag, retry: true }); return; }
      it.next = 0;
      if (P.hearted) { P.hearts -= 1; const b = $$('.hearts b', stage)[P.hearts]; if (b) b.classList.add('lost'); }
      if (e.read || P.kind === 'boss' || P.kind === 'mixed' || P.retries >= 5) return;
      e.miss = e.vids ? res.vid : res.mis; const ahead = P.queue.slice(P.i + 1).map((q) => q.id).filter(Boolean), used = [...P.used];
      let sib = EN.sibling(e, used.concat(ahead));
      // Nothing fresh left: bring a planned question forward instead of asking it twice.
      if (!sib) { sib = EN.sibling(e, used); const dup = sib ? P.queue.findIndex((q, k) => k > P.i && q.id === sib) : -1; if (dup > 0) P.queue.splice(dup, 1); }
      delete e.miss; if (!sib) return;
      P.retries += 1; const at = Math.min(P.i + 3, P.queue.length), key = it.mk || (e.verb ? 'pv:' + e.verb : e.id), add = [{ type: 'ex', id: sib, retry: true, mk: key }];
      const mis = res.mis || e.tag; if (rec.repeated && !P.miss[mis] && S.mis[mis]) { P.miss[mis] = 1; add.unshift({ type: 'contrast', mis, c: e.c }); }
      if (P.learn) add.forEach((a) => { a.m = 'practice'; a.why = 'after your mistake'; }); P.queue.splice(at, 0, ...add); it.next = at - P.i;
    }
    function feedback(res, rec) {
      const m = S.mis[res.mis || e.tag], right = res.fix || EX.answer(e), other = res.other && EN.verbByName[res.other], dia = GRAMMAR.includes(e.c) ? DIA.structure(EX.answer(e)) : '';
      P.run = res.ok ? P.run + 1 : 0; mark(res.ok ? 'ok' : 'no');
      // Bleu shows up when there is something to say, not after every answer.
      const says = rec.fixed ? 'You repaired an old mistake. It will come back once more, later, to be sure.' : !res.ok ? (rec.repeated ? 'This confusion came back. Let us compare the two forms next.' : it.diag ? 'Good to know. This is what the diagnostic is for.' : '') : P.run === 3 ? 'Three in a row. You are reading the pattern now.' : P.run === 7 ? 'Seven in a row. Time for harder questions?' : '';
      const f = $('.foot', stage), n = $('.note', stage); f.className = 'foot'; n.className = 'note open ' + (res.ok ? 'ok' : 'no'); n.dataset.note = `exercise/${e.id}/${res.ok ? 'correction' : 'mistake'}`; n.dataset.noteC = e.c;
      n.innerHTML = `<h3>${res.ok ? 'Correct' : esc(m.n)}${rec.xp ? ` <span class="plus">+${rec.xp} XP</span>` : ''}</h3>${res.ok && res.note ? `<p><b>${esc(res.note)}</b> Model answer:</p>${dia ? '' : `<p class="right">${esc(right)}</p>`}` : ''}
        ${dia ? `<div class="dia-in">${dia}</div>` : res.ok || plain(e.why).includes(right) ? '' : `<p class="right">${esc(right).replace(/\n/g, '<br>')}</p>`}${!res.ok && other ? `<p><b>${esc(other.v)}</b> means “${esc(other.m)}”.</p>` : ''}<p>${md(e.why)}</p>
        ${res.ok ? '' : e.verb ? help(EN.verbById[e.verb]) : `<details><summary>Why people mix this up</summary><p>${esc(m.x.en)}</p>${help(m.x)}</details>`}
        ${res.ok || it.diag || P.kind === 'boss' ? '' : `<div class="cause"><p>What happened?</p><div class="seg">${CAUSES.filter((x) => x[0] !== 'mix' || m.c).map(([k, t]) => `<button type="button" data-cause="${k}" aria-pressed="false">${t}</button>`).join('')}</div><p class="tip" aria-live="polite">${it.next ? `Next: a different question on “${esc(m.n)}”${it.next > 1 ? `, in ${it.next} steps` : ''}.` : 'It is saved in your mistakes and will come back as a new question.'}</p></div>`}
        ${says ? `<div class="says">${ART.bleu(res.ok ? 'happy' : 'kind')}<p>${says}</p></div>` : ''}`;
      f.innerHTML = `<div class="foot-in">${SND.canSpeak && !['match', 'sort', 'order'].includes(e.t) ? `<button type="button" class="link" data-say>${ART.icon('sound')} Hear it</button>` : ''}<button type="button" class="btn main" data-go>Continue</button></div>`;
      /* The answer alone does not show the reason, so the student is asked. It changes what comes next. */
      $$('[data-cause]', n).forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.cause, line = CAUSES.find((x) => x[0] === k)[2], mis = res.mis || e.tag, mk = st().mistakes[it.mk || (e.verb ? 'pv:' + e.verb : e.id)];
        $$('[data-cause]', n).forEach((x) => { x.disabled = true; x.setAttribute('aria-pressed', String(x === b)); }); LEARN.observe(e.c, 'cause', k); if (mk) { mk.why = k; EN.save(); }
        if (k === 'mix' && !P.miss[mis]) { P.miss[mis] = 1; P.queue.splice(P.i + 1, 0, { type: 'contrast', mis, c: e.c, m: 'compare', why: 'you mixed up two forms' }); }
        if (k === 'guess' && !P.saw[e.c]) { P.saw[e.c] = 1; P.queue.splice(P.i + 1, 0, { type: 'visual', c: e.c, again: 1, m: 'visual', why: 'you were guessing' }); }
        $('.cause .tip', n).textContent = line; $('[data-go]', f).focus({ preventScroll: true });
      }));
      const say = $('[data-say]', f); if (say) say.addEventListener('click', () => SND.say(e.t === 'mc' && e.q.includes('___') && !e.verb ? plain(e.q).split('→').pop().replace('___', e.a) : e.verb ? EN.fillGap(EN.verbById[e.verb]) : EX.answer(e)));
      const g = $('[data-go]', f); g.addEventListener('click', () => { if (P.hearted && P.hearts <= 0) noHearts(); else next(); }); g.focus({ preventScroll: true });
      if (P.hearted && P.hearts <= 0) P.enter = noHearts;
      const end = f.getBoundingClientRect().bottom - innerHeight, top = n.getBoundingClientRect().bottom - f.getBoundingClientRect().top;
      if (Math.max(end, top) > 0) scrollBy({ top: Math.max(end, top) + 12, behavior: calm() ? 'auto' : 'smooth' });
    }
  }
  const CAUSES = [['guess', 'I guessed', 'Then let us look at how it works first.'], ['mix', 'I mixed up two forms', 'Next: the two forms side by side.'], ['read', 'I misread it', 'Then the idea is probably fine. Next time, say the sentence in your head before you choose.'], ['slip', 'I knew it, a slip', 'It will come back once as a new question, to be sure.']];
  const ACT = window.EN_ACT({ stage, frame, foot, next: () => next(), now, help, info, discOf, mark: (v) => mark(v), head, errors, player: () => P, score: (c, ok, xp) => { P.total += 1; if (ok) P.right += 1; const b = P.by[c] || (P.by[c] = [0, 0]); b[1] += 1; if (ok) b[0] += 1; P.xp += xp; mark(ok ? 'ok' : 'no'); head(!!xp); } });
  function noHearts() {
    P.enter = null;
    frame(`<div class="mid">${ART.learn('bleupanda_encouraging', 'pose')}<h2 class="q" tabindex="-1">Three sparks used</h2><p>You answered ${P.right} of ${P.total} correctly so far. Nothing is locked: finish the challenge as practice, or start a new one later.</p></div>`, `<div class="foot-in"><button type="button" class="btn ghost" data-stop>Stop here</button><button type="button" class="btn main" data-go>Continue as practice</button></div>`);
    P.hearted = false; P.scored = false;
    $('[data-go]', stage).addEventListener('click', next); $('[data-stop]', stage).addEventListener('click', () => { P.i = P.queue.length; done(); });
  }

  function done() {
    if (P.go in PARTS && P.total >= 3) planDone(P.go);
    const kind = P.kind === 'boss' && !P.scored ? 'practice' : P.kind, total = P.total, right = P.right;
    const topics = [...new Set(Object.keys(P.by).concat(Object.keys(P.mem)))];
    if (P.kind !== 'diag') topics.forEach((c) => { const b = P.by[c], l = []; if (b && b[1] >= 2) l.push(b[0] / b[1]); if (c in P.mem) l.push(P.mem[c]); if (l.length) LEARN.reviewed(c, l.reduce((x, y) => x + y, 0) / l.length, now()); });
    if (P.learn) { LEARN.data.open = null; LEARN.data.sessions += 1; LEARN.save(); }
    const before = P.c ? P.was : '', r = EN.finish(kind, { right, total, c: P.c }, now()); P.xp += r.bonus;
    const s = P.c && EN.status(P.c), won = s && s.k === 'mastered' && before !== 'mastered', pct = total ? Math.round((right / total) * 100) : 0;
    P.enter = null; P.i = P.queue.length;
    const big = won || r.ach.length || (kind === 'boss' && pct >= 80);
    SND.play(r.ach.length ? 'award' : 'stage'); if (big) sparkle();
    const line = P.kind === 'diag' ? 'The lab knows you now. It starts with what is still unclear.' : won ? 'This topic is mastered. You proved it on different kinds of questions.' : pct === 100 ? 'Not a single mistake.' : pct >= 70 ? 'Solid work. Your mistakes will come back in a new form.' : 'You found out what to work on. That is what practice is for.';
    const seen = Object.keys(P.by), gained = lit() - P.lit0, pic = P.kind === 'diag' ? ART.pose('study') : won || (total >= 3 && pct === 100) ? ART.learn('bleupanda_celebrating', 'pose') : pct >= 70 || !total ? ART.pose('wave') : ART.learn('bleupanda_encouraging', 'pose');
    frame(`<div class="end"><div class="end-b">${pic}</div><div><h2 class="q" tabindex="-1">${P.kind === 'diag' ? 'Your starting point' : won ? esc(info(P.c).title) + ': mastered' : esc(P.title)}</h2><p>${line}</p>
      <dl class="score">${total ? `<div><dt>First try</dt><dd>${right}/${total}</dd></div>` : ''}<div><dt>XP</dt><dd>+${P.xp}</dd></div><div><dt>Day streak</dt><dd>${EN.streakNow(now())}</dd></div></dl>
      ${r.ach.map((a) => `<p class="medal">${ART.spark}<span><b>${esc(a.n)}</b> ${esc(a.d)}</span></p>`).join('')}
      ${P.learn ? `<h3>What your answers show</h3><ul class="proofs">${topics.map((c) => { const m = model(c); return `<li><p><b>${esc(info(c).title)}</b> ${chip(c)}</p><p>${esc(m.why)}${m.due ? ` Next review: ${inDays(m.due)}.` : ''}</p></li>`; }).join('')}</ul>` : ''}
      ${seen.length ? `<h3>${gained > 0 ? `${gained} new ${gained === 1 ? 'pixel' : 'pixels'} on your map` : 'Your map'}</h3>${mapRows(seen)}` : ''}</div></div>`,
      `<div class="foot-in"><button type="button" class="btn ghost" data-home>${P.from === 'exam' ? 'Exam mode' : 'Back to the lab'}</button><button type="button" class="btn main" data-go>${P.c && s.k !== 'mastered' ? 'One more round' : P.learn ? 'Plan another session' : 'Next step'}</button></div>`);
    head(true); const g = $('[data-go]', stage), from = P.from, c = P.c, planned = !!P.learn; if (planned) $('[data-home]', stage).hidden = true; g.focus({ preventScroll: true });
    $('[data-home]', stage).addEventListener('click', () => quit(from === 'exam' ? '#/exam' : '#/'));
    g.addEventListener('click', () => { if (planned) { quit('#/'); const p = $('.planner'); if (p) p.scrollIntoView(); } else if (c && s.k !== 'mastered') { again(() => run('c:' + c, from)); } else again(() => run(EN.recommend(now()).go, from)); });
  }
  function again(f) { P = null; if (history.state && history.state.play) history.replaceState(null, ''); f(); }

  /* Every start button goes through here */
  function run(go, from) {
    const L = SND.canSpeak, opt = { from, go };
    MOD.speech = !!L;
    if (go === 'learn' || go.startsWith('p:')) { const p = LEARN.plan(go === 'learn' ? Object.assign({ now: now() }, planSet()) : { concept: go.slice(2), minutes: 20, paper: true, goal: 'weak', now: now() }); return start('learn', p.concept ? info(p.concept).title : GOALS[p.goal].name, LEARN.items(p, now()), Object.assign(opt, { learn: p })); }
    if (go === 'resume') { const o = LEARN.data.open; if (!o) return render(); return start('learn', o.title, o.queue, Object.assign(opt, { learn: o.plan, i: o.i, right: o.right, total: o.total, xp: o.xp, by: o.by || {}, mem: o.mem || {}, guess: o.guess || {}, marks: o.marks || {}, saw: o.saw || {}, used: new Set(o.queue.slice(0, o.i).map((q) => q.id).filter(Boolean)) })); }
    if (go.startsWith('x:')) { const i = Number(go.slice(2)); return start('compare', 'Easy to confuse', [{ type: 'compare', i, c: EN.verbByName[X.compare[i].a].g }], opt); }
    if (go.startsWith('b:')) return start('construct', 'Build it step by step', [{ type: 'construct', c: go.slice(2) }], opt);
    if (go === 'diag') return start('diag', 'Diagnostic', EN.diagSession(), opt);
    if (go === 'review') { const d = EN.due(now()), all = EN.mistakes().filter((m) => !m.done); return start('review', 'Repairing mistakes', EN.reviewSession((d.length ? d : all).sort((a, b) => b.n - a.n).map((m) => m.key)), opt); }
    if (go === 'boss') return start('boss', 'Final challenge', EN.mixed(15, 2, L), Object.assign(opt, { hearts3: true }));
    if (go === 'mixed') return start('mixed', 'Mixed exam-style set', EN.mixed(12, 2, L), opt);
    if (go === 'weak') { const w = EN.weakest().slice(0, 3); return start('weak', 'Weak points', w.flatMap(({ o }) => EN.conceptSession(o.id, { listen: L, n: 4 }).slice(0, 5)), opt); }
    if (go === 'grammar') return start('grammar', 'Grammar', ['passive', 'usedto'].flatMap((c) => EN.conceptSession(c, { listen: L, n: 6 })), opt);
    if (go === 'words') return start('words', 'Key verbs', EN.verbItems(EN.essentials(), 5), opt);
    if (go === 'functions') return start('functions', 'Complaints and apologies', ['complaints', 'apologies'].flatMap((c) => EN.conceptSession(c, { listen: L, n: 5 })), opt);
    if (go.startsWith('r:')) { const r = S.readings.find((x) => x.id === go.slice(2)); return start('reading', r.title, MOD.reading(r.id), opt); }
    if (go.startsWith('m:')) return start('review', 'Repairing a mistake', EN.reviewSession([go.slice(2)]), opt);
    if (go.startsWith('c:')) { const id = go.slice(2); return start('concept', info(id).title, EN.conceptSession(id, { listen: L }), Object.assign(opt, { c: id, was: EN.status(id).k, hue: info(id).hue })); }
  }

  /* ───── Pages ───── */
  function welcome() {
    const s = st(), t = now(), d = EN.due(t).length, last = s.activity[0], away = last ? Math.floor((t - last.at) / 864e5) : 0;
    if (!last) return ['wave', 'Hello, I am Bleu. Show me what you know, and I will prepare the rest.'];
    if (d) return ['study', `${d} of your old mistakes ${d === 1 ? 'is' : 'are'} ready. I rewrote ${d === 1 ? 'it' : 'them'} as new questions.`];
    if (away >= 2) return ['wave', 'Good to see you again. Your map kept everything.'];
    if (S.outline.every((o) => EN.status(o.id).k === 'mastered')) return ['calm', 'The whole map is lit. Only the final challenge is left.'];
    return ['study', last.total && last.right === last.total ? 'Your last session had no mistakes. Let us go further.' : 'I marked what is still unclear. We can start there.'];
  }
  /* ───── Session planner: goal, time and place in; activities with their reasons out ───── */
  const TIMES = [[5, 'Quick recall'], [10, 'Focused learning'], [20, 'Deep practice'], [30, 'Complete session']];
  function planSet() {
    const s = LEARN.data.set, k = S.outline.map((o) => model(o.id).k);
    return { minutes: s.min, paper: s.paper, goal: s.goal || (LEARN.dueTopics(now()).length ? 'review' : k.some((x) => x === 'not' || x === 'reinforce') ? 'weak' : 'new') };
  }
  function planner() {
    const box = $('.planner'), w = planSet(), p = LEARN.plan(Object.assign({ now: now() }, w)), open = LEARN.data.open, groups = [];
    p.steps.forEach((s) => { const t = s.c ? info(s.c).title : METHODS[s.method].name, g = groups[groups.length - 1]; if (g && g.t === t) { g.l.push(s); g.min += s.min; } else groups.push({ t, l: [s], min: s.min, own: !s.c }); });
    const seg = (name, l, on, key) => `<div class="seg" role="radiogroup" aria-label="${name}">${l.map(([v, t]) => `<button type="button" role="radio" aria-checked="${v === on}" data-${key}="${v}">${t}</button>`).join('')}</div>`;
    box.innerHTML = `<div class="sec-h"><h2>Plan a session</h2><p>Say what you want. The lab picks the activities from your answers so far, and shows its reasons.</p></div>
      ${open ? `<p class="resume"><span>You left “${esc(open.title)}” at step ${open.i + 1} of ${open.queue.length}.</span><button type="button" class="btn ghost" data-run="resume">Continue it</button></p>` : ''}
      <div class="plan-in"><div><div class="goals" role="radiogroup" aria-label="Goal">${Object.keys(GOALS).map((g) => `<button type="button" role="radio" aria-checked="${g === w.goal}" data-goal="${g}"><b>${GOALS[g].name}</b><small>${GOALS[g].hint}</small></button>`).join('')}</div><figure class="where">${w.paper ? ART.learn('paper_first_lap_desk') : ART.learn('paper_first_places')}<figcaption>${w.paper ? 'No desk needed: a notebook and something flat are enough.' : 'Any quiet place works: the kitchen, the stairs, the bus stop.'}</figcaption></figure></div>
      <div class="plan-out"><h3>Time: ${TIMES.find((t) => t[0] === w.minutes)[1].toLowerCase()}</h3>${seg('Time', TIMES.map(([n]) => [n, n + ' min']), w.minutes, 'min')}<h3>With</h3>${seg('Place', [[false, 'Screen only'], [true, 'Phone and paper']], w.paper, 'paper')}${w.paper ? `<div class="kit">${ART.learn('paper_first_kit')}<p class="tip">Read the task, put the phone down, solve it on paper, then compare. No long typing.</p></div>` : ''}
      <div aria-live="polite">${p.note ? `<p class="tip">${p.note}</p>` : ''}<ol class="route">${groups.map((g) => `<li><p><b>${esc(g.t)}</b> <span>${Math.max(1, Math.round(g.min))} min</span></p>${g.own ? '' : `<p>${g.l.map((s) => METHODS[s.method].name).join(', ')}</p>`}</li>`).join('')}</ol></div>
      <details><summary>Why these activities?</summary><ul class="whys">${p.steps.map((s) => `<li><b>${METHODS[s.method].name}</b>${s.c ? ` <span>${esc(info(s.c).title)}</span>` : ''}<br>${esc(s.why)}</li>`).join('')}</ul><p class="tip">These are fixed rules, not artificial intelligence. They use your answers, your mistakes, your recall and the time since your last review.</p></details>
      <button type="button" class="btn main" data-run="learn">Start, about ${p.total} min</button></div></div>`;
    const set = (k, v, sel) => { SND.play('tap'); LEARN.data.set[k] = v; if (k !== 'goal') LEARN.data.set.goal = w.goal; LEARN.save(); planner(); $(sel, box).focus({ preventScroll: true }); };
    $$('[data-goal]', box).forEach((b) => b.addEventListener('click', () => set('goal', b.dataset.goal, `[data-goal=${b.dataset.goal}]`)));
    $$('[data-min]', box).forEach((b) => b.addEventListener('click', () => set('min', Number(b.dataset.min), `[data-min="${b.dataset.min}"]`)));
    $$('[data-paper]', box).forEach((b) => b.addEventListener('click', () => set('paper', b.dataset.paper === 'true', `[data-paper="${b.dataset.paper}"]`)));
  }
  function home() {
    const s = st(), rec = EN.recommend(now()), [pose, says] = welcome(), done = S.outline.filter((o) => EN.status(o.id).k === 'mastered').length;
    const weak = EN.weakest().filter((x) => x.s.n && x.s.k !== 'new').slice(0, 3), ms = EN.mistakes().filter((m) => !m.done), total = S.outline.reduce((n, o) => n + pixels(o.id).length, 0);
    const why = (id) => { const k = {}; ms.filter((m) => m.c === id).forEach((m) => { k[m.mis] = (k[m.mis] || 0) + 1; }); const top = Object.keys(k).sort((a, b) => k[b] - k[a])[0]; return top && S.mis[top] ? S.mis[top].n : 'needs more new questions'; };
    const link = (id, cls, body) => { const o = info(id); return `<a class="tile-c hue-${o.hue} ${cls || ''}" href="#/c/${id}">${body}<span class="t"><strong>${esc(o.title)}</strong><span>${esc(o.sub)}</span></span></a>`; };
    view.innerHTML = `<section class="desk"><div class="desk-t"><h1>${esc(rec.title.replace(' · ', ': '))}</h1><p>${esc(rec.text)}</p><div class="btns"><button type="button" class="btn main" data-run="${rec.go}">${rec.go === 'diag' ? 'Start the diagnostic' : 'Start'}</button><a class="link" href="#/exam">I have an exam soon</a></div></div><figure class="desk-b">${ART.pose(pose)}<figcaption>${esc(says)}</figcaption></figure></section>
      <section class="planner"></section>
      <div class="over"><section class="mapbox"><div class="sec-h"><h2>Mastery map</h2><p>Each pixel is one question or one verb. It lights up when you get it right. ${lit()} of ${total} lit, ${done} of ${S.outline.length} topics mastered.</p></div>${mapRows(S.outline.map((o) => o.id))}<p class="legend"><span><i class="v3"></i> known</span><span><i class="v1"></i> recognised</span><span><i class="bad"></i> to repair</span></p></section>
      <section class="weak"><h2>Weak points</h2>${weak.length ? `<ol>${weak.map((x) => `<li><a href="#/c/${x.o.id}">${esc(x.o.title)}</a><span>${esc(why(x.o.id))}</span></li>`).join('')}</ol><button type="button" class="btn ghost" data-run="weak">Work on these</button>` : `<p>${s.diag ? 'Nothing unclear right now.' : 'Unknown for now. The diagnostic finds them in about 5 minutes.'}</p>`}
        <h3>Your mistakes</h3><p>${ms.length ? `${ms.length} waiting, ${EN.due(now()).length} ready now.` : 'None waiting.'}</p>${ms.length ? '<a class="link" href="#/mistakes">Open the collection</a>' : ''}</section></div>
      <section class="col-g"><div class="sec-h"><h2>Sentence mechanics</h2><p>Two structures. Tap the diagrams and watch what changes.</p></div><div class="two"><div class="mech hue-1"><div data-dia="passive"></div>${link('passive', 'row', '')}</div><div class="mech hue-1"><div data-dia="usedto"></div>${link('usedto', 'row', '')}</div></div></section>
      <section class="col-u"><div class="sec-h"><h2>Ideas to discuss</h2><p>The themes of Units 3 and 4, with two texts to read.</p></div><div class="mosaic">${link('women', 'big', ART.get('scales'))}${link('gifts', '', ART.get('gift'))}${link('youth', '', ART.get('megaphone'))}</div></section>
      <section class="col-f"><div class="sec-h"><h2>Conversations</h2><p>The right phrase, for the right person.</p></div><div class="talks"><a class="hue-3 say-a" href="#/c/complaints">${ART.get('cup')}<span><q>I’m not satisfied with the way you …</q><strong>Complaints</strong></span></a><a class="hue-3 say-b" href="#/c/apologies"><span><q>I can’t tell you how sorry I am.</q><strong>${esc(info('apologies').title)}</strong></span>${ART.get('flower')}</a></div></section>
      <section class="col-v hue-4"><div class="sec-h"><h2>Phrasal verbs, by their small word</h2><p>The ${VERBS.length} verbs of your class sheet. The bigger the word, the more verbs it makes.</p></div><div data-parts></div><p class="btns">${['pv1', 'pv2', 'pv3'].map((id) => `<a class="btn ghost" href="#/c/${id}">${esc(info(id).title.split('· ').pop())}</a>`).join('')}</p></section>
      <div class="over last"><section class="shelf"><h2>Revision shelf</h2><ul>${[['#/sheet', 'book', 'Revision sheet', 'every rule on one page'], ['#/exam', 'clock', 'Exam mode', 'a plan for 20, 45 or 90 minutes'], ['#/write/wr1', 'pencil', 'Writing desk', 'three tasks with models']].map(([u, a, t, x]) => `<li><a href="${u}">${ART.get(a)}<span><strong>${t}</strong><small>${x}</small></span></a></li>`).join('')}${S.readings.map((x) => `<li><button type="button" data-run="r:${x.id}">${ART.get(x.art === 'scales' ? 'scales' : x.art)}<span><strong>${esc(x.title)}</strong><small>reading, 5 questions</small></span></button></li>`).join('')}</ul></section>
      <section class="obs">${ART.get('trophy')}<h2>Final challenge</h2><p>15 mixed questions from the whole notebook.${s.boss.n ? ` Your best: ${s.boss.best} %.` : ''}</p><button type="button" class="btn main" data-run="boss">Enter the observatory</button></section></div>`;
    $$('[data-dia]').forEach((x) => x.append(DIA.get(x.dataset.dia))); $('[data-parts]').append(DIA.particles(verbCard, '', 8)); planner();
  }

  function concept(id) {
    const o = info(id); if (!o) return home();
    const s = EN.status(id), d = discOf(id), pv = EN.isPv(id), found = EN.concept(id).found;
    const vs = pv ? VERBS.filter((v) => v.g === id) : [], known = vs.filter((v) => (st().verbs[v.id] || 0) >= 2).length, r = S.readings.filter((x) => x.c === id);
    const whole = ['women', 'complaints', 'apologies'].includes(id);   // their diagram already holds every phrase
    view.innerHTML = `<p class="crumb"><a href="#/">${ART.icon('back')} The lab</a></p><section class="stagehead hue-${o.hue}"><div class="st-t"><h1>${esc(o.title.replace(' · ', ': '))}</h1><p>${esc(d.hook)}</p><div class="meter">${strip(id)}${chip(id)}</div>${s.n ? `<p>${esc(model(id).why)}</p>` : ''}${pv ? `<p>${known} of ${vs.length} verbs used correctly in a sentence.</p>` : ''}
      <div class="btns"><button type="button" class="btn main" data-run="c:${id}">${s.n ? 'Practise' : 'Discover the rule'}</button><button type="button" class="btn ghost" data-run="p:${id}">With paper, 20 min</button>${r.map((x) => `<button type="button" class="link" data-run="r:${x.id}">Read: ${esc(x.title)}</button>`).join('')}</div></div><div class="pic">${ART.get(o.art)}</div></section>
      <details class="fold hue-${o.hue}"${found || s.n ? ' open' : ''}><summary>The explanation</summary><div class="exp" data-note="concept/${id}/rule"><div class="rulebox"><p>${esc(d.say.en)}</p>${help(d.say)}${ruleTable(d)}</div><details class="other"><summary>Explain it another way</summary><p>${esc(d.again)}</p></details></div></details>
      <details class="fold hue-${o.hue}"${found || s.n || pv ? ' open' : ''}><summary>${pv ? `The ${vs.length} verbs, by their small word` : whole ? 'The phrases of your notebook' : 'See how it works'}</summary><div class="demo-slot"></div></details>
      ${pv || whole ? '' : `<details class="fold"${found || s.n ? ' open' : ''}><summary>From your notebook</summary><div class="lists">${listsOf(id) || '<p>The rule above contains everything from this lesson.</p>'}</div></details>`}`;
    $('.demo-slot', view).append(pv ? DIA.particles(verbCard, id) : DIA.get(id));
  }

  function verbCard(v) {
    const l = EX.helpLang(), k = st().verbs[v.id] || 0;
    return `<li><details class="verb"><summary><b>${esc(v.v)}</b><span class="dots" role="img" aria-label="${['not practised', 'recognised', 'used in a sentence', 'written from memory'][k]}">${[1, 2, 3].map((n) => `<i class="${k >= n ? 'on' : ''}"></i>`).join('')}</span></summary><p>${esc(v.m)}</p><p class="help" lang="${l}" dir="auto">${esc(v[l])}</p><p class="quote">${md(EN.fillGap(v))}</p>${SND.canSpeak ? `<button type="button" class="link" data-speak="${v.id}">${ART.icon('sound')} Listen</button>` : ''}</details></li>`;
  }
  function verbs() {
    view.innerHTML = `<div class="sec-h"><h1>Phrasal verbs</h1><p>The ${VERBS.length} verbs of your class sheet. Guess first, then open.</p></div><div class="tools"><label class="sr" for="vq">Search a verb or a meaning</label><input id="vq" class="typed" type="search" placeholder="Search a verb or a meaning"><div class="seg" role="radiogroup" aria-label="Filter">${[['all', 'All'], ['key', 'Key verbs'], ['new', 'To learn'], ['pv1', 'Everyday'], ['pv2', 'People'], ['pv3', 'Problems']].map(([k, t], i) => `<button type="button" role="radio" aria-checked="${!i}" data-f="${k}">${t}</button>`).join('')}</div></div><details class="fold hue-4"><summary>Easy to confuse</summary><p class="btns">${X.compare.map((x, i) => `<button type="button" class="btn ghost" data-run="x:${i}">${esc(x.a)} / ${esc(x.b)}</button>`).join('')}</p></details><p class="tip" id="vn" role="status"></p><ul class="verbs" id="vl"></ul>`;
    let f = 'all';
    const draw = () => { const q = $('#vq').value.trim().toLowerCase(), l = VERBS.filter((v) => (f === 'all' || (f === 'key' ? v.page : f === 'new' ? (st().verbs[v.id] || 0) < 2 : v.g === f)) && (!q || [v.v, v.m, v.fr, v.ar].some((x) => x.toLowerCase().includes(q)))); $('#vl').innerHTML = l.map(verbCard).join(''); $('#vn').textContent = f === 'key' ? `${l.length} verbs that have a page number on your sheet.` : `${l.length} verbs`; };
    $('#vq').addEventListener('input', draw); $$('[data-f]').forEach((b) => b.addEventListener('click', () => { f = b.dataset.f; $$('[data-f]').forEach((x) => x.setAttribute('aria-checked', String(x === b))); draw(); })); draw();
  }

  /* ───── Exam mode ───── */
  const HREF = { sheet: '#/sheet', write: '#/write/wr1', paper: '#/exam/paper' };
  const PLANS = { 120: ['paper'], 20: ['diag', 'weak', 'sheet'], 45: ['diag', 'weak', 'grammar', 'words', 'sheet'], 90: ['diag', 'grammar', 'functions', 'words', 'r:rd2', 'write', 'weak', 'boss'] };
  const PARTS = {
    diag: ['lens', 'Diagnostic', 'Find your weak points first', 5], grammar: ['swap', 'Essential grammar', 'The passive and “used to”', 10], words: ['backpack', 'Key verbs', 'Verbs with a page number on your sheet', 6], functions: ['cup', 'Complaints and apologies', 'What to say, when', 8],
    'r:rd1': ['megaphone', 'Reading · Youth', 'The club that changed a street', 7], 'r:rd2': ['scales', 'Reading · Women', 'My grandmother’s notebook', 7], write: ['book', 'Writing', 'A paragraph or an email, with a model', 20], paper: ['clock', 'Full exam on paper', 'Pen, paper, 2 hours, 40 marks', 120], weak: ['puzzle', 'My weak points', 'Three topics that need you most', 8], mixed: ['clock', 'Mixed exam-style set', '12 questions, no limit', 8], boss: ['trophy', 'Final challenge', '15 questions, 3 sparks', 10], sheet: ['book', 'Revision sheet', 'Everything on one page, printable', 5]
  };
  /* The plan belongs to one day. Finished sessions tick themselves. */
  function planDone(k) {
    const p = st().plan, d = EN.today(now()).d; if (p.d !== d) { p.d = d; p.done = []; }
    p.done = p.done || []; if (k && !p.done.includes(k)) { p.done.push(k); EN.save(); } return p.done;
  }
  function exam() {
    const t = st().plan.t || 45, d = EN.today(now()).d, ok = planDone(), left = EN.weakest().slice(0, 3), sat = PAPER.open;
    const card = (k) => { const p = PARTS[k], tag = HREF[k] ? `a href="${HREF[k]}"` : `button type="button" data-run="${k}" data-from="exam"`; return `<li><${tag} class="part">${ART.get(p[0])}<span><strong>${p[1]}</strong><small>${p[2]}</small></span><em>${p[3]} min</em></${tag.split(' ')[0]}></li>`; };
    view.innerHTML = `<div class="sec-h"><h1>Exam mode</h1><p>Only what your notebook covers: Units 3 and 4, phrasal verbs, complaints, apologies and the passive.</p></div>
      <section class="paper-in"><div><h2>${sat ? 'Your exam is waiting' : 'Sit a full exam on paper'}</h2><p>${sat ? 'You have started a paper exam. Your place is kept.' : 'A complete paper with the three parts of the exam. You write on your own sheet, the clock runs, and the correction comes only after you hand in.'}</p><a class="btn main" href="#/exam/paper">${sat ? 'Go back to it' : 'Choose a paper'}</a></div>${ART.learn('paper_first_solving')}</section>
      <h2>Or revise on the screen</h2><section class="planbox"><h2>How much time do you have?</h2><div class="seg" role="radiogroup" aria-label="Time">${[20, 45, 90, 120].map((n) => `<button type="button" role="radio" aria-checked="${n === t}" data-t="${n}">${n} min</button>`).join('')}</div><ol class="todo">${PLANS[t].map((k) => `<li><label><input type="checkbox" data-k="${k}"${ok.includes(k) ? ' checked' : ''}><span>${PARTS[k][1]} <small>${PARTS[k][3]} min</small></span></label>${HREF[k] ? `<a class="link" href="${HREF[k]}">Open</a>` : `<button type="button" class="link" data-run="${k}" data-from="exam">Start<span class="sr"> ${PARTS[k][1]}</span></button>`}</li>`).join('')}</ol></section>
      <section><h2>Your weak points</h2>${st().diag || left.some((x) => x.s.n) ? `<ul class="rows">${left.map((x) => `<li><a href="#/c/${x.o.id}">${esc(x.o.title)}</a>${chip(x.o.id)}</li>`).join('') || '<li>Everything is mastered.</li>'}</ul>` : '<p>Take the diagnostic and they will appear here.</p>'}</section>
      <section><h2>Choose what to revise</h2><p>Do them in any order. You do not need to finish the topics first.</p><ul class="parts">${Object.keys(PARTS).map(card).join('')}</ul></section>
      <p class="tip">These are practice questions written for bleuupanda from your notes. They are not official exam papers.</p>`;
    $$('[data-t]').forEach((b) => b.addEventListener('click', () => { st().plan.t = Number(b.dataset.t); EN.save(); exam(); $(`[data-t="${b.dataset.t}"]`).focus(); }));
    $$('[data-k]').forEach((b) => b.addEventListener('change', () => { const p = st().plan; p.done = $$('[data-k]').filter((x) => x.checked).map((x) => x.dataset.k); p.d = d; EN.save(); }));
  }
  /* The paper exam: learn/paper-exam.js shows the subject, the clock and the marking scheme. */
  const PAPER = window.BP_PAPER.create({
    papers: S.papers, L: (x) => x, lang: () => 'en', src: '../learn/img/', kit: 'kitE', cls: ['btn main', 'btn ghost'], exit: { href: '#/exam', label: 'Exam mode' },
    pics: { cover: ['paper_first_kit', 1296, 960], report: ['paper_first_solving', 1200, 900], mark: ['paper_first_feedback', 1200, 900], good: ['bleupanda_celebrating', 1024, 1024], low: ['bleupanda_encouraging', 1024, 1024] },
    get: () => st().paper, set: (x) => { st().paper = x; EN.save(); },
    check: (f, v) => { const n = window.EN_GRADE.norm, x = n(v); return !x ? 'empty' : f.a.some((a) => n(a) === x || (f.s && n(f.s + ' ' + a) === x)) ? 'ok' : 'off'; },
    concept: (id) => ({ title: esc(info(id).title), href: '#/c/' + id }),
    // The mark decides when each topic comes back. It never raises the level: only checked questions do.
    done: (r, first) => { if (!first) return; Object.keys(r.by).forEach((c) => { LEARN.observe(c, 'paper'); LEARN.reviewed(c, r.by[c][0] / r.by[c][1], now()); }); planDone('paper'); EN.gain(30, now()); EN.finish('paper', { right: 0, total: 0 }, now()); head(true); }
  });
  function paperExam() { view.innerHTML = '<div id="paper"></div>'; PAPER.mount($('#paper')); }
  function sheet() {
    const g = S.outline.filter((o) => !EN.isPv(o.id));
    view.innerHTML = `<p class="crumb"><a href="#/exam">${ART.icon('back')} Exam mode</a></p><div class="sec-h"><h1>Revision sheet</h1><button type="button" class="btn ghost" data-print>${ART.icon('print')} Print or save as PDF</button></div>
      <div class="sheet">${g.map((o) => `<section class="sh hue-${o.hue}"><h2>${esc(o.title)}</h2><p>${esc(discOf(o.id).say.en)}</p>${ruleTable(discOf(o.id))}${listsOf(o.id)}</section>`).join('')}
      <section class="sh wide"><h2>Corrections to your notes</h2><p>Learn the right-hand column.</p><div class="scroll"><table class="fixes-t"><thead><tr><th>In the notebook</th><th>Correct</th><th>Why</th></tr></thead><tbody>${S.fixes.map((f) => `<tr><td>${esc(f[0])}</td><td><b>${esc(f[1])}</b></td><td>${esc(f[2])}</td></tr>`).join('')}</tbody></table></div></section>
      <section class="sh wide"><h2>The ${VERBS.length} phrasal verbs</h2><dl class="vt">${VERBS.slice().sort((a, b) => a.v.localeCompare(b.v)).map((v) => `<div><dt>${esc(v.v)}${v.page ? ' <i>key</i>' : ''}</dt><dd>${esc(v.m)}</dd></div>`).join('')}</dl></section></div>`;
    $('[data-print]').addEventListener('click', () => print());
  }

  const WRITE_C = { wr1: 'youth', wr2: 'women' };
  function write(id) {
    const w = S.writing.find((x) => x.id === id) || S.writing[0];
    view.innerHTML = `<p class="crumb"><a href="#/exam">${ART.icon('back')} Exam mode</a></p><div class="sec-h"><h1>Writing</h1></div><nav class="seg" aria-label="Writing tasks">${S.writing.map((x) => `<a href="#/write/${x.id}"${x === w ? ' aria-current="page"' : ''}>${esc(x.kind === 'Email' ? 'Email of complaint' : x.id === 'wr1' ? 'Youth' : 'Women')}</a>`).join('')}</nav>
      <section class="wr"><h2>${esc(w.title)}</h2><p>${esc(w.brief)} About ${w.min} to ${w.min + 50} words.</p><details open><summary>A plan</summary><ol>${w.plan.map((p) => `<li>${esc(p)}</li>`).join('')}</ol></details>${X.construct[WRITE_C[w.id]] ? `<button type="button" class="link" data-run="b:${WRITE_C[w.id]}">First, build one sentence step by step</button>` : ''}<p class="tip">Useful blocks: tap one to add it.</p><div class="blocks">${w.blocks.map((b) => `<button type="button" class="tile" data-b>${esc(b)}</button>`).join('')}</div><label class="sr" for="wt">Your text</label><textarea id="wt" rows="10" lang="en" placeholder="Write here. Your text is saved on this device."></textarea><p class="cnt" role="status"></p><ul class="looks"></ul><p class="tip">These checks look at length, key language and a short list of common mistakes. They cannot judge your whole text: compare with the model, or show it to your teacher.</p><div class="found" aria-live="polite"></div><button type="button" class="btn ghost" data-chk>Find common mistakes</button> <button type="button" class="btn ghost" data-onpaper>I wrote it on paper</button> <button type="button" class="btn main" data-m>Compare with a model</button><div class="model" hidden><h3>One possible answer</h3>${w.model.split('\n\n').map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('')}<p class="help-q">Read it once more: which two phrases can you borrow?</p></div></section>`;
    const t = $('#wt'); t.value = st().drafts[w.id] || '';
    const look = () => { const n = (t.value.match(/[A-Za-z’'-]+/g) || []).length, x = t.value.replace(/’/g, "'"); $('.cnt').textContent = `${n} words`; $('.looks').innerHTML = [[`at least ${w.min} words`, n >= w.min]].concat(w.look.map(([k, re]) => [k, new RegExp(re, 'i').test(x)])).map(([k, v]) => `<li class="${v ? 'on' : ''}">${ART.icon(v ? 'check' : 'bolt')} ${esc(k)}<span class="sr">${v ? ' found' : ' not yet'}</span></li>`).join(''); return n; };
    $('[data-chk]').addEventListener('click', () => { const l = MOD.inspect(t.value), k = {}; l.forEach((x) => { k[x.name] = (k[x.name] || 0) + 1; }); $('.found').innerHTML = !t.value.trim() ? '<p class="tip">Write a few sentences first.</p>' : l.length ? `<h3>To check: ${Object.keys(k).map((x) => `${esc(x)} (${k[x]})`).join(', ')}</h3>${errors(l)}` : '<p class="tip">None of the common mistakes I know were found. That does not prove that the text is perfect.</p>'; });
    $('[data-onpaper]').addEventListener('click', (e) => { e.target.hidden = true; $('[data-m]').hidden = true; $('.found').innerHTML = `<h3>Check your paper</h3><ul class="ticks">${[`about ${w.min} words or more`].concat(w.look.map((x) => x[0]), 'every sentence has a subject and a verb').map((x) => `<li><label><input type="checkbox"><span>${esc(x)}</span></label></li>`).join('')}</ul><p class="tip">Underline two phrases of the model that you want to borrow.</p>`; $('.model').hidden = false; });
    let timer; t.addEventListener('input', () => { look(); clearTimeout(timer); timer = setTimeout(() => { st().drafts[w.id] = t.value.slice(0, 5000); EN.save(); }, 300); });
    $$('[data-b]').forEach((b) => b.addEventListener('click', () => { const p = t.selectionStart, a = t.value.slice(0, p), s = a && !/\s$/.test(a) ? ' ' : ''; t.value = a + s + b.textContent + ' ' + t.value.slice(p).replace(/^\s/, ''); t.focus(); t.selectionStart = t.selectionEnd = p + s.length + b.textContent.length + 1; t.dispatchEvent(new Event('input')); }));
    $('[data-m]').addEventListener('click', (e) => { const n = look(), key = 'wr:' + w.id, d = EN.today(now()); $('.model').hidden = false; e.target.hidden = true; if (n >= w.min && !d.ids.includes(key)) { d.ids.push(key); planDone('write'); EN.gain(30, now()); EN.finish('write', { right: 0, total: 0 }, now()); SND.play('xp'); head(true); } $('.model').scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); });
    look();
  }

  function causes() { const c = LEARN.data.causes, l = CAUSES.filter((x) => c[x[0]]).sort((a, b) => c[b[0]] - c[a[0]]); return l.length ? `<h2>How they happen</h2><ul class="rows">${l.map((x) => `<li><span>${x[1]}</span><b>${c[x[0]]}</b></li>`).join('')}</ul><p class="tip">${{ guess: 'You often guess. Start with a discovery or a picture before you practise.', mix: 'You often mix up two forms. Comparing them side by side helps you most.', read: 'You often misread. Slow down: read the whole sentence before the options.', slip: 'Mostly slips. Reread your answer once before you check it.' }[l[0][0]]}</p>` : ''; }
  function mistakes() {
    const all = EN.mistakes().sort((a, b) => a.done - b.done || a.due - b.due), open = all.filter((m) => !m.done), t = now(), d = open.filter((m) => m.due <= t);
    const when = (m) => { if (m.done) return 'Repaired for good'; const x = m.due - t; if (x <= 0) return 'Ready to repair'; const n = Math.ceil(x / 60000); return 'Comes back in ' + (n < 60 ? `${n} min` : n < 1440 ? `${Math.round(n / 60)} h` : `${Math.round(n / 1440)} days`); };
    const groups = {}; open.forEach((m) => { groups[m.mis] = (groups[m.mis] || 0) + 1; });
    view.innerHTML = `<div class="sec-h with-pic"><div><h1>My mistakes</h1><p>Each one comes back as a different question: after 10 minutes, 8 hours, 2 days, then 5 days.</p></div>${ART.learn('bleupanda_investigating')}</div>${all.length ? `<div class="btns">${open.length ? `<button type="button" class="btn main" data-run="review">${d.length ? `Repair ${Math.min(10, d.length)} now` : `Review ${Math.min(10, open.length)} early`}</button>` : ''}</div>
      ${open.length ? `<h2>What they tell you</h2><ul class="tells">${Object.keys(groups).sort((a, b) => groups[b] - groups[a]).filter((k) => S.mis[k]).map((k) => `<li><details><summary>${esc(S.mis[k].n)} <b>× ${groups[k]}</b></summary><p>${esc(S.mis[k].x.en)}</p>${help(S.mis[k].x)}</details></li>`).join('')}</ul>` : ''}
      ${causes()}<h2>The collection</h2><ul class="mks">${all.map((m) => { const e = EN.get(m.ex); return `<li class="${m.done ? 'done' : ''}"><p class="kick">${esc(info(m.c).title)} · ${when(m)}</p><p class="mq">${md(e.q)}</p><p class="no">${esc(m.given || '(empty)')}</p><p class="yes">${esc(EX.answer(e)).replace(/\n/g, '<br>')}</p>${m.done ? '' : `<button type="button" class="link" data-run="m:${esc(m.key)}">Try a different question</button>`}</li>`; }).join('')}</ul>` : `<div class="mid"><p>Nothing here yet. When you make a mistake, it will wait for you here with its explanation.</p><a class="btn main" href="#/">Go to the lab</a></div>`}`;
  }

  function me() {
    const s = st();
    view.innerHTML = `<div class="sec-h"><h1>My progress</h1></div><dl class="score left"><div><dt>XP</dt><dd>${s.xp}</dd></div><div><dt>Today</dt><dd>+${EN.today(now()).xp}</dd></div><div><dt>Day streak</dt><dd>${EN.streakNow(now())}</dd></div><div><dt>Best streak</dt><dd>${s.streak.best}</dd></div><div><dt>Verbs used</dt><dd>${Object.values(s.verbs).filter((l) => l >= 2).length}/${VERBS.length}</dd></div></dl>
      <h2>What you know</h2><ul class="rows">${S.outline.map((o) => { const x = model(o.id); return `<li><a href="#/c/${o.id}">${esc(o.title)}</a>${strip(o.id)}${chip(o.id)}${x.n ? `<details class="ev"><summary>Why?</summary><p>${esc(x.why)}</p><p>Last answers: ${Math.round(x.acc * 100)} % right. New situations: ${x.transfer}. ${x.recall === null ? 'Not recalled from memory yet.' : `Recall from memory: ${Math.round(x.recall * 100)} %.`} Paper tasks: ${x.paper}.${x.due ? ` Next review: ${inDays(x.due)}.` : ''}</p></details>` : ''}</li>`; }).join('')}</ul><p class="tip">Mastered means: at least 5 different questions right, including a new situation, 80 % of your last answers, and no repeated confusion. If you do not come back to it, or cannot recall it, it returns to “Needs reinforcement”.</p>
      <h2>Achievements</h2><ul class="badges">${EN.ACH.map((a) => `<li class="${s.ach[a.id] ? 'on' : ''}">${(s.ach[a.id] ? ART.spark : ART.icon('lock'))}<span><b>${esc(a.n)}</b><small>${esc(a.d)}</small></span></li>`).join('')}</ul>
      <h2>Settings</h2><div class="sets"><label><input type="checkbox" id="s-sound"${s.set.sound ? ' checked' : ''}> Sound effects</label><label>Volume <input type="range" id="s-vol" min="0" max="100" step="5" value="${Math.round(s.set.vol * 100)}"></label><label><input type="checkbox" id="s-hearts"${s.set.hearts ? ' checked' : ''}> Three sparks (lives) in the final challenge</label><label>Help and translations in <select id="s-help"><option value="fr"${s.set.help === 'fr' ? ' selected' : ''}>Français</option><option value="ar"${s.set.help === 'ar' ? ' selected' : ''}>العربية</option></select></label></div>${SND.canSpeak ? '' : '<p class="tip">This device has no English voice, so listening questions are left out.</p>'}`;
    const on = (id, f) => $(id).addEventListener('change', (e) => { f(e.target); EN.save(); head(); });
    on('#s-sound', (x) => { s.set.sound = x.checked; SND.play('good'); }); on('#s-vol', (x) => { s.set.vol = x.value / 100; SND.play('good'); }); on('#s-hearts', (x) => { s.set.hearts = x.checked; }); on('#s-help', (x) => { s.set.help = x.value; });
  }

  /* One exercise to read again beside its Sticky Notes (app/notes.js). Nothing is recorded here. */
  function noted(kind, id) {
    const top = (c) => `<p class="crumb"><a href="../app/index.html#/notes">${ART.icon('back')} My mistakes &amp; notes</a></p><div class="sec-h"><h1>${c && info(c) ? esc(info(c).title) : 'Read again'}</h1></div>`, link = (c) => (c && info(c) ? `<p class="btns"><a class="btn main" href="#/c/${c}">Open the topic</a></p>` : ''), gone = '<p class="tip">This content is no longer in the lesson. Your note is still in “My mistakes &amp; notes”.</p>';
    if (kind === 'exam') { const p = S.papers.find((x) => id.startsWith(x.id + '.')), [i, k] = p ? id.slice(p.id.length + 1).split('.') : [], q = p && p.parts[i] && p.parts[i].q[k]; view.innerHTML = q ? `${top()}<div class="rulebox" data-note="exam/${id}/question">${q.ask}</div><details class="fold"><summary>Correction</summary><div class="exp" data-note="exam/${id}/correction">${q.sol}</div></details>` : top() + gone; return; }
    const e = EN.get(id); if (!e) { view.innerHTML = top() + gone; return; }
    view.innerHTML = `${top(e.c)}<div class="slot-ex" data-note="exercise/${id}/stem" data-note-c="${e.c}" inert></div><details class="fold"><summary>Correction</summary><div class="exp" data-note="exercise/${id}/correction" data-note-c="${e.c}"><p class="right">${esc(EX.answer(e)).replace(/\n/g, '<br>')}</p><p>${md(e.why)}</p></div></details>${link(e.c)}`;
    const ui = EX.make(e, { ready() {}, auto() {} }); $('.slot-ex', view).append(ui.el);
  }

  const TITLES = { '': 'Knowledge Lab', c: 'Topic', exam: 'Exam mode', sheet: 'Revision sheet', write: 'Writing', mistakes: 'My mistakes', verbs: 'Phrasal verbs', me: 'My progress' };
  function render(e) {
    const [r, a, b] = location.hash.replace(/^#\/?/, '').split('/');
    PAPER.stop();
    ({ '': home, c: () => concept(a), exam: () => (a === 'paper' ? paperExam() : exam()), sheet, write: () => write(a), mistakes, verbs, me, note: () => noted(a, b) }[r] || home)();
    document.title = `${TITLES[r] || 'Knowledge Lab'} · English | bleuupanda`;
    const tab = { c: '', sheet: 'exam', write: 'exam' }[r]; $$('.en-tabs a').forEach((x) => { if (x.dataset.tab === (tab === undefined ? r : tab)) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    head(); if (e && e.type === 'hashchange') { scrollTo(0, 0); view.focus({ preventScroll: true }); }
  }
  addEventListener('hashchange', (e) => { if (P) { P = null; stage.hidden = true; stage.innerHTML = ''; page.hidden = false; document.body.classList.remove('playing'); } render(e); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-run]'); if (b) { SND.play('tap'); return run(b.dataset.run, b.dataset.from); }
    const gl = e.target.closest('[data-gl]'); if (gl) { const p = gl.closest('p'), x = X.gloss[gl.dataset.gl][gl.dataset.w], old = p.nextElementSibling, was = gl.getAttribute('aria-expanded') === 'true'; $$('.gl', p).forEach((b) => b.setAttribute('aria-expanded', 'false')); if (old && old.classList.contains('gl-out')) old.remove(); if (!was) { gl.setAttribute('aria-expanded', 'true'); const l = EX.helpLang(); p.insertAdjacentHTML('afterend', `<div class="gl-out" role="status"><b>${esc(gl.textContent)}</b>: ${esc(x[0])} <span lang="${l}" dir="auto">${esc(x[l === 'ar' ? 2 : 1])}</span></div>`); } return; }
    const v = e.target.closest('[data-speak]'); if (v) SND.say(EN.fillGap(EN.verbById[v.dataset.speak]));
  });
  document.addEventListener('keydown', (e) => {
    if (!P || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') return quit();
    if (e.target.tagName === 'TEXTAREA') return;
    if (P.keys && e.target.tagName !== 'INPUT') { const n = /^[1-9]$/.test(e.key) ? Number(e.key) : /^[a-d]$/i.test(e.key) ? e.key.toLowerCase().charCodeAt(0) - 96 : 0; if (n) P.keys(n); }
    if (e.key === 'Enter' && P.enter && !e.target.closest('summary, input, [data-b], [data-c], [data-w], [data-cause], .gl, .sent, [data-go], [data-say], [data-x], .tile, .turn, .word, .pair, .bucket, .ear')) { e.preventDefault(); P.enter(); }
  });
  $('#sound').addEventListener('click', () => { st().set.sound = !st().set.sound; EN.save(); head(); SND.play('good'); });
  window.EN_APP = { run, render, get player() { return P; } };
  if (window.BleuHub) window.BleuHub.mountSwitcher($('.site-header .nav'), { base: '../', lang: 'en', current: 'english' });
  render();
  if (!window.Capacitor && 'serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
