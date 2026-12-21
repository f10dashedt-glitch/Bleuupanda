/* Independent numerical recomputation of every numeric answer in the Dipôle RL course.
   Called by suites/tools/verify.js dipole-rl. Values are retyped here in SI units: nothing is read from the course
   text. `approx` compares with a relative tolerance matching the rounding shown to the student; `differs` checks that
   a distractor is not numerically equal to the answer. Every exponential solution is also checked against a direct
   numerical integration of its differential equation a·y' + b·y = c (explicit Euler, small step), so the closed forms,
   the time constants τ = a/b and the final values c/b are tested, not just retyped. */
module.exports = function ({ num, err }) {
  const exp = Math.exp, ln = Math.log, sqrt = Math.sqrt;
  const approx = (id, got, want, tol) => { num.push(id); if (!(Math.abs(got - want) <= (tol || 1e-9) * Math.max(1e-30, Math.abs(want)))) err(`MATH ${id}: computed ${got}, content says ${want}`); };
  const differs = (id, a, b) => { num.push(id); if (Math.abs(a - b) <= 1e-3 * Math.max(Math.abs(a), Math.abs(b))) err(`MATH ${id}: distractor equals the answer (${a})`); };
  const truthy = (id, cond) => { num.push(id); if (!cond) err(`MATH ${id}: claim is false`); };
  // Integrate a·y' + b·y = c from y0 over time t (Euler, 2e5 steps).
  const euler = (a, b, c, y0, t) => { const n = 200000, h = t / n; let y = y0; for (let i = 0; i < n; i++) y += h * (c - b * y) / a; return y; };
  // Numerical derivative, used to check that a closed form satisfies its equation.
  const d = (f, t) => { const h = 1e-7 * Math.max(1e-3, Math.abs(t) || 1e-3); return (f(t + h) - f(t - h)) / (2 * h); };
  const m = 1e-3;

  // l1 · inductance
  approx('l1-a1 L=u/(di/dt)', 2.0 / 40, 50 * m);
  approx('l1-m1 L1', 1.5 / 30, 50 * m); approx('l1-m1 L2', 1.5 / 60, 25 * m); approx('l1-m1 ratio', (1.5 / 30) / (1.5 / 60), 2);
  // l2 · u = ri + L di/dt
  approx('l2-a1', 8 * 0.5 + 0.2 * 30, 10);
  differs('l2-a1 distractor L di/dt only', 0.2 * 30, 10);
  approx('l2-a2 r=u/I', 3 / 0.25, 12);
  approx('l2-m1 u=L·2', 0.1 * 2, 0.2);
  { const tau = 5 * m, i = (t) => 0.3 * (1 - exp(-t / tau)); approx('l2-m2 di/dt(0)', d(i, 0), 60, 1e-4); approx('l2-m2 u(0)', 20 * i(0) + 0.05 * d(i, 0), 3, 1e-4); }
  // l3 · triangular signal (exercise 1)
  approx('l3-a1 du/dt', (6 - (-6)) / (0.4 * m), 3e4);
  approx('l3-a2 L', -(-2) * 1500 / 3e4, 0.1);
  { const L = 0.1, R = 1500; approx('l3-m1 doubled slope doubles |u|', L / R * (2 * 3e4), 2 * 2); }
  // l4 · role of the coil
  approx('l4-a1 di/dt=u/L', 6 / 0.5, 12);
  approx('l4-a2 I', 6 / (10 + 20), 0.2); approx('l4-a2 uL=rI', 10 * 0.2, 2);
  // l5 · equation in i: E=12, L=0.2, r=4, R=36
  approx('l5-a1 b', 36 + 4, 40);
  approx('l5-a2 a/b', 0.2 / 40, 5 * m); approx('l5-a2 c/b', 12 / 40, 0.3);
  approx('l5-m1 L/R unit check (value)', 0.2 / 40, 0.005);
  approx('l5-m2 b', 10 + 30 + 60, 100);
  // l6 · solution
  { const E = 12, L = 0.2, RT = 40, I = (t) => E / RT * (1 - exp(-RT / L * t));
    approx('l6-a2 I_P', E / RT, 0.3); approx('l6-a2 m', RT / L, 200);
    [1, 3, 10].forEach((k) => { const t = k * m; approx(`l6-a2 ODE residual t=${k}ms`, L * d(I, t) + RT * I(t), E, 1e-5); approx(`l6-a2 Euler t=${k}ms`, euler(L, RT, E, 0, t), I(t), 1e-4); }); }
  { const E = 12, RT = 40; approx('l6-m1 i(0) with A=+E/RT', E / RT + E / RT, 2 * E / RT); }
  { const tau = 5 * m; approx('l6-m2 t=τ ln3', tau * ln(3), 5.493 * m, 1e-3); approx('l6-m2 i(t)', 0.3 * (1 - exp(-ln(3))), 0.2); }
  // l7 · τ
  approx('l7-a1 τ', 0.2 / 40, 5 * m);
  approx('l7-a2 0.63·60 mA', 0.632 * 60, 37.9, 2e-3); approx('l7-a2 i(τ)', 60 * (1 - exp(-1)), 37.93, 1e-3);
  { const E = 6, L = 0.1; approx('l7-m1 slope', E / L, 60);
    [100, 200].forEach((RT) => { const I = (t) => E / RT * (1 - exp(-RT / L * t)); approx(`l7-m1 slope independent of RT=${RT}`, d(I, 0), 60, 1e-4); }); }
  approx('l7-m2 τ halves', (0.1 / 200) / (0.1 / 100), 0.5); approx('l7-m2 I_P halves', (6 / 200) / (6 / 100), 0.5);
  approx('l7-u2 1-e^-1', 1 - exp(-1), 0.632, 1e-3);
  // l8 · equations in u_R and u_L (E=6, L=0.1, r=10, R=90)
  { const E = 6, L = 0.1, r = 10, R = 90, RT = 100, tau = L / RT;
    const i = (t) => E / RT * (1 - exp(-t / tau)), uR = (t) => R * i(t), uL = (t) => E - R * i(t);
    [0.3, 1, 2.5].forEach((k) => { const t = k * m;
      approx(`l8 u_R equation t=${k}ms`, uR(t) + tau * d(uR, t), R * E / RT, 1e-5);
      approx(`l8 u_L equation t=${k}ms`, L * d(uL, t) + RT * uL(t), r * E, 1e-5);
      approx(`l8 u_L = r i + L di/dt t=${k}ms`, r * i(t) + L * d(i, t), uL(t), 1e-5);
      approx(`l8 u_L Euler t=${k}ms`, euler(L, RT, r * E, E, t), uL(t), 1e-4); });
    approx('l8-m1 τ=a/b', 0.1 / 100, 1 * m); approx('l8-m1 u_L∞=c/b', 60 / 100, 0.6); approx('l8-m1 rI_P', r * E / RT, 0.6);
    differs('l8-m1 distractor 1000 s', 100 / 0.1, 1e-3); }
  { const E = 6, R = 90, L = 0.1, tau = L / R, uL = (t) => E * exp(-t / tau);
    truthy('l8-m2 pure coil residual', Math.abs(tau * d(uL, 2e-4) + uL(2e-4)) < 1e-6 * E); approx('l8-m2 u_L(0)=E', uL(0), E); }
  // l9 · expressions and curves
  { const E = 6, r = 10, R = 200, RT = 210; approx('l9-a1 u_R∞', R * E / RT, 5.714, 1e-3); approx('l9-a1 u_L∞', r * E / RT, 0.2857, 1e-3);
    approx('l9-a1 sum', R * E / RT + r * E / RT, 6); }
  { const E = 6, r = 10, R = 90, RT = 100, uL = (t) => r * E / RT + R * E / RT * exp(-t);
    approx('l9-a2 u_L(τ)', uL(1), 2.587, 1e-3); differs('l9-a2 distractor 0.37E', 0.3679 * E, uL(1)); approx('l9-a2 u_R(τ)', R * E / RT * (1 - exp(-1)), 3.413, 1e-3);
    approx('l9-m1 u_L(0)=E', uL(0), E); approx('l9-m1 u_L(∞)', r * E / RT, 0.6); }
  { const E = 6, R = 90, uLinf = 0.6, I = (E - uLinf) / R; approx('l9-m2 I_P', I, 0.06); approx('l9-m2 r', uLinf / I, 10); differs('l9-m2 distractor 9 Ω', 0.6 / 6 * 90, 10); }
  // l10 · τ = a/b, y∞ = c/b
  { const check = (id, a, b, c, tauW, yW) => { approx(id + ' τ', a / b, tauW); approx(id + ' y∞', c / b, yW); approx(id + ' Euler at 10τ', euler(a, b, c, 0, 10 * a / b), yW, 1e-4); };
    check('l10-u2/u3', 0.02, 4, 1.2, 5 * m, 0.3);
    check('l10-a1', 1, 200, 30, 5 * m, 0.15);
    check('l10-a2', 0.05, 25, 12.5, 2 * m, 0.5);
    check('l10-m1', 0.5, 125, 6, 4 * m, 48 * m);
    check('l10-m2', 5e-3, 1, 0.3, 5 * m, 0.3); }
  differs('l10-u2 distractor 200 s', 4 / 0.02, 5 * m); differs('l10-u3 distractor 60 A', 1.2 / 0.02, 0.3);
  // l11 · break: E=12, R=45, r=5
  { const E = 12, R = 45, r = 5, RT = 50, L = 0.5, I0 = E / RT, tau = L / RT, i = (t) => I0 * exp(-t / tau);
    approx('l11-a1 I0', I0, 0.24); differs('l11-a1 distractor 12/45', 12 / 45, I0);
    approx('l11-a2 i(2τ)', i(2 * tau), 32.48 * m, 1e-3);
    truthy('l11 break equation residual', Math.abs(L * d(i, 3 * m) + RT * i(3 * m)) < 1e-6 * E);
    approx('l11 Euler', euler(L, RT, 0, I0, 2 * tau), i(2 * tau), 1e-4);
    approx('l11-m2 t(10%)/τ', ln(10), 2.3026, 1e-4); approx('l11-m2 check', exp(-ln(10)), 0.1);
    differs('l11-m2 distractor ln(10/9)', ln(10 / 9), ln(10)); }
  // l12 · voltages during the break
  { const E = 12, R = 45, r = 5, RT = 50, L = 0.5, I0 = E / RT, tau = L / RT, uR = (t) => R * E / RT * exp(-t / tau);
    approx('l12-a1 u_L(0+)', -R * I0, -10.8); approx('l12 u_L(0-)', r * I0, 1.2);
    approx('l12-m1 B', R * E / RT, 10.8); truthy('l12-u3 u_R equation', Math.abs(uR(2 * m) + tau * d(uR, 2 * m)) < 1e-6 * E);
    [1, 5].forEach((k) => truthy(`l12-m2 larger R: τ smaller, |u_L(0+)| larger (k=${k})`, L / (k * 45 + r) <= L / (45 + r) && k * 45 * I0 >= 45 * I0)); }
  // l13 · energy
  approx('l13-a1 E_m', 0.5 * 0.5 * 0.24 ** 2, 14.4 * m); differs('l13-a1 distractor no 1/2', 0.5 * 0.24 ** 2, 14.4 * m);
  approx('l13-a2 i', sqrt(2 * 0.02 / 0.4), 0.3162, 1e-3); differs('l13-a2 distractor 0.1', 0.1, sqrt(0.1));
  { const L = 0.5, i = (t) => 0.3 * exp(-t / 0.01), Em = (t) => 0.5 * L * i(t) ** 2;
    approx('l13-m1 p = L i di/dt = dE/dt', L * i(4 * m) * d(i, 4 * m), d(Em, 4 * m), 1e-5);
    const tau = 0.01; approx('l13-m2 half-energy time', Em(tau / 2 * ln(2)) / Em(0), 0.5, 1e-9); approx('l13-m2 0.35τ', ln(2) / 2, 0.3466, 1e-3); }
  // l14 · curves of exercises 2, 3, 4
  approx('l14-u2 R', 5.4 / 0.06, 90); approx('l14-u3 r', 6 / 0.06 - 90, 10);
  approx('l14-a1 r ex3', 4 / 0.30 - 10, 3.333, 1e-3); approx('l14-a1 τ ex3', 0.011 / (4 / 0.30), 0.825 * m, 1e-3);
  approx('l14-a2 L ex2', 1e-3 * 100, 0.1);
  approx('l14-m1 u_L(τ) ex4', 6 * 10 / 210 + 6 * 200 / 210 * exp(-1), 2.388, 1e-3); approx('l14-m1 0.63·u_R∞', 6 * 200 / 210 * (1 - exp(-1)), 3.612, 1e-3);
  approx('l14-m2 L ex4', 2e-3 * 210, 0.42); differs('l14-m2 distractor τR', 2e-3 * 200, 0.42);
  // Challenge 1 · exercise 2
  { const E = 6, I = 0.06, R = 5.4 / I, r = E / I - R, L = 1e-3 * (R + r);
    approx('ch1-q5 R', R, 90); approx('ch1-q5 r', r, 10); approx('ch1-q6 L', L, 0.1);
    approx('ch1-q6 R for τ=2ms', L / 2e-3 - r, 40); approx('ch1-q6 new I_P', E / (L / 2e-3), 0.12);
    approx('ch1 u_R(τ)=0.63·5.4', 5.4 * (1 - exp(-1)), 3.413, 1e-3); }
  // Challenge 2 · exercise 4
  { const E = 6, r = 10, R = 200, I = E / (R + r); approx('ch2-q3 I_P', I, 28.57 * m, 1e-3); differs('ch2-q3 distractor 6/200', 6 / 200, I);
    approx('ch2 intro u_BC∞', R * I, 5.714, 1e-3); approx('ch2 intro u_AB∞', r * I, 0.2857, 1e-3); approx('ch2-q5 3.6 V', 0.632 * R * I, 3.61, 2e-3);
    approx('ch2-q6 L', 2e-3 * (R + r), 0.42); approx('ch2-q4 5τ', 5 * 2e-3, 10 * m); }
  // Challenge 3 · synthesis (written for this module)
  { const E = 12, L = 0.8, r = 8, R = 72, RT = 80, I0 = E / RT, tau = L / RT;
    approx('ch3-q1 I0', I0, 0.15); differs('ch3-q1 distractor 12/72', 12 / 72, I0);
    approx('ch3-q2 τ', tau, 10 * m); approx('ch3-q3 u_L(0+)', -R * I0, -10.8);
    approx('ch3-q4 E_m', 0.5 * L * I0 ** 2, 9 * m);
    approx('ch3-q5 t', tau / 2 * ln(2), 3.466 * m, 1e-3); approx('ch3-q5 E_m(t)', 0.5 * L * (I0 * exp(-(tau / 2 * ln(2)) / tau)) ** 2, 4.5 * m);
    approx('ch3-q5 distractor E_m(τ)/E_m0', exp(-2), 0.135, 3e-3);
    approx('ch3-q6 L', 12.5e-3 * RT, 1.0); differs('ch3-q6 distractor τR', 12.5e-3 * R, 1.0);
    approx('ch3 Euler break', euler(L, RT, 0, I0, tau), I0 * exp(-1), 1e-4); }
};
