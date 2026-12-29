/* Circuit RLC · figures: circuits drawn with standard symbols, and curves computed from the equations (no photo is reproduced).
   S.rlc(U, R, L, C) gives the exact free response: { u(t), i(t) } for u(0) = U and i(0) = 0, in the three regimes. Also used by explore.js. */
(function (S) {
  function rlc(U, R, L, C) {
    const l = R / (2 * L), w2 = 1 / (L * C) - l * l, e = Math.exp;
    if (Math.abs(w2) * L * C < 1e-9) return { u: (t) => U * e(-l * t) * (1 + l * t), i: (t) => -C * U * l * l * t * e(-l * t) };
    if (w2 > 0) { const w = Math.sqrt(w2); return { u: (t) => U * e(-l * t) * (Math.cos(w * t) + l / w * Math.sin(w * t)), i: (t) => -C * U * e(-l * t) * Math.sin(w * t) / (L * C * w) }; }
    const w = Math.sqrt(-w2), a = -l + w, b = -l - w;
    return { u: (t) => U * (a * e(b * t) - b * e(a * t)) / (a - b), i: (t) => C * U * a * b * (e(b * t) - e(a * t)) / (a - b) };
  }
  S.rlc = rlc;

  /* Curves with two scales. o = { x: [min, max, step, label], y: [min, max, step, label], cv: [{ f, c, n }], seg: [[x1, y1, x2, y2]] (dashed) } */
  function plot(o) {
    const W = 430, H = 230, l = 44, r = 14, t = 20, b = 34, [x0, x1, xs, xn] = o.x, [y0, y1, ys, yn] = o.y, X = (v) => l + (v - x0) / (x1 - x0) * (W - l - r), Y = (v) => t + (y1 - v) / (y1 - y0) * (H - t - b), f1 = (v) => v.toFixed(1), num = (v) => String(Number(v.toFixed(3))).replace('.', ',').replace('-', '−');
    let g = '';
    for (let v = x0; v <= x1 + 1e-9; v += xs) g += `<line class="${Math.abs(v) < 1e-9 ? 'pl-axis' : 'pl-grid'}" x1="${f1(X(v))}" x2="${f1(X(v))}" y1="${t}" y2="${H - b}"/><text class="tk" x="${f1(X(v))}" y="${H - b + 15}" text-anchor="${v > x1 - xs / 2 ? 'end' : 'middle'}">${num(v)}</text>`;
    for (let v = y0; v <= y1 + 1e-9; v += ys) g += `<line class="${Math.abs(v) < 1e-9 ? 'pl-axis' : 'pl-grid'}" x1="${l}" x2="${W - r}" y1="${f1(Y(v))}" y2="${f1(Y(v))}"/><text class="tk" x="${l - 6}" y="${f1(Y(v) + 4)}" text-anchor="end">${num(v)}</text>`;
    g += `<text class="ax" x="${l + 4}" y="13">${yn}</text><text class="ax" x="${W - r}" y="${H - 4}" text-anchor="end">${xn}</text>`;
    (o.seg || []).forEach((k) => { g += `<line class="pl c2 d" x1="${f1(X(k[0]))}" y1="${f1(Y(k[1]))}" x2="${f1(X(k[2]))}" y2="${f1(Y(k[3]))}"/>`; });
    o.cv.forEach((k) => { let d = ''; for (let i = 0; i <= 400; i++) { const v = x0 + (x1 - x0) * i / 400; d += `${i ? 'L' : 'M'}${f1(X(v))} ${f1(Y(k.f(v)))}`; } g += `<path class="pl c${k.c || 0}" fill="none" style="fill:none" d="${d}"/>`; });
    const names = o.cv.filter((k) => k.n); if (names.length) g += `<text class="ax" x="${W - r}" y="13" text-anchor="end">${names.map((k) => `<tspan class="lg c${k.c || 0}">${k.n}</tspan>`).join('<tspan>   </tspan>')}</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" direction="ltr">${g}</svg>`;
  }

  /* Symbols, drawn around (x, y). v: vertical. */
  const line = (...p) => `<path d="M${p.join(' ')}"/>`, txt = (x, y, s, a) => `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}">${s}</text>`;
  const cap = (x, y) => `<path class="gap" d="M${x} ${y - 6}V${y + 6}"/><path d="M${x - 16} ${y - 6}H${x + 16}M${x - 16} ${y + 6}H${x + 16}" stroke-width="3"/>`;
  const res = (x, y) => `<rect x="${x - 24}" y="${y - 9}" width="48" height="18"/>`;
  const coil = (x, y) => `<path class="gap" d="M${x} ${y - 32}V${y + 32}"/><path d="M${x} ${y - 32}${'a8 8 0 0 1 0 16'.repeat(4)}"/>`;
  const box = (g, w, h) => `<svg class="rlc-c" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" direction="ltr" style="max-width:${w}px"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${g}</g></svg>`;
  const T = (s) => s.replace(/<path class="gap"/g, '<path stroke="var(--white, #fff)" stroke-width="5"').replace(/<text /g, '<text stroke="none" fill="currentColor" font-size="15" font-weight="600" ');
  const arrow = (x, y, d) => `<path d="M${x} ${y}l${d === 'r' ? '-8 -5v10z' : d === 'l' ? '8 -5v10z' : d === 'u' ? '-5 8h10z' : '-5 -8h10z'}" fill="currentColor" stroke="none"/>`;
  const CIRC = {
    // E on the left, switch K, capacitor in the middle, coil and r' on the right
    montage: () => box(T(line(40, 40, 'H', 120) + line(40, 40, 'V', 200, 'H', 360, 'V', 40, 'H', 220) + line(170, 62, 'V', 200) + line(170, 62, 'L', 126, 42) + '<circle cx="122" cy="40" r="4" fill="currentColor"/><circle cx="218" cy="40" r="4" fill="currentColor"/><circle cx="170" cy="62" r="4" fill="currentColor"/>'
      + '<path stroke="var(--white, #fff)" stroke-width="5" d="M40 113V127"/><path d="M24 113H56" /><path d="M32 127H48" stroke-width="5"/>' + cap(170, 130) + `<rect x="266" y="31" width="48" height="18" fill="var(--white, #fff)"/>` + coil(360, 120)
      + txt(16, 125, 'E') + txt(122, 26, '(1)') + txt(218, 26, '(2)') + txt(170, 46, 'K') + txt(198, 135, 'C') + txt(290, 24, "r'") + txt(390, 125, '(L, r)', 'start')), 440, 215),
    lc: () => box(T(line(50, 40, 'H', 250, 'V', 180, 'H', 50, 'Z') + cap(50, 110) + coil(250, 110) + arrow(155, 40, 'r') + txt(150, 28, 'i') + txt(82, 116, 'C') + txt(275, 116, 'L')), 300, 200),
    entretien: () => box(T(line(50, 40, 'H', 330, 'V', 180, 'H', 50, 'Z') + cap(50, 110) + coil(330, 110) + `<rect x="166" y="31" width="48" height="18" fill="var(--white, #fff)"/>` + `<circle cx="190" cy="180" r="17" fill="var(--white, #fff)"/>` + arrow(115, 40, 'r')
      + txt(110, 28, 'i') + txt(82, 116, 'C') + txt(190, 24, "r'") + txt(358, 116, '(L, r)', 'start') + txt(190, 186, 'G') + txt(190, 150, 'u<tspan dy="3" font-size="11">g</tspan><tspan dy="-3"> = K·i</tspan>')), 410, 210)
  };
  const c2 = Math.cos, P2 = 2 * Math.PI, w = (R) => { const k = rlc(6, R, 1, 1e-6); return (t) => k.u(t / 1000); };
  const damp = rlc(6, 10, 0.1, 1e-5), En = (t) => { const s = t / 1000; return [0.5e-5 * damp.u(s) ** 2 * 1000, 0.05 * damp.i(s) ** 2 * 1000]; };
  const FIG = {
    regimes: () => plot({ x: [0, 25, 5, 't (ms)'], y: [-6, 6, 3, 'u_C (V)'.replace('_C', 'c')], cv: [{ f: w(0), n: 'R = 0' }, { f: w(250), c: 1, n: 'R = 250 Ω' }, { f: w(6000), c: 2, n: 'R = 6 kΩ' }] }),
    uc: () => plot({ x: [0, 4, 1, 't (ms)'], y: [-6, 6, 3, 'uc (V)'], cv: [{ f: (t) => 6 * c2(Math.PI * t) }], seg: [[0, 6, 2, 6], [2, 6, 2, -6]] }),
    qi: () => plot({ x: [0, 4, 1, 't (ms)'], y: [-1, 1, 0.5, 'q / qm ,  i / Im'], cv: [{ f: (t) => c2(Math.PI * t), n: 'q' }, { f: (t) => -Math.sin(Math.PI * t), c: 1, n: 'i' }] }),
    energieLC: () => plot({ x: [0, 4, 1, 't (ms)'], y: [0, 1.2, 0.2, 'E / Et'], cv: [{ f: (t) => c2(Math.PI * t) ** 2, n: 'Ee' }, { f: (t) => Math.sin(Math.PI * t) ** 2, c: 1, n: 'Em' }, { f: () => 1, c: 2, n: 'Et' }] }),
    energieRLC: () => plot({ x: [0, 25, 5, 't (ms)'], y: [0, 0.2, 0.05, 'E (mJ)'], cv: [{ f: (t) => En(t)[0], n: 'Ee' }, { f: (t) => En(t)[1], c: 1, n: 'Em' }, { f: (t) => En(t)[0] + En(t)[1], c: 2, n: 'Et' }] }),
    ex1: () => plot({ x: [0, 0.034, 0.006, 't (s)'], y: [-150, 150, 50, 'q (µC)'], cv: [{ f: (t) => 100 * Math.pow(0.4, (t - 0.006) / 0.024) * c2(P2 * t / 0.006) }], seg: [[0.006, 0, 0.006, 100], [0.03, 0, 0.03, 40]] }),
    ex2: () => plot({ x: [0, 2.8, 0.7, 't (ms)'], y: [-4, 4, 2, 'uc (V)'], cv: [{ f: (t) => 4 * c2(P2 * t / 1.4) }] }),
    ex2e: () => plot({ x: [0, 1.4, 0.35, 't (ms)'], y: [0, 0.5, 0.1, 'Em (mJ)'], cv: [{ f: (t) => 0.4 * Math.sin(P2 * t / 1.4) ** 2, c: 1 }], seg: [[0, 0.4, 1.4, 0.4]] })
  };
  S.figures = FIG; S.circuits = CIRC;
  S.fig = (k, caption) => `<figure class="cx-fig" dir="ltr">${(FIG[k] || CIRC[k])()}<figcaption dir="auto">${caption}</figcaption></figure>`;
})(window.SUITES);
