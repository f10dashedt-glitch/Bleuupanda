/* Independent recomputation of the results of the course "Réactions acido-basiques et dosages". Called by suites/tools/verify.js. Values are retyped here. */
module.exports = function ({ num, err }) {
  const l = Math.log10, p = (x) => Math.pow(10, x), S = {};
  new Function('window', require('fs').readFileSync(require('path').join(__dirname, '../content/figures.js'), 'utf8'))({ SUITES: S });   // loads S.titr
  const eq = (id, a, b, t = 0.012) => { num.push(id); if (!(Math.abs(a - b) <= t * Math.abs(b))) err(`MATH ${id}: ${a} instead of ${b}`); }, ab = (id, a, b, t = 0.06) => { num.push(id); if (!(Math.abs(a - b) <= t)) err(`MATH ${id}: ${a} instead of ${b}`); };
  ab('k1-a1', 14 + l(2.5e-3), 11.4); eq('k1 example', 1e-14 / 2.5e-3, 4e-12); eq('k1-a2', p(-4.8), 1.6e-5); eq('k1-a2 trap', p(-9.2), 6.3e-10); ab('k1-m1', 13.6 / 2, 6.8, 1e-9); ab('k1-m2', 14 + l(1e-3), 11); ab('k1-m2 before', 14 + l(5e-3), 11.7); ab('k1-m2 trap', 14 + l(2.5e-2), 12.4);
  eq('k2-u2', p(-3.8), 1.6e-4); eq('k2-a1', p(-9.2), 6.3e-10); eq('k2-a1 trap', p(4.8), 6.3e4); eq('k2-a2', p(5.4), 2.5e5); eq('k2-a2 trap', p(-5.4), 4e-6); eq('k2-m2', p(-4.4), 4e-5); eq('k2-m2 trap', p(4.4), 2.5e4);
  ab('k3-a1', 4.8 + l(0.25), 4.2, 0.01); ab('k3-a1 trap', 4.8 + Math.log(0.25), 3.4); eq('k3-m1', p(0.3), 2); { const h = p(-3.4); ab('k3-m2', 3.4 - l(h / (1e-2 - h)), 4.8); ab('k3-m2 trap', 3.4 + l(h / (1e-2 - h)), 2); }
  eq('k4-a1', 1 / (1 + p(0.6)), 0.2); eq('k4-a1 trap', p(-0.6), 0.25); ab('k4-m1', l(99), 2, 0.01); eq('k4-m1 trap', 1 / 1.1, 0.91); eq('k4-m2', p(-3.4) / 1e-2, 0.04); eq('k4-m2 trap', p(-10.6) / 1e-2 * 100, 2.5e-7);
  // titration model: check the solver against the exact inverse V(h), written differently
  if (S && S.titr) {
    for (const v of [1, 6, 11, 12, 13, 18]) { const h = p(-S.titr({ kind: 'acid', Ca: 0.012, Va: 20, Cb: 0.02, Vb: v, pKa: 4.8 })), d = h - 1e-14 / h, a = p(-4.8) / (p(-4.8) + h); eq(`curve A ${v}`, 20 * (0.012 * a - d) / (0.02 + d), v, 1e-6); }
    for (const v of [1, 8, 15, 16, 20]) { const h = p(-S.titr({ kind: 'base', Ca: 0.015, Va: v, Cb: 0.012, Vb: 20, pKa: 9.2 })), d = h - 1e-14 / h, a = h / (p(-9.2) + h); eq(`curve B ${v}`, 20 * (0.012 * a + d) / (0.015 - d), v, 1e-6); }
    const A = (v) => S.titr({ kind: 'acid', Ca: 0.012, Va: 20, Cb: 0.02, Vb: v, pKa: 4.8 }), der = (v) => (A(v + 0.05) - A(v - 0.05)) / 0.1; ab('pHE', A(12), 8.3); ab('pH at 0', A(0), 3.4); ab('pH half', A(6), 4.8);
    [[8, 0.16], [11, 0.47], [12, 23], [13, 0.42], [16, 0.1]].forEach(([v, d]) => eq(`derivative ${v}`, der(v), d, 0.04));
    ab('pHE base', S.titr({ kind: 'base', Ca: 0.015, Va: 16, Cb: 0.012, Vb: 20, pKa: 9.2 }), 5.7); ab('vitamin pHE', S.titr({ kind: 'acid', Ca: 0.0142, Va: 20, Cb: 0.02, Vb: 14.2, pKa: 4.1 }), 8); ab('vitamin half', S.titr({ kind: 'acid', Ca: 0.0142, Va: 20, Cb: 0.02, Vb: 7.1, pKa: 4.1 }), 4.1);
  } else err('MATH S.titr not loaded');
  eq('k6-a1', 0.02 * 12 / 20, 0.012); eq('k6-a1 trap', 0.02 * 20 / 12, 0.033, 0.02); eq('k6-a2', 50 * 0.012, 0.6); eq('k6-a2 trap', 0.012 / 50, 2.4e-4); eq('k6-m1', 0.015 * 180 * 0.2, 0.54); eq('k6-m1 litre', 0.015 * 180, 2.7);
  eq('k7-a1', p(-9.2) * 0.026, 1.6e-11, 0.03); eq('k7-a1 t1', p(-9.2) * 0.006, 3.8e-12); eq('k7-a1 t2', p(-4.8) * 0.026, 4.1e-7); eq('k7-m1', p(-9.2) * 0.028 / 1.2e-4, 1.5e-7, 0.02); eq('k7-m1 t', p(-9.2) / 1.2e-4, 5.3e-6); eq('k7-m1 t2', p(-4.8) * 0.028 / 1.2e-4, 3.7e-3); eq('k7-m2', p(1.6), 40); eq('k7-m2 t', p(-1.6), 0.025); ab('k7 half left', 1 - 0.015 * 8 / (0.015 * 16), 0.5, 1e-9);
  // k8, k9, k10 (booklet pages 114 to 122)
  eq('k8-a1', 5.5e-6 / 54.9e-3, 1e-4); ab('k8-m1', 13.3 - 5, 8.3, 1e-9); eq('k8-m2', 1e-7 / (1000 / 18 / 2), 3.6e-9); eq('k8-m2 trap', 1e-7 / (1000 / 18), 1.8e-9);
  { const ph = (C, pk) => S.titr({ kind: 'acid', Ca: C, Va: 1, Cb: 0, Vb: 0, pKa: pk }), KA = (C, x) => { const h = p(-x); return h * h / (C - h); };
    ab('k9 table 1', ph(1e-2, 3.8), 2.9); ab('k9 table 2', ph(1e-2, 4.8), 3.4); ab('k9 table 3', ph(1e-2, 9.2), 5.6); eq('k9 tau 1', p(-ph(1e-2, 3.8)) * 1e4, 12, 0.03); eq('k9 tau 2', p(-ph(1e-2, 4.8)) * 1e4, 3.9, 0.02); eq('k9 tau 3', p(-ph(1e-2, 9.2)) * 1e4, 0.025, 0.02);
    eq('k9-a2', p(1.5), 32, 0.02); eq('k9-a2 trap', p(-1.5), 0.032, 0.02); eq('k9-m1 KA2', KA(1e-3, 3.46), 1.8e-4, 0.03); eq('k9-m1 KA1', KA(0.1, 2.88), 1.8e-5, 0.03); eq('k9-m1 trap', p(-3.46) / 1e-3, 0.35, 0.02); eq('k9-m2', p(-0.4), 0.4); eq('k9-m2 trap', p(0.4), 2.5); eq('k9-m2 trap 2', p(-8), 1e-8); }
  { const V = (v) => S.titr({ kind: 'acid', Ca: 0.012, Va: 5, Cb: 0.015, Vb: v, pKa: 4.8 }); eq('k10-a1', p(1.5), 32, 0.02); ab('k10-m2 pH', V(1.1), 4.4); eq('k10-m2', 0.015 * 1.1 / 5, 3.3e-3); eq('k10-m2 trap', 0.015 * 5 / 1.1, 6.8e-2); ab('vinegar pHE', V(4), 8.31, 0.01); ab('vinegar 3 mL', V(3), 5.3); ab('vinegar tau', 1 - p(5.3 - 14) * 8 / 0.045, 1, 1e-6); }
  eq('vinegar C0', 100 * 0.015 * 4 / 5, 1.2); eq('vinegar degree', 72 / 10.2, 7.06); eq('vinegar trap', 0.015 * 5 / 4, 0.01875); eq('vinegar variant', 1.5 * 3.4 / 5 * 60 / 10.2, 6); eq('vinegar tau I', p(-3.4) / 1e-2 * 100, 4); eq('vinegar KA', p(-6.8) / (1e-2 - p(-3.4)), 1.65e-5); ab('vinegar pKA', -l(1.65e-5), 4.8); eq('propanoic', p(-3.09) / 1e-2 * 100, 8.1);
  eq('ch3 C', 0.05 * 7.2 / 20, 0.018); eq('ch3 trap', 0.05 * 20 / 7.2, 0.14, 0.02); eq('ch3 D', 0.018 * 90 / 0.1, 16.2); eq('ch3 n', 0.05 * 7.2e-3, 3.6e-4); eq('ch3 trap CB', 0.05 * 90 * 10, 45); ab('ch3 pHE', S.titr({ kind: 'acid', Ca: 0.018, Va: 20, Cb: 0.05, Vb: 7.2, pKa: 3.9 }), 8.0);
  // challenges
  { const o = p(-2.96), t = o / 0.02; eq('ch1 HO', o, 1.1e-3); eq('ch1 H', p(-11.04), 9.1e-12); eq('ch1 tau', t * 100, 5.5); ab('ch1 pKA', 11.04 - l((1 - t) / t), 9.8); eq('ch1 K', p(6.7), 5e6); eq('ch1 trap', p(12.9), 7.9e12); eq('ch1 left', 100 * p(-4) / (1 + p(-4)), 0.01); }
  eq('ch2 K', p(9.9), 7.9e9); eq('ch2 KA', p(-4.1), 7.9e-5); eq('ch2 C', 0.02 * 14.2 / 20, 0.0142); eq('ch2 trap', 0.02 * 20 / 14.2, 0.0282); eq('ch2 m', 0.0142 * 176 * 0.2, 0.5); eq('ch2 g/L', 0.0142 * 176, 2.5);
  // notebook
  eq('alpha', 100 / 1.1, 90.9); eq('nb CB', 0.015 * 16 / 20, 0.012); eq('nb trap', 0.015 * 20 / 16, 0.01875); eq('nb m', 0.6 * 17, 10.2); eq('nb var', 50 * 0.015 * 12 / 20, 0.45);
};
