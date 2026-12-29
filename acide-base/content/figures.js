/* Acide-base · figures drawn or computed here (no photo is reproduced). S.fig(name, caption).
   S.titr({ kind, Ca, Va, Cb, Vb, pKa }) = pH, solved from the charge balance at 25 °C. kind 'acid': weak acid (Ca, Va) titrated by a strong base (Cb, Vb);
   kind 'base': weak base (Cb, Vb) titrated by a strong acid (Ca, Va). Also used by explore.js; tested against the equation in tools/math.js. Volumes in the same unit. */
(function (S, root) {
  const G = root.BP_FIG || { plot: () => '' }, { pow } = Math;
  S.titr = (o) => {
    const V = o.Va + o.Vb, KA = pow(10, -o.pKa), Ke = 1e-14, a = o.Ca * o.Va / V, b = o.Cb * o.Vb / V;
    const f = o.kind === 'acid' ? (h) => b + h - Ke / h - a * KA / (KA + h) : (h) => h + b * h / (KA + h) - Ke / h - a;   // increasing with h
    let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(pow(10, -m)) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };
  const A = (v) => S.titr({ kind: 'acid', Ca: 0.012, Va: 20, Cb: 0.02, Vb: v, pKa: 4.8 }), B = (v) => S.titr({ kind: 'base', Ca: 0.015, Va: v, Cb: 0.012, Vb: 20, pKa: 9.2 });
  const al = (pk) => (p) => 100 / (1 + pow(10, pk - p)), tx = (x, y, s, a) => `<text class="ax" x="${x}" y="${y}" text-anchor="${a || 'middle'}">${s}</text>`;
  const lab = (n, x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke-width="1.2"/><circle cx="${x2}" cy="${y2}" r="10" fill="var(--white, #fff)" stroke-width="1.4"/><text x="${x2}" y="${y2 + 4.5}" text-anchor="middle" stroke="none" fill="currentColor" font-size="13" font-weight="700">${n}</text>`;
  const FIG = {
    montage: () => `<svg viewBox="0 0 400 300" width="400" height="300" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M60 280H150M80 280V20M80 60H168" stroke-width="4"/><path d="M168 15V150H184V15M174 150V172H178V150M164 158H188"/><path d="M168 45H184" stroke-width="1.4"/><path d="M169 46H183V149H169Z" fill="#8fb8e8" fill-opacity=".55" stroke="none"/><path d="M176 178v5M176 190v5"/>
      <path d="M130 185V262Q130 268 136 268H216Q222 268 222 262V185"/><path d="M131 215H221V262Q221 267 216 267H136Q131 267 131 262Z" fill="#8fb8e8" fill-opacity=".4" stroke="none"/><path d="M162 260H190" stroke-width="6"/><path d="M116 270H236V288H116Z"/><circle cx="222" cy="279" r="3"/>
      <path d="M204 140V240" stroke-width="5"/><path d="M204 140C204 110 260 120 270 150"/><rect x="258" y="150" width="96" height="62" rx="8"/><rect x="270" y="160" width="72" height="26" rx="3"/><text x="306" y="179" text-anchor="middle" stroke="none" fill="currentColor" font-size="16" font-weight="700">pH</text>
      ${lab(1, 184, 70, 232, 60)}${lab(2, 130, 235, 100, 225)}${lab(3, 354, 180, 380, 180)}${lab(4, 236, 279, 270, 279)}${lab(5, 80, 110, 40, 110)}</g></svg>`,
    courbeA: () => G.plot({ x: [0, 20, 4, 'VB (mL)'], y: [2, 12, 2, 'pH'], cv: [{ f: A }], seg: [[12, 2, 12, A(12)], [0, A(12), 12, A(12)]] }),
    courbeB: () => G.plot({ x: [0, 24, 4, 'VA (mL)'], y: [2, 12, 2, 'pH'], cv: [{ f: B, c: 1 }], seg: [[16, 2, 16, B(16)], [0, B(16), 16, B(16)]] }),
    derivee: () => G.plot({ x: [8, 16, 1, 'VB (mL)'], y: [0, 10, 2, 'pH ,  dpH/dV'], cv: [{ f: (v) => Math.min(10, A(v)), n: 'pH' }, { f: (v) => Math.min(10, (A(v + 0.05) - A(v - 0.05)) / 0.1), c: 1, n: 'dpH/dV' }], seg: [[12, 0, 12, 10]] }),
    distribution: () => G.plot({ x: [0, 14, 2, 'pH'], y: [0, 100, 25, '%'], cv: [{ f: (p) => 100 - al(4.8)(p), n: 'AH' }, { f: al(4.8), c: 1, n: 'A⁻' }], seg: [[4.8, 0, 4.8, 50], [0, 50, 4.8, 50]] }),
    axe: () => `<svg viewBox="0 0 430 90" width="430" height="90" aria-hidden="true"><rect x="20" y="30" width="190" height="24" fill="#d9503f" opacity=".3"/><rect x="210" y="30" width="190" height="24" fill="#3f6fb5" opacity=".3"/><g fill="none" stroke="currentColor" stroke-width="2"><path d="M20 54H408M210 24V62"/><path d="M410 54l-8 -5v10z" fill="currentColor"/></g>${tx(115, 47, '[AH] &gt; [A⁻]')}${tx(305, 47, '[A⁻] &gt; [AH]')}${tx(210, 78, 'pH = pKA')}${tx(210, 16, '[AH] = [A⁻]')}${tx(418, 78, 'pH', 'end')}</svg>`
  };
  S.fig = (k, caption) => `<figure class="cx-fig" dir="ltr">${FIG[k]()}<figcaption dir="auto">${caption}</figcaption></figure>`;
})(window.SUITES, typeof window !== 'undefined' ? window : globalThis);
