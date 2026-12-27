/* Logarithme et exponentielle · computed experiments of the paper session (learn/paper-session.js, drawn by learn/sim.js).
   ask.q.o[0] is the right answer. Each mode: (p) => { x, panels, marks, facts }, checked by learn/verify-session.js. */
(function (root) {
  'use strict';
  const S = root.SUITES, T = (fr, en, ar) => ({ fr, en, ar }), ln = Math.log, exp = Math.exp;
  const ax = (min, max) => ({ min, max, s: 1, u: 'x', n: 'x' }), pan = (min, max, curves) => [{ min, max, s: 1, u: '', curves }], fact = (l, v) => ({ l, v, s: 1, u: '' });
  const MODES = {
    lnfam: (p) => ({ x: ax(0.1, 6), panels: pan(-4, 4, [{ n: 'F', f: (x) => ln(x) + p.c }]), marks: [{ x: 1, l: '1' }], facts: [fact('F(1)', p.c)] }),
    lnmul: (p) => ({ x: ax(0.2, 6), panels: pan(-3.5, 3.5, [{ n: 'ln(ax)', f: (x) => ln(p.a * x) }, { n: 'ln x', f: (x) => ln(x) }]), marks: [], facts: [fact('\\ln a', ln(p.a))] }),
    lntan: (p) => ({ x: ax(0.1, 6), panels: pan(-3, 3, [{ n: 'ln x', f: (x) => ln(x) }, { n: 'T', f: (x) => ln(p.a) + (x - p.a) / p.a }]), marks: [{ x: p.a, l: 'a' }], facts: [fact('\\ln\'(a)=\\frac1a', 1 / p.a), fact('\\ln a', ln(p.a))] }),
    lncmp: (p) => ({ x: ax(1, 60), panels: pan(0, 0.8, [{ n: 'f', f: (x) => ln(x) / Math.pow(x, p.n) }]), marks: [{ x: exp(1 / p.n), l: 'max' }], facts: [fact('f_{max}=\\frac1{ne}', 1 / (p.n * Math.E))] }),
    expeq: (p) => ({ x: ax(-4, 2.2), panels: pan(0, 10, [{ n: 'e^x', f: (x) => exp(x) }]), level: p.k, marks: [{ x: ln(p.k), l: 'ln k' }], facts: [fact('\\ln k', ln(p.k))] }),
    expdec: (p) => ({ x: ax(0, 12), panels: pan(0, 1.6, [{ n: 'f', f: (x) => x * exp(-p.a * x) }]), marks: [{ x: 1 / p.a, l: '1/a' }], facts: [fact('f(12)', 12 * exp(-12 * p.a))] }),
    expgap: (p) => ({ x: ax(-3, 2), panels: pan(-5, 8, [{ n: 'e^x', f: (x) => exp(x) }, { n: 'x+m', f: (x) => x + p.m }]), marks: [], facts: [fact('\\min(e^x-x-m)', 1 - p.m)] })
  };
  root.SU_MODEL = root.SU_MODEL || { modes: {} };
  Object.assign(root.SU_MODEL.modes, MODES);
  const w = (k, min, max, step, val) => [{ k, min, max, step, val, s: 1, u: '', l: k }];
  S.explore = {
    n1: { sim: { mode: 'lnfam', p: {}, w: w('c', -1, 1.5, 0.25, 1), x: 1 }, ask: { k: 'c',
      s: T('Toutes ces courbes sont des primitives $\\ln x+c$ de $\\frac1x$. Déplace $c$ et regarde la valeur en $1$.', 'All these curves are primitives $\\ln x+c$ of $\\frac1x$. Move $c$ and watch the value at $1$.', 'كل هذه المنحنيات لدوال أصلية $\\ln x+c$ لـ$\\frac1x$. حرك $c$ وراقب القيمة في $1$.'),
      q: { q: T('Quelle valeur de $c$ donne la fonction $\\ln$ ?', 'Which value of $c$ gives the function $\\ln$?', 'أي قيمة لـ$c$ تعطي الدالة $\\ln$؟'),
        o: [T('$c=0$, car la courbe coupe alors l’axe en $1$', '$c=0$, because the curve then crosses the axis at $1$', '$c=0$ لأن المنحنى يقطع عندئذ المحور في $1$'), T('$c=1$, car $\\ln1=1$', '$c=1$, because $\\ln1=1$', '$c=1$ لأن $\\ln1=1$'), T('N’importe laquelle', 'Any of them', 'أي قيمة')],
        h: T('La condition $\\ln1=0$ choisit une seule primitive.', 'The condition $\\ln1=0$ picks only one primitive.', 'الشرط $\\ln1=0$ يختار دالة أصلية واحدة.') } } },
    n2: { sim: { mode: 'lnmul', p: {}, w: w('a', 0.25, 4, 0.25, 2), x: 2 }, ask: { k: 'a',
      s: T('Déplace $a$ et compare la courbe de $\\ln(ax)$ à celle de $\\ln x$.', 'Move $a$ and compare the curve of $\\ln(ax)$ with that of $\\ln x$.', 'حرك $a$ وقارن منحنى $\\ln(ax)$ بمنحنى $\\ln x$.'),
      q: { q: T('Que fait le facteur $a$ à la courbe ?', 'What does the factor $a$ do to the curve?', 'ماذا يفعل العامل $a$ بالمنحنى؟'),
        o: [T('Il la décale verticalement de $\\ln a$', 'It shifts it vertically by $\\ln a$', 'يزيحه عموديا بمقدار $\\ln a$'), T('Il l’étire $a$ fois vers le haut', 'It stretches it $a$ times upwards', 'يمدده $a$ مرات نحو الأعلى'), T('Il change sa pente partout en $a\\times\\frac1x$', 'It changes its slope everywhere to $a\\times\\frac1x$', 'يغير ميله في كل مكان إلى $a\\times\\frac1x$')],
        h: T('$\\ln(ax)=\\ln a+\\ln x$ : on ajoute toujours la même quantité.', '$\\ln(ax)=\\ln a+\\ln x$: the same quantity is always added.', '$\\ln(ax)=\\ln a+\\ln x$: نضيف دائما نفس الكمية.') } } },
    n3: { sim: { mode: 'lntan', p: {}, w: w('a', 0.5, 4, 0.25, 1), x: 2 }, ask: { k: 'a',
      s: T('Déplace le point de contact $a$ et regarde la pente de la tangente.', 'Move the contact point $a$ and watch the slope of the tangent.', 'حرك نقطة التماس $a$ وراقب ميل المماس.'),
      q: { q: T('Que devient la pente quand $a$ augmente ?', 'What happens to the slope when $a$ increases?', 'ماذا يحدث للميل عندما يكبر $a$؟'),
        o: [T('Elle diminue mais reste positive', 'It decreases but stays positive', 'يتناقص لكنه يبقى موجبا'), T('Elle devient nulle à partir de $e$', 'It becomes zero from $e$ on', 'ينعدم ابتداء من $e$'), T('Elle augmente', 'It increases', 'يتزايد')],
        h: T('La pente est $\\frac1a$ : de plus en plus petite, jamais nulle.', 'The slope is $\\frac1a$: smaller and smaller, never zero.', 'الميل هو $\\frac1a$: يصغر شيئا فشيئا ولا ينعدم.') } } },
    n4: { sim: { mode: 'lncmp', p: {}, w: w('n', 0.5, 3, 0.25, 1), x: 10 }, ask: { k: 'n',
      s: T('La courbe est celle de $\\frac{\\ln x}{x^n}$. Diminue $n$ jusqu’à $0{,}5$.', 'The curve is $\\frac{\\ln x}{x^n}$. Lower $n$ to $0.5$.', 'المنحنى هو $\\frac{\\ln x}{x^n}$. أنقص $n$ إلى $0{,}5$.'),
      q: { q: T('Avec $n=0{,}5$, c’est-à-dire $\\frac{\\ln x}{\\sqrt x}$, la limite en $+\\infty$ est…', 'With $n=0.5$, that is $\\frac{\\ln x}{\\sqrt x}$, the limit at $+\\infty$ is…', 'مع $n=0{,}5$ أي $\\frac{\\ln x}{\\sqrt x}$، النهاية عند $+\\infty$ هي…'),
        o: [T('toujours $0$, atteinte plus lentement', 'still $0$, reached more slowly', 'دائما $0$ لكن بشكل أبطأ'), '$+\\infty$', T('un nombre positif', 'a positive number', 'عدد موجب')].map((o) => (typeof o === 'string' ? T(o, o, o) : o)),
        h: T('Toute puissance positive de $x$ l’emporte sur $\\ln x$, même $\\sqrt x$.', 'Every positive power of $x$ beats $\\ln x$, even $\\sqrt x$.', 'كل قوة موجبة لـ$x$ تتغلب على $\\ln x$ حتى $\\sqrt x$.') } } },
    n7: { sim: { mode: 'expeq', p: {}, w: w('k', 0.25, 8, 0.25, 4), x: 1 }, ask: { k: 'k',
      s: T('La ligne horizontale est $y=k$. Rapproche $k$ de $0$.', 'The horizontal line is $y=k$. Bring $k$ close to $0$.', 'الخط الأفقي هو $y=k$. قرب $k$ من $0$.'),
      q: { q: T('Que devient la solution de $e^x=k$ ?', 'What happens to the solution of $e^x=k$?', 'ماذا يحدث لحل $e^x=k$؟'),
        o: [T('Elle part vers $-\\infty$, et disparaît si $k\\leq0$', 'It goes to $-\\infty$, and disappears if $k\\leq0$', 'يؤول إلى $-\\infty$ ويختفي إذا كان $k\\leq0$'), T('Elle s’approche de $0$', 'It gets close to $0$', 'يقترب من $0$'), T('Elle disparaît dès que $k\\lt1$', 'It disappears as soon as $k\\lt1$', 'يختفي عندما $k\\lt1$')],
        h: T('La solution est $\\ln k$, définie seulement pour $k\\gt0$.', 'The solution is $\\ln k$, defined only for $k\\gt0$.', 'الحل هو $\\ln k$ وهو معرف فقط من أجل $k\\gt0$.') } } },
    n8: { sim: { mode: 'expdec', p: {}, w: w('a', 0.25, 2, 0.25, 1), x: 2 }, ask: { k: 'a',
      s: T('La courbe est celle de $x\\,e^{-ax}$. Diminue $a$ jusqu’à $0{,}25$.', 'The curve is $x\\,e^{-ax}$. Lower $a$ to $0.25$.', 'المنحنى هو $x\\,e^{-ax}$. أنقص $a$ إلى $0{,}25$.'),
      q: { q: T('La limite en $+\\infty$ reste-t-elle $0$ ?', 'Does the limit at $+\\infty$ stay $0$?', 'هل تبقى النهاية عند $+\\infty$ هي $0$؟'),
        o: [T('Oui, pour tout $a\\gt0$ : seule la vitesse change', 'Yes, for every $a\\gt0$: only the speed changes', 'نعم لكل $a\\gt0$: السرعة فقط تتغير'), T('Non, $x$ finit par gagner', 'No, $x$ wins in the end', 'لا، $x$ يتغلب في النهاية'), T('Seulement si $a\\geq1$', 'Only if $a\\geq1$', 'فقط إذا كان $a\\geq1$')],
        h: T('L’exponentielle l’emporte sur $x$ dès que $a\\gt0$.', 'The exponential beats $x$ as soon as $a\\gt0$.', 'الدالة الأسية تتغلب على $x$ بمجرد أن يكون $a\\gt0$.') } } },
    n10: { sim: { mode: 'expgap', p: {}, w: w('m', -1, 2, 0.25, 0), x: 0 }, ask: { k: 'm',
      s: T('Monte la droite $y=x+m$ sous la courbe de $e^x$.', 'Raise the line $y=x+m$ under the curve of $e^x$.', 'ارفع المستقيم $y=x+m$ تحت منحنى $e^x$.'),
      q: { q: T('Quelle est la plus grande valeur de $m$ telle que $e^x\\geq x+m$ pour tout $x$ ?', 'What is the largest $m$ such that $e^x\\geq x+m$ for every $x$?', 'ما أكبر قيمة لـ$m$ بحيث $e^x\\geq x+m$ لكل $x$؟'),
        o: ['$m=1$', '$m=0$', '$m=2$'].map((o) => T(o, o, o)),
        h: T('Le minimum de $e^x-x$ est $1$, en $0$ : la droite touche alors la courbe.', 'The minimum of $e^x-x$ is $1$, at $0$: the line then touches the curve.', 'القيمة الدنيا لـ$e^x-x$ هي $1$ في $0$: المستقيم يلمس عندئذ المنحنى.') } } }
  };
})(typeof window !== 'undefined' ? window : globalThis);
