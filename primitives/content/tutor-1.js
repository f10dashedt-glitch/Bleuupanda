/* Les primitives · "Je ne comprends pas" tutor help, part 1: shared helpers and p1–p4.
   Data only, read by ../suites/tutor.js through S.tutor[questionId].
   Each entry gives two hints, guided steps with a self-check, and a method note. Common mistakes are the course's
   misconception labels for the question's wrong options; the complete correction is the question's worked
   explanation followed by the method note. Hints and steps never quote the correct option. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  /* Pure recall questions (a definition or formula quoted from the course): the course text is their explanation. */
  S.tutorExcluded = ['p1-u1', 'p2-u1', 'p3-u1', 'p4-u1', 'p5-u1', 'p6-u1', 'p7-u1', 'p8-u1', 'p9-u1', 'p10-u1',
    'p11-u1', 'p12-u1', 'p13-u1'];
  S.tutorAdd = S.tutorAdd || function (id, hints, steps, note) {
    let q = null;
    Object.keys(S.concepts).forEach((c) => ['understand', 'apply', 'mastery'].forEach((s) => S.concepts[c].stages[s].forEach((x) => { if (x.id === id) q = x; })));
    (S.challenges || []).forEach((ch) => ch.questions.forEach((x) => { if (x.id === id) q = x; }));
    if (!q) throw new Error('tutor: no question ' + id);
    const tags = [...new Set(q.options.map((o) => o.mis).filter(Boolean))];
    const sol = {}, ANS = { fr: 'Réponse :', en: 'Answer:', ar: 'الجواب:' };
    ['fr', 'en', 'ar'].forEach((l) => { sol[l] = `<p>${q.explanation[l]}</p>` + (note ? `<p>${note[l]}</p>` : '') + `<p><strong>${ANS[l]}</strong> ${q.options[q.answer].t[l]}</p>`; });
    S.tutor[id] = {
      hints,
      guidedSteps: steps.map(([goal, text, cq, ca]) => ({ goal, text, check: cq ? { q: cq, a: ca } : undefined })),
      commonMistakes: tags.map((t) => S.misconceptions[t]).filter(Boolean),
      completeSolution: sol
    };
  };
  const add = S.tutorAdd;
  /* Method notes shared by several questions. */
  S.tutorM = S.tutorM || {
    def: L(R`Méthode : pour tester un candidat $F$, on le <strong>dérive</strong> et on compare $F'$ à $f$ sur tout l’intervalle. On ne primitive jamais « au hasard » sans ce contrôle.`, R`Method: to test a candidate $F$, <strong>differentiate</strong> it and compare $F'$ with $f$ on the whole interval. Never antidifferentiate “by guesswork” without this check.`, R`الطريقة: لاختبار مرشحة $F$ <strong>نشتقها</strong> ونقارن $F'$ بـ $f$ على كل المجال. لا نبحث عن دالة أصلية «عشوائيا» دون هذه المراقبة.`),
    cont: L(R`Théorème : toute fonction <strong>continue</strong> sur un <strong>intervalle</strong> $I$ y admet des primitives ; pour $a\in I$, $x\mapsto\int_a^xf(t)\,dt$ est celle qui s’annule en $a$. La continuité est suffisante, pas nécessaire.`, R`Theorem: every function <strong>continuous</strong> on an <strong>interval</strong> $I$ has antiderivatives there; for $a\in I$, $x\mapsto\int_a^xf(t)\,dt$ is the one vanishing at $a$. Continuity is sufficient, not necessary.`, R`مبرهنة: كل دالة <strong>متصلة</strong> على <strong>مجال</strong> $I$ تقبل دوالا أصلية عليه؛ ومن أجل $a\in I$ فإن $x\mapsto\int_a^xf(t)\,dt$ هي المنعدمة في $a$. الاتصال كاف وليس ضروريا.`),
    plusc: L(R`Théorème : sur un <strong>intervalle</strong>, deux primitives de $f$ diffèrent d’une constante (leur différence a une dérivée nulle). Sur une réunion d’intervalles, la constante peut changer d’un morceau à l’autre.`, R`Theorem: on an <strong>interval</strong>, two antiderivatives of $f$ differ by a constant (their difference has zero derivative). On a union of intervals, the constant may change from one piece to another.`, R`مبرهنة: على <strong>مجال</strong> تختلف دالتان أصليتان لـ $f$ بثابتة (فرقهما مشتقته منعدمة). وعلى اتحاد مجالات يمكن أن تتغير الثابتة من جزء إلى آخر.`),
    cond: L(R`Méthode : écrire <em>toutes</em> les primitives $F+c$, remplacer $x$ par $x_0$, résoudre l’équation en $c$, puis réécrire la fonction obtenue. Évaluer soigneusement ($\ln1=0$, $e^0=1$, $\cos0=1$, $\sin0=0$).`, R`Method: write <em>all</em> antiderivatives $F+c$, substitute $x_0$ for $x$, solve the equation for $c$, then rewrite the resulting function. Evaluate carefully ($\ln1=0$, $e^0=1$, $\cos0=1$, $\sin0=0$).`, R`الطريقة: نكتب <em>جميع</em> الدوال الأصلية $F+c$، ونعوض $x$ بـ $x_0$، ونحل المعادلة ذات المجهول $c$، ثم نعيد كتابة الدالة. نحسب بعناية ($\ln1=0$ و$e^0=1$ و$\cos0=1$ و$\sin0=0$).`),
    lin: L(R`Méthode : la primitivation respecte les sommes et les constantes multiplicatives, <strong>pas</strong> les produits ni les quotients. Devant un produit : développer, simplifier, ou reconnaître une forme composée.`, R`Method: antidifferentiation respects sums and constant factors, <strong>not</strong> products or quotients. Facing a product: expand, simplify, or recognise a composite form.`, R`الطريقة: البحث عن الدوال الأصلية يحترم المجاميع والمعاملات الثابتة <strong>لا</strong> الجداءات ولا الخوارج. أمام جداء: ننشر أو نبسط أو نتعرف على شكل مركب.`),
    pow: L(R`Méthode : écrire la fonction comme une puissance $x^r$ ($\sqrt x=x^{1/2}$, $\frac{1}{x^n}=x^{-n}$), ajouter $1$ à l’exposant et diviser par le nouvel exposant. Exception : $r=-1$, qui donne $\ln|x|$.`, R`Method: write the function as a power $x^r$ ($\sqrt x=x^{1/2}$, $\frac{1}{x^n}=x^{-n}$), add $1$ to the exponent and divide by the new exponent. Exception: $r=-1$, which gives $\ln|x|$.`, R`الطريقة: نكتب الدالة على شكل قوة $x^r$ ($\sqrt x=x^{1/2}$ و$\frac{1}{x^n}=x^{-n}$) ونضيف $1$ إلى الأس ونقسم على الأس الجديد. الاستثناء: $r=-1$ الذي يعطي $\ln|x|$.`),
    exp: L(R`Méthode : $(e^{ax})'=a\,e^{ax}$ et $(a^x)'=a^x\ln a$. Pour primitiver, on <strong>divise</strong> par le facteur que la dérivation ferait apparaître : $\frac1a$ ou $\frac{1}{\ln a}$. Pour $\frac1x$ : $\ln|x|$, sur un intervalle qui ne contient pas $0$.`, R`Method: $(e^{ax})'=a\,e^{ax}$ and $(a^x)'=a^x\ln a$. To antidifferentiate, <strong>divide</strong> by the factor differentiation would bring out: $\frac1a$ or $\frac{1}{\ln a}$. For $\frac1x$: $\ln|x|$, on an interval not containing $0$.`, R`الطريقة: $(e^{ax})'=a\,e^{ax}$ و$(a^x)'=a^x\ln a$. للبحث عن دالة أصلية <strong>نقسم</strong> على المعامل الذي يظهره الاشتقاق: $\frac1a$ أو $\frac{1}{\ln a}$. وبالنسبة لـ $\frac1x$: $\ln|x|$ على مجال لا يحتوي $0$.`),
    trig: L(R`Méthode : $(\sin)'=\cos$ et $(\cos)'=-\sin$, donc $\cos\to\sin$ et $\sin\to-\cos$. Avec $ax+b$ à l’intérieur, on divise par $a$. Lignes à connaître : $1+\tan^2x\to\tan x$ et $\frac{1}{1+x^2}\to\arctan x$.`, R`Method: $(\sin)'=\cos$ and $(\cos)'=-\sin$, so $\cos\to\sin$ and $\sin\to-\cos$. With $ax+b$ inside, divide by $a$. Lines to know: $1+\tan^2x\to\tan x$ and $\frac{1}{1+x^2}\to\arctan x$.`, R`الطريقة: $(\sin)'=\cos$ و$(\cos)'=-\sin$ إذن $\cos\to\sin$ و$\sin\to-\cos$. ومع $ax+b$ بالداخل نقسم على $a$. أسطر يجب معرفتها: $1+\tan^2x\to\tan x$ و$\frac{1}{1+x^2}\to\arctan x$.`),
    upow: L(R`Méthode : repérer $u$ (ce qui est élevé à une puissance), calculer $u'$, vérifier qu’il est en facteur à une constante près, puis appliquer $u'u^r\to\frac{u^{r+1}}{r+1}$ ($r\neq-1$). Le facteur $u'$ disparaît dans la primitive.`, R`Method: spot $u$ (what is raised to a power), compute $u'$, check it is a factor up to a constant, then apply $u'u^r\to\frac{u^{r+1}}{r+1}$ ($r\neq-1$). The factor $u'$ disappears in the antiderivative.`, R`الطريقة: نحدد $u$ (ما هو مرفوع إلى قوة) ونحسب $u'$ ونتحقق من أنها عامل بتقريب ثابتة، ثم نطبق $u'u^r\to\frac{u^{r+1}}{r+1}$ ($r\neq-1$). العامل $u'$ يختفي في الدالة الأصلية.`),
    ulog: L(R`Méthode : quand le numérateur est (à une constante près) la dérivée du dénominateur, la primitive est $\ln|u|$. On étudie le signe de $u$ sur l’intervalle pour enlever la valeur absolue : $\ln u$ si $u>0$, $\ln(-u)$ si $u< 0$.`, R`Method: when the numerator is (up to a constant) the derivative of the denominator, the antiderivative is $\ln|u|$. Study the sign of $u$ on the interval to remove the absolute value: $\ln u$ if $u>0$, $\ln(-u)$ if $u< 0$.`, R`الطريقة: عندما يكون البسط (بتقريب ثابتة) مشتقة المقام فالدالة الأصلية $\ln|u|$. ندرس إشارة $u$ على المجال لإزالة القيمة المطلقة: $\ln u$ إذا كانت $u>0$ و$\ln(-u)$ إذا كانت $u< 0$.`),
    ucomp: L(R`Méthode : repérer la fonction extérieure ($e^{\cdots}$, $\cos$, $\sin$, $\arctan$, $a^{\cdots}$), noter $u$ l’intérieur, vérifier que $u'$ est en facteur (à une constante près), puis remonter : $u'\times(v'\circ u)\to v\circ u$.`, R`Method: spot the outer function ($e^{\cdots}$, $\cos$, $\sin$, $\arctan$, $a^{\cdots}$), call $u$ the inside, check that $u'$ is a factor (up to a constant), then go back up: $u'\times(v'\circ u)\to v\circ u$.`, R`الطريقة: نحدد الدالة الخارجية ($e^{\cdots}$ و$\cos$ و$\sin$ و$\arctan$ و$a^{\cdots}$) ونسمي $u$ ما بالداخل، ونتحقق من أن $u'$ عامل (بتقريب ثابتة)، ثم نصعد: $u'\times(v'\circ u)\to v\circ u$.`),
    meth: L(R`Méthode : si aucune ligne du tableau ne colle, transformer $f$ sans la changer : <strong>ajuster</strong> un facteur constant, <strong>décomposer</strong> une fraction, <strong>linéariser</strong> $\cos^2$ ou $\sin^2$. Seul un facteur constant peut être compensé.`, R`Method: if no line of the table fits, transform $f$ without changing it: <strong>adjust</strong> a constant factor, <strong>decompose</strong> a fraction, <strong>linearise</strong> $\cos^2$ or $\sin^2$. Only a constant factor can be compensated.`, R`الطريقة: إذا لم يناسب أي سطر من الجدول نحول $f$ دون تغييرها: <strong>نعدل</strong> معاملا ثابتا، أو <strong>نفكك</strong> كسرا، أو <strong>نخطط</strong> $\cos^2$ أو $\sin^2$. المعامل الثابت وحده يمكن تعويضه.`),
    check: L(R`Méthode en quatre temps : intervalle → forme → primitive → vérification. Dériver la réponse est la seule preuve qui compte, et elle révèle tout de suite un facteur oublié ou un signe faux.`, R`Four-step method: interval → form → antiderivative → check. Differentiating the answer is the only proof that counts, and it immediately reveals a forgotten factor or a wrong sign.`, R`الطريقة في أربع مراحل: المجال ← الشكل ← الدالة الأصلية ← التحقق. اشتقاق الجواب هو البرهان الوحيد المعتبر، ويكشف فورا معاملا منسيا أو إشارة خاطئة.`)
  };
  const M = S.tutorM;
  const G = {
    diff: L('dériver le candidat', 'differentiate the candidate', 'اشتقاق المرشحة'),
    cmp: L('comparer avec $f$', 'compare with $f$', 'المقارنة مع $f$'),
    form: L('reconnaître la forme', 'recognise the form', 'التعرف على الشكل'),
    prim: L('primitiver', 'antidifferentiate', 'البحث عن دالة أصلية'),
    gen: L('écrire toutes les primitives', 'write all the antiderivatives', 'كتابة جميع الدوال الأصلية'),
    c: L('déterminer $c$', 'find $c$', 'تحديد $c$'),
    cont: L('étudier la continuité', 'study continuity', 'دراسة الاتصال'),
    concl: L('conclure', 'conclude', 'الاستنتاج')
  };
  S.tutorG = G;

  /* ───── p1 ───── */
  add('p1-u2',
    [L(R`Être une primitive de $f$, c’est avoir $f$ pour dérivée.`, R`Being an antiderivative of $f$ means having $f$ as derivative.`, R`أن تكون دالة أصلية لـ $f$ يعني أن تكون $f$ مشتقتها.`),
     L(R`Calcule $F'(x)$ terme par terme.`, R`Compute $F'(x)$ term by term.`, R`احسب $F'(x)$ حدا بحد.`)],
    [[G.diff, L(R`$F$ est un polynôme, donc dérivable sur $\mathbb R$ : $(x^3)'=3x^2$ et $(-2x)'=-2$.`, R`$F$ is a polynomial, so differentiable on $\mathbb R$: $(x^3)'=3x^2$ and $(-2x)'=-2$.`, R`$F$ حدودية إذن قابلة للاشتقاق على $\mathbb R$: $(x^3)'=3x^2$ و$(-2x)'=-2$.`),
      L(R`Que vaut $(-2x)'$ ?`, R`What is $(-2x)'$?`, R`كم تساوي $(-2x)'$؟`), L(R`$-2$.`, R`$-2$.`, R`$-2$.`)],
     [G.cmp, L(R`Compare la somme obtenue avec $f(x)=3x^2-2$, pour tout réel $x$.`, R`Compare the sum obtained with $f(x)=3x^2-2$, for every real $x$.`, R`قارن المجموع المحصل عليه مع $f(x)=3x^2-2$ لكل عدد حقيقي $x$.`)]],
    M.def);
  add('p1-u3',
    [L(R`Quelle fonction a pour dérivée $\cos x$ ?`, R`Which function has derivative $\cos x$?`, R`أي دالة مشتقتها $\cos x$؟`),
     L(R`Une constante ajoutée ne change pas la dérivée.`, R`An added constant does not change the derivative.`, R`إضافة ثابتة لا تغير المشتقة.`)],
    [[G.diff, L(R`Dérive chaque proposition : $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$, $(-\sin x)'=-\cos x$.`, R`Differentiate each option: $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$, $(-\sin x)'=-\cos x$.`, R`اشتق كل اقتراح: $(\sin x)'=\cos x$ و$(\cos x)'=-\sin x$ و$(-\sin x)'=-\cos x$.`),
      L(R`Que vaut la dérivée de $5$ ?`, R`What is the derivative of $5$?`, R`كم تساوي مشتقة $5$؟`), L(R`$0$ : la constante disparaît.`, R`$0$: the constant disappears.`, R`$0$: تختفي الثابتة.`)],
     [G.cmp, L(R`Garde la proposition dont la dérivée est exactement $\cos x$.`, R`Keep the option whose derivative is exactly $\cos x$.`, R`احتفظ بالاقتراح الذي مشتقته بالضبط $\cos x$.`)]],
    M.def);
  add('p1-a1',
    [L(R`Dérive chaque proposition et compare avec $4x^3+2x$.`, R`Differentiate each option and compare with $4x^3+2x$.`, R`اشتق كل اقتراح وقارن مع $4x^3+2x$.`),
     L(R`Quelle puissance de $x$ a pour dérivée $4x^3$ ?`, R`Which power of $x$ has derivative $4x^3$?`, R`أي قوة لـ $x$ مشتقتها $4x^3$؟`)],
    [[G.prim, L(R`$(x^4)'=4x^3$ et $(x^2)'=2x$ : la partie variable cherchée est $x^4+x^2$.`, R`$(x^4)'=4x^3$ and $(x^2)'=2x$: the variable part sought is $x^4+x^2$.`, R`$(x^4)'=4x^3$ و$(x^2)'=2x$: الجزء المتغير المطلوب هو $x^4+x^2$.`),
      L(R`Une constante comme $-7$ gêne-t-elle ?`, R`Does a constant like $-7$ get in the way?`, R`هل تزعج ثابتة مثل $-7$؟`), L(R`Non : sa dérivée est nulle.`, R`No: its derivative is zero.`, R`لا: مشتقتها منعدمة.`)],
     [G.cmp, L(R`Élimine les propositions dont la dérivée contient un facteur en trop ($12x^2$, $4x^3$…) ou qui sont des dérivées de $f$.`, R`Rule out options whose derivative has an extra factor ($12x^2$, $4x^3$…) or that are derivatives of $f$.`, R`استبعد الاقتراحات التي في مشتقتها معامل زائد ($12x^2$، $4x^3$…) أو التي هي مشتقات لـ $f$.`)]],
    M.def);
  add('p1-a2',
    [L(R`Si $F$ est une primitive de $f$, alors $f=F'$.`, R`If $F$ is an antiderivative of $f$, then $f=F'$.`, R`إذا كانت $F$ دالة أصلية لـ $f$ فإن $f=F'$.`),
     L(R`Dérive $x\,e^x$ avec la règle du produit.`, R`Differentiate $x\,e^x$ with the product rule.`, R`اشتق $x\,e^x$ بقاعدة الجداء.`)],
    [[G.diff, L(R`$(x e^x)'=1\cdot e^x+x\cdot e^x$ et $(e^x)'=e^x$.`, R`$(x e^x)'=1\cdot e^x+x\cdot e^x$ and $(e^x)'=e^x$.`, R`$(x e^x)'=1\cdot e^x+x\cdot e^x$ و$(e^x)'=e^x$.`),
      L(R`Que devient $e^x+xe^x-e^x$ ?`, R`What does $e^x+xe^x-e^x$ become?`, R`ماذا يصبح $e^x+xe^x-e^x$؟`), L(R`Les $e^x$ se simplifient ; il reste un seul terme.`, R`The $e^x$ terms cancel; one term remains.`, R`يختزل $e^x$؛ يبقى حد واحد.`)],
     [G.concl, L(R`La fonction $f$ cherchée est ce terme restant.`, R`The function $f$ sought is that remaining term.`, R`الدالة $f$ المطلوبة هي هذا الحد المتبقي.`)]],
    M.def);
  add('p1-m1',
    [L(R`Dérive séparément $\ln x$ et $\ln(3x)$.`, R`Differentiate $\ln x$ and $\ln(3x)$ separately.`, R`اشتق $\ln x$ و$\ln(3x)$ كلا على حدة.`),
     L(R`Utilise $\ln(3x)=\ln3+\ln x$ pour $x>0$.`, R`Use $\ln(3x)=\ln3+\ln x$ for $x>0$.`, R`استعمل $\ln(3x)=\ln3+\ln x$ من أجل $x>0$.`)],
    [[G.diff, L(R`$(\ln(3x))'=\frac{3}{3x}$ : le facteur $3$ de l’intérieur se simplifie.`, R`$(\ln(3x))'=\frac{3}{3x}$: the inner factor $3$ cancels.`, R`$(\ln(3x))'=\frac{3}{3x}$: المعامل $3$ الداخلي يختزل.`),
      L(R`Que vaut $\frac{3}{3x}$ ?`, R`What is $\frac{3}{3x}$?`, R`كم يساوي $\frac{3}{3x}$؟`), L(R`$\frac1x$.`, R`$\frac1x$.`, R`$\frac1x$.`)],
     [G.concl, L(R`Les deux dérivées sont égales ; $G-F=\ln3$ est une constante, ce qui est cohérent avec le théorème sur les primitives.`, R`Both derivatives are equal; $G-F=\ln3$ is a constant, consistent with the theorem on antiderivatives.`, R`المشتقتان متساويتان؛ $G-F=\ln3$ ثابتة، وهذا منسجم مع المبرهنة حول الدوال الأصلية.`)]],
    M.plusc);
  add('p1-m2',
    [L(R`Sépare les cas $x\ge0$ et $x< 0$ pour enlever la valeur absolue.`, R`Split into cases $x\ge0$ and $x< 0$ to remove the absolute value.`, R`افصل الحالتين $x\ge0$ و$x< 0$ لإزالة القيمة المطلقة.`),
     L(R`Le candidat doit être dérivable aussi en $0$.`, R`The candidate must also be differentiable at $0$.`, R`يجب أن تكون المرشحة قابلة للاشتقاق أيضا في $0$.`)],
    [[L('cas par cas', 'case by case', 'حالة بحالة'), L(R`Pour $x\ge0$ : $\frac{x|x|}{2}=\frac{x^2}{2}$, de dérivée $x=|x|$. Pour $x< 0$ : $\frac{x|x|}{2}=-\frac{x^2}{2}$, de dérivée $-x=|x|$.`, R`For $x\ge0$: $\frac{x|x|}{2}=\frac{x^2}{2}$, derivative $x=|x|$. For $x< 0$: $\frac{x|x|}{2}=-\frac{x^2}{2}$, derivative $-x=|x|$.`, R`من أجل $x\ge0$: $\frac{x|x|}{2}=\frac{x^2}{2}$ ومشتقتها $x=|x|$. ومن أجل $x< 0$: $\frac{x|x|}{2}=-\frac{x^2}{2}$ ومشتقتها $-x=|x|$.`),
      L(R`Pourquoi $\frac{x^2}{2}$ seul ne convient-il pas sur $\mathbb R$ ?`, R`Why does $\frac{x^2}{2}$ alone not work on $\mathbb R$?`, R`لماذا لا تصلح $\frac{x^2}{2}$ وحدها على $\mathbb R$؟`), L(R`Sa dérivée est $x$, qui vaut $-|x|$ pour $x< 0$.`, R`Its derivative is $x$, which equals $-|x|$ for $x< 0$.`, R`مشتقتها $x$ التي تساوي $-|x|$ من أجل $x< 0$.`)],
     [L('le point $0$', 'the point $0$', 'النقطة $0$'), L(R`En $0$, le taux $\frac{x|x|/2}{x}=\frac{|x|}{2}\to0=|0|$ : dérivable, avec la bonne valeur.`, R`At $0$, the rate $\frac{x|x|/2}{x}=\frac{|x|}{2}\to0=|0|$: differentiable, with the right value.`, R`في $0$: النسبة $\frac{x|x|/2}{x}=\frac{|x|}{2}\to0=|0|$: قابلة للاشتقاق وبالقيمة الصحيحة.`)]],
    M.def);

  /* ───── p2 ───── */
  add('p2-u2',
    [L(R`Quel théorème garantit l’existence de primitives ?`, R`Which theorem guarantees antiderivatives exist?`, R`أي مبرهنة تضمن وجود دوال أصلية؟`),
     L(R`Sur $]0,+\infty[$, $x$ ne s’annule jamais.`, R`On $]0,+\infty[$, $x$ never vanishes.`, R`على $]0,+\infty[$ لا ينعدم $x$ أبدا.`)],
    [[G.cont, L(R`$\frac1x$ est l’inverse d’une fonction continue qui ne s’annule pas sur $]0,+\infty[$ : elle y est continue.`, R`$\frac1x$ is the reciprocal of a continuous function that never vanishes on $]0,+\infty[$: it is continuous there.`, R`$\frac1x$ مقلوب دالة متصلة لا تنعدم على $]0,+\infty[$: إذن متصلة عليه.`),
      L(R`$]0,+\infty[$ est-il un intervalle ?`, R`Is $]0,+\infty[$ an interval?`, R`هل $]0,+\infty[$ مجال؟`), L(R`Oui.`, R`Yes.`, R`نعم.`)],
     [G.concl, L(R`Continue sur un intervalle : le théorème s’applique (une primitive est d’ailleurs $\ln x$).`, R`Continuous on an interval: the theorem applies (one antiderivative is in fact $\ln x$).`, R`متصلة على مجال: المبرهنة تطبق (ودالة أصلية هي $\ln x$).`)]],
    M.cont);
  add('p2-u3',
    [L(R`« Suffisante » : si elle est vraie, la conclusion suit.`, R`“Sufficient”: if it holds, the conclusion follows.`, R`«كاف»: إذا تحقق تلزم النتيجة.`),
     L(R`« Nécessaire » : sans elle, la conclusion serait impossible. Est-ce le cas ?`, R`“Necessary”: without it, the conclusion would be impossible. Is that so?`, R`«ضروري»: بدونه تستحيل النتيجة. هل هذا هو الحال؟`)],
    [[L('lire le théorème', 'read the theorem', 'قراءة المبرهنة'), L(R`Le théorème dit : continue $\Rightarrow$ admet des primitives. C’est une implication dans un seul sens.`, R`The theorem says: continuous $\Rightarrow$ has antiderivatives. It is a one-way implication.`, R`المبرهنة تقول: متصلة $\Rightarrow$ تقبل دوالا أصلية. إنها استلزام في اتجاه واحد.`),
      L(R`Le théorème affirme-t-il la réciproque ?`, R`Does the theorem state the converse?`, R`هل تؤكد المبرهنة العكس؟`), L(R`Non.`, R`No.`, R`لا.`)],
     [G.concl, L(R`Il existe des fonctions non continues qui admettent des primitives : la continuité n’est pas exigée pour l’existence.`, R`There are discontinuous functions that have antiderivatives: continuity is not required for existence.`, R`توجد دوال غير متصلة تقبل دوالا أصلية: الاتصال غير مشروط للوجود.`)]],
    M.cont);
  add('p2-a1',
    [L(R`Trouve d’abord une primitive quelconque de $t^2$.`, R`First find any antiderivative of $t^2$.`, R`أوجد أولا دالة أصلية ما لـ $t^2$.`),
     L(R`$\int_a^x f(t)\,dt=F(x)-F(a)$.`, R`$\int_a^x f(t)\,dt=F(x)-F(a)$.`, R`$\int_a^x f(t)\,dt=F(x)-F(a)$.`)],
    [[G.prim, L(R`Une primitive de $t^2$ est $\frac{t^3}{3}$.`, R`An antiderivative of $t^2$ is $\frac{t^3}{3}$.`, R`دالة أصلية لـ $t^2$ هي $\frac{t^3}{3}$.`),
      L(R`Que vaut $\frac{t^3}{3}$ en $t=1$ ?`, R`What is $\frac{t^3}{3}$ at $t=1$?`, R`كم تساوي $\frac{t^3}{3}$ عند $t=1$؟`), L(R`$\frac13$.`, R`$\frac13$.`, R`$\frac13$.`)],
     [L('soustraire', 'subtract', 'الطرح'), L(R`$F(x)=\frac{x^3}{3}-\frac13$ ; contrôle : $F(1)=0$.`, R`$F(x)=\frac{x^3}{3}-\frac13$; check: $F(1)=0$.`, R`$F(x)=\frac{x^3}{3}-\frac13$؛ تحقق: $F(1)=0$.`)]],
    M.cont);
  add('p2-a2',
    [L(R`Écris $G=H\circ u$ avec $H(y)=\int_0^ye^{-t^2}dt$ et $u(x)=x^2$.`, R`Write $G=H\circ u$ with $H(y)=\int_0^ye^{-t^2}dt$ and $u(x)=x^2$.`, R`اكتب $G=H\circ u$ مع $H(y)=\int_0^ye^{-t^2}dt$ و$u(x)=x^2$.`),
     L(R`Par le théorème, $H'(y)=e^{-y^2}$.`, R`By the theorem, $H'(y)=e^{-y^2}$.`, R`حسب المبرهنة $H'(y)=e^{-y^2}$.`)],
    [[L('dériver une composée', 'differentiate a composite', 'اشتقاق مركبة'), L(R`$G'(x)=u'(x)\,H'(u(x))$, avec $u'(x)=2x$.`, R`$G'(x)=u'(x)\,H'(u(x))$, with $u'(x)=2x$.`, R`$G'(x)=u'(x)\,H'(u(x))$ مع $u'(x)=2x$.`),
      L(R`Que vaut $H'(x^2)$ ?`, R`What is $H'(x^2)$?`, R`كم تساوي $H'(x^2)$؟`), L(R`$e^{-(x^2)^2}=e^{-x^4}$.`, R`$e^{-(x^2)^2}=e^{-x^4}$.`, R`$e^{-(x^2)^2}=e^{-x^4}$.`)],
     [G.concl, L(R`Multiplie les deux facteurs ; n’oublie pas $u'$.`, R`Multiply the two factors; do not forget $u'$.`, R`اضرب العاملين؛ لا تنس $u'$.`)]],
    M.cont);
  add('p2-m1',
    [L(R`Rappelle-toi le théorème d’existence avec la borne $a$.`, R`Recall the existence theorem with the lower bound $a$.`, R`تذكر مبرهنة الوجود مع الحد $a$.`),
     L(R`Que vaut une intégrale de $a$ à $a$ ?`, R`What is an integral from $a$ to $a$?`, R`كم يساوي تكامل من $a$ إلى $a$؟`)],
    [[L('les propriétés', 'the properties', 'الخصائص'), L(R`$F$ est la primitive de $f$ qui s’annule en $a$ : elle est dérivable et $F'=f$.`, R`$F$ is the antiderivative of $f$ vanishing at $a$: it is differentiable and $F'=f$.`, R`$F$ هي الدالة الأصلية لـ $f$ المنعدمة في $a$: قابلة للاشتقاق و$F'=f$.`),
      L(R`$F$ a-t-elle une dérivée égale à $f'$ ?`, R`Does $F$ have derivative $f'$?`, R`هل مشتقة $F$ هي $f'$؟`), L(R`Non : $F'=f$ ; $f$ n’est même pas supposée dérivable.`, R`No: $F'=f$; $f$ is not even assumed differentiable.`, R`لا: $F'=f$؛ و$f$ غير مفترضة قابلة للاشتقاق أصلا.`)],
     [G.concl, L(R`Garde la proposition qui réunit dérivabilité, $F'=f$ et la valeur en $a$.`, R`Keep the option that combines differentiability, $F'=f$ and the value at $a$.`, R`احتفظ بالاقتراح الذي يجمع قابلية الاشتقاق و$F'=f$ والقيمة في $a$.`)]],
    M.cont);
  add('p2-m2',
    [L(R`Deux voies : calculer l’intégrale, ou dériver une composée.`, R`Two routes: compute the integral, or differentiate a composite.`, R`طريقان: حساب التكامل أو اشتقاق مركبة.`),
     L(R`Une primitive de $\frac1t$ sur $]0,+\infty[$ est $\ln t$.`, R`An antiderivative of $\frac1t$ on $]0,+\infty[$ is $\ln t$.`, R`دالة أصلية لـ $\frac1t$ على $]0,+\infty[$ هي $\ln t$.`)],
    [[L('calculer $H$', 'compute $H$', 'حساب $H$'), L(R`$H(x)=\ln(x^2)-\ln1=2\ln x$ pour $x>0$.`, R`$H(x)=\ln(x^2)-\ln1=2\ln x$ for $x>0$.`, R`$H(x)=\ln(x^2)-\ln1=2\ln x$ من أجل $x>0$.`),
      L(R`Que vaut la dérivée de $2\ln x$ ?`, R`What is the derivative of $2\ln x$?`, R`كم تساوي مشتقة $2\ln x$؟`), L(R`$2\times\frac1x$.`, R`$2\times\frac1x$.`, R`$2\times\frac1x$.`)],
     [L('contrôler', 'cross-check', 'المراقبة'), L(R`Par la composée : $u'(x)\cdot\frac{1}{u(x)}=2x\cdot\frac{1}{x^2}$, même résultat.`, R`By the composite: $u'(x)\cdot\frac{1}{u(x)}=2x\cdot\frac{1}{x^2}$, same result.`, R`بالمركبة: $u'(x)\cdot\frac{1}{u(x)}=2x\cdot\frac{1}{x^2}$، نفس النتيجة.`)]],
    M.cont);

  /* ───── p3 ───── */
  add('p3-u2',
    [L(R`Dérive $G-F$.`, R`Differentiate $G-F$.`, R`اشتق $G-F$.`),
     L(R`Une fonction de dérivée nulle sur un intervalle est…`, R`A function with zero derivative on an interval is…`, R`دالة مشتقتها منعدمة على مجال هي…`)],
    [[G.diff, L(R`$(G-F)'=G'-F'=f-f=0$ sur $I$.`, R`$(G-F)'=G'-F'=f-f=0$ on $I$.`, R`$(G-F)'=G'-F'=f-f=0$ على $I$.`),
      L(R`Pourquoi faut-il que $I$ soit un intervalle ?`, R`Why must $I$ be an interval?`, R`لماذا يجب أن يكون $I$ مجالا؟`), L(R`Une dérivée nulle donne une fonction constante seulement sur un intervalle (théorème des accroissements finis).`, R`A zero derivative gives a constant function only on an interval (mean value theorem).`, R`المشتقة المنعدمة تعطي دالة ثابتة فقط على مجال (مبرهنة التزايدات المنتهية).`)],
     [G.concl, L(R`Déduis la nature de $G-F$ sur $I$.`, R`Deduce the nature of $G-F$ on $I$.`, R`استنتج طبيعة $G-F$ على $I$.`)]],
    M.plusc);
  add('p3-u3',
    [L(R`Deux primitives vérifient $G=F+c$.`, R`Two antiderivatives satisfy $G=F+c$.`, R`دالتان أصليتان تحققان $G=F+c$.`),
     L(R`Ajouter $c$ à toutes les ordonnées, quel mouvement est-ce ?`, R`Adding $c$ to every $y$-coordinate: what motion is that?`, R`إضافة $c$ إلى كل الأراتيب: أي حركة هذه؟`)],
    [[L('traduire', 'translate', 'الترجمة'), L(R`Le point $(x,F(x))$ devient $(x,F(x)+c)$ : même abscisse, ordonnée décalée de $c$.`, R`The point $(x,F(x))$ becomes $(x,F(x)+c)$: same $x$, $y$ shifted by $c$.`, R`النقطة $(x,F(x))$ تصبح $(x,F(x)+c)$: نفس الأفصول والأرتوب مزاح بـ $c$.`),
      L(R`Le décalage dépend-il de $x$ ?`, R`Does the shift depend on $x$?`, R`هل الإزاحة متعلقة بـ $x$؟`), L(R`Non, c’est le même $c$ partout.`, R`No, it is the same $c$ everywhere.`, R`لا، إنها نفس $c$ في كل مكان.`)],
     [G.concl, L(R`Un même décalage vertical pour tous les points : identifie la transformation.`, R`The same vertical shift for all points: identify the transformation.`, R`نفس الإزاحة الرأسية لكل النقط: حدد التحويل.`)]],
    M.plusc);
  add('p3-a1',
    [L(R`Les autres primitives sont $F+c$.`, R`The other antiderivatives are $F+c$.`, R`الدوال الأصلية الأخرى هي $F+c$.`),
     L(R`Cherche la proposition qui diffère de $F$ par une <em>constante</em>.`, R`Look for the option that differs from $F$ by a <em>constant</em>.`, R`ابحث عن الاقتراح الذي يختلف عن $F$ بـ<em>ثابتة</em>.`)],
    [[L('calculer $G-F$', 'compute $G-F$', 'حساب $G-F$'), L(R`Pour chaque proposition, soustrais $x^2+3x$ et regarde si le résultat dépend de $x$.`, R`For each option, subtract $x^2+3x$ and see whether the result depends on $x$.`, R`لكل اقتراح اطرح $x^2+3x$ وانظر هل النتيجة متعلقة بـ $x$.`),
      L(R`$\sqrt2$ est-il une constante ?`, R`Is $\sqrt2$ a constant?`, R`هل $\sqrt2$ ثابتة؟`), L(R`Oui, c’est un nombre réel.`, R`Yes, it is a real number.`, R`نعم، إنه عدد حقيقي.`)],
     [G.concl, L(R`Une différence comme $x$ ou $2x^2+3x$ n’est pas constante : élimine ces propositions.`, R`A difference like $x$ or $2x^2+3x$ is not constant: rule those options out.`, R`فرق مثل $x$ أو $2x^2+3x$ ليس ثابتا: استبعد هذه الاقتراحات.`)]],
    M.plusc);
  add('p3-a2',
    [L(R`$F-G=\sin^2x+\cos^2x$.`, R`$F-G=\sin^2x+\cos^2x$.`, R`$F-G=\sin^2x+\cos^2x$.`),
     L(R`Pense à l’identité fondamentale de trigonométrie.`, R`Think of the fundamental trigonometric identity.`, R`فكر في المتطابقة المثلثية الأساسية.`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`$\sin^2x-(-\cos^2x)=\sin^2x+\cos^2x$.`, R`$\sin^2x-(-\cos^2x)=\sin^2x+\cos^2x$.`, R`$\sin^2x-(-\cos^2x)=\sin^2x+\cos^2x$.`),
      L(R`Que vaut $\sin^2x+\cos^2x$ ?`, R`What is $\sin^2x+\cos^2x$?`, R`كم يساوي $\sin^2x+\cos^2x$؟`), L(R`Toujours le même nombre, quel que soit $x$.`, R`Always the same number, whatever $x$.`, R`دائما نفس العدد مهما كان $x$.`)],
     [G.concl, L(R`C’est cohérent : deux primitives d’une même fonction sur $\mathbb R$ diffèrent d’une constante (ici, toutes deux ont pour dérivée $2\sin x\cos x$).`, R`Consistent: two antiderivatives of one function on $\mathbb R$ differ by a constant (here both have derivative $2\sin x\cos x$).`, R`منسجم: دالتان أصليتان لنفس الدالة على $\mathbb R$ تختلفان بثابتة (هنا مشتقتهما $2\sin x\cos x$).`)]],
    M.plusc);
  add('p3-m1',
    [L(R`$\mathbb R^*$ est la réunion de deux intervalles.`, R`$\mathbb R^*$ is the union of two intervals.`, R`$\mathbb R^*$ اتحاد مجالين.`),
     L(R`Dérive $F$ sur chaque intervalle séparément.`, R`Differentiate $F$ on each interval separately.`, R`اشتق $F$ على كل مجال على حدة.`)],
    [[G.diff, L(R`Sur chaque morceau, $\left(-\frac1x+k\right)'=\frac{1}{x^2}$, quelle que soit la constante $k$.`, R`On each piece, $\left(-\frac1x+k\right)'=\frac{1}{x^2}$, whatever the constant $k$.`, R`على كل جزء $\left(-\frac1x+k\right)'=\frac{1}{x^2}$ مهما كانت الثابتة $k$.`),
      L(R`Le point $0$ fait-il partie du domaine ?`, R`Is the point $0$ in the domain?`, R`هل النقطة $0$ من المجموعة؟`), L(R`Non : $F$ n’a pas à y être dérivable ni continue.`, R`No: $F$ need not be differentiable or continuous there.`, R`لا: لا يلزم أن تكون $F$ قابلة للاشتقاق أو متصلة فيها.`)],
     [G.concl, L(R`Le théorème « $F+c$ » ne vaut que sur un intervalle : ici deux constantes différentes sont permises.`, R`The “$F+c$” theorem only holds on an interval: here two different constants are allowed.`, R`مبرهنة «$F+c$» صالحة فقط على مجال: هنا تسمح ثابتتان مختلفتان.`)]],
    M.plusc);
  add('p3-m2',
    [L(R`Sur l’intervalle $I$, $G=F+c$.`, R`On the interval $I$, $G=F+c$.`, R`على المجال $I$ لدينا $G=F+c$.`),
     L(R`Évalue en $1$ pour trouver $c$.`, R`Evaluate at $1$ to find $c$.`, R`عوض بـ $1$ لإيجاد $c$.`)],
    [[G.c, L(R`$G(1)=F(1)+c$ et $G(1)=F(1)$ donnent $c=0$.`, R`$G(1)=F(1)+c$ and $G(1)=F(1)$ give $c=0$.`, R`$G(1)=F(1)+c$ و$G(1)=F(1)$ تعطيان $c=0$.`),
      L(R`Faut-il une hypothèse sur $f(1)$ ?`, R`Is any assumption on $f(1)$ needed?`, R`هل يلزم افتراض حول $f(1)$؟`), L(R`Non : seule l’égalité des valeurs de $F$ et $G$ en un point compte.`, R`No: only the equality of the values of $F$ and $G$ at one point matters.`, R`لا: المهم تساوي قيمتي $F$ و$G$ في نقطة.`)],
     [G.concl, L(R`Avec $c=0$, que dire de $F$ et $G$ sur tout $I$ ?`, R`With $c=0$, what can you say about $F$ and $G$ on all of $I$?`, R`مع $c=0$، ماذا تقول عن $F$ و$G$ على كل $I$؟`)]],
    M.plusc);

  /* ───── p4 ───── */
  add('p4-u2',
    [L(R`Écris toutes les primitives de $2x$.`, R`Write all the antiderivatives of $2x$.`, R`اكتب جميع الدوال الأصلية لـ $2x$.`),
     L(R`Impose ensuite la valeur en $0$.`, R`Then impose the value at $0$.`, R`ثم افرض القيمة في $0$.`)],
    [[G.gen, L(R`$(x^2)'=2x$, donc les primitives sont $x^2+c$.`, R`$(x^2)'=2x$, so the antiderivatives are $x^2+c$.`, R`$(x^2)'=2x$ إذن الدوال الأصلية هي $x^2+c$.`),
      L(R`Que vaut $x^2+c$ en $0$ ?`, R`What is $x^2+c$ at $0$?`, R`كم تساوي $x^2+c$ في $0$؟`), L(R`$c$.`, R`$c$.`, R`$c$.`)],
     [G.c, L(R`$c$ doit valoir $5$ : remplace dans $x^2+c$.`, R`$c$ must be $5$: substitute into $x^2+c$.`, R`يجب أن تساوي $c$ العدد $5$: عوض في $x^2+c$.`)]],
    M.cond);
  add('p4-u3',
    [L(R`La primitive cherchée s’écrit $F+c$.`, R`The antiderivative sought is $F+c$.`, R`الدالة الأصلية المطلوبة تكتب $F+c$.`),
     L(R`Écris la condition en $x_0$ et isole $c$.`, R`Write the condition at $x_0$ and isolate $c$.`, R`اكتب الشرط في $x_0$ واعزل $c$.`)],
    [[L('écrire la condition', 'write the condition', 'كتابة الشرط'), L(R`$(F+c)(x_0)=y_0$ signifie $F(x_0)+c=y_0$.`, R`$(F+c)(x_0)=y_0$ means $F(x_0)+c=y_0$.`, R`$(F+c)(x_0)=y_0$ يعني $F(x_0)+c=y_0$.`),
      L(R`Que fais-tu de $F(x_0)$ pour isoler $c$ ?`, R`What do you do with $F(x_0)$ to isolate $c$?`, R`ماذا تفعل بـ $F(x_0)$ لعزل $c$؟`), L(R`On le passe de l’autre côté (on le soustrait).`, R`Move it to the other side (subtract it).`, R`ننقله إلى الطرف الآخر (نطرحه).`)],
     [G.concl, L(R`Attention à l’ordre : c’est la valeur voulue moins la valeur de $F$.`, R`Mind the order: it is the target value minus the value of $F$.`, R`انتبه للترتيب: القيمة المطلوبة ناقص قيمة $F$.`)]],
    M.cond);
  add('p4-a1',
    [L(R`Primitive terme à terme, puis impose $F(1)=2$.`, R`Antidifferentiate term by term, then impose $F(1)=2$.`, R`ابحث عن دالة أصلية حدا بحد ثم افرض $F(1)=2$.`),
     L(R`$3x^2\to x^3$, $-2x\to-x^2$, $1\to x$.`, R`$3x^2\to x^3$, $-2x\to-x^2$, $1\to x$.`, R`$3x^2\to x^3$ و$-2x\to-x^2$ و$1\to x$.`)],
    [[G.gen, L(R`Les primitives sont $x^3-x^2+x+c$.`, R`The antiderivatives are $x^3-x^2+x+c$.`, R`الدوال الأصلية هي $x^3-x^2+x+c$.`),
      L(R`Que vaut $1^3-1^2+1$ ?`, R`What is $1^3-1^2+1$?`, R`كم يساوي $1^3-1^2+1$؟`), L(R`$1$.`, R`$1$.`, R`$1$.`)],
     [G.c, L(R`$1+c=2$ : résous et remplace.`, R`$1+c=2$: solve and substitute.`, R`$1+c=2$: حل وعوض.`)]],
    M.cond);
  add('p4-a2',
    [L(R`Une primitive de $e^{2x}$ est $\frac12e^{2x}$.`, R`An antiderivative of $e^{2x}$ is $\frac12e^{2x}$.`, R`دالة أصلية لـ $e^{2x}$ هي $\frac12e^{2x}$.`),
     L(R`$e^0=1$.`, R`$e^0=1$.`, R`$e^0=1$.`)],
    [[G.gen, L(R`Les primitives sont $\frac12e^{2x}+c$.`, R`The antiderivatives are $\frac12e^{2x}+c$.`, R`الدوال الأصلية هي $\frac12e^{2x}+c$.`),
      L(R`Que vaut $\frac12e^{0}+c$ ?`, R`What is $\frac12e^{0}+c$?`, R`كم تساوي $\frac12e^{0}+c$؟`), L(R`$\frac12+c$.`, R`$\frac12+c$.`, R`$\frac12+c$.`)],
     [G.c, L(R`$\frac12+c=1$ donne $c=\frac12$ ; mets ensuite au même dénominateur.`, R`$\frac12+c=1$ gives $c=\frac12$; then use a common denominator.`, R`$\frac12+c=1$ تعطي $c=\frac12$؛ ثم وحد المقامات.`)]],
    M.cond);
  add('p4-m1',
    [L(R`Sur $]0,+\infty[$, les primitives de $\frac1x$ sont $\ln x+c$.`, R`On $]0,+\infty[$, the antiderivatives of $\frac1x$ are $\ln x+c$.`, R`على $]0,+\infty[$ الدوال الأصلية لـ $\frac1x$ هي $\ln x+c$.`),
     L(R`$\ln e=1$.`, R`$\ln e=1$.`, R`$\ln e=1$.`)],
    [[G.c, L(R`$\ln e+c=0$, soit $1+c=0$.`, R`$\ln e+c=0$, i.e. $1+c=0$.`, R`$\ln e+c=0$ أي $1+c=0$.`),
      L(R`Quelle est la valeur de $c$ ?`, R`What is the value of $c$?`, R`ما قيمة $c$؟`), L(R`$c=-1$.`, R`$c=-1$.`, R`$c=-1$.`)],
     [L('contrôler', 'check', 'المراقبة'), L(R`Remplace $c$ et vérifie que la fonction s’annule bien en $e$.`, R`Substitute $c$ and check the function vanishes at $e$.`, R`عوض $c$ وتحقق من أن الدالة تنعدم في $e$.`)]],
    M.cond);
  add('p4-m2',
    [L(R`Les primitives de $\cos x$ sont $\sin x+c$.`, R`The antiderivatives of $\cos x$ are $\sin x+c$.`, R`الدوال الأصلية لـ $\cos x$ هي $\sin x+c$.`),
     L(R`$\sin\frac\pi2=1$.`, R`$\sin\frac\pi2=1$.`, R`$\sin\frac\pi2=1$.`)],
    [[G.c, L(R`$\sin\frac\pi2+c=3$, soit $1+c=3$.`, R`$\sin\frac\pi2+c=3$, i.e. $1+c=3$.`, R`$\sin\frac\pi2+c=3$ أي $1+c=3$.`),
      L(R`Quelle est la valeur de $c$ ?`, R`What is the value of $c$?`, R`ما قيمة $c$؟`), L(R`$c=2$.`, R`$c=2$.`, R`$c=2$.`)],
     [L('contrôler', 'check', 'المراقبة'), L(R`Attention à ne pas confondre avec $\cos\frac\pi2=0$ ; vérifie la valeur en $\frac\pi2$.`, R`Do not confuse with $\cos\frac\pi2=0$; check the value at $\frac\pi2$.`, R`لا تخلط مع $\cos\frac\pi2=0$؛ تحقق من القيمة في $\frac\pi2$.`)]],
    M.cond);
})(window.SUITES);
