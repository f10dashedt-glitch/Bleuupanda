/* Independent numerical check of every antiderivative in the Primitives course.
   Called by suites/tools/verify.js primitives. Functions are retyped here, nothing is read from the course text.
   `prim` checks F' = f at many points of the interval with a central difference quotient; `notPrim` checks that a
   distractor fails somewhere; `approx` recomputes the values asked for (conditions, F(1), F(π)…). */
module.exports = function ({ num, err }) {
  const { exp, log: ln, sin, cos, tan, atan, sqrt, cbrt, abs, PI, E } = Math;
  const D = (F, x) => { const h = 1e-5 * Math.max(1, abs(x)); return (F(x + h) - F(x - h)) / (2 * h); };
  const grid = (a, b, n = 41) => { const out = []; for (let i = 1; i < n; i++) out.push(a + (b - a) * i / n); return out; };
  const R = grid(-3, 3), Rp = grid(0.05, 4), Rm = grid(-4, -0.05), T = grid(-1.4, 1.4);
  const close = (a, b) => abs(a - b) <= 1e-5 * Math.max(1, abs(b));
  const prim = (id, F, f, xs) => { num.push(id); const bad = xs.find((x) => !close(D(F, x), f(x))); if (bad !== undefined) err(`MATH ${id}: F'(${bad}) = ${D(F, bad)} but f = ${f(bad)}`); };
  const notPrim = (id, F, f, xs) => { num.push(id); if (xs.every((x) => close(D(F, x), f(x)))) err(`MATH ${id}: distractor is also an antiderivative`); };
  const approx = (id, got, want, tol) => { num.push(id); if (!(abs(got - want) <= (tol || 1e-9) * Math.max(1, abs(want)))) err(`MATH ${id}: computed ${got}, content says ${want}`); };
  const truthy = (id, cond) => { num.push(id); if (!cond) err(`MATH ${id}: claim is false`); };

  // p1 · definition
  prim('p1-u2', (x) => x ** 3 - 2 * x, (x) => 3 * x * x - 2, R);
  prim('p1-u3', (x) => sin(x) + 5, cos, R);
  prim('p1-a1', (x) => x ** 4 + x * x - 7, (x) => 4 * x ** 3 + 2 * x, R);
  prim('p1-a2', (x) => x * exp(x) - exp(x), (x) => x * exp(x), R);
  prim('p1-m1 ln x', ln, (x) => 1 / x, Rp);
  prim('p1-m1 ln 3x', (x) => ln(3 * x), (x) => 1 / x, Rp);
  prim('p1-m2', (x) => x * abs(x) / 2, abs, R);
  notPrim('p1-m2 distractor x²/2', (x) => x * x / 2, abs, R);
  // p2 · existence and the antiderivative vanishing at a
  prim('p2-a1', (x) => (x ** 3 - 1) / 3, (x) => x * x, R); approx('p2-a1 F(1)=0', (1 - 1) / 3, 0);
  { // G(x) = ∫_0^{x²} e^{-t²} dt, G'(x) = 2x e^{-x⁴}; Simpson integration
    const I = (b) => { const n = 2000, h = b / n; let s = 1 + exp(-b * b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * exp(-((i * h) ** 2)); return s * h / 3; };
    prim('p2-a2', (x) => I(x * x), (x) => 2 * x * exp(-(x ** 4)), grid(-1.5, 1.5, 13));
  }
  prim('p2-m2', (x) => ln(x * x) - ln(1), (x) => 2 / x, Rp);
  // p3 · F + c
  prim('p3-a1', (x) => x * x + 3 * x - sqrt(2), (x) => 2 * x + 3, R);
  approx('p3-a2 sin² + cos²', sin(0.7) ** 2 + cos(0.7) ** 2, 1);
  prim('p3-a2 F', (x) => sin(x) ** 2, (x) => 2 * sin(x) * cos(x), R);
  prim('p3-a2 G', (x) => -(cos(x) ** 2), (x) => 2 * sin(x) * cos(x), R);
  prim('p3-m1 x<0', (x) => -1 / x + 1, (x) => 1 / (x * x), Rm);
  prim('p3-m1 x>0', (x) => -1 / x + 5, (x) => 1 / (x * x), Rp);
  // p4 · initial condition
  approx('p4-u2', 0 ** 2 + 5, 5);
  prim('p4-a1', (x) => x ** 3 - x * x + x + 1, (x) => 3 * x * x - 2 * x + 1, R); approx('p4-a1 F(1)', 1 - 1 + 1 + 1, 2);
  prim('p4-a2', (x) => (exp(2 * x) + 1) / 2, (x) => exp(2 * x), R); approx('p4-a2 F(0)', (1 + 1) / 2, 1);
  approx('p4-m1 F(e)', ln(E) - 1, 0);
  approx('p4-m2 F(π/2)', sin(PI / 2) + 2, 3);
  // p5 · linearity
  prim('p5-u2', (x) => x ** 5 - 3 * x, (x) => 5 * x ** 4 - 3, R);
  notPrim('p5-u2 distractor 5x⁵-3x', (x) => 5 * x ** 5 - 3 * x, (x) => 5 * x ** 4 - 3, R);
  notPrim('p5-u3 x⁴/4 not prim of x²', (x) => x ** 4 / 4, (x) => x * x, R);
  prim('p5-a1', (x) => 3 * exp(x) - 2 * sin(x) + ln(x), (x) => 3 * exp(x) - 2 * cos(x) + 1 / x, Rp);
  prim('p5-a2', (x) => x ** 3 / 3 + x * x + x, (x) => (x + 1) ** 2, R);
  approx('p5-a2 (x+1)³/3 differs by 1/3', (0.8 + 1) ** 3 / 3 - (0.8 ** 3 / 3 + 0.64 + 0.8), 1 / 3);
  notPrim('p5-m1 claim', (x) => x * x / 2 * sin(x), (x) => x * cos(x), R);
  prim('p5-m1 x sin x + cos x', (x) => x * sin(x) + cos(x), (x) => x * cos(x), R);
  approx('p5-m2 3F(0)-G(0)', 3 * 1 - 2, 1);
  // p6 · powers
  prim('p6-u2', (x) => -1 / (2 * x * x), (x) => 1 / x ** 3, Rp);
  prim('p6-a1', (x) => 2 / 3 * x * sqrt(x), sqrt, Rp);
  notPrim('p6-a1 distractor 3/2', (x) => 1.5 * x * sqrt(x), sqrt, Rp);
  prim('p6-a2', (x) => 0.75 * cbrt(x ** 4), cbrt, Rp);
  prim('p6-m1', (x) => x - 1 / x, (x) => (x * x + 1) / (x * x), Rp);
  prim('p6-m2', (x) => 2 * sqrt(x) + 0.4 * x * x * sqrt(x), (x) => 1 / sqrt(x) + x * sqrt(x), Rp);
  // p7 · ln and exponentials
  prim('p7-u1', (x) => ln(-x), (x) => 1 / x, Rm);
  prim('p7-u2', (x) => exp(3 * x) / 3, (x) => exp(3 * x), R);
  prim('p7-u3', (x) => 2 ** x / ln(2), (x) => 2 ** x, R);
  prim('p7-a1', (x) => -exp(-x) + ln(x), (x) => exp(-x) + 1 / x, Rp);
  approx('p7-a2 F(-1)', ln(1) + 2, 2);
  prim('p7-m1', (x) => (exp(2 * x) - exp(-2 * x)) / 2, (x) => exp(2 * x) + exp(-2 * x), R);
  prim('p7-m2', (x) => (3 * E) ** x / (1 + ln(3)), (x) => 3 ** x * exp(x), R);
  // p8 · trigonometry and arctan
  prim('p8-u2', (x) => sin(3 * x) / 3, (x) => cos(3 * x), R);
  prim('p8-u3', atan, (x) => 1 / (1 + x * x), R);
  prim('p8-a1', (x) => -0.5 * cos(2 * x - PI / 3), (x) => sin(2 * x - PI / 3), R);
  prim('p8-a2', tan, (x) => 1 / cos(x) ** 2, T);
  prim('p8-m1', (x) => tan(x) - x, (x) => tan(x) ** 2, T);
  approx('p8-m2 F(1)', atan(1) - PI / 4, 0);
  // p9 · u'u^r
  prim('p9-u2', (x) => (x * x + 1) ** 4 / 4, (x) => 2 * x * (x * x + 1) ** 3, grid(-1.5, 1.5));
  prim('p9-u3', (x) => -1 / (x * x + 1), (x) => 2 * x / (x * x + 1) ** 2, R);
  prim('p9-a1', (x) => sin(x) ** 4 / 4, (x) => cos(x) * sin(x) ** 3, R);
  prim('p9-a2', (x) => sqrt(x * x + 1), (x) => x / sqrt(x * x + 1), R);
  prim('p9-m1', (x) => ln(x) ** 2 / 2, (x) => ln(x) / x, Rp);
  prim('p9-m2', (x) => -1 / (4 * (2 * x + 1) ** 2), (x) => 1 / (2 * x + 1) ** 3, grid(-0.45, 3));
  // p10 · u'/u
  prim('p10-u2', (x) => ln(x * x + 1), (x) => 2 * x / (x * x + 1), R);
  prim('p10-a1', (x) => -ln(cos(x)), tan, T);
  prim('p10-a2', (x) => ln(ln(x)), (x) => 1 / (x * ln(x)), grid(1.05, 6));
  prim('p10-m1', (x) => 1.5 * ln(1 - 2 * x), (x) => 3 / (2 * x - 1), grid(-4, 0.45));
  prim('p10-m2', (x) => ln((exp(x) + 1) / 2), (x) => exp(x) / (exp(x) + 1), R); approx('p10-m2 F(0)', ln((1 + 1) / 2), 0);
  // p11 · other composite forms
  prim('p11-u2', (x) => exp(x * x + x), (x) => (2 * x + 1) * exp(x * x + x), grid(-2, 1.5));
  prim('p11-u3', (x) => sin(x * x), (x) => 2 * x * cos(x * x), R);
  prim('p11-a1', (x) => atan(2 * x) / 2, (x) => 1 / (1 + 4 * x * x), R);
  notPrim('p11-a1 distractor arctan 2x', (x) => atan(2 * x), (x) => 1 / (1 + 4 * x * x), R);
  prim('p11-a2', (x) => -0.5 * cos(x * x), (x) => x * sin(x * x), R);
  prim('p11-m1', (x) => -exp(1 / x), (x) => exp(1 / x) / (x * x), grid(0.3, 4));
  prim('p11-m2', (x) => 2 ** sin(x) / ln(2), (x) => cos(x) * 2 ** sin(x), R);
  // p12 · methods
  prim('p12-u2', (x) => ln(x * x + 1) / 2, (x) => x / (x * x + 1), R);
  notPrim('p12-u3 claim', (x) => ln(x * x + 1) / (2 * x), (x) => 1 / (x * x + 1), Rp);
  prim('p12-a1', (x) => x + ln(x + 1), (x) => (x + 2) / (x + 1), grid(-0.95, 4));
  prim('p12-a2', (x) => x / 2 - sin(2 * x) / 4, (x) => sin(x) ** 2, R);
  prim('p12-m1', (x) => 2 * x + ln(x + 1), (x) => (2 * x + 3) / (x + 1), grid(-0.95, 4));
  prim('p12-m2', (x) => -cos(2 * x) / 4, (x) => sin(x) * cos(x), R);
  approx('p12-m2 sin²/2 differs by 1/4', sin(0.9) ** 2 / 2 - (-cos(1.8) / 4), 0.25);
  // p13 · checking and traps
  notPrim('p13-u2 1/F with f=1', (x) => 1 / x, () => 1, Rp);
  prim('p13-u3', (x) => -1 / x, (x) => 1 / (x * x), Rp);
  notPrim('p13-u3 claim ln x²', (x) => ln(x * x), (x) => 1 / (x * x), Rp);
  prim('p13-a1', (x) => x * ln(x) - x, ln, Rp);
  prim('p13-a2', (x) => ln(-x) + 7, (x) => 1 / x, Rm);
  prim('p13-m1', (x) => ln(2 * x + 1) / 2, (x) => 1 / (2 * x + 1), grid(-0.45, 4));
  prim('p13-m2 x<0', (x) => ln(abs(x)) + 5, (x) => 1 / x, Rm);

  // Challenge 1 · x/(x²+1), F(0)=1
  { const F = (x) => ln(x * x + 1) / 2 + 1, f = (x) => x / (x * x + 1);
    prim('ch1-q3/q4', F, f, R); approx('ch1-q4 F(0)', F(0), 1);
    approx('ch1-q6 F(1)', F(1), ln(2) / 2 + 1); approx('ch1-q6 ≈1,35', Math.round(F(1) * 100) / 100, 1.35);
    approx('ch1-q6 distractor ln2+1 ≈1,69', Math.round((ln(2) + 1) * 100) / 100, 1.69);
    approx('ch1-q6 distractor ½ln2 ≈0,35', Math.round(ln(2) / 2 * 100) / 100, 0.35);
    approx('ch1-q6 distractor ½ln2−1 ≈−0,65', Math.round((ln(2) / 2 - 1) * 100) / 100, -0.65); }
  // Challenge 2 · (x+2)/(x+1)
  { const f = (x) => (x + 2) / (x + 1);
    truthy('ch2-q1 decomposition', [-3, -0.5, 0, 2].every((x) => close(f(x), 1 + 1 / (x + 1))));
    prim('ch2-q2/q3', (x) => x + ln(x + 1), f, grid(-0.95, 4)); approx('ch2-q3 F(0)', 0 + ln(1), 0);
    approx('ch2-q4 F(e−1)', (E - 1) + ln(E), E);
    prim('ch2-q5/q6', (x) => x + ln(-x - 1), f, grid(-5, -1.05)); }
  // Challenge 3 · trigonometry
  { const F = (x) => x / 2 + sin(2 * x) / 4;
    truthy('ch3-q1 linearisation', grid(-3, 3, 9).every((x) => close(cos(x) ** 2, (1 + cos(2 * x)) / 2)));
    prim('ch3-q2', F, (x) => cos(x) ** 2, R); approx('ch3-q3 F(0)', F(0), 0); approx('ch3-q3 F(π)', F(PI), PI / 2);
    prim('ch3-q4', (x) => -(cos(x) ** 3) / 3, (x) => sin(x) * cos(x) ** 2, R);
    prim('ch3-q5', (x) => -ln(-cos(x)), tan, grid(PI / 2 + 0.1, 3 * PI / 2 - 0.1));
    truthy('ch3-q6 H = F', grid(-3, 3, 9).every((x) => close((x + sin(x) * cos(x)) / 2, F(x)))); }
};
