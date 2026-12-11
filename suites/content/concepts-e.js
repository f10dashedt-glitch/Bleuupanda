/* Concepts 12–13: studying u_{n+1}=f(u_n), recognising the structure.
   Pre-authored, checked by suites/tools/verify.js. Source: PDF sections 12 and 13. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  const same = (s) => L(s, s, s);
  S.concepts = S.concepts || {};

  /* ───────── c12 · Étudier u_{n+1}=f(u_n) ───────── */
  S.concepts.c12 = {
    sci: L(
      R`<p>Méthode en quatre temps pour une suite $u_{n+1}=f(u_n)$ :</p>
<p><strong>A. Intervalle stable.</strong> Si $u_0\in I$ et $f(I)\subset I$, alors par récurrence $u_n\in I$ pour tout $n$. On obtient d’un coup les bornes et la garantie que $f(u_n)$ est bien défini.</p>
<p><strong>B. Monotonie.</strong> Deux voies :</p>
<ul>
<li>étudier le signe de $u_{n+1}-u_n=f(u_n)-u_n$, donc le signe de $f(x)-x$ sur $I$ ;</li>
<li>si $f$ est croissante sur $I$ : $u_n\le u_{n+1}\Rightarrow f(u_n)\le f(u_{n+1})$, soit $u_{n+1}\le u_{n+2}$. Par récurrence, la suite garde le sens donné par la première comparaison ($u_0\le u_1$ : croissante ; $u_0\ge u_1$ : décroissante).</li>
</ul>
<p><strong>C. Convergence.</strong> Monotone et bornée $\Rightarrow$ converge vers un réel $\ell$.</p>
<p><strong>D. Valeur de la limite.</strong> Si $f$ est continue en $\ell$ : $u_{n+1}\to\ell$ et $f(u_n)\to f(\ell)$, donc $\ell=f(\ell)$.</p>
<p><strong>Point logique essentiel.</strong> L’équation $\ell=f(\ell)$ donne les limites <em>possibles</em> (points fixes, intersections de $y=f(x)$ et $y=x$), mais ne prouve pas la convergence. S’il y a plusieurs points fixes, l’intervalle où vivent les termes choisit : si $0\le u_n\le 1$, alors $0\le\ell\le 1$.</p>
<p><strong>Limite d’une composée.</strong> Si $u_n\to\ell$ et $f$ est continue en $\ell$, alors $f(u_n)\to f(\ell)$. Ex. : $u_n\to 2\Rightarrow u_n^2+3u_n\to 10$ ; $\sqrt{u_n}\to\sqrt{\ell}$ si $\ell>0$. Vérifie toujours domaine et continuité.</p>`,
      R`<p>A four-step method for a sequence $u_{n+1}=f(u_n)$:</p>
<p><strong>A. Stable interval.</strong> If $u_0\in I$ and $f(I)\subset I$, then by induction $u_n\in I$ for every $n$. In one go you get the bounds and the guarantee that $f(u_n)$ is defined.</p>
<p><strong>B. Monotonicity.</strong> Two routes:</p>
<ul>
<li>study the sign of $u_{n+1}-u_n=f(u_n)-u_n$, that is the sign of $f(x)-x$ on $I$;</li>
<li>if $f$ is increasing on $I$: $u_n\le u_{n+1}\Rightarrow f(u_n)\le f(u_{n+1})$, i.e. $u_{n+1}\le u_{n+2}$. By induction the sequence keeps the direction of the first comparison ($u_0\le u_1$: increasing; $u_0\ge u_1$: decreasing).</li>
</ul>
<p><strong>C. Convergence.</strong> Monotone and bounded $\Rightarrow$ converges to a real $\ell$.</p>
<p><strong>D. Value of the limit.</strong> If $f$ is continuous at $\ell$: $u_{n+1}\to\ell$ and $f(u_n)\to f(\ell)$, so $\ell=f(\ell)$.</p>
<p><strong>Key logical point.</strong> The equation $\ell=f(\ell)$ gives the <em>possible</em> limits (fixed points, where $y=f(x)$ meets $y=x$), but does not prove convergence. With several fixed points, the interval the terms live in decides: if $0\le u_n\le 1$, then $0\le\ell\le 1$.</p>
<p><strong>Limit of a composition.</strong> If $u_n\to\ell$ and $f$ is continuous at $\ell$, then $f(u_n)\to f(\ell)$. E.g. $u_n\to 2\Rightarrow u_n^2+3u_n\to 10$; $\sqrt{u_n}\to\sqrt{\ell}$ if $\ell>0$. Always check domain and continuity.</p>`,
      R`<p>طريقة من أربع مراحل لمتتالية $u_{n+1}=f(u_n)$:</p>
<p><strong>أ. مجال مستقر.</strong> إذا كان $u_0\in I$ و$f(I)\subset I$، فبالترجع $u_n\in I$ لكل $n$. نحصل دفعة واحدة على الحدود وعلى ضمان أن $f(u_n)$ معرف.</p>
<p><strong>ب. الرتابة.</strong> طريقتان:</p>
<ul>
<li>دراسة إشارة $u_{n+1}-u_n=f(u_n)-u_n$، أي إشارة $f(x)-x$ على $I$؛</li>
<li>إذا كانت $f$ تزايدية على $I$: $u_n\le u_{n+1}\Rightarrow f(u_n)\le f(u_{n+1})$ أي $u_{n+1}\le u_{n+2}$. وبالترجع تحافظ المتتالية على المنحى الذي تعطيه المقارنة الأولى ($u_0\le u_1$: تزايدية؛ $u_0\ge u_1$: تناقصية).</li>
</ul>
<p><strong>ج. التقارب.</strong> رتيبة ومحدودة $\Rightarrow$ تتقارب نحو عدد حقيقي $\ell$.</p>
<p><strong>د. قيمة النهاية.</strong> إذا كانت $f$ متصلة في $\ell$: $u_{n+1}\to\ell$ و$f(u_n)\to f(\ell)$، إذن $\ell=f(\ell)$.</p>
<p><strong>نقطة منطقية أساسية.</strong> المعادلة $\ell=f(\ell)$ تعطي النهايات <em>الممكنة</em> (النقط الصامدة، أي تقاطعات $y=f(x)$ و$y=x$)، لكنها لا تبرهن على التقارب. وإذا تعددت النقط الصامدة، فالمجال الذي توجد فيه الحدود هو الذي يختار: إذا كان $0\le u_n\le 1$ فإن $0\le\ell\le 1$.</p>
<p><strong>نهاية مركب.</strong> إذا كان $u_n\to\ell$ وكانت $f$ متصلة في $\ell$ فإن $f(u_n)\to f(\ell)$. مثال: $u_n\to 2\Rightarrow u_n^2+3u_n\to 10$؛ $\sqrt{u_n}\to\sqrt{\ell}$ إذا كان $\ell>0$. تحقق دائما من مجموعة التعريف والاتصال.</p>`
    ),
    child: L(
      R`<p>Imagine une machine : tu y mets un nombre, elle en ressort un autre. Tu remets ce nouveau nombre dans la machine, encore et encore. C’est $u_{n+1}=f(u_n)$.</p>
<p>D’abord, on cherche une <strong>boîte</strong> dont on ne sort jamais : si on part dans la boîte, la machine nous y laisse. C’est l’intervalle stable.</p>
<p>Ensuite on regarde si les nombres montent ou descendent. S’ils vont toujours dans le même sens sans pouvoir sortir de la boîte, ils finissent par se poser quelque part.</p>
<p>Ce « quelque part » est forcément un endroit où la machine ne change rien : on y met $\ell$, elle rend $\ell$. Mais attention : trouver ces endroits ne prouve pas qu’on y arrive. Il faut d’abord avoir montré qu’on se pose.</p>`,
      R`<p>Picture a machine: you put a number in, another one comes out. You feed that new number back in, again and again. That is $u_{n+1}=f(u_n)$.</p>
<p>First, look for a <strong>box</strong> you never leave: start inside it, and the machine keeps you there. That is the stable interval.</p>
<p>Then check whether the numbers go up or down. If they always go the same way without being able to leave the box, they end up settling somewhere.</p>
<p>That “somewhere” has to be a spot where the machine changes nothing: put $\ell$ in, get $\ell$ out. But careful: finding those spots doesn’t prove you get there. First you must show the numbers settle.</p>`,
      R`<p>تخيل آلة: تدخل فيها عددا فيخرج عدد آخر. تعيد إدخال هذا العدد الجديد مرة بعد مرة. هذا هو $u_{n+1}=f(u_n)$.</p>
<p>أولا نبحث عن <strong>علبة</strong> لا نخرج منها أبدا: إذا انطلقنا من داخلها، تبقينا الآلة فيها. هذا هو المجال المستقر.</p>
<p>بعد ذلك ننظر هل الأعداد تصعد أم تنزل. إذا سارت دائما في نفس الاتجاه دون أن تستطيع مغادرة العلبة، فإنها تستقر في مكان ما.</p>
<p>هذا «المكان ما» هو حتما موضع لا تغير فيه الآلة شيئا: ندخل $\ell$ فتعيد $\ell$. لكن انتبه: إيجاد هذه المواضع لا يبرهن على أننا نصل إليها. يجب أولا أن نبين أن الأعداد تستقر.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c12-u1', difficulty: 1,
          skill: L('Rôle de l’intervalle stable', 'Role of the stable interval', 'دور المجال المستقر'),
          stem: L(R`À quoi sert le fait que $u_0\in I$ et $f(I)\subset I$ ?`, R`What do $u_0\in I$ and $f(I)\subset I$ give you?`, R`ماذا يفيد كون $u_0\in I$ و$f(I)\subset I$؟`),
          options: [
            ok(L(R`À prouver, par récurrence, que $u_n\in I$ pour tout $n$.`, R`To prove, by induction, that $u_n\in I$ for every $n$.`, R`البرهان بالترجع على أن $u_n\in I$ لكل $n$.`)),
            no(L('À prouver que la suite converge.', 'To prove the sequence converges.', 'البرهان على أن المتتالية متقاربة.'), L(R`Rester dans $I$ donne une suite bornée, et bornée ne suffit pas pour converger.`, R`Staying in $I$ gives a bounded sequence, and bounded isn’t enough to converge.`, R`البقاء في $I$ يعطي متتالية محدودة، والمحدودية لا تكفي للتقارب.`), 'stable-interval'),
            no(L('À prouver que la suite est croissante.', 'To prove the sequence is increasing.', 'البرهان على أن المتتالية تزايدية.'), L(R`L’intervalle stable ne dit rien du sens de variation : il faut l’étape B.`, R`The stable interval says nothing about direction: that is step B.`, R`المجال المستقر لا يقول شيئا عن منحى التغير: هذه هي المرحلة ب.`), 'stable-interval'),
            no(L('À trouver la valeur de la limite.', 'To find the value of the limit.', 'إيجاد قيمة النهاية.'), L(R`La valeur vient de l’équation $\ell=f(\ell)$, une fois la convergence prouvée.`, R`The value comes from $\ell=f(\ell)$, once convergence is proved.`, R`القيمة تأتي من المعادلة $\ell=f(\ell)$ بعد البرهان على التقارب.`), 'stable-interval')
          ],
          answer: 0,
          explanation: L(R`Initialisation : $u_0\in I$. Hérédité : si $u_n\in I$, alors $u_{n+1}=f(u_n)\in f(I)\subset I$. Résultat : des bornes, et $f(u_n)$ toujours défini.`, R`Base case: $u_0\in I$. Inductive step: if $u_n\in I$, then $u_{n+1}=f(u_n)\in f(I)\subset I$. Result: bounds, and $f(u_n)$ always defined.`, R`التحقق: $u_0\in I$. التوريث: إذا كان $u_n\in I$ فإن $u_{n+1}=f(u_n)\in f(I)\subset I$. النتيجة: حدود، و$f(u_n)$ معرف دائما.`)
        },
        {
          id: 'c12-u2', difficulty: 2,
          skill: L('$f$ croissante et monotonie', 'Increasing $f$ and monotonicity', 'تزايد $f$ والرتابة'),
          stem: L(R`$f$ est croissante sur un intervalle stable $I$, $u_0\in I$ et $u_1\le u_0$. Que peut-on dire de $(u_n)$ ?`, R`$f$ is increasing on a stable interval $I$, $u_0\in I$ and $u_1\le u_0$. What can be said about $(u_n)$?`, R`$f$ تزايدية على مجال مستقر $I$، و$u_0\in I$ و$u_1\le u_0$. ماذا يمكن أن نقول عن $(u_n)$؟`),
          options: [
            ok(L('Elle est décroissante.', 'It is decreasing.', 'هي تناقصية.')),
            no(L(R`Elle est croissante, car $f$ l’est.`, R`It is increasing, since $f$ is.`, R`هي تزايدية لأن $f$ تزايدية.`), L(R`$f$ croissante conserve le sens de la première comparaison ; ici $u_1\le u_0$, donc ça descend.`, R`An increasing $f$ keeps the direction of the first comparison; here $u_1\le u_0$, so it goes down.`, R`$f$ التزايدية تحافظ على منحى المقارنة الأولى؛ هنا $u_1\le u_0$ إذن تنزل.`), 'theorem-hypotheses'),
            no(L('Elle alterne.', 'It alternates.', 'تتناوب.'), L(R`Une alternance peut arriver si $f$ est décroissante, pas si elle est croissante.`, R`Alternation can happen when $f$ decreases, not when it increases.`, R`التناوب قد يحدث إذا كانت $f$ تناقصية وليس إذا كانت تزايدية.`), 'theorem-hypotheses'),
            no(L('On ne peut rien dire sans le signe de $f(x)-x$.', 'Nothing can be said without the sign of $f(x)-x$.', 'لا يمكن قول شيء دون إشارة $f(x)-x$.'), L(R`C’est une autre méthode, mais celle-ci suffit : $f$ croissante plus une première comparaison.`, R`That is another method, but this one is enough: increasing $f$ plus a first comparison.`, R`هذه طريقة أخرى، لكن الحالية كافية: $f$ تزايدية مع مقارنة أولى.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`Si $u_{n+1}\le u_n$, comme $f$ est croissante sur $I$ : $f(u_{n+1})\le f(u_n)$, c’est-à-dire $u_{n+2}\le u_{n+1}$. Avec $u_1\le u_0$, la récurrence donne une suite décroissante.`, R`If $u_{n+1}\le u_n$, since $f$ increases on $I$: $f(u_{n+1})\le f(u_n)$, i.e. $u_{n+2}\le u_{n+1}$. With $u_1\le u_0$, induction gives a decreasing sequence.`, R`إذا كان $u_{n+1}\le u_n$، وبما أن $f$ تزايدية على $I$: $f(u_{n+1})\le f(u_n)$ أي $u_{n+2}\le u_{n+1}$. ومع $u_1\le u_0$ يعطي الترجع متتالية تناقصية.`)
        },
        {
          id: 'c12-u3', difficulty: 2,
          skill: L('Le point fixe n’est pas une preuve', 'A fixed point is not a proof', 'النقطة الصامدة ليست برهانا'),
          stem: L(R`On résout $\ell=f(\ell)$ et on trouve uniquement $\ell=3$. Peut-on conclure que $u_n\to 3$ ?`, R`Solving $\ell=f(\ell)$ gives only $\ell=3$. Can you conclude $u_n\to 3$?`, R`بحل $\ell=f(\ell)$ نجد فقط $\ell=3$. هل يمكن استنتاج أن $u_n\to 3$؟`),
          options: [
            no(L('Oui, c’est la seule solution.', 'Yes, it is the only solution.', 'نعم، إنه الحل الوحيد.'), L(R`Une solution unique dit seulement : « si la suite converge, c’est vers $3$ ». Elle peut aussi diverger : $u_{n+1}=2u_n-3$ avec $u_0=4$ tend vers $+\infty$.`, R`A unique solution only says: “if it converges, it’s to $3$”. It may also diverge: $u_{n+1}=2u_n-3$ with $u_0=4$ tends to $+\infty$.`, R`الحل الوحيد يقول فقط: «إذا تقاربت فنحو $3$». وقد تتباعد: $u_{n+1}=2u_n-3$ مع $u_0=4$ تؤول إلى $+\infty$.`), 'fixed-point-limit'),
            ok(L('Non : il faut d’abord prouver que la suite converge.', 'No: you must first prove the sequence converges.', 'لا: يجب أولا البرهان على أن المتتالية متقاربة.')),
            no(L(R`Oui, à condition que $f$ soit continue.`, R`Yes, provided $f$ is continuous.`, R`نعم، بشرط أن تكون $f$ متصلة.`), L(R`La continuité sert à passer à la limite <em>une fois la convergence acquise</em>, pas à la prouver.`, R`Continuity lets you take limits <em>once convergence is known</em>; it doesn’t prove it.`, R`الاتصال يسمح بالمرور إلى النهاية <em>بعد ثبوت التقارب</em>، ولا يبرهن عليه.`), 'fixed-point-limit'),
            no(L(R`Non : l’équation $\ell=f(\ell)$ n’a aucun lien avec la limite.`, R`No: the equation $\ell=f(\ell)$ has nothing to do with the limit.`, R`لا: المعادلة $\ell=f(\ell)$ لا علاقة لها بالنهاية.`), L(R`Elle a un lien fort : si la suite converge et $f$ est continue, sa limite en est solution.`, R`It is closely linked: if the sequence converges and $f$ is continuous, the limit solves it.`, R`لها علاقة قوية: إذا تقاربت المتتالية وكانت $f$ متصلة، فالنهاية حل لها.`), 'fixed-point-limit')
          ],
          answer: 1,
          explanation: L(R`L’ordre logique est : convergence prouvée (monotone et bornée), puis continuité, puis $\ell=f(\ell)$. Le point fixe est une conséquence, jamais une preuve.`, R`The logical order is: convergence proved (monotone and bounded), then continuity, then $\ell=f(\ell)$. The fixed point is a consequence, never a proof.`, R`الترتيب المنطقي هو: البرهان على التقارب (رتيبة ومحدودة)، ثم الاتصال، ثم $\ell=f(\ell)$. النقطة الصامدة نتيجة وليست برهانا أبدا.`)
        }
      ],
      apply: [
        {
          id: 'c12-a1', difficulty: 2,
          skill: L('Choisir le bon point fixe', 'Choosing the right fixed point', 'اختيار النقطة الصامدة الصحيحة'),
          stem: L(R`$u_0=1$ et $u_{n+1}=\sqrt{2u_n+3}$. On a montré que $(u_n)$ est croissante et que $1\le u_n\le 3$. Quelle est sa limite ?`, R`$u_0=1$ and $u_{n+1}=\sqrt{2u_n+3}$. We showed $(u_n)$ increases and $1\le u_n\le 3$. What is its limit?`, R`$u_0=1$ و$u_{n+1}=\sqrt{2u_n+3}$. بينا أن $(u_n)$ تزايدية وأن $1\le u_n\le 3$. ما هي نهايتها؟`),
          options: [
            ok(same('$3$')),
            no(same('$-1$'), L(R`$-1$ vérifie $\ell^2=2\ell+3$, mais la limite est dans $[1,3]$.`, R`$-1$ solves $\ell^2=2\ell+3$, but the limit lies in $[1,3]$.`, R`$-1$ يحقق $\ell^2=2\ell+3$ لكن النهاية في $[1,3]$.`), 'fixed-point-choice'),
            no(L(R`$-1$ ou $3$`, R`$-1$ or $3$`, R`$-1$ أو $3$`), L(R`La limite est unique, et l’intervalle $[1,3]$ élimine $-1$.`, R`The limit is unique, and the interval $[1,3]$ rules out $-1$.`, R`النهاية وحيدة، والمجال $[1,3]$ يقصي $-1$.`), 'fixed-point-choice'),
            no(same(R`$\sqrt{5}$`), L(R`C’est $u_1$ : la suite continue de monter ensuite.`, R`That is $u_1$: the sequence keeps rising after it.`, R`هذا هو $u_1$: المتتالية تستمر في الصعود بعده.`), 'initial-term')
          ],
          answer: 0,
          explanation: L(R`Croissante et majorée par $3$ : elle converge vers $\ell\in[1,3]$. Par continuité, $\ell=\sqrt{2\ell+3}$, donc $\ell^2-2\ell-3=0$ : $\ell=3$ ou $\ell=-1$. Seul $3$ est dans $[1,3]$.`, R`Increasing and bounded by $3$: it converges to $\ell\in[1,3]$. By continuity, $\ell=\sqrt{2\ell+3}$, so $\ell^2-2\ell-3=0$: $\ell=3$ or $\ell=-1$. Only $3$ lies in $[1,3]$.`, R`تزايدية ومكبورة بـ $3$: تتقارب نحو $\ell\in[1,3]$. بالاتصال $\ell=\sqrt{2\ell+3}$، إذن $\ell^2-2\ell-3=0$: $\ell=3$ أو $\ell=-1$. فقط $3$ ينتمي إلى $[1,3]$.`)
        },
        {
          id: 'c12-a2', difficulty: 2,
          skill: L('Limite d’une composée', 'Limit of a composition', 'نهاية مركب'),
          stem: L(R`On sait que $u_n\to 2$. Que vaut $\lim\sqrt{u_n^2+5}$ ?`, R`We know $u_n\to 2$. What is $\lim\sqrt{u_n^2+5}$?`, R`نعلم أن $u_n\to 2$. ما قيمة $\lim\sqrt{u_n^2+5}$؟`),
          options: [
            ok(same('$3$')),
            no(same('$9$'), L(R`$9$ est la limite de $u_n^2+5$ ; il reste à prendre la racine.`, R`$9$ is the limit of $u_n^2+5$; you still need the square root.`, R`$9$ هي نهاية $u_n^2+5$؛ يبقى أخذ الجذر.`), 'algebra'),
            no(same(R`$\sqrt{5}$`), L(R`On a oublié de remplacer $u_n^2$ par sa limite $4$.`, R`The $u_n^2$ term was dropped instead of replaced by its limit $4$.`, R`تم إهمال $u_n^2$ بدل تعويضه بنهايته $4$.`), 'algebra'),
            no(same(R`$2+\sqrt{5}$`), L(R`$\sqrt{a^2+b}\ne a+\sqrt{b}$ : la racine ne se distribue pas.`, R`$\sqrt{a^2+b}\ne a+\sqrt{b}$: the root doesn’t distribute.`, R`$\sqrt{a^2+b}\ne a+\sqrt{b}$: الجذر لا يتوزع.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$u_n^2+5\to 4+5=9$, et $x\mapsto\sqrt{x}$ est continue en $9$ : $\sqrt{u_n^2+5}\to\sqrt{9}=3$.`, R`$u_n^2+5\to 4+5=9$, and $x\mapsto\sqrt{x}$ is continuous at $9$: $\sqrt{u_n^2+5}\to\sqrt{9}=3$.`, R`$u_n^2+5\to 4+5=9$، و$x\mapsto\sqrt{x}$ متصلة في $9$: $\sqrt{u_n^2+5}\to\sqrt{9}=3$.`)
        }
      ],
      mastery: [
        {
          id: 'c12-m1', difficulty: 3,
          skill: L('Étude complète', 'Full study', 'دراسة كاملة'),
          stem: L(R`$u_0=\frac{1}{2}$ et $u_{n+1}=u_n(2-u_n)$. On sait que $[0,1]$ est stable et que $f(x)-x=x(1-x)\ge 0$ sur $[0,1]$. Quelle est la limite de $(u_n)$ ?`, R`$u_0=\frac{1}{2}$ and $u_{n+1}=u_n(2-u_n)$. We know $[0,1]$ is stable and $f(x)-x=x(1-x)\ge 0$ on $[0,1]$. What is the limit of $(u_n)$?`, R`$u_0=\frac{1}{2}$ و$u_{n+1}=u_n(2-u_n)$. نعلم أن $[0,1]$ مستقر وأن $f(x)-x=x(1-x)\ge 0$ على $[0,1]$. ما هي نهاية $(u_n)$؟`),
          options: [
            ok(same('$1$')),
            no(same('$0$'), L(R`$0$ est un point fixe, mais la suite est croissante et part de $\frac{1}{2}$ : sa limite est au moins $\frac{1}{2}$.`, R`$0$ is a fixed point, but the sequence increases from $\frac{1}{2}$: its limit is at least $\frac{1}{2}$.`, R`$0$ نقطة صامدة، لكن المتتالية تزايدية وتنطلق من $\frac{1}{2}$: نهايتها على الأقل $\frac{1}{2}$.`), 'fixed-point-choice'),
            no(same(R`$\dfrac{1}{2}$`), L(R`$\frac{1}{2}$ est le terme initial, pas un point fixe : $f\left(\frac{1}{2}\right)=\frac{3}{4}$.`, R`$\frac{1}{2}$ is the initial term, not a fixed point: $f\left(\frac{1}{2}\right)=\frac{3}{4}$.`, R`$\frac{1}{2}$ هو الحد الأول وليس نقطة صامدة: $f\left(\frac{1}{2}\right)=\frac{3}{4}$.`), 'initial-term'),
            no(L('Elle diverge.', 'It diverges.', 'هي متباعدة.'), L(R`Croissante et majorée par $1$ (intervalle stable) : elle converge.`, R`Increasing and bounded by $1$ (stable interval): it converges.`, R`تزايدية ومكبورة بـ $1$ (مجال مستقر): هي متقاربة.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`$u_{n+1}-u_n=u_n(1-u_n)\ge 0$ : croissante, et majorée par $1$, donc convergente. Les points fixes sont $0$ et $1$. Comme $u_n\ge u_0=\frac{1}{2}$, $\ell\ge\frac{1}{2}$, donc $\ell=1$.`, R`$u_{n+1}-u_n=u_n(1-u_n)\ge 0$: increasing, and bounded by $1$, so convergent. The fixed points are $0$ and $1$. Since $u_n\ge u_0=\frac{1}{2}$, $\ell\ge\frac{1}{2}$, so $\ell=1$.`, R`$u_{n+1}-u_n=u_n(1-u_n)\ge 0$: تزايدية ومكبورة بـ $1$، إذن متقاربة. النقط الصامدة هي $0$ و$1$. وبما أن $u_n\ge u_0=\frac{1}{2}$ فإن $\ell\ge\frac{1}{2}$، إذن $\ell=1$.`)
        },
        {
          id: 'c12-m2', difficulty: 2,
          skill: L('Ordre de la rédaction', 'Order of the write-up', 'ترتيب التحرير'),
          stem: L(R`Pour étudier $u_{n+1}=f(u_n)$, quel enchaînement est logiquement correct ?`, R`To study $u_{n+1}=f(u_n)$, which chain of steps is logically correct?`, R`لدراسة $u_{n+1}=f(u_n)$، أي تسلسل صحيح منطقيا؟`),
          options: [
            ok(L(R`Intervalle stable → bornes → monotonie → convergence → $\ell=f(\ell)$`, R`Stable interval → bounds → monotonicity → convergence → $\ell=f(\ell)$`, R`مجال مستقر ← حدود ← رتابة ← تقارب ← $\ell=f(\ell)$`)),
            no(L(R`$\ell=f(\ell)$ → convergence → monotonie → bornes`, R`$\ell=f(\ell)$ → convergence → monotonicity → bounds`, R`$\ell=f(\ell)$ ← تقارب ← رتابة ← حدود`), L(R`Résoudre $\ell=f(\ell)$ ne prouve pas la convergence : c’est la dernière étape, pas la première.`, R`Solving $\ell=f(\ell)$ doesn’t prove convergence: it is the last step, not the first.`, R`حل $\ell=f(\ell)$ لا يبرهن على التقارب: إنه المرحلة الأخيرة وليس الأولى.`), 'fixed-point-limit'),
            no(L(R`Bornes → convergence → $\ell=f(\ell)$`, R`Bounds → convergence → $\ell=f(\ell)$`, R`حدود ← تقارب ← $\ell=f(\ell)$`), L(R`Il manque la monotonie : « bornée donc convergente » est faux.`, R`Monotonicity is missing: “bounded, so convergent” is false.`, R`تنقص الرتابة: «محدودة إذن متقاربة» خطأ.`), 'bounded-convergent'),
            no(L(R`Monotonie → $\ell=f(\ell)$ → convergence → bornes`, R`Monotonicity → $\ell=f(\ell)$ → convergence → bounds`, R`رتابة ← $\ell=f(\ell)$ ← تقارب ← حدود`), L(R`On écrit $\ell=f(\ell)$ avant d’avoir prouvé que $\ell$ existe.`, R`$\ell=f(\ell)$ is written before $\ell$ is shown to exist.`, R`نكتب $\ell=f(\ell)$ قبل البرهان على وجود $\ell$.`), 'fixed-point-limit')
          ],
          answer: 0,
          explanation: L(R`C’est le fil logique du cours : on ne peut parler de $\ell$ qu’après avoir prouvé qu’elle existe (monotone et bornée), et on ne choisit le bon point fixe qu’avec l’intervalle.`, R`That is the course’s logical thread: you can only talk about $\ell$ once it is shown to exist (monotone and bounded), and you pick the right fixed point using the interval.`, R`هذا هو الخيط المنطقي للدرس: لا يمكن الحديث عن $\ell$ إلا بعد البرهان على وجودها (رتيبة ومحدودة)، ونختار النقطة الصامدة الصحيحة بواسطة المجال.`)
        }
      ]
    }
  };

  /* ───────── c13 · Reconnaître la structure ───────── */
  S.concepts.c13 = {
    sci: L(
      R`<p><strong>Avant de calculer, reconnaître la forme.</strong></p>
<ul>
<li>$u_{n+1}-u_n$ constant → tester une suite <strong>arithmétique</strong>.</li>
<li>$\dfrac{u_{n+1}}{u_n}$ constant (termes non nuls) → tester une suite <strong>géométrique</strong>.</li>
<li>$u_{n+1}=au_n+b$ → <strong>point fixe + suite auxiliaire</strong>.</li>
<li>$u_{n+1}=f(u_n)$ → <strong>intervalle stable, monotonie, points fixes</strong>.</li>
<li>$u_n=f(n)$ → étudier l’expression, ou la fonction associée.</li>
<li>Terme oscillant ($\sin n$, $(-1)^n$) multiplié par quelque chose qui tend vers $0$ → <strong>encadrement, gendarmes</strong>.</li>
<li>Deux suites monotones dont l’écart tend vers $0$ → <strong>suites adjacentes</strong>.</li>
<li>Puissances, racines → <strong>croissances comparées, conjugué</strong>.</li>
</ul>
<p><strong>Les dix erreurs les plus fréquentes.</strong> (1) Déduire la monotonie de quelques termes. (2) « Bornée donc convergente ». (3) Écrire $\ell=f(\ell)$ avant d’avoir prouvé la convergence. (4) Oublier le terme initial. (5) Diviser par $u_n$ sans vérifier $u_n\ne 0$. (6) Multiplier une inégalité par une expression de signe inconnu. (7) Confondre $u_n$ et $u_{n+1}$. (8) Oublier qu’il y a $n-p+1$ termes de $u_p$ à $u_n$. (9) Prendre le point fixe pour une preuve de convergence. (10) Confondre raison négative et monotonie.</p>
<p><strong>Le fil logique d’une suite récurrente :</strong> intervalle stable → bornes → monotonie → convergence → équation de la limite. Rédaction type : « La suite est croissante et majorée, donc elle converge vers $\ell$. $f$ étant continue en $\ell$, on a $\ell=f(\ell)$. Comme $\ell\in[a,b]$, la seule solution est… »</p>`,
      R`<p><strong>Before computing, recognise the shape.</strong></p>
<ul>
<li>$u_{n+1}-u_n$ constant → test for an <strong>arithmetic</strong> sequence.</li>
<li>$\dfrac{u_{n+1}}{u_n}$ constant (non-zero terms) → test for a <strong>geometric</strong> sequence.</li>
<li>$u_{n+1}=au_n+b$ → <strong>fixed point + auxiliary sequence</strong>.</li>
<li>$u_{n+1}=f(u_n)$ → <strong>stable interval, monotonicity, fixed points</strong>.</li>
<li>$u_n=f(n)$ → study the expression, or the related function.</li>
<li>Oscillating term ($\sin n$, $(-1)^n$) times something tending to $0$ → <strong>bounding, squeeze</strong>.</li>
<li>Two monotone sequences whose gap tends to $0$ → <strong>adjacent sequences</strong>.</li>
<li>Powers, roots → <strong>compared growth, conjugate</strong>.</li>
</ul>
<p><strong>The ten most common mistakes.</strong> (1) Inferring monotonicity from a few terms. (2) “Bounded, so convergent”. (3) Writing $\ell=f(\ell)$ before proving convergence. (4) Forgetting the initial term. (5) Dividing by $u_n$ without checking $u_n\ne 0$. (6) Multiplying an inequality by something of unknown sign. (7) Mixing up $u_n$ and $u_{n+1}$. (8) Forgetting there are $n-p+1$ terms from $u_p$ to $u_n$. (9) Treating the fixed point as a proof of convergence. (10) Confusing a negative ratio with monotonicity.</p>
<p><strong>The logical thread for a recursive sequence:</strong> stable interval → bounds → monotonicity → convergence → equation for the limit. Model write-up: “The sequence is increasing and bounded above, so it converges to $\ell$. Since $f$ is continuous at $\ell$, $\ell=f(\ell)$. As $\ell\in[a,b]$, the only solution is…”</p>`,
      R`<p><strong>قبل الحساب، تعرف على الشكل.</strong></p>
<ul>
<li>$u_{n+1}-u_n$ ثابت → نختبر متتالية <strong>حسابية</strong>.</li>
<li>$\dfrac{u_{n+1}}{u_n}$ ثابت (حدود غير منعدمة) → نختبر متتالية <strong>هندسية</strong>.</li>
<li>$u_{n+1}=au_n+b$ → <strong>نقطة صامدة + متتالية مساعدة</strong>.</li>
<li>$u_{n+1}=f(u_n)$ → <strong>مجال مستقر، رتابة، نقط صامدة</strong>.</li>
<li>$u_n=f(n)$ → ندرس التعبير أو الدالة المرتبطة به.</li>
<li>حد متذبذب ($\sin n$، $(-1)^n$) مضروب في شيء يؤول إلى $0$ → <strong>تأطير، مبرهنة الدركيين</strong>.</li>
<li>متتاليتان رتيبتان فرقهما يؤول إلى $0$ → <strong>متتاليتان متحاذيتان</strong>.</li>
<li>قوى، جذور → <strong>التزايد المقارن، المرافق</strong>.</li>
</ul>
<p><strong>الأخطاء العشرة الأكثر شيوعا.</strong> (1) استنتاج الرتابة من بعض الحدود. (2) «محدودة إذن متقاربة». (3) كتابة $\ell=f(\ell)$ قبل البرهان على التقارب. (4) نسيان الحد الأول. (5) القسمة على $u_n$ دون التحقق من $u_n\ne 0$. (6) ضرب متفاوتة في تعبير إشارته مجهولة. (7) الخلط بين $u_n$ و$u_{n+1}$. (8) نسيان أن هناك $n-p+1$ حدا من $u_p$ إلى $u_n$. (9) اعتبار النقطة الصامدة برهانا على التقارب. (10) الخلط بين الأساس السالب والرتابة.</p>
<p><strong>الخيط المنطقي لمتتالية ترجعية:</strong> مجال مستقر ← حدود ← رتابة ← تقارب ← معادلة النهاية. تحرير نموذجي: «المتتالية تزايدية ومكبورة، إذن هي متقاربة نحو $\ell$. وبما أن $f$ متصلة في $\ell$ فإن $\ell=f(\ell)$. وبما أن $\ell\in[a,b]$ فالحل الوحيد هو…»</p>`
    ),
    child: L(
      R`<p>Un mécanicien ne démonte pas toute la voiture au hasard : il écoute d’abord le bruit, et le bruit lui dit quel outil prendre.</p>
<p>En maths, c’est pareil. Avant de te lancer dans un calcul, regarde la <strong>forme</strong> de la suite. « $u_{n+1}=au_n+b$ » ? Clé du point fixe. Un $\sin n$ qui gigote ? Les gendarmes. Deux suites qui se rapprochent ? Adjacentes.</p>
<p>Et garde en tête la liste des pièges : ce sont toujours les mêmes qui reviennent dans les copies. Les connaître, c’est déjà éviter la moitié des erreurs.</p>`,
      R`<p>A mechanic doesn’t take the whole car apart at random: they first listen to the noise, and the noise tells them which tool to pick up.</p>
<p>Maths works the same way. Before launching into a computation, look at the <strong>shape</strong> of the sequence. “$u_{n+1}=au_n+b$”? The fixed-point key. A wiggling $\sin n$? The squeeze. Two sequences closing in? Adjacent.</p>
<p>And keep the list of traps in mind: the same ones come back in every test. Knowing them already avoids half the mistakes.</p>`,
      R`<p>الميكانيكي لا يفكك السيارة كلها عشوائيا: يستمع أولا إلى الصوت، والصوت يخبره بالأداة التي يأخذها.</p>
<p>في الرياضيات الأمر نفسه. قبل أن تبدأ الحساب، انظر إلى <strong>شكل</strong> المتتالية. «$u_{n+1}=au_n+b$»؟ مفتاح النقطة الصامدة. $\sin n$ يتذبذب؟ الدركيان. متتاليتان تقتربان؟ متحاذيتان.</p>
<p>واحفظ لائحة الفخاخ: إنها نفسها تعود في كل الأوراق. معرفتها تجنبك نصف الأخطاء.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c13-u1', difficulty: 1,
          skill: L('Choisir l’outil', 'Choosing the tool', 'اختيار الأداة'),
          stem: L(R`Face à $u_{n+1}=5u_n-8$, quel est le réflexe adapté ?`, R`Faced with $u_{n+1}=5u_n-8$, what is the right reflex?`, R`أمام $u_{n+1}=5u_n-8$، ما هو رد الفعل المناسب؟`),
          options: [
            ok(L('Point fixe puis suite auxiliaire.', 'Fixed point, then auxiliary sequence.', 'نقطة صامدة ثم متتالية مساعدة.')),
            no(L('Tester une suite arithmétique.', 'Test for an arithmetic sequence.', 'اختبار متتالية حسابية.'), L(R`$u_{n+1}-u_n=4u_n-8$ dépend de $u_n$ : pas constant.`, R`$u_{n+1}-u_n=4u_n-8$ depends on $u_n$: not constant.`, R`$u_{n+1}-u_n=4u_n-8$ يتعلق بـ $u_n$: ليس ثابتا.`), 'geometric-test'),
            no(L('Tester une suite géométrique de raison $5$.', 'Test for a geometric sequence with ratio $5$.', 'اختبار متتالية هندسية أساسها $5$.'), L(R`Le terme $-8$ empêche $(u_n)$ d’être géométrique ; c’est $u_n-2$ qui l’est.`, R`The $-8$ stops $(u_n)$ being geometric; it is $u_n-2$ that is.`, R`الحد $-8$ يمنع $(u_n)$ من أن تكون هندسية؛ $u_n-2$ هي الهندسية.`), 'geometric-test'),
            no(L('Le théorème des gendarmes.', 'The squeeze theorem.', 'مبرهنة الدركيين.'), L(R`Rien n’oscille ici : la forme $au_n+b$ a sa propre méthode, plus directe.`, R`Nothing oscillates here: the $au_n+b$ shape has its own, more direct method.`, R`لا شيء يتذبذب هنا: الشكل $au_n+b$ له طريقته الخاصة والمباشرة.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`C’est la forme $u_{n+1}=au_n+b$ avec $a=5\ne 1$ : $\ell=\frac{-8}{1-5}=2$, et $v_n=u_n-2$ est géométrique de raison $5$.`, R`This is the shape $u_{n+1}=au_n+b$ with $a=5\ne 1$: $\ell=\frac{-8}{1-5}=2$, and $v_n=u_n-2$ is geometric with ratio $5$.`, R`إنه الشكل $u_{n+1}=au_n+b$ مع $a=5\ne 1$: $\ell=\frac{-8}{1-5}=2$، و$v_n=u_n-2$ هندسية أساسها $5$.`)
        },
        {
          id: 'c13-u2', difficulty: 2,
          skill: L('Reconnaître un encadrement', 'Spotting a squeeze', 'التعرف على تأطير'),
          stem: L(R`Pour trouver la limite de $u_n=\dfrac{n+\cos n}{n^2+1}$, quel outil est le plus direct ?`, R`To find the limit of $u_n=\dfrac{n+\cos n}{n^2+1}$, which tool is most direct?`, R`لإيجاد نهاية $u_n=\dfrac{n+\cos n}{n^2+1}$، أي أداة هي الأكثر مباشرة؟`),
          options: [
            ok(L('Un encadrement (gendarmes).', 'A squeeze.', 'تأطير (مبرهنة الدركيين).')),
            no(L('Point fixe et suite auxiliaire.', 'Fixed point and auxiliary sequence.', 'نقطة صامدة ومتتالية مساعدة.'), L(R`Ce n’est pas une suite récurrente : $u_n$ est donné directement en fonction de $n$.`, R`It isn’t a recursive sequence: $u_n$ is given directly in terms of $n$.`, R`ليست متتالية ترجعية: $u_n$ معطى مباشرة بدلالة $n$.`), 'f-of-index'),
            no(L('Suites adjacentes.', 'Adjacent sequences.', 'متتاليتان متحاذيتان.'), L(R`Il n’y a ici qu’une suite, et on n’a pas besoin d’en construire une seconde.`, R`There is only one sequence here, and no need to build a second.`, R`هنا متتالية واحدة فقط، ولا حاجة لبناء ثانية.`), 'theorem-hypotheses'),
            no(L('La convergence monotone.', 'Monotone convergence.', 'تقارب المتتاليات الرتيبة.'), L(R`Le $\cos n$ rend la monotonie difficile à prouver, et ce théorème ne donnerait pas la valeur.`, R`The $\cos n$ makes monotonicity hard to prove, and the theorem wouldn’t give the value.`, R`$\cos n$ يجعل الرتابة صعبة البرهان، والمبرهنة لن تعطي القيمة.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`Terme oscillant borné : $\dfrac{n-1}{n^2+1}\le u_n\le\dfrac{n+1}{n^2+1}$ pour $n\ge 1$, et les deux bornes tendent vers $0$.`, R`Bounded oscillating term: $\dfrac{n-1}{n^2+1}\le u_n\le\dfrac{n+1}{n^2+1}$ for $n\ge 1$, and both bounds tend to $0$.`, R`حد متذبذب ومحدود: $\dfrac{n-1}{n^2+1}\le u_n\le\dfrac{n+1}{n^2+1}$ من أجل $n\ge 1$، والحدان يؤولان إلى $0$.`)
        },
        {
          id: 'c13-u3', difficulty: 2,
          skill: L('Repérer des suites adjacentes', 'Spotting adjacent sequences', 'التعرف على متتاليتين متحاذيتين'),
          stem: L(R`On dispose de $(u_n)$ croissante, $(v_n)$ décroissante, avec $v_n-u_n=\dfrac{1}{2^n}$. Quel résultat utiliser pour conclure ?`, R`We have $(u_n)$ increasing, $(v_n)$ decreasing, with $v_n-u_n=\dfrac{1}{2^n}$. Which result do you use to conclude?`, R`لدينا $(u_n)$ تزايدية و$(v_n)$ تناقصية مع $v_n-u_n=\dfrac{1}{2^n}$. أي نتيجة نستعمل للاستنتاج؟`),
          options: [
            ok(L('Le théorème des suites adjacentes.', 'The adjacent sequences theorem.', 'مبرهنة المتتاليات المتحاذية.')),
            no(L('Le théorème des gendarmes.', 'The squeeze theorem.', 'مبرهنة الدركيين.'), L(R`Les gendarmes demandent deux suites dont on connaît déjà la limite commune : ici on ne la connaît pas.`, R`The squeeze needs two sequences whose common limit is already known: here it isn’t.`, R`مبرهنة الدركيين تتطلب متتاليتين نعرف نهايتهما المشتركة: هنا لا نعرفها.`), 'squeeze-limits'),
            no(L('Le point fixe.', 'The fixed point.', 'النقطة الصامدة.'), L(R`Aucune relation $u_{n+1}=f(u_n)$ n’est donnée.`, R`No relation $u_{n+1}=f(u_n)$ is given.`, R`لا توجد أي علاقة $u_{n+1}=f(u_n)$ معطاة.`), 'theorem-hypotheses'),
            no(L('Les croissances comparées.', 'Compared growth.', 'التزايد المقارن.'), L(R`Elles servent à calculer $\lim\frac{1}{2^n}$, pas à conclure sur $(u_n)$ et $(v_n)$.`, R`They help compute $\lim\frac{1}{2^n}$, not conclude about $(u_n)$ and $(v_n)$.`, R`تفيد في حساب $\lim\frac{1}{2^n}$ وليس في الاستنتاج حول $(u_n)$ و$(v_n)$.`), 'compared-growth')
          ],
          answer: 0,
          explanation: L(R`Croissante, décroissante, $v_n-u_n=\frac{1}{2^n}>0$ (donc $u_n\le v_n$) et $\frac{1}{2^n}\to 0$ : les quatre conditions sont réunies, les deux suites convergent vers la même limite.`, R`Increasing, decreasing, $v_n-u_n=\frac{1}{2^n}>0$ (so $u_n\le v_n$) and $\frac{1}{2^n}\to 0$: all four conditions hold, so both converge to the same limit.`, R`تزايدية وتناقصية و$v_n-u_n=\frac{1}{2^n}>0$ (إذن $u_n\le v_n$) و$\frac{1}{2^n}\to 0$: الشروط الأربعة محققة، فالمتتاليتان تتقاربان نحو نفس النهاية.`)
        }
      ],
      apply: [
        {
          id: 'c13-a1', difficulty: 1,
          skill: L('Reconnaître et calculer', 'Recognise and compute', 'التعرف والحساب'),
          stem: L(R`$u_0=-3$ et $u_{n+1}-u_n=4$ pour tout $n$. Que vaut $u_{10}$ ?`, R`$u_0=-3$ and $u_{n+1}-u_n=4$ for every $n$. What is $u_{10}$?`, R`$u_0=-3$ و$u_{n+1}-u_n=4$ لكل $n$. ما قيمة $u_{10}$؟`),
          options: [
            ok(same('$37$')),
            no(same('$40$'), L(R`C’est $10\times 4$ : on a oublié le terme initial $u_0=-3$.`, R`That is $10\times 4$: the initial term $u_0=-3$ was forgotten.`, R`هذا هو $10\times 4$: تم نسيان الحد الأول $u_0=-3$.`), 'initial-term'),
            no(same('$33$'), L(R`De $u_0$ à $u_{10}$ il y a $10$ pas, pas $9$.`, R`From $u_0$ to $u_{10}$ there are $10$ steps, not $9$.`, R`من $u_0$ إلى $u_{10}$ توجد $10$ خطوات وليس $9$.`), 'index-shift'),
            no(same('$41$'), L(R`$11$ pas, c’est un de trop : $u_{10}=u_0+10r$.`, R`$11$ steps is one too many: $u_{10}=u_0+10r$.`, R`$11$ خطوة أكثر من اللازم: $u_{10}=u_0+10r$.`), 'index-shift')
          ],
          answer: 0,
          explanation: L(R`Écart constant : suite arithmétique de raison $4$. $u_{10}=u_0+10\times 4=-3+40=37$.`, R`Constant gap: arithmetic sequence with difference $4$. $u_{10}=u_0+10\times 4=-3+40=37$.`, R`فرق ثابت: متتالية حسابية أساسها $4$. $u_{10}=u_0+10\times 4=-3+40=37$.`)
        },
        {
          id: 'c13-a2', difficulty: 2,
          skill: L('Puissances et croissances comparées', 'Powers and compared growth', 'القوى والتزايد المقارن'),
          stem: L(R`Calculer $\lim\limits_{n\to+\infty}\dfrac{n^2+2^n}{3^n}$.`, R`Compute $\lim\limits_{n\to+\infty}\dfrac{n^2+2^n}{3^n}$.`, R`احسب $\lim\limits_{n\to+\infty}\dfrac{n^2+2^n}{3^n}$.`),
          options: [
            ok(same('$0$')),
            no(same(R`$+\infty$`), L(R`Le numérateur grandit, mais $3^n$ grandit plus vite que $n^2$ et que $2^n$.`, R`The numerator grows, but $3^n$ grows faster than both $n^2$ and $2^n$.`, R`البسط يكبر، لكن $3^n$ يكبر أسرع من $n^2$ ومن $2^n$.`), 'compared-growth'),
            no(same(R`$\dfrac{2}{3}$`), L(R`$\frac{2^n}{3^n}=\left(\frac{2}{3}\right)^n$, et cette puissance tend vers $0$, elle ne vaut pas $\frac{2}{3}$.`, R`$\frac{2^n}{3^n}=\left(\frac{2}{3}\right)^n$, and that power tends to $0$; it isn’t $\frac{2}{3}$.`, R`$\frac{2^n}{3^n}=\left(\frac{2}{3}\right)^n$، وهذه القوة تؤول إلى $0$ ولا تساوي $\frac{2}{3}$.`), 'power-limit'),
            no(L('Forme indéterminée : pas de limite.', 'Indeterminate form: no limit.', 'شكل غير محدد: ليست لها نهاية.'), L(R`On sépare en deux quotients, chacun ayant une limite connue.`, R`Split into two quotients, each with a known limit.`, R`نفصل إلى خارجين، لكل منهما نهاية معروفة.`), 'indeterminate')
          ],
          answer: 0,
          explanation: L(R`$\dfrac{n^2+2^n}{3^n}=\dfrac{n^2}{3^n}+\left(\dfrac{2}{3}\right)^n$. Le premier tend vers $0$ (croissances comparées), le second aussi ($\left|\frac{2}{3}\right|< 1$).`, R`$\dfrac{n^2+2^n}{3^n}=\dfrac{n^2}{3^n}+\left(\dfrac{2}{3}\right)^n$. The first tends to $0$ (compared growth), so does the second ($\left|\frac{2}{3}\right|< 1$).`, R`$\dfrac{n^2+2^n}{3^n}=\dfrac{n^2}{3^n}+\left(\dfrac{2}{3}\right)^n$. الأول يؤول إلى $0$ (التزايد المقارن) والثاني كذلك ($\left|\frac{2}{3}\right|< 1$).`)
        }
      ],
      mastery: [
        {
          id: 'c13-m1', difficulty: 3,
          skill: L('Trouver l’erreur de raisonnement', 'Finding the reasoning error', 'إيجاد خطأ الاستدلال'),
          stem: L(R`Un élève écrit : « $(u_n)$ est bornée, donc elle converge vers $\ell$, et $\ell=f(\ell)$ donne $\ell=2$. » Où est l’erreur ?`, R`A student writes: “$(u_n)$ is bounded, so it converges to $\ell$, and $\ell=f(\ell)$ gives $\ell=2$.” Where is the error?`, R`كتب تلميذ: «$(u_n)$ محدودة، إذن متقاربة نحو $\ell$، و$\ell=f(\ell)$ يعطي $\ell=2$.» أين الخطأ؟`),
          options: [
            ok(L('« Bornée donc convergente » est faux : il manque la monotonie.', '“Bounded, so convergent” is false: monotonicity is missing.', '«محدودة إذن متقاربة» خطأ: تنقص الرتابة.')),
            no(L('Il n’y a pas d’erreur.', 'There is no error.', 'لا يوجد خطأ.'), L(R`$(-1)^n$ est bornée et ne converge pas : la première implication est fausse.`, R`$(-1)^n$ is bounded and doesn’t converge: the first implication is false.`, R`$(-1)^n$ محدودة وغير متقاربة: الاستلزام الأول خاطئ.`), 'bounded-convergent'),
            no(L(R`L’erreur est seulement dans le calcul de $\ell$.`, R`The only error is in computing $\ell$.`, R`الخطأ فقط في حساب $\ell$.`), L(R`Même si le calcul était juste, l’existence de $\ell$ n’est pas prouvée.`, R`Even if the computation were right, $\ell$ hasn’t been shown to exist.`, R`حتى لو كان الحساب صحيحا، وجود $\ell$ غير مبرهن.`), 'fixed-point-limit'),
            no(L(R`Il fallait d’abord résoudre $\ell=f(\ell)$.`, R`$\ell=f(\ell)$ should have been solved first.`, R`كان يجب حل $\ell=f(\ell)$ أولا.`), L(R`Résoudre en premier ne prouve rien non plus : la convergence doit venir avant.`, R`Solving it first proves nothing either: convergence has to come first.`, R`حلها أولا لا يبرهن على شيء أيضا: التقارب يجب أن يأتي قبلها.`), 'fixed-point-limit')
          ],
          answer: 0,
          explanation: L(R`Il faut « monotone <em>et</em> bornée » pour conclure à la convergence. C’est l’erreur n°2 de la liste.`, R`You need “monotone <em>and</em> bounded” to conclude convergence. That is mistake no. 2 on the list.`, R`نحتاج «رتيبة <em>و</em>محدودة» لاستنتاج التقارب. هذا هو الخطأ رقم 2 في اللائحة.`)
        },
        {
          id: 'c13-m2', difficulty: 3,
          skill: L('Enchaîner toute la méthode', 'Running the whole method', 'تطبيق الطريقة كاملة'),
          stem: L(R`$u_0=4$ et $u_{n+1}=\sqrt{u_n+6}$. Quelle est la limite de $(u_n)$ ?`, R`$u_0=4$ and $u_{n+1}=\sqrt{u_n+6}$. What is the limit of $(u_n)$?`, R`$u_0=4$ و$u_{n+1}=\sqrt{u_n+6}$. ما هي نهاية $(u_n)$؟`),
          options: [
            ok(same('$3$')),
            no(same('$-2$'), L(R`$-2$ vérifie $\ell^2=\ell+6$, mais une racine carrée est positive : $u_n\ge 0$.`, R`$-2$ solves $\ell^2=\ell+6$, but a square root is non-negative: $u_n\ge 0$.`, R`$-2$ يحقق $\ell^2=\ell+6$، لكن الجذر المربع موجب: $u_n\ge 0$.`), 'fixed-point-choice'),
            no(same('$4$'), L(R`$4=u_0$ est un majorant ; la suite descend dès $u_1=\sqrt{10}\approx 3{,}16$.`, R`$4=u_0$ is an upper bound; the sequence drops from $u_1=\sqrt{10}\approx 3.16$.`, R`$4=u_0$ مكبور؛ المتتالية تنزل ابتداء من $u_1=\sqrt{10}\approx 3{,}16$.`), 'bound-is-limit'),
            no(L('Elle diverge, car elle est décroissante.', 'It diverges, because it is decreasing.', 'متباعدة لأنها تناقصية.'), L(R`Décroissante <em>et</em> minorée par $3$ : elle converge.`, R`Decreasing <em>and</em> bounded below by $3$: it converges.`, R`تناقصية <em>و</em>مصغورة بـ $3$: هي متقاربة.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`Si $u_n\ge 3$, $u_{n+1}\ge\sqrt{9}=3$ : minorée par $3$. $f:x\mapsto\sqrt{x+6}$ est croissante et $u_1=\sqrt{10}< 4=u_0$ : décroissante. Elle converge vers $\ell\ge 3$ avec $\ell=\sqrt{\ell+6}$, soit $\ell^2-\ell-6=0$ : $\ell=3$.`, R`If $u_n\ge 3$, $u_{n+1}\ge\sqrt{9}=3$: bounded below by $3$. $f:x\mapsto\sqrt{x+6}$ is increasing and $u_1=\sqrt{10}< 4=u_0$: decreasing. It converges to $\ell\ge 3$ with $\ell=\sqrt{\ell+6}$, i.e. $\ell^2-\ell-6=0$: $\ell=3$.`, R`إذا كان $u_n\ge 3$ فإن $u_{n+1}\ge\sqrt{9}=3$: مصغورة بـ $3$. $f:x\mapsto\sqrt{x+6}$ تزايدية و$u_1=\sqrt{10}< 4=u_0$: تناقصية. إذن تتقارب نحو $\ell\ge 3$ مع $\ell=\sqrt{\ell+6}$ أي $\ell^2-\ell-6=0$: $\ell=3$.`)
        }
      ]
    }
  };
})(window.SUITES);
