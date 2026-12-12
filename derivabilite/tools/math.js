/* Independent numerical recomputation of the numeric answers in the dérivabilité course.
   Called by suites/tools/verify.js derivabilite. Derivatives are taken by difference quotients (one-sided when the
   question is one-sided), identities are tested at many points, bounds by dense sampling. Values are retyped here:
   nothing is read from the course text. */
module.exports = function ({ num, err }) {
  const PI = Math.PI, sq = Math.sqrt, cbrt = Math.cbrt, atan = Math.atan;
  const approx = (id, got, want, tol) => { num.push(id); if (!(Math.abs(got - want) <= (tol || 1e-4) * Math.max(1, Math.abs(want)))) err(`MATH ${id}: computed ${got}, content says ${want}`); };
  const truthy = (id, cond) => { num.push(id); if (!cond) err(`MATH ${id}: claim is false`); };
  // derivative by difference quotient: side '+' (right), '-' (left) or central
  const D = (f, x, side) => { const h = 1e-6; if (side === '+') return (f(x + h) - f(x)) / h; if (side === '-') return (f(x) - f(x - h)) / h; return (f(x + h) - f(x - h)) / (2 * h); };
  const der = (id, f, x, want, side) => approx(id, D(f, x, side), want, 1e-3);
  // F is an antiderivative of g on [a,b]: F' = g at many points
  const prim = (id, F, g, a, b) => { for (let i = 1; i < 40; i++) { const x = a + (b - a) * i / 40; approx(`${id} at ${x.toFixed(3)}`, D(F, x), g(x), 1e-4); } };
  // two formulas agree at many points
  const same = (id, f, g, a, b) => { for (let i = 0; i <= 40; i++) { const x = a + (b - a) * i / 40; approx(`${id} at ${x.toFixed(3)}`, f(x), g(x), 1e-9); } };

  // d1
  der('d1-u2', (x) => x * x, 3, 6);
  der('d1-u3', (x) => (Math.abs(x - 2) < 1 ? 3 * x - 1 : x ** 3), 2, 3);
  der('d1-a1', sq, 4, 0.25);
  der('d1-a2 right', (x) => x * Math.abs(x), 0, 0, '+'); der('d1-a2 left', (x) => x * Math.abs(x), 0, 0, '-');
  der('d1-m1', Math.cos, PI / 3, -sq(3) / 2);
  same('d1-m2 identity', (x) => x ** 3, (x) => 1 + 3 * (x - 1) + (x - 1) * (x * x + x - 2), -3, 3);
  same('d1-m2 feedback expansion', (x) => 1 + 3 * (x - 1) + (x - 1) ** 3, (x) => x ** 3 - 3 * x * x + 6 * x - 3, -3, 3);
  // d2
  same('d2-u2 tangent', (x) => 2 * (x - 1) + 2, (x) => 2 * x, -3, 3); der('d2-u2 slope', (x) => x * x + 1, 1, 2);
  approx('d2-u3 approx', 2 + 0.02 / 4, 2.005, 1e-9); approx('d2-u3 exact', sq(4.02), 2.004994, 1e-6);
  der('d2-a1 slope', (x) => 1 / x, 2, -0.25); same('d2-a1 tangent', (x) => -0.25 * (x - 2) + 0.5, (x) => -x / 4 + 1, -3, 3);
  [-1, 1].forEach((x) => der(`d2-a2 horizontal at ${x}`, (t) => t ** 3 - 3 * t, x, 0));
  approx('d2-a2 f(-1)', (-1) ** 3 + 3, 2, 1e-12); approx('d2-a2 f(1)', 1 - 3, -2, 1e-12);
  der('d2-a3 contact', (x) => x * x, 2, 4); approx('d2-a3 b', 4 - 4 * 2, -4, 1e-12);
  [-1, 3].forEach((a) => approx(`d2-m1 tangent at ${a} through A`, 2 * a * 1 - a * a, -3, 1e-12));
  same('d2-m2 factorisation', (x) => x ** 3 - (3 * x - 2), (x) => (x - 1) ** 2 * (x + 2), -4, 4);
  // d3
  der('d3-u2 left', (x) => Math.abs(x - 2), 2, -1, '-');
  { const f = (x) => (x >= 1 ? x * x : 2 * x - 1); der('d3-u3 right', f, 1, 2, '+'); der('d3-u3 left', f, 1, 2, '-'); }
  { const f = (x) => (x >= 0 ? x * x + x : Math.sin(x)); der('d3-a1 right a=1', f, 0, 1, '+'); der('d3-a1 left', f, 0, 1, '-'); }
  der('d3-a2', (x) => x * sq(x), 0, 0, '+');
  truthy('d3-m1 rate blows up', sq(1e-10) / 1e-10 > 1e4);
  { const f = (x) => (x === 0 ? 0 : x * x * Math.sin(1 / x)); [1e-3, 1e-5, 1e-7].forEach((h) => truthy(`d3-m2 rate at ${h}`, Math.abs(f(h) / h) <= h && Math.abs(f(-h) / h) <= h)); }
  // d4
  { const f = (x) => (x < 1 ? 2 * x - 1 : x * x); der('d4-a1 left', f, 1, 2, '-'); der('d4-a1 right', f, 1, 2, '+'); approx('d4-a1 continuity', 2 - 1, 1, 1e-12); }
  { const f = (x) => x * Math.floor(x); der('d4-a2 left', f, 0, -1, '-'); der('d4-a2 right', f, 0, 0, '+'); approx('d4-a2 continuity', f(-1e-9), 0, 1e-6); }
  // d5
  der('d5-u2', Math.tan, PI / 4, 2);
  { const f = (x) => sq(x * x + 1); [-2, 0.5, 3].forEach((x) => der(`d5-u3 at ${x}`, f, x, x / f(x))); }
  { const f = (x) => (2 * x + 1) / (x - 1); [1.5, 2, 5].forEach((x) => der(`d5-a1 at ${x}`, f, x, -3 / (x - 1) ** 2)); }
  der('d5-a2', (x) => x * x * Math.sin(x), PI, -PI * PI);
  { const f = (x) => (3 * x - 2) ** 4; [0, 1, 2].forEach((x) => der(`d5-a3 at ${x}`, f, x, 12 * (3 * x - 2) ** 3)); }
  { const f = (x) => sq(x * x - 4 * x + 3); [0, 0.5, 4, 6].forEach((x) => der(`d5-m1 at ${x}`, f, x, (2 * x - 4) / (2 * f(x)))); truthy('d5-m1 rate at 1 blows up', Math.abs(f(1 - 1e-10) / 1e-10) > 1e4); }
  { const f = (x) => x / (x * x + 1); [-2, 0, 0.5, 3].forEach((x) => der(`d5-m2 at ${x}`, f, x, (1 - x * x) / (x * x + 1) ** 2)); }
  // d6
  { const f = (x) => Math.sin(x * x); [-1, 0.3, 2].forEach((x) => der(`d6-u2 at ${x}`, f, x, 2 * x * Math.cos(x * x))); }
  { const f = (x) => Math.cos(x) ** 3; [0.2, 1, 2.5].forEach((x) => der(`d6-a1 at ${x}`, f, x, -3 * Math.sin(x) * Math.cos(x) ** 2)); }
  der('d6-a2', (x) => sq(1 + Math.sin(x)), 0, 0.5);
  approx('d6-m1', -1 * 3, -3, 1e-12);
  // d7
  { const f = (x) => x ** 3 + x; approx('d7-u2 preimage', f(1), 2, 1e-12); der('d7-u2 f\'(1)', f, 1, 4); }
  der('d7-a1 arctan\'(1)', atan, 1, 0.5); der('d7-a1 tan\'(pi/4)', Math.tan, PI / 4, 2);
  { const g = (y) => sq(y - 1); der('d7-a2', g, 5, 0.25); }
  { const f = (x) => x + Math.sin(x); [-1, 0, 1, 2].forEach((k) => { const x = PI + 2 * k * PI; approx(`d7-m1 f(x_${k})`, f(x), x, 1e-9); der(`d7-m1 f'(x_${k})=0`, f, x, 0); }); der('d7-m1 f\'(0)', f, 0, 2); }
  { const f = (x) => x ** 5 + x ** 3 + x; approx('d7-m2 preimage', f(1), 3, 1e-12); der('d7-m2 f\'(1)', f, 1, 9); approx('d7-m2 trap f\'(3)', 5 * 81 + 27 + 1, 433, 1e-12); }
  // d8
  [-2, 0, 0.7].forEach((x) => der(`d8-u2 at ${x}`, (t) => atan(2 * t), x, 2 / (1 + 4 * x * x)));
  der('d8-u3', cbrt, 8, 1 / 12);
  der('d8-a1', (x) => x * sq(x), 4, 3);
  [-1, 0.5, 2].forEach((x) => der(`d8-a2 at ${x}`, (t) => cbrt(t * t + 1), x, 2 * x / (3 * cbrt((x * x + 1) ** 2))));
  [0.5, 1, 4].forEach((x) => der(`d8-a3 at ${x}`, (t) => atan(sq(t)), x, 1 / (2 * sq(x) * (1 + x))));
  [-3, -0.5, 0.5, 2].forEach((x) => der(`d8-m2 at ${x}`, (t) => atan(1 / t), x, -1 / (1 + x * x)));
  // d9
  der('d9-u3', (x) => x * x - 4 * x + 3, 2, 0);
  der('d9-a1', (x) => x ** 3 - x, sq(3) / 3, 0); truthy('d9-a1 in ]0,1[', sq(3) / 3 > 0 && sq(3) / 3 < 1);
  { let m = Infinity; for (let i = 0; i <= 2000; i++) { const x = -50 + i / 20; m = Math.min(m, 3 * x * x + 3); } truthy('d9-m2 f\' >= 3', m >= 3); }
  // d10
  der('d10-u2', (x) => x * x, 2, (9 - 1) / 2);
  { const lo = 1 / (2 * sq(101)), v = sq(101) - 10; truthy('d10-a2 bounds', lo < v && v < 1 / 20); truthy('d10-a2 reversed bound false', !(v < lo)); }
  for (let x = 0.1; x < 20; x += 0.37) truthy(`d10-m1 at ${x.toFixed(2)}`, x / (1 + x * x) < atan(x) && atan(x) < x);
  { let M = 0; for (let i = 0; i <= 3000; i++) { const x = 1 + 3 * i / 3000; M = Math.max(M, 1 / (2 * sq(x))); } approx('d10-a1 max |f\'| on [1,4]', M, 0.5, 1e-9); }
  // d11
  [-3, -1.5, 1.5, 3].forEach((x) => truthy(`d11-u3 increasing outside at ${x}`, D((t) => t ** 3 - 3 * t, x) > 0));
  [-0.5, 0, 0.5].forEach((x) => truthy(`d11-u3 decreasing inside at ${x}`, D((t) => t ** 3 - 3 * t, x) < 0));
  [0.5, 1, 3].forEach((x) => approx(`d11-a3 positive side ${x}`, atan(x) + atan(1 / x), PI / 2, 1e-12));
  [-0.5, -1, -3].forEach((x) => approx(`d11-a3 negative side ${x}`, atan(x) + atan(1 / x), -PI / 2, 1e-12));
  { const f = (x) => x ** 3 - 3 * x + 1; let roots = 0; for (let i = 0; i < 4000; i++) { const a = -5 + i / 400, b = a + 1 / 400; if (f(a) * f(b) < 0) roots++; } approx('d11-m2 root count', roots, 3, 0); approx('d11-m2 f(-1)', f(-1), 3, 1e-12); approx('d11-m2 f(1)', f(1), -1, 1e-12); }
  // d12
  same('d12-a1 axis x=2', (x) => (4 - x) ** 2 - 4 * (4 - x) + 1, (x) => x * x - 4 * x + 1, -5, 5);
  { const f = (x) => (x + 1) / (x - 1); [-3, 0, 0.5, 2, 7].forEach((x) => approx(`d12-a2 centre at ${x}`, f(2 - x) + f(x), 2, 1e-12)); }
  { const f = (x) => Math.sin(2 * x) + Math.cos(3 * x); [0.3, 1.1, 2].forEach((x) => { approx(`d12-m1 2pi period at ${x}`, f(x + 2 * PI), f(x), 1e-9); });
    truthy('d12-m1 pi not a period', Math.abs(f(0.3 + PI) - f(0.3)) > 1e-3); truthy('d12-m1 2pi/3 not a period', Math.abs(f(0.3 + 2 * PI / 3) - f(0.3)) > 1e-3);
    // no positive period below 2pi (sampled)
    for (let T = 0.05; T < 2 * PI - 0.05; T += 0.01) { let d = 0; for (let x = 0; x < 6.3; x += 0.37) d = Math.max(d, Math.abs(f(x + T) - f(x))); truthy(`d12-m1 T=${T.toFixed(2)} not a period`, d > 1e-6); } }
  truthy('d12-u3 pi/2 not a period of sin 2x', Math.abs(Math.sin(2 * (0.3 + PI / 2)) - Math.sin(0.6)) > 1e-3);
  // d13
  { const f = (x) => x ** 3 - 3 * x * x; approx('d13-a1 f(1)', f(1), -2, 1e-12); truthy('d13-a1 f\'\' sign change', 6 * 0.9 - 6 < 0 && 6 * 1.1 - 6 > 0); }
  [1e3, 1e6].forEach((X) => approx(`d13-a2 f(x)-x at ${X}`, (X * X + 1) / X - X, 0, 1e-2));
  approx('d13-u3 horizontal', (2e7 + 1) / (1e7 - 3), 2, 1e-5);
  // d14
  prim('d14-u2', (x) => x ** 4 / 4, (x) => x ** 3, -2, 2);
  prim('d14-u3', (x) => Math.sin(2 * x) / 2, (x) => Math.cos(2 * x), -2, 2);
  prim('d14-a1', (x) => 1 - 1 / x, (x) => 1 / (x * x), 0.5, 4); approx('d14-a1 F(1)', 1 - 1, 0, 1e-12);
  prim('d14-a2', (x) => -1 / (1 + x * x), (x) => 2 * x / (1 + x * x) ** 2, -3, 3);
  prim('d14-a3', (x) => atan(2 * x) / 2, (x) => 1 / (1 + 4 * x * x), -3, 3);
  prim('d14-m1', (x) => sq(x * x + 1), (x) => x / sq(x * x + 1), -3, 3);
  prim('d14-m2', (x) => (1 - Math.cos(x) ** 3) / 3, (x) => Math.sin(x) * Math.cos(x) ** 2, -3, 3); approx('d14-m2 G(0)', (1 - 1) / 3, 0, 1e-12);

  // Challenge 1
  const fA = (x) => (x >= 0 ? -x + sq(x * x + 1) : (4 / PI) * atan(-x + sq(x * x + 1)));
  approx('ch1-q1 left limit', fA(-1e-9), 1, 1e-6); approx('ch1 f(0)', fA(0), 1, 1e-12);
  der('ch1-q2 right derivative', fA, 0, -1, '+');
  der('ch1-q3 left derivative', fA, 0, -2 / PI, '-');
  for (let x = 0.05; x < 30; x += 0.4) truthy(`ch1-q5 f' < 0 at ${x.toFixed(2)}`, D(fA, x) < 0);
  approx('ch1-q5 limit', fA(1e6), 0, 1e-5);
  approx('ch1-q6 f(3/4)', fA(0.75), 0.5, 1e-12); der('ch1-q6 f\'(3/4)', fA, 0.75, -0.4);
  approx('ch1-q6 trap 1/f\'(1/2)', 1 / D(fA, 0.5), -(5 + sq(5)) / 4, 1e-4);
  // Challenge 2
  approx('ch2-q1 f(1)', fA(1), sq(2) - 1, 1e-12); approx('ch2-q1 f(1/4)', fA(0.25), (sq(17) - 1) / 4, 1e-12);
  truthy('ch2-q1 f(I) in I', fA(1) >= 0.25 && fA(0.25) <= 1);
  { let M = 0, m = Infinity; for (let i = 0; i <= 3000; i++) { const x = 0.25 + 0.75 * i / 3000, d = Math.abs(1 - x / sq(x * x + 1)); M = Math.max(M, d); m = Math.min(m, d); }
    approx('ch2-q2 max |f\'|', M, 1 - 1 / sq(17), 1e-9); truthy('ch2-q2 <= 4/5', M <= 0.8); truthy('ch2-q2 1/2 fails', M > 0.5); approx('ch2-q2 min |f\'|', m, 1 - sq(2) / 2, 1e-9); }
  approx('ch2-q3 fixed point', fA(sq(3) / 3), sq(3) / 3, 1e-12);
  approx('ch2-q3 trap 1/2', fA(0.5), (sq(5) - 1) / 2, 1e-12); approx('ch2-q3 trap sqrt2/2', fA(sq(2) / 2), (sq(6) - sq(2)) / 2, 1e-12);
  { let u = 1; const l = sq(3) / 3; for (let n = 0; n <= 40; n++) { truthy(`ch2-q4 u${n} in I`, u >= 0.25 && u <= 1); truthy(`ch2-q4 bound n=${n}`, Math.abs(u - l) <= 0.8 ** n * (1 - l) + 1e-15); u = fA(u); } approx('ch2-q4 limit', u, l, 1e-3); }
  for (let x = 0.1; x < PI / 2; x += 0.1) approx(`ch2-q5 at ${x.toFixed(1)}`, fA(1 / Math.tan(x)), Math.tan(x / 2), 1e-9);
  approx('ch2-q6 u1', fA(1), Math.tan(PI / 8), 1e-12);
  { let u = 1, a = 1; for (let n = 0; n <= 20; n++) { approx(`ch2 closed form u${n}`, u, Math.tan(PI * a / 2 ** (n + 2)), 1e-9); u = fA(u); a = 2 ** (n + 1) - a; } }
  // Challenge 3
  const g3 = (x) => x + 1 / (x + 1);
  [-3, -1.5, -0.5, 0.5, 2].forEach((x) => der(`ch3-q1 at ${x}`, g3, x, x * (x + 2) / (x + 1) ** 2));
  approx('ch3-q2 f(-2)', g3(-2), -3, 1e-12); approx('ch3-q2 f(0)', g3(0), 1, 1e-12);
  [-4, -2.5, -1.5, -0.5, 0.5, 3].forEach((x) => approx(`ch3-q3 centre at ${x}`, g3(-2 - x) + g3(x), -2, 1e-9));
  approx('ch3-q4 oblique', g3(1e6) - 1e6, 0, 1e-5);
  [-3, -1.5, -0.5, 0, 2].forEach((x) => approx(`ch3-q5 f'' at ${x}`, (D(g3, x + 1e-4) - D(g3, x - 1e-4)) / 2e-4, 2 / (x + 1) ** 3, 2e-2));
  prim('ch3-q6', (x) => x + 1 / (x + 1) - 1, (x) => 1 - 1 / (x + 1) ** 2, -0.9, 4); approx('ch3-q6 F(0)', 0 + 1 - 1, 0, 1e-12);
  same('ch3-q6 simplified', (x) => x + 1 / (x + 1) - 1, (x) => x * x / (x + 1), -0.9, 4);

  // Flashcards / recall numeric claims
  der('r-d1-2', (x) => x * x, 2, 4); der('r-d1-3', Math.sin, 0, 1);
  approx('r-d2-2', 3 + 0.06 / 6, 3.01, 1e-12);
  der('r-d5-2', (x) => (x - 1) / (x + 1), 2, 2 / 9);
  [0.4, 1.3].forEach((x) => der(`r-d6-2 at ${x}`, (t) => Math.cos(3 * t * t + 1), x, -6 * x * Math.sin(3 * x * x + 1)));
  approx('r-d6-3', -3 * 4, -12, 1e-12);
  { const f = (x) => x ** 3 + 2 * x; approx('r-d7-2 preimage', f(1), 3, 1e-12); der('r-d7-2 slope', f, 1, 5); }
  [0.5, 2].forEach((x) => der(`r-d8-1 at ${x}`, (t) => atan(t * t), x, 2 * x / (1 + x ** 4)));
  der('r-d8-2', (x) => x ** 0.25, 16, 1 / 32);
  { const v = sq(26) - 5; truthy('r-d10-3 bounds', 1 / (2 * sq(26)) < v && v < 0.1); }
  approx('r-d12-2', 2 * PI / (1 / 3), 6 * PI, 1e-12);
  { const f = (x) => x ** 3 + 3 * x * x; approx('r-d13-2', f(-1), 2, 1e-12); }
  prim('r-d14-2', (x) => -Math.cos(3 * x) / 3, (x) => Math.sin(3 * x), -2, 2);
  approx('r-d14-3 F(1)', 1 + 1 - 2, 0, 1e-12);
};
