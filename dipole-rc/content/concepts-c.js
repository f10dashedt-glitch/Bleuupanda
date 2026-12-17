/* Le dipôle RC · concepts r9–r11: solution of the charging equation, the time constant, the charging current.
   Pre-authored; numeric answers rechecked by dipole-rc/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── r9 · Solution de l’équation de charge ───────── */
  S.concepts.r9 = {
    sci: L(
R`<p><strong>Forme de la solution.</strong> L’équation $u_c+\tau\frac{du_c}{dt}=E$ admet une solution de la forme</p>
<p>$$u_c(t)=A\,e^{-\lambda t}+B .$$</p>
<p><strong>Détermination des constantes.</strong> On remplace dans l’équation : $\frac{du_c}{dt}=-\lambda A\,e^{-\lambda t}$, donc</p>
<p>$$A\,e^{-\lambda t}\,(1-\lambda\tau)+B=E\quad\text{pour tout }t .$$</p>
<ul><li>Le terme en $e^{-\lambda t}$ doit disparaître : $\lambda=\frac{1}{\tau}=\frac{1}{RC}$.</li>
<li>Il reste $B=E$ (la valeur atteinte en régime permanent).</li>
<li>La condition initiale $u_c(0)=0$ (condensateur déchargé) donne $A+B=0$, soit $A=-E$.</li></ul>
<p><strong>Solution.</strong></p>
<p>$$u_c(t)=E\left(1-e^{-t/\tau}\right),\qquad q(t)=CE\left(1-e^{-t/\tau}\right).$$</p>
<p><strong>Contrôles.</strong> $u_c(0)=E(1-1)=0$ ✓ ; quand $t\to+\infty$, $e^{-t/\tau}\to0$ et $u_c\to E$ ✓. Dans l’exercice 1 du cours, la solution est écrite $u_C=A\left(1-e^{-\alpha t}\right)$ : par identification, $A=E$ et $\alpha=\frac1{RC}$.</p>`,
R`<p><strong>Form of the solution.</strong> The equation $u_c+\tau\frac{du_c}{dt}=E$ has a solution of the form</p>
<p>$$u_c(t)=A\,e^{-\lambda t}+B .$$</p>
<p><strong>Finding the constants.</strong> Substitute into the equation: $\frac{du_c}{dt}=-\lambda A\,e^{-\lambda t}$, so</p>
<p>$$A\,e^{-\lambda t}\,(1-\lambda\tau)+B=E\quad\text{for all }t .$$</p>
<ul><li>The $e^{-\lambda t}$ term must vanish: $\lambda=\frac{1}{\tau}=\frac{1}{RC}$.</li>
<li>What remains is $B=E$ (the steady-state value).</li>
<li>The initial condition $u_c(0)=0$ (uncharged capacitor) gives $A+B=0$, i.e. $A=-E$.</li></ul>
<p><strong>Solution.</strong></p>
<p>$$u_c(t)=E\left(1-e^{-t/\tau}\right),\qquad q(t)=CE\left(1-e^{-t/\tau}\right).$$</p>
<p><strong>Checks.</strong> $u_c(0)=E(1-1)=0$ ✓; as $t\to+\infty$, $e^{-t/\tau}\to0$ and $u_c\to E$ ✓. In exercise 1 of the course the solution is written $u_C=A\left(1-e^{-\alpha t}\right)$: by identification, $A=E$ and $\alpha=\frac1{RC}$.</p>`,
R`<p><strong>شكل الحل.</strong> تقبل المعادلة $u_c+\tau\frac{du_c}{dt}=E$ حلا على شكل</p>
<p>$$u_c(t)=A\,e^{-\lambda t}+B .$$</p>
<p><strong>تحديد الثوابت.</strong> نعوض في المعادلة: $\frac{du_c}{dt}=-\lambda A\,e^{-\lambda t}$، إذن</p>
<p>$$A\,e^{-\lambda t}\,(1-\lambda\tau)+B=E\quad\text{لكل }t .$$</p>
<ul><li>يجب أن يختفي الحد الذي يحتوي $e^{-\lambda t}$: $\lambda=\frac{1}{\tau}=\frac{1}{RC}$.</li>
<li>يبقى $B=E$ (القيمة في النظام الدائم).</li>
<li>الشرط البدئي $u_c(0)=0$ (مكثف غير مشحون) يعطي $A+B=0$ أي $A=-E$.</li></ul>
<p><strong>الحل.</strong></p>
<p>$$u_c(t)=E\left(1-e^{-t/\tau}\right),\qquad q(t)=CE\left(1-e^{-t/\tau}\right).$$</p>
<p><strong>تحقق.</strong> $u_c(0)=E(1-1)=0$ ✓؛ وعندما $t\to+\infty$ فإن $e^{-t/\tau}\to0$ و$u_c\to E$ ✓. في التمرين 1 من الدرس كتب الحل على شكل $u_C=A\left(1-e^{-\alpha t}\right)$: بالمطابقة $A=E$ و$\alpha=\frac1{RC}$.</p>`),
    child: L(
R`<p>La courbe de charge démarre vite puis ralentit, et s’approche de $E$ sans jamais la dépasser. C’est la forme « $1-e^{-t/\tau}$ » : au départ, on est loin du but, on avance vite ; plus on s’approche, plus on ralentit.</p>
<p>Chaque intervalle de durée $\tau$ comble environ 63 % de ce qui reste à faire. Après $\tau$, il reste 37 % du chemin ; après $2\tau$, 37 % de 37 %… Le condensateur n’atteint jamais <em>exactement</em> $E$, mais au bout de quelques $\tau$, la différence est invisible.</p>`,
R`<p>The charging curve starts fast, then slows down, and approaches $E$ without ever passing it. That is the “$1-e^{-t/\tau}$” shape: at the start you are far from the goal and move fast; the closer you get, the slower you go.</p>
<p>Each time interval of length $\tau$ covers about 63 % of what is left. After $\tau$, 37 % of the way remains; after $2\tau$, 37 % of 37 %… The capacitor never reaches $E$ <em>exactly</em>, but after a few $\tau$ the difference cannot be seen.</p>`,
R`<p>منحنى الشحن يبدأ سريعا ثم يتباطأ، ويقترب من $E$ دون أن يتجاوزها أبدا. هذا هو الشكل «$1-e^{-t/\tau}$»: في البداية نكون بعيدين عن الهدف فنتقدم بسرعة، وكلما اقتربنا تباطأنا.</p>
<p>كل مدة طولها $\tau$ تقطع حوالي 63 % مما تبقى. بعد $\tau$ يبقى 37 % من الطريق، وبعد $2\tau$ يبقى 37 % من 37 %… لا يبلغ المكثف $E$ <em>بالضبط</em> أبدا، لكن بعد بضع مرات $\tau$ يصبح الفرق غير مرئي.</p>`),
    stages: {
      understand: [
        { id: 'r9-u1', difficulty: 1, skill: L('La solution de la charge', 'The charging solution', 'حل الشحن'),
          stem: L(R`Un condensateur initialement déchargé est chargé sous $E$ à travers $R$. Quelle est l’expression de $u_c(t)$ ?`, R`An initially uncharged capacitor is charged at $E$ through $R$. What is $u_c(t)$?`, R`نشحن مكثفا غير مشحون بدئيا تحت $E$ عبر $R$. ما تعبير $u_c(t)$؟`),
          options: [
            ok(same(R`$u_c(t)=E\left(1-e^{-t/\tau}\right)$`)),
            no(same(R`$u_c(t)=E\,e^{-t/\tau}$`), L(R`Cette expression part de $E$ et décroît : c’est la décharge. À la charge, $u_c(0)=0$.`, R`This starts at $E$ and decreases: it is the discharge. While charging, $u_c(0)=0$.`, R`هذا التعبير ينطلق من $E$ ويتناقص: إنه التفريغ. عند الشحن $u_c(0)=0$.`), 'solution-form'),
            no(same(R`$u_c(t)=E\left(1-e^{t/\tau}\right)$`), L(R`Avec $e^{+t/\tau}$, la tension partirait vers $-\infty$ : l’exposant doit être négatif.`, R`With $e^{+t/\tau}$ the voltage would run off to $-\infty$: the exponent must be negative.`, R`مع $e^{+t/\tau}$ يؤول التوتر إلى $-\infty$: يجب أن يكون الأس سالبا.`), 'exp-log'),
            no(same(R`$u_c(t)=E\left(1-e^{-\tau t}\right)$`), L(R`L’exposant doit être sans unité : c’est $\frac t\tau$, pas $\tau t$ (qui serait en $\text{s}^2$).`, R`The exponent must have no unit: it is $\frac t\tau$, not $\tau t$ (which would be in $\text{s}^2$).`, R`يجب أن يكون الأس بدون وحدة: إنه $\frac t\tau$ وليس $\tau t$ (الذي وحدته $\text{s}^2$).`), 'solution-form')
          ], answer: 0,
          explanation: L(R`$u_c(t)=E\left(1-e^{-t/\tau}\right)$ avec $\tau=RC$ : elle vaut $0$ à $t=0$ et tend vers $E$.`, R`$u_c(t)=E\left(1-e^{-t/\tau}\right)$ with $\tau=RC$: it is $0$ at $t=0$ and tends to $E$.`, R`$u_c(t)=E\left(1-e^{-t/\tau}\right)$ مع $\tau=RC$: تساوي $0$ عند $t=0$ وتؤول إلى $E$.`) },
        { id: 'r9-u2', difficulty: 1, skill: L('Identifier $\\lambda$', 'Identifying $\\lambda$', 'تحديد $\\lambda$'),
          stem: L(R`On cherche $u_c=A\,e^{-\lambda t}+B$, solution de $u_c+\tau\frac{du_c}{dt}=E$. Que vaut $\lambda$ ?`, R`We look for $u_c=A\,e^{-\lambda t}+B$ solving $u_c+\tau\frac{du_c}{dt}=E$. What is $\lambda$?`, R`نبحث عن $u_c=A\,e^{-\lambda t}+B$ حلا للمعادلة $u_c+\tau\frac{du_c}{dt}=E$. ما قيمة $\lambda$؟`),
          options: [
            ok(same(R`$\lambda=\dfrac{1}{\tau}$`)),
            no(same(R`$\lambda=\tau$`), L(R`$\lambda t$ doit être sans unité, donc $\lambda$ est l’inverse d’un temps : $\lambda=\frac1\tau$.`, R`$\lambda t$ must have no unit, so $\lambda$ is the reciprocal of a time: $\lambda=\frac1\tau$.`, R`يجب أن يكون $\lambda t$ بدون وحدة، إذن $\lambda$ مقلوب زمن: $\lambda=\frac1\tau$.`), 'solution-form'),
            no(same(R`$\lambda=-\dfrac{1}{\tau}$`), L(R`Le signe moins est déjà dans $e^{-\lambda t}$ ; avec $\lambda< 0$, l’exponentielle exploserait.`, R`The minus sign is already in $e^{-\lambda t}$; with $\lambda< 0$ the exponential would blow up.`, R`إشارة الناقص موجودة أصلا في $e^{-\lambda t}$؛ ومع $\lambda< 0$ تنفجر الدالة الأسية.`), 'solution-form'),
            no(same(R`$\lambda=\dfrac{E}{\tau}$`), L(R`$\lambda$ ne dépend pas de $E$ : elle vient de la condition $1-\lambda\tau=0$.`, R`$\lambda$ does not depend on $E$: it comes from the condition $1-\lambda\tau=0$.`, R`$\lambda$ لا تتعلق بـ $E$: إنها تأتي من الشرط $1-\lambda\tau=0$.`), 'solution-form')
          ], answer: 0,
          explanation: L(R`En remplaçant : $A\,e^{-\lambda t}(1-\lambda\tau)+B=E$ pour tout $t$, donc $1-\lambda\tau=0$ : $\lambda=\frac1\tau=\frac1{RC}$.`, R`Substituting: $A\,e^{-\lambda t}(1-\lambda\tau)+B=E$ for all $t$, so $1-\lambda\tau=0$: $\lambda=\frac1\tau=\frac1{RC}$.`, R`بالتعويض: $A\,e^{-\lambda t}(1-\lambda\tau)+B=E$ لكل $t$، إذن $1-\lambda\tau=0$: $\lambda=\frac1\tau=\frac1{RC}$.`) },
        { id: 'r9-u3', difficulty: 2, skill: L('Rôle de la condition initiale', 'Role of the initial condition', 'دور الشرط البدئي'),
          stem: L(R`Dans $u_c=A\,e^{-t/\tau}+B$, quelle information permet de trouver $A$ ?`, R`In $u_c=A\,e^{-t/\tau}+B$, which piece of information gives $A$?`, R`في $u_c=A\,e^{-t/\tau}+B$، أي معلومة تمكن من إيجاد $A$؟`),
          options: [
            ok(L(R`La condition initiale $u_c(0)=0$`, R`The initial condition $u_c(0)=0$`, R`الشرط البدئي $u_c(0)=0$`)),
            no(L(R`Le régime permanent $u_c\to E$`, R`The steady state $u_c\to E$`, R`النظام الدائم $u_c\to E$`), L(R`La limite en $+\infty$ donne $B=E$ (le terme en $A$ s’annule à l’infini) ; elle ne dit rien sur $A$.`, R`The limit at $+\infty$ gives $B=E$ (the $A$ term dies out); it says nothing about $A$.`, R`النهاية في $+\infty$ تعطي $B=E$ (الحد الذي يحتوي $A$ ينعدم)؛ ولا تقول شيئا عن $A$.`), 'solution-form'),
            no(L('L’équation différentielle seule', 'The differential equation alone', 'المعادلة التفاضلية وحدها'), L(R`L’équation fixe $\lambda$ et $B$, mais elle est vérifiée quel que soit $A$ : il faut une condition supplémentaire.`, R`The equation fixes $\lambda$ and $B$ but holds for any $A$: an extra condition is needed.`, R`المعادلة تحدد $\lambda$ و$B$ لكنها تتحقق كيفما كانت $A$: يلزم شرط إضافي.`), 'solution-form'),
            no(L(R`On choisit $A=E$ par convention`, R`$A=E$ is chosen by convention`, R`نختار $A=E$ اصطلاحا`), L(R`$A$ n’est pas arbitraire : avec $u_c(0)=0$, on trouve $A=-E$.`, R`$A$ is not arbitrary: with $u_c(0)=0$ you find $A=-E$.`, R`$A$ ليست اعتباطية: مع $u_c(0)=0$ نجد $A=-E$.`), 'solution-form')
          ], answer: 0,
          explanation: L(R`À $t=0$ : $u_c(0)=A+B=0$ et $B=E$, donc $A=-E$.`, R`At $t=0$: $u_c(0)=A+B=0$ and $B=E$, so $A=-E$.`, R`عند $t=0$: $u_c(0)=A+B=0$ و$B=E$، إذن $A=-E$.`) }
      ],
      apply: [
        { id: 'r9-a1', difficulty: 2, skill: L('Identification (exercice 1)', 'Identification (exercise 1)', 'المطابقة (التمرين 1)'),
          stem: L(R`La solution est écrite $u_C(t)=A\left(1-e^{-\alpha t}\right)$. Que valent $A$ et $\alpha$ en fonction de $E$, $R$, $C$ ?`, R`The solution is written $u_C(t)=A\left(1-e^{-\alpha t}\right)$. What are $A$ and $\alpha$ in terms of $E$, $R$, $C$?`, R`كتب الحل على شكل $u_C(t)=A\left(1-e^{-\alpha t}\right)$. ما قيمتا $A$ و$\alpha$ بدلالة $E$ و$R$ و$C$؟`),
          options: [
            ok(same(R`$A=E$ ; $\alpha=\dfrac{1}{RC}$`)),
            no(same(R`$A=E$ ; $\alpha=RC$`), L(R`$\alpha t$ doit être sans unité : $\alpha$ est l’inverse de la constante de temps.`, R`$\alpha t$ must have no unit: $\alpha$ is the reciprocal of the time constant.`, R`يجب أن يكون $\alpha t$ بدون وحدة: $\alpha$ مقلوب ثابتة الزمن.`), 'tau-formula'),
            no(same(R`$A=-E$ ; $\alpha=\dfrac{1}{RC}$`), L(R`Ici le facteur $(1-e^{-\alpha t})$ contient déjà le signe : $A$ est la valeur finale, $E$.`, R`Here the factor $(1-e^{-\alpha t})$ already carries the sign: $A$ is the final value, $E$.`, R`هنا العامل $(1-e^{-\alpha t})$ يحمل الإشارة أصلا: $A$ هي القيمة النهائية $E$.`), 'solution-form'),
            no(same(R`$A=\dfrac ER$ ; $\alpha=\dfrac{1}{RC}$`), L(R`$\frac ER$ est une intensité ($I_0$), pas une tension.`, R`$\frac ER$ is a current ($I_0$), not a voltage.`, R`$\frac ER$ شدة تيار ($I_0$) وليست توترا.`), 'solution-form')
          ], answer: 0,
          explanation: L(R`Quand $t\to\infty$, $u_C\to A$, donc $A=E$. En reportant dans l’équation, $\alpha=\frac{1}{RC}$.`, R`As $t\to\infty$, $u_C\to A$, so $A=E$. Substituting into the equation gives $\alpha=\frac{1}{RC}$.`, R`عندما $t\to\infty$ فإن $u_C\to A$، إذن $A=E$. وبالتعويض في المعادلة $\alpha=\frac{1}{RC}$.`) },
        { id: 'r9-a2', difficulty: 2, skill: L('Calculer $u_c(t)$', 'Computing $u_c(t)$', 'حساب $u_c(t)$'),
          stem: L(R`$E=5\,\text{V}$ et $\tau=10\,\text{ms}$. Que vaut $u_c$ à $t=20\,\text{ms}$ (condensateur initialement déchargé) ?`, R`$E=5\,\text{V}$ and $\tau=10\,\text{ms}$. What is $u_c$ at $t=20\,\text{ms}$ (initially uncharged capacitor)?`, R`$E=5\,\text{V}$ و$\tau=10\,\text{ms}$. ما قيمة $u_c$ عند $t=20\,\text{ms}$ (مكثف غير مشحون بدئيا)؟`),
          options: [
            ok(N(R`$u_c\approx4{,}32\,\text{V}$`)),
            no(N(R`$u_c\approx0{,}68\,\text{V}$`), L(R`$5e^{-2}$ est la tension d’une <em>décharge</em> ; à la charge, $u_c=5(1-e^{-2})$.`, R`$5e^{-2}$ is the voltage of a <em>discharge</em>; while charging, $u_c=5(1-e^{-2})$.`, R`$5e^{-2}$ هو توتر <em>تفريغ</em>؛ عند الشحن $u_c=5(1-e^{-2})$.`), 'solution-form'),
            no(N(R`$u_c\approx3{,}16\,\text{V}$`), L(R`$3{,}16\,\text{V}\approx0{,}63E$ est la valeur à $t=\tau$ ; ici $t=2\tau$.`, R`$3.16\,\text{V}\approx0.63E$ is the value at $t=\tau$; here $t=2\tau$.`, R`$3{,}16\,\text{V}\approx0{,}63E$ هي القيمة عند $t=\tau$؛ هنا $t=2\tau$.`), 'tau-reading'),
            no(same(R`$u_c=10\,\text{V}$`), L(R`La charge n’est pas linéaire, et $u_c$ ne dépasse jamais $E=5\,\text{V}$.`, R`The charge is not linear, and $u_c$ never exceeds $E=5\,\text{V}$.`, R`الشحن ليس خطيا، و$u_c$ لا يتجاوز أبدا $E=5\,\text{V}$.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`$\frac t\tau=2$, donc $u_c=5\left(1-e^{-2}\right)\approx5\times0{,}865\approx4{,}32\,\text{V}$.`, R`$\frac t\tau=2$, so $u_c=5\left(1-e^{-2}\right)\approx5\times0.865\approx4.32\,\text{V}$.`, R`$\frac t\tau=2$، إذن $u_c=5\left(1-e^{-2}\right)\approx5\times0{,}865\approx4{,}32\,\text{V}$.`) }
      ],
      mastery: [
        { id: 'r9-m1', difficulty: 3, skill: L('Vérifier la solution', 'Checking the solution', 'التحقق من الحل'),
          stem: L(R`Pour vérifier que $u_c=E\left(1-e^{-t/\tau}\right)$ est solution, on calcule $\tau\frac{du_c}{dt}$. Que vaut-il ?`, R`To check that $u_c=E\left(1-e^{-t/\tau}\right)$ is a solution, we compute $\tau\frac{du_c}{dt}$. What is it?`, R`للتحقق من أن $u_c=E\left(1-e^{-t/\tau}\right)$ حل، نحسب $\tau\frac{du_c}{dt}$. ما قيمته؟`),
          options: [
            ok(same(R`$\tau\dfrac{du_c}{dt}=E\,e^{-t/\tau}$`)),
            no(same(R`$\tau\dfrac{du_c}{dt}=-E\,e^{-t/\tau}$`), L(R`La dérivée de $-e^{-t/\tau}$ est $+\frac1\tau e^{-t/\tau}$ : les deux signes moins se compensent.`, R`The derivative of $-e^{-t/\tau}$ is $+\frac1\tau e^{-t/\tau}$: the two minus signs cancel.`, R`مشتقة $-e^{-t/\tau}$ هي $+\frac1\tau e^{-t/\tau}$: الإشارتان السالبتان تتعادلان.`), 'exp-log'),
            no(same(R`$\tau\dfrac{du_c}{dt}=\dfrac{E}{\tau}\,e^{-t/\tau}$`), L(R`C’est $\frac{du_c}{dt}$ ; multiplié par $\tau$, le $\frac1\tau$ disparaît.`, R`That is $\frac{du_c}{dt}$; multiplied by $\tau$, the $\frac1\tau$ cancels.`, R`هذا هو $\frac{du_c}{dt}$؛ وبالضرب في $\tau$ يختفي $\frac1\tau$.`), 'algebra'),
            no(same(R`$\tau\dfrac{du_c}{dt}=E\left(1-e^{-t/\tau}\right)$`), L(R`C’est $u_c$ elle-même ; il faut dériver.`, R`That is $u_c$ itself; you need to differentiate.`, R`هذا هو $u_c$ نفسه؛ يجب الاشتقاق.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$, donc $\tau\frac{du_c}{dt}=Ee^{-t/\tau}$ et $u_c+\tau\frac{du_c}{dt}=E-Ee^{-t/\tau}+Ee^{-t/\tau}=E$ ✓.`, R`$\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$, so $\tau\frac{du_c}{dt}=Ee^{-t/\tau}$ and $u_c+\tau\frac{du_c}{dt}=E-Ee^{-t/\tau}+Ee^{-t/\tau}=E$ ✓.`, R`$\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$، إذن $\tau\frac{du_c}{dt}=Ee^{-t/\tau}$ و$u_c+\tau\frac{du_c}{dt}=E-Ee^{-t/\tau}+Ee^{-t/\tau}=E$ ✓.`) },
        { id: 'r9-m2', difficulty: 3, skill: L('Durée pour atteindre 99 %', 'Time to reach 99 %', 'المدة اللازمة لبلوغ 99 %'),
          stem: L(R`Au bout de combien de temps $u_c$ atteint-elle $99\,\%$ de $E$ ?`, R`After how long does $u_c$ reach $99\,\%$ of $E$?`, R`بعد كم من الزمن يبلغ $u_c$ نسبة $99\,\%$ من $E$؟`),
          options: [
            ok(N(R`$t=\tau\ln100\approx4{,}6\,\tau$`)),
            no(same(R`$t=\tau$`), L(R`À $t=\tau$, on n’est qu’à $63\,\%$ de $E$.`, R`At $t=\tau$ you are only at $63\,\%$ of $E$.`, R`عند $t=\tau$ لا نكون إلا عند $63\,\%$ من $E$.`), 'tau-reading'),
            no(same(R`$t=100\,\tau$`), L(R`$1-e^{-t/\tau}=0{,}99$ donne $e^{-t/\tau}=0{,}01$, soit $\frac t\tau=\ln100$, et non $100$.`, R`$1-e^{-t/\tau}=0.99$ gives $e^{-t/\tau}=0.01$, i.e. $\frac t\tau=\ln100$, not $100$.`, R`$1-e^{-t/\tau}=0{,}99$ تعطي $e^{-t/\tau}=0{,}01$ أي $\frac t\tau=\ln100$ وليس $100$.`), 'exp-log'),
            no(N(R`$t=0{,}99\,\tau$`), L(R`Le pourcentage ne se reporte pas sur $\tau$ : il faut résoudre $e^{-t/\tau}=0{,}01$.`, R`The percentage does not carry over to $\tau$: you have to solve $e^{-t/\tau}=0.01$.`, R`النسبة لا تنقل إلى $\tau$: يجب حل $e^{-t/\tau}=0{,}01$.`), 'exp-log')
          ], answer: 0,
          explanation: L(R`$E\left(1-e^{-t/\tau}\right)=0{,}99E\iff e^{-t/\tau}=0{,}01\iff t=\tau\ln100\approx4{,}6\,\tau$ : c’est pourquoi on considère la charge terminée vers $5\tau$.`, R`$E\left(1-e^{-t/\tau}\right)=0.99E\iff e^{-t/\tau}=0.01\iff t=\tau\ln100\approx4.6\,\tau$: that is why the charge is taken as complete around $5\tau$.`, R`$E\left(1-e^{-t/\tau}\right)=0{,}99E\iff e^{-t/\tau}=0{,}01\iff t=\tau\ln100\approx4{,}6\,\tau$: لهذا نعتبر الشحن منتهيا عند حوالي $5\tau$.`) },
        /* Détermination de A et τ: the method of the class notes (derive, substitute, regroup, identify). */
        { id: 'r9-m3', difficulty: 3, skill: L('Détermination de $A$ et $\\tau$', 'Finding $A$ and $\\tau$', 'تحديد $A$ و$\\tau$'),
          stem: L(R`<strong>Détermination de $A$ et $\tau$.</strong> Lors de la charge d’un condensateur à travers $R$ sous une tension constante $E$, la tension $u_C$ est solution de l’équation différentielle du circuit RC. On considère l’expression $u_C(t)=A\left(1-e^{-t/\tau}\right)$. Trouver l’expression de $A$ et de $\tau$.`,
                  R`<strong>Finding $A$ and $\tau$.</strong> When a capacitor charges through $R$ from a constant voltage $E$, the voltage $u_C$ is a solution of the RC circuit’s differential equation. Consider the expression $u_C(t)=A\left(1-e^{-t/\tau}\right)$. Find the expressions of $A$ and $\tau$.`,
                  R`<strong>تحديد $A$ و$\tau$.</strong> أثناء شحن مكثف عبر $R$ تحت توتر ثابت $E$، يكون التوتر $u_C$ حلا للمعادلة التفاضلية لدارة RC. نعتبر التعبير $u_C(t)=A\left(1-e^{-t/\tau}\right)$. أوجد تعبير $A$ و$\tau$.`),
          options: [
            ok(same(R`$A=E$ ; $\tau=RC$`)),
            no(same(R`$A=E$ ; $\tau=\dfrac{1}{RC}$`), L(R`L’identification donne $-1+\frac{RC}{\tau}=0$, soit $\frac{RC}{\tau}=1$ : $\tau$ est égal à $RC$, pas à son inverse. Contrôle d’unité : $\tau$ doit être en secondes pour que $\frac t\tau$ soit sans unité.`, R`Identification gives $-1+\frac{RC}{\tau}=0$, i.e. $\frac{RC}{\tau}=1$: $\tau$ equals $RC$, not its reciprocal. Unit check: $\tau$ must be in seconds so that $\frac t\tau$ has no unit.`, R`المطابقة تعطي $-1+\frac{RC}{\tau}=0$ أي $\frac{RC}{\tau}=1$: $\tau$ تساوي $RC$ وليس مقلوبها. مراقبة الوحدة: يجب أن تكون $\tau$ بالثانية ليكون $\frac t\tau$ بدون وحدة.`), 'tau-formula'),
            no(same(R`$A=-E$ ; $\tau=RC$`), L(R`Erreur de signe au regroupement : le terme constant est $+A$ et il doit égaler $E$. Physiquement, $u_C$ tend vers $A$ et le condensateur se charge jusqu’à $+E$.`, R`Sign error when regrouping: the constant term is $+A$ and it must equal $E$. Physically, $u_C$ tends to $A$ and the capacitor charges up to $+E$.`, R`خطأ في الإشارة عند التجميع: الحد الثابت هو $+A$ ويجب أن يساوي $E$. فيزيائيا، يؤول $u_C$ إلى $A$ والمكثف يشحن حتى $+E$.`), 'algebra'),
            no(L(R`Impossible : l’égalité contient $t$, donc $A$ et $\tau$ dépendent du temps.`, R`Impossible: the equality contains $t$, so $A$ and $\tau$ depend on time.`, R`مستحيل: المساواة تحتوي على $t$، إذن $A$ و$\tau$ تتعلقان بالزمن.`), L(R`$A$ et $\tau$ sont des constantes. C’est justement parce que l’égalité doit être vraie <em>pour tout</em> $t$ qu’on peut identifier : le terme constant et le coefficient de $e^{-t/\tau}$ doivent chacun s’annuler.`, R`$A$ and $\tau$ are constants. It is precisely because the equality must hold <em>for every</em> $t$ that we can identify: the constant term and the coefficient of $e^{-t/\tau}$ must each vanish.`, R`$A$ و$\tau$ ثابتتان. ولأن المساواة يجب أن تتحقق <em>لكل</em> $t$ يمكننا المطابقة: الحد الثابت ومعامل $e^{-t/\tau}$ يجب أن ينعدم كل منهما.`), 'diff-equation')
          ], answer: 0,
          explanation: L(R`<strong>1. Dériver :</strong> $u'_C(t)=\dfrac{A}{\tau}e^{-t/\tau}$.<br><strong>2. Remplacer</strong> dans $E=u_C+RC\dfrac{du_C}{dt}$ : $E=A\left(1-e^{-t/\tau}\right)+RC\dfrac{A}{\tau}e^{-t/\tau}$.<br><strong>3. Regrouper :</strong> $E=A+Ae^{-t/\tau}\left(-1+\dfrac{RC}{\tau}\right)$.<br><strong>4. Identifier</strong> (l’égalité est vraie pour tout $t$) : $\begin{cases}E-A=0\\-1+\dfrac{RC}{\tau}=0\end{cases}$ d’où $\boxed{A=E}$ et $\boxed{\tau=RC}$.`,
                         R`<strong>1. Differentiate:</strong> $u'_C(t)=\dfrac{A}{\tau}e^{-t/\tau}$.<br><strong>2. Substitute</strong> into $E=u_C+RC\dfrac{du_C}{dt}$: $E=A\left(1-e^{-t/\tau}\right)+RC\dfrac{A}{\tau}e^{-t/\tau}$.<br><strong>3. Regroup:</strong> $E=A+Ae^{-t/\tau}\left(-1+\dfrac{RC}{\tau}\right)$.<br><strong>4. Identify</strong> (the equality holds for every $t$): $\begin{cases}E-A=0\\-1+\dfrac{RC}{\tau}=0\end{cases}$ hence $\boxed{A=E}$ and $\boxed{\tau=RC}$.`,
                         R`<strong>1. الاشتقاق:</strong> $u'_C(t)=\dfrac{A}{\tau}e^{-t/\tau}$.<br><strong>2. التعويض</strong> في $E=u_C+RC\dfrac{du_C}{dt}$: $E=A\left(1-e^{-t/\tau}\right)+RC\dfrac{A}{\tau}e^{-t/\tau}$.<br><strong>3. التجميع:</strong> $E=A+Ae^{-t/\tau}\left(-1+\dfrac{RC}{\tau}\right)$.<br><strong>4. المطابقة</strong> (المساواة صحيحة لكل $t$): $\begin{cases}E-A=0\\-1+\dfrac{RC}{\tau}=0\end{cases}$ ومنه $\boxed{A=E}$ و$\boxed{\tau=RC}$.`) }
      ]
    }
  };

  /* ───────── r10 · Constante de temps ───────── */
  S.concepts.r10 = {
    sci: L(
R`<p><strong>Valeur à $t=\tau$.</strong> $u_c(\tau)=E\left(1-e^{-1}\right)\approx0{,}63\,E$. Sur la courbe de charge, $\tau$ est l’abscisse du point d’ordonnée $0{,}63\,E$.</p>
<p><strong>Méthode de la tangente.</strong> La tangente à la courbe à l’origine a pour pente $\frac{du_c}{dt}(0)=\frac E\tau$ ; elle coupe l’asymptote $u_c=E$ au point d’abscisse $t=\tau$.</p>
<p><strong>Durée du régime transitoire.</strong> $u_c(5\tau)=E(1-e^{-5})\approx0{,}993\,E$ : on considère que le régime permanent est atteint au bout d’environ $5\tau$.</p>
<p><strong>Signification physique.</strong> $\tau=RC$ mesure la rapidité de la charge : plus $\tau$ est grand, plus la charge est lente. Avec la même résistance, un condensateur de plus grande capacité se charge <em>plus lentement</em> (exercice 3 du cours : la courbe de $C_2$ monte moins vite que celle de $C_1$, donc $C_2>C_1$).</p>
<p><strong>Exercice 1 du cours.</strong> $E=5\,\text{V}$ ; $u_c=0{,}63\times5\approx3{,}15\,\text{V}$ est atteinte à $t=10\,\text{ms}$ : $\tau=10\,\text{ms}$, et avec $R=10\,\text{k}\Omega$, $C=\frac\tau R=1\,\mu\text{F}$.</p>`,
R`<p><strong>Value at $t=\tau$.</strong> $u_c(\tau)=E\left(1-e^{-1}\right)\approx0.63\,E$. On the charging curve, $\tau$ is the time at which $u_c=0.63\,E$.</p>
<p><strong>Tangent method.</strong> The tangent to the curve at the origin has slope $\frac{du_c}{dt}(0)=\frac E\tau$; it meets the asymptote $u_c=E$ at $t=\tau$.</p>
<p><strong>Length of the transient.</strong> $u_c(5\tau)=E(1-e^{-5})\approx0.993\,E$: the steady state is considered reached after about $5\tau$.</p>
<p><strong>Physical meaning.</strong> $\tau=RC$ measures how fast the charge goes: the larger $\tau$, the slower the charge. With the same resistor, a capacitor with a larger capacitance charges <em>more slowly</em> (exercise 3 of the course: the $C_2$ curve rises more slowly than the $C_1$ curve, so $C_2>C_1$).</p>
<p><strong>Exercise 1 of the course.</strong> $E=5\,\text{V}$; $u_c=0.63\times5\approx3.15\,\text{V}$ is reached at $t=10\,\text{ms}$: $\tau=10\,\text{ms}$, and with $R=10\,\text{k}\Omega$, $C=\frac\tau R=1\,\mu\text{F}$.</p>`,
R`<p><strong>القيمة عند $t=\tau$.</strong> $u_c(\tau)=E\left(1-e^{-1}\right)\approx0{,}63\,E$. على منحنى الشحن، $\tau$ هي أفصول النقطة التي أرتوبها $0{,}63\,E$.</p>
<p><strong>طريقة المماس.</strong> المماس للمنحنى عند الأصل ميله $\frac{du_c}{dt}(0)=\frac E\tau$؛ ويقطع المقارب $u_c=E$ في النقطة ذات الأفصول $t=\tau$.</p>
<p><strong>مدة النظام الانتقالي.</strong> $u_c(5\tau)=E(1-e^{-5})\approx0{,}993\,E$: نعتبر أن النظام الدائم يتحقق بعد حوالي $5\tau$.</p>
<p><strong>المعنى الفيزيائي.</strong> $\tau=RC$ تقيس سرعة الشحن: كلما كبرت $\tau$ كان الشحن أبطأ. بنفس المقاومة يشحن مكثف ذو سعة أكبر <em>ببطء أكبر</em> (التمرين 3 من الدرس: منحنى $C_2$ يرتفع أبطأ من منحنى $C_1$، إذن $C_2>C_1$).</p>
<p><strong>التمرين 1 من الدرس.</strong> $E=5\,\text{V}$؛ يبلغ $u_c=0{,}63\times5\approx3{,}15\,\text{V}$ عند $t=10\,\text{ms}$: $\tau=10\,\text{ms}$، ومع $R=10\,\text{k}\Omega$ نجد $C=\frac\tau R=1\,\mu\text{F}$.</p>`),
    child: L(
R`<p>$\tau$, c’est l’horloge propre du circuit. Au bout d’un $\tau$, le condensateur a fait à peu près les deux tiers du chemin (63 %). Au bout de cinq $\tau$, il a pratiquement fini.</p>
<p>Pour la lire, deux astuces : chercher le temps où la courbe atteint 63 % de $E$, ou prolonger la pente du départ jusqu’à la ligne d’arrivée $E$ : si le condensateur gardait sa vitesse initiale, il arriverait pile à $t=\tau$.</p>
<p>Grand seau ou tuyau étroit, et l’horloge tourne plus lentement : $\tau$ grandit avec $R$ et avec $C$.</p>`,
R`<p>$\tau$ is the circuit’s own clock. After one $\tau$, the capacitor has covered about two-thirds of the way (63 %). After five $\tau$, it has practically finished.</p>
<p>To read it, two tricks: find the time when the curve reaches 63 % of $E$, or extend the starting slope to the finish line $E$: if the capacitor kept its initial speed, it would arrive exactly at $t=\tau$.</p>
<p>A big bucket or a narrow pipe, and the clock runs slower: $\tau$ grows with $R$ and with $C$.</p>`,
R`<p>$\tau$ هي الساعة الخاصة بالدارة. بعد $\tau$ واحدة يكون المكثف قد قطع حوالي ثلثي الطريق (63 %). وبعد خمس مرات $\tau$ يكون قد انتهى عمليا.</p>
<p>لقراءتها حيلتان: نبحث عن اللحظة التي يبلغ فيها المنحنى 63 % من $E$، أو نمدد ميل البداية حتى خط الوصول $E$: لو حافظ المكثف على سرعته البدئية لوصل بالضبط عند $t=\tau$.</p>
<p>دلو كبير أو أنبوب ضيق، فتدور الساعة أبطأ: $\tau$ تكبر مع $R$ ومع $C$.</p>`),
    stages: {
      understand: [
        { id: 'r10-u1', difficulty: 1, skill: L('Valeur à $t=\\tau$', 'Value at $t=\\tau$', 'القيمة عند $t=\\tau$'),
          stem: L(R`Pendant la charge, que vaut $u_c$ à l’instant $t=\tau$ ?`, R`During charging, what is $u_c$ at $t=\tau$?`, R`أثناء الشحن، ما قيمة $u_c$ عند اللحظة $t=\tau$؟`),
          options: [
            ok(N(R`$u_c\approx0{,}63\,E$`)),
            no(N(R`$u_c\approx0{,}37\,E$`), L(R`$0{,}37\,E=Ee^{-1}$ correspond à la <em>décharge</em> ; à la charge, c’est $E(1-e^{-1})$.`, R`$0.37\,E=Ee^{-1}$ is for the <em>discharge</em>; while charging it is $E(1-e^{-1})$.`, R`$0{,}37\,E=Ee^{-1}$ يوافق <em>التفريغ</em>؛ عند الشحن القيمة هي $E(1-e^{-1})$.`), 'tau-reading'),
            no(N(R`$u_c=0{,}5\,E$`), L(R`La moitié est atteinte plus tôt, à $t=\tau\ln2\approx0{,}69\,\tau$.`, R`Half is reached earlier, at $t=\tau\ln2\approx0.69\,\tau$.`, R`النصف يبلغ قبل ذلك، عند $t=\tau\ln2\approx0{,}69\,\tau$.`), 'tau-reading'),
            no(same(R`$u_c=E$`), L(R`$E$ n’est atteinte qu’en régime permanent (quelques $\tau$).`, R`$E$ is only reached in steady state (a few $\tau$).`, R`لا تبلغ $E$ إلا في النظام الدائم (بعد بضع $\tau$).`), 'regime')
          ], answer: 0,
          explanation: L(R`$u_c(\tau)=E\left(1-e^{-1}\right)\approx E(1-0{,}37)\approx0{,}63\,E$.`, R`$u_c(\tau)=E\left(1-e^{-1}\right)\approx E(1-0.37)\approx0.63\,E$.`, R`$u_c(\tau)=E\left(1-e^{-1}\right)\approx E(1-0{,}37)\approx0{,}63\,E$.`) },
        { id: 'r10-u2', difficulty: 1, skill: L('Méthode de la tangente', 'Tangent method', 'طريقة المماس'),
          stem: L(R`La tangente à l’origine à la courbe $u_c(t)$ de charge coupe la droite $u_c=E$ en un point. Quelle est son abscisse ?`, R`The tangent at the origin to the charging curve $u_c(t)$ meets the line $u_c=E$ at a point. What is its time coordinate?`, R`المماس عند الأصل لمنحنى الشحن $u_c(t)$ يقطع المستقيم $u_c=E$ في نقطة. ما أفصولها؟`),
          options: [
            ok(same(R`$t=\tau$`)),
            no(same(R`$t=5\tau$`), L(R`$5\tau$ est la durée du régime transitoire, lue sur la courbe, pas sur la tangente.`, R`$5\tau$ is the length of the transient, read on the curve, not on the tangent.`, R`$5\tau$ هي مدة النظام الانتقالي، تقرأ على المنحنى وليس على المماس.`), 'regime'),
            no(N(R`$t=0{,}63\,\tau$`), L(R`$0{,}63$ concerne une <em>tension</em> ($0{,}63E$), pas un temps.`, R`$0.63$ is about a <em>voltage</em> ($0.63E$), not a time.`, R`$0{,}63$ يخص <em>توترا</em> ($0{,}63E$) وليس زمنا.`), 'tau-reading'),
            no(same(R`$t=\dfrac{\tau}{2}$`), L(R`La pente à l’origine vaut $\frac E\tau$ : pour monter de $E$, il faut exactement $\tau$.`, R`The slope at the origin is $\frac E\tau$: to rise by $E$ it takes exactly $\tau$.`, R`الميل عند الأصل هو $\frac E\tau$: للارتفاع بـ $E$ يلزم بالضبط $\tau$.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`La tangente à l’origine est $u=\frac E\tau\,t$ ; elle atteint $E$ quand $t=\tau$.`, R`The tangent at the origin is $u=\frac E\tau\,t$; it reaches $E$ when $t=\tau$.`, R`المماس عند الأصل هو $u=\frac E\tau\,t$؛ ويبلغ $E$ عندما $t=\tau$.`) },
        { id: 'r10-u3', difficulty: 2, skill: L('Durée du régime transitoire', 'Length of the transient', 'مدة النظام الانتقالي'),
          stem: L('En pratique, au bout de combien de temps considère-t-on la charge terminée ?', 'In practice, after how long is the charge considered complete?', 'عمليا، بعد كم من الزمن نعتبر الشحن منتهيا؟'),
          options: [
            ok(same(R`$t\approx5\tau$`)),
            no(same(R`$t=\tau$`), L(R`À $\tau$, $u_c$ n’est qu’à $63\,\%$ de $E$.`, R`At $\tau$, $u_c$ is only at $63\,\%$ of $E$.`, R`عند $\tau$ لا يكون $u_c$ إلا عند $63\,\%$ من $E$.`), 'tau-reading'),
            no(L('Jamais : il faut un temps infini', 'Never: it takes infinite time', 'أبدا: يلزم زمن لانهائي'), L(R`Mathématiquement $u_c$ n’atteint jamais $E$, mais à $5\tau$ l’écart est inférieur à $1\,\%$ : en physique, la charge est terminée.`, R`Mathematically $u_c$ never reaches $E$, but at $5\tau$ the gap is below $1\,\%$: physically the charge is complete.`, R`رياضيا لا يبلغ $u_c$ أبدا $E$، لكن عند $5\tau$ يقل الفرق عن $1\,\%$: فيزيائيا انتهى الشحن.`), 'regime'),
            no(same(R`$t\approx2\tau$`), L(R`À $2\tau$, $u_c\approx0{,}86\,E$ : il manque encore $14\,\%$.`, R`At $2\tau$, $u_c\approx0.86\,E$: $14\,\%$ is still missing.`, R`عند $2\tau$ يكون $u_c\approx0{,}86\,E$: ما زال ينقص $14\,\%$.`), 'regime')
          ], answer: 0,
          explanation: L(R`$u_c(5\tau)=E(1-e^{-5})\approx0{,}993\,E$ : au-delà de $5\tau$, on est en régime permanent.`, R`$u_c(5\tau)=E(1-e^{-5})\approx0.993\,E$: beyond $5\tau$ we are in steady state.`, R`$u_c(5\tau)=E(1-e^{-5})\approx0{,}993\,E$: بعد $5\tau$ نكون في النظام الدائم.`) }
      ],
      apply: [
        { id: 'r10-a1', difficulty: 2, skill: L('Capacité à partir de $\\tau$ (exercice 1)', 'Capacitance from $\\tau$ (exercise 1)', 'السعة انطلاقا من $\\tau$ (التمرين 1)'),
          stem: N(R`$E=5\,\text{V}$, $R=10\,\text{k}\Omega$. Sur l’enregistrement, $u_c=3{,}15\,\text{V}$ à $t=10\,\text{ms}$. Que vaut $C$ ?`),
          options: [
            ok(same(R`$C=1\,\mu\text{F}$`)),
            no(same(R`$C=1\,\text{mF}$`), L(R`Les millisecondes n’ont pas été converties : $\tau=10^{-2}\,\text{s}$.`, R`The milliseconds were not converted: $\tau=10^{-2}\,\text{s}$.`, R`لم تحول الميليثواني: $\tau=10^{-2}\,\text{s}$.`), 'units'),
            no(same(R`$C=100\,\text{F}$`), L(R`On a multiplié $\tau$ par $R$ ; de $\tau=RC$ on tire $C=\frac\tau R$.`, R`$\tau$ was multiplied by $R$; from $\tau=RC$ we get $C=\frac\tau R$.`, R`ضربنا $\tau$ في $R$؛ من $\tau=RC$ نستنتج $C=\frac\tau R$.`), 'tau-formula'),
            no(N(R`$C=0{,}63\,\mu\text{F}$`), L(R`$0{,}63$ sert à repérer $\tau$ sur la courbe ; il n’intervient pas dans le calcul de $C$.`, R`$0.63$ is used to find $\tau$ on the curve; it plays no part in computing $C$.`, R`$0{,}63$ يستعمل لتحديد $\tau$ على المنحنى؛ ولا يتدخل في حساب $C$.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`$3{,}15\,\text{V}=0{,}63\times5\,\text{V}$, donc $\tau=10\,\text{ms}$ et $C=\frac\tau R=\frac{10^{-2}}{10^4}=10^{-6}\,\text{F}=1\,\mu\text{F}$.`, R`$3.15\,\text{V}=0.63\times5\,\text{V}$, so $\tau=10\,\text{ms}$ and $C=\frac\tau R=\frac{10^{-2}}{10^4}=10^{-6}\,\text{F}=1\,\mu\text{F}$.`, R`$3{,}15\,\text{V}=0{,}63\times5\,\text{V}$، إذن $\tau=10\,\text{ms}$ و$C=\frac\tau R=\frac{10^{-2}}{10^4}=10^{-6}\,\text{F}=1\,\mu\text{F}$.`) },
        { id: 'r10-a2', difficulty: 2, skill: L('Deux condensateurs (exercice 3)', 'Two capacitors (exercise 3)', 'مكثفان (التمرين 3)'),
          stem: N(R`Deux dipôles $(R,C_1)$ et $(R,C_2)$ avec $R=2{,}2\,\text{k}\Omega$ sont chargés sous $5\,\text{V}$. On lit $\tau_1\approx0{,}4\,\text{s}$ et $\tau_2\approx1{,}3\,\text{s}$. Que vaut $C_2$ ?`),
          options: [
            ok(N(R`$C_2\approx0{,}59\,\text{mF}$`)),
            no(N(R`$C_2\approx0{,}18\,\text{mF}$`), L(R`C’est $C_1=\frac{0{,}4}{2200}$ : les deux courbes ont été confondues.`, R`That is $C_1=\frac{0.4}{2200}$: the two curves were mixed up.`, R`هذه هي $C_1=\frac{0{,}4}{2200}$: وقع خلط بين المنحنيين.`), 'tau-reading'),
            no(N(R`$C_2\approx0{,}59\,\mu\text{F}$`), L(R`$\frac{1{,}3}{2200}\approx5{,}9\times10^{-4}\,\text{F}$ : ce sont des millifarads.`, R`$\frac{1.3}{2200}\approx5.9\times10^{-4}\,\text{F}$: these are millifarads.`, R`$\frac{1{,}3}{2200}\approx5{,}9\times10^{-4}\,\text{F}$: إنها ميلي فاراد.`), 'units'),
            no(N(R`$C_2\approx2{,}9\,\text{kF}$`), L(R`On a calculé $R\,\tau_2$ ; il faut $\frac{\tau_2}{R}$.`, R`This computes $R\,\tau_2$; you need $\frac{\tau_2}{R}$.`, R`حسبنا $R\,\tau_2$؛ يلزم $\frac{\tau_2}{R}$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$C_2=\frac{\tau_2}{R}=\frac{1{,}3}{2200}\approx5{,}9\times10^{-4}\,\text{F}\approx0{,}59\,\text{mF}$ (et $C_1\approx0{,}18\,\text{mF}$).`, R`$C_2=\frac{\tau_2}{R}=\frac{1.3}{2200}\approx5.9\times10^{-4}\,\text{F}\approx0.59\,\text{mF}$ (and $C_1\approx0.18\,\text{mF}$).`, R`$C_2=\frac{\tau_2}{R}=\frac{1{,}3}{2200}\approx5{,}9\times10^{-4}\,\text{F}\approx0{,}59\,\text{mF}$ (و$C_1\approx0{,}18\,\text{mF}$).`) }
      ],
      mastery: [
        { id: 'r10-m1', difficulty: 3, skill: L('Grande capacité, charge rapide ?', 'Large capacitance, fast charge?', 'سعة كبيرة، شحن سريع؟'),
          stem: L('« Plus la capacité d’un condensateur est grande, plus il se charge rapidement » (même résistance). Cette proposition est-elle correcte ?', '“The larger a capacitor’s capacitance, the faster it charges” (same resistor). Is this statement correct?', '«كلما كانت سعة المكثف أكبر كان شحنه أسرع» (بنفس المقاومة). هل هذا الاقتراح صحيح؟'),
          options: [
            ok(L(R`Non : $\tau=RC$ augmente, la charge est plus lente`, R`No: $\tau=RC$ increases, the charge is slower`, R`لا: $\tau=RC$ تزداد، فيكون الشحن أبطأ`)),
            no(L('Oui : un gros condensateur attire plus de charges', 'Yes: a big capacitor attracts more charge', 'نعم: المكثف الكبير يجذب شحنات أكثر'), L(R`Il stocke plus de charge, oui, mais il lui faut plus de temps pour la recevoir à travers la même résistance.`, R`It stores more charge, yes, but it needs more time to receive it through the same resistor.`, R`إنه يخزن شحنة أكبر فعلا، لكنه يحتاج وقتا أطول لتلقيها عبر نفس المقاومة.`), 'physical-meaning'),
            no(L('La capacité n’a aucun effet sur la durée de charge', 'The capacitance has no effect on the charging time', 'لا تأثير للسعة على مدة الشحن'), L(R`La durée de charge est proportionnelle à $\tau=RC$ : elle dépend directement de $C$.`, R`The charging time is proportional to $\tau=RC$: it depends directly on $C$.`, R`مدة الشحن تتناسب مع $\tau=RC$: إنها تتعلق مباشرة بـ $C$.`), 'tau-formula'),
            no(L('Cela dépend de la tension du générateur', 'It depends on the generator voltage', 'ذلك يتعلق بتوتر المولد'), L(R`$\tau=RC$ ne dépend pas de $E$ : la rapidité de la charge est la même quelle que soit $E$.`, R`$\tau=RC$ does not depend on $E$: the charging speed is the same whatever $E$.`, R`$\tau=RC$ لا تتعلق بـ $E$: سرعة الشحن هي نفسها كيفما كان $E$.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`À $R$ fixée, $\tau=RC$ croît avec $C$ ; la durée de charge ($\approx5\tau$) augmente : plus la capacité est grande, plus la charge est <em>lente</em>.`, R`For a fixed $R$, $\tau=RC$ grows with $C$; the charging time ($\approx5\tau$) increases: the larger the capacitance, the <em>slower</em> the charge.`, R`عند تثبيت $R$ تتزايد $\tau=RC$ مع $C$؛ وتزداد مدة الشحن ($\approx5\tau$): كلما كبرت السعة كان الشحن <em>أبطأ</em>.`) },
        { id: 'r10-m2', difficulty: 3, skill: L('Repérer $\\tau$ sur une courbe', 'Finding $\\tau$ on a curve', 'تحديد $\\tau$ على منحنى'),
          stem: L(R`Une charge se fait sous $E=12\,\text{V}$. Quelle ordonnée faut-il repérer sur la courbe $u_c(t)$ pour lire $\tau$ ?`, R`A charge takes place at $E=12\,\text{V}$. Which value should you look for on the $u_c(t)$ curve to read $\tau$?`, R`يتم شحن تحت $E=12\,\text{V}$. أي أرتوب يجب تحديده على المنحنى $u_c(t)$ لقراءة $\tau$؟`),
          options: [
            ok(N(R`$u_c\approx7{,}56\,\text{V}$`)),
            no(N(R`$u_c\approx4{,}44\,\text{V}$`), L(R`$4{,}44=0{,}37\times12$ : c’est le repère d’une décharge.`, R`$4.44=0.37\times12$: that is the marker for a discharge.`, R`$4{,}44=0{,}37\times12$: هذا معلم التفريغ.`), 'tau-reading'),
            no(same(R`$u_c=6\,\text{V}$`), L(R`La moitié de $E$ donne $\tau\ln2$, pas $\tau$.`, R`Half of $E$ gives $\tau\ln2$, not $\tau$.`, R`نصف $E$ يعطي $\tau\ln2$ وليس $\tau$.`), 'tau-reading'),
            no(N(R`$u_c\approx11{,}4\,\text{V}$`), L(R`$11{,}4\,\text{V}\approx0{,}95E$ est atteinte vers $3\tau$.`, R`$11.4\,\text{V}\approx0.95E$ is reached around $3\tau$.`, R`$11{,}4\,\text{V}\approx0{,}95E$ تبلغ عند حوالي $3\tau$.`), 'regime')
          ], answer: 0,
          explanation: L(R`À $t=\tau$, $u_c=0{,}63\,E=0{,}63\times12\approx7{,}56\,\text{V}$ : $\tau$ est l’abscisse de ce point.`, R`At $t=\tau$, $u_c=0.63\,E=0.63\times12\approx7.56\,\text{V}$: $\tau$ is the time of that point.`, R`عند $t=\tau$ يكون $u_c=0{,}63\,E=0{,}63\times12\approx7{,}56\,\text{V}$: $\tau$ هي أفصول هذه النقطة.`) }
      ]
    }
  };

  /* ───────── r11 · Intensité du courant de charge ───────── */
  S.concepts.r11 = {
    sci: L(
R`<p><strong>Expression.</strong> Avec $i=C\frac{du_c}{dt}$ et $u_c=E\left(1-e^{-t/\tau}\right)$ :</p>
<p>$$i(t)=C\,\frac{E}{\tau}\,e^{-t/\tau}=\frac ER\,e^{-t/\tau}=I_0\,e^{-t/\tau}\qquad\left(I_0=\frac ER\right),$$</p>
<p>car $\frac C\tau=\frac{C}{RC}=\frac1R$.</p>
<p><strong>Allure.</strong> $i$ est maximale à $t=0$, où elle vaut $I_0=\frac ER$, puis décroît vers $0$. À $t=\tau$, $i=I_0e^{-1}\approx0{,}37\,I_0$ ; la tangente à l’origine coupe l’axe des temps en $t=\tau$.</p>
<p><strong>Discontinuité.</strong> Juste avant la fermeture, $i=0$ ; juste après, $i=I_0$ : l’intensité <em>saute</em>, alors que $u_c$ est continue.</p>
<p><strong>Tension aux bornes de $R$.</strong> $u_R=R\,i=E\,e^{-t/\tau}$ ; on vérifie que $u_c+u_R=E$ à chaque instant.</p>`,
R`<p><strong>Expression.</strong> With $i=C\frac{du_c}{dt}$ and $u_c=E\left(1-e^{-t/\tau}\right)$:</p>
<p>$$i(t)=C\,\frac{E}{\tau}\,e^{-t/\tau}=\frac ER\,e^{-t/\tau}=I_0\,e^{-t/\tau}\qquad\left(I_0=\frac ER\right),$$</p>
<p>since $\frac C\tau=\frac{C}{RC}=\frac1R$.</p>
<p><strong>Shape.</strong> $i$ is largest at $t=0$, where it equals $I_0=\frac ER$, then decreases to $0$. At $t=\tau$, $i=I_0e^{-1}\approx0.37\,I_0$; the tangent at the origin meets the time axis at $t=\tau$.</p>
<p><strong>Discontinuity.</strong> Just before the switch closes, $i=0$; just after, $i=I_0$: the current <em>jumps</em>, whereas $u_c$ is continuous.</p>
<p><strong>Voltage across $R$.</strong> $u_R=R\,i=E\,e^{-t/\tau}$; check that $u_c+u_R=E$ at every instant.</p>`,
R`<p><strong>التعبير.</strong> باستعمال $i=C\frac{du_c}{dt}$ و$u_c=E\left(1-e^{-t/\tau}\right)$:</p>
<p>$$i(t)=C\,\frac{E}{\tau}\,e^{-t/\tau}=\frac ER\,e^{-t/\tau}=I_0\,e^{-t/\tau}\qquad\left(I_0=\frac ER\right),$$</p>
<p>لأن $\frac C\tau=\frac{C}{RC}=\frac1R$.</p>
<p><strong>المنحى.</strong> تكون $i$ قصوية عند $t=0$ حيث $I_0=\frac ER$، ثم تتناقص نحو $0$. عند $t=\tau$ لدينا $i=I_0e^{-1}\approx0{,}37\,I_0$؛ والمماس عند الأصل يقطع محور الأزمنة في $t=\tau$.</p>
<p><strong>الانقطاع.</strong> قبل الغلق مباشرة $i=0$، وبعده مباشرة $i=I_0$: <em>تقفز</em> الشدة، بينما $u_c$ متصل.</p>
<p><strong>التوتر بين مربطي $R$.</strong> $u_R=R\,i=E\,e^{-t/\tau}$؛ ونتحقق من أن $u_c+u_R=E$ في كل لحظة.</p>`),
    child: L(
R`<p>Le courant, c’est le débit qui remplit le seau. Au tout début le seau est vide : rien ne freine l’eau, le débit est maximal, $\frac ER$ (seule la résistance le limite). Puis le seau se remplit, repousse l’eau, et le débit fond peu à peu.</p>
<p>C’est la même exponentielle que la tension, mais « à l’envers » : quand la tension a fait 63 % du chemin, il reste 37 % du courant. Et contrairement au niveau du seau, le débit peut passer d’un coup de $0$ au maximum : il suffit d’ouvrir le robinet.</p>`,
R`<p>The current is the flow filling the bucket. At the very start the bucket is empty: nothing holds the water back, the flow is at its maximum, $\frac ER$ (only the resistor limits it). Then the bucket fills, pushes back, and the flow gradually melts away.</p>
<p>It is the same exponential as the voltage, but “upside down”: when the voltage has covered 63 % of the way, 37 % of the current is left. And unlike the bucket’s level, the flow can jump from $0$ to its maximum at once: you just open the tap.</p>`,
R`<p>التيار هو الصبيب الذي يملأ الدلو. في البداية يكون الدلو فارغا: لا شيء يعيق الماء والصبيب قصوي $\frac ER$ (المقاومة وحدها تحده). ثم يمتلئ الدلو ويدفع الماء، فيذوب الصبيب شيئا فشيئا.</p>
<p>إنها نفس الدالة الأسية للتوتر لكن «مقلوبة»: عندما يقطع التوتر 63 % من الطريق يبقى 37 % من التيار. وعلى عكس مستوى الدلو، يمكن للصبيب أن ينتقل دفعة واحدة من $0$ إلى قيمته القصوى: يكفي فتح الصنبور.</p>`),
    stages: {
      understand: [
        { id: 'r11-u1', difficulty: 1, skill: L('Expression de $i(t)$', 'Expression of $i(t)$', 'تعبير $i(t)$'),
          stem: L(R`Pendant la charge sous $E$ à travers $R$, quelle est l’expression de $i(t)$ ?`, R`While charging at $E$ through $R$, what is $i(t)$?`, R`أثناء الشحن تحت $E$ عبر $R$، ما تعبير $i(t)$؟`),
          options: [
            ok(same(R`$i(t)=\dfrac ER\,e^{-t/\tau}$`)),
            no(same(R`$i(t)=\dfrac ER\left(1-e^{-t/\tau}\right)$`), L(R`Cette expression part de $0$ et croît ; le courant de charge, lui, est maximal au départ et décroît.`, R`This starts at $0$ and increases; the charging current is largest at the start and decreases.`, R`هذا التعبير ينطلق من $0$ ويتزايد؛ أما تيار الشحن فهو قصوي في البداية ويتناقص.`), 'solution-form'),
            no(same(R`$i(t)=-\dfrac ER\,e^{-t/\tau}$`), L(R`Pendant la charge, $q$ augmente : $i=\frac{dq}{dt}>0$. Le signe moins est celui de la décharge.`, R`While charging, $q$ increases: $i=\frac{dq}{dt}>0$. The minus sign belongs to the discharge.`, R`أثناء الشحن تتزايد $q$: $i=\frac{dq}{dt}>0$. إشارة الناقص خاصة بالتفريغ.`), 'current-sign'),
            no(same(R`$i(t)=\dfrac E\tau\,e^{-t/\tau}$`), L(R`$\frac E\tau e^{-t/\tau}$ est $\frac{du_c}{dt}$, en V/s ; il faut multiplier par $C$.`, R`$\frac E\tau e^{-t/\tau}$ is $\frac{du_c}{dt}$, in V/s; you need to multiply by $C$.`, R`$\frac E\tau e^{-t/\tau}$ هو $\frac{du_c}{dt}$ بالوحدة V/s؛ يجب الضرب في $C$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$i=C\frac{du_c}{dt}=C\frac E\tau e^{-t/\tau}=\frac ER e^{-t/\tau}$ car $\tau=RC$.`, R`$i=C\frac{du_c}{dt}=C\frac E\tau e^{-t/\tau}=\frac ER e^{-t/\tau}$ since $\tau=RC$.`, R`$i=C\frac{du_c}{dt}=C\frac E\tau e^{-t/\tau}=\frac ER e^{-t/\tau}$ لأن $\tau=RC$.`) },
        { id: 'r11-u2', difficulty: 1, skill: L('Courant à $t=\\tau$', 'Current at $t=\\tau$', 'التيار عند $t=\\tau$'),
          stem: L(R`Pendant la charge, que vaut $i(\tau)$ ?`, R`While charging, what is $i(\tau)$?`, R`أثناء الشحن، ما قيمة $i(\tau)$؟`),
          options: [
            ok(N(R`$i(\tau)\approx0{,}37\,I_0$`)),
            no(N(R`$i(\tau)\approx0{,}63\,I_0$`), L(R`$63\,\%$ concerne la tension de charge ; le courant, lui, décroît comme $e^{-t/\tau}$.`, R`$63\,\%$ is for the charging voltage; the current decreases like $e^{-t/\tau}$.`, R`$63\,\%$ يخص توتر الشحن؛ أما التيار فيتناقص مثل $e^{-t/\tau}$.`), 'tau-reading'),
            no(N(R`$i(\tau)=0{,}5\,I_0$`), L(R`La moitié de $I_0$ est atteinte à $\tau\ln2$, avant $\tau$.`, R`Half of $I_0$ is reached at $\tau\ln2$, before $\tau$.`, R`نصف $I_0$ يبلغ عند $\tau\ln2$ قبل $\tau$.`), 'tau-reading'),
            no(same(R`$i(\tau)=0$`), L(R`Le courant ne s’annule qu’en régime permanent, après plusieurs $\tau$.`, R`The current only vanishes in steady state, after several $\tau$.`, R`لا ينعدم التيار إلا في النظام الدائم بعد عدة $\tau$.`), 'regime')
          ], answer: 0,
          explanation: L(R`$i(\tau)=I_0e^{-1}\approx0{,}37\,I_0$.`, R`$i(\tau)=I_0e^{-1}\approx0.37\,I_0$.`, R`$i(\tau)=I_0e^{-1}\approx0{,}37\,I_0$.`) },
        { id: 'r11-u3', difficulty: 2, skill: L('Quand le courant est maximal', 'When the current is largest', 'متى يكون التيار قصويا'),
          stem: L('Pendant la charge, à quel instant l’intensité est-elle maximale ?', 'While charging, when is the current largest?', 'أثناء الشحن، في أي لحظة تكون الشدة قصوية؟'),
          options: [
            ok(L(R`Juste après la fermeture ($t=0$)`, R`Just after the switch closes ($t=0$)`, R`مباشرة بعد الغلق ($t=0$)`)),
            no(L(R`À $t=\tau$`, R`At $t=\tau$`, R`عند $t=\tau$`), L(R`$\tau$ n’est pas un maximum : à cet instant, il ne reste que $37\,\%$ de $I_0$.`, R`$\tau$ is not a maximum: at that instant only $37\,\%$ of $I_0$ is left.`, R`$\tau$ ليست قيمة قصوى: في هذه اللحظة لا يبقى إلا $37\,\%$ من $I_0$.`), 'tau-reading'),
            no(L('En régime permanent', 'In steady state', 'في النظام الدائم'), L(R`En régime permanent, $u_c=E$ et le courant est nul.`, R`In steady state $u_c=E$ and the current is zero.`, R`في النظام الدائم $u_c=E$ والتيار منعدم.`), 'regime'),
            no(L('Elle est constante pendant toute la charge', 'It is constant throughout the charge', 'ثابتة طوال الشحن'), L(R`Un courant constant donnerait une tension linéaire ; ici $u_R=E-u_c$ diminue, donc $i$ aussi.`, R`A constant current would give a linear voltage; here $u_R=E-u_c$ decreases, so $i$ does too.`, R`تيار ثابت يعطي توترا خطيا؛ هنا $u_R=E-u_c$ يتناقص فتتناقص $i$ أيضا.`), 'regime')
          ], answer: 0,
          explanation: L(R`À $t=0$, $u_c=0$ : toute la tension $E$ est aux bornes de $R$, donc $i=\frac ER$ est maximale ; ensuite $u_R$ et $i$ décroissent.`, R`At $t=0$, $u_c=0$: the whole of $E$ is across $R$, so $i=\frac ER$ is largest; afterwards $u_R$ and $i$ decrease.`, R`عند $t=0$ يكون $u_c=0$: كل التوتر $E$ بين مربطي $R$، إذن $i=\frac ER$ قصوية؛ ثم يتناقص $u_R$ و$i$.`) }
      ],
      apply: [
        { id: 'r11-a1', difficulty: 2, skill: L('Calculer $I_0$', 'Computing $I_0$', 'حساب $I_0$'),
          stem: L(R`$E=12\,\text{V}$ et $R=4\,\text{k}\Omega$. Que vaut l’intensité maximale $I_0$ ?`, R`$E=12\,\text{V}$ and $R=4\,\text{k}\Omega$. What is the maximum current $I_0$?`, R`$E=12\,\text{V}$ و$R=4\,\text{k}\Omega$. ما قيمة الشدة القصوى $I_0$؟`),
          options: [
            ok(same(R`$I_0=3\,\text{mA}$`)),
            no(same(R`$I_0=3\,\text{A}$`), L(R`$4\,\text{k}\Omega=4000\,\Omega$ : $\frac{12}{4000}=3\times10^{-3}\,\text{A}$.`, R`$4\,\text{k}\Omega=4000\,\Omega$: $\frac{12}{4000}=3\times10^{-3}\,\text{A}$.`, R`$4\,\text{k}\Omega=4000\,\Omega$: $\frac{12}{4000}=3\times10^{-3}\,\text{A}$.`), 'units'),
            no(N(R`$I_0\approx0{,}33\,\text{mA}$`), L(R`On a calculé $\frac RE$ ; la loi d’Ohm donne $I_0=\frac ER$.`, R`This computes $\frac RE$; Ohm’s law gives $I_0=\frac ER$.`, R`حسبنا $\frac RE$؛ قانون أوم يعطي $I_0=\frac ER$.`), 'additivity'),
            no(same(R`$I_0=0$`), L(R`$i=0$ juste <em>avant</em> la fermeture ; juste après, $i$ saute à $\frac ER$.`, R`$i=0$ just <em>before</em> the switch closes; just after, $i$ jumps to $\frac ER$.`, R`$i=0$ مباشرة <em>قبل</em> الغلق؛ وبعده مباشرة تقفز $i$ إلى $\frac ER$.`), 'continuity')
          ], answer: 0,
          explanation: L(R`$I_0=\frac ER=\frac{12}{4000}=3\times10^{-3}\,\text{A}=3\,\text{mA}$.`, R`$I_0=\frac ER=\frac{12}{4000}=3\times10^{-3}\,\text{A}=3\,\text{mA}$.`, R`$I_0=\frac ER=\frac{12}{4000}=3\times10^{-3}\,\text{A}=3\,\text{mA}$.`) },
        { id: 'r11-a2', difficulty: 2, skill: L('Tension aux bornes de $R$', 'Voltage across $R$', 'التوتر بين مربطي $R$'),
          stem: L(R`Pendant la charge, quelle est l’expression de $u_R(t)$ ?`, R`While charging, what is $u_R(t)$?`, R`أثناء الشحن، ما تعبير $u_R(t)$؟`),
          options: [
            ok(same(R`$u_R(t)=E\,e^{-t/\tau}$`)),
            no(same(R`$u_R(t)=E\left(1-e^{-t/\tau}\right)$`), L(R`C’est $u_c$ ; $u_R=E-u_c$ est la partie complémentaire.`, R`That is $u_c$; $u_R=E-u_c$ is the complementary part.`, R`هذا هو $u_c$؛ $u_R=E-u_c$ هو الجزء المكمل.`), 'additivity'),
            no(same(R`$u_R(t)=-E\,e^{-t/\tau}$`), L(R`Pendant la charge $i>0$, donc $u_R=Ri>0$.`, R`While charging $i>0$, so $u_R=Ri>0$.`, R`أثناء الشحن $i>0$، إذن $u_R=Ri>0$.`), 'current-sign'),
            no(same(R`$u_R(t)=\dfrac ER\,e^{-t/\tau}$`), L(R`C’est l’intensité $i$, en ampères ; $u_R=R\,i$.`, R`That is the current $i$, in amperes; $u_R=R\,i$.`, R`هذه هي الشدة $i$ بالأمبير؛ $u_R=R\,i$.`), 'additivity')
          ], answer: 0,
          explanation: L(R`$u_R=R\,i=R\frac ER e^{-t/\tau}=Ee^{-t/\tau}$ ; et $u_c+u_R=E\left(1-e^{-t/\tau}\right)+Ee^{-t/\tau}=E$ ✓.`, R`$u_R=R\,i=R\frac ER e^{-t/\tau}=Ee^{-t/\tau}$; and $u_c+u_R=E\left(1-e^{-t/\tau}\right)+Ee^{-t/\tau}=E$ ✓.`, R`$u_R=R\,i=R\frac ER e^{-t/\tau}=Ee^{-t/\tau}$؛ و$u_c+u_R=E\left(1-e^{-t/\tau}\right)+Ee^{-t/\tau}=E$ ✓.`) }
      ],
      mastery: [
        { id: 'r11-m1', difficulty: 3, skill: L('Courant à un instant donné', 'Current at a given time', 'التيار في لحظة معينة'),
          stem: L(R`$E=10\,\text{V}$, $R=1\,\text{k}\Omega$, $C=100\,\mu\text{F}$. Que vaut $i$ à $t=0{,}2\,\text{s}$ après le début de la charge ?`, R`$E=10\,\text{V}$, $R=1\,\text{k}\Omega$, $C=100\,\mu\text{F}$. What is $i$ at $t=0.2\,\text{s}$ after the charge starts?`, R`$E=10\,\text{V}$، $R=1\,\text{k}\Omega$، $C=100\,\mu\text{F}$. ما قيمة $i$ عند $t=0{,}2\,\text{s}$ بعد بداية الشحن؟`),
          options: [
            ok(N(R`$i\approx1{,}35\,\text{mA}$`)),
            no(N(R`$i\approx8{,}65\,\text{mA}$`), L(R`$10(1-e^{-2})$ suit la forme de $u_c$ ; le courant décroît comme $e^{-t/\tau}$.`, R`$10(1-e^{-2})$ follows the shape of $u_c$; the current decreases like $e^{-t/\tau}$.`, R`$10(1-e^{-2})$ يتبع شكل $u_c$؛ أما التيار فيتناقص مثل $e^{-t/\tau}$.`), 'solution-form'),
            no(N(R`$i\approx3{,}68\,\text{mA}$`), L(R`$10e^{-1}$ correspond à $t=\tau=0{,}1\,\text{s}$ ; ici $t=2\tau$.`, R`$10e^{-1}$ is for $t=\tau=0.1\,\text{s}$; here $t=2\tau$.`, R`$10e^{-1}$ يوافق $t=\tau=0{,}1\,\text{s}$؛ هنا $t=2\tau$.`), 'tau-reading'),
            no(N(R`$i\approx1{,}35\,\text{A}$`), L(R`$I_0=\frac{10}{1000}=10\,\text{mA}$, pas $10\,\text{A}$.`, R`$I_0=\frac{10}{1000}=10\,\text{mA}$, not $10\,\text{A}$.`, R`$I_0=\frac{10}{1000}=10\,\text{mA}$ وليس $10\,\text{A}$.`), 'units')
          ], answer: 0,
          explanation: L(R`$\tau=RC=10^3\times10^{-4}=0{,}1\,\text{s}$ et $I_0=\frac ER=10\,\text{mA}$. À $t=0{,}2\,\text{s}=2\tau$ : $i=10e^{-2}\approx1{,}35\,\text{mA}$.`, R`$\tau=RC=10^3\times10^{-4}=0.1\,\text{s}$ and $I_0=\frac ER=10\,\text{mA}$. At $t=0.2\,\text{s}=2\tau$: $i=10e^{-2}\approx1.35\,\text{mA}$.`, R`$\tau=RC=10^3\times10^{-4}=0{,}1\,\text{s}$ و$I_0=\frac ER=10\,\text{mA}$. عند $t=0{,}2\,\text{s}=2\tau$: $i=10e^{-2}\approx1{,}35\,\text{mA}$.`) },
        { id: 'r11-m2', difficulty: 3, skill: L('Le passage de $C\\frac E\\tau$ à $\\frac ER$', 'From $C\\frac E\\tau$ to $\\frac ER$', 'الانتقال من $C\\frac E\\tau$ إلى $\\frac ER$'),
          stem: L(R`En dérivant, on trouve $i=C\,\frac E\tau\,e^{-t/\tau}$. Pourquoi peut-on écrire $i=\frac ER\,e^{-t/\tau}$ ?`, R`Differentiating gives $i=C\,\frac E\tau\,e^{-t/\tau}$. Why can we write $i=\frac ER\,e^{-t/\tau}$?`, R`بالاشتقاق نجد $i=C\,\frac E\tau\,e^{-t/\tau}$. لماذا يمكن كتابة $i=\frac ER\,e^{-t/\tau}$؟`),
          options: [
            ok(L(R`Parce que $\tau=RC$, donc $\frac C\tau=\frac1R$`, R`Because $\tau=RC$, so $\frac C\tau=\frac1R$`, R`لأن $\tau=RC$، إذن $\frac C\tau=\frac1R$`)),
            no(L(R`Parce que $C=R$ dans un dipôle RC`, R`Because $C=R$ in an RC dipole`, R`لأن $C=R$ في ثنائي القطب RC`), L(R`$C$ et $R$ n’ont même pas la même unité ; c’est le quotient $\frac C\tau$ qui se simplifie.`, R`$C$ and $R$ do not even have the same unit; it is the ratio $\frac C\tau$ that simplifies.`, R`$C$ و$R$ ليس لهما حتى نفس الوحدة؛ الخارج $\frac C\tau$ هو الذي يختزل.`), 'tau-formula'),
            no(L(R`Parce que $i$ est continue à $t=0$`, R`Because $i$ is continuous at $t=0$`, R`لأن $i$ متصلة عند $t=0$`), L(R`$i$ n’est justement pas continue en $0$ ; la simplification est purement algébrique.`, R`$i$ is precisely not continuous at $0$; the simplification is purely algebraic.`, R`$i$ ليست متصلة بالضبط في $0$؛ والتبسيط جبري محض.`), 'continuity'),
            no(L(R`Parce que $\frac E\tau=E$`, R`Because $\frac E\tau=E$`, R`لأن $\frac E\tau=E$`), L(R`$\frac E\tau$ est en V/s, $E$ en V : ces grandeurs ne sont pas égales.`, R`$\frac E\tau$ is in V/s, $E$ in V: these are not equal.`, R`$\frac E\tau$ بـ V/s و$E$ بـ V: هذان المقداران غير متساويين.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$C\frac E\tau=\frac{CE}{RC}=\frac ER$ : la constante de temps $\tau=RC$ fait disparaître $C$.`, R`$C\frac E\tau=\frac{CE}{RC}=\frac ER$: the time constant $\tau=RC$ makes $C$ cancel.`, R`$C\frac E\tau=\frac{CE}{RC}=\frac ER$: ثابتة الزمن $\tau=RC$ تحذف $C$.`) }
      ]
    }
  };
})(window.SUITES);
