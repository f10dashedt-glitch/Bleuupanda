/* Le dipôle RL · concepts l5–l7: discovering the differential equation in i, solving it with the notebook method
   (B and m from the equation, A from the initial condition), the time constant τ = L/R_T.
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

  /* ───────── l5 · Découvrir l’équation différentielle en i ───────── */
  S.concepts.l5 = {
    sci: L(
R`<p><strong>Le circuit (5-1).</strong> Un générateur idéal de f.é.m. $E$, un interrupteur K, une bobine $(L,r)$ et un conducteur ohmique $R$ sont en série. À $t=0$, on ferme K : c’est un <strong>échelon montant</strong> de tension. Le même courant $i$ traverse tous les dipôles.</p>
<p><strong>Activité : construire l’équation soi-même.</strong> Chaque étape a une raison.</p>
<ol><li><strong>Loi d’additivité des tensions</strong> (valable à chaque instant) : $E=u_L+u_R$.</li>
<li><strong>Exprimer chaque tension avec $i$ :</strong> loi d’Ohm $u_R=R\,i$ ; loi de la bobine $u_L=r\,i+L\frac{di}{dt}$.</li>
<li><strong>Remplacer :</strong> $E=r\,i+L\frac{di}{dt}+R\,i$.</li>
<li><strong>Regrouper les termes en $i$ :</strong> $L\frac{di}{dt}+(R+r)\,i=E$. On pose $R_T=R+r$, la résistance totale.</li>
<li><strong>Reconnaître la forme</strong> $a\frac{di}{dt}+b\,i=c$ avec $a=L$, $b=R_T$, $c=E$.</li>
<li><strong>Diviser par $b=R_T$</strong> pour faire apparaître la forme du cahier :</li></ol>
<p>$$i+\frac{L}{R_T}\,\frac{di}{dt}=\frac{E}{R_T}\qquad\text{soit}\qquad \tau\,\frac{di}{dt}+i=\frac{E}{R_T}\ \text{ avec }\ \tau=\frac{L}{R_T}.$$</p>
<p><strong>D’où vient chaque terme ?</strong></p>
<ul><li>$L\frac{di}{dt}$ : la bobine qui s’oppose à la montée du courant ;</li>
<li>$R_T\,i$ : les deux résistances, celle du fil de la bobine et celle du conducteur ohmique ;</li>
<li>$E$ : la tension qui « pousse » le courant ; c’est le second membre, constant.</li></ul>
<p><strong>Pourquoi c’est une équation différentielle :</strong> elle relie $i$ et sa dérivée à chaque instant. Elle est du premier ordre, à coefficients constants.</p>
<p><strong>Contrôle d’unités :</strong> $L\frac{di}{dt}$ est en $\text{H}\cdot\text{A}\cdot\text{s}^{-1}=\text{V}$, comme $R_Ti$ et $E$ ✓.</p>
<p><strong>Erreurs fréquentes :</strong> oublier $r$ (écrire $R$ au lieu de $R_T$) ; écrire $L\,i$ au lieu de $L\frac{di}{dt}$ ; mettre $0$ au second membre alors que le générateur est branché.</p>`,
R`<p><strong>The circuit (5-1).</strong> An ideal source of e.m.f. $E$, a switch K, a coil $(L,r)$ and a resistor $R$ are in series. At $t=0$ K is closed: a <strong>rising step</strong> of voltage. The same current $i$ flows through every component.</p>
<p><strong>Activity: build the equation yourself.</strong> Every step has a reason.</p>
<ol><li><strong>Voltage addition law</strong> (true at every instant): $E=u_L+u_R$.</li>
<li><strong>Write each voltage in terms of $i$:</strong> Ohm’s law $u_R=R\,i$; coil law $u_L=r\,i+L\frac{di}{dt}$.</li>
<li><strong>Substitute:</strong> $E=r\,i+L\frac{di}{dt}+R\,i$.</li>
<li><strong>Collect the terms in $i$:</strong> $L\frac{di}{dt}+(R+r)\,i=E$. Set $R_T=R+r$, the total resistance.</li>
<li><strong>Recognise the form</strong> $a\frac{di}{dt}+b\,i=c$ with $a=L$, $b=R_T$, $c=E$.</li>
<li><strong>Divide by $b=R_T$</strong> to get the notebook’s form:</li></ol>
<p>$$i+\frac{L}{R_T}\,\frac{di}{dt}=\frac{E}{R_T}\qquad\text{i.e.}\qquad \tau\,\frac{di}{dt}+i=\frac{E}{R_T}\ \text{ with }\ \tau=\frac{L}{R_T}.$$</p>
<p><strong>Where does each term come from?</strong></p>
<ul><li>$L\frac{di}{dt}$: the coil opposing the rise of current;</li>
<li>$R_T\,i$: the two resistances, the coil’s wire and the resistor;</li>
<li>$E$: the voltage “pushing” the current; it is the constant right-hand side.</li></ul>
<p><strong>Why it is a differential equation:</strong> it links $i$ and its derivative at every instant. It is first order with constant coefficients.</p>
<p><strong>Unit check:</strong> $L\frac{di}{dt}$ is in $\text{H}\cdot\text{A}\cdot\text{s}^{-1}=\text{V}$, like $R_Ti$ and $E$ ✓.</p>
<p><strong>Common mistakes:</strong> forgetting $r$ (writing $R$ instead of $R_T$); writing $L\,i$ instead of $L\frac{di}{dt}$; putting $0$ on the right-hand side while the generator is connected.</p>`,
R`<p><strong>الدارة (5-1).</strong> مولد مثالي قوته الكهرمحركة $E$ وقاطع تيار K ووشيعة $(L,r)$ وموصل أومي $R$ مركبة على التوالي. عند $t=0$ نغلق K: إنها <strong>رتبة توتر صاعدة</strong>. نفس التيار $i$ يعبر كل ثنائيات القطب.</p>
<p><strong>نشاط: ابن المعادلة بنفسك.</strong> لكل خطوة سبب.</p>
<ol><li><strong>قانون إضافية التوترات</strong> (صالح في كل لحظة): $E=u_L+u_R$.</li>
<li><strong>عبر عن كل توتر بدلالة $i$:</strong> قانون أوم $u_R=R\,i$؛ قانون الوشيعة $u_L=r\,i+L\frac{di}{dt}$.</li>
<li><strong>عوض:</strong> $E=r\,i+L\frac{di}{dt}+R\,i$.</li>
<li><strong>اجمع الحدود التي فيها $i$:</strong> $L\frac{di}{dt}+(R+r)\,i=E$. نضع $R_T=R+r$، المقاومة الكلية.</li>
<li><strong>تعرف على الشكل</strong> $a\frac{di}{dt}+b\,i=c$ مع $a=L$ و$b=R_T$ و$c=E$.</li>
<li><strong>اقسم على $b=R_T$</strong> لتظهر صيغة الدفتر:</li></ol>
<p>$$i+\frac{L}{R_T}\,\frac{di}{dt}=\frac{E}{R_T}\qquad\text{أي}\qquad \tau\,\frac{di}{dt}+i=\frac{E}{R_T}\ \text{ مع }\ \tau=\frac{L}{R_T}.$$</p>
<p><strong>من أين يأتي كل حد؟</strong></p>
<ul><li>$L\frac{di}{dt}$: الوشيعة التي تمانع صعود التيار؛</li>
<li>$R_T\,i$: المقاومتان، مقاومة سلك الوشيعة ومقاومة الموصل الأومي؛</li>
<li>$E$: التوتر الذي «يدفع» التيار؛ إنه الطرف الثاني الثابت.</li></ul>
<p><strong>لماذا هي معادلة تفاضلية:</strong> تربط $i$ ومشتقته في كل لحظة. إنها من الرتبة الأولى بمعاملات ثابتة.</p>
<p><strong>مراقبة الوحدات:</strong> $L\frac{di}{dt}$ وحدته $\text{H}\cdot\text{A}\cdot\text{s}^{-1}=\text{V}$، مثل $R_Ti$ و$E$ ✓.</p>
<p><strong>أخطاء شائعة:</strong> نسيان $r$ (كتابة $R$ عوض $R_T$)؛ كتابة $L\,i$ عوض $L\frac{di}{dt}$؛ وضع $0$ في الطرف الثاني والمولد موصول.</p>`),
    child: L(
R`<p>Le générateur fournit une « poussée » $E$. Cette poussée se partage à chaque instant entre deux choses : vaincre les résistances ($R_T\,i$) et vaincre la bobine qui refuse que le courant change ($L\frac{di}{dt}$).</p>
<p>Au début, le courant est nul : toute la poussée sert à faire monter le courant. À la fin, le courant ne change plus : toute la poussée sert aux résistances. L’équation dit simplement : <em>poussée = part de la bobine + part des résistances</em>.</p>`,
R`<p>The generator provides a “push” $E$. At every instant this push is shared between two jobs: overcoming the resistances ($R_T\,i$) and overcoming the coil, which refuses to let the current change ($L\frac{di}{dt}$).</p>
<p>At the start the current is zero: the whole push goes into raising the current. At the end the current no longer changes: the whole push goes to the resistances. The equation just says: <em>push = coil’s share + resistances’ share</em>.</p>`,
R`<p>المولد يعطي «دفعة» $E$. تتقاسم هذه الدفعة في كل لحظة مهمتين: التغلب على المقاومات ($R_T\,i$) والتغلب على الوشيعة التي ترفض تغير التيار ($L\frac{di}{dt}$).</p>
<p>في البداية التيار منعدم: كل الدفعة تذهب لرفع التيار. وفي النهاية لم يعد التيار يتغير: كل الدفعة تذهب للمقاومات. المعادلة تقول ببساطة: <em>الدفعة = نصيب الوشيعة + نصيب المقاومات</em>.</p>`),
    stages: {
      understand: [
        { id: 'l5-u1', difficulty: 1, skill: L('Étape 1 : la loi de départ', 'Step 1: the starting law', 'الخطوة 1: القانون المنطلق'),
          stem: L(R`Pour établir l’équation différentielle du circuit $(E,\,K,\,(L,r),\,R)$ en série, quelle relation écrit-on en premier ?`, R`To set up the differential equation of the series circuit $(E,\,K,\,(L,r),\,R)$, which relation do you write first?`, R`لإثبات المعادلة التفاضلية للدارة $(E,\,K,\,(L,r),\,R)$ على التوالي، ما العلاقة التي نكتبها أولا؟`),
          options: [
            ok(L(R`La loi d’additivité des tensions : $E=u_L+u_R$`, R`The voltage addition law: $E=u_L+u_R$`, R`قانون إضافية التوترات: $E=u_L+u_R$`)),
            no(L(R`$E=u_L-u_R$`, R`$E=u_L-u_R$`, R`$E=u_L-u_R$`), L(R`En série et en convention récepteur, les tensions des récepteurs s’ajoutent.`, R`In series and in receiver convention, the receivers’ voltages add up.`, R`على التوالي وفي اصطلاح مستقبل، تضاف توترات المستقبلات.`), 'additivity'),
            no(L(R`$E=u_L$ seulement`, R`$E=u_L$ only`, R`$E=u_L$ فقط`), L(R`C’est vrai seulement à $t=0$, quand $i=0$ ; en général $u_R=Ri\neq0$.`, R`That holds only at $t=0$, when $i=0$; in general $u_R=Ri\neq0$.`, R`هذا صحيح فقط عند $t=0$ عندما $i=0$؛ وعموما $u_R=Ri\neq0$.`), 'additivity'),
            no(L(R`$u_L=u_R$`, R`$u_L=u_R$`, R`$u_L=u_R$`), L(R`Rien n’impose l’égalité des deux tensions ; c’est leur somme qui vaut $E$.`, R`Nothing forces the two voltages to be equal; it is their sum that equals $E$.`, R`لا شيء يفرض تساوي التوترين؛ مجموعهما هو الذي يساوي $E$.`), 'additivity')
          ], answer: 0,
          explanation: L(R`On part toujours de la loi d’additivité des tensions, vraie à chaque instant : $E=u_L+u_R$.`, R`Always start from the voltage addition law, true at every instant: $E=u_L+u_R$.`, R`ننطلق دائما من قانون إضافية التوترات الصالح في كل لحظة: $E=u_L+u_R$.`) },
        { id: 'l5-u2', difficulty: 1, skill: L('Étape 2 : remplacer les tensions', 'Step 2: substituting the voltages', 'الخطوة 2: تعويض التوترات'),
          stem: L(R`En remplaçant $u_R$ et $u_L$ par leurs expressions en fonction de $i$, qu’obtient-on ?`, R`Substituting $u_R$ and $u_L$ by their expressions in terms of $i$, what do you get?`, R`بتعويض $u_R$ و$u_L$ بتعبيريهما بدلالة $i$، ماذا نحصل؟`),
          options: [
            ok(same(R`$E=r\,i+L\,\dfrac{di}{dt}+R\,i$`)),
            no(same(R`$E=L\,\dfrac{di}{dt}+R\,i$`), L(R`La bobine est réelle : sa tension contient aussi $r\,i$.`, R`The coil is real: its voltage also contains $r\,i$.`, R`الوشيعة حقيقية: توترها يحتوي أيضا على $r\,i$.`), 'coil-model'),
            no(same(R`$E=L\,i+(R+r)\,\dfrac{di}{dt}$`), L(R`$L$ multiplie $\frac{di}{dt}$ et les résistances multiplient $i$, pas l’inverse.`, R`$L$ multiplies $\frac{di}{dt}$ and the resistances multiply $i$, not the reverse.`, R`$L$ تضرب $\frac{di}{dt}$ والمقاومات تضرب $i$، وليس العكس.`), 'derivative-relation'),
            no(same(R`$E=r\,i+L\,\dfrac{di}{dt}-R\,i$`), L(R`$u_R=+Ri$ en convention récepteur, et les tensions s’ajoutent.`, R`$u_R=+Ri$ in receiver convention, and the voltages add.`, R`$u_R=+Ri$ في اصطلاح مستقبل، والتوترات تضاف.`), 'additivity')
          ], answer: 0,
          explanation: L(R`$u_R=Ri$ (loi d’Ohm) et $u_L=ri+L\frac{di}{dt}$ (loi de la bobine) : $E=ri+L\frac{di}{dt}+Ri$.`, R`$u_R=Ri$ (Ohm’s law) and $u_L=ri+L\frac{di}{dt}$ (coil law): $E=ri+L\frac{di}{dt}+Ri$.`, R`$u_R=Ri$ (قانون أوم) و$u_L=ri+L\frac{di}{dt}$ (قانون الوشيعة): $E=ri+L\frac{di}{dt}+Ri$.`) },
        { id: 'l5-u3', difficulty: 1, skill: L('Étape 3 : identifier $a$, $b$, $c$', 'Step 3: identifying $a$, $b$, $c$', 'الخطوة 3: تحديد $a$ و$b$ و$c$'),
          stem: L(R`On regroupe l’équation sous la forme $a\,\frac{di}{dt}+b\,i=c$. Que valent $a$, $b$ et $c$ ?`, R`The equation is put in the form $a\,\frac{di}{dt}+b\,i=c$. What are $a$, $b$ and $c$?`, R`نكتب المعادلة على الشكل $a\,\frac{di}{dt}+b\,i=c$. ما قيم $a$ و$b$ و$c$؟`),
          options: [
            ok(same(R`$a=L$ ; $b=R+r$ ; $c=E$`)),
            no(same(R`$a=L$ ; $b=R$ ; $c=E$`), L(R`Les deux termes $ri$ et $Ri$ se regroupent : $b=R+r=R_T$.`, R`The two terms $ri$ and $Ri$ combine: $b=R+r=R_T$.`, R`الحدان $ri$ و$Ri$ يجمعان: $b=R+r=R_T$.`), 'coil-model'),
            no(same(R`$a=R+r$ ; $b=L$ ; $c=E$`), L(R`$a$ est le coefficient de la dérivée : c’est $L$.`, R`$a$ is the coefficient of the derivative: it is $L$.`, R`$a$ هو معامل المشتقة: إنه $L$.`), 'diff-equation'),
            no(same(R`$a=L$ ; $b=R+r$ ; $c=0$`), L(R`Le générateur est branché pendant l’établissement : le second membre est $E$.`, R`The generator is connected during the build-up: the right-hand side is $E$.`, R`المولد موصول أثناء الإقامة: الطرف الثاني هو $E$.`), 'diff-equation')
          ], answer: 0,
          explanation: L(R`$L\frac{di}{dt}+(R+r)\,i=E$ : $a=L$, $b=R+r=R_T$, $c=E$.`, R`$L\frac{di}{dt}+(R+r)\,i=E$: $a=L$, $b=R+r=R_T$, $c=E$.`, R`$L\frac{di}{dt}+(R+r)\,i=E$: $a=L$ و$b=R+r=R_T$ و$c=E$.`) }
      ],
      apply: [
        { id: 'l5-a1', difficulty: 2, skill: L('Équation avec des valeurs', 'The equation with numbers', 'المعادلة بقيم عددية'),
          stem: L(R`$E=12\,\text{V}$, $L=0{,}2\,\text{H}$, $r=4\,\Omega$, $R=36\,\Omega$. Quelle est l’équation différentielle vérifiée par $i$ ?`, R`$E=12\,\text{V}$, $L=0.2\,\text{H}$, $r=4\,\Omega$, $R=36\,\Omega$. Which differential equation does $i$ satisfy?`, R`$E=12\,\text{V}$ و$L=0{,}2\,\text{H}$ و$r=4\,\Omega$ و$R=36\,\Omega$. ما المعادلة التفاضلية التي يحققها $i$؟`),
          options: [
            ok(N(R`$0{,}2\,\dfrac{di}{dt}+40\,i=12$`)),
            no(N(R`$0{,}2\,\dfrac{di}{dt}+36\,i=12$`), L(R`Il manque la résistance de la bobine : $R_T=36+4=40\,\Omega$.`, R`The coil’s resistance is missing: $R_T=36+4=40\,\Omega$.`, R`تنقص مقاومة الوشيعة: $R_T=36+4=40\,\Omega$.`), 'coil-model'),
            no(N(R`$40\,\dfrac{di}{dt}+0{,}2\,i=12$`), L(R`Les coefficients sont inversés : $L$ va devant la dérivée.`, R`The coefficients are swapped: $L$ goes in front of the derivative.`, R`المعاملان معكوسان: $L$ أمام المشتقة.`), 'diff-equation'),
            no(N(R`$0{,}2\,\dfrac{di}{dt}+40\,i=0$`), L(R`Le générateur est présent : le second membre vaut $E=12\,\text{V}$.`, R`The generator is present: the right-hand side is $E=12\,\text{V}$.`, R`المولد موجود: الطرف الثاني يساوي $E=12\,\text{V}$.`), 'diff-equation')
          ], answer: 0,
          explanation: L(R`$L\frac{di}{dt}+(R+r)\,i=E$ avec $R+r=40\,\Omega$ : $0{,}2\,\frac{di}{dt}+40\,i=12$.`, R`$L\frac{di}{dt}+(R+r)\,i=E$ with $R+r=40\,\Omega$: $0.2\,\frac{di}{dt}+40\,i=12$.`, R`$L\frac{di}{dt}+(R+r)\,i=E$ مع $R+r=40\,\Omega$: $0{,}2\,\frac{di}{dt}+40\,i=12$.`) },
        { id: 'l5-a2', difficulty: 2, skill: L('Forme du cahier', 'The notebook form', 'صيغة الدفتر'),
          stem: L(R`On divise $0{,}2\,\frac{di}{dt}+40\,i=12$ par $40$. Quelle équation obtient-on ?`, R`Divide $0.2\,\frac{di}{dt}+40\,i=12$ by $40$. Which equation do you get?`, R`نقسم $0{,}2\,\frac{di}{dt}+40\,i=12$ على $40$. ما المعادلة التي نحصل عليها؟`),
          options: [
            ok(N(R`$5\times10^{-3}\,\dfrac{di}{dt}+i=0{,}3$`)),
            no(N(R`$200\,\dfrac{di}{dt}+i=0{,}3$`), L(R`$\frac{0{,}2}{40}=5\times10^{-3}$, pas $\frac{40}{0{,}2}$.`, R`$\frac{0.2}{40}=5\times10^{-3}$, not $\frac{40}{0.2}$.`, R`$\frac{0{,}2}{40}=5\times10^{-3}$ وليس $\frac{40}{0{,}2}$.`), 'algebra'),
            no(N(R`$5\times10^{-3}\,\dfrac{di}{dt}+i=12$`), L(R`On divise <em>tous</em> les termes, y compris le second membre : $\frac{12}{40}=0{,}3$.`, R`Divide <em>every</em> term, including the right-hand side: $\frac{12}{40}=0.3$.`, R`نقسم <em>كل</em> الحدود بما فيها الطرف الثاني: $\frac{12}{40}=0{,}3$.`), 'algebra'),
            no(N(R`$0{,}2\,\dfrac{di}{dt}+i=0{,}3$`), L(R`Le coefficient de la dérivée doit aussi être divisé par $40$.`, R`The derivative’s coefficient must also be divided by $40$.`, R`معامل المشتقة يجب أن يقسم أيضا على $40$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{0{,}2}{40}=5\times10^{-3}\,\text{s}$ et $\frac{12}{40}=0{,}3\,\text{A}$ : $5\times10^{-3}\,\frac{di}{dt}+i=0{,}3$. Le coefficient de la dérivée est $\tau=5\,\text{ms}$, le second membre est le courant final $0{,}3\,\text{A}$.`, R`$\frac{0.2}{40}=5\times10^{-3}\,\text{s}$ and $\frac{12}{40}=0.3\,\text{A}$: $5\times10^{-3}\,\frac{di}{dt}+i=0.3$. The derivative’s coefficient is $\tau=5\,\text{ms}$; the right-hand side is the final current $0.3\,\text{A}$.`, R`$\frac{0{,}2}{40}=5\times10^{-3}\,\text{s}$ و$\frac{12}{40}=0{,}3\,\text{A}$: $5\times10^{-3}\,\frac{di}{dt}+i=0{,}3$. معامل المشتقة هو $\tau=5\,\text{ms}$، والطرف الثاني هو التيار النهائي $0{,}3\,\text{A}$.`) }
      ],
      mastery: [
        { id: 'l5-m1', difficulty: 3, skill: L('Dimension de $\\frac{L}{R_T}$', 'Dimension of $\\frac{L}{R_T}$', 'بعد $\\frac{L}{R_T}$'),
          stem: L(R`Dans $\frac{L}{R_T}\frac{di}{dt}+i=\frac{E}{R_T}$, quelle est la dimension de $\frac{L}{R_T}$ ?`, R`In $\frac{L}{R_T}\frac{di}{dt}+i=\frac{E}{R_T}$, what is the dimension of $\frac{L}{R_T}$?`, R`في $\frac{L}{R_T}\frac{di}{dt}+i=\frac{E}{R_T}$، ما بعد $\frac{L}{R_T}$؟`),
          options: [
            ok(L(R`Un temps (en secondes)`, R`A time (in seconds)`, R`زمن (بالثانية)`)),
            no(L(R`Sans dimension`, R`Dimensionless`, R`بدون بعد`), L(R`$\frac{L}{R_T}\frac{di}{dt}$ doit être une intensité ; or $\frac{di}{dt}$ est en $\text{A}\cdot\text{s}^{-1}$ : il faut multiplier par des secondes.`, R`$\frac{L}{R_T}\frac{di}{dt}$ must be a current; $\frac{di}{dt}$ is in $\text{A}\cdot\text{s}^{-1}$, so you must multiply by seconds.`, R`$\frac{L}{R_T}\frac{di}{dt}$ يجب أن يكون شدة تيار؛ و$\frac{di}{dt}$ وحدته $\text{A}\cdot\text{s}^{-1}$: يجب الضرب في ثوان.`), 'tau-formula'),
            no(L(R`Une intensité (en ampères)`, R`A current (in amperes)`, R`شدة تيار (بالأمبير)`), L(R`C’est $\frac{E}{R_T}$ qui est une intensité. $\frac L{R_T}$ multiplie une dérivée.`, R`It is $\frac{E}{R_T}$ that is a current. $\frac L{R_T}$ multiplies a derivative.`, R`$\frac{E}{R_T}$ هو شدة التيار. $\frac L{R_T}$ يضرب مشتقة.`), 'tau-formula'),
            no(L(R`L’inverse d’un temps ($\text{s}^{-1}$)`, R`The reciprocal of a time ($\text{s}^{-1}$)`, R`مقلوب زمن ($\text{s}^{-1}$)`), L(R`C’est $\frac{R_T}{L}=m$ qui est en $\text{s}^{-1}$.`, R`It is $\frac{R_T}{L}=m$ that is in $\text{s}^{-1}$.`, R`$\frac{R_T}{L}=m$ هو الذي وحدته $\text{s}^{-1}$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`Chaque terme est une intensité. $\frac{L}{R_T}\cdot\frac{di}{dt}$ en ampères impose $\frac{L}{R_T}$ en secondes : $[L]/[R]=\frac{\text{V}\cdot\text{s}\cdot\text{A}^{-1}}{\text{V}\cdot\text{A}^{-1}}=\text{s}$. C’est la constante de temps $\tau$.`, R`Every term is a current. $\frac{L}{R_T}\cdot\frac{di}{dt}$ in amperes forces $\frac{L}{R_T}$ in seconds: $[L]/[R]=\frac{\text{V}\cdot\text{s}\cdot\text{A}^{-1}}{\text{V}\cdot\text{A}^{-1}}=\text{s}$. It is the time constant $\tau$.`, R`كل حد شدة تيار. $\frac{L}{R_T}\cdot\frac{di}{dt}$ بالأمبير يفرض أن يكون $\frac{L}{R_T}$ بالثانية: $[L]/[R]=\frac{\text{V}\cdot\text{s}\cdot\text{A}^{-1}}{\text{V}\cdot\text{A}^{-1}}=\text{s}$. إنها ثابتة الزمن $\tau$.`) },
        { id: 'l5-m2', difficulty: 3, skill: L('Deux résistances en série', 'Two resistors in series', 'موصلان أوميان على التوالي'),
          stem: L(R`Le circuit comporte $E=10\,\text{V}$, une bobine ($L=0{,}5\,\text{H}$, $r=10\,\Omega$) et deux conducteurs ohmiques $R_1=30\,\Omega$ et $R_2=60\,\Omega$, tous en série. Quelle équation vérifie $i$ ?`, R`The circuit has $E=10\,\text{V}$, a coil ($L=0.5\,\text{H}$, $r=10\,\Omega$) and two resistors $R_1=30\,\Omega$ and $R_2=60\,\Omega$, all in series. Which equation does $i$ satisfy?`, R`تحتوي الدارة على $E=10\,\text{V}$ ووشيعة ($L=0{,}5\,\text{H}$ و$r=10\,\Omega$) وموصلين أوميين $R_1=30\,\Omega$ و$R_2=60\,\Omega$، كلها على التوالي. ما المعادلة التي يحققها $i$؟`),
          options: [
            ok(N(R`$0{,}5\,\dfrac{di}{dt}+100\,i=10$`)),
            no(N(R`$0{,}5\,\dfrac{di}{dt}+90\,i=10$`), L(R`$90\,\Omega=R_1+R_2$ : il manque $r$. Toutes les résistances en série s’ajoutent.`, R`$90\,\Omega=R_1+R_2$: $r$ is missing. All series resistances add.`, R`$90\,\Omega=R_1+R_2$: تنقص $r$. كل المقاومات على التوالي تجمع.`), 'coil-model'),
            no(N(R`$0{,}5\,\dfrac{di}{dt}+30\,i=10$`), L(R`Les deux conducteurs ohmiques sont parcourus par $i$ : il faut les compter tous les deux.`, R`Both resistors carry $i$: both must be counted.`, R`الموصلان الأوميان يعبرهما $i$: يجب حسابهما معا.`), 'additivity'),
            no(N(R`$0{,}5\,\dfrac{di}{dt}+100\,i=0$`), L(R`Le générateur est branché : second membre $E=10\,\text{V}$.`, R`The generator is connected: right-hand side $E=10\,\text{V}$.`, R`المولد موصول: الطرف الثاني $E=10\,\text{V}$.`), 'diff-equation')
          ], answer: 0,
          explanation: L(R`$E=u_L+u_{R_1}+u_{R_2}=ri+L\frac{di}{dt}+R_1i+R_2i$, donc $L\frac{di}{dt}+(r+R_1+R_2)\,i=E$ : $0{,}5\,\frac{di}{dt}+100\,i=10$. La méthode ne change pas : seule $R_T$ change.`, R`$E=u_L+u_{R_1}+u_{R_2}=ri+L\frac{di}{dt}+R_1i+R_2i$, so $L\frac{di}{dt}+(r+R_1+R_2)\,i=E$: $0.5\,\frac{di}{dt}+100\,i=10$. The method is the same: only $R_T$ changes.`, R`$E=u_L+u_{R_1}+u_{R_2}=ri+L\frac{di}{dt}+R_1i+R_2i$، إذن $L\frac{di}{dt}+(r+R_1+R_2)\,i=E$: $0{,}5\,\frac{di}{dt}+100\,i=10$. الطريقة لا تتغير: $R_T$ وحدها تتغير.`) }
      ]
    }
  };

  /* ───────── l6 · Résoudre : i = A e^{-mt} + B ───────── */
  S.concepts.l6 = {
    sci: L(
R`<p><strong>Forme admise (cahier).</strong> La solution de $i+\frac{L}{R_T}\frac{di}{dt}=\frac{E}{R_T}$ s’écrit $i(t)=A\,e^{-mt}+B$, où $A$, $B$ et $m$ sont des constantes. Le cours l’écrit $Ae^{-\alpha t}+B$ : $m$ et $\alpha$ désignent la même constante.</p>
<p><strong>1. On détermine $B$ et $m$ avec l’équation différentielle.</strong> $\frac{di}{dt}=-mA\,e^{-mt}$. On remplace :</p>
<p>$$A\,e^{-mt}+B+\frac{L}{R_T}\left(-mA\,e^{-mt}\right)=\frac{E}{R_T}\iff A\,e^{-mt}\left(1-\frac{mL}{R_T}\right)+B=\frac{E}{R_T}.$$</p>
<p>Cette égalité est vraie <strong>pour tout $t$</strong>. Or $e^{-mt}$ varie avec $t$ alors que les autres termes sont constants : le coefficient de $e^{-mt}$ doit être nul ($A\neq0$), et il reste l’égalité des constantes.</p>
<ul><li>$1-\frac{mL}{R_T}=0\iff m=\frac{R_T}{L}=\frac1\tau$ ;</li>
<li>$B=\frac{E}{R_T}=I_P$ : le courant du régime permanent.</li></ul>
<p><strong>2. On détermine $A$ avec la condition initiale.</strong> Avant la fermeture, $i=0$. Le courant qui traverse une bobine est <strong>continu</strong> (il ne peut pas sauter) : $i(0)=0$. Donc $A+B=0$, soit $A=-\frac{E}{R_T}$.</p>
<p><strong>Solution.</strong></p>
<p>$$i(t)=\frac{E}{R_T}\left(1-e^{-t/\tau}\right),\qquad \tau=\frac{L}{R_T},\quad I_P=\frac{E}{R_T}.$$</p>
<p><strong>Contrôles.</strong> $i(0)=0$ ✓ ; $t\to+\infty$ : $i\to\frac{E}{R_T}$ ✓, la valeur trouvée en régime permanent avec $\frac{di}{dt}=0$.</p>
<p><strong>Pourquoi $A$ ne sort pas de l’équation :</strong> toute valeur de $A$ vérifie l’équation ; c’est l’état du circuit à $t=0$ qui choisit la bonne courbe.</p>`,
R`<p><strong>Assumed form (notebook).</strong> The solution of $i+\frac{L}{R_T}\frac{di}{dt}=\frac{E}{R_T}$ is written $i(t)=A\,e^{-mt}+B$, where $A$, $B$ and $m$ are constants. The course writes $Ae^{-\alpha t}+B$: $m$ and $\alpha$ are the same constant.</p>
<p><strong>1. Find $B$ and $m$ from the differential equation.</strong> $\frac{di}{dt}=-mA\,e^{-mt}$. Substitute:</p>
<p>$$A\,e^{-mt}+B+\frac{L}{R_T}\left(-mA\,e^{-mt}\right)=\frac{E}{R_T}\iff A\,e^{-mt}\left(1-\frac{mL}{R_T}\right)+B=\frac{E}{R_T}.$$</p>
<p>This equality holds <strong>for every $t$</strong>. But $e^{-mt}$ changes with $t$ while the other terms are constant: the coefficient of $e^{-mt}$ must be zero ($A\neq0$), and the constants must match.</p>
<ul><li>$1-\frac{mL}{R_T}=0\iff m=\frac{R_T}{L}=\frac1\tau$;</li>
<li>$B=\frac{E}{R_T}=I_P$: the steady-state current.</li></ul>
<p><strong>2. Find $A$ from the initial condition.</strong> Before closing, $i=0$. The current through a coil is <strong>continuous</strong> (it cannot jump): $i(0)=0$. So $A+B=0$, i.e. $A=-\frac{E}{R_T}$.</p>
<p><strong>Solution.</strong></p>
<p>$$i(t)=\frac{E}{R_T}\left(1-e^{-t/\tau}\right),\qquad \tau=\frac{L}{R_T},\quad I_P=\frac{E}{R_T}.$$</p>
<p><strong>Checks.</strong> $i(0)=0$ ✓; $t\to+\infty$: $i\to\frac{E}{R_T}$ ✓, the value found in steady state with $\frac{di}{dt}=0$.</p>
<p><strong>Why $A$ does not come from the equation:</strong> any value of $A$ satisfies it; the state of the circuit at $t=0$ picks the right curve.</p>`,
R`<p><strong>الشكل المقبول (الدفتر).</strong> حل المعادلة $i+\frac{L}{R_T}\frac{di}{dt}=\frac{E}{R_T}$ يكتب $i(t)=A\,e^{-mt}+B$ حيث $A$ و$B$ و$m$ ثوابت. يكتبه الدرس $Ae^{-\alpha t}+B$: $m$ و$\alpha$ نفس الثابتة.</p>
<p><strong>1. نحدد $B$ و$m$ باستعمال المعادلة التفاضلية.</strong> $\frac{di}{dt}=-mA\,e^{-mt}$. نعوض:</p>
<p>$$A\,e^{-mt}+B+\frac{L}{R_T}\left(-mA\,e^{-mt}\right)=\frac{E}{R_T}\iff A\,e^{-mt}\left(1-\frac{mL}{R_T}\right)+B=\frac{E}{R_T}.$$</p>
<p>هذه المساواة صحيحة <strong>لكل $t$</strong>. لكن $e^{-mt}$ يتغير مع $t$ بينما الحدود الأخرى ثابتة: يجب أن ينعدم معامل $e^{-mt}$ ($A\neq0$) وتتساوى الثوابت.</p>
<ul><li>$1-\frac{mL}{R_T}=0\iff m=\frac{R_T}{L}=\frac1\tau$؛</li>
<li>$B=\frac{E}{R_T}=I_P$: تيار النظام الدائم.</li></ul>
<p><strong>2. نحدد $A$ باستعمال الشرط البدئي.</strong> قبل الغلق $i=0$. التيار الذي يعبر وشيعة <strong>متصل</strong> (لا يمكن أن يقفز): $i(0)=0$. إذن $A+B=0$ أي $A=-\frac{E}{R_T}$.</p>
<p><strong>الحل.</strong></p>
<p>$$i(t)=\frac{E}{R_T}\left(1-e^{-t/\tau}\right),\qquad \tau=\frac{L}{R_T},\quad I_P=\frac{E}{R_T}.$$</p>
<p><strong>تحقق.</strong> $i(0)=0$ ✓؛ عندما $t\to+\infty$: $i\to\frac{E}{R_T}$ ✓، وهي القيمة المحصلة في النظام الدائم مع $\frac{di}{dt}=0$.</p>
<p><strong>لماذا لا تخرج $A$ من المعادلة:</strong> كل قيمة لـ $A$ تحقق المعادلة؛ حالة الدارة عند $t=0$ هي التي تختار المنحنى الصحيح.</p>`),
    child: L(
R`<p>La solution a trois réglages. $B$ dit <em>où le courant va finir</em> : là où la bobine ne gêne plus, $\frac{E}{R_T}$. $m$ dit <em>à quelle vitesse il y va</em>. $A$ dit <em>d’où il part</em>.</p>
<p>L’équation connaît la destination et la vitesse, mais pas le point de départ : c’est pour cela qu’on regarde ce qui se passe à $t=0$. Comme un courant dans une bobine ne saute jamais, il part de $0$.</p>`,
R`<p>The solution has three settings. $B$ says <em>where the current will end up</em>: where the coil no longer hinders it, $\frac{E}{R_T}$. $m$ says <em>how fast it gets there</em>. $A$ says <em>where it starts</em>.</p>
<p>The equation knows the destination and the speed, but not the starting point: that is why we look at what happens at $t=0$. Since a current in a coil never jumps, it starts from $0$.</p>`,
R`<p>للحل ثلاثة ضوابط. $B$ يقول <em>أين سينتهي التيار</em>: حيث لم تعد الوشيعة تعرقله، $\frac{E}{R_T}$. و$m$ يقول <em>بأي سرعة يصل</em>. و$A$ يقول <em>من أين ينطلق</em>.</p>
<p>المعادلة تعرف الوجهة والسرعة لكنها لا تعرف نقطة الانطلاق: لهذا ننظر إلى ما يحدث عند $t=0$. وبما أن التيار في الوشيعة لا يقفز أبدا، فإنه ينطلق من $0$.</p>`),
    stages: {
      understand: [
        { id: 'l6-u1', difficulty: 1, skill: L('La solution', 'The solution', 'الحل'),
          stem: L(R`Quelle est l’expression de $i(t)$ lors de l’établissement du courant dans un dipôle RL ($R_T=R+r$) ?`, R`What is $i(t)$ while the current builds up in an RL circuit ($R_T=R+r$)?`, R`ما تعبير $i(t)$ أثناء إقامة التيار في ثنائي القطب RL ($R_T=R+r$)؟`),
          options: [
            ok(same(R`$i(t)=\dfrac{E}{R_T}\left(1-e^{-t/\tau}\right)$`)),
            no(same(R`$i(t)=\dfrac{E}{R_T}\,e^{-t/\tau}$`), L(R`Cette expression part de $\frac{E}{R_T}$ et décroît : c’est la rupture. Ici $i(0)=0$.`, R`This starts at $\frac{E}{R_T}$ and decreases: it is the break. Here $i(0)=0$.`, R`هذا التعبير ينطلق من $\frac{E}{R_T}$ ويتناقص: إنه الانقطاع. هنا $i(0)=0$.`), 'solution-form'),
            no(same(R`$i(t)=\dfrac{E}{R}\left(1-e^{-t/\tau}\right)$`), L(R`Le courant final est limité par toutes les résistances : $\frac{E}{R+r}$.`, R`The final current is limited by all the resistances: $\frac{E}{R+r}$.`, R`التيار النهائي تحده كل المقاومات: $\frac{E}{R+r}$.`), 'coil-model'),
            no(same(R`$i(t)=\dfrac{E}{R_T}\left(1-e^{t/\tau}\right)$`), L(R`Avec $e^{+t/\tau}$, $i$ partirait vers $-\infty$ : l’exposant doit être négatif.`, R`With $e^{+t/\tau}$, $i$ would run off to $-\infty$: the exponent must be negative.`, R`مع $e^{+t/\tau}$ يؤول $i$ إلى $-\infty$: يجب أن يكون الأس سالبا.`), 'exp-log')
          ], answer: 0,
          explanation: L(R`$i(t)=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$ avec $\tau=\frac{L}{R_T}$ : part de $0$ et tend vers $I_P=\frac{E}{R_T}$.`, R`$i(t)=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$ with $\tau=\frac{L}{R_T}$: starts at $0$ and tends to $I_P=\frac{E}{R_T}$.`, R`$i(t)=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$ مع $\tau=\frac{L}{R_T}$: ينطلق من $0$ ويؤول إلى $I_P=\frac{E}{R_T}$.`) },
        { id: 'l6-u2', difficulty: 1, skill: L('Condition initiale', 'Initial condition', 'الشرط البدئي'),
          stem: L(R`Pourquoi peut-on écrire $i(0)=0$ juste après la fermeture de K ?`, R`Why can we write $i(0)=0$ just after K is closed?`, R`لماذا يمكن كتابة $i(0)=0$ مباشرة بعد غلق K؟`),
          options: [
            ok(L(R`Parce que $i=0$ avant la fermeture et que le courant dans une bobine ne peut pas varier brusquement (il est continu)`, R`Because $i=0$ before closing and the current in a coil cannot change abruptly (it is continuous)`, R`لأن $i=0$ قبل الغلق والتيار في الوشيعة لا يمكن أن يتغير فجأة (إنه متصل)`)),
            no(L(R`Parce que $u_L(0)=0$`, R`Because $u_L(0)=0$`, R`لأن $u_L(0)=0$`), L(R`C’est faux : $u_L(0)=E$. La tension de la bobine saute ; c’est le courant qui est continu.`, R`That is false: $u_L(0)=E$. The coil’s voltage jumps; it is the current that is continuous.`, R`هذا خطأ: $u_L(0)=E$. توتر الوشيعة يقفز؛ والتيار هو المتصل.`), 'continuity'),
            no(L(R`Parce que le générateur met du temps à s’allumer`, R`Because the generator takes time to switch on`, R`لأن المولد يحتاج وقتا ليشتغل`), L(R`Le générateur est idéal : il impose $E$ dès $t=0$. Le retard vient de la bobine.`, R`The generator is ideal: it applies $E$ from $t=0$. The delay comes from the coil.`, R`المولد مثالي: يفرض $E$ منذ $t=0$. التأخر يأتي من الوشيعة.`), 'role-coil'),
            no(L(R`Parce que $\frac{di}{dt}(0)=0$`, R`Because $\frac{di}{dt}(0)=0$`, R`لأن $\frac{di}{dt}(0)=0$`), L(R`À $t=0$, la pente est au contraire maximale : $\frac{di}{dt}(0)=\frac{E}{L}$.`, R`At $t=0$ the slope is in fact largest: $\frac{di}{dt}(0)=\frac{E}{L}$.`, R`عند $t=0$ يكون الميل بالعكس قصويا: $\frac{di}{dt}(0)=\frac{E}{L}$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`Un saut de $i$ demanderait $\frac{di}{dt}$ infini, donc une tension $L\frac{di}{dt}$ infinie : impossible. Le courant dans une bobine est continu, donc $i(0^+)=i(0^-)=0$.`, R`A jump in $i$ would need an infinite $\frac{di}{dt}$, hence an infinite voltage $L\frac{di}{dt}$: impossible. The current in a coil is continuous, so $i(0^+)=i(0^-)=0$.`, R`قفزة في $i$ تتطلب $\frac{di}{dt}$ لانهائيا، أي توترا $L\frac{di}{dt}$ لانهائيا: مستحيل. التيار في الوشيعة متصل، إذن $i(0^+)=i(0^-)=0$.`) },
        { id: 'l6-u3', difficulty: 1, skill: L('Sens de $B$', 'Meaning of $B$', 'معنى $B$'),
          stem: L(R`Dans $i(t)=A\,e^{-mt}+B$, que représente la constante $B$ ?`, R`In $i(t)=A\,e^{-mt}+B$, what does the constant $B$ represent?`, R`في $i(t)=A\,e^{-mt}+B$، ماذا تمثل الثابتة $B$؟`),
          options: [
            ok(L(R`Le courant en régime permanent, $I_P=\frac{E}{R_T}$`, R`The steady-state current, $I_P=\frac{E}{R_T}$`, R`تيار النظام الدائم $I_P=\frac{E}{R_T}$`)),
            no(L(R`Le courant à $t=0$`, R`The current at $t=0$`, R`التيار عند $t=0$`), L(R`À $t=0$, $i=A+B$ ; c’est quand $t\to\infty$ que $i\to B$.`, R`At $t=0$, $i=A+B$; it is as $t\to\infty$ that $i\to B$.`, R`عند $t=0$ يكون $i=A+B$؛ وعندما $t\to\infty$ يؤول $i$ إلى $B$.`), 'solution-form'),
            no(L(R`La constante de temps`, R`The time constant`, R`ثابتة الزمن`), L(R`La constante de temps est $\frac1m$ ; $B$ est une intensité.`, R`The time constant is $\frac1m$; $B$ is a current.`, R`ثابتة الزمن هي $\frac1m$؛ و$B$ شدة تيار.`), 'tau-formula'),
            no(L(R`La tension du générateur`, R`The generator’s voltage`, R`توتر المولد`), L(R`$B$ s’ajoute à une intensité, c’est donc une intensité ; elle vaut $\frac{E}{R_T}$.`, R`$B$ is added to a current, so it is a current; it equals $\frac{E}{R_T}$.`, R`$B$ يضاف إلى شدة تيار فهو شدة تيار؛ يساوي $\frac{E}{R_T}$.`), 'units')
          ], answer: 0,
          explanation: L(R`Quand $t\to\infty$, $e^{-mt}\to0$ et $i\to B$. L’identification donne $B=\frac{E}{R_T}=I_P$.`, R`As $t\to\infty$, $e^{-mt}\to0$ and $i\to B$. Identification gives $B=\frac{E}{R_T}=I_P$.`, R`عندما $t\to\infty$ فإن $e^{-mt}\to0$ و$i\to B$. والمطابقة تعطي $B=\frac{E}{R_T}=I_P$.`) }
      ],
      apply: [
        { id: 'l6-a1', difficulty: 2, skill: L('Trouver $m$ par identification', 'Finding $m$ by identification', 'إيجاد $m$ بالمطابقة'),
          stem: L(R`Après substitution, on obtient $A\,e^{-mt}\left(1-\frac{mL}{R_T}\right)+B=\frac{E}{R_T}$ pour tout $t$. Que vaut $m$ ?`, R`After substitution we get $A\,e^{-mt}\left(1-\frac{mL}{R_T}\right)+B=\frac{E}{R_T}$ for every $t$. What is $m$?`, R`بعد التعويض نحصل على $A\,e^{-mt}\left(1-\frac{mL}{R_T}\right)+B=\frac{E}{R_T}$ لكل $t$. ما قيمة $m$؟`),
          options: [
            ok(same(R`$m=\dfrac{R_T}{L}$`)),
            no(same(R`$m=\dfrac{L}{R_T}$`), L(R`$1-\frac{mL}{R_T}=0$ donne $m=\frac{R_T}{L}$. $\frac{L}{R_T}$ est $\tau=\frac1m$.`, R`$1-\frac{mL}{R_T}=0$ gives $m=\frac{R_T}{L}$. $\frac{L}{R_T}$ is $\tau=\frac1m$.`, R`$1-\frac{mL}{R_T}=0$ تعطي $m=\frac{R_T}{L}$. أما $\frac{L}{R_T}$ فهو $\tau=\frac1m$.`), 'tau-formula'),
            no(same(R`$m=0$`), L(R`Avec $m=0$, $i$ serait constant ; on annule le coefficient $\left(1-\frac{mL}{R_T}\right)$, pas $m$.`, R`With $m=0$, $i$ would be constant; it is the coefficient $\left(1-\frac{mL}{R_T}\right)$ that vanishes, not $m$.`, R`مع $m=0$ يكون $i$ ثابتا؛ الذي ينعدم هو المعامل $\left(1-\frac{mL}{R_T}\right)$ وليس $m$.`), 'solution-form'),
            no(same(R`$m=\dfrac{R}{L}$`), L(R`Le coefficient contient $R_T=R+r$, pas seulement $R$.`, R`The coefficient contains $R_T=R+r$, not just $R$.`, R`المعامل يحتوي على $R_T=R+r$ وليس $R$ فقط.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`Le terme en $e^{-mt}$ doit disparaître pour tout $t$ : $1-\frac{mL}{R_T}=0$, donc $m=\frac{R_T}{L}=\frac1\tau$.`, R`The $e^{-mt}$ term must vanish for every $t$: $1-\frac{mL}{R_T}=0$, so $m=\frac{R_T}{L}=\frac1\tau$.`, R`يجب أن يختفي الحد $e^{-mt}$ لكل $t$: $1-\frac{mL}{R_T}=0$، إذن $m=\frac{R_T}{L}=\frac1\tau$.`) },
        { id: 'l6-a2', difficulty: 2, skill: L('Solution numérique', 'Numerical solution', 'الحل العددي'),
          stem: L(R`$E=12\,\text{V}$, $R=36\,\Omega$, $r=4\,\Omega$, $L=0{,}2\,\text{H}$. Quelle est l’expression numérique de $i(t)$ ($i$ en A, $t$ en s) ?`, R`$E=12\,\text{V}$, $R=36\,\Omega$, $r=4\,\Omega$, $L=0.2\,\text{H}$. What is the numerical expression of $i(t)$ ($i$ in A, $t$ in s)?`, R`$E=12\,\text{V}$ و$R=36\,\Omega$ و$r=4\,\Omega$ و$L=0{,}2\,\text{H}$. ما التعبير العددي لـ $i(t)$ ($i$ بـ A و$t$ بـ s)؟`),
          options: [
            ok(N(R`$i(t)=0{,}3\left(1-e^{-200\,t}\right)$`)),
            no(N(R`$i(t)=0{,}3\left(1-e^{-t/200}\right)$`), L(R`$\tau=5\times10^{-3}\,\text{s}$, donc $\frac t\tau=200\,t$ ; $\frac{t}{200}$ correspondrait à $\tau=200\,\text{s}$.`, R`$\tau=5\times10^{-3}\,\text{s}$, so $\frac t\tau=200\,t$; $\frac{t}{200}$ would mean $\tau=200\,\text{s}$.`, R`$\tau=5\times10^{-3}\,\text{s}$ إذن $\frac t\tau=200\,t$؛ و$\frac{t}{200}$ تعني $\tau=200\,\text{s}$.`), 'tau-formula'),
            no(N(R`$i(t)=0{,}3\,e^{-200\,t}$`), L(R`C’est une décroissance : à l’établissement, $i(0)=0$.`, R`That is a decay: during the build-up, $i(0)=0$.`, R`هذا تناقص: أثناء الإقامة $i(0)=0$.`), 'solution-form'),
            no(N(R`$i(t)=0{,}33\left(1-e^{-200\,t}\right)$`), L(R`$\frac{12}{36}=0{,}33$ oublie $r$ : $I_P=\frac{12}{40}=0{,}3\,\text{A}$.`, R`$\frac{12}{36}=0.33$ forgets $r$: $I_P=\frac{12}{40}=0.3\,\text{A}$.`, R`$\frac{12}{36}=0{,}33$ تنسى $r$: $I_P=\frac{12}{40}=0{,}3\,\text{A}$.`), 'coil-model')
          ], answer: 0,
          explanation: N(R`$R_T=40\,\Omega$, $I_P=\frac{12}{40}=0{,}3\,\text{A}$, $m=\frac{R_T}{L}=\frac{40}{0{,}2}=200\,\text{s}^{-1}$ : $i(t)=0{,}3\left(1-e^{-200\,t}\right)$.`) }
      ],
      mastery: [
        { id: 'l6-m1', difficulty: 3, skill: L('Contrôler un signe', 'Checking a sign', 'مراقبة إشارة'),
          stem: L(R`Un élève trouve $A=+\frac{E}{R_T}$. Quel contrôle montre immédiatement l’erreur ?`, R`A student finds $A=+\frac{E}{R_T}$. Which check shows the mistake at once?`, R`وجد تلميذ $A=+\frac{E}{R_T}$. أي مراقبة تبين الخطأ فورا؟`),
          options: [
            ok(L(R`$i(0)=A+B$ vaudrait $\frac{2E}{R_T}$ au lieu de $0$`, R`$i(0)=A+B$ would be $\frac{2E}{R_T}$ instead of $0$`, R`$i(0)=A+B$ سيساوي $\frac{2E}{R_T}$ عوض $0$`)),
            no(L(R`$i$ ne tendrait plus vers $\frac{E}{R_T}$`, R`$i$ would no longer tend to $\frac{E}{R_T}$`, R`لن يؤول $i$ إلى $\frac{E}{R_T}$`), L(R`La limite vaut toujours $B=\frac{E}{R_T}$, quel que soit $A$ : ce contrôle ne voit pas l’erreur.`, R`The limit is still $B=\frac{E}{R_T}$ whatever $A$ is: this check misses the mistake.`, R`النهاية تبقى $B=\frac{E}{R_T}$ مهما كانت $A$: هذه المراقبة لا تكشف الخطأ.`), 'solution-form'),
            no(L(R`L’équation différentielle ne serait plus vérifiée`, R`The differential equation would no longer hold`, R`لن تتحقق المعادلة التفاضلية`), L(R`Toute valeur de $A$ vérifie l’équation : seule la condition initiale fixe $A$.`, R`Any value of $A$ satisfies the equation: only the initial condition fixes $A$.`, R`كل قيمة لـ $A$ تحقق المعادلة: الشرط البدئي وحده يحدد $A$.`), 'solution-form'),
            no(L(R`La constante de temps changerait`, R`The time constant would change`, R`ثابتة الزمن ستتغير`), L(R`$\tau=\frac1m$ ne dépend pas de $A$.`, R`$\tau=\frac1m$ does not depend on $A$.`, R`$\tau=\frac1m$ لا تتعلق بـ $A$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`À $t=0$, $e^0=1$ donc $i(0)=A+B$. Avec $A=B=\frac{E}{R_T}$, on aurait $i(0)=\frac{2E}{R_T}$ : un saut de courant impossible dans une bobine. La condition $i(0)=0$ impose $A=-\frac{E}{R_T}$.`, R`At $t=0$, $e^0=1$ so $i(0)=A+B$. With $A=B=\frac{E}{R_T}$ we would have $i(0)=\frac{2E}{R_T}$: a current jump, impossible in a coil. The condition $i(0)=0$ forces $A=-\frac{E}{R_T}$.`, R`عند $t=0$ لدينا $e^0=1$ إذن $i(0)=A+B$. مع $A=B=\frac{E}{R_T}$ سيكون $i(0)=\frac{2E}{R_T}$: قفزة تيار مستحيلة في وشيعة. الشرط $i(0)=0$ يفرض $A=-\frac{E}{R_T}$.`) },
        { id: 'l6-m2', difficulty: 3, skill: L('Instant où $i$ atteint une valeur', 'When $i$ reaches a value', 'لحظة بلوغ $i$ قيمة معينة'),
          stem: L(R`$i(t)=0{,}3\left(1-e^{-t/\tau}\right)$ avec $\tau=5\,\text{ms}$. À quel instant $i=0{,}2\,\text{A}$ ?`, R`$i(t)=0.3\left(1-e^{-t/\tau}\right)$ with $\tau=5\,\text{ms}$. At what time is $i=0.2\,\text{A}$?`, R`$i(t)=0{,}3\left(1-e^{-t/\tau}\right)$ مع $\tau=5\,\text{ms}$. في أي لحظة يكون $i=0{,}2\,\text{A}$؟`),
          options: [
            ok(N(R`$t=\tau\ln3\approx5{,}5\,\text{ms}$`)),
            no(N(R`$t=\tau\ln\frac32\approx2{,}0\,\text{ms}$`), L(R`$1-e^{-t/\tau}=\frac23$ donne $e^{-t/\tau}=\frac13$, pas $\frac23$.`, R`$1-e^{-t/\tau}=\frac23$ gives $e^{-t/\tau}=\frac13$, not $\frac23$.`, R`$1-e^{-t/\tau}=\frac23$ تعطي $e^{-t/\tau}=\frac13$ وليس $\frac23$.`), 'exp-log'),
            no(N(R`$t=\frac23\tau\approx3{,}3\,\text{ms}$`), L(R`La courbe n’est pas une droite : il faut résoudre avec $\ln$.`, R`The curve is not a straight line: solve with $\ln$.`, R`المنحنى ليس مستقيما: يجب الحل بـ $\ln$.`), 'exp-log'),
            no(same(R`$t=\tau=5\,\text{ms}$`), L(R`À $t=\tau$, $i=0{,}63\times0{,}3\approx0{,}19\,\text{A}$, un peu moins que $0{,}2\,\text{A}$.`, R`At $t=\tau$, $i=0.63\times0.3\approx0.19\,\text{A}$, a little below $0.2\,\text{A}$.`, R`عند $t=\tau$ يكون $i=0{,}63\times0{,}3\approx0{,}19\,\text{A}$، أقل بقليل من $0{,}2\,\text{A}$.`), 'tau-reading')
          ], answer: 0,
          explanation: N(R`$0{,}3\left(1-e^{-t/\tau}\right)=0{,}2\iff e^{-t/\tau}=\frac13\iff t=\tau\ln3=5\times1{,}0986\approx5{,}5\,\text{ms}$.`) }
      ]
    }
  };

  /* ───────── l7 · La constante de temps τ = L/R_T ───────── */
  S.concepts.l7 = {
    sci: L(
R`<p><strong>Définition.</strong> $\tau=\frac{L}{R_T}$ avec $R_T=R+r$. C’est le coefficient de $\frac{di}{dt}$ quand l’équation est écrite $\tau\frac{di}{dt}+i=\frac{E}{R_T}$.</p>
<p><strong>Unité (5-3).</strong> $[\tau]=\frac{[L]}{[R]}=\frac{[U]\cdot[t]\cdot[I]^{-1}}{[U]\cdot[I]^{-1}}=[t]$ : $\tau$ est un temps, en secondes.</p>
<p><strong>Détermination graphique.</strong></p>
<ul><li><strong>Méthode 1 :</strong> $i(\tau)=\frac{E}{R_T}\left(1-e^{-1}\right)\approx0{,}63\,I_P$. On lit l’abscisse du point d’ordonnée $0{,}63\,I_P$.</li>
<li><strong>Méthode 2 :</strong> la tangente à la courbe à $t=0$ coupe l’asymptote $i=I_P$ à l’instant $t=\tau$.</li></ul>
<p><strong>Démonstration de la méthode 2.</strong> La pente à l’origine vaut $\frac{di}{dt}(0)=\frac{I_P}{\tau}$. La tangente a pour équation $i=\frac{I_P}{\tau}\,t$ ; elle atteint $I_P$ pour $t=\tau$.</p>
<p><strong>Durée du régime transitoire.</strong> À $t=5\tau$, $i=\left(1-e^{-5}\right)I_P\approx0{,}993\,I_P$ : on considère que le régime permanent est atteint après environ $5\tau$.</p>
<p><strong>Interprétation physique.</strong> $L$ mesure l’inertie du courant, $R_T$ fixe la valeur finale. Plus $L$ est grand, plus l’établissement est lent ; plus $R_T$ est grand, plus il est rapide (le courant final est plus petit, donc vite atteint). Remarque : la pente initiale $\frac{I_P}{\tau}=\frac{E}{L}$ ne dépend pas de $R_T$, car à $t=0$ le courant est nul et toute la tension $E$ est aux bornes de la bobine.</p>`,
R`<p><strong>Definition.</strong> $\tau=\frac{L}{R_T}$ with $R_T=R+r$. It is the coefficient of $\frac{di}{dt}$ when the equation is written $\tau\frac{di}{dt}+i=\frac{E}{R_T}$.</p>
<p><strong>Unit (5-3).</strong> $[\tau]=\frac{[L]}{[R]}=\frac{[U]\cdot[t]\cdot[I]^{-1}}{[U]\cdot[I]^{-1}}=[t]$: $\tau$ is a time, in seconds.</p>
<p><strong>Reading it from a graph.</strong></p>
<ul><li><strong>Method 1:</strong> $i(\tau)=\frac{E}{R_T}\left(1-e^{-1}\right)\approx0.63\,I_P$. Read the time of the point at height $0.63\,I_P$.</li>
<li><strong>Method 2:</strong> the tangent to the curve at $t=0$ meets the asymptote $i=I_P$ at $t=\tau$.</li></ul>
<p><strong>Why method 2 works.</strong> The slope at the origin is $\frac{di}{dt}(0)=\frac{I_P}{\tau}$. The tangent is $i=\frac{I_P}{\tau}\,t$; it reaches $I_P$ at $t=\tau$.</p>
<p><strong>Length of the transient.</strong> At $t=5\tau$, $i=\left(1-e^{-5}\right)I_P\approx0.993\,I_P$: the steady state is taken as reached after about $5\tau$.</p>
<p><strong>Physical interpretation.</strong> $L$ measures the current’s inertia, $R_T$ sets the final value. The larger $L$, the slower the build-up; the larger $R_T$, the faster (the final current is smaller, so it is reached sooner). Note: the initial slope $\frac{I_P}{\tau}=\frac{E}{L}$ does not depend on $R_T$, because at $t=0$ the current is zero and the whole voltage $E$ is across the coil.</p>`,
R`<p><strong>تعريف.</strong> $\tau=\frac{L}{R_T}$ مع $R_T=R+r$. إنه معامل $\frac{di}{dt}$ عندما تكتب المعادلة $\tau\frac{di}{dt}+i=\frac{E}{R_T}$.</p>
<p><strong>الوحدة (5-3).</strong> $[\tau]=\frac{[L]}{[R]}=\frac{[U]\cdot[t]\cdot[I]^{-1}}{[U]\cdot[I]^{-1}}=[t]$: $\tau$ زمن بالثانية.</p>
<p><strong>التحديد المبياني.</strong></p>
<ul><li><strong>الطريقة 1:</strong> $i(\tau)=\frac{E}{R_T}\left(1-e^{-1}\right)\approx0{,}63\,I_P$. نقرأ أفصول النقطة التي أرتوبها $0{,}63\,I_P$.</li>
<li><strong>الطريقة 2:</strong> المماس للمنحنى عند $t=0$ يقطع المقارب $i=I_P$ عند اللحظة $t=\tau$.</li></ul>
<p><strong>برهان الطريقة 2.</strong> الميل عند الأصل $\frac{di}{dt}(0)=\frac{I_P}{\tau}$. معادلة المماس $i=\frac{I_P}{\tau}\,t$؛ يبلغ $I_P$ عند $t=\tau$.</p>
<p><strong>مدة النظام الانتقالي.</strong> عند $t=5\tau$ يكون $i=\left(1-e^{-5}\right)I_P\approx0{,}993\,I_P$: نعتبر أن النظام الدائم يبلغ بعد حوالي $5\tau$.</p>
<p><strong>تأويل فيزيائي.</strong> $L$ يقيس قصور التيار، و$R_T$ تحدد القيمة النهائية. كلما كبر $L$ كانت الإقامة أبطأ؛ وكلما كبرت $R_T$ كانت أسرع (التيار النهائي أصغر فيبلغ بسرعة). ملاحظة: الميل البدئي $\frac{I_P}{\tau}=\frac{E}{L}$ لا يتعلق بـ $R_T$، لأن التيار منعدم عند $t=0$ وكل التوتر $E$ يكون بين مربطي الوشيعة.</p>`),
    child: L(
R`<p>$\tau$ est le « temps de réaction » du circuit. Au bout de $\tau$, le courant a fait 63 % du chemin ; au bout de $5\tau$, il est pratiquement arrivé.</p>
<p>Une grosse bobine (grand $L$) rend le circuit paresseux ; de grandes résistances le rendent vif. Pour lire $\tau$ sur une courbe, on cherche le point à 63 % de la hauteur finale, ou bien on prolonge la pente de départ jusqu’à la ligne d’arrivée.</p>`,
R`<p>$\tau$ is the circuit’s “reaction time”. After $\tau$ the current has covered 63 % of the way; after $5\tau$ it has practically arrived.</p>
<p>A big coil (large $L$) makes the circuit lazy; large resistances make it lively. To read $\tau$ from a curve, find the point at 63 % of the final height, or extend the starting slope until it hits the finish line.</p>`,
R`<p>$\tau$ هو «زمن رد فعل» الدارة. بعد $\tau$ يكون التيار قد قطع 63 % من الطريق؛ وبعد $5\tau$ يكون قد وصل تقريبا.</p>
<p>وشيعة كبيرة ($L$ كبير) تجعل الدارة كسولة؛ ومقاومات كبيرة تجعلها نشيطة. لقراءة $\tau$ على منحنى، نبحث عن النقطة عند 63 % من الارتفاع النهائي، أو نمدد ميل الانطلاق حتى يلتقي بخط الوصول.</p>`),
    stages: {
      understand: [
        { id: 'l7-u1', difficulty: 1, skill: L('Expression de $\\tau$', 'Expression of $\\tau$', 'تعبير $\\tau$'),
          stem: L(R`Quelle est la constante de temps d’un dipôle RL formé d’une bobine $(L,r)$ et d’un conducteur ohmique $R$ ?`, R`What is the time constant of an RL circuit made of a coil $(L,r)$ and a resistor $R$?`, R`ما ثابتة الزمن لثنائي قطب RL مكون من وشيعة $(L,r)$ وموصل أومي $R$؟`),
          options: [
            ok(same(R`$\tau=\dfrac{L}{R+r}$`)),
            no(same(R`$\tau=\dfrac{R+r}{L}$`), L(R`C’est $m=\frac1\tau$, en $\text{s}^{-1}$.`, R`That is $m=\frac1\tau$, in $\text{s}^{-1}$.`, R`هذا $m=\frac1\tau$ بالوحدة $\text{s}^{-1}$.`), 'tau-formula'),
            no(same(R`$\tau=L\,(R+r)$`), L(R`$L\times R$ n’est pas un temps : il faut diviser.`, R`$L\times R$ is not a time: divide instead.`, R`$L\times R$ ليس زمنا: يجب القسمة.`), 'tau-formula'),
            no(same(R`$\tau=\dfrac{L}{R}$`), L(R`La résistance de la bobine compte aussi : $R_T=R+r$. (C’est l’erreur de frappe du paragraphe 5-2.)`, R`The coil’s resistance counts too: $R_T=R+r$. (This is the typo in section 5-2.)`, R`مقاومة الوشيعة تحسب أيضا: $R_T=R+r$. (هذا هو الخطأ المطبعي في الفقرة 5-2.)`), 'coil-model')
          ], answer: 0,
          explanation: L(R`$\tau=\frac{L}{R_T}$ avec $R_T=R+r$ : la résistance totale du circuit.`, R`$\tau=\frac{L}{R_T}$ with $R_T=R+r$: the total resistance of the circuit.`, R`$\tau=\frac{L}{R_T}$ مع $R_T=R+r$: المقاومة الكلية للدارة.`) },
        { id: 'l7-u2', difficulty: 1, skill: L('Valeur de $i$ à $t=\\tau$', 'Value of $i$ at $t=\\tau$', 'قيمة $i$ عند $t=\\tau$'),
          stem: L(R`À l’instant $t=\tau$, combien vaut l’intensité lors de l’établissement ?`, R`At $t=\tau$, what is the current during the build-up?`, R`عند اللحظة $t=\tau$، كم تساوي الشدة أثناء الإقامة؟`),
          options: [
            ok(N(R`$i\approx0{,}63\,I_P$`)),
            no(N(R`$i\approx0{,}37\,I_P$`), L(R`$0{,}37$ est ce qui <em>reste</em> à parcourir ($e^{-1}$) ; à la rupture, c’est la valeur atteinte.`, R`$0.37$ is what is <em>left</em> to cover ($e^{-1}$); for a decay it is the value reached.`, R`$0{,}37$ هو ما <em>تبقى</em> ($e^{-1}$)؛ وفي الانقطاع هو القيمة المبلوغة.`), 'tau-reading'),
            no(N(R`$i=0{,}5\,I_P$`), L(R`La moitié est atteinte à $t=\tau\ln2\approx0{,}69\,\tau$.`, R`Half is reached at $t=\tau\ln2\approx0.69\,\tau$.`, R`النصف يبلغ عند $t=\tau\ln2\approx0{,}69\,\tau$.`), 'tau-reading'),
            no(same(R`$i=I_P$`), L(R`Il faut environ $5\tau$ pour atteindre pratiquement $I_P$.`, R`It takes about $5\tau$ to practically reach $I_P$.`, R`نحتاج حوالي $5\tau$ لنبلغ تقريبا $I_P$.`), 'regime')
          ], answer: 0,
          explanation: N(R`$i(\tau)=I_P\left(1-e^{-1}\right)\approx0{,}63\,I_P$.`) },
        { id: 'l7-u3', difficulty: 1, skill: L('Allonger le régime transitoire', 'Lengthening the transient', 'إطالة النظام الانتقالي'),
          stem: L(R`Exercice 2, question 9 : pour augmenter la durée du régime transitoire, faut-il augmenter ou diminuer $R$ ?`, R`Exercise 2, question 9: to lengthen the transient, should $R$ be increased or decreased?`, R`التمرين 2، السؤال 9: لزيادة مدة النظام الانتقالي، هل نزيد $R$ أم ننقصها؟`),
          options: [
            ok(L(R`Diminuer $R$, car $\tau=\frac{L}{R+r}$ augmente quand $R$ diminue`, R`Decrease $R$, because $\tau=\frac{L}{R+r}$ grows when $R$ decreases`, R`ننقص $R$، لأن $\tau=\frac{L}{R+r}$ تزداد عندما تنقص $R$`)),
            no(L(R`Augmenter $R$, car une résistance freine le courant`, R`Increase $R$, because a resistance slows the current`, R`نزيد $R$، لأن المقاومة تكبح التيار`), L(R`$R$ est au dénominateur de $\tau$ : l’augmenter rend l’établissement plus rapide.`, R`$R$ is in the denominator of $\tau$: increasing it makes the build-up faster.`, R`$R$ في مقام $\tau$: زيادتها تجعل الإقامة أسرع.`), 'tau-formula'),
            no(L(R`$R$ n’a aucun effet, seule $L$ compte`, R`$R$ has no effect, only $L$ matters`, R`$R$ ليس لها أي تأثير، $L$ وحدها تهم`), L(R`$\tau=\frac{L}{R+r}$ dépend des deux.`, R`$\tau=\frac{L}{R+r}$ depends on both.`, R`$\tau=\frac{L}{R+r}$ تتعلق بالاثنين.`), 'tau-formula'),
            no(L(R`Augmenter $E$`, R`Increase $E$`, R`نزيد $E$`), L(R`$E$ change la valeur finale, pas $\tau$ ni la durée du régime transitoire.`, R`$E$ changes the final value, not $\tau$ or the length of the transient.`, R`$E$ تغير القيمة النهائية وليس $\tau$ ولا مدة النظام الانتقالي.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`La durée du régime transitoire est d’environ $5\tau=\frac{5L}{R+r}$ : elle augmente quand $R$ diminue.`, R`The transient lasts about $5\tau=\frac{5L}{R+r}$: it grows when $R$ decreases.`, R`مدة النظام الانتقالي حوالي $5\tau=\frac{5L}{R+r}$: تزداد عندما تنقص $R$.`) }
      ],
      apply: [
        { id: 'l7-a1', difficulty: 2, skill: L('Calculer $\\tau$', 'Computing $\\tau$', 'حساب $\\tau$'),
          stem: L(R`$L=0{,}2\,\text{H}$, $r=4\,\Omega$, $R=36\,\Omega$. Que vaut $\tau$ ?`, R`$L=0.2\,\text{H}$, $r=4\,\Omega$, $R=36\,\Omega$. What is $\tau$?`, R`$L=0{,}2\,\text{H}$ و$r=4\,\Omega$ و$R=36\,\Omega$. ما قيمة $\tau$؟`),
          options: [
            ok(same(R`$\tau=5\,\text{ms}$`)),
            no(N(R`$\tau\approx5{,}6\,\text{ms}$`), L(R`$\frac{0{,}2}{36}$ oublie $r$ : $R_T=40\,\Omega$.`, R`$\frac{0.2}{36}$ forgets $r$: $R_T=40\,\Omega$.`, R`$\frac{0{,}2}{36}$ تنسى $r$: $R_T=40\,\Omega$.`), 'coil-model'),
            no(same(R`$\tau=200\,\text{s}$`), L(R`$\frac{40}{0{,}2}=200\,\text{s}^{-1}$ est $m=\frac1\tau$, pas $\tau$.`, R`$\frac{40}{0.2}=200\,\text{s}^{-1}$ is $m=\frac1\tau$, not $\tau$.`, R`$\frac{40}{0{,}2}=200\,\text{s}^{-1}$ هو $m=\frac1\tau$ وليس $\tau$.`), 'tau-formula'),
            no(same(R`$\tau=8\,\text{s}$`), L(R`$0{,}2\times40$ est un produit ; $\tau=\frac{L}{R_T}$.`, R`$0.2\times40$ is a product; $\tau=\frac{L}{R_T}$.`, R`$0{,}2\times40$ جداء؛ $\tau=\frac{L}{R_T}$.`), 'tau-formula')
          ], answer: 0,
          explanation: N(R`$\tau=\frac{L}{R+r}=\frac{0{,}2}{40}=5\times10^{-3}\,\text{s}=5\,\text{ms}$.`) },
        { id: 'l7-a2', difficulty: 2, skill: L('Lire $\\tau$ sur une courbe', 'Reading $\\tau$ off a curve', 'قراءة $\\tau$ على منحنى'),
          stem: L(R`La courbe $i(t)$ tend vers $I_P=60\,\text{mA}$ et passe par $38\,\text{mA}$ à $t=1{,}0\,\text{ms}$. Que vaut $\tau$ ?`, R`The curve $i(t)$ tends to $I_P=60\,\text{mA}$ and passes through $38\,\text{mA}$ at $t=1.0\,\text{ms}$. What is $\tau$?`, R`المنحنى $i(t)$ يؤول إلى $I_P=60\,\text{mA}$ ويمر من $38\,\text{mA}$ عند $t=1{,}0\,\text{ms}$. ما قيمة $\tau$؟`),
          options: [
            ok(N(R`$\tau\approx1{,}0\,\text{ms}$`)),
            no(same(R`$\tau\approx5\,\text{ms}$`), L(R`$5\,\text{ms}$ est la durée approximative du régime transitoire, $5\tau$.`, R`$5\,\text{ms}$ is roughly the length of the transient, $5\tau$.`, R`$5\,\text{ms}$ هي تقريبا مدة النظام الانتقالي $5\tau$.`), 'regime'),
            no(N(R`$\tau\approx0{,}63\,\text{ms}$`), L(R`Le facteur $0{,}63$ porte sur l’intensité, pas sur le temps.`, R`The $0.63$ factor applies to the current, not to the time.`, R`العامل $0{,}63$ يخص الشدة وليس الزمن.`), 'tau-reading'),
            no(N(R`$\tau\approx0{,}5\,\text{ms}$`), L(R`À $t=\tau$, $i=0{,}63\,I_P$ et non $\frac{I_P}{2}$ ; $0{,}63\times60\approx38\,\text{mA}$ est atteint à $1{,}0\,\text{ms}$.`, R`At $t=\tau$, $i=0.63\,I_P$, not $\frac{I_P}{2}$; $0.63\times60\approx38\,\text{mA}$ is reached at $1.0\,\text{ms}$.`, R`عند $t=\tau$ يكون $i=0{,}63\,I_P$ وليس $\frac{I_P}{2}$؛ و$0{,}63\times60\approx38\,\text{mA}$ يبلغ عند $1{,}0\,\text{ms}$.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`$0{,}63\times60\approx37{,}8\,\text{mA}\approx38\,\text{mA}$, atteint à $t=1{,}0\,\text{ms}$ : $\tau\approx1{,}0\,\text{ms}$.`, R`$0.63\times60\approx37.8\,\text{mA}\approx38\,\text{mA}$, reached at $t=1.0\,\text{ms}$: $\tau\approx1.0\,\text{ms}$.`, R`$0{,}63\times60\approx37{,}8\,\text{mA}\approx38\,\text{mA}$، يبلغ عند $t=1{,}0\,\text{ms}$: $\tau\approx1{,}0\,\text{ms}$.`) }
      ],
      mastery: [
        { id: 'l7-m1', difficulty: 3, skill: L('Pente à l’origine', 'Slope at the origin', 'الميل عند الأصل'),
          stem: L(R`$E=6\,\text{V}$, $L=0{,}1\,\text{H}$. Que vaut la pente de la tangente à l’origine de $i(t)$ ?`, R`$E=6\,\text{V}$, $L=0.1\,\text{H}$. What is the slope of the tangent at the origin of $i(t)$?`, R`$E=6\,\text{V}$ و$L=0{,}1\,\text{H}$. ما ميل المماس عند أصل $i(t)$؟`),
          options: [
            ok(L(R`$60\,\text{A}\cdot\text{s}^{-1}$, quelle que soit la valeur de $R_T$`, R`$60\,\text{A}\cdot\text{s}^{-1}$, whatever the value of $R_T$`, R`$60\,\text{A}\cdot\text{s}^{-1}$، مهما كانت قيمة $R_T$`)),
            no(L(R`$0$, car $i(0)=0$`, R`$0$, because $i(0)=0$`, R`$0$، لأن $i(0)=0$`), L(R`Courant nul ne veut pas dire pente nulle : à $t=0$ la pente est maximale.`, R`Zero current does not mean zero slope: at $t=0$ the slope is largest.`, R`تيار منعدم لا يعني ميلا منعدما: عند $t=0$ يكون الميل قصويا.`), 'derivative-relation'),
            no(L(R`$0{,}6\,\text{A}\cdot\text{s}^{-1}$`, R`$0.6\,\text{A}\cdot\text{s}^{-1}$`, R`$0{,}6\,\text{A}\cdot\text{s}^{-1}$`), L(R`On a multiplié $E$ par $L$ ; la pente vaut $\frac{E}{L}$.`, R`You multiplied $E$ by $L$; the slope is $\frac{E}{L}$.`, R`ضربت $E$ في $L$؛ الميل يساوي $\frac{E}{L}$.`), 'algebra'),
            no(L(R`On ne peut pas savoir sans connaître $R_T$`, R`Impossible without knowing $R_T$`, R`لا يمكن معرفته دون معرفة $R_T$`), L(R`$\frac{I_P}{\tau}=\frac{E/R_T}{L/R_T}=\frac{E}{L}$ : $R_T$ se simplifie.`, R`$\frac{I_P}{\tau}=\frac{E/R_T}{L/R_T}=\frac{E}{L}$: $R_T$ cancels out.`, R`$\frac{I_P}{\tau}=\frac{E/R_T}{L/R_T}=\frac{E}{L}$: تختزل $R_T$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`À $t=0$, $i=0$, donc l’équation donne $L\frac{di}{dt}(0)=E$ : $\frac{di}{dt}(0)=\frac{E}{L}=\frac{6}{0{,}1}=60\,\text{A}\cdot\text{s}^{-1}$. C’est aussi $\frac{I_P}{\tau}$, où $R_T$ se simplifie.`, R`At $t=0$, $i=0$, so the equation gives $L\frac{di}{dt}(0)=E$: $\frac{di}{dt}(0)=\frac{E}{L}=\frac{6}{0.1}=60\,\text{A}\cdot\text{s}^{-1}$. It is also $\frac{I_P}{\tau}$, in which $R_T$ cancels.`, R`عند $t=0$ لدينا $i=0$، فالمعادلة تعطي $L\frac{di}{dt}(0)=E$: $\frac{di}{dt}(0)=\frac{E}{L}=\frac{6}{0{,}1}=60\,\text{A}\cdot\text{s}^{-1}$. وهو أيضا $\frac{I_P}{\tau}$ حيث تختزل $R_T$.`) },
        { id: 'l7-m2', difficulty: 3, skill: L('Doubler $R_T$', 'Doubling $R_T$', 'مضاعفة $R_T$'),
          stem: L(R`Dans le circuit de l’exercice 2 ($r=10\,\Omega$), on remplace $R=90\,\Omega$ par $R'=190\,\Omega$ ; $E$ et $L$ ne changent pas. Que devient la réponse $i(t)$ ?`, R`In the circuit of exercise 2 ($r=10\,\Omega$), $R=90\,\Omega$ is replaced by $R'=190\,\Omega$; $E$ and $L$ are unchanged. What happens to the response $i(t)$?`, R`في دارة التمرين 2 ($r=10\,\Omega$) نعوض $R=90\,\Omega$ بـ $R'=190\,\Omega$؛ $E$ و$L$ لا يتغيران. ماذا يصبح الجواب $i(t)$؟`),
          options: [
            ok(L(R`$\tau$ et $I_P$ sont divisés par 2 ; la pente à l’origine $\frac EL$ ne change pas`, R`$\tau$ and $I_P$ are halved; the slope at the origin $\frac EL$ does not change`, R`$\tau$ و$I_P$ تقسمان على 2؛ والميل عند الأصل $\frac EL$ لا يتغير`)),
            no(L(R`$\tau$ double et $I_P$ est divisé par 2`, R`$\tau$ doubles and $I_P$ is halved`, R`$\tau$ تتضاعف و$I_P$ تقسم على 2`), L(R`$R_T$ est au dénominateur de $\tau$ : $\tau$ diminue.`, R`$R_T$ is in the denominator of $\tau$: $\tau$ decreases.`, R`$R_T$ في مقام $\tau$: $\tau$ تنقص.`), 'tau-formula'),
            no(L(R`Seul $I_P$ change ; $\tau$ ne dépend que de $L$`, R`Only $I_P$ changes; $\tau$ depends only on $L$`, R`$I_P$ وحدها تتغير؛ $\tau$ لا تتعلق إلا بـ $L$`), L(R`$\tau=\frac{L}{R_T}$ dépend aussi de $R_T$.`, R`$\tau=\frac{L}{R_T}$ also depends on $R_T$.`, R`$\tau=\frac{L}{R_T}$ تتعلق أيضا بـ $R_T$.`), 'tau-formula'),
            no(L(R`$\tau$ est divisé par 2, $I_P$ ne change pas`, R`$\tau$ is halved, $I_P$ does not change`, R`$\tau$ تقسم على 2، و$I_P$ لا تتغير`), L(R`$I_P=\frac{E}{R_T}$ : doubler $R_T$ divise aussi le courant final par 2.`, R`$I_P=\frac{E}{R_T}$: doubling $R_T$ also halves the final current.`, R`$I_P=\frac{E}{R_T}$: مضاعفة $R_T$ تقسم أيضا التيار النهائي على 2.`), 'regime')
          ], answer: 0,
          explanation: L(R`$R_T$ passe de $100\,\Omega$ à $200\,\Omega$ : $\tau=\frac{L}{R_T}$ et $I_P=\frac{E}{R_T}$ sont tous deux divisés par 2, et leur rapport $\frac{I_P}{\tau}=\frac{E}{L}$ reste le même : les deux courbes partent avec la même tangente.`, R`$R_T$ goes from $100\,\Omega$ to $200\,\Omega$: $\tau=\frac{L}{R_T}$ and $I_P=\frac{E}{R_T}$ are both halved, and their ratio $\frac{I_P}{\tau}=\frac{E}{L}$ stays the same: both curves start with the same tangent.`, R`تنتقل $R_T$ من $100\,\Omega$ إلى $200\,\Omega$: تقسم $\tau=\frac{L}{R_T}$ و$I_P=\frac{E}{R_T}$ كلتاهما على 2، وتبقى نسبتهما $\frac{I_P}{\tau}=\frac{E}{L}$ نفسها: ينطلق المنحنيان بنفس المماس.`) }
      ]
    }
  };
})(window.SUITES);
