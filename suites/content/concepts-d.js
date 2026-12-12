/* Concepts 10–11: monotone convergence, adjacent sequences.
   Pre-authored, checked by suites/tools/verify.js. Source: PDF sections 10 and 11. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  const same = (s) => L(s, s, s);
  S.concepts = S.concepts || {};

  /* ───────── c10 · Convergence monotone ───────── */
  S.concepts.c10 = {
    sci: L(
      R`<p><strong>Théorème de la convergence monotone.</strong></p>
<ul>
<li>Toute suite <strong>croissante et majorée</strong> est convergente.</li>
<li>Toute suite <strong>décroissante et minorée</strong> est convergente.</li>
</ul>
<p>Ce théorème prouve que la limite <em>existe</em>, sans donner sa valeur. Pour la trouver, il faut un autre argument (forme explicite, équation $\ell=f(\ell)$, encadrement…).</p>
<p><strong>Où est la limite ?</strong> Si $(u_n)$ est croissante et converge vers $\ell$, alors $u_n\le\ell$ pour tout $n$ ; et si $u_n\le M$ pour tout $n$, alors $\ell\le M$. Le majorant trouvé n’est donc pas forcément la limite : $1-\frac{1}{n}\le 5$, mais la limite est $1$.</p>
<p><strong>Si la borne manque.</strong> Une suite croissante non majorée tend vers $+\infty$ ; une suite décroissante non minorée tend vers $-\infty$. Une suite monotone a donc toujours une limite, finie ou infinie.</p>
<p>Méthode type : (1) prouver la monotonie ; (2) prouver la borne du bon côté (majorant si croissante, minorant si décroissante) ; (3) conclure à la convergence ; (4) seulement ensuite, chercher la valeur de $\ell$.</p>`,
      R`<p><strong>Monotone convergence theorem.</strong></p>
<ul>
<li>Every <strong>increasing sequence that is bounded above</strong> converges.</li>
<li>Every <strong>decreasing sequence that is bounded below</strong> converges.</li>
</ul>
<p>The theorem proves the limit <em>exists</em> without giving its value. To find it you need another argument (explicit form, the equation $\ell=f(\ell)$, squeezing…).</p>
<p><strong>Where is the limit?</strong> If $(u_n)$ increases and converges to $\ell$, then $u_n\le\ell$ for every $n$; and if $u_n\le M$ for every $n$, then $\ell\le M$. So the upper bound you found isn’t necessarily the limit: $1-\frac{1}{n}\le 5$, but the limit is $1$.</p>
<p><strong>If the bound is missing.</strong> An increasing sequence that is not bounded above tends to $+\infty$; a decreasing one not bounded below tends to $-\infty$. So a monotone sequence always has a limit, finite or infinite.</p>
<p>Standard method: (1) prove monotonicity; (2) prove the bound on the right side (upper bound if increasing, lower bound if decreasing); (3) conclude convergence; (4) only then look for the value of $\ell$.</p>`,
      R`<p><strong>مبرهنة تقارب المتتاليات الرتيبة.</strong></p>
<ul>
<li>كل متتالية <strong>تزايدية ومكبورة</strong> متقاربة.</li>
<li>كل متتالية <strong>تناقصية ومصغورة</strong> متقاربة.</li>
</ul>
<p>هذه المبرهنة تثبت <em>وجود</em> النهاية دون أن تعطي قيمتها. لإيجادها نحتاج إلى حجة أخرى (صيغة صريحة، المعادلة $\ell=f(\ell)$، تأطير…).</p>
<p><strong>أين توجد النهاية؟</strong> إذا كانت $(u_n)$ تزايدية ومتقاربة نحو $\ell$ فإن $u_n\le\ell$ لكل $n$؛ وإذا كان $u_n\le M$ لكل $n$ فإن $\ell\le M$. إذن المكبور الذي وجدناه ليس بالضرورة هو النهاية: $1-\frac{1}{n}\le 5$ لكن النهاية هي $1$.</p>
<p><strong>إذا غاب الحد.</strong> كل متتالية تزايدية وغير مكبورة تؤول إلى $+\infty$؛ وكل متتالية تناقصية وغير مصغورة تؤول إلى $-\infty$. إذن للمتتالية الرتيبة نهاية دائما، منتهية أو غير منتهية.</p>
<p>الطريقة النموذجية: (1) البرهان على الرتابة؛ (2) البرهان على الحد من الجهة الصحيحة (مكبور إذا كانت تزايدية، مصغور إذا كانت تناقصية)؛ (3) استنتاج التقارب؛ (4) بعد ذلك فقط، البحث عن قيمة $\ell$.</p>`
    ),
    child: L(
      R`<p>Imagine quelqu’un qui monte un escalier, marche après marche, sans jamais redescendre. Au-dessus de sa tête, il y a un plafond qu’il ne peut pas traverser.</p>
<p>Il ne peut pas monter éternellement de grandes marches : le plafond l’en empêche. Ses pas deviennent donc de plus en plus petits, et il se rapproche d’une certaine hauteur. Ça, c’est « croissante et majorée, donc convergente ».</p>
<p>Attention : la hauteur qu’il atteint n’est pas forcément celle du plafond. Il peut s’arrêter bien en dessous. Le théorème dit seulement qu’il se rapproche d’<em>une</em> hauteur.</p>
<p>Sans plafond, celui qui monte toujours finit par monter aussi haut qu’on veut.</p>`,
      R`<p>Picture someone climbing stairs, step after step, never going back down. Above their head there is a ceiling they can’t pass through.</p>
<p>They can’t keep taking big steps forever: the ceiling stops them. So the steps get smaller and smaller, and they close in on a certain height. That is “increasing and bounded above, so convergent”.</p>
<p>Careful: the height they reach isn’t necessarily the ceiling’s. They may stop well below it. The theorem only says they close in on <em>some</em> height.</p>
<p>With no ceiling, someone who always climbs ends up as high as you like.</p>`,
      R`<p>تخيل شخصا يصعد درجا، درجة بعد درجة، دون أن ينزل أبدا. وفوق رأسه سقف لا يستطيع اختراقه.</p>
<p>لا يمكنه الاستمرار في خطوات كبيرة إلى الأبد: السقف يمنعه. فتصغر خطواته شيئا فشيئا ويقترب من ارتفاع معين. هذا هو «تزايدية ومكبورة إذن متقاربة».</p>
<p>انتبه: الارتفاع الذي يقترب منه ليس بالضرورة ارتفاع السقف. قد يتوقف تحته بكثير. المبرهنة تقول فقط إنه يقترب من ارتفاع <em>ما</em>.</p>
<p>وبدون سقف، من يصعد دائما يصل إلى أي ارتفاع نريده.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c10-u1', difficulty: 1,
          skill: L('Énoncé du théorème', 'Statement of the theorem', 'نص المبرهنة'),
          stem: L(R`$(u_n)$ est croissante et majorée par $5$. Que peut-on conclure ?`, R`$(u_n)$ is increasing and bounded above by $5$. What can you conclude?`, R`$(u_n)$ تزايدية ومكبورة بـ $5$. ماذا نستنتج؟`),
          options: [
            no(L(R`$(u_n)$ converge vers $5$.`, R`$(u_n)$ converges to $5$.`, R`$(u_n)$ تتقارب نحو $5$.`), L(R`$1-\frac{1}{n}$ est croissante, majorée par $5$, et tend vers $1$.`, R`$1-\frac{1}{n}$ increases, is bounded by $5$, and tends to $1$.`, R`$1-\frac{1}{n}$ تزايدية ومكبورة بـ $5$ وتؤول إلى $1$.`), 'bound-is-limit'),
            ok(L(R`$(u_n)$ converge vers un réel $\ell\le 5$.`, R`$(u_n)$ converges to a real $\ell\le 5$.`, R`$(u_n)$ تتقارب نحو عدد حقيقي $\ell\le 5$.`)),
            no(L(R`$(u_n)$ tend vers $+\infty$.`, R`$(u_n)$ tends to $+\infty$.`, R`$(u_n)$ تؤول إلى $+\infty$.`), L(R`Elle reste sous $5$ : elle ne peut pas dépasser tout réel.`, R`It stays below $5$: it can’t exceed every real.`, R`تبقى تحت $5$: لا يمكن أن تتجاوز كل عدد حقيقي.`), 'infinite-limit'),
            no(L(R`Elle peut ne pas converger.`, R`It may fail to converge.`, R`قد لا تتقارب.`), L(R`Croissante <em>et</em> majorée : c’est exactement l’hypothèse du théorème, la convergence est garantie.`, R`Increasing <em>and</em> bounded above: exactly the theorem’s hypothesis, so convergence is guaranteed.`, R`تزايدية <em>و</em>مكبورة: هذا بالضبط شرط المبرهنة، فالتقارب مضمون.`), 'theorem-hypotheses')
          ],
          answer: 1,
          explanation: L(R`Le théorème donne l’existence d’une limite $\ell$, et le passage à la limite dans $u_n\le 5$ donne $\ell\le 5$. La valeur exacte reste à trouver.`, R`The theorem gives a limit $\ell$, and taking limits in $u_n\le 5$ gives $\ell\le 5$. The exact value is still to be found.`, R`المبرهنة تعطي وجود نهاية $\ell$، والمرور إلى النهاية في $u_n\le 5$ يعطي $\ell\le 5$. وتبقى القيمة الدقيقة مجهولة.`)
        },
        {
          id: 'c10-u2', difficulty: 1,
          skill: L('Suite monotone non bornée', 'Monotone, unbounded sequence', 'متتالية رتيبة غير محدودة'),
          stem: L(R`$(u_n)$ est croissante et n’est pas majorée. Que peut-on dire ?`, R`$(u_n)$ is increasing and not bounded above. What can be said?`, R`$(u_n)$ تزايدية وغير مكبورة. ماذا يمكن أن نقول؟`),
          options: [
            ok(L(R`$u_n\to+\infty$`, R`$u_n\to+\infty$`, R`$u_n\to+\infty$`)),
            no(L(R`Elle peut osciller sans limite.`, R`It may oscillate with no limit.`, R`قد تتذبذب دون نهاية.`), L(R`Une suite croissante ne redescend jamais : elle ne peut pas osciller.`, R`An increasing sequence never comes down: it can’t oscillate.`, R`المتتالية التزايدية لا تنزل أبدا: لا يمكن أن تتذبذب.`), 'monotone-bound'),
            no(L('Elle converge.', 'It converges.', 'هي متقاربة.'), L(R`Sans majorant, rien ne l’arrête : elle dépasse tout réel.`, R`With no upper bound nothing stops it: it exceeds every real.`, R`بدون مكبور لا شيء يوقفها: تتجاوز كل عدد حقيقي.`), 'theorem-hypotheses'),
            no(L('On ne peut rien dire.', 'Nothing can be said.', 'لا يمكن قول أي شيء.'), L(R`Si $A$ n’est pas un majorant, un terme $u_N$ dépasse $A$ ; par croissance, tous les suivants aussi.`, R`If $A$ isn’t an upper bound, some $u_N$ exceeds $A$; since the sequence increases, so do all later terms.`, R`إذا لم يكن $A$ مكبورا، فإن حدا $u_N$ يتجاوز $A$؛ وبالتزايد تتجاوزه كل الحدود الموالية.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`Pour tout $A$, il existe $N$ avec $u_N>A$ (pas de majorant) ; pour $n\ge N$, $u_n\ge u_N>A$. C’est la définition de $u_n\to+\infty$.`, R`For every $A$ there is $N$ with $u_N>A$ (no upper bound); for $n\ge N$, $u_n\ge u_N>A$. That is the definition of $u_n\to+\infty$.`, R`لكل $A$ يوجد $N$ بحيث $u_N>A$ (لا مكبور)؛ ومن أجل $n\ge N$، $u_n\ge u_N>A$. هذا هو تعريف $u_n\to+\infty$.`)
        },
        {
          id: 'c10-u3', difficulty: 2,
          skill: L('Le bon côté de la borne', 'The right side of the bound', 'الجهة الصحيحة للحد'),
          stem: L(R`$(u_n)$ est décroissante. Que faut-il prouver en plus pour appliquer le théorème de la convergence monotone ?`, R`$(u_n)$ is decreasing. What else must you prove to use the monotone convergence theorem?`, R`$(u_n)$ تناقصية. ماذا يجب أن نبرهن أيضا لتطبيق مبرهنة تقارب المتتاليات الرتيبة؟`),
          options: [
            ok(L('Qu’elle est minorée.', 'That it is bounded below.', 'أنها مصغورة.')),
            no(L('Qu’elle est majorée.', 'That it is bounded above.', 'أنها مكبورة.'), L(R`Une suite décroissante est déjà majorée par son premier terme ; ce qui manque, c’est un plancher.`, R`A decreasing sequence is already bounded above by its first term; what’s missing is a floor.`, R`المتتالية التناقصية مكبورة أصلا بحدها الأول؛ ما ينقص هو الأرضية.`), 'theorem-hypotheses'),
            no(L(R`Qu’elle est positive à partir du rang $1$.`, R`That it is positive from rank $1$ on.`, R`أنها موجبة ابتداء من الرتبة $1$.`), L(R`« Positive » est un minorant particulier ($0$) : ça suffit, mais ce n’est pas la seule possibilité. Le théorème demande un minorant, quel qu’il soit.`, R`“Positive” is one particular lower bound ($0$): it works, but it isn’t required. The theorem asks for some lower bound, whatever it is.`, R`«موجبة» مصغور خاص ($0$): يكفي، لكنه ليس الوحيد. المبرهنة تطلب مصغورا أيا كان.`), 'theorem-hypotheses'),
            no(L(R`Que $u_n\to 0$.`, R`That $u_n\to 0$.`, R`أن $u_n\to 0$.`), L(R`C’est la conclusion qu’on cherche (et la limite n’est pas forcément $0$), pas une hypothèse.`, R`That is the conclusion you are after (and the limit isn’t necessarily $0$), not a hypothesis.`, R`هذه هي الخلاصة التي نبحث عنها (والنهاية ليست بالضرورة $0$) وليست شرطا.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`Décroissante <em>et minorée</em> $\Rightarrow$ convergente. On cherche la borne du côté où la suite se dirige.`, R`Decreasing <em>and bounded below</em> $\Rightarrow$ convergent. Look for the bound on the side the sequence is heading towards.`, R`تناقصية <em>ومصغورة</em> $\Rightarrow$ متقاربة. نبحث عن الحد في الجهة التي تتجه إليها المتتالية.`)
        }
      ],
      apply: [
        {
          id: 'c10-a1', difficulty: 3,
          skill: L('Majorer une somme', 'Bounding a sum above', 'تكبير مجموع'),
          stem: L(R`$u_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}$ pour $n\ge 1$ est croissante. En utilisant $\dfrac{1}{k^2}\le\dfrac{1}{k-1}-\dfrac{1}{k}$ pour $k\ge 2$, quelle majoration obtient-on ?`, R`$u_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}$ for $n\ge 1$ is increasing. Using $\dfrac{1}{k^2}\le\dfrac{1}{k-1}-\dfrac{1}{k}$ for $k\ge 2$, which upper bound do you get?`, R`$u_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}$ لكل $n\ge 1$ متتالية تزايدية. باستعمال $\dfrac{1}{k^2}\le\dfrac{1}{k-1}-\dfrac{1}{k}$ من أجل $k\ge 2$، أي تكبير نحصل عليه؟`),
          options: [
            ok(same(R`$u_n\le 2-\dfrac{1}{n}$`)),
            no(same(R`$u_n\le n$`), L(R`C’est vrai, mais la borne dépend de $n$ : elle ne prouve pas que la suite est majorée.`, R`True, but the bound depends on $n$: it doesn’t prove the sequence is bounded above.`, R`صحيح، لكن الحد يتعلق بـ $n$: لا يثبت أن المتتالية مكبورة.`), 'bound-depends-n'),
            no(same(R`$u_n\le 1$`), L(R`$u_2=1+\frac{1}{4}=\frac{5}{4}>1$ : c’est faux.`, R`$u_2=1+\frac{1}{4}=\frac{5}{4}>1$: false.`, R`$u_2=1+\frac{1}{4}=\frac{5}{4}>1$: خطأ.`), 'algebra'),
            no(same(R`$u_n\le 1+\dfrac{1}{n}$`), L(R`$u_3=\frac{49}{36}\approx 1{,}361>1+\frac{1}{3}$ : c’est faux. On a oublié le $1$ du premier terme dans la somme télescopique.`, R`$u_3=\frac{49}{36}\approx 1.361>1+\frac{1}{3}$: false. The $1$ from the first term was dropped in the telescoping sum.`, R`$u_3=\frac{49}{36}\approx 1{,}361>1+\frac{1}{3}$: خطأ. تم نسيان الـ $1$ الآتي من الحد الأول في المجموع المتداخل.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$u_n\le 1+\displaystyle\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac{1}{k}\right)=1+1-\frac{1}{n}=2-\frac{1}{n}< 2$. Croissante et majorée par $2$ : $(u_n)$ converge.`, R`$u_n\le 1+\displaystyle\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac{1}{k}\right)=1+1-\frac{1}{n}=2-\frac{1}{n}< 2$. Increasing and bounded by $2$: $(u_n)$ converges.`, R`$u_n\le 1+\displaystyle\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac{1}{k}\right)=1+1-\frac{1}{n}=2-\frac{1}{n}< 2$. تزايدية ومكبورة بـ $2$: $(u_n)$ متقاربة.`)
        },
        {
          id: 'c10-a2', difficulty: 2,
          skill: L('Trouver la valeur de la limite', 'Finding the value of the limit', 'إيجاد قيمة النهاية'),
          stem: L(R`$u_0=0$, $u_{n+1}=\sqrt{u_n+2}$. On sait que $(u_n)$ est croissante et que $0\le u_n\le 2$. Quelle est sa limite ?`, R`$u_0=0$, $u_{n+1}=\sqrt{u_n+2}$. We know $(u_n)$ is increasing and $0\le u_n\le 2$. What is its limit?`, R`$u_0=0$ و$u_{n+1}=\sqrt{u_n+2}$. نعلم أن $(u_n)$ تزايدية وأن $0\le u_n\le 2$. ما هي نهايتها؟`),
          options: [
            ok(same('$2$')),
            no(same('$-1$'), L(R`$-1$ vérifie $\ell^2=\ell+2$, mais pas $\ell=\sqrt{\ell+2}$ (une racine est positive), ni $\ell\ge 0$.`, R`$-1$ solves $\ell^2=\ell+2$ but not $\ell=\sqrt{\ell+2}$ (a root is non-negative), nor $\ell\ge 0$.`, R`$-1$ يحقق $\ell^2=\ell+2$ لكنه لا يحقق $\ell=\sqrt{\ell+2}$ (الجذر موجب) ولا $\ell\ge 0$.`), 'fixed-point-choice'),
            no(same(R`$\sqrt{2}$`), L(R`C’est $u_1$, pas la limite : la suite continue de monter après.`, R`That is $u_1$, not the limit: the sequence keeps climbing.`, R`هذا هو $u_1$ وليس النهاية: المتتالية تستمر في الصعود.`), 'initial-term'),
            no(L('On ne peut pas la calculer.', 'It can’t be computed.', 'لا يمكن حسابها.'), L(R`La convergence est acquise ; la continuité de $x\mapsto\sqrt{x+2}$ donne l’équation $\ell=\sqrt{\ell+2}$.`, R`Convergence is settled; continuity of $x\mapsto\sqrt{x+2}$ gives the equation $\ell=\sqrt{\ell+2}$.`, R`التقارب ثابت؛ واتصال $x\mapsto\sqrt{x+2}$ يعطي المعادلة $\ell=\sqrt{\ell+2}$.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`Croissante et majorée par $2$ : elle converge vers $\ell\in[0,2]$. Par continuité, $\ell=\sqrt{\ell+2}$, d’où $\ell^2-\ell-2=0$, soit $\ell=2$ ou $\ell=-1$. Comme $\ell\ge 0$, $\ell=2$.`, R`Increasing and bounded by $2$: it converges to $\ell\in[0,2]$. By continuity, $\ell=\sqrt{\ell+2}$, so $\ell^2-\ell-2=0$, i.e. $\ell=2$ or $\ell=-1$. Since $\ell\ge 0$, $\ell=2$.`, R`تزايدية ومكبورة بـ $2$: تتقارب نحو $\ell\in[0,2]$. بالاتصال $\ell=\sqrt{\ell+2}$، ومنه $\ell^2-\ell-2=0$ أي $\ell=2$ أو $\ell=-1$. وبما أن $\ell\ge 0$ فإن $\ell=2$.`)
        }
      ],
      mastery: [
        {
          id: 'c10-m1', difficulty: 3,
          skill: L('Position de la limite', 'Position of the limit', 'موقع النهاية'),
          stem: L(R`$(u_n)$ est croissante et converge vers $\ell$. Laquelle de ces affirmations est toujours vraie ?`, R`$(u_n)$ is increasing and converges to $\ell$. Which statement is always true?`, R`$(u_n)$ تزايدية ومتقاربة نحو $\ell$. أي من هذه العبارات صحيحة دائما؟`),
          options: [
            ok(same(R`$u_n\le\ell$ pour tout $n$`)),
            no(same(R`$u_n< \ell$ pour tout $n$`), L(R`Une suite constante est croissante et vérifie $u_n=\ell$.`, R`A constant sequence is increasing and has $u_n=\ell$.`, R`المتتالية الثابتة تزايدية وتحقق $u_n=\ell$.`), 'strict-limit'),
            no(same(R`$u_n\ge\ell$ pour tout $n$`), L(R`C’est l’inverse : une suite croissante monte vers sa limite, elle reste en dessous.`, R`The other way round: an increasing sequence climbs towards its limit and stays below it.`, R`العكس: المتتالية التزايدية تصعد نحو نهايتها وتبقى تحتها.`), 'comparison-direction'),
            no(L(R`$\ell$ est le majorant trouvé dans l’exercice.`, R`$\ell$ is the upper bound found in the exercise.`, R`$\ell$ هو المكبور الذي وجدناه في التمرين.`), L(R`Un majorant n’est pas forcément la limite : $\ell\le M$ seulement.`, R`An upper bound isn’t necessarily the limit: only $\ell\le M$.`, R`المكبور ليس بالضرورة هو النهاية: فقط $\ell\le M$.`), 'bound-is-limit')
          ],
          answer: 0,
          explanation: L(R`Fixons $p$. Pour $n\ge p$, $u_n\ge u_p$ ; en passant à la limite quand $n\to+\infty$, $\ell\ge u_p$. Donc $u_p\le\ell$ pour tout $p$, avec égalité possible (suite constante).`, R`Fix $p$. For $n\ge p$, $u_n\ge u_p$; taking $n\to+\infty$, $\ell\ge u_p$. So $u_p\le\ell$ for every $p$, equality being possible (constant sequence).`, R`نثبت $p$. من أجل $n\ge p$، $u_n\ge u_p$؛ وبالمرور إلى النهاية عندما $n\to+\infty$، $\ell\ge u_p$. إذن $u_p\le\ell$ لكل $p$، مع إمكانية التساوي (متتالية ثابتة).`)
        },
        {
          id: 'c10-m2', difficulty: 3,
          skill: L('Monotone et minorée : limite', 'Monotone and bounded below: the limit', 'رتيبة ومصغورة: النهاية'),
          stem: L(R`$u_0=3$, $u_{n+1}=\dfrac{1}{2}\left(u_n+\dfrac{4}{u_n}\right)$. On admet que $u_n\ge 2$ et que $(u_n)$ est décroissante. Quelle est sa limite ?`, R`$u_0=3$, $u_{n+1}=\dfrac{1}{2}\left(u_n+\dfrac{4}{u_n}\right)$. Take as given that $u_n\ge 2$ and $(u_n)$ is decreasing. What is its limit?`, R`$u_0=3$ و$u_{n+1}=\dfrac{1}{2}\left(u_n+\dfrac{4}{u_n}\right)$. نقبل أن $u_n\ge 2$ وأن $(u_n)$ تناقصية. ما هي نهايتها؟`),
          options: [
            ok(same('$2$')),
            no(same('$-2$'), L(R`$-2$ vérifie $\ell^2=4$, mais $u_n\ge 2$ impose $\ell\ge 2$.`, R`$-2$ solves $\ell^2=4$, but $u_n\ge 2$ forces $\ell\ge 2$.`, R`$-2$ يحقق $\ell^2=4$، لكن $u_n\ge 2$ يفرض $\ell\ge 2$.`), 'fixed-point-choice'),
            no(same('$3$'), L(R`$3=u_0$ est un majorant, et la suite descend à partir de là.`, R`$3=u_0$ is an upper bound, and the sequence goes down from there.`, R`$3=u_0$ مكبور، والمتتالية تنزل ابتداء منه.`), 'bound-is-limit'),
            no(L('Elle diverge.', 'It diverges.', 'هي متباعدة.'), L(R`Décroissante et minorée par $2$ : le théorème garantit la convergence.`, R`Decreasing and bounded below by $2$: the theorem guarantees convergence.`, R`تناقصية ومصغورة بـ $2$: المبرهنة تضمن التقارب.`), 'theorem-hypotheses')
          ],
          answer: 0,
          explanation: L(R`Décroissante et minorée : elle converge vers $\ell\ge 2$. La fonction $x\mapsto\frac{1}{2}\left(x+\frac{4}{x}\right)$ est continue en $\ell>0$, donc $\ell=\frac{1}{2}\left(\ell+\frac{4}{\ell}\right)$, soit $\ell^2=4$, et $\ell=2$.`, R`Decreasing and bounded below: it converges to $\ell\ge 2$. The function $x\mapsto\frac{1}{2}\left(x+\frac{4}{x}\right)$ is continuous at $\ell>0$, so $\ell=\frac{1}{2}\left(\ell+\frac{4}{\ell}\right)$, i.e. $\ell^2=4$, and $\ell=2$.`, R`تناقصية ومصغورة: تتقارب نحو $\ell\ge 2$. الدالة $x\mapsto\frac{1}{2}\left(x+\frac{4}{x}\right)$ متصلة في $\ell>0$، إذن $\ell=\frac{1}{2}\left(\ell+\frac{4}{\ell}\right)$ أي $\ell^2=4$، ومنه $\ell=2$.`)
        }
      ]
    }
  };

  /* ───────── c11 · Suites adjacentes ───────── */
  S.concepts.c11 = {
    sci: L(
      R`<p>Deux suites $(u_n)$ et $(v_n)$ sont <strong>adjacentes</strong> si les <strong>quatre</strong> conditions suivantes sont réunies :</p>
<ol>
<li>$(u_n)$ est croissante ;</li>
<li>$(v_n)$ est décroissante ;</li>
<li>$u_n\le v_n$ pour tout $n$ ;</li>
<li>$v_n-u_n\to 0$.</li>
</ol>
<p><strong>Théorème.</strong> Deux suites adjacentes convergent vers la même limite $\ell$, et pour tout $n$ :
$$u_n\le\ell\le v_n .$$
Chaque rang donne donc un encadrement de $\ell$, d’amplitude $v_n-u_n$.</p>
<p>Il faut vérifier les quatre conditions, pas seulement $v_n-u_n\to 0$ : $u_n=n$ et $v_n=n+\frac{1}{n}$ ont un écart qui tend vers $0$, et pourtant aucune des deux ne converge.</p>
<p>Exemple : $u_n=\displaystyle\sum_{k=1}^{n}\frac{1}{k^2}$ et $v_n=u_n+\dfrac{1}{n}$. On a $u_{n+1}-u_n=\frac{1}{(n+1)^2}>0$, $v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac{1}{n}=-\frac{1}{n(n+1)^2}< 0$, $v_n-u_n=\frac{1}{n}>0$ et $\frac{1}{n}\to 0$ : elles sont adjacentes.</p>`,
      R`<p>Two sequences $(u_n)$ and $(v_n)$ are <strong>adjacent</strong> if all <strong>four</strong> conditions hold:</p>
<ol>
<li>$(u_n)$ is increasing;</li>
<li>$(v_n)$ is decreasing;</li>
<li>$u_n\le v_n$ for every $n$;</li>
<li>$v_n-u_n\to 0$.</li>
</ol>
<p><strong>Theorem.</strong> Two adjacent sequences converge to the same limit $\ell$, and for every $n$:
$$u_n\le\ell\le v_n .$$
So each rank gives a bracket for $\ell$, of width $v_n-u_n$.</p>
<p>Check all four conditions, not just $v_n-u_n\to 0$: $u_n=n$ and $v_n=n+\frac{1}{n}$ have a gap tending to $0$, yet neither converges.</p>
<p>Example: $u_n=\displaystyle\sum_{k=1}^{n}\frac{1}{k^2}$ and $v_n=u_n+\dfrac{1}{n}$. We have $u_{n+1}-u_n=\frac{1}{(n+1)^2}>0$, $v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac{1}{n}=-\frac{1}{n(n+1)^2}< 0$, $v_n-u_n=\frac{1}{n}>0$ and $\frac{1}{n}\to 0$: they are adjacent.</p>`,
      R`<p>نقول إن المتتاليتين $(u_n)$ و$(v_n)$ <strong>متحاذيتان</strong> إذا تحققت الشروط <strong>الأربعة</strong> التالية:</p>
<ol>
<li>$(u_n)$ تزايدية؛</li>
<li>$(v_n)$ تناقصية؛</li>
<li>$u_n\le v_n$ لكل $n$؛</li>
<li>$v_n-u_n\to 0$.</li>
</ol>
<p><strong>مبرهنة.</strong> متتاليتان متحاذيتان تتقاربان نحو نفس النهاية $\ell$، ولكل $n$:
$$u_n\le\ell\le v_n .$$
إذن كل رتبة تعطي تأطيرا لـ $\ell$ سعته $v_n-u_n$.</p>
<p>يجب التحقق من الشروط الأربعة وليس فقط من $v_n-u_n\to 0$: $u_n=n$ و$v_n=n+\frac{1}{n}$ فرقهما يؤول إلى $0$ ومع ذلك لا تتقارب أي منهما.</p>
<p>مثال: $u_n=\displaystyle\sum_{k=1}^{n}\frac{1}{k^2}$ و$v_n=u_n+\dfrac{1}{n}$. لدينا $u_{n+1}-u_n=\frac{1}{(n+1)^2}>0$ و$v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac{1}{n}=-\frac{1}{n(n+1)^2}< 0$ و$v_n-u_n=\frac{1}{n}>0$ و$\frac{1}{n}\to 0$: إذن هما متحاذيتان.</p>`
    ),
    child: L(
      R`<p>Deux amis sont dans un long couloir. Le premier avance toujours vers la droite, le second recule toujours vers la gauche, et ils ne se croisent jamais : le premier reste à gauche du second.</p>
<p>Si la distance entre eux devient aussi petite qu’on veut, ils se rejoignent forcément au même endroit. Ce point de rencontre, c’est la limite commune.</p>
<p>Et à chaque instant, ce point de rencontre est <em>entre</em> eux deux : c’est pour ça que les suites adjacentes servent à encadrer un nombre de plus en plus précisément.</p>`,
      R`<p>Two friends are in a long corridor. The first always moves right, the second always moves left, and they never cross: the first stays to the left of the second.</p>
<p>If the distance between them becomes as small as you like, they must meet at the same spot. That meeting point is the common limit.</p>
<p>And at every moment, the meeting point lies <em>between</em> them: that is why adjacent sequences are used to pin down a number more and more precisely.</p>`,
      R`<p>صديقان في ممر طويل. الأول يتقدم دائما نحو اليمين، والثاني يتراجع دائما نحو اليسار، ولا يتقاطعان أبدا: يبقى الأول على يسار الثاني.</p>
<p>إذا أصبحت المسافة بينهما صغيرة كما نشاء، فلا بد أن يلتقيا في نفس المكان. نقطة اللقاء هذه هي النهاية المشتركة.</p>
<p>وفي كل لحظة تكون نقطة اللقاء <em>بينهما</em>: لهذا تستعمل المتتاليات المتحاذية لتأطير عدد بدقة متزايدة.</p>`
    ),
    stages: {
      understand: [
        {
          id: 'c11-u1', difficulty: 1,
          skill: L('Les quatre conditions', 'The four conditions', 'الشروط الأربعة'),
          stem: L(R`Laquelle de ces conditions n’est <em>pas</em> demandée pour que $(u_n)$ et $(v_n)$ soient adjacentes ?`, R`Which of these conditions is <em>not</em> required for $(u_n)$ and $(v_n)$ to be adjacent?`, R`أي من هذه الشروط <em>غير</em> مطلوب لكي تكون $(u_n)$ و$(v_n)$ متحاذيتين؟`),
          options: [
            no(L(R`$(u_n)$ est croissante.`, R`$(u_n)$ is increasing.`, R`$(u_n)$ تزايدية.`), L(R`C’est la condition 1 de la définition.`, R`That is condition 1 of the definition.`, R`هذا هو الشرط 1 من التعريف.`), 'adjacent-conditions'),
            no(L(R`$(v_n)$ est décroissante.`, R`$(v_n)$ is decreasing.`, R`$(v_n)$ تناقصية.`), L(R`C’est la condition 2 de la définition.`, R`That is condition 2 of the definition.`, R`هذا هو الشرط 2 من التعريف.`), 'adjacent-conditions'),
            no(same(R`$v_n-u_n\to 0$`), L(R`C’est la condition 4 : sans elle, les deux limites pourraient être différentes.`, R`That is condition 4: without it, the two limits could differ.`, R`هذا هو الشرط 4: بدونه قد تختلف النهايتان.`), 'adjacent-conditions'),
            ok(L(R`$u_n\ge 0$ pour tout $n$.`, R`$u_n\ge 0$ for every $n$.`, R`$u_n\ge 0$ لكل $n$.`))
          ],
          answer: 3,
          explanation: L(R`Les quatre conditions sont : $(u_n)$ croissante, $(v_n)$ décroissante, $u_n\le v_n$, $v_n-u_n\to 0$. Le signe des termes n’intervient pas.`, R`The four conditions are: $(u_n)$ increasing, $(v_n)$ decreasing, $u_n\le v_n$, $v_n-u_n\to 0$. The sign of the terms plays no role.`, R`الشروط الأربعة هي: $(u_n)$ تزايدية، $(v_n)$ تناقصية، $u_n\le v_n$، $v_n-u_n\to 0$. إشارة الحدود لا دخل لها.`)
        },
        {
          id: 'c11-u2', difficulty: 2,
          skill: L('Reconnaître des suites adjacentes', 'Recognising adjacent sequences', 'التعرف على متتاليتين متحاذيتين'),
          stem: L(R`$u_n=-\dfrac{1}{n}$ et $v_n=\dfrac{1}{n}$ pour $n\ge 1$. Sont-elles adjacentes ?`, R`$u_n=-\dfrac{1}{n}$ and $v_n=\dfrac{1}{n}$ for $n\ge 1$. Are they adjacent?`, R`$u_n=-\dfrac{1}{n}$ و$v_n=\dfrac{1}{n}$ لكل $n\ge 1$. هل هما متحاذيتان؟`),
          options: [
            ok(L(R`Oui, de limite commune $0$.`, R`Yes, with common limit $0$.`, R`نعم، نهايتهما المشتركة $0$.`)),
            no(L(R`Non, car $(u_n)$ est négative.`, R`No, because $(u_n)$ is negative.`, R`لا، لأن $(u_n)$ سالبة.`), L(R`Le signe ne fait pas partie des conditions.`, R`Sign is not one of the conditions.`, R`الإشارة ليست من الشروط.`), 'adjacent-conditions'),
            no(L(R`Non, car elles ne sont jamais égales.`, R`No, because they are never equal.`, R`لا، لأنهما لا تتساويان أبدا.`), L(R`Les suites adjacentes n’ont pas besoin de se toucher : seul l’écart doit tendre vers $0$.`, R`Adjacent sequences needn’t touch: only the gap has to tend to $0$.`, R`المتتاليتان المتحاذيتان لا يلزم أن تتلامسا: فقط الفرق يجب أن يؤول إلى $0$.`), 'limit-reached'),
            no(L(R`Oui, de limite commune $1$.`, R`Yes, with common limit $1$.`, R`نعم، نهايتهما المشتركة $1$.`), L(R`$\pm\frac{1}{n}\to 0$, et la limite est entre $u_n$ et $v_n$, donc dans $\left[-\frac{1}{n},\frac{1}{n}\right]$.`, R`$\pm\frac{1}{n}\to 0$, and the limit lies between $u_n$ and $v_n$, so in $\left[-\frac{1}{n},\frac{1}{n}\right]$.`, R`$\pm\frac{1}{n}\to 0$، والنهاية بين $u_n$ و$v_n$، أي في $\left[-\frac{1}{n},\frac{1}{n}\right]$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$(u_n)$ croît, $(v_n)$ décroît, $u_n\le v_n$, et $v_n-u_n=\frac{2}{n}\to 0$ : les quatre conditions sont vérifiées, la limite commune est $0$.`, R`$(u_n)$ increases, $(v_n)$ decreases, $u_n\le v_n$, and $v_n-u_n=\frac{2}{n}\to 0$: all four conditions hold, and the common limit is $0$.`, R`$(u_n)$ تتزايد و$(v_n)$ تتناقص و$u_n\le v_n$ و$v_n-u_n=\frac{2}{n}\to 0$: الشروط الأربعة محققة، والنهاية المشتركة هي $0$.`)
        },
        {
          id: 'c11-u3', difficulty: 2,
          skill: L('L’écart ne suffit pas', 'The gap is not enough', 'الفرق لا يكفي'),
          stem: L(R`Un élève vérifie seulement que $v_n-u_n\to 0$. Que peut-il conclure ?`, R`A student only checks that $v_n-u_n\to 0$. What can they conclude?`, R`تلميذ تحقق فقط من أن $v_n-u_n\to 0$. ماذا يمكنه أن يستنتج؟`),
          options: [
            no(L('Que les deux suites convergent.', 'That both sequences converge.', 'أن المتتاليتين متقاربتان.'), L(R`$u_n=n$ et $v_n=n+\frac{1}{n}$ : l’écart tend vers $0$ et aucune ne converge.`, R`$u_n=n$ and $v_n=n+\frac{1}{n}$: the gap tends to $0$ and neither converges.`, R`$u_n=n$ و$v_n=n+\frac{1}{n}$: الفرق يؤول إلى $0$ ولا تتقارب أي منهما.`), 'adjacent-conditions'),
            ok(L(String.raw`Rien sur la convergence : il manque les monotonies et la condition $u_n\le v_n$.`, String.raw`Nothing about convergence: the monotonicity and $u_n\le v_n$ conditions are missing.`, String.raw`لا شيء عن التقارب: تنقص شروط الرتابة والشرط $u_n\le v_n$.`)),
            no(L(R`Que les deux suites ont la même limite.`, R`That both sequences have the same limit.`, R`أن للمتتاليتين نفس النهاية.`), L(R`Encore faut-il qu’elles aient une limite finie : $n$ et $n+\frac{1}{n}$ n’en ont pas.`, R`They’d first need a finite limit: $n$ and $n+\frac{1}{n}$ have none.`, R`يجب أولا أن تكون لهما نهاية منتهية: $n$ و$n+\frac{1}{n}$ ليست لهما نهاية منتهية.`), 'adjacent-conditions'),
            no(L('Qu’elles convergent, car elles sont bornées.', 'That they converge, because they are bounded.', 'أنهما متقاربتان لأنهما محدودتان.'), L(R`Rien ne dit qu’elles sont bornées, et même bornées, elles pourraient ne pas converger.`, R`Nothing says they are bounded, and even if they were, they might not converge.`, R`لا شيء يقول إنهما محدودتان، وحتى لو كانتا كذلك فقد لا تتقاربان.`), 'bounded-convergent')
          ],
          answer: 1,
          explanation: L(R`C’est la monotonie (l’une monte, l’autre descend, sans se croiser) qui empêche les deux suites de partir à l’infini ensemble. Il faut les quatre conditions.`, R`It’s monotonicity (one going up, the other down, never crossing) that keeps the two sequences from running off to infinity together. All four conditions are needed.`, R`الرتابة (واحدة تصعد والأخرى تنزل دون أن تتقاطعا) هي التي تمنع المتتاليتين من الذهاب معا إلى ما لا نهاية. نحتاج الشروط الأربعة.`)
        }
      ],
      apply: [
        {
          id: 'c11-a1', difficulty: 2,
          skill: L('Encadrer la limite', 'Bracketing the limit', 'تأطير النهاية'),
          stem: L(R`$u_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}$ et $v_n=u_n+\dfrac{1}{n}$ sont adjacentes, de limite $\ell$. Quel encadrement de $\ell$ obtient-on au rang $n=3$ ?`, R`$u_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}$ and $v_n=u_n+\dfrac{1}{n}$ are adjacent, with limit $\ell$. Which bracket for $\ell$ do you get at rank $n=3$?`, R`$u_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}$ و$v_n=u_n+\dfrac{1}{n}$ متحاذيتان ونهايتهما $\ell$. أي تأطير لـ $\ell$ نحصل عليه في الرتبة $n=3$؟`),
          options: [
            ok(same(R`$\dfrac{49}{36}\le\ell\le\dfrac{61}{36}$`)),
            no(same(R`$1\le\ell\le\dfrac{49}{36}$`), L(R`La limite est <em>au-dessus</em> de $u_n$, pas en dessous : $u_3\le\ell$.`, R`The limit is <em>above</em> $u_n$, not below: $u_3\le\ell$.`, R`النهاية <em>فوق</em> $u_n$ وليس تحته: $u_3\le\ell$.`), 'adjacent-order'),
            no(same(R`$\dfrac{61}{36}\le\ell\le 2$`), L(R`La limite est <em>en dessous</em> de $v_n$ : $\ell\le v_3$.`, R`The limit is <em>below</em> $v_n$: $\ell\le v_3$.`, R`النهاية <em>تحت</em> $v_n$: $\ell\le v_3$.`), 'adjacent-order'),
            no(same(R`$\ell=\dfrac{55}{36}$`), L(R`C’est la moyenne de $u_3$ et $v_3$ : la limite est encadrée, pas égale à la moyenne.`, R`That is the average of $u_3$ and $v_3$: the limit is bracketed, not equal to the average.`, R`هذا هو معدل $u_3$ و$v_3$: النهاية مؤطرة وليست مساوية للمعدل.`), 'limit-reached')
          ],
          answer: 0,
          explanation: L(R`$u_3=1+\frac{1}{4}+\frac{1}{9}=\frac{49}{36}$ et $v_3=\frac{49}{36}+\frac{1}{3}=\frac{61}{36}$. Le théorème donne $u_3\le\ell\le v_3$.`, R`$u_3=1+\frac{1}{4}+\frac{1}{9}=\frac{49}{36}$ and $v_3=\frac{49}{36}+\frac{1}{3}=\frac{61}{36}$. The theorem gives $u_3\le\ell\le v_3$.`, R`$u_3=1+\frac{1}{4}+\frac{1}{9}=\frac{49}{36}$ و$v_3=\frac{49}{36}+\frac{1}{3}=\frac{61}{36}$. المبرهنة تعطي $u_3\le\ell\le v_3$.`)
        },
        {
          id: 'c11-a2', difficulty: 3,
          skill: L('Monotonie de la suite majorante', 'Monotonicity of the upper sequence', 'رتابة المتتالية العليا'),
          stem: L(R`Avec $v_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}+\dfrac{1}{n}$, que vaut $v_{n+1}-v_n$ ?`, R`With $v_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}+\dfrac{1}{n}$, what is $v_{n+1}-v_n$?`, R`مع $v_n=\displaystyle\sum_{k=1}^{n}\dfrac{1}{k^2}+\dfrac{1}{n}$، ما قيمة $v_{n+1}-v_n$؟`),
          options: [
            ok(same(R`$-\dfrac{1}{n(n+1)^2}$`)),
            no(same(R`$\dfrac{1}{(n+1)^2}-\dfrac{1}{n}$`), L(R`Il manque le terme $+\frac{1}{n+1}$ qui vient de $v_{n+1}$.`, R`The $+\frac{1}{n+1}$ term from $v_{n+1}$ is missing.`, R`ينقص الحد $+\frac{1}{n+1}$ الآتي من $v_{n+1}$.`), 'algebra'),
            no(same(R`$-\dfrac{1}{n(n+1)}$`), L(R`C’est $\frac{1}{n+1}-\frac{1}{n}$ seul : on a oublié le terme $\frac{1}{(n+1)^2}$ ajouté à la somme.`, R`That is $\frac{1}{n+1}-\frac{1}{n}$ alone: the $\frac{1}{(n+1)^2}$ added to the sum was forgotten.`, R`هذا هو $\frac{1}{n+1}-\frac{1}{n}$ وحده: تم نسيان الحد $\frac{1}{(n+1)^2}$ المضاف إلى المجموع.`), 'algebra'),
            no(same(R`$\dfrac{1}{(n+1)^2}+\dfrac{1}{n+1}$`), L(R`On a oublié de soustraire le $\frac{1}{n}$ contenu dans $v_n$.`, R`The $\frac{1}{n}$ inside $v_n$ wasn’t subtracted.`, R`تم نسيان طرح $\frac{1}{n}$ الموجود في $v_n$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$v_{n+1}-v_n=\dfrac{1}{(n+1)^2}+\dfrac{1}{n+1}-\dfrac{1}{n}=\dfrac{n+n(n+1)-(n+1)^2}{n(n+1)^2}=\dfrac{-1}{n(n+1)^2}< 0$ : $(v_n)$ est décroissante.`, R`$v_{n+1}-v_n=\dfrac{1}{(n+1)^2}+\dfrac{1}{n+1}-\dfrac{1}{n}=\dfrac{n+n(n+1)-(n+1)^2}{n(n+1)^2}=\dfrac{-1}{n(n+1)^2}< 0$: $(v_n)$ is decreasing.`, R`$v_{n+1}-v_n=\dfrac{1}{(n+1)^2}+\dfrac{1}{n+1}-\dfrac{1}{n}=\dfrac{n+n(n+1)-(n+1)^2}{n(n+1)^2}=\dfrac{-1}{n(n+1)^2}< 0$: $(v_n)$ تناقصية.`)
        }
      ],
      mastery: [
        {
          id: 'c11-m1', difficulty: 3,
          skill: L('Calcul de monotonie avec factorielles', 'Monotonicity with factorials', 'حساب الرتابة مع العاملي'),
          stem: L(R`$u_n=\displaystyle\sum_{k=0}^{n}\dfrac{1}{k!}$ et $v_n=u_n+\dfrac{1}{n\cdot n!}$ pour $n\ge 1$. Que vaut $v_{n+1}-v_n$ ?`, R`$u_n=\displaystyle\sum_{k=0}^{n}\dfrac{1}{k!}$ and $v_n=u_n+\dfrac{1}{n\cdot n!}$ for $n\ge 1$. What is $v_{n+1}-v_n$?`, R`$u_n=\displaystyle\sum_{k=0}^{n}\dfrac{1}{k!}$ و$v_n=u_n+\dfrac{1}{n\cdot n!}$ لكل $n\ge 1$. ما قيمة $v_{n+1}-v_n$؟`),
          options: [
            ok(same(R`$-\dfrac{1}{n(n+1)\,(n+1)!}$`)),
            no(same(R`$\dfrac{1}{n(n+1)\,(n+1)!}$`), L(R`Erreur de signe : $n(n+1)+n-(n+1)^2=-1$.`, R`Sign error: $n(n+1)+n-(n+1)^2=-1$.`, R`خطأ في الإشارة: $n(n+1)+n-(n+1)^2=-1$.`), 'algebra'),
            no(same(R`$-\dfrac{1}{(n+1)\,(n+1)!}$`), L(R`Le facteur $n$ du dénominateur a disparu : avec $n=2$, l’écart vaut $-\frac{1}{36}$, pas $-\frac{1}{18}$.`, R`The factor $n$ in the denominator vanished: with $n=2$ the difference is $-\frac{1}{36}$, not $-\frac{1}{18}$.`, R`العامل $n$ في المقام اختفى: مع $n=2$ يساوي الفرق $-\frac{1}{36}$ وليس $-\frac{1}{18}$.`), 'algebra'),
            no(same(R`$\dfrac{1}{(n+1)!}$`), L(R`C’est $u_{n+1}-u_n$ : il faut aussi tenir compte de la variation de $\frac{1}{n\cdot n!}$.`, R`That is $u_{n+1}-u_n$: you must also account for the change in $\frac{1}{n\cdot n!}$.`, R`هذا هو $u_{n+1}-u_n$: يجب أيضا احتساب تغير $\frac{1}{n\cdot n!}$.`), 'algebra')
          ],
          answer: 0,
          explanation: L(R`$v_{n+1}-v_n=\dfrac{1}{(n+1)!}+\dfrac{1}{(n+1)(n+1)!}-\dfrac{1}{n\cdot n!}$. Au dénominateur commun $n(n+1)(n+1)!$, le numérateur vaut $n(n+1)+n-(n+1)^2=-1$. Donc $(v_n)$ est décroissante. Ces deux suites sont adjacentes, de limite $e\approx 2{,}718$.`, R`$v_{n+1}-v_n=\dfrac{1}{(n+1)!}+\dfrac{1}{(n+1)(n+1)!}-\dfrac{1}{n\cdot n!}$. Over the common denominator $n(n+1)(n+1)!$, the numerator is $n(n+1)+n-(n+1)^2=-1$. So $(v_n)$ decreases. These two sequences are adjacent, with limit $e\approx 2.718$.`, R`$v_{n+1}-v_n=\dfrac{1}{(n+1)!}+\dfrac{1}{(n+1)(n+1)!}-\dfrac{1}{n\cdot n!}$. على المقام المشترك $n(n+1)(n+1)!$ يساوي البسط $n(n+1)+n-(n+1)^2=-1$. إذن $(v_n)$ تناقصية. والمتتاليتان متحاذيتان ونهايتهما $e\approx 2{,}718$.`)
        },
        {
          id: 'c11-m2', difficulty: 3,
          skill: L('Précision d’un encadrement', 'Precision of a bracket', 'دقة التأطير'),
          stem: L(R`Avec les suites de la question précédente, $v_n-u_n=\dfrac{1}{n\cdot n!}$. Quel est le plus petit $n$ pour lequel $u_n\le\ell\le v_n$ encadre $\ell$ à moins de $10^{-3}$ près ?`, R`With the sequences of the previous question, $v_n-u_n=\dfrac{1}{n\cdot n!}$. What is the smallest $n$ for which $u_n\le\ell\le v_n$ brackets $\ell$ within less than $10^{-3}$?`, R`مع متتاليتي السؤال السابق، $v_n-u_n=\dfrac{1}{n\cdot n!}$. ما هو أصغر $n$ يكون من أجله التأطير $u_n\le\ell\le v_n$ بدقة أقل من $10^{-3}$؟`),
          options: [
            no(same('$5$'), L(R`$5\cdot 5!=600$ : l’amplitude vaut $\frac{1}{600}\approx 1{,}7\times 10^{-3}$, encore trop grande.`, R`$5\cdot 5!=600$: the width is $\frac{1}{600}\approx 1.7\times 10^{-3}$, still too big.`, R`$5\cdot 5!=600$: السعة $\frac{1}{600}\approx 1{,}7\times 10^{-3}$، ما زالت كبيرة.`), 'algebra'),
            ok(same('$6$')),
            no(same('$7$'), L(R`$n=7$ convient, mais $n=6$ aussi : $6\cdot 6!=4320>1000$.`, R`$n=7$ works, but so does $n=6$: $6\cdot 6!=4320>1000$.`, R`$n=7$ يصلح، لكن $n=6$ أيضا: $6\cdot 6!=4320>1000$.`), 'index-shift'),
            no(same('$1000$'), L(R`On veut $n\cdot n!>1000$, pas $n>1000$ : la factorielle grandit très vite.`, R`We need $n\cdot n!>1000$, not $n>1000$: the factorial grows very fast.`, R`نريد $n\cdot n!>1000$ وليس $n>1000$: العاملي يكبر بسرعة كبيرة.`), 'algebra')
          ],
          answer: 1,
          explanation: L(R`On veut $\dfrac{1}{n\cdot n!}< 10^{-3}$, soit $n\cdot n!>1000$. $5\cdot 120=600$ ne suffit pas, $6\cdot 720=4320$ suffit : $n=6$.`, R`We need $\dfrac{1}{n\cdot n!}< 10^{-3}$, i.e. $n\cdot n!>1000$. $5\cdot 120=600$ isn’t enough, $6\cdot 720=4320$ is: $n=6$.`, R`نريد $\dfrac{1}{n\cdot n!}< 10^{-3}$ أي $n\cdot n!>1000$. $5\cdot 120=600$ لا يكفي، و$6\cdot 720=4320$ يكفي: $n=6$.`)
        }
      ]
    }
  };
})(window.SUITES);
