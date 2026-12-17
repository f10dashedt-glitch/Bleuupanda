/* Les primitives · concepts p1–p4: definition, existence and the antiderivative vanishing at a, all the antiderivatives,
   initial condition. Pre-authored; every antiderivative and number is rechecked by primitives/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── p1 · Définition ───────── */
  S.concepts.p1 = {
    sci: L(
R`<p><strong>Définition.</strong> Soit $f$ une fonction définie sur un <strong>intervalle</strong> $I$. On dit que $F$ est une <strong>primitive</strong> de $f$ sur $I$ si :</p>
<ul><li>$F$ est dérivable sur $I$ ;</li><li>pour tout $x\in I$, $F'(x)=f(x)$.</li></ul>
<p><strong>Dériver et primitiver.</strong> Dériver, c’est passer de $F$ à $f=F'$. Primitiver, c’est faire le chemin inverse : on connaît la dérivée $f$ et on cherche une fonction $F$ dont elle est la dérivée. Primitiver revient à <em>lire le tableau des dérivées à l’envers</em>.</p>
<p><strong>Exemple.</strong> $F(x)=3x^2+x-1$ est une primitive de $f(x)=6x+1$ sur $\mathbb R$ : $F$ est un polynôme, donc dérivable sur $\mathbb R$, et $F'(x)=6x+1=f(x)$.</p>
<p><strong>Comment vérifier.</strong> Pour savoir si une fonction proposée est une primitive de $f$, on ne « primitive » pas : on <strong>dérive</strong> la fonction proposée et on compare avec $f$. C’est la vérification la plus sûre de tout le chapitre.</p>
<p><strong>Attention.</strong> On dit « <em>une</em> primitive » et non « la primitive » : on verra qu’il y en a une infinité. Et on parle toujours de primitive <strong>sur un intervalle</strong>.</p>`,
R`<p><strong>Definition.</strong> Let $f$ be a function defined on an <strong>interval</strong> $I$. $F$ is an <strong>antiderivative</strong> (a “primitive”) of $f$ on $I$ if:</p>
<ul><li>$F$ is differentiable on $I$;</li><li>for every $x\in I$, $F'(x)=f(x)$.</li></ul>
<p><strong>Differentiating and antidifferentiating.</strong> Differentiating takes you from $F$ to $f=F'$. Antidifferentiating goes the other way: you know the derivative $f$ and look for a function $F$ whose derivative it is. It amounts to <em>reading the table of derivatives backwards</em>.</p>
<p><strong>Example.</strong> $F(x)=3x^2+x-1$ is an antiderivative of $f(x)=6x+1$ on $\mathbb R$: $F$ is a polynomial, hence differentiable on $\mathbb R$, and $F'(x)=6x+1=f(x)$.</p>
<p><strong>How to check.</strong> To know whether a proposed function is an antiderivative of $f$, do not antidifferentiate: <strong>differentiate</strong> the proposed function and compare with $f$. It is the safest check in the whole chapter.</p>
<p><strong>Careful.</strong> We say “<em>an</em> antiderivative”, not “the antiderivative”: there are infinitely many, as we will see. And we always speak of an antiderivative <strong>on an interval</strong>.</p>`,
R`<p><strong>تعريف.</strong> لتكن $f$ دالة معرفة على <strong>مجال</strong> $I$. نقول إن $F$ <strong>دالة أصلية</strong> للدالة $f$ على $I$ إذا كان:</p>
<ul><li>$F$ قابلة للاشتقاق على $I$؛</li><li>لكل $x\in I$: $F'(x)=f(x)$.</li></ul>
<p><strong>الاشتقاق والبحث عن دالة أصلية.</strong> الاشتقاق هو الانتقال من $F$ إلى $f=F'$. أما البحث عن دالة أصلية فهو الطريق المعاكس: نعرف المشتقة $f$ ونبحث عن دالة $F$ مشتقتها $f$. أي <em>قراءة جدول المشتقات بالعكس</em>.</p>
<p><strong>مثال.</strong> $F(x)=3x^2+x-1$ دالة أصلية للدالة $f(x)=6x+1$ على $\mathbb R$: $F$ حدودية إذن قابلة للاشتقاق على $\mathbb R$، و$F'(x)=6x+1=f(x)$.</p>
<p><strong>كيف نتحقق.</strong> لمعرفة هل دالة مقترحة دالة أصلية لـ $f$، لا نبحث عن دالة أصلية: بل <strong>نشتق</strong> الدالة المقترحة ونقارن بـ $f$. إنها أضمن طريقة تحقق في الفصل كله.</p>
<p><strong>انتباه.</strong> نقول «<em>دالة</em> أصلية» وليس «الدالة الأصلية»: سنرى أن هناك ما لا نهاية منها. ونتحدث دائما عن دالة أصلية <strong>على مجال</strong>.</p>`),
    child: L(
R`<p>Pense à une voiture. Si tu connais sa <strong>position</strong> à chaque instant, tu peux calculer sa <strong>vitesse</strong> : c’est dériver.</p>
<p>Primitiver, c’est l’inverse : le compteur te donne la vitesse à chaque instant, et tu dois retrouver la position. Tu fais marcher le film à l’envers.</p>
<p>Pour vérifier ta réponse, c’est facile : tu dérives ta position trouvée, et tu dois retomber exactement sur la vitesse du compteur.</p>`,
R`<p>Think of a car. If you know its <strong>position</strong> at every instant, you can work out its <strong>speed</strong>: that is differentiating.</p>
<p>Antidifferentiating is the reverse: the speedometer gives you the speed at every instant, and you have to recover the position. You run the film backwards.</p>
<p>Checking your answer is easy: differentiate the position you found, and you must land exactly on the speedometer’s speed.</p>`,
R`<p>فكر في سيارة. إذا عرفت <strong>موضعها</strong> في كل لحظة يمكنك حساب <strong>سرعتها</strong>: هذا هو الاشتقاق.</p>
<p>البحث عن دالة أصلية هو العكس: العداد يعطيك السرعة في كل لحظة، وعليك أن تجد الموضع. كأنك تعيد الشريط إلى الوراء.</p>
<p>والتحقق سهل: تشتق الموضع الذي وجدته، ويجب أن تحصل بالضبط على سرعة العداد.</p>`),
    stages: {
      understand: [
        { id: 'p1-u1', difficulty: 1, skill: L('La définition', 'The definition', 'التعريف'),
          stem: L(R`« $F$ est une primitive de $f$ sur l’intervalle $I$ » signifie :`, R`“$F$ is an antiderivative of $f$ on the interval $I$” means:`, R`«$F$ دالة أصلية لـ $f$ على المجال $I$» تعني:`),
          options: [
            ok(L(R`$F$ est dérivable sur $I$ et $F'(x)=f(x)$ pour tout $x\in I$`, R`$F$ is differentiable on $I$ and $F'(x)=f(x)$ for every $x\in I$`, R`$F$ قابلة للاشتقاق على $I$ و$F'(x)=f(x)$ لكل $x\in I$`)),
            no(L(R`$f$ est dérivable sur $I$ et $f'(x)=F(x)$ pour tout $x\in I$`, R`$f$ is differentiable on $I$ and $f'(x)=F(x)$ for every $x\in I$`, R`$f$ قابلة للاشتقاق على $I$ و$f'(x)=F(x)$ لكل $x\in I$`), L(R`C’est le sens inverse : c’est $F$ qu’on dérive, et sa dérivée doit donner $f$.`, R`That is the wrong way round: it is $F$ that is differentiated, and its derivative must give $f$.`, R`هذا هو الاتجاه المعاكس: $F$ هي التي نشتقها، ويجب أن تعطي مشتقتها $f$.`), 'definition'),
            no(L(R`$F'(x)=f(x)$ pour au moins un $x\in I$`, R`$F'(x)=f(x)$ for at least one $x\in I$`, R`$F'(x)=f(x)$ من أجل $x$ واحد على الأقل من $I$`), L(R`L’égalité doit être vraie <em>en tout point</em> de $I$, pas en un seul.`, R`The equality must hold <em>at every point</em> of $I$, not at just one.`, R`يجب أن تتحقق المساواة <em>في كل نقطة</em> من $I$ وليس في نقطة واحدة.`), 'definition'),
            no(L(R`$F(x)=f(x)+c$ pour tout $x\in I$, avec $c$ constante`, R`$F(x)=f(x)+c$ for every $x\in I$, with $c$ a constant`, R`$F(x)=f(x)+c$ لكل $x\in I$ حيث $c$ ثابتة`), L(R`La constante relie deux <em>primitives</em> entre elles, pas une primitive et la fonction $f$.`, R`The constant links two <em>antiderivatives</em> to each other, not an antiderivative to the function $f$.`, R`الثابتة تربط بين دالتين <em>أصليتين</em>، وليس بين دالة أصلية والدالة $f$.`), 'definition')
          ], answer: 0,
          explanation: L(R`Par définition : $F$ dérivable sur $I$ et $F'=f$ sur tout $I$.`, R`By definition: $F$ differentiable on $I$ and $F'=f$ on all of $I$.`, R`حسب التعريف: $F$ قابلة للاشتقاق على $I$ و$F'=f$ على $I$ كله.`) },
        { id: 'p1-u2', difficulty: 1, skill: L('Vérifier par dérivation', 'Checking by differentiating', 'التحقق بالاشتقاق'),
          stem: L(R`La fonction $F(x)=x^3-2x$ est-elle une primitive de $f(x)=3x^2-2$ sur $\mathbb R$ ?`, R`Is $F(x)=x^3-2x$ an antiderivative of $f(x)=3x^2-2$ on $\mathbb R$?`, R`هل الدالة $F(x)=x^3-2x$ دالة أصلية لـ $f(x)=3x^2-2$ على $\mathbb R$؟`),
          options: [
            ok(L(R`Oui : $F$ est dérivable sur $\mathbb R$ et $F'(x)=3x^2-2$`, R`Yes: $F$ is differentiable on $\mathbb R$ and $F'(x)=3x^2-2$`, R`نعم: $F$ قابلة للاشتقاق على $\mathbb R$ و$F'(x)=3x^2-2$`)),
            no(L(R`Non : il faudrait aussi que $F(0)=0$`, R`No: we would also need $F(0)=0$`, R`لا: يجب أيضا أن يكون $F(0)=0$`), L(R`La définition n’impose aucune valeur en un point. (Ici d’ailleurs $F(0)=0$, mais ce n’est pas la raison.)`, R`The definition imposes no value at any point. (Here $F(0)=0$ anyway, but that is not the reason.)`, R`التعريف لا يفرض أية قيمة في نقطة. (وهنا $F(0)=0$ أصلا، لكن ليس هذا هو السبب.)`), 'missing-constant'),
            no(L(R`Non : une primitive de $3x^2-2$ est $6x$`, R`No: an antiderivative of $3x^2-2$ is $6x$`, R`لا: دالة أصلية لـ $3x^2-2$ هي $6x$`), L(R`$6x$ est la <em>dérivée</em> de $3x^2-2$ : on a dérivé au lieu de primitiver.`, R`$6x$ is the <em>derivative</em> of $3x^2-2$: you differentiated instead of antidifferentiating.`, R`$6x$ هي <em>مشتقة</em> $3x^2-2$: لقد اشتققت بدل البحث عن دالة أصلية.`), 'derive-vs-primitive'),
            no(L(R`Oui : car $f'(x)=F(x)$`, R`Yes: because $f'(x)=F(x)$`, R`نعم: لأن $f'(x)=F(x)$`), L(R`$f'(x)=6x\neq F(x)$, et de toute façon ce n’est pas la bonne relation : c’est $F'$ qui doit valoir $f$.`, R`$f'(x)=6x\neq F(x)$, and in any case that is the wrong relation: it is $F'$ that must equal $f$.`, R`$f'(x)=6x\neq F(x)$، وعلى كل حال ليست هذه هي العلاقة الصحيحة: $F'$ هي التي يجب أن تساوي $f$.`), 'definition')
          ], answer: 0,
          explanation: L(R`$F$ est un polynôme, donc dérivable sur $\mathbb R$, et $F'(x)=3x^2-2=f(x)$.`, R`$F$ is a polynomial, hence differentiable on $\mathbb R$, and $F'(x)=3x^2-2=f(x)$.`, R`$F$ حدودية إذن قابلة للاشتقاق على $\mathbb R$، و$F'(x)=3x^2-2=f(x)$.`) },
        { id: 'p1-u3', difficulty: 2, skill: L('Reconnaître une primitive', 'Recognising an antiderivative', 'التعرف على دالة أصلية'),
          stem: L(R`Laquelle de ces fonctions est une primitive de $f(x)=\cos x$ sur $\mathbb R$ ?`, R`Which of these functions is an antiderivative of $f(x)=\cos x$ on $\mathbb R$?`, R`أي هذه الدوال دالة أصلية لـ $f(x)=\cos x$ على $\mathbb R$؟`),
          options: [
            ok(same(R`$F(x)=\sin x+5$`)),
            no(same(R`$F(x)=-\sin x$`), L(R`$-\sin x$ est la <em>dérivée</em> de $\cos x$. Dérive $-\sin x$ : tu obtiens $-\cos x$, pas $\cos x$.`, R`$-\sin x$ is the <em>derivative</em> of $\cos x$. Differentiate $-\sin x$: you get $-\cos x$, not $\cos x$.`, R`$-\sin x$ هي <em>مشتقة</em> $\cos x$. اشتق $-\sin x$: تحصل على $-\cos x$ وليس $\cos x$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=-\cos x$`), L(R`$(-\cos x)'=\sin x$ : c’est une primitive de $\sin x$, pas de $\cos x$.`, R`$(-\cos x)'=\sin x$: it is an antiderivative of $\sin x$, not of $\cos x$.`, R`$(-\cos x)'=\sin x$: إنها دالة أصلية لـ $\sin x$ وليس لـ $\cos x$.`), 'trig-sign'),
            no(L(R`Aucune : seule $\sin x$ convient`, R`None: only $\sin x$ works`, R`لا شيء: وحدها $\sin x$ تصلح`), L(R`Ajouter une constante ne change pas la dérivée : $(\sin x+5)'=\cos x$.`, R`Adding a constant does not change the derivative: $(\sin x+5)'=\cos x$.`, R`إضافة ثابتة لا تغير المشتقة: $(\sin x+5)'=\cos x$.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`$(\sin x+5)'=\cos x+0=\cos x$ : c’est une primitive de $\cos x$ sur $\mathbb R$.`, R`$(\sin x+5)'=\cos x+0=\cos x$: it is an antiderivative of $\cos x$ on $\mathbb R$.`, R`$(\sin x+5)'=\cos x+0=\cos x$: إنها دالة أصلية لـ $\cos x$ على $\mathbb R$.`) }
      ],
      apply: [
        { id: 'p1-a1', difficulty: 2, skill: L('Primitive d’un polynôme', 'Antiderivative of a polynomial', 'دالة أصلية لحدودية'),
          stem: L(R`Laquelle est une primitive de $f(x)=4x^3+2x$ sur $\mathbb R$ ?`, R`Which is an antiderivative of $f(x)=4x^3+2x$ on $\mathbb R$?`, R`أي منها دالة أصلية لـ $f(x)=4x^3+2x$ على $\mathbb R$؟`),
          options: [
            ok(same(R`$F(x)=x^4+x^2-7$`)),
            no(same(R`$F(x)=12x^2+2$`), L(R`C’est la dérivée de $f$, pas une primitive.`, R`That is the derivative of $f$, not an antiderivative.`, R`هذه مشتقة $f$ وليست دالة أصلية.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=4x^4+2x^2$`), L(R`On a augmenté l’exposant sans diviser par le nouvel exposant : $(4x^4)'=16x^3$.`, R`The exponent was raised without dividing by the new exponent: $(4x^4)'=16x^3$.`, R`رفعنا الأس دون القسمة على الأس الجديد: $(4x^4)'=16x^3$.`), 'power-rule'),
            no(same(R`$F(x)=x^4+x$`), L(R`$(x)'=1$, pas $2x$ : une primitive de $2x$ est $x^2$.`, R`$(x)'=1$, not $2x$: an antiderivative of $2x$ is $x^2$.`, R`$(x)'=1$ وليس $2x$: دالة أصلية لـ $2x$ هي $x^2$.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$(x^4+x^2-7)'=4x^3+2x$. La constante $-7$ ne gêne pas.`, R`$(x^4+x^2-7)'=4x^3+2x$. The constant $-7$ does no harm.`, R`$(x^4+x^2-7)'=4x^3+2x$. والثابتة $-7$ لا تؤثر.`) },
        { id: 'p1-a2', difficulty: 2, skill: L('De $F$ vers $f$', 'From $F$ to $f$', 'من $F$ إلى $f$'),
          stem: L(R`$F(x)=x\,e^x-e^x$ est une primitive sur $\mathbb R$ de quelle fonction $f$ ?`, R`$F(x)=x\,e^x-e^x$ is an antiderivative on $\mathbb R$ of which function $f$?`, R`$F(x)=x\,e^x-e^x$ دالة أصلية على $\mathbb R$ لأي دالة $f$؟`),
          options: [
            ok(same(R`$f(x)=x\,e^x$`)),
            no(same(R`$f(x)=(x-1)\,e^x$`), L(R`C’est $F$ elle-même, factorisée : il fallait la dériver.`, R`That is $F$ itself, factored: you had to differentiate it.`, R`هذه $F$ نفسها بعد التعميل: كان يجب اشتقاقها.`), 'definition'),
            no(same(R`$f(x)=(x+1)\,e^x$`), L(R`La dérivée de $-e^x$ a été oubliée : $(xe^x)'=e^x+xe^x$, puis on retranche $e^x$.`, R`The derivative of $-e^x$ was forgotten: $(xe^x)'=e^x+xe^x$, then subtract $e^x$.`, R`نسيت مشتقة $-e^x$: $(xe^x)'=e^x+xe^x$ ثم نطرح $e^x$.`), 'algebra'),
            no(same(R`$f(x)=0$`), L(R`$(xe^x)'$ n’est pas $1\times e^x$ : c’est la dérivée d’un produit, $u'v+uv'$.`, R`$(xe^x)'$ is not $1\times e^x$: it is the derivative of a product, $u'v+uv'$.`, R`$(xe^x)'$ ليست $1\times e^x$: إنها مشتقة جداء $u'v+uv'$.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$F'(x)=\left(e^x+xe^x\right)-e^x=xe^x$. Donc $F$ est une primitive de $f(x)=xe^x$.`, R`$F'(x)=\left(e^x+xe^x\right)-e^x=xe^x$. So $F$ is an antiderivative of $f(x)=xe^x$.`, R`$F'(x)=\left(e^x+xe^x\right)-e^x=xe^x$. إذن $F$ دالة أصلية لـ $f(x)=xe^x$.`) }
      ],
      mastery: [
        { id: 'p1-m1', difficulty: 3, skill: L('Deux primitives qui semblent différentes', 'Two antiderivatives that look different', 'دالتان أصليتان تبدوان مختلفتين'),
          stem: L(R`Sur $]0,+\infty[$, on pose $F(x)=\ln x$ et $G(x)=\ln(3x)$. Quelle affirmation est vraie ?`, R`On $]0,+\infty[$, let $F(x)=\ln x$ and $G(x)=\ln(3x)$. Which statement is true?`, R`على $]0,+\infty[$ نضع $F(x)=\ln x$ و$G(x)=\ln(3x)$. أي العبارات صحيحة؟`),
          options: [
            ok(L(R`$F$ et $G$ sont toutes deux des primitives de $\dfrac1x$ sur $]0,+\infty[$`, R`$F$ and $G$ are both antiderivatives of $\dfrac1x$ on $]0,+\infty[$`, R`$F$ و$G$ كلتاهما دالتان أصليتان لـ $\dfrac1x$ على $]0,+\infty[$`)),
            no(L(R`Seule $F$ est une primitive de $\dfrac1x$`, R`Only $F$ is an antiderivative of $\dfrac1x$`, R`وحدها $F$ دالة أصلية لـ $\dfrac1x$`), L(R`$\ln(3x)=\ln3+\ln x$ : $G$ ne diffère de $F$ que d’une constante, donc a la même dérivée.`, R`$\ln(3x)=\ln3+\ln x$: $G$ differs from $F$ only by a constant, so it has the same derivative.`, R`$\ln(3x)=\ln3+\ln x$: $G$ لا تختلف عن $F$ إلا بثابتة، إذن لهما نفس المشتقة.`), 'missing-constant'),
            no(L(R`$G$ est une primitive de $\dfrac{1}{3x}$`, R`$G$ is an antiderivative of $\dfrac{1}{3x}$`, R`$G$ دالة أصلية لـ $\dfrac{1}{3x}$`), L(R`$G'(x)=\dfrac{3}{3x}=\dfrac1x$ : le facteur $3$ de la dérivée intérieure a été oublié.`, R`$G'(x)=\dfrac{3}{3x}=\dfrac1x$: the factor $3$ from the inner derivative was forgotten.`, R`$G'(x)=\dfrac{3}{3x}=\dfrac1x$: نسيت المعامل $3$ الآتي من مشتقة الدالة الداخلية.`), 'chain-factor'),
            no(L(R`$G$ est une primitive de $\dfrac3x$`, R`$G$ is an antiderivative of $\dfrac3x$`, R`$G$ دالة أصلية لـ $\dfrac3x$`), L(R`$\dfrac{3}{3x}$ se simplifie : $G'(x)=\dfrac1x$, pas $\dfrac3x$.`, R`$\dfrac{3}{3x}$ simplifies: $G'(x)=\dfrac1x$, not $\dfrac3x$.`, R`$\dfrac{3}{3x}$ يختزل: $G'(x)=\dfrac1x$ وليس $\dfrac3x$.`), 'chain-factor')
          ], answer: 0,
          explanation: L(R`$F'(x)=\frac1x$ et $G'(x)=\frac{3}{3x}=\frac1x$. Normal : $G(x)=\ln 3+\ln x=F(x)+\ln3$, une primitive plus une constante.`, R`$F'(x)=\frac1x$ and $G'(x)=\frac{3}{3x}=\frac1x$. As expected: $G(x)=\ln 3+\ln x=F(x)+\ln3$, an antiderivative plus a constant.`, R`$F'(x)=\frac1x$ و$G'(x)=\frac{3}{3x}=\frac1x$. وهذا منتظر: $G(x)=\ln 3+\ln x=F(x)+\ln3$، دالة أصلية زائد ثابتة.`) },
        { id: 'p1-m2', difficulty: 3, skill: L('Primitive de $|x|$', 'Antiderivative of $|x|$', 'دالة أصلية لـ $|x|$'),
          stem: L(R`Quelle fonction est une primitive de $f(x)=|x|$ sur $\mathbb R$ ?`, R`Which function is an antiderivative of $f(x)=|x|$ on $\mathbb R$?`, R`أي دالة هي دالة أصلية لـ $f(x)=|x|$ على $\mathbb R$؟`),
          options: [
            ok(same(R`$F(x)=\dfrac{x\,|x|}{2}$`)),
            no(same(R`$F(x)=\dfrac{x^2}{2}$`), L(R`$\left(\frac{x^2}{2}\right)'=x$, qui vaut $-|x|$ pour $x< 0$ : l’égalité doit tenir sur tout $\mathbb R$.`, R`$\left(\frac{x^2}{2}\right)'=x$, which equals $-|x|$ for $x< 0$: the equality must hold on all of $\mathbb R$.`, R`$\left(\frac{x^2}{2}\right)'=x$ وهي تساوي $-|x|$ عندما $x< 0$: يجب أن تتحقق المساواة على $\mathbb R$ كلها.`), 'definition'),
            no(same(R`$F(x)=x\,|x|$`), L(R`Sa dérivée vaut $2|x|$ : il manque le facteur $\frac12$.`, R`Its derivative is $2|x|$: the factor $\frac12$ is missing.`, R`مشتقتها $2|x|$: ينقص المعامل $\frac12$.`), 'algebra'),
            no(L(R`Aucune : $|x|$ n’est pas dérivable en $0$`, R`None: $|x|$ is not differentiable at $0$`, R`لا شيء: $|x|$ غير قابلة للاشتقاق في $0$`), L(R`On demande que $F$ soit dérivable, pas $f$. $f=|x|$ est continue sur $\mathbb R$, donc admet des primitives.`, R`It is $F$ that must be differentiable, not $f$. $f=|x|$ is continuous on $\mathbb R$, so it has antiderivatives.`, R`المطلوب أن تكون $F$ قابلة للاشتقاق وليس $f$. والدالة $|x|$ متصلة على $\mathbb R$ إذن تقبل دوالا أصلية.`), 'existence')
          ], answer: 0,
          explanation: L(R`Pour $x\ge0$, $F(x)=\frac{x^2}{2}$ et $F'(x)=x=|x|$ ; pour $x\le0$, $F(x)=-\frac{x^2}{2}$ et $F'(x)=-x=|x|$. En $0$, les deux dérivées valent $0$ : $F$ est dérivable sur $\mathbb R$ et $F'=|x|$.`, R`For $x\ge0$, $F(x)=\frac{x^2}{2}$ and $F'(x)=x=|x|$; for $x\le0$, $F(x)=-\frac{x^2}{2}$ and $F'(x)=-x=|x|$. At $0$ both derivatives are $0$: $F$ is differentiable on $\mathbb R$ and $F'=|x|$.`, R`من أجل $x\ge0$: $F(x)=\frac{x^2}{2}$ و$F'(x)=x=|x|$؛ ومن أجل $x\le0$: $F(x)=-\frac{x^2}{2}$ و$F'(x)=-x=|x|$. وفي $0$ المشتقتان تساويان $0$: $F$ قابلة للاشتقاق على $\mathbb R$ و$F'=|x|$.`) }
      ]
    }
  };

  /* ───────── p2 · Existence et primitive nulle en a ───────── */
  S.concepts.p2 = {
    sci: L(
R`<p><strong>Théorème d’existence.</strong> Toute fonction <strong>continue</strong> sur un intervalle $I$ admet des primitives sur $I$.</p>
<p><strong>Condition suffisante, pas nécessaire.</strong> La continuité garantit l’existence ; mais une fonction peut avoir des primitives sans être continue. En pratique, au Bac, on justifie l’existence en disant : « $f$ est continue sur $I$, donc elle admet des primitives sur $I$ ».</p>
<p><strong>Primitive nulle en $a$.</strong> Si $f$ est continue sur $I$ et $a\in I$, la fonction</p>
<p>$$F(x)=\int_a^x f(t)\,dt$$</p>
<p>est l’<strong>unique</strong> primitive de $f$ sur $I$ qui s’annule en $a$ : $F'=f$ et $F(a)=0$. La lettre $t$ est muette : on pourrait l’appeler autrement.</p>
<p><strong>Conséquence (Bac).</strong> Si $u$ est dérivable et $u(x)\in I$, alors $x\mapsto\int_a^{u(x)}f(t)\,dt=F(u(x))$, et par dérivation d’une composée :</p>
<p>$$\left(\int_a^{u(x)}f(t)\,dt\right)'=u'(x)\,f\big(u(x)\big).$$</p>
<p>On ne calcule pas l’intégrale : on dérive directement, en remplaçant $t$ par $u(x)$ et en multipliant par $u'(x)$.</p>`,
R`<p><strong>Existence theorem.</strong> Every function that is <strong>continuous</strong> on an interval $I$ has antiderivatives on $I$.</p>
<p><strong>Sufficient, not necessary.</strong> Continuity guarantees existence; but a function can have antiderivatives without being continuous. In practice, at the Bac, existence is justified by saying: “$f$ is continuous on $I$, so it has antiderivatives on $I$”.</p>
<p><strong>The antiderivative vanishing at $a$.</strong> If $f$ is continuous on $I$ and $a\in I$, the function</p>
<p>$$F(x)=\int_a^x f(t)\,dt$$</p>
<p>is the <strong>unique</strong> antiderivative of $f$ on $I$ that vanishes at $a$: $F'=f$ and $F(a)=0$. The letter $t$ is a dummy variable: any other name would do.</p>
<p><strong>Consequence (Bac).</strong> If $u$ is differentiable and $u(x)\in I$, then $x\mapsto\int_a^{u(x)}f(t)\,dt=F(u(x))$, and by the chain rule:</p>
<p>$$\left(\int_a^{u(x)}f(t)\,dt\right)'=u'(x)\,f\big(u(x)\big).$$</p>
<p>You do not compute the integral: you differentiate directly, replacing $t$ by $u(x)$ and multiplying by $u'(x)$.</p>`,
R`<p><strong>مبرهنة الوجود.</strong> كل دالة <strong>متصلة</strong> على مجال $I$ تقبل دوالا أصلية على $I$.</p>
<p><strong>شرط كاف وغير لازم.</strong> الاتصال يضمن الوجود؛ لكن دالة يمكن أن تقبل دوالا أصلية دون أن تكون متصلة. عمليا، في الباكالوريا نعلل الوجود بقولنا: «$f$ متصلة على $I$ إذن تقبل دوالا أصلية على $I$».</p>
<p><strong>الدالة الأصلية المنعدمة في $a$.</strong> إذا كانت $f$ متصلة على $I$ و$a\in I$ فإن الدالة</p>
<p>$$F(x)=\int_a^x f(t)\,dt$$</p>
<p>هي الدالة الأصلية <strong>الوحيدة</strong> لـ $f$ على $I$ التي تنعدم في $a$: $F'=f$ و$F(a)=0$. والحرف $t$ صامت: يمكن تسميته بأي اسم آخر.</p>
<p><strong>نتيجة (باك).</strong> إذا كانت $u$ قابلة للاشتقاق و$u(x)\in I$ فإن $x\mapsto\int_a^{u(x)}f(t)\,dt=F(u(x))$، وباشتقاق مركبة:</p>
<p>$$\left(\int_a^{u(x)}f(t)\,dt\right)'=u'(x)\,f\big(u(x)\big).$$</p>
<p>لا نحسب التكامل: بل نشتق مباشرة بتعويض $t$ بـ $u(x)$ والضرب في $u'(x)$.</p>`),
    child: L(
R`<p>Une fonction continue, c’est une courbe qu’on peut tracer sans lever le crayon. Le théorème dit : si tu peux tracer $f$ d’un seul trait sur $I$, alors une primitive existe forcément.</p>
<p>$\int_a^x f(t)\,dt$, c’est un compteur qu’on remet à zéro au point $a$ : il part de $0$ en $a$ et augmente au rythme $f$.</p>
<p>Si la borne du haut n’est plus $x$ mais $u(x)$, le compteur avance au rythme $f(u(x))$, multiplié par la vitesse $u'(x)$ à laquelle la borne se déplace.</p>`,
R`<p>A continuous function is a curve you can draw without lifting your pencil. The theorem says: if you can draw $f$ in one stroke on $I$, an antiderivative is bound to exist.</p>
<p>$\int_a^x f(t)\,dt$ is a counter reset to zero at the point $a$: it starts from $0$ at $a$ and grows at the rate $f$.</p>
<p>If the upper bound is no longer $x$ but $u(x)$, the counter moves at the rate $f(u(x))$, multiplied by the speed $u'(x)$ at which the bound moves.</p>`,
R`<p>الدالة المتصلة منحنى نرسمه دون رفع القلم. تقول المبرهنة: إذا استطعت رسم $f$ بخط واحد على $I$ فإن دالة أصلية موجودة حتما.</p>
<p>$\int_a^x f(t)\,dt$ عداد نصفره في النقطة $a$: ينطلق من $0$ في $a$ ويتزايد بإيقاع $f$.</p>
<p>وإذا لم يعد الحد العلوي $x$ بل $u(x)$، يتقدم العداد بإيقاع $f(u(x))$ مضروبا في السرعة $u'(x)$ التي يتحرك بها الحد.</p>`),
    stages: {
      understand: [
        { id: 'p2-u1', difficulty: 1, skill: L('Le théorème d’existence', 'The existence theorem', 'مبرهنة الوجود'),
          stem: L(R`Quelle condition suffit pour que $f$ admette des primitives sur l’intervalle $I$ ?`, R`Which condition is enough for $f$ to have antiderivatives on the interval $I$?`, R`أي شرط يكفي لكي تقبل $f$ دوالا أصلية على المجال $I$؟`),
          options: [
            ok(L(R`$f$ est continue sur $I$`, R`$f$ is continuous on $I$`, R`$f$ متصلة على $I$`)),
            no(L(R`$f$ est définie sur $I$`, R`$f$ is defined on $I$`, R`$f$ معرفة على $I$`), L(R`Être définie ne suffit pas : le théorème demande la continuité.`, R`Being defined is not enough: the theorem requires continuity.`, R`كونها معرفة لا يكفي: المبرهنة تتطلب الاتصال.`), 'existence'),
            no(L(R`$f$ est bornée sur $I$`, R`$f$ is bounded on $I$`, R`$f$ محدودة على $I$`), L(R`Une fonction bornée peut avoir un saut ; ce n’est pas la condition du théorème.`, R`A bounded function can have a jump; that is not the theorem’s condition.`, R`دالة محدودة يمكن أن تقفز؛ ليس هذا شرط المبرهنة.`), 'existence'),
            no(L(R`$f$ est positive sur $I$`, R`$f$ is positive on $I$`, R`$f$ موجبة على $I$`), L(R`Le signe de $f$ ne joue aucun rôle dans l’existence d’une primitive.`, R`The sign of $f$ plays no part in whether an antiderivative exists.`, R`إشارة $f$ لا دور لها في وجود دالة أصلية.`), 'existence')
          ], answer: 0,
          explanation: L(R`Toute fonction continue sur un intervalle admet des primitives sur cet intervalle.`, R`Every function continuous on an interval has antiderivatives on that interval.`, R`كل دالة متصلة على مجال تقبل دوالا أصلية على هذا المجال.`) },
        { id: 'p2-u2', difficulty: 1, skill: L('Justifier l’existence', 'Justifying existence', 'تعليل الوجود'),
          stem: L(R`$f(x)=\dfrac1x$ admet-elle des primitives sur $]0,+\infty[$ ?`, R`Does $f(x)=\dfrac1x$ have antiderivatives on $]0,+\infty[$?`, R`هل تقبل $f(x)=\dfrac1x$ دوالا أصلية على $]0,+\infty[$؟`),
          options: [
            ok(L(R`Oui, car $f$ est continue sur $]0,+\infty[$`, R`Yes, because $f$ is continuous on $]0,+\infty[$`, R`نعم، لأن $f$ متصلة على $]0,+\infty[$`)),
            no(L(R`Non, car $f$ n’est pas définie en $0$`, R`No, because $f$ is not defined at $0$`, R`لا، لأن $f$ غير معرفة في $0$`), L(R`$0$ n’appartient pas à l’intervalle $]0,+\infty[$ : ce qui se passe en $0$ ne compte pas.`, R`$0$ does not belong to the interval $]0,+\infty[$: what happens at $0$ does not matter.`, R`$0$ لا ينتمي إلى المجال $]0,+\infty[$: ما يحدث في $0$ لا يهم.`), 'interval'),
            no(L(R`Oui, car $f$ est positive sur $]0,+\infty[$`, R`Yes, because $f$ is positive on $]0,+\infty[$`, R`نعم، لأن $f$ موجبة على $]0,+\infty[$`), L(R`La conclusion est juste, mais la raison est fausse : c’est la continuité qui garantit l’existence.`, R`The conclusion is right but the reason is wrong: continuity is what guarantees existence.`, R`الاستنتاج صحيح لكن التعليل خاطئ: الاتصال هو الذي يضمن الوجود.`), 'existence'),
            no(L(R`Non, car $f$ n’est pas bornée sur $]0,+\infty[$`, R`No, because $f$ is not bounded on $]0,+\infty[$`, R`لا، لأن $f$ غير محدودة على $]0,+\infty[$`), L(R`Être bornée n’est pas demandé : $f$ est continue sur l’intervalle, cela suffit (et $\ln$ en est une primitive).`, R`Boundedness is not required: $f$ is continuous on the interval, which is enough (and $\ln$ is an antiderivative).`, R`المحدودية غير مطلوبة: $f$ متصلة على المجال وهذا يكفي (و$\ln$ دالة أصلية لها).`), 'existence')
          ], answer: 0,
          explanation: L(R`$f$ est continue sur l’intervalle $]0,+\infty[$, donc elle y admet des primitives (par exemple $\ln$).`, R`$f$ is continuous on the interval $]0,+\infty[$, so it has antiderivatives there (for instance $\ln$).`, R`$f$ متصلة على المجال $]0,+\infty[$ إذن تقبل عليه دوالا أصلية (مثلا $\ln$).`) },
        { id: 'p2-u3', difficulty: 2, skill: L('Suffisant ou nécessaire ?', 'Sufficient or necessary?', 'كاف أم لازم؟'),
          stem: L(R`Pour l’existence de primitives sur $I$, la continuité de $f$ sur $I$ est :`, R`For antiderivatives to exist on $I$, the continuity of $f$ on $I$ is:`, R`بالنسبة لوجود دوال أصلية على $I$، اتصال $f$ على $I$ هو:`),
          options: [
            ok(L(R`une condition suffisante, mais pas nécessaire`, R`a sufficient condition, but not a necessary one`, R`شرط كاف لكنه غير لازم`)),
            no(L(R`une condition nécessaire et suffisante`, R`a necessary and sufficient condition`, R`شرط لازم وكاف`), L(R`Le théorème ne va que dans un sens : continue ⟹ primitives. La réciproque est fausse.`, R`The theorem only goes one way: continuous ⟹ antiderivatives. The converse is false.`, R`المبرهنة في اتجاه واحد: متصلة ⟹ دوال أصلية. والعكس خاطئ.`), 'existence'),
            no(L(R`une condition nécessaire, mais pas suffisante`, R`a necessary condition, but not a sufficient one`, R`شرط لازم لكنه غير كاف`), L(R`C’est l’inverse : la continuité suffit toujours.`, R`It is the other way round: continuity is always enough.`, R`العكس هو الصحيح: الاتصال يكفي دائما.`), 'existence'),
            no(L(R`sans rapport avec l’existence de primitives`, R`unrelated to the existence of antiderivatives`, R`لا علاقة له بوجود دوال أصلية`), L(R`C’est justement l’hypothèse du théorème d’existence.`, R`It is precisely the hypothesis of the existence theorem.`, R`إنه بالضبط فرض مبرهنة الوجود.`), 'existence')
          ], answer: 0,
          explanation: L(R`Continue sur $I$ ⟹ primitives sur $I$ (suffisant). Mais certaines fonctions non continues admettent aussi des primitives (pas nécessaire).`, R`Continuous on $I$ ⟹ antiderivatives on $I$ (sufficient). But some non-continuous functions also have antiderivatives (not necessary).`, R`متصلة على $I$ ⟹ دوال أصلية على $I$ (كاف). لكن بعض الدوال غير المتصلة تقبل أيضا دوالا أصلية (غير لازم).`) }
      ],
      apply: [
        { id: 'p2-a1', difficulty: 2, skill: L('La primitive nulle en $a$', 'The antiderivative vanishing at $a$', 'الدالة الأصلية المنعدمة في $a$'),
          stem: L(R`$F(x)=\displaystyle\int_1^x t^2\,dt$ est la primitive de $t\mapsto t^2$ sur $\mathbb R$ qui s’annule en $1$. Que vaut $F(x)$ ?`, R`$F(x)=\displaystyle\int_1^x t^2\,dt$ is the antiderivative of $t\mapsto t^2$ on $\mathbb R$ that vanishes at $1$. What is $F(x)$?`, R`$F(x)=\displaystyle\int_1^x t^2\,dt$ هي الدالة الأصلية لـ $t\mapsto t^2$ على $\mathbb R$ المنعدمة في $1$. ما قيمة $F(x)$؟`),
          options: [
            ok(same(R`$F(x)=\dfrac{x^3-1}{3}$`)),
            no(same(R`$F(x)=\dfrac{x^3}{3}$`), L(R`C’est bien une primitive, mais elle vaut $\frac13$ en $1$, pas $0$.`, R`It is an antiderivative, but it equals $\frac13$ at $1$, not $0$.`, R`إنها فعلا دالة أصلية، لكنها تساوي $\frac13$ في $1$ وليس $0$.`), 'missing-constant'),
            no(same(R`$F(x)=\dfrac{x^3+1}{3}$`), L(R`$F(1)=\frac23\neq0$ : la constante doit être $-\frac13$.`, R`$F(1)=\frac23\neq0$: the constant must be $-\frac13$.`, R`$F(1)=\frac23\neq0$: يجب أن تكون الثابتة $-\frac13$.`), 'algebra'),
            no(same(R`$F(x)=2x-2$`), L(R`On a dérivé $t^2$ au lieu de le primitiver.`, R`$t^2$ was differentiated instead of antidifferentiated.`, R`لقد اشتققت $t^2$ بدل البحث عن دالة أصلية لها.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`Les primitives de $t^2$ sont $\frac{x^3}{3}+c$. $F(1)=0$ donne $\frac13+c=0$, $c=-\frac13$ : $F(x)=\frac{x^3-1}{3}$.`, R`The antiderivatives of $t^2$ are $\frac{x^3}{3}+c$. $F(1)=0$ gives $\frac13+c=0$, $c=-\frac13$: $F(x)=\frac{x^3-1}{3}$.`, R`الدوال الأصلية لـ $t^2$ هي $\frac{x^3}{3}+c$. $F(1)=0$ تعطي $\frac13+c=0$ أي $c=-\frac13$: $F(x)=\frac{x^3-1}{3}$.`) },
        { id: 'p2-a2', difficulty: 2, skill: L('Dériver $\\int_a^{u(x)}$', 'Differentiating $\\int_a^{u(x)}$', 'اشتقاق $\\int_a^{u(x)}$'),
          stem: L(R`On pose $G(x)=\displaystyle\int_0^{x^2} e^{-t^2}\,dt$ pour $x\in\mathbb R$. Que vaut $G'(x)$ ?`, R`Let $G(x)=\displaystyle\int_0^{x^2} e^{-t^2}\,dt$ for $x\in\mathbb R$. What is $G'(x)$?`, R`نضع $G(x)=\displaystyle\int_0^{x^2} e^{-t^2}\,dt$ لكل $x\in\mathbb R$. ما قيمة $G'(x)$؟`),
          options: [
            ok(same(R`$G'(x)=2x\,e^{-x^4}$`)),
            no(same(R`$G'(x)=e^{-x^4}$`), L(R`Il manque le facteur $u'(x)=2x$ de la borne $u(x)=x^2$.`, R`The factor $u'(x)=2x$ from the bound $u(x)=x^2$ is missing.`, R`ينقص المعامل $u'(x)=2x$ الآتي من الحد $u(x)=x^2$.`), 'chain-factor'),
            no(same(R`$G'(x)=2x\,e^{-x^2}$`), L(R`On remplace $t$ par $u(x)=x^2$ : $e^{-(x^2)^2}=e^{-x^4}$, pas $e^{-x^2}$.`, R`$t$ is replaced by $u(x)=x^2$: $e^{-(x^2)^2}=e^{-x^4}$, not $e^{-x^2}$.`, R`نعوض $t$ بـ $u(x)=x^2$: $e^{-(x^2)^2}=e^{-x^4}$ وليس $e^{-x^2}$.`), 'form-recognition'),
            no(same(R`$G'(x)=-2x\,e^{-x^2}$`), L(R`C’est la dérivée de $e^{-x^2}$ : on a dérivé la fonction intégrée au lieu d’appliquer $u'(x)\,f(u(x))$.`, R`That is the derivative of $e^{-x^2}$: the integrand was differentiated instead of applying $u'(x)\,f(u(x))$.`, R`هذه مشتقة $e^{-x^2}$: اشتققت الدالة المكاملة بدل تطبيق $u'(x)\,f(u(x))$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$f(t)=e^{-t^2}$ est continue sur $\mathbb R$, $u(x)=x^2$ est dérivable : $G'(x)=u'(x)\,f(u(x))=2x\,e^{-(x^2)^2}=2x\,e^{-x^4}$.`, R`$f(t)=e^{-t^2}$ is continuous on $\mathbb R$, $u(x)=x^2$ is differentiable: $G'(x)=u'(x)\,f(u(x))=2x\,e^{-(x^2)^2}=2x\,e^{-x^4}$.`, R`$f(t)=e^{-t^2}$ متصلة على $\mathbb R$ و$u(x)=x^2$ قابلة للاشتقاق: $G'(x)=u'(x)\,f(u(x))=2x\,e^{-(x^2)^2}=2x\,e^{-x^4}$.`) }
      ],
      mastery: [
        { id: 'p2-m1', difficulty: 3, skill: L('Propriétés de $\\int_a^x f$', 'Properties of $\\int_a^x f$', 'خاصيات $\\int_a^x f$'),
          stem: L(R`$f$ est continue sur l’intervalle $I$, $a\in I$, et $F(x)=\displaystyle\int_a^x f(t)\,dt$. Quelle affirmation est vraie ?`, R`$f$ is continuous on the interval $I$, $a\in I$, and $F(x)=\displaystyle\int_a^x f(t)\,dt$. Which statement is true?`, R`$f$ متصلة على المجال $I$ و$a\in I$ و$F(x)=\displaystyle\int_a^x f(t)\,dt$. أي العبارات صحيحة؟`),
          options: [
            ok(L(R`$F$ est dérivable sur $I$, $F'=f$ et $F(a)=0$`, R`$F$ is differentiable on $I$, $F'=f$ and $F(a)=0$`, R`$F$ قابلة للاشتقاق على $I$ و$F'=f$ و$F(a)=0$`)),
            no(L(R`$F(a)=f(a)$`, R`$F(a)=f(a)$`, R`$F(a)=f(a)$`), L(R`Les deux bornes sont égales en $x=a$ : $F(a)=0$, quelle que soit la valeur $f(a)$.`, R`Both bounds are equal at $x=a$: $F(a)=0$, whatever $f(a)$ is.`, R`الحدان متساويان عندما $x=a$: $F(a)=0$ مهما كانت قيمة $f(a)$.`), 'definition'),
            no(L(R`$F'=f$ seulement si $f$ est dérivable`, R`$F'=f$ only if $f$ is differentiable`, R`$F'=f$ فقط إذا كانت $f$ قابلة للاشتقاق`), L(R`La continuité de $f$ suffit ; on ne demande rien sur la dérivabilité de $f$.`, R`Continuity of $f$ is enough; nothing is asked about $f$ being differentiable.`, R`اتصال $f$ يكفي؛ لا يطلب شيء عن قابلية اشتقاق $f$.`), 'existence'),
            no(L(R`$F$ est l’unique primitive de $f$ sur $I$`, R`$F$ is the only antiderivative of $f$ on $I$`, R`$F$ هي الدالة الأصلية الوحيدة لـ $f$ على $I$`), L(R`Elle est l’unique primitive <em>qui s’annule en $a$</em> ; les autres sont $F+c$.`, R`It is the only antiderivative <em>that vanishes at $a$</em>; the others are $F+c$.`, R`إنها الوحيدة <em>المنعدمة في $a$</em>؛ أما الأخرى فهي $F+c$.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`$F$ est la primitive de $f$ sur $I$ nulle en $a$ : elle est dérivable, $F'=f$, et $F(a)=0$.`, R`$F$ is the antiderivative of $f$ on $I$ vanishing at $a$: it is differentiable, $F'=f$, and $F(a)=0$.`, R`$F$ هي الدالة الأصلية لـ $f$ على $I$ المنعدمة في $a$: قابلة للاشتقاق و$F'=f$ و$F(a)=0$.`) },
        { id: 'p2-m2', difficulty: 3, skill: L('Borne $u(x)$ et contrôle', 'Bound $u(x)$ and a check', 'الحد $u(x)$ والتحقق'),
          stem: L(R`Pour $x>0$, on pose $H(x)=\displaystyle\int_1^{x^2}\frac{dt}{t}$. Que vaut $H'(x)$ ?`, R`For $x>0$, let $H(x)=\displaystyle\int_1^{x^2}\frac{dt}{t}$. What is $H'(x)$?`, R`من أجل $x>0$ نضع $H(x)=\displaystyle\int_1^{x^2}\frac{dt}{t}$. ما قيمة $H'(x)$؟`),
          options: [
            ok(same(R`$H'(x)=\dfrac2x$`)),
            no(same(R`$H'(x)=\dfrac{1}{x^2}$`), L(R`On a bien remplacé $t$ par $x^2$, mais oublié de multiplier par $u'(x)=2x$.`, R`$t$ was correctly replaced by $x^2$, but the multiplication by $u'(x)=2x$ was forgotten.`, R`عوضت $t$ بـ $x^2$ بشكل صحيح لكنك نسيت الضرب في $u'(x)=2x$.`), 'chain-factor'),
            no(same(R`$H'(x)=2$`), L(R`On a pris $f(x)=\frac1x$ au lieu de $f(u(x))=\frac{1}{x^2}$ : $2x\times\frac1x=2$.`, R`$f(x)=\frac1x$ was used instead of $f(u(x))=\frac{1}{x^2}$: $2x\times\frac1x=2$.`, R`أخذت $f(x)=\frac1x$ بدل $f(u(x))=\frac{1}{x^2}$: $2x\times\frac1x=2$.`), 'form-recognition'),
            no(same(R`$H'(x)=2x\ln(x^2)$`), L(R`On a cherché $H$ elle-même au lieu de sa dérivée, en mélangeant les deux.`, R`You looked for $H$ itself instead of its derivative, mixing the two.`, R`بحثت عن $H$ نفسها بدل مشتقتها وخلطت بينهما.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$H'(x)=u'(x)\,f(u(x))=2x\times\frac{1}{x^2}=\frac2x$. Contrôle : $H(x)=\ln(x^2)=2\ln x$, dont la dérivée est bien $\frac2x$.`, R`$H'(x)=u'(x)\,f(u(x))=2x\times\frac{1}{x^2}=\frac2x$. Check: $H(x)=\ln(x^2)=2\ln x$, whose derivative is indeed $\frac2x$.`, R`$H'(x)=u'(x)\,f(u(x))=2x\times\frac{1}{x^2}=\frac2x$. تحقق: $H(x)=\ln(x^2)=2\ln x$ ومشتقتها فعلا $\frac2x$.`) }
      ]
    }
  };

  /* ───────── p3 · Toutes les primitives ───────── */
  S.concepts.p3 = {
    sci: L(
R`<p><strong>Théorème.</strong> Si $F$ est une primitive de $f$ sur l’<strong>intervalle</strong> $I$, alors les primitives de $f$ sur $I$ sont exactement les fonctions</p>
<p>$$x\mapsto F(x)+c,\qquad c\in\mathbb R.$$</p>
<p><strong>Pourquoi.</strong> D’abord, $(F+c)'=F'=f$ : chaque $F+c$ est une primitive. Réciproquement, si $G$ est une autre primitive, alors $(G-F)'=f-f=0$ sur $I$. Une fonction de dérivée nulle sur un <em>intervalle</em> est constante : $G-F=c$.</p>
<p><strong>Le rôle de l’intervalle.</strong> Sur une réunion d’intervalles, la dernière étape échoue : la constante peut changer d’un morceau à l’autre. Par exemple, sur $\mathbb R^*$, la fonction égale à $-\frac1x+1$ pour $x< 0$ et à $-\frac1x+5$ pour $x>0$ a pour dérivée $\frac{1}{x^2}$ partout.</p>
<p><strong>Graphiquement.</strong> Les courbes des primitives se déduisent les unes des autres par des <strong>translations verticales</strong> : même forme, même pente en chaque abscisse, décalées en hauteur.</p>
<p><strong>Conséquence.</strong> Quand on demande « <em>toutes</em> les primitives », on écrit toujours $+\,c$, $c\in\mathbb R$.</p>`,
R`<p><strong>Theorem.</strong> If $F$ is an antiderivative of $f$ on the <strong>interval</strong> $I$, then the antiderivatives of $f$ on $I$ are exactly the functions</p>
<p>$$x\mapsto F(x)+c,\qquad c\in\mathbb R.$$</p>
<p><strong>Why.</strong> First, $(F+c)'=F'=f$: each $F+c$ is an antiderivative. Conversely, if $G$ is another one, then $(G-F)'=f-f=0$ on $I$. A function with zero derivative on an <em>interval</em> is constant: $G-F=c$.</p>
<p><strong>The role of the interval.</strong> On a union of intervals the last step fails: the constant may change from one piece to another. For example, on $\mathbb R^*$, the function equal to $-\frac1x+1$ for $x< 0$ and to $-\frac1x+5$ for $x>0$ has derivative $\frac{1}{x^2}$ everywhere.</p>
<p><strong>Graphically.</strong> The curves of the antiderivatives are obtained from one another by <strong>vertical translations</strong>: same shape, same slope at each abscissa, shifted up or down.</p>
<p><strong>Consequence.</strong> When asked for “<em>all</em> the antiderivatives”, always write $+\,c$, $c\in\mathbb R$.</p>`,
R`<p><strong>مبرهنة.</strong> إذا كانت $F$ دالة أصلية لـ $f$ على <strong>المجال</strong> $I$، فإن الدوال الأصلية لـ $f$ على $I$ هي بالضبط الدوال</p>
<p>$$x\mapsto F(x)+c,\qquad c\in\mathbb R.$$</p>
<p><strong>لماذا.</strong> أولا $(F+c)'=F'=f$: كل $F+c$ دالة أصلية. وعكسيا، إذا كانت $G$ دالة أصلية أخرى فإن $(G-F)'=f-f=0$ على $I$. ودالة مشتقتها منعدمة على <em>مجال</em> ثابتة: $G-F=c$.</p>
<p><strong>دور المجال.</strong> على اتحاد مجالات تفشل الخطوة الأخيرة: يمكن أن تتغير الثابتة من جزء لآخر. مثلا على $\mathbb R^*$ الدالة التي تساوي $-\frac1x+1$ عندما $x< 0$ و$-\frac1x+5$ عندما $x>0$ مشتقتها $\frac{1}{x^2}$ في كل مكان.</p>
<p><strong>مبيانيا.</strong> منحنيات الدوال الأصلية تستنتج بعضها من بعض <strong>بإزاحات عمودية</strong>: نفس الشكل ونفس الميل في كل أفصول، مع انزياح في الارتفاع.</p>
<p><strong>نتيجة.</strong> عندما يطلب «<em>جميع</em> الدوال الأصلية» نكتب دائما $+\,c$ حيث $c\in\mathbb R$.</p>`),
    child: L(
R`<p>Le compteur de vitesse te dit à quelle allure tu roules, mais pas d’où tu es parti. Deux voitures qui roulent exactement à la même vitesse, l’une partie de Rabat, l’autre de 5 km plus loin, gardent toujours 5 km d’écart.</p>
<p>C’est la constante $c$ : même vitesse (même dérivée), point de départ différent.</p>
<p>Sur la courbe, toutes les primitives sont la même courbe montée ou descendue, comme un ascenseur.</p>`,
R`<p>The speedometer tells you how fast you are going, not where you started. Two cars driving at exactly the same speed, one starting in Rabat and the other 5 km further on, always stay 5 km apart.</p>
<p>That is the constant $c$: same speed (same derivative), different starting point.</p>
<p>On the graph, all the antiderivatives are the same curve moved up or down, like a lift.</p>`,
R`<p>عداد السرعة يخبرك بسرعتك لكن ليس من أين انطلقت. سيارتان تسيران بنفس السرعة تماما، إحداهما انطلقت من الرباط والأخرى من نقطة أبعد بـ 5 كلم، تبقى بينهما دائما 5 كلم.</p>
<p>هذه هي الثابتة $c$: نفس السرعة (نفس المشتقة) ونقطة انطلاق مختلفة.</p>
<p>على المنحنى، جميع الدوال الأصلية هي نفس المنحنى مرفوعا أو منخفضا، كالمصعد.</p>`),
    stages: {
      understand: [
        { id: 'p3-u1', difficulty: 1, skill: L('La famille des primitives', 'The family of antiderivatives', 'عائلة الدوال الأصلية'),
          stem: L(R`Si $F$ est une primitive de $f$ sur l’intervalle $I$, les primitives de $f$ sur $I$ sont :`, R`If $F$ is an antiderivative of $f$ on the interval $I$, the antiderivatives of $f$ on $I$ are:`, R`إذا كانت $F$ دالة أصلية لـ $f$ على المجال $I$، فإن الدوال الأصلية لـ $f$ على $I$ هي:`),
          options: [
            ok(L(R`les fonctions $x\mapsto F(x)+c$, $c\in\mathbb R$`, R`the functions $x\mapsto F(x)+c$, $c\in\mathbb R$`, R`الدوال $x\mapsto F(x)+c$ حيث $c\in\mathbb R$`)),
            no(L(R`la seule fonction $F$`, R`the function $F$ alone`, R`الدالة $F$ وحدها`), L(R`Ajouter une constante ne change pas la dérivée : il y en a une infinité.`, R`Adding a constant does not change the derivative: there are infinitely many.`, R`إضافة ثابتة لا تغير المشتقة: هناك ما لا نهاية منها.`), 'missing-constant'),
            no(L(R`les fonctions $x\mapsto c\,F(x)$, $c\in\mathbb R$`, R`the functions $x\mapsto c\,F(x)$, $c\in\mathbb R$`, R`الدوال $x\mapsto c\,F(x)$ حيث $c\in\mathbb R$`), L(R`$(cF)'=cf$ : multiplier change la dérivée. La constante s’<em>ajoute</em>.`, R`$(cF)'=cf$: multiplying changes the derivative. The constant is <em>added</em>.`, R`$(cF)'=cf$: الضرب يغير المشتقة. الثابتة <em>تضاف</em>.`), 'missing-constant'),
            no(L(R`les fonctions $x\mapsto F(x+c)$, $c\in\mathbb R$`, R`the functions $x\mapsto F(x+c)$, $c\in\mathbb R$`, R`الدوال $x\mapsto F(x+c)$ حيث $c\in\mathbb R$`), L(R`$F(x+c)$ a pour dérivée $f(x+c)$, pas $f(x)$ : c’est un décalage horizontal.`, R`$F(x+c)$ has derivative $f(x+c)$, not $f(x)$: it is a horizontal shift.`, R`مشتقة $F(x+c)$ هي $f(x+c)$ وليس $f(x)$: إنها إزاحة أفقية.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`Sur un intervalle, les primitives de $f$ sont les $F+c$, $c\in\mathbb R$.`, R`On an interval, the antiderivatives of $f$ are the $F+c$, $c\in\mathbb R$.`, R`على مجال، الدوال الأصلية لـ $f$ هي $F+c$ حيث $c\in\mathbb R$.`) },
        { id: 'p3-u2', difficulty: 1, skill: L('Différence de deux primitives', 'Difference of two antiderivatives', 'الفرق بين دالتين أصليتين'),
          stem: L(R`$F$ et $G$ sont deux primitives de $f$ sur un intervalle $I$. Que peut-on dire de $G-F$ ?`, R`$F$ and $G$ are two antiderivatives of $f$ on an interval $I$. What can be said about $G-F$?`, R`$F$ و$G$ دالتان أصليتان لـ $f$ على مجال $I$. ماذا يمكن قوله عن $G-F$؟`),
          options: [
            ok(L(R`$G-F$ est constante sur $I$`, R`$G-F$ is constant on $I$`, R`$G-F$ ثابتة على $I$`)),
            no(L(R`$G-F=0$ : deux primitives sont égales`, R`$G-F=0$: two antiderivatives are equal`, R`$G-F=0$: الدالتان الأصليتان متساويتان`), L(R`Elles peuvent différer : $x^2$ et $x^2+1$ sont deux primitives de $2x$.`, R`They can differ: $x^2$ and $x^2+1$ are two antiderivatives of $2x$.`, R`يمكن أن تختلفا: $x^2$ و$x^2+1$ دالتان أصليتان لـ $2x$.`), 'missing-constant'),
            no(L(R`$G-F=f$`, R`$G-F=f$`, R`$G-F=f$`), L(R`$(G-F)'=f-f=0$ : la différence a une dérivée nulle, elle n’a aucune raison de valoir $f$.`, R`$(G-F)'=f-f=0$: the difference has zero derivative; there is no reason for it to equal $f$.`, R`$(G-F)'=f-f=0$: مشتقة الفرق منعدمة، ولا سبب لكي يساوي $f$.`), 'definition'),
            no(L(R`$G-F$ est aussi une primitive de $f$`, R`$G-F$ is also an antiderivative of $f$`, R`$G-F$ أيضا دالة أصلية لـ $f$`), L(R`$(G-F)'=0$, pas $f$ (sauf si $f=0$).`, R`$(G-F)'=0$, not $f$ (unless $f=0$).`, R`$(G-F)'=0$ وليس $f$ (إلا إذا كانت $f=0$).`), 'definition')
          ], answer: 0,
          explanation: L(R`$(G-F)'=f-f=0$ sur l’intervalle $I$, donc $G-F$ est constante sur $I$.`, R`$(G-F)'=f-f=0$ on the interval $I$, so $G-F$ is constant on $I$.`, R`$(G-F)'=f-f=0$ على المجال $I$، إذن $G-F$ ثابتة على $I$.`) },
        { id: 'p3-u3', difficulty: 2, skill: L('Lecture graphique', 'Reading the graph', 'القراءة المبيانية'),
          stem: L(R`Graphiquement, les courbes de deux primitives d’une même fonction $f$ sur $I$ :`, R`Graphically, the curves of two antiderivatives of the same function $f$ on $I$:`, R`مبيانيا، منحنيا دالتين أصليتين لنفس الدالة $f$ على $I$:`),
          options: [
            ok(L(R`se déduisent l’une de l’autre par une translation verticale`, R`are obtained from each other by a vertical translation`, R`يستنتج أحدهما من الآخر بإزاحة عمودية`)),
            no(L(R`se déduisent l’une de l’autre par une translation horizontale`, R`are obtained from each other by a horizontal translation`, R`يستنتج أحدهما من الآخر بإزاحة أفقية`), L(R`$F+c$ décale les ordonnées, pas les abscisses.`, R`$F+c$ shifts the ordinates, not the abscissas.`, R`$F+c$ تزيح الأراتيب وليس الأفاصيل.`), 'missing-constant'),
            no(L(R`sont symétriques par rapport à l’axe des abscisses`, R`are symmetric about the $x$-axis`, R`متماثلان بالنسبة لمحور الأفاصيل`), L(R`La symétrie donnerait $-F$, de dérivée $-f$.`, R`Symmetry would give $-F$, whose derivative is $-f$.`, R`التماثل يعطي $-F$ ومشتقتها $-f$.`), 'missing-constant'),
            no(L(R`se coupent toujours en au moins un point`, R`always cross at at least one point`, R`يتقاطعان دائما في نقطة على الأقل`), L(R`Si $c\neq0$, $F(x)+c\neq F(x)$ partout : les courbes ne se coupent jamais.`, R`If $c\neq0$, $F(x)+c\neq F(x)$ everywhere: the curves never cross.`, R`إذا كان $c\neq0$ فإن $F(x)+c\neq F(x)$ في كل مكان: المنحنيان لا يتقاطعان أبدا.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`$G=F+c$ : chaque point de la courbe de $F$ monte (ou descend) de $c$. C’est une translation de vecteur $c\,\vec j$.`, R`$G=F+c$: every point of the curve of $F$ moves up (or down) by $c$. It is a translation by the vector $c\,\vec j$.`, R`$G=F+c$: كل نقطة من منحنى $F$ ترتفع (أو تنخفض) بـ $c$. إنها إزاحة متجهتها $c\,\vec j$.`) }
      ],
      apply: [
        { id: 'p3-a1', difficulty: 2, skill: L('Une autre primitive', 'Another antiderivative', 'دالة أصلية أخرى'),
          stem: L(R`$F(x)=x^2+3x$ est une primitive de $f$ sur $\mathbb R$. Laquelle est aussi une primitive de $f$ ?`, R`$F(x)=x^2+3x$ is an antiderivative of $f$ on $\mathbb R$. Which is also an antiderivative of $f$?`, R`$F(x)=x^2+3x$ دالة أصلية لـ $f$ على $\mathbb R$. أي منها أيضا دالة أصلية لـ $f$؟`),
          options: [
            ok(same(R`$G(x)=x^2+3x-\sqrt2$`)),
            no(same(R`$G(x)=2x^2+6x$`), L(R`C’est $2F$ : sa dérivée est $2f$.`, R`That is $2F$: its derivative is $2f$.`, R`هذه $2F$: مشتقتها $2f$.`), 'missing-constant'),
            no(same(R`$G(x)=(x+1)^2+3(x+1)$`), L(R`C’est $F(x+1)$ : sa dérivée est $f(x+1)$, pas $f(x)$.`, R`That is $F(x+1)$: its derivative is $f(x+1)$, not $f(x)$.`, R`هذه $F(x+1)$: مشتقتها $f(x+1)$ وليس $f(x)$.`), 'missing-constant'),
            no(same(R`$G(x)=x^2+3$`), L(R`$x^2+3x$ et $x^2+3$ ne diffèrent pas d’une constante : $3x-3$ dépend de $x$.`, R`$x^2+3x$ and $x^2+3$ do not differ by a constant: $3x-3$ depends on $x$.`, R`$x^2+3x$ و$x^2+3$ لا تختلفان بثابتة: $3x-3$ تتعلق بـ $x$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$G=F-\sqrt2$ : une primitive plus une constante. $G'(x)=2x+3=F'(x)=f(x)$.`, R`$G=F-\sqrt2$: an antiderivative plus a constant. $G'(x)=2x+3=F'(x)=f(x)$.`, R`$G=F-\sqrt2$: دالة أصلية زائد ثابتة. $G'(x)=2x+3=F'(x)=f(x)$.`) },
        { id: 'p3-a2', difficulty: 2, skill: L('Deux primitives d’allure différente', 'Two different-looking antiderivatives', 'دالتان أصليتان بشكلين مختلفين'),
          stem: L(R`$F(x)=\sin^2x$ et $G(x)=-\cos^2x$ sont des primitives sur $\mathbb R$ de la même fonction. Que vaut $F(x)-G(x)$ ?`, R`$F(x)=\sin^2x$ and $G(x)=-\cos^2x$ are antiderivatives on $\mathbb R$ of the same function. What is $F(x)-G(x)$?`, R`$F(x)=\sin^2x$ و$G(x)=-\cos^2x$ دالتان أصليتان على $\mathbb R$ لنفس الدالة. ما قيمة $F(x)-G(x)$؟`),
          options: [
            ok(L(R`$1$, pour tout $x$`, R`$1$, for every $x$`, R`$1$ لكل $x$`)),
            no(L(R`$0$, pour tout $x$`, R`$0$, for every $x$`, R`$0$ لكل $x$`), L(R`$F$ et $G$ ne sont pas égales : en $x=0$, $F=0$ et $G=-1$.`, R`$F$ and $G$ are not equal: at $x=0$, $F=0$ and $G=-1$.`, R`$F$ و$G$ غير متساويتين: عند $x=0$ لدينا $F=0$ و$G=-1$.`), 'missing-constant'),
            no(same(R`$-\cos 2x$`), L(R`$\sin^2x-(-\cos^2x)=\sin^2x+\cos^2x$ : erreur de signe, le résultat est constant.`, R`$\sin^2x-(-\cos^2x)=\sin^2x+\cos^2x$: sign error, the result is constant.`, R`$\sin^2x-(-\cos^2x)=\sin^2x+\cos^2x$: خطأ في الإشارة، والنتيجة ثابتة.`), 'algebra'),
            no(same(R`$\sin 2x$`), L(R`$\sin2x$ est la fonction dont $F$ et $G$ sont primitives, pas leur différence.`, R`$\sin2x$ is the function both are antiderivatives of, not their difference.`, R`$\sin2x$ هي الدالة التي $F$ و$G$ دالتان أصليتان لها، وليست فرقهما.`), 'definition')
          ], answer: 0,
          explanation: L(R`$F'(x)=2\sin x\cos x$ et $G'(x)=2\cos x\sin x$ : même dérivée $\sin 2x$. Et $F-G=\sin^2x+\cos^2x=1$ : la constante attendue.`, R`$F'(x)=2\sin x\cos x$ and $G'(x)=2\cos x\sin x$: same derivative $\sin 2x$. And $F-G=\sin^2x+\cos^2x=1$: the expected constant.`, R`$F'(x)=2\sin x\cos x$ و$G'(x)=2\cos x\sin x$: نفس المشتقة $\sin 2x$. و$F-G=\sin^2x+\cos^2x=1$: الثابتة المنتظرة.`) }
      ],
      mastery: [
        { id: 'p3-m1', difficulty: 3, skill: L('Primitives sur $\\mathbb R^*$', 'Antiderivatives on $\\mathbb R^*$', 'الدوال الأصلية على $\\mathbb R^*$'),
          stem: L(R`$f(x)=\dfrac{1}{x^2}$ sur $\mathbb R^*$. On définit $F(x)=-\dfrac1x+1$ si $x< 0$ et $F(x)=-\dfrac1x+5$ si $x>0$. A-t-on $F'=f$ sur $\mathbb R^*$ ?`, R`$f(x)=\dfrac{1}{x^2}$ on $\mathbb R^*$. Define $F(x)=-\dfrac1x+1$ if $x< 0$ and $F(x)=-\dfrac1x+5$ if $x>0$. Is $F'=f$ on $\mathbb R^*$?`, R`$f(x)=\dfrac{1}{x^2}$ على $\mathbb R^*$. نعرف $F(x)=-\dfrac1x+1$ إذا كان $x< 0$ و$F(x)=-\dfrac1x+5$ إذا كان $x>0$. هل $F'=f$ على $\mathbb R^*$؟`),
          options: [
            ok(L(R`Oui : sur chacun des deux intervalles $F'(x)=\dfrac{1}{x^2}$ ; la constante peut différer d’un intervalle à l’autre`, R`Yes: on each of the two intervals $F'(x)=\dfrac{1}{x^2}$; the constant may differ from one interval to the other`, R`نعم: على كل من المجالين $F'(x)=\dfrac{1}{x^2}$؛ ويمكن أن تختلف الثابتة من مجال لآخر`)),
            no(L(R`Non : la constante doit être la même partout`, R`No: the constant must be the same everywhere`, R`لا: يجب أن تكون الثابتة نفسها في كل مكان`), L(R`$\mathbb R^*$ n’est pas un intervalle : la règle « une seule constante » ne vaut que sur un intervalle.`, R`$\mathbb R^*$ is not an interval: the “one constant” rule only holds on an interval.`, R`$\mathbb R^*$ ليس مجالا: قاعدة «ثابتة واحدة» لا تصح إلا على مجال.`), 'interval'),
            no(L(R`Non : $\dfrac{1}{x^2}$ n’est pas continue en $0$`, R`No: $\dfrac{1}{x^2}$ is not continuous at $0$`, R`لا: $\dfrac{1}{x^2}$ غير متصلة في $0$`), L(R`$0\notin\mathbb R^*$ ; sur chaque intervalle $]-\infty,0[$ et $]0,+\infty[$, $f$ est continue.`, R`$0\notin\mathbb R^*$; on each interval $]-\infty,0[$ and $]0,+\infty[$, $f$ is continuous.`, R`$0\notin\mathbb R^*$؛ وعلى كل من المجالين $]-\infty,0[$ و$]0,+\infty[$ الدالة $f$ متصلة.`), 'interval'),
            no(L(R`Oui, et toute primitive de $f$ sur $\mathbb R^*$ s’écrit $-\dfrac1x+c$ avec un seul $c$`, R`Yes, and every antiderivative of $f$ on $\mathbb R^*$ is $-\dfrac1x+c$ with a single $c$`, R`نعم، وكل دالة أصلية لـ $f$ على $\mathbb R^*$ تكتب $-\dfrac1x+c$ بثابتة واحدة`), L(R`Contre-exemple : la fonction $F$ de l’énoncé, avec deux constantes différentes.`, R`Counter-example: the function $F$ in the question, with two different constants.`, R`مثال مضاد: الدالة $F$ في النص بثابتتين مختلفتين.`), 'interval')
          ], answer: 0,
          explanation: L(R`Pour $x\neq0$, $\left(-\frac1x\right)'=\frac{1}{x^2}$, quelle que soit la constante ajoutée. Sur $\mathbb R^*$, réunion de deux intervalles, on peut choisir une constante par intervalle.`, R`For $x\neq0$, $\left(-\frac1x\right)'=\frac{1}{x^2}$, whatever constant is added. On $\mathbb R^*$, a union of two intervals, one constant per interval may be chosen.`, R`من أجل $x\neq0$: $\left(-\frac1x\right)'=\frac{1}{x^2}$ مهما كانت الثابتة المضافة. وعلى $\mathbb R^*$، وهو اتحاد مجالين، يمكن اختيار ثابتة لكل مجال.`) },
        { id: 'p3-m2', difficulty: 3, skill: L('Deux primitives qui se rencontrent', 'Two antiderivatives that meet', 'دالتان أصليتان تلتقيان'),
          stem: L(R`$f$ est continue sur l’intervalle $I$, $1\in I$. $F$ et $G$ sont deux primitives de $f$ sur $I$ avec $F(1)=G(1)$. Que peut-on conclure ?`, R`$f$ is continuous on the interval $I$, $1\in I$. $F$ and $G$ are two antiderivatives of $f$ on $I$ with $F(1)=G(1)$. What can you conclude?`, R`$f$ متصلة على المجال $I$ و$1\in I$. $F$ و$G$ دالتان أصليتان لـ $f$ على $I$ مع $F(1)=G(1)$. ماذا تستنتج؟`),
          options: [
            ok(L(R`$F=G$ sur tout $I$`, R`$F=G$ on all of $I$`, R`$F=G$ على $I$ كله`)),
            no(L(R`$F$ et $G$ ne sont égales qu’au point $1$`, R`$F$ and $G$ are only equal at the point $1$`, R`$F$ و$G$ متساويتان في النقطة $1$ فقط`), L(R`$G-F$ est constante sur $I$ ; elle vaut $0$ en $1$, donc $0$ partout.`, R`$G-F$ is constant on $I$; it is $0$ at $1$, hence $0$ everywhere.`, R`$G-F$ ثابتة على $I$؛ تساوي $0$ في $1$ إذن $0$ في كل مكان.`), 'missing-constant'),
            no(L(R`$G-F=f(1)$`, R`$G-F=f(1)$`, R`$G-F=f(1)$`), L(R`La constante $G-F$ se lit sur les valeurs de $F$ et $G$, pas sur $f$ : ici elle vaut $G(1)-F(1)=0$.`, R`The constant $G-F$ is read from the values of $F$ and $G$, not from $f$: here it is $G(1)-F(1)=0$.`, R`الثابتة $G-F$ تقرأ من قيم $F$ و$G$ وليس من $f$: هنا تساوي $G(1)-F(1)=0$.`), 'definition'),
            no(L(R`Rien : deux primitives sont indépendantes`, R`Nothing: two antiderivatives are unrelated`, R`لا شيء: الدالتان الأصليتان مستقلتان`), L(R`Sur un intervalle, deux primitives diffèrent d’une constante : elles sont très liées.`, R`On an interval, two antiderivatives differ by a constant: they are closely linked.`, R`على مجال، تختلف دالتان أصليتان بثابتة: فهما مرتبطتان بقوة.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`$G=F+c$ sur l’intervalle $I$. En $1$ : $G(1)=F(1)+c$, donc $c=0$ et $G=F$. C’est l’unicité de la primitive prenant une valeur donnée en un point.`, R`$G=F+c$ on the interval $I$. At $1$: $G(1)=F(1)+c$, so $c=0$ and $G=F$. This is the uniqueness of the antiderivative taking a given value at a point.`, R`$G=F+c$ على المجال $I$. في $1$: $G(1)=F(1)+c$ إذن $c=0$ و$G=F$. هذه هي وحدانية الدالة الأصلية التي تأخذ قيمة معطاة في نقطة.`) }
      ]
    }
  };

  /* ───────── p4 · Condition initiale ───────── */
  S.concepts.p4 = {
    sci: L(
R`<p><strong>Théorème.</strong> Soit $f$ une fonction qui admet des primitives sur l’intervalle $I$ (par exemple continue). Pour tout $x_0\in I$ et tout $y_0\in\mathbb R$, il existe une <strong>unique</strong> primitive $F_0$ de $f$ sur $I$ telle que $F_0(x_0)=y_0$.</p>
<p><strong>Pourquoi.</strong> Les primitives sont les $F+c$. La condition $F(x_0)+c=y_0$ donne une seule valeur : $c=y_0-F(x_0)$.</p>
<p><strong>Méthode.</strong></p>
<ol><li>Trouver <em>une</em> primitive $F$ de $f$.</li><li>Écrire toutes les primitives : $F(x)+c$.</li><li>Traduire la condition : $F(x_0)+c=y_0$.</li><li>Résoudre en $c$, puis écrire $F_0$.</li></ol>
<p><strong>Exemple (poster §07).</strong> Primitive de $f(x)=3x^2-2x+1$ telle que $F(1)=2$ : $F(x)=x^3-x^2+x+c$, $F(1)=1+c=2$, donc $c=1$ et $F(x)=x^3-x^2+x+1$.</p>
<p><strong>Piège.</strong> $c$ n’est pas $y_0$ : c’est $y_0-F(x_0)$. Les deux ne coïncident que si $F(x_0)=0$.</p>`,
R`<p><strong>Theorem.</strong> Let $f$ be a function with antiderivatives on the interval $I$ (for instance continuous). For every $x_0\in I$ and every $y_0\in\mathbb R$, there is a <strong>unique</strong> antiderivative $F_0$ of $f$ on $I$ with $F_0(x_0)=y_0$.</p>
<p><strong>Why.</strong> The antiderivatives are the $F+c$. The condition $F(x_0)+c=y_0$ gives a single value: $c=y_0-F(x_0)$.</p>
<p><strong>Method.</strong></p>
<ol><li>Find <em>one</em> antiderivative $F$ of $f$.</li><li>Write them all: $F(x)+c$.</li><li>Translate the condition: $F(x_0)+c=y_0$.</li><li>Solve for $c$, then write $F_0$.</li></ol>
<p><strong>Example (poster §07).</strong> Antiderivative of $f(x)=3x^2-2x+1$ with $F(1)=2$: $F(x)=x^3-x^2+x+c$, $F(1)=1+c=2$, so $c=1$ and $F(x)=x^3-x^2+x+1$.</p>
<p><strong>Trap.</strong> $c$ is not $y_0$: it is $y_0-F(x_0)$. The two only coincide if $F(x_0)=0$.</p>`,
R`<p><strong>مبرهنة.</strong> لتكن $f$ دالة تقبل دوالا أصلية على المجال $I$ (مثلا متصلة). لكل $x_0\in I$ ولكل $y_0\in\mathbb R$ توجد دالة أصلية <strong>وحيدة</strong> $F_0$ لـ $f$ على $I$ بحيث $F_0(x_0)=y_0$.</p>
<p><strong>لماذا.</strong> الدوال الأصلية هي $F+c$. والشرط $F(x_0)+c=y_0$ يعطي قيمة واحدة: $c=y_0-F(x_0)$.</p>
<p><strong>الطريقة.</strong></p>
<ol><li>إيجاد دالة أصلية <em>واحدة</em> $F$ لـ $f$.</li><li>كتابة جميع الدوال الأصلية: $F(x)+c$.</li><li>ترجمة الشرط: $F(x_0)+c=y_0$.</li><li>حل المعادلة في $c$ ثم كتابة $F_0$.</li></ol>
<p><strong>مثال (الملصق §07).</strong> دالة أصلية لـ $f(x)=3x^2-2x+1$ بحيث $F(1)=2$: $F(x)=x^3-x^2+x+c$ و$F(1)=1+c=2$ إذن $c=1$ و$F(x)=x^3-x^2+x+1$.</p>
<p><strong>فخ.</strong> $c$ ليست $y_0$: بل $y_0-F(x_0)$. ولا تتطابقان إلا إذا كان $F(x_0)=0$.</p>`),
    child: L(
R`<p>Toutes les primitives, ce sont toutes les voitures qui roulent à la même vitesse, chacune partie d’un endroit différent.</p>
<p>La condition initiale, c’est une photo : « à 10 h, la voiture était au kilomètre 2 ». Une seule voiture correspond à cette photo.</p>
<p>Pour la trouver, tu prends n’importe quelle voiture, tu regardes où elle était à 10 h, et tu la décales du bon nombre de kilomètres.</p>`,
R`<p>All the antiderivatives are all the cars driving at the same speed, each one starting from a different place.</p>
<p>The initial condition is a photo: “at 10 am the car was at kilometre 2”. Only one car matches the photo.</p>
<p>To find it, take any car, see where it was at 10 am, and shift it by the right number of kilometres.</p>`,
R`<p>جميع الدوال الأصلية هي جميع السيارات التي تسير بنفس السرعة، كل واحدة انطلقت من مكان مختلف.</p>
<p>الشرط البدئي صورة: «على الساعة 10 كانت السيارة عند الكيلومتر 2». سيارة واحدة فقط توافق الصورة.</p>
<p>لإيجادها، خذ أي سيارة وانظر أين كانت على الساعة 10، ثم أزحها بالعدد المناسب من الكيلومترات.</p>`),
    stages: {
      understand: [
        { id: 'p4-u1', difficulty: 1, skill: L('Existence et unicité', 'Existence and uniqueness', 'الوجود والوحدانية'),
          stem: L(R`$f$ est continue sur l’intervalle $I$, $x_0\in I$, $y_0\in\mathbb R$. Combien de primitives $F$ de $f$ sur $I$ vérifient $F(x_0)=y_0$ ?`, R`$f$ is continuous on the interval $I$, $x_0\in I$, $y_0\in\mathbb R$. How many antiderivatives $F$ of $f$ on $I$ satisfy $F(x_0)=y_0$?`, R`$f$ متصلة على المجال $I$ و$x_0\in I$ و$y_0\in\mathbb R$. كم دالة أصلية $F$ لـ $f$ على $I$ تحقق $F(x_0)=y_0$؟`),
          options: [
            ok(L(R`Exactement une`, R`Exactly one`, R`واحدة بالضبط`)),
            no(L(R`Aucune en général`, R`None in general`, R`ولا واحدة عموما`), L(R`On peut toujours ajuster $c$ : $c=y_0-F(x_0)$ existe toujours.`, R`$c$ can always be adjusted: $c=y_0-F(x_0)$ always exists.`, R`يمكن دائما تعديل $c$: $c=y_0-F(x_0)$ موجودة دائما.`), 'existence'),
            no(L(R`Une infinité`, R`Infinitely many`, R`ما لا نهاية`), L(R`La condition fixe la constante : une seule valeur de $c$ convient.`, R`The condition fixes the constant: only one value of $c$ works.`, R`الشرط يحدد الثابتة: قيمة واحدة لـ $c$ تصلح.`), 'missing-constant'),
            no(L(R`Cela dépend de la valeur de $y_0$`, R`It depends on the value of $y_0$`, R`ذلك يتعلق بقيمة $y_0$`), L(R`Pour tout $y_0$ réel, la même méthode donne une unique constante.`, R`For every real $y_0$, the same method gives a unique constant.`, R`لكل عدد حقيقي $y_0$ تعطي نفس الطريقة ثابتة وحيدة.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`Les primitives sont les $F+c$ et $F(x_0)+c=y_0$ impose $c=y_0-F(x_0)$ : une seule primitive.`, R`The antiderivatives are the $F+c$, and $F(x_0)+c=y_0$ forces $c=y_0-F(x_0)$: exactly one.`, R`الدوال الأصلية هي $F+c$ و$F(x_0)+c=y_0$ تفرض $c=y_0-F(x_0)$: دالة واحدة.`) },
        { id: 'p4-u2', difficulty: 1, skill: L('Fixer la constante', 'Fixing the constant', 'تحديد الثابتة'),
          stem: L(R`Quelle est la primitive $F$ de $f(x)=2x$ sur $\mathbb R$ telle que $F(0)=5$ ?`, R`What is the antiderivative $F$ of $f(x)=2x$ on $\mathbb R$ with $F(0)=5$?`, R`ما الدالة الأصلية $F$ لـ $f(x)=2x$ على $\mathbb R$ بحيث $F(0)=5$؟`),
          options: [
            ok(same(R`$F(x)=x^2+5$`)),
            no(same(R`$F(x)=x^2$`), L(R`C’est une primitive, mais $F(0)=0\neq5$ : la condition n’a pas été utilisée.`, R`It is an antiderivative, but $F(0)=0\neq5$: the condition was not used.`, R`إنها دالة أصلية لكن $F(0)=0\neq5$: لم يستعمل الشرط.`), 'missing-constant'),
            no(same(R`$F(x)=x^2-5$`), L(R`$F(0)=-5$ : erreur de signe en résolvant $0+c=5$.`, R`$F(0)=-5$: sign error when solving $0+c=5$.`, R`$F(0)=-5$: خطأ في الإشارة عند حل $0+c=5$.`), 'algebra'),
            no(same(R`$F(x)=5x^2$`), L(R`La constante s’ajoute, elle ne multiplie pas ; et ici $F(0)=0$.`, R`The constant is added, not multiplied; and here $F(0)=0$.`, R`الثابتة تضاف ولا تضرب؛ وهنا $F(0)=0$.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`$F(x)=x^2+c$ et $F(0)=c=5$ : $F(x)=x^2+5$.`, R`$F(x)=x^2+c$ and $F(0)=c=5$: $F(x)=x^2+5$.`, R`$F(x)=x^2+c$ و$F(0)=c=5$: $F(x)=x^2+5$.`) },
        { id: 'p4-u3', difficulty: 2, skill: L('La formule de la constante', 'The formula for the constant', 'صيغة الثابتة'),
          stem: L(R`$F$ est une primitive de $f$ sur $I$. Pour obtenir la primitive qui vaut $y_0$ en $x_0$, on ajoute à $F$ la constante :`, R`$F$ is an antiderivative of $f$ on $I$. To get the antiderivative equal to $y_0$ at $x_0$, add to $F$ the constant:`, R`$F$ دالة أصلية لـ $f$ على $I$. للحصول على الدالة الأصلية التي تساوي $y_0$ في $x_0$ نضيف إلى $F$ الثابتة:`),
          options: [
            ok(same(R`$c=y_0-F(x_0)$`)),
            no(same(R`$c=y_0$`), L(R`Seulement si $F(x_0)=0$. En général $F(x_0)+y_0\neq y_0$.`, R`Only if $F(x_0)=0$. In general $F(x_0)+y_0\neq y_0$.`, R`فقط إذا كان $F(x_0)=0$. وعموما $F(x_0)+y_0\neq y_0$.`), 'missing-constant'),
            no(same(R`$c=F(x_0)-y_0$`), L(R`Signe inversé : $F(x_0)+F(x_0)-y_0=2F(x_0)-y_0$.`, R`Sign reversed: $F(x_0)+F(x_0)-y_0=2F(x_0)-y_0$.`, R`الإشارة معكوسة: $F(x_0)+F(x_0)-y_0=2F(x_0)-y_0$.`), 'algebra'),
            no(same(R`$c=\dfrac{y_0}{F(x_0)}$`), L(R`On ajoute une constante, on ne multiplie pas $F$.`, R`A constant is added; $F$ is not multiplied.`, R`نضيف ثابتة ولا نضرب $F$.`), 'missing-constant')
          ], answer: 0,
          explanation: L(R`On veut $F(x_0)+c=y_0$, donc $c=y_0-F(x_0)$.`, R`We want $F(x_0)+c=y_0$, so $c=y_0-F(x_0)$.`, R`نريد $F(x_0)+c=y_0$ إذن $c=y_0-F(x_0)$.`) }
      ],
      apply: [
        { id: 'p4-a1', difficulty: 2, skill: L('Exemple du poster', 'The poster’s example', 'مثال الملصق'),
          stem: L(R`Quelle est la primitive $F$ de $f(x)=3x^2-2x+1$ sur $\mathbb R$ telle que $F(1)=2$ ?`, R`What is the antiderivative $F$ of $f(x)=3x^2-2x+1$ on $\mathbb R$ with $F(1)=2$?`, R`ما الدالة الأصلية $F$ لـ $f(x)=3x^2-2x+1$ على $\mathbb R$ بحيث $F(1)=2$؟`),
          options: [
            ok(same(R`$F(x)=x^3-x^2+x+1$`)),
            no(same(R`$F(x)=x^3-x^2+x+2$`), L(R`On a pris $c=y_0=2$ ; or $F(1)=1+c$, donc $c=1$.`, R`$c=y_0=2$ was taken; but $F(1)=1+c$, so $c=1$.`, R`أخذت $c=y_0=2$؛ لكن $F(1)=1+c$ إذن $c=1$.`), 'missing-constant'),
            no(same(R`$F(x)=x^3-x^2+x$`), L(R`C’est une primitive, mais $F(1)=1\neq2$.`, R`It is an antiderivative, but $F(1)=1\neq2$.`, R`إنها دالة أصلية لكن $F(1)=1\neq2$.`), 'missing-constant'),
            no(same(R`$F(x)=x^3-x^2+x-1$`), L(R`$F(1)=0$ : erreur de signe en résolvant $1+c=2$.`, R`$F(1)=0$: sign error when solving $1+c=2$.`, R`$F(1)=0$: خطأ في الإشارة عند حل $1+c=2$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(x)=x^3-x^2+x+c$ ; $F(1)=1-1+1+c=1+c=2$, donc $c=1$.`, R`$F(x)=x^3-x^2+x+c$; $F(1)=1-1+1+c=1+c=2$, so $c=1$.`, R`$F(x)=x^3-x^2+x+c$؛ $F(1)=1-1+1+c=1+c=2$ إذن $c=1$.`) },
        { id: 'p4-a2', difficulty: 2, skill: L('Avec une exponentielle', 'With an exponential', 'مع دالة أسية'),
          stem: L(R`Quelle est la primitive $F$ de $f(x)=e^{2x}$ sur $\mathbb R$ telle que $F(0)=1$ ?`, R`What is the antiderivative $F$ of $f(x)=e^{2x}$ on $\mathbb R$ with $F(0)=1$?`, R`ما الدالة الأصلية $F$ لـ $f(x)=e^{2x}$ على $\mathbb R$ بحيث $F(0)=1$؟`),
          options: [
            ok(same(R`$F(x)=\dfrac{e^{2x}+1}{2}$`)),
            no(same(R`$F(x)=e^{2x}$`), L(R`$F(0)=1$ est vrai, mais $F'(x)=2e^{2x}\neq e^{2x}$ : il manque le facteur $\frac12$.`, R`$F(0)=1$ holds, but $F'(x)=2e^{2x}\neq e^{2x}$: the factor $\frac12$ is missing.`, R`$F(0)=1$ صحيح لكن $F'(x)=2e^{2x}\neq e^{2x}$: ينقص المعامل $\frac12$.`), 'chain-factor'),
            no(same(R`$F(x)=\dfrac{e^{2x}}{2}+1$`), L(R`$F(0)=\frac12+1=\frac32$ : on a pris $c=y_0$.`, R`$F(0)=\frac12+1=\frac32$: $c=y_0$ was taken.`, R`$F(0)=\frac12+1=\frac32$: أخذت $c=y_0$.`), 'missing-constant'),
            no(same(R`$F(x)=2e^{2x}-1$`), L(R`On a dérivé $e^{2x}$ au lieu de le primitiver.`, R`$e^{2x}$ was differentiated instead of antidifferentiated.`, R`اشتققت $e^{2x}$ بدل البحث عن دالة أصلية لها.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`Primitives : $\frac12e^{2x}+c$. $F(0)=\frac12+c=1$ donne $c=\frac12$, soit $F(x)=\frac{e^{2x}+1}{2}$.`, R`Antiderivatives: $\frac12e^{2x}+c$. $F(0)=\frac12+c=1$ gives $c=\frac12$, i.e. $F(x)=\frac{e^{2x}+1}{2}$.`, R`الدوال الأصلية: $\frac12e^{2x}+c$. $F(0)=\frac12+c=1$ تعطي $c=\frac12$ أي $F(x)=\frac{e^{2x}+1}{2}$.`) }
      ],
      mastery: [
        { id: 'p4-m1', difficulty: 3, skill: L('Condition en un point non nul', 'Condition at a non-zero point', 'شرط في نقطة غير منعدمة'),
          stem: L(R`Quelle est la primitive $F$ de $f(x)=\dfrac1x$ sur $]0,+\infty[$ telle que $F(e)=0$ ?`, R`What is the antiderivative $F$ of $f(x)=\dfrac1x$ on $]0,+\infty[$ with $F(e)=0$?`, R`ما الدالة الأصلية $F$ لـ $f(x)=\dfrac1x$ على $]0,+\infty[$ بحيث $F(e)=0$؟`),
          options: [
            ok(same(R`$F(x)=\ln x-1$`)),
            no(same(R`$F(x)=\ln x$`), L(R`$\ln e=1\neq0$ : il faut retrancher $1$.`, R`$\ln e=1\neq0$: you must subtract $1$.`, R`$\ln e=1\neq0$: يجب طرح $1$.`), 'missing-constant'),
            no(same(R`$F(x)=\ln x+1$`), L(R`$F(e)=2$ : erreur de signe en résolvant $1+c=0$.`, R`$F(e)=2$: sign error when solving $1+c=0$.`, R`$F(e)=2$: خطأ في الإشارة عند حل $1+c=0$.`), 'algebra'),
            no(same(R`$F(x)=\ln x-e$`), L(R`La condition porte sur $F(e)=\ln e+c=1+c$ ; on a confondu $x_0=e$ et $F(x_0)=1$.`, R`The condition is $F(e)=\ln e+c=1+c$; $x_0=e$ was confused with $F(x_0)=1$.`, R`الشرط هو $F(e)=\ln e+c=1+c$؛ خلطت بين $x_0=e$ و$F(x_0)=1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(x)=\ln x+c$ ; $F(e)=1+c=0$ donne $c=-1$.`, R`$F(x)=\ln x+c$; $F(e)=1+c=0$ gives $c=-1$.`, R`$F(x)=\ln x+c$؛ $F(e)=1+c=0$ تعطي $c=-1$.`) },
        { id: 'p4-m2', difficulty: 3, skill: L('Avec une fonction trigonométrique', 'With a trigonometric function', 'مع دالة مثلثية'),
          stem: L(R`Quelle est la primitive $F$ de $f(x)=\cos x$ sur $\mathbb R$ telle que $F\!\left(\dfrac\pi2\right)=3$ ?`, R`What is the antiderivative $F$ of $f(x)=\cos x$ on $\mathbb R$ with $F\!\left(\dfrac\pi2\right)=3$?`, R`ما الدالة الأصلية $F$ لـ $f(x)=\cos x$ على $\mathbb R$ بحيث $F\!\left(\dfrac\pi2\right)=3$؟`),
          options: [
            ok(same(R`$F(x)=\sin x+2$`)),
            no(same(R`$F(x)=\sin x+3$`), L(R`$F\!\left(\frac\pi2\right)=1+3=4$ : on a pris $c=y_0$.`, R`$F\!\left(\frac\pi2\right)=1+3=4$: $c=y_0$ was taken.`, R`$F\!\left(\frac\pi2\right)=1+3=4$: أخذت $c=y_0$.`), 'missing-constant'),
            no(same(R`$F(x)=-\sin x+4$`), L(R`$(-\sin x)'=-\cos x$ : ce n’est pas une primitive de $\cos x$.`, R`$(-\sin x)'=-\cos x$: it is not an antiderivative of $\cos x$.`, R`$(-\sin x)'=-\cos x$: ليست دالة أصلية لـ $\cos x$.`), 'trig-sign'),
            no(same(R`$F(x)=\sin x+3-\dfrac\pi2$`), L(R`On a retranché $x_0$ au lieu de $F(x_0)=\sin\frac\pi2=1$.`, R`$x_0$ was subtracted instead of $F(x_0)=\sin\frac\pi2=1$.`, R`طرحت $x_0$ بدل $F(x_0)=\sin\frac\pi2=1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(x)=\sin x+c$ ; $F\!\left(\frac\pi2\right)=1+c=3$ donne $c=2$.`, R`$F(x)=\sin x+c$; $F\!\left(\frac\pi2\right)=1+c=3$ gives $c=2$.`, R`$F(x)=\sin x+c$؛ $F\!\left(\frac\pi2\right)=1+c=3$ تعطي $c=2$.`) }
      ]
    }
  };
})(window.SUITES);
