/* Integrated challenge, flashcards and active-recall items for concepts 1–6. Pre-authored. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  const same = (s) => L(s, s, s);

  /* ───────── Défi intégré · Partie 1 ───────── */
  S.challenges = [
    {
      id: 'ch1',
      requires: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
      title: L('Défi intégré · Partie 1', 'Integrated challenge · Part 1', 'تحد شامل · الجزء 1'),
      intro: L(
        R`<p>On considère la suite $(u_n)$ définie par $u_0=0$ et, pour tout $n\in\mathbb{N}$, $u_{n+1}=\dfrac{2}{3}u_n+2$.</p><p>Chaque question s’appuie sur la précédente. Garde une feuille de brouillon : les réponses demandent un vrai calcul.</p>`,
        R`<p>Consider the sequence $(u_n)$ defined by $u_0=0$ and, for every $n\in\mathbb{N}$, $u_{n+1}=\dfrac{2}{3}u_n+2$.</p><p>Each question builds on the previous one. Keep scrap paper handy: the answers need real computation.</p>`,
        R`<p>نعتبر المتتالية $(u_n)$ المعرفة بـ $u_0=0$ ولكل $n\in\mathbb{N}$: $u_{n+1}=\dfrac{2}{3}u_n+2$.</p><p>كل سؤال يعتمد على السؤال الذي قبله. احتفظ بورقة مسودة: الأجوبة تتطلب حسابا فعليا.</p>`
      ),
      questions: [
        {
          id: 'ch1-q1', concept: 'c4', difficulty: 3,
          skill: L('Encadrer par récurrence', 'Bounding by induction', 'التأطير بالترجع'),
          stem: L(R`On veut prouver $0\le u_n<6$ pour tout $n$. Quelle hérédité est correcte ?`, R`We want to prove $0\le u_n<6$ for every $n$. Which inductive step is correct?`, R`نريد البرهان على أن $0\le u_n<6$ لكل $n$. أي مرحلة توريث صحيحة؟`),
          options: [
            ok(L(R`Si $0\le u_n<6$, alors $0\le\frac{2}{3}u_n<4$, donc $2\le u_{n+1}<6$.`, R`If $0\le u_n<6$, then $0\le\frac{2}{3}u_n<4$, so $2\le u_{n+1}<6$.`, R`إذا كان $0\le u_n<6$ فإن $0\le\frac{2}{3}u_n<4$، إذن $2\le u_{n+1}<6$.`)),
            no(L(R`Si $u_n<6$, alors $u_{n+1}<\frac{2}{3}\times 6=4<6$.`, R`If $u_n<6$, then $u_{n+1}<\frac{2}{3}\times 6=4<6$.`, R`إذا كان $u_n<6$ فإن $u_{n+1}<\frac{2}{3}\times 6=4<6$.`), L(R`Le « $+2$ » a disparu : $u_{n+1}<\frac{2}{3}\times 6+2=6$.`, R`The “$+2$” vanished: $u_{n+1}<\frac{2}{3}\times 6+2=6$.`, R`اختفى «$+2$»: $u_{n+1}<\frac{2}{3}\times 6+2=6$.`), 'algebra'),
            no(L(R`La suite est croissante, donc $u_{n+1}\ge u_n\ge 0$ et $u_{n+1}<6$.`, R`The sequence is increasing, so $u_{n+1}\ge u_n\ge 0$ and $u_{n+1}<6$.`, R`المتتالية تزايدية، إذن $u_{n+1}\ge u_n\ge 0$ و$u_{n+1}<6$.`), L(R`La croissance n’est pas encore prouvée (elle utilisera justement $u_n<6$), et elle ne donne de toute façon pas $u_{n+1}<6$.`, R`Monotonicity isn’t proved yet (its proof will use $u_n<6$), and it wouldn’t give $u_{n+1}<6$ anyway.`, R`التزايد لم يبرهن بعد (وبرهانه سيستعمل $u_n<6$)، ولن يعطي $u_{n+1}<6$ على أي حال.`), 'induction-logic'),
            no(L(R`$u_0=0$, $u_1=2$, $u_2=\frac{10}{3}$ sont dans $[0,6[$, donc c’est vrai pour tout $n$.`, R`$u_0=0$, $u_1=2$, $u_2=\frac{10}{3}$ lie in $[0,6[$, so it holds for every $n$.`, R`$u_0=0$ و$u_1=2$ و$u_2=\frac{10}{3}$ تنتمي إلى $[0,6[$، إذن الخاصية صحيحة لكل $n$.`), L(R`Trois vérifications ne remplacent pas l’hérédité.`, R`Three checks don’t replace the inductive step.`, R`ثلاث تحققات لا تعوض مرحلة التوريث.`), 'few-terms')
          ],
          answer: 0,
          explanation: L(R`Initialisation : $u_0=0\in[0,6[$. Hérédité : $0\le u_n<6\Rightarrow 0\le\frac{2}{3}u_n<4\Rightarrow 2\le u_{n+1}<6$. Donc $0\le u_n<6$ pour tout $n$.`, R`Base case: $u_0=0\in[0,6[$. Inductive step: $0\le u_n<6\Rightarrow 0\le\frac{2}{3}u_n<4\Rightarrow 2\le u_{n+1}<6$. So $0\le u_n<6$ for every $n$.`, R`التحقق: $u_0=0\in[0,6[$. التوريث: $0\le u_n<6\Rightarrow 0\le\frac{2}{3}u_n<4\Rightarrow 2\le u_{n+1}<6$. إذن $0\le u_n<6$ لكل $n$.`)
        },
        {
          id: 'ch1-q2', concept: 'c3', difficulty: 3,
          skill: L('Monotonie avec la différence', 'Monotonicity via the difference', 'الرتابة بواسطة الفرق'),
          stem: L(R`Quel est le sens de variation de $(u_n)$, et pourquoi ?`, R`What is the monotonicity of $(u_n)$, and why?`, R`ما هو منحى تغير $(u_n)$ ولماذا؟`),
          options: [
            ok(L(R`Strictement croissante : $u_{n+1}-u_n=\dfrac{6-u_n}{3}>0$ car $u_n<6$.`, R`Strictly increasing: $u_{n+1}-u_n=\dfrac{6-u_n}{3}>0$ since $u_n<6$.`, R`تزايدية قطعا: $u_{n+1}-u_n=\dfrac{6-u_n}{3}>0$ لأن $u_n<6$.`)),
            no(L(R`Décroissante, car le coefficient $\frac{2}{3}$ est inférieur à $1$.`, R`Decreasing, because the coefficient $\frac{2}{3}$ is less than $1$.`, R`تناقصية، لأن المعامل $\frac{2}{3}$ أصغر من $1$.`), L(R`Le coefficient $a<1$ ne donne pas le sens : il faut le signe de $u_{n+1}-u_n$, qui dépend de la position de $u_n$ par rapport à $6$.`, R`A coefficient $a<1$ doesn’t settle the direction: you need the sign of $u_{n+1}-u_n$, which depends on where $u_n$ sits relative to $6$.`, R`المعامل $a<1$ لا يحدد المنحى: نحتاج إشارة $u_{n+1}-u_n$ التي تتعلق بموقع $u_n$ بالنسبة لـ $6$.`), 'variation-q'),
            no(L(R`Croissante, car $u_1=2>u_0=0$.`, R`Increasing, because $u_1=2>u_0=0$.`, R`تزايدية لأن $u_1=2>u_0=0$.`), L(R`Une seule comparaison ne prouve rien pour tout $n$.`, R`One comparison proves nothing for every $n$.`, R`مقارنة واحدة لا تبرهن على شيء لكل $n$.`), 'few-terms'),
            no(L(R`Strictement croissante : $u_{n+1}-u_n=\dfrac{u_n-6}{3}>0$.`, R`Strictly increasing: $u_{n+1}-u_n=\dfrac{u_n-6}{3}>0$.`, R`تزايدية قطعا: $u_{n+1}-u_n=\dfrac{u_n-6}{3}>0$.`), L(R`Erreur de signe : $\frac{2}{3}u_n+2-u_n=2-\frac{u_n}{3}=\frac{6-u_n}{3}$. Et $\frac{u_n-6}{3}$ serait négatif.`, R`Sign error: $\frac{2}{3}u_n+2-u_n=2-\frac{u_n}{3}=\frac{6-u_n}{3}$. And $\frac{u_n-6}{3}$ would be negative.`, R`خطأ في الإشارة: $\frac{2}{3}u_n+2-u_n=2-\frac{u_n}{3}=\frac{6-u_n}{3}$. و$\frac{u_n-6}{3}$ سيكون سالبا.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$u_{n+1}-u_n=2-\frac{1}{3}u_n=\frac{6-u_n}{3}$, strictement positif grâce à $u_n<6$ (question 1).`, R`$u_{n+1}-u_n=2-\frac{1}{3}u_n=\frac{6-u_n}{3}$, strictly positive thanks to $u_n<6$ (question 1).`, R`$u_{n+1}-u_n=2-\frac{1}{3}u_n=\frac{6-u_n}{3}$، موجب قطعا بفضل $u_n<6$ (السؤال 1).`)
        },
        {
          id: 'ch1-q3', concept: 'c6', difficulty: 3,
          skill: L('Forme explicite par suite auxiliaire', 'Explicit form via an auxiliary sequence', 'الصيغة الصريحة بواسطة متتالية مساعدة'),
          stem: L(R`Quelle est l’expression explicite de $u_n$ ?`, R`What is the explicit expression of $u_n$?`, R`ما هو التعبير الصريح لـ $u_n$؟`),
          options: [
            ok(same(R`$u_n=6-6\left(\dfrac{2}{3}\right)^n$`)),
            no(same(R`$u_n=6+6\left(\dfrac{2}{3}\right)^n$`), L(R`$v_0=u_0-\ell=0-6=-6$ : le signe est négatif. Ici $u_0$ vaudrait $12$.`, R`$v_0=u_0-\ell=0-6=-6$: the sign is negative. This gives $u_0=12$.`, R`$v_0=u_0-\ell=0-6=-6$: الإشارة سالبة. هنا نحصل على $u_0=12$.`), 'aux-initial'),
            no(same(R`$u_n=6\left(\dfrac{2}{3}\right)^n$`), L(R`C’est $v_n$ au signe près, pas $u_n$ : il faut rajouter $\ell=6$. Ici $u_0$ vaudrait $6$.`, R`That is $v_n$ up to sign, not $u_n$: add back $\ell=6$. This gives $u_0=6$.`, R`هذا هو $v_n$ بإشارة مختلفة وليس $u_n$: يجب إضافة $\ell=6$. هنا نحصل على $u_0=6$.`), 'aux-initial'),
            no(same(R`$u_n=6-\left(\dfrac{2}{3}\right)^n$`), L(R`Le coefficient est $v_0=-6$, pas $-1$. Ici $u_0$ vaudrait $5$.`, R`The coefficient is $v_0=-6$, not $-1$. This gives $u_0=5$.`, R`المعامل هو $v_0=-6$ وليس $-1$. هنا نحصل على $u_0=5$.`), 'aux-initial')
          ],
          answer: 0,
          explanation: L(R`$\ell=\dfrac{2}{1-\frac{2}{3}}=6$, $v_n=u_n-6$ est géométrique de raison $\frac{2}{3}$ et $v_0=-6$. Donc $u_n=6-6\left(\frac{2}{3}\right)^n$.`, R`$\ell=\dfrac{2}{1-\frac{2}{3}}=6$, $v_n=u_n-6$ is geometric with ratio $\frac{2}{3}$ and $v_0=-6$. So $u_n=6-6\left(\frac{2}{3}\right)^n$.`, R`$\ell=\dfrac{2}{1-\frac{2}{3}}=6$، و$v_n=u_n-6$ هندسية أساسها $\frac{2}{3}$ و$v_0=-6$. إذن $u_n=6-6\left(\frac{2}{3}\right)^n$.`)
        },
        {
          id: 'ch1-q4', concept: 'c5', difficulty: 3,
          skill: L('Somme de termes', 'Sum of terms', 'مجموع حدود'),
          stem: L(R`Que vaut $S_n=u_0+u_1+\dots+u_n$ ?`, R`What is $S_n=u_0+u_1+\dots+u_n$?`, R`ما قيمة $S_n=u_0+u_1+\dots+u_n$؟`),
          options: [
            ok(same(R`$S_n=6n-12+18\left(\dfrac{2}{3}\right)^{n+1}$`)),
            no(same(R`$S_n=6(n+1)-18\left(\dfrac{2}{3}\right)^{n+1}$`), L(R`Pour $n=0$ on obtient $-6$, alors que $S_0=u_0=0$.`, R`For $n=0$ this gives $-6$, but $S_0=u_0=0$.`, R`من أجل $n=0$ نحصل على $-6$، بينما $S_0=u_0=0$.`), 'sum-formula'),
            no(same(R`$S_n=6n-12+18\left(\dfrac{2}{3}\right)^{n}$`), L(R`Pour $n=0$ on obtient $6\ne 0$ : la somme géométrique de $k=0$ à $n$ compte $n+1$ termes, d’où l’exposant $n+1$.`, R`For $n=0$ this gives $6\ne 0$: the geometric sum from $k=0$ to $n$ has $n+1$ terms, hence the exponent $n+1$.`, R`من أجل $n=0$ نحصل على $6\ne 0$: المجموع الهندسي من $k=0$ إلى $n$ يضم $n+1$ حدا، ومن هنا الأس $n+1$.`), 'count-terms'),
            no(same(R`$S_n=6(n+1)-6\left(1-\left(\dfrac{2}{3}\right)^{n+1}\right)$`), L(R`Pour $n=0$ on obtient $4\ne 0$ : on a oublié de diviser par $1-\frac{2}{3}=\frac{1}{3}$.`, R`For $n=0$ this gives $4\ne 0$: the division by $1-\frac{2}{3}=\frac{1}{3}$ was forgotten.`, R`من أجل $n=0$ نحصل على $4\ne 0$: تم نسيان القسمة على $1-\frac{2}{3}=\frac{1}{3}$.`), 'sum-formula')
          ],
          answer: 0,
          explanation: L(R`$S_n=\sum_{k=0}^{n}\left(6-6\left(\frac{2}{3}\right)^k\right)=6(n+1)-6\cdot\dfrac{1-\left(\frac{2}{3}\right)^{n+1}}{\frac{1}{3}}=6(n+1)-18+18\left(\frac{2}{3}\right)^{n+1}$. Contrôle : $S_0=0$ et $S_1=0+2=2$.`, R`$S_n=\sum_{k=0}^{n}\left(6-6\left(\frac{2}{3}\right)^k\right)=6(n+1)-6\cdot\dfrac{1-\left(\frac{2}{3}\right)^{n+1}}{\frac{1}{3}}=6(n+1)-18+18\left(\frac{2}{3}\right)^{n+1}$. Check: $S_0=0$ and $S_1=0+2=2$.`, R`$S_n=\sum_{k=0}^{n}\left(6-6\left(\frac{2}{3}\right)^k\right)=6(n+1)-6\cdot\dfrac{1-\left(\frac{2}{3}\right)^{n+1}}{\frac{1}{3}}=6(n+1)-18+18\left(\frac{2}{3}\right)^{n+1}$. تحقق: $S_0=0$ و$S_1=0+2=2$.`)
        },
        {
          id: 'ch1-q5', concept: 'c6', difficulty: 3,
          skill: L('Résoudre une inéquation en $n$', 'Solving an inequality in $n$', 'حل متراجحة بدلالة $n$'),
          stem: L(R`Quel est le plus petit entier $n$ tel que $u_n>5{,}9$ ?`, R`What is the smallest integer $n$ such that $u_n>5.9$?`, R`ما هو أصغر عدد صحيح طبيعي $n$ بحيث $u_n>5{,}9$؟`),
          options: [
            no(same('$9$'), L(R`$\left(\frac{2}{3}\right)^9\approx 0{,}026$ : $u_9\approx 5{,}84$.`, R`$\left(\frac{2}{3}\right)^9\approx 0.026$: $u_9\approx 5.84$.`, R`$\left(\frac{2}{3}\right)^9\approx 0{,}026$: $u_9\approx 5{,}84$.`), 'algebra'),
            no(same('$10$'), L(R`$\left(\frac{2}{3}\right)^{10}\approx 0{,}0173>\frac{1}{60}\approx 0{,}0167$ : $u_{10}\approx 5{,}896$, juste en dessous.`, R`$\left(\frac{2}{3}\right)^{10}\approx 0.0173>\frac{1}{60}\approx 0.0167$: $u_{10}\approx 5.896$, just below.`, R`$\left(\frac{2}{3}\right)^{10}\approx 0{,}0173>\frac{1}{60}\approx 0{,}0167$: $u_{10}\approx 5{,}896$، أقل بقليل.`), 'algebra'),
            ok(same('$11$')),
            no(same('$12$'), L(R`$u_{12}>5{,}9$ est vrai, mais $u_{11}$ l’est déjà : $12$ n’est pas le plus petit.`, R`$u_{12}>5.9$ is true, but so is $u_{11}$: $12$ is not the smallest.`, R`$u_{12}>5{,}9$ صحيح، لكن $u_{11}$ كذلك: $12$ ليس الأصغر.`), 'algebra')
          ],
          answer: 2,
          explanation: L(R`$u_n>5{,}9\iff 6\left(\frac{2}{3}\right)^n<0{,}1\iff\left(\frac{2}{3}\right)^n<\frac{1}{60}$. Comme $\left(\frac{2}{3}\right)^n$ décroît : $\left(\frac{2}{3}\right)^{10}\approx 0{,}0173$ ne convient pas, $\left(\frac{2}{3}\right)^{11}\approx 0{,}0116$ convient. Donc $n=11$.`, R`$u_n>5.9\iff 6\left(\frac{2}{3}\right)^n<0.1\iff\left(\frac{2}{3}\right)^n<\frac{1}{60}$. Since $\left(\frac{2}{3}\right)^n$ decreases: $\left(\frac{2}{3}\right)^{10}\approx 0.0173$ fails, $\left(\frac{2}{3}\right)^{11}\approx 0.0116$ works. So $n=11$.`, R`$u_n>5{,}9\iff 6\left(\frac{2}{3}\right)^n<0{,}1\iff\left(\frac{2}{3}\right)^n<\frac{1}{60}$. وبما أن $\left(\frac{2}{3}\right)^n$ تناقصية: $\left(\frac{2}{3}\right)^{10}\approx 0{,}0173$ لا يصلح، و$\left(\frac{2}{3}\right)^{11}\approx 0{,}0116$ يصلح. إذن $n=11$.`)
        },
        {
          id: 'ch1-q6', concept: 'c5', difficulty: 3,
          skill: L('Nature d’une suite dérivée', 'Nature of a derived sequence', 'طبيعة متتالية مشتقة'),
          stem: L(R`On pose $w_n=u_{n+1}-u_n$. Quelle est la nature de $(w_n)$ ?`, R`Let $w_n=u_{n+1}-u_n$. What kind of sequence is $(w_n)$?`, R`نضع $w_n=u_{n+1}-u_n$. ما هي طبيعة $(w_n)$؟`),
          options: [
            ok(L(R`Géométrique de raison $\frac{2}{3}$, avec $w_0=2$`, R`Geometric with ratio $\frac{2}{3}$ and $w_0=2$`, R`هندسية أساسها $\frac{2}{3}$ و$w_0=2$`)),
            no(L(R`Arithmétique de raison $2$`, R`Arithmetic with common difference $2$`, R`حسابية أساسها $2$`), L(R`$w_0=2$ et $w_1=u_2-u_1=\frac{4}{3}$ : l’écart n’est pas constant, c’est le rapport qui l’est.`, R`$w_0=2$ and $w_1=u_2-u_1=\frac{4}{3}$: the difference isn’t constant, the ratio is.`, R`$w_0=2$ و$w_1=u_2-u_1=\frac{4}{3}$: الفرق ليس ثابتا، بل النسبة هي الثابتة.`), 'geometric-test'),
            no(L(R`Géométrique de raison $\frac{2}{3}$, avec $w_0=6$`, R`Geometric with ratio $\frac{2}{3}$ and $w_0=6$`, R`هندسية أساسها $\frac{2}{3}$ و$w_0=6$`), L(R`$w_0=u_1-u_0=2-0=2$.`, R`$w_0=u_1-u_0=2-0=2$.`, R`$w_0=u_1-u_0=2-0=2$.`), 'index-shift'),
            no(L(R`Géométrique de raison $\frac{3}{2}$, avec $w_0=2$`, R`Geometric with ratio $\frac{3}{2}$ and $w_0=2$`, R`هندسية أساسها $\frac{3}{2}$ و$w_0=2$`), L(R`$w_1=\frac{4}{3}=\frac{2}{3}w_0$ : la suite diminue, sa raison est $\frac{2}{3}$.`, R`$w_1=\frac{4}{3}=\frac{2}{3}w_0$: the sequence shrinks, its ratio is $\frac{2}{3}$.`, R`$w_1=\frac{4}{3}=\frac{2}{3}w_0$: المتتالية تتناقص وأساسها $\frac{2}{3}$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$w_{n+1}=u_{n+2}-u_{n+1}=\frac{2}{3}(u_{n+1}-u_n)=\frac{2}{3}w_n$ (le $+2$ se simplifie). Avec $w_0=u_1-u_0=2$ : $w_n=2\left(\frac{2}{3}\right)^n$, ce qui confirme $w_n>0$.`, R`$w_{n+1}=u_{n+2}-u_{n+1}=\frac{2}{3}(u_{n+1}-u_n)=\frac{2}{3}w_n$ (the $+2$ cancels). With $w_0=u_1-u_0=2$: $w_n=2\left(\frac{2}{3}\right)^n$, which confirms $w_n>0$.`, R`$w_{n+1}=u_{n+2}-u_{n+1}=\frac{2}{3}(u_{n+1}-u_n)=\frac{2}{3}w_n$ (الحد $+2$ يختزل). ومع $w_0=u_1-u_0=2$: $w_n=2\left(\frac{2}{3}\right)^n$، وهذا يؤكد أن $w_n>0$.`)
        }
      ]
    }
  ];

  /* ───────── Flashcards ───────── */
  const card = (id, concept, kind, front, back) => ({ id, concept, kind, front, back });
  S.flashcards = [
    card('f-c1-1', 'c1', 'definition', L('Définition d’une suite numérique', 'Definition of a numerical sequence', 'تعريف المتتالية العددية'),
      L(R`Une application $u : I\to\mathbb{R}$, $n\mapsto u_n$, où $I$ est une partie de $\mathbb{N}$.`, R`A function $u : I\to\mathbb{R}$, $n\mapsto u_n$, where $I$ is a subset of $\mathbb{N}$.`, R`تطبيق $u : I\to\mathbb{R}$، $n\mapsto u_n$، حيث $I$ جزء من $\mathbb{N}$.`)),
    card('f-c1-2', 'c1', 'mistake', L(R`$(u_n)_{n\ge 0}$ : quel est le rang du $k$-ième terme ?`, R`$(u_n)_{n\ge 0}$: what is the rank of the $k$-th term?`, R`$(u_n)_{n\ge 0}$: ما هي رتبة الحد ذي الترتيب $k$؟`),
      L(R`$k-1$ : le $k$-ième terme est $u_{k-1}$, car on commence à $u_0$.`, R`$k-1$: the $k$-th term is $u_{k-1}$, since we start at $u_0$.`, R`$k-1$: الحد ذو الترتيب $k$ هو $u_{k-1}$ لأننا نبدأ من $u_0$.`)),
    card('f-c1-3', 'c1', 'property', L(R`Nombre de termes de $u_p$ à $u_n$`, R`Number of terms from $u_p$ to $u_n$`, R`عدد الحدود من $u_p$ إلى $u_n$`),
      L(R`$n-p+1$ (et non $n-p$). Ex. : $u_2,\dots,u_{20}$ compte $19$ termes.`, R`$n-p+1$ (not $n-p$). E.g. $u_2,\dots,u_{20}$ has $19$ terms.`, R`$n-p+1$ (وليس $n-p$). مثال: $u_2,\dots,u_{20}$ تضم $19$ حدا.`)),
    card('f-c2-1', 'c2', 'definition', L('Que faut-il pour définir une suite par récurrence ?', 'What do you need to define a sequence recursively?', 'ماذا نحتاج لتعريف متتالية بعلاقة ترجعية؟'),
      L(R`Un terme initial et une relation $u_{n+1}=f(u_n)$. Sans terme initial, la suite n’est pas déterminée.`, R`An initial term and a relation $u_{n+1}=f(u_n)$. Without the initial term the sequence is not determined.`, R`حد أول وعلاقة $u_{n+1}=f(u_n)$. بدون الحد الأول لا تكون المتتالية محددة.`)),
    card('f-c2-2', 'c2', 'mistake', L(R`Premier terme $u_1$ et $u_{n+1}=u_n+r$ : $u_n=\,?$`, R`First term $u_1$ and $u_{n+1}=u_n+r$: $u_n=\,?$`, R`الحد الأول $u_1$ و$u_{n+1}=u_n+r$: $u_n=\,?$`),
      L(R`$u_n=u_1+(n-1)r$ : de $u_1$ à $u_n$ il y a $n-1$ passages.`, R`$u_n=u_1+(n-1)r$: from $u_1$ to $u_n$ there are $n-1$ steps.`, R`$u_n=u_1+(n-1)r$: من $u_1$ إلى $u_n$ يوجد $n-1$ انتقالا.`)),
    card('f-c2-3', 'c2', 'pattern', L(R`$u_{n+1}=f(u_n)$ ou $u_n=f(n)$ : à quoi s’applique $f$ ?`, R`$u_{n+1}=f(u_n)$ or $u_n=f(n)$: what does $f$ act on?`, R`$u_{n+1}=f(u_n)$ أو $u_n=f(n)$: على ماذا تطبق $f$؟`),
      L(R`Récurrence : au terme précédent $u_n$. Explicite : à l’indice $n$. Les confondre fausse tous les calculs.`, R`Recursive: the previous term $u_n$. Explicit: the index $n$. Mixing them up breaks every computation.`, R`في العلاقة الترجعية: على الحد السابق $u_n$. في الصيغة الصريحة: على المؤشر $n$. الخلط بينهما يفسد كل الحسابات.`)),
    card('f-c3-1', 'c3', 'definition', L('Suite croissante (définition)', 'Increasing sequence (definition)', 'متتالية تزايدية (تعريف)'),
      L(R`$u_{n+1}\ge u_n$ pour tout $n$ de l’ensemble des indices ; strictement si $u_{n+1}>u_n$.`, R`$u_{n+1}\ge u_n$ for every $n$ in the index set; strictly if $u_{n+1}>u_n$.`, R`$u_{n+1}\ge u_n$ لكل $n$ من مجموعة المؤشرات؛ وقطعا إذا كان $u_{n+1}>u_n$.`)),
    card('f-c3-2', 'c3', 'property', L('Méthode la plus robuste pour la monotonie', 'Most robust method for monotonicity', 'أمتن طريقة لدراسة الرتابة'),
      L(R`Étudier le signe de $u_{n+1}-u_n$. Elle marche même si les termes s’annulent ou changent de signe.`, R`Study the sign of $u_{n+1}-u_n$. It works even when terms are zero or change sign.`, R`دراسة إشارة $u_{n+1}-u_n$. تصلح حتى إذا انعدمت الحدود أو غيرت إشارتها.`)),
    card('f-c3-3', 'c3', 'condition', L(R`Condition pour comparer $\frac{u_{n+1}}{u_n}$ à $1$`, R`Condition for comparing $\frac{u_{n+1}}{u_n}$ with $1$`, R`شرط مقارنة $\frac{u_{n+1}}{u_n}$ مع $1$`),
      L(R`$u_n>0$ pour tout $n$. Si $u_n<0$, un quotient $\ge 1$ signifie $u_{n+1}\le u_n$.`, R`$u_n>0$ for every $n$. If $u_n<0$, a ratio $\ge 1$ means $u_{n+1}\le u_n$.`, R`$u_n>0$ لكل $n$. إذا كان $u_n<0$ فالخارج $\ge 1$ يعني $u_{n+1}\le u_n$.`)),
    card('f-c3-4', 'c3', 'mistake', L(R`Calculer $u_0,\dots,u_3$ prouve-t-il la croissance ?`, R`Does computing $u_0,\dots,u_3$ prove the sequence increases?`, R`هل حساب $u_0,\dots,u_3$ يبرهن على التزايد؟`),
      L('Non. Les premiers termes permettent de conjecturer, pas de démontrer.', 'No. The first terms let you conjecture, not prove.', 'لا. الحدود الأولى تسمح بالتخمين وليس بالبرهان.')),
    card('f-c4-1', 'c4', 'definition', L('Suite majorée (avec quantificateurs)', 'Bounded above (with quantifiers)', 'متتالية مكبورة (بالمكممات)'),
      L(R`$\exists M\in\mathbb{R},\ \forall n,\ u_n\le M$. Le réel $M$ ne dépend pas de $n$.`, R`$\exists M\in\mathbb{R},\ \forall n,\ u_n\le M$. The real $M$ does not depend on $n$.`, R`$\exists M\in\mathbb{R},\ \forall n,\ u_n\le M$. العدد $M$ لا يتعلق بـ $n$.`)),
    card('f-c4-2', 'c4', 'mistake', L('Croissante ⇒ majorée ? Bornée ⇒ monotone ?', 'Increasing ⇒ bounded above? Bounded ⇒ monotone?', 'تزايدية ⇒ مكبورة؟ محدودة ⇒ رتيبة؟'),
      L(R`Non et non : $u_n=n$ est croissante non majorée ; $u_n=(-1)^n$ est bornée non monotone.`, R`No and no: $u_n=n$ increases without bound; $u_n=(-1)^n$ is bounded but not monotone.`, R`لا ولا: $u_n=n$ تزايدية وغير مكبورة؛ $u_n=(-1)^n$ محدودة وغير رتيبة.`)),
    card('f-c4-3', 'c4', 'theorem', L('Les trois étapes d’un raisonnement par récurrence', 'The three steps of a proof by induction', 'مراحل الاستدلال بالترجع الثلاث'),
      L(R`Initialisation au premier rang ; hérédité : supposer $P(n)$ pour un $n$ fixé et prouver $P(n+1)$ ; conclusion pour tout $n\ge n_0$.`, R`Base case at the first rank; inductive step: assume $P(n)$ for a fixed $n$ and prove $P(n+1)$; conclusion for every $n\ge n_0$.`, R`التحقق في الرتبة الأولى؛ التوريث: نفترض $P(n)$ من أجل $n$ معين ونبين $P(n+1)$؛ الخلاصة لكل $n\ge n_0$.`)),
    card('f-c4-4', 'c4', 'property', L('Une suite croissante est-elle minorée ?', 'Is an increasing sequence bounded below?', 'هل كل متتالية تزايدية مصغورة؟'),
      L(R`Oui, par son premier terme : $u_n\ge u_{n_0}$ pour tout $n\ge n_0$.`, R`Yes, by its first term: $u_n\ge u_{n_0}$ for every $n\ge n_0$.`, R`نعم، بحدها الأول: $u_n\ge u_{n_0}$ لكل $n\ge n_0$.`)),
    card('f-c5-1', 'c5', 'property', L('Suite arithmétique : terme général et somme', 'Arithmetic sequence: general term and sum', 'متتالية حسابية: الحد العام والمجموع'),
      L(R`$u_n=u_p+(n-p)r$ ; $u_p+\dots+u_n=(n-p+1)\dfrac{u_p+u_n}{2}$.`, R`$u_n=u_p+(n-p)r$; $u_p+\dots+u_n=(n-p+1)\dfrac{u_p+u_n}{2}$.`, R`$u_n=u_p+(n-p)r$؛ $u_p+\dots+u_n=(n-p+1)\dfrac{u_p+u_n}{2}$.`)),
    card('f-c5-2', 'c5', 'property', L('Suite géométrique : terme général et somme', 'Geometric sequence: general term and sum', 'متتالية هندسية: الحد العام والمجموع'),
      L(R`$u_n=u_p\,q^{\,n-p}$ ; si $q\ne 1$ : $u_p+\dots+u_n=u_p\dfrac{1-q^{\,n-p+1}}{1-q}$.`, R`$u_n=u_p\,q^{\,n-p}$; if $q\ne 1$: $u_p+\dots+u_n=u_p\dfrac{1-q^{\,n-p+1}}{1-q}$.`, R`$u_n=u_p\,q^{\,n-p}$؛ إذا كان $q\ne 1$: $u_p+\dots+u_n=u_p\dfrac{1-q^{\,n-p+1}}{1-q}$.`)),
    card('f-c5-3', 'c5', 'theorem', L(R`Comportement de $q^n$ selon $q$`, R`Behaviour of $q^n$ depending on $q$`, R`سلوك $q^n$ حسب $q$`),
      L(R`$q>1$ : $q^n\to+\infty$ ; $|q|<1$ : $q^n\to 0$ ; $q=1$ : constante ; $q\le -1$ : pas de limite.`, R`$q>1$: $q^n\to+\infty$; $|q|<1$: $q^n\to 0$; $q=1$: constant; $q\le -1$: no limit.`, R`$q>1$: $q^n\to+\infty$؛ $|q|<1$: $q^n\to 0$؛ $q=1$: ثابتة؛ $q\le -1$: ليس لها نهاية.`)),
    card('f-c5-4', 'c5', 'mistake', L('Raison négative ⇒ décroissante ?', 'Negative ratio ⇒ decreasing?', 'أساس سالب ⇒ تناقصية؟'),
      L(R`Non : avec $q<0$ le signe alterne ; la suite n’est pas monotone (si $u_0\ne 0$).`, R`No: with $q<0$ the sign alternates; the sequence is not monotone (if $u_0\ne 0$).`, R`لا: مع $q<0$ الإشارة تتناوب؛ المتتالية ليست رتيبة (إذا كان $u_0\ne 0$).`)),
    card('f-c6-1', 'c6', 'pattern', L(R`On voit $u_{n+1}=au_n+b$ avec $a\ne 1$ : réflexe ?`, R`You see $u_{n+1}=au_n+b$ with $a\ne 1$: first move?`, R`ترى $u_{n+1}=au_n+b$ مع $a\ne 1$: ما هو رد الفعل؟`),
      L(R`Point fixe $\ell=\frac{b}{1-a}$, puis $v_n=u_n-\ell$, géométrique de raison $a$.`, R`Fixed point $\ell=\frac{b}{1-a}$, then $v_n=u_n-\ell$, geometric with ratio $a$.`, R`النقطة الصامدة $\ell=\frac{b}{1-a}$، ثم $v_n=u_n-\ell$ الهندسية ذات الأساس $a$.`)),
    card('f-c6-2', 'c6', 'theorem', L(R`Forme explicite de $u_{n+1}=au_n+b$ ($a\ne 1$)`, R`Explicit form of $u_{n+1}=au_n+b$ ($a\ne 1$)`, R`الصيغة الصريحة لـ $u_{n+1}=au_n+b$ ($a\ne 1$)`),
      L(R`$u_n=\ell+a^n(u_0-\ell)$ avec $\ell=\frac{b}{1-a}$.`, R`$u_n=\ell+a^n(u_0-\ell)$ with $\ell=\frac{b}{1-a}$.`, R`$u_n=\ell+a^n(u_0-\ell)$ حيث $\ell=\frac{b}{1-a}$.`)),
    card('f-c6-3', 'c6', 'condition', L(R`Et si $a=1$ ?`, R`And if $a=1$?`, R`وإذا كان $a=1$؟`),
      L(R`Pas de point fixe (si $b\ne 0$) : $u_{n+1}=u_n+b$ est arithmétique de raison $b$.`, R`No fixed point (if $b\ne 0$): $u_{n+1}=u_n+b$ is arithmetic with common difference $b$.`, R`لا توجد نقطة صامدة (إذا كان $b\ne 0$): $u_{n+1}=u_n+b$ حسابية أساسها $b$.`)),
    card('f-c6-4', 'c6', 'mistake', L(R`$\ell=a\ell+b$ prouve-t-il que $u_n\to\ell$ ?`, R`Does $\ell=a\ell+b$ prove that $u_n\to\ell$?`, R`هل $\ell=a\ell+b$ يبرهن على أن $u_n\to\ell$؟`),
      L(R`Non. $\ell$ est un outil de calcul ; la convergence dépend de $a^n$ (elle a lieu si $|a|<1$).`, R`No. $\ell$ is a computing tool; convergence depends on $a^n$ (it happens if $|a|<1$).`, R`لا. $\ell$ أداة للحساب؛ التقارب يتعلق بـ $a^n$ (يحدث إذا كان $|a|<1$).`))
  ];

  /* ───────── Active recall ───────── */
  const rc = (id, concept, kind, q, a) => ({ id, concept, kind, q, a });
  S.recall = [
    rc('r-c1-1', 'c1', 'definition', L('Écris la définition d’une suite numérique, avec ses ensembles de départ et d’arrivée.', 'Write the definition of a numerical sequence, with its domain and codomain.', 'اكتب تعريف المتتالية العددية مع مجموعة الانطلاق ومجموعة الوصول.'),
      L(R`Une application $u : I\to\mathbb{R}$, $n\mapsto u_n$, où $I\subset\mathbb{N}$ (souvent $\{n\ge n_0\}$). $u_n$ est le terme de rang $n$.`, R`A function $u : I\to\mathbb{R}$, $n\mapsto u_n$, with $I\subset\mathbb{N}$ (often $\{n\ge n_0\}$). $u_n$ is the term of rank $n$.`, R`تطبيق $u : I\to\mathbb{R}$، $n\mapsto u_n$، حيث $I\subset\mathbb{N}$ (غالبا $\{n\ge n_0\}$). و$u_n$ هو الحد ذو الرتبة $n$.`)),
    rc('r-c1-2', 'c1', 'reasoning', L(R`Combien de termes y a-t-il de $u_5$ à $u_{30}$ ? Justifie.`, R`How many terms are there from $u_5$ to $u_{30}$? Justify.`, R`كم عدد الحدود من $u_5$ إلى $u_{30}$؟ علل.`),
      L(R`$30-5+1=26$ : on compte les rangs $5, 6, \dots, 30$, et il ne faut pas oublier le premier.`, R`$30-5+1=26$: count the ranks $5, 6, \dots, 30$ without forgetting the first one.`, R`$30-5+1=26$: نعد الرتب $5, 6, \dots, 30$ دون نسيان الأولى.`)),
    rc('r-c1-3', 'c1', 'relation', L(R`Quelle différence entre $(u_n)$ et $u_n$ ? Donne un exemple d’écriture incorrecte.`, R`What is the difference between $(u_n)$ and $u_n$? Give an example of incorrect wording.`, R`ما الفرق بين $(u_n)$ و$u_n$؟ أعط مثالا على كتابة غير صحيحة.`),
      L(R`$(u_n)$ est la suite (une application), $u_n$ un réel. « $u_n$ est croissante » est incorrect : c’est $(u_n)$ qui est croissante.`, R`$(u_n)$ is the sequence (a function), $u_n$ a real number. “$u_n$ is increasing” is wrong: $(u_n)$ is what increases.`, R`$(u_n)$ هي المتتالية (تطبيق)، و$u_n$ عدد حقيقي. قول «$u_n$ تزايدية» غير صحيح: $(u_n)$ هي التي تكون تزايدية.`)),
    rc('r-c2-1', 'c2', 'reasoning', L(R`$u_0=3$ et $u_{n+1}=u_n+4$. Donne $u_n$. Et si le premier terme était $u_1=3$ ?`, R`$u_0=3$ and $u_{n+1}=u_n+4$. Give $u_n$. And if the first term were $u_1=3$?`, R`$u_0=3$ و$u_{n+1}=u_n+4$. أعط $u_n$. وماذا لو كان الحد الأول هو $u_1=3$؟`),
      L(R`$u_n=3+4n$. Avec $u_1=3$ : $u_n=3+4(n-1)=4n-1$, car il n’y a que $n-1$ passages.`, R`$u_n=3+4n$. With $u_1=3$: $u_n=3+4(n-1)=4n-1$, since there are only $n-1$ steps.`, R`$u_n=3+4n$. مع $u_1=3$: $u_n=3+4(n-1)=4n-1$، لأنه يوجد $n-1$ انتقالا فقط.`)),
    rc('r-c2-2', 'c2', 'definition', L('Quelle est la différence entre forme explicite et définition par récurrence ? Qu’est-ce qui est indispensable dans la seconde ?', 'What is the difference between an explicit form and a recursive definition? What is essential in the second?', 'ما الفرق بين الصيغة الصريحة والتعريف بعلاقة ترجعية؟ وما الضروري في الثاني؟'),
      L(R`Explicite : $u_n=f(n)$, chaque terme directement. Récurrence : $u_{n+1}=f(u_n)$, chaque terme à partir du précédent ; le terme initial est indispensable.`, R`Explicit: $u_n=f(n)$, each term directly. Recursive: $u_{n+1}=f(u_n)$, each term from the previous one; the initial term is essential.`, R`الصريحة: $u_n=f(n)$، كل حد مباشرة. الترجعية: $u_{n+1}=f(u_n)$، كل حد انطلاقا من السابق؛ والحد الأول ضروري.`)),
    rc('r-c2-3', 'c2', 'reasoning', L(R`$u_0=1$, $u_{n+1}=2u_n+1$. Calcule $u_1, u_2, u_3$ et propose une forme explicite. Est-elle prouvée ?`, R`$u_0=1$, $u_{n+1}=2u_n+1$. Compute $u_1, u_2, u_3$ and suggest an explicit form. Is it proved?`, R`$u_0=1$ و$u_{n+1}=2u_n+1$. احسب $u_1$ و$u_2$ و$u_3$ واقترح صيغة صريحة. هل هي مبرهنة؟`),
      L(R`$3, 7, 15$ ; conjecture $u_n=2^{n+1}-1$. Pas encore : il faut une récurrence ($2(2^{n+1}-1)+1=2^{n+2}-1$).`, R`$3, 7, 15$; conjecture $u_n=2^{n+1}-1$. Not yet: it needs induction ($2(2^{n+1}-1)+1=2^{n+2}-1$).`, R`$3, 7, 15$؛ التخمين $u_n=2^{n+1}-1$. ليست مبرهنة بعد: نحتاج إلى الترجع ($2(2^{n+1}-1)+1=2^{n+2}-1$).`)),
    rc('r-c3-1', 'c3', 'condition', L('Cite les trois méthodes pour étudier la monotonie, avec la condition de chacune.', 'Name the three methods for monotonicity, with the condition each needs.', 'اذكر الطرق الثلاث لدراسة الرتابة مع شرط كل واحدة.'),
      L(R`Signe de $u_{n+1}-u_n$ (aucune condition) ; $\frac{u_{n+1}}{u_n}$ comparé à $1$ (si $u_n>0$) ; variations de $f$ si $u_n=f(n)$.`, R`Sign of $u_{n+1}-u_n$ (no condition); $\frac{u_{n+1}}{u_n}$ against $1$ (if $u_n>0$); variations of $f$ when $u_n=f(n)$.`, R`إشارة $u_{n+1}-u_n$ (بدون شرط)؛ مقارنة $\frac{u_{n+1}}{u_n}$ مع $1$ (إذا كان $u_n>0$)؛ تغيرات $f$ إذا كان $u_n=f(n)$.`)),
    rc('r-c3-2', 'c3', 'reasoning', L(R`Sens de variation de $u_n=\dfrac{n}{n+1}$ ? Fais le calcul de tête.`, R`Monotonicity of $u_n=\dfrac{n}{n+1}$? Do it in your head.`, R`منحى تغير $u_n=\dfrac{n}{n+1}$؟ أنجز الحساب ذهنيا.`),
      L(R`$u_{n+1}-u_n=\dfrac{1}{(n+1)(n+2)}>0$ : strictement croissante.`, R`$u_{n+1}-u_n=\dfrac{1}{(n+1)(n+2)}>0$: strictly increasing.`, R`$u_{n+1}-u_n=\dfrac{1}{(n+1)(n+2)}>0$: تزايدية قطعا.`)),
    rc('r-c3-3', 'c3', 'reasoning', L(R`Pourquoi $\frac{u_{n+1}}{u_n}\ge 1$ ne prouve pas la croissance si $u_n<0$ ? Donne un contre-exemple.`, R`Why doesn’t $\frac{u_{n+1}}{u_n}\ge 1$ prove increase when $u_n<0$? Give a counterexample.`, R`لماذا لا يبرهن $\frac{u_{n+1}}{u_n}\ge 1$ على التزايد إذا كان $u_n<0$؟ أعط مثالا مضادا.`),
      L(R`Multiplier par $u_n<0$ renverse l’inégalité. $u_n=-2^n$ : quotient $2$, mais la suite décroît.`, R`Multiplying by $u_n<0$ flips the inequality. $u_n=-2^n$: ratio $2$, yet it decreases.`, R`الضرب في $u_n<0$ يقلب المتفاوتة. $u_n=-2^n$: الخارج $2$، لكنها تناقصية.`)),
    rc('r-c4-1', 'c4', 'definition', L('Définis « bornée » avec des quantificateurs, et dis où se place le réel par rapport à $n$.', 'Define “bounded” with quantifiers and say where the bound sits relative to $n$.', 'عرف «محدودة» بالمكممات، وحدد موقع العدد الحقيقي بالنسبة لـ $n$.'),
      L(R`$\exists m, M\in\mathbb{R},\ \forall n,\ m\le u_n\le M$. Les bornes sont choisies avant $n$ : elles n’en dépendent pas.`, R`$\exists m, M\in\mathbb{R},\ \forall n,\ m\le u_n\le M$. The bounds are chosen before $n$: they don’t depend on it.`, R`$\exists m, M\in\mathbb{R},\ \forall n,\ m\le u_n\le M$. الحدود تختار قبل $n$: لا تتعلق به.`)),
    rc('r-c4-2', 'c4', 'relation', L('Donne une suite croissante non majorée, puis une suite bornée non monotone.', 'Give an increasing sequence that is not bounded above, then a bounded sequence that is not monotone.', 'أعط متتالية تزايدية غير مكبورة، ثم متتالية محدودة غير رتيبة.'),
      L(R`$u_n=n$ ; $u_n=(-1)^n$.`, R`$u_n=n$; $u_n=(-1)^n$.`, R`$u_n=n$؛ $u_n=(-1)^n$.`)),
    rc('r-c4-3', 'c4', 'reasoning', L(R`$u_0=1$, $u_{n+1}=\frac{1}{2}u_n+2$. Écris l’hérédité qui prouve $u_n\le 4$.`, R`$u_0=1$, $u_{n+1}=\frac{1}{2}u_n+2$. Write the inductive step proving $u_n\le 4$.`, R`$u_0=1$ و$u_{n+1}=\frac{1}{2}u_n+2$. اكتب مرحلة التوريث التي تبرهن أن $u_n\le 4$.`),
      L(R`Supposons $u_n\le 4$. Alors $\frac{1}{2}u_n\le 2$, donc $u_{n+1}=\frac{1}{2}u_n+2\le 4$.`, R`Assume $u_n\le 4$. Then $\frac{1}{2}u_n\le 2$, so $u_{n+1}=\frac{1}{2}u_n+2\le 4$.`, R`نفترض أن $u_n\le 4$. إذن $\frac{1}{2}u_n\le 2$، ومنه $u_{n+1}=\frac{1}{2}u_n+2\le 4$.`)),
    rc('r-c5-1', 'c5', 'relation', L('Donne la somme de termes consécutifs d’une suite arithmétique, et le nombre de termes.', 'Give the sum of consecutive terms of an arithmetic sequence, and the number of terms.', 'أعط مجموع حدود متتابعة لمتتالية حسابية وعدد الحدود.'),
      L(R`$u_p+\dots+u_n=N\dfrac{u_p+u_n}{2}$ avec $N=n-p+1$.`, R`$u_p+\dots+u_n=N\dfrac{u_p+u_n}{2}$ with $N=n-p+1$.`, R`$u_p+\dots+u_n=N\dfrac{u_p+u_n}{2}$ حيث $N=n-p+1$.`)),
    rc('r-c5-2', 'c5', 'relation', L(R`Retrouve $1+q+\dots+q^n$ ($q\ne 1$) en une ligne.`, R`Derive $1+q+\dots+q^n$ ($q\ne 1$) in one line.`, R`استنتج $1+q+\dots+q^n$ ($q\ne 1$) في سطر واحد.`),
      L(R`$S-qS=1-q^{n+1}$, donc $S=\dfrac{1-q^{n+1}}{1-q}$.`, R`$S-qS=1-q^{n+1}$, so $S=\dfrac{1-q^{n+1}}{1-q}$.`, R`$S-qS=1-q^{n+1}$ إذن $S=\dfrac{1-q^{n+1}}{1-q}$.`)),
    rc('r-c5-3', 'c5', 'condition', L(R`$u_n=u_0q^n$ avec $u_0>0$ : comportement pour $q>1$, $0< q<1$, $-1< q<0$, $q\le -1$ ?`, R`$u_n=u_0q^n$ with $u_0>0$: behaviour for $q>1$, $0< q<1$, $-1< q<0$, $q\le -1$?`, R`$u_n=u_0q^n$ مع $u_0>0$: السلوك عندما $q>1$ و$0< q<1$ و$-1< q<0$ و$q\le -1$؟`),
      L(R`Croissante vers $+\infty$ ; tend vers $0$ ; alterne et tend vers $0$ ; alterne sans limite.`, R`Increases to $+\infty$; tends to $0$; alternates and tends to $0$; alternates with no limit.`, R`تزايدية نحو $+\infty$؛ تؤول إلى $0$؛ تتناوب وتؤول إلى $0$؛ تتناوب وليس لها نهاية.`)),
    rc('r-c6-1', 'c6', 'reasoning', L(R`Explique pourquoi $v_n=u_n-\ell$ est géométrique quand $u_{n+1}=au_n+b$ et $\ell=a\ell+b$.`, R`Explain why $v_n=u_n-\ell$ is geometric when $u_{n+1}=au_n+b$ and $\ell=a\ell+b$.`, R`اشرح لماذا تكون $v_n=u_n-\ell$ هندسية عندما $u_{n+1}=au_n+b$ و$\ell=a\ell+b$.`),
      L(R`En soustrayant : $u_{n+1}-\ell=a(u_n-\ell)$, donc $v_{n+1}=av_n$. Le $b$ disparaît.`, R`Subtracting: $u_{n+1}-\ell=a(u_n-\ell)$, so $v_{n+1}=av_n$. The $b$ disappears.`, R`بالطرح: $u_{n+1}-\ell=a(u_n-\ell)$، إذن $v_{n+1}=av_n$. ويختفي $b$.`)),
    rc('r-c6-2', 'c6', 'reasoning', L(R`$u_0=1$ et $u_{n+1}=3u_n-2$. Donne $u_n$ sans calculer de termes.`, R`$u_0=1$ and $u_{n+1}=3u_n-2$. Give $u_n$ without computing any terms.`, R`$u_0=1$ و$u_{n+1}=3u_n-2$. أعط $u_n$ دون حساب أي حد.`),
      L(R`$\ell=\frac{-2}{1-3}=1=u_0$, donc $v_0=0$ et $u_n=1$ pour tout $n$ : la suite est constante.`, R`$\ell=\frac{-2}{1-3}=1=u_0$, so $v_0=0$ and $u_n=1$ for every $n$: the sequence is constant.`, R`$\ell=\frac{-2}{1-3}=1=u_0$، إذن $v_0=0$ و$u_n=1$ لكل $n$: المتتالية ثابتة.`)),
    rc('r-c6-3', 'c6', 'condition', L(String.raw`Le point fixe $\ell$ prouve-t-il la convergence ? Et que faire si $a=1$ ?`, String.raw`Does the fixed point $\ell$ prove convergence? And what if $a=1$?`, String.raw`هل النقطة الصامدة $\ell$ تبرهن على التقارب؟ وماذا نفعل إذا كان $a=1$؟`),
      L(R`Non : la convergence dépend de $a^n$ (elle a lieu si $|a|<1$). Si $a=1$, la suite est arithmétique de raison $b$.`, R`No: convergence depends on $a^n$ (it happens if $|a|<1$). If $a=1$, the sequence is arithmetic with common difference $b$.`, R`لا: التقارب يتعلق بـ $a^n$ (يحدث إذا كان $|a|<1$). وإذا كان $a=1$ فالمتتالية حسابية أساسها $b$.`))
  ];
})(window.SUITES);
