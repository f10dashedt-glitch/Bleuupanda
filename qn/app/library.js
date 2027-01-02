/* BleuPanda Qn · the screens of the library of topics: categories, search, one topic. */
(function (root) {
  'use strict';
  const ICON = { family: 'M3 11l9-7 9 7M5 10v10h14V10M9.500 20v-5h5v5', money: 'M12 4v16M5 20h14M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', pair: 'M8 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM16 11a3.500 3.500 0 100-7M2 20c0-4 2.500-6 6-6s6 2 6 6M16 14c3.500 0 6 2 6 6', worship: 'M4 20V11c0-4 8-7 8-7s8 3 8 7v9M2 20h20M9 20v-5a3 3 0 016 0v5', morals: 'M12 20S4 15 4 9a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z', society: 'M12 8a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM5 20a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM19 20a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM12 8v5M6.500 15.500L12 13l5.500 2.500', faith: 'M12 3l2.500 6.500L21 12l-6.500 2.500L12 21l-2.500-6.500L3 12l6.500-2.500z' };
  const draw = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
  /* a: {t, lang, state, save, el, btn, quote, ref, toast, ayah, meaning, key, text, q(), route, credit} */
  root.QN_LIBRARY = (a) => {
    const { t, state, el, btn } = a, T = root.QN_TOPICS, at = () => ({ ar: 0, fr: 1, en: 2 }[a.lang()]), name = (x) => x.title[at()], open = (x) => { location.hash = '#/topic/' + x.id; }; let lib = null, asked = '', wait = 0;
    const ready = async () => { const q = a.q(); if (!lib || lib.q !== q) lib = T.bind(await T.load('../data/'), await root.QN_MEANING.load('../data/'), q); return lib; };
    const count = (n) => (a.lang() === 'ar' ? (n === 1 ? t('topic1') : n === 2 ? 'موضوعان' : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? 'موضوعات' : t('topicN')}`) : `${n} ${t(n === 1 ? 'topic1' : 'topicN')}`), star = (x, done) => { const b = el('button', 'star'); b.type = 'button'; const p = () => { const on = state.topics.includes(x.id); b.innerHTML = root.QN_READER.icon('star'); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', `${t(on ? 'favNo' : 'fav')}: ${name(x)}`); }; b.onclick = (e) => { e.stopPropagation(); state.topics = state.topics.includes(x.id) ? state.topics.filter((k) => k !== x.id) : state.topics.concat(x.id); a.save(); p(); if (done) done(); }; p(); return b; };
    function row(x, ayat) {
      const d = el('div', 'tp'), b = el('button', 'tp-go'); b.type = 'button'; b.append(el('b', '', name(x)), (() => { const s = el('small', '', x.about); s.lang = 'ar'; s.dir = 'rtl'; return s; })()); if (ayat && ayat.length) b.append(el('small', 'tp-at', `${t('tIn')} ${ayat.map(a.ref).join(' · ')}`)); b.onclick = () => { remember(); open(x); }; d.append(b, star(x)); return d;
    }
    const remember = () => { const s = asked.trim(); if (!s || !state.set.history || s.length > 60) return; state.asked = [s, ...state.asked.filter((k) => k !== s)].slice(0, 8); a.save(); };

    async function screen(cat) {
      const L = await ready(), c = L.d.cats.find((k) => k.id === cat), out = [el('h1', '', t('library')), el('p', 'muted', t('libWhy'))], f = el('input', 'find'), chips = el('div', 'chips'), box = el('div', 'tps'); cat = c ? cat : '';
      f.type = 'search'; f.dir = 'auto'; f.placeholder = t('libFind'); f.setAttribute('aria-label', t('libFind')); f.value = asked; f.maxLength = 60;
      [['', t('all')], ...L.d.cats.map((k) => [k.id, k.name[at()]])].forEach(([k, x]) => { const b = btn(x, () => { location.hash = '#/topics' + (k ? '/' + k : ''); }, 'tab'); b.setAttribute('aria-pressed', k === cat); chips.append(b); });
      const list = () => {
        box.replaceChildren(); asked = f.value; const s = asked.trim();
        if (s) { const r = T.search(L, s, cat, a.text); box.append(el('p', 'small', r.length ? count(r.length) : t('libNone'))); r.slice(0, 30).forEach((x) => box.append(row(x.topic, x.ayat))); if (!r.length) { const g = T.suggest(L, s); if (g.length) { const w = el('div', 'chips'); g.forEach((x) => w.append(btn(name(x), () => open(x), 'tab'))); box.append(el('p', '', t('mean')), w); } } return; }
        if (state.asked.length) { const w = el('div', 'chips'); state.asked.forEach((k) => w.append(btn(k, () => { f.value = k; list(); }, 'tab'))); w.append(btn(t('askedClear'), () => { state.asked = []; a.save(); list(); }, 'link')); box.append(el('h2', '', t('asked')), w); }
        const fav = state.topics.map(L.get).filter(Boolean); if (fav.length && !c) { const w = el('div', 'chips'); fav.forEach((x) => w.append(btn(name(x), () => open(x), 'tab'))); box.append(el('h2', '', t('favs')), w); }
        if (c) { box.append(el('p', 'muted', `${c.about[at()]} · ${count(L.in(cat).length)}`)); L.in(cat).forEach((x) => box.append(row(x))); return; }
        const g = el('div', 'cats'); L.d.cats.forEach((k) => { const b = el('button', 'cat'); b.type = 'button'; b.innerHTML = draw(k.id); b.append(el('b', '', k.name[at()]), el('span', '', k.about[at()]), el('small', '', count(L.in(k.id).length))); b.onclick = () => { location.hash = '#/topics/' + k.id; }; g.append(b); }); box.append(g);
        const h = el('label', 'keep'), i = el('input'); i.type = 'checkbox'; i.checked = state.set.history; i.onchange = () => { state.set.history = i.checked; if (!i.checked) state.asked = []; a.save(); list(); }; h.append(i, ' ' + t('askedKeep')); box.append(h);
      };
      f.oninput = () => { clearTimeout(wait); wait = setTimeout(list, 160); }; f.onchange = () => { asked = f.value; remember(); }; list(); out.push(f, chips, box, el('p', 'card flat small', t('libNote'))); return out;
    }

    async function topic(id) {
      const L = await ready(), x = L.get(id), q = a.q(); if (!x) { location.hash = '#/topics'; return []; } const h = el('header', 'th'), R = L.refs(id), back = btn(t('library'), () => { location.hash = '#/topics' + (asked ? '' : '/' + x.cats[0]); }, 'link'), d = el('div'), about = el('p', '', x.about); about.lang = 'ar'; about.dir = 'rtl';
      d.append(el('h1', '', name(x)), about, el('p', 'small', x.cats.map((c) => L.d.cats.find((k) => k.id === c).name[at()]).join(' · '))); h.append(d, star(x)); const out = [back, h]; const sure = x.status === 'verified' || x.status === 'published'; out.push(el('p', 'note' + (sure ? ' sure' : ''), sure ? `${t('tSure')} ${x.by}` : t('tReview')));
      T.TYPES.forEach((k) => {
        const g = R.filter((r) => r.type === k); if (!g.length) return; const s = el('section', 'rel rel-' + k); s.append(el('h2', '', t('r_' + k)), el('p', 'small', t('r_' + k + 'Why')));
        g.forEach((r) => {
          const c = el('article', 'card pas'), w = el('div', 'row'), many = r.to > r.from; c.append(el('h3', '', a.ref(r.from) + (many ? ` - ${q.ayat[r.to].n}` : '')));
          for (let i = r.from; i <= r.to; i += 1) { const b = el('button', 'pas-ay'); b.type = 'button'; b.append(a.quote(i), many ? el('small', '', q.ayat[i].n) : ''); b.setAttribute('aria-label', `${t('tAyah')} ${a.ref(i)}`); b.onclick = () => a.ayah(i); c.append(b); }
          const y = el('div', 'why'); y.append(el('small', '', t('tWhy')), (() => { const p = el('p'); p.lang = 'ar'; p.dir = 'rtl'; root.QN_MEANING.parts(r.why).forEach(([v, aya]) => p.append(aya ? el('span', 'mean-q', v) : v)); return p; })()); c.append(y);
          const ks = Array.from({ length: r.to - r.from + 1 }, (_, i) => a.key(r.from + i)), keep = () => { const on = ks.every((k2) => state.saved.some((v) => v.k === k2)), b = btn(t(on ? 'saved' : 'save'), () => { state.saved = state.saved.filter((v) => !ks.includes(v.k)); if (!on) state.saved = state.saved.concat(ks.map((k2) => ({ k: k2, t: Date.now() }))); a.save(); w.replaceChild(keep(), b); }, on ? 'btn-on' : ''); b.setAttribute('aria-pressed', on); return b; };
          w.append(btn(t('inMushaf'), () => { location.hash = `#/visit/${id}/${r.from}-${r.to}`; }, 'btn-main'), btn(t('fullMean'), () => a.meaning(r.from, r.to)), btn(t('tNote'), () => a.ayah(r.from)), keep()); c.append(w); s.append(c);
        }); out.push(s);
      });
      const f = el('textarea'); f.id = 'tnote'; f.rows = 4; f.maxLength = 20000; f.dir = 'auto'; f.value = state.tnotes[id] || ''; f.oninput = () => { if (f.value.trim()) state.tnotes[id] = f.value; else delete state.tnotes[id]; a.save(); }; const lb = el('label', '', t('topicNote')); lb.htmlFor = 'tnote'; out.push(lb, f);
      const rel = x.related.map(L.get).filter(Boolean); if (rel.length) { const w = el('div', 'chips'); rel.forEach((v) => w.append(btn(name(v), () => open(v), 'tab'))); out.push(el('h2', '', t('related')), w); } out.push(el('p', 'card flat small', t('libNote') + ' ' + t('noLab')), a.credit()); return out;
    }
    /* Under an ayah: the topics that hold it. */
    async function of(i) { const L = await ready(), l = L.of(i); if (!l.length) return null; const d = el('div', 'mean'), w = el('div', 'chips'); l.forEach((x) => w.append(btn(name(x), () => open(x), 'tab'))); d.append(el('h3', '', t('ofAyah')), w); return d; }
    /* In the notebook: favourite topics and notes on topics. */
    async function mine() { if (!state.topics.length && !Object.keys(state.tnotes).length) return []; const L = await ready(), out = [], F = state.topics.map(L.get).filter(Boolean), N = Object.keys(state.tnotes).map(L.get).filter(Boolean); if (F.length) out.push(el('h2', '', t('favs')), ...F.map((x) => row(x))); if (N.length) out.push(el('h2', '', t('tnotes')), ...N.map((x) => { const d = row(x), b = d.firstChild; b.append(el('span', 'tp-note', state.tnotes[x.id])); return d; })); return out; }
    return { screen, topic, of, mine, name: async (id) => { const x = (await ready()).get(id); return x ? name(x) : ''; }, ready };
  };
})(window);
