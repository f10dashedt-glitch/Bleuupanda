/* English · activities of the learning methods: problem, visual, memory cards, recall, compare, explain, build, paper, proof.
   app.js gives the player (frame, foot, next …). Nothing here reveals an answer before the student has committed to something. */
(function () {
  'use strict';
  const S = window.SUITES, EN = window.EN, EX = window.EN_EX, SND = window.EN_SOUND, ART = window.EN_ART, DIA = window.EN_DIA, X = window.EN_METH, MOD = window.EN_MOD, LEARN = window.LEARN;
  const { esc, md } = EX, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const q = (t) => `<h2 class="q" tabindex="-1">${md(t)}</h2>`, btn = (k, t, cls) => `<button type="button" class="btn ${cls || 'ghost'}" data-b="${k}">${t}</button>`;
  const lines = (t) => esc(t).replace(/\n/g, '<br>');
  const dir = (w) => (X.dir[w] ? `<svg class="dir" viewBox="-1 -1 14 11" aria-hidden="true"><path d="${X.dir[w][1]}"/></svg>` : '');
  const small = (v) => v.split(' ').slice(1);

  /* One task on paper: the four choices of Paper-First, with hints that open one by one. */
  const CHOICES = [['done', 'I solved it', 'main'], ['hint', 'I need a hint'], ['unsure', 'I am not sure'], ['show', 'I want to see the explanation']];
  function paperHints(e) {
    const d = S.disc[e.c] || S.disc.pv, a = EX.answer(e), w = a.split(' '), out = [];
    if (e.t === 'build') out.push(`It starts with “${w.slice(0, Math.min(3, Math.ceil(w.length / 3))).join(' ')} …”`);
    else if (e.verb) { const v = EN.verbById[e.verb].v.split(' '); out.push(`The first word is “${v[0]}”.`, `The small word starts with “${v[1][0]}”.`); }
    else if (e.t === 'error') out.push(`Look near “${e.w.split(' ').slice(Math.max(0, e.w.split(' ').indexOf(e.bad) - 1)).slice(0, 2).join(' ')}”.`);
    else if (e.t === 'fill') out.push(`It starts with “${e.a[0].split(' ').length > 1 ? e.a[0].split(' ')[0] : e.a[0][0]} …”`);
    else if (e.o && e.o.length > 1) out.push(`It is not “${e.o[0][0]}”.`);
    if (!e.verb) out.push(d.again);   // the rule comes last: it often gives the answer away
    return out;
  }

  window.EN_ACT = function (A) {
    const { stage, frame, foot, next, now, help, info, discOf } = A, P = () => A.player();
    const focusGo = () => { const g = $('[data-go]', stage); if (g) g.focus({ preventScroll: true }); };
    const near = (x) => { const l = x.lastElementChild, d = l.getBoundingClientRect().bottom - $('.foot', stage).getBoundingClientRect().top; if (d > 0) scrollBy(0, d + 12); };
    const on = (map) => $$('[data-b]', stage).forEach((b) => b.addEventListener('click', () => { SND.play('tap'); map[b.dataset.b](b); }));
    const go = (f) => { const g = $('[data-go]', stage); if (g) { g.addEventListener('click', f || next); P().enter = () => { if (!g.disabled) (f || next)(); }; } };
    /* XP once a day for each activity: repeating it at once earns nothing. */
    const earn = (key, n) => { const d = EN.today(now()); if (d.ids.includes(key)) return 0; d.ids.push(key); EN.gain(n, now()); EN.save(); P().xp += n; A.head(true); return n; };
    const queueNext = (items) => { const p = P(), have = p.queue.slice(p.i).map((x) => x.id); p.queue.splice(p.i + 1, 0, ...items.filter((x) => !x.id || !have.includes(x.id))); };
    const follow = (c, tag) => { const p = P(), id = MOD.byTag(c, tag, [...p.used]); return id ? { type: 'ex', id, m: 'practice', why: 'chosen from the gap you just found' } : null; };
    const remember = (c, score) => { P().mem[c] = score; LEARN.observe(c, 'recall', score); };
    /* Tick what you had: used after recall, explanations and paper tasks. */
    const ticks = (l) => `<ul class="ticks">${l.map((t, i) => `<li><label><input type="checkbox" data-t="${i}"><span>${md(t)}</span></label></li>`).join('')}</ul>`;

    function problem(it) {
      const p = X.problem[EN.isPv(it.c) ? 'pv' : it.c];
      frame(`<p class="kick">Before the rule</p><p class="from">${md(p.s)}</p>${q(p.q)}<div class="opts">${p.o.map(([t], i) => `<button type="button" class="opt" data-o="${i}"><span class="key">${'ABC'[i]}</span><span>${esc(t)}</span></button>`).join('')}</div><div class="talk" aria-live="polite">${ART.bleu('think')}<p>What is your first idea? I will not judge it.</p></div>`);
      const pick = (i) => { const b = $$('.opt', stage)[i]; if (!b || b.disabled) return; SND.play('tap'); P().guess[it.c] = p.o[i]; $$('.opt', stage).forEach((x) => { x.disabled = true; }); b.setAttribute('aria-checked', 'true'); $('.talk p', stage).textContent = p.then; $('.foot', stage).innerHTML = foot('Investigate'); go(); focusGo(); };
      $$('.opt', stage).forEach((b, i) => b.addEventListener('click', () => pick(i))); P().keys = (n) => pick(n - 1);
    }

    function visual(it) {
      if (EN.isPv(it.c)) {
        const count = {}; window.EN_VERBS.filter((v) => v.g === it.c).forEach((v) => { const w = small(v.v)[0]; if (X.dir[w]) (count[w] = count[w] || []).push(v); });
        const ws = Object.keys(count).sort((a, b) => count[b].length - count[a].length).slice(0, 4);
        frame(`${q('The small word often shows a direction')}<p class="tip">It is a clue, not a rule: it helps you remember, but some meanings must simply be learnt. Tap a picture.</p><div class="dirs" role="radiogroup" aria-label="Small words">${ws.map((w) => `<button type="button" class="opt" role="radio" aria-checked="false" data-w="${w}">${dir(w)}<b>${w}</b></button>`).join('')}</div><div class="dir-out" aria-live="polite"></div>`, foot('Continue'));
        const show = (w) => { $$('[data-w]', stage).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.w === w))); $('.dir-out', stage).innerHTML = `<div class="rulebox"><p><b>${w}</b>: ${esc(X.dir[w][0])}</p><ul class="phr">${count[w].slice(0, 5).map((v) => `<li><b>${esc(v.v)}</b> ${esc(v.m)}</li>`).join('')}</ul></div>`; };
        $$('[data-w]', stage).forEach((b) => b.addEventListener('click', () => { SND.play('tap'); show(b.dataset.w); })); show(ws[0]);
      } else {
        frame(`${q(it.again ? 'Let us look at it another way' : 'See how it works')}${it.again ? `<div class="talk">${ART.bleu('kind')}<p>${esc(discOf(it.c).again)}</p></div>` : '<p class="tip">Tap the picture and watch what changes.</p>'}<div class="demo-slot"></div>`, foot('Continue'));
        $('.demo-slot', stage).append(DIA.get(it.c));
      }
      go(); focusGo();
    }

    /* Memory cards for verbs: meaning → verb, said or written, then compared */
    function cards(it) {
      let i = 0, had = 0;
      const card = () => {
        const v = EN.verbById[it.ids[i]];
        frame(`<p class="kick">Card ${i + 1} of ${it.ids.length}</p>${q('Which verb is it?')}<p class="from">${esc(v.m)}</p><p class="tip">Say it aloud or write it on paper. ${v.v.split(' ').length} words, it starts with “${v.v[0]}”.</p>`, foot('Compare'));
        go(() => {
          frame(`<p class="kick">Card ${i + 1} of ${it.ids.length}</p>${q(v.v)}<p>${esc(v.m)}</p>${help(v)}<p class="quote">${md(EN.fillGap(v))}</p>`, `<div class="foot-in">${btn('no', 'Not yet')}${btn('yes', 'I had it', 'main')}</div>`);
          const say = (ok) => { if (ok) had += 1; i += 1; if (i < it.ids.length) return card(); remember(it.c, had / it.ids.length); next(); };
          on({ yes: () => say(true), no: () => say(false) }); P().enter = () => say(true); if (SND.canSpeak) SND.say(EN.fillGap(v)); $('[data-b=yes]', stage).focus({ preventScroll: true });
        }); focusGo();
      }; card();
    }

    /* Recall: commit first (how much comes back?), then compare point by point */
    function recall(it) {
      const r = X.recall[it.c];
      frame(`<p class="kick">Close your eyes, or take your paper</p>${q(r.q)}<div class="talk big">${ART.learn('bleupanda_thinking', 'lp-side')}<p>Take your time. How much comes back?</p></div>`, `<div class="foot-in">${btn('none', 'Nothing yet')}${btn('part', 'A part of it')}${btn('all', 'I have it', 'main')}</div>`);
      const compare = (sure) => {
        frame(`<p class="kick">Compare</p>${q('Tick what you had')}${ticks(r.p)}`, foot('Continue'));
        go(() => {
          const n = $$('[data-t]:checked', stage).length, sc = n / r.p.length; remember(it.c, sc); LEARN.observe(it.c, 'conf', { sure: sure === 'all', ok: sc >= 0.75 });
          const xp = earn('rc:' + it.c, 5), miss = $$('[data-t]:not(:checked)', stage).map((b) => r.p[b.dataset.t]);
          if (!miss.length) { SND.play('good'); return next(); }
          frame(`<p class="kick">${n} of ${r.p.length} came back${xp ? ` · +${xp} XP` : ''}</p>${q('Say the missing part once, in your own words')}<ul class="exs">${miss.map((m) => `<li>${md(m)}</li>`).join('')}</ul>${sure === 'all' && sc < 0.75 ? `<div class="talk">${ART.bleu('kind')}<p>You felt sure, and something was missing. That is useful to know before an exam.</p></div>` : ''}`, foot('I said it'));
          go(); focusGo();
        });
      };
      on({ none: () => compare('none'), part: () => compare('part'), all: () => compare('all') });
    }

    function compare(it) {
      const x = X.compare[it.i], v = [x.a, x.b].map((n) => EN.verbByName[n]);
      frame(`${q(`${x.a} or ${x.b}?`)}<div class="cmp">${v.map((y, i) => `<div><p class="big">${esc(y.v)} ${dir(small(y.v)[0])}</p><p>${esc(x.d[i])}</p>${help(y)}</div>`).join('')}</div>`, foot('Try a new situation'));
      go(() => {
        frame(`<p class="kick">New situation</p>${q(x.q.replace('___', '…'))}<div class="opts">${x.o.map((t, i) => `<button type="button" class="opt" data-o="${i}"><span class="key">${'AB'[i]}</span><span>${esc(t)}</span></button>`).join('')}</div>`);
        const right = x.r === 'a' ? 0 : 1;
        const pick = (i) => {
          const b = $$('.opt', stage); if (!b[i] || b[i].disabled) return; b.forEach((y) => { y.disabled = true; }); const ok = i === right; b[i].classList.add(ok ? 'is-ok' : 'is-no'); if (!ok) b[right].classList.add('is-ok');
          const e = ok ? { id: 'cmp:' + it.i, c: v[right].g, l: 3, t: 'mc', tag: 'pv-meaning' } : EN.get(`pv:${v[right].id}:g`);
          const rec = EN.record(e, ok ? { ok: true } : { ok: false, given: x.o[i], mis: 'pv-meaning' }, {}, now()); EN.save(); A.score(e.c, ok, rec.xp); SND.play(ok ? 'good' : 'bad');
          $('.note', stage).className = 'note open ' + (ok ? 'ok' : 'no'); $('.note', stage).innerHTML = `<h3>${ok ? 'Correct' : 'The other one'}</h3><p><b>${esc(x.o[right])}</b>: ${esc(x.d[right])}</p>`; $('.foot', stage).innerHTML = foot('Continue'); go(); focusGo();
        };
        $$('.opt', stage).forEach((b, i) => b.addEventListener('click', () => pick(i))); P().keys = (n) => pick(n - 1); P().enter = null;
      }); focusGo();
    }

    /* Feynman: explain a friend's mistake, find the missing idea, answer one targeted question */
    function explain(it) {
      const f = X.explain[it.c];
      frame(`<p class="kick">Explain it to a friend</p>${q(f.q)}<div class="talk big">${ART.learn('bleupanda_explaining', 'lp-side')}<p>Say it aloud, write it on paper, or type it here. Simple words are best. Even a duck should understand.</p></div><label class="sr" for="fx">Your explanation (optional)</label><textarea id="fx" class="typed" rows="3" lang="en" placeholder="Optional: type your explanation"></textarea>`, foot('I have explained it'));
      $('#fx').addEventListener('keydown', (e) => e.stopPropagation());
      go(() => {
        const text = $('#fx').value.trim(), typed = text.split(/\s+/).length >= 4, hit = f.k.map(([, re]) => typed && new RegExp('(^|[^a-z])(' + re + ')', 'i').test(text));
        frame(`<p class="kick">Look for the missing idea</p>${q('Which ideas were in your explanation?')}${ticks(f.k.map((k) => k[0]))}<p class="tip">${typed ? 'I ticked the ideas whose key words I found. I only compare words, so correct me if I am wrong.' : 'Tick only what you really said.'}</p><details class="again"><summary>One clear explanation</summary><p>${esc(f.m)}</p></details>`, foot('Check my understanding'));
        $$('[data-t]', stage).forEach((b, i) => { b.checked = hit[i]; });
        go(() => {
          const miss = $$('[data-t]:not(:checked)', stage).map((b) => f.k[b.dataset.t]); LEARN.observe(it.c, 'recall', 1 - miss.length / f.k.length);
          earn('fx:' + it.c, 10); LEARN.data.topics[it.c].fx = 1; LEARN.save(); const e = follow(it.c, (miss[0] || f.k[0])[2]); if (e) { e.why = miss.length ? 'one question on the idea that was missing' : 'one question to check your explanation'; queueNext([e]); } next();
        }); focusGo();
      });
    }

    /* A sentence that grows into a small paragraph */
    function construct(it) {
      const st = X.construct[it.c]; let i = 0, text = '';
      const step = () => {
        const s = st[i];
        frame(`<p class="kick">Step ${i + 1} of ${st.length}</p>${q(s.d)}${it.paper ? `<div class="paper"><p>Write it on your paper${i ? ', after your last sentence' : ''}.</p></div>` : `<label class="sr" for="cx">Your text</label><textarea id="cx" class="typed" rows="4" lang="en" placeholder="Write here"></textarea>`}<div class="found" aria-live="polite"></div>`, `<div class="foot-in">${it.paper ? '' : btn('pen', 'I wrote it on paper')}${btn('ok', it.paper ? 'I wrote it' : 'Look at my text', 'main')}</div>`);
        const box = $('#cx'), out = $('.found', stage); if (box) box.value = text; let tried = false;
        const model = () => { out.innerHTML = `<p class="tip">One possible text. Yours can be different.</p><p class="quote">${esc(s.m)}</p>`; $('.foot', stage).innerHTML = foot(i + 1 < st.length ? 'Next step' : 'Finish'); go(() => { if (box) text = box.value; i += 1; if (i < st.length) step(); else { earn('cx:' + it.c, 15); A.mark('ok'); next(); } }); focusGo(); };
        on({ pen: model, ok: () => {
          if (it.paper) return model(); const t = box.value.replace(/’/g, "'"), has = new RegExp(s.re, 'i').test(t), errs = MOD.inspect(box.value);
          if ((has && !errs.length) || tried) return model(); tried = true;
          out.innerHTML = `${has ? '' : `<p class="slip">I do not see the asked words yet. ${md(s.d)}</p>`}${A.errors(errs)}<p class="tip">Change it if you agree, then look again.</p>`; box.focus();
        } });
      }; step();
    }

    /* A complete task away from the screen */
    function paper(it) {
      const p = X.paper[it.c]; let h = 0;
      frame(`<p class="kick">${esc(info(it.c).title)} · about ${p.min} minutes</p>${q(p.t)}<div class="paper">${ART.learn('paper_first_solving', 'lp-paper')}<p><b>Take your paper.</b> You can put the phone down.</p><ol>${p.d.map((t) => `<li>${md(t)}</li>`).join('')}</ol></div><div class="found" aria-live="polite"></div>`, `<div class="foot-in choices">${CHOICES.map(([k, t, c]) => btn(k, k === 'done' ? 'I have finished' : t, c)).join('')}</div>`);
      const out = $('.found', stage), hint = (b) => { if (h < p.h.length) { out.insertAdjacentHTML('beforeend', `<p class="hintline"><b>Hint ${h + 1}</b> ${md(p.h[h])}</p>`); h += 1; near(out); } if (h >= p.h.length && b) b.disabled = true; };
      const check = (sure, told) => {
        frame(`<p class="kick">Compare with your paper</p><div class="cmp-pic">${q('What does your work show?')}${ART.learn('paper_first_feedback')}</div><div class="model"><h3>One possible answer</h3><p>${lines(p.m)}</p></div><ul class="crit">${p.c.map(([t], i) => `<li><p>${md(t)}</p><div class="seg" role="radiogroup" aria-label="Criterion ${i + 1}"><button type="button" role="radio" aria-checked="false" data-c="${i}" data-v="1">Yes</button><button type="button" role="radio" aria-checked="false" data-c="${i}" data-v="0">Not yet</button></div><p class="tip" hidden>${esc(p.c[i][1])}</p></li>`).join('')}</ul>`, foot('Continue', 'wait'));
        const v = {}, g = $('[data-go]', stage); g.disabled = true;
        $$('[data-c]', stage).forEach((b) => b.addEventListener('click', () => { const i = b.dataset.c, li = b.closest('li'); v[i] = b.dataset.v === '1'; SND.play('tap'); $$('[data-c]', li).forEach((x) => x.setAttribute('aria-checked', String(x === b))); $('.tip', li).hidden = v[i]; g.disabled = Object.keys(v).length < p.c.length; }));
        go(() => {
          const miss = p.c.filter((c, i) => !v[i]); LEARN.observe(it.c, 'paper'); LEARN.observe(it.c, 'conf', { sure: !!sure, ok: !miss.length }); if (told) LEARN.observe(it.c, 'told'); else earn('pp:' + it.c, 15);
          A.mark('ok'); const f = (miss.length ? miss.slice(0, 2) : [p.c[0]]).map((c) => follow(it.c, c[2])).filter(Boolean); if (f.length === 2 && f[0].id === f[1].id) f.pop();
          f.forEach((e) => { e.why = miss.length ? 'on the point that was not there yet' : 'a quick check of your paper work'; }); queueNext(f); next();
        });
      };
      on({ done: () => check(true), hint, unsure: (b) => { b.disabled = true; hint(); out.insertAdjacentHTML('beforeend', '<p class="hintline">Write what you can, even half of it. Then compare: an incomplete answer teaches more than an empty page.</p>'); }, show: () => check(false, true) });
    }

    /* Tap the sentence that proves the answer */
    function proof(it) {
      const r = S.readings.find((x) => x.id === it.r), e = EN.get(it.q), key = X.proof[it.q]; let left = 2;
      frame(`<p class="kick">Prove it with the text</p>${q('Tap the sentence that proves it')}<p class="from">${md(e.q)} <b>${esc(e.a)}</b></p><div class="prove">${r.text.map((p) => `<p>${(p.match(/[^.!?]+[.!?]+[”"]?/g) || [p]).map((s) => `<button type="button" class="sent">${esc(s.trim())}</button>`).join(' ')}</p>`).join('')}</div>`);
      const good = (b) => key.some((k) => b.textContent.includes(k)), end = (ok) => { $$('.sent', stage).forEach((b) => { b.disabled = true; if (good(b)) b.classList.add('is-ok'); }); A.mark(ok ? 'ok' : 'seen'); $('.note', stage).className = 'note open ' + (ok ? 'ok' : 'no'); $('.note', stage).innerHTML = ok ? '<h3>That is the evidence</h3><p>In an exam, look for this sentence before you write your answer.</p>' : '<h3>The evidence is marked in the text</h3><p>Read it once more and connect it to the answer.</p>'; $('.foot', stage).innerHTML = foot('Continue'); go(); focusGo(); };
      $$('.sent', stage).forEach((b) => b.addEventListener('click', () => { if (good(b)) { SND.play('good'); return end(true); } SND.play('bad'); b.classList.add('is-no'); b.disabled = true; left -= 1; if (!left) end(false); }));
    }

    /* Paper-First version of a normal exercise. `open(sure)` shows the exercise so the result can be entered and checked. */
    function gate(it, e, open) {
      const hints = paperHints(e); let h = 0;
      const words = e.t === 'build' ? EN.shuffle(e.a.split(' ').concat(e.x || [])) : null;
      const body = e.t === 'error' ? `${q('This sentence has one mistake. Write it correctly.')}<p class="from">${esc(e.w)}</p>` : e.from ? `${q('Translate into English.')}<p class="from" lang="${EX.helpLang()}" dir="auto">${esc(e.from[EX.helpLang()])}</p>` : `${q(e.q.replace('___', '……').replace(/Choose the same story in the passive\./, 'Write it in the passive.'))}${words ? `<p class="from">${words.map(esc).join(' / ')}</p>${(e.x || []).length ? '<p class="tip">Some words are not needed.</p>' : ''}` : ''}${e.verb ? `<p class="from">${esc(EN.verbById[e.verb].m)}</p>` : ''}`;
      frame(`<p class="kick">${it.retry ? 'New question, same idea' : esc(info(e.c).title)}</p>${body}<div class="paper">${ART.learn('bleupanda_notebook', 'lp-paper sq')}<p><b>Take your paper and solve this.</b> Write your answer before you touch the screen.</p></div><div class="found" aria-live="polite"></div>`, `<div class="foot-in choices">${CHOICES.map(([k, t, c]) => btn(k, t, c)).join('')}</div>`);
      const out = $('.found', stage), hint = (b) => { if (h < hints.length) { out.insertAdjacentHTML('beforeend', `<p class="hintline"><b>Hint ${h + 1}</b> ${md(hints[h])}</p>`); h += 1; near(out); } if (h >= hints.length && b) b.disabled = true; };
      const result = (sure) => (['build', 'fill'].includes(e.t) ? self(sure) : open(sure));
      /* Long answers are compared by eye: no typing. This is a self-check, so it never counts as proof of mastery. */
      function self(sure) {
        frame(`<p class="kick">Compare with your paper</p><div class="cmp-pic">${q('Is your answer the same?')}${ART.learn('paper_first_feedback')}</div><p class="right">${esc(EX.answer(e))}</p><p>${md(e.why)}</p>`, `<div class="foot-in">${btn('type', 'Check me with a question')}${btn('diff', 'Mine is different')}${btn('same', 'Mine is the same', 'main')}</div>`);
        // The answer is visible now, so a real check needs another question on the same idea.
        on({
          same: () => { LEARN.observe(e.c, 'paper'); LEARN.observe(e.c, 'conf', { sure, ok: true }); earn('pg:' + e.id, 5); A.mark('ok'); next(); },
          type: () => { const f = follow(e.c, e.tag); if (f) queueNext([f]); A.mark('seen'); next(); },
          diff: () => {
            LEARN.observe(e.c, 'paper'); LEARN.observe(e.c, 'conf', { sure, ok: false }); A.mark('no');
            const tags = [e.tag].concat((e.bad || []).map((b) => b[1]), e.t === 'build' ? ['order'] : []).filter((t, i, l) => S.mis[t] && l.indexOf(t) === i).slice(0, 3);
            frame(`<p class="kick">Find the difference</p>${q('Which part is different?')}<p class="right">${esc(EX.answer(e))}</p><div class="opts">${tags.map((t) => `<button type="button" class="opt" data-b="${t}"><span>${esc(S.mis[t].n)}</span></button>`).join('')}<button type="button" class="opt" data-b="spell"><span>Only the spelling</span></button><button type="button" class="opt" data-b="other"><span>Another correct sentence, I think</span></button></div>`);
            const wrong = (t) => { EN.record(e, { ok: false, given: 'on paper', mis: t }, it, now()); EN.save(); A.score(e.c, false, 0); const f = follow(e.c, t); if (f) queueNext([Object.assign(f, { retry: true, mk: e.id })]); frame(`<p class="kick">Your mistake, identified</p>${q(S.mis[t].n)}<p>${esc(S.mis[t].x.en)}</p>${help(S.mis[t].x)}`, foot('Try a new one')); go(); focusGo(); };
            const map = { spell: () => { frame(`${q('Write the word three times on your paper')}<p class="right">${esc(EX.answer(e))}</p><p class="tip">Spelling is not a misunderstanding. The rule is clear for you.</p>`, foot('Done')); go(); }, other: () => { frame(`${q('It is possible')}<p>English often has several correct answers. I can only compare with mine, so I do not count it as wrong. Show your sentence to your teacher.</p><p class="right">${esc(EX.answer(e))}</p>`, foot('Continue')); go(); } };
            tags.forEach((t) => { map[t] = () => wrong(t); }); on(map);
          }
        }); P().enter = null;
      }
      on({ done: () => result(true), hint, unsure: () => result(false), show: () => {
        LEARN.observe(e.c, 'told'); frame(`<p class="kick">The explanation</p>${q(EX.answer(e))}<p>${md(e.why)}</p>${e.verb ? help(EN.verbById[e.verb]) : help(discOf(e.c).say)}<div class="talk">${ART.bleu('kind')}<p>Now cover it, and write it from memory on your paper.</p></div>`, foot('I wrote it, give me another one'));
        go(() => { const f = follow(e.c, e.tag); if (f) queueNext([f]); A.mark('seen'); next(); }); focusGo();
      } }); P().enter = null;
    }

    return { steps: { problem, visual, cards, recall, compare, explain, construct, paper, proof }, gate, dir };
  };
})();
