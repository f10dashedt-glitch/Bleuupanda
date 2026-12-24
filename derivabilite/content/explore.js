/* La dérivabilité · computed experiments of the paper session (learn/paper-session.js). Exact functions.
   ask.q.o[0] is the right answer. Each mode: (p) => { x, panels, marks, facts }, checked by learn/verify-session.js. */
(function (root) {
  'use strict';
  const S = root.SUITES, T = (fr, en, ar) => ({ fr, en, ar });
  const MODES = {
    secant: (p) => ({ x: { min: 0, max: 3, s: 1, u: '', n: 'x' }, panels: [{ min: -1, max: 9, s: 1, u: '', curves: [{ n: 'x²', f: (x) => x * x }, { n: 'sécante', f: (x) => 1 + (2 + p.h) * (x - 1) }] }], marks: [{ x: 1, l: '1' }, { x: 1 + p.h, l: '1+h' }], facts: [{ l: '\\frac{f(1+h)-f(1)}{h}', v: 2 + p.h, s: 1, u: '' }] }),
    tangent: (p) => ({ x: { min: -3, max: 3, s: 1, u: '', n: 'x' }, panels: [{ min: -4, max: 9, s: 1, u: '', curves: [{ n: 'x²', f: (x) => x * x }, { n: 'T', f: (x) => p.a * p.a + 2 * p.a * (x - p.a) }] }], marks: [{ x: p.a, l: 'a' }], facts: [{ l: "f'(a)", v: 2 * p.a, s: 1, u: '' }, { l: 'f(a)', v: p.a * p.a, s: 1, u: '' }] }),
    sign: (p) => ({ x: { min: -2.2, max: 2.2, s: 1, u: '', n: 'x' }, panels: [{ min: -18, max: 18, s: 1, u: '', curves: [{ n: 'f(x)', f: (x) => x * x * x - 3 * p.a * x }] }, { min: -7, max: 18, s: 1, u: '', curves: [{ n: 'f′(x)', f: (x) => 3 * x * x - 3 * p.a, c: 1 }] }], marks: [], facts: [{ l: "f'(0)=-3a", v: -3 * p.a, s: 1, u: '' }] })
  };
  root.SU_MODEL = root.SU_MODEL || { modes: {} };
  Object.assign(root.SU_MODEL.modes, MODES);
  S.explore = {
    d1: { sim: { mode: 'secant', p: {}, w: [{ k: 'h', min: 0.05, max: 1.9, step: 0.05, val: 1.5, s: 1, u: '', l: 'h' }], x: 2 }, ask: { k: 'h',
    s: T('$f(x)=x^2$. La droite passe par les points d’abscisses $1$ et $1+h$. Rapproche $h$ de $0$.', '$f(x)=x^2$. The line passes through the points at $1$ and $1+h$. Bring $h$ close to $0$.', '$f(x)=x^2$. يمر المستقيم من النقطتين اللتين أفصولاهما $1$ و$1+h$. قرب $h$ من $0$.'),
    q: { q: T('Vers quel nombre va la pente de cette droite ?', 'Which number does the slope of this line approach?', 'إلى أي عدد يؤول ميل هذا المستقيم؟'),
    o: [T('Vers $2$', '$2$', 'إلى $2$'), T('Vers $0$, comme $h$', '$0$, like $h$', 'إلى $0$ مثل $h$'), T('Vers $1$, la valeur $f(1)$', '$1$, the value $f(1)$', 'إلى $1$ وهي القيمة $f(1)$')],
    h: T('La pente vaut $\\frac{(1+h)^2-1}{h}=2+h$ pour $h\\ne0$. Sa limite est $2$ : c’est le nombre dérivé $f\'(1)$.', 'The slope is $\\frac{(1+h)^2-1}{h}=2+h$ for $h\\ne0$. Its limit is $2$: that is the derivative $f\'(1)$.', 'الميل يساوي $\\frac{(1+h)^2-1}{h}=2+h$ من أجل $h\\ne0$. نهايته $2$: وهو العدد المشتق $f\'(1)$.') } } },
    d2: { sim: { mode: 'tangent', p: {}, w: [{ k: 'a', min: -2, max: 2, step: 0.1, val: 1, s: 1, u: '', l: 'a' }], x: 1.5 }, ask: { k: 'a',
    s: T('On trace la tangente à la courbe de $f(x)=x^2$ au point d’abscisse $a=1$. Amène $a$ à $0$.', 'The tangent to the curve of $f(x)=x^2$ is drawn at $a=1$. Bring $a$ to $0$.', 'نرسم مماس منحنى $f(x)=x^2$ في النقطة ذات الأفصول $a=1$. اجعل $a$ يساوي $0$.'),
    q: { q: T('Que devient la tangente ?', 'What happens to the tangent?', 'ماذا يحدث للمماس؟'),
    o: [T('Elle devient horizontale', 'It becomes horizontal', 'يصبح أفقيا'), T('Elle devient verticale', 'It becomes vertical', 'يصبح عموديا'), T('Elle n’existe plus', 'It no longer exists', 'لم يعد موجودا')],
    h: T('La pente de la tangente est $f\'(a)=2a$. Pour $a=0$, elle vaut $0$ : la tangente existe et elle est horizontale.', 'The slope of the tangent is $f\'(a)=2a$. For $a=0$ it is $0$: the tangent exists and is horizontal.', 'ميل المماس هو $f\'(a)=2a$. من أجل $a=0$ يساوي $0$: المماس موجود وهو أفقي.') } } },
    d11: { sim: { mode: 'sign', p: {}, w: [{ k: 'a', min: -1, max: 2, step: 0.1, val: 1, s: 1, u: '', l: 'a' }], x: 1 }, ask: { k: 'a',
    s: T('$f(x)=x^3-3ax$, donc $f\'(x)=3x^2-3a$. Avec $a=1$, $f$ a deux extremums. Rends $a$ négatif.', '$f(x)=x^3-3ax$, so $f\'(x)=3x^2-3a$. With $a=1$, $f$ has two extrema. Make $a$ negative.', '$f(x)=x^3-3ax$ إذن $f\'(x)=3x^2-3a$. مع $a=1$ للدالة $f$ مطرافان. اجعل $a$ سالبا.'),
    q: { q: T('Que deviennent les variations de $f$ ?', 'What happens to the variations of $f$?', 'ماذا يحدث لتغيرات $f$؟'),
    o: [T('$f$ devient strictement croissante sur $\\mathbb{R}$', '$f$ becomes strictly increasing on $\\mathbb{R}$', 'تصبح $f$ تزايدية قطعا على $\\mathbb{R}$'), T('$f$ devient décroissante, car $a$ est négatif', '$f$ becomes decreasing, because $a$ is negative', 'تصبح $f$ تناقصية لأن $a$ سالب'), T('$f$ garde deux extremums, plus éloignés', '$f$ keeps two extrema, further apart', 'تحتفظ $f$ بمطرافين أكثر تباعدا')],
    h: T('Si $a\\lt0$, alors $f\'(x)=3x^2-3a\\gt0$ pour tout $x$ : la dérivée ne change plus de signe, donc il n’y a plus d’extremum.', 'If $a\\lt0$, then $f\'(x)=3x^2-3a\\gt0$ for every $x$: the derivative no longer changes sign, so there is no extremum.', 'إذا كان $a\\lt0$ فإن $f\'(x)=3x^2-3a\\gt0$ لكل $x$: المشتقة لا تغير إشارتها إذن لا يوجد مطراف.') } } }
  };
})(typeof window !== 'undefined' ? window : globalThis);
