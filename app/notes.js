/* BleuPanda · Sticky Notes on the lessons. Loaded on every page by app/shell.js; the lessons only say what their blocks are:
     data-note="kind/item/part"   on a block with a stable id (concept, question, recall, notebook, exam, sheet, exercise)
     data-note-c="k1"             the concept it belongs to, on the block or around it
     data-note-course="suites"    only outside the lesson's own page (Grand Challenge)
   A note whose part is not on screen (a correction not open yet) waits on the first block of the same item.
   The notes float above the page, outside the blocks, so a lesson can draw itself again while the student writes. */
(function () {
  'use strict';
  const S = window.BP_NOTES_STORE, REG = window.BLEU_LESSONS; if (!S || !window.indexedDB) return;
  const T = {
    fr: { add: 'Ajouter une note', addf: 'Noter cette formule', note: 'Note', min: 'Réduire la note', del: 'Supprimer', deld: 'Note supprimée.', undo: 'Annuler', redo: 'Rétablir', back: 'Remettre', pen: 'Stylo', eraser: 'Gomme', text: 'Texte au clavier', size: 'Épaisseur {n}', ink: 'Encre {n}', color: 'Couleur du papier', finger: 'Écrire aussi avec le doigt', resize: 'Changer la taille', move: 'Déplacer la note', ph: 'Écris ici', nosave: 'Cette note n’a pas pu être enregistrée : la mémoire de l’appareil est pleine ou bloquée.', full: 'Note pleine : prends une nouvelle note.', inks: ['noir', 'bleu', 'rouge', 'vert', 'violet'] },
    en: { add: 'Add a note', addf: 'Note on this formula', note: 'Note', min: 'Minimize the note', del: 'Delete', deld: 'Note deleted.', undo: 'Undo', redo: 'Redo', back: 'Bring back', pen: 'Pen', eraser: 'Eraser', text: 'Keyboard text', size: 'Thickness {n}', ink: 'Ink {n}', color: 'Paper colour', finger: 'Write with a finger too', resize: 'Change the size', move: 'Move the note', ph: 'Write here', nosave: 'This note could not be saved: the storage of the device is full or blocked.', full: 'This note is full: take a new one.', inks: ['black', 'blue', 'red', 'green', 'purple'] },
    ar: { add: 'أضف ملاحظة', addf: 'ملاحظة على هذه العلاقة', note: 'ملاحظة', min: 'تصغير الملاحظة', del: 'حذف', deld: 'حذفت الملاحظة.', undo: 'تراجع', redo: 'إعادة', back: 'استرجاع', pen: 'قلم', eraser: 'ممحاة', text: 'نص بلوحة المفاتيح', size: 'السمك {n}', ink: 'حبر {n}', color: 'لون الورقة', finger: 'الكتابة بالإصبع أيضا', resize: 'تغيير الحجم', move: 'تحريك الملاحظة', ph: 'اكتب هنا', nosave: 'تعذر حفظ هذه الملاحظة: ذاكرة الجهاز ممتلئة أو محجوبة.', full: 'امتلأت الورقة: خذ ملاحظة جديدة.', inks: ['أسود', 'أزرق', 'أحمر', 'أخضر', 'بنفسجي'] }
  };
  const lang = () => { const l = document.documentElement.lang || 'fr'; return T[l] ? l : l === 'ary' ? 'ar' : 'fr'; }, t = (k, n) => (n === undefined ? T[lang()][k] : T[lang()][k].replace('{n}', n));
  const INK = ['#1d2a44', '#1763d8', '#cf3f2c', '#1c8250', '#6a4fd1'], SIZE = [2, 4, 7], ICON = {
    plus: '<path d="M5 4h14v10l-5 6H5zM14 20v-6h5M12 7.500v5M9.5 10h5"/>', min: '<path d="M6 12h12"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>', eraser: '<path d="M8 19h11M5 14l8-9 6 5.5-7.5 8.500H9z"/>', text: '<path d="M5 7V5h14v2M12 5v14M9.5 19h5"/>', undo: '<path d="M9 7L5 11l4 4M5 11h9a5 5 0 0 1 0 10h-3"/>', redo: '<path d="M15 7l4 4-4 4M19 11h-9a5 5 0 0 0 0 10h3"/>', del: '<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13"/>', finger: '<path d="M9 12V5a1.7 1.7 0 0 1 3.4 0v5l5 1.200c1.2.3 1.8 1.2 1.6 2.400l-1 6.400H11l-5-6c.9-1.3 2-1.3 3 0z"/>', grip: '<path d="M8 9h8M8 13h8"/>', size: '<path d="M19 9L9 19M19 14l-5 5"/>' };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  const el = (tag, cls, attrs) => { const n = document.createElement(tag); if (cls) n.className = cls; Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
  const button = (cls, icon, label, act) => { const b = el('button', cls, { type: 'button', 'aria-label': label, title: label }); b.innerHTML = icon; if (act) b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); act(b); }; return b; };
  const here = (() => { const p = decodeURI(location.pathname), l = REG && REG.lessons.find((x) => x.kind === 'course' && p.endsWith('/' + x.href.split('#')[0])) || (REG && REG.lessons.find((x) => x.kind === 'course' && p.endsWith('/' + x.href.split('/')[0] + '/'))); return l ? l.id : ''; })();

  let notes = new Map(), wins = new Map(), anchors = new Map(), items = new Map(), pref = { penOnly: false, tool: 'pen', ink: 1, size: 1 }, active = null, ready = false, wish = null;
  const layer = el('div', 'bn-layer'), toast = el('div', 'bn-toast', { role: 'status' }); toast.hidden = true;

  /* ───────── Which content is on the screen ───────── */
  const itemKey = (c) => `${c.course}/${c.kind}/${c.item}`, fullKey = (c) => `${itemKey(c)}/${c.part}`;
  const tex = (node) => { const a = node.querySelector('annotation[encoding="application/x-tex"]'); return a ? a.textContent.trim() : ''; };
  function quote(node) {
    const c = node.cloneNode(true); c.querySelectorAll('.bn-bar, .bn-fbar, button, input, svg, canvas').forEach((x) => x.remove()); c.querySelectorAll('.katex').forEach((k) => { k.replaceWith(`$${tex(k)}$`); });
    let s = c.textContent.replace(/\s+/g, ' ').trim(); if (s.length > 180) { s = s.slice(0, 180); if ((s.match(/\$/g) || []).length % 2) s = s.slice(0, s.lastIndexOf('$')); s = s.trim() + '…'; } return s;
  }
  function ctxOf(node, formula) {
    const [kind, item, part] = node.dataset.note.split('/'), co = node.closest('[data-note-course]'), c = node.closest('[data-note-c]');
    const src = formula || node.querySelector('[data-note-q]') || node;
    return { course: co ? co.dataset.noteCourse : here || 'app', kind, item, part: formula ? `${part || 'x'}.f-${S.sum(tex(formula))}` : part || '', concept: kind === 'concept' ? item : c ? c.dataset.noteC : '', quote: formula ? `$${tex(formula)}$`.slice(0, 400) : quote(src).slice(0, 400) };
  }
  const suggested = (c) => (/mistake/.test(c.part) ? 'pink' : /correction|step/.test(c.part) ? 'green' : /\.f-/.test(c.part) ? 'blue' : 'yellow');
  const words = (n) => (n.text.trim() ? n.text.trim().slice(0, 60) : n.ctx.quote.replace(/\$/g, '').slice(0, 60));

  function scan() {
    anchors = new Map(); items = new Map();
    document.querySelectorAll('[data-note]').forEach((node) => {
      if (!node.offsetParent && getComputedStyle(node).position !== 'fixed') return;
      const c = ctxOf(node), k = fullKey(c); if (!anchors.has(k)) anchors.set(k, node); if (!items.has(itemKey(c))) items.set(itemKey(c), node);
      if (!node.querySelector(':scope > .bn-bar')) { const b = el('span', 'bn-bar'); b.append(button('bn-add', svg('plus'), t('add'), () => create(ctxOf(node), node))); node.prepend(b); }
      node.querySelectorAll('.katex-display').forEach((f) => {
        if (f.closest('[data-note]') !== node || !tex(f)) return; const p = f.previousElementSibling; let b = p && p.classList.contains('bn-fbar') ? p : null;
        if (!b) { b = el('span', 'bn-fbar'); b.append(button('bn-add', svg('plus'), t('addf'), () => create(ctxOf(node, f), f))); f.before(b); }
        const fk = `${itemKey(c)}/${`${node.dataset.note.split('/')[2] || 'x'}.f-${S.sum(tex(f))}`}`; if (!anchors.has(fk)) anchors.set(fk, f);
      });
    });
  }
  const anchorOf = (n) => anchors.get(fullKey(n.ctx)) || items.get(itemKey(n.ctx)) || null;
  function marks() {
    document.querySelectorAll('.bn-mark').forEach((m) => { const n = notes.get(m.dataset.id), a = n && anchorOf(n), bar = a && barOf(a); if (!bar || m.parentNode !== bar) m.remove(); });
    [...notes.values()].sort((a, b) => a.at - b.at).forEach((n) => {
      const a = anchorOf(n), bar = a && barOf(a); if (!bar) return; let m = bar.querySelector(`[data-id="${n.id}"]`);
      if (!m) { m = button('bn-mark', '', '', () => { const w = wins.get(n.id); if (w) shut(w); else show(n, true); }); m.dataset.id = n.id; bar.insertBefore(m, bar.querySelector('.bn-add')); }
      const label = `${t('note')} : ${words(n)}`; m.className = `bn-mark is-${n.color}${wins.has(n.id) ? ' is-open' : ''}`; if (m.title !== label) { m.title = label; m.setAttribute('aria-label', label); } m.setAttribute('aria-expanded', String(wins.has(n.id)));
    });
  }
  const barOf = (a) => (a.classList.contains('katex-display') ? (a.previousElementSibling && a.previousElementSibling.classList.contains('bn-fbar') ? a.previousElementSibling : null) : a.querySelector(':scope > .bn-bar'));

  /* ───────── Saving ───────── */
  const lost = () => say(t('nosave'));
  function save(n, now) { clearTimeout(n.timer); const go = () => { n.timer = 0; if (!notes.has(n.id)) return; const c = S.clean(n); if (c) S.put(c).catch(lost); else lost(); }; if (now) go(); else n.timer = setTimeout(go, 300); }
  const changed = (n) => { n.mod = Date.now(); save(n); };
  const flush = () => notes.forEach((n) => { if (n.timer) save(n, true); });
  function say(text, act, label) { toast.replaceChildren(document.createTextNode(text)); if (act) { const b = el('button', '', { type: 'button' }); b.textContent = label; b.onclick = () => { toast.hidden = true; act(); }; toast.append(b); } toast.hidden = false; clearTimeout(say.t); say.t = setTimeout(() => { toast.hidden = true; }, 7000); }

  /* ───────── A note on the screen ───────── */
  const room = () => document.documentElement.clientWidth;
  /* A new note takes the place where it hides the least: beside the block, under it, or before it. */
  function spot(r, w, h) {
    const rtl = lang() === 'ar', W = room(), full = h + 120, y0 = Math.min(r.height, Math.max(60, innerHeight - r.top - full)), nav = document.querySelector('.bp-nav'), side = nav ? nav.getBoundingClientRect() : { width: 0 }, tall = side.width && side.height > side.width, from = tall && side.left < 9 ? side.right + 8 : 8, to = tall && side.left > 9 ? side.left - 8 : W - 8, fit = (x) => Math.max(from, Math.min(to - w, x)) - r.left;
    const spots = [[r.width + 10, 0], [r.width - w, r.height + 8], [0, r.height + 8], [r.width + 10, r.height + 8], [r.width - w, y0], [0, y0], [-w - 10, 0]].map(([x, y]) => [fit(r.left + x), y]), free = spots.filter(([x]) => rtl || x >= 0 || r.left - w - 10 >= from), tries = free.length ? free : spots;       // on a telephone the note is almost as wide as the screen
    const taken = [...document.querySelectorAll('p, li, h1, h2, h3, button, a, img, canvas, label, input, .katex-display, .bn')].filter((e) => !e.closest('.bn-bar, .bn-fbar, .bp-nav, .bp-mag') && (e.classList.contains('bn') || !layer.contains(e))).map((e) => e.getBoundingClientRect()).filter((q) => q.width && q.height && q.bottom > r.top - 50 && q.top < r.bottom + full + 50);
    const cost = ([x, y]) => { const L = r.left + x, t = r.top + y; return taken.reduce((n, q) => n + Math.max(0, Math.min(L + w, q.right) - Math.max(L, q.left)) * Math.max(0, Math.min(t + full, q.bottom) - Math.max(t, q.top)), 0) + 2 * w * (Math.max(0, t + full - innerHeight) + Math.max(0, -t)); };       // out of sight costs more than covering
    /* Covering the beginning of the lines is worse than covering their end. */ const start = ([x]) => Math.max(0, Math.min(1, rtl ? (x + w) / r.width : 1 - x / r.width)) * w * full * 0.6;
    return tries.map((k, i) => { const c = cost(k); return [c + (c ? start(k) : 0) + i, k]; }).sort((m, n) => m[0] - n[0])[0][1];
  }
  function create(ctx, node) {
    const r = node.getBoundingClientRect(), w = Math.min(330, room() - 24), h = 210, [x, y] = spot(r, w, h), now = Date.now();
    const n = { id: S.uuid(), v: 1, at: now, mod: now, color: suggested(ctx), text: '', strokes: [], w: Math.round(w), h, x: Math.round(x), y: Math.round(y), aw: Math.max(1, Math.round(r.width)), open: true, ctx };
    notes.set(n.id, n); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); show(n, true);
  }
  function place(w) {
    const a = anchorOf(w.n); if (!a) return; const r = a.getBoundingClientRect(), W = room(), pw = w.box.offsetWidth, x = Math.max(8, Math.min(W - pw - 8, r.left + w.n.x * (r.width / w.n.aw)));
    w.box.style.transform = `translate(${Math.round(x + scrollX)}px, ${Math.round(Math.max(8, r.top + scrollY + w.n.y))}px)`;
  }
  function fit(w) { const n = w.n, k = Math.min(1, (room() - 16) / n.w); w.k = k; w.box.style.width = n.w * k + 'px'; w.paper.style.height = n.h * k + 'px'; w.area.style.fontSize = 18 * k + 'px'; const d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(n.w * k * d), H = Math.round(n.h * k * d); if (w.cv.width !== W || w.cv.height !== H) { w.cv.width = W; w.cv.height = H; } w.d = d; paint(w); place(w); }

  /* Ink. Points are kept in the note's own pixels (tenths), so the drawing stays editable at any size. */
  function line(g, s, from) {
    const p = s.p, w = (i) => s.s * (0.55 + 0.9 * p[i + 2] / 100); g.strokeStyle = g.fillStyle = INK[s.c]; g.lineCap = g.lineJoin = 'round';
    if (p.length === 3) { g.beginPath(); g.arc(p[0] / 10, p[1] / 10, w(0) / 2, 0, 7); g.fill(); return; }
    for (let i = Math.max(3, from || 3); i < p.length; i += 3) {
      const ax = p[i - 3] / 10, ay = p[i - 2] / 10, bx = p[i] / 10, by = p[i + 1] / 10, px = i > 3 ? (p[i - 6] / 10 + ax) / 2 : ax, py = i > 3 ? (p[i - 5] / 10 + ay) / 2 : ay;
      g.lineWidth = (w(i - 3) + w(i)) / 2; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2); if (i === p.length - 3 && !from) g.lineTo(bx, by); g.stroke();
    }
  }
  const pen = (w) => { const g = w.cv.getContext('2d'); g.setTransform(w.k * w.d, 0, 0, w.k * w.d, 0, 0); return g; };
  function paint(w) { const g = pen(w); g.clearRect(0, 0, w.n.w, w.n.h); w.n.strokes.forEach((s) => line(g, s)); }
  function commit(w, strokes) { w.past.push(w.n.strokes); if (w.past.length > 100) w.past.shift(); w.future = []; w.n.strokes = strokes; changed(w.n); paint(w); bar(w); }
  function step(w, from, to) { if (!w[from].length) return; w[to].push(w.n.strokes); w.n.strokes = w[from].pop(); changed(w.n); paint(w); bar(w); }
  function near(s, x, y, r) { const p = s.p, d = r + s.s / 2; for (let i = 0; i < p.length; i += 3) { const ax = p[i] / 10, ay = p[i + 1] / 10, j = i + 3 < p.length ? i + 3 : i, bx = p[j] / 10, by = p[j + 1] / 10, l = (bx - ax) ** 2 + (by - ay) ** 2, u = l ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l)) : 0; if ((x - ax - u * (bx - ax)) ** 2 + (y - ay - u * (by - ay)) ** 2 <= d * d) return true; } return false; }
  function ink(w) {
    const cv = w.cv; let id = null, s = null, rub = null, type = '';
    const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / w.k, (e.clientY - r.top) / w.k]; };
    const add = (e) => { const [x, y] = at(e), p = s.p, X = Math.round(Math.max(0, Math.min(w.n.w, x)) * 10), Y = Math.round(Math.max(0, Math.min(w.n.h, y)) * 10); if (p.length && Math.abs(p[p.length - 3] - X) + Math.abs(p[p.length - 2] - Y) < 8) return; if (p.length < 59990) p.push(X, Y, e.pointerType === 'pen' && e.pressure ? Math.round(Math.min(1, e.pressure) * 100) : 50); };
    const wipe = (e) => { const [x, y] = at(e), left = rub.filter((k) => !near(k, x, y, 9)); if (left.length !== rub.length) { rub = left; const keep = w.n.strokes; w.n.strokes = rub; paint(w); w.n.strokes = keep; } };
    cv.addEventListener('pointerdown', (e) => {
      if (e.button > 0 && !(e.pointerType === 'pen' && e.button === 5)) return; const touch = e.pointerType === 'touch';
      if (e.pointerType === 'pen' && !pref.penOnly && !pref.finger) { pref.penOnly = true; keepPref(); wins.forEach(bar); }        // a stylus is here: the hand may rest on the screen
      if (touch && (pref.penOnly || Math.max(e.width || 0, e.height || 0) > 60)) return;
      if (id !== null) { if (type !== 'touch' || touch) return; s = rub = null; paint(w); }                                        // the hand touched first, then the pen arrived: only the pen counts
      e.preventDefault(); focusOn(w); id = e.pointerId; type = e.pointerType; try { cv.setPointerCapture(id); } catch (x) { /* already up */ }
      if (pref.tool === 'eraser' || e.button === 5 || (e.buttons & 32)) { rub = w.n.strokes; wipe(e); return; }
      if (w.n.strokes.length >= 20000) { id = null; return say(t('full')); }
      s = { c: pref.ink, s: SIZE[pref.size], p: [] }; add(e); line(pen(w), s);
    });
    cv.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; const l = e.getCoalescedEvents ? e.getCoalescedEvents() : [], all = l.length ? l : [e]; if (rub) return all.forEach(wipe); if (!s) return; const from = s.p.length; all.forEach(add); if (s.p.length > from) line(pen(w), s, Math.max(3, from)); });
    const end = (e, cancel) => { if (e.pointerId !== id) return; id = null; if (rub) { const l = rub; rub = null; if (l.length !== w.n.strokes.length) commit(w, l); return; } if (!s) return; const d = s; s = null; if (cancel && type === 'touch') return paint(w); commit(w, w.n.strokes.concat(d)); };
    cv.addEventListener('pointerup', (e) => end(e)); cv.addEventListener('pointercancel', (e) => end(e, true));
    ['touchstart', 'touchmove'].forEach((k) => cv.addEventListener(k, (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false })); cv.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  function drag(handle, w, move, done) {
    handle.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') && !handle.matches('button')) return; if (e.button > 0) return; e.preventDefault(); focusOn(w); seat(w); const x = e.clientX, y = e.clientY + scrollY, o = Object.assign({}, w.n); try { handle.setPointerCapture(e.pointerId); } catch (z) { /* already up */ } w.box.classList.add('is-moving');
      const go = (m) => { if (m.pointerId === e.pointerId) move(o, m.clientX - x, m.clientY + scrollY - y); }, stop = (m) => { if (m.pointerId !== e.pointerId) return; handle.removeEventListener('pointermove', go); handle.removeEventListener('pointerup', stop); handle.removeEventListener('pointercancel', stop); w.box.classList.remove('is-moving'); done(); };
      handle.addEventListener('pointermove', go); handle.addEventListener('pointerup', stop); handle.addEventListener('pointercancel', stop);
    });
  }
  /* After a move, the place is written again from what is really on the screen, so that it never drifts outside. */
  function seat(w) { const a = anchorOf(w.n); if (a) { const r = a.getBoundingClientRect(), b = w.box.getBoundingClientRect(); Object.assign(w.n, { x: Math.round(b.left - r.left), y: Math.round(b.top - r.top), aw: Math.max(1, Math.round(r.width)) }); } }
  function settle(w) { seat(w); changed(w.n); place(w); }
  function show(n, focus) {
    if (wins.has(n.id)) return focusOn(wins.get(n.id));
    const w = { n, past: [], future: [], k: 1, d: 1 }, box = w.box = el('section', `bn is-${n.color}`, { 'aria-label': t('note'), dir: lang() === 'ar' ? 'rtl' : 'ltr' });
    const head = el('header', 'bn-head', { title: t('move') }); head.innerHTML = `<span class="bn-grip">${svg('grip')}</span>`; head.append(button('bn-i', svg('min'), t('min'), () => shut(w)));
    w.paper = el('div', 'bn-paper'); w.area = el('textarea', '', { maxlength: 20000, 'aria-label': t('text'), dir: 'auto', spellcheck: 'false' }); w.area.value = n.text; w.cv = el('canvas', '', { role: 'img', 'aria-label': t('pen') }); w.paper.append(w.area, w.cv);
    w.tools = el('div', 'bn-tools', { role: 'toolbar' }); const size = button('bn-size', svg('size'), t('resize')); box.append(head, w.paper, w.tools, size); layer.append(box); wins.set(n.id, w);
    w.area.addEventListener('input', () => { n.text = w.area.value; const need = Math.ceil((w.area.scrollHeight + 4) / w.k); if (need > n.h && need < 4000) { n.h = need; fit(w); } changed(n); });
    w.area.addEventListener('focus', () => focusOn(w)); box.addEventListener('pointerdown', () => focusOn(w));
    ink(w); drag(head, w, (o, dx, dy) => { const a = anchorOf(n), f = a ? a.getBoundingClientRect().width / n.aw : 1; n.x = Math.max(-5000, Math.min(5000, o.x + dx / f)); n.y = Math.max(-20000, Math.min(20000, o.y + dy)); place(w); }, () => settle(w));
    drag(size, w, (o, dx, dy) => { n.w = Math.round(Math.max(200, Math.min(900, room() - 16, o.w * w.k + (box.dir === 'rtl' ? -dx : dx)) / w.k)); n.h = Math.round(Math.max(110, Math.min(1600, o.h + dy / w.k))); fit(w); }, () => settle(w));
    size.addEventListener('keydown', (e) => { const d = { ArrowRight: [20, 0], ArrowLeft: [-20, 0], ArrowDown: [0, 20], ArrowUp: [0, -20] }[e.key]; if (d) { e.preventDefault(); n.w = Math.max(200, Math.min(900, n.w + d[0])); n.h = Math.max(110, Math.min(1600, n.h + d[1])); fit(w); changed(n); } });
    if (!n.open) { n.open = true; if (!S.empty(n)) save(n); } fit(w); if (focus) { focusOn(w); w.box.classList.add('is-new'); const r = w.box.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) w.box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } bar(w); marks();
  }
  function shut(w, quiet) {
    const n = w.n; wins.delete(n.id); if (active === w) active = null; w.box.remove();
    if (!quiet) { n.open = false; if (S.empty(n)) { clearTimeout(n.timer); notes.delete(n.id); S.remove(n.id).catch(() => {}); } else save(n, true); marks(); const m = document.querySelector(`.bn-mark[data-id="${n.id}"]`); if (m) m.focus({ preventScroll: true }); } else if (S.empty(n)) { notes.delete(n.id); S.remove(n.id).catch(() => {}); } else if (n.timer) save(n, true);
  }
  function focusOn(w) { if (active === w) return; const o = active; active = w; if (o) { o.box.classList.remove('is-on'); bar(o); } w.box.classList.add('is-on'); layer.append(w.box); bar(w); }
  function kill(w) { const n = w.n; clearTimeout(n.timer); n.timer = 0; wins.delete(n.id); if (active === w) active = null; w.box.remove(); notes.delete(n.id); S.remove(n.id).catch(lost); marks(); if (!S.empty(n)) say(t('deld'), () => { notes.set(n.id, n); S.put(S.clean(n)).catch(lost); show(n, true); }, t('back')); }
  const keepPref = () => S.set('pen', { penOnly: pref.penOnly, finger: pref.finger, tool: pref.tool, ink: pref.ink, size: pref.size }).catch(() => {});
  function bar(w) {
    const on = active === w; w.box.classList.toggle('is-text', pref.tool === 'text'); if (!on) { w.tools.replaceChildren(); return; }
    const set = (o) => () => { Object.assign(pref, o); keepPref(); wins.forEach(bar); if (o.tool === 'text') w.area.focus({ preventScroll: true }); }, tool = (k) => { const b = button('bn-i', svg(k), t(k), set({ tool: k })); b.setAttribute('aria-pressed', String(pref.tool === k)); return b; }, group = (...l) => { const g = el('span', 'bn-g'); g.append(...l); return g; };
    const parts = [group(tool('pen'), tool('eraser'), tool('text'))];
    if (pref.tool === 'pen') parts.push(group(...INK.map((c, i) => { const b = button('bn-ink', '', t('ink', T[lang()].inks[i]), set({ ink: i })); b.style.setProperty('--i', c); b.setAttribute('aria-pressed', String(pref.ink === i)); return b; })), group(...SIZE.map((s, i) => { const b = button('bn-dot', '', t('size', i + 1), set({ size: i })); b.style.setProperty('--s', s + 3 + 'px'); b.setAttribute('aria-pressed', String(pref.size === i)); return b; })));
    if (pref.tool !== 'text') { const u = button('bn-i', svg('undo'), t('undo'), () => step(w, 'past', 'future')), r = button('bn-i', svg('redo'), t('redo'), () => step(w, 'future', 'past')); u.disabled = !w.past.length; r.disabled = !w.future.length; const g = group(u, r); if (pref.penOnly || pref.finger) { const f = button('bn-i', svg('finger'), t('finger'), () => { pref.penOnly = !pref.penOnly; pref.finger = !pref.penOnly; keepPref(); wins.forEach(bar); }); f.setAttribute('aria-pressed', String(!pref.penOnly)); g.append(f); } parts.push(g); }
    const paper = button('bn-paperc', '', t('color'), () => { const n = w.n; n.color = S.COLORS[(S.COLORS.indexOf(n.color) + 1) % 4]; w.box.className = w.box.className.replace(/is-(blue|yellow|pink|green)/, 'is-' + n.color); changed(n); marks(); });
    parts.push(group(paper, button('bn-i', svg('del'), t('del'), () => kill(w)))); const f = document.activeElement && w.tools.contains(document.activeElement) ? document.activeElement.getAttribute('aria-label') : ''; w.tools.replaceChildren(...parts); if (f) { const b = [...w.tools.querySelectorAll('button')].find((x) => x.getAttribute('aria-label') === f); if (b) b.focus({ preventScroll: true }); }
  }

  /* ───────── Following the page ───────── */
  let due = 0; const soon = () => { if (!due) due = requestAnimationFrame(() => { due = 0; refresh(); }); };
  const ours = (m) => layer.contains(m.target) || toast.contains(m.target) || [...m.addedNodes, ...m.removedNodes].every((n) => n.nodeType === 1 && (n.classList.contains('bn-bar') || n.classList.contains('bn-fbar') || n.classList.contains('bn-mark')));
  function refresh() {
    if (!ready) return; scan();
    wins.forEach((w) => { if (!anchorOf(w.n)) shut(w, true); });
    const opened = refresh.seen || (refresh.seen = new Set());
    notes.forEach((n) => { const a = anchorOf(n), k = n.id; if (!a) { opened.delete(k); return; } if (opened.has(k)) return; opened.add(k); if (n.open && !wins.has(k) && room() >= 700) show(n); });       // on a phone, a note waits as a marker
    marks(); wins.forEach(place);
    if (wish) { const n = notes.get(wish), a = n && anchorOf(n); if (a) { wish = null; show(n, true); a.scrollIntoView({ block: 'center' }); wins.forEach(place); } else if (!n) wish = null; }
  }
  async function load(first) {
    const l = await S.all(), m = await S.get('pen').catch(() => null); if (first && m) Object.assign(pref, m);
    const next = new Map(); l.map(S.clean).filter(Boolean).forEach((n) => { const o = notes.get(n.id), w = wins.get(n.id); if (o && (o.timer || o.mod >= n.mod)) return next.set(n.id, o); next.set(n.id, n); if (w) shut(w, true); }); wins.forEach((w) => { if (!next.has(w.n.id)) { if (S.empty(w.n)) next.set(w.n.id, w.n); else shut(w, true); } }); notes = next; ready = true; refresh();
  }
  document.body.append(layer, toast);
  try { wish = sessionStorage.getItem('bp.note'); sessionStorage.removeItem('bp.note'); } catch (e) { /* blocked */ }
  new MutationObserver((l) => { if (!l.every(ours)) soon(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'hidden'] });
  const follow = () => { if (wins.size && !follow.r) follow.r = requestAnimationFrame(() => { follow.r = 0; wins.forEach(place); }); };
  document.addEventListener('scroll', (e) => { if (e.target !== document) follow(); }, true); addEventListener('resize', () => { wins.forEach(fit); }); if (window.ResizeObserver) new ResizeObserver(follow).observe(document.body);
  addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  document.addEventListener('pointerdown', (e) => { if (active && !layer.contains(e.target) && !e.target.closest('.bn-bar, .bn-fbar')) { const w = active; active = null; w.box.classList.remove('is-on'); bar(w); } });
  document.addEventListener('keydown', (e) => { if (!active || !active.box.contains(document.activeElement)) return; if (e.key === 'Escape') { e.stopPropagation(); shut(active); } else if ((e.ctrlKey || e.metaKey) && document.activeElement !== active.area && e.key.toLowerCase() === 'z') { e.preventDefault(); step(active, e.shiftKey ? 'future' : 'past', e.shiftKey ? 'past' : 'future'); } });
  S.onChange(() => load());
  load(true).catch(() => { /* private window without a database: the lessons work without notes */ });
  /* For the notes screen (app/notes-page.js) and the back button of Android. */
  window.BP_NOTES = { INK, back() { if (!active) return false; shut(active); return true; }, reload: () => load(), flush,
    draw(cv, n, width) { const k = Math.min(1, width / n.w), d = Math.min(2, window.devicePixelRatio || 1); cv.width = n.w * k * d; cv.height = n.h * k * d; cv.style.width = n.w * k + 'px'; const g = cv.getContext('2d'); g.setTransform(k * d, 0, 0, k * d, 0, 0); n.strokes.forEach((s) => line(g, s)); return k; } };
})();
