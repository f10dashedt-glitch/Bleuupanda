/* Pro in Analyse: the page around the engine. Routes: #/  ·  #/<exercise>  ·  #/<exercise>/<question>  ·  #/revision  ·  #/revision/flash */
(function () {
  'use strict';
  const KEY = 'bleuupanda.nationaux.v1', P = window.BP_PROGRESS, view = document.getElementById('view'), sel = document.getElementById('su-lang');
  let st = null; try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) { st = null; }
  if (!st || typeof st !== 'object') st = {}; st.v = 1; st.questions = st.questions || {}; st.skills = st.skills || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage full or blocked: the work goes on in memory */ } };
  const lang = () => { const l = (P.pref && P.pref('lang')) || document.documentElement.lang; return ['fr', 'en', 'ar', 'ary'].includes(l) ? l : 'fr'; };
  const typeset = (el) => window.renderMathInElement && window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
  const E = window.BP_NATIONAL.create({ lang, typeset, save, state: () => st }), kept = {}, V = '?v=9';
  const load = (n) => kept[n] || (kept[n] = fetch(`data/${n}.json${V}`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { delete kept[n]; throw e; }));
  function dress() { const l = lang(); document.documentElement.lang = l; document.documentElement.dir = l === 'ar' || l === 'ary' ? 'rtl' : 'ltr'; if (sel) sel.value = l; if (window.BleuHub) window.BleuHub.mountSwitcher(document.querySelector('.nav'), { base: '../', lang: l }); }
  /* Timed revision: the running session stays on this device, its result goes with the other records */
  const LIVE = 'bleuupanda.revision90', live = { get() { try { return JSON.parse(localStorage.getItem(LIVE)); } catch (e) { return null; } }, set(s) { try { if (s) localStorage.setItem(LIVE, JSON.stringify(s)); else localStorage.removeItem(LIVE); } catch (e) { /* the session goes on in memory */ } } };
  let R = null, index = [];
  const revision = async () => { if (R) return R; const [cfg, com] = await Promise.all([load('revision'), load('commun')]), exs = await Promise.all(cfg.exercises.map(load)); R = window.BP_REVISION.create({ lang, typeset, save, state: () => st, live, index: () => index, native: !!window.Capacitor }, cfg, exs.map((e) => window.BP_NATIONAL.join(e, com))); setInterval(R.tick, 1000); return R; };
  async function draw(focus, stay) {
    dress(); const [x, q] = location.hash.replace(/^#\/?/, '').split('/'), here = location.hash;
    try {
      const all = index = await load('index'); if (!x || x === 'revision') { if (x) { const r = await revision(); if (here !== location.hash) return; r.draw(view, stay ? '' : q === 'flash' ? 'flash' : 'setup'); } else { document.body.classList.remove('rv-on'); E.list(view, all); view.querySelector('.nx-list').insertAdjacentHTML('beforebegin', window.BP_REVISION.entry(lang(), live.get())); } } else {
      document.body.classList.remove('rv-on'); const known = all.some((e) => e.id === x), ex = known ? window.BP_NATIONAL.join(...await Promise.all([load(x), load('commun')])) : null; if (here !== location.hash) return;
      const one = ex && q && ex.questions.find((k) => k.id.split('-').pop() === q);
      if (one) E.question(view, ex, one); else if (ex) E.exercise(view, ex); else E.list(view, all); }
    } catch (e) { view.innerHTML = '<p class="su-fb su-fb-ko" role="alert">Connexion nécessaire pour ouvrir cet exercice la première fois. / تحتاج إلى الاتصال لفتح هذا التمرين أول مرة.</p>'; return; }
    const f = focus && view.querySelector(focus); if (f) { f.focus({ preventScroll: true }); if (stay && f.id !== 'nx-v' && f.tagName !== 'INPUT') R.place(); else if (f.id === 'nx-fb' || /^H\d$/.test(f.tagName)) f.scrollIntoView({ block: 'center' }); }
  }
  view.addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (b && !b.disabled) draw(E.act(view, b.dataset.n)); const k = e.target.closest('[data-r]'); if (k && !k.disabled && R) draw(R.act(k.dataset.r), true); });
  view.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'nx-v') { const b = view.querySelector('.nx-work .button-primary'); if (b) b.click(); } });
  view.addEventListener('change', (e) => { const k = e.target.dataset.crit; if (k !== undefined) E.tick(Number(k), e.target.checked); if (e.target.dataset.pack && R) draw(R.act('pack:' + e.target.dataset.pack), true); if (e.target.id === 'rv-total' && R) { R.act('time:' + e.target.value); draw('#rv-total', true); } });
  if (sel) sel.addEventListener('change', () => { P.pref('lang', sel.value); draw(); });
  addEventListener('hashchange', () => { scrollTo(0, 0); draw('h1'); }); draw();
})();
