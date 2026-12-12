/* Les suites · tutor help, concepts c12–c13 (u(n+1) = f(u(n)), methods and classic mistakes). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── c12 · recursive sequences u(n+1) = f(u(n)) ───── */
  add('c12-a1',
    [L(R`Croissante et majorée : la suite converge vers un réel $\ell$, et l’encadrement $1\le u_n\le 3$ passe à la limite.`, R`Increasing and bounded above: the sequence converges to a real $\ell$, and the bounds $1\le u_n\le 3$ pass to the limit.`, R`تزايدية ومكبورة: المتتالية تتقارب نحو عدد حقيقي $\ell$، والتأطير $1\le u_n\le 3$ يمر إلى النهاية.`),
     L(R`$x\mapsto\sqrt{2x+3}$ est continue : $\ell$ vérifie $\ell=\sqrt{2\ell+3}$. Élève au carré, puis trie les solutions avec l’intervalle.`, R`$x\mapsto\sqrt{2x+3}$ is continuous: $\ell$ satisfies $\ell=\sqrt{2\ell+3}$. Square it, then sort the solutions with the interval.`, R`$x\mapsto\sqrt{2x+3}$ متصلة: $\ell$ تحقق $\ell=\sqrt{2\ell+3}$. ربّع ثم فرز الحلول بالمجال.`)],
    [[L('existence de la limite', 'existence of the limit', 'وجود النهاية'),
      L(R`Croissante et $u_n\le3$ : $(u_n)$ converge vers $\ell$, et $\ell\in[1,3]$.`, R`Increasing and $u_n\le3$: $(u_n)$ converges to $\ell$, and $\ell\in[1,3]$.`, R`تزايدية و$u_n\le3$: $(u_n)$ تتقارب نحو $\ell$، و$\ell\in[1,3]$.`),
      L(R`Pourquoi $\sqrt5$ (la valeur de $u_1$) ne peut-il pas être la limite ?`, R`Why can’t $\sqrt5$ (the value of $u_1$) be the limit?`, R`لماذا لا يمكن أن تكون $\sqrt5$ (قيمة $u_1$) هي النهاية؟`),
      L(R`$\sqrt{2\sqrt5+3}\neq\sqrt5$ : ce n’est pas un point fixe, et la suite continue de monter.`, R`$\sqrt{2\sqrt5+3}\neq\sqrt5$: it isn’t a fixed point, and the sequence keeps rising.`, R`$\sqrt{2\sqrt5+3}\neq\sqrt5$: ليست نقطة صامدة، والمتتالية تواصل الصعود.`)],
     [L('équation du point fixe', 'fixed-point equation', 'معادلة النقطة الصامدة'),
      L(R`$\ell^2=2\ell+3\iff\ell^2-2\ell-3=0\iff(\ell+1)(\ell-3)=0$. Garde la solution qui est dans $[1,3]$ (la limite est unique).`, R`$\ell^2=2\ell+3\iff\ell^2-2\ell-3=0\iff(\ell+1)(\ell-3)=0$. Keep the solution lying in $[1,3]$ (the limit is unique).`, R`$\ell^2=2\ell+3\iff\ell^2-2\ell-3=0\iff(\ell+1)(\ell-3)=0$. احتفظ بالحل الموجود في $[1,3]$ (النهاية وحيدة).`)]],
    [L(R`Donner les deux solutions de l’équation comme limite.`, R`Giving both solutions of the equation as the limit.`, R`إعطاء حلي المعادلة معا نهايةً.`)],
    L(R`<p>Croissante et majorée, $(u_n)$ converge vers $\ell\in[1,3]$. Par continuité de $x\mapsto\sqrt{2x+3}$, $\ell=\sqrt{2\ell+3}$, donc $\ell^2-2\ell-3=(\ell+1)(\ell-3)=0$.</p><p>$-1\notin[1,3]$, donc $\ell=3$.</p>`,
      R`<p>Increasing and bounded above, $(u_n)$ converges to $\ell\in[1,3]$. By continuity of $x\mapsto\sqrt{2x+3}$, $\ell=\sqrt{2\ell+3}$, so $\ell^2-2\ell-3=(\ell+1)(\ell-3)=0$.</p><p>$-1\notin[1,3]$, so $\ell=3$.</p>`,
      R`<p>تزايدية ومكبورة، إذن $(u_n)$ تتقارب نحو $\ell\in[1,3]$. باتصال $x\mapsto\sqrt{2x+3}$: $\ell=\sqrt{2\ell+3}$، إذن $\ell^2-2\ell-3=(\ell+1)(\ell-3)=0$.</p><p>$-1\notin[1,3]$، إذن $\ell=3$.</p>`));

  add('c12-a2',
    [L(R`Procède de l’intérieur vers l’extérieur : d’abord la limite de $u_n^2+5$, puis la racine.`, R`Work from the inside out: first the limit of $u_n^2+5$, then the root.`, R`اشتغل من الداخل إلى الخارج: أولا نهاية $u_n^2+5$ ثم الجذر.`),
     L(R`La racine carrée est continue sur $[0,+\infty[$ : on peut passer à la limite sous la racine.`, R`The square root is continuous on $[0,+\infty[$: the limit can go inside the root.`, R`الجذر المربع متصل على $[0,+\infty[$: يمكن المرور إلى النهاية تحت الجذر.`)],
    [[L('limite intérieure', 'inner limit', 'النهاية الداخلية'),
      L(R`$u_n\to2$, donc $u_n^2\to4$ et $u_n^2+5\to9$.`, R`$u_n\to2$, so $u_n^2\to4$ and $u_n^2+5\to9$.`, R`$u_n\to2$، إذن $u_n^2\to4$ و$u_n^2+5\to9$.`),
      L(R`A-t-on $\sqrt{u_n^2+5}=u_n+\sqrt5$ ?`, R`Is $\sqrt{u_n^2+5}=u_n+\sqrt5$?`, R`هل $\sqrt{u_n^2+5}=u_n+\sqrt5$؟`),
      L(R`Non : la racine ne se distribue pas sur une somme.`, R`No: the root doesn’t distribute over a sum.`, R`لا: الجذر لا يتوزع على المجموع.`)],
     [L('appliquer la continuité', 'apply continuity', 'تطبيق الاتصال'),
      L(R`Il reste à prendre la racine de la limite trouvée.`, R`Now take the root of the limit found.`, R`يبقى أخذ جذر النهاية المحصل عليها.`)]],
    [L(R`S’arrêter à la limite de $u_n^2+5$ sans prendre la racine.`, R`Stopping at the limit of $u_n^2+5$ without taking the root.`, R`التوقف عند نهاية $u_n^2+5$ دون أخذ الجذر.`)],
    L(R`<p>$u_n^2+5\to4+5=9$, et $x\mapsto\sqrt x$ est continue en $9$ : $\sqrt{u_n^2+5}\to\sqrt9=3$.</p>`,
      R`<p>$u_n^2+5\to4+5=9$, and $x\mapsto\sqrt x$ is continuous at $9$: $\sqrt{u_n^2+5}\to\sqrt9=3$.</p>`,
      R`<p>$u_n^2+5\to4+5=9$، و$x\mapsto\sqrt x$ متصلة في $9$: $\sqrt{u_n^2+5}\to\sqrt9=3$.</p>`));

  add('c12-m1',
    [L(R`$f(x)-x\ge0$ sur $[0,1]$ donne directement le signe de $u_{n+1}-u_n$, puisque tous les termes sont dans $[0,1]$.`, R`$f(x)-x\ge0$ on $[0,1]$ directly gives the sign of $u_{n+1}-u_n$, since all terms lie in $[0,1]$.`, R`$f(x)-x\ge0$ على $[0,1]$ يعطي مباشرة إشارة $u_{n+1}-u_n$، لأن كل الحدود في $[0,1]$.`),
     L(R`Il y a deux points fixes : utilise $u_n\ge u_0$ pour éliminer le mauvais.`, R`There are two fixed points: use $u_n\ge u_0$ to rule out the wrong one.`, R`توجد نقطتان صامدتان: استعمل $u_n\ge u_0$ لاستبعاد غير المناسبة.`)],
    [[L('monotonie et convergence', 'monotonicity and convergence', 'الرتابة والتقارب'),
      L(R`$u_n\in[0,1]$, donc $u_{n+1}-u_n=u_n(1-u_n)\ge0$ : croissante. Et $u_n\le1$ : majorée. Elle converge vers un $\ell\in[0,1]$.`, R`$u_n\in[0,1]$, so $u_{n+1}-u_n=u_n(1-u_n)\ge0$: increasing. And $u_n\le1$: bounded above. It converges to some $\ell\in[0,1]$.`, R`$u_n\in[0,1]$، إذن $u_{n+1}-u_n=u_n(1-u_n)\ge0$: تزايدية. و$u_n\le1$: مكبورة. فهي تتقارب نحو $\ell\in[0,1]$.`),
      L(R`Quels sont les points fixes de $f(x)=x(2-x)$ ?`, R`What are the fixed points of $f(x)=x(2-x)$?`, R`ما النقط الصامدة للدالة $f(x)=x(2-x)$؟`),
      L(R`$f(x)=x\iff x(1-x)=0$ : deux valeurs, les bornes de l’intervalle stable.`, R`$f(x)=x\iff x(1-x)=0$: two values, the endpoints of the stable interval.`, R`$f(x)=x\iff x(1-x)=0$: قيمتان، هما طرفا المجال المستقر.`)],
     [L('choisir le bon point fixe', 'pick the right fixed point', 'اختيار النقطة الصامدة المناسبة'),
      L(R`La suite croît depuis $u_0=\frac12$, donc $u_n\ge\frac12$ et $\ell\ge\frac12$. Lequel des deux points fixes reste possible ? ($\frac12$ n’en est pas un : $f\left(\frac12\right)=\frac34$.)`, R`The sequence increases from $u_0=\frac12$, so $u_n\ge\frac12$ and $\ell\ge\frac12$. Which fixed point remains possible? ($\frac12$ is not one: $f\left(\frac12\right)=\frac34$.)`, R`المتتالية تتزايد انطلاقا من $u_0=\frac12$، إذن $u_n\ge\frac12$ و$\ell\ge\frac12$. أي النقطتين الصامدتين تبقى ممكنة؟ ($\frac12$ ليست نقطة صامدة: $f\left(\frac12\right)=\frac34$.)`)]],
    [L(R`Choisir un point fixe sans utiliser le terme initial et le sens de variation.`, R`Choosing a fixed point without using the initial term and the monotonicity.`, R`اختيار نقطة صامدة دون استعمال الحد الأول ومنحى التغير.`)],
    L(R`<p>$u_n\in[0,1]$ donne $u_{n+1}-u_n=u_n(1-u_n)\ge0$ : $(u_n)$ est croissante et majorée par $1$, donc converge vers $\ell$, avec $f(\ell)=\ell$ ($f$ continue).</p><p>$f(\ell)=\ell\iff\ell(1-\ell)=0\iff\ell\in\{0,1\}$. Comme $u_n\ge u_0=\frac12$, $\ell\ge\frac12$ : la limite est $1$.</p>`,
      R`<p>$u_n\in[0,1]$ gives $u_{n+1}-u_n=u_n(1-u_n)\ge0$: $(u_n)$ is increasing and bounded above by $1$, so it converges to $\ell$, with $f(\ell)=\ell$ ($f$ continuous).</p><p>$f(\ell)=\ell\iff\ell(1-\ell)=0\iff\ell\in\{0,1\}$. Since $u_n\ge u_0=\frac12$, $\ell\ge\frac12$: the limit is $1$.</p>`,
      R`<p>$u_n\in[0,1]$ يعطي $u_{n+1}-u_n=u_n(1-u_n)\ge0$: $(u_n)$ تزايدية ومكبورة بـ $1$، إذن تتقارب نحو $\ell$ مع $f(\ell)=\ell$ ($f$ متصلة).</p><p>$f(\ell)=\ell\iff\ell(1-\ell)=0\iff\ell\in\{0,1\}$. بما أن $u_n\ge u_0=\frac12$ فإن $\ell\ge\frac12$: النهاية هي $1$.</p>`));

  add('c12-m2',
    [L(R`On ne peut écrire $\ell=f(\ell)$ que si l’on sait déjà que $\ell$ existe.`, R`You can only write $\ell=f(\ell)$ once you know $\ell$ exists.`, R`لا يمكن كتابة $\ell=f(\ell)$ إلا إذا علمنا أن $\ell$ موجودة.`),
     L(R`Le théorème de convergence monotone demande deux ingrédients. Lesquels, et d’où viennent les bornes dans ce genre d’exercice ?`, R`The monotone convergence theorem needs two ingredients. Which ones, and where do the bounds come from in this kind of exercise?`, R`مبرهنة التقارب الرتيب تحتاج مكونين. ما هما، ومن أين تأتي الحدود في هذا النوع من التمارين؟`)],
    [[L('ce qui prouve la convergence', 'what proves convergence', 'ما يثبت التقارب'),
      L(R`« Bornée » seule ne suffit pas ($(-1)^n$ est bornée et diverge) : il faut aussi la monotonie.`, R`“Bounded” alone is not enough ($(-1)^n$ is bounded and diverges): monotonicity is needed too.`, R`«محدودة» وحدها لا تكفي ($(-1)^n$ محدودة ومتباعدة): نحتاج أيضا الرتابة.`),
      L(R`À quoi sert un intervalle stable ?`, R`What is a stable interval for?`, R`ما فائدة المجال المستقر؟`),
      L(R`Il donne les bornes par récurrence, et permet ensuite d’étudier le signe de $f(x)-x$ sur cet intervalle.`, R`It gives the bounds by induction, and then lets you study the sign of $f(x)-x$ on that interval.`, R`يعطي الحدود بالترجع، ثم يسمح بدراسة إشارة $f(x)-x$ على هذا المجال.`)],
     [L('ordonner', 'put in order', 'الترتيب'),
      L(R`Place les étapes : d’abord ce qui donne bornes et monotonie, puis la convergence, et en dernier l’équation qui identifie $\ell$ (en triant ses solutions avec l’intervalle).`, R`Order the steps: first what gives bounds and monotonicity, then convergence, and last the equation that identifies $\ell$ (sorting its solutions with the interval).`, R`رتّب المراحل: أولا ما يعطي الحدود والرتابة، ثم التقارب، وأخيرا المعادلة التي تحدد $\ell$ (مع فرز حلولها بالمجال).`)]],
    [L(R`Résoudre $\ell=f(\ell)$ en premier : cela ne prouve pas que la limite existe.`, R`Solving $\ell=f(\ell)$ first: it doesn’t prove the limit exists.`, R`حل $\ell=f(\ell)$ أولا: هذا لا يثبت وجود النهاية.`)],
    L(R`<p>Le bon ordre est : intervalle stable (par récurrence), donc bornes ; puis monotonie (signe de $f(x)-x$ sur l’intervalle) ; donc convergence (monotone et bornée) ; enfin, $f$ étant continue, $\ell=f(\ell)$, et l’intervalle sert à choisir le bon point fixe.</p><p>Intervalle stable → bornes → monotonie → convergence → $\ell=f(\ell)$.</p>`,
      R`<p>The right order is: stable interval (by induction), hence bounds; then monotonicity (sign of $f(x)-x$ on the interval); hence convergence (monotone and bounded); finally, $f$ being continuous, $\ell=f(\ell)$, and the interval picks the right fixed point.</p><p>Stable interval → bounds → monotonicity → convergence → $\ell=f(\ell)$.</p>`,
      R`<p>الترتيب الصحيح: مجال مستقر (بالترجع)، إذن حدود؛ ثم الرتابة (إشارة $f(x)-x$ على المجال)؛ إذن التقارب (رتيبة ومحدودة)؛ وأخيرا، بما أن $f$ متصلة، $\ell=f(\ell)$، والمجال يحدد النقطة الصامدة المناسبة.</p><p>مجال مستقر، ثم حدود، ثم رتابة، ثم تقارب، ثم $\ell=f(\ell)$.</p>`));

  /* ───── c13 · methods and classic mistakes ───── */
  add('c13-a1',
    [L(R`Un écart constant entre deux termes consécutifs : quelle est la nature de la suite ?`, R`A constant gap between consecutive terms: what kind of sequence is it?`, R`فرق ثابت بين حدين متتاليين: ما نوع المتتالية؟`),
     L(R`Compte les pas de $u_0$ à $u_{10}$ et n’oublie pas le terme de départ.`, R`Count the steps from $u_0$ to $u_{10}$ and don’t forget the starting term.`, R`عُدّ الخطوات من $u_0$ إلى $u_{10}$ ولا تنس الحد الأول.`)],
    [[L('reconnaître', 'recognise', 'التعرف'),
      L(R`Suite arithmétique de raison $r=4$ : $u_n=u_0+nr$.`, R`Arithmetic sequence with common difference $r=4$: $u_n=u_0+nr$.`, R`متتالية حسابية أساسها $r=4$: $u_n=u_0+nr$.`),
      L(R`Combien de pas de $4$ séparent $u_0$ et $u_{10}$ ?`, R`How many steps of $4$ separate $u_0$ and $u_{10}$?`, R`كم خطوة من $4$ تفصل $u_0$ عن $u_{10}$؟`),
      L(R`$10$ pas.`, R`$10$ steps.`, R`$10$ خطوات.`)],
     [L('calculer', 'compute', 'الحساب'),
      L(R`$u_{10}=-3+10\times4$ : il reste à faire le calcul.`, R`$u_{10}=-3+10\times4$: just compute it.`, R`$u_{10}=-3+10\times4$: يبقى إجراء الحساب.`)]],
    [L(R`Oublier $u_0$, ou compter $9$ ou $11$ pas.`, R`Forgetting $u_0$, or counting $9$ or $11$ steps.`, R`نسيان $u_0$ أو عدّ $9$ أو $11$ خطوة.`)],
    L(R`<p>Écart constant : $(u_n)$ est arithmétique de raison $4$, donc $u_{10}=u_0+10\times4=-3+40=37$.</p>`,
      R`<p>Constant gap: $(u_n)$ is arithmetic with common difference $4$, so $u_{10}=u_0+10\times4=-3+40=37$.</p>`,
      R`<p>فرق ثابت: $(u_n)$ حسابية أساسها $4$، إذن $u_{10}=u_0+10\times4=-3+40=37$.</p>`));

  add('c13-a2',
    [L(R`Sépare la fraction en deux quotients, chacun avec une limite connue.`, R`Split the fraction into two quotients, each with a known limit.`, R`افصل الكسر إلى خارجين، لكل منهما نهاية معروفة.`),
     L(R`Pour l’un, pense aux croissances comparées ; pour l’autre, à une suite géométrique.`, R`For one, think of compared growth; for the other, of a geometric sequence.`, R`لأحدهما فكّر في التزايدات المقارنة، وللآخر في متتالية هندسية.`)],
    [[L('séparer', 'split', 'الفصل'),
      L(R`$\dfrac{n^2+2^n}{3^n}=\dfrac{n^2}{3^n}+\left(\dfrac23\right)^n$.`, R`$\dfrac{n^2+2^n}{3^n}=\dfrac{n^2}{3^n}+\left(\dfrac23\right)^n$.`, R`$\dfrac{n^2+2^n}{3^n}=\dfrac{n^2}{3^n}+\left(\dfrac23\right)^n$.`),
      L(R`Que dit le cours sur $\dfrac{n^p}{a^n}$ quand $a>1$ ?`, R`What does the course say about $\dfrac{n^p}{a^n}$ when $a>1$?`, R`ماذا يقول الدرس عن $\dfrac{n^p}{a^n}$ عندما $a>1$؟`),
      L(R`L’exponentielle l’emporte : le quotient s’écrase.`, R`The exponential wins: the quotient collapses.`, R`الأسية هي الغالبة: الخارج ينهار.`)],
     [L('le terme géométrique', 'the geometric term', 'الحد الهندسي'),
      L(R`$\left|\frac23\right|<1$ : que devient $\left(\frac23\right)^n$ ? Additionne les deux limites.`, R`$\left|\frac23\right|<1$: what happens to $\left(\frac23\right)^n$? Add both limits.`, R`$\left|\frac23\right|<1$: ماذا يحدث لـ $\left(\frac23\right)^n$؟ اجمع النهايتين.`)]],
    [L(R`Confondre $\left(\frac23\right)^n$ avec $\frac23$.`, R`Confusing $\left(\frac23\right)^n$ with $\frac23$.`, R`الخلط بين $\left(\frac23\right)^n$ و$\frac23$.`)],
    L(R`<p>$$\frac{n^2+2^n}{3^n}=\frac{n^2}{3^n}+\left(\frac23\right)^n.$$</p><p>$\dfrac{n^2}{3^n}\to0$ (croissances comparées, $3>1$) et $\left(\frac23\right)^n\to0$ ($\left|\frac23\right|<1$). La limite vaut $0$.</p>`,
      R`<p>$$\frac{n^2+2^n}{3^n}=\frac{n^2}{3^n}+\left(\frac23\right)^n.$$</p><p>$\dfrac{n^2}{3^n}\to0$ (compared growth, $3>1$) and $\left(\frac23\right)^n\to0$ ($\left|\frac23\right|<1$). The limit is $0$.</p>`,
      R`<p>$$\frac{n^2+2^n}{3^n}=\frac{n^2}{3^n}+\left(\frac23\right)^n.$$</p><p>$\dfrac{n^2}{3^n}\to0$ (تزايدات مقارنة، $3>1$) و$\left(\frac23\right)^n\to0$ ($\left|\frac23\right|<1$). النهاية تساوي $0$.</p>`));

  add('c13-m1',
    [L(R`Relis la première implication de l’élève : est-elle un théorème du cours ?`, R`Reread the student’s first implication: is it a theorem of the course?`, R`أعد قراءة الاستلزام الأول للتلميذ: هل هو مبرهنة في الدرس؟`),
     L(R`Cherche une suite bornée qui ne converge pas.`, R`Look for a bounded sequence that doesn’t converge.`, R`ابحث عن متتالية محدودة غير متقاربة.`)],
    [[L('tester l’implication', 'test the implication', 'اختبار الاستلزام'),
      L(R`$(-1)^n$ est bornée par $1$ mais n’a pas de limite : « bornée $\Rightarrow$ convergente » est faux.`, R`$(-1)^n$ is bounded by $1$ but has no limit: “bounded $\Rightarrow$ convergent” is false.`, R`$(-1)^n$ محدودة لكنها بدون نهاية: الاستلزام من «محدودة» إلى «متقاربة» خاطئ.`),
      L(R`Si le calcul $\ell=2$ était juste, le raisonnement serait-il valable ?`, R`If the computation $\ell=2$ were right, would the reasoning be valid?`, R`لو كان الحساب $\ell=2$ صحيحا، هل يكون الاستدلال سليما؟`),
      L(R`Non : l’existence de $\ell$ n’est toujours pas prouvée.`, R`No: the existence of $\ell$ is still not proved.`, R`لا: وجود $\ell$ ما زال غير مثبت.`)],
     [L('l’hypothèse manquante', 'the missing hypothesis', 'الفرضية الناقصة'),
      L(R`Quel second ingrédient le théorème de convergence monotone exige-t-il en plus des bornes ?`, R`What second ingredient does the monotone convergence theorem require besides bounds?`, R`ما المكون الثاني الذي تتطلبه مبرهنة التقارب الرتيب إضافة إلى الحدود؟`)]],
    [L(R`Croire que résoudre $\ell=f(\ell)$ en premier corrige le raisonnement.`, R`Believing that solving $\ell=f(\ell)$ first fixes the reasoning.`, R`الاعتقاد أن حل $\ell=f(\ell)$ أولا يصحح الاستدلال.`)],
    L(R`<p>L’erreur est dans « bornée donc convergente » : $(-1)^n$ est bornée et diverge. Il faut « monotone <em>et</em> bornée ».</p><p>« Bornée donc convergente » est faux : il manque la monotonie. Tant que la convergence n’est pas prouvée, l’équation $\ell=f(\ell)$ ne prouve rien.</p>`,
      R`<p>The error is “bounded hence convergent”: $(-1)^n$ is bounded and diverges. One needs “monotone <em>and</em> bounded”.</p><p>“Bounded hence convergent” is false: monotonicity is missing. Until convergence is proved, the equation $\ell=f(\ell)$ proves nothing.</p>`,
      R`<p>الخطأ في «محدودة إذن متقاربة»: $(-1)^n$ محدودة ومتباعدة. يلزم «رتيبة <em>و</em>محدودة».</p><p>«محدودة إذن متقاربة» خاطئ: تنقص الرتابة. وما دام التقارب غير مثبت، فالمعادلة $\ell=f(\ell)$ لا تثبت شيئا.</p>`));

  add('c13-m2',
    [L(R`Suis la méthode complète : bornes, monotonie, convergence, puis équation $\ell=f(\ell)$ avec $f(x)=\sqrt{x+6}$.`, R`Follow the full method: bounds, monotonicity, convergence, then the equation $\ell=f(\ell)$ with $f(x)=\sqrt{x+6}$.`, R`اتبع الطريقة كاملة: الحدود، الرتابة، التقارب، ثم المعادلة $\ell=f(\ell)$ مع $f(x)=\sqrt{x+6}$.`),
     L(R`Compare $u_1=\sqrt{10}$ à $u_0$ : cela donne le sens de variation, $f$ étant croissante.`, R`Compare $u_1=\sqrt{10}$ with $u_0$: since $f$ is increasing, this gives the monotonicity.`, R`قارن $u_1=\sqrt{10}$ بـ $u_0$: بما أن $f$ تزايدية فهذا يعطي منحى التغير.`)],
    [[L('minorer', 'bound below', 'التصغير'),
      L(R`$u_0=4\ge\sqrt9$, et le minorant se transmet : si $u_n\ge a$ avec $a^2=a+6$, alors $u_{n+1}\ge\sqrt{a+6}=a$.`, R`$u_0=4\ge\sqrt9$, and the bound propagates: if $u_n\ge a$ with $a^2=a+6$, then $u_{n+1}\ge\sqrt{a+6}=a$.`, R`$u_0=4\ge\sqrt9$، والحد ينتقل: إذا كان $u_n\ge a$ مع $a^2=a+6$ فإن $u_{n+1}\ge\sqrt{a+6}=a$.`),
      L(R`Pourquoi $u_n\ge0$ pour tout $n\ge1$ ?`, R`Why is $u_n\ge0$ for every $n\ge1$?`, R`لماذا $u_n\ge0$ لكل $n\ge1$؟`),
      L(R`C’est une racine carrée.`, R`It is a square root.`, R`لأنه جذر مربع.`)],
     [L('monotonie et limite', 'monotonicity and limit', 'الرتابة والنهاية'),
      L(R`$u_1=\sqrt{10}<4=u_0$ et $f$ croissante : la suite décroît (par récurrence). Décroissante et minorée, elle converge ; résous $\ell^2=\ell+6$, soit $(\ell+2)(\ell-3)=0$, et garde la solution positive.`, R`$u_1=\sqrt{10}<4=u_0$ and $f$ increasing: the sequence decreases (by induction). Decreasing and bounded below, it converges; solve $\ell^2=\ell+6$, i.e. $(\ell+2)(\ell-3)=0$, and keep the positive solution.`, R`$u_1=\sqrt{10}<4=u_0$ و$f$ تزايدية: المتتالية تتناقص (بالترجع). تناقصية ومصغورة إذن متقاربة؛ حل $\ell^2=\ell+6$، أي $(\ell+2)(\ell-3)=0$، واحتفظ بالحل الموجب.`)]],
    [L(R`Garder $-2$, alors que les termes sont positifs.`, R`Keeping $-2$, although the terms are positive.`, R`الاحتفاظ بـ $-2$ رغم أن الحدود موجبة.`),
     L(R`Croire qu’une suite décroissante diverge forcément.`, R`Believing a decreasing sequence must diverge.`, R`الاعتقاد أن كل متتالية تناقصية متباعدة.`)],
    L(R`<p><strong>Minorant.</strong> $u_0=4\ge3$ ; si $u_n\ge3$, alors $u_{n+1}\ge\sqrt9=3$.</p><p><strong>Monotonie.</strong> $f:x\mapsto\sqrt{x+6}$ est croissante et $u_1=\sqrt{10}<4=u_0$ : par récurrence $u_{n+1}\le u_n$.</p><p><strong>Limite.</strong> Décroissante et minorée, $(u_n)$ converge vers $\ell\ge3$ ; par continuité $\ell=\sqrt{\ell+6}$, soit $\ell^2-\ell-6=(\ell+2)(\ell-3)=0$. Donc $\ell=3$.</p>`,
      R`<p><strong>Lower bound.</strong> $u_0=4\ge3$; if $u_n\ge3$, then $u_{n+1}\ge\sqrt9=3$.</p><p><strong>Monotonicity.</strong> $f:x\mapsto\sqrt{x+6}$ is increasing and $u_1=\sqrt{10}<4=u_0$: by induction $u_{n+1}\le u_n$.</p><p><strong>Limit.</strong> Decreasing and bounded below, $(u_n)$ converges to $\ell\ge3$; by continuity $\ell=\sqrt{\ell+6}$, i.e. $\ell^2-\ell-6=(\ell+2)(\ell-3)=0$. So $\ell=3$.</p>`,
      R`<p><strong>المصغور.</strong> $u_0=4\ge3$؛ إذا كان $u_n\ge3$ فإن $u_{n+1}\ge\sqrt9=3$.</p><p><strong>الرتابة.</strong> $f:x\mapsto\sqrt{x+6}$ تزايدية و$u_1=\sqrt{10}<4=u_0$: بالترجع $u_{n+1}\le u_n$.</p><p><strong>النهاية.</strong> تناقصية ومصغورة، إذن $(u_n)$ تتقارب نحو $\ell\ge3$؛ بالاتصال $\ell=\sqrt{\ell+6}$، أي $\ell^2-\ell-6=(\ell+2)(\ell-3)=0$. إذن $\ell=3$.</p>`));
})(window.SUITES);
