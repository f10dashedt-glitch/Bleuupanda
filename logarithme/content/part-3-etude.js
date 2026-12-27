/* Logarithme et exponentielle · III. Étudier et démontrer : n9 dérivées de ln(u) et e^u, n10 inégalités (notebook pages 3, 4, 8, 11, 12). */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── n9 · dérivées composées ───────── */
  const s9 = L('Dériver une fonction composée', 'Differentiate a composite function', 'اشتقاق دالة مركبة');
  S.concepts.n9 = {
    sci: L(
R`<div class="su-key"><p><strong>Théorème.</strong> Soit $u$ une fonction dérivable sur un intervalle $I$.</p><ol><li>$e^u$ est dérivable sur $I$ et $\left(e^u\right)'=u'\,e^u$.</li><li>Si $u\gt0$ sur $I$, $\ln(u)$ est dérivable sur $I$ et $\left(\ln u\right)'=\frac{u'}u$.</li><li>Si $u$ ne s’annule pas sur $I$, $\left(\ln|u|\right)'=\frac{u'}u$.</li></ol></div>
<p><strong>D’où viennent-elles ?</strong> De la dérivée d’une composée, $(f\circ u)'=u'\times f'(u)$, avec $\exp'=\exp$ et $\ln'(t)=\frac1t$.</p>
<p><strong>À l’envers.</strong> Une primitive de $u'e^u$ est $e^u$. Une primitive de $\frac{u'}u$ est $\ln|u|$.</p>
<p><strong>Exemple.</strong> $f(x)=e^{x^2}$ : $u=x^2$, $u'=2x$, donc $f'(x)=2x\,e^{x^2}$.</p>
<aside class="su-focus" data-kind="mistake"><p>Le facteur $u'$ est l’oubli le plus fréquent : $(e^{3x})'$ n’est pas $e^{3x}$.</p></aside>`,
R`<div class="su-key"><p><strong>Theorem.</strong> Let $u$ be differentiable on an interval $I$.</p><ol><li>$e^u$ is differentiable on $I$ and $\left(e^u\right)'=u'\,e^u$.</li><li>If $u\gt0$ on $I$, $\ln(u)$ is differentiable on $I$ and $\left(\ln u\right)'=\frac{u'}u$.</li><li>If $u$ is never zero on $I$, $\left(\ln|u|\right)'=\frac{u'}u$.</li></ol></div>
<p><strong>Where do they come from?</strong> From the derivative of a composite, $(f\circ u)'=u'\times f'(u)$, with $\exp'=\exp$ and $\ln'(t)=\frac1t$.</p>
<p><strong>Backwards.</strong> A primitive of $u'e^u$ is $e^u$. A primitive of $\frac{u'}u$ is $\ln|u|$.</p>
<p><strong>Example.</strong> $f(x)=e^{x^2}$: $u=x^2$, $u'=2x$, so $f'(x)=2x\,e^{x^2}$.</p>
<aside class="su-focus" data-kind="mistake"><p>The factor $u'$ is the most common oversight: $(e^{3x})'$ is not $e^{3x}$.</p></aside>`,
R`<div class="su-key"><p><strong>مبرهنة.</strong> لتكن $u$ دالة قابلة للاشتقاق على مجال $I$.</p><ol><li>$e^u$ قابلة للاشتقاق على $I$ و$\left(e^u\right)'=u'\,e^u$.</li><li>إذا كان $u\gt0$ على $I$ فإن $\ln(u)$ قابلة للاشتقاق على $I$ و$\left(\ln u\right)'=\frac{u'}u$.</li><li>إذا كانت $u$ لا تنعدم على $I$ فإن $\left(\ln|u|\right)'=\frac{u'}u$.</li></ol></div>
<p><strong>من أين تأتي؟</strong> من مشتقة دالة مركبة $(f\circ u)'=u'\times f'(u)$ مع $\exp'=\exp$ و$\ln'(t)=\frac1t$.</p>
<p><strong>بالعكس.</strong> دالة أصلية لـ$u'e^u$ هي $e^u$، ودالة أصلية لـ$\frac{u'}u$ هي $\ln|u|$.</p>
<p><strong>مثال.</strong> $f(x)=e^{x^2}$: $u=x^2$ و$u'=2x$ إذن $f'(x)=2x\,e^{x^2}$.</p>
<aside class="su-focus" data-kind="mistake"><p>العامل $u'$ هو أكثر ما ينسى: $(e^{3x})'$ ليست $e^{3x}$.</p></aside>`),
    child: L(
R`<p>Une composée est un cadeau emballé. On dérive l’emballage, puis on multiplie par la dérivée de ce qu’il y a <strong>dedans</strong>.</p><p>Emballage $\exp$ : il ne change pas. Emballage $\ln$ : le contenu passe au dénominateur.</p>`,
R`<p>A composite is a wrapped gift. Differentiate the wrapping, then multiply by the derivative of what is <strong>inside</strong>.</p><p>Wrapping $\exp$: it does not change. Wrapping $\ln$: the content goes to the denominator.</p>`,
R`<p>الدالة المركبة هدية مغلفة. نشتق الغلاف ثم نضرب في مشتقة ما <strong>بداخله</strong>.</p><p>غلاف $\exp$: لا يتغير. غلاف $\ln$: المحتوى ينتقل إلى المقام.</p>`),
    alt: [alt('steps', R`<ol><li>Écris $u=\ldots$</li><li>Écris $u'=\ldots$</li><li>Remplace dans $u'e^u$ ou $\frac{u'}u$.</li><li>Pour un $\ln$, vérifie $u\gt0$.</li></ol>`, R`<ol><li>Write $u=\ldots$</li><li>Write $u'=\ldots$</li><li>Substitute in $u'e^u$ or $\frac{u'}u$.</li><li>For a $\ln$, check $u\gt0$.</li></ol>`, R`<ol><li>اكتب $u=\ldots$</li><li>اكتب $u'=\ldots$</li><li>عوض في $u'e^u$ أو $\frac{u'}u$.</li><li>مع $\ln$ تحقق من $u\gt0$.</li></ol>`)],
    stages: {
      understand: [
        q('n9-u1', 1, s9, L('La dérivée de $x\\mapsto e^{3x}$ est…', 'The derivative of $x\\mapsto e^{3x}$ is…', 'مشتقة $x\\mapsto e^{3x}$ هي…'), '$3e^{3x}$', [
          ['$e^{3x}$', L('Il manque $u\'=3$.', '$u\'=3$ is missing.', 'ينقص $u\'=3$.'), 'compo'],
          ['$3x\\,e^{3x-1}$', L('C’est la règle de $x^n$ : ici la variable est en exposant.', 'That is the rule for $x^n$: here the variable is in the exponent.', 'هذه قاعدة $x^n$: لكن المتغير هنا في الأس.'), 'compo'],
          ['$e^3$', L('On ne dérive pas l’exposant tout seul.', 'You do not differentiate the exponent alone.', 'لا نشتق الأس وحده.'), 'compo']],
          L('$u=3x$, $u\'=3$ : $(e^u)\'=u\'e^u=3e^{3x}$.', '$u=3x$, $u\'=3$: $(e^u)\'=u\'e^u=3e^{3x}$.', '$u=3x$ و$u\'=3$: $(e^u)\'=u\'e^u=3e^{3x}$.')),
        q('n9-u2', 1, s9, L('Si $u\\gt0$ est dérivable, $(\\ln u)\'$ est égal à…', 'If $u\\gt0$ is differentiable, $(\\ln u)\'$ is equal to…', 'إذا كانت $u\\gt0$ قابلة للاشتقاق فإن $(\\ln u)\'$ تساوي…'), '$\\frac{u\'}u$', [
          ['$\\frac1u$', L('Il manque la dérivée de l’intérieur.', 'The derivative of the inside is missing.', 'تنقص مشتقة الداخل.'), 'compo'],
          ['$-\\frac{u\'}{u^2}$', L('C’est la dérivée de $\\frac1u$.', 'That is the derivative of $\\frac1u$.', 'هذه مشتقة $\\frac1u$.'), 'compo'],
          ['$u\'\\ln u$', L('$\\ln$ se transforme en inverse.', '$\\ln$ turns into an inverse.', '$\\ln$ تتحول إلى مقلوب.'), 'compo']],
          L('$(\\ln\\circ u)\'=u\'\\times\\frac1u=\\frac{u\'}u$.', '$(\\ln\\circ u)\'=u\'\\times\\frac1u=\\frac{u\'}u$.', '$(\\ln\\circ u)\'=u\'\\times\\frac1u=\\frac{u\'}u$.')),
        q('n9-u3', 1, s9, L('Que faut-il pour que $\\ln(u)$ soit dérivable sur $I$ ?', 'What is needed for $\\ln(u)$ to be differentiable on $I$?', 'ما الشرط لتكون $\\ln(u)$ قابلة للاشتقاق على $I$؟'), L('$u$ dérivable et $u\\gt0$ sur $I$', '$u$ differentiable and $u\\gt0$ on $I$', '$u$ قابلة للاشتقاق و$u\\gt0$ على $I$'), [
          [L('$u$ dérivable, c’est tout', '$u$ differentiable, nothing more', '$u$ قابلة للاشتقاق فقط'), L('Si $u\\leq0$, $\\ln(u)$ n’existe même pas.', 'If $u\\leq0$, $\\ln(u)$ does not even exist.', 'إذا كان $u\\leq0$ فإن $\\ln(u)$ غير موجودة أصلا.'), 'domaine'],
          [L('$u$ dérivable et $u\'\\gt0$', '$u$ differentiable and $u\'\\gt0$', '$u$ قابلة للاشتقاق و$u\'\\gt0$'), L('C’est le signe de $u$ qui compte, pas celui de $u\'$.', 'The sign of $u$ matters, not that of $u\'$.', 'المهم إشارة $u$ وليس $u\'$.'), 'domaine'],
          [L('$u$ dérivable et $u\\geq0$', '$u$ differentiable and $u\\geq0$', '$u$ قابلة للاشتقاق و$u\\geq0$'), L('$u=0$ donne $\\ln0$.', '$u=0$ gives $\\ln0$.', '$u=0$ تعطي $\\ln0$.'), 'domaine']],
          L('$\\ln$ est dérivable sur $]0,+\\infty[$ : $u$ doit y prendre ses valeurs.', '$\\ln$ is differentiable on $]0,+\\infty[$: $u$ must take its values there.', '$\\ln$ قابلة للاشتقاق على $]0,+\\infty[$: يجب أن تأخذ $u$ قيمها هناك.'))],
      apply: [
        q('n9-a1', 2, s9, L('Dérive $f(x)=\\ln(x^2+1)$ sur $\\mathbb R$.', 'Differentiate $f(x)=\\ln(x^2+1)$ on $\\mathbb R$.', 'اشتق $f(x)=\\ln(x^2+1)$ على $\\mathbb R$.'), '$\\frac{2x}{x^2+1}$', [
          ['$\\frac1{x^2+1}$', L('Il manque $u\'=2x$ au numérateur.', '$u\'=2x$ is missing in the numerator.', 'ينقص $u\'=2x$ في البسط.'), 'compo'],
          ['$2x\\ln(x^2+1)$', L('Le $\\ln$ disparaît en dérivant.', 'The $\\ln$ disappears when differentiating.', '$\\ln$ تختفي عند الاشتقاق.'), 'compo'],
          ['$\\frac{2x}{(x^2+1)^2}$', L('Pas de carré : ce n’est pas la dérivée de $\\frac1u$.', 'No square: this is not the derivative of $\\frac1u$.', 'لا مربع: ليست مشتقة $\\frac1u$.'), 'compo']],
          L('$u=x^2+1\\gt0$ et $u\'=2x$, donc $f\'(x)=\\frac{2x}{x^2+1}$.', '$u=x^2+1\\gt0$ and $u\'=2x$, so $f\'(x)=\\frac{2x}{x^2+1}$.', '$u=x^2+1\\gt0$ و$u\'=2x$ إذن $f\'(x)=\\frac{2x}{x^2+1}$.'),
          [L('Nomme $u$ et calcule $u\'$.', 'Name $u$ and compute $u\'$.', 'سم $u$ واحسب $u\'$.'), L('Utilise $\\frac{u\'}u$.', 'Use $\\frac{u\'}u$.', 'استعمل $\\frac{u\'}u$.')],
          [[L('Identifier', 'Identify', 'التعرف'), L('$u=x^2+1$, toujours positif.', '$u=x^2+1$, always positive.', '$u=x^2+1$ موجب دائما.')], [L('Dériver $u$', 'Differentiate $u$', 'اشتقاق $u$'), L('$u\'=2x$.', '$u\'=2x$.', '$u\'=2x$.')]]),
        q('n9-a2', 2, s9, L('Dérive $f(x)=x\\,e^{-x}$.', 'Differentiate $f(x)=x\\,e^{-x}$.', 'اشتق $f(x)=x\\,e^{-x}$.'), '$(1-x)e^{-x}$', [
          ['$-e^{-x}$', L('C’est un produit : il faut $u\'v+uv\'$.', 'It is a product: use $u\'v+uv\'$.', 'إنه جداء: يجب $u\'v+uv\'$.'), 'compo'],
          ['$(1+x)e^{-x}$', L('$(e^{-x})\'=-e^{-x}$ : le signe a disparu.', '$(e^{-x})\'=-e^{-x}$: the sign was lost.', '$(e^{-x})\'=-e^{-x}$: ضاعت الإشارة.'), 'signe'],
          ['$e^{-x}$', L('Tu as dérivé $x$ seulement.', 'You differentiated only $x$.', 'اشتققت $x$ فقط.'), 'calc']],
          L('$1\\times e^{-x}+x\\times(-e^{-x})=(1-x)e^{-x}$.', '$1\\times e^{-x}+x\\times(-e^{-x})=(1-x)e^{-x}$.', '$1\\times e^{-x}+x\\times(-e^{-x})=(1-x)e^{-x}$.'),
          [L('Dérivée d’un produit.', 'Derivative of a product.', 'مشتقة جداء.'), L('Attention au signe de $(e^{-x})\'$.', 'Mind the sign of $(e^{-x})\'$.', 'انتبه إلى إشارة $(e^{-x})\'$.')],
          [[L('Deux facteurs', 'Two factors', 'العاملان'), L('$x$ a pour dérivée $1$, et $e^{-x}$ a pour dérivée $-e^{-x}$.', '$x$ has derivative $1$, and $e^{-x}$ has derivative $-e^{-x}$.', 'مشتقة $x$ هي $1$ ومشتقة $e^{-x}$ هي $-e^{-x}$.')], [L('Factoriser', 'Factorise', 'التعميل'), L('Mets $e^{-x}$ en facteur.', 'Factor out $e^{-x}$.', 'عمل بـ$e^{-x}$.')]])],
      mastery: [
        q('n9-m1', 3, s9, L('Quelle est la primitive $F$ de $x\\mapsto\\frac{2x}{x^2+3}$ sur $\\mathbb R$ qui s’annule en $0$ ?', 'Which primitive $F$ of $x\\mapsto\\frac{2x}{x^2+3}$ on $\\mathbb R$ is zero at $0$?', 'ما الدالة الأصلية $F$ لـ$x\\mapsto\\frac{2x}{x^2+3}$ على $\\mathbb R$ التي تنعدم في $0$؟'), '$\\ln(x^2+3)-\\ln3$', [
          ['$\\ln(x^2+3)$', L('En $0$ elle vaut $\\ln3$, pas $0$.', 'At $0$ it equals $\\ln3$, not $0$.', 'في $0$ تساوي $\\ln3$ وليس $0$.'), 'defln'],
          ['$\\ln(x^2+3)+\\ln3$', L('En $0$ elle vaut $2\\ln3$.', 'At $0$ it equals $2\\ln3$.', 'في $0$ تساوي $2\\ln3$.'), 'signe'],
          ['$-\\frac1{x^2+3}$', L('C’est la forme $\\frac{u\'}{u^2}$, pas $\\frac{u\'}u$.', 'That is for $\\frac{u\'}{u^2}$, not $\\frac{u\'}u$.', 'هذا للشكل $\\frac{u\'}{u^2}$ وليس $\\frac{u\'}u$.'), 'compo']],
          L('Forme $\\frac{u\'}u$ avec $u=x^2+3\\gt0$ : $F=\\ln(x^2+3)+c$, et $F(0)=0$ donne $c=-\\ln3$ : $\\ln(x^2+3)-\\ln3$.', 'Form $\\frac{u\'}u$ with $u=x^2+3\\gt0$: $F=\\ln(x^2+3)+c$, and $F(0)=0$ gives $c=-\\ln3$: $\\ln(x^2+3)-\\ln3$.', 'الشكل $\\frac{u\'}u$ مع $u=x^2+3\\gt0$: $F=\\ln(x^2+3)+c$ و$F(0)=0$ تعطي $c=-\\ln3$: $\\ln(x^2+3)-\\ln3$.'),
          [L('Reconnais $\\frac{u\'}u$.', 'Recognise $\\frac{u\'}u$.', 'تعرف على $\\frac{u\'}u$.')], [[L('Primitive', 'Primitive', 'الدالة الأصلية'), L('$\\ln(u)+c$ avec $u=x^2+3$.', '$\\ln(u)+c$ with $u=x^2+3$.', '$\\ln(u)+c$ مع $u=x^2+3$.')], [L('Constante', 'Constant', 'الثابتة'), L('Remplace $x$ par $0$.', 'Replace $x$ by $0$.', 'عوض $x$ بـ$0$.')]]),
        q('n9-m2', 3, s9, L('Sur $]1,+\\infty[$, dérive $f(x)=\\ln\\left(\\frac{x-1}{x+1}\\right)$.', 'On $]1,+\\infty[$, differentiate $f(x)=\\ln\\left(\\frac{x-1}{x+1}\\right)$.', 'على $]1,+\\infty[$ اشتق $f(x)=\\ln\\left(\\frac{x-1}{x+1}\\right)$.'), '$\\frac2{x^2-1}$', [
          ['$\\frac{x+1}{x-1}$', L('C’est $\\frac1u$ sans le facteur $u\'$.', 'This is $\\frac1u$ without the factor $u\'$.', 'هذا $\\frac1u$ بدون العامل $u\'$.'), 'compo'],
          ['$\\frac{2x}{x^2-1}$', L('Les deux fractions se retranchent, elles ne s’ajoutent pas.', 'The two fractions are subtracted, not added.', 'الكسران يطرحان ولا يجمعان.'), 'signe'],
          ['$0$', L('$\\frac1{x-1}$ et $\\frac1{x+1}$ sont différents.', '$\\frac1{x-1}$ and $\\frac1{x+1}$ are different.', '$\\frac1{x-1}$ و$\\frac1{x+1}$ مختلفان.'), 'calc']],
          L('$f(x)=\\ln(x-1)-\\ln(x+1)$, donc $f\'(x)=\\frac1{x-1}-\\frac1{x+1}=\\frac2{x^2-1}$.', '$f(x)=\\ln(x-1)-\\ln(x+1)$, so $f\'(x)=\\frac1{x-1}-\\frac1{x+1}=\\frac2{x^2-1}$.', '$f(x)=\\ln(x-1)-\\ln(x+1)$ إذن $f\'(x)=\\frac1{x-1}-\\frac1{x+1}=\\frac2{x^2-1}$.'),
          [L('Sur $]1,+\\infty[$, sépare d’abord le quotient.', 'On $]1,+\\infty[$, split the quotient first.', 'على $]1,+\\infty[$ افصل الخارج أولا.')], [[L('Séparer', 'Split', 'الفصل'), L('$\\ln(x-1)-\\ln(x+1)$, les deux existent.', '$\\ln(x-1)-\\ln(x+1)$, both exist.', '$\\ln(x-1)-\\ln(x+1)$ وكلاهما موجود.')], [L('Dériver et réunir', 'Differentiate and combine', 'الاشتقاق والجمع'), L('Même dénominateur $(x-1)(x+1)$.', 'Common denominator $(x-1)(x+1)$.', 'المقام الموحد $(x-1)(x+1)$.')]])]
    }
  };
  review('n9', [
    ['theorem', '$(e^u)\'$', '$u\'e^u$'], ['theorem', '$(\\ln u)\'$', L('$\\frac{u\'}u$, si $u\\gt0$', '$\\frac{u\'}u$, if $u\\gt0$', '$\\frac{u\'}u$ إذا كان $u\\gt0$')],
    ['pattern', L('Une primitive de $\\frac{u\'}u$', 'A primitive of $\\frac{u\'}u$', 'دالة أصلية لـ$\\frac{u\'}u$'), L('$\\ln|u|$, si $u$ ne s’annule pas.', '$\\ln|u|$, if $u$ is never zero.', '$\\ln|u|$ إذا كانت $u$ لا تنعدم.')]], [
    ['relation', L('Écris les dérivées de $e^u$ et de $\\ln u$ avec la condition.', 'Write the derivatives of $e^u$ and $\\ln u$ with the condition.', 'اكتب مشتقتي $e^u$ و$\\ln u$ مع الشرط.'), '$(e^u)\'=u\'e^u,\\quad(\\ln u)\'=\\frac{u\'}u\\ (u\\gt0)$'],
    ['reasoning', L('D’où vient le facteur $u\'$ ?', 'Where does the factor $u\'$ come from?', 'من أين يأتي العامل $u\'$؟'), L('De la dérivée d’une composée : $(f\\circ u)\'=u\'\\times f\'(u)$.', 'From the derivative of a composite: $(f\\circ u)\'=u\'\\times f\'(u)$.', 'من مشتقة دالة مركبة: $(f\\circ u)\'=u\'\\times f\'(u)$.')],
    ['reasoning', L('Comment dériver simplement $\\ln$ d’un quotient ?', 'What is the easy way to differentiate the $\\ln$ of a quotient?', 'ما الطريقة السهلة لاشتقاق $\\ln$ لخارج؟'), L('Si les deux termes sont positifs, on sépare en deux $\\ln$ puis on dérive.', 'If both terms are positive, split into two $\\ln$, then differentiate.', 'إذا كان الحدان موجبين نفصل إلى $\\ln$ اثنتين ثم نشتق.')]]);

  /* ───────── n10 · inégalités ───────── */
  const s10 = L('Démontrer et utiliser une inégalité', 'Prove and use an inequality', 'البرهنة على متفاوتة واستعمالها');
  S.concepts.n10 = {
    sci: L(
R`<p>Deux méthodes reviennent toujours.</p>
<div class="su-key"><p><strong>Méthode 1 · Étudier la différence.</strong> Pour montrer $f(x)\geq h(x)$, on pose $g=f-h$, on dresse son tableau, et on montre que son <strong>minimum</strong> est positif ou nul.</p></div>
${S.fig('tangente', 'La droite $y=1+x$ touche la courbe en un seul point.')}
<p><strong>Exemple.</strong> $e^x\geq1+x$ sur $\mathbb R$ : $g(x)=e^x-x-1$, $g'(x)=e^x-1$, négative avant $0$, positive après. Le minimum est $g(0)=0$, donc $g(x)\geq0$, avec égalité seulement en $0$.</p>
<div class="su-key"><p><strong>Méthode 2 · Accroissements finis.</strong> Si $f$ est continue sur $[a,b]$ et dérivable sur $]a,b[$, il existe $c\in\,]a,b[$ tel que $f(b)-f(a)=f'(c)(b-a)$. On encadre ensuite $f'(c)$.</p></div>
<p><strong>Exemple.</strong> Avec $f=\ln$ sur $[x,x+1]$, $x\gt0$ : $\ln\left(1+\frac1x\right)=\frac1c$ avec $x\lt c\lt x+1$, donc $\frac1{x+1}\leq\ln\left(1+\frac1x\right)\leq\frac1x$.</p>
<aside class="su-focus" data-kind="mistake"><p>Quelques valeurs calculées ne démontrent rien. Et passer à l’inverse change le sens entre nombres positifs.</p></aside>`,
R`<p>Two methods always come back.</p>
<div class="su-key"><p><strong>Method 1 · Study the difference.</strong> To show $f(x)\geq h(x)$, let $g=f-h$, draw its table, and show that its <strong>minimum</strong> is positive or zero.</p></div>
${S.fig('tangente', 'The line $y=1+x$ touches the curve at only one point.')}
<p><strong>Example.</strong> $e^x\geq1+x$ on $\mathbb R$: $g(x)=e^x-x-1$, $g'(x)=e^x-1$, negative before $0$, positive after. The minimum is $g(0)=0$, so $g(x)\geq0$, with equality only at $0$.</p>
<div class="su-key"><p><strong>Method 2 · Mean value theorem.</strong> If $f$ is continuous on $[a,b]$ and differentiable on $]a,b[$, there is $c\in\,]a,b[$ with $f(b)-f(a)=f'(c)(b-a)$. Then find bounds for $f'(c)$.</p></div>
<p><strong>Example.</strong> With $f=\ln$ on $[x,x+1]$, $x\gt0$: $\ln\left(1+\frac1x\right)=\frac1c$ with $x\lt c\lt x+1$, so $\frac1{x+1}\leq\ln\left(1+\frac1x\right)\leq\frac1x$.</p>
<aside class="su-focus" data-kind="mistake"><p>A few computed values prove nothing. And taking inverses reverses the direction between positive numbers.</p></aside>`,
R`<p>طريقتان تتكرران دائما.</p>
<div class="su-key"><p><strong>الطريقة 1 · دراسة الفرق.</strong> لإثبات $f(x)\geq h(x)$ نضع $g=f-h$ وننجز جدول تغيراتها ونبين أن <strong>قيمتها الدنيا</strong> موجبة أو منعدمة.</p></div>
${S.fig('tangente', 'المستقيم $y=1+x$ يلمس المنحنى في نقطة واحدة.')}
<p><strong>مثال.</strong> $e^x\geq1+x$ على $\mathbb R$: $g(x)=e^x-x-1$ و$g'(x)=e^x-1$ سالبة قبل $0$ وموجبة بعده. القيمة الدنيا $g(0)=0$ إذن $g(x)\geq0$ والتساوي فقط في $0$.</p>
<div class="su-key"><p><strong>الطريقة 2 · التزايدات المنتهية.</strong> إذا كانت $f$ متصلة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$ فإنه يوجد $c\in\,]a,b[$ بحيث $f(b)-f(a)=f'(c)(b-a)$. ثم نؤطر $f'(c)$.</p></div>
<p><strong>مثال.</strong> مع $f=\ln$ على $[x,x+1]$ و$x\gt0$: $\ln\left(1+\frac1x\right)=\frac1c$ حيث $x\lt c\lt x+1$ إذن $\frac1{x+1}\leq\ln\left(1+\frac1x\right)\leq\frac1x$.</p>
<aside class="su-focus" data-kind="mistake"><p>حساب بعض القيم لا يبرهن شيئا. والمرور إلى المقلوب يغير المنحى بين الأعداد الموجبة.</p></aside>`),
    child: L(
R`<p>Pour prouver qu’un vallon ne descend jamais sous la mer, il suffit de trouver son <strong>point le plus bas</strong>. S’il est au niveau $0$, tout le reste est au-dessus.</p><p>Le vallon, c’est la différence $g$. Le point le plus bas se lit dans le tableau.</p>`,
R`<p>To prove that a valley never goes below the sea, just find its <strong>lowest point</strong>. If it is at level $0$, everything else is above.</p><p>The valley is the difference $g$. You read the lowest point in the table.</p>`,
R`<p>لإثبات أن واديا لا ينزل أبدا تحت البحر يكفي إيجاد <strong>أخفض نقطة</strong> فيه. إذا كانت في المستوى $0$ فكل الباقي فوقها.</p><p>الوادي هو الفرق $g$، وأخفض نقطة تقرأ في الجدول.</p>`),
    alt: [alt('steps', R`<p>Rédaction par les accroissements finis :</p><ol><li>Choisis $f$ et l’intervalle $[a,b]$.</li><li>Vérifie : continue sur $[a,b]$, dérivable sur $]a,b[$.</li><li>Écris l’existence de $c$.</li><li>Encadre $c$, puis $f'(c)$.</li><li>Remplace et conclus.</li></ol>`, R`<p>Write-up with the mean value theorem:</p><ol><li>Choose $f$ and the interval $[a,b]$.</li><li>Check: continuous on $[a,b]$, differentiable on $]a,b[$.</li><li>State that $c$ exists.</li><li>Find bounds for $c$, then for $f'(c)$.</li><li>Substitute and conclude.</li></ol>`, R`<p>التحرير بالتزايدات المنتهية:</p><ol><li>اختر $f$ والمجال $[a,b]$.</li><li>تحقق: متصلة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$.</li><li>اكتب وجود $c$.</li><li>أطر $c$ ثم $f'(c)$.</li><li>عوض واستنتج.</li></ol>`)],
    stages: {
      understand: [
        q('n10-u1', 1, s10, L('Pour démontrer $e^x\\geq1+x$ pour tout réel $x$, on peut…', 'To prove $e^x\\geq1+x$ for every real $x$, we can…', 'للبرهنة على $e^x\\geq1+x$ لكل عدد حقيقي $x$ يمكن…'), L('chercher le minimum de $e^x-x-1$', 'find the minimum of $e^x-x-1$', 'البحث عن القيمة الدنيا لـ$e^x-x-1$'), [
          [L('vérifier pour plusieurs valeurs de $x$', 'check several values of $x$', 'التحقق من عدة قيم لـ$x$'), L('Des exemples ne prouvent pas « pour tout $x$ ».', 'Examples do not prove “for every $x$”.', 'الأمثلة لا تبرهن «لكل $x$».'), 'ineg'],
          [L('comparer seulement les limites en $+\\infty$', 'compare only the limits at $+\\infty$', 'مقارنة النهايتين عند $+\\infty$ فقط'), L('Cela ne dit rien pour les autres $x$.', 'That says nothing for the other $x$.', 'هذا لا يخبرنا بشيء عن باقي قيم $x$.'), 'ineg'],
          [L('dériver les deux membres et comparer les dérivées', 'differentiate both sides and compare the derivatives', 'اشتقاق الطرفين ومقارنة المشتقتين'), L('Des dérivées comparables ne donnent pas des fonctions comparables.', 'Comparable derivatives do not give comparable functions.', 'مقارنة المشتقات لا تعطي مقارنة الدوال.'), 'ineg']],
          L('On étudie la différence : son minimum est $0$, donc elle est positive.', 'Study the difference: its minimum is $0$, so it is positive.', 'ندرس الفرق: قيمته الدنيا $0$ إذن هو موجب.')),
        q('n10-u2', 1, s10, L('Pour quels $x$ a-t-on $e^x=1+x$ ?', 'For which $x$ is $e^x=1+x$?', 'من أجل أي $x$ لدينا $e^x=1+x$؟'), L('Seulement $x=0$', 'Only $x=0$', 'فقط $x=0$'), [
          [L('Aucun', 'None', 'لا يوجد'), L('En $0$ : $e^0=1=1+0$.', 'At $0$: $e^0=1=1+0$.', 'في $0$: $e^0=1=1+0$.'), 'calc'],
          [L('Tous les réels', 'Every real number', 'كل الأعداد الحقيقية'), L('En $1$ : $e\\neq2$.', 'At $1$: $e\\neq2$.', 'في $1$: $e\\neq2$.'), 'calc'],
          [L('Seulement $x=1$', 'Only $x=1$', 'فقط $x=1$'), L('$e^1\\approx2{,}72$ et $1+1=2$.', '$e^1\\approx2.72$ and $1+1=2$.', '$e^1\\approx2{,}72$ و$1+1=2$.'), 'calc']],
          L('$g(x)=e^x-x-1$ a un minimum nul, atteint seulement en $0$.', '$g(x)=e^x-x-1$ has minimum zero, reached only at $0$.', '$g(x)=e^x-x-1$ لها قيمة دنيا منعدمة تبلغها فقط في $0$.')),
        q('n10-u3', 1, s10, L('Le théorème des accroissements finis appliqué à $\\ln$ sur $[x,x+1]$ ($x\\gt0$) donne un $c$ tel que…', 'The mean value theorem for $\\ln$ on $[x,x+1]$ ($x\\gt0$) gives a $c$ with…', 'مبرهنة التزايدات المنتهية مطبقة على $\\ln$ في $[x,x+1]$ ($x\\gt0$) تعطي $c$ بحيث…'), '$\\ln(x+1)-\\ln x=\\frac1c$', [
          ['$\\ln(x+1)-\\ln x=c$', L('On remplace par $f\'(c)$, pas par $c$.', 'We use $f\'(c)$, not $c$.', 'نعوض بـ$f\'(c)$ وليس بـ$c$.'), 'ineg'],
          ['$\\ln(x+1)-\\ln x=\\ln c$', L('Il faut la <strong>dérivée</strong> de $\\ln$ en $c$.', 'We need the <strong>derivative</strong> of $\\ln$ at $c$.', 'يجب <strong>مشتقة</strong> $\\ln$ في $c$.'), 'ineg'],
          ['$\\ln(x+1)-\\ln x=\\frac1x$', L('$c$ est entre $x$ et $x+1$, il n’est pas égal à $x$.', '$c$ is between $x$ and $x+1$, it is not $x$.', '$c$ بين $x$ و$x+1$ وليس مساويا لـ$x$.'), 'ineg']],
          L('$f(b)-f(a)=f\'(c)(b-a)$ avec $f\'(c)=\\frac1c$ et $b-a=1$ : $\\ln(x+1)-\\ln x=\\frac1c$.', '$f(b)-f(a)=f\'(c)(b-a)$ with $f\'(c)=\\frac1c$ and $b-a=1$: $\\ln(x+1)-\\ln x=\\frac1c$.', '$f(b)-f(a)=f\'(c)(b-a)$ مع $f\'(c)=\\frac1c$ و$b-a=1$: $\\ln(x+1)-\\ln x=\\frac1c$.'))],
      apply: [
        q('n10-a1', 2, s10, L('Pour montrer $\\ln x\\leq x-1$, on étudie $h(x)=\\ln x-x+1$ sur $]0,+\\infty[$. Quel est son maximum ?', 'To show $\\ln x\\leq x-1$, study $h(x)=\\ln x-x+1$ on $]0,+\\infty[$. What is its maximum?', 'لإثبات $\\ln x\\leq x-1$ ندرس $h(x)=\\ln x-x+1$ على $]0,+\\infty[$. ما قيمتها القصوى؟'), '$0$', [
          ['$1$', L('$1$ est l’abscisse du maximum.', '$1$ is where the maximum is.', '$1$ هو أفصول القيمة القصوى.'), 'etude'],
          ['$2-e$', L('C’est $h(e)$ ; $h\'$ ne s’annule pas en $e$.', 'That is $h(e)$; $h\'$ is not zero at $e$.', 'هذا $h(e)$؛ و$h\'$ لا تنعدم في $e$.'), 'calc'],
          ['$+\\infty$', L('$x$ l’emporte sur $\\ln x$ : $h\\to-\\infty$ en $+\\infty$.', '$x$ beats $\\ln x$: $h\\to-\\infty$ at $+\\infty$.', '$x$ يتغلب على $\\ln x$: $h\\to-\\infty$ عند $+\\infty$.'), 'croiss']],
          L('$h\'(x)=\\frac{1-x}x$ : $h$ croît puis décroît. Le maximum est $h(1)=0$, donc $\\ln x\\leq x-1$.', '$h\'(x)=\\frac{1-x}x$: $h$ increases then decreases. The maximum is $h(1)=0$, so $\\ln x\\leq x-1$.', '$h\'(x)=\\frac{1-x}x$: $h$ تتزايد ثم تتناقص. القيمة القصوى هي $h(1)=0$ إذن $\\ln x\\leq x-1$.'),
          [L('Dérive $h$ et réduis au même dénominateur.', 'Differentiate $h$ and use one denominator.', 'اشتق $h$ ووحد المقام.'), L('Où la dérivée change-t-elle de signe ?', 'Where does the derivative change sign?', 'أين تغير المشتقة إشارتها؟')],
          [[L('Dérivée', 'Derivative', 'المشتقة'), L('$h\'(x)=\\frac1x-1=\\frac{1-x}x$.', '$h\'(x)=\\frac1x-1=\\frac{1-x}x$.', '$h\'(x)=\\frac1x-1=\\frac{1-x}x$.')], [L('Valeur', 'Value', 'القيمة'), L('Calcule l’image au point où $h\'$ s’annule.', 'Compute the value where $h\'$ is zero.', 'احسب الصورة حيث تنعدم $h\'$.')]]),
        q('n10-a2', 2, s10, L('Si $0\\lt x\\lt c\\lt x+1$, alors…', 'If $0\\lt x\\lt c\\lt x+1$, then…', 'إذا كان $0\\lt x\\lt c\\lt x+1$ فإن…'), '$\\frac1{x+1}\\lt\\frac1c\\lt\\frac1x$', [
          ['$\\frac1x\\lt\\frac1c\\lt\\frac1{x+1}$', L('L’inverse renverse l’ordre des nombres positifs.', 'Taking inverses reverses the order of positive numbers.', 'المقلوب يعكس ترتيب الأعداد الموجبة.'), 'signe'],
          ['$\\frac1c\\lt\\frac1{x+1}\\lt\\frac1x$', L('$c\\lt x+1$ donne $\\frac1c\\gt\\frac1{x+1}$.', '$c\\lt x+1$ gives $\\frac1c\\gt\\frac1{x+1}$.', '$c\\lt x+1$ تعطي $\\frac1c\\gt\\frac1{x+1}$.'), 'signe'],
          ['$\\frac1{x+1}\\lt\\frac1x\\lt\\frac1c$', L('$c\\gt x$ donne $\\frac1c\\lt\\frac1x$.', '$c\\gt x$ gives $\\frac1c\\lt\\frac1x$.', '$c\\gt x$ تعطي $\\frac1c\\lt\\frac1x$.'), 'signe']],
          L('$t\\mapsto\\frac1t$ décroît sur $]0,+\\infty[$ : $\\frac1{x+1}\\lt\\frac1c\\lt\\frac1x$.', '$t\\mapsto\\frac1t$ decreases on $]0,+\\infty[$: $\\frac1{x+1}\\lt\\frac1c\\lt\\frac1x$.', '$t\\mapsto\\frac1t$ تناقصية على $]0,+\\infty[$: $\\frac1{x+1}\\lt\\frac1c\\lt\\frac1x$.'),
          [L('La fonction inverse est décroissante sur les positifs.', 'The inverse function decreases on positive numbers.', 'دالة المقلوب تناقصية على الأعداد الموجبة.'), L('Teste avec $x=1$ et $c=1{,}5$.', 'Test with $x=1$ and $c=1.5$.', 'جرب مع $x=1$ و$c=1{,}5$.')],
          [[L('Sens', 'Direction', 'المنحى'), L('Le plus grand nombre a le plus petit inverse.', 'The largest number has the smallest inverse.', 'أكبر عدد له أصغر مقلوب.')], [L('Ordonner', 'Order', 'الترتيب'), L('Range les inverses de $x$, $c$ et $x+1$.', 'Order the inverses of $x$, $c$ and $x+1$.', 'رتب مقلوبات $x$ و$c$ و$x+1$.')]])],
      mastery: [
        q('n10-m1', 3, s10, L('On sait que $\\frac1{x+1}\\leq\\ln\\left(1+\\frac1x\\right)\\leq\\frac1x$ pour $x\\gt0$. Déduis-en $\\displaystyle\\lim_{x\\to+\\infty}x\\ln\\left(1+\\frac1x\\right)$.', 'We know $\\frac1{x+1}\\leq\\ln\\left(1+\\frac1x\\right)\\leq\\frac1x$ for $x\\gt0$. Deduce $\\displaystyle\\lim_{x\\to+\\infty}x\\ln\\left(1+\\frac1x\\right)$.', 'نعلم أن $\\frac1{x+1}\\leq\\ln\\left(1+\\frac1x\\right)\\leq\\frac1x$ من أجل $x\\gt0$. استنتج $\\displaystyle\\lim_{x\\to+\\infty}x\\ln\\left(1+\\frac1x\\right)$.'), '$1$', [
          ['$0$', L('Le $\\ln$ tend vers $0$, mais il est multiplié par $x$.', 'The $\\ln$ tends to $0$, but it is multiplied by $x$.', '$\\ln$ تؤول إلى $0$ لكنها مضروبة في $x$.'), 'limite'],
          ['$+\\infty$', L('Forme $\\infty\\times0$ : utilise l’encadrement.', 'Form $\\infty\\times0$: use the bounds.', 'شكل $\\infty\\times0$: استعمل التأطير.'), 'limite'],
          ['$e$', L('$e$ est la limite de $\\left(1+\\frac1x\\right)^x$, l’exponentielle de cette quantité.', '$e$ is the limit of $\\left(1+\\frac1x\\right)^x$, the exponential of this quantity.', '$e$ هي نهاية $\\left(1+\\frac1x\\right)^x$ أي أسية هذه الكمية.'), 'recip']],
          L('On multiplie par $x\\gt0$ : $\\frac x{x+1}\\leq x\\ln\\left(1+\\frac1x\\right)\\leq1$, et $\\frac x{x+1}\\to1$. Par les gendarmes, la limite est $1$.', 'Multiply by $x\\gt0$: $\\frac x{x+1}\\leq x\\ln\\left(1+\\frac1x\\right)\\leq1$, and $\\frac x{x+1}\\to1$. By the squeeze theorem, the limit is $1$.', 'نضرب في $x\\gt0$: $\\frac x{x+1}\\leq x\\ln\\left(1+\\frac1x\\right)\\leq1$ و$\\frac x{x+1}\\to1$. حسب مصاديق التقارب النهاية هي $1$.'),
          [L('Multiplie tout l’encadrement par $x$.', 'Multiply the whole chain by $x$.', 'اضرب التأطير كله في $x$.')], [[L('Encadrer', 'Bounds', 'التأطير'), L('$x\\gt0$ garde le sens des inégalités.', '$x\\gt0$ keeps the direction of the inequalities.', '$x\\gt0$ يحافظ على منحى المتفاوتات.')], [L('Gendarmes', 'Squeeze', 'المصاديق'), L('Calcule la limite des deux bornes.', 'Compute the limit of both bounds.', 'احسب نهاية الطرفين.')]]),
        q('n10-m2', 3, s10, L('On sait que $e^t\\geq1+t$ pour tout réel $t$. Que peut-on en déduire pour $x\\lt1$ ?', 'We know $e^t\\geq1+t$ for every real $t$. What follows for $x\\lt1$?', 'نعلم أن $e^t\\geq1+t$ لكل عدد حقيقي $t$. ماذا نستنتج من أجل $x\\lt1$؟'), '$e^x\\leq\\frac1{1-x}$', [
          ['$e^x\\geq\\frac1{1-x}$', L('Passer à l’inverse renverse l’inégalité.', 'Taking inverses reverses the inequality.', 'المرور إلى المقلوب يعكس المتفاوتة.'), 'signe'],
          ['$e^x\\leq1-x$', L('Faux en $x=\\frac12$ : $e^{0{,}5}\\approx1{,}65$.', 'False at $x=\\frac12$: $e^{0.5}\\approx1.65$.', 'خطأ عند $x=\\frac12$: $e^{0{,}5}\\approx1{,}65$.'), 'calc'],
          ['$e^x\\leq\\frac1{1+x}$', L('On prend $t=-x$, donc $1+t=1-x$.', 'Take $t=-x$, so $1+t=1-x$.', 'نأخذ $t=-x$ إذن $1+t=1-x$.'), 'signe']],
          L('Avec $t=-x$ : $e^{-x}\\geq1-x\\gt0$. On prend l’inverse : $e^x\\leq\\frac1{1-x}$.', 'With $t=-x$: $e^{-x}\\geq1-x\\gt0$. Take the inverse: $e^x\\leq\\frac1{1-x}$.', 'مع $t=-x$: $e^{-x}\\geq1-x\\gt0$. نأخذ المقلوب: $e^x\\leq\\frac1{1-x}$.'),
          [L('Choisis bien $t$ pour faire apparaître $1-x$.', 'Choose $t$ so that $1-x$ appears.', 'اختر $t$ المناسب لإظهار $1-x$.')], [[L('Remplacer', 'Substitute', 'التعويض'), L('$t=-x$ donne $e^{-x}\\geq1-x$.', '$t=-x$ gives $e^{-x}\\geq1-x$.', '$t=-x$ تعطي $e^{-x}\\geq1-x$.')], [L('Inverser', 'Invert', 'المقلوب'), L('Les deux membres sont positifs car $x\\lt1$.', 'Both sides are positive because $x\\lt1$.', 'الطرفان موجبان لأن $x\\lt1$.')]])]
    }
  };
  review('n10', [
    ['pattern', L('Démontrer $f\\geq h$', 'Proving $f\\geq h$', 'إثبات $f\\geq h$'), L('Étudier $g=f-h$ et montrer que son minimum est $\\geq0$.', 'Study $g=f-h$ and show that its minimum is $\\geq0$.', 'دراسة $g=f-h$ وإثبات أن قيمتها الدنيا $\\geq0$.')],
    ['theorem', L('Accroissements finis', 'Mean value theorem', 'التزايدات المنتهية'), L('$f$ continue sur $[a,b]$, dérivable sur $]a,b[$ : il existe $c\\in\\,]a,b[$ avec $f(b)-f(a)=f\'(c)(b-a)$.', '$f$ continuous on $[a,b]$, differentiable on $]a,b[$: there is $c\\in\\,]a,b[$ with $f(b)-f(a)=f\'(c)(b-a)$.', '$f$ متصلة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$: يوجد $c\\in\\,]a,b[$ بحيث $f(b)-f(a)=f\'(c)(b-a)$.')],
    ['property', L('Deux inégalités à retenir', 'Two inequalities to remember', 'متفاوتتان للحفظ'), '$e^x\\geq1+x,\\qquad\\ln x\\leq x-1\\ (x\\gt0)$']], [
    ['reasoning', L('Démontre $e^x\\geq1+x$.', 'Prove $e^x\\geq1+x$.', 'برهن على $e^x\\geq1+x$.'), L('$g(x)=e^x-x-1$, $g\'(x)=e^x-1$ : minimum $g(0)=0$, donc $g\\geq0$.', '$g(x)=e^x-x-1$, $g\'(x)=e^x-1$: minimum $g(0)=0$, so $g\\geq0$.', '$g(x)=e^x-x-1$ و$g\'(x)=e^x-1$: القيمة الدنيا $g(0)=0$ إذن $g\\geq0$.')],
    ['relation', L('Encadre $\\ln\\left(1+\\frac1x\\right)$ pour $x\\gt0$.', 'Give bounds for $\\ln\\left(1+\\frac1x\\right)$, $x\\gt0$.', 'أطر $\\ln\\left(1+\\frac1x\\right)$ من أجل $x\\gt0$.'), '$\\frac1{x+1}\\leq\\ln\\left(1+\\frac1x\\right)\\leq\\frac1x$'],
    ['definition', L('Quelles hypothèses écrire avant les accroissements finis ?', 'Which assumptions must you write before the mean value theorem?', 'ما الفرضيات التي يجب كتابتها قبل التزايدات المنتهية؟'), L('Continue sur $[a,b]$ et dérivable sur $]a,b[$.', 'Continuous on $[a,b]$ and differentiable on $]a,b[$.', 'متصلة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$.')]]);
})(window.SUITES);
