/* BleuPanda Qn · sticky notes. Nobody writes on a page of the Mushaf: the page never has a sheet of ink. Handwriting goes on small papers laid
   over it, which move, fold and go away without touching the page, or in the notebook. Also the magnified window, for a simple touch pen:
   one writes large in it, and the writing appears small on the paper. */
(function (root) {
  'use strict';
  const PAPER = ['#fff3b8', '#d8ecff', '#dcf5df', '#fde0e8'], RATIO = 0.8, LINE = 0.13, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), id = () => (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)).slice(-12);
  const el = (...a) => root.QN_PAGE.el(...a), button = (...a) => root.QN_READER.button(...a);

  /* o: {list: the notes of this page, W, t, sheet(el, key): gives a sheet of ink, save(), remove(note), zoom(sheet, el), active(sheet)} */
  function mount(row, page, o) {
    const layer = el('div', 'stk-layer'), all = new Map(); let top = 0; const H = o.W * root.QN_PAGE.RATIO; row.append(layer); const put = () => { layer.style.left = page.offsetLeft + 'px'; layer.style.width = o.W + 'px'; layer.style.height = H + 'px'; }; put();
    async function show(n) {
      const old = all.get(n.id); if (old) { old.e.remove(); all.delete(n.id); } const e = el('section', 'stk' + (n.min ? ' stk-min' : '')); e.style.setProperty('--paper', PAPER[n.c]); e.setAttribute('aria-label', o.t('sticky'));
      const wide = Math.max(Math.min(190, o.W), n.w * o.W), place = () => { e.style.left = clamp(n.x * o.W, 0, o.W - (n.min ? 44 : wide)) + 'px'; e.style.top = clamp(n.y * o.W, 0, H - 48) + 'px'; }; place(); layer.append(e); const front = () => { e.style.zIndex = top += 1; }; front(); e.addEventListener('pointerdown', front, true);
      const hold = (grip, tap) => { let d = null; grip.addEventListener('pointerdown', (v) => { if (v.target.closest('button') && v.target.closest('button') !== grip) return; v.preventDefault(); d = { x: v.clientX, y: v.clientY, nx: e.offsetLeft, ny: e.offsetTop, far: false }; try { grip.setPointerCapture(v.pointerId); } catch (x) { /* a test event */ } }); grip.addEventListener('pointermove', (v) => { if (!d) return; const dx = v.clientX - d.x, dy = v.clientY - d.y; if (Math.hypot(dx, dy) > 6) d.far = true; if (d.far) { n.x = (d.nx + dx) / o.W; n.y = (d.ny + dy) / o.W; place(); } }); const end = () => { if (!d) return; const far = d.far; d = null; if (far) { n.x = e.offsetLeft / o.W; n.y = e.offsetTop / o.W; o.save(); } else if (tap) tap(); }; grip.addEventListener('pointerup', end); grip.addEventListener('pointercancel', () => { d = null; }); };
      ['pointerdown', 'pointerup', 'pointermove'].forEach((k) => e.addEventListener(k, (v) => v.stopPropagation()));   // the page below neither turns nor opens an ayah
      if (n.min) { const b = button('note', o.t('stickyOpen'), null, 'stk-tab'); const open = () => { n.min = false; o.save(); show(n); }; hold(b, open); b.onclick = (v) => { if (v.detail === 0) open(); }; e.append(b); all.set(n.id, { e, n, sheet: null }); return; }
      e.style.width = wide + 'px'; const head = el('header', 'stk-head'), paper = el('div', 'stk-paper'); paper.style.cssText = `height:${wide * n.h}px;--u:${wide / 100}px`; const me = { e, n, sheet: null }; all.set(n.id, me);
      const color = button('mark', o.t('stickyColor'), () => { n.c = (n.c + 1) % PAPER.length; e.style.setProperty('--paper', PAPER[n.c]); o.save(); }), corner = el('span', 'stk-size'); corner.title = o.t('stickySize');
      head.append(el('span', 'stk-grip'), color, button('zoom', o.t('zoom'), () => { if (me.sheet) o.zoom(me.sheet, paper); }), button('rub', o.t('stickyDel'), () => o.remove(n), 'stk-del'), button('fold', o.t('stickyMin'), () => { n.min = true; o.save(); o.zoom(null); show(n); })); head.querySelector('.stk-del').innerHTML = root.QN_READER.icon('x');
      hold(head); e.append(head, paper, corner);
      let s = null; corner.addEventListener('pointerdown', (v) => { v.preventDefault(); s = { x: v.clientX, w: e.offsetWidth }; try { corner.setPointerCapture(v.pointerId); } catch (x) { /* a test event */ } }); corner.addEventListener('pointermove', (v) => { if (s) e.style.width = clamp(s.w + v.clientX - s.x, Math.min(190, o.W), o.W) + 'px'; }); ['pointerup', 'pointercancel'].forEach((k) => corner.addEventListener(k, () => { if (!s) return; s = null; n.w = e.offsetWidth / o.W; o.save(); o.zoom(null); show(n); }));
      me.sheet = await o.sheet(paper, 'st:' + n.id, n); if (me.sheet) o.active(me.sheet);
    }
    return { ready: Promise.all(o.list.map(show)), add: show, sheets: () => [...all.values()].map((x) => x.sheet).filter(Boolean), paper: (sheet) => { const x = [...all.values()].find((v) => v.sheet === sheet); return x ? x.e.querySelector('.stk-paper') : null; } };
  }
  /* Typed text on the same paper, under the ink. o: {text, max, label, save(text), focus(), blur(), grow()} */
  function type(e, o) {
    const f = el('textarea', 'typed'); f.value = o.text; f.maxLength = o.max; f.dir = 'auto'; f.spellcheck = false; f.setAttribute('aria-label', o.label); f.disabled = true; ['pointerdown', 'pointermove', 'pointerup'].forEach((k) => f.addEventListener(k, (v) => v.stopPropagation()));
    const fit = () => { if (o.grow) while (f.scrollHeight > f.clientHeight + 4 && o.grow()) { /* a line more of paper */ } }; f.addEventListener('input', () => { o.save(f.value); fit(); o.focus(api); }); f.addEventListener('focus', () => o.focus(api)); f.addEventListener('blur', o.blur); e.prepend(f);
    /* The line being written, from the top of the screen. */
    const caret = () => { const m = f.cloneNode(); m.value = f.value.slice(0, f.selectionEnd) + '.'; m.style.cssText = 'visibility:hidden;height:0;min-height:0'; e.append(m); const h = m.scrollHeight; m.remove(); return f.getBoundingClientRect().top + h - f.scrollTop; };
    const api = { on(v) { f.disabled = !v; if (!v) f.scrollTop = 0; }, focus() { f.focus(); }, caret }; return api;
  }
  const fresh = (n) => ({ id: id(), x: 0.08 + 0.06 * (n % 5), y: 0.25 + 0.09 * (n % 6), w: 0.55, h: RATIO, c: n % PAPER.length, min: false });

  /* Where the magnified window goes when it is full: one step further, or to the start of the next line. All in widths of the paper. */
  const step = (v, dir, paper) => { const x = v.x + dir * v.w * 0.6, last = dir > 0 ? paper.w - v.w : 0; if (dir > 0 ? v.x >= last - 0.001 : v.x <= last + 0.001) return line(v, dir, paper); return { ...v, x: clamp(x, 0, Math.max(0, paper.w - v.w)) }; };
  const line = (v, dir, paper) => ({ ...v, x: dir > 0 ? 0 : Math.max(0, paper.w - v.w), y: clamp(v.y + paper.line, 0, Math.max(0, paper.h - v.h)) });

  /* o: {host, sheet, el, line, t, tool(), sound, state: {auto, rtl}, save(), closed()} */
  function magnify(o) {
    const box = el('section', 'mag'), bar = el('div', 'mag-bar'), win = el('div', 'mag-win'), map = el('div', 'mag-map'), frame = el('div', 'mag-frame'); box.setAttribute('aria-label', o.t('zoom')); map.append(frame); o.el.append(map); win.append(el('div', 'mag-next')); box.append(bar, win); o.host.append(box);
    const paper = { w: 1, h: o.el.offsetHeight / o.el.offsetWidth, line: o.line }, v = { x: 0, y: 0, w: 0.45, h: 0.2 }; let timer = 0, dead = false; const dir = () => (o.state.rtl ? -1 : 1);
    const fit = () => { v.h = v.w * win.offsetHeight / win.offsetWidth; v.x = clamp(v.x, 0, Math.max(0, 1 - v.w)); v.y = clamp(v.y, 0, Math.max(0, paper.h - v.h)); };
    const aim = (n) => { Object.assign(v, n); fit(); const W = o.el.offsetWidth; frame.style.cssText = `left:${v.x * W}px;top:${v.y * W}px;width:${v.w * W}px;height:${v.h * W}px`; win.classList.toggle('mag-rtl', o.state.rtl); const u = win.offsetWidth / v.w; win.style.setProperty('--g', u * o.line + 'px'); win.style.setProperty('--gy', -((v.y / o.line) % 1) * u * o.line + 'px'); if (pen) pen.draw(); see(); };
    /* What is being written stays visible above the window. */
    const see = () => { const row = o.el.closest('.rd-row'); if (!row) return; row.style.transform = ''; const a = frame.getBoundingClientRect(), b = box.getBoundingClientRect(), d = a.bottom + 12 - b.top; if (d > 0) row.style.transform = `translateY(${-Math.round(d)}px)`; };
    const go = (n) => { clearTimeout(timer); aim(n); };
    let pen = null; pen = root.QN_INK.sheet(win, { strokes: o.sheet.strokes(), sound: o.sound, tool: o.tool, finger: () => true, big: true, pen() {}, view: (W) => ({ x: v.x, y: v.y, k: W / v.w }), save: (S) => {
      const n = S.length, k = S[n - 1]; o.sheet.take(S); clearTimeout(timer); if (!o.state.auto || !k || k.t === 'mark') return; const q = k.p, x = (q[q.length - 3] - v.x) / v.w; if (dir() > 0 ? x > 0.72 : x < 0.28) timer = setTimeout(() => { if (!dead && !pen.busy()) aim(step(v, dir(), paper)); }, 650);
    } });
    pen.on(true);
    win.addEventListener('pointerdown', () => clearTimeout(timer), true);
    let d = null; map.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); d = e.pointerId; try { map.setPointerCapture(d); } catch (x) { /* a test event */ } at(e); }); const at = (e) => { const r = map.getBoundingClientRect(), k = r.width; Object.assign(v, { x: (e.clientX - r.left) / k - v.w / 2, y: (e.clientY - r.top) / k - v.h / 2 }); fit(); go(v); }; map.addEventListener('pointermove', (e) => { if (e.pointerId === d) at(e); }); ['pointerup', 'pointercancel'].forEach((k) => map.addEventListener(k, () => { d = null; }));
    const flag = (n, label, k) => { const b = button(n, label, () => { o.state[k] = !o.state[k]; o.save(); tools(); aim(v); }, 'tool'); b.setAttribute('aria-pressed', o.state[k]); return b; };
    const tools = () => bar.replaceChildren(button('go', o.t('magLeft'), () => go(o.state.rtl ? step(v, -1, { ...paper }) : { ...v, x: v.x - v.w * 0.6 })), button('go', o.t('magRight'), () => go(o.state.rtl ? { ...v, x: v.x + v.w * 0.6 } : step(v, 1, paper)), 'turned'), button('enter', o.t('magLine'), () => go(line(v, dir(), paper))), button('less', o.t('magLess'), () => go({ ...v, w: clamp(v.w * 1.25, 0.2, 1) })), button('more', o.t('magMore'), () => go({ ...v, w: clamp(v.w / 1.25, 0.2, 1) })), flag('auto', o.t('magAuto'), 'auto'), flag('rtl', o.t('magRtl'), 'rtl'), button('x', o.t('magClose'), close, 'mag-x'));
    function close() { if (dead) return; dead = true; clearTimeout(timer); const row = o.el.closest('.rd-row'); if (row) row.style.transform = ''; map.remove(); box.remove(); o.closed(); }
    tools(); fit(); aim(line({ ...v, y: -o.line }, dir(), paper)); pen.size();
    return { close, show: (S) => pen.swap(S), view: () => ({ ...v }), of: o.sheet };
  }
  const api = { mount, type, fresh, magnify, step, line, PAPER, LINE }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_STICKY = api;
})(typeof window !== 'undefined' ? window : globalThis);
