/* Independent recomputation of the results of the course "État d'équilibre". Called by suites/tools/verify.js. Values are retyped here. */
module.exports = function ({ num, err }) {
  const { sqrt } = Math, eq = (id, a, b, t = 0.01) => { num.push(id); if (!(Math.abs(a - b) <= t * Math.abs(b) + 1e-60)) err(`MATH ${id}: ${a} instead of ${b}`); };
  const root = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
  const tau = (K, C) => root((t) => C * t * t / (1 - t) - K, 1e-9, 1 - 1e-9), Kt = (C, t) => C * t * t / (1 - t);
  eq('e1-a2', 0.06 * 0.06 / (0.04 * 0.04), 2.25);
  eq('e2-a1', 4e-4 ** 2 / (1e-2 - 4e-4), 1.7e-5, 0.025); eq('e2-a2', 12.75 ** 2 / (7.25 * 2.25), 10); eq('e2-a2 trap', 12.75 ** 2 / 300, 0.54); eq('e2-m1', root((x) => x * x / (20 - x) ** 2 - 9, 0, 19.99), 15); eq('e2 example', root((x) => x * x / (10 - x) ** 2 - 4, 0, 9.99), 6.67); eq('e2-m2', 0.1 / 1e37, 1e-38);
  eq('e3-u2', 11.4 / 39.1, 0.29, 0.02); eq('e3-a1', 11.4 / (39.1 * 5), 0.058, 0.02); eq('e3-a2', Kt(5e-3, 0.058), 1.8e-5, 0.02); eq('e3-a2 trap', 5e-3 * 0.058 / 0.942, 3.1e-4, 0.02);
  eq('e3-m1 K', Kt(2e-3, 0.2), 1e-4); eq('e3-m1', 1e-4 * 0.9 / 0.01, 9e-3); eq('e3-m2 exact', tau(1.8e-5, 0.1), 0.013, 0.03);
  // booklet table
  const S = 39.09; [[1, 4.9, 12.5, 1.8], [5, 11.4, 5.8, 1.8], [50, 37.2, 1.9, 1.85]].forEach(([C, s, t, K]) => { const x = s / S / C; eq(`tau at ${C}`, x * 100, t); eq(`K at ${C}`, Kt(C / 1000, x) * 1e5, K); });
  eq('table without 1-tau', 0.1 * 0.1254 ** 2 * 1000, 1.57); eq('table variant', tau(1.8e-5, 0.02) * 100, 2.96); eq('quotient variant', 0.04 / 0.2 ** 3, 5); eq('demo variant', Kt(4e-3, 0.5), 2e-3); eq('bp x', root((x) => x * x / (10 - x) ** 2 - 10, 0, 9.999), 7.6);
  // e4 and booklet page 112
  eq('e4 tau 1e-2', tau(1.8e-5, 1e-2), 0.042, 0.02); eq('e4 tau 1e-3', tau(1.8e-5, 1e-3), 0.125); eq('e4-a1', 1.3e-3 ** 2 / 8.7e-3, 1.9e-4, 0.03); eq('e4-a1 b', 4e-4 ** 2 / 9.6e-3, 1.7e-5, 0.03); eq('e4-m1', 1 / 1.8e-4, 5.6e3); eq('e4-m1 t', 1.8e-4 ** 2, 3.2e-8, 0.02); eq('e4-m2', root((x) => x * x - (10 - x) * (30 - x), 0, 10), 7.5);
  { const a = Math.pow(10, -3.09), c = 1.48 / 74 / 0.2; eq('ex1 C', c, 0.1); eq('ex1 tau', a / c * 100, 0.81); eq('ex1 Q', a * a / (c - a), 6.7e-6); }
  { const t = 50 / 40.36 / 10, u = 170 / 40.36 / 100; eq('ex2 tau', t * 100, 12.4); eq('ex2 K', Kt(0.01, t), 1.75e-4); eq('ex2 trap', 0.01 * t * t, 1.54e-4); eq('ex2 tau2', u * 100, 4.2); eq('ex2 K2', Kt(0.1, u), 1.85e-4); eq('ex2 var', tau(1.8e-4, 1e-3), 0.344); eq('ex2 var trap', sqrt(0.18), 0.424); }
  // challenge: benzoic acid
  const h = 29.2 / 38.24; eq('ch1 h', h, 0.76); eq('ch1 trap', 29.2 / 35, 0.83); eq('ch1 tau', h / 10 * 100, 7.6); eq('ch1 K', Kt(1e-2, h / 10), 6.3e-5); eq('ch1 trap 2', 1e-2 * 0.0764 / 0.924, 8.2e-4, 0.02); eq('ch1 diluted', tau(6.3e-5, 1e-3), 0.22); eq('sqrt', sqrt(1.8e-4), 0.0134);
};
