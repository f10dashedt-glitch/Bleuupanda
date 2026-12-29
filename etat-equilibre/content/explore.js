/* État d'équilibre · figures that move. The curves come from the exact solution S.weakAcid (figures.js). */
(function (root) {
  const S = root.SUITES, { L } = S.kit, F = (l, v, s, u) => ({ l, v, s: s || 1, u: u || '' });
  const MODES = {
    eqq: (p) => { const r = Math.sqrt(p.K), e = 10 * r / (1 + r); return { x: { min: 0, max: 8, s: 1, u: 'mmol', n: 'x' }, panels: [{ min: 0, max: 20, s: 1, u: '', curves: [{ n: 'Q_r', f: (x) => x * x / ((10 - x) * (10 - x)) }, { n: 'K', f: () => p.K }] }], marks: [{ x: e, l: '' }], facts: [F('x_{\\text{éq}}', e, 1, 'mmol'), F('\\tau', e / 10, 100, '%')] }; },
    eqtau: (p) => { const C = p.C / 1000, K = 1.8e-5, h = S.weakAcid(K, C); return { x: { min: 1, max: 50, s: 1, u: 'mmol/L', n: 'C' }, panels: [{ min: 0, max: 20, s: 100, u: '%', curves: [{ n: 'τ', f: (c) => (c < 0.01 ? 1 : S.weakAcid(K, c / 1000) / (c / 1000)) }] }], marks: [{ x: p.C, l: '' }], facts: [F('\\tau', h / C, 100, '%'), F('Q_{r,\\text{éq}}', h * h / (C - h), 1e5, '×10⁻⁵')] }; }
  };
  root.SU_MODEL = root.SU_MODEL || { modes: {} };
  Object.assign(root.SU_MODEL.modes, MODES);
  const w = (k, min, max, step, val, l, u) => [{ k, min, max, step, val, s: 1, u: u || '', l }], E = (mode, sl, x, k, s, Q, o, h) => ({ sim: { mode, p: {}, w: sl, x }, ask: { k, s, q: { q: Q, o, h } } });
  S.explore = {
    e2: E('eqq', w('K', 1, 16, 1, 4, 'K'), 3, 'K', L('$10\\,\\text{mmol}$ de chaque réactif. $Q_r$ monte avec $x$ ; l’équilibre est au croisement. Change $K$.', '$10\\,\\text{mmol}$ of each reactant. $Q_r$ rises with $x$; equilibrium is at the crossing. Change $K$.', '$10\\,\\text{mmol}$ من كل متفاعل. يرتفع $Q_r$ مع $x$ والتوازن عند التقاطع. غير $K$.'), L('Si $K$ augmente, $x_{\\text{éq}}$…', 'If $K$ increases, $x_{\\text{eq}}$…', 'إذا زادت $K$ فإن $x_{\\text{éq}}$…'), [L('augmente', 'increases', 'يزيد'), L('diminue', 'decreases', 'ينقص'), L('ne change pas', 'does not change', 'لا يتغير')], L('Il faut aller plus loin pour que $Q_r$ atteigne $K$.', 'You must go further for $Q_r$ to reach $K$.', 'يجب التقدم أكثر ليبلغ $Q_r$ القيمة $K$.')),
    e3: E('eqtau', w('C', 1, 50, 1, 5, 'C', 'mmol/L'), 10, 'C', L('Acide éthanoïque. Change $C$ et surveille $\\tau$ et $Q_{r,\\text{éq}}$.', 'Ethanoic acid. Change $C$ and watch $\\tau$ and $Q_{r,\\text{eq}}$.', 'حمض الإيثانويك. غير $C$ وراقب $\\tau$ و$Q_{r,\\text{éq}}$.'), L('Quand $C$ change, qu’est-ce qui reste constant ?', 'When $C$ changes, what stays constant?', 'عندما تتغير $C$ ما الذي يبقى ثابتا؟'), [L('$Q_{r,\\text{éq}}$', '$Q_{r,\\text{eq}}$', '$Q_{r,\\text{éq}}$'), L('$\\tau$', '$\\tau$', '$\\tau$'), L('les deux', 'both', 'الاثنان')], L('$K$ ne dépend que de la température.', '$K$ depends only on temperature.', '$K$ لا تتعلق إلا بدرجة الحرارة.'))
  };
})(typeof window !== 'undefined' ? window : globalThis);
