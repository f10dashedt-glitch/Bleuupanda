/* Independent recomputation of the results of the Logarithme et exponentielle course.
   Called by suites/tools/verify.js logarithme. Values are retyped here, nothing is read from the course text. */
module.exports = function ({ num, err }) {
  const { log: ln, exp, sqrt, E } = Math;
  const eq = (id, a, b, t = 1e-9) => { num.push(id); if (!(Math.abs(a - b) <= t * Math.max(1, Math.abs(b)))) err(`MATH ${id}: ${a} instead of ${b}`); };
  const yes = (id, c) => { num.push(id); if (!c) err(`MATH ${id}: false`); };
  const near = (id, f, a, b, t = 1e-4) => eq(id, f(a), b, t);                                  // limit, tested close to the point
  const der = (f, x) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5, dom = (id, f, inn, out) => { inn.forEach((x) => yes(`${id} in ${x}`, isFinite(f(x)))); out.forEach((x) => yes(`${id} out ${x}`, !isFinite(f(x)))); };
  const roots = (f, a, b, n = 20011) => { let k = 0, p = f(a); for (let i = 1; i <= n; i++) { const v = f(a + (b - a) * i / n); if (p * v < 0) k++; p = v; } return k; };
  const best = (f, a, b, s) => { let x = a, m = Infinity; for (let i = 0; i <= 2e5; i++) { const t = a + (b - a) * i / 2e5, v = s * f(t); if (v < m) { m = v; x = t; } } return [x, s * m]; };

  dom('n1-a1', (x) => ln(2 * x - 6), [3.01, 9], [3, 0]); dom('n1-m1', (x) => ln(x * x - 4), [-3, 2.1], [0, 2, -2]); dom('n1-m2', (x) => ln(x) + ln(4 - x), [0.1, 3.9], [0, 4, 5, -1]);
  eq('n1-a2', der((x) => ln(x) + 5, 2), 0.5, 1e-6); eq('n1-a2 at 1', ln(1) + 5, 5);
  eq('n2-u1', ln(6), ln(2) + ln(3)); eq('n2-u2', ln(1 / 7), -ln(7)); yes('n2-u3', Math.abs(ln(2 + 3) - ln(2) - ln(3)) > 0.1); eq('n2-a1', ln(8) + ln(0.5) - ln(2), ln(2)); eq('n2-a2', ln(9 * 3), 1.5 * ln(9)); eq('n2-a2 5/2', ln(49 * sqrt(7)), 2.5 * ln(7)); eq('n2-m1', ln(72), 3 * ln(2) + 2 * ln(3)); eq('n2-m2', ln(25), 2 * ln(5)); eq('n2 alt 48', ln(48), 4 * ln(2) + ln(3));
  eq('n3-a1', der(ln, E) * (5 - E) + 1, 5 / E, 1e-6); { const [x, m] = best((t) => t - ln(t), 0.01, 9, 1); eq('n3-a2 x', x, 1, 1e-3); eq('n3-a2', m, 1, 1e-6); }
  eq('n3-m1', roots((x) => ln(x) + x - 2, 0.001, 50), 1); yes('n3-m1 in ]1,2[', ln(1) - 1 < 0 && ln(2) > 0); { const [x, m] = best((t) => ln(t) / t, 0.1, 20, -1); eq('n3-m2 x', x, E, 1e-3); eq('n3-m2', m, 1 / E, 1e-6); }
  near('n4-u2', (x) => ln(x) / x, 1e8, 0); near('n4-u3', (x) => ln(x) / (x - 1), 1 + 1e-6, 1); yes('n4-a1', 1e8 - ln(1e8) > 1e7); near('n4-a2', (x) => x * x * ln(x) + 3, 1e-5, 3); near('n4-m1', (x) => (2 * x - ln(x)) / (x + 3), 1e8, 2); near('n4-m2', (x) => ln(1 + 3 * x) / x, 1e-6, 3); near('n4 ln/sqrt', (x) => ln(x) / sqrt(x), 1e14, 0);
  eq('n5-u3', ln(exp(-2)), -2); eq('n5-a1', exp(ln(5)) + ln(exp(3)), 8); eq('n5-a2', exp(-ln(4)), 0.25); eq('n5-m1', exp(2 * ln(3) - ln(2)), 4.5);
  eq('n6-a1', exp(5) * exp(-2) / exp(4), exp(-1)); [0.3, -1.2].forEach((x) => { eq('n6-a2', (exp(x) + exp(-x)) ** 2, exp(2 * x) + exp(-2 * x) + 2); eq('n6-m1', (exp(2 * x) - 1) / (exp(x) + 1), exp(x) - 1); eq('n6-m2', 1 / (1 + exp(-x)), exp(x) / (exp(x) + 1)); eq('n6-u3', exp(x) ** 3, exp(3 * x)); });
  eq('n7-a1', ln(2 * 1 - 1), 0); [0, ln(2)].forEach((x) => eq('n7-a2', exp(2 * x) - 3 * exp(x) + 2, 0, 1e-12)); eq('n7-a2 count', roots((x) => exp(2 * x) - 3 * exp(x) + 2, -5, 5), 2); eq('n7-m1', ln(3) + ln(1), ln(3)); eq('n7-m1 count', roots((x) => ln(x) + ln(x - 2) - ln(3), 2.0001, 40), 1); yes('n7-m2', ln(E) <= 1 + 1e-12 && ln(E + 0.01) > 1); eq('n7 alt', ln(3 - 1), ln(5 - 3));
  near('n8-a1', (x) => x * exp(x) + 4, -40, 4); near('n8-a2', (x) => (exp(2 * x) - 1) / x, 1e-6, 2); yes('n8-m1', exp(50) - 2500 > 1e20); near('n8-m2', (x) => (2 * exp(x) + 1) / (exp(x) + 3), 40, 2);
  [0.4, 1.7].forEach((x) => { eq('n9-u1', der((t) => exp(3 * t), x), 3 * exp(3 * x), 1e-6); eq('n9-a1', der((t) => ln(t * t + 1), x), 2 * x / (x * x + 1), 1e-6); eq('n9-a2', der((t) => t * exp(-t), x), (1 - x) * exp(-x), 1e-6); eq('n9-m1', der((t) => ln(t * t + 3) - ln(3), x), 2 * x / (x * x + 3), 1e-6); eq('n9-m2', der((t) => ln((t - 1) / (t + 1)), x + 1), 2 / ((x + 1) ** 2 - 1), 1e-6); eq('n9 ex', der((t) => exp(t * t), x), 2 * x * exp(x * x), 1e-6); });
  eq('n9-m1 at 0', ln(3) - ln(3), 0);
  { const [x, m] = best((t) => ln(t) - t + 1, 0.01, 9, -1); eq('n10-a1 x', x, 1, 1e-3); eq('n10-a1', m, 0, 1e-6); } near('n10-m1', (x) => x * ln(1 + 1 / x), 1e6, 1); [-3, -0.5, 0, 0.5, 0.9].forEach((x) => yes('n10-m2', exp(x) <= 1 / (1 - x) + 1e-12)); [0.1, 1, 30].forEach((x) => yes('n10 TAF', 1 / (x + 1) <= ln(1 + 1 / x) && ln(1 + 1 / x) <= 1 / x)); [-4, -1, 0, 1, 3].forEach((x) => yes('n10 exp', exp(x) >= 1 + x));
  // Challenge 1
  const f = (x) => (1 + ln(x)) / x; yes('ch1-q1', f(1e-6) < -1e5); eq('ch1-q2', der(f, 3), -ln(3) / 9, 1e-6); { const [x, m] = best(f, 0.05, 20, -1); eq('ch1-q3 x', x, 1, 1e-3); eq('ch1-q3', m, 1, 1e-6); } eq('ch1-q4', f(1 / E), 0, 1e-12); [[0.5, 2], [-1, 1], [1.2, 0]].forEach(([m, k]) => eq(`ch1-q5 m=${m}`, roots((x) => f(x) - m, 0.05, 60, 60013), k));
  // Challenge 2
  const g = (x) => (x - 1) * exp(x) + 1; near('ch2-q1', g, -40, 1); eq('ch2-q2', der(g, 1.3), 1.3 * exp(1.3), 1e-6); { const [x, m] = best(g, -6, 3, 1); eq('ch2-q3 x', x, 0, 1e-3); eq('ch2-q3', m, 0, 1e-6); } [-2, 0, 2].forEach((x) => yes('ch2-q4', exp(-x) >= 1 - x)); eq('ch2-q5', roots((x) => g(x) - 0.5, -20, 3), 2);
  // Notebook
  { const [x, m] = best((t) => 2 * sqrt(t) - 2 - ln(t), 0.01, 9, 1); eq('app-racine x', x, 1, 1e-3); eq('app-racine', m, 0, 1e-6); const [y, k] = best((t) => sqrt(t) - ln(t) / 2, 0.01, 9, 1); eq('app-racine variant x', y, 1, 1e-3); eq('app-racine variant', k, 1, 1e-6); }
  [1, 2, 7, 60, 1e4].forEach((x) => { yes('app-encadre', ln(x) >= 0 && ln(x) <= 2 * sqrt(x)); yes('app-cube', ln(x) ** 3 / x ** 2 <= 8 / sqrt(x)); yes('app-cube variant', ln(x) ** 2 / x ** 2 <= 4 / x); });
  near('ex-lim-ln a', (x) => ln(x) ** 2 / x, 1e9, 0); near('ex-lim-ln b', (x) => (x + ln(x)) / (1 - x), 1e8, -1); near('ex-lim-ln c', (x) => ln(x) / (x * x - 1), 1 + 1e-6, 0.5); near('ex-lim-ln va', (x) => (3 * x + ln(x)) / (x - 1), 1e8, 3); near('ex-lim-ln vb', (x) => ln(x) / (x ** 3 - 1), 1 + 1e-6, 1 / 3);
  [1.5, 4].forEach((x) => { eq('ex-lim-exp K', exp(2 * x) / x ** 4, 16 * exp(2 * x) / (2 * x) ** 4); eq('ex-lim-exp vK', exp(3 * x) / x ** 2, 9 * exp(3 * x) / (3 * x) ** 2); }); near('ex-lim-exp b', (x) => x * exp(-3 * x), 20, 0); near('ex-lim-exp vb', (x) => x * x * exp(-x) + 5, 40, 5);
  yes('app-taf variant', 1 / 3 <= ln(1.5) && ln(1.5) <= 0.5); { const [x, m] = best((t) => exp(t) - E * t, -3, 3, 1); eq('app-exp variant x', x, 1, 1e-3); eq('app-exp variant', m, 0, 1e-6); }
};
