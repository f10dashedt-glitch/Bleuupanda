/* État d'équilibre · integrated challenge, a BleuPanda exercise (not an official examination, not in the booklet). Values recomputed in tools/math.js. */
(function (S) {
  const { L, q } = S.kit, c = (concept, x) => Object.assign(x, { concept }), s = L('Étudier un acide par conductimétrie', 'Study an acid by conductimetry', 'دراسة حمض بقياس الموصلية');
  S.challenges = [
    { id: 'ch1', requires: ['e1', 'e2', 'e3'], title: L('Grand défi · L’acide benzoïque, un conservateur', 'Grand challenge · Benzoic acid, a preservative', 'التحدي الكبير · حمض البنزويك، مادة حافظة'),
      intro: L('<p>Une solution d’acide benzoïque $\\ce{C6H5COOH}$, $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$, a une conductivité $\\sigma=29{,}2\\,\\text{mS/m}$ à 25 °C. Données : $\\lambda_{\\ce{H3O+}}=35{,}0$ et $\\lambda_{\\ce{C6H5COO-}}=3{,}24\\ \\text{mS·m}^2\\text{/mol}$. Travaille sur ta feuille, puis réponds.</p>', '<p>A solution of benzoic acid $\\ce{C6H5COOH}$, $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$, has a conductivity $\\sigma=29{,}2\\,\\text{mS/m}$ at 25 °C. Data: $\\lambda_{\\ce{H3O+}}=35{,}0$ and $\\lambda_{\\ce{C6H5COO-}}=3{,}24\\ \\text{mS·m}^2\\text{/mol}$. Work on your sheet, then answer.</p>', '<p>محلول حمض البنزويك $\\ce{C6H5COOH}$ تركيزه $C=1{,}0\\times10^{-2}\\,\\text{mol/L}$ وموصليته $\\sigma=29{,}2\\,\\text{mS/m}$ عند 25 °C. المعطيات: $\\lambda_{\\ce{H3O+}}=35{,}0$ و$\\lambda_{\\ce{C6H5COO-}}=3{,}24\\ \\text{mS·m}^2\\text{/mol}$. اشتغل على ورقتك ثم أجب.</p>'),
      questions: [
        c('e1', q('ch1-q1', 2, s, L('Quotient de la réaction de l’acide avec l’eau ?', 'Quotient of the reaction of the acid with water?', 'خارج تفاعل الحمض مع الماء؟'), '$\\frac{[\\ce{C6H5COO-}][\\ce{H3O+}]}{[\\ce{C6H5COOH}]}$', [
          ['$\\frac{[\\ce{C6H5COO-}][\\ce{H3O+}]}{[\\ce{C6H5COOH}][\\ce{H2O}]}$', L('L’eau est le solvant.', 'Water is the solvent.', 'الماء هو المذيب.'), 'phase'],
          ['$\\frac{[\\ce{C6H5COOH}]}{[\\ce{C6H5COO-}][\\ce{H3O+}]}$', L('Rapport inversé.', 'Inverted ratio.', 'الخارج مقلوب.'), 'sens'],
          ['$[\\ce{C6H5COO-}][\\ce{H3O+}]$', L('Le réactif dissous manque en bas.', 'The dissolved reactant is missing below.', 'ينقص المتفاعل المذاب في المقام.'), 'phase']],
          '$\\ce{C6H5COOH}+\\ce{H2O}\\rightleftharpoons\\ce{C6H5COO-}+\\ce{H3O+}$', [L('Écris d’abord l’équation.', 'Write the equation first.', 'اكتب المعادلة أولا.')], [[L('Solvant', 'Solvent', 'المذيب'), L('Quelle espèce vaut 1 ?', 'Which species counts as 1?', 'أي نوع يعوض بـ1؟')]])),
        c('e3', q('ch1-q2', 2, s, L('$[\\ce{H3O+}]$ à l’équilibre ?', '$[\\ce{H3O+}]$ at equilibrium?', '$[\\ce{H3O+}]$ عند التوازن؟'), '$7{,}6\\times10^{-4}\\,\\text{mol/L}$', [
          ['$0{,}76\\,\\text{mol/L}$', L('Le calcul donne des $\\text{mol/m}^3$.', 'The calculation gives $\\text{mol/m}^3$.', 'الحساب يعطي $\\text{mol/m}^3$.'), 'unite'],
          ['$8{,}3\\times10^{-4}\\,\\text{mol/L}$', L('L’ion benzoate conduit aussi.', 'The benzoate ion conducts too.', 'أيون البنزوات يوصل أيضا.'), 'cond'],
          ['$1{,}0\\times10^{-2}\\,\\text{mol/L}$', L('Ce serait une réaction totale.', 'That would be a complete reaction.', 'هذا في حالة تفاعل كلي.'), 'equil']],
          '$[\\ce{H3O+}]=\\frac{29{,}2}{35{,}0+3{,}24}=0{,}76\\,\\text{mol/m}^3=7{,}6\\times10^{-4}\\,\\text{mol/L}$', [L('$[\\ce{C6H5COO-}]=[\\ce{H3O+}]$.', '$[\\ce{C6H5COO-}]=[\\ce{H3O+}]$.', '$[\\ce{C6H5COO-}]=[\\ce{H3O+}]$.')], [[L('Factoriser', 'Factor', 'التعميل'), '$\\sigma=(\\lambda_1+\\lambda_2)[\\ce{H3O+}]$']])),
        c('e3', q('ch1-q3', 3, s, L('Taux d’avancement $\\tau$ ?', 'Advancement ratio $\\tau$?', 'نسبة التقدم $\\tau$؟'), '$7{,}6\\,\\%$', [
          ['$0{,}76\\,\\%$', L('Divise par $C=1{,}0\\times10^{-2}$.', 'Divide by $C=1{,}0\\times10^{-2}$.', 'اقسم على $C=1{,}0\\times10^{-2}$.'), 'calc'],
          ['$76\\,\\%$', L('Une puissance de 10 en trop.', 'One power of ten too many.', 'قوة 10 زائدة.'), 'calc'],
          ['$92\\,\\%$', L('C’est la part d’acide restante.', 'That is the acid left.', 'هذه نسبة الحمض الباقي.'), 'equil']],
          '$\\tau=\\frac{7{,}6\\times10^{-4}}{1{,}0\\times10^{-2}}=7{,}6\\,\\%$', ['$\\tau=\\frac{[\\ce{H3O+}]}{C}$'], [[L('Unités', 'Units', 'الوحدات'), L('Les deux concentrations en mol/L.', 'Both concentrations in mol/L.', 'التركيزان بـmol/L.')]])),
        c('e2', q('ch1-q4', 3, s, L('Constante d’équilibre $K$ ?', 'Equilibrium constant $K$?', 'ثابتة التوازن $K$؟'), '$6{,}3\\times10^{-5}$', [
          ['$5{,}8\\times10^{-7}$', L('Le dénominateur $C(1-\\tau)$ manque.', 'The denominator $C(1-\\tau)$ is missing.', 'ينقص المقام $C(1-\\tau)$.'), 'calc'],
          ['$8{,}2\\times10^{-4}$', L('$\\tau$ doit être au carré.', '$\\tau$ must be squared.', 'يجب تربيع $\\tau$.'), 'calc'],
          ['$1{,}6\\times10^{4}$', L('Rapport inversé.', 'Inverted ratio.', 'الخارج مقلوب.'), 'sens']],
          '$K=\\frac{C\\tau^2}{1-\\tau}=\\frac{1{,}0\\times10^{-2}\\times0{,}0764^2}{0{,}924}=6{,}3\\times10^{-5}$', ['$K=\\frac{C\\,\\tau^2}{1-\\tau}$'], [[L('Calcul', 'Calculation', 'الحساب'), '$0{,}0764^2=5{,}8\\times10^{-3}$']])),
        c('e2', q('ch1-q5', 3, s, L('On dilue 10 fois. À l’équilibre…', 'The solution is diluted 10 times. At equilibrium…', 'نخفف المحلول 10 مرات. عند التوازن…'), L('$K$ est la même et $\\tau\\approx22\\,\\%$', '$K$ is the same and $\\tau\\approx22\\,\\%$', '$K$ نفسها و$\\tau\\approx22\\,\\%$'), [
          [L('$K$ est divisée par 10, $\\tau$ est le même', '$K$ is divided by 10, $\\tau$ is the same', '$K$ تقسم على 10 و$\\tau$ نفسها'), L('C’est l’inverse : $K$ est constante.', 'The reverse: $K$ is constant.', 'العكس: $K$ ثابتة.'), 'kconst'],
          [L('$K$ est la même et $\\tau\\approx76\\,\\%$', '$K$ is the same and $\\tau\\approx76\\,\\%$', '$K$ نفسها و$\\tau\\approx76\\,\\%$'), L('$\\tau$ n’est pas inversement proportionnel à $C$.', '$\\tau$ is not inversely proportional to $C$.', '$\\tau$ لا تتناسب عكسيا مع $C$.'), 'kconst'],
          [L('$K$ et $\\tau$ sont multipliés par 10', '$K$ and $\\tau$ are multiplied by 10', '$K$ و$\\tau$ تضربان في 10'), L('$K$ ne dépend que de la température.', '$K$ depends only on temperature.', '$K$ لا تتعلق إلا بدرجة الحرارة.'), 'kconst']],
          L('$1{,}0\\times10^{-3}\\,\\tau^2+6{,}3\\times10^{-5}\\,\\tau-6{,}3\\times10^{-5}=0$ donne $\\tau\\approx0{,}22$. La valeur de $K$ est la même et $\\tau\\approx22\\,\\%$.', '$1{,}0\\times10^{-3}\\,\\tau^2+6{,}3\\times10^{-5}\\,\\tau-6{,}3\\times10^{-5}=0$ gives $\\tau\\approx0{,}22$. $K$ is the same and $\\tau\\approx22\\,\\%$.', '$1{,}0\\times10^{-3}\\,\\tau^2+6{,}3\\times10^{-5}\\,\\tau-6{,}3\\times10^{-5}=0$ تعطي $\\tau\\approx0{,}22$. إذن $K$ نفسها و$\\tau\\approx22\\,\\%$.'), [L('Garde $K$, change $C$, résous en $\\tau$.', 'Keep $K$, change $C$, solve for $\\tau$.', 'احتفظ بـ$K$ وغير $C$ وحل بالنسبة لـ$\\tau$.')], [[L('Équation', 'Equation', 'المعادلة'), '$C\\tau^2+K\\tau-K=0$']]))
      ] }
  ];
})(window.SUITES);
