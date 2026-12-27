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
    fr: { add: 'Ajouter une note', addf: 'Noter cette formule', note: 'Note', min: 'Réduire la note', del: 'Supprimer', deld: 'Note supprimée.', undo: 'Annuler', redo: 'Rétablir', back: 'Remettre', pen: 'Stylo', eraser: 'Gomme', text: 'Texte au clavier', size: 'Épaisseur {n}', ink: 'Encre {n}', color: 'Couleur du papier', finger: 'Écrire aussi avec le doigt', hand: 'Se déplacer dans la note sans écrire', zin: 'Agrandir', zout: 'Réduire', zone: 'Voir toute la note', mag: 'Fenêtre d’écriture agrandie', auto: 'Avancer tout seul', left: 'Vers la gauche', right: 'Vers la droite', nl: 'Ligne suivante', dir: 'Écrire de droite à gauche', close: 'Fermer la fenêtre agrandie', here: 'Zone agrandie', resize: 'Changer la taille', move: 'Déplacer la note', ph: 'Écris ici', nosave: 'Cette note n’a pas pu être enregistrée : la mémoire de l’appareil est pleine ou bloquée.', full: 'Note pleine : prends une nouvelle note.', inks: ['noir', 'bleu', 'rouge', 'vert', 'violet'] },
    en: { add: 'Add a note', addf: 'Note on this formula', note: 'Note', min: 'Minimize the note', del: 'Delete', deld: 'Note deleted.', undo: 'Undo', redo: 'Redo', back: 'Bring back', pen: 'Pen', eraser: 'Eraser', text: 'Keyboard text', size: 'Thickness {n}', ink: 'Ink {n}', color: 'Paper colour', finger: 'Write with a finger too', hand: 'Move inside the note without writing', zin: 'Zoom in', zout: 'Zoom out', zone: 'See the whole note', mag: 'Magnified writing window', auto: 'Move forward by itself', left: 'To the left', right: 'To the right', nl: 'Next line', dir: 'Write from right to left', close: 'Close the magnified window', here: 'Magnified area', resize: 'Change the size', move: 'Move the note', ph: 'Write here', nosave: 'This note could not be saved: the storage of the device is full or blocked.', full: 'This note is full: take a new one.', inks: ['black', 'blue', 'red', 'green', 'purple'] },
    ar: { add: 'أضف ملاحظة', addf: 'ملاحظة على هذه العلاقة', note: 'ملاحظة', min: 'تصغير الملاحظة', del: 'حذف', deld: 'حذفت الملاحظة.', undo: 'تراجع', redo: 'إعادة', back: 'استرجاع', pen: 'قلم', eraser: 'ممحاة', text: 'نص بلوحة المفاتيح', size: 'السمك {n}', ink: 'حبر {n}', color: 'لون الورقة', finger: 'الكتابة بالإصبع أيضا', hand: 'التنقل داخل الملاحظة دون كتابة', zin: 'تكبير', zout: 'تصغير العرض', zone: 'عرض الملاحظة كاملة', mag: 'نافذة الكتابة المكبرة', auto: 'التقدم تلقائيا', left: 'نحو اليسار', right: 'نحو اليمين', nl: 'السطر التالي', dir: 'الكتابة من اليمين إلى اليسار', close: 'إغلاق النافذة المكبرة', here: 'المنطقة المكبرة', resize: 'تغيير الحجم', move: 'تحريك الملاحظة', ph: 'اكتب هنا', nosave: 'تعذر حفظ هذه الملاحظة: ذاكرة الجهاز ممتلئة أو محجوبة.', full: 'امتلأت الورقة: خذ ملاحظة جديدة.', inks: ['أسود', 'أزرق', 'أحمر', 'أخضر', 'بنفسجي'] }
  };
  const lang = () => { const l = document.documentElement.lang || 'fr'; return T[l] ? l : l === 'ary' ? 'ar' : 'fr'; }, t = (k, n) => (n === undefined ? T[lang()][k] : T[lang()][k].replace('{n}', n));
  const INK = ['#1d2a44', '#1763d8', '#cf3f2c', '#1c8250', '#6a4fd1'], SIZE = [2, 4, 7], ICON = {
    hand: '<path d="M12 3v18M3 12h18M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>', mag: '<path d="M4 4h16v6H4zM3 14h18v7H3zM8 7h3M7 18c2-3 3 2 5 0s3-1 5 0"/>', zin: '<path d="M12 6v12M6 12h12"/>', left: '<path d="M14 6l-6 6 6 6"/>', right: '<path d="M10 6l6 6-6 6"/>', nl: '<path d="M19 5v8H6M10 9l-4 4 4 4"/>', auto: '<path d="M4 7l5 5-5 5M11 7l5 5-5 5M20 6v12"/>', dir: '<path d="M20 8H5M9 4L5 8l4 4M20 17h-9"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M5 4h14v10l-5 6H5zM14 20v-6h5M12 7.500v5M9.5 10h5"/>', min: '<path d="M6 12h12"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>', eraser: '<path d="M8 19h11M5 14l8-9 6 5.5-7.5 8.500H9z"/>', text: '<path d="M5 7V5h14v2M12 5v14M9.5 19h5"/>', undo: '<path d="M9 7L5 11l4 4M5 11h9a5 5 0 0 1 0 10h-3"/>', redo: '<path d="M15 7l4 4-4 4M19 11h-9a5 5 0 0 0 0 10h3"/>', del: '<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13"/>', finger: '<path d="M9 12V5a1.7 1.7 0 0 1 3.4 0v5l5 1.200c1.2.3 1.8 1.2 1.6 2.400l-1 6.400H11l-5-6c.9-1.3 2-1.3 3 0z"/>', grip: '<path d="M8 9h8M8 13h8"/>', size: '<path d="M19 9L9 19M19 14l-5 5"/>' };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  const el = (tag, cls, attrs) => { const n = document.createElement(tag); if (cls) n.className = cls; Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
  const button = (cls, icon, label, act) => { const b = el('button', cls, { type: 'button', 'aria-label': label, title: label }); b.innerHTML = icon; if (act) b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); act(b); }; return b; };
  const here = (() => { const p = decodeURI(location.pathname), l = REG && REG.lessons.find((x) => x.kind === 'course' && p.endsWith('/' + x.href.split('#')[0])) || (REG && REG.lessons.find((x) => x.kind === 'course' && p.endsWith('/' + x.href.split('/')[0] + '/'))); return l ? l.id : ''; })();

  let notes = new Map(), wins = new Map(), anchors = new Map(), items = new Map(), pref = { penOnly: false, tool: 'pen', ink: 1, size: 1, mag: false, mz: 3, auto: true, rtl: null }, active = null, ready = false, wish = null, views = {}, viewTimer = 0;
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
  function fit(w) {
    const n = w.n, k = Math.min(1, (room() - 16) / n.w), d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(n.w * k * d), H = Math.round(n.h * k * d); w.k = k; w.d = d;
    w.box.style.width = n.w * k + 'px'; w.box.classList.toggle('is-small', n.w * k < 275); w.paper.style.height = n.h * k + 'px'; w.area.style.fontSize = 18 * k + 'px'; if (w.cv.width !== W || w.cv.height !== H) { w.cv.width = W; w.cv.height = H; }
    look(w, w.z, w.px, w.py, true); place(w); if (mag.w === w) layout();
  }

  /* ───────── Zoom inside a note: z times larger, seen from the point px, py of the note. The strokes never change; they are drawn again at the new size. ───────── */
  const ZMAX = 6, real = (x, a, b, d) => (typeof x === 'number' && isFinite(x) ? Math.max(a, Math.min(b, x)) : d);
  function look(w, z, px, py, now) {
    const n = w.n; w.z = real(z, 1, ZMAX, 1); w.px = real(px, 0, n.w - n.w / w.z, 0); w.py = real(py, 0, n.h - n.h / w.z, 0);
    w.area.style.transform = w.z === 1 ? '' : `scale(${w.z}) translate(${-w.px * w.k}px, ${-w.py * w.k}px)`; w.box.classList.toggle('is-zoomed', w.z > 1); if (w.pct) { w.pct.textContent = Math.round(w.z * 100) + ' %'; w.out.disabled = w.z <= 1; w.inn.disabled = w.z >= ZMAX; }
    if (now) { paint(w); frame(); } else if (!w.due) w.due = requestAnimationFrame(() => { w.due = 0; paint(w); frame(); });
  }
  /* Keeps the point x, y of the note in its place on the screen. */
  function zoom(w, z, x, y) { const n = w.n, to = real(z, 1, ZMAX, 1), X = x === undefined ? w.px + n.w / w.z / 2 : x, Y = y === undefined ? w.py + n.h / w.z / 2 : y; look(w, to, X - (X - w.px) * w.z / to, Y - (Y - w.py) * w.z / to); remember(w); }
  function remember(w) { views[w.n.id] = Object.assign({}, views[w.n.id], { z: w.z, x: w.px, y: w.py }, mag.w === w ? { tx: mag.x, ty: mag.y, home: mag.home } : {}); clearTimeout(viewTimer); viewTimer = setTimeout(keepViews, 500); }
  function keepViews() { if (!viewTimer) return; clearTimeout(viewTimer); viewTimer = 0; Object.keys(views).forEach((k) => { if (!notes.has(k)) delete views[k]; }); S.set('views', views).catch(() => {}); }

  /* Ink. Points are kept in the note's own pixels (tenths), so the drawing stays editable at any size. */
  function line(g, s, from) {
    const p = s.p, w = (i) => s.s * (0.55 + 0.9 * p[i + 2] / 100); g.strokeStyle = g.fillStyle = INK[s.c]; g.lineCap = g.lineJoin = 'round';
    if (p.length === 3) { g.beginPath(); g.arc(p[0] / 10, p[1] / 10, w(0) / 2, 0, 7); g.fill(); return; }
    for (let i = Math.max(3, from || 3); i < p.length; i += 3) {
      const ax = p[i - 3] / 10, ay = p[i - 2] / 10, bx = p[i] / 10, by = p[i + 1] / 10, px = i > 3 ? (p[i - 6] / 10 + ax) / 2 : ax, py = i > 3 ? (p[i - 5] / 10 + ay) / 2 : ay;
      g.lineWidth = (w(i - 3) + w(i)) / 2; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2); if (i === p.length - 3 && !from) g.lineTo(bx, by); g.stroke();
    }
  }
  const pen = (w) => { const g = w.cv.getContext('2d'), q = w.k * w.d * w.z; g.setTransform(q, 0, 0, q, -w.px * q, -w.py * q); return g; };
  /* The rectangle of a stroke, computed once: only what is seen is drawn. */
  const sizes = new WeakMap(); function bounds(s) { let b = sizes.get(s); if (!b) { const p = s.p; b = [1e9, 1e9, -1e9, -1e9]; for (let i = 0; i < p.length; i += 3) { const x = p[i] / 10, y = p[i + 1] / 10; if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; } sizes.set(s, b); } return b; }
  /* A finger or a basic pen gives one pressure, so the whole stroke is one shape, kept ready: zooming stays smooth on a slow telephone. An active stylus is drawn piece by piece. */
  const shapes = new WeakMap(); function shape(s) {
    let q = shapes.get(s); if (q !== undefined) return q; const p = s.p; q = null;
    if (p.length > 3 && window.Path2D) { let same = true; for (let i = 5; i < p.length && same; i += 3) same = p[i] === p[2]; if (same) { q = new Path2D(); q.moveTo(p[0] / 10, p[1] / 10); for (let i = 3; i < p.length - 3; i += 3) q.quadraticCurveTo(p[i] / 10, p[i + 1] / 10, (p[i] + p[i + 3]) / 20, (p[i + 1] + p[i + 4]) / 20); q.lineTo(p[p.length - 3] / 10, p[p.length - 2] / 10); } } shapes.set(s, q); return q;
  }
  function trace(g, s) { const q = shape(s); if (!q) return line(g, s); g.strokeStyle = INK[s.c]; g.lineCap = g.lineJoin = 'round'; g.lineWidth = s.s * (0.55 + 0.9 * s.p[2] / 100); g.stroke(q); }
  function draw(g, list, x, y, W, H) { g.clearRect(x - 1, y - 1, W + 2, H + 2); list.forEach((s) => { const b = bounds(s), m = s.s; if (b[2] + m >= x && b[0] - m <= x + W && b[3] + m >= y && b[1] - m <= y + H) trace(g, s); }); }
  function paint(w) { const n = w.n; draw(pen(w), n.strokes, w.px, w.py, n.w / w.z, n.h / w.z); if (mag.w === w) paintMag(); }
  const pens = (w) => (mag.w === w ? [pen(w), penMag()] : [pen(w)]);
  function commit(w, strokes, last) { w.past.push(w.n.strokes); if (w.past.length > 100) w.past.shift(); w.future = []; w.n.strokes = strokes; changed(w.n); if (last) pens(w).forEach((g) => line(g, last)); else paint(w); bar(w); }        // after writing, only the new stroke is drawn: old telephones stay fast
  function step(w, from, to) { if (!w[from].length) return; w[to].push(w.n.strokes); w.n.strokes = w[from].pop(); changed(w.n); paint(w); bar(w); }
  function near(s, x, y, r) { const p = s.p, d = r + s.s / 2; for (let i = 0; i < p.length; i += 3) { const ax = p[i] / 10, ay = p[i + 1] / 10, j = i + 3 < p.length ? i + 3 : i, bx = p[j] / 10, by = p[j + 1] / 10, l = (bx - ax) ** 2 + (by - ay) ** 2, u = l ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l)) : 0; if ((x - ax - u * (bx - ax)) ** 2 + (y - ay - u * (by - ay)) ** 2 <= d * d) return true; } return false; }
  /* One pen for the two places where the student writes: the note itself and the magnified window.
     V.w() the note, V.at(e, r) screen → note, V.q() how much larger than the note this place is, V.note true for the note, V.done(stroke) after a stroke.
     A basic touch pen looks like a finger. So: a wide touch is a hand; a touch that stays still while another one starts to write is a hand too. */
  function ink(cv, V) {
    const down = new Map(); let id = null, s = null, rub = null, type = '', w = null, box = null, since = 0, start = null, go = null, two = null;
    const stop = () => { id = s = rub = go = null; };
    const add = (e, last) => { let [x, y] = V.at(e, box); const p = s.p, n = w.n, q = V.q(), i = p.length - 3; if (V.soft && e.pointerType === 'touch' && i >= 0 && !last) { x = p[i] / 10 * 0.35 + x * 0.65; y = p[i + 1] / 10 * 0.35 + y * 0.65; }
      const X = Math.round(Math.max(0, Math.min(n.w, x)) * 10), Y = Math.round(Math.max(0, Math.min(n.h, y)) * 10); if (i >= 0 && Math.abs(p[i] - X) + Math.abs(p[i + 1] - Y) < (last ? 1 : Math.max(2, 8 / q))) return; if (p.length < 59990) p.push(X, Y, e.pointerType === 'pen' && e.pressure ? Math.round(Math.min(1, e.pressure) * 100) : 50); };
    const wipe = (e) => { const [x, y] = V.at(e, box), left = rub.filter((k) => !near(k, x, y, 10 / Math.sqrt(V.q()))); if (left.length !== rub.length) { rub = left; const keep = w.n.strokes; w.n.strokes = rub; paint(w); w.n.strokes = keep; } };
    const pinch = () => { const [a, b] = two.ids.map((k) => down.get(k)), z = real(two.z * Math.hypot(a.x - b.x, a.y - b.y) / two.d, 1, ZMAX, 1), q = w.k * z; look(w, z, two.at[0] - ((a.x + b.x) / 2 - box.left) / q, two.at[1] - ((a.y + b.y) / 2 - box.top) / q); };
    cv.addEventListener('pointerdown', (e) => {
      if (e.button > 0 && !(e.pointerType === 'pen' && e.button === 5)) return; const touch = e.pointerType === 'touch', now = performance.now(), wide = touch && Math.max(e.width || 0, e.height || 0) > 60; w = V.w(); if (!w || wide) return; e.preventDefault();
      if (touch) down.set(e.pointerId, { x: e.clientX, y: e.clientY, t: now }); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* already up */ }
      const still = start && Math.hypot(start.nx - start.x, start.ny - start.y) < 10, busy = id !== null;
      if (V.note && touch && !two && down.size === 2 && (pref.tool === 'hand' || (now - [...down.values()][0].t < 250 && (!busy || (type === 'touch' && still))))) {                 // two fingers together: zoom
        if (s || rub) { stop(); paint(w); } stop(); focusOn(w); box = cv.getBoundingClientRect(); const ids = [...down.keys()], [a, b] = ids.map((k) => down.get(k)), q = w.k * w.z; two = { ids, z: w.z, d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), at: [w.px + ((a.x + b.x) / 2 - box.left) / q, w.py + ((a.y + b.y) / 2 - box.top) / q] }; return;
      }
      if (two) return; if (touch && pref.penOnly && pref.tool !== 'hand') return;
      if (e.pointerType === 'pen' && !pref.penOnly && !pref.finger) { pref.penOnly = true; keepPref(); wins.forEach(bar); }        // an active stylus is here: the hand may rest on the screen
      if (busy) { if (type !== 'touch' || (touch && !(still && now - since > 250))) return; const drawn = s || rub; stop(); if (drawn) paint(w); }       // the first touch was the hand
      focusOn(w); id = e.pointerId; type = e.pointerType; since = now; box = cv.getBoundingClientRect(); start = { x: e.clientX, y: e.clientY, nx: e.clientX, ny: e.clientY }; if (V.first) V.first();
      go = V.hold(e, box); if (go) return;                                                                                          // this touch moves something, it does not write
      if (pref.tool === 'eraser' || e.button === 5 || (e.buttons & 32)) { rub = w.n.strokes; wipe(e); return; }
      if (w.n.strokes.length >= 20000) { stop(); return say(t('full')); }
      s = { c: pref.ink, s: Math.max(1, Math.round(SIZE[pref.size] / Math.sqrt(V.q()) * 10) / 10), p: [] }; add(e); pens(w).forEach((g) => line(g, s));
    });
    cv.addEventListener('pointermove', (e) => {
      const d = down.get(e.pointerId); if (d) { d.x = e.clientX; d.y = e.clientY; } if (two) { if (two.ids.includes(e.pointerId)) pinch(); return; }
      if (e.pointerId !== id) return; start.nx = e.clientX; start.ny = e.clientY; if (go) return go(e.clientX - start.x, e.clientY - start.y);
      const l = e.getCoalescedEvents ? e.getCoalescedEvents() : [], all = l.length ? l : [e]; if (rub) return all.forEach(wipe); if (!s) return; const from = s.p.length; all.forEach((x) => add(x)); if (s.p.length > from) pens(w).forEach((g) => line(g, s, Math.max(3, from)));
    });
    const end = (e, cancel) => {
      down.delete(e.pointerId); if (two) { if (!two.ids.includes(e.pointerId)) return; two = null; remember(w); return; }
      if (e.pointerId !== id) return; const d = s, l = rub, moved = go; if (d && !cancel) add(e, true); stop(); if (moved) return remember(w);
      if (l) { if (l.length !== w.n.strokes.length) commit(w, l); return; } if (!d) return; if (cancel && type === 'touch') return paint(w); commit(w, w.n.strokes.concat(d), d); if (V.done) V.done(d);
    };
    cv.addEventListener('pointerup', (e) => end(e)); cv.addEventListener('pointercancel', (e) => end(e, true));
    ['touchstart', 'touchmove'].forEach((k) => cv.addEventListener(k, (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false })); cv.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  function inkNote(w) {
    ink(w.cv, { note: true, w: () => w, q: () => w.z, at: (e, r) => [(e.clientX - r.left) / (w.k * w.z) + w.px, (e.clientY - r.top) / (w.k * w.z) + w.py],
      hold(e, r) {
        if (pref.tool === 'hand') { const x = w.px, y = w.py, q = w.k * w.z; return (dx, dy) => look(w, w.z, x - dx / q, y - dy / q); }
        if (mag.w !== w) return null; const [X, Y] = this.at(e, r), [tw, th] = area(); if (X < mag.x || X > mag.x + tw || Y < mag.y || Y > mag.y + th) aim(X - tw / 2, Y - th / 2);        // the magnified window is open: the note is the map, a touch moves the area
        const x = mag.x, y = mag.y, q = w.k * w.z; mag.home = mag.x; return (dx, dy) => { aim(x + dx / q, y + dy / q, true); mag.home = mag.x; };
      } });
    w.cv.addEventListener('wheel', (e) => { if (!e.ctrlKey) return; e.preventDefault(); const r = w.cv.getBoundingClientRect(), q = w.k * w.z; zoom(w, w.z * Math.exp(-e.deltaY / 300), w.px + (e.clientX - r.left) / q, w.py + (e.clientY - r.top) / q); }, { passive: false });
  }

  /* ───────── Magnified writing window: a small area of the note, large at the bottom of the screen ───────── */
  const mag = { w: null, x: 0, y: 0, home: 0, W: 0, H: 0, Q: 3, d: 1, hot: null, timer: 0, anim: 0, box: el('section', 'bn-mag', { 'aria-label': t('mag') }) }; mag.box.hidden = true;
  mag.tools = el('div', 'bn-magbar', { role: 'toolbar' }); mag.paper = el('div', 'bn-magpaper'); mag.txt = el('div', 'bn-magtext', { 'aria-hidden': 'true' }); mag.edge = el('div', 'bn-magedge'); mag.cv = el('canvas', '', { role: 'img', 'aria-label': t('mag') }); mag.paper.append(mag.edge, mag.txt, mag.cv); mag.box.append(mag.tools, mag.paper);
  const back = () => (pref.rtl === null ? lang() === 'ar' : pref.rtl), area = () => [mag.W / mag.Q, mag.H / mag.Q], calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scaleFor = (m) => Math.max(m, mag.W / (mag.w.n.w * 0.75));                                                               // the area is never wider than three quarters of the note
  const penMag = () => { const g = mag.cv.getContext('2d'), q = mag.Q * mag.d; g.setTransform(q, 0, 0, q, -mag.x * q, -mag.y * q); return g; };
  function paintMag() { const [a, b] = area(); draw(penMag(), mag.w.n.strokes, mag.x, mag.y, a, b); mag.txt.style.transform = `scale(${mag.Q}) translate(${-mag.x}px, ${-mag.y}px)`; }
  function frame() { const w = mag.w; if (!w) return; const q = w.k * w.z, [a, b] = area(); Object.assign(w.frame.style, { width: a * q + 'px', height: b * q + 'px', transform: `translate(${(mag.x - w.px) * q}px, ${(mag.y - w.py) * q}px)` }); }
  /* Sizes: about a quarter of a telephone held upright, a little more when it lies on its side. */
  function layout() {
    const w = mag.w, H = innerHeight; mag.W = Math.min(room(), 860); mag.H = Math.round(H < 520 ? Math.max(104, H * 0.38) : Math.max(140, Math.min(250, H * 0.27))); mag.d = Math.min(2, window.devicePixelRatio || 1); mag.Q = scaleFor(real(pref.mz, 2, 7, 3));
    mag.paper.style.width = mag.W + 'px'; mag.paper.style.height = mag.H + 'px'; const a = Math.round(mag.W * mag.d), b = Math.round(mag.H * mag.d); if (mag.cv.width !== a || mag.cv.height !== b) { mag.cv.width = a; mag.cv.height = b; }
    mag.box.className = `bn-mag is-${w.n.color}${back() ? ' is-back' : ''}${pref.auto ? ' is-auto' : ''}${pref.tool === 'hand' ? ' is-hand' : ''}`; mag.txt.style.width = w.n.w + 'px'; mag.txt.textContent = w.n.text; document.documentElement.style.setProperty('--bn-mag', mag.box.offsetHeight + 'px'); aim(mag.x, mag.y);
  }
  /* Puts the area at x, y of the note, inside the paper, and keeps it visible when the note is zoomed. */
  function aim(x, y, soon) {
    const w = mag.w, n = w.n, [a, b] = area(); mag.x = Math.max(0, Math.min(n.w - a, x)); mag.y = Math.max(0, Math.min(Math.max(0, n.h - b), y));
    if (w.z > 1) { const W = n.w / w.z, H = n.h / w.z, px = a > W ? mag.x : Math.max(mag.x + a - W, Math.min(mag.x, w.px)), py = b > H ? mag.y : Math.max(mag.y + b - H, Math.min(mag.y, w.py)); if (px !== w.px || py !== w.py) look(w, w.z, px, py, !soon); }
    if (soon) { if (!mag.due) mag.due = requestAnimationFrame(() => { mag.due = 0; if (mag.w) { paintMag(); frame(); } }); } else { paintMag(); frame(); }
  }
  function slide(x, y) {
    settleMag(); const w = mag.w, [a] = area(), X = Math.max(0, Math.min(w.n.w - a, x)), x0 = mag.x, y0 = mag.y, t0 = performance.now(), done = () => { mag.anim = 0; mag.goal = null; aim(X, y); remember(w); reveal(); }; if (calm()) return done();
    mag.goal = done; const run = (now) => { if (!mag.w) return; const k = Math.min(1, (now - t0) / 170), e = 1 - (1 - k) ** 3; if (k === 1) return done(); aim(x0 + (X - x0) * e, y0 + (y - y0) * e); mag.anim = requestAnimationFrame(run); }; mag.anim = requestAnimationFrame(run);
  }
  function settleMag() { clearTimeout(mag.timer); if (mag.goal) { cancelAnimationFrame(mag.anim); mag.goal(); } }
  function nextLine() {
    settleMag(); mag.hot = null; const w = mag.w, n = w.n, [, b] = area(), y = mag.y + b * 0.8; if (y + b > n.h && n.h < 1600) { n.h = Math.min(1600, Math.ceil(y + b)); changed(n); fit(w); } slide(mag.home, Math.min(y, Math.max(0, n.h - b)));
  }
  const sideways = (d) => { settleMag(); mag.hot = null; const [a] = area(); slide(mag.x + d * a * 0.5, mag.y); };
  /* The student wrote in the last quarter: after a short pause the paper moves on, and at the end of the line it goes to the next one. */
  function wrote(s) {
    const b = bounds(s), [a] = area(), far = back() ? mag.x + a - b[0] : b[2] - mag.x; if (pref.auto && far > a * 0.76) mag.hot = back() ? Math.min(mag.hot === null ? 1e9 : mag.hot, b[0]) : Math.max(mag.hot === null ? -1e9 : mag.hot, b[2]); if (mag.hot === null || !pref.auto) return;
    clearTimeout(mag.timer); mag.timer = setTimeout(() => { if (!mag.w || mag.hot === null) return; const e = mag.hot, W = mag.w.n.w, X = Math.max(0, Math.min(W - a, back() ? e - a * 0.8 : e - a * 0.2)); mag.hot = null; if (Math.abs(X - mag.x) < a * 0.08) nextLine(); else slide(X, mag.y); }, 480);
  }
  ink(mag.cv, { soft: true, w: () => mag.w, q: () => mag.Q, at: (e, r) => [(e.clientX - r.left) / mag.Q + mag.x, (e.clientY - r.top) / mag.Q + mag.y], first: settleMag, done: wrote,
    hold() { if (pref.tool !== 'hand') return null; const x = mag.x, y = mag.y; return (dx, dy) => { aim(x - dx / mag.Q, y - dy / mag.Q, true); mag.home = mag.x; }; } });
  function barMag() {
    const w = mag.w, sp = (n) => el('span', n), tool = (k) => { const b = button('bn-i', svg(k), t(k), () => choose(k, w)); b.setAttribute('aria-pressed', String(pref.tool === k)); return b; }, sw = (k, on, act) => { const b = button(`bn-i bn-${k}`, svg(k), t(k), () => { act(); keepPref(); layout(); barMag(); }); b.setAttribute('aria-pressed', String(on)); return b; };
    const size = (d) => { let m = real(pref.mz, 2, 7, 3); const now = scaleFor(m); do m += d; while (m > 2 && m < 7 && scaleFor(m) === now); m = real(m, 2, 7, 3); return { m, same: scaleFor(m) === now }; }, scale = (d) => { const x = size(d), b = button('bn-i', svg(d < 0 ? 'min' : 'zin'), t(d < 0 ? 'zout' : 'zin'), () => { settleMag(); const [a, h] = area(), cx = mag.x + a / 2, cy = mag.y + h / 2; pref.mz = x.m; keepPref(); mag.Q = scaleFor(x.m); const [c, g] = area(); mag.x = cx - c / 2; mag.y = cy - g / 2; layout(); barMag(); remember(w); }); b.disabled = x.same; return b; };
    const undo = button('bn-i', svg('undo'), t('undo'), () => step(w, 'past', 'future')); undo.disabled = !w.past.length; const f = mag.tools.contains(document.activeElement) ? document.activeElement.getAttribute('aria-label') : '';
    mag.tools.replaceChildren(tool('pen'), tool('eraser'), undo, sp('bn-sp'), scale(-1), scale(1), sp('bn-sp'), button('bn-i', svg('left'), t('left'), () => sideways(-1)), button('bn-i', svg('right'), t('right'), () => sideways(1)), button('bn-i bn-nl', svg('nl'), t('nl'), nextLine), sw('auto', pref.auto, () => { pref.auto = !pref.auto; mag.hot = null; clearTimeout(mag.timer); }), ...(lang() === 'ar' ? [sw('dir', back(), () => { pref.rtl = !back(); })] : []), sp('bn-sp'), button('bn-i', svg('close'), t('close'), () => closeMag(true)));
    mag.box.classList.toggle('is-hand', pref.tool === 'hand'); if (f) { const b = [...mag.tools.querySelectorAll('button')].find((x) => x.getAttribute('aria-label') === f); if (b && !b.disabled) b.focus({ preventScroll: true }); }
  }
  function openMag(w) {
    if (mag.w === w) return; if (mag.w) closeMag(); if (pref.tool === 'text') pref.tool = 'pen'; w.area.blur(); if (!pref.mag) { pref.mag = true; keepPref(); }
    const v = views[w.n.id] || {}, l = w.n.strokes[w.n.strokes.length - 1]; mag.w = w; mag.hot = null; mag.box.dir = lang() === 'ar' ? 'rtl' : 'ltr'; if (!mag.box.isConnected) layer.append(mag.box); mag.box.hidden = false; w.frame.hidden = false; document.documentElement.classList.add('bn-writing'); barMag();
    if (typeof v.tx === 'number') { mag.x = v.tx; mag.y = v.ty; mag.home = real(v.home, 0, 2000, 0); } else { mag.x = mag.home = back() ? 1e4 : 0; mag.y = l ? Math.max(0, bounds(l)[1] - 8) : 0; }
    layout(); if (typeof v.tx !== 'number') mag.home = mag.x; wins.forEach(bar); reveal();
  }
  /* off: the student closed it. Otherwise it comes back with the next note. */
  function closeMag(off) {
    const w = mag.w; if (!w) return; settleMag(); remember(w); mag.w = null; mag.hot = null; mag.box.hidden = true; w.frame.hidden = true; document.documentElement.classList.remove('bn-writing'); if (off) { pref.mag = false; keepPref(); } if (wins.has(w.n.id)) bar(w);
  }
  /* What the student is writing stays in sight: above the magnified window, or above the keyboard. */
  function reveal() {
    const w = mag.w || active; if (!w) return; const v = window.visualViewport, bottom = (mag.w ? innerHeight - mag.box.offsetHeight : v ? v.height : innerHeight) - 8, b = w.box.getBoundingClientRect(), f = mag.w ? w.frame.getBoundingClientRect() : { top: b.top, bottom: Math.min(b.bottom, b.top + bottom - 16) }, r = b.height <= bottom - 8 ? b : { top: f.top - 40, bottom: f.bottom + 10 };
    const by = r.top < 8 ? r.top - 8 : r.bottom > bottom ? Math.min(r.bottom - bottom, r.top - 8) : 0; if (Math.abs(by) > 1) window.scrollBy({ top: by, behavior: 'instant' });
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
    const v = views[n.id] || {}, w = { n, past: [], future: [], k: 1, d: 1, z: real(v.z, 1, ZMAX, 1), px: v.x, py: v.y }, box = w.box = el('section', `bn is-${n.color}`, { 'aria-label': t('note'), dir: lang() === 'ar' ? 'rtl' : 'ltr' });
    const head = el('header', 'bn-head', { title: t('move') }); head.innerHTML = `<span class="bn-grip">${svg('grip')}</span>`; w.zoom = el('span', 'bn-g bn-zoom'); w.out = button('bn-i', svg('min'), t('zout'), () => zoom(w, w.z / 1.5)); w.pct = button('bn-pct', '', t('zone'), () => { look(w, 1, 0, 0); remember(w); }); w.inn = button('bn-i', svg('zin'), t('zin'), () => zoom(w, w.z * 1.5)); w.zoom.append(w.out, w.pct, w.inn);
    w.nav = button('bn-i', svg('hand'), t('hand'), () => { focusOn(w); choose(pref.tool === 'hand' ? pref.last || 'pen' : 'hand', w); }); w.mg = button('bn-i bn-mg', svg('mag'), t('mag'), () => { focusOn(w); if (mag.w === w) closeMag(true); else openMag(w); });
    head.append(w.zoom, w.nav, w.mg, button('bn-i bn-min', svg('min'), t('min'), () => shut(w)));
    w.paper = el('div', 'bn-paper'); w.area = el('textarea', '', { maxlength: 20000, 'aria-label': t('text'), dir: 'auto', spellcheck: 'false' }); w.area.value = n.text; w.cv = el('canvas', '', { role: 'img', 'aria-label': t('pen') }); w.frame = el('div', 'bn-frame', { 'aria-label': t('here') }); w.frame.hidden = true; w.paper.append(w.area, w.cv, w.frame);
    w.tools = el('div', 'bn-tools', { role: 'toolbar' }); const size = button('bn-size', svg('size'), t('resize')); box.append(head, w.paper, w.tools, size); layer.append(box); wins.set(n.id, w);
    w.area.addEventListener('input', () => { n.text = w.area.value; const need = Math.ceil((w.area.scrollHeight + 4) / w.k); if (need > n.h && need < 4000) { n.h = need; fit(w); } changed(n); });
    w.area.addEventListener('focus', () => focusOn(w)); box.addEventListener('pointerdown', () => focusOn(w));
    inkNote(w); drag(head, w, (o, dx, dy) => { const a = anchorOf(n), f = a ? a.getBoundingClientRect().width / n.aw : 1; n.x = Math.max(-5000, Math.min(5000, o.x + dx / f)); n.y = Math.max(-20000, Math.min(20000, o.y + dy)); place(w); }, () => settle(w));
    drag(size, w, (o, dx, dy) => { n.w = Math.round(Math.max(200, Math.min(900, room() - 16, o.w * w.k + (box.dir === 'rtl' ? -dx : dx)) / w.k)); n.h = Math.round(Math.max(110, Math.min(1600, o.h + dy / w.k))); fit(w); }, () => settle(w));
    size.addEventListener('keydown', (e) => { const d = { ArrowRight: [20, 0], ArrowLeft: [-20, 0], ArrowDown: [0, 20], ArrowUp: [0, -20] }[e.key]; if (d) { e.preventDefault(); n.w = Math.max(200, Math.min(900, n.w + d[0])); n.h = Math.max(110, Math.min(1600, n.h + d[1])); fit(w); changed(n); } });
    if (!n.open) { n.open = true; if (!S.empty(n)) save(n); } fit(w); if (focus) { focusOn(w); w.box.classList.add('is-new'); const r = w.box.getBoundingClientRect(); if (pref.mag && pref.tool !== 'text') openMag(w); else if (r.bottom > innerHeight || r.top < 0) w.box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } bar(w); marks();
  }
  function shut(w, quiet) {
    const n = w.n; if (mag.w === w) closeMag(); wins.delete(n.id); if (active === w) active = null; w.box.remove();
    if (!quiet) { n.open = false; if (S.empty(n)) { clearTimeout(n.timer); notes.delete(n.id); S.remove(n.id).catch(() => {}); } else save(n, true); marks(); const m = document.querySelector(`.bn-mark[data-id="${n.id}"]`); if (m) m.focus({ preventScroll: true }); } else if (S.empty(n)) { notes.delete(n.id); S.remove(n.id).catch(() => {}); } else if (n.timer) save(n, true);
  }
  function focusOn(w) { if (active === w) return; const o = active; active = w; if (o) { o.box.classList.remove('is-on'); bar(o); } w.box.classList.add('is-on'); layer.append(w.box); bar(w); if (mag.w && mag.w !== w) openMag(w); }
  function kill(w) { const n = w.n; if (mag.w === w) closeMag(); clearTimeout(n.timer); n.timer = 0; wins.delete(n.id); if (active === w) active = null; w.box.remove(); notes.delete(n.id); S.remove(n.id).catch(lost); marks(); if (!S.empty(n)) say(t('deld'), () => { notes.set(n.id, n); S.put(S.clean(n)).catch(lost); show(n, true); }, t('back')); }
  const keepPref = () => S.set('pen', { penOnly: pref.penOnly, finger: pref.finger, tool: pref.tool, ink: pref.ink, size: pref.size, mag: pref.mag, mz: pref.mz, auto: pref.auto, rtl: pref.rtl }).catch(() => {});
  function choose(k, w) { if (k !== 'hand') pref.last = k; pref.tool = k; keepPref(); if (k === 'text' && mag.w) closeMag(); wins.forEach(bar); if (k === 'text') w.area.focus({ preventScroll: true }); else { w.area.blur(); if (pref.mag && !mag.w && k !== 'hand') openMag(w); } }
  function bar(w) {
    const on = active === w; w.box.classList.toggle('is-text', pref.tool === 'text'); w.box.classList.toggle('is-hand', pref.tool === 'hand'); w.nav.setAttribute('aria-pressed', String(pref.tool === 'hand')); w.mg.setAttribute('aria-pressed', String(mag.w === w)); if (mag.w === w) barMag(); if (!on) { w.tools.replaceChildren(); return; }
    const set = (o) => () => { Object.assign(pref, o); keepPref(); wins.forEach(bar); }, tool = (k) => { const b = button('bn-i', svg(k), t(k), () => choose(k, w)); b.setAttribute('aria-pressed', String(pref.tool === k)); return b; }, group = (...l) => { const g = el('span', 'bn-g'); g.append(...l); return g; };
    const parts = [group(tool('pen'), tool('eraser'), tool('text'))];
    if (pref.tool === 'pen') parts.push(group(...INK.map((c, i) => { const b = button('bn-ink', '', t('ink', T[lang()].inks[i]), set({ ink: i })); b.style.setProperty('--i', c); b.setAttribute('aria-pressed', String(pref.ink === i)); return b; })), group(...SIZE.map((s, i) => { const b = button('bn-dot', '', t('size', i + 1), set({ size: i })); b.style.setProperty('--s', s + 3 + 'px'); b.setAttribute('aria-pressed', String(pref.size === i)); return b; })));
    if (pref.tool !== 'text' && pref.tool !== 'hand') { const u = button('bn-i', svg('undo'), t('undo'), () => step(w, 'past', 'future')), r = button('bn-i', svg('redo'), t('redo'), () => step(w, 'future', 'past')); u.disabled = !w.past.length; r.disabled = !w.future.length; const g = group(u, r); if (pref.penOnly || pref.finger) { const f = button('bn-i', svg('finger'), t('finger'), () => { pref.penOnly = !pref.penOnly; pref.finger = !pref.penOnly; keepPref(); wins.forEach(bar); }); f.setAttribute('aria-pressed', String(!pref.penOnly)); g.append(f); } parts.push(g); }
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
    const l = await S.all(), m = await S.get('pen').catch(() => null); if (first) { if (m) Object.assign(pref, m); if (pref.tool === 'hand') pref.tool = 'pen'; const v = await S.get('views').catch(() => null); if (v && typeof v === 'object') views = v; }
    const next = new Map(); l.map(S.clean).filter(Boolean).forEach((n) => { const o = notes.get(n.id), w = wins.get(n.id); if (o && (o.timer || o.mod >= n.mod)) return next.set(n.id, o); next.set(n.id, n); if (w) shut(w, true); }); wins.forEach((w) => { if (!next.has(w.n.id)) { if (S.empty(w.n)) next.set(w.n.id, w.n); else shut(w, true); } }); notes = next; ready = true; refresh();
  }
  document.body.append(layer, toast);
  try { wish = sessionStorage.getItem('bp.note'); sessionStorage.removeItem('bp.note'); } catch (e) { /* blocked */ }
  new MutationObserver((l) => { if (!l.every(ours)) soon(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'hidden'] });
  const follow = () => { if (wins.size && !follow.r) follow.r = requestAnimationFrame(() => { follow.r = 0; wins.forEach(place); }); };
  document.addEventListener('scroll', (e) => { if (e.target !== document) follow(); }, true); addEventListener('resize', () => { wins.forEach(fit); if (mag.w) reveal(); });
  /* The keyboard must not hide the note where the student types. */
  if (window.visualViewport) visualViewport.addEventListener('resize', () => { if (active && document.activeElement === active.area) reveal(); }); if (window.ResizeObserver) new ResizeObserver(follow).observe(document.body);
  const rest = () => { flush(); keepViews(); }; addEventListener('pagehide', rest); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') rest(); });
  document.addEventListener('pointerdown', (e) => { if (active && !mag.w && !layer.contains(e.target) && !e.target.closest('.bn-bar, .bn-fbar')) { const w = active; active = null; w.box.classList.remove('is-on'); bar(w); } });
  document.addEventListener('keydown', (e) => { if (!active || !(active.box.contains(document.activeElement) || mag.box.contains(document.activeElement))) return; if (e.key === 'Escape') { e.stopPropagation(); if (mag.w) closeMag(true); else shut(active); } else if ((e.ctrlKey || e.metaKey) && document.activeElement !== active.area && e.key.toLowerCase() === 'z') { e.preventDefault(); step(active, e.shiftKey ? 'future' : 'past', e.shiftKey ? 'past' : 'future'); } });
  S.onChange(() => load());
  load(true).catch(() => { /* private window without a database: the lessons work without notes */ });
  /* For the notes screen (app/notes-page.js) and the back button of Android. */
  window.BP_NOTES = { INK, back() { if (mag.w) { closeMag(true); return true; } if (!active) return false; shut(active); return true; }, reload: () => load(), flush,
    draw(cv, n, width) { const k = Math.min(1, width / n.w), d = Math.min(2, window.devicePixelRatio || 1); cv.width = n.w * k * d; cv.height = n.h * k * d; cv.style.width = n.w * k + 'px'; const g = cv.getContext('2d'); g.setTransform(k * d, 0, 0, k * d, 0, 0); n.strokes.forEach((s) => trace(g, s)); return k; } };
})();
