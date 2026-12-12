/* Independent numerical recomputation of every numeric answer in the continuité course.
   Called by suites/tools/verify.js continuite. Limits are evaluated close to the point (both sides when relevant),
   images by dense sampling, identities at many points. Nothing here reads the course text: values are retyped. */
module.exports = function ({ expect, num, err }) {
  const PI = Math.PI;
  const approx = (id, got, want, tol) => { num.push(id); if (!(Math.abs(got - want) <= (tol || 1e-3) * Math.max(1, Math.abs(want)))) err(`MATH ${id}: computed ${got}, content says ${want}`); };
  const truthy = (id, cond) => { num.push(id); if (!cond) err(`MATH ${id}: claim is false`); };
  // limit at x0 from one side: evaluate at two distances and check both are close
  const lim = (id, f, x0, want, side) => [1e-4, 1e-5].forEach((h) => {
    if (side !== '-') approx(`${id} (x0+${h})`, f(x0 + h), want, 2e-3);
    if (side !== '+') approx(`${id} (x0-${h})`, f(x0 - h), want, 2e-3);
  });
  const limInf = (id, f, want, sign) => [1e5, 1e7].forEach((X) => approx(`${id} (${sign || ''}${X})`, f((sign === '-' ? -1 : 1) * X), want, 2e-3));
  const range = (f, a, b, n, open) => { let m = Infinity, M = -Infinity; for (let i = 0; i <= n; i++) { if (open && (i === 0 || i === n)) continue; const v = f(a + (b - a) * i / n); m = Math.min(m, v); M = Math.max(M, v); } return [m, M]; };
  const cbrt = Math.cbrt, E = Math.floor, sq = Math.sqrt;

  // k1
  const f1 = (x) => (2 * x + 1) / (x + 1);
  { let sup = 0; for (let i = 1; i < 4000; i++) { const x = 0.8 + 0.4 * i / 4000; if (x !== 1) sup = Math.max(sup, Math.abs(f1(x) - 1.5)); } truthy('k1-u2 alpha=0.2 works', sup < 0.1); }
  { let sup = 0; for (let i = 1; i < 4000; i++) { const x = 0.6 + 0.8 * i / 4000; sup = Math.max(sup, Math.abs(f1(x) - 1.5)); } truthy('k1-u2 alpha=0.4 fails', sup > 0.1); }
  for (let x = 0.01; x < 2; x += 0.01) truthy(`k1 bound at ${x.toFixed(2)}`, Math.abs(f1(x) - 1.5) <= 0.5 * Math.abs(x - 1) + 1e-12);
  lim('k1-u3', (x) => x + 1, 2, 3);
  [0.5, 0.01, 1e-4].forEach((e) => { for (let i = 1; i < 200; i++) { const x = 2 + (e / 3) * (i / 200 - 0.5) * 1.999; if (x !== 2) truthy(`k1-a1 eps=${e}`, Math.abs(3 * x - 1 - 5) < e); } });
  approx('k1-a2 counterexample', 3.9 * 3.9 - 9, 6.21, 1e-9); truthy('k1-a2 eps/6 fails', 3.9 * 3.9 - 9 > 6);
  [6, 1, 0.01].forEach((e) => { const a = Math.min(1, e / 7); for (let i = 1; i < 400; i++) { const x = 3 - a + 2 * a * i / 400; if (x !== 3) truthy(`k1-a2 alpha ok eps=${e}`, Math.abs(x * x - 9) < e); } });
  // k2
  lim('k2-u1', (x) => Math.sin(5 * x) / x, 0, 5);
  lim('k2-u2', (x) => (1 - Math.cos(x)) / x, 0, 0);
  lim('k2-a1', (x) => Math.tan(3 * x) / Math.sin(2 * x), 0, 1.5);
  lim('k2-a2', (x) => (1 - Math.cos(4 * x)) / (x * x), 0, 8);
  lim('k2-a3', (x) => (x * x + x - 2) / (x * x - 1), 1, 1.5);
  lim('k2-m1', (x) => (x + Math.tan(2 * x)) / Math.sin(3 * x), 0, 1);
  lim('k2-m2', (x) => (x * Math.sin(x)) / (Math.cos(x) - 1), 0, -2);
  // k3
  for (let x = -3; x < 3; x += 0.37) approx(`k3 factor ${x.toFixed(2)}`, -2 * x * x - x + 1, -(2 * x - 1) * (x + 1), 1e-9);
  lim('k3-u3', (x) => (-2 * x * x - x + 1) / (x + 1), -1, 3);
  lim('k3-a1', (x) => (sq(x + 4) - 2) / x, 0, 0.25);
  lim('k3-a2', (x) => Math.sin(3 * x) ** 2 / (x * x), 0, 9);
  lim('k3-u2 sinx/x', (x) => Math.sin(x) / x, 0, 1);
  // k4
  lim('k4-u3 left', (x) => x / (x + 1), 0, 0, '-'); lim('k4-u3 right', (x) => (x * x - x) / (x + 3), 0, 0, '+');
  approx('k4-a1 g(1)', 1 + 2, 3, 1e-12); lim('k4-a1 right', (x) => Math.sin(x - 1) / (x - 1), 1, 1, '+');
  approx('k4-a2 b', (5 - 4) / 2, 0.5, 1e-12);
  const h4 = (x) => Math.abs(sq(2) - 2 * Math.cos(x)) / (4 * x - PI);
  lim('k4-m1 right', h4, PI / 4, sq(2) / 4, '+'); lim('k4-m1 left', h4, PI / 4, -sq(2) / 4, '-');
  const phi = (x) => E(x) + E(-x);
  lim('k4-m2', phi, 0, -1); approx('k4-m2 phi(0)', phi(0), 0, 1e-12); approx('k4-m2 E(-0.5)', E(-0.5), -1, 1e-12);
  // k5
  for (let x = -3; x < 3; x += 0.41) approx(`k5 factor ${x.toFixed(2)}`, x ** 3 - 2 * x * x + 3 * x + 6, (x + 1) * (x * x - 3 * x + 6), 1e-9);
  lim('k5-a1', (x) => (x ** 3 - 2 * x * x + 3 * x + 6) / (x + 1), -1, 10);
  lim('k5-a2', (x) => (Math.abs(x * x + 4 * x) - 3) / (x + 3), -3, 2);
  approx('k5-a2 no-abs numerator', 9 - 12 - 3, -6, 1e-12);
  lim('k5-m1', (x) => (x - 1) * Math.sin(1 / (x - 1)), 1, 0);
  approx('k5-m2 m', (6 - 4) / 2, 1, 1e-12); lim('k5-m2', (x) => (x * x + x - 6) / (x - 2), 2, 5);
  approx('k5-m2 m=-1 numerator', 4 - 2 - 6, -4, 1e-12);
  lim('k5-u2', (x) => (1 - Math.cos(x)) / (x * x), 0, 0.5);
  // k6
  const g6 = (x) => x - E(x);
  lim('k6-u2 left of 2', g6, 2, 1, '-'); approx('k6-u2 g(2)', g6(2), 0, 1e-12); lim('k6-u2 left of 1', g6, 1, 1, '-');
  const xe = (x) => x * E(x);
  lim('k6-a2 left of 1', xe, 1, 0, '-'); approx('k6-a2 f(1)', xe(1), 1, 1e-12); lim('k6-a2 left of 2', xe, 2, 2, '-'); approx('k6-a2 f(2)', xe(2), 4, 1e-12);
  [-2, -1.5, 0, 0.99, 1.01, 2].forEach((x) => truthy(`k6-a1 defined at ${x}`, isFinite(sq(4 - x * x) / (x - 1))));
  [-2.01, 2.01].forEach((x) => truthy(`k6-a1 undefined at ${x}`, !isFinite(sq(4 - x * x) / (x - 1))));
  // k7
  lim('k7-u2', (x) => Math.tan(PI * Math.sin(x) / (3 * x)), 0, sq(3));
  lim('k7-u3', (x) => E(1 - x * x), 0, 0);
  limInf('k7-a2', (x) => Math.cos((PI * x + 1) / (x + 2)), -1, '-');
  lim('k7-m1', (x) => Math.cos(PI * (sq(x + 1) - 1) / x), 0, 0);
  [-5, -2.5, 3, 7].forEach((x) => truthy(`k7-a1 defined at ${x}`, (x - 3) / (x + 2) >= 0));
  [-1.9, 0, 2.9].forEach((x) => truthy(`k7-a1 undefined at ${x}`, (x - 3) / (x + 2) < 0));
  // k8
  { const [m, M] = range((x) => x * x + 2, -1, 3, 40000); approx('k8-a1 min', m, 2); approx('k8-a1 max', M, 11); }
  { const pw = (x) => (x <= 2 ? x + 3 : x * x + 1); const [m, M] = range(pw, -3, 5, 40000); approx('k8-a2 min', m, 0); approx('k8-a2 max', M, 26); approx('k8-a2 join', 2 + 3, 2 * 2 + 1, 1e-12); }
  { const pw = (x) => (x <= 1 ? 2 * x : x - 1); const [m, M] = range(pw, -1, 2, 40000); approx('k8-m1 min', m, -2); approx('k8-m1 max', M, 2); }
  approx('k8-m2 f(5)', (5 - 4) / (5 - 2), 1 / 3, 1e-12); approx('k8-m2 f(8)', (8 - 4) / (8 - 2), 2 / 3, 1e-12);
  { const [m, M] = range((x) => x * x, -1, 2, 30000, true); approx('k8-u3 min', m, 0); approx('k8-u3 max', M, 4); }
  // k9
  const q9 = (x) => x * x - 2 * x + 3;
  approx('k9-u2 f(0)', q9(0), 3, 1e-12); approx('k9-a1 f(-1)', q9(-1), 6, 1e-12); approx('k9-a1 f(-5)', q9(-5), 38, 1e-12);
  approx('k9-a2 f(sqrt2)', q9(sq(2)), 5 - 2 * sq(2), 1e-12); approx('k9 J', q9(1), 2, 1e-12); approx('k9 J2', q9(2), 3, 1e-12);
  approx('k9-m1 f(3)', 2 * 3 * sq(4), 12, 1e-12); approx('k9-m1 f(5)', 2 * 5 * sq(6), 10 * sq(6), 1e-12);
  { const [m, M] = range((x) => (x - 1) ** 2 + 2, 0, 3, 30000); approx('f-k9-3 min', m, 2); approx('f-k9-3 max', M, 6); }
  // k10
  const p10 = (x) => x ** 4 + x * x + 4 * x - 1; approx('k10-a1 f(0)', p10(0), -1, 1e-12); approx('k10-a1 f(1)', p10(1), 5, 1e-12);
  { let inc = true; for (let x = 0; x < 1; x += 0.001) inc = inc && p10(x + 0.001) > p10(x); truthy('k10-a1 increasing', inc); }
  const c10 = (x) => x ** 3 - 6 * x * x + 6;
  approx('k10-a2 f(-2)', c10(-2), -26, 1e-12); approx('k10-a2 f(0)', c10(0), 6, 1e-12); approx('k10-a2 f(-1)', c10(-1), -1, 1e-12); approx('k10-a2 f(-0.5)', c10(-0.5), 4.375, 1e-12);
  { let inc = true; for (let x = -2; x < -0.0015; x += 0.001) inc = inc && c10(x + 0.001) > c10(x); inc = inc && c10(0) > c10(-0.001); truthy('k10 cubic increasing on [-2,0]', inc); }
  { let n = 0; while (2 / 2 ** n > 0.01) n++; expect('k10-a3 steps', n, 8); approx('k10-a3 2/2^7', 2 / 128, 0.015625, 1e-12); }
  const h10 = (x) => Math.tan(x) + x * x - 2;
  approx('k10-m1 h(pi/4)', h10(PI / 4), PI * PI / 16 - 1, 1e-9); truthy('k10-m1 h(pi/4)<0', h10(PI / 4) < 0);
  approx('k10-m1 h(pi/3)', h10(PI / 3), 0.83, 0.01); truthy('k10-m1 h(pi/3)>0', h10(PI / 3) > 0);
  { let z = 0; const a = -PI / 2, b = 5 * PI / 2, n = 300000; for (let i = 0; i < n; i++) { const x = a + (b - a) * i / n, y = a + (b - a) * (i + 1) / n; if (Math.sin(x) * Math.sin(y) < 0 || Math.sin(y) === 0) z++; } expect('k10-u1 zeros of sin', z, 3); }
  // k11
  const f11 = (x) => x * x - 2 * x + 5; [4, 5, 9.5, 20].forEach((y) => approx(`k11-a1 f(f^-1(${y}))`, f11(1 + sq(y - 4)), y, 1e-9));
  const g11 = (x) => 4 * x - x * x; [3.9, 0, -5, -20].forEach((y) => { const x = 2 - sq(4 - y); truthy(`k11-a2 in I at ${y}`, x < 2); approx(`k11-a2 f(f^-1(${y}))`, g11(x), y, 1e-9); });
  [0, 3, -7].forEach((y) => approx(`k11-u2 at ${y}`, 2 * ((y - 1) / 2) + 1, y, 1e-12));
  const r11 = (x) => x / (x * x + 2); approx('k11-m1 f(sqrt2)', r11(sq(2)), sq(2) / 4, 1e-12);
  { const [m, M] = range(r11, 0, sq(2), 20000); approx('k11-m1 min', m, 0); approx('k11-m1 max', M, sq(2) / 4); }
  [0.01, 0.1, 0.3, sq(2) / 4].forEach((y) => { const x = (1 - sq(Math.max(0, 1 - 8 * y * y))) / (2 * y); truthy(`k11-m2 in I at ${y}`, x >= 0 && x <= sq(2) + 1e-12); approx(`k11-m2 f(f^-1(${y}))`, r11(x), y, 1e-9); });
  truthy('k11-m2 other root leaves I', (1 + sq(1 - 8 * 0.01 * 0.01)) / 0.02 > sq(2));
  // k12
  approx('k12-u1', Math.atan(Math.tan(3 * PI / 4)), -PI / 4, 1e-9); approx('k12-u2', Math.atan(-sq(3)), -PI / 3, 1e-12);
  [[1, PI / 4], [sq(3), PI / 3], [sq(3) / 3, PI / 6], [0, 0]].forEach(([x, v]) => approx(`k12 value atan(${x})`, Math.atan(x), v, 1e-12));
  lim('k12-a1', (x) => Math.atan(3 * x) / x, 0, 3);
  limInf('k12-a2', (x) => Math.atan((x + 1) / (1 - x)), -PI / 4);
  truthy('k12-m1 -1.5 in range', -1.5 > -PI / 2); truthy('k12-m1 2pi/3 out of range', 2 * PI / 3 > PI / 2);
  limInf('k12-m2', (x) => x * (PI / 2 - Math.atan(x)), 1);
  [0.1, 1, 3, 50].forEach((x) => approx(`k12 atan x + atan 1/x at ${x}`, Math.atan(x) + Math.atan(1 / x), PI / 2, 1e-12));
  // k13
  approx('k13-a1', 8 ** (2 / 3), 4, 1e-12); approx('k13-u3', 9 ** 0.25, sq(3), 1e-12); approx('k13-u2', (-2) ** 3, -8, 1e-12);
  lim('k13-a2', (x) => (cbrt(x) - 1) / (x - 1), 1, 1 / 3);
  limInf('k13-m1', (x) => cbrt(x ** 3 + x * x) - x, 1 / 3);
  { const f = (x) => ((2 - x) ** 0.25 - (2 - x) ** (1 / 6)) / ((2 - x) ** (1 / 3) - sq(2 - x)); [-1e3, -1e6].forEach((x) => { const t = (2 - x) ** (1 / 12); approx(`k13-m2 rewrite at ${x}`, f(x), -1 / (t * t * (t + 1)), 1e-6); }); approx('k13-m2 (-1e60)', f(-1e60), 0, 1e-12); truthy('k13-m2 sign', f(-1e5) < 0); }

  // ch1
  lim('ch1-q1', (x) => (1 - Math.cos(2 * x)) / (x * x), 0, 2, '-');
  approx('ch1-q2 a', 2 / sq(4), 1, 1e-12);
  lim('ch1-q4', (x) => (sq(x + 4) - 2) / x, 0, 0.25, '+');
  limInf('ch1-q5', (x) => Math.cos(PI * (sq(x + 4) - 2) / sq(x)), -1);
  { const f = (x) => (x < 0 ? 2 * Math.sin(x) ** 2 / (x * x) : sq(x + 4)); // 1-cos2x = 2sin²x, stable near 0 lim('ch1-q6 left', (x) => E(f(x)), 0, 1, '-'); lim('ch1-q6 right', (x) => E(f(x)), 0, 2, '+'); approx('ch1-q6 g(0)', E(f(0)), 2, 1e-12);
    for (let x = -0.5; x < 0; x += 0.01) truthy('ch1-q6 f<2 on the left', f(x) < 2); }
  // ch2
  const c2 = (x) => x ** 3 + x - 1;
  approx('ch2 f(0)', c2(0), -1, 1e-12); approx('ch2 f(1)', c2(1), 1, 1e-12); approx('ch2-q3 f(0.5)', c2(0.5), -0.375, 1e-12); approx('ch2-q4 f(0.75)', c2(0.75), 0.171875, 1e-12);
  { const [m, M] = range((x) => c2(x) ** 2, 0, 1, 100000); approx('ch2-q6 min', m, 0, 1e-4); approx('ch2-q6 max', M, 1); }
  // ch3
  const fL = (x) => cbrt(1 - x) + x - 1, fR = (x) => Math.atan(cbrt(x) + Math.tan(x));
  approx('ch3-q1 f(0)', fR(0), 0, 1e-12); lim('ch3-q1 left', fL, 0, 0, '-'); [1e-12, 1e-15].forEach((h) => approx(`ch3-q1 right (${h})`, fR(h), 0, 1e-3)); // tends to 0 like the cube root
  lim('ch3-q2', (x) => fL(x) / x, 0, 2 / 3, '-');
  truthy('ch3-q3 +inf', fR(1e-9) / 1e-9 > 1e4 && fR(1e-12) / 1e-12 > fR(1e-9) / 1e-9);
  limInf('ch3-q4', (x) => fL(x) / x, 1, '-');
  approx('ch3-q5 limit at pi/2', fR(PI / 2 - 1e-9), PI / 2, 1e-6);
  { let inc = true; for (let x = 0; x < PI / 2 - 0.01; x += 0.001) inc = inc && fR(x + 0.001) > fR(x); truthy('ch3-q5 increasing', inc); }
  { let ok = true; for (let x = 0.001; x < PI / 2 - 0.01; x += 0.003) ok = ok && fR(x) > x; truthy('ch3-q6/q7 g(x)>x on ]0,pi/2[', ok); truthy('ch3-q6 g(pi/4)>pi/4', fR(PI / 4) > PI / 4); }
};
