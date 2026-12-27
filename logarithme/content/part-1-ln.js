/* Logarithme et exponentielle · I. La fonction ln : n1 définition, n2 propriétés, n3 étude, n4 limites (notebook pages 1, 2, 5, 6). */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── n1 · définition et domaine ───────── */
  const s1 = L('Déterminer un domaine, reconnaître $\\ln$', 'Find a domain, recognise $\\ln$', 'تحديد مجال والتعرف على $\\ln$');
  S.concepts.n1 = {
    sci: L(
R`<p><strong>Le problème.</strong> On connaît une primitive de $t\mapsto t^n$ pour $n\neq-1$. Pour $t\mapsto\frac1t$, la formule $\frac{t^{n+1}}{n+1}$ donne une division par $0$. Pourtant $\frac1t$ est continue sur $]0,+\infty[$, donc elle y a des primitives.</p>
<div class="su-def"><p><strong>Définition.</strong> La fonction <strong>logarithme népérien</strong>, notée $\ln$, est l’unique primitive sur $]0,+\infty[$ de $t\mapsto\frac1t$ qui s’annule en $1$ : $$(\ln x)'=\frac1x\quad(x\gt0)\qquad\text{et}\qquad\ln1=0.$$</p></div>
<p><strong>Pourquoi « unique » ?</strong> Deux primitives de $\frac1t$ diffèrent d’une constante. La condition $\ln1=0$ fixe cette constante.</p>
<aside class="su-focus" data-kind="cond"><p>$\ln(u(x))$ existe si et seulement si $u(x)\gt0$. Cherche toujours le domaine <strong>avant</strong> de calculer.</p></aside>
<p><strong>Exemple.</strong> $\ln(5-x)$ existe si $5-x\gt0$, donc sur $]-\infty,5[$.</p>`,
R`<p><strong>The problem.</strong> We know a primitive of $t\mapsto t^n$ for $n\neq-1$. For $t\mapsto\frac1t$, the formula $\frac{t^{n+1}}{n+1}$ divides by $0$. Yet $\frac1t$ is continuous on $]0,+\infty[$, so it has primitives there.</p>
<div class="su-def"><p><strong>Definition.</strong> The <strong>natural logarithm</strong>, written $\ln$, is the only primitive on $]0,+\infty[$ of $t\mapsto\frac1t$ that is zero at $1$: $$(\ln x)'=\frac1x\quad(x\gt0)\qquad\text{and}\qquad\ln1=0.$$</p></div>
<p><strong>Why “the only”?</strong> Two primitives of $\frac1t$ differ by a constant. The condition $\ln1=0$ fixes that constant.</p>
<aside class="su-focus" data-kind="cond"><p>$\ln(u(x))$ exists if and only if $u(x)\gt0$. Always find the domain <strong>before</strong> computing.</p></aside>
<p><strong>Example.</strong> $\ln(5-x)$ exists if $5-x\gt0$, so on $]-\infty,5[$.</p>`,
R`<p><strong>المشكل.</strong> نعرف دالة أصلية لـ$t\mapsto t^n$ عندما $n\neq-1$. بالنسبة لـ$t\mapsto\frac1t$ تعطي الصيغة $\frac{t^{n+1}}{n+1}$ قسمة على $0$. لكن $\frac1t$ متصلة على $]0,+\infty[$ إذن لها دوال أصلية هناك.</p>
<div class="su-def"><p><strong>تعريف.</strong> دالة <strong>اللوغاريتم النبيري</strong> $\ln$ هي الدالة الأصلية الوحيدة للدالة $t\mapsto\frac1t$ على $]0,+\infty[$ التي تنعدم في $1$: $$(\ln x)'=\frac1x\quad(x\gt0)\qquad,\qquad\ln1=0.$$</p></div>
<p><strong>لماذا «الوحيدة»؟</strong> دالتان أصليتان لـ$\frac1t$ تختلفان بثابتة. الشرط $\ln1=0$ يحدد هذه الثابتة.</p>
<aside class="su-focus" data-kind="cond"><p>$\ln(u(x))$ معرفة إذا وفقط إذا كان $u(x)\gt0$. حدد المجال دائما <strong>قبل</strong> الحساب.</p></aside>
<p><strong>مثال.</strong> $\ln(5-x)$ معرفة إذا كان $5-x\gt0$ أي على $]-\infty,5[$.</p>`),
    child: L(
R`<p>L’image du professeur : la <strong>vache</strong> $F$ donne le <strong>lait</strong> $f$ quand on dérive. Ici le lait est $\frac1x$. Quelle vache le donne ? $\ln x$.</p><p>Toutes les vaches $\ln x+c$ donnent le même lait. On choisit celle qui vaut $0$ en $1$.</p>`,
R`<p>The teacher’s picture: the <strong>cow</strong> $F$ gives the <strong>milk</strong> $f$ when we differentiate. Here the milk is $\frac1x$. Which cow gives it? $\ln x$.</p><p>Every cow $\ln x+c$ gives the same milk. We choose the one that equals $0$ at $1$.</p>`,
R`<p>صورة الأستاذ: <strong>البقرة</strong> $F$ تعطي <strong>الحليب</strong> $f$ عند الاشتقاق. الحليب هنا هو $\frac1x$. أي بقرة تعطيه؟ $\ln x$.</p><p>كل الأبقار $\ln x+c$ تعطي نفس الحليب. نختار التي تساوي $0$ في $1$.</p>`),
    alt: [alt('steps', R`<ol><li>Repère ce qui est <strong>dans</strong> le $\ln$ : c’est $u(x)$.</li><li>Écris $u(x)\gt0$ (strictement).</li><li>Résous, puis fais l’intersection s’il y a plusieurs $\ln$.</li></ol>`, R`<ol><li>Find what is <strong>inside</strong> the $\ln$: it is $u(x)$.</li><li>Write $u(x)\gt0$ (strictly).</li><li>Solve, then take the intersection if there are several $\ln$.</li></ol>`, R`<ol><li>حدد ما <strong>بداخل</strong> $\ln$: إنه $u(x)$.</li><li>اكتب $u(x)\gt0$ (قطعا).</li><li>حل، ثم خذ التقاطع إذا كان هناك أكثر من $\ln$.</li></ol>`)],
    stages: {
      understand: [
        q('n1-u1', 1, s1, L('Sur quel ensemble $\\ln$ est-elle définie ?', 'On which set is $\\ln$ defined?', 'على أي مجموعة تكون $\\ln$ معرفة؟'), '$]0,+\\infty[$', [
          ['$\\mathbb R$', L('$\\frac1t$ n’existe pas en $0$ : la primitive est prise sur les nombres strictement positifs.', '$\\frac1t$ does not exist at $0$: the primitive is taken on the strictly positive numbers.', '$\\frac1t$ غير معرفة في $0$: تؤخذ الدالة الأصلية على الأعداد الموجبة قطعا.'), 'domaine'],
          ['$[0,+\\infty[$', L('$0$ est exclu : $\\ln x$ part vers $-\\infty$ quand $x\\to0^+$.', '$0$ is excluded: $\\ln x$ goes to $-\\infty$ when $x\\to0^+$.', '$0$ مستثنى: $\\ln x$ تؤول إلى $-\\infty$ عندما $x\\to0^+$.'), 'domaine'],
          ['$\\mathbb R^*$', L('Les négatifs ne conviennent pas : $\\ln(-2)$ n’existe pas.', 'Negative numbers do not work: $\\ln(-2)$ does not exist.', 'الأعداد السالبة لا تصلح: $\\ln(-2)$ غير موجود.'), 'domaine']],
          L('$\\ln$ est la primitive de $\\frac1t$ sur $]0,+\\infty[$ : c’est son domaine.', '$\\ln$ is the primitive of $\\frac1t$ on $]0,+\\infty[$: this is its domain.', '$\\ln$ دالة أصلية لـ$\\frac1t$ على $]0,+\\infty[$: وهو مجالها.')),
        q('n1-u2', 1, s1, L('Que vaut $\\ln1$ ?', 'What is $\\ln1$?', 'ما قيمة $\\ln1$؟'), '$0$', [
          ['$1$', L('C’est $\\ln e$ qui vaut $1$.', 'It is $\\ln e$ that equals $1$.', '$\\ln e$ هي التي تساوي $1$.'), 'defln'],
          ['$e$', L('$e$ est le nombre dont le logarithme vaut $1$, pas une valeur en $1$.', '$e$ is the number whose logarithm is $1$, not a value at $1$.', '$e$ هو العدد الذي لوغاريتمه $1$ وليس القيمة في $1$.'), 'defln'],
          [L('Elle n’existe pas', 'It does not exist', 'غير موجودة'), L('$1\\gt0$, donc $\\ln1$ existe.', '$1\\gt0$, so $\\ln1$ exists.', '$1\\gt0$ إذن $\\ln1$ موجودة.'), 'domaine']],
          L('Par définition, $\\ln$ s’annule en $1$ : $\\ln1=0$.', 'By definition, $\\ln$ is zero at $1$: $\\ln1=0$.', 'حسب التعريف تنعدم $\\ln$ في $1$: $\\ln1=0$.')),
        q('n1-u3', 1, s1, L('$\\ln$ est une primitive de quelle fonction ?', '$\\ln$ is a primitive of which function?', '$\\ln$ دالة أصلية لأي دالة؟'), '$x\\mapsto\\frac1x$', [
          ['$x\\mapsto-\\frac1{x^2}$', L('$-\\frac1{x^2}$ est la dérivée de $\\frac1x$ : tu as dérivé une fois de trop.', '$-\\frac1{x^2}$ is the derivative of $\\frac1x$: you differentiated once too many.', '$-\\frac1{x^2}$ هي مشتقة $\\frac1x$: اشتققت مرة زائدة.'), 'defln'],
          ['$x\\mapsto x$', L('Une primitive de $x$ est $\\frac{x^2}2$.', 'A primitive of $x$ is $\\frac{x^2}2$.', 'دالة أصلية لـ$x$ هي $\\frac{x^2}2$.'), 'defln'],
          ['$x\\mapsto\\frac1{x^2}$', L('Une primitive de $\\frac1{x^2}$ est $-\\frac1x$.', 'A primitive of $\\frac1{x^2}$ is $-\\frac1x$.', 'دالة أصلية لـ$\\frac1{x^2}$ هي $-\\frac1x$.'), 'defln']],
          L('$(\\ln x)\'=\\frac1x$ : $\\ln$ est une primitive de $x\\mapsto\\frac1x$ sur $]0,+\\infty[$.', '$(\\ln x)\'=\\frac1x$: $\\ln$ is a primitive of $x\\mapsto\\frac1x$ on $]0,+\\infty[$.', '$(\\ln x)\'=\\frac1x$: إذن $\\ln$ دالة أصلية لـ$x\\mapsto\\frac1x$ على $]0,+\\infty[$.'))],
      apply: [
        q('n1-a1', 2, s1, L('Détermine le domaine de $f(x)=\\ln(2x-6)$.', 'Find the domain of $f(x)=\\ln(2x-6)$.', 'حدد مجال $f(x)=\\ln(2x-6)$.'), '$]3,+\\infty[$', [
          ['$]0,+\\infty[$', L('C’est $2x-6$ qui doit être strictement positif, pas $x$.', 'It is $2x-6$ that must be strictly positive, not $x$.', '$2x-6$ هو الذي يجب أن يكون موجبا قطعا وليس $x$.'), 'domaine'],
          ['$[3,+\\infty[$', L('En $x=3$ on aurait $\\ln0$, qui n’existe pas.', 'At $x=3$ we would have $\\ln0$, which does not exist.', 'عند $x=3$ نحصل على $\\ln0$ وهو غير موجود.'), 'domaine'],
          ['$]6,+\\infty[$', L('Tu as oublié de diviser par $2$.', 'You forgot to divide by $2$.', 'نسيت القسمة على $2$.'), 'calc']],
          L('$2x-6\\gt0\\iff x\\gt3$. Le domaine est $]3,+\\infty[$.', '$2x-6\\gt0\\iff x\\gt3$. The domain is $]3,+\\infty[$.', '$2x-6\\gt0\\iff x\\gt3$. المجال هو $]3,+\\infty[$.'),
          [L('Que doit vérifier ce qui est écrit dans le $\\ln$ ?', 'What must the expression inside the $\\ln$ satisfy?', 'ما الشرط على ما بداخل $\\ln$؟'), L('L’inégalité est stricte.', 'The inequality is strict.', 'المتفاوتة قطعية.')],
          [[L('Condition', 'Condition', 'الشرط'), L('Écris $2x-6\\gt0$.', 'Write $2x-6\\gt0$.', 'اكتب $2x-6\\gt0$.')], [L('Résoudre', 'Solve', 'الحل'), L('Isole $x$ ; diviser par $2$ garde le sens.', 'Isolate $x$; dividing by $2$ keeps the direction.', 'اعزل $x$؛ القسمة على $2$ تحافظ على المنحى.')]]),
        q('n1-a2', 2, s1, L('Quelle est la primitive $F$ de $x\\mapsto\\frac1x$ sur $]0,+\\infty[$ telle que $F(1)=5$ ?', 'Which primitive $F$ of $x\\mapsto\\frac1x$ on $]0,+\\infty[$ satisfies $F(1)=5$?', 'ما الدالة الأصلية $F$ لـ$x\\mapsto\\frac1x$ على $]0,+\\infty[$ بحيث $F(1)=5$؟'), '$F(x)=\\ln x+5$', [
          ['$F(x)=5\\ln x$', L('Alors $F(1)=0$, et sa dérivée est $\\frac5x$.', 'Then $F(1)=0$, and its derivative is $\\frac5x$.', 'عندئذ $F(1)=0$ ومشتقتها $\\frac5x$.'), 'defln'],
          ['$F(x)=\\ln(x+5)$', L('Sa dérivée est $\\frac1{x+5}$ : la constante s’ajoute dehors.', 'Its derivative is $\\frac1{x+5}$: the constant is added outside.', 'مشتقتها $\\frac1{x+5}$: الثابتة تضاف خارج $\\ln$.'), 'defln'],
          ['$F(x)=\\ln x-5$', L('Alors $F(1)=-5$.', 'Then $F(1)=-5$.', 'عندئذ $F(1)=-5$.'), 'signe']],
          L('Toute primitive s’écrit $\\ln x+c$. $F(1)=0+c=5$, donc $F(x)=\\ln x+5$.', 'Every primitive is $\\ln x+c$. $F(1)=0+c=5$, so $F(x)=\\ln x+5$.', 'كل دالة أصلية تكتب $\\ln x+c$. ولدينا $F(1)=0+c=5$ إذن $F(x)=\\ln x+5$.'),
          [L('Deux primitives diffèrent d’une constante.', 'Two primitives differ by a constant.', 'دالتان أصليتان تختلفان بثابتة.'), L('Utilise $\\ln1=0$ pour trouver la constante.', 'Use $\\ln1=0$ to find the constant.', 'استعمل $\\ln1=0$ لإيجاد الثابتة.')],
          [[L('Forme générale', 'General form', 'الشكل العام'), L('Écris $F(x)=\\ln x+c$.', 'Write $F(x)=\\ln x+c$.', 'اكتب $F(x)=\\ln x+c$.')], [L('Constante', 'Constant', 'الثابتة'), L('Remplace $x$ par $1$.', 'Replace $x$ by $1$.', 'عوض $x$ بـ$1$.')]])],
      mastery: [
        q('n1-m1', 3, s1, L('Détermine le domaine de $f(x)=\\ln(x^2-4)$.', 'Find the domain of $f(x)=\\ln(x^2-4)$.', 'حدد مجال $f(x)=\\ln(x^2-4)$.'), '$]-\\infty,-2[\\,\\cup\\,]2,+\\infty[$', [
          ['$]2,+\\infty[$', L('$x=-3$ convient aussi : $9-4=5\\gt0$.', '$x=-3$ works too: $9-4=5\\gt0$.', '$x=-3$ تصلح أيضا: $9-4=5\\gt0$.'), 'domaine'],
          ['$]-2,2[$', L('Entre les racines, $x^2-4$ est négatif.', 'Between the roots, $x^2-4$ is negative.', 'بين الجذرين يكون $x^2-4$ سالبا.'), 'signe'],
          ['$\\mathbb R\\setminus\\{-2,2\\}$', L('Il faut $x^2-4\\gt0$, pas seulement $x^2-4\\neq0$.', 'We need $x^2-4\\gt0$, not only $x^2-4\\neq0$.', 'يجب $x^2-4\\gt0$ وليس فقط $x^2-4\\neq0$.'), 'domaine']],
          L('$x^2-4=(x-2)(x+2)$ est strictement positif à l’extérieur des racines : $]-\\infty,-2[\\,\\cup\\,]2,+\\infty[$.', '$x^2-4=(x-2)(x+2)$ is strictly positive outside the roots: $]-\\infty,-2[\\,\\cup\\,]2,+\\infty[$.', '$x^2-4=(x-2)(x+2)$ موجب قطعا خارج الجذرين: $]-\\infty,-2[\\,\\cup\\,]2,+\\infty[$.'),
          [L('Factorise ce qui est dans le $\\ln$.', 'Factorise what is inside the $\\ln$.', 'عمل ما بداخل $\\ln$.')], [[L('Signe', 'Sign', 'الإشارة'), L('Dresse le tableau de signe de $(x-2)(x+2)$.', 'Draw the sign table of $(x-2)(x+2)$.', 'أنجز جدول إشارة $(x-2)(x+2)$.')], [L('Conclure', 'Conclude', 'الاستنتاج'), L('Garde les zones où le signe est $+$.', 'Keep the zones where the sign is $+$.', 'احتفظ بالمناطق حيث الإشارة $+$.')]]),
        q('n1-m2', 3, s1, L('Détermine le domaine de $f(x)=\\ln x+\\ln(4-x)$.', 'Find the domain of $f(x)=\\ln x+\\ln(4-x)$.', 'حدد مجال $f(x)=\\ln x+\\ln(4-x)$.'), '$]0,4[$', [
          ['$]0,+\\infty[$', L('Tu as oublié la condition du second $\\ln$.', 'You forgot the condition of the second $\\ln$.', 'نسيت شرط $\\ln$ الثانية.'), 'domaine'],
          ['$]-\\infty,4[$', L('Tu as oublié la condition $x\\gt0$.', 'You forgot the condition $x\\gt0$.', 'نسيت الشرط $x\\gt0$.'), 'domaine'],
          ['$[0,4]$', L('Aux bornes on aurait $\\ln0$.', 'At the ends we would have $\\ln0$.', 'عند الطرفين نحصل على $\\ln0$.'), 'domaine']],
          L('Il faut $x\\gt0$ <strong>et</strong> $4-x\\gt0$, donc $x\\in\\,]0,4[$, c’est-à-dire $]0,4[$.', 'We need $x\\gt0$ <strong>and</strong> $4-x\\gt0$, so $x$ is in $]0,4[$.', 'يجب $x\\gt0$ <strong>و</strong>$4-x\\gt0$ إذن $x$ ينتمي إلى $]0,4[$.'),
          [L('Chaque $\\ln$ impose sa propre condition.', 'Each $\\ln$ has its own condition.', 'لكل $\\ln$ شرطها الخاص.')], [[L('Conditions', 'Conditions', 'الشروط'), L('Écris les deux conditions.', 'Write both conditions.', 'اكتب الشرطين.')], [L('Intersection', 'Intersection', 'التقاطع'), L('Les deux doivent être vraies en même temps.', 'Both must be true at the same time.', 'يجب أن يتحققا معا.')]])]
    }
  };
  review('n1', [
    ['definition', L('Définition de $\\ln$', 'Definition of $\\ln$', 'تعريف $\\ln$'), L('L’unique primitive de $\\frac1x$ sur $]0,+\\infty[$ qui s’annule en $1$.', 'The only primitive of $\\frac1x$ on $]0,+\\infty[$ that is zero at $1$.', 'الدالة الأصلية الوحيدة لـ$\\frac1x$ على $]0,+\\infty[$ التي تنعدم في $1$.')],
    ['condition', L('Quand $\\ln(u(x))$ existe-t-il ?', 'When does $\\ln(u(x))$ exist?', 'متى تكون $\\ln(u(x))$ معرفة؟'), '$u(x)\\gt0$'],
    ['property', L('Primitives de $\\frac1x$ sur $]0,+\\infty[$', 'Primitives of $\\frac1x$ on $]0,+\\infty[$', 'الدوال الأصلية لـ$\\frac1x$ على $]0,+\\infty[$'), '$\\ln x+c$']], [
    ['definition', L('Donne la définition de $\\ln$ et son domaine.', 'Give the definition of $\\ln$ and its domain.', 'أعط تعريف $\\ln$ ومجالها.'), L('Primitive de $\\frac1x$ sur $]0,+\\infty[$, nulle en $1$. Domaine : $]0,+\\infty[$.', 'Primitive of $\\frac1x$ on $]0,+\\infty[$, zero at $1$. Domain: $]0,+\\infty[$.', 'دالة أصلية لـ$\\frac1x$ على $]0,+\\infty[$ تنعدم في $1$. المجال: $]0,+\\infty[$.')],
    ['reasoning', L('Pourquoi faut-il préciser $\\ln1=0$ ?', 'Why do we need to say $\\ln1=0$?', 'لماذا يجب تحديد $\\ln1=0$؟'), L('$\\frac1x$ a une infinité de primitives, $\\ln x+c$. Cette valeur en choisit une seule.', '$\\frac1x$ has infinitely many primitives, $\\ln x+c$. This value picks only one.', 'للدالة $\\frac1x$ ما لا نهاية من الدوال الأصلية $\\ln x+c$. هذه القيمة تختار واحدة فقط.')],
    ['relation', L('Comment trouver le domaine d’une somme de deux $\\ln$ ?', 'How do you find the domain of a sum of two $\\ln$?', 'كيف نجد مجال مجموع دالتي $\\ln$؟'), L('On écrit une condition stricte pour chacun, puis on prend l’intersection.', 'Write one strict condition for each, then take the intersection.', 'نكتب شرطا قطعيا لكل واحدة ثم نأخذ التقاطع.')]]);

  /* ───────── n2 · propriétés algébriques ───────── */
  const s2 = L('Transformer une expression avec $\\ln$', 'Transform an expression with $\\ln$', 'تحويل تعبير يتضمن $\\ln$');
  S.concepts.n2 = {
    sci: L(
R`<div class="su-key"><p><strong>Propriétés.</strong> Pour tous $x\gt0$ et $y\gt0$ :</p><ol><li>$\ln(xy)=\ln x+\ln y$ ;</li><li>$\ln\left(\frac xy\right)=\ln x-\ln y$ ;</li><li>$\ln\left(\frac1x\right)=-\ln x$ ;</li><li>$\ln(x^r)=r\ln x$ pour tout $r\in\mathbb Q$ ;</li><li>$\ln\left(\prod_{k=1}^nx_k\right)=\sum_{k=1}^n\ln x_k$ si tous les $x_k\gt0$.</li></ol></div>
<p><strong>D’où vient la première ?</strong> Fixe $y\gt0$ et pose $h(x)=\ln(xy)-\ln x$. Alors $h'(x)=\frac{y}{xy}-\frac1x=0$ : $h$ est constante sur $]0,+\infty[$. En $x=1$, $h(1)=\ln y$. Donc $\ln(xy)=\ln x+\ln y$. Les autres s’en déduisent : avec $y=\frac1x$, $0=\ln1=\ln x+\ln\frac1x$.</p>
<p><strong>Cas utile.</strong> $\ln\sqrt x=\frac12\ln x$, car $\sqrt x=x^{\frac12}$.</p>
<aside class="su-focus" data-kind="mistake"><p>$\ln(x+y)$ ne se simplifie pas. Et $\ln x\times\ln y$ n’est pas $\ln(xy)$.</p></aside>`,
R`<div class="su-key"><p><strong>Properties.</strong> For all $x\gt0$ and $y\gt0$:</p><ol><li>$\ln(xy)=\ln x+\ln y$;</li><li>$\ln\left(\frac xy\right)=\ln x-\ln y$;</li><li>$\ln\left(\frac1x\right)=-\ln x$;</li><li>$\ln(x^r)=r\ln x$ for every $r\in\mathbb Q$;</li><li>$\ln\left(\prod_{k=1}^nx_k\right)=\sum_{k=1}^n\ln x_k$ if every $x_k\gt0$.</li></ol></div>
<p><strong>Where does the first come from?</strong> Fix $y\gt0$ and let $h(x)=\ln(xy)-\ln x$. Then $h'(x)=\frac{y}{xy}-\frac1x=0$: $h$ is constant on $]0,+\infty[$. At $x=1$, $h(1)=\ln y$. So $\ln(xy)=\ln x+\ln y$. The others follow: with $y=\frac1x$, $0=\ln1=\ln x+\ln\frac1x$.</p>
<p><strong>Useful case.</strong> $\ln\sqrt x=\frac12\ln x$, because $\sqrt x=x^{\frac12}$.</p>
<aside class="su-focus" data-kind="mistake"><p>$\ln(x+y)$ does not simplify. And $\ln x\times\ln y$ is not $\ln(xy)$.</p></aside>`,
R`<div class="su-key"><p><strong>خاصيات.</strong> لكل $x\gt0$ و$y\gt0$:</p><ol><li>$\ln(xy)=\ln x+\ln y$؛</li><li>$\ln\left(\frac xy\right)=\ln x-\ln y$؛</li><li>$\ln\left(\frac1x\right)=-\ln x$؛</li><li>$\ln(x^r)=r\ln x$ لكل $r\in\mathbb Q$؛</li><li>$\ln\left(\prod_{k=1}^nx_k\right)=\sum_{k=1}^n\ln x_k$ إذا كانت كل $x_k\gt0$.</li></ol></div>
<p><strong>من أين تأتي الأولى؟</strong> ثبت $y\gt0$ وضع $h(x)=\ln(xy)-\ln x$. لدينا $h'(x)=\frac{y}{xy}-\frac1x=0$: إذن $h$ ثابتة على $]0,+\infty[$. عند $x=1$: $h(1)=\ln y$. إذن $\ln(xy)=\ln x+\ln y$. والباقي يستنتج: مع $y=\frac1x$ نجد $0=\ln1=\ln x+\ln\frac1x$.</p>
<p><strong>حالة مفيدة.</strong> $\ln\sqrt x=\frac12\ln x$ لأن $\sqrt x=x^{\frac12}$.</p>
<aside class="su-focus" data-kind="mistake"><p>$\ln(x+y)$ لا تبسط. و$\ln x\times\ln y$ ليست $\ln(xy)$.</p></aside>`),
    child: L(
R`<p>$\ln$ est une machine qui <strong>baisse d’un niveau</strong> : une multiplication entre, une addition sort. Une division entre, une soustraction sort. Une puissance entre, un simple facteur sort.</p><p>Une addition entre ? La machine ne sait rien faire.</p>`,
R`<p>$\ln$ is a machine that goes <strong>one level down</strong>: a multiplication goes in, an addition comes out. A division goes in, a subtraction comes out. A power goes in, a simple factor comes out.</p><p>An addition goes in? The machine can do nothing.</p>`,
R`<p>$\ln$ آلة <strong>تنزل درجة</strong>: يدخل ضرب فيخرج جمع. تدخل قسمة فيخرج طرح. تدخل قوة فيخرج معامل بسيط.</p><p>يدخل جمع؟ الآلة لا تستطيع شيئا.</p>`),
    alt: [alt('example', R`<p>$\ln48$ avec $\ln2$ et $\ln3$ : $48=2^4\times3$, donc $\ln48=4\ln2+\ln3$. On décompose <strong>d’abord</strong> le nombre en facteurs premiers.</p>`, R`<p>$\ln48$ with $\ln2$ and $\ln3$: $48=2^4\times3$, so $\ln48=4\ln2+\ln3$. <strong>First</strong> write the number with prime factors.</p>`, R`<p>$\ln48$ بدلالة $\ln2$ و$\ln3$: $48=2^4\times3$ إذن $\ln48=4\ln2+\ln3$. <strong>أولا</strong> نفكك العدد إلى عوامل أولية.</p>`)],
    stages: {
      understand: [
        q('n2-u1', 1, s2, L('$\\ln6$ est égal à…', '$\\ln6$ is equal to…', '$\\ln6$ يساوي…'), '$\\ln2+\\ln3$', [
          ['$\\ln2\\times\\ln3$', L('Le produit est dans le $\\ln$ ; dehors il devient une somme.', 'The product is inside the $\\ln$; outside it becomes a sum.', 'الجداء بداخل $\\ln$؛ وخارجها يصير مجموعا.'), 'prodsum'],
          ['$\\ln5+\\ln1$', L('$\\ln5+\\ln1=\\ln5$. On multiplie les nombres, on ne les ajoute pas.', '$\\ln5+\\ln1=\\ln5$. The numbers are multiplied, not added.', '$\\ln5+\\ln1=\\ln5$. نضرب الأعداد ولا نجمعها.'), 'prodsum'],
          ['$\\ln12-\\ln6$', L('$\\ln12-\\ln6=\\ln2$.', '$\\ln12-\\ln6=\\ln2$.', '$\\ln12-\\ln6=\\ln2$.'), 'calc']],
          L('$6=2\\times3$, donc $\\ln6=\\ln2+\\ln3$.', '$6=2\\times3$, so $\\ln6=\\ln2+\\ln3$.', '$6=2\\times3$ إذن $\\ln6=\\ln2+\\ln3$.')),
        q('n2-u2', 1, s2, L('Pour $x\\gt0$, $\\ln\\left(\\frac1x\\right)$ est égal à…', 'For $x\\gt0$, $\\ln\\left(\\frac1x\\right)$ is equal to…', 'من أجل $x\\gt0$، $\\ln\\left(\\frac1x\\right)$ يساوي…'), '$-\\ln x$', [
          ['$\\frac1{\\ln x}$', L('L’inverse est dans le $\\ln$, pas dehors.', 'The inverse is inside the $\\ln$, not outside.', 'المقلوب بداخل $\\ln$ وليس خارجها.'), 'prodsum'],
          ['$\\ln x-1$', L('$\\ln1$ vaut $0$, pas $1$, et l’ordre est inversé.', '$\\ln1$ is $0$, not $1$, and the order is reversed.', '$\\ln1$ تساوي $0$ وليس $1$ والترتيب معكوس.'), 'defln'],
          ['$1-\\ln x$', L('$\\ln1-\\ln x$ : remplace $\\ln1$ par sa vraie valeur.', '$\\ln1-\\ln x$: replace $\\ln1$ by its true value.', '$\\ln1-\\ln x$: عوض $\\ln1$ بقيمتها الصحيحة.'), 'defln']],
          L('$\\ln\\left(\\frac1x\\right)=\\ln1-\\ln x=-\\ln x$.', '$\\ln\\left(\\frac1x\\right)=\\ln1-\\ln x=-\\ln x$.', '$\\ln\\left(\\frac1x\\right)=\\ln1-\\ln x=-\\ln x$.')),
        q('n2-u3', 1, s2, L('Quelle égalité est <strong>fausse</strong> en général ($x,y\\gt0$) ?', 'Which equality is <strong>false</strong> in general ($x,y\\gt0$)?', 'أي متساوية <strong>خاطئة</strong> عموما ($x,y\\gt0$)؟'), '$\\ln(x+y)=\\ln x+\\ln y$', [
          ['$\\ln(xy)=\\ln x+\\ln y$', L('Celle-ci est vraie : c’est la propriété de base.', 'This one is true: it is the basic property.', 'هذه صحيحة: إنها الخاصية الأساسية.'), 'prodsum'],
          ['$\\ln\\left(\\frac xy\\right)=\\ln x-\\ln y$', L('Celle-ci est vraie.', 'This one is true.', 'هذه صحيحة.'), 'prodsum'],
          ['$\\ln(x^3)=3\\ln x$', L('Celle-ci est vraie : l’exposant sort en facteur.', 'This one is true: the exponent comes out as a factor.', 'هذه صحيحة: الأس يخرج كمعامل.'), 'prodsum']],
          L('Avec $x=y=1$ : $\\ln2\\neq0+0$. Donc $\\ln(x+y)=\\ln x+\\ln y$ est fausse.', 'With $x=y=1$: $\\ln2\\neq0+0$. So $\\ln(x+y)=\\ln x+\\ln y$ is false.', 'مع $x=y=1$: $\\ln2\\neq0+0$. إذن $\\ln(x+y)=\\ln x+\\ln y$ خاطئة.'))],
      apply: [
        q('n2-a1', 2, s2, L('Simplifie $A=\\ln8+\\ln\\frac12-\\ln2$.', 'Simplify $A=\\ln8+\\ln\\frac12-\\ln2$.', 'بسط $A=\\ln8+\\ln\\frac12-\\ln2$.'), '$\\ln2$', [
          ['$3\\ln2$', L('Tu as oublié les deux derniers termes : $-\\ln2-\\ln2$.', 'You forgot the last two terms: $-\\ln2-\\ln2$.', 'نسيت الحدين الأخيرين: $-\\ln2-\\ln2$.'), 'calc'],
          ['$5\\ln2$', L('$\\ln\\frac12$ et $-\\ln2$ sont négatifs : ils se retranchent.', '$\\ln\\frac12$ and $-\\ln2$ are negative: subtract them.', '$\\ln\\frac12$ و$-\\ln2$ سالبان: يطرحان.'), 'signe'],
          ['$\\ln\\frac{13}2$', L('Tu as calculé $8+\\frac12-2$ : une somme de $\\ln$ est le $\\ln$ d’un produit.', 'You computed $8+\\frac12-2$: a sum of $\\ln$ is the $\\ln$ of a product.', 'حسبت $8+\\frac12-2$: مجموع $\\ln$ هو $\\ln$ لجداء.'), 'prodsum']],
          L('$A=3\\ln2-\\ln2-\\ln2=\\ln2$.', '$A=3\\ln2-\\ln2-\\ln2=\\ln2$.', '$A=3\\ln2-\\ln2-\\ln2=\\ln2$.'),
          [L('Écris $8$ comme une puissance de $2$.', 'Write $8$ as a power of $2$.', 'اكتب $8$ على شكل قوة لـ$2$.'), L('Que devient le logarithme d’un inverse ?', 'What happens to the logarithm of an inverse?', 'ماذا يصبح لوغاريتم مقلوب؟')],
          [[L('Réécrire', 'Rewrite', 'إعادة الكتابة'), L('$8=2^3$ et $\\frac12=2^{-1}$.', '$8=2^3$ and $\\frac12=2^{-1}$.', '$8=2^3$ و$\\frac12=2^{-1}$.')], [L('Compter', 'Count', 'العد'), L('Additionne les exposants : $3-1-1$.', 'Add the exponents: $3-1-1$.', 'اجمع الأسس: $3-1-1$.')]]),
        q('n2-a2', 2, s2, L('Pour $x\\gt0$, simplifie $\\ln(x^2\\sqrt x)$.', 'For $x\\gt0$, simplify $\\ln(x^2\\sqrt x)$.', 'من أجل $x\\gt0$ بسط $\\ln(x^2\\sqrt x)$.'), '$\\frac52\\ln x$', [
          ['$\\ln x$', L('Tu as multiplié les exposants $2$ et $\\frac12$ : pour un produit, on les ajoute.', 'You multiplied the exponents $2$ and $\\frac12$: for a product, add them.', 'ضربت الأسين $2$ و$\\frac12$: في الجداء نجمعهما.'), 'prodsum'],
          ['$\\frac32\\ln x$', L('$2+\\frac12$ ne fait pas $\\frac32$.', '$2+\\frac12$ is not $\\frac32$.', '$2+\\frac12$ لا يساوي $\\frac32$.'), 'calc'],
          ['$5\\ln x$', L('$\\sqrt x$ a pour exposant $\\frac12$ : vérifie la somme.', '$\\sqrt x$ has exponent $\\frac12$: check the sum.', 'أس $\\sqrt x$ هو $\\frac12$: تحقق من المجموع.'), 'calc']],
          L('$\\ln(x^2\\sqrt x)=2\\ln x+\\frac12\\ln x=\\frac52\\ln x$.', '$\\ln(x^2\\sqrt x)=2\\ln x+\\frac12\\ln x=\\frac52\\ln x$.', '$\\ln(x^2\\sqrt x)=2\\ln x+\\frac12\\ln x=\\frac52\\ln x$.'),
          [L('Sépare le produit en deux logarithmes.', 'Split the product into two logarithms.', 'افصل الجداء إلى لوغاريتمين.'), L('$\\sqrt x$ est une puissance de $x$.', '$\\sqrt x$ is a power of $x$.', '$\\sqrt x$ قوة لـ$x$.')],
          [[L('Produit', 'Product', 'الجداء'), L('$\\ln(x^2)+\\ln(\\sqrt x)$.', '$\\ln(x^2)+\\ln(\\sqrt x)$.', '$\\ln(x^2)+\\ln(\\sqrt x)$.')], [L('Exposants', 'Exponents', 'الأسس'), L('Sors $2$ et $\\frac12$ en facteur, puis ajoute.', 'Take out $2$ and $\\frac12$, then add.', 'أخرج $2$ و$\\frac12$ ثم اجمع.')]])],
      mastery: [
        q('n2-m1', 3, s2, L('On pose $a=\\ln2$ et $b=\\ln3$. Exprime $\\ln72$.', 'Let $a=\\ln2$ and $b=\\ln3$. Express $\\ln72$.', 'نضع $a=\\ln2$ و$b=\\ln3$. عبر عن $\\ln72$.'), '$3a+2b$', [
          ['$2a+3b$', L('C’est $\\ln(4\\times27)=\\ln108$.', 'This is $\\ln(4\\times27)=\\ln108$.', 'هذا $\\ln(4\\times27)=\\ln108$.'), 'calc'],
          ['$6ab$', L('Un produit donne une somme de logarithmes.', 'A product gives a sum of logarithms.', 'الجداء يعطي مجموع لوغاريتمات.'), 'prodsum'],
          ['$5(a+b)$', L('Chaque facteur garde son propre exposant.', 'Each factor keeps its own exponent.', 'كل عامل يحتفظ بأسه.'), 'prodsum']],
          L('$72=2^3\\times3^2$, donc $\\ln72=3a+2b$.', '$72=2^3\\times3^2$, so $\\ln72=3a+2b$.', '$72=2^3\\times3^2$ إذن $\\ln72=3a+2b$.'),
          [L('Décompose $72$ en facteurs premiers.', 'Write $72$ with prime factors.', 'فكك $72$ إلى عوامل أولية.')], [[L('Facteurs', 'Factors', 'العوامل'), L('$72=8\\times9$.', '$72=8\\times9$.', '$72=8\\times9$.')], [L('Logarithme', 'Logarithm', 'اللوغاريتم'), L('Le produit devient une somme, chaque exposant sort.', 'The product becomes a sum, each exponent comes out.', 'الجداء يصير مجموعا وكل أس يخرج.')]]),
        q('n2-m2', 3, s2, L('Pour $x\\lt0$, $\\ln(x^2)$ est égal à…', 'For $x\\lt0$, $\\ln(x^2)$ is equal to…', 'من أجل $x\\lt0$، $\\ln(x^2)$ يساوي…'), '$2\\ln(-x)$', [
          ['$2\\ln x$', L('Ici $x\\lt0$ : $\\ln x$ n’existe pas.', 'Here $x\\lt0$: $\\ln x$ does not exist.', 'هنا $x\\lt0$: $\\ln x$ غير موجودة.'), 'domaine'],
          ['$-2\\ln(-x)$', L('Le signe de $x$ ne change pas le signe de l’exposant.', 'The sign of $x$ does not change the sign of the exponent.', 'إشارة $x$ لا تغير إشارة الأس.'), 'signe'],
          ['$(\\ln x)^2$', L('Le carré est dans le $\\ln$, et $\\ln x$ n’existe pas.', 'The square is inside the $\\ln$, and $\\ln x$ does not exist.', 'المربع بداخل $\\ln$، و$\\ln x$ غير موجودة.'), 'prodsum']],
          L('$x^2=(-x)^2$ avec $-x\\gt0$, donc $\\ln(x^2)=2\\ln(-x)$. En général $\\ln(x^2)=2\\ln|x|$.', '$x^2=(-x)^2$ with $-x\\gt0$, so $\\ln(x^2)=2\\ln(-x)$. In general $\\ln(x^2)=2\\ln|x|$.', '$x^2=(-x)^2$ مع $-x\\gt0$ إذن $\\ln(x^2)=2\\ln(-x)$. وعموما $\\ln(x^2)=2\\ln|x|$.'),
          [L('La règle $\\ln(a^2)=2\\ln a$ demande $a\\gt0$.', 'The rule $\\ln(a^2)=2\\ln a$ needs $a\\gt0$.', 'القاعدة $\\ln(a^2)=2\\ln a$ تتطلب $a\\gt0$.')], [[L('Nombre positif', 'Positive number', 'عدد موجب'), L('Quel nombre positif a le même carré que $x$ ?', 'Which positive number has the same square as $x$?', 'أي عدد موجب له نفس مربع $x$؟')], [L('Règle', 'Rule', 'القاعدة'), L('Applique la règle à ce nombre.', 'Apply the rule to that number.', 'طبق القاعدة على هذا العدد.')]])]
    }
  };
  review('n2', [
    ['property', '$\\ln(xy)$', '$\\ln x+\\ln y\\quad(x,y\\gt0)$'], ['property', '$\\ln(x^r)$', '$r\\ln x\\quad(x\\gt0,\\ r\\in\\mathbb Q)$'],
    ['mistake', L('$\\ln(x+y)=\\ln x+\\ln y$ ?', '$\\ln(x+y)=\\ln x+\\ln y$?', '$\\ln(x+y)=\\ln x+\\ln y$؟'), L('Faux. Seul $\\ln$ d’un <strong>produit</strong> devient une somme.', 'False. Only the $\\ln$ of a <strong>product</strong> becomes a sum.', 'خطأ. $\\ln$ لـ<strong>جداء</strong> فقط تصبح مجموعا.')]], [
    ['relation', L('Écris les quatre règles : produit, quotient, inverse, puissance.', 'Write the four rules: product, quotient, inverse, power.', 'اكتب القواعد الأربع: الجداء، الخارج، المقلوب، القوة.'), '$\\ln(xy)=\\ln x+\\ln y,\\ \\ln\\frac xy=\\ln x-\\ln y,\\ \\ln\\frac1x=-\\ln x,\\ \\ln x^r=r\\ln x$'],
    ['reasoning', L('Comment démontrer $\\ln(xy)=\\ln x+\\ln y$ ?', 'How do you prove $\\ln(xy)=\\ln x+\\ln y$?', 'كيف نبرهن أن $\\ln(xy)=\\ln x+\\ln y$؟'), L('Pour $y$ fixé, $x\\mapsto\\ln(xy)-\\ln x$ a une dérivée nulle : elle est constante, égale à sa valeur en $1$, $\\ln y$.', 'For fixed $y$, $x\\mapsto\\ln(xy)-\\ln x$ has zero derivative: it is constant, equal to its value at $1$, $\\ln y$.', 'من أجل $y$ ثابت، مشتقة $x\\mapsto\\ln(xy)-\\ln x$ منعدمة: إذن هي ثابتة وتساوي قيمتها في $1$ أي $\\ln y$.')],
    ['definition', L('Que devient $\\ln\\sqrt x$ ?', 'What does $\\ln\\sqrt x$ become?', 'ماذا تصبح $\\ln\\sqrt x$؟'), '$\\frac12\\ln x$']]);

  /* ───────── n3 · variations, signe, courbe ───────── */
  const s3 = L('Étudier une fonction avec $\\ln$', 'Study a function with $\\ln$', 'دراسة دالة تتضمن $\\ln$');
  S.concepts.n3 = {
    sci: L(
R`<p>Pour tout $x\gt0$, $(\ln x)'=\frac1x\gt0$. Donc $\ln$ est continue, dérivable et <strong>strictement croissante</strong> sur $]0,+\infty[$.</p>
${S.fig('ln', 'La courbe de $\\ln$ : elle coupe l’axe en $1$ et passe par $(e\\,;1)$.')}
<div class="su-key"><ul><li><strong>Signe :</strong> $\ln x\lt0$ sur $]0,1[$, $\ln1=0$, $\ln x\gt0$ sur $]1,+\infty[$.</li><li><strong>Le nombre $e$ :</strong> $\ln e=1$, avec $e\approx2{,}718$.</li><li><strong>Image :</strong> $\ln(]0,+\infty[)=\mathbb R$.</li></ul></div>
<p><strong>Branches infinies.</strong> $x=0$ est asymptote verticale. En $+\infty$, $\ln x\to+\infty$ et $\frac{\ln x}x\to0$ : branche parabolique de direction $(Ox)$.</p>
<aside class="su-focus" data-kind="mistake"><p>La courbe monte de plus en plus lentement, mais elle <strong>n’a pas</strong> d’asymptote horizontale : $\ln x$ dépasse tous les nombres.</p></aside>
<aside class="su-focus" data-kind="obs"><p>Tangente en $1$ : pente $\frac11=1$, donc $y=x-1$.</p></aside>`,
R`<p>For every $x\gt0$, $(\ln x)'=\frac1x\gt0$. So $\ln$ is continuous, differentiable and <strong>strictly increasing</strong> on $]0,+\infty[$.</p>
${S.fig('ln', 'The curve of $\\ln$: it crosses the axis at $1$ and goes through $(e\\,;1)$.')}
<div class="su-key"><ul><li><strong>Sign:</strong> $\ln x\lt0$ on $]0,1[$, $\ln1=0$, $\ln x\gt0$ on $]1,+\infty[$.</li><li><strong>The number $e$:</strong> $\ln e=1$, with $e\approx2.718$.</li><li><strong>Range:</strong> $\ln(]0,+\infty[)=\mathbb R$.</li></ul></div>
<p><strong>Infinite branches.</strong> $x=0$ is a vertical asymptote. At $+\infty$, $\ln x\to+\infty$ and $\frac{\ln x}x\to0$: parabolic branch in the direction $(Ox)$.</p>
<aside class="su-focus" data-kind="mistake"><p>The curve rises more and more slowly, but it has <strong>no</strong> horizontal asymptote: $\ln x$ goes beyond every number.</p></aside>
<aside class="su-focus" data-kind="obs"><p>Tangent at $1$: slope $\frac11=1$, so $y=x-1$.</p></aside>`,
R`<p>لكل $x\gt0$: $(\ln x)'=\frac1x\gt0$. إذن $\ln$ متصلة وقابلة للاشتقاق و<strong>تزايدية قطعا</strong> على $]0,+\infty[$.</p>
${S.fig('ln', 'منحنى $\\ln$: يقطع المحور في $1$ ويمر من $(e\\,;1)$.')}
<div class="su-key"><ul><li><strong>الإشارة:</strong> $\ln x\lt0$ على $]0,1[$، $\ln1=0$، $\ln x\gt0$ على $]1,+\infty[$.</li><li><strong>العدد $e$:</strong> $\ln e=1$ مع $e\approx2{,}718$.</li><li><strong>الصورة:</strong> $\ln(]0,+\infty[)=\mathbb R$.</li></ul></div>
<p><strong>الفروع اللانهائية.</strong> $x=0$ مقارب عمودي. عند $+\infty$: $\ln x\to+\infty$ و$\frac{\ln x}x\to0$: فرع شلجمي اتجاهه $(Ox)$.</p>
<aside class="su-focus" data-kind="mistake"><p>المنحنى يصعد ببطء متزايد، لكن <strong>ليس له</strong> مقارب أفقي: $\ln x$ تتجاوز كل الأعداد.</p></aside>
<aside class="su-focus" data-kind="obs"><p>المماس في $1$: ميله $\frac11=1$ إذن $y=x-1$.</p></aside>`),
    child: L(
R`<p>Imagine une montagne sans sommet. Au début la pente est raide ($\frac1x$ est grand). Plus tu avances, plus elle est douce. Mais elle monte toujours, et tu finis par dépasser toute hauteur.</p>`,
R`<p>Imagine a mountain with no top. At first the slope is steep ($\frac1x$ is large). The further you go, the gentler it is. But it always rises, and you end up above any height.</p>`,
R`<p>تخيل جبلا بلا قمة. في البداية يكون المنحدر حادا ($\frac1x$ كبير). كلما تقدمت صار ألطف. لكنه يصعد دائما، وستتجاوز في النهاية كل ارتفاع.</p>`),
    alt: [alt('steps', R`<p>Pour étudier $f$ avec un $\ln$ :</p><ol><li>domaine ;</li><li>limites aux bornes ;</li><li>$f'(x)$, réduite au même dénominateur (positif) ;</li><li>signe du numérateur ;</li><li>tableau, puis réponse.</li></ol>`, R`<p>To study $f$ with a $\ln$:</p><ol><li>domain;</li><li>limits at the ends;</li><li>$f'(x)$ over one (positive) denominator;</li><li>sign of the numerator;</li><li>table, then answer.</li></ol>`, R`<p>لدراسة $f$ تتضمن $\ln$:</p><ol><li>المجال؛</li><li>النهايات عند المحدات؛</li><li>$f'(x)$ بمقام موحد (موجب)؛</li><li>إشارة البسط؛</li><li>الجدول ثم الجواب.</li></ol>`)],
    stages: {
      understand: [
        q('n3-u1', 1, s3, L('Sur $]0,+\\infty[$, $\\ln$ est…', 'On $]0,+\\infty[$, $\\ln$ is…', 'على $]0,+\\infty[$، $\\ln$…'), L('strictement croissante', 'strictly increasing', 'تزايدية قطعا'), [
          [L('strictement décroissante', 'strictly decreasing', 'تناقصية قطعا'), L('C’est $\\frac1x$ qui décroît ; elle est la dérivée de $\\ln$ et elle est positive.', 'It is $\\frac1x$ that decreases; it is the derivative of $\\ln$ and it is positive.', '$\\frac1x$ هي التناقصية؛ وهي مشتقة $\\ln$ وموجبة.'), 'etude'],
          [L('décroissante puis croissante', 'decreasing then increasing', 'تناقصية ثم تزايدية'), L('La dérivée $\\frac1x$ ne change pas de signe.', 'The derivative $\\frac1x$ does not change sign.', 'المشتقة $\\frac1x$ لا تغير إشارتها.'), 'etude'],
          [L('constante à partir d’un certain $x$', 'constant from some $x$ on', 'ثابتة ابتداء من قيمة لـ$x$'), L('La dérivée n’est jamais nulle : la courbe monte toujours.', 'The derivative is never zero: the curve always rises.', 'المشتقة لا تنعدم أبدا: المنحنى يصعد دائما.'), 'etude']],
          L('$(\\ln x)\'=\\frac1x\\gt0$ : $\\ln$ est strictement croissante.', '$(\\ln x)\'=\\frac1x\\gt0$: $\\ln$ is strictly increasing.', '$(\\ln x)\'=\\frac1x\\gt0$: إذن $\\ln$ تزايدية قطعا.')),
        q('n3-u2', 1, s3, L('Si $0\\lt x\\lt1$, alors $\\ln x$ est…', 'If $0\\lt x\\lt1$, then $\\ln x$ is…', 'إذا كان $0\\lt x\\lt1$ فإن $\\ln x$…'), L('strictement négatif', 'strictly negative', 'سالب قطعا'), [
          [L('strictement positif', 'strictly positive', 'موجب قطعا'), L('C’est $x$ qui est positif, pas $\\ln x$.', 'It is $x$ that is positive, not $\\ln x$.', '$x$ هو الموجب وليس $\\ln x$.'), 'etude'],
          [L('non défini', 'undefined', 'غير معرف'), L('$x\\gt0$ suffit pour que $\\ln x$ existe.', '$x\\gt0$ is enough for $\\ln x$ to exist.', '$x\\gt0$ كاف لوجود $\\ln x$.'), 'domaine'],
          [L('compris entre 0 et 1', 'between 0 and 1', 'محصور بين 0 و1'), L('Cela arrive pour $x$ entre $1$ et $e$.', 'That happens for $x$ between $1$ and $e$.', 'يحدث ذلك عندما يكون $x$ بين $1$ و$e$.'), 'etude']],
          L('$\\ln$ croît et $\\ln1=0$ : avant $1$, $\\ln x$ est strictement négatif.', '$\\ln$ increases and $\\ln1=0$: before $1$, $\\ln x$ is strictly negative.', '$\\ln$ تزايدية و$\\ln1=0$: قبل $1$ يكون $\\ln x$ سالبا قطعا.')),
        q('n3-u3', 1, s3, L('Quelle est la pente de la tangente à la courbe de $\\ln$ en $x=1$ ?', 'What is the slope of the tangent to the curve of $\\ln$ at $x=1$?', 'ما ميل المماس لمنحنى $\\ln$ عند $x=1$؟'), '$1$', [
          ['$0$', L('$0$ est la valeur $\\ln1$, pas la pente.', '$0$ is the value $\\ln1$, not the slope.', '$0$ هي القيمة $\\ln1$ وليست الميل.'), 'etude'],
          ['$e$', L('La pente est $\\frac1x$ en $x=1$.', 'The slope is $\\frac1x$ at $x=1$.', 'الميل هو $\\frac1x$ عند $x=1$.'), 'defln'],
          ['$-1$', L('$\\frac1x$ est positif : la courbe monte.', '$\\frac1x$ is positive: the curve rises.', '$\\frac1x$ موجب: المنحنى يصعد.'), 'signe']],
          L('La pente est $\\ln\'(1)=\\frac11=1$, donc $1$.', 'The slope is $\\ln\'(1)=\\frac11=1$, so $1$.', 'الميل هو $\\ln\'(1)=\\frac11=1$ أي $1$.'))],
      apply: [
        q('n3-a1', 2, s3, L('Donne l’équation de la tangente à la courbe de $\\ln$ au point d’abscisse $e$.', 'Give the equation of the tangent to the curve of $\\ln$ at the point with abscissa $e$.', 'أعط معادلة المماس لمنحنى $\\ln$ في النقطة ذات الأفصول $e$.'), '$y=\\frac xe$', [
          ['$y=\\frac xe+1$', L('Tu as oublié le terme $-\\frac1e\\times e=-1$.', 'You forgot the term $-\\frac1e\\times e=-1$.', 'نسيت الحد $-\\frac1e\\times e=-1$.'), 'calc'],
          ['$y=x-e+1$', L('La pente en $e$ est $\\frac1e$, pas $1$.', 'The slope at $e$ is $\\frac1e$, not $1$.', 'الميل في $e$ هو $\\frac1e$ وليس $1$.'), 'defln'],
          ['$y=ex$', L('Pente inversée : $\\ln\'(e)=\\frac1e$.', 'Slope upside down: $\\ln\'(e)=\\frac1e$.', 'الميل مقلوب: $\\ln\'(e)=\\frac1e$.'), 'calc']],
          L('$y=\\frac1e(x-e)+\\ln e=\\frac xe-1+1$, soit $y=\\frac xe$.', '$y=\\frac1e(x-e)+\\ln e=\\frac xe-1+1$, that is $y=\\frac xe$.', '$y=\\frac1e(x-e)+\\ln e=\\frac xe-1+1$ أي $y=\\frac xe$.'),
          [L('Formule : $y=f\'(a)(x-a)+f(a)$.', 'Formula: $y=f\'(a)(x-a)+f(a)$.', 'الصيغة: $y=f\'(a)(x-a)+f(a)$.'), L('Combien vaut $\\ln e$ ?', 'What is $\\ln e$?', 'كم تساوي $\\ln e$؟')],
          [[L('Pente', 'Slope', 'الميل'), L('$\\ln\'(e)=\\frac1e$.', '$\\ln\'(e)=\\frac1e$.', '$\\ln\'(e)=\\frac1e$.')], [L('Remplacer', 'Substitute', 'التعويض'), L('Développe $\\frac1e(x-e)+1$.', 'Expand $\\frac1e(x-e)+1$.', 'انشر $\\frac1e(x-e)+1$.')]]),
        q('n3-a2', 2, s3, L('Sur $]0,+\\infty[$, soit $f(x)=x-\\ln x$. Quel est son minimum ?', 'On $]0,+\\infty[$, let $f(x)=x-\\ln x$. What is its minimum?', 'على $]0,+\\infty[$ لتكن $f(x)=x-\\ln x$. ما قيمتها الدنيا؟'), L('$1$, atteint en $x=1$', '$1$, reached at $x=1$', '$1$ عند $x=1$'), [
          [L('$0$, atteint en $x=1$', '$0$, reached at $x=1$', '$0$ عند $x=1$'), L('C’est $f\'$ qui vaut $0$ en $1$. Calcule $f(1)$.', 'It is $f\'$ that equals $0$ at $1$. Compute $f(1)$.', '$f\'$ هي التي تساوي $0$ في $1$. احسب $f(1)$.'), 'etude'],
          [L('$e-1$, atteint en $x=e$', '$e-1$, reached at $x=e$', '$e-1$ عند $x=e$'), L('$f\'(e)=1-\\frac1e\\neq0$.', '$f\'(e)=1-\\frac1e\\neq0$.', '$f\'(e)=1-\\frac1e\\neq0$.'), 'calc'],
          [L('Il n’y en a pas', 'There is none', 'لا توجد'), L('$f\'$ change de signe de $-$ à $+$ : il y a un minimum.', '$f\'$ changes sign from $-$ to $+$: there is a minimum.', '$f\'$ تغير إشارتها من $-$ إلى $+$: توجد قيمة دنيا.'), 'etude']],
          L('$f\'(x)=1-\\frac1x=\\frac{x-1}x$ : négative sur $]0,1[$, positive après. Le minimum est $f(1)=1-0$, donc $1$ en $x=1$.', '$f\'(x)=1-\\frac1x=\\frac{x-1}x$: negative on $]0,1[$, positive after. The minimum is $f(1)=1-0$, so $1$ at $x=1$.', '$f\'(x)=1-\\frac1x=\\frac{x-1}x$: سالبة على $]0,1[$ وموجبة بعدها. القيمة الدنيا هي $f(1)=1-0$ أي $1$ عند $x=1$.'),
          [L('Dérive, puis réduis au même dénominateur.', 'Differentiate, then use one denominator.', 'اشتق ثم وحد المقام.'), L('Le dénominateur $x$ est positif sur le domaine.', 'The denominator $x$ is positive on the domain.', 'المقام $x$ موجب على المجال.')],
          [[L('Dérivée', 'Derivative', 'المشتقة'), L('$f\'(x)=\\frac{x-1}x$.', '$f\'(x)=\\frac{x-1}x$.', '$f\'(x)=\\frac{x-1}x$.')], [L('Tableau', 'Table', 'الجدول'), L('Signe de $x-1$, puis image au point où $f\'$ s’annule.', 'Sign of $x-1$, then the value where $f\'$ is zero.', 'إشارة $x-1$ ثم الصورة حيث تنعدم $f\'$.')]])],
      mastery: [
        q('n3-m1', 3, s3, L('Combien l’équation $\\ln x=2-x$ a-t-elle de solutions ?', 'How many solutions does $\\ln x=2-x$ have?', 'كم عدد حلول المعادلة $\\ln x=2-x$؟'), L('Une seule, dans $]1,2[$', 'Only one, in $]1,2[$', 'حل وحيد في $]1,2[$'), [
          [L('Aucune', 'None', 'لا يوجد حل'), L('$f(x)=\\ln x+x-2$ passe de $-\\infty$ à $+\\infty$ : elle s’annule.', '$f(x)=\\ln x+x-2$ goes from $-\\infty$ to $+\\infty$: it takes the value zero.', '$f(x)=\\ln x+x-2$ تمر من $-\\infty$ إلى $+\\infty$: إذن تنعدم.'), 'etude'],
          [L('Deux', 'Two', 'حلان'), L('$f$ est strictement monotone : elle s’annule une seule fois.', '$f$ is strictly monotonic: it is zero only once.', '$f$ رتيبة قطعا: تنعدم مرة واحدة.'), 'etude'],
          [L('Une seule, dans $]0,1[$', 'Only one, in $]0,1[$', 'حل وحيد في $]0,1[$'), L('$f(1)=-1\\lt0$ : la solution est après $1$.', '$f(1)=-1\\lt0$: the solution is after $1$.', '$f(1)=-1\\lt0$: الحل بعد $1$.'), 'calc']],
          L('$f(x)=\\ln x+x-2$ est continue, $f\'(x)=\\frac1x+1\\gt0$, $f(1)=-1\\lt0$ et $f(2)=\\ln2\\gt0$ : une seule solution, dans $]1,2[$.', '$f(x)=\\ln x+x-2$ is continuous, $f\'(x)=\\frac1x+1\\gt0$, $f(1)=-1\\lt0$ and $f(2)=\\ln2\\gt0$: only one solution, in $]1,2[$.', '$f(x)=\\ln x+x-2$ متصلة، $f\'(x)=\\frac1x+1\\gt0$، $f(1)=-1\\lt0$ و$f(2)=\\ln2\\gt0$: حل وحيد في $]1,2[$.'),
          [L('Ramène l’équation à $f(x)=0$, puis pense au TVI.', 'Write the equation as $f(x)=0$, then think of the IVT.', 'حول المعادلة إلى $f(x)=0$ ثم فكر في مبرهنة القيم الوسيطية.')], [[L('Fonction', 'Function', 'الدالة'), L('Pose $f(x)=\\ln x+x-2$ et dérive.', 'Let $f(x)=\\ln x+x-2$ and differentiate.', 'ضع $f(x)=\\ln x+x-2$ واشتق.')], [L('Encadrer', 'Locate', 'التأطير'), L('Calcule $f(1)$ et $f(2)$.', 'Compute $f(1)$ and $f(2)$.', 'احسب $f(1)$ و$f(2)$.')]]),
        q('n3-m2', 3, s3, L('Quel est le maximum de $f(x)=\\frac{\\ln x}x$ sur $]0,+\\infty[$ ?', 'What is the maximum of $f(x)=\\frac{\\ln x}x$ on $]0,+\\infty[$?', 'ما القيمة القصوى لـ$f(x)=\\frac{\\ln x}x$ على $]0,+\\infty[$؟'), '$\\frac1e$', [
          ['$e$', L('$e$ est l’abscisse du maximum, pas sa valeur.', '$e$ is where the maximum is, not its value.', '$e$ هو أفصول القيمة القصوى وليس قيمتها.'), 'etude'],
          ['$1$', L('$1$ est la valeur de $\\ln e$ ; il reste à diviser par $e$.', '$1$ is the value of $\\ln e$; you still divide by $e$.', '$1$ هي قيمة $\\ln e$؛ بقيت القسمة على $e$.'), 'calc'],
          ['$0$', L('$0$ est la limite en $+\\infty$, pas le maximum.', '$0$ is the limit at $+\\infty$, not the maximum.', '$0$ هي النهاية عند $+\\infty$ وليست القيمة القصوى.'), 'etude']],
          L('$f\'(x)=\\frac{1-\\ln x}{x^2}$ s’annule en $e$ en passant de $+$ à $-$. Le maximum est $f(e)=\\frac1e$.', '$f\'(x)=\\frac{1-\\ln x}{x^2}$ is zero at $e$, going from $+$ to $-$. The maximum is $f(e)=\\frac1e$.', '$f\'(x)=\\frac{1-\\ln x}{x^2}$ تنعدم في $e$ مرورا من $+$ إلى $-$. القيمة القصوى هي $f(e)=\\frac1e$.'),
          [L('Dérive un quotient, puis cherche où le numérateur s’annule.', 'Differentiate a quotient, then find where the numerator is zero.', 'اشتق خارجا ثم ابحث أين ينعدم البسط.')], [[L('Dérivée', 'Derivative', 'المشتقة'), L('$f\'(x)=\\frac{\\frac1x\\times x-\\ln x}{x^2}$.', '$f\'(x)=\\frac{\\frac1x\\times x-\\ln x}{x^2}$.', '$f\'(x)=\\frac{\\frac1x\\times x-\\ln x}{x^2}$.')], [L('Zéro', 'Zero', 'الانعدام'), L('$1-\\ln x=0$ donne $x=e$ ; calcule $f(e)$.', '$1-\\ln x=0$ gives $x=e$; compute $f(e)$.', '$1-\\ln x=0$ تعطي $x=e$؛ احسب $f(e)$.')]])]
    }
  };
  review('n3', [
    ['property', L('Signe de $\\ln x$', 'Sign of $\\ln x$', 'إشارة $\\ln x$'), L('Négatif sur $]0,1[$, nul en $1$, positif sur $]1,+\\infty[$.', 'Negative on $]0,1[$, zero at $1$, positive on $]1,+\\infty[$.', 'سالبة على $]0,1[$، منعدمة في $1$، موجبة على $]1,+\\infty[$.')],
    ['definition', L('Le nombre $e$', 'The number $e$', 'العدد $e$'), L('L’unique réel tel que $\\ln e=1$ ; $e\\approx2{,}718$.', 'The only real number with $\\ln e=1$; $e\\approx2.718$.', 'العدد الحقيقي الوحيد حيث $\\ln e=1$؛ $e\\approx2{,}718$.')],
    ['mistake', L('$\\ln$ a une asymptote horizontale ?', 'Does $\\ln$ have a horizontal asymptote?', 'هل لـ$\\ln$ مقارب أفقي؟'), L('Non : $\\ln x\\to+\\infty$. C’est une branche parabolique de direction $(Ox)$.', 'No: $\\ln x\\to+\\infty$. It is a parabolic branch in the direction $(Ox)$.', 'لا: $\\ln x\\to+\\infty$. إنه فرع شلجمي اتجاهه $(Ox)$.')]], [
    ['reasoning', L('Pourquoi $\\ln$ est-elle strictement croissante ?', 'Why is $\\ln$ strictly increasing?', 'لماذا $\\ln$ تزايدية قطعا؟'), L('Sa dérivée $\\frac1x$ est strictement positive sur $]0,+\\infty[$.', 'Its derivative $\\frac1x$ is strictly positive on $]0,+\\infty[$.', 'مشتقتها $\\frac1x$ موجبة قطعا على $]0,+\\infty[$.')],
    ['definition', L('Décris les deux branches infinies de $\\ln$.', 'Describe the two infinite branches of $\\ln$.', 'صف الفرعين اللانهائيين لـ$\\ln$.'), L('Asymptote verticale $x=0$ ; en $+\\infty$, branche parabolique de direction $(Ox)$.', 'Vertical asymptote $x=0$; at $+\\infty$, parabolic branch in the direction $(Ox)$.', 'مقارب عمودي $x=0$؛ وعند $+\\infty$ فرع شلجمي اتجاهه $(Ox)$.')],
    ['relation', L('Tangente à la courbe de $\\ln$ en $a$', 'Tangent to the curve of $\\ln$ at $a$', 'المماس لمنحنى $\\ln$ في $a$'), '$y=\\frac1a(x-a)+\\ln a$']]);

  /* ───────── n4 · limites usuelles ───────── */
  const s4 = L('Calculer une limite avec $\\ln$', 'Compute a limit with $\\ln$', 'حساب نهاية تتضمن $\\ln$');
  S.concepts.n4 = {
    sci: L(
R`<div class="su-key"><p><strong>Limites usuelles.</strong></p><ol><li>$\displaystyle\lim_{x\to0^+}\ln x=-\infty$ et $\displaystyle\lim_{x\to+\infty}\ln x=+\infty$ ;</li><li>$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x^n}=0$ et $\displaystyle\lim_{x\to0^+}x^n\ln x=0$, pour $n\geq1$ ;</li><li>$\displaystyle\lim_{x\to1}\frac{\ln x}{x-1}=1$ et $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}x=1$.</li></ol></div>
<p><strong>Pourquoi $\frac{\ln x}x\to0$ ?</strong> Pour $x\geq1$, $0\leq\ln x\leq2\sqrt x$ (cahier, application 1). On divise par $x$ : $0\leq\frac{\ln x}x\leq\frac2{\sqrt x}\to0$. Les gendarmes concluent. Puis avec $t=\frac1x$ : $x\ln x=-\frac{\ln t}t\to0$.</p>
<p><strong>Pourquoi $\frac{\ln x}{x-1}\to1$ ?</strong> C’est le taux d’accroissement $\frac{\ln x-\ln1}{x-1}$, donc il tend vers $\ln'(1)=1$.</p>
<p><strong>Plus général.</strong> Pour $\beta\gt0$ et tout réel $\alpha$ : $\frac{(\ln x)^\alpha}{x^\beta}\to0$ en $+\infty$ et $x^\beta|\ln x|^\alpha\to0$ en $0^+$.</p>
<aside class="su-focus" data-kind="exam"><p>Forme indéterminée ? <strong>Factorise</strong> par le terme le plus fort, puis fais apparaître une limite usuelle.</p></aside>`,
R`<div class="su-key"><p><strong>Standard limits.</strong></p><ol><li>$\displaystyle\lim_{x\to0^+}\ln x=-\infty$ and $\displaystyle\lim_{x\to+\infty}\ln x=+\infty$;</li><li>$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x^n}=0$ and $\displaystyle\lim_{x\to0^+}x^n\ln x=0$, for $n\geq1$;</li><li>$\displaystyle\lim_{x\to1}\frac{\ln x}{x-1}=1$ and $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}x=1$.</li></ol></div>
<p><strong>Why $\frac{\ln x}x\to0$?</strong> For $x\geq1$, $0\leq\ln x\leq2\sqrt x$ (notebook, application 1). Divide by $x$: $0\leq\frac{\ln x}x\leq\frac2{\sqrt x}\to0$. The squeeze theorem concludes. Then with $t=\frac1x$: $x\ln x=-\frac{\ln t}t\to0$.</p>
<p><strong>Why $\frac{\ln x}{x-1}\to1$?</strong> It is the rate of change $\frac{\ln x-\ln1}{x-1}$, so it tends to $\ln'(1)=1$.</p>
<p><strong>More general.</strong> For $\beta\gt0$ and any real $\alpha$: $\frac{(\ln x)^\alpha}{x^\beta}\to0$ at $+\infty$ and $x^\beta|\ln x|^\alpha\to0$ at $0^+$.</p>
<aside class="su-focus" data-kind="exam"><p>Indeterminate form? <strong>Factor out</strong> the strongest term, then bring out a standard limit.</p></aside>`,
R`<div class="su-key"><p><strong>نهايات اعتيادية.</strong></p><ol><li>$\displaystyle\lim_{x\to0^+}\ln x=-\infty$ و$\displaystyle\lim_{x\to+\infty}\ln x=+\infty$؛</li><li>$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x^n}=0$ و$\displaystyle\lim_{x\to0^+}x^n\ln x=0$ من أجل $n\geq1$؛</li><li>$\displaystyle\lim_{x\to1}\frac{\ln x}{x-1}=1$ و$\displaystyle\lim_{x\to0}\frac{\ln(1+x)}x=1$.</li></ol></div>
<p><strong>لماذا $\frac{\ln x}x\to0$؟</strong> من أجل $x\geq1$: $0\leq\ln x\leq2\sqrt x$ (الدفتر، التطبيق 1). نقسم على $x$: $0\leq\frac{\ln x}x\leq\frac2{\sqrt x}\to0$. ونستنتج بالتأطير. ثم مع $t=\frac1x$: $x\ln x=-\frac{\ln t}t\to0$.</p>
<p><strong>لماذا $\frac{\ln x}{x-1}\to1$؟</strong> إنه معدل التغير $\frac{\ln x-\ln1}{x-1}$ إذن يؤول إلى $\ln'(1)=1$.</p>
<p><strong>بصفة أعم.</strong> من أجل $\beta\gt0$ وكل عدد حقيقي $\alpha$: $\frac{(\ln x)^\alpha}{x^\beta}\to0$ عند $+\infty$ و$x^\beta|\ln x|^\alpha\to0$ عند $0^+$.</p>
<aside class="su-focus" data-kind="exam"><p>شكل غير محدد؟ <strong>عمل</strong> بالحد الأقوى ثم أظهر نهاية اعتيادية.</p></aside>`),
    child: L(
R`<p>Une course : $\ln x$ marche, $x$ court. Les deux vont à l’infini, mais $\ln x$ prend un retard énorme : le quotient $\frac{\ln x}x$ s’écrase vers $0$.</p><p>Près de $0$, même histoire : $\ln x$ plonge vers $-\infty$, mais $x$ s’écrase plus vite, donc $x\ln x\to0$.</p>`,
R`<p>A race: $\ln x$ walks, $x$ runs. Both go to infinity, but $\ln x$ falls far behind: the quotient $\frac{\ln x}x$ shrinks to $0$.</p><p>Near $0$, same story: $\ln x$ dives to $-\infty$, but $x$ shrinks faster, so $x\ln x\to0$.</p>`,
R`<p>سباق: $\ln x$ تمشي و$x$ يجري. كلاهما يذهب إلى ما لا نهاية، لكن $\ln x$ تتأخر كثيرا: الخارج $\frac{\ln x}x$ يتقلص نحو $0$.</p><p>قرب $0$ نفس القصة: $\ln x$ تهوي نحو $-\infty$ لكن $x$ يتقلص أسرع، إذن $x\ln x\to0$.</p>`),
    alt: [alt('example', R`<p>$x-3\ln x$ en $+\infty$ : forme $\infty-\infty$. On factorise par $x$ : $x\left(1-3\frac{\ln x}x\right)$. La parenthèse tend vers $1$, donc la limite est $+\infty$.</p>`, R`<p>$x-3\ln x$ at $+\infty$: form $\infty-\infty$. Factor out $x$: $x\left(1-3\frac{\ln x}x\right)$. The bracket tends to $1$, so the limit is $+\infty$.</p>`, R`<p>$x-3\ln x$ عند $+\infty$: شكل $\infty-\infty$. نعمل بـ$x$: $x\left(1-3\frac{\ln x}x\right)$. القوس يؤول إلى $1$ إذن النهاية $+\infty$.</p>`)],
    stages: {
      understand: [
        q('n4-u1', 1, s4, '$\\displaystyle\\lim_{x\\to0^+}\\ln x$', '$-\\infty$', [
          ['$0$', L('$\\ln x=0$ en $x=1$, pas en $0$.', '$\\ln x=0$ at $x=1$, not at $0$.', '$\\ln x=0$ عند $x=1$ وليس عند $0$.'), 'limite'],
          ['$+\\infty$', L('Près de $0$, $\\ln x$ est négatif.', 'Near $0$, $\\ln x$ is negative.', 'قرب $0$ تكون $\\ln x$ سالبة.'), 'signe'],
          ['$1$', L('$1$ est la valeur en $e$.', '$1$ is the value at $e$.', '$1$ هي القيمة في $e$.'), 'limite']],
          L('La courbe plonge le long de l’axe vertical : $\\ln x\\to-\\infty$.', 'The curve dives along the vertical axis: $\\ln x\\to-\\infty$.', 'المنحنى يهوي بمحاذاة المحور العمودي: $\\ln x\\to-\\infty$.')),
        q('n4-u2', 1, s4, '$\\displaystyle\\lim_{x\\to+\\infty}\\frac{\\ln x}x$', '$0$', [
          ['$+\\infty$', L('$x$ grandit beaucoup plus vite que $\\ln x$.', '$x$ grows much faster than $\\ln x$.', '$x$ يكبر أسرع بكثير من $\\ln x$.'), 'croiss'],
          ['$1$', L('$1$ est la limite de $\\frac{\\ln x}{x-1}$ en $1$, pas en $+\\infty$.', '$1$ is the limit of $\\frac{\\ln x}{x-1}$ at $1$, not at $+\\infty$.', '$1$ هي نهاية $\\frac{\\ln x}{x-1}$ في $1$ وليس عند $+\\infty$.'), 'limite'],
          [L('On ne peut pas conclure', 'We cannot conclude', 'لا يمكن الاستنتاج'), L('La forme est indéterminée, mais la limite est connue.', 'The form is indeterminate, but the limit is known.', 'الشكل غير محدد لكن النهاية معروفة.'), 'limite']],
          L('$x$ l’emporte sur $\\ln x$ : la limite est $0$.', '$x$ beats $\\ln x$: the limit is $0$.', '$x$ يتغلب على $\\ln x$: النهاية هي $0$.')),
        q('n4-u3', 1, s4, '$\\displaystyle\\lim_{x\\to1}\\frac{\\ln x}{x-1}$', '$1$', [
          ['$0$', L('Le dénominateur tend aussi vers $0$ : c’est une forme $\\frac00$.', 'The denominator tends to $0$ too: it is a $\\frac00$ form.', 'المقام يؤول أيضا إلى $0$: شكل $\\frac00$.'), 'limite'],
          ['$+\\infty$', L('Numérateur et dénominateur s’annulent ensemble, au même rythme.', 'Numerator and denominator vanish together, at the same rate.', 'البسط والمقام ينعدمان معا وبنفس الوتيرة.'), 'limite'],
          ['$-1$', L('$\\ln x$ et $x-1$ ont le même signe.', '$\\ln x$ and $x-1$ have the same sign.', '$\\ln x$ و$x-1$ لهما نفس الإشارة.'), 'signe']],
          L('C’est la dérivée de $\\ln$ en $1$ : la limite est $1$.', 'It is the derivative of $\\ln$ at $1$: the limit is $1$.', 'إنها مشتقة $\\ln$ في $1$: النهاية هي $1$.'))],
      apply: [
        q('n4-a1', 2, s4, L('Calcule $\\displaystyle\\lim_{x\\to+\\infty}(x-\\ln x)$.', 'Compute $\\displaystyle\\lim_{x\\to+\\infty}(x-\\ln x)$.', 'احسب $\\displaystyle\\lim_{x\\to+\\infty}(x-\\ln x)$.'), '$+\\infty$', [
          ['$0$', L('$\\infty-\\infty$ n’est pas $0$ : il faut factoriser.', '$\\infty-\\infty$ is not $0$: you must factorise.', '$\\infty-\\infty$ ليس $0$: يجب التعميل.'), 'limite'],
          ['$-\\infty$', L('C’est $x$ le plus fort, pas $\\ln x$.', '$x$ is the stronger one, not $\\ln x$.', '$x$ هو الأقوى وليس $\\ln x$.'), 'croiss'],
          ['$1$', L('$1$ est la limite de la parenthèse seulement.', '$1$ is only the limit of the bracket.', '$1$ هي نهاية القوس فقط.'), 'calc']],
          L('$x-\\ln x=x\\left(1-\\frac{\\ln x}x\\right)$. La parenthèse tend vers $1$, donc la limite est $+\\infty$.', '$x-\\ln x=x\\left(1-\\frac{\\ln x}x\\right)$. The bracket tends to $1$, so the limit is $+\\infty$.', '$x-\\ln x=x\\left(1-\\frac{\\ln x}x\\right)$. القوس يؤول إلى $1$ إذن النهاية $+\\infty$.'),
          [L('Factorise par le terme le plus fort.', 'Factor out the strongest term.', 'عمل بالحد الأقوى.'), L('Fais apparaître $\\frac{\\ln x}x$.', 'Bring out $\\frac{\\ln x}x$.', 'أظهر $\\frac{\\ln x}x$.')],
          [[L('Factoriser', 'Factorise', 'التعميل'), L('$x\\left(1-\\frac{\\ln x}x\\right)$.', '$x\\left(1-\\frac{\\ln x}x\\right)$.', '$x\\left(1-\\frac{\\ln x}x\\right)$.')], [L('Conclure', 'Conclude', 'الاستنتاج'), L('Vers quoi tend la parenthèse ? Et $x$ ?', 'What does the bracket tend to? And $x$?', 'إلى ماذا يؤول القوس؟ و$x$؟')]]),
        q('n4-a2', 2, s4, L('Calcule $\\displaystyle\\lim_{x\\to0^+}(x^2\\ln x+3)$.', 'Compute $\\displaystyle\\lim_{x\\to0^+}(x^2\\ln x+3)$.', 'احسب $\\displaystyle\\lim_{x\\to0^+}(x^2\\ln x+3)$.'), '$3$', [
          ['$-\\infty$', L('$x^2$ écrase $\\ln x$ près de $0$.', '$x^2$ crushes $\\ln x$ near $0$.', '$x^2$ تسحق $\\ln x$ قرب $0$.'), 'croiss'],
          ['$0$', L('Il reste le $3$.', 'The $3$ remains.', 'يبقى العدد $3$.'), 'calc'],
          ['$+\\infty$', L('$x^2\\ln x$ est négatif et petit près de $0$.', '$x^2\\ln x$ is negative and small near $0$.', '$x^2\\ln x$ سالب وصغير قرب $0$.'), 'signe']],
          L('$x^2\\ln x\\to0$ (limite usuelle, $n=2$), donc la limite est $3$.', '$x^2\\ln x\\to0$ (standard limit, $n=2$), so the limit is $3$.', '$x^2\\ln x\\to0$ (نهاية اعتيادية، $n=2$) إذن النهاية هي $3$.'),
          [L('Reconnais la limite usuelle $x^n\\ln x$.', 'Recognise the standard limit $x^n\\ln x$.', 'تعرف على النهاية الاعتيادية $x^n\\ln x$.'), L('Ici $n=2$ et $x\\to0^+$.', 'Here $n=2$ and $x\\to0^+$.', 'هنا $n=2$ و$x\\to0^+$.')],
          [[L('Premier terme', 'First term', 'الحد الأول'), L('Applique la limite usuelle à $x^2\\ln x$.', 'Apply the standard limit to $x^2\\ln x$.', 'طبق النهاية الاعتيادية على $x^2\\ln x$.')], [L('Somme', 'Sum', 'المجموع'), L('Ajoute la constante.', 'Add the constant.', 'أضف الثابتة.')]])],
      mastery: [
        q('n4-m1', 3, s4, L('Calcule $\\displaystyle\\lim_{x\\to+\\infty}\\frac{2x-\\ln x}{x+3}$.', 'Compute $\\displaystyle\\lim_{x\\to+\\infty}\\frac{2x-\\ln x}{x+3}$.', 'احسب $\\displaystyle\\lim_{x\\to+\\infty}\\frac{2x-\\ln x}{x+3}$.'), '$2$', [
          ['$+\\infty$', L('Le numérateur et le dénominateur grandissent comme $x$.', 'Numerator and denominator both grow like $x$.', 'البسط والمقام يكبران مثل $x$.'), 'croiss'],
          ['$1$', L('Le $\\ln x$ ne retire pas une unité : $\\frac{\\ln x}x\\to0$.', 'The $\\ln x$ does not remove one unit: $\\frac{\\ln x}x\\to0$.', '$\\ln x$ لا تنقص وحدة: $\\frac{\\ln x}x\\to0$.'), 'croiss'],
          ['$\\frac23$', L('Tu as pris les coefficients $2$ et $3$ : divise tout par $x$.', 'You took the numbers $2$ and $3$: divide everything by $x$.', 'أخذت العددين $2$ و$3$: اقسم الكل على $x$.'), 'calc']],
          L('$\\frac{2-\\frac{\\ln x}x}{1+\\frac3x}\\to\\frac{2-0}{1+0}$ : la limite est $2$.', '$\\frac{2-\\frac{\\ln x}x}{1+\\frac3x}\\to\\frac{2-0}{1+0}$: the limit is $2$.', '$\\frac{2-\\frac{\\ln x}x}{1+\\frac3x}\\to\\frac{2-0}{1+0}$: النهاية هي $2$.'),
          [L('Divise le haut et le bas par $x$.', 'Divide top and bottom by $x$.', 'اقسم البسط والمقام على $x$.')], [[L('Diviser', 'Divide', 'القسمة'), L('$\\frac{2-\\frac{\\ln x}x}{1+\\frac3x}$.', '$\\frac{2-\\frac{\\ln x}x}{1+\\frac3x}$.', '$\\frac{2-\\frac{\\ln x}x}{1+\\frac3x}$.')], [L('Limites', 'Limits', 'النهايات'), L('Deux petits termes disparaissent.', 'Two small terms disappear.', 'حدان صغيران يختفيان.')]]),
        q('n4-m2', 3, s4, L('Calcule $\\displaystyle\\lim_{x\\to0}\\frac{\\ln(1+3x)}x$.', 'Compute $\\displaystyle\\lim_{x\\to0}\\frac{\\ln(1+3x)}x$.', 'احسب $\\displaystyle\\lim_{x\\to0}\\frac{\\ln(1+3x)}x$.'), '$3$', [
          ['$1$', L('Le dénominateur doit être $3x$ pour utiliser la limite usuelle.', 'The denominator must be $3x$ to use the standard limit.', 'يجب أن يكون المقام $3x$ لاستعمال النهاية الاعتيادية.'), 'limite'],
          ['$\\frac13$', L('Le facteur est à l’envers.', 'The factor is upside down.', 'العامل مقلوب.'), 'calc'],
          ['$0$', L('C’est une forme $\\frac00$ : on ne peut pas s’arrêter au numérateur.', 'It is a $\\frac00$ form: you cannot stop at the numerator.', 'شكل $\\frac00$: لا يمكن التوقف عند البسط.'), 'limite']],
          L('$\\frac{\\ln(1+3x)}x=3\\times\\frac{\\ln(1+3x)}{3x}$ avec $t=3x\\to0$ : la limite est $3\\times1$, donc $3$.', '$\\frac{\\ln(1+3x)}x=3\\times\\frac{\\ln(1+3x)}{3x}$ with $t=3x\\to0$: the limit is $3\\times1$, so $3$.', '$\\frac{\\ln(1+3x)}x=3\\times\\frac{\\ln(1+3x)}{3x}$ مع $t=3x\\to0$: النهاية هي $3\\times1$ أي $3$.'),
          [L('Compare avec $\\frac{\\ln(1+t)}t$.', 'Compare with $\\frac{\\ln(1+t)}t$.', 'قارن مع $\\frac{\\ln(1+t)}t$.')], [[L('Changer de variable', 'Change variable', 'تغيير المتغير'), L('Pose $t=3x$ : quand $x\\to0$, $t\\to0$.', 'Let $t=3x$: when $x\\to0$, $t\\to0$.', 'ضع $t=3x$: عندما $x\\to0$ فإن $t\\to0$.')], [L('Corriger le dénominateur', 'Fix the denominator', 'تصحيح المقام'), L('$\\frac1x=\\frac3t$.', '$\\frac1x=\\frac3t$.', '$\\frac1x=\\frac3t$.')]])]
    }
  };
  review('n4', [
    ['property', '$\\displaystyle\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^n},\\ n\\geq1$', '$0$'], ['property', '$\\displaystyle\\lim_{x\\to0^+}x^n\\ln x,\\ n\\geq1$', '$0$'],
    ['pattern', '$\\displaystyle\\lim_{x\\to0}\\frac{\\ln(1+x)}x$', L('$1$ : c’est un nombre dérivé.', '$1$: it is a derivative at a point.', '$1$: إنه عدد مشتق.')]], [
    ['relation', L('Écris les limites usuelles de $\\ln$ : en $0^+$, en $+\\infty$, en $1$.', 'Write the standard limits of $\\ln$: at $0^+$, at $+\\infty$, at $1$.', 'اكتب النهايات الاعتيادية لـ$\\ln$: عند $0^+$ و$+\\infty$ و$1$.'), '$\\ln x\\to-\\infty,\\ x^n\\ln x\\to0\\ ;\\ \\ln x\\to+\\infty,\\ \\frac{\\ln x}{x^n}\\to0\\ ;\\ \\frac{\\ln x}{x-1}\\to1$'],
    ['reasoning', L('Comment montrer que $\\frac{\\ln x}x\\to0$ en $+\\infty$ ?', 'How do you show that $\\frac{\\ln x}x\\to0$ at $+\\infty$?', 'كيف نبين أن $\\frac{\\ln x}x\\to0$ عند $+\\infty$؟'), L('Pour $x\\geq1$, $0\\leq\\ln x\\leq2\\sqrt x$, puis on divise par $x$ et on utilise les gendarmes.', 'For $x\\geq1$, $0\\leq\\ln x\\leq2\\sqrt x$, then divide by $x$ and squeeze.', 'من أجل $x\\geq1$: $0\\leq\\ln x\\leq2\\sqrt x$ ثم نقسم على $x$ ونستعمل التأطير.')],
    ['reasoning', L('Que faire devant $\\infty-\\infty$ avec un $\\ln$ ?', 'What do you do with $\\infty-\\infty$ and a $\\ln$?', 'ماذا تفعل أمام $\\infty-\\infty$ مع $\\ln$؟'), L('Factoriser par le terme le plus fort (la puissance de $x$).', 'Factor out the strongest term (the power of $x$).', 'التعميل بالحد الأقوى (قوة $x$).')]]);
})(window.SUITES);
