/* Les primitives · computed experiments of the paper session (learn/paper-session.js). f(x) = 2x and its antiderivatives F(x) = x² + c.
   ask.q.o[0] is the right answer. Each mode: (p) => { x, panels, marks, facts }, checked by learn/verify-session.js. */
(function (root) {
  'use strict';
  const S = root.SUITES, T = (fr, en, ar) => ({ fr, en, ar });
  const MODES = {
    family: (p) => ({ x: { min: -2, max: 2, s: 1, u: '', n: 'x' }, panels: [{ min: -4, max: 8, s: 1, u: '', curves: [{ n: 'F(x)', f: (x) => x * x + p.c }] }, { min: -5, max: 5, s: 1, u: '', curves: [{ n: 'F′(x)', f: (x) => 2 * x, c: 1 }] }], marks: [], facts: [{ l: 'F(0)=c', v: p.c, s: 1, u: '' }] }),
    through: (p) => ({ x: { min: -2, max: 2.5, s: 1, u: '', n: 'x' }, panels: [{ min: -4, max: 11, s: 1, u: '', curves: [{ n: 'F(x)', f: (x) => x * x + p.c }] }], level: 3, marks: [{ x: 1, l: '1' }], facts: [{ l: 'F(1)=1+c', v: 1 + p.c, s: 1, u: '' }] })
  };
  root.SU_MODEL = root.SU_MODEL || { modes: {} };
  Object.assign(root.SU_MODEL.modes, MODES);
  S.explore = {
    p3: { sim: { mode: 'family', p: {}, w: [{ k: 'c', min: -3, max: 3, step: 0.5, val: 0, s: 1, u: '', l: 'c' }], x: 1 }, ask: { k: 'c',
    s: T('$F(x)=x^2+c$. Change $c$ et compare les deux graphiques.', '$F(x)=x^2+c$. Change $c$ and compare the two graphs.', '$F(x)=x^2+c$. غير $c$ وقارن المبيانين.'),
    q: { q: T('Que devient la dérivée $F\'$ ?', 'What happens to the derivative $F\'$?', 'ماذا يحدث للمشتقة $F\'$؟'),
    o: [T('Elle ne change pas', 'It does not change', 'لا تتغير'), T('Elle monte de $c$ aussi', 'It moves up by $c$ too', 'ترتفع هي أيضا بمقدار $c$'), T('Elle est multipliée par $c$', 'It is multiplied by $c$', 'تضرب في $c$')],
    h: T('Ajouter $c$ déplace la courbe verticalement sans changer sa pente : $(x^2+c)\'=2x$. Toutes ces fonctions sont des primitives de $2x$.', 'Adding $c$ moves the curve vertically without changing its slope: $(x^2+c)\'=2x$. All these functions are antiderivatives of $2x$.', 'إضافة $c$ تزيح المنحنى عموديا دون تغيير ميله: $(x^2+c)\'=2x$. كل هذه الدوال أصلية للدالة $2x$.') } } },
    p4: { sim: { mode: 'through', p: {}, w: [{ k: 'c', min: -3, max: 4, step: 0.5, val: 0, s: 1, u: '', l: 'c' }], x: 1 }, ask: { k: 'c',
    s: T('$F(x)=x^2+c$ est une primitive de $2x$. Règle $c$ pour que la courbe passe par le point $(1;3)$.', '$F(x)=x^2+c$ is an antiderivative of $2x$. Set $c$ so that the curve passes through $(1;3)$.', '$F(x)=x^2+c$ دالة أصلية للدالة $2x$. اضبط $c$ ليمر المنحنى من النقطة $(1;3)$.'),
    q: { q: T('Combien de primitives de $2x$ vérifient $F(1)=3$ ?', 'How many antiderivatives of $2x$ satisfy $F(1)=3$?', 'كم عدد الدوال الأصلية للدالة $2x$ التي تحقق $F(1)=3$؟'),
    o: [T('Une seule', 'Exactly one', 'واحدة فقط'), T('Une infinité', 'Infinitely many', 'عدد لا نهائي'), T('Deux', 'Two', 'اثنتان')],
    h: T('$F(1)=1+c=3$ donne $c=2$ et rien d’autre. Une condition initiale choisit une seule courbe dans la famille.', '$F(1)=1+c=3$ gives $c=2$ and nothing else. An initial condition picks one curve in the family.', '$F(1)=1+c=3$ تعطي $c=2$ فقط. الشرط البدئي يختار منحنى واحدا من العائلة.') } } }
  };
})(typeof window !== 'undefined' ? window : globalThis);
