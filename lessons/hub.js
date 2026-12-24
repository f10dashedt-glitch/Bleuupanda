/* bleuupanda lesson hub: renders the subject → lesson navigation from window.BLEU_LESSONS.
   Used by the home page (full hub) and by every course page (the "Lessons" switcher in the header).
   Progress is read from each course's localStorage key and never written: the hub only displays it. */
(function () {
  'use strict';
  const REG = window.BLEU_LESSONS;
  if (!REG) return;

  const UI = {
    fr: { resume: 'Reprendre là où tu t’es arrêté', open: 'Ouvrir', lessons: 'Leçons', allLessons: 'Toutes les leçons', nLessons: '{n} leçons', nLesson: '1 leçon',
      course: 'Cours interactif', pdf: 'PDF', page: 'Page', mastered: '{m}/{n} concepts maîtrisés', notStarted: 'Pas encore commencé', current: 'Leçon actuelle',
      lastSeen: 'Dernière séance : {d}', switcherLabel: 'Changer de leçon', close: 'Fermer' },
    en: { resume: 'Continue where you left off', open: 'Open', lessons: 'Lessons', allLessons: 'All lessons', nLessons: '{n} lessons', nLesson: '1 lesson',
      course: 'Interactive', pdf: 'PDF', page: 'Page', mastered: '{m}/{n} concepts mastered', notStarted: 'Not started yet', current: 'Current lesson',
      lastSeen: 'Last session: {d}', switcherLabel: 'Switch lesson', close: 'Close' },
    ar: { resume: 'تابع من حيث توقفت', open: 'افتح', lessons: 'الدروس', allLessons: 'كل الدروس', nLessons: '{n} دروس', nLesson: 'درس واحد',
      course: 'درس تفاعلي', pdf: 'PDF', page: 'صفحة', mastered: '{m}/{n} مفاهيم متقنة', notStarted: 'لم يبدأ بعد', current: 'الدرس الحالي',
      lastSeen: 'آخر حصة: {d}', switcherLabel: 'تغيير الدرس', close: 'إغلاق' }
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Moroccan Darija (ary) reads the Arabic text wherever no Darija version exists.
  const base = (lang) => (lang === 'ary' ? 'ar' : lang);
  const pick = (o, lang) => (o ? (o[lang] || o[base(lang)] || o.fr || '') : '');
  function tr(lang, key, vars) {
    let s = (UI[lang] || UI[base(lang)] || UI.fr)[key] || UI.fr[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }

  /* Progress of one course, from its saved state (same rules as the engine's overall progress). */
  function progress(lesson) {
    const out = { started: false, pct: 0, mastered: 0, total: lesson.concepts || 0, last: 0 };
    if (lesson.kind !== 'course' || !lesson.storageKey) return out;
    let s;
    try { s = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null'); } catch (e) { return out; }
    if (!s || typeof s !== 'object') return out;
    let steps = 0;
    Object.values(s.concepts || {}).forEach((c) => {
      if (!c || typeof c !== 'object') return;
      const v = c.viewed || {}, st = c.stages || {};
      steps += (v.sci ? 1 : 0) + (v.child ? 1 : 0);
      ['understand', 'apply', 'mastery'].forEach((k) => { if (st[k] && st[k].passed) steps += 1; });
      if (st.mastery && st.mastery.passed) out.mastered += 1;
    });
    out.total = Math.max(out.total, out.mastered);
    out.pct = out.total ? Math.min(100, Math.round((steps / (out.total * 5)) * 100)) : 0;
    out.last = Array.isArray(s.activity) && s.activity[0] && typeof s.activity[0].at === 'number' ? s.activity[0].at : 0;
    out.started = steps > 0 || out.last > 0;
    return out;
  }
  function recent() {
    let best = null;
    REG.lessons.forEach((l) => { const p = progress(l); if (p.last && (!best || p.last > best.p.last)) best = { l, p }; });
    return best;
  }
  function fmtDate(ts, lang) {
    try { return new Intl.DateTimeFormat(base(lang) === 'ar' ? 'ar-MA' : lang, { dateStyle: 'medium' }).format(ts); } catch (e) { return new Date(ts).toLocaleDateString(); }
  }
  function track(p) { return `<span class="hub-track" aria-hidden="true"><span style="width:${p}%"></span></span>`; }
  function progressLine(l, p, ui) {
    if (l.kind !== 'course') return '';
    const label = p.started ? `${p.pct} % · ${tr(ui, 'mastered', { m: p.mastered, n: p.total })}` : tr(ui, 'notStarted');
    return `<div class="hub-progress">${track(p.pct)}<span>${label}</span></div>`;
  }
  const arrow = (kind) => (kind === 'pdf' ? '↓' : kind === 'page' ? '↗' : '→');
  // Documents open in the application's own reader: it works offline and inside the Android application.
  function linkAttrs(kind, base, x) {
    const href = base + x.href;
    if (x.doc) return `href="${base}app/index.html#/doc/${x.doc}"`;
    if (kind === 'pdf') return `href="${href}" download`;
    if (kind === 'page') return `href="${href}" target="_blank" rel="noopener"`;
    return `href="${href}"`;
  }

  /* Home page: a "continue" card, then one collapsible group per subject. */
  function renderHome(el, opts) {
    const o = Object.assign({ base: '', lang: 'fr', ui: 'en' }, opts);
    const r = recent();
    const lessonRow = (l) => {
      const p = progress(l);
      const extras = (l.extras || []).map((x) => `<a class="download-link hub-extra" ${linkAttrs(x.kind, o.base, x)}>${esc(pick(x.label, o.ui))} <span aria-hidden="true">${arrow(x.kind)}</span></a>`).join('');
      return `<li class="hub-lesson${p.started ? ' is-started' : ''}">
        <span class="note-tag">${tr(o.ui, l.kind)}</span>
        <div class="note-copy"><h3>${esc(pick(l.title, o.lang))}</h3><p>${esc(pick(l.desc, o.lang))}</p>${progressLine(l, p, o.ui)}</div>
        <div class="hub-actions"><a class="download-link" ${linkAttrs(l.kind, o.base, l)} aria-label="${esc(tr(o.ui, 'open') + ' · ' + pick(l.title, o.lang))}">${l.kind === 'pdf' ? 'PDF' : tr(o.ui, 'open')} <span aria-hidden="true">${arrow(l.kind)}</span></a>${extras}</div>
      </li>`;
    };
    const resume = r ? `<div class="hub-resume">
        <div><p class="hub-kicker">${tr(o.ui, 'resume')}</p><h3>${esc(pick(r.l.title, o.lang))}</h3>
        <div class="hub-progress">${track(r.p.pct)}<span>${r.p.pct} % · ${tr(o.ui, 'mastered', { m: r.p.mastered, n: r.p.total })} · ${tr(o.ui, 'lastSeen', { d: fmtDate(r.p.last, o.ui) })}</span></div></div>
        <a class="button button-primary" href="${o.base + r.l.href}">${tr(o.ui, 'open')} <span aria-hidden="true">→</span></a>
      </div>` : '';
    const groups = REG.subjects.map((s, i) => {
      const ls = REG.lessons.filter((l) => l.subject === s.id);
      if (!ls.length) return '';
      // Open the subject of the lesson studied last; with no history, only the first subject.
      const open = r ? r.l.subject === s.id : i === 0;
      const courses = ls.filter((l) => l.kind === 'course').map(progress);
      const avg = courses.length ? Math.round(courses.reduce((a, p) => a + p.pct, 0) / courses.length) : null;
      return `<details class="hub-subject" data-subject="${s.id}"${open ? ' open' : ''}>
        <summary><span class="hub-subject-title">${esc(pick(s.title, o.lang))}</span>
          <span class="hub-subject-meta">${ls.length === 1 ? tr(o.ui, 'nLesson') : tr(o.ui, 'nLessons', { n: ls.length })}${avg !== null ? ` · ${avg} %` : ''}</span>
          <span class="hub-chevron" aria-hidden="true"></span></summary>
        <ul class="hub-lessons">${ls.map(lessonRow).join('')}</ul>
      </details>`;
    }).join('');
    el.innerHTML = resume + groups;
  }

  /* Course pages: a "Lessons" button in the header opening a compact subject → lesson panel. */
  function mountSwitcher(nav, opts) {
    const o = Object.assign({ base: '../', lang: 'fr', current: '' }, opts);
    if (!nav) return;
    let wrap = nav.querySelector('.hub-switch');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'hub-switch';
      wrap.innerHTML = '<button type="button" class="hub-switch-btn" aria-expanded="false" aria-controls="hub-pop"></button><div class="hub-pop" id="hub-pop" hidden></div>';
      nav.querySelectorAll('a').forEach((a) => { a.hidden = true; });
      nav.prepend(wrap);
      const btn = wrap.querySelector('button'), pop = wrap.querySelector('.hub-pop');
      const setOpen = (v) => { pop.hidden = !v; btn.setAttribute('aria-expanded', String(v)); };
      btn.addEventListener('click', () => setOpen(pop.hidden));
      document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) setOpen(false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) { setOpen(false); btn.focus(); } });
    }
    const btn = wrap.querySelector('button'), pop = wrap.querySelector('.hub-pop');
    btn.innerHTML = `${esc(tr(o.lang, 'lessons'))} <span class="hub-chevron" aria-hidden="true"></span>`;
    btn.setAttribute('aria-label', tr(o.lang, 'switcherLabel'));
    const cur = REG.lessons.find((l) => l.id === o.current);
    pop.innerHTML = REG.subjects.map((s) => {
      const ls = REG.lessons.filter((l) => l.subject === s.id);
      if (!ls.length) return '';
      return `<details class="hub-subject hub-subject-sm"${(cur ? cur.subject === s.id : true) ? ' open' : ''}><summary><span class="hub-subject-title">${esc(pick(s.title, o.lang))}</span><span class="hub-chevron" aria-hidden="true"></span></summary>
        <ul class="hub-mini">${ls.map((l) => {
          const p = progress(l), isCur = l.id === o.current;
          const meta = l.kind === 'course' ? `${track(p.pct)}<span>${p.pct} %</span>` : `<span>${tr(o.lang, l.kind)}</span>`;
          return `<li><a ${linkAttrs(l.kind, o.base, l)}${isCur ? ' aria-current="page"' : ''}><span class="hub-mini-title">${esc(pick(l.title, o.lang))}${isCur ? ` <em>· ${tr(o.lang, 'current')}</em>` : ''}</span><span class="hub-mini-meta">${meta}</span></a></li>`;
        }).join('')}</ul></details>`;
    }).join('') + `<a class="hub-all" href="${o.base}app/index.html#/subjects">${tr(o.lang, 'allLessons')} <span aria-hidden="true">→</span></a>`;
  }

  window.BleuHub = { progress, recent, renderHome, mountSwitcher };
})();
