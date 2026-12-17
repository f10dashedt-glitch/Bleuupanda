/* Les primitives · tutor help, part 3: p9–p13 (composite forms, methods, checking). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd, M = S.tutorM, G = S.tutorG;
  const U = L('repérer $u$ et $u\'$', 'spot $u$ and $u\'$', 'تحديد $u$ و$u\'$');

  /* ───── p9 ───── */
  add('p9-u2',
    [L(R`Qu’est-ce qui est élevé à la puissance $3$ ?`, R`What is raised to the power $3$?`, R`ما المرفوع إلى القوة $3$؟`),
     L(R`Compare sa dérivée avec le facteur $2x$.`, R`Compare its derivative with the factor $2x$.`, R`قارن مشتقته بالعامل $2x$.`)],
    [[U, L(R`$u=x^2+1$, donc $u'=2x$ : le facteur devant est exactement $u'$.`, R`$u=x^2+1$, so $u'=2x$: the factor in front is exactly $u'$.`, R`$u=x^2+1$ إذن $u'=2x$: العامل في المقدمة هو بالضبط $u'$.`),
      L(R`Quelle forme du tableau reconnais-tu ?`, R`Which form from the table do you recognise?`, R`أي شكل من الجدول تتعرف عليه؟`), L(R`$u'u^3$.`, R`$u'u^3$.`, R`$u'u^3$.`)],
     [G.prim, L(R`Applique $u'u^n\to\frac{u^{n+1}}{n+1}$ avec $n=3$ ; le $2x$ ne reste pas dans la réponse.`, R`Apply $u'u^n\to\frac{u^{n+1}}{n+1}$ with $n=3$; the $2x$ does not stay in the answer.`, R`طبق $u'u^n\to\frac{u^{n+1}}{n+1}$ مع $n=3$؛ لا يبقى $2x$ في الجواب.`)]],
    M.upow);
  add('p9-u3',
    [L(R`Regarde l’exposant de $x^2+1$ au dénominateur.`, R`Look at the exponent of $x^2+1$ in the denominator.`, R`انظر إلى أس $x^2+1$ في المقام.`),
     L(R`$\frac{1}{u^2}=u^{-2}$ : exposant $-2$, pas $-1$.`, R`$\frac{1}{u^2}=u^{-2}$: exponent $-2$, not $-1$.`, R`$\frac{1}{u^2}=u^{-2}$: الأس $-2$ وليس $-1$.`)],
    [[U, L(R`$u=x^2+1$, $u'=2x$ : $f=u'u^{-2}$.`, R`$u=x^2+1$, $u'=2x$: $f=u'u^{-2}$.`, R`$u=x^2+1$ و$u'=2x$: $f=u'u^{-2}$.`),
      L(R`Un logarithme apparaît-il pour l’exposant $-2$ ?`, R`Does a logarithm appear for exponent $-2$?`, R`هل يظهر لوغاريتم مع الأس $-2$؟`), L(R`Non, seulement pour $-1$.`, R`No, only for $-1$.`, R`لا، فقط مع $-1$.`)],
     [G.prim, L(R`$u^{-2}\to\frac{u^{-1}}{-1}$ : réécris avec $u=x^2+1$.`, R`$u^{-2}\to\frac{u^{-1}}{-1}$: rewrite with $u=x^2+1$.`, R`$u^{-2}\to\frac{u^{-1}}{-1}$: أعد الكتابة مع $u=x^2+1$.`)]],
    M.upow);
  add('p9-a1',
    [L(R`Lequel, de $\sin x$ ou $\cos x$, est élevé à une puissance ?`, R`Which of $\sin x$ or $\cos x$ is raised to a power?`, R`أيهما مرفوع إلى قوة: $\sin x$ أم $\cos x$؟`),
     L(R`L’autre facteur doit être sa dérivée.`, R`The other factor must be its derivative.`, R`العامل الآخر يجب أن يكون مشتقته.`)],
    [[U, L(R`$u=\sin x$, $u'=\cos x$ : $f=u'u^3$.`, R`$u=\sin x$, $u'=\cos x$: $f=u'u^3$.`, R`$u=\sin x$ و$u'=\cos x$: $f=u'u^3$.`),
      L(R`Quel est le nouvel exposant ?`, R`What is the new exponent?`, R`ما الأس الجديد؟`), L(R`$4$.`, R`$4$.`, R`$4$.`)],
     [G.prim, L(R`$\frac{u^4}{4}$ avec $u=\sin x$ ; le $\cos x$ disparaît.`, R`$\frac{u^4}{4}$ with $u=\sin x$; the $\cos x$ disappears.`, R`$\frac{u^4}{4}$ مع $u=\sin x$؛ يختفي $\cos x$.`)]],
    M.upow);
  add('p9-a2',
    [L(R`Il y a une racine au dénominateur : pense à $\frac{u'}{2\sqrt u}\to\sqrt u$.`, R`There is a root in the denominator: think of $\frac{u'}{2\sqrt u}\to\sqrt u$.`, R`يوجد جذر في المقام: فكر في $\frac{u'}{2\sqrt u}\to\sqrt u$.`),
     L(R`Avec $u=x^2+1$, $u'=2x$. Compare $\frac{x}{\sqrt u}$ et $\frac{2x}{2\sqrt u}$.`, R`With $u=x^2+1$, $u'=2x$. Compare $\frac{x}{\sqrt u}$ and $\frac{2x}{2\sqrt u}$.`, R`مع $u=x^2+1$ لدينا $u'=2x$. قارن $\frac{x}{\sqrt u}$ و$\frac{2x}{2\sqrt u}$.`)],
    [[L('ajuster', 'adjust', 'التعديل'), L(R`$\frac{x}{\sqrt u}=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$ : aucun facteur à compenser.`, R`$\frac{x}{\sqrt u}=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$: no factor to compensate.`, R`$\frac{x}{\sqrt u}=\frac{2x}{2\sqrt u}=\frac{u'}{2\sqrt u}$: لا معامل يعوض.`),
      L(R`$u$ est-il strictement positif ?`, R`Is $u$ strictly positive?`, R`هل $u$ موجبة قطعا؟`), L(R`Oui : $x^2+1\ge1$.`, R`Yes: $x^2+1\ge1$.`, R`نعم: $x^2+1\ge1$.`)],
     [G.prim, L(R`Applique la formule et vérifie : $(\sqrt u)'=\frac{u'}{2\sqrt u}$.`, R`Apply the formula and check: $(\sqrt u)'=\frac{u'}{2\sqrt u}$.`, R`طبق الصيغة وتحقق: $(\sqrt u)'=\frac{u'}{2\sqrt u}$.`)]],
    M.upow);
  add('p9-m1',
    [L(R`Écris $\frac{\ln x}{x}=\frac1x\cdot\ln x$.`, R`Write $\frac{\ln x}{x}=\frac1x\cdot\ln x$.`, R`اكتب $\frac{\ln x}{x}=\frac1x\cdot\ln x$.`),
     L(R`$\frac1x$ est la dérivée de quelle fonction présente dans l’expression ?`, R`$\frac1x$ is the derivative of which function present in the expression?`, R`$\frac1x$ مشتقة أي دالة موجودة في التعبير؟`)],
    [[U, L(R`$u=\ln x$, $u'=\frac1x$ : $f=u'\,u^1$.`, R`$u=\ln x$, $u'=\frac1x$: $f=u'\,u^1$.`, R`$u=\ln x$ و$u'=\frac1x$: $f=u'\,u^1$.`),
      L(R`$\ln x$ est-il au numérateur ou au dénominateur ?`, R`Is $\ln x$ in the numerator or the denominator?`, R`هل $\ln x$ في البسط أم في المقام؟`), L(R`Au numérateur : ce n’est donc pas $\frac{u'}{u}$.`, R`In the numerator: so it is not $\frac{u'}{u}$.`, R`في البسط: إذن ليس $\frac{u'}{u}$.`)],
     [G.prim, L(R`$u'u\to\frac{u^2}{2}$ avec $u=\ln x$.`, R`$u'u\to\frac{u^2}{2}$ with $u=\ln x$.`, R`$u'u\to\frac{u^2}{2}$ مع $u=\ln x$.`)]],
    M.upow);
  add('p9-m2',
    [L(R`$\frac{1}{(2x+1)^3}=(2x+1)^{-3}$ avec $u=2x+1$.`, R`$\frac{1}{(2x+1)^3}=(2x+1)^{-3}$ with $u=2x+1$.`, R`$\frac{1}{(2x+1)^3}=(2x+1)^{-3}$ مع $u=2x+1$.`),
     L(R`$u'=2$ n’est pas écrit : il faut l’ajuster.`, R`$u'=2$ is not written: it must be adjusted.`, R`$u'=2$ غير مكتوبة: يجب تعديلها.`)],
    [[L('ajuster', 'adjust', 'التعديل'), L(R`$u^{-3}=\frac12\cdot2u^{-3}=\frac12u'u^{-3}$.`, R`$u^{-3}=\frac12\cdot2u^{-3}=\frac12u'u^{-3}$.`, R`$u^{-3}=\frac12\cdot2u^{-3}=\frac12u'u^{-3}$.`),
      L(R`Quelle est une primitive de $u'u^{-3}$ ?`, R`What is an antiderivative of $u'u^{-3}$?`, R`ما دالة أصلية لـ $u'u^{-3}$؟`), L(R`$\frac{u^{-2}}{-2}$.`, R`$\frac{u^{-2}}{-2}$.`, R`$\frac{u^{-2}}{-2}$.`)],
     [G.concl, L(R`Multiplie par $\frac12$ et réécris en fraction : les deux facteurs $\frac12$ se combinent.`, R`Multiply by $\frac12$ and rewrite as a fraction: the two factors $\frac12$ combine.`, R`اضرب في $\frac12$ وأعد الكتابة على شكل كسر: يتجمع المعاملان $\frac12$.`)]],
    M.upow);

  /* ───── p10 ───── */
  add('p10-u2',
    [L(R`Dérive le dénominateur et compare avec le numérateur.`, R`Differentiate the denominator and compare with the numerator.`, R`اشتق المقام وقارن مع البسط.`),
     L(R`Le dénominateur est-il au carré ?`, R`Is the denominator squared?`, R`هل المقام مربع؟`)],
    [[U, L(R`$u=x^2+1$, $u'=2x$ : le numérateur est exactement $u'$.`, R`$u=x^2+1$, $u'=2x$: the numerator is exactly $u'$.`, R`$u=x^2+1$ و$u'=2x$: البسط هو بالضبط $u'$.`),
      L(R`Faut-il une valeur absolue ?`, R`Is an absolute value needed?`, R`هل تلزم قيمة مطلقة؟`), L(R`Non : $x^2+1>0$.`, R`No: $x^2+1>0$.`, R`لا: $x^2+1>0$.`)],
     [G.prim, L(R`$\frac{u'}{u}\to\ln u$ : écris le résultat avec $u=x^2+1$.`, R`$\frac{u'}{u}\to\ln u$: write the result with $u=x^2+1$.`, R`$\frac{u'}{u}\to\ln u$: اكتب النتيجة مع $u=x^2+1$.`)]],
    M.ulog);
  add('p10-u3',
    [L(R`Où le logarithme est-il défini ?`, R`Where is the logarithm defined?`, R`أين يكون اللوغاريتم معرفا؟`),
     L(R`Dérive $\ln(-u)$ quand $u< 0$.`, R`Differentiate $\ln(-u)$ when $u< 0$.`, R`اشتق $\ln(-u)$ عندما $u< 0$.`)],
    [[L('le cas $u< 0$', 'the case $u< 0$', 'الحالة $u< 0$'), L(R`$(\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}$.`, R`$(\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}$.`, R`$(\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}$.`),
      L(R`$\ln u$ existe-t-il quand $u< 0$ ?`, R`Does $\ln u$ exist when $u< 0$?`, R`هل $\ln u$ موجودة عندما $u< 0$؟`), L(R`Non.`, R`No.`, R`لا.`)],
     [G.concl, L(R`$|u|$ vaut $u$ ou $-u$ selon le signe : une seule écriture couvre les deux cas.`, R`$|u|$ is $u$ or $-u$ depending on the sign: one expression covers both cases.`, R`$|u|$ تساوي $u$ أو $-u$ حسب الإشارة: كتابة واحدة تشمل الحالتين.`)]],
    M.ulog);
  add('p10-a1',
    [L(R`$\tan x=\frac{\sin x}{\cos x}$.`, R`$\tan x=\frac{\sin x}{\cos x}$.`, R`$\tan x=\frac{\sin x}{\cos x}$.`),
     L(R`Quelle est la dérivée du dénominateur $\cos x$ ?`, R`What is the derivative of the denominator $\cos x$?`, R`ما مشتقة المقام $\cos x$؟`)],
    [[U, L(R`$u=\cos x$, $u'=-\sin x$, donc $\sin x=-u'$ et $\tan x=-\frac{u'}{u}$.`, R`$u=\cos x$, $u'=-\sin x$, so $\sin x=-u'$ and $\tan x=-\frac{u'}{u}$.`, R`$u=\cos x$ و$u'=-\sin x$ إذن $\sin x=-u'$ و$\tan x=-\frac{u'}{u}$.`),
      L(R`Quel est le signe de $\cos x$ sur $\left]-\frac\pi2,\frac\pi2\right[$ ?`, R`What is the sign of $\cos x$ on $\left]-\frac\pi2,\frac\pi2\right[$?`, R`ما إشارة $\cos x$ على $\left]-\frac\pi2,\frac\pi2\right[$؟`), L(R`Strictement positif.`, R`Strictly positive.`, R`موجبة قطعا.`)],
     [G.prim, L(R`$-\frac{u'}{u}\to-\ln u$ : écris-le avec $u=\cos x$, sans valeur absolue ici.`, R`$-\frac{u'}{u}\to-\ln u$: write it with $u=\cos x$, no absolute value here.`, R`$-\frac{u'}{u}\to-\ln u$: اكتبها مع $u=\cos x$ بدون قيمة مطلقة هنا.`)]],
    M.ulog);
  add('p10-a2',
    [L(R`Écris $\frac{1}{x\ln x}=\frac{1/x}{\ln x}$.`, R`Write $\frac{1}{x\ln x}=\frac{1/x}{\ln x}$.`, R`اكتب $\frac{1}{x\ln x}=\frac{1/x}{\ln x}$.`),
     L(R`Le numérateur $\frac1x$ est la dérivée de quoi ?`, R`The numerator $\frac1x$ is the derivative of what?`, R`البسط $\frac1x$ مشتقة ماذا؟`)],
    [[U, L(R`$u=\ln x$, $u'=\frac1x$ : $f=\frac{u'}{u}$.`, R`$u=\ln x$, $u'=\frac1x$: $f=\frac{u'}{u}$.`, R`$u=\ln x$ و$u'=\frac1x$: $f=\frac{u'}{u}$.`),
      L(R`Quel est le signe de $\ln x$ sur $]1,+\infty[$ ?`, R`What is the sign of $\ln x$ on $]1,+\infty[$?`, R`ما إشارة $\ln x$ على $]1,+\infty[$؟`), L(R`Strictement positif.`, R`Strictly positive.`, R`موجبة قطعا.`)],
     [G.prim, L(R`$\frac{u'}{u}\to\ln u$ : remplace $u$ par $\ln x$.`, R`$\frac{u'}{u}\to\ln u$: replace $u$ with $\ln x$.`, R`$\frac{u'}{u}\to\ln u$: عوض $u$ بـ $\ln x$.`)]],
    M.ulog);
  add('p10-m1',
    [L(R`Avec $u=2x-1$, $u'=2$ : ajuste le numérateur $3$.`, R`With $u=2x-1$, $u'=2$: adjust the numerator $3$.`, R`مع $u=2x-1$ لدينا $u'=2$: عدل البسط $3$.`),
     L(R`Quel est le signe de $2x-1$ sur $\left]-\infty,\frac12\right[$ ?`, R`What is the sign of $2x-1$ on $\left]-\infty,\frac12\right[$?`, R`ما إشارة $2x-1$ على $\left]-\infty,\frac12\right[$؟`)],
    [[L('ajuster', 'adjust', 'التعديل'), L(R`$\frac{3}{u}=\frac32\cdot\frac{2}{u}=\frac32\cdot\frac{u'}{u}$.`, R`$\frac{3}{u}=\frac32\cdot\frac{2}{u}=\frac32\cdot\frac{u'}{u}$.`, R`$\frac{3}{u}=\frac32\cdot\frac{2}{u}=\frac32\cdot\frac{u'}{u}$.`),
      L(R`Que vaut $|2x-1|$ sur cet intervalle ?`, R`What is $|2x-1|$ on this interval?`, R`كم تساوي $|2x-1|$ على هذا المجال؟`), L(R`$1-2x$, car $2x-1< 0$.`, R`$1-2x$, since $2x-1< 0$.`, R`$1-2x$ لأن $2x-1< 0$.`)],
     [G.prim, L(R`$\frac32\ln|u|$, puis remplace $|u|$ par son expression sans valeur absolue.`, R`$\frac32\ln|u|$, then replace $|u|$ with its expression without absolute value.`, R`$\frac32\ln|u|$ ثم عوض $|u|$ بتعبيرها بدون قيمة مطلقة.`)]],
    M.ulog);
  add('p10-m2',
    [L(R`Le numérateur $e^x$ est-il la dérivée du dénominateur ?`, R`Is the numerator $e^x$ the derivative of the denominator?`, R`هل البسط $e^x$ مشتقة المقام؟`),
     L(R`Puis fixe la constante avec $F(0)=0$.`, R`Then fix the constant with $F(0)=0$.`, R`ثم حدد الثابتة بـ $F(0)=0$.`)],
    [[G.gen, L(R`$u=e^x+1>0$, $u'=e^x$ : primitives $\ln(e^x+1)+c$.`, R`$u=e^x+1>0$, $u'=e^x$: antiderivatives $\ln(e^x+1)+c$.`, R`$u=e^x+1>0$ و$u'=e^x$: الدوال الأصلية $\ln(e^x+1)+c$.`),
      L(R`Que vaut $\ln(e^0+1)$ ?`, R`What is $\ln(e^0+1)$?`, R`كم يساوي $\ln(e^0+1)$؟`), L(R`$\ln2$.`, R`$\ln2$.`, R`$\ln2$.`)],
     [G.c, L(R`$\ln2+c=0$ ; puis regroupe les deux logarithmes avec $\ln a-\ln b=\ln\frac ab$.`, R`$\ln2+c=0$; then combine the two logarithms with $\ln a-\ln b=\ln\frac ab$.`, R`$\ln2+c=0$؛ ثم اجمع اللوغاريتمين بـ $\ln a-\ln b=\ln\frac ab$.`)]],
    M.ulog);

  /* ───── p11 ───── */
  add('p11-u2',
    [L(R`Qu’y a-t-il dans l’exposant de l’exponentielle ?`, R`What is in the exponent of the exponential?`, R`ماذا يوجد في أس الدالة الأسية؟`),
     L(R`Dérive cet exposant et compare avec $2x+1$.`, R`Differentiate that exponent and compare with $2x+1$.`, R`اشتق هذا الأس وقارن مع $2x+1$.`)],
    [[U, L(R`$u=x^2+x$, $u'=2x+1$ : $f=u'e^u$.`, R`$u=x^2+x$, $u'=2x+1$: $f=u'e^u$.`, R`$u=x^2+x$ و$u'=2x+1$: $f=u'e^u$.`),
      L(R`Que devient le facteur $u'$ dans la primitive ?`, R`What happens to the factor $u'$ in the antiderivative?`, R`ماذا يحدث للعامل $u'$ في الدالة الأصلية؟`), L(R`Il disparaît.`, R`It disappears.`, R`يختفي.`)],
     [G.prim, L(R`$u'e^u\to e^u$ : remplace $u$.`, R`$u'e^u\to e^u$: substitute $u$.`, R`$u'e^u\to e^u$: عوض $u$.`)]],
    M.ucomp);
  add('p11-u3',
    [L(R`Qu’y a-t-il à l’intérieur du cosinus ?`, R`What is inside the cosine?`, R`ماذا يوجد داخل جيب التمام؟`),
     L(R`Le facteur $2x$ est-il sa dérivée ?`, R`Is the factor $2x$ its derivative?`, R`هل العامل $2x$ مشتقته؟`)],
    [[U, L(R`$u=x^2$, $u'=2x$ : $f=u'\cos u$.`, R`$u=x^2$, $u'=2x$: $f=u'\cos u$.`, R`$u=x^2$ و$u'=2x$: $f=u'\cos u$.`),
      L(R`Quelle est une primitive de $u'\cos u$ ?`, R`What is an antiderivative of $u'\cos u$?`, R`ما دالة أصلية لـ $u'\cos u$؟`), L(R`$\sin u$.`, R`$\sin u$.`, R`$\sin u$.`)],
     [G.concl, L(R`Remplace $u$ par $x^2$ ; ni signe moins, ni facteur $2x$.`, R`Replace $u$ with $x^2$; no minus sign, no factor $2x$.`, R`عوض $u$ بـ $x^2$؛ لا إشارة سالبة ولا عامل $2x$.`)]],
    M.ucomp);
  add('p11-a1',
    [L(R`$4x^2=(2x)^2$ : fais apparaître $1+u^2$.`, R`$4x^2=(2x)^2$: bring out $1+u^2$.`, R`$4x^2=(2x)^2$: أظهر $1+u^2$.`),
     L(R`Avec $u=2x$, $u'=2$ : il manque ce $2$ au numérateur.`, R`With $u=2x$, $u'=2$: that $2$ is missing from the numerator.`, R`مع $u=2x$ لدينا $u'=2$: ينقص هذا $2$ في البسط.`)],
    [[L('ajuster', 'adjust', 'التعديل'), L(R`$\frac{1}{1+(2x)^2}=\frac12\cdot\frac{2}{1+(2x)^2}=\frac12\cdot\frac{u'}{1+u^2}$.`, R`$\frac{1}{1+(2x)^2}=\frac12\cdot\frac{2}{1+(2x)^2}=\frac12\cdot\frac{u'}{1+u^2}$.`, R`$\frac{1}{1+(2x)^2}=\frac12\cdot\frac{2}{1+(2x)^2}=\frac12\cdot\frac{u'}{1+u^2}$.`),
      L(R`Quelle est une primitive de $\frac{u'}{1+u^2}$ ?`, R`What is an antiderivative of $\frac{u'}{1+u^2}$?`, R`ما دالة أصلية لـ $\frac{u'}{1+u^2}$؟`), L(R`$\arctan u$.`, R`$\arctan u$.`, R`$\arctan u$.`)],
     [G.concl, L(R`Garde le facteur $\frac12$ et remplace $u$.`, R`Keep the factor $\frac12$ and substitute $u$.`, R`احتفظ بالمعامل $\frac12$ وعوض $u$.`)]],
    M.ucomp);
  add('p11-a2',
    [L(R`$u=x^2$, $u'=2x$ ; ici on n’a que $x$.`, R`$u=x^2$, $u'=2x$; here there is only $x$.`, R`$u=x^2$ و$u'=2x$؛ وهنا لدينا $x$ فقط.`),
     L(R`Une primitive de $u'\sin u$ est $-\cos u$.`, R`An antiderivative of $u'\sin u$ is $-\cos u$.`, R`دالة أصلية لـ $u'\sin u$ هي $-\cos u$.`)],
    [[L('ajuster', 'adjust', 'التعديل'), L(R`$x\sin(x^2)=\frac12\cdot2x\sin(x^2)=\frac12u'\sin u$.`, R`$x\sin(x^2)=\frac12\cdot2x\sin(x^2)=\frac12u'\sin u$.`, R`$x\sin(x^2)=\frac12\cdot2x\sin(x^2)=\frac12u'\sin u$.`),
      L(R`Quels sont le coefficient et le signe devant le cosinus ?`, R`What are the coefficient and sign in front of the cosine?`, R`ما المعامل والإشارة أمام جيب التمام؟`), L(R`$\frac12$ multiplié par $-1$.`, R`$\frac12$ times $-1$.`, R`$\frac12$ مضروبا في $-1$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Dérive ta réponse : le $2x$ produit par la composée doit compenser le $\frac12$.`, R`Differentiate your answer: the $2x$ produced by the composite must cancel the $\frac12$.`, R`اشتق جوابك: $2x$ الناتج عن المركبة يجب أن يعوض $\frac12$.`)]],
    M.ucomp);
  add('p11-m1',
    [L(R`$u=\frac1x$ : calcule $u'$.`, R`$u=\frac1x$: compute $u'$.`, R`$u=\frac1x$: احسب $u'$.`),
     L(R`Compare $u'$ avec le facteur $\frac{1}{x^2}$ : même signe ?`, R`Compare $u'$ with the factor $\frac{1}{x^2}$: same sign?`, R`قارن $u'$ مع العامل $\frac{1}{x^2}$: نفس الإشارة؟`)],
    [[U, L(R`$u'=-\frac{1}{x^2}$, donc $\frac{1}{x^2}=-u'$ et $f=-u'e^u$.`, R`$u'=-\frac{1}{x^2}$, so $\frac{1}{x^2}=-u'$ and $f=-u'e^u$.`, R`$u'=-\frac{1}{x^2}$ إذن $\frac{1}{x^2}=-u'$ و$f=-u'e^u$.`),
      L(R`Quelle est une primitive de $-u'e^u$ ?`, R`What is an antiderivative of $-u'e^u$?`, R`ما دالة أصلية لـ $-u'e^u$؟`), L(R`$-e^u$.`, R`$-e^u$.`, R`$-e^u$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Remplace $u$ et dérive : les deux signes moins doivent s’annuler.`, R`Substitute $u$ and differentiate: the two minus signs must cancel.`, R`عوض $u$ واشتق: يجب أن تلغي الإشارتان السالبتان بعضهما.`)]],
    M.ucomp);
  add('p11-m2',
    [L(R`Ce qui est dans l’exposant de $2$, c’est $u$.`, R`What is in the exponent of $2$ is $u$.`, R`ما في أس $2$ هو $u$.`),
     L(R`$u'a^u\to\frac{a^u}{\ln a}$.`, R`$u'a^u\to\frac{a^u}{\ln a}$.`, R`$u'a^u\to\frac{a^u}{\ln a}$.`)],
    [[U, L(R`$u=\sin x$, $u'=\cos x$ : $f=u'\,2^u$.`, R`$u=\sin x$, $u'=\cos x$: $f=u'\,2^u$.`, R`$u=\sin x$ و$u'=\cos x$: $f=u'\,2^u$.`),
      L(R`Faut-il multiplier ou diviser par $\ln2$ ?`, R`Multiply or divide by $\ln2$?`, R`نضرب أم نقسم على $\ln2$؟`), L(R`Diviser.`, R`Divide.`, R`نقسم.`)],
     [G.concl, L(R`Écris $2^u$ sur $\ln2$, avec $u=\sin x$.`, R`Write $2^u$ over $\ln2$, with $u=\sin x$.`, R`اكتب $2^u$ على $\ln2$ مع $u=\sin x$.`)]],
    M.ucomp);

  /* ───── p12 ───── */
  add('p12-u2',
    [L(R`Dérive le dénominateur $x^2+1$.`, R`Differentiate the denominator $x^2+1$.`, R`اشتق المقام $x^2+1$.`),
     L(R`Il manque un facteur constant : lequel ?`, R`A constant factor is missing: which one?`, R`ينقص معامل ثابت: أيهما؟`)],
    [[L('ajuster', 'adjust', 'التعديل'), L(R`$u'=2x$ alors que le numérateur est $x=\frac12u'$.`, R`$u'=2x$ while the numerator is $x=\frac12u'$.`, R`$u'=2x$ بينما البسط $x=\frac12u'$.`),
      L(R`Quelle est une primitive de $\frac{u'}{u}$ ici ?`, R`What is an antiderivative of $\frac{u'}{u}$ here?`, R`ما دالة أصلية لـ $\frac{u'}{u}$ هنا؟`), L(R`$\ln(x^2+1)$, car $u>0$.`, R`$\ln(x^2+1)$, since $u>0$.`, R`$\ln(x^2+1)$ لأن $u>0$.`)],
     [G.concl, L(R`Multiplie par le facteur $\frac12$ trouvé.`, R`Multiply by the factor $\frac12$ found.`, R`اضرب في المعامل $\frac12$ المحصل عليه.`)]],
    M.meth);
  add('p12-u3',
    [L(R`La linéarité permet de sortir quel genre de facteur ?`, R`Linearity lets you take out what kind of factor?`, R`الخطية تسمح بإخراج أي نوع من المعاملات؟`),
     L(R`$\frac{1}{2x}$ dépend-il de $x$ ?`, R`Does $\frac{1}{2x}$ depend on $x$?`, R`هل $\frac{1}{2x}$ متعلق بـ $x$؟`)],
    [[L('tester la proposition', 'test the claim', 'اختبار الاقتراح'), L(R`Dérive $\frac{1}{2x}\ln(x^2+1)$ : la règle du produit fait apparaître un terme en $-\frac{1}{2x^2}\ln(x^2+1)$.`, R`Differentiate $\frac{1}{2x}\ln(x^2+1)$: the product rule brings in a term $-\frac{1}{2x^2}\ln(x^2+1)$.`, R`اشتق $\frac{1}{2x}\ln(x^2+1)$: قاعدة الجداء تظهر حدا $-\frac{1}{2x^2}\ln(x^2+1)$.`),
      L(R`Le résultat est-il $\frac{1}{x^2+1}$ ?`, R`Is the result $\frac{1}{x^2+1}$?`, R`هل النتيجة $\frac{1}{x^2+1}$؟`), L(R`Non : la proposition est fausse.`, R`No: the claim is false.`, R`لا: الاقتراح خاطئ.`)],
     [L('la bonne ligne', 'the right line', 'السطر الصحيح'), L(R`$\frac{1}{1+x^2}$ figure directement dans le tableau des fonctions usuelles.`, R`$\frac{1}{1+x^2}$ appears directly in the table of standard functions.`, R`$\frac{1}{1+x^2}$ موجودة مباشرة في جدول الدوال الاعتيادية.`)]],
    M.meth);
  add('p12-a1',
    [L(R`Le numérateur et le dénominateur ont le même degré : décompose.`, R`Numerator and denominator have the same degree: decompose.`, R`للبسط والمقام نفس الدرجة: فكك.`),
     L(R`Écris $x+2=(x+1)+\ldots$`, R`Write $x+2=(x+1)+\ldots$`, R`اكتب $x+2=(x+1)+\ldots$`)],
    [[L('décomposer', 'decompose', 'التفكيك'), L(R`$\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$.`, R`$\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$.`, R`$\frac{(x+1)+1}{x+1}=1+\frac{1}{x+1}$.`),
      L(R`Quel est le signe de $x+1$ sur $]-1,+\infty[$ ?`, R`What is the sign of $x+1$ on $]-1,+\infty[$?`, R`ما إشارة $x+1$ على $]-1,+\infty[$؟`), L(R`Strictement positif.`, R`Strictly positive.`, R`موجبة قطعا.`)],
     [G.prim, L(R`$1\to x$ et $\frac{1}{x+1}\to\ln(x+1)$ ; additionne.`, R`$1\to x$ and $\frac{1}{x+1}\to\ln(x+1)$; add.`, R`$1\to x$ و$\frac{1}{x+1}\to\ln(x+1)$؛ اجمع.`)]],
    M.meth);
  add('p12-a2',
    [L(R`Linéarise : $\sin^2x=\frac{1-\cos2x}{2}$.`, R`Linearise: $\sin^2x=\frac{1-\cos2x}{2}$.`, R`خطط: $\sin^2x=\frac{1-\cos2x}{2}$.`),
     L(R`$\cos2x\to\frac12\sin2x$.`, R`$\cos2x\to\frac12\sin2x$.`, R`$\cos2x\to\frac12\sin2x$.`)],
    [[L('linéariser', 'linearise', 'الإخطاط'), L(R`$\sin^2x=\frac12-\frac12\cos2x$.`, R`$\sin^2x=\frac12-\frac12\cos2x$.`, R`$\sin^2x=\frac12-\frac12\cos2x$.`),
      L(R`Que donne $-\frac12\cos2x$ ?`, R`What does $-\frac12\cos2x$ give?`, R`ماذا يعطي $-\frac12\cos2x$؟`), L(R`$-\frac12\cdot\frac12\sin2x=-\frac14\sin2x$.`, R`$-\frac12\cdot\frac12\sin2x=-\frac14\sin2x$.`, R`$-\frac12\cdot\frac12\sin2x=-\frac14\sin2x$.`)],
     [G.concl, L(R`Ajoute une primitive de $\frac12$ et vérifie en $x=0$ que la dérivée vaut $\sin^20=0$.`, R`Add an antiderivative of $\frac12$ and check at $x=0$ that the derivative is $\sin^20=0$.`, R`أضف دالة أصلية لـ $\frac12$ وتحقق عند $x=0$ من أن المشتقة تساوي $\sin^20=0$.`)]],
    M.meth);
  add('p12-m1',
    [L(R`Écris $2x+3$ à l’aide de $x+1$.`, R`Write $2x+3$ in terms of $x+1$.`, R`اكتب $2x+3$ بدلالة $x+1$.`),
     L(R`$2(x+1)=2x+2$ : que reste-t-il ?`, R`$2(x+1)=2x+2$: what is left over?`, R`$2(x+1)=2x+2$: ماذا يتبقى؟`)],
    [[L('décomposer', 'decompose', 'التفكيك'), L(R`$2x+3=2(x+1)+1$, donc $f(x)=2+\frac{1}{x+1}$.`, R`$2x+3=2(x+1)+1$, so $f(x)=2+\frac{1}{x+1}$.`, R`$2x+3=2(x+1)+1$ إذن $f(x)=2+\frac{1}{x+1}$.`),
      L(R`Quelle est une primitive de $2$ ?`, R`What is an antiderivative of $2$?`, R`ما دالة أصلية لـ $2$؟`), L(R`$2x$.`, R`$2x$.`, R`$2x$.`)],
     [G.prim, L(R`Ajoute la primitive de $\frac{1}{x+1}$ (avec $x+1>0$) et vérifie.`, R`Add the antiderivative of $\frac{1}{x+1}$ (with $x+1>0$) and check.`, R`أضف الدالة الأصلية لـ $\frac{1}{x+1}$ (مع $x+1>0$) وتحقق.`)]],
    M.meth);
  add('p12-m2',
    [L(R`$\sin2x=2\sin x\cos x$.`, R`$\sin2x=2\sin x\cos x$.`, R`$\sin2x=2\sin x\cos x$.`),
     L(R`Écris $\sin x\cos x$ comme un multiple de $\sin2x$.`, R`Write $\sin x\cos x$ as a multiple of $\sin2x$.`, R`اكتب $\sin x\cos x$ كمضاعف لـ $\sin2x$.`)],
    [[L('linéariser', 'linearise', 'الإخطاط'), L(R`$\sin x\cos x=\frac12\sin2x$.`, R`$\sin x\cos x=\frac12\sin2x$.`, R`$\sin x\cos x=\frac12\sin2x$.`),
      L(R`Quelle est une primitive de $\sin2x$ ?`, R`What is an antiderivative of $\sin2x$?`, R`ما دالة أصلية لـ $\sin2x$؟`), L(R`$-\frac12\cos2x$.`, R`$-\frac12\cos2x$.`, R`$-\frac12\cos2x$.`)],
     [G.concl, L(R`Multiplie par $\frac12$. Une autre réponse juste, $\frac{\sin^2x}{2}$ (forme $u'u$), diffère d’une constante.`, R`Multiply by $\frac12$. Another correct answer, $\frac{\sin^2x}{2}$ (form $u'u$), differs by a constant.`, R`اضرب في $\frac12$. جواب صحيح آخر $\frac{\sin^2x}{2}$ (الشكل $u'u$) يختلف بثابتة.`)]],
    M.meth);

  /* ───── p13 ───── */
  add('p13-u2',
    [L(R`Teste avec un exemple très simple : $f(x)=1$.`, R`Test with a very simple example: $f(x)=1$.`, R`اختبر بمثال بسيط جدا: $f(x)=1$.`),
     L(R`Une primitive de $1$ est $x$.`, R`An antiderivative of $1$ is $x$.`, R`دالة أصلية لـ $1$ هي $x$.`)],
    [[L('un contre-exemple', 'a counterexample', 'مثال مضاد'), L(R`Avec $f=1$ : $\frac1f=1$ et $\frac1F=\frac1x$.`, R`With $f=1$: $\frac1f=1$ and $\frac1F=\frac1x$.`, R`مع $f=1$: $\frac1f=1$ و$\frac1F=\frac1x$.`),
      L(R`La dérivée de $\frac1x$ vaut-elle $1$ ?`, R`Is the derivative of $\frac1x$ equal to $1$?`, R`هل مشتقة $\frac1x$ تساوي $1$؟`), L(R`Non : elle vaut $-\frac{1}{x^2}$.`, R`No: it is $-\frac{1}{x^2}$.`, R`لا: تساوي $-\frac{1}{x^2}$.`)],
     [G.concl, L(R`Un seul contre-exemple suffit à rejeter une « règle » générale.`, R`One counterexample is enough to reject a general “rule”.`, R`مثال مضاد واحد يكفي لرفض «قاعدة» عامة.`)]],
    M.check);
  add('p13-u3',
    [L(R`Dérive $\ln(x^2)$ pour tester.`, R`Differentiate $\ln(x^2)$ to test.`, R`اشتق $\ln(x^2)$ للاختبار.`),
     L(R`$\frac{1}{x^2}=x^{-2}$ : quelle ligne du tableau ?`, R`$\frac{1}{x^2}=x^{-2}$: which line of the table?`, R`$\frac{1}{x^2}=x^{-2}$: أي سطر من الجدول؟`)],
    [[G.diff, L(R`$(\ln(x^2))'=\frac{2x}{x^2}$.`, R`$(\ln(x^2))'=\frac{2x}{x^2}$.`, R`$(\ln(x^2))'=\frac{2x}{x^2}$.`),
      L(R`Est-ce $\frac{1}{x^2}$ ?`, R`Is that $\frac{1}{x^2}$?`, R`هل هذا $\frac{1}{x^2}$؟`), L(R`Non : c’est $\frac2x$.`, R`No: it is $\frac2x$.`, R`لا: إنه $\frac2x$.`)],
     [L('la bonne primitive', 'the right antiderivative', 'الدالة الأصلية الصحيحة'), L(R`Règle des puissances avec l’exposant $-2$ : exposant $+1$ et division.`, R`Power rule with exponent $-2$: exponent $+1$ and divide.`, R`قاعدة القوى مع الأس $-2$: الأس $+1$ والقسمة.`)]],
    M.check);
  add('p13-a1',
    [L(R`Pas besoin de savoir trouver $F$ : il suffit de la dériver.`, R`No need to know how to find $F$: just differentiate it.`, R`لا حاجة لمعرفة كيفية إيجاد $F$: يكفي اشتقاقها.`),
     L(R`$x\ln x$ est un produit : règle du produit.`, R`$x\ln x$ is a product: product rule.`, R`$x\ln x$ جداء: قاعدة الجداء.`)],
    [[G.diff, L(R`$(x\ln x)'=1\cdot\ln x+x\cdot\frac1x$.`, R`$(x\ln x)'=1\cdot\ln x+x\cdot\frac1x$.`, R`$(x\ln x)'=1\cdot\ln x+x\cdot\frac1x$.`),
      L(R`Que vaut $x\cdot\frac1x$ ?`, R`What is $x\cdot\frac1x$?`, R`كم يساوي $x\cdot\frac1x$؟`), L(R`$1$.`, R`$1$.`, R`$1$.`)],
     [G.cmp, L(R`Ajoute la dérivée de $-x$ et compare le total avec $\ln x$.`, R`Add the derivative of $-x$ and compare the total with $\ln x$.`, R`أضف مشتقة $-x$ وقارن المجموع مع $\ln x$.`)]],
    M.check);
  add('p13-a2',
    [L(R`« Toutes les primitives » appelle une constante arbitraire.`, R`“All the antiderivatives” calls for an arbitrary constant.`, R`«جميع الدوال الأصلية» تستدعي ثابتة اعتباطية.`),
     L(R`Sur $]-\infty,0[$, que vaut $|x|$ ?`, R`On $]-\infty,0[$, what is $|x|$?`, R`على $]-\infty,0[$ كم تساوي $|x|$؟`)],
    [[L('une primitive', 'one antiderivative', 'دالة أصلية'), L(R`$\ln|x|=\ln(-x)$ sur cet intervalle ; $(\ln(-x))'=\frac{-1}{-x}=\frac1x$.`, R`$\ln|x|=\ln(-x)$ on this interval; $(\ln(-x))'=\frac{-1}{-x}=\frac1x$.`, R`$\ln|x|=\ln(-x)$ على هذا المجال؛ $(\ln(-x))'=\frac{-1}{-x}=\frac1x$.`),
      L(R`$\ln x$ est-elle définie pour $x< 0$ ?`, R`Is $\ln x$ defined for $x< 0$?`, R`هل $\ln x$ معرفة عندما $x< 0$؟`), L(R`Non.`, R`No.`, R`لا.`)],
     [G.gen, L(R`Ajoute $+c$, $c\in\mathbb R$ : l’intervalle étant d’un seul tenant, une seule constante suffit.`, R`Add $+c$, $c\in\mathbb R$: the interval being in one piece, one constant is enough.`, R`أضف $+c$ مع $c\in\mathbb R$: المجال قطعة واحدة فتكفي ثابتة واحدة.`)]],
    M.plusc);
  add('p13-m1',
    [L(R`La dérivée trouvée est-elle égale à $f$, au double, à la moitié ?`, R`Is the derivative found equal to $f$, twice $f$, half of $f$?`, R`هل المشتقة المحصل عليها تساوي $f$ أم ضعفها أم نصفها؟`),
     L(R`Une constante ajoutée peut-elle changer une dérivée ?`, R`Can an added constant change a derivative?`, R`هل يمكن لثابتة مضافة أن تغير مشتقة؟`)],
    [[L('comparer', 'compare', 'المقارنة'), L(R`$\frac{2}{2x+1}=2\cdot\frac{1}{2x+1}$ : deux fois trop.`, R`$\frac{2}{2x+1}=2\cdot\frac{1}{2x+1}$: twice too much.`, R`$\frac{2}{2x+1}=2\cdot\frac{1}{2x+1}$: ضعف المطلوب.`),
      L(R`Par quoi faut-il multiplier la proposition ?`, R`By what must the claim be multiplied?`, R`في أي عدد يجب ضرب الاقتراح؟`), L(R`Par $\frac12$.`, R`By $\frac12$.`, R`في $\frac12$.`)],
     [L('diagnostiquer', 'diagnose', 'التشخيص'), L(R`L’erreur est le facteur $u'=2$ non compensé ; la valeur absolue et $+c$ ne sont pas en cause.`, R`The mistake is the uncompensated factor $u'=2$; the absolute value and $+c$ are not at fault.`, R`الخطأ هو المعامل $u'=2$ غير المعوض؛ القيمة المطلقة و$+c$ ليستا السبب.`)]],
    M.check);
  add('p13-m2',
    [L(R`$\mathbb R^*$ est-il un intervalle ?`, R`Is $\mathbb R^*$ an interval?`, R`هل $\mathbb R^*$ مجال؟`),
     L(R`Le théorème « $F+c$ » suppose un intervalle.`, R`The “$F+c$” theorem assumes an interval.`, R`مبرهنة «$F+c$» تفترض مجالا.`)],
    [[L('découper', 'split', 'التقسيم'), L(R`$\mathbb R^*=]-\infty,0[\cup]0,+\infty[$ : deux intervalles disjoints.`, R`$\mathbb R^*=]-\infty,0[\cup]0,+\infty[$: two disjoint intervals.`, R`$\mathbb R^*=]-\infty,0[\cup]0,+\infty[$: مجالان منفصلان.`),
      L(R`Sur chaque intervalle, combien de constantes ?`, R`On each interval, how many constants?`, R`على كل مجال، كم ثابتة؟`), L(R`Une par intervalle, choisie indépendamment.`, R`One per interval, chosen independently.`, R`واحدة لكل مجال، تختار باستقلال.`)],
     [G.concl, L(R`Garde l’affirmation qui tient compte de ce découpage ; vérifie que $\ln|x|$ convient sur chaque morceau.`, R`Keep the statement that accounts for this split; check that $\ln|x|$ works on each piece.`, R`احتفظ بالعبارة التي تأخذ هذا التقسيم بعين الاعتبار؛ تحقق من أن $\ln|x|$ تصلح على كل جزء.`)]],
    M.plusc);
})(window.SUITES);
