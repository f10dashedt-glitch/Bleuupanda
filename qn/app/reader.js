/* BleuPanda Qn · the open Mushaf. Mushaf mode: only the pages. Study mode: the page, the pens and a notebook beside or behind it.
   o: {q, state, save, t, ink, sound, leave(), ayah(a), part(): [from, to, label] or null, finish(), toast(text), pdf(pages)} */
(function (root) {
  'use strict';
  const { make, fit, RATIO, AR, el } = root.QN_PAGE, I = root.QN_INK;
  const P = { back: 'M15 5l-7 7 7 7', book: 'M12 6c-2-1.6-5-2-8-1.6V18c3-.4 6 0 8 1.6 2-1.6 5-2 8-1.6V4.4C17 4 14 4.4 12 6zm0 0v13.6', pen: 'M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19l-4 1zM14.5 6.5l3 3', mark: 'M9 14l6.5-9 4 3-6.5 9H9v-3zM4 20h9', line: 'M7 4v7a5 5 0 0010 0V4M5 20h14', rub: 'M8 20h12M4.5 14.5l8-9 7 6-7.5 8.5H8l-3.5-3.5a1.5 1.5 0 010-2z', hand: 'M9 11V5.5a1.5 1.5 0 013 0V11m0-1V4.8a1.5 1.5 0 013 0V11m0-4a1.5 1.5 0 013 0v7c0 4-2.5 6.5-6 6.5-3 0-4.500-1.500-6-4.500l-2-4c-.5-1.200 1-2.200 2-1.200l2 2.200', undo: 'M8 5L4 9l4 4M4 9h9a6 6 0 010 12h-3', redo: 'M16 5l4 4-4 4M20 9h-9a6 6 0 000 12h3', save: 'M7 4h10v16l-5-4-5 4V4z', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', pdf: 'M12 4v11m0 0l-4-4m4 4l4-4M5 20h14', note: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3', check: 'M5 12.500l4.500 4.500L19 7.500', size: 'M4 7h16M4 12h16M4 18h16', sticky: 'M5 4h14v10l-6 6H5zM13 20v-6h6M12 7.500v5M9.500 10h5', keys: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M18 10h.01M8 14h8', zoom: 'M10.500 4a6.500 6.500 0 110 13 6.500 6.500 0 010-13zM15.500 15.500L21 21M10.500 7.500v6M7.500 10.500h6', fold: 'M6 12h12', go: 'M19 12H5m6-6l-6 6 6 6', enter: 'M19 5v8H6m4-4l-4 4 4 4', less: 'M6 12h12', more: 'M12 6v12M6 12h12', auto: 'M4 12h9m-3-3l3 3-3 3M17 5v14', rtl: 'M20 7H9m3-3L9 7l3 3M4 17h16', topic: 'M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v5H4zM14 15h6v5h-6z', star: 'M12 4l2.400 5 5.600.700-4 3.900 1 5.400-5-2.700-5 2.700 1-5.400-4-3.900 5.600-.700z', meaning: 'M5 4h11l3 3v13H5zM9 9.500h6M9 13h6M9 16.500h3.500', x: 'M6 6l12 12M18 6L6 18' };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  function button(n, label, f, cls) { const b = el('button', 'ib ' + (cls || '')); b.type = 'button'; b.innerHTML = icon(n); b.title = label; b.setAttribute('aria-label', label); b.onclick = f; return b; }

  function open(host, o, page, study) {
    const { q, state, t } = o, still = matchMedia('(prefers-reduced-motion: reduce)'); let p = page, mode = study ? 'study' : 'read', face = 'page', tool = state.set.typing ? 'keys' : 'pen', size = 1, color = { pen: I.COLORS[0], line: I.COLORS[2], mark: I.LIGHT[0] }, sheets = [], busy = false, dead = false, turn = 0;
    host.className = 'rd'; const stage = el('div', 'rd-stage'), top = el('div', 'rd-bar rd-top'), tools = el('div', 'rd-bar rd-tools'); host.replaceChildren(stage, top, tools);
    let bars = true, W = 300, two = false, beside = false;

    const marks = (e) => { e.querySelectorAll('.w').forEach((w) => { const a = +w.dataset.a, k = o.key(a), m = state.marks[k]; if (m !== undefined) w.style.setProperty('--m', I.LIGHT[m] + '80'); else w.style.removeProperty('--m'); w.classList.toggle('w-on', m !== undefined); if (w.classList.contains('w-end')) { w.classList.toggle('w-note', !!state.notes[k]); w.classList.toggle('w-save', state.saved.some((b) => b.k === k)); } }); const part = o.part(); if (part) e.querySelectorAll(`.w-end[data-a="${part[1]}"]`).forEach((w) => w.classList.add('w-stop')); const l = state.last[q.r]; if (l && l.put) e.querySelectorAll(`.w-end[data-a="${l.a}"]`).forEach((w) => w.classList.add('w-here')); if (o.guest) for (let a = o.guest.from; a <= o.guest.to; a += 1) e.querySelectorAll(`.w[data-a="${a}"]`).forEach((w) => w.classList.add('w-visit')); };
    const leaf = (i) => { const e = i >= 0 && i < 604 ? make(q, i, W) : el('div', 'pg pg-none'); if (i < 0 || i > 603) e.style.cssText = `width:${W}px;height:${W * RATIO}px`; else { marks(e); if (mode === 'read') (state.sticks[`${q.r}:${i + 1}`] || []).forEach((n) => { const s = el('i', 'stk-dot'); s.style.cssText = `top:${Math.max(0.09, Math.min(1.46, n.y)) * W}px;background:${window.QN_STICKY.PAPER[n.c]}`; e.append(s); }); } return e; };
    const fitAll = (e) => e.querySelectorAll('.pg:not(.pg-none)').forEach(fit);
    const pair = (i) => (two ? [i - (i % 2), i - (i % 2) + 1] : [i]);

    function layout() {
      const study = mode === 'study', w = host.clientWidth, h = host.clientHeight; host.classList.toggle('rd-study', study); host.classList.toggle('rd-side', study && w > h && h < 620);
      const sw = stage.clientWidth, sh = stage.clientHeight, wide = sw > sh * 1.05 && sw >= 760; beside = study && wide; two = !study && wide;
      const n = two || beside ? 2 : 1; W = Math.floor(Math.min(sw / n, sh / RATIO)); if (W < 300 && sw / n > W) W = Math.floor(Math.min(sw / n, 620)); stage.classList.toggle('rd-scroll', W * RATIO > sh + 1); host.classList.toggle('rd-one', n === 1 && W > sw - 40);   // a phone: the paper fills the screen return [w, h].join();
    }
    let mag = null; const noMag = () => { if (mag) mag.close(); };
    function zoom(sheet, e) {
      const same = mag && mag.of === sheet; noMag(); if (!sheet || same) return; if (!inks()) { tool = 'pen'; hands(); } last = sheet; bars = true; show(); host.classList.add('rd-zoom');
      mag = window.QN_STICKY.magnify({ host, sheet, el: e, line: e.classList.contains('nb') ? 0.065 : window.QN_STICKY.LINE, t, sound: o.sound, tool: () => ({ t: inks() ? tool : 'pen', c: color[tool] || color.pen, size }), state: state.set, save: o.save, closed: () => { mag = null; host.classList.remove('rd-zoom'); } }); buttons();
    }
    /* Nothing is ever written on the page itself: only on the notebook and on sticky notes. */
    const inks = () => tool !== 'hand' && tool !== 'keys', hands = () => sheets.forEach((s) => { s.on(inks()); s.type.on(tool === 'keys'); });
    async function ink(e, key, n) {
      const mine = turn; let s = []; try { s = await o.ink.get(key); } catch (x) { o.toast(t('inkFail')); } if (dead || mine !== turn) return null;
      const sh = I.sheet(e, { strokes: s, sound: o.sound, tool: () => (!inks() ? null : { t: tool, c: color[tool], size }), finger: () => state.set.finger === 'yes' || (state.set.finger === 'auto' && !o.pen.seen), pen: () => { o.pen.seen = true; }, save: (v) => { last = sh; if (mag && mag.of === sh) mag.show(v); buttons(); o.ink.put(key, v).catch(() => o.toast(t('inkFail'))); } });
      const page = pageKey(); sh.type = window.QN_STICKY.type(e, { text: (n ? n.text : state.typed[page]) || '', max: n ? 5000 : 20000, label: t('keys'), focus: (f) => { last = sh; raise(f); }, blur: settle,
        save: (v) => { if (n) { if (v.trim()) n.text = v; else delete n.text; } else if (v.trim()) state.typed[page] = v; else delete state.typed[page]; if (!o.save()) o.toast(t('inkFail')); },
        grow: n && (() => { if (n.h >= 1.95) return false; n.h = Math.min(2, n.h + window.QN_STICKY.LINE); e.style.height = e.offsetWidth * n.h + 'px'; sh.size(); o.save(); return true; }) });
      sh.on(inks()); sh.type.on(tool === 'keys'); return sh;
    }
    let last = null, notes = null, nbEl = null, bookSheet = null;
    async function draw() {
      noMag(); turn += 1; layout(); const row = el('div', 'rd-row'); sheets = []; last = null; notes = null; bookSheet = null; const list = pair(p);
      const book = () => { const b = el('div', 'nb'); b.style.cssText = `width:${W}px;height:${W * RATIO}px;--u:${W / 100}px`; b.append(el('div', 'nb-head', t('book') + ' · ' + t('page') + ' ' + AR(p + 1))); return b; };
      let pg = null, nb = null; if (mode === 'study') { if (beside || face === 'page') { pg = leaf(p); row.append(pg); } if (beside || face === 'book') { nb = book(); row.append(nb); } } else list.forEach((i) => row.append(leaf(i)));
      stage.replaceChildren(row); fitAll(row); stage.scrollTop = 0; remember(); head(); buttons();
      if (mode === 'study') { const mine = turn, book0 = nb ? await ink(nb, `nb:${q.r}:${p + 1}`) : null; if (mine !== turn) return; nbEl = nb; notes = pg ? window.QN_STICKY.mount(row, pg, { list: state.sticks[pageKey()] || [], W, t, save: o.save, zoom, active: (s) => { last = s; collect(); }, sheet: ink, remove: drop }) : null; bookSheet = book0; last = book0; if (notes) await notes.ready; if (mine === turn) { collect(); last = last || sheets[0] || null; buttons(); } }
    }
    const pageKey = () => `${q.r}:${p + 1}`, collect = () => { sheets = [bookSheet, ...(notes ? notes.sheets() : [])].filter(Boolean); hands(); };
    /* The keyboard covers half of the screen: the line being typed stays above it, and the page is not built again meanwhile. */
    let late = false, up = 0; const typing = () => !!document.activeElement && document.activeElement.classList.contains('typed'), lineUp = () => stage.querySelector('.rd-row');
    function raise(f) { const go = () => { const row = lineUp(); if (dead || !row || !typing()) return; const v = window.visualViewport, low = Math.min(v ? v.offsetTop + v.height : innerHeight, tools.getBoundingClientRect().top) - 14, y = f.caret(), d = y > low ? y - low : y < 120 && up ? Math.max(y - 120, -up) : 0; if (d) { up = Math.max(0, up + d); row.style.transform = up ? `translateY(${-Math.round(up)}px)` : ''; } }; go(); raised = go; setTimeout(go, 350); }
    let raised = () => {}; if (window.visualViewport) window.visualViewport.addEventListener('resize', () => raised());
    function settle() { setTimeout(() => { if (dead || typing()) return; up = 0; const row = lineUp(); if (row && !mag) row.style.transform = ''; stage.scrollTop = 0; scrollTo(0, 0); if (late) { late = false; draw(); } }, 250); }
    async function stick() { if (!beside && face === 'book') { face = 'page'; await draw(); } if (!notes) return; if (tool === 'hand') { tool = state.set.typing ? 'keys' : 'pen'; } const k = pageKey(), l = state.sticks[k] = state.sticks[k] || [], n = window.QN_STICKY.fresh(l.length); n.w = Math.min(0.9, Math.max(0.55, 230 / W)); l.push(n); o.save(); await notes.add(n); collect(); buttons(); if (tool === 'keys') last.type.focus(); }
    async function drop(n) { if (!(await o.ask(t('stickyAsk'), t('remove')))) return; const k = pageKey(); state.sticks[k] = (state.sticks[k] || []).filter((x) => x !== n); if (!state.sticks[k].length) delete state.sticks[k]; o.save(); await o.ink.put('st:' + n.id, []).catch(() => {}); draw(); }
    /* The place to come back to: the ayah chosen by the reader, or the first one that begins on this page. */
    function remember() { if (o.guest) return; const l = state.last[q.r], on = pair(p); if (l && l.put && on.includes(q.ayat[l.a].page)) { l.t = Date.now(); o.save(); return; } const g = q.pages[p]; let a = g.from; if (q.ayat[a].page !== p && g.to > a) a += 1; state.last[q.r] = { a, t: Date.now(), put: false }; o.save(); }

    /* Turning a leaf. The next page is on the left: its left edge is taken and goes to the right, as in an Arabic book. On one page, the leaf
       leaves through the right side and comes back from there; on two pages, the back of the leaf is the next page. */
    let air = null;   // the leaf that is not lying on the book now
    const move = (to) => { to = Math.max(0, Math.min(603, to)); const from = pair(p), next = pair(to); return { to, from, next, on: to > p, same: from[0] === next[0], near: Math.abs(next[0] - from[0]) <= (two ? 2 : 1) }; };
    const paper = () => state.set.turn && !still.matches && mode === 'read' && window.DOMMatrix;
    function lift(m, low) {
      const H = W * RATIO, { on, from, next } = m, row = el('div', 'rd-row rd-turning' + (two ? '' : ' rd-single')); let front, back;
      if (two) { row.append(leaf(on ? from[0] : next[0]), leaf(on ? next[1] : from[1])); front = leaf(on ? from[1] : from[0]); back = leaf(on ? next[0] : next[1]); } else { row.append(leaf(on ? next[0] : from[0])); front = leaf(on ? from[0] : next[0]); back = null; }
      stage.replaceChildren(row); const hide = el('div', 'cu-fit'); hide.append(front); if (back) hide.append(back); row.append(hide); fitAll(row); if (!back) { back = front.cloneNode(true); back.setAttribute('aria-hidden', 'true'); } hide.remove();
      const right = two && !on, sheet = window.QN_CURL.sheet(row, { W, H, left: right ? W : 0, edge: right ? 2 * W : 0, spine: W, low, front, back, thin: !two });
      const back0 = !two && !on;   // one page, going back: the leaf returns
      air = { m, x: back0 ? 2 * W : 0, dy: 0, was: p, full: 2 * W, back0, stop: 0, set(x, dy) { air.x = Math.max(0, Math.min(2 * W, x)); air.dy = dy; sheet.to(air.x, dy); } }; air.set(air.x, 0); busy = true; return air;
    }
    /* Lets the leaf fall: on the other side (done) or back to its place. */
    function land(done, ms) {
      const a = air, x0 = a.x, y0 = a.dy, x1 = done !== a.back0 ? a.full : 0, t0 = performance.now(); if (done) p = a.m.to;
      return new Promise((ok) => {
        a.end = () => { cancelAnimationFrame(a.stop); clearTimeout(a.late); if (air !== a) return; air = null; busy = false; ok(); if (!dead) draw(); }; a.late = setTimeout(a.end, ms + 400);   // a hidden page has no frames
        const step = (now) => { const k = Math.min(1, Math.max(0, (now - t0) / ms)), e = a.slow ? (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2) : 1 - Math.pow(1 - k, 2.4); a.set(x0 + (x1 - x0) * e, y0 * (1 - e)); if (k < 1) a.stop = requestAnimationFrame(step); else a.end(); }; a.stop = requestAnimationFrame(step);
      });
    }
    async function go(to) {
      if (air && air.end) air.end(); if (busy) return; const m = move(to); if (m.to === p) return; if (m.same) { p = m.to; remember(); head(); return; }
      if (!m.near || !paper()) { p = m.to; draw(); return; } lift(m, true).slow = true; await land(true, two ? 700 : 560);
    }
    const forward = () => p + (two ? 2 - (p % 2) : 1), backward = () => (two ? p - (p % 2) - 1 : p - 1), fore = () => go(forward()), aft = () => go(backward());

    function head() {
      const g0 = q.pages[p], a = !o.guest ? state.last[q.r].a : q.ayat[o.guest.from].page === p ? o.guest.from : q.ayat[g0.from].page !== p && g0.to > g0.from ? g0.from + 1 : g0.from, s = q.surahs[q.ayat[a].s], part = o.part(), g = q.pages[pair(p)[pair(p).length - 1]] || q.pages[603], here = part && part[1] >= q.pages[pair(p)[0]].from && part[1] <= g.to;
      const name = el('button', 'rd-name'); name.type = 'button'; name.append(el('b', '', o.name(q.ayat[a].s)), el('small', '', `${t('page')} ${p + 1} · ${t('juz1')} ${q.juzOf(a) + 1}${part && part[1] >= a && part[0] <= g.to ? ` · ${t('until')} ${o.name(q.ayat[part[1]].s)} ${q.ayat[part[1]].n}` : ''}`)); name.onclick = o.jump;
      const kids = [button('back', t('back'), o.leave, 'flip'), name]; if (here) { const b = el('button', 'btn btn-gold', t('finish')); b.type = 'button'; b.onclick = () => { o.finish(); draw(); }; kids.push(b); }
      if (document.documentElement.requestFullscreen && !o.native) kids.push(button('full', t('full'), () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}))); kids.push(button('meaning', t('meaning'), () => { const on = pair(p); o.meaning(q.pages[on[0]].from, q.pages[on[on.length - 1]].to); })); if (mode === 'study') kids.push(button('pdf', t('pdf'), () => o.pdf([p]), 'ib-pdf')); kids.push(button(mode === 'study' ? 'book' : 'pen', t(mode === 'study' ? 'read' : 'study'), () => setMode(mode === 'study' ? 'read' : 'study'), 'ib-main')); top.replaceChildren(...kids);
    }
    function setMode(m) { noMag(); mode = m; face = 'page'; bars = true; show(); rest(); if (m === 'study' && tool === 'hand') tool = state.set.typing ? 'keys' : 'pen'; draw(); }
    function buttons() {
      if (mode !== 'study') { const s = el('input', 'rd-slide'); s.type = 'range'; s.min = 1; s.max = 604; s.value = p + 1; s.dir = 'rtl'; s.setAttribute('aria-label', t('goPage')); const n = el('output', '', AR(p + 1)); s.oninput = () => { n.textContent = AR(s.value) + ' · ' + o.name(q.ayat[q.pages[s.value - 1].to].s); }; s.onchange = () => go(s.value - 1); tools.replaceChildren(button('back', t('next'), fore), s, n, button('back', t('prev'), aft, 'turned')); return; }
      const pick = (k) => { const b = button(k, t(k), () => { if (!['mark', 'line', 'rub', 'pen'].includes(k)) noMag(); tool = k; if (k !== 'hand' && state.set.typing !== (k === 'keys')) { state.set.typing = k === 'keys'; o.save(); } hands(); buttons(); if (k === 'keys') { if (sheets.length) (last || sheets[0]).type.focus(); else stick(); } }, 'tool'); b.setAttribute('aria-pressed', tool === k); return b; };
      const kids = ['hand', 'keys', 'pen', 'mark', 'line', 'rub'].map(pick);
      kids.push(button('sticky', t('stickyNew'), stick, 'ib-stick'), (() => { const b = button('zoom', t('zoom'), () => { if (!last) { o.toast(t('zoomWhere')); return; } zoom(last, last === bookSheet ? nbEl : notes.paper(last)); }, 'tool ib-zoom'); b.setAttribute('aria-pressed', !!mag); return b; })());
      if (!beside) kids.push(button(face === 'page' ? 'note' : 'book', t(face === 'page' ? 'book' : 'text'), () => { face = face === 'page' ? 'book' : 'page'; draw(); }));
      if (color[tool]) { const g = el('div', 'dots'); (tool === 'mark' ? I.LIGHT : I.COLORS).forEach((c, i) => { const b = el('button', 'dot'); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', t('color') + ' ' + (i + 1)); b.setAttribute('aria-pressed', color[tool] === c); b.onclick = () => { color[tool] = c; buttons(); }; g.append(b); }); const z = button('size', t('size') + ' ' + (size + 1), () => { size = (size + 1) % 3; buttons(); }, 'wide-' + size); kids.push(g, z); }
      const can = last ? last.can() : [false, false], u = button('undo', t('undo'), () => { last.undo(); buttons(); }), r = button('redo', t('redo'), () => { last.redo(); buttons(); }); u.disabled = !can[0]; r.disabled = !can[1]; kids.push(u, r);
      tools.replaceChildren(...kids);
    }
    const show = () => host.classList.toggle('rd-quiet', !bars && mode === 'read');
    /* The tools cover the first and the last line: after three seconds the page is whole again, unless they are being used. */
    let calm = 0; const rest = () => { clearTimeout(calm); calm = setTimeout(() => { if (dead) return; if (mag || document.querySelector('dialog[open]')) { rest(); return; } bars = false; show(); }, 3000); }; ['pointerdown', 'input', 'focusin'].forEach((n) => host.querySelectorAll('.rd-bar').forEach((b) => b.addEventListener(n, () => { if (bars) rest(); })));

    /* Fingers and mouse: swipe to turn, tap for the tools, long press for an ayah. */
    let d = null, hold = 0, penAt = -1e9; ['pointerdown', 'pointermove', 'pointerup'].forEach((n) => stage.addEventListener(n, (e) => { if (e.pointerType === 'pen') penAt = performance.now(); }, true));
    const palm = (e) => mode === 'study' && e.pointerType === 'touch' && performance.now() - penAt < 1000;   // the hand that holds the pen must not turn the page
    /* A pen on the page writes nothing. The reader is told where to write; the leaf does not turn under the pen. */
    let told = -1e9; const writes = (e) => mode === 'study' && tool !== 'hand' && e.pointerType === 'pen' && !!e.target.closest('.pg');
    const word = (x, y) => { const e = document.elementsFromPoint(x, y).find((n) => n.classList && n.classList.contains('w')); return e ? +e.dataset.a : -1; };
    stage.addEventListener('pointerdown', (e) => { if ((e.pointerType === 'mouse' && e.button) || palm(e)) return; if (writes(e)) { if (performance.now() - told > 8000) { told = performance.now(); o.toast(t('noWrite')); } return; } if (d) { if (d.air) { d = null; land(false, 220); } d = null; clearTimeout(hold); return; } if (air) { if (!air.end) return; air.end(); } d = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp || performance.now(), px: e.clientX, v: 0 }; clearTimeout(hold); hold = setTimeout(() => { if (!d) return; const a = word(d.x, d.y); if (a >= 0) { d = null; o.ayah(a); } }, 480); });
    const drag = (e) => {
      const a = d.air, x = e.clientX - d.x, now = e.timeStamp || performance.now(); if (now - d.t > 0) { d.v = window.QN_CURL.speed(d.v, e.clientX - d.px, now - d.t); d.px = e.clientX; d.t = now; }
      const gone = Math.max(0, (x - d.x0) * (a.m.on ? 1 : -1)) * (two ? 1.35 : 1.75); a.set(a.back0 ? a.full - gone : gone, (e.clientY - d.y) * 0.6);
    };
    stage.addEventListener('pointermove', (e) => { if (d && e.pointerId === d.id && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) clearTimeout(hold);
      if (!d || e.pointerId !== d.id) return; const x = e.clientX - d.x, y = e.clientY - d.y;
      if (!d.air && !d.no && Math.hypot(x, y) > 12) {
        if (Math.abs(x) < Math.abs(y) * 1.2 || !paper() || busy) { d.no = true; return; } const m = move(x > 0 ? forward() : backward()); if (m.to === p || m.same) { d.no = true; return; }
        const r = stage.getBoundingClientRect(), all = W * RATIO, top = r.top + Math.max(0, (r.height - all) / 2) - stage.scrollTop; stage.setPointerCapture(e.pointerId); d.air = lift(m, d.y - top > all * 0.4); d.x0 = Math.sign(x) * 12;   // a slow device may give the whole movement at once
      }
      if (d.air) drag(e);
    });
    stage.addEventListener('pointerup', (e) => {
      clearTimeout(hold); if (!d || e.pointerId !== d.id) return; const a = d.air; if (a) { drag(e); const v = d.v; d = null; const way = a.m.on ? 1 : -1, part = a.back0 ? 1 - a.x / a.full : a.x / a.full, done = v * way > 0.25 || (v * way > -0.25 && part > 0.24), left = done ? 1 - part : part; land(done, Math.max(170, Math.min(520, (two ? 620 : 520) * left / Math.max(1, Math.abs(v) * 0.9)))); return; }
      if (palm(e)) { d = null; return; } const x = e.clientX - d.x, y = e.clientY - d.y; d = null;
      if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) { if (x > 0) fore(); else aft(); return; } if (Math.hypot(x, y) > 12) return;
      if (mode === 'study') { if (tool === 'hand') { const a = word(e.clientX, e.clientY); if (a >= 0) o.ayah(a); } return; } clearTimeout(calm); bars = !bars; show();
    });
    stage.addEventListener('pointercancel', () => { if (d && d.air) land(false, 220); d = null; clearTimeout(hold); }); stage.addEventListener('contextmenu', (e) => { e.preventDefault(); });
    const keys = (e) => { if (document.querySelector('dialog[open]') || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowLeft' || e.key === 'PageDown') fore(); else if (e.key === 'ArrowRight' || e.key === 'PageUp') aft(); else if (mode === 'study' && (e.ctrlKey || e.metaKey) && e.key === 'z' && last) { last.undo(); buttons(); } };
    addEventListener('keydown', keys); let was = ''; const watch = new ResizeObserver(() => { const now = host.clientWidth + ',' + host.clientHeight; if (now !== was && host.clientWidth) { was = now; if (typing()) { late = true; raised(); } else if (!busy) draw(); } }); watch.observe(host);
    let lock = null; const awake = () => { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then((l) => { if (dead) l.release(); else lock = l; }).catch(() => {}); }; awake(); document.addEventListener('visibilitychange', awake);
    if (o.guest) { const b = el('button', 'btn rd-guest', `${t('backTo')}: ${o.guest.title}`); b.type = 'button'; b.onclick = o.leave; host.append(b); }
    was = host.clientWidth + ',' + host.clientHeight; show(); rest(); draw(); return { close() { noMag(); dead = true; if (air) { if (air.end) air.end(); air = null; } clearTimeout(calm); turn += 1; watch.disconnect(); removeEventListener('keydown', keys); document.removeEventListener('visibilitychange', awake); if (lock) lock.release().catch(() => {}); o.sound.up(); }, go, page: () => p, mode: () => mode, setMode, refresh: draw, now: () => ({ p, two, beside, W, mode, face, tool, busy, strokes: sheets.map((s) => s.strokes().length), zoom: mag ? mag.view() : null }) };
  }
  root.QN_READER = { open, button, icon };
})(window);
