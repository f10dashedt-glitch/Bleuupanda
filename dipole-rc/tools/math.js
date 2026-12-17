/* Independent numerical recomputation of every numeric answer in the Dipôle RC course.
   Called by suites/tools/verify.js dipole-rc. Values are retyped here in SI units: nothing is read from the course
   text. `approx` compares with a relative tolerance that matches the rounding shown to the student; `differs`
   checks that a distractor is not numerically equal to the answer. Exponential solutions are also checked
   against a direct numerical integration of the differential equation (explicit Euler, small step). */
module.exports = function ({ num, err }) {
  const exp = Math.exp, ln = Math.log;
  const approx = (id, got, want, tol) => { num.push(id); if (!(Math.abs(got - want) <= (tol || 1e-9) * Math.max(1e-30, Math.abs(want)))) err(`MATH ${id}: computed ${got}, content says ${want}`); };
  const differs = (id, a, b) => { num.push(id); if (Math.abs(a - b) <= 1e-3 * Math.max(Math.abs(a), Math.abs(b))) err(`MATH ${id}: distractor equals the answer (${a})`); };
  const truthy = (id, cond) => { num.push(id); if (!cond) err(`MATH ${id}: claim is false`); };
  // Integrate tau*u' = target - u from u0 over time t (Euler, 2e5 steps) to cross-check closed forms.
  const euler = (u0, target, tau, t) => { const n = 200000, h = t / n; let u = u0; for (let i = 0; i < n; i++) u += h * (target - u) / tau; return u; };
  const series = (...c) => 1 / c.reduce((s, x) => s + 1 / x, 0);
  const par = (...c) => c.reduce((s, x) => s + x, 0);
  const u = 1e-6, m = 1e-3, k = 1e3, n = 1e-9;

  // r1 · charges
  approx('r1-u2 qB=-qA', -5 * u, -5e-6);
  approx('r1-m2 N=q/e', 12 * u / 1.6e-19, 7.5e13);
  differs('r1-m2 distractor 2q/e', 2 * 12 * u / 1.6e-19, 7.5e13);
  // r2 · i = dq/dt
  approx('r2-a1 dq/dt', 4e-6, 4 * u);
  approx('r2-a2 Δq/Δt', (0 - 30 * u) / (10 * m), -3 * m);
  approx('r2-m2 tangent slope', (0 - 10 * u) / (5 * m), -2 * m);
  { const Q0 = 3e-6, tau = 0.01, t = 0.004, q = (s) => Q0 * exp(-s / tau), h = 1e-8;
    approx('r2-m1 derivative of Q0 e^{-t/τ}', (q(t + h) - q(t - h)) / (2 * h), -Q0 / tau * exp(-t / tau), 1e-6); }
  // r3 · q = Cu
  approx('r3-u2 C=q/u', 5 * u / 2.5, 2 * u);
  approx('r3-a1 q=Cu', 470 * u * 12, 5.64 * m);
  approx('r3-m1 q at 9 V', (3 * u / 6) * 9, 4.5 * u);
  approx('r3-m2 C=It/u', (0.5 * m * 20 * m) / 5, 2 * u);
  // r4 · i = C du/dt
  approx('r4-a1', 10 * u * 200, 2 * m);
  approx('r4-a2 t=Cu/I', 100 * u * 10 / (20 * m), 50 * m);
  approx('r4-m1 ramp', 2 * u * (5 / (10 * m)), 1 * m);
  // r5 · series
  approx('r5-a1', series(6 * u, 3 * u), 2 * u);
  approx('r5-a2', series(12 * u, 12 * u, 12 * u), 4 * u);
  { const q = series(6 * u, 3 * u) * 12; approx('r5-m1 q', q, 24 * u); approx('r5-m1 U1', q / (6 * u), 4); approx('r5-m1 U2', q / (3 * u), 8); }
  approx('r5-m2', series(2 * u, 2 * u), 1 * u);
  approx('r5-m2 distractor three in series', series(2 * u, 2 * u, 2 * u), (2 / 3) * u);
  // r6 · parallel
  approx('r6-a1', par(2.2 * u, 4.7 * u, 100 * n), 7 * u);
  approx('r6-a1 distractor series', series(2.2 * u, 4.7 * u, 0.1 * u), 0.094 * u, 0.01);
  approx('r6-a2 Q', par(10 * u, 40 * u) * 6, 300 * u);
  approx('r6-a2 distractor series charge', series(10 * u, 40 * u) * 6, 48 * u);
  approx('r6-m1 shared voltage', (2 * u * 10) / par(2 * u, 3 * u), 4);
  approx('r6-m2', par(series(10 * u, 10 * u), 10 * u), 15 * u);
  approx('r6-m2 distractor', series(10 * u, par(10 * u, 10 * u)), 6.667 * u, 1e-3);
  // r7 · step response
  approx('r7-a1 I0', 6 / (1 * k), 6 * m);
  approx('r7-a2', (6 - 2) / (1 * k), 4 * m);
  // r8 · τ = RC
  approx('r8-a1', 10 * k * 1 * u, 10 * m);
  // r9 · solution
  approx('r9-a2 u(2τ)', 5 * (1 - exp(-2)), 4.32, 2e-3);
  approx('r9-a2 Euler cross-check', euler(0, 5, 0.01, 0.02), 5 * (1 - exp(-2)), 1e-4);
  approx('r9-a2 distractor 5e^-2', 5 * exp(-2), 0.68, 1e-2);
  approx('r9-m2 t99/τ', ln(100), 4.6, 2e-3);
  approx('r9-a1 α', 1 / (10 * k * 1 * u), 100);
  // r9-m3 · Détermination de A et τ: each step of the method, tested at many instants with E = 6 V, R = 2 kΩ, C = 5 µF.
  { const E = 6, Rr = 2 * k, Cc = 5 * u, RC = Rr * Cc;
    const uC = (A, tau) => (t) => A * (1 - exp(-t / tau)), d = (f, t) => (f(t + 1e-9) - f(t - 1e-9)) / 2e-9;
    for (let i = 1; i <= 20; i++) { const t = RC * i / 4, A = 3.7, tau = 0.013;
      approx(`r9-m3 step 1 derivative at t=${i}/4 RC`, d(uC(A, tau), t), (A / tau) * exp(-t / tau), 1e-5);
      approx(`r9-m3 step 3 regrouping at t=${i}/4 RC`, A * (1 - exp(-t / tau)) + RC * (A / tau) * exp(-t / tau), A + A * exp(-t / tau) * (-1 + RC / tau), 1e-12);
      approx(`r9-m3 A=E, tau=RC satisfies the ODE at t=${i}/4 RC`, uC(E, RC)(t) + RC * d(uC(E, RC), t), E, 1e-5); }
    const resid = (A, tau) => Math.max(...[0.1, 0.5, 1, 2, 4].map((x) => Math.abs(uC(A, tau)(x * RC) + RC * d(uC(A, tau), x * RC) - E)));
    truthy('r9-m3 distractor tau=1/RC fails the ODE', resid(E, 1 / RC) > 0.1);
    truthy('r9-m3 distractor A=-E fails the ODE', resid(-E, RC) > 0.1); }
  // r12-m3 · Détermination de B et τ (décharge)
  { const E = 6, RC = 2 * k * 5 * u, uC = (B, tau) => (t) => B * exp(-t / tau), d = (f, t) => (f(t + 1e-9) - f(t - 1e-9)) / 2e-9;
    for (let i = 1; i <= 20; i++) { const t = RC * i / 4, B = 3.7, tau = 0.013;
      approx(`r12-m3 step 1 derivative at t=${i}/4 RC`, d(uC(B, tau), t), -(B / tau) * exp(-t / tau), 1e-5);
      approx(`r12-m3 step 3 factoring at t=${i}/4 RC`, B * exp(-t / tau) - RC * (B / tau) * exp(-t / tau), B * exp(-t / tau) * (1 - RC / tau), 1e-9);
      truthy(`r12-m3 B=E, tau=RC satisfies the ODE at t=${i}/4 RC`, Math.abs(uC(E, RC)(t) + RC * d(uC(E, RC), t)) < 1e-6); }
    const resid = (B, tau) => Math.max(...[0.1, 0.5, 1, 2].map((x) => Math.abs(uC(B, tau)(x * RC) + RC * d(uC(B, tau), x * RC))));
    truthy('r12-m3 B=E, tau=RC: residual ~ 0', resid(E, RC) < 1e-5);
    truthy('r12-m3 any B with tau=RC satisfies the ODE (B is not fixed by it)', resid(2.5, RC) < 1e-5 && resid(-E, RC) < 1e-5);
    truthy('r12-m3 initial condition u_C(0)=B', uC(E, RC)(0) === E);
    truthy('r12-m3 distractor tau=1/RC fails the ODE', resid(E, 1 / RC) > 0.1);
    truthy('r12-m3 distractor B=0 gives no discharge', uC(0, RC)(0) === 0 && E !== 0); }
  // r10 · time constant
  approx('r10-u1 1-e^-1', 1 - exp(-1), 0.63, 5e-3);
  approx('r10-u3 1-e^-5', 1 - exp(-5), 0.993, 1e-3);
  approx('r10-a1 0.63E', 0.63 * 5, 3.15); approx('r10-a1 C', 10 * m / (10 * k), 1 * u);
  approx('r10-a2 C2', 1.3 / 2200, 0.59 * m, 2e-3); approx('r10-a2 C1', 0.4 / 2200, 0.18 * m, 2e-2);
  approx('r10-m2', 0.63 * 12, 7.56);
  approx('r10-u1 half at τ ln2', ln(2), 0.69, 5e-3);
  // r11 · charging current
  approx('r11-u2 e^-1', exp(-1), 0.37, 1e-2);
  approx('r11-a1', 12 / (4 * k), 3 * m);
  { const tau = 1 * k * 100 * u; approx('r11-m1 τ', tau, 0.1); approx('r11-m1 i(0.2)', (10 / k) * exp(-0.2 / tau), 1.35 * m, 3e-3);
    approx('r11-m1 distractor 10(1-e^-2)', (10 / k) * (1 - exp(-2)), 8.65 * m, 3e-3); approx('r11-m1 distractor e^-1', (10 / k) * exp(-1), 3.68 * m, 1e-3); }
  // r12 · discharge
  approx('r12-a1', 10 * exp(-1), 3.7, 1e-2);
  approx('r12-a1 Euler cross-check', euler(10, 0, 1, 1), 10 * exp(-1), 1e-4);
  approx('r12-a2 R2', 2 * m / (50 * u), 40);
  approx('r12-m1', 0.5 * ln(4), 0.69, 5e-3); approx('r12-m1 distractor ln(4/3)', 0.5 * ln(4 / 3), 0.14, 3e-2);
  approx('r12-m2', -6 / 40, -150 * m);
  // r13 · periodic
  { const tau = 1 * k * 1 * u; approx('r13-a1 fmax', 1 / (10 * tau), 100); }
  approx('r13-a2', -6 / (1 * k), -6 * m);
  approx('r13-m1 u(7 ms)', 6 * (1 - exp(-5)) * exp(-(7 - 5) / 2), 2.2, 1e-2);
  approx('r13-m1 distractor τ1', 6 * exp(-2), 0.81, 1e-2);
  approx('r13-m1 distractor from t=0', 6 * exp(-7 / 2), 0.18, 1e-2);
  // r14 · energy
  approx('r14-a1', 0.5 * 100 * u * 144, 7.2 * m);
  approx('r14-a2 t1', 1800 * 2 / 100, 36);
  approx('r14-m1 EJ', 0.5 * 1800 * (4 - 2.25), 1575);
  approx('r14-m1 distractor square of difference', 0.5 * 1800 * 0.25, 225);
  approx('r14-m1 distractor remaining', 0.5 * 1800 * 2.25, 2025);
  approx('r14-m2 ratio', (0.5 * (2 * 3) ** 2) / (0.5 * 3 ** 2), 4);

  // Challenge 1 (exercise 1)
  approx('ch1 0.63E', 0.63 * 5, 3.15);
  approx('ch1-q4 C', 10 * m / (10 * k), 1 * u);
  approx('ch1-q3 α', 1 / (10 * m), 100);
  approx('ch1-q5 I0', 5 / (10 * k), 0.5 * m);
  approx('ch1-q6 5τ\'', 5 * 20 * k * 1 * u, 100 * m);
  approx('ch1 curve at τ is 0.63E', 5 * (1 - exp(-1)), 3.16, 1e-2);
  // Challenge 2 (exercise 2)
  approx('ch2-q1 0.63U', 0.63 * 6, 3.8, 1e-2);
  approx('ch2-q2 C', 1 * m / 20, 50 * u);
  approx('ch2-q3 u(5τ1)', 6 * (1 - exp(-5)), 5.96, 1e-3);
  approx('ch2-q4 R2', 2 * m / (50 * u), 40);
  { const slope = (0 - 6) / (2 * m); approx('ch2-q5 slope', slope, -3000); approx('ch2-q5 i', 50 * u * slope, -150 * m); approx('ch2-q5 Ohm', -6 / 40, -150 * m); }
  approx('ch2 trace 6e^-0.5 at 6 ms', 6 * exp(-0.5), 3.64, 1e-3);
  approx('ch2 trace at 10 ms', 6 * exp(-5 / 2), 0.49, 1e-2);
  // Challenge 3 (exercise 4)
  approx('ch3-q1 slope I/C', 100 / 1800, 0.056, 1e-2);
  approx('ch3-q2 Q', 1800 * 2, 3600); approx('ch3-q2 t1', 3600 / 100, 36);
  approx('ch3-q3 Ee', 0.5 * 1800 * 4, 3600);
  { const tau = 2 * 1800, dt = tau * ln(2 / 1.5);
    approx('ch3-q4 τ', tau, 3600); approx('ch3-q4 Δt', dt, 1036, 1e-3); approx('ch3-q4 t2', 36 + dt, 1072, 1e-3);
    approx('ch3-q4 Euler cross-check', euler(2, 0, tau, dt), 1.5, 1e-4);
    approx('ch3-q4 distractor linear', 36 + 0.25 * tau, 936);
    approx('ch3-q5 P', 1575 / dt, 1.52, 3e-3);
    approx('ch3-q5 distractor /t2', 1575 / (36 + dt), 1.47, 3e-3);
    approx('ch3-q5 distractor 3600/Δt', 3600 / dt, 3.48, 3e-3);
    approx('ch3-q5 distractor /36', 1575 / 36, 43.8, 2e-3);
    approx('ch3 energy balance', 0.5 * 1800 * (2 ** 2 - 1.5 ** 2), 1575); }
  approx('ch3-q6 lab capacitor τ', 2 * 1 * u, 2 * u);
  // Recall and flashcard numbers
  approx('r-r2-2', 2 * m * 3, 6 * m);
  approx('r-r3-2', 4.7 * u * 10, 47 * u);
  approx('r-r4-2', 2 * u * 3 / (1 * m), 6 * m);
  approx('r-r5-3', series(4 * u, 12 * u), 3 * u);
  approx('r-r6-3', 8 * u * 5, 40 * u);
  approx('r-r8-3', 47 * k * 2.2 * u, 0.10, 4e-2);
  approx('r-r11-3', (9 / (3 * k)) * exp(-1), 1.1 * m, 1e-2);
  approx('r-r12-3', ln(2), 0.69, 5e-3);
  approx('r-r14-3', 0.5 * 10 * u * 100, 0.5 * m);
  // Physical sanity claims stated in the course
  truthy('series C below smallest', series(3 * u, 6 * u) < 3 * u);
  truthy('parallel C above largest', par(3 * u, 6 * u) > 6 * u);
  truthy('larger C charges slower (ex. 3)', 2200 * 0.59 * m > 2200 * 0.18 * m);
  truthy('C2 not fully charged at 3 s (ex. 3)', 1 - exp(-3 / 1.3) < 0.99);
};
