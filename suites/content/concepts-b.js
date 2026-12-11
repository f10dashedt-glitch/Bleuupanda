/* Concepts 4–6: bounds, arithmetic/geometric, auxiliary sequence. Pre-authored, verified by suites/tools/verify.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  const same = (s) => L(s, s, s);
  S.concepts = S.concepts || {};

  /* ───────── c4 · Majorée, minorée, bornée ───────── */
  S.concepts.c4 = {
    sci: L(
      R`<ul>
<li>$(u_n)$ est <strong>majorée</strong> s’il existe $M\in\mathbb{R}$ tel que $u_n\le M$ pour tout $n$.</li>
<li>$(u_n)$ est <strong>minorée</strong> s’il existe $m\in\mathbb{R}$ tel que $u_n\ge m$ pour tout $n$.</li>
<li>$(u_n)$ est <strong>bornée</strong> si elle est les deux : $m\le u_n\le M$ pour tout $n$.</li>
</ul>
<p>L’ordre des quantificateurs compte : $\exists M,\ \forall n,\ u_n\le M$. Le réel $M$ est choisi <strong>une fois</strong> et ne dépend pas de $n$. « $u_n\le n+1$ pour tout $n$ » ne prouve donc rien.</p>
<p>Monotonie et bornes sont indépendantes : $u_n=n$ est croissante mais pas majorée ; $u_n=(-1)^n$ est bornée mais pas monotone. Une seule conséquence directe : une suite croissante sur $\{n\ge n_0\}$ est minorée par $u_{n_0}$, puisque $u_n\ge u_{n_0}$ pour tout $n\ge n_0$.</p>
<p><strong>Prouver $u_n\le M$ par récurrence</strong> (suite définie par $u_{n+1}=f(u_n)$) :</p>
<ol>
<li><em>Initialisation</em> : vérifier $u_{n_0}\le M$.</li>
<li><em>Hérédité</em> : supposer $u_n\le M$ pour un $n$ fixé, puis prouver $u_{n+1}\le M$ à l’aide de la relation de récurrence.</li>
<li><em>Conclusion</em> : $u_n\le M$ pour tout $n\ge n_0$.</li>
</ol>
<p>Le point délicat est d’utiliser réellement l’hypothèse $u_n\le M$, pas de la recopier. Exemple : $u_0=0$, $u_{n+1}=\sqrt{u_n+2}$. Si $0\le u_n\le 2$, alors $2\le u_n+2\le 4$, et la racine carrée étant croissante, $\sqrt{2}\le u_{n+1}\le 2$.</p>`,
      R`<ul>
<li>$(u_n)$ is <strong>bounded above</strong> if there is $M\in\mathbb{R}$ with $u_n\le M$ for every $n$.</li>
<li>$(u_n)$ is <strong>bounded below</strong> if there is $m\in\mathbb{R}$ with $u_n\ge m$ for every $n$.</li>
<li>$(u_n)$ is <strong>bounded</strong> if it is both: $m\le u_n\le M$ for every $n$.</li>
</ul>
<p>The order of quantifiers matters: $\exists M,\ \forall n,\ u_n\le M$. The real $M$ is chosen <strong>once</strong> and does not depend on $n$. So “$u_n\le n+1$ for every $n$” proves nothing.</p>
<p>Monotonicity and bounds are independent: $u_n=n$ is increasing but not bounded above; $u_n=(-1)^n$ is bounded but not monotone. One direct consequence: a sequence increasing on $\{n\ge n_0\}$ is bounded below by $u_{n_0}$, since $u_n\ge u_{n_0}$ for every $n\ge n_0$.</p>
<p><strong>Proving $u_n\le M$ by induction</strong> (sequence defined by $u_{n+1}=f(u_n)$):</p>
<ol>
<li><em>Base case</em>: check $u_{n_0}\le M$.</li>
<li><em>Inductive step</em>: assume $u_n\le M$ for a fixed $n$, then prove $u_{n+1}\le M$ using the recurrence relation.</li>
<li><em>Conclusion</em>: $u_n\le M$ for every $n\ge n_0$.</li>
</ol>
<p>The tricky part is actually using the hypothesis $u_n\le M$, not just copying it. Example: $u_0=0$, $u_{n+1}=\sqrt{u_n+2}$. If $0\le u_n\le 2$, then $2\le u_n+2\le 4$, and since the square root is increasing, $\sqrt{2}\le u_{n+1}\le 2$.</p>`,
      R`<ul>
<li>نقول إن $(u_n)$ <strong>مكبورة</strong> إذا وجد $M\in\mathbb{R}$ بحيث $u_n\le M$ لكل $n$.</li>
<li>ونقول إنها <strong>مصغورة</strong> إذا وجد $m\in\mathbb{R}$ بحيث $u_n\ge m$ لكل $n$.</li>
<li>وتكون <strong>محدودة</strong> إذا كانت مكبورة ومصغورة: $m\le u_n\le M$ لكل $n$.</li>
</ul>
<p>ترتيب المكممات مهم: $\exists M,\ \forall n,\ u_n\le M$. العدد $M$ يختار <strong>مرة واحدة</strong> ولا يتعلق بـ $n$. لذلك فعبارة «$u_n\le n+1$ لكل $n$» لا تبرهن على شيء.</p>
<p>الرتابة والمحدودية مستقلتان: $u_n=n$ تزايدية لكنها غير مكبورة، و$u_n=(-1)^n$ محدودة لكنها غير رتيبة. نتيجة مباشرة واحدة: كل متتالية تزايدية على $\{n\ge n_0\}$ مصغورة بـ $u_{n_0}$، لأن $u_n\ge u_{n_0}$ لكل $n\ge n_0$.</p>
<p><strong>البرهان على $u_n\le M$ بالترجع</strong> (متتالية معرفة بـ $u_{n+1}=f(u_n)$):</p>
<ol>
<li><em>التحقق</em>: نتحقق من أن $u_{n_0}\le M$.</li>
<li><em>التوريث</em>: نفترض أن $u_n\le M$ من أجل $n$ معين، ونبين أن $u_{n+1}\le M$ باستعمال العلاقة الترجعية.</li>
<li><em>الخلاصة</em>: $u_n\le M$ لكل $n\ge n_0$.</li>
</ol>
<p>النقطة الدقيقة هي استعمال الفرضية $u_n\le M$ فعلا، وليس نسخها فقط. مثال: $u_0=0$ و$u_{n+1}=\sqrt{u_n+2}$. إذا كان $0\le u_n\le 2$ فإن $2\le u_n+2\le 4$، وبما أن دالة الجذر المربع تزايدية فإن $\sqrt{2}\le u_{n+1}\le 2$.</p>`
    ),
    child: L(
      R`<p>Imagine les termes comme des ballons dans une pièce.</p>
<ul>
<li><strong>Majorée</strong> : il y a un <strong>plafond</strong> qu’aucun ballon ne dépasse.</li>
<li><strong>Minorée</strong> : il y a un <strong>plancher</strong> sous lequel aucun ballon ne descend.</li>
<li><strong>Bornée</strong> : plafond et plancher à la fois.</li>
</ul>
<p>Le plafond doit rester à la même hauteur pour tous les ballons. Un « plafond » qui monte à chaque nouveau ballon n’est pas un plafond.</p>
<p>Monter ne veut pas dire toucher le plafond : un escalier peut monter pour toujours. Et rester dans la pièce ne veut pas dire monter : un ballon peut rebondir de haut en bas.</p>
<p>La récurrence, ce sont des <strong>dominos</strong> : le premier tombe (initialisation), et chaque domino qui tombe fait tomber le suivant (hérédité). Alors ils tombent tous.</p>`,
      R`<p>Imagine the terms as balloons in a room.</p>
<ul>
<li><strong>Bounded above</strong>: there is a <strong>ceiling</strong> no balloon goes past.</li>
<li><strong>Bounded below</strong>: there is a <strong>floor</strong> no balloon goes under.</li>
<li><strong>Bounded</strong>: a ceiling and a floor at the same time.</li>
</ul>
<p>The ceiling has to stay at the same height for every balloon. A “ceiling” that rises with each new balloon isn’t a ceiling.</p>
<p>Going up doesn’t mean reaching the ceiling: a staircase can rise forever. And staying in the room doesn’t mean going up: a balloon can bounce up and down.</p>
<p>Induction is like <strong>dominoes</strong>: the first one falls (base case), and each falling domino knocks over the next (inductive step). So they all fall.</p>`,
      R`<p>تخيل الحدود كبالونات داخل غرفة.</p>
<ul>
<li><strong>مكبورة</strong>: يوجد <strong>سقف</strong> لا يتجاوزه أي بالون.</li>
<li><strong>مصغورة</strong>: توجد <strong>أرضية</strong> لا ينزل تحتها أي بالون.</li>
<li><strong>محدودة</strong>: سقف وأرضية في نفس الوقت.</li>
</ul>
<p>يجب أن يبقى السقف على نفس الارتفاع بالنسبة لكل البالونات. «سقف» يرتفع مع كل بالون جديد ليس سقفا.</p>
<p>الصعود لا يعني الوصول إلى السقف: يمكن لدرج أن يصعد إلى ما لا نهاية. والبقاء داخل الغرفة لا يعني الصعود: يمكن لبالون أن يرتد صعودا ونزولا.</p>
<p>الاستدلال بالترجع يشبه <strong>قطع الدومينو</strong>: تسقط القطعة الأولى (التحقق)، وكل قطعة تسقط تسقط التي بعدها (التوريث). إذن تسقط كلها.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c4-u1', difficulty: 1,
          skill: L('Reconnaître une suite majorée', 'Recognising a bounded-above sequence', 'التعرف على متتالية مكبورة'),
          stem: L(R`Laquelle de ces suites (définies sur $\mathbb{N}$) est majorée ?`, R`Which of these sequences (defined on $\mathbb{N}$) is bounded above?`, R`أي من هذه المتتاليات (المعرفة على $\mathbb{N}$) مكبورة؟`),
          options: [
            no(same(R`$u_n=n$`), L(R`Pour tout réel $M$, le rang $n=\lfloor M\rfloor+1$ donne $u_n>M$.`, R`For any real $M$, the rank $n=\lfloor M\rfloor+1$ gives $u_n>M$.`, R`لكل عدد حقيقي $M$، الرتبة $n=\lfloor M\rfloor+1$ تعطي $u_n>M$.`), 'monotone-bound'),
            no(same(R`$u_n=\sqrt{n}$`), L(R`Elle croît lentement mais sans plafond : $\sqrt{n}>M$ dès que $n>M^2$.`, R`It grows slowly but has no ceiling: $\sqrt{n}>M$ as soon as $n>M^2$.`, R`تتزايد ببطء لكن بدون سقف: $\sqrt{n}>M$ بمجرد أن $n>M^2$.`), 'monotone-bound'),
            ok(same(R`$u_n=3-\dfrac{1}{n+1}$`)),
            no(same(R`$u_n=(-2)^n$`), L(R`Les termes de rang pair $4^k$ dépassent tout réel.`, R`The even-rank terms $4^k$ exceed any real number.`, R`الحدود ذات الرتب الزوجية $4^k$ تتجاوز أي عدد حقيقي.`), 'negative-ratio')
          ],
          answer: 2,
          explanation: L(R`$\dfrac{1}{n+1}>0$, donc $u_n<3$ pour tout $n$ : $3$ est un majorant (indépendant de $n$). Les trois autres suites dépassent tout réel fixé.`, R`$\dfrac{1}{n+1}>0$, so $u_n<3$ for every $n$: $3$ is an upper bound (independent of $n$). The other three exceed any fixed real.`, R`$\dfrac{1}{n+1}>0$ إذن $u_n<3$ لكل $n$: العدد $3$ مكبور (لا يتعلق بـ $n$). المتتاليات الثلاث الأخرى تتجاوز أي عدد حقيقي ثابت.`)
        },
        {
          id: 'c4-u2', difficulty: 2,
          skill: L('Ordre des quantificateurs', 'Order of quantifiers', 'ترتيب المكممات'),
          stem: L(R`Un élève écrit : « Pour tout $n$, $u_n\le n+1$, donc $(u_n)$ est majorée. » Son raisonnement est-il juste ?`, R`A student writes: “For every $n$, $u_n\le n+1$, so $(u_n)$ is bounded above.” Is the reasoning right?`, R`كتب تلميذ: «لكل $n$ لدينا $u_n\le n+1$، إذن $(u_n)$ مكبورة.» هل استدلاله صحيح؟`),
          options: [
            no(L('Oui.', 'Yes.', 'نعم.'), L(R`$n+1$ change avec $n$ : ce n’est pas un réel fixe. $u_n=n$ vérifie $u_n\le n+1$ et n’est pas majorée.`, R`$n+1$ changes with $n$: it isn’t a fixed real. $u_n=n$ satisfies $u_n\le n+1$ and is not bounded above.`, R`$n+1$ يتغير مع $n$: ليس عددا ثابتا. المتتالية $u_n=n$ تحقق $u_n\le n+1$ وهي غير مكبورة.`), 'bound-depends-n'),
            ok(L(R`Non : le majorant doit être un réel fixe, indépendant de $n$.`, R`No: the upper bound must be a fixed real, independent of $n$.`, R`لا: يجب أن يكون المكبور عددا حقيقيا ثابتا لا يتعلق بـ $n$.`)),
            no(L(R`Oui, à condition que $u_n\ge 0$.`, R`Yes, provided $u_n\ge 0$.`, R`نعم، بشرط أن يكون $u_n\ge 0$.`), L(R`Le signe de $u_n$ ne change rien : le problème est que $n+1$ dépend de $n$.`, R`The sign of $u_n$ changes nothing: the problem is that $n+1$ depends on $n$.`, R`إشارة $u_n$ لا تغير شيئا: المشكل أن $n+1$ يتعلق بـ $n$.`), 'bound-depends-n'),
            no(L('Non, car il faudrait une inégalité stricte.', 'No, because a strict inequality is needed.', 'لا، لأن المتفاوتة يجب أن تكون قطعية.'), L(R`Large ou stricte n’a pas d’importance pour majorer ; c’est la dépendance en $n$ qui pose problème.`, R`Strict or not doesn’t matter for an upper bound; the dependence on $n$ is the issue.`, R`كون المتفاوتة قطعية أو واسعة لا يهم هنا؛ المشكل هو التعلق بـ $n$.`), 'bound-depends-n')
          ],
          answer: 1,
          explanation: L(R`« Majorée » signifie $\exists M,\ \forall n,\ u_n\le M$. Ici l’élève a montré $\forall n,\ u_n\le n+1$, où la borne bouge avec $n$ : c’est une autre affirmation, bien plus faible.`, R`“Bounded above” means $\exists M,\ \forall n,\ u_n\le M$. The student showed $\forall n,\ u_n\le n+1$, where the bound moves with $n$: a different, much weaker statement.`, R`«مكبورة» تعني $\exists M,\ \forall n,\ u_n\le M$. التلميذ بين أن $\forall n,\ u_n\le n+1$ حيث الحد يتحرك مع $n$: وهذه عبارة أخرى أضعف بكثير.`)
        },
        {
          id: 'c4-u3', difficulty: 3,
          skill: L('Rédiger une hérédité', 'Writing an inductive step', 'تحرير مرحلة التوريث'),
          stem: L(R`$u_0=0$ et $u_{n+1}=\sqrt{u_n+2}$. On veut prouver $0\le u_n\le 2$ par récurrence. Quelle hérédité est correcte ?`, R`$u_0=0$ and $u_{n+1}=\sqrt{u_n+2}$. We want to prove $0\le u_n\le 2$ by induction. Which inductive step is correct?`, R`$u_0=0$ و$u_{n+1}=\sqrt{u_n+2}$. نريد البرهان بالترجع على أن $0\le u_n\le 2$. أي مرحلة توريث صحيحة؟`),
          options: [
            no(L(R`On suppose $0\le u_{n+1}\le 2$ et on en déduit $0\le u_n\le 2$.`, R`Assume $0\le u_{n+1}\le 2$ and deduce $0\le u_n\le 2$.`, R`نفترض أن $0\le u_{n+1}\le 2$ ونستنتج أن $0\le u_n\le 2$.`), L(R`C’est le sens inverse : l’hérédité va de $n$ vers $n+1$.`, R`That runs backwards: the inductive step goes from $n$ to $n+1$.`, R`هذا هو الاتجاه المعاكس: التوريث ينتقل من $n$ إلى $n+1$.`), 'induction-logic'),
            ok(L(R`On suppose $0\le u_n\le 2$. Alors $2\le u_n+2\le 4$ et, $\sqrt{\ }$ étant croissante sur $[0,+\infty[$, $\sqrt{2}\le u_{n+1}\le 2$.`, R`Assume $0\le u_n\le 2$. Then $2\le u_n+2\le 4$ and, since $\sqrt{\ }$ is increasing on $[0,+\infty[$, $\sqrt{2}\le u_{n+1}\le 2$.`, R`نفترض أن $0\le u_n\le 2$. إذن $2\le u_n+2\le 4$، وبما أن $\sqrt{\ }$ تزايدية على $[0,+\infty[$ فإن $\sqrt{2}\le u_{n+1}\le 2$.`)),
            no(L(R`On vérifie $u_0$, $u_1$, $u_2$ et $u_3$ : tous sont entre $0$ et $2$, donc c’est vrai pour tout $n$.`, R`Check $u_0$, $u_1$, $u_2$ and $u_3$: all lie between $0$ and $2$, so it holds for every $n$.`, R`نتحقق من $u_0$ و$u_1$ و$u_2$ و$u_3$: كلها بين $0$ و$2$، إذن الخاصية صحيحة لكل $n$.`), L(R`Ce sont des vérifications, pas une hérédité : rien ne relie $u_n$ à $u_{n+1}$.`, R`These are checks, not an inductive step: nothing links $u_n$ to $u_{n+1}$.`, R`هذه مجرد تحققات وليست توريثا: لا شيء يربط $u_n$ بـ $u_{n+1}$.`), 'few-terms'),
            no(L(R`On suppose $0\le u_n\le 2$ pour tout $n$, donc $0\le u_{n+1}\le 2$.`, R`Assume $0\le u_n\le 2$ for every $n$, so $0\le u_{n+1}\le 2$.`, R`نفترض أن $0\le u_n\le 2$ لكل $n$، إذن $0\le u_{n+1}\le 2$.`), L(R`Supposer la propriété « pour tout $n$ », c’est supposer ce qu’on veut démontrer.`, R`Assuming the property “for every $n$” assumes what you want to prove.`, R`افتراض الخاصية «لكل $n$» هو افتراض ما نريد البرهان عليه.`), 'induction-logic')
          ],
          answer: 1,
          explanation: L(R`L’hérédité fixe un $n$, suppose la propriété au rang $n$, et utilise la relation de récurrence (ici la croissance de la racine carrée) pour l’obtenir au rang $n+1$.`, R`The inductive step fixes one $n$, assumes the property at rank $n$, and uses the recurrence (here, the square root being increasing) to get it at rank $n+1$.`, R`التوريث يثبت $n$ معينا، ويفترض الخاصية في الرتبة $n$، ثم يستعمل العلاقة الترجعية (هنا تزايد دالة الجذر) للحصول عليها في الرتبة $n+1$.`)
        }
      ],
      apply: [
        {
          id: 'c4-a1', difficulty: 2,
          skill: L('Encadrer une suite explicite', 'Bounding an explicit sequence', 'تأطير متتالية صريحة'),
          stem: L(R`$u_n=\dfrac{2n+3}{n+1}$ pour $n\ge 0$. Quel encadrement est vrai pour tout $n\in\mathbb{N}$ ?`, R`$u_n=\dfrac{2n+3}{n+1}$ for $n\ge 0$. Which bound holds for every $n\in\mathbb{N}$?`, R`$u_n=\dfrac{2n+3}{n+1}$ لكل $n\ge 0$. أي تأطير صحيح لكل $n\in\mathbb{N}$؟`),
          options: [
            ok(same(R`$2< u_n\le 3$`)),
            no(same(R`$0\le u_n\le 2$`), L(R`$u_0=3>2$.`, R`$u_0=3>2$.`, R`$u_0=3>2$.`), 'few-terms'),
            no(same(R`$2\le u_n<3$`), L(R`$u_0=3$ : l’inégalité $u_n<3$ est fausse au rang $0$.`, R`$u_0=3$: the inequality $u_n<3$ fails at rank $0$.`, R`$u_0=3$: المتفاوتة $u_n<3$ خاطئة في الرتبة $0$.`), 'algebra'),
            no(same(R`$1< u_n\le 2$`), L(R`$u_n=2+\frac{1}{n+1}>2$ pour tout $n$.`, R`$u_n=2+\frac{1}{n+1}>2$ for every $n$.`, R`$u_n=2+\frac{1}{n+1}>2$ لكل $n$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$u_n=\dfrac{2(n+1)+1}{n+1}=2+\dfrac{1}{n+1}$. Comme $0<\dfrac{1}{n+1}\le 1$, on obtient $2< u_n\le 3$, l’égalité $u_n=3$ ayant lieu pour $n=0$.`, R`$u_n=\dfrac{2(n+1)+1}{n+1}=2+\dfrac{1}{n+1}$. Since $0<\dfrac{1}{n+1}\le 1$, we get $2< u_n\le 3$, with $u_n=3$ at $n=0$.`, R`$u_n=\dfrac{2(n+1)+1}{n+1}=2+\dfrac{1}{n+1}$. وبما أن $0<\dfrac{1}{n+1}\le 1$ نحصل على $2< u_n\le 3$، والتساوي $u_n=3$ يتحقق عندما $n=0$.`)
        },
        {
          id: 'c4-a2', difficulty: 3,
          skill: L('Choisir un majorant qui passe l’hérédité', 'Choosing a bound that survives the inductive step', 'اختيار مكبور يصلح للتوريث'),
          stem: L(R`$u_0=1$ et $u_{n+1}=\frac{1}{2}u_n+2$. Pour quelles valeurs de $M$ l’implication « $u_n\le M\Rightarrow u_{n+1}\le M$ » est-elle vraie quelle que soit la valeur de $u_n\le M$ ?`, R`$u_0=1$ and $u_{n+1}=\frac{1}{2}u_n+2$. For which values of $M$ is the implication “$u_n\le M\Rightarrow u_{n+1}\le M$” true whatever the value $u_n\le M$?`, R`$u_0=1$ و$u_{n+1}=\frac{1}{2}u_n+2$. من أجل أي قيم لـ $M$ يكون الاستلزام «$u_n\le M\Rightarrow u_{n+1}\le M$» صحيحا مهما كانت قيمة $u_n\le M$؟`),
          options: [
            ok(same(R`$M\ge 4$`)),
            no(same(R`$M\le 4$`), L(R`Avec $M=2$ et $u_n=2$ : $u_{n+1}=3>2$. Le sens est inversé.`, R`With $M=2$ and $u_n=2$: $u_{n+1}=3>2$. The direction is reversed.`, R`مع $M=2$ و$u_n=2$: $u_{n+1}=3>2$. الاتجاه معكوس.`), 'algebra'),
            no(L(R`$M=2$ seulement`, R`only $M=2$`, R`فقط $M=2$`), L(R`$u_n=2$ donne $u_{n+1}=3$, qui dépasse $2$.`, R`$u_n=2$ gives $u_{n+1}=3$, which exceeds $2$.`, R`$u_n=2$ يعطي $u_{n+1}=3$ الذي يتجاوز $2$.`), 'algebra'),
            no(L(R`Tout réel $M\ge 1$`, R`Any real $M\ge 1$`, R`كل عدد حقيقي $M\ge 1$`), L(R`$M\ge 1$ assure l’initialisation ($u_0=1$), pas l’hérédité. Avec $M=3$ et $u_n=3$ : $u_{n+1}=\frac{7}{2}>3$.`, R`$M\ge 1$ handles the base case ($u_0=1$), not the inductive step. With $M=3$ and $u_n=3$: $u_{n+1}=\frac{7}{2}>3$.`, R`$M\ge 1$ يضمن التحقق ($u_0=1$) وليس التوريث. مع $M=3$ و$u_n=3$: $u_{n+1}=\frac{7}{2}>3$.`), 'induction-logic')
          ],
          answer: 0,
          explanation: L(R`Si $u_n\le M$, alors $u_{n+1}\le\frac{1}{2}M+2$. Il faut $\frac{1}{2}M+2\le M$, soit $M\ge 4$ (et pour $u_n=M$ la borne est atteinte, donc la condition est nécessaire). Comme $u_0=1\le 4$, on obtient $u_n\le 4$ pour tout $n$.`, R`If $u_n\le M$, then $u_{n+1}\le\frac{1}{2}M+2$. We need $\frac{1}{2}M+2\le M$, i.e. $M\ge 4$ (and $u_n=M$ reaches that bound, so the condition is necessary). Since $u_0=1\le 4$, we get $u_n\le 4$ for every $n$.`, R`إذا كان $u_n\le M$ فإن $u_{n+1}\le\frac{1}{2}M+2$. يجب أن يكون $\frac{1}{2}M+2\le M$ أي $M\ge 4$ (ومن أجل $u_n=M$ يتم بلوغ هذا الحد، فالشرط ضروري). وبما أن $u_0=1\le 4$ نحصل على $u_n\le 4$ لكل $n$.`)
        }
      ],
      mastery: [
        {
          id: 'c4-m1', difficulty: 3,
          skill: L('Bornée, monotone, convergente : distinguer', 'Bounded, monotone, convergent: telling them apart', 'التمييز بين المحدودة والرتيبة والمتقاربة'),
          stem: L(R`$u_n=\dfrac{(-1)^n\,n}{n+1}$ pour $n\ge 0$. Quelle affirmation est vraie ?`, R`$u_n=\dfrac{(-1)^n\,n}{n+1}$ for $n\ge 0$. Which statement is true?`, R`$u_n=\dfrac{(-1)^n\,n}{n+1}$ لكل $n\ge 0$. أي عبارة صحيحة؟`),
          options: [
            ok(L('Elle est bornée et non monotone.', 'It is bounded and not monotone.', 'هي محدودة وغير رتيبة.')),
            no(L('Elle est bornée, donc convergente.', 'It is bounded, so it converges.', 'هي محدودة إذن متقاربة.'), L(R`« Bornée donc convergente » est faux : les termes pairs s’approchent de $1$ et les impairs de $-1$.`, R`“Bounded, so convergent” is false: even terms approach $1$ and odd terms approach $-1$.`, R`«محدودة إذن متقاربة» خطأ: الحدود الزوجية تقترب من $1$ والفردية من $-1$.`), 'bounded-convergent'),
            no(L('Elle n’est pas bornée car elle oscille.', 'It is not bounded because it oscillates.', 'غير محدودة لأنها تتذبذب.'), L(R`Osciller n’empêche pas d’être bornée : $|u_n|=\frac{n}{n+1}<1$.`, R`Oscillating doesn’t stop it being bounded: $|u_n|=\frac{n}{n+1}<1$.`, R`التذبذب لا يمنع المحدودية: $|u_n|=\frac{n}{n+1}<1$.`), 'monotone-bound'),
            no(L(R`Elle est croissante et majorée par $1$.`, R`It is increasing and bounded above by $1$.`, R`هي تزايدية ومكبورة بـ $1$.`), L(R`$u_1=-\frac{1}{2}< u_0=0< u_2=\frac{2}{3}$ : elle n’est pas croissante.`, R`$u_1=-\frac{1}{2}< u_0=0< u_2=\frac{2}{3}$: it is not increasing.`, R`$u_1=-\frac{1}{2}< u_0=0< u_2=\frac{2}{3}$: ليست تزايدية.`), 'monotone-bound')
          ],
          answer: 0,
          explanation: L(R`$|u_n|=\dfrac{n}{n+1}<1$, donc $-1< u_n<1$ : bornée. Mais $u_0=0$, $u_1=-\frac{1}{2}$, $u_2=\frac{2}{3}$ : le sens change, elle n’est pas monotone.`, R`$|u_n|=\dfrac{n}{n+1}<1$, so $-1< u_n<1$: bounded. But $u_0=0$, $u_1=-\frac{1}{2}$, $u_2=\frac{2}{3}$: the direction changes, so it is not monotone.`, R`$|u_n|=\dfrac{n}{n+1}<1$ إذن $-1< u_n<1$: محدودة. لكن $u_0=0$ و$u_1=-\frac{1}{2}$ و$u_2=\frac{2}{3}$: المنحى يتغير، فهي غير رتيبة.`)
        },
        {
          id: 'c4-m2', difficulty: 3,
          skill: L('Minorer par récurrence avec une identité', 'Bounding below by induction using an identity', 'التصغير بالترجع باستعمال متطابقة'),
          stem: L(R`$u_0=3$ et $u_{n+1}=\dfrac{u_n^2+4}{2u_n}$. Pour prouver $u_n\ge 2$ par récurrence, l’hérédité repose sur :`, R`$u_0=3$ and $u_{n+1}=\dfrac{u_n^2+4}{2u_n}$. To prove $u_n\ge 2$ by induction, the inductive step relies on:`, R`$u_0=3$ و$u_{n+1}=\dfrac{u_n^2+4}{2u_n}$. للبرهان بالترجع على أن $u_n\ge 2$، يعتمد التوريث على:`),
          options: [
            ok(same(R`$u_{n+1}-2=\dfrac{(u_n-2)^2}{2u_n}\ge 0$, car $u_n\ge 2>0$`)),
            no(same(R`$u_{n+1}-2=\dfrac{(u_n+2)^2}{2u_n}\ge 0$`), L(R`$u_n^2+4-4u_n=(u_n-2)^2$, pas $(u_n+2)^2$.`, R`$u_n^2+4-4u_n=(u_n-2)^2$, not $(u_n+2)^2$.`, R`$u_n^2+4-4u_n=(u_n-2)^2$ وليس $(u_n+2)^2$.`), 'algebra'),
            no(same(R`$u_{n+1}-2=\dfrac{u_n-2}{2}\ge 0$`), L(R`La différence n’est pas affine en $u_n$ : il faut réduire au même dénominateur $2u_n$.`, R`The difference is not linear in $u_n$: put everything over the common denominator $2u_n$.`, R`الفرق ليس تآلفيا بالنسبة لـ $u_n$: يجب التوحيد على المقام $2u_n$.`), 'algebra'),
            no(L(R`$u_{n+1}\ge u_n$, donc $u_{n+1}\ge u_n\ge 2$.`, R`$u_{n+1}\ge u_n$, so $u_{n+1}\ge u_n\ge 2$.`, R`$u_{n+1}\ge u_n$، إذن $u_{n+1}\ge u_n\ge 2$.`), L(R`Rien ne prouve que la suite croît, et c’est faux : $u_1=\frac{13}{6}<3$.`, R`Nothing shows the sequence increases, and it doesn’t: $u_1=\frac{13}{6}<3$.`, R`لا شيء يبين أن المتتالية تزايدية، وهذا خطأ: $u_1=\frac{13}{6}<3$.`), 'induction-logic')
          ],
          answer: 0,
          explanation: L(R`$u_{n+1}-2=\dfrac{u_n^2+4-4u_n}{2u_n}=\dfrac{(u_n-2)^2}{2u_n}$. Si $u_n\ge 2$, le dénominateur est positif et le numérateur est un carré : $u_{n+1}\ge 2$. Avec $u_0=3\ge 2$, la récurrence conclut.`, R`$u_{n+1}-2=\dfrac{u_n^2+4-4u_n}{2u_n}=\dfrac{(u_n-2)^2}{2u_n}$. If $u_n\ge 2$, the denominator is positive and the numerator is a square: $u_{n+1}\ge 2$. With $u_0=3\ge 2$, induction finishes the proof.`, R`$u_{n+1}-2=\dfrac{u_n^2+4-4u_n}{2u_n}=\dfrac{(u_n-2)^2}{2u_n}$. إذا كان $u_n\ge 2$ فالمقام موجب والبسط مربع: $u_{n+1}\ge 2$. ومع $u_0=3\ge 2$ يكتمل البرهان بالترجع.`)
        }
      ]
    }
  };

  /* ───────── c5 · Suites arithmétiques et géométriques ───────── */
  S.concepts.c5 = {
    sci: L(
      R`<p><strong>Arithmétique de raison $r$</strong> : $u_{n+1}=u_n+r$ pour tout $n$.</p>
<ul>
<li>Terme général : $u_n=u_p+(n-p)r$, en particulier $u_n=u_0+nr$ ou $u_n=u_1+(n-1)r$.</li>
<li>Somme de $u_p$ à $u_n$ : $N\times\dfrac{u_p+u_n}{2}$ avec $N=n-p+1$ termes (pas $n-p$).</li>
<li>Variations : $r>0$ strictement croissante, $r<0$ strictement décroissante, $r=0$ constante.</li>
</ul>
<p><strong>Géométrique de raison $q$</strong> : $u_{n+1}=q\,u_n$ pour tout $n$.</p>
<ul>
<li>Terme général : $u_n=u_p\,q^{\,n-p}$, en particulier $u_n=u_0q^n$ ou $u_n=u_1q^{\,n-1}$.</li>
<li>Somme de $u_p$ à $u_n$ ($q\ne 1$) : $u_p\,\dfrac{1-q^{\,n-p+1}}{1-q}$ ; en particulier $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$. Si $q=1$ : $N\times u_p$.</li>
</ul>
<p><strong>Comportement de $u_n=u_0q^n$</strong> (cas $u_0>0$ du cours ; pour $u_0<0$, tout s’inverse puisque $u_n=-|u_0|q^n$) :</p>
<ul>
<li>$q>1$ : croissante, $u_n\to+\infty$ ;</li>
<li>$0< q<1$ : $q^n\to 0$, donc $u_n\to 0$ ;</li>
<li>$-1< q<0$ : signe alterné et $u_n\to 0$ ;</li>
<li>$q\le -1$ : $q=-1$ alterne entre deux valeurs ; $q<-1$ alterne avec une amplitude croissante, sans limite.</li>
</ul>
<p><strong>Faux amis.</strong> « Raison négative » ne veut pas dire « décroissante » : le signe alterne. Et $\dfrac{u_{n+1}}{u_n}$ n’est utilisable que si $u_n\ne 0$ : pour reconnaître une suite géométrique, préfère montrer $u_{n+1}=q\,u_n$ avec $q$ indépendant de $n$.</p>`,
      R`<p><strong>Arithmetic with common difference $r$</strong>: $u_{n+1}=u_n+r$ for every $n$.</p>
<ul>
<li>General term: $u_n=u_p+(n-p)r$, in particular $u_n=u_0+nr$ or $u_n=u_1+(n-1)r$.</li>
<li>Sum from $u_p$ to $u_n$: $N\times\dfrac{u_p+u_n}{2}$ with $N=n-p+1$ terms (not $n-p$).</li>
<li>Monotonicity: $r>0$ strictly increasing, $r<0$ strictly decreasing, $r=0$ constant.</li>
</ul>
<p><strong>Geometric with ratio $q$</strong>: $u_{n+1}=q\,u_n$ for every $n$.</p>
<ul>
<li>General term: $u_n=u_p\,q^{\,n-p}$, in particular $u_n=u_0q^n$ or $u_n=u_1q^{\,n-1}$.</li>
<li>Sum from $u_p$ to $u_n$ ($q\ne 1$): $u_p\,\dfrac{1-q^{\,n-p+1}}{1-q}$; in particular $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$. If $q=1$: $N\times u_p$.</li>
</ul>
<p><strong>Behaviour of $u_n=u_0q^n$</strong> (the course’s case $u_0>0$; for $u_0<0$ everything flips, since $u_n=-|u_0|q^n$):</p>
<ul>
<li>$q>1$: increasing, $u_n\to+\infty$;</li>
<li>$0< q<1$: $q^n\to 0$, so $u_n\to 0$;</li>
<li>$-1< q<0$: alternating sign and $u_n\to 0$;</li>
<li>$q\le -1$: $q=-1$ alternates between two values; $q<-1$ alternates with growing size and has no limit.</li>
</ul>
<p><strong>False friends.</strong> “Negative ratio” does not mean “decreasing”: the sign alternates. And $\dfrac{u_{n+1}}{u_n}$ only works if $u_n\ne 0$: to recognise a geometric sequence, prefer showing $u_{n+1}=q\,u_n$ with $q$ independent of $n$.</p>`,
      R`<p><strong>متتالية حسابية أساسها $r$</strong>: $u_{n+1}=u_n+r$ لكل $n$.</p>
<ul>
<li>الحد العام: $u_n=u_p+(n-p)r$، وخاصة $u_n=u_0+nr$ أو $u_n=u_1+(n-1)r$.</li>
<li>المجموع من $u_p$ إلى $u_n$: $N\times\dfrac{u_p+u_n}{2}$ حيث $N=n-p+1$ هو عدد الحدود (وليس $n-p$).</li>
<li>التغيرات: $r>0$ تزايدية قطعا، $r<0$ تناقصية قطعا، $r=0$ ثابتة.</li>
</ul>
<p><strong>متتالية هندسية أساسها $q$</strong>: $u_{n+1}=q\,u_n$ لكل $n$.</p>
<ul>
<li>الحد العام: $u_n=u_p\,q^{\,n-p}$، وخاصة $u_n=u_0q^n$ أو $u_n=u_1q^{\,n-1}$.</li>
<li>المجموع من $u_p$ إلى $u_n$ (مع $q\ne 1$): $u_p\,\dfrac{1-q^{\,n-p+1}}{1-q}$؛ وخاصة $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$. إذا كان $q=1$: $N\times u_p$.</li>
</ul>
<p><strong>سلوك $u_n=u_0q^n$</strong> (حالة $u_0>0$ كما في الدرس؛ وإذا كان $u_0<0$ ينعكس كل شيء لأن $u_n=-|u_0|q^n$):</p>
<ul>
<li>$q>1$: تزايدية و$u_n\to+\infty$؛</li>
<li>$0< q<1$: $q^n\to 0$ إذن $u_n\to 0$؛</li>
<li>$-1< q<0$: إشارة متناوبة و$u_n\to 0$؛</li>
<li>$q\le -1$: إذا كان $q=-1$ تتناوب بين قيمتين؛ وإذا كان $q<-1$ تتناوب بسعة متزايدة وليس لها نهاية.</li>
</ul>
<p><strong>انتبه.</strong> «أساس سالب» لا يعني «تناقصية»: الإشارة تتناوب. والخارج $\dfrac{u_{n+1}}{u_n}$ لا يستعمل إلا إذا كان $u_n\ne 0$: للتعرف على متتالية هندسية، الأفضل أن نبين أن $u_{n+1}=q\,u_n$ حيث $q$ لا يتعلق بـ $n$.</p>`
    ),
    child: L(
      R`<p><strong>Arithmétique = une tirelire.</strong> Chaque semaine tu ajoutes la même somme, par exemple 5 dirhams. Après $n$ semaines : départ $+\,5n$. Ajouter un nombre positif fait toujours monter.</p>
<p><strong>Géométrique = une photocopieuse.</strong> À chaque étape tu <em>multiplies</em> par le même nombre $q$.</p>
<ul>
<li>$q=2$ : la pile double à chaque fois, elle grandit très vite.</li>
<li>$q=\frac{1}{2}$ : elle est coupée en deux à chaque fois, elle se rapproche de $0$ sans jamais l’atteindre.</li>
<li>$q$ négatif : c’est une <strong>balançoire</strong>. Un coup à droite (positif), un coup à gauche (négatif). Elle ne descend pas : elle change de côté.</li>
</ul>
<p>Pour additionner $1+2+3+\dots+10$, plie la liste en deux : $1+10$, $2+9$, … chaque paire fait $11$, et il y a $5$ paires. C’est la formule « nombre de termes × (premier + dernier) ÷ 2 ».</p>`,
      R`<p><strong>Arithmetic = a piggy bank.</strong> Each week you add the same amount, say 5 dirhams. After $n$ weeks: start $+\,5n$. Adding a positive number always makes it go up.</p>
<p><strong>Geometric = a photocopier.</strong> At each step you <em>multiply</em> by the same number $q$.</p>
<ul>
<li>$q=2$: the pile doubles every time and grows very fast.</li>
<li>$q=\frac{1}{2}$: it is cut in half every time, getting closer to $0$ without ever reaching it.</li>
<li>Negative $q$: it’s a <strong>swing</strong>. Once to the right (positive), once to the left (negative). It doesn’t go down: it switches sides.</li>
</ul>
<p>To add $1+2+3+\dots+10$, fold the list in half: $1+10$, $2+9$, … each pair makes $11$, and there are $5$ pairs. That’s the formula “number of terms × (first + last) ÷ 2”.</p>`,
      R`<p><strong>الحسابية = حصالة.</strong> كل أسبوع تضيف نفس المبلغ، مثلا 5 دراهم. بعد $n$ أسبوعا: المبلغ الأول $+\,5n$. إضافة عدد موجب تجعلها تصعد دائما.</p>
<p><strong>الهندسية = آلة نسخ.</strong> في كل مرحلة <em>تضرب</em> في نفس العدد $q$.</p>
<ul>
<li>$q=2$: الكومة تتضاعف كل مرة وتكبر بسرعة كبيرة.</li>
<li>$q=\frac{1}{2}$: تقسم إلى نصفين كل مرة، وتقترب من $0$ دون أن تصل إليه.</li>
<li>$q$ سالب: إنها <strong>أرجوحة</strong>. مرة إلى اليمين (موجب) ومرة إلى اليسار (سالب). لا تنزل، بل تغير الجهة.</li>
</ul>
<p>لجمع $1+2+3+\dots+10$ اطو القائمة إلى نصفين: $1+10$ و$2+9$ و… كل زوج يعطي $11$، وهناك $5$ أزواج. هذه هي صيغة «عدد الحدود × (الأول + الأخير) ÷ 2».</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c5-u1', difficulty: 1,
          skill: L('Raison négative et monotonie', 'Negative ratio and monotonicity', 'الأساس السالب والرتابة'),
          stem: L(R`$u_0=1$ et $u_{n+1}=-2u_n$. La suite $(u_n)$ est-elle décroissante ?`, R`$u_0=1$ and $u_{n+1}=-2u_n$. Is $(u_n)$ decreasing?`, R`$u_0=1$ و$u_{n+1}=-2u_n$. هل المتتالية $(u_n)$ تناقصية؟`),
          options: [
            no(L('Oui, car sa raison est négative.', 'Yes, because its ratio is negative.', 'نعم، لأن أساسها سالب.'), L(R`$u_1=-2< u_2=4$ : elle remonte. Une raison négative fait alterner le signe.`, R`$u_1=-2< u_2=4$: it goes back up. A negative ratio makes the sign alternate.`, R`$u_1=-2< u_2=4$: تصعد من جديد. الأساس السالب يجعل الإشارة تتناوب.`), 'negative-ratio'),
            ok(L('Non : son signe alterne, elle n’est ni croissante ni décroissante.', 'No: its sign alternates, so it is neither increasing nor decreasing.', 'لا: إشارتها تتناوب، فهي لا تزايدية ولا تناقصية.')),
            no(L(R`Oui, car $|q|=2>1$.`, R`Yes, because $|q|=2>1$.`, R`نعم، لأن $|q|=2>1$.`), L(R`$|q|>1$ décrit la taille des termes, pas leur sens de variation.`, R`$|q|>1$ describes the size of the terms, not their direction.`, R`$|q|>1$ يصف حجم الحدود وليس منحى تغيرها.`), 'negative-ratio'),
            no(L(R`Non, elle est croissante car $|u_n|$ augmente.`, R`No, it is increasing because $|u_n|$ grows.`, R`لا، هي تزايدية لأن $|u_n|$ يتزايد.`), L(R`C’est $|u_n|$ qui croît, pas $u_n$ : $u_1=-2< u_0=1$.`, R`It is $|u_n|$ that grows, not $u_n$: $u_1=-2< u_0=1$.`, R`$|u_n|$ هو الذي يتزايد وليس $u_n$: $u_1=-2< u_0=1$.`), 'negative-ratio')
          ],
          answer: 1,
          explanation: L(R`$u_n=(-2)^n$ : $1, -2, 4, -8, \dots$ La suite descend puis monte à chaque étape. Elle n’est pas monotone.`, R`$u_n=(-2)^n$: $1, -2, 4, -8, \dots$ It goes down then up at every step, so it is not monotone.`, R`$u_n=(-2)^n$: $1, -2, 4, -8, \dots$ تنزل ثم تصعد في كل خطوة، فهي ليست رتيبة.`)
        },
        {
          id: 'c5-u2', difficulty: 2,
          skill: L('Reconnaître une suite géométrique', 'Recognising a geometric sequence', 'التعرف على متتالية هندسية'),
          stem: L(R`Quelle démarche prouve qu’une suite $(u_n)$ est géométrique ?`, R`Which approach proves that a sequence $(u_n)$ is geometric?`, R`أي طريقة تبرهن أن متتالية $(u_n)$ هندسية؟`),
          options: [
            no(L(R`Vérifier que $\dfrac{u_1}{u_0}=\dfrac{u_2}{u_1}$.`, R`Check that $\dfrac{u_1}{u_0}=\dfrac{u_2}{u_1}$.`, R`التحقق من أن $\dfrac{u_1}{u_0}=\dfrac{u_2}{u_1}$.`), L(R`Trois termes ne suffisent pas : $1, 2, 4, 7$ vérifie $\frac{u_1}{u_0}=\frac{u_2}{u_1}=2$ mais $\frac{u_3}{u_2}\ne 2$. La preuve doit couvrir tout $n$.`, R`Three terms aren’t enough: $1, 2, 4, 7$ has $\frac{u_1}{u_0}=\frac{u_2}{u_1}=2$ but $\frac{u_3}{u_2}\ne 2$. The proof must cover every $n$.`, R`ثلاثة حدود لا تكفي: $1, 2, 4, 7$ تحقق $\frac{u_1}{u_0}=\frac{u_2}{u_1}=2$ لكن $\frac{u_3}{u_2}\ne 2$. يجب أن يشمل البرهان كل $n$.`), 'geometric-test'),
            ok(L(R`Montrer qu’il existe $q$ indépendant de $n$ tel que $u_{n+1}=q\,u_n$ pour tout $n$.`, R`Show there is $q$ independent of $n$ with $u_{n+1}=q\,u_n$ for every $n$.`, R`نبين أنه يوجد $q$ لا يتعلق بـ $n$ بحيث $u_{n+1}=q\,u_n$ لكل $n$.`)),
            no(L(R`Calculer $\dfrac{u_{n+1}}{u_n}$, sans autre précaution.`, R`Compute $\dfrac{u_{n+1}}{u_n}$, with no further care.`, R`حساب $\dfrac{u_{n+1}}{u_n}$ دون أي احتياط.`), L(R`Ce quotient n’existe que si $u_n\ne 0$ pour tout $n$, ce qu’il faut justifier d’abord.`, R`The ratio only exists if $u_n\ne 0$ for every $n$, which must be justified first.`, R`هذا الخارج لا يوجد إلا إذا كان $u_n\ne 0$ لكل $n$، ويجب تبرير ذلك أولا.`), 'ratio-sign'),
            no(L(R`Vérifier que $u_n$ s’écrit comme une puissance de $n$.`, R`Check that $u_n$ is a power of $n$.`, R`التحقق من أن $u_n$ قوة لـ $n$.`), L(R`$n^2$ est une puissance de $n$ mais pas une suite géométrique ; c’est $q^n$ qui compte, avec $n$ en exposant.`, R`$n^2$ is a power of $n$ but not geometric; what matters is $q^n$, with $n$ in the exponent.`, R`$n^2$ قوة لـ $n$ لكنها ليست هندسية؛ المهم هو $q^n$ حيث $n$ في الأس.`), 'geometric-test')
          ],
          answer: 1,
          explanation: L(R`La définition est $u_{n+1}=q\,u_n$ pour <em>tout</em> $n$, avec $q$ constant. Cette forme ne demande pas $u_n\ne 0$, contrairement au quotient.`, R`The definition is $u_{n+1}=q\,u_n$ for <em>every</em> $n$, with $q$ constant. Unlike the ratio, this form does not need $u_n\ne 0$.`, R`التعريف هو $u_{n+1}=q\,u_n$ <em>لكل</em> $n$ مع $q$ ثابت. هذه الصيغة لا تتطلب $u_n\ne 0$، عكس الخارج.`)
        },
        {
          id: 'c5-u3', difficulty: 2,
          skill: L('Somme géométrique', 'Geometric sum', 'مجموع هندسي'),
          stem: L(R`Pour $q\ne 1$, que vaut $1+q+q^2+\dots+q^n$ ?`, R`For $q\ne 1$, what is $1+q+q^2+\dots+q^n$?`, R`من أجل $q\ne 1$، ما قيمة $1+q+q^2+\dots+q^n$؟`),
          options: [
            no(same(R`$\dfrac{1-q^n}{1-q}$`), L(R`Cette formule compte $n$ termes ; or de $q^0$ à $q^n$ il y en a $n+1$.`, R`This formula counts $n$ terms, but from $q^0$ to $q^n$ there are $n+1$.`, R`هذه الصيغة تحسب $n$ حدا، بينما من $q^0$ إلى $q^n$ يوجد $n+1$ حدا.`), 'count-terms'),
            ok(same(R`$\dfrac{1-q^{n+1}}{1-q}$`)),
            no(same(R`$\dfrac{q^{n+1}-1}{1-q}$`), L(R`Le signe est faux : c’est $\frac{q^{n+1}-1}{q-1}$ ou $\frac{1-q^{n+1}}{1-q}$, pas un mélange.`, R`The sign is wrong: it is $\frac{q^{n+1}-1}{q-1}$ or $\frac{1-q^{n+1}}{1-q}$, not a mix of both.`, R`الإشارة خاطئة: الصيغة هي $\frac{q^{n+1}-1}{q-1}$ أو $\frac{1-q^{n+1}}{1-q}$ وليس خليطا بينهما.`), 'sum-formula'),
            no(same(R`$(n+1)\,q$`), L(R`Ce serait vrai si tous les termes valaient $q$ ; ils valent $1, q, q^2, \dots$`, R`That would hold if every term were $q$; they are $1, q, q^2, \dots$`, R`يصح هذا لو كانت كل الحدود تساوي $q$، بينما هي $1, q, q^2, \dots$`), 'sum-formula')
          ],
          answer: 1,
          explanation: L(R`Si $S=1+q+\dots+q^n$, alors $S-qS=1-q^{n+1}$, d’où $S=\dfrac{1-q^{n+1}}{1-q}$. Il y a $n+1$ termes, d’où l’exposant $n+1$.`, R`If $S=1+q+\dots+q^n$, then $S-qS=1-q^{n+1}$, so $S=\dfrac{1-q^{n+1}}{1-q}$. There are $n+1$ terms, hence the exponent $n+1$.`, R`إذا كان $S=1+q+\dots+q^n$ فإن $S-qS=1-q^{n+1}$، ومنه $S=\dfrac{1-q^{n+1}}{1-q}$. يوجد $n+1$ حدا، ومن هنا الأس $n+1$.`)
        }
      ],
      apply: [
        {
          id: 'c5-a1', difficulty: 2,
          skill: L('Somme arithmétique', 'Arithmetic sum', 'مجموع حسابي'),
          stem: L(R`$(u_n)$ est arithmétique avec $u_2=7$ et $u_9=28$. Calculer $S=u_2+u_3+\dots+u_9$.`, R`$(u_n)$ is arithmetic with $u_2=7$ and $u_9=28$. Compute $S=u_2+u_3+\dots+u_9$.`, R`$(u_n)$ متتالية حسابية بحيث $u_2=7$ و$u_9=28$. احسب $S=u_2+u_3+\dots+u_9$.`),
          options: [
            ok(same('$140$')),
            no(same(R`$122{,}5$`), L(R`On a pris $7$ termes ($9-2$) au lieu de $8$.`, R`This uses $7$ terms ($9-2$) instead of $8$.`, R`تم أخذ $7$ حدود ($9-2$) بدل $8$.`), 'count-terms'),
            no(same(R`$157{,}5$`), L(R`On a pris $9$ termes ; de $u_2$ à $u_9$ il y en a $9-2+1=8$.`, R`This uses $9$ terms; from $u_2$ to $u_9$ there are $9-2+1=8$.`, R`تم أخذ $9$ حدود؛ من $u_2$ إلى $u_9$ يوجد $9-2+1=8$.`), 'count-terms'),
            no(same('$280$'), L(R`On a oublié de diviser par $2$ : la formule est $N\times\frac{\text{premier}+\text{dernier}}{2}$.`, R`You forgot to divide by $2$: the formula is $N\times\frac{\text{first}+\text{last}}{2}$.`, R`نسيت القسمة على $2$: الصيغة هي $N\times\frac{\text{الأول}+\text{الأخير}}{2}$.`), 'sum-formula')
          ],
          answer: 0,
          explanation: L(R`$N=9-2+1=8$ termes, donc $S=8\times\dfrac{7+28}{2}=8\times 17{,}5=140$. (La raison, $r=\frac{28-7}{7}=3$, n’est même pas nécessaire.)`, R`$N=9-2+1=8$ terms, so $S=8\times\dfrac{7+28}{2}=8\times 17.5=140$. (The common difference $r=\frac{28-7}{7}=3$ isn’t even needed.)`, R`$N=9-2+1=8$ حدود، إذن $S=8\times\dfrac{7+28}{2}=8\times 17{,}5=140$. (الأساس $r=\frac{28-7}{7}=3$ ليس ضروريا هنا.)`)
        },
        {
          id: 'c5-a2', difficulty: 2,
          skill: L('Somme géométrique', 'Geometric sum', 'مجموع هندسي'),
          stem: L(R`$(u_n)_{n\ge 1}$ est géométrique avec $u_1=3$ et $q=2$. Calculer $S=u_1+u_2+\dots+u_6$.`, R`$(u_n)_{n\ge 1}$ is geometric with $u_1=3$ and $q=2$. Compute $S=u_1+u_2+\dots+u_6$.`, R`$(u_n)_{n\ge 1}$ متتالية هندسية بحيث $u_1=3$ و$q=2$. احسب $S=u_1+u_2+\dots+u_6$.`),
          options: [
            ok(same('$189$')),
            no(same('$381$'), L(R`$381=3(2^7-1)$ compte $7$ termes ; de $u_1$ à $u_6$ il y en a $6$.`, R`$381=3(2^7-1)$ counts $7$ terms; from $u_1$ to $u_6$ there are $6$.`, R`$381=3(2^7-1)$ يحسب $7$ حدود، بينما من $u_1$ إلى $u_6$ يوجد $6$.`), 'count-terms'),
            no(same('$93$'), L(R`$93=3(2^5-1)$ ne compte que $5$ termes.`, R`$93=3(2^5-1)$ only counts $5$ terms.`, R`$93=3(2^5-1)$ يحسب $5$ حدود فقط.`), 'count-terms'),
            no(same('$192$'), L(R`$192=3\times 2^6$ : il manque le « $-1$ » de $3\times(2^6-1)$.`, R`$192=3\times 2^6$: the “$-1$” in $3\times(2^6-1)$ is missing.`, R`$192=3\times 2^6$: ينقص «$-1$» في $3\times(2^6-1)$.`), 'sum-formula')
          ],
          answer: 0,
          explanation: L(R`$S=u_1\,\dfrac{1-q^6}{1-q}=3\times\dfrac{1-64}{1-2}=3\times 63=189$. Contrôle : $3+6+12+24+48+96=189$.`, R`$S=u_1\,\dfrac{1-q^6}{1-q}=3\times\dfrac{1-64}{1-2}=3\times 63=189$. Check: $3+6+12+24+48+96=189$.`, R`$S=u_1\,\dfrac{1-q^6}{1-q}=3\times\dfrac{1-64}{1-2}=3\times 63=189$. تحقق: $3+6+12+24+48+96=189$.`)
        }
      ],
      mastery: [
        {
          id: 'c5-m1', difficulty: 3,
          skill: L('Identifier raison et premier terme', 'Finding the ratio and first term', 'تحديد الأساس والحد الأول'),
          stem: L(R`$u_n=\dfrac{5\cdot 3^{\,n+1}}{2^{2n}}$ pour $n\ge 0$. Que peut-on dire de $(u_n)$ ?`, R`$u_n=\dfrac{5\cdot 3^{\,n+1}}{2^{2n}}$ for $n\ge 0$. What can you say about $(u_n)$?`, R`$u_n=\dfrac{5\cdot 3^{\,n+1}}{2^{2n}}$ لكل $n\ge 0$. ماذا يمكن أن نقول عن $(u_n)$؟`),
          options: [
            ok(L(R`Géométrique de raison $\frac{3}{4}$, avec $u_0=15$`, R`Geometric with ratio $\frac{3}{4}$ and $u_0=15$`, R`هندسية أساسها $\frac{3}{4}$ وحدها الأول $u_0=15$`)),
            no(L(R`Géométrique de raison $\frac{3}{2}$, avec $u_0=15$`, R`Geometric with ratio $\frac{3}{2}$ and $u_0=15$`, R`هندسية أساسها $\frac{3}{2}$ و$u_0=15$`), L(R`$2^{2n}=4^n$, pas $2^n$.`, R`$2^{2n}=4^n$, not $2^n$.`, R`$2^{2n}=4^n$ وليس $2^n$.`), 'sign-power'),
            no(L(R`Géométrique de raison $\frac{3}{4}$, avec $u_0=5$`, R`Geometric with ratio $\frac{3}{4}$ and $u_0=5$`, R`هندسية أساسها $\frac{3}{4}$ و$u_0=5$`), L(R`$3^{n+1}=3\times 3^n$ : le facteur $3$ passe dans le premier terme, $u_0=5\times 3=15$.`, R`$3^{n+1}=3\times 3^n$: the extra factor $3$ goes into the first term, $u_0=5\times 3=15$.`, R`$3^{n+1}=3\times 3^n$: العامل $3$ يدخل في الحد الأول، $u_0=5\times 3=15$.`), 'sign-power'),
            no(L(R`Arithmétique de raison $\frac{3}{4}$`, R`Arithmetic with common difference $\frac{3}{4}$`, R`حسابية أساسها $\frac{3}{4}$`), L(R`On multiplie par $\frac{3}{4}$ d’un terme au suivant, on n’ajoute pas.`, R`Each term is multiplied by $\frac{3}{4}$, not increased by it.`, R`كل حد يضرب في $\frac{3}{4}$ ولا يضاف إليه.`), 'geometric-test')
          ],
          answer: 0,
          explanation: L(R`$u_n=\dfrac{5\times 3\times 3^n}{4^n}=15\left(\dfrac{3}{4}\right)^n$, donc $u_{n+1}=\frac{3}{4}u_n$ : géométrique de raison $\frac{3}{4}$ et $u_0=15$.`, R`$u_n=\dfrac{5\times 3\times 3^n}{4^n}=15\left(\dfrac{3}{4}\right)^n$, so $u_{n+1}=\frac{3}{4}u_n$: geometric with ratio $\frac{3}{4}$ and $u_0=15$.`, R`$u_n=\dfrac{5\times 3\times 3^n}{4^n}=15\left(\dfrac{3}{4}\right)^n$، إذن $u_{n+1}=\frac{3}{4}u_n$: هندسية أساسها $\frac{3}{4}$ و$u_0=15$.`)
        },
        {
          id: 'c5-m2', difficulty: 3,
          skill: L('Variations d’une suite géométrique', 'Monotonicity of a geometric sequence', 'تغيرات متتالية هندسية'),
          stem: L(R`$u_n=-2\left(\dfrac{3}{2}\right)^n$. Quel est le comportement de $(u_n)$ ?`, R`$u_n=-2\left(\dfrac{3}{2}\right)^n$. How does $(u_n)$ behave?`, R`$u_n=-2\left(\dfrac{3}{2}\right)^n$. ما هو سلوك $(u_n)$؟`),
          options: [
            ok(L(R`Décroissante, et $u_n\to-\infty$`, R`Decreasing, and $u_n\to-\infty$`, R`تناقصية و$u_n\to-\infty$`)),
            no(L(R`Croissante car $q>1$, et $u_n\to+\infty$`, R`Increasing because $q>1$, and $u_n\to+\infty$`, R`تزايدية لأن $q>1$ و$u_n\to+\infty$`), L(R`$q>1$ donne une suite croissante seulement si $u_0>0$. Ici $u_0=-2<0$.`, R`$q>1$ gives an increasing sequence only if $u_0>0$. Here $u_0=-2<0$.`, R`$q>1$ يعطي متتالية تزايدية فقط إذا كان $u_0>0$. هنا $u_0=-2<0$.`), 'variation-q'),
            no(L(R`Croissante, et $u_n\to-\infty$`, R`Increasing, and $u_n\to-\infty$`, R`تزايدية و$u_n\to-\infty$`), L(R`Une suite croissante ne peut pas tendre vers $-\infty$ ; ici $u_1=-3< u_0=-2$.`, R`An increasing sequence can’t tend to $-\infty$; here $u_1=-3< u_0=-2$.`, R`متتالية تزايدية لا يمكن أن تؤول إلى $-\infty$؛ هنا $u_1=-3< u_0=-2$.`), 'variation-q'),
            no(L(R`Décroissante, et $u_n\to 0$`, R`Decreasing, and $u_n\to 0$`, R`تناقصية و$u_n\to 0$`), L(R`$q^n\to 0$ seulement si $|q|<1$ ; ici $q=\frac{3}{2}>1$.`, R`$q^n\to 0$ only if $|q|<1$; here $q=\frac{3}{2}>1$.`, R`$q^n\to 0$ فقط إذا كان $|q|<1$؛ هنا $q=\frac{3}{2}>1$.`), 'variation-q')
          ],
          answer: 0,
          explanation: L(R`$u_{n+1}-u_n=u_n(q-1)=\frac{1}{2}u_n<0$ car $u_n<0$ : la suite est strictement décroissante. Et $\left(\frac{3}{2}\right)^n\to+\infty$, multiplié par $-2$ : $u_n\to-\infty$.`, R`$u_{n+1}-u_n=u_n(q-1)=\frac{1}{2}u_n<0$ since $u_n<0$: strictly decreasing. And $\left(\frac{3}{2}\right)^n\to+\infty$, times $-2$: $u_n\to-\infty$.`, R`$u_{n+1}-u_n=u_n(q-1)=\frac{1}{2}u_n<0$ لأن $u_n<0$: المتتالية تناقصية قطعا. و$\left(\frac{3}{2}\right)^n\to+\infty$، مضروبا في $-2$: $u_n\to-\infty$.`)
        }
      ]
    }
  };

  /* ───────── c6 · Suite auxiliaire ───────── */
  S.concepts.c6 = {
    sci: L(
      R`<p>On étudie $u_{n+1}=a\,u_n+b$ (suite arithmético-géométrique).</p>
<p><strong>Cas $a=1$</strong> : $u_{n+1}=u_n+b$, la suite est arithmétique de raison $b$.</p>
<p><strong>Cas $a\ne 1$</strong>, méthode en deux étapes :</p>
<ol>
<li><strong>Point fixe</strong> : chercher $\ell$ tel que $\ell=a\ell+b$, soit $\ell=\dfrac{b}{1-a}$.</li>
<li><strong>Suite auxiliaire</strong> : poser $v_n=u_n-\ell$. En soustrayant les deux égalités $u_{n+1}=au_n+b$ et $\ell=a\ell+b$ :
$$v_{n+1}=a\,u_n+b-\ell=a(u_n-\ell)=a\,v_n .$$
$(v_n)$ est géométrique de raison $a$ : $v_n=a^n v_0$.</li>
</ol>
<p><strong>Résultat à retenir :</strong>
$$u_n=\ell+a^n\,(u_0-\ell).$$</p>
<p>Exemple : $u_0=1$, $u_{n+1}=\frac{1}{2}u_n+2$. Alors $\ell=4$, $v_0=-3$ et $u_n=4-3\left(\frac{1}{2}\right)^n$.</p>
<p>Attention : $\ell$ sert d’outil de calcul. Le fait que $\ell=a\ell+b$ ne prouve pas que $u_n\to\ell$ ; cela dépend de $a^n$ (chapitre des limites).</p>`,
      R`<p>We study $u_{n+1}=a\,u_n+b$ (an affine recurrence).</p>
<p><strong>Case $a=1$</strong>: $u_{n+1}=u_n+b$, the sequence is arithmetic with common difference $b$.</p>
<p><strong>Case $a\ne 1$</strong>, a two-step method:</p>
<ol>
<li><strong>Fixed point</strong>: find $\ell$ with $\ell=a\ell+b$, i.e. $\ell=\dfrac{b}{1-a}$.</li>
<li><strong>Auxiliary sequence</strong>: set $v_n=u_n-\ell$. Subtracting the two equalities $u_{n+1}=au_n+b$ and $\ell=a\ell+b$:
$$v_{n+1}=a\,u_n+b-\ell=a(u_n-\ell)=a\,v_n .$$
$(v_n)$ is geometric with ratio $a$: $v_n=a^n v_0$.</li>
</ol>
<p><strong>Key result:</strong>
$$u_n=\ell+a^n\,(u_0-\ell).$$</p>
<p>Example: $u_0=1$, $u_{n+1}=\frac{1}{2}u_n+2$. Then $\ell=4$, $v_0=-3$ and $u_n=4-3\left(\frac{1}{2}\right)^n$.</p>
<p>Careful: $\ell$ is a computing tool. The fact that $\ell=a\ell+b$ does not prove $u_n\to\ell$; that depends on $a^n$ (see the limits chapter).</p>`,
      R`<p>ندرس $u_{n+1}=a\,u_n+b$.</p>
<p><strong>حالة $a=1$</strong>: $u_{n+1}=u_n+b$، المتتالية حسابية أساسها $b$.</p>
<p><strong>حالة $a\ne 1$</strong>، طريقة من مرحلتين:</p>
<ol>
<li><strong>النقطة الصامدة</strong>: نبحث عن $\ell$ بحيث $\ell=a\ell+b$، أي $\ell=\dfrac{b}{1-a}$.</li>
<li><strong>المتتالية المساعدة</strong>: نضع $v_n=u_n-\ell$. بطرح المتساويتين $u_{n+1}=au_n+b$ و$\ell=a\ell+b$:
$$v_{n+1}=a\,u_n+b-\ell=a(u_n-\ell)=a\,v_n .$$
إذن $(v_n)$ هندسية أساسها $a$: $v_n=a^n v_0$.</li>
</ol>
<p><strong>النتيجة التي يجب حفظها:</strong>
$$u_n=\ell+a^n\,(u_0-\ell).$$</p>
<p>مثال: $u_0=1$ و$u_{n+1}=\frac{1}{2}u_n+2$. إذن $\ell=4$ و$v_0=-3$ و$u_n=4-3\left(\frac{1}{2}\right)^n$.</p>
<p>انتبه: $\ell$ أداة للحساب. كون $\ell=a\ell+b$ لا يبرهن على أن $u_n\to\ell$؛ ذلك يتعلق بـ $a^n$ (فصل النهايات).</p>`
    ),
    child: L(
      R`<p>Imagine un chien attaché à un piquet planté au point $\ell$. À chaque étape, le chien se déplace selon la règle $u_{n+1}=au_n+b$.</p>
<p>Suivre le chien directement est compliqué. L’astuce : regarder plutôt <strong>la distance entre le chien et le piquet</strong>, c’est $v_n=u_n-\ell$.</p>
<p>Et là, miracle : à chaque étape, cette distance est simplement <strong>multipliée par $a$</strong>. Plus d’addition qui gêne, juste une multiplication, comme une photocopieuse.</p>
<p>Le piquet, on le trouve en cherchant l’endroit où le chien resterait immobile : là où $\ell=a\ell+b$.</p>`,
      R`<p>Imagine a dog tied to a stake planted at the point $\ell$. At each step the dog moves by the rule $u_{n+1}=au_n+b$.</p>
<p>Following the dog directly is messy. The trick: watch <strong>the distance between the dog and the stake</strong> instead. That is $v_n=u_n-\ell$.</p>
<p>And then, magic: at each step that distance is simply <strong>multiplied by $a$</strong>. No more annoying addition, just a multiplication, like a photocopier.</p>
<p>You find the stake by looking for the spot where the dog would stay still: where $\ell=a\ell+b$.</p>`,
      R`<p>تخيل كلبا مربوطا بوتد مغروس في النقطة $\ell$. في كل خطوة يتحرك الكلب حسب القاعدة $u_{n+1}=au_n+b$.</p>
<p>تتبع الكلب مباشرة أمر معقد. الحيلة: ننظر بدل ذلك إلى <strong>المسافة بين الكلب والوتد</strong>، أي $v_n=u_n-\ell$.</p>
<p>وهنا المفاجأة: في كل خطوة، هذه المسافة <strong>تضرب في $a$</strong> فقط. لا جمع مزعج، فقط ضرب، مثل آلة النسخ.</p>
<p>ونجد الوتد بالبحث عن المكان الذي يبقى فيه الكلب ثابتا: حيث $\ell=a\ell+b$.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c6-u1', difficulty: 2,
          skill: L('Comprendre la suite auxiliaire', 'Why the auxiliary sequence works', 'فهم دور المتتالية المساعدة'),
          stem: L(R`Pourquoi pose-t-on $v_n=u_n-\ell$ avec $\ell=a\ell+b$ ?`, R`Why set $v_n=u_n-\ell$ with $\ell=a\ell+b$?`, R`لماذا نضع $v_n=u_n-\ell$ حيث $\ell=a\ell+b$؟`),
          options: [
            no(L(R`Pour que $(v_n)$ soit arithmétique.`, R`So that $(v_n)$ is arithmetic.`, R`لكي تكون $(v_n)$ حسابية.`), L(R`On obtient $v_{n+1}=a\,v_n$ : c’est une multiplication, donc une suite géométrique.`, R`We get $v_{n+1}=a\,v_n$: a multiplication, so a geometric sequence.`, R`نحصل على $v_{n+1}=a\,v_n$: ضرب، إذن متتالية هندسية.`), 'geometric-test'),
            ok(L(R`Parce qu’alors $v_{n+1}=a\,v_n$ : le terme constant $b$ disparaît.`, R`Because then $v_{n+1}=a\,v_n$: the constant term $b$ disappears.`, R`لأنه حينئذ $v_{n+1}=a\,v_n$: الحد الثابت $b$ يختفي.`)),
            no(L(R`Parce que $\ell$ est la limite de $(u_n)$.`, R`Because $\ell$ is the limit of $(u_n)$.`, R`لأن $\ell$ هي نهاية $(u_n)$.`), L(R`$\ell$ n’est la limite que si $|a|<1$ ; la méthode marche pour tout $a\ne 1$, par exemple $a=3$.`, R`$\ell$ is the limit only if $|a|<1$; the method works for any $a\ne 1$, e.g. $a=3$.`, R`$\ell$ نهاية فقط إذا كان $|a|<1$؛ والطريقة صالحة لكل $a\ne 1$، مثلا $a=3$.`), 'fixed-point-limit'),
            no(L(R`Pour que $(v_n)$ soit constante.`, R`So that $(v_n)$ is constant.`, R`لكي تكون $(v_n)$ ثابتة.`), L(R`$(v_n)$ n’est constante que si $v_0=0$, c’est-à-dire $u_0=\ell$.`, R`$(v_n)$ is constant only if $v_0=0$, that is $u_0=\ell$.`, R`$(v_n)$ ثابتة فقط إذا كان $v_0=0$ أي $u_0=\ell$.`), 'aux-initial')
          ],
          answer: 1,
          explanation: L(R`$v_{n+1}=u_{n+1}-\ell=(au_n+b)-(a\ell+b)=a(u_n-\ell)=a\,v_n$. Le choix de $\ell$ est exactement ce qui fait disparaître $b$.`, R`$v_{n+1}=u_{n+1}-\ell=(au_n+b)-(a\ell+b)=a(u_n-\ell)=a\,v_n$. Choosing $\ell$ this way is exactly what removes $b$.`, R`$v_{n+1}=u_{n+1}-\ell=(au_n+b)-(a\ell+b)=a(u_n-\ell)=a\,v_n$. اختيار $\ell$ بهذه الطريقة هو بالضبط ما يحذف $b$.`)
        },
        {
          id: 'c6-u2', difficulty: 1,
          skill: L('Cas $a=1$', 'The case $a=1$', 'حالة $a=1$'),
          stem: L(R`Pour $u_{n+1}=u_n-4$, que donne la méthode du point fixe ?`, R`For $u_{n+1}=u_n-4$, what does the fixed-point method give?`, R`بالنسبة لـ $u_{n+1}=u_n-4$، ماذا تعطي طريقة النقطة الصامدة؟`),
          options: [
            no(same(R`$\ell=\dfrac{-4}{1-1}$`), L(R`Division par zéro : l’équation $\ell=\ell-4$ n’a pas de solution.`, R`Division by zero: the equation $\ell=\ell-4$ has no solution.`, R`قسمة على صفر: المعادلة $\ell=\ell-4$ ليس لها حل.`), 'a-equals-1'),
            ok(L(R`Elle ne s’applique pas ($a=1$) : la suite est arithmétique de raison $-4$.`, R`It doesn’t apply ($a=1$): the sequence is arithmetic with common difference $-4$.`, R`لا تطبق ($a=1$): المتتالية حسابية أساسها $-4$.`)),
            no(same(R`$\ell=-4$`), L(R`$\ell=-4$ vérifierait $-4=-4-4$, ce qui est faux.`, R`$\ell=-4$ would mean $-4=-4-4$, which is false.`, R`$\ell=-4$ يعني $-4=-4-4$ وهذا خطأ.`), 'a-equals-1'),
            no(same(R`$\ell=0$`), L(R`$0=0-4$ est faux. Aucun réel n’est point fixe.`, R`$0=0-4$ is false. No real number is a fixed point.`, R`$0=0-4$ خطأ. لا يوجد أي عدد حقيقي يمثل نقطة صامدة.`), 'a-equals-1')
          ],
          answer: 1,
          explanation: L(R`Avec $a=1$, $\ell=\ell+b$ impose $b=0$. Ici $b=-4\ne 0$ : pas de point fixe, mais on n’en a pas besoin, la suite est directement arithmétique : $u_n=u_0-4n$.`, R`With $a=1$, $\ell=\ell+b$ forces $b=0$. Here $b=-4\ne 0$: no fixed point, but none is needed, the sequence is arithmetic: $u_n=u_0-4n$.`, R`مع $a=1$، المعادلة $\ell=\ell+b$ تفرض $b=0$. هنا $b=-4\ne 0$: لا توجد نقطة صامدة، ولا نحتاجها، فالمتتالية حسابية مباشرة: $u_n=u_0-4n$.`)
        },
        {
          id: 'c6-u3', difficulty: 2,
          skill: L('Identifier la suite auxiliaire', 'Identifying the auxiliary sequence', 'تحديد المتتالية المساعدة'),
          stem: L(R`$u_{n+1}=3u_n-4$ et $v_n=u_n-2$. La suite $(v_n)$ est :`, R`$u_{n+1}=3u_n-4$ and $v_n=u_n-2$. The sequence $(v_n)$ is:`, R`$u_{n+1}=3u_n-4$ و$v_n=u_n-2$. المتتالية $(v_n)$:`),
          options: [
            ok(L(R`géométrique de raison $3$`, R`geometric with ratio $3$`, R`هندسية أساسها $3$`)),
            no(L(R`géométrique de raison $-4$`, R`geometric with ratio $-4$`, R`هندسية أساسها $-4$`), L(R`La raison de $(v_n)$ est le coefficient $a$ devant $u_n$, pas la constante $b$.`, R`The ratio of $(v_n)$ is the coefficient $a$ in front of $u_n$, not the constant $b$.`, R`أساس $(v_n)$ هو المعامل $a$ أمام $u_n$ وليس الثابتة $b$.`), 'aux-initial'),
            no(L(R`arithmétique de raison $-4$`, R`arithmetic with common difference $-4$`, R`حسابية أساسها $-4$`), L(R`On multiplie par $3$ : $v_{n+1}=3v_n$.`, R`It is multiplied by $3$: $v_{n+1}=3v_n$.`, R`نضرب في $3$: $v_{n+1}=3v_n$.`), 'geometric-test'),
            no(L(R`géométrique de raison $\frac{1}{3}$`, R`geometric with ratio $\frac{1}{3}$`, R`هندسية أساسها $\frac{1}{3}$`), L(R`$v_{n+1}=3v_n$, pas $v_n=3v_{n+1}$.`, R`$v_{n+1}=3v_n$, not $v_n=3v_{n+1}$.`, R`$v_{n+1}=3v_n$ وليس $v_n=3v_{n+1}$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`Le point fixe vérifie $\ell=3\ell-4$, donc $\ell=2$ : c’est bien la constante utilisée. Alors $v_{n+1}=3u_n-4-2=3(u_n-2)=3v_n$.`, R`The fixed point satisfies $\ell=3\ell-4$, so $\ell=2$: exactly the constant used. Then $v_{n+1}=3u_n-4-2=3(u_n-2)=3v_n$.`, R`النقطة الصامدة تحقق $\ell=3\ell-4$ إذن $\ell=2$: وهي بالضبط الثابتة المستعملة. إذن $v_{n+1}=3u_n-4-2=3(u_n-2)=3v_n$.`)
        }
      ],
      apply: [
        {
          id: 'c6-a1', difficulty: 2,
          skill: L('Forme explicite par la suite auxiliaire', 'Explicit form via the auxiliary sequence', 'الصيغة الصريحة بواسطة المتتالية المساعدة'),
          stem: L(R`$u_0=5$ et $u_{n+1}=\frac{1}{2}u_n+1$. Quelle est l’expression de $u_n$ ?`, R`$u_0=5$ and $u_{n+1}=\frac{1}{2}u_n+1$. What is $u_n$?`, R`$u_0=5$ و$u_{n+1}=\frac{1}{2}u_n+1$. ما هو تعبير $u_n$؟`),
          options: [
            ok(same(R`$u_n=2+3\left(\dfrac{1}{2}\right)^n$`)),
            no(same(R`$u_n=2+5\left(\dfrac{1}{2}\right)^n$`), L(R`Le coefficient de $a^n$ est $v_0=u_0-\ell=3$, pas $u_0$. Ici $u_0$ vaudrait $7$.`, R`The coefficient of $a^n$ is $v_0=u_0-\ell=3$, not $u_0$. This gives $u_0=7$.`, R`معامل $a^n$ هو $v_0=u_0-\ell=3$ وليس $u_0$. هنا نحصل على $u_0=7$.`), 'aux-initial'),
            no(same(R`$u_n=2-3\left(\dfrac{1}{2}\right)^n$`), L(R`$v_0=5-2=+3$ ; ici $u_0$ vaudrait $-1$.`, R`$v_0=5-2=+3$; this gives $u_0=-1$.`, R`$v_0=5-2=+3$؛ هنا نحصل على $u_0=-1$.`), 'algebra'),
            no(same(R`$u_n=5+2\left(\dfrac{1}{2}\right)^n$`), L(R`Les rôles de $\ell$ et de $u_0$ sont échangés : ici $u_0$ vaudrait $7$.`, R`The roles of $\ell$ and $u_0$ are swapped: this gives $u_0=7$.`, R`تم تبادل دوري $\ell$ و$u_0$: هنا نحصل على $u_0=7$.`), 'aux-initial')
          ],
          answer: 0,
          explanation: L(R`$\ell=\dfrac{1}{1-\frac{1}{2}}=2$, $v_0=5-2=3$, donc $u_n=2+3\left(\frac{1}{2}\right)^n$. Contrôle : $u_0=5$, $u_1=\frac{7}{2}=\frac{5}{2}+1$.`, R`$\ell=\dfrac{1}{1-\frac{1}{2}}=2$, $v_0=5-2=3$, so $u_n=2+3\left(\frac{1}{2}\right)^n$. Check: $u_0=5$, $u_1=\frac{7}{2}=\frac{5}{2}+1$.`, R`$\ell=\dfrac{1}{1-\frac{1}{2}}=2$ و$v_0=5-2=3$، إذن $u_n=2+3\left(\frac{1}{2}\right)^n$. تحقق: $u_0=5$ و$u_1=\frac{7}{2}=\frac{5}{2}+1$.`)
        },
        {
          id: 'c6-a2', difficulty: 3,
          skill: L('Raison négative dans la suite auxiliaire', 'Negative ratio in the auxiliary sequence', 'أساس سالب في المتتالية المساعدة'),
          stem: L(R`$u_0=0$ et $u_{n+1}=-2u_n+3$. Calculer $u_5$.`, R`$u_0=0$ and $u_{n+1}=-2u_n+3$. Compute $u_5$.`, R`$u_0=0$ و$u_{n+1}=-2u_n+3$. احسب $u_5$.`),
          options: [
            ok(same('$33$')),
            no(same('$-31$'), L(R`C’est $1+(-2)^5$ : le signe de $v_0=u_0-\ell=-1$ a été oublié.`, R`That is $1+(-2)^5$: the sign of $v_0=u_0-\ell=-1$ was lost.`, R`هذا هو $1+(-2)^5$: تم إهمال إشارة $v_0=u_0-\ell=-1$.`), 'aux-initial'),
            no(same('$-33$'), L(R`$(-2)^5=-32$ et $-(-32)=+32$ : $u_5=1+32$.`, R`$(-2)^5=-32$ and $-(-32)=+32$: $u_5=1+32$.`, R`$(-2)^5=-32$ و$-(-32)=+32$: $u_5=1+32$.`), 'sign-power'),
            no(same('$31$'), L(R`$\ell=\frac{3}{1-(-2)}=1$, pas $-1$ : $u_5=\ell-(-2)^5=1+32$.`, R`$\ell=\frac{3}{1-(-2)}=1$, not $-1$: $u_5=\ell-(-2)^5=1+32$.`, R`$\ell=\frac{3}{1-(-2)}=1$ وليس $-1$: $u_5=\ell-(-2)^5=1+32$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$\ell=\dfrac{3}{1-(-2)}=1$, $v_0=0-1=-1$, donc $u_n=1-(-2)^n$ et $u_5=1-(-32)=33$. Contrôle par récurrence : $0, 3, -3, 9, -15, 33$.`, R`$\ell=\dfrac{3}{1-(-2)}=1$, $v_0=0-1=-1$, so $u_n=1-(-2)^n$ and $u_5=1-(-32)=33$. Check by iterating: $0, 3, -3, 9, -15, 33$.`, R`$\ell=\dfrac{3}{1-(-2)}=1$ و$v_0=0-1=-1$، إذن $u_n=1-(-2)^n$ و$u_5=1-(-32)=33$. تحقق بالتكرار: $0, 3, -3, 9, -15, 33$.`)
        }
      ],
      mastery: [
        {
          id: 'c6-m1', difficulty: 3,
          skill: L('Somme d’une suite arithmético-géométrique', 'Sum of an affine-recurrence sequence', 'مجموع حدود متتالية من الشكل $au_n+b$'),
          stem: L(R`$u_0=2$ et $u_{n+1}=\frac{2}{3}u_n+1$. Que vaut $S_n=u_0+u_1+\dots+u_n$ ?`, R`$u_0=2$ and $u_{n+1}=\frac{2}{3}u_n+1$. What is $S_n=u_0+u_1+\dots+u_n$?`, R`$u_0=2$ و$u_{n+1}=\frac{2}{3}u_n+1$. ما قيمة $S_n=u_0+u_1+\dots+u_n$؟`),
          options: [
            ok(same(R`$3n+3\left(\dfrac{2}{3}\right)^{n+1}$`)),
            no(same(R`$3(n+1)-3\left(\dfrac{2}{3}\right)^{n+1}$`), L(R`Pour $n=0$ on trouverait $3-2=1$, alors que $S_0=u_0=2$. Le terme $3(n+1)$ doit être suivi de $-3\left(1-\left(\frac{2}{3}\right)^{n+1}\right)$.`, R`For $n=0$ this gives $3-2=1$, but $S_0=u_0=2$. After $3(n+1)$ you must subtract $3\left(1-\left(\frac{2}{3}\right)^{n+1}\right)$.`, R`من أجل $n=0$ نحصل على $3-2=1$، بينما $S_0=u_0=2$. بعد $3(n+1)$ يجب طرح $3\left(1-\left(\frac{2}{3}\right)^{n+1}\right)$.`), 'sum-formula'),
            no(same(R`$3n+2\left(\dfrac{2}{3}\right)^{n+1}$`), L(R`Pour $n=0$ on trouverait $\frac{4}{3}\ne 2$. La somme géométrique $\sum\left(\frac{2}{3}\right)^k$ se divise par $1-\frac{2}{3}=\frac{1}{3}$, d’où un facteur $3$.`, R`For $n=0$ this gives $\frac{4}{3}\ne 2$. The geometric sum $\sum\left(\frac{2}{3}\right)^k$ is divided by $1-\frac{2}{3}=\frac{1}{3}$, which produces a factor $3$.`, R`من أجل $n=0$ نحصل على $\frac{4}{3}\ne 2$. المجموع الهندسي $\sum\left(\frac{2}{3}\right)^k$ يقسم على $1-\frac{2}{3}=\frac{1}{3}$، ومن هنا العامل $3$.`), 'sum-formula'),
            no(same(R`$3(n+1)-\left(\dfrac{2}{3}\right)^{n+1}$`), L(R`Pour $n=0$ on trouverait $\frac{7}{3}\ne 2$ : le facteur $\frac{1}{1-\frac{2}{3}}=3$ manque.`, R`For $n=0$ this gives $\frac{7}{3}\ne 2$: the factor $\frac{1}{1-\frac{2}{3}}=3$ is missing.`, R`من أجل $n=0$ نحصل على $\frac{7}{3}\ne 2$: ينقص العامل $\frac{1}{1-\frac{2}{3}}=3$.`), 'sum-formula')
          ],
          answer: 0,
          explanation: L(R`$\ell=3$, $v_0=-1$, donc $u_k=3-\left(\frac{2}{3}\right)^k$. Alors $S_n=3(n+1)-\dfrac{1-\left(\frac{2}{3}\right)^{n+1}}{1-\frac{2}{3}}=3(n+1)-3+3\left(\frac{2}{3}\right)^{n+1}=3n+3\left(\frac{2}{3}\right)^{n+1}$. Contrôle : $S_0=2$, $S_1=2+\frac{7}{3}=\frac{13}{3}$.`, R`$\ell=3$, $v_0=-1$, so $u_k=3-\left(\frac{2}{3}\right)^k$. Then $S_n=3(n+1)-\dfrac{1-\left(\frac{2}{3}\right)^{n+1}}{1-\frac{2}{3}}=3(n+1)-3+3\left(\frac{2}{3}\right)^{n+1}=3n+3\left(\frac{2}{3}\right)^{n+1}$. Check: $S_0=2$, $S_1=2+\frac{7}{3}=\frac{13}{3}$.`, R`$\ell=3$ و$v_0=-1$، إذن $u_k=3-\left(\frac{2}{3}\right)^k$. ومنه $S_n=3(n+1)-\dfrac{1-\left(\frac{2}{3}\right)^{n+1}}{1-\frac{2}{3}}=3(n+1)-3+3\left(\frac{2}{3}\right)^{n+1}=3n+3\left(\frac{2}{3}\right)^{n+1}$. تحقق: $S_0=2$ و$S_1=2+\frac{7}{3}=\frac{13}{3}$.`)
        },
        {
          id: 'c6-m2', difficulty: 2,
          skill: L('Suite constante et point fixe', 'Constant sequence and fixed point', 'المتتالية الثابتة والنقطة الصامدة'),
          stem: L(R`$u_{n+1}=\frac{1}{2}u_n+3$. Pour quelle valeur de $u_0$ la suite est-elle constante ?`, R`$u_{n+1}=\frac{1}{2}u_n+3$. For which value of $u_0$ is the sequence constant?`, R`$u_{n+1}=\frac{1}{2}u_n+3$. من أجل أي قيمة لـ $u_0$ تكون المتتالية ثابتة؟`),
          options: [
            ok(same('$6$')),
            no(same('$3$'), L(R`Avec $u_0=3$ : $u_1=\frac{3}{2}+3=\frac{9}{2}\ne 3$.`, R`With $u_0=3$: $u_1=\frac{3}{2}+3=\frac{9}{2}\ne 3$.`, R`مع $u_0=3$: $u_1=\frac{3}{2}+3=\frac{9}{2}\ne 3$.`), 'aux-initial'),
            no(same('$0$'), L(R`Avec $u_0=0$ : $u_1=3\ne 0$.`, R`With $u_0=0$: $u_1=3\ne 0$.`, R`مع $u_0=0$: $u_1=3\ne 0$.`), 'initial-term'),
            no(same(R`$\dfrac{3}{2}$`), L(R`$\ell=\frac{b}{1-a}=\frac{3}{1/2}=6$ : on divise par $1-a$, on ne multiplie pas par $a$.`, R`$\ell=\frac{b}{1-a}=\frac{3}{1/2}=6$: divide by $1-a$, don’t multiply by $a$.`, R`$\ell=\frac{b}{1-a}=\frac{3}{1/2}=6$: نقسم على $1-a$ ولا نضرب في $a$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$u_n=\ell+a^n(u_0-\ell)$ est constante si et seulement si $u_0-\ell=0$. Ici $\ell=\dfrac{3}{1-\frac{1}{2}}=6$, donc $u_0=6$.`, R`$u_n=\ell+a^n(u_0-\ell)$ is constant if and only if $u_0-\ell=0$. Here $\ell=\dfrac{3}{1-\frac{1}{2}}=6$, so $u_0=6$.`, R`$u_n=\ell+a^n(u_0-\ell)$ ثابتة إذا وفقط إذا كان $u_0-\ell=0$. هنا $\ell=\dfrac{3}{1-\frac{1}{2}}=6$، إذن $u_0=6$.`)
        }
      ]
    }
  };
})(window.SUITES);
