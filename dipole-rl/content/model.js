/* Dipôle RL · the computed models behind the "Expérience" activities. No DOM.
   Ideal generator, linear coil (L, r), ohmic resistor, ideal diode. SI units inside; `s` converts for display.
   Each mode: (p) => { x, panels, marks, facts }, checked against known values by dipole-rl/tools/verify-lab.js. */
(function (root) {
  'use strict';
  const exp = Math.exp;
  const V = 'V', A = 'mA', MS = 'ms';
  // Build-up: E = R_T i + L di/dt, i(0) = 0
  const rise = (p) => { const RT = p.R + p.r, tau = p.L / RT, I = p.E / RT, i = (t) => (t < 0 ? 0 : I * (1 - exp(-t / tau))), di = (t) => (t < 0 ? 0 : p.E / p.L * exp(-t / tau)); return { RT, tau, I, i, di, uR: (t) => p.R * i(t), uL: (t) => (t < 0 ? 0 : p.r * i(t) + p.L * di(t)) }; };
  // Break through the diode: 0 = R_T i + L di/dt, i(0) = I0
  const fall = (p) => { const RT = p.R + p.r, tau = p.L / RT, I0 = p.I0 === undefined ? p.E / RT : p.I0, i = (t) => (t < 0 ? I0 : I0 * exp(-t / tau)), di = (t) => (t < 0 ? 0 : -I0 / tau * exp(-t / tau)); return { RT, tau, I0, i, di, uR: (t) => p.R * i(t), uL: (t) => p.r * i(t) + p.L * di(t) }; };
  // Triangular current, first half-period rising: u_R from −U to +U in the time h
  const tri = (p) => { const k = 2 * p.U / p.h, uR = (t) => { const T = 2 * p.h, x = ((t % T) + T) % T; return x < p.h ? -p.U + k * x : p.U - k * (x - p.h); }, ub = (t) => { const T = 2 * p.h, x = ((t % T) + T) % T; return p.L / p.R * (x < p.h ? k : -k); }; return { k, uR, ub }; };
  const energy = (L, i) => 0.5 * L * i * i;

  const time = (min, max) => ({ min, max, s: 1000, u: MS, n: 't' });
  const tauFact = (tau) => ({ l: '\\tau', v: tau, s: 1000, u: MS });
  const MODES = {
    // u = L·di/dt : a line through the origin
    slope: (p) => ({ x: { min: 0, max: 60, s: 1, u: 'A/s', n: 'di/dt' }, panels: [{ min: 0, max: 7, s: 1, u: V, curves: [{ n: 'u', f: (x) => p.L * x }] }], marks: [], facts: [{ l: 'L=\\frac{u}{di/dt}', v: p.L, s: 1000, u: 'mH' }] }),
    // The two terms of u_L as the slope di/dt changes
    terms: (p) => ({ x: { min: -40, max: 40, s: 1, u: 'A/s', n: 'di/dt' }, panels: [{ min: -10, max: 20, s: 1, u: V, curves: [{ n: 'u_L', f: (x) => p.r * p.i + p.L * x }, { n: 'r·i', f: () => p.r * p.i }] }], marks: [], facts: [{ l: 'r\\,i', v: p.r * p.i, s: 1, u: V }] }),
    tri: (p) => { const m = tri(p); return { x: time(0, 1.6e-3), panels: [{ min: -8, max: 8, s: 1, u: V, curves: [{ n: 'u_R', f: m.uR }] }, { min: -8.5, max: 8.5, s: 1, u: V, step: true, curves: [{ n: 'u_b', f: (t) => -m.ub(t), c: 1 }] }], marks: [], facts: [{ l: '\\left|\\frac{du_R}{dt}\\right|', v: m.k, s: 1, u: 'V/s' }] }; },
    lamps: (p) => { const a = rise({ E: 6, L: p.L, R: 20, r: 10 }); return { x: time(-5e-3, 80e-3), panels: [{ min: 0, max: 240, s: 1000, u: A, curves: [{ n: 'i_2', f: a.i }, { n: 'i_1', f: (t) => (t < 0 ? 0 : 0.2) }] }], marks: [{ x: a.tau, l: 'τ' }], facts: [tauFact(a.tau)], lamps: [{ n: 'L₁ (R)', f: (t) => (t < 0 ? 0 : 1) }, { n: 'L₂ (L, r)', f: (t) => Math.pow(a.i(t) / 0.2, 2) }] }; },
    current: (p) => { const m = rise(p); return { x: time(0, 6e-3), panels: [{ min: 0, max: 130, s: 1000, u: A, curves: [{ n: 'i', f: m.i }] }], marks: [{ x: m.tau, l: 'τ' }], level: m.I, facts: [tauFact(m.tau), { l: 'I_P', v: m.I, s: 1000, u: A }] }; },
    // E = u_R + r·i + L·di/dt at every instant
    share: (p) => { const m = rise(p); return { x: time(0, 6e-3), panels: [{ min: 0, max: 7, s: 1, u: V, curves: [{ n: 'R·i', f: m.uR }, { n: 'r·i', f: (t) => p.r * m.i(t) }, { n: 'L·di/dt', f: (t) => p.L * m.di(t) }] }], marks: [], sum: 'E', facts: [tauFact(m.tau)] }; },
    voltages: (p) => { const m = rise(p); return { x: time(0, 6e-3), panels: [{ min: 0, max: 7, s: 1, u: V, curves: [{ n: 'u_R', f: m.uR }, { n: 'u_L', f: m.uL }] }], marks: [{ x: m.tau, l: 'τ' }], sum: 'E', facts: [tauFact(m.tau), { l: 'u_{L,\\infty}', v: p.r * m.I, s: 1, u: V }] }; },
    abc: (p) => { const tau = p.a / p.b, y = p.c / p.b; return { x: time(0, 20e-3), panels: [{ min: 0, max: 0.26, s: 1, u: '', curves: [{ n: 'y', f: (t) => y * (1 - exp(-t / tau)) }] }], marks: [{ x: tau, l: 'τ' }], level: y, facts: [{ l: '\\frac ab', v: tau, s: 1000, u: MS }, { l: '\\frac cb', v: y, s: 1, u: '' }] }; },
    fall: (p) => { const m = fall(Object.assign({ E: 12 }, p)); return { x: time(-3e-3, 30e-3), panels: [{ min: 0, max: 260, s: 1000, u: A, curves: [{ n: 'i', f: m.i }] }], marks: [{ x: 0, l: 'K' }, { x: m.tau, l: 'τ' }], facts: [tauFact(m.tau), { l: 'I_0', v: m.I0, s: 1000, u: A }] }; },
    // Same starting current for every R, to isolate the effect of the loop
    kick: (p) => { const m = fall(Object.assign({ I0: 0.24, r: 5 }, p)); return { x: time(-3e-3, 20e-3), panels: [{ min: -52, max: 52, s: 1, u: V, curves: [{ n: 'u_R', f: m.uR }, { n: 'u_L', f: (t) => (t < 0 ? 5 * 0.24 : m.uL(t)) }] }], marks: [{ x: 0, l: 'K' }], facts: [tauFact(m.tau), { l: 'u_L(0^+)', v: -p.R * 0.24, s: 1, u: V }] }; },
    energy: (p) => ({ x: { min: 0, max: 1, s: 1, u: 'A', n: 'i' }, panels: [{ min: 0, max: 320, s: 1000, u: 'mJ', curves: [{ n: 'E_m', f: (i) => energy(p.L, i) }] }], marks: [], facts: [{ l: 'L', v: p.L, s: 1, u: 'H' }] })
  };
  root.SU_MODEL = { modes: MODES, rise, fall, tri, energy };
})(typeof window !== 'undefined' ? window : globalThis);
