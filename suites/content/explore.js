/* Les suites numériques · computed experiments of the paper session (learn/paper-session.js). Terms are computed one by one; the graph is a staircase, one step per term.
   ask.q.o[0] is the right answer. Each mode: (p) => { x, panels, marks, facts }, checked by learn/verify-session.js. */
(function (root) {
  'use strict';
  const S = root.SUITES, T = (fr, en, ar) => ({ fr, en, ar });
  const MODES = {
    geo: (p) => ({ x: { min: 0, max: 10, s: 1, u: '', n: 'n' }, panels: [{ min: 0, max: 60, s: 1, u: '', curves: [{ n: 'u_n', f: (n) => p.u0 * Math.pow(p.q, Math.floor(n + 1e-9)) }] }], marks: [], facts: [{ l: 'q', v: p.q, s: 1, u: '' }, { l: 'u_{10}', v: p.u0 * Math.pow(p.q, 10), s: 1, u: '' }] }),
    // u(n+1) = a·u(n) + b
    aff: (p) => { const u = (n) => { let x = p.u; for (let i = 0; i < n; i++) x = p.a * x + p.b; return x; }, l = p.b / (1 - p.a); return { x: { min: 0, max: 14, s: 1, u: '', n: 'n' }, panels: [{ min: 0, max: 16, s: 1, u: '', curves: [{ n: 'u_n', f: (n) => u(Math.floor(n + 1e-9)) }] }], level: l, marks: [], facts: [{ l: '\\ell=\\frac{b}{1-a}', v: l, s: 1, u: '' }, { l: 'u_{14}', v: u(14), s: 1, u: '' }] }; },
    // u(n+1) = √(u(n) + 2)
    root2: (p) => { const u = (n) => { let x = p.u; for (let i = 0; i < n; i++) x = Math.sqrt(x + 2); return x; }; return { x: { min: 0, max: 8, s: 1, u: '', n: 'n' }, panels: [{ min: 0, max: 7.5, s: 1, u: '', curves: [{ n: 'u_n', f: (n) => u(Math.floor(n + 1e-9)) }] }], level: 2, marks: [], facts: [{ l: 'u_1', v: u(1), s: 1, u: '' }, { l: 'u_8', v: u(8), s: 1, u: '' }] }; }
  };
  root.SU_MODEL = root.SU_MODEL || { modes: {} };
  Object.assign(root.SU_MODEL.modes, MODES);
  S.explore = {
    c5: { sim: { mode: 'geo', p: { u0: 4 }, w: [{ k: 'q', min: 0.5, max: 1.3, step: 0.05, val: 0.8, s: 1, u: '', l: 'q' }], x: 3 }, ask: { k: 'q',
    s: T('Une suite géométrique a pour premier terme $u_0=4$ et pour raison $q=0{,}8$. On fait passer $q$ de $0{,}8$ à $1{,}2$.', 'A geometric sequence has first term $u_0=4$ and ratio $q=0.8$. Now $q$ goes from $0.8$ to $1.2$.', 'متتالية هندسية حدها الأول $u_0=4$ وأساسها $q=0{,}8$. نغير $q$ من $0{,}8$ إلى $1{,}2$.'),
    q: { q: T('Que devient $u_n$ quand $n$ grandit ?', 'What happens to $u_n$ as $n$ grows?', 'ماذا يحدث للحد $u_n$ عندما يكبر $n$؟'),
    o: [T('$u_n$ tend vers $+\\infty$', '$u_n$ tends to $+\\infty$', '$u_n$ تؤول إلى $+\\infty$'), T('$u_n$ tend toujours vers $0$, mais plus lentement', '$u_n$ still tends to $0$, only more slowly', '$u_n$ تؤول دائما إلى $0$ لكن ببطء أكبر'), T('$u_n$ augmente puis se stabilise', '$u_n$ increases, then levels off', '$u_n$ تتزايد ثم تستقر')],
    h: T('Chaque terme est le précédent multiplié par $q$. Avec $q>1$ et $u_0>0$, l’écart entre deux termes grandit lui aussi.', 'Each term is the previous one times $q$. With $q>1$ and $u_0>0$, the gap between two terms grows too.', 'كل حد هو السابق مضروب في $q$. مع $q>1$ و$u_0>0$ يكبر الفرق بين حدين متتابعين أيضا.') } } },
    c6: { sim: { mode: 'aff', p: { b: 3 }, w: [{ k: 'u', min: 0, max: 14, step: 0.5, val: 0, s: 1, u: '', l: 'u_0' }, { k: 'a', min: 0.2, max: 0.8, step: 0.05, val: 0.5, s: 1, u: '', l: 'a' }], x: 2 }, ask: { k: 'u',
    s: T('On a $u_{n+1}=0{,}5\\,u_n+3$ et $u_0=0$. On garde la même relation, mais on change le premier terme $u_0$.', 'Here $u_{n+1}=0.5\\,u_n+3$ and $u_0=0$. The relation stays the same, but the first term $u_0$ changes.', 'لدينا $u_{n+1}=0{,}5\\,u_n+3$ و$u_0=0$. نحتفظ بنفس العلاقة ونغير الحد الأول $u_0$.'),
    q: { q: T('Que devient la limite de la suite ?', 'What happens to the limit of the sequence?', 'ماذا يحدث لنهاية المتتالية؟'),
    o: [T('Elle ne change pas', 'It does not change', 'لا تتغير'), T('Elle augmente avec $u_0$', 'It increases with $u_0$', 'تزداد مع $u_0$'), T('Elle devient égale à $u_0$', 'It becomes equal to $u_0$', 'تصبح مساوية لـ $u_0$')],
    h: T('La limite vérifie $\\ell=0{,}5\\,\\ell+3$, donc $\\ell=6$ : cette équation ne contient pas $u_0$. L’écart $u_n-6$ est multiplié par $0{,}5$ à chaque rang.', 'The limit satisfies $\\ell=0.5\\,\\ell+3$, so $\\ell=6$: this equation does not contain $u_0$. The gap $u_n-6$ is multiplied by $0.5$ at every step.', 'النهاية تحقق $\\ell=0{,}5\\,\\ell+3$ إذن $\\ell=6$: هذه المعادلة لا تحتوي على $u_0$. الفرق $u_n-6$ يضرب في $0{,}5$ عند كل رتبة.') } } },
    c12: { sim: { mode: 'root2', p: {}, w: [{ k: 'u', min: 0, max: 7, step: 0.5, val: 0, s: 1, u: '', l: 'u_0' }], x: 1 }, ask: { k: 'u',
    s: T('On a $u_{n+1}=\\sqrt{u_n+2}$. Avec $u_0=0$ la suite est croissante. On choisit maintenant $u_0=7$.', 'Here $u_{n+1}=\\sqrt{u_n+2}$. With $u_0=0$ the sequence is increasing. Now choose $u_0=7$.', 'لدينا $u_{n+1}=\\sqrt{u_n+2}$. مع $u_0=0$ المتتالية تزايدية. نختار الآن $u_0=7$.'),
    q: { q: T('Que devient la suite ?', 'What happens to the sequence?', 'ماذا يحدث للمتتالية؟'),
    o: [T('Elle devient décroissante et garde la limite $2$', 'It becomes decreasing and keeps the limit $2$', 'تصبح تناقصية وتحتفظ بالنهاية $2$'), T('Elle reste croissante et tend vers $+\\infty$', 'It stays increasing and tends to $+\\infty$', 'تبقى تزايدية وتؤول إلى $+\\infty$'), T('Elle décroît vers $0$', 'It decreases to $0$', 'تتناقص نحو $0$')],
    h: T('$2$ est le seul point fixe positif de $x\\mapsto\\sqrt{x+2}$. Si $u_n>2$, alors $2<u_{n+1}<u_n$ : la suite descend sans dépasser $2$.', '$2$ is the only positive fixed point of $x\\mapsto\\sqrt{x+2}$. If $u_n>2$, then $2<u_{n+1}<u_n$: the sequence goes down without passing $2$.', '$2$ هي النقطة الثابتة الموجبة الوحيدة للدالة $x\\mapsto\\sqrt{x+2}$. إذا كان $u_n>2$ فإن $2<u_{n+1}<u_n$: المتتالية تتناقص دون أن تتجاوز $2$.') } } }
  };
})(typeof window !== 'undefined' ? window : globalThis);
