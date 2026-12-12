/* Les suites · help content for the "Je ne comprends pas" tutor (engine: ../tutor.js).
   Pilot: 8 existing exercises, keyed by question id. Hints never state an option's answer;
   guided steps stop one move before the conclusion; the full correction is shown only after a first answer. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const step = (goal, text, q, a) => ({ goal, text, check: q ? { q, a } : undefined });

  // Recall questions (state a definition or theorem, or name the right method) have no working to guide:
  // their per-option feedback already explains each choice. They are listed so the checker can prove full coverage.
  S.tutorExcluded = ['c1-u3', 'c3-u1', 'c3-u3', 'c4-u2', 'c5-u2', 'c5-u3', 'c6-u1', 'c7-u2', 'c7-u3', 'c8-u1', 'c9-u1', 'c9-u2', 'c9-u3',
    'c10-u1', 'c10-u2', 'c10-u3', 'c11-u1', 'c11-u3', 'c12-u1', 'c12-u2', 'c12-u3', 'c13-u1', 'c13-u2', 'c13-u3'];

  S.tutor = Object.assign(S.tutor || {}, {
    /* ───────── c5-a1 · sum of an arithmetic sequence ───────── */
    'c5-a1': {
      hints: [
        L(R`Pour additionner des termes consécutifs d’une suite arithmétique, inutile de les calculer un par un : trois informations suffisent.`,
          R`To add consecutive terms of an arithmetic sequence you don’t need each term: three pieces of information are enough.`,
          R`لجمع حدود متتابعة لمتتالية حسابية لا داعي لحسابها واحدا واحدا: ثلاث معلومات تكفي.`),
        L(R`Ces trois informations : le nombre de termes, le premier terme et le dernier terme de la somme. Compte d’abord les termes de $u_2$ à $u_9$ — attention, ce n’est pas $9-2$.`,
          R`Those three pieces: the number of terms, the first term and the last term of the sum. Count the terms from $u_2$ to $u_9$ first — careful, it isn’t $9-2$.`,
          R`هذه المعلومات الثلاث: عدد الحدود، والحد الأول، والحد الأخير في المجموع. عُدّ أولا الحدود من $u_2$ إلى $u_9$ — انتبه، ليس $9-2$.`),
        L(R`Formule : $S=N\times\dfrac{\text{premier}+\text{dernier}}{2}$. La raison n’est pas nécessaire ici.`,
          R`Formula: $S=N\times\dfrac{\text{first}+\text{last}}{2}$. The common difference isn’t needed here.`,
          R`الصيغة: $S=N\times\dfrac{\text{الأول}+\text{الأخير}}{2}$. الأساس غير ضروري هنا.`)
      ],
      guidedSteps: [
        step(L('choisir l’outil', 'choose the tool', 'اختيار الأداة'),
          L(R`$(u_n)$ est arithmétique de raison $r$. Dans la somme $u_2+\dots+u_9$, deux termes à égale distance des extrémités ont toujours la même somme : c’est pour cela que $S=N\times\frac{\text{premier}+\text{dernier}}{2}$.`,
            R`$(u_n)$ is arithmetic with common difference $r$. In $u_2+\dots+u_9$, two terms equally far from the ends always have the same sum: that is why $S=N\times\frac{\text{first}+\text{last}}{2}$.`,
            R`$(u_n)$ متتالية حسابية أساسها $r$. في المجموع $u_2+\dots+u_9$، كل حدين متساويي البعد عن الطرفين لهما نفس المجموع: لهذا $S=N\times\frac{\text{الأول}+\text{الأخير}}{2}$.`),
          L(R`Pourquoi $u_3+u_8=u_2+u_9$ ?`, R`Why is $u_3+u_8=u_2+u_9$?`, R`لماذا $u_3+u_8=u_2+u_9$؟`),
          L(R`$u_3=u_2+r$ et $u_8=u_9-r$ : les deux $r$ se compensent.`, R`$u_3=u_2+r$ and $u_8=u_9-r$: the two $r$ cancel out.`, R`$u_3=u_2+r$ و$u_8=u_9-r$: يتلاشى $r$ و$-r$.`)),
        step(L('compter les termes', 'count the terms', 'عدّ الحدود'),
          L(R`De $u_p$ à $u_q$ (avec $p\le q$), il y a $q-p+1$ termes : on compte les deux extrémités.`,
            R`From $u_p$ to $u_q$ (with $p\le q$) there are $q-p+1$ terms: both ends are counted.`,
            R`من $u_p$ إلى $u_q$ (مع $p\le q$) يوجد $q-p+1$ حدا: نحسب الطرفين معا.`),
          L(R`Combien de termes compte $u_2+u_3+\dots+u_9$ ?`, R`How many terms does $u_2+u_3+\dots+u_9$ have?`, R`كم حدا في $u_2+u_3+\dots+u_9$؟`),
          L(R`$9-2+1=8$ termes.`, R`$9-2+1=8$ terms.`, R`$9-2+1=8$ حدود.`)),
        step(L('appliquer la formule', 'apply the formula', 'تطبيق الصيغة'),
          L(R`Le premier terme de la somme est $u_2=7$, le dernier est $u_9=28$. Il reste à multiplier le nombre de termes par la moyenne du premier et du dernier.`,
            R`The first term of the sum is $u_2=7$, the last is $u_9=28$. All that remains is to multiply the number of terms by the average of the first and last.`,
            R`الحد الأول في المجموع هو $u_2=7$ والأخير $u_9=28$. يبقى ضرب عدد الحدود في معدل الأول والأخير.`),
          L(R`Que vaut $\dfrac{u_2+u_9}{2}$ ?`, R`What is $\dfrac{u_2+u_9}{2}$?`, R`ما قيمة $\dfrac{u_2+u_9}{2}$؟`),
          L(R`$\dfrac{35}{2}=17{,}5$.`, R`$\dfrac{35}{2}=17.5$.`, R`$\dfrac{35}{2}=17{,}5$.`))
      ],
      commonMistakes: [
        L(R`Compter $9-2=7$ termes au lieu de $8$.`, R`Counting $9-2=7$ terms instead of $8$.`, R`حساب $9-2=7$ حدود بدل $8$.`),
        L(R`Oublier de diviser par $2$ : on obtient le double de la somme.`, R`Forgetting to divide by $2$: you get twice the sum.`, R`نسيان القسمة على $2$: نحصل على ضعف المجموع.`)
      ],
      completeSolution: L(
        R`<p>$(u_n)$ est arithmétique, donc la somme de termes consécutifs vaut $S=N\times\dfrac{\text{premier}+\text{dernier}}{2}$.</p><p>Nombre de termes de $u_2$ à $u_9$ : $N=9-2+1=8$.</p><p>$S=8\times\dfrac{7+28}{2}=8\times 17{,}5=140$.</p><p>Remarque : la raison $r=\dfrac{u_9-u_2}{9-2}=\dfrac{21}{7}=3$ n’intervient pas ; elle permet seulement de contrôler, par exemple $u_3=10$ et $u_8=25$ donnent bien $u_3+u_8=35$.</p>`,
        R`<p>$(u_n)$ is arithmetic, so a sum of consecutive terms is $S=N\times\dfrac{\text{first}+\text{last}}{2}$.</p><p>Number of terms from $u_2$ to $u_9$: $N=9-2+1=8$.</p><p>$S=8\times\dfrac{7+28}{2}=8\times 17.5=140$.</p><p>Note: the common difference $r=\dfrac{u_9-u_2}{9-2}=\dfrac{21}{7}=3$ isn’t used; it only serves as a check, e.g. $u_3=10$ and $u_8=25$ do give $u_3+u_8=35$.</p>`,
        R`<p>$(u_n)$ حسابية، إذن مجموع حدود متتابعة هو $S=N\times\dfrac{\text{الأول}+\text{الأخير}}{2}$.</p><p>عدد الحدود من $u_2$ إلى $u_9$: $N=9-2+1=8$.</p><p>$S=8\times\dfrac{7+28}{2}=8\times 17{,}5=140$.</p><p>ملاحظة: الأساس $r=\dfrac{u_9-u_2}{9-2}=\dfrac{21}{7}=3$ لا يتدخل؛ يفيد فقط للتحقق، مثلا $u_3=10$ و$u_8=25$ يعطيان فعلا $u_3+u_8=35$.</p>`)
    },

    /* ───────── c5-m1 · recognising a geometric sequence ───────── */
    'c5-m1': {
      hints: [
        L(R`Une suite est géométrique si elle s’écrit $u_n=u_0\,q^n$ (ou si $u_{n+1}=q\,u_n$ pour tout $n$). Essaie de mettre $u_n$ sous cette forme.`,
          R`A sequence is geometric if it can be written $u_n=u_0\,q^n$ (or if $u_{n+1}=q\,u_n$ for every $n$). Try to put $u_n$ in that form.`,
          R`تكون المتتالية هندسية إذا أمكن كتابتها $u_n=u_0\,q^n$ (أو إذا كان $u_{n+1}=q\,u_n$ لكل $n$). حاول كتابة $u_n$ على هذا الشكل.`),
        L(R`Utilise les règles des puissances pour n’avoir qu’une seule puissance d’exposant $n$ : $3^{n+1}=3\times3^n$ et $2^{2n}=\left(2^2\right)^n$.`,
          R`Use the power rules to get a single power with exponent $n$: $3^{n+1}=3\times3^n$ and $2^{2n}=\left(2^2\right)^n$.`,
          R`استعمل قواعد القوى للحصول على قوة واحدة أسها $n$: $3^{n+1}=3\times3^n$ و$2^{2n}=\left(2^2\right)^n$.`),
        L(R`Le premier terme est la valeur de la formule en $n=0$ — ce n’est pas forcément le coefficient écrit devant.`,
          R`The first term is the value of the formula at $n=0$ — not necessarily the coefficient written in front.`,
          R`الحد الأول هو قيمة الصيغة عند $n=0$ — وليس بالضرورة المعامل المكتوب في البداية.`)
      ],
      guidedSteps: [
        step(L('savoir ce qu’on cherche', 'know the target', 'معرفة الهدف'),
          L(R`Montrer qu’une suite est géométrique, c’est trouver un réel $q$ indépendant de $n$ tel que $u_{n+1}=q\,u_n$. Si l’on obtient $u_n=a\,q^n$, c’est gagné : $u_{n+1}=a\,q^{n+1}=q\,u_n$.`,
            R`Showing a sequence is geometric means finding a real $q$, independent of $n$, with $u_{n+1}=q\,u_n$. Getting $u_n=a\,q^n$ settles it: $u_{n+1}=a\,q^{n+1}=q\,u_n$.`,
            R`إثبات أن متتالية هندسية يعني إيجاد عدد حقيقي $q$ لا يتعلق بـ $n$ بحيث $u_{n+1}=q\,u_n$. إذا حصلنا على $u_n=a\,q^n$ انتهى الأمر: $u_{n+1}=a\,q^{n+1}=q\,u_n$.`),
          L(R`Une suite $u_n=a\,b^n$ (avec $b\neq1$, $a\neq0$) peut-elle être arithmétique ?`, R`Can a sequence $u_n=a\,b^n$ (with $b\neq1$, $a\neq0$) be arithmetic?`, R`هل يمكن لمتتالية $u_n=a\,b^n$ (مع $b\neq1$ و$a\neq0$) أن تكون حسابية؟`),
          L(R`Non : $u_{n+1}-u_n=a\,b^n(b-1)$ dépend de $n$.`, R`No: $u_{n+1}-u_n=a\,b^n(b-1)$ depends on $n$.`, R`لا: $u_{n+1}-u_n=a\,b^n(b-1)$ يتعلق بـ $n$.`)),
        step(L('transformer les puissances', 'rewrite the powers', 'تحويل القوى'),
          L(R`On sépare ce qui dépend de $n$ : $3^{n+1}=3\times3^n$ et $2^{2n}=(2^2)^n=4^n$. Ainsi $u_n=5\times3\times\dfrac{3^n}{4^n}$.`,
            R`Separate what depends on $n$: $3^{n+1}=3\times3^n$ and $2^{2n}=(2^2)^n=4^n$. So $u_n=5\times3\times\dfrac{3^n}{4^n}$.`,
            R`نفصل ما يتعلق بـ $n$: $3^{n+1}=3\times3^n$ و$2^{2n}=(2^2)^n=4^n$. إذن $u_n=5\times3\times\dfrac{3^n}{4^n}$.`),
          L(R`Vérifie sur un exemple : compare $2^{2\times3}$ et $4^3$.`, R`Check on an example: compare $2^{2\times3}$ and $4^3$.`, R`تحقق بمثال: قارن $2^{2\times3}$ و$4^3$.`),
          L(R`$2^6=64=4^3$. En revanche $2^3=8$ : remplacer $2^{2n}$ par $2^n$ serait faux.`, R`$2^6=64=4^3$. But $2^3=8$: replacing $2^{2n}$ by $2^n$ would be wrong.`, R`$2^6=64=4^3$. أما $2^3=8$: تعويض $2^{2n}$ بـ $2^n$ خطأ.`)),
        step(L('identifier la raison et le premier terme', 'read off the ratio and first term', 'تحديد الأساس والحد الأول'),
          L(R`En regroupant $\dfrac{3^n}{4^n}=\left(\dfrac34\right)^n$, la suite a la forme $a\,q^n$. La raison est le nombre élevé à la puissance $n$ ; le premier terme est $a$, la valeur en $n=0$.`,
            R`Grouping $\dfrac{3^n}{4^n}=\left(\dfrac34\right)^n$, the sequence has the form $a\,q^n$. The ratio is the number raised to the power $n$; the first term is $a$, the value at $n=0$.`,
            R`بتجميع $\dfrac{3^n}{4^n}=\left(\dfrac34\right)^n$ تصبح المتتالية على شكل $a\,q^n$. الأساس هو العدد المرفوع إلى القوة $n$؛ والحد الأول هو $a$، أي القيمة عند $n=0$.`),
          L(R`Dans la formule de départ, pourquoi $u_0$ n’est-il pas $5$ ?`, R`In the original formula, why isn’t $u_0$ equal to $5$?`, R`في الصيغة الأصلية، لماذا لا يساوي $u_0$ العدد $5$؟`),
          L(R`Pour $n=0$, $3^{n+1}=3^1=3$ : un facteur $3$ s’ajoute au $5$.`, R`For $n=0$, $3^{n+1}=3^1=3$: an extra factor $3$ multiplies the $5$.`, R`عند $n=0$ يكون $3^{n+1}=3^1=3$: عامل $3$ يُضرب في $5$.`))
      ],
      commonMistakes: [
        L(R`Confondre $2^{2n}$ avec $2^n$, ce qui donne la raison $\frac32$.`, R`Confusing $2^{2n}$ with $2^n$, which gives the ratio $\frac32$.`, R`الخلط بين $2^{2n}$ و$2^n$، مما يعطي الأساس $\frac32$.`),
        L(R`Prendre le coefficient $5$ pour premier terme sans calculer $u_0$.`, R`Taking the coefficient $5$ as the first term without computing $u_0$.`, R`أخذ المعامل $5$ حدا أول دون حساب $u_0$.`)
      ],
      completeSolution: L(
        R`<p>Pour tout $n\ge0$ : $3^{n+1}=3\times3^n$ et $2^{2n}=(2^2)^n=4^n$, donc</p><p>$$u_n=\frac{5\times3\times3^n}{4^n}=15\left(\frac34\right)^n.$$</p><p>Alors $u_{n+1}=15\left(\frac34\right)^{n+1}=\frac34\,u_n$ pour tout $n$ : $(u_n)$ est géométrique de raison $q=\frac34$ et de premier terme $u_0=15$.</p><p>Contrôle : $u_1=\dfrac{5\times9}{4}=\dfrac{45}{4}$ et $\dfrac34\times15=\dfrac{45}{4}$.</p>`,
        R`<p>For every $n\ge0$: $3^{n+1}=3\times3^n$ and $2^{2n}=(2^2)^n=4^n$, so</p><p>$$u_n=\frac{5\times3\times3^n}{4^n}=15\left(\frac34\right)^n.$$</p><p>Then $u_{n+1}=15\left(\frac34\right)^{n+1}=\frac34\,u_n$ for every $n$: $(u_n)$ is geometric with ratio $q=\frac34$ and first term $u_0=15$.</p><p>Check: $u_1=\dfrac{5\times9}{4}=\dfrac{45}{4}$ and $\dfrac34\times15=\dfrac{45}{4}$.</p>`,
        R`<p>لكل $n\ge0$: $3^{n+1}=3\times3^n$ و$2^{2n}=(2^2)^n=4^n$، إذن</p><p>$$u_n=\frac{5\times3\times3^n}{4^n}=15\left(\frac34\right)^n.$$</p><p>ومنه $u_{n+1}=15\left(\frac34\right)^{n+1}=\frac34\,u_n$ لكل $n$: $(u_n)$ هندسية أساسها $q=\frac34$ وحدها الأول $u_0=15$.</p><p>تحقق: $u_1=\dfrac{5\times9}{4}=\dfrac{45}{4}$ و$\dfrac34\times15=\dfrac{45}{4}$.</p>`)
    },

    /* ───────── c2-m1 · from a recurrence to an explicit formula ───────── */
    'c2-m1': {
      hints: [
        L(R`L’écart $u_{n+1}-u_n=2n+1$ change avec $n$ : la suite n’est pas arithmétique. Commence par calculer quelques termes pour voir apparaître une régularité.`,
          R`The gap $u_{n+1}-u_n=2n+1$ changes with $n$: the sequence isn’t arithmetic. Start by computing a few terms to spot a pattern.`,
          R`الفرق $u_{n+1}-u_n=2n+1$ يتغير مع $n$: المتتالية ليست حسابية. ابدأ بحساب بعض الحدود لتظهر لك قاعدة.`),
        L(R`On peut écrire $u_n-u_0$ comme la somme de tous les écarts successifs : $u_n-u_0=(u_1-u_0)+(u_2-u_1)+\dots+(u_n-u_{n-1})$.`,
          R`You can write $u_n-u_0$ as the sum of all successive gaps: $u_n-u_0=(u_1-u_0)+(u_2-u_1)+\dots+(u_n-u_{n-1})$.`,
          R`يمكن كتابة $u_n-u_0$ كمجموع كل الفروق المتتالية: $u_n-u_0=(u_1-u_0)+(u_2-u_1)+\dots+(u_n-u_{n-1})$.`),
        L(R`Ces écarts sont les nombres impairs $1,3,5,\dots$ La somme des $n$ premiers impairs est un résultat classique (pense à un carré).`,
          R`Those gaps are the odd numbers $1,3,5,\dots$ The sum of the first $n$ odd numbers is a classic result (think of a square).`,
          R`هذه الفروق هي الأعداد الفردية $1,3,5,\dots$ ومجموع أول $n$ عدد فردي نتيجة معروفة (فكّر في مربع).`)
      ],
      guidedSteps: [
        step(L('explorer', 'explore', 'الاستكشاف'),
          L(R`Calculons : $u_1=u_0+1=4$, $u_2=u_1+3=7$, $u_3=u_2+5=12$. Les écarts sont $1,3,5,\dots$ : ils augmentent de $2$ à chaque fois.`,
            R`Compute: $u_1=u_0+1=4$, $u_2=u_1+3=7$, $u_3=u_2+5=12$. The gaps are $1,3,5,\dots$: they grow by $2$ each time.`,
            R`نحسب: $u_1=u_0+1=4$، $u_2=u_1+3=7$، $u_3=u_2+5=12$. الفروق هي $1,3,5,\dots$: تزداد بـ $2$ كل مرة.`),
          L(R`Calcule $u_4$.`, R`Compute $u_4$.`, R`احسب $u_4$.`),
          L(R`$u_4=u_3+2\times3+1=19$.`, R`$u_4=u_3+2\times3+1=19$.`, R`$u_4=u_3+2\times3+1=19$.`)),
        step(L('somme télescopique', 'telescoping sum', 'المجموع المتداخل'),
          L(R`En additionnant les égalités $u_{k+1}-u_k=2k+1$ pour $k=0,1,\dots,n-1$, les termes intermédiaires se simplifient : $u_n-u_0=\displaystyle\sum_{k=0}^{n-1}(2k+1)$.`,
            R`Adding the equalities $u_{k+1}-u_k=2k+1$ for $k=0,1,\dots,n-1$, the middle terms cancel: $u_n-u_0=\displaystyle\sum_{k=0}^{n-1}(2k+1)$.`,
            R`بجمع المتساويات $u_{k+1}-u_k=2k+1$ من أجل $k=0,1,\dots,n-1$ تتلاشى الحدود الوسطى: $u_n-u_0=\displaystyle\sum_{k=0}^{n-1}(2k+1)$.`),
          L(R`Pourquoi la somme s’arrête-t-elle à $k=n-1$ ?`, R`Why does the sum stop at $k=n-1$?`, R`لماذا يتوقف المجموع عند $k=n-1$؟`),
          L(R`Le dernier écart utile est $u_n-u_{n-1}$, obtenu pour $k=n-1$.`, R`The last gap needed is $u_n-u_{n-1}$, given by $k=n-1$.`, R`آخر فرق نحتاجه هو $u_n-u_{n-1}$، ونحصل عليه عند $k=n-1$.`)),
        step(L('calculer la somme', 'compute the sum', 'حساب المجموع'),
          L(R`$\displaystyle\sum_{k=0}^{n-1}(2k+1)=2\sum_{k=0}^{n-1}k+n=2\times\frac{(n-1)n}{2}+n$ (somme des entiers de $0$ à $n-1$, plus $n$ fois le nombre $1$).`,
            R`$\displaystyle\sum_{k=0}^{n-1}(2k+1)=2\sum_{k=0}^{n-1}k+n=2\times\frac{(n-1)n}{2}+n$ (sum of the integers $0$ to $n-1$, plus $1$ added $n$ times).`,
            R`$\displaystyle\sum_{k=0}^{n-1}(2k+1)=2\sum_{k=0}^{n-1}k+n=2\times\frac{(n-1)n}{2}+n$ (مجموع الأعداد من $0$ إلى $n-1$، زائد $1$ مكرر $n$ مرة).`),
          L(R`Simplifie $(n-1)n+n$.`, R`Simplify $(n-1)n+n$.`, R`بسّط $(n-1)n+n$.`),
          L(R`$n^2-n+n=n^2$.`, R`$n^2-n+n=n^2$.`, R`$n^2-n+n=n^2$.`)),
        step(L('contrôler', 'check', 'التحقق'),
          L(R`Une fois ta formule obtenue avec $u_n=u_0+\dots$, contrôle-la sur plusieurs rangs ($n=0,1,2,3$) et vérifie qu’elle respecte la relation de récurrence.`,
            R`Once you have your formula from $u_n=u_0+\dots$, test it at several ranks ($n=0,1,2,3$) and check that it satisfies the recurrence.`,
            R`بعد الحصول على صيغتك من $u_n=u_0+\dots$، اختبرها عند عدة رتب ($n=0,1,2,3$) وتحقق أنها تحقق علاقة الترجع.`),
          L(R`Pourquoi tester seulement $n=0$ ne suffit-il pas ?`, R`Why isn’t testing $n=0$ alone enough?`, R`لماذا لا يكفي اختبار $n=0$ وحده؟`),
          L(R`Plusieurs formules donnent $3$ en $n=0$, par exemple $(n+1)^2+2$, qui donne pourtant $6\neq4$ en $n=1$.`, R`Several formulas give $3$ at $n=0$, e.g. $(n+1)^2+2$, which however gives $6\neq4$ at $n=1$.`, R`عدة صيغ تعطي $3$ عند $n=0$، مثلا $(n+1)^2+2$، لكنها تعطي $6\neq4$ عند $n=1$.`))
      ],
      commonMistakes: [
        L(R`Traiter la suite comme arithmétique alors que l’écart $2n+1$ dépend de $n$.`, R`Treating the sequence as arithmetic although the gap $2n+1$ depends on $n$.`, R`معاملة المتتالية كحسابية رغم أن الفرق $2n+1$ يتعلق بـ $n$.`),
        L(R`Valider une formule sur un seul terme.`, R`Accepting a formula after checking a single term.`, R`قبول صيغة بعد التحقق من حد واحد فقط.`)
      ],
      completeSolution: L(
        R`<p>Pour $n\ge1$, en sommant $u_{k+1}-u_k=2k+1$ pour $k$ de $0$ à $n-1$ (somme télescopique) :</p><p>$$u_n-u_0=\sum_{k=0}^{n-1}(2k+1)=2\cdot\frac{(n-1)n}{2}+n=n^2.$$</p><p>Donc $u_n=n^2+3$, formule encore vraie pour $n=0$.</p><p>Vérification par récurrence : $u_0=0^2+3$ ; si $u_n=n^2+3$, alors $u_{n+1}=n^2+3+2n+1=(n+1)^2+3$.</p>`,
        R`<p>For $n\ge1$, summing $u_{k+1}-u_k=2k+1$ for $k$ from $0$ to $n-1$ (telescoping sum):</p><p>$$u_n-u_0=\sum_{k=0}^{n-1}(2k+1)=2\cdot\frac{(n-1)n}{2}+n=n^2.$$</p><p>So $u_n=n^2+3$, which also holds for $n=0$.</p><p>Check by induction: $u_0=0^2+3$; if $u_n=n^2+3$, then $u_{n+1}=n^2+3+2n+1=(n+1)^2+3$.</p>`,
        R`<p>من أجل $n\ge1$، بجمع $u_{k+1}-u_k=2k+1$ من $k=0$ إلى $n-1$ (مجموع متداخل):</p><p>$$u_n-u_0=\sum_{k=0}^{n-1}(2k+1)=2\cdot\frac{(n-1)n}{2}+n=n^2.$$</p><p>إذن $u_n=n^2+3$، وهي صحيحة أيضا عند $n=0$.</p><p>تحقق بالترجع: $u_0=0^2+3$؛ وإذا كان $u_n=n^2+3$ فإن $u_{n+1}=n^2+3+2n+1=(n+1)^2+3$.</p>`)
    },

    /* ───────── c6-a1 · auxiliary sequence ───────── */
    'c6-a1': {
      hints: [
        L(R`La suite n’est ni arithmétique ni géométrique à cause du « $+1$ ». La méthode du cours : introduire une suite auxiliaire $v_n=u_n-\ell$ bien choisie.`,
          R`The sequence is neither arithmetic nor geometric because of the “$+1$”. The course method: introduce a well-chosen auxiliary sequence $v_n=u_n-\ell$.`,
          R`المتتالية ليست حسابية ولا هندسية بسبب «$+1$». طريقة الدرس: إدخال متتالية مساعدة $v_n=u_n-\ell$ مختارة جيدا.`),
        L(R`Le bon $\ell$ est la valeur d’une suite constante qui vérifierait la même relation : résous $\ell=\frac12\ell+1$.`,
          R`The right $\ell$ is the value of a constant sequence satisfying the same relation: solve $\ell=\frac12\ell+1$.`,
          R`العدد $\ell$ المناسب هو قيمة متتالية ثابتة تحقق نفس العلاقة: حل $\ell=\frac12\ell+1$.`),
        L(R`Montre ensuite que $(v_n)$ est géométrique, et n’oublie pas que son premier terme est $v_0=u_0-\ell$, pas $u_0$.`,
          R`Then show $(v_n)$ is geometric, and remember its first term is $v_0=u_0-\ell$, not $u_0$.`,
          R`بيّن بعد ذلك أن $(v_n)$ هندسية، ولا تنس أن حدها الأول $v_0=u_0-\ell$ وليس $u_0$.`)
      ],
      guidedSteps: [
        step(L('trouver la constante', 'find the constant', 'إيجاد الثابت'),
          L(R`Si une suite constante égale à $\ell$ vérifie $u_{n+1}=\frac12u_n+1$, alors l’écart $u_n-\ell$ vérifiera une relation sans « $+1$ » : c’est l’idée de la suite auxiliaire.`,
            R`If a constant sequence equal to $\ell$ satisfies $u_{n+1}=\frac12u_n+1$, then the gap $u_n-\ell$ satisfies a relation without the “$+1$”: that is the idea of the auxiliary sequence.`,
            R`إذا كانت متتالية ثابتة تساوي $\ell$ تحقق $u_{n+1}=\frac12u_n+1$، فإن الفرق $u_n-\ell$ يحقق علاقة بدون «$+1$»: تلك فكرة المتتالية المساعدة.`),
          L(R`Résous $\ell=\frac12\ell+1$.`, R`Solve $\ell=\frac12\ell+1$.`, R`حل $\ell=\frac12\ell+1$.`),
          L(R`$\frac12\ell=1$, donc $\ell=2$.`, R`$\frac12\ell=1$, so $\ell=2$.`, R`$\frac12\ell=1$، إذن $\ell=2$.`)),
        step(L('montrer que $(v_n)$ est géométrique', 'show $(v_n)$ is geometric', 'إثبات أن $(v_n)$ هندسية'),
          L(R`Avec $v_n=u_n-2$ : $v_{n+1}=u_{n+1}-2=\frac12u_n+1-2=\frac12u_n-1=\frac12(u_n-2)=\frac12v_n$. On remplace $u_{n+1}$ par sa définition, puis on factorise par $\frac12$.`,
            R`With $v_n=u_n-2$: $v_{n+1}=u_{n+1}-2=\frac12u_n+1-2=\frac12u_n-1=\frac12(u_n-2)=\frac12v_n$. Replace $u_{n+1}$ by its definition, then factor out $\frac12$.`,
            R`مع $v_n=u_n-2$: $v_{n+1}=u_{n+1}-2=\frac12u_n+1-2=\frac12u_n-1=\frac12(u_n-2)=\frac12v_n$. نعوض $u_{n+1}$ بتعريفها ثم نعمل $\frac12$.`),
          L(R`Pourquoi $\frac12u_n-1=\frac12(u_n-2)$ ?`, R`Why is $\frac12u_n-1=\frac12(u_n-2)$?`, R`لماذا $\frac12u_n-1=\frac12(u_n-2)$؟`),
          L(R`En développant : $\frac12u_n-\frac12\times2=\frac12u_n-1$.`, R`Expanding: $\frac12u_n-\frac12\times2=\frac12u_n-1$.`, R`بالنشر: $\frac12u_n-\frac12\times2=\frac12u_n-1$.`)),
        step(L('revenir à $u_n$', 'return to $u_n$', 'الرجوع إلى $u_n$'),
          L(R`$(v_n)$ est géométrique de raison $\frac12$, donc $v_n=v_0\left(\frac12\right)^n$. Il reste à calculer $v_0$, puis à écrire $u_n=v_n+2$.`,
            R`$(v_n)$ is geometric with ratio $\frac12$, so $v_n=v_0\left(\frac12\right)^n$. It remains to compute $v_0$, then write $u_n=v_n+2$.`,
            R`$(v_n)$ هندسية أساسها $\frac12$، إذن $v_n=v_0\left(\frac12\right)^n$. يبقى حساب $v_0$ ثم كتابة $u_n=v_n+2$.`),
          L(R`Que vaut $v_0$ ?`, R`What is $v_0$?`, R`ما قيمة $v_0$؟`),
          L(R`$v_0=u_0-2=3$.`, R`$v_0=u_0-2=3$.`, R`$v_0=u_0-2=3$.`))
      ],
      commonMistakes: [
        L(R`Prendre $v_0=u_0$ au lieu de $v_0=u_0-\ell$.`, R`Taking $v_0=u_0$ instead of $v_0=u_0-\ell$.`, R`أخذ $v_0=u_0$ بدل $v_0=u_0-\ell$.`),
        L(R`Se tromper de signe en revenant à $u_n$ : $u_n=v_n+\ell$, pas $\ell-v_n$.`, R`Getting the sign wrong when returning to $u_n$: $u_n=v_n+\ell$, not $\ell-v_n$.`, R`الخطأ في الإشارة عند الرجوع إلى $u_n$: $u_n=v_n+\ell$ وليس $\ell-v_n$.`)
      ],
      completeSolution: L(
        R`<p>Point fixe : $\ell=\frac12\ell+1\iff\ell=2$. On pose $v_n=u_n-2$.</p><p>Pour tout $n$ : $v_{n+1}=\frac12u_n+1-2=\frac12(u_n-2)=\frac12v_n$, donc $(v_n)$ est géométrique de raison $\frac12$ et de premier terme $v_0=u_0-2=3$.</p><p>Ainsi $v_n=3\left(\frac12\right)^n$ et $$u_n=v_n+2=2+3\left(\frac12\right)^n.$$</p><p>Contrôle : $u_0=2+3=5$ et $u_1=2+\frac32=\frac72=\frac12\times5+1$.</p>`,
        R`<p>Fixed point: $\ell=\frac12\ell+1\iff\ell=2$. Let $v_n=u_n-2$.</p><p>For every $n$: $v_{n+1}=\frac12u_n+1-2=\frac12(u_n-2)=\frac12v_n$, so $(v_n)$ is geometric with ratio $\frac12$ and first term $v_0=u_0-2=3$.</p><p>Hence $v_n=3\left(\frac12\right)^n$ and $$u_n=v_n+2=2+3\left(\frac12\right)^n.$$</p><p>Check: $u_0=2+3=5$ and $u_1=2+\frac32=\frac72=\frac12\times5+1$.</p>`,
        R`<p>النقطة الصامدة: $\ell=\frac12\ell+1\iff\ell=2$. نضع $v_n=u_n-2$.</p><p>لكل $n$: $v_{n+1}=\frac12u_n+1-2=\frac12(u_n-2)=\frac12v_n$، إذن $(v_n)$ هندسية أساسها $\frac12$ وحدها الأول $v_0=u_0-2=3$.</p><p>ومنه $v_n=3\left(\frac12\right)^n$ و$$u_n=v_n+2=2+3\left(\frac12\right)^n.$$</p><p>تحقق: $u_0=2+3=5$ و$u_1=2+\frac32=\frac72=\frac12\times5+1$.</p>`)
    },

    /* ───────── c3-m1 · monotonicity through u(n+1) − u(n) ───────── */
    'c3-m1': {
      hints: [
        L(R`Commence par écrire $u_{n+1}$ : remplace $n$ par $n+1$ partout, au numérateur et au dénominateur.`,
          R`Start by writing $u_{n+1}$: replace $n$ by $n+1$ everywhere, in the numerator and in the denominator.`,
          R`ابدأ بكتابة $u_{n+1}$: عوّض $n$ بـ $n+1$ في كل مكان، في البسط وفي المقام.`),
        L(R`Pour soustraire les deux fractions, mets-les au même dénominateur $(n+2)(n+3)$.`,
          R`To subtract the two fractions, put them over the common denominator $(n+2)(n+3)$.`,
          R`لطرح الكسرين، وحّد المقامين: $(n+2)(n+3)$.`),
        L(R`Développe soigneusement le numérateur, en gardant des parenthèses autour du produit soustrait : les termes en $n^2$ et en $n$ disparaissent.`,
          R`Expand the numerator carefully, keeping brackets around the product being subtracted: the $n^2$ and $n$ terms vanish.`,
          R`انشر البسط بعناية مع الاحتفاظ بالأقواس حول الجداء المطروح: تختفي الحدود التي فيها $n^2$ و$n$.`)
      ],
      guidedSteps: [
        step(L('écrire $u_{n+1}$', 'write $u_{n+1}$', 'كتابة $u_{n+1}$'),
          L(R`$u_{n+1}=\dfrac{3(n+1)-1}{(n+1)+2}=\dfrac{3n+2}{n+3}$. Pourquoi cette étape ? Le signe de $u_{n+1}-u_n$ donne le sens de variation.`,
            R`$u_{n+1}=\dfrac{3(n+1)-1}{(n+1)+2}=\dfrac{3n+2}{n+3}$. Why this step? The sign of $u_{n+1}-u_n$ gives the monotonicity.`,
            R`$u_{n+1}=\dfrac{3(n+1)-1}{(n+1)+2}=\dfrac{3n+2}{n+3}$. لماذا هذه الخطوة؟ إشارة $u_{n+1}-u_n$ تعطي منحى التغير.`),
          L(R`Contrôle : que donne la formule de $u_{n+1}$ pour $n=0$ ? Compare avec $u_1$.`, R`Check: what does the formula for $u_{n+1}$ give at $n=0$? Compare with $u_1$.`, R`تحقق: ماذا تعطي صيغة $u_{n+1}$ عند $n=0$؟ قارن مع $u_1$.`),
          L(R`$\frac23$, et $u_1=\frac{3-1}{1+2}=\frac23$.`, R`$\frac23$, and $u_1=\frac{3-1}{1+2}=\frac23$.`, R`$\frac23$، و$u_1=\frac{3-1}{1+2}=\frac23$.`)),
        step(L('même dénominateur', 'common denominator', 'توحيد المقامين'),
          L(R`$u_{n+1}-u_n=\dfrac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}$.`,
            R`$u_{n+1}-u_n=\dfrac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}$.`,
            R`$u_{n+1}-u_n=\dfrac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}$.`),
          L(R`Pourquoi faut-il des parenthèses autour de $(3n-1)(n+3)$ ?`, R`Why are brackets needed around $(3n-1)(n+3)$?`, R`لماذا نحتاج أقواسا حول $(3n-1)(n+3)$؟`),
          L(R`Le signe « $-$ » porte sur tout le produit ; sans parenthèses, on change le signe d’un seul terme.`, R`The minus sign applies to the whole product; without brackets only one term changes sign.`, R`علامة «$-$» تطبق على الجداء كله؛ بدون أقواس تتغير إشارة حد واحد فقط.`)),
        step(L('développer', 'expand', 'النشر'),
          L(R`$(3n+2)(n+2)=3n^2+8n+4$ et $(3n-1)(n+3)=3n^2+8n-3$. Il reste à faire la différence, puis à lire le signe du quotient.`,
            R`$(3n+2)(n+2)=3n^2+8n+4$ and $(3n-1)(n+3)=3n^2+8n-3$. What remains is the difference, then the sign of the quotient.`,
            R`$(3n+2)(n+2)=3n^2+8n+4$ و$(3n-1)(n+3)=3n^2+8n-3$. يبقى حساب الفرق ثم قراءة إشارة الخارج.`),
          L(R`Le dénominateur $(n+2)(n+3)$ peut-il être négatif pour $n\ge0$ ?`, R`Can the denominator $(n+2)(n+3)$ be negative for $n\ge0$?`, R`هل يمكن أن يكون المقام $(n+2)(n+3)$ سالبا من أجل $n\ge0$؟`),
          L(R`Non : les deux facteurs sont strictement positifs, donc le signe vient du numérateur.`, R`No: both factors are strictly positive, so the sign comes from the numerator.`, R`لا: العاملان موجبان قطعا، إذن الإشارة تأتي من البسط.`))
      ],
      commonMistakes: [
        L(R`Remplacer $n$ par $n+1$ seulement au numérateur.`, R`Replacing $n$ by $n+1$ in the numerator only.`, R`تعويض $n$ بـ $n+1$ في البسط فقط.`),
        L(R`Oublier de distribuer le signe « $-$ » sur tout le second produit.`, R`Forgetting to distribute the minus sign over the whole second product.`, R`نسيان توزيع علامة «$-$» على الجداء الثاني كله.`),
        L(R`Calculer $u_n-u_{n+1}$ au lieu de $u_{n+1}-u_n$, ce qui inverse le signe.`, R`Computing $u_n-u_{n+1}$ instead of $u_{n+1}-u_n$, which flips the sign.`, R`حساب $u_n-u_{n+1}$ بدل $u_{n+1}-u_n$، مما يعكس الإشارة.`)
      ],
      completeSolution: L(
        R`<p>$u_{n+1}=\dfrac{3n+2}{n+3}$, donc</p><p>$$u_{n+1}-u_n=\frac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}=\frac{(3n^2+8n+4)-(3n^2+8n-3)}{(n+2)(n+3)}=\frac{7}{(n+2)(n+3)}.$$</p><p>Pour $n\ge0$, ce quotient est strictement positif : $(u_n)$ est strictement croissante.</p><p>Contrôle en $n=0$ : $u_1-u_0=\frac23-\left(-\frac12\right)=\frac76=\frac{7}{2\times3}$.</p>`,
        R`<p>$u_{n+1}=\dfrac{3n+2}{n+3}$, so</p><p>$$u_{n+1}-u_n=\frac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}=\frac{(3n^2+8n+4)-(3n^2+8n-3)}{(n+2)(n+3)}=\frac{7}{(n+2)(n+3)}.$$</p><p>For $n\ge0$ this quotient is strictly positive: $(u_n)$ is strictly increasing.</p><p>Check at $n=0$: $u_1-u_0=\frac23-\left(-\frac12\right)=\frac76=\frac{7}{2\times3}$.</p>`,
        R`<p>$u_{n+1}=\dfrac{3n+2}{n+3}$، إذن</p><p>$$u_{n+1}-u_n=\frac{(3n+2)(n+2)-(3n-1)(n+3)}{(n+2)(n+3)}=\frac{(3n^2+8n+4)-(3n^2+8n-3)}{(n+2)(n+3)}=\frac{7}{(n+2)(n+3)}.$$</p><p>من أجل $n\ge0$ هذا الخارج موجب قطعا: $(u_n)$ تزايدية قطعا.</p><p>تحقق عند $n=0$: $u_1-u_0=\frac23-\left(-\frac12\right)=\frac76=\frac{7}{2\times3}$.</p>`)
    },

    /* ───────── c4-m2 · induction: a lower bound ───────── */
    'c4-m2': {
      hints: [
        L(R`Récurrence : l’initialisation ($u_0=3\ge2$) est immédiate. Pour l’hérédité, suppose $u_n\ge2$ et compare $u_{n+1}$ à $2$ en étudiant le signe de $u_{n+1}-2$.`,
          R`Induction: the base case ($u_0=3\ge2$) is immediate. For the inductive step, assume $u_n\ge2$ and compare $u_{n+1}$ with $2$ by studying the sign of $u_{n+1}-2$.`,
          R`الترجع: التحقق عند $n=0$ ($u_0=3\ge2$) فوري. للوراثة، افترض $u_n\ge2$ وقارن $u_{n+1}$ بـ $2$ بدراسة إشارة $u_{n+1}-2$.`),
        L(R`Écris $u_{n+1}-2$ en une seule fraction et regarde son numérateur : il ressemble à une identité remarquable.`,
          R`Write $u_{n+1}-2$ as a single fraction and look at its numerator: it looks like a special product.`,
          R`اكتب $u_{n+1}-2$ على شكل كسر واحد وانظر إلى بسطه: يشبه متطابقة هامة.`),
        L(R`Méfie-toi d’un argument qui utilise « la suite est croissante » : rien dans l’énoncé ne le dit.`,
          R`Be wary of an argument using “the sequence is increasing”: nothing in the statement says so.`,
          R`احذر من استدلال يستعمل «المتتالية تزايدية»: لا شيء في النص يقول ذلك.`)
      ],
      guidedSteps: [
        step(L('poser la récurrence', 'set up the induction', 'إعداد الاستدلال بالترجع'),
          L(R`Soit $P(n)$ : « $u_n\ge2$ ». Initialisation : $u_0=3\ge2$. Hérédité : on suppose $P(n)$ vraie pour un $n$ donné et on prouve $P(n+1)$.`,
            R`Let $P(n)$: “$u_n\ge2$”. Base case: $u_0=3\ge2$. Inductive step: assume $P(n)$ for some $n$ and prove $P(n+1)$.`,
            R`لتكن $P(n)$: «$u_n\ge2$». التحقق: $u_0=3\ge2$. الوراثة: نفترض $P(n)$ صحيحة من أجل $n$ معين ونبرهن $P(n+1)$.`),
          L(R`Pourquoi a-t-on besoin de $u_n\neq0$ ?`, R`Why do we need $u_n\neq0$?`, R`لماذا نحتاج $u_n\neq0$؟`),
          L(R`On divise par $2u_n$ ; l’hypothèse $u_n\ge2$ le garantit.`, R`We divide by $2u_n$; the hypothesis $u_n\ge2$ guarantees it.`, R`نقسم على $2u_n$؛ والفرضية $u_n\ge2$ تضمن ذلك.`)),
        step(L('se ramener à un signe', 'reduce to a sign', 'الرجوع إلى دراسة إشارة'),
          L(R`$u_{n+1}-2=\dfrac{u_n^2+4}{2u_n}-\dfrac{4u_n}{2u_n}=\dfrac{u_n^2-4u_n+4}{2u_n}$.`,
            R`$u_{n+1}-2=\dfrac{u_n^2+4}{2u_n}-\dfrac{4u_n}{2u_n}=\dfrac{u_n^2-4u_n+4}{2u_n}$.`,
            R`$u_{n+1}-2=\dfrac{u_n^2+4}{2u_n}-\dfrac{4u_n}{2u_n}=\dfrac{u_n^2-4u_n+4}{2u_n}$.`),
          L(R`Reconnais-tu $u_n^2-4u_n+4$ ?`, R`Do you recognise $u_n^2-4u_n+4$?`, R`هل تتعرف على $u_n^2-4u_n+4$؟`),
          L(R`$(u_n-2)^2$.`, R`$(u_n-2)^2$.`, R`$(u_n-2)^2$.`)),
        step(L('conclure sur le signe', 'decide the sign', 'الحسم في الإشارة'),
          L(R`Un carré est positif ; le dénominateur $2u_n$ est strictement positif grâce à l’hypothèse de récurrence. Il te reste à en déduire la comparaison entre $u_{n+1}$ et $2$.`,
            R`A square is non-negative; the denominator $2u_n$ is strictly positive thanks to the induction hypothesis. It remains to deduce how $u_{n+1}$ compares with $2$.`,
            R`المربع موجب؛ والمقام $2u_n$ موجب قطعا بفضل فرضية الترجع. يبقى استنتاج المقارنة بين $u_{n+1}$ و$2$.`),
          L(R`L’option qui écrit $(u_n+2)^2$ conclut aussi « $\ge0$ ». Pourquoi est-elle fausse ?`, R`The option with $(u_n+2)^2$ also concludes “$\ge0$”. Why is it wrong?`, R`الاختيار الذي يكتب $(u_n+2)^2$ يستنتج أيضا «$\ge0$». لماذا هو خطأ؟`),
          L(R`Parce que l’égalité est fausse : $(u_n+2)^2=u_n^2+4u_n+4$. Une conclusion juste ne sauve pas un calcul faux.`, R`Because the equality is false: $(u_n+2)^2=u_n^2+4u_n+4$. A true conclusion does not rescue a wrong computation.`, R`لأن المتساوية خاطئة: $(u_n+2)^2=u_n^2+4u_n+4$. الخلاصة الصحيحة لا تنقذ حسابا خاطئا.`))
      ],
      commonMistakes: [
        L(R`Utiliser la croissance de $(u_n)$, qui n’est pas établie (elle est d’ailleurs décroissante).`, R`Using that $(u_n)$ is increasing, which isn’t established (it is in fact decreasing).`, R`استعمال تزايد $(u_n)$ وهو غير مثبت (بل هي تناقصية).`),
        L(R`Vérifier quelques termes et conclure « pour tout $n$ » sans hérédité.`, R`Checking a few terms and concluding “for every $n$” without an inductive step.`, R`التحقق من بعض الحدود والاستنتاج «لكل $n$» دون وراثة.`)
      ],
      completeSolution: L(
        R`<p>Soit $P(n)$ : « $u_n\ge2$ ».</p><p><strong>Initialisation.</strong> $u_0=3\ge2$.</p><p><strong>Hérédité.</strong> Supposons $u_n\ge2$. Alors $u_n\ge 2>0$ et</p><p>$$u_{n+1}-2=\frac{u_n^2+4-4u_n}{2u_n}=\frac{(u_n-2)^2}{2u_n}\ge0,$$</p><p>car le numérateur est un carré et le dénominateur est strictement positif. Donc $u_{n+1}\ge2$.</p><p><strong>Conclusion.</strong> Par récurrence, $u_n\ge2$ pour tout $n\in\mathbb{N}$.</p>`,
        R`<p>Let $P(n)$: “$u_n\ge2$”.</p><p><strong>Base case.</strong> $u_0=3\ge2$.</p><p><strong>Inductive step.</strong> Assume $u_n\ge2$. Then $u_n\ge 2>0$ and</p><p>$$u_{n+1}-2=\frac{u_n^2+4-4u_n}{2u_n}=\frac{(u_n-2)^2}{2u_n}\ge0,$$</p><p>since the numerator is a square and the denominator is strictly positive. So $u_{n+1}\ge2$.</p><p><strong>Conclusion.</strong> By induction, $u_n\ge2$ for every $n\in\mathbb{N}$.</p>`,
        R`<p>لتكن $P(n)$: «$u_n\ge2$».</p><p><strong>التحقق.</strong> $u_0=3\ge2$.</p><p><strong>الوراثة.</strong> نفترض $u_n\ge2$. إذن $u_n\ge 2>0$ و</p><p>$$u_{n+1}-2=\frac{u_n^2+4-4u_n}{2u_n}=\frac{(u_n-2)^2}{2u_n}\ge0,$$</p><p>لأن البسط مربع والمقام موجب قطعا. إذن $u_{n+1}\ge2$.</p><p><strong>الخلاصة.</strong> حسب مبدأ الترجع، $u_n\ge2$ لكل $n\in\mathbb{N}$.</p>`)
    },

    /* ───────── c10-a2 · monotone convergence and the fixed-point equation ───────── */
    'c10-a2': {
      hints: [
        L(R`On te donne deux informations : la suite est croissante, et elle est majorée. Quel théorème du cours les relie ?`,
          R`You are given two facts: the sequence is increasing, and it is bounded above. Which theorem of the course links them?`,
          R`لديك معلومتان: المتتالية تزايدية ومكبورة. أي مبرهنة في الدرس تربط بينهما؟`),
        L(R`Une fois la convergence acquise, passe à la limite dans $u_{n+1}=\sqrt{u_n+2}$ : la fonction $x\mapsto\sqrt{x+2}$ est continue.`,
          R`Once convergence is known, take the limit in $u_{n+1}=\sqrt{u_n+2}$: the function $x\mapsto\sqrt{x+2}$ is continuous.`,
          R`بعد إثبات التقارب، مرّ إلى النهاية في $u_{n+1}=\sqrt{u_n+2}$: الدالة $x\mapsto\sqrt{x+2}$ متصلة.`),
        L(R`L’équation obtenue a deux solutions : utilise l’encadrement $0\le u_n\le2$ pour choisir.`,
          R`The resulting equation has two solutions: use the bounds $0\le u_n\le2$ to choose.`,
          R`المعادلة المحصل عليها لها حلان: استعمل التأطير $0\le u_n\le2$ للاختيار.`)
      ],
      guidedSteps: [
        step(L('justifier la convergence', 'justify convergence', 'تبرير التقارب'),
          L(R`Une suite croissante et majorée converge. Ici $(u_n)$ est croissante et $u_n\le2$ : elle converge vers un réel $\ell$.`,
            R`An increasing sequence that is bounded above converges. Here $(u_n)$ is increasing and $u_n\le2$: it converges to some real $\ell$.`,
            R`كل متتالية تزايدية ومكبورة متقاربة. هنا $(u_n)$ تزايدية و$u_n\le2$: إذن هي متقاربة نحو عدد حقيقي $\ell$.`),
          L(R`La croissance seule suffirait-elle ?`, R`Would being increasing be enough on its own?`, R`هل التزايد وحده يكفي؟`),
          L(R`Non : $u_n=n$ est croissante et diverge vers $+\infty$.`, R`No: $u_n=n$ is increasing and diverges to $+\infty$.`, R`لا: $u_n=n$ تزايدية وتؤول إلى $+\infty$.`)),
        step(L('localiser la limite', 'locate the limit', 'تحديد موقع النهاية'),
          L(R`Comme $0\le u_n\le2$ pour tout $n$, le passage à la limite donne $0\le\ell\le2$.`,
            R`Since $0\le u_n\le2$ for every $n$, taking limits gives $0\le\ell\le2$.`,
            R`بما أن $0\le u_n\le2$ لكل $n$، فالمرور إلى النهاية يعطي $0\le\ell\le2$.`),
          L(R`Pourquoi peut-on passer à la limite dans ces inégalités ?`, R`Why can we take limits in these inequalities?`, R`لماذا يمكن المرور إلى النهاية في هذه المتفاوتات؟`),
          L(R`Le passage à la limite conserve les inégalités larges.`, R`Taking limits preserves non-strict inequalities.`, R`المرور إلى النهاية يحافظ على المتفاوتات الواسعة.`)),
        step(L('équation de la limite', 'equation for the limit', 'معادلة النهاية'),
          L(R`$u_n\to\ell$ et $u_{n+1}\to\ell$ ; par continuité de $x\mapsto\sqrt{x+2}$ en $\ell$, $\ell=\sqrt{\ell+2}$. Comme $\ell\ge0$, cela équivaut à $\ell^2=\ell+2$. Il te reste à choisir la bonne racine.`,
            R`$u_n\to\ell$ and $u_{n+1}\to\ell$; by continuity of $x\mapsto\sqrt{x+2}$ at $\ell$, $\ell=\sqrt{\ell+2}$. Since $\ell\ge0$, this is equivalent to $\ell^2=\ell+2$. It remains to choose the right root.`,
            R`$u_n\to\ell$ و$u_{n+1}\to\ell$؛ وباتصال $x\mapsto\sqrt{x+2}$ في $\ell$ نحصل على $\ell=\sqrt{\ell+2}$. وبما أن $\ell\ge0$ فهذا يكافئ $\ell^2=\ell+2$. يبقى اختيار الجذر المناسب.`),
          L(R`Résous $\ell^2-\ell-2=0$.`, R`Solve $\ell^2-\ell-2=0$.`, R`حل $\ell^2-\ell-2=0$.`),
          L(R`$(\ell-2)(\ell+1)=0$ : deux candidats, $\ell=2$ ou $\ell=-1$.`, R`$(\ell-2)(\ell+1)=0$: two candidates, $\ell=2$ or $\ell=-1$.`, R`$(\ell-2)(\ell+1)=0$: مرشحان، $\ell=2$ أو $\ell=-1$.`))
      ],
      commonMistakes: [
        L(R`Garder une racine de l’équation sans vérifier qu’elle est dans $[0,2]$.`, R`Keeping a root of the equation without checking it lies in $[0,2]$.`, R`الاحتفاظ بجذر للمعادلة دون التحقق من انتمائه إلى $[0,2]$.`),
        L(R`Confondre un terme de la suite (par exemple $u_1=\sqrt2$) avec sa limite.`, R`Confusing a term of the sequence (e.g. $u_1=\sqrt2$) with its limit.`, R`الخلط بين حد من المتتالية (مثلا $u_1=\sqrt2$) ونهايتها.`)
      ],
      completeSolution: L(
        R`<p>$(u_n)$ est croissante et majorée par $2$, donc elle converge vers un réel $\ell$, et $0\le\ell\le2$ par passage à la limite.</p><p>La fonction $f:x\mapsto\sqrt{x+2}$ est continue sur $[-2,+\infty[$, en particulier en $\ell$. En passant à la limite dans $u_{n+1}=f(u_n)$ : $\ell=\sqrt{\ell+2}$.</p><p>Comme $\ell\ge0$ : $\ell^2=\ell+2\iff(\ell-2)(\ell+1)=0\iff\ell=2$ ou $\ell=-1$.</p><p>Or $\ell\ge0$, donc $\ell=2$ : $\displaystyle\lim_{n\to+\infty}u_n=2$.</p>`,
        R`<p>$(u_n)$ is increasing and bounded above by $2$, so it converges to a real $\ell$, and $0\le\ell\le2$ by taking limits.</p><p>The function $f:x\mapsto\sqrt{x+2}$ is continuous on $[-2,+\infty[$, in particular at $\ell$. Taking limits in $u_{n+1}=f(u_n)$: $\ell=\sqrt{\ell+2}$.</p><p>Since $\ell\ge0$: $\ell^2=\ell+2\iff(\ell-2)(\ell+1)=0\iff\ell=2$ or $\ell=-1$.</p><p>But $\ell\ge0$, so $\ell=2$: $\displaystyle\lim_{n\to+\infty}u_n=2$.</p>`,
        R`<p>$(u_n)$ تزايدية ومكبورة بـ $2$، إذن هي متقاربة نحو عدد حقيقي $\ell$، و$0\le\ell\le2$ بالمرور إلى النهاية.</p><p>الدالة $f:x\mapsto\sqrt{x+2}$ متصلة على $[-2,+\infty[$، وخصوصا في $\ell$. بالمرور إلى النهاية في $u_{n+1}=f(u_n)$: $\ell=\sqrt{\ell+2}$.</p><p>بما أن $\ell\ge0$: $\ell^2=\ell+2\iff(\ell-2)(\ell+1)=0\iff\ell=2$ أو $\ell=-1$.</p><p>لكن $\ell\ge0$، إذن $\ell=2$: $\displaystyle\lim_{n\to+\infty}u_n=2$.</p>`)
    },

    /* ───────── ch2-q1 · stable interval (integrated challenge, part 2) ───────── */
    'ch2-q1': {
      hints: [
        L(R`C’est une récurrence sur $P(n)$ : « $2\le u_n\le3$ ». Pour l’hérédité, pense à la fonction $f$ : comment transforme-t-elle l’intervalle $[2,3]$ ?`,
          R`This is an induction on $P(n)$: “$2\le u_n\le3$”. For the inductive step, think about $f$: how does it transform the interval $[2,3]$?`,
          R`إنه استدلال بالترجع على $P(n)$: «$2\le u_n\le3$». للوراثة، فكّر في الدالة $f$: كيف تحوّل المجال $[2,3]$؟`),
        L(R`Étudie le sens de variation de $f(x)=4-\frac3x$ sur $[2,3]$ (dérivée, ou opérations sur les fonctions de référence).`,
          R`Study how $f(x)=4-\frac3x$ varies on $[2,3]$ (derivative, or operations on reference functions).`,
          R`ادرس منحى تغير $f(x)=4-\frac3x$ على $[2,3]$ (المشتقة أو العمليات على الدوال المرجعية).`),
        L(R`Si $f$ conserve l’ordre sur $[2,3]$, applique-la à $2\le u_n\le3$ et calcule les images des bornes.`,
          R`If $f$ preserves order on $[2,3]$, apply it to $2\le u_n\le3$ and compute the images of the endpoints.`,
          R`إذا كانت $f$ تحافظ على الترتيب على $[2,3]$، طبّقها على $2\le u_n\le3$ واحسب صورتي الطرفين.`)
      ],
      guidedSteps: [
        step(L('poser la récurrence', 'set up the induction', 'إعداد الترجع'),
          L(R`$P(n)$ : « $2\le u_n\le3$ ». Initialisation : $u_0=2\in[2,3]$. Pour l’hérédité, on suppose $2\le u_n\le3$ et on veut encadrer $u_{n+1}=f(u_n)$.`,
            R`$P(n)$: “$2\le u_n\le3$”. Base case: $u_0=2\in[2,3]$. For the inductive step, assume $2\le u_n\le3$ and bound $u_{n+1}=f(u_n)$.`,
            R`$P(n)$: «$2\le u_n\le3$». التحقق: $u_0=2\in[2,3]$. للوراثة نفترض $2\le u_n\le3$ ونريد تأطير $u_{n+1}=f(u_n)$.`),
          L(R`Pourquoi vérifier $u_0$, $u_1$, $u_2$ ne prouve-t-il rien pour tous les $n$ ?`, R`Why does checking $u_0$, $u_1$, $u_2$ prove nothing for all $n$?`, R`لماذا لا يبرهن التحقق من $u_0$ و$u_1$ و$u_2$ على شيء لكل $n$؟`),
          L(R`Quelques exemples ne garantissent pas la suite : c’est l’hérédité qui transmet la propriété d’un rang au suivant.`, R`A few examples guarantee nothing further on: the inductive step is what passes the property from one rank to the next.`, R`بعض الأمثلة لا تضمن ما يليها: الوراثة هي التي تنقل الخاصية من رتبة إلى التي تليها.`)),
        step(L('sens de variation de $f$', 'how $f$ varies', 'منحى تغير $f$'),
          L(R`$f'(x)=\dfrac{3}{x^2}>0$ sur $]0,+\infty[$ : $f$ est strictement croissante, en particulier sur $[2,3]$.`,
            R`$f'(x)=\dfrac{3}{x^2}>0$ on $]0,+\infty[$: $f$ is strictly increasing, in particular on $[2,3]$.`,
            R`$f'(x)=\dfrac{3}{x^2}>0$ على $]0,+\infty[$: $f$ تزايدية قطعا، وخصوصا على $[2,3]$.`),
          L(R`Que devient $a\le b$ quand on applique une fonction croissante ? décroissante ?`, R`What happens to $a\le b$ under an increasing function? A decreasing one?`, R`ماذا يحدث لـ $a\le b$ عند تطبيق دالة تزايدية؟ تناقصية؟`),
          L(R`Croissante : $f(a)\le f(b)$, l’ordre est conservé. Décroissante : l’ordre est inversé.`, R`Increasing: $f(a)\le f(b)$, order is kept. Decreasing: order is reversed.`, R`التزايدية: $f(a)\le f(b)$، يُحفظ الترتيب. التناقصية: يُعكس الترتيب.`)),
        step(L('images des bornes', 'images of the endpoints', 'صورتا الطرفين'),
          L(R`De $2\le u_n\le3$ et $f$ croissante, on tire $f(2)\le u_{n+1}\le f(3)$. Il reste à calculer ces deux images et à les comparer à $2$ et $3$.`,
            R`From $2\le u_n\le3$ and $f$ increasing we get $f(2)\le u_{n+1}\le f(3)$. It remains to compute both images and compare them with $2$ and $3$.`,
            R`من $2\le u_n\le3$ و$f$ تزايدية نستنتج $f(2)\le u_{n+1}\le f(3)$. يبقى حساب الصورتين ومقارنتهما بـ $2$ و$3$.`),
          L(R`Calcule $f(2)$ et $f(3)$.`, R`Compute $f(2)$ and $f(3)$.`, R`احسب $f(2)$ و$f(3)$.`),
          L(R`$f(2)=4-\frac32=\frac52$ et $f(3)=4-1=3$.`, R`$f(2)=4-\frac32=\frac52$ and $f(3)=4-1=3$.`, R`$f(2)=4-\frac32=\frac52$ و$f(3)=4-1=3$.`))
      ],
      commonMistakes: [
        L(R`Utiliser la croissance de $(u_n)$ : elle n’est prouvée qu’à la question suivante, et justement grâce à cet encadrement.`, R`Using that $(u_n)$ is increasing: that is only proved in the next question, precisely using these bounds.`, R`استعمال تزايد $(u_n)$: لا يُبرهن إلا في السؤال الموالي، وبالضبط بفضل هذا التأطير.`),
        L(R`Inverser une inégalité en passant à l’inverse : pour $0< u_n\le3$, on a $\frac{3}{u_n}\ge1$, et non $\le1$.`, R`Flipping the wrong way when taking reciprocals: for $0< u_n\le3$, $\frac{3}{u_n}\ge1$, not $\le1$.`, R`الخطأ عند المرور إلى المقلوب: من أجل $0< u_n\le3$ لدينا $\frac{3}{u_n}\ge1$ وليس $\le1$.`)
      ],
      completeSolution: L(
        R`<p>Soit $P(n)$ : « $2\le u_n\le3$ ».</p><p><strong>Initialisation.</strong> $u_0=2\in[2,3]$.</p><p><strong>Hérédité.</strong> $f'(x)=\dfrac{3}{x^2}>0$, donc $f$ est croissante sur $[2,3]$. Si $2\le u_n\le3$, alors $f(2)\le f(u_n)\le f(3)$, c’est-à-dire $\dfrac52\le u_{n+1}\le3$, d’où $2\le u_{n+1}\le3$.</p><p><strong>Conclusion.</strong> Par récurrence, $2\le u_n\le3$ pour tout $n\in\mathbb{N}$ : l’intervalle $[2,3]$ est stable par $f$.</p>`,
        R`<p>Let $P(n)$: “$2\le u_n\le3$”.</p><p><strong>Base case.</strong> $u_0=2\in[2,3]$.</p><p><strong>Inductive step.</strong> $f'(x)=\dfrac{3}{x^2}>0$, so $f$ is increasing on $[2,3]$. If $2\le u_n\le3$, then $f(2)\le f(u_n)\le f(3)$, i.e. $\dfrac52\le u_{n+1}\le3$, hence $2\le u_{n+1}\le3$.</p><p><strong>Conclusion.</strong> By induction, $2\le u_n\le3$ for every $n\in\mathbb{N}$: the interval $[2,3]$ is stable under $f$.</p>`,
        R`<p>لتكن $P(n)$: «$2\le u_n\le3$».</p><p><strong>التحقق.</strong> $u_0=2\in[2,3]$.</p><p><strong>الوراثة.</strong> $f'(x)=\dfrac{3}{x^2}>0$، إذن $f$ تزايدية على $[2,3]$. إذا كان $2\le u_n\le3$ فإن $f(2)\le f(u_n)\le f(3)$، أي $\dfrac52\le u_{n+1}\le3$، ومنه $2\le u_{n+1}\le3$.</p><p><strong>الخلاصة.</strong> حسب مبدأ الترجع، $2\le u_n\le3$ لكل $n\in\mathbb{N}$: المجال $[2,3]$ مستقر بالدالة $f$.</p>`)
    }
  });
})(window.SUITES);
