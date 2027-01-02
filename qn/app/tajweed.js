/* BleuPanda Qn · the lessons of tajweed: "al-Tajweed al-Muyassar" of the King Fahd Complex, shown exactly as in its file (tools/build-tajweed.py).
   The book is for Hafs, by the way of al-Shatibiyya. Its examples always open on the Mushaf of Hafs; in Warsh the screen says so. */
(function (root) {
  'use strict';
  const SHA = 'bb1da3b17dcd3716f05b9d8c5a76daadd7778ed1cd78c429364c746e443b8f92';
  const WSHA = 'c17164cc9e0a46f3cc7242ae3e213171a617044bb7ddc6f1161edf04e3f74908';   // made by tools/build-warsh.py: the verses of Ibn Barri on the reading of Nafi'
  const got = {};
  const load = (base) => file(base + 'tajweed.json?v=1', SHA), loadWarsh = (base) => file(base + 'warsh-tajweed.json?v=1', WSHA);
  function file(url, sha) {
    if (!got[url]) got[url] = (async () => {
      const x = await fetch(url); if (!x.ok) throw new Error('missing'); const b = await x.arrayBuffer();
      const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map((n) => n.toString(16).padStart(2, '0')).join(''); if (h !== sha) throw new Error('changed');
      return JSON.parse(new TextDecoder().decode(b));
    })().catch((e) => { got[url] = null; throw e; });
    return got[url];
  }
  const flat = (s) => s.map((x) => (x[0] === 'n' ? '' : x[1])).join(''), lines = (b) => (b[0] === 't' ? b[1].map((r) => r.join(' ')) : b.slice(1).map(flat));
  /* Paragraphs that hold all the words asked, in the order of the book. */
  function search(d, plain, ask) {
    const w = ask.trim().split(/\s+/).map((x) => plain(x, true)).filter((x) => x.length > 1), out = []; if (!w.length) return out;
    d.chapters.forEach((c, n) => c.blocks.forEach((b, i) => lines(b).forEach((s) => { const k = s.split(/\s+/).map((x) => plain(x, true)).join(' '); if (w.every((x) => k.includes(x))) out.push([n, i, s]); }))); return out;
  }
  const api = { SHA, WSHA, load, loadWarsh, search, flat, lines };
  /* a: {t, el, btn, dialog, state, save, text, q(), visit} */
  const screens = (a) => {
    const { t, el, btn } = a, go = (n, i) => { location.hash = '#/tajweed/' + (n + 1) + (i === undefined ? '' : '/' + i); }; let asked = '';
    const book = async () => { const d = await load('../data/'); document.fonts.load('20px "QN-hafs"').catch(() => {}); return d; };
    const mushaf = async (r) => (a.q().r === r ? a.q() : a.text.load(r, '../data/'));
    const ar = (k, c, x) => { const e = el(k, c, x); e.lang = 'ar'; e.dir = 'rtl'; return e; };
    const credit = () => [el('p', 'muted small', t('tjSrc')), ...(a.q().r === 'warsh' ? [el('p', 'card flat tj-w', t('tjWarsh'))] : [])];
    async function example(places, from, r = 'hafs') {
      const q = await mushaf(r), row = el('div', 'row'), d = a.dialog([el('h2', '', t('tjExample')), ...places.flatMap(([n, f, c]) => {
        const p = ar('p', 'ay ' + r), line = q.ayat[n].w.flatMap((w, i) => { const v = w.replace(/[ \u00a0]*\u06dd[\u0660-\u0669]+/, ''); return [i >= f && i < f + c ? el('span', 'tj-on', v) : v, ' ']; }); p.append(...line); return [el('b', '', `${q.surahs[q.ayat[n].s].ar} ${q.ayat[n].n}`), p];
      }), el('p', 'muted small', t(r === 'hafs' ? 'tjHafs' : 'wjMushaf')), row], 'dlg-me'); if (a.q().r === r) row.append(btn(t('tjOpen'), () => { d.close(); a.visit(places[0][0], from); })); row.append(btn(t('close'), () => d.close(), 'btn-main')); d.scrollTop = 0;
    }
    const fill = (e, seg, note, from) => { seg.forEach((s) => {
      if (s[0] === 'n') { const b = el('button', 'tj-n', s[1]); b.type = 'button'; b.setAttribute('aria-label', `${t('tjNote')} ${s[1]}`); b.onclick = () => note(s[1]); e.append(b); } else if (s[0] === 'q') e.append(el('span', 'tj-q', s[1])); else if (s[0] === 'b') e.append(el('b', '', s[1]));
      else if (s[0] === 'r' && s[2]) { const b = el('button', 'tj-r', s[1].trim()); b.type = 'button'; b.onclick = () => example(s[2], from).catch(() => {}); e.append(/^\s/.test(s[1]) ? ' ' : '', b, /\s$/.test(s[1]) ? ' ' : ''); } else e.append(s[1]);
    }); return e; };
    /* Warsh: our short explanation (waiting for review), the verses it rests on, and words of the Mushaf of Warsh. */
    const warsh = async () => { const w = await loadWarsh('../data/'); document.fonts.load('20px "QN-warsh"').catch(() => {}); return w; }, about = () => el('p', 'card flat tj-w', t('wjNote'));
    async function warshList() { const w = await warsh(); return [btn(t('tjAll'), () => { location.hash = '#/tajweed'; }, 'link'), el('h1', '', t('wjTitle')), el('p', 'muted', t('wjWhy')), about(), ...w.lessons.map((l, n) => { const r = el('div', 'tp'), x = ar('button', 'tp-go'); x.type = 'button'; x.append(el('b', '', `${n + 1}. ${l.title}`)); x.onclick = () => { location.hash = '#/warsh/' + (n + 1); }; r.append(x); return r; })]; }
    async function warshLesson(n) {
      const w = await warsh(), q = await mushaf('warsh'), l = w.lessons[n - 1]; if (!l) return warshList(); const end = el('div', 'row'); if (n > 1) end.append(btn(t('tjPrev'), () => { location.hash = '#/warsh/' + (n - 1); })); if (n < w.lessons.length) end.append(btn(t('tjNext'), () => { location.hash = '#/warsh/' + (n + 1); }, 'btn-main'));
      return [btn(t('wjAll'), () => { location.hash = '#/warsh'; }, 'link'), ar('h1', '', l.title), ...l.points.map(([say, vs, ex], i) => {
        const c = ar('section', 'card tj'); c.id = 'w' + i; c.append(el('p', 'wj-say', say)); if (ex.length) { const g = el('div', 'chips'); ex.forEach(([y, f, m]) => { const b = btn(root.QN_GHARIB.text(q, { a: y, i: f, n: m }), () => example([[y, f, m]], `w${n}b${i}`, 'warsh').catch(() => {}), 'wj-x'); b.setAttribute('aria-label', `${b.textContent} ${q.surahs[q.ayat[y].s].ar} ${q.ayat[y].n}`); g.append(b); }); c.append(g); }
        const d = el('details'); d.append(el('summary', '', `من متن ابن بري (${vs.length === 1 ? 'البيت' : 'الأبيات'} ${vs.length > 1 && vs[vs.length - 1] - vs[0] === vs.length - 1 ? vs[0] + '-' + vs[vs.length - 1] : vs.join('، ')})`)); vs.forEach((v) => { const p = el('div', 'tj-v'); p.append(el('p', '', w.verses[v][0]), el('p', '', w.verses[v][1])); d.append(p); }); c.append(d); return c;
      }), end, about()];
    }
    async function list() {
      const d = await book(), f = el('input', 'find'), box = el('div', 'tps'), last = a.state.set.tajweed; f.type = 'search'; f.dir = 'auto'; f.placeholder = t('tjFind'); f.setAttribute('aria-label', t('tjFind')); f.maxLength = 60; f.value = asked;
      const line = (b, s, fn) => { const r = el('div', 'tp'), x = ar('button', 'tp-go'); x.type = 'button'; x.append(el('b', '', b)); if (s) x.append(el('small', '', s)); x.onclick = fn; r.append(x); return r; };
      const paint = () => { asked = f.value; const s = asked.trim(); if (!s) { box.replaceChildren(...d.chapters.map((c, n) => line(`${n + 1}. ${c.title}`, c.blocks.filter((b) => b[0] === 'h1').slice(0, 4).map((b) => flat(b[1]).replace(/:$/, '')).join(' · '), () => go(n)))); return; }
        const r = search(d, a.text.plain, s); box.replaceChildren(el('p', 'small', r.length ? `${r.length} ${t('found')}${r.length > 40 ? ' · ' + t('firstOnly40') : ''}` : t('tjNone')), ...r.slice(0, 40).map(([n, i, x]) => line(d.chapters[n].title, x.length > 220 ? x.slice(0, 220) + '…' : x, () => go(n, i)))); }; f.oninput = paint; paint();
      const on = last && d.chapters[last - 1] ? [btn(`${t('tjGo')} ${d.chapters[last - 1].title}`, () => go(last - 1), 'btn-main')] : [];
      const mv = el('section', 'card flat'); mv.append(el('h2', '', t('moTitle')), el('p', 'small', t('moWhy')), btn(t('open'), () => { location.hash = '#/letters'; }, 'btn-main'));
      const wj = el('section', 'card flat'); wj.append(el('h2', '', t('wjTitle')), el('p', 'small', t('wjWhy')), btn(t('open'), () => { location.hash = '#/warsh'; }, 'btn-main'));
      return [el('h1', '', t('tajweed')), el('p', 'muted', t('tjWhy')), ...(a.q().r === 'warsh' ? [wj, ...credit(), mv] : [...credit(), mv, wj]), ...on, f, box];
    }
    /* The letters: the drawing that moves, beside the words of the book. */
    const M = root.QN_MOUTH, all = M ? M.PLACES.flatMap(([p, l], k) => l.map(([name, sign]) => ({ p, k, name, sign }))) : [], letters = (l) => { const w = el('div', 'chips mo-ab'); w.dir = 'rtl'; l.forEach((x) => { const b = btn(x.sign, () => { location.hash = '#/letters/' + (all.indexOf(x) + 1); }, 'mo-b'); b.lang = 'ar'; b.setAttribute('aria-label', x.name); w.append(b); }); return w; };
    async function letter(n) {
      const d = await book(), x = all[n - 1] || all[0], i = M.place(d, x.p), tr = M.traits(d, x.name), ab = letters(all), fig = M.view({ t, el, btn }, d, x.name), words = ar('div', 'card tj'), chips = el('div', 'chips'), def = ar('div', 'mo-def'); ab.children[all.indexOf(x)].setAttribute('aria-pressed', true); chips.dir = 'rtl';
      words.append(el('h2', '', x.name), el('b', '', t('moWhere')), fill(el('p'), d.chapters[7].blocks[i][1], () => go(7, i), `8b${i}`)); if (M.row(d, x.name)) { words.append(el('b', '', t('moTraits')), chips, def); tr.forEach((s) => { const m = M.meaning(d, s), b = btn(s, () => { chips.querySelectorAll('button').forEach((z) => z.setAttribute('aria-pressed', z === b)); def.replaceChildren(fill(el('p'), d.chapters[8].blocks[m[1]][1], () => go(8, m[1]), `9b${m[1]}`)); }, 'tab'); b.setAttribute('aria-pressed', false); chips.append(b); }); }
      const note = el('p', 'muted small', t('moNote')), o = all.indexOf(x), end = el('div', 'row'); if (o) end.append(btn(`${t('moPrev')} ${all[o - 1].sign}`, () => { location.hash = '#/letters/' + o; })); if (o < all.length - 1) end.append(btn(`${t('moNext')} ${all[o + 1].sign}`, () => { location.hash = '#/letters/' + (o + 2); }, 'btn-main'));
      const two = el('div', 'mo-two'); two.append(fig, words); return [btn(t('tjAll'), () => { location.hash = '#/tajweed'; }, 'link'), el('h1', '', t('moTitle')), ab, two, end, note, ...credit()];
    }
    async function chapter(n, at) {
      const d = await book(), c = d.chapters[n - 1]; if (!c) return list(); a.state.set.tajweed = n; a.save();
      const art = ar('article', 'tj card'), notes = el('ol', 'tj-notes'), note = (k) => { const x = notes.children[k - 1]; notes.querySelectorAll('.gh-on').forEach((z) => z.classList.remove('gh-on')); x.classList.add('gh-on'); x.scrollIntoView({ block: 'center' }); };
      c.blocks.forEach((b, i) => { let e; if (b[0] === 't') { e = el('div', 'tj-t'); const g = el('table'); b[1].forEach((r) => { const w = el('tr'); r.forEach((x, k) => { const z = el(k ? 'td' : 'th', '', x); if (!k) z.scope = 'row'; w.append(z); }); g.append(w); }); e.append(g); } else if (b[0] === 'v') { e = el('div', 'tj-v'); b.slice(1).forEach((s) => e.append(fill(el('p'), s, note, `${n}b${i}`))); } else e = fill(el({ h1: 'h2', h2: 'h3', h3: 'h4' }[b[0]] || 'p', b[0] === 'l1' ? 'tj-l' : b[0] === 'l2' ? 'tj-l tj-l2' : ''), b[1], note, `${n}b${i}`); e.dataset.b = i; art.append(e); if (n === 8) { const l = all.filter((x) => M.place(d, x.p) === i); if (l.length) { const w = letters(l); w.prepend(el('small', 'muted', t('moSee'))); art.append(w); } } });
      if (n === 9) art.prepend(btn(t('moTitle'), () => { location.hash = '#/letters'; }, 'btn-main'));
      c.notes.forEach((s) => notes.append(fill(ar('li'), s, () => {}))); if (c.notes.length) art.append(el('h4', '', 'الحواشي'), notes);
      const end = el('div', 'row'); if (n > 1) end.append(btn(t('tjPrev'), () => go(n - 2))); if (n < d.chapters.length) end.append(btn(t('tjNext'), () => go(n), 'btn-main'));
      if (at !== undefined) setTimeout(() => { const e = art.querySelector(`[data-b="${+at}"]`); if (e) { e.classList.add('gh-on'); e.scrollIntoView({ block: 'center' }); } }, 120);
      return [btn(t('tjAll'), () => { location.hash = '#/tajweed'; }, 'link'), ar('h1', '', c.title), ...credit(), art, end];
    }
    return { list, chapter, letter, warshList, warshLesson };
  };
  api.screens = screens; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_TAJWEED = api;
})(typeof window !== 'undefined' ? window : globalThis);
