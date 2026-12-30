/* Pro in Analyse: the page around the engine. Routes: #/  ·  #/<exercise>  ·  #/<exercise>/<question> */
(function () {
  'use strict';
  const KEY = 'bleuupanda.nationaux.v1', P = window.BP_PROGRESS, view = document.getElementById('view'), sel = document.getElementById('su-lang');
  let st = null; try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) { st = null; }
  if (!st || typeof st !== 'object') st = {}; st.v = 1; st.questions = st.questions || {}; st.skills = st.skills || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage full or blocked: the work goes on in memory */ } };
  const lang = () => { const l = (P.pref && P.pref('lang')) || document.documentElement.lang; return ['fr', 'en', 'ar', 'ary'].includes(l) ? l : 'fr'; };
  const typeset = (el) => window.renderMathInElement && window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
  const E = window.BP_NATIONAL.create({ lang, typeset, save, state: () => st }), kept = {}, V = '?v=3';
  const load = (n) => kept[n] || (kept[n] = fetch(`data/${n}.json${V}`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { delete kept[n]; throw e; }));
  function dress() { const l = lang(); document.documentElement.lang = l; document.documentElement.dir = l === 'ar' || l === 'ary' ? 'rtl' : 'ltr'; if (sel) sel.value = l; if (window.BleuHub) window.BleuHub.mountSwitcher(document.querySelector('.nav'), { base: '../', lang: l }); }
  async function draw(focus) {
    dress(); const [x, q] = location.hash.replace(/^#\/?/, '').split('/'), here = location.hash;
    try {
      const all = await load('index'), known = all.some((e) => e.id === x), ex = known ? window.BP_NATIONAL.join(...await Promise.all([load(x), load('commun')])) : null; if (here !== location.hash) return;
      const one = ex && q && ex.questions.find((k) => k.id.split('-').pop() === q);
      if (one) E.question(view, ex, one); else if (ex) E.exercise(view, ex); else E.list(view, all);
    } catch (e) { view.innerHTML = '<p class="su-fb su-fb-ko" role="alert">Connexion nécessaire pour ouvrir cet exercice la première fois. / تحتاج إلى الاتصال لفتح هذا التمرين أول مرة.</p>'; return; }
    const f = focus && view.querySelector(focus); if (f) { f.focus({ preventScroll: true }); if (f.id === 'nx-fb' || /^H\d$/.test(f.tagName)) f.scrollIntoView({ block: 'center' }); }
  }
  view.addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (b && !b.disabled) draw(E.act(view, b.dataset.n)); });
  view.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'nx-v') { const b = view.querySelector('.nx-work .button-primary'); if (b) b.click(); } });
  view.addEventListener('change', (e) => { const k = e.target.dataset.crit; if (k !== undefined) E.tick(Number(k), e.target.checked); });
  if (sel) sel.addEventListener('change', () => { P.pref('lang', sel.value); draw(); });
  addEventListener('hashchange', () => { scrollTo(0, 0); draw('h1'); }); draw();
})();
