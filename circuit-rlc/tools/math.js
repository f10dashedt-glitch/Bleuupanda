/* Independent recomputation of the results of the Circuit RLC course.
   Called by suites/tools/verify.js circuit-rlc. Values are retyped here, nothing is read from the course text, except the curves of S.rlc, tested against the equation. */
const fs = require('fs'), path = require('path');
module.exports = function ({ num, err }) {
  const { PI, sqrt, cos, sin } = Math, u = 1e-6, m = 1e-3;
  const eq = (id, a, b, t = 0.006) => { num.push(id); if (!(Math.abs(a - b) <= t * Math.abs(b) + 1e-12)) err(`MATH ${id}: ${a} instead of ${b}`); };
  const T0 = (L, C) => 2 * PI * sqrt(L * C), E = (C, U) => 0.5 * C * U * U, Lof = (T, C, p2 = PI * PI) => T * T / (4 * p2 * C);
  eq('o1-a1', 10 * u * 6, 60 * u); eq('o1-a2', E(10 * u, 6), 0.18 * m); eq('o2-a1', 30 / 5, 6); eq('o2-m2', 1 / (0.024 / 4), 167); eq('o3-m1', 100 * 0.5, 50); eq('o3-m2', 1 / (0.5 * 1e6), 2 * u);
  eq('o4-a1', 2 * PI / (1000 * PI), 2 * m); eq('o4-a2', 6 * cos(2 * PI / 2 * 0.5) + 1, 1); eq('o4-m1', cos(-PI / 2) + 1, 1); if (!(-sin(-PI / 2) > 0)) err('MATH o4-m1 slope'); eq('o4-m2', 8 * cos(PI / 3), 4); if (!(-sin(PI / 3) < 0)) err('MATH o4-m2 slope');
  eq('o5 example', T0(0.1, 10 * u), 6.3 * m); eq('o5 example N', 1 / T0(0.1, 10 * u), 159); eq('o5-a1', T0(0.4, 10 * u), 12.6 * m); eq('o5-a2', T0(1, 4) / T0(1, 1), 2); eq('o5-m1', Lof(2 * m, u, 10), 0.1); eq('o5-m2', T0(1, 1) / T0(1, 1 / 9), 3);
  eq('o6-a1', 2 * PI / (2 * m) * 60 * u, 0.19, 0.01); eq('o6-m1', 10 * sqrt(4 * u / 0.04), 0.1); eq('o6 equal forms', 2 * PI / T0(0.04, 4 * u) * 4 * u * 10, 0.1);
  eq('o7-a1', E(20 * u, 10), m); eq('o7-a2', sqrt(2 * m / 0.2), 0.1); eq('o7-m1', 1 - 0.25, 0.75); eq('o8-a1', E(10 * u, 6) - E(10 * u, 4), 0.1 * m); eq('o8-a2', 40 * 0.05 ** 2, 0.1); eq('o8-m1', 1 - 0.8 ** 2, 0.36); eq('o8-m2', (30 * u) ** 2 / (2 * u) + 0.5 * 0.1 * 0.1 ** 2, 0.95 * m); eq('o8 example', ((40 * u) ** 2 - (20 * u) ** 2) / (4 * u), 0.3 * m);
  eq('o9-a1', 12 + 28, 40); eq('o9-a2', 40 * 0.1 ** 2, 0.4); eq('o9-m1', 40 - 25, 15); eq('o9-m2 C', Lof(2 * m, 0.1, 10), u);
  eq('ch1-q1', E(2 * u, 10), 0.1 * m); eq('ch1-q2', T0(0.2, 2 * u), 4 * m, 0.01); eq('ch1-q3', E(2 * u, 10) - E(2 * u, 8), 36 * u); eq('ch1-q4', 15 + 25, 40);
  eq('ch2-q2', sqrt(2 * 0.9 * m / (50 * u)), 6); eq('ch2-q3', Lof(2 * m, 50 * u, 10), 2 * m); eq('ch2-q4', sqrt(2 * 0.9 * m / (2 * m)), 0.95, 0.01); eq('ch2-q4 other way', 6 * sqrt(50 * u / (2 * m)), 0.95, 0.01);
  // Booklet, page 63
  eq('ex1 L', Lof(6 * m, u), 0.912); eq('ex1 L with 10', Lof(6 * m, u, 10), 0.9); eq('ex1 loss', ((100 * u) ** 2 - (50 * u) ** 2) / (2 * u), 3.75 * m); eq('ex1 variant L', Lof(4 * m, 2 * u, 10), 0.2); eq('ex1 variant loss', ((80 * u) ** 2 - (40 * u) ** 2) / (4 * u), 1.2 * m);
  eq('ex2 C', 2 * 0.4 * m / 16, 50 * u); eq('ex2 L', Lof(1.4 * m, 50 * u), 0.993 * m); eq('ex2 variant C', 2 * 0.9 * m / 36, 50 * u); eq('ex2 variant L', Lof(2 * m, 50 * u, 10), 2 * m); [0.1, 0.4, 1].forEach((t) => eq('ex2 Em', 50 * u * 16 / 4 * (1 - cos(4 * PI * t / 1.4)), 50 * u * 8 * sin(2 * PI * t / 1.4) ** 2, 1e-9));
  eq('demo variants', T0(0.2, 5 * u), 2 * PI * m); eq('ex2-uc variant', 6 * cos(2 * PI * 1 / 8), 4.24);
  // The curves drawn by the course satisfy L u'' C + R C u' + u = 0, u(0) = U, i(0) = 0, in the three regimes
  const w = { SUITES: {} }; new Function('window', fs.readFileSync(path.join(__dirname, '../content/figures.js'), 'utf8'))(w);
  [[0, 1], [250, 1], [2000, 1], [6000, 1], [10, 0.1]].forEach(([R, L]) => { const C = R === 10 ? 1e-5 : 1e-6, k = w.SUITES.rlc(6, R, L, C), h = 1e-6; eq(`rlc ${R} start`, k.u(0), 6); eq(`rlc ${R} current`, k.i(0) + 1, 1);
    [0.0007, 0.003, 0.011].forEach((t) => { const du = (k.u(t + h) - k.u(t - h)) / (2 * h), di = (k.i(t + h) - k.i(t - h)) / (2 * h); eq(`rlc ${R} i=Cu'`, C * du + 1, k.i(t) + 1, 1e-6); eq(`rlc ${R} loop`, L * di + R * k.i(t) + k.u(t) + 10, 10, 1e-5); const e = (x) => 0.5 * C * k.u(x) ** 2 + 0.5 * L * k.i(x) ** 2; eq(`rlc ${R} dE`, (e(t + h) - e(t - h)) / (2 * h) + 1, 1 - R * k.i(t) ** 2, 1e-5); }); });
};
