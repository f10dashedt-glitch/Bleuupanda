/* Acide-base · printed pages of Unité 5 (second set of photos): k8 échelle de pH et neutralité · k9 force des acides et des bases · k10 indicateurs colorés.
   Their place in the course is set by S.outline (core.js); the ids only keep the students' progress. */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── k8 · échelle de pH ───────── */
  const s1 = L('Dire si une solution est acide, neutre ou basique', 'Say whether a solution is acidic, neutral or basic', 'تحديد هل المحلول حمضي أو محايد أو قاعدي');
  S.concepts.k8 = {
    sci: L(
R`<p>Même l’eau pure conduit un tout petit peu le courant : à 25 °C, $\sigma=5{,}5\,\text{µS/m}$. Elle contient donc des ions. Ils viennent de l’<strong>autoprotolyse</strong> $2\,\ce{H2O}\rightleftharpoons\ce{H3O+}+\ce{HO-}$.</p>
<p><strong>De $\sigma$ à $K_e$.</strong> $[\ce{H3O+}]=[\ce{HO-}]=\frac{\sigma}{\lambda_1+\lambda_2}=\frac{5{,}5\times10^{-6}}{(35+19{,}9)\times10^{-3}}=1{,}0\times10^{-4}\,\text{mol/m}^3=10^{-7}\,\text{mol/L}$. D’où $K_e=10^{-14}$.</p>
<div class="su-def"><ul><li><strong>Neutre</strong> : $[\ce{H3O+}]=[\ce{HO-}]$.</li><li><strong>Acide</strong> : $[\ce{H3O+}]\gt[\ce{HO-}]$.</li><li><strong>Basique</strong> : $[\ce{H3O+}]\lt[\ce{HO-}]$.</li></ul></div>
<p><strong>Traduire en pH.</strong> Acide : $[\ce{H3O+}]\gt[\ce{HO-}]$. On multiplie par $[\ce{H3O+}]$ : $[\ce{H3O+}]^2\gt K_e$. On prend $-\log$, le sens change : $2\,\text{pH}\lt pK_e$.</p>
<div class="su-key"><p>$$\text{acide}\iff\text{pH}\lt\tfrac12pK_e\qquad\text{neutre}\iff\text{pH}=\tfrac12pK_e$$ À 25 °C, $pK_e=14$ : la limite est $7$.</p></div>
${S.fig('echelle', 'Échelle de pH à 25 °C.')}
<aside class="su-focus" data-kind="cond"><p>$K_e$ dépend de la température, donc la limite aussi. À 0 °C, $pK_e=15$ : l’eau pure a un pH de $7{,}5$, et elle est neutre.</p></aside>`,
R`<p>Even pure water conducts a very small current: at 25 °C, $\sigma=5{,}5\,\text{µS/m}$. So it contains ions. They come from <strong>autoprotolysis</strong> $2\,\ce{H2O}\rightleftharpoons\ce{H3O+}+\ce{HO-}$.</p>
<p><strong>From $\sigma$ to $K_e$.</strong> $[\ce{H3O+}]=[\ce{HO-}]=\frac{\sigma}{\lambda_1+\lambda_2}=\frac{5{,}5\times10^{-6}}{(35+19{,}9)\times10^{-3}}=1{,}0\times10^{-4}\,\text{mol/m}^3=10^{-7}\,\text{mol/L}$. Hence $K_e=10^{-14}$.</p>
<div class="su-def"><ul><li><strong>Neutral</strong>: $[\ce{H3O+}]=[\ce{HO-}]$.</li><li><strong>Acidic</strong>: $[\ce{H3O+}]\gt[\ce{HO-}]$.</li><li><strong>Basic</strong>: $[\ce{H3O+}]\lt[\ce{HO-}]$.</li></ul></div>
<p><strong>In terms of pH.</strong> Acidic: $[\ce{H3O+}]\gt[\ce{HO-}]$. Multiply by $[\ce{H3O+}]$: $[\ce{H3O+}]^2\gt K_e$. Take $-\log$, the direction changes: $2\,\text{pH}\lt pK_e$.</p>
<div class="su-key"><p>$$\text{acidic}\iff\text{pH}\lt\tfrac12pK_e\qquad\text{neutral}\iff\text{pH}=\tfrac12pK_e$$ At 25 °C, $pK_e=14$: the limit is $7$.</p></div>
${S.fig('echelle', 'pH scale at 25 °C.')}
<aside class="su-focus" data-kind="cond"><p>$K_e$ depends on temperature, so the limit does too. At 0 °C, $pK_e=15$: pure water has pH $7{,}5$, and it is neutral.</p></aside>`,
R`<p>حتى الماء الخالص يوصل التيار قليلا جدا: عند 25 °C، $\sigma=5{,}5\,\text{µS/m}$. إذن يحتوي على أيونات، مصدرها <strong>التحلل البروتوني الذاتي</strong> $2\,\ce{H2O}\rightleftharpoons\ce{H3O+}+\ce{HO-}$.</p>
<p><strong>من $\sigma$ إلى $K_e$.</strong> $[\ce{H3O+}]=[\ce{HO-}]=\frac{\sigma}{\lambda_1+\lambda_2}=\frac{5{,}5\times10^{-6}}{(35+19{,}9)\times10^{-3}}=1{,}0\times10^{-4}\,\text{mol/m}^3=10^{-7}\,\text{mol/L}$. ومنه $K_e=10^{-14}$.</p>
<div class="su-def"><ul><li><strong>محايد</strong>: $[\ce{H3O+}]=[\ce{HO-}]$.</li><li><strong>حمضي</strong>: $[\ce{H3O+}]\gt[\ce{HO-}]$.</li><li><strong>قاعدي</strong>: $[\ce{H3O+}]\lt[\ce{HO-}]$.</li></ul></div>
<p><strong>بدلالة pH.</strong> حمضي: $[\ce{H3O+}]\gt[\ce{HO-}]$. نضرب في $[\ce{H3O+}]$: $[\ce{H3O+}]^2\gt K_e$. نأخذ $-\log$ فينقلب المنحى: $2\,\text{pH}\lt pK_e$.</p>
<div class="su-key"><p>حمضي: $\text{pH}\lt\tfrac12pK_e$. محايد: $\text{pH}=\tfrac12pK_e$. عند 25 °C، $pK_e=14$: الحد هو $7$.</p></div>
${S.fig('echelle', 'سلم <bdi>pH</bdi> عند 25 °C.')}
<aside class="su-focus" data-kind="cond"><p>$K_e$ تتعلق بدرجة الحرارة، إذن الحد كذلك. عند 0 °C، $pK_e=15$: للماء الخالص pH يساوي $7{,}5$ وهو محايد.</p></aside>`,
R`<div class="su-key"><ul><li>$\text{pH}\lt\frac12pK_e$: acide.</li><li>$\text{pH}=\frac12pK_e$: neutre.</li><li>$\text{pH}\gt\frac12pK_e$: basique.</li></ul></div>${S.fig('echelle', 'ف 25 °C الحد هو 7.')}<aside class="su-focus" data-kind="cond"><p>7 غير ف 25 °C. ف 0 °C الحد هو $7{,}5$.</p></aside>`),
    child: L(
R`<p>Imagine une balance à deux plateaux : d’un côté les $\ce{H3O+}$, de l’autre les $\ce{HO-}$. Équilibrée, la solution est neutre. Le nombre écrit au centre (7, ou 7,5) change avec la température. L’équilibre, lui, veut toujours dire la même chose : autant des deux côtés.</p>`,
R`<p>Picture a balance with two pans: $\ce{H3O+}$ on one side, $\ce{HO-}$ on the other. When it is level, the solution is neutral. The number written in the middle (7, or 7.5) changes with temperature. Being level always means the same thing: as many on both sides.</p>`,
R`<p>تخيل ميزانا بكفتين: $\ce{H3O+}$ في جهة و$\ce{HO-}$ في الأخرى. عندما يتوازن يكون المحلول محايدا. العدد المكتوب في الوسط (7 أو 7,5) يتغير مع الحرارة، أما التوازن فمعناه واحد دائما: نفس الكمية في الجهتين.</p>`,
R`<p>ميزان بجوج كفات: $\ce{H3O+}$ و$\ce{HO-}$. إلا تعادلو: neutre. الرقم اللي ف الوسط كيتبدل مع la température.</p>`),
    alt: [alt('steps', R`<ol><li>Cherche $pK_e$ à la température donnée.</li><li>Calcule la moitié.</li><li>Compare le pH à cette moitié.</li></ol>`, R`<ol><li>Find $pK_e$ at the given temperature.</li><li>Take half of it.</li><li>Compare the pH with that half.</li></ol>`, R`<ol><li>حدد $pK_e$ عند درجة الحرارة المعطاة.</li><li>احسب النصف.</li><li>قارن pH بهذا النصف.</li></ol>`)],
    stages: {
      understand: [
        q('k8-u1', 1, s1, L('Une solution est neutre quand…', 'A solution is neutral when…', 'يكون المحلول محايدا عندما…'), '$[\\ce{H3O+}]=[\\ce{HO-}]$', [
          [L('son pH vaut toujours 7', 'its pH is always 7', 'pH يساوي دائما 7'), L('7 n’est la limite qu’à 25 °C.', '7 is the limit only at 25 °C.', '7 هي الحد عند 25 °C فقط.'), 'neutre'],
          [L('elle ne contient aucun ion', 'it contains no ions', 'لا يحتوي على أي أيون'), L('L’eau pure contient des ions $\\ce{H3O+}$ et $\\ce{HO-}$.', 'Pure water contains $\\ce{H3O+}$ and $\\ce{HO-}$ ions.', 'الماء الخالص يحتوي على $\\ce{H3O+}$ و$\\ce{HO-}$.'), 'neutre'],
          ['$[\\ce{H3O+}]\\times[\\ce{HO-}]=0$', L('Ce produit vaut $K_e$, jamais $0$.', 'This product is $K_e$, never $0$.', 'هذا الجداء يساوي $K_e$ ولا ينعدم أبدا.'), 'ke']],
          L('Autant d’ions oxonium que d’ions hydroxyde, à toute température.', 'As many oxonium as hydroxide ions, at any temperature.', 'عدد أيونات الأوكسونيوم يساوي عدد أيونات الهيدروكسيد عند كل درجة حرارة.')),
        q('k8-u2', 1, s1, L('À 0 °C, $pK_e=15$. L’eau pure est…', 'At 0 °C, $pK_e=15$. Pure water is…', 'عند 0 °C، $pK_e=15$. الماء الخالص…'), L('neutre, pH = 7,5', 'neutral, pH = 7.5', 'محايد، pH = 7,5'), [
          [L('basique, pH = 7,5', 'basic, pH = 7.5', 'قاعدي، pH = 7,5'), L('La limite n’est plus 7 mais $\\frac{15}2$.', 'The limit is no longer 7 but $\\frac{15}2$.', 'الحد لم يعد 7 بل $\\frac{15}2$.'), 'neutre'],
          [L('neutre, pH = 7', 'neutral, pH = 7', 'محايد، pH = 7'), L('7 correspond à $pK_e=14$.', '7 corresponds to $pK_e=14$.', '7 توافق $pK_e=14$.'), 'neutre'],
          [L('neutre, pH = 15', 'neutral, pH = 15', 'محايد، pH = 15'), L('Il faut la moitié de $pK_e$.', 'Take half of $pK_e$.', 'يجب أخذ نصف $pK_e$.'), 'calc']],
          '$[\\ce{H3O+}]^2=K_e\\ \\Rightarrow\\ \\text{pH}=\\frac{15}2$')],
      apply: [
        q('k8-a1', 2, s1, L('Eau pure à 25 °C : $\\sigma=5{,}5\\times10^{-6}\\,\\text{S/m}$, $\\lambda_1+\\lambda_2=54{,}9\\times10^{-3}\\,\\text{S·m}^2\\text{/mol}$. $[\\ce{H3O+}]=$ ?', 'Pure water at 25 °C: $\\sigma=5{,}5\\times10^{-6}\\,\\text{S/m}$, $\\lambda_1+\\lambda_2=54{,}9\\times10^{-3}\\,\\text{S·m}^2\\text{/mol}$. $[\\ce{H3O+}]=$ ?', 'ماء خالص عند 25 °C: $\\sigma=5{,}5\\times10^{-6}\\,\\text{S/m}$ و$\\lambda_1+\\lambda_2=54{,}9\\times10^{-3}\\,\\text{S·m}^2\\text{/mol}$. $[\\ce{H3O+}]=$ ؟'), '$1{,}0\\times10^{-7}\\,\\text{mol/L}$', [
          ['$1{,}0\\times10^{-4}\\,\\text{mol/L}$', L('Ce nombre est en mol/m³.', 'This number is in mol/m³.', 'هذا العدد بـmol/m³.'), 'unite'],
          ['$1{,}0\\times10^{-14}\\,\\text{mol/L}$', L('C’est la valeur de $K_e$.', 'That is the value of $K_e$.', 'هذه قيمة $K_e$.'), 'ke'],
          ['$1{,}0\\times10^{-1}\\,\\text{mol/L}$', L('mol/m³ vers mol/L : on divise par 1000.', 'mol/m³ to mol/L: divide by 1000.', 'من mol/m³ إلى mol/L: نقسم على 1000.'), 'unite']],
          '$\\frac{5{,}5\\times10^{-6}}{54{,}9\\times10^{-3}}=1{,}0\\times10^{-4}\\,\\text{mol/m}^3$',
          [L('$[\\ce{H3O+}]=[\\ce{HO-}]$ : mets la concentration en facteur dans $\\sigma$.', '$[\\ce{H3O+}]=[\\ce{HO-}]$: factor the concentration out of $\\sigma$.', '$[\\ce{H3O+}]=[\\ce{HO-}]$: عمل بالتركيز في $\\sigma$.')], [[L('Relation', 'Relation', 'العلاقة'), '$\\sigma=(\\lambda_1+\\lambda_2)\\,c$'], [L('Unité', 'Unit', 'الوحدة'), '$1\\,\\text{mol/m}^3=10^{-3}\\,\\text{mol/L}$']]),
        q('k8-a2', 2, s1, L('À 0 °C ($pK_e=15$), une solution a un pH de $7{,}2$. Elle est…', 'At 0 °C ($pK_e=15$), a solution has pH $7{,}2$. It is…', 'عند 0 °C ($pK_e=15$) لمحلول pH يساوي $7{,}2$. إنه…'), L('acide', 'acidic', 'حمضي'), [
          [L('basique', 'basic', 'قاعدي'), L('Tu compares à 7, la limite de 25 °C.', 'You compare with 7, the limit at 25 °C.', 'قارنت بـ7، وهي الحد عند 25 °C.'), 'neutre'],
          [L('neutre', 'neutral', 'محايد'), L('Proche de la limite, mais pas égal.', 'Close to the limit, but not equal.', 'قريب من الحد لكنه لا يساويه.'), 'neutre'],
          [L('impossible à dire sans $C$', 'impossible to say without $C$', 'لا يمكن الجواب بدون $C$'), L('Le pH et $pK_e$ suffisent.', 'The pH and $pK_e$ are enough.', 'pH و$pK_e$ يكفيان.'), 'neutre']],
          '$7{,}2\\lt\\frac{15}2=7{,}5$', [L('Quelle est la limite à cette température ?', 'What is the limit at this temperature?', 'ما الحد عند هذه الدرجة؟')], [[L('Limite', 'Limit', 'الحد'), '$\\frac12pK_e$'], [L('Comparer', 'Compare', 'المقارنة'), L('De quel côté est $7{,}2$ ?', 'On which side is $7{,}2$?', 'في أي جهة توجد $7{,}2$؟')]])],
      mastery: [
        q('k8-m1', 3, s1, L('À 50 °C, $pK_e=13{,}3$. Une solution contient $[\\ce{HO-}]=1{,}0\\times10^{-5}\\,\\text{mol/L}$. Son pH ?', 'At 50 °C, $pK_e=13{,}3$. A solution has $[\\ce{HO-}]=1{,}0\\times10^{-5}\\,\\text{mol/L}$. Its pH?', 'عند 50 °C، $pK_e=13{,}3$. محلول فيه $[\\ce{HO-}]=1{,}0\\times10^{-5}\\,\\text{mol/L}$. كم pH؟'), '$8{,}3$', [
          ['$9{,}0$', L('Tu as pris $pK_e=14$.', 'You used $pK_e=14$.', 'أخذت $pK_e=14$.'), 'neutre'],
          ['$5{,}0$', L('C’est $-\\log[\\ce{HO-}]$.', 'That is $-\\log[\\ce{HO-}]$.', 'هذا $-\\log[\\ce{HO-}]$.'), 'ke'],
          ['$6{,}65$', L('C’est le pH neutre à 50 °C.', 'That is the neutral pH at 50 °C.', 'هذا pH المحايد عند 50 °C.'), 'neutre']],
          '$\\text{pH}=pK_e+\\log[\\ce{HO-}]=13{,}3-5$', [L('$K_e$ relie les deux ions à toute température.', '$K_e$ links both ions at any temperature.', '$K_e$ تربط الأيونين عند كل درجة حرارة.')], [[L('Relation', 'Relation', 'العلاقة'), '$[\\ce{H3O+}]=\\frac{K_e}{[\\ce{HO-}]}$'], [L('Logarithme', 'Logarithm', 'اللوغاريتم'), '$\\text{pH}=pK_e+\\log[\\ce{HO-}]$']]),
        q('k8-m2', 3, s1, L('Taux d’avancement de l’autoprotolyse à 25 °C dans $1\\,\\text{L}$ d’eau ($1000\\,\\text{g}$, $M=18\\,\\text{g/mol}$) ?', 'Advancement ratio of autoprotolysis at 25 °C in $1\\,\\text{L}$ of water ($1000\\,\\text{g}$, $M=18\\,\\text{g/mol}$)?', 'نسبة تقدم التحلل البروتوني الذاتي عند 25 °C في $1\\,\\text{L}$ من الماء ($1000\\,\\text{g}$، $M=18\\,\\text{g/mol}$)؟'), '$3{,}6\\times10^{-9}$', [
          ['$1{,}8\\times10^{-9}$', L('Il faut deux molécules d’eau par réaction : $x_{max}=\\frac n2$.', 'Each reaction needs two water molecules: $x_{max}=\\frac n2$.', 'كل تفاعل يحتاج جزيئتي ماء: $x_{max}=\\frac n2$.'), 'calc'],
          ['$1{,}0\\times10^{-7}$', L('C’est $x_f$ en mol, pas $\\tau$.', 'That is $x_f$ in mol, not $\\tau$.', 'هذا $x_f$ بـmol وليس $\\tau$.'), 'calc'],
          ['$1{,}0\\times10^{-14}$', L('C’est $K_e$.', 'That is $K_e$.', 'هذه $K_e$.'), 'ke']],
          '$n=\\frac{1000}{18}=55{,}6\\,\\text{mol}\\ ,\\ x_{max}=27{,}8\\,\\text{mol}\\ ,\\ \\tau=\\frac{10^{-7}}{27{,}8}$', [L('$x_f$ vient du pH, $x_{max}$ vient de la masse d’eau.', '$x_f$ comes from the pH, $x_{max}$ from the mass of water.', '$x_f$ من pH و$x_{max}$ من كتلة الماء.')], [[L('Final', 'Final', 'النهائي'), '$x_f=[\\ce{H3O+}]V$'], [L('Maximal', 'Maximum', 'الأقصى'), '$n(\\ce{H2O})-2x_{max}=0$']])]
    }
  };
  review('k8', [
    ['definition', L('Solution neutre', 'Neutral solution', 'محلول محايد'), '$[\\ce{H3O+}]=[\\ce{HO-}]$'],
    ['condition', L('Limite entre acide et basique', 'Limit between acidic and basic', 'الحد بين الحمضي والقاعدي'), L('$\\frac12pK_e$ : $7$ à 25 °C, $7{,}5$ à 0 °C.', '$\\frac12pK_e$: $7$ at 25 °C, $7{,}5$ at 0 °C.', '$\\frac12pK_e$: $7$ عند 25 °C و$7{,}5$ عند 0 °C.')],
    ['mistake', L('« pH = 7,2, donc basique »', '“pH = 7.2, so basic”', '«pH = 7,2 إذن قاعدي»'), L('Vérifie d’abord la température : la limite est $\\frac12pK_e$.', 'Check the temperature first: the limit is $\\frac12pK_e$.', 'تحقق أولا من درجة الحرارة: الحد هو $\\frac12pK_e$.')]], [
    ['relation', L('Condition sur le pH d’une solution acide', 'Condition on the pH of an acidic solution', 'شرط pH لمحلول حمضي'), '$\\text{pH}\\lt\\frac12pK_e$'],
    ['reasoning', L('Pourquoi l’eau pure conduit-elle un peu ?', 'Why does pure water conduct a little?', 'لماذا يوصل الماء الخالص قليلا؟'), L('L’autoprotolyse produit des ions $\\ce{H3O+}$ et $\\ce{HO-}$.', 'Autoprotolysis produces $\\ce{H3O+}$ and $\\ce{HO-}$ ions.', 'التحلل البروتوني الذاتي ينتج $\\ce{H3O+}$ و$\\ce{HO-}$.')],
    ['reasoning', L('Démontre : acide $\\Rightarrow\\text{pH}\\lt\\frac12pK_e$.', 'Prove: acidic $\\Rightarrow\\text{pH}\\lt\\frac12pK_e$.', 'برهن: حمضي $\\Rightarrow\\text{pH}\\lt\\frac12pK_e$.'), '$[\\ce{H3O+}]^2\\gt[\\ce{H3O+}][\\ce{HO-}]=K_e\\ \\Rightarrow\\ 2\\,\\text{pH}\\lt pK_e$']]);

  /* ───────── k9 · force ───────── */
  const s2 = L('Comparer la force de deux acides ou de deux bases', 'Compare the strength of two acids or two bases', 'مقارنة قوة حمضين أو قاعدتين');
  S.concepts.k9 = {
    sci: L(
R`<p>Un acide est d’autant plus <strong>fort</strong> qu’il cède facilement son proton à l’eau.</p>
<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>Le plus fort (même $C$)</th><th>$\tau$</th><th>pH</th><th>$pK_A$</th><th>$K_A$</th></tr></thead><tbody><tr><td>acide</td><td>plus grand</td><td>plus petit</td><td>plus petit</td><td>plus grand</td></tr><tr><td>base</td><td>plus grand</td><td>plus grand</td><td>plus grand</td><td>plus petit</td></tr></tbody></table></div>
<p><strong>Pourquoi pour l’acide ?</strong> $K_A=\frac{C\tau^2}{1-\tau}$. À même $C$, une plus grande $K_A$ donne un plus grand $\tau$, donc plus de $\ce{H3O+}$ et un pH plus petit.</p>
<p><strong>Pourquoi pour la base ?</strong> Dans l’eau, sa constante est $K=\frac{K_e}{K_A}$ : elle est grande quand $K_A$ est petite.</p>
<div class="su-key"><p>Dans un couple, plus l’acide est fort, plus sa base conjuguée est faible.</p></div>
${S.fig('force', 'Axe des pKA : l’acide est plus fort vers la gauche, la base est plus forte vers la droite.')}
<aside class="su-focus" data-kind="mistake"><p>Le pH et $\tau$ ne comparent les forces qu’à <strong>même concentration</strong>. Sinon, compare les $pK_A$ : ils ne dépendent pas de $C$.</p></aside>`,
R`<p>An acid is <strong>stronger</strong> when it gives its proton to water more easily.</p>
<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>The stronger one (same $C$)</th><th>$\tau$</th><th>pH</th><th>$pK_A$</th><th>$K_A$</th></tr></thead><tbody><tr><td>acid</td><td>larger</td><td>lower</td><td>lower</td><td>larger</td></tr><tr><td>base</td><td>larger</td><td>higher</td><td>higher</td><td>smaller</td></tr></tbody></table></div>
<p><strong>Why, for the acid?</strong> $K_A=\frac{C\tau^2}{1-\tau}$. At the same $C$, a larger $K_A$ gives a larger $\tau$, so more $\ce{H3O+}$ and a lower pH.</p>
<p><strong>Why, for the base?</strong> In water, its constant is $K=\frac{K_e}{K_A}$: it is large when $K_A$ is small.</p>
<div class="su-key"><p>In a pair, the stronger the acid, the weaker its conjugate base.</p></div>
${S.fig('force', 'pKA axis: the acid is stronger to the left, the base is stronger to the right.')}
<aside class="su-focus" data-kind="mistake"><p>pH and $\tau$ compare strengths only at the <strong>same concentration</strong>. Otherwise compare the $pK_A$ values: they do not depend on $C$.</p></aside>`,
R`<p>يكون الحمض <strong>أقوى</strong> كلما فقد بروتونه للماء بسهولة أكبر.</p>
<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>الأقوى (نفس $C$)</th><th>$\tau$</th><th>pH</th><th>$pK_A$</th><th>$K_A$</th></tr></thead><tbody><tr><td>حمض</td><td>أكبر</td><td>أصغر</td><td>أصغر</td><td>أكبر</td></tr><tr><td>قاعدة</td><td>أكبر</td><td>أكبر</td><td>أكبر</td><td>أصغر</td></tr></tbody></table></div>
<p><strong>لماذا بالنسبة للحمض؟</strong> $K_A=\frac{C\tau^2}{1-\tau}$. عند نفس $C$، كلما كبرت $K_A$ كبرت $\tau$، فيزيد $\ce{H3O+}$ وينقص pH.</p>
<p><strong>لماذا بالنسبة للقاعدة؟</strong> في الماء ثابتتها $K=\frac{K_e}{K_A}$: تكون كبيرة عندما تكون $K_A$ صغيرة.</p>
<div class="su-key"><p>في نفس المزدوجة: كلما كان الحمض أقوى كانت قاعدته المرافقة أضعف.</p></div>
${S.fig('force', 'محور <bdi>pKA</bdi>: الحمض أقوى نحو اليسار، والقاعدة أقوى نحو اليمين.')}
<aside class="su-focus" data-kind="mistake"><p>pH و$\tau$ لا يقارنان القوة إلا عند <strong>نفس التركيز</strong>. وإلا قارن قيم $pK_A$ لأنها لا تتعلق بـ$C$.</p></aside>`,
R`<div class="su-key"><ul><li>Acide قوي: $pK_A$ صغير.</li><li>Base قوية: $pK_A$ كبير.</li></ul></div>${S.fig('force', 'l’acide كيقوى لليسر، la base كتقوى لليمن.')}<aside class="su-focus" data-kind="mistake"><p>قبل ما تقارن le pH، شوف واش $C$ هي نفسها. إلا ماشي نفسها قارن $pK_A$.</p></aside>`),
    child: L(
R`<p>L’acide tient une balle, le proton. Un acide fort la lance au premier regard. Un acide faible la garde presque toujours. Et quand il l’a enfin lancée, il veut la reprendre : sa base est donc forte. $pK_A$ mesure à quel point il serre la balle.</p>`,
R`<p>The acid holds a ball, the proton. A strong acid throws it at first glance. A weak acid almost always keeps it. Once it has let go, it wants the ball back: so its base is strong. $pK_A$ measures how tightly it holds the ball.</p>`,
R`<p>الحمض يمسك كرة هي البروتون. الحمض القوي يرميها فورا، والضعيف يحتفظ بها غالبا. وعندما يرميها يريد استرجاعها: قاعدته إذن قوية. $pK_A$ تقيس شدة تمسكه بالكرة.</p>`,
R`<p>الحمض شاد كرة. القوي كيرميها دغيا ($pK_A$ صغير). الضعيف كيزير عليها ($pK_A$ كبير)، والقاعدة ديالو كتبغي ترجعها.</p>`),
    alt: [alt('example', R`<p>Trois acides à $C=10^{-2}\,\text{mol/L}$ :</p><div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>Acide</th><th>$pK_A$</th><th>pH</th><th>$\tau$</th></tr></thead><tbody><tr><td>$\ce{HCOOH}$</td><td>3,8</td><td>2,9</td><td>12 %</td></tr><tr><td>$\ce{CH3COOH}$</td><td>4,8</td><td>3,4</td><td>3,9 %</td></tr><tr><td>$\ce{NH4+}$</td><td>9,2</td><td>5,6</td><td>0,025 %</td></tr></tbody></table></div>`, R`<p>Three acids at $C=10^{-2}\,\text{mol/L}$:</p><div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>Acid</th><th>$pK_A$</th><th>pH</th><th>$\tau$</th></tr></thead><tbody><tr><td>$\ce{HCOOH}$</td><td>3.8</td><td>2.9</td><td>12%</td></tr><tr><td>$\ce{CH3COOH}$</td><td>4.8</td><td>3.4</td><td>3.9%</td></tr><tr><td>$\ce{NH4+}$</td><td>9.2</td><td>5.6</td><td>0.025%</td></tr></tbody></table></div>`, R`<p>ثلاثة أحماض بتركيز $C=10^{-2}\,\text{mol/L}$:</p><div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>الحمض</th><th>$pK_A$</th><th>pH</th><th>$\tau$</th></tr></thead><tbody><tr><td>$\ce{HCOOH}$</td><td>3,8</td><td>2,9</td><td>12%</td></tr><tr><td>$\ce{CH3COOH}$</td><td>4,8</td><td>3,4</td><td>3,9%</td></tr><tr><td>$\ce{NH4+}$</td><td>9,2</td><td>5,6</td><td>0,025%</td></tr></tbody></table></div>`)],
    stages: {
      understand: [
        q('k9-u1', 1, s2, L('$pK_A$ : méthanoïque $3{,}8$, benzoïque $4{,}2$, éthanoïque $4{,}8$. L’acide le plus fort ?', '$pK_A$: methanoic $3{,}8$, benzoic $4{,}2$, ethanoic $4{,}8$. The strongest acid?', '$pK_A$: الميثانويك $3{,}8$، البنزويك $4{,}2$، الإيثانويك $4{,}8$. أي حمض أقوى؟'), L('méthanoïque', 'methanoic', 'الميثانويك'), [
          [L('éthanoïque', 'ethanoic', 'الإيثانويك'), L('Grand $pK_A$ : petite constante $K_A$.', 'High $pK_A$: small constant $K_A$.', '$pK_A$ كبير يعني $K_A$ صغيرة.'), 'force'],
          [L('benzoïque', 'benzoic', 'البنزويك'), L('Un autre a un $pK_A$ plus petit.', 'Another one has a lower $pK_A$.', 'يوجد حمض له $pK_A$ أصغر.'), 'force'],
          [L('on ne peut pas savoir sans $C$', 'impossible to know without $C$', 'لا يمكن معرفة ذلك بدون $C$'), L('$pK_A$ ne dépend pas de $C$.', '$pK_A$ does not depend on $C$.', '$pK_A$ لا يتعلق بـ$C$.'), 'force']],
          L('Le plus petit $pK_A$ donne la plus grande $K_A$.', 'The lowest $pK_A$ gives the largest $K_A$.', 'أصغر $pK_A$ يعطي أكبر $K_A$.')),
        q('k9-u2', 1, s2, L('Deux bases, même $C$. La plus forte est celle qui a…', 'Two bases, same $C$. The stronger one has…', 'قاعدتان بنفس $C$. الأقوى هي التي لها…'), L('le pH le plus élevé', 'the higher pH', 'أكبر pH'), [
          [L('le pH le plus bas', 'the lower pH', 'أصغر pH'), L('C’est la règle des acides.', 'That is the rule for acids.', 'هذه قاعدة الأحماض.'), 'force'],
          [L('le plus petit $pK_A$', 'the lower $pK_A$', 'أصغر $pK_A$'), L('Son acide conjugué serait plus fort, donc elle plus faible.', 'Its conjugate acid would be stronger, so the base weaker.', 'سيكون حمضها المرافق أقوى، إذن هي أضعف.'), 'force'],
          [L('le plus petit taux $\\tau$', 'the smaller ratio $\\tau$', 'أصغر نسبة $\\tau$'), L('Une base forte réagit davantage avec l’eau.', 'A strong base reacts more with water.', 'القاعدة القوية تتفاعل أكثر مع الماء.'), 'force']],
          L('Plus de $\\ce{HO-}$ formés, donc un pH plus grand.', 'More $\\ce{HO-}$ formed, so a higher pH.', 'تتكون كمية أكبر من $\\ce{HO-}$، فيرتفع pH.'))],
      apply: [
        q('k9-a1', 2, s2, L('Trois acides à la même concentration : pH(A) = 2,9 ; pH(B) = 3,4 ; pH(D) = 3,1. Du plus fort au plus faible :', 'Three acids at the same concentration: pH(A) = 2.9; pH(B) = 3.4; pH(D) = 3.1. From strongest to weakest:', 'ثلاثة أحماض بنفس التركيز: pH(A) = 2,9؛ pH(B) = 3,4؛ pH(D) = 3,1. من الأقوى إلى الأضعف:'), 'A, D, B', [
          ['B, D, A', L('Un pH élevé signifie moins de $\\ce{H3O+}$.', 'A high pH means less $\\ce{H3O+}$.', 'pH المرتفع يعني $\\ce{H3O+}$ أقل.'), 'force'],
          ['A, B, D', L('Range les pH : $2{,}9$, puis $3{,}1$, puis $3{,}4$.', 'Sort the pH values: $2{,}9$, then $3{,}1$, then $3{,}4$.', 'رتب قيم pH: $2{,}9$ ثم $3{,}1$ ثم $3{,}4$.'), 'calc'],
          ['D, A, B', L('A a le pH le plus petit.', 'A has the lowest pH.', 'لـA أصغر pH.'), 'calc']],
          L('Même $C$ : le plus fort a le plus petit pH.', 'Same $C$: the strongest has the lowest pH.', 'نفس $C$: الأقوى له أصغر pH.'), [L('Les concentrations sont-elles égales ?', 'Are the concentrations equal?', 'هل التراكيز متساوية؟')], [[L('Condition', 'Condition', 'الشرط'), L('Même $C$ : on peut comparer les pH.', 'Same $C$: pH values can be compared.', 'نفس $C$: يمكن مقارنة pH.')]]),
        q('k9-a2', 2, s2, L('$pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$ et $pK_A(\\ce{CH3NH3+}/\\ce{CH3NH2})=10{,}7$. Combien de fois la constante de $\\ce{CH3NH2}$ dans l’eau est-elle plus grande que celle de $\\ce{NH3}$ ?', '$pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$ and $pK_A(\\ce{CH3NH3+}/\\ce{CH3NH2})=10{,}7$. How many times larger is the constant of $\\ce{CH3NH2}$ in water than that of $\\ce{NH3}$?', '$pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$ و$pK_A(\\ce{CH3NH3+}/\\ce{CH3NH2})=10{,}7$. كم مرة ثابتة $\\ce{CH3NH2}$ في الماء أكبر من ثابتة $\\ce{NH3}$؟'), L('environ 32 fois', 'about 32 times', 'حوالي 32 مرة'), [
          [L('1,5 fois', '1.5 times', '1,5 مرة'), L('$1{,}5$ est l’écart des $pK_A$ : prends $10^{1{,}5}$.', '$1{,}5$ is the gap between the $pK_A$: take $10^{1{,}5}$.', '$1{,}5$ هو الفرق بين $pK_A$: خذ $10^{1{,}5}$.'), 'calc'],
          [L('0,032 fois', '0.032 times', '0,032 مرة'), L('Rapport inversé : c’est $K_e$ qui est en haut.', 'Inverted ratio: $K_e$ is on top.', 'الخارج مقلوب: $K_e$ في البسط.'), 'force'],
          [L('1,2 fois', '1.2 times', '1,2 مرة'), L('On ne divise pas les $pK_A$.', 'The $pK_A$ values are not divided.', 'لا نقسم قيم $pK_A$.'), 'calc']],
          '$\\frac{K_e/K_{A2}}{K_e/K_{A1}}=\\frac{K_{A1}}{K_{A2}}=10^{10{,}7-9{,}2}=10^{1{,}5}\\approx32$', [L('Base dans l’eau : $K=\\frac{K_e}{K_A}$.', 'Base in water: $K=\\frac{K_e}{K_A}$.', 'قاعدة في الماء: $K=\\frac{K_e}{K_A}$.')], [[L('Rapport', 'Ratio', 'النسبة'), L('$K_e$ se simplifie.', '$K_e$ cancels.', 'تختزل $K_e$.')], [L('Puissance', 'Power', 'القوة'), '$10^{\\,pK_{A2}-pK_{A1}}$']])],
      mastery: [
        q('k9-m1', 3, s2, L('Acide 1 : $C=0{,}10\\,\\text{mol/L}$, pH = 2,88. Acide 2 : $C=1{,}0\\times10^{-3}\\,\\text{mol/L}$, pH = 3,46. Le plus fort ?', 'Acid 1: $C=0{,}10\\,\\text{mol/L}$, pH = 2.88. Acid 2: $C=1{,}0\\times10^{-3}\\,\\text{mol/L}$, pH = 3.46. Which is stronger?', 'الحمض 1: $C=0{,}10\\,\\text{mol/L}$ وpH = 2,88. الحمض 2: $C=1{,}0\\times10^{-3}\\,\\text{mol/L}$ وpH = 3,46. أيهما أقوى؟'), L('acide 2, $K_A=1{,}8\\times10^{-4}$', 'acid 2, $K_A=1{,}8\\times10^{-4}$', 'الحمض 2، $K_A=1{,}8\\times10^{-4}$'), [
          [L('acide 1, son pH est plus petit', 'acid 1, its pH is lower', 'الحمض 1 لأن pH أصغر'), L('Les concentrations sont différentes.', 'The concentrations are different.', 'التركيزان مختلفان.'), 'force'],
          [L('acide 1, $K_A=1{,}8\\times10^{-5}$', 'acid 1, $K_A=1{,}8\\times10^{-5}$', 'الحمض 1، $K_A=1{,}8\\times10^{-5}$'), L('Valeur juste, mais c’est la plus petite des deux.', 'Right value, but it is the smaller one.', 'القيمة صحيحة لكنها الأصغر.'), 'force'],
          [L('acide 2, $K_A=0{,}35$', 'acid 2, $K_A=0{,}35$', 'الحمض 2، $K_A=0{,}35$'), L('$0{,}35$ est $\\tau$.', '$0{,}35$ is $\\tau$.', '$0{,}35$ هي $\\tau$.'), 'ka']],
          '$K_{A2}=\\frac{(3{,}5\\times10^{-4})^2}{10^{-3}-3{,}5\\times10^{-4}}=1{,}8\\times10^{-4}\\gt K_{A1}=\\frac{(1{,}3\\times10^{-3})^2}{0{,}10-1{,}3\\times10^{-3}}=1{,}8\\times10^{-5}$',
          [L('Le pH dépend aussi de $C$ : quelle grandeur n’en dépend pas ?', 'pH also depends on $C$: which quantity does not?', 'pH يتعلق أيضا بـ$C$: أي مقدار لا يتعلق بها؟')], [[L('Outil', 'Tool', 'الأداة'), '$K_A=\\frac{h^2}{C-h}\\ ,\\ h=10^{-\\text{pH}}$'], [L('Comparer', 'Compare', 'المقارنة'), L('Compare les deux constantes.', 'Compare both constants.', 'قارن الثابتتين.')]]),
        q('k9-m2', 3, s2, L('$pK_A$ : benzoïque $4{,}2$, méthanoïque $3{,}8$. Réaction de l’acide benzoïque avec $\\ce{HCOO-}$ : $K$ vaut…', '$pK_A$: benzoic $4{,}2$, methanoic $3{,}8$. Reaction of benzoic acid with $\\ce{HCOO-}$: $K$ is…', '$pK_A$: البنزويك $4{,}2$، الميثانويك $3{,}8$. تفاعل حمض البنزويك مع $\\ce{HCOO-}$: $K$ تساوي…'), L('$0{,}40$ : l’acide le plus faible réagit peu', '$0{,}40$: the weaker acid reacts little', '$0{,}40$: الحمض الأضعف يتفاعل قليلا'), [
          [L('$2{,}5$ : réaction favorisée', '$2{,}5$: favoured reaction', '$2{,}5$: تفاعل مفضل'), L('C’est la constante de la réaction inverse.', 'That is the constant of the reverse reaction.', 'هذه ثابتة التفاعل المعاكس.'), 'cas'],
          [L('$-0{,}4$ : impossible', '$-0{,}4$: impossible', '$-0{,}4$: مستحيل'), L('$-0{,}4$ est l’exposant.', '$-0{,}4$ is the exponent.', '$-0{,}4$ هو الأس.'), 'calc'],
          [L('$1{,}0\\times10^{-8}$ : aucune réaction', '$1{,}0\\times10^{-8}$: no reaction', '$1{,}0\\times10^{-8}$: لا تفاعل'), L('On divise les $K_A$, on ne les multiplie pas.', 'The $K_A$ are divided, not multiplied.', 'نقسم ثابتتي الحمضية ولا نضربهما.'), 'cas']],
          '$K=10^{3{,}8-4{,}2}=10^{-0{,}4}=0{,}40$', [L('$K=\\frac{K_A(\\text{acide qui réagit})}{K_A(\\text{acide formé})}$', '$K=\\frac{K_A(\\text{reacting acid})}{K_A(\\text{acid formed})}$', '$K$ هي $K_A$ للحمض المتفاعل على $K_A$ للحمض الناتج.')], [[L('Exposant', 'Exponent', 'الأس'), L('$pK_A$ de l’acide formé moins $pK_A$ de l’acide qui réagit.', '$pK_A$ of the acid formed minus $pK_A$ of the reacting acid.', '$pK_A$ للحمض الناتج ناقص $pK_A$ للحمض المتفاعل.')]])]
    }
  };
  review('k9', [
    ['property', L('Acide le plus fort : $pK_A$ et $K_A$', 'Stronger acid: $pK_A$ and $K_A$', 'الحمض الأقوى: $pK_A$ و$K_A$'), L('$pK_A$ plus petit, $K_A$ plus grande.', 'Lower $pK_A$, larger $K_A$.', '$pK_A$ أصغر و$K_A$ أكبر.')],
    ['property', L('Base la plus forte : $pK_A$ et $K_A$', 'Stronger base: $pK_A$ and $K_A$', 'القاعدة الأقوى: $pK_A$ و$K_A$'), L('$pK_A$ plus grand, $K_A$ plus petite.', 'Higher $pK_A$, smaller $K_A$.', '$pK_A$ أكبر و$K_A$ أصغر.')],
    ['mistake', L('Comparer deux acides par leur pH : quelle précaution ?', 'Comparing two acids by their pH: what care is needed?', 'مقارنة حمضين بواسطة pH: ما الاحتياط؟'), L('Il faut la même concentration.', 'The concentration must be the same.', 'يجب أن يكون التركيز نفسه.')]], [
    ['reasoning', L('Pourquoi un acide fort a-t-il une base conjuguée faible ?', 'Why does a strong acid have a weak conjugate base?', 'لماذا للحمض القوي قاعدة مرافقة ضعيفة؟'), L('$K(\\text{base})=\\frac{K_e}{K_A}$ : grande $K_A$, petite constante pour la base.', '$K(\\text{base})=\\frac{K_e}{K_A}$: large $K_A$, small constant for the base.', '$K(\\text{base})=\\frac{K_e}{K_A}$: $K_A$ كبيرة تعطي ثابتة صغيرة للقاعدة.')],
    ['relation', L('Même $C$ : lien entre force de l’acide et pH', 'Same $C$: link between acid strength and pH', 'نفس $C$: العلاقة بين قوة الحمض وpH'), L('Plus fort, pH plus petit.', 'Stronger, lower pH.', 'أقوى يعني pH أصغر.')],
    ['reasoning', L('Concentrations différentes : que comparer ?', 'Different concentrations: what to compare?', 'تركيزان مختلفان: ماذا نقارن؟'), L('$K_A$ ou $pK_A$.', '$K_A$ or $pK_A$.', '$K_A$ أو $pK_A$.')]]);

  /* ───────── k10 · indicateurs ───────── */
  const s3 = L('Choisir un indicateur coloré', 'Choose a coloured indicator', 'اختيار كاشف ملون');
  S.concepts.k10 = {
    sci: L(
R`<div class="su-def"><p>Un <strong>indicateur coloré</strong> est un couple $\ce{HInd}/\ce{Ind-}$ dont l’acide et la base n’ont pas la même couleur.</p></div>
<p><strong>Quelle couleur voit-on ?</strong> On applique $\text{pH}=pK_A+\log\frac{[\ce{Ind-}]}{[\ce{HInd}]}$.</p>
<ul><li>$[\ce{HInd}]\gt10\,[\ce{Ind-}]$ : $\log\frac{[\ce{Ind-}]}{[\ce{HInd}]}\lt-1$, donc $\text{pH}\lt pK_A-1$. <strong>Teinte acide</strong>.</li><li>$[\ce{Ind-}]\gt10\,[\ce{HInd}]$ : $\text{pH}\gt pK_A+1$. <strong>Teinte basique</strong>.</li><li>Entre les deux : <strong>teinte sensible</strong>, c’est la <strong>zone de virage</strong>.</li></ul>
${S.fig('bbt', 'Bleu de bromothymol : jaune, vert, bleu.')}
<p><strong>Dosage colorimétrique.</strong> On ajoute quelques gouttes d’indicateur dans le bécher. Le changement de couleur annonce l’équivalence.</p>
<div class="su-key"><p>Bon indicateur : sa zone de virage <strong>contient $\text{pH}_E$</strong>.</p></div>
${S.fig('indic', 'Trois zones de virage et un dosage où pHE = 8,3.')}
<aside class="su-focus" data-kind="cond"><p>La règle $pK_A\pm1$ est approchée. La zone réelle se lit dans un tableau : pour le bleu de bromothymol, de $6$ à $7{,}6$.</p></aside>`,
R`<div class="su-def"><p>A <strong>coloured indicator</strong> is a pair $\ce{HInd}/\ce{Ind-}$ whose acid and base do not have the same colour.</p></div>
<p><strong>Which colour do we see?</strong> Apply $\text{pH}=pK_A+\log\frac{[\ce{Ind-}]}{[\ce{HInd}]}$.</p>
<ul><li>$[\ce{HInd}]\gt10\,[\ce{Ind-}]$: $\log\frac{[\ce{Ind-}]}{[\ce{HInd}]}\lt-1$, so $\text{pH}\lt pK_A-1$. <strong>Acid colour</strong>.</li><li>$[\ce{Ind-}]\gt10\,[\ce{HInd}]$: $\text{pH}\gt pK_A+1$. <strong>Basic colour</strong>.</li><li>In between: <strong>mixed colour</strong>, this is the <strong>colour-change zone</strong>.</li></ul>
${S.fig('bbt', 'Bromothymol blue: yellow, green, blue.')}
<p><strong>Colour titration.</strong> Add a few drops of indicator to the beaker. The change of colour announces equivalence.</p>
<div class="su-key"><p>Good indicator: its colour-change zone <strong>contains $\text{pH}_E$</strong>.</p></div>
${S.fig('indic', 'Three colour-change zones and a titration where pHE = 8.3.')}
<aside class="su-focus" data-kind="cond"><p>The rule $pK_A\pm1$ is approximate. The real zone is read in a table: for bromothymol blue, from $6$ to $7{,}6$.</p></aside>`,
R`<div class="su-def"><p><strong>الكاشف الملون</strong> مزدوجة $\ce{HInd}/\ce{Ind-}$ يختلف فيها لون الحمض عن لون القاعدة.</p></div>
<p><strong>أي لون نرى؟</strong> نطبق $\text{pH}=pK_A+\log\frac{[\ce{Ind-}]}{[\ce{HInd}]}$.</p>
<ul><li>$[\ce{HInd}]\gt10\,[\ce{Ind-}]$: $\log\frac{[\ce{Ind-}]}{[\ce{HInd}]}\lt-1$ إذن $\text{pH}\lt pK_A-1$. <strong>لون الحمض</strong>.</li><li>$[\ce{Ind-}]\gt10\,[\ce{HInd}]$: $\text{pH}\gt pK_A+1$. <strong>لون القاعدة</strong>.</li><li>بينهما: <strong>لون وسيط</strong>، وهي <strong>منطقة الانعطاف</strong>.</li></ul>
${S.fig('bbt', 'أزرق البروموثيمول: أصفر، أخضر، أزرق.')}
<p><strong>المعايرة الملوانية.</strong> نضيف قطرات من الكاشف إلى الكأس. تغير اللون يعلن التكافؤ.</p>
<div class="su-key"><p>الكاشف المناسب: منطقة انعطافه <strong>تضم $\text{pH}_E$</strong>.</p></div>
${S.fig('indic', 'ثلاث مناطق انعطاف ومعايرة فيها <bdi>pHE = 8,3</bdi>.')}
<aside class="su-focus" data-kind="cond"><p>قاعدة $pK_A\pm1$ تقريبية. المنطقة الحقيقية تقرأ في جدول: لأزرق البروموثيمول من $6$ إلى $7{,}6$.</p></aside>`,
R`<div class="su-key"><ul><li>pH صغير: لون $\ce{HInd}$.</li><li>pH كبير: لون $\ce{Ind-}$.</li><li>ف الوسط: la zone de virage.</li></ul></div>${S.fig('indic', 'خاص la zone de virage يكون فيها pHE.')}<aside class="su-focus" data-kind="mistake"><p>ما تختارش l’indicateur حيت اللون زوين: قلب على اللي فيه $\text{pH}_E$.</p></aside>`),
    child: L(
R`<p>L’indicateur est un gardien qui change de veste quand le pH franchit sa porte. Pour savoir quand l’équivalence passe, place le gardien à la bonne porte : celle de $\text{pH}_E$. Un gardien posté trop tôt sonne avant l’heure.</p>`,
R`<p>The indicator is a guard who changes jacket when the pH walks through the guard’s door. To know when equivalence passes, put the guard at the right door: the one at $\text{pH}_E$. A guard placed too early rings too soon.</p>`,
R`<p>الكاشف حارس يغير سترته عندما يعبر pH بابه. لتعرف متى يمر التكافؤ ضع الحارس في الباب الصحيح: باب $\text{pH}_E$. الحارس الموضوع مبكرا ينبه قبل الوقت.</p>`,
R`<p>l’indicateur بحال عساس كيبدل الجاكيطة ملي كيدوز le pH من الباب ديالو. حطو ف الباب ديال $\text{pH}_E$.</p>`),
    alt: [alt('steps', R`<ol><li>Trouve $\text{pH}_E$ (courbe ou calcul).</li><li>Regarde les zones de virage.</li><li>Garde celle qui contient $\text{pH}_E$.</li><li>Écris le changement de couleur attendu.</li></ol>`, R`<ol><li>Find $\text{pH}_E$ (curve or calculation).</li><li>Look at the colour-change zones.</li><li>Keep the one that contains $\text{pH}_E$.</li><li>Write the expected change of colour.</li></ol>`, R`<ol><li>حدد $\text{pH}_E$ (من المنحنى أو بالحساب).</li><li>انظر إلى مناطق الانعطاف.</li><li>احتفظ بالتي تضم $\text{pH}_E$.</li><li>اكتب تغير اللون المنتظر.</li></ol>`)],
    stages: {
      understand: [
        q('k10-u1', 1, s3, L('Bleu de bromothymol (jaune, zone 6 à 7,6, bleu) dans une solution de pH = 5. Couleur ?', 'Bromothymol blue (yellow, zone 6 to 7.6, blue) in a solution of pH = 5. Colour?', 'أزرق البروموثيمول (أصفر، المنطقة 6 إلى 7,6، أزرق) في محلول pH = 5. ما اللون؟'), L('jaune', 'yellow', 'أصفر'), [
          [L('bleu', 'blue', 'أزرق'), L('Le bleu est la teinte basique, au-dessus de 7,6.', 'Blue is the basic colour, above 7.6.', 'الأزرق لون القاعدة، فوق 7,6.'), 'indic'],
          [L('vert', 'green', 'أخضر'), L('Le vert n’apparaît que dans la zone de virage.', 'Green appears only in the colour-change zone.', 'الأخضر يظهر فقط في منطقة الانعطاف.'), 'indic'],
          [L('incolore', 'colourless', 'عديم اللون'), L('Les deux formes de cet indicateur sont colorées.', 'Both forms of this indicator are coloured.', 'شكلا هذا الكاشف ملونان.'), 'indic']],
          L('$5\\lt6$ : la forme acide $\\ce{HInd}$ domine.', '$5\\lt6$: the acid form $\\ce{HInd}$ dominates.', '$5\\lt6$: الشكل الحمضي $\\ce{HInd}$ مهيمن.')),
        q('k10-u2', 1, s3, L('Un indicateur convient à un dosage si sa zone de virage contient…', 'An indicator suits a titration if its colour-change zone contains…', 'يكون الكاشف مناسبا للمعايرة إذا ضمت منطقة انعطافه…'), '$\\text{pH}_E$', [
          ['$7$', L('L’équivalence n’est pas toujours à 7.', 'Equivalence is not always at 7.', 'التكافؤ ليس دائما عند 7.'), 'equiv'],
          [L('le $pK_A$ de l’acide dosé', 'the $pK_A$ of the titrated acid', '$pK_A$ الحمض المعاير'), L('C’est le pH à la demi-équivalence.', 'That is the pH at half-equivalence.', 'هذا pH عند نصف التكافؤ.'), 'indic'],
          [L('le pH initial', 'the initial pH', 'pH البدئي'), L('La couleur changerait dès le début.', 'The colour would change at the very start.', 'سيتغير اللون منذ البداية.'), 'indic']],
          L('La couleur doit changer pendant le saut de pH.', 'The colour must change during the pH jump.', 'يجب أن يتغير اللون أثناء قفزة pH.'))],
      apply: [
        q('k10-a1', 2, s3, L('Indicateur : $pK_A=5{,}0$, $\\ce{HInd}$ rouge, $\\ce{Ind-}$ jaune. Règle $pK_A\\pm1$. À pH = 6,5 on voit…', 'Indicator: $pK_A=5{,}0$, $\\ce{HInd}$ red, $\\ce{Ind-}$ yellow. Rule $pK_A\\pm1$. At pH = 6.5 we see…', 'كاشف: $pK_A=5{,}0$، $\\ce{HInd}$ أحمر و$\\ce{Ind-}$ أصفر. القاعدة $pK_A\\pm1$. عند pH = 6,5 نرى…'), L('du jaune', 'yellow', 'الأصفر'), [
          [L('du rouge', 'red', 'الأحمر'), L('Le rouge domine pour un pH inférieur à 4.', 'Red dominates for a pH below 4.', 'الأحمر يهيمن عندما يكون pH أصغر من 4.'), 'pred'],
          [L('de l’orange', 'orange', 'البرتقالي'), L('La zone de virage va de 4 à 6.', 'The colour-change zone goes from 4 to 6.', 'منطقة الانعطاف من 4 إلى 6.'), 'indic'],
          [L('du vert', 'green', 'الأخضر'), L('Rouge et jaune ne donnent pas du vert.', 'Red and yellow do not make green.', 'الأحمر والأصفر لا يعطيان الأخضر.'), 'indic']],
          '$6{,}5\\gt5{,}0+1\\ :\\ [\\ce{Ind-}]=10^{1{,}5}[\\ce{HInd}]\\approx32\\,[\\ce{HInd}]$', [L('Calcule les deux bornes de la zone de virage.', 'Compute both ends of the colour-change zone.', 'احسب حدي منطقة الانعطاف.')], [[L('Zone', 'Zone', 'المنطقة'), '$[pK_A-1\\,;\\,pK_A+1]$'], [L('Situer', 'Locate', 'التموضع'), L('Le pH est-il avant, dedans ou après ?', 'Is the pH before, inside or after?', 'هل pH قبلها أو داخلها أو بعدها؟')]]),
        q('k10-a2', 2, s3, L('$\\text{pH}_E=5{,}7$ (base faible dosée par un acide fort). Quel indicateur ?', '$\\text{pH}_E=5{,}7$ (weak base titrated by a strong acid). Which indicator?', '$\\text{pH}_E=5{,}7$ (قاعدة ضعيفة تعاير بحمض قوي). أي كاشف؟'), L('rouge de méthyle (4,2 à 6,2)', 'methyl red (4.2 to 6.2)', 'أحمر الميثيل (4,2 إلى 6,2)'), [
          [L('rouge de crésol (7,2 à 8,8)', 'cresol red (7.2 to 8.8)', 'أحمر الكريزول (7,2 إلى 8,8)'), L('Il virerait avant l’équivalence : le pH descend.', 'It would change before equivalence: the pH goes down.', 'سينعطف قبل التكافؤ لأن pH يتناقص.'), 'indic'],
          [L('hélianthine (3,1 à 4,4)', 'methyl orange (3.1 to 4.4)', 'الهيليانتين (3,1 إلى 4,4)'), L('$5{,}7$ est au-dessus de sa zone.', '$5{,}7$ is above its zone.', '$5{,}7$ فوق منطقته.'), 'indic'],
          [L('phénolphtaléine (8,2 à 10)', 'phenolphthalein (8.2 to 10)', 'الفينول فتالين (8,2 إلى 10)'), L('Elle convient à un acide faible dosé par une base forte.', 'It suits a weak acid titrated by a strong base.', 'تناسب حمضا ضعيفا يعاير بقاعدة قوية.'), 'indic']],
          '$4{,}2\\lt5{,}7\\lt6{,}2$', [L('Teste chaque zone avec $\\text{pH}_E$.', 'Test each zone with $\\text{pH}_E$.', 'اختبر كل منطقة مع $\\text{pH}_E$.')], [[L('Règle', 'Rule', 'القاعدة'), L('Borne basse, puis $\\text{pH}_E$, puis borne haute.', 'Lower end, then $\\text{pH}_E$, then upper end.', 'الحد الأدنى ثم $\\text{pH}_E$ ثم الحد الأعلى.')]])],
      mastery: [
        q('k10-m1', 3, s3, L('Une solution est jaune avec l’hélianthine (rouge, 3,1 à 4,4, jaune) et jaune avec le bleu de bromothymol (jaune, 6 à 7,6, bleu). Son pH est…', 'A solution is yellow with methyl orange (red, 3.1 to 4.4, yellow) and yellow with bromothymol blue (yellow, 6 to 7.6, blue). Its pH is…', 'محلول أصفر مع الهيليانتين (أحمر، 3,1 إلى 4,4، أصفر) وأصفر مع أزرق البروموثيمول (أصفر، 6 إلى 7,6، أزرق). pH يوجد…'), L('entre 4,4 et 6', 'between 4.4 and 6', 'بين 4,4 و6'), [
          [L('inférieur à 3,1', 'below 3.1', 'أصغر من 3,1'), L('L’hélianthine serait rouge.', 'Methyl orange would be red.', 'سيكون الهيليانتين أحمر.'), 'indic'],
          [L('supérieur à 7,6', 'above 7.6', 'أكبر من 7,6'), L('Le bleu de bromothymol serait bleu.', 'Bromothymol blue would be blue.', 'سيكون أزرق البروموثيمول أزرق.'), 'indic'],
          [L('entre 6 et 7,6', 'between 6 and 7.6', 'بين 6 و7,6'), L('On verrait du vert.', 'We would see green.', 'سنرى الأخضر.'), 'indic']],
          L('Hélianthine jaune : $\\text{pH}\\gt4{,}4$. Bromothymol jaune : $\\text{pH}\\lt6$.', 'Yellow methyl orange: $\\text{pH}\\gt4{,}4$. Yellow bromothymol: $\\text{pH}\\lt6$.', 'هيليانتين أصفر: $\\text{pH}\\gt4{,}4$. بروموثيمول أصفر: $\\text{pH}\\lt6$.'), [L('Chaque couleur donne une inégalité.', 'Each colour gives an inequality.', 'كل لون يعطي متفاوتة.')], [[L('Traduire', 'Translate', 'الترجمة'), L('Écris une inégalité par indicateur.', 'Write one inequality per indicator.', 'اكتب متفاوتة لكل كاشف.')], [L('Croiser', 'Combine', 'التقاطع'), L('Garde les pH qui vérifient les deux.', 'Keep the pH values that satisfy both.', 'احتفظ بقيم pH التي تحققهما معا.')]]),
        q('k10-m2', 3, s3, L('$5{,}0\\,\\text{mL}$ d’acide faible, $C_B=1{,}5\\times10^{-2}\\,\\text{mol/L}$, $V_{BE}=4{,}0\\,\\text{mL}$. Avec l’hélianthine, la couleur change déjà à $1{,}1\\,\\text{mL}$. En s’arrêtant là, on trouve $C_A$…', '$5{,}0\\,\\text{mL}$ of weak acid, $C_B=1{,}5\\times10^{-2}\\,\\text{mol/L}$, $V_{BE}=4{,}0\\,\\text{mL}$. With methyl orange the colour changes already at $1{,}1\\,\\text{mL}$. Stopping there, we find $C_A$…', '$5{,}0\\,\\text{mL}$ من حمض ضعيف، $C_B=1{,}5\\times10^{-2}\\,\\text{mol/L}$، $V_{BE}=4{,}0\\,\\text{mL}$. مع الهيليانتين يتغير اللون عند $1{,}1\\,\\text{mL}$. إذا توقفنا هناك نجد $C_A$…'), L('trop petite : $3{,}3\\times10^{-3}\\,\\text{mol/L}$', 'too small: $3{,}3\\times10^{-3}\\,\\text{mol/L}$', 'أصغر من الحقيقة: $3{,}3\\times10^{-3}\\,\\text{mol/L}$'), [
          [L('juste : $1{,}2\\times10^{-2}\\,\\text{mol/L}$', 'right: $1{,}2\\times10^{-2}\\,\\text{mol/L}$', 'صحيحة: $1{,}2\\times10^{-2}\\,\\text{mol/L}$'), L('C’est la valeur avec $V_{BE}=4{,}0\\,\\text{mL}$.', 'That is the value with $V_{BE}=4{,}0\\,\\text{mL}$.', 'هذه القيمة مع $V_{BE}=4{,}0\\,\\text{mL}$.'), 'equiv'],
          [L('trop grande : $6{,}8\\times10^{-2}\\,\\text{mol/L}$', 'too large: $6{,}8\\times10^{-2}\\,\\text{mol/L}$', 'أكبر من الحقيقة: $6{,}8\\times10^{-2}\\,\\text{mol/L}$'), L('Volumes échangés dans la formule.', 'Volumes swapped in the formula.', 'بدلت بين الحجمين في الصيغة.'), 'equiv'],
          [L('trop petite : $3{,}3\\,\\text{mol/L}$', 'too small: $3{,}3\\,\\text{mol/L}$', 'أصغر من الحقيقة: $3{,}3\\,\\text{mol/L}$'), L('Vérifie la puissance de 10.', 'Check the power of 10.', 'تحقق من قوة 10.'), 'unite']],
          '$\\frac{1{,}5\\times10^{-2}\\times1{,}1}{5{,}0}=3{,}3\\times10^{-3}$', [L('Utilise la relation d’équivalence avec le volume lu à tort.', 'Use the equivalence relation with the wrongly read volume.', 'استعمل علاقة التكافؤ بالحجم المقروء خطأ.')], [[L('Relation', 'Relation', 'العلاقة'), '$C_A=\\frac{C_BV}{V_A}$'], [L('Comparer', 'Compare', 'المقارنة'), L('Volume trop petit : quel effet sur $C_A$ ?', 'Volume too small: what effect on $C_A$?', 'حجم أصغر من اللازم: ما أثره على $C_A$؟')]])]
    }
  };
  review('k10', [
    ['definition', L('Indicateur coloré', 'Coloured indicator', 'كاشف ملون'), L('Couple $\\ce{HInd}/\\ce{Ind-}$ dont les deux formes ont des couleurs différentes.', 'Pair $\\ce{HInd}/\\ce{Ind-}$ whose two forms have different colours.', 'مزدوجة $\\ce{HInd}/\\ce{Ind-}$ لشكليها لونان مختلفان.')],
    ['condition', L('Zone de virage approchée', 'Approximate colour-change zone', 'منطقة الانعطاف التقريبية'), '$pK_A-1\\lt\\text{pH}\\lt pK_A+1$'],
    ['condition', L('Choix de l’indicateur d’un dosage', 'Choice of the indicator for a titration', 'اختيار كاشف المعايرة'), L('Sa zone de virage contient $\\text{pH}_E$.', 'Its colour-change zone contains $\\text{pH}_E$.', 'منطقة انعطافه تضم $\\text{pH}_E$.')]], [
    ['reasoning', L('D’où vient $pK_A-1$ ?', 'Where does $pK_A-1$ come from?', 'من أين تأتي $pK_A-1$؟'), L('$[\\ce{HInd}]=10[\\ce{Ind-}]$ donne $\\log\\frac1{10}=-1$.', '$[\\ce{HInd}]=10[\\ce{Ind-}]$ gives $\\log\\frac1{10}=-1$.', '$[\\ce{HInd}]=10[\\ce{Ind-}]$ تعطي $\\log\\frac1{10}=-1$.')],
    ['definition', L('Couleurs du bleu de bromothymol', 'Colours of bromothymol blue', 'ألوان أزرق البروموثيمول'), L('Jaune, vert entre 6 et 7,6, puis bleu.', 'Yellow, green between 6 and 7.6, then blue.', 'أصفر، أخضر بين 6 و7,6، ثم أزرق.')],
    ['reasoning', L('L’indicateur vire trop tôt : effet sur $C_A$ ?', 'The indicator changes too early: effect on $C_A$?', 'الكاشف ينعطف مبكرا: ما الأثر على $C_A$؟'), L('Volume trop petit, donc $C_A$ sous-estimée.', 'Volume too small, so $C_A$ is underestimated.', 'حجم أصغر، إذن $C_A$ أصغر من الحقيقة.')]]);
})(window.SUITES);
