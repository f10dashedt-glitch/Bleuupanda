/* Concepts 1–3: definition, explicit/recursive, monotonicity. Pre-authored, verified by suites/tools/verify.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── c1 · Qu'est-ce qu'une suite ? ───────── */
  S.concepts.c1 = {
    sci: L(
      R`<p>Une <strong>suite numérique</strong> est une application définie sur une partie $I$ de $\mathbb{N}$ et à valeurs dans $\mathbb{R}$ :</p>
$$u : I \to \mathbb{R},\qquad n \longmapsto u_n .$$
<p>Le réel $u_n$ est le <strong>terme de rang</strong> (ou d’indice) $n$. La suite tout entière se note $(u_n)_{n\in I}$, souvent $(u_n)_{n\ge n_0}$ lorsque $I=\{n\in\mathbb{N}\mid n\ge n_0\}$.</p>
<ul>
<li>$(u_n)$ désigne l’objet entier (l’application) ; $u_n$ désigne un seul nombre réel.</li>
<li>L’indice repère une <strong>position</strong>, pas un ordre de calcul : $u_3$ est le terme de rang 3. Si la suite commence à $u_0$, c’est le 4ᵉ terme.</li>
<li>L’ensemble $I$ compte : $u_n=\dfrac{1}{n}$ n’a de sens que pour $n\ge 1$, donc $I=\mathbb{N}^*$.</li>
</ul>`,
      R`<p>A <strong>numerical sequence</strong> is a function defined on a subset $I$ of $\mathbb{N}$ with values in $\mathbb{R}$:</p>
$$u : I \to \mathbb{R},\qquad n \longmapsto u_n .$$
<p>The real number $u_n$ is the <strong>term of rank</strong> (or index) $n$. The whole sequence is written $(u_n)_{n\in I}$, often $(u_n)_{n\ge n_0}$ when $I=\{n\in\mathbb{N}\mid n\ge n_0\}$.</p>
<ul>
<li>$(u_n)$ names the whole object (the function); $u_n$ names a single real number.</li>
<li>The index marks a <strong>position</strong>, not an order of computation: $u_3$ is the term of rank 3. If the sequence starts at $u_0$, it is the 4th term.</li>
<li>The set $I$ matters: $u_n=\dfrac{1}{n}$ only makes sense for $n\ge 1$, so $I=\mathbb{N}^*$.</li>
</ul>`,
      R`<p><strong>المتتالية العددية</strong> هي تطبيق معرف على جزء $I$ من $\mathbb{N}$ وقيمه في $\mathbb{R}$:</p>
$$u : I \to \mathbb{R},\qquad n \longmapsto u_n .$$
<p>العدد الحقيقي $u_n$ هو <strong>الحد ذو الرتبة</strong> $n$ (أو ذو المؤشر $n$). ونرمز للمتتالية كلها بـ $(u_n)_{n\in I}$، وغالبا بـ $(u_n)_{n\ge n_0}$ عندما $I=\{n\in\mathbb{N}\mid n\ge n_0\}$.</p>
<ul>
<li>$(u_n)$ يدل على الكائن كله (التطبيق)، أما $u_n$ فهو عدد حقيقي واحد.</li>
<li>المؤشر يحدد <strong>موقعا</strong> وليس ترتيب الحساب: $u_3$ هو الحد ذو الرتبة 3، وإذا بدأت المتتالية من $u_0$ فهو الحد الرابع.</li>
<li>مجموعة التعريف $I$ مهمة: $u_n=\dfrac{1}{n}$ لا معنى له إلا إذا كان $n\ge 1$، إذن $I=\mathbb{N}^*$.</li>
</ul>`
    ),
    child: L(
      R`<p>Imagine une rangée de casiers numérotés $0, 1, 2, 3, \dots$ Dans chaque casier, on range <strong>un seul</strong> nombre.</p>
<ul>
<li>Le numéro écrit sur la porte, c’est le rang $n$.</li>
<li>Le nombre rangé à l’intérieur, c’est $u_n$.</li>
<li>Toute la rangée de casiers, c’est la suite $(u_n)$.</li>
</ul>
<p>Si on commence à compter au casier $0$, le casier n°3 est le <strong>quatrième</strong> casier. Le numéro sur la porte ne change jamais, même si tu ouvres les casiers dans le désordre.</p>
<p>Et parfois certains casiers n’existent pas : avec $u_n=\dfrac{1}{n}$, le casier $0$ serait une division par zéro, alors la rangée commence au casier $1$.</p>`,
      R`<p>Picture a row of lockers numbered $0, 1, 2, 3, \dots$ Each locker holds <strong>exactly one</strong> number.</p>
<ul>
<li>The number painted on the door is the rank $n$.</li>
<li>The number stored inside is $u_n$.</li>
<li>The whole row of lockers is the sequence $(u_n)$.</li>
</ul>
<p>If you start counting at locker $0$, locker no. 3 is the <strong>fourth</strong> locker. The number on the door never changes, even if you open the lockers in a different order.</p>
<p>Sometimes a locker doesn’t exist: with $u_n=\dfrac{1}{n}$, locker $0$ would mean dividing by zero, so the row starts at locker $1$.</p>`,
      R`<p>تخيل صفا من الخزانات مرقمة $0, 1, 2, 3, \dots$ في كل خزانة نضع عددا <strong>واحدا فقط</strong>.</p>
<ul>
<li>الرقم المكتوب على الباب هو الرتبة $n$.</li>
<li>العدد الموجود داخل الخزانة هو $u_n$.</li>
<li>الصف كله هو المتتالية $(u_n)$.</li>
</ul>
<p>إذا بدأنا العد من الخزانة $0$، فالخزانة رقم 3 هي <strong>الرابعة</strong>. والرقم المكتوب على الباب لا يتغير أبدا، حتى لو فتحت الخزانات بترتيب آخر.</p>
<p>وأحيانا بعض الخزانات غير موجودة: مع $u_n=\dfrac{1}{n}$ تكون الخزانة $0$ قسمة على صفر، لذلك يبدأ الصف من الخزانة $1$.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c1-u1', difficulty: 1,
          skill: L('Lire un rang', 'Reading a rank', 'قراءة الرتبة'),
          stem: L(R`La suite $(u_n)_{n\ge 0}$ commence à $u_0$. Quel est le rang de son 10ᵉ terme ?`,
                  R`The sequence $(u_n)_{n\ge 0}$ starts at $u_0$. What is the rank of its 10th term?`,
                  R`المتتالية $(u_n)_{n\ge 0}$ تبدأ من $u_0$. ما هي رتبة حدها العاشر؟`),
          options: [
            no(L('$10$', '$10$', '$10$'),
               L(R`Le rang commence à $0$ : les rangs $0,1,\dots,9$ correspondent déjà à $10$ termes.`, R`Ranks start at $0$: ranks $0,1,\dots,9$ already give $10$ terms.`, R`الرتب تبدأ من $0$: الرتب $0,1,\dots,9$ تعطي $10$ حدود.`), 'rank-position'),
            ok(L('$9$', '$9$', '$9$')),
            no(L('$11$', '$11$', '$11$'),
               L(R`Le décalage va dans l’autre sens : commencer à $0$ fait <em>baisser</em> le rang d’une unité.`, R`The shift goes the other way: starting at $0$ <em>lowers</em> the rank by one.`, R`الإزاحة في الاتجاه المعاكس: البدء من $0$ <em>ينقص</em> الرتبة بواحد.`), 'rank-position'),
            no(L('$1$', '$1$', '$1$'),
               L(R`Le rang ne dépend pas du nombre de chiffres de « 10 » : on compte les positions $0, 1, 2, \dots$`, R`The rank has nothing to do with the digits of “10”: count the positions $0, 1, 2, \dots$`, R`الرتبة لا علاقة لها بأرقام العدد 10: نعد المواقع $0, 1, 2, \dots$`), 'rank-position')
          ],
          answer: 1,
          explanation: L(R`Les termes sont $u_0, u_1, \dots$ : le $k$-ième terme est $u_{k-1}$. Le 10ᵉ terme est donc $u_9$, de rang $9$.`,
                         R`The terms are $u_0, u_1, \dots$: the $k$-th term is $u_{k-1}$. So the 10th term is $u_9$, of rank $9$.`,
                         R`الحدود هي $u_0, u_1, \dots$: الحد ذو الترتيب $k$ هو $u_{k-1}$. إذن الحد العاشر هو $u_9$ ورتبته $9$.`)
        },
        {
          id: 'c1-u2', difficulty: 2,
          skill: L('Déterminer l’ensemble des indices', 'Finding the index set', 'تحديد مجموعة المؤشرات'),
          stem: L(R`On définit $u_n=\sqrt{n-3}$. Quel est le plus petit rang $n_0$ pour lequel $u_{n_0}$ existe ?`,
                  R`Let $u_n=\sqrt{n-3}$. What is the smallest rank $n_0$ for which $u_{n_0}$ exists?`,
                  R`نعتبر $u_n=\sqrt{n-3}$. ما هي أصغر رتبة $n_0$ يكون من أجلها $u_{n_0}$ معرفا؟`),
          options: [
            no(L('$0$', '$0$', '$0$'), L(R`$u_0=\sqrt{-3}$ n’existe pas dans $\mathbb{R}$.`, R`$u_0=\sqrt{-3}$ does not exist in $\mathbb{R}$.`, R`$u_0=\sqrt{-3}$ غير معرف في $\mathbb{R}$.`), 'domain'),
            ok(L('$3$', '$3$', '$3$')),
            no(L('$4$', '$4$', '$4$'), L(R`$u_3=\sqrt{0}=0$ existe : la racine carrée est définie en $0$, l’inégalité est large.`, R`$u_3=\sqrt{0}=0$ exists: the square root is defined at $0$, so the inequality is non-strict.`, R`$u_3=\sqrt{0}=0$ معرف: الجذر المربع معرف في $0$، فالمتفاوتة واسعة.`), 'domain'),
            no(L('$1$', '$1$', '$1$'), L(R`Une suite ne commence pas forcément à $1$ ; et $u_1=\sqrt{-2}$ n’existe pas.`, R`A sequence doesn’t have to start at $1$, and $u_1=\sqrt{-2}$ does not exist.`, R`المتتالية لا تبدأ بالضرورة من $1$، و$u_1=\sqrt{-2}$ غير معرف.`), 'domain')
          ],
          answer: 1,
          explanation: L(R`$u_n$ existe si et seulement si $n-3\ge 0$, c’est-à-dire $n\ge 3$. La suite est $(u_n)_{n\ge 3}$ et $u_3=0$.`,
                         R`$u_n$ exists if and only if $n-3\ge 0$, i.e. $n\ge 3$. The sequence is $(u_n)_{n\ge 3}$ and $u_3=0$.`,
                         R`$u_n$ معرف إذا وفقط إذا كان $n-3\ge 0$ أي $n\ge 3$. المتتالية هي $(u_n)_{n\ge 3}$ و$u_3=0$.`)
        },
        {
          id: 'c1-u3', difficulty: 2,
          skill: L('Distinguer suite et terme', 'Sequence versus term', 'التمييز بين المتتالية والحد'),
          stem: L(R`Laquelle de ces affirmations est correcte ?`, R`Which of these statements is correct?`, R`أي من هذه العبارات صحيحة؟`),
          options: [
            no(L(R`$(u_n)$ et $u_n$ désignent la même chose.`, R`$(u_n)$ and $u_n$ mean the same thing.`, R`$(u_n)$ و$u_n$ يدلان على نفس الشيء.`),
               L(R`$(u_n)$ est une application ; $u_n$ est sa valeur en $n$, un nombre réel. Écrire « $u_n$ est croissante » est un abus.`, R`$(u_n)$ is a function; $u_n$ is its value at $n$, a real number. Saying “$u_n$ is increasing” is an abuse of language.`, R`$(u_n)$ تطبيق، و$u_n$ قيمته عند $n$ وهي عدد حقيقي. قول «$u_n$ تزايدية» تجاوز في التعبير.`), 'sequence-vs-term'),
            ok(L(R`$u_n$ est un réel ; $(u_n)$ est l’application $n\mapsto u_n$.`, R`$u_n$ is a real number; $(u_n)$ is the function $n\mapsto u_n$.`, R`$u_n$ عدد حقيقي، و$(u_n)$ هو التطبيق $n\mapsto u_n$.`)),
            no(L(R`Une suite doit être définie sur tout $\mathbb{N}$.`, R`A sequence must be defined on all of $\mathbb{N}$.`, R`يجب أن تكون المتتالية معرفة على $\mathbb{N}$ كلها.`),
               L(R`Elle est définie sur une <em>partie</em> de $\mathbb{N}$, par exemple $\mathbb{N}^*$ pour $u_n=\frac{1}{n}$.`, R`It is defined on a <em>subset</em> of $\mathbb{N}$, for instance $\mathbb{N}^*$ for $u_n=\frac{1}{n}$.`, R`هي معرفة على <em>جزء</em> من $\mathbb{N}$، مثلا $\mathbb{N}^*$ بالنسبة لـ $u_n=\frac{1}{n}$.`), 'domain'),
            no(L(R`La valeur de $u_5$ dépend de l’ordre dans lequel on calcule les termes.`, R`The value of $u_5$ depends on the order in which the terms are computed.`, R`قيمة $u_5$ تتعلق بالترتيب الذي نحسب به الحدود.`),
               L(R`$u_5$ est l’image de $5$ par l’application : elle est fixée, quel que soit l’ordre de calcul.`, R`$u_5$ is the image of $5$ under the function: it is fixed, whatever order you compute in.`, R`$u_5$ هو صورة $5$ بالتطبيق: قيمته ثابتة مهما كان ترتيب الحساب.`), 'rank-position')
          ],
          answer: 1,
          explanation: L(R`Une suite est une fonction de variable entière. La notation $(u_n)$ désigne la fonction, $u_n$ désigne l’une de ses valeurs.`,
                         R`A sequence is a function of an integer variable. $(u_n)$ denotes the function, $u_n$ one of its values.`,
                         R`المتتالية دالة متغيرها عدد صحيح طبيعي. $(u_n)$ يرمز للدالة، و$u_n$ لإحدى قيمها.`)
        }
      ],
      apply: [
        {
          id: 'c1-a1', difficulty: 1,
          skill: L('Calculer des termes', 'Computing terms', 'حساب الحدود'),
          stem: L(R`Soit $u_n=n^2-3n$ pour $n\ge 0$. Calculer $u_5-u_2$.`, R`Let $u_n=n^2-3n$ for $n\ge 0$. Compute $u_5-u_2$.`, R`لتكن $u_n=n^2-3n$ لكل $n\ge 0$. احسب $u_5-u_2$.`),
          options: [
            ok(L('$12$', '$12$', '$12$')),
            no(L('$8$', '$8$', '$8$'), L(R`$u_2=4-6=-2$ est négatif : $10-(-2)=12$, pas $10-2$.`, R`$u_2=4-6=-2$ is negative: $10-(-2)=12$, not $10-2$.`, R`$u_2=4-6=-2$ سالب: $10-(-2)=12$ وليس $10-2$.`), 'algebra'),
            no(L('$10$', '$10$', '$10$'), L(R`$10$ est la valeur de $u_5$ seul ; il reste à soustraire $u_2$.`, R`$10$ is just $u_5$; you still need to subtract $u_2$.`, R`$10$ هي قيمة $u_5$ وحدها، ويبقى طرح $u_2$.`), 'algebra'),
            no(L('$-12$', '$-12$', '$-12$'), L(R`C’est $u_2-u_5$ : l’ordre de la soustraction est inversé.`, R`That is $u_2-u_5$: the subtraction is reversed.`, R`هذا هو $u_2-u_5$: ترتيب الطرح معكوس.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$u_5=25-15=10$ et $u_2=4-6=-2$, donc $u_5-u_2=10-(-2)=12$.`, R`$u_5=25-15=10$ and $u_2=4-6=-2$, so $u_5-u_2=10-(-2)=12$.`, R`$u_5=25-15=10$ و$u_2=4-6=-2$، إذن $u_5-u_2=10-(-2)=12$.`)
        },
        {
          id: 'c1-a2', difficulty: 2,
          skill: L('Gérer un signe alterné', 'Handling an alternating sign', 'التعامل مع إشارة متناوبة'),
          stem: L(R`Soit $u_n=(-1)^n\,\dfrac{n+1}{n}$ pour $n\ge 1$. Calculer $u_3+u_4$.`, R`Let $u_n=(-1)^n\,\dfrac{n+1}{n}$ for $n\ge 1$. Compute $u_3+u_4$.`, R`لتكن $u_n=(-1)^n\,\dfrac{n+1}{n}$ لكل $n\ge 1$. احسب $u_3+u_4$.`),
          options: [
            ok(L(R`$-\dfrac{1}{12}$`, R`$-\dfrac{1}{12}$`, R`$-\dfrac{1}{12}$`)),
            no(L(R`$\dfrac{1}{12}$`, R`$\dfrac{1}{12}$`, R`$\dfrac{1}{12}$`), L(R`$(-1)^3=-1$ : c’est $u_3$ qui est négatif, pas $u_4$.`, R`$(-1)^3=-1$: it is $u_3$ that is negative, not $u_4$.`, R`$(-1)^3=-1$: الحد $u_3$ هو السالب وليس $u_4$.`), 'sign-power'),
            no(L(R`$-\dfrac{31}{12}$`, R`$-\dfrac{31}{12}$`, R`$-\dfrac{31}{12}$`), L(R`$(-1)^4=+1$ : $u_4=\frac{5}{4}$ est positif.`, R`$(-1)^4=+1$: $u_4=\frac{5}{4}$ is positive.`, R`$(-1)^4=+1$: إذن $u_4=\frac{5}{4}$ موجب.`), 'sign-power'),
            no(L(R`$\dfrac{31}{12}$`, R`$\dfrac{31}{12}$`, R`$\dfrac{31}{12}$`), L(R`Le facteur $(-1)^n$ a été oublié.`, R`The factor $(-1)^n$ has been dropped.`, R`تم إهمال العامل $(-1)^n$.`), 'sign-power')
          ],
          answer: 0,
          explanation: L(R`$u_3=-\dfrac{4}{3}$ et $u_4=\dfrac{5}{4}$, donc $u_3+u_4=-\dfrac{16}{12}+\dfrac{15}{12}=-\dfrac{1}{12}$.`, R`$u_3=-\dfrac{4}{3}$ and $u_4=\dfrac{5}{4}$, so $u_3+u_4=-\dfrac{16}{12}+\dfrac{15}{12}=-\dfrac{1}{12}$.`, R`$u_3=-\dfrac{4}{3}$ و$u_4=\dfrac{5}{4}$، إذن $u_3+u_4=-\dfrac{16}{12}+\dfrac{15}{12}=-\dfrac{1}{12}$.`)
        }
      ],
      mastery: [
        {
          id: 'c1-m1', difficulty: 2,
          skill: L('Compter des termes', 'Counting terms', 'عد الحدود'),
          stem: L(R`Combien de termes compte la liste $u_2, u_3, \dots, u_{20}$ ?`, R`How many terms are there in the list $u_2, u_3, \dots, u_{20}$?`, R`كم عدد الحدود في القائمة $u_2, u_3, \dots, u_{20}$؟`),
          options: [
            no(L('$18$', '$18$', '$18$'), L(R`$20-2=18$ compte les <em>écarts</em> entre rangs, pas les termes : il manque le premier.`, R`$20-2=18$ counts the <em>gaps</em> between ranks, not the terms: one is missing.`, R`$20-2=18$ يعد <em>الفوارق</em> بين الرتب وليس الحدود: ينقص حد واحد.`), 'count-terms'),
            ok(L('$19$', '$19$', '$19$')),
            no(L('$20$', '$20$', '$20$'), L(R`$20$ serait juste pour $u_1,\dots,u_{20}$.`, R`$20$ would be right for $u_1,\dots,u_{20}$.`, R`$20$ صحيح بالنسبة لـ $u_1,\dots,u_{20}$.`), 'count-terms'),
            no(L('$21$', '$21$', '$21$'), L(R`$21$ serait juste pour $u_0,\dots,u_{20}$.`, R`$21$ would be right for $u_0,\dots,u_{20}$.`, R`$21$ صحيح بالنسبة لـ $u_0,\dots,u_{20}$.`), 'count-terms')
          ],
          answer: 1,
          explanation: L(R`De $u_p$ à $u_n$ il y a $n-p+1$ termes : $20-2+1=19$.`, R`From $u_p$ to $u_n$ there are $n-p+1$ terms: $20-2+1=19$.`, R`من $u_p$ إلى $u_n$ يوجد $n-p+1$ حدا: $20-2+1=19$.`)
        },
        {
          id: 'c1-m2', difficulty: 3,
          skill: L('Manipuler les indices', 'Working with indices', 'التعامل مع المؤشرات'),
          stem: L(R`Soit $u_n=\dfrac{n}{n+1}$ et $v_n=u_{2n}$. Calculer $v_3$.`, R`Let $u_n=\dfrac{n}{n+1}$ and $v_n=u_{2n}$. Compute $v_3$.`, R`لتكن $u_n=\dfrac{n}{n+1}$ و$v_n=u_{2n}$. احسب $v_3$.`),
          options: [
            ok(L(R`$\dfrac{6}{7}$`, R`$\dfrac{6}{7}$`, R`$\dfrac{6}{7}$`)),
            no(L(R`$\dfrac{3}{4}$`, R`$\dfrac{3}{4}$`, R`$\dfrac{3}{4}$`), L(R`C’est $u_3$. Or $v_3=u_{2\times 3}$.`, R`That is $u_3$, but $v_3=u_{2\times 3}$.`, R`هذا هو $u_3$، بينما $v_3=u_{2\times 3}$.`), 'index-shift'),
            no(L(R`$\dfrac{3}{2}$`, R`$\dfrac{3}{2}$`, R`$\dfrac{3}{2}$`), L(R`C’est $2u_3$ : $u_{2n}$ (indice doublé) n’est pas $2u_n$ (terme doublé).`, R`That is $2u_3$: $u_{2n}$ (index doubled) is not $2u_n$ (term doubled).`, R`هذا هو $2u_3$: $u_{2n}$ (مضاعفة المؤشر) ليس هو $2u_n$ (مضاعفة الحد).`), 'index-shift'),
            no(L(R`$\dfrac{7}{8}$`, R`$\dfrac{7}{8}$`, R`$\dfrac{7}{8}$`), L(R`C’est $u_7=u_{2\times 3+1}$ : un rang trop loin.`, R`That is $u_7=u_{2\times 3+1}$: one rank too far.`, R`هذا هو $u_7=u_{2\times 3+1}$: رتبة زائدة.`), 'index-shift')
          ],
          answer: 0,
          explanation: L(R`$v_3=u_6=\dfrac{6}{6+1}=\dfrac{6}{7}$. On remplace l’indice $n$ de $u$ par $2n$, ici $6$.`, R`$v_3=u_6=\dfrac{6}{6+1}=\dfrac{6}{7}$. Replace the index of $u$ by $2n$, here $6$.`, R`$v_3=u_6=\dfrac{6}{6+1}=\dfrac{6}{7}$. نعوض مؤشر $u$ بـ $2n$، أي $6$ هنا.`)
        }
      ]
    }
  };

  /* ───────── c2 · Forme explicite et récurrence ───────── */
  S.concepts.c2 = {
    sci: L(
      R`<p>Une suite peut être définie de deux façons.</p>
<p><strong>1. Forme explicite</strong> : $u_n=f(n)$. Chaque terme se calcule directement à partir de son rang. Pour $u_{12}$, on remplace $n$ par $12$.</p>
<p><strong>2. Par récurrence</strong> : on donne un terme initial, par exemple $u_0$, et une relation $u_{n+1}=f(u_n)$. Chaque terme se calcule à partir du <strong>précédent</strong>, donc :</p>
<ul>
<li>le terme initial est indispensable : la même relation avec un autre $u_0$ définit une autre suite ;</li>
<li>$f$ s’applique au terme $u_n$, pas à l’indice $n$.</li>
</ul>
<p><strong>Attention aux indices.</strong> Si le premier terme est $u_0$, atteindre $u_n$ demande $n$ passages de $u_k$ à $u_{k+1}$. Si le premier terme est $u_1$, il n’y en a que $n-1$ : la formule change.</p>
<p>Exemple : $u_0=1$ et $u_{n+1}=2u_n+1$ donnent $u_1=3$, $u_2=7$, $u_3=15$. On peut <em>conjecturer</em> $u_n=2^{n+1}-1$, mais cela reste à démontrer par récurrence.</p>`,
      R`<p>A sequence can be defined in two ways.</p>
<p><strong>1. Explicit form</strong>: $u_n=f(n)$. Each term is computed directly from its rank. For $u_{12}$, replace $n$ with $12$.</p>
<p><strong>2. Recursive form</strong>: give an initial term, say $u_0$, and a relation $u_{n+1}=f(u_n)$. Each term is computed from the <strong>previous</strong> one, so:</p>
<ul>
<li>the initial term is essential: the same relation with another $u_0$ defines a different sequence;</li>
<li>$f$ is applied to the term $u_n$, not to the index $n$.</li>
</ul>
<p><strong>Watch the indices.</strong> If the first term is $u_0$, reaching $u_n$ takes $n$ steps from $u_k$ to $u_{k+1}$. If the first term is $u_1$, there are only $n-1$ steps, and the formula changes.</p>
<p>Example: $u_0=1$ and $u_{n+1}=2u_n+1$ give $u_1=3$, $u_2=7$, $u_3=15$. You can <em>conjecture</em> $u_n=2^{n+1}-1$, but that still has to be proved by induction.</p>`,
      R`<p>يمكن تعريف متتالية بطريقتين.</p>
<p><strong>1. الصيغة الصريحة</strong>: $u_n=f(n)$. كل حد يحسب مباشرة انطلاقا من رتبته. لحساب $u_{12}$ نعوض $n$ بـ $12$.</p>
<p><strong>2. العلاقة الترجعية</strong>: نعطي حدا أول، مثلا $u_0$، وعلاقة $u_{n+1}=f(u_n)$. كل حد يحسب انطلاقا من <strong>الحد السابق</strong>، لذلك:</p>
<ul>
<li>الحد الأول ضروري: نفس العلاقة مع $u_0$ آخر تعرف متتالية أخرى؛</li>
<li>الدالة $f$ تطبق على الحد $u_n$ وليس على المؤشر $n$.</li>
</ul>
<p><strong>انتبه للمؤشرات.</strong> إذا كان الحد الأول هو $u_0$، فالوصول إلى $u_n$ يتطلب $n$ انتقالا من $u_k$ إلى $u_{k+1}$. وإذا كان الحد الأول هو $u_1$، فهناك $n-1$ انتقالا فقط، وتتغير الصيغة.</p>
<p>مثال: $u_0=1$ و$u_{n+1}=2u_n+1$ تعطيان $u_1=3$ و$u_2=7$ و$u_3=15$. يمكن <em>تخمين</em> أن $u_n=2^{n+1}-1$، لكن ذلك يحتاج إلى برهان بالترجع.</p>`
    ),
    child: L(
      R`<p><strong>Forme explicite = une recette.</strong> Tu veux le nombre du casier 12 ? Tu lis la recette avec $n=12$ et c’est fini. Pas besoin des autres casiers.</p>
<p><strong>Récurrence = un escalier.</strong> Pour savoir où tu es sur la marche 4, il faut savoir où tu étais sur la marche 3, puis 2, puis 1… jusqu’à la toute première marche. Sans la première marche, impossible de monter.</p>
<p>Compter les sauts : de la marche 0 à la marche $n$, tu fais $n$ sauts. De la marche 1 à la marche $n$, tu n’en fais que $n-1$.</p>`,
      R`<p><strong>Explicit form = a recipe.</strong> Want the number in locker 12? Read the recipe with $n=12$ and you’re done. You don’t need any other locker.</p>
<p><strong>Recursive form = a staircase.</strong> To know where you are on step 4, you need step 3, then step 2, then step 1… all the way down to the first step. Without the first step, you can’t climb at all.</p>
<p>Counting jumps: from step 0 to step $n$ you make $n$ jumps. From step 1 to step $n$, only $n-1$.</p>`,
      R`<p><strong>الصيغة الصريحة = وصفة.</strong> تريد العدد الموجود في الخزانة 12؟ تقرأ الوصفة مع $n=12$ وانتهى الأمر، دون الحاجة إلى باقي الخزانات.</p>
<p><strong>العلاقة الترجعية = درج.</strong> لتعرف أين أنت في الدرجة 4، يجب أن تعرف الدرجة 3، ثم 2، ثم 1… حتى الدرجة الأولى. بدون الدرجة الأولى لا يمكنك الصعود.</p>
<p>عد القفزات: من الدرجة 0 إلى الدرجة $n$ تقوم بـ $n$ قفزة، ومن الدرجة 1 إلى الدرجة $n$ تقوم بـ $n-1$ قفزة فقط.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c2-u1', difficulty: 1,
          skill: L('Itérer une relation de récurrence', 'Iterating a recurrence', 'تطبيق علاقة ترجعية'),
          stem: L(R`$u_0=2$ et $u_{n+1}=u_n^2-1$. Que vaut $u_2$ ?`, R`$u_0=2$ and $u_{n+1}=u_n^2-1$. What is $u_2$?`, R`$u_0=2$ و$u_{n+1}=u_n^2-1$. ما قيمة $u_2$؟`),
          options: [
            no(L('$3$', '$3$', '$3$'), L(R`$3$ est $u_1$ : il faut appliquer la relation une seconde fois.`, R`$3$ is $u_1$: apply the relation a second time.`, R`$3$ هو $u_1$: يجب تطبيق العلاقة مرة ثانية.`), 'index-shift'),
            ok(L('$8$', '$8$', '$8$')),
            no(L('$63$', '$63$', '$63$'), L(R`$63$ est $u_3=8^2-1$ : une étape de trop.`, R`$63$ is $u_3=8^2-1$: one step too many.`, R`$63$ هو $u_3=8^2-1$: خطوة زائدة.`), 'index-shift'),
            no(L('$0$', '$0$', '$0$'), L(R`On a calculé $1^2-1$ en mettant l’indice dans la formule. La relation s’applique au <em>terme</em> $u_1=3$.`, R`This computes $1^2-1$ by plugging in the index. The relation acts on the <em>term</em> $u_1=3$.`, R`هنا تم حساب $1^2-1$ بتعويض المؤشر. العلاقة تطبق على <em>الحد</em> $u_1=3$.`), 'f-of-index')
          ],
          answer: 1,
          explanation: L(R`$u_1=u_0^2-1=4-1=3$, puis $u_2=u_1^2-1=9-1=8$.`, R`$u_1=u_0^2-1=4-1=3$, then $u_2=u_1^2-1=9-1=8$.`, R`$u_1=u_0^2-1=4-1=3$، ثم $u_2=u_1^2-1=9-1=8$.`)
        },
        {
          id: 'c2-u2', difficulty: 2,
          skill: L('Rôle du terme initial', 'Role of the initial term', 'دور الحد الأول'),
          stem: L(R`Deux suites $(u_n)$ et $(v_n)$, définies sur $\mathbb{N}$, vérifient pour tout $n$ : $u_{n+1}=\frac{1}{2}u_n+3$ et $v_{n+1}=\frac{1}{2}v_n+3$. Que peut-on affirmer ?`,
                  R`Two sequences $(u_n)$ and $(v_n)$, defined on $\mathbb{N}$, satisfy for every $n$: $u_{n+1}=\frac{1}{2}u_n+3$ and $v_{n+1}=\frac{1}{2}v_n+3$. What can you say?`,
                  R`متتاليتان $(u_n)$ و$(v_n)$ معرفتان على $\mathbb{N}$ تحققان لكل $n$: $u_{n+1}=\frac{1}{2}u_n+3$ و$v_{n+1}=\frac{1}{2}v_n+3$. ماذا يمكن أن نستنتج؟`),
          options: [
            no(L('Elles sont égales.', 'They are equal.', 'المتتاليتان متساويتان.'), L(R`La relation ne suffit pas : avec $u_0=0$ et $v_0=6$, on obtient deux suites différentes.`, R`The relation alone is not enough: $u_0=0$ and $v_0=6$ give two different sequences.`, R`العلاقة وحدها لا تكفي: مع $u_0=0$ و$v_0=6$ نحصل على متتاليتين مختلفتين.`), 'initial-term'),
            ok(L(R`Elles sont égales si et seulement si $u_0=v_0$.`, R`They are equal if and only if $u_0=v_0$.`, R`تكونان متساويتين إذا وفقط إذا كان $u_0=v_0$.`)),
            no(L(R`Elles sont égales car elles ont la même relation, donc la même limite.`, R`They are equal because they share the relation, hence the same limit.`, R`متساويتان لأن لهما نفس العلاقة، إذن نفس النهاية.`), L(R`Même limite ne veut pas dire mêmes termes ; et la limite n’a pas encore été démontrée.`, R`Same limit does not mean same terms, and no limit has been proved here.`, R`نفس النهاية لا تعني نفس الحدود، ولم نبرهن على أي نهاية بعد.`), 'initial-term'),
            no(L('Impossible : une relation de récurrence définit une seule suite.', 'Impossible: a recurrence relation defines only one sequence.', 'مستحيل: العلاقة الترجعية تعرف متتالية واحدة فقط.'), L(R`Une relation définit une suite <em>pour chaque</em> terme initial.`, R`A relation defines one sequence <em>for each</em> initial term.`, R`العلاقة تعرف متتالية <em>لكل</em> حد أول.`), 'initial-term')
          ],
          answer: 1,
          explanation: L(R`Si $u_0=v_0$, une récurrence immédiate donne $u_n=v_n$ pour tout $n$. Réciproquement, si les suites sont égales, alors $u_0=v_0$. Le terme initial détermine toute la suite.`,
                         R`If $u_0=v_0$, a direct induction gives $u_n=v_n$ for every $n$. Conversely, equal sequences have $u_0=v_0$. The initial term determines the whole sequence.`,
                         R`إذا كان $u_0=v_0$ فبالترجع نحصل على $u_n=v_n$ لكل $n$، والعكس صحيح. الحد الأول يحدد المتتالية كلها.`)
        },
        {
          id: 'c2-u3', difficulty: 2,
          skill: L('Passer de la récurrence à la forme explicite', 'From recurrence to explicit form', 'الانتقال من العلاقة الترجعية إلى الصيغة الصريحة'),
          stem: L(R`$(u_n)_{n\ge 1}$ est définie par $u_1=5$ et $u_{n+1}=u_n+3$. Quelle formule explicite est correcte ?`, R`$(u_n)_{n\ge 1}$ is defined by $u_1=5$ and $u_{n+1}=u_n+3$. Which explicit formula is correct?`, R`المتتالية $(u_n)_{n\ge 1}$ معرفة بـ $u_1=5$ و$u_{n+1}=u_n+3$. ما هي الصيغة الصريحة الصحيحة؟`),
          options: [
            no(L(R`$u_n=5+3n$`, R`$u_n=5+3n$`, R`$u_n=5+3n$`), L(R`Cette formule donne $u_1=8$. De $u_1$ à $u_n$ il n’y a que $n-1$ ajouts de $3$.`, R`This formula gives $u_1=8$. From $u_1$ to $u_n$ there are only $n-1$ additions of $3$.`, R`هذه الصيغة تعطي $u_1=8$. من $u_1$ إلى $u_n$ نضيف $3$ فقط $n-1$ مرة.`), 'count-terms'),
            ok(L(R`$u_n=3n+2$`, R`$u_n=3n+2$`, R`$u_n=3n+2$`)),
            no(L(R`$u_n=5\cdot 3^{\,n-1}$`, R`$u_n=5\cdot 3^{\,n-1}$`, R`$u_n=5\cdot 3^{\,n-1}$`), L(R`On <em>ajoute</em> $3$ à chaque étape, on ne multiplie pas : la suite est arithmétique.`, R`Each step <em>adds</em> $3$, it doesn’t multiply: the sequence is arithmetic.`, R`في كل خطوة <em>نضيف</em> $3$ ولا نضرب: المتتالية حسابية.`), 'geometric-test'),
            no(L(R`$u_n=5+3(n+1)$`, R`$u_n=5+3(n+1)$`, R`$u_n=5+3(n+1)$`), L(R`Cela donne $u_1=11$ : le décalage d’indice va dans le mauvais sens.`, R`That gives $u_1=11$: the index shift goes the wrong way.`, R`هذا يعطي $u_1=11$: الإزاحة في الاتجاه الخاطئ.`), 'index-shift')
          ],
          answer: 1,
          explanation: L(R`De $u_1$ à $u_n$ : $n-1$ passages, donc $u_n=5+3(n-1)=3n+2$. Vérification : $u_1=5$, $u_2=8$.`, R`From $u_1$ to $u_n$: $n-1$ steps, so $u_n=5+3(n-1)=3n+2$. Check: $u_1=5$, $u_2=8$.`, R`من $u_1$ إلى $u_n$: $n-1$ انتقالا، إذن $u_n=5+3(n-1)=3n+2$. تحقق: $u_1=5$ و$u_2=8$.`)
        }
      ],
      apply: [
        {
          id: 'c2-a1', difficulty: 1,
          skill: L('Calculer par récurrence', 'Computing recursively', 'الحساب بالترجع'),
          stem: L(R`$u_0=1$ et $u_{n+1}=2u_n+1$. Calculer $u_4$.`, R`$u_0=1$ and $u_{n+1}=2u_n+1$. Compute $u_4$.`, R`$u_0=1$ و$u_{n+1}=2u_n+1$. احسب $u_4$.`),
          options: [
            ok(L('$31$', '$31$', '$31$')),
            no(L('$15$', '$15$', '$15$'), L(R`$15=u_3$ : une itération manque.`, R`$15=u_3$: one iteration is missing.`, R`$15=u_3$: ينقص تكرار واحد.`), 'index-shift'),
            no(L('$63$', '$63$', '$63$'), L(R`$63=u_5$ : une itération de trop.`, R`$63=u_5$: one iteration too many.`, R`$63=u_5$: تكرار زائد.`), 'index-shift'),
            no(L('$9$', '$9$', '$9$'), L(R`$9=2\times 4+1$ applique la relation à l’indice $4$, pas au terme $u_3$.`, R`$9=2\times 4+1$ applies the relation to the index $4$, not to the term $u_3$.`, R`$9=2\times 4+1$ يطبق العلاقة على المؤشر $4$ وليس على الحد $u_3$.`), 'f-of-index')
          ],
          answer: 0,
          explanation: L(R`$u_1=3$, $u_2=7$, $u_3=15$, $u_4=2\times 15+1=31$.`, R`$u_1=3$, $u_2=7$, $u_3=15$, $u_4=2\times 15+1=31$.`, R`$u_1=3$ و$u_2=7$ و$u_3=15$ و$u_4=2\times 15+1=31$.`)
        },
        {
          id: 'c2-a2', difficulty: 2,
          skill: L('Calculer par récurrence (fractions)', 'Computing recursively (fractions)', 'الحساب بالترجع (كسور)'),
          stem: L(R`$(u_n)_{n\ge 1}$ : $u_1=4$ et $u_{n+1}=\dfrac{u_n}{2}+1$. Calculer $u_4$.`, R`$(u_n)_{n\ge 1}$: $u_1=4$ and $u_{n+1}=\dfrac{u_n}{2}+1$. Compute $u_4$.`, R`$(u_n)_{n\ge 1}$: $u_1=4$ و$u_{n+1}=\dfrac{u_n}{2}+1$. احسب $u_4$.`),
          options: [
            ok(L(R`$\dfrac{9}{4}$`, R`$\dfrac{9}{4}$`, R`$\dfrac{9}{4}$`)),
            no(L(R`$\dfrac{5}{2}$`, R`$\dfrac{5}{2}$`, R`$\dfrac{5}{2}$`), L(R`$\frac{5}{2}=u_3$ : la suite commence à $u_1$, il faut 3 passages pour atteindre $u_4$.`, R`$\frac{5}{2}=u_3$: the sequence starts at $u_1$, so reaching $u_4$ takes 3 steps.`, R`$\frac{5}{2}=u_3$: المتتالية تبدأ من $u_1$، والوصول إلى $u_4$ يتطلب 3 انتقالات.`), 'index-shift'),
            no(L(R`$\dfrac{17}{8}$`, R`$\dfrac{17}{8}$`, R`$\dfrac{17}{8}$`), L(R`$\frac{17}{8}=u_5$ : on a compté comme si la suite commençait à $u_0$.`, R`$\frac{17}{8}=u_5$: you counted as if the sequence started at $u_0$.`, R`$\frac{17}{8}=u_5$: تم العد كأن المتتالية تبدأ من $u_0$.`), 'count-terms'),
            no(L('$3$', '$3$', '$3$'), L(R`$3=u_2$ : il manque deux itérations.`, R`$3=u_2$: two iterations are missing.`, R`$3=u_2$: ينقص تكراران.`), 'index-shift')
          ],
          answer: 0,
          explanation: L(R`$u_2=\frac{4}{2}+1=3$, $u_3=\frac{3}{2}+1=\frac{5}{2}$, $u_4=\frac{5}{4}+1=\frac{9}{4}$.`, R`$u_2=\frac{4}{2}+1=3$, $u_3=\frac{3}{2}+1=\frac{5}{2}$, $u_4=\frac{5}{4}+1=\frac{9}{4}$.`, R`$u_2=\frac{4}{2}+1=3$ و$u_3=\frac{3}{2}+1=\frac{5}{2}$ و$u_4=\frac{5}{4}+1=\frac{9}{4}$.`)
        }
      ],
      mastery: [
        {
          id: 'c2-m1', difficulty: 3,
          skill: L('Conjecturer puis vérifier une forme explicite', 'Conjecturing and checking an explicit form', 'تخمين صيغة صريحة والتحقق منها'),
          stem: L(R`$u_0=3$ et $u_{n+1}=u_n+2n+1$. Quelle est la forme explicite de $u_n$ ?`, R`$u_0=3$ and $u_{n+1}=u_n+2n+1$. What is the explicit form of $u_n$?`, R`$u_0=3$ و$u_{n+1}=u_n+2n+1$. ما هي الصيغة الصريحة لـ $u_n$؟`),
          options: [
            ok(L(R`$u_n=n^2+3$`, R`$u_n=n^2+3$`, R`$u_n=n^2+3$`)),
            no(L(R`$u_n=n+3$`, R`$u_n=n+3$`, R`$u_n=n+3$`), L(R`Elle colle à $u_0=3$ et $u_1=4$, mais donne $u_2=5$ alors que $u_2=7$. Deux termes ne prouvent rien.`, R`It matches $u_0=3$ and $u_1=4$ but gives $u_2=5$, while $u_2=7$. Two terms prove nothing.`, R`تتوافق مع $u_0=3$ و$u_1=4$ لكنها تعطي $u_2=5$ بينما $u_2=7$. حدان لا يكفيان للبرهان.`), 'few-terms'),
            no(L(R`$u_n=(n+1)^2+2$`, R`$u_n=(n+1)^2+2$`, R`$u_n=(n+1)^2+2$`), L(R`Elle donne $u_0=3$ mais $u_1=6$ au lieu de $4$ : décalage d’indice.`, R`It gives $u_0=3$ but $u_1=6$ instead of $4$: index shift.`, R`تعطي $u_0=3$ لكن $u_1=6$ بدل $4$: إزاحة في المؤشر.`), 'index-shift'),
            no(L(R`$u_n=2n+3$`, R`$u_n=2n+3$`, R`$u_n=2n+3$`), L(R`On ajoute $2n+1$, qui dépend de $n$ : la suite n’est pas arithmétique. Ici $u_1=5$ au lieu de $4$.`, R`What is added, $2n+1$, depends on $n$: the sequence is not arithmetic. Here $u_1=5$ instead of $4$.`, R`ما نضيفه، $2n+1$، يتعلق بـ $n$: المتتالية ليست حسابية. هنا $u_1=5$ بدل $4$.`), 'f-of-index')
          ],
          answer: 0,
          explanation: L(R`$u_n=u_0+\sum_{k=0}^{n-1}(2k+1)=3+n^2$, car la somme des $n$ premiers impairs vaut $n^2$. Contrôle : $u_1=4$, $u_2=7$, $u_3=12$. La récurrence confirme : $(n^2+3)+2n+1=(n+1)^2+3$.`,
                         R`$u_n=u_0+\sum_{k=0}^{n-1}(2k+1)=3+n^2$, since the sum of the first $n$ odd numbers is $n^2$. Check: $u_1=4$, $u_2=7$, $u_3=12$. Induction confirms it: $(n^2+3)+2n+1=(n+1)^2+3$.`,
                         R`$u_n=u_0+\sum_{k=0}^{n-1}(2k+1)=3+n^2$، لأن مجموع أول $n$ عددا فرديا هو $n^2$. تحقق: $u_1=4$ و$u_2=7$ و$u_3=12$. والترجع يؤكد ذلك: $(n^2+3)+2n+1=(n+1)^2+3$.`)
        },
        {
          id: 'c2-m2', difficulty: 2,
          skill: L('Remonter une récurrence', 'Running a recurrence backwards', 'الرجوع في علاقة ترجعية'),
          stem: L(R`$(u_n)_{n\ge 0}$ vérifie $u_{n+1}=3u_n$ et $u_2=18$. Que vaut $u_0$ ?`, R`$(u_n)_{n\ge 0}$ satisfies $u_{n+1}=3u_n$ and $u_2=18$. What is $u_0$?`, R`المتتالية $(u_n)_{n\ge 0}$ تحقق $u_{n+1}=3u_n$ و$u_2=18$. ما قيمة $u_0$؟`),
          options: [
            ok(L('$2$', '$2$', '$2$')),
            no(L('$6$', '$6$', '$6$'), L(R`$6=u_1$ : il reste un passage à remonter.`, R`$6=u_1$: there is one more step to go back.`, R`$6=u_1$: يبقى انتقال واحد للرجوع.`), 'index-shift'),
            no(L('$54$', '$54$', '$54$'), L(R`$54=u_3$ : on a avancé au lieu de reculer.`, R`$54=u_3$: you went forward instead of back.`, R`$54=u_3$: تقدمت بدل أن ترجع.`), 'index-shift'),
            no(L(R`$\dfrac{2}{3}$`, R`$\dfrac{2}{3}$`, R`$\dfrac{2}{3}$`), L(R`On a divisé trois fois par $3$ ; de $u_0$ à $u_2$ il n’y a que $2$ passages.`, R`You divided by $3$ three times; from $u_0$ to $u_2$ there are only $2$ steps.`, R`تمت القسمة على $3$ ثلاث مرات، بينما من $u_0$ إلى $u_2$ يوجد انتقالان فقط.`), 'count-terms')
          ],
          answer: 0,
          explanation: L(R`$u_2=3u_1=9u_0$, donc $u_0=\dfrac{18}{9}=2$.`, R`$u_2=3u_1=9u_0$, so $u_0=\dfrac{18}{9}=2$.`, R`$u_2=3u_1=9u_0$، إذن $u_0=\dfrac{18}{9}=2$.`)
        }
      ]
    }
  };

  /* ───────── c3 · Sens de variation ───────── */
  S.concepts.c3 = {
    sci: L(
      R`<p>Soit $(u_n)$ définie sur $I$. La suite est :</p>
<ul>
<li><strong>croissante</strong> si $u_{n+1}\ge u_n$ pour tout $n\in I$ (strictement : $u_{n+1}>u_n$) ;</li>
<li><strong>décroissante</strong> si $u_{n+1}\le u_n$ pour tout $n\in I$ (strictement : $u_{n+1}< u_n$) ;</li>
<li><strong>constante</strong> si $u_{n+1}=u_n$ pour tout $n\in I$.</li>
</ul>
<p>Elle est <strong>monotone</strong> si elle est croissante ou décroissante. Trois méthodes :</p>
<p><strong>A. Signe de $u_{n+1}-u_n$.</strong> Positif pour tout $n$ : croissante ; négatif : décroissante. C’est la méthode la plus robuste, même si les termes peuvent s’annuler ou changer de signe.</p>
<p><strong>B. Comparer $\dfrac{u_{n+1}}{u_n}$ à $1$</strong>, seulement si $u_n>0$ pour tout $n$. Utile pour les produits et les puissances. Ne jamais diviser par $u_n$ sans avoir justifié $u_n\ne 0$.</p>
<p><strong>C. Si $u_n=f(n)$</strong>, étudier les variations de $f$ sur un intervalle $[n_0,+\infty[$ où $f$ est définie : si $f$ est croissante, $(u_n)$ l’est aussi.</p>
<p><strong>Ce qui n’est pas une preuve :</strong> calculer $u_0, u_1, u_2, u_3$ et observer une croissance. Les premiers termes servent à conjecturer, pas à démontrer.</p>`,
      R`<p>Let $(u_n)$ be defined on $I$. The sequence is:</p>
<ul>
<li><strong>increasing</strong> if $u_{n+1}\ge u_n$ for every $n\in I$ (strictly: $u_{n+1}>u_n$);</li>
<li><strong>decreasing</strong> if $u_{n+1}\le u_n$ for every $n\in I$ (strictly: $u_{n+1}< u_n$);</li>
<li><strong>constant</strong> if $u_{n+1}=u_n$ for every $n\in I$.</li>
</ul>
<p>It is <strong>monotone</strong> if it is increasing or decreasing. Three methods:</p>
<p><strong>A. Sign of $u_{n+1}-u_n$.</strong> Positive for every $n$: increasing; negative: decreasing. This is the most robust method, even when terms can be zero or change sign.</p>
<p><strong>B. Compare $\dfrac{u_{n+1}}{u_n}$ with $1$</strong>, only if $u_n>0$ for every $n$. Handy for products and powers. Never divide by $u_n$ before justifying $u_n\ne 0$.</p>
<p><strong>C. If $u_n=f(n)$</strong>, study the variations of $f$ on an interval $[n_0,+\infty[$ where $f$ is defined: if $f$ is increasing, so is $(u_n)$.</p>
<p><strong>What is not a proof:</strong> computing $u_0, u_1, u_2, u_3$ and seeing them grow. The first terms help you conjecture, not prove.</p>`,
      R`<p>لتكن $(u_n)$ معرفة على $I$. نقول إن المتتالية:</p>
<ul>
<li><strong>تزايدية</strong> إذا كان $u_{n+1}\ge u_n$ لكل $n\in I$ (قطعا: $u_{n+1}>u_n$)؛</li>
<li><strong>تناقصية</strong> إذا كان $u_{n+1}\le u_n$ لكل $n\in I$ (قطعا: $u_{n+1}< u_n$)؛</li>
<li><strong>ثابتة</strong> إذا كان $u_{n+1}=u_n$ لكل $n\in I$.</li>
</ul>
<p>وتكون <strong>رتيبة</strong> إذا كانت تزايدية أو تناقصية. هناك ثلاث طرق:</p>
<p><strong>أ. إشارة $u_{n+1}-u_n$.</strong> موجبة لكل $n$: تزايدية؛ سالبة: تناقصية. هذه أمتن طريقة، حتى لو انعدمت الحدود أو غيرت إشارتها.</p>
<p><strong>ب. مقارنة $\dfrac{u_{n+1}}{u_n}$ مع $1$</strong>، فقط إذا كان $u_n>0$ لكل $n$. مفيدة مع الجداءات والقوى. لا تقسم أبدا على $u_n$ قبل التحقق من أن $u_n\ne 0$.</p>
<p><strong>ج. إذا كان $u_n=f(n)$</strong>، ندرس تغيرات $f$ على مجال $[n_0,+\infty[$ تكون فيه $f$ معرفة: إذا كانت $f$ تزايدية فإن $(u_n)$ تزايدية.</p>
<p><strong>ما ليس برهانا:</strong> حساب $u_0$ و$u_1$ و$u_2$ و$u_3$ وملاحظة أنها تتزايد. الحدود الأولى تساعد على التخمين وليس على البرهان.</p>`
    ),
    child: L(
      R`<p>Pense à un escalier.</p>
<ul>
<li>Chaque marche est plus haute que la précédente (ou à la même hauteur) : l’escalier <strong>monte</strong>, la suite est croissante.</li>
<li>Chaque marche est plus basse (ou pareille) : il <strong>descend</strong>, la suite est décroissante.</li>
<li>Toutes les marches à la même hauteur : c’est un couloir plat, la suite est constante.</li>
</ul>
<p>Pour savoir si l’escalier monte, on mesure <strong>la différence de hauteur</strong> entre une marche et la suivante, pour <em>toutes</em> les marches : c’est $u_{n+1}-u_n$.</p>
<p>Regarder les 4 premières marches ne suffit pas : l’escalier pourrait redescendre plus loin. Il faut une règle qui marche pour toutes les marches.</p>`,
      R`<p>Think of a staircase.</p>
<ul>
<li>Each step is higher than the one before (or the same height): the staircase <strong>goes up</strong>, the sequence is increasing.</li>
<li>Each step is lower (or the same): it <strong>goes down</strong>, the sequence is decreasing.</li>
<li>Every step at the same height: it’s a flat corridor, the sequence is constant.</li>
</ul>
<p>To know whether the staircase goes up, measure <strong>the height difference</strong> between one step and the next, for <em>every</em> step: that is $u_{n+1}-u_n$.</p>
<p>Looking at the first 4 steps isn’t enough: the stairs might go down further on. You need a rule that works for every step.</p>`,
      R`<p>فكر في درج.</p>
<ul>
<li>كل درجة أعلى من التي قبلها (أو بنفس الارتفاع): الدرج <strong>يصعد</strong>، والمتتالية تزايدية.</li>
<li>كل درجة أخفض (أو بنفس الارتفاع): الدرج <strong>ينزل</strong>، والمتتالية تناقصية.</li>
<li>كل الدرجات بنفس الارتفاع: هو ممر مستو، والمتتالية ثابتة.</li>
</ul>
<p>لنعرف هل الدرج يصعد، نقيس <strong>فرق الارتفاع</strong> بين درجة والتي بعدها، وذلك <em>لكل</em> الدرجات: إنه $u_{n+1}-u_n$.</p>
<p>النظر إلى أول 4 درجات لا يكفي: قد ينزل الدرج بعد ذلك. نحتاج إلى قاعدة تصلح لكل الدرجات.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c3-u1', difficulty: 1,
          skill: L('Conjecture ou preuve', 'Conjecture versus proof', 'التخمين والبرهان'),
          stem: L(R`On calcule $u_0=1$, $u_1=2$, $u_2=4$, $u_3=8$. Que peut-on conclure sur le sens de variation de $(u_n)$ ?`, R`You compute $u_0=1$, $u_1=2$, $u_2=4$, $u_3=8$. What can you conclude about the monotonicity of $(u_n)$?`, R`حسبنا $u_0=1$ و$u_1=2$ و$u_2=4$ و$u_3=8$. ماذا نستنتج حول منحى تغير $(u_n)$؟`),
          options: [
            no(L('Elle est croissante.', 'It is increasing.', 'المتتالية تزايدية.'), L(R`Quatre termes ne disent rien sur $u_{100}$ ou $u_{101}$ : c’est une conjecture.`, R`Four terms say nothing about $u_{100}$ or $u_{101}$: this is a conjecture.`, R`أربعة حدود لا تقول شيئا عن $u_{100}$ أو $u_{101}$: هذا مجرد تخمين.`), 'few-terms'),
            ok(L('Rien n’est démontré : ce n’est qu’une conjecture.', 'Nothing is proved: it is only a conjecture.', 'لا شيء مبرهن: هذا مجرد تخمين.')),
            no(L('Elle est géométrique de raison 2, donc croissante.', 'It is geometric with ratio 2, so increasing.', 'هي هندسية أساسها 2 إذن تزايدية.'), L(R`Quatre termes ne prouvent pas que $u_{n+1}=2u_n$ pour <em>tout</em> $n$.`, R`Four terms don’t prove that $u_{n+1}=2u_n$ for <em>every</em> $n$.`, R`أربعة حدود لا تبرهن أن $u_{n+1}=2u_n$ <em>لكل</em> $n$.`), 'geometric-test'),
            no(L('Elle est strictement croissante à partir du rang 0.', 'It is strictly increasing from rank 0.', 'هي تزايدية قطعا ابتداء من الرتبة 0.'), L(R`Même erreur, en plus précis : on ne connaît que $4$ termes.`, R`Same mistake, just more precise: only $4$ terms are known.`, R`نفس الخطأ بصيغة أدق: نعرف $4$ حدود فقط.`), 'few-terms')
          ],
          answer: 1,
          explanation: L(R`Le sens de variation est une propriété pour <em>tout</em> $n$. Il se démontre (signe de $u_{n+1}-u_n$, quotient, fonction), il ne se constate pas sur quelques termes.`, R`Monotonicity is a property for <em>every</em> $n$. It is proved (sign of $u_{n+1}-u_n$, ratio, function), not observed on a few terms.`, R`منحى التغير خاصية لكل $n$. نبرهن عليها (إشارة $u_{n+1}-u_n$، الخارج، الدالة) ولا نلاحظها على بعض الحدود.`)
        },
        {
          id: 'c3-u2', difficulty: 2,
          skill: L('Interpréter le signe de la différence', 'Reading the sign of the difference', 'تأويل إشارة الفرق'),
          stem: L(R`Une suite vérifie $u_{n+1}-u_n=(-1)^n$ pour tout $n\in\mathbb{N}$. Alors $(u_n)$ est :`, R`A sequence satisfies $u_{n+1}-u_n=(-1)^n$ for every $n\in\mathbb{N}$. Then $(u_n)$ is:`, R`متتالية تحقق $u_{n+1}-u_n=(-1)^n$ لكل $n\in\mathbb{N}$. إذن $(u_n)$:`),
          options: [
            no(L('croissante', 'increasing', 'تزايدية'), L(R`La différence vaut $-1$ pour $n$ impair : $u_2< u_1$.`, R`The difference is $-1$ for odd $n$: $u_2< u_1$.`, R`الفرق يساوي $-1$ عندما يكون $n$ فرديا: $u_2< u_1$.`), 'few-terms'),
            no(L('décroissante', 'decreasing', 'تناقصية'), L(R`La différence vaut $+1$ pour $n$ pair : $u_1>u_0$.`, R`The difference is $+1$ for even $n$: $u_1>u_0$.`, R`الفرق يساوي $+1$ عندما يكون $n$ زوجيا: $u_1>u_0$.`), 'few-terms'),
            ok(L('ni croissante ni décroissante', 'neither increasing nor decreasing', 'لا تزايدية ولا تناقصية')),
            no(L('constante', 'constant', 'ثابتة'), L(R`Constante exigerait $u_{n+1}-u_n=0$ pour tout $n$.`, R`Constant would require $u_{n+1}-u_n=0$ for every $n$.`, R`الثبات يتطلب $u_{n+1}-u_n=0$ لكل $n$.`), 'sign-power')
          ],
          answer: 2,
          explanation: L(R`La différence change de signe : $u_1-u_0=1>0$ et $u_2-u_1=-1<0$. La suite monte puis descend sans cesse : elle n’est pas monotone.`, R`The difference changes sign: $u_1-u_0=1>0$ and $u_2-u_1=-1<0$. The sequence keeps going up and down, so it is not monotone.`, R`الفرق يغير إشارته: $u_1-u_0=1>0$ و$u_2-u_1=-1<0$. المتتالية تصعد ثم تنزل باستمرار، فهي ليست رتيبة.`)
        },
        {
          id: 'c3-u3', difficulty: 3,
          skill: L('Conditions de la méthode du quotient', 'Conditions of the ratio method', 'شروط طريقة الخارج'),
          stem: L(R`Pour conclure « $(u_n)$ est croissante » à partir de $\dfrac{u_{n+1}}{u_n}\ge 1$, quelle condition est indispensable ?`, R`To conclude “$(u_n)$ is increasing” from $\dfrac{u_{n+1}}{u_n}\ge 1$, which condition is essential?`, R`لكي نستنتج أن «$(u_n)$ تزايدية» انطلاقا من $\dfrac{u_{n+1}}{u_n}\ge 1$، ما هو الشرط الضروري؟`),
          options: [
            no(L(R`$u_n\ne 0$ pour tout $n$`, R`$u_n\ne 0$ for every $n$`, R`$u_n\ne 0$ لكل $n$`), L(R`Si $u_n<0$, multiplier $\frac{u_{n+1}}{u_n}\ge 1$ par $u_n$ change le sens : on obtient $u_{n+1}\le u_n$. Ex. : $u_n=-2^n$ a un quotient $2\ge 1$ et décroît.`, R`If $u_n<0$, multiplying $\frac{u_{n+1}}{u_n}\ge 1$ by $u_n$ flips it: $u_{n+1}\le u_n$. E.g. $u_n=-2^n$ has ratio $2\ge 1$ and decreases.`, R`إذا كان $u_n<0$، فضرب $\frac{u_{n+1}}{u_n}\ge 1$ في $u_n$ يقلب المتفاوتة: $u_{n+1}\le u_n$. مثال: $u_n=-2^n$ خارجها $2\ge 1$ وهي تناقصية.`), 'ratio-sign'),
            ok(L(R`$u_n>0$ pour tout $n$`, R`$u_n>0$ for every $n$`, R`$u_n>0$ لكل $n$`)),
            no(L('La suite est géométrique.', 'The sequence is geometric.', 'المتتالية هندسية.'), L(R`La méthode marche pour toute suite à termes strictement positifs, géométrique ou non.`, R`The method works for any sequence with strictly positive terms, geometric or not.`, R`الطريقة صالحة لكل متتالية حدودها موجبة قطعا، هندسية أم لا.`), 'geometric-test'),
            no(L(R`$u_{n+1}>0$ seulement`, R`only $u_{n+1}>0$`, R`فقط $u_{n+1}>0$`), L(R`C’est le signe de $u_n$, par lequel on multiplie, qui compte.`, R`What matters is the sign of $u_n$, the number you multiply by.`, R`المهم هو إشارة $u_n$، أي العدد الذي نضرب فيه.`), 'ratio-sign')
          ],
          answer: 1,
          explanation: L(R`Si $u_n>0$, alors $\frac{u_{n+1}}{u_n}\ge 1 \iff u_{n+1}\ge u_n$ (on multiplie par un nombre positif). Sans signe connu, l’équivalence tombe.`, R`If $u_n>0$, then $\frac{u_{n+1}}{u_n}\ge 1 \iff u_{n+1}\ge u_n$ (multiplying by a positive number). Without a known sign, the equivalence fails.`, R`إذا كان $u_n>0$ فإن $\frac{u_{n+1}}{u_n}\ge 1 \iff u_{n+1}\ge u_n$ (الضرب في عدد موجب). بدون معرفة الإشارة يسقط هذا التكافؤ.`)
        }
      ],
      apply: [
        {
          id: 'c3-a1', difficulty: 2,
          skill: L('Étudier le signe de $u_{n+1}-u_n$', 'Sign of $u_{n+1}-u_n$', 'دراسة إشارة $u_{n+1}-u_n$'),
          stem: L(R`$u_n=n^2-6n$ pour $n\ge 0$. À partir de quel rang $n_0$ a-t-on $u_{n+1}>u_n$ pour tout $n\ge n_0$ ?`, R`$u_n=n^2-6n$ for $n\ge 0$. From which rank $n_0$ do we have $u_{n+1}>u_n$ for every $n\ge n_0$?`, R`$u_n=n^2-6n$ لكل $n\ge 0$. ابتداء من أي رتبة $n_0$ يكون $u_{n+1}>u_n$ لكل $n\ge n_0$؟`),
          options: [
            ok(L('$3$', '$3$', '$3$')),
            no(L('$2$', '$2$', '$2$'), L(R`$u_3-u_2=2\times 2-5=-1<0$.`, R`$u_3-u_2=2\times 2-5=-1<0$.`, R`$u_3-u_2=2\times 2-5=-1<0$.`), 'algebra'),
            no(L('$6$', '$6$', '$6$'), L(R`$6$ annule $u_n$, pas la différence $u_{n+1}-u_n$.`, R`$6$ makes $u_n$ zero, not the difference $u_{n+1}-u_n$.`, R`$6$ يعدم $u_n$ وليس الفرق $u_{n+1}-u_n$.`), 'algebra'),
            no(L('$0$', '$0$', '$0$'), L(R`$u_1-u_0=-5<0$ : la suite commence par décroître.`, R`$u_1-u_0=-5<0$: the sequence starts by decreasing.`, R`$u_1-u_0=-5<0$: المتتالية تبدأ بالتناقص.`), 'few-terms')
          ],
          answer: 0,
          explanation: L(R`$u_{n+1}-u_n=(n+1)^2-6(n+1)-n^2+6n=2n-5$. Or $2n-5>0\iff n\ge 3$ pour $n$ entier. La suite est strictement croissante à partir du rang $3$.`, R`$u_{n+1}-u_n=(n+1)^2-6(n+1)-n^2+6n=2n-5$, and $2n-5>0\iff n\ge 3$ for integer $n$. The sequence is strictly increasing from rank $3$.`, R`$u_{n+1}-u_n=(n+1)^2-6(n+1)-n^2+6n=2n-5$، و$2n-5>0\iff n\ge 3$ بالنسبة لعدد صحيح طبيعي. المتتالية تزايدية قطعا ابتداء من الرتبة $3$.`)
        },
        {
          id: 'c3-a2', difficulty: 3,
          skill: L('Méthode du quotient', 'Ratio method', 'طريقة الخارج'),
          stem: L(R`$u_n=\dfrac{2^n}{n}$ pour $n\ge 1$. Quelle est la nature de $(u_n)$ ?`, R`$u_n=\dfrac{2^n}{n}$ for $n\ge 1$. How does $(u_n)$ behave?`, R`$u_n=\dfrac{2^n}{n}$ لكل $n\ge 1$. ما هو منحى تغير $(u_n)$؟`),
          options: [
            ok(L(R`Croissante sur $\mathbb{N}^*$, strictement à partir du rang 2`, R`Increasing on $\mathbb{N}^*$, strictly from rank 2`, R`تزايدية على $\mathbb{N}^*$، وقطعا ابتداء من الرتبة 2`)),
            no(L(R`Strictement croissante dès $n=1$`, R`Strictly increasing from $n=1$`, R`تزايدية قطعا ابتداء من $n=1$`), L(R`$u_1=2$ et $u_2=\frac{4}{2}=2$ : il y a égalité au départ.`, R`$u_1=2$ and $u_2=\frac{4}{2}=2$: the first two terms are equal.`, R`$u_1=2$ و$u_2=\frac{4}{2}=2$: الحدان الأولان متساويان.`), 'algebra'),
            no(L('Décroissante', 'Decreasing', 'تناقصية'), L(R`Le quotient $\frac{2n}{n+1}$ est $\ge 1$, et $u_n>0$ : la suite croît.`, R`The ratio $\frac{2n}{n+1}$ is $\ge 1$ and $u_n>0$, so the sequence grows.`, R`الخارج $\frac{2n}{n+1}$ أكبر من أو يساوي $1$ و$u_n>0$، إذن المتتالية تتزايد.`), 'ratio-sign'),
            no(L('Ni croissante ni décroissante', 'Neither increasing nor decreasing', 'لا تزايدية ولا تناقصية'), L(R`Le quotient garde le même signe par rapport à $1$ pour tout $n\ge 1$.`, R`The ratio stays on the same side of $1$ for every $n\ge 1$.`, R`الخارج يبقى في نفس الجهة بالنسبة لـ $1$ لكل $n\ge 1$.`), 'few-terms')
          ],
          answer: 0,
          explanation: L(R`$u_n>0$ et $\dfrac{u_{n+1}}{u_n}=\dfrac{2^{n+1}}{n+1}\cdot\dfrac{n}{2^n}=\dfrac{2n}{n+1}$. Or $\dfrac{2n}{n+1}\ge 1\iff n\ge 1$, avec égalité seulement pour $n=1$. Donc $u_2=u_1$ puis $u_{n+1}>u_n$ pour $n\ge 2$.`, R`$u_n>0$ and $\dfrac{u_{n+1}}{u_n}=\dfrac{2^{n+1}}{n+1}\cdot\dfrac{n}{2^n}=\dfrac{2n}{n+1}$. And $\dfrac{2n}{n+1}\ge 1\iff n\ge 1$, with equality only for $n=1$. So $u_2=u_1$, then $u_{n+1}>u_n$ for $n\ge 2$.`, R`$u_n>0$ و$\dfrac{u_{n+1}}{u_n}=\dfrac{2^{n+1}}{n+1}\cdot\dfrac{n}{2^n}=\dfrac{2n}{n+1}$. و$\dfrac{2n}{n+1}\ge 1\iff n\ge 1$ مع تساو فقط عندما $n=1$. إذن $u_2=u_1$ ثم $u_{n+1}>u_n$ لكل $n\ge 2$.`)
        }
      ],
      mastery: [
        {
          id: 'c3-m1', difficulty: 3,
          skill: L('Calculer et simplifier $u_{n+1}-u_n$', 'Computing and simplifying $u_{n+1}-u_n$', 'حساب وتبسيط $u_{n+1}-u_n$'),
          stem: L(R`$u_n=\dfrac{3n-1}{n+2}$ pour $n\ge 0$. Que vaut $u_{n+1}-u_n$ ?`, R`$u_n=\dfrac{3n-1}{n+2}$ for $n\ge 0$. What is $u_{n+1}-u_n$?`, R`$u_n=\dfrac{3n-1}{n+2}$ لكل $n\ge 0$. ما قيمة $u_{n+1}-u_n$؟`),
          options: [
            ok(L(R`$\dfrac{7}{(n+2)(n+3)}$`, R`$\dfrac{7}{(n+2)(n+3)}$`, R`$\dfrac{7}{(n+2)(n+3)}$`)),
            no(L(R`$\dfrac{3}{(n+2)(n+3)}$`, R`$\dfrac{3}{(n+2)(n+3)}$`, R`$\dfrac{3}{(n+2)(n+3)}$`), L(R`Développe bien les deux produits : $(3n+2)(n+2)=3n^2+8n+4$ et $(3n-1)(n+3)=3n^2+8n-3$.`, R`Expand both products carefully: $(3n+2)(n+2)=3n^2+8n+4$ and $(3n-1)(n+3)=3n^2+8n-3$.`, R`انشر الجداءين بعناية: $(3n+2)(n+2)=3n^2+8n+4$ و$(3n-1)(n+3)=3n^2+8n-3$.`), 'algebra'),
            no(L(R`$\dfrac{-7}{(n+2)(n+3)}$`, R`$\dfrac{-7}{(n+2)(n+3)}$`, R`$\dfrac{-7}{(n+2)(n+3)}$`), L(R`C’est $u_n-u_{n+1}$ : la soustraction est inversée.`, R`That is $u_n-u_{n+1}$: the subtraction is reversed.`, R`هذا هو $u_n-u_{n+1}$: الطرح معكوس.`), 'algebra'),
            no(L(R`$\dfrac{1}{(n+2)(n+3)}$`, R`$\dfrac{1}{(n+2)(n+3)}$`, R`$\dfrac{1}{(n+2)(n+3)}$`), L(R`Le numérateur de $u_{n+1}$ est $3(n+1)-1=3n+2$, pas $3n$.`, R`The numerator of $u_{n+1}$ is $3(n+1)-1=3n+2$, not $3n$.`, R`بسط $u_{n+1}$ هو $3(n+1)-1=3n+2$ وليس $3n$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$u_{n+1}-u_n=\dfrac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}=\dfrac{7}{(n+2)(n+3)}>0$ : la suite est strictement croissante.`, R`$u_{n+1}-u_n=\dfrac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}=\dfrac{7}{(n+2)(n+3)}>0$: the sequence is strictly increasing.`, R`$u_{n+1}-u_n=\dfrac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}=\dfrac{7}{(n+2)(n+3)}>0$: المتتالية تزايدية قطعا.`)
        },
        {
          id: 'c3-m2', difficulty: 3,
          skill: L('Choisir la bonne méthode', 'Choosing the right method', 'اختيار الطريقة المناسبة'),
          stem: L(R`$u_0=\frac{1}{2}$ et $u_{n+1}=u_n-u_n^2$. Quel est le sens de variation de $(u_n)$ ?`, R`$u_0=\frac{1}{2}$ and $u_{n+1}=u_n-u_n^2$. What is the monotonicity of $(u_n)$?`, R`$u_0=\frac{1}{2}$ و$u_{n+1}=u_n-u_n^2$. ما هو منحى تغير $(u_n)$؟`),
          options: [
            ok(L('Décroissante', 'Decreasing', 'تناقصية')),
            no(L('Croissante', 'Increasing', 'تزايدية'), L(R`$u_{n+1}-u_n=-u_n^2$ est toujours négatif ou nul.`, R`$u_{n+1}-u_n=-u_n^2$ is always negative or zero.`, R`$u_{n+1}-u_n=-u_n^2$ سالب أو منعدم دائما.`), 'algebra'),
            no(L(R`On ne peut pas conclure sans connaître le signe de $u_n$.`, R`You can’t conclude without knowing the sign of $u_n$.`, R`لا يمكن الاستنتاج دون معرفة إشارة $u_n$.`), L(R`Avec la différence, le signe de $u_n$ est inutile : $-u_n^2\le 0$ quel que soit $u_n$. C’est la méthode du quotient qui en aurait besoin.`, R`With the difference, the sign of $u_n$ is irrelevant: $-u_n^2\le 0$ whatever $u_n$ is. Only the ratio method would need it.`, R`مع الفرق، إشارة $u_n$ غير ضرورية: $-u_n^2\le 0$ مهما كان $u_n$. طريقة الخارج وحدها تحتاجها.`), 'ratio-sign'),
            no(L(R`Décroissante seulement si $u_n>0$ pour tout $n$`, R`Decreasing only if $u_n>0$ for every $n$`, R`تناقصية فقط إذا كان $u_n>0$ لكل $n$`), L(R`Aucune condition de signe n’est nécessaire : $u_{n+1}-u_n=-u_n^2\le 0$ pour tout réel $u_n$.`, R`No sign condition is needed: $u_{n+1}-u_n=-u_n^2\le 0$ for any real $u_n$.`, R`لا حاجة لأي شرط على الإشارة: $u_{n+1}-u_n=-u_n^2\le 0$ لكل عدد حقيقي $u_n$.`), 'ratio-sign')
          ],
          answer: 0,
          explanation: L(R`$u_{n+1}-u_n=-u_n^2\le 0$ pour tout $n$ : la suite est décroissante. La méthode A n’a besoin d’aucune hypothèse de signe.`, R`$u_{n+1}-u_n=-u_n^2\le 0$ for every $n$: the sequence is decreasing. Method A needs no sign assumption.`, R`$u_{n+1}-u_n=-u_n^2\le 0$ لكل $n$: المتتالية تناقصية. الطريقة أ لا تحتاج أي فرضية حول الإشارة.`)
        }
      ]
    }
  };
})(window.SUITES);
