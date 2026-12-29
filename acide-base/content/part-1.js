/* Acide-base · I. k1 produit ionique · k2 constante d'acidité et trois cas · k3 pH et pKA · k4 prédominance et distribution. */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── k1 · Ke ───────── */
  const s1 = L('Utiliser $K_e$ dans une solution aqueuse', 'Use $K_e$ in an aqueous solution', 'استعمال $K_e$ في محلول مائي');
  S.concepts.k1 = {
    sci: L(
R`<p><strong>L’eau réagit avec elle-même.</strong> Une molécule cède un proton, une autre le capte :</p>
<p>$$2\,\ce{H2O}\rightleftharpoons\ce{H3O+}+\ce{HO-}$$</p>
<p>L’eau est le solvant : elle ne figure pas dans $Q_r$. La constante d’équilibre est donc un simple produit.</p>
<div class="su-def"><p><strong>Produit ionique de l’eau</strong> : $$K_e=[\ce{H3O+}][\ce{HO-}]\qquad pK_e=-\log K_e$$ À 25 °C : $K_e=10^{-14}$ et $pK_e=14$. $K_e$ ne dépend que de la température.</p></div>
<p>Cette relation est vraie dans <strong>toute</strong> solution aqueuse : acide, basique ou neutre.</p>
<p><strong>Le pH d’une solution quand on connaît $[\ce{HO-}]$.</strong></p><ol><li>$[\ce{H3O+}]=\frac{K_e}{[\ce{HO-}]}$</li><li>$-\log[\ce{H3O+}]=-\log K_e+\log[\ce{HO-}]$</li></ol>
<div class="su-key"><p>$$\text{pH}=pK_e+\log[\ce{HO-}]\qquad[\ce{HO-}]=10^{\,\text{pH}-pK_e}$$</p></div>
<aside class="su-focus" data-kind="mistake"><p>Le signe devant $\log[\ce{HO-}]$ est <strong>plus</strong>. Contrôle : si $[\ce{HO-}]$ augmente, la solution est plus basique et le pH doit monter.</p></aside>`,
R`<p><strong>Water reacts with itself.</strong> One molecule gives a proton, another takes it:</p>
<p>$$2\,\ce{H2O}\rightleftharpoons\ce{H3O+}+\ce{HO-}$$</p>
<p>Water is the solvent: it does not appear in $Q_r$. So the equilibrium constant is a simple product.</p>
<div class="su-def"><p><strong>Ionic product of water</strong>: $$K_e=[\ce{H3O+}][\ce{HO-}]\qquad pK_e=-\log K_e$$ At 25 °C: $K_e=10^{-14}$ and $pK_e=14$. $K_e$ depends only on temperature.</p></div>
<p>This relation holds in <strong>every</strong> aqueous solution: acidic, basic or neutral.</p>
<p><strong>pH of a solution when $[\ce{HO-}]$ is known.</strong></p><ol><li>$[\ce{H3O+}]=\frac{K_e}{[\ce{HO-}]}$</li><li>$-\log[\ce{H3O+}]=-\log K_e+\log[\ce{HO-}]$</li></ol>
<div class="su-key"><p>$$\text{pH}=pK_e+\log[\ce{HO-}]\qquad[\ce{HO-}]=10^{\,\text{pH}-pK_e}$$</p></div>
<aside class="su-focus" data-kind="mistake"><p>The sign before $\log[\ce{HO-}]$ is <strong>plus</strong>. Check: if $[\ce{HO-}]$ increases, the solution is more basic and pH must rise.</p></aside>`,
R`<p><strong>الماء يتفاعل مع نفسه.</strong> جزيئة تفقد بروتونا وأخرى تكتسبه:</p>
<p>$$2\,\ce{H2O}\rightleftharpoons\ce{H3O+}+\ce{HO-}$$</p>
<p>الماء هو المذيب فلا يظهر في $Q_r$. إذن ثابتة التوازن مجرد جداء.</p>
<div class="su-def"><p><strong>الجداء الأيوني للماء</strong>: $$K_e=[\ce{H3O+}][\ce{HO-}]\qquad pK_e=-\log K_e$$ عند 25 °C: $K_e=10^{-14}$ و$pK_e=14$. لا تتعلق $K_e$ إلا بدرجة الحرارة.</p></div>
<p>هذه العلاقة صحيحة في <strong>كل</strong> محلول مائي: حمضي أو قاعدي أو محايد.</p>
<p><strong>pH محلول عندما نعرف $[\ce{HO-}]$.</strong></p><ol><li>$[\ce{H3O+}]=\frac{K_e}{[\ce{HO-}]}$</li><li>$-\log[\ce{H3O+}]=-\log K_e+\log[\ce{HO-}]$</li></ol>
<div class="su-key"><p>$$\text{pH}=pK_e+\log[\ce{HO-}]\qquad[\ce{HO-}]=10^{\,\text{pH}-pK_e}$$</p></div>
<aside class="su-focus" data-kind="mistake"><p>الإشارة أمام $\log[\ce{HO-}]$ هي <strong>زائد</strong>. تحقق: إذا زاد $[\ce{HO-}]$ يصبح المحلول أكثر قاعدية ويجب أن يرتفع pH.</p></aside>`,
R`<p>الما كيتفاعل مع راسو: $2\,\ce{H2O}\rightleftharpoons\ce{H3O+}+\ce{HO-}$.</p><div class="su-key"><p>$$K_e=[\ce{H3O+}][\ce{HO-}]=10^{-14}$$ ف 25 °C، و $pK_e=14$.</p><p>$$\text{pH}=pK_e+\log[\ce{HO-}]$$</p></div><p>هاد العلاقة خدامة ف <strong>أي</strong> solution aqueuse.</p><aside class="su-focus" data-kind="mistake"><p>la signe هي <strong>+</strong>: كتزيد $[\ce{HO-}]$، كيطلع le pH.</p></aside>`),
    child: L(
R`<p>Une <strong>balançoire à bascule</strong> : d’un côté $\ce{H3O+}$, de l’autre $\ce{HO-}$. Si l’un monte, l’autre descend, et leur produit reste toujours $10^{-14}$. Si tu connais un côté, tu connais l’autre.</p>`,
R`<p>A <strong>seesaw</strong>: $\ce{H3O+}$ on one side, $\ce{HO-}$ on the other. If one goes up, the other goes down, and their product is always $10^{-14}$. Know one side and you know the other.</p>`,
R`<p><strong>أرجوحة ميزان</strong>: في جهة $\ce{H3O+}$ وفي الأخرى $\ce{HO-}$. إذا صعد أحدهما نزل الآخر، وجداؤهما دائما $10^{-14}$. إذا عرفت جهة عرفت الأخرى.</p>`,
R`<p>بحال <strong>الميزان</strong>: $\ce{H3O+}$ من جهة و $\ce{HO-}$ من جهة. واحد طلع، لاخر هبط، و le produit ديما $10^{-14}$.</p>`),
    alt: [alt('example', R`<p>Solution d’hydroxyde de sodium, $[\ce{HO-}]=2{,}5\times10^{-3}\,\text{mol/L}$.</p><ol><li>$[\ce{H3O+}]=\frac{10^{-14}}{2{,}5\times10^{-3}}=4{,}0\times10^{-12}\,\text{mol/L}$</li><li>$\text{pH}=-\log(4{,}0\times10^{-12})=11{,}4$</li><li>Avec la formule : $14+\log(2{,}5\times10^{-3})=14-2{,}6=11{,}4$. Même résultat.</li></ol>`, R`<p>Sodium hydroxide solution, $[\ce{HO-}]=2{,}5\times10^{-3}\,\text{mol/L}$.</p><ol><li>$[\ce{H3O+}]=\frac{10^{-14}}{2{,}5\times10^{-3}}=4{,}0\times10^{-12}\,\text{mol/L}$</li><li>$\text{pH}=-\log(4{,}0\times10^{-12})=11{,}4$</li><li>With the formula: $14+\log(2{,}5\times10^{-3})=14-2{,}6=11{,}4$. Same result.</li></ol>`, R`<p>محلول هيدروكسيد الصوديوم، $[\ce{HO-}]=2{,}5\times10^{-3}\,\text{mol/L}$.</p><ol><li>$[\ce{H3O+}]=\frac{10^{-14}}{2{,}5\times10^{-3}}=4{,}0\times10^{-12}\,\text{mol/L}$</li><li>$\text{pH}=-\log(4{,}0\times10^{-12})=11{,}4$</li><li>بالصيغة: $14+\log(2{,}5\times10^{-3})=14-2{,}6=11{,}4$. نفس النتيجة.</li></ol>`)],
    stages: {
      understand: [
        q('k1-u1', 1, s1, L('À 25 °C, dans une solution <strong>acide</strong>, $[\\ce{H3O+}][\\ce{HO-}]$ vaut…', 'At 25 °C, in an <strong>acidic</strong> solution, $[\\ce{H3O+}][\\ce{HO-}]$ is…', 'عند 25 °C، في محلول <strong>حمضي</strong>، $[\\ce{H3O+}][\\ce{HO-}]$ يساوي…'), '$10^{-14}$', [
          ['$0$', L('Il reste toujours un peu de $\\ce{HO-}$.', 'There is always a little $\\ce{HO-}$ left.', 'يبقى دائما قليل من $\\ce{HO-}$.'), 'ke'],
          [L('plus que $10^{-14}$', 'more than $10^{-14}$', 'أكبر من $10^{-14}$'), L('$[\\ce{H3O+}]$ est plus grande, mais $[\\ce{HO-}]$ est plus petite.', '$[\\ce{H3O+}]$ is larger, but $[\\ce{HO-}]$ is smaller.', '$[\\ce{H3O+}]$ أكبر لكن $[\\ce{HO-}]$ أصغر.'), 'ke'],
          ['$14$', L('$14$ est $pK_e$, pas $K_e$.', '$14$ is $pK_e$, not $K_e$.', '$14$ هي $pK_e$ وليست $K_e$.'), 'calc']],
          L('$K_e$ ne dépend que de la température, pas de la solution.', '$K_e$ depends only on temperature, not on the solution.', '$K_e$ لا تتعلق إلا بدرجة الحرارة لا بالمحلول.')),
        q('k1-u2', 1, s1, L('Si $[\\ce{HO-}]$ est multipliée par 10, le pH…', 'If $[\\ce{HO-}]$ is multiplied by 10, pH…', 'إذا ضرب $[\\ce{HO-}]$ في 10 فإن pH…'), L('augmente de 1', 'rises by 1', 'يرتفع بـ1'), [
          [L('diminue de 1', 'drops by 1', 'ينقص بـ1'), L('Ce serait $[\\ce{H3O+}]$ multipliée par 10.', 'That would be $[\\ce{H3O+}]$ multiplied by 10.', 'هذا إذا ضرب $[\\ce{H3O+}]$ في 10.'), 'ke'],
          [L('est multiplié par 10', 'is multiplied by 10', 'يضرب في 10'), L('L’échelle est logarithmique.', 'The scale is logarithmic.', 'السلم لوغاريتمي.'), 'calc'],
          [L('ne change pas', 'does not change', 'لا يتغير'), L('$[\\ce{H3O+}]$ est divisée par 10 en même temps.', '$[\\ce{H3O+}]$ is divided by 10 at the same time.', '$[\\ce{H3O+}]$ يقسم على 10 في نفس الوقت.'), 'ke']],
          '$\\text{pH}=pK_e+\\log[\\ce{HO-}]$')],
      apply: [
        q('k1-a1', 2, s1, L('$[\\ce{HO-}]=2{,}5\\times10^{-3}\\,\\text{mol/L}$ à 25 °C. pH = ?', '$[\\ce{HO-}]=2{,}5\\times10^{-3}\\,\\text{mol/L}$ at 25 °C. pH = ?', '$[\\ce{HO-}]=2{,}5\\times10^{-3}\\,\\text{mol/L}$ عند 25 °C. pH = ؟'), '$11{,}4$', [
          ['$2{,}6$', L('C’est $-\\log[\\ce{HO-}]$, pas le pH.', 'That is $-\\log[\\ce{HO-}]$, not pH.', 'هذا $-\\log[\\ce{HO-}]$ وليس pH.'), 'ke'],
          ['$16{,}6$', L('Erreur de signe : $14-(-2{,}6)$.', 'Sign mistake: $14-(-2{,}6)$.', 'خطأ في الإشارة: $14-(-2{,}6)$.'), 'calc'],
          ['$12{,}4$', L('$\\log2{,}5=0{,}4$ : $-3+0{,}4$.', '$\\log2{,}5=0{,}4$: $-3+0{,}4$.', '$\\log2{,}5=0{,}4$: $-3+0{,}4$.'), 'calc']],
          '$\\text{pH}=14+\\log(2{,}5\\times10^{-3})=14-2{,}6=11{,}4$',
          [L('Passe par $[\\ce{H3O+}]=\\frac{K_e}{[\\ce{HO-}]}$ ou utilise la formule directe.', 'Go through $[\\ce{H3O+}]=\\frac{K_e}{[\\ce{HO-}]}$ or use the direct formula.', 'مر عبر $[\\ce{H3O+}]=\\frac{K_e}{[\\ce{HO-}]}$ أو استعمل الصيغة المباشرة.')], [[L('Logarithme', 'Logarithm', 'اللوغاريتم'), '$\\log(2{,}5\\times10^{-3})=-2{,}6$'], [L('Contrôle', 'Check', 'التحقق'), L('Solution basique : le résultat dépasse 7.', 'Basic solution: the result is above 7.', 'محلول قاعدي: النتيجة أكبر من 7.')]]),
        q('k1-a2', 2, s1, L('Une solution a pH = 9,2 à 25 °C. $[\\ce{HO-}]=$ ?', 'A solution has pH = 9.2 at 25 °C. $[\\ce{HO-}]=$ ?', 'محلول له pH = 9,2 عند 25 °C. $[\\ce{HO-}]=$ ؟'), '$1{,}6\\times10^{-5}\\,\\text{mol/L}$', [
          ['$6{,}3\\times10^{-10}\\,\\text{mol/L}$', L('C’est $[\\ce{H3O+}]$.', 'That is $[\\ce{H3O+}]$.', 'هذا $[\\ce{H3O+}]$.'), 'ke'],
          ['$6{,}3\\times10^{4}\\,\\text{mol/L}$', L('L’exposant doit être $\\text{pH}-14$.', 'The exponent must be $\\text{pH}-14$.', 'الأس هو $\\text{pH}-14$.'), 'calc'],
          ['$1{,}6\\times10^{-6}\\,\\text{mol/L}$', L('$10^{-4{,}8}$ est entre $10^{-5}$ et $10^{-4}$.', '$10^{-4{,}8}$ is between $10^{-5}$ and $10^{-4}$.', '$10^{-4{,}8}$ بين $10^{-5}$ و$10^{-4}$.'), 'calc']],
          '$[\\ce{HO-}]=10^{9{,}2-14}=10^{-4{,}8}=1{,}6\\times10^{-5}\\,\\text{mol/L}$',
          ['$[\\ce{HO-}]=\\frac{K_e}{[\\ce{H3O+}]}$'], [[L('Exposant', 'Exponent', 'الأس'), '$9{,}2-14=-4{,}8$'], [L('Calculatrice', 'Calculator', 'الآلة'), L('Touche $10^x$.', 'Key $10^x$.', 'زر $10^x$.')]])],
      mastery: [
        q('k1-m1', 3, s1, L('À une autre température, $pK_e=13{,}6$. Une solution y vérifie $[\\ce{H3O+}]=[\\ce{HO-}]$. Son pH est…', 'At another temperature, $pK_e=13{,}6$. In a solution there, $[\\ce{H3O+}]=[\\ce{HO-}]$. Its pH is…', 'عند درجة حرارة أخرى $pK_e=13{,}6$. في محلول $[\\ce{H3O+}]=[\\ce{HO-}]$. قيمة pH…'), '$6{,}8$', [
          ['$7{,}0$', L('7 n’est neutre qu’à 25 °C.', '7 is neutral only at 25 °C.', '7 محايد فقط عند 25 °C.'), 'ke'],
          ['$13{,}6$', L('C’est $pK_e$ : il faut la moitié.', 'That is $pK_e$: you need half.', 'هذه $pK_e$: المطلوب النصف.'), 'calc'],
          ['$0{,}4$', L('$14-13{,}6$ n’a pas de sens ici.', '$14-13{,}6$ has no meaning here.', '$14-13{,}6$ لا معنى له هنا.'), 'ke']],
          '$[\\ce{H3O+}]^2=K_e\\ \\Rightarrow\\ 2\\,\\text{pH}=pK_e\\ \\Rightarrow\\ \\text{pH}=6{,}8$',
          [L('Remplace $[\\ce{HO-}]$ par $[\\ce{H3O+}]$ dans $K_e$.', 'Replace $[\\ce{HO-}]$ with $[\\ce{H3O+}]$ in $K_e$.', 'عوض $[\\ce{HO-}]$ بـ$[\\ce{H3O+}]$ في $K_e$.')], [[L('Produit', 'Product', 'الجداء'), '$K_e=[\\ce{H3O+}]^2$'], [L('Logarithme', 'Logarithm', 'اللوغاريتم'), L('Prends $-\\log$ des deux côtés.', 'Take $-\\log$ of both sides.', 'خذ $-\\log$ للطرفين.')]]),
        q('k1-m2', 3, s1, L('Soude $\\ce{NaOH}$ (dissolution totale), $C=5{,}0\\times10^{-3}\\,\\text{mol/L}$. On la dilue 5 fois. Nouveau pH à 25 °C ?', 'Sodium hydroxide (fully dissolved), $C=5{,}0\\times10^{-3}\\,\\text{mol/L}$, diluted 5 times. New pH at 25 °C?', 'محلول الصودا $\\ce{NaOH}$ (ذوبان كلي)، $C=5{,}0\\times10^{-3}\\,\\text{mol/L}$، نخففه 5 مرات. pH الجديد عند 25 °C؟'), '$11{,}0$', [
          ['$11{,}7$', L('C’est le pH avant dilution.', 'That is the pH before dilution.', 'هذا pH قبل التخفيف.'), 'dil'],
          ['$12{,}4$', L('Diluer une base fait baisser le pH.', 'Diluting a base lowers pH.', 'تخفيف القاعدة يخفض pH.'), 'dil'],
          ['$3{,}0$', L('C’est $-\\log[\\ce{HO-}]$.', 'That is $-\\log[\\ce{HO-}]$.', 'هذا $-\\log[\\ce{HO-}]$.'), 'ke']],
          '$[\\ce{HO-}]=\\frac{5{,}0\\times10^{-3}}5=10^{-3}\\,\\text{mol/L}\\ \\Rightarrow\\ \\text{pH}=14-3=11{,}0$',
          [L('Divise d’abord la concentration.', 'Divide the concentration first.', 'اقسم التركيز أولا.')], [[L('Dilution', 'Dilution', 'التخفيف'), L('$C\'=\\frac C5$.', '$C\'=\\frac C5$.', '$C\'=\\frac C5$.')], ['pH', '$\\text{pH}=14+\\log C\'$']])]
    }
  };
  review('k1', [
    ['definition', L('Produit ionique de l’eau', 'Ionic product of water', 'الجداء الأيوني للماء'), L('$K_e=[\\ce{H3O+}][\\ce{HO-}]=10^{-14}$ à 25 °C.', '$K_e=[\\ce{H3O+}][\\ce{HO-}]=10^{-14}$ at 25 °C.', '$K_e=[\\ce{H3O+}][\\ce{HO-}]=10^{-14}$ عند 25 °C.')],
    ['property', L('pH avec $[\\ce{HO-}]$', 'pH from $[\\ce{HO-}]$', 'pH بدلالة $[\\ce{HO-}]$'), '$\\text{pH}=pK_e+\\log[\\ce{HO-}]$'],
    ['mistake', L('Y a-t-il des ions $\\ce{HO-}$ dans une solution acide ?', 'Are there $\\ce{HO-}$ ions in an acidic solution?', 'هل توجد أيونات $\\ce{HO-}$ في محلول حمضي؟'), L('Oui, très peu : $[\\ce{HO-}]=\\frac{K_e}{[\\ce{H3O+}]}$.', 'Yes, very few: $[\\ce{HO-}]=\\frac{K_e}{[\\ce{H3O+}]}$.', 'نعم، قليلة جدا: $[\\ce{HO-}]=\\frac{K_e}{[\\ce{H3O+}]}$.')]], [
    ['reasoning', L('Démontre $\\text{pH}=pK_e+\\log[\\ce{HO-}]$.', 'Prove $\\text{pH}=pK_e+\\log[\\ce{HO-}]$.', 'برهن $\\text{pH}=pK_e+\\log[\\ce{HO-}]$.'), L('$[\\ce{H3O+}]=\\frac{K_e}{[\\ce{HO-}]}$, puis $-\\log$ des deux côtés.', '$[\\ce{H3O+}]=\\frac{K_e}{[\\ce{HO-}]}$, then $-\\log$ of both sides.', '$[\\ce{H3O+}]=\\frac{K_e}{[\\ce{HO-}]}$ ثم $-\\log$ للطرفين.')],
    ['relation', L('Réaction de l’eau avec elle-même', 'Reaction of water with itself', 'تفاعل الماء مع نفسه'), '$2\\,\\ce{H2O}\\rightleftharpoons\\ce{H3O+}+\\ce{HO-}$'],
    ['definition', L('$pK_e$ et sa valeur à 25 °C', '$pK_e$ and its value at 25 °C', '$pK_e$ وقيمتها عند 25 °C'), '$pK_e=-\\log K_e=14$']]);

  /* ───────── k2 · KA ───────── */
  const s2 = L('Choisir et calculer $K$ avec les $pK_A$', 'Choose and compute $K$ from the $pK_A$', 'اختيار $K$ وحسابها بواسطة $pK_A$');
  S.concepts.k2 = {
    sci: L(
R`<p><strong>Une constante par couple.</strong> On fait réagir l’acide $\ce{AH}$ avec l’eau : la constante d’équilibre de cette réaction caractérise le couple $\ce{AH}/\ce{A-}$.</p>
<div class="su-def"><p><strong>Constante d’acidité</strong> : $$K_A=\frac{[\ce{A-}][\ce{H3O+}]}{[\ce{AH}]}\qquad pK_A=-\log K_A\qquad K_A=10^{-pK_A}$$</p></div>
<p>Avec $K_A$ et $K_e$, on trouve la constante de <strong>toutes</strong> les réactions acido-basiques. Trois cas :</p>
<p><strong>Cas 1 · Acide + eau.</strong> $\ce{AH}+\ce{H2O}\rightleftharpoons\ce{A-}+\ce{H3O+}$ : $\ K=K_A$.</p>
<p><strong>Cas 2 · Base + eau.</strong> $\ce{A-}+\ce{H2O}\rightleftharpoons\ce{AH}+\ce{HO-}$. On multiplie en haut et en bas par $[\ce{H3O+}]$ : $$K=\frac{[\ce{AH}][\ce{HO-}]}{[\ce{A-}]}=\frac{[\ce{AH}]}{[\ce{A-}][\ce{H3O+}]}\times[\ce{HO-}][\ce{H3O+}]=\frac{K_e}{K_A}$$</p>
<p><strong>Cas 3 · Acide 1 + base 2.</strong> $\ce{A1H}+\ce{A2-}\rightleftharpoons\ce{A1-}+\ce{A2H}$. Même astuce : $$K=\frac{[\ce{A1-}][\ce{H3O+}]}{[\ce{A1H}]}\times\frac{[\ce{A2H}]}{[\ce{A2-}][\ce{H3O+}]}=\frac{K_{A1}}{K_{A2}}=10^{\,pK_{A2}-pK_{A1}}$$</p>
<div class="su-key"><p>Un seul principe : faire apparaître $[\ce{H3O+}]$ en haut et en bas.</p></div>
<aside class="su-focus" data-kind="mistake"><p>Dans le cas 3, $K_{A1}$ est celui de l’<strong>acide qui réagit</strong>, écrit à gauche de l’équation. Il se place en haut.</p></aside>`,
R`<p><strong>One constant per pair.</strong> Let the acid $\ce{AH}$ react with water: the equilibrium constant of this reaction characterises the pair $\ce{AH}/\ce{A-}$.</p>
<div class="su-def"><p><strong>Acidity constant</strong>: $$K_A=\frac{[\ce{A-}][\ce{H3O+}]}{[\ce{AH}]}\qquad pK_A=-\log K_A\qquad K_A=10^{-pK_A}$$</p></div>
<p>With $K_A$ and $K_e$ you find the constant of <strong>every</strong> acid-base reaction. Three cases:</p>
<p><strong>Case 1 · Acid + water.</strong> $\ce{AH}+\ce{H2O}\rightleftharpoons\ce{A-}+\ce{H3O+}$: $\ K=K_A$.</p>
<p><strong>Case 2 · Base + water.</strong> $\ce{A-}+\ce{H2O}\rightleftharpoons\ce{AH}+\ce{HO-}$. Multiply top and bottom by $[\ce{H3O+}]$: $$K=\frac{[\ce{AH}][\ce{HO-}]}{[\ce{A-}]}=\frac{[\ce{AH}]}{[\ce{A-}][\ce{H3O+}]}\times[\ce{HO-}][\ce{H3O+}]=\frac{K_e}{K_A}$$</p>
<p><strong>Case 3 · Acid 1 + base 2.</strong> $\ce{A1H}+\ce{A2-}\rightleftharpoons\ce{A1-}+\ce{A2H}$. Same trick: $$K=\frac{[\ce{A1-}][\ce{H3O+}]}{[\ce{A1H}]}\times\frac{[\ce{A2H}]}{[\ce{A2-}][\ce{H3O+}]}=\frac{K_{A1}}{K_{A2}}=10^{\,pK_{A2}-pK_{A1}}$$</p>
<div class="su-key"><p>One principle: make $[\ce{H3O+}]$ appear on top and below.</p></div>
<aside class="su-focus" data-kind="mistake"><p>In case 3, $K_{A1}$ belongs to the <strong>acid that reacts</strong>, on the left of the equation. It goes on top.</p></aside>`,
R`<p><strong>ثابتة لكل مزدوجة.</strong> نجعل الحمض $\ce{AH}$ يتفاعل مع الماء: ثابتة توازن هذا التفاعل تميز المزدوجة $\ce{AH}/\ce{A-}$.</p>
<div class="su-def"><p><strong>ثابتة الحمضية</strong>: $$K_A=\frac{[\ce{A-}][\ce{H3O+}]}{[\ce{AH}]}\qquad pK_A=-\log K_A\qquad K_A=10^{-pK_A}$$</p></div>
<p>بواسطة $K_A$ و$K_e$ نجد ثابتة <strong>كل</strong> التفاعلات حمض-قاعدة. ثلاث حالات:</p>
<p><strong>الحالة 1 · حمض + ماء.</strong> $\ce{AH}+\ce{H2O}\rightleftharpoons\ce{A-}+\ce{H3O+}$: $\ K=K_A$.</p>
<p><strong>الحالة 2 · قاعدة + ماء.</strong> $\ce{A-}+\ce{H2O}\rightleftharpoons\ce{AH}+\ce{HO-}$. نضرب البسط والمقام في $[\ce{H3O+}]$: $$K=\frac{[\ce{AH}][\ce{HO-}]}{[\ce{A-}]}=\frac{[\ce{AH}]}{[\ce{A-}][\ce{H3O+}]}\times[\ce{HO-}][\ce{H3O+}]=\frac{K_e}{K_A}$$</p>
<p><strong>الحالة 3 · حمض 1 + قاعدة 2.</strong> $\ce{A1H}+\ce{A2-}\rightleftharpoons\ce{A1-}+\ce{A2H}$. نفس الحيلة: $$K=\frac{[\ce{A1-}][\ce{H3O+}]}{[\ce{A1H}]}\times\frac{[\ce{A2H}]}{[\ce{A2-}][\ce{H3O+}]}=\frac{K_{A1}}{K_{A2}}=10^{\,pK_{A2}-pK_{A1}}$$</p>
<div class="su-key"><p>مبدأ واحد: إظهار $[\ce{H3O+}]$ في البسط والمقام.</p></div>
<aside class="su-focus" data-kind="mistake"><p>في الحالة 3، $K_{A1}$ هي ثابتة <strong>الحمض المتفاعل</strong> المكتوب على يسار المعادلة. توضع في البسط.</p></aside>`,
R`<div class="su-key"><p>$$K_A=\frac{[\ce{A-}][\ce{H3O+}]}{[\ce{AH}]}\quad,\quad pK_A=-\log K_A$$</p></div><p>تلاتة ديال الحالات:</p><ul><li>acide + الما: $K=K_A$</li><li>base + الما: $K=\frac{K_e}{K_A}$</li><li>acide 1 + base 2: $K=\frac{K_{A1}}{K_{A2}}=10^{pK_{A2}-pK_{A1}}$</li></ul><p>الحيلة وحدة: ضرب الفوق ولتحت ف $[\ce{H3O+}]$.</p>`),
    child: L(
R`<p>Chaque couple a une <strong>carte d’identité</strong> : son $pK_A$. Quand deux couples se rencontrent, on compare leurs cartes. Si l’acide a un $pK_A$ plus petit que celui de l’autre couple, il gagne : le proton passe et $K$ est grande.</p>`,
R`<p>Each pair has an <strong>identity card</strong>: its $pK_A$. When two pairs meet, compare the cards. If the acid has a smaller $pK_A$ than the other pair, it wins: the proton passes and $K$ is large.</p>`,
R`<p>لكل مزدوجة <strong>بطاقة تعريف</strong>: قيمة $pK_A$. عندما تلتقي مزدوجتان نقارن البطاقتين. إذا كان $pK_A$ الحمض أصغر من $pK_A$ المزدوجة الأخرى فإنه يفوز: ينتقل البروتون وتكون $K$ كبيرة.</p>`,
R`<p>كل couple عندو <strong>la carte</strong> ديالو: $pK_A$. إلا كان $pK_A$ ديال l'acide صغر من لاخر، le proton كيدوز و $K$ كبيرة.</p>`),
    alt: [alt('steps', R`<ol><li>Écris l’équation et repère l’acide qui réagit.</li><li>L’autre réactif est-il l’eau ? Si oui : cas 1 (acide) ou cas 2 (base).</li><li>Sinon : cas 3, $K=10^{pK_A(\text{base})-pK_A(\text{acide})}$.</li><li>Contrôle : un acide fort en face d’une base forte donne $K\gt1$.</li></ol>`, R`<ol><li>Write the equation and spot the acid that reacts.</li><li>Is the other reactant water? If yes: case 1 (acid) or case 2 (base).</li><li>If not: case 3, $K=10^{pK_A(\text{base})-pK_A(\text{acid})}$.</li><li>Check: a strong acid facing a strong base gives $K\gt1$.</li></ol>`, R`<ol><li>اكتب المعادلة وحدد الحمض المتفاعل.</li><li>هل المتفاعل الآخر هو الماء؟ نعم: الحالة 1 (حمض) أو 2 (قاعدة).</li><li>لا: الحالة 3، $K=10^{pK_{A2}-pK_{A1}}$ حيث 1 للحمض و2 للقاعدة.</li><li>تحقق: حمض قوي أمام قاعدة قوية يعطي $K\gt1$.</li></ol>`)],
    stages: {
      understand: [
        q('k2-u1', 1, s2, L('$K_A$ est la constante de la réaction entre…', '$K_A$ is the constant of the reaction between…', '$K_A$ هي ثابتة التفاعل بين…'), L('l’acide du couple et l’eau', 'the acid of the pair and water', 'حمض المزدوجة والماء'), [
          [L('la base du couple et l’eau', 'the base of the pair and water', 'قاعدة المزدوجة والماء'), L('Pour elle, $K=\\frac{K_e}{K_A}$.', 'For it, $K=\\frac{K_e}{K_A}$.', 'بالنسبة لها $K=\\frac{K_e}{K_A}$.'), 'ka'],
          [L('l’acide et sa base conjuguée', 'the acid and its conjugate base', 'الحمض وقاعدته المرافقة'), L('Le mélange redonnerait les mêmes espèces.', 'The mixture would give the same species.', 'نحصل على نفس الأنواع.'), 'ka'],
          [L('$\\ce{H3O+}$ et $\\ce{HO-}$', '$\\ce{H3O+}$ and $\\ce{HO-}$', '$\\ce{H3O+}$ و$\\ce{HO-}$'), L('Celle-là fait intervenir $K_e$.', 'That one involves $K_e$.', 'هذا يتعلق بـ$K_e$.'), 'ke']],
          '$\\ce{AH}+\\ce{H2O}\\rightleftharpoons\\ce{A-}+\\ce{H3O+}$'),
        q('k2-u2', 1, s2, L('$pK_A(\\ce{HCOOH}/\\ce{HCOO-})=3{,}8$. Alors $K_A=$ ?', '$pK_A(\\ce{HCOOH}/\\ce{HCOO-})=3{,}8$. Then $K_A=$ ?', '$pK_A(\\ce{HCOOH}/\\ce{HCOO-})=3{,}8$. إذن $K_A=$ ؟'), '$1{,}6\\times10^{-4}$', [
          ['$6{,}3\\times10^{3}$', L('Le signe $-$ de l’exposant manque.', 'The $-$ sign of the exponent is missing.', 'تنقص الإشارة $-$ في الأس.'), 'calc'],
          ['$1{,}6\\times10^{-3}$', L('$10^{-3{,}8}$ est plus petit que $10^{-3}$.', '$10^{-3{,}8}$ is smaller than $10^{-3}$.', '$10^{-3{,}8}$ أصغر من $10^{-3}$.'), 'calc'],
          ['$-0{,}58$', L('C’est $-\\log3{,}8$ : il faut $10^{-pK_A}$.', 'That is $-\\log3{,}8$: use $10^{-pK_A}$.', 'هذا $-\\log3{,}8$: المطلوب $10^{-pK_A}$.'), 'calc']],
          '$K_A=10^{-3{,}8}=1{,}6\\times10^{-4}$')],
      apply: [
        q('k2-a1', 2, s2, L('L’ion éthanoate $\\ce{CH3COO-}$ réagit avec l’eau, $pK_A=4{,}8$, $pK_e=14$. $K=$ ?', 'The ethanoate ion $\\ce{CH3COO-}$ reacts with water, $pK_A=4{,}8$, $pK_e=14$. $K=$ ?', 'يتفاعل أيون الإيثانوات $\\ce{CH3COO-}$ مع الماء، $pK_A=4{,}8$ و$pK_e=14$. $K=$ ؟'), '$6{,}3\\times10^{-10}$', [
          ['$1{,}6\\times10^{-5}$', L('C’est $K_A$ : réaction de l’acide.', 'That is $K_A$: reaction of the acid.', 'هذه $K_A$: تفاعل الحمض.'), 'cas'],
          ['$6{,}3\\times10^{4}$', L('C’est $\\frac1{K_A}$ : réaction avec $\\ce{H3O+}$, pas avec l’eau.', 'That is $\\frac1{K_A}$: reaction with $\\ce{H3O+}$, not with water.', 'هذه $\\frac1{K_A}$: التفاعل مع $\\ce{H3O+}$ لا مع الماء.'), 'cas'],
          ['$1{,}6\\times10^{9}$', L('Rapport inversé.', 'Inverted ratio.', 'الخارج مقلوب.'), 'cas']],
          '$K=\\frac{K_e}{K_A}=10^{4{,}8-14}=10^{-9{,}2}=6{,}3\\times10^{-10}$',
          [L('Base avec l’eau : quel est le cas ?', 'Base with water: which case?', 'قاعدة مع الماء: أي حالة؟')], [[L('Formule', 'Formula', 'الصيغة'), '$K=\\frac{K_e}{K_A}$'], [L('Exposant', 'Exponent', 'الأس'), '$-14+4{,}8=-9{,}2$']]),
        q('k2-a2', 2, s2, L('$\\ce{HCOOH}+\\ce{NH3}\\rightleftharpoons\\ce{HCOO-}+\\ce{NH4+}$. $pK_A(\\ce{HCOOH}/\\ce{HCOO-})=3{,}8$ ; $pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. $K=$ ?', '$\\ce{HCOOH}+\\ce{NH3}\\rightleftharpoons\\ce{HCOO-}+\\ce{NH4+}$. $pK_A(\\ce{HCOOH}/\\ce{HCOO-})=3{,}8$; $pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. $K=$ ?', '$\\ce{HCOOH}+\\ce{NH3}\\rightleftharpoons\\ce{HCOO-}+\\ce{NH4+}$. $pK_A(\\ce{HCOOH}/\\ce{HCOO-})=3{,}8$؛ $pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. $K=$ ؟'), '$2{,}5\\times10^{5}$', [
          ['$4{,}0\\times10^{-6}$', L('L’acide qui réagit est $\\ce{HCOOH}$ : son $K_A$ va en haut.', 'The reacting acid is $\\ce{HCOOH}$: its $K_A$ goes on top.', 'الحمض المتفاعل هو $\\ce{HCOOH}$: توضع $K_A$ الخاصة به في البسط.'), 'cas'],
          ['$10^{-13}$', L('Les deux constantes se divisent, elles ne se multiplient pas.', 'The two constants are divided, not multiplied.', 'نقسم الثابتتين ولا نضربهما.'), 'cas'],
          ['$5{,}4$', L('C’est l’exposant : $K=10^{5{,}4}$.', 'That is the exponent: $K=10^{5{,}4}$.', 'هذا هو الأس: $K=10^{5{,}4}$.'), 'calc']],
          '$K=10^{9{,}2-3{,}8}=10^{5{,}4}=2{,}5\\times10^{5}$',
          [L('Cas 3 : deux couples, pas d’eau.', 'Case 3: two pairs, no water.', 'الحالة 3: مزدوجتان بلا ماء.')], [[L('Acide', 'Acid', 'الحمض'), L('Lequel des réactifs cède le proton ?', 'Which reactant gives the proton?', 'أي المتفاعلين يفقد البروتون؟')], [L('Formule', 'Formula', 'الصيغة'), '$K=10^{pK_{A2}-pK_{A1}}$']])],
      mastery: [
        q('k2-m1', 3, s2, L('$\\ce{CH3COOH}+\\ce{HO-}\\rightleftharpoons\\ce{CH3COO-}+\\ce{H2O}$. Exprime $K$.', '$\\ce{CH3COOH}+\\ce{HO-}\\rightleftharpoons\\ce{CH3COO-}+\\ce{H2O}$. Express $K$.', '$\\ce{CH3COOH}+\\ce{HO-}\\rightleftharpoons\\ce{CH3COO-}+\\ce{H2O}$. عبر عن $K$.'), '$K=\\frac{K_A}{K_e}$', [
          ['$K=\\frac{K_e}{K_A}$', L('C’est la réaction inverse : la base avec l’eau.', 'That is the reverse reaction: base with water.', 'هذا التفاعل المعاكس: القاعدة مع الماء.'), 'cas'],
          ['$K=K_A\\,K_e$', L('Multiplie en haut et en bas par $[\\ce{H3O+}]$ : $[\\ce{HO-}]$ est en bas.', 'Multiply top and bottom by $[\\ce{H3O+}]$: $[\\ce{HO-}]$ is below.', 'اضرب البسط والمقام في $[\\ce{H3O+}]$: $[\\ce{HO-}]$ في المقام.'), 'cas'],
          ['$K=\\frac1{K_A}$', L('C’est la réaction de la base avec $\\ce{H3O+}$.', 'That is the base with $\\ce{H3O+}$.', 'هذا تفاعل القاعدة مع $\\ce{H3O+}$.'), 'cas']],
          '$K=\\frac{[\\ce{CH3COO-}]}{[\\ce{CH3COOH}][\\ce{HO-}]}\\times\\frac{[\\ce{H3O+}]}{[\\ce{H3O+}]}=\\frac{K_A}{K_e}$',
          [L('Écris $Q_r$, puis fais apparaître $[\\ce{H3O+}]$.', 'Write $Q_r$, then bring in $[\\ce{H3O+}]$.', 'اكتب $Q_r$ ثم أظهر $[\\ce{H3O+}]$.')], [[L('Haut', 'Top', 'البسط'), L('$\\frac{[\\ce{CH3COO-}][\\ce{H3O+}]}{[\\ce{CH3COOH}]}$ : quelle constante ?', '$\\frac{[\\ce{CH3COO-}][\\ce{H3O+}]}{[\\ce{CH3COOH}]}$: which constant?', '$\\frac{[\\ce{CH3COO-}][\\ce{H3O+}]}{[\\ce{CH3COOH}]}$: أي ثابتة؟')], [L('Bas', 'Bottom', 'المقام'), L('$[\\ce{HO-}][\\ce{H3O+}]$ : quelle constante ?', '$[\\ce{HO-}][\\ce{H3O+}]$: which constant?', '$[\\ce{HO-}][\\ce{H3O+}]$: أي ثابتة؟')]]),
        q('k2-m2', 3, s2, L('$pK_A(\\ce{CH3COOH}/\\ce{CH3COO-})=4{,}8$ ; $pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. On mélange $\\ce{NH4+}$ et $\\ce{CH3COO-}$. La réaction entre eux est…', '$pK_A(\\ce{CH3COOH}/\\ce{CH3COO-})=4{,}8$; $pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. $\\ce{NH4+}$ and $\\ce{CH3COO-}$ are mixed. The reaction between them is…', '$pK_A(\\ce{CH3COOH}/\\ce{CH3COO-})=4{,}8$؛ $pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. نمزج $\\ce{NH4+}$ و$\\ce{CH3COO-}$. التفاعل بينهما…'), L('très limitée, $K=4{,}0\\times10^{-5}$', 'very limited, $K=4{,}0\\times10^{-5}$', 'محدود جدا، $K=4{,}0\\times10^{-5}$'), [
          [L('totale, $K=2{,}5\\times10^{4}$', 'complete, $K=2{,}5\\times10^{4}$', 'كلي، $K=2{,}5\\times10^{4}$'), L('C’est la réaction dans l’autre sens.', 'That is the reaction the other way.', 'هذا التفاعل في المنحى الآخر.'), 'cas'],
          [L('à moitié faite, $K=1$', 'half done, $K=1$', 'نصف منجز، $K=1$'), L('Il faudrait deux $pK_A$ égaux.', 'That needs two equal $pK_A$.', 'هذا يتطلب $pK_A$ متساويتين.'), 'cas'],
          [L('impossible : deux ions', 'impossible: two ions', 'مستحيل: أيونان'), L('Un acide et une base peuvent être des ions.', 'An acid and a base can be ions.', 'يمكن للحمض والقاعدة أن يكونا أيونين.'), 'ka']],
          L('L’acide est $\\ce{NH4+}$ : $K=10^{4{,}8-9{,}2}=10^{-4{,}4}=4{,}0\\times10^{-5}$.', 'The acid is $\\ce{NH4+}$: $K=10^{4{,}8-9{,}2}=10^{-4{,}4}=4{,}0\\times10^{-5}$.', 'الحمض هو $\\ce{NH4+}$: $K=10^{4{,}8-9{,}2}=10^{-4{,}4}=4{,}0\\times10^{-5}$.'),
          [L('Qui est l’acide parmi les deux réactifs ?', 'Which of the two reactants is the acid?', 'من الحمض بين المتفاعلين؟')], [[L('Couples', 'Pairs', 'المزدوجات'), L('$\\ce{NH4+}$ est à gauche dans son couple.', '$\\ce{NH4+}$ is on the left in its pair.', '$\\ce{NH4+}$ على اليسار في مزدوجته.')], [L('Exposant', 'Exponent', 'الأس'), L('$pK_A$ de la base moins $pK_A$ de l’acide.', '$pK_A$ of the base minus $pK_A$ of the acid.', '$pK_A$ القاعدة ناقص $pK_A$ الحمض.')]])]
    }
  };
  review('k2', [
    ['definition', L('Constante d’acidité $K_A$', 'Acidity constant $K_A$', 'ثابتة الحمضية $K_A$'), '$K_A=\\frac{[\\ce{A-}][\\ce{H3O+}]}{[\\ce{AH}]},\\quad pK_A=-\\log K_A$'],
    ['property', L('$K$ de la base avec l’eau', '$K$ of the base with water', '$K$ للقاعدة مع الماء'), '$K=\\frac{K_e}{K_A}$'],
    ['property', L('$K$ de $\\ce{A1H}+\\ce{A2-}\\rightleftharpoons\\ce{A1-}+\\ce{A2H}$', '$K$ of $\\ce{A1H}+\\ce{A2-}\\rightleftharpoons\\ce{A1-}+\\ce{A2H}$', '$K$ لـ$\\ce{A1H}+\\ce{A2-}\\rightleftharpoons\\ce{A1-}+\\ce{A2H}$'), '$K=\\frac{K_{A1}}{K_{A2}}=10^{pK_{A2}-pK_{A1}}$'],
    ['mistake', L('$\\frac1{K_A}$ ou $\\frac{K_e}{K_A}$ pour la base ?', '$\\frac1{K_A}$ or $\\frac{K_e}{K_A}$ for the base?', '$\\frac1{K_A}$ أم $\\frac{K_e}{K_A}$ للقاعدة؟'), L('Avec l’eau : $\\frac{K_e}{K_A}$. Avec $\\ce{H3O+}$ : $\\frac1{K_A}$.', 'With water: $\\frac{K_e}{K_A}$. With $\\ce{H3O+}$: $\\frac1{K_A}$.', 'مع الماء: $\\frac{K_e}{K_A}$. مع $\\ce{H3O+}$: $\\frac1{K_A}$.')]], [
    ['reasoning', L('Quelle astuce sert dans les cas 2 et 3 ?', 'Which trick is used in cases 2 and 3?', 'ما الحيلة المستعملة في الحالتين 2 و3؟'), L('Multiplier en haut et en bas par $[\\ce{H3O+}]$.', 'Multiply top and bottom by $[\\ce{H3O+}]$.', 'ضرب البسط والمقام في $[\\ce{H3O+}]$.')],
    ['reasoning', L('Démontre $K=\\frac{K_e}{K_A}$.', 'Prove $K=\\frac{K_e}{K_A}$.', 'برهن $K=\\frac{K_e}{K_A}$.'), '$\\frac{[\\ce{AH}][\\ce{HO-}]}{[\\ce{A-}]}\\times\\frac{[\\ce{H3O+}]}{[\\ce{H3O+}]}=\\frac{K_e}{K_A}$'],
    ['relation', L('$K$ de l’acide avec $\\ce{HO-}$', '$K$ of the acid with $\\ce{HO-}$', '$K$ للحمض مع $\\ce{HO-}$'), '$K=\\frac{K_A}{K_e}$']]);

  /* ───────── k3 · pH = pKA + log ───────── */
  const s3 = L('Relier pH, $pK_A$ et le rapport base/acide', 'Link pH, $pK_A$ and the base/acid ratio', 'الربط بين pH و$pK_A$ ونسبة القاعدة/الحمض');
  S.concepts.k3 = {
    sci: L(
R`<p><strong>Le but.</strong> Le pH d’une solution contient déjà la réponse à la question : combien de base pour combien d’acide ?</p>
<p><strong>Démonstration.</strong></p><ol><li>$K_A=\frac{[\ce{A-}][\ce{H3O+}]}{[\ce{AH}]}$</li><li>On prend $-\log$ : $-\log K_A=-\log[\ce{H3O+}]-\log\frac{[\ce{A-}]}{[\ce{AH}]}$</li><li>Donc $pK_A=\text{pH}-\log\frac{[\ce{A-}]}{[\ce{AH}]}$</li></ol>
<div class="su-key"><p>$$\text{pH}=pK_A+\log\frac{[\text{base}]}{[\text{acide}]}\qquad\Longleftrightarrow\qquad\frac{[\text{base}]}{[\text{acide}]}=10^{\,\text{pH}-pK_A}$$</p></div>
<p>Dans la démonstration on a seulement utilisé $\log(ab)=\log a+\log b$. La relation est vraie pour tout couple, dans toute solution diluée à l’équilibre.</p>
<p><strong>À retenir.</strong> Si $[\text{base}]=[\text{acide}]$, alors $\text{pH}=pK_A$ car $\log1=0$.</p>
<aside class="su-focus" data-kind="mistake"><p>Base en <strong>haut</strong>. Contrôle : plus de base doit donner un pH plus grand.</p></aside>`,
R`<p><strong>The goal.</strong> The pH of a solution already holds the answer to: how much base for how much acid?</p>
<p><strong>Proof.</strong></p><ol><li>$K_A=\frac{[\ce{A-}][\ce{H3O+}]}{[\ce{AH}]}$</li><li>Take $-\log$: $-\log K_A=-\log[\ce{H3O+}]-\log\frac{[\ce{A-}]}{[\ce{AH}]}$</li><li>So $pK_A=\text{pH}-\log\frac{[\ce{A-}]}{[\ce{AH}]}$</li></ol>
<div class="su-key"><p>$$\text{pH}=pK_A+\log\frac{[\text{base}]}{[\text{acid}]}\qquad\Longleftrightarrow\qquad\frac{[\text{base}]}{[\text{acid}]}=10^{\,\text{pH}-pK_A}$$</p></div>
<p>The proof only uses $\log(ab)=\log a+\log b$. The relation holds for any pair, in any dilute solution at equilibrium.</p>
<p><strong>Remember.</strong> If $[\text{base}]=[\text{acid}]$, then $\text{pH}=pK_A$ because $\log1=0$.</p>
<aside class="su-focus" data-kind="mistake"><p>Base on <strong>top</strong>. Check: more base must give a higher pH.</p></aside>`,
R`<p><strong>الهدف.</strong> pH المحلول يحمل جواب السؤال: كم من القاعدة مقابل كم من الحمض؟</p>
<p><strong>البرهان.</strong></p><ol><li>$K_A=\frac{[\ce{A-}][\ce{H3O+}]}{[\ce{AH}]}$</li><li>نأخذ $-\log$: $-\log K_A=-\log[\ce{H3O+}]-\log\frac{[\ce{A-}]}{[\ce{AH}]}$</li><li>إذن $pK_A=\text{pH}-\log\frac{[\ce{A-}]}{[\ce{AH}]}$</li></ol>
<div class="su-key"><p>$$\text{pH}=pK_A+\log\frac{[\text{base}]}{[\text{acide}]}\qquad\Longleftrightarrow\qquad\frac{[\text{base}]}{[\text{acide}]}=10^{\,\text{pH}-pK_A}$$</p><p>base: القاعدة، acide: الحمض.</p></div>
<p>استعملنا فقط $\log(ab)=\log a+\log b$. العلاقة صحيحة لكل مزدوجة في كل محلول مخفف في حالة توازن.</p>
<p><strong>احفظ.</strong> إذا كان $[\text{base}]=[\text{acide}]$ فإن $\text{pH}=pK_A$ لأن $\log1=0$.</p>
<aside class="su-focus" data-kind="mistake"><p>القاعدة في <strong>البسط</strong>. تحقق: قاعدة أكثر يجب أن تعطي pH أكبر.</p></aside>`,
R`<div class="su-key"><p>$$\text{pH}=pK_A+\log\frac{[\text{base}]}{[\text{acide}]}$$</p></div><p>كنبداو من $K_A$ وكناخدو $-\log$ للجهتين. إلا كانو بحال بحال، $\text{pH}=pK_A$.</p><aside class="su-focus" data-kind="mistake"><p>la base هي <strong>الفوق</strong>: base كتر، pH كبر.</p></aside>`),
    child: L(
R`<p>Imagine un <strong>tir à la corde</strong>. Au centre, la marque $pK_A$. Si les deux équipes sont égales, la corde reste au centre. Dix fois plus de base : la corde avance d’<strong>un</strong> cran vers les grands pH. Cent fois plus : deux crans.</p>`,
R`<p>Imagine a <strong>tug of war</strong>. In the middle is the mark $pK_A$. If both teams are equal, the rope stays in the middle. Ten times more base: the rope moves <strong>one</strong> step to higher pH. A hundred times: two steps.</p>`,
R`<p>تخيل <strong>لعبة شد الحبل</strong>. في الوسط علامة $pK_A$. إذا تساوى الفريقان بقي الحبل في الوسط. قاعدة أكثر عشر مرات: يتحرك الحبل <strong>درجة</strong> نحو pH الكبير. مائة مرة: درجتان.</p>`,
R`<p>بحال <strong>جر الحبل</strong>: ف الوسط $pK_A$. base كتر ب 10 مرات: le pH كيزيد 1. ب 100 مرة: كيزيد 2.</p>`),
    alt: [alt('visual', R`<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>$\text{pH}-pK_A$</th><th>$-2$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th></tr></thead><tbody><tr><td>base/acide</td><td>$0{,}01$</td><td>$0{,}1$</td><td>$1$</td><td>$10$</td><td>$100$</td></tr></tbody></table></div><p>Une unité de pH : un facteur 10 sur le rapport.</p>`, R`<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>$\text{pH}-pK_A$</th><th>$-2$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th></tr></thead><tbody><tr><td>base/acid</td><td>$0{,}01$</td><td>$0{,}1$</td><td>$1$</td><td>$10$</td><td>$100$</td></tr></tbody></table></div><p>One pH unit: a factor of 10 on the ratio.</p>`, R`<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th>$\text{pH}-pK_A$</th><th>$-2$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th></tr></thead><tbody><tr><td>قاعدة/حمض</td><td>$0{,}01$</td><td>$0{,}1$</td><td>$1$</td><td>$10$</td><td>$100$</td></tr></tbody></table></div><p>وحدة pH واحدة: عامل 10 على النسبة.</p>`)],
    stages: {
      understand: [
        q('k3-u1', 1, s3, L('$\\text{pH}=pK_A$ signifie que…', '$\\text{pH}=pK_A$ means that…', '$\\text{pH}=pK_A$ تعني أن…'), L('acide et base conjugués ont la même concentration', 'the conjugate acid and base have the same concentration', 'للحمض وقاعدته المرافقة نفس التركيز'), [
          [L('la solution est neutre', 'the solution is neutral', 'المحلول محايد'), L('Neutre, c’est $[\\ce{H3O+}]=[\\ce{HO-}]$.', 'Neutral is $[\\ce{H3O+}]=[\\ce{HO-}]$.', 'الحياد هو $[\\ce{H3O+}]=[\\ce{HO-}]$.'), 'hh'],
          [L('il n’y a plus d’acide', 'there is no acid left', 'لم يبق حمض'), L('Le rapport vaut 1, pas l’infini.', 'The ratio is 1, not infinity.', 'النسبة تساوي 1 لا ما لا نهاية.'), 'hh'],
          [L('$K_A=1$', '$K_A=1$', '$K_A=1$'), L('C’est le rapport qui vaut 1.', 'It is the ratio that is 1.', 'النسبة هي التي تساوي 1.'), 'ka']],
          '$\\log\\frac{[\\text{base}]}{[\\text{acide}]}=0\\ \\Rightarrow\\ \\frac{[\\text{base}]}{[\\text{acide}]}=1$'),
        q('k3-u2', 1, s3, L('Dans une solution, $[\\ce{A-}]=100\\,[\\ce{AH}]$. Alors…', 'In a solution, $[\\ce{A-}]=100\\,[\\ce{AH}]$. Then…', 'في محلول $[\\ce{A-}]=100\\,[\\ce{AH}]$. إذن…'), '$\\text{pH}=pK_A+2$', [
          ['$\\text{pH}=pK_A-2$', L('Plus de base : pH plus grand.', 'More base: higher pH.', 'قاعدة أكثر: pH أكبر.'), 'hh'],
          ['$\\text{pH}=pK_A+100$', L('On ajoute le logarithme, pas le rapport.', 'Add the logarithm, not the ratio.', 'نضيف اللوغاريتم لا النسبة.'), 'calc'],
          ['$\\text{pH}=2\\,pK_A$', L('Le log s’ajoute, il ne multiplie pas.', 'The log is added, it does not multiply.', 'اللوغاريتم يجمع ولا يضرب.'), 'calc']],
          '$\\log100=2\\ \\Rightarrow\\ \\text{pH}=pK_A+2$')],
      apply: [
        q('k3-a1', 2, s3, L('Couple $pK_A=4{,}8$, $[\\text{base}]=0{,}010$ et $[\\text{acide}]=0{,}040\\,\\text{mol/L}$. pH = ?', 'Pair with $pK_A=4{,}8$, $[\\text{base}]=0{,}010$ and $[\\text{acid}]=0{,}040\\,\\text{mol/L}$. pH = ?', 'مزدوجة $pK_A=4{,}8$، القاعدة $0{,}010$ والحمض $0{,}040\\,\\text{mol/L}$. pH = ؟'), '$4{,}2$', [
          ['$5{,}4$', L('Rapport inversé : la base va en haut.', 'Inverted ratio: base on top.', 'النسبة مقلوبة: القاعدة في البسط.'), 'hh'],
          ['$4{,}55$', L('Il faut $\\log0{,}25$, pas $0{,}25$.', 'Use $\\log0{,}25$, not $0{,}25$.', 'المطلوب $\\log0{,}25$ وليس $0{,}25$.'), 'calc'],
          ['$3{,}4$', L('$\\ln$ utilisé au lieu de $\\log$.', '$\\ln$ used instead of $\\log$.', 'استعملت $\\ln$ بدل $\\log$.'), 'calc']],
          '$\\text{pH}=4{,}8+\\log\\frac{0{,}010}{0{,}040}=4{,}8-0{,}6=4{,}2$',
          [L('L’acide domine : le pH est plus petit que $pK_A$.', 'The acid dominates: pH is below $pK_A$.', 'الحمض مهيمن: pH أصغر من $pK_A$.')], [[L('Rapport', 'Ratio', 'النسبة'), '$\\frac{0{,}010}{0{,}040}=0{,}25$'], [L('Logarithme', 'Logarithm', 'اللوغاريتم'), '$\\log0{,}25=-0{,}6$']]),
        q('k3-a2', 2, s3, L('Une solution contenant $\\ce{NH4+}/\\ce{NH3}$ ($pK_A=9{,}2$) a pH = 8,2. $\\frac{[\\ce{NH3}]}{[\\ce{NH4+}]}=$ ?', 'A solution with $\\ce{NH4+}/\\ce{NH3}$ ($pK_A=9{,}2$) has pH = 8.2. $\\frac{[\\ce{NH3}]}{[\\ce{NH4+}]}=$ ?', 'محلول يحتوي على $\\ce{NH4+}/\\ce{NH3}$ ($pK_A=9{,}2$) له pH = 8,2. $\\frac{[\\ce{NH3}]}{[\\ce{NH4+}]}=$ ؟'), '$0{,}1$', [
          ['$10$', L('C’est $\\frac{[\\ce{NH4+}]}{[\\ce{NH3}]}$.', 'That is $\\frac{[\\ce{NH4+}]}{[\\ce{NH3}]}$.', 'هذا $\\frac{[\\ce{NH4+}]}{[\\ce{NH3}]}$.'), 'hh'],
          ['$-1$', L('C’est le logarithme du rapport.', 'That is the logarithm of the ratio.', 'هذا لوغاريتم النسبة.'), 'calc'],
          ['$0{,}89$', L('$\\frac{8{,}2}{9{,}2}$ : il faut une différence, puis $10^x$.', '$\\frac{8{,}2}{9{,}2}$: take a difference, then $10^x$.', '$\\frac{8{,}2}{9{,}2}$: نحسب الفرق ثم $10^x$.'), 'calc']],
          '$\\frac{[\\ce{NH3}]}{[\\ce{NH4+}]}=10^{8{,}2-9{,}2}=10^{-1}=0{,}1$',
          [L('Isole le rapport avec $10^x$.', 'Isolate the ratio with $10^x$.', 'اعزل النسبة بـ$10^x$.')], [[L('Différence', 'Difference', 'الفرق'), '$\\text{pH}-pK_A=-1$'], [L('Rapport', 'Ratio', 'النسبة'), L('Qui est la base ? $\\ce{NH3}$, en haut.', 'Which is the base? $\\ce{NH3}$, on top.', 'من القاعدة؟ $\\ce{NH3}$ في البسط.')]])],
      mastery: [
        q('k3-m1', 3, s3, L('On mélange $V_1$ d’acide éthanoïque et $V_2$ d’éthanoate de sodium, de même concentration, $pK_A=4{,}8$. Pour obtenir pH = 5,1, il faut $\\frac{V_2}{V_1}\\approx$ ?', '$V_1$ of ethanoic acid and $V_2$ of sodium ethanoate, same concentration, are mixed, $pK_A=4{,}8$. For pH = 5.1, you need $\\frac{V_2}{V_1}\\approx$ ?', 'نمزج $V_1$ من حمض الإيثانويك و$V_2$ من إيثانوات الصوديوم بنفس التركيز، $pK_A=4{,}8$. للحصول على pH = 5,1 يجب $\\frac{V_2}{V_1}\\approx$ ؟'), '$2$', [
          ['$0{,}5$', L('pH plus grand que $pK_A$ : il faut plus de base.', 'pH above $pK_A$: more base is needed.', 'pH أكبر من $pK_A$: نحتاج قاعدة أكثر.'), 'hh'],
          ['$0{,}3$', L('C’est l’exposant.', 'That is the exponent.', 'هذا هو الأس.'), 'calc'],
          ['$1{,}06$', L('$\\frac{5{,}1}{4{,}8}$ n’est pas le bon calcul.', '$\\frac{5{,}1}{4{,}8}$ is not the right calculation.', '$\\frac{5{,}1}{4{,}8}$ ليس الحساب الصحيح.'), 'calc']],
          L('$\\frac{[\\ce{CH3COO-}]}{[\\ce{CH3COOH}]}=\\frac{CV_2}{CV_1}=10^{0{,}3}\\approx2$. (Les quantités mélangées ne changent presque pas.)', '$\\frac{[\\ce{CH3COO-}]}{[\\ce{CH3COOH}]}=\\frac{CV_2}{CV_1}=10^{0{,}3}\\approx2$. (The mixed amounts hardly change.)', '$\\frac{[\\ce{CH3COO-}]}{[\\ce{CH3COOH}]}=\\frac{CV_2}{CV_1}=10^{0{,}3}\\approx2$. (الكميات الممزوجة لا تتغير تقريبا.)'),
          [L('Dans le mélange, le volume total se simplifie.', 'In the mixture the total volume cancels.', 'في الخليط يختزل الحجم الكلي.')], [[L('Rapport', 'Ratio', 'النسبة'), '$10^{\\,\\text{pH}-pK_A}=10^{0{,}3}$'], [L('Volumes', 'Volumes', 'الحجوم'), L('Même $C$ : le rapport des quantités est celui des volumes.', 'Same $C$: the ratio of amounts is that of volumes.', 'نفس $C$: نسبة الكميات هي نسبة الحجوم.')]]),
        q('k3-m2', 3, s3, L('Acide $\\ce{AH}$, $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$, pH = 3,4. Son $pK_A$ vaut environ…', 'Acid $\\ce{AH}$, $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$, pH = 3.4. Its $pK_A$ is about…', 'حمض $\\ce{AH}$، $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$ وpH = 3,4. قيمة $pK_A$ تقريبا…'), '$4{,}8$', [
          ['$3{,}4$', L('Il faudrait $[\\ce{A-}]=[\\ce{AH}]$.', 'That needs $[\\ce{A-}]=[\\ce{AH}]$.', 'هذا يتطلب $[\\ce{A-}]=[\\ce{AH}]$.'), 'hh'],
          ['$2{,}0$', L('Signe : l’acide domine, donc $pK_A\\gt\\text{pH}$.', 'Sign: the acid dominates, so $pK_A\\gt\\text{pH}$.', 'الإشارة: الحمض مهيمن إذن $pK_A\\gt\\text{pH}$.'), 'hh'],
          ['$5{,}4$', L('$-\\log C=2$ ne s’ajoute pas directement.', '$-\\log C=2$ is not added directly.', '$-\\log C=2$ لا تضاف مباشرة.'), 'calc']],
          '$[\\ce{A-}]=10^{-3{,}4}=4{,}0\\times10^{-4},\\ [\\ce{AH}]=9{,}6\\times10^{-3}\\ \\Rightarrow\\ pK_A=3{,}4-\\log\\frac{4{,}0\\times10^{-4}}{9{,}6\\times10^{-3}}=4{,}8$',
          [L('$[\\ce{A-}]=[\\ce{H3O+}]$ et $[\\ce{AH}]=C-[\\ce{A-}]$.', '$[\\ce{A-}]=[\\ce{H3O+}]$ and $[\\ce{AH}]=C-[\\ce{A-}]$.', '$[\\ce{A-}]=[\\ce{H3O+}]$ و$[\\ce{AH}]=C-[\\ce{A-}]$.')], [[L('Concentrations', 'Concentrations', 'التراكيز'), L('Calcule d’abord $10^{-3{,}4}$.', 'First compute $10^{-3{,}4}$.', 'احسب أولا $10^{-3{,}4}$.')], [L('Isoler', 'Isolate', 'العزل'), '$pK_A=\\text{pH}-\\log\\frac{[\\ce{A-}]}{[\\ce{AH}]}$']])]
    }
  };
  review('k3', [
    ['theorem', L('Relation pH et $pK_A$', 'Relation between pH and $pK_A$', 'العلاقة بين pH و$pK_A$'), '$\\text{pH}=pK_A+\\log\\frac{[\\text{base}]}{[\\text{acide}]}$'],
    ['property', L('Rapport base/acide avec le pH', 'Base/acid ratio from pH', 'نسبة القاعدة/الحمض بدلالة pH'), '$\\frac{[\\text{base}]}{[\\text{acide}]}=10^{\\,\\text{pH}-pK_A}$'],
    ['mistake', L('Comment vérifier que la base est en haut ?', 'How to check that the base goes on top?', 'كيف تتحقق أن القاعدة في البسط؟'), L('Plus de base doit donner un pH plus grand.', 'More base must give a higher pH.', 'قاعدة أكثر يجب أن تعطي pH أكبر.')]], [
    ['reasoning', L('Démontre la relation à partir de $K_A$.', 'Prove the relation from $K_A$.', 'برهن العلاقة انطلاقا من $K_A$.'), '$-\\log K_A=-\\log[\\ce{H3O+}]-\\log\\frac{[\\ce{A-}]}{[\\ce{AH}]}$'],
    ['relation', L('Que vaut le pH si $[\\ce{A-}]=[\\ce{AH}]$ ?', 'What is pH if $[\\ce{A-}]=[\\ce{AH}]$?', 'كم يساوي pH إذا كان $[\\ce{A-}]=[\\ce{AH}]$؟'), '$\\text{pH}=pK_A$'],
    ['reasoning', L('Que fait un facteur 10 sur le rapport ?', 'What does a factor of 10 on the ratio do?', 'ما أثر عامل 10 على النسبة؟'), L('Le pH augmente de 1.', 'pH rises by 1.', 'يرتفع pH بـ1.')]]);

  /* ───────── k4 · prédominance ───────── */
  const s4 = L('Trouver l’espèce dominante et sa proportion', 'Find the dominant species and its share', 'تحديد النوع المهيمن ونسبته');
  S.concepts.k4 = {
    sci: L(
R`<p>On part de $\text{pH}-pK_A=\log\frac{[\ce{A-}]}{[\ce{AH}]}$ et on regarde le signe.</p>
<ul><li>$\text{pH}\lt pK_A$ : $\log\frac{[\ce{A-}]}{[\ce{AH}]}\lt0$, donc $[\ce{A-}]\lt[\ce{AH}]$ : l’<strong>acide</strong> prédomine.</li><li>$\text{pH}=pK_A$ : $[\ce{A-}]=[\ce{AH}]$.</li><li>$\text{pH}\gt pK_A$ : $[\ce{A-}]\gt[\ce{AH}]$ : la <strong>base</strong> prédomine.</li></ul>
${S.fig('axe', 'Diagramme de prédominance du couple AH/A⁻.')}
<p><strong>En pourcentage.</strong> On note $\alpha(\ce{AH})=\frac{[\ce{AH}]}{[\ce{AH}]+[\ce{A-}]}$ et $\alpha(\ce{A-})=\frac{[\ce{A-}]}{[\ce{AH}]+[\ce{A-}]}$. Leur somme vaut $1$. On divise en haut et en bas par $[\ce{AH}]$, puis par $[\ce{A-}]$ :</p>
<div class="su-key"><p>$$\alpha(\ce{AH})=\frac1{1+10^{\,\text{pH}-pK_A}}\qquad\alpha(\ce{A-})=\frac1{1+10^{\,pK_A-\text{pH}}}$$</p></div>
${S.fig('distribution', 'Diagramme de distribution pour pKA = 4,8 : les courbes se croisent à 50 %.')}
<p><strong>Lien avec $\tau$.</strong> Acide seul dans l’eau : $\alpha(\ce{A-})=\tau$ et $\alpha(\ce{AH})=1-\tau$. Base seule dans l’eau : $\alpha(\ce{AH})=\tau=\frac{[\ce{HO-}]}C$ et $\alpha(\ce{A-})=1-\tau$.</p>
<aside class="su-focus" data-kind="exam"><p>Sur un graphe, lis $pK_A$ à l’abscisse du croisement des deux courbes.</p></aside>`,
R`<p>Start from $\text{pH}-pK_A=\log\frac{[\ce{A-}]}{[\ce{AH}]}$ and look at the sign.</p>
<ul><li>$\text{pH}\lt pK_A$: $\log\frac{[\ce{A-}]}{[\ce{AH}]}\lt0$, so $[\ce{A-}]\lt[\ce{AH}]$: the <strong>acid</strong> is predominant.</li><li>$\text{pH}=pK_A$: $[\ce{A-}]=[\ce{AH}]$.</li><li>$\text{pH}\gt pK_A$: $[\ce{A-}]\gt[\ce{AH}]$: the <strong>base</strong> is predominant.</li></ul>
${S.fig('axe', 'Predominance diagram of the pair AH/A⁻.')}
<p><strong>As percentages.</strong> Write $\alpha(\ce{AH})=\frac{[\ce{AH}]}{[\ce{AH}]+[\ce{A-}]}$ and $\alpha(\ce{A-})=\frac{[\ce{A-}]}{[\ce{AH}]+[\ce{A-}]}$. Their sum is $1$. Divide top and bottom by $[\ce{AH}]$, then by $[\ce{A-}]$:</p>
<div class="su-key"><p>$$\alpha(\ce{AH})=\frac1{1+10^{\,\text{pH}-pK_A}}\qquad\alpha(\ce{A-})=\frac1{1+10^{\,pK_A-\text{pH}}}$$</p></div>
${S.fig('distribution', 'Distribution diagram for pKA = 4.8: the curves cross at 50%.')}
<p><strong>Link with $\tau$.</strong> Acid alone in water: $\alpha(\ce{A-})=\tau$ and $\alpha(\ce{AH})=1-\tau$. Base alone in water: $\alpha(\ce{AH})=\tau=\frac{[\ce{HO-}]}C$ and $\alpha(\ce{A-})=1-\tau$.</p>
<aside class="su-focus" data-kind="exam"><p>On a graph, read $pK_A$ on the axis where the two curves cross.</p></aside>`,
R`<p>ننطلق من $\text{pH}-pK_A=\log\frac{[\ce{A-}]}{[\ce{AH}]}$ وننظر إلى الإشارة.</p>
<ul><li>$\text{pH}\lt pK_A$: $\log\frac{[\ce{A-}]}{[\ce{AH}]}\lt0$ إذن $[\ce{A-}]\lt[\ce{AH}]$: <strong>الحمض</strong> مهيمن.</li><li>$\text{pH}=pK_A$: $[\ce{A-}]=[\ce{AH}]$.</li><li>$\text{pH}\gt pK_A$: $[\ce{A-}]\gt[\ce{AH}]$: <strong>القاعدة</strong> مهيمنة.</li></ul>
${S.fig('axe', 'مخطط هيمنة المزدوجة AH/A⁻.')}
<p><strong>بالنسبة المئوية.</strong> نضع $\alpha(\ce{AH})=\frac{[\ce{AH}]}{[\ce{AH}]+[\ce{A-}]}$ و$\alpha(\ce{A-})=\frac{[\ce{A-}]}{[\ce{AH}]+[\ce{A-}]}$. مجموعهما $1$. نقسم البسط والمقام على $[\ce{AH}]$ ثم على $[\ce{A-}]$:</p>
<div class="su-key"><p>$$\alpha(\ce{AH})=\frac1{1+10^{\,\text{pH}-pK_A}}\qquad\alpha(\ce{A-})=\frac1{1+10^{\,pK_A-\text{pH}}}$$</p></div>
${S.fig('distribution', 'مخطط التوزيع لـpKA = 4,8: يتقاطع المنحنيان عند 50%.')}
<p><strong>العلاقة مع $\tau$.</strong> حمض وحده في الماء: $\alpha(\ce{A-})=\tau$ و$\alpha(\ce{AH})=1-\tau$. قاعدة وحدها في الماء: $\alpha(\ce{AH})=\tau=\frac{[\ce{HO-}]}C$ و$\alpha(\ce{A-})=1-\tau$.</p>
<aside class="su-focus" data-kind="exam"><p>على المبيان اقرأ $pK_A$ عند أفصول نقطة تقاطع المنحنيين.</p></aside>`,
R`<div class="su-key"><ul><li>$\text{pH}\lt pK_A$: <strong>l'acide</strong> غالب.</li><li>$\text{pH}=pK_A$: بحال بحال.</li><li>$\text{pH}\gt pK_A$: <strong>la base</strong> غالبة.</li></ul><p>$$\alpha(\ce{A-})=\frac1{1+10^{\,pK_A-\text{pH}}}$$</p></div>${S.fig('distribution', 'les courbes كيتقاطعو ف 50 %، تما كاين $pK_A$.')}`),
    child: L(
R`<p>$pK_A$ est une <strong>frontière</strong> entre deux pays. À gauche, le pays de l’acide. À droite, le pays de la base. Sur la frontière, autant d’habitants de chaque côté. À deux pas de la frontière, presque tout le monde est du même pays.</p>`,
R`<p>$pK_A$ is a <strong>border</strong> between two countries. On the left, the land of the acid. On the right, the land of the base. On the border, as many people from each. Two steps away, almost everyone is from the same country.</p>`,
R`<p>$pK_A$ <strong>حدود</strong> بين بلدين. على اليسار بلد الحمض وعلى اليمين بلد القاعدة. على الحدود نفس العدد من كل بلد. وعلى بعد خطوتين يكون الجميع تقريبا من نفس البلد.</p>`,
R`<p>$pK_A$ بحال <strong>الحدود</strong>: على اليسر بلاد l'acide، على اليمن بلاد la base. ف الحدود نص نص.</p>`),
    alt: [alt('proof', R`<p><strong>D’où vient $\alpha(\ce{AH})$ ?</strong></p><p>$$\alpha(\ce{AH})=\frac{[\ce{AH}]}{[\ce{AH}]+[\ce{A-}]}=\frac1{1+\frac{[\ce{A-}]}{[\ce{AH}]}}$$ Or $\frac{[\ce{A-}]}{[\ce{AH}]}=10^{\,\text{pH}-pK_A}$. C’est fini. Pour $\ce{A-}$, on divise par $[\ce{A-}]$ : le rapport s’inverse, donc l’exposant change de signe.</p>`, R`<p><strong>Where does $\alpha(\ce{AH})$ come from?</strong></p><p>$$\alpha(\ce{AH})=\frac{[\ce{AH}]}{[\ce{AH}]+[\ce{A-}]}=\frac1{1+\frac{[\ce{A-}]}{[\ce{AH}]}}$$ And $\frac{[\ce{A-}]}{[\ce{AH}]}=10^{\,\text{pH}-pK_A}$. Done. For $\ce{A-}$, divide by $[\ce{A-}]$: the ratio is inverted, so the exponent changes sign.</p>`, R`<p><strong>من أين تأتي $\alpha(\ce{AH})$؟</strong></p><p>$$\alpha(\ce{AH})=\frac{[\ce{AH}]}{[\ce{AH}]+[\ce{A-}]}=\frac1{1+\frac{[\ce{A-}]}{[\ce{AH}]}}$$ ونعلم أن $\frac{[\ce{A-}]}{[\ce{AH}]}=10^{\,\text{pH}-pK_A}$. انتهى. بالنسبة لـ$\ce{A-}$ نقسم على $[\ce{A-}]$: تنقلب النسبة فتتغير إشارة الأس.</p>`)],
    stages: {
      understand: [
        q('k4-u1', 1, s4, L('$pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. À pH = 7, l’espèce dominante est…', '$pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. At pH = 7, the dominant species is…', '$pK_A(\\ce{NH4+}/\\ce{NH3})=9{,}2$. عند pH = 7 النوع المهيمن هو…'), '$\\ce{NH4+}$', [
          ['$\\ce{NH3}$', L('$7\\lt9{,}2$ : on est du côté acide.', '$7\\lt9{,}2$: this is the acid side.', '$7\\lt9{,}2$: نحن في جهة الحمض.'), 'pred'],
          [L('aucune : pH neutre', 'none: neutral pH', 'لا أحد: pH محايد'), L('On compare le pH à $pK_A$, pas à 7.', 'Compare pH with $pK_A$, not with 7.', 'نقارن pH بـ$pK_A$ لا بـ7.'), 'pred'],
          ['$\\ce{HO-}$', L('$\\ce{HO-}$ n’est pas dans ce couple.', '$\\ce{HO-}$ is not in this pair.', '$\\ce{HO-}$ ليس في هذه المزدوجة.'), 'pred']],
          L('$\\text{pH}\\lt pK_A$ : l’acide du couple prédomine.', '$\\text{pH}\\lt pK_A$: the acid of the pair is predominant.', '$\\text{pH}\\lt pK_A$: حمض المزدوجة مهيمن.')),
        q('k4-u2', 1, s4, L('Sur un diagramme de distribution, les deux courbes se croisent à pH = 6,4. On en déduit…', 'On a distribution diagram, the two curves cross at pH = 6.4. We deduce…', 'في مخطط التوزيع يتقاطع المنحنيان عند pH = 6,4. نستنتج…'), '$pK_A=6{,}4$', [
          ['$K_A=6{,}4$', L('C’est $pK_A$, pas $K_A$.', 'It is $pK_A$, not $K_A$.', 'هذه $pK_A$ وليست $K_A$.'), 'ka'],
          [L('$\\text{pH}_E=6{,}4$', '$\\text{pH}_E=6{,}4$', '$\\text{pH}_E=6{,}4$'), L('$\\text{pH}_E$ se lit sur une courbe de dosage.', '$\\text{pH}_E$ is read on a titration curve.', '$\\text{pH}_E$ تقرأ على منحنى المعايرة.'), 'pred'],
          ['$pK_A=50$', L('50 % est la proportion, pas $pK_A$.', '50% is the share, not $pK_A$.', '50% هي النسبة وليست $pK_A$.'), 'pred']],
          L('Au croisement $[\\ce{AH}]=[\\ce{A-}]$, donc $\\text{pH}=pK_A=6{,}4$.', 'At the crossing $[\\ce{AH}]=[\\ce{A-}]$, so $\\text{pH}=pK_A=6{,}4$.', 'عند التقاطع $[\\ce{AH}]=[\\ce{A-}]$ إذن $\\text{pH}=pK_A=6{,}4$.'))],
      apply: [
        q('k4-a1', 2, s4, L('$pK_A=4{,}8$ et pH = 4,2. Proportion de base $\\alpha(\\ce{A-})$ ?', '$pK_A=4{,}8$ and pH = 4.2. Share of base $\\alpha(\\ce{A-})$?', '$pK_A=4{,}8$ وpH = 4,2. نسبة القاعدة $\\alpha(\\ce{A-})$؟'), '$20\\,\\%$', [
          ['$80\\,\\%$', L('C’est la proportion d’acide.', 'That is the share of acid.', 'هذه نسبة الحمض.'), 'pred'],
          ['$25\\,\\%$', L('C’est le rapport base/acide, pas la part du total.', 'That is the base/acid ratio, not the share of the total.', 'هذه نسبة القاعدة/الحمض وليست من المجموع.'), 'hh'],
          ['$60\\,\\%$', L('$0{,}6$ est l’exposant.', '$0{,}6$ is the exponent.', '$0{,}6$ هو الأس.'), 'calc']],
          '$\\alpha(\\ce{A-})=\\frac1{1+10^{4{,}8-4{,}2}}=\\frac1{1+4{,}0}=0{,}20=20\\,\\%$',
          [L('L’acide domine : la réponse est sous 50 %.', 'The acid dominates: the answer is below 50%.', 'الحمض مهيمن: الجواب أقل من 50%.')], [[L('Exposant', 'Exponent', 'الأس'), '$pK_A-\\text{pH}=0{,}6$'], [L('Puissance', 'Power', 'القوة'), '$10^{0{,}6}=4{,}0$']]),
        q('k4-a2', 2, s4, L('Une solution d’un acide $\\ce{AH}$ a $\\tau=5\\,\\%$. À l’équilibre, $\\alpha(\\ce{AH})=$ ?', 'A solution of an acid $\\ce{AH}$ has $\\tau=5\\,\\%$. At equilibrium, $\\alpha(\\ce{AH})=$ ?', 'محلول حمض $\\ce{AH}$ له $\\tau=5\\,\\%$. عند التوازن $\\alpha(\\ce{AH})=$ ؟'), '$95\\,\\%$', [
          ['$5\\,\\%$', L('C’est $\\alpha(\\ce{A-})$.', 'That is $\\alpha(\\ce{A-})$.', 'هذه $\\alpha(\\ce{A-})$.'), 'pred'],
          ['$50\\,\\%$', L('Il faudrait $\\text{pH}=pK_A$.', 'That needs $\\text{pH}=pK_A$.', 'هذا يتطلب $\\text{pH}=pK_A$.'), 'pred'],
          ['$20\\,\\%$', L('$\\frac1{0{,}05}$ n’est pas une proportion.', '$\\frac1{0{,}05}$ is not a share.', '$\\frac1{0{,}05}$ ليست نسبة.'), 'calc']],
          '$\\alpha(\\ce{AH})=1-\\tau=0{,}95=95\\,\\%$',
          [L('Les deux proportions ont pour somme 1.', 'The two shares add up to 1.', 'مجموع النسبتين 1.')], [['$\\alpha(\\ce{A-})$', L('C’est la part qui a réagi.', 'It is the part that reacted.', 'هي النسبة المتفاعلة.')], ['$\\alpha(\\ce{AH})$', L('C’est le reste.', 'It is the rest.', 'هي الباقي.')]])],
      mastery: [
        q('k4-m1', 3, s4, L('À partir de quel pH la base $\\ce{A-}$ représente-t-elle au moins $99\\,\\%$ ?', 'From which pH is the base $\\ce{A-}$ at least $99\\,\\%$?', 'ابتداء من أي pH تمثل القاعدة $\\ce{A-}$ $99\\,\\%$ على الأقل؟'), '$\\text{pH}\\ge pK_A+2$', [
          ['$\\text{pH}\\ge pK_A+1$', L('Cela donne seulement 91 %.', 'That gives only 91%.', 'هذا يعطي 91% فقط.'), 'calc'],
          ['$\\text{pH}\\ge pK_A-2$', L('Là, c’est l’acide qui domine.', 'There the acid dominates.', 'هناك يهيمن الحمض.'), 'pred'],
          ['$\\text{pH}\\ge2\\,pK_A$', L('On ajoute, on ne multiplie pas.', 'You add, you do not multiply.', 'نجمع ولا نضرب.'), 'calc']],
          L('$\\frac{[\\ce{A-}]}{[\\ce{AH}]}\\ge\\frac{99}1$, donc $\\text{pH}-pK_A\\ge\\log99\\approx2$, soit $\\text{pH}\\ge pK_A+2$.', '$\\frac{[\\ce{A-}]}{[\\ce{AH}]}\\ge\\frac{99}1$, so $\\text{pH}-pK_A\\ge\\log99\\approx2$, that is $\\text{pH}\\ge pK_A+2$.', '$\\frac{[\\ce{A-}]}{[\\ce{AH}]}\\ge\\frac{99}1$ إذن $\\text{pH}-pK_A\\ge\\log99\\approx2$ أي $\\text{pH}\\ge pK_A+2$.'),
          [L('99 % de base, 1 % d’acide : quel rapport ?', '99% base, 1% acid: which ratio?', '99% قاعدة و1% حمض: ما النسبة؟')], [[L('Rapport', 'Ratio', 'النسبة'), '$\\frac{99}{1}=99$'], [L('Logarithme', 'Logarithm', 'اللوغاريتم'), '$\\log99\\approx2$']]),
        q('k4-m2', 3, s4, L('L’ammoniac $\\ce{NH3}$, $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$, a pH = 10,6 à 25 °C. $\\alpha(\\ce{NH4+})=$ ?', 'Ammonia $\\ce{NH3}$, $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$, has pH = 10.6 at 25 °C. $\\alpha(\\ce{NH4+})=$ ?', 'الأمونياك $\\ce{NH3}$، $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$، له pH = 10,6 عند 25 °C. $\\alpha(\\ce{NH4+})=$ ؟'), '$4\\,\\%$', [
          ['$96\\,\\%$', L('C’est la part de $\\ce{NH3}$.', 'That is the share of $\\ce{NH3}$.', 'هذه نسبة $\\ce{NH3}$.'), 'pred'],
          ['$2{,}5\\times10^{-7}\\,\\%$', L('Tu as pris $[\\ce{H3O+}]$ : pour une base, c’est $[\\ce{HO-}]$.', 'You used $[\\ce{H3O+}]$: for a base, use $[\\ce{HO-}]$.', 'استعملت $[\\ce{H3O+}]$: بالنسبة للقاعدة نستعمل $[\\ce{HO-}]$.'), 'ke'],
          ['$0{,}04\\,\\%$', L('$0{,}04$ est la valeur décimale.', '$0{,}04$ is the decimal value.', '$0{,}04$ هي القيمة العشرية.'), 'calc']],
          '$[\\ce{NH4+}]=[\\ce{HO-}]=10^{10{,}6-14}=4{,}0\\times10^{-4}\\ ;\\quad\\alpha(\\ce{NH4+})=\\tau=\\frac{4{,}0\\times10^{-4}}{1{,}0\\times10^{-2}}=0{,}04=4\\,\\%$',
          [L('$\\ce{NH3}+\\ce{H2O}\\rightleftharpoons\\ce{NH4+}+\\ce{HO-}$ : deux produits en quantités égales.', '$\\ce{NH3}+\\ce{H2O}\\rightleftharpoons\\ce{NH4+}+\\ce{HO-}$: two products in equal amounts.', '$\\ce{NH3}+\\ce{H2O}\\rightleftharpoons\\ce{NH4+}+\\ce{HO-}$: ناتجان بكميتين متساويتين.')], [['$[\\ce{HO-}]$', '$[\\ce{HO-}]=10^{\\,\\text{pH}-14}$'], ['$\\tau$', '$\\tau=\\frac{[\\ce{HO-}]}{C}$']])]
    }
  };
  review('k4', [
    ['property', L('$\\text{pH}\\lt pK_A$ : quelle espèce prédomine ?', '$\\text{pH}\\lt pK_A$: which species is predominant?', '$\\text{pH}\\lt pK_A$: أي نوع مهيمن؟'), L('L’acide $\\ce{AH}$.', 'The acid $\\ce{AH}$.', 'الحمض $\\ce{AH}$.')],
    ['property', L('Proportion de base', 'Share of base', 'نسبة القاعدة'), '$\\alpha(\\ce{A-})=\\frac1{1+10^{\\,pK_A-\\text{pH}}}$'],
    ['pattern', L('Lire $pK_A$ sur un diagramme de distribution', 'Read $pK_A$ on a distribution diagram', 'قراءة $pK_A$ على مخطط التوزيع'), L('Abscisse du croisement, à 50 %.', 'Abscissa of the crossing, at 50%.', 'أفصول نقطة التقاطع عند 50%.')]], [
    ['reasoning', L('Démontre que l’acide domine si $\\text{pH}\\lt pK_A$.', 'Prove that the acid dominates if $\\text{pH}\\lt pK_A$.', 'برهن أن الحمض مهيمن إذا كان $\\text{pH}\\lt pK_A$.'), L('$\\log\\frac{[\\ce{A-}]}{[\\ce{AH}]}\\lt0$, donc le rapport est plus petit que 1.', '$\\log\\frac{[\\ce{A-}]}{[\\ce{AH}]}\\lt0$, so the ratio is below 1.', '$\\log\\frac{[\\ce{A-}]}{[\\ce{AH}]}\\lt0$ إذن النسبة أصغر من 1.')],
    ['relation', L('Acide dans l’eau : $\\alpha(\\ce{A-})$ et $\\alpha(\\ce{AH})$ avec $\\tau$', 'Acid in water: $\\alpha(\\ce{A-})$ and $\\alpha(\\ce{AH})$ with $\\tau$', 'حمض في الماء: $\\alpha(\\ce{A-})$ و$\\alpha(\\ce{AH})$ بدلالة $\\tau$'), '$\\alpha(\\ce{A-})=\\tau,\\quad\\alpha(\\ce{AH})=1-\\tau$'],
    ['relation', L('Base dans l’eau : que vaut $\\tau$ ?', 'Base in water: what is $\\tau$?', 'قاعدة في الماء: كم تساوي $\\tau$؟'), '$\\tau=\\frac{[\\ce{HO-}]}{C}=\\alpha(\\ce{AH})$']]);
})(window.SUITES);
