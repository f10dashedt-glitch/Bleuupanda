/* Les primitives · concepts p12–p13: methods (recognise, adjust, decompose, linearise) and checking / traps.
   Pre-authored; every antiderivative is rechecked by primitives/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── p12 · Ajuster, décomposer, linéariser ───────── */
  S.concepts.p12 = {
    sci: L(
R`<p><strong>Quand aucune ligne du tableau ne colle directement</strong>, on transforme $f$ avant de primitiver (poster §06).</p>
<ol>
<li><strong>Ajuster la constante.</strong> La forme est là, à un facteur constant près. On écrit ce facteur et on le compense. Exemple : $\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}$, donc une primitive est $\frac12\ln(x^2+1)$.</li>
<li><strong>Décomposer.</strong> Une fraction dont le numérateur a un degré au moins égal à celui du dénominateur se décompose. Exemple : $\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$, donc une primitive sur $]-1,+\infty[$ est $x+\ln(x+1)$.</li>
<li><strong>Linéariser.</strong> Une puissance de $\cos$ ou de $\sin$ se transforme en somme grâce aux formules de duplication :
$$\begin{gathered}\cos^2x=\frac{1+\cos2x}{2},\\ \sin^2x=\frac{1-\cos2x}{2}.\end{gathered}$$
Exemple : une primitive de $\cos^2x$ est $\frac x2+\frac14\sin2x$.</li>
</ol>
<p><strong>Ce qu’on ne peut pas ajuster.</strong> Un facteur constant se compense ; un facteur qui dépend de $x$, non. Pour $\frac{1}{x^2+1}$, il n’y a pas de $2x$ au numérateur et on ne peut pas « l’inventer » : c’est $\arctan x$, une autre ligne du tableau.</p>`,
R`<p><strong>When no line of the table fits directly</strong>, transform $f$ before antidifferentiating (poster §06).</p>
<ol>
<li><strong>Adjust the constant.</strong> The form is there, up to a constant factor. Write that factor and compensate for it. Example: $\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}$, so an antiderivative is $\frac12\ln(x^2+1)$.</li>
<li><strong>Decompose.</strong> A fraction whose numerator has degree at least that of the denominator can be decomposed. Example: $\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$, so an antiderivative on $]-1,+\infty[$ is $x+\ln(x+1)$.</li>
<li><strong>Linearise.</strong> A power of $\cos$ or $\sin$ becomes a sum through the double-angle formulas:
$$\begin{gathered}\cos^2x=\frac{1+\cos2x}{2},\\ \sin^2x=\frac{1-\cos2x}{2}.\end{gathered}$$
Example: an antiderivative of $\cos^2x$ is $\frac x2+\frac14\sin2x$.</li>
</ol>
<p><strong>What cannot be adjusted.</strong> A constant factor can be compensated; a factor that depends on $x$ cannot. For $\frac{1}{x^2+1}$ there is no $2x$ in the numerator and you cannot “invent” it: it is $\arctan x$, another line of the table.</p>`,
R`<p><strong>عندما لا يناسب أي سطر من الجدول مباشرة</strong> نحول $f$ قبل البحث عن دالة أصلية (الملصق §06).</p>
<ol>
<li><strong>تعديل الثابتة.</strong> الشكل موجود بتقريب معامل ثابت. نكتب هذا المعامل ونعوضه. مثال: $\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}$ إذن دالة أصلية هي $\frac12\ln(x^2+1)$.</li>
<li><strong>التفكيك.</strong> كسر درجة بسطه أكبر من أو تساوي درجة مقامه يفكك. مثال: $\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$ إذن دالة أصلية على $]-1,+\infty[$ هي $x+\ln(x+1)$.</li>
<li><strong>الإخطاط.</strong> قوة لـ $\cos$ أو $\sin$ تتحول إلى مجموع بصيغ ضعف الزاوية:
$$\begin{gathered}\cos^2x=\frac{1+\cos2x}{2},\\ \sin^2x=\frac{1-\cos2x}{2}.\end{gathered}$$
مثال: دالة أصلية لـ $\cos^2x$ هي $\frac x2+\frac14\sin2x$.</li>
</ol>
<p><strong>ما لا يمكن تعديله.</strong> المعامل الثابت يعوض؛ أما المعامل المتعلق بـ $x$ فلا. بالنسبة لـ $\frac{1}{x^2+1}$ لا يوجد $2x$ في البسط ولا يمكن «اختراعه»: إنها $\arctan x$، سطر آخر من الجدول.</p>`),
    child: L(
R`<p>Parfois la fonction est presque dans le tableau, mais « mal habillée ». On l’habille autrement sans la changer.</p>
<p>Il manque un $2$ ? On multiplie par $2$ et on divise par $2$ : c’est la même chose. Une fraction trop lourde ? On la coupe en morceaux plus simples. Un $\cos^2$ ? On le transforme en somme avec une formule.</p>
<p>La seule chose interdite : ajouter un $x$ qui n’est pas là. Un nombre, oui ; un $x$, non.</p>`,
R`<p>Sometimes the function is almost in the table, but “badly dressed”. You dress it differently without changing it.</p>
<p>A $2$ missing? Multiply by $2$ and divide by $2$: it is the same thing. A fraction too heavy? Cut it into simpler pieces. A $\cos^2$? Turn it into a sum with a formula.</p>
<p>The one forbidden thing: adding an $x$ that is not there. A number, yes; an $x$, no.</p>`,
R`<p>أحيانا تكون الدالة تقريبا في الجدول لكنها «ترتدي لباسا غير مناسب». نلبسها بطريقة أخرى دون تغييرها.</p>
<p>ينقص $2$؟ نضرب في $2$ ونقسم على $2$: إنه نفس الشيء. كسر ثقيل؟ نقطعه إلى أجزاء أبسط. $\cos^2$؟ نحولها إلى مجموع بصيغة.</p>
<p>الشيء الوحيد الممنوع: إضافة $x$ غير موجود. عدد نعم؛ $x$ لا.</p>`),
    stages: {
      understand: [
        { id: 'p12-u1', difficulty: 1, skill: L('Choisir la méthode', 'Choosing the method', 'اختيار الطريقة'),
          stem: L(R`Pour primitiver $f(x)=\cos^2x$, quelle méthode faut-il utiliser ?`, R`To antidifferentiate $f(x)=\cos^2x$, which method should you use?`, R`للبحث عن دالة أصلية لـ $f(x)=\cos^2x$، أي طريقة يجب استعمالها؟`),
          options: [
            ok(L(R`Linéariser : $\cos^2x=\dfrac{1+\cos2x}{2}$`, R`Linearise: $\cos^2x=\dfrac{1+\cos2x}{2}$`, R`الإخطاط: $\cos^2x=\dfrac{1+\cos2x}{2}$`)),
            no(L(R`La forme $u'u^2$ avec $u=\cos x$ : $\dfrac{\cos^3x}{3}$`, R`The form $u'u^2$ with $u=\cos x$: $\dfrac{\cos^3x}{3}$`, R`الشكل $u'u^2$ مع $u=\cos x$: $\dfrac{\cos^3x}{3}$`), L(R`Il faudrait $u'=-\sin x$ en facteur ; il n’y est pas.`, R`You would need $u'=-\sin x$ as a factor; it is not there.`, R`يلزم $u'=-\sin x$ كعامل؛ وهو غير موجود.`), 'form-recognition'),
            no(L(R`Décomposer en fraction`, R`Decompose a fraction`, R`تفكيك كسر`), L(R`Il n’y a pas de fraction ; la difficulté est la puissance de $\cos$.`, R`There is no fraction; the difficulty is the power of $\cos$.`, R`لا يوجد كسر؛ الصعوبة في قوة $\cos$.`), 'linearization'),
            no(L(R`Primitiver chaque facteur : $\sin x\cdot\sin x$`, R`Antidifferentiate each factor: $\sin x\cdot\sin x$`, R`البحث عن دالة أصلية لكل عامل: $\sin x\cdot\sin x$`), L(R`Pas de règle produit pour les primitives.`, R`There is no product rule for antiderivatives.`, R`لا قاعدة للجداء في الدوال الأصلية.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`On linéarise : $\cos^2x=\frac12+\frac12\cos2x$, puis on primitive terme à terme.`, R`Linearise: $\cos^2x=\frac12+\frac12\cos2x$, then antidifferentiate term by term.`, R`نخطط: $\cos^2x=\frac12+\frac12\cos2x$ ثم نبحث عن دالة أصلية حدا بحد.`) },
        { id: 'p12-u2', difficulty: 1, skill: L('Ajuster la constante', 'Adjusting the constant', 'تعديل الثابتة'),
          stem: L(R`Une primitive de $f(x)=\dfrac{x}{x^2+1}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\dfrac{x}{x^2+1}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{x}{x^2+1}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac12\ln(x^2+1)$`)),
            no(same(R`$F(x)=\ln(x^2+1)$`), L(R`$(\ln(x^2+1))'=\frac{2x}{x^2+1}=2f(x)$ : il manque $\frac12$.`, R`$(\ln(x^2+1))'=\frac{2x}{x^2+1}=2f(x)$: $\frac12$ is missing.`, R`$(\ln(x^2+1))'=\frac{2x}{x^2+1}=2f(x)$: ينقص $\frac12$.`), 'chain-factor'),
            no(same(R`$F(x)=2\ln(x^2+1)$`), L(R`On multiplie par $2$ au lieu de diviser.`, R`It multiplies by $2$ instead of dividing.`, R`ضربت في $2$ بدل القسمة.`), 'chain-factor'),
            no(same(R`$F(x)=\arctan x$`), L(R`$\arctan x$ est une primitive de $\frac{1}{x^2+1}$ ; ici le numérateur est $x$.`, R`$\arctan x$ is an antiderivative of $\frac{1}{x^2+1}$; here the numerator is $x$.`, R`$\arctan x$ دالة أصلية لـ $\frac{1}{x^2+1}$؛ وهنا البسط $x$.`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$x=\frac12(x^2+1)'$ : $f=\frac12\cdot\frac{u'}{u}$ avec $u=x^2+1>0$, d’où $F=\frac12\ln(x^2+1)$.`, R`$x=\frac12(x^2+1)'$: $f=\frac12\cdot\frac{u'}{u}$ with $u=x^2+1>0$, hence $F=\frac12\ln(x^2+1)$.`, R`$x=\frac12(x^2+1)'$: $f=\frac12\cdot\frac{u'}{u}$ مع $u=x^2+1>0$ ومنه $F=\frac12\ln(x^2+1)$.`) },
        { id: 'p12-u3', difficulty: 2, skill: L('Ce qu’on peut ajuster', 'What can be adjusted', 'ما يمكن تعديله'),
          stem: L(R`Un élève écrit : « $\dfrac{1}{x^2+1}=\dfrac{1}{2x}\cdot\dfrac{2x}{x^2+1}$, donc une primitive est $\dfrac{1}{2x}\ln(x^2+1)$ ». Où est l’erreur ?`, R`A student writes: “$\dfrac{1}{x^2+1}=\dfrac{1}{2x}\cdot\dfrac{2x}{x^2+1}$, so an antiderivative is $\dfrac{1}{2x}\ln(x^2+1)$”. Where is the mistake?`, R`كتب تلميذ: «$\dfrac{1}{x^2+1}=\dfrac{1}{2x}\cdot\dfrac{2x}{x^2+1}$ إذن دالة أصلية هي $\dfrac{1}{2x}\ln(x^2+1)$». أين الخطأ؟`),
          options: [
            ok(L(R`On ne peut sortir qu’un facteur <em>constant</em> ; $\dfrac{1}{2x}$ dépend de $x$. La bonne primitive est $\arctan x$`, R`Only a <em>constant</em> factor can be taken out; $\dfrac{1}{2x}$ depends on $x$. The right antiderivative is $\arctan x$`, R`لا يمكن إخراج إلا معامل <em>ثابت</em>؛ و$\dfrac{1}{2x}$ متعلق بـ $x$. الدالة الأصلية الصحيحة هي $\arctan x$`)),
            no(L(R`L’égalité $\dfrac{1}{x^2+1}=\dfrac{1}{2x}\cdot\dfrac{2x}{x^2+1}$ est fausse`, R`The equality $\dfrac{1}{x^2+1}=\dfrac{1}{2x}\cdot\dfrac{2x}{x^2+1}$ is false`, R`المساواة $\dfrac{1}{x^2+1}=\dfrac{1}{2x}\cdot\dfrac{2x}{x^2+1}$ خاطئة`), L(R`L’égalité est vraie pour $x\neq0$ ; c’est la sortie de $\frac{1}{2x}$ hors de la primitive qui est fausse.`, R`The equality holds for $x\neq0$; taking $\frac{1}{2x}$ out of the antiderivative is what is wrong.`, R`المساواة صحيحة من أجل $x\neq0$؛ الخطأ هو إخراج $\frac{1}{2x}$ من الدالة الأصلية.`), 'algebra'),
            no(L(R`Il manque la valeur absolue dans $\ln$`, R`The absolute value is missing in $\ln$`, R`تنقص القيمة المطلقة في $\ln$`), L(R`$x^2+1>0$ : la valeur absolue est inutile. L’erreur est ailleurs.`, R`$x^2+1>0$: the absolute value is not needed. The mistake is elsewhere.`, R`$x^2+1>0$: القيمة المطلقة غير ضرورية. الخطأ في مكان آخر.`), 'log-abs'),
            no(L(R`Il n’y a pas d’erreur`, R`There is no mistake`, R`لا يوجد خطأ`), L(R`Dérivez $\frac{1}{2x}\ln(x^2+1)$ : on n’obtient pas $\frac{1}{x^2+1}$.`, R`Differentiate $\frac{1}{2x}\ln(x^2+1)$: you do not get $\frac{1}{x^2+1}$.`, R`اشتق $\frac{1}{2x}\ln(x^2+1)$: لا تحصل على $\frac{1}{x^2+1}$.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`La linéarité permet de sortir une constante, pas une fonction de $x$. $\frac{1}{x^2+1}$ est dans le tableau : $\arctan x$.`, R`Linearity lets you take out a constant, not a function of $x$. $\frac{1}{x^2+1}$ is in the table: $\arctan x$.`, R`الخطية تسمح بإخراج ثابتة وليس دالة لـ $x$. و$\frac{1}{x^2+1}$ في الجدول: $\arctan x$.`) }
      ],
      apply: [
        { id: 'p12-a1', difficulty: 2, skill: L('Décomposer une fraction', 'Decomposing a fraction', 'تفكيك كسر'),
          stem: L(R`Une primitive de $f(x)=\dfrac{x+2}{x+1}$ sur $]-1,+\infty[$ est :`, R`An antiderivative of $f(x)=\dfrac{x+2}{x+1}$ on $]-1,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{x+2}{x+1}$ على $]-1,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=x+\ln(x+1)$`)),
            no(same(R`$F(x)=\dfrac{\frac{x^2}{2}+2x}{\frac{x^2}{2}+x}$`), L(R`Primitiver numérateur et dénominateur séparément n’a pas de sens.`, R`Antidifferentiating numerator and denominator separately makes no sense.`, R`البحث عن دالة أصلية للبسط والمقام كل على حدة لا معنى له.`), 'product-rule'),
            no(same(R`$F(x)=(x+2)\ln(x+1)$`), L(R`Le numérateur n’est pas une constante : il faut d’abord décomposer.`, R`The numerator is not a constant: decompose first.`, R`البسط ليس ثابتة: يجب التفكيك أولا.`), 'form-recognition'),
            no(same(R`$F(x)=x-\ln(x+1)$`), L(R`$\frac{x+2}{x+1}=1+\frac{1}{x+1}$ : le signe est plus.`, R`$\frac{x+2}{x+1}=1+\frac{1}{x+1}$: the sign is plus.`, R`$\frac{x+2}{x+1}=1+\frac{1}{x+1}$: الإشارة موجبة.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$ ; sur $]-1,+\infty[$, $x+1>0$ : $F(x)=x+\ln(x+1)$.`, R`$\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$; on $]-1,+\infty[$, $x+1>0$: $F(x)=x+\ln(x+1)$.`, R`$\frac{x+2}{x+1}=\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$؛ على $]-1,+\infty[$ لدينا $x+1>0$: $F(x)=x+\ln(x+1)$.`) },
        { id: 'p12-a2', difficulty: 2, skill: L('Linéariser $\\sin^2x$', 'Linearising $\\sin^2x$', 'إخطاط $\\sin^2x$'),
          stem: L(R`Une primitive de $f(x)=\sin^2x$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\sin^2x$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\sin^2x$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac x2-\dfrac14\sin2x$`)),
            no(same(R`$F(x)=\dfrac x2+\dfrac14\sin2x$`), L(R`C’est la primitive de $\cos^2x$. Pour $\sin^2x=\frac{1-\cos2x}{2}$, le signe est moins.`, R`That is the antiderivative of $\cos^2x$. For $\sin^2x=\frac{1-\cos2x}{2}$, the sign is minus.`, R`هذه الدالة الأصلية لـ $\cos^2x$. وبالنسبة لـ $\sin^2x=\frac{1-\cos2x}{2}$ الإشارة سالبة.`), 'linearization'),
            no(same(R`$F(x)=-\dfrac{\cos^3x}{3}$`), L(R`Ce n’est pas une forme $u'u^2$ : il faudrait un facteur $\cos x$.`, R`It is not a form $u'u^2$: a factor $\cos x$ would be needed.`, R`ليس شكلا $u'u^2$: يلزم عامل $\cos x$.`), 'form-recognition'),
            no(same(R`$F(x)=\dfrac x2-\dfrac12\sin2x$`), L(R`$\cos2x\to\frac12\sin2x$, puis multiplié par $-\frac12$ : $-\frac14\sin2x$.`, R`$\cos2x\to\frac12\sin2x$, then times $-\frac12$: $-\frac14\sin2x$.`, R`$\cos2x\to\frac12\sin2x$ ثم الضرب في $-\frac12$: $-\frac14\sin2x$.`), 'chain-factor')
          ], answer: 0,
          explanation: L(R`$\sin^2x=\frac12-\frac12\cos2x$, donc $F(x)=\frac x2-\frac12\cdot\frac12\sin2x=\frac x2-\frac14\sin2x$.`, R`$\sin^2x=\frac12-\frac12\cos2x$, so $F(x)=\frac x2-\frac12\cdot\frac12\sin2x=\frac x2-\frac14\sin2x$.`, R`$\sin^2x=\frac12-\frac12\cos2x$ إذن $F(x)=\frac x2-\frac12\cdot\frac12\sin2x=\frac x2-\frac14\sin2x$.`) }
      ],
      mastery: [
        { id: 'p12-m1', difficulty: 3, skill: L('Décomposer et ajuster', 'Decompose and adjust', 'التفكيك والتعديل'),
          stem: L(R`Une primitive de $f(x)=\dfrac{2x+3}{x+1}$ sur $]-1,+\infty[$ est :`, R`An antiderivative of $f(x)=\dfrac{2x+3}{x+1}$ on $]-1,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{2x+3}{x+1}$ على $]-1,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=2x+\ln(x+1)$`)),
            no(same(R`$F(x)=2x+3\ln(x+1)$`), L(R`$2x+3=2(x+1)+1$ : le reste est $1$, pas $3$.`, R`$2x+3=2(x+1)+1$: the remainder is $1$, not $3$.`, R`$2x+3=2(x+1)+1$: الباقي $1$ وليس $3$.`), 'algebra'),
            no(same(R`$F(x)=x^2+3x+\ln(x+1)$`), L(R`Le numérateur a été primitivé : il faut décomposer la fraction entière.`, R`The numerator was antidifferentiated: decompose the whole fraction.`, R`بحثت عن دالة أصلية للبسط: يجب تفكيك الكسر كله.`), 'product-rule'),
            no(same(R`$F(x)=(2x+3)\ln(x+1)$`), L(R`Le numérateur n’est pas une constante ; on ne peut pas le garder devant.`, R`The numerator is not a constant; it cannot be kept in front.`, R`البسط ليس ثابتة؛ لا يمكن الاحتفاظ به في المقدمة.`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$\frac{2x+3}{x+1}=\frac{2(x+1)+1}{x+1}=2+\frac{1}{x+1}$, donc $F(x)=2x+\ln(x+1)$.`, R`$\frac{2x+3}{x+1}=\frac{2(x+1)+1}{x+1}=2+\frac{1}{x+1}$, so $F(x)=2x+\ln(x+1)$.`, R`$\frac{2x+3}{x+1}=\frac{2(x+1)+1}{x+1}=2+\frac{1}{x+1}$ إذن $F(x)=2x+\ln(x+1)$.`) },
        { id: 'p12-m2', difficulty: 3, skill: L('Linéariser un produit', 'Linearising a product', 'إخطاط جداء'),
          stem: L(R`Une primitive de $f(x)=\sin x\cos x$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\sin x\cos x$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\sin x\cos x$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=-\dfrac14\cos2x$`)),
            no(same(R`$F(x)=-\cos x\sin x$`), L(R`Produit des primitives de chaque facteur : pas de règle produit.`, R`Product of each factor’s antiderivative: no product rule.`, R`جداء الدوال الأصلية لكل عامل: لا قاعدة للجداء.`), 'product-rule'),
            no(same(R`$F(x)=-\dfrac12\cos2x$`), L(R`$\sin x\cos x=\frac12\sin2x$, et $\sin2x\to-\frac12\cos2x$ : au total $-\frac14\cos2x$.`, R`$\sin x\cos x=\frac12\sin2x$, and $\sin2x\to-\frac12\cos2x$: in total $-\frac14\cos2x$.`, R`$\sin x\cos x=\frac12\sin2x$ و$\sin2x\to-\frac12\cos2x$: المجموع $-\frac14\cos2x$.`), 'chain-factor'),
            no(same(R`$F(x)=\cos^2x-\sin^2x$`), L(R`C’est la dérivée de $f$ (soit $\cos2x$).`, R`That is the derivative of $f$ (i.e. $\cos2x$).`, R`هذه مشتقة $f$ (أي $\cos2x$).`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$\sin x\cos x=\frac12\sin2x$, donc $F(x)=\frac12\cdot\left(-\frac12\cos2x\right)=-\frac14\cos2x$. (La forme $u'u$ avec $u=\sin x$ donne $\frac{\sin^2x}{2}$, qui diffère de $F$ de la constante $\frac14$.)`, R`$\sin x\cos x=\frac12\sin2x$, so $F(x)=\frac12\cdot\left(-\frac12\cos2x\right)=-\frac14\cos2x$. (The form $u'u$ with $u=\sin x$ gives $\frac{\sin^2x}{2}$, which differs from $F$ by the constant $\frac14$.)`, R`$\sin x\cos x=\frac12\sin2x$ إذن $F(x)=\frac12\cdot\left(-\frac12\cos2x\right)=-\frac14\cos2x$. (الشكل $u'u$ مع $u=\sin x$ يعطي $\frac{\sin^2x}{2}$ التي تختلف عن $F$ بالثابتة $\frac14$.)`) }
      ]
    }
  };

  /* ───────── p13 · Vérifier et éviter les pièges ───────── */
  S.concepts.p13 = {
    sci: L(
R`<p><strong>La méthode en quatre temps (poster §08).</strong></p>
<ol><li><strong>Intervalle :</strong> sur quel intervalle travaille-t-on ? $f$ y est-elle continue ?</li>
<li><strong>Forme :</strong> quelle ligne du tableau (usuelle ou composée) ? Faut-il ajuster, décomposer, linéariser ?</li>
<li><strong>Primitive :</strong> écrire $F$, avec $+c$ si l’on demande toutes les primitives.</li>
<li><strong>Vérifier :</strong> dériver $F$ et retrouver $f$. C’est la seule preuve qui compte.</li></ol>
<p><strong>Les pièges du poster.</strong></p>
<ul><li>Une primitive de $e^{3x}$ est $\frac13e^{3x}$, pas $e^{3x}$ : le facteur $\frac1a$.</li>
<li>Une primitive de $\frac1f$ n’est ni $\frac1F$, ni $\ln F$.</li>
<li>$\frac{1}{x^2}$ a pour primitive $-\frac1x$ : c’est $x^{-2}$ (forme puissance), pas un logarithme.</li>
<li>Toujours préciser l’intervalle : $\ln|x|$ sur $]-\infty,0[$ <em>ou</em> sur $]0,+\infty[$.</li>
<li>Ajouter $+c$ quand on demande <em>toutes</em> les primitives ; la fixer quand on impose une condition.</li></ul>
<p><strong>Pourquoi la vérification suffit.</strong> Par définition, $F$ est une primitive de $f$ sur $I$ si et seulement si $F'=f$ sur $I$. Dériver est mécanique ; primitiver ne l’est pas. On contrôle donc le difficile par le facile.</p>`,
R`<p><strong>The four-step method (poster §08).</strong></p>
<ol><li><strong>Interval:</strong> which interval are we on? Is $f$ continuous there?</li>
<li><strong>Form:</strong> which line of the table (standard or composite)? Do we need to adjust, decompose, linearise?</li>
<li><strong>Antiderivative:</strong> write $F$, with $+c$ if all antiderivatives are asked for.</li>
<li><strong>Check:</strong> differentiate $F$ and get back $f$. It is the only proof that counts.</li></ol>
<p><strong>The poster’s traps.</strong></p>
<ul><li>An antiderivative of $e^{3x}$ is $\frac13e^{3x}$, not $e^{3x}$: the factor $\frac1a$.</li>
<li>An antiderivative of $\frac1f$ is neither $\frac1F$ nor $\ln F$.</li>
<li>$\frac{1}{x^2}$ has antiderivative $-\frac1x$: it is $x^{-2}$ (power form), not a logarithm.</li>
<li>Always state the interval: $\ln|x|$ on $]-\infty,0[$ <em>or</em> on $]0,+\infty[$.</li>
<li>Add $+c$ when <em>all</em> antiderivatives are asked; fix it when a condition is imposed.</li></ul>
<p><strong>Why checking is enough.</strong> By definition, $F$ is an antiderivative of $f$ on $I$ if and only if $F'=f$ on $I$. Differentiating is mechanical; antidifferentiating is not. So we check the hard part with the easy one.</p>`,
R`<p><strong>الطريقة في أربع مراحل (الملصق §08).</strong></p>
<ol><li><strong>المجال:</strong> على أي مجال نشتغل؟ هل $f$ متصلة عليه؟</li>
<li><strong>الشكل:</strong> أي سطر من الجدول (اعتيادي أو مركب)؟ هل يلزم تعديل أو تفكيك أو إخطاط؟</li>
<li><strong>الدالة الأصلية:</strong> نكتب $F$ مع $+c$ إذا طلبت جميع الدوال الأصلية.</li>
<li><strong>التحقق:</strong> نشتق $F$ ونجد $f$. إنه البرهان الوحيد المعتبر.</li></ol>
<p><strong>فخاخ الملصق.</strong></p>
<ul><li>دالة أصلية لـ $e^{3x}$ هي $\frac13e^{3x}$ وليس $e^{3x}$: المعامل $\frac1a$.</li>
<li>دالة أصلية لـ $\frac1f$ ليست $\frac1F$ ولا $\ln F$.</li>
<li>دالة أصلية لـ $\frac{1}{x^2}$ هي $-\frac1x$: إنها $x^{-2}$ (شكل قوة) وليست لوغاريتما.</li>
<li>نحدد دائما المجال: $\ln|x|$ على $]-\infty,0[$ <em>أو</em> على $]0,+\infty[$.</li>
<li>نضيف $+c$ عندما تطلب <em>جميع</em> الدوال الأصلية؛ ونحددها عند فرض شرط.</li></ul>
<p><strong>لماذا يكفي التحقق.</strong> بالتعريف، $F$ دالة أصلية لـ $f$ على $I$ إذا وفقط إذا كان $F'=f$ على $I$. الاشتقاق آلي؛ والبحث عن دالة أصلية ليس كذلك. إذن نراقب الصعب بالسهل.</p>`),
    child: L(
R`<p>Primitiver, c’est deviner ; dériver, c’est vérifier. Un bon détective ne se contente pas de deviner : il vérifie.</p>
<p>Avant de répondre, dérive ta réponse. Si tu retombes sur la fonction de départ, tu as gagné. Sinon, tu sais tout de suite qu’il y a une erreur, avant le professeur.</p>
<p>Et n’oublie pas de dire <em>où</em> ta réponse marche (l’intervalle), et d’ajouter $+c$ quand on demande toutes les réponses.</p>`,
R`<p>Antidifferentiating is guessing; differentiating is checking. A good detective does not just guess: they check.</p>
<p>Before answering, differentiate your answer. If you land back on the starting function, you win. If not, you know right away there is a mistake, before the teacher does.</p>
<p>And do not forget to say <em>where</em> your answer works (the interval), and to add $+c$ when all the answers are asked for.</p>`,
R`<p>البحث عن دالة أصلية تخمين؛ والاشتقاق تحقق. المحقق الجيد لا يكتفي بالتخمين: بل يتحقق.</p>
<p>قبل الإجابة اشتق جوابك. إذا عدت إلى الدالة الأصلية للتمرين فقد ربحت. وإلا تعرف فورا أن هناك خطأ، قبل الأستاذ.</p>
<p>ولا تنس أن تقول <em>أين</em> يصلح جوابك (المجال) وأن تضيف $+c$ عندما تطلب جميع الأجوبة.</p>`),
    stages: {
      understand: [
        { id: 'p13-u1', difficulty: 1, skill: L('Comment vérifier', 'How to check', 'كيف نتحقق'),
          stem: L(R`Comment vérifier que $F$ est une primitive de $f$ sur $I$ ?`, R`How do you check that $F$ is an antiderivative of $f$ on $I$?`, R`كيف نتحقق من أن $F$ دالة أصلية لـ $f$ على $I$؟`),
          options: [
            ok(L(R`On dérive $F$ et on vérifie que $F'(x)=f(x)$ pour tout $x\in I$`, R`Differentiate $F$ and check that $F'(x)=f(x)$ for all $x\in I$`, R`نشتق $F$ ونتحقق من أن $F'(x)=f(x)$ لكل $x\in I$`)),
            no(L(R`On dérive $f$ et on compare avec $F$`, R`Differentiate $f$ and compare with $F$`, R`نشتق $f$ ونقارن بـ $F$`), L(R`C’est le sens inverse : c’est $F$ qu’on dérive, pas $f$.`, R`That is the wrong way round: it is $F$ that is differentiated, not $f$.`, R`هذا عكس الاتجاه: نشتق $F$ وليس $f$.`), 'derive-vs-primitive'),
            no(L(R`On vérifie que $F(0)=0$`, R`Check that $F(0)=0$`, R`نتحقق من أن $F(0)=0$`), L(R`Une primitive n’a pas à s’annuler en $0$ ; c’est $F'=f$ qui compte.`, R`An antiderivative need not vanish at $0$; what matters is $F'=f$.`, R`لا يلزم أن تنعدم الدالة الأصلية في $0$؛ المهم $F'=f$.`), 'definition'),
            no(L(R`On compare les valeurs de $F$ et $f$ en quelques points`, R`Compare the values of $F$ and $f$ at a few points`, R`نقارن قيم $F$ و$f$ في بعض النقط`), L(R`$F$ et $f$ n’ont aucune raison d’être égales ; c’est $F'$ qu’on compare à $f$.`, R`$F$ and $f$ have no reason to be equal; it is $F'$ that is compared with $f$.`, R`لا سبب لتساوي $F$ و$f$؛ نقارن $F'$ بـ $f$.`), 'definition')
          ], answer: 0,
          explanation: L(R`Par définition : $F$ est une primitive de $f$ sur $I$ $\iff$ $F'=f$ sur $I$.`, R`By definition: $F$ is an antiderivative of $f$ on $I$ $\iff$ $F'=f$ on $I$.`, R`بالتعريف: $F$ دالة أصلية لـ $f$ على $I$ $\iff$ $F'=f$ على $I$.`) },
        { id: 'p13-u2', difficulty: 1, skill: L('Le piège $\\frac1f$', 'The $\\frac1f$ trap', 'فخ $\\frac1f$'),
          stem: L(R`$F$ est une primitive de $f$ sur $I$ et $f$ ne s’annule pas. Une primitive de $\dfrac1f$ est-elle $\dfrac1F$ ?`, R`$F$ is an antiderivative of $f$ on $I$ and $f$ never vanishes. Is an antiderivative of $\dfrac1f$ equal to $\dfrac1F$?`, R`$F$ دالة أصلية لـ $f$ على $I$ و$f$ لا تنعدم. هل دالة أصلية لـ $\dfrac1f$ هي $\dfrac1F$؟`),
          options: [
            ok(L(R`Non, en général : avec $f(x)=1$, $F(x)=x$, on aurait $\dfrac1x$, dont la dérivée n’est pas $1$`, R`No, in general: with $f(x)=1$, $F(x)=x$, we would get $\dfrac1x$, whose derivative is not $1$`, R`لا، عموما: مع $f(x)=1$ و$F(x)=x$ نحصل على $\dfrac1x$ ومشتقتها ليست $1$`)),
            no(L(R`Oui, toujours`, R`Yes, always`, R`نعم، دائما`), L(R`Un seul contre-exemple suffit : $f=1$ donne $\frac1x$, dont la dérivée est $-\frac{1}{x^2}\neq1$.`, R`One counterexample is enough: $f=1$ gives $\frac1x$, whose derivative is $-\frac{1}{x^2}\neq1$.`, R`مثال مضاد واحد يكفي: $f=1$ يعطي $\frac1x$ ومشتقتها $-\frac{1}{x^2}\neq1$.`), 'product-rule'),
            no(L(R`Non, c’est $\ln F$`, R`No, it is $\ln F$`, R`لا، إنها $\ln F$`), L(R`$(\ln F)'=\frac fF$, pas $\frac1f$. Ce n’est pas une règle valable.`, R`$(\ln F)'=\frac fF$, not $\frac1f$. It is not a valid rule.`, R`$(\ln F)'=\frac fF$ وليس $\frac1f$. ليست قاعدة صحيحة.`), 'form-recognition'),
            no(L(R`Oui, si $F$ ne s’annule pas`, R`Yes, if $F$ never vanishes`, R`نعم، إذا كانت $F$ لا تنعدم`), L(R`La condition ne change rien : $\left(\frac1F\right)'=-\frac{f}{F^2}$.`, R`The condition changes nothing: $\left(\frac1F\right)'=-\frac{f}{F^2}$.`, R`الشرط لا يغير شيئا: $\left(\frac1F\right)'=-\frac{f}{F^2}$.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$\left(\frac1F\right)'=-\frac{f}{F^2}$, qui n’a aucune raison de valoir $\frac1f$. Pas de règle « inverse » pour les primitives.`, R`$\left(\frac1F\right)'=-\frac{f}{F^2}$, which has no reason to equal $\frac1f$. There is no “reciprocal” rule for antiderivatives.`, R`$\left(\frac1F\right)'=-\frac{f}{F^2}$ ولا سبب لتساويها مع $\frac1f$. لا توجد قاعدة «مقلوب» للدوال الأصلية.`) },
        { id: 'p13-u3', difficulty: 2, skill: L('Le piège $\\frac{1}{x^2}$', 'The $\\frac{1}{x^2}$ trap', 'فخ $\\frac{1}{x^2}$'),
          stem: L(R`Un élève propose $\ln(x^2)$ comme primitive de $\dfrac{1}{x^2}$ sur $]0,+\infty[$. Que répondre ?`, R`A student suggests $\ln(x^2)$ as an antiderivative of $\dfrac{1}{x^2}$ on $]0,+\infty[$. What do you answer?`, R`يقترح تلميذ $\ln(x^2)$ كدالة أصلية لـ $\dfrac{1}{x^2}$ على $]0,+\infty[$. بماذا تجيب؟`),
          options: [
            ok(L(R`Faux : $\left(\ln(x^2)\right)'=\dfrac2x$. Comme $\dfrac{1}{x^2}=x^{-2}$, une primitive est $-\dfrac1x$`, R`Wrong: $\left(\ln(x^2)\right)'=\dfrac2x$. Since $\dfrac{1}{x^2}=x^{-2}$, an antiderivative is $-\dfrac1x$`, R`خطأ: $\left(\ln(x^2)\right)'=\dfrac2x$. وبما أن $\dfrac{1}{x^2}=x^{-2}$ فدالة أصلية هي $-\dfrac1x$`)),
            no(L(R`Juste, car une primitive de $\dfrac1u$ est $\ln u$`, R`Right, because an antiderivative of $\dfrac1u$ is $\ln u$`, R`صحيح لأن دالة أصلية لـ $\dfrac1u$ هي $\ln u$`), L(R`La forme est $\frac{u'}{u}$, pas $\frac1u$ : il faudrait $u'=2x$ au numérateur.`, R`The form is $\frac{u'}{u}$, not $\frac1u$: you would need $u'=2x$ in the numerator.`, R`الشكل $\frac{u'}{u}$ وليس $\frac1u$: يلزم $u'=2x$ في البسط.`), 'log-abs'),
            no(L(R`Faux : la bonne réponse est $\dfrac1x$`, R`Wrong: the right answer is $\dfrac1x$`, R`خطأ: الجواب الصحيح هو $\dfrac1x$`), L(R`$\left(\frac1x\right)'=-\frac{1}{x^2}$ : il manque le signe moins.`, R`$\left(\frac1x\right)'=-\frac{1}{x^2}$: the minus sign is missing.`, R`$\left(\frac1x\right)'=-\frac{1}{x^2}$: تنقص الإشارة السالبة.`), 'power-rule'),
            no(L(R`Faux : la bonne réponse est $-\dfrac{2}{x^3}$`, R`Wrong: the right answer is $-\dfrac{2}{x^3}$`, R`خطأ: الجواب الصحيح هو $-\dfrac{2}{x^3}$`), L(R`$-\frac{2}{x^3}$ est la dérivée de $\frac{1}{x^2}$.`, R`$-\frac{2}{x^3}$ is the derivative of $\frac{1}{x^2}$.`, R`$-\frac{2}{x^3}$ مشتقة $\frac{1}{x^2}$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$x^{-2}\to\frac{x^{-1}}{-1}=-\frac1x$. Le logarithme n’apparaît que pour l’exposant $-1$.`, R`$x^{-2}\to\frac{x^{-1}}{-1}=-\frac1x$. The logarithm only appears for exponent $-1$.`, R`$x^{-2}\to\frac{x^{-1}}{-1}=-\frac1x$. اللوغاريتم لا يظهر إلا مع الأس $-1$.`) }
      ],
      apply: [
        { id: 'p13-a1', difficulty: 2, skill: L('Vérifier une proposition', 'Checking a proposal', 'التحقق من اقتراح'),
          stem: L(R`On propose $F(x)=x\ln x-x$ comme primitive de $f(x)=\ln x$ sur $]0,+\infty[$. Est-ce juste ?`, R`$F(x)=x\ln x-x$ is proposed as an antiderivative of $f(x)=\ln x$ on $]0,+\infty[$. Is it right?`, R`نقترح $F(x)=x\ln x-x$ كدالة أصلية لـ $f(x)=\ln x$ على $]0,+\infty[$. هل هذا صحيح؟`),
          options: [
            ok(L(R`Oui : $F'(x)=\ln x+x\cdot\dfrac1x-1=\ln x$`, R`Yes: $F'(x)=\ln x+x\cdot\dfrac1x-1=\ln x$`, R`نعم: $F'(x)=\ln x+x\cdot\dfrac1x-1=\ln x$`)),
            no(L(R`Non : $F'(x)=\ln x-1$`, R`No: $F'(x)=\ln x-1$`, R`لا: $F'(x)=\ln x-1$`), L(R`La dérivée de $x\ln x$ est $\ln x+1$ (règle du produit) ; le $+1$ compense le $-1$.`, R`The derivative of $x\ln x$ is $\ln x+1$ (product rule); the $+1$ cancels the $-1$.`, R`مشتقة $x\ln x$ هي $\ln x+1$ (قاعدة الجداء)؛ و$+1$ يعوض $-1$.`), 'algebra'),
            no(L(R`Non : une primitive de $\ln x$ est $\dfrac1x$`, R`No: an antiderivative of $\ln x$ is $\dfrac1x$`, R`لا: دالة أصلية لـ $\ln x$ هي $\dfrac1x$`), L(R`$\frac1x$ est la dérivée de $\ln x$, pas une primitive.`, R`$\frac1x$ is the derivative of $\ln x$, not an antiderivative.`, R`$\frac1x$ مشتقة $\ln x$ وليست دالة أصلية لها.`), 'derive-vs-primitive'),
            no(L(R`On ne peut pas savoir sans connaître la méthode utilisée`, R`You cannot tell without knowing the method used`, R`لا يمكن المعرفة دون معرفة الطريقة المستعملة`), L(R`Il suffit de dériver $F$ : la méthode qui a produit $F$ importe peu.`, R`Just differentiate $F$: the method that produced $F$ does not matter.`, R`يكفي اشتقاق $F$: الطريقة التي أنتجت $F$ لا تهم.`), 'definition')
          ], answer: 0,
          explanation: L(R`$(x\ln x)'=\ln x+1$, donc $F'(x)=\ln x+1-1=\ln x$. La vérification par dérivation suffit, même sans savoir trouver $F$.`, R`$(x\ln x)'=\ln x+1$, so $F'(x)=\ln x+1-1=\ln x$. Checking by differentiation is enough, even without knowing how to find $F$.`, R`$(x\ln x)'=\ln x+1$ إذن $F'(x)=\ln x+1-1=\ln x$. التحقق بالاشتقاق يكفي حتى دون معرفة كيفية إيجاد $F$.`) },
        { id: 'p13-a2', difficulty: 2, skill: L('Toutes les primitives', 'All the antiderivatives', 'جميع الدوال الأصلية'),
          stem: L(R`On demande <strong>toutes</strong> les primitives de $f(x)=\dfrac1x$ sur $]-\infty,0[$. Quelle réponse est complète ?`, R`You are asked for <strong>all</strong> the antiderivatives of $f(x)=\dfrac1x$ on $]-\infty,0[$. Which answer is complete?`, R`نطلب <strong>جميع</strong> الدوال الأصلية لـ $f(x)=\dfrac1x$ على $]-\infty,0[$. أي جواب كامل؟`),
          options: [
            ok(same(R`$F(x)=\ln(-x)+c,\ c\in\mathbb R$`)),
            no(same(R`$F(x)=\ln(-x)$`), L(R`C’est une primitive, pas toutes : il manque $+c$.`, R`That is one antiderivative, not all: $+c$ is missing.`, R`هذه دالة أصلية واحدة وليست كلها: تنقص $+c$.`), 'missing-constant'),
            no(same(R`$F(x)=\ln x+c,\ c\in\mathbb R$`), L(R`$\ln x$ n’existe pas pour $x< 0$.`, R`$\ln x$ does not exist for $x< 0$.`, R`$\ln x$ غير موجودة عندما $x< 0$.`), 'interval'),
            no(same(R`$F(x)=-\ln(-x)+c,\ c\in\mathbb R$`), L(R`$(-\ln(-x))'=-\frac1x$ : erreur de signe.`, R`$(-\ln(-x))'=-\frac1x$: sign error.`, R`$(-\ln(-x))'=-\frac1x$: خطأ في الإشارة.`), 'log-abs')
          ], answer: 0,
          explanation: L(R`Sur $]-\infty,0[$ : $|x|=-x$ et toutes les primitives sont $\ln(-x)+c$.`, R`On $]-\infty,0[$: $|x|=-x$ and all the antiderivatives are $\ln(-x)+c$.`, R`على $]-\infty,0[$: $|x|=-x$ وجميع الدوال الأصلية هي $\ln(-x)+c$.`) }
      ],
      mastery: [
        { id: 'p13-m1', difficulty: 3, skill: L('Diagnostiquer une erreur', 'Diagnosing a mistake', 'تشخيص خطأ'),
          stem: L(R`Un élève écrit : « une primitive de $\dfrac{1}{2x+1}$ sur $\left]-\dfrac12,+\infty\right[$ est $\ln(2x+1)$ ». En dérivant, il trouve $\dfrac{2}{2x+1}$. Que conclure ?`, R`A student writes: “an antiderivative of $\dfrac{1}{2x+1}$ on $\left]-\dfrac12,+\infty\right[$ is $\ln(2x+1)$”. Differentiating, they find $\dfrac{2}{2x+1}$. What do you conclude?`, R`كتب تلميذ: «دالة أصلية لـ $\dfrac{1}{2x+1}$ على $\left]-\dfrac12,+\infty\right[$ هي $\ln(2x+1)$». وعند الاشتقاق وجد $\dfrac{2}{2x+1}$. ماذا نستنتج؟`),
          options: [
            ok(L(R`Il a oublié le facteur $\dfrac12$ : la primitive est $\dfrac12\ln(2x+1)$`, R`They forgot the factor $\dfrac12$: the antiderivative is $\dfrac12\ln(2x+1)$`, R`نسي المعامل $\dfrac12$: الدالة الأصلية هي $\dfrac12\ln(2x+1)$`)),
            no(L(R`Il a oublié la constante $c$`, R`They forgot the constant $c$`, R`نسي الثابتة $c$`), L(R`Une constante ne change pas la dérivée : elle ne peut pas corriger un facteur $2$.`, R`A constant does not change the derivative: it cannot fix a factor $2$.`, R`الثابتة لا تغير المشتقة: لا يمكنها تصحيح معامل $2$.`), 'missing-constant'),
            no(L(R`Il a oublié la valeur absolue`, R`They forgot the absolute value`, R`نسي القيمة المطلقة`), L(R`Sur cet intervalle $2x+1>0$ : la valeur absolue ne change rien.`, R`On this interval $2x+1>0$: the absolute value changes nothing.`, R`على هذا المجال $2x+1>0$: القيمة المطلقة لا تغير شيئا.`), 'log-abs'),
            no(L(R`La bonne primitive est $2\ln(2x+1)$`, R`The right antiderivative is $2\ln(2x+1)$`, R`الدالة الأصلية الصحيحة هي $2\ln(2x+1)$`), L(R`Sa dérivée serait $\frac{4}{2x+1}$ : il faut diviser par $2$, pas multiplier.`, R`Its derivative would be $\frac{4}{2x+1}$: divide by $2$, do not multiply.`, R`مشتقتها $\frac{4}{2x+1}$: يجب القسمة على $2$ لا الضرب.`), 'chain-factor')
          ], answer: 0,
          explanation: L(R`La dérivée obtenue est le double de $f$ : on divise $F$ par $2$. $\left(\frac12\ln(2x+1)\right)'=\frac12\cdot\frac{2}{2x+1}=\frac{1}{2x+1}$.`, R`The derivative obtained is twice $f$: divide $F$ by $2$. $\left(\frac12\ln(2x+1)\right)'=\frac12\cdot\frac{2}{2x+1}=\frac{1}{2x+1}$.`, R`المشتقة المحصل عليها ضعف $f$: نقسم $F$ على $2$. $\left(\frac12\ln(2x+1)\right)'=\frac12\cdot\frac{2}{2x+1}=\frac{1}{2x+1}$.`) },
        { id: 'p13-m2', difficulty: 3, skill: L('Intervalle et constantes', 'Interval and constants', 'المجال والثوابت'),
          stem: L(R`$F(x)=\ln|x|$ sur $\mathbb R^*$. Quelle affirmation est vraie ?`, R`$F(x)=\ln|x|$ on $\mathbb R^*$. Which statement is true?`, R`$F(x)=\ln|x|$ على $\mathbb R^*$. أي العبارات صحيحة؟`),
          options: [
            ok(L(R`$\mathbb R^*$ n’est pas un intervalle : sur chacun de $]-\infty,0[$ et $]0,+\infty[$, on peut choisir une constante différente`, R`$\mathbb R^*$ is not an interval: on each of $]-\infty,0[$ and $]0,+\infty[$ a different constant may be chosen`, R`$\mathbb R^*$ ليس مجالا: على كل من $]-\infty,0[$ و$]0,+\infty[$ يمكن اختيار ثابتة مختلفة`)),
            no(L(R`Les primitives de $\dfrac1x$ sur $\mathbb R^*$ sont exactement $\ln|x|+c$`, R`The antiderivatives of $\dfrac1x$ on $\mathbb R^*$ are exactly $\ln|x|+c$`, R`الدوال الأصلية لـ $\dfrac1x$ على $\mathbb R^*$ هي بالضبط $\ln|x|+c$`), L(R`Il y en a d’autres : par exemple $\ln|x|$ pour $x>0$ et $\ln|x|+5$ pour $x< 0$.`, R`There are others: for instance $\ln|x|$ for $x>0$ and $\ln|x|+5$ for $x< 0$.`, R`توجد أخرى: مثلا $\ln|x|$ من أجل $x>0$ و$\ln|x|+5$ من أجل $x< 0$.`), 'interval'),
            no(L(R`$\ln|x|$ n’est pas une primitive de $\dfrac1x$ sur $]-\infty,0[$`, R`$\ln|x|$ is not an antiderivative of $\dfrac1x$ on $]-\infty,0[$`, R`$\ln|x|$ ليست دالة أصلية لـ $\dfrac1x$ على $]-\infty,0[$`), L(R`Elle l’est : $(\ln(-x))'=\frac1x$.`, R`It is: $(\ln(-x))'=\frac1x$.`, R`بل هي كذلك: $(\ln(-x))'=\frac1x$.`), 'log-abs'),
            no(L(R`$\dfrac1x$ n’a pas de primitive car elle n’est pas définie en $0$`, R`$\dfrac1x$ has no antiderivative because it is not defined at $0$`, R`$\dfrac1x$ لا تقبل دالة أصلية لأنها غير معرفة في $0$`), L(R`Elle est continue sur chacun des deux intervalles, donc y admet des primitives.`, R`It is continuous on each of the two intervals, so it has antiderivatives there.`, R`إنها متصلة على كل من المجالين، إذن تقبل دوالا أصلية عليهما.`), 'existence')
          ], answer: 0,
          explanation: L(R`Le théorème « $F+c$ » vaut sur un <strong>intervalle</strong>. Sur $\mathbb R^*$, réunion de deux intervalles, il y a une constante par morceau : d’où l’importance de toujours préciser l’intervalle.`, R`The “$F+c$” theorem holds on an <strong>interval</strong>. On $\mathbb R^*$, a union of two intervals, there is one constant per piece: hence the importance of always stating the interval.`, R`مبرهنة «$F+c$» صالحة على <strong>مجال</strong>. وعلى $\mathbb R^*$، اتحاد مجالين، توجد ثابتة لكل جزء: ومن هنا أهمية تحديد المجال دائما.`) }
      ]
    }
  };
})(window.SUITES);
