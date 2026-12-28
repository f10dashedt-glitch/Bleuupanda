/* Independent recomputation of the numeric answers in the RC and RL notebooks (used by learn/verify-notebook.js). Each function starts from the data
   of the statement or read on the figure, never from the stored answer. Order: the boxes of the exercise, then the boxes of the variant. */
const { log: ln, exp, sqrt } = Math;
module.exports = {
  'dipole-rc': {
    'droite-i-uc': () => { const E = 9, I = 0.18, R = E / I, tau = I / 0.9, R2 = 12 / 0.06, t2 = 0.06 / 1.2; return [[E, R, tau / R * 1e3, -tau * ln(1 - sqrt(0.4))], [R2, t2 / R2 * 1e6]]; },
    'droite-didt': () => { const R = 12 / 0.12, tau = 0.12 / 12, C = tau / R; return [[R, tau * 1e3, C * 1e6, 0.5 * C * 6 ** 2 * 1e3], [1e3 / 250, 1 / 250 / (10 / 0.05) * 1e6]]; },
    'energie-t2': () => { const C = 1e-4, W = (1e-3 * 2) ** 2 / (2 * C), Rt = 0.02 / C; return [[C * 1e6, Rt - 50, W * (Rt - 50) / Rt * 1e3], [(2e-3) ** 2 / (2 * 0.04) * 1e6, 8 * 300 / 400]]; },
    'condensateur-parallele': () => { const R1 = 8 * 1e3 / (12 - 8), Rp = R1 * 1e3 / (R1 + 1e3); return [[R1 / 1e3, 3e-3 / Rp * 1e6, 8 / R1 * 1e3], [10 * 3 / 5, 5e-6 * 1200 * 1e3]]; },
    'courbes-croisees': () => { const k = 1.5 / 2.5, tau = 2.94 / ln((1 + k) / k), Ceq = tau * 1e-3 / 1e3; return [[tau, Ceq / k * 1e6, 0.5 * Ceq * 20 ** 2 * 1e3, 50], [1.39 / ln(2), 1.39e-3 / ln(2) / 500 * 1e6]]; },
    'charge-initiale': () => [[1e3 * 3e-3 / 2, (12 + 2) / 2, (12 - 2) / 2, 2 - (12 + 2) / 2], [4 - 10, 10 - 6 * exp(-1)]]
  },
  'dipole-rl': {
    'mesures-energie': () => { const r = 2 / 0.2, R = 4 / 0.2, tau = 20 / 5; return [[r, R, tau * (R + r), -tau * ln(1 - sqrt(0.25))], [4 / 2 * ln(2)]]; },
    'droite-didt': () => { const L = 6 / 30, I = 0.06, r = 6 / I - 90; return [[L, r, L / (90 + r) * 1e3, 0.5 * L * I * I * 1e3], [12 / 40, 12 / 0.2 - 50, 0.3 / 60 * 1e3]]; },
    'courbes-croisees': () => { const R = 4.8 / 0.12, r = 6 / 0.12 - R, tau = 2.45 / ln(2 * R / (R - r)), t2 = 2.2 / ln(60 / 20); return [[R, r, tau, tau * (R + r)], [t2, t2 * 40]]; },
    'droite-ln': () => { const tau = 10 / (3.69 - 1.69), L = 6 / exp(3.69); return [[tau, L * 1e3, L / (tau * 1e-3) - 20, tau * ln(2)], [1 / 0.25, 5 / exp(3) * 1e3]]; },
    'diode-surtension': () => { const I = 18 / 90, r = 12 / I - 50, L = 3e-3 * (90 + r); return [[r, L * 1e3, -90 * I, 0.5 * L * I * I * 90 / (90 + r) * 1e3], [0.5 / 50 * 1e3, -45 * 0.5]]; },
    'courant-triangulaire': () => { const di = 2e-3 / 0.5e-3, L = 1 / di; return [[di, L, 0.5 * L * (2e-3) ** 2 * 1e6], [L * 2 * di, L * 2 * di / 0.25]]; }
  }
};
