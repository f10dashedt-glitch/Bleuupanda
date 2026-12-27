/* Concepts 7–9: limit of a sequence, standard limits and limit laws, comparison and squeeze.
   Pre-authored, checked by suites/tools/verify.js. Source: PDF sections 6, 7–8 and 9. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  const same = (s) => L(s, s, s);
  S.concepts = S.concepts || {};

  /* ───────── c7 · Limite d’une suite ───────── */
  S.concepts.c7 = {
    sci: L(
      R`<p><strong>Limite finie.</strong> On dit que $(u_n)$ tend vers le réel $\ell$, et on note $\lim u_n=\ell$ ou $u_n\to\ell$, si tout intervalle ouvert contenant $\ell$ contient <strong>tous</strong> les termes $u_n$ à partir d’un certain rang. Avec des quantificateurs :
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ |u_n-\ell|< \varepsilon .$$</p>
<p>Le rang $N$ dépend de $\varepsilon$ : plus l’intervalle est étroit, plus il faut aller loin. Si la limite existe, elle est unique.</p>
<p><strong>Limite infinie.</strong> $u_n\to+\infty$ si tout intervalle $[A,+\infty[$ contient tous les termes à partir d’un certain rang (de même pour $-\infty$ avec $]-\infty,A]$).</p>
<ul>
<li><strong>Convergente</strong> : la suite admet une limite <em>réelle finie</em>. Ex. : $\dfrac{1}{n}\to 0$.</li>
<li><strong>Divergente</strong> : elle tend vers $\pm\infty$ (ex. : $n$), ou elle n’a pas de limite (ex. : $(-1)^n$).</li>
</ul>
<p>Trois remarques utiles :</p>
<ul>
<li>Une suite bornée peut ne pas converger : $(-1)^n$ reste dans $[-1,1]$ sans se fixer.</li>
<li>Modifier un nombre fini de termes ne change pas la limite : seul le comportement « à partir d’un certain rang » compte.</li>
<li>Si $u_n\to\ell$ avec $\ell>0$, alors $u_n>0$ à partir d’un certain rang (prendre l’intervalle $\left]\frac{\ell}{2},\frac{3\ell}{2}\right[$).</li>
</ul>`,
      R`<p><strong>Finite limit.</strong> We say $(u_n)$ tends to the real number $\ell$, written $\lim u_n=\ell$ or $u_n\to\ell$, if every open interval containing $\ell$ contains <strong>all</strong> the terms $u_n$ from some rank on. With quantifiers:
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ |u_n-\ell|< \varepsilon .$$</p>
<p>The rank $N$ depends on $\varepsilon$: the narrower the interval, the further you have to go. If the limit exists, it is unique.</p>
<p><strong>Infinite limit.</strong> $u_n\to+\infty$ if every interval $[A,+\infty[$ contains all the terms from some rank on (likewise for $-\infty$ with $]-\infty,A]$).</p>
<ul>
<li><strong>Convergent</strong>: the sequence has a <em>finite real</em> limit. E.g. $\dfrac{1}{n}\to 0$.</li>
<li><strong>Divergent</strong>: it tends to $\pm\infty$ (e.g. $n$), or it has no limit (e.g. $(-1)^n$).</li>
</ul>
<p>Three useful remarks:</p>
<ul>
<li>A bounded sequence may not converge: $(-1)^n$ stays in $[-1,1]$ without settling.</li>
<li>Changing finitely many terms does not change the limit: only the behaviour “from some rank on” matters.</li>
<li>If $u_n\to\ell$ with $\ell>0$, then $u_n>0$ from some rank on (take the interval $\left]\frac{\ell}{2},\frac{3\ell}{2}\right[$).</li>
</ul>`,
      R`<p><strong>نهاية منتهية.</strong> نقول إن $(u_n)$ تؤول إلى العدد الحقيقي $\ell$، ونكتب $\lim u_n=\ell$ أو $u_n\to\ell$، إذا كان كل مجال مفتوح يحتوي على $\ell$ يحتوي على <strong>جميع</strong> الحدود $u_n$ ابتداء من رتبة معينة. بالمكممات:
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ |u_n-\ell|< \varepsilon .$$</p>
<p>الرتبة $N$ تتعلق بـ $\varepsilon$: كلما ضاق المجال وجب الذهاب أبعد. وإذا وجدت النهاية فهي وحيدة.</p>
<p><strong>نهاية غير منتهية.</strong> $u_n\to+\infty$ إذا كان كل مجال $[A,+\infty[$ يحتوي على جميع الحدود ابتداء من رتبة معينة (وبالمثل لـ $-\infty$ مع $]-\infty,A]$).</p>
<ul>
<li><strong>متقاربة</strong>: للمتتالية نهاية <em>حقيقية منتهية</em>. مثال: $\dfrac{1}{n}\to 0$.</li>
<li><strong>متباعدة</strong>: تؤول إلى $\pm\infty$ (مثال: $n$)، أو ليست لها نهاية (مثال: $(-1)^n$).</li>
</ul>
<p>ثلاث ملاحظات مفيدة:</p>
<ul>
<li>قد لا تتقارب متتالية محدودة: $(-1)^n$ تبقى في $[-1,1]$ دون أن تستقر.</li>
<li>تغيير عدد منته من الحدود لا يغير النهاية: المهم هو السلوك «ابتداء من رتبة معينة».</li>
<li>إذا كان $u_n\to\ell$ مع $\ell>0$ فإن $u_n>0$ ابتداء من رتبة معينة (نأخذ المجال $\left]\frac{\ell}{2},\frac{3\ell}{2}\right[$).</li>
</ul>`
    ),
    child: L(
      R`<p>Imagine une cible avec un point au centre : c’est $\ell$. Les termes de la suite sont des fléchettes lancées l’une après l’autre.</p>
<p>Dessine autour du centre un anneau aussi fin que tu veux. La suite <strong>converge</strong> vers $\ell$ si, à partir d’un certain lancer, <strong>toutes</strong> les fléchettes tombent dans cet anneau. Pas seulement une : toutes celles qui suivent.</p>
<p>Plus l’anneau est fin, plus il faut attendre longtemps avant que toutes les fléchettes y restent. Mais on finit toujours par y arriver.</p>
<p>Si les fléchettes partent de plus en plus loin, la suite tend vers l’infini. Si elles sautent sans cesse entre deux coins de la cible, elles ne visent aucun point : pas de limite.</p>`,
      R`<p>Picture a target with a dot in the middle: that is $\ell$. The terms of the sequence are darts thrown one after another.</p>
<p>Draw a ring around the centre, as thin as you like. The sequence <strong>converges</strong> to $\ell$ if, from some throw on, <strong>every</strong> dart lands inside that ring. Not just one: all the ones that follow.</p>
<p>The thinner the ring, the longer you wait before all darts stay in it. But you always get there in the end.</p>
<p>If the darts fly further and further away, the sequence tends to infinity. If they keep jumping between two corners of the target, they aim at no point: no limit.</p>`,
      R`<p>تخيل هدفا في وسطه نقطة: إنها $\ell$. حدود المتتالية سهام ترمى واحدا تلو الآخر.</p>
<p>ارسم حول المركز حلقة رقيقة كما تشاء. تكون المتتالية <strong>متقاربة</strong> نحو $\ell$ إذا كانت <strong>جميع</strong> السهام، ابتداء من رمية معينة، تسقط داخل هذه الحلقة. ليس سهما واحدا فقط: بل كل السهام التي تليه.</p>
<p>كلما كانت الحلقة أرق، وجب الانتظار أطول قبل أن تبقى فيها كل السهام. لكننا نصل إلى ذلك دائما.</p>
<p>إذا ابتعدت السهام أكثر فأكثر، فالمتتالية تؤول إلى ما لا نهاية. وإذا ظلت تقفز بين ركنين من الهدف، فهي لا تصوب نحو أي نقطة: ليست لها نهاية.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c7-u1', difficulty: 1,
          skill: L('Convergente ou divergente', 'Convergent or divergent', 'متقاربة أم متباعدة'),
          stem: L(R`Laquelle de ces suites, définies pour $n\ge 1$, est convergente ?`, R`Which of these sequences, defined for $n\ge 1$, is convergent?`, R`أي من هذه المتتاليات، المعرفة من أجل $n\ge 1$، متقاربة؟`),
          options: [
            ok(same(R`$u_n=1+\dfrac{1}{n}$`)),
            no(same(R`$u_n=(-1)^n$`), L(R`Elle est bornée mais alterne entre $-1$ et $1$ : aucun intervalle étroit ne contient tous ses termes.`, R`It is bounded but alternates between $-1$ and $1$: no narrow interval holds all its terms.`, R`هي محدودة لكنها تتناوب بين $-1$ و$1$: لا يوجد مجال ضيق يحتوي على جميع حدودها.`), 'bounded-convergent'),
            no(same(R`$u_n=n^2$`), L(R`Elle tend vers $+\infty$ : c’est une suite divergente, pas convergente.`, R`It tends to $+\infty$: that is a divergent sequence, not a convergent one.`, R`تؤول إلى $+\infty$: إنها متتالية متباعدة وليست متقاربة.`), 'infinite-limit'),
            no(same(R`$u_n=(-1)^n\,n$`), L(R`$|u_n|=n$ grandit sans fin et le signe alterne : aucune limite, finie ou infinie.`, R`$|u_n|=n$ grows without end and the sign alternates: no limit, finite or infinite.`, R`$|u_n|=n$ يكبر بلا حد والإشارة تتناوب: ليست لها نهاية، لا منتهية ولا غير منتهية.`), 'infinite-limit')
          ],
          answer: 0,
          explanation: L(R`$\dfrac{1}{n}\to 0$, donc $1+\dfrac{1}{n}\to 1$ : la limite est un réel, la suite converge. « Convergente » veut dire « limite finie ».`, R`$\dfrac{1}{n}\to 0$, so $1+\dfrac{1}{n}\to 1$: the limit is a real number, so the sequence converges. “Convergent” means “finite limit”.`, R`$\dfrac{1}{n}\to 0$ إذن $1+\dfrac{1}{n}\to 1$: النهاية عدد حقيقي، فالمتتالية متقاربة. «متقاربة» تعني «نهاية منتهية».`)
        },
        {
          id: 'c7-u2', difficulty: 2,
          skill: L('Sens de la définition', 'Meaning of the definition', 'معنى التعريف'),
          stem: L(R`Que signifie exactement « $u_n\to 3$ » ?`, R`What exactly does “$u_n\to 3$” mean?`, R`ماذا تعني بالضبط عبارة «$u_n\to 3$»؟`),
          options: [
            no(L(R`$u_n$ finit par être égal à $3$.`, R`$u_n$ ends up equal to $3$.`, R`$u_n$ يصبح في النهاية مساويا لـ $3$.`), L(R`$3+\frac{1}{n}\to 3$ sans jamais valoir $3$ : la limite n’a pas besoin d’être atteinte.`, R`$3+\frac{1}{n}\to 3$ without ever equalling $3$: the limit need not be reached.`, R`$3+\frac{1}{n}\to 3$ دون أن يساوي $3$ أبدا: لا يلزم بلوغ النهاية.`), 'limit-reached'),
            ok(L(R`Tout intervalle ouvert contenant $3$ contient tous les termes à partir d’un certain rang.`, R`Every open interval containing $3$ contains all the terms from some rank on.`, R`كل مجال مفتوح يحتوي على $3$ يحتوي على جميع الحدود ابتداء من رتبة معينة.`)),
            no(L(R`$u_n< 3$ pour tout $n$.`, R`$u_n< 3$ for every $n$.`, R`$u_n< 3$ لكل $n$.`), L(R`Une suite peut tendre vers $3$ par au-dessus, comme $3+\frac{1}{n}$.`, R`A sequence can approach $3$ from above, like $3+\frac{1}{n}$.`, R`يمكن لمتتالية أن تؤول إلى $3$ من الأعلى، مثل $3+\frac{1}{n}$.`), 'limit-bound'),
            no(L(R`Il existe un rang $n$ pour lequel $u_n$ est très proche de $3$.`, R`There is a rank $n$ at which $u_n$ is very close to $3$.`, R`توجد رتبة $n$ يكون فيها $u_n$ قريبا جدا من $3$.`), L(R`Un seul terme proche ne suffit pas : il faut que <em>tous</em> les termes suivants restent proches. $(-1)^n+2$ passe par $3$ sans converger.`, R`One close term is not enough: <em>all</em> later terms must stay close. $(-1)^n+2$ hits $3$ without converging.`, R`حد واحد قريب لا يكفي: يجب أن تبقى <em>جميع</em> الحدود الموالية قريبة. $(-1)^n+2$ يمر بـ $3$ دون أن يتقارب.`), 'limit-quantifiers')
          ],
          answer: 1,
          explanation: L(R`La définition porte sur <em>tous</em> les termes à partir d’un rang, pour <em>tout</em> intervalle autour de $3$, si étroit soit-il. Elle ne demande ni d’atteindre $3$, ni de rester d’un côté.`, R`The definition is about <em>all</em> terms from some rank, for <em>every</em> interval around $3$, however narrow. It requires neither reaching $3$ nor staying on one side.`, R`التعريف يخص <em>جميع</em> الحدود ابتداء من رتبة، ومن أجل <em>كل</em> مجال حول $3$ مهما كان ضيقا. ولا يتطلب بلوغ $3$ ولا البقاء في جهة واحدة.`)
        },
        {
          id: 'c7-u3', difficulty: 2,
          skill: L('Bornée et convergente', 'Bounded and convergent', 'المحدودة والمتقاربة'),
          stem: L('Que peut-on dire d’une suite bornée ?', 'What can be said about a bounded sequence?', 'ماذا يمكن أن نقول عن متتالية محدودة؟'),
          options: [
            no(L('Elle est convergente.', 'It is convergent.', 'هي متقاربة.'), L(R`$(-1)^n$ est bornée et n’a pas de limite.`, R`$(-1)^n$ is bounded and has no limit.`, R`$(-1)^n$ محدودة وليست لها نهاية.`), 'bounded-convergent'),
            ok(L(R`Elle peut être divergente, par exemple $(-1)^n$.`, R`It can be divergent, for example $(-1)^n$.`, R`يمكن أن تكون متباعدة، مثلا $(-1)^n$.`)),
            no(L('Elle tend vers son majorant.', 'It tends to its upper bound.', 'تؤول إلى مكبورها.'), L(R`$\frac{1}{n}\le 5$ pour tout $n\ge 1$, mais $\frac{1}{n}\to 0$, pas $5$.`, R`$\frac{1}{n}\le 5$ for every $n\ge 1$, but $\frac{1}{n}\to 0$, not $5$.`, R`$\frac{1}{n}\le 5$ لكل $n\ge 1$، لكن $\frac{1}{n}\to 0$ وليس $5$.`), 'bound-is-limit'),
            no(L('Elle est monotone.', 'It is monotone.', 'هي رتيبة.'), L(R`$(-1)^n$ est bornée et change de sens à chaque rang.`, R`$(-1)^n$ is bounded and changes direction at every rank.`, R`$(-1)^n$ محدودة وتغير منحاها في كل رتبة.`), 'monotone-bound')
          ],
          answer: 1,
          explanation: L(R`Être bornée empêche seulement de tendre vers $\pm\infty$. Pour conclure à la convergence, il faudra un argument de plus (monotonie, encadrement…).`, R`Being bounded only rules out tending to $\pm\infty$. To conclude convergence you need one more argument (monotonicity, squeezing…).`, R`المحدودية تمنع فقط الأيلولة إلى $\pm\infty$. لاستنتاج التقارب نحتاج إلى حجة إضافية (الرتابة، التأطير…).`)
        }
      ],
      apply: [
        {
          id: 'c7-a1', difficulty: 2,
          skill: L('Trouver un rang à partir duquel', 'Finding a rank from which', 'إيجاد رتبة ابتداء منها'),
          stem: L(R`$u_n=3-\dfrac{2}{n+1}$ pour $n\ge 0$. Quel est le plus petit entier $N$ tel que $|u_n-3|< 0{,}01$ pour tout $n\ge N$ ?`, R`$u_n=3-\dfrac{2}{n+1}$ for $n\ge 0$. What is the smallest integer $N$ such that $|u_n-3|< 0.01$ for every $n\ge N$?`, R`$u_n=3-\dfrac{2}{n+1}$ لكل $n\ge 0$. ما هو أصغر عدد صحيح $N$ بحيث $|u_n-3|< 0{,}01$ لكل $n\ge N$؟`),
          options: [
            no(same('$199$'), L(R`Au rang $199$ : $\frac{2}{200}=0{,}01$, qui n’est pas strictement inférieur à $0{,}01$.`, R`At rank $199$: $\frac{2}{200}=0.01$, which is not strictly less than $0.01$.`, R`في الرتبة $199$: $\frac{2}{200}=0{,}01$ وهو ليس أصغر قطعا من $0{,}01$.`), 'algebra'),
            ok(same('$200$')),
            no(same('$201$'), L(R`$N=200$ convient déjà : $\frac{2}{201}< 0{,}01$. On demande le plus petit.`, R`$N=200$ already works: $\frac{2}{201}< 0.01$. The question asks for the smallest.`, R`$N=200$ يصلح من قبل: $\frac{2}{201}< 0{,}01$. المطلوب هو الأصغر.`), 'index-shift'),
            no(same('$20$'), L(R`$\frac{2}{21}\approx 0{,}095$ : on est encore loin de $0{,}01$.`, R`$\frac{2}{21}\approx 0.095$: still far from $0.01$.`, R`$\frac{2}{21}\approx 0{,}095$: ما زلنا بعيدين عن $0{,}01$.`), 'algebra')
          ],
          answer: 1,
          explanation: L(R`$|u_n-3|=\dfrac{2}{n+1}< 0{,}01\iff n+1>200\iff n\ge 200$. Comme $\frac{2}{n+1}$ décroît, l’inégalité reste vraie pour tout $n\ge 200$.`, R`$|u_n-3|=\dfrac{2}{n+1}< 0.01\iff n+1>200\iff n\ge 200$. Since $\frac{2}{n+1}$ decreases, the inequality stays true for every $n\ge 200$.`, R`$|u_n-3|=\dfrac{2}{n+1}< 0{,}01\iff n+1>200\iff n\ge 200$. وبما أن $\frac{2}{n+1}$ تناقصية، تبقى المتفاوتة صحيحة لكل $n\ge 200$.`)
        },
        {
          id: 'c7-a2', difficulty: 2,
          skill: L('Rang et précision', 'Rank and precision', 'الرتبة والدقة'),
          stem: L(R`$u_n=\dfrac{1}{n^2}$ pour $n\ge 1$. À partir de quel rang a-t-on $u_n< 10^{-4}$ ?`, R`$u_n=\dfrac{1}{n^2}$ for $n\ge 1$. From which rank on is $u_n< 10^{-4}$?`, R`$u_n=\dfrac{1}{n^2}$ لكل $n\ge 1$. ابتداء من أي رتبة يكون $u_n< 10^{-4}$؟`),
          options: [
            no(same('$100$'), L(R`$u_{100}=10^{-4}$ exactement : l’inégalité stricte n’est pas encore vraie.`, R`$u_{100}=10^{-4}$ exactly: the strict inequality doesn’t hold yet.`, R`$u_{100}=10^{-4}$ بالضبط: المتفاوتة القطعية غير محققة بعد.`), 'algebra'),
            ok(same('$101$')),
            no(same('$10\\,000$'), L(R`C’est la condition sur $n^2$, pas sur $n$ : il faut $n^2>10^4$, soit $n>100$.`, R`That is the condition on $n^2$, not on $n$: you need $n^2>10^4$, i.e. $n>100$.`, R`هذا شرط على $n^2$ وليس على $n$: يجب $n^2>10^4$ أي $n>100$.`), 'algebra'),
            no(same('$51$'), L(R`$\frac{1}{51^2}\approx 3{,}8\times 10^{-4}$ : trop grand.`, R`$\frac{1}{51^2}\approx 3.8\times 10^{-4}$: too big.`, R`$\frac{1}{51^2}\approx 3{,}8\times 10^{-4}$: كبير جدا.`), 'algebra')
          ],
          answer: 1,
          explanation: L(R`$\dfrac{1}{n^2}< 10^{-4}\iff n^2>10^4\iff n>100$, donc à partir du rang $101$ (la suite étant décroissante, ça reste vrai ensuite).`, R`$\dfrac{1}{n^2}< 10^{-4}\iff n^2>10^4\iff n>100$, so from rank $101$ on (the sequence decreases, so it stays true afterwards).`, R`$\dfrac{1}{n^2}< 10^{-4}\iff n^2>10^4\iff n>100$، إذن ابتداء من الرتبة $101$ (والمتتالية تناقصية فيبقى ذلك صحيحا بعدها).`)
        }
      ],
      mastery: [
        {
          id: 'c7-m1', difficulty: 3,
          skill: L('Conséquence de la définition', 'Consequence of the definition', 'نتيجة للتعريف'),
          stem: L(R`On sait que $u_n\to 2$. Laquelle de ces affirmations est forcément vraie ?`, R`We know $u_n\to 2$. Which statement is necessarily true?`, R`نعلم أن $u_n\to 2$. أي من هذه العبارات صحيحة حتما؟`),
          options: [
            ok(L(R`$u_n>1$ à partir d’un certain rang.`, R`$u_n>1$ from some rank on.`, R`$u_n>1$ ابتداء من رتبة معينة.`)),
            no(L(R`$u_n>1$ pour tout $n$.`, R`$u_n>1$ for every $n$.`, R`$u_n>1$ لكل $n$.`), L(R`Les premiers termes peuvent être n’importe quoi : $u_0=-100$ ne change pas la limite.`, R`The first terms can be anything: $u_0=-100$ doesn’t change the limit.`, R`يمكن أن تكون الحدود الأولى أي شيء: $u_0=-100$ لا يغير النهاية.`), 'limit-bound'),
            no(L(R`$u_n< 2$ à partir d’un certain rang.`, R`$u_n< 2$ from some rank on.`, R`$u_n< 2$ ابتداء من رتبة معينة.`), L(R`$2+\frac{1}{n}\to 2$ et reste au-dessus de $2$.`, R`$2+\frac{1}{n}\to 2$ and stays above $2$.`, R`$2+\frac{1}{n}\to 2$ وتبقى فوق $2$.`), 'limit-bound'),
            no(L(R`$u_n=2$ à partir d’un certain rang.`, R`$u_n=2$ from some rank on.`, R`$u_n=2$ ابتداء من رتبة معينة.`), L(R`$2+\frac{1}{n}$ ne vaut jamais $2$ et tend pourtant vers $2$.`, R`$2+\frac{1}{n}$ never equals $2$ yet tends to $2$.`, R`$2+\frac{1}{n}$ لا يساوي $2$ أبدا ومع ذلك يؤول إلى $2$.`), 'limit-reached')
          ],
          answer: 0,
          explanation: L(R`L’intervalle ouvert $]1,3[$ contient $2$, donc il contient tous les termes à partir d’un certain rang : $u_n>1$ dès ce rang. Avant, rien n’est garanti.`, R`The open interval $]1,3[$ contains $2$, so it holds all terms from some rank on: $u_n>1$ from that rank. Before it, nothing is guaranteed.`, R`المجال المفتوح $]1,3[$ يحتوي على $2$، إذن يحتوي على جميع الحدود ابتداء من رتبة معينة: $u_n>1$ ابتداء منها. وقبلها لا شيء مضمون.`)
        },
        {
          id: 'c7-m2', difficulty: 3,
          skill: L('Montrer qu’une suite n’a pas de limite', 'Showing a sequence has no limit', 'إثبات أن متتالية ليست لها نهاية'),
          stem: L(R`$u_n=(-1)^n+\dfrac{1}{n}$ pour $n\ge 1$. Quelle est la nature de $(u_n)$ ?`, R`$u_n=(-1)^n+\dfrac{1}{n}$ for $n\ge 1$. What is the nature of $(u_n)$?`, R`$u_n=(-1)^n+\dfrac{1}{n}$ لكل $n\ge 1$. ما هي طبيعة $(u_n)$؟`),
          options: [
            no(L(R`Convergente vers $0$, car $\frac{1}{n}\to 0$.`, R`Convergent to $0$, since $\frac{1}{n}\to 0$.`, R`متقاربة نحو $0$ لأن $\frac{1}{n}\to 0$.`), L(R`Le terme $(-1)^n$ ne disparaît pas : les termes pairs restent près de $1$.`, R`The $(-1)^n$ term doesn’t vanish: even terms stay near $1$.`, R`الحد $(-1)^n$ لا يختفي: الحدود الزوجية تبقى قرب $1$.`), 'sign-power'),
            no(L(R`Convergente vers $1$.`, R`Convergent to $1$.`, R`متقاربة نحو $1$.`), L(R`Les termes de rang impair sont proches de $-1$ : ils ne rentrent jamais dans $]0,2[$.`, R`The odd-rank terms are close to $-1$: they never enter $]0,2[$.`, R`الحدود ذات الرتب الفردية قريبة من $-1$: لا تدخل أبدا إلى $]0,2[$.`), 'limit-quantifiers'),
            ok(L(R`Divergente : bornée mais sans limite.`, R`Divergent: bounded but with no limit.`, R`متباعدة: محدودة لكن ليست لها نهاية.`)),
            no(L(R`Elle tend vers $+\infty$.`, R`It tends to $+\infty$.`, R`تؤول إلى $+\infty$.`), L(R`$|u_n|\le 2$ : elle est bornée, elle ne peut pas tendre vers l’infini.`, R`$|u_n|\le 2$: it is bounded, so it can’t tend to infinity.`, R`$|u_n|\le 2$: هي محدودة فلا يمكن أن تؤول إلى ما لا نهاية.`), 'infinite-limit')
          ],
          answer: 2,
          explanation: L(R`Les termes pairs s’approchent de $1$, les impairs de $-1$. Un intervalle de longueur $1$ autour d’un réel $\ell$ ne peut pas contenir à la fois des termes proches de $1$ et des termes proches de $-1$ : aucun $\ell$ ne convient. Comme $|u_n|\le 2$, la suite est bornée.`, R`Even terms approach $1$, odd ones approach $-1$. An interval of length $1$ around a real $\ell$ cannot hold both terms near $1$ and terms near $-1$: no $\ell$ works. Since $|u_n|\le 2$, the sequence is bounded.`, R`الحدود الزوجية تقترب من $1$ والفردية من $-1$. مجال طوله $1$ حول عدد $\ell$ لا يمكن أن يحتوي في آن واحد على حدود قريبة من $1$ وأخرى قريبة من $-1$: لا يصلح أي $\ell$. وبما أن $|u_n|\le 2$ فالمتتالية محدودة.`)
        }
      ]
    }
  };

  /* ───────── c8 · Limites usuelles et opérations ───────── */
  S.concepts.c8 = {
    sci: L(
      R`<p><strong>Limites usuelles</strong> (quand $n\to+\infty$) :</p>
<ul>
<li>Puissances : pour $\alpha>0$, $n^\alpha\to+\infty$ et $\dfrac{1}{n^\alpha}\to 0$ ; en particulier $\sqrt{n}\to+\infty$.</li>
<li>Suites géométriques : $q^n\to 0$ si $|q|< 1$ ; $q^n\to+\infty$ si $q>1$ ; $q^n=1$ si $q=1$ ; pas de limite si $q\le -1$.</li>
<li>Croissances comparées : pour $a>1$ et $p>0$, $\dfrac{n^p}{a^n}\to 0$ ; $\dfrac{n^p}{e^n}\to 0$ ; $\dfrac{\ln n}{n^p}\to 0$. L’exponentielle l’emporte sur la puissance, qui l’emporte sur le logarithme.</li>
</ul>
<p><strong>Opérations</strong>, si $u_n\to\ell$ et $v_n\to m$ (réels) : $u_n+v_n\to\ell+m$ ; $u_nv_n\to\ell m$ ; $\dfrac{u_n}{v_n}\to\dfrac{\ell}{m}$ si $m\ne 0$ ; $f(u_n)\to f(\ell)$ si $f$ est continue en $\ell$.</p>
<p><strong>Avec les infinis</strong> : $+\infty+(+\infty)=+\infty$ ; $+\infty\times a=+\infty$ et $\dfrac{+\infty}{a}=+\infty$ si $a>0$ ; $\dfrac{a}{\pm\infty}\to 0$. Et : (suite bornée) $\times$ (suite qui tend vers $0$) $\to 0$ ; $\dfrac{\text{suite bornée}}{\text{suite qui tend vers }+\infty}\to 0$.</p>
<p><strong>Formes indéterminées</strong> : $+\infty-\infty$, $0\times\infty$, $\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$. Ce n’est pas un résultat : c’est le signal qu’il faut transformer l’expression. Outils : factoriser par le terme dominant, réduire au même dénominateur, multiplier par le conjugué (racines), croissances comparées, encadrement.</p>`,
      R`<p><strong>Standard limits</strong> (as $n\to+\infty$):</p>
<ul>
<li>Powers: for $\alpha>0$, $n^\alpha\to+\infty$ and $\dfrac{1}{n^\alpha}\to 0$; in particular $\sqrt{n}\to+\infty$.</li>
<li>Geometric sequences: $q^n\to 0$ if $|q|< 1$; $q^n\to+\infty$ if $q>1$; $q^n=1$ if $q=1$; no limit if $q\le -1$.</li>
<li>Compared growth: for $a>1$ and $p>0$, $\dfrac{n^p}{a^n}\to 0$; $\dfrac{n^p}{e^n}\to 0$; $\dfrac{\ln n}{n^p}\to 0$. Exponentials beat powers, which beat logarithms.</li>
</ul>
<p><strong>Limit laws</strong>, if $u_n\to\ell$ and $v_n\to m$ (real): $u_n+v_n\to\ell+m$; $u_nv_n\to\ell m$; $\dfrac{u_n}{v_n}\to\dfrac{\ell}{m}$ if $m\ne 0$; $f(u_n)\to f(\ell)$ if $f$ is continuous at $\ell$.</p>
<p><strong>With infinities</strong>: $+\infty+(+\infty)=+\infty$; $+\infty\times a=+\infty$ and $\dfrac{+\infty}{a}=+\infty$ if $a>0$; $\dfrac{a}{\pm\infty}\to 0$. Also: (bounded sequence) $\times$ (sequence tending to $0$) $\to 0$; $\dfrac{\text{bounded sequence}}{\text{sequence tending to }+\infty}\to 0$.</p>
<p><strong>Indeterminate forms</strong>: $+\infty-\infty$, $0\times\infty$, $\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$. These are not results: they signal that the expression must be transformed. Tools: factor out the dominant term, common denominator, multiply by the conjugate (roots), compared growth, squeezing.</p>`,
      R`<p><strong>النهايات الاعتيادية</strong> (عندما $n\to+\infty$):</p>
<ul>
<li>القوى: من أجل $\alpha>0$، $n^\alpha\to+\infty$ و$\dfrac{1}{n^\alpha}\to 0$؛ وخاصة $\sqrt{n}\to+\infty$.</li>
<li>المتتاليات الهندسية: $q^n\to 0$ إذا كان $|q|< 1$؛ $q^n\to+\infty$ إذا كان $q>1$؛ $q^n=1$ إذا كان $q=1$؛ ليست لها نهاية إذا كان $q\le -1$.</li>
<li>التزايد المقارن: من أجل $a>1$ و$p>0$، $\dfrac{n^p}{a^n}\to 0$؛ $\dfrac{n^p}{e^n}\to 0$؛ $\dfrac{\ln n}{n^p}\to 0$. الأسية تتغلب على القوة، والقوة تتغلب على اللوغاريتم.</li>
</ul>
<p><strong>العمليات</strong>، إذا كان $u_n\to\ell$ و$v_n\to m$ (عددان حقيقيان): $u_n+v_n\to\ell+m$؛ $u_nv_n\to\ell m$؛ $\dfrac{u_n}{v_n}\to\dfrac{\ell}{m}$ إذا كان $m\ne 0$؛ $f(u_n)\to f(\ell)$ إذا كانت $f$ متصلة في $\ell$.</p>
<p><strong>مع اللانهايات</strong>: $+\infty+(+\infty)=+\infty$؛ $+\infty\times a=+\infty$ و$\dfrac{+\infty}{a}=+\infty$ إذا كان $a>0$؛ $\dfrac{a}{\pm\infty}\to 0$. وكذلك: (متتالية محدودة) $\times$ (متتالية تؤول إلى $0$) $\to 0$؛ $\dfrac{\text{متتالية محدودة}}{\text{متتالية تؤول إلى }+\infty}\to 0$.</p>
<p><strong>الأشكال غير المحددة</strong>: $+\infty-\infty$ و$0\times\infty$ و$\dfrac{0}{0}$ و$\dfrac{\infty}{\infty}$. ليست نتيجة: إنها إشارة إلى ضرورة تحويل التعبير. الأدوات: التعميل بالحد المهيمن، التوحيد على نفس المقام، الضرب في المرافق (الجذور)، التزايد المقارن، التأطير.</p>`
    ),
    child: L(
      R`<p>Une limite, c’est la question : « quand $n$ devient énorme, qui gagne ? »</p>
<p>Dans $3n^2-5n+1$, imagine trois enfants qui tirent une corde. Pour $n=1000$, le premier tire avec $3\,000\,000$, le deuxième avec $5\,000$, le dernier avec $1$. Seul le plus fort compte : c’est le <strong>terme dominant</strong>. D’où le réflexe : on le met en facteur.</p>
<p>Une forme comme $\infty-\infty$, c’est deux équipes très fortes qui tirent en sens opposé : on ne peut pas savoir qui gagne sans regarder de plus près. C’est pour ça qu’on dit « indéterminée ».</p>
<p>Et entre les champions : l’exponentielle ($2^n$) court plus vite que n’importe quelle puissance ($n^{10}$), qui court plus vite que le logarithme.</p>`,
      R`<p>A limit asks: “when $n$ gets huge, who wins?”</p>
<p>In $3n^2-5n+1$, picture three kids pulling a rope. For $n=1000$, the first pulls with $3\,000\,000$, the second with $5\,000$, the last with $1$. Only the strongest matters: that is the <strong>dominant term</strong>. Hence the reflex: factor it out.</p>
<p>A form like $\infty-\infty$ is two very strong teams pulling in opposite directions: you can’t tell who wins without a closer look. That is why it’s called “indeterminate”.</p>
<p>And among champions: the exponential ($2^n$) runs faster than any power ($n^{10}$), which runs faster than the logarithm.</p>`,
      R`<p>النهاية تطرح سؤالا: «عندما يصبح $n$ ضخما، من يربح؟»</p>
<p>في $3n^2-5n+1$ تخيل ثلاثة أطفال يشدون حبلا. من أجل $n=1000$ يشد الأول بـ $3\,000\,000$، والثاني بـ $5\,000$، والأخير بـ $1$. الأقوى وحده هو المهم: إنه <strong>الحد المهيمن</strong>. ومن هنا رد الفعل: نعمل به.</p>
<p>شكل مثل $\infty-\infty$ هو فريقان قويان جدا يشدان في اتجاهين متعاكسين: لا يمكن معرفة الرابح دون نظر أدق. لهذا نسميه «غير محدد».</p>
<p>وبين الأبطال: الأسية ($2^n$) تجري أسرع من أي قوة ($n^{10}$)، والقوة تجري أسرع من اللوغاريتم.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c8-u1', difficulty: 1,
          skill: L('Reconnaître une forme indéterminée', 'Spotting an indeterminate form', 'التعرف على شكل غير محدد'),
          stem: L('Laquelle de ces situations est une forme indéterminée ?', 'Which of these situations is an indeterminate form?', 'أي من هذه الحالات شكل غير محدد؟'),
          options: [
            no(same(R`$+\infty+(+\infty)$`), L(R`Deux quantités qui grandissent dans le même sens : le résultat est $+\infty$.`, R`Two quantities growing the same way: the result is $+\infty$.`, R`مقداران يكبران في نفس الاتجاه: النتيجة $+\infty$.`), 'indeterminate'),
            ok(same(R`$+\infty-\infty$`)),
            no(same(R`$0\times 5$`), L(R`Ici le facteur $5$ est fini : le produit tend vers $0$.`, R`The factor $5$ is finite here: the product tends to $0$.`, R`العامل $5$ منته هنا: الجداء يؤول إلى $0$.`), 'indeterminate'),
            no(same(R`$\dfrac{+\infty}{3}$`), L(R`Diviser une quantité qui tend vers $+\infty$ par $3>0$ donne $+\infty$.`, R`Dividing a quantity tending to $+\infty$ by $3>0$ gives $+\infty$.`, R`قسمة مقدار يؤول إلى $+\infty$ على $3>0$ تعطي $+\infty$.`), 'indeterminate')
          ],
          answer: 1,
          explanation: L(R`$n^2-n\to+\infty$, $n-n^2\to-\infty$, $(n+1)-n\to 1$ : toutes de la forme $\infty-\infty$, avec des résultats différents. La forme seule ne décide pas.`, R`$n^2-n\to+\infty$, $n-n^2\to-\infty$, $(n+1)-n\to 1$: all of the form $\infty-\infty$, with different results. The form alone decides nothing.`, R`$n^2-n\to+\infty$ و$n-n^2\to-\infty$ و$(n+1)-n\to 1$: كلها من الشكل $\infty-\infty$ بنتائج مختلفة. الشكل وحده لا يحسم.`)
        },
        {
          id: 'c8-u2', difficulty: 2,
          skill: L('Croissances comparées', 'Compared growth', 'التزايد المقارن'),
          stem: L(R`Que vaut $\lim\limits_{n\to+\infty}\dfrac{n^3}{2^n}$ ?`, R`What is $\lim\limits_{n\to+\infty}\dfrac{n^3}{2^n}$?`, R`ما قيمة $\lim\limits_{n\to+\infty}\dfrac{n^3}{2^n}$؟`),
          options: [
            ok(same('$0$')),
            no(same(R`$+\infty$`), L(R`$n^3$ grandit vite, mais $2^n$ grandit plus vite : $\frac{n^p}{a^n}\to 0$ pour $a>1$.`, R`$n^3$ grows fast, but $2^n$ grows faster: $\frac{n^p}{a^n}\to 0$ for $a>1$.`, R`$n^3$ يكبر بسرعة، لكن $2^n$ يكبر أسرع: $\frac{n^p}{a^n}\to 0$ من أجل $a>1$.`), 'compared-growth'),
            no(same('$1$'), L(R`$\frac{\infty}{\infty}$ n’est pas égal à $1$ : c’est une forme indéterminée.`, R`$\frac{\infty}{\infty}$ is not $1$: it is an indeterminate form.`, R`$\frac{\infty}{\infty}$ لا يساوي $1$: إنه شكل غير محدد.`), 'indeterminate'),
            no(L('Pas de limite : forme indéterminée.', 'No limit: indeterminate form.', 'ليست لها نهاية: شكل غير محدد.'), L(R`Une forme indéterminée n’est pas une conclusion. Le résultat de croissances comparées lève l’indétermination.`, R`An indeterminate form is not a conclusion. The compared-growth result settles it.`, R`الشكل غير المحدد ليس خلاصة. نتيجة التزايد المقارن ترفع عدم التحديد.`), 'indeterminate')
          ],
          answer: 0,
          explanation: L(R`C’est la forme $\frac{\infty}{\infty}$, levée par les croissances comparées : $\dfrac{n^p}{a^n}\to 0$ avec $p=3$, $a=2>1$.`, R`This is the $\frac{\infty}{\infty}$ form, settled by compared growth: $\dfrac{n^p}{a^n}\to 0$ with $p=3$, $a=2>1$.`, R`إنه الشكل $\frac{\infty}{\infty}$ الذي يرفعه التزايد المقارن: $\dfrac{n^p}{a^n}\to 0$ مع $p=3$ و$a=2>1$.`)
        },
        {
          id: 'c8-u3', difficulty: 2,
          skill: L('Borné fois limite nulle', 'Bounded times zero limit', 'محدودة مضروبة في نهاية منعدمة'),
          stem: L(R`$u_n\to 0$ et $v_n=(-1)^n$. Que peut-on dire de $u_nv_n$ ?`, R`$u_n\to 0$ and $v_n=(-1)^n$. What can be said about $u_nv_n$?`, R`$u_n\to 0$ و$v_n=(-1)^n$. ماذا يمكن أن نقول عن $u_nv_n$؟`),
          options: [
            ok(L(R`$u_nv_n\to 0$.`, R`$u_nv_n\to 0$.`, R`$u_nv_n\to 0$.`)),
            no(L(R`Pas de limite, car $(v_n)$ n’en a pas.`, R`No limit, since $(v_n)$ has none.`, R`ليست لها نهاية لأن $(v_n)$ ليست لها نهاية.`), L(R`La règle du produit ne s’applique pas ici, mais une autre oui : borné $\times$ (tend vers $0$) $\to 0$.`, R`The product rule doesn’t apply here, but another one does: bounded $\times$ (tends to $0$) $\to 0$.`, R`قاعدة الجداء لا تطبق هنا، لكن قاعدة أخرى تطبق: محدودة $\times$ (تؤول إلى $0$) $\to 0$.`), 'limit-laws'),
            no(L(R`Elle alterne entre deux valeurs.`, R`It alternates between two values.`, R`تتناوب بين قيمتين.`), L(R`Le signe alterne, mais $|u_nv_n|=|u_n|\to 0$ : les valeurs se rapprochent de $0$.`, R`The sign alternates, but $|u_nv_n|=|u_n|\to 0$: the values close in on $0$.`, R`الإشارة تتناوب، لكن $|u_nv_n|=|u_n|\to 0$: القيم تقترب من $0$.`), 'sign-power'),
            no(L(R`C’est la forme indéterminée $0\times\infty$.`, R`It is the indeterminate form $0\times\infty$.`, R`إنه الشكل غير المحدد $0\times\infty$.`), L(R`$(v_n)$ ne tend pas vers l’infini : $|v_n|=1$.`, R`$(v_n)$ doesn’t tend to infinity: $|v_n|=1$.`, R`$(v_n)$ لا تؤول إلى ما لا نهاية: $|v_n|=1$.`), 'indeterminate')
          ],
          answer: 0,
          explanation: L(R`$|u_nv_n|=|u_n|$, et $-|u_n|\le u_nv_n\le|u_n|$ avec $|u_n|\to 0$ : par encadrement, $u_nv_n\to 0$.`, R`$|u_nv_n|=|u_n|$, and $-|u_n|\le u_nv_n\le|u_n|$ with $|u_n|\to 0$: by squeezing, $u_nv_n\to 0$.`, R`$|u_nv_n|=|u_n|$ و$-|u_n|\le u_nv_n\le|u_n|$ مع $|u_n|\to 0$: بالتأطير $u_nv_n\to 0$.`)
        }
      ],
      apply: [
        {
          id: 'c8-a1', difficulty: 2,
          skill: L('Factoriser par le terme dominant', 'Factoring out the dominant term', 'التعميل بالحد المهيمن'),
          stem: L(R`Calculer $\lim\limits_{n\to+\infty}\dfrac{3n^2-5n+1}{2n^2+7}$.`, R`Compute $\lim\limits_{n\to+\infty}\dfrac{3n^2-5n+1}{2n^2+7}$.`, R`احسب $\lim\limits_{n\to+\infty}\dfrac{3n^2-5n+1}{2n^2+7}$.`),
          options: [
            ok(same(R`$\dfrac{3}{2}$`)),
            no(same('$1$'), L(R`$\frac{\infty}{\infty}$ ne vaut pas $1$ : il faut comparer les termes dominants $3n^2$ et $2n^2$.`, R`$\frac{\infty}{\infty}$ is not $1$: compare the dominant terms $3n^2$ and $2n^2$.`, R`$\frac{\infty}{\infty}$ لا يساوي $1$: يجب مقارنة الحدين المهيمنين $3n^2$ و$2n^2$.`), 'indeterminate'),
            no(same(R`$\dfrac{1}{7}$`), L(R`C’est la valeur en $n=0$, pas la limite en $+\infty$.`, R`That is the value at $n=0$, not the limit at $+\infty$.`, R`هذه هي القيمة عند $n=0$ وليست النهاية عند $+\infty$.`), 'algebra'),
            no(same(R`$+\infty$`), L(R`Le numérateur tend vers $+\infty$, mais le dénominateur aussi, au même rythme $n^2$.`, R`The numerator tends to $+\infty$, but so does the denominator, at the same rate $n^2$.`, R`البسط يؤول إلى $+\infty$، لكن المقام أيضا وبنفس الوتيرة $n^2$.`), 'indeterminate')
          ],
          answer: 0,
          explanation: L(R`$\dfrac{3n^2-5n+1}{2n^2+7}=\dfrac{n^2\left(3-\frac{5}{n}+\frac{1}{n^2}\right)}{n^2\left(2+\frac{7}{n^2}\right)}\to\dfrac{3}{2}$.`, R`$\dfrac{3n^2-5n+1}{2n^2+7}=\dfrac{n^2\left(3-\frac{5}{n}+\frac{1}{n^2}\right)}{n^2\left(2+\frac{7}{n^2}\right)}\to\dfrac{3}{2}$.`, R`$\dfrac{3n^2-5n+1}{2n^2+7}=\dfrac{n^2\left(3-\frac{5}{n}+\frac{1}{n^2}\right)}{n^2\left(2+\frac{7}{n^2}\right)}\to\dfrac{3}{2}$.`)
        },
        {
          id: 'c8-a2', difficulty: 2,
          skill: L('Utiliser le conjugué', 'Using the conjugate', 'استعمال المرافق'),
          stem: L(R`Calculer $\lim\limits_{n\to+\infty}\left(\sqrt{n+1}-\sqrt{n}\right)$.`, R`Compute $\lim\limits_{n\to+\infty}\left(\sqrt{n+1}-\sqrt{n}\right)$.`, R`احسب $\lim\limits_{n\to+\infty}\left(\sqrt{n+1}-\sqrt{n}\right)$.`),
          options: [
            ok(same('$0$')),
            no(same('$1$'), L(R`$\sqrt{n+1}-\sqrt{n}\ne\sqrt{1}$ : la racine ne se distribue pas sur une différence.`, R`$\sqrt{n+1}-\sqrt{n}\ne\sqrt{1}$: the square root doesn’t distribute over a difference.`, R`$\sqrt{n+1}-\sqrt{n}\ne\sqrt{1}$: الجذر لا يتوزع على الفرق.`), 'algebra'),
            no(same(R`$+\infty$`), L(R`Les deux racines tendent vers $+\infty$, mais leur écart devient minuscule.`, R`Both roots tend to $+\infty$, but their gap becomes tiny.`, R`الجذران يؤولان إلى $+\infty$ لكن الفرق بينهما يصبح ضئيلا.`), 'indeterminate'),
            no(L(R`Pas de limite : c’est $\infty-\infty$.`, R`No limit: it is $\infty-\infty$.`, R`ليست لها نهاية: إنه $\infty-\infty$.`), L(R`$\infty-\infty$ signale qu’il faut transformer l’expression (ici par le conjugué), pas qu’il n’y a pas de limite.`, R`$\infty-\infty$ says the expression must be transformed (here with the conjugate), not that there is no limit.`, R`$\infty-\infty$ يدل على ضرورة تحويل التعبير (هنا بالمرافق) وليس على انعدام النهاية.`), 'indeterminate')
          ],
          answer: 0,
          explanation: L(R`$\sqrt{n+1}-\sqrt{n}=\dfrac{(n+1)-n}{\sqrt{n+1}+\sqrt{n}}=\dfrac{1}{\sqrt{n+1}+\sqrt{n}}\to 0$, car le dénominateur tend vers $+\infty$.`, R`$\sqrt{n+1}-\sqrt{n}=\dfrac{(n+1)-n}{\sqrt{n+1}+\sqrt{n}}=\dfrac{1}{\sqrt{n+1}+\sqrt{n}}\to 0$, since the denominator tends to $+\infty$.`, R`$\sqrt{n+1}-\sqrt{n}=\dfrac{(n+1)-n}{\sqrt{n+1}+\sqrt{n}}=\dfrac{1}{\sqrt{n+1}+\sqrt{n}}\to 0$ لأن المقام يؤول إلى $+\infty$.`)
        }
      ],
      mastery: [
        {
          id: 'c8-m1', difficulty: 3,
          skill: L('Terme dominant exponentiel', 'Exponential dominant term', 'حد مهيمن أسي'),
          stem: L(R`Calculer $\lim\limits_{n\to+\infty}\dfrac{2^n+3^n}{3^n+1}$.`, R`Compute $\lim\limits_{n\to+\infty}\dfrac{2^n+3^n}{3^n+1}$.`, R`احسب $\lim\limits_{n\to+\infty}\dfrac{2^n+3^n}{3^n+1}$.`),
          options: [
            ok(same('$1$')),
            no(same(R`$\dfrac{5}{3}$`), L(R`$2^n+3^n\ne 5^n$ et on ne simplifie pas les bases : on factorise par $3^n$.`, R`$2^n+3^n\ne 5^n$, and bases don’t simplify like that: factor out $3^n$.`, R`$2^n+3^n\ne 5^n$ والأسس لا تختزل هكذا: نعمل بـ $3^n$.`), 'algebra'),
            no(same(R`$+\infty$`), L(R`Le numérateur et le dénominateur grandissent tous deux comme $3^n$.`, R`Numerator and denominator both grow like $3^n$.`, R`البسط والمقام يكبران معا مثل $3^n$.`), 'indeterminate'),
            no(same('$0$'), L(R`$\left(\frac{2}{3}\right)^n\to 0$, mais il reste le $1$ venu de $\frac{3^n}{3^n}$.`, R`$\left(\frac{2}{3}\right)^n\to 0$, but the $1$ from $\frac{3^n}{3^n}$ remains.`, R`$\left(\frac{2}{3}\right)^n\to 0$، لكن يبقى الـ $1$ الآتي من $\frac{3^n}{3^n}$.`), 'power-limit')
          ],
          answer: 0,
          explanation: L(R`On divise par $3^n$ : $\dfrac{\left(\frac{2}{3}\right)^n+1}{1+\left(\frac{1}{3}\right)^n}\to\dfrac{0+1}{1+0}=1$, car $\left|\frac{2}{3}\right|< 1$ et $\left|\frac{1}{3}\right|< 1$.`, R`Divide by $3^n$: $\dfrac{\left(\frac{2}{3}\right)^n+1}{1+\left(\frac{1}{3}\right)^n}\to\dfrac{0+1}{1+0}=1$, since $\left|\frac{2}{3}\right|< 1$ and $\left|\frac{1}{3}\right|< 1$.`, R`نقسم على $3^n$: $\dfrac{\left(\frac{2}{3}\right)^n+1}{1+\left(\frac{1}{3}\right)^n}\to\dfrac{0+1}{1+0}=1$ لأن $\left|\frac{2}{3}\right|< 1$ و$\left|\frac{1}{3}\right|< 1$.`)
        },
        {
          id: 'c8-m2', difficulty: 3,
          skill: L(String.raw`Lever une forme $0\times\infty$`, String.raw`Resolving a $0\times\infty$ form`, String.raw`رفع شكل $0\times\infty$`),
          stem: L(R`Calculer $\lim\limits_{n\to+\infty} n\left(\sqrt{1+\frac{1}{n}}-1\right)$.`, R`Compute $\lim\limits_{n\to+\infty} n\left(\sqrt{1+\frac{1}{n}}-1\right)$.`, R`احسب $\lim\limits_{n\to+\infty} n\left(\sqrt{1+\frac{1}{n}}-1\right)$.`),
          options: [
            ok(same(R`$\dfrac{1}{2}$`)),
            no(same('$0$'), L(R`$0\times\infty$ n’est pas $0$ : c’est une forme indéterminée.`, R`$0\times\infty$ is not $0$: it is an indeterminate form.`, R`$0\times\infty$ ليس $0$: إنه شكل غير محدد.`), 'indeterminate'),
            no(same(R`$+\infty$`), L(R`Le facteur $n$ grandit, mais la parenthèse diminue à la même vitesse.`, R`The factor $n$ grows, but the bracket shrinks at the same speed.`, R`العامل $n$ يكبر، لكن القوس يصغر بنفس السرعة.`), 'indeterminate'),
            no(same('$1$'), L(R`Après le conjugué, le dénominateur est $\sqrt{1+\frac{1}{n}}+1\to 2$, pas $1$.`, R`After the conjugate, the denominator is $\sqrt{1+\frac{1}{n}}+1\to 2$, not $1$.`, R`بعد المرافق يصبح المقام $\sqrt{1+\frac{1}{n}}+1\to 2$ وليس $1$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$n\left(\sqrt{1+\frac{1}{n}}-1\right)=n\cdot\dfrac{\frac{1}{n}}{\sqrt{1+\frac{1}{n}}+1}=\dfrac{1}{\sqrt{1+\frac{1}{n}}+1}\to\dfrac{1}{2}$.`, R`$n\left(\sqrt{1+\frac{1}{n}}-1\right)=n\cdot\dfrac{\frac{1}{n}}{\sqrt{1+\frac{1}{n}}+1}=\dfrac{1}{\sqrt{1+\frac{1}{n}}+1}\to\dfrac{1}{2}$.`, R`$n\left(\sqrt{1+\frac{1}{n}}-1\right)=n\cdot\dfrac{\frac{1}{n}}{\sqrt{1+\frac{1}{n}}+1}=\dfrac{1}{\sqrt{1+\frac{1}{n}}+1}\to\dfrac{1}{2}$.`)
        }
      ]
    }
  };

  /* ───────── c9 · Comparaison et gendarmes ───────── */
  S.concepts.c9 = {
    sci: L(
      R`<p><strong>Théorèmes de comparaison.</strong> Si, à partir d’un certain rang, $u_n\le v_n$ :</p>
<ul>
<li>$u_n\to+\infty\ \Rightarrow\ v_n\to+\infty$ (la plus petite pousse la plus grande vers le haut) ;</li>
<li>$v_n\to-\infty\ \Rightarrow\ u_n\to-\infty$ (la plus grande tire la plus petite vers le bas).</li>
</ul>
<p>Le sens compte : si $v_n\to+\infty$, on ne peut rien dire de $u_n$.</p>
<p><strong>Théorème des gendarmes.</strong> Si, à partir d’un certain rang, $u_n\le v_n\le w_n$, avec $u_n\to\ell$ et $w_n\to\ell$ (<em>même</em> limite), alors $v_n\to\ell$. Cas fréquent : si $|v_n-\ell|\le a_n$ avec $a_n\to 0$, alors $v_n\to\ell$.</p>
<p>Exemple : $-\dfrac{1}{n}\le\dfrac{\sin n}{n}\le\dfrac{1}{n}$, donc $\dfrac{\sin n}{n}\to 0$. Devant une expression difficile, chercher deux expressions simples qui l’encadrent est souvent plus efficace que de la transformer.</p>
<p><strong>Passage à la limite dans une inégalité.</strong> Si $u_n\le v_n$ à partir d’un certain rang et si les deux suites convergent, alors $\lim u_n\le\lim v_n$. Attention : une inégalité <em>stricte</em> devient <em>large</em> à la limite ($\frac{1}{n}>0$ mais $\lim\frac{1}{n}=0$).</p>`,
      R`<p><strong>Comparison theorems.</strong> If, from some rank on, $u_n\le v_n$:</p>
<ul>
<li>$u_n\to+\infty\ \Rightarrow\ v_n\to+\infty$ (the smaller one pushes the bigger one up);</li>
<li>$v_n\to-\infty\ \Rightarrow\ u_n\to-\infty$ (the bigger one drags the smaller one down).</li>
</ul>
<p>Direction matters: if $v_n\to+\infty$, nothing can be said about $u_n$.</p>
<p><strong>Squeeze theorem.</strong> If, from some rank on, $u_n\le v_n\le w_n$, with $u_n\to\ell$ and $w_n\to\ell$ (the <em>same</em> limit), then $v_n\to\ell$. Common case: if $|v_n-\ell|\le a_n$ with $a_n\to 0$, then $v_n\to\ell$.</p>
<p>Example: $-\dfrac{1}{n}\le\dfrac{\sin n}{n}\le\dfrac{1}{n}$, so $\dfrac{\sin n}{n}\to 0$. Faced with a hard expression, finding two simple ones that squeeze it is often more effective than transforming it.</p>
<p><strong>Taking limits in an inequality.</strong> If $u_n\le v_n$ from some rank on and both sequences converge, then $\lim u_n\le\lim v_n$. Careful: a <em>strict</em> inequality becomes <em>non-strict</em> in the limit ($\frac{1}{n}>0$ but $\lim\frac{1}{n}=0$).</p>`,
      R`<p><strong>مبرهنات المقارنة.</strong> إذا كان، ابتداء من رتبة معينة، $u_n\le v_n$:</p>
<ul>
<li>$u_n\to+\infty\ \Rightarrow\ v_n\to+\infty$ (الأصغر تدفع الأكبر نحو الأعلى)؛</li>
<li>$v_n\to-\infty\ \Rightarrow\ u_n\to-\infty$ (الأكبر تجر الأصغر نحو الأسفل).</li>
</ul>
<p>الاتجاه مهم: إذا كان $v_n\to+\infty$ فلا يمكن قول أي شيء عن $u_n$.</p>
<p><strong>مبرهنة الدركيين.</strong> إذا كان، ابتداء من رتبة معينة، $u_n\le v_n\le w_n$ مع $u_n\to\ell$ و$w_n\to\ell$ (<em>نفس</em> النهاية)، فإن $v_n\to\ell$. حالة متكررة: إذا كان $|v_n-\ell|\le a_n$ مع $a_n\to 0$ فإن $v_n\to\ell$.</p>
<p>مثال: $-\dfrac{1}{n}\le\dfrac{\sin n}{n}\le\dfrac{1}{n}$، إذن $\dfrac{\sin n}{n}\to 0$. أمام تعبير صعب، غالبا ما يكون البحث عن تعبيرين بسيطين يؤطرانه أنجع من تحويله.</p>
<p><strong>المرور إلى النهاية في متفاوتة.</strong> إذا كان $u_n\le v_n$ ابتداء من رتبة معينة وكانت المتتاليتان متقاربتين، فإن $\lim u_n\le\lim v_n$. انتبه: المتفاوتة <em>القطعية</em> تصبح <em>واسعة</em> عند النهاية ($\frac{1}{n}>0$ لكن $\lim\frac{1}{n}=0$).</p>`
    ),
    child: L(
      R`<p>Imagine un suspect qui marche entre deux gendarmes, un de chaque côté. Il peut zigzaguer comme il veut entre eux, mais il ne peut pas sortir.</p>
<p>Si les deux gendarmes arrivent au même poste de police, le suspect y arrive aussi : il n’a pas le choix. C’est le théorème des gendarmes.</p>
<p>Attention : si les deux gendarmes vont à deux postes différents, on ne sait pas où va le suspect.</p>
<p>Et la comparaison, c’est un ascenseur : si le plancher monte sans fin, tout ce qui est posé dessus monte aussi. Mais si c’est le plafond qui monte, ça ne force rien pour ce qui est en dessous.</p>`,
      R`<p>Picture a suspect walking between two police officers, one on each side. The suspect can zigzag between them but can’t get out.</p>
<p>If both officers arrive at the same police station, the suspect arrives there too: no choice. That is the squeeze theorem.</p>
<p>Careful: if the officers head to two different stations, you can’t tell where the suspect goes.</p>
<p>Comparison is like a lift: if the floor rises forever, everything standing on it rises too. But if it’s the ceiling that rises, that forces nothing on what’s below it.</p>`,
      R`<p>تخيل مشتبها به يمشي بين دركيين، واحد في كل جهة. يمكنه أن يتمايل بينهما كما يشاء لكنه لا يستطيع الخروج.</p>
<p>إذا وصل الدركيان إلى نفس المركز، يصل المشتبه به إليه أيضا: لا خيار له. هذه مبرهنة الدركيين.</p>
<p>انتبه: إذا ذهب الدركيان إلى مركزين مختلفين، فلا نعرف إلى أين يذهب المشتبه به.</p>
<p>والمقارنة تشبه المصعد: إذا ارتفعت الأرضية بلا حد، يرتفع كل ما فوقها. لكن إذا كان السقف هو الذي يرتفع، فذلك لا يفرض شيئا على ما تحته.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c9-u1', difficulty: 1,
          skill: L(String.raw`Comparaison vers $+\infty$`, String.raw`Comparison towards $+\infty$`, String.raw`المقارنة نحو $+\infty$`),
          stem: L(R`À partir d’un certain rang, $u_n\le v_n$, et $u_n\to+\infty$. Que peut-on conclure ?`, R`From some rank on, $u_n\le v_n$, and $u_n\to+\infty$. What can you conclude?`, R`ابتداء من رتبة معينة، $u_n\le v_n$ و$u_n\to+\infty$. ماذا نستنتج؟`),
          options: [
            ok(same(R`$v_n\to+\infty$`)),
            no(L(R`$(v_n)$ converge.`, R`$(v_n)$ converges.`, R`$(v_n)$ متقاربة.`), L(R`$(v_n)$ est au-dessus d’une suite qui dépasse tout réel : elle ne peut pas rester bornée.`, R`$(v_n)$ sits above a sequence that beats every real: it can’t stay bounded.`, R`$(v_n)$ فوق متتالية تتجاوز كل عدد حقيقي: لا يمكن أن تبقى محدودة.`), 'comparison-direction'),
            no(L(R`$v_n\to+\infty$ seulement si $(v_n)$ est croissante.`, R`$v_n\to+\infty$ only if $(v_n)$ is increasing.`, R`$v_n\to+\infty$ فقط إذا كانت $(v_n)$ تزايدية.`), L(R`Le théorème de comparaison ne demande aucune monotonie.`, R`The comparison theorem needs no monotonicity.`, R`مبرهنة المقارنة لا تتطلب أي رتابة.`), 'theorem-hypotheses'),
            no(L('On ne peut rien conclure.', 'Nothing can be concluded.', 'لا يمكن استنتاج أي شيء.'), L(R`C’est le bon sens du théorème : la suite la plus petite tend vers $+\infty$.`, R`This is the right direction for the theorem: the smaller sequence tends to $+\infty$.`, R`هذا هو الاتجاه الصحيح للمبرهنة: المتتالية الأصغر تؤول إلى $+\infty$.`), 'comparison-direction')
          ],
          answer: 0,
          explanation: L(R`Pour tout $A$, à partir d’un rang, $u_n\ge A$, donc $v_n\ge u_n\ge A$ : $v_n\to+\infty$.`, R`For every $A$, from some rank on, $u_n\ge A$, so $v_n\ge u_n\ge A$: $v_n\to+\infty$.`, R`لكل $A$، ابتداء من رتبة معينة، $u_n\ge A$ إذن $v_n\ge u_n\ge A$: $v_n\to+\infty$.`)
        },
        {
          id: 'c9-u2', difficulty: 2,
          skill: L('Sens de la comparaison', 'Direction of comparison', 'اتجاه المقارنة'),
          stem: L(R`À partir d’un certain rang, $u_n\le v_n$, et $v_n\to+\infty$. Que peut-on dire de $(u_n)$ ?`, R`From some rank on, $u_n\le v_n$, and $v_n\to+\infty$. What can be said about $(u_n)$?`, R`ابتداء من رتبة معينة، $u_n\le v_n$ و$v_n\to+\infty$. ماذا يمكن أن نقول عن $(u_n)$؟`),
          options: [
            ok(L('Rien en général.', 'Nothing in general.', 'لا شيء بصفة عامة.')),
            no(L(R`$u_n\to+\infty$`, R`$u_n\to+\infty$`, R`$u_n\to+\infty$`), L(R`$u_n=0\le n=v_n$ : $v_n\to+\infty$ mais $u_n$ reste à $0$.`, R`$u_n=0\le n=v_n$: $v_n\to+\infty$ but $u_n$ stays at $0$.`, R`$u_n=0\le n=v_n$: $v_n\to+\infty$ لكن $u_n$ يبقى $0$.`), 'comparison-direction'),
            no(L(R`$u_n\to-\infty$`, R`$u_n\to-\infty$`, R`$u_n\to-\infty$`), L(R`Contre-exemple : $u_n=n-1\le n$ tend vers $+\infty$.`, R`Counterexample: $u_n=n-1\le n$ tends to $+\infty$.`, R`مثال مضاد: $u_n=n-1\le n$ تؤول إلى $+\infty$.`), 'comparison-direction'),
            no(L(R`$(u_n)$ converge.`, R`$(u_n)$ converges.`, R`$(u_n)$ متقاربة.`), L(R`$u_n=n-1$ est sous $v_n=n$ et ne converge pas.`, R`$u_n=n-1$ lies below $v_n=n$ and doesn’t converge.`, R`$u_n=n-1$ تحت $v_n=n$ وليست متقاربة.`), 'comparison-direction')
          ],
          answer: 0,
          explanation: L(R`Un plafond qui monte ne force rien. Pour obtenir $u_n\to+\infty$, il faut une suite <em>en dessous</em> de $u_n$ qui tend vers $+\infty$.`, R`A rising ceiling forces nothing. To get $u_n\to+\infty$ you need a sequence <em>below</em> $u_n$ that tends to $+\infty$.`, R`السقف الذي يرتفع لا يفرض شيئا. للحصول على $u_n\to+\infty$ نحتاج متتالية <em>تحت</em> $u_n$ تؤول إلى $+\infty$.`)
        },
        {
          id: 'c9-u3', difficulty: 2,
          skill: L('Hypothèses des gendarmes', 'Squeeze hypotheses', 'شروط مبرهنة الدركيين'),
          stem: L(R`À partir d’un certain rang, $u_n\le v_n\le w_n$, avec $u_n\to 1$ et $w_n\to 3$. Que peut-on conclure ?`, R`From some rank on, $u_n\le v_n\le w_n$, with $u_n\to 1$ and $w_n\to 3$. What can you conclude?`, R`ابتداء من رتبة معينة، $u_n\le v_n\le w_n$ مع $u_n\to 1$ و$w_n\to 3$. ماذا نستنتج؟`),
          options: [
            no(L(R`$v_n\to 2$`, R`$v_n\to 2$`, R`$v_n\to 2$`), L(R`Les gendarmes ne donnent pas une « moyenne » : avec deux limites différentes, ils ne fixent rien.`, R`The squeeze gives no “average”: with two different limits it pins nothing down.`, R`مبرهنة الدركيين لا تعطي «معدلا»: مع نهايتين مختلفتين لا تحدد شيئا.`), 'squeeze-limits'),
            no(L(R`$(v_n)$ converge vers un réel de $[1,3]$.`, R`$(v_n)$ converges to a real in $[1,3]$.`, R`$(v_n)$ تتقارب نحو عدد من $[1,3]$.`), L(R`$v_n=2+\frac{1}{2}(-1)^n$ reste entre les gendarmes sans converger.`, R`$v_n=2+\frac{1}{2}(-1)^n$ stays between the bounds without converging.`, R`$v_n=2+\frac{1}{2}(-1)^n$ تبقى بين الحدين دون أن تتقارب.`), 'squeeze-limits'),
            ok(L(R`On ne peut pas conclure que $(v_n)$ converge.`, R`You can’t conclude that $(v_n)$ converges.`, R`لا يمكن استنتاج أن $(v_n)$ متقاربة.`)),
            no(L(R`$v_n\to 1$`, R`$v_n\to 1$`, R`$v_n\to 1$`), L(R`Rien ne privilégie le gendarme du bas : $v_n=3-\frac{1}{n}$ convient et tend vers $3$.`, R`Nothing favours the lower bound: $v_n=3-\frac{1}{n}$ fits and tends to $3$.`, R`لا شيء يفضل الحد الأسفل: $v_n=3-\frac{1}{n}$ يصلح ويؤول إلى $3$.`), 'squeeze-limits')
          ],
          answer: 2,
          explanation: L(R`Le théorème exige que les deux gendarmes aient la <em>même</em> limite. Ici on sait seulement que $(v_n)$ est bornée (à partir d’un rang).`, R`The theorem requires both bounds to have the <em>same</em> limit. Here we only know $(v_n)$ is bounded (from some rank on).`, R`المبرهنة تشترط أن يكون للحدين <em>نفس</em> النهاية. هنا نعرف فقط أن $(v_n)$ محدودة (ابتداء من رتبة).`)
        }
      ],
      apply: [
        {
          id: 'c9-a1', difficulty: 2,
          skill: L('Encadrer un terme oscillant', 'Squeezing an oscillating term', 'تأطير حد متذبذب'),
          stem: L(R`Calculer $\lim\limits_{n\to+\infty}\dfrac{n+\sin n}{n}$.`, R`Compute $\lim\limits_{n\to+\infty}\dfrac{n+\sin n}{n}$.`, R`احسب $\lim\limits_{n\to+\infty}\dfrac{n+\sin n}{n}$.`),
          options: [
            ok(same('$1$')),
            no(same('$0$'), L(R`$\frac{n}{n}=1$ : seul $\frac{\sin n}{n}$ tend vers $0$.`, R`$\frac{n}{n}=1$: only $\frac{\sin n}{n}$ tends to $0$.`, R`$\frac{n}{n}=1$: فقط $\frac{\sin n}{n}$ يؤول إلى $0$.`), 'algebra'),
            no(L(R`Pas de limite, car $\sin n$ n’en a pas.`, R`No limit, since $\sin n$ has none.`, R`ليست لها نهاية لأن $\sin n$ ليست لها نهاية.`), L(R`$\sin n$ est borné et divisé par $n\to+\infty$ : il s’écrase. On encadre au lieu d’appliquer les opérations.`, R`$\sin n$ is bounded and divided by $n\to+\infty$: it gets crushed. Squeeze instead of using the limit laws.`, R`$\sin n$ محدود ومقسوم على $n\to+\infty$: ينسحق. نؤطر بدل تطبيق العمليات.`), 'limit-laws'),
            no(same('$2$'), L(R`Remplacer $\sin n$ par $1$ donne un majorant, pas la limite.`, R`Replacing $\sin n$ with $1$ gives an upper bound, not the limit.`, R`تعويض $\sin n$ بـ $1$ يعطي مكبورا وليس النهاية.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$\dfrac{n-1}{n}\le\dfrac{n+\sin n}{n}\le\dfrac{n+1}{n}$ et les deux bornes tendent vers $1$ : par les gendarmes, la limite est $1$.`, R`$\dfrac{n-1}{n}\le\dfrac{n+\sin n}{n}\le\dfrac{n+1}{n}$ and both bounds tend to $1$: by squeezing, the limit is $1$.`, R`$\dfrac{n-1}{n}\le\dfrac{n+\sin n}{n}\le\dfrac{n+1}{n}$ والحدان يؤولان إلى $1$: بمبرهنة الدركيين النهاية هي $1$.`)
        },
        {
          id: 'c9-a2', difficulty: 2,
          skill: L('Encadrement d’un quotient', 'Squeezing a quotient', 'تأطير خارج'),
          stem: L(R`Calculer $\lim\limits_{n\to+\infty}\dfrac{2n+\cos n}{n+1}$.`, R`Compute $\lim\limits_{n\to+\infty}\dfrac{2n+\cos n}{n+1}$.`, R`احسب $\lim\limits_{n\to+\infty}\dfrac{2n+\cos n}{n+1}$.`),
          options: [
            ok(same('$2$')),
            no(same('$3$'), L(R`Remplacer $\cos n$ par $1$ ne change pas la limite : $\frac{2n+1}{n+1}\to 2$, pas $3$.`, R`Replacing $\cos n$ with $1$ doesn’t change the limit: $\frac{2n+1}{n+1}\to 2$, not $3$.`, R`تعويض $\cos n$ بـ $1$ لا يغير النهاية: $\frac{2n+1}{n+1}\to 2$ وليس $3$.`), 'algebra'),
            no(same('$1$'), L(R`Le coefficient dominant du numérateur est $2$, pas $1$.`, R`The leading coefficient of the numerator is $2$, not $1$.`, R`المعامل المهيمن في البسط هو $2$ وليس $1$.`), 'algebra'),
            no(L('Pas de limite.', 'No limit.', 'ليست لها نهاية.'), L(R`Le terme oscillant $\cos n$ est borné : il ne pèse rien face à $n$.`, R`The oscillating term $\cos n$ is bounded: it weighs nothing against $n$.`, R`الحد المتذبذب $\cos n$ محدود: لا وزن له أمام $n$.`), 'limit-laws')
          ],
          answer: 0,
          explanation: L(R`$-1\le\cos n\le 1$ donne $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$, et ces deux bornes tendent vers $2$.`, R`$-1\le\cos n\le 1$ gives $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$, and both bounds tend to $2$.`, R`$-1\le\cos n\le 1$ يعطي $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$، والحدان يؤولان إلى $2$.`)
        }
      ],
      mastery: [
        {
          id: 'c9-m1', difficulty: 3,
          skill: L('Encadrer une somme', 'Squeezing a sum', 'تأطير مجموع'),
          stem: L(R`$T_n=\displaystyle\sum_{k=1}^{n}\dfrac{n}{n^2+k}$ pour $n\ge 1$. Que vaut $\lim T_n$ ?`, R`$T_n=\displaystyle\sum_{k=1}^{n}\dfrac{n}{n^2+k}$ for $n\ge 1$. What is $\lim T_n$?`, R`$T_n=\displaystyle\sum_{k=1}^{n}\dfrac{n}{n^2+k}$ لكل $n\ge 1$. ما قيمة $\lim T_n$؟`),
          options: [
            ok(same('$1$')),
            no(same('$0$'), L(R`Chaque terme tend vers $0$, mais leur nombre, $n$, grandit aussi : on ne peut pas sommer les limites.`, R`Each term tends to $0$, but their number, $n$, grows too: you can’t add up the limits.`, R`كل حد يؤول إلى $0$، لكن عددها $n$ يكبر أيضا: لا يمكن جمع النهايات.`), 'sum-of-zeros'),
            no(same(R`$+\infty$`), L(R`Chaque terme vaut au plus $\frac{n}{n^2+1}$, donc $T_n\le\frac{n^2}{n^2+1}< 1$.`, R`Each term is at most $\frac{n}{n^2+1}$, so $T_n\le\frac{n^2}{n^2+1}< 1$.`, R`كل حد لا يتجاوز $\frac{n}{n^2+1}$، إذن $T_n\le\frac{n^2}{n^2+1}< 1$.`), 'algebra'),
            no(same(R`$\dfrac{1}{2}$`), L(R`Les deux bornes $\frac{n^2}{n^2+n}$ et $\frac{n^2}{n^2+1}$ tendent vers $1$, pas $\frac{1}{2}$.`, R`Both bounds $\frac{n^2}{n^2+n}$ and $\frac{n^2}{n^2+1}$ tend to $1$, not $\frac{1}{2}$.`, R`الحدان $\frac{n^2}{n^2+n}$ و$\frac{n^2}{n^2+1}$ يؤولان إلى $1$ وليس $\frac{1}{2}$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`Pour $1\le k\le n$ : $\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$. En sommant les $n$ termes : $\dfrac{n^2}{n^2+n}\le T_n\le\dfrac{n^2}{n^2+1}$. Les deux bornes tendent vers $1$.`, R`For $1\le k\le n$: $\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$. Summing the $n$ terms: $\dfrac{n^2}{n^2+n}\le T_n\le\dfrac{n^2}{n^2+1}$. Both bounds tend to $1$.`, R`من أجل $1\le k\le n$: $\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$. بجمع الحدود الـ $n$: $\dfrac{n^2}{n^2+n}\le T_n\le\dfrac{n^2}{n^2+1}$. والحدان يؤولان إلى $1$.`)
        },
        {
          id: 'c9-m2', difficulty: 3,
          skill: L('Inégalité stricte et limite', 'Strict inequality and limits', 'المتفاوتة القطعية والنهاية'),
          stem: L(R`$u_n< 2$ pour tout $n$, et $(u_n)$ converge vers $\ell$. Que peut-on affirmer ?`, R`$u_n< 2$ for every $n$, and $(u_n)$ converges to $\ell$. What can you state?`, R`$u_n< 2$ لكل $n$، و$(u_n)$ متقاربة نحو $\ell$. ماذا يمكن أن نؤكد؟`),
          options: [
            no(same(R`$\ell< 2$`), L(R`$u_n=2-\frac{1}{n}< 2$ et pourtant $\ell=2$ : l’inégalité stricte ne passe pas à la limite.`, R`$u_n=2-\frac{1}{n}< 2$ and yet $\ell=2$: the strict inequality doesn’t survive the limit.`, R`$u_n=2-\frac{1}{n}< 2$ ومع ذلك $\ell=2$: المتفاوتة القطعية لا تمر إلى النهاية.`), 'strict-limit'),
            ok(same(R`$\ell\le 2$`)),
            no(same(R`$\ell=2$`), L(R`$u_n=0$ vérifie $u_n< 2$ et tend vers $0$.`, R`$u_n=0$ satisfies $u_n< 2$ and tends to $0$.`, R`$u_n=0$ تحقق $u_n< 2$ وتؤول إلى $0$.`), 'bound-is-limit'),
            no(L('Rien du tout.', 'Nothing at all.', 'لا شيء.'), L(R`On peut toujours passer à la limite dans une inégalité large : $\ell\le 2$.`, R`You can always take limits in a non-strict inequality: $\ell\le 2$.`, R`يمكن دائما المرور إلى النهاية في متفاوتة واسعة: $\ell\le 2$.`), 'strict-limit')
          ],
          answer: 1,
          explanation: L(R`De $u_n< 2$ on déduit $u_n\le 2$, et le passage à la limite conserve les inégalités larges : $\ell\le 2$. Le cas $\ell=2$ reste possible.`, R`From $u_n< 2$ we get $u_n\le 2$, and limits preserve non-strict inequalities: $\ell\le 2$. The case $\ell=2$ remains possible.`, R`من $u_n< 2$ نستنتج $u_n\le 2$، والمرور إلى النهاية يحافظ على المتفاوتات الواسعة: $\ell\le 2$. وتبقى الحالة $\ell=2$ ممكنة.`)
        }
      ]
    }
  };
})(window.SUITES);
