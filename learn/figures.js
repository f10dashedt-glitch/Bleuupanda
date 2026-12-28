/* BleuPanda · figures for exercises: circuits with standard symbols, and graphs computed from their equations. No scan is reproduced.
   BP_FIG.plot(o), BP_FIG.circuit(width, height, c => parts), BP_FIG.figure(svg, caption). Colours: learn/notebook.css (.cx-fig). */
(function (root) {
  'use strict';
  const f1 = (v) => v.toFixed(1), num = (v) => String(Number(v.toFixed(3))).replace('.', ',').replace('-', '−');
  /* o = { x: [min, max, step, label], y: [min, max, step, label], cv: [{ f, c, n }], seg: [[x1, y1, x2, y2]] (dashed) } */
  function plot(o) {
    const W = 430, H = 240, l = 44, r = 14, t = 22, b = 36, [x0, x1, xs, xn] = o.x, [y0, y1, ys, yn] = o.y, X = (v) => l + (v - x0) / (x1 - x0) * (W - l - r), Y = (v) => t + (y1 - v) / (y1 - y0) * (H - t - b);
    let g = '';
    for (let v = x0; v <= x1 + 1e-9; v += xs) g += `<line class="${Math.abs(v) < 1e-9 ? 'pl-axis' : 'pl-grid'}" x1="${f1(X(v))}" x2="${f1(X(v))}" y1="${t}" y2="${H - b}"/><text class="tk" x="${f1(X(v))}" y="${H - b + 15}" text-anchor="${v > x1 - xs / 2 ? 'end' : 'middle'}">${num(v)}</text>`;
    for (let v = y0; v <= y1 + 1e-9; v += ys) g += `<line class="${Math.abs(v) < 1e-9 ? 'pl-axis' : 'pl-grid'}" x1="${l}" x2="${W - r}" y1="${f1(Y(v))}" y2="${f1(Y(v))}"/><text class="tk" x="${l - 6}" y="${f1(Y(v) + 4)}" text-anchor="end">${num(v)}</text>`;
    g += `<text class="ax" x="${l + 4}" y="13">${yn}</text><text class="ax" x="${W - r}" y="${H - 4}" text-anchor="end">${xn}</text>`;
    (o.seg || []).forEach((k) => { g += `<line class="pl c2 d" x1="${f1(X(k[0]))}" y1="${f1(Y(k[1]))}" x2="${f1(X(k[2]))}" y2="${f1(Y(k[3]))}"/>`; });
    o.cv.forEach((k) => { const a = k.from === undefined ? x0 : k.from, z = k.to === undefined ? x1 : k.to; let d = ''; for (let i = 0; i <= 400; i += 1) { const v = a + (z - a) * i / 400; d += `${i ? 'L' : 'M'}${f1(X(v))} ${f1(Y(k.f(v)))}`; } g += `<path class="pl c${k.c || 0}" fill="none" style="fill:none" d="${d}"/>`; });
    const names = o.cv.filter((k) => k.n); if (names.length) g += `<text class="ax" x="${W - r}" y="13" text-anchor="end">${names.map((k) => `<tspan class="lg c${k.c || 0}">${k.n}</tspan>`).join('<tspan>   </tspan>')}</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" direction="ltr">${g}</svg>`;
  }

  /* Symbols, centred on (x, y). The last letter is the direction of the wire: h or v. Each symbol stops where the wire starts: nothing is masked. */
  const p = (d, s) => `<path d="${d}"${s ? ' ' + s : ''}/>`, solid = 'fill="currentColor" stroke="none"';
  const c = {
    wire: (...q) => p('M' + q.map((k) => k.join(' ')).join('L')),
    rh: (x, y) => `<rect x="${x - 22}" y="${y - 9}" width="44" height="18"/>`, rv: (x, y) => `<rect x="${x - 9}" y="${y - 22}" width="18" height="44"/>`,       // ends at ±22
    cv: (x, y) => p(`M${x - 16} ${y - 5}H${x + 16}M${x - 16} ${y + 5}H${x + 16}`, 'stroke-width="3"'), ch: (x, y) => p(`M${x - 5} ${y - 16}V${y + 16}M${x + 5} ${y - 16}V${y + 16}`, 'stroke-width="3"'),   // ends at ±5
    lv: (x, y) => p(`M${x} ${y - 28}${'a7 7 0 0 1 0 14'.repeat(4)}`), lh: (x, y) => p(`M${x - 28} ${y}${'a7 7 0 0 1 14 0'.repeat(4)}`),                       // ends at ±28
    ev: (x, y) => `<circle cx="${x}" cy="${y}" r="16"/>` + p(`M${x} ${y - 16}V${y + 16}`), iv: (x, y) => `<circle cx="${x}" cy="${y}" r="16"/>` + p(`M${x - 16} ${y}H${x + 16}`),                         // ends at ±16
    gv: (x, y) => `<circle cx="${x}" cy="${y}" r="16"/>` + p(`M${x - 8} ${y}q4 -9 8 0t8 0`),
    dv: (x, y) => p(`M${x - 11} ${y + 8}H${x + 11}L${x} ${y - 8}Z`) + p(`M${x - 11} ${y - 8}H${x + 11}`),                                                    // diode that lets the current go up; ends at ±8
    k: (x, y) => c.dot(x - 15, y) + p(`M${x - 15} ${y}L${x + 12} ${y - 13}`) + c.dot(x + 15, y),                                                             // open switch; ends at ±15
    earth: (x, y) => p(`M${x} ${y - 9}V${y + 9}M${x + 5} ${y - 6}V${y + 6}M${x + 10} ${y - 3}V${y + 3}`),
    dot: (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" ${solid}/>`,
    head: (x, y, d) => p(`M${x} ${y}l${{ r: '-9 -5v10z', l: '9 -5v10z', u: '-5 9h10z', d: '-5 -9h10z' }[d]}`, solid),
    // voltage arrow, from (x1, y1) to (x2, y2)
    u: (x1, y1, x2, y2) => `<g class="cx-u">${p(`M${x1} ${y1}L${x2} ${y2}`)}${c.head(x2, y2, x1 === x2 ? (y2 < y1 ? 'u' : 'd') : (x2 < x1 ? 'l' : 'r')).replace(/currentColor/, 'var(--c0)')}</g>`,
    t: (x, y, s, a) => `<text stroke="none" x="${x}" y="${y}" text-anchor="${a || 'middle'}">${s.replace(/_(\w'?)/g, (_, k) => `<tspan dy="4" font-size="10">${k}</tspan><tspan dy="-4">&#8203;</tspan>`)}</text>`
  };
  const circuit = (w, h, f) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" direction="ltr"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${f(c).join('')}</g></svg>`;
  const figure = (svg, caption) => `<figure class="cx-fig" dir="ltr">${svg}<figcaption dir="auto">${caption}</figcaption></figure>`;
  root.BP_FIG = { plot, circuit, figure };
})(typeof window !== 'undefined' ? window : globalThis);
