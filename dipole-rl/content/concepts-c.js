/* Le dipôle RL · concepts l8–l10: the differential equations in u_R and in u_L, the expressions and curves of
   u_R and u_L, and finding τ from any first-order equation a y' + b y = c.
   Pre-authored; numeric answers rechecked by dipole-rl/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── l8 · Équations différentielles en u_R et en u_L ───────── */
  S.concepts.l8 = {
    sci: L(
R`<p><strong>Idée.</strong> L’équation en $i$ est connue : $L\frac{di}{dt}+R_T\,i=E$. Pour obtenir l’équation d’une autre grandeur, on exprime $i$ (et $\frac{di}{dt}$) en fonction de cette grandeur, puis on remplace.</p>
<p><strong>A. Équation en $u_R$ (remarque du cahier).</strong> $u_R=R\,i$, donc $i=\frac{u_R}{R}$ et $\frac{di}{dt}=\frac1R\frac{du_R}{dt}$. Dans $i+\frac{L}{R_T}\frac{di}{dt}=\frac{E}{R_T}$ :</p>
<p>$$\frac{u_R}{R}+\frac{L}{R_T}\cdot\frac1R\frac{du_R}{dt}=\frac{E}{R_T}\quad\overset{\times R}{\Longrightarrow}\quad u_R+\frac{L}{R_T}\,\frac{du_R}{dt}=\frac{R\,E}{R_T}.$$</p>
<p><strong>B. Équation en $u_L$ (bobine réelle) — à construire pas à pas.</strong></p>
<ol><li><strong>Exprimer $i$ avec $u_L$</strong> grâce à la loi d’additivité : $E=u_L+R\,i\Rightarrow i=\frac{E-u_L}{R}$.</li>
<li><strong>Dériver</strong> ($E$ est constante) : $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$.</li>
<li><strong>Remplacer dans la loi de la bobine</strong> $u_L=r\,i+L\frac{di}{dt}$ : $u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$.</li>
<li><strong>Multiplier par $R$ et regrouper :</strong> $R\,u_L+r\,u_L+L\frac{du_L}{dt}=rE$, soit</li></ol>
<p>$$L\,\frac{du_L}{dt}+R_T\,u_L=r\,E\qquad(a=L,\ b=R_T,\ c=rE).$$</p>
<p>On trouve $\tau=\frac ab=\frac{L}{R_T}$ et la valeur finale $\frac cb=\frac{rE}{R_T}=r\,I_P$. Pour une bobine pure ($r=0$) : $\tau\frac{du_L}{dt}+u_L=0$.</p>
<p><strong>Pourquoi le même $\tau$ ?</strong> $u_R=R\,i$ et $u_L=E-R\,i$ ne diffèrent de $i$ que par un facteur et une constante. Ils contiennent donc la même exponentielle $e^{-t/\tau}$. $\tau$ caractérise le <em>circuit</em>, pas la grandeur choisie : seuls le second membre et la condition initiale changent.</p>
<p><strong>Erreurs fréquentes :</strong> oublier le signe moins en dérivant $E-u_L$ ; garder $E$ au second membre de l’équation en $u_L$ (c’est $rE$) ; croire que l’équation en $u_L$ a un autre $\tau$.</p>`,
R`<p><strong>Idea.</strong> The equation in $i$ is known: $L\frac{di}{dt}+R_T\,i=E$. To get the equation of another quantity, write $i$ (and $\frac{di}{dt}$) in terms of that quantity, then substitute.</p>
<p><strong>A. Equation in $u_R$ (notebook remark).</strong> $u_R=R\,i$, so $i=\frac{u_R}{R}$ and $\frac{di}{dt}=\frac1R\frac{du_R}{dt}$. In $i+\frac{L}{R_T}\frac{di}{dt}=\frac{E}{R_T}$:</p>
<p>$$\frac{u_R}{R}+\frac{L}{R_T}\cdot\frac1R\frac{du_R}{dt}=\frac{E}{R_T}\quad\overset{\times R}{\Longrightarrow}\quad u_R+\frac{L}{R_T}\,\frac{du_R}{dt}=\frac{R\,E}{R_T}.$$</p>
<p><strong>B. Equation in $u_L$ (real coil) — build it step by step.</strong></p>
<ol><li><strong>Write $i$ in terms of $u_L$</strong> with the addition law: $E=u_L+R\,i\Rightarrow i=\frac{E-u_L}{R}$.</li>
<li><strong>Differentiate</strong> ($E$ is constant): $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$.</li>
<li><strong>Substitute into the coil law</strong> $u_L=r\,i+L\frac{di}{dt}$: $u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$.</li>
<li><strong>Multiply by $R$ and collect:</strong> $R\,u_L+r\,u_L+L\frac{du_L}{dt}=rE$, i.e.</li></ol>
<p>$$L\,\frac{du_L}{dt}+R_T\,u_L=r\,E\qquad(a=L,\ b=R_T,\ c=rE).$$</p>
<p>This gives $\tau=\frac ab=\frac{L}{R_T}$ and the final value $\frac cb=\frac{rE}{R_T}=r\,I_P$. For a pure coil ($r=0$): $\tau\frac{du_L}{dt}+u_L=0$.</p>
<p><strong>Why the same $\tau$?</strong> $u_R=R\,i$ and $u_L=E-R\,i$ differ from $i$ only by a factor and a constant. So they contain the same exponential $e^{-t/\tau}$. $\tau$ belongs to the <em>circuit</em>, not to the chosen quantity: only the right-hand side and the initial condition change.</p>
<p><strong>Common mistakes:</strong> losing the minus sign when differentiating $E-u_L$; keeping $E$ on the right-hand side of the $u_L$ equation (it is $rE$); believing the $u_L$ equation has a different $\tau$.</p>`,
R`<p><strong>الفكرة.</strong> المعادلة بدلالة $i$ معروفة: $L\frac{di}{dt}+R_T\,i=E$. للحصول على معادلة مقدار آخر، نعبر عن $i$ (و$\frac{di}{dt}$) بدلالة هذا المقدار ثم نعوض.</p>
<p><strong>أ. المعادلة بدلالة $u_R$ (ملاحظة الدفتر).</strong> $u_R=R\,i$ إذن $i=\frac{u_R}{R}$ و$\frac{di}{dt}=\frac1R\frac{du_R}{dt}$. في $i+\frac{L}{R_T}\frac{di}{dt}=\frac{E}{R_T}$:</p>
<p>$$\frac{u_R}{R}+\frac{L}{R_T}\cdot\frac1R\frac{du_R}{dt}=\frac{E}{R_T}\quad\overset{\times R}{\Longrightarrow}\quad u_R+\frac{L}{R_T}\,\frac{du_R}{dt}=\frac{R\,E}{R_T}.$$</p>
<p><strong>ب. المعادلة بدلالة $u_L$ (وشيعة حقيقية) — نبنيها خطوة خطوة.</strong></p>
<ol><li><strong>نعبر عن $i$ بدلالة $u_L$</strong> بقانون الإضافية: $E=u_L+R\,i\Rightarrow i=\frac{E-u_L}{R}$.</li>
<li><strong>نشتق</strong> ($E$ ثابتة): $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$.</li>
<li><strong>نعوض في قانون الوشيعة</strong> $u_L=r\,i+L\frac{di}{dt}$: $u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$.</li>
<li><strong>نضرب في $R$ ونجمع:</strong> $R\,u_L+r\,u_L+L\frac{du_L}{dt}=rE$، أي</li></ol>
<p>$$L\,\frac{du_L}{dt}+R_T\,u_L=r\,E\qquad(a=L,\ b=R_T,\ c=rE).$$</p>
<p>نجد $\tau=\frac ab=\frac{L}{R_T}$ والقيمة النهائية $\frac cb=\frac{rE}{R_T}=r\,I_P$. بالنسبة لوشيعة مثالية ($r=0$): $\tau\frac{du_L}{dt}+u_L=0$.</p>
<p><strong>لماذا نفس $\tau$؟</strong> $u_R=R\,i$ و$u_L=E-R\,i$ لا يختلفان عن $i$ إلا بعامل وثابتة. فهما يحتويان على نفس الأسية $e^{-t/\tau}$. $\tau$ تميز <em>الدارة</em> وليس المقدار المختار: الذي يتغير هو الطرف الثاني والشرط البدئي فقط.</p>
<p><strong>أخطاء شائعة:</strong> نسيان الإشارة السالبة عند اشتقاق $E-u_L$؛ إبقاء $E$ في الطرف الثاني لمعادلة $u_L$ (إنه $rE$)؛ الاعتقاد أن لمعادلة $u_L$ ثابتة زمن أخرى.</p>`),
    child: L(
R`<p>C’est comme traduire une phrase dans une autre langue. L’équation « parle » d’abord en $i$. Pour la faire parler en $u_R$ ou en $u_L$, on utilise un dictionnaire : $i=\frac{u_R}{R}$, ou $i=\frac{E-u_L}{R}$. On remplace chaque mot, et on range.</p>
<p>Le sens de la phrase ne change pas : la vitesse du circuit, $\tau$, reste la même. Seule la « fin de l’histoire » (la valeur finale) change selon la grandeur qu’on regarde.</p>`,
R`<p>It is like translating a sentence into another language. The equation first “speaks” in $i$. To make it speak in $u_R$ or $u_L$, use a dictionary: $i=\frac{u_R}{R}$, or $i=\frac{E-u_L}{R}$. Replace each word, then tidy up.</p>
<p>The meaning of the sentence does not change: the circuit’s speed, $\tau$, stays the same. Only the “end of the story” (the final value) changes with the quantity you look at.</p>`,
R`<p>إنها كترجمة جملة إلى لغة أخرى. المعادلة «تتكلم» أولا بـ $i$. لنجعلها تتكلم بـ $u_R$ أو $u_L$ نستعمل قاموسا: $i=\frac{u_R}{R}$ أو $i=\frac{E-u_L}{R}$. نعوض كل كلمة ثم نرتب.</p>
<p>معنى الجملة لا يتغير: سرعة الدارة $\tau$ تبقى نفسها. الذي يتغير هو «نهاية القصة» (القيمة النهائية) حسب المقدار الذي ننظر إليه.</p>`),
    stages: {
      understand: [
        { id: 'l8-u1', difficulty: 1, skill: L('Équation en $u_R$', 'Equation in $u_R$', 'المعادلة بدلالة $u_R$'),
          stem: L(R`En remplaçant $i=\frac{u_R}{R}$ dans l’équation de l’établissement, quelle équation vérifie $u_R$ ?`, R`Substituting $i=\frac{u_R}{R}$ into the build-up equation, which equation does $u_R$ satisfy?`, R`بتعويض $i=\frac{u_R}{R}$ في معادلة الإقامة، ما المعادلة التي يحققها $u_R$؟`),
          options: [
            ok(same(R`$u_R+\dfrac{L}{R_T}\,\dfrac{du_R}{dt}=\dfrac{R\,E}{R_T}$`)),
            no(same(R`$u_R+\dfrac{L}{R_T}\,\dfrac{du_R}{dt}=\dfrac{E}{R_T}$`), L(R`On multiplie toute l’équation par $R$ : le second membre devient $\frac{RE}{R_T}$, une tension.`, R`The whole equation is multiplied by $R$: the right-hand side becomes $\frac{RE}{R_T}$, a voltage.`, R`نضرب كل المعادلة في $R$: يصبح الطرف الثاني $\frac{RE}{R_T}$، أي توترا.`), 'diff-equation'),
            no(same(R`$u_R+\dfrac{L}{R}\,\dfrac{du_R}{dt}=E$`), L(R`Le coefficient reste $\frac{L}{R_T}$ : changer de variable ne change pas $\tau$.`, R`The coefficient stays $\frac{L}{R_T}$: changing the variable does not change $\tau$.`, R`المعامل يبقى $\frac{L}{R_T}$: تغيير المتغير لا يغير $\tau$.`), 'tau-formula'),
            no(same(R`$u_R+\dfrac{R_T}{L}\,\dfrac{du_R}{dt}=\dfrac{R\,E}{R_T}$`), L(R`Le coefficient de la dérivée doit être un temps : $\frac{L}{R_T}$.`, R`The derivative’s coefficient must be a time: $\frac{L}{R_T}$.`, R`معامل المشتقة يجب أن يكون زمنا: $\frac{L}{R_T}$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$\frac{u_R}{R}+\frac{L}{R_T}\frac1R\frac{du_R}{dt}=\frac{E}{R_T}$ ; en multipliant par $R$ : $u_R+\frac{L}{R_T}\frac{du_R}{dt}=\frac{RE}{R_T}$.`, R`$\frac{u_R}{R}+\frac{L}{R_T}\frac1R\frac{du_R}{dt}=\frac{E}{R_T}$; multiplying by $R$: $u_R+\frac{L}{R_T}\frac{du_R}{dt}=\frac{RE}{R_T}$.`, R`$\frac{u_R}{R}+\frac{L}{R_T}\frac1R\frac{du_R}{dt}=\frac{E}{R_T}$؛ وبالضرب في $R$: $u_R+\frac{L}{R_T}\frac{du_R}{dt}=\frac{RE}{R_T}$.`) },
        { id: 'l8-u2', difficulty: 1, skill: L('Premier pas vers l’équation en $u_L$', 'First step towards the $u_L$ equation', 'الخطوة الأولى نحو معادلة $u_L$'),
          stem: L(R`Pour établir l’équation en $u_L$, comment exprime-t-on d’abord $i$ en fonction de $u_L$ ?`, R`To set up the equation in $u_L$, how is $i$ first written in terms of $u_L$?`, R`لإثبات المعادلة بدلالة $u_L$، كيف نعبر أولا عن $i$ بدلالة $u_L$؟`),
          options: [
            ok(same(R`$i=\dfrac{E-u_L}{R}$`)),
            no(same(R`$i=\dfrac{u_L}{r}$`), L(R`$u_L=ri$ seulement en régime permanent ; pendant l’établissement il y a aussi $L\frac{di}{dt}$.`, R`$u_L=ri$ only in steady state; during the build-up there is also $L\frac{di}{dt}$.`, R`$u_L=ri$ فقط في النظام الدائم؛ أثناء الإقامة يوجد أيضا $L\frac{di}{dt}$.`), 'regime'),
            no(same(R`$i=\dfrac{u_L}{R}$`), L(R`La loi d’Ohm de $R$ porte sur $u_R$, pas sur $u_L$ ; or $u_R=E-u_L$.`, R`$R$’s Ohm law involves $u_R$, not $u_L$; and $u_R=E-u_L$.`, R`قانون أوم لـ $R$ يخص $u_R$ وليس $u_L$؛ و$u_R=E-u_L$.`), 'additivity'),
            no(same(R`$i=\dfrac{E}{R_T}$`), L(R`C’est la valeur finale seulement ; il faut une expression valable à chaque instant.`, R`That is only the final value; we need an expression valid at every instant.`, R`هذه القيمة النهائية فقط؛ نحتاج تعبيرا صالحا في كل لحظة.`), 'regime')
          ], answer: 0,
          explanation: L(R`La loi d’additivité donne $u_R=E-u_L$, et la loi d’Ohm $u_R=Ri$ : $i=\frac{E-u_L}{R}$, valable à chaque instant.`, R`The addition law gives $u_R=E-u_L$, and Ohm’s law $u_R=Ri$: $i=\frac{E-u_L}{R}$, valid at every instant.`, R`قانون الإضافية يعطي $u_R=E-u_L$، وقانون أوم $u_R=Ri$: $i=\frac{E-u_L}{R}$، صالح في كل لحظة.`) },
        { id: 'l8-u3', difficulty: 1, skill: L('Même $\\tau$ pour $i$ et $u_L$', 'Same $\\tau$ for $i$ and $u_L$', 'نفس $\\tau$ لـ $i$ و$u_L$'),
          stem: L(R`Pourquoi l’équation en $u_L$ a-t-elle la même constante de temps que l’équation en $i$ ?`, R`Why does the equation in $u_L$ have the same time constant as the equation in $i$?`, R`لماذا لمعادلة $u_L$ نفس ثابتة الزمن التي لمعادلة $i$؟`),
          options: [
            ok(L(R`Parce que $u_L=E-R\,i$ : $u_L$ et $i$ évoluent avec la même exponentielle $e^{-t/\tau}$`, R`Because $u_L=E-R\,i$: $u_L$ and $i$ change with the same exponential $e^{-t/\tau}$`, R`لأن $u_L=E-R\,i$: يتطور $u_L$ و$i$ بنفس الأسية $e^{-t/\tau}$`)),
            no(L(R`Par coïncidence, pour ces valeurs de $R$ et $r$`, R`By coincidence, for these values of $R$ and $r$`, R`بالصدفة، من أجل هذه القيم لـ $R$ و$r$`), L(R`Le résultat est général : $\tau=\frac{L}{R_T}$ pour toutes les valeurs.`, R`The result is general: $\tau=\frac{L}{R_T}$ for all values.`, R`النتيجة عامة: $\tau=\frac{L}{R_T}$ لكل القيم.`), 'physical-meaning'),
            no(L(R`Seulement si la bobine est pure`, R`Only if the coil is pure`, R`فقط إذا كانت الوشيعة مثالية`), L(R`La démonstration avec $r\neq0$ donne aussi $L\frac{du_L}{dt}+R_Tu_L=rE$, donc $\tau=\frac{L}{R_T}$.`, R`The derivation with $r\neq0$ also gives $L\frac{du_L}{dt}+R_Tu_L=rE$, so $\tau=\frac{L}{R_T}$.`, R`البرهان مع $r\neq0$ يعطي أيضا $L\frac{du_L}{dt}+R_Tu_L=rE$، إذن $\tau=\frac{L}{R_T}$.`), 'coil-model'),
            no(L(R`Parce que $u_L=L\frac{di}{dt}$`, R`Because $u_L=L\frac{di}{dt}$`, R`لأن $u_L=L\frac{di}{dt}$`), L(R`C’est vrai seulement pour une bobine pure, et cela n’explique pas l’égalité des $\tau$.`, R`That holds only for a pure coil, and it does not explain why the $\tau$ are equal.`, R`هذا صحيح فقط لوشيعة مثالية، ولا يفسر تساوي $\tau$.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`$u_L=E-Ri$ est une fonction affine de $i$. Si $i$ contient $e^{-t/\tau}$, $u_L$ aussi, avec le même $\tau$. La constante de temps est une propriété du circuit.`, R`$u_L=E-Ri$ is an affine function of $i$. If $i$ contains $e^{-t/\tau}$, so does $u_L$, with the same $\tau$. The time constant is a property of the circuit.`, R`$u_L=E-Ri$ دالة تآلفية لـ $i$. إذا احتوى $i$ على $e^{-t/\tau}$ احتواه $u_L$ أيضا بنفس $\tau$. ثابتة الزمن خاصية للدارة.`) }
      ],
      apply: [
        { id: 'l8-a1', difficulty: 2, skill: L('Dériver $i$ en fonction de $u_L$', 'Differentiating $i$ in terms of $u_L$', 'اشتقاق $i$ بدلالة $u_L$'),
          stem: L(R`De $i=\frac{E-u_L}{R}$ ($E$ constante), que vaut $\frac{di}{dt}$ ?`, R`From $i=\frac{E-u_L}{R}$ ($E$ constant), what is $\frac{di}{dt}$?`, R`من $i=\frac{E-u_L}{R}$ ($E$ ثابتة)، ما قيمة $\frac{di}{dt}$؟`),
          options: [
            ok(same(R`$\dfrac{di}{dt}=-\dfrac1R\,\dfrac{du_L}{dt}$`)),
            no(same(R`$\dfrac{di}{dt}=\dfrac1R\,\dfrac{du_L}{dt}$`), L(R`$u_L$ apparaît avec un signe moins dans $E-u_L$ : sa dérivée aussi.`, R`$u_L$ appears with a minus sign in $E-u_L$: so does its derivative.`, R`$u_L$ يظهر بإشارة سالبة في $E-u_L$: ومشتقته كذلك.`), 'sign'),
            no(same(R`$\dfrac{di}{dt}=\dfrac{E-\frac{du_L}{dt}}{R}$`), L(R`La dérivée d’une constante est nulle : $E$ disparaît.`, R`The derivative of a constant is zero: $E$ disappears.`, R`مشتقة ثابتة منعدمة: $E$ تختفي.`), 'algebra'),
            no(same(R`$\dfrac{di}{dt}=-\dfrac{du_L}{dt}$`), L(R`Le facteur $\frac1R$ reste devant la dérivée.`, R`The factor $\frac1R$ stays in front of the derivative.`, R`العامل $\frac1R$ يبقى أمام المشتقة.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{d}{dt}\left(\frac{E-u_L}{R}\right)=\frac{0-\frac{du_L}{dt}}{R}=-\frac1R\frac{du_L}{dt}$.`, R`$\frac{d}{dt}\left(\frac{E-u_L}{R}\right)=\frac{0-\frac{du_L}{dt}}{R}=-\frac1R\frac{du_L}{dt}$.`, R`$\frac{d}{dt}\left(\frac{E-u_L}{R}\right)=\frac{0-\frac{du_L}{dt}}{R}=-\frac1R\frac{du_L}{dt}$.`) },
        { id: 'l8-a2', difficulty: 2, skill: L('L’équation en $u_L$', 'The equation in $u_L$', 'المعادلة بدلالة $u_L$'),
          stem: L(R`En remplaçant $i$ et $\frac{di}{dt}$ dans $u_L=ri+L\frac{di}{dt}$ puis en multipliant par $R$, quelle équation obtient-on ?`, R`Substituting $i$ and $\frac{di}{dt}$ into $u_L=ri+L\frac{di}{dt}$, then multiplying by $R$, which equation do you get?`, R`بتعويض $i$ و$\frac{di}{dt}$ في $u_L=ri+L\frac{di}{dt}$ ثم الضرب في $R$، ما المعادلة التي نحصل عليها؟`),
          options: [
            ok(same(R`$L\,\dfrac{du_L}{dt}+(R+r)\,u_L=r\,E$`)),
            no(same(R`$L\,\dfrac{du_L}{dt}+(R+r)\,u_L=E$`), L(R`Le second membre vient de $\frac{r(E-u_L)}{R}$ : après multiplication par $R$, il reste $rE$.`, R`The right-hand side comes from $\frac{r(E-u_L)}{R}$: after multiplying by $R$, $rE$ remains.`, R`الطرف الثاني يأتي من $\frac{r(E-u_L)}{R}$: بعد الضرب في $R$ يبقى $rE$.`), 'diff-equation'),
            no(same(R`$L\,\dfrac{du_L}{dt}+R\,u_L=r\,E$`), L(R`Il y a deux termes en $u_L$ : $Ru_L$ (à gauche) et $ru_L$ (venu de droite) ; ils donnent $R_Tu_L$.`, R`There are two $u_L$ terms: $Ru_L$ (left) and $ru_L$ (moved over from the right); together $R_Tu_L$.`, R`هناك حدان فيهما $u_L$: $Ru_L$ (يسارا) و$ru_L$ (منقول من اليمين)؛ مجموعهما $R_Tu_L$.`), 'coil-model'),
            no(same(R`$L\,\dfrac{du_L}{dt}+(R+r)\,u_L=0$`), L(R`Ce n’est vrai que pour une bobine pure ($r=0$).`, R`That holds only for a pure coil ($r=0$).`, R`هذا صحيح فقط لوشيعة مثالية ($r=0$).`), 'coil-model')
          ], answer: 0,
          explanation: L(R`$u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$ ; $\times R$ : $Ru_L=rE-ru_L-L\frac{du_L}{dt}$, d’où $L\frac{du_L}{dt}+(R+r)u_L=rE$.`, R`$u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$; $\times R$: $Ru_L=rE-ru_L-L\frac{du_L}{dt}$, hence $L\frac{du_L}{dt}+(R+r)u_L=rE$.`, R`$u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$؛ $\times R$: $Ru_L=rE-ru_L-L\frac{du_L}{dt}$، ومنه $L\frac{du_L}{dt}+(R+r)u_L=rE$.`) }
      ],
      mastery: [
        { id: 'l8-m1', difficulty: 3, skill: L('Lire $\\tau$ et la valeur finale', 'Reading $\\tau$ and the final value', 'قراءة $\\tau$ والقيمة النهائية'),
          stem: L(R`$E=6\,\text{V}$, $L=0{,}1\,\text{H}$, $r=10\,\Omega$, $R=90\,\Omega$. L’équation en $u_L$ s’écrit $0{,}1\,\frac{du_L}{dt}+100\,u_L=60$. Qu’en déduit-on ?`, R`$E=6\,\text{V}$, $L=0.1\,\text{H}$, $r=10\,\Omega$, $R=90\,\Omega$. The equation in $u_L$ is $0.1\,\frac{du_L}{dt}+100\,u_L=60$. What follows?`, R`$E=6\,\text{V}$ و$L=0{,}1\,\text{H}$ و$r=10\,\Omega$ و$R=90\,\Omega$. تكتب المعادلة بدلالة $u_L$: $0{,}1\,\frac{du_L}{dt}+100\,u_L=60$. ماذا نستنتج؟`),
          options: [
            ok(N(R`$\tau=1\,\text{ms}$ ; $u_L\to0{,}6\,\text{V}$`)),
            no(same(R`$\tau=1\,\text{ms}$ ; $u_L\to0$`), L(R`La bobine est réelle : en régime permanent $u_L=rI_P=\frac{60}{100}\,\text{V}$.`, R`The coil is real: in steady state $u_L=rI_P=\frac{60}{100}\,\text{V}$.`, R`الوشيعة حقيقية: في النظام الدائم $u_L=rI_P=\frac{60}{100}\,\text{V}$.`), 'regime'),
            no(same(R`$\tau=1\,\text{ms}$ ; $u_L\to6\,\text{V}$`), L(R`$6\,\text{V}=E$ est la valeur initiale de $u_L$ ; la valeur finale est $\frac cb$.`, R`$6\,\text{V}=E$ is the initial value of $u_L$; the final value is $\frac cb$.`, R`$6\,\text{V}=E$ هي القيمة البدئية لـ $u_L$؛ والقيمة النهائية $\frac cb$.`), 'regime'),
            no(N(R`$\tau=1000\,\text{s}$ ; $u_L\to0{,}6\,\text{V}$`), L(R`$\frac{100}{0{,}1}=1000\,\text{s}^{-1}$ est $\frac1\tau$ ; $\tau=\frac{0{,}1}{100}$.`, R`$\frac{100}{0.1}=1000\,\text{s}^{-1}$ is $\frac1\tau$; $\tau=\frac{0.1}{100}$.`, R`$\frac{100}{0{,}1}=1000\,\text{s}^{-1}$ هو $\frac1\tau$؛ و$\tau=\frac{0{,}1}{100}$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$a=0{,}1$, $b=100$, $c=60$ : $\tau=\frac ab=10^{-3}\,\text{s}$ et $u_{L,\infty}=\frac cb=0{,}6\,\text{V}=rI_P$ (avec $I_P=60\,\text{mA}$).`, R`$a=0.1$, $b=100$, $c=60$: $\tau=\frac ab=10^{-3}\,\text{s}$ and $u_{L,\infty}=\frac cb=0.6\,\text{V}=rI_P$ (with $I_P=60\,\text{mA}$).`, R`$a=0{,}1$ و$b=100$ و$c=60$: $\tau=\frac ab=10^{-3}\,\text{s}$ و$u_{L,\infty}=\frac cb=0{,}6\,\text{V}=rI_P$ (مع $I_P=60\,\text{mA}$).`) },
        { id: 'l8-m2', difficulty: 3, skill: L('Cas de la bobine pure', 'The pure-coil case', 'حالة الوشيعة المثالية'),
          stem: L(R`Pour une bobine pure ($r=0$), que deviennent l’équation en $u_L$ et sa solution ?`, R`For a pure coil ($r=0$), what do the equation in $u_L$ and its solution become?`, R`بالنسبة لوشيعة مثالية ($r=0$)، ماذا تصبح المعادلة بدلالة $u_L$ وحلها؟`),
          options: [
            ok(same(R`$\tau\dfrac{du_L}{dt}+u_L=0$ ; $u_L=E\,e^{-t/\tau}$`)),
            no(same(R`$\tau\dfrac{du_L}{dt}+u_L=E$ ; $u_L=E\left(1-e^{-t/\tau}\right)$`), L(R`Avec $r=0$ le second membre $rE$ s’annule ; et $u_L(0)=E$, pas $0$.`, R`With $r=0$ the right-hand side $rE$ vanishes; and $u_L(0)=E$, not $0$.`, R`مع $r=0$ ينعدم الطرف الثاني $rE$؛ و$u_L(0)=E$ وليس $0$.`), 'diff-equation'),
            no(same(R`$\tau\dfrac{du_L}{dt}+u_L=0$ ; $u_L=0$`), L(R`$u_L=0$ vérifie l’équation mais pas la condition initiale $u_L(0)=E$.`, R`$u_L=0$ satisfies the equation but not the initial condition $u_L(0)=E$.`, R`$u_L=0$ يحقق المعادلة لكن لا يحقق الشرط البدئي $u_L(0)=E$.`), 'solution-form'),
            no(same(R`$\tau\dfrac{du_L}{dt}+u_L=0$ ; $u_L=-E\,e^{-t/\tau}$`), L(R`À $t=0$, $i=0$ donc $u_R=0$ et $u_L=E>0$.`, R`At $t=0$, $i=0$ so $u_R=0$ and $u_L=E>0$.`, R`عند $t=0$ يكون $i=0$ إذن $u_R=0$ و$u_L=E>0$.`), 'sign')
          ], answer: 0,
          explanation: L(R`$r=0$ : $L\frac{du_L}{dt}+Ru_L=0$, soit $\tau\frac{du_L}{dt}+u_L=0$. Solution $u_L=Ke^{-t/\tau}$ ; $u_L(0)=E$ (car $i(0)=0$) donne $K=E$ : $u_L=Ee^{-t/\tau}$, la courbe du paragraphe 5-4.`, R`$r=0$: $L\frac{du_L}{dt}+Ru_L=0$, i.e. $\tau\frac{du_L}{dt}+u_L=0$. Solution $u_L=Ke^{-t/\tau}$; $u_L(0)=E$ (since $i(0)=0$) gives $K=E$: $u_L=Ee^{-t/\tau}$, the curve of section 5-4.`, R`$r=0$: $L\frac{du_L}{dt}+Ru_L=0$ أي $\tau\frac{du_L}{dt}+u_L=0$. الحل $u_L=Ke^{-t/\tau}$؛ و$u_L(0)=E$ (لأن $i(0)=0$) يعطي $K=E$: $u_L=Ee^{-t/\tau}$، منحنى الفقرة 5-4.`) }
      ]
    }
  };

  /* ───────── l9 · Expressions et courbes de u_R et u_L ───────── */
  S.concepts.l9 = {
    sci: L(
R`<p><strong>À partir de $i(t)$.</strong> Avec $I_P=\frac{E}{R_T}$ et $i=I_P\left(1-e^{-t/\tau}\right)$ :</p>
<ul><li>$u_R=R\,i=\dfrac{R\,E}{R_T}\left(1-e^{-t/\tau}\right)$ (cahier) : part de $0$, tend vers $\frac{RE}{R_T}$.</li>
<li>$u_L=E-u_R=E\left[1-\dfrac{R}{R_T}\left(1-e^{-t/\tau}\right)\right]=\dfrac{rE}{R_T}+\dfrac{RE}{R_T}\,e^{-t/\tau}$ : part de $E$, tend vers $\frac{rE}{R_T}=r\,I_P$.</li></ul>
<p><strong>Valeurs remarquables.</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th></th><th>$t=0$</th><th>$t\to\infty$</th></tr></thead><tbody>
<tr><td>$i$</td><td>$0$</td><td>$\frac{E}{R_T}$</td></tr>
<tr><td>$u_R$</td><td>$0$</td><td>$\frac{RE}{R_T}$</td></tr>
<tr><td>$u_L$</td><td>$E$</td><td>$\frac{rE}{R_T}$</td></tr></tbody></table></div>
<p><strong>Interprétation physique.</strong> À $t=0$ le courant est nul : aucune tension aux bornes de $R$, toute la tension $E$ est sur la bobine (c’est elle qui « bloque »). En régime permanent, la bobine n’est plus qu’une résistance $r$ : la tension $E$ se partage entre $R$ et $r$ proportionnellement à leurs valeurs. La tension $u_L$ saute de $0$ à $E$ à la fermeture : <strong>$u_L$ n’est pas continue</strong>, alors que $i$ l’est.</p>
<p><strong>Bobine pure.</strong> $u_L=E\,e^{-t/\tau}$, qui vaut $0{,}37E$ à $t=\tau$ ; la tangente à l’origine coupe l’axe des temps en $t=\tau$.</p>
<p><strong>Reconnaître les courbes.</strong> La courbe croissante qui part de $0$ est $u_R$ (ou $i$) ; la courbe décroissante qui part de $E$ est $u_L$. Le rapport des valeurs finales donne $\frac{u_{L,\infty}}{u_{R,\infty}}=\frac rR$.</p>`,
R`<p><strong>From $i(t)$.</strong> With $I_P=\frac{E}{R_T}$ and $i=I_P\left(1-e^{-t/\tau}\right)$:</p>
<ul><li>$u_R=R\,i=\dfrac{R\,E}{R_T}\left(1-e^{-t/\tau}\right)$ (notebook): starts at $0$, tends to $\frac{RE}{R_T}$.</li>
<li>$u_L=E-u_R=E\left[1-\dfrac{R}{R_T}\left(1-e^{-t/\tau}\right)\right]=\dfrac{rE}{R_T}+\dfrac{RE}{R_T}\,e^{-t/\tau}$: starts at $E$, tends to $\frac{rE}{R_T}=r\,I_P$.</li></ul>
<p><strong>Key values.</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th></th><th>$t=0$</th><th>$t\to\infty$</th></tr></thead><tbody>
<tr><td>$i$</td><td>$0$</td><td>$\frac{E}{R_T}$</td></tr>
<tr><td>$u_R$</td><td>$0$</td><td>$\frac{RE}{R_T}$</td></tr>
<tr><td>$u_L$</td><td>$E$</td><td>$\frac{rE}{R_T}$</td></tr></tbody></table></div>
<p><strong>Physical interpretation.</strong> At $t=0$ the current is zero: no voltage across $R$, the whole of $E$ is across the coil (the coil is what “blocks”). In steady state the coil is only a resistance $r$: $E$ is shared between $R$ and $r$ in proportion to their values. The voltage $u_L$ jumps from $0$ to $E$ on closing: <strong>$u_L$ is not continuous</strong>, while $i$ is.</p>
<p><strong>Pure coil.</strong> $u_L=E\,e^{-t/\tau}$, equal to $0.37E$ at $t=\tau$; the tangent at the origin meets the time axis at $t=\tau$.</p>
<p><strong>Recognising the curves.</strong> The rising curve starting from $0$ is $u_R$ (or $i$); the falling curve starting from $E$ is $u_L$. The ratio of the final values gives $\frac{u_{L,\infty}}{u_{R,\infty}}=\frac rR$.</p>`,
R`<p><strong>انطلاقا من $i(t)$.</strong> مع $I_P=\frac{E}{R_T}$ و$i=I_P\left(1-e^{-t/\tau}\right)$:</p>
<ul><li>$u_R=R\,i=\dfrac{R\,E}{R_T}\left(1-e^{-t/\tau}\right)$ (الدفتر): ينطلق من $0$ ويؤول إلى $\frac{RE}{R_T}$.</li>
<li>$u_L=E-u_R=E\left[1-\dfrac{R}{R_T}\left(1-e^{-t/\tau}\right)\right]=\dfrac{rE}{R_T}+\dfrac{RE}{R_T}\,e^{-t/\tau}$: ينطلق من $E$ ويؤول إلى $\frac{rE}{R_T}=r\,I_P$.</li></ul>
<p><strong>قيم مميزة.</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th></th><th>$t=0$</th><th>$t\to\infty$</th></tr></thead><tbody>
<tr><td>$i$</td><td>$0$</td><td>$\frac{E}{R_T}$</td></tr>
<tr><td>$u_R$</td><td>$0$</td><td>$\frac{RE}{R_T}$</td></tr>
<tr><td>$u_L$</td><td>$E$</td><td>$\frac{rE}{R_T}$</td></tr></tbody></table></div>
<p><strong>تأويل فيزيائي.</strong> عند $t=0$ التيار منعدم: لا توتر بين مربطي $R$، وكل التوتر $E$ على الوشيعة (هي التي «تمنع»). في النظام الدائم لم تعد الوشيعة إلا مقاومة $r$: يتوزع $E$ بين $R$ و$r$ بتناسب مع قيمتيهما. التوتر $u_L$ يقفز من $0$ إلى $E$ عند الغلق: <strong>$u_L$ غير متصل</strong>، بينما $i$ متصل.</p>
<p><strong>وشيعة مثالية.</strong> $u_L=E\,e^{-t/\tau}$، يساوي $0{,}37E$ عند $t=\tau$؛ والمماس عند الأصل يقطع محور الزمن عند $t=\tau$.</p>
<p><strong>التعرف على المنحنيات.</strong> المنحنى التزايدي الذي ينطلق من $0$ هو $u_R$ (أو $i$)؛ والمنحنى التناقصي الذي ينطلق من $E$ هو $u_L$. ونسبة القيمتين النهائيتين $\frac{u_{L,\infty}}{u_{R,\infty}}=\frac rR$.</p>`),
    child: L(
R`<p>Pense à $E$ comme un gâteau partagé entre la bobine et la résistance. Au tout début, la bobine prend <em>tout</em> le gâteau ($u_L=E$, $u_R=0$). Petit à petit, la résistance en récupère de plus en plus. À la fin, la bobine ne garde qu’une petite part, celle de son fil : $r\,I_P$.</p>
<p>Les deux courbes sont donc des miroirs : quand l’une monte, l’autre descend, et leur somme vaut toujours $E$.</p>`,
R`<p>Think of $E$ as a cake shared between the coil and the resistor. At the very start the coil takes <em>all</em> of it ($u_L=E$, $u_R=0$). Little by little the resistor gets more and more. In the end the coil keeps only a small slice, that of its wire: $r\,I_P$.</p>
<p>So the two curves are mirror images: when one goes up the other goes down, and their sum is always $E$.</p>`,
R`<p>تخيل $E$ كعكة تتقاسمها الوشيعة والموصل الأومي. في البداية تأخذ الوشيعة الكعكة <em>كلها</em> ($u_L=E$ و$u_R=0$). وشيئا فشيئا يأخذ الموصل الأومي أكثر فأكثر. في النهاية لا تحتفظ الوشيعة إلا بقطعة صغيرة، قطعة سلكها: $r\,I_P$.</p>
<p>المنحنيان إذن كالمرآة: عندما يصعد أحدهما ينزل الآخر، ومجموعهما يساوي دائما $E$.</p>`),
    stages: {
      understand: [
        { id: 'l9-u1', difficulty: 1, skill: L('$u_L$ juste après la fermeture', '$u_L$ just after closing', '$u_L$ مباشرة بعد الغلق'),
          stem: L(R`Que vaut $u_L$ juste après la fermeture de K ($t=0^+$) ?`, R`What is $u_L$ just after K is closed ($t=0^+$)?`, R`ما قيمة $u_L$ مباشرة بعد غلق K ($t=0^+$)؟`),
          options: [
            ok(same(R`$u_L(0^+)=E$`)),
            no(same(R`$u_L(0^+)=0$`), L(R`C’est $i$ et $u_R$ qui sont nuls à $t=0$ ; la tension de la bobine saute à $E$.`, R`It is $i$ and $u_R$ that are zero at $t=0$; the coil’s voltage jumps to $E$.`, R`$i$ و$u_R$ هما المنعدمان عند $t=0$؛ توتر الوشيعة يقفز إلى $E$.`), 'continuity'),
            no(same(R`$u_L(0^+)=\dfrac{rE}{R_T}$`), L(R`C’est la valeur finale, en régime permanent.`, R`That is the final, steady-state value.`, R`هذه القيمة النهائية في النظام الدائم.`), 'regime'),
            no(same(R`$u_L(0^+)=\dfrac{E}{R_T}$`), L(R`$\frac{E}{R_T}$ est une intensité ($I_P$), pas une tension.`, R`$\frac{E}{R_T}$ is a current ($I_P$), not a voltage.`, R`$\frac{E}{R_T}$ شدة تيار ($I_P$) وليس توترا.`), 'units')
          ], answer: 0,
          explanation: L(R`$i(0^+)=0$ donc $u_R(0^+)=0$, et la loi d’additivité donne $u_L(0^+)=E$.`, R`$i(0^+)=0$ so $u_R(0^+)=0$, and the addition law gives $u_L(0^+)=E$.`, R`$i(0^+)=0$ إذن $u_R(0^+)=0$، وقانون الإضافية يعطي $u_L(0^+)=E$.`) },
        { id: 'l9-u2', difficulty: 1, skill: L('Valeur finale de $u_L$', 'Final value of $u_L$', 'القيمة النهائية لـ $u_L$'),
          stem: L(R`Vers quelle valeur tend $u_L$ pour une bobine de résistance $r$ non négligeable ?`, R`What value does $u_L$ tend to for a coil whose resistance $r$ is not negligible?`, R`إلى أي قيمة يؤول $u_L$ بالنسبة لوشيعة مقاومتها $r$ غير مهملة؟`),
          options: [
            ok(same(R`$\dfrac{r\,E}{R_T}$`)),
            no(same(R`$0$`), L(R`$0$ seulement si $r=0$ ; ici, il reste la tension $rI_P$ du fil.`, R`$0$ only if $r=0$; here the wire’s voltage $rI_P$ remains.`, R`$0$ فقط إذا كان $r=0$؛ هنا يبقى توتر السلك $rI_P$.`), 'regime'),
            no(same(R`$E$`), L(R`$E$ est la valeur initiale de $u_L$.`, R`$E$ is the initial value of $u_L$.`, R`$E$ هي القيمة البدئية لـ $u_L$.`), 'regime'),
            no(same(R`$\dfrac{R\,E}{R_T}$`), L(R`C’est la valeur finale de $u_R$, la tension de la résistance $R$.`, R`That is the final value of $u_R$, the resistor’s voltage.`, R`هذه القيمة النهائية لـ $u_R$، توتر الموصل الأومي.`), 'additivity')
          ], answer: 0,
          explanation: L(R`En régime permanent la bobine équivaut à $r$ parcourue par $I_P=\frac{E}{R_T}$ : $u_L\to rI_P=\frac{rE}{R_T}$.`, R`In steady state the coil is equivalent to $r$ carrying $I_P=\frac{E}{R_T}$: $u_L\to rI_P=\frac{rE}{R_T}$.`, R`في النظام الدائم تكافئ الوشيعة $r$ يعبرها $I_P=\frac{E}{R_T}$: $u_L\to rI_P=\frac{rE}{R_T}$.`) },
        { id: 'l9-u3', difficulty: 1, skill: L('Reconnaître $u_R$', 'Recognising $u_R$', 'التعرف على $u_R$'),
          stem: L(R`Sur l’écran, on voit une courbe croissante partant de $0$ et une courbe décroissante partant de $E$. Laquelle est $u_R$ ?`, R`On the screen there is a rising curve starting from $0$ and a falling curve starting from $E$. Which is $u_R$?`, R`على الشاشة نرى منحنى تزايديا ينطلق من $0$ ومنحنى تناقصيا ينطلق من $E$. أيهما $u_R$؟`),
          options: [
            ok(L(R`La courbe croissante : $u_R=Ri$ suit le courant, nul au départ`, R`The rising curve: $u_R=Ri$ follows the current, zero at the start`, R`المنحنى التزايدي: $u_R=Ri$ يتبع التيار المنعدم في البداية`)),
            no(L(R`La courbe décroissante`, R`The falling curve`, R`المنحنى التناقصي`), L(R`La courbe décroissante part de $E$ : c’est $u_L$, puisque $i(0)=0$ impose $u_R(0)=0$.`, R`The falling curve starts at $E$: it is $u_L$, since $i(0)=0$ forces $u_R(0)=0$.`, R`المنحنى التناقصي ينطلق من $E$: إنه $u_L$، لأن $i(0)=0$ يفرض $u_R(0)=0$.`), 'continuity'),
            no(L(R`On ne peut pas savoir sans connaître $L$`, R`Impossible to tell without knowing $L$`, R`لا يمكن المعرفة دون معرفة $L$`), L(R`Les valeurs à $t=0$ suffisent : $u_R(0)=0$ et $u_L(0)=E$.`, R`The values at $t=0$ are enough: $u_R(0)=0$ and $u_L(0)=E$.`, R`القيم عند $t=0$ تكفي: $u_R(0)=0$ و$u_L(0)=E$.`), 'physical-meaning'),
            no(L(R`Aucune des deux : $u_R$ serait constante`, R`Neither: $u_R$ would be constant`, R`لا أحد منهما: $u_R$ سيكون ثابتا`), L(R`$u_R=Ri$ varie comme $i$, qui s’établit progressivement.`, R`$u_R=Ri$ varies like $i$, which builds up gradually.`, R`$u_R=Ri$ يتغير مثل $i$ الذي يقام تدريجيا.`), 'role-coil')
          ], answer: 0,
          explanation: L(R`$u_R=Ri$ est proportionnelle à $i$ : elle part de $0$ et croît. La courbe décroissante qui part de $E$ est $u_L$.`, R`$u_R=Ri$ is proportional to $i$: it starts at $0$ and rises. The falling curve starting at $E$ is $u_L$.`, R`$u_R=Ri$ يتناسب مع $i$: ينطلق من $0$ ويتزايد. المنحنى التناقصي الذي ينطلق من $E$ هو $u_L$.`) }
      ],
      apply: [
        { id: 'l9-a1', difficulty: 2, skill: L('Valeurs finales (exercice 4)', 'Final values (exercise 4)', 'القيم النهائية (التمرين 4)'),
          stem: L(R`Exercice 4 : $E=6\,\text{V}$, $r=10\,\Omega$, $R=200\,\Omega$. Vers quelles valeurs tendent $u_R=u_{BC}$ et $u_L=u_{AB}$ ?`, R`Exercise 4: $E=6\,\text{V}$, $r=10\,\Omega$, $R=200\,\Omega$. What values do $u_R=u_{BC}$ and $u_L=u_{AB}$ tend to?`, R`التمرين 4: $E=6\,\text{V}$ و$r=10\,\Omega$ و$R=200\,\Omega$. إلى أي قيم يؤول $u_R=u_{BC}$ و$u_L=u_{AB}$؟`),
          options: [
            ok(N(R`$u_R\to5{,}71\,\text{V}$ ; $u_L\to0{,}29\,\text{V}$`)),
            no(N(R`$u_R\to0{,}29\,\text{V}$ ; $u_L\to5{,}71\,\text{V}$`), L(R`Les valeurs sont inversées : la grande résistance $R$ prend la grande part.`, R`The values are swapped: the large resistance $R$ takes the large share.`, R`القيمتان معكوستان: المقاومة الكبيرة $R$ تأخذ النصيب الكبير.`), 'additivity'),
            no(same(R`$u_R\to6\,\text{V}$ ; $u_L\to0$`), L(R`Ce serait vrai pour une bobine pure ; ici $r=10\,\Omega$ garde $rI_P$.`, R`That would hold for a pure coil; here $r=10\,\Omega$ keeps $rI_P$.`, R`هذا صحيح لوشيعة مثالية؛ هنا $r=10\,\Omega$ تحتفظ بـ $rI_P$.`), 'coil-model'),
            no(N(R`$u_R\to5{,}71\,\text{V}$ ; $u_L\to0$`), L(R`La somme doit valoir $E=6\,\text{V}$ à chaque instant : il manque $0{,}29\,\text{V}$.`, R`The sum must equal $E=6\,\text{V}$ at every instant: $0.29\,\text{V}$ is missing.`, R`المجموع يجب أن يساوي $E=6\,\text{V}$ في كل لحظة: تنقص $0{,}29\,\text{V}$.`), 'regime')
          ], answer: 0,
          explanation: L(R`$I_P=\frac{6}{210}\approx28{,}6\,\text{mA}$ ; $u_R\to RI_P\approx5{,}71\,\text{V}$ et $u_L\to rI_P\approx0{,}29\,\text{V}$ ; la somme vaut bien $6\,\text{V}$.`, R`$I_P=\frac{6}{210}\approx28.6\,\text{mA}$; $u_R\to RI_P\approx5.71\,\text{V}$ and $u_L\to rI_P\approx0.29\,\text{V}$; the sum is indeed $6\,\text{V}$.`, R`$I_P=\frac{6}{210}\approx28{,}6\,\text{mA}$؛ $u_R\to RI_P\approx5{,}71\,\text{V}$ و$u_L\to rI_P\approx0{,}29\,\text{V}$؛ والمجموع يساوي فعلا $6\,\text{V}$.`) },
        { id: 'l9-a2', difficulty: 2, skill: L('$u_L$ à $t=\\tau$', '$u_L$ at $t=\\tau$', '$u_L$ عند $t=\\tau$'),
          stem: L(R`$E=6\,\text{V}$, $R=90\,\Omega$, $r=10\,\Omega$. Que vaut $u_L$ à $t=\tau$ ?`, R`$E=6\,\text{V}$, $R=90\,\Omega$, $r=10\,\Omega$. What is $u_L$ at $t=\tau$?`, R`$E=6\,\text{V}$ و$R=90\,\Omega$ و$r=10\,\Omega$. ما قيمة $u_L$ عند $t=\tau$؟`),
          options: [
            ok(N(R`$u_L\approx2{,}59\,\text{V}$`)),
            no(N(R`$u_L\approx2{,}21\,\text{V}$`), L(R`$0{,}37E$ vaut pour une bobine pure. Ici $u_L=0{,}6+5{,}4\,e^{-1}$.`, R`$0.37E$ holds for a pure coil. Here $u_L=0.6+5.4\,e^{-1}$.`, R`$0{,}37E$ صالحة لوشيعة مثالية. هنا $u_L=0{,}6+5{,}4\,e^{-1}$.`), 'coil-model'),
            no(N(R`$u_L\approx3{,}41\,\text{V}$`), L(R`C’est $u_R(\tau)=0{,}63\times5{,}4$, la tension de la résistance.`, R`That is $u_R(\tau)=0.63\times5.4$, the resistor’s voltage.`, R`هذا $u_R(\tau)=0{,}63\times5{,}4$، توتر الموصل الأومي.`), 'additivity'),
            no(N(R`$u_L=0{,}6\,\text{V}$`), L(R`$0{,}6\,\text{V}$ est la valeur finale, atteinte après environ $5\tau$.`, R`$0.6\,\text{V}$ is the final value, reached after about $5\tau$.`, R`$0{,}6\,\text{V}$ هي القيمة النهائية، تبلغ بعد حوالي $5\tau$.`), 'regime')
          ], answer: 0,
          explanation: L(R`$u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}=0{,}6+5{,}4\,e^{-1}\approx0{,}6+1{,}99\approx2{,}59\,\text{V}$. Vérification : $u_R(\tau)\approx3{,}41\,\text{V}$ et $2{,}59+3{,}41=6\,\text{V}$.`, R`$u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}=0.6+5.4\,e^{-1}\approx0.6+1.99\approx2.59\,\text{V}$. Check: $u_R(\tau)\approx3.41\,\text{V}$ and $2.59+3.41=6\,\text{V}$.`, R`$u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}=0{,}6+5{,}4\,e^{-1}\approx0{,}6+1{,}99\approx2{,}59\,\text{V}$. تحقق: $u_R(\tau)\approx3{,}41\,\text{V}$ و$2{,}59+3{,}41=6\,\text{V}$.`) }
      ],
      mastery: [
        { id: 'l9-m1', difficulty: 3, skill: L('Expression générale de $u_L$', 'General expression of $u_L$', 'التعبير العام لـ $u_L$'),
          stem: L(R`Quelle est l’expression de $u_L(t)$ pendant l’établissement, pour une bobine $(L,r)$ ?`, R`What is $u_L(t)$ during the build-up, for a coil $(L,r)$?`, R`ما تعبير $u_L(t)$ أثناء الإقامة بالنسبة لوشيعة $(L,r)$؟`),
          options: [
            ok(same(R`$u_L=\dfrac{rE}{R_T}+\dfrac{RE}{R_T}\,e^{-t/\tau}$`)),
            no(same(R`$u_L=E\,e^{-t/\tau}$`), L(R`Valable seulement pour $r=0$ : elle tend vers $0$, pas vers $rI_P$.`, R`Valid only for $r=0$: it tends to $0$, not to $rI_P$.`, R`صالح فقط لـ $r=0$: يؤول إلى $0$ وليس إلى $rI_P$.`), 'coil-model'),
            no(same(R`$u_L=\dfrac{rE}{R_T}\left(1-e^{-t/\tau}\right)$`), L(R`Cette expression part de $0$ ; or $u_L(0)=E$.`, R`This starts at $0$; but $u_L(0)=E$.`, R`هذا التعبير ينطلق من $0$؛ لكن $u_L(0)=E$.`), 'continuity'),
            no(same(R`$u_L=E-\dfrac{rE}{R_T}\,e^{-t/\tau}$`), L(R`Elle tendrait vers $E$ ; la valeur finale est $\frac{rE}{R_T}$.`, R`It would tend to $E$; the final value is $\frac{rE}{R_T}$.`, R`سيؤول إلى $E$؛ والقيمة النهائية $\frac{rE}{R_T}$.`), 'regime')
          ], answer: 0,
          explanation: L(R`$u_L=E-Ri=E-\frac{RE}{R_T}\left(1-e^{-t/\tau}\right)=\frac{(R_T-R)E}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$, et $R_T-R=r$. Contrôle : $u_L(0)=\frac{(r+R)E}{R_T}=E$ ✓, $u_L(\infty)=\frac{rE}{R_T}$ ✓.`, R`$u_L=E-Ri=E-\frac{RE}{R_T}\left(1-e^{-t/\tau}\right)=\frac{(R_T-R)E}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$, and $R_T-R=r$. Check: $u_L(0)=\frac{(r+R)E}{R_T}=E$ ✓, $u_L(\infty)=\frac{rE}{R_T}$ ✓.`, R`$u_L=E-Ri=E-\frac{RE}{R_T}\left(1-e^{-t/\tau}\right)=\frac{(R_T-R)E}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$، و$R_T-R=r$. تحقق: $u_L(0)=\frac{(r+R)E}{R_T}=E$ ✓، $u_L(\infty)=\frac{rE}{R_T}$ ✓.`) },
        { id: 'l9-m2', difficulty: 3, skill: L('Trouver $r$ avec $u_L$', 'Finding $r$ from $u_L$', 'إيجاد $r$ بواسطة $u_L$'),
          stem: L(R`$E=6\,\text{V}$, $R=90\,\Omega$. La courbe de $u_L$ se stabilise à $0{,}6\,\text{V}$. Que vaut $r$ ?`, R`$E=6\,\text{V}$, $R=90\,\Omega$. The $u_L$ curve levels off at $0.6\,\text{V}$. What is $r$?`, R`$E=6\,\text{V}$ و$R=90\,\Omega$. منحنى $u_L$ يستقر عند $0{,}6\,\text{V}$. ما قيمة $r$؟`),
          options: [
            ok(same(R`$r=10\,\Omega$`)),
            no(same(R`$r=9\,\Omega$`), L(R`$\frac{0{,}6}{6}\times90$ néglige $r$ dans $R_T$ ; il faut résoudre $\frac{r}{90+r}=0{,}1$.`, R`$\frac{0.6}{6}\times90$ neglects $r$ in $R_T$; solve $\frac{r}{90+r}=0.1$.`, R`$\frac{0{,}6}{6}\times90$ تهمل $r$ في $R_T$؛ يجب حل $\frac{r}{90+r}=0{,}1$.`), 'coil-model'),
            no(same(R`$r=0$`), L(R`Si $r=0$, $u_L$ tendrait vers $0$, pas vers $0{,}6\,\text{V}$.`, R`If $r=0$, $u_L$ would tend to $0$, not $0.6\,\text{V}$.`, R`لو كان $r=0$ لآل $u_L$ إلى $0$ وليس إلى $0{,}6\,\text{V}$.`), 'regime'),
            no(same(R`$r=100\,\Omega$`), L(R`$100\,\Omega$ est $R_T$, la résistance totale.`, R`$100\,\Omega$ is $R_T$, the total resistance.`, R`$100\,\Omega$ هي $R_T$، المقاومة الكلية.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`$u_{R,\infty}=6-0{,}6=5{,}4\,\text{V}$, donc $I_P=\frac{5{,}4}{90}=0{,}06\,\text{A}$ et $r=\frac{u_{L,\infty}}{I_P}=\frac{0{,}6}{0{,}06}=10\,\Omega$ (ou $\frac{r}{R}=\frac{0{,}6}{5{,}4}$).`, R`$u_{R,\infty}=6-0.6=5.4\,\text{V}$, so $I_P=\frac{5.4}{90}=0.06\,\text{A}$ and $r=\frac{u_{L,\infty}}{I_P}=\frac{0.6}{0.06}=10\,\Omega$ (or $\frac{r}{R}=\frac{0.6}{5.4}$).`, R`$u_{R,\infty}=6-0{,}6=5{,}4\,\text{V}$، إذن $I_P=\frac{5{,}4}{90}=0{,}06\,\text{A}$ و$r=\frac{u_{L,\infty}}{I_P}=\frac{0{,}6}{0{,}06}=10\,\Omega$ (أو $\frac{r}{R}=\frac{0{,}6}{5{,}4}$).`) }
      ]
    }
  };

  /* ───────── l10 · Trouver τ à partir de l’équation ───────── */
  S.concepts.l10 = {
    sci: L(
R`<p><strong>Activité : la méthode générale.</strong> Toute équation de premier ordre du cours peut se ranger sous la forme</p>
<p>$$a\,\frac{dy}{dt}+b\,y=c\qquad(a,\ b,\ c\ \text{constantes}),$$</p>
<p>où $y$ est $i$, $u_R$, $u_L$ (ou $u_C$ pour un circuit RC).</p>
<ol><li><strong>Ranger :</strong> mettre $y$ et $\frac{dy}{dt}$ du même côté, la constante de l’autre.</li>
<li><strong>Lire</strong> $a$ (devant la dérivée), $b$ (devant $y$), $c$ (le second membre).</li>
<li><strong>Diviser par $b$ :</strong> $\frac ab\frac{dy}{dt}+y=\frac cb$. Par comparaison avec $\tau\frac{dy}{dt}+y=y_\infty$ :</li></ol>
<p>$$\boxed{\tau=\frac ab}\qquad\boxed{y_\infty=\frac cb}\qquad m=\alpha=\frac1\tau=\frac ba.$$</p>
<p><strong>Pourquoi $y_\infty=\frac cb$ :</strong> en régime permanent $\frac{dy}{dt}=0$, il reste $b\,y_\infty=c$.</p>
<p><strong>Pourquoi $\tau=\frac ab$ :</strong> en remplaçant $y=Ae^{-mt}+B$, le coefficient de $e^{-mt}$ est $A(b-am)$ ; il doit s’annuler, donc $m=\frac ba$.</p>
<p><strong>À ne pas oublier.</strong></p>
<ul><li>Multiplier toute l’équation par un même nombre ne change ni $\tau$ ni $y_\infty$.</li>
<li>La valeur initiale $y(0)$ ne se lit <em>pas</em> dans l’équation : elle vient de la continuité de $i$.</li>
<li>$\tau$ doit être positif et en secondes : c’est un bon contrôle.</li>
<li>Pour un circuit RL, $a=L$ et $b=R_T$ quand l’équation est écrite sans division : on peut alors en tirer $L$ ou $R_T$.</li></ul>`,
R`<p><strong>Activity: the general method.</strong> Every first-order equation of the course can be put in the form</p>
<p>$$a\,\frac{dy}{dt}+b\,y=c\qquad(a,\ b,\ c\ \text{constants}),$$</p>
<p>where $y$ is $i$, $u_R$, $u_L$ (or $u_C$ for an RC circuit).</p>
<ol><li><strong>Arrange:</strong> put $y$ and $\frac{dy}{dt}$ on the same side, the constant on the other.</li>
<li><strong>Read</strong> $a$ (in front of the derivative), $b$ (in front of $y$), $c$ (the right-hand side).</li>
<li><strong>Divide by $b$:</strong> $\frac ab\frac{dy}{dt}+y=\frac cb$. Comparing with $\tau\frac{dy}{dt}+y=y_\infty$:</li></ol>
<p>$$\boxed{\tau=\frac ab}\qquad\boxed{y_\infty=\frac cb}\qquad m=\alpha=\frac1\tau=\frac ba.$$</p>
<p><strong>Why $y_\infty=\frac cb$:</strong> in steady state $\frac{dy}{dt}=0$, leaving $b\,y_\infty=c$.</p>
<p><strong>Why $\tau=\frac ab$:</strong> substituting $y=Ae^{-mt}+B$, the coefficient of $e^{-mt}$ is $A(b-am)$; it must vanish, so $m=\frac ba$.</p>
<p><strong>Remember.</strong></p>
<ul><li>Multiplying the whole equation by a number changes neither $\tau$ nor $y_\infty$.</li>
<li>The initial value $y(0)$ is <em>not</em> read from the equation: it comes from the continuity of $i$.</li>
<li>$\tau$ must be positive and in seconds: a good check.</li>
<li>For an RL circuit, $a=L$ and $b=R_T$ when the equation is written without dividing: $L$ or $R_T$ can then be read off.</li></ul>`,
R`<p><strong>نشاط: الطريقة العامة.</strong> كل معادلة من الرتبة الأولى في الدرس يمكن كتابتها على الشكل</p>
<p>$$a\,\frac{dy}{dt}+b\,y=c\qquad(a\text{ و}b\text{ و}c\ \text{ثوابت})،$$</p>
<p>حيث $y$ هو $i$ أو $u_R$ أو $u_L$ (أو $u_C$ في دارة RC).</p>
<ol><li><strong>رتب:</strong> ضع $y$ و$\frac{dy}{dt}$ في نفس الطرف والثابتة في الطرف الآخر.</li>
<li><strong>اقرأ</strong> $a$ (أمام المشتقة) و$b$ (أمام $y$) و$c$ (الطرف الثاني).</li>
<li><strong>اقسم على $b$:</strong> $\frac ab\frac{dy}{dt}+y=\frac cb$. وبالمقارنة مع $\tau\frac{dy}{dt}+y=y_\infty$:</li></ol>
<p>$$\boxed{\tau=\frac ab}\qquad\boxed{y_\infty=\frac cb}\qquad m=\alpha=\frac1\tau=\frac ba.$$</p>
<p><strong>لماذا $y_\infty=\frac cb$:</strong> في النظام الدائم $\frac{dy}{dt}=0$، فيبقى $b\,y_\infty=c$.</p>
<p><strong>لماذا $\tau=\frac ab$:</strong> بتعويض $y=Ae^{-mt}+B$ يكون معامل $e^{-mt}$ هو $A(b-am)$؛ يجب أن ينعدم، إذن $m=\frac ba$.</p>
<p><strong>تذكر.</strong></p>
<ul><li>ضرب كل المعادلة في نفس العدد لا يغير $\tau$ ولا $y_\infty$.</li>
<li>القيمة البدئية $y(0)$ <em>لا</em> تقرأ في المعادلة: تأتي من اتصال $i$.</li>
<li>يجب أن تكون $\tau$ موجبة وبالثانية: مراقبة جيدة.</li>
<li>في دارة RL يكون $a=L$ و$b=R_T$ عندما تكتب المعادلة دون قسمة: يمكن حينئذ استخراج $L$ أو $R_T$.</li></ul>`),
    child: L(
R`<p>Une équation de ce type, c’est une recette avec trois ingrédients : $a$, $b$, $c$. Pour connaître la vitesse du circuit, on fait « $a$ divisé par $b$ ». Pour connaître la valeur d’arrivée, on fait « $c$ divisé par $b$ ».</p>
<p>Le piège : la recette doit d’abord être bien rangée (dérivée et inconnue du même côté), sinon on lit de mauvais ingrédients.</p>`,
R`<p>An equation of this kind is a recipe with three ingredients: $a$, $b$, $c$. To know the circuit’s speed, do “$a$ divided by $b$”. To know the arrival value, do “$c$ divided by $b$”.</p>
<p>The trap: the recipe must first be tidied up (derivative and unknown on the same side), otherwise you read the wrong ingredients.</p>`,
R`<p>معادلة من هذا النوع وصفة بثلاثة مقادير: $a$ و$b$ و$c$. لمعرفة سرعة الدارة نحسب «$a$ مقسوما على $b$». ولمعرفة قيمة الوصول نحسب «$c$ مقسوما على $b$».</p>
<p>الفخ: يجب أولا ترتيب الوصفة (المشتقة والمجهول في نفس الطرف)، وإلا قرأنا مقادير خاطئة.</p>`),
    stages: {
      understand: [
        { id: 'l10-u1', difficulty: 1, skill: L('La règle $\\tau=\\frac ab$', 'The rule $\\tau=\\frac ab$', 'القاعدة $\\tau=\\frac ab$'),
          stem: L(R`Pour une équation $a\,\frac{dy}{dt}+b\,y=c$, quelle est la constante de temps ?`, R`For an equation $a\,\frac{dy}{dt}+b\,y=c$, what is the time constant?`, R`بالنسبة لمعادلة $a\,\frac{dy}{dt}+b\,y=c$، ما ثابتة الزمن؟`),
          options: [
            ok(same(R`$\tau=\dfrac ab$`)),
            no(same(R`$\tau=\dfrac ba$`), L(R`$\frac ba$ est $m=\frac1\tau$, en $\text{s}^{-1}$.`, R`$\frac ba$ is $m=\frac1\tau$, in $\text{s}^{-1}$.`, R`$\frac ba$ هو $m=\frac1\tau$ بالوحدة $\text{s}^{-1}$.`), 'tau-formula'),
            no(same(R`$\tau=a\,b$`), L(R`On divise l’équation par $b$ : le coefficient de la dérivée devient $\frac ab$.`, R`Divide the equation by $b$: the derivative’s coefficient becomes $\frac ab$.`, R`نقسم المعادلة على $b$: يصبح معامل المشتقة $\frac ab$.`), 'tau-formula'),
            no(same(R`$\tau=\dfrac cb$`), L(R`$\frac cb$ est la valeur finale $y_\infty$, pas un temps.`, R`$\frac cb$ is the final value $y_\infty$, not a time.`, R`$\frac cb$ هي القيمة النهائية $y_\infty$ وليست زمنا.`), 'regime')
          ], answer: 0,
          explanation: L(R`En divisant par $b$ : $\frac ab\frac{dy}{dt}+y=\frac cb$. Le coefficient de la dérivée est $\tau=\frac ab$.`, R`Dividing by $b$: $\frac ab\frac{dy}{dt}+y=\frac cb$. The derivative’s coefficient is $\tau=\frac ab$.`, R`بالقسمة على $b$: $\frac ab\frac{dy}{dt}+y=\frac cb$. معامل المشتقة هو $\tau=\frac ab$.`) },
        { id: 'l10-u2', difficulty: 1, skill: L('Calculer $\\tau$', 'Computing $\\tau$', 'حساب $\\tau$'),
          stem: L(R`$0{,}02\,\frac{di}{dt}+4\,i=1{,}2$. Que vaut $\tau$ ?`, R`$0.02\,\frac{di}{dt}+4\,i=1.2$. What is $\tau$?`, R`$0{,}02\,\frac{di}{dt}+4\,i=1{,}2$. ما قيمة $\tau$؟`),
          options: [
            ok(same(R`$\tau=5\,\text{ms}$`)),
            no(same(R`$\tau=200\,\text{s}$`), L(R`$\frac{4}{0{,}02}=200$ est $\frac ba=\frac1\tau$ (en $\text{s}^{-1}$).`, R`$\frac{4}{0.02}=200$ is $\frac ba=\frac1\tau$ (in $\text{s}^{-1}$).`, R`$\frac{4}{0{,}02}=200$ هو $\frac ba=\frac1\tau$ (بالوحدة $\text{s}^{-1}$).`), 'tau-formula'),
            no(N(R`$\tau=0{,}08\,\text{s}$`), L(R`$0{,}02\times4$ : il faut diviser, $\frac ab$.`, R`$0.02\times4$: divide instead, $\frac ab$.`, R`$0{,}02\times4$: يجب القسمة، $\frac ab$.`), 'tau-formula'),
            no(N(R`$\tau=0{,}3\,\text{s}$`), L(R`$\frac{1{,}2}{4}=0{,}3$ est $i_\infty$ en ampères, pas $\tau$.`, R`$\frac{1.2}{4}=0.3$ is $i_\infty$ in amperes, not $\tau$.`, R`$\frac{1{,}2}{4}=0{,}3$ هو $i_\infty$ بالأمبير وليس $\tau$.`), 'regime')
          ], answer: 0,
          explanation: N(R`$a=0{,}02$, $b=4$ : $\tau=\frac{0{,}02}{4}=5\times10^{-3}\,\text{s}=5\,\text{ms}$.`) },
        { id: 'l10-u3', difficulty: 1, skill: L('Valeur finale', 'Final value', 'القيمة النهائية'),
          stem: L(R`Dans la même équation $0{,}02\,\frac{di}{dt}+4\,i=1{,}2$, vers quelle valeur tend $i$ ?`, R`In the same equation $0.02\,\frac{di}{dt}+4\,i=1.2$, what value does $i$ tend to?`, R`في نفس المعادلة $0{,}02\,\frac{di}{dt}+4\,i=1{,}2$، إلى أي قيمة يؤول $i$؟`),
          options: [
            ok(N(R`$i_\infty=0{,}3\,\text{A}$`)),
            no(same(R`$i_\infty=60\,\text{A}$`), L(R`$\frac{1{,}2}{0{,}02}=60$ utilise $a$ ; en régime permanent la dérivée est nulle, il reste $4\,i=1{,}2$.`, R`$\frac{1.2}{0.02}=60$ uses $a$; in steady state the derivative is zero, leaving $4\,i=1.2$.`, R`$\frac{1{,}2}{0{,}02}=60$ تستعمل $a$؛ في النظام الدائم المشتقة منعدمة فيبقى $4\,i=1{,}2$.`), 'regime'),
            no(N(R`$i_\infty=1{,}2\,\text{A}$`), L(R`Il faut diviser $c$ par $b=4$.`, R`Divide $c$ by $b=4$.`, R`يجب قسمة $c$ على $b=4$.`), 'algebra'),
            no(same(R`$i_\infty=0$`), L(R`Le second membre n’est pas nul : le courant final non plus.`, R`The right-hand side is not zero: neither is the final current.`, R`الطرف الثاني غير منعدم: والتيار النهائي كذلك.`), 'regime')
          ], answer: 0,
          explanation: L(R`Régime permanent : $\frac{di}{dt}=0$, donc $4\,i_\infty=1{,}2$ et $i_\infty=\frac cb=0{,}3\,\text{A}$.`, R`Steady state: $\frac{di}{dt}=0$, so $4\,i_\infty=1.2$ and $i_\infty=\frac cb=0.3\,\text{A}$.`, R`النظام الدائم: $\frac{di}{dt}=0$، إذن $4\,i_\infty=1{,}2$ و$i_\infty=\frac cb=0{,}3\,\text{A}$.`) }
      ],
      apply: [
        { id: 'l10-a1', difficulty: 2, skill: L('Équation mal rangée', 'An untidy equation', 'معادلة غير مرتبة'),
          stem: L(R`Un exercice donne $\frac{di}{dt}=30-200\,i$ (unités SI). Que valent $\tau$ et $I_P$ ?`, R`An exercise gives $\frac{di}{dt}=30-200\,i$ (SI units). What are $\tau$ and $I_P$?`, R`يعطي تمرين $\frac{di}{dt}=30-200\,i$ (بالوحدات العالمية). ما قيمتا $\tau$ و$I_P$؟`),
          options: [
            ok(N(R`$\tau=5\,\text{ms}$ ; $I_P=0{,}15\,\text{A}$`)),
            no(same(R`$\tau=5\,\text{ms}$ ; $I_P=30\,\text{A}$`), L(R`$30$ est $c$ ; la valeur finale est $\frac cb=\frac{30}{200}$.`, R`$30$ is $c$; the final value is $\frac cb=\frac{30}{200}$.`, R`$30$ هو $c$؛ والقيمة النهائية $\frac cb=\frac{30}{200}$.`), 'regime'),
            no(N(R`$\tau=200\,\text{s}$ ; $I_P=0{,}15\,\text{A}$`), L(R`Après rangement, $a=1$ et $b=200$ : $\tau=\frac{1}{200}\,\text{s}$.`, R`After tidying, $a=1$ and $b=200$: $\tau=\frac{1}{200}\,\text{s}$.`, R`بعد الترتيب $a=1$ و$b=200$: $\tau=\frac{1}{200}\,\text{s}$.`), 'tau-formula'),
            no(N(R`$\tau=-5\,\text{ms}$ ; $I_P=-0{,}15\,\text{A}$`), L(R`On a lu $b=-200$ sans ranger : en passant $-200\,i$ à gauche, il devient $+200\,i$.`, R`$b=-200$ was read without tidying: moving $-200\,i$ to the left makes it $+200\,i$.`, R`قرأت $b=-200$ دون ترتيب: بنقل $-200\,i$ إلى اليسار يصبح $+200\,i$.`), 'sign')
          ], answer: 0,
          explanation: L(R`On range : $\frac{di}{dt}+200\,i=30$, donc $a=1$, $b=200$, $c=30$ : $\tau=\frac{1}{200}=5\,\text{ms}$ et $I_P=\frac{30}{200}=0{,}15\,\text{A}$.`, R`Tidy it up: $\frac{di}{dt}+200\,i=30$, so $a=1$, $b=200$, $c=30$: $\tau=\frac{1}{200}=5\,\text{ms}$ and $I_P=\frac{30}{200}=0.15\,\text{A}$.`, R`نرتب: $\frac{di}{dt}+200\,i=30$، إذن $a=1$ و$b=200$ و$c=30$: $\tau=\frac{1}{200}=5\,\text{ms}$ و$I_P=\frac{30}{200}=0{,}15\,\text{A}$.`) },
        { id: 'l10-a2', difficulty: 2, skill: L('Équation en $u_L$', 'An equation in $u_L$', 'معادلة بدلالة $u_L$'),
          stem: L(R`$0{,}05\,\frac{du_L}{dt}+25\,u_L=12{,}5$. Que valent $\tau$ et la valeur finale de $u_L$ ?`, R`$0.05\,\frac{du_L}{dt}+25\,u_L=12.5$. What are $\tau$ and the final value of $u_L$?`, R`$0{,}05\,\frac{du_L}{dt}+25\,u_L=12{,}5$. ما قيمتا $\tau$ والقيمة النهائية لـ $u_L$؟`),
          options: [
            ok(N(R`$\tau=2\,\text{ms}$ ; $u_L\to0{,}5\,\text{V}$`)),
            no(same(R`$\tau=2\,\text{ms}$ ; $u_L\to250\,\text{V}$`), L(R`$\frac{12{,}5}{0{,}05}=250$ divise par $a$ ; il faut diviser par $b=25$.`, R`$\frac{12.5}{0.05}=250$ divides by $a$; divide by $b=25$.`, R`$\frac{12{,}5}{0{,}05}=250$ تقسم على $a$؛ يجب القسمة على $b=25$.`), 'regime'),
            no(N(R`$\tau=500\,\text{s}$ ; $u_L\to0{,}5\,\text{V}$`), L(R`$\frac{25}{0{,}05}=500$ est $\frac1\tau$ en $\text{s}^{-1}$.`, R`$\frac{25}{0.05}=500$ is $\frac1\tau$ in $\text{s}^{-1}$.`, R`$\frac{25}{0{,}05}=500$ هو $\frac1\tau$ بالوحدة $\text{s}^{-1}$.`), 'tau-formula'),
            no(same(R`$\tau=2\,\text{ms}$ ; $u_L\to0$`), L(R`Le second membre $c=12{,}5\neq0$ : la bobine a une résistance, $u_L$ ne s’annule pas.`, R`The right-hand side $c=12.5\neq0$: the coil has a resistance, $u_L$ does not vanish.`, R`الطرف الثاني $c=12{,}5\neq0$: للوشيعة مقاومة، و$u_L$ لا ينعدم.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`$\tau=\frac{0{,}05}{25}=2\times10^{-3}\,\text{s}$ et $u_{L,\infty}=\frac{12{,}5}{25}=0{,}5\,\text{V}$. La même règle marche pour $i$, $u_R$ et $u_L$.`, R`$\tau=\frac{0.05}{25}=2\times10^{-3}\,\text{s}$ and $u_{L,\infty}=\frac{12.5}{25}=0.5\,\text{V}$. The same rule works for $i$, $u_R$ and $u_L$.`, R`$\tau=\frac{0{,}05}{25}=2\times10^{-3}\,\text{s}$ و$u_{L,\infty}=\frac{12{,}5}{25}=0{,}5\,\text{V}$. نفس القاعدة تصلح لـ $i$ و$u_R$ و$u_L$.`) }
      ],
      mastery: [
        { id: 'l10-m1', difficulty: 3, skill: L('Tirer les grandeurs du circuit', 'Extracting the circuit’s values', 'استخراج مقادير الدارة'),
          stem: L(R`L’équation $0{,}5\,\frac{di}{dt}+125\,i=6$ est écrite sous la forme $L\frac{di}{dt}+R_T\,i=E$. Que valent $\tau$ et $I_P$ ?`, R`The equation $0.5\,\frac{di}{dt}+125\,i=6$ is written in the form $L\frac{di}{dt}+R_T\,i=E$. What are $\tau$ and $I_P$?`, R`المعادلة $0{,}5\,\frac{di}{dt}+125\,i=6$ مكتوبة على الشكل $L\frac{di}{dt}+R_T\,i=E$. ما قيمتا $\tau$ و$I_P$؟`),
          options: [
            ok(same(R`$\tau=4\,\text{ms}$ ; $I_P=48\,\text{mA}$`)),
            no(same(R`$\tau=250\,\text{s}$ ; $I_P=48\,\text{mA}$`), L(R`$\frac{125}{0{,}5}=250\,\text{s}^{-1}$ est $m$ ; $\tau=\frac{0{,}5}{125}$.`, R`$\frac{125}{0.5}=250\,\text{s}^{-1}$ is $m$; $\tau=\frac{0.5}{125}$.`, R`$\frac{125}{0{,}5}=250\,\text{s}^{-1}$ هو $m$؛ و$\tau=\frac{0{,}5}{125}$.`), 'tau-formula'),
            no(same(R`$\tau=4\,\text{ms}$ ; $I_P=12\,\text{A}$`), L(R`$\frac{6}{0{,}5}=12$ divise par $L$ ; $I_P=\frac{E}{R_T}=\frac{6}{125}$.`, R`$\frac{6}{0.5}=12$ divides by $L$; $I_P=\frac{E}{R_T}=\frac{6}{125}$.`, R`$\frac{6}{0{,}5}=12$ تقسم على $L$؛ و$I_P=\frac{E}{R_T}=\frac{6}{125}$.`), 'regime'),
            no(same(R`$\tau=62{,}5\,\text{s}$ ; $I_P=48\,\text{mA}$`), L(R`$0{,}5\times125$ : il faut diviser.`, R`$0.5\times125$: divide instead.`, R`$0{,}5\times125$: يجب القسمة.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$a=L=0{,}5\,\text{H}$, $b=R_T=125\,\Omega$, $c=E=6\,\text{V}$ : $\tau=\frac{0{,}5}{125}=4\,\text{ms}$ et $I_P=\frac{6}{125}=0{,}048\,\text{A}=48\,\text{mA}$.`, R`$a=L=0.5\,\text{H}$, $b=R_T=125\,\Omega$, $c=E=6\,\text{V}$: $\tau=\frac{0.5}{125}=4\,\text{ms}$ and $I_P=\frac{6}{125}=0.048\,\text{A}=48\,\text{mA}$.`, R`$a=L=0{,}5\,\text{H}$ و$b=R_T=125\,\Omega$ و$c=E=6\,\text{V}$: $\tau=\frac{0{,}5}{125}=4\,\text{ms}$ و$I_P=\frac{6}{125}=0{,}048\,\text{A}=48\,\text{mA}$.`) },
        { id: 'l10-m2', difficulty: 3, skill: L('Équation écrite à l’envers', 'An equation written backwards', 'معادلة مكتوبة بالمقلوب'),
          stem: L(R`Un élève écrit $i=0{,}3-5\times10^{-3}\,\frac{di}{dt}$. Que vaut $\tau$ ?`, R`A student writes $i=0.3-5\times10^{-3}\,\frac{di}{dt}$. What is $\tau$?`, R`كتب تلميذ $i=0{,}3-5\times10^{-3}\,\frac{di}{dt}$. ما قيمة $\tau$؟`),
          options: [
            ok(same(R`$\tau=5\,\text{ms}$`)),
            no(same(R`$\tau=-5\,\text{ms}$`), L(R`Le signe moins disparaît au rangement : $5\times10^{-3}\frac{di}{dt}+i=0{,}3$. Une constante de temps est positive.`, R`The minus sign goes away when tidying: $5\times10^{-3}\frac{di}{dt}+i=0.3$. A time constant is positive.`, R`الإشارة السالبة تختفي عند الترتيب: $5\times10^{-3}\frac{di}{dt}+i=0{,}3$. ثابتة الزمن موجبة.`), 'sign'),
            no(same(R`$\tau=200\,\text{ms}$`), L(R`$\frac{1}{5\times10^{-3}}=200\,\text{s}^{-1}$, c’est $m$, et pas en millisecondes.`, R`$\frac{1}{5\times10^{-3}}=200\,\text{s}^{-1}$ is $m$, and not in milliseconds.`, R`$\frac{1}{5\times10^{-3}}=200\,\text{s}^{-1}$ هو $m$، وليس بالميلي ثانية.`), 'tau-formula'),
            no(L(R`On ne peut pas le savoir : l’équation n’a pas la bonne forme`, R`Impossible to tell: the equation is not in the right form`, R`لا يمكن معرفة ذلك: المعادلة ليست على الشكل الصحيح`), L(R`Il suffit de la ranger : passer le terme en $\frac{di}{dt}$ à gauche.`, R`Just tidy it: move the $\frac{di}{dt}$ term to the left.`, R`يكفي ترتيبها: نقل الحد $\frac{di}{dt}$ إلى اليسار.`), 'diff-equation')
          ], answer: 0,
          explanation: L(R`Rangement : $5\times10^{-3}\,\frac{di}{dt}+i=0{,}3$, donc $a=5\times10^{-3}$, $b=1$ : $\tau=5\,\text{ms}$ et $I_P=0{,}3\,\text{A}$.`, R`Tidied up: $5\times10^{-3}\,\frac{di}{dt}+i=0.3$, so $a=5\times10^{-3}$, $b=1$: $\tau=5\,\text{ms}$ and $I_P=0.3\,\text{A}$.`, R`بعد الترتيب: $5\times10^{-3}\,\frac{di}{dt}+i=0{,}3$، إذن $a=5\times10^{-3}$ و$b=1$: $\tau=5\,\text{ms}$ و$I_P=0{,}3\,\text{A}$.`) }
      ]
    }
  };
})(window.SUITES);
