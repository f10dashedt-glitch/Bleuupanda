/* Les suites · tutor help, concepts c5–c6 (arithmetic/geometric sequences, auxiliary sequence). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── c5 · arithmetic and geometric sequences ───── */
  add('c5-u1',
    [L(R`Calcule les premiers termes : $u_0$, $u_1$, $u_2$, $u_3$. Que fait le signe à chaque étape ?`,
       R`Compute the first terms: $u_0$, $u_1$, $u_2$, $u_3$. What does the sign do at each step?`,
       R`احسب الحدود الأولى: $u_0$ و$u_1$ و$u_2$ و$u_3$. ماذا تفعل الإشارة في كل خطوة؟`),
     L(R`Une raison négative ne dit rien du sens de variation ; $|q|>1$ non plus : ces deux informations décrivent le signe et la taille des termes.`,
       R`A negative ratio says nothing about monotonicity; nor does $|q|>1$: these describe the sign and size of the terms.`,
       R`الأساس السالب لا يحدد منحى التغير، وكذلك $|q|>1$: هاتان المعلومتان تصفان إشارة الحدود وحجمها.`)],
    [[L('écrire les termes', 'write the terms', 'كتابة الحدود'),
      L(R`$(u_n)$ est géométrique de raison $-2$ et $u_0=1$, donc $u_n=(-2)^n$ : $1,\,-2,\,4,\,-8,\dots$`, R`$(u_n)$ is geometric with ratio $-2$ and $u_0=1$, so $u_n=(-2)^n$: $1,\,-2,\,4,\,-8,\dots$`, R`$(u_n)$ هندسية أساسها $-2$ و$u_0=1$، إذن $u_n=(-2)^n$: $1,\,-2,\,4,\,-8,\dots$`),
      L(R`Compare $u_1$ à $u_0$, puis $u_2$ à $u_1$.`, R`Compare $u_1$ with $u_0$, then $u_2$ with $u_1$.`, R`قارن $u_1$ بـ $u_0$ ثم $u_2$ بـ $u_1$.`),
      L(R`$u_1< u_0$ (elle descend) puis $u_2>u_1$ (elle monte).`, R`$u_1< u_0$ (it goes down) then $u_2>u_1$ (it goes up).`, R`$u_1< u_0$ (تنزل) ثم $u_2>u_1$ (تصعد).`)],
     [L('ne pas confondre $|u_n|$ et $u_n$', 'don’t confuse $|u_n|$ with $u_n$', 'عدم الخلط بين $|u_n|$ و$u_n$'),
      L(R`$|u_n|=2^n$ augmente, mais c’est le sens de variation de $u_n$ lui-même qui est demandé. Conclus.`, R`$|u_n|=2^n$ increases, but it is the monotonicity of $u_n$ itself that is asked. Conclude.`, R`$|u_n|=2^n$ يتزايد، لكن المطلوب هو منحى تغير $u_n$ نفسه. استنتج.`)]],
    [L(R`Déduire le sens de variation du signe de la raison ou de $|q|$.`, R`Deducing monotonicity from the sign of the ratio or from $|q|$.`, R`استنتاج منحى التغير من إشارة الأساس أو من $|q|$.`)],
    L(R`<p>$u_n=(-2)^n$ : $1,-2,4,-8,\dots$</p><p>$u_1=-2< u_0=1$ : elle n’est pas croissante ; $u_2=4>u_1$ : elle n’est pas décroissante.</p><p>Non : son signe alterne, elle n’est ni croissante ni décroissante.</p>`,
      R`<p>$u_n=(-2)^n$: $1,-2,4,-8,\dots$</p><p>$u_1=-2< u_0=1$: it is not increasing; $u_2=4>u_1$: it is not decreasing.</p><p>No: its sign alternates, it is neither increasing nor decreasing.</p>`,
      R`<p>$u_n=(-2)^n$: $1,-2,4,-8,\dots$</p><p>$u_1=-2< u_0=1$: ليست تزايدية؛ $u_2=4>u_1$: وليست تناقصية.</p><p>لا: إشارتها تتناوب، فهي ليست تزايدية ولا تناقصية.</p>`));

  add('c5-a2',
    [L(R`Somme de termes consécutifs d’une suite géométrique : premier terme $\times\dfrac{1-q^{N}}{1-q}$, où $N$ est le nombre de termes.`,
       R`Sum of consecutive terms of a geometric sequence: first term $\times\dfrac{1-q^{N}}{1-q}$, where $N$ is the number of terms.`,
       R`مجموع حدود متتابعة لمتتالية هندسية: الحد الأول $\times\dfrac{1-q^{N}}{1-q}$، حيث $N$ عدد الحدود.`),
     L(R`Compte les termes de $u_1$ à $u_6$ avant d’écrire l’exposant.`, R`Count the terms from $u_1$ to $u_6$ before writing the exponent.`, R`عُدّ الحدود من $u_1$ إلى $u_6$ قبل كتابة الأس.`)],
    [[L('nombre de termes', 'number of terms', 'عدد الحدود'),
      L(R`De $u_1$ à $u_6$ : $6-1+1=6$ termes. L’exposant de la formule est donc $6$.`, R`From $u_1$ to $u_6$: $6-1+1=6$ terms. So the exponent in the formula is $6$.`, R`من $u_1$ إلى $u_6$: $6-1+1=6$ حدود. إذن الأس في الصيغة هو $6$.`),
      L(R`Que vaut $2^6$ ?`, R`What is $2^6$?`, R`ما قيمة $2^6$؟`),
      L(R`$2^6=64$.`, R`$2^6=64$.`, R`$2^6=64$.`)],
     [L('appliquer la formule', 'apply the formula', 'تطبيق الصيغة'),
      L(R`$S=3\times\dfrac{1-64}{1-2}$. Il reste à simplifier, puis à contrôler en additionnant $3+6+12+\dots$`, R`$S=3\times\dfrac{1-64}{1-2}$. Simplify, then check by adding $3+6+12+\dots$`, R`$S=3\times\dfrac{1-64}{1-2}$. يبقى التبسيط ثم التحقق بجمع $3+6+12+\dots$`)]],
    [L(R`Prendre l’exposant $7$ (le dernier indice $+1$) alors qu’on commence à $u_1$.`, R`Using exponent $7$ (last index $+1$) although the sum starts at $u_1$.`, R`أخذ الأس $7$ (الدليل الأخير $+1$) رغم أن المجموع يبدأ من $u_1$.`),
     L(R`Oublier le « $-1$ » : $3\times2^6$ n’est pas la somme.`, R`Forgetting the “$-1$”: $3\times2^6$ is not the sum.`, R`نسيان «$-1$»: $3\times2^6$ ليس المجموع.`)],
    L(R`<p>Il y a $6$ termes, de premier terme $u_1=3$ et de raison $q=2$ :</p><p>$$S=3\times\frac{1-2^6}{1-2}=3\times\frac{-63}{-1}=189.$$</p><p>Contrôle : $3+6+12+24+48+96=189$.</p>`,
      R`<p>There are $6$ terms, first term $u_1=3$, ratio $q=2$:</p><p>$$S=3\times\frac{1-2^6}{1-2}=3\times\frac{-63}{-1}=189.$$</p><p>Check: $3+6+12+24+48+96=189$.</p>`,
      R`<p>يوجد $6$ حدود، حدها الأول $u_1=3$ وأساسها $q=2$:</p><p>$$S=3\times\frac{1-2^6}{1-2}=3\times\frac{-63}{-1}=189.$$</p><p>تحقق: $3+6+12+24+48+96=189$.</p>`));

  add('c5-m2',
    [L(R`Ici la suite est géométrique de raison $\frac32$ mais de premier terme négatif. Le sens de variation dépend des deux.`,
       R`Here the sequence is geometric with ratio $\frac32$ but a negative first term. Monotonicity depends on both.`,
       R`المتتالية هنا هندسية أساسها $\frac32$ لكن حدها الأول سالب. منحى التغير يتعلق بالاثنين.`),
     L(R`Calcule $u_{n+1}-u_n$ en factorisant par $u_n$, puis étudie séparément la limite de $\left(\frac32\right)^n$.`, R`Compute $u_{n+1}-u_n$ by factoring out $u_n$, then study the limit of $\left(\frac32\right)^n$ separately.`, R`احسب $u_{n+1}-u_n$ بالتعميل بـ $u_n$، ثم ادرس نهاية $\left(\frac32\right)^n$ على حدة.`)],
    [[L('sens de variation', 'monotonicity', 'منحى التغير'),
      L(R`$u_{n+1}-u_n=u_n\left(\frac32-1\right)=\frac12u_n$.`, R`$u_{n+1}-u_n=u_n\left(\frac32-1\right)=\frac12u_n$.`, R`$u_{n+1}-u_n=u_n\left(\frac32-1\right)=\frac12u_n$.`),
      L(R`Quel est le signe de $u_n$ ?`, R`What is the sign of $u_n$?`, R`ما إشارة $u_n$؟`),
      L(R`Négatif : $-2<0$ et $\left(\frac32\right)^n>0$.`, R`Negative: $-2<0$ and $\left(\frac32\right)^n>0$.`, R`سالبة: $-2<0$ و$\left(\frac32\right)^n>0$.`)],
     [L('limite', 'limit', 'النهاية'),
      L(R`Comme $\frac32>1$, $\left(\frac32\right)^n\to+\infty$. Il reste à multiplier par $-2$ et à rassembler les deux conclusions.`, R`Since $\frac32>1$, $\left(\frac32\right)^n\to+\infty$. Now multiply by $-2$ and combine both conclusions.`, R`بما أن $\frac32>1$ فإن $\left(\frac32\right)^n\to+\infty$. يبقى الضرب في $-2$ وجمع الاستنتاجين.`)]],
    [L(R`Dire « $q>1$ donc croissante » sans regarder le signe du premier terme.`, R`Saying “$q>1$ so increasing” without looking at the sign of the first term.`, R`قول «$q>1$ إذن تزايدية» دون النظر إلى إشارة الحد الأول.`),
     L(R`Croire que $q^n\to0$ alors que $q>1$.`, R`Believing $q^n\to0$ although $q>1$.`, R`الاعتقاد أن $q^n\to0$ رغم أن $q>1$.`)],
    L(R`<p>$u_n=-2\left(\frac32\right)^n<0$ et $u_{n+1}-u_n=\frac12u_n<0$ : la suite est strictement décroissante.</p><p>$\frac32>1$ donc $\left(\frac32\right)^n\to+\infty$, et en multipliant par $-2<0$ : $u_n\to-\infty$.</p><p>Elle est décroissante et $u_n\to-\infty$.</p>`,
      R`<p>$u_n=-2\left(\frac32\right)^n<0$ and $u_{n+1}-u_n=\frac12u_n<0$: the sequence is strictly decreasing.</p><p>$\frac32>1$ so $\left(\frac32\right)^n\to+\infty$, and multiplying by $-2<0$: $u_n\to-\infty$.</p><p>It is decreasing and $u_n\to-\infty$.</p>`,
      R`<p>$u_n=-2\left(\frac32\right)^n<0$ و$u_{n+1}-u_n=\frac12u_n<0$: المتتالية تناقصية قطعا.</p><p>$\frac32>1$ إذن $\left(\frac32\right)^n\to+\infty$، وبالضرب في $-2<0$: $u_n\to-\infty$.</p><p>هي تناقصية و$u_n\to-\infty$.</p>`));

  /* ───── c6 · u(n+1) = a u(n) + b ───── */
  add('c6-u2',
    [L(R`Le point fixe est une solution de $\ell=\ell-4$. Essaie de résoudre cette équation.`, R`The fixed point is a solution of $\ell=\ell-4$. Try solving that equation.`, R`النقطة الصامدة حل للمعادلة $\ell=\ell-4$. حاول حلها.`),
     L(R`Si la méthode échoue, regarde la relation directement : on retire le même nombre à chaque étape. Quel type de suite est-ce ?`, R`If the method fails, look at the relation directly: the same number is subtracted at each step. What kind of sequence is that?`, R`إذا فشلت الطريقة فانظر إلى العلاقة مباشرة: نطرح نفس العدد في كل خطوة. ما نوع هذه المتتالية؟`)],
    [[L('chercher un point fixe', 'look for a fixed point', 'البحث عن نقطة صامدة'),
      L(R`$\ell=\ell-4\iff0=-4$ : impossible. Aucun réel n’est point fixe. La formule $\ell=\frac{b}{1-a}$ supposait $a\neq1$.`, R`$\ell=\ell-4\iff0=-4$: impossible. No real is a fixed point. The formula $\ell=\frac{b}{1-a}$ assumed $a\neq1$.`, R`$\ell=\ell-4\iff0=-4$: مستحيل. لا يوجد عدد حقيقي صامد. الصيغة $\ell=\frac{b}{1-a}$ تفترض $a\neq1$.`),
      L(R`Que valent $a$ et $b$ ici ?`, R`What are $a$ and $b$ here?`, R`ما قيمتا $a$ و$b$ هنا؟`),
      L(R`$a=1$ et $b=-4$.`, R`$a=1$ and $b=-4$.`, R`$a=1$ و$b=-4$.`)],
     [L('reconnaître la suite', 'recognise the sequence', 'التعرف على المتتالية'),
      L(R`$u_{n+1}-u_n$ est constant : il te reste à nommer la nature de la suite et sa raison.`, R`$u_{n+1}-u_n$ is constant: now name the type of sequence and its common difference.`, R`$u_{n+1}-u_n$ ثابت: يبقى تسمية نوع المتتالية وأساسها.`)]],
    [L(R`Appliquer $\ell=\frac{b}{1-a}$ avec $a=1$ (division par zéro).`, R`Applying $\ell=\frac{b}{1-a}$ with $a=1$ (division by zero).`, R`تطبيق $\ell=\frac{b}{1-a}$ مع $a=1$ (قسمة على صفر).`)],
    L(R`<p>Ici $a=1$ et $b=-4$ : l’équation $\ell=\ell-4$ n’a pas de solution, la méthode du point fixe ne s’applique pas.</p><p>On n’en a pas besoin : $u_{n+1}-u_n=-4$, la suite est arithmétique de raison $-4$ et $u_n=u_0-4n$.</p>`,
      R`<p>Here $a=1$ and $b=-4$: the equation $\ell=\ell-4$ has no solution, so the fixed-point method does not apply.</p><p>It isn’t needed: $u_{n+1}-u_n=-4$, the sequence is arithmetic with common difference $-4$ and $u_n=u_0-4n$.</p>`,
      R`<p>هنا $a=1$ و$b=-4$: المعادلة $\ell=\ell-4$ ليس لها حل، فطريقة النقطة الصامدة لا تطبق.</p><p>ولا نحتاجها: $u_{n+1}-u_n=-4$، المتتالية حسابية أساسها $-4$ و$u_n=u_0-4n$.</p>`));

  add('c6-u3',
    [L(R`Exprime $v_{n+1}$ à l’aide de $u_{n+1}$, puis remplace $u_{n+1}$ par $3u_n-4$.`, R`Express $v_{n+1}$ using $u_{n+1}$, then replace $u_{n+1}$ by $3u_n-4$.`, R`عبّر عن $v_{n+1}$ بدلالة $u_{n+1}$ ثم عوّض $u_{n+1}$ بـ $3u_n-4$.`),
     L(R`Le but est de faire apparaître $u_n-2$, c’est-à-dire $v_n$, par une factorisation.`, R`The goal is to make $u_n-2$, i.e. $v_n$, appear by factoring.`, R`الهدف إظهار $u_n-2$، أي $v_n$، بالتعميل.`)],
    [[L('remplacer', 'substitute', 'التعويض'),
      L(R`$v_{n+1}=u_{n+1}-2=3u_n-4-2=3u_n-6$.`, R`$v_{n+1}=u_{n+1}-2=3u_n-4-2=3u_n-6$.`, R`$v_{n+1}=u_{n+1}-2=3u_n-4-2=3u_n-6$.`),
      L(R`Factorise $3u_n-6$.`, R`Factor $3u_n-6$.`, R`عمّل $3u_n-6$.`),
      L(R`$3u_n-6=3(u_n-2)=3v_n$.`, R`$3u_n-6=3(u_n-2)=3v_n$.`, R`$3u_n-6=3(u_n-2)=3v_n$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Tu as une relation $v_{n+1}=q\,v_n$ : il reste à dire de quelle nature est $(v_n)$ et quelle est sa raison. (Remarque : $2$ est bien le point fixe, $\ell=3\ell-4$.)`, R`You have a relation $v_{n+1}=q\,v_n$: state what kind of sequence $(v_n)$ is and its ratio. (Note: $2$ is indeed the fixed point, $\ell=3\ell-4$.)`, R`لديك علاقة $v_{n+1}=q\,v_n$: يبقى تحديد نوع $(v_n)$ وأساسها. (ملاحظة: $2$ هي فعلا النقطة الصامدة، $\ell=3\ell-4$.)`)]],
    [L(R`Prendre la constante $b=-4$ pour raison.`, R`Taking the constant $b=-4$ as the ratio.`, R`أخذ الثابت $b=-4$ أساسا.`)],
    L(R`<p>$v_{n+1}=u_{n+1}-2=3u_n-6=3(u_n-2)=3v_n$ pour tout $n$.</p><p>Donc $(v_n)$ est géométrique de raison $3$. (Le $2$ choisi est le point fixe : $\ell=3\ell-4\iff\ell=2$.)</p>`,
      R`<p>$v_{n+1}=u_{n+1}-2=3u_n-6=3(u_n-2)=3v_n$ for every $n$.</p><p>So $(v_n)$ is geometric with ratio $3$. (The $2$ used is the fixed point: $\ell=3\ell-4\iff\ell=2$.)</p>`,
      R`<p>$v_{n+1}=u_{n+1}-2=3u_n-6=3(u_n-2)=3v_n$ لكل $n$.</p><p>إذن $(v_n)$ هندسية أساسها $3$. (العدد $2$ المختار هو النقطة الصامدة: $\ell=3\ell-4\iff\ell=2$.)</p>`));

  add('c6-a2',
    [L(R`Deux méthodes possibles : calculer les termes un par un jusqu’à $u_5$, ou trouver la forme explicite avec le point fixe.`, R`Two possible methods: compute terms one by one up to $u_5$, or find the explicit form with the fixed point.`, R`طريقتان ممكنتان: حساب الحدود واحدا واحدا حتى $u_5$، أو إيجاد الصيغة الصريحة بالنقطة الصامدة.`),
     L(R`Point fixe : $\ell=-2\ell+3$. Puis $v_n=u_n-\ell$ est géométrique de raison $-2$. Attention au signe de $v_0$.`, R`Fixed point: $\ell=-2\ell+3$. Then $v_n=u_n-\ell$ is geometric with ratio $-2$. Watch the sign of $v_0$.`, R`النقطة الصامدة: $\ell=-2\ell+3$. ثم $v_n=u_n-\ell$ هندسية أساسها $-2$. انتبه إلى إشارة $v_0$.`)],
    [[L('le point fixe', 'the fixed point', 'النقطة الصامدة'),
      L(R`$\ell=-2\ell+3\iff3\ell=3\iff\ell=1$.`, R`$\ell=-2\ell+3\iff3\ell=3\iff\ell=1$.`, R`$\ell=-2\ell+3\iff3\ell=3\iff\ell=1$.`),
      L(R`Que vaut $v_0=u_0-\ell$ ?`, R`What is $v_0=u_0-\ell$?`, R`ما قيمة $v_0=u_0-\ell$؟`),
      L(R`$v_0=0-1=-1$.`, R`$v_0=0-1=-1$.`, R`$v_0=0-1=-1$.`)],
     [L('forme explicite', 'explicit form', 'الصيغة الصريحة'),
      L(R`$v_n=-(-2)^n$, donc $u_n=1-(-2)^n$. Il reste à calculer $(-2)^5$ (attention au signe) puis $u_5$. Contrôle conseillé : itérer $0,3,-3,9,\dots$`, R`$v_n=-(-2)^n$, so $u_n=1-(-2)^n$. Now compute $(-2)^5$ (mind the sign), then $u_5$. Suggested check: iterate $0,3,-3,9,\dots$`, R`$v_n=-(-2)^n$، إذن $u_n=1-(-2)^n$. يبقى حساب $(-2)^5$ (انتبه للإشارة) ثم $u_5$. تحقق مقترح: التكرار $0,3,-3,9,\dots$`)]],
    [L(R`Oublier le signe de $v_0$, ou se tromper sur le signe de $(-2)^5$.`, R`Forgetting the sign of $v_0$, or getting the sign of $(-2)^5$ wrong.`, R`نسيان إشارة $v_0$ أو الخطأ في إشارة $(-2)^5$.`)],
    L(R`<p>$\ell=\dfrac{3}{1-(-2)}=1$, $v_0=u_0-1=-1$, donc $v_n=-(-2)^n$ et $u_n=1-(-2)^n$.</p><p>$u_5=1-(-32)=33$.</p><p>Contrôle par itération : $0,\ 3,\ -3,\ 9,\ -15,\ 33$.</p>`,
      R`<p>$\ell=\dfrac{3}{1-(-2)}=1$, $v_0=u_0-1=-1$, so $v_n=-(-2)^n$ and $u_n=1-(-2)^n$.</p><p>$u_5=1-(-32)=33$.</p><p>Check by iterating: $0,\ 3,\ -3,\ 9,\ -15,\ 33$.</p>`,
      R`<p>$\ell=\dfrac{3}{1-(-2)}=1$، $v_0=u_0-1=-1$، إذن $v_n=-(-2)^n$ و$u_n=1-(-2)^n$.</p><p>$u_5=1-(-32)=33$.</p><p>تحقق بالتكرار: $0,\ 3,\ -3,\ 9,\ -15,\ 33$.</p>`));

  add('c6-m1',
    [L(R`Commence par la forme explicite de $u_k$ (point fixe et suite auxiliaire), puis somme terme à terme.`, R`Start with the explicit form of $u_k$ (fixed point and auxiliary sequence), then sum term by term.`, R`ابدأ بالصيغة الصريحة لـ $u_k$ (النقطة الصامدة والمتتالية المساعدة) ثم اجمع حدا حدا.`),
     L(R`$S_n$ contient $n+1$ termes : une partie constante répétée $n+1$ fois, et une somme géométrique.`, R`$S_n$ has $n+1$ terms: a constant part repeated $n+1$ times, and a geometric sum.`, R`$S_n$ يحتوي على $n+1$ حدا: جزء ثابت مكرر $n+1$ مرة ومجموع هندسي.`),
     L(R`Teste ta formule finale en $n=0$ : elle doit donner $S_0=u_0=2$.`, R`Test your final formula at $n=0$: it must give $S_0=u_0=2$.`, R`اختبر صيغتك النهائية عند $n=0$: يجب أن تعطي $S_0=u_0=2$.`)],
    [[L('forme explicite', 'explicit form', 'الصيغة الصريحة'),
      L(R`$\ell=\frac23\ell+1\iff\ell=3$ ; $v_0=2-3=-1$ ; donc $u_k=3-\left(\frac23\right)^k$.`, R`$\ell=\frac23\ell+1\iff\ell=3$; $v_0=2-3=-1$; so $u_k=3-\left(\frac23\right)^k$.`, R`$\ell=\frac23\ell+1\iff\ell=3$؛ $v_0=2-3=-1$؛ إذن $u_k=3-\left(\frac23\right)^k$.`),
      L(R`Vérifie en $k=0$ et $k=1$.`, R`Check at $k=0$ and $k=1$.`, R`تحقق عند $k=0$ و$k=1$.`),
      L(R`$u_0=3-1=2$ et $u_1=3-\frac23=\frac73=\frac23\times2+1$.`, R`$u_0=3-1=2$ and $u_1=3-\frac23=\frac73=\frac23\times2+1$.`, R`$u_0=3-1=2$ و$u_1=3-\frac23=\frac73=\frac23\times2+1$.`)],
     [L('séparer la somme', 'split the sum', 'تفكيك المجموع'),
      L(R`$S_n=\displaystyle\sum_{k=0}^{n}3-\sum_{k=0}^{n}\left(\frac23\right)^k=3(n+1)-\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}$.`, R`$S_n=\displaystyle\sum_{k=0}^{n}3-\sum_{k=0}^{n}\left(\frac23\right)^k=3(n+1)-\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}$.`, R`$S_n=\displaystyle\sum_{k=0}^{n}3-\sum_{k=0}^{n}\left(\frac23\right)^k=3(n+1)-\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}$.`),
      L(R`Que vaut $\dfrac{1}{1-\frac23}$ ?`, R`What is $\dfrac{1}{1-\frac23}$?`, R`ما قيمة $\dfrac{1}{1-\frac23}$؟`),
      L(R`$3$.`, R`$3$.`, R`$3$.`)],
     [L('simplifier', 'simplify', 'التبسيط'),
      L(R`Développe $3(n+1)-3\left(1-\left(\frac23\right)^{n+1}\right)$ et regroupe. N’oublie pas le test en $n=0$.`, R`Expand $3(n+1)-3\left(1-\left(\frac23\right)^{n+1}\right)$ and collect terms. Don’t forget the test at $n=0$.`, R`انشر $3(n+1)-3\left(1-\left(\frac23\right)^{n+1}\right)$ واجمع. لا تنس الاختبار عند $n=0$.`)]],
    [L(R`Oublier le facteur $\frac{1}{1-q}=3$ de la somme géométrique.`, R`Forgetting the factor $\frac{1}{1-q}=3$ of the geometric sum.`, R`نسيان العامل $\frac{1}{1-q}=3$ في المجموع الهندسي.`),
     L(R`Compter $n$ termes au lieu de $n+1$.`, R`Counting $n$ terms instead of $n+1$.`, R`عدّ $n$ حدا بدل $n+1$.`)],
    L(R`<p>Point fixe $\ell=3$, $v_0=-1$ : $u_k=3-\left(\frac23\right)^k$.</p><p>$$S_n=\sum_{k=0}^{n}u_k=3(n+1)-\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}=3(n+1)-3+3\left(\frac23\right)^{n+1}=3n+3\left(\frac23\right)^{n+1}.$$</p><p>Contrôle : $S_0=0+3\times\frac23=2=u_0$ et $S_1=3+3\times\frac49=\frac{13}{3}=2+\frac73$.</p>`,
      R`<p>Fixed point $\ell=3$, $v_0=-1$: $u_k=3-\left(\frac23\right)^k$.</p><p>$$S_n=\sum_{k=0}^{n}u_k=3(n+1)-\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}=3(n+1)-3+3\left(\frac23\right)^{n+1}=3n+3\left(\frac23\right)^{n+1}.$$</p><p>Check: $S_0=0+3\times\frac23=2=u_0$ and $S_1=3+3\times\frac49=\frac{13}{3}=2+\frac73$.</p>`,
      R`<p>النقطة الصامدة $\ell=3$ و$v_0=-1$: $u_k=3-\left(\frac23\right)^k$.</p><p>$$S_n=\sum_{k=0}^{n}u_k=3(n+1)-\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}=3(n+1)-3+3\left(\frac23\right)^{n+1}=3n+3\left(\frac23\right)^{n+1}.$$</p><p>تحقق: $S_0=0+3\times\frac23=2=u_0$ و$S_1=3+3\times\frac49=\frac{13}{3}=2+\frac73$.</p>`));

  add('c6-m2',
    [L(R`Une suite constante vérifie $u_{n+1}=u_n$ dès le départ. Que doit alors vérifier $u_0$ ?`, R`A constant sequence satisfies $u_{n+1}=u_n$ from the start. What must $u_0$ satisfy then?`, R`المتتالية الثابتة تحقق $u_{n+1}=u_n$ منذ البداية. ماذا يجب أن يحقق $u_0$ إذن؟`),
     L(R`C’est exactement l’équation du point fixe : $\ell=\frac12\ell+3$.`, R`That is exactly the fixed-point equation: $\ell=\frac12\ell+3$.`, R`هذه بالضبط معادلة النقطة الصامدة: $\ell=\frac12\ell+3$.`)],
    [[L('traduire « constante »', 'translate “constant”', 'ترجمة «ثابتة»'),
      L(R`Si $u_1=u_0$, alors par récurrence tous les termes sont égaux. Il faut donc $u_0=\frac12u_0+3$.`, R`If $u_1=u_0$, then by induction all terms are equal. So we need $u_0=\frac12u_0+3$.`, R`إذا كان $u_1=u_0$ فبالترجع كل الحدود متساوية. إذن يلزم $u_0=\frac12u_0+3$.`),
      L(R`Pourquoi $u_0=3$ ne convient-il pas ?`, R`Why doesn’t $u_0=3$ work?`, R`لماذا لا يصلح $u_0=3$؟`),
      L(R`$u_1=\frac32+3=\frac92\neq3$.`, R`$u_1=\frac32+3=\frac92\neq3$.`, R`$u_1=\frac32+3=\frac92\neq3$.`)],
     [L('résoudre', 'solve', 'الحل'),
      L(R`Résous $\frac12u_0=3$ : on divise par $1-a=\frac12$, on ne multiplie pas par $a$.`, R`Solve $\frac12u_0=3$: divide by $1-a=\frac12$, don’t multiply by $a$.`, R`حل $\frac12u_0=3$: نقسم على $1-a=\frac12$ ولا نضرب في $a$.`)]],
    [L(R`Confondre $\frac{b}{1-a}$ avec $a\,b$.`, R`Confusing $\frac{b}{1-a}$ with $a\,b$.`, R`الخلط بين $\frac{b}{1-a}$ و$a\,b$.`)],
    L(R`<p>La suite est constante si et seulement si $u_0$ est le point fixe : $u_0=\frac12u_0+3\iff\frac12u_0=3\iff u_0=6$.</p><p>Contrôle : $u_1=3+3=6$. (Plus généralement $u_n=6+\left(\frac12\right)^n(u_0-6)$, constante seulement si $u_0=6$.)</p>`,
      R`<p>The sequence is constant if and only if $u_0$ is the fixed point: $u_0=\frac12u_0+3\iff\frac12u_0=3\iff u_0=6$.</p><p>Check: $u_1=3+3=6$. (More generally $u_n=6+\left(\frac12\right)^n(u_0-6)$, constant only if $u_0=6$.)</p>`,
      R`<p>المتتالية ثابتة إذا وفقط إذا كان $u_0$ هو النقطة الصامدة: $u_0=\frac12u_0+3\iff\frac12u_0=3\iff u_0=6$.</p><p>تحقق: $u_1=3+3=6$. (وعموما $u_n=6+\left(\frac12\right)^n(u_0-6)$، ثابتة فقط إذا كان $u_0=6$.)</p>`));
})(window.SUITES);
