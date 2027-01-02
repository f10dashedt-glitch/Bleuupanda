/* BleuPanda Qn · one page of the Mushaf, on screen or on a picture for the PDF. Lines are those of the printed Mushaf. */
(function (root) {
  'use strict';
  const RATIO = 1.6, TEXT = 0.895, TOP = 0.07, STEP = 0.0955, FONT = { warsh: 0.0525, hafs: 0.0535 }, AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const head = (q, p) => { const a = q.pages[p].from; return ['سورة ' + q.surahs[q.ayat[a].s].ar, 'الجزء ' + AR(q.juzOf(a) + 1)]; };
  /* Pages 1 and 2 have 8 lines, in the middle of the page. */
  const first = (q, p) => (q.pages[p].lines.length === 8 ? 0.36 : TOP + 0.022);
  function make(q, p, W) {
    const P = q.pages[p], e = el('div', 'pg ' + q.r + (p % 2 ? ' pg-l' : ' pg-r')); e.style.cssText = `width:${W}px;height:${W * RATIO}px;--u:${W / 100}px;--f:${W * FONT[q.r]}px`; e.dataset.p = p; e.lang = 'ar'; e.dir = 'rtl';
    const [s, j] = head(q, p), h = el('div', 'pg-head'); h.append(el('span', '', s), el('span', '', j)); e.append(h);
    const body = el('div', 'pg-body'); body.style.top = first(q, p) * W + 'px';
    P.lines.forEach((l) => {
      const d = el('div', 'ln ln-' + l.k); d.style.height = STEP * W + 'px';
      if (l.k === 't') { const t = el('span', 'ln-in'); l.w.forEach((w, i) => { if (i) t.append(' '); const x = el('span', 'w', w.t); x.dataset.a = w.a; if (w.t.includes('\u06dd')) x.classList.add('w-end'); t.append(x); }); d.append(t); } else { const t = el('span', 'ln-in', l.t); d.append(t); if (l.k === 's') d.dataset.s = l.s; }
      body.append(d);
    });
    e.append(body, el('div', 'pg-no', AR(p + 1))); return e;
  }
  /* Each line fills the width, as printed: the spaces grow, or a long line is drawn a little smaller and narrower. Short last lines stay in the middle. */
  function fit(e) {
    const max = e.offsetWidth * TEXT, lines = [...e.querySelectorAll('.ln-t')].map((d) => { const t = d.firstChild; t.style.cssText = ''; return [d, t, t.offsetWidth, t.textContent.split(/[ \u00a0]/).length - 1]; });
    lines.forEach(([, t, w, gaps]) => { if (w > max) { const s = Math.sqrt(max / w); t.style.transform = `scale(${s * s}, ${s})`; } else if (gaps && w > max * 0.74) t.style.wordSpacing = (max - w) / gaps + 'px'; });
  }
  /* The same page on a canvas. */
  function draw(c, q, p, W, marks, colors) {
    c.fillStyle = '#fffdf6'; c.fillRect(0, 0, W, W * RATIO); c.direction = 'rtl'; c.textBaseline = 'alphabetic'; const P = q.pages[p], F = `QN-${q.r}`, max = W * TEXT, [s, j] = head(q, p);
    c.fillStyle = '#6b5a33'; c.font = `${W * 0.03}px "Noto Naskh Arabic","Segoe UI",sans-serif`; c.textAlign = 'right'; c.fillText(s, W * 0.945, W * 0.06); c.textAlign = 'left'; c.fillText(j, W * 0.055, W * 0.06); c.textAlign = 'center'; c.fillText(AR(p + 1), W / 2, W * (RATIO - 0.025));
    P.lines.forEach((l, i) => {
      const y = (first(q, p) + STEP * i) * W, mid = y + STEP * W * 0.66; c.fillStyle = '#1d1a12'; c.font = `${W * FONT[q.r] * (l.k === 's' ? 0.9 : 1)}px "${F}"`; c.textAlign = 'center';
      if (l.k === 's') { c.strokeStyle = '#b08d3c'; c.lineWidth = W * 0.002; c.strokeRect(W * 0.06, y + STEP * W * 0.1, W * 0.88, STEP * W * 0.8); }
      if (l.k !== 't') { c.fillText(l.t, W / 2, mid); return; }
      const ws = l.w.map((w) => w.t), all = ws.join(' '), w = c.measureText(all).width, full = w > max * 0.74, sx = w > max ? Math.sqrt(max / w) : 1, gap = c.measureText(' ').width + (full && w < max && ws.length > 1 ? (max - w) / (ws.length - 1) : 0);
      c.save(); c.translate(W / 2 + (full ? max : w) / 2, 0); c.scale(sx * sx, sx); c.textAlign = 'right'; let x = 0;
      l.w.forEach((t) => { const n = c.measureText(t.t).width, m = marks(t.a); if (m !== undefined) { c.fillStyle = colors[m] + '66'; c.fillRect(x - n - gap / 2, (y + STEP * W * 0.12) / sx, n + gap, STEP * W * 0.8 / sx); c.fillStyle = '#1d1a12'; } c.fillText(t.t, x, mid / sx); x -= n + gap; }); c.restore();
    });
  }
  root.QN_PAGE = { RATIO, TEXT, STEP, AR, make, fit, draw, el };
})(window);
