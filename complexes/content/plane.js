/* Les nombres complexes · figures of the complex plane, computed from numbers (nothing is drawn by hand). */
(function (root) {
  'use strict';
  /* A figure of the complex plane, drawn from numbers. o = { box: [xmin, xmax, ymin, ymax], pts: [{ x, y, n, c, dx, dy }], seg: [{ p: [x1, y1, x2, y2], c, d }],
     circ: [{ x, y, r, c, d, f }] } (d: dashed, f: filled). Same unit on both axes. Used by the figures of the lesson (S.fig) and by the experiments (learn/sim.js). */
  function plane(o, W) {
    const [a, b, c, d] = o.box, m = 26, u = (W - 2 * m) / (b - a), H = u * (d - c) + 2 * m, X = (v) => (m + (v - a) * u).toFixed(1), Y = (v) => (m + (d - v) * u).toFixed(1), st = b - a > 14 ? 2 : 1; let g = '';
    for (let v = Math.ceil(a / st) * st; v <= b; v += st) g += `<line class="${v ? 'pl-grid' : 'pl-axis'}" x1="${X(v)}" x2="${X(v)}" y1="${Y(c)}" y2="${Y(d)}"/>${v ? `<text class="tk" x="${X(v)}" y="${Number(Y(0)) + 14}" text-anchor="middle">${v}</text>` : ''}`;
    for (let v = Math.ceil(c / st) * st; v <= d; v += st) g += `<line class="${v ? 'pl-grid' : 'pl-axis'}" x1="${X(a)}" x2="${X(b)}" y1="${Y(v)}" y2="${Y(v)}"/>${v ? `<text class="tk" x="${Number(X(0)) - 5}" y="${Number(Y(v)) + 4}" text-anchor="end">${v}</text>` : ''}`;
    g += `<text class="tk" x="${Number(X(0)) - 5}" y="${Number(Y(0)) + 14}" text-anchor="end">O</text><text class="ax" x="${W - 4}" y="${Number(Y(0)) - 7}" text-anchor="end">Re</text><text class="ax" x="${Number(X(0)) + 7}" y="13">Im</text>`;
    (o.circ || []).forEach((k) => { g += `<circle class="pl c${k.c || 0}${k.d ? ' d' : ''}${k.f ? ' f' : ''}" cx="${X(k.x)}" cy="${Y(k.y)}" r="${(k.r * u).toFixed(1)}"/>`; });
    (o.seg || []).forEach((k) => { g += `<line class="pl c${k.c || 0}${k.d ? ' d' : ''}" x1="${X(k.p[0])}" y1="${Y(k.p[1])}" x2="${X(k.p[2])}" y2="${Y(k.p[3])}"/>`; });
    (o.pts || []).forEach((k) => { g += `<circle class="pd c${k.c || 0}" r="5" cx="${X(k.x)}" cy="${Y(k.y)}"/><text class="pt" x="${Number(X(k.x)) + (k.dx === undefined ? 8 : k.dx)}" y="${Number(Y(k.y)) + (k.dy === undefined ? -8 : k.dy)}">${k.n}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" width="${W}" height="${H.toFixed(0)}" aria-hidden="true" direction="ltr">${g}</svg>`;
  }
  root.BP_PLANE = plane;
  const S = root.SUITES;
  const FIG = {
    conj: { box: [-1, 5, -3, 3], seg: [{ p: [0, 0, 3, 2] }, { p: [0, 0, 3, -2], c: 1 }, { p: [3, 2, 3, -2], c: 2, d: 1 }], pts: [{ x: 3, y: 2, n: 'M(z)' }, { x: 3, y: -2, n: "M'(z̄)", c: 1, dy: 18 }] },
    module: { box: [-1, 5, -1, 4], seg: [{ p: [0, 0, 4, 3] }, { p: [4, 0, 4, 3], c: 2, d: 1 }, { p: [0, 3, 4, 3], c: 2, d: 1 }], pts: [{ x: 4, y: 3, n: 'M(z)', dx: -20 }, { x: 4, y: 0, n: 'x', c: 2, dy: -8 }, { x: 0, y: 3, n: 'y', c: 2 }] },
    vecteur: { box: [-2, 6, -1, 5], seg: [{ p: [1, 1, 5, 3] }, { p: [0, 0, 4, 2], c: 1, d: 1 }], pts: [{ x: 1, y: 1, n: 'A', dx: -16 }, { x: 5, y: 3, n: 'B' }, { x: 3, y: 2, n: 'I', c: 2 }, { x: 4, y: 2, n: 'N', c: 1, dy: 18 }] },
    aligne: { box: [-2, 6, -1, 6], seg: [{ p: [-1.5, -0.5, 5, 6] }], pts: [{ x: 0, y: 1, n: 'A', dx: 10, dy: 14 }, { x: 2, y: 3, n: 'B', dx: 10, dy: 14 }, { x: 4, y: 5, n: 'C', dx: 10, dy: 14 }] },
    cercle: { box: [-3, 5, -2, 5], circ: [{ x: 1, y: 1.5, r: 3, f: 1 }], seg: [{ p: [1, 1.5, 3.4, 3.3], c: 1 }], pts: [{ x: 1, y: 1.5, n: 'A(a)', c: 1, dx: -12, dy: 20 }, { x: 3.4, y: 3.3, n: 'M(z)' }] },
    mediatrice: { box: [-3, 5, -2, 4], seg: [{ p: [-1, 0, 3, 2], c: 2 }, { p: [2.5, -2, -0.5, 4] }, { p: [0, 3, -1, 0], c: 1, d: 1 }, { p: [0, 3, 3, 2], c: 1, d: 1 }], pts: [{ x: -1, y: 0, n: 'A(a)', c: 2, dx: -36 }, { x: 3, y: 2, n: 'B(b)', c: 2 }, { x: 0, y: 3, n: 'M(z)', dx: -48 }] }
  };
  S.figures = FIG;
  S.fig = (k, caption) => `<figure class="cx-fig" dir="ltr">${plane(FIG[k], 430)}<figcaption dir="auto">${caption}</figcaption></figure>`;
})(typeof window !== 'undefined' ? window : globalThis);
