/* BleuPanda Qn · the open Mushaf. Mushaf mode: only the pages. Study mode: the page, the pens and a notebook beside or behind it.
   o: {q, state, save, t, ink, sound, leave(), ayah(a), part(): [from, to, label] or null, finish(), toast(text), pdf(pages)} */
(function (root) {
  'use strict';
  const { make, fit, RATIO, AR, el } = root.QN_PAGE, I = root.QN_INK;
  const P = { back: 'M15 5l-7 7 7 7', book: 'M12 6c-2-1.6-5-2-8-1.6V18c3-.4 6 0 8 1.6 2-1.6 5-2 8-1.6V4.4C17 4 14 4.4 12 6zm0 0v13.6', pen: 'M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19l-4 1zM14.5 6.5l3 3', mark: 'M9 14l6.5-9 4 3-6.5 9H9v-3zM4 20h9', line: 'M7 4v7a5 5 0 0010 0V4M5 20h14', rub: 'M8 20h12M4.5 14.5l8-9 7 6-7.5 8.5H8l-3.5-3.5a1.5 1.5 0 010-2z', hand: 'M9 11V5.5a1.5 1.5 0 013 0V11m0-1V4.8a1.5 1.5 0 013 0V11m0-4a1.5 1.5 0 013 0v7c0 4-2.5 6.5-6 6.5-3 0-4.500-1.500-6-4.500l-2-4c-.5-1.200 1-2.200 2-1.200l2 2.200', undo: 'M8 5L4 9l4 4M4 9h9a6 6 0 010 12h-3', redo: 'M16 5l4 4-4 4M20 9h-9a6 6 0 000 12h3', save: 'M7 4h10v16l-5-4-5 4V4z', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', pdf: 'M12 4v11m0 0l-4-4m4 4l4-4M5 20h14', note: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3', check: 'M5 12.500l4.500 4.500L19 7.500', size: 'M4 7h16M4 12h16M4 18h16', x: 'M6 6l12 12M18 6L6 18' };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  function button(n, label, f, cls) { const b = el('button', 'ib ' + (cls || '')); b.type = 'button'; b.innerHTML = icon(n); b.title = label; b.setAttribute('aria-label', label); b.onclick = f; return b; }

  function open(host, o, page, study) {
    const { q, state, t } = o, still = matchMedia('(prefers-reduced-motion: reduce)'); let p = page, mode = study ? 'study' : 'read', face = 'page', tool = 'pen', size = 1, color = { pen: I.COLORS[0], line: I.COLORS[2], mark: I.LIGHT[0] }, sheets = [], busy = false, dead = false, turn = 0;
    host.className = 'rd'; const stage = el('div', 'rd-stage'), top = el('div', 'rd-bar rd-top'), tools = el('div', 'rd-bar rd-tools'); host.replaceChildren(stage, top, tools);
    let bars = true, W = 300, two = false, beside = false;

    const marks = (e) => { e.querySelectorAll('.w').forEach((w) => { const a = +w.dataset.a, k = o.key(a), m = state.marks[k]; if (m !== undefined) w.style.setProperty('--m', I.LIGHT[m] + '80'); else w.style.removeProperty('--m'); w.classList.toggle('w-on', m !== undefined); if (w.classList.contains('w-end')) { w.classList.toggle('w-note', !!state.notes[k]); w.classList.toggle('w-save', state.saved.some((b) => b.k === k)); } }); const part = o.part(); if (part) e.querySelectorAll(`.w-end[data-a="${part[1]}"]`).forEach((w) => w.classList.add('w-stop')); const l = state.last[q.r]; if (l && l.put) e.querySelectorAll(`.w-end[data-a="${l.a}"]`).forEach((w) => w.classList.add('w-here')); };
    const leaf = (i) => { const e = i >= 0 && i < 604 ? make(q, i, W) : el('div', 'pg pg-none'); if (i < 0 || i > 603) e.style.cssText = `width:${W}px;height:${W * RATIO}px`; else marks(e); return e; };
    const fitAll = (e) => e.querySelectorAll('.pg:not(.pg-none)').forEach(fit);
    const pair = (i) => (two ? [i - (i % 2), i - (i % 2) + 1] : [i]);

    function layout() {
      const study = mode === 'study', w = host.clientWidth, h = host.clientHeight; host.classList.toggle('rd-study', study); host.classList.toggle('rd-side', study && w > h && h < 620);
      const sw = stage.clientWidth, sh = stage.clientHeight, wide = sw > sh * 1.05 && sw >= 760; beside = study && wide; two = !study && wide;
      const n = two || beside ? 2 : 1; W = Math.floor(Math.min(sw / n, sh / RATIO)); if (W < 300 && sw / n > W) W = Math.floor(Math.min(sw / n, 620)); stage.classList.toggle('rd-scroll', W * RATIO > sh + 1); host.classList.toggle('rd-one', n === 1 && W > sw - 40);   // a phone: the paper fills the screen return [w, h].join();
    }
    async function ink(e, key) {
      const mine = turn; let s = []; try { s = await o.ink.get(key); } catch (x) { o.toast(t('inkFail')); } if (dead || mine !== turn) return null;
      const sh = I.sheet(e, { strokes: s, sound: o.sound, tool: () => (tool === 'hand' ? null : { t: tool, c: color[tool], size }), finger: () => state.set.finger === 'yes' || (state.set.finger === 'auto' && !o.pen.seen), pen: () => { o.pen.seen = true; }, save: (v) => { last = sh; buttons(); o.ink.put(key, v).catch(() => o.toast(t('inkFail'))); } });
      sh.on(tool !== 'hand'); return sh;
    }
    let last = null;
    async function draw() {
      turn += 1; layout(); const row = el('div', 'rd-row'); sheets = []; last = null; const list = pair(p);
      const book = () => { const b = el('div', 'nb'); b.style.cssText = `width:${W}px;height:${W * RATIO}px;--u:${W / 100}px`; b.append(el('div', 'nb-head', t('book') + ' · ' + t('page') + ' ' + AR(p + 1))); return b; };
      let pg = null, nb = null; if (mode === 'study') { if (beside || face === 'page') { pg = leaf(p); row.append(pg); } if (beside || face === 'book') { nb = book(); row.append(nb); } } else list.forEach((i) => row.append(leaf(i)));
      stage.replaceChildren(row); fitAll(row); stage.scrollTop = 0; remember(); head(); buttons();
      if (mode === 'study') { const mine = turn, got = await Promise.all([pg && ink(pg, `${q.r}:${p + 1}`), nb && ink(nb, `nb:${q.r}:${p + 1}`)]); if (mine === turn) { sheets = got.filter(Boolean); last = sheets[0] || null; buttons(); } }
    }
    /* The place to come back to: the ayah chosen by the reader, or the first one that begins on this page. */
    function remember() { const l = state.last[q.r], on = pair(p); if (l && l.put && on.includes(q.ayat[l.a].page)) { l.t = Date.now(); o.save(); return; } const g = q.pages[p]; let a = g.from; if (q.ayat[a].page !== p && g.to > a) a += 1; state.last[q.r] = { a, t: Date.now(), put: false }; o.save(); }

    /* Turning a leaf. The next page is on the left: its left edge rises and goes to the right, as in an Arabic book. */
    async function go(to) {
      to = Math.max(0, Math.min(603, to)); const from = pair(p), next = pair(to); if (busy || to === p || from[0] === next[0]) { if (to !== p) { p = to; remember(); head(); } return; }
      const near = Math.abs(next[0] - from[0]) <= (two ? 2 : 1), on = to > p; p = to;
      if (!state.set.turn || still.matches || !near || mode === 'study' || !stage.animate) { draw(); return; }
      busy = true; const row = el('div', 'rd-row rd-turning'), fly = el('div', 'leaf'), side = (e, c) => { const f = el('div', 'leaf-face ' + c); f.append(e, el('div', 'leaf-shade')); return f; };
      if (two) { const [r0, l0] = from, [r1, l1] = next; row.append(leaf(on ? r0 : r1), leaf(on ? l1 : l0)); fly.append(side(leaf(on ? l0 : l1), 'leaf-a'), side(leaf(on ? r1 : r0), 'leaf-b')); } else { row.append(leaf(on ? to : from[0])); fly.append(side(leaf(on ? from[0] : to), 'leaf-a')); }
      fly.style.width = W + 'px'; fly.style.height = W * RATIO + 'px'; row.append(fly); stage.replaceChildren(row); fitAll(row);
      const end = two ? 'rotateY(180deg)' : 'rotateY(102deg)', k = [{ transform: 'rotateY(0deg)' }, { transform: end }]; if (!on) k.reverse();
      const time = { duration: two ? 620 : 430, easing: 'cubic-bezier(.35,.05,.3,1)', fill: 'both' }; fly.querySelectorAll('.leaf-shade').forEach((s) => s.animate([{ opacity: on ? 0 : 0.5 }, { opacity: 0.45, offset: 0.5 }, { opacity: on ? 0.5 : 0 }], time));
      try { await fly.animate(k, time).finished; } catch (e) { /* closed meanwhile */ } busy = false; if (!dead) draw();
    }
    const fore = () => go(p + (two ? 2 - (p % 2) : 1)), aft = () => go(two ? p - (p % 2) - 1 : p - 1);

    function head() {
      const a = state.last[q.r].a, s = q.surahs[q.ayat[a].s], part = o.part(), g = q.pages[pair(p)[pair(p).length - 1]] || q.pages[603], here = part && part[1] >= q.pages[pair(p)[0]].from && part[1] <= g.to;
      const name = el('button', 'rd-name'); name.type = 'button'; name.append(el('b', '', o.name(q.ayat[a].s)), el('small', '', `${t('page')} ${p + 1} · ${t('juz1')} ${q.juzOf(a) + 1}${part && part[1] >= a && part[0] <= g.to ? ` · ${t('until')} ${o.name(q.ayat[part[1]].s)} ${q.ayat[part[1]].n}` : ''}`)); name.onclick = o.jump;
      const kids = [button('back', t('back'), o.leave, 'flip'), name]; if (here) { const b = el('button', 'btn btn-gold', t('finish')); b.type = 'button'; b.onclick = () => { o.finish(); draw(); }; kids.push(b); }
      if (document.documentElement.requestFullscreen && !o.native) kids.push(button('full', t('full'), () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}))); kids.push(button(mode === 'study' ? 'book' : 'pen', t(mode === 'study' ? 'read' : 'study'), () => setMode(mode === 'study' ? 'read' : 'study'), 'ib-main')); top.replaceChildren(...kids);
    }
    function setMode(m) { mode = m; face = 'page'; bars = true; show(); rest(); if (m === 'study' && tool === 'hand') tool = 'pen'; draw(); }
    function buttons() {
      if (mode !== 'study') { const s = el('input', 'rd-slide'); s.type = 'range'; s.min = 1; s.max = 604; s.value = p + 1; s.dir = 'rtl'; s.setAttribute('aria-label', t('goPage')); const n = el('output', '', AR(p + 1)); s.oninput = () => { n.textContent = AR(s.value) + ' · ' + o.name(q.ayat[q.pages[s.value - 1].to].s); }; s.onchange = () => go(s.value - 1); tools.replaceChildren(button('back', t('next'), fore), s, n, button('back', t('prev'), aft, 'turned')); return; }
      const pick = (k) => { const b = button(k, t(k), () => { tool = k; sheets.forEach((s) => s.on(k !== 'hand')); buttons(); }, 'tool'); b.setAttribute('aria-pressed', tool === k); return b; };
      const kids = ['hand', 'pen', 'mark', 'line', 'rub'].map(pick);
      if (color[tool]) { const g = el('div', 'dots'); (tool === 'mark' ? I.LIGHT : I.COLORS).forEach((c, i) => { const b = el('button', 'dot'); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', t('color') + ' ' + (i + 1)); b.setAttribute('aria-pressed', color[tool] === c); b.onclick = () => { color[tool] = c; buttons(); }; g.append(b); }); const z = button('size', t('size') + ' ' + (size + 1), () => { size = (size + 1) % 3; buttons(); }, 'wide-' + size); kids.push(g, z); }
      const can = last ? last.can() : [false, false], u = button('undo', t('undo'), () => { last.undo(); buttons(); }), r = button('redo', t('redo'), () => { last.redo(); buttons(); }); u.disabled = !can[0]; r.disabled = !can[1]; kids.push(u, r);
      if (!beside) kids.push(button(face === 'page' ? 'note' : 'book', t(face === 'page' ? 'book' : 'text'), () => { face = face === 'page' ? 'book' : 'page'; draw(); })); const out = button('pdf', t('pdf'), () => o.pdf([p]), 'ib-pdf'); if (beside) kids.push(out); else kids.splice(5, 0, out); tools.replaceChildren(...kids);
    }
    const show = () => host.classList.toggle('rd-quiet', !bars && mode === 'read');
    /* The tools cover the first and the last line: after three seconds the page is whole again, unless they are being used. */
    let calm = 0; const rest = () => { clearTimeout(calm); calm = setTimeout(() => { if (dead) return; if (document.querySelector('dialog[open]')) { rest(); return; } bars = false; show(); }, 3000); }; ['pointerdown', 'input', 'focusin'].forEach((n) => host.querySelectorAll('.rd-bar').forEach((b) => b.addEventListener(n, () => { if (bars) rest(); })));

    /* Fingers and mouse: swipe to turn, tap for the tools, long press for an ayah. */
    let d = null, hold = 0, penAt = -1e9; ['pointerdown', 'pointermove', 'pointerup'].forEach((n) => stage.addEventListener(n, (e) => { if (e.pointerType === 'pen') penAt = performance.now(); }, true));
    const palm = (e) => mode === 'study' && e.pointerType === 'touch' && performance.now() - penAt < 1000;   // the hand that holds the pen must not turn the page
    const word = (x, y) => { const e = document.elementsFromPoint(x, y).find((n) => n.classList && n.classList.contains('w')); return e ? +e.dataset.a : -1; };
    stage.addEventListener('pointerdown', (e) => { if ((e.pointerType === 'mouse' && e.button) || palm(e)) return; if (d) { d = null; clearTimeout(hold); return; } d = { id: e.pointerId, x: e.clientX, y: e.clientY }; clearTimeout(hold); hold = setTimeout(() => { if (!d) return; const a = word(d.x, d.y); if (a >= 0) { d = null; o.ayah(a); } }, 480); });
    stage.addEventListener('pointermove', (e) => { if (d && e.pointerId === d.id && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) clearTimeout(hold); });
    stage.addEventListener('pointerup', (e) => {
      clearTimeout(hold); if (!d || e.pointerId !== d.id) return; if (palm(e)) { d = null; return; } const x = e.clientX - d.x, y = e.clientY - d.y; d = null;
      if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) { if (x > 0) fore(); else aft(); return; } if (Math.hypot(x, y) > 12) return;
      if (mode === 'study') { if (tool === 'hand') { const a = word(e.clientX, e.clientY); if (a >= 0) o.ayah(a); } return; } clearTimeout(calm); bars = !bars; show();
    });
    stage.addEventListener('pointercancel', () => { d = null; clearTimeout(hold); }); stage.addEventListener('contextmenu', (e) => { e.preventDefault(); });
    const keys = (e) => { if (document.querySelector('dialog[open]') || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowLeft' || e.key === 'PageDown') fore(); else if (e.key === 'ArrowRight' || e.key === 'PageUp') aft(); else if (mode === 'study' && (e.ctrlKey || e.metaKey) && e.key === 'z' && last) { last.undo(); buttons(); } };
    addEventListener('keydown', keys); let was = ''; const watch = new ResizeObserver(() => { const now = host.clientWidth + ',' + host.clientHeight; if (now !== was && host.clientWidth) { was = now; if (!busy) draw(); } }); watch.observe(host);
    let lock = null; const awake = () => { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then((l) => { if (dead) l.release(); else lock = l; }).catch(() => {}); }; awake(); document.addEventListener('visibilitychange', awake);
    was = host.clientWidth + ',' + host.clientHeight; show(); rest(); draw(); return { close() { dead = true; clearTimeout(calm); turn += 1; watch.disconnect(); removeEventListener('keydown', keys); document.removeEventListener('visibilitychange', awake); if (lock) lock.release().catch(() => {}); o.sound.up(); }, go, page: () => p, mode: () => mode, setMode, refresh: draw, now: () => ({ p, two, beside, W, mode, face, tool, busy, strokes: sheets.map((s) => s.strokes().length) }) };
  }
  root.QN_READER = { open, button, icon };
})(window);
