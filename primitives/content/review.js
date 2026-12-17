/* Les primitives · integrated challenges, flashcards and active-recall prompts. Pre-authored.
   Challenge 1 follows the poster's example x/(x²+1) (§07), challenge 2 the decomposition (x+2)/(x+1), challenge 3 the
   trigonometric methods (linearisation, u'u², u'/u with tan). Every value is rechecked by primitives/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });

  S.challenges = [
    /* ───────── Défi 1 · x/(x²+1) ───────── */
    { id: 'ch1', requires: ['p2', 'p4', 'p10', 'p12', 'p13'],
      title: L('Défi 1 · Une primitive de $\\frac{x}{x^2+1}$ avec condition', 'Challenge 1 · An antiderivative of $\\frac{x}{x^2+1}$ with a condition', 'التحدي 1 · دالة أصلية لـ $\\frac{x}{x^2+1}$ مع شرط'),
      intro: L(
R`<p>On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\dfrac{x}{x^2+1}$. On cherche la primitive $F$ de $f$ sur $\mathbb R$ qui vérifie $F(0)=1$, puis on la contrôle.</p>`,
R`<p>Consider the function $f$ defined on $\mathbb R$ by $f(x)=\dfrac{x}{x^2+1}$. We look for the antiderivative $F$ of $f$ on $\mathbb R$ with $F(0)=1$, then check it.</p>`,
R`<p>نعتبر الدالة $f$ المعرفة على $\mathbb R$ بـ $f(x)=\dfrac{x}{x^2+1}$. نبحث عن الدالة الأصلية $F$ لـ $f$ على $\mathbb R$ التي تحقق $F(0)=1$ ثم نتحقق منها.</p>`),
      questions: [
        { id: 'ch1-q1', concept: 'p2', difficulty: 1, skill: L('Existence', 'Existence', 'الوجود'),
          stem: L(R`Pourquoi $f$ admet-elle des primitives sur $\mathbb R$ ?`, R`Why does $f$ have antiderivatives on $\mathbb R$?`, R`لماذا تقبل $f$ دوالا أصلية على $\mathbb R$؟`),
          options: [
            ok(L(R`$f$ est continue sur $\mathbb R$ : c’est un quotient de polynômes dont le dénominateur $x^2+1$ ne s’annule jamais`, R`$f$ is continuous on $\mathbb R$: it is a quotient of polynomials whose denominator $x^2+1$ never vanishes`, R`$f$ متصلة على $\mathbb R$: إنها خارج حدوديتين مقامه $x^2+1$ لا ينعدم أبدا`)),
            no(L(R`Parce que $f$ est positive sur $\mathbb R$`, R`Because $f$ is positive on $\mathbb R$`, R`لأن $f$ موجبة على $\mathbb R$`), L(R`$f$ est négative pour $x< 0$ ; de toute façon, le signe ne joue aucun rôle : c’est la continuité qui compte.`, R`$f$ is negative for $x< 0$; anyway the sign plays no part: continuity is what matters.`, R`$f$ سالبة من أجل $x< 0$؛ وعلى أي حال الإشارة لا دور لها: الاتصال هو المهم.`), 'existence'),
            no(L(R`Elle n’en admet pas, car c’est un quotient`, R`It has none, because it is a quotient`, R`لا تقبل، لأنها خارج`), L(R`Un quotient de fonctions continues, à dénominateur non nul, est continu, donc admet des primitives.`, R`A quotient of continuous functions with a nonzero denominator is continuous, so it has antiderivatives.`, R`خارج دوال متصلة بمقام غير منعدم متصل، إذن يقبل دوالا أصلية.`), 'existence'),
            no(L(R`Parce que $f(0)=0$`, R`Because $f(0)=0$`, R`لأن $f(0)=0$`), L(R`Une valeur en un point ne dit rien sur l’existence de primitives sur tout $\mathbb R$.`, R`A value at one point says nothing about antiderivatives on all of $\mathbb R$.`, R`قيمة في نقطة لا تقول شيئا عن وجود دوال أصلية على كل $\mathbb R$.`), 'existence')
          ], answer: 0,
          explanation: L(R`Toute fonction continue sur un intervalle y admet des primitives. Ici $x^2+1\ge1>0$, donc $f$ est continue sur $\mathbb R$.`, R`Every function continuous on an interval has antiderivatives there. Here $x^2+1\ge1>0$, so $f$ is continuous on $\mathbb R$.`, R`كل دالة متصلة على مجال تقبل دوالا أصلية عليه. هنا $x^2+1\ge1>0$ إذن $f$ متصلة على $\mathbb R$.`) },
        { id: 'ch1-q2', concept: 'p12', difficulty: 2, skill: L('Reconnaître la forme', 'Recognising the form', 'التعرف على الشكل'),
          stem: L(R`Quelle écriture fait apparaître une forme du tableau ?`, R`Which rewriting brings out a form from the table?`, R`أي كتابة تظهر شكلا من الجدول؟`),
          options: [
            ok(same(R`$f(x)=\dfrac12\cdot\dfrac{2x}{x^2+1}$, forme $\dfrac12\cdot\dfrac{u'}{u}$ avec $u=x^2+1$`)),
            no(same(R`$f(x)=\dfrac{u'}{u}$ avec $u=x^2+1$, sans coefficient`), L(R`$u'=2x$, pas $x$ : il faut un facteur $\frac12$.`, R`$u'=2x$, not $x$: a factor $\frac12$ is needed.`, R`$u'=2x$ وليس $x$: يلزم معامل $\frac12$.`), 'chain-factor'),
            no(same(R`$f(x)=x\cdot\dfrac{u'}{1+u^2}$ avec $u=x$`), L(R`On ne peut pas sortir le facteur $x$, qui n’est pas constant ; et ce n’est pas une forme $\arctan$.`, R`The factor $x$ cannot be taken out, it is not constant; and this is not an $\arctan$ form.`, R`لا يمكن إخراج العامل $x$ لأنه غير ثابت؛ وهذا ليس شكل $\arctan$.`), 'form-recognition'),
            no(same(R`$f(x)=\dfrac12\cdot\dfrac{u'}{u^2}$ avec $u=x^2+1$`), L(R`Le dénominateur est $u$, pas $u^2$.`, R`The denominator is $u$, not $u^2$.`, R`المقام $u$ وليس $u^2$.`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$(x^2+1)'=2x$ et $x=\frac12\cdot2x$ : on ajuste la constante pour obtenir $\frac12\cdot\frac{u'}{u}$.`, R`$(x^2+1)'=2x$ and $x=\frac12\cdot2x$: adjust the constant to get $\frac12\cdot\frac{u'}{u}$.`, R`$(x^2+1)'=2x$ و$x=\frac12\cdot2x$: نعدل الثابتة للحصول على $\frac12\cdot\frac{u'}{u}$.`) },
        { id: 'ch1-q3', concept: 'p10', difficulty: 2, skill: L('Toutes les primitives', 'All the antiderivatives', 'جميع الدوال الأصلية'),
          stem: L(R`Quelles sont toutes les primitives de $f$ sur $\mathbb R$ ?`, R`What are all the antiderivatives of $f$ on $\mathbb R$?`, R`ما جميع الدوال الأصلية لـ $f$ على $\mathbb R$؟`),
          options: [
            ok(same(R`$x\mapsto\dfrac12\ln(x^2+1)+c,\ c\in\mathbb R$`)),
            no(same(R`$x\mapsto\dfrac12\ln(x^2+1)$`), L(R`C’est une seule primitive ; on demande toutes : il faut $+c$.`, R`That is a single antiderivative; all are asked for: $+c$ is needed.`, R`هذه دالة أصلية واحدة؛ والمطلوب جميعها: تلزم $+c$.`), 'missing-constant'),
            no(same(R`$x\mapsto\ln(x^2+1)+c,\ c\in\mathbb R$`), L(R`Sa dérivée est $\frac{2x}{x^2+1}=2f(x)$ : le facteur $\frac12$ manque.`, R`Its derivative is $\frac{2x}{x^2+1}=2f(x)$: the factor $\frac12$ is missing.`, R`مشتقتها $\frac{2x}{x^2+1}=2f(x)$: ينقص المعامل $\frac12$.`), 'chain-factor'),
            no(same(R`$x\mapsto\dfrac{x^2}{2}\arctan x+c,\ c\in\mathbb R$`), L(R`Pas de règle produit : on ne primitive pas $x$ et $\frac{1}{x^2+1}$ séparément.`, R`No product rule: $x$ and $\frac{1}{x^2+1}$ are not antidifferentiated separately.`, R`لا قاعدة للجداء: لا نبحث عن دالة أصلية لـ $x$ و$\frac{1}{x^2+1}$ كل على حدة.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$u=x^2+1>0$ : une primitive est $\frac12\ln u$ (pas de valeur absolue nécessaire) ; toutes : $\frac12\ln(x^2+1)+c$.`, R`$u=x^2+1>0$: one antiderivative is $\frac12\ln u$ (no absolute value needed); all of them: $\frac12\ln(x^2+1)+c$.`, R`$u=x^2+1>0$: دالة أصلية هي $\frac12\ln u$ (لا حاجة للقيمة المطلقة)؛ وجميعها: $\frac12\ln(x^2+1)+c$.`) },
        { id: 'ch1-q4', concept: 'p4', difficulty: 2, skill: L('Fixer la constante', 'Fixing the constant', 'تحديد الثابتة'),
          stem: L(R`Quelle est la primitive $F$ de $f$ sur $\mathbb R$ telle que $F(0)=1$ ?`, R`What is the antiderivative $F$ of $f$ on $\mathbb R$ with $F(0)=1$?`, R`ما الدالة الأصلية $F$ لـ $f$ على $\mathbb R$ بحيث $F(0)=1$؟`),
          options: [
            ok(same(R`$F(x)=\dfrac12\ln(x^2+1)+1$`)),
            no(same(R`$F(x)=\dfrac12\ln(x^2+1)$`), L(R`$F(0)=\frac12\ln1=0\neq1$ : la condition n’est pas satisfaite.`, R`$F(0)=\frac12\ln1=0\neq1$: the condition is not met.`, R`$F(0)=\frac12\ln1=0\neq1$: الشرط غير محقق.`), 'missing-constant'),
            no(same(R`$F(x)=\dfrac12\ln(x^2+1)-1$`), L(R`$F(0)=-1$ : erreur de signe sur $c$.`, R`$F(0)=-1$: sign error on $c$.`, R`$F(0)=-1$: خطأ في إشارة $c$.`), 'algebra'),
            no(same(R`$F(x)=\dfrac12\ln(x^2+1)+\dfrac12$`), L(R`$\ln1=0$, pas $1$ : $F(0)=c$, donc $c=1$.`, R`$\ln1=0$, not $1$: $F(0)=c$, so $c=1$.`, R`$\ln1=0$ وليس $1$: $F(0)=c$ إذن $c=1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(0)=\frac12\ln1+c=c=1$, donc $F(x)=\frac12\ln(x^2+1)+1$.`, R`$F(0)=\frac12\ln1+c=c=1$, so $F(x)=\frac12\ln(x^2+1)+1$.`, R`$F(0)=\frac12\ln1+c=c=1$ إذن $F(x)=\frac12\ln(x^2+1)+1$.`) },
        { id: 'ch1-q5', concept: 'p13', difficulty: 2, skill: L('Vérifier en dérivant', 'Checking by differentiating', 'التحقق بالاشتقاق'),
          stem: L(R`Quel calcul de $F'(x)$ est correct ?`, R`Which computation of $F'(x)$ is correct?`, R`أي حساب لـ $F'(x)$ صحيح؟`),
          options: [
            ok(same(R`$F'(x)=\dfrac12\cdot\dfrac{2x}{x^2+1}=\dfrac{x}{x^2+1}$`)),
            no(same(R`$F'(x)=\dfrac12\cdot\dfrac{1}{x^2+1}$`), L(R`$(\ln u)'=\frac{u'}{u}$ : le facteur $u'=2x$ a été oublié.`, R`$(\ln u)'=\frac{u'}{u}$: the factor $u'=2x$ was forgotten.`, R`$(\ln u)'=\frac{u'}{u}$: نسي العامل $u'=2x$.`), 'chain-factor'),
            no(same(R`$F'(x)=\dfrac{x}{x^2+1}+1$`), L(R`La dérivée d’une constante est nulle : le $+1$ disparaît.`, R`The derivative of a constant is zero: the $+1$ disappears.`, R`مشتقة الثابتة منعدمة: يختفي $+1$.`), 'missing-constant'),
            no(same(R`$F'(x)=\dfrac{2x}{x^2+1}$`), L(R`Le coefficient $\frac12$ reste devant : $\frac12\cdot\frac{2x}{x^2+1}$.`, R`The coefficient $\frac12$ stays in front: $\frac12\cdot\frac{2x}{x^2+1}$.`, R`المعامل $\frac12$ يبقى في المقدمة: $\frac12\cdot\frac{2x}{x^2+1}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F'(x)=\frac12\cdot\frac{2x}{x^2+1}+0=f(x)$ : $F$ est bien une primitive de $f$.`, R`$F'(x)=\frac12\cdot\frac{2x}{x^2+1}+0=f(x)$: $F$ is indeed an antiderivative of $f$.`, R`$F'(x)=\frac12\cdot\frac{2x}{x^2+1}+0=f(x)$: $F$ فعلا دالة أصلية لـ $f$.`) },
        { id: 'ch1-q6', concept: 'p4', difficulty: 2, skill: L('Calculer une valeur', 'Computing a value', 'حساب قيمة'),
          stem: L(R`Que vaut $F(1)$ ?`, R`What is $F(1)$?`, R`كم تساوي $F(1)$؟`),
          options: [
            ok(N(R`$F(1)=\dfrac12\ln2+1\approx1{,}35$`)),
            no(N(R`$F(1)=\ln2+1\approx1{,}69$`), L(R`Le coefficient $\frac12$ devant le logarithme a été oublié.`, R`The coefficient $\frac12$ in front of the logarithm was forgotten.`, R`نسي المعامل $\frac12$ أمام اللوغاريتم.`), 'chain-factor'),
            no(N(R`$F(1)=\dfrac12\ln2\approx0{,}35$`), L(R`C’est la valeur de la primitive nulle en $0$ ; ici $F(0)=1$, il faut ajouter $1$.`, R`That is the value of the antiderivative vanishing at $0$; here $F(0)=1$, add $1$.`, R`هذه قيمة الدالة الأصلية المنعدمة في $0$؛ وهنا $F(0)=1$، يجب إضافة $1$.`), 'missing-constant'),
            no(N(R`$F(1)=\dfrac12\ln2-1\approx-0{,}65$`), L(R`La constante est $+1$, pas $-1$.`, R`The constant is $+1$, not $-1$.`, R`الثابتة $+1$ وليست $-1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(1)=\frac12\ln(1+1)+1=\frac12\ln2+1\approx1{,}347$.`, R`$F(1)=\frac12\ln(1+1)+1=\frac12\ln2+1\approx1.347$.`, R`$F(1)=\frac12\ln(1+1)+1=\frac12\ln2+1\approx1{,}347$.`) }
      ] },

    /* ───────── Défi 2 · (x+2)/(x+1) ───────── */
    { id: 'ch2', requires: ['p4', 'p10', 'p12', 'p13'],
      title: L('Défi 2 · Décomposer $\\frac{x+2}{x+1}$ et changer d’intervalle', 'Challenge 2 · Decomposing $\\frac{x+2}{x+1}$ and changing interval', 'التحدي 2 · تفكيك $\\frac{x+2}{x+1}$ وتغيير المجال'),
      intro: L(
R`<p>Soit $f(x)=\dfrac{x+2}{x+1}$, définie sur $\mathbb R\setminus\{-1\}$, c’est-à-dire sur la réunion des deux intervalles $]-\infty,-1[$ et $]-1,+\infty[$. On primitive $f$ sur chacun d’eux.</p>`,
R`<p>Let $f(x)=\dfrac{x+2}{x+1}$, defined on $\mathbb R\setminus\{-1\}$, that is on the union of the two intervals $]-\infty,-1[$ and $]-1,+\infty[$. We antidifferentiate $f$ on each of them.</p>`,
R`<p>لتكن $f(x)=\dfrac{x+2}{x+1}$ المعرفة على $\mathbb R\setminus\{-1\}$، أي على اتحاد المجالين $]-\infty,-1[$ و$]-1,+\infty[$. نبحث عن دوال أصلية لـ $f$ على كل منهما.</p>`),
      questions: [
        { id: 'ch2-q1', concept: 'p12', difficulty: 2, skill: L('Décomposer', 'Decomposing', 'التفكيك'),
          stem: L(R`Quelle décomposition de $f(x)$ est correcte ?`, R`Which decomposition of $f(x)$ is correct?`, R`أي تفكيك لـ $f(x)$ صحيح؟`),
          options: [
            ok(same(R`$f(x)=1+\dfrac{1}{x+1}$`)),
            no(same(R`$f(x)=1+\dfrac{2}{x+1}$`), L(R`$x+2=(x+1)+1$ : le reste est $1$, pas $2$.`, R`$x+2=(x+1)+1$: the remainder is $1$, not $2$.`, R`$x+2=(x+1)+1$: الباقي $1$ وليس $2$.`), 'algebra'),
            no(same(R`$f(x)=2+\dfrac{1}{x+1}$`), L(R`Mettre au même dénominateur donne $\frac{2x+3}{x+1}\neq f(x)$.`, R`Putting it over a common denominator gives $\frac{2x+3}{x+1}\neq f(x)$.`, R`التوحيد يعطي $\frac{2x+3}{x+1}\neq f(x)$.`), 'algebra'),
            no(same(R`$f(x)=x+\dfrac{2}{x+1}$`), L(R`Mettre au même dénominateur donne $\frac{x^2+x+2}{x+1}\neq f(x)$.`, R`Putting it over a common denominator gives $\frac{x^2+x+2}{x+1}\neq f(x)$.`, R`التوحيد يعطي $\frac{x^2+x+2}{x+1}\neq f(x)$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$.`, R`$\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$.`, R`$\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$.`) },
        { id: 'ch2-q2', concept: 'p10', difficulty: 2, skill: L('Primitives sur $]-1,+\\infty[$', 'Antiderivatives on $]-1,+\\infty[$', 'الدوال الأصلية على $]-1,+\\infty[$'),
          stem: L(R`Quelles sont toutes les primitives de $f$ sur $]-1,+\infty[$ ?`, R`What are all the antiderivatives of $f$ on $]-1,+\infty[$?`, R`ما جميع الدوال الأصلية لـ $f$ على $]-1,+\infty[$؟`),
          options: [
            ok(same(R`$x\mapsto x+\ln(x+1)+c,\ c\in\mathbb R$`)),
            no(same(R`$x\mapsto x+\ln(x+1)$`), L(R`C’est une primitive, pas toutes : il manque $+c$.`, R`That is one antiderivative, not all: $+c$ is missing.`, R`هذه دالة أصلية واحدة: تنقص $+c$.`), 'missing-constant'),
            no(same(R`$x\mapsto x-\dfrac{1}{(x+1)^2}+c,\ c\in\mathbb R$`), L(R`$-\frac{1}{(x+1)^2}$ est la dérivée de $\frac{1}{x+1}$, pas une primitive.`, R`$-\frac{1}{(x+1)^2}$ is the derivative of $\frac{1}{x+1}$, not an antiderivative.`, R`$-\frac{1}{(x+1)^2}$ مشتقة $\frac{1}{x+1}$ وليست دالة أصلية لها.`), 'derive-vs-primitive'),
            no(same(R`$x\mapsto(x+2)\ln(x+1)+c,\ c\in\mathbb R$`), L(R`Le numérateur n’est pas constant : on décompose, on ne le garde pas devant.`, R`The numerator is not constant: decompose; do not keep it in front.`, R`البسط غير ثابت: نفكك ولا نحتفظ به في المقدمة.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`Sur $]-1,+\infty[$, $x+1>0$ : $1\to x$ et $\frac{1}{x+1}\to\ln(x+1)$. Toutes : $x+\ln(x+1)+c$.`, R`On $]-1,+\infty[$, $x+1>0$: $1\to x$ and $\frac{1}{x+1}\to\ln(x+1)$. All of them: $x+\ln(x+1)+c$.`, R`على $]-1,+\infty[$ لدينا $x+1>0$: $1\to x$ و$\frac{1}{x+1}\to\ln(x+1)$. وجميعها: $x+\ln(x+1)+c$.`) },
        { id: 'ch2-q3', concept: 'p4', difficulty: 2, skill: L('Condition $F(0)=0$', 'Condition $F(0)=0$', 'الشرط $F(0)=0$'),
          stem: L(R`Quelle est la primitive $F$ de $f$ sur $]-1,+\infty[$ telle que $F(0)=0$ ?`, R`What is the antiderivative $F$ of $f$ on $]-1,+\infty[$ with $F(0)=0$?`, R`ما الدالة الأصلية $F$ لـ $f$ على $]-1,+\infty[$ بحيث $F(0)=0$؟`),
          options: [
            ok(same(R`$F(x)=x+\ln(x+1)$`)),
            no(same(R`$F(x)=x+\ln(x+1)-1$`), L(R`$\ln1=0$ : $F(0)=c$, donc $c=0$.`, R`$\ln1=0$: $F(0)=c$, so $c=0$.`, R`$\ln1=0$: $F(0)=c$ إذن $c=0$.`), 'algebra'),
            no(same(R`$F(x)=x+\ln(x+1)+1$`), L(R`$F(0)=1\neq0$ : la constante est fausse.`, R`$F(0)=1\neq0$: wrong constant.`, R`$F(0)=1\neq0$: الثابتة خاطئة.`), 'algebra'),
            no(same(R`$F(x)=x+\ln(x+1)+c$, $c$ quelconque`), L(R`La condition $F(0)=0$ fixe une seule valeur de $c$.`, R`The condition $F(0)=0$ fixes a single value of $c$.`, R`الشرط $F(0)=0$ يحدد قيمة واحدة لـ $c$.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`$F(0)=0+\ln1+c=c=0$ : $F(x)=x+\ln(x+1)$.`, R`$F(0)=0+\ln1+c=c=0$: $F(x)=x+\ln(x+1)$.`, R`$F(0)=0+\ln1+c=c=0$: $F(x)=x+\ln(x+1)$.`) },
        { id: 'ch2-q4', concept: 'p4', difficulty: 2, skill: L('Calculer une valeur', 'Computing a value', 'حساب قيمة'),
          stem: L(R`Avec $F(x)=x+\ln(x+1)$, que vaut $F(e-1)$ ?`, R`With $F(x)=x+\ln(x+1)$, what is $F(e-1)$?`, R`مع $F(x)=x+\ln(x+1)$، كم تساوي $F(e-1)$؟`),
          options: [
            ok(same(R`$F(e-1)=e$`)),
            no(same(R`$F(e-1)=e-1$`), L(R`$\ln e=1$, pas $0$ : $F(e-1)=(e-1)+1$.`, R`$\ln e=1$, not $0$: $F(e-1)=(e-1)+1$.`, R`$\ln e=1$ وليس $0$: $F(e-1)=(e-1)+1$.`), 'algebra'),
            no(same(R`$F(e-1)=e+1$`), L(R`$x=e-1$, pas $e$ : $F(e-1)=(e-1)+\ln e$.`, R`$x=e-1$, not $e$: $F(e-1)=(e-1)+\ln e$.`, R`$x=e-1$ وليس $e$: $F(e-1)=(e-1)+\ln e$.`), 'algebra'),
            no(same(R`$F(e-1)=1$`), L(R`Le terme $x=e-1$ a été oublié.`, R`The term $x=e-1$ was forgotten.`, R`نسي الحد $x=e-1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(e-1)=(e-1)+\ln(e-1+1)=e-1+\ln e=e-1+1=e$.`, R`$F(e-1)=(e-1)+\ln(e-1+1)=e-1+\ln e=e-1+1=e$.`, R`$F(e-1)=(e-1)+\ln(e-1+1)=e-1+\ln e=e-1+1=e$.`) },
        { id: 'ch2-q5', concept: 'p10', difficulty: 3, skill: L('L’autre intervalle', 'The other interval', 'المجال الآخر'),
          stem: L(R`Quelles sont les primitives de $f$ sur $]-\infty,-1[$ ?`, R`What are the antiderivatives of $f$ on $]-\infty,-1[$?`, R`ما الدوال الأصلية لـ $f$ على $]-\infty,-1[$؟`),
          options: [
            ok(same(R`$x\mapsto x+\ln(-x-1)+c,\ c\in\mathbb R$`)),
            no(same(R`$x\mapsto x+\ln(x+1)+c,\ c\in\mathbb R$`), L(R`Pour $x< -1$, $x+1< 0$ : $\ln(x+1)$ n’existe pas. $|x+1|=-x-1$.`, R`For $x< -1$, $x+1< 0$: $\ln(x+1)$ does not exist. $|x+1|=-x-1$.`, R`من أجل $x< -1$ لدينا $x+1< 0$: $\ln(x+1)$ غير موجودة. و$|x+1|=-x-1$.`), 'log-abs'),
            no(same(R`$x\mapsto x-\ln(-x-1)+c,\ c\in\mathbb R$`), L(R`$(\ln(-x-1))'=\frac{-1}{-x-1}=\frac{1}{x+1}$ : le signe est plus.`, R`$(\ln(-x-1))'=\frac{-1}{-x-1}=\frac{1}{x+1}$: the sign is plus.`, R`$(\ln(-x-1))'=\frac{-1}{-x-1}=\frac{1}{x+1}$: الإشارة موجبة.`), 'log-abs'),
            no(L(R`Aucune : $f$ n’est pas définie en $-1$`, R`None: $f$ is not defined at $-1$`, R`لا توجد: $f$ غير معرفة في $-1$`), L(R`$-1$ n’appartient pas à $]-\infty,-1[$ ; $f$ y est continue, donc y admet des primitives.`, R`$-1$ is not in $]-\infty,-1[$; $f$ is continuous there, so it has antiderivatives.`, R`$-1$ لا ينتمي إلى $]-\infty,-1[$؛ $f$ متصلة عليه إذن تقبل دوالا أصلية.`), 'existence')
          ], answer: 0,
          explanation: L(R`$\frac{1}{x+1}\to\ln|x+1|=\ln(-x-1)$ sur $]-\infty,-1[$ : primitives $x+\ln(-x-1)+c$.`, R`$\frac{1}{x+1}\to\ln|x+1|=\ln(-x-1)$ on $]-\infty,-1[$: antiderivatives $x+\ln(-x-1)+c$.`, R`$\frac{1}{x+1}\to\ln|x+1|=\ln(-x-1)$ على $]-\infty,-1[$: الدوال الأصلية $x+\ln(-x-1)+c$.`) },
        { id: 'ch2-q6', concept: 'p13', difficulty: 3, skill: L('Vérifier sur $]-\\infty,-1[$', 'Checking on $]-\\infty,-1[$', 'التحقق على $]-\\infty,-1[$'),
          stem: L(R`Avec $G(x)=x+\ln(-x-1)$ sur $]-\infty,-1[$, quel calcul de $G'(x)$ est correct ?`, R`With $G(x)=x+\ln(-x-1)$ on $]-\infty,-1[$, which computation of $G'(x)$ is correct?`, R`مع $G(x)=x+\ln(-x-1)$ على $]-\infty,-1[$، أي حساب لـ $G'(x)$ صحيح؟`),
          options: [
            ok(same(R`$G'(x)=1+\dfrac{-1}{-x-1}=1+\dfrac{1}{x+1}=f(x)$`)),
            no(same(R`$G'(x)=1+\dfrac{1}{-x-1}=1-\dfrac{1}{x+1}$`), L(R`$(\ln u)'=\frac{u'}{u}$ avec $u'=-1$ : la dérivée de $-x-1$ a été oubliée.`, R`$(\ln u)'=\frac{u'}{u}$ with $u'=-1$: the derivative of $-x-1$ was forgotten.`, R`$(\ln u)'=\frac{u'}{u}$ مع $u'=-1$: نسيت مشتقة $-x-1$.`), 'chain-factor'),
            no(same(R`$G'(x)=\dfrac{1}{-x-1}$`), L(R`La dérivée de $x$ (qui vaut $1$) a disparu, et le facteur $u'=-1$ aussi.`, R`The derivative of $x$ (which is $1$) vanished, and so did the factor $u'=-1$.`, R`اختفت مشتقة $x$ (التي تساوي $1$) وكذلك العامل $u'=-1$.`), 'algebra'),
            no(same(R`$G'(x)=1-\dfrac{1}{(x+1)^2}$`), L(R`$(\ln u)'=\frac{u'}{u}$, pas $-\frac{1}{u^2}$ : confusion avec la dérivée de $\frac1u$.`, R`$(\ln u)'=\frac{u'}{u}$, not $-\frac{1}{u^2}$: confusion with the derivative of $\frac1u$.`, R`$(\ln u)'=\frac{u'}{u}$ وليس $-\frac{1}{u^2}$: خلط مع مشتقة $\frac1u$.`), 'log-abs')
          ], answer: 0,
          explanation: L(R`$u=-x-1>0$, $u'=-1$ : $(\ln u)'=\frac{-1}{-x-1}=\frac{1}{x+1}$. Donc $G'=1+\frac{1}{x+1}=f$ : la vérification confirme le calcul.`, R`$u=-x-1>0$, $u'=-1$: $(\ln u)'=\frac{-1}{-x-1}=\frac{1}{x+1}$. So $G'=1+\frac{1}{x+1}=f$: the check confirms the computation.`, R`$u=-x-1>0$ و$u'=-1$: $(\ln u)'=\frac{-1}{-x-1}=\frac{1}{x+1}$. إذن $G'=1+\frac{1}{x+1}=f$: التحقق يؤكد الحساب.`) }
      ] },

    /* ───────── Défi 3 · trigonométrie ───────── */
    { id: 'ch3', requires: ['p4', 'p8', 'p9', 'p10', 'p12', 'p13'],
      title: L('Défi 3 · Primitives trigonométriques', 'Challenge 3 · Trigonometric antiderivatives', 'التحدي 3 · دوال أصلية مثلثية'),
      intro: L(
R`<p>Trois fonctions trigonométriques, trois méthodes : linéariser $\cos^2x$, reconnaître $u'u^2$ dans $\sin x\cos^2x$, et reconnaître $\frac{u'}{u}$ dans $\tan x$, en faisant attention à l’intervalle.</p>`,
R`<p>Three trigonometric functions, three methods: linearise $\cos^2x$, recognise $u'u^2$ in $\sin x\cos^2x$, and recognise $\frac{u'}{u}$ in $\tan x$, paying attention to the interval.</p>`,
R`<p>ثلاث دوال مثلثية وثلاث طرق: إخطاط $\cos^2x$، والتعرف على $u'u^2$ في $\sin x\cos^2x$، والتعرف على $\frac{u'}{u}$ في $\tan x$ مع الانتباه إلى المجال.</p>`),
      questions: [
        { id: 'ch3-q1', concept: 'p12', difficulty: 1, skill: L('Linéariser', 'Linearising', 'الإخطاط'),
          stem: L(R`Quelle formule permet de linéariser $\cos^2x$ ?`, R`Which formula linearises $\cos^2x$?`, R`أي صيغة تسمح بإخطاط $\cos^2x$؟`),
          options: [
            ok(same(R`$\cos^2x=\dfrac{1+\cos2x}{2}$`)),
            no(same(R`$\cos^2x=\dfrac{1-\cos2x}{2}$`), L(R`C’est la formule de $\sin^2x$. En $x=0$ : $\cos^20=1$, et $\frac{1-1}{2}=0$.`, R`That is the formula for $\sin^2x$. At $x=0$: $\cos^20=1$, while $\frac{1-1}{2}=0$.`, R`هذه صيغة $\sin^2x$. في $x=0$: $\cos^20=1$ بينما $\frac{1-1}{2}=0$.`), 'linearization'),
            no(same(R`$\cos^2x=\dfrac{1+\sin2x}{2}$`), L(R`La duplication fait apparaître $\cos2x$, pas $\sin2x$. En $x=\frac\pi4$ : $\cos^2\frac\pi4=\frac12$, et $\frac{1+1}{2}=1$.`, R`The double-angle formula gives $\cos2x$, not $\sin2x$. At $x=\frac\pi4$: $\cos^2\frac\pi4=\frac12$, while $\frac{1+1}{2}=1$.`, R`صيغة ضعف الزاوية تعطي $\cos2x$ وليس $\sin2x$. في $x=\frac\pi4$: $\cos^2\frac\pi4=\frac12$ بينما $\frac{1+1}{2}=1$.`), 'linearization'),
            no(same(R`$\cos^2x=\cos(x^2)$`), L(R`$\cos^2x=(\cos x)^2$ : le carré porte sur le cosinus, pas sur $x$.`, R`$\cos^2x=(\cos x)^2$: the square applies to the cosine, not to $x$.`, R`$\cos^2x=(\cos x)^2$: المربع يخص جيب التمام وليس $x$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\cos2x=2\cos^2x-1$, donc $\cos^2x=\frac{1+\cos2x}{2}$.`, R`$\cos2x=2\cos^2x-1$, so $\cos^2x=\frac{1+\cos2x}{2}$.`, R`$\cos2x=2\cos^2x-1$ إذن $\cos^2x=\frac{1+\cos2x}{2}$.`) },
        { id: 'ch3-q2', concept: 'p8', difficulty: 2, skill: L('Primitives de $\\cos^2x$', 'Antiderivatives of $\\cos^2x$', 'الدوال الأصلية لـ $\\cos^2x$'),
          stem: L(R`Quelles sont toutes les primitives de $\cos^2x$ sur $\mathbb R$ ?`, R`What are all the antiderivatives of $\cos^2x$ on $\mathbb R$?`, R`ما جميع الدوال الأصلية لـ $\cos^2x$ على $\mathbb R$؟`),
          options: [
            ok(same(R`$x\mapsto\dfrac x2+\dfrac{\sin2x}{4}+c,\ c\in\mathbb R$`)),
            no(same(R`$x\mapsto\dfrac x2+\dfrac{\sin2x}{2}+c,\ c\in\mathbb R$`), L(R`$\cos2x\to\frac12\sin2x$, puis multiplié par $\frac12$ : $\frac14\sin2x$.`, R`$\cos2x\to\frac12\sin2x$, then times $\frac12$: $\frac14\sin2x$.`, R`$\cos2x\to\frac12\sin2x$ ثم الضرب في $\frac12$: $\frac14\sin2x$.`), 'chain-factor'),
            no(same(R`$x\mapsto\dfrac{\cos^3x}{3}+c,\ c\in\mathbb R$`), L(R`$\left(\frac{\cos^3x}{3}\right)'=-\sin x\cos^2x$ : la forme $u'u^2$ demanderait un facteur $-\sin x$.`, R`$\left(\frac{\cos^3x}{3}\right)'=-\sin x\cos^2x$: the form $u'u^2$ would need a factor $-\sin x$.`, R`$\left(\frac{\cos^3x}{3}\right)'=-\sin x\cos^2x$: الشكل $u'u^2$ يتطلب عاملا $-\sin x$.`), 'form-recognition'),
            no(same(R`$x\mapsto\dfrac x2-\dfrac{\sin2x}{4}+c,\ c\in\mathbb R$`), L(R`C’est la réponse pour $\sin^2x$ ; pour $\cos^2x$, le signe est plus.`, R`That is the answer for $\sin^2x$; for $\cos^2x$ the sign is plus.`, R`هذا جواب $\sin^2x$؛ وبالنسبة لـ $\cos^2x$ الإشارة موجبة.`), 'linearization')
          ], answer: 0,
          explanation: L(R`$\cos^2x=\frac12+\frac12\cos2x\to\frac x2+\frac12\cdot\frac12\sin2x=\frac x2+\frac{\sin2x}{4}$, plus $c$.`, R`$\cos^2x=\frac12+\frac12\cos2x\to\frac x2+\frac12\cdot\frac12\sin2x=\frac x2+\frac{\sin2x}{4}$, plus $c$.`, R`$\cos^2x=\frac12+\frac12\cos2x\to\frac x2+\frac12\cdot\frac12\sin2x=\frac x2+\frac{\sin2x}{4}$ زائد $c$.`) },
        { id: 'ch3-q3', concept: 'p4', difficulty: 2, skill: L('Condition et valeur', 'Condition and value', 'شرط وقيمة'),
          stem: L(R`$F$ est la primitive de $\cos^2x$ sur $\mathbb R$ telle que $F(0)=0$. Que vaut $F(\pi)$ ?`, R`$F$ is the antiderivative of $\cos^2x$ on $\mathbb R$ with $F(0)=0$. What is $F(\pi)$?`, R`$F$ الدالة الأصلية لـ $\cos^2x$ على $\mathbb R$ بحيث $F(0)=0$. كم تساوي $F(\pi)$؟`),
          options: [
            ok(same(R`$F(\pi)=\dfrac\pi2$`)),
            no(same(R`$F(\pi)=\pi$`), L(R`Le terme est $\frac x2$, pas $x$.`, R`The term is $\frac x2$, not $x$.`, R`الحد هو $\frac x2$ وليس $x$.`), 'algebra'),
            no(same(R`$F(\pi)=\dfrac\pi2+\dfrac14$`), L(R`$\sin2\pi=0$, pas $1$.`, R`$\sin2\pi=0$, not $1$.`, R`$\sin2\pi=0$ وليس $1$.`), 'algebra'),
            no(same(R`$F(\pi)=0$`), L(R`$\frac{\sin2\pi}{4}=0$ mais $\frac\pi2\neq0$.`, R`$\frac{\sin2\pi}{4}=0$ but $\frac\pi2\neq0$.`, R`$\frac{\sin2\pi}{4}=0$ لكن $\frac\pi2\neq0$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(0)=0+0+c=0$, donc $c=0$ ; $F(\pi)=\frac\pi2+\frac{\sin2\pi}{4}=\frac\pi2$.`, R`$F(0)=0+0+c=0$, so $c=0$; $F(\pi)=\frac\pi2+\frac{\sin2\pi}{4}=\frac\pi2$.`, R`$F(0)=0+0+c=0$ إذن $c=0$؛ $F(\pi)=\frac\pi2+\frac{\sin2\pi}{4}=\frac\pi2$.`) },
        { id: 'ch3-q4', concept: 'p9', difficulty: 2, skill: L('Forme $u\'u^2$', 'Form $u\'u^2$', 'الشكل $u\'u^2$'),
          stem: L(R`Une primitive de $g(x)=\sin x\cos^2x$ sur $\mathbb R$ est :`, R`An antiderivative of $g(x)=\sin x\cos^2x$ on $\mathbb R$ is:`, R`دالة أصلية لـ $g(x)=\sin x\cos^2x$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$G(x)=-\dfrac{\cos^3x}{3}$`)),
            no(same(R`$G(x)=\dfrac{\cos^3x}{3}$`), L(R`$u=\cos x$, $u'=-\sin x$ : $g=-u'u^2$, d’où le signe moins.`, R`$u=\cos x$, $u'=-\sin x$: $g=-u'u^2$, hence the minus sign.`, R`$u=\cos x$ و$u'=-\sin x$: $g=-u'u^2$ ومنه الإشارة السالبة.`), 'trig-sign'),
            no(same(R`$G(x)=-\cos^3x$`), L(R`$u^2\to\frac{u^3}{3}$ : il manque la division par $3$.`, R`$u^2\to\frac{u^3}{3}$: the division by $3$ is missing.`, R`$u^2\to\frac{u^3}{3}$: تنقص القسمة على $3$.`), 'power-rule'),
            no(same(R`$G(x)=-\cos x\cdot\left(\dfrac x2+\dfrac{\sin2x}{4}\right)$`), L(R`Produit des primitives des deux facteurs : pas de règle produit.`, R`Product of the two factors’ antiderivatives: no product rule.`, R`جداء الدوال الأصلية للعاملين: لا قاعدة للجداء.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$u=\cos x$, $u'=-\sin x$ : $g=-u'u^2$, $G=-\frac{u^3}{3}=-\frac{\cos^3x}{3}$. Contrôle : $G'=-\frac{3\cos^2x\cdot(-\sin x)}{3}=\sin x\cos^2x$.`, R`$u=\cos x$, $u'=-\sin x$: $g=-u'u^2$, $G=-\frac{u^3}{3}=-\frac{\cos^3x}{3}$. Check: $G'=-\frac{3\cos^2x\cdot(-\sin x)}{3}=\sin x\cos^2x$.`, R`$u=\cos x$ و$u'=-\sin x$: $g=-u'u^2$ و$G=-\frac{u^3}{3}=-\frac{\cos^3x}{3}$. تحقق: $G'=-\frac{3\cos^2x\cdot(-\sin x)}{3}=\sin x\cos^2x$.`) },
        { id: 'ch3-q5', concept: 'p10', difficulty: 3, skill: L('$\\tan x$ sur un autre intervalle', '$\\tan x$ on another interval', '$\\tan x$ على مجال آخر'),
          stem: L(R`Une primitive de $\tan x$ sur $\left]\dfrac\pi2,\dfrac{3\pi}{2}\right[$ est :`, R`An antiderivative of $\tan x$ on $\left]\dfrac\pi2,\dfrac{3\pi}{2}\right[$ is:`, R`دالة أصلية لـ $\tan x$ على $\left]\dfrac\pi2,\dfrac{3\pi}{2}\right[$ هي:`),
          options: [
            ok(same(R`$x\mapsto-\ln(-\cos x)$`)),
            no(same(R`$x\mapsto-\ln(\cos x)$`), L(R`Sur cet intervalle $\cos x< 0$ : $\ln(\cos x)$ n’existe pas. $|\cos x|=-\cos x$.`, R`On this interval $\cos x< 0$: $\ln(\cos x)$ does not exist. $|\cos x|=-\cos x$.`, R`على هذا المجال $\cos x< 0$: $\ln(\cos x)$ غير موجودة. و$|\cos x|=-\cos x$.`), 'log-abs'),
            no(same(R`$x\mapsto\ln(-\cos x)$`), L(R`$\tan x=-\frac{(\cos x)'}{\cos x}$ : il faut le signe moins devant le logarithme.`, R`$\tan x=-\frac{(\cos x)'}{\cos x}$: the minus sign in front of the logarithm is needed.`, R`$\tan x=-\frac{(\cos x)'}{\cos x}$: تلزم الإشارة السالبة أمام اللوغاريتم.`), 'trig-sign'),
            no(same(R`$x\mapsto-\ln(-\sin x)$`), L(R`Le dénominateur de $\frac{\sin x}{\cos x}$ est $\cos x$ ; c’est lui qui va dans le logarithme.`, R`The denominator of $\frac{\sin x}{\cos x}$ is $\cos x$; that is what goes into the logarithm.`, R`مقام $\frac{\sin x}{\cos x}$ هو $\cos x$؛ هو الذي يدخل في اللوغاريتم.`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$\tan x=-\frac{u'}{u}$ avec $u=\cos x< 0$ : primitive $-\ln|\cos x|=-\ln(-\cos x)$.`, R`$\tan x=-\frac{u'}{u}$ with $u=\cos x< 0$: antiderivative $-\ln|\cos x|=-\ln(-\cos x)$.`, R`$\tan x=-\frac{u'}{u}$ مع $u=\cos x< 0$: الدالة الأصلية $-\ln|\cos x|=-\ln(-\cos x)$.`) },
        { id: 'ch3-q6', concept: 'p13', difficulty: 3, skill: L('Deux écritures, une primitive', 'Two expressions, one antiderivative', 'كتابتان ودالة أصلية واحدة'),
          stem: L(R`Un élève trouve $H(x)=\dfrac{x+\sin x\cos x}{2}$ comme primitive de $\cos^2x$. Est-ce juste ?`, R`A student finds $H(x)=\dfrac{x+\sin x\cos x}{2}$ as an antiderivative of $\cos^2x$. Is it right?`, R`وجد تلميذ $H(x)=\dfrac{x+\sin x\cos x}{2}$ كدالة أصلية لـ $\cos^2x$. هل هذا صحيح؟`),
          options: [
            ok(L(R`Oui : $\sin x\cos x=\dfrac{\sin2x}{2}$, donc $H(x)=\dfrac x2+\dfrac{\sin2x}{4}$`, R`Yes: $\sin x\cos x=\dfrac{\sin2x}{2}$, so $H(x)=\dfrac x2+\dfrac{\sin2x}{4}$`, R`نعم: $\sin x\cos x=\dfrac{\sin2x}{2}$ إذن $H(x)=\dfrac x2+\dfrac{\sin2x}{4}$`)),
            no(L(R`Non : l’expression est différente de celle du cours`, R`No: the expression differs from the one in the course`, R`لا: التعبير مختلف عن تعبير الدرس`), L(R`Deux écritures différentes peuvent désigner la même fonction ; seule la dérivée tranche.`, R`Two different expressions can describe the same function; only the derivative decides.`, R`كتابتان مختلفتان قد تدلان على نفس الدالة؛ المشتقة وحدها تحسم.`), 'definition'),
            no(L(R`Oui, mais elle diffère de $\dfrac x2+\dfrac{\sin2x}{4}$ d’une constante non nulle`, R`Yes, but it differs from $\dfrac x2+\dfrac{\sin2x}{4}$ by a nonzero constant`, R`نعم، لكنها تختلف عن $\dfrac x2+\dfrac{\sin2x}{4}$ بثابتة غير منعدمة`), L(R`$H(0)=0$, comme $\frac x2+\frac{\sin2x}{4}$ en $0$ : la différence est nulle, ce sont les mêmes fonctions.`, R`$H(0)=0$, like $\frac x2+\frac{\sin2x}{4}$ at $0$: the difference is zero; they are the same function.`, R`$H(0)=0$ مثل $\frac x2+\frac{\sin2x}{4}$ في $0$: الفرق منعدم، إنهما نفس الدالة.`), 'missing-constant'),
            no(L(R`Non : $H'(x)=\dfrac{1+\cos x-\sin x}{2}$`, R`No: $H'(x)=\dfrac{1+\cos x-\sin x}{2}$`, R`لا: $H'(x)=\dfrac{1+\cos x-\sin x}{2}$`), L(R`$(\sin x\cos x)'=\cos^2x-\sin^2x$ (règle du produit), pas $\cos x-\sin x$.`, R`$(\sin x\cos x)'=\cos^2x-\sin^2x$ (product rule), not $\cos x-\sin x$.`, R`$(\sin x\cos x)'=\cos^2x-\sin^2x$ (قاعدة الجداء) وليس $\cos x-\sin x$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$H'(x)=\frac{1+\cos^2x-\sin^2x}{2}=\frac{1+\cos2x}{2}=\cos^2x$. D’ailleurs $H=\frac x2+\frac{\sin2x}{4}$ exactement.`, R`$H'(x)=\frac{1+\cos^2x-\sin^2x}{2}=\frac{1+\cos2x}{2}=\cos^2x$. In fact $H=\frac x2+\frac{\sin2x}{4}$ exactly.`, R`$H'(x)=\frac{1+\cos^2x-\sin^2x}{2}=\frac{1+\cos2x}{2}=\cos^2x$. بل إن $H=\frac x2+\frac{\sin2x}{4}$ بالضبط.`) }
      ] }
  ];

  /* ───────── Flashcards (spaced repetition) ───────── */
  const card = (id, concept, kind, front, back) => ({ id, concept, kind, front, back });
  const C = (id, concept, kind, f, b) => card(id, concept, kind, L(f[0], f[1], f[2]), L(b[0], b[1], b[2]));
  S.flashcards = [
    C('f-p1-1', 'p1', 'definition', [R`Primitive de $f$ sur $I$`, R`Antiderivative of $f$ on $I$`, R`دالة أصلية لـ $f$ على $I$`],
      [R`Une fonction $F$ dérivable sur $I$ telle que $F'(x)=f(x)$ pour tout $x\in I$.`, R`A function $F$ differentiable on $I$ with $F'(x)=f(x)$ for all $x\in I$.`, R`دالة $F$ قابلة للاشتقاق على $I$ بحيث $F'(x)=f(x)$ لكل $x\in I$.`]),
    C('f-p1-2', 'p1', 'mistake', [R`« Une primitive de $x^2$ est $2x$ »`, R`“An antiderivative of $x^2$ is $2x$”`, R`«دالة أصلية لـ $x^2$ هي $2x$»`],
      [R`Faux : $2x$ est la dérivée. Une primitive va dans l’autre sens : $\frac{x^3}{3}$, car $\left(\frac{x^3}{3}\right)'=x^2$.`, R`False: $2x$ is the derivative. An antiderivative goes the other way: $\frac{x^3}{3}$, since $\left(\frac{x^3}{3}\right)'=x^2$.`, R`خطأ: $2x$ هي المشتقة. الدالة الأصلية في الاتجاه الآخر: $\frac{x^3}{3}$ لأن $\left(\frac{x^3}{3}\right)'=x^2$.`]),
    C('f-p1-3', 'p1', 'pattern', [R`Comment tester une primitive ?`, R`How do you test an antiderivative?`, R`كيف نختبر دالة أصلية؟`],
      [R`On dérive le candidat $F$ et on compare $F'$ à $f$ sur tout l’intervalle.`, R`Differentiate the candidate $F$ and compare $F'$ with $f$ on the whole interval.`, R`نشتق المرشحة $F$ ونقارن $F'$ بـ $f$ على كل المجال.`]),
    C('f-p2-1', 'p2', 'theorem', [R`Existence des primitives`, R`Existence of antiderivatives`, R`وجود الدوال الأصلية`],
      [R`Toute fonction continue sur un intervalle $I$ admet des primitives sur $I$.`, R`Every function continuous on an interval $I$ has antiderivatives on $I$.`, R`كل دالة متصلة على مجال $I$ تقبل دوالا أصلية على $I$.`]),
    C('f-p2-2', 'p2', 'property', [R`Primitive nulle en $a$`, R`Antiderivative vanishing at $a$`, R`الدالة الأصلية المنعدمة في $a$`],
      [R`Si $f$ est continue sur $I$ et $a\in I$, il existe une unique primitive de $f$ sur $I$ qui s’annule en $a$ : $x\mapsto\int_a^xf(t)\,dt$.`, R`If $f$ is continuous on $I$ and $a\in I$, there is a unique antiderivative of $f$ on $I$ vanishing at $a$: $x\mapsto\int_a^xf(t)\,dt$.`, R`إذا كانت $f$ متصلة على $I$ و$a\in I$ فإنه توجد دالة أصلية وحيدة لـ $f$ على $I$ تنعدم في $a$: $x\mapsto\int_a^xf(t)\,dt$.`]),
    C('f-p2-3', 'p2', 'condition', [R`Continuité : nécessaire ou suffisante ?`, R`Continuity: necessary or sufficient?`, R`الاتصال: ضروري أم كاف؟`],
      [R`Suffisante pour l’existence d’une primitive. Une fonction non continue peut, dans certains cas, en admettre une.`, R`Sufficient for an antiderivative to exist. A discontinuous function may, in some cases, still have one.`, R`كاف لوجود دالة أصلية. دالة غير متصلة قد تقبل واحدة في بعض الحالات.`]),
    C('f-p3-1', 'p3', 'theorem', [R`Toutes les primitives`, R`All the antiderivatives`, R`جميع الدوال الأصلية`],
      [R`Si $F$ est une primitive de $f$ sur l’<strong>intervalle</strong> $I$, les primitives de $f$ sur $I$ sont les $F+c$, $c\in\mathbb R$.`, R`If $F$ is an antiderivative of $f$ on the <strong>interval</strong> $I$, the antiderivatives of $f$ on $I$ are $F+c$, $c\in\mathbb R$.`, R`إذا كانت $F$ دالة أصلية لـ $f$ على <strong>المجال</strong> $I$ فإن الدوال الأصلية لـ $f$ على $I$ هي $F+c$ مع $c\in\mathbb R$.`]),
    C('f-p3-2', 'p3', 'property', [R`Deux primitives sur un intervalle`, R`Two antiderivatives on an interval`, R`دالتان أصليتان على مجال`],
      [R`Leur différence a une dérivée nulle sur un intervalle : elle est constante.`, R`Their difference has zero derivative on an interval: it is constant.`, R`فرقهما مشتقته منعدمة على مجال: إنه ثابت.`]),
    C('f-p3-3', 'p3', 'mistake', [R`Constante unique sur $\mathbb R^*$`, R`A single constant on $\mathbb R^*$`, R`ثابتة واحدة على $\mathbb R^*$`],
      [R`Faux en général : $\mathbb R^*$ n’est pas un intervalle, on peut prendre une constante différente sur chaque morceau.`, R`False in general: $\mathbb R^*$ is not an interval; a different constant may be taken on each piece.`, R`خطأ عموما: $\mathbb R^*$ ليس مجالا، يمكن أخذ ثابتة مختلفة على كل جزء.`]),
    C('f-p4-1', 'p4', 'theorem', [R`Condition initiale`, R`Initial condition`, R`الشرط البدئي`],
      [R`Pour $x_0\in I$ et $y_0\in\mathbb R$, il existe une <strong>unique</strong> primitive $G$ de $f$ sur $I$ avec $G(x_0)=y_0$.`, R`For $x_0\in I$ and $y_0\in\mathbb R$ there is a <strong>unique</strong> antiderivative $G$ of $f$ on $I$ with $G(x_0)=y_0$.`, R`من أجل $x_0\in I$ و$y_0\in\mathbb R$ توجد دالة أصلية <strong>وحيدة</strong> $G$ لـ $f$ على $I$ بحيث $G(x_0)=y_0$.`]),
    C('f-p4-2', 'p4', 'pattern', [R`Trouver la constante`, R`Finding the constant`, R`إيجاد الثابتة`],
      [R`On écrit $G=F+c$, on impose $F(x_0)+c=y_0$, d’où $c=y_0-F(x_0)$.`, R`Write $G=F+c$, impose $F(x_0)+c=y_0$, hence $c=y_0-F(x_0)$.`, R`نكتب $G=F+c$ ونفرض $F(x_0)+c=y_0$ ومنه $c=y_0-F(x_0)$.`]),
    C('f-p4-3', 'p4', 'mistake', [R`Oublier $\ln1=0$ ou $\cos0=1$`, R`Forgetting $\ln1=0$ or $\cos0=1$`, R`نسيان $\ln1=0$ أو $\cos0=1$`],
      [R`Erreur fréquente en calculant $F(x_0)$ : on évalue soigneusement chaque terme avant de déduire $c$.`, R`A frequent slip when computing $F(x_0)$: evaluate every term carefully before deducing $c$.`, R`خطأ شائع عند حساب $F(x_0)$: نحسب كل حد بعناية قبل استنتاج $c$.`]),
    C('f-p5-1', 'p5', 'property', [R`Linéarité`, R`Linearity`, R`الخطية`],
      [R`$F+G$ est une primitive de $f+g$ et $\alpha F$ une primitive de $\alpha f$ ($\alpha\in\mathbb R$).`, R`$F+G$ is an antiderivative of $f+g$ and $\alpha F$ one of $\alpha f$ ($\alpha\in\mathbb R$).`, R`$F+G$ دالة أصلية لـ $f+g$ و$\alpha F$ دالة أصلية لـ $\alpha f$ ($\alpha\in\mathbb R$).`]),
    C('f-p5-2', 'p5', 'mistake', [R`« Une primitive de $fg$ est $FG$ »`, R`“An antiderivative of $fg$ is $FG$”`, R`«دالة أصلية لـ $fg$ هي $FG$»`],
      [R`Faux : $(FG)'=fG+Fg$. Il n’y a ni règle produit ni règle quotient pour les primitives.`, R`False: $(FG)'=fG+Fg$. There is neither a product nor a quotient rule for antiderivatives.`, R`خطأ: $(FG)'=fG+Fg$. لا توجد قاعدة جداء ولا قاعدة خارج للدوال الأصلية.`]),
    C('f-p5-3', 'p5', 'pattern', [R`Devant un produit`, R`Facing a product`, R`أمام جداء`],
      [R`Développer ou simplifier d’abord, ou reconnaître une forme composée $u'\times(v'\circ u)$.`, R`Expand or simplify first, or recognise a composite form $u'\times(v'\circ u)$.`, R`ننشر أو نبسط أولا، أو نتعرف على شكل مركب $u'\times(v'\circ u)$.`]),
    C('f-p6-1', 'p6', 'theorem', [R`Primitive de $x^r$`, R`Antiderivative of $x^r$`, R`دالة أصلية لـ $x^r$`],
      [R`$\frac{x^{r+1}}{r+1}$ pour $r\in\mathbb Q\setminus\{-1\}$ (sur $]0,+\infty[$ ; sur $\mathbb R$ si $r\in\mathbb N$).`, R`$\frac{x^{r+1}}{r+1}$ for $r\in\mathbb Q\setminus\{-1\}$ (on $]0,+\infty[$; on $\mathbb R$ if $r\in\mathbb N$).`, R`$\frac{x^{r+1}}{r+1}$ من أجل $r\in\mathbb Q\setminus\{-1\}$ (على $]0,+\infty[$؛ وعلى $\mathbb R$ إذا كان $r\in\mathbb N$).`]),
    C('f-p6-2', 'p6', 'pattern', [R`Racines et inverses`, R`Roots and reciprocals`, R`الجذور والمقلوبات`],
      [R`Réécrire en puissance : $\sqrt x=x^{1/2}$, $\sqrt[n]x=x^{1/n}$, $\frac{1}{x^n}=x^{-n}$, puis appliquer la règle.`, R`Rewrite as a power: $\sqrt x=x^{1/2}$, $\sqrt[n]x=x^{1/n}$, $\frac{1}{x^n}=x^{-n}$, then apply the rule.`, R`نكتب على شكل قوة: $\sqrt x=x^{1/2}$ و$\sqrt[n]x=x^{1/n}$ و$\frac{1}{x^n}=x^{-n}$ ثم نطبق القاعدة.`]),
    C('f-p6-3', 'p6', 'mistake', [R`« Une primitive de $\frac{1}{x^2}$ est $\ln(x^2)$ »`, R`“An antiderivative of $\frac{1}{x^2}$ is $\ln(x^2)$”`, R`«دالة أصلية لـ $\frac{1}{x^2}$ هي $\ln(x^2)$»`],
      [R`Faux : $\frac{1}{x^2}=x^{-2}\to-\frac1x$. Le logarithme ne concerne que l’exposant $-1$.`, R`False: $\frac{1}{x^2}=x^{-2}\to-\frac1x$. The logarithm only concerns exponent $-1$.`, R`خطأ: $\frac{1}{x^2}=x^{-2}\to-\frac1x$. اللوغاريتم يخص الأس $-1$ فقط.`]),
    C('f-p7-1', 'p7', 'theorem', [R`Primitive de $\frac1x$`, R`Antiderivative of $\frac1x$`, R`دالة أصلية لـ $\frac1x$`],
      [R`$\ln|x|$ sur $]-\infty,0[$ ou sur $]0,+\infty[$.`, R`$\ln|x|$ on $]-\infty,0[$ or on $]0,+\infty[$.`, R`$\ln|x|$ على $]-\infty,0[$ أو على $]0,+\infty[$.`]),
    C('f-p7-2', 'p7', 'theorem', [R`Primitive de $e^{ax}$ ($a\neq0$)`, R`Antiderivative of $e^{ax}$ ($a\neq0$)`, R`دالة أصلية لـ $e^{ax}$ ($a\neq0$)`],
      [R`$\frac1a\,e^{ax}$ sur $\mathbb R$.`, R`$\frac1a\,e^{ax}$ on $\mathbb R$.`, R`$\frac1a\,e^{ax}$ على $\mathbb R$.`]),
    C('f-p7-3', 'p7', 'theorem', [R`Primitive de $a^x$`, R`Antiderivative of $a^x$`, R`دالة أصلية لـ $a^x$`],
      [R`$\frac{a^x}{\ln a}$ sur $\mathbb R$, pour $a>0$, $a\neq1$ (car $a^x=e^{x\ln a}$).`, R`$\frac{a^x}{\ln a}$ on $\mathbb R$, for $a>0$, $a\neq1$ (since $a^x=e^{x\ln a}$).`, R`$\frac{a^x}{\ln a}$ على $\mathbb R$ من أجل $a>0$ و$a\neq1$ (لأن $a^x=e^{x\ln a}$).`]),
    C('f-p8-1', 'p8', 'theorem', [R`Primitives de $\sin(ax+b)$ et $\cos(ax+b)$`, R`Antiderivatives of $\sin(ax+b)$ and $\cos(ax+b)$`, R`الدوال الأصلية لـ $\sin(ax+b)$ و$\cos(ax+b)$`],
      [R`$-\frac1a\cos(ax+b)$ et $\frac1a\sin(ax+b)$, pour $a\neq0$.`, R`$-\frac1a\cos(ax+b)$ and $\frac1a\sin(ax+b)$, for $a\neq0$.`, R`$-\frac1a\cos(ax+b)$ و$\frac1a\sin(ax+b)$ من أجل $a\neq0$.`]),
    C('f-p8-2', 'p8', 'theorem', [R`Primitive de $1+\tan^2x=\frac{1}{\cos^2x}$`, R`Antiderivative of $1+\tan^2x=\frac{1}{\cos^2x}$`, R`دالة أصلية لـ $1+\tan^2x=\frac{1}{\cos^2x}$`],
      [R`$\tan x$, sur $\left]-\frac\pi2+k\pi,\frac\pi2+k\pi\right[$.`, R`$\tan x$, on $\left]-\frac\pi2+k\pi,\frac\pi2+k\pi\right[$.`, R`$\tan x$ على $\left]-\frac\pi2+k\pi,\frac\pi2+k\pi\right[$.`]),
    C('f-p8-3', 'p8', 'theorem', [R`Primitive de $\frac{1}{1+x^2}$`, R`Antiderivative of $\frac{1}{1+x^2}$`, R`دالة أصلية لـ $\frac{1}{1+x^2}$`],
      [R`$\arctan x$ sur $\mathbb R$.`, R`$\arctan x$ on $\mathbb R$.`, R`$\arctan x$ على $\mathbb R$.`]),
    C('f-p9-1', 'p9', 'theorem', [R`Forme $u'u^r$`, R`Form $u'u^r$`, R`الشكل $u'u^r$`],
      [R`Primitive $\frac{u^{r+1}}{r+1}$, $r\in\mathbb Q\setminus\{-1\}$ ($u>0$ si $r\notin\mathbb N$).`, R`Antiderivative $\frac{u^{r+1}}{r+1}$, $r\in\mathbb Q\setminus\{-1\}$ ($u>0$ if $r\notin\mathbb N$).`, R`الدالة الأصلية $\frac{u^{r+1}}{r+1}$ مع $r\in\mathbb Q\setminus\{-1\}$ ($u>0$ إذا كان $r\notin\mathbb N$).`]),
    C('f-p9-2', 'p9', 'theorem', [R`Formes $\frac{u'}{u^2}$ et $\frac{u'}{2\sqrt u}$`, R`Forms $\frac{u'}{u^2}$ and $\frac{u'}{2\sqrt u}$`, R`الشكلان $\frac{u'}{u^2}$ و$\frac{u'}{2\sqrt u}$`],
      [R`$-\frac1u$ (si $u\neq0$) et $\sqrt u$ (si $u>0$).`, R`$-\frac1u$ (if $u\neq0$) and $\sqrt u$ (if $u>0$).`, R`$-\frac1u$ (إذا كان $u\neq0$) و$\sqrt u$ (إذا كان $u>0$).`]),
    C('f-p9-3', 'p9', 'mistake', [R`Garder $u'$ dans la primitive`, R`Keeping $u'$ in the antiderivative`, R`الاحتفاظ بـ $u'$ في الدالة الأصلية`],
      [R`Faux : $u'$ « disparaît », car c’est la dérivation de $u^{r+1}$ qui le fait apparaître.`, R`False: $u'$ “disappears”, because differentiating $u^{r+1}$ is what produces it.`, R`خطأ: $u'$ «تختفي» لأن اشتقاق $u^{r+1}$ هو الذي ينتجها.`]),
    C('f-p10-1', 'p10', 'theorem', [R`Forme $\frac{u'}{u}$`, R`Form $\frac{u'}{u}$`, R`الشكل $\frac{u'}{u}$`],
      [R`Primitive $\ln|u|$ sur tout intervalle où $u$ ne s’annule pas ; $\ln u$ si $u>0$.`, R`Antiderivative $\ln|u|$ on any interval where $u$ never vanishes; $\ln u$ if $u>0$.`, R`الدالة الأصلية $\ln|u|$ على كل مجال لا تنعدم فيه $u$؛ و$\ln u$ إذا كانت $u>0$.`]),
    C('f-p10-2', 'p10', 'pattern', [R`Primitive de $\tan x$`, R`Antiderivative of $\tan x$`, R`دالة أصلية لـ $\tan x$`],
      [R`$\tan x=-\frac{(\cos x)'}{\cos x}$, donc $-\ln|\cos x|$ ; sur $\left]-\frac\pi2,\frac\pi2\right[$ : $-\ln(\cos x)$.`, R`$\tan x=-\frac{(\cos x)'}{\cos x}$, so $-\ln|\cos x|$; on $\left]-\frac\pi2,\frac\pi2\right[$: $-\ln(\cos x)$.`, R`$\tan x=-\frac{(\cos x)'}{\cos x}$ إذن $-\ln|\cos x|$؛ وعلى $\left]-\frac\pi2,\frac\pi2\right[$: $-\ln(\cos x)$.`]),
    C('f-p10-3', 'p10', 'mistake', [R`$\ln u$ quand $u< 0$`, R`$\ln u$ when $u< 0$`, R`$\ln u$ عندما $u< 0$`],
      [R`Impossible : $\ln u$ n’existe pas. On écrit $\ln|u|=\ln(-u)$.`, R`Impossible: $\ln u$ does not exist. Write $\ln|u|=\ln(-u)$.`, R`مستحيل: $\ln u$ غير موجودة. نكتب $\ln|u|=\ln(-u)$.`]),
    C('f-p11-1', 'p11', 'theorem', [R`Formes $u'e^u$ et $u'a^u$`, R`Forms $u'e^u$ and $u'a^u$`, R`الشكلان $u'e^u$ و$u'a^u$`],
      [R`$e^u$ et $\frac{a^u}{\ln a}$ ($a>0$, $a\neq1$).`, R`$e^u$ and $\frac{a^u}{\ln a}$ ($a>0$, $a\neq1$).`, R`$e^u$ و$\frac{a^u}{\ln a}$ ($a>0$، $a\neq1$).`]),
    C('f-p11-2', 'p11', 'theorem', [R`Formes $u'\cos u$, $u'\sin u$, $\frac{u'}{1+u^2}$`, R`Forms $u'\cos u$, $u'\sin u$, $\frac{u'}{1+u^2}$`, R`الأشكال $u'\cos u$ و$u'\sin u$ و$\frac{u'}{1+u^2}$`],
      [R`$\sin u$, $-\cos u$ et $\arctan u$.`, R`$\sin u$, $-\cos u$ and $\arctan u$.`, R`$\sin u$ و$-\cos u$ و$\arctan u$.`]),
    C('f-p11-3', 'p11', 'theorem', [R`Forme générale $u'\times(v'\circ u)$`, R`General form $u'\times(v'\circ u)$`, R`الشكل العام $u'\times(v'\circ u)$`],
      [R`Primitive $v\circ u$ (si $v$ est dérivable sur $J\supset u(I)$) : c’est la dérivée d’une composée lue à l’envers.`, R`Antiderivative $v\circ u$ (if $v$ is differentiable on $J\supset u(I)$): the chain rule read backwards.`, R`الدالة الأصلية $v\circ u$ (إذا كانت $v$ قابلة للاشتقاق على $J\supset u(I)$): مشتقة مركبة مقروءة بالعكس.`]),
    C('f-p12-1', 'p12', 'pattern', [R`Ajuster la constante`, R`Adjusting the constant`, R`تعديل الثابتة`],
      [R`Si l’on a $k\,u'$ au lieu de $u'$, on sort $k$ : $\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}\to\frac12\ln(x^2+1)$. Seul un facteur <em>constant</em> s’ajuste.`, R`If you have $k\,u'$ instead of $u'$, take $k$ out: $\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}\to\frac12\ln(x^2+1)$. Only a <em>constant</em> factor can be adjusted.`, R`إذا كان لدينا $k\,u'$ بدل $u'$ نخرج $k$: $\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}\to\frac12\ln(x^2+1)$. المعامل <em>الثابت</em> فقط يعدل.`]),
    C('f-p12-2', 'p12', 'pattern', [R`Décomposer`, R`Decomposing`, R`التفكيك`],
      [R`$\frac{x+2}{x+1}=1+\frac{1}{x+1}\to x+\ln(x+1)$ sur $]-1,+\infty[$.`, R`$\frac{x+2}{x+1}=1+\frac{1}{x+1}\to x+\ln(x+1)$ on $]-1,+\infty[$.`, R`$\frac{x+2}{x+1}=1+\frac{1}{x+1}\to x+\ln(x+1)$ على $]-1,+\infty[$.`]),
    C('f-p12-3', 'p12', 'pattern', [R`Linéariser`, R`Linearising`, R`الإخطاط`],
      [R`$\cos^2x=\frac{1+\cos2x}{2}\to\frac x2+\frac{\sin2x}{4}$ ; $\sin^2x=\frac{1-\cos2x}{2}\to\frac x2-\frac{\sin2x}{4}$.`, R`$\cos^2x=\frac{1+\cos2x}{2}\to\frac x2+\frac{\sin2x}{4}$; $\sin^2x=\frac{1-\cos2x}{2}\to\frac x2-\frac{\sin2x}{4}$.`, R`$\cos^2x=\frac{1+\cos2x}{2}\to\frac x2+\frac{\sin2x}{4}$؛ $\sin^2x=\frac{1-\cos2x}{2}\to\frac x2-\frac{\sin2x}{4}$.`]),
    C('f-p13-1', 'p13', 'pattern', [R`Méthode en quatre temps`, R`Four-step method`, R`الطريقة في أربع مراحل`],
      [R`Intervalle → forme → primitive → vérifier en dérivant.`, R`Interval → form → antiderivative → check by differentiating.`, R`المجال ← الشكل ← الدالة الأصلية ← التحقق بالاشتقاق.`]),
    C('f-p13-2', 'p13', 'mistake', [R`« Une primitive de $\frac1f$ est $\frac1F$ ou $\ln F$ »`, R`“An antiderivative of $\frac1f$ is $\frac1F$ or $\ln F$”`, R`«دالة أصلية لـ $\frac1f$ هي $\frac1F$ أو $\ln F$»`],
      [R`Faux dans les deux cas : $\left(\frac1F\right)'=-\frac{f}{F^2}$ et $(\ln F)'=\frac fF$.`, R`False in both cases: $\left(\frac1F\right)'=-\frac{f}{F^2}$ and $(\ln F)'=\frac fF$.`, R`خطأ في الحالتين: $\left(\frac1F\right)'=-\frac{f}{F^2}$ و$(\ln F)'=\frac fF$.`]),
    C('f-p13-3', 'p13', 'condition', [R`Quand écrire $+c$ ?`, R`When to write $+c$?`, R`متى نكتب $+c$؟`],
      [R`Quand on demande <em>toutes</em> les primitives. Avec une condition imposée, on calcule $c$.`, R`When <em>all</em> antiderivatives are asked for. With an imposed condition, compute $c$.`, R`عندما تطلب <em>جميع</em> الدوال الأصلية. ومع شرط مفروض نحسب $c$.`])
  ];

  /* ───────── Active recall (answer from memory, then compare) ───────── */
  const rec = (id, concept, kind, q, a) => ({ id, concept, kind, q, a });
  const Q = (id, concept, kind, q, a) => rec(id, concept, kind, L(q[0], q[1], q[2]), L(a[0], a[1], a[2]));
  S.recall = [
    Q('r-p1-1', 'p1', 'definition', [R`Énonce la définition d’une primitive de $f$ sur $I$.`, R`State the definition of an antiderivative of $f$ on $I$.`, R`أعط تعريف دالة أصلية لـ $f$ على $I$.`],
      [R`$F$ est dérivable sur $I$ et $F'(x)=f(x)$ pour tout $x\in I$.`, R`$F$ is differentiable on $I$ and $F'(x)=f(x)$ for all $x\in I$.`, R`$F$ قابلة للاشتقاق على $I$ و$F'(x)=f(x)$ لكل $x\in I$.`]),
    Q('r-p1-2', 'p1', 'reasoning', [R`$\ln x$ et $\ln(3x)$ sont-elles toutes deux des primitives de $\frac1x$ sur $]0,+\infty[$ ? Justifie.`, R`Are $\ln x$ and $\ln(3x)$ both antiderivatives of $\frac1x$ on $]0,+\infty[$? Justify.`, R`هل $\ln x$ و$\ln(3x)$ كلتاهما دالتان أصليتان لـ $\frac1x$ على $]0,+\infty[$؟ علل.`],
      [R`Oui : $(\ln 3x)'=\frac{3}{3x}=\frac1x$. Elles diffèrent de la constante $\ln3$.`, R`Yes: $(\ln 3x)'=\frac{3}{3x}=\frac1x$. They differ by the constant $\ln3$.`, R`نعم: $(\ln 3x)'=\frac{3}{3x}=\frac1x$. وتختلفان بالثابتة $\ln3$.`]),
    Q('r-p1-3', 'p1', 'relation', [R`Quel lien y a-t-il entre dériver et primitiver ?`, R`What is the link between differentiating and antidifferentiating?`, R`ما العلاقة بين الاشتقاق والبحث عن دالة أصلية؟`],
      [R`Ce sont des opérations inverses : $F$ est une primitive de $f$ exactement quand $f$ est la dérivée de $F$.`, R`They are inverse operations: $F$ is an antiderivative of $f$ exactly when $f$ is the derivative of $F$.`, R`عمليتان عكسيتان: $F$ دالة أصلية لـ $f$ بالضبط عندما تكون $f$ مشتقة $F$.`]),
    Q('r-p2-1', 'p2', 'theorem', [R`Quelle condition garantit l’existence de primitives sur $I$ ?`, R`What condition guarantees antiderivatives exist on $I$?`, R`أي شرط يضمن وجود دوال أصلية على $I$؟`],
      [R`La continuité de $f$ sur l’intervalle $I$.`, R`The continuity of $f$ on the interval $I$.`, R`اتصال $f$ على المجال $I$.`]),
    Q('r-p2-2', 'p2', 'property', [R`Donne la primitive de $f$ continue qui s’annule en $a$.`, R`Give the antiderivative of a continuous $f$ that vanishes at $a$.`, R`أعط الدالة الأصلية لـ $f$ المتصلة التي تنعدم في $a$.`],
      [R`$x\mapsto\int_a^xf(t)\,dt$ ; c’est l’unique primitive nulle en $a$.`, R`$x\mapsto\int_a^xf(t)\,dt$; it is the unique antiderivative vanishing at $a$.`, R`$x\mapsto\int_a^xf(t)\,dt$؛ إنها الدالة الأصلية الوحيدة المنعدمة في $a$.`]),
    Q('r-p2-3', 'p2', 'reasoning', [R`Pourquoi $f(x)=\frac{1}{x^2+1}$ admet-elle des primitives sur $\mathbb R$ ?`, R`Why does $f(x)=\frac{1}{x^2+1}$ have antiderivatives on $\mathbb R$?`, R`لماذا تقبل $f(x)=\frac{1}{x^2+1}$ دوالا أصلية على $\mathbb R$؟`],
      [R`$x^2+1\ge1>0$, donc $f$ est continue sur $\mathbb R$ ; la continuité suffit.`, R`$x^2+1\ge1>0$, so $f$ is continuous on $\mathbb R$; continuity is enough.`, R`$x^2+1\ge1>0$ إذن $f$ متصلة على $\mathbb R$؛ والاتصال يكفي.`]),
    Q('r-p3-1', 'p3', 'theorem', [R`Si $F$ est une primitive de $f$ sur un intervalle $I$, quelles sont toutes les primitives ?`, R`If $F$ is an antiderivative of $f$ on an interval $I$, what are all the antiderivatives?`, R`إذا كانت $F$ دالة أصلية لـ $f$ على مجال $I$، ما جميع الدوال الأصلية؟`],
      [R`Les fonctions $F+c$, $c\in\mathbb R$.`, R`The functions $F+c$, $c\in\mathbb R$.`, R`الدوال $F+c$ مع $c\in\mathbb R$.`]),
    Q('r-p3-2', 'p3', 'reasoning', [R`Pourquoi deux primitives d’une même fonction sur un intervalle diffèrent-elles d’une constante ?`, R`Why do two antiderivatives of the same function on an interval differ by a constant?`, R`لماذا تختلف دالتان أصليتان لنفس الدالة على مجال بثابتة؟`],
      [R`$(G-F)'=f-f=0$ sur un intervalle, donc $G-F$ est constante.`, R`$(G-F)'=f-f=0$ on an interval, so $G-F$ is constant.`, R`$(G-F)'=f-f=0$ على مجال إذن $G-F$ ثابتة.`]),
    Q('r-p3-3', 'p3', 'condition', [R`Pourquoi le mot « intervalle » est-il indispensable dans ce théorème ?`, R`Why is the word “interval” essential in this theorem?`, R`لماذا كلمة «مجال» ضرورية في هذه المبرهنة؟`],
      [R`Sur une réunion d’intervalles (comme $\mathbb R^*$), on peut choisir une constante différente sur chaque morceau.`, R`On a union of intervals (like $\mathbb R^*$), a different constant can be chosen on each piece.`, R`على اتحاد مجالات (مثل $\mathbb R^*$) يمكن اختيار ثابتة مختلفة على كل جزء.`]),
    Q('r-p4-1', 'p4', 'theorem', [R`Combien de primitives de $f$ vérifient $G(x_0)=y_0$ ?`, R`How many antiderivatives of $f$ satisfy $G(x_0)=y_0$?`, R`كم دالة أصلية لـ $f$ تحقق $G(x_0)=y_0$؟`],
      [R`Exactement une, avec $c=y_0-F(x_0)$.`, R`Exactly one, with $c=y_0-F(x_0)$.`, R`واحدة بالضبط، مع $c=y_0-F(x_0)$.`]),
    Q('r-p4-2', 'p4', 'reasoning', [R`Trouve la primitive de $2x$ sur $\mathbb R$ qui vaut $5$ en $0$.`, R`Find the antiderivative of $2x$ on $\mathbb R$ equal to $5$ at $0$.`, R`أوجد الدالة الأصلية لـ $2x$ على $\mathbb R$ التي تساوي $5$ في $0$.`],
      [R`$x^2+c$ avec $0+c=5$ : $x^2+5$.`, R`$x^2+c$ with $0+c=5$: $x^2+5$.`, R`$x^2+c$ مع $0+c=5$: $x^2+5$.`]),
    Q('r-p4-3', 'p4', 'reasoning', [R`Trouve la primitive de $\cos x$ sur $\mathbb R$ qui vaut $2$ en $0$.`, R`Find the antiderivative of $\cos x$ on $\mathbb R$ equal to $2$ at $0$.`, R`أوجد الدالة الأصلية لـ $\cos x$ على $\mathbb R$ التي تساوي $2$ في $0$.`],
      [R`$\sin x+c$ avec $\sin0+c=c=2$ : $\sin x+2$.`, R`$\sin x+c$ with $\sin0+c=c=2$: $\sin x+2$.`, R`$\sin x+c$ مع $\sin0+c=c=2$: $\sin x+2$.`]),
    Q('r-p5-1', 'p5', 'property', [R`Énonce la linéarité des primitives.`, R`State the linearity of antiderivatives.`, R`أعط خطية الدوال الأصلية.`],
      [R`$F+G$ est une primitive de $f+g$ ; $\alpha F$ est une primitive de $\alpha f$.`, R`$F+G$ is an antiderivative of $f+g$; $\alpha F$ is one of $\alpha f$.`, R`$F+G$ دالة أصلية لـ $f+g$؛ و$\alpha F$ دالة أصلية لـ $\alpha f$.`]),
    Q('r-p5-2', 'p5', 'reasoning', [R`Montre par un exemple qu’une primitive de $fg$ n’est pas $FG$.`, R`Show with an example that an antiderivative of $fg$ is not $FG$.`, R`بين بمثال أن دالة أصلية لـ $fg$ ليست $FG$.`],
      [R`$f=g=x$ : $FG=\frac{x^4}{4}$, de dérivée $x^3\neq x^2=fg$.`, R`$f=g=x$: $FG=\frac{x^4}{4}$, with derivative $x^3\neq x^2=fg$.`, R`$f=g=x$: $FG=\frac{x^4}{4}$ ومشتقتها $x^3\neq x^2=fg$.`]),
    Q('r-p5-3', 'p5', 'reasoning', [R`Primitive une fois $f(x)=(x+1)^2$ sur $\mathbb R$.`, R`Antidifferentiate $f(x)=(x+1)^2$ on $\mathbb R$.`, R`أوجد دالة أصلية لـ $f(x)=(x+1)^2$ على $\mathbb R$.`],
      [R`$x^2+2x+1\to\frac{x^3}{3}+x^2+x$ (ou $\frac{(x+1)^3}{3}$, à une constante près).`, R`$x^2+2x+1\to\frac{x^3}{3}+x^2+x$ (or $\frac{(x+1)^3}{3}$, up to a constant).`, R`$x^2+2x+1\to\frac{x^3}{3}+x^2+x$ (أو $\frac{(x+1)^3}{3}$ بتقريب ثابتة).`]),
    Q('r-p6-1', 'p6', 'theorem', [R`Primitive de $x^r$ ? Pour quelles valeurs de $r$ ?`, R`Antiderivative of $x^r$? For which values of $r$?`, R`دالة أصلية لـ $x^r$؟ ومن أجل أي قيم لـ $r$؟`],
      [R`$\frac{x^{r+1}}{r+1}$ pour $r\in\mathbb Q\setminus\{-1\}$.`, R`$\frac{x^{r+1}}{r+1}$ for $r\in\mathbb Q\setminus\{-1\}$.`, R`$\frac{x^{r+1}}{r+1}$ من أجل $r\in\mathbb Q\setminus\{-1\}$.`]),
    Q('r-p6-2', 'p6', 'reasoning', [R`Primitive de $\sqrt x$ sur $]0,+\infty[$ ?`, R`Antiderivative of $\sqrt x$ on $]0,+\infty[$?`, R`دالة أصلية لـ $\sqrt x$ على $]0,+\infty[$؟`],
      [R`$x^{1/2}\to\frac{x^{3/2}}{3/2}=\frac23x\sqrt x$.`, R`$x^{1/2}\to\frac{x^{3/2}}{3/2}=\frac23x\sqrt x$.`, R`$x^{1/2}\to\frac{x^{3/2}}{3/2}=\frac23x\sqrt x$.`]),
    Q('r-p6-3', 'p6', 'reasoning', [R`Primitive de $\frac{1}{x^3}$ sur $]0,+\infty[$ ?`, R`Antiderivative of $\frac{1}{x^3}$ on $]0,+\infty[$?`, R`دالة أصلية لـ $\frac{1}{x^3}$ على $]0,+\infty[$؟`],
      [R`$x^{-3}\to\frac{x^{-2}}{-2}=-\frac{1}{2x^2}$.`, R`$x^{-3}\to\frac{x^{-2}}{-2}=-\frac{1}{2x^2}$.`, R`$x^{-3}\to\frac{x^{-2}}{-2}=-\frac{1}{2x^2}$.`]),
    Q('r-p7-1', 'p7', 'theorem', [R`Primitive de $\frac1x$ ? Sur quels intervalles ?`, R`Antiderivative of $\frac1x$? On which intervals?`, R`دالة أصلية لـ $\frac1x$؟ وعلى أي مجالات؟`],
      [R`$\ln|x|$, sur $]-\infty,0[$ ou sur $]0,+\infty[$.`, R`$\ln|x|$, on $]-\infty,0[$ or on $]0,+\infty[$.`, R`$\ln|x|$ على $]-\infty,0[$ أو على $]0,+\infty[$.`]),
    Q('r-p7-2', 'p7', 'reasoning', [R`Primitive de $e^{-2x}$ sur $\mathbb R$ ?`, R`Antiderivative of $e^{-2x}$ on $\mathbb R$?`, R`دالة أصلية لـ $e^{-2x}$ على $\mathbb R$؟`],
      [R`$\frac{1}{-2}e^{-2x}=-\frac12e^{-2x}$.`, R`$\frac{1}{-2}e^{-2x}=-\frac12e^{-2x}$.`, R`$\frac{1}{-2}e^{-2x}=-\frac12e^{-2x}$.`]),
    Q('r-p7-3', 'p7', 'reasoning', [R`Pourquoi une primitive de $a^x$ est-elle $\frac{a^x}{\ln a}$ ?`, R`Why is an antiderivative of $a^x$ equal to $\frac{a^x}{\ln a}$?`, R`لماذا دالة أصلية لـ $a^x$ هي $\frac{a^x}{\ln a}$؟`],
      [R`$a^x=e^{x\ln a}$, de la forme $e^{kx}$ avec $k=\ln a\neq0$ ; sa primitive est $\frac1k e^{kx}$.`, R`$a^x=e^{x\ln a}$, of the form $e^{kx}$ with $k=\ln a\neq0$; its antiderivative is $\frac1k e^{kx}$.`, R`$a^x=e^{x\ln a}$ على الشكل $e^{kx}$ مع $k=\ln a\neq0$؛ ودالتها الأصلية $\frac1k e^{kx}$.`]),
    Q('r-p8-1', 'p8', 'theorem', [R`Primitives de $\sin x$ et de $\cos x$ ?`, R`Antiderivatives of $\sin x$ and $\cos x$?`, R`الدوال الأصلية لـ $\sin x$ و$\cos x$؟`],
      [R`$-\cos x$ et $\sin x$.`, R`$-\cos x$ and $\sin x$.`, R`$-\cos x$ و$\sin x$.`]),
    Q('r-p8-2', 'p8', 'reasoning', [R`Primitive de $\cos(3x)$ sur $\mathbb R$ ?`, R`Antiderivative of $\cos(3x)$ on $\mathbb R$?`, R`دالة أصلية لـ $\cos(3x)$ على $\mathbb R$؟`],
      [R`$\frac13\sin(3x)$.`, R`$\frac13\sin(3x)$.`, R`$\frac13\sin(3x)$.`]),
    Q('r-p8-3', 'p8', 'reasoning', [R`Primitive de $\tan^2x$ sur $\left]-\frac\pi2,\frac\pi2\right[$ ?`, R`Antiderivative of $\tan^2x$ on $\left]-\frac\pi2,\frac\pi2\right[$?`, R`دالة أصلية لـ $\tan^2x$ على $\left]-\frac\pi2,\frac\pi2\right[$؟`],
      [R`$\tan^2x=(1+\tan^2x)-1\to\tan x-x$.`, R`$\tan^2x=(1+\tan^2x)-1\to\tan x-x$.`, R`$\tan^2x=(1+\tan^2x)-1\to\tan x-x$.`]),
    Q('r-p9-1', 'p9', 'theorem', [R`Primitive de $u'u^r$, $r\neq-1$ ?`, R`Antiderivative of $u'u^r$, $r\neq-1$?`, R`دالة أصلية لـ $u'u^r$ مع $r\neq-1$؟`],
      [R`$\frac{u^{r+1}}{r+1}$.`, R`$\frac{u^{r+1}}{r+1}$.`, R`$\frac{u^{r+1}}{r+1}$.`]),
    Q('r-p9-2', 'p9', 'reasoning', [R`Primitive de $2x(x^2+1)^3$ sur $\mathbb R$ ?`, R`Antiderivative of $2x(x^2+1)^3$ on $\mathbb R$?`, R`دالة أصلية لـ $2x(x^2+1)^3$ على $\mathbb R$؟`],
      [R`$u=x^2+1$, $u'=2x$ : $\frac{(x^2+1)^4}{4}$.`, R`$u=x^2+1$, $u'=2x$: $\frac{(x^2+1)^4}{4}$.`, R`$u=x^2+1$ و$u'=2x$: $\frac{(x^2+1)^4}{4}$.`]),
    Q('r-p9-3', 'p9', 'reasoning', [R`Primitive de $\frac{\ln x}{x}$ sur $]0,+\infty[$ ?`, R`Antiderivative of $\frac{\ln x}{x}$ on $]0,+\infty[$?`, R`دالة أصلية لـ $\frac{\ln x}{x}$ على $]0,+\infty[$؟`],
      [R`$u=\ln x$, $u'=\frac1x$ : forme $u'u$, primitive $\frac12(\ln x)^2$.`, R`$u=\ln x$, $u'=\frac1x$: form $u'u$, antiderivative $\frac12(\ln x)^2$.`, R`$u=\ln x$ و$u'=\frac1x$: الشكل $u'u$ ودالتها الأصلية $\frac12(\ln x)^2$.`]),
    Q('r-p10-1', 'p10', 'theorem', [R`Primitive de $\frac{u'}{u}$ ? À quelle condition ?`, R`Antiderivative of $\frac{u'}{u}$? Under which condition?`, R`دالة أصلية لـ $\frac{u'}{u}$؟ وبأي شرط؟`],
      [R`$\ln|u|$, sur un intervalle où $u$ ne s’annule pas.`, R`$\ln|u|$, on an interval where $u$ never vanishes.`, R`$\ln|u|$ على مجال لا تنعدم فيه $u$.`]),
    Q('r-p10-2', 'p10', 'reasoning', [R`Primitive de $\tan x$ sur $\left]-\frac\pi2,\frac\pi2\right[$ ? Explique.`, R`Antiderivative of $\tan x$ on $\left]-\frac\pi2,\frac\pi2\right[$? Explain.`, R`دالة أصلية لـ $\tan x$ على $\left]-\frac\pi2,\frac\pi2\right[$؟ اشرح.`],
      [R`$\tan x=-\frac{(\cos x)'}{\cos x}$ avec $\cos x>0$ : $-\ln(\cos x)$.`, R`$\tan x=-\frac{(\cos x)'}{\cos x}$ with $\cos x>0$: $-\ln(\cos x)$.`, R`$\tan x=-\frac{(\cos x)'}{\cos x}$ مع $\cos x>0$: $-\ln(\cos x)$.`]),
    Q('r-p10-3', 'p10', 'relation', [R`Quelle différence entre $\frac{u'}{u}$ et $\frac{u'}{u^2}$ ?`, R`What is the difference between $\frac{u'}{u}$ and $\frac{u'}{u^2}$?`, R`ما الفرق بين $\frac{u'}{u}$ و$\frac{u'}{u^2}$؟`],
      [R`$\frac{u'}{u}\to\ln|u|$ (exposant $-1$) ; $\frac{u'}{u^2}\to-\frac1u$ (exposant $-2$, forme puissance).`, R`$\frac{u'}{u}\to\ln|u|$ (exponent $-1$); $\frac{u'}{u^2}\to-\frac1u$ (exponent $-2$, power form).`, R`$\frac{u'}{u}\to\ln|u|$ (الأس $-1$)؛ $\frac{u'}{u^2}\to-\frac1u$ (الأس $-2$، شكل قوة).`]),
    Q('r-p11-1', 'p11', 'theorem', [R`Primitive de $u'\times(v'\circ u)$ ?`, R`Antiderivative of $u'\times(v'\circ u)$?`, R`دالة أصلية لـ $u'\times(v'\circ u)$؟`],
      [R`$v\circ u$, car $(v\circ u)'=u'\times(v'\circ u)$.`, R`$v\circ u$, since $(v\circ u)'=u'\times(v'\circ u)$.`, R`$v\circ u$ لأن $(v\circ u)'=u'\times(v'\circ u)$.`]),
    Q('r-p11-2', 'p11', 'reasoning', [R`Primitive de $(2x+1)e^{x^2+x}$ sur $\mathbb R$ ?`, R`Antiderivative of $(2x+1)e^{x^2+x}$ on $\mathbb R$?`, R`دالة أصلية لـ $(2x+1)e^{x^2+x}$ على $\mathbb R$؟`],
      [R`$u=x^2+x$, $u'=2x+1$ : $e^{x^2+x}$.`, R`$u=x^2+x$, $u'=2x+1$: $e^{x^2+x}$.`, R`$u=x^2+x$ و$u'=2x+1$: $e^{x^2+x}$.`]),
    Q('r-p11-3', 'p11', 'reasoning', [R`Primitive de $\frac{1}{1+4x^2}$ sur $\mathbb R$ ?`, R`Antiderivative of $\frac{1}{1+4x^2}$ on $\mathbb R$?`, R`دالة أصلية لـ $\frac{1}{1+4x^2}$ على $\mathbb R$؟`],
      [R`$u=2x$, $u'=2$ : $\frac12\cdot\frac{u'}{1+u^2}\to\frac12\arctan(2x)$.`, R`$u=2x$, $u'=2$: $\frac12\cdot\frac{u'}{1+u^2}\to\frac12\arctan(2x)$.`, R`$u=2x$ و$u'=2$: $\frac12\cdot\frac{u'}{1+u^2}\to\frac12\arctan(2x)$.`]),
    Q('r-p12-1', 'p12', 'pattern', [R`Cite les trois techniques de transformation avant de primitiver.`, R`Name the three transformation techniques used before antidifferentiating.`, R`اذكر تقنيات التحويل الثلاث قبل البحث عن دالة أصلية.`],
      [R`Ajuster la constante, décomposer, linéariser.`, R`Adjust the constant, decompose, linearise.`, R`تعديل الثابتة، التفكيك، الإخطاط.`]),
    Q('r-p12-2', 'p12', 'reasoning', [R`Primitive de $\frac{x+2}{x+1}$ sur $]-1,+\infty[$ ?`, R`Antiderivative of $\frac{x+2}{x+1}$ on $]-1,+\infty[$?`, R`دالة أصلية لـ $\frac{x+2}{x+1}$ على $]-1,+\infty[$؟`],
      [R`$1+\frac{1}{x+1}\to x+\ln(x+1)$.`, R`$1+\frac{1}{x+1}\to x+\ln(x+1)$.`, R`$1+\frac{1}{x+1}\to x+\ln(x+1)$.`]),
    Q('r-p12-3', 'p12', 'reasoning', [R`Primitive de $\cos^2x$ sur $\mathbb R$ ?`, R`Antiderivative of $\cos^2x$ on $\mathbb R$?`, R`دالة أصلية لـ $\cos^2x$ على $\mathbb R$؟`],
      [R`$\frac{1+\cos2x}{2}\to\frac x2+\frac{\sin2x}{4}$.`, R`$\frac{1+\cos2x}{2}\to\frac x2+\frac{\sin2x}{4}$.`, R`$\frac{1+\cos2x}{2}\to\frac x2+\frac{\sin2x}{4}$.`]),
    Q('r-p13-1', 'p13', 'pattern', [R`Quelles sont les quatre étapes de la méthode ?`, R`What are the four steps of the method?`, R`ما المراحل الأربع للطريقة؟`],
      [R`Intervalle, forme, primitive, vérification par dérivation.`, R`Interval, form, antiderivative, check by differentiating.`, R`المجال، الشكل، الدالة الأصلية، التحقق بالاشتقاق.`]),
    Q('r-p13-2', 'p13', 'reasoning', [R`Pourquoi une primitive de $e^{3x}$ n’est-elle pas $e^{3x}$ ?`, R`Why is an antiderivative of $e^{3x}$ not $e^{3x}$?`, R`لماذا دالة أصلية لـ $e^{3x}$ ليست $e^{3x}$؟`],
      [R`$(e^{3x})'=3e^{3x}$ : il faut diviser par $3$, d’où $\frac13e^{3x}$.`, R`$(e^{3x})'=3e^{3x}$: divide by $3$, hence $\frac13e^{3x}$.`, R`$(e^{3x})'=3e^{3x}$: يجب القسمة على $3$ ومنه $\frac13e^{3x}$.`]),
    Q('r-p13-3', 'p13', 'reasoning', [R`Comment vérifier, sans la retrouver, que $x\ln x-x$ est une primitive de $\ln x$ ?`, R`How do you check, without finding it yourself, that $x\ln x-x$ is an antiderivative of $\ln x$?`, R`كيف تتحقق، دون إيجادها، من أن $x\ln x-x$ دالة أصلية لـ $\ln x$؟`],
      [R`On dérive : $\ln x+1-1=\ln x$. La dérivation suffit.`, R`Differentiate: $\ln x+1-1=\ln x$. Differentiation is enough.`, R`نشتق: $\ln x+1-1=\ln x$. الاشتقاق يكفي.`])
  ];
})(window.SUITES);
