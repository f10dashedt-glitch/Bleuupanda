/* bleuupanda course engine: progress state, lock rules, quiz runner, spaced repetition, dashboard,
   backup export/import. Shared by every course page; the page loads its own content into window.SUITES
   (config, outline, concepts, challenges, flashcards, recall, optional parts/courseUi).
   No build step, no dependencies besides KaTeX for math. State is kept in localStorage, one key per course. */
(function () {
  'use strict';
  const S = window.SUITES;
  const C = S.config;
  const STAGES = ['understand', 'apply', 'mastery'];
  const STEPS = ['sci', 'child', 'understand', 'apply', 'mastery'];
  const LETTERS = ['A', 'B', 'C', 'D'];
  const DAY = 86400000;
  const $ = (sel, root) => (root || document).querySelector(sel);

  /* ───────── State ───────── */
  let storageOk = true;
  let stateNote = '';
  // Schema version of one course's saved state. Bump it together with a MIGRATIONS entry; never reset data instead.
  const SCHEMA = 2;
  const COURSE = C.courseId || 'suites';
  // A course opened for the first time starts in the language chosen in the application.
  const appLang = () => { try { const l = localStorage.getItem('bleuupanda.lang'); return ['fr', 'en', 'ar', 'ary'].includes(l) ? l : 'fr'; } catch (e) { return 'fr'; } };
  const blank = () => ({
    v: SCHEMA, course: COURSE, lang: appLang(), points: 0,
    concepts: {}, questions: {}, misconceptions: {}, cards: {}, recall: {}, challenges: {},
    stats: { first: 0, firstCorrect: 0 }, activity: [], days: [], newCards: { day: '', n: 0 }
  });
  // MIGRATIONS[n] turns a version-n state into version n+1.
  const MIGRATIONS = {
    // v1 (the first Suites release) had no course id.
    1: (s) => Object.assign({}, s, { v: 2, course: s.course || 'suites' })
  };
  const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
  const isNum = (x) => typeof x === 'number' && isFinite(x) && x >= 0;
  function migrate(s) {
    let x = s;
    while (x.v < SCHEMA) { if (!MIGRATIONS[x.v]) throw new Error('no migration from v' + x.v); x = MIGRATIONS[x.v](x); }
    return x;
  }
  // Structural check of a course state (after migration). Returns a list of problems; empty means usable.
  function validateState(s) {
    const bad = [];
    if (!isObj(s)) return ['not an object'];
    if (!Number.isInteger(s.v)) bad.push('v');
    if (!isNum(s.points)) bad.push('points');
    ['concepts', 'questions', 'misconceptions', 'cards', 'recall', 'challenges', 'stats', 'newCards'].forEach((k) => { if (s[k] !== undefined && !isObj(s[k])) bad.push(k); });
    ['activity', 'days'].forEach((k) => { if (s[k] !== undefined && !Array.isArray(s[k])) bad.push(k); });
    Object.values(s.questions || {}).forEach((r) => { if (!isObj(r) || !isNum(r.attempts) || !isNum(r.firstCorrect)) bad.push('questions'); });
    Object.values(s.concepts || {}).forEach((c) => { if (!isObj(c) || !isObj(c.viewed) || !isObj(c.stages)) bad.push('concepts'); });
    Object.values(s.misconceptions || {}).forEach((n) => { if (!isNum(n)) bad.push('misconceptions'); });
    [s.cards, s.recall].forEach((m) => Object.values(m || {}).forEach((r) => { if (!isObj(r) || !isNum(r.due) || !isNum(r.ease)) bad.push('schedules'); }));
    return [...new Set(bad)];
  }
  // Reads, migrates and checks a raw stored string. Throws when the data can't be used.
  function parseState(raw) {
    const s = JSON.parse(raw);
    if (!isObj(s) || !Number.isInteger(s.v)) throw new Error('unknown format');
    if (s.v > SCHEMA) throw new Error('made by a newer version');
    const m = migrate(s);
    const bad = validateState(m);
    if (bad.length) throw new Error('invalid: ' + bad.join(', '));
    return Object.assign(blank(), m, { course: m.course || COURSE });
  }
  function load() {
    let raw;
    try { raw = localStorage.getItem(C.storageKey); } catch (e) { storageOk = false; return blank(); }
    if (!raw) return blank();
    try {
      const s = parseState(raw);
      if (JSON.parse(raw).v !== SCHEMA) { try { localStorage.setItem(C.storageKey, JSON.stringify(s)); } catch (e) { /* saved on next change */ } }
      return s;
    } catch (e) {
      // Never overwrite data we can't read: keep a copy aside before starting fresh.
      try { localStorage.setItem(C.storageKey + '.unreadable-' + Date.now(), raw); } catch (e2) { /* storage full */ }
      stateNote = 'stateKept';
      return blank();
    }
  }
  let state = load();
  function save() {
    try { localStorage.setItem(C.storageKey, JSON.stringify(state)); }
    catch (e) { storageOk = false; }
  }
  try { localStorage.setItem(C.storageKey + '.probe', '1'); localStorage.removeItem(C.storageKey + '.probe'); }
  catch (e) { storageOk = false; }

  const today = (d) => { const x = d ? new Date(d) : new Date(); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  function markDay() { const d = today(); if (!state.days.includes(d)) { state.days.push(d); state.days = state.days.slice(-400); } }
  function log(type, data) { state.activity.unshift(Object.assign({ type, at: Date.now() }, data)); state.activity = state.activity.slice(0, 30); }
  function addPoints(p) { if (p > 0) state.points += p; return p; }

  /* ───────── i18n ───────── */
  const lang = () => state.lang;
  // Moroccan Darija ("ary") is an explanation language: any text not yet written in Darija
  // falls back to Arabic, then French. Other languages fall back to French directly.
  const CHAIN = { ary: ['ary', 'ar'] };
  const chain = () => CHAIN[lang()] || [lang()];
  const isRtl = () => lang() === 'ar' || lang() === 'ary';
  // Course pages can override any UI string in S.courseUi (title, footer…); the rest is shared.
  function t(key, vars) {
    const cu = S.courseUi || {};
    let s = null;
    for (const l of chain()) { s = (cu[l] && cu[l][key]) || (S.ui[l] && S.ui[l][key]); if (s) break; }
    s = s || (cu.fr && cu.fr[key]) || S.ui.fr[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function L(o) {
    if (!o) return '';
    for (const l of chain()) if (o[l]) return o[l];
    return o.fr;
  }
  // True when the reader asked for Darija and this text exists only in another language.
  const missingDarija = (o) => lang() === 'ary' && !!o && !o.ary;
  const pct = (x) => Math.round(x * 100);
  const outline = (id) => S.outline.find((o) => o.id === id);
  // The learning path: every concept whose content is written, in course order.
  const PATH = S.outline.filter((o) => o.ready && S.concepts[o.id]).map((o) => o.id);
  // Parts of the course shown on the overview. Courses declare S.parts; the Suites course keeps its two i18n labels.
  const PARTS = () => (S.parts ? S.parts.map((p) => ({ ids: p.ids, title: L(p.title), note: p.note ? L(p.note) : '' }))
    : [{ ids: S.part1, title: t('part1'), note: '' }, { ids: S.part2, title: t('part2'), note: t('part2Note') }]);
  const ctitle = (id) => L(outline(id).title);
  const cnum = (id) => S.outline.findIndex((o) => o.id === id) + 1;

  /* ───────── Concept progress ─────────
     Open learning: every ready concept, step, challenge, flashcard and recall prompt is reachable
     from the start. Progress is measured and shown, never used to block access; the suggested
     order only appears as tips and as the "continue" pointer. */
  function cs(id) {
    if (!state.concepts[id]) state.concepts[id] = { viewed: { sci: false, child: false }, stages: {} };
    const c = state.concepts[id];
    STAGES.forEach((s) => { if (!c.stages[s]) c.stages[s] = { passed: false, attempts: 0, best: 0 }; });
    return c;
  }
  const isMastered = (id) => cs(id).stages.mastery.passed;
  // Only concepts whose content is not written yet (ready: false) are unavailable.
  function isUnlocked(id) {
    const o = outline(id);
    return !!(o && o.ready);
  }
  function stepAllowed(id) {
    return isUnlocked(id) ? { ok: true } : { ok: false, why: t('lockedConcept') };
  }
  // Suggested order inside a concept: a tip shown above a step, never a barrier.
  function stepTip(id, step) {
    const c = cs(id);
    if (step === 'understand' && !(c.viewed.sci && c.viewed.child)) return t('needViewed');
    if (step === 'apply' && !c.stages.understand.passed) return t('needUnderstand');
    if (step === 'mastery' && !c.stages.apply.passed) return t('needApply');
    return '';
  }
  function stepDone(id, step) {
    const c = cs(id);
    return step === 'sci' || step === 'child' ? c.viewed[step] : c.stages[step].passed;
  }
  // viewed → attempted → passed (understand + apply) → mastered (mastery check)
  function status(id) {
    const o = outline(id);
    if (!o.ready) return 'prep';
    if (!isUnlocked(id)) return 'locked';
    const c = cs(id);
    if (c.stages.mastery.passed) return 'mastered';
    if (c.stages.understand.passed && c.stages.apply.passed) return 'passed';
    if (STAGES.some((s) => c.stages[s].attempts > 0)) return 'attempted';
    if (c.viewed.sci && c.viewed.child) return 'viewed';
    return 'new';
  }
  const conceptProgress = (id) => STEPS.filter((s) => stepDone(id, s)).length / STEPS.length;
  const overallProgress = () => PATH.reduce((a, id) => a + conceptProgress(id), 0) / PATH.length;
  const nextStep = (id) => STEPS.find((s) => !stepDone(id, s)) || 'mastery';
  function currentConcept() { return PATH.find((id) => isUnlocked(id) && !isMastered(id)) || null; }
  // Flashcards and recall prompts of every ready concept are available from the start.
  const contentViewed = (id) => isUnlocked(id);

  function allQuestions() {
    const out = [];
    PATH.forEach((id) => STAGES.forEach((s) => S.concepts[id].stages[s].forEach((q) => out.push(Object.assign({ concept: id }, q)))));
    S.challenges.forEach((ch) => ch.questions.forEach((q) => out.push(q)));
    return out;
  }
  function conceptAccuracy(id) {
    let n = 0, ok = 0;
    allQuestions().filter((q) => q.concept === id).forEach((q) => { const r = state.questions[q.id]; if (r && r.attempts) { n += r.attempts; ok += r.firstCorrect; } });
    return n ? ok / n : null;
  }
  function weakness(id) {
    let w = 0;
    allQuestions().filter((q) => q.concept === id).forEach((q) => { const r = state.questions[q.id]; if (r) w += r.attempts - r.firstCorrect; });
    S.flashcards.filter((c) => c.concept === id).forEach((c) => { const r = state.cards[c.id]; if (r) w += r.lapses; });
    S.recall.filter((c) => c.concept === id).forEach((c) => { const r = state.recall[c.id]; if (r) w += r.lapses; });
    return w;
  }
  function weakConcepts() {
    return PATH.filter((id) => {
      const acc = conceptAccuracy(id);
      return (acc !== null && acc < 0.7) || weakness(id) >= 3;
    });
  }

  /* ───────── Spaced repetition ───────── */
  // Again: back in 10 min · Hard: interval ×1.2 (never above Good) · Good: 1 d, 3 d, then ×ease · Easy: Good ×1.3, at least 3 d
  function schedule(rec, grade) {
    const r = rec ? Object.assign({}, rec) : { due: 0, ivl: 0, ease: 2.5, reps: 0, lapses: 0, last: 0 };
    if (grade === 'again') { r.ivl = 0; r.ease = Math.max(1.3, r.ease - 0.2); r.lapses += 1; r.reps = 0; r.due = Date.now() + 10 * 60000; }
    else {
      const goodIvl = r.reps === 0 ? 1 : r.reps === 1 ? 3 : r.ivl * r.ease;
      if (grade === 'hard') { r.ivl = Math.min(goodIvl, Math.max(1, r.ivl * 1.2)); r.ease = Math.max(1.3, r.ease - 0.15); }
      else if (grade === 'good') r.ivl = goodIvl;
      else { r.ivl = Math.max(3, goodIvl * 1.3); r.ease += 0.15; }
      r.ivl = Math.round(r.ivl * 10) / 10;
      r.reps += 1; r.due = Date.now() + r.ivl * DAY;
    }
    r.last = Date.now();
    return r;
  }
  const previewIvl = (rec, grade) => { const r = schedule(rec, grade); return grade === 'again' ? t('ivlNow') : t('ivlDays', { n: Math.max(1, Math.round(r.ivl)) }); };
  function newCardsLeft() { if (state.newCards.day !== today()) return C.newCardsPerSession; return Math.max(0, C.newCardsPerSession - state.newCards.n); }
  function dueCards() {
    const now = Date.now();
    const avail = S.flashcards.filter((c) => contentViewed(c.concept));
    const due = avail.filter((c) => state.cards[c.id] && state.cards[c.id].due <= now).sort((a, b) => state.cards[a.id].due - state.cards[b.id].due);
    const fresh = avail.filter((c) => !state.cards[c.id]).slice(0, newCardsLeft());
    return due.concat(fresh);
  }
  function recallQueue() {
    const now = Date.now();
    const weak = weakConcepts();
    return S.recall.filter((r) => contentViewed(r.concept))
      .filter((r) => !state.recall[r.id] || state.recall[r.id].due <= now)
      .map((r) => {
        const rec = state.recall[r.id];
        const overdue = rec ? (now - rec.due) / DAY : 0;
        const isWeak = weak.includes(r.concept);
        const tags = [];
        if (!rec) tags.push('new'); else tags.push('due');
        if (rec && rec.lapses) tags.push('lapse');
        if (isWeak) tags.push('weak');
        return { item: r, tags, score: overdue + (isWeak ? 3 : 0) + weakness(r.concept) * 0.5 + (rec ? rec.lapses * 2 : 0) + (rec ? 0 : 0.5) };
      })
      .sort((a, b) => b.score - a.score);
  }

  /* ───────── Rendering helpers ───────── */
  const view = () => $('#view');
  /* Teaching components a lesson can write in its HTML; the engine adds their labels in the
     reader's language, so content never repeats them:
       <aside class="su-focus" data-kind="obs|cond|mistake|exam">…</aside>        the teacher stops: "focus here"
       <details class="su-think"><summary>question</summary>answer</details>    think before reading on
       <div class="su-board"><div class="su-board-step" data-role="hyp|step|result|concl">…</div></div>   blackboard */
  const FOCUS = ['obs', 'cond', 'mistake', 'exam'], BOARD = ['hyp', 'step', 'result', 'concl'];
  // Paragraphs the courses already open with a teacher's warning are shown as the matching note.
  // [lead text, note kind, drop the lead because the note's own label says the same]
  const LEADS = [
    [/^(Erreurs? fréquentes?|Common mistakes?|أخطاء شائعة|خطأ شائع|Piège|Trap|فخ)[\s.:]*$/, 'mistake', true],
    [/^(Attention aux conditions|Mind the conditions|انتبه للشروط)[\s.:]*$/, 'cond', true],
    [/^(Attention|Careful|Watch|انتبه|انتباه)/, 'mistake', false],
    [/^(À retenir|Keep in mind|Remember|تذكر|للحفظ)[\s.:]*$/, 'key', true],
  ];
  function promoteLeads(root) {
    root.querySelectorAll('.su-prose > p').forEach((p) => {
      const s = p.firstElementChild;
      if (!s || s.tagName !== 'STRONG' || (p.firstChild !== s && (p.firstChild.nodeType !== 3 || p.firstChild.textContent.trim()))) return;
      const lead = s.textContent.trim(), rule = LEADS.find(([re]) => re.test(lead));
      if (!rule) return;
      const box = document.createElement(rule[1] === 'key' ? 'div' : 'aside');
      if (rule[1] === 'key') box.className = 'su-key'; else { box.className = 'su-focus'; box.dataset.kind = rule[1]; }
      p.replaceWith(box); box.appendChild(p);
      if (rule[2]) { s.remove(); if (p.firstChild && p.firstChild.nodeType === 3) p.firstChild.textContent = p.firstChild.textContent.replace(/^\s+/, ''); }
    });
  }
  function decorate(root) {
    promoteLeads(root);
    // <div class="su-def">…</div> formal definition · <div class="su-key">$$…$$</div> result to remember
    root.querySelectorAll('.su-def, .su-key').forEach((el) => {
      if (el.querySelector(':scope > .su-box-label')) return;
      el.insertAdjacentHTML('afterbegin', `<p class="su-box-label">${t(el.classList.contains('su-def') ? 'def_label' : 'key_label')}</p>`);
    });
    root.querySelectorAll('.su-focus[data-kind]').forEach((el) => {
      if (el.querySelector(':scope > .su-focus-label')) return;
      const k = FOCUS.includes(el.dataset.kind) ? el.dataset.kind : 'obs';
      el.classList.add('su-focus-' + k); el.setAttribute('role', 'note');
      el.insertAdjacentHTML('afterbegin', `<p class="su-focus-label"><span class="su-focus-icon" aria-hidden="true"></span>${t('focus_' + k)}</p>`);
    });
    root.querySelectorAll('details.su-think > summary').forEach((s) => {
      if (s.querySelector('.su-think-label')) return;
      s.insertAdjacentHTML('afterbegin', `<span class="su-think-label">${t('think_label')}</span>`);
      s.insertAdjacentHTML('beforeend', `<span class="su-think-cta" aria-hidden="true">${t('think_show')}</span>`);
    });
    root.querySelectorAll('.su-board-step[data-role]').forEach((el) => {
      if (el.querySelector(':scope > .su-board-label')) return;
      const r = BOARD.includes(el.dataset.role) ? el.dataset.role : 'step';
      el.classList.add('su-board-' + r);
      el.insertAdjacentHTML('afterbegin', `<span class="su-board-label">${t('board_' + r)}</span>`);
    });
  }
  function typeset(root) {
    decorate(root);
    if (window.renderMathInElement) {
      window.renderMathInElement(root, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'] });
    }
  }
  function bar(value, label) {
    const p = pct(value);
    return `<div class="su-bar"><div class="su-bar-head"><span>${label}</span><strong>${p} %</strong></div><div class="su-bar-track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><span style="width:${p}%"></span></div></div>`;
  }
  const badge = (st) => `<span class="su-status su-status-${st}">${t('st_' + st)}</span>`;
  function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
  function flash(msg) { const el = $('#su-toast'); el.textContent = msg; el.hidden = false; clearTimeout(flash.tm); flash.tm = setTimeout(() => { el.hidden = true; }, 3200); }
  function fmtTime(ts) { try { return new Intl.DateTimeFormat(isRtl() ? 'ar-MA' : lang(), { dateStyle: 'medium', timeStyle: 'short' }).format(ts); } catch (e) { return new Date(ts).toLocaleString(); } }
  function setFocus() { const h = $('#view h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } window.scrollTo(0, 0); }
  function stepHref(id, step) { return `#/learn/${id}/${step}`; }

  /* ───────── Views ───────── */
  // The concept the student worked on last (from the activity log), if it is not mastered yet.
  function lastStudied() {
    const e = state.activity.find((a) => a.c && PATH.includes(a.c));
    return e && !isMastered(e.c) ? e.c : null;
  }
  // Parts the student opened or closed on the overview during this visit.
  /* Pictures shared with the other subjects (learn/img): decoration only, so the alt text is empty. */
  const pic = (n, w, h) => `<img class="su-pic" src="../learn/img/${n}.webp" width="${w}" height="${h}" alt="" decoding="async">`;
  const isMaths = ((((window.BLEU_LESSONS || {}).lessons || []).find((l) => l.id === COURSE)) || {}).subject === 'maths';
  const partOpen = {};
  function viewOverview() {
    const cur = (SESSION && SESSION.last()) || lastStudied() || currentConcept();
    const done = !cur;
    const lessonHref = (id) => (SESSION ? `#/session/${id}` : stepHref(id, nextStep(id)));
    const cont = done ? '#/challenge' : lessonHref(cur);
    // A challenge that is open but never attempted gets a one-line pointer on the overview.
    const fresh = S.challenges.filter((ch) => challengeReady(ch) && !state.challenges[ch.id]);
    const started = Object.keys(state.concepts).length > 0;
    const contLabel = done ? t('chStart') : `${SESSION ? SESSION.label(cur) : started ? t('continue') : t('start')} : ${t('conceptN', { n: cnum(cur) })}${SESSION ? '' : ` · ${t('step_' + nextStep(cur))}`}`;
    const row = (o) => {
      const st = status(o.id);
      const reachable = st !== 'locked' && st !== 'prep';
      const isCur = o.id === cur;
      const inner = `<span class="su-path-num" aria-hidden="true">${cnum(o.id)}</span><span class="su-path-body"><span class="su-path-title">${L(o.title)}</span>${o.ready ? `<span class="su-mini-track" aria-hidden="true"><span style="width:${pct(conceptProgress(o.id))}%"></span></span>` : ''}</span>${badge(st)}`;
      return `<li class="su-path-item is-${st}${isCur ? ' is-current' : ''}">${reachable ? `<a href="${lessonHref(o.id)}"${isCur ? ' aria-current="step"' : ''}>${inner}</a>` : `<div aria-disabled="true">${inner}</div>`}</li>`;
    };
    return `
      <section class="su-hero su-hero-pic">
        ${pic(isMaths ? 'bleupanda_equations' : 'bleupanda_experimenting', 1024, 1024)}
        <p class="eyebrow">${t('eyebrow')}</p>
        <h1 class="section-title">${t('title')}<span>.</span></h1>
        <p class="su-lead">${t('intro')}</p>
        <div class="su-hero-progress">${bar(overallProgress(), t('overall'))}</div>
        ${done ? `<p class="su-note su-note-ok">${t('allDone')}</p>` : fresh.map((ch) => `<p class="su-note su-note-ok">${t('chOpenNote', { t: L(ch.title) })} <a class="text-link" href="#/challenge/${ch.id}">${t('chOpenLink')}</a></p>`).join('')}
        <a class="button button-primary" href="${cont}">${contLabel} <span aria-hidden="true">→</span></a>
        ${LAB ? `<a class="button su-button-ghost su-hero-lab" href="#/lab">${t('lab_title')}</a>` : ''}
        ${BOOK ? `<a class="button su-button-ghost su-hero-lab" href="#/cahier">${BOOK.tab()}</a>` : ''}
      </section>
      <section class="su-block" aria-labelledby="path-h">
        <h2 id="path-h" class="su-h2">${t('pathTitle')}</h2>
        ${PARTS().map((p, i) => {
          // One collapsible group per part: the part holding the concept to continue is open, the rest show a summary line.
          const ids = p.ids.filter((id) => PATH.includes(id));
          const m = ids.filter(isMastered).length;
          const avg = ids.length ? ids.reduce((a, id) => a + conceptProgress(id), 0) / ids.length : 0;
          const open = partOpen[i] !== undefined ? partOpen[i] : (cur ? p.ids.includes(cur) : i === 0);
          return `<details class="su-part" data-part="${i}"${open ? ' open' : ''}>
            <summary><span class="su-part-title">${p.title}</span><span class="su-part-meta"><span class="su-mini-track" aria-hidden="true"><span style="width:${pct(avg)}%"></span></span>${t('partMastered', { m, n: ids.length })}</span><span class="su-part-chev" aria-hidden="true"></span></summary>
            ${p.note ? `<p class="su-muted">${p.note}</p>` : ''}
            <ol class="su-path" start="${cnum(p.ids[0])}" aria-label="${t('pathLabel')} · ${p.title}">${p.ids.map(outline).map(row).join('')}</ol>
          </details>`;
        }).join('')}
      </section>
      <section class="su-block" aria-labelledby="ch-h">
        <h2 id="ch-h" class="su-h2">${t('chTitle')}</h2>
        ${challengeList()}
      </section>
      <section class="su-block">
        <details class="su-part su-src">
          <summary><span class="su-part-title" id="src-h">${t('sourceTitle')}</span><span class="su-part-meta">${S.sourceNotes.length}</span><span class="su-part-chev" aria-hidden="true"></span></summary>
          <p class="su-muted">${t('sourceIntro')}</p>
          <ul class="su-source">${S.sourceNotes.map((n) => `<li>${L(n)}</li>`).join('')}</ul>
        </details>
      </section>`;
  }

  function viewConcept(id, step) {
    if (!S.concepts[id] || !outline(id)) return viewOverview();
    if (!isUnlocked(id)) {
      return `<section class="su-block"><p class="su-crumb"><a href="#/overview">${t('tabPath')}</a></p><h1 class="su-h1">${ctitle(id)}</h1><p class="su-note su-note-lock">${t('lockedConcept')}</p><a class="button button-primary" href="#/overview">${t('toPath')}</a></section>`;
    }
    if (!STEPS.includes(step)) step = nextStep(id);
    const allowed = stepAllowed(id, step);
    const stepper = STEPS.map((s, i) => {
      const a = stepAllowed(id, s).ok, d = stepDone(id, s), cur = s === step;
      const cls = `su-step${d ? ' is-done' : ''}${cur ? ' is-current' : ''}${a ? '' : ' is-locked'}`;
      const label = `<span class="su-step-n" aria-hidden="true">${d ? '✓' : i + 1}</span><span>${t('step_' + s)}</span>`;
      return `<li class="${cls}">${a ? `<a href="${stepHref(id, s)}"${cur ? ' aria-current="step"' : ''}>${label}</a>` : `<span aria-disabled="true">${label}</span>`}</li>`;
    }).join('');
    let body;
    const tip = allowed.ok ? stepTip(id, step) : '';
    if (!allowed.ok) body = `<p class="su-note su-note-lock">${t('lockedStep')} ${allowed.why}</p><a class="button button-primary" href="${stepHref(id, nextStep(id))}">${t('step_' + nextStep(id))} <span aria-hidden="true">→</span></a>`;
    else if (step === 'sci' || step === 'child') body = explanation(id, step);
    else body = `${tip ? `<p class="su-muted su-tip">${t('tipLabel')} ${tip} <a class="text-link" href="${stepHref(id, nextStep(id))}">${t('step_' + nextStep(id))}</a></p>` : ''}<div id="quiz"></div>`;
    return `
      <section class="su-block su-concept">
        <p class="su-crumb"><a href="#/overview">${t('tabPath')}</a> <span aria-hidden="true">/</span> ${t('conceptN', { n: cnum(id) })}</p>
        <h1 class="su-h1">${ctitle(id)}</h1>
        <div class="su-concept-meta">${badge(status(id))}<span class="su-mini-track su-mini-wide" aria-hidden="true"><span style="width:${pct(conceptProgress(id))}%"></span></span><span class="su-muted">${pct(conceptProgress(id))} %</span>${LAB && S.lab[id] ? `<a class="text-link" href="#/lab/${id}">${t('lab_open')}</a>` : ''}</div>
        ${SESSION ? `<p class="su-session"><a class="button button-primary" href="#/session/${id}">${SESSION.label(id)} <span aria-hidden="true">→</span></a></p>` : ''}
        <ol class="su-stepper" aria-label="${t('stepsLabel')}">${stepper}</ol>
        <div class="su-panel">${body}</div>
      </section>`;
  }

  function explanation(id, step) {
    const c = cs(id);
    if (!c.viewed[step]) {
      c.viewed[step] = true; markDay(); log('view', { c: id, s: step }); save();
    }
    if (!alt || alt.id !== id || alt.step !== step) alt = { id, step, i: 0 };
    const p = altParts(id, step);
    const other = step === 'sci' ? 'child' : 'sci';
    const next = step === 'sci' ? 'child' : 'understand';
    return `
      <h2 class="su-h2">${t('step_' + step)}</h2>
      <p class="su-note su-dari-note" id="su-dari-note"${p.dar ? '' : ' hidden'}>${t('dariMissing')}</p>
      <div class="su-prose" id="su-explain" tabindex="-1" data-note="concept/${id}/${step}">${p.body}</div>
      <div class="su-alt" id="su-alt">${p.bar}</div>
      <div class="su-actions">
        <a class="button button-primary" href="${stepHref(id, next)}">${t('readNext')} <span aria-hidden="true">→</span></a>
        <a class="text-link" href="${stepHref(id, other)}">${t(other === 'child' ? 'childToggle' : 'sciToggle')}</a>
      </div>`;
  }

  /* "Explain it differently": each concept may carry prepared alternative explanations,
       alt: [{ kind: 'analogy'|'visual'|'steps'|'proof'|'example', text: { fr, en, ar, ary? } }]
     Each one changes the teaching approach (an analogy, a mental picture, smaller steps, a proof,
     another example). They are written in advance, and the page says so. */
  const ALT_KINDS = ['analogy', 'visual', 'steps', 'proof', 'example'];
  let alt = null;
  const altList = (id) => (S.concepts[id].alt || []).filter((a) => a && a.text && ALT_KINDS.includes(a.kind));
  function altParts(id, step) {
    const con = S.concepts[id], alts = altList(id), i = alt && alt.id === id ? alt.i : 0;
    const more = (label) => `<button class="button su-button-ghost su-alt-btn" type="button" data-alt="next"><span class="su-alt-icon" aria-hidden="true"></span>${label}</button>`;
    if (!i || !alts[i - 1]) {
      return { body: L(con[step]), dar: missingDarija(con[step]), bar: alts.length ? more(t('altBtn')) : '' };
    }
    const a = alts[i - 1];
    return {
      body: `<p class="su-alt-head"><span class="su-alt-kind">${t('alt_' + a.kind)}</span><span class="su-muted">${t('altOf', { i, n: alts.length })}</span></p>${L(a.text)}`,
      dar: missingDarija(a.text),
      bar: `${i < alts.length ? more(t('altMore')) : ''}<button class="text-link su-alt-back" type="button" data-alt="back">${t('altBack')}</button><p class="su-muted su-alt-note">${t('altNote')}</p>`,
    };
  }
  function onAltClick(e) {
    const b = e.target.closest('[data-alt]');
    if (!b) return;
    const r = route();
    if (r.name !== 'learn' || !S.concepts[r.a]) return;
    const n = altList(r.a).length;
    alt = { id: r.a, step: r.b, i: b.dataset.alt === 'back' ? 0 : Math.min((alt && alt.id === r.a ? alt.i : 0) + 1, n) };
    const p = altParts(r.a, r.b), box = $('#su-explain');
    box.innerHTML = p.body; $('#su-alt').innerHTML = p.bar; $('#su-dari-note').hidden = !p.dar;
    typeset(box);
    box.classList.remove('su-swap'); void box.offsetWidth; box.classList.add('su-swap');
    box.focus({ preventScroll: true });
    if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  /* ───────── Quiz runner ───────── */
  let quiz = null;
  function startQuiz(opts) {
    quiz = Object.assign({ i: 0, results: [], mis: [], earned: 0 }, opts);
    quiz.orders = quiz.qs.map(() => shuffle([0, 1, 2, 3]));
    renderQuestion();
  }
  function recordFirst(q, correct, mis, stage) {
    const r = state.questions[q.id] || { attempts: 0, firstCorrect: 0, wrong: 0, firstEver: null };
    r.attempts += 1;
    if (correct) r.firstCorrect += 1; else r.wrong += 1;
    let gained = 0;
    if (r.firstEver === null) {
      r.firstEver = correct;
      if (correct) gained = addPoints(stage ? C.points[stage] : quiz.kind === 'challenge' ? C.points.challenge : C.points[quiz.stage]);
    }
    state.questions[q.id] = r;
    state.stats.first += 1; if (correct) state.stats.firstCorrect += 1;
    if (mis) state.misconceptions[mis] = (state.misconceptions[mis] || 0) + 1;
    if (LAB) LAB.seen(q, correct, mis);
    markDay(); save();
    return gained;
  }
  const noteC = (q) => (q.concept ? ` data-note-c="${q.concept}"` : '');
  function renderQuestion() {
    const host = $('#quiz'); if (!host) return;
    const q = quiz.qs[quiz.i], order = quiz.orders[quiz.i], n = quiz.qs.length;
    const intro = quiz.kind === 'challenge'
      ? `<div class="su-statement">${L(quiz.challenge.intro)}</div>`
      : `<h2 class="su-h2">${t('step_' + quiz.stage)}</h2><p class="su-muted">${t('stageIntro', { n, p: pct(C.thresholds[quiz.stage]) })}</p>`;
    host.innerHTML = `${intro}
      <div class="su-qhead"><span>${t('qOf', { i: quiz.i + 1, n })}</span><span class="su-dots" aria-hidden="true">${quiz.qs.map((_, k) => `<i class="${k < quiz.i ? (quiz.results[k] ? 'ok' : 'ko') : k === quiz.i ? 'cur' : ''}"></i>`).join('')}</span></div>
      <form class="su-q" novalidate>
        <fieldset>
          <legend class="su-stem" data-note="question/${q.id}/stem"${noteC(q)}>${L(q.stem)}</legend>
          <p class="su-qmeta"><span>${t('skill')} : ${L(q.skill)}</span><span>${t('difficulty')} : <span aria-hidden="true">${'●'.repeat(q.difficulty)}${'○'.repeat(3 - q.difficulty)}</span><span class="su-sr">${q.difficulty}/3</span></span></p>
          <div class="su-options">${order.map((oi, k) => `<label class="su-option" data-oi="${oi}"><input type="radio" name="opt" value="${oi}"><span class="su-letter" aria-hidden="true">${LETTERS[k]}</span><span class="su-otext">${L(q.options[oi].t)}</span></label>`).join('')}</div>
        </fieldset>
        <div class="su-feedback" aria-live="polite"></div>
        <div class="su-actions su-qactions"><button class="button button-primary" type="submit">${t('submit')}</button></div>
      </form>
      <div class="su-tutor-slot"></div>`;
    typeset(host);
    quiz.resolved = false;
    $('form.su-q', host).addEventListener('submit', onSubmit);
    // Optional "Je ne comprends pas" help (tutor.js). It sits outside the form and never touches scoring;
    // its open/level/step state is kept on the quiz so a language switch does not lose it.
    const help = S.tutor && S.tutor[q.id], qi = quiz.i, run = quiz;
    quiz.tutorUi = quiz.tutorUi || {};
    quiz.tutorApi = help && window.BleuTutor ? window.BleuTutor.mount($('.su-tutor-slot', host), help, {
      L, t, typeset, ui: quiz.tutorUi[qi] || (quiz.tutorUi[qi] = {}), canSolve: () => run.results[qi] !== undefined,
    }) : null;
  }
  function onSubmit(e) {
    e.preventDefault();
    if (quiz.resolved) return;
    const form = e.currentTarget, q = quiz.qs[quiz.i];
    const fb = $('.su-feedback', form), actions = $('.su-qactions', form);
    const sel = form.querySelector('input[name="opt"]:checked');
    if (!sel) { fb.innerHTML = `<p class="su-fb su-fb-warn">${t('chooseFirst')}</p>`; return; }
    const oi = Number(sel.value), correct = oi === q.answer;
    const mis = correct ? null : q.options[oi].mis;
    const first = quiz.results[quiz.i] === undefined;
    if (first) {
      quiz.results[quiz.i] = correct;
      if (mis) quiz.mis.push(mis);
      quiz.earned += recordFirst(q, correct, mis);
    }
    const label = form.querySelector(`label[data-oi="${oi}"]`);
    if (correct) {
      label.classList.add('is-correct');
      lockOptions(form);
      fb.innerHTML = `<div class="su-fb su-fb-ok" data-note="question/${q.id}/correction"${noteC(q)}><p><strong>${first ? t('correct') : t('correctRetry')}</strong></p><p>${L(q.explanation)}</p></div>`;
      resolve(form);
    } else {
      label.classList.add('is-wrong');
      sel.checked = false; sel.disabled = true;
      const tag = q.options[oi].mis, why = q.options[oi].why;
      fb.innerHTML = `<div class="su-fb su-fb-ko" data-note="question/${q.id}/mistake"${noteC(q)}><p><strong>${t('wrong')}</strong></p>${why ? `<p>${L(why)}</p>` : ''}${tag && S.misconceptions[tag] ? `<p class="su-mis">${t('misLabel')} : ${L(S.misconceptions[tag])}</p>` : ''}</div>`;
      actions.innerHTML = `<button class="button button-primary" type="submit">${t('retry')}</button><button class="button su-button-ghost" type="button" data-act="solution">${t('showSolution')}</button>`;
      actions.querySelector('[data-act="solution"]').addEventListener('click', () => showSolution(form));
    }
    typeset(fb);
    if (first && quiz.tutorApi) quiz.tutorApi.refresh();
  }
  function lockOptions(form) { form.querySelectorAll('input[name="opt"]').forEach((i) => { i.disabled = true; }); }
  function showSolution(form) {
    const q = quiz.qs[quiz.i], order = quiz.orders[quiz.i];
    lockOptions(form);
    form.querySelector(`label[data-oi="${q.answer}"]`).classList.add('is-correct');
    const fb = $('.su-feedback', form);
    fb.insertAdjacentHTML('beforeend', `<div class="su-fb su-fb-sol" data-note="question/${q.id}/correction"${noteC(q)}><p><strong>${t('solution')}</strong> · ${t('answerIs', { l: LETTERS[order.indexOf(q.answer)] })}</p><p>${L(q.explanation)}</p></div>`);
    typeset(fb);
    resolve(form);
  }
  function resolve(form) {
    quiz.resolved = true;
    const last = quiz.i === quiz.qs.length - 1;
    const actions = $('.su-qactions', form);
    actions.innerHTML = `<button class="button button-primary" type="button">${last ? t('finish') : t('next')} <span aria-hidden="true">→</span></button>`;
    const btn = actions.querySelector('button');
    btn.addEventListener('click', () => { if (last) finishQuiz(); else { quiz.i += 1; renderQuestion(); const s = $('#quiz .su-stem'); if (s) { s.setAttribute('tabindex', '-1'); s.focus(); } } });
    btn.focus();
  }
  // One finished attempt at a stage, from the quiz or from the paper session: same thresholds, same points.
  function passStage(id, stage, score) {
    const st = cs(id).stages[stage], prevAttempts = st.attempts, prevBest = st.best, wasPassed = st.passed;
    let bonus = 0;
    st.attempts += 1;
    if (prevAttempts > 0 && score > prevBest) bonus += addPoints(C.points.improvement);
    st.best = Math.max(st.best, score);
    const pass = score >= C.thresholds[stage] - 1e-9;
    if (pass && !wasPassed) {
      st.passed = true; bonus += addPoints(C.points.stagePass);
      if (stage === 'mastery') bonus += addPoints(C.points.conceptMastered);
    }
    log('stage', { c: id, s: stage, p: pct(score) });
    save();
    return { pass, bonus };
  }
  function finishQuiz() {
    quiz.finished = true;
    const n = quiz.qs.length, c = quiz.results.filter(Boolean).length, score = c / n;
    let bonus = 0;
    if (quiz.kind === 'stage') {
      const r = passStage(quiz.cid, quiz.stage, score); bonus += r.bonus; const pass = r.pass;
      renderStageResult(pass, c, n, score, quiz.earned + bonus);
    } else {
      const ch = state.challenges[quiz.challenge.id] || { attempts: 0, best: 0, last: null };
      if (ch.attempts > 0 && score > ch.best) bonus += addPoints(C.points.improvement);
      ch.attempts += 1; ch.best = Math.max(ch.best, score);
      ch.last = { at: Date.now(), results: quiz.results.slice(), mis: quiz.mis.slice() };
      state.challenges[quiz.challenge.id] = ch;
      log('ch', { p: pct(score) });
      save();
      renderReport(quiz.challenge, ch.last, quiz.earned + bonus);
    }
  }
  function misList(tags) {
    const counts = {};
    tags.forEach((m) => { counts[m] = (counts[m] || 0) + 1; });
    const keys = Object.keys(counts);
    if (!keys.length) return `<p class="su-muted">${t('none')}</p>`;
    return `<ul class="su-list">${keys.map((k) => `<li>${L(S.misconceptions[k])}${counts[k] > 1 ? ` <span class="su-muted">(${t('times', { n: counts[k] })})</span>` : ''}</li>`).join('')}</ul>`;
  }
  function renderStageResult(pass, c, n, score, gained) {
    const id = quiz.cid, stage = quiz.stage;
    // With prerequisites the next open concept isn't always the next one in the list.
    const nextC = currentConcept();
    // Mastering the last concept of a part opens that part's challenge.
    const chHere = S.challenges.find((ch) => ch.requires[ch.requires.length - 1] === id && challengeReady(ch));
    let cta;
    if (!pass) cta = `<button class="button button-primary" type="button" data-act="retake">${t('retake')}</button><a class="text-link" href="${stepHref(id, 'sci')}">${t('step_sci')}</a>`;
    else if (stage !== 'mastery') cta = `<a class="button button-primary" href="${stepHref(id, STAGES[STAGES.indexOf(stage) + 1])}">${t('nextStep')} <span aria-hidden="true">→</span></a><button class="button su-button-ghost" type="button" data-act="retake">${t('retake')}</button>`;
    else {
      const chLink = chHere ? `<a class="button ${nextC ? 'su-button-ghost' : 'button-primary'}" href="#/challenge/${chHere.id}">${t('chStart')} · ${L(chHere.title)}</a>` : '';
      const next = nextC ? `<a class="button button-primary" href="${stepHref(nextC, 'sci')}">${t('nextConcept')} <span aria-hidden="true">→</span></a>` : (chHere ? '' : `<a class="button button-primary" href="#/challenge">${t('chTitle')} <span aria-hidden="true">→</span></a>`);
      cta = `${next}${chLink}<button class="button su-button-ghost" type="button" data-act="retake">${t('retake')}</button>`;
    }
    const host = $('#quiz');
    host.innerHTML = `
      <div class="su-result ${pass ? 'is-pass' : 'is-fail'}">
        <h2 class="su-h2" tabindex="-1">${t('resultTitle')}</h2>
        <p class="su-score">${t('score', { c, n, p: pct(score) })}</p>
        <p class="su-fb ${pass ? 'su-fb-ok' : 'su-fb-ko'}">${pass ? (stage === 'mastery' ? t('mastered') : t('passed')) : t('failed', { p: pct(C.thresholds[stage]) })}</p>
        ${gained ? `<p class="su-points">${t('pointsEarned', { p: gained })}</p>` : ''}
        <h3 class="su-h3">${t('misSeen')}</h3>${misList(quiz.mis)}
        <div class="su-actions">${cta}</div>
      </div>`;
    typeset(host);
    const rt = host.querySelector('[data-act="retake"]');
    if (rt) rt.addEventListener('click', () => startStage(id, stage));
    host.querySelector('h2').focus();
    refreshChrome();
  }
  function startStage(id, stage) { startQuiz({ kind: 'stage', cid: id, stage, qs: S.concepts[id].stages[stage].map((q) => Object.assign({ concept: id }, q)) }); }

  /* ───────── Challenge ───────── */
  // Challenges are always open; "ready" (all its concepts mastered) only drives the suggestions.
  const challengeReady = (ch) => ch.requires.every(isMastered);
  const challengeOpen = () => true;
  function challengeStatus(ch) {
    const rec = state.challenges[ch.id];
    if (!rec) return 'new';
    return rec.best >= C.thresholds.challenge ? 'passed' : 'attempted';
  }
  function challengeList() {
    return `<p class="su-muted">${t('chListIntro')}</p><ol class="su-path su-path-ch">${S.challenges.map((ch) => {
      const st = challengeStatus(ch), rec = state.challenges[ch.id];
      const req = t('conceptRange', { a: cnum(ch.requires[0]), b: cnum(ch.requires[ch.requires.length - 1]) });
      const inner = `<span class="su-path-num" aria-hidden="true">★</span><span class="su-path-body"><span class="su-path-title">${L(ch.title)}</span><span class="su-muted">${req}${rec ? ' · ' + t('chBest', { p: pct(rec.best) }) : ''}</span></span>${badge(st)}`;
      return `<li class="su-path-item is-${st}"><a href="#/challenge/${ch.id}">${inner}</a></li>`;
    }).join('')}</ol>`;
  }
  function viewChallengeIndex() {
    return `
      <section class="su-block">
        <p class="su-crumb"><a href="#/overview">${t('tabPath')}</a> <span aria-hidden="true">/</span> ${t('chTitle')}</p>
        <h1 class="su-h1">${t('chTitle')}</h1>
        ${challengeList()}
      </section>`;
  }
  function viewChallenge(id) {
    const ch = S.challenges.find((c) => c.id === id);
    if (!ch) return viewChallengeIndex();
    const rec = state.challenges[ch.id];
    const open = challengeOpen(ch);
    return `
      <section class="su-block">
        <p class="su-crumb"><a href="#/overview">${t('tabPath')}</a> <span aria-hidden="true">/</span> <a href="#/challenge">${t('chTitle')}</a></p>
        <h1 class="su-h1">${L(ch.title)}</h1>
        <p class="su-muted">${rec ? t('chBest', { p: pct(rec.best) }) : t('chNever')}</p>
        <div class="su-panel" id="ch-panel">
          ${open ? `<div class="su-statement">${L(ch.intro)}</div><p class="su-muted">${t('stageIntro', { n: ch.questions.length, p: pct(C.thresholds.challenge) })}</p>
            <div class="su-actions"><button class="button button-primary" type="button" data-act="start-ch">${rec ? t('chRetake') : t('chStart')} <span aria-hidden="true">→</span></button></div>
            ${rec && rec.last ? `<div id="last-report"></div>` : ''}
            ${challengeReady(ch) ? '' : `<p class="su-muted su-tip">${t('chLocked')}</p><ul class="su-list">${ch.requires.map((c) => `<li><a class="text-link" href="${stepHref(c, nextStep(c))}">${t('conceptN', { n: cnum(c) })} · ${ctitle(c)}</a> ${badge(status(c))}</li>`).join('')}</ul>`}`
          : `<p class="su-note su-note-lock">${t('chLocked')}</p><ul class="su-list">${ch.requires.map((c) => `<li>${t('conceptN', { n: cnum(c) })} · ${ctitle(c)} ${badge(status(c))}</li>`).join('')}</ul>`}
        </div>
      </section>`;
  }
  function reportHtml(ch, last, gained) {
    const qs = ch.questions, res = last.results;
    const right = res.filter(Boolean).length;
    const byConcept = {};
    qs.forEach((q, k) => { (byConcept[q.concept] = byConcept[q.concept] || []).push(res[k]); });
    const masteredIn = Object.keys(byConcept).filter((c) => byConcept[c].every(Boolean));
    const revise = Object.keys(byConcept).filter((c) => byConcept[c].some((x) => !x));
    const repeated = Object.keys(state.misconceptions).filter((m) => state.misconceptions[m] >= 2 && last.mis.includes(m));
    const recommend = revise.slice().sort((a, b) => weakness(b) - weakness(a));
    const cl = (arr) => (arr.length ? `<ul class="su-list">${arr.map((c) => `<li>${t('conceptN', { n: cnum(c) })} · ${ctitle(c)}</li>`).join('')}</ul>` : `<p class="su-muted">${t('none')}</p>`);
    const score = right / qs.length;
    return `
      <div class="su-result ${score >= C.thresholds.challenge ? 'is-pass' : 'is-fail'}">
        <h2 class="su-h2" tabindex="-1">${t('rpTitle')}</h2>
        <p class="su-muted">${fmtTime(last.at)}</p>
        <div class="su-tiles su-tiles-2"><div class="su-tile"><span>${t('rpCorrect')}</span><strong>${right}</strong></div><div class="su-tile"><span>${t('rpWrong')}</span><strong>${qs.length - right}</strong></div></div>
        <p class="su-score">${t('score', { c: right, n: qs.length, p: pct(score) })}</p>
        ${gained ? `<p class="su-points">${t('pointsEarned', { p: gained })}</p>` : ''}
        <h3 class="su-h3">${t('rpMastered')}</h3>${cl(masteredIn)}
        <h3 class="su-h3">${t('rpRevise')}</h3>${cl(revise)}
        <h3 class="su-h3">${t('rpMis')}</h3>${repeated.length ? `<ul class="su-list">${repeated.map((m) => `<li>${L(S.misconceptions[m])} <span class="su-muted">(${t('times', { n: state.misconceptions[m] })})</span></li>`).join('')}</ul>` : `<p class="su-muted">${t('none')}</p>`}
        <h3 class="su-h3">${t('rpRecommend')}</h3>
        ${recommend.length ? `<div class="su-actions su-wrap">${recommend.map((c) => `<a class="button su-button-ghost" href="${stepHref(c, 'sci')}">${t('revisit')} : ${ctitle(c)}</a>`).join('')}</div>` : `<p class="su-muted">${t('none')}</p>`}
      </div>`;
  }
  function renderReport(ch, last, gained) {
    const panel = $('#ch-panel');
    panel.innerHTML = reportHtml(ch, last, gained) + `<div class="su-actions"><button class="button button-primary" type="button" data-act="start-ch">${t('chRetake')}</button></div>`;
    typeset(panel);
    bindChallenge(ch);
    panel.querySelector('h2').focus();
    refreshChrome();
  }
  function bindChallenge(ch) {
    const b = document.querySelector('[data-act="start-ch"]');
    if (b) b.addEventListener('click', () => {
      $('#ch-panel').innerHTML = '<div id="quiz"></div>';
      startQuiz({ kind: 'challenge', challenge: ch, qs: ch.questions.slice() });
    });
    const lr = $('#last-report');
    if (lr && state.challenges[ch.id]) { lr.innerHTML = reportHtml(ch, state.challenges[ch.id].last, 0); typeset(lr); }
  }

  /* ───────── Flashcards ───────── */
  function viewCards() {
    const q = dueCards();
    const anyAvail = S.flashcards.some((c) => contentViewed(c.concept));
    let body;
    if (!anyAvail) body = `<p class="su-note su-note-lock">${t('fcLocked')}</p>`;
    else if (!q.length) {
      const next = S.flashcards.filter((c) => state.cards[c.id] && contentViewed(c.concept)).map((c) => state.cards[c.id].due).sort((a, b) => a - b)[0];
      body = `<p class="su-note su-note-ok">${t('fcNone')}${next ? ' ' + t('fcNext', { d: fmtTime(next) }) : ''}</p>`;
    } else {
      const c = q[0], rec = state.cards[c.id];
      body = `
        <p class="su-muted">${t('fcDue', { n: q.length })} · ${t('fcNewLeft', { n: newCardsLeft() })}</p>
        <div class="su-card" data-id="${c.id}">
          <div class="su-card-inner">
            <div class="su-card-face su-card-front"><p class="su-card-kind">${t('kind_' + c.kind)} · ${t('conceptN', { n: cnum(c.concept) })}</p><p class="su-card-text">${L(c.front)}</p></div>
            <div class="su-card-face su-card-back" aria-hidden="true"><p class="su-card-kind">${t('back')}</p><div class="su-card-text">${L(c.back)}</div></div>
          </div>
        </div>
        <div class="su-actions su-card-actions"><button class="button button-primary" type="button" data-act="flip">${t('flip')}</button></div>
        <div class="su-grades" hidden>${['again', 'hard', 'good', 'easy'].map((g) => `<button class="su-grade su-grade-${g}" type="button" data-grade="${g}"><strong>${t(g)}</strong><span>${previewIvl(rec, g)}</span></button>`).join('')}</div>`;
    }
    return `
      <section class="su-block">
        <h1 class="su-h1">${t('fcTitle')}</h1>
        <p class="su-lead">${t('fcIntro')}</p>
        <div class="su-panel" id="cards-panel">${body}</div>
      </section>`;
  }
  function bindCards() {
    const card = $('.su-card'); if (!card) return;
    const flipBtn = $('[data-act="flip"]');
    flipBtn.addEventListener('click', () => {
      card.classList.add('is-flipped');
      $('.su-card-front', card).setAttribute('aria-hidden', 'true');
      $('.su-card-back', card).removeAttribute('aria-hidden');
      flipBtn.parentElement.hidden = true;
      const g = $('.su-grades'); g.hidden = false; g.querySelector('[data-grade="good"]').focus();
    });
    document.querySelectorAll('[data-grade]').forEach((b) => b.addEventListener('click', () => {
      const id = card.dataset.id, grade = b.dataset.grade;
      const prev = state.cards[id];
      if (!prev) { if (state.newCards.day !== today()) state.newCards = { day: today(), n: 0 }; state.newCards.n += 1; }
      const firstToday = !prev || today(prev.last) !== today();
      state.cards[id] = schedule(prev, grade);
      if (firstToday) addPoints(grade === 'good' || grade === 'easy' ? C.points.cardGood : grade === 'hard' ? C.points.cardHard : 0);
      markDay(); log('card', { g: grade }); save();
      render();
    }));
  }

  /* ───────── Active recall ───────── */
  function viewRecall() {
    const q = recallQueue();
    const anyAvail = S.recall.some((r) => contentViewed(r.concept));
    let body;
    if (!anyAvail) body = `<p class="su-note su-note-lock">${t('rcLocked')}</p>`;
    else if (!q.length) body = `<p class="su-note su-note-ok">${t('rcNone')}</p>`;
    else {
      const { item, tags } = q[0];
      body = `
        <p class="su-muted">${t('fcDue', { n: q.length })}</p>
        <div class="su-recall" data-id="${item.id}">
          <p class="su-card-kind">${t('kind_' + item.kind)} · ${t('conceptN', { n: cnum(item.concept) })} · ${ctitle(item.concept)} ${tags.map((g) => `<span class="su-tag su-tag-${g}">${t('why_' + g)}</span>`).join('')}</p>
          <div class="su-recall-q" data-note="recall/${item.id}/question" data-note-c="${item.concept}">${L(item.q)}</div>
          <label class="su-sr" for="rc-answer">${t('rcAnswerLabel')}</label>
          <textarea id="rc-answer" class="su-textarea" rows="4" placeholder="${t('rcPlaceholder')}"></textarea>
          <div class="su-actions"><button class="button button-primary" type="button" data-act="reveal">${t('reveal')}</button></div>
          <div class="su-recall-answer" hidden>
            <h2 class="su-h3">${t('model')}</h2>
            <div class="su-prose">${L(item.a)}</div>
            <p class="su-muted">${t('rcHow')}</p>
            <div class="su-grades su-grades-3">${[['again', 'forgot'], ['hard', 'partial'], ['good', 'recalled']].map(([g, k]) => `<button class="su-grade su-grade-${g}" type="button" data-rgrade="${g}"><strong>${t(k)}</strong><span>${previewIvl(state.recall[item.id], g)}</span></button>`).join('')}</div>
          </div>
        </div>`;
    }
    return `
      <section class="su-block">
        <div class="su-head-pic"><div><h1 class="su-h1">${t('rcTitle')}</h1>
        <p class="su-lead">${t('rcIntro')}</p></div>${pic('paper_first_calculations', 1280, 960)}</div>
        <div class="su-panel">${body}</div>
      </section>`;
  }
  function bindRecall() {
    const box = $('.su-recall'); if (!box) return;
    $('[data-act="reveal"]', box).addEventListener('click', (e) => {
      e.currentTarget.parentElement.hidden = true;
      const a = $('.su-recall-answer', box); a.hidden = false; a.querySelector('h2').setAttribute('tabindex', '-1'); a.querySelector('h2').focus();
    });
    box.querySelectorAll('[data-rgrade]').forEach((b) => b.addEventListener('click', () => {
      const id = box.dataset.id, grade = b.dataset.rgrade, prev = state.recall[id];
      gradeRecall(id, grade, prev);
      render();
    }));
  }
  function gradeRecall(id, grade, prev) {
    const firstToday = !prev || today(prev.last) !== today();
    state.recall[id] = schedule(prev, grade);
    if (firstToday) addPoints(grade === 'good' ? C.points.recallGood : grade === 'hard' ? C.points.recallHard : 0);
    markDay(); log('recall', { g: grade }); save();
  }

  /* ───────── Paper & pen exam ("Examen" tab, learn/paper-exam.js): only for courses that provide S.papers ───────── */
  const EXAM = S.papers && window.BP_PAPER ? window.BP_PAPER.create({
    papers: S.papers, L, lang, typeset, src: '../learn/img/', kit: 'kit', cls: ['button button-primary', 'button su-button-ghost'], exit: { href: '#/overview', get label() { return t('tabPath'); } },
    pics: { cover: ['paper_first_kit', 1296, 960], report: ['paper_first_solving', 1200, 900], mark: ['paper_first_feedback', 1200, 900], good: ['bleupanda_celebrating', 1024, 1024], low: ['bleupanda_encouraging', 1024, 1024] },
    get: () => state.exam, set: (x) => { state.exam = x; save(); },
    check: (f, v) => { const x = window.SuLab.parseNum(v); return f.tol && Math.abs(x - f.v) <= f.tol ? 'ok' : window.SuLab.judge(v, f.v); },
    concept: (id) => ({ title: L(outline(id).title), href: '#/lab/' + id }),
    // The mark decides when each concept comes back. It never raises the level: only checked questions do.
    done: (r, first) => { if (!first) return; Object.keys(r.by).forEach((c) => { if (LAB) { LAB.LEARN.load(); LAB.LEARN.observe(c, 'paper'); LAB.LEARN.reviewed(c, r.by[c][0] / r.by[c][1], Date.now()); } }); markDay(); save(); },
  }) : null;

  /* ───────── Learning methods ("Séance" tab, suites/lab.js): only for courses that provide S.lab ───────── */
  const LAB = S.lab && window.SuLab && window.BP_ENGINE ? window.SuLab.create({
    L, t, typeset, lang, state: () => state, save, mastered: isMastered, markDay: () => { markDay(); save(); },
    record: recordFirst, recall: (id, grade) => gradeRecall(id, grade, state.recall[id]),
  }) : null;

  /* ───────── Paper-First session (learn/paper-session.js): the main way through every concept of every course ───────── */
  const SESSION = window.BP_SESSION ? window.BP_SESSION.create({
    S, L, lang, typeset, save, flash, state: () => state, num: cnum, title: ctitle, mastered: isMastered,
    record: (q, ok, mis, stage) => recordFirst(q, ok, mis, stage),
    grade: (id, g) => gradeRecall(id, g, state.recall[id]),
    viewed: (id, step) => { const c = cs(id); if (!c.viewed[step]) { c.viewed[step] = true; markDay(); log('view', { c: id, s: step }); save(); } },
    finish: (id, stage, results) => passStage(id, stage, results.filter(Boolean).length / results.length).pass,
    next: (id) => PATH.slice(PATH.indexOf(id) + 1).find((x) => !isMastered(x)) || PATH.find((x) => x !== id && !isMastered(x)) || null,
  }) : null;

  /* ───────── Teacher's notebook ("Cahier du prof" tab, learn/notebook.js): only for courses that provide S.notebook ───────── */
  const BOOK = S.notebook && window.BP_NOTEBOOK ? window.BP_NOTEBOOK.create({ book: S.notebook, L, lang, typeset, save, state: () => state, touch: markDay }) : null;

  /* ───────── Dashboard ───────── */
  function streak() {
    const set = new Set(state.days);
    let d = new Date(); let n = 0;
    if (!set.has(today(d))) d = new Date(d.getTime() - DAY);
    while (set.has(today(d))) { n += 1; d = new Date(d.getTime() - DAY); }
    return n;
  }
  function actText(a) {
    const g = { again: t('again'), hard: t('hard'), good: t('good'), easy: t('easy') };
    if (a.type === 'view') return t('act_view', { c: `${t('conceptN', { n: cnum(a.c) })} (${t('step_' + a.s)})` });
    if (a.type === 'stage') return t('act_stage', { s: t('step_' + a.s), c: t('conceptN', { n: cnum(a.c) }), p: a.p });
    if (a.type === 'card') return t('act_card', { g: g[a.g] });
    if (a.type === 'recall') return t('act_recall', { g: { again: t('forgot'), hard: t('partial'), good: t('recalled') }[a.g] });
    if (a.type === 'ch') return t('act_ch', { p: a.p });
    return '';
  }
  function viewDashboard() {
    const qs = allQuestions();
    const solved = qs.filter((q) => state.questions[q.id] && state.questions[q.id].firstCorrect > 0).length;
    const learned = S.flashcards.filter((c) => state.cards[c.id] && state.cards[c.id].reps > 0).length;
    const acc = state.stats.first ? state.stats.firstCorrect / state.stats.first : null;
    const masteredN = PATH.filter(isMastered).length;
    const pending = dueCards().length;
    const weak = weakConcepts();
    const mis = Object.keys(state.misconceptions).sort((a, b) => state.misconceptions[b] - state.misconceptions[a]).slice(0, 6);
    const tile = (label, value) => `<div class="su-tile"><span>${label}</span><strong>${value}</strong></div>`;
    return `
      <section class="su-block">
        <h1 class="su-h1">${t('dashTitle')}</h1>
        <div class="su-tiles">
          ${tile(t('barOverall'), pct(overallProgress()) + ' %')}
          ${tile(t('conceptsDone'), `${masteredN} / ${PATH.length}`)}
          ${tile(t('accuracy'), acc === null ? '–' : pct(acc) + ' %')}
          ${tile(t('streak'), t('streakDays', { n: streak() }))}
          ${tile(t('pendingCards'), pending)}
          ${tile(t('points'), state.points)}
        </div>
        <div class="su-bars">
          ${bar(overallProgress(), t('barOverall'))}
          ${bar(solved / qs.length, `${t('barExercises')} (${solved}/${qs.length})`)}
          ${bar(learned / S.flashcards.length, `${t('barCards')} (${learned}/${S.flashcards.length})`)}
        </div>
        <h2 class="su-h2">${t('statusTable')}</h2>
        <div class="su-table-wrap"><table class="su-table">
          <thead><tr><th scope="col">${t('colConcept')}</th><th scope="col">${t('colStatus')}</th><th scope="col">${t('colAcc')}</th><th scope="col">${t('colProgress')}</th></tr></thead>
          <tbody>${PATH.map((id) => { const a = conceptAccuracy(id); return `<tr><th scope="row">${cnum(id)}. ${ctitle(id)}</th><td>${badge(status(id))}</td><td>${a === null ? '–' : pct(a) + ' %'}</td><td><span class="su-mini-track" aria-hidden="true"><span style="width:${pct(conceptProgress(id))}%"></span></span> ${pct(conceptProgress(id))} %</td></tr>`; }).join('')}</tbody>
        </table></div>
        <div class="su-grid-2">
          <div><h2 class="su-h2">${t('weak')}</h2>${weak.length ? `<ul class="su-list">${weak.map((id) => `<li><a href="${stepHref(id, 'sci')}">${cnum(id)}. ${ctitle(id)}</a></li>`).join('')}</ul>` : `<p class="su-muted">${t('weakNone')}</p>`}</div>
          <div><h2 class="su-h2">${t('misTitle')}</h2>${mis.length ? `<ul class="su-list">${mis.map((m) => `<li>${L(S.misconceptions[m])} <span class="su-muted">(${t('times', { n: state.misconceptions[m] })})</span></li>`).join('')}</ul>` : `<p class="su-muted">${t('misNone')}</p>`}</div>
        </div>
        <h2 class="su-h2">${t('recent')}</h2>
        ${state.activity.length ? `<ul class="su-activity">${state.activity.slice(0, 10).map((a) => `<li><span>${actText(a)}</span><time datetime="${new Date(a.at).toISOString()}">${fmtTime(a.at)}</time></li>`).join('')}</ul>` : `<p class="su-muted">${t('recentNone')}</p>`}
        <h2 class="su-h2" id="backup-h">${t('bkTitle')}</h2>
        <div class="su-panel su-backup" aria-labelledby="backup-h">
          <p class="su-muted">${t('bkIntro')}</p>
          <div class="su-actions su-wrap">
            <button class="button button-primary" type="button" data-act="export">${t('bkExport')}</button>
            <label class="button su-button-ghost su-file"><input type="file" accept="application/json,.json" data-act="import" class="su-sr">${t('bkImport')}</label>
            ${hasUndo() ? `<button class="button su-button-ghost" type="button" data-act="undo-import">${t('bkUndo')}</button>` : ''}
          </div>
          <div id="bk-panel" aria-live="polite"></div>
        </div>
        <div class="su-actions su-reset"><button class="button su-button-danger" type="button" data-act="reset">${t('reset')}</button></div>
      </section>`;
  }
  /* ───────── Backup: export / import every course on this site ───────── */
  // A backup holds every course key found in localStorage (bleuupanda.<course>.v1), so it covers all courses,
  // not only the one on screen. Importing replaces the courses it contains (after confirmation) and leaves the others alone.
  const BK_FORMAT = 'bleuupanda-progress', BK_SCHEMA = 1, UNDO_KEY = 'bleuupanda.import-undo';
  const COURSE_KEY = /^bleuupanda\.([a-z0-9-]+)\.v1$/;
  function courseKeys() {
    const out = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (COURSE_KEY.test(k)) out.push(k); } } catch (e) { /* storage blocked */ }
    return out.sort();
  }
  function summary(s) {
    const mastered = Object.values(s.concepts || {}).filter((c) => c.stages && c.stages.mastery && c.stages.mastery.passed).length;
    return t('bkSummary', { p: s.points || 0, m: mastered, q: Object.keys(s.questions || {}).length, c: Object.keys(s.cards || {}).length });
  }
  function exportBackup() {
    save();
    const courses = {};
    courseKeys().forEach((k) => {
      try { const d = parseState(localStorage.getItem(k)); courses[k.match(COURSE_KEY)[1]] = { storageKey: k, schema: d.v, data: d }; }
      catch (e) { /* an unreadable course is left out rather than exported broken */ }
    });
    let theme = null; try { theme = localStorage.getItem('bleuupanda.theme'); } catch (e) { /* ignore */ }
    const backup = { format: BK_FORMAT, schema: BK_SCHEMA, exportedAt: new Date().toISOString(), courses, preferences: { theme } };
    const blob = new Blob([JSON.stringify(backup, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `bleuupanda-progress-${today()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    flash(t('bkExported', { n: Object.keys(courses).length }));
  }
  // Returns { courses: [{ id, key, data }], theme } or throws an Error whose message is an i18n key.
  function readBackup(text) {
    let b;
    try { b = JSON.parse(text); } catch (e) { throw new Error('bkErrJson'); }
    if (!isObj(b) || b.format !== BK_FORMAT) throw new Error('bkErrFormat');
    if (!Number.isInteger(b.schema) || b.schema > BK_SCHEMA) throw new Error('bkErrNewer');
    if (!isObj(b.courses) || !Object.keys(b.courses).length) throw new Error('bkErrEmpty');
    const courses = Object.keys(b.courses).map((id) => {
      const entry = b.courses[id];
      const key = `bleuupanda.${id}.v1`;
      if (!/^[a-z0-9-]+$/.test(id) || !isObj(entry) || !isObj(entry.data)) throw new Error('bkErrCourse');
      let data;
      try { data = parseState(JSON.stringify(Object.assign({}, entry.data, { course: id }))); }
      catch (e) { throw new Error(/newer/.test(e.message) ? 'bkErrNewer' : 'bkErrCourse'); }
      return { id, key, data };
    });
    return { courses, theme: b.preferences && ['light', 'dark'].includes(b.preferences.theme) ? b.preferences.theme : null };
  }
  function showImportPlan(plan) {
    const panel = $('#bk-panel');
    const rows = plan.courses.map((c) => {
      let cur = null; try { const raw = localStorage.getItem(c.key); if (raw) cur = parseState(raw); } catch (e) { cur = null; }
      return `<li><strong>${c.id}</strong> · ${t('bkFromFile')} : ${summary(c.data)}<br><span class="su-muted">${cur ? `${t('bkNow')} : ${summary(cur)} — ${t('bkReplaced')}` : t('bkNew')}</span></li>`;
    }).join('');
    panel.innerHTML = `<div class="su-note su-note-lock"><p><strong>${t('bkConfirmTitle')}</strong></p><ul class="su-list">${rows}</ul><p>${t('bkConfirmText')}</p>
      <div class="su-actions su-wrap"><button class="button button-primary" type="button" data-act="bk-apply">${t('bkApply')}</button><button class="button su-button-ghost" type="button" data-act="bk-cancel">${t('bkCancel')}</button></div></div>`;
    typeset(panel);
    panel.querySelector('[data-act="bk-apply"]').addEventListener('click', () => applyImport(plan));
    panel.querySelector('[data-act="bk-cancel"]').addEventListener('click', () => { panel.innerHTML = `<p class="su-muted">${t('bkCancelled')}</p>`; });
    panel.querySelector('[data-act="bk-apply"]').focus();
  }
  function applyImport(plan) {
    const undo = { at: Date.now(), keys: {} };
    try {
      plan.courses.forEach((c) => { undo.keys[c.key] = localStorage.getItem(c.key); });
      localStorage.setItem(UNDO_KEY, JSON.stringify(undo));
      plan.courses.forEach((c) => {
        // The backup replaces the course's progress, so points and activity can't be counted twice.
        // The language chosen on this device wins over the one stored in the file.
        let keepLang = null; try { const raw = localStorage.getItem(c.key); if (raw) keepLang = JSON.parse(raw).lang; } catch (e) { /* ignore */ }
        const d = Object.assign({}, c.data, { lang: keepLang || c.data.lang || 'fr' });
        localStorage.setItem(c.key, JSON.stringify(d));
      });
      if (plan.theme && !localStorage.getItem('bleuupanda.theme')) localStorage.setItem('bleuupanda.theme', plan.theme);
    } catch (e) { $('#bk-panel').innerHTML = `<p class="su-note su-note-lock">${t('bkErrWrite')}</p>`; return; }
    state = load();
    render();
    flash(t('bkDone', { n: plan.courses.length }));
  }
  function hasUndo() { try { return !!localStorage.getItem(UNDO_KEY); } catch (e) { return false; } }
  function undoImport() {
    try {
      const u = JSON.parse(localStorage.getItem(UNDO_KEY));
      Object.keys(u.keys).forEach((k) => { if (u.keys[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, u.keys[k]); });
      localStorage.removeItem(UNDO_KEY);
    } catch (e) { flash(t('bkErrWrite')); return; }
    state = load(); render(); flash(t('bkUndone'));
  }
  function bindDashboard() {
    const ex = $('[data-act="export"]'); if (ex) ex.addEventListener('click', exportBackup);
    const im = $('[data-act="import"]');
    if (im) im.addEventListener('change', () => {
      const f = im.files && im.files[0]; im.value = '';
      if (!f) return;
      const panel = $('#bk-panel');
      if (f.size > 5e6) { panel.innerHTML = `<p class="su-note su-note-lock">${t('bkErrBig')}</p>`; return; }
      f.text().then((txt) => {
        try { showImportPlan(readBackup(txt)); } catch (e) { panel.innerHTML = `<p class="su-note su-note-lock">${t(e.message)} ${t('bkUntouched')}</p>`; }
      }, () => { panel.innerHTML = `<p class="su-note su-note-lock">${t('bkErrJson')} ${t('bkUntouched')}</p>`; });
    });
    const un = $('[data-act="undo-import"]');
    if (un) un.addEventListener('click', () => { if (window.confirm(t('bkUndoConfirm'))) undoImport(); });
    const b = $('[data-act="reset"]');
    if (b) b.addEventListener('click', () => {
      if (!window.confirm(t('resetConfirm'))) return;
      const l = state.lang; state = blank(); state.lang = l; save(); flash(t('resetDone')); render();
    });
  }

  /* ───────── One piece of the course, to read again beside its Sticky Notes (app/notes.js). Nothing is scored here. ───────── */
  const NOTE_UI = { fr: ['Relire', 'Correction', 'Étape {i}', 'Réponse', 'Ouvrir le concept', 'Mes notes', 'Ce contenu n’existe plus dans le cours. Ta note est toujours dans « Mes notes ».'], en: ['Read again', 'Correction', 'Step {i}', 'Answer', 'Open the concept', 'My notes', 'This content is no longer in the course. Your note is still in “My notes”.'], ar: ['إعادة القراءة', 'التصحيح', 'المرحلة {i}', 'الجواب', 'افتح المفهوم', 'ملاحظاتي', 'لم يعد هذا المحتوى في الدرس. ملاحظتك ما زالت في «ملاحظاتي».'] };
  function viewNote(kind, id) {
    const u = NOTE_UI[lang() === 'ary' ? 'ar' : lang()] || NOTE_UI.fr, q = kind === 'question' && allQuestions().find((x) => x.id === id), r = kind === 'recall' && S.recall.find((x) => x.id === id);
    const pap = kind === 'exam' && (S.papers || []).find((p) => id.startsWith(p.id + '.')), [pi, qi] = pap ? id.slice(pap.id.length + 1).split('.') : [], ex = pap && pap.parts[pi] && pap.parts[pi].q[qi], c = kind === 'concept' && S.concepts[id] ? id : q ? q.concept : r ? r.concept : ex ? ex.c : null;
    const part = (h, a, html, open) => `<details class="su-panel"${open ? ' open' : ''}><summary><strong>${h}</strong></summary><div class="su-prose" data-note="${kind}/${id}/${a}">${html}</div></details>`;
    let body = `<p class="su-note">${u[6]}</p>`;
    if (kind === 'concept' && c) body = ['sci', 'child'].map((k, i) => part(t('step_' + k), k, L(S.concepts[id][k]), !i)).join('');
    else if (q) { const x = (S.tutor || {})[q.id] || {}, ch = S.challenges.find((k) => k.questions.includes(q)); body = `${ch ? `<div class="su-statement">${L(ch.intro)}</div>` : ''}<div class="su-panel"><div class="su-stem" data-note="question/${id}/stem">${L(q.stem)}</div></div>${(x.guidedSteps || []).map((g, i) => part(u[2].replace('{i}', i + 1) + ' · ' + L(g.goal), 'step-' + (i + 1), L(g.text))).join('')}${part(u[1], 'correction', `<p><strong>${L(q.options[q.answer].t)}</strong></p>${x.completeSolution ? L(x.completeSolution) : `<p>${L(q.explanation)}</p>`}`)}`; }
    else if (r) body = `<div class="su-panel"><div class="su-stem" data-note="recall/${id}/question">${L(r.q)}</div></div>${part(u[3], 'answer', L(r.a))}`;
    else if (ex) body = `<div class="su-panel"><div class="su-stem" data-note="exam/${id}/question">${L(ex.ask)}</div></div>${part(u[1], 'correction', L(ex.sol))}`;
    return `<section class="su-block su-again"${c ? ` data-note-c="${c}"` : ''}><p class="su-crumb"><a href="../app/index.html#/notes">${u[5]}</a></p><h1 class="su-h1" tabindex="-1">${c && S.concepts[c] ? ctitle(c) : u[0]}</h1>${body}${c && S.concepts[c] ? `<p class="su-actions"><a class="button button-primary" href="#/${SESSION ? 'session' : 'learn'}/${c}">${u[4]}</a></p>` : ''}</section>`;
  }

  /* ───────── Chrome, router ───────── */
  function route() {
    const parts = (location.hash || '#/overview').replace(/^#\/?/, '').split('/');
    return { name: parts[0] || 'overview', a: parts[1], b: parts[2] };
  }
  function refreshChrome() {
    document.documentElement.lang = lang();
    document.documentElement.dir = isRtl() ? 'rtl' : 'ltr';
    document.title = `${t('pageTitle')} | bleuupanda`;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nLabel)); });
    const r = route().name;
    const map = { overview: 'overview', learn: 'overview', session: 'overview', challenge: 'challenge', flashcards: 'flashcards', recall: 'recall', dashboard: 'dashboard', lab: 'lab', exam: 'exam', cahier: 'cahier' };
    const bookTab = $('[data-tab="cahier"]'); if (bookTab && BOOK) bookTab.textContent = BOOK.tab();
    document.querySelectorAll('.su-tabs a').forEach((a) => {
      if (a.dataset.tab === map[r]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const due = dueCards().length;
    const badgeEl = $('#cards-badge'); if (badgeEl) { badgeEl.textContent = due; badgeEl.hidden = !due; }
    $('#su-lang').value = lang();
    if (window.BleuHub) window.BleuHub.mountSwitcher($('.site-header .nav'), { base: C.siteBase || '../', lang: lang(), current: COURSE });
    const tb = $('#theme-toggle');
    if (tb) { tb.dataset.toDark = t('themeDark'); tb.dataset.toLight = t('themeLight'); if (window.bleuupandaThemeSync) window.bleuupandaThemeSync(); }
    $('#storage-warning').hidden = storageOk;
    $('#math-warning').hidden = !!window.renderMathInElement;
  }
  function render(keepFocus, keepQuiz) {
    const r = route();
    quiz = null; if (LAB) LAB.stop(); if (EXAM) EXAM.stop(); if (SESSION) SESSION.stop();
    // A concept link without a step opens its next step, with its questions (the panel used to stay empty).
    if (r.name === 'learn' && S.concepts[r.a] && outline(r.a) && !STEPS.includes(r.b)) r.b = nextStep(r.a);
    const resume = keepQuiz && !keepQuiz.finished ? keepQuiz : null;
    let html;
    if (r.name === 'learn') html = viewConcept(r.a, r.b);
    else if (r.name === 'challenge') html = viewChallenge(r.a);
    else if (r.name === 'flashcards') html = viewCards();
    else if (r.name === 'recall') html = viewRecall();
    else if (r.name === 'dashboard') html = viewDashboard();
    else if (r.name === 'lab' && LAB) html = '<div id="lab"></div>';
    else if (r.name === 'exam' && EXAM) html = '<div id="exam"></div>';
    else if (r.name === 'cahier' && BOOK) html = '<div id="cahier"></div>';
    else if (r.name === 'note') html = viewNote(r.a, r.b);
    else if (r.name === 'session' && SESSION && S.concepts[r.a]) html = '<div id="session"></div>';
    else html = viewOverview();
    view().innerHTML = html;
    refreshChrome();
    if (r.name === 'learn' && $('#quiz') && STAGES.includes(r.b || '')) {
      if (resume && resume.kind === 'stage') { quiz = resume; renderQuestion(); } else startStage(r.a, r.b);
    }
    const chRoute = r.name === 'challenge' && S.challenges.find((c) => c.id === r.a);
    if (chRoute) {
      bindChallenge(chRoute);
      if (resume && resume.kind === 'challenge') { $('#ch-panel').innerHTML = '<div id="quiz"></div>'; quiz = resume; renderQuestion(); }
    }
    if (r.name === 'flashcards') bindCards();
    if (r.name === 'recall') bindRecall();
    if (r.name === 'dashboard') bindDashboard();
    typeset(view());
    if (r.name === 'lab' && LAB) LAB.mount($('#lab'), r.a);
    if (r.name === 'exam' && EXAM) EXAM.mount($('#exam'));
    if ($('#cahier')) { BOOK.mount($('#cahier'), r.a); return; }
    if ($('#session')) { SESSION.mount($('#session'), r.a); return; }
    if (!keepFocus) setFocus();
  }

  view().addEventListener('click', onAltClick);
  $('#su-lang').addEventListener('change', (e) => {
    state.lang = e.target.value; save();
    // Re-render the current screen in the new language. A quiz in progress keeps its place and
    // its first-try results; recorded progress, points and scheduling are untouched.
    render(true, quiz);
    e.target.focus();
  });
  window.addEventListener('hashchange', () => render());
  view().addEventListener('toggle', (e) => { const d = e.target; if (d.dataset && d.dataset.part !== undefined) partOpen[d.dataset.part] = d.open; }, true);
  window.addEventListener('storage', (e) => { if (e.key === C.storageKey) { state = load(); render(true); } });
  if (!state.lang || !S.ui[state.lang]) state.lang = 'fr';
  render(true);
  if (stateNote) flash(t(stateNote));

  // Small test hook for automated checks (read-only helpers).
  window.SUITES_DEBUG = { get state() { return state; }, schedule, dueCards, recallQueue, status, isUnlocked, challengeStatus, path: PATH, readBackup, parseState, migrate, SCHEMA, lab: LAB };
})();
