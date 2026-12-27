/* Logarithme et exponentielle · II. La fonction exponentielle : n5 réciproque, n6 propriétés, n7 équations, n8 limites et courbe (notebook pages 6 to 10). */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── n5 · réciproque de ln ───────── */
  const s5 = L('Passer de $\\ln$ à $\\exp$ et inversement', 'Go from $\\ln$ to $\\exp$ and back', 'الانتقال من $\\ln$ إلى $\\exp$ والعكس');
  S.concepts.n5 = {
    sci: L(
R`<p>$\ln$ est continue et strictement croissante sur $]0,+\infty[$. C’est donc une bijection de $]0,+\infty[$ vers $\ln(]0,+\infty[)=\mathbb R$ : elle a une fonction réciproque.</p>
<div class="su-def"><p><strong>Définition.</strong> La fonction <strong>exponentielle</strong>, $x\mapsto e^x$, est la réciproque de $\ln$. Elle est définie sur $\mathbb R$ : $$y=e^x\iff\ln y=x\qquad(x\in\mathbb R,\ y\gt0).$$</p></div>
${S.fig('miroir', 'Les deux courbes sont symétriques par rapport à la droite $y=x$.')}
<div class="su-key"><ul><li>$e^x\gt0$ pour tout $x\in\mathbb R$ ;</li><li>$\ln(e^x)=x$ pour tout $x\in\mathbb R$ ;</li><li>$e^{\ln x}=x$ pour tout $x\gt0$ ;</li><li>$e^0=1$ et $e^1=e$.</li></ul></div>
<p><strong>Dérivée.</strong> On dérive $\ln(e^x)=x$ : $\frac{(e^x)'}{e^x}=1$, donc $(e^x)'=e^x\gt0$. L’exponentielle est strictement croissante.</p>
<aside class="su-focus" data-kind="cond"><p>$\ln(e^x)=x$ marche partout ; $e^{\ln x}=x$ demande $x\gt0$.</p></aside>`,
R`<p>$\ln$ is continuous and strictly increasing on $]0,+\infty[$. So it is a bijection from $]0,+\infty[$ to $\ln(]0,+\infty[)=\mathbb R$: it has an inverse function.</p>
<div class="su-def"><p><strong>Definition.</strong> The <strong>exponential</strong> function, $x\mapsto e^x$, is the inverse of $\ln$. It is defined on $\mathbb R$: $$y=e^x\iff\ln y=x\qquad(x\in\mathbb R,\ y\gt0).$$</p></div>
${S.fig('miroir', 'The two curves are symmetric about the line $y=x$.')}
<div class="su-key"><ul><li>$e^x\gt0$ for every $x\in\mathbb R$;</li><li>$\ln(e^x)=x$ for every $x\in\mathbb R$;</li><li>$e^{\ln x}=x$ for every $x\gt0$;</li><li>$e^0=1$ and $e^1=e$.</li></ul></div>
<p><strong>Derivative.</strong> Differentiate $\ln(e^x)=x$: $\frac{(e^x)'}{e^x}=1$, so $(e^x)'=e^x\gt0$. The exponential is strictly increasing.</p>
<aside class="su-focus" data-kind="cond"><p>$\ln(e^x)=x$ works everywhere; $e^{\ln x}=x$ needs $x\gt0$.</p></aside>`,
R`<p>$\ln$ متصلة وتزايدية قطعا على $]0,+\infty[$. إذن هي تقابل من $]0,+\infty[$ نحو $\ln(]0,+\infty[)=\mathbb R$: لها دالة عكسية.</p>
<div class="su-def"><p><strong>تعريف.</strong> الدالة <strong>الأسية</strong> $x\mapsto e^x$ هي الدالة العكسية لـ$\ln$، وهي معرفة على $\mathbb R$: $$y=e^x\iff\ln y=x\qquad(x\in\mathbb R,\ y\gt0).$$</p></div>
${S.fig('miroir', 'المنحنيان متماثلان بالنسبة للمستقيم $y=x$.')}
<div class="su-key"><ul><li>$e^x\gt0$ لكل $x\in\mathbb R$؛</li><li>$\ln(e^x)=x$ لكل $x\in\mathbb R$؛</li><li>$e^{\ln x}=x$ لكل $x\gt0$؛</li><li>$e^0=1$ و$e^1=e$.</li></ul></div>
<p><strong>المشتقة.</strong> نشتق $\ln(e^x)=x$: $\frac{(e^x)'}{e^x}=1$ إذن $(e^x)'=e^x\gt0$. الدالة الأسية تزايدية قطعا.</p>
<aside class="su-focus" data-kind="cond"><p>$\ln(e^x)=x$ صالحة دائما؛ أما $e^{\ln x}=x$ فتتطلب $x\gt0$.</p></aside>`),
    child: L(
R`<p>$\ln$ ferme une porte, $\exp$ l’ouvre. Tu fais l’une puis l’autre : tu reviens au point de départ.</p><p>$\ln$ ne reçoit que des nombres positifs. Donc $\exp$ ne <strong>rend</strong> que des nombres positifs.</p>`,
R`<p>$\ln$ closes a door, $\exp$ opens it. Do one then the other: you are back where you started.</p><p>$\ln$ only accepts positive numbers. So $\exp$ only <strong>gives back</strong> positive numbers.</p>`,
R`<p>$\ln$ تغلق بابا و$\exp$ تفتحه. طبق الأولى ثم الثانية: تعود إلى نقطة البداية.</p><p>$\ln$ لا تستقبل إلا أعدادا موجبة. إذن $\exp$ لا <strong>تعيد</strong> إلا أعدادا موجبة.</p>`),
    alt: [alt('example', R`<p>$\ln1=0$ se lit à l’envers : $e^0=1$. $\ln e=1$ donne $e^1=e$. $\ln\frac12=-\ln2$ donne $e^{-\ln2}=\frac12$.</p>`, R`<p>Read $\ln1=0$ backwards: $e^0=1$. $\ln e=1$ gives $e^1=e$. $\ln\frac12=-\ln2$ gives $e^{-\ln2}=\frac12$.</p>`, R`<p>نقرأ $\ln1=0$ بالعكس: $e^0=1$. و$\ln e=1$ تعطي $e^1=e$. و$\ln\frac12=-\ln2$ تعطي $e^{-\ln2}=\frac12$.</p>`)],
    stages: {
      understand: [
        q('n5-u1', 1, s5, L('$y=e^x$ équivaut à…', '$y=e^x$ is equivalent to…', '$y=e^x$ تكافئ…'), L('$x=\\ln y$ et $y\\gt0$', '$x=\\ln y$ and $y\\gt0$', '$x=\\ln y$ و$y\\gt0$'), [
          ['$y=\\ln x$', L('Tu as gardé les rôles : la réciproque échange $x$ et $y$.', 'You kept the roles: the inverse swaps $x$ and $y$.', 'احتفظت بالأدوار: الدالة العكسية تبادل $x$ و$y$.'), 'recip'],
          ['$x=e^y$', L('Cela revient à $y=\\ln x$.', 'That means $y=\\ln x$.', 'هذا يعني $y=\\ln x$.'), 'recip'],
          ['$x=\\frac1{\\ln y}$', L('Réciproque ne veut pas dire inverse $\\frac1{\\cdot}$.', 'Inverse function does not mean $\\frac1{\\cdot}$.', 'الدالة العكسية لا تعني المقلوب $\\frac1{\\cdot}$.'), 'recip']],
          L('On applique $\\ln$ des deux côtés : $x=\\ln y$, possible car $y\\gt0$.', 'Apply $\\ln$ on both sides: $x=\\ln y$, possible because $y\\gt0$.', 'نطبق $\\ln$ على الطرفين: $x=\\ln y$ وهذا ممكن لأن $y\\gt0$.')),
        q('n5-u2', 1, s5, L('Quel est le signe de $e^x$ ?', 'What is the sign of $e^x$?', 'ما إشارة $e^x$؟'), L('Strictement positif pour tout réel $x$', 'Strictly positive for every real $x$', 'موجب قطعا لكل عدد حقيقي $x$'), [
          [L('Le signe de $x$', 'The sign of $x$', 'إشارة $x$'), L('$e^{-1}=\\frac1e\\gt0$ alors que $-1\\lt0$.', '$e^{-1}=\\frac1e\\gt0$ while $-1\\lt0$.', '$e^{-1}=\\frac1e\\gt0$ رغم أن $-1\\lt0$.'), 'expop'],
          [L('Positif, mais nul en $0$', 'Positive, but zero at $0$', 'موجب لكنه منعدم في $0$'), L('$e^0=1$.', '$e^0=1$.', '$e^0=1$.'), 'recip'],
          [L('Négatif si $x$ est assez petit', 'Negative if $x$ is small enough', 'سالب إذا كان $x$ صغيرا بما يكفي'), L('$e^x$ s’approche de $0$ mais reste au-dessus.', '$e^x$ gets close to $0$ but stays above.', '$e^x$ تقترب من $0$ لكنها تبقى فوقه.'), 'etude']],
          L('$e^x$ est un nombre dont on peut prendre le $\\ln$ : il est donc strictement positif.', '$e^x$ is a number whose $\\ln$ exists: so it is strictly positive.', '$e^x$ عدد يمكن حساب $\\ln$ له: إذن هو موجب قطعا.')),
        q('n5-u3', 1, s5, L('$\\ln(e^{-2})$ est égal à…', '$\\ln(e^{-2})$ is equal to…', '$\\ln(e^{-2})$ يساوي…'), '$-2$', [
          ['$2$', L('Le signe de l’exposant est gardé.', 'The sign of the exponent is kept.', 'إشارة الأس تبقى.'), 'signe'],
          [L('Il n’existe pas', 'It does not exist', 'غير موجود'), L('$e^{-2}\\gt0$ : son $\\ln$ existe.', '$e^{-2}\\gt0$: its $\\ln$ exists.', '$e^{-2}\\gt0$: إذن $\\ln$ له موجود.'), 'domaine'],
          ['$e^{-2}$', L('$\\ln$ enlève l’exponentielle.', '$\\ln$ removes the exponential.', '$\\ln$ تزيل الدالة الأسية.'), 'recip']],
          L('$\\ln(e^x)=x$ pour tout réel : ici $-2$.', '$\\ln(e^x)=x$ for every real number: here $-2$.', '$\\ln(e^x)=x$ لكل عدد حقيقي: هنا $-2$.'))],
      apply: [
        q('n5-a1', 2, s5, L('Calcule $e^{\\ln5}+\\ln(e^3)$.', 'Compute $e^{\\ln5}+\\ln(e^3)$.', 'احسب $e^{\\ln5}+\\ln(e^3)$.'), '$8$', [
          ['$15$', L('C’est une somme, pas un produit.', 'It is a sum, not a product.', 'إنه مجموع وليس جداء.'), 'calc'],
          ['$5+e^3$', L('Le second terme se simplifie aussi.', 'The second term simplifies too.', 'الحد الثاني يبسط أيضا.'), 'recip'],
          ['$\\ln5+3$', L('Le premier terme se simplifie : $\\exp$ défait $\\ln$.', 'The first term simplifies: $\\exp$ undoes $\\ln$.', 'الحد الأول يبسط: $\\exp$ تلغي $\\ln$.'), 'recip']],
          L('$e^{\\ln5}=5$ et $\\ln(e^3)=3$ : total $8$.', '$e^{\\ln5}=5$ and $\\ln(e^3)=3$: total $8$.', '$e^{\\ln5}=5$ و$\\ln(e^3)=3$: المجموع $8$.'),
          [L('Les deux fonctions se défont.', 'The two functions undo each other.', 'كل دالة تلغي الأخرى.'), L('Traite chaque terme séparément.', 'Treat each term separately.', 'عالج كل حد على حدة.')],
          [[L('Premier terme', 'First term', 'الحد الأول'), L('$e^{\\ln a}=a$ si $a\\gt0$.', '$e^{\\ln a}=a$ if $a\\gt0$.', '$e^{\\ln a}=a$ إذا كان $a\\gt0$.')], [L('Second terme', 'Second term', 'الحد الثاني'), L('$\\ln(e^a)=a$.', '$\\ln(e^a)=a$.', '$\\ln(e^a)=a$.')]]),
        q('n5-a2', 2, s5, L('Calcule $e^{-\\ln4}$.', 'Compute $e^{-\\ln4}$.', 'احسب $e^{-\\ln4}$.'), '$\\frac14$', [
          ['$-4$', L('Une exponentielle n’est jamais négative.', 'An exponential is never negative.', 'الدالة الأسية لا تكون سالبة أبدا.'), 'signe'],
          ['$4$', L('Tu as oublié le signe $-$ dans l’exposant.', 'You forgot the $-$ sign in the exponent.', 'نسيت الإشارة $-$ في الأس.'), 'signe'],
          ['$\\frac1{\\ln4}$', L('C’est $e^{\\ln4}$ qui passe au dénominateur.', 'It is $e^{\\ln4}$ that goes to the denominator.', '$e^{\\ln4}$ هو الذي يصبح في المقام.'), 'recip']],
          L('$-\\ln4=\\ln\\frac14$, donc $e^{-\\ln4}=\\frac14$.', '$-\\ln4=\\ln\\frac14$, so $e^{-\\ln4}=\\frac14$.', '$-\\ln4=\\ln\\frac14$ إذن $e^{-\\ln4}=\\frac14$.'),
          [L('Fais entrer le signe $-$ dans le $\\ln$.', 'Move the $-$ sign inside the $\\ln$.', 'أدخل الإشارة $-$ إلى داخل $\\ln$.'), L('$-\\ln a=\\ln\\frac1a$.', '$-\\ln a=\\ln\\frac1a$.', '$-\\ln a=\\ln\\frac1a$.')],
          [[L('Réécrire l’exposant', 'Rewrite the exponent', 'إعادة كتابة الأس'), L('Écris l’exposant sous la forme $\\ln(\\ldots)$.', 'Write the exponent as $\\ln(\\ldots)$.', 'اكتب الأس على شكل $\\ln(\\ldots)$.')], [L('Simplifier', 'Simplify', 'التبسيط'), L('$e^{\\ln b}=b$.', '$e^{\\ln b}=b$.', '$e^{\\ln b}=b$.')]])],
      mastery: [
        q('n5-m1', 3, s5, L('Calcule $e^{2\\ln3-\\ln2}$.', 'Compute $e^{2\\ln3-\\ln2}$.', 'احسب $e^{2\\ln3-\\ln2}$.'), '$\\frac92$', [
          ['$7$', L('Une différence de $\\ln$ donne un quotient, pas $9-2$.', 'A difference of $\\ln$ gives a quotient, not $9-2$.', 'فرق $\\ln$ يعطي خارجا وليس $9-2$.'), 'prodsum'],
          ['$3$', L('$2\\ln3=\\ln(3^2)$, pas $\\ln(2\\times3)$.', '$2\\ln3=\\ln(3^2)$, not $\\ln(2\\times3)$.', '$2\\ln3=\\ln(3^2)$ وليس $\\ln(2\\times3)$.'), 'prodsum'],
          ['$18$', L('Le signe $-$ divise par $2$, il ne multiplie pas.', 'The $-$ sign divides by $2$, it does not multiply.', 'الإشارة $-$ تقسم على $2$ ولا تضرب.'), 'signe']],
          L('$2\\ln3-\\ln2=\\ln9-\\ln2=\\ln\\frac92$, donc le résultat est $\\frac92$.', '$2\\ln3-\\ln2=\\ln9-\\ln2=\\ln\\frac92$, so the result is $\\frac92$.', '$2\\ln3-\\ln2=\\ln9-\\ln2=\\ln\\frac92$ إذن النتيجة $\\frac92$.'),
          [L('Regroupe l’exposant en un seul $\\ln$.', 'Group the exponent into one $\\ln$.', 'اجمع الأس في $\\ln$ واحدة.')], [[L('Puissance', 'Power', 'القوة'), L('$2\\ln3=\\ln(3^2)$.', '$2\\ln3=\\ln(3^2)$.', '$2\\ln3=\\ln(3^2)$.')], [L('Quotient', 'Quotient', 'الخارج'), L('La soustraction devient une division.', 'The subtraction becomes a division.', 'الطرح يصبح قسمة.')]]),
        q('n5-m2', 3, s5, L('Pour quels réels $x$ a-t-on $e^{\\ln(x-1)}=x-1$ ?', 'For which real $x$ is $e^{\\ln(x-1)}=x-1$ true?', 'من أجل أي أعداد $x$ لدينا $e^{\\ln(x-1)}=x-1$؟'), L('Seulement pour $x\\gt1$', 'Only for $x\\gt1$', 'فقط من أجل $x\\gt1$'), [
          [L('Pour tout réel $x$', 'For every real $x$', 'لكل عدد حقيقي $x$'), L('C’est $\\ln(e^x)=x$ qui marche partout.', 'It is $\\ln(e^x)=x$ that works everywhere.', '$\\ln(e^x)=x$ هي الصالحة دائما.'), 'domaine'],
          [L('Pour $x\\gt0$', 'For $x\\gt0$', 'من أجل $x\\gt0$'), L('La condition porte sur $x-1$, pas sur $x$.', 'The condition is on $x-1$, not on $x$.', 'الشرط على $x-1$ وليس على $x$.'), 'domaine'],
          [L('Pour $x\\geq1$', 'For $x\\geq1$', 'من أجل $x\\geq1$'), L('En $x=1$, $\\ln0$ n’existe pas.', 'At $x=1$, $\\ln0$ does not exist.', 'عند $x=1$: $\\ln0$ غير موجودة.'), 'domaine']],
          L('$\\ln(x-1)$ doit exister : $x-1\\gt0$, donc $x\\gt1$.', '$\\ln(x-1)$ must exist: $x-1\\gt0$, so $x\\gt1$.', 'يجب أن تكون $\\ln(x-1)$ موجودة: $x-1\\gt0$ أي $x\\gt1$.'),
          [L('Le membre de gauche contient un $\\ln$ : quand existe-t-il ?', 'The left side contains a $\\ln$: when does it exist?', 'الطرف الأيسر يتضمن $\\ln$: متى توجد؟')], [[L('Existence', 'Existence', 'الوجود'), L('Écris la condition sur $x-1$.', 'Write the condition on $x-1$.', 'اكتب الشرط على $x-1$.')], [L('Résoudre', 'Solve', 'الحل'), L('Isole $x$, sans changer le type d’inégalité.', 'Isolate $x$, keeping the kind of inequality.', 'اعزل $x$ دون تغيير نوع المتفاوتة.')]])]
    }
  };
  review('n5', [
    ['definition', L('Définition de $e^x$', 'Definition of $e^x$', 'تعريف $e^x$'), L('Réciproque de $\\ln$ : $y=e^x\\iff x=\\ln y$, avec $y\\gt0$.', 'Inverse of $\\ln$: $y=e^x\\iff x=\\ln y$, with $y\\gt0$.', 'الدالة العكسية لـ$\\ln$: $y=e^x\\iff x=\\ln y$ مع $y\\gt0$.')],
    ['condition', L('Quand a-t-on $e^{\\ln x}=x$ ?', 'When is $e^{\\ln x}=x$ true?', 'متى يكون $e^{\\ln x}=x$؟'), L('Seulement si $x\\gt0$.', 'Only if $x\\gt0$.', 'فقط إذا كان $x\\gt0$.')],
    ['property', '$(e^x)\'$', '$e^x$']], [
    ['reasoning', L('Pourquoi $\\ln$ a-t-elle une réciproque ?', 'Why does $\\ln$ have an inverse function?', 'لماذا تقبل $\\ln$ دالة عكسية؟'), L('Elle est continue et strictement croissante : c’est une bijection de $]0,+\\infty[$ vers $\\mathbb R$.', 'It is continuous and strictly increasing: a bijection from $]0,+\\infty[$ to $\\mathbb R$.', 'لأنها متصلة وتزايدية قطعا: تقابل من $]0,+\\infty[$ نحو $\\mathbb R$.')],
    ['reasoning', L('Retrouve $(e^x)\'$ à partir de $\\ln(e^x)=x$.', 'Find $(e^x)\'$ from $\\ln(e^x)=x$.', 'استنتج $(e^x)\'$ من $\\ln(e^x)=x$.'), L('On dérive : $\\frac{(e^x)\'}{e^x}=1$, donc $(e^x)\'=e^x$.', 'Differentiate: $\\frac{(e^x)\'}{e^x}=1$, so $(e^x)\'=e^x$.', 'نشتق: $\\frac{(e^x)\'}{e^x}=1$ إذن $(e^x)\'=e^x$.')],
    ['relation', L('Écris les deux formules où $\\ln$ et $\\exp$ se défont.', 'Write the two formulas where $\\ln$ and $\\exp$ undo each other.', 'اكتب الصيغتين حيث تلغي $\\ln$ و$\\exp$ بعضهما.'), '$\\ln(e^x)=x\\ (x\\in\\mathbb R),\\quad e^{\\ln x}=x\\ (x\\gt0)$']]);

  /* ───────── n6 · propriétés algébriques ───────── */
  const s6 = L('Transformer une expression avec $e^x$', 'Transform an expression with $e^x$', 'تحويل تعبير يتضمن $e^x$');
  S.concepts.n6 = {
    sci: L(
R`<div class="su-key"><p><strong>Propriétés.</strong> Pour tous réels $x$ et $y$ :</p><ol><li>$e^{x+y}=e^x\times e^y$ ;</li><li>$e^{-x}=\frac1{e^x}$ ;</li><li>$e^{x-y}=\frac{e^x}{e^y}$ ;</li><li>$(e^x)^r=e^{rx}$ pour $r\in\mathbb Q$ ;</li><li>$e^{\sum x_k}=\prod e^{x_k}$.</li></ol></div>
<p><strong>D’où viennent-elles ?</strong> De $\ln$, lue à l’envers : $\ln(e^xe^y)=\ln(e^x)+\ln(e^y)=x+y$. On applique $\exp$ : $e^xe^y=e^{x+y}$.</p>
<p><strong>Technique du bac.</strong> Factoriser par $e^x$ : $e^x+e^{-x}=e^{-x}(e^{2x}+1)$.</p>
<aside class="su-focus" data-kind="mistake"><p>$e^x+e^y$ ne se simplifie pas, et $e^{x^2}\neq(e^x)^2=e^{2x}$.</p></aside>`,
R`<div class="su-key"><p><strong>Properties.</strong> For all real $x$ and $y$:</p><ol><li>$e^{x+y}=e^x\times e^y$;</li><li>$e^{-x}=\frac1{e^x}$;</li><li>$e^{x-y}=\frac{e^x}{e^y}$;</li><li>$(e^x)^r=e^{rx}$ for $r\in\mathbb Q$;</li><li>$e^{\sum x_k}=\prod e^{x_k}$.</li></ol></div>
<p><strong>Where do they come from?</strong> From $\ln$, read backwards: $\ln(e^xe^y)=\ln(e^x)+\ln(e^y)=x+y$. Apply $\exp$: $e^xe^y=e^{x+y}$.</p>
<p><strong>Exam technique.</strong> Factor out an exponential: $e^x+e^{-x}=e^{-x}(e^{2x}+1)$.</p>
<aside class="su-focus" data-kind="mistake"><p>$e^x+e^y$ does not simplify, and $e^{x^2}\neq(e^x)^2=e^{2x}$.</p></aside>`,
R`<div class="su-key"><p><strong>خاصيات.</strong> لكل عددين حقيقيين $x$ و$y$:</p><ol><li>$e^{x+y}=e^x\times e^y$؛</li><li>$e^{-x}=\frac1{e^x}$؛</li><li>$e^{x-y}=\frac{e^x}{e^y}$؛</li><li>$(e^x)^r=e^{rx}$ من أجل $r\in\mathbb Q$؛</li><li>$e^{\sum x_k}=\prod e^{x_k}$.</li></ol></div>
<p><strong>من أين تأتي؟</strong> من $\ln$ مقروءة بالعكس: $\ln(e^xe^y)=\ln(e^x)+\ln(e^y)=x+y$. نطبق $\exp$: $e^xe^y=e^{x+y}$.</p>
<p><strong>تقنية للامتحان.</strong> التعميل بالدالة الأسية: $e^x+e^{-x}=e^{-x}(e^{2x}+1)$.</p>
<aside class="su-focus" data-kind="mistake"><p>$e^x+e^y$ لا تبسط، و$e^{x^2}\neq(e^x)^2=e^{2x}$.</p></aside>`),
    child: L(
R`<p>$e^x$ obéit aux règles des puissances que tu connais avec $10^n$ : $10^2\times10^3=10^5$. On <strong>ajoute</strong> les exposants quand on multiplie.</p>`,
R`<p>$e^x$ follows the power rules you know with $10^n$: $10^2\times10^3=10^5$. We <strong>add</strong> the exponents when we multiply.</p>`,
R`<p>$e^x$ تخضع لقواعد القوى التي تعرفها مع $10^n$: $10^2\times10^3=10^5$. <strong>نجمع</strong> الأسس عندما نضرب.</p>`),
    alt: [alt('steps', R`<ol><li>Pose $X=e^x$.</li><li>Traduis : $e^{2x}=X^2$, $e^{-x}=\frac1X$, $e^{x+1}=eX$.</li><li>Fais de l’algèbre avec $X$.</li><li>Reviens à $e^x$.</li></ol>`, R`<ol><li>Let $X=e^x$.</li><li>Translate: $e^{2x}=X^2$, $e^{-x}=\frac1X$, $e^{x+1}=eX$.</li><li>Do the algebra with $X$.</li><li>Go back to $e^x$.</li></ol>`, R`<ol><li>ضع $X=e^x$.</li><li>ترجم: $e^{2x}=X^2$، $e^{-x}=\frac1X$، $e^{x+1}=eX$.</li><li>احسب بـ$X$.</li><li>عد إلى $e^x$.</li></ol>`)],
    stages: {
      understand: [
        q('n6-u1', 1, s6, L('$e^a\\times e^b$ est égal à…', '$e^a\\times e^b$ is equal to…', '$e^a\\times e^b$ يساوي…'), '$e^{a+b}$', [
          ['$e^{ab}$', L('$e^{ab}=(e^a)^b$ : c’est une puissance de puissance.', '$e^{ab}=(e^a)^b$: this is a power of a power.', '$e^{ab}=(e^a)^b$: هذه قوة لقوة.'), 'expop'],
          ['$e^a+e^b$', L('C’est la somme des exposants, pas des exponentielles.', 'Add the exponents, not the exponentials.', 'نجمع الأسس وليس الدوال الأسية.'), 'expop'],
          ['$2e^{a+b}$', L('Aucun facteur $2$ n’apparaît.', 'No factor $2$ appears.', 'لا يظهر أي عامل $2$.'), 'calc']],
          L('On ajoute les exposants : $e^{a+b}$.', 'Add the exponents: $e^{a+b}$.', 'نجمع الأسس: $e^{a+b}$.')),
        q('n6-u2', 1, s6, L('$e^{-x}$ est égal à…', '$e^{-x}$ is equal to…', '$e^{-x}$ يساوي…'), '$\\frac1{e^x}$', [
          ['$-e^x$', L('$e^{-x}$ est positif, $-e^x$ est négatif.', '$e^{-x}$ is positive, $-e^x$ is negative.', '$e^{-x}$ موجب و$-e^x$ سالب.'), 'signe'],
          ['$e^{\\frac1x}$', L('L’inverse porte sur $e^x$, pas sur l’exposant.', 'The inverse is of $e^x$, not of the exponent.', 'المقلوب يخص $e^x$ وليس الأس.'), 'expop'],
          ['$1-e^x$', L('C’est une division, pas une soustraction.', 'It is a division, not a subtraction.', 'إنها قسمة وليست طرحا.'), 'expop']],
          L('$e^x\\times e^{-x}=e^0=1$, donc $e^{-x}=\\frac1{e^x}$.', '$e^x\\times e^{-x}=e^0=1$, so $e^{-x}=\\frac1{e^x}$.', '$e^x\\times e^{-x}=e^0=1$ إذن $e^{-x}=\\frac1{e^x}$.')),
        q('n6-u3', 1, s6, L('$(e^x)^3$ est égal à…', '$(e^x)^3$ is equal to…', '$(e^x)^3$ يساوي…'), '$e^{3x}$', [
          ['$e^{x^3}$', L('On multiplie l’exposant par $3$, on ne le met pas au cube.', 'Multiply the exponent by $3$, do not cube it.', 'نضرب الأس في $3$ ولا نكعبه.'), 'expop'],
          ['$3e^x$', L('$3e^x=e^x+e^x+e^x$ : une somme, pas un produit.', '$3e^x=e^x+e^x+e^x$: a sum, not a product.', '$3e^x=e^x+e^x+e^x$: مجموع وليس جداء.'), 'expop'],
          ['$e^{x+3}$', L('$e^{x+3}=e^x\\times e^3$.', '$e^{x+3}=e^x\\times e^3$.', '$e^{x+3}=e^x\\times e^3$.'), 'expop']],
          L('$e^x\\times e^x\\times e^x=e^{3x}$.', '$e^x\\times e^x\\times e^x=e^{3x}$.', '$e^x\\times e^x\\times e^x=e^{3x}$.'))],
      apply: [
        q('n6-a1', 2, s6, L('Simplifie $\\frac{e^5\\times e^{-2}}{e^4}$.', 'Simplify $\\frac{e^5\\times e^{-2}}{e^4}$.', 'بسط $\\frac{e^5\\times e^{-2}}{e^4}$.'), '$e^{-1}$', [
          ['$e^7$', L('Diviser par $e^4$ retranche $4$.', 'Dividing by $e^4$ subtracts $4$.', 'القسمة على $e^4$ تطرح $4$.'), 'signe'],
          ['$e^3$', L('Tu as oublié le dénominateur.', 'You forgot the denominator.', 'نسيت المقام.'), 'calc'],
          ['$e^{-\\frac52}$', L('On ajoute et on retranche les exposants, on ne les multiplie pas.', 'Add and subtract the exponents, do not multiply them.', 'نجمع الأسس ونطرحها ولا نضربها.'), 'expop']],
          L('$5-2-4=-1$ : le résultat est $e^{-1}$.', '$5-2-4=-1$: the result is $e^{-1}$.', '$5-2-4=-1$: النتيجة $e^{-1}$.'),
          [L('Travaille seulement sur les exposants.', 'Work only on the exponents.', 'اشتغل على الأسس فقط.'), L('Un quotient retranche les exposants.', 'A quotient subtracts the exponents.', 'الخارج يطرح الأسس.')],
          [[L('Numérateur', 'Numerator', 'البسط'), L('$5+(-2)=3$.', '$5+(-2)=3$.', '$5+(-2)=3$.')], [L('Quotient', 'Quotient', 'الخارج'), L('Retranche l’exposant du dénominateur.', 'Subtract the exponent of the denominator.', 'اطرح أس المقام.')]]),
        q('n6-a2', 2, s6, L('Développe $(e^x+e^{-x})^2$.', 'Expand $(e^x+e^{-x})^2$.', 'انشر $(e^x+e^{-x})^2$.'), '$e^{2x}+e^{-2x}+2$', [
          ['$e^{2x}+e^{-2x}$', L('Tu as oublié le double produit.', 'You forgot the middle term.', 'نسيت الجداء المضاعف.'), 'calc'],
          ['$e^{x^2}+e^{-x^2}+2$', L('$(e^x)^2=e^{2x}$, pas $e^{x^2}$.', '$(e^x)^2=e^{2x}$, not $e^{x^2}$.', '$(e^x)^2=e^{2x}$ وليس $e^{x^2}$.'), 'expop'],
          ['$e^{2x}+e^{-2x}+1$', L('Le double produit est $2\\times1$.', 'The middle term is $2\\times1$.', 'الجداء المضاعف هو $2\\times1$.'), 'calc']],
          L('$(e^x)^2+2e^xe^{-x}+(e^{-x})^2$ avec $e^xe^{-x}=1$ : on obtient $e^{2x}+e^{-2x}+2$.', '$(e^x)^2+2e^xe^{-x}+(e^{-x})^2$ with $e^xe^{-x}=1$: we get $e^{2x}+e^{-2x}+2$.', '$(e^x)^2+2e^xe^{-x}+(e^{-x})^2$ مع $e^xe^{-x}=1$: نحصل على $e^{2x}+e^{-2x}+2$.'),
          [L('Utilise $(a+b)^2$.', 'Use $(a+b)^2$.', 'استعمل $(a+b)^2$.'), L('Combien vaut $e^x\\times e^{-x}$ ?', 'What is $e^x\\times e^{-x}$?', 'كم يساوي $e^x\\times e^{-x}$؟')],
          [[L('Identité', 'Identity', 'المتطابقة'), L('$a^2+2ab+b^2$ avec $a=e^x$, $b=e^{-x}$.', '$a^2+2ab+b^2$ with $a=e^x$, $b=e^{-x}$.', '$a^2+2ab+b^2$ مع $a=e^x$ و$b=e^{-x}$.')], [L('Exposants', 'Exponents', 'الأسس'), L('Simplifie chaque terme.', 'Simplify each term.', 'بسط كل حد.')]])],
      mastery: [
        q('n6-m1', 3, s6, L('Simplifie $\\frac{e^{2x}-1}{e^x+1}$.', 'Simplify $\\frac{e^{2x}-1}{e^x+1}$.', 'بسط $\\frac{e^{2x}-1}{e^x+1}$.'), '$e^x-1$', [
          ['$e^x+1$', L('C’est le facteur qui se simplifie, pas celui qui reste.', 'That is the factor that cancels, not the one that remains.', 'هذا هو العامل الذي يختزل وليس الذي يبقى.'), 'calc'],
          ['$e^x$', L('On ne simplifie pas terme à terme dans une somme.', 'You cannot cancel term by term in a sum.', 'لا نختزل حدا بحد في مجموع.'), 'calc'],
          ['$1-e^x$', L('Signe inversé : teste avec $x=\\ln2$.', 'Sign reversed: test with $x=\\ln2$.', 'الإشارة معكوسة: جرب مع $x=\\ln2$.'), 'signe']],
          L('$e^{2x}-1=(e^x-1)(e^x+1)$, donc il reste $e^x-1$.', '$e^{2x}-1=(e^x-1)(e^x+1)$, so $e^x-1$ remains.', '$e^{2x}-1=(e^x-1)(e^x+1)$ إذن يبقى $e^x-1$.'),
          [L('Pose $X=e^x$ : que devient $e^{2x}$ ?', 'Let $X=e^x$: what does $e^{2x}$ become?', 'ضع $X=e^x$: ماذا تصبح $e^{2x}$؟')], [[L('Traduire', 'Translate', 'الترجمة'), L('$\\frac{X^2-1}{X+1}$.', '$\\frac{X^2-1}{X+1}$.', '$\\frac{X^2-1}{X+1}$.')], [L('Factoriser', 'Factorise', 'التعميل'), L('Différence de deux carrés, puis reviens à $x$.', 'Difference of two squares, then go back to $x$.', 'فرق مربعين ثم عد إلى $x$.')]]),
        q('n6-m2', 3, s6, L('$\\frac1{1+e^{-x}}$ est égal à…', '$\\frac1{1+e^{-x}}$ is equal to…', '$\\frac1{1+e^{-x}}$ يساوي…'), '$\\frac{e^x}{e^x+1}$', [
          ['$1+e^x$', L('L’inverse d’une somme n’est pas la somme des inverses.', 'The inverse of a sum is not the sum of the inverses.', 'مقلوب مجموع ليس مجموع المقلوبين.'), 'calc'],
          ['$\\frac{e^x}{e^x-1}$', L('Erreur de signe : $e^x\\times1+e^x\\times e^{-x}$.', 'Sign mistake: $e^x\\times1+e^x\\times e^{-x}$.', 'خطأ في الإشارة: $e^x\\times1+e^x\\times e^{-x}$.'), 'signe'],
          ['$\\frac1{1-e^x}$', L('$e^{-x}$ n’est pas $-e^x$.', '$e^{-x}$ is not $-e^x$.', '$e^{-x}$ ليست $-e^x$.'), 'expop']],
          L('On multiplie le haut et le bas par $e^x$ : $\\frac{e^x}{e^x+e^xe^{-x}}=\\frac{e^x}{e^x+1}$.', 'Multiply top and bottom by $e^x$: $\\frac{e^x}{e^x+e^xe^{-x}}=\\frac{e^x}{e^x+1}$.', 'نضرب البسط والمقام في $e^x$: $\\frac{e^x}{e^x+e^xe^{-x}}=\\frac{e^x}{e^x+1}$.'),
          [L('Fais disparaître $e^{-x}$ en multipliant par la bonne exponentielle.', 'Remove $e^{-x}$ by multiplying by the right exponential.', 'تخلص من $e^{-x}$ بالضرب في الدالة الأسية المناسبة.')], [[L('Multiplier', 'Multiply', 'الضرب'), L('Haut et bas par $e^x$.', 'Top and bottom by $e^x$.', 'البسط والمقام في $e^x$.')], [L('Simplifier', 'Simplify', 'التبسيط'), L('$e^x\\times e^{-x}=1$.', '$e^x\\times e^{-x}=1$.', '$e^x\\times e^{-x}=1$.')]])]
    }
  };
  review('n6', [
    ['property', '$e^{x+y}$', '$e^x\\times e^y$'], ['property', '$e^{-x}$', '$\\frac1{e^x}\\gt0$'],
    ['mistake', L('$(e^x)^2=e^{x^2}$ ?', '$(e^x)^2=e^{x^2}$?', '$(e^x)^2=e^{x^2}$؟'), L('Faux : $(e^x)^2=e^{2x}$.', 'False: $(e^x)^2=e^{2x}$.', 'خطأ: $(e^x)^2=e^{2x}$.')]], [
    ['relation', L('Écris les règles : produit, inverse, quotient, puissance.', 'Write the rules: product, inverse, quotient, power.', 'اكتب القواعد: الجداء، المقلوب، الخارج، القوة.'), '$e^{x+y}=e^xe^y,\\ e^{-x}=\\frac1{e^x},\\ e^{x-y}=\\frac{e^x}{e^y},\\ e^{rx}=(e^x)^r$'],
    ['reasoning', L('Comment démontrer $e^xe^y=e^{x+y}$ ?', 'How do you prove $e^xe^y=e^{x+y}$?', 'كيف نبرهن أن $e^xe^y=e^{x+y}$؟'), L('Les deux nombres sont positifs et ont le même $\\ln$ : $x+y$.', 'Both numbers are positive and have the same $\\ln$: $x+y$.', 'العددان موجبان ولهما نفس $\\ln$: $x+y$.')],
    ['definition', L('Que valent $e^0$ et $e^1$ ?', 'What are $e^0$ and $e^1$?', 'كم يساوي $e^0$ و$e^1$؟'), '$e^0=1,\\ e^1=e\\approx2{,}718$']]);

  /* ───────── n7 · équations et inéquations ───────── */
  const s7 = L('Résoudre une équation ou une inéquation', 'Solve an equation or an inequality', 'حل معادلة أو متراجحة');
  S.concepts.n7 = {
    sci: L(
R`<p>$\ln$ et $\exp$ sont strictement croissantes : elles gardent l’ordre et ne donnent jamais deux fois la même valeur.</p>
<div class="su-key"><p><strong>Outils.</strong> Pour $x\gt0$, $y\gt0$ :</p><ul><li>$\ln x=\ln y\iff x=y$ et $\ln x\lt\ln y\iff x\lt y$ ;</li><li>$\ln x=k\iff x=e^k$ pour tout réel $k$ ;</li><li>$e^x=y\iff x=\ln y$ ; si $k\leq0$, $e^x=k$ n’a <strong>aucune</strong> solution.</li></ul></div>
<p><strong>Méthode.</strong></p><ol><li>Domaine : chaque $\ln(u)$ impose $u\gt0$.</li><li>Un seul $\ln$ (ou une seule exponentielle) de chaque côté.</li><li>On enlève la fonction, on résout.</li><li>On <strong>garde seulement</strong> les solutions du domaine.</li></ol>
<p><strong>Équation en $e^{2x}$ et $e^x$.</strong> On pose $X=e^x$ avec $X\gt0$ : on obtient une équation du second degré.</p>
<aside class="su-focus" data-kind="exam"><p>Pour une inéquation avec $\ln$, l’ensemble des solutions est une <strong>intersection</strong> avec le domaine.</p></aside>`,
R`<p>$\ln$ and $\exp$ are strictly increasing: they keep the order and never give the same value twice.</p>
<div class="su-key"><p><strong>Tools.</strong> For $x\gt0$, $y\gt0$:</p><ul><li>$\ln x=\ln y\iff x=y$ and $\ln x\lt\ln y\iff x\lt y$;</li><li>$\ln x=k\iff x=e^k$ for every real $k$;</li><li>$e^x=y\iff x=\ln y$; if $k\leq0$, $e^x=k$ has <strong>no</strong> solution.</li></ul></div>
<p><strong>Method.</strong></p><ol><li>Domain: each $\ln(u)$ needs $u\gt0$.</li><li>Only one $\ln$ (or one exponential) on each side.</li><li>Remove the function, solve.</li><li><strong>Keep only</strong> the solutions in the domain.</li></ol>
<p><strong>Equation with $e^{2x}$ and $e^x$.</strong> Let $X=e^x$ with $X\gt0$: you get a quadratic equation.</p>
<aside class="su-focus" data-kind="exam"><p>For an inequality with $\ln$, the solution set is an <strong>intersection</strong> with the domain.</p></aside>`,
R`<p>$\ln$ و$\exp$ تزايديتان قطعا: تحافظان على الترتيب ولا تعطيان نفس القيمة مرتين.</p>
<div class="su-key"><p><strong>الأدوات.</strong> من أجل $x\gt0$ و$y\gt0$:</p><ul><li>$\ln x=\ln y\iff x=y$ و$\ln x\lt\ln y\iff x\lt y$؛</li><li>$\ln x=k\iff x=e^k$ لكل عدد حقيقي $k$؛</li><li>$e^x=y\iff x=\ln y$؛ وإذا كان $k\leq0$ فإن $e^x=k$ <strong>ليس لها</strong> حل.</li></ul></div>
<p><strong>الطريقة.</strong></p><ol><li>المجال: كل $\ln(u)$ تفرض $u\gt0$.</li><li>$\ln$ واحدة (أو أسية واحدة) في كل طرف.</li><li>نزيل الدالة ونحل.</li><li>نحتفظ <strong>فقط</strong> بالحلول المنتمية إلى المجال.</li></ol>
<p><strong>معادلة تتضمن $e^{2x}$ و$e^x$.</strong> نضع $X=e^x$ مع $X\gt0$: نحصل على معادلة من الدرجة الثانية.</p>
<aside class="su-focus" data-kind="exam"><p>في متراجحة مع $\ln$ تكون مجموعة الحلول <strong>تقاطعا</strong> مع المجال.</p></aside>`),
    child: L(
R`<p>Pour libérer $x$, on utilise la clé contraire : $x$ enfermé dans $\ln$ ? On applique $\exp$. Enfermé dans $\exp$ ? On applique $\ln$.</p><p>À la fin, on vérifie que chaque solution avait le droit d’entrer dans le $\ln$.</p>`,
R`<p>To free $x$, use the opposite key: $x$ locked in $\ln$? Apply $\exp$. Locked in $\exp$? Apply $\ln$.</p><p>At the end, check that every solution was allowed inside the $\ln$.</p>`,
R`<p>لتحرير $x$ نستعمل المفتاح المعاكس: $x$ محبوس في $\ln$؟ نطبق $\exp$. محبوس في $\exp$؟ نطبق $\ln$.</p><p>وفي النهاية نتحقق أن كل حل كان مسموحا له بدخول $\ln$.</p>`),
    alt: [alt('example', R`<p>$\ln(x-1)=\ln(5-x)$. Domaine : $]1,5[$. On enlève $\ln$ : $x-1=5-x$, donc $x=3$, qui est bien dans $]1,5[$.</p>`, R`<p>$\ln(x-1)=\ln(5-x)$. Domain: $]1,5[$. Remove $\ln$: $x-1=5-x$, so $x=3$, which is in $]1,5[$.</p>`, R`<p>$\ln(x-1)=\ln(5-x)$. المجال: $]1,5[$. نزيل $\ln$: $x-1=5-x$ إذن $x=3$ وهو ينتمي إلى $]1,5[$.</p>`)],
    stages: {
      understand: [
        q('n7-u1', 1, s7, L('Résous $e^x=7$.', 'Solve $e^x=7$.', 'حل $e^x=7$.'), '$x=\\ln7$', [
          ['$x=\\frac7e$', L('$e$ n’est pas un facteur : $x$ est en exposant.', '$e$ is not a factor: $x$ is in the exponent.', '$e$ ليس عاملا: $x$ في الأس.'), 'recip'],
          ['$x=e^7$', L('C’est la solution de $\\ln x=7$.', 'That solves $\\ln x=7$.', 'هذا حل $\\ln x=7$.'), 'recip'],
          [L('Aucune solution', 'No solution', 'لا حل'), L('$7\\gt0$ : il y a une solution.', '$7\\gt0$: there is a solution.', '$7\\gt0$: يوجد حل.'), 'etude']],
          L('On applique $\\ln$ : $x=\\ln7$.', 'Apply $\\ln$: $x=\\ln7$.', 'نطبق $\\ln$: $x=\\ln7$.')),
        q('n7-u2', 1, s7, L('Résous $e^x=-2$.', 'Solve $e^x=-2$.', 'حل $e^x=-2$.'), L('Aucune solution', 'No solution', 'لا حل'), [
          ['$x=\\ln(-2)$', L('$\\ln(-2)$ n’existe pas.', '$\\ln(-2)$ does not exist.', '$\\ln(-2)$ غير موجودة.'), 'domaine'],
          ['$x=-\\ln2$', L('$e^{-\\ln2}=\\frac12$.', '$e^{-\\ln2}=\\frac12$.', '$e^{-\\ln2}=\\frac12$.'), 'signe'],
          ['$x=\\ln2$', L('$e^{\\ln2}=2$, pas $-2$.', '$e^{\\ln2}=2$, not $-2$.', '$e^{\\ln2}=2$ وليس $-2$.'), 'signe']],
          L('$e^x$ est toujours strictement positif : l’équation est impossible.', '$e^x$ is always strictly positive: the equation is impossible.', '$e^x$ موجب قطعا دائما: المعادلة مستحيلة.')),
        q('n7-u3', 1, s7, L('$\\ln x\\gt\\ln y$ équivaut à…', '$\\ln x\\gt\\ln y$ is equivalent to…', '$\\ln x\\gt\\ln y$ تكافئ…'), '$x\\gt y\\gt0$', [
          ['$x\\gt y$', L('Il manque la condition : $x$ et $y$ doivent être positifs.', 'The condition is missing: $x$ and $y$ must be positive.', 'ينقص الشرط: يجب أن يكون $x$ و$y$ موجبين.'), 'domaine'],
          ['$y\\gt x\\gt0$', L('$\\ln$ croît : elle garde le sens.', '$\\ln$ increases: it keeps the direction.', '$\\ln$ تزايدية: تحافظ على المنحى.'), 'etude'],
          ['$x-y\\gt1$', L('On compare $x$ et $y$, pas leur différence avec $1$.', 'Compare $x$ and $y$, not their difference with $1$.', 'نقارن $x$ و$y$ وليس فرقهما مع $1$.'), 'prodsum']],
          L('$\\ln$ est strictement croissante sur $]0,+\\infty[$ : $x\\gt y\\gt0$.', '$\\ln$ is strictly increasing on $]0,+\\infty[$: $x\\gt y\\gt0$.', '$\\ln$ تزايدية قطعا على $]0,+\\infty[$: $x\\gt y\\gt0$.'))],
      apply: [
        q('n7-a1', 2, s7, L('Résous $\\ln(2x-1)=0$.', 'Solve $\\ln(2x-1)=0$.', 'حل $\\ln(2x-1)=0$.'), '$x=1$', [
          ['$x=\\frac12$', L('Tu as écrit $2x-1=0$ : c’est $\\ln1$ qui vaut $0$.', 'You wrote $2x-1=0$: it is $\\ln1$ that equals $0$.', 'كتبت $2x-1=0$: لكن $\\ln1$ هي التي تساوي $0$.'), 'defln'],
          ['$x=\\frac{e+1}2$', L('C’est la solution de $\\ln(2x-1)=1$.', 'That solves $\\ln(2x-1)=1$.', 'هذا حل $\\ln(2x-1)=1$.'), 'recip'],
          ['$x=0$', L('$2\\times0-1\\lt0$ : hors du domaine.', '$2\\times0-1\\lt0$: outside the domain.', '$2\\times0-1\\lt0$: خارج المجال.'), 'domaine']],
          L('Domaine : $x\\gt\\frac12$. $2x-1=e^0=1$, donc $x=1$, qui est dans le domaine.', 'Domain: $x\\gt\\frac12$. $2x-1=e^0=1$, so $x=1$, which is in the domain.', 'المجال: $x\\gt\\frac12$. $2x-1=e^0=1$ إذن $x=1$ وهو في المجال.'),
          [L('Commence par le domaine.', 'Start with the domain.', 'ابدأ بالمجال.'), L('Quel nombre a pour logarithme $0$ ?', 'Which number has logarithm $0$?', 'ما العدد الذي لوغاريتمه $0$؟')],
          [[L('Domaine', 'Domain', 'المجال'), L('$2x-1\\gt0$.', '$2x-1\\gt0$.', '$2x-1\\gt0$.')], [L('Enlever $\\ln$', 'Remove $\\ln$', 'إزالة $\\ln$'), L('$2x-1=e^0$.', '$2x-1=e^0$.', '$2x-1=e^0$.')]]),
        q('n7-a2', 2, s7, L('Résous $e^{2x}-3e^x+2=0$.', 'Solve $e^{2x}-3e^x+2=0$.', 'حل $e^{2x}-3e^x+2=0$.'), '$\\{0\\,;\\ln2\\}$', [
          ['$\\{1\\,;2\\}$', L('Ce sont les valeurs de $X=e^x$, pas de $x$.', 'These are the values of $X=e^x$, not of $x$.', 'هذه قيم $X=e^x$ وليست قيم $x$.'), 'recip'],
          ['$\\{\\ln2\\}$', L('$X=1$ donne aussi une solution.', '$X=1$ gives a solution too.', '$X=1$ تعطي أيضا حلا.'), 'calc'],
          ['$\\{e\\,;e^2\\}$', L('Il faut appliquer $\\ln$, pas $\\exp$.', 'Apply $\\ln$, not $\\exp$.', 'يجب تطبيق $\\ln$ وليس $\\exp$.'), 'recip']],
          L('$X=e^x$ : $X^2-3X+2=(X-1)(X-2)=0$. $e^x=1$ ou $e^x=2$ : l’ensemble est $\\{0\\,;\\ln2\\}$.', '$X=e^x$: $X^2-3X+2=(X-1)(X-2)=0$. $e^x=1$ or $e^x=2$: the set is $\\{0\\,;\\ln2\\}$.', '$X=e^x$: $X^2-3X+2=(X-1)(X-2)=0$. $e^x=1$ أو $e^x=2$: المجموعة هي $\\{0\\,;\\ln2\\}$.'),
          [L('Pose $X=e^x$.', 'Let $X=e^x$.', 'ضع $X=e^x$.'), L('Reviens à $x$ à la fin.', 'Go back to $x$ at the end.', 'عد إلى $x$ في النهاية.')],
          [[L('Second degré', 'Quadratic', 'الدرجة الثانية'), L('Résous $X^2-3X+2=0$.', 'Solve $X^2-3X+2=0$.', 'حل $X^2-3X+2=0$.')], [L('Retour', 'Back', 'العودة'), L('Résous $e^x=X$ pour chaque racine positive.', 'Solve $e^x=X$ for each positive root.', 'حل $e^x=X$ من أجل كل جذر موجب.')]])],
      mastery: [
        q('n7-m1', 3, s7, L('Résous $\\ln x+\\ln(x-2)=\\ln3$.', 'Solve $\\ln x+\\ln(x-2)=\\ln3$.', 'حل $\\ln x+\\ln(x-2)=\\ln3$.'), '$x=3$', [
          [L('$x=3$ ou $x=-1$', '$x=3$ or $x=-1$', '$x=3$ أو $x=-1$'), L('$-1$ n’est pas dans le domaine $]2,+\\infty[$.', '$-1$ is not in the domain $]2,+\\infty[$.', '$-1$ لا ينتمي إلى المجال $]2,+\\infty[$.'), 'domaine'],
          ['$x=\\frac52$', L('Tu as ajouté $x$ et $x-2$ : la somme de $\\ln$ est le $\\ln$ du produit.', 'You added $x$ and $x-2$: a sum of $\\ln$ is the $\\ln$ of the product.', 'جمعت $x$ و$x-2$: مجموع $\\ln$ هو $\\ln$ للجداء.'), 'prodsum'],
          [L('Aucune solution', 'No solution', 'لا حل'), L('$3$ est dans le domaine et vérifie l’équation.', '$3$ is in the domain and satisfies the equation.', '$3$ في المجال ويحقق المعادلة.'), 'domaine']],
          L('Domaine $]2,+\\infty[$. $x(x-2)=3$, soit $(x-3)(x+1)=0$. On rejette $-1$ : $x=3$.', 'Domain $]2,+\\infty[$. $x(x-2)=3$, that is $(x-3)(x+1)=0$. Reject $-1$: $x=3$.', 'المجال $]2,+\\infty[$. $x(x-2)=3$ أي $(x-3)(x+1)=0$. نرفض $-1$: $x=3$.'),
          [L('Regroupe la somme en un seul $\\ln$, après le domaine.', 'Group the sum into one $\\ln$, after the domain.', 'اجمع المجموع في $\\ln$ واحدة بعد تحديد المجال.')], [[L('Domaine', 'Domain', 'المجال'), L('$x\\gt0$ et $x-2\\gt0$.', '$x\\gt0$ and $x-2\\gt0$.', '$x\\gt0$ و$x-2\\gt0$.')], [L('Équation', 'Equation', 'المعادلة'), L('$x^2-2x-3=0$, puis trie les racines.', '$x^2-2x-3=0$, then sort the roots.', '$x^2-2x-3=0$ ثم افرز الجذور.')]]),
        q('n7-m2', 3, s7, L('Résous $\\ln x\\leq1$.', 'Solve $\\ln x\\leq1$.', 'حل $\\ln x\\leq1$.'), '$]0,e]$', [
          ['$]-\\infty,e]$', L('$\\ln x$ n’existe pas pour $x\\leq0$.', '$\\ln x$ does not exist for $x\\leq0$.', '$\\ln x$ غير معرفة من أجل $x\\leq0$.'), 'domaine'],
          ['$[e,+\\infty[$', L('$\\ln$ croît : le sens est gardé.', '$\\ln$ increases: the direction is kept.', '$\\ln$ تزايدية: المنحى يحافظ عليه.'), 'etude'],
          ['$]0,1]$', L('$\\ln x\\leq1$ s’écrit $\\ln x\\leq\\ln e$.', '$\\ln x\\leq1$ means $\\ln x\\leq\\ln e$.', '$\\ln x\\leq1$ تعني $\\ln x\\leq\\ln e$.'), 'recip']],
          L('$\\ln x\\leq\\ln e\\iff x\\leq e$, avec $x\\gt0$ : l’ensemble est $]0,e]$.', '$\\ln x\\leq\\ln e\\iff x\\leq e$, with $x\\gt0$: the set is $]0,e]$.', '$\\ln x\\leq\\ln e\\iff x\\leq e$ مع $x\\gt0$: المجموعة هي $]0,e]$.'),
          [L('Écris $1$ comme un logarithme.', 'Write $1$ as a logarithm.', 'اكتب $1$ على شكل لوغاريتم.')], [[L('Même fonction', 'Same function', 'نفس الدالة'), L('$1=\\ln e$.', '$1=\\ln e$.', '$1=\\ln e$.')], [L('Domaine', 'Domain', 'المجال'), L('Prends l’intersection avec le domaine de $\\ln$.', 'Take the intersection with the domain of $\\ln$.', 'خذ التقاطع مع مجال $\\ln$.')]])]
    }
  };
  review('n7', [
    ['property', '$\\ln x=k$', '$x=e^k$'], ['condition', L('Quand $e^x=k$ a-t-elle une solution ?', 'When does $e^x=k$ have a solution?', 'متى يكون للمعادلة $e^x=k$ حل؟'), L('Si et seulement si $k\\gt0$ ; alors $x=\\ln k$.', 'If and only if $k\\gt0$; then $x=\\ln k$.', 'إذا وفقط إذا كان $k\\gt0$؛ وعندئذ $x=\\ln k$.')],
    ['mistake', L('L’oubli classique dans une équation avec $\\ln$', 'The classic oversight in an equation with $\\ln$', 'النسيان المعتاد في معادلة مع $\\ln$'), L('Ne pas écrire le domaine, puis garder une solution interdite.', 'Not writing the domain, then keeping a forbidden solution.', 'عدم كتابة المجال ثم الاحتفاظ بحل ممنوع.')]], [
    ['reasoning', L('Donne les quatre étapes pour résoudre une équation avec $\\ln$.', 'Give the four steps to solve an equation with $\\ln$.', 'أعط المراحل الأربع لحل معادلة مع $\\ln$.'), L('Domaine ; un seul $\\ln$ par côté ; enlever $\\ln$ et résoudre ; garder les solutions du domaine.', 'Domain; one $\\ln$ per side; remove $\\ln$ and solve; keep the solutions in the domain.', 'المجال؛ $\\ln$ واحدة في كل طرف؛ إزالة $\\ln$ والحل؛ الاحتفاظ بحلول المجال.')],
    ['relation', L('Comment résoudre $ae^{2x}+be^x+c=0$ ?', 'How do you solve $ae^{2x}+be^x+c=0$?', 'كيف نحل $ae^{2x}+be^x+c=0$؟'), L('$X=e^x\\gt0$, résoudre $aX^2+bX+c=0$, puis $x=\\ln X$ pour les racines positives.', '$X=e^x\\gt0$, solve $aX^2+bX+c=0$, then $x=\\ln X$ for the positive roots.', '$X=e^x\\gt0$، نحل $aX^2+bX+c=0$ ثم $x=\\ln X$ من أجل الجذور الموجبة.')],
    ['reasoning', L('Pourquoi peut-on « enlever » $\\ln$ des deux côtés ?', 'Why can we “remove” $\\ln$ on both sides?', 'لماذا يمكن «إزالة» $\\ln$ من الطرفين؟'), L('$\\ln$ est strictement croissante, donc deux nombres différents ont des $\\ln$ différents.', '$\\ln$ is strictly increasing, so two different numbers have different $\\ln$.', '$\\ln$ تزايدية قطعا، إذن لعددين مختلفين $\\ln$ مختلفتان.')]]);

  /* ───────── n8 · limites et courbe de exp ───────── */
  const s8 = L('Calculer une limite avec $e^x$', 'Compute a limit with $e^x$', 'حساب نهاية تتضمن $e^x$');
  S.concepts.n8 = {
    sci: L(
R`${S.fig('exp', 'La courbe de $x\\mapsto e^x$ : au-dessus de l’axe, collée à lui en $-\\infty$.')}
<div class="su-key"><p><strong>Limites usuelles</strong> ($n\geq1$).</p><ol><li>$\displaystyle\lim_{x\to-\infty}e^x=0$ et $\displaystyle\lim_{x\to+\infty}e^x=+\infty$ ;</li><li>$\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty$ et $\displaystyle\lim_{x\to-\infty}x^ne^x=0$ ;</li><li>$\displaystyle\lim_{x\to0}\frac{e^x-1}x=1$.</li></ol></div>
<p><strong>Pourquoi $\frac{e^x}x\to+\infty$ ?</strong> Pose $t=e^x$, donc $x=\ln t$ : $\frac{e^x}x=\frac t{\ln t}$, l’inverse de $\frac{\ln t}t$ qui tend vers $0^+$. Et $\frac{e^x-1}x$ est le taux d’accroissement en $0$ : il tend vers $e^0=1$.</p>
<p><strong>Branches infinies.</strong> $y=0$ est asymptote horizontale <strong>en $-\infty$</strong>. En $+\infty$ : branche parabolique de direction $(Oy)$.</p>
<aside class="su-focus" data-kind="exam"><p>Forme indéterminée : factorise par la plus forte exponentielle. $e^x$ l’emporte sur toute puissance de $x$.</p></aside>
<aside class="su-focus" data-kind="mistake"><p>Vérifie toujours <strong>où</strong> va $x$ : $xe^x\to0$ en $-\infty$, mais $xe^x\to+\infty$ en $+\infty$.</p></aside>`,
R`${S.fig('exp', 'The curve of $x\\mapsto e^x$: above the axis, very close to it at $-\\infty$.')}
<div class="su-key"><p><strong>Standard limits</strong> ($n\geq1$).</p><ol><li>$\displaystyle\lim_{x\to-\infty}e^x=0$ and $\displaystyle\lim_{x\to+\infty}e^x=+\infty$;</li><li>$\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty$ and $\displaystyle\lim_{x\to-\infty}x^ne^x=0$;</li><li>$\displaystyle\lim_{x\to0}\frac{e^x-1}x=1$.</li></ol></div>
<p><strong>Why $\frac{e^x}x\to+\infty$?</strong> Let $t=e^x$, so $x=\ln t$: $\frac{e^x}x=\frac t{\ln t}$, the inverse of $\frac{\ln t}t$ which tends to $0^+$. And $\frac{e^x-1}x$ is the rate of change at $0$: it tends to $e^0=1$.</p>
<p><strong>Infinite branches.</strong> $y=0$ is a horizontal asymptote <strong>at $-\infty$</strong>. At $+\infty$: parabolic branch in the direction $(Oy)$.</p>
<aside class="su-focus" data-kind="exam"><p>Indeterminate form: factor out the strongest exponential. $e^x$ beats every power of $x$.</p></aside>
<aside class="su-focus" data-kind="mistake"><p>Always check <strong>where</strong> $x$ goes: $xe^x\to0$ at $-\infty$, but $xe^x\to+\infty$ at $+\infty$.</p></aside>`,
R`${S.fig('exp', 'منحنى $x\\mapsto e^x$: فوق المحور وملاصق له عند $-\\infty$.')}
<div class="su-key"><p><strong>نهايات اعتيادية</strong> ($n\geq1$).</p><ol><li>$\displaystyle\lim_{x\to-\infty}e^x=0$ و$\displaystyle\lim_{x\to+\infty}e^x=+\infty$؛</li><li>$\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty$ و$\displaystyle\lim_{x\to-\infty}x^ne^x=0$؛</li><li>$\displaystyle\lim_{x\to0}\frac{e^x-1}x=1$.</li></ol></div>
<p><strong>لماذا $\frac{e^x}x\to+\infty$؟</strong> ضع $t=e^x$ أي $x=\ln t$: $\frac{e^x}x=\frac t{\ln t}$ وهو مقلوب $\frac{\ln t}t$ الذي يؤول إلى $0^+$. و$\frac{e^x-1}x$ معدل التغير في $0$: يؤول إلى $e^0=1$.</p>
<p><strong>الفروع اللانهائية.</strong> $y=0$ مقارب أفقي <strong>عند $-\infty$</strong>. وعند $+\infty$: فرع شلجمي اتجاهه $(Oy)$.</p>
<aside class="su-focus" data-kind="exam"><p>شكل غير محدد: عمل بأقوى دالة أسية. $e^x$ تتغلب على كل قوى $x$.</p></aside>
<aside class="su-focus" data-kind="mistake"><p>تحقق دائما <strong>إلى أين</strong> يؤول $x$: $xe^x\to0$ عند $-\infty$ لكن $xe^x\to+\infty$ عند $+\infty$.</p></aside>`),
    child: L(
R`<p>La course continue : $\ln x$ marche, $x$ court, $e^x$ <strong>décolle</strong>. Même $x^{100}$ finit très loin derrière.</p><p>Vers la gauche, $e^x$ s’éteint si vite qu’il annule même un $x$ immense.</p>`,
R`<p>The race goes on: $\ln x$ walks, $x$ runs, $e^x$ <strong>takes off</strong>. Even $x^{100}$ ends up far behind.</p><p>To the left, $e^x$ fades so fast that it cancels even a huge $x$.</p>`,
R`<p>السباق مستمر: $\ln x$ تمشي و$x$ يجري و$e^x$ <strong>تقلع</strong>. حتى $x^{100}$ يبقى بعيدا في الخلف.</p><p>نحو اليسار تنطفئ $e^x$ بسرعة تلغي حتى $x$ كبيرا جدا.</p>`),
    alt: [alt('example', R`<p>$\frac{e^{3x}}{x^2}$ en $+\infty$ : on fait apparaître la même quantité partout, $t=3x$. Alors $\frac{e^{3x}}{x^2}=9\,\frac{e^t}{t^2}\to+\infty$.</p>`, R`<p>$\frac{e^{3x}}{x^2}$ at $+\infty$: bring the same quantity everywhere, $t=3x$. Then $\frac{e^{3x}}{x^2}=9\,\frac{e^t}{t^2}\to+\infty$.</p>`, R`<p>$\frac{e^{3x}}{x^2}$ عند $+\infty$: نظهر نفس الكمية، $t=3x$. إذن $\frac{e^{3x}}{x^2}=9\,\frac{e^t}{t^2}\to+\infty$.</p>`)],
    stages: {
      understand: [
        q('n8-u1', 1, s8, '$\\displaystyle\\lim_{x\\to-\\infty}e^x$', '$0$', [
          ['$-\\infty$', L('$e^x$ n’est jamais négatif.', '$e^x$ is never negative.', '$e^x$ ليست سالبة أبدا.'), 'etude'],
          ['$+\\infty$', L('C’est la limite en $+\\infty$.', 'That is the limit at $+\\infty$.', 'هذه هي النهاية عند $+\\infty$.'), 'limite'],
          ['$1$', L('$1$ est la valeur en $0$.', '$1$ is the value at $0$.', '$1$ هي القيمة في $0$.'), 'limite']],
          L('$e^x=\\frac1{e^{-x}}$ avec $e^{-x}\\to+\\infty$ : la limite est $0$.', '$e^x=\\frac1{e^{-x}}$ with $e^{-x}\\to+\\infty$: the limit is $0$.', '$e^x=\\frac1{e^{-x}}$ مع $e^{-x}\\to+\\infty$: النهاية هي $0$.')),
        q('n8-u2', 1, s8, '$\\displaystyle\\lim_{x\\to+\\infty}\\frac{e^x}x$', '$+\\infty$', [
          ['$0$', L('C’est $\\frac x{e^x}$ qui tend vers $0$.', 'It is $\\frac x{e^x}$ that tends to $0$.', '$\\frac x{e^x}$ هو الذي يؤول إلى $0$.'), 'croiss'],
          ['$1$', L('$1$ est la limite de $\\frac{e^x-1}x$ en $0$.', '$1$ is the limit of $\\frac{e^x-1}x$ at $0$.', '$1$ هي نهاية $\\frac{e^x-1}x$ في $0$.'), 'limite'],
          ['$-\\infty$', L('Les deux termes sont positifs en $+\\infty$.', 'Both terms are positive at $+\\infty$.', 'الحدان موجبان عند $+\\infty$.'), 'signe']],
          L('$e^x$ l’emporte sur $x$ : la limite est $+\\infty$.', '$e^x$ beats $x$: the limit is $+\\infty$.', '$e^x$ تتغلب على $x$: النهاية $+\\infty$.')),
        q('n8-u3', 1, s8, L('Quelle est l’asymptote de la courbe de $x\\mapsto e^x$ ?', 'What is the asymptote of the curve of $x\\mapsto e^x$?', 'ما مقارب منحنى $x\\mapsto e^x$؟'), L('La droite $y=0$, en $-\\infty$', 'The line $y=0$, at $-\\infty$', 'المستقيم $y=0$ عند $-\\infty$'), [
          [L('La droite $y=0$, en $+\\infty$', 'The line $y=0$, at $+\\infty$', 'المستقيم $y=0$ عند $+\\infty$'), L('En $+\\infty$, $e^x\\to+\\infty$.', 'At $+\\infty$, $e^x\\to+\\infty$.', 'عند $+\\infty$: $e^x\\to+\\infty$.'), 'limite'],
          [L('La droite $x=0$', 'The line $x=0$', 'المستقيم $x=0$'), L('C’est l’asymptote de $\\ln$.', 'That is the asymptote of $\\ln$.', 'هذا مقارب $\\ln$.'), 'recip'],
          [L('Il n’y en a pas', 'There is none', 'لا يوجد'), L('$e^x\\to0$ en $-\\infty$.', '$e^x\\to0$ at $-\\infty$.', '$e^x\\to0$ عند $-\\infty$.'), 'limite']],
          L('$e^x\\to0$ quand $x\\to-\\infty$ : la droite $y=0$ est asymptote de ce côté.', '$e^x\\to0$ when $x\\to-\\infty$: the line $y=0$ is an asymptote on that side.', '$e^x\\to0$ عندما $x\\to-\\infty$: المستقيم $y=0$ مقارب من هذه الجهة.'))],
      apply: [
        q('n8-a1', 2, s8, L('Calcule $\\displaystyle\\lim_{x\\to-\\infty}(xe^x+4)$.', 'Compute $\\displaystyle\\lim_{x\\to-\\infty}(xe^x+4)$.', 'احسب $\\displaystyle\\lim_{x\\to-\\infty}(xe^x+4)$.'), '$4$', [
          ['$-\\infty$', L('$e^x$ s’éteint plus vite que $x$ ne grandit.', '$e^x$ fades faster than $x$ grows.', '$e^x$ تنطفئ أسرع مما يكبر $x$.'), 'croiss'],
          ['$+\\infty$', L('Ce serait en $+\\infty$ : regarde où va $x$.', 'That would be at $+\\infty$: check where $x$ goes.', 'هذا عند $+\\infty$: انظر إلى أين يؤول $x$.'), 'limite'],
          ['$0$', L('Il reste la constante.', 'The constant remains.', 'تبقى الثابتة.'), 'calc']],
          L('$xe^x\\to0$ en $-\\infty$, donc la limite est $4$.', '$xe^x\\to0$ at $-\\infty$, so the limit is $4$.', '$xe^x\\to0$ عند $-\\infty$ إذن النهاية هي $4$.'),
          [L('Forme $\\infty\\times0$ : c’est une limite usuelle.', 'Form $\\infty\\times0$: it is a standard limit.', 'شكل $\\infty\\times0$: إنها نهاية اعتيادية.'), L('Qui gagne, $x$ ou $e^x$ ?', 'Who wins, $x$ or $e^x$?', 'من يتغلب، $x$ أم $e^x$؟')],
          [[L('Produit', 'Product', 'الجداء'), L('Utilise $\\displaystyle\\lim_{x\\to-\\infty}xe^x$.', 'Use $\\displaystyle\\lim_{x\\to-\\infty}xe^x$.', 'استعمل $\\displaystyle\\lim_{x\\to-\\infty}xe^x$.')], [L('Somme', 'Sum', 'المجموع'), L('Ajoute la constante.', 'Add the constant.', 'أضف الثابتة.')]]),
        q('n8-a2', 2, s8, L('Calcule $\\displaystyle\\lim_{x\\to0}\\frac{e^{2x}-1}x$.', 'Compute $\\displaystyle\\lim_{x\\to0}\\frac{e^{2x}-1}x$.', 'احسب $\\displaystyle\\lim_{x\\to0}\\frac{e^{2x}-1}x$.'), '$2$', [
          ['$1$', L('Le dénominateur doit être $2x$ pour utiliser la limite usuelle.', 'The denominator must be $2x$ to use the standard limit.', 'يجب أن يكون المقام $2x$ لاستعمال النهاية الاعتيادية.'), 'limite'],
          ['$\\frac12$', L('Facteur à l’envers.', 'Factor upside down.', 'العامل مقلوب.'), 'calc'],
          ['$0$', L('Forme $\\frac00$ : on ne s’arrête pas au numérateur.', 'A $\\frac00$ form: do not stop at the numerator.', 'شكل $\\frac00$: لا نتوقف عند البسط.'), 'limite']],
          L('$\\frac{e^{2x}-1}x=2\\times\\frac{e^{2x}-1}{2x}\\to2\\times1$ : la limite est $2$.', '$\\frac{e^{2x}-1}x=2\\times\\frac{e^{2x}-1}{2x}\\to2\\times1$: the limit is $2$.', '$\\frac{e^{2x}-1}x=2\\times\\frac{e^{2x}-1}{2x}\\to2\\times1$: النهاية هي $2$.'),
          [L('Compare avec $\\frac{e^t-1}t$.', 'Compare with $\\frac{e^t-1}t$.', 'قارن مع $\\frac{e^t-1}t$.'), L('Pose $t=2x$.', 'Let $t=2x$.', 'ضع $t=2x$.')],
          [[L('Variable', 'Variable', 'المتغير'), L('Écris tout avec $t=2x$.', 'Write everything with $t=2x$.', 'اكتب الكل بدلالة $t=2x$.')], [L('Facteur', 'Factor', 'العامل'), L('Corrige le dénominateur en multipliant et en divisant.', 'Fix the denominator by multiplying and dividing.', 'صحح المقام بالضرب والقسمة.')]])],
      mastery: [
        q('n8-m1', 3, s8, L('Calcule $\\displaystyle\\lim_{x\\to+\\infty}(e^x-x^2)$.', 'Compute $\\displaystyle\\lim_{x\\to+\\infty}(e^x-x^2)$.', 'احسب $\\displaystyle\\lim_{x\\to+\\infty}(e^x-x^2)$.'), '$+\\infty$', [
          ['$-\\infty$', L('$e^x$ est plus forte que $x^2$.', '$e^x$ is stronger than $x^2$.', '$e^x$ أقوى من $x^2$.'), 'croiss'],
          ['$0$', L('$\\infty-\\infty$ n’est pas $0$.', '$\\infty-\\infty$ is not $0$.', '$\\infty-\\infty$ ليس $0$.'), 'limite'],
          ['$1$', L('$1$ est la limite de la parenthèse.', '$1$ is the limit of the bracket.', '$1$ هي نهاية القوس.'), 'calc']],
          L('$e^x\\left(1-\\frac{x^2}{e^x}\\right)$ : la parenthèse tend vers $1$, la limite est $+\\infty$.', '$e^x\\left(1-\\frac{x^2}{e^x}\\right)$: the bracket tends to $1$, the limit is $+\\infty$.', '$e^x\\left(1-\\frac{x^2}{e^x}\\right)$: القوس يؤول إلى $1$ والنهاية $+\\infty$.'),
          [L('Factorise par $e^x$.', 'Factor out $e^x$.', 'عمل بـ$e^x$.')], [[L('Factoriser', 'Factorise', 'التعميل'), L('$e^x\\left(1-\\frac{x^2}{e^x}\\right)$.', '$e^x\\left(1-\\frac{x^2}{e^x}\\right)$.', '$e^x\\left(1-\\frac{x^2}{e^x}\\right)$.')], [L('Comparer', 'Compare', 'المقارنة'), L('$\\frac{x^2}{e^x}$ est l’inverse d’une limite usuelle.', '$\\frac{x^2}{e^x}$ is the inverse of a standard limit.', '$\\frac{x^2}{e^x}$ مقلوب نهاية اعتيادية.')]]),
        q('n8-m2', 3, s8, L('Calcule $\\displaystyle\\lim_{x\\to+\\infty}\\frac{2e^x+1}{e^x+3}$.', 'Compute $\\displaystyle\\lim_{x\\to+\\infty}\\frac{2e^x+1}{e^x+3}$.', 'احسب $\\displaystyle\\lim_{x\\to+\\infty}\\frac{2e^x+1}{e^x+3}$.'), '$2$', [
          ['$+\\infty$', L('Le haut et le bas grandissent au même rythme.', 'Top and bottom grow at the same rate.', 'البسط والمقام يكبران بنفس الوتيرة.'), 'croiss'],
          ['$\\frac13$', L('C’est la limite en $-\\infty$, où $e^x\\to0$.', 'That is the limit at $-\\infty$, where $e^x\\to0$.', 'هذه هي النهاية عند $-\\infty$ حيث $e^x\\to0$.'), 'limite'],
          ['$\\frac34$', L('C’est la valeur en $x=0$.', 'That is the value at $x=0$.', 'هذه هي القيمة في $x=0$.'), 'limite']],
          L('On divise par $e^x$ : $\\frac{2+e^{-x}}{1+3e^{-x}}\\to\\frac21$, donc $2$.', 'Divide by $e^x$: $\\frac{2+e^{-x}}{1+3e^{-x}}\\to\\frac21$, so $2$.', 'نقسم على $e^x$: $\\frac{2+e^{-x}}{1+3e^{-x}}\\to\\frac21$ أي $2$.'),
          [L('Divise le haut et le bas par $e^x$.', 'Divide top and bottom by $e^x$.', 'اقسم البسط والمقام على $e^x$.')], [[L('Diviser', 'Divide', 'القسمة'), L('$\\frac{2+e^{-x}}{1+3e^{-x}}$.', '$\\frac{2+e^{-x}}{1+3e^{-x}}$.', '$\\frac{2+e^{-x}}{1+3e^{-x}}$.')], [L('Limite', 'Limit', 'النهاية'), L('Que devient $e^{-x}$ ?', 'What does $e^{-x}$ become?', 'ماذا تصبح $e^{-x}$؟')]])]
    }
  };
  review('n8', [
    ['property', '$\\displaystyle\\lim_{x\\to+\\infty}\\frac{e^x}{x^n}$', '$+\\infty$'], ['property', '$\\displaystyle\\lim_{x\\to-\\infty}x^ne^x$', '$0$'],
    ['mistake', L('$y=0$ est asymptote de $e^x$… de quel côté ?', '$y=0$ is an asymptote of $e^x$… on which side?', '$y=0$ مقارب لـ$e^x$… من أي جهة؟'), L('En $-\\infty$ seulement.', 'At $-\\infty$ only.', 'عند $-\\infty$ فقط.')]], [
    ['relation', L('Écris les limites usuelles de $e^x$.', 'Write the standard limits of $e^x$.', 'اكتب النهايات الاعتيادية لـ$e^x$.'), '$-\\infty:\\ e^x\\to0,\\ x^ne^x\\to0\\ ;\\quad+\\infty:\\ e^x\\to+\\infty,\\ \\frac{e^x}{x^n}\\to+\\infty\\ ;\\quad0:\\ \\frac{e^x-1}x\\to1$'],
    ['reasoning', L('Classe $\\ln x$, $x^n$ et $e^x$ en $+\\infty$, du plus faible au plus fort.', 'Order $\\ln x$, $x^n$ and $e^x$ at $+\\infty$, from weakest to strongest.', 'رتب $\\ln x$ و$x^n$ و$e^x$ عند $+\\infty$ من الأضعف إلى الأقوى.'), L('$\\ln x$, puis $x^n$, puis $e^x$.', '$\\ln x$, then $x^n$, then $e^x$.', '$\\ln x$ ثم $x^n$ ثم $e^x$.')],
    ['reasoning', L('Pourquoi $\\frac{e^x-1}x\\to1$ en $0$ ?', 'Why does $\\frac{e^x-1}x\\to1$ at $0$?', 'لماذا $\\frac{e^x-1}x\\to1$ في $0$؟'), L('C’est le nombre dérivé de $\\exp$ en $0$ : $e^0=1$.', 'It is the derivative of $\\exp$ at $0$: $e^0=1$.', 'إنه العدد المشتق لـ$\\exp$ في $0$: $e^0=1$.')]]);
})(window.SUITES);
