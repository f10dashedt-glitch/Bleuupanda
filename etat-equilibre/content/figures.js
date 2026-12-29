/* État d'équilibre · figures computed here (no photo is reproduced). S.fig(name, caption). S.weakAcid(K, C) = [H3O+] at equilibrium, exact solution of h² + K h − K C = 0. */
(function (S, root) {
  const G = root.BP_FIG || { plot: () => '' };
  S.weakAcid = (K, C) => (-K + Math.sqrt(K * K + 4 * K * C)) / 2;
  const q = (x) => (x >= 10 ? 1e9 : x * x / ((10 - x) * (10 - x)));
  const FIG = {
    quotient: () => G.plot({ x: [0, 8, 2, 'x (mmol)'], y: [0, 10, 2, 'Qr'], cv: [{ f: (x) => Math.min(10, q(x)), n: 'Qr' }, { f: () => 4, c: 1, n: 'K = 4' }], seg: [[20 / 3, 0, 20 / 3, 4]] }),
    facteurs: () => G.plot({ x: [1, 50, 7, 'C (mmol/L)'], y: [0, 50, 10, 'τ (%)'], cv: [{ f: (c) => 100 * S.weakAcid(1.8e-4, c / 1000) / (c / 1000) }, { f: (c) => 100 * S.weakAcid(1.8e-5, c / 1000) / (c / 1000), c: 1 }] }),
    dilution: () => G.plot({ x: [0, 50, 10, 'C (mmol/L)'], y: [0, 20, 5, 'τ (%)'], cv: [{ f: (c) => (c < 0.4 ? 20 : Math.min(20, 100 * S.weakAcid(1.8e-5, c / 1000) / (c / 1000))) }], seg: [[1, 0, 1, 12.5], [5, 0, 5, 5.8], [50, 0, 50, 1.9]] })
  };
  S.fig = (k, caption) => `<figure class="cx-fig" dir="ltr">${FIG[k]()}<figcaption dir="auto">${caption}</figcaption></figure>`;
})(window.SUITES, typeof window !== 'undefined' ? window : globalThis);
