/* Part 2 review material: integrated challenge 2, flashcards and active-recall items for concepts 7–13.
   Loaded after review.js; appends to the same arrays. Pre-authored, checked by suites/tools/verify.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  const same = (s) => L(s, s, s);

  /* ───────── Défi intégré · Partie 2 ───────── */
  S.challenges.push({
    id: 'ch2',
    requires: ['c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13'],
    title: L('Défi intégré · Partie 2', 'Integrated challenge · Part 2', 'تحد شامل · الجزء 2'),
    intro: L(
      R`<p>On considère $f(x)=4-\dfrac{3}{x}$ sur $]0,+\infty[$ et la suite définie par $u_0=2$ et $u_{n+1}=f(u_n)$.</p><p>Les questions suivent le fil logique d’une suite récurrente, puis exploitent une forme explicite. Garde un brouillon.</p>`,
      R`<p>Consider $f(x)=4-\dfrac{3}{x}$ on $]0,+\infty[$ and the sequence defined by $u_0=2$ and $u_{n+1}=f(u_n)$.</p><p>The questions follow the logical thread for a recursive sequence, then use an explicit form. Keep scrap paper handy.</p>`,
      R`<p>نعتبر $f(x)=4-\dfrac{3}{x}$ على $]0,+\infty[$ والمتتالية المعرفة بـ $u_0=2$ و$u_{n+1}=f(u_n)$.</p><p>الأسئلة تتبع الخيط المنطقي لمتتالية ترجعية، ثم تستغل صيغة صريحة. احتفظ بمسودة.</p>`
    ),
    questions: [
      {
        id: 'ch2-q1', concept: 'c12', difficulty: 3,
        skill: L('Intervalle stable', 'Stable interval', 'مجال مستقر'),
        stem: L(R`On veut prouver $2\le u_n\le 3$ pour tout $n$. Quelle hérédité est correcte ?`, R`We want to prove $2\le u_n\le 3$ for every $n$. Which inductive step is correct?`, R`نريد البرهان على أن $2\le u_n\le 3$ لكل $n$. أي توريث صحيح؟`),
        options: [
          ok(L(R`$f$ est croissante sur $[2,3]$, donc $f(2)\le f(u_n)\le f(3)$, soit $\frac{5}{2}\le u_{n+1}\le 3$.`, R`$f$ is increasing on $[2,3]$, so $f(2)\le f(u_n)\le f(3)$, i.e. $\frac{5}{2}\le u_{n+1}\le 3$.`, R`$f$ تزايدية على $[2,3]$، إذن $f(2)\le f(u_n)\le f(3)$ أي $\frac{5}{2}\le u_{n+1}\le 3$.`)),
          no(L(R`$f$ est décroissante, donc $f(3)\le u_{n+1}\le f(2)$.`, R`$f$ is decreasing, so $f(3)\le u_{n+1}\le f(2)$.`, R`$f$ تناقصية، إذن $f(3)\le u_{n+1}\le f(2)$.`), L(R`$f'(x)=\frac{3}{x^2}>0$ : $f$ est croissante. (De plus $f(3)=3>f(2)=\frac{5}{2}$.)`, R`$f'(x)=\frac{3}{x^2}>0$: $f$ is increasing. (Also $f(3)=3>f(2)=\frac{5}{2}$.)`, R`$f'(x)=\frac{3}{x^2}>0$: $f$ تزايدية. (كما أن $f(3)=3>f(2)=\frac{5}{2}$.)`), 'algebra'),
          no(L(R`$u_0=2$, $u_1=\frac{5}{2}$, $u_2=\frac{14}{5}$ sont dans $[2,3]$, donc tous les termes y sont.`, R`$u_0=2$, $u_1=\frac{5}{2}$, $u_2=\frac{14}{5}$ lie in $[2,3]$, so all terms do.`, R`$u_0=2$ و$u_1=\frac{5}{2}$ و$u_2=\frac{14}{5}$ في $[2,3]$، إذن كل الحدود فيه.`), L(R`Quelques termes ne remplacent pas l’hérédité.`, R`A few terms don’t replace the inductive step.`, R`بعض الحدود لا تعوض التوريث.`), 'few-terms'),
          no(L(R`$u_n\le 3$ donne $\frac{3}{u_n}\le 1$, donc $u_{n+1}\le 3$ ; et $u_{n+1}\ge 2$ car la suite croît.`, R`$u_n\le 3$ gives $\frac{3}{u_n}\le 1$, so $u_{n+1}\le 3$; and $u_{n+1}\ge 2$ since the sequence increases.`, R`$u_n\le 3$ يعطي $\frac{3}{u_n}\le 1$، إذن $u_{n+1}\le 3$؛ و$u_{n+1}\ge 2$ لأن المتتالية تزايدية.`), L(R`$u_n\le 3$ donne $\frac{3}{u_n}\ge 1$ (l’inverse renverse l’ordre), et la croissance n’est pas encore prouvée.`, R`$u_n\le 3$ gives $\frac{3}{u_n}\ge 1$ (taking inverses flips the order), and monotonicity isn’t proved yet.`, R`$u_n\le 3$ يعطي $\frac{3}{u_n}\ge 1$ (المقلوب يعكس الترتيب)، والتزايد لم يبرهن بعد.`), 'induction-logic')
        ],
        answer: 0,
        explanation: L(R`$f'(x)=\frac{3}{x^2}>0$, donc $f$ est croissante sur $[2,3]$. Si $2\le u_n\le 3$ : $\frac{5}{2}\le u_{n+1}\le 3$, donc $u_{n+1}\in[2,3]$. Avec $u_0=2$, la récurrence conclut.`, R`$f'(x)=\frac{3}{x^2}>0$, so $f$ increases on $[2,3]$. If $2\le u_n\le 3$: $\frac{5}{2}\le u_{n+1}\le 3$, so $u_{n+1}\in[2,3]$. With $u_0=2$, induction finishes it.`, R`$f'(x)=\frac{3}{x^2}>0$ إذن $f$ تزايدية على $[2,3]$. إذا كان $2\le u_n\le 3$ فإن $\frac{5}{2}\le u_{n+1}\le 3$، أي $u_{n+1}\in[2,3]$. ومع $u_0=2$ يكتمل الترجع.`)
      },
      {
        id: 'ch2-q2', concept: 'c10', difficulty: 3,
        skill: L('Monotonie par le signe de $f(x)-x$', 'Monotonicity from the sign of $f(x)-x$', 'الرتابة بإشارة $f(x)-x$'),
        stem: L(R`Que vaut $u_{n+1}-u_n$, et qu’en déduit-on ?`, R`What is $u_{n+1}-u_n$, and what follows?`, R`ما قيمة $u_{n+1}-u_n$، وماذا نستنتج؟`),
        options: [
          ok(L(R`$-\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$ sur $[2,3]$ : croissante.`, R`$-\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$ on $[2,3]$: increasing.`, R`$-\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$ على $[2,3]$: تزايدية.`)),
          no(L(R`$\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$ : croissante.`, R`$\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$: increasing.`, R`$\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$: تزايدية.`), L(R`Signe oublié : $4-\frac{3}{u}-u=\frac{-u^2+4u-3}{u}$. Et $(u-1)(u-3)\le 0$ sur $[2,3]$.`, R`Sign dropped: $4-\frac{3}{u}-u=\frac{-u^2+4u-3}{u}$. And $(u-1)(u-3)\le 0$ on $[2,3]$.`, R`إشارة منسية: $4-\frac{3}{u}-u=\frac{-u^2+4u-3}{u}$. و$(u-1)(u-3)\le 0$ على $[2,3]$.`), 'algebra'),
          no(L(R`$-\dfrac{(u_n-1)(u_n-3)}{u_n}\le 0$ : décroissante.`, R`$-\dfrac{(u_n-1)(u_n-3)}{u_n}\le 0$: decreasing.`, R`$-\dfrac{(u_n-1)(u_n-3)}{u_n}\le 0$: تناقصية.`), L(R`Entre $1$ et $3$, $(u-1)(u-3)\le 0$ ; avec le signe moins, l’écart est positif.`, R`Between $1$ and $3$, $(u-1)(u-3)\le 0$; with the minus sign, the gap is non-negative.`, R`بين $1$ و$3$، $(u-1)(u-3)\le 0$؛ ومع إشارة الناقص يكون الفرق موجبا.`), 'algebra'),
          no(L(R`Croissante, car $u_1>u_0$.`, R`Increasing, because $u_1>u_0$.`, R`تزايدية لأن $u_1>u_0$.`), L(R`Une seule comparaison ne suffit pas sans argument général (signe de $f(x)-x$, ou $f$ croissante avec récurrence).`, R`One comparison isn’t enough without a general argument (sign of $f(x)-x$, or increasing $f$ with induction).`, R`مقارنة واحدة لا تكفي دون حجة عامة (إشارة $f(x)-x$، أو $f$ تزايدية مع الترجع).`), 'few-terms')
        ],
        answer: 0,
        explanation: L(R`$u_{n+1}-u_n=4-\frac{3}{u_n}-u_n=\dfrac{-(u_n^2-4u_n+3)}{u_n}=-\dfrac{(u_n-1)(u_n-3)}{u_n}$. Sur $[2,3]$ : $u_n-1>0$, $u_n-3\le 0$, $u_n>0$, donc l’écart est $\ge 0$.`, R`$u_{n+1}-u_n=4-\frac{3}{u_n}-u_n=\dfrac{-(u_n^2-4u_n+3)}{u_n}=-\dfrac{(u_n-1)(u_n-3)}{u_n}$. On $[2,3]$: $u_n-1>0$, $u_n-3\le 0$, $u_n>0$, so the gap is $\ge 0$.`, R`$u_{n+1}-u_n=4-\frac{3}{u_n}-u_n=\dfrac{-(u_n^2-4u_n+3)}{u_n}=-\dfrac{(u_n-1)(u_n-3)}{u_n}$. على $[2,3]$: $u_n-1>0$ و$u_n-3\le 0$ و$u_n>0$، إذن الفرق $\ge 0$.`)
      },
      {
        id: 'ch2-q3', concept: 'c12', difficulty: 3,
        skill: L('Valeur de la limite', 'Value of the limit', 'قيمة النهاية'),
        stem: L(R`Quelle est la limite de $(u_n)$ ?`, R`What is the limit of $(u_n)$?`, R`ما هي نهاية $(u_n)$؟`),
        options: [
          ok(same('$3$')),
          no(same('$1$'), L(R`$1$ est un point fixe, mais $u_n\ge 2$ impose $\ell\ge 2$.`, R`$1$ is a fixed point, but $u_n\ge 2$ forces $\ell\ge 2$.`, R`$1$ نقطة صامدة، لكن $u_n\ge 2$ يفرض $\ell\ge 2$.`), 'fixed-point-choice'),
          no(L(R`$1$ ou $3$`, R`$1$ or $3$`, R`$1$ أو $3$`), L(R`La limite est unique ; l’intervalle $[2,3]$ tranche.`, R`The limit is unique; the interval $[2,3]$ decides.`, R`النهاية وحيدة؛ المجال $[2,3]$ يحسم.`), 'fixed-point-choice'),
          no(same(R`$\dfrac{5}{2}$`), L(R`C’est $u_1$ ; la suite continue de croître.`, R`That is $u_1$; the sequence keeps increasing.`, R`هذا هو $u_1$؛ المتتالية تستمر في التزايد.`), 'initial-term')
        ],
        answer: 0,
        explanation: L(R`Croissante et majorée par $3$ : convergente vers $\ell\in[2,3]$. $f$ est continue en $\ell>0$, donc $\ell=4-\frac{3}{\ell}$, soit $\ell^2-4\ell+3=0$ : $\ell=1$ ou $\ell=3$. Seul $3\in[2,3]$.`, R`Increasing and bounded by $3$: converges to $\ell\in[2,3]$. $f$ is continuous at $\ell>0$, so $\ell=4-\frac{3}{\ell}$, i.e. $\ell^2-4\ell+3=0$: $\ell=1$ or $\ell=3$. Only $3\in[2,3]$.`, R`تزايدية ومكبورة بـ $3$: متقاربة نحو $\ell\in[2,3]$. $f$ متصلة في $\ell>0$، إذن $\ell=4-\frac{3}{\ell}$ أي $\ell^2-4\ell+3=0$: $\ell=1$ أو $\ell=3$. فقط $3\in[2,3]$.`)
      },
      {
        id: 'ch2-q4', concept: 'c13', difficulty: 3,
        skill: L('Reconnaître une suite géométrique cachée', 'Spotting a hidden geometric sequence', 'التعرف على متتالية هندسية مخفية'),
        stem: L(R`On pose $v_n=\dfrac{u_n-3}{u_n-1}$. Quelle est la nature de $(v_n)$ ?`, R`Let $v_n=\dfrac{u_n-3}{u_n-1}$. What kind of sequence is $(v_n)$?`, R`نضع $v_n=\dfrac{u_n-3}{u_n-1}$. ما طبيعة $(v_n)$؟`),
        options: [
          ok(L(R`Géométrique de raison $\frac{1}{3}$, avec $v_0=-1$`, R`Geometric with ratio $\frac{1}{3}$, with $v_0=-1$`, R`هندسية أساسها $\frac{1}{3}$ و$v_0=-1$`)),
          no(L(R`Géométrique de raison $3$, avec $v_0=-1$`, R`Geometric with ratio $3$, with $v_0=-1$`, R`هندسية أساسها $3$ و$v_0=-1$`), L(R`$v_1=\dfrac{\frac{5}{2}-3}{\frac{5}{2}-1}=-\frac{1}{3}$ : la raison est $\frac{1}{3}$.`, R`$v_1=\dfrac{\frac{5}{2}-3}{\frac{5}{2}-1}=-\frac{1}{3}$: the ratio is $\frac{1}{3}$.`, R`$v_1=\dfrac{\frac{5}{2}-3}{\frac{5}{2}-1}=-\frac{1}{3}$: الأساس هو $\frac{1}{3}$.`), 'algebra'),
          no(L(R`Arithmétique de raison $\frac{2}{3}$`, R`Arithmetic with difference $\frac{2}{3}$`, R`حسابية أساسها $\frac{2}{3}$`), L(R`$v_0=-1$, $v_1=-\frac{1}{3}$, $v_2=-\frac{1}{9}$ : l’écart n’est pas constant, le rapport l’est.`, R`$v_0=-1$, $v_1=-\frac{1}{3}$, $v_2=-\frac{1}{9}$: the gap isn’t constant, the ratio is.`, R`$v_0=-1$ و$v_1=-\frac{1}{3}$ و$v_2=-\frac{1}{9}$: الفرق ليس ثابتا، بل النسبة.`), 'geometric-test'),
          no(L(R`Géométrique de raison $-\frac{1}{3}$`, R`Geometric with ratio $-\frac{1}{3}$`, R`هندسية أساسها $-\frac{1}{3}$`), L(R`Tous les $v_n$ sont négatifs : le signe n’alterne pas, la raison est positive.`, R`All $v_n$ are negative: the sign doesn’t alternate, so the ratio is positive.`, R`كل $v_n$ سالبة: الإشارة لا تتناوب، فالأساس موجب.`), 'negative-ratio')
        ],
        answer: 0,
        explanation: L(R`$u_{n+1}-3=\frac{u_n-3}{u_n}$ et $u_{n+1}-1=\frac{3(u_n-1)}{u_n}$, donc $v_{n+1}=\frac{1}{3}\cdot\frac{u_n-3}{u_n-1}=\frac{1}{3}v_n$. Et $v_0=\frac{2-3}{2-1}=-1$.`, R`$u_{n+1}-3=\frac{u_n-3}{u_n}$ and $u_{n+1}-1=\frac{3(u_n-1)}{u_n}$, so $v_{n+1}=\frac{1}{3}\cdot\frac{u_n-3}{u_n-1}=\frac{1}{3}v_n$. And $v_0=\frac{2-3}{2-1}=-1$.`, R`$u_{n+1}-3=\frac{u_n-3}{u_n}$ و$u_{n+1}-1=\frac{3(u_n-1)}{u_n}$، إذن $v_{n+1}=\frac{1}{3}\cdot\frac{u_n-3}{u_n-1}=\frac{1}{3}v_n$. و$v_0=\frac{2-3}{2-1}=-1$.`)
      },
      {
        id: 'ch2-q5', concept: 'c9', difficulty: 3,
        skill: L('Majorer un écart', 'Bounding a gap', 'تكبير فرق'),
        stem: L(R`On en déduit $u_n=\dfrac{3+t_n}{1+t_n}$ avec $t_n=\left(\frac{1}{3}\right)^n$. Quelle inégalité est vraie pour tout $n$ ?`, R`It follows that $u_n=\dfrac{3+t_n}{1+t_n}$ with $t_n=\left(\frac{1}{3}\right)^n$. Which inequality holds for every $n$?`, R`نستنتج أن $u_n=\dfrac{3+t_n}{1+t_n}$ مع $t_n=\left(\frac{1}{3}\right)^n$. أي متفاوتة صحيحة لكل $n$؟`),
        options: [
          ok(same(R`$0\le 3-u_n\le 2\left(\frac{1}{3}\right)^n$`)),
          no(same(R`$0\le 3-u_n\le\left(\frac{1}{3}\right)^n$`), L(R`Pour $n=1$ : $3-u_1=\frac{1}{2}>\frac{1}{3}$. Fausse.`, R`For $n=1$: $3-u_1=\frac{1}{2}>\frac{1}{3}$. False.`, R`من أجل $n=1$: $3-u_1=\frac{1}{2}>\frac{1}{3}$. خاطئة.`), 'algebra'),
          no(same(R`$3-u_n\ge 2\left(\frac{1}{3}\right)^n$`), L(R`$3-u_n=\frac{2t_n}{1+t_n}$ et $1+t_n\ge 1$ : c’est au plus $2t_n$, pas au moins.`, R`$3-u_n=\frac{2t_n}{1+t_n}$ and $1+t_n\ge 1$: it is at most $2t_n$, not at least.`, R`$3-u_n=\frac{2t_n}{1+t_n}$ و$1+t_n\ge 1$: إذن على الأكثر $2t_n$ وليس على الأقل.`), 'comparison-direction'),
          no(same(R`$3-u_n=2\left(\frac{1}{3}\right)^n$`), L(R`Pour $n=0$ : $3-u_0=1\ne 2$.`, R`For $n=0$: $3-u_0=1\ne 2$.`, R`من أجل $n=0$: $3-u_0=1\ne 2$.`), 'algebra')
        ],
        answer: 0,
        explanation: L(R`$3-u_n=\dfrac{3+3t_n-3-t_n}{1+t_n}=\dfrac{2t_n}{1+t_n}$. Comme $t_n>0$, on a $0\le 3-u_n\le 2t_n$, et $2t_n\to 0$ : par les gendarmes, on retrouve $u_n\to 3$.`, R`$3-u_n=\dfrac{3+3t_n-3-t_n}{1+t_n}=\dfrac{2t_n}{1+t_n}$. Since $t_n>0$, $0\le 3-u_n\le 2t_n$, and $2t_n\to 0$: by squeezing, $u_n\to 3$ again.`, R`$3-u_n=\dfrac{3+3t_n-3-t_n}{1+t_n}=\dfrac{2t_n}{1+t_n}$. وبما أن $t_n>0$ فإن $0\le 3-u_n\le 2t_n$، و$2t_n\to 0$: بمبرهنة الدركيين نجد من جديد $u_n\to 3$.`)
      },
      {
        id: 'ch2-q6', concept: 'c7', difficulty: 3,
        skill: L('Rang pour une précision donnée', 'Rank for a given precision', 'الرتبة من أجل دقة معطاة'),
        stem: L(R`Quel est le plus petit $n$ tel que $3-u_n< 10^{-3}$ ?`, R`What is the smallest $n$ such that $3-u_n< 10^{-3}$?`, R`ما هو أصغر $n$ بحيث $3-u_n< 10^{-3}$؟`),
        options: [
          no(same('$6$'), L(R`$3^6=729$ : $3-u_6=\frac{2}{730}\approx 2{,}7\times 10^{-3}$, encore trop grand.`, R`$3^6=729$: $3-u_6=\frac{2}{730}\approx 2.7\times 10^{-3}$, still too big.`, R`$3^6=729$: $3-u_6=\frac{2}{730}\approx 2{,}7\times 10^{-3}$، ما زال كبيرا.`), 'algebra'),
          ok(same('$7$')),
          no(same('$8$'), L(R`$n=8$ convient, mais $n=7$ aussi : ce n’est pas le plus petit.`, R`$n=8$ works, but so does $n=7$: it isn’t the smallest.`, R`$n=8$ يصلح، لكن $n=7$ أيضا: ليس الأصغر.`), 'index-shift'),
          no(same('$1000$'), L(R`On compare $3^n$ à $2000$ environ, pas $n$ à $1000$.`, R`Compare $3^n$ with about $2000$, not $n$ with $1000$.`, R`نقارن $3^n$ بحوالي $2000$ وليس $n$ بـ $1000$.`), 'algebra')
        ],
        answer: 1,
        explanation: L(R`$3-u_n=\dfrac{2t_n}{1+t_n}=\dfrac{2}{3^n+1}$. On veut $3^n+1>2000$, soit $3^n>1999$. $3^6=729$ ne suffit pas, $3^7=2187$ suffit : $n=7$.`, R`$3-u_n=\dfrac{2t_n}{1+t_n}=\dfrac{2}{3^n+1}$. We need $3^n+1>2000$, i.e. $3^n>1999$. $3^6=729$ falls short, $3^7=2187$ works: $n=7$.`, R`$3-u_n=\dfrac{2t_n}{1+t_n}=\dfrac{2}{3^n+1}$. نريد $3^n+1>2000$ أي $3^n>1999$. $3^6=729$ لا يكفي و$3^7=2187$ يكفي: $n=7$.`)
      }
    ]
  });

  /* ───────── Flashcards ───────── */
  const card = (id, concept, kind, front, back) => ({ id, concept, kind, front, back });
  S.flashcards.push(
    card('f-c7-1', 'c7', 'definition', L(R`Définition de $u_n\to\ell$`, R`Definition of $u_n\to\ell$`, R`تعريف $u_n\to\ell$`),
      L(R`Tout intervalle ouvert contenant $\ell$ contient tous les termes à partir d’un certain rang : $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|< \varepsilon$.`, R`Every open interval containing $\ell$ contains all terms from some rank on: $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|< \varepsilon$.`, R`كل مجال مفتوح يحتوي على $\ell$ يحتوي على جميع الحدود ابتداء من رتبة معينة: $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|< \varepsilon$.`)),
    card('f-c7-2', 'c7', 'definition', L('Convergente / divergente', 'Convergent / divergent', 'متقاربة / متباعدة'),
      L(R`Convergente : limite réelle finie. Divergente : tend vers $\pm\infty$ ou n’a pas de limite.`, R`Convergent: finite real limit. Divergent: tends to $\pm\infty$ or has no limit.`, R`متقاربة: نهاية حقيقية منتهية. متباعدة: تؤول إلى $\pm\infty$ أو ليست لها نهاية.`)),
    card('f-c7-3', 'c7', 'mistake', L('Une suite bornée converge-t-elle ?', 'Does a bounded sequence converge?', 'هل كل متتالية محدودة متقاربة؟'),
      L(R`Pas forcément : $(-1)^n$ est bornée et n’a pas de limite.`, R`Not necessarily: $(-1)^n$ is bounded and has no limit.`, R`ليس بالضرورة: $(-1)^n$ محدودة وليست لها نهاية.`)),
    card('f-c8-1', 'c8', 'property', L(R`Limite de $q^n$ selon $q$`, R`Limit of $q^n$ depending on $q$`, R`نهاية $q^n$ حسب $q$`),
      L(R`$|q|< 1$ : $0$ ; $q=1$ : $1$ ; $q>1$ : $+\infty$ ; $q\le -1$ : pas de limite.`, R`$|q|< 1$: $0$; $q=1$: $1$; $q>1$: $+\infty$; $q\le -1$: no limit.`, R`$|q|< 1$: $0$؛ $q=1$: $1$؛ $q>1$: $+\infty$؛ $q\le -1$: ليست لها نهاية.`)),
    card('f-c8-2', 'c8', 'theorem', L('Croissances comparées', 'Compared growth', 'التزايد المقارن'),
      L(R`Pour $a>1$, $p>0$ : $\dfrac{n^p}{a^n}\to 0$, $\dfrac{n^p}{e^n}\to 0$, $\dfrac{\ln n}{n^p}\to 0$.`, R`For $a>1$, $p>0$: $\dfrac{n^p}{a^n}\to 0$, $\dfrac{n^p}{e^n}\to 0$, $\dfrac{\ln n}{n^p}\to 0$.`, R`من أجل $a>1$ و$p>0$: $\dfrac{n^p}{a^n}\to 0$ و$\dfrac{n^p}{e^n}\to 0$ و$\dfrac{\ln n}{n^p}\to 0$.`)),
    card('f-c8-3', 'c8', 'pattern', L('Les quatre formes indéterminées', 'The four indeterminate forms', 'الأشكال غير المحددة الأربعة'),
      L(R`$\infty-\infty$, $0\times\infty$, $\frac{0}{0}$, $\frac{\infty}{\infty}$ : transformer (terme dominant, conjugué, croissances comparées, encadrement).`, R`$\infty-\infty$, $0\times\infty$, $\frac{0}{0}$, $\frac{\infty}{\infty}$: transform (dominant term, conjugate, compared growth, squeezing).`, R`$\infty-\infty$ و$0\times\infty$ و$\frac{0}{0}$ و$\frac{\infty}{\infty}$: نحول التعبير (الحد المهيمن، المرافق، التزايد المقارن، التأطير).`)),
    card('f-c9-1', 'c9', 'theorem', L('Théorème des gendarmes', 'Squeeze theorem', 'مبرهنة الدركيين'),
      L(R`Si $u_n\le v_n\le w_n$ à partir d’un rang et $u_n\to\ell$, $w_n\to\ell$, alors $v_n\to\ell$.`, R`If $u_n\le v_n\le w_n$ from some rank and $u_n\to\ell$, $w_n\to\ell$, then $v_n\to\ell$.`, R`إذا كان $u_n\le v_n\le w_n$ ابتداء من رتبة و$u_n\to\ell$ و$w_n\to\ell$ فإن $v_n\to\ell$.`)),
    card('f-c9-2', 'c9', 'condition', L(R`$u_n\le v_n$ : dans quel sens conclut-on vers $+\infty$ ?`, R`$u_n\le v_n$: which way does $+\infty$ pass?`, R`$u_n\le v_n$: في أي اتجاه نستنتج نحو $+\infty$؟`),
      L(R`$u_n\to+\infty\Rightarrow v_n\to+\infty$. Si seule $v_n\to+\infty$, on ne dit rien de $u_n$.`, R`$u_n\to+\infty\Rightarrow v_n\to+\infty$. If only $v_n\to+\infty$, nothing follows for $u_n$.`, R`$u_n\to+\infty\Rightarrow v_n\to+\infty$. وإذا كانت فقط $v_n\to+\infty$ فلا نستنتج شيئا عن $u_n$.`)),
    card('f-c9-3', 'c9', 'mistake', L(R`$u_n< 2$ et $u_n\to\ell$ : a-t-on $\ell< 2$ ?`, R`$u_n< 2$ and $u_n\to\ell$: is $\ell< 2$?`, R`$u_n< 2$ و$u_n\to\ell$: هل $\ell< 2$؟`),
      L(R`Non, seulement $\ell\le 2$ : l’inégalité stricte devient large ($2-\frac{1}{n}\to 2$).`, R`No, only $\ell\le 2$: the strict inequality becomes non-strict ($2-\frac{1}{n}\to 2$).`, R`لا، فقط $\ell\le 2$: المتفاوتة القطعية تصبح واسعة ($2-\frac{1}{n}\to 2$).`)),
    card('f-c10-1', 'c10', 'theorem', L('Convergence monotone', 'Monotone convergence', 'تقارب المتتاليات الرتيبة'),
      L('Croissante et majorée ⇒ convergente. Décroissante et minorée ⇒ convergente.', 'Increasing and bounded above ⇒ convergent. Decreasing and bounded below ⇒ convergent.', 'تزايدية ومكبورة ⇒ متقاربة. تناقصية ومصغورة ⇒ متقاربة.')),
    card('f-c10-2', 'c10', 'mistake', L(R`Croissante, majorée par $M$ : la limite est-elle $M$ ?`, R`Increasing, bounded by $M$: is the limit $M$?`, R`تزايدية ومكبورة بـ $M$: هل النهاية هي $M$؟`),
      L(R`Pas forcément : seulement $\ell\le M$. Ex. : $1-\frac{1}{n}\le 5$ et la limite est $1$.`, R`Not necessarily: only $\ell\le M$. E.g. $1-\frac{1}{n}\le 5$ and the limit is $1$.`, R`ليس بالضرورة: فقط $\ell\le M$. مثال: $1-\frac{1}{n}\le 5$ والنهاية $1$.`)),
    card('f-c10-3', 'c10', 'property', L('Croissante non majorée', 'Increasing, not bounded above', 'تزايدية وغير مكبورة'),
      L(R`Elle tend vers $+\infty$.`, R`It tends to $+\infty$.`, R`تؤول إلى $+\infty$.`)),
    card('f-c11-1', 'c11', 'definition', L('Suites adjacentes : les 4 conditions', 'Adjacent sequences: the 4 conditions', 'المتتاليات المتحاذية: الشروط الأربعة'),
      L(R`$(u_n)$ croissante, $(v_n)$ décroissante, $u_n\le v_n$, $v_n-u_n\to 0$.`, R`$(u_n)$ increasing, $(v_n)$ decreasing, $u_n\le v_n$, $v_n-u_n\to 0$.`, R`$(u_n)$ تزايدية، $(v_n)$ تناقصية، $u_n\le v_n$، $v_n-u_n\to 0$.`)),
    card('f-c11-2', 'c11', 'theorem', L('Conclusion du théorème des suites adjacentes', 'Conclusion of the adjacent sequences theorem', 'خلاصة مبرهنة المتتاليات المتحاذية'),
      L(R`Même limite $\ell$, et $u_n\le\ell\le v_n$ pour tout $n$.`, R`Same limit $\ell$, and $u_n\le\ell\le v_n$ for every $n$.`, R`نفس النهاية $\ell$، و$u_n\le\ell\le v_n$ لكل $n$.`)),
    card('f-c11-3', 'c11', 'mistake', L(R`Suffit-il que $v_n-u_n\to 0$ ?`, R`Is $v_n-u_n\to 0$ enough?`, R`هل يكفي أن $v_n-u_n\to 0$؟`),
      L(R`Non : $u_n=n$, $v_n=n+\frac{1}{n}$. Il faut les quatre conditions.`, R`No: $u_n=n$, $v_n=n+\frac{1}{n}$. All four conditions are needed.`, R`لا: $u_n=n$ و$v_n=n+\frac{1}{n}$. يجب الشروط الأربعة.`)),
    card('f-c12-1', 'c12', 'property', L('Intervalle stable', 'Stable interval', 'مجال مستقر'),
      L(R`$u_0\in I$ et $f(I)\subset I$ $\Rightarrow$ $u_n\in I$ pour tout $n$ (récurrence).`, R`$u_0\in I$ and $f(I)\subset I$ $\Rightarrow$ $u_n\in I$ for every $n$ (induction).`, R`$u_0\in I$ و$f(I)\subset I$ $\Rightarrow$ $u_n\in I$ لكل $n$ (بالترجع).`)),
    card('f-c12-2', 'c12', 'condition', L(R`Quand peut-on écrire $\ell=f(\ell)$ ?`, R`When may you write $\ell=f(\ell)$?`, R`متى يمكن كتابة $\ell=f(\ell)$؟`),
      L(R`Quand la convergence vers $\ell$ est prouvée et que $f$ est continue en $\ell$.`, R`When convergence to $\ell$ is proved and $f$ is continuous at $\ell$.`, R`عندما يكون التقارب نحو $\ell$ مبرهنا وتكون $f$ متصلة في $\ell$.`)),
    card('f-c12-3', 'c12', 'pattern', L('Plusieurs points fixes : lequel choisir ?', 'Several fixed points: which one?', 'عدة نقط صامدة: أيها نختار؟'),
      L(R`Celui qui est dans l’intervalle où vivent les termes (et du bon côté de $u_0$ si la suite est monotone).`, R`The one in the interval where the terms live (and on the right side of $u_0$ if the sequence is monotone).`, R`التي توجد في المجال الذي توجد فيه الحدود (وفي الجهة الصحيحة من $u_0$ إذا كانت المتتالية رتيبة).`)),
    card('f-c13-1', 'c13', 'pattern', L(R`$u_{n+1}=au_n+b$ : réflexe ?`, R`$u_{n+1}=au_n+b$: reflex?`, R`$u_{n+1}=au_n+b$: رد الفعل؟`),
      L('Point fixe puis suite auxiliaire.', 'Fixed point, then auxiliary sequence.', 'نقطة صامدة ثم متتالية مساعدة.')),
    card('f-c13-2', 'c13', 'pattern', L(R`Terme oscillant ($\sin n$, $(-1)^n$) : réflexe ?`, R`Oscillating term ($\sin n$, $(-1)^n$): reflex?`, R`حد متذبذب ($\sin n$، $(-1)^n$): رد الفعل؟`),
      L('Encadrer, puis gendarmes.', 'Bound it, then squeeze.', 'التأطير ثم مبرهنة الدركيين.')),
    card('f-c13-3', 'c13', 'theorem', L('Fil logique d’une suite récurrente', 'Logical thread for a recursive sequence', 'الخيط المنطقي لمتتالية ترجعية'),
      L(R`Intervalle stable → bornes → monotonie → convergence → $\ell=f(\ell)$.`, R`Stable interval → bounds → monotonicity → convergence → $\ell=f(\ell)$.`, R`مجال مستقر ← حدود ← رتابة ← تقارب ← $\ell=f(\ell)$.`))
  );

  /* ───────── Active recall ───────── */
  const rc = (id, concept, kind, q, a) => ({ id, concept, kind, q, a });
  S.recall.push(
    rc('r-c7-1', 'c7', 'definition', L(R`Écris la définition de $u_n\to\ell$ avec des quantificateurs, puis dis-la avec des mots.`, R`Write the definition of $u_n\to\ell$ with quantifiers, then say it in words.`, R`اكتب تعريف $u_n\to\ell$ بالمكممات، ثم عبر عنه بالكلمات.`),
      L(R`$\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|< \varepsilon$ : tout intervalle ouvert autour de $\ell$ contient tous les termes à partir d’un rang.`, R`$\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|< \varepsilon$: every open interval around $\ell$ holds all terms from some rank on.`, R`$\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|< \varepsilon$: كل مجال مفتوح حول $\ell$ يحتوي على جميع الحدود ابتداء من رتبة.`)),
    rc('r-c7-2', 'c7', 'reasoning', L(R`Pourquoi $(-1)^n$ n’a-t-elle pas de limite ?`, R`Why does $(-1)^n$ have no limit?`, R`لماذا ليست لـ $(-1)^n$ نهاية؟`),
      L(R`Ses termes valent alternativement $1$ et $-1$ ; un intervalle de longueur $1$ ne peut pas contenir les deux, donc aucun $\ell$ ne convient.`, R`Its terms alternate between $1$ and $-1$; an interval of length $1$ can’t hold both, so no $\ell$ works.`, R`حدودها تساوي بالتناوب $1$ و$-1$؛ مجال طوله $1$ لا يمكن أن يحتويهما معا، فلا يصلح أي $\ell$.`)),
    rc('r-c7-3', 'c7', 'reasoning', L(R`$u_n=\frac{1}{n}$. À partir de quel rang a-t-on $u_n< 10^{-3}$ ?`, R`$u_n=\frac{1}{n}$. From which rank is $u_n< 10^{-3}$?`, R`$u_n=\frac{1}{n}$. ابتداء من أي رتبة يكون $u_n< 10^{-3}$؟`),
      L(R`$\frac{1}{n}< 10^{-3}\iff n>1000$ : à partir du rang $1001$.`, R`$\frac{1}{n}< 10^{-3}\iff n>1000$: from rank $1001$.`, R`$\frac{1}{n}< 10^{-3}\iff n>1000$: ابتداء من الرتبة $1001$.`)),
    rc('r-c8-1', 'c8', 'relation', L('Cite les quatre formes indéterminées et trois outils pour les lever.', 'Name the four indeterminate forms and three tools to resolve them.', 'اذكر الأشكال غير المحددة الأربعة وثلاث أدوات لرفعها.'),
      L(R`$\infty-\infty$, $0\times\infty$, $\frac{0}{0}$, $\frac{\infty}{\infty}$. Outils : terme dominant, conjugué, croissances comparées (ou encadrement).`, R`$\infty-\infty$, $0\times\infty$, $\frac{0}{0}$, $\frac{\infty}{\infty}$. Tools: dominant term, conjugate, compared growth (or squeezing).`, R`$\infty-\infty$ و$0\times\infty$ و$\frac{0}{0}$ و$\frac{\infty}{\infty}$. الأدوات: الحد المهيمن، المرافق، التزايد المقارن (أو التأطير).`)),
    rc('r-c8-2', 'c8', 'reasoning', L(R`Calcule $\lim\dfrac{n^2}{2^n}$ et justifie.`, R`Compute $\lim\dfrac{n^2}{2^n}$ and justify.`, R`احسب $\lim\dfrac{n^2}{2^n}$ وعلل.`),
      L(R`$0$, par croissances comparées : $\frac{n^p}{a^n}\to 0$ pour $a=2>1$.`, R`$0$, by compared growth: $\frac{n^p}{a^n}\to 0$ for $a=2>1$.`, R`$0$، بالتزايد المقارن: $\frac{n^p}{a^n}\to 0$ مع $a=2>1$.`)),
    rc('r-c8-3', 'c8', 'reasoning', L(R`Calcule $\lim\left(\sqrt{n^2+n}-n\right)$.`, R`Compute $\lim\left(\sqrt{n^2+n}-n\right)$.`, R`احسب $\lim\left(\sqrt{n^2+n}-n\right)$.`),
      L(R`Conjugué : $\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac{1}{\sqrt{1+\frac{1}{n}}+1}\to\dfrac{1}{2}$.`, R`Conjugate: $\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac{1}{\sqrt{1+\frac{1}{n}}+1}\to\dfrac{1}{2}$.`, R`المرافق: $\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac{1}{\sqrt{1+\frac{1}{n}}+1}\to\dfrac{1}{2}$.`)),
    rc('r-c9-1', 'c9', 'condition', L('Énonce le théorème des gendarmes avec toutes ses hypothèses.', 'State the squeeze theorem with all its hypotheses.', 'اذكر مبرهنة الدركيين بكل شروطها.'),
      L(R`À partir d’un rang, $u_n\le v_n\le w_n$ ; $u_n\to\ell$ et $w_n\to\ell$ (même $\ell$) ; alors $v_n\to\ell$.`, R`From some rank, $u_n\le v_n\le w_n$; $u_n\to\ell$ and $w_n\to\ell$ (same $\ell$); then $v_n\to\ell$.`, R`ابتداء من رتبة، $u_n\le v_n\le w_n$؛ $u_n\to\ell$ و$w_n\to\ell$ (نفس $\ell$)؛ إذن $v_n\to\ell$.`)),
    rc('r-c9-2', 'c9', 'reasoning', L(R`Calcule $\lim\dfrac{\sin n}{n}$ en écrivant l’encadrement.`, R`Compute $\lim\dfrac{\sin n}{n}$, writing out the squeeze.`, R`احسب $\lim\dfrac{\sin n}{n}$ مع كتابة التأطير.`),
      L(R`$-\frac{1}{n}\le\frac{\sin n}{n}\le\frac{1}{n}$, et $\pm\frac{1}{n}\to 0$ : la limite est $0$.`, R`$-\frac{1}{n}\le\frac{\sin n}{n}\le\frac{1}{n}$, and $\pm\frac{1}{n}\to 0$: the limit is $0$.`, R`$-\frac{1}{n}\le\frac{\sin n}{n}\le\frac{1}{n}$، و$\pm\frac{1}{n}\to 0$: النهاية $0$.`)),
    rc('r-c9-3', 'c9', 'reasoning', L(R`Montre que $n+(-1)^n\to+\infty$.`, R`Show that $n+(-1)^n\to+\infty$.`, R`بين أن $n+(-1)^n\to+\infty$.`),
      L(R`$n+(-1)^n\ge n-1$ et $n-1\to+\infty$ : par comparaison, $n+(-1)^n\to+\infty$.`, R`$n+(-1)^n\ge n-1$ and $n-1\to+\infty$: by comparison, $n+(-1)^n\to+\infty$.`, R`$n+(-1)^n\ge n-1$ و$n-1\to+\infty$: بالمقارنة، $n+(-1)^n\to+\infty$.`)),
    rc('r-c10-1', 'c10', 'condition', L('Énonce le théorème de convergence monotone (les deux versions).', 'State the monotone convergence theorem (both versions).', 'اذكر مبرهنة تقارب المتتاليات الرتيبة (الصيغتين).'),
      L('Croissante et majorée ⇒ convergente ; décroissante et minorée ⇒ convergente.', 'Increasing and bounded above ⇒ convergent; decreasing and bounded below ⇒ convergent.', 'تزايدية ومكبورة ⇒ متقاربة؛ تناقصية ومصغورة ⇒ متقاربة.')),
    rc('r-c10-2', 'c10', 'relation', L('Ce théorème donne-t-il la valeur de la limite ? Comment la trouver ensuite ?', 'Does the theorem give the value of the limit? How do you find it then?', 'هل تعطي المبرهنة قيمة النهاية؟ كيف نجدها بعد ذلك؟'),
      L(R`Non, seulement son existence. Ensuite : forme explicite, équation $\ell=f(\ell)$ (avec continuité), ou encadrement.`, R`No, only its existence. Then: explicit form, the equation $\ell=f(\ell)$ (with continuity), or squeezing.`, R`لا، فقط وجودها. بعد ذلك: صيغة صريحة، أو المعادلة $\ell=f(\ell)$ (مع الاتصال)، أو التأطير.`)),
    rc('r-c10-3', 'c10', 'reasoning', L(R`Pourquoi $u_n=\displaystyle\sum_{k=1}^{n}\frac{1}{k^2}$ converge-t-elle ?`, R`Why does $u_n=\displaystyle\sum_{k=1}^{n}\frac{1}{k^2}$ converge?`, R`لماذا تتقارب $u_n=\displaystyle\sum_{k=1}^{n}\frac{1}{k^2}$؟`),
      L(R`Croissante (on ajoute des termes positifs) et majorée par $2-\frac{1}{n}< 2$ grâce à $\frac{1}{k^2}\le\frac{1}{k-1}-\frac{1}{k}$.`, R`Increasing (positive terms are added) and bounded by $2-\frac{1}{n}< 2$ via $\frac{1}{k^2}\le\frac{1}{k-1}-\frac{1}{k}$.`, R`تزايدية (نضيف حدودا موجبة) ومكبورة بـ $2-\frac{1}{n}< 2$ بفضل $\frac{1}{k^2}\le\frac{1}{k-1}-\frac{1}{k}$.`)),
    rc('r-c11-1', 'c11', 'definition', L('Cite les quatre conditions des suites adjacentes et la conclusion.', 'Name the four conditions for adjacent sequences and the conclusion.', 'اذكر الشروط الأربعة للمتتاليات المتحاذية والخلاصة.'),
      L(R`$(u_n)$ croissante, $(v_n)$ décroissante, $u_n\le v_n$, $v_n-u_n\to 0$. Conclusion : même limite $\ell$, et $u_n\le\ell\le v_n$.`, R`$(u_n)$ increasing, $(v_n)$ decreasing, $u_n\le v_n$, $v_n-u_n\to 0$. Conclusion: same limit $\ell$, and $u_n\le\ell\le v_n$.`, R`$(u_n)$ تزايدية، $(v_n)$ تناقصية، $u_n\le v_n$، $v_n-u_n\to 0$. الخلاصة: نفس النهاية $\ell$، و$u_n\le\ell\le v_n$.`)),
    rc('r-c11-2', 'c11', 'reasoning', L(R`Donne deux suites dont l’écart tend vers $0$ mais qui ne convergent pas.`, R`Give two sequences whose gap tends to $0$ but which don’t converge.`, R`أعط متتاليتين يؤول فرقهما إلى $0$ لكنهما غير متقاربتين.`),
      L(R`$u_n=n$ et $v_n=n+\frac{1}{n}$ : l’écart $\frac{1}{n}\to 0$, mais les deux tendent vers $+\infty$ ($(v_n)$ n’est pas décroissante).`, R`$u_n=n$ and $v_n=n+\frac{1}{n}$: the gap $\frac{1}{n}\to 0$, but both tend to $+\infty$ ($(v_n)$ isn’t decreasing).`, R`$u_n=n$ و$v_n=n+\frac{1}{n}$: الفرق $\frac{1}{n}\to 0$، لكنهما تؤولان إلى $+\infty$ ($(v_n)$ ليست تناقصية).`)),
    rc('r-c11-3', 'c11', 'relation', L('À quoi servent concrètement les suites adjacentes ?', 'What are adjacent sequences actually used for?', 'فيم تستعمل المتتاليات المتحاذية عمليا؟'),
      L(R`À encadrer une limite de plus en plus finement : au rang $n$, $\ell\in[u_n,v_n]$, à $v_n-u_n$ près.`, R`To bracket a limit more and more tightly: at rank $n$, $\ell\in[u_n,v_n]$, to within $v_n-u_n$.`, R`لتأطير نهاية بدقة متزايدة: في الرتبة $n$، $\ell\in[u_n,v_n]$ بتقريب $v_n-u_n$.`)),
    rc('r-c12-1', 'c12', 'relation', L(R`Récite les quatre étapes de l’étude de $u_{n+1}=f(u_n)$.`, R`Recite the four steps for studying $u_{n+1}=f(u_n)$.`, R`اذكر المراحل الأربع لدراسة $u_{n+1}=f(u_n)$.`),
      L(R`Intervalle stable ; monotonie (signe de $f(x)-x$ ou $f$ croissante) ; convergence (monotone et bornée) ; limite par $\ell=f(\ell)$ avec $f$ continue.`, R`Stable interval; monotonicity (sign of $f(x)-x$ or increasing $f$); convergence (monotone and bounded); limit from $\ell=f(\ell)$ with $f$ continuous.`, R`مجال مستقر؛ رتابة (إشارة $f(x)-x$ أو $f$ تزايدية)؛ تقارب (رتيبة ومحدودة)؛ النهاية بـ $\ell=f(\ell)$ مع اتصال $f$.`)),
    rc('r-c12-2', 'c12', 'reasoning', L(R`Pourquoi résoudre $\ell=f(\ell)$ ne prouve-t-il pas la convergence ?`, R`Why doesn’t solving $\ell=f(\ell)$ prove convergence?`, R`لماذا لا يبرهن حل $\ell=f(\ell)$ على التقارب؟`),
      L(R`L’équation dit seulement « si la suite converge, c’est vers un point fixe ». Ex. : $u_{n+1}=2u_n-3$, $u_0=4$ : point fixe $3$, mais $u_n\to+\infty$.`, R`It only says “if the sequence converges, it’s to a fixed point”. E.g. $u_{n+1}=2u_n-3$, $u_0=4$: fixed point $3$, but $u_n\to+\infty$.`, R`المعادلة تقول فقط «إذا تقاربت المتتالية فنحو نقطة صامدة». مثال: $u_{n+1}=2u_n-3$ و$u_0=4$: النقطة الصامدة $3$ لكن $u_n\to+\infty$.`)),
    rc('r-c12-3', 'c12', 'reasoning', L(R`$u_n\to 2$. Que vaut $\lim\left(u_n^2+3u_n\right)$ ? Quel résultat utilises-tu ?`, R`$u_n\to 2$. What is $\lim\left(u_n^2+3u_n\right)$? Which result do you use?`, R`$u_n\to 2$. ما قيمة $\lim\left(u_n^2+3u_n\right)$؟ أي نتيجة تستعمل؟`),
      L(R`$10$ : $x\mapsto x^2+3x$ est continue en $2$, donc $f(u_n)\to f(2)=10$ (limite d’une composée).`, R`$10$: $x\mapsto x^2+3x$ is continuous at $2$, so $f(u_n)\to f(2)=10$ (limit of a composition).`, R`$10$: $x\mapsto x^2+3x$ متصلة في $2$، إذن $f(u_n)\to f(2)=10$ (نهاية مركب).`)),
    rc('r-c13-1', 'c13', 'relation', L('Cite au moins cinq des dix erreurs fréquentes.', 'Name at least five of the ten common mistakes.', 'اذكر خمسة على الأقل من الأخطاء العشرة الشائعة.'),
      L(R`Monotonie déduite de quelques termes ; « bornée donc convergente » ; $\ell=f(\ell)$ avant la convergence ; oublier le terme initial ; diviser par $u_n$ sans vérifier ; multiplier par un signe inconnu ; confondre $u_n$ et $u_{n+1}$ ; oublier $n-p+1$ ; point fixe pris pour une preuve ; raison négative et monotonie.`, R`Monotonicity from a few terms; “bounded, so convergent”; $\ell=f(\ell)$ before convergence; forgetting the initial term; dividing by $u_n$ unchecked; multiplying by an unknown sign; mixing up $u_n$ and $u_{n+1}$; forgetting $n-p+1$; fixed point taken as proof; negative ratio vs monotonicity.`, R`الرتابة من بعض الحدود؛ «محدودة إذن متقاربة»؛ $\ell=f(\ell)$ قبل التقارب؛ نسيان الحد الأول؛ القسمة على $u_n$ دون تحقق؛ الضرب في إشارة مجهولة؛ الخلط بين $u_n$ و$u_{n+1}$؛ نسيان $n-p+1$؛ اعتبار النقطة الصامدة برهانا؛ الأساس السالب والرتابة.`)),
    rc('r-c13-2', 'c13', 'relation', L('Associe chaque forme à son réflexe : $au_n+b$ ; terme oscillant ; deux suites qui se rapprochent.', 'Match each shape to its reflex: $au_n+b$; oscillating term; two sequences closing in.', 'اربط كل شكل برد فعله: $au_n+b$؛ حد متذبذب؛ متتاليتان تقتربان.'),
      L('Point fixe + suite auxiliaire ; gendarmes ; suites adjacentes.', 'Fixed point + auxiliary sequence; squeeze; adjacent sequences.', 'نقطة صامدة + متتالية مساعدة؛ مبرهنة الدركيين؛ متتاليتان متحاذيتان.')),
    rc('r-c13-3', 'c13', 'reasoning', L(R`Rédige la phrase type qui conclut l’étude d’une suite $u_{n+1}=f(u_n)$ croissante et majorée.`, R`Write the model sentence that concludes the study of an increasing, bounded-above sequence $u_{n+1}=f(u_n)$.`, R`حرر الجملة النموذجية التي تختم دراسة متتالية $u_{n+1}=f(u_n)$ تزايدية ومكبورة.`),
      L(R`« La suite est croissante et majorée, donc elle converge vers $\ell$. $f$ étant continue en $\ell$, $\ell=f(\ell)$. Comme $\ell\in[a,b]$, la seule solution est… »`, R`“The sequence is increasing and bounded above, so it converges to $\ell$. Since $f$ is continuous at $\ell$, $\ell=f(\ell)$. As $\ell\in[a,b]$, the only solution is…”`, R`«المتتالية تزايدية ومكبورة، إذن متقاربة نحو $\ell$. وبما أن $f$ متصلة في $\ell$ فإن $\ell=f(\ell)$. وبما أن $\ell\in[a,b]$ فالحل الوحيد هو…»`))
  );
})(window.SUITES);
