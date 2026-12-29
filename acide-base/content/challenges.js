/* Acide-base · integrated challenges, BleuPanda exercises (not official examinations, not in the notebook). Values recomputed in tools/math.js. */
(function (S) {
  const { L, q } = S.kit, c = (concept, x) => Object.assign(x, { concept });
  const s1 = L('Étudier une base faible', 'Study a weak base', 'دراسة قاعدة ضعيفة'), s2 = L('Contrôler un médicament par dosage', 'Check a medicine by titration', 'مراقبة دواء بالمعايرة');
  S.challenges = [
    { id: 'ch1', requires: ['k1', 'k2', 'k3', 'k4'], title: L('Grand défi · Du citron sur le poisson', 'Grand challenge · Lemon on fish', 'التحدي الكبير · الليمون على السمك'),
      intro: L('<p>L’odeur du poisson vient d’une base, la triméthylamine, notée $\\ce{B}$. Son acide conjugué $\\ce{BH+}$ n’a presque pas d’odeur. Une solution de $\\ce{B}$, $C=2{,}0\\times10^{-2}\\,\\text{mol/L}$, a pH = 11,04 à 25 °C ($pK_e=14$). Travaille sur ta feuille, puis réponds.</p>', '<p>The smell of fish comes from a base, trimethylamine, written $\\ce{B}$. Its conjugate acid $\\ce{BH+}$ has almost no smell. A solution of $\\ce{B}$, $C=2{,}0\\times10^{-2}\\,\\text{mol/L}$, has pH = 11.04 at 25 °C ($pK_e=14$). Work on your sheet, then answer.</p>', '<p>رائحة السمك مصدرها قاعدة هي ثلاثي ميثيل أمين نرمز لها بـ$\\ce{B}$. حمضها المرافق $\\ce{BH+}$ شبه عديم الرائحة. محلول $\\ce{B}$ تركيزه $C=2{,}0\\times10^{-2}\\,\\text{mol/L}$ له pH = 11,04 عند 25 °C ($pK_e=14$). اشتغل على ورقتك ثم أجب.</p>'),
      questions: [
        c('k1', q('ch1-q1', 2, s1, L('$[\\ce{HO-}]$ dans cette solution ?', '$[\\ce{HO-}]$ in this solution?', '$[\\ce{HO-}]$ في هذا المحلول؟'), '$1{,}1\\times10^{-3}\\,\\text{mol/L}$', [
          ['$9{,}1\\times10^{-12}\\,\\text{mol/L}$', L('C’est $[\\ce{H3O+}]$.', 'That is $[\\ce{H3O+}]$.', 'هذا $[\\ce{H3O+}]$.'), 'ke'],
          ['$2{,}0\\times10^{-2}\\,\\text{mol/L}$', L('Ce serait une base forte.', 'That would be a strong base.', 'هذا في حالة قاعدة قوية.'), 'ke'],
          ['$1{,}1\\times10^{-2}\\,\\text{mol/L}$', L('$10^{-2{,}96}$ est proche de $10^{-3}$.', '$10^{-2{,}96}$ is close to $10^{-3}$.', '$10^{-2{,}96}$ قريب من $10^{-3}$.'), 'calc']],
          '$[\\ce{HO-}]=10^{11{,}04-14}=1{,}1\\times10^{-3}\\,\\text{mol/L}$', ['$[\\ce{HO-}]=10^{\\,\\text{pH}-pK_e}$'], [[L('Exposant', 'Exponent', 'الأس'), '$11{,}04-14=-2{,}96$']])),
        c('k4', q('ch1-q2', 2, s1, L('Proportion de $\\ce{BH+}$ à l’équilibre ?', 'Share of $\\ce{BH+}$ at equilibrium?', 'نسبة $\\ce{BH+}$ عند التوازن؟'), '$5{,}5\\,\\%$', [
          ['$94{,}5\\,\\%$', L('C’est la part de $\\ce{B}$.', 'That is the share of $\\ce{B}$.', 'هذه نسبة $\\ce{B}$.'), 'pred'],
          ['$50\\,\\%$', L('Il faudrait $\\text{pH}=pK_A$.', 'That needs $\\text{pH}=pK_A$.', 'هذا يتطلب $\\text{pH}=pK_A$.'), 'pred'],
          ['$0{,}055\\,\\%$', L('Convertis bien en %.', 'Convert to % correctly.', 'حول جيدا إلى %.'), 'calc']],
          '$\\alpha(\\ce{BH+})=\\tau=\\frac{[\\ce{HO-}]}{C}=\\frac{1{,}1\\times10^{-3}}{2{,}0\\times10^{-2}}=5{,}5\\,\\%$', ['$\\ce{B}+\\ce{H2O}\\rightleftharpoons\\ce{BH+}+\\ce{HO-}$'], [[L('Égalité', 'Equality', 'التساوي'), '$[\\ce{BH+}]=[\\ce{HO-}]$']])),
        c('k3', q('ch1-q3', 3, s1, L('$pK_A$ du couple $\\ce{BH+}/\\ce{B}$ ?', '$pK_A$ of the pair $\\ce{BH+}/\\ce{B}$?', '$pK_A$ للمزدوجة $\\ce{BH+}/\\ce{B}$؟'), '$9{,}8$', [
          ['$12{,}3$', L('Signe : la base domine, donc $pK_A\\lt\\text{pH}$.', 'Sign: the base dominates, so $pK_A\\lt\\text{pH}$.', 'الإشارة: القاعدة مهيمنة إذن $pK_A\\lt\\text{pH}$.'), 'hh'],
          ['$4{,}2$', L('C’est $-\\log K$ de la réaction avec l’eau, $K=\\frac{K_e}{K_A}$.', 'That is $-\\log K$ of the reaction with water, $K=\\frac{K_e}{K_A}$.', 'هذه $-\\log K$ للتفاعل مع الماء، $K=\\frac{K_e}{K_A}$.'), 'cas'],
          ['$11{,}0$', L('C’est le pH.', 'That is the pH.', 'هذا pH.'), 'hh']],
          '$pK_A=\\text{pH}-\\log\\frac{[\\ce{B}]}{[\\ce{BH+}]}=11{,}04-\\log\\frac{0{,}945}{0{,}055}=11{,}04-1{,}24=9{,}8$', [L('Utilise les deux proportions.', 'Use the two shares.', 'استعمل النسبتين.')], [[L('Rapport', 'Ratio', 'النسبة'), '$\\frac{[\\ce{B}]}{[\\ce{BH+}]}=\\frac{0{,}945}{0{,}055}=17$']])),
        c('k2', q('ch1-q4', 3, s1, L('Le jus de citron contient un acide de $pK_A=3{,}1$. Constante de sa réaction avec $\\ce{B}$ ?', 'Lemon juice contains an acid with $pK_A=3{,}1$. Constant of its reaction with $\\ce{B}$?', 'عصير الليمون يحتوي على حمض $pK_A=3{,}1$. ثابتة تفاعله مع $\\ce{B}$؟'), '$5{,}0\\times10^{6}$', [
          ['$2{,}0\\times10^{-7}$', L('Rapport inversé.', 'Inverted ratio.', 'الخارج مقلوب.'), 'cas'],
          ['$6{,}7$', L('C’est l’exposant.', 'That is the exponent.', 'هذا هو الأس.'), 'calc'],
          ['$7{,}9\\times10^{12}$', L('On soustrait les $pK_A$.', 'Subtract the $pK_A$ values.', 'نطرح قيمتي $pK_A$.'), 'cas']],
          L('$K=10^{9{,}8-3{,}1}=10^{6{,}7}=5{,}0\\times10^{6}\\gt10^4$ : réaction totale.', '$K=10^{9{,}8-3{,}1}=10^{6{,}7}=5{,}0\\times10^{6}\\gt10^4$: complete reaction.', '$K=10^{9{,}8-3{,}1}=10^{6{,}7}=5{,}0\\times10^{6}\\gt10^4$: تفاعل كلي.'), ['$K=10^{pK_{A2}-pK_{A1}}$'], [[L('Acide', 'Acid', 'الحمض'), L('C’est celui du citron.', 'It is the one from the lemon.', 'هو حمض الليمون.')]])),
        c('k4', q('ch1-q5', 3, s1, L('Après le citron, pH = 5,8. Pourquoi l’odeur disparaît-elle ?', 'After the lemon, pH = 5.8. Why does the smell go away?', 'بعد الليمون pH = 5,8. لماذا تختفي الرائحة؟'), L('il ne reste qu’environ $0{,}01\\,\\%$ de $\\ce{B}$', 'only about $0{,}01\\,\\%$ of $\\ce{B}$ is left', 'لا يبقى إلا حوالي $0{,}01\\,\\%$ من $\\ce{B}$'), [
          [L('$\\ce{B}$ domine encore à $99{,}99\\,\\%$', '$\\ce{B}$ still dominates at $99{,}99\\,\\%$', '$\\ce{B}$ ما زالت مهيمنة بـ$99{,}99\\,\\%$'), L('$5{,}8\\lt9{,}8$ : côté acide.', '$5{,}8\\lt9{,}8$: acid side.', '$5{,}8\\lt9{,}8$: جهة الحمض.'), 'pred'],
          [L('la moitié de $\\ce{B}$ a réagi', 'half of $\\ce{B}$ has reacted', 'تفاعل نصف $\\ce{B}$'), L('Quatre unités sous $pK_A$ : bien plus que la moitié.', 'Four units below $pK_A$: far more than half.', 'أربع وحدات تحت $pK_A$: أكثر بكثير من النصف.'), 'pred'],
          [L('la solution est neutre', 'the solution is neutral', 'المحلول محايد'), L('Neutre serait 7, et cela n’explique pas l’odeur.', 'Neutral would be 7, and it does not explain the smell.', 'الحياد هو 7 وهذا لا يفسر الرائحة.'), 'pred']],
          '$\\frac{[\\ce{B}]}{[\\ce{BH+}]}=10^{5{,}8-9{,}8}=10^{-4}$', [L('Compare le pH à $pK_A$.', 'Compare pH with $pK_A$.', 'قارن pH بـ$pK_A$.')], [[L('Rapport', 'Ratio', 'النسبة'), '$10^{\\,\\text{pH}-pK_A}$']]))
      ] },
    { id: 'ch2', requires: ['k5', 'k6', 'k7'], title: L('Grand défi · Un comprimé de vitamine C', 'Grand challenge · A vitamin C tablet', 'التحدي الكبير · قرص فيتامين C'),
      intro: L('<p>Un comprimé « 500 mg » d’acide ascorbique $\\ce{AH}$ ($M=176\\,\\text{g/mol}$, $pK_A=4{,}1$) est dissous dans $V_S=200\\,\\text{mL}$ d’eau. On dose $V_A=20{,}0\\,\\text{mL}$ par de la soude $C_B=2{,}0\\times10^{-2}\\,\\text{mol/L}$ à 25 °C. La dérivée est maximale à $14{,}2\\,\\text{mL}$, où pH = 8,0.</p>', '<p>A “500 mg” tablet of ascorbic acid $\\ce{AH}$ ($M=176\\,\\text{g/mol}$, $pK_A=4{,}1$) is dissolved in $V_S=200\\,\\text{mL}$ of water. $V_A=20{,}0\\,\\text{mL}$ is titrated by sodium hydroxide $C_B=2{,}0\\times10^{-2}\\,\\text{mol/L}$ at 25 °C. The derivative is maximum at $14{,}2\\,\\text{mL}$, where pH = 8.0.</p>', '<p>قرص «500 mg» من حمض الأسكوربيك $\\ce{AH}$ ($M=176\\,\\text{g/mol}$، $pK_A=4{,}1$) أذيب في $V_S=200\\,\\text{mL}$ من الماء. نعاير $V_A=20{,}0\\,\\text{mL}$ بالصودا $C_B=2{,}0\\times10^{-2}\\,\\text{mol/L}$ عند 25 °C. المشتقة قصوى عند $14{,}2\\,\\text{mL}$ حيث pH = 8,0.</p>'),
      questions: [
        c('k7', q('ch2-q1', 2, s2, L('Constante $K$ de la réaction du dosage ?', 'Constant $K$ of the titration reaction?', 'ثابتة $K$ لتفاعل المعايرة؟'), '$7{,}9\\times10^{9}$', [
          ['$7{,}9\\times10^{-5}$', L('C’est $K_A$.', 'That is $K_A$.', 'هذه $K_A$.'), 'cas'],
          ['$1{,}3\\times10^{-10}$', L('Rapport inversé.', 'Inverted ratio.', 'الخارج مقلوب.'), 'cas'],
          ['$1{,}3\\times10^{4}$', L('C’est $\\frac1{K_A}$ : dosage d’une base.', 'That is $\\frac1{K_A}$: titration of a base.', 'هذه $\\frac1{K_A}$: معايرة قاعدة.'), 'cas']],
          L('$K=\\frac{K_A}{K_e}=10^{14-4{,}1}=10^{9{,}9}=7{,}9\\times10^{9}$ : totale.', '$K=\\frac{K_A}{K_e}=10^{14-4{,}1}=10^{9{,}9}=7{,}9\\times10^{9}$: complete.', '$K=\\frac{K_A}{K_e}=10^{14-4{,}1}=10^{9{,}9}=7{,}9\\times10^{9}$: كلي.'), ['$\\ce{AH}+\\ce{HO-}\\to\\ce{A-}+\\ce{H2O}$'], [[L('Formule', 'Formula', 'الصيغة'), '$K=\\frac{K_A}{K_e}$']])),
        c('k6', q('ch2-q2', 2, s2, L('Concentration $C_A$ ?', 'Concentration $C_A$?', 'التركيز $C_A$؟'), '$1{,}42\\times10^{-2}\\,\\text{mol/L}$', [
          ['$2{,}82\\times10^{-2}\\,\\text{mol/L}$', L('Volumes échangés.', 'Volumes swapped.', 'بدلت بين الحجمين.'), 'equiv'],
          ['$2{,}84\\times10^{-4}\\,\\text{mol/L}$', L('C’est une quantité en mol.', 'That is an amount in mol.', 'هذه كمية بـmol.'), 'calc'],
          ['$1{,}42\\times10^{-3}\\,\\text{mol/L}$', L('Pas de dilution supplémentaire ici.', 'No extra dilution here.', 'لا تخفيف إضافي هنا.'), 'dil']],
          '$C_A=\\frac{2{,}0\\times10^{-2}\\times14{,}2}{20{,}0}=1{,}42\\times10^{-2}\\,\\text{mol/L}$', ['$C_AV_A=C_BV_{BE}$'], [[L('Isoler', 'Isolate', 'العزل'), '$C_A=\\frac{C_BV_{BE}}{V_A}$']])),
        c('k6', q('ch2-q3', 3, s2, L('Masse d’acide dans le comprimé ? L’étiquette dit-elle vrai ?', 'Mass of acid in the tablet? Is the label right?', 'كتلة الحمض في القرص؟ هل الملصق صحيح؟'), L('$500\\,\\text{mg}$ : oui', '$500\\,\\text{mg}$: yes', '$500\\,\\text{mg}$: نعم'), [
          [L('$50\\,\\text{mg}$ : non', '$50\\,\\text{mg}$: no', '$50\\,\\text{mg}$: لا'), L('C’est la masse dans les 20 mL prélevés.', 'That is the mass in the 20 mL sample.', 'هذه الكتلة في 20 mL المأخوذة.'), 'dil'],
          [L('$2{,}5\\,\\text{g}$ : non', '$2{,}5\\,\\text{g}$: no', '$2{,}5\\,\\text{g}$: لا'), L('C’est la masse par litre.', 'That is the mass per litre.', 'هذه الكتلة في اللتر.'), 'dil'],
          [L('$2{,}84\\,\\text{mg}$ : non', '$2{,}84\\,\\text{mg}$: no', '$2{,}84\\,\\text{mg}$: لا'), L('$2{,}84$ est la quantité en mmol.', '$2{,}84$ is the amount in mmol.', '$2{,}84$ هي الكمية بـmmol.'), 'unite']],
          '$m=C_A\\,M\\,V_S=1{,}42\\times10^{-2}\\times176\\times0{,}200=0{,}500\\,\\text{g}$', ['$m=C_A\\,M\\,V_S$'], [[L('Quantité', 'Amount', 'الكمية'), '$1{,}42\\times10^{-2}\\times0{,}200=2{,}84\\times10^{-3}\\,\\text{mol}$']])),
        c('k7', q('ch2-q4', 3, s2, L('Quel pH lit-on à $V_B=7{,}1\\,\\text{mL}$ ?', 'What pH is read at $V_B=7{,}1\\,\\text{mL}$?', 'ما قيمة pH عند $V_B=7{,}1\\,\\text{mL}$؟'), '$4{,}1$', [
          ['$4{,}0$', L('Ce n’est pas la moitié de $\\text{pH}_E$.', 'It is not half of $\\text{pH}_E$.', 'ليست نصف $\\text{pH}_E$.'), 'equiv'],
          ['$7{,}0$', L('Rien n’est neutre à cet endroit.', 'Nothing is neutral there.', 'لا شيء محايد هناك.'), 'equiv'],
          ['$8{,}0$', L('C’est $\\text{pH}_E$, à $14{,}2\\,\\text{mL}$.', 'That is $\\text{pH}_E$, at $14{,}2\\,\\text{mL}$.', 'هذه $\\text{pH}_E$ عند $14{,}2\\,\\text{mL}$.'), 'equiv']],
          L('$7{,}1=\\frac{14{,}2}2$ : $[\\ce{AH}]=[\\ce{A-}]$, donc $\\text{pH}=pK_A=4{,}1$.', '$7{,}1=\\frac{14{,}2}2$: $[\\ce{AH}]=[\\ce{A-}]$, so $\\text{pH}=pK_A=4{,}1$.', '$7{,}1=\\frac{14{,}2}2$: $[\\ce{AH}]=[\\ce{A-}]$ إذن $\\text{pH}=pK_A=4{,}1$.'), [L('Compare $7{,}1$ et $14{,}2$.', 'Compare $7{,}1$ and $14{,}2$.', 'قارن $7{,}1$ و$14{,}2$.')], [[L('Moitié', 'Half', 'النصف'), L('La moitié de l’acide a réagi.', 'Half of the acid has reacted.', 'تفاعل نصف الحمض.')]])),
        c('k5', q('ch2-q5', 3, s2, L('Quel indicateur choisir pour refaire ce dosage sans pH-mètre ?', 'Which indicator would you choose to repeat this titration without a pH meter?', 'أي كاشف نختار لإعادة المعايرة بدون مقياس pH؟'), L('rouge de crésol (7,2 à 8,8)', 'cresol red (7.2 to 8.8)', 'أحمر الكريزول (7,2 إلى 8,8)'), [
          [L('hélianthine (3,1 à 4,4)', 'methyl orange (3.1 to 4.4)', 'الهليانتين (3,1 إلى 4,4)'), L('Il virerait vers la moitié du dosage.', 'It would change around halfway.', 'سينعطف في منتصف المعايرة تقريبا.'), 'equiv'],
          [L('jaune d’alizarine (10,1 à 12,0)', 'alizarin yellow (10.1 to 12.0)', 'أصفر الأليزارين (10,1 إلى 12,0)'), L('Il virerait trop tard.', 'It would change too late.', 'سينعطف متأخرا.'), 'equiv'],
          [L('rouge de méthyle (4,2 à 6,2)', 'methyl red (4.2 to 6.2)', 'أحمر الميثيل (4,2 إلى 6,2)'), L('Sa zone ne contient pas 8,0.', 'Its zone does not contain 8.0.', 'منطقته لا تضم 8,0.'), 'equiv']],
          '$7{,}2\\lt8{,}0\\lt8{,}8$', [L('La zone doit contenir $\\text{pH}_E$.', 'The zone must contain $\\text{pH}_E$.', 'يجب أن تضم المنطقة $\\text{pH}_E$.')], [[L('Donnée', 'Data', 'المعطى'), '$\\text{pH}_E=8{,}0$']]))
      ] }
  ];
})(window.SUITES);
