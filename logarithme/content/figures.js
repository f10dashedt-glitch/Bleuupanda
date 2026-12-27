/* Logarithme et exponentielle · curves computed from the functions themselves (nothing is drawn by hand).
   FIG[name] = { box: [xmin, xmax, ymin, ymax], cv: [{ f, a, b, c, n, at }], seg: [{ p: [x1, y1, x2, y2], c }] (dashed), pts: [{ x, y, n, dx, dy }] } */
(function (S) {
  function plot(o, W) {
    const [a, b, c, d] = o.box, m = 24, u = (W - 2 * m) / (b - a), H = Math.round(u * (d - c) + 2 * m), X = (v) => m + (v - a) * u, Y = (v) => m + (d - v) * u, r = (v) => v.toFixed(1); let g = '';
    for (let v = Math.ceil(a); v <= b; v++) g += `<line class="${v ? 'pl-grid' : 'pl-axis'}" x1="${r(X(v))}" x2="${r(X(v))}" y1="${r(Y(c))}" y2="${r(Y(d))}"/>${v ? `<text class="tk" x="${r(X(v))}" y="${r(Y(0) + 14)}" text-anchor="middle">${v}</text>` : ''}`;
    for (let v = Math.ceil(c); v <= d; v++) g += `<line class="${v ? 'pl-grid' : 'pl-axis'}" x1="${r(X(a))}" x2="${r(X(b))}" y1="${r(Y(v))}" y2="${r(Y(v))}"/>${v ? `<text class="tk" x="${r(X(0) - 5)}" y="${r(Y(v) + 4)}" text-anchor="end">${v}</text>` : ''}`;
    (o.seg || []).forEach((k) => { g += `<line class="pl c${k.c || 0} d" x1="${r(X(k.p[0]))}" y1="${r(Y(k.p[1]))}" x2="${r(X(k.p[2]))}" y2="${r(Y(k.p[3]))}"/>`; });
    o.cv.forEach((k) => {
      let p = '', pen = false;
      for (let i = 0; i <= 400; i++) { const x = k.a + (k.b - k.a) * i / 400, y = k.f(x), on = y >= c && y <= d; if (on) p += `${pen ? 'L' : 'M'}${r(X(x))} ${r(Y(y))}`; pen = on; }
      g += `<path class="pl c${k.c || 0}" fill="none" style="fill:none" d="${p}"/><text class="pt" x="${r(X(k.at[0]))}" y="${r(Y(k.at[1]))}">${k.n}</text>`;
    });
    (o.pts || []).forEach((k) => { g += `<circle class="pd c2" r="4.5" cx="${r(X(k.x))}" cy="${r(Y(k.y))}"/><text class="pt" x="${r(X(k.x) + (k.dx || 8))}" y="${r(Y(k.y) + (k.dy || -8))}">${k.n}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" direction="ltr">${g}</svg>`;
  }
  const E = Math.E, ln = Math.log, exp = Math.exp;
  const FIG = {
    ln: { box: [-1, 7, -3, 3], cv: [{ f: ln, a: 0.01, b: 7, n: 'y = ln x', at: [4.9, 2.1] }], seg: [{ p: [E, 0, E, 1], c: 2 }, { p: [0, 1, E, 1], c: 2 }], pts: [{ x: 1, y: 0, n: '1', dx: 5, dy: -10 }, { x: E, y: 1, n: '(e ; 1)' }] },
    miroir: { box: [-3, 5, -3, 5], cv: [{ f: exp, a: -3, b: 2, c: 1, n: 'y = eˣ', at: [1.75, 4.4] }, { f: ln, a: 0.01, b: 5, n: 'y = ln x', at: [3.4, 0.75] }], seg: [{ p: [-3, -3, 5, 5], c: 2 }], pts: [{ x: 0, y: 1, n: '(0 ; 1)', dx: -52 }, { x: 1, y: 0, n: '(1 ; 0)', dx: 6, dy: 18 }] },
    exp: { box: [-4, 3, -1, 5], cv: [{ f: exp, a: -4, b: 2, c: 1, n: 'y = eˣ', at: [1.75, 4.5] }], pts: [{ x: 0, y: 1, n: '1', dx: -14 }, { x: 1, y: E, n: '(1 ; e)' }] },
    tangente: { box: [-3, 3, -1, 5], cv: [{ f: exp, a: -3, b: 2, c: 1, n: 'y = eˣ', at: [1.7, 4.5] }, { f: (x) => 1 + x, a: -3, b: 3, n: 'y = 1 + x', at: [1.7, 2.35] }], pts: [{ x: 0, y: 1, n: '1', dx: -14 }] }
  };
  S.figures = FIG;
  S.fig = (k, caption) => `<figure class="cx-fig" dir="ltr">${plot(FIG[k], 430)}<figcaption dir="auto">${caption}</figcaption></figure>`;
})(window.SUITES);
