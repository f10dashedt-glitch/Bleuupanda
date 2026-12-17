/* Les primitives · tutor help, part 2: p5–p8 (linearity, powers, ln/exponentials, trigonometry). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd, M = S.tutorM, G = S.tutorG;

  /* ───── p5 ───── */
  add('p5-u2',
    [L(R`Primitive chaque terme séparément (linéarité).`, R`Antidifferentiate each term separately (linearity).`, R`ابحث عن دالة أصلية لكل حد على حدة (الخطية).`),
     L(R`Le coefficient $5$ reste devant ; $x^4\to\frac{x^5}{5}$.`, R`The coefficient $5$ stays in front; $x^4\to\frac{x^5}{5}$.`, R`المعامل $5$ يبقى في المقدمة؛ $x^4\to\frac{x^5}{5}$.`)],
    [[L('le terme $5x^4$', 'the term $5x^4$', 'الحد $5x^4$'), L(R`$5\cdot\frac{x^5}{5}$ : le $5$ se simplifie.`, R`$5\cdot\frac{x^5}{5}$: the $5$ cancels.`, R`$5\cdot\frac{x^5}{5}$: يختزل $5$.`),
      L(R`Quelle est une primitive de la constante $-3$ ?`, R`What is an antiderivative of the constant $-3$?`, R`ما دالة أصلية للثابتة $-3$؟`), L(R`$-3x$, car $(-3x)'=-3$.`, R`$-3x$, since $(-3x)'=-3$.`, R`$-3x$ لأن $(-3x)'=-3$.`)],
     [L('rassembler et vérifier', 'combine and check', 'التجميع والتحقق'), L(R`Additionne les deux morceaux, puis dérive pour retrouver $5x^4-3$.`, R`Add the two pieces, then differentiate to get back $5x^4-3$.`, R`اجمع الجزأين ثم اشتق لتجد $5x^4-3$.`)]],
    M.lin);
  add('p5-u3',
    [L(R`Vérifie la proposition de l’élève en la dérivant.`, R`Check the student’s claim by differentiating it.`, R`تحقق من اقتراح التلميذ باشتقاقه.`),
     L(R`La linéarité concerne-t-elle les produits ?`, R`Does linearity apply to products?`, R`هل تخص الخطية الجداءات؟`)],
    [[G.diff, L(R`$\left(\frac{x^4}{4}\right)'=x^3$.`, R`$\left(\frac{x^4}{4}\right)'=x^3$.`, R`$\left(\frac{x^4}{4}\right)'=x^3$.`),
      L(R`Est-ce égal à $x^2$ ?`, R`Is that equal to $x^2$?`, R`هل هذا يساوي $x^2$؟`), L(R`Non : la proposition est fausse.`, R`No: the claim is false.`, R`لا: الاقتراح خاطئ.`)],
     [L('la bonne primitive', 'the right antiderivative', 'الدالة الأصلية الصحيحة'), L(R`Applique la règle des puissances à $x^2$ directement : exposant $+1$, division par le nouvel exposant.`, R`Apply the power rule to $x^2$ directly: exponent $+1$, divide by the new exponent.`, R`طبق قاعدة القوى على $x^2$ مباشرة: الأس $+1$ والقسمة على الأس الجديد.`)]],
    M.lin);
  add('p5-a1',
    [L(R`Trois termes, trois lignes du tableau.`, R`Three terms, three lines of the table.`, R`ثلاثة حدود، ثلاثة أسطر من الجدول.`),
     L(R`Les coefficients $3$ et $-2$ restent devant.`, R`The coefficients $3$ and $-2$ stay in front.`, R`المعاملان $3$ و$-2$ يبقيان في المقدمة.`)],
    [[G.prim, L(R`$e^x\to e^x$, $\cos x\to\sin x$, $\frac1x\to\ln x$ sur $]0,+\infty[$.`, R`$e^x\to e^x$, $\cos x\to\sin x$, $\frac1x\to\ln x$ on $]0,+\infty[$.`, R`$e^x\to e^x$ و$\cos x\to\sin x$ و$\frac1x\to\ln x$ على $]0,+\infty[$.`),
      L(R`Que devient $-2\cos x$ ?`, R`What does $-2\cos x$ become?`, R`ماذا يصبح $-2\cos x$؟`), L(R`$-2\sin x$.`, R`$-2\sin x$.`, R`$-2\sin x$.`)],
     [G.concl, L(R`Rassemble les trois morceaux et vérifie en dérivant.`, R`Combine the three pieces and check by differentiating.`, R`اجمع الأجزاء الثلاثة وتحقق بالاشتقاق.`)]],
    M.lin);
  add('p5-a2',
    [L(R`C’est un carré : développe-le d’abord.`, R`It is a square: expand it first.`, R`إنه مربع: انشره أولا.`),
     L(R`$(a+b)^2=a^2+2ab+b^2$.`, R`$(a+b)^2=a^2+2ab+b^2$.`, R`$(a+b)^2=a^2+2ab+b^2$.`)],
    [[L('développer', 'expand', 'النشر'), L(R`$(x+1)^2=x^2+2x+1$.`, R`$(x+1)^2=x^2+2x+1$.`, R`$(x+1)^2=x^2+2x+1$.`),
      L(R`Quelle est une primitive de $2x$ ?`, R`What is an antiderivative of $2x$?`, R`ما دالة أصلية لـ $2x$؟`), L(R`$x^2$.`, R`$x^2$.`, R`$x^2$.`)],
     [G.prim, L(R`Primitive chaque terme : $x^2\to\frac{x^3}{3}$, $2x\to x^2$, $1\to x$, puis additionne.`, R`Antidifferentiate each term: $x^2\to\frac{x^3}{3}$, $2x\to x^2$, $1\to x$, then add.`, R`ابحث عن دالة أصلية لكل حد: $x^2\to\frac{x^3}{3}$ و$2x\to x^2$ و$1\to x$ ثم اجمع.`)]],
    M.lin);
  add('p5-m1',
    [L(R`Dérive la proposition avec la règle du produit.`, R`Differentiate the claim with the product rule.`, R`اشتق الاقتراح بقاعدة الجداء.`),
     L(R`$(uv)'=u'v+uv'$, avec $u=\frac{x^2}{2}$ et $v=\sin x$.`, R`$(uv)'=u'v+uv'$, with $u=\frac{x^2}{2}$ and $v=\sin x$.`, R`$(uv)'=u'v+uv'$ مع $u=\frac{x^2}{2}$ و$v=\sin x$.`)],
    [[G.diff, L(R`$u'v=x\sin x$ et $uv'=\frac{x^2}{2}\cos x$.`, R`$u'v=x\sin x$ and $uv'=\frac{x^2}{2}\cos x$.`, R`$u'v=x\sin x$ و$uv'=\frac{x^2}{2}\cos x$.`),
      L(R`La somme est-elle égale à $x\cos x$ ?`, R`Is the sum equal to $x\cos x$?`, R`هل المجموع يساوي $x\cos x$؟`), L(R`Non, et la différence dépend de $x$.`, R`No, and the difference depends on $x$.`, R`لا، والفرق متعلق بـ $x$.`)],
     [G.concl, L(R`L’erreur vient d’une « règle produit » qui n’existe pas : il faut rejeter la proposition et dire pourquoi.`, R`The mistake comes from a “product rule” that does not exist: reject the claim and say why.`, R`الخطأ ناتج عن «قاعدة جداء» غير موجودة: يجب رفض الاقتراح وتعليل ذلك.`)]],
    M.lin);
  add('p5-m2',
    [L(R`Par linéarité, $3F-G$ est une primitive de $3f-g$.`, R`By linearity, $3F-G$ is an antiderivative of $3f-g$.`, R`بالخطية $3F-G$ دالة أصلية لـ $3f-g$.`),
     L(R`Toutes les primitives : $3F-G+c$. Évalue en $0$.`, R`All of them: $3F-G+c$. Evaluate at $0$.`, R`جميعها: $3F-G+c$. عوض بـ $0$.`)],
    [[L('évaluer', 'evaluate', 'التعويض'), L(R`$3F(0)-G(0)+c=3\times1-2+c$.`, R`$3F(0)-G(0)+c=3\times1-2+c$.`, R`$3F(0)-G(0)+c=3\times1-2+c$.`),
      L(R`Que vaut $3\times1-2$ ?`, R`What is $3\times1-2$?`, R`كم يساوي $3\times1-2$؟`), L(R`$1$.`, R`$1$.`, R`$1$.`)],
     [G.c, L(R`On veut $1+c=1$ : déduis $c$, puis la fonction $H$.`, R`We want $1+c=1$: deduce $c$, then the function $H$.`, R`نريد $1+c=1$: استنتج $c$ ثم الدالة $H$.`)]],
    M.cond);

  /* ───── p6 ───── */
  add('p6-u2',
    [L(R`Écris $\frac{1}{x^3}$ comme une puissance de $x$.`, R`Write $\frac{1}{x^3}$ as a power of $x$.`, R`اكتب $\frac{1}{x^3}$ على شكل قوة لـ $x$.`),
     L(R`Exposant $+1$, puis division par le nouvel exposant.`, R`Exponent $+1$, then divide by the new exponent.`, R`الأس $+1$ ثم القسمة على الأس الجديد.`)],
    [[L('réécrire', 'rewrite', 'إعادة الكتابة'), L(R`$\frac{1}{x^3}=x^{-3}$.`, R`$\frac{1}{x^3}=x^{-3}$.`, R`$\frac{1}{x^3}=x^{-3}$.`),
      L(R`Quel est le nouvel exposant ?`, R`What is the new exponent?`, R`ما الأس الجديد؟`), L(R`$-3+1=-2$.`, R`$-3+1=-2$.`, R`$-3+1=-2$.`)],
     [G.prim, L(R`$\frac{x^{-2}}{-2}$ : réécris-le sous forme de fraction, en gardant le signe moins.`, R`$\frac{x^{-2}}{-2}$: rewrite it as a fraction, keeping the minus sign.`, R`$\frac{x^{-2}}{-2}$: أعد كتابته على شكل كسر مع الاحتفاظ بالإشارة السالبة.`)]],
    M.pow);
  add('p6-u3',
    [L(R`Remplace $r$ par $-1$ dans $\frac{x^{r+1}}{r+1}$.`, R`Put $r=-1$ into $\frac{x^{r+1}}{r+1}$.`, R`عوض $r$ بـ $-1$ في $\frac{x^{r+1}}{r+1}$.`),
     L(R`$x^{-1}=\frac1x$ admet-elle pourtant des primitives sur $]0,+\infty[$ ?`, R`Does $x^{-1}=\frac1x$ still have antiderivatives on $]0,+\infty[$?`, R`هل تقبل $x^{-1}=\frac1x$ مع ذلك دوالا أصلية على $]0,+\infty[$؟`)],
    [[L('le dénominateur', 'the denominator', 'المقام'), L(R`Avec $r=-1$, le dénominateur $r+1$ vaut $0$ : la formule n’a plus de sens.`, R`With $r=-1$, the denominator $r+1$ is $0$: the formula no longer makes sense.`, R`مع $r=-1$ يساوي المقام $r+1$ صفرا: الصيغة تفقد معناها.`),
      L(R`$\frac1x$ est-elle continue sur $]0,+\infty[$ ?`, R`Is $\frac1x$ continuous on $]0,+\infty[$?`, R`هل $\frac1x$ متصلة على $]0,+\infty[$؟`), L(R`Oui, donc elle admet des primitives.`, R`Yes, so it has antiderivatives.`, R`نعم، إذن تقبل دوالا أصلية.`)],
     [G.concl, L(R`Il faut donc une autre fonction que les puissances : laquelle a pour dérivée $\frac1x$ ?`, R`So a function other than a power is needed: which one has derivative $\frac1x$?`, R`إذن تلزم دالة غير القوى: أي دالة مشتقتها $\frac1x$؟`)]],
    M.pow);
  add('p6-a1',
    [L(R`$\sqrt x=x^{1/2}$.`, R`$\sqrt x=x^{1/2}$.`, R`$\sqrt x=x^{1/2}$.`),
     L(R`Diviser par $\frac32$, c’est multiplier par $\frac23$.`, R`Dividing by $\frac32$ means multiplying by $\frac23$.`, R`القسمة على $\frac32$ هي الضرب في $\frac23$.`)],
    [[G.prim, L(R`$x^{1/2}\to\frac{x^{3/2}}{3/2}$.`, R`$x^{1/2}\to\frac{x^{3/2}}{3/2}$.`, R`$x^{1/2}\to\frac{x^{3/2}}{3/2}$.`),
      L(R`Comment écrire $x^{3/2}$ avec une racine ?`, R`How do you write $x^{3/2}$ with a root?`, R`كيف تكتب $x^{3/2}$ بجذر؟`), L(R`$x^{3/2}=x\sqrt x$.`, R`$x^{3/2}=x\sqrt x$.`, R`$x^{3/2}=x\sqrt x$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Dérive ta réponse : $\frac23\cdot\frac32x^{1/2}$ doit redonner $\sqrt x$.`, R`Differentiate your answer: $\frac23\cdot\frac32x^{1/2}$ must give back $\sqrt x$.`, R`اشتق جوابك: $\frac23\cdot\frac32x^{1/2}$ يجب أن تعطي $\sqrt x$.`)]],
    M.pow);
  add('p6-a2',
    [L(R`$\sqrt[3]x=x^{1/3}$.`, R`$\sqrt[3]x=x^{1/3}$.`, R`$\sqrt[3]x=x^{1/3}$.`),
     L(R`Nouvel exposant : $\frac13+1$.`, R`New exponent: $\frac13+1$.`, R`الأس الجديد: $\frac13+1$.`)],
    [[G.prim, L(R`$x^{1/3}\to\frac{x^{4/3}}{4/3}$.`, R`$x^{1/3}\to\frac{x^{4/3}}{4/3}$.`, R`$x^{1/3}\to\frac{x^{4/3}}{4/3}$.`),
      L(R`Que vaut $\frac{1}{4/3}$ ?`, R`What is $\frac{1}{4/3}$?`, R`كم يساوي $\frac{1}{4/3}$؟`), L(R`$\frac34$.`, R`$\frac34$.`, R`$\frac34$.`)],
     [L('écrire avec une racine', 'write with a root', 'الكتابة بجذر'), L(R`$x^{4/3}$ est la racine cubique de $x^4$.`, R`$x^{4/3}$ is the cube root of $x^4$.`, R`$x^{4/3}$ هو الجذر المكعب لـ $x^4$.`)]],
    M.pow);
  add('p6-m1',
    [L(R`Ne primitive pas un quotient directement : simplifie d’abord.`, R`Do not antidifferentiate a quotient directly: simplify first.`, R`لا تبحث عن دالة أصلية لخارج مباشرة: بسط أولا.`),
     L(R`Divise chaque terme du numérateur par $x^2$.`, R`Divide each term of the numerator by $x^2$.`, R`اقسم كل حد من البسط على $x^2$.`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`$\frac{x^2+1}{x^2}=1+x^{-2}$.`, R`$\frac{x^2+1}{x^2}=1+x^{-2}$.`, R`$\frac{x^2+1}{x^2}=1+x^{-2}$.`),
      L(R`Quelle est une primitive de $x^{-2}$ ?`, R`What is an antiderivative of $x^{-2}$?`, R`ما دالة أصلية لـ $x^{-2}$؟`), L(R`$\frac{x^{-1}}{-1}$, soit $-\frac1x$.`, R`$\frac{x^{-1}}{-1}$, i.e. $-\frac1x$.`, R`$\frac{x^{-1}}{-1}$ أي $-\frac1x$.`)],
     [G.concl, L(R`Ajoute une primitive de $1$ et vérifie en dérivant.`, R`Add an antiderivative of $1$ and check by differentiating.`, R`أضف دالة أصلية لـ $1$ وتحقق بالاشتقاق.`)]],
    M.pow);
  add('p6-m2',
    [L(R`Écris les deux termes en puissances de $x$.`, R`Write both terms as powers of $x$.`, R`اكتب الحدين على شكل قوتين لـ $x$.`),
     L(R`$\frac{1}{\sqrt x}=x^{-1/2}$ et $x\sqrt x=x^{3/2}$.`, R`$\frac{1}{\sqrt x}=x^{-1/2}$ and $x\sqrt x=x^{3/2}$.`, R`$\frac{1}{\sqrt x}=x^{-1/2}$ و$x\sqrt x=x^{3/2}$.`)],
    [[L('premier terme', 'first term', 'الحد الأول'), L(R`$x^{-1/2}\to\frac{x^{1/2}}{1/2}$.`, R`$x^{-1/2}\to\frac{x^{1/2}}{1/2}$.`, R`$x^{-1/2}\to\frac{x^{1/2}}{1/2}$.`),
      L(R`Que vaut $\frac{x^{1/2}}{1/2}$ ?`, R`What is $\frac{x^{1/2}}{1/2}$?`, R`كم يساوي $\frac{x^{1/2}}{1/2}$؟`), L(R`$2\sqrt x$.`, R`$2\sqrt x$.`, R`$2\sqrt x$.`)],
     [L('second terme', 'second term', 'الحد الثاني'), L(R`$x^{3/2}\to\frac{x^{5/2}}{5/2}$, et $x^{5/2}=x^2\sqrt x$. Additionne les deux.`, R`$x^{3/2}\to\frac{x^{5/2}}{5/2}$, and $x^{5/2}=x^2\sqrt x$. Add the two.`, R`$x^{3/2}\to\frac{x^{5/2}}{5/2}$ و$x^{5/2}=x^2\sqrt x$. اجمع الاثنين.`)]],
    M.pow);

  /* ───── p7 ───── */
  add('p7-u2',
    [L(R`Dérive $e^{3x}$ : quel facteur apparaît ?`, R`Differentiate $e^{3x}$: which factor appears?`, R`اشتق $e^{3x}$: أي معامل يظهر؟`),
     L(R`Pour primitiver, on compense ce facteur.`, R`To antidifferentiate, compensate for that factor.`, R`للبحث عن دالة أصلية نعوض هذا المعامل.`)],
    [[G.diff, L(R`$(e^{3x})'=3e^{3x}$ : trois fois trop.`, R`$(e^{3x})'=3e^{3x}$: three times too much.`, R`$(e^{3x})'=3e^{3x}$: ثلاث مرات أكثر.`),
      L(R`Par quoi faut-il multiplier $e^{3x}$ pour compenser ?`, R`By what must $e^{3x}$ be multiplied to compensate?`, R`في أي عدد يجب ضرب $e^{3x}$ للتعويض؟`), L(R`Par $\frac13$.`, R`By $\frac13$.`, R`في $\frac13$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Dérive ta réponse et retrouve $e^{3x}$.`, R`Differentiate your answer and get back $e^{3x}$.`, R`اشتق جوابك وجد $e^{3x}$.`)]],
    M.exp);
  add('p7-u3',
    [L(R`$2^x=e^{x\ln2}$.`, R`$2^x=e^{x\ln2}$.`, R`$2^x=e^{x\ln2}$.`),
     L(R`C’est la forme $e^{ax}$ avec $a=\ln2$.`, R`It is the form $e^{ax}$ with $a=\ln2$.`, R`إنه الشكل $e^{ax}$ مع $a=\ln2$.`)],
    [[L('réécrire', 'rewrite', 'إعادة الكتابة'), L(R`$(2^x)'=(e^{x\ln2})'=\ln2\cdot2^x$.`, R`$(2^x)'=(e^{x\ln2})'=\ln2\cdot2^x$.`, R`$(2^x)'=(e^{x\ln2})'=\ln2\cdot2^x$.`),
      L(R`Pour primitiver, multiplie-t-on ou divise-t-on par $\ln2$ ?`, R`To antidifferentiate, do you multiply or divide by $\ln2$?`, R`للبحث عن دالة أصلية هل نضرب أم نقسم على $\ln2$؟`), L(R`On divise.`, R`Divide.`, R`نقسم.`)],
     [G.concl, L(R`Écris $2^x$ divisé par $\ln2$ et vérifie en dérivant.`, R`Write $2^x$ divided by $\ln2$ and check by differentiating.`, R`اكتب $2^x$ مقسوما على $\ln2$ وتحقق بالاشتقاق.`)]],
    M.exp);
  add('p7-a1',
    [L(R`$e^{-x}$ est de la forme $e^{ax}$ avec $a=-1$.`, R`$e^{-x}$ is of the form $e^{ax}$ with $a=-1$.`, R`$e^{-x}$ على الشكل $e^{ax}$ مع $a=-1$.`),
     L(R`Sur $]0,+\infty[$, $|x|=x$.`, R`On $]0,+\infty[$, $|x|=x$.`, R`على $]0,+\infty[$ لدينا $|x|=x$.`)],
    [[L('premier terme', 'first term', 'الحد الأول'), L(R`$e^{-x}\to\frac{1}{-1}e^{-x}$.`, R`$e^{-x}\to\frac{1}{-1}e^{-x}$.`, R`$e^{-x}\to\frac{1}{-1}e^{-x}$.`),
      L(R`Quel signe a ce terme ?`, R`What sign does this term have?`, R`ما إشارة هذا الحد؟`), L(R`Moins.`, R`Minus.`, R`سالبة.`)],
     [L('second terme', 'second term', 'الحد الثاني'), L(R`$\frac1x\to\ln|x|=\ln x$ ici. Additionne et vérifie.`, R`$\frac1x\to\ln|x|=\ln x$ here. Add and check.`, R`$\frac1x\to\ln|x|=\ln x$ هنا. اجمع وتحقق.`)]],
    M.exp);
  add('p7-a2',
    [L(R`Sur $]-\infty,0[$, $|x|=-x$.`, R`On $]-\infty,0[$, $|x|=-x$.`, R`على $]-\infty,0[$ لدينا $|x|=-x$.`),
     L(R`Écris les primitives, puis impose la valeur en $-1$.`, R`Write the antiderivatives, then impose the value at $-1$.`, R`اكتب الدوال الأصلية ثم افرض القيمة في $-1$.`)],
    [[G.gen, L(R`Primitives : $\ln(-x)+c$.`, R`Antiderivatives: $\ln(-x)+c$.`, R`الدوال الأصلية: $\ln(-x)+c$.`),
      L(R`Que vaut $\ln(-(-1))$ ?`, R`What is $\ln(-(-1))$?`, R`كم يساوي $\ln(-(-1))$؟`), L(R`$\ln1=0$.`, R`$\ln1=0$.`, R`$\ln1=0$.`)],
     [G.c, L(R`$0+c=2$ : remplace la valeur de $c$.`, R`$0+c=2$: substitute the value of $c$.`, R`$0+c=2$: عوض قيمة $c$.`)]],
    M.exp);
  add('p7-m1',
    [L(R`Deux termes de la forme $e^{ax}$, avec $a=2$ et $a=-2$.`, R`Two terms of the form $e^{ax}$, with $a=2$ and $a=-2$.`, R`حدان على الشكل $e^{ax}$ مع $a=2$ و$a=-2$.`),
     L(R`Chacun reçoit son facteur $\frac1a$.`, R`Each gets its own factor $\frac1a$.`, R`كل منهما يأخذ معامله $\frac1a$.`)],
    [[G.prim, L(R`$e^{2x}\to\frac12e^{2x}$ et $e^{-2x}\to\frac{1}{-2}e^{-2x}$.`, R`$e^{2x}\to\frac12e^{2x}$ and $e^{-2x}\to\frac{1}{-2}e^{-2x}$.`, R`$e^{2x}\to\frac12e^{2x}$ و$e^{-2x}\to\frac{1}{-2}e^{-2x}$.`),
      L(R`Le second terme est-il positif ou négatif ?`, R`Is the second term positive or negative?`, R`هل الحد الثاني موجب أم سالب؟`), L(R`Négatif.`, R`Negative.`, R`سالب.`)],
     [G.concl, L(R`Rassemble sur un dénominateur commun $2$ et vérifie en dérivant.`, R`Put them over the common denominator $2$ and check by differentiating.`, R`اجمعهما على المقام المشترك $2$ وتحقق بالاشتقاق.`)]],
    M.exp);
  add('p7-m2',
    [L(R`$3^x\,e^x=(3e)^x$.`, R`$3^x\,e^x=(3e)^x$.`, R`$3^x\,e^x=(3e)^x$.`),
     L(R`C’est la forme $a^x$ avec $a=3e$.`, R`It is the form $a^x$ with $a=3e$.`, R`إنه الشكل $a^x$ مع $a=3e$.`)],
    [[L('regrouper', 'group', 'التجميع'), L(R`$a=3e>0$ et $a\neq1$ : la formule $\frac{a^x}{\ln a}$ s’applique.`, R`$a=3e>0$ and $a\neq1$: the formula $\frac{a^x}{\ln a}$ applies.`, R`$a=3e>0$ و$a\neq1$: الصيغة $\frac{a^x}{\ln a}$ تطبق.`),
      L(R`Que vaut $\ln(3e)$ ?`, R`What is $\ln(3e)$?`, R`كم يساوي $\ln(3e)$؟`), L(R`$\ln3+\ln e=\ln3+1$.`, R`$\ln3+\ln e=\ln3+1$.`, R`$\ln3+\ln e=\ln3+1$.`)],
     [G.concl, L(R`Écris la primitive avec ce dénominateur ; ne primitive pas un seul facteur en gardant l’autre.`, R`Write the antiderivative with that denominator; do not antidifferentiate one factor and keep the other.`, R`اكتب الدالة الأصلية بهذا المقام؛ لا تبحث عن دالة أصلية لعامل واحد مع الاحتفاظ بالآخر.`)]],
    M.exp);

  /* ───── p8 ───── */
  add('p8-u2',
    [L(R`Une primitive de $\cos$ est $\sin$.`, R`An antiderivative of $\cos$ is $\sin$.`, R`دالة أصلية لـ $\cos$ هي $\sin$.`),
     L(R`Dérive $\sin(3x)$ : quel facteur apparaît ?`, R`Differentiate $\sin(3x)$: which factor appears?`, R`اشتق $\sin(3x)$: أي معامل يظهر؟`)],
    [[G.diff, L(R`$(\sin3x)'=3\cos3x$.`, R`$(\sin3x)'=3\cos3x$.`, R`$(\sin3x)'=3\cos3x$.`),
      L(R`Quel coefficient faut-il mettre devant $\sin3x$ ?`, R`Which coefficient must go in front of $\sin3x$?`, R`أي معامل يجب وضعه أمام $\sin3x$؟`), L(R`$\frac13$.`, R`$\frac13$.`, R`$\frac13$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Le signe : $\cos\to\sin$, sans moins. Dérive pour contrôler.`, R`The sign: $\cos\to\sin$, no minus. Differentiate to check.`, R`الإشارة: $\cos\to\sin$ بدون سالب. اشتق للمراقبة.`)]],
    M.trig);
  add('p8-u3',
    [L(R`Quelle fonction usuelle a pour dérivée $\frac{1}{1+x^2}$ ?`, R`Which standard function has derivative $\frac{1}{1+x^2}$?`, R`أي دالة اعتيادية مشتقتها $\frac{1}{1+x^2}$؟`),
     L(R`Le numérateur est $1$, pas $2x$ : ce n’est pas $\frac{u'}{u}$.`, R`The numerator is $1$, not $2x$: this is not $\frac{u'}{u}$.`, R`البسط $1$ وليس $2x$: ليس $\frac{u'}{u}$.`)],
    [[G.form, L(R`Pour $\ln(1+x^2)$, il faudrait $2x$ au numérateur.`, R`For $\ln(1+x^2)$, you would need $2x$ in the numerator.`, R`بالنسبة لـ $\ln(1+x^2)$ يلزم $2x$ في البسط.`),
      L(R`Quelle est la dérivée de $\arctan x$ ?`, R`What is the derivative of $\arctan x$?`, R`ما مشتقة $\arctan x$؟`), L(R`$\frac{1}{1+x^2}$.`, R`$\frac{1}{1+x^2}$.`, R`$\frac{1}{1+x^2}$.`)],
     [G.concl, L(R`Lis la ligne du tableau à l’envers.`, R`Read the table line backwards.`, R`اقرأ سطر الجدول بالعكس.`)]],
    M.trig);
  add('p8-a1',
    [L(R`$\sin(ax+b)\to-\frac1a\cos(ax+b)$.`, R`$\sin(ax+b)\to-\frac1a\cos(ax+b)$.`, R`$\sin(ax+b)\to-\frac1a\cos(ax+b)$.`),
     L(R`Ici $a=2$ et $b=-\frac\pi3$.`, R`Here $a=2$ and $b=-\frac\pi3$.`, R`هنا $a=2$ و$b=-\frac\pi3$.`)],
    [[L('identifier $a$', 'identify $a$', 'تحديد $a$'), L(R`Le coefficient de $x$ est $2$ ; le $-\frac\pi3$ ne change pas le facteur.`, R`The coefficient of $x$ is $2$; the $-\frac\pi3$ does not change the factor.`, R`معامل $x$ هو $2$؛ و$-\frac\pi3$ لا يغير المعامل.`),
      L(R`Quel facteur devant le cosinus ?`, R`Which factor in front of the cosine?`, R`أي معامل أمام جيب التمام؟`), L(R`$-\frac12$.`, R`$-\frac12$.`, R`$-\frac12$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Dérive : $-\frac12\times\left(-2\sin(\dots)\right)$ doit redonner $\sin(\dots)$.`, R`Differentiate: $-\frac12\times\left(-2\sin(\dots)\right)$ must give back $\sin(\dots)$.`, R`اشتق: $-\frac12\times\left(-2\sin(\dots)\right)$ يجب أن تعطي $\sin(\dots)$.`)]],
    M.trig);
  add('p8-a2',
    [L(R`$\frac{1}{\cos^2x}=1+\tan^2x$.`, R`$\frac{1}{\cos^2x}=1+\tan^2x$.`, R`$\frac{1}{\cos^2x}=1+\tan^2x$.`),
     L(R`Quelle fonction a pour dérivée $1+\tan^2x$ ?`, R`Which function has derivative $1+\tan^2x$?`, R`أي دالة مشتقتها $1+\tan^2x$؟`)],
    [[G.form, L(R`C’est une ligne du tableau : la dérivée de $\tan$, lue à l’envers.`, R`It is a table line: the derivative of $\tan$, read backwards.`, R`إنه سطر من الجدول: مشتقة $\tan$ مقروءة بالعكس.`),
      L(R`Faut-il un signe moins ?`, R`Is a minus sign needed?`, R`هل تلزم إشارة سالبة؟`), L(R`Non : $(\tan x)'$ est positive.`, R`No: $(\tan x)'$ is positive.`, R`لا: $(\tan x)'$ موجبة.`)],
     [L('l’intervalle', 'the interval', 'المجال'), L(R`Sur $\left]-\frac\pi2,\frac\pi2\right[$, $\cos x\neq0$ : $\tan$ y est définie et dérivable.`, R`On $\left]-\frac\pi2,\frac\pi2\right[$, $\cos x\neq0$: $\tan$ is defined and differentiable there.`, R`على $\left]-\frac\pi2,\frac\pi2\right[$ لدينا $\cos x\neq0$: $\tan$ معرفة وقابلة للاشتقاق.`)]],
    M.trig);
  add('p8-m1',
    [L(R`Fais apparaître $1+\tan^2x$.`, R`Bring out $1+\tan^2x$.`, R`أظهر $1+\tan^2x$.`),
     L(R`$\tan^2x=(1+\tan^2x)-1$.`, R`$\tan^2x=(1+\tan^2x)-1$.`, R`$\tan^2x=(1+\tan^2x)-1$.`)],
    [[L('décomposer', 'decompose', 'التفكيك'), L(R`Deux morceaux : $1+\tan^2x$ et $-1$.`, R`Two pieces: $1+\tan^2x$ and $-1$.`, R`جزآن: $1+\tan^2x$ و$-1$.`),
      L(R`Quelle est une primitive de $-1$ ?`, R`What is an antiderivative of $-1$?`, R`ما دالة أصلية لـ $-1$؟`), L(R`$-x$.`, R`$-x$.`, R`$-x$.`)],
     [G.concl, L(R`Additionne la primitive de $1+\tan^2x$ et celle de $-1$ ; vérifie en dérivant.`, R`Add the antiderivative of $1+\tan^2x$ and that of $-1$; check by differentiating.`, R`اجمع الدالة الأصلية لـ $1+\tan^2x$ والدالة الأصلية لـ $-1$؛ تحقق بالاشتقاق.`)]],
    M.trig);
  add('p8-m2',
    [L(R`Les primitives sont $\arctan x+c$.`, R`The antiderivatives are $\arctan x+c$.`, R`الدوال الأصلية هي $\arctan x+c$.`),
     L(R`Quel angle de $\left]-\frac\pi2,\frac\pi2\right[$ a pour tangente $1$ ?`, R`Which angle in $\left]-\frac\pi2,\frac\pi2\right[$ has tangent $1$?`, R`أي زاوية في $\left]-\frac\pi2,\frac\pi2\right[$ ظلها $1$؟`)],
    [[G.c, L(R`$\arctan1+c=0$.`, R`$\arctan1+c=0$.`, R`$\arctan1+c=0$.`),
      L(R`Que vaut $\arctan1$ ?`, R`What is $\arctan1$?`, R`كم يساوي $\arctan1$؟`), L(R`$\frac\pi4$.`, R`$\frac\pi4$.`, R`$\frac\pi4$.`)],
     [G.concl, L(R`Déduis $c$ (attention au signe) et écris la fonction.`, R`Deduce $c$ (mind the sign) and write the function.`, R`استنتج $c$ (انتبه للإشارة) واكتب الدالة.`)]],
    M.cond);
})(window.SUITES);
