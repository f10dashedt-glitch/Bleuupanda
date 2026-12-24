/* Transmission de puissance · computed experiments of the paper session (learn/paper-session.js). Rigid parts, no slip. SI units inside; `s` converts for display.
   ask.q.o[0] is the right answer. Each mode: (p) => { x, panels, marks, facts }, checked by learn/verify-session.js. */
(function (root) {
  'use strict';
  const S = root.SUITES, T = (fr, en, ar) => ({ fr, en, ar });
  const MODES = {
    rim: (p) => ({ x: { min: 0, max: 3000, s: 1, u: 'tr/min', n: 'N' }, panels: [{ min: 0, max: 70, s: 1, u: 'm/s', curves: [{ n: 'V', f: (N) => p.R * Math.PI * N / 30 }] }], marks: [], facts: [{ l: 'R', v: p.R, s: 1000, u: 'mm' }, { l: 'V(1500)', v: p.R * Math.PI * 50, s: 1, u: 'm/s' }] }),
    torque: (p) => ({ x: { min: 300, max: 3000, s: 1, u: 'tr/min', n: 'N' }, panels: [{ min: 0, max: 100, s: 1, u: 'N·m', curves: [{ n: 'C', f: (N) => p.P / (Math.PI * N / 30) }] }], marks: [], facts: [{ l: 'P', v: p.P, s: 1, u: 'W' }, { l: 'C(1500)', v: p.P / (Math.PI * 50), s: 1, u: 'N·m' }] }),
    gear: (p) => ({ x: { min: 0, max: 1500, s: 1, u: 'tr/min', n: 'N_1' }, panels: [{ min: 0, max: 1600, s: 1, u: 'tr/min', curves: [{ n: 'N_2', f: (N) => N * p.Z1 / p.Z2 }] }], marks: [], facts: [{ l: 'r=\\frac{Z_1}{Z_2}', v: p.Z1 / p.Z2, s: 1, u: '' }] }),
    output: (p) => ({ x: { min: 0, max: 10, s: 1, u: 'N·m', n: 'C_e' }, panels: [{ min: 0, max: 100, s: 1, u: 'N·m', curves: [{ n: 'C_s', f: (c) => p.eta * c / p.r }] }], marks: [], facts: [{ l: '\\frac{\\eta}{r}', v: p.eta / p.r, s: 1, u: '' }] })
  };
  root.SU_MODEL = root.SU_MODEL || { modes: {} };
  Object.assign(root.SU_MODEL.modes, MODES);
  S.explore = {
    t2: { sim: { mode: 'rim', p: {}, w: [{ k: 'R', min: 0.02, max: 0.2, step: 0.01, val: 0.1, s: 1000, u: 'mm', l: 'R' }], x: 1500 }, ask: { k: 'R',
    s: T('Une poulie tourne à $1500\\,\\text{tr/min}$. On la remplace par une poulie de rayon double, à la même vitesse de rotation.', 'A pulley turns at $1500\\,\\text{rpm}$. It is replaced by one with twice the radius, at the same rotation speed.', 'بكرة تدور بسرعة $1500\\,\\text{tr/min}$. نعوضها ببكرة شعاعها مضاعف بنفس سرعة الدوران.'),
    q: { q: T('Que devient la vitesse linéaire $V$ d’un point de la jante ?', 'What happens to the linear speed $V$ of a point on the rim?', 'ماذا يحدث للسرعة الخطية $V$ لنقطة من المحيط؟'),
    o: [T('Elle double', 'It doubles', 'تتضاعف'), T('Elle ne change pas, car $N$ est la même', 'It does not change, because $N$ is the same', 'لا تتغير لأن $N$ هي نفسها'), T('Elle est divisée par $2$', 'It is halved', 'تنقسم على $2$')],
    h: T('$V=R\\,\\omega$ : en un tour, le point parcourt $2\\pi R$, donc un chemin deux fois plus long dans le même temps.', '$V=R\\,\\omega$: in one turn the point travels $2\\pi R$, so twice the distance in the same time.', '$V=R\\,\\omega$: في دورة واحدة تقطع النقطة $2\\pi R$ أي مسافة مضاعفة في نفس المدة.') } } },
    t3: { sim: { mode: 'torque', p: {}, w: [{ k: 'P', min: 500, max: 3000, step: 100, val: 1500, s: 1, u: 'W', l: 'P' }], x: 1500 }, ask: { k: 'P',
    s: T('Un moteur fournit une puissance $P$. Déplace aussi le curseur $N$ : regarde le couple quand la vitesse baisse, puis double $P$.', 'A motor delivers a power $P$. Move the cursor $N$ too: watch the torque when the speed drops, then double $P$.', 'محرك يعطي قدرة $P$. حرك أيضا المؤشر $N$ ولاحظ العزم عندما تنخفض السرعة ثم ضاعف $P$.'),
    q: { q: T('À puissance constante, que devient le couple si la vitesse est divisée par $2$ ?', 'At constant power, what happens to the torque if the speed is halved?', 'عند قدرة ثابتة، ماذا يحدث للعزم إذا انقسمت السرعة على $2$؟'),
    o: [T('Il double', 'It doubles', 'يتضاعف'), T('Il est divisé par $2$ aussi', 'It is halved too', 'ينقسم على $2$ أيضا'), T('Il ne change pas', 'It does not change', 'لا يتغير')],
    h: T('$P=C\\,\\omega$ : si le produit reste constant, $C=\\frac{P}{\\omega}$ augmente quand $\\omega$ diminue. C’est pourquoi un réducteur augmente le couple.', '$P=C\\,\\omega$: if the product stays constant, $C=\\frac{P}{\\omega}$ grows when $\\omega$ drops. That is why a speed reducer increases the torque.', '$P=C\\,\\omega$: إذا بقي الجداء ثابتا فإن $C=\\frac{P}{\\omega}$ يزداد عندما تنقص $\\omega$. لهذا يزيد مخفض السرعة العزم.') } } },
    t5: { sim: { mode: 'gear', p: { Z1: 20 }, w: [{ k: 'Z2', min: 20, max: 80, step: 1, val: 40, s: 1, u: '', l: 'Z_2' }], x: 1500 }, ask: { k: 'Z2',
    s: T('Un pignon de $Z_1=20$ dents entraîne une roue de $Z_2=40$ dents. On prend une roue de $80$ dents.', 'A pinion with $Z_1=20$ teeth drives a wheel with $Z_2=40$ teeth. We take a wheel with $80$ teeth.', 'ترس صغير $Z_1=20$ سنا يدير عجلة $Z_2=40$ سنا. نأخذ عجلة ذات $80$ سنا.'),
    q: { q: T('Que devient la vitesse de sortie $N_2$ ?', 'What happens to the output speed $N_2$?', 'ماذا يحدث لسرعة الخروج $N_2$؟'),
    o: [T('Elle est divisée par $2$', 'It is halved', 'تنقسم على $2$'), T('Elle double', 'It doubles', 'تتضاعف'), T('Elle ne change pas', 'It does not change', 'لا تتغير')],
    h: T('Les dents passent une par une : $N_1Z_1=N_2Z_2$, donc $N_2=N_1\\frac{Z_1}{Z_2}$. Deux fois plus de dents, deux fois moins de tours.', 'Teeth pass one by one: $N_1Z_1=N_2Z_2$, so $N_2=N_1\\frac{Z_1}{Z_2}$. Twice the teeth, half the turns.', 'تمر الأسنان واحدة واحدة: $N_1Z_1=N_2Z_2$ إذن $N_2=N_1\\frac{Z_1}{Z_2}$. ضعف الأسنان يعني نصف الدورات.') } } },
    t7: { sim: { mode: 'output', p: {}, w: [{ k: 'r', min: 0.1, max: 1, step: 0.05, val: 0.5, s: 1, u: '', l: 'r' }, { k: 'eta', min: 0.7, max: 1, step: 0.05, val: 0.9, s: 1, u: '', l: '\\eta' }], x: 5 }, ask: { k: 'r',
    s: T('Un réducteur a pour rapport $r=0{,}5$ et pour rendement $\\eta=0{,}9$. On prend $r=0{,}25$.', 'A speed reducer has ratio $r=0.5$ and efficiency $\\eta=0.9$. We take $r=0.25$.', 'مخفض سرعة نسبته $r=0{,}5$ ومردوده $\\eta=0{,}9$. نأخذ $r=0{,}25$.'),
    q: { q: T('Que devient le couple de sortie $C_s$ ?', 'What happens to the output torque $C_s$?', 'ماذا يحدث لعزم الخروج $C_s$؟'),
    o: [T('Il double', 'It doubles', 'يتضاعف'), T('Il est divisé par $2$', 'It is halved', 'ينقسم على $2$'), T('Il ne change pas, car le rendement est le même', 'It does not change, because the efficiency is the same', 'لا يتغير لأن المردود هو نفسه')],
    h: T('$C_s=\\frac{\\eta\\,C_e}{r}$ : la sortie tourne deux fois moins vite, donc le couple est deux fois plus grand pour la même puissance.', '$C_s=\\frac{\\eta\\,C_e}{r}$: the output turns twice as slowly, so the torque is twice as large for the same power.', '$C_s=\\frac{\\eta\\,C_e}{r}$: الخروج يدور أبطأ مرتين إذن العزم أكبر مرتين عند نفس القدرة.') } } }
  };
})(typeof window !== 'undefined' ? window : globalThis);
