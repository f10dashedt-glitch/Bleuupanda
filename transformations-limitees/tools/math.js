/* Independent recomputation of the results of the course "Transformations limitées". Called by suites/tools/verify.js. Values are retyped here. */
module.exports = function ({ num, err }) {
  const { log10, pow } = Math, p = (x) => pow(10, -x), eq = (id, a, b, t = 0.01) => { num.push(id); if (!(Math.abs(a - b) <= t * Math.abs(b) + 1e-12)) err(`MATH ${id}: ${a} instead of ${b}`); };
  eq('t3-u1', p(3) / p(5), 100); eq('t3-a1', -log10(2e-3), 2.7); eq('t3-a2', p(4.23), 5.9e-5); eq('t3-m1', -log10(3.5e-1 / 1000), 3.46); eq('t3-m2', -log10(p(2) / 10), 3);
  eq('t4-a1', p(1.45) / 3.5e-2, 1, 0.02); eq('t4-a2', p(3.4) / 1e-2, 0.04); eq('t4-m1 n', 1.05 / 60.05, 1.75e-2); eq('t4-m1 xf', p(3.1) * 0.5, 3.97e-4); eq('t4-m1 tau', p(3.1) * 0.5 / (1.05 / 60.05), 0.023, 0.02); eq('t4-m2', p(2) / p(3), 10);
  eq('t5-a2', 0.1 - 0.3 * 0.1, 0.07);
  eq('ch1 xmax', 2e-2 * 0.2, 4e-3); eq('ch1 tau1', p(2.8) / 2e-2, 0.079); eq('ch1 tau2', p(1.7) / 2e-2, 1, 0.01); eq('ch1 trap', p(2.8) * 0.2 / 2e-2, 0.016, 0.02);
  // booklet and workshop
  eq('hcl', p(1.45) * 100, 3.55); eq('hcl var', p(2.45) / 3.5e-2 * 100, 10.1); eq('eth var', -log10(0.013 * 0.1), 2.89); eq('ph var', -log10(8e-5), 4.1);
  const h0 = 34.3 / 39.09, h1 = 10.7 / 39.09, K = (h, C) => (h / 1000) ** 2 / (C - h / 1000);
  eq('ex2 m', 5e-2 * 0.5 * 60, 1.5); eq('ex2 pH', -log10(h0 / 1000), 3.06); eq('ex2 tau0', h0 / 50 * 100, 1.75); eq('ex2 tau1', h1 / 5 * 100, 5.47); eq('ex2 var', 20 / 39.09 * 10, 5.12);
  eq('ex2: same constant for both solutions, so the values read on the photo agree', K(h1, 5e-3), K(h0, 5e-2), 0.03);
  const x = 12.75; eq('mix K = 10^(4.8-3.8)', x * x / ((20 - x) * (15 - x)), 10, 0.01); eq('mix var', 9.5 / 10, 0.95);
};
