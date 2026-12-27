/* Les primitives · tutor help, part 4: the three integrated challenges. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd, M = S.tutorM, G = S.tutorG;

  /* ───── Défi 1 ───── */
  add('ch1-q1',
    [L(R`Quel théorème garantit l’existence de primitives sur un intervalle ?`, R`Which theorem guarantees antiderivatives on an interval?`, R`أي مبرهنة تضمن وجود دوال أصلية على مجال؟`),
     L(R`Le dénominateur $x^2+1$ peut-il s’annuler ?`, R`Can the denominator $x^2+1$ vanish?`, R`هل يمكن أن ينعدم المقام $x^2+1$؟`)],
    [[G.cont, L(R`$x^2\ge0$, donc $x^2+1\ge1$ : le dénominateur ne s’annule jamais et $f$ est continue sur $\mathbb R$.`, R`$x^2\ge0$, so $x^2+1\ge1$: the denominator never vanishes and $f$ is continuous on $\mathbb R$.`, R`$x^2\ge0$ إذن $x^2+1\ge1$: المقام لا ينعدم أبدا و$f$ متصلة على $\mathbb R$.`),
      L(R`Le signe de $f$ intervient-il dans le théorème ?`, R`Does the sign of $f$ play a part in the theorem?`, R`هل تتدخل إشارة $f$ في المبرهنة؟`), L(R`Non, seule la continuité compte.`, R`No, only continuity matters.`, R`لا، الاتصال وحده المهم.`)],
     [G.concl, L(R`Choisis la justification qui invoque la continuité sur l’intervalle $\mathbb R$.`, R`Choose the justification based on continuity on the interval $\mathbb R$.`, R`اختر التعليل الذي يعتمد على الاتصال على المجال $\mathbb R$.`)]],
    M.cont);
  add('ch1-q2',
    [L(R`Dérive le dénominateur.`, R`Differentiate the denominator.`, R`اشتق المقام.`),
     L(R`Le numérateur $x$ et $u'=2x$ diffèrent d’un facteur constant.`, R`The numerator $x$ and $u'=2x$ differ by a constant factor.`, R`البسط $x$ و$u'=2x$ يختلفان بمعامل ثابت.`)],
    [[G.form, L(R`$u=x^2+1$ au dénominateur, sans puissance : forme $\frac{u'}{u}$.`, R`$u=x^2+1$ in the denominator, with no power: form $\frac{u'}{u}$.`, R`$u=x^2+1$ في المقام بدون قوة: الشكل $\frac{u'}{u}$.`),
      L(R`Quel facteur faut-il pour passer de $2x$ à $x$ ?`, R`Which factor takes you from $2x$ to $x$?`, R`أي معامل ينقلنا من $2x$ إلى $x$؟`), L(R`$\frac12$.`, R`$\frac12$.`, R`$\frac12$.`)],
     [G.concl, L(R`L’écriture correcte montre ce facteur et la forme $\frac{u'}{u}$ ; on ne sort jamais un facteur non constant comme $x$.`, R`The correct rewriting shows that factor and the form $\frac{u'}{u}$; never take out a non-constant factor like $x$.`, R`الكتابة الصحيحة تظهر هذا المعامل والشكل $\frac{u'}{u}$؛ لا نخرج أبدا معاملا غير ثابت مثل $x$.`)]],
    M.meth);
  add('ch1-q3',
    [L(R`$\frac12\cdot\frac{u'}{u}\to\frac12\ln|u|$.`, R`$\frac12\cdot\frac{u'}{u}\to\frac12\ln|u|$.`, R`$\frac12\cdot\frac{u'}{u}\to\frac12\ln|u|$.`),
     L(R`On demande <em>toutes</em> les primitives.`, R`<em>All</em> antiderivatives are asked for.`, R`المطلوب <em>جميع</em> الدوال الأصلية.`)],
    [[G.prim, L(R`$u=x^2+1>0$ : $|u|=u$, une primitive est $\frac12\ln(x^2+1)$.`, R`$u=x^2+1>0$: $|u|=u$, one antiderivative is $\frac12\ln(x^2+1)$.`, R`$u=x^2+1>0$: $|u|=u$ ودالة أصلية هي $\frac12\ln(x^2+1)$.`),
      L(R`Que faut-il ajouter pour avoir toutes les primitives ?`, R`What must be added to get all the antiderivatives?`, R`ماذا يجب أن نضيف للحصول على جميع الدوال الأصلية؟`), L(R`Une constante $c\in\mathbb R$.`, R`A constant $c\in\mathbb R$.`, R`ثابتة $c\in\mathbb R$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Dérive : $\frac12\cdot\frac{2x}{x^2+1}$ redonne bien $f$.`, R`Differentiate: $\frac12\cdot\frac{2x}{x^2+1}$ gives back $f$.`, R`اشتق: $\frac12\cdot\frac{2x}{x^2+1}$ تعطي $f$ فعلا.`)]],
    M.ulog);
  add('ch1-q4',
    [L(R`Remplace $x$ par $0$ dans $\frac12\ln(x^2+1)+c$.`, R`Put $x=0$ into $\frac12\ln(x^2+1)+c$.`, R`عوض $x$ بـ $0$ في $\frac12\ln(x^2+1)+c$.`),
     L(R`$\ln1=0$.`, R`$\ln1=0$.`, R`$\ln1=0$.`)],
    [[G.c, L(R`$\frac12\ln(0+1)+c=0+c=c$.`, R`$\frac12\ln(0+1)+c=0+c=c$.`, R`$\frac12\ln(0+1)+c=0+c=c$.`),
      L(R`La condition $F(0)=1$ donne quelle valeur de $c$ ?`, R`Which value of $c$ does $F(0)=1$ give?`, R`أي قيمة لـ $c$ يعطي الشرط $F(0)=1$؟`), L(R`$c=1$.`, R`$c=1$.`, R`$c=1$.`)],
     [G.concl, L(R`Remplace $c$ dans l’expression générale.`, R`Substitute $c$ into the general expression.`, R`عوض $c$ في التعبير العام.`)]],
    M.cond);
  add('ch1-q5',
    [L(R`$(\ln u)'=\frac{u'}{u}$ : n’oublie pas $u'$.`, R`$(\ln u)'=\frac{u'}{u}$: do not forget $u'$.`, R`$(\ln u)'=\frac{u'}{u}$: لا تنس $u'$.`),
     L(R`La dérivée d’une constante est nulle.`, R`The derivative of a constant is zero.`, R`مشتقة الثابتة منعدمة.`)],
    [[G.diff, L(R`$\left(\ln(x^2+1)\right)'=\frac{2x}{x^2+1}$ et $(1)'=0$.`, R`$\left(\ln(x^2+1)\right)'=\frac{2x}{x^2+1}$ and $(1)'=0$.`, R`$\left(\ln(x^2+1)\right)'=\frac{2x}{x^2+1}$ و$(1)'=0$.`),
      L(R`Que devient le coefficient $\frac12$ ?`, R`What happens to the coefficient $\frac12$?`, R`ماذا يحدث للمعامل $\frac12$؟`), L(R`Il reste devant et simplifie le $2$.`, R`It stays in front and cancels the $2$.`, R`يبقى في المقدمة ويختزل $2$.`)],
     [G.cmp, L(R`Simplifie et compare avec $\frac{x}{x^2+1}$.`, R`Simplify and compare with $\frac{x}{x^2+1}$.`, R`بسط وقارن مع $\frac{x}{x^2+1}$.`)]],
    M.check);
  add('ch1-q6',
    [L(R`Remplace $x$ par $1$ dans $F$.`, R`Put $x=1$ into $F$.`, R`عوض $x$ بـ $1$ في $F$.`),
     L(R`$1^2+1=2$ et $\ln2\approx0{,}693$.`, R`$1^2+1=2$ and $\ln2\approx0.693$.`, R`$1^2+1=2$ و$\ln2\approx0{,}693$.`)],
    [[L('substituer', 'substitute', 'التعويض'), L(R`$F(1)=\frac12\ln2+1$ : n’oublie ni le $\frac12$, ni la constante $1$.`, R`$F(1)=\frac12\ln2+1$: forget neither the $\frac12$ nor the constant $1$.`, R`$F(1)=\frac12\ln2+1$: لا تنس $\frac12$ ولا الثابتة $1$.`),
      L(R`Que vaut $\frac12\ln2$ environ ?`, R`Roughly what is $\frac12\ln2$?`, R`كم يساوي $\frac12\ln2$ تقريبا؟`), L(R`Environ $0{,}347$.`, R`About $0.347$.`, R`حوالي $0{,}347$.`)],
     [G.concl, L(R`Ajoute $1$ et arrondis au centième.`, R`Add $1$ and round to two decimal places.`, R`أضف $1$ وقرب إلى جزء من مائة.`)]],
    M.cond);

  /* ───── Défi 2 ───── */
  add('ch2-q1',
    [L(R`Fais apparaître le dénominateur dans le numérateur.`, R`Bring the denominator out in the numerator.`, R`أظهر المقام في البسط.`),
     L(R`$x+2=(x+1)+\ldots$`, R`$x+2=(x+1)+\ldots$`, R`$x+2=(x+1)+\ldots$`)],
    [[L('décomposer', 'decompose', 'التفكيك'), L(R`$\frac{(x+1)+r}{x+1}=1+\frac{r}{x+1}$ où $r$ est ce qui reste.`, R`$\frac{(x+1)+r}{x+1}=1+\frac{r}{x+1}$ where $r$ is what is left.`, R`$\frac{(x+1)+r}{x+1}=1+\frac{r}{x+1}$ حيث $r$ هو الباقي.`),
      L(R`Que vaut $r=(x+2)-(x+1)$ ?`, R`What is $r=(x+2)-(x+1)$?`, R`كم يساوي $r=(x+2)-(x+1)$؟`), L(R`$1$.`, R`$1$.`, R`$1$.`)],
     [L('contrôler', 'check', 'المراقبة'), L(R`Remets au même dénominateur pour vérifier que tu retrouves $\frac{x+2}{x+1}$.`, R`Recombine over a common denominator to check you get back $\frac{x+2}{x+1}$.`, R`وحد المقامات للتحقق من أنك تجد $\frac{x+2}{x+1}$.`)]],
    M.meth);
  add('ch2-q2',
    [L(R`Primitive $1$ et $\frac{1}{x+1}$ séparément.`, R`Antidifferentiate $1$ and $\frac{1}{x+1}$ separately.`, R`ابحث عن دالة أصلية لـ $1$ و$\frac{1}{x+1}$ كلا على حدة.`),
     L(R`Sur $]-1,+\infty[$, $x+1>0$.`, R`On $]-1,+\infty[$, $x+1>0$.`, R`على $]-1,+\infty[$ لدينا $x+1>0$.`)],
    [[G.prim, L(R`$1\to x$ ; $\frac{1}{x+1}$ est de la forme $\frac{u'}{u}$ avec $u=x+1$, $u'=1$.`, R`$1\to x$; $\frac{1}{x+1}$ is of the form $\frac{u'}{u}$ with $u=x+1$, $u'=1$.`, R`$1\to x$؛ و$\frac{1}{x+1}$ على الشكل $\frac{u'}{u}$ مع $u=x+1$ و$u'=1$.`),
      L(R`Faut-il une valeur absolue ici ?`, R`Is an absolute value needed here?`, R`هل تلزم قيمة مطلقة هنا؟`), L(R`Non, $u>0$.`, R`No, $u>0$.`, R`لا، $u>0$.`)],
     [G.gen, L(R`Additionne et ajoute la constante $c$.`, R`Add them and include the constant $c$.`, R`اجمع وأضف الثابتة $c$.`)]],
    M.ulog);
  add('ch2-q3',
    [L(R`Évalue $x+\ln(x+1)+c$ en $0$.`, R`Evaluate $x+\ln(x+1)+c$ at $0$.`, R`عوض $x+\ln(x+1)+c$ بـ $0$.`),
     L(R`$\ln1=0$.`, R`$\ln1=0$.`, R`$\ln1=0$.`)],
    [[G.c, L(R`$0+\ln1+c=c$.`, R`$0+\ln1+c=c$.`, R`$0+\ln1+c=c$.`),
      L(R`Avec $F(0)=0$, que vaut $c$ ?`, R`With $F(0)=0$, what is $c$?`, R`مع $F(0)=0$ كم تساوي $c$؟`), L(R`$0$.`, R`$0$.`, R`$0$.`)],
     [G.concl, L(R`Une condition imposée donne <strong>une</strong> valeur de $c$ : écris la fonction correspondante.`, R`An imposed condition gives <strong>one</strong> value of $c$: write the corresponding function.`, R`الشرط المفروض يعطي قيمة <strong>واحدة</strong> لـ $c$: اكتب الدالة الموافقة.`)]],
    M.cond);
  add('ch2-q4',
    [L(R`Remplace $x$ par $e-1$.`, R`Put $x=e-1$.`, R`عوض $x$ بـ $e-1$.`),
     L(R`$\ln e=1$.`, R`$\ln e=1$.`, R`$\ln e=1$.`)],
    [[L('substituer', 'substitute', 'التعويض'), L(R`$(e-1)+\ln\big((e-1)+1\big)$.`, R`$(e-1)+\ln\big((e-1)+1\big)$.`, R`$(e-1)+\ln\big((e-1)+1\big)$.`),
      L(R`Que vaut $(e-1)+1$ ?`, R`What is $(e-1)+1$?`, R`كم يساوي $(e-1)+1$؟`), L(R`$e$.`, R`$e$.`, R`$e$.`)],
     [G.concl, L(R`Simplifie $(e-1)+\ln e$.`, R`Simplify $(e-1)+\ln e$.`, R`بسط $(e-1)+\ln e$.`)]],
    M.cond);
  add('ch2-q5',
    [L(R`Sur $]-\infty,-1[$, quel est le signe de $x+1$ ?`, R`On $]-\infty,-1[$, what is the sign of $x+1$?`, R`على $]-\infty,-1[$ ما إشارة $x+1$؟`),
     L(R`$\frac{1}{x+1}\to\ln|x+1|$.`, R`$\frac{1}{x+1}\to\ln|x+1|$.`, R`$\frac{1}{x+1}\to\ln|x+1|$.`)],
    [[L('la valeur absolue', 'the absolute value', 'القيمة المطلقة'), L(R`$x+1< 0$, donc $|x+1|=-(x+1)=-x-1$.`, R`$x+1< 0$, so $|x+1|=-(x+1)=-x-1$.`, R`$x+1< 0$ إذن $|x+1|=-(x+1)=-x-1$.`),
      L(R`$f$ admet-elle des primitives sur cet intervalle ?`, R`Does $f$ have antiderivatives on this interval?`, R`هل تقبل $f$ دوالا أصلية على هذا المجال؟`), L(R`Oui : elle y est continue ($-1$ n’en fait pas partie).`, R`Yes: it is continuous there ($-1$ is not in it).`, R`نعم: متصلة عليه ($-1$ لا ينتمي إليه).`)],
     [G.gen, L(R`Écris $x+\ln|x+1|+c$ en remplaçant $|x+1|$.`, R`Write $x+\ln|x+1|+c$, replacing $|x+1|$.`, R`اكتب $x+\ln|x+1|+c$ مع تعويض $|x+1|$.`)]],
    M.ulog);
  add('ch2-q6',
    [L(R`$G=x+\ln u$ avec $u=-x-1$.`, R`$G=x+\ln u$ with $u=-x-1$.`, R`$G=x+\ln u$ مع $u=-x-1$.`),
     L(R`$(\ln u)'=\frac{u'}{u}$ : que vaut $u'$ ?`, R`$(\ln u)'=\frac{u'}{u}$: what is $u'$?`, R`$(\ln u)'=\frac{u'}{u}$: كم تساوي $u'$؟`)],
    [[G.diff, L(R`$u'=-1$, donc $(\ln u)'=\frac{-1}{-x-1}$.`, R`$u'=-1$, so $(\ln u)'=\frac{-1}{-x-1}$.`, R`$u'=-1$ إذن $(\ln u)'=\frac{-1}{-x-1}$.`),
      L(R`Comment simplifier $\frac{-1}{-x-1}$ ?`, R`How do you simplify $\frac{-1}{-x-1}$?`, R`كيف تبسط $\frac{-1}{-x-1}$؟`), L(R`Multiplie haut et bas par $-1$ : $\frac{1}{x+1}$.`, R`Multiply top and bottom by $-1$: $\frac{1}{x+1}$.`, R`اضرب البسط والمقام في $-1$: $\frac{1}{x+1}$.`)],
     [G.cmp, L(R`Ajoute la dérivée de $x$ et compare avec la décomposition de $f$.`, R`Add the derivative of $x$ and compare with the decomposition of $f$.`, R`أضف مشتقة $x$ وقارن مع تفكيك $f$.`)]],
    M.check);

  /* ───── Défi 3 ───── */
  add('ch3-q1',
    [L(R`Pars de la formule de duplication $\cos2x=2\cos^2x-1$.`, R`Start from the double-angle formula $\cos2x=2\cos^2x-1$.`, R`انطلق من صيغة ضعف الزاوية $\cos2x=2\cos^2x-1$.`),
     L(R`Isole $\cos^2x$.`, R`Isolate $\cos^2x$.`, R`اعزل $\cos^2x$.`)],
    [[L('isoler', 'isolate', 'العزل'), L(R`$2\cos^2x=1+\cos2x$.`, R`$2\cos^2x=1+\cos2x$.`, R`$2\cos^2x=1+\cos2x$.`),
      L(R`Contrôle en $x=0$ : que vaut $\cos^20$ ?`, R`Check at $x=0$: what is $\cos^20$?`, R`تحقق عند $x=0$: كم يساوي $\cos^20$؟`), L(R`$1$.`, R`$1$.`, R`$1$.`)],
     [G.concl, L(R`Divise par $2$ ; la formule retenue doit donner $1$ en $x=0$.`, R`Divide by $2$; the formula kept must give $1$ at $x=0$.`, R`اقسم على $2$؛ الصيغة المعتمدة يجب أن تعطي $1$ عند $x=0$.`)]],
    M.meth);
  add('ch3-q2',
    [L(R`Écris $\cos^2x=\frac12+\frac12\cos2x$.`, R`Write $\cos^2x=\frac12+\frac12\cos2x$.`, R`اكتب $\cos^2x=\frac12+\frac12\cos2x$.`),
     L(R`$\cos2x\to\frac12\sin2x$.`, R`$\cos2x\to\frac12\sin2x$.`, R`$\cos2x\to\frac12\sin2x$.`)],
    [[G.prim, L(R`$\frac12\to\frac x2$ et $\frac12\cos2x\to\frac12\cdot\frac12\sin2x$.`, R`$\frac12\to\frac x2$ and $\frac12\cos2x\to\frac12\cdot\frac12\sin2x$.`, R`$\frac12\to\frac x2$ و$\frac12\cos2x\to\frac12\cdot\frac12\sin2x$.`),
      L(R`Que vaut $\frac12\cdot\frac12$ ?`, R`What is $\frac12\cdot\frac12$?`, R`كم يساوي $\frac12\cdot\frac12$؟`), L(R`$\frac14$.`, R`$\frac14$.`, R`$\frac14$.`)],
     [G.gen, L(R`Additionne, ajoute $c$, et vérifie le signe : $\cos^2$ donne $+$, $\sin^2$ donnerait $-$.`, R`Add, include $c$, and check the sign: $\cos^2$ gives $+$, $\sin^2$ would give $-$.`, R`اجمع وأضف $c$ وتحقق من الإشارة: $\cos^2$ تعطي $+$ و$\sin^2$ تعطي $-$.`)]],
    M.trig);
  add('ch3-q3',
    [L(R`Trouve d’abord $c$ avec $F(0)=0$.`, R`First find $c$ with $F(0)=0$.`, R`أوجد أولا $c$ بـ $F(0)=0$.`),
     L(R`$\sin0=0$ et $\sin2\pi=0$.`, R`$\sin0=0$ and $\sin2\pi=0$.`, R`$\sin0=0$ و$\sin2\pi=0$.`)],
    [[G.c, L(R`$F(0)=0+\frac{\sin0}{4}+c=c$, donc $c=0$.`, R`$F(0)=0+\frac{\sin0}{4}+c=c$, so $c=0$.`, R`$F(0)=0+\frac{\sin0}{4}+c=c$ إذن $c=0$.`),
      L(R`Que vaut $\frac{\sin2\pi}{4}$ ?`, R`What is $\frac{\sin2\pi}{4}$?`, R`كم يساوي $\frac{\sin2\pi}{4}$؟`), L(R`$0$.`, R`$0$.`, R`$0$.`)],
     [G.concl, L(R`Il ne reste que le terme $\frac x2$ évalué en $\pi$.`, R`Only the term $\frac x2$ evaluated at $\pi$ remains.`, R`يبقى فقط الحد $\frac x2$ محسوبا عند $\pi$.`)]],
    M.cond);
  add('ch3-q4',
    [L(R`Ce qui est au carré, c’est $\cos x$ : pose $u=\cos x$.`, R`What is squared is $\cos x$: set $u=\cos x$.`, R`المربع هو $\cos x$: نضع $u=\cos x$.`),
     L(R`$u'=-\sin x$ : compare avec le facteur $\sin x$.`, R`$u'=-\sin x$: compare with the factor $\sin x$.`, R`$u'=-\sin x$: قارن مع العامل $\sin x$.`)],
    [[L('ajuster le signe', 'adjust the sign', 'تعديل الإشارة'), L(R`$\sin x=-u'$, donc $g=-u'u^2$.`, R`$\sin x=-u'$, so $g=-u'u^2$.`, R`$\sin x=-u'$ إذن $g=-u'u^2$.`),
      L(R`Quelle est une primitive de $u'u^2$ ?`, R`What is an antiderivative of $u'u^2$?`, R`ما دالة أصلية لـ $u'u^2$؟`), L(R`$\frac{u^3}{3}$.`, R`$\frac{u^3}{3}$.`, R`$\frac{u^3}{3}$.`)],
     [G.concl, L(R`Garde le signe moins et remplace $u$ ; vérifie en dérivant.`, R`Keep the minus sign and substitute $u$; check by differentiating.`, R`احتفظ بالإشارة السالبة وعوض $u$؛ تحقق بالاشتقاق.`)]],
    M.upow);
  add('ch3-q5',
    [L(R`$\tan x=-\frac{(\cos x)'}{\cos x}$ donne $-\ln|\cos x|$.`, R`$\tan x=-\frac{(\cos x)'}{\cos x}$ gives $-\ln|\cos x|$.`, R`$\tan x=-\frac{(\cos x)'}{\cos x}$ تعطي $-\ln|\cos x|$.`),
     L(R`Quel est le signe de $\cos x$ sur $\left]\frac\pi2,\frac{3\pi}{2}\right[$ ?`, R`What is the sign of $\cos x$ on $\left]\frac\pi2,\frac{3\pi}{2}\right[$?`, R`ما إشارة $\cos x$ على $\left]\frac\pi2,\frac{3\pi}{2}\right[$؟`)],
    [[L('le signe de $\\cos$', 'the sign of $\\cos$', 'إشارة $\\cos$'), L(R`Par exemple $\cos\pi=-1$ : $\cos x< 0$ sur tout cet intervalle.`, R`For example $\cos\pi=-1$: $\cos x< 0$ on this whole interval.`, R`مثلا $\cos\pi=-1$: $\cos x< 0$ على كل هذا المجال.`),
      L(R`Que vaut alors $|\cos x|$ ?`, R`Then what is $|\cos x|$?`, R`كم تساوي إذن $|\cos x|$؟`), L(R`$-\cos x$.`, R`$-\cos x$.`, R`$-\cos x$.`)],
     [G.concl, L(R`Remplace $|\cos x|$ dans $-\ln|\cos x|$ en gardant le signe moins devant.`, R`Replace $|\cos x|$ in $-\ln|\cos x|$, keeping the minus sign in front.`, R`عوض $|\cos x|$ في $-\ln|\cos x|$ مع الاحتفاظ بالإشارة السالبة في المقدمة.`)]],
    M.ulog);
  add('ch3-q6',
    [L(R`Deux écritures différentes peuvent être la même fonction.`, R`Two different expressions can be the same function.`, R`كتابتان مختلفتان قد تكونان نفس الدالة.`),
     L(R`Utilise $\sin2x=2\sin x\cos x$.`, R`Use $\sin2x=2\sin x\cos x$.`, R`استعمل $\sin2x=2\sin x\cos x$.`)],
    [[L('réécrire $H$', 'rewrite $H$', 'إعادة كتابة $H$'), L(R`$\frac{\sin x\cos x}{2}=\frac{\sin2x}{4}$.`, R`$\frac{\sin x\cos x}{2}=\frac{\sin2x}{4}$.`, R`$\frac{\sin x\cos x}{2}=\frac{\sin2x}{4}$.`),
      L(R`$H$ et $\frac x2+\frac{\sin2x}{4}$ diffèrent-elles d’une constante non nulle ?`, R`Do $H$ and $\frac x2+\frac{\sin2x}{4}$ differ by a nonzero constant?`, R`هل تختلف $H$ و$\frac x2+\frac{\sin2x}{4}$ بثابتة غير منعدمة؟`), L(R`Non : elles sont égales.`, R`No: they are equal.`, R`لا: إنهما متساويتان.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Ou bien dérive $H$ : $(\sin x\cos x)'=\cos^2x-\sin^2x=\cos2x$, puis compare avec $\cos^2x$.`, R`Or differentiate $H$: $(\sin x\cos x)'=\cos^2x-\sin^2x=\cos2x$, then compare with $\cos^2x$.`, R`أو اشتق $H$: $(\sin x\cos x)'=\cos^2x-\sin^2x=\cos2x$ ثم قارن مع $\cos^2x$.`)]],
    M.check);
})(window.SUITES);
