/* La dérivabilité · integrated challenges, flashcards and active-recall prompts. Pre-authored.
   Challenges 1–2 follow the synthesis problem of the course (séance 3-4); challenge 3 is a complete function study. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });

  const fDef = same(R`$$f(x)=-x+\sqrt{x^2+1}\ \ (x\ge0),\qquad f(x)=\frac{4}{\pi}\arctan\!\left(-x+\sqrt{x^2+1}\right)\ \ (x<0).$$`);

  S.challenges = [
    /* ───────── Défi 1 · dérivabilité en 0, réciproque ───────── */
    { id: 'ch1', requires: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd11'],
      title: L('Défi 1 · Une fonction raccordée en 0', 'Challenge 1 · A function joined at 0', 'التحدي 1 · دالة ملتحمة في 0'),
      intro: L(
R`<p>On considère la fonction $f$ définie sur $\mathbb{R}$ par</p><p>${fDef.fr}</p><p>On étudie sa continuité et sa dérivabilité en $0$, ses variations sur $[0;+\infty[$, puis sa réciproque.</p>`.replace('${fDef.fr}', fDef.fr),
R`<p>Consider the function $f$ defined on $\mathbb{R}$ by</p><p>@@</p><p>We study its continuity and differentiability at $0$, its variations on $[0;+\infty[$, then its inverse.</p>`.replace('@@', fDef.en),
R`<p>نعتبر الدالة $f$ المعرفة على $\mathbb{R}$ بـ</p><p>@@</p><p>ندرس اتصالها وقابلية اشتقاقها في $0$، وتغيراتها على $[0;+\infty[$، ثم دالتها العكسية.</p>`.replace('@@', fDef.ar)),
      questions: [
        { id: 'ch1-q1', concept: 'd4', difficulty: 2, skill: L('Limite à gauche en 0', 'Left limit at 0', 'النهاية على اليسار في 0'),
          stem: same(R`$\lim\limits_{x\to0^-}f(x)=\ ?$`),
          options: [
            ok(same('$1$')),
            no(same(R`$\frac{\pi}{4}$`), L(R`C’est $\arctan1$ ; il faut encore multiplier par $\frac{4}{\pi}$.`, R`That is $\arctan1$; still multiply by $\frac{4}{\pi}$.`, R`هذا $\arctan1$؛ يجب بعد ذلك الضرب في $\frac{4}{\pi}$.`), 'algebra'),
            no(same(R`$\frac{4}{\pi}$`), L(R`$-x+\sqrt{x^2+1}\to1$, donc $\arctan(\dots)\to\arctan1=\frac{\pi}{4}$, pas $1$.`, R`$-x+\sqrt{x^2+1}\to1$, so $\arctan(\dots)\to\arctan1=\frac{\pi}{4}$, not $1$.`, R`$-x+\sqrt{x^2+1}\to1$، إذن $\arctan(\dots)\to\arctan1=\frac{\pi}{4}$ وليس $1$.`), 'algebra'),
            no(same('$0$'), L(R`$\arctan$ est continue : on remplace par la limite de l’intérieur, qui vaut $1$, pas $0$.`, R`$\arctan$ is continuous: substitute the limit of the inside, which is $1$, not $0$.`, R`$\arctan$ متصلة: نعوض بنهاية الداخل التي تساوي $1$ وليس $0$.`), 'limit-calc')
          ], answer: 0,
          explanation: L(R`$-x+\sqrt{x^2+1}\to1$ quand $x\to0$, et $\arctan$ est continue : $f(x)\to\frac{4}{\pi}\arctan1=\frac{4}{\pi}\cdot\frac{\pi}{4}=1=f(0)$. Donc $f$ est continue en $0$.`, R`$-x+\sqrt{x^2+1}\to1$ as $x\to0$, and $\arctan$ is continuous: $f(x)\to\frac{4}{\pi}\arctan1=\frac{4}{\pi}\cdot\frac{\pi}{4}=1=f(0)$. So $f$ is continuous at $0$.`, R`$-x+\sqrt{x^2+1}\to1$ عندما $x\to0$، و$\arctan$ متصلة: $f(x)\to\frac{4}{\pi}\arctan1=\frac{4}{\pi}\cdot\frac{\pi}{4}=1=f(0)$. إذن $f$ متصلة في $0$.`) },
        { id: 'ch1-q2', concept: 'd3', difficulty: 2, skill: L('Nombre dérivé à droite', 'Right derivative', 'العدد المشتق على اليمين'),
          stem: same(R`$f'_d(0)=\ ?$`),
          options: [
            ok(same('$-1$')),
            no(same('$0$'), L(R`La partie $\sqrt{x^2+1}$ a une dérivée nulle en $0$, mais il reste $(-x)'=-1$.`, R`The part $\sqrt{x^2+1}$ has zero derivative at $0$, but $(-x)'=-1$ remains.`, R`الجزء $\sqrt{x^2+1}$ مشتقته منعدمة في $0$، لكن يبقى $(-x)'=-1$.`), 'derivative-table'),
            no(same('$1$'), L(R`$1=f(0)$ est la valeur, pas le nombre dérivé.`, R`$1=f(0)$ is the value, not the derivative.`, R`$1=f(0)$ هي القيمة وليست العدد المشتق.`), 'rate-vs-value'),
            no(L('Il n’existe pas', 'It does not exist', 'غير موجود'), L(R`Sur $[0;+\infty[$, $f$ coïncide avec $x\mapsto-x+\sqrt{x^2+1}$, dérivable sur $\mathbb{R}$ : le nombre dérivé à droite existe.`, R`On $[0;+\infty[$, $f$ agrees with $x\mapsto-x+\sqrt{x^2+1}$, differentiable on $\mathbb{R}$: the right derivative exists.`, R`على $[0;+\infty[$ تنطبق $f$ مع $x\mapsto-x+\sqrt{x^2+1}$ القابلة للاشتقاق على $\mathbb{R}$: العدد المشتق على اليمين موجود.`), 'one-side-enough')
          ], answer: 0,
          explanation: L(R`Pour $x\ge0$, $f(x)=-x+\sqrt{x^2+1}$, de dérivée $-1+\frac{x}{\sqrt{x^2+1}}$ (formule valable sur $\mathbb{R}$). En $0$ : $f'_d(0)=-1+0=-1$.`, R`For $x\ge0$, $f(x)=-x+\sqrt{x^2+1}$, with derivative $-1+\frac{x}{\sqrt{x^2+1}}$ (valid on $\mathbb{R}$). At $0$: $f'_d(0)=-1+0=-1$.`, R`من أجل $x\ge0$: $f(x)=-x+\sqrt{x^2+1}$، ومشتقتها $-1+\frac{x}{\sqrt{x^2+1}}$ (صالحة على $\mathbb{R}$). في $0$: $f'_d(0)=-1+0=-1$.`) },
        { id: 'ch1-q3', concept: 'd8', difficulty: 3, skill: L('Nombre dérivé à gauche', 'Left derivative', 'العدد المشتق على اليسار'),
          stem: same(R`$f'_g(0)=\ ?$`),
          options: [
            ok(same(R`$-\frac{2}{\pi}$`)),
            no(same(R`$-\frac{4}{\pi}$`), L(R`$\big(\arctan u\big)'=\frac{u'}{1+u^2}$ et $u(0)=1$ : le dénominateur $1+1^2=2$ a été oublié.`, R`$\big(\arctan u\big)'=\frac{u'}{1+u^2}$ and $u(0)=1$: the denominator $1+1^2=2$ was forgotten.`, R`$\big(\arctan u\big)'=\frac{u'}{1+u^2}$ و$u(0)=1$: نسينا المقام $1+1^2=2$.`), 'arctan-derivative'),
            no(same('$-1$'), L(R`C’est $f'_d(0)$ ; à gauche la formule est différente.`, R`That is $f'_d(0)$; on the left the formula differs.`, R`هذا $f'_d(0)$؛ على اليسار الصيغة مختلفة.`), 'piecewise-formula'),
            no(same(R`$\frac{2}{\pi}$`), L(R`$u'(0)=-1$ : le signe moins vient de la dérivée intérieure.`, R`$u'(0)=-1$: the minus sign comes from the inner derivative.`, R`$u'(0)=-1$: إشارة الناقص تأتي من المشتقة الداخلية.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`Sur $]-\infty;0]$, $f=\frac{4}{\pi}\arctan u$ avec $u(x)=-x+\sqrt{x^2+1}$ (l’égalité vaut aussi en $0$). $u(0)=1$, $u'(0)=-1$ : $f'_g(0)=\frac{4}{\pi}\cdot\frac{-1}{1+1^2}=-\frac{2}{\pi}$.`, R`On $]-\infty;0]$, $f=\frac{4}{\pi}\arctan u$ with $u(x)=-x+\sqrt{x^2+1}$ (the equality also holds at $0$). $u(0)=1$, $u'(0)=-1$: $f'_g(0)=\frac{4}{\pi}\cdot\frac{-1}{1+1^2}=-\frac{2}{\pi}$.`, R`على $]-\infty;0]$: $f=\frac{4}{\pi}\arctan u$ مع $u(x)=-x+\sqrt{x^2+1}$ (المتساوية صحيحة أيضا في $0$). $u(0)=1$ و$u'(0)=-1$: $f'_g(0)=\frac{4}{\pi}\cdot\frac{-1}{1+1^2}=-\frac{2}{\pi}$.`) },
        { id: 'ch1-q4', concept: 'd4', difficulty: 2, skill: L('Conclure en 0', 'Concluding at 0', 'الاستنتاج في 0'),
          stem: L(R`Que peut-on conclure sur $f$ en $0$ ?`, R`What can we conclude about $f$ at $0$?`, R`ماذا نستنتج حول $f$ في $0$؟`),
          options: [
            ok(L(R`$f$ est continue mais pas dérivable en $0$ : point anguleux`, R`$f$ is continuous but not differentiable at $0$: a corner point`, R`$f$ متصلة لكنها غير قابلة للاشتقاق في $0$: نقطة زاوية`)),
            no(L(R`$f$ n’est pas continue en $0$, donc pas dérivable`, R`$f$ is not continuous at $0$, hence not differentiable`, R`$f$ غير متصلة في $0$، إذن غير قابلة للاشتقاق`), L(R`Les deux limites latérales valent $1=f(0)$ : $f$ est continue.`, R`Both one-sided limits equal $1=f(0)$: $f$ is continuous.`, R`النهايتان الجانبيتان تساويان $1=f(0)$: $f$ متصلة.`), 'continuity-derivability'),
            no(L(R`$f$ est dérivable en $0$, car elle y est continue`, R`$f$ is differentiable at $0$, as it is continuous there`, R`$f$ قابلة للاشتقاق في $0$ لأنها متصلة فيه`), L(R`Continue n’entraîne pas dérivable ; ici $f'_d(0)\neq f'_g(0)$.`, R`Continuous does not imply differentiable; here $f'_d(0)\neq f'_g(0)$.`, R`الاتصال لا يستلزم قابلية الاشتقاق؛ هنا $f'_d(0)\neq f'_g(0)$.`), 'continuity-derivability'),
            no(L(R`$f$ est dérivable en $0$ car elle l’est à droite et à gauche`, R`$f$ is differentiable at $0$ since it is so on both sides`, R`$f$ قابلة للاشتقاق في $0$ لأنها كذلك على اليمين وعلى اليسار`), L(R`Il faut en plus l’égalité des deux nombres dérivés.`, R`The two one-sided derivatives must also be equal.`, R`يلزم أيضا تساوي العددين المشتقين.`), 'one-side-enough')
          ], answer: 0,
          explanation: L(R`$f$ est continue en $0$ et dérivable à droite et à gauche, mais $f'_d(0)=-1\neq-\frac{2}{\pi}=f'_g(0)$ : pas dérivable en $0$. La courbe admet deux demi-tangentes de pentes différentes.`, R`$f$ is continuous at $0$ and differentiable on each side, but $f'_d(0)=-1\neq-\frac{2}{\pi}=f'_g(0)$: not differentiable at $0$. The curve has two half-tangents with different slopes.`, R`$f$ متصلة في $0$ وقابلة للاشتقاق على اليمين وعلى اليسار، لكن $f'_d(0)=-1\neq-\frac{2}{\pi}=f'_g(0)$: غير قابلة للاشتقاق في $0$. يقبل المنحنى نصفي مماسين بميلين مختلفين.`) },
        { id: 'ch1-q5', concept: 'd11', difficulty: 2, skill: L('Variations sur $[0;+\\infty[$', 'Variations on $[0;+\\infty[$', 'التغيرات على $[0;+\\infty[$'),
          stem: L(R`Pour $x>0$, $f'(x)=-1+\dfrac{x}{\sqrt{x^2+1}}$. Quelles sont les variations de $f$ sur $[0;+\infty[$ ?`, R`For $x>0$, $f'(x)=-1+\dfrac{x}{\sqrt{x^2+1}}$. What are the variations of $f$ on $[0;+\infty[$?`, R`من أجل $x>0$: $f'(x)=-1+\dfrac{x}{\sqrt{x^2+1}}$. ما هي تغيرات $f$ على $[0;+\infty[$؟`),
          options: [
            ok(L(R`Strictement décroissante, de $f(0)=1$ vers $0$`, R`Strictly decreasing, from $f(0)=1$ towards $0$`, R`تناقصية قطعا، من $f(0)=1$ نحو $0$`)),
            no(L(R`Strictement croissante`, R`Strictly increasing`, R`تزايدية قطعا`), L(R`$x<\sqrt{x^2+1}$, donc $\frac{x}{\sqrt{x^2+1}}<1$ et $f'(x)<0$.`, R`$x<\sqrt{x^2+1}$, so $\frac{x}{\sqrt{x^2+1}}<1$ and $f'(x)<0$.`, R`$x<\sqrt{x^2+1}$، إذن $\frac{x}{\sqrt{x^2+1}}<1$ و$f'(x)<0$.`), 'sign-monotonicity'),
            no(L(R`Décroissante puis croissante`, R`Decreasing then increasing`, R`تناقصية ثم تزايدية`), L(R`$f'$ ne s’annule jamais sur $]0;+\infty[$ : pas de changement de sens.`, R`$f'$ never vanishes on $]0;+\infty[$: no change of direction.`, R`$f'$ لا تنعدم أبدا على $]0;+\infty[$: لا تغير في المنحى.`), 'sign-monotonicity'),
            no(L(R`Strictement décroissante, de $1$ vers $-\infty$`, R`Strictly decreasing, from $1$ to $-\infty$`, R`تناقصية قطعا، من $1$ نحو $-\infty$`), L(R`$f(x)=\frac{1}{x+\sqrt{x^2+1}}>0$ et tend vers $0$.`, R`$f(x)=\frac{1}{x+\sqrt{x^2+1}}>0$ and tends to $0$.`, R`$f(x)=\frac{1}{x+\sqrt{x^2+1}}>0$ وتؤول إلى $0$.`), 'limit-calc')
          ], answer: 0,
          explanation: L(R`$0\le x<\sqrt{x^2+1}$ donne $f'(x)<0$ : $f$ strictement décroissante. Par la quantité conjuguée, $f(x)=\frac{1}{x+\sqrt{x^2+1}}\to0$ en $+\infty$.`, R`$0\le x<\sqrt{x^2+1}$ gives $f'(x)<0$: $f$ strictly decreasing. By the conjugate, $f(x)=\frac{1}{x+\sqrt{x^2+1}}\to0$ at $+\infty$.`, R`$0\le x<\sqrt{x^2+1}$ يعطي $f'(x)<0$: $f$ تناقصية قطعا. وبالمرافق: $f(x)=\frac{1}{x+\sqrt{x^2+1}}\to0$ في $+\infty$.`) },
        { id: 'ch1-q6', concept: 'd7', difficulty: 3, skill: L('Dérivée de la réciproque', 'Derivative of the inverse', 'مشتقة الدالة العكسية'),
          stem: L(R`La restriction $g$ de $f$ à $[0;+\infty[$ est une bijection sur $]0;1]$. Sachant que $f\!\left(\frac34\right)=\frac12$, que vaut $\left(g^{-1}\right)'\!\left(\frac12\right)$ ?`, R`The restriction $g$ of $f$ to $[0;+\infty[$ is a bijection onto $]0;1]$. Given $f\!\left(\frac34\right)=\frac12$, what is $\left(g^{-1}\right)'\!\left(\frac12\right)$?`, R`قصور $f$ على $[0;+\infty[$، ولنسمه $g$، تقابل نحو $]0;1]$. علما أن $f\!\left(\frac34\right)=\frac12$، ما قيمة $\left(g^{-1}\right)'\!\left(\frac12\right)$؟`),
          options: [
            ok(same(R`$-\frac52$`)),
            no(same(R`$-\frac25$`), L(R`$-\frac25=f'\!\left(\frac34\right)$ : il faut son inverse.`, R`$-\frac25=f'\!\left(\frac34\right)$: take its reciprocal.`, R`$-\frac25=f'\!\left(\frac34\right)$: يجب أخذ مقلوبه.`), 'inverse-derivative'),
            no(same(R`$\frac52$`), L(R`$g$ est décroissante, donc $g^{-1}$ aussi : la dérivée est négative.`, R`$g$ decreases, so does $g^{-1}$: the derivative is negative.`, R`$g$ تناقصية، إذن $g^{-1}$ أيضا: المشتقة سالبة.`), 'inverse-derivative'),
            no(same(R`$-\frac{5+\sqrt5}{4}$`), L(R`C’est $\frac{1}{f'\left(\frac12\right)}$ : $f'$ doit être évaluée en $g^{-1}\!\left(\frac12\right)=\frac34$.`, R`That is $\frac{1}{f'\left(\frac12\right)}$: $f'$ must be evaluated at $g^{-1}\!\left(\frac12\right)=\frac34$.`, R`هذا $\frac{1}{f'\left(\frac12\right)}$: يجب حساب $f'$ في $g^{-1}\!\left(\frac12\right)=\frac34$.`), 'inverse-derivative')
          ], answer: 0,
          explanation: L(R`$f'\!\left(\frac34\right)=-1+\frac{3/4}{5/4}=-1+\frac35=-\frac25\neq0$, donc $\left(g^{-1}\right)'\!\left(\frac12\right)=\frac{1}{-2/5}=-\frac52$.`, R`$f'\!\left(\frac34\right)=-1+\frac{3/4}{5/4}=-1+\frac35=-\frac25\neq0$, so $\left(g^{-1}\right)'\!\left(\frac12\right)=\frac{1}{-2/5}=-\frac52$.`, R`$f'\!\left(\frac34\right)=-1+\frac{3/4}{5/4}=-1+\frac35=-\frac25\neq0$، إذن $\left(g^{-1}\right)'\!\left(\frac12\right)=\frac{1}{-2/5}=-\frac52$.`) }
      ] },

    /* ───────── Défi 2 · une suite contrôlée par les accroissements finis ───────── */
    { id: 'ch2', requires: ['d5', 'd9', 'd10', 'd11'],
      title: L('Défi 2 · Une suite et les accroissements finis', 'Challenge 2 · A sequence and the mean value theorem', 'التحدي 2 · متتالية والتزايدات المنتهية'),
      intro: L(
R`<p>On garde $f(x)=-x+\sqrt{x^2+1}$ pour $x\ge0$, et on pose $I=\left[\frac14;1\right]$. On définit la suite $(u_n)$ par $u_0=1$ et $u_{n+1}=f(u_n)$.</p><p>On veut montrer que $(u_n)$ converge et trouver sa limite, puis l’écrire avec la tangente.</p>`,
R`<p>Keep $f(x)=-x+\sqrt{x^2+1}$ for $x\ge0$, and let $I=\left[\frac14;1\right]$. Define $(u_n)$ by $u_0=1$ and $u_{n+1}=f(u_n)$.</p><p>We want to show that $(u_n)$ converges and find its limit, then write it with the tangent function.</p>`,
R`<p>نحتفظ بـ $f(x)=-x+\sqrt{x^2+1}$ من أجل $x\ge0$، ونضع $I=\left[\frac14;1\right]$. نعرف المتتالية $(u_n)$ بـ $u_0=1$ و$u_{n+1}=f(u_n)$.</p><p>نريد أن نبين أن $(u_n)$ متقاربة ونحدد نهايتها، ثم نكتبها بدالة الظل.</p>`),
      questions: [
        { id: 'ch2-q1', concept: 'd11', difficulty: 2, skill: L('Image d’un intervalle', 'Image of an interval', 'صورة مجال'),
          stem: L(R`$f$ est strictement décroissante sur $I$. Que vaut $f(I)$ ?`, R`$f$ is strictly decreasing on $I$. What is $f(I)$?`, R`$f$ تناقصية قطعا على $I$. ما هي $f(I)$؟`),
          options: [
            ok(same(R`$\left[\sqrt2-1;\frac{\sqrt{17}-1}{4}\right]$`)),
            no(same(R`$\left[\frac{\sqrt{17}-1}{4};\sqrt2-1\right]$`), L(R`$\sqrt2-1\approx0{,}414<\frac{\sqrt{17}-1}{4}\approx0{,}781$ : pour une fonction décroissante, $f(1)$ est la borne inférieure.`, R`$\sqrt2-1\approx0.414<\frac{\sqrt{17}-1}{4}\approx0.781$: for a decreasing function, $f(1)$ is the lower end.`, R`$\sqrt2-1\approx0{,}414<\frac{\sqrt{17}-1}{4}\approx0{,}781$: لدالة تناقصية، $f(1)$ هو الحد الأدنى.`), 'sign-monotonicity'),
            no(same(R`$\left[\frac14;1\right]$`), L(R`$f(I)$ est <em>inclus</em> dans $I$, mais pas égal : $f(1)=\sqrt2-1>\frac14$.`, R`$f(I)$ is <em>contained</em> in $I$, but not equal: $f(1)=\sqrt2-1>\frac14$.`, R`$f(I)$ <em>محتواة</em> في $I$ لكنها لا تساويه: $f(1)=\sqrt2-1>\frac14$.`), 'algebra'),
            no(same(R`$\left[0;1\right]$`), L(R`On a pris les valeurs aux bornes de $[0;+\infty[$, pas de $I$.`, R`The values at the ends of $[0;+\infty[$ were used, not those of $I$.`, R`أخذنا القيم في طرفي $[0;+\infty[$ وليس طرفي $I$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f$ continue et strictement décroissante sur $I$ : $f(I)=[f(1);f(\frac14)]$, avec $f(1)=\sqrt2-1$ et $f\!\left(\frac14\right)=-\frac14+\frac{\sqrt{17}}{4}$. Comme $0{,}414$ et $0{,}781$ sont dans $I$, $f(I)\subset I$.`, R`$f$ continuous and strictly decreasing on $I$: $f(I)=[f(1);f(\frac14)]$, with $f(1)=\sqrt2-1$ and $f\!\left(\frac14\right)=-\frac14+\frac{\sqrt{17}}{4}$. As $0.414$ and $0.781$ lie in $I$, $f(I)\subset I$.`, R`$f$ متصلة وتناقصية قطعا على $I$: $f(I)=[f(1);f(\frac14)]$، مع $f(1)=\sqrt2-1$ و$f\!\left(\frac14\right)=-\frac14+\frac{\sqrt{17}}{4}$. وبما أن $0{,}414$ و$0{,}781$ ينتميان إلى $I$ فإن $f(I)\subset I$.`) },
        { id: 'ch2-q2', concept: 'd10', difficulty: 3, skill: L('Majorer $|f\'|$', 'Bounding $|f\'|$', 'تكبير $|f\'|$'),
          stem: L(R`Pour $x\in I$, $|f'(x)|=1-\frac{x}{\sqrt{x^2+1}}$. Quelle inégalité est vraie pour tout $x\in I$ ?`, R`For $x\in I$, $|f'(x)|=1-\frac{x}{\sqrt{x^2+1}}$. Which inequality holds for all $x\in I$?`, R`من أجل $x\in I$: $|f'(x)|=1-\frac{x}{\sqrt{x^2+1}}$. أي متفاوتة صحيحة لكل $x\in I$؟`),
          options: [
            ok(same(R`$|f'(x)|\le\frac45$`)),
            no(same(R`$|f'(x)|\le\frac12$`), L(R`En $x=\frac14$ : $|f'|=1-\frac{1}{\sqrt{17}}\approx0{,}757>\frac12$.`, R`At $x=\frac14$: $|f'|=1-\frac{1}{\sqrt{17}}\approx0.757>\frac12$.`, R`في $x=\frac14$: $|f'|=1-\frac{1}{\sqrt{17}}\approx0{,}757>\frac12$.`), 'inequality-direction'),
            no(same(R`$|f'(x)|\le1-\frac{\sqrt2}{2}$`), L(R`$1-\frac{\sqrt2}{2}$ est la valeur en $x=1$, qui est le <em>minimum</em> de $|f'|$ sur $I$.`, R`$1-\frac{\sqrt2}{2}$ is the value at $x=1$, the <em>minimum</em> of $|f'|$ on $I$.`, R`$1-\frac{\sqrt2}{2}$ هي القيمة في $x=1$، أي <em>أصغر</em> قيمة لـ $|f'|$ على $I$.`), 'inequality-direction'),
            no(same(R`$|f'(x)|\ge\frac45$`), L(R`En $x=1$, $|f'|\approx0{,}293<\frac45$ : le sens est faux.`, R`At $x=1$, $|f'|\approx0.293<\frac45$: wrong direction.`, R`في $x=1$: $|f'|\approx0{,}293<\frac45$: الاتجاه خاطئ.`), 'inequality-direction')
          ], answer: 0,
          explanation: L(R`$x\mapsto\frac{x}{\sqrt{x^2+1}}$ croît, donc $|f'|$ décroît sur $I$ : son maximum est en $\frac14$, soit $1-\frac{1}{\sqrt{17}}\approx0{,}757\le\frac45$.`, R`$x\mapsto\frac{x}{\sqrt{x^2+1}}$ increases, so $|f'|$ decreases on $I$: its maximum is at $\frac14$, namely $1-\frac{1}{\sqrt{17}}\approx0.757\le\frac45$.`, R`$x\mapsto\frac{x}{\sqrt{x^2+1}}$ تزايدية، إذن $|f'|$ تناقصية على $I$: قيمتها القصوى في $\frac14$ وهي $1-\frac{1}{\sqrt{17}}\approx0{,}757\le\frac45$.`) },
        { id: 'ch2-q3', concept: 'd11', difficulty: 2, skill: L('Point fixe', 'Fixed point', 'النقطة الصامدة'),
          stem: L(R`Quelle est la solution dans $I$ de l’équation $f(x)=x$ ?`, R`What is the solution in $I$ of the equation $f(x)=x$?`, R`ما هو حل المعادلة $f(x)=x$ في $I$؟`),
          options: [
            ok(same(R`$\frac{\sqrt3}{3}$`)),
            no(same(R`$\sqrt3$`), L(R`$4x^2=x^2+1$ donne $x^2=\frac13$, pas $3$ ; et $\sqrt3\notin I$.`, R`$4x^2=x^2+1$ gives $x^2=\frac13$, not $3$; and $\sqrt3\notin I$.`, R`$4x^2=x^2+1$ يعطي $x^2=\frac13$ وليس $3$؛ و$\sqrt3\notin I$.`), 'algebra'),
            no(same(R`$\frac12$`), L(R`$f\!\left(\frac12\right)=\frac{\sqrt5-1}{2}\approx0{,}618\neq\frac12$.`, R`$f\!\left(\frac12\right)=\frac{\sqrt5-1}{2}\approx0.618\neq\frac12$.`, R`$f\!\left(\frac12\right)=\frac{\sqrt5-1}{2}\approx0{,}618\neq\frac12$.`), 'algebra'),
            no(same(R`$\frac{\sqrt2}{2}$`), L(R`$f\!\left(\frac{\sqrt2}{2}\right)=\frac{\sqrt6-\sqrt2}{2}\approx0{,}518\neq0{,}707$.`, R`$f\!\left(\frac{\sqrt2}{2}\right)=\frac{\sqrt6-\sqrt2}{2}\approx0.518\neq0.707$.`, R`$f\!\left(\frac{\sqrt2}{2}\right)=\frac{\sqrt6-\sqrt2}{2}\approx0{,}518\neq0{,}707$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f(x)=x\iff\sqrt{x^2+1}=2x$ ; avec $x\ge0$ : $x^2+1=4x^2$, $x^2=\frac13$, $x=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}\approx0{,}577\in I$.`, R`$f(x)=x\iff\sqrt{x^2+1}=2x$; with $x\ge0$: $x^2+1=4x^2$, $x^2=\frac13$, $x=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}\approx0.577\in I$.`, R`$f(x)=x\iff\sqrt{x^2+1}=2x$؛ مع $x\ge0$: $x^2+1=4x^2$، $x^2=\frac13$، $x=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}\approx0{,}577\in I$.`) },
        { id: 'ch2-q4', concept: 'd10', difficulty: 3, skill: L('Majoration de l’écart', 'Bounding the gap', 'تكبير الفرق'),
          stem: L(R`Avec $u_n\in I$ pour tout $n$ et $\ell=\frac{\sqrt3}{3}$, quelle majoration l’inégalité des accroissements finis donne-t-elle ?`, R`With $u_n\in I$ for all $n$ and $\ell=\frac{\sqrt3}{3}$, which bound does the mean value inequality give?`, R`مع $u_n\in I$ لكل $n$ و$\ell=\frac{\sqrt3}{3}$، ما التكبير الذي تعطيه متفاوتة التزايدات المنتهية؟`),
          options: [
            ok(same(R`$|u_n-\ell|\le\left(\frac45\right)^n\left(1-\frac{\sqrt3}{3}\right)$`)),
            no(same(R`$|u_n-\ell|\le\left(\frac45\right)^{n+1}\left(1-\frac{\sqrt3}{3}\right)$`), L(R`Décalage d’indice : en $n=0$ on obtiendrait $|u_0-\ell|\le\frac45|u_0-\ell|$, faux.`, R`Index shift: at $n=0$ it would say $|u_0-\ell|\le\frac45|u_0-\ell|$, false.`, R`إزاحة في الدليل: في $n=0$ نحصل على $|u_0-\ell|\le\frac45|u_0-\ell|$، وهذا خاطئ.`), 'algebra'),
            no(same(R`$|u_n-\ell|\le\frac{4n}{5}\left(1-\frac{\sqrt3}{3}\right)$`), L(R`Les facteurs $\frac45$ se multiplient d’une étape à l’autre.`, R`The factors $\frac45$ multiply from one step to the next.`, R`العوامل $\frac45$ تضرب من مرحلة إلى أخرى.`), 'algebra'),
            no(same(R`$|u_n-\ell|\le\left(\frac45\right)^n$ seulement si $u_n$ est décroissante`), L(R`L’argument n’utilise aucune monotonie de $(u_n)$ : seulement $u_n\in I$ et $|f'|\le\frac45$ sur $I$.`, R`The argument uses no monotonicity of $(u_n)$: only $u_n\in I$ and $|f'|\le\frac45$ on $I$.`, R`البرهان لا يستعمل أي رتابة لـ $(u_n)$: فقط $u_n\in I$ و$|f'|\le\frac45$ على $I$.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`$|u_{n+1}-\ell|=|f(u_n)-f(\ell)|\le\frac45|u_n-\ell|$, d’où par récurrence $|u_n-\ell|\le\left(\frac45\right)^n|u_0-\ell|=\left(\frac45\right)^n\left(1-\frac{\sqrt3}{3}\right)\to0$ : $u_n\to\frac{\sqrt3}{3}$.`, R`$|u_{n+1}-\ell|=|f(u_n)-f(\ell)|\le\frac45|u_n-\ell|$, so by induction $|u_n-\ell|\le\left(\frac45\right)^n|u_0-\ell|=\left(\frac45\right)^n\left(1-\frac{\sqrt3}{3}\right)\to0$: $u_n\to\frac{\sqrt3}{3}$.`, R`$|u_{n+1}-\ell|=|f(u_n)-f(\ell)|\le\frac45|u_n-\ell|$، ومنه بالترجع $|u_n-\ell|\le\left(\frac45\right)^n|u_0-\ell|=\left(\frac45\right)^n\left(1-\frac{\sqrt3}{3}\right)\to0$: $u_n\to\frac{\sqrt3}{3}$.`) },
        { id: 'ch2-q5', concept: 'd5', difficulty: 2, skill: L('Une écriture trigonométrique', 'A trigonometric form', 'كتابة مثلثية'),
          stem: L(R`Pour $x\in\left]0;\frac{\pi}{2}\right[$, que vaut $f\!\left(\dfrac{1}{\tan x}\right)$ ?`, R`For $x\in\left]0;\frac{\pi}{2}\right[$, what is $f\!\left(\dfrac{1}{\tan x}\right)$?`, R`من أجل $x\in\left]0;\frac{\pi}{2}\right[$، ما قيمة $f\!\left(\dfrac{1}{\tan x}\right)$؟`),
          options: [
            ok(same(R`$\tan\frac{x}{2}$`)),
            no(same(R`$\tan(2x)$`), L(R`$\frac{1-\cos x}{\sin x}=\frac{2\sin^2\frac x2}{2\sin\frac x2\cos\frac x2}$ fait apparaître l’angle moitié.`, R`$\frac{1-\cos x}{\sin x}=\frac{2\sin^2\frac x2}{2\sin\frac x2\cos\frac x2}$ brings in the half angle.`, R`$\frac{1-\cos x}{\sin x}=\frac{2\sin^2\frac x2}{2\sin\frac x2\cos\frac x2}$ تظهر نصف الزاوية.`), 'algebra'),
            no(same(R`$\dfrac{1}{\sin x}$`), L(R`$\sqrt{\frac{1}{\tan^2x}+1}=\frac{1}{\sin x}$, mais il faut encore retrancher $\frac{1}{\tan x}$.`, R`$\sqrt{\frac{1}{\tan^2x}+1}=\frac{1}{\sin x}$, but you still subtract $\frac{1}{\tan x}$.`, R`$\sqrt{\frac{1}{\tan^2x}+1}=\frac{1}{\sin x}$، لكن يجب بعد ذلك طرح $\frac{1}{\tan x}$.`), 'algebra'),
            no(same(R`$\dfrac{1+\cos x}{\sin x}$`), L(R`Le terme $-\frac{1}{\tan x}=-\frac{\cos x}{\sin x}$ apporte un signe moins.`, R`The term $-\frac{1}{\tan x}=-\frac{\cos x}{\sin x}$ brings a minus sign.`, R`الحد $-\frac{1}{\tan x}=-\frac{\cos x}{\sin x}$ يجلب إشارة ناقص.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{1}{\tan^2x}+1=\frac{1}{\sin^2x}$ et $\sin x>0$ : $f\!\left(\frac{1}{\tan x}\right)=-\frac{\cos x}{\sin x}+\frac{1}{\sin x}=\frac{1-\cos x}{\sin x}=\frac{2\sin^2\frac x2}{2\sin\frac x2\cos\frac x2}=\tan\frac x2$.`, R`$\frac{1}{\tan^2x}+1=\frac{1}{\sin^2x}$ and $\sin x>0$: $f\!\left(\frac{1}{\tan x}\right)=-\frac{\cos x}{\sin x}+\frac{1}{\sin x}=\frac{1-\cos x}{\sin x}=\frac{2\sin^2\frac x2}{2\sin\frac x2\cos\frac x2}=\tan\frac x2$.`, R`$\frac{1}{\tan^2x}+1=\frac{1}{\sin^2x}$ و$\sin x>0$: $f\!\left(\frac{1}{\tan x}\right)=-\frac{\cos x}{\sin x}+\frac{1}{\sin x}=\frac{1-\cos x}{\sin x}=\frac{2\sin^2\frac x2}{2\sin\frac x2\cos\frac x2}=\tan\frac x2$.`) },
        { id: 'ch2-q6', concept: 'd10', difficulty: 2, skill: L('Premier terme en tangente', 'First term with tan', 'الحد الأول بالظل'),
          stem: L(R`Avec $u_0=1=\dfrac{1}{\tan\frac{\pi}{4}}$, comment s’écrit $u_1$ ?`, R`With $u_0=1=\dfrac{1}{\tan\frac{\pi}{4}}$, how can $u_1$ be written?`, R`مع $u_0=1=\dfrac{1}{\tan\frac{\pi}{4}}$، كيف يكتب $u_1$؟`),
          options: [
            ok(same(R`$u_1=\tan\frac{\pi}{8}$`)),
            no(same(R`$u_1=\tan\frac{\pi}{2}$`), L(R`La formule divise l’angle par $2$ : $\frac{\pi}{4}\to\frac{\pi}{8}$. Et $\tan\frac{\pi}{2}$ n’existe pas.`, R`The formula halves the angle: $\frac{\pi}{4}\to\frac{\pi}{8}$. And $\tan\frac{\pi}{2}$ does not exist.`, R`الصيغة تقسم الزاوية على $2$: $\frac{\pi}{4}\to\frac{\pi}{8}$. و$\tan\frac{\pi}{2}$ غير موجود.`), 'algebra'),
            no(same(R`$u_1=\frac12\tan\frac{\pi}{4}=\frac12$`), L(R`La moitié porte sur l’angle, pas sur la tangente : $u_1=\sqrt2-1\approx0{,}414$.`, R`The half applies to the angle, not to the tangent: $u_1=\sqrt2-1\approx0.414$.`, R`النصف يخص الزاوية وليس الظل: $u_1=\sqrt2-1\approx0{,}414$.`), 'algebra'),
            no(same(R`$u_1=\dfrac{1}{\tan\frac{\pi}{8}}$`), L(R`$f\!\left(\frac{1}{\tan x}\right)$ vaut $\tan\frac x2$, pas son inverse.`, R`$f\!\left(\frac{1}{\tan x}\right)$ equals $\tan\frac x2$, not its reciprocal.`, R`$f\!\left(\frac{1}{\tan x}\right)$ تساوي $\tan\frac x2$ وليس مقلوبه.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$u_1=f(u_0)=f\!\left(\frac{1}{\tan\frac{\pi}{4}}\right)=\tan\frac{\pi}{8}=\sqrt2-1$. On peut montrer par récurrence que $u_n=\tan\theta_n$ avec $\theta_n\to\frac{\pi}{6}$, ce qui redonne la limite $\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$.`, R`$u_1=f(u_0)=f\!\left(\frac{1}{\tan\frac{\pi}{4}}\right)=\tan\frac{\pi}{8}=\sqrt2-1$. One can show by induction that $u_n=\tan\theta_n$ with $\theta_n\to\frac{\pi}{6}$, which gives back the limit $\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$.`, R`$u_1=f(u_0)=f\!\left(\frac{1}{\tan\frac{\pi}{4}}\right)=\tan\frac{\pi}{8}=\sqrt2-1$. ويمكن البرهان بالترجع على أن $u_n=\tan\theta_n$ مع $\theta_n\to\frac{\pi}{6}$، وهذا يعطي من جديد النهاية $\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$.`) }
      ] },

    /* ───────── Défi 3 · étude complète d’une fonction ───────── */
    { id: 'ch3', requires: ['d5', 'd11', 'd12', 'd13', 'd14'],
      title: L('Défi 3 · Étude complète d’une fonction', 'Challenge 3 · A complete function study', 'التحدي 3 · دراسة كاملة لدالة'),
      intro: L(
R`<p>Soit $f$ définie sur $\mathbb{R}\setminus\{-1\}$ par</p><p>$$f(x)=x+\frac{1}{x+1}=\frac{x^2+x+1}{x+1}.$$</p><p>On étudie ses variations, ses symétries, sa concavité, ses branches infinies, puis une primitive.</p>`,
R`<p>Let $f$ be defined on $\mathbb{R}\setminus\{-1\}$ by</p><p>$$f(x)=x+\frac{1}{x+1}=\frac{x^2+x+1}{x+1}.$$</p><p>We study its variations, symmetries, concavity, infinite branches, then an antiderivative.</p>`,
R`<p>لتكن $f$ المعرفة على $\mathbb{R}\setminus\{-1\}$ بـ</p><p>$$f(x)=x+\frac{1}{x+1}=\frac{x^2+x+1}{x+1}.$$</p><p>ندرس تغيراتها وتماثلاتها وتقعرها وفروعها اللانهائية، ثم دالة أصلية.</p>`),
      questions: [
        { id: 'ch3-q1', concept: 'd5', difficulty: 1, skill: L('Calcul de $f\'$', 'Computing $f\'$', 'حساب $f\'$'),
          stem: same(R`$f'(x)=\ ?$`),
          options: [
            ok(same(R`$\dfrac{x(x+2)}{(x+1)^2}$`)),
            no(same(R`$1+\dfrac{1}{(x+1)^2}$`), L(R`$\left(\frac{1}{x+1}\right)'=-\frac{1}{(x+1)^2}$ : signe moins.`, R`$\left(\frac{1}{x+1}\right)'=-\frac{1}{(x+1)^2}$: minus sign.`, R`$\left(\frac{1}{x+1}\right)'=-\frac{1}{(x+1)^2}$: إشارة ناقص.`), 'derivative-table'),
            no(same(R`$1-\dfrac{1}{x+1}$`), L(R`La dérivée de $\frac1u$ fait apparaître $u^2$ au dénominateur.`, R`The derivative of $\frac1u$ has $u^2$ in the denominator.`, R`مشتقة $\frac1u$ يظهر فيها $u^2$ في المقام.`), 'product-quotient'),
            no(same(R`$\dfrac{2x+1}{x+1}$`), L(R`On a dérivé le numérateur seul : il faut la règle du quotient.`, R`Only the numerator was differentiated: use the quotient rule.`, R`اشتققنا البسط وحده: يجب استعمال قاعدة الخارج.`), 'product-quotient')
          ], answer: 0,
          explanation: L(R`$f'(x)=1-\frac{1}{(x+1)^2}=\frac{(x+1)^2-1}{(x+1)^2}=\frac{x(x+2)}{(x+1)^2}$.`, R`$f'(x)=1-\frac{1}{(x+1)^2}=\frac{(x+1)^2-1}{(x+1)^2}=\frac{x(x+2)}{(x+1)^2}$.`, R`$f'(x)=1-\frac{1}{(x+1)^2}=\frac{(x+1)^2-1}{(x+1)^2}=\frac{x(x+2)}{(x+1)^2}$.`) },
        { id: 'ch3-q2', concept: 'd11', difficulty: 2, skill: L('Extremums locaux', 'Local extrema', 'القيم القصوى المحلية'),
          stem: L(R`Quels sont les extremums locaux de $f$ ?`, R`What are the local extrema of $f$?`, R`ما هي القيم القصوى المحلية لـ $f$؟`),
          options: [
            ok(L(R`Maximum local $f(-2)=-3$ et minimum local $f(0)=1$`, R`Local maximum $f(-2)=-3$ and local minimum $f(0)=1$`, R`قيمة قصوى محلية $f(-2)=-3$ وقيمة دنيا محلية $f(0)=1$`)),
            no(L(R`Minimum local $f(-2)=-3$ et maximum local $f(0)=1$`, R`Local minimum $f(-2)=-3$ and local maximum $f(0)=1$`, R`قيمة دنيا محلية $f(-2)=-3$ وقيمة قصوى محلية $f(0)=1$`), L(R`$f'>0$ avant $-2$ et $f'< 0$ juste après : c’est un maximum. Un maximum local peut être plus petit qu’un minimum local ailleurs.`, R`$f'>0$ before $-2$ and $f'< 0$ just after: a maximum. A local max may be smaller than a local min elsewhere.`, R`$f'>0$ قبل $-2$ و$f'< 0$ بعده مباشرة: إنها قيمة قصوى. ويمكن لقيمة قصوى محلية أن تكون أصغر من قيمة دنيا محلية في مكان آخر.`), 'sign-monotonicity'),
            no(L(R`Un extremum en $-1$`, R`An extremum at $-1$`, R`قيمة قصوى في $-1$`), L(R`$f$ n’est pas définie en $-1$ (asymptote verticale).`, R`$f$ is not defined at $-1$ (vertical asymptote).`, R`$f$ غير معرفة في $-1$ (مقارب عمودي).`), 'sign-monotonicity'),
            no(L(R`Aucun : $f'$ ne s’annule pas`, R`None: $f'$ does not vanish`, R`لا شيء: $f'$ لا تنعدم`), L(R`$f'(x)=\frac{x(x+2)}{(x+1)^2}$ s’annule en $0$ et $-2$ en changeant de signe.`, R`$f'(x)=\frac{x(x+2)}{(x+1)^2}$ vanishes at $0$ and $-2$, changing sign.`, R`$f'(x)=\frac{x(x+2)}{(x+1)^2}$ تنعدم في $0$ و$-2$ مع تغيير إشارتها.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f'$ a le signe de $x(x+2)$ : positive sur $]-\infty;-2[$ et $]0;+\infty[$, négative sur $]-2;-1[$ et $]-1;0[$. Maximum local $f(-2)=-2-1=-3$, minimum local $f(0)=1$.`, R`$f'$ has the sign of $x(x+2)$: positive on $]-\infty;-2[$ and $]0;+\infty[$, negative on $]-2;-1[$ and $]-1;0[$. Local max $f(-2)=-2-1=-3$, local min $f(0)=1$.`, R`إشارة $f'$ هي إشارة $x(x+2)$: موجبة على $]-\infty;-2[$ و$]0;+\infty[$، وسالبة على $]-2;-1[$ و$]-1;0[$. قيمة قصوى محلية $f(-2)=-2-1=-3$، ودنيا محلية $f(0)=1$.`) },
        { id: 'ch3-q3', concept: 'd12', difficulty: 2, skill: L('Centre de symétrie', 'Centre of symmetry', 'مركز التماثل'),
          stem: L(R`Quel point est un centre de symétrie de $\mathcal{C}_f$ ?`, R`Which point is a centre of symmetry of $\mathcal{C}_f$?`, R`أي نقطة هي مركز تماثل للمنحنى $\mathcal{C}_f$؟`),
          options: [
            ok(same(R`$\Omega(-1,-1)$`)),
            no(same(R`$\Omega(-1,0)$`), L(R`$f(-2-x)+f(x)=-2$, donc $2b=-2$ et $b=-1$.`, R`$f(-2-x)+f(x)=-2$, so $2b=-2$ and $b=-1$.`, R`$f(-2-x)+f(x)=-2$، إذن $2b=-2$ و$b=-1$.`), 'symmetry-condition'),
            no(same(R`$\Omega(0,1)$`), L(R`$(0,1)$ est le minimum local ; $D_f$ n’est même pas symétrique par rapport à $0$.`, R`$(0,1)$ is the local minimum; $D_f$ is not even symmetric about $0$.`, R`$(0,1)$ هي القيمة الدنيا المحلية؛ و$D_f$ ليست حتى متماثلة بالنسبة لـ $0$.`), 'symmetry-condition'),
            no(L(R`Aucun ; la droite $x=-1$ est un axe de symétrie`, R`None; the line $x=-1$ is an axis of symmetry`, R`لا يوجد؛ المستقيم $x=-1$ محور تماثل`), L(R`$f(-2-x)=-f(x)-2\neq f(x)$ : ce n’est pas un axe.`, R`$f(-2-x)=-f(x)-2\neq f(x)$: not an axis.`, R`$f(-2-x)=-f(x)-2\neq f(x)$: ليس محورا.`), 'symmetry-condition')
          ], answer: 0,
          explanation: L(R`Pour $x\neq-1$, $-2-x\neq-1$ et $f(-2-x)+f(x)=(-2-x)+\frac{1}{-1-x}+x+\frac{1}{x+1}=-2=2\times(-1)$ : $\Omega(-1,-1)$.`, R`For $x\neq-1$, $-2-x\neq-1$ and $f(-2-x)+f(x)=(-2-x)+\frac{1}{-1-x}+x+\frac{1}{x+1}=-2=2\times(-1)$: $\Omega(-1,-1)$.`, R`من أجل $x\neq-1$: $-2-x\neq-1$ و$f(-2-x)+f(x)=(-2-x)+\frac{1}{-1-x}+x+\frac{1}{x+1}=-2=2\times(-1)$: $\Omega(-1,-1)$.`) },
        { id: 'ch3-q4', concept: 'd13', difficulty: 2, skill: L('Asymptotes', 'Asymptotes', 'المقاربات'),
          stem: L(R`Quelles sont les asymptotes de $\mathcal{C}_f$ ?`, R`What are the asymptotes of $\mathcal{C}_f$?`, R`ما هي مقاربات $\mathcal{C}_f$؟`),
          options: [
            ok(L(R`$x=-1$ et $y=x$`, R`$x=-1$ and $y=x$`, R`$x=-1$ و$y=x$`)),
            no(L(R`$x=-1$ et $y=x+1$`, R`$x=-1$ and $y=x+1$`, R`$x=-1$ و$y=x+1$`), L(R`$f(x)-x=\frac{1}{x+1}\to0$ : l’ordonnée à l’origine est $0$.`, R`$f(x)-x=\frac{1}{x+1}\to0$: the intercept is $0$.`, R`$f(x)-x=\frac{1}{x+1}\to0$: الأرتوب عند الأصل هو $0$.`), 'asymptote'),
            no(L(R`$x=-1$ et $y=1$`, R`$x=-1$ and $y=1$`, R`$x=-1$ و$y=1$`), L(R`$f(x)\to\pm\infty$ en $\pm\infty$ : pas d’asymptote horizontale.`, R`$f(x)\to\pm\infty$ at $\pm\infty$: no horizontal asymptote.`, R`$f(x)\to\pm\infty$ في $\pm\infty$: لا مقارب أفقي.`), 'asymptote'),
            no(L(R`$y=x$ seulement`, R`Only $y=x$`, R`$y=x$ فقط`), L(R`$\lim\limits_{x\to-1^\pm}f(x)=\pm\infty$ : il y a aussi une asymptote verticale.`, R`$\lim\limits_{x\to-1^\pm}f(x)=\pm\infty$: there is also a vertical asymptote.`, R`$\lim\limits_{x\to-1^\pm}f(x)=\pm\infty$: يوجد أيضا مقارب عمودي.`), 'asymptote')
          ], answer: 0,
          explanation: L(R`$\frac{1}{x+1}\to\pm\infty$ en $-1$ : asymptote verticale $x=-1$. $f(x)-x=\frac{1}{x+1}\to0$ en $\pm\infty$ : asymptote oblique $y=x$.`, R`$\frac{1}{x+1}\to\pm\infty$ at $-1$: vertical asymptote $x=-1$. $f(x)-x=\frac{1}{x+1}\to0$ at $\pm\infty$: oblique asymptote $y=x$.`, R`$\frac{1}{x+1}\to\pm\infty$ في $-1$: مقارب عمودي $x=-1$. $f(x)-x=\frac{1}{x+1}\to0$ في $\pm\infty$: مقارب مائل $y=x$.`) },
        { id: 'ch3-q5', concept: 'd13', difficulty: 2, skill: L('Concavité', 'Concavity', 'التقعر'),
          stem: L(R`Sachant que $f''(x)=\dfrac{2}{(x+1)^3}$, que peut-on dire de $\mathcal{C}_f$ ?`, R`Given $f''(x)=\dfrac{2}{(x+1)^3}$, what can be said about $\mathcal{C}_f$?`, R`علما أن $f''(x)=\dfrac{2}{(x+1)^3}$، ماذا نقول عن $\mathcal{C}_f$؟`),
          options: [
            ok(L(R`Concave sur $]-\infty;-1[$, convexe sur $]-1;+\infty[$, sans point d’inflexion`, R`Concave on $]-\infty;-1[$, convex on $]-1;+\infty[$, no inflection point`, R`مقعر على $]-\infty;-1[$، محدب على $]-1;+\infty[$، دون نقطة انعطاف`)),
            no(L(R`Convexe sur $]-\infty;-1[$, concave sur $]-1;+\infty[$`, R`Convex on $]-\infty;-1[$, concave on $]-1;+\infty[$`, R`محدب على $]-\infty;-1[$، مقعر على $]-1;+\infty[$`), L(R`Pour $x< -1$, $(x+1)^3< 0$ donc $f''< 0$ : concave.`, R`For $x< -1$, $(x+1)^3< 0$ so $f''< 0$: concave.`, R`من أجل $x< -1$: $(x+1)^3< 0$ إذن $f''< 0$: مقعر.`), 'inflection'),
            no(L(R`Un point d’inflexion d’abscisse $-1$`, R`An inflection point with abscissa $-1$`, R`نقطة انعطاف أفصولها $-1$`), L(R`$f$ n’est pas définie en $-1$ : la courbe n’y a aucun point.`, R`$f$ is not defined at $-1$: the curve has no point there.`, R`$f$ غير معرفة في $-1$: لا نقطة للمنحنى هناك.`), 'inflection'),
            no(L(R`Un point d’inflexion en $(0,1)$`, R`An inflection point at $(0,1)$`, R`نقطة انعطاف في $(0,1)$`), L(R`En $0$ c’est $f'$ qui s’annule (minimum) ; $f''(0)=2>0$.`, R`At $0$ it is $f'$ that vanishes (minimum); $f''(0)=2>0$.`, R`في $0$ تنعدم $f'$ (قيمة دنيا)؛ و$f''(0)=2>0$.`), 'inflection')
          ], answer: 0,
          explanation: L(R`$f''$ a le signe de $x+1$ : négative sur $]-\infty;-1[$ (concave), positive sur $]-1;+\infty[$ (convexe). Elle ne s’annule jamais, et $-1\notin D_f$ : pas d’inflexion.`, R`$f''$ has the sign of $x+1$: negative on $]-\infty;-1[$ (concave), positive on $]-1;+\infty[$ (convex). It never vanishes, and $-1\notin D_f$: no inflection.`, R`إشارة $f''$ هي إشارة $x+1$: سالبة على $]-\infty;-1[$ (مقعر)، وموجبة على $]-1;+\infty[$ (محدب). لا تنعدم أبدا، و$-1\notin D_f$: لا انعطاف.`) },
        { id: 'ch3-q6', concept: 'd14', difficulty: 3, skill: L('Primitive avec condition', 'Antiderivative with a condition', 'دالة أصلية بشرط'),
          stem: L(R`Quelle est la primitive $F$ de $g(x)=1-\dfrac{1}{(x+1)^2}$ sur $]-1;+\infty[$ telle que $F(0)=0$ ?`, R`What is the antiderivative $F$ of $g(x)=1-\dfrac{1}{(x+1)^2}$ on $]-1;+\infty[$ with $F(0)=0$?`, R`ما هي الدالة الأصلية $F$ لـ $g(x)=1-\dfrac{1}{(x+1)^2}$ على $]-1;+\infty[$ بحيث $F(0)=0$؟`),
          options: [
            ok(same(R`$F(x)=x+\dfrac{1}{x+1}-1$`)),
            no(same(R`$F(x)=x+\dfrac{1}{x+1}$`), L(R`C’est bien une primitive ($g=f'$), mais $F(0)=1\neq0$.`, R`It is an antiderivative ($g=f'$), but $F(0)=1\neq0$.`, R`إنها دالة أصلية ($g=f'$) لكن $F(0)=1\neq0$.`), 'primitive-constant'),
            no(same(R`$F(x)=x-\dfrac{1}{x+1}+1$`), L(R`$\left(-\frac{1}{x+1}\right)'=+\frac{1}{(x+1)^2}$ : le signe est inversé.`, R`$\left(-\frac{1}{x+1}\right)'=+\frac{1}{(x+1)^2}$: the sign is reversed.`, R`$\left(-\frac{1}{x+1}\right)'=+\frac{1}{(x+1)^2}$: الإشارة معكوسة.`), 'primitive-formula'),
            no(same(R`$F(x)=x+\dfrac{1}{3(x+1)^3}-\dfrac13$`), L(R`$\frac{1}{(x+1)^2}=(x+1)^{-2}$ a pour primitive $\frac{(x+1)^{-1}}{-1}$ : l’exposant augmente de $1$.`, R`$\frac{1}{(x+1)^2}=(x+1)^{-2}$ has antiderivative $\frac{(x+1)^{-1}}{-1}$: the exponent increases by $1$.`, R`$\frac{1}{(x+1)^2}=(x+1)^{-2}$ دالتها الأصلية $\frac{(x+1)^{-1}}{-1}$: الأس يزداد بـ $1$.`), 'primitive-formula')
          ], answer: 0,
          explanation: L(R`$g=f'$, donc les primitives de $g$ sont $f+c$. $F(0)=f(0)+c=1+c=0$ donne $c=-1$ : $F(x)=x+\frac{1}{x+1}-1=\frac{x^2}{x+1}$.`, R`$g=f'$, so the antiderivatives of $g$ are $f+c$. $F(0)=f(0)+c=1+c=0$ gives $c=-1$: $F(x)=x+\frac{1}{x+1}-1=\frac{x^2}{x+1}$.`, R`$g=f'$، إذن الدوال الأصلية لـ $g$ هي $f+c$. $F(0)=f(0)+c=1+c=0$ يعطي $c=-1$: $F(x)=x+\frac{1}{x+1}-1=\frac{x^2}{x+1}$.`) }
      ] }
  ];

  /* ───────── Flashcards (spaced repetition) ───────── */
  const card = (id, concept, kind, front, back) => ({ id, concept, kind, front, back });
  const C = (id, concept, kind, f, b) => card(id, concept, kind, L(f[0], f[1], f[2]), L(b[0], b[1], b[2]));
  S.flashcards = [
    C('f-d1-1', 'd1', 'definition', [R`Nombre dérivé $f'(x_0)$`, R`The derivative $f'(x_0)$`, R`العدد المشتق $f'(x_0)$`],
      [R`$f'(x_0)=\lim\limits_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$, si cette limite est <strong>finie</strong>.`, R`$f'(x_0)=\lim\limits_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$, if this limit is <strong>finite</strong>.`, R`$f'(x_0)=\lim\limits_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$، إذا كانت هذه النهاية <strong>منتهية</strong>.`]),
    C('f-d1-2', 'd1', 'property', [R`Caractérisation avec $\varphi$`, R`Characterisation with $\varphi$`, R`التمييز بواسطة $\varphi$`],
      [R`$f$ dérivable en $x_0$ $\iff$ $f(x)=f(x_0)+l(x-x_0)+(x-x_0)\varphi(x)$ avec $\varphi(x)\to0$ ; alors $l=f'(x_0)$.`, R`$f$ differentiable at $x_0$ $\iff$ $f(x)=f(x_0)+l(x-x_0)+(x-x_0)\varphi(x)$ with $\varphi(x)\to0$; then $l=f'(x_0)$.`, R`$f$ قابلة للاشتقاق في $x_0$ $\iff$ $f(x)=f(x_0)+l(x-x_0)+(x-x_0)\varphi(x)$ مع $\varphi(x)\to0$؛ وعندئذ $l=f'(x_0)$.`]),
    C('f-d1-3', 'd1', 'mistake', [R`« Le taux donne $\frac00$, donc $f$ n’est pas dérivable »`, R`“The rate gives $\frac00$, so $f$ is not differentiable”`, R`«المعدل يعطي $\frac00$، إذن $f$ غير قابلة للاشتقاق»`],
      [R`Faux : le taux donne <em>toujours</em> $\frac00$ au point. On simplifie par $x-x_0$, puis on cherche la limite.`, R`False: the rate <em>always</em> gives $\frac00$ at the point. Cancel $x-x_0$, then look for the limit.`, R`خطأ: المعدل يعطي <em>دائما</em> $\frac00$ في النقطة. نختزل $x-x_0$ ثم نبحث عن النهاية.`]),
    C('f-d2-1', 'd2', 'pattern', [R`Équation de la tangente en $x_0$`, R`Tangent line at $x_0$`, R`معادلة المماس في $x_0$`],
      [R`$y=f'(x_0)(x-x_0)+f(x_0)$`, R`$y=f'(x_0)(x-x_0)+f(x_0)$`, R`$y=f'(x_0)(x-x_0)+f(x_0)$`]),
    C('f-d2-2', 'd2', 'property', [R`Approximation affine près de $x_0$`, R`Affine approximation near $x_0$`, R`التقريب التآلفي قرب $x_0$`],
      [R`$f(x_0+h)\approx f(x_0)+hf'(x_0)$ pour $h$ proche de $0$ ; l’erreur est négligeable devant $h$.`, R`$f(x_0+h)\approx f(x_0)+hf'(x_0)$ for $h$ near $0$; the error is negligible compared with $h$.`, R`$f(x_0+h)\approx f(x_0)+hf'(x_0)$ من أجل $h$ قريب من $0$؛ والخطأ مهمل أمام $h$.`]),
    C('f-d2-3', 'd2', 'pattern', [R`Trouver les tangentes passant par un point $A$ hors de la courbe`, R`Finding the tangents through a point $A$ off the curve`, R`إيجاد المماسات المارة من نقطة $A$ خارج المنحنى`],
      [R`Écrire la tangente en un point $a$ inconnu, imposer qu’elle passe par $A$, résoudre l’équation en $a$.`, R`Write the tangent at an unknown point $a$, require that it passes through $A$, solve for $a$.`, R`نكتب المماس في نقطة $a$ مجهولة، ونفرض أنه يمر من $A$، ثم نحل المعادلة في $a$.`]),
    C('f-d3-1', 'd3', 'theorem', [R`Dérivable en $x_0$ (intérieur) $\iff$ ?`, R`Differentiable at $x_0$ (interior) $\iff$ ?`, R`قابلة للاشتقاق في $x_0$ (داخلي) $\iff$ ؟`],
      [R`Dérivable à droite et à gauche en $x_0$ avec $f'_d(x_0)=f'_g(x_0)$.`, R`Right- and left-differentiable at $x_0$ with $f'_d(x_0)=f'_g(x_0)$.`, R`قابلة للاشتقاق على اليمين وعلى اليسار في $x_0$ مع $f'_d(x_0)=f'_g(x_0)$.`]),
    C('f-d3-2', 'd3', 'mistake', [R`Au raccord, utiliser la même formule des deux côtés`, R`Using one formula on both sides of a join`, R`استعمال نفس الصيغة من جهتي نقطة الالتحام`],
      [R`Chaque taux se calcule avec la formule valable <strong>de son côté</strong> ; la valeur $f(x_0)$ vient de la définition en $x_0$.`, R`Each rate uses the formula valid <strong>on its own side</strong>; the value $f(x_0)$ comes from the definition at $x_0$.`, R`كل معدل يحسب بالصيغة الصالحة <strong>في جهته</strong>؛ والقيمة $f(x_0)$ تأتي من التعريف في $x_0$.`]),
    C('f-d3-3', 'd3', 'condition', [R`Quand un taux qui tend vers $\pm\infty$ donne-t-il un nombre dérivé ?`, R`When does a rate tending to $\pm\infty$ give a derivative?`, R`متى يعطي معدل يؤول إلى $\pm\infty$ عددا مشتقا؟`],
      [R`Jamais : il faut une limite <strong>finie</strong>. Ex. $\sqrt x$ en $0^+$ (tangente verticale).`, R`Never: the limit must be <strong>finite</strong>. E.g. $\sqrt x$ at $0^+$ (vertical tangent).`, R`أبدا: يلزم أن تكون النهاية <strong>منتهية</strong>. مثال: $\sqrt x$ في $0^+$ (مماس عمودي).`]),
    C('f-d4-1', 'd4', 'theorem', [R`Lien dérivabilité / continuité`, R`Differentiability and continuity`, R`العلاقة بين قابلية الاشتقاق والاتصال`],
      [R`Dérivable en $x_0$ $\Rightarrow$ continue en $x_0$. Réciproque fausse : $|x|$ en $0$.`, R`Differentiable at $x_0$ $\Rightarrow$ continuous at $x_0$. Converse false: $|x|$ at $0$.`, R`قابلة للاشتقاق في $x_0$ $\Rightarrow$ متصلة في $x_0$. والعكس خاطئ: $|x|$ في $0$.`]),
    C('f-d4-2', 'd4', 'pattern', [R`Test le plus rapide de non-dérivabilité`, R`Quickest test of non-differentiability`, R`أسرع اختبار لعدم قابلية الاشتقاق`],
      [R`Si $f$ n’est pas continue en $x_0$, elle n’y est pas dérivable (contraposée).`, R`If $f$ is not continuous at $x_0$, it is not differentiable there (contrapositive).`, R`إذا لم تكن $f$ متصلة في $x_0$ فهي غير قابلة للاشتقاق فيه (استلزام مضاد).`]),
    C('f-d4-3', 'd4', 'mistake', [R`« $f$ n’est pas dérivable en $x_0$, donc elle n’y est pas continue »`, R`“$f$ is not differentiable at $x_0$, so it is not continuous there”`, R`«$f$ غير قابلة للاشتقاق في $x_0$، إذن غير متصلة فيه»`],
      [R`Faux : $|x|$ et $\sqrt[3]{x}$ sont continues en $0$ sans y être dérivables.`, R`False: $|x|$ and $\sqrt[3]{x}$ are continuous at $0$ without being differentiable there.`, R`خطأ: $|x|$ و$\sqrt[3]{x}$ متصلتان في $0$ دون أن تكونا قابلتين للاشتقاق فيه.`]),
    C('f-d5-1', 'd5', 'pattern', [R`$(fg)'$ et $\left(\frac fg\right)'$`, R`$(fg)'$ and $\left(\frac fg\right)'$`, R`$(fg)'$ و$\left(\frac fg\right)'$`],
      [R`$(fg)'=f'g+fg'$ ; $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$ ($g\neq0$).`, R`$(fg)'=f'g+fg'$; $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$ ($g\neq0$).`, R`$(fg)'=f'g+fg'$؛ $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$ ($g\neq0$).`]),
    C('f-d5-2', 'd5', 'pattern', [R`$\tan'$, $(\sqrt x)'$ et leurs domaines`, R`$\tan'$, $(\sqrt x)'$ and their domains`, R`$\tan'$ و$(\sqrt x)'$ ومجالاتهما`],
      [R`$\tan'=1+\tan^2=\frac{1}{\cos^2}$ sur chaque $\left]-\frac{\pi}{2}+k\pi;\frac{\pi}{2}+k\pi\right[$ ; $(\sqrt x)'=\frac{1}{2\sqrt x}$ sur $\mathbb{R}_+^*$.`, R`$\tan'=1+\tan^2=\frac{1}{\cos^2}$ on each $\left]-\frac{\pi}{2}+k\pi;\frac{\pi}{2}+k\pi\right[$; $(\sqrt x)'=\frac{1}{2\sqrt x}$ on $\mathbb{R}_+^*$.`, R`$\tan'=1+\tan^2=\frac{1}{\cos^2}$ على كل $\left]-\frac{\pi}{2}+k\pi;\frac{\pi}{2}+k\pi\right[$؛ $(\sqrt x)'=\frac{1}{2\sqrt x}$ على $\mathbb{R}_+^*$.`]),
    C('f-d5-3', 'd5', 'condition', [R`Condition pour $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$`, R`Condition for $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$`, R`شرط $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$`],
      [R`$f$ dérivable et $f>0$ (strictement). Là où $f$ s’annule, revenir au taux d’accroissement.`, R`$f$ differentiable and $f>0$ (strictly). Where $f$ vanishes, go back to the rate of change.`, R`$f$ قابلة للاشتقاق و$f>0$ (قطعا). وحيث تنعدم $f$ نرجع إلى معدل التغير.`]),
    C('f-d6-1', 'd6', 'theorem', [R`Dérivée de $g\circ f$`, R`Derivative of $g\circ f$`, R`مشتقة $g\circ f$`],
      [R`$(g\circ f)'(x)=g'\big(f(x)\big)\times f'(x)$, si $f(I)\subset J$.`, R`$(g\circ f)'(x)=g'\big(f(x)\big)\times f'(x)$, if $f(I)\subset J$.`, R`$(g\circ f)'(x)=g'\big(f(x)\big)\times f'(x)$، إذا كان $f(I)\subset J$.`]),
    C('f-d6-2', 'd6', 'mistake', [R`$\big(\sin(x^2)\big)'=\cos(x^2)$`, R`$\big(\sin(x^2)\big)'=\cos(x^2)$`, R`$\big(\sin(x^2)\big)'=\cos(x^2)$`],
      [R`Il manque la dérivée intérieure : $\big(\sin(x^2)\big)'=2x\cos(x^2)$.`, R`The inner derivative is missing: $\big(\sin(x^2)\big)'=2x\cos(x^2)$.`, R`تنقص المشتقة الداخلية: $\big(\sin(x^2)\big)'=2x\cos(x^2)$.`]),
    C('f-d6-3', 'd6', 'property', [R`Parité de la dérivée`, R`Parity of the derivative`, R`زوجية المشتقة`],
      [R`$f$ paire dérivable $\Rightarrow$ $f'$ impaire ; $f$ impaire $\Rightarrow$ $f'$ paire.`, R`$f$ even and differentiable $\Rightarrow$ $f'$ odd; $f$ odd $\Rightarrow$ $f'$ even.`, R`$f$ زوجية وقابلة للاشتقاق $\Rightarrow$ $f'$ فردية؛ $f$ فردية $\Rightarrow$ $f'$ زوجية.`]),
    C('f-d7-1', 'd7', 'theorem', [R`Dérivée de la réciproque en $y_0=f(x_0)$`, R`Derivative of the inverse at $y_0=f(x_0)$`, R`مشتقة العكسية في $y_0=f(x_0)$`],
      [R`$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$, si $f$ est continue, strictement monotone et $f'(x_0)\neq0$.`, R`$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$, if $f$ is continuous, strictly monotone and $f'(x_0)\neq0$.`, R`$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$، إذا كانت $f$ متصلة ورتيبة قطعا و$f'(x_0)\neq0$.`]),
    C('f-d7-2', 'd7', 'mistake', [R`Calculer $\frac{1}{f'(y_0)}$`, R`Computing $\frac{1}{f'(y_0)}$`, R`حساب $\frac{1}{f'(y_0)}$`],
      [R`$f'$ se calcule en $x_0=f^{-1}(y_0)$ : chercher d’abord l’antécédent.`, R`$f'$ is computed at $x_0=f^{-1}(y_0)$: find the preimage first.`, R`$f'$ تحسب في $x_0=f^{-1}(y_0)$: ابحث أولا عن السابق.`]),
    C('f-d7-3', 'd7', 'condition', [R`Si $f'(x_0)=0$ ?`, R`If $f'(x_0)=0$?`, R`إذا كان $f'(x_0)=0$؟`],
      [R`$f^{-1}$ n’est pas dérivable en $f(x_0)$ : tangente verticale (ex. $\sqrt[3]{x}$ en $0$).`, R`$f^{-1}$ is not differentiable at $f(x_0)$: vertical tangent (e.g. $\sqrt[3]{x}$ at $0$).`, R`$f^{-1}$ غير قابلة للاشتقاق في $f(x_0)$: مماس عمودي (مثال: $\sqrt[3]{x}$ في $0$).`]),
    C('f-d8-1', 'd8', 'pattern', [R`$\arctan'$ et $(\arctan u)'$`, R`$\arctan'$ and $(\arctan u)'$`, R`$\arctan'$ و$(\arctan u)'$`],
      [R`$\arctan'(x)=\frac{1}{1+x^2}$ sur $\mathbb{R}$ ; $(\arctan u)'=\frac{u'}{1+u^2}$.`, R`$\arctan'(x)=\frac{1}{1+x^2}$ on $\mathbb{R}$; $(\arctan u)'=\frac{u'}{1+u^2}$.`, R`$\arctan'(x)=\frac{1}{1+x^2}$ على $\mathbb{R}$؛ $(\arctan u)'=\frac{u'}{1+u^2}$.`]),
    C('f-d8-2', 'd8', 'pattern', [R`$\left(\sqrt[n]{x}\right)'$ et $\left(\sqrt[n]{u}\right)'$`, R`$\left(\sqrt[n]{x}\right)'$ and $\left(\sqrt[n]{u}\right)'$`, R`$\left(\sqrt[n]{x}\right)'$ و$\left(\sqrt[n]{u}\right)'$`],
      [R`$\frac{1}{n\sqrt[n]{x^{n-1}}}$ sur $\mathbb{R}_+^*$ ; $\frac{u'}{n\left(\sqrt[n]{u}\right)^{n-1}}$ si $u>0$.`, R`$\frac{1}{n\sqrt[n]{x^{n-1}}}$ on $\mathbb{R}_+^*$; $\frac{u'}{n\left(\sqrt[n]{u}\right)^{n-1}}$ if $u>0$.`, R`$\frac{1}{n\sqrt[n]{x^{n-1}}}$ على $\mathbb{R}_+^*$؛ $\frac{u'}{n\left(\sqrt[n]{u}\right)^{n-1}}$ إذا كان $u>0$.`]),
    C('f-d8-3', 'd8', 'pattern', [R`$(x^r)'$ et $(u^r)'$, $r\in\mathbb{Q}^*$`, R`$(x^r)'$ and $(u^r)'$, $r\in\mathbb{Q}^*$`, R`$(x^r)'$ و$(u^r)'$، $r\in\mathbb{Q}^*$`],
      [R`$(x^r)'=rx^{r-1}$ sur $\mathbb{R}_+^*$ ; $(u^r)'=ru'u^{r-1}$ si $u>0$.`, R`$(x^r)'=rx^{r-1}$ on $\mathbb{R}_+^*$; $(u^r)'=ru'u^{r-1}$ if $u>0$.`, R`$(x^r)'=rx^{r-1}$ على $\mathbb{R}_+^*$؛ $(u^r)'=ru'u^{r-1}$ إذا كان $u>0$.`]),
    C('f-d9-1', 'd9', 'theorem', [R`Théorème de Rolle`, R`Rolle’s theorem`, R`مبرهنة رول`],
      [R`$f$ continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b)$ $\Rightarrow$ $\exists c\in\,]a,b[$, $f'(c)=0$.`, R`$f$ continuous on $[a,b]$, differentiable on $]a,b[$, $f(a)=f(b)$ $\Rightarrow$ $\exists c\in\,]a,b[$, $f'(c)=0$.`, R`$f$ متصلة على $[a,b]$، قابلة للاشتقاق على $]a,b[$، $f(a)=f(b)$ $\Rightarrow$ $\exists c\in\,]a,b[$، $f'(c)=0$.`]),
    C('f-d9-2', 'd9', 'mistake', [R`« Rolle donne un unique $c$ »`, R`“Rolle gives a unique $c$”`, R`«مبرهنة رول تعطي $c$ وحيدا»`],
      [R`Non : au moins un. Rolle ne donne ni l’unicité ni la valeur de $c$.`, R`No: at least one. Rolle gives neither uniqueness nor the value of $c$.`, R`لا: على الأقل واحد. مبرهنة رول لا تعطي الوحدانية ولا قيمة $c$.`]),
    C('f-d9-3', 'd9', 'pattern', [R`Prouver qu’une équation a au plus une solution`, R`Proving an equation has at most one solution`, R`البرهان على أن معادلة لها حل واحد على الأكثر`],
      [R`Si $f'$ ne s’annule pas sur l’intervalle, deux racines donneraient par Rolle un zéro de $f'$ : contradiction.`, R`If $f'$ never vanishes on the interval, two roots would give a zero of $f'$ by Rolle: contradiction.`, R`إذا كانت $f'$ لا تنعدم على المجال، فجذران سيعطيان بمبرهنة رول صفرا لـ $f'$: تناقض.`]),
    C('f-d10-1', 'd10', 'theorem', [R`Théorème des accroissements finis`, R`Mean value theorem`, R`مبرهنة التزايدات المنتهية`],
      [R`$f$ continue sur $[a,b]$, dérivable sur $]a,b[$ $\Rightarrow$ $\exists c\in\,]a,b[$, $f(b)-f(a)=(b-a)f'(c)$.`, R`$f$ continuous on $[a,b]$, differentiable on $]a,b[$ $\Rightarrow$ $\exists c\in\,]a,b[$, $f(b)-f(a)=(b-a)f'(c)$.`, R`$f$ متصلة على $[a,b]$، قابلة للاشتقاق على $]a,b[$ $\Rightarrow$ $\exists c\in\,]a,b[$، $f(b)-f(a)=(b-a)f'(c)$.`]),
    C('f-d10-2', 'd10', 'theorem', [R`Inégalité des accroissements finis`, R`Mean value inequality`, R`متفاوتة التزايدات المنتهية`],
      [R`$m\le f'\le M$ sur $]a,b[$ $\Rightarrow$ $m(b-a)\le f(b)-f(a)\le M(b-a)$.`, R`$m\le f'\le M$ on $]a,b[$ $\Rightarrow$ $m(b-a)\le f(b)-f(a)\le M(b-a)$.`, R`$m\le f'\le M$ على $]a,b[$ $\Rightarrow$ $m(b-a)\le f(b)-f(a)\le M(b-a)$.`]),
    C('f-d10-3', 'd10', 'property', [R`$|f'|\le k$ sur $[a,b]$ donne...`, R`$|f'|\le k$ on $[a,b]$ gives...`, R`$|f'|\le k$ على $[a,b]$ يعطي...`],
      [R`$|f(x)-f(y)|\le k|x-y|$ pour tous $x,y\in[a,b]$ ; avec $k< 1$ et $f(I)\subset I$ : $|u_n-\ell|\le k^n|u_0-\ell|$.`, R`$|f(x)-f(y)|\le k|x-y|$ for all $x,y\in[a,b]$; with $k< 1$ and $f(I)\subset I$: $|u_n-\ell|\le k^n|u_0-\ell|$.`, R`$|f(x)-f(y)|\le k|x-y|$ لكل $x,y\in[a,b]$؛ ومع $k< 1$ و$f(I)\subset I$: $|u_n-\ell|\le k^n|u_0-\ell|$.`]),
    C('f-d11-1', 'd11', 'theorem', [R`Signe de $f'$ et monotonie`, R`Sign of $f'$ and monotonicity`, R`إشارة $f'$ والرتابة`],
      [R`Sur un <strong>intervalle</strong> : $f'\ge0\iff f$ croissante ; $f'\le0\iff f$ décroissante ; $f'=0\iff f$ constante.`, R`On an <strong>interval</strong>: $f'\ge0\iff f$ increasing; $f'\le0\iff f$ decreasing; $f'=0\iff f$ constant.`, R`على <strong>مجال</strong>: $f'\ge0\iff f$ تزايدية؛ $f'\le0\iff f$ تناقصية؛ $f'=0\iff f$ ثابتة.`]),
    C('f-d11-2', 'd11', 'condition', [R`Stricte croissance avec $f'\ge0$`, R`Strict increase with $f'\ge0$`, R`التزايد القطعي مع $f'\ge0$`],
      [R`Si $f'\ge0$ ne s’annule qu’en un nombre fini de points de l’intervalle : strictement croissante ($x^3$).`, R`If $f'\ge0$ vanishes at finitely many points of the interval only: strictly increasing ($x^3$).`, R`إذا كانت $f'\ge0$ لا تنعدم إلا في عدد منته من نقط المجال: تزايدية قطعا ($x^3$).`]),
    C('f-d11-3', 'd11', 'mistake', [R`« $f'(x_0)=0$, donc extremum en $x_0$ »`, R`“$f'(x_0)=0$, so an extremum at $x_0$”`, R`«$f'(x_0)=0$، إذن قيمة قصوى في $x_0$»`],
      [R`Il faut que $f'$ change de signe. $x^3$ en $0$ : $f'(0)=0$ sans extremum.`, R`$f'$ must change sign. $x^3$ at $0$: $f'(0)=0$ with no extremum.`, R`يجب أن تغير $f'$ إشارتها. $x^3$ في $0$: $f'(0)=0$ دون قيمة قصوى.`]),
    C('f-d12-1', 'd12', 'condition', [R`Axe de symétrie $x=a$`, R`Axis of symmetry $x=a$`, R`محور التماثل $x=a$`],
      [R`$2a-x\in D_f$ et $f(2a-x)=f(x)$ pour tout $x\in D_f$.`, R`$2a-x\in D_f$ and $f(2a-x)=f(x)$ for all $x\in D_f$.`, R`$2a-x\in D_f$ و$f(2a-x)=f(x)$ لكل $x\in D_f$.`]),
    C('f-d12-2', 'd12', 'condition', [R`Centre de symétrie $\Omega(a,b)$`, R`Centre of symmetry $\Omega(a,b)$`, R`مركز التماثل $\Omega(a,b)$`],
      [R`$2a-x\in D_f$ et $f(2a-x)+f(x)=2b$ pour tout $x\in D_f$.`, R`$2a-x\in D_f$ and $f(2a-x)+f(x)=2b$ for all $x\in D_f$.`, R`$2a-x\in D_f$ و$f(2a-x)+f(x)=2b$ لكل $x\in D_f$.`]),
    C('f-d12-3', 'd12', 'pattern', [R`Période de $\sin(\omega x)$, $\cos(\omega x)$, $\tan$`, R`Period of $\sin(\omega x)$, $\cos(\omega x)$, $\tan$`, R`دور $\sin(\omega x)$ و$\cos(\omega x)$ و$\tan$`],
      [R`$\frac{2\pi}{|\omega|}$ pour $\sin(\omega x)$ et $\cos(\omega x)$ ; $\pi$ pour $\tan$.`, R`$\frac{2\pi}{|\omega|}$ for $\sin(\omega x)$ and $\cos(\omega x)$; $\pi$ for $\tan$.`, R`$\frac{2\pi}{|\omega|}$ لـ $\sin(\omega x)$ و$\cos(\omega x)$؛ و$\pi$ لـ $\tan$.`]),
    C('f-d13-1', 'd13', 'theorem', [R`Signe de $f''$ et allure de la courbe`, R`Sign of $f''$ and shape of the curve`, R`إشارة $f''$ وشكل المنحنى`],
      [R`$f''\ge0$ : convexe (au-dessus des tangentes) ; $f''\le0$ : concave (au-dessous).`, R`$f''\ge0$: convex (above its tangents); $f''\le0$: concave (below).`, R`$f''\ge0$: محدب (فوق مماساته)؛ $f''\le0$: مقعر (تحتها).`]),
    C('f-d13-2', 'd13', 'condition', [R`Point d’inflexion en $x_0$`, R`Inflection point at $x_0$`, R`نقطة انعطاف في $x_0$`],
      [R`$f''$ s’annule en $x_0$ <strong>en changeant de signe</strong> ($x^4$ en $0$ : non).`, R`$f''$ vanishes at $x_0$ <strong>and changes sign</strong> ($x^4$ at $0$: no).`, R`$f''$ تنعدم في $x_0$ <strong>مع تغيير إشارتها</strong> ($x^4$ في $0$: لا).`]),
    C('f-d13-3', 'd13', 'pattern', [R`Chercher une asymptote oblique`, R`Looking for an oblique asymptote`, R`البحث عن مقارب مائل`],
      [R`$\lim\frac{f(x)}{x}=a\neq0$, puis $\lim\big(f(x)-ax\big)=b$ finie : $y=ax+b$. Si $f(x)-ax\to\pm\infty$ : branche parabolique de direction $y=ax$.`, R`$\lim\frac{f(x)}{x}=a\neq0$, then a finite $\lim\big(f(x)-ax\big)=b$: $y=ax+b$. If $f(x)-ax\to\pm\infty$: parabolic branch in the direction $y=ax$.`, R`$\lim\frac{f(x)}{x}=a\neq0$، ثم $\lim\big(f(x)-ax\big)=b$ منتهية: $y=ax+b$. وإذا كان $f(x)-ax\to\pm\infty$: فرع شلجمي في اتجاه $y=ax$.`]),
    C('f-d14-1', 'd14', 'definition', [R`Primitive de $f$ sur $I$`, R`Antiderivative of $f$ on $I$`, R`دالة أصلية لـ $f$ على $I$`],
      [R`$F$ dérivable sur $I$ avec $F'=f$. Toute fonction continue sur un intervalle en admet une.`, R`$F$ differentiable on $I$ with $F'=f$. Every function continuous on an interval has one.`, R`$F$ قابلة للاشتقاق على $I$ مع $F'=f$. كل دالة متصلة على مجال تقبل واحدة.`]),
    C('f-d14-2', 'd14', 'property', [R`Toutes les primitives`, R`All antiderivatives`, R`كل الدوال الأصلية`],
      [R`Sur un intervalle : $F+c$, $c\in\mathbb{R}$ ; une seule vérifie $G(x_0)=y_0$.`, R`On an interval: $F+c$, $c\in\mathbb{R}$; exactly one satisfies $G(x_0)=y_0$.`, R`على مجال: $F+c$ حيث $c\in\mathbb{R}$؛ وواحدة فقط تحقق $G(x_0)=y_0$.`]),
    C('f-d14-3', 'd14', 'pattern', [R`Primitives de $u'u^r$ et de $\frac{u'}{1+u^2}$`, R`Antiderivatives of $u'u^r$ and $\frac{u'}{1+u^2}$`, R`الدوال الأصلية لـ $u'u^r$ و$\frac{u'}{1+u^2}$`],
      [R`$\frac{u^{r+1}}{r+1}$ ($r\neq-1$) et $\arctan u$.`, R`$\frac{u^{r+1}}{r+1}$ ($r\neq-1$) and $\arctan u$.`, R`$\frac{u^{r+1}}{r+1}$ ($r\neq-1$) و$\arctan u$.`])
  ];

  /* ───────── Active recall (answer from memory, then compare) ───────── */
  const rec = (id, concept, kind, q, a) => ({ id, concept, kind, q, a });
  const Q = (id, concept, kind, q, a) => rec(id, concept, kind, L(q[0], q[1], q[2]), L(a[0], a[1], a[2]));
  S.recall = [
    Q('r-d1-1', 'd1', 'definition', [R`Écris les deux formes de la définition de $f'(x_0)$.`, R`Write both forms of the definition of $f'(x_0)$.`, R`اكتب صيغتي تعريف $f'(x_0)$.`],
      [R`$\lim\limits_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$ et $\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$, limites finies.`, R`$\lim\limits_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$ and $\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$, finite limits.`, R`$\lim\limits_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$ و$\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$، نهايتان منتهيتان.`]),
    Q('r-d1-2', 'd1', 'reasoning', [R`Calcule $f'(2)$ pour $f(x)=x^2$ avec le taux, sans formule.`, R`Compute $f'(2)$ for $f(x)=x^2$ from the rate, without any formula.`, R`احسب $f'(2)$ من أجل $f(x)=x^2$ بمعدل التغير دون صيغة.`],
      [R`$\frac{x^2-4}{x-2}=x+2\to4$, donc $f'(2)=4$.`, R`$\frac{x^2-4}{x-2}=x+2\to4$, so $f'(2)=4$.`, R`$\frac{x^2-4}{x-2}=x+2\to4$، إذن $f'(2)=4$.`]),
    Q('r-d1-3', 'd1', 'reasoning', [R`Que vaut $\lim\limits_{x\to0}\frac{\sin x}{x}$, vue comme un nombre dérivé ?`, R`What is $\lim\limits_{x\to0}\frac{\sin x}{x}$, seen as a derivative?`, R`ما قيمة $\lim\limits_{x\to0}\frac{\sin x}{x}$ إذا اعتبرناها عددا مشتقا؟`],
      [R`C’est le taux de $\sin$ en $0$ : $\sin'(0)=\cos0=1$.`, R`It is the rate of $\sin$ at $0$: $\sin'(0)=\cos0=1$.`, R`إنه معدل تغير $\sin$ في $0$: $\sin'(0)=\cos0=1$.`]),
    Q('r-d2-1', 'd2', 'pattern', [R`Écris la tangente à $y=x^3$ au point d’abscisse $1$.`, R`Write the tangent to $y=x^3$ at the point with abscissa $1$.`, R`اكتب مماس $y=x^3$ في النقطة ذات الأفصول $1$.`],
      [R`$f(1)=1$, $f'(1)=3$ : $y=3(x-1)+1=3x-2$.`, R`$f(1)=1$, $f'(1)=3$: $y=3(x-1)+1=3x-2$.`, R`$f(1)=1$ و$f'(1)=3$: $y=3(x-1)+1=3x-2$.`]),
    Q('r-d2-2', 'd2', 'reasoning', [R`Donne une valeur approchée de $\sqrt{9{,}06}$ par l’approximation affine.`, R`Approximate $\sqrt{9.06}$ with the affine approximation.`, R`أعط قيمة مقربة لـ $\sqrt{9{,}06}$ بالتقريب التآلفي.`],
      [R`$\sqrt{9+h}\approx3+\frac{h}{6}$ ; avec $h=0{,}06$ : $3{,}01$.`, R`$\sqrt{9+h}\approx3+\frac{h}{6}$; with $h=0.06$: $3.01$.`, R`$\sqrt{9+h}\approx3+\frac{h}{6}$؛ مع $h=0{,}06$: $3{,}01$.`]),
    Q('r-d2-3', 'd2', 'condition', [R`Comment trouve-t-on les points où la tangente est horizontale ?`, R`How do we find the points where the tangent is horizontal?`, R`كيف نجد النقط التي يكون فيها المماس أفقيا؟`],
      [R`On résout $f'(x)=0$ (pente nulle).`, R`Solve $f'(x)=0$ (zero slope).`, R`نحل $f'(x)=0$ (ميل منعدم).`]),
    Q('r-d3-1', 'd3', 'theorem', [R`Énonce la proposition 2 (dérivées latérales).`, R`State Proposition 2 (one-sided derivatives).`, R`اذكر الخاصية 2 (المشتقات الجانبية).`],
      [R`$f$ dérivable en $x_0$ $\iff$ $f'_d(x_0)$ et $f'_g(x_0)$ existent et sont égales.`, R`$f$ differentiable at $x_0$ $\iff$ $f'_d(x_0)$ and $f'_g(x_0)$ exist and are equal.`, R`$f$ قابلة للاشتقاق في $x_0$ $\iff$ $f'_d(x_0)$ و$f'_g(x_0)$ موجودان ومتساويان.`]),
    Q('r-d3-2', 'd3', 'reasoning', [R`Calcule $f'_d(0)$ et $f'_g(0)$ pour $f(x)=|x|$.`, R`Compute $f'_d(0)$ and $f'_g(0)$ for $f(x)=|x|$.`, R`احسب $f'_d(0)$ و$f'_g(0)$ من أجل $f(x)=|x|$.`],
      [R`$\frac{|x|}{x}=1$ à droite, $-1$ à gauche : $f'_d(0)=1\neq-1=f'_g(0)$.`, R`$\frac{|x|}{x}=1$ on the right, $-1$ on the left: $f'_d(0)=1\neq-1=f'_g(0)$.`, R`$\frac{|x|}{x}=1$ على اليمين و$-1$ على اليسار: $f'_d(0)=1\neq-1=f'_g(0)$.`]),
    Q('r-d3-3', 'd3', 'reasoning', [R`Pourquoi $\sqrt x$ n’est-elle pas dérivable à droite en $0$ ?`, R`Why is $\sqrt x$ not right-differentiable at $0$?`, R`لماذا $\sqrt x$ غير قابلة للاشتقاق على يمين $0$؟`],
      [R`Le taux $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to+\infty$ : limite non finie (tangente verticale).`, R`The rate $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to+\infty$: not a finite limit (vertical tangent).`, R`المعدل $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to+\infty$: نهاية غير منتهية (مماس عمودي).`]),
    Q('r-d4-1', 'd4', 'theorem', [R`Énonce et démontre la proposition 4 en une ligne.`, R`State and prove Proposition 4 in one line.`, R`اذكر الخاصية 4 وبرهن عليها في سطر واحد.`],
      [R`Dérivable $\Rightarrow$ continue : $f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}\to0\times f'(x_0)=0$.`, R`Differentiable $\Rightarrow$ continuous: $f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}\to0\times f'(x_0)=0$.`, R`قابلة للاشتقاق $\Rightarrow$ متصلة: $f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}\to0\times f'(x_0)=0$.`]),
    Q('r-d4-2', 'd4', 'reasoning', [R`Donne deux fonctions continues en $0$ mais non dérivables en $0$, pour deux raisons différentes.`, R`Give two functions continuous at $0$ but not differentiable there, for two different reasons.`, R`أعط دالتين متصلتين في $0$ وغير قابلتين للاشتقاق فيه، لسببين مختلفين.`],
      [R`$|x|$ (dérivées latérales différentes) et $\sqrt[3]{x}$ (taux infini).`, R`$|x|$ (different one-sided derivatives) and $\sqrt[3]{x}$ (infinite rate).`, R`$|x|$ (مشتقات جانبية مختلفة) و$\sqrt[3]{x}$ (معدل لانهائي).`]),
    Q('r-d4-3', 'd4', 'relation', [R`Que conclure si $f$ n’est pas dérivable en $x_0$ ?`, R`What follows if $f$ is not differentiable at $x_0$?`, R`ماذا نستنتج إذا لم تكن $f$ قابلة للاشتقاق في $x_0$؟`],
      [R`Rien sur la continuité : elle peut être continue ($|x|$) ou non ($E$).`, R`Nothing about continuity: it may be continuous ($|x|$) or not ($E$).`, R`لا شيء حول الاتصال: قد تكون متصلة ($|x|$) أو لا ($E$).`]),
    Q('r-d5-1', 'd5', 'pattern', [R`Récite le tableau : $(x^n)'$, $\left(\frac1x\right)'$, $\cos'$, $\big(\sin(ax+b)\big)'$.`, R`Recite the table: $(x^n)'$, $\left(\frac1x\right)'$, $\cos'$, $\big(\sin(ax+b)\big)'$.`, R`استظهر الجدول: $(x^n)'$، $\left(\frac1x\right)'$، $\cos'$، $\big(\sin(ax+b)\big)'$.`],
      [R`$nx^{n-1}$ ; $-\frac{1}{x^2}$ ; $-\sin$ ; $a\cos(ax+b)$.`, R`$nx^{n-1}$; $-\frac{1}{x^2}$; $-\sin$; $a\cos(ax+b)$.`, R`$nx^{n-1}$؛ $-\frac{1}{x^2}$؛ $-\sin$؛ $a\cos(ax+b)$.`]),
    Q('r-d5-2', 'd5', 'reasoning', [R`Dérive $f(x)=\frac{x-1}{x+1}$.`, R`Differentiate $f(x)=\frac{x-1}{x+1}$.`, R`اشتق $f(x)=\frac{x-1}{x+1}$.`],
      [R`$f'(x)=\frac{(x+1)-(x-1)}{(x+1)^2}=\frac{2}{(x+1)^2}$.`, R`$f'(x)=\frac{(x+1)-(x-1)}{(x+1)^2}=\frac{2}{(x+1)^2}$.`, R`$f'(x)=\frac{(x+1)-(x-1)}{(x+1)^2}=\frac{2}{(x+1)^2}$.`]),
    Q('r-d5-3', 'd5', 'pattern', [R`Que vaut $(f^n)'$ ?`, R`What is $(f^n)'$?`, R`ما هي $(f^n)'$؟`],
      [R`$(f^n)'=nf'f^{n-1}$.`, R`$(f^n)'=nf'f^{n-1}$.`, R`$(f^n)'=nf'f^{n-1}$.`]),
    Q('r-d6-1', 'd6', 'theorem', [R`Énonce la dérivée d’une composée avec ses hypothèses.`, R`State the chain rule with its hypotheses.`, R`اذكر مشتقة مركب دالتين مع فرضياتها.`],
      [R`$f$ dérivable sur $I$, $g$ sur $J$, $f(I)\subset J$ : $(g\circ f)'=f'\times g'\circ f$.`, R`$f$ differentiable on $I$, $g$ on $J$, $f(I)\subset J$: $(g\circ f)'=f'\times g'\circ f$.`, R`$f$ قابلة للاشتقاق على $I$ و$g$ على $J$ و$f(I)\subset J$: $(g\circ f)'=f'\times g'\circ f$.`]),
    Q('r-d6-2', 'd6', 'reasoning', [R`Dérive $\cos(3x^2+1)$.`, R`Differentiate $\cos(3x^2+1)$.`, R`اشتق $\cos(3x^2+1)$.`],
      [R`$-6x\sin(3x^2+1)$.`, R`$-6x\sin(3x^2+1)$.`, R`$-6x\sin(3x^2+1)$.`]),
    Q('r-d6-3', 'd6', 'reasoning', [R`$f(2)=1$, $f'(2)=4$, $g'(1)=-3$ : que vaut $(g\circ f)'(2)$ ?`, R`$f(2)=1$, $f'(2)=4$, $g'(1)=-3$: what is $(g\circ f)'(2)$?`, R`$f(2)=1$، $f'(2)=4$، $g'(1)=-3$: ما قيمة $(g\circ f)'(2)$؟`],
      [R`$g'(f(2))\,f'(2)=g'(1)\times4=-12$.`, R`$g'(f(2))\,f'(2)=g'(1)\times4=-12$.`, R`$g'(f(2))\,f'(2)=g'(1)\times4=-12$.`]),
    Q('r-d7-1', 'd7', 'theorem', [R`Énonce la proposition 6 avec toutes ses hypothèses.`, R`State Proposition 6 with all its hypotheses.`, R`اذكر الخاصية 6 بكل فرضياتها.`],
      [R`$f$ continue, strictement monotone sur $I$, dérivable en $x_0$ avec $f'(x_0)\neq0$ : $\left(f^{-1}\right)'(f(x_0))=\frac{1}{f'(x_0)}$.`, R`$f$ continuous, strictly monotone on $I$, differentiable at $x_0$ with $f'(x_0)\neq0$: $\left(f^{-1}\right)'(f(x_0))=\frac{1}{f'(x_0)}$.`, R`$f$ متصلة ورتيبة قطعا على $I$، قابلة للاشتقاق في $x_0$ مع $f'(x_0)\neq0$: $\left(f^{-1}\right)'(f(x_0))=\frac{1}{f'(x_0)}$.`]),
    Q('r-d7-2', 'd7', 'reasoning', [R`$f(x)=x^3+2x$ : calcule $\left(f^{-1}\right)'(3)$.`, R`$f(x)=x^3+2x$: compute $\left(f^{-1}\right)'(3)$.`, R`$f(x)=x^3+2x$: احسب $\left(f^{-1}\right)'(3)$.`],
      [R`$f(1)=3$, $f'(1)=5$ : $\frac15$.`, R`$f(1)=3$, $f'(1)=5$: $\frac15$.`, R`$f(1)=3$ و$f'(1)=5$: $\frac15$.`]),
    Q('r-d7-3', 'd7', 'reasoning', [R`Retrouve $\arctan'$ à partir de la réciproque.`, R`Derive $\arctan'$ from the inverse rule.`, R`استنتج $\arctan'$ انطلاقا من قاعدة العكسية.`],
      [R`$\arctan'(x)=\frac{1}{\tan'(\arctan x)}=\frac{1}{1+\tan^2(\arctan x)}=\frac{1}{1+x^2}$.`, R`$\arctan'(x)=\frac{1}{\tan'(\arctan x)}=\frac{1}{1+\tan^2(\arctan x)}=\frac{1}{1+x^2}$.`, R`$\arctan'(x)=\frac{1}{\tan'(\arctan x)}=\frac{1}{1+\tan^2(\arctan x)}=\frac{1}{1+x^2}$.`]),
    Q('r-d8-1', 'd8', 'reasoning', [R`Dérive $\arctan(x^2)$.`, R`Differentiate $\arctan(x^2)$.`, R`اشتق $\arctan(x^2)$.`],
      [R`$\frac{2x}{1+x^4}$.`, R`$\frac{2x}{1+x^4}$.`, R`$\frac{2x}{1+x^4}$.`]),
    Q('r-d8-2', 'd8', 'reasoning', [R`Calcule $\left(\sqrt[4]{x}\right)'$ en $x=16$.`, R`Compute $\left(\sqrt[4]{x}\right)'$ at $x=16$.`, R`احسب $\left(\sqrt[4]{x}\right)'$ في $x=16$.`],
      [R`$\frac{1}{4\sqrt[4]{16^3}}=\frac{1}{4\times8}=\frac{1}{32}$.`, R`$\frac{1}{4\sqrt[4]{16^3}}=\frac{1}{4\times8}=\frac{1}{32}$.`, R`$\frac{1}{4\sqrt[4]{16^3}}=\frac{1}{4\times8}=\frac{1}{32}$.`]),
    Q('r-d8-3', 'd8', 'condition', [R`Pourquoi $\sqrt[n]{\ }$ n’est-elle pas dérivable en $0$ ?`, R`Why is $\sqrt[n]{\ }$ not differentiable at $0$?`, R`لماذا $\sqrt[n]{\ }$ غير قابلة للاشتقاق في $0$؟`],
      [R`C’est la réciproque de $x^n$, dont la dérivée $nx^{n-1}$ s’annule en $0$ : tangente verticale.`, R`It is the inverse of $x^n$, whose derivative $nx^{n-1}$ vanishes at $0$: vertical tangent.`, R`إنها عكسية $x^n$ التي تنعدم مشتقتها $nx^{n-1}$ في $0$: مماس عمودي.`]),
    Q('r-d9-1', 'd9', 'theorem', [R`Énonce Rolle avec ses trois hypothèses.`, R`State Rolle with its three hypotheses.`, R`اذكر مبرهنة رول بفرضياتها الثلاث.`],
      [R`Continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b)$ $\Rightarrow$ $\exists c\in\,]a,b[$, $f'(c)=0$.`, R`Continuous on $[a,b]$, differentiable on $]a,b[$, $f(a)=f(b)$ $\Rightarrow$ $\exists c\in\,]a,b[$, $f'(c)=0$.`, R`متصلة على $[a,b]$، قابلة للاشتقاق على $]a,b[$، $f(a)=f(b)$ $\Rightarrow$ $\exists c\in\,]a,b[$، $f'(c)=0$.`]),
    Q('r-d9-2', 'd9', 'reasoning', [R`Donne un contre-exemple montrant que la dérivabilité est nécessaire dans Rolle.`, R`Give a counterexample showing differentiability is needed in Rolle.`, R`أعط مثالا مضادا يبين أن قابلية الاشتقاق ضرورية في مبرهنة رول.`],
      [R`$|x|$ sur $[-1,1]$ : $f(-1)=f(1)$ mais $f'$ ne s’annule jamais (non dérivable en $0$).`, R`$|x|$ on $[-1,1]$: $f(-1)=f(1)$ but $f'$ never vanishes (not differentiable at $0$).`, R`$|x|$ على $[-1,1]$: $f(-1)=f(1)$ لكن $f'$ لا تنعدم أبدا (غير قابلة للاشتقاق في $0$).`]),
    Q('r-d9-3', 'd9', 'relation', [R`Si $f$ a $n$ racines distinctes sur un intervalle, que dire de $f'$ ?`, R`If $f$ has $n$ distinct roots on an interval, what about $f'$?`, R`إذا كانت لـ $f$ عدد $n$ من الجذور المختلفة على مجال، ماذا نقول عن $f'$؟`],
      [R`$f'$ a au moins $n-1$ racines distinctes (Rolle entre racines consécutives).`, R`$f'$ has at least $n-1$ distinct roots (Rolle between consecutive roots).`, R`لـ $f'$ على الأقل $n-1$ جذرا مختلفا (رول بين جذور متتالية).`]),
    Q('r-d10-1', 'd10', 'theorem', [R`Énonce le TAF et son interprétation graphique.`, R`State the MVT and its graphical meaning.`, R`اذكر مبرهنة التزايدات المنتهية وتأويلها المبياني.`],
      [R`$\exists c\in\,]a,b[$, $f(b)-f(a)=(b-a)f'(c)$ : une tangente parallèle à la corde.`, R`$\exists c\in\,]a,b[$, $f(b)-f(a)=(b-a)f'(c)$: a tangent parallel to the chord.`, R`$\exists c\in\,]a,b[$، $f(b)-f(a)=(b-a)f'(c)$: مماس مواز للوتر.`]),
    Q('r-d10-2', 'd10', 'reasoning', [R`Montre que $|\sin a-\sin b|\le|a-b|$.`, R`Show that $|\sin a-\sin b|\le|a-b|$.`, R`بين أن $|\sin a-\sin b|\le|a-b|$.`],
      [R`$|\sin'|=|\cos|\le1$ ; corollaire de l’IAF avec $k=1$.`, R`$|\sin'|=|\cos|\le1$; MVI corollary with $k=1$.`, R`$|\sin'|=|\cos|\le1$؛ نتيجة المتفاوتة مع $k=1$.`]),
    Q('r-d10-3', 'd10', 'reasoning', [R`Encadre $\sqrt{26}-5$ avec le TAF.`, R`Bound $\sqrt{26}-5$ with the MVT.`, R`أطر $\sqrt{26}-5$ بمبرهنة التزايدات المنتهية.`],
      [R`$\sqrt{26}-\sqrt{25}=\frac{1}{2\sqrt c}$, $25< c< 26$ : $\frac{1}{2\sqrt{26}}<\sqrt{26}-5<\frac{1}{10}$.`, R`$\sqrt{26}-\sqrt{25}=\frac{1}{2\sqrt c}$, $25< c< 26$: $\frac{1}{2\sqrt{26}}<\sqrt{26}-5<\frac{1}{10}$.`, R`$\sqrt{26}-\sqrt{25}=\frac{1}{2\sqrt c}$، $25< c< 26$: $\frac{1}{2\sqrt{26}}<\sqrt{26}-5<\frac{1}{10}$.`]),
    Q('r-d11-1', 'd11', 'theorem', [R`Énonce la proposition 10, et pourquoi elle exige un intervalle.`, R`State Proposition 10, and why it needs an interval.`, R`اذكر الخاصية 10، ولماذا تتطلب مجالا.`],
      [R`Sur un intervalle, signe de $f'$ $\iff$ sens de variation. Sur $\mathbb{R}^*$, $-\frac1x$ a $f'>0$ sans être croissante.`, R`On an interval, sign of $f'$ $\iff$ direction of variation. On $\mathbb{R}^*$, $-\frac1x$ has $f'>0$ without increasing.`, R`على مجال: إشارة $f'$ $\iff$ منحى التغير. على $\mathbb{R}^*$، $-\frac1x$ لها $f'>0$ دون أن تكون تزايدية.`]),
    Q('r-d11-2', 'd11', 'reasoning', [R`Montre que $\tan x\ge x$ sur $\left[0;\frac{\pi}{2}\right[$.`, R`Show that $\tan x\ge x$ on $\left[0;\frac{\pi}{2}\right[$.`, R`بين أن $\tan x\ge x$ على $\left[0;\frac{\pi}{2}\right[$.`],
      [R`$\varphi=\tan x-x$, $\varphi'=\tan^2x\ge0$, $\varphi(0)=0$ : $\varphi\ge0$.`, R`$\varphi=\tan x-x$, $\varphi'=\tan^2x\ge0$, $\varphi(0)=0$: $\varphi\ge0$.`, R`$\varphi=\tan x-x$، $\varphi'=\tan^2x\ge0$، $\varphi(0)=0$: $\varphi\ge0$.`]),
    Q('r-d11-3', 'd11', 'condition', [R`Quand un zéro de $f'$ donne-t-il un extremum ?`, R`When does a zero of $f'$ give an extremum?`, R`متى يعطي صفر لـ $f'$ قيمة قصوى؟`],
      [R`Quand $f'$ change de signe en ce point.`, R`When $f'$ changes sign at that point.`, R`عندما تغير $f'$ إشارتها في تلك النقطة.`]),
    Q('r-d12-1', 'd12', 'condition', [R`Écris les conditions d’axe $x=a$ et de centre $\Omega(a,b)$.`, R`Write the conditions for an axis $x=a$ and a centre $\Omega(a,b)$.`, R`اكتب شرطي المحور $x=a$ والمركز $\Omega(a,b)$.`],
      [R`$2a-x\in D_f$, puis $f(2a-x)=f(x)$ (axe) ou $f(2a-x)+f(x)=2b$ (centre).`, R`$2a-x\in D_f$, then $f(2a-x)=f(x)$ (axis) or $f(2a-x)+f(x)=2b$ (centre).`, R`$2a-x\in D_f$، ثم $f(2a-x)=f(x)$ (محور) أو $f(2a-x)+f(x)=2b$ (مركز).`]),
    Q('r-d12-2', 'd12', 'reasoning', [R`Quelle est la période de $\cos\frac{x}{3}$ ?`, R`What is the period of $\cos\frac{x}{3}$?`, R`ما هو دور $\cos\frac{x}{3}$؟`],
      [R`$\frac{2\pi}{1/3}=6\pi$.`, R`$\frac{2\pi}{1/3}=6\pi$.`, R`$\frac{2\pi}{1/3}=6\pi$.`]),
    Q('r-d12-3', 'd12', 'reasoning', [R`$f$ impaire et $\pi$-périodique : sur quel intervalle l’étudier ?`, R`$f$ odd and $\pi$-periodic: on which interval should it be studied?`, R`$f$ فردية ودورية دورها $\pi$: على أي مجال ندرسها؟`],
      [R`$\left[0;\frac{\pi}{2}\right]$ (dans $D_f$), puis symétrie de centre $O$ et translations.`, R`$\left[0;\frac{\pi}{2}\right]$ (within $D_f$), then symmetry about $O$ and translations.`, R`$\left[0;\frac{\pi}{2}\right]$ (ضمن $D_f$)، ثم التماثل المركزي بالنسبة لـ $O$ والإزاحات.`]),
    Q('r-d13-1', 'd13', 'theorem', [R`Énonce la proposition 14.`, R`State Proposition 14.`, R`اذكر الخاصية 14.`],
      [R`$f''\ge0$ : convexe ; $f''\le0$ : concave ; $f''$ s’annule en changeant de signe : inflexion.`, R`$f''\ge0$: convex; $f''\le0$: concave; $f''$ vanishes and changes sign: inflection.`, R`$f''\ge0$: محدب؛ $f''\le0$: مقعر؛ $f''$ تنعدم مع تغيير إشارتها: انعطاف.`]),
    Q('r-d13-2', 'd13', 'reasoning', [R`Point d’inflexion de $x^3+3x^2$ ?`, R`Inflection point of $x^3+3x^2$?`, R`نقطة انعطاف $x^3+3x^2$؟`],
      [R`$f''=6x+6$ s’annule en $-1$ en changeant de signe : $(-1,2)$.`, R`$f''=6x+6$ vanishes at $-1$ and changes sign: $(-1,2)$.`, R`$f''=6x+6$ تنعدم في $-1$ مع تغيير إشارتها: $(-1,2)$.`]),
    Q('r-d13-3', 'd13', 'pattern', [R`Branche infinie de $x^2$ et de $\sqrt x$ en $+\infty$ ?`, R`Infinite branch of $x^2$ and of $\sqrt x$ at $+\infty$?`, R`الفرع اللانهائي لـ $x^2$ ولـ $\sqrt x$ في $+\infty$؟`],
      [R`$x^2$ : direction l’axe des ordonnées ($\frac{f}{x}\to\infty$) ; $\sqrt x$ : direction l’axe des abscisses ($\frac{f}{x}\to0$).`, R`$x^2$: direction of the y-axis ($\frac{f}{x}\to\infty$); $\sqrt x$: direction of the x-axis ($\frac{f}{x}\to0$).`, R`$x^2$: اتجاه محور الأراتيب ($\frac{f}{x}\to\infty$)؛ $\sqrt x$: اتجاه محور الأفاصيل ($\frac{f}{x}\to0$).`]),
    Q('r-d14-1', 'd14', 'definition', [R`Définis une primitive et décris toutes les primitives sur un intervalle.`, R`Define an antiderivative and describe all antiderivatives on an interval.`, R`عرّف الدالة الأصلية وصف كل الدوال الأصلية على مجال.`],
      [R`$F'=f$ sur $I$ ; toutes les primitives : $F+c$.`, R`$F'=f$ on $I$; all antiderivatives: $F+c$.`, R`$F'=f$ على $I$؛ كل الدوال الأصلية: $F+c$.`]),
    Q('r-d14-2', 'd14', 'reasoning', [R`Primitive de $\sin(3x)$ ?`, R`Antiderivative of $\sin(3x)$?`, R`الدالة الأصلية لـ $\sin(3x)$؟`],
      [R`$-\frac13\cos(3x)+c$.`, R`$-\frac13\cos(3x)+c$.`, R`$-\frac13\cos(3x)+c$.`]),
    Q('r-d14-3', 'd14', 'reasoning', [R`Primitive $F$ de $3x^2+1$ avec $F(1)=0$ ?`, R`Antiderivative $F$ of $3x^2+1$ with $F(1)=0$?`, R`الدالة الأصلية $F$ لـ $3x^2+1$ بحيث $F(1)=0$؟`],
      [R`$F(x)=x^3+x-2$.`, R`$F(x)=x^3+x-2$.`, R`$F(x)=x^3+x-2$.`])
  ];
})(window.SUITES);
