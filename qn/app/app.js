/* BleuPanda Qn · the screens around the Mushaf. */
(function () {
  'use strict';
  const { state, save, ink, backup, restore } = window.QN_STORE, X = window.QN_TEXT, L = window.QN_PLAN, { el } = window.QN_PAGE, { button, icon } = window.QN_READER, I = window.QN_INK, app = document.getElementById('app');
  const C = window.Capacitor, native = !!(C && C.isNativePlatform()), CODE = window.QN_VERSION || null;
  const lang = () => state.set.lang || (/^(fr|en)/.exec(navigator.language || '') || ['ar'])[0], t = (k) => window.QN_WORDS[k][{ ar: 0, fr: 1, en: 2 }[lang()]];
  const sound = I.sound(() => ({ on: state.set.sound, volume: state.set.volume })), pen = { seen: false }; let q = null, reader = null, news = null, tab = 'surah';
  const name = (s) => (lang() === 'ar' ? 'سورة ' + q.surahs[s].ar : q.surahs[s].la), key = (a) => `${q.r}:${q.ayat[a].s + 1}:${q.ayat[a].n}`, ref = (a) => `${name(q.ayat[a].s)} ${q.ayat[a].n}`;
  const btn = (text, f, cls) => { const b = el('button', 'btn ' + (cls || ''), text); b.type = 'button'; b.onclick = f; return b; };
  const quote = (a) => { const d = el('p', 'ay ' + q.r, q.text(a)); d.lang = 'ar'; d.dir = 'rtl'; return d; };
  function toast(text) { document.querySelectorAll('.toast').forEach((x) => x.remove()); const d = el('div', 'toast', text); d.setAttribute('role', 'status'); document.body.append(d); setTimeout(() => d.remove(), 3200); }
  function dialog(kids, cls) { const d = el('dialog', 'dlg ' + (cls || '')); d.append(...kids); d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); return d; }
  const ask = (text, yes) => new Promise((ok) => { let v = false; const d = dialog([el('p', '', text), (() => { const r = el('div', 'row'); r.append(btn(yes, () => { v = true; d.close(); }, 'btn-main'), btn(t('close'), () => d.close())); return r; })()]); d.addEventListener('close', () => ok(v)); });

  /* ───── Plan ───── */
  const cuts = new Map(), planOf = (p) => { const k = `${p.r}:${p.days}:${p.n || 0}`; if (!cuts.has(k)) cuts.set(k, L.make(q, p.days, p.n)); return cuts.get(k); };
  const mine = () => state.plan && state.plan.r === q.r ? state.plan : null;
  const nextPart = () => { const p = mine(); if (!p) return null; const all = planOf(p); for (let d = 0; d < all.length; d += 1) for (let k = 0; k < all[d].parts.length; k += 1) if (!p.done.includes(`${d}:${k}`)) return [...all[d].parts[k], `${d}:${k}`, d, k]; return null; };

  /* ───── Meaning: the official text, or a message ───── */
  const meanings = async () => { const m = await window.QN_MEANING.load('../data/'); document.fonts.load('20px "QN-hafs"').catch(() => {}); return m; };
  const explain = (list) => list.map((s) => { const p = el('p'); p.lang = 'ar'; p.dir = 'rtl'; window.QN_MEANING.parts(s).forEach(([x, aya]) => p.append(aya ? el('span', 'mean-q', x) : x)); return p; });
  const credit = () => el('p', 'muted small', t('meanSrc') + (q.r === 'warsh' ? ' ' + t('meanWarsh') : ''));
  /* ───── Words: the official explanations, one line for each phrase ───── */
  const glossary = () => window.QN_GHARIB.load('../data/'), G = window.QN_GHARIB, wordCredit = () => el('p', 'muted small', t('wordSrc') + (q.r === 'warsh' ? ' ' + t('wordWarsh') : ''));
  function wordRow(o) {
    const d = el('div', 'gh'), h = el('span', 'ay gh-w ' + q.r, G.text(q, o)), p = el('p', 'gh-y'); d.lang = 'ar'; d.dir = 'rtl'; d.dataset.i = o.i; G.parts(o.why).forEach(([x, aya]) => p.append(aya ? el('span', 'mean-q', x) : x)); d.append(h, p);
    if (o.other) { const s = el('small', 'muted', 'الشرح على لفظ حفص: '); s.append(el('span', 'mean-q', o.phrase)); d.append(s); }
    if (o.n === 1) d.append(btn(t('sameWord'), () => same(o), 'link')); return d;
  }
  function same(o) {
    const l = G.places(q, X.plain, o.a, o.i), n = l.reduce((s, x) => s + x[1], 0), row = el('div', 'row'); row.append(btn(t('close'), () => d.close(), 'btn-main'));
    const d = dialog([el('h2', 'ay ' + q.r, G.text(q, o)), el('p', '', `${t('sameCount')} ${n} · ${t('sameAyat')} ${l.length}`), el('p', 'muted small', t('sameNote')), ...l.slice(0, 60).map(([a]) => { const b = el('button', 'hit'); b.type = 'button'; b.append(el('b', '', ref(a)), quote(a)); b.onclick = () => { d.close(); if (a !== o.a) ayah(a); }; return b; }), ...(l.length > 60 ? [el('p', 'muted small', t('firstOnly'))] : []), row], 'dlg-me'); d.scrollTop = 0;
  }
  async function meaning(from, to) {
    let m; try { m = await meanings(); } catch (e) { toast(t('meanFail')); return; }
    const a0 = q.ayat[from], a1 = q.ayat[to], tabs = el('div', 'tabs'), gl = el('div', 'ghs'), box = el('div', 'means'), list = window.QN_MEANING.group(m, q, from, to).map(([a, b, x]) => { const d = el('section', 'mean'); d.append(el('h3', '', ref(a) + (b > a ? ` - ${q.ayat[b].n}` : ''))); for (let i = a; i <= b; i += 1) d.append(quote(i)); d.append(...explain(x)); return d; }), row = el('div', 'row'); row.append(btn(t('close'), () => d.close(), 'btn-main'));
    const d = dialog([el('h2', '', `${t('meaning')} · ${ref(from)}${to > from ? ` - ${a0.s === a1.s ? a1.n : ref(to)}` : ''}`), tabs, box, row], 'dlg-me'); d.scrollTop = 0;
    const pick = async (k) => { tabs.replaceChildren(...['meaning', 'words'].map((x) => { const b = btn(t(x), () => pick(x), 'tab'); b.setAttribute('aria-pressed', x === k); return b; })); if (k === 'meaning') { box.replaceChildren(credit(), ...list); return; } box.replaceChildren(wordCredit(), gl); if (gl.firstChild) return; let w; try { w = await glossary(); } catch (e) { gl.append(el('p', 'muted', t('wordFail'))); return; } for (let a = from; a <= to; a += 1) { const r = G.of(w, q, a); if (r.length) gl.append(el('h3', '', ref(a)), ...r.map(wordRow)); } if (!gl.firstChild) gl.append(el('p', 'muted', t('wordNone'))); }; pick('meaning');
  }

  const tajweed = window.QN_TAJWEED.screens({ t, el, btn, state, save, text: X, q: () => q, dialog: (...x) => dialog(...x), visit: (a, from) => { location.hash = `#/visit/tajweed${from}/${a}-${a}`; } });
  const library = window.QN_LIBRARY({ t, lang, state, save, el, btn, quote, ref, key, credit, text: X, q: () => q, ayah: (a) => ayah(a), meaning: (a, b) => meaning(a, b) });

  /* ───── An ayah: colour, bookmark, stop, note ───── */
  function ayah(a) {
    const k = key(a), said = quote(a), gl = el('div', 'ghs'), kids = [el('h2', '', ref(a)), said], colors = el('div', 'dots'), row = el('div', 'row'), mean = el('div', 'mean'); mean.append(el('h3', '', t('meaning')), el('p', 'muted', '…'));
    meanings().then((m) => mean.replaceChildren(el('h3', '', t('meaning')), ...explain(window.QN_MEANING.of(m, q, a)), credit())).catch(() => mean.replaceChildren(el('h3', '', t('meaning')), el('p', 'muted', t('meanFail'))));
    /* A word with an explanation is underlined: touching it shows its line. */
    gl.append(el('h3', '', t('words')), el('p', 'muted', '…')); glossary().then((w) => {
      const r = G.of(w, q, a); if (!r.length) { gl.replaceChildren(el('h3', '', t('words')), el('p', 'muted', t('wordNone')), wordCredit()); return; } gl.replaceChildren(el('h3', '', t('words')), ...r.map(wordRow), wordCredit());
      said.replaceChildren(...q.ayat[a].w.flatMap((x, i) => { const v = x.replace(/[ \u00a0]*\u06dd[\u0660-\u0669]+/, ''), o = r.find((z) => i >= z.i && i < z.i + z.n); if (!o) return [v, ' ']; const b = el('span', 'gh-in', v); b.onclick = () => { gl.querySelectorAll('.gh-on').forEach((z) => z.classList.remove('gh-on')); const line = gl.querySelectorAll('.gh')[r.indexOf(o)]; line.classList.add('gh-on'); line.scrollIntoView({ block: 'center' }); }; return [b, ' ']; }));
    }).catch(() => gl.replaceChildren(el('h3', '', t('words')), el('p', 'muted', t('wordFail'))));
    const paint = () => { colors.replaceChildren(...I.LIGHT.map((c, i) => { const b = el('button', 'dot'); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', t('color') + ' ' + (i + 1)); b.setAttribute('aria-pressed', state.marks[k] === i); b.onclick = () => { state.marks[k] = i; save(); paint(); }; return b; }), (() => { const b = el('button', 'dot dot-no'); b.type = 'button'; b.innerHTML = icon('x'); b.setAttribute('aria-label', t('noColor')); b.onclick = () => { delete state.marks[k]; save(); paint(); }; return b; })()); };
    const keep = () => { const on = state.saved.some((b) => b.k === k), b = btn(t(on ? 'saved' : 'save'), () => { state.saved = on ? state.saved.filter((x) => x.k !== k) : state.saved.concat({ k, t: Date.now() }); save(); row.replaceChild(keep(), b); }, on ? 'btn-on' : ''); b.setAttribute('aria-pressed', on); return b; };
    const f = el('textarea'); f.id = 'note'; f.rows = 4; f.maxLength = 20000; f.dir = 'auto'; f.value = state.notes[k] || ''; f.oninput = () => { if (f.value.trim()) state.notes[k] = f.value; else delete state.notes[k]; save(); }; const lb = el('label', '', t('note')); lb.htmlFor = 'note';
    paint(); row.append(keep(), btn(t('stop'), () => { state.last[q.r] = { a, t: Date.now(), put: true }; save(); toast(t('stopDone')); d.close(); }), btn(t('close'), () => d.close(), 'btn-main')); const tops = el('div'); tops.hidden = true; library.of(a).then((x) => { if (x) { tops.append(x); tops.hidden = false; } }).catch(() => {}); kids.push(colors, gl, mean, tops, lb, f, row);
    const d = dialog(kids, 'dlg-ay'); d.addEventListener('close', () => { if (reader) reader.refresh(); else route(); });
  }
  async function pdf(pages) {
    toast(t('pdfWait')); try {
      const list = []; for (const p of pages) list.push({ p, sticks: await Promise.all((state.sticks[`${q.r}:${p + 1}`] || []).map(async (n) => ({ n, ink: await ink.get('st:' + n.id) }))), book: await ink.get(`nb:${q.r}:${p + 1}`), typed: state.typed[`${q.r}:${p + 1}`] || '', notes: q.ayat.flatMap((x, a) => (x.page === p && state.notes[key(a)] ? [[`سورة ${q.surahs[x.s].ar} ${window.QN_PAGE.AR(x.n)}`, state.notes[key(a)]]] : [])) });
      await window.QN_PDF.give(await window.QN_PDF.make(q, list, (a) => state.marks[key(a)]), `BleuPanda-Qn-${q.r}-${pages.map((p) => p + 1).slice(0, 3).join('-')}.pdf`);
    } catch (e) { if (!/cancel/i.test(e.message)) toast(t('pdfFail')); }
  }

  /* Version 1.0 let one write on the page of the Mushaf. That handwriting is kept, on a sticky note of the same page. */
  async function offThePage() {
    for (const k of (await ink.keys()).filter((x) => /^(warsh|hafs):\d+$/.test(x))) { const s = await ink.get(k); if (s.length) { const n = { ...window.QN_STICKY.fresh(0), w: 0.6, h: window.QN_PAGE.RATIO, min: true }; await ink.put('st:' + n.id, s); (state.sticks[k] = state.sticks[k] || []).push(n); if (!save()) return; } await ink.put(k, []); }
  }
  /* ───── Screens ───── */
  const read = (a, study) => { if (a !== undefined) state.last[q.r] = { a, t: Date.now(), put: true }; save(); location.hash = '#/read' + (study ? '/study' : ''); };
  function jump() { const i = el('input'); i.type = 'number'; i.min = 1; i.max = 604; i.inputMode = 'numeric'; i.id = 'gp'; const l = el('label', '', t('goPage') + ' (1–604)'); l.htmlFor = 'gp'; const f = el('form', 'row'); f.append(i, (() => { const b = btn(t('open'), null, 'btn-main'); b.type = 'submit'; return b; })()); f.onsubmit = (e) => { e.preventDefault(); const n = +i.value; if (n >= 1 && n <= 604) { d.close(); reader.go(n - 1); } }; const d = dialog([l, f]); i.focus(); }
  /* From a topic: the Mushaf opens at the passage, and the place of the daily reading does not move. */
  async function visit(id, from, to) { const k = /^tajweed(w?)(\d+)b(\d+)$/.exec(id); if (k) { openReader(false, { from, to, title: t('tajweed'), back: k[1] ? `#/warsh/${k[2]}` : `#/tajweed/${k[2]}/${k[3]}` }); return; } const title = await library.name(id); openReader(false, { from, to, title, back: '#/topic/' + id }); }
  function openReader(study, guest) {
    const l = state.last[q.r] || { a: 0 }; app.replaceChildren(el('div')); document.body.classList.add('reading');
    reader = window.QN_READER.open(app.firstChild, { guest, q, state, save, t, ink, sound, pen, native, key, name, toast, ask, ayah, meaning, pdf, jump, part: nextPart, leave: () => { location.hash = guest ? guest.back : '#/'; }, finish() { const n = nextPart(); state.plan.done.push(n[2]); save(); const m = nextPart(); toast(m ? `${t('planNow')}: ${ref(m[0])}` : t('planEnd')); } }, q.ayat[guest ? guest.from : l.a].page, study);
    if (!localStorage.getItem('bleupandaqn.hint')) { const h = el('div', 'hint'); h.append(el('p', '', t('hint')), btn(t('ok'), () => { h.remove(); localStorage.setItem('bleupandaqn.hint', '1'); }, 'btn-main')); app.firstChild.append(h); }
  }
  function home() {
    const out = [], l = state.last[q.r], top = el('header', 'hi'), i = el('img'); i.src = '../img/icon-96.webp'; i.width = i.height = 52; i.alt = ''; const h = el('div'); h.append(el('h1', '', 'BleuPanda Qn'), el('p', '', t(q.r))); top.append(i, h); out.push(top);
    if (news) { const d = el('section', 'card news'); d.append(el('h2', '', `${t('fresh')} ${news.versionName}`)); const u = el('ul'); news.news[lang()].forEach((s) => u.append(el('li', '', s))); const r = el('div', 'row'), a = el('a', 'btn btn-main', t('get')); a.href = window.QN_UPDATE.SITE + 'index.html?lang=' + lang(); a.target = '_blank'; a.rel = 'noopener'; r.append(a, btn(t('later'), () => { news = null; d.remove(); })); d.append(u, r); out.push(d); }
    const c = el('section', 'card go'); if (l) {
      const [s0, s1] = q.section(l.a); c.append(el('p', 'small', t(l.put ? 'stoppedHere' : 'go')), el('h2', '', ref(l.a)), el('p', 'small', `${t('page')} ${q.ayat[l.a].page + 1} · ${t('section')} ${q.ayat[s0].n}–${q.ayat[s1].n}`));
      const prev = [l.a - 2, l.a - 1].filter((a) => a >= 0 && q.ayat[a].s === q.ayat[l.a].s); if (prev.length) { const d = el('details'); d.append(el('summary', '', t('before'))); prev.forEach((a) => d.append(quote(a))); c.append(d); }
      const r = el('div', 'row'); r.append(btn(t('go'), () => { location.hash = '#/read'; }, 'btn-gold'), btn(t('study'), () => { location.hash = '#/read/study'; }, 'btn-line')); c.append(r);
    } else c.append(el('h2', '', name(0)), btn(t('begin'), () => read(0), 'btn-gold')); out.push(c);
    const n = nextPart(); if (n) { const d = el('section', 'card flat'); d.append(el('p', 'small', `${t('planNow')} · ${t('day')} ${n[3] + 1}`), el('p', '', `${ref(n[0])} ← ${ref(n[1])}`), btn(t('open'), () => read(n[0]))); if (lang() !== 'ar') d.children[1].textContent = `${ref(n[0])} → ${ref(n[1])}`; out.push(d); }
    const tj = el('section', 'card flat'); tj.append(el('h2', '', t('tajweed')), el('p', 'small', t('tjWhy')), btn(t('open'), () => { location.hash = '#/tajweed'; })); out.push(tj);
    const f = el('input', 'find'); f.type = 'search'; f.placeholder = t('find'); f.setAttribute('aria-label', t('find')); f.dir = 'auto'; const box = el('div'); const tabs = el('div', 'tabs');
    const list = () => {
      const s = f.value.trim(); tabs.hidden = !!s; box.replaceChildren(); if (s) { const at = X.place(q, s), r = at === null ? X.search(q, s) : { n: 1, list: [at] }; box.append(el('p', 'small', r.n ? `${r.n} ${t('found')}${r.n > 60 ? ' · ' + t('firstOnly') : ''}` : t('none'))); r.list.forEach((a) => { const b = el('button', 'hit'); b.type = 'button'; b.append(el('b', '', ref(a)), quote(a)); b.onclick = () => read(a); box.append(b); }); return; }
      tabs.replaceChildren(...['surah', 'juz'].map((k) => { const b = btn(t(k === 'surah' ? 'surahs' : 'juz'), () => { tab = k; list(); }, 'tab'); b.setAttribute('aria-pressed', tab === k); return b; }));
      const g = el('div', 'grid'); (tab === 'surah' ? q.surahs.map((x, i) => [i + 1, name(i).replace('سورة ', ''), `${x.n} ${t('ayat')} · ${t('page')} ${q.ayat[x.start].page + 1}`, x.start]) : q.juz.map((a, i) => [i + 1, `${t('juz1')} ${i + 1}`, `${ref(a)} · ${t('page')} ${q.ayat[a].page + 1}`, a])).forEach((x) => { const b = el('button', 'item'); b.type = 'button'; const d = el('span', 'item-t'); d.append(el('b', '', x[1]), el('small', '', x[2])); b.append(el('span', 'num', x[0]), d); b.onclick = () => read(x[3]); g.append(b); }); box.append(g);
    };
    let w = 0; f.oninput = () => { clearTimeout(w); w = setTimeout(list, 160); }; list(); out.push(f, tabs, box); return out;
  }
  function plan() {
    const out = [el('h1', '', t('plan')), el('p', 'muted', t('planWhy'))], p = mine(), start = (d) => { state.plan = { r: q.r, days: d, t: Date.now(), done: [] }; save(); route(); };
    if (state.plan && !p) out.push(el('p', 'card flat', `${t('planOther')} ${t(state.plan.r)}`));
    if (!p) { const g = el('div', 'row'); L.DAYS.forEach((d) => g.append(btn(`${d} ${t(d > 10 ? 'dayUnit' : 'days')}`, () => start(d), 'btn-big'))); const f = el('form', 'row'), i = el('input'); i.type = 'number'; i.min = 1; i.max = 120; i.setAttribute('aria-label', t('other')); i.placeholder = t('other'); const b = btn('OK'); b.type = 'submit'; f.append(i, b); f.onsubmit = (e) => { e.preventDefault(); const n = +i.value; if (Number.isInteger(n) && n >= 1 && n <= 120) start(n); }; out.push(el('h2', '', t('planPick')), g, f); return out; }
    const all = planOf(p), n = nextPart(); out.push(el('p', 'muted', t('noHurry'))); if (!n) out.push(el('p', 'card flat', t('planEnd')));
    out.push(choice(t('sittings'), p.n || 0, L.SITTINGS.map((x) => [x, x ? String(x) : t('byLength')]), (x) => { const old = planOf(p), next = { ...p, n: x }; if (!x) delete next.n; next.done = L.keep(old, p.done, planOf(next)); state.plan = next; }), el('p', 'muted small', t('sittingsWhy')));
    all.forEach((d, i) => { const s = el('details', 'card flat'), done = d.parts.filter((_, k) => p.done.includes(`${i}:${k}`)).length; s.open = !!n && n[3] === i; const h = el('summary'); h.append(el('b', '', `${t('day')} ${i + 1}`), ` · ${ref(d.from)} – ${ref(d.to)} · ${L.pages(q, d.from, d.to)} ${t('pages')}${done ? ` · ${done}/${d.parts.length}` : ''}`); s.append(h);
      d.parts.forEach(([a, b], k) => { const id = `${i}:${k}`, r = el('div', 'part'), c = el('input'); c.type = 'checkbox'; c.checked = p.done.includes(id); c.id = 'd' + id; c.setAttribute('aria-label', `${t('sitting')} ${k + 1}: ${t('done')}`); c.onchange = () => { p.done = c.checked ? p.done.concat(id) : p.done.filter((x) => x !== id); save(); }; const at = p.n === 5 && d.parts.length === 5 ? t('prayers').split('|')[k] : `${t('sitting')} ${k + 1}`, l = el('label'); l.append(el('b', '', at), ` · ${ref(a)} – ${ref(b)} (${L.pages(q, a, b)} ${t('pages')})`, el('small', 'muted', t(L.why(q, b) === 'surah' ? 'endSurah' : 'endRuku'))); l.htmlFor = c.id; r.append(c, l, btn(t('open'), () => read(a))); s.append(r); }); out.push(s); });
    out.push(btn(t('planStop'), async () => { if (await ask(t('planStopAsk'), t('planStop'))) { state.plan = null; save(); route(); } })); return out;
  }
  async function marks() {
    const out = [el('h1', '', t('marks'))], of = (k) => { const [r, s, n] = k.split(':'); return r === q.r ? q.at(s - 1, +n) : -1; }, line = (a, text, drop) => { const d = el('div', 'hit'), b = el('button', 'hit-go'); b.type = 'button'; b.append(el('b', '', ref(a)), text ? el('p', 'note', text) : quote(a)); b.onclick = () => read(a); d.append(b); if (drop) d.append(button('x', t('remove'), drop)); return d; };
    const S = state.saved.map((b) => of(b.k)).filter((a) => a >= 0).sort((a, b) => a - b), N = Object.keys(state.notes).map(of).filter((a) => a >= 0).sort((a, b) => a - b); let K = []; try { K = await ink.keys(); } catch (e) { toast(t('inkFail')); } const P = [...new Set(K.map((k) => k.replace('nb:', '')).concat(Object.keys(state.sticks), Object.keys(state.typed)).filter((k) => k.startsWith(q.r + ':')).map((k) => +k.split(':')[1]))].sort((a, b) => a - b);
    const M = await library.mine().catch(() => []); if (!S.length && !N.length && !P.length && !M.length) out.push(el('p', 'muted', t('empty')));
    out.push(...M); if (S.length) out.push(el('h2', '', t('savedList')), ...S.map((a) => line(a, '', () => { state.saved = state.saved.filter((b) => b.k !== key(a)); save(); route(); }))); if (N.length) out.push(el('h2', '', t('notes')), ...N.map((a) => line(a, state.notes[key(a)])));
    if (P.length) { const g = el('div', 'row'); P.forEach((p) => g.append(btn(`${t('page')} ${p}`, () => { const a = q.ayat.findIndex((x) => x.page === p - 1); read(a < 0 ? q.pages[p - 1].from : a, true); }))); out.push(el('h2', '', t('inkList')), g); }
    const pages = [...new Set([...P.map((p) => p - 1), ...N.map((a) => q.ayat[a].page)])].sort((a, b) => a - b); if (pages.length) out.push(btn(t('pdf'), () => pdf(pages), 'btn-main')); return out;
  }
  function choice(label, now, list, f) { const s = el('fieldset', 'opt'); s.append(el('legend', '', label)); const r = el('div', 'row'); list.forEach(([v, x]) => { const b = btn(x, () => { f(v); save(); route(); }, 'tab'); b.setAttribute('aria-pressed', now === v); r.append(b); }); s.append(r); return s; }
  /* The text and its official font together, and only if this device draws them correctly. */
  async function mushaf(r) { const x = await X.load(r, '../data/'); await document.fonts.load(`100px "QN-${r}"`); if (!window.QN_SHAPE.right(x)) throw new Error('old browser'); return x; }
  async function riwaya(r) { const old = q, l = old && state.last[old.r]; q = await mushaf(r); state.r = r; if (old && l && old.r !== r) state.last[r] = { a: X.move(old, q, l.a), t: Date.now(), put: l.put }; save(); }
  function set() {
    const s = state.set, yn = [[true, t('yes')], [false, t('no')]], out = [el('h1', '', t('set'))], v = el('input'); v.type = 'range'; v.min = 0.05; v.max = 1; v.step = 0.05; v.value = s.volume; v.id = 'vol'; v.onchange = () => { s.volume = +v.value; save(); }; const lv = el('label', '', t('volume')); lv.htmlFor = 'vol';
    out.push(choice(t('riwaya'), q.r, [['warsh', t('warsh')], ['hafs', t('hafs')]], (r) => riwaya(r).then(route).catch(broken)), choice(t('lang'), lang(), [['ar', 'العربية'], ['fr', 'Français'], ['en', 'English']], (x) => { s.lang = x; }), choice(t('look'), s.theme, ['paper', 'white', 'night'].map((x) => [x, t(x)]), (x) => { s.theme = x; }), choice(t('turn'), s.turn, yn, (x) => { s.turn = x; }), choice(t('finger'), s.finger, [['auto', t('auto')], ['yes', t('yes')], ['no', t('no')]], (x) => { s.finger = x; }), choice(t('sound'), s.sound, yn, (x) => { s.sound = x; })); if (s.sound) out.push(lv, v);
    const file = el('input'); file.type = 'file'; file.accept = '.json,application/json'; file.hidden = true; file.onchange = async () => { let b; try { b = restore(await file.files[0].text()); } catch (e) { toast(t('bringBad')); return; } if (await ask(`${t('bringAsk')} ${b.saved} ${t('savedList')} · ${b.notes} ${t('notes')} · ${b.sheets} ${t('inkList')}`, t('bring'))) { try { await b.write(); location.hash = '#/'; location.reload(); } catch (e) { toast(t('inkFail')); } } };
    const r = el('div', 'row'); r.append(btn(t('make'), async () => { try { await window.QN_PDF.give(new Blob([await backup()], { type: 'application/json' }), `bleupanda-qn-${new Date().toISOString().slice(0, 10)}.json`); } catch (e) { if (!/cancel/i.test(e.message)) toast(t('pdfFail')); } }), btn(t('bring'), () => file.click()), file); out.push(el('h2', '', t('keep')), el('p', 'muted', t('keepWhy')), r);
    const src = (k, url, label) => { const p = el('p', 'muted', t(k) + ' '), a = el('a', '', label); a.href = url; a.target = '_blank'; a.rel = 'noopener'; p.append(a); return p; }; out.push(el('h2', '', t('src')), src('srcText', 'https://qurancomplex.gov.sa/quran-developer-platform', 'qurancomplex.gov.sa'), src('srcMean', 'https://qurancomplex.gov.sa/quran-developer-platform', 'qurancomplex.gov.sa'), src('wjSrc', 'https://ketabonline.com/ar/books/102750', 'ketabonline.com'), src('tjSrc', 'https://qurancomplex.gov.sa/quran-developer-platform', 'qurancomplex.gov.sa'), src('srcWords', 'https://qurancomplex.gov.sa/quran-developer-platform', 'qurancomplex.gov.sa'), src('srcTanzil', 'https://tanzil.net', 'tanzil.net'), src('srcPen', 'https://github.com/steveruizok/perfect-freehand', 'GitHub'), el('p', 'card flat', t('limit')));
    if (CODE) out.push(el('p', 'muted', `${t('version')} ${CODE.versionName} (${CODE.versionCode})`)); if (native) out.push(btn(t('check'), async () => { try { news = await window.QN_UPDATE.look(CODE.versionCode); if (news) location.hash = '#/'; else toast(t('last')); } catch (e) { toast(t('checkFail')); } })); return out;
  }
  function welcome() {
    const b = el('div', 'wel'), i = el('img'); i.src = '../img/logo-640.webp'; i.width = i.height = 260; i.alt = 'BleuPanda Qn'; b.append(i, el('h1', '', t('choose')), el('p', 'muted', t('chooseNote')));
    ['warsh', 'hafs'].forEach((r) => { const c = el('button', 'pick'); c.type = 'button'; c.append(el('b', '', t(r)), el('small', '', t(r + 'Where'))); c.onclick = () => riwaya(r).then(route).catch(broken); b.append(c); });
    const l = el('div', 'row'); [['ar', 'العربية'], ['fr', 'Français'], ['en', 'English']].forEach(([k, x]) => { const c = btn(x, () => { state.set.lang = k; save(); route(); }, 'tab'); c.setAttribute('aria-pressed', lang() === k); l.append(c); }); b.append(l); app.replaceChildren(b);
  }
  function broken(e) { app.replaceChildren(el('p', 'card broken', t(e.message !== 'old browser' ? 'bad' : native ? 'oldApp' : 'oldWeb'))); console.error(e); }
  let turn = 0;
  async function route() {
  /* Recent Android draws the page under the clock; older Android keeps a band there, always light (styles.xml). */
  const under = () => { const e = el('i'); e.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top)'; document.body.append(e); const h = parseFloat(getComputedStyle(e).paddingTop); e.remove(); return h > 0; };
    const me = ++turn, d = document.documentElement; d.lang = lang(); d.dir = lang() === 'ar' ? 'rtl' : 'ltr'; d.dataset.theme = state.set.theme; if (native) try { C.Plugins.SystemBars.setStyle({ style: state.set.theme === 'night' && under() ? 'DARK' : 'LIGHT' }); } catch (e) { /* only the colour of the clock */ } document.querySelectorAll('dialog').forEach((x) => x.close()); if (reader) { reader.close(); reader = null; } document.body.classList.remove('reading');
    if (!state.r) { welcome(); return; } const h = location.hash; if (h.startsWith('#/read')) { openReader(h.endsWith('study')); return; } const v = /^#\/visit\/([a-z0-9]+)\/(\d+)-(\d+)$/.exec(h); if (v && +v[2] <= +v[3] && +v[3] < q.ayat.length) { app.dataset.at = h; await visit(v[1], +v[2], +v[3]).catch(() => { location.hash = '#/topics'; }); return; }
    const wj = /^#\/warsh(?:\/(\d+))?$/.exec(h), mo = /^#\/letters(?:\/(\d+))?$/.exec(h), tj = /^#\/tajweed(?:\/(\d+)(?:\/(\d+))?)?$/.exec(h), tp = /^#\/(topics?)(?:\/([a-z0-9]+))?$/.exec(h), at = wj ? () => (wj[1] ? tajweed.warshLesson(+wj[1]) : tajweed.warshList()).catch(() => [el('p', 'card', t('tjFail'))]) : mo ? () => tajweed.letter(+mo[1] || 1).catch(() => [el('p', 'card', t('tjFail'))]) : tj ? () => (tj[1] ? tajweed.chapter(+tj[1], tj[2]) : tajweed.list()).catch(() => [el('p', 'card', t('tjFail'))]) : tp ? () => library[tp[1] === 'topic' ? 'topic' : 'screen'](tp[2] || '').catch(() => [el('p', 'card', t('libFail'))]) : { '#/plan': plan, '#/marks': marks, '#/set': set }[h] || home, kids = await at(); if (me !== turn) return;
    const nav = el('nav', 'nav'); [['#/', 'mushaf', 'book'], ['#/topics', 'topics', 'topic'], ['#/plan', 'plan', 'check'], ['#/marks', 'marks', 'note'], ['#/set', 'set', 'size']].forEach(([u, k, ic]) => { const a = el('a'); a.href = u; a.innerHTML = icon(ic); a.append(el('span', '', t(k))); if (({ '#/plan': 1, '#/marks': 1, '#/set': 1 }[h] ? h : tp ? '#/topics' : '#/') === u) a.setAttribute('aria-current', 'page'); nav.append(a); });
    const same = app.dataset.at === h, y = scrollY, box = el('div', 'box'); box.append(...kids); app.replaceChildren(box, nav); app.dataset.at = h; scrollTo(0, same ? y : 0);
  }
  addEventListener('hashchange', route);
  (async () => {
    app.append(el('p', 'wait', t('wait'))); if (state.r) { try { q = await mushaf(state.r); } catch (e) { broken(e); return; } } await route();
    await offThePage().catch(() => {});
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    if (native) { C.Plugins.App.addListener('backButton', () => { const d = document.querySelector('dialog[open]'); if (d) d.close(); else if (location.hash && location.hash !== '#/') location.hash = '#/'; else C.Plugins.App.exitApp(); }); window.QN_UPDATE.look(CODE.versionCode).then((n) => { news = n; if (n && !reader && state.r && /^(#\/)?$/.test(location.hash)) route(); }).catch(() => {}); } else if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js').catch(() => {});
  })();
  window.QN = { state, now: () => (reader ? reader.now() : null), q: () => q, reader: () => reader, sound, ref, ayah };
})();
