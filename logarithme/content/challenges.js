/* Logarithme et exponentielle · integrated challenges. Both are BleuPanda exercises (not official examinations, not in the notebook).
   Every value is recomputed in logarithme/tools/math.js. */
(function (S) {
  const { R, L, q } = S.kit, c = (concept, x) => Object.assign(x, { concept });
  const s = L('Étude complète d’une fonction', 'Complete study of a function', 'دراسة كاملة لدالة');
  S.challenges = [
    { id: 'ch1', requires: ['n1', 'n3', 'n4', 'n7', 'n9'], title: L('Défi 1 · Étudier $\\frac{1+\\ln x}x$', 'Challenge 1 · Studying $\\frac{1+\\ln x}x$', 'التحدي 1 · دراسة $\\frac{1+\\ln x}x$'),
      intro: L(R`<p>Soit $f(x)=\frac{1+\ln x}x$ sur $]0,+\infty[$. Mène l’étude complète sur ta feuille : limites, dérivée, tableau, puis les questions.</p>`, R`<p>Let $f(x)=\frac{1+\ln x}x$ on $]0,+\infty[$. Do the full study on your sheet: limits, derivative, table, then the questions.</p>`, R`<p>لتكن $f(x)=\frac{1+\ln x}x$ على $]0,+\infty[$. أنجز الدراسة الكاملة على ورقتك: النهايات، المشتقة، الجدول ثم الأسئلة.</p>`),
      questions: [
        c('n4', q('ch1-q1', 2, s, '$\\displaystyle\\lim_{x\\to0^+}f(x)$', '$-\\infty$', [
          ['$+\\infty$', L('$1+\\ln x$ est négatif près de $0$.', '$1+\\ln x$ is negative near $0$.', '$1+\\ln x$ سالب قرب $0$.'), 'signe'],
          ['$0$', L('C’est $x\\ln x$ qui tend vers $0$ ; ici on <strong>divise</strong> par $x$.', 'It is $x\\ln x$ that tends to $0$; here we <strong>divide</strong> by $x$.', '$x\\ln x$ هي التي تؤول إلى $0$؛ هنا <strong>نقسم</strong> على $x$.'), 'croiss'],
          ['$1$', L('Aucune limite usuelle ne donne $1$ ici.', 'No standard limit gives $1$ here.', 'لا نهاية اعتيادية تعطي $1$ هنا.'), 'limite']],
          L('Numérateur $\\to-\\infty$, et $\\frac1x\\to+\\infty$ : la limite est $-\\infty$.', 'Numerator $\\to-\\infty$, and $\\frac1x\\to+\\infty$: the limit is $-\\infty$.', 'البسط $\\to-\\infty$ و$\\frac1x\\to+\\infty$: النهاية $-\\infty$.'),
          [L('Écris $f(x)=(1+\\ln x)\\times\\frac1x$.', 'Write $f(x)=(1+\\ln x)\\times\\frac1x$.', 'اكتب $f(x)=(1+\\ln x)\\times\\frac1x$.')], [[L('Chaque facteur', 'Each factor', 'كل عامل'), L('Donne la limite de chaque facteur en $0^+$.', 'Give the limit of each factor at $0^+$.', 'أعط نهاية كل عامل عند $0^+$.')]])),
        c('n9', q('ch1-q2', 2, s, '$f\'(x)$', '$-\\frac{\\ln x}{x^2}$', [
          ['$\\frac1{x^2}$', L('Tu as oublié le second terme de la dérivée d’un quotient.', 'You forgot the second term of the quotient rule.', 'نسيت الحد الثاني في مشتقة الخارج.'), 'calc'],
          ['$\\frac{2+\\ln x}{x^2}$', L('$u\'v-uv\'$ : c’est une soustraction.', '$u\'v-uv\'$: it is a subtraction.', '$u\'v-uv\'$: إنه طرح.'), 'signe'],
          ['$\\frac1x$', L('On ne dérive pas le numérateur seul.', 'You do not differentiate the numerator alone.', 'لا نشتق البسط وحده.'), 'compo']],
          L('$f\'(x)=\\frac{\\frac1x\\times x-(1+\\ln x)}{x^2}=-\\frac{\\ln x}{x^2}$.', '$f\'(x)=\\frac{\\frac1x\\times x-(1+\\ln x)}{x^2}=-\\frac{\\ln x}{x^2}$.', '$f\'(x)=\\frac{\\frac1x\\times x-(1+\\ln x)}{x^2}=-\\frac{\\ln x}{x^2}$.'),
          [L('Dérivée d’un quotient.', 'Derivative of a quotient.', 'مشتقة خارج.')], [[L('Termes', 'Terms', 'الحدود'), L('$u=1+\\ln x$, $v=x$.', '$u=1+\\ln x$, $v=x$.', '$u=1+\\ln x$ و$v=x$.')]])),
        c('n3', q('ch1-q3', 2, s, L('Le maximum de $f$ est…', 'The maximum of $f$ is…', 'القيمة القصوى لـ$f$ هي…'), L('$1$, en $x=1$', '$1$, at $x=1$', '$1$ عند $x=1$'), [
          [L('$\\frac2e$, en $x=e$', '$\\frac2e$, at $x=e$', '$\\frac2e$ عند $x=e$'), L('$f\'(e)=-\\frac1{e^2}\\neq0$.', '$f\'(e)=-\\frac1{e^2}\\neq0$.', '$f\'(e)=-\\frac1{e^2}\\neq0$.'), 'calc'],
          [L('$0$, en $x=1$', '$0$, at $x=1$', '$0$ عند $x=1$'), L('C’est $f\'(1)$ qui vaut $0$.', 'It is $f\'(1)$ that equals $0$.', '$f\'(1)$ هي التي تساوي $0$.'), 'etude'],
          [L('Il n’y en a pas', 'There is none', 'لا توجد'), L('$f\'$ passe de $+$ à $-$.', '$f\'$ goes from $+$ to $-$.', '$f\'$ تمر من $+$ إلى $-$.'), 'etude']],
          L('$f\'$ a le signe de $-\\ln x$ : $+$ avant $1$, $-$ après. $f(1)=\\frac{1+0}1$ : le maximum vaut $1$, en $x=1$.', '$f\'$ has the sign of $-\\ln x$: $+$ before $1$, $-$ after. $f(1)=\\frac{1+0}1$: the maximum is $1$, at $x=1$.', '$f\'$ لها إشارة $-\\ln x$: $+$ قبل $1$ و$-$ بعده. $f(1)=\\frac{1+0}1$: القيمة القصوى $1$ عند $x=1$.'),
          [L('Où $\\ln x$ change-t-il de signe ?', 'Where does $\\ln x$ change sign?', 'أين تغير $\\ln x$ إشارتها؟')], [[L('Tableau', 'Table', 'الجدول'), L('Étudie le signe de $-\\ln x$, puis calcule l’image.', 'Study the sign of $-\\ln x$, then compute the value.', 'ادرس إشارة $-\\ln x$ ثم احسب الصورة.')]])),
        c('n7', q('ch1-q4', 2, s, L('Résous $f(x)=0$.', 'Solve $f(x)=0$.', 'حل $f(x)=0$.'), '$x=\\frac1e$', [
          ['$x=e$', L('$\\ln e=1$, et $1+1\\neq0$.', '$\\ln e=1$, and $1+1\\neq0$.', '$\\ln e=1$ و$1+1\\neq0$.'), 'signe'],
          ['$x=1$', L('$f(1)=1$.', '$f(1)=1$.', '$f(1)=1$.'), 'defln'],
          ['$x=-1$', L('Hors du domaine.', 'Outside the domain.', 'خارج المجال.'), 'domaine']],
          L('$1+\\ln x=0\\iff\\ln x=-1\\iff x=e^{-1}$, soit $x=\\frac1e$.', '$1+\\ln x=0\\iff\\ln x=-1\\iff x=e^{-1}$, that is $x=\\frac1e$.', '$1+\\ln x=0\\iff\\ln x=-1\\iff x=e^{-1}$ أي $x=\\frac1e$.'),
          [L('Un quotient est nul quand son numérateur est nul.', 'A quotient is zero when its numerator is zero.', 'ينعدم الخارج عندما ينعدم بسطه.')], [[L('Équation', 'Equation', 'المعادلة'), L('$\\ln x=-1$, puis applique $\\exp$.', '$\\ln x=-1$, then apply $\\exp$.', '$\\ln x=-1$ ثم طبق $\\exp$.')]])),
        c('n3', q('ch1-q5', 3, s, L('Pour quels réels $m$ l’équation $f(x)=m$ a-t-elle exactement deux solutions ?', 'For which real $m$ does $f(x)=m$ have exactly two solutions?', 'من أجل أي أعداد $m$ يكون للمعادلة $f(x)=m$ حلان بالضبط؟'), '$0\\lt m\\lt1$', [
          ['$m\\lt1$', L('Pour $m\\leq0$, la branche de droite ne rencontre pas $y=m$ : elle reste au-dessus de $0$.', 'For $m\\leq0$, the right branch does not meet $y=m$: it stays above $0$.', 'من أجل $m\\leq0$ الفرع الأيمن لا يقطع $y=m$: يبقى فوق $0$.'), 'etude'],
          ['$m\\gt1$', L('$1$ est le maximum : au-dessus, aucune solution.', '$1$ is the maximum: above it, no solution.', '$1$ هي القيمة القصوى: فوقها لا حل.'), 'etude'],
          ['$0\\leq m\\leq1$', L('Pour $m=0$ et $m=1$ il n’y a qu’une solution.', 'For $m=0$ and $m=1$ there is only one solution.', 'من أجل $m=0$ و$m=1$ يوجد حل واحد فقط.'), 'etude']],
          L('À gauche $f$ croît de $-\\infty$ à $1$ ; à droite elle décroît de $1$ à $0$ (exclu). Les deux branches donnent une solution quand $0\\lt m\\lt1$.', 'On the left $f$ increases from $-\\infty$ to $1$; on the right it decreases from $1$ to $0$ (excluded). Both branches give a solution when $0\\lt m\\lt1$.', 'يسارا تتزايد $f$ من $-\\infty$ إلى $1$؛ ويمينا تتناقص من $1$ إلى $0$ (مستثنى). يعطي الفرعان حلين عندما $0\\lt m\\lt1$.'),
          [L('Lis le tableau comme deux branches séparées.', 'Read the table as two separate branches.', 'اقرأ الجدول كفرعين منفصلين.')], [[L('Limite à droite', 'Limit on the right', 'النهاية يمينا'), L('$\\frac{1+\\ln x}x\\to0$ en restant positif.', '$\\frac{1+\\ln x}x\\to0$ while staying positive.', '$\\frac{1+\\ln x}x\\to0$ مع البقاء موجبة.')]]))] },
    { id: 'ch2', requires: ['n6', 'n8', 'n9', 'n10'], title: L('Défi 2 · Étudier $(x-1)e^x+1$', 'Challenge 2 · Studying $(x-1)e^x+1$', 'التحدي 2 · دراسة $(x-1)e^x+1$'),
      intro: L(R`<p>Soit $g(x)=(x-1)e^x+1$ sur $\mathbb R$. Cherche ses limites, ses variations et son signe, puis utilise le résultat.</p>`, R`<p>Let $g(x)=(x-1)e^x+1$ on $\mathbb R$. Find its limits, variations and sign, then use the result.</p>`, R`<p>لتكن $g(x)=(x-1)e^x+1$ على $\mathbb R$. ابحث عن نهاياتها وتغيراتها وإشارتها ثم استعمل النتيجة.</p>`),
      questions: [
        c('n8', q('ch2-q1', 2, s, '$\\displaystyle\\lim_{x\\to-\\infty}g(x)$', '$1$', [
          ['$-\\infty$', L('$e^x$ l’emporte sur $x$ : $(x-1)e^x\\to0$.', '$e^x$ beats $x$: $(x-1)e^x\\to0$.', '$e^x$ تتغلب على $x$: $(x-1)e^x\\to0$.'), 'croiss'],
          ['$0$', L('Il reste la constante.', 'The constant remains.', 'تبقى الثابتة.'), 'calc'],
          ['$+\\infty$', L('C’est la limite de l’autre côté.', 'That is the limit on the other side.', 'هذه نهاية الجهة الأخرى.'), 'limite']],
          L('$(x-1)e^x=xe^x-e^x\\to0-0$ : la limite est $1$.', '$(x-1)e^x=xe^x-e^x\\to0-0$: the limit is $1$.', '$(x-1)e^x=xe^x-e^x\\to0-0$: النهاية هي $1$.'),
          [L('Développe avant de prendre la limite.', 'Expand before taking the limit.', 'انشر قبل حساب النهاية.')], [[L('Limites usuelles', 'Standard limits', 'النهايات الاعتيادية'), L('Que deviennent $xe^x$ et $e^x$ en $-\\infty$ ?', 'What do $xe^x$ and $e^x$ become at $-\\infty$?', 'ماذا تصبح $xe^x$ و$e^x$ عند $-\\infty$؟')]])),
        c('n9', q('ch2-q2', 2, s, '$g\'(x)$', '$x\\,e^x$', [
          ['$e^x$', L('Tu as dérivé $x-1$ seulement.', 'You differentiated only $x-1$.', 'اشتققت $x-1$ فقط.'), 'compo'],
          ['$(x-1)e^x$', L('Il manque la dérivée du premier facteur.', 'The derivative of the first factor is missing.', 'تنقص مشتقة العامل الأول.'), 'compo'],
          ['$x\\,e^x+1$', L('La dérivée d’une constante est nulle.', 'The derivative of a constant is zero.', 'مشتقة ثابتة منعدمة.'), 'calc']],
          L('$1\\times e^x+(x-1)e^x=x\\,e^x$.', '$1\\times e^x+(x-1)e^x=x\\,e^x$.', '$1\\times e^x+(x-1)e^x=x\\,e^x$.'),
          [L('Dérivée d’un produit, puis factorise.', 'Product rule, then factorise.', 'مشتقة جداء ثم التعميل.')], [[L('Produit', 'Product', 'الجداء'), L('$u\'v+uv\'$ avec $u=x-1$, $v=e^x$.', '$u\'v+uv\'$ with $u=x-1$, $v=e^x$.', '$u\'v+uv\'$ مع $u=x-1$ و$v=e^x$.')]])),
        c('n10', q('ch2-q3', 2, s, L('Le signe de $g$ sur $\\mathbb R$ est…', 'The sign of $g$ on $\\mathbb R$ is…', 'إشارة $g$ على $\\mathbb R$ هي…'), L('positif, nul seulement en $0$', 'positive, zero only at $0$', 'موجبة وتنعدم فقط في $0$'), [
          [L('négatif puis positif', 'negative then positive', 'سالبة ثم موجبة'), L('C’est le signe de $g\'$.', 'That is the sign of $g\'$.', 'هذه إشارة $g\'$.'), 'etude'],
          [L('strictement positif partout', 'strictly positive everywhere', 'موجبة قطعا دائما'), L('$g(0)=-1+1=0$.', '$g(0)=-1+1=0$.', '$g(0)=-1+1=0$.'), 'calc'],
          [L('négatif, nul en $1$', 'negative, zero at $1$', 'سالبة وتنعدم في $1$'), L('$g(1)=1$.', '$g(1)=1$.', '$g(1)=1$.'), 'calc']],
          L('$g\'$ a le signe de $x$ : le minimum est $g(0)=0$. Donc $g$ est positif, nul seulement en $0$.', '$g\'$ has the sign of $x$: the minimum is $g(0)=0$. So $g$ is positive, zero only at $0$.', '$g\'$ لها إشارة $x$: القيمة الدنيا $g(0)=0$. إذن $g$ موجبة وتنعدم فقط في $0$.'),
          [L('Cherche le minimum de $g$.', 'Find the minimum of $g$.', 'ابحث عن القيمة الدنيا لـ$g$.')], [[L('Variations', 'Variations', 'التغيرات'), L('$e^x\\gt0$ : quel est le signe de $g\'$ ?', '$e^x\\gt0$: what is the sign of $g\'$?', '$e^x\\gt0$: ما إشارة $g\'$؟')]])),
        c('n6', q('ch2-q4', 3, s, L('En divisant $g(x)\\geq0$ par $e^x$, on obtient…', 'Dividing $g(x)\\geq0$ by $e^x$ gives…', 'بقسمة $g(x)\\geq0$ على $e^x$ نحصل على…'), '$e^{-x}\\geq1-x$', [
          ['$e^{-x}\\leq1-x$', L('$e^x\\gt0$ : diviser garde le sens.', '$e^x\\gt0$: dividing keeps the direction.', '$e^x\\gt0$: القسمة تحافظ على المنحى.'), 'signe'],
          ['$e^{x}\\geq1-x$', L('$\\frac1{e^x}=e^{-x}$.', '$\\frac1{e^x}=e^{-x}$.', '$\\frac1{e^x}=e^{-x}$.'), 'expop'],
          ['$e^{-x}\\geq x-1$', L('$x-1$ change de signe en passant de l’autre côté.', '$x-1$ changes sign when it moves to the other side.', '$x-1$ تتغير إشارته عند النقل إلى الطرف الآخر.'), 'signe']],
          L('$(x-1)+e^{-x}\\geq0$, donc $e^{-x}\\geq1-x$ : on retrouve $e^t\\geq1+t$ avec $t=-x$.', '$(x-1)+e^{-x}\\geq0$, so $e^{-x}\\geq1-x$: this is $e^t\\geq1+t$ with $t=-x$.', '$(x-1)+e^{-x}\\geq0$ إذن $e^{-x}\\geq1-x$: وهي $e^t\\geq1+t$ مع $t=-x$.'),
          [L('Que devient $1$ divisé par $e^x$ ?', 'What does $1$ divided by $e^x$ become?', 'ماذا يصبح $1$ مقسوما على $e^x$؟')], [[L('Diviser', 'Divide', 'القسمة'), L('Divise chaque terme, puis isole $e^{-x}$.', 'Divide each term, then isolate $e^{-x}$.', 'اقسم كل حد ثم اعزل $e^{-x}$.')]])),
        c('n8', q('ch2-q5', 3, s, L('Combien l’équation $g(x)=\\frac12$ a-t-elle de solutions ?', 'How many solutions does $g(x)=\\frac12$ have?', 'كم حلا للمعادلة $g(x)=\\frac12$؟'), L('Deux', 'Two', 'اثنان'), [
          [L('Une', 'One', 'واحد'), L('Compte aussi la branche de gauche, qui descend de $1$ à $0$.', 'Count the left branch too: it goes down from $1$ to $0$.', 'احسب أيضا الفرع الأيسر الذي ينزل من $1$ إلى $0$.'), 'etude'],
          [L('Aucune', 'None', 'صفر'), L('$\\frac12$ est au-dessus du minimum.', '$\\frac12$ is above the minimum.', '$\\frac12$ فوق القيمة الدنيا.'), 'etude'],
          [L('Trois', 'Three', 'ثلاثة'), L('Il n’y a que deux branches monotones.', 'There are only two monotonic branches.', 'يوجد فرعان رتيبان فقط.'), 'etude']],
          L('$g$ décroît de $1$ à $0$ sur $]-\\infty,0]$, puis croît de $0$ à $+\\infty$ : $\\frac12$ est atteint une fois sur chaque branche.', '$g$ decreases from $1$ to $0$ on $]-\\infty,0]$, then increases from $0$ to $+\\infty$: $\\frac12$ is reached once on each branch.', '$g$ تتناقص من $1$ إلى $0$ على $]-\\infty,0]$ ثم تتزايد من $0$ إلى $+\\infty$: القيمة $\\frac12$ تبلغ مرة في كل فرع.'),
          [L('Utilise le tableau avec la limite en $-\\infty$.', 'Use the table with the limit at $-\\infty$.', 'استعمل الجدول مع النهاية عند $-\\infty$.')], [[L('Branches', 'Branches', 'الفروع'), L('Compare $\\frac12$ aux valeurs extrêmes de chaque branche.', 'Compare $\\frac12$ with the end values of each branch.', 'قارن $\\frac12$ مع قيم طرفي كل فرع.')]]))] }
  ];
})(window.SUITES);
