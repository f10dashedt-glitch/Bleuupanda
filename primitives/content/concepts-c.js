/* Les primitives · concepts p9–p11: the forms u'u^r, u'/u, and the other composite forms (u'e^u, u'a^u, u'cos u,
   u'sin u, u'(1+tan²u), u'/(1+u²), u'×(v'∘u)). Pre-authored; every antiderivative is rechecked by tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  const T = (s) => s.replace(/<table class="su-table">/g, '<div class="su-table-wrap"><table class="su-table">').replace(/<\/table>/g, '</table></div>');
  S.concepts = S.concepts || {};

  /* ───────── p9 · Forme u'u^r ───────── */
  S.concepts.p9 = {
    sci: L(T(
R`<p><strong>Le principe de toute la partie C.</strong> Si $u$ est dérivable, $(g\circ u)'=u'\times(g'\circ u)$. Donc une expression de la forme $u'\times(g'\circ u)$ a pour primitive $g\circ u$. Il faut <strong>repérer $u$</strong> et <strong>vérifier que $u'$ est bien là</strong> (à une constante multiplicative près).</p>
<p><strong>Tableau (poster §05).</strong> $u$ dérivable sur $I$ :</p>
<table class="su-table"><thead><tr><th>forme de $f$</th><th>primitives</th><th>condition</th></tr></thead><tbody>
<tr><td>$u'u^n$, $n\in\mathbb N$</td><td>$\dfrac{u^{n+1}}{n+1}+c$</td><td>—</td></tr>
<tr><td>$\dfrac{u'}{u^2}$</td><td>$-\dfrac1u+c$</td><td>$u(x)\neq0$</td></tr>
<tr><td>$\dfrac{u'}{2\sqrt u}$</td><td>$\sqrt u+c$</td><td>$u(x)>0$</td></tr>
<tr><td>$u'\sqrt[n]u$, $n\ge2$</td><td>$\dfrac{n}{n+1}\sqrt[n]{u^{n+1}}+c$</td><td>$u(x)>0$</td></tr>
<tr><td>$u'u^r$, $r\in\mathbb Q\setminus\{-1\}$</td><td>$\dfrac{u^{r+1}}{r+1}+c$</td><td>$u(x)>0$</td></tr>
</tbody></table>
<p><strong>Pourquoi.</strong> $\left(\frac{u^{r+1}}{r+1}\right)'=\frac{(r+1)u'u^r}{r+1}=u'u^r$. C’est la règle des puissances, avec $u$ à la place de $x$ et le facteur $u'$ en plus.</p>
<p><strong>Ajuster la constante.</strong> Si l’on trouve $k\,u'$ au lieu de $u'$, on sort $k$ par linéarité. Exemple : $\frac{x}{(x^2+1)^2}$ avec $u=x^2+1$, $u'=2x$ : $x=\frac12u'$, donc une primitive est $\frac12\cdot\left(-\frac{1}{x^2+1}\right)$.</p>
<p><strong>Si $u'$ manque vraiment</strong> (pas seulement un facteur constant), la forme ne s’applique pas : il faut une autre méthode.</p>`),
T(R`<p><strong>The principle of all of part C.</strong> If $u$ is differentiable, $(g\circ u)'=u'\times(g'\circ u)$. So an expression of the form $u'\times(g'\circ u)$ has antiderivative $g\circ u$. You must <strong>spot $u$</strong> and <strong>check that $u'$ is really there</strong> (up to a constant factor).</p>
<p><strong>Table (poster §05).</strong> $u$ differentiable on $I$:</p>
<table class="su-table"><thead><tr><th>form of $f$</th><th>antiderivatives</th><th>condition</th></tr></thead><tbody>
<tr><td>$u'u^n$, $n\in\mathbb N$</td><td>$\dfrac{u^{n+1}}{n+1}+c$</td><td>—</td></tr>
<tr><td>$\dfrac{u'}{u^2}$</td><td>$-\dfrac1u+c$</td><td>$u(x)\neq0$</td></tr>
<tr><td>$\dfrac{u'}{2\sqrt u}$</td><td>$\sqrt u+c$</td><td>$u(x)>0$</td></tr>
<tr><td>$u'\sqrt[n]u$, $n\ge2$</td><td>$\dfrac{n}{n+1}\sqrt[n]{u^{n+1}}+c$</td><td>$u(x)>0$</td></tr>
<tr><td>$u'u^r$, $r\in\mathbb Q\setminus\{-1\}$</td><td>$\dfrac{u^{r+1}}{r+1}+c$</td><td>$u(x)>0$</td></tr>
</tbody></table>
<p><strong>Why.</strong> $\left(\frac{u^{r+1}}{r+1}\right)'=\frac{(r+1)u'u^r}{r+1}=u'u^r$. It is the power rule, with $u$ in place of $x$ and the extra factor $u'$.</p>
<p><strong>Adjusting the constant.</strong> If you find $k\,u'$ instead of $u'$, take $k$ out by linearity. Example: $\frac{x}{(x^2+1)^2}$ with $u=x^2+1$, $u'=2x$: $x=\frac12u'$, so an antiderivative is $\frac12\cdot\left(-\frac{1}{x^2+1}\right)$.</p>
<p><strong>If $u'$ is really missing</strong> (not just a constant factor), the form does not apply: another method is needed.</p>`),
T(R`<p><strong>مبدأ الجزء ج كله.</strong> إذا كانت $u$ قابلة للاشتقاق فإن $(g\circ u)'=u'\times(g'\circ u)$. إذن تعبير على الشكل $u'\times(g'\circ u)$ دالته الأصلية $g\circ u$. يجب <strong>تحديد $u$</strong> و<strong>التحقق من وجود $u'$</strong> (بتقريب معامل ثابت).</p>
<p><strong>جدول (الملصق §05).</strong> $u$ قابلة للاشتقاق على $I$:</p>
<table class="su-table"><thead><tr><th>شكل $f$</th><th>الدوال الأصلية</th><th>الشرط</th></tr></thead><tbody>
<tr><td>$u'u^n$، $n\in\mathbb N$</td><td>$\dfrac{u^{n+1}}{n+1}+c$</td><td>—</td></tr>
<tr><td>$\dfrac{u'}{u^2}$</td><td>$-\dfrac1u+c$</td><td>$u(x)\neq0$</td></tr>
<tr><td>$\dfrac{u'}{2\sqrt u}$</td><td>$\sqrt u+c$</td><td>$u(x)>0$</td></tr>
<tr><td>$u'\sqrt[n]u$، $n\ge2$</td><td>$\dfrac{n}{n+1}\sqrt[n]{u^{n+1}}+c$</td><td>$u(x)>0$</td></tr>
<tr><td>$u'u^r$، $r\in\mathbb Q\setminus\{-1\}$</td><td>$\dfrac{u^{r+1}}{r+1}+c$</td><td>$u(x)>0$</td></tr>
</tbody></table>
<p><strong>لماذا.</strong> $\left(\frac{u^{r+1}}{r+1}\right)'=\frac{(r+1)u'u^r}{r+1}=u'u^r$. إنها قاعدة القوى مع $u$ مكان $x$ والعامل $u'$ زيادة.</p>
<p><strong>تعديل الثابتة.</strong> إذا وجدنا $k\,u'$ بدل $u'$ نخرج $k$ بالخطية. مثال: $\frac{x}{(x^2+1)^2}$ مع $u=x^2+1$ و$u'=2x$: $x=\frac12u'$ إذن دالة أصلية هي $\frac12\cdot\left(-\frac{1}{x^2+1}\right)$.</p>
<p><strong>إذا كانت $u'$ غائبة فعلا</strong> (وليس مجرد معامل ثابت) فالشكل لا يطبق: تلزم طريقة أخرى.</p>`)),
    child: L(
R`<p>Une forme composée, c’est une poupée russe : une fonction $u$ cachée à l’intérieur d’une puissance.</p>
<p>Pour l’ouvrir, il faut une clé : la dérivée $u'$ doit être posée à côté, en facteur. Si la clé est là, tu primitives comme si $u$ était $x$.</p>
<p>Si la clé est là mais avec un mauvais nombre (par exemple $x$ au lieu de $2x$), tu corriges le nombre. Si la clé n’est pas là du tout, cette poupée ne s’ouvre pas comme ça.</p>`,
R`<p>A composite form is a Russian doll: a function $u$ hidden inside a power.</p>
<p>To open it you need a key: the derivative $u'$ must be sitting next to it, as a factor. If the key is there, antidifferentiate as if $u$ were $x$.</p>
<p>If the key is there but with the wrong number (say $x$ instead of $2x$), fix the number. If the key is not there at all, this doll does not open that way.</p>`,
R`<p>الشكل المركب دمية روسية: دالة $u$ مختبئة داخل قوة.</p>
<p>لفتحها يلزم مفتاح: يجب أن تكون المشتقة $u'$ موضوعة بجانبها كعامل. إذا كان المفتاح موجودا نبحث عن دالة أصلية كأن $u$ هي $x$.</p>
<p>وإذا كان المفتاح موجودا لكن بعدد خاطئ (مثلا $x$ بدل $2x$) نصحح العدد. وإذا لم يكن موجودا إطلاقا فهذه الدمية لا تفتح بهذه الطريقة.</p>`),
    stages: {
      understand: [
        { id: 'p9-u1', difficulty: 1, skill: L('La forme $u\'u^n$', 'The form $u\'u^n$', 'الشكل $u\'u^n$'),
          stem: L(R`Une primitive de $u'u^n$ ($n\in\mathbb N$) est :`, R`An antiderivative of $u'u^n$ ($n\in\mathbb N$) is:`, R`دالة أصلية لـ $u'u^n$ ($n\in\mathbb N$) هي:`),
          options: [
            ok(same(R`$\dfrac{u^{n+1}}{n+1}$`)),
            no(same(R`$u'\,\dfrac{u^{n+1}}{n+1}$`), L(R`Le facteur $u'$ « disparaît » dans la primitive : il est produit par la dérivation de $u^{n+1}$.`, R`The factor $u'$ “disappears” in the antiderivative: differentiating $u^{n+1}$ produces it.`, R`العامل $u'$ «يختفي» في الدالة الأصلية: اشتقاق $u^{n+1}$ هو الذي ينتجه.`), 'chain-factor'),
            no(same(R`$u^{n+1}$`), L(R`$(u^{n+1})'=(n+1)u'u^n$ : il faut diviser par $n+1$.`, R`$(u^{n+1})'=(n+1)u'u^n$: divide by $n+1$.`, R`$(u^{n+1})'=(n+1)u'u^n$: يجب القسمة على $n+1$.`), 'power-rule'),
            no(same(R`$n\,u'u^{n-1}$`), L(R`L’exposant doit monter, pas descendre : c’est une formule de dérivée.`, R`The exponent must go up, not down: that is a derivative formula.`, R`الأس يجب أن يرتفع لا أن ينزل: هذه صيغة مشتقة.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$\left(\frac{u^{n+1}}{n+1}\right)'=\frac{(n+1)u'u^n}{n+1}=u'u^n$.`, R`$\left(\frac{u^{n+1}}{n+1}\right)'=\frac{(n+1)u'u^n}{n+1}=u'u^n$.`, R`$\left(\frac{u^{n+1}}{n+1}\right)'=\frac{(n+1)u'u^n}{n+1}=u'u^n$.`) },
        { id: 'p9-u2', difficulty: 1, skill: L('Reconnaître $u$ et $u\'$', 'Spotting $u$ and $u\'$', 'التعرف على $u$ و$u\'$'),
          stem: L(R`Une primitive de $f(x)=2x\,(x^2+1)^3$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=2x\,(x^2+1)^3$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=2x\,(x^2+1)^3$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac{(x^2+1)^4}{4}$`)),
            no(same(R`$F(x)=x^2\,\dfrac{(x^2+1)^4}{4}$`), L(R`On a primitivé chaque facteur : pas de règle produit. $2x$ est $u'$, il ne se primitive pas à part.`, R`Each factor was antidifferentiated: there is no product rule. $2x$ is $u'$; it is not antidifferentiated separately.`, R`بحثت عن دالة أصلية لكل عامل: لا قاعدة للجداء. $2x$ هي $u'$ ولا يبحث لها عن دالة أصلية منفصلة.`), 'product-rule'),
            no(same(R`$F(x)=2x\,\dfrac{(x^2+1)^4}{4}$`), L(R`On a gardé $u'=2x$ devant : sa dérivée n’est plus $f$.`, R`$u'=2x$ was kept in front: its derivative is no longer $f$.`, R`احتفظت بـ $u'=2x$ في المقدمة: مشتقتها لم تعد $f$.`), 'chain-factor'),
            no(same(R`$F(x)=6x\,(x^2+1)^2$`), L(R`C’est la dérivée de $(x^2+1)^3$, pas une primitive de $f$.`, R`That is the derivative of $(x^2+1)^3$, not an antiderivative of $f$.`, R`هذه مشتقة $(x^2+1)^3$ وليست دالة أصلية لـ $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$u=x^2+1$, $u'=2x$ : $f=u'u^3$, d’où $F=\frac{u^4}{4}=\frac{(x^2+1)^4}{4}$.`, R`$u=x^2+1$, $u'=2x$: $f=u'u^3$, hence $F=\frac{u^4}{4}=\frac{(x^2+1)^4}{4}$.`, R`$u=x^2+1$ و$u'=2x$: $f=u'u^3$ ومنه $F=\frac{u^4}{4}=\frac{(x^2+1)^4}{4}$.`) },
        { id: 'p9-u3', difficulty: 2, skill: L('$\\frac{u\'}{u^2}$ ou $\\frac{u\'}{u}$ ?', '$\\frac{u\'}{u^2}$ or $\\frac{u\'}{u}$?', '$\\frac{u\'}{u^2}$ أم $\\frac{u\'}{u}$؟'),
          stem: L(R`Pour $f(x)=\dfrac{2x}{(x^2+1)^2}$ sur $\mathbb R$, quelle forme reconnaît-on, et quelle primitive ?`, R`For $f(x)=\dfrac{2x}{(x^2+1)^2}$ on $\mathbb R$, which form do you recognise, and which antiderivative?`, R`بالنسبة لـ $f(x)=\dfrac{2x}{(x^2+1)^2}$ على $\mathbb R$، أي شكل نتعرف عليه، وما الدالة الأصلية؟`),
          options: [
            ok(L(R`$\dfrac{u'}{u^2}$ avec $u=x^2+1$ : $F(x)=-\dfrac{1}{x^2+1}$`, R`$\dfrac{u'}{u^2}$ with $u=x^2+1$: $F(x)=-\dfrac{1}{x^2+1}$`, R`$\dfrac{u'}{u^2}$ مع $u=x^2+1$: $F(x)=-\dfrac{1}{x^2+1}$`)),
            no(L(R`$\dfrac{u'}{u}$ : $F(x)=\ln(x^2+1)$`, R`$\dfrac{u'}{u}$: $F(x)=\ln(x^2+1)$`, R`$\dfrac{u'}{u}$: $F(x)=\ln(x^2+1)$`), L(R`Le dénominateur est $u^2$, pas $u$ : exposant $-2$, pas $-1$. Pas de logarithme.`, R`The denominator is $u^2$, not $u$: exponent $-2$, not $-1$. No logarithm.`, R`المقام $u^2$ وليس $u$: الأس $-2$ وليس $-1$. لا لوغاريتم.`), 'log-abs'),
            no(L(R`$u'u^2$ : $F(x)=\dfrac{(x^2+1)^3}{3}$`, R`$u'u^2$: $F(x)=\dfrac{(x^2+1)^3}{3}$`, R`$u'u^2$: $F(x)=\dfrac{(x^2+1)^3}{3}$`), L(R`$u^2$ est au dénominateur : c’est $u'u^{-2}$, pas $u'u^2$.`, R`$u^2$ is in the denominator: it is $u'u^{-2}$, not $u'u^2$.`, R`$u^2$ في المقام: إنه $u'u^{-2}$ وليس $u'u^2$.`), 'form-recognition'),
            no(L(R`Aucune forme du tableau`, R`No form from the table`, R`لا شكل من الجدول`), L(R`$2x$ est exactement la dérivée de $x^2+1$ : la forme $\frac{u'}{u^2}$ s’applique.`, R`$2x$ is exactly the derivative of $x^2+1$: the form $\frac{u'}{u^2}$ applies.`, R`$2x$ هي بالضبط مشتقة $x^2+1$: الشكل $\frac{u'}{u^2}$ يطبق.`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$u=x^2+1$, $u'=2x$ : $f=\frac{u'}{u^2}$, primitive $-\frac1u=-\frac{1}{x^2+1}$ ($u$ ne s’annule pas).`, R`$u=x^2+1$, $u'=2x$: $f=\frac{u'}{u^2}$, antiderivative $-\frac1u=-\frac{1}{x^2+1}$ ($u$ never vanishes).`, R`$u=x^2+1$ و$u'=2x$: $f=\frac{u'}{u^2}$ ودالتها الأصلية $-\frac1u=-\frac{1}{x^2+1}$ ($u$ لا تنعدم).`) }
      ],
      apply: [
        { id: 'p9-a1', difficulty: 2, skill: L('Avec $u=\\sin x$', 'With $u=\\sin x$', 'مع $u=\\sin x$'),
          stem: L(R`Une primitive de $f(x)=\cos x\,\sin^3x$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\cos x\,\sin^3x$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\cos x\,\sin^3x$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac{\sin^4x}{4}$`)),
            no(same(R`$F(x)=-\dfrac{\cos^4x}{4}$`), L(R`Ici $u=\sin x$ (puissance $3$) et $u'=\cos x$. Prendre $u=\cos x$ ne marche pas.`, R`Here $u=\sin x$ (power $3$) and $u'=\cos x$. Taking $u=\cos x$ does not work.`, R`هنا $u=\sin x$ (القوة $3$) و$u'=\cos x$. أخذ $u=\cos x$ لا يصلح.`), 'form-recognition'),
            no(same(R`$F(x)=\dfrac{\sin^4x}{4}\cos x$`), L(R`Le facteur $u'=\cos x$ ne reste pas dans la primitive.`, R`The factor $u'=\cos x$ does not stay in the antiderivative.`, R`العامل $u'=\cos x$ لا يبقى في الدالة الأصلية.`), 'chain-factor'),
            no(same(R`$F(x)=\dfrac{\sin^4x}{3}$`), L(R`On divise par le nouvel exposant $4$.`, R`Divide by the new exponent $4$.`, R`نقسم على الأس الجديد $4$.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$u=\sin x$, $u'=\cos x$ : $f=u'u^3$, $F=\frac{u^4}{4}=\frac{\sin^4x}{4}$.`, R`$u=\sin x$, $u'=\cos x$: $f=u'u^3$, $F=\frac{u^4}{4}=\frac{\sin^4x}{4}$.`, R`$u=\sin x$ و$u'=\cos x$: $f=u'u^3$ و$F=\frac{u^4}{4}=\frac{\sin^4x}{4}$.`) },
        { id: 'p9-a2', difficulty: 2, skill: L('Racine et ajustement', 'Root and adjustment', 'جذر وتعديل'),
          stem: L(R`Une primitive de $f(x)=\dfrac{x}{\sqrt{x^2+1}}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\dfrac{x}{\sqrt{x^2+1}}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{x}{\sqrt{x^2+1}}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\sqrt{x^2+1}$`)),
            no(same(R`$F(x)=2\sqrt{x^2+1}$`), L(R`$\frac{x}{\sqrt u}=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$ exactement : pas de facteur $2$ à ajouter.`, R`$\frac{x}{\sqrt u}=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$ exactly: no factor $2$ to add.`, R`$\frac{x}{\sqrt u}=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$ بالضبط: لا معامل $2$ يضاف.`), 'chain-factor'),
            no(same(R`$F(x)=\dfrac12\ln(x^2+1)$`), L(R`Le dénominateur est $\sqrt u$, pas $u$ : la forme est $\frac{u'}{2\sqrt u}$, sans logarithme.`, R`The denominator is $\sqrt u$, not $u$: the form is $\frac{u'}{2\sqrt u}$, with no logarithm.`, R`المقام $\sqrt u$ وليس $u$: الشكل $\frac{u'}{2\sqrt u}$ بدون لوغاريتم.`), 'form-recognition'),
            no(same(R`$F(x)=\dfrac{1}{(x^2+1)\sqrt{x^2+1}}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$u=x^2+1>0$, $u'=2x$ : $f=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$, donc $F=\sqrt u=\sqrt{x^2+1}$.`, R`$u=x^2+1>0$, $u'=2x$: $f=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$, so $F=\sqrt u=\sqrt{x^2+1}$.`, R`$u=x^2+1>0$ و$u'=2x$: $f=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$ إذن $F=\sqrt u=\sqrt{x^2+1}$.`) }
      ],
      mastery: [
        { id: 'p9-m1', difficulty: 3, skill: L('$\\frac{\\ln x}{x}$', '$\\frac{\\ln x}{x}$', '$\\frac{\\ln x}{x}$'),
          stem: L(R`Une primitive de $f(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=\dfrac{\ln x}{x}$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{\ln x}{x}$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac{(\ln x)^2}{2}$`)),
            no(same(R`$F(x)=\ln(\ln x)$`), L(R`Ce serait une primitive de $\frac{1}{x\ln x}$ (forme $\frac{u'}{u}$). Ici $\ln x$ est au numérateur : $u'u$.`, R`That would be an antiderivative of $\frac{1}{x\ln x}$ (form $\frac{u'}{u}$). Here $\ln x$ is in the numerator: $u'u$.`, R`هذه دالة أصلية لـ $\frac{1}{x\ln x}$ (الشكل $\frac{u'}{u}$). وهنا $\ln x$ في البسط: $u'u$.`), 'form-recognition'),
            no(same(R`$F(x)=\dfrac{1-\ln x}{x^2}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac{(\ln x)^2}{2x}$`), L(R`Le facteur $\frac1x=u'$ ne reste pas dans la primitive.`, R`The factor $\frac1x=u'$ does not stay in the antiderivative.`, R`العامل $\frac1x=u'$ لا يبقى في الدالة الأصلية.`), 'chain-factor')
          ], answer: 0,
          explanation: L(R`$u=\ln x$, $u'=\frac1x$ : $f=u'u$, $F=\frac{u^2}{2}=\frac12(\ln x)^2$ (poster §07).`, R`$u=\ln x$, $u'=\frac1x$: $f=u'u$, $F=\frac{u^2}{2}=\frac12(\ln x)^2$ (poster §07).`, R`$u=\ln x$ و$u'=\frac1x$: $f=u'u$ و$F=\frac{u^2}{2}=\frac12(\ln x)^2$ (الملصق §07).`) },
        { id: 'p9-m2', difficulty: 3, skill: L('Puissance négative de $ax+b$', 'Negative power of $ax+b$', 'قوة سالبة لـ $ax+b$'),
          stem: L(R`Une primitive de $f(x)=\dfrac{1}{(2x+1)^3}$ sur $\left]-\dfrac12,+\infty\right[$ est :`, R`An antiderivative of $f(x)=\dfrac{1}{(2x+1)^3}$ on $\left]-\dfrac12,+\infty\right[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{1}{(2x+1)^3}$ على $\left]-\dfrac12,+\infty\right[$ هي:`),
          options: [
            ok(same(R`$F(x)=-\dfrac{1}{4(2x+1)^2}$`)),
            no(same(R`$F(x)=-\dfrac{1}{2(2x+1)^2}$`), L(R`$u'=2$ est absent : $f=\frac12u'u^{-3}$. Il manque ce $\frac12$.`, R`$u'=2$ is absent: $f=\frac12u'u^{-3}$. That $\frac12$ is missing.`, R`$u'=2$ غائبة: $f=\frac12u'u^{-3}$. ينقص هذا $\frac12$.`), 'chain-factor'),
            no(same(R`$F(x)=\ln\left((2x+1)^3\right)$`), L(R`Le logarithme n’est que pour l’exposant $-1$ ; ici l’exposant est $-3$.`, R`The logarithm is only for exponent $-1$; here the exponent is $-3$.`, R`اللوغاريتم خاص بالأس $-1$؛ وهنا الأس $-3$.`), 'log-abs'),
            no(same(R`$F(x)=-\dfrac{6}{(2x+1)^4}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$u=2x+1$, $u'=2$ : $f=\frac12u'u^{-3}$, $F=\frac12\cdot\frac{u^{-2}}{-2}=-\frac{1}{4(2x+1)^2}$.`, R`$u=2x+1$, $u'=2$: $f=\frac12u'u^{-3}$, $F=\frac12\cdot\frac{u^{-2}}{-2}=-\frac{1}{4(2x+1)^2}$.`, R`$u=2x+1$ و$u'=2$: $f=\frac12u'u^{-3}$ و$F=\frac12\cdot\frac{u^{-2}}{-2}=-\frac{1}{4(2x+1)^2}$.`) }
      ]
    }
  };

  /* ───────── p10 · Forme u'/u ───────── */
  S.concepts.p10 = {
    sci: L(
R`<p><strong>Formule.</strong> Si $u$ est dérivable sur $I$ et <strong>ne s’annule pas</strong> sur $I$, une primitive de $\dfrac{u'}{u}$ sur $I$ est</p>
<p>$$\ln|u|+c.$$</p>
<p>Si de plus $u>0$ sur $I$, on écrit simplement $\ln u$.</p>
<p><strong>Pourquoi.</strong> Si $u>0$ : $(\ln u)'=\frac{u'}{u}$. Si $u< 0$ : $(\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}$. Les deux cas donnent $\ln|u|$.</p>
<p><strong>C’est le cas $r=-1$ de la forme $u'u^r$</strong> : la formule $\frac{u^{r+1}}{r+1}$ diviserait par $0$, d’où le logarithme (poster §05).</p>
<p><strong>Exemples (poster §07).</strong></p>
<ul><li>$\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}$ : primitive $\frac12\ln(x^2+1)$ sur $\mathbb R$.</li>
<li>$\tan x=\frac{\sin x}{\cos x}=-\frac{(\cos x)'}{\cos x}$ : primitive $-\ln(\cos x)$ sur $\left]-\frac\pi2,\frac\pi2\right[$, où $\cos x>0$.</li></ul>
<p><strong>Piège.</strong> $\frac{u'}{u^2}$ n’est pas de cette forme (exposant $-2$) : sa primitive est $-\frac1u$, sans logarithme.</p>`,
R`<p><strong>Formula.</strong> If $u$ is differentiable on $I$ and <strong>never vanishes</strong> on $I$, an antiderivative of $\dfrac{u'}{u}$ on $I$ is</p>
<p>$$\ln|u|+c.$$</p>
<p>If moreover $u>0$ on $I$, simply write $\ln u$.</p>
<p><strong>Why.</strong> If $u>0$: $(\ln u)'=\frac{u'}{u}$. If $u< 0$: $(\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}$. Both cases give $\ln|u|$.</p>
<p><strong>It is the case $r=-1$ of the form $u'u^r$</strong>: the formula $\frac{u^{r+1}}{r+1}$ would divide by $0$, hence the logarithm (poster §05).</p>
<p><strong>Examples (poster §07).</strong></p>
<ul><li>$\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}$: antiderivative $\frac12\ln(x^2+1)$ on $\mathbb R$.</li>
<li>$\tan x=\frac{\sin x}{\cos x}=-\frac{(\cos x)'}{\cos x}$: antiderivative $-\ln(\cos x)$ on $\left]-\frac\pi2,\frac\pi2\right[$, where $\cos x>0$.</li></ul>
<p><strong>Trap.</strong> $\frac{u'}{u^2}$ is not of this form (exponent $-2$): its antiderivative is $-\frac1u$, with no logarithm.</p>`,
R`<p><strong>الصيغة.</strong> إذا كانت $u$ قابلة للاشتقاق على $I$ و<strong>لا تنعدم</strong> على $I$ فإن دالة أصلية لـ $\dfrac{u'}{u}$ على $I$ هي</p>
<p>$$\ln|u|+c.$$</p>
<p>وإذا كانت علاوة على ذلك $u>0$ على $I$ نكتب ببساطة $\ln u$.</p>
<p><strong>لماذا.</strong> إذا كانت $u>0$: $(\ln u)'=\frac{u'}{u}$. وإذا كانت $u< 0$: $(\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}$. الحالتان تعطيان $\ln|u|$.</p>
<p><strong>إنها الحالة $r=-1$ من الشكل $u'u^r$</strong>: الصيغة $\frac{u^{r+1}}{r+1}$ تقسم على $0$، ومن هنا اللوغاريتم (الملصق §05).</p>
<p><strong>أمثلة (الملصق §07).</strong></p>
<ul><li>$\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}$: دالتها الأصلية $\frac12\ln(x^2+1)$ على $\mathbb R$.</li>
<li>$\tan x=\frac{\sin x}{\cos x}=-\frac{(\cos x)'}{\cos x}$: دالتها الأصلية $-\ln(\cos x)$ على $\left]-\frac\pi2,\frac\pi2\right[$ حيث $\cos x>0$.</li></ul>
<p><strong>فخ.</strong> $\frac{u'}{u^2}$ ليست من هذا الشكل (الأس $-2$): دالتها الأصلية $-\frac1u$ بدون لوغاريتم.</p>`),
    child: L(
R`<p>Une fraction dont le haut est exactement la dérivée du bas, c’est la signature du logarithme.</p>
<p>Regarde le bas, dérive-le dans ta tête, et compare avec le haut. S’ils correspondent (à un nombre près), la réponse est « $\ln$ du bas ».</p>
<p>La valeur absolue, c’est une ceinture de sécurité : le logarithme refuse les nombres négatifs, donc on protège le bas avec $|\ |$ s’il peut être négatif.</p>`,
R`<p>A fraction whose top is exactly the derivative of its bottom is the signature of the logarithm.</p>
<p>Look at the bottom, differentiate it in your head, and compare with the top. If they match (up to a number), the answer is “$\ln$ of the bottom”.</p>
<p>The absolute value is a seat belt: the logarithm refuses negative numbers, so protect the bottom with $|\ |$ if it can be negative.</p>`,
R`<p>كسر بسطه هو بالضبط مشتقة مقامه: هذا توقيع اللوغاريتم.</p>
<p>انظر إلى المقام واشتقه في ذهنك وقارن بالبسط. إذا تطابقا (بتقريب عدد) فالجواب «$\ln$ المقام».</p>
<p>والقيمة المطلقة حزام أمان: اللوغاريتم يرفض الأعداد السالبة، لذا نحمي المقام بـ $|\ |$ إذا كان يمكن أن يكون سالبا.</p>`),
    stages: {
      understand: [
        { id: 'p10-u1', difficulty: 1, skill: L('La forme $\\frac{u\'}{u}$', 'The form $\\frac{u\'}{u}$', 'الشكل $\\frac{u\'}{u}$'),
          stem: L(R`Sur un intervalle où $u$ ne s’annule pas, une primitive de $\dfrac{u'}{u}$ est :`, R`On an interval where $u$ never vanishes, an antiderivative of $\dfrac{u'}{u}$ is:`, R`على مجال لا تنعدم فيه $u$، دالة أصلية لـ $\dfrac{u'}{u}$ هي:`),
          options: [
            ok(same(R`$\ln|u|$`)),
            no(same(R`$-\dfrac1u$`), L(R`$-\frac1u$ est une primitive de $\frac{u'}{u^2}$, pas de $\frac{u'}{u}$.`, R`$-\frac1u$ is an antiderivative of $\frac{u'}{u^2}$, not of $\frac{u'}{u}$.`, R`$-\frac1u$ دالة أصلية لـ $\frac{u'}{u^2}$ وليس لـ $\frac{u'}{u}$.`), 'form-recognition'),
            no(same(R`$\ln|u'|$`), L(R`Le logarithme porte sur le dénominateur $u$, pas sur $u'$.`, R`The logarithm applies to the denominator $u$, not to $u'$.`, R`اللوغاريتم يخص المقام $u$ وليس $u'$.`), 'form-recognition'),
            no(same(R`$u'\ln|u|$`), L(R`Le facteur $u'$ ne reste pas dans la primitive : $(\ln|u|)'$ le produit déjà.`, R`The factor $u'$ does not stay in the antiderivative: $(\ln|u|)'$ already produces it.`, R`العامل $u'$ لا يبقى في الدالة الأصلية: $(\ln|u|)'$ تنتجه أصلا.`), 'chain-factor')
          ], answer: 0,
          explanation: L(R`$(\ln|u|)'=\frac{u'}{u}$ sur tout intervalle où $u\neq0$.`, R`$(\ln|u|)'=\frac{u'}{u}$ on any interval where $u\neq0$.`, R`$(\ln|u|)'=\frac{u'}{u}$ على كل مجال يكون فيه $u\neq0$.`) },
        { id: 'p10-u2', difficulty: 1, skill: L('Reconnaître $\\frac{u\'}{u}$', 'Recognising $\\frac{u\'}{u}$', 'التعرف على $\\frac{u\'}{u}$'),
          stem: L(R`Une primitive de $f(x)=\dfrac{2x}{x^2+1}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\dfrac{2x}{x^2+1}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{2x}{x^2+1}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\ln(x^2+1)$`)),
            no(same(R`$F(x)=-\dfrac{1}{x^2+1}$`), L(R`Ce serait la primitive de $\frac{2x}{(x^2+1)^2}$. Ici le dénominateur n’est pas au carré.`, R`That would be the antiderivative of $\frac{2x}{(x^2+1)^2}$. Here the denominator is not squared.`, R`هذه الدالة الأصلية لـ $\frac{2x}{(x^2+1)^2}$. وهنا المقام غير مربع.`), 'form-recognition'),
            no(same(R`$F(x)=x^2\ln(x^2+1)$`), L(R`On a primitivé le numérateur à part : pas de règle produit.`, R`The numerator was antidifferentiated separately: there is no product rule.`, R`بحثت عن دالة أصلية للبسط وحده: لا قاعدة للجداء.`), 'product-rule'),
            no(same(R`$F(x)=\dfrac{2(1-x^2)}{(x^2+1)^2}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$u=x^2+1>0$, $u'=2x$ : $F=\ln u=\ln(x^2+1)$ (pas besoin de valeur absolue).`, R`$u=x^2+1>0$, $u'=2x$: $F=\ln u=\ln(x^2+1)$ (no absolute value needed).`, R`$u=x^2+1>0$ و$u'=2x$: $F=\ln u=\ln(x^2+1)$ (لا حاجة للقيمة المطلقة).`) },
        { id: 'p10-u3', difficulty: 2, skill: L('Pourquoi la valeur absolue', 'Why the absolute value', 'لماذا القيمة المطلقة'),
          stem: L(R`Pourquoi écrit-on $\ln|u|$ et non $\ln u$ dans la formule générale ?`, R`Why do we write $\ln|u|$ and not $\ln u$ in the general formula?`, R`لماذا نكتب $\ln|u|$ وليس $\ln u$ في الصيغة العامة؟`),
          options: [
            ok(L(R`Parce que $u$ peut être négative sur l’intervalle : $\ln|u|$ existe dès que $u\neq0$, et sa dérivée vaut toujours $\dfrac{u'}{u}$`, R`Because $u$ may be negative on the interval: $\ln|u|$ exists as soon as $u\neq0$, and its derivative is always $\dfrac{u'}{u}$`, R`لأن $u$ يمكن أن تكون سالبة على المجال: $\ln|u|$ موجودة بمجرد أن $u\neq0$ ومشتقتها دائما $\dfrac{u'}{u}$`)),
            no(L(R`Par habitude : les deux écritures sont toujours équivalentes`, R`Out of habit: the two forms are always equivalent`, R`عادة فقط: الكتابتان متكافئتان دائما`), L(R`Si $u< 0$, $\ln u$ n’existe pas : les deux ne sont équivalentes que lorsque $u>0$.`, R`If $u< 0$, $\ln u$ does not exist: the two are only equivalent when $u>0$.`, R`إذا كانت $u< 0$ فإن $\ln u$ غير موجودة: لا تتكافآن إلا عندما $u>0$.`), 'log-abs'),
            no(L(R`Pour que la primitive soit positive`, R`So that the antiderivative is positive`, R`لكي تكون الدالة الأصلية موجبة`), L(R`$\ln|u|$ peut être négative (si $|u|< 1$). La valeur absolue sert à rendre le logarithme défini.`, R`$\ln|u|$ can be negative (if $|u|< 1$). The absolute value is there to make the logarithm defined.`, R`$\ln|u|$ يمكن أن تكون سالبة (إذا كان $|u|< 1$). القيمة المطلقة تجعل اللوغاريتم معرفا.`), 'log-abs'),
            no(L(R`Parce que $u'$ doit être positive`, R`Because $u'$ must be positive`, R`لأن $u'$ يجب أن تكون موجبة`), L(R`Le signe de $u'$ ne joue aucun rôle ; c’est le signe de $u$ qui compte.`, R`The sign of $u'$ plays no part; it is the sign of $u$ that matters.`, R`إشارة $u'$ لا دور لها؛ إشارة $u$ هي المهمة.`), 'log-abs')
          ], answer: 0,
          explanation: L(R`Si $u< 0$ : $(\ln(-u))'=\frac{u'}{u}$. La valeur absolue réunit les cas $u>0$ et $u< 0$ en une seule formule.`, R`If $u< 0$: $(\ln(-u))'=\frac{u'}{u}$. The absolute value merges the cases $u>0$ and $u< 0$ into one formula.`, R`إذا كانت $u< 0$: $(\ln(-u))'=\frac{u'}{u}$. القيمة المطلقة تجمع الحالتين $u>0$ و$u< 0$ في صيغة واحدة.`) }
      ],
      apply: [
        { id: 'p10-a1', difficulty: 2, skill: L('Primitive de $\\tan x$', 'Antiderivative of $\\tan x$', 'دالة أصلية لـ $\\tan x$'),
          stem: L(R`Une primitive de $f(x)=\tan x$ sur $\left]-\dfrac\pi2,\dfrac\pi2\right[$ est :`, R`An antiderivative of $f(x)=\tan x$ on $\left]-\dfrac\pi2,\dfrac\pi2\right[$ is:`, R`دالة أصلية لـ $f(x)=\tan x$ على $\left]-\dfrac\pi2,\dfrac\pi2\right[$ هي:`),
          options: [
            ok(same(R`$F(x)=-\ln(\cos x)$`)),
            no(same(R`$F(x)=\ln(\cos x)$`), L(R`$(\cos x)'=-\sin x$ : $\tan x=-\frac{u'}{u}$, d’où le signe moins.`, R`$(\cos x)'=-\sin x$: $\tan x=-\frac{u'}{u}$, hence the minus sign.`, R`$(\cos x)'=-\sin x$: $\tan x=-\frac{u'}{u}$ ومنه الإشارة السالبة.`), 'trig-sign'),
            no(same(R`$F(x)=1+\tan^2x$`), L(R`C’est la dérivée de $\tan x$.`, R`That is the derivative of $\tan x$.`, R`هذه مشتقة $\tan x$.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=-\ln|\sin x|$`), L(R`Le dénominateur de $\frac{\sin x}{\cos x}$ est $\cos x$ : c’est lui qui va dans le logarithme.`, R`The denominator of $\frac{\sin x}{\cos x}$ is $\cos x$: that is what goes into the logarithm.`, R`مقام $\frac{\sin x}{\cos x}$ هو $\cos x$: هو الذي يدخل في اللوغاريتم.`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$\tan x=\frac{\sin x}{\cos x}=-\frac{(\cos x)'}{\cos x}$ avec $\cos x>0$ sur cet intervalle : $F(x)=-\ln(\cos x)$.`, R`$\tan x=\frac{\sin x}{\cos x}=-\frac{(\cos x)'}{\cos x}$ with $\cos x>0$ on this interval: $F(x)=-\ln(\cos x)$.`, R`$\tan x=\frac{\sin x}{\cos x}=-\frac{(\cos x)'}{\cos x}$ مع $\cos x>0$ على هذا المجال: $F(x)=-\ln(\cos x)$.`) },
        { id: 'p10-a2', difficulty: 2, skill: L('$u=\\ln x$', '$u=\\ln x$', '$u=\\ln x$'),
          stem: L(R`Une primitive de $f(x)=\dfrac{1}{x\ln x}$ sur $]1,+\infty[$ est :`, R`An antiderivative of $f(x)=\dfrac{1}{x\ln x}$ on $]1,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{1}{x\ln x}$ على $]1,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=\ln(\ln x)$`)),
            no(same(R`$F(x)=\dfrac{(\ln x)^2}{2}$`), L(R`C’est la primitive de $\frac{\ln x}{x}$ ; ici $\ln x$ est au dénominateur.`, R`That is the antiderivative of $\frac{\ln x}{x}$; here $\ln x$ is in the denominator.`, R`هذه الدالة الأصلية لـ $\frac{\ln x}{x}$؛ وهنا $\ln x$ في المقام.`), 'form-recognition'),
            no(same(R`$F(x)=\ln(x\ln x)$`), L(R`Avec $u=x\ln x$, $u'=\ln x+1$, qui n’est pas au numérateur.`, R`With $u=x\ln x$, $u'=\ln x+1$, which is not in the numerator.`, R`مع $u=x\ln x$ لدينا $u'=\ln x+1$ وهي ليست في البسط.`), 'form-recognition'),
            no(same(R`$F(x)=-\dfrac{1}{\ln x}$`), L(R`Ce serait une primitive de $\frac{1}{x(\ln x)^2}$ (forme $\frac{u'}{u^2}$).`, R`That would be an antiderivative of $\frac{1}{x(\ln x)^2}$ (form $\frac{u'}{u^2}$).`, R`هذه دالة أصلية لـ $\frac{1}{x(\ln x)^2}$ (الشكل $\frac{u'}{u^2}$).`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$u=\ln x$, $u'=\frac1x$ : $f=\frac{u'}{u}$. Sur $]1,+\infty[$, $\ln x>0$ : $F=\ln(\ln x)$.`, R`$u=\ln x$, $u'=\frac1x$: $f=\frac{u'}{u}$. On $]1,+\infty[$, $\ln x>0$: $F=\ln(\ln x)$.`, R`$u=\ln x$ و$u'=\frac1x$: $f=\frac{u'}{u}$. وعلى $]1,+\infty[$ لدينا $\ln x>0$: $F=\ln(\ln x)$.`) }
      ],
      mastery: [
        { id: 'p10-m1', difficulty: 3, skill: L('$u$ négatif et ajustement', 'Negative $u$ and adjustment', '$u$ سالبة وتعديل'),
          stem: L(R`Une primitive de $f(x)=\dfrac{3}{2x-1}$ sur $\left]-\infty,\dfrac12\right[$ est :`, R`An antiderivative of $f(x)=\dfrac{3}{2x-1}$ on $\left]-\infty,\dfrac12\right[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{3}{2x-1}$ على $\left]-\infty,\dfrac12\right[$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac32\ln(1-2x)$`)),
            no(same(R`$F(x)=3\ln(1-2x)$`), L(R`$u'=2$ : $f=\frac32\cdot\frac{u'}{u}$. Le facteur $\frac12$ manque.`, R`$u'=2$: $f=\frac32\cdot\frac{u'}{u}$. The factor $\frac12$ is missing.`, R`$u'=2$: $f=\frac32\cdot\frac{u'}{u}$. ينقص المعامل $\frac12$.`), 'chain-factor'),
            no(same(R`$F(x)=\dfrac32\ln(2x-1)$`), L(R`Sur cet intervalle $2x-1< 0$ : $\ln(2x-1)$ n’existe pas. $|2x-1|=1-2x$.`, R`On this interval $2x-1< 0$: $\ln(2x-1)$ does not exist. $|2x-1|=1-2x$.`, R`على هذا المجال $2x-1< 0$: $\ln(2x-1)$ غير موجودة. و$|2x-1|=1-2x$.`), 'log-abs'),
            no(same(R`$F(x)=-\dfrac{6}{(2x-1)^2}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$u=2x-1$, $u'=2$ : $f=\frac32\cdot\frac{u'}{u}$, $F=\frac32\ln|2x-1|=\frac32\ln(1-2x)$ car $2x-1< 0$.`, R`$u=2x-1$, $u'=2$: $f=\frac32\cdot\frac{u'}{u}$, $F=\frac32\ln|2x-1|=\frac32\ln(1-2x)$ since $2x-1< 0$.`, R`$u=2x-1$ و$u'=2$: $f=\frac32\cdot\frac{u'}{u}$ و$F=\frac32\ln|2x-1|=\frac32\ln(1-2x)$ لأن $2x-1< 0$.`) },
        { id: 'p10-m2', difficulty: 3, skill: L('Forme et condition initiale', 'Form and initial condition', 'شكل وشرط بدئي'),
          stem: L(R`Quelle est la primitive $F$ de $f(x)=\dfrac{e^x}{e^x+1}$ sur $\mathbb R$ telle que $F(0)=0$ ?`, R`What is the antiderivative $F$ of $f(x)=\dfrac{e^x}{e^x+1}$ on $\mathbb R$ with $F(0)=0$?`, R`ما الدالة الأصلية $F$ لـ $f(x)=\dfrac{e^x}{e^x+1}$ على $\mathbb R$ بحيث $F(0)=0$؟`),
          options: [
            ok(same(R`$F(x)=\ln\left(\dfrac{e^x+1}{2}\right)$`)),
            no(same(R`$F(x)=\ln(e^x+1)$`), L(R`$F(0)=\ln2\neq0$ : la constante n’a pas été fixée.`, R`$F(0)=\ln2\neq0$: the constant was not fixed.`, R`$F(0)=\ln2\neq0$: لم تحدد الثابتة.`), 'missing-constant'),
            no(same(R`$F(x)=\ln(e^x+1)-1$`), L(R`$\ln2\neq1$ : il faut retrancher $\ln2$.`, R`$\ln2\neq1$: you must subtract $\ln2$.`, R`$\ln2\neq1$: يجب طرح $\ln2$.`), 'algebra'),
            no(same(R`$F(x)=x-\ln2$`), L(R`On ne simplifie pas $\frac{e^x}{e^x+1}$ en $1$ : le $+1$ est au dénominateur.`, R`$\frac{e^x}{e^x+1}$ does not simplify to $1$: the $+1$ is in the denominator.`, R`$\frac{e^x}{e^x+1}$ لا تختزل إلى $1$: الحد $+1$ في المقام.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$u=e^x+1>0$, $u'=e^x$ : primitives $\ln(e^x+1)+c$. $F(0)=\ln2+c=0$, $c=-\ln2$ : $F(x)=\ln(e^x+1)-\ln2=\ln\frac{e^x+1}{2}$.`, R`$u=e^x+1>0$, $u'=e^x$: antiderivatives $\ln(e^x+1)+c$. $F(0)=\ln2+c=0$, $c=-\ln2$: $F(x)=\ln(e^x+1)-\ln2=\ln\frac{e^x+1}{2}$.`, R`$u=e^x+1>0$ و$u'=e^x$: الدوال الأصلية $\ln(e^x+1)+c$. $F(0)=\ln2+c=0$ إذن $c=-\ln2$: $F(x)=\ln(e^x+1)-\ln2=\ln\frac{e^x+1}{2}$.`) }
      ]
    }
  };

  /* ───────── p11 · Autres formes composées ───────── */
  S.concepts.p11 = {
    sci: L(T(
R`<p><strong>Tableau (poster §05).</strong> $u$ dérivable sur $I$ :</p>
<table class="su-table"><thead><tr><th>forme de $f$</th><th>primitives</th><th>condition</th></tr></thead><tbody>
<tr><td>$u'e^u$</td><td>$e^u+c$</td><td>—</td></tr>
<tr><td>$u'a^u$</td><td>$\dfrac{a^u}{\ln a}+c$</td><td>$a>0$, $a\neq1$</td></tr>
<tr><td>$u'\cos u$</td><td>$\sin u+c$</td><td>—</td></tr>
<tr><td>$u'\sin u$</td><td>$-\cos u+c$</td><td>—</td></tr>
<tr><td>$u'(1+\tan^2u)$</td><td>$\tan u+c$</td><td>$\cos u(x)\neq0$</td></tr>
<tr><td>$\dfrac{u'}{1+u^2}$</td><td>$\arctan u+c$</td><td>—</td></tr>
<tr><td>$u'\times(v'\circ u)$</td><td>$v\circ u+c$</td><td>$v$ dérivable sur $J\supset u(I)$</td></tr>
</tbody></table>
<p><strong>La dernière ligne contient toutes les autres.</strong> C’est la dérivée d’une composée lue à l’envers : $(v\circ u)'=u'\times(v'\circ u)$. Avec $v=\exp$, on retrouve $u'e^u$ ; avec $v=\sin$, $u'\cos u$ ; etc.</p>
<p><strong>Méthode.</strong> Repérer la fonction « extérieure » ($e^{\cdots}$, $\cos(\cdots)$, $\frac{1}{1+(\cdots)^2}$…), noter $u$ ce qu’il y a à l’intérieur, calculer $u'$ et vérifier qu’il est en facteur, à une constante près.</p>
<p><strong>Exemples (poster §07).</strong> $(2x+1)e^{x^2+x}$ : $u=x^2+x$, primitive $e^{x^2+x}$. $\frac{1}{1+4x^2}=\frac12\cdot\frac{2}{1+(2x)^2}$ : primitive $\frac12\arctan(2x)$.</p>`),
T(R`<p><strong>Table (poster §05).</strong> $u$ differentiable on $I$:</p>
<table class="su-table"><thead><tr><th>form of $f$</th><th>antiderivatives</th><th>condition</th></tr></thead><tbody>
<tr><td>$u'e^u$</td><td>$e^u+c$</td><td>—</td></tr>
<tr><td>$u'a^u$</td><td>$\dfrac{a^u}{\ln a}+c$</td><td>$a>0$, $a\neq1$</td></tr>
<tr><td>$u'\cos u$</td><td>$\sin u+c$</td><td>—</td></tr>
<tr><td>$u'\sin u$</td><td>$-\cos u+c$</td><td>—</td></tr>
<tr><td>$u'(1+\tan^2u)$</td><td>$\tan u+c$</td><td>$\cos u(x)\neq0$</td></tr>
<tr><td>$\dfrac{u'}{1+u^2}$</td><td>$\arctan u+c$</td><td>—</td></tr>
<tr><td>$u'\times(v'\circ u)$</td><td>$v\circ u+c$</td><td>$v$ differentiable on $J\supset u(I)$</td></tr>
</tbody></table>
<p><strong>The last line contains all the others.</strong> It is the chain rule read backwards: $(v\circ u)'=u'\times(v'\circ u)$. With $v=\exp$ you get $u'e^u$; with $v=\sin$, $u'\cos u$; and so on.</p>
<p><strong>Method.</strong> Spot the “outer” function ($e^{\cdots}$, $\cos(\cdots)$, $\frac{1}{1+(\cdots)^2}$…), call $u$ what is inside, compute $u'$ and check it is a factor, up to a constant.</p>
<p><strong>Examples (poster §07).</strong> $(2x+1)e^{x^2+x}$: $u=x^2+x$, antiderivative $e^{x^2+x}$. $\frac{1}{1+4x^2}=\frac12\cdot\frac{2}{1+(2x)^2}$: antiderivative $\frac12\arctan(2x)$.</p>`),
T(R`<p><strong>جدول (الملصق §05).</strong> $u$ قابلة للاشتقاق على $I$:</p>
<table class="su-table"><thead><tr><th>شكل $f$</th><th>الدوال الأصلية</th><th>الشرط</th></tr></thead><tbody>
<tr><td>$u'e^u$</td><td>$e^u+c$</td><td>—</td></tr>
<tr><td>$u'a^u$</td><td>$\dfrac{a^u}{\ln a}+c$</td><td>$a>0$، $a\neq1$</td></tr>
<tr><td>$u'\cos u$</td><td>$\sin u+c$</td><td>—</td></tr>
<tr><td>$u'\sin u$</td><td>$-\cos u+c$</td><td>—</td></tr>
<tr><td>$u'(1+\tan^2u)$</td><td>$\tan u+c$</td><td>$\cos u(x)\neq0$</td></tr>
<tr><td>$\dfrac{u'}{1+u^2}$</td><td>$\arctan u+c$</td><td>—</td></tr>
<tr><td>$u'\times(v'\circ u)$</td><td>$v\circ u+c$</td><td>$v$ قابلة للاشتقاق على $J\supset u(I)$</td></tr>
</tbody></table>
<p><strong>السطر الأخير يتضمن كل الأسطر الأخرى.</strong> إنه مشتقة مركبة مقروءة بالعكس: $(v\circ u)'=u'\times(v'\circ u)$. مع $v=\exp$ نجد $u'e^u$؛ ومع $v=\sin$ نجد $u'\cos u$؛ وهكذا.</p>
<p><strong>الطريقة.</strong> نحدد الدالة «الخارجية» ($e^{\cdots}$، $\cos(\cdots)$، $\frac{1}{1+(\cdots)^2}$…)، ونسمي $u$ ما بداخلها، ونحسب $u'$ ونتحقق من أنها عامل، بتقريب ثابتة.</p>
<p><strong>أمثلة (الملصق §07).</strong> $(2x+1)e^{x^2+x}$: $u=x^2+x$ ودالتها الأصلية $e^{x^2+x}$. $\frac{1}{1+4x^2}=\frac12\cdot\frac{2}{1+(2x)^2}$: دالتها الأصلية $\frac12\arctan(2x)$.</p>`)),
    child: L(
R`<p>C’est toujours la même histoire : une fonction connue ($e$, $\sin$, $\cos$, $\arctan$…) avec quelque chose de caché dedans, le $u$.</p>
<p>La règle : si la dérivée de ce qui est caché est posée devant, tu peux « enlever » cette dérivée et remonter à la fonction connue, sans toucher à ce qu’il y a dedans.</p>
<p>Par exemple $2x\cos(x^2)$ : dedans il y a $x^2$, devant il y a sa dérivée $2x$. Réponse : $\sin(x^2)$.</p>`,
R`<p>It is always the same story: a known function ($e$, $\sin$, $\cos$, $\arctan$…) with something hidden inside it, the $u$.</p>
<p>The rule: if the derivative of what is hidden sits in front, you can “remove” that derivative and go back up to the known function, without touching what is inside.</p>
<p>For example $2x\cos(x^2)$: inside there is $x^2$, in front there is its derivative $2x$. Answer: $\sin(x^2)$.</p>`,
R`<p>إنها دائما نفس القصة: دالة معروفة ($e$، $\sin$، $\cos$، $\arctan$…) وشيء مخبأ بداخلها هو $u$.</p>
<p>القاعدة: إذا كانت مشتقة المخبأ موضوعة في المقدمة يمكنك «إزالة» هذه المشتقة والرجوع إلى الدالة المعروفة دون لمس ما بداخلها.</p>
<p>مثلا $2x\cos(x^2)$: بالداخل $x^2$ وفي المقدمة مشتقتها $2x$. الجواب: $\sin(x^2)$.</p>`),
    stages: {
      understand: [
        { id: 'p11-u1', difficulty: 1, skill: L('La forme $u\'e^u$', 'The form $u\'e^u$', 'الشكل $u\'e^u$'),
          stem: L(R`Une primitive de $u'e^u$ est :`, R`An antiderivative of $u'e^u$ is:`, R`دالة أصلية لـ $u'e^u$ هي:`),
          options: [
            ok(same(R`$e^u$`)),
            no(same(R`$u\,e^u$`), L(R`$(ue^u)'=u'e^u+uu'e^u$ : on a primitivé $u'$ à part. Pas de règle produit.`, R`$(ue^u)'=u'e^u+uu'e^u$: $u'$ was antidifferentiated separately. No product rule.`, R`$(ue^u)'=u'e^u+uu'e^u$: بحثت عن دالة أصلية لـ $u'$ وحدها. لا قاعدة للجداء.`), 'product-rule'),
            no(same(R`$e^{u'}$`), L(R`L’exponentielle garde $u$ dans son exposant, pas $u'$.`, R`The exponential keeps $u$ in its exponent, not $u'$.`, R`الدالة الأسية تحتفظ بـ $u$ في أسها وليس $u'$.`), 'form-recognition'),
            no(same(R`$\dfrac{e^{u+1}}{u+1}$`), L(R`$e^u$ n’est pas une puissance de $u$ : la règle des puissances ne s’applique pas.`, R`$e^u$ is not a power of $u$: the power rule does not apply.`, R`$e^u$ ليست قوة لـ $u$: قاعدة القوى لا تطبق.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$(e^u)'=u'e^u$.`, R`$(e^u)'=u'e^u$.`, R`$(e^u)'=u'e^u$.`) },
        { id: 'p11-u2', difficulty: 1, skill: L('Exemple du poster', 'The poster’s example', 'مثال الملصق'),
          stem: L(R`Une primitive de $f(x)=(2x+1)\,e^{x^2+x}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=(2x+1)\,e^{x^2+x}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=(2x+1)\,e^{x^2+x}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=e^{x^2+x}$`)),
            no(same(R`$F(x)=(x^2+x)\,e^{x^2+x}$`), L(R`$2x+1$ est $u'$ : il ne se primitive pas à part.`, R`$2x+1$ is $u'$: it is not antidifferentiated separately.`, R`$2x+1$ هي $u'$: لا يبحث لها عن دالة أصلية منفصلة.`), 'product-rule'),
            no(same(R`$F(x)=e^{2x+1}$`), L(R`L’exposant de l’exponentielle reste $x^2+x$ ; $2x+1$ est sa dérivée, en facteur.`, R`The exponent stays $x^2+x$; $2x+1$ is its derivative, as a factor.`, R`الأس يبقى $x^2+x$؛ و$2x+1$ مشتقته كعامل.`), 'form-recognition'),
            no(same(R`$F(x)=\left(2+(2x+1)^2\right)e^{x^2+x}$`), L(R`C’est la dérivée de $f$.`, R`That is the derivative of $f$.`, R`هذه مشتقة $f$.`), 'derive-vs-primitive')
          ], answer: 0,
          explanation: L(R`$u=x^2+x$, $u'=2x+1$ : $f=u'e^u$, $F=e^u=e^{x^2+x}$.`, R`$u=x^2+x$, $u'=2x+1$: $f=u'e^u$, $F=e^u=e^{x^2+x}$.`, R`$u=x^2+x$ و$u'=2x+1$: $f=u'e^u$ و$F=e^u=e^{x^2+x}$.`) },
        { id: 'p11-u3', difficulty: 2, skill: L('$u\'\\cos u$', '$u\'\\cos u$', '$u\'\\cos u$'),
          stem: L(R`Une primitive de $f(x)=2x\cos(x^2)$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=2x\cos(x^2)$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=2x\cos(x^2)$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\sin(x^2)$`)),
            no(same(R`$F(x)=2x\sin(x^2)$`), L(R`On a gardé $u'=2x$ en facteur : sa dérivée n’est plus $f$.`, R`$u'=2x$ was kept as a factor: its derivative is no longer $f$.`, R`احتفظت بـ $u'=2x$ كعامل: مشتقتها لم تعد $f$.`), 'chain-factor'),
            no(same(R`$F(x)=-\sin(x^2)$`), L(R`Une primitive de $\cos$ est $\sin$, sans signe moins.`, R`An antiderivative of $\cos$ is $\sin$, with no minus sign.`, R`دالة أصلية لـ $\cos$ هي $\sin$ بدون إشارة سالبة.`), 'trig-sign'),
            no(same(R`$F(x)=x^2\sin(x^2)$`), L(R`On a primitivé $2x$ à part : pas de règle produit.`, R`$2x$ was antidifferentiated separately: no product rule.`, R`بحثت عن دالة أصلية لـ $2x$ وحدها: لا قاعدة للجداء.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$u=x^2$, $u'=2x$ : $f=u'\cos u$, $F=\sin u=\sin(x^2)$.`, R`$u=x^2$, $u'=2x$: $f=u'\cos u$, $F=\sin u=\sin(x^2)$.`, R`$u=x^2$ و$u'=2x$: $f=u'\cos u$ و$F=\sin u=\sin(x^2)$.`) }
      ],
      apply: [
        { id: 'p11-a1', difficulty: 2, skill: L('$\\arctan$ composée', 'Composite $\\arctan$', '$\\arctan$ مركبة'),
          stem: L(R`Une primitive de $f(x)=\dfrac{1}{1+4x^2}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\dfrac{1}{1+4x^2}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{1}{1+4x^2}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac12\arctan(2x)$`)),
            no(same(R`$F(x)=\arctan(2x)$`), L(R`$(\arctan2x)'=\frac{2}{1+4x^2}$ : il faut le facteur $\frac12$.`, R`$(\arctan2x)'=\frac{2}{1+4x^2}$: the factor $\frac12$ is needed.`, R`$(\arctan2x)'=\frac{2}{1+4x^2}$: يلزم المعامل $\frac12$.`), 'chain-factor'),
            no(same(R`$F(x)=\arctan(4x^2)$`), L(R`$4x^2=(2x)^2$ : c’est $u=2x$, pas $u=4x^2$.`, R`$4x^2=(2x)^2$: it is $u=2x$, not $u=4x^2$.`, R`$4x^2=(2x)^2$: إنها $u=2x$ وليس $u=4x^2$.`), 'form-recognition'),
            no(same(R`$F(x)=\dfrac18\ln(1+4x^2)$`), L(R`C’est une primitive de $\frac{x}{1+4x^2}$ ; ici le numérateur est $1$, pas $x$.`, R`That is an antiderivative of $\frac{x}{1+4x^2}$; here the numerator is $1$, not $x$.`, R`هذه دالة أصلية لـ $\frac{x}{1+4x^2}$؛ وهنا البسط $1$ وليس $x$.`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$1+4x^2=1+(2x)^2$, $u=2x$, $u'=2$ : $f=\frac12\cdot\frac{u'}{1+u^2}$, $F=\frac12\arctan(2x)$.`, R`$1+4x^2=1+(2x)^2$, $u=2x$, $u'=2$: $f=\frac12\cdot\frac{u'}{1+u^2}$, $F=\frac12\arctan(2x)$.`, R`$1+4x^2=1+(2x)^2$ و$u=2x$ و$u'=2$: $f=\frac12\cdot\frac{u'}{1+u^2}$ و$F=\frac12\arctan(2x)$.`) },
        { id: 'p11-a2', difficulty: 2, skill: L('$u\'\\sin u$ avec ajustement', '$u\'\\sin u$ with adjustment', '$u\'\\sin u$ مع تعديل'),
          stem: L(R`Une primitive de $f(x)=x\sin(x^2)$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=x\sin(x^2)$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=x\sin(x^2)$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=-\dfrac12\cos(x^2)$`)),
            no(same(R`$F(x)=-\cos(x^2)$`), L(R`$u'=2x$ alors qu’on a $x=\frac12u'$ : il manque $\frac12$.`, R`$u'=2x$ whereas we have $x=\frac12u'$: $\frac12$ is missing.`, R`$u'=2x$ بينما لدينا $x=\frac12u'$: ينقص $\frac12$.`), 'chain-factor'),
            no(same(R`$F(x)=\dfrac12\cos(x^2)$`), L(R`Une primitive de $\sin$ est $-\cos$ : le signe moins manque.`, R`An antiderivative of $\sin$ is $-\cos$: the minus sign is missing.`, R`دالة أصلية لـ $\sin$ هي $-\cos$: تنقص الإشارة السالبة.`), 'trig-sign'),
            no(same(R`$F(x)=-\dfrac{x^2}{2}\cos(x^2)$`), L(R`On a primitivé $x$ à part : pas de règle produit.`, R`$x$ was antidifferentiated separately: no product rule.`, R`بحثت عن دالة أصلية لـ $x$ وحدها: لا قاعدة للجداء.`), 'product-rule')
          ], answer: 0,
          explanation: L(R`$u=x^2$, $u'=2x$, $x=\frac12u'$ : $f=\frac12u'\sin u$, $F=-\frac12\cos(x^2)$.`, R`$u=x^2$, $u'=2x$, $x=\frac12u'$: $f=\frac12u'\sin u$, $F=-\frac12\cos(x^2)$.`, R`$u=x^2$ و$u'=2x$ و$x=\frac12u'$: $f=\frac12u'\sin u$ و$F=-\frac12\cos(x^2)$.`) }
      ],
      mastery: [
        { id: 'p11-m1', difficulty: 3, skill: L('$u=\\frac1x$', '$u=\\frac1x$', '$u=\\frac1x$'),
          stem: L(R`Une primitive de $f(x)=\dfrac{e^{1/x}}{x^2}$ sur $]0,+\infty[$ est :`, R`An antiderivative of $f(x)=\dfrac{e^{1/x}}{x^2}$ on $]0,+\infty[$ is:`, R`دالة أصلية لـ $f(x)=\dfrac{e^{1/x}}{x^2}$ على $]0,+\infty[$ هي:`),
          options: [
            ok(same(R`$F(x)=-e^{1/x}$`)),
            no(same(R`$F(x)=e^{1/x}$`), L(R`$u=\frac1x$, $u'=-\frac{1}{x^2}$ : $f=-u'e^u$, d’où le signe moins.`, R`$u=\frac1x$, $u'=-\frac{1}{x^2}$: $f=-u'e^u$, hence the minus sign.`, R`$u=\frac1x$ و$u'=-\frac{1}{x^2}$: $f=-u'e^u$ ومنه الإشارة السالبة.`), 'chain-factor'),
            no(same(R`$F(x)=-\dfrac1x\,e^{1/x}$`), L(R`On a primitivé $\frac{1}{x^2}$ à part : pas de règle produit.`, R`$\frac{1}{x^2}$ was antidifferentiated separately: no product rule.`, R`بحثت عن دالة أصلية لـ $\frac{1}{x^2}$ وحدها: لا قاعدة للجداء.`), 'product-rule'),
            no(same(R`$F(x)=\dfrac{e^{1/x}}{x}$`), L(R`Ce n’est pas la bonne forme : sa dérivée contient deux termes, dont aucun ne se simplifie en $f$.`, R`Not the right form: its derivative has two terms, neither of which simplifies to $f$.`, R`ليس الشكل الصحيح: مشتقتها تحتوي على حدين لا يختزل أي منهما إلى $f$.`), 'form-recognition')
          ], answer: 0,
          explanation: L(R`$u=\frac1x$, $u'=-\frac1{x^2}$ : $f=\frac{1}{x^2}e^{1/x}=-u'e^u$, donc $F=-e^u=-e^{1/x}$. Contrôle : $F'(x)=-\left(-\frac{1}{x^2}\right)e^{1/x}=f(x)$.`, R`$u=\frac1x$, $u'=-\frac1{x^2}$: $f=\frac{1}{x^2}e^{1/x}=-u'e^u$, so $F=-e^u=-e^{1/x}$. Check: $F'(x)=-\left(-\frac{1}{x^2}\right)e^{1/x}=f(x)$.`, R`$u=\frac1x$ و$u'=-\frac1{x^2}$: $f=\frac{1}{x^2}e^{1/x}=-u'e^u$ إذن $F=-e^u=-e^{1/x}$. تحقق: $F'(x)=-\left(-\frac{1}{x^2}\right)e^{1/x}=f(x)$.`) },
        { id: 'p11-m2', difficulty: 3, skill: L('$u\'a^u$', '$u\'a^u$', '$u\'a^u$'),
          stem: L(R`Une primitive de $f(x)=\cos x\cdot2^{\sin x}$ sur $\mathbb R$ est :`, R`An antiderivative of $f(x)=\cos x\cdot2^{\sin x}$ on $\mathbb R$ is:`, R`دالة أصلية لـ $f(x)=\cos x\cdot2^{\sin x}$ على $\mathbb R$ هي:`),
          options: [
            ok(same(R`$F(x)=\dfrac{2^{\sin x}}{\ln2}$`)),
            no(same(R`$F(x)=2^{\sin x}$`), L(R`$(2^u)'=u'\,2^u\ln2$ : il faut diviser par $\ln2$.`, R`$(2^u)'=u'\,2^u\ln2$: divide by $\ln2$.`, R`$(2^u)'=u'\,2^u\ln2$: يجب القسمة على $\ln2$.`), 'chain-factor'),
            no(same(R`$F(x)=2^{\sin x}\ln2$`), L(R`On a multiplié par $\ln2$ comme en dérivant.`, R`It was multiplied by $\ln2$ as when differentiating.`, R`ضربت في $\ln2$ كما في الاشتقاق.`), 'derive-vs-primitive'),
            no(same(R`$F(x)=\dfrac{2^{\sin x+1}}{\sin x+1}$`), L(R`$2^u$ n’est pas une puissance de $u$ : la variable est dans l’exposant.`, R`$2^u$ is not a power of $u$: the variable is in the exponent.`, R`$2^u$ ليست قوة لـ $u$: المتغير في الأس.`), 'power-rule')
          ], answer: 0,
          explanation: L(R`$u=\sin x$, $u'=\cos x$ : $f=u'\,2^u$, $F=\frac{2^u}{\ln2}=\frac{2^{\sin x}}{\ln2}$.`, R`$u=\sin x$, $u'=\cos x$: $f=u'\,2^u$, $F=\frac{2^u}{\ln2}=\frac{2^{\sin x}}{\ln2}$.`, R`$u=\sin x$ و$u'=\cos x$: $f=u'\,2^u$ و$F=\frac{2^u}{\ln2}=\frac{2^{\sin x}}{\ln2}$.`) }
      ]
    }
  };
})(window.SUITES);
