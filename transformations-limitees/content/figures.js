/* Transformations limitées · figures drawn or computed here (no photo is reproduced). S.fig(name, caption). */
(function (S, root) {
  const G = root.BP_FIG || { plot: () => '' };
  const FIG = {
    echelle: () => { const X = (p) => 20 + p * 28, c = ['#d9503f', '#e58a35', '#d8b23a', '#5d9f5a', '#3f8f9b', '#3f6fb5', '#5a4b9c']; let g = ''; for (let i = 0; i < 14; i++) g += `<rect x="${X(i)}" y="34" width="28" height="22" fill="${c[Math.floor(i / 2)]}" opacity=".85"/>`; for (let i = 0; i <= 14; i++) g += `<text class="tk" x="${X(i)}" y="74" text-anchor="middle">${i}</text>`; return `<svg viewBox="0 0 432 100" width="432" height="100" aria-hidden="true">${g}<text class="ax" x="20" y="22">[H₃O⁺] &gt; [HO⁻]</text><text class="ax" x="412" y="22" text-anchor="end">[H₃O⁺] &lt; [HO⁻]</text><text class="ax" x="216" y="94" text-anchor="middle">pH</text></svg>`; },
    avancement: () => G.plot({ x: [0, 10, 2, 't'], y: [0, 1.2, 0.2, 'x / xmax'], cv: [{ f: (t) => 1 - Math.exp(-0.7 * t), n: 'τ = 1' }, { f: (t) => 0.4 * (1 - Math.exp(-0.9 * t)), c: 1, n: 'τ = 0,4' }], seg: [[0, 1, 10, 1], [0, 0.4, 10, 0.4]] }),
    vitesses: () => G.plot({ x: [0, 10, 2, 't'], y: [0, 1.2, 0.2, 'v'], cv: [{ f: (t) => 0.4 + 0.6 * Math.exp(-0.8 * t), n: 'v₁' }, { f: (t) => 0.4 * (1 - Math.exp(-0.8 * t)), c: 1, n: 'v₂' }], seg: [[0, 0.4, 10, 0.4]] })
  };
  S.fig = (k, caption) => `<figure class="cx-fig" dir="ltr">${FIG[k]()}<figcaption dir="auto">${caption}</figcaption></figure>`;
})(window.SUITES, typeof window !== 'undefined' ? window : globalThis);
