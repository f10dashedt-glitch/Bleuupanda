/* Les primitives · concepts p5–p8: linearity, powers and roots, logarithm and exponentials, trigonometry and arctan.
   Pre-authored; every antiderivative is rechecked by primitives/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── p5 · Linéarité ───────── */
  S.concepts.p5 = {
    sci: L(
R`<p><strong>Propriété.</strong> Si $F$ et $G$ sont des primitives de $f$ et $g$ sur $I$, et $\alpha\in\mathbb R$ :</p>
<ul><li>$F+G$ est une primitive de $f+g$ ;</li><li>$\alpha F$ est une primitive de $\alpha f$.</li></ul>
<p><strong>Preuve.</strong> C’est la linéarité de la dérivation : $(F+G)'=F'+G'=f+g$ et $(\alpha F)'=\alpha F'=\alpha f$.</p>
<p><strong>En pratique.</strong> On découpe une somme en morceaux, on sort les constantes multiplicatives, on primitive chaque morceau avec le tableau, puis on rassemble. Exemple : une primitive de $5x^4-3$ est $x^5-3x$.</p>
<p><strong>Attention : pas de règle produit ni quotient.</strong> En général, une primitive de $fg$ n’est <strong>pas</strong> $FG$, car $(FG)'=fG+Fg$. Par exemple, avec $f=g=x$ : $FG=\frac{x^4}{4}$, dont la dérivée est $x^3$, pas $x^2$. De même, une primitive de $\frac1f$ n’est ni $\frac1F$ ni $\ln F$.</p>
<p>Devant un produit ou un quotient, on <strong>transforme</strong> l’expression (développer, simplifier) ou on <strong>reconnaît une forme composée</strong> (partie C).</p>`,
R`<p><strong>Property.</strong> If $F$ and $G$ are antiderivatives of $f$ and $g$ on $I$, and $\alpha\in\mathbb R$:</p>
<ul><li>$F+G$ is an antiderivative of $f+g$;</li><li>$\alpha F$ is an antiderivative of $\alpha f$.</li></ul>
<p><strong>Proof.</strong> It is the linearity of differentiation: $(F+G)'=F'+G'=f+g$ and $(\alpha F)'=\alpha F'=\alpha f$.</p>
<p><strong>In practice.</strong> Split a sum into pieces, take multiplicative constants out, antidifferentiate each piece with the table, then put them back together. Example: an antiderivative of $5x^4-3$ is $x^5-3x$.</p>
<p><strong>Careful: no product or quotient rule.</strong> In general an antiderivative of $fg$ is <strong>not</strong> $FG$, since $(FG)'=fG+Fg$. For instance, with $f=g=x$: $FG=\frac{x^4}{4}$, whose derivative is $x^3$, not $x^2$. Likewise an antiderivative of $\frac1f$ is neither $\frac1F$ nor $\ln F$.</p>
<p>Faced with a product or quotient, <strong>rewrite</strong> the expression (expand, simplify) or <strong>recognise a composite form</strong> (part C).</p>`,
R`<p><strong>خاصية.</strong> إذا كانت $F$ و$G$ دالتين أصليتين لـ $f$ و$g$ على $I$ و$\alpha\in\mathbb R$:</p>
<ul><li>$F+G$ دالة أصلية لـ $f+g$؛</li><li>$\alpha F$ دالة أصلية لـ $\alpha f$.</li></ul>
<p><strong>البرهان.</strong> إنها خطية الاشتقاق: $(F+G)'=F'+G'=f+g$ و$(\alpha F)'=\alpha F'=\alpha f$.</p>
<p><strong>عمليا.</strong> نقسم المجموع إلى أجزاء، ونخرج المعاملات الثابتة، ونبحث عن دالة أصلية لكل جزء بالجدول، ثم نجمع. مثال: دالة أصلية لـ $5x^4-3$ هي $x^5-3x$.</p>
<p><strong>انتباه: لا توجد قاعدة جداء ولا خارج.</strong> عموما دالة أصلية لـ $fg$ <strong>ليست</strong> $FG$ لأن $(FG)'=fG+Fg$. مثلا مع $f=g=x$: $FG=\frac{x^4}{4}$ ومشتقتها $x^3$ وليس $x^2$. وكذلك دالة أصلية لـ $\frac1f$ ليست $\frac1F$ ولا $\ln F$.</p>
<p>أمام جداء أو خارج <strong>نحول</strong> التعبير (ننشر، نبسط) أو <strong>نتعرف على شكل مركب</strong> (الجزء ج).</p>`),
    child: L(
R`<p>Primitiver une somme, c’est comme ranger un sac : tu sors chaque objet, tu le ranges à sa place (le tableau), puis tu remets tout ensemble.</p>
<p>Un nombre devant, comme le $5$ de $5x^4$, reste devant : il ne gêne pas.</p>
<p>Mais pour un produit, il n’y a pas de raccourci : deux choses collées ensemble ne se rangent pas séparément. Il faut d’abord les décoller (développer) ou reconnaître un modèle connu.</p>`,
R`<p>Antidifferentiating a sum is like unpacking a bag: take each item out, put it in its place (the table), then put everything back together.</p>
<p>A number in front, like the $5$ in $5x^4$, stays in front: it does no harm.</p>
<p>But for a product there is no shortcut: two things stuck together cannot be put away separately. You first have to unstick them (expand) or recognise a known pattern.</p>`,
R`<p>البحث عن دالة أصلية لمجموع يشبه ترتيب حقيبة: تخرج كل غرض وتضعه في مكانه (الجدول) ثم تجمع كل شيء.</p>
<p>العدد في المقدمة، مثل $5$ في $5x^4$، يبقى في المقدمة: لا يزعج.</p>
<p>لكن الجداء لا اختصار له: شيئان ملتصقان لا يرتبان منفصلين. يجب أولا فصلهما (النشر) أو التعرف على نموذج معروف.</p>`),
    stages: {
      understand: [
        { id: 'p5-u1', difficulty: 1, skill: L('La linéarité', 'Linearity', 'الخطية'),
          stem: L(R`$F$ et $G$ sont des primitives de $f$ et $g$ sur $I$, $\alpha\in\mathbb R$. Quelle affirmation est vraie ?`, R`$F$ and $G$ are antiderivatives of $f$ and $g$ on $I$, $\alpha\in\mathbb R$. Which statement is true?`, R`$F$ و$G$ دالتان أصليتان لـ $f$ و$g$ على $I$ و$\alpha\in\mathbb R$. أي العبارات صحيحة؟`),
          options: [
            ok(L(R`$F+G$ est une primitive de $f+g$ et $\alpha F$ une primitive de $\alpha f$`, R`$F+G$ is an antiderivative of $f+g$ and $\alpha F$ one of $\alpha f$`, R`$F+G$ دالة أصلية لـ $f+g$ و$\alpha F$ دالة أصلية لـ $\alpha f$`)),
            no(L(R`$FG$ est une primitive de $fg$`, R`$FG$ is an antiderivative of $fg$`, R`$FG$ دالة أصلية لـ $fg$`), L(R`$(FG)'=fG+Fg\neq fg$ en général : il n’y a pas de règle produit.`, R`$(FG)'=fG+Fg\neq fg$ in general: there is no product rule.`, R`$(FG)'=fG+Fg\neq fg$ عموما: لا توجد قاعدة جداء.`), 'product-rule'),
            no(L(R`$\dfrac FG$ est une primitive de $\dfrac fg$`, R`$\dfrac FG$ is an antiderivative of $\dfrac fg$`, R`$\dfrac FG$ دالة أصلية لـ $\dfrac fg$`), L(R`Il n’y a pas non plus de règle quotient pour les primitives.`, R`There is no quotient rule for antiderivatives either.`, R`ولا توجد كذلك قاعدة خارج للدوال الأصلية.`), 'product-rule'),
            no(L(R`$\alpha F$ est une primitive de $f$`, R`$\alpha F$ is an antiderivative of $f$`, R`$\alpha F$ دالة أصلية لـ $f$`), L(R`$(\alpha F)'=\alpha f$ : c’est une primitive de $\alpha f$, pas de $f$ (sauf si $\alpha=1$).`, R`$(\alpha F)'=\alpha f$: it is an antiderivative of $\alpha f$, not of $f$ (unless $\alpha=1$).`, R`$(\alpha F)'=\alpha f$: إنها دالة أصلية لـ $\alpha f$ وليس لـ $f$ (إلا إذا كان $\alpha=1$).`), 'definition')
          ], answer: 0,
          explanation: L(R`$(F+G)'=f+g$ et $(\alpha F)'=\alpha f$ : la primitivation est linéaire, mais ne respecte ni les produits ni les quotients.`, R`$(F+G)'=f+g$ and $(\alpha F)'=\alpha f$: antidifferentiation is linear, but respects neither products nor quotients.`, R`$(F+G)'=f+g$ و$(\alpha F)'=\alpha f$: البحث عن الدوال الأصلية خطي، لكنه لا يحترم الجداء ولا الخارج.`) },
        { id: 'p5-u2', difficulty: 1, skill: L('Somme et constante', 'Sum and constant', 'مجموع وثابتة'),
          stem: L(R`Une primitive de $f(x)=5x^4-3$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=5x^4-3$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=5x^4-3$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=x^5-3x$`)),
            no(same(R`$F(x)=5x^5-3x$`), L(R`$(5x^5)'=25x^4$ : il faut diviser par le nouvel exposant, $\frac{5x^5}{5}=x^5$.`, R`$(5x^5)'=25x^4$: divide by the new exponent, $\frac{5x^5}{5}=x^5$.`, R`$(5x^5)'=25x^4$: يجب القسمة على الأس الجديد، $\frac{5x^5}{5}=x^5$.`), 'power-rule'),
            no(same(R`$F(x)=20x^3$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=x^5-3$`), L(R`Une primitive de la constante $-3$ est $-3x$, pas $-3$ (dont la dérivée est $0$).`, R`An antiderivative of the constant $-3$ is $-3x$, not $-3$ (whose derivative is $0$).`, R`دالة أصلية للثابتة $-3$ هي $-3x$ وليس $-3$ (مشتقتها $0$).`), 'algebra')
          ], answer: 0,
          explanation: L(R`$5x^4$ a pour primitive $5\cdot\frac{x^5}{5}=x^5$ et $-3$ a pour primitive $-3x$ : $F(x)=x^5-3x$.`, R`$5x^4$ has antiderivative $5\cdot\frac{x^5}{5}=x^5$ and $-3$ has antiderivative $-3x$: $F(x)=x^5-3x$.`, R`دالة أصلية لـ $5x^4$ هي $5\cdot\frac{x^5}{5}=x^5$ ولـ $-3$ هي $-3x$: $F(x)=x^5-3x$.`) },
        { id: 'p5-u3', difficulty: 2, skill: L('Pas de règle produit', 'No product rule', 'لا قاعدة للجداء'),
          stem: L(R`Un élève écrit : « $x^2=x\cdot x$, donc une primitive de $x^2$ est $\dfrac{x^2}{2}\cdot\dfrac{x^2}{2}=\dfrac{x^4}{4}$ ». Que penser ?`, R`A student writes: “$x^2=x\cdot x$, so an antiderivative of $x^2$ is $\dfrac{x^2}{2}\cdot\dfrac{x^2}{2}=\dfrac{x^4}{4}$”. What do you think?`, R`كتب تلميذ: «$x^2=x\cdot x$ إذن دالة أصلية لـ $x^2$ هي $\dfrac{x^2}{2}\cdot\dfrac{x^2}{2}=\dfrac{x^4}{4}$». ما رأيك؟`),
          options: [
            ok(L(R`C’est faux : $\left(\dfrac{x^4}{4}\right)'=x^3$. Une primitive de $x^2$ est $\dfrac{x^3}{3}$`, R`It is wrong: $\left(\dfrac{x^4}{4}\right)'=x^3$. An antiderivative of $x^2$ is $\dfrac{x^3}{3}$`, R`خطأ: $\left(\dfrac{x^4}{4}\right)'=x^3$. دالة أصلية لـ $x^2$ هي $\dfrac{x^3}{3}$`)),
            no(L(R`C’est juste, par linéarité`, R`It is right, by linearity`, R`صحيح، بالخطية`), L(R`La linéarité concerne les sommes et les constantes, pas les produits.`, R`Linearity is about sums and constants, not products.`, R`الخطية تخص المجاميع والثوابت وليس الجداءات.`), 'product-rule'),
            no(L(R`C’est juste, car $\left(\dfrac{x^2}{2}\right)'=x$`, R`It is right, because $\left(\dfrac{x^2}{2}\right)'=x$`, R`صحيح، لأن $\left(\dfrac{x^2}{2}\right)'=x$`), L(R`Chaque facteur est juste, mais le produit des primitives n’est pas une primitive du produit.`, R`Each factor is right, but the product of the antiderivatives is not an antiderivative of the product.`, R`كل عامل صحيح، لكن جداء الدوال الأصلية ليس دالة أصلية للجداء.`), 'product-rule'),
            no(L(R`C’est faux : une primitive de $x^2$ est $2x$`, R`It is wrong: an antiderivative of $x^2$ is $2x$`, R`خطأ: دالة أصلية لـ $x^2$ هي $2x$`), L(R`$2x$ est la dérivée de $x^2$, pas une primitive.`, R`$2x$ is the derivative of $x^2$, not an antiderivative.`, R`$2x$ مشتقة $x^2$ وليست دالة أصلية لها.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`On vérifie en dérivant : $\left(\frac{x^4}{4}\right)'=x^3\neq x^2$. La bonne primitive vient du tableau : $\frac{x^3}{3}$.`, R`Check by differentiating: $\left(\frac{x^4}{4}\right)'=x^3\neq x^2$. The right one comes from the table: $\frac{x^3}{3}$.`, R`نتحقق بالاشتقاق: $\left(\frac{x^4}{4}\right)'=x^3\neq x^2$. والدالة الصحيحة من الجدول: $\frac{x^3}{3}$.`) }
      ],
      apply: [
        { id: 'p5-a1', difficulty: 2, skill: L('Combinaison de fonctions usuelles', 'Combining standard functions', 'تركيب دوال اعتيادية'),
          stem: L(R`Une primitive de $f(x)=3e^x-2\cos x+\dfrac1x$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=3e^x-2\cos x+\dfrac1x$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=3e^x-2\cos x+\dfrac1x$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=3e^x-2\sin x+\ln x$`)),
            no(same(R`$F(x)=3e^x+2\sin x+\ln x$`), L(R`Une primitive de $\cos x$ est $\sin x$ ; avec le $-2$ devant : $-2\sin x$.`, R`An antiderivative of $\cos x$ is $\sin x$; with the $-2$ in front: $-2\sin x$.`, R`دالة أصلية لـ $\cos x$ هي $\sin x$؛ ومع $-2$: $-2\sin x$.`), 'trig-sign'),
            no(same(R`$F(x)=3e^x+2\sin x-\dfrac{1}{x^2}$`), L(R`C’est la dérivée de $f$ : on a dérivé chaque terme.`, R`That is the derivative of $f$: each term was differentiated.`, R`هذه مشتقة $f$: اشتققت كل حد.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=e^{3x}-2\sin x+\ln x$`), L(R`$3e^x$ n’est pas $e^{3x}$ : le $3$ est un facteur constant, qui reste devant.`, R`$3e^x$ is not $e^{3x}$: the $3$ is a constant factor that stays in front.`, R`$3e^x$ ليست $e^{3x}$: العدد $3$ معامل ثابت يبقى في المقدمة.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Par linéarité : $3\cdot e^x$, $-2\cdot\sin x$ et $\ln x$ (car $x>0$). $F'(x)=3e^x-2\cos x+\frac1x$.`, R`By linearity: $3\cdot e^x$, $-2\cdot\sin x$ and $\ln x$ (since $x>0$). $F'(x)=3e^x-2\cos x+\frac1x$.`, R`بالخطية: $3\cdot e^x$ و$-2\cdot\sin x$ و$\ln x$ (لأن $x>0$). $F'(x)=3e^x-2\cos x+\frac1x$.`) },
        { id: 'p5-a2', difficulty: 2, skill: L('Développer d’abord', 'Expand first', 'النشر أولا'),
          stem: L(R`Une primitive de $f(x)=(x+1)^2$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=(x+1)^2$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=(x+1)^2$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac{x^3}{3}+x^2+x$`)),
            no(same(R`$F(x)=\dfrac{x^3}{3}+x$`), L(R`$(x+1)^2=x^2+2x+1$ : le double produit $2x$ a été oublié.`, R`$(x+1)^2=x^2+2x+1$: the cross term $2x$ was forgotten.`, R`$(x+1)^2=x^2+2x+1$: نسيت الجداء المضاعف $2x$.`), 'algebra'),
            no(same(R`$F(x)=2(x+1)$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\left(\dfrac{x^2}{2}+x\right)^2$`), L(R`On a élevé au carré une primitive de $x+1$ : pas de règle produit.`, R`An antiderivative of $x+1$ was squared: there is no product rule.`, R`ربعت دالة أصلية لـ $x+1$: لا توجد قاعدة جداء.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$f(x)=x^2+2x+1$, donc $F(x)=\frac{x^3}{3}+x^2+x$. (La forme $u'u^2$ donne aussi $\frac{(x+1)^3}{3}$, qui diffère de $F$ de la constante $\frac13$.)`, R`$f(x)=x^2+2x+1$, so $F(x)=\frac{x^3}{3}+x^2+x$. (The form $u'u^2$ also gives $\frac{(x+1)^3}{3}$, which differs from $F$ by the constant $\frac13$.)`, R`$f(x)=x^2+2x+1$ إذن $F(x)=\frac{x^3}{3}+x^2+x$. (والشكل $u'u^2$ يعطي أيضا $\frac{(x+1)^3}{3}$ التي تختلف عن $F$ بالثابتة $\frac13$.)`) }
      ],
      mastery: [
        { id: 'p5-m1', difficulty: 3, skill: L('Critiquer une règle produit', 'Criticising a product rule', 'نقد قاعدة جداء'),
          stem: L(R`Un élève affirme : « une primitive de $x\cos x$ est $\dfrac{x^2}{2}\sin x$ ». Que répondre ?`, R`A student claims: “an antiderivative of $x\cos x$ is $\dfrac{x^2}{2}\sin x$”. What do you answer?`, R`يقول تلميذ: «دالة أصلية لـ $x\cos x$ هي $\dfrac{x^2}{2}\sin x$». بماذا تجيب؟`),
          options: [
            ok(L(R`Faux : sa dérivée est $x\sin x+\dfrac{x^2}{2}\cos x\neq x\cos x$`, R`Wrong: its derivative is $x\sin x+\dfrac{x^2}{2}\cos x\neq x\cos x$`, R`خطأ: مشتقتها $x\sin x+\dfrac{x^2}{2}\cos x\neq x\cos x$`)),
            no(L(R`Juste, par linéarité`, R`Right, by linearity`, R`صحيح، بالخطية`), L(R`$x\cos x$ est un produit de deux fonctions de $x$ ; la linéarité ne s’applique pas.`, R`$x\cos x$ is a product of two functions of $x$; linearity does not apply.`, R`$x\cos x$ جداء دالتين لـ $x$؛ الخطية لا تطبق.`), 'product-rule'),
            no(L(R`Juste, à une constante près`, R`Right, up to a constant`, R`صحيح، بتقريب ثابتة`), L(R`La différence entre sa dérivée et $x\cos x$ n’est pas nulle : ce n’est pas un problème de constante.`, R`The difference between its derivative and $x\cos x$ is not zero: it is not a matter of a constant.`, R`الفرق بين مشتقتها و$x\cos x$ غير منعدم: ليست مسألة ثابتة.`), 'product-rule'),
            no(L(R`Faux : la bonne réponse est $-\dfrac{x^2}{2}\sin x$`, R`Wrong: the right answer is $-\dfrac{x^2}{2}\sin x$`, R`خطأ: الجواب الصحيح هو $-\dfrac{x^2}{2}\sin x$`), L(R`Changer le signe ne répare rien : c’est toujours un produit de primitives.`, R`Changing the sign fixes nothing: it is still a product of antiderivatives.`, R`تغيير الإشارة لا يصلح شيئا: إنه دائما جداء دوال أصلية.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$\left(\frac{x^2}{2}\sin x\right)'=x\sin x+\frac{x^2}{2}\cos x$. Le produit des primitives n’est pas une primitive du produit. (On peut vérifier que $x\sin x+\cos x$ convient : sa dérivée est $\sin x+x\cos x-\sin x=x\cos x$.)`, R`$\left(\frac{x^2}{2}\sin x\right)'=x\sin x+\frac{x^2}{2}\cos x$. The product of antiderivatives is not an antiderivative of the product. (One can check that $x\sin x+\cos x$ works: its derivative is $\sin x+x\cos x-\sin x=x\cos x$.)`, R`$\left(\frac{x^2}{2}\sin x\right)'=x\sin x+\frac{x^2}{2}\cos x$. جداء الدوال الأصلية ليس دالة أصلية للجداء. (ويمكن التحقق من أن $x\sin x+\cos x$ تصلح: مشتقتها $\sin x+x\cos x-\sin x=x\cos x$.)`) },
        { id: 'p5-m2', difficulty: 3, skill: L('Combinaison et condition', 'Combination and condition', 'تركيب وشرط'),
          stem: L(R`$F$ et $G$ sont des primitives de $f$ et $g$ sur $I$ ($0\in I$), avec $F(0)=1$ et $G(0)=2$. Quelle est la primitive $H$ de $3f-g$ sur $I$ telle que $H(0)=1$ ?`, R`$F$ and $G$ are antiderivatives of $f$ and $g$ on $I$ ($0\in I$), with $F(0)=1$ and $G(0)=2$. What is the antiderivative $H$ of $3f-g$ on $I$ with $H(0)=1$?`, R`$F$ و$G$ دالتان أصليتان لـ $f$ و$g$ على $I$ ($0\in I$) مع $F(0)=1$ و$G(0)=2$. ما الدالة الأصلية $H$ لـ $3f-g$ على $I$ بحيث $H(0)=1$؟`),
          options: [
            ok(same(R`$H=3F-G$`)),
            no(same(R`$H=3F-G+1$`), L(R`$3F(0)-G(0)=3-2=1$ : la condition est déjà satisfaite, la constante est $0$.`, R`$3F(0)-G(0)=3-2=1$: the condition is already met, the constant is $0$.`, R`$3F(0)-G(0)=3-2=1$: الشرط محقق أصلا والثابتة $0$.`), 'missing-constant'),
            no(same(R`$H=3F-G-1$`), L(R`$H(0)=1-1=0\neq1$ : erreur sur la constante.`, R`$H(0)=1-1=0\neq1$: wrong constant.`, R`$H(0)=1-1=0\neq1$: خطأ في الثابتة.`), 'algebra'),
            no(same(R`$H=F-G$`), L(R`Le facteur $3$ de $3f$ doit se retrouver devant $F$.`, R`The factor $3$ of $3f$ must appear in front of $F$.`, R`المعامل $3$ في $3f$ يجب أن يظهر أمام $F$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Les primitives de $3f-g$ sont $3F-G+c$. En $0$ : $3\times1-2+c=1+c=1$, donc $c=0$ et $H=3F-G$.`, R`The antiderivatives of $3f-g$ are $3F-G+c$. At $0$: $3\times1-2+c=1+c=1$, so $c=0$ and $H=3F-G$.`, R`الدوال الأصلية لـ $3f-g$ هي $3F-G+c$. في $0$: $3\times1-2+c=1+c=1$ إذن $c=0$ و$H=3F-G$.`) }
      ]
    }
  };

  /* ───────── p6 · Puissances, racines et x^r ───────── */
  S.concepts.p6 = {
    sci: L(
R`<p><strong>Tableau (poster §04).</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>primitives $F(x)$</th><th>intervalle</th></tr></thead><tbody>
<tr><td>$k$ (constante)</td><td>$kx+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$x^n$, $n\in\mathbb N$</td><td>$\dfrac{x^{n+1}}{n+1}+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$\dfrac{1}{x^n}$, $n\ge2$</td><td>$-\dfrac{1}{(n-1)x^{n-1}}+c$</td><td>$]-\infty,0[$ ou $]0,+\infty[$</td></tr>
<tr><td>$\sqrt x$</td><td>$\dfrac23x\sqrt x+c$</td><td>$]0,+\infty[$</td></tr>
<tr><td>$\sqrt[n]x$, $n\ge2$</td><td>$\dfrac{n}{n+1}\sqrt[n]{x^{n+1}}+c$</td><td>$]0,+\infty[$</td></tr>
<tr><td>$x^r$, $r\in\mathbb Q\setminus\{-1\}$</td><td>$\dfrac{x^{r+1}}{r+1}+c$</td><td>$]0,+\infty[$</td></tr>
</tbody></table></div>
<p><strong>Une seule règle à retenir.</strong> Toutes ces lignes sont la même : on <strong>ajoute 1 à l’exposant</strong> et on <strong>divise par le nouvel exposant</strong>. Il suffit d’écrire la fonction comme une puissance : $\frac{1}{x^3}=x^{-3}$, $\sqrt x=x^{1/2}$, $\sqrt[3]x=x^{1/3}$.</p>
<p><strong>Le cas $r=-1$.</strong> La formule diviserait par $r+1=0$ : elle ne s’applique pas à $x^{-1}=\frac1x$, dont la primitive est $\ln|x|$ (concept suivant).</p>
<p><strong>Vérification.</strong> $\left(\frac{x^{r+1}}{r+1}\right)'=\frac{(r+1)x^r}{r+1}=x^r$.</p>`,
R`<p><strong>Table (poster §04).</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>antiderivatives $F(x)$</th><th>interval</th></tr></thead><tbody>
<tr><td>$k$ (constant)</td><td>$kx+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$x^n$, $n\in\mathbb N$</td><td>$\dfrac{x^{n+1}}{n+1}+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$\dfrac{1}{x^n}$, $n\ge2$</td><td>$-\dfrac{1}{(n-1)x^{n-1}}+c$</td><td>$]-\infty,0[$ or $]0,+\infty[$</td></tr>
<tr><td>$\sqrt x$</td><td>$\dfrac23x\sqrt x+c$</td><td>$]0,+\infty[$</td></tr>
<tr><td>$\sqrt[n]x$, $n\ge2$</td><td>$\dfrac{n}{n+1}\sqrt[n]{x^{n+1}}+c$</td><td>$]0,+\infty[$</td></tr>
<tr><td>$x^r$, $r\in\mathbb Q\setminus\{-1\}$</td><td>$\dfrac{x^{r+1}}{r+1}+c$</td><td>$]0,+\infty[$</td></tr>
</tbody></table></div>
<p><strong>One rule to remember.</strong> All these lines are the same: <strong>add 1 to the exponent</strong> and <strong>divide by the new exponent</strong>. Just write the function as a power: $\frac{1}{x^3}=x^{-3}$, $\sqrt x=x^{1/2}$, $\sqrt[3]x=x^{1/3}$.</p>
<p><strong>The case $r=-1$.</strong> The formula would divide by $r+1=0$: it does not apply to $x^{-1}=\frac1x$, whose antiderivative is $\ln|x|$ (next concept).</p>
<p><strong>Check.</strong> $\left(\frac{x^{r+1}}{r+1}\right)'=\frac{(r+1)x^r}{r+1}=x^r$.</p>`,
R`<p><strong>جدول (الملصق §04).</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>الدوال الأصلية $F(x)$</th><th>المجال</th></tr></thead><tbody>
<tr><td>$k$ (ثابتة)</td><td>$kx+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$x^n$، $n\in\mathbb N$</td><td>$\dfrac{x^{n+1}}{n+1}+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$\dfrac{1}{x^n}$، $n\ge2$</td><td>$-\dfrac{1}{(n-1)x^{n-1}}+c$</td><td>$]-\infty,0[$ أو $]0,+\infty[$</td></tr>
<tr><td>$\sqrt x$</td><td>$\dfrac23x\sqrt x+c$</td><td>$]0,+\infty[$</td></tr>
<tr><td>$\sqrt[n]x$، $n\ge2$</td><td>$\dfrac{n}{n+1}\sqrt[n]{x^{n+1}}+c$</td><td>$]0,+\infty[$</td></tr>
<tr><td>$x^r$، $r\in\mathbb Q\setminus\{-1\}$</td><td>$\dfrac{x^{r+1}}{r+1}+c$</td><td>$]0,+\infty[$</td></tr>
</tbody></table></div>
<p><strong>قاعدة واحدة للحفظ.</strong> كل هذه الأسطر هي نفس القاعدة: <strong>نضيف 1 إلى الأس</strong> و<strong>نقسم على الأس الجديد</strong>. يكفي كتابة الدالة على شكل قوة: $\frac{1}{x^3}=x^{-3}$ و$\sqrt x=x^{1/2}$ و$\sqrt[3]x=x^{1/3}$.</p>
<p><strong>الحالة $r=-1$.</strong> الصيغة تقسم على $r+1=0$: لا تطبق على $x^{-1}=\frac1x$ التي دالتها الأصلية $\ln|x|$ (المفهوم الموالي).</p>
<p><strong>تحقق.</strong> $\left(\frac{x^{r+1}}{r+1}\right)'=\frac{(r+1)x^r}{r+1}=x^r$.</p>`),
    child: L(
R`<p>Dériver une puissance : l’exposant descend devant et diminue de 1. Primitiver, c’est rembobiner : l’exposant remonte de 1, et on divise par lui pour compenser.</p>
<p>Un truc : avant de primitiver, réécris tout en puissance de $x$. Une racine carrée, c’est $x^{1/2}$ ; un $\frac1{x^2}$, c’est $x^{-2}$.</p>
<p>Le seul piège : $\frac1x=x^{-1}$. Monter l’exposant donnerait $x^0$ divisé par $0$, impossible. Ce cas a sa propre réponse, le logarithme.</p>`,
R`<p>Differentiating a power: the exponent comes down in front and drops by 1. Antidifferentiating rewinds it: the exponent goes up by 1, and you divide by it to compensate.</p>
<p>A tip: before antidifferentiating, rewrite everything as a power of $x$. A square root is $x^{1/2}$; a $\frac1{x^2}$ is $x^{-2}$.</p>
<p>The only trap: $\frac1x=x^{-1}$. Raising the exponent would give $x^0$ divided by $0$, impossible. That case has its own answer, the logarithm.</p>`,
R`<p>اشتقاق قوة: ينزل الأس إلى المقدمة وينقص بـ 1. والبحث عن دالة أصلية إرجاع للشريط: يرتفع الأس بـ 1 ونقسم عليه للتعويض.</p>
<p>حيلة: قبل البحث عن دالة أصلية، اكتب كل شيء على شكل قوة لـ $x$. الجذر المربع هو $x^{1/2}$ و$\frac1{x^2}$ هو $x^{-2}$.</p>
<p>الفخ الوحيد: $\frac1x=x^{-1}$. رفع الأس يعطي $x^0$ مقسوما على $0$، وهذا مستحيل. لهذه الحالة جوابها الخاص: اللوغاريتم.</p>`),
    stages: {
      understand: [
        { id: 'p6-u1', difficulty: 1, skill: L('Primitive de $x^n$', 'Antiderivative of $x^n$', 'دالة أصلية لـ $x^n$'),
          stem: L(R`Une primitive de $x^n$ ($n\in\mathbb N$) sur $\mathbb R$ est :`, R`An antiderivative of $x^n$ ($n\in\mathbb N$) on $\mathbb R$ is:`, R`دالة أصلية لـ $x^n$ ($n\in\mathbb N$) على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$\dfrac{x^{n+1}}{n+1}$`)),
            no(same(R`$n\,x^{n-1}$`), L(R`C’est la dérivée de $x^n$.`, R`That is the derivative of $x^n$.`, R`هذه مشتقة $x^n$.`), 'derive-vs-primitive'),
            no(same(R`$\dfrac{x^{n+1}}{n}$`), L(R`On divise par le <em>nouvel</em> exposant $n+1$.`, R`Divide by the <em>new</em> exponent $n+1$.`, R`نقسم على الأس <em>الجديد</em> $n+1$.`), 'power-rule'),
            no(same(R`$x^{n+1}$`), L(R`$(x^{n+1})'=(n+1)x^n$ : il faut diviser par $n+1$.`, R`$(x^{n+1})'=(n+1)x^n$: you must divide by $n+1$.`, R`$(x^{n+1})'=(n+1)x^n$: يجب القسمة على $n+1$.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$\left(\frac{x^{n+1}}{n+1}\right)'=x^n$.`, R`$\left(\frac{x^{n+1}}{n+1}\right)'=x^n$.`, R`$\left(\frac{x^{n+1}}{n+1}\right)'=x^n$.`) },
        { id: 'p6-u2', difficulty: 1, skill: L('Puissance négative', 'Negative power', 'قوة سالبة'),
          stem: L(R`Une primitive de $f(x)=\dfrac{1}{x^3}$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=\dfrac{1}{x^3}$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{1}{x^3}$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=-\dfrac{1}{2x^2}$`)),
            no(same(R`$F(x)=\ln(x^3)$`), L(R`Le logarithme ne sert que pour $\frac1x$ (exposant $-1$). Ici l’exposant est $-3$.`, R`The logarithm is only for $\frac1x$ (exponent $-1$). Here the exponent is $-3$.`, R`اللوغاريتم خاص بـ $\frac1x$ (الأس $-1$). وهنا الأس $-3$.`), 'log-abs'),
            no(same(R`$F(x)=-\dfrac{3}{x^4}$`), L(R`C’est la dérivée de $\frac{1}{x^3}$ : l’exposant a baissé au lieu de monter.`, R`That is the derivative of $\frac{1}{x^3}$: the exponent went down instead of up.`, R`هذه مشتقة $\frac{1}{x^3}$: نزل الأس بدل أن يرتفع.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac{1}{2x^2}$`), L(R`$x^{-3}\to\frac{x^{-2}}{-2}$ : le signe moins vient de la division par $-2$.`, R`$x^{-3}\to\frac{x^{-2}}{-2}$: the minus sign comes from dividing by $-2$.`, R`$x^{-3}\to\frac{x^{-2}}{-2}$: الإشارة السالبة آتية من القسمة على $-2$.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$x^{-3}$ a pour primitive $\frac{x^{-2}}{-2}=-\frac{1}{2x^2}$. Contrôle : $\left(-\frac12x^{-2}\right)'=x^{-3}$.`, R`$x^{-3}$ has antiderivative $\frac{x^{-2}}{-2}=-\frac{1}{2x^2}$. Check: $\left(-\frac12x^{-2}\right)'=x^{-3}$.`, R`دالة أصلية لـ $x^{-3}$ هي $\frac{x^{-2}}{-2}=-\frac{1}{2x^2}$. تحقق: $\left(-\frac12x^{-2}\right)'=x^{-3}$.`) },
        { id: 'p6-u3', difficulty: 2, skill: L('Le cas $r=-1$', 'The case $r=-1$', 'الحالة $r=-1$'),
          stem: L(R`Pourquoi la formule $x^r\to\dfrac{x^{r+1}}{r+1}$ exclut-elle $r=-1$ ?`, R`Why does the formula $x^r\to\dfrac{x^{r+1}}{r+1}$ exclude $r=-1$?`, R`لماذا تستثني الصيغة $x^r\to\dfrac{x^{r+1}}{r+1}$ الحالة $r=-1$؟`),
          options: [
            ok(L(R`On diviserait par $r+1=0$ ; pour $\dfrac1x$, la primitive est $\ln|x|$`, R`It would divide by $r+1=0$; for $\dfrac1x$ the antiderivative is $\ln|x|$`, R`سنقسم على $r+1=0$؛ وبالنسبة لـ $\dfrac1x$ الدالة الأصلية هي $\ln|x|$`)),
            no(L(R`Parce que $\dfrac1x$ n’est pas continue sur $]0,+\infty[$`, R`Because $\dfrac1x$ is not continuous on $]0,+\infty[$`, R`لأن $\dfrac1x$ غير متصلة على $]0,+\infty[$`), L(R`Elle y est continue ; le problème est uniquement la division par zéro dans la formule.`, R`It is continuous there; the only problem is division by zero in the formula.`, R`إنها متصلة هناك؛ المشكل الوحيد هو القسمة على صفر في الصيغة.`), 'existence'),
            no(L(R`Parce que $\dfrac1x$ n’admet pas de primitive`, R`Because $\dfrac1x$ has no antiderivative`, R`لأن $\dfrac1x$ لا تقبل دالة أصلية`), L(R`Elle en admet : $\ln|x|$ sur chaque intervalle de $\mathbb R^*$.`, R`It does: $\ln|x|$ on each interval of $\mathbb R^*$.`, R`بل تقبل: $\ln|x|$ على كل مجال من $\mathbb R^*$.`), 'existence'),
            no(L(R`Par simple convention`, R`Just by convention`, R`مجرد اصطلاح`), L(R`Il y a une vraie raison : $\frac{x^0}{0}$ n’a pas de sens.`, R`There is a real reason: $\frac{x^0}{0}$ makes no sense.`, R`هناك سبب حقيقي: $\frac{x^0}{0}$ لا معنى له.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`Avec $r=-1$, la formule donnerait $\frac{x^0}{0}$. La primitive de $\frac1x$ n’est pas une puissance : c’est $\ln|x|$.`, R`With $r=-1$ the formula would give $\frac{x^0}{0}$. The antiderivative of $\frac1x$ is not a power: it is $\ln|x|$.`, R`مع $r=-1$ تعطي الصيغة $\frac{x^0}{0}$. والدالة الأصلية لـ $\frac1x$ ليست قوة: إنها $\ln|x|$.`) }
      ],
      apply: [
        { id: 'p6-a1', difficulty: 2, skill: L('Racine carrée', 'Square root', 'الجذر المربع'),
          stem: L(R`Une primitive de $f(x)=\sqrt x$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=\sqrt x$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\sqrt x$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac23\,x\sqrt x$`)),
            no(same(R`$F(x)=\dfrac{1}{2\sqrt x}$`), L(R`C’est la dérivée de $\sqrt x$.`, R`That is the derivative of $\sqrt x$.`, R`هذه مشتقة $\sqrt x$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac32\,x\sqrt x$`), L(R`On a multiplié par le nouvel exposant $\frac32$ au lieu de diviser.`, R`It was multiplied by the new exponent $\frac32$ instead of divided.`, R`ضربت في الأس الجديد $\frac32$ بدل القسمة عليه.`), 'power-rule'),
            no(same(R`$F(x)=x\sqrt x$`), L(R`$(x\sqrt x)'=\frac32\sqrt x$ : il manque le facteur $\frac23$.`, R`$(x\sqrt x)'=\frac32\sqrt x$: the factor $\frac23$ is missing.`, R`$(x\sqrt x)'=\frac32\sqrt x$: ينقص المعامل $\frac23$.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$\sqrt x=x^{1/2}\to\frac{x^{3/2}}{3/2}=\frac23x^{3/2}=\frac23x\sqrt x$.`, R`$\sqrt x=x^{1/2}\to\frac{x^{3/2}}{3/2}=\frac23x^{3/2}=\frac23x\sqrt x$.`, R`$\sqrt x=x^{1/2}\to\frac{x^{3/2}}{3/2}=\frac23x^{3/2}=\frac23x\sqrt x$.`) },
        { id: 'p6-a2', difficulty: 2, skill: L('Racine cubique', 'Cube root', 'الجذر المكعب'),
          stem: L(R`Une primitive de $f(x)=\sqrt[3]x$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=\sqrt[3]x$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\sqrt[3]x$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac34\sqrt[3]{x^4}$`)),
            no(same(R`$F(x)=\dfrac43\sqrt[3]{x^4}$`), L(R`On divise par le nouvel exposant $\frac43$, ce qui revient à multiplier par $\frac34$.`, R`Divide by the new exponent $\frac43$, i.e. multiply by $\frac34$.`, R`نقسم على الأس الجديد $\frac43$ أي نضرب في $\frac34$.`), 'power-rule'),
            no(same(R`$F(x)=\dfrac{1}{3\sqrt[3]{x^2}}$`), L(R`C’est la dérivée de $\sqrt[3]x$.`, R`That is the derivative of $\sqrt[3]x$.`, R`هذه مشتقة $\sqrt[3]x$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac34\sqrt[3]{x^3}$`), L(R`$\sqrt[3]{x^3}=x$ : l’exposant doit devenir $\frac13+1=\frac43$, donc $\sqrt[3]{x^4}$.`, R`$\sqrt[3]{x^3}=x$: the exponent must become $\frac13+1=\frac43$, hence $\sqrt[3]{x^4}$.`, R`$\sqrt[3]{x^3}=x$: يجب أن يصبح الأس $\frac13+1=\frac43$ أي $\sqrt[3]{x^4}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$x^{1/3}\to\frac{x^{4/3}}{4/3}=\frac34x^{4/3}=\frac34\sqrt[3]{x^4}$ (formule $\frac{n}{n+1}\sqrt[n]{x^{n+1}}$ avec $n=3$).`, R`$x^{1/3}\to\frac{x^{4/3}}{4/3}=\frac34x^{4/3}=\frac34\sqrt[3]{x^4}$ (formula $\frac{n}{n+1}\sqrt[n]{x^{n+1}}$ with $n=3$).`, R`$x^{1/3}\to\frac{x^{4/3}}{4/3}=\frac34x^{4/3}=\frac34\sqrt[3]{x^4}$ (الصيغة $\frac{n}{n+1}\sqrt[n]{x^{n+1}}$ مع $n=3$).`) }
      ],
      mastery: [
        { id: 'p6-m1', difficulty: 3, skill: L('Simplifier avant', 'Simplify first', 'التبسيط أولا'),
          stem: L(R`Une primitive de $f(x)=\dfrac{x^2+1}{x^2}$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=\dfrac{x^2+1}{x^2}$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{x^2+1}{x^2}$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=x-\dfrac1x$`)),
            no(same(R`$F(x)=\dfrac{\frac{x^3}{3}+x}{\frac{x^3}{3}}$`), L(R`Primitiver le numérateur et le dénominateur séparément n’a pas de sens : pas de règle quotient.`, R`Antidifferentiating the numerator and denominator separately makes no sense: there is no quotient rule.`, R`البحث عن دالة أصلية للبسط والمقام كل على حدة لا معنى له: لا قاعدة للخارج.`), 'product-rule'),
            no(same(R`$F(x)=x+\ln(x^2)$`), L(R`$\frac{1}{x^2}=x^{-2}$ n’est pas de la forme $\frac1x$ : pas de logarithme.`, R`$\frac{1}{x^2}=x^{-2}$ is not of the form $\frac1x$: no logarithm.`, R`$\frac{1}{x^2}=x^{-2}$ ليست على الشكل $\frac1x$: لا لوغاريتم.`), 'log-abs'),
            no(same(R`$F(x)=x+\dfrac1x$`), L(R`$x^{-2}\to\frac{x^{-1}}{-1}=-\frac1x$ : le signe est moins.`, R`$x^{-2}\to\frac{x^{-1}}{-1}=-\frac1x$: the sign is minus.`, R`$x^{-2}\to\frac{x^{-1}}{-1}=-\frac1x$: الإشارة سالبة.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$f(x)=1+\frac{1}{x^2}=1+x^{-2}$, donc $F(x)=x+\frac{x^{-1}}{-1}=x-\frac1x$.`, R`$f(x)=1+\frac{1}{x^2}=1+x^{-2}$, so $F(x)=x+\frac{x^{-1}}{-1}=x-\frac1x$.`, R`$f(x)=1+\frac{1}{x^2}=1+x^{-2}$ إذن $F(x)=x+\frac{x^{-1}}{-1}=x-\frac1x$.`) },
        { id: 'p6-m2', difficulty: 3, skill: L('Deux puissances rationnelles', 'Two rational powers', 'قوتان جذريتان'),
          stem: L(R`Une primitive de $f(x)=\dfrac{1}{\sqrt x}+x\sqrt x$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=\dfrac{1}{\sqrt x}+x\sqrt x$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{1}{\sqrt x}+x\sqrt x$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=2\sqrt x+\dfrac25x^2\sqrt x$`)),
            no(same(R`$F(x)=\dfrac{\sqrt x}{2}+\dfrac25x^2\sqrt x$`), L(R`$x^{-1/2}\to\frac{x^{1/2}}{1/2}=2\sqrt x$ : diviser par $\frac12$, c’est multiplier par $2$.`, R`$x^{-1/2}\to\frac{x^{1/2}}{1/2}=2\sqrt x$: dividing by $\frac12$ means multiplying by $2$.`, R`$x^{-1/2}\to\frac{x^{1/2}}{1/2}=2\sqrt x$: القسمة على $\frac12$ هي الضرب في $2$.`), 'power-rule'),
            no(same(R`$F(x)=2\sqrt x+\dfrac52x^2\sqrt x$`), L(R`$x^{3/2}\to\frac{x^{5/2}}{5/2}=\frac25x^{5/2}$, pas $\frac52$.`, R`$x^{3/2}\to\frac{x^{5/2}}{5/2}=\frac25x^{5/2}$, not $\frac52$.`, R`$x^{3/2}\to\frac{x^{5/2}}{5/2}=\frac25x^{5/2}$ وليس $\frac52$.`), 'power-rule'),
            no(same(R`$F(x)=-\dfrac{1}{2x\sqrt x}+\dfrac32\sqrt x$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$f=x^{-1/2}+x^{3/2}$ ; $F=\frac{x^{1/2}}{1/2}+\frac{x^{5/2}}{5/2}=2\sqrt x+\frac25x^{5/2}$, et $x^{5/2}=x^2\sqrt x$.`, R`$f=x^{-1/2}+x^{3/2}$; $F=\frac{x^{1/2}}{1/2}+\frac{x^{5/2}}{5/2}=2\sqrt x+\frac25x^{5/2}$, and $x^{5/2}=x^2\sqrt x$.`, R`$f=x^{-1/2}+x^{3/2}$؛ $F=\frac{x^{1/2}}{1/2}+\frac{x^{5/2}}{5/2}=2\sqrt x+\frac25x^{5/2}$ و$x^{5/2}=x^2\sqrt x$.`) }
      ]
    }
  };

  /* ───────── p7 · Logarithme et exponentielles ───────── */
  S.concepts.p7 = {
    sci: L(
R`<p><strong>Tableau (poster §04).</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>primitives $F(x)$</th><th>intervalle / condition</th></tr></thead><tbody>
<tr><td>$\dfrac1x$</td><td>$\ln|x|+c$</td><td>$]-\infty,0[$ ou $]0,+\infty[$</td></tr>
<tr><td>$e^x$</td><td>$e^x+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$e^{ax}$</td><td>$\dfrac1a\,e^{ax}+c$</td><td>$\mathbb R$, $a\neq0$</td></tr>
<tr><td>$a^x$</td><td>$\dfrac{a^x}{\ln a}+c$</td><td>$\mathbb R$, $a>0$, $a\neq1$</td></tr>
</tbody></table></div>
<p><strong>Pourquoi $\ln|x|$.</strong> Sur $]0,+\infty[$, $(\ln x)'=\frac1x$. Sur $]-\infty,0[$, $\ln x$ n’existe pas, mais $(\ln(-x))'=\frac{-1}{-x}=\frac1x$. Les deux cas s’écrivent $\ln|x|$, à prendre sur <strong>un</strong> des deux intervalles.</p>
<p><strong>Le facteur $\frac1a$.</strong> $(e^{ax})'=a\,e^{ax}$ : pour retrouver $e^{ax}$, on divise par $a$. Ce facteur est l’oubli le plus fréquent.</p>
<p><strong>$a^x$.</strong> $a^x=e^{x\ln a}$, de la forme $e^{kx}$ avec $k=\ln a$ : sa primitive est $\frac{1}{\ln a}a^x$ (il faut $\ln a\neq0$, d’où $a\neq1$).</p>`,
R`<p><strong>Table (poster §04).</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>antiderivatives $F(x)$</th><th>interval / condition</th></tr></thead><tbody>
<tr><td>$\dfrac1x$</td><td>$\ln|x|+c$</td><td>$]-\infty,0[$ or $]0,+\infty[$</td></tr>
<tr><td>$e^x$</td><td>$e^x+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$e^{ax}$</td><td>$\dfrac1a\,e^{ax}+c$</td><td>$\mathbb R$, $a\neq0$</td></tr>
<tr><td>$a^x$</td><td>$\dfrac{a^x}{\ln a}+c$</td><td>$\mathbb R$, $a>0$, $a\neq1$</td></tr>
</tbody></table></div>
<p><strong>Why $\ln|x|$.</strong> On $]0,+\infty[$, $(\ln x)'=\frac1x$. On $]-\infty,0[$, $\ln x$ does not exist, but $(\ln(-x))'=\frac{-1}{-x}=\frac1x$. Both cases are written $\ln|x|$, taken on <strong>one</strong> of the two intervals.</p>
<p><strong>The factor $\frac1a$.</strong> $(e^{ax})'=a\,e^{ax}$: to get back $e^{ax}$, divide by $a$. This factor is the most frequently forgotten.</p>
<p><strong>$a^x$.</strong> $a^x=e^{x\ln a}$, of the form $e^{kx}$ with $k=\ln a$: its antiderivative is $\frac{1}{\ln a}a^x$ (we need $\ln a\neq0$, hence $a\neq1$).</p>`,
R`<p><strong>جدول (الملصق §04).</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>الدوال الأصلية $F(x)$</th><th>المجال / الشرط</th></tr></thead><tbody>
<tr><td>$\dfrac1x$</td><td>$\ln|x|+c$</td><td>$]-\infty,0[$ أو $]0,+\infty[$</td></tr>
<tr><td>$e^x$</td><td>$e^x+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$e^{ax}$</td><td>$\dfrac1a\,e^{ax}+c$</td><td>$\mathbb R$، $a\neq0$</td></tr>
<tr><td>$a^x$</td><td>$\dfrac{a^x}{\ln a}+c$</td><td>$\mathbb R$، $a>0$، $a\neq1$</td></tr>
</tbody></table></div>
<p><strong>لماذا $\ln|x|$.</strong> على $]0,+\infty[$: $(\ln x)'=\frac1x$. وعلى $]-\infty,0[$ لا وجود لـ $\ln x$، لكن $(\ln(-x))'=\frac{-1}{-x}=\frac1x$. الحالتان تكتبان $\ln|x|$ على <strong>أحد</strong> المجالين.</p>
<p><strong>المعامل $\frac1a$.</strong> $(e^{ax})'=a\,e^{ax}$: لاسترجاع $e^{ax}$ نقسم على $a$. وهذا المعامل هو الأكثر نسيانا.</p>
<p><strong>$a^x$.</strong> $a^x=e^{x\ln a}$ على الشكل $e^{kx}$ مع $k=\ln a$: دالتها الأصلية $\frac{1}{\ln a}a^x$ (يلزم $\ln a\neq0$ أي $a\neq1$).</p>`),
    child: L(
R`<p>L’exponentielle est la fonction « paresseuse » : sa dérivée, c’est elle-même. Donc sa primitive aussi.</p>
<p>Mais $e^{3x}$ va trois fois plus vite : quand on la dérive, un $3$ sort devant. Pour primitiver, il faut annuler ce $3$ en divisant par $3$.</p>
<p>Et $\frac1x$, c’est le cas spécial des puissances : sa primitive est le logarithme, avec une valeur absolue pour que ça marche aussi quand $x$ est négatif.</p>`,
R`<p>The exponential is the “lazy” function: its derivative is itself. So its antiderivative is too.</p>
<p>But $e^{3x}$ goes three times faster: when you differentiate it, a $3$ pops out in front. To antidifferentiate, cancel that $3$ by dividing by $3$.</p>
<p>And $\frac1x$ is the special case of the powers: its antiderivative is the logarithm, with an absolute value so it also works when $x$ is negative.</p>`,
R`<p>الدالة الأسية «كسولة»: مشتقتها هي نفسها. إذن دالتها الأصلية أيضا.</p>
<p>لكن $e^{3x}$ أسرع بثلاث مرات: عند اشتقاقها يخرج $3$ إلى المقدمة. وللبحث عن دالة أصلية نلغي هذا $3$ بالقسمة عليه.</p>
<p>أما $\frac1x$ فهي الحالة الخاصة للقوى: دالتها الأصلية اللوغاريتم، مع قيمة مطلقة لكي يصلح الأمر أيضا عندما يكون $x$ سالبا.</p>`),
    stages: {
      understand: [
        { id: 'p7-u1', difficulty: 1, skill: L('$\\frac1x$ sur les négatifs', '$\\frac1x$ on the negatives', '$\\frac1x$ على السالبة'),
          stem: L(R`Une primitive de $f(x)=\dfrac1x$ sur $]-\infty,0[$ est :`, R`An antiderivative of $f(x)=\dfrac1x$ on $]-\infty,0[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac1x$ على $]-\infty,0[$ هي:`),
          options: [
            ok(same(R`$F(x)=\ln|x|=\ln(-x)$`)),
            no(same(R`$F(x)=\ln x$`), L(R`$\ln x$ n’est pas définie pour $x< 0$ : il faut la valeur absolue.`, R`$\ln x$ is not defined for $x< 0$: the absolute value is needed.`, R`$\ln x$ غير معرفة عندما $x< 0$: تلزم القيمة المطلقة.`), 'log-abs'),
            no(same(R`$F(x)=-\dfrac{1}{x^2}$`), L(R`C’est la dérivée de $\frac1x$.`, R`That is the derivative of $\frac1x$.`, R`هذه مشتقة $\frac1x$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\ln(x^2)$`), L(R`$(\ln(x^2))'=\frac{2x}{x^2}=\frac2x$ : il y a un facteur $2$ de trop.`, R`$(\ln(x^2))'=\frac{2x}{x^2}=\frac2x$: there is an extra factor $2$.`, R`$(\ln(x^2))'=\frac{2x}{x^2}=\frac2x$: هناك معامل $2$ زائد.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Pour $x< 0$ : $(\ln(-x))'=\frac{-1}{-x}=\frac1x$.`, R`For $x< 0$: $(\ln(-x))'=\frac{-1}{-x}=\frac1x$.`, R`من أجل $x< 0$: $(\ln(-x))'=\frac{-1}{-x}=\frac1x$.`) },
        { id: 'p7-u2', difficulty: 1, skill: L('Le facteur $\\frac1a$', 'The factor $\\frac1a$', 'المعامل $\\frac1a$'),
          stem: L(R`Une primitive de $f(x)=e^{3x}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=e^{3x}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=e^{3x}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac13e^{3x}$`)),
            no(same(R`$F(x)=e^{3x}$`), L(R`$(e^{3x})'=3e^{3x}$ : il faut diviser par $3$.`, R`$(e^{3x})'=3e^{3x}$: divide by $3$.`, R`$(e^{3x})'=3e^{3x}$: يجب القسمة على $3$.`), 'chain-factor'),
            no(same(R`$F(x)=3e^{3x}$`), L(R`C’est la dérivée de $e^{3x}$.`, R`That is the derivative of $e^{3x}$.`, R`هذه مشتقة $e^{3x}$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac{e^{3x+1}}{3x+1}$`), L(R`$e^{3x}$ n’est pas une puissance de $x$ : la règle $x^n$ ne s’applique pas à l’exposant.`, R`$e^{3x}$ is not a power of $x$: the $x^n$ rule does not apply to the exponent.`, R`$e^{3x}$ ليست قوة لـ $x$: قاعدة $x^n$ لا تطبق على الأس.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$\left(\frac13e^{3x}\right)'=\frac13\cdot3e^{3x}=e^{3x}$.`, R`$\left(\frac13e^{3x}\right)'=\frac13\cdot3e^{3x}=e^{3x}$.`, R`$\left(\frac13e^{3x}\right)'=\frac13\cdot3e^{3x}=e^{3x}$.`) },
        { id: 'p7-u3', difficulty: 2, skill: L('Primitive de $a^x$', 'Antiderivative of $a^x$', 'دالة أصلية لـ $a^x$'),
          stem: L(R`Une primitive de $f(x)=2^x$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=2^x$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=2^x$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac{2^x}{\ln2}$`)),
            no(same(R`$F(x)=2^x\ln2$`), L(R`C’est la dérivée de $2^x$ : on multiplie par $\ln2$ en dérivant, on divise en primitivant.`, R`That is the derivative of $2^x$: differentiating multiplies by $\ln2$, antidifferentiating divides.`, R`هذه مشتقة $2^x$: الاشتقاق يضرب في $\ln2$ والبحث عن دالة أصلية يقسم عليه.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac{2^{x+1}}{x+1}$`), L(R`La variable est dans l’exposant : ce n’est pas une puissance de $x$.`, R`The variable is in the exponent: this is not a power of $x$.`, R`المتغير في الأس: ليست قوة لـ $x$.`), 'power-rule'),
            no(same(R`$F(x)=x\,2^{x-1}$`), L(R`On a dérivé comme si $x$ était l’exposant fixe d’une puissance.`, R`It was differentiated as if $x$ were a fixed exponent of a power.`, R`اشتققت وكأن $x$ أس ثابت لقوة.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$2^x=e^{x\ln2}$, donc une primitive est $\frac{1}{\ln2}e^{x\ln2}=\frac{2^x}{\ln2}$.`, R`$2^x=e^{x\ln2}$, so an antiderivative is $\frac{1}{\ln2}e^{x\ln2}=\frac{2^x}{\ln2}$.`, R`$2^x=e^{x\ln2}$ إذن دالة أصلية هي $\frac{1}{\ln2}e^{x\ln2}=\frac{2^x}{\ln2}$.`) }
      ],
      apply: [
        { id: 'p7-a1', difficulty: 2, skill: L('Exponentielle décroissante', 'Decaying exponential', 'دالة أسية تناقصية'),
          stem: L(R`Une primitive de $f(x)=e^{-x}+\dfrac1x$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=e^{-x}+\dfrac1x$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=e^{-x}+\dfrac1x$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=-e^{-x}+\ln x$`)),
            no(same(R`$F(x)=e^{-x}+\ln x$`), L(R`Ici $a=-1$ : le facteur $\frac1a=-1$ change le signe.`, R`Here $a=-1$: the factor $\frac1a=-1$ changes the sign.`, R`هنا $a=-1$: المعامل $\frac1a=-1$ يغير الإشارة.`), 'chain-factor'),
            no(same(R`$F(x)=-e^{-x}-\dfrac{1}{x^2}$`), L(R`$-\frac{1}{x^2}$ est la dérivée de $\frac1x$, pas sa primitive.`, R`$-\frac{1}{x^2}$ is the derivative of $\frac1x$, not its antiderivative.`, R`$-\frac{1}{x^2}$ مشتقة $\frac1x$ وليست دالتها الأصلية.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=-e^{-x}+\ln(-x)$`), L(R`Sur $]0,+\infty[$, $-x< 0$ : $\ln(-x)$ n’y est pas définie. On prend $\ln x$.`, R`On $]0,+\infty[$, $-x< 0$: $\ln(-x)$ is not defined there. Use $\ln x$.`, R`على $]0,+\infty[$ لدينا $-x< 0$: $\ln(-x)$ غير معرفة. نأخذ $\ln x$.`), 'interval')
          ], answer: 0,
          explanation: L(R`$e^{-x}\to\frac{1}{-1}e^{-x}=-e^{-x}$ et $\frac1x\to\ln x$ sur $]0,+\infty[$. Contrôle : $F'(x)=e^{-x}+\frac1x$.`, R`$e^{-x}\to\frac{1}{-1}e^{-x}=-e^{-x}$ and $\frac1x\to\ln x$ on $]0,+\infty[$. Check: $F'(x)=e^{-x}+\frac1x$.`, R`$e^{-x}\to\frac{1}{-1}e^{-x}=-e^{-x}$ و$\frac1x\to\ln x$ على $]0,+\infty[$. تحقق: $F'(x)=e^{-x}+\frac1x$.`) },
        { id: 'p7-a2', difficulty: 2, skill: L('Condition sur $]-\\infty,0[$', 'Condition on $]-\\infty,0[$', 'شرط على $]-\\infty,0[$'),
          stem: L(R`Quelle est la primitive $F$ de $\dfrac1x$ sur $]-\infty,0[$ telle que $F(-1)=2$ ?`, R`What is the antiderivative $F$ of $\dfrac1x$ on $]-\infty,0[$ with $F(-1)=2$?`, R`ما الدالة الأصلية $F$ لـ $\dfrac1x$ على $]-\infty,0[$ بحيث $F(-1)=2$؟`),
          options: [
            ok(same(R`$F(x)=\ln(-x)+2$`)),
            no(same(R`$F(x)=\ln x+2$`), L(R`$\ln x$ n’existe pas pour $x< 0$.`, R`$\ln x$ does not exist for $x< 0$.`, R`$\ln x$ غير موجودة عندما $x< 0$.`), 'log-abs'),
            no(same(R`$F(x)=-\ln(-x)+2$`), L(R`$(-\ln(-x))'=-\frac1x$ : mauvais signe.`, R`$(-\ln(-x))'=-\frac1x$: wrong sign.`, R`$(-\ln(-x))'=-\frac1x$: إشارة خاطئة.`), 'log-abs'),
            no(same(R`$F(x)=\ln(-x)-2$`), L(R`$\ln1=0$, donc $F(-1)=c=2$, pas $-2$.`, R`$\ln1=0$, so $F(-1)=c=2$, not $-2$.`, R`$\ln1=0$ إذن $F(-1)=c=2$ وليس $-2$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(x)=\ln(-x)+c$ ; $F(-1)=\ln1+c=c=2$.`, R`$F(x)=\ln(-x)+c$; $F(-1)=\ln1+c=c=2$.`, R`$F(x)=\ln(-x)+c$؛ $F(-1)=\ln1+c=c=2$.`) }
      ],
      mastery: [
        { id: 'p7-m1', difficulty: 3, skill: L('Deux exponentielles', 'Two exponentials', 'دالتان أسيتان'),
          stem: L(R`Une primitive de $f(x)=e^{2x}+e^{-2x}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=e^{2x}+e^{-2x}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=e^{2x}+e^{-2x}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac{e^{2x}-e^{-2x}}{2}$`)),
            no(same(R`$F(x)=\dfrac{e^{2x}+e^{-2x}}{2}$`), L(R`Pour $e^{-2x}$, $a=-2$ : $\frac1a=-\frac12$, d’où un signe moins.`, R`For $e^{-2x}$, $a=-2$: $\frac1a=-\frac12$, hence a minus sign.`, R`بالنسبة لـ $e^{-2x}$: $a=-2$ و$\frac1a=-\frac12$ ومنه إشارة سالبة.`), 'chain-factor'),
            no(same(R`$F(x)=2e^{2x}-2e^{-2x}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=e^{2x}-e^{-2x}$`), L(R`Sa dérivée est $2e^{2x}+2e^{-2x}=2f$ : il manque le facteur $\frac12$.`, R`Its derivative is $2e^{2x}+2e^{-2x}=2f$: the factor $\frac12$ is missing.`, R`مشتقتها $2e^{2x}+2e^{-2x}=2f$: ينقص المعامل $\frac12$.`), 'chain-factor')
          ], answer: 0,
          explanation: L(R`$e^{2x}\to\frac12e^{2x}$ et $e^{-2x}\to-\frac12e^{-2x}$ : $F=\frac{e^{2x}-e^{-2x}}{2}$.`, R`$e^{2x}\to\frac12e^{2x}$ and $e^{-2x}\to-\frac12e^{-2x}$: $F=\frac{e^{2x}-e^{-2x}}{2}$.`, R`$e^{2x}\to\frac12e^{2x}$ و$e^{-2x}\to-\frac12e^{-2x}$: $F=\frac{e^{2x}-e^{-2x}}{2}$.`) },
        { id: 'p7-m2', difficulty: 3, skill: L('Regrouper en $a^x$', 'Grouping into $a^x$', 'التجميع على شكل $a^x$'),
          stem: L(R`Une primitive de $f(x)=3^x\,e^x$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=3^x\,e^x$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=3^x\,e^x$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac{(3e)^x}{1+\ln3}$`)),
            no(same(R`$F(x)=3^x\,e^x$`), L(R`Sa dérivée est $(\ln3+1)\,3^xe^x$ : il faut diviser par $1+\ln3$.`, R`Its derivative is $(\ln3+1)\,3^xe^x$: divide by $1+\ln3$.`, R`مشتقتها $(\ln3+1)\,3^xe^x$: يجب القسمة على $1+\ln3$.`), 'chain-factor'),
            no(same(R`$F(x)=\dfrac{3^x}{\ln3}\,e^x$`), L(R`On a primitivé un seul facteur et gardé l’autre : pas de règle produit.`, R`One factor was antidifferentiated and the other kept: there is no product rule.`, R`بحثت عن دالة أصلية لعامل واحد واحتفظت بالآخر: لا قاعدة للجداء.`), 'product-rule'),
            no(same(R`$F(x)=(3e)^x\ln(3e)$`), L(R`C’est la dérivée de $(3e)^x$.`, R`That is the derivative of $(3e)^x$.`, R`هذه مشتقة $(3e)^x$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$3^xe^x=(3e)^x$ avec $3e>0$, $3e\neq1$ : une primitive est $\frac{(3e)^x}{\ln(3e)}$ et $\ln(3e)=\ln3+1$.`, R`$3^xe^x=(3e)^x$ with $3e>0$, $3e\neq1$: an antiderivative is $\frac{(3e)^x}{\ln(3e)}$ and $\ln(3e)=\ln3+1$.`, R`$3^xe^x=(3e)^x$ مع $3e>0$ و$3e\neq1$: دالة أصلية هي $\frac{(3e)^x}{\ln(3e)}$ و$\ln(3e)=\ln3+1$.`) }
      ]
    }
  };

  /* ───────── p8 · Trigonométrie et arctan ───────── */
  S.concepts.p8 = {
    sci: L(
R`<p><strong>Tableau (poster §04).</strong> Pour $a\neq0$ :</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>primitives $F(x)$</th><th>intervalle</th></tr></thead><tbody>
<tr><td>$\sin(ax+b)$</td><td>$-\dfrac1a\cos(ax+b)+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$\cos(ax+b)$</td><td>$\dfrac1a\sin(ax+b)+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$1+\tan^2x=\dfrac{1}{\cos^2x}$</td><td>$\tan x+c$</td><td>$\left]-\frac\pi2+k\pi,\frac\pi2+k\pi\right[$</td></tr>
<tr><td>$\dfrac{1}{1+x^2}$</td><td>$\arctan x+c$</td><td>$\mathbb R$</td></tr>
</tbody></table></div>
<p><strong>Les signes.</strong> $(\cos)'=-\sin$, donc une primitive de $\sin$ est $-\cos$ ; $(\sin)'=\cos$, donc une primitive de $\cos$ est $\sin$. Moyen mnémotechnique : le signe moins accompagne toujours le passage de $\sin$ à $\cos$ dans ce sens-là.</p>
<p><strong>Le facteur $\frac1a$.</strong> Comme pour $e^{ax}$, dériver $\cos(ax+b)$ fait sortir un $a$ ; en primitivant on divise par $a$. La constante $b$ ne joue aucun rôle dans ce facteur.</p>
<p><strong>$\tan$ et $\arctan$.</strong> Ce sont les lignes « dérivée de $\tan$ » et « dérivée de $\arctan$ » lues à l’envers. Pour $\tan$, on se place sur un intervalle où $\cos x\neq0$.</p>`,
R`<p><strong>Table (poster §04).</strong> For $a\neq0$:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>antiderivatives $F(x)$</th><th>interval</th></tr></thead><tbody>
<tr><td>$\sin(ax+b)$</td><td>$-\dfrac1a\cos(ax+b)+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$\cos(ax+b)$</td><td>$\dfrac1a\sin(ax+b)+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$1+\tan^2x=\dfrac{1}{\cos^2x}$</td><td>$\tan x+c$</td><td>$\left]-\frac\pi2+k\pi,\frac\pi2+k\pi\right[$</td></tr>
<tr><td>$\dfrac{1}{1+x^2}$</td><td>$\arctan x+c$</td><td>$\mathbb R$</td></tr>
</tbody></table></div>
<p><strong>The signs.</strong> $(\cos)'=-\sin$, so an antiderivative of $\sin$ is $-\cos$; $(\sin)'=\cos$, so an antiderivative of $\cos$ is $\sin$. Memory aid: the minus sign always comes with going from $\sin$ to $\cos$ in that direction.</p>
<p><strong>The factor $\frac1a$.</strong> As for $e^{ax}$, differentiating $\cos(ax+b)$ brings out an $a$; antidifferentiating divides by $a$. The constant $b$ plays no part in this factor.</p>
<p><strong>$\tan$ and $\arctan$.</strong> These are the lines “derivative of $\tan$” and “derivative of $\arctan$” read backwards. For $\tan$, work on an interval where $\cos x\neq0$.</p>`,
R`<p><strong>جدول (الملصق §04).</strong> من أجل $a\neq0$:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>الدوال الأصلية $F(x)$</th><th>المجال</th></tr></thead><tbody>
<tr><td>$\sin(ax+b)$</td><td>$-\dfrac1a\cos(ax+b)+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$\cos(ax+b)$</td><td>$\dfrac1a\sin(ax+b)+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$1+\tan^2x=\dfrac{1}{\cos^2x}$</td><td>$\tan x+c$</td><td>$\left]-\frac\pi2+k\pi,\frac\pi2+k\pi\right[$</td></tr>
<tr><td>$\dfrac{1}{1+x^2}$</td><td>$\arctan x+c$</td><td>$\mathbb R$</td></tr>
</tbody></table></div>
<p><strong>الإشارات.</strong> $(\cos)'=-\sin$ إذن دالة أصلية لـ $\sin$ هي $-\cos$؛ و$(\sin)'=\cos$ إذن دالة أصلية لـ $\cos$ هي $\sin$. للتذكر: الإشارة السالبة ترافق دائما الانتقال من $\sin$ إلى $\cos$ في هذا الاتجاه.</p>
<p><strong>المعامل $\frac1a$.</strong> كما في $e^{ax}$، اشتقاق $\cos(ax+b)$ يخرج $a$؛ وعند البحث عن دالة أصلية نقسم على $a$. والثابتة $b$ لا دور لها في هذا المعامل.</p>
<p><strong>$\tan$ و$\arctan$.</strong> إنهما سطرا «مشتقة $\tan$» و«مشتقة $\arctan$» مقروءين بالعكس. بالنسبة لـ $\tan$ نشتغل على مجال يكون فيه $\cos x\neq0$.</p>`),
    child: L(
R`<p>Sinus et cosinus tournent en rond : dérive $\sin$, tu tombes sur $\cos$ ; dérive $\cos$, tu tombes sur $-\sin$. Primitiver, c’est tourner dans l’autre sens.</p>
<p>Le $a$ de $\sin(ax+b)$ dit à quelle vitesse ça tourne. Plus ça tourne vite, plus la dérivée est grande ; la primitive divise donc par cette vitesse.</p>
<p>Le $b$, lui, c’est juste un retard au départ : il ne change pas la vitesse.</p>`,
R`<p>Sine and cosine go round in a circle: differentiate $\sin$, you land on $\cos$; differentiate $\cos$, you land on $-\sin$. Antidifferentiating goes round the other way.</p>
<p>The $a$ in $\sin(ax+b)$ says how fast it turns. The faster it turns, the bigger the derivative; so the antiderivative divides by that speed.</p>
<p>The $b$ is just a delay at the start: it does not change the speed.</p>`,
R`<p>الجيب وجيب التمام يدوران في حلقة: اشتق $\sin$ تحصل على $\cos$؛ واشتق $\cos$ تحصل على $-\sin$. والبحث عن دالة أصلية دوران في الاتجاه الآخر.</p>
<p>العدد $a$ في $\sin(ax+b)$ يبين سرعة الدوران. كلما كان الدوران أسرع كانت المشتقة أكبر؛ لذا تقسم الدالة الأصلية على هذه السرعة.</p>
<p>أما $b$ فهو مجرد تأخر في الانطلاق: لا يغير السرعة.</p>`),
    stages: {
      understand: [
        { id: 'p8-u1', difficulty: 1, skill: L('Primitive de $\\sin$', 'Antiderivative of $\\sin$', 'دالة أصلية لـ $\\sin$'),
          stem: L(R`Une primitive de $\sin x$ sur $\mathbb R$ est :`, R`An antiderivative of $\sin x$ on $\mathbb R$ is:`, R`دالة أصلية لـ $\sin x$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$-\cos x$`)),
            no(same(R`$\cos x$`), L(R`$(\cos x)'=-\sin x$ : il faut le signe moins.`, R`$(\cos x)'=-\sin x$: the minus sign is needed.`, R`$(\cos x)'=-\sin x$: تلزم الإشارة السالبة.`), 'trig-sign'),
            no(same(R`$-\sin x$`), L(R`$(-\sin x)'=-\cos x$ : on reste du côté de $\sin$, ce n’est pas une primitive de $\sin$.`, R`$(-\sin x)'=-\cos x$: this stays on the $\sin$ side; it is not an antiderivative of $\sin$.`, R`$(-\sin x)'=-\cos x$: ليست دالة أصلية لـ $\sin$.`), 'trig-sign'),
            no(same(R`$\dfrac{\sin^2x}{2}$`), L(R`$\left(\frac{\sin^2x}{2}\right)'=\sin x\cos x$ : la règle des puissances ne s’applique pas à $\sin x$ seul.`, R`$\left(\frac{\sin^2x}{2}\right)'=\sin x\cos x$: the power rule does not apply to $\sin x$ alone.`, R`$\left(\frac{\sin^2x}{2}\right)'=\sin x\cos x$: قاعدة القوى لا تطبق على $\sin x$ وحدها.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$(-\cos x)'=\sin x$.`, R`$(-\cos x)'=\sin x$.`, R`$(-\cos x)'=\sin x$.`) },
        { id: 'p8-u2', difficulty: 1, skill: L('$\\cos(ax)$', '$\\cos(ax)$', '$\\cos(ax)$'),
          stem: L(R`Une primitive de $f(x)=\cos(3x)$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\cos(3x)$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\cos(3x)$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac13\sin(3x)$`)),
            no(same(R`$F(x)=\sin(3x)$`), L(R`$(\sin3x)'=3\cos3x$ : il faut diviser par $3$.`, R`$(\sin3x)'=3\cos3x$: divide by $3$.`, R`$(\sin3x)'=3\cos3x$: يجب القسمة على $3$.`), 'chain-factor'),
            no(same(R`$F(x)=3\sin(3x)$`), L(R`On a multiplié par $3$ au lieu de diviser : $(3\sin3x)'=9\cos3x$.`, R`It was multiplied by $3$ instead of divided: $(3\sin3x)'=9\cos3x$.`, R`ضربت في $3$ بدل القسمة: $(3\sin3x)'=9\cos3x$.`), 'chain-factor'),
            no(same(R`$F(x)=-\dfrac13\sin(3x)$`), L(R`Une primitive de $\cos$ est $\sin$, sans signe moins.`, R`An antiderivative of $\cos$ is $\sin$, with no minus sign.`, R`دالة أصلية لـ $\cos$ هي $\sin$ بدون إشارة سالبة.`), 'trig-sign')
          ], answer: 0,
          explanation: L(R`$\left(\frac13\sin3x\right)'=\frac13\cdot3\cos3x=\cos3x$.`, R`$\left(\frac13\sin3x\right)'=\frac13\cdot3\cos3x=\cos3x$.`, R`$\left(\frac13\sin3x\right)'=\frac13\cdot3\cos3x=\cos3x$.`) },
        { id: 'p8-u3', difficulty: 2, skill: L('Primitive de $\\frac{1}{1+x^2}$', 'Antiderivative of $\\frac{1}{1+x^2}$', 'دالة أصلية لـ $\\frac{1}{1+x^2}$'),
          stem: L(R`Une primitive de $f(x)=\dfrac{1}{1+x^2}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\dfrac{1}{1+x^2}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{1}{1+x^2}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\arctan x$`)),
            no(same(R`$F(x)=\ln(1+x^2)$`), L(R`$(\ln(1+x^2))'=\frac{2x}{1+x^2}$ : le numérateur devrait être $2x$.`, R`$(\ln(1+x^2))'=\frac{2x}{1+x^2}$: the numerator would have to be $2x$.`, R`$(\ln(1+x^2))'=\frac{2x}{1+x^2}$: يجب أن يكون البسط $2x$.`), 'form-recognition'),
            no(same(R`$F(x)=-\dfrac{2x}{(1+x^2)^2}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac{1}{x+\frac{x^3}{3}}$`), L(R`On a primitivé le dénominateur : pas de règle quotient.`, R`The denominator was antidifferentiated: there is no quotient rule.`, R`بحثت عن دالة أصلية للمقام: لا قاعدة للخارج.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$(\arctan x)'=\frac{1}{1+x^2}$ sur $\mathbb R$.`, R`$(\arctan x)'=\frac{1}{1+x^2}$ on $\mathbb R$.`, R`$(\arctan x)'=\frac{1}{1+x^2}$ على $\mathbb R$.`) }
      ],
      apply: [
        { id: 'p8-a1', difficulty: 2, skill: L('$\\sin(ax+b)$', '$\\sin(ax+b)$', '$\\sin(ax+b)$'),
          stem: L(R`Une primitive de $f(x)=\sin\!\left(2x-\dfrac\pi3\right)$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\sin\!\left(2x-\dfrac\pi3\right)$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\sin\!\left(2x-\dfrac\pi3\right)$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=-\dfrac12\cos\!\left(2x-\dfrac\pi3\right)$`)),
            no(same(R`$F(x)=\dfrac12\cos\!\left(2x-\dfrac\pi3\right)$`), L(R`Une primitive de $\sin$ est $-\cos$ : le signe moins manque.`, R`An antiderivative of $\sin$ is $-\cos$: the minus sign is missing.`, R`دالة أصلية لـ $\sin$ هي $-\cos$: تنقص الإشارة السالبة.`), 'trig-sign'),
            no(same(R`$F(x)=-2\cos\!\left(2x-\dfrac\pi3\right)$`), L(R`On divise par $a=2$, on ne multiplie pas.`, R`Divide by $a=2$; do not multiply.`, R`نقسم على $a=2$ ولا نضرب.`), 'chain-factor'),
            no(same(R`$F(x)=2\cos\!\left(2x-\dfrac\pi3\right)$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$a=2$ : $F(x)=-\frac12\cos\left(2x-\frac\pi3\right)$. Contrôle : $F'(x)=-\frac12\cdot\left(-2\sin\left(2x-\frac\pi3\right)\right)=\sin\left(2x-\frac\pi3\right)$.`, R`$a=2$: $F(x)=-\frac12\cos\left(2x-\frac\pi3\right)$. Check: $F'(x)=-\frac12\cdot\left(-2\sin\left(2x-\frac\pi3\right)\right)=\sin\left(2x-\frac\pi3\right)$.`, R`$a=2$: $F(x)=-\frac12\cos\left(2x-\frac\pi3\right)$. تحقق: $F'(x)=-\frac12\cdot\left(-2\sin\left(2x-\frac\pi3\right)\right)=\sin\left(2x-\frac\pi3\right)$.`) },
        { id: 'p8-a2', difficulty: 2, skill: L('$\\frac{1}{\\cos^2x}$', '$\\frac{1}{\\cos^2x}$', '$\\frac{1}{\\cos^2x}$'),
          stem: L(R`Une primitive de $f(x)=\dfrac{1}{\cos^2x}$ sur $\left]-\dfrac\pi2,\dfrac\pi2\right[$ est :`, R`An antiderivative of $f(x)=\dfrac{1}{\cos^2x}$ on $\left]-\dfrac\pi2,\dfrac\pi2\right[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{1}{\cos^2x}$ على $\left]-\dfrac\pi2,\dfrac\pi2\right[$ هي:`),
          options: [
            ok(same(R`$F(x)=\tan x$`)),
            no(same(R`$F(x)=-\tan x$`), L(R`$(\tan x)'=\frac{1}{\cos^2x}$, sans signe moins.`, R`$(\tan x)'=\frac{1}{\cos^2x}$, with no minus sign.`, R`$(\tan x)'=\frac{1}{\cos^2x}$ بدون إشارة سالبة.`), 'trig-sign'),
            no(same(R`$F(x)=\dfrac{2\sin x}{\cos^3x}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac{x}{\cos^2x}$`), L(R`On ne peut pas primitiver $1$ et garder $\frac{1}{\cos^2x}$ : pas de règle produit.`, R`You cannot antidifferentiate $1$ and keep $\frac{1}{\cos^2x}$: there is no product rule.`, R`لا يمكن البحث عن دالة أصلية لـ $1$ والاحتفاظ بـ $\frac{1}{\cos^2x}$: لا قاعدة للجداء.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$(\tan x)'=1+\tan^2x=\frac{1}{\cos^2x}$ sur $\left]-\frac\pi2,\frac\pi2\right[$.`, R`$(\tan x)'=1+\tan^2x=\frac{1}{\cos^2x}$ on $\left]-\frac\pi2,\frac\pi2\right[$.`, R`$(\tan x)'=1+\tan^2x=\frac{1}{\cos^2x}$ على $\left]-\frac\pi2,\frac\pi2\right[$.`) }
      ],
      mastery: [
        { id: 'p8-m1', difficulty: 3, skill: L('Primitive de $\\tan^2x$', 'Antiderivative of $\\tan^2x$', 'دالة أصلية لـ $\\tan^2x$'),
          stem: L(R`Une primitive de $f(x)=\tan^2x$ sur $\left]-\dfrac\pi2,\dfrac\pi2\right[$ est :`, R`An antiderivative of $f(x)=\tan^2x$ on $\left]-\dfrac\pi2,\dfrac\pi2\right[$ is:`, R`دالة أصلية لـ $f(x)=\tan^2x$ على $\left]-\dfrac\pi2,\dfrac\pi2\right[$ هي:`),
          options: [
            ok(same(R`$F(x)=\tan x-x$`)),
            no(same(R`$F(x)=\dfrac{\tan^3x}{3}$`), L(R`La forme $u'u^2$ demande $u'=1+\tan^2x$ devant $\tan^2x$, qui n’y est pas.`, R`The form $u'u^2$ needs $u'=1+\tan^2x$ in front of $\tan^2x$, which is not there.`, R`الشكل $u'u^2$ يتطلب $u'=1+\tan^2x$ أمام $\tan^2x$، وهو غير موجود.`), 'form-recognition'),
            no(same(R`$F(x)=\tan x$`), L(R`$(\tan x)'=1+\tan^2x$ : il faut retrancher une primitive de $1$, c’est-à-dire $x$.`, R`$(\tan x)'=1+\tan^2x$: you must subtract an antiderivative of $1$, i.e. $x$.`, R`$(\tan x)'=1+\tan^2x$: يجب طرح دالة أصلية لـ $1$ أي $x$.`), 'algebra'),
            no(same(R`$F(x)=2\tan x\left(1+\tan^2x\right)$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$\tan^2x=(1+\tan^2x)-1$, donc $F(x)=\tan x-x$. Contrôle : $F'(x)=1+\tan^2x-1=\tan^2x$.`, R`$\tan^2x=(1+\tan^2x)-1$, so $F(x)=\tan x-x$. Check: $F'(x)=1+\tan^2x-1=\tan^2x$.`, R`$\tan^2x=(1+\tan^2x)-1$ إذن $F(x)=\tan x-x$. تحقق: $F'(x)=1+\tan^2x-1=\tan^2x$.`) },
        { id: 'p8-m2', difficulty: 3, skill: L('$\\arctan$ avec condition', '$\\arctan$ with a condition', '$\\arctan$ مع شرط'),
          stem: L(R`Quelle est la primitive $F$ de $\dfrac{1}{1+x^2}$ sur $\mathbb R$ telle que $F(1)=0$ ?`, R`What is the antiderivative $F$ of $\dfrac{1}{1+x^2}$ on $\mathbb R$ with $F(1)=0$?`, R`ما الدالة الأصلية $F$ لـ $\dfrac{1}{1+x^2}$ على $\mathbb R$ بحيث $F(1)=0$؟`),
          options: [
            ok(same(R`$F(x)=\arctan x-\dfrac\pi4$`)),
            no(same(R`$F(x)=\arctan x-1$`), L(R`$\arctan1=\frac\pi4$, pas $1$.`, R`$\arctan1=\frac\pi4$, not $1$.`, R`$\arctan1=\frac\pi4$ وليس $1$.`), 'algebra'),
            no(same(R`$F(x)=\arctan x$`), L(R`$\arctan1=\frac\pi4\neq0$ : la condition n’est pas satisfaite.`, R`$\arctan1=\frac\pi4\neq0$: the condition is not met.`, R`$\arctan1=\frac\pi4\neq0$: الشرط غير محقق.`), 'missing-constant'),
            no(same(R`$F(x)=\arctan x+\dfrac\pi4$`), L(R`$F(1)=\frac\pi2$ : erreur de signe sur la constante.`, R`$F(1)=\frac\pi2$: sign error on the constant.`, R`$F(1)=\frac\pi2$: خطأ في إشارة الثابتة.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$F(x)=\arctan x+c$ ; $F(1)=\frac\pi4+c=0$, donc $c=-\frac\pi4$.`, R`$F(x)=\arctan x+c$; $F(1)=\frac\pi4+c=0$, so $c=-\frac\pi4$.`, R`$F(x)=\arctan x+c$؛ $F(1)=\frac\pi4+c=0$ إذن $c=-\frac\pi4$.`) }
      ]
    }
  };
})(window.SUITES);
