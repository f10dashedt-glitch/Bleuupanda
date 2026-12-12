/* La dérivabilité · concepts d5–d8: derivative function and rules, chain rule, inverse function, Arctan / n-th roots / rational powers.
   Pre-authored; numeric answers rechecked by derivabilite/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── d5 · Fonction dérivée et opérations ───────── */
  S.concepts.d5 = {
    sci: L(
R`<p><strong>Définition 4.</strong> $f$ est dérivable sur un intervalle $I$ si elle est dérivable en tout point de $I$. La fonction $f'\colon x\mapsto f'(x)$ est la <strong>fonction dérivée</strong> (on écrit aussi $f'=\frac{df}{dx}$).</p>
<p><strong>Dérivées usuelles</strong> (avec leur domaine) : $(a)'=0$ ; $(ax)'=a$ ; $(x^n)'=nx^{n-1}$ ($n\in\mathbb{N}^*$, sur $\mathbb{R}$) ; $\left(\frac1x\right)'=-\frac{1}{x^2}$ (sur $\mathbb{R}^*$) ; $(\sqrt x)'=\frac{1}{2\sqrt x}$ (sur $\mathbb{R}_+^*$, pas en $0$) ; $\sin'=\cos$ ; $\cos'=-\sin$ ; $\tan'=1+\tan^2=\frac{1}{\cos^2}$ (sur chaque $\left]-\frac{\pi}{2}+k\pi;\frac{\pi}{2}+k\pi\right[$) ; $\big(\sin(ax+b)\big)'=a\cos(ax+b)$ ; $\big(\cos(ax+b)\big)'=-a\sin(ax+b)$.</p>
<p><strong>Proposition 3.</strong> Si $f$ et $g$ sont dérivables sur $I$ et $\alpha\in\mathbb{R}$ :</p>
<p>$$(f+g)'=f'+g',\quad(\alpha f)'=\alpha f',\quad(fg)'=f'g+fg',\quad(f^n)'=nf'f^{n-1}.$$</p>
<p>Si $g$ ne s’annule pas sur $I$ : $\left(\frac1g\right)'=-\frac{g'}{g^2}$ et $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$. Si $f>0$ sur $I$ : $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.</p>
<p><strong>Attention aux conditions :</strong> la règle pour $\sqrt f$ exige $f>0$ (strictement) ; là où $f$ s’annule, il faut revenir au taux d’accroissement.</p>`,
R`<p><strong>Definition 4.</strong> $f$ is differentiable on an interval $I$ if it is differentiable at every point of $I$. The function $f'\colon x\mapsto f'(x)$ is the <strong>derivative function</strong> (also written $f'=\frac{df}{dx}$).</p>
<p><strong>Standard derivatives</strong> (with their domains): $(a)'=0$; $(ax)'=a$; $(x^n)'=nx^{n-1}$ ($n\in\mathbb{N}^*$, on $\mathbb{R}$); $\left(\frac1x\right)'=-\frac{1}{x^2}$ (on $\mathbb{R}^*$); $(\sqrt x)'=\frac{1}{2\sqrt x}$ (on $\mathbb{R}_+^*$, not at $0$); $\sin'=\cos$; $\cos'=-\sin$; $\tan'=1+\tan^2=\frac{1}{\cos^2}$ (on each $\left]-\frac{\pi}{2}+k\pi;\frac{\pi}{2}+k\pi\right[$); $\big(\sin(ax+b)\big)'=a\cos(ax+b)$; $\big(\cos(ax+b)\big)'=-a\sin(ax+b)$.</p>
<p><strong>Proposition 3.</strong> If $f$ and $g$ are differentiable on $I$ and $\alpha\in\mathbb{R}$:</p>
<p>$$(f+g)'=f'+g',\quad(\alpha f)'=\alpha f',\quad(fg)'=f'g+fg',\quad(f^n)'=nf'f^{n-1}.$$</p>
<p>If $g$ does not vanish on $I$: $\left(\frac1g\right)'=-\frac{g'}{g^2}$ and $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$. If $f>0$ on $I$: $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.</p>
<p><strong>Mind the conditions:</strong> the rule for $\sqrt f$ needs $f>0$ (strictly); where $f$ vanishes, go back to the rate of change.</p>`,
R`<p><strong>التعريف 4.</strong> تكون $f$ قابلة للاشتقاق على مجال $I$ إذا كانت قابلة للاشتقاق في كل نقطة من $I$. الدالة $f'\colon x\mapsto f'(x)$ هي <strong>الدالة المشتقة</strong> (نكتب أيضا $f'=\frac{df}{dx}$).</p>
<p><strong>المشتقات الاعتيادية</strong> (مع مجالاتها): $(a)'=0$؛ $(ax)'=a$؛ $(x^n)'=nx^{n-1}$ ($n\in\mathbb{N}^*$، على $\mathbb{R}$)؛ $\left(\frac1x\right)'=-\frac{1}{x^2}$ (على $\mathbb{R}^*$)؛ $(\sqrt x)'=\frac{1}{2\sqrt x}$ (على $\mathbb{R}_+^*$، وليس في $0$)؛ $\sin'=\cos$؛ $\cos'=-\sin$؛ $\tan'=1+\tan^2=\frac{1}{\cos^2}$ (على كل $\left]-\frac{\pi}{2}+k\pi;\frac{\pi}{2}+k\pi\right[$)؛ $\big(\sin(ax+b)\big)'=a\cos(ax+b)$؛ $\big(\cos(ax+b)\big)'=-a\sin(ax+b)$.</p>
<p><strong>الخاصية 3.</strong> إذا كانت $f$ و$g$ قابلتين للاشتقاق على $I$ و$\alpha\in\mathbb{R}$:</p>
<p>$$(f+g)'=f'+g',\quad(\alpha f)'=\alpha f',\quad(fg)'=f'g+fg',\quad(f^n)'=nf'f^{n-1}.$$</p>
<p>إذا كانت $g$ لا تنعدم على $I$: $\left(\frac1g\right)'=-\frac{g'}{g^2}$ و$\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$. وإذا كانت $f>0$ على $I$: $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.</p>
<p><strong>انتبه للشروط:</strong> قاعدة $\sqrt f$ تتطلب $f>0$ (قطعا)؛ وحيث تنعدم $f$ يجب الرجوع إلى معدل التغير.</p>`),
    child: L(
R`<p>Les règles de dérivation sont comme une recette : tu connais les dérivées des ingrédients de base (le tableau), et les règles te disent comment combiner.</p>
<p>Pour un produit, chaque facteur « bouge » à son tour pendant que l’autre reste fixe : $f'g+fg'$. On ne multiplie <em>jamais</em> simplement les dérivées.</p>
<p>Pour un quotient, c’est la même idée avec un signe moins et le carré du dénominateur. Et chaque règle a ses conditions : pas de division par zéro, pas de racine de zéro.</p>`,
R`<p>Differentiation rules are like a recipe: you know the derivatives of the basic ingredients (the table), and the rules tell you how to combine them.</p>
<p>For a product, each factor “moves” in turn while the other stays put: $f'g+fg'$. You <em>never</em> just multiply the derivatives.</p>
<p>For a quotient, same idea with a minus sign and the denominator squared. And each rule has its conditions: no division by zero, no square root of zero.</p>`,
R`<p>قواعد الاشتقاق مثل وصفة طبخ: تعرف مشتقات المكونات الأساسية (الجدول)، والقواعد تخبرك كيف تجمعها.</p>
<p>في الجداء، كل عامل «يتحرك» بدوره بينما يبقى الآخر ثابتا: $f'g+fg'$. <em>أبدا</em> لا نضرب المشتقات ببساطة.</p>
<p>في الخارج، نفس الفكرة مع إشارة ناقص ومربع المقام. ولكل قاعدة شروطها: لا قسمة على صفر، ولا جذر للصفر.</p>`),
    stages: {
      understand: [
        { id: 'd5-u1', difficulty: 1, skill: L('Règle du produit', 'The product rule', 'قاعدة الجداء'),
          stem: L(R`Si $f$ et $g$ sont dérivables sur $I$, que vaut $(fg)'$ ?`, R`If $f$ and $g$ are differentiable on $I$, what is $(fg)'$?`, R`إذا كانت $f$ و$g$ قابلتين للاشتقاق على $I$، ما هي $(fg)'$؟`),
          options: [
            ok(same(R`$f'g+fg'$`)),
            no(same(R`$f'g'$`), L(R`Contre-exemple : $x\cdot x=x^2$ a pour dérivée $2x$, pas $1\times1$.`, R`Counterexample: $x\cdot x=x^2$ has derivative $2x$, not $1\times1$.`, R`مثال مضاد: $x\cdot x=x^2$ مشتقتها $2x$ وليست $1\times1$.`), 'product-quotient'),
            no(same(R`$f'g-fg'$`), L(R`Le signe moins appartient au numérateur de la règle du quotient, pas au produit.`, R`The minus sign belongs to the numerator of the quotient rule, not the product rule.`, R`إشارة الناقص تنتمي إلى بسط قاعدة الخارج، وليس إلى الجداء.`), 'product-quotient'),
            no(same(R`$\dfrac{f'g-fg'}{g^2}$`), L(R`C’est la dérivée de $\frac fg$.`, R`That is the derivative of $\frac fg$.`, R`هذه مشتقة $\frac fg$.`), 'product-quotient')
          ], answer: 0,
          explanation: L(R`Proposition 3 : $(fg)'=f'g+fg'$.`, R`Proposition 3: $(fg)'=f'g+fg'$.`, R`الخاصية 3: $(fg)'=f'g+fg'$.`) },
        { id: 'd5-u2', difficulty: 1, skill: L('Dérivée de la tangente', 'Derivative of tan', 'مشتقة الظل'),
          stem: L(R`Que vaut $\tan'\!\left(\frac{\pi}{4}\right)$ ?`, R`What is $\tan'\!\left(\frac{\pi}{4}\right)$?`, R`ما قيمة $\tan'\!\left(\frac{\pi}{4}\right)$؟`),
          options: [
            ok(same('$2$')),
            no(same('$1$'), L(R`$1=\tan\frac{\pi}{4}$ : c’est la valeur, pas la dérivée.`, R`$1=\tan\frac{\pi}{4}$: that is the value, not the derivative.`, R`$1=\tan\frac{\pi}{4}$: هذه القيمة وليست المشتقة.`), 'rate-vs-value'),
            no(same(R`$\frac12$`), L(R`$\frac12=\cos^2\frac{\pi}{4}$ ; la dérivée est son inverse $\frac{1}{\cos^2}$.`, R`$\frac12=\cos^2\frac{\pi}{4}$; the derivative is its reciprocal $\frac{1}{\cos^2}$.`, R`$\frac12=\cos^2\frac{\pi}{4}$؛ المشتقة هي مقلوبه $\frac{1}{\cos^2}$.`), 'derivative-table'),
            no(same(R`$\sqrt2$`), L(R`$\sqrt2=\frac{1}{\cos\frac{\pi}{4}}$ : il manque le carré.`, R`$\sqrt2=\frac{1}{\cos\frac{\pi}{4}}$: the square is missing.`, R`$\sqrt2=\frac{1}{\cos\frac{\pi}{4}}$: ينقص المربع.`), 'derivative-table')
          ], answer: 0,
          explanation: L(R`$\tan'=1+\tan^2$, donc $\tan'\!\left(\frac{\pi}{4}\right)=1+1^2=2$ (ou $\frac{1}{\cos^2\frac{\pi}{4}}=\frac{1}{1/2}=2$).`, R`$\tan'=1+\tan^2$, so $\tan'\!\left(\frac{\pi}{4}\right)=1+1^2=2$ (or $\frac{1}{\cos^2\frac{\pi}{4}}=\frac{1}{1/2}=2$).`, R`$\tan'=1+\tan^2$، إذن $\tan'\!\left(\frac{\pi}{4}\right)=1+1^2=2$ (أو $\frac{1}{\cos^2\frac{\pi}{4}}=\frac{1}{1/2}=2$).`) },
        { id: 'd5-u3', difficulty: 2, skill: L('Dérivée de $\\sqrt{f}$', 'Derivative of $\\sqrt{f}$', 'مشتقة $\\sqrt{f}$'),
          stem: L(R`Que vaut la dérivée de $x\mapsto\sqrt{x^2+1}$ sur $\mathbb{R}$ ?`, R`What is the derivative of $x\mapsto\sqrt{x^2+1}$ on $\mathbb{R}$?`, R`ما هي مشتقة $x\mapsto\sqrt{x^2+1}$ على $\mathbb{R}$؟`),
          options: [
            ok(same(R`$x\mapsto\dfrac{x}{\sqrt{x^2+1}}$`)),
            no(same(R`$x\mapsto\dfrac{1}{2\sqrt{x^2+1}}$`), L(R`La dérivée intérieure $2x$ a été oubliée : $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.`, R`The inner derivative $2x$ was forgotten: $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.`, R`نسينا المشتقة الداخلية $2x$: $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.`), 'chain-rule'),
            no(same(R`$x\mapsto\dfrac{2x}{\sqrt{x^2+1}}$`), L(R`Le $2$ du dénominateur $2\sqrt f$ a disparu : $\frac{2x}{2\sqrt{x^2+1}}$ se simplifie en $\frac{x}{\sqrt{x^2+1}}$.`, R`The $2$ of the denominator $2\sqrt f$ disappeared: $\frac{2x}{2\sqrt{x^2+1}}$ simplifies to $\frac{x}{\sqrt{x^2+1}}$.`, R`اختفى $2$ من المقام $2\sqrt f$: $\frac{2x}{2\sqrt{x^2+1}}$ يبسط إلى $\frac{x}{\sqrt{x^2+1}}$.`), 'algebra'),
            no(same(R`$x\mapsto\sqrt{2x}$`), L(R`On ne dérive pas « sous la racine » : la racine se dérive aussi.`, R`You do not differentiate “under the root”: the root itself must be differentiated.`, R`لا نشتق «تحت الجذر» فقط: الجذر نفسه يشتق أيضا.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`$f(x)=x^2+1>0$ sur $\mathbb{R}$, donc $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}$.`, R`$f(x)=x^2+1>0$ on $\mathbb{R}$, so $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}$.`, R`$f(x)=x^2+1>0$ على $\mathbb{R}$، إذن $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}$.`) }
      ],
      apply: [
        { id: 'd5-a1', difficulty: 2, skill: L('Règle du quotient', 'The quotient rule', 'قاعدة الخارج'),
          stem: L(R`Soit $f(x)=\dfrac{2x+1}{x-1}$ sur $]1;+\infty[$. Que vaut $f'(x)$ ?`, R`Let $f(x)=\dfrac{2x+1}{x-1}$ on $]1;+\infty[$. What is $f'(x)$?`, R`لتكن $f(x)=\dfrac{2x+1}{x-1}$ على $]1;+\infty[$. ما هي $f'(x)$؟`),
          options: [
            ok(same(R`$\dfrac{-3}{(x-1)^2}$`)),
            no(same(R`$\dfrac{3}{(x-1)^2}$`), L(R`Le numérateur est $u'v-uv'=2(x-1)-(2x+1)=-3$ : l’ordre des termes compte.`, R`The numerator is $u'v-uv'=2(x-1)-(2x+1)=-3$: the order of the terms matters.`, R`البسط هو $u'v-uv'=2(x-1)-(2x+1)=-3$: ترتيب الحدود مهم.`), 'product-quotient'),
            no(same('$2$'), L(R`$\frac{u'}{v'}=\frac21$ : on ne divise pas les dérivées.`, R`$\frac{u'}{v'}=\frac21$: you do not divide the derivatives.`, R`$\frac{u'}{v'}=\frac21$: لا نقسم المشتقات.`), 'product-quotient'),
            no(same(R`$\dfrac{-3}{x-1}$`), L(R`Le dénominateur de la règle est $v^2=(x-1)^2$.`, R`The denominator in the rule is $v^2=(x-1)^2$.`, R`مقام القاعدة هو $v^2=(x-1)^2$.`), 'product-quotient')
          ], answer: 0,
          explanation: L(R`$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}=\frac{2(x-1)-(2x+1)\cdot1}{(x-1)^2}=\frac{-3}{(x-1)^2}$.`, R`$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}=\frac{2(x-1)-(2x+1)\cdot1}{(x-1)^2}=\frac{-3}{(x-1)^2}$.`, R`$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}=\frac{2(x-1)-(2x+1)\cdot1}{(x-1)^2}=\frac{-3}{(x-1)^2}$.`) },
        { id: 'd5-a2', difficulty: 2, skill: L('Produit avec un sinus', 'A product with a sine', 'جداء يحتوي على جيب'),
          stem: L(R`Soit $f(x)=x^2\sin x$. Que vaut $f'(\pi)$ ?`, R`Let $f(x)=x^2\sin x$. What is $f'(\pi)$?`, R`لتكن $f(x)=x^2\sin x$. ما قيمة $f'(\pi)$؟`),
          options: [
            ok(same(R`$-\pi^2$`)),
            no(same(R`$\pi^2$`), L(R`$\cos\pi=-1$ : le second terme $\pi^2\cos\pi$ est négatif.`, R`$\cos\pi=-1$: the second term $\pi^2\cos\pi$ is negative.`, R`$\cos\pi=-1$: الحد الثاني $\pi^2\cos\pi$ سالب.`), 'algebra'),
            no(same(R`$-2\pi$`), L(R`C’est $(x^2)'\times(\sin x)'=2x\cos x$ en $\pi$ : on ne multiplie pas les dérivées.`, R`That is $(x^2)'\times(\sin x)'=2x\cos x$ at $\pi$: you do not multiply the derivatives.`, R`هذا هو $(x^2)'\times(\sin x)'=2x\cos x$ في $\pi$: لا نضرب المشتقات.`), 'product-quotient'),
            no(same('$0$'), L(R`Seul le terme $2x\sin x$ s’annule en $\pi$ ; il reste $x^2\cos x$.`, R`Only the term $2x\sin x$ vanishes at $\pi$; $x^2\cos x$ remains.`, R`وحده الحد $2x\sin x$ ينعدم في $\pi$؛ ويبقى $x^2\cos x$.`), 'product-quotient')
          ], answer: 0,
          explanation: L(R`$f'(x)=2x\sin x+x^2\cos x$, donc $f'(\pi)=2\pi\cdot0+\pi^2\cdot(-1)=-\pi^2$.`, R`$f'(x)=2x\sin x+x^2\cos x$, so $f'(\pi)=2\pi\cdot0+\pi^2\cdot(-1)=-\pi^2$.`, R`$f'(x)=2x\sin x+x^2\cos x$، إذن $f'(\pi)=2\pi\cdot0+\pi^2\cdot(-1)=-\pi^2$.`) },
        { id: 'd5-a3', difficulty: 2, skill: L('Puissance d’une fonction', 'Power of a function', 'قوة دالة'),
          stem: L(R`Que vaut la dérivée de $x\mapsto(3x-2)^4$ ?`, R`What is the derivative of $x\mapsto(3x-2)^4$?`, R`ما هي مشتقة $x\mapsto(3x-2)^4$؟`),
          options: [
            ok(same(R`$x\mapsto12(3x-2)^3$`)),
            no(same(R`$x\mapsto4(3x-2)^3$`), L(R`$(f^n)'=nf'f^{n-1}$ : il manque $f'(x)=3$.`, R`$(f^n)'=nf'f^{n-1}$: the factor $f'(x)=3$ is missing.`, R`$(f^n)'=nf'f^{n-1}$: ينقص العامل $f'(x)=3$.`), 'chain-rule'),
            no(same(R`$x\mapsto12(3x-2)^4$`), L(R`L’exposant diminue de $1$ : $n-1=3$.`, R`The exponent drops by $1$: $n-1=3$.`, R`الأس ينقص بـ $1$: $n-1=3$.`), 'algebra'),
            no(same(R`$x\mapsto3^4$`), L(R`On ne dérive pas en remplaçant $f$ par $f'$ dans la puissance.`, R`You do not differentiate by replacing $f$ with $f'$ inside the power.`, R`لا نشتق بتعويض $f$ بـ $f'$ داخل القوة.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`$(f^4)'=4f'f^3$ avec $f(x)=3x-2$, $f'(x)=3$ : $4\times3(3x-2)^3=12(3x-2)^3$.`, R`$(f^4)'=4f'f^3$ with $f(x)=3x-2$, $f'(x)=3$: $4\times3(3x-2)^3=12(3x-2)^3$.`, R`$(f^4)'=4f'f^3$ مع $f(x)=3x-2$ و$f'(x)=3$: $4\times3(3x-2)^3=12(3x-2)^3$.`) }
      ],
      mastery: [
        { id: 'd5-m1', difficulty: 3, skill: L('Domaine de dérivabilité', 'Domain of differentiability', 'مجال قابلية الاشتقاق'),
          stem: L(R`Soit $f(x)=\sqrt{x^2-4x+3}$. Sur quel ensemble $f$ est-elle dérivable ?`, R`Let $f(x)=\sqrt{x^2-4x+3}$. On which set is $f$ differentiable?`, R`لتكن $f(x)=\sqrt{x^2-4x+3}$. على أي مجموعة تكون $f$ قابلة للاشتقاق؟`),
          options: [
            ok(same(R`$]-\infty;1[\,\cup\,]3;+\infty[$`)),
            no(same(R`$]-\infty;1]\cup[3;+\infty[$`), L(R`C’est le domaine de <em>définition</em>. En $1$ et en $3$ la quantité sous la racine s’annule, et le taux d’accroissement tend vers l’infini.`, R`That is the domain of <em>definition</em>. At $1$ and $3$ the quantity under the root vanishes, and the rate of change tends to infinity.`, R`هذا مجال <em>التعريف</em>. في $1$ و$3$ تنعدم الكمية تحت الجذر، ومعدل التغير يؤول إلى اللانهاية.`), 'derivative-table'),
            no(same(R`$\mathbb{R}$`), L(R`Pour $1< x< 3$, $x^2-4x+3=(x-1)(x-3)< 0$ : $f$ n’y est même pas définie.`, R`For $1< x< 3$, $x^2-4x+3=(x-1)(x-3)< 0$: $f$ is not even defined there.`, R`من أجل $1< x< 3$: $x^2-4x+3=(x-1)(x-3)< 0$: $f$ ليست حتى معرفة هناك.`), 'derivative-table'),
            no(same(R`$]1;3[$`), L(R`C’est l’intervalle où le trinôme est <em>négatif</em>.`, R`That is where the trinomial is <em>negative</em>.`, R`هذا هو المجال حيث ثلاثية الحدود <em>سالبة</em>.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$x^2-4x+3=(x-1)(x-3)>0$ exactement sur $]-\infty;1[\,\cup\,]3;+\infty[$ : la règle $\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$ s’y applique. En $1$ (et en $3$), le taux vaut $\frac{\sqrt{(x-1)(x-3)}}{x-1}$, de valeur absolue $\sqrt{\frac{|x-3|}{|x-1|}}\to+\infty$ : pas dérivable.`, R`$x^2-4x+3=(x-1)(x-3)>0$ exactly on $]-\infty;1[\,\cup\,]3;+\infty[$: the rule $\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$ applies there. At $1$ (and $3$), the rate is $\frac{\sqrt{(x-1)(x-3)}}{x-1}$, with absolute value $\sqrt{\frac{|x-3|}{|x-1|}}\to+\infty$: not differentiable.`, R`$x^2-4x+3=(x-1)(x-3)>0$ بالضبط على $]-\infty;1[\,\cup\,]3;+\infty[$: القاعدة $\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$ تطبق هناك. في $1$ (وفي $3$) يكون المعدل $\frac{\sqrt{(x-1)(x-3)}}{x-1}$، وقيمته المطلقة $\sqrt{\frac{|x-3|}{|x-1|}}\to+\infty$: غير قابلة للاشتقاق.`) },
        { id: 'd5-m2', difficulty: 3, skill: L('Quotient et signe', 'Quotient and sign', 'الخارج والإشارة'),
          stem: L(R`Soit $f(x)=\dfrac{x}{x^2+1}$. Que vaut $f'(x)$ ?`, R`Let $f(x)=\dfrac{x}{x^2+1}$. What is $f'(x)$?`, R`لتكن $f(x)=\dfrac{x}{x^2+1}$. ما هي $f'(x)$؟`),
          options: [
            ok(same(R`$\dfrac{1-x^2}{(x^2+1)^2}$`)),
            no(same(R`$\dfrac{x^2-1}{(x^2+1)^2}$`), L(R`Le numérateur est $1\cdot(x^2+1)-x\cdot2x=1-x^2$ : signe inversé.`, R`The numerator is $1\cdot(x^2+1)-x\cdot2x=1-x^2$: sign reversed.`, R`البسط هو $1\cdot(x^2+1)-x\cdot2x=1-x^2$: الإشارة معكوسة.`), 'product-quotient'),
            no(same(R`$\dfrac{1}{2x}$`), L(R`$\frac{u'}{v'}$ n’est pas la dérivée de $\frac uv$.`, R`$\frac{u'}{v'}$ is not the derivative of $\frac uv$.`, R`$\frac{u'}{v'}$ ليست مشتقة $\frac uv$.`), 'product-quotient'),
            no(same(R`$\dfrac{1-x^2}{x^2+1}$`), L(R`Le dénominateur doit être élevé au carré.`, R`The denominator must be squared.`, R`يجب تربيع المقام.`), 'product-quotient')
          ], answer: 0,
          explanation: L(R`$f'(x)=\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$, du signe de $1-x^2$ : $f$ croît sur $[-1;1]$.`, R`$f'(x)=\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$, with the sign of $1-x^2$: $f$ increases on $[-1;1]$.`, R`$f'(x)=\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$، وإشارتها هي إشارة $1-x^2$: $f$ تزايدية على $[-1;1]$.`) }
      ]
    }
  };

  /* ───────── d6 · Composée ───────── */
  S.concepts.d6 = {
    sci: L(
R`<p><strong>Proposition 5.</strong> Soit $I$, $J$ deux intervalles ouverts, $f\colon I\to\mathbb{R}$ et $g\colon J\to\mathbb{R}$ avec $f(I)\subset J$, et $x_0\in I$. Si $f$ est dérivable en $x_0$ et $g$ dérivable en $y_0=f(x_0)$, alors $g\circ f$ est dérivable en $x_0$ et</p>
<p>$$(g\circ f)'(x_0)=g'\big(f(x_0)\big)\times f'(x_0).$$</p>
<p><strong>Corollaire.</strong> Si $f$ est dérivable sur $I$, $g$ dérivable sur $J$ et $f(I)\subset J$, alors pour tout $x\in I$ : $(g\circ f)'(x)=f'(x)\times g'\big(f(x)\big)$.</p>
<p><strong>Lecture.</strong> On dérive la fonction « extérieure » $g$ <strong>au point $f(x)$</strong>, puis on multiplie par la dérivée « intérieure » $f'(x)$. Les formules $\big(\sin(ax+b)\big)'=a\cos(ax+b)$, $(f^n)'=nf'f^{n-1}$ et $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$ en sont des cas particuliers.</p>
<p><strong>Conséquence utile.</strong> Si $f$ est paire et dérivable, en dérivant $f(-x)=f(x)$ on obtient $-f'(-x)=f'(x)$ : $f'$ est impaire (et une fonction impaire dérivable a une dérivée paire).</p>`,
R`<p><strong>Proposition 5.</strong> Let $I$, $J$ be open intervals, $f\colon I\to\mathbb{R}$ and $g\colon J\to\mathbb{R}$ with $f(I)\subset J$, and $x_0\in I$. If $f$ is differentiable at $x_0$ and $g$ is differentiable at $y_0=f(x_0)$, then $g\circ f$ is differentiable at $x_0$ and</p>
<p>$$(g\circ f)'(x_0)=g'\big(f(x_0)\big)\times f'(x_0).$$</p>
<p><strong>Corollary.</strong> If $f$ is differentiable on $I$, $g$ on $J$ and $f(I)\subset J$, then for all $x\in I$: $(g\circ f)'(x)=f'(x)\times g'\big(f(x)\big)$.</p>
<p><strong>Reading it.</strong> Differentiate the “outer” function $g$ <strong>at the point $f(x)$</strong>, then multiply by the “inner” derivative $f'(x)$. The formulas $\big(\sin(ax+b)\big)'=a\cos(ax+b)$, $(f^n)'=nf'f^{n-1}$ and $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$ are special cases.</p>
<p><strong>Useful consequence.</strong> If $f$ is even and differentiable, differentiating $f(-x)=f(x)$ gives $-f'(-x)=f'(x)$: $f'$ is odd (and a differentiable odd function has an even derivative).</p>`,
R`<p><strong>الخاصية 5.</strong> ليكن $I$ و$J$ مجالين مفتوحين، و$f\colon I\to\mathbb{R}$ و$g\colon J\to\mathbb{R}$ مع $f(I)\subset J$، و$x_0\in I$. إذا كانت $f$ قابلة للاشتقاق في $x_0$ و$g$ قابلة للاشتقاق في $y_0=f(x_0)$، فإن $g\circ f$ قابلة للاشتقاق في $x_0$ و</p>
<p>$$(g\circ f)'(x_0)=g'\big(f(x_0)\big)\times f'(x_0).$$</p>
<p><strong>نتيجة.</strong> إذا كانت $f$ قابلة للاشتقاق على $I$ و$g$ قابلة للاشتقاق على $J$ و$f(I)\subset J$، فإن لكل $x\in I$: $(g\circ f)'(x)=f'(x)\times g'\big(f(x)\big)$.</p>
<p><strong>قراءة.</strong> نشتق الدالة «الخارجية» $g$ <strong>في النقطة $f(x)$</strong>، ثم نضرب في المشتقة «الداخلية» $f'(x)$. الصيغ $\big(\sin(ax+b)\big)'=a\cos(ax+b)$ و$(f^n)'=nf'f^{n-1}$ و$\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$ حالات خاصة منها.</p>
<p><strong>نتيجة مفيدة.</strong> إذا كانت $f$ زوجية وقابلة للاشتقاق، فباشتقاق $f(-x)=f(x)$ نحصل على $-f'(-x)=f'(x)$: $f'$ فردية (والدالة الفردية القابلة للاشتقاق مشتقتها زوجية).</p>`),
    child: L(
R`<p>Pense à des engrenages : la roue $f$ tourne $3$ fois plus vite que $x$, et la roue $g$ tourne $5$ fois plus vite que $f$. Alors $g$ tourne $3\times5=15$ fois plus vite que $x$. Les vitesses de rotation se <strong>multiplient</strong>.</p>
<p>Le piège : la vitesse de la roue $g$ se mesure là où elle est entraînée, c’est-à-dire au point $f(x)$, pas au point $x$.</p>
<p>Donc pour $\sin(x^2)$ : la fonction extérieure $\sin$ se dérive en $\cos(x^2)$ (au point $x^2$), puis on multiplie par la vitesse intérieure $2x$.</p>`,
R`<p>Think of gears: wheel $f$ turns $3$ times as fast as $x$, and wheel $g$ turns $5$ times as fast as $f$. Then $g$ turns $3\times5=15$ times as fast as $x$. Rates <strong>multiply</strong>.</p>
<p>The trap: the speed of wheel $g$ is measured where it is driven, i.e. at the point $f(x)$, not at $x$.</p>
<p>So for $\sin(x^2)$: the outer function $\sin$ differentiates to $\cos(x^2)$ (at the point $x^2$), then multiply by the inner speed $2x$.</p>`,
R`<p>فكر في مسننات: العجلة $f$ تدور أسرع من $x$ بـ $3$ مرات، والعجلة $g$ أسرع من $f$ بـ $5$ مرات. إذن $g$ تدور أسرع من $x$ بـ $3\times5=15$ مرة. السرعات <strong>تضرب</strong>.</p>
<p>الفخ: سرعة العجلة $g$ تقاس حيث تُدار، أي في النقطة $f(x)$ وليس في $x$.</p>
<p>إذن بالنسبة لـ $\sin(x^2)$: الدالة الخارجية $\sin$ تشتق إلى $\cos(x^2)$ (في النقطة $x^2$)، ثم نضرب في السرعة الداخلية $2x$.</p>`),
    stages: {
      understand: [
        { id: 'd6-u1', difficulty: 1, skill: L('Formule de la composée', 'Chain rule formula', 'صيغة المركب'),
          stem: L(R`Sous les hypothèses de la proposition 5, que vaut $(g\circ f)'(x_0)$ ?`, R`Under the hypotheses of Proposition 5, what is $(g\circ f)'(x_0)$?`, R`تحت فرضيات الخاصية 5، ما هي $(g\circ f)'(x_0)$؟`),
          options: [
            ok(same(R`$g'\big(f(x_0)\big)\times f'(x_0)$`)),
            no(same(R`$g'(x_0)\times f'(x_0)$`), L(R`$g'$ doit être évaluée au point $f(x_0)$, là où $g$ est appliquée.`, R`$g'$ must be evaluated at $f(x_0)$, where $g$ is applied.`, R`يجب حساب $g'$ في النقطة $f(x_0)$ حيث تطبق $g$.`), 'chain-rule'),
            no(same(R`$g'\big(f'(x_0)\big)$`), L(R`On ne compose pas avec $f'$ : on multiplie par $f'(x_0)$.`, R`You do not compose with $f'$: you multiply by $f'(x_0)$.`, R`لا نركب مع $f'$: بل نضرب في $f'(x_0)$.`), 'chain-rule'),
            no(same(R`$g'\big(f(x_0)\big)$`), L(R`Il manque le facteur intérieur $f'(x_0)$.`, R`The inner factor $f'(x_0)$ is missing.`, R`ينقص العامل الداخلي $f'(x_0)$.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`$(g\circ f)'(x_0)=g'\big(f(x_0)\big)\times f'(x_0)$ : dérivée extérieure au point $f(x_0)$, fois dérivée intérieure.`, R`$(g\circ f)'(x_0)=g'\big(f(x_0)\big)\times f'(x_0)$: outer derivative at $f(x_0)$, times inner derivative.`, R`$(g\circ f)'(x_0)=g'\big(f(x_0)\big)\times f'(x_0)$: المشتقة الخارجية في $f(x_0)$ مضروبة في المشتقة الداخلية.`) },
        { id: 'd6-u2', difficulty: 1, skill: L('Composée simple', 'A simple composition', 'مركب بسيط'),
          stem: L(R`Que vaut la dérivée de $x\mapsto\sin(x^2)$ ?`, R`What is the derivative of $x\mapsto\sin(x^2)$?`, R`ما هي مشتقة $x\mapsto\sin(x^2)$؟`),
          options: [
            ok(same(R`$x\mapsto2x\cos(x^2)$`)),
            no(same(R`$x\mapsto\cos(x^2)$`), L(R`Il manque la dérivée intérieure $2x$.`, R`The inner derivative $2x$ is missing.`, R`تنقص المشتقة الداخلية $2x$.`), 'chain-rule'),
            no(same(R`$x\mapsto\cos(2x)$`), L(R`On a dérivé l’intérieur et on l’a mis dans $\cos$ : la dérivée extérieure s’évalue en $x^2$, puis on multiplie.`, R`The inside was differentiated and put inside $\cos$: the outer derivative is evaluated at $x^2$, then multiplied.`, R`اشتققنا الداخل ووضعناه داخل $\cos$: المشتقة الخارجية تحسب في $x^2$ ثم نضرب.`), 'chain-rule'),
            no(same(R`$x\mapsto2x\cos x$`), L(R`$\cos$ doit être évalué en $x^2$, pas en $x$.`, R`$\cos$ must be evaluated at $x^2$, not at $x$.`, R`يجب حساب $\cos$ في $x^2$ وليس في $x$.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`$g=\sin$, $f(x)=x^2$ : $(g\circ f)'(x)=f'(x)\,g'\big(f(x)\big)=2x\cos(x^2)$.`, R`$g=\sin$, $f(x)=x^2$: $(g\circ f)'(x)=f'(x)\,g'\big(f(x)\big)=2x\cos(x^2)$.`, R`$g=\sin$ و$f(x)=x^2$: $(g\circ f)'(x)=f'(x)\,g'\big(f(x)\big)=2x\cos(x^2)$.`) },
        { id: 'd6-u3', difficulty: 2, skill: L('Hypothèse sur les ensembles', 'The condition on the sets', 'شرط المجموعات'),
          stem: L(R`$f$ est dérivable sur $I$ et $g$ dérivable sur $J$. Quelle condition permet d’affirmer que $g\circ f$ est dérivable sur $I$ ?`, R`$f$ is differentiable on $I$ and $g$ on $J$. Which condition lets us say that $g\circ f$ is differentiable on $I$?`, R`$f$ قابلة للاشتقاق على $I$ و$g$ على $J$. أي شرط يسمح بالقول إن $g\circ f$ قابلة للاشتقاق على $I$؟`),
          options: [
            ok(same(R`$f(I)\subset J$`)),
            no(same(R`$I\subset J$`), L(R`$g$ est appliquée aux valeurs $f(x)$, pas aux $x$ : il faut que les <em>images</em> soient dans $J$.`, R`$g$ is applied to the values $f(x)$, not to the $x$: the <em>images</em> must lie in $J$.`, R`$g$ تطبق على القيم $f(x)$ وليس على $x$: يجب أن تكون <em>الصور</em> في $J$.`), 'chain-rule'),
            no(same(R`$J\subset f(I)$`), L(R`L’inclusion est dans le mauvais sens : une valeur $f(x)$ hors de $J$ rendrait $g\big(f(x)\big)$ indéfini.`, R`The inclusion goes the wrong way: a value $f(x)$ outside $J$ would make $g\big(f(x)\big)$ undefined.`, R`الاحتواء في الاتجاه الخاطئ: قيمة $f(x)$ خارج $J$ تجعل $g\big(f(x)\big)$ غير معرفة.`), 'chain-rule'),
            no(same(R`$I=J$`), L(R`Inutile et insuffisant : exemple $f(x)=x+5$ et $g=\sqrt{\ }$ sur $I=J=]0;1[$ : $f(I)=]5;6[\not\subset J$.`, R`Neither needed nor enough: e.g. $f(x)=x+5$ and $g=\sqrt{\ }$ on $I=J=]0;1[$: $f(I)=]5;6[\not\subset J$.`, R`غير ضروري وغير كاف: مثال $f(x)=x+5$ و$g=\sqrt{\ }$ على $I=J=]0;1[$: $f(I)=]5;6[\not\subset J$.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`Il faut $f(I)\subset J$ : pour tout $x\in I$, $f(x)$ est un point où $g$ est dérivable.`, R`We need $f(I)\subset J$: for every $x\in I$, $f(x)$ is a point where $g$ is differentiable.`, R`يلزم $f(I)\subset J$: لكل $x\in I$ تكون $f(x)$ نقطة تكون فيها $g$ قابلة للاشتقاق.`) }
      ],
      apply: [
        { id: 'd6-a1', difficulty: 2, skill: L('Puissance d’un cosinus', 'Power of a cosine', 'قوة جيب تمام'),
          stem: L(R`Que vaut la dérivée de $x\mapsto\cos^3x$ ?`, R`What is the derivative of $x\mapsto\cos^3x$?`, R`ما هي مشتقة $x\mapsto\cos^3x$؟`),
          options: [
            ok(same(R`$x\mapsto-3\sin x\cos^2x$`)),
            no(same(R`$x\mapsto3\cos^2x$`), L(R`Il manque la dérivée intérieure $(\cos x)'=-\sin x$.`, R`The inner derivative $(\cos x)'=-\sin x$ is missing.`, R`تنقص المشتقة الداخلية $(\cos x)'=-\sin x$.`), 'chain-rule'),
            no(same(R`$x\mapsto3\sin x\cos^2x$`), L(R`$\cos'=-\sin$ : le signe moins a disparu.`, R`$\cos'=-\sin$: the minus sign vanished.`, R`$\cos'=-\sin$: اختفت إشارة الناقص.`), 'derivative-table'),
            no(same(R`$x\mapsto-\sin^3x$`), L(R`On ne dérive pas « à l’intérieur de la puissance » : $(f^3)'=3f'f^2$.`, R`You do not differentiate “inside the power”: $(f^3)'=3f'f^2$.`, R`لا نشتق «داخل القوة»: $(f^3)'=3f'f^2$.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`$(f^3)'=3f'f^2$ avec $f=\cos$ : $3(-\sin x)\cos^2x=-3\sin x\cos^2x$.`, R`$(f^3)'=3f'f^2$ with $f=\cos$: $3(-\sin x)\cos^2x=-3\sin x\cos^2x$.`, R`$(f^3)'=3f'f^2$ مع $f=\cos$: $3(-\sin x)\cos^2x=-3\sin x\cos^2x$.`) },
        { id: 'd6-a2', difficulty: 2, skill: L('Composée en un point', 'Composition at a point', 'المركب في نقطة'),
          stem: L(R`Soit $h(x)=\sqrt{1+\sin x}$. Que vaut $h'(0)$ ?`, R`Let $h(x)=\sqrt{1+\sin x}$. What is $h'(0)$?`, R`لتكن $h(x)=\sqrt{1+\sin x}$. ما قيمة $h'(0)$؟`),
          options: [
            ok(same(R`$\frac12$`)),
            no(same('$1$'), L(R`$\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$ : le $2$ du dénominateur a été oublié.`, R`$\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$: the $2$ in the denominator was forgotten.`, R`$\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$: نسينا $2$ في المقام.`), 'derivative-table'),
            no(same('$0$'), L(R`$\sin0=0$, mais c’est $\cos0=1$ qui apparaît dans la dérivée.`, R`$\sin0=0$, but it is $\cos0=1$ that appears in the derivative.`, R`$\sin0=0$، لكن الذي يظهر في المشتقة هو $\cos0=1$.`), 'chain-rule'),
            no(same(R`$\frac{1}{2\sqrt2}$`), L(R`En $0$, $u(0)=1+\sin0=1$, donc $\sqrt{u(0)}=1$, pas $\sqrt2$.`, R`At $0$, $u(0)=1+\sin0=1$, so $\sqrt{u(0)}=1$, not $\sqrt2$.`, R`في $0$: $u(0)=1+\sin0=1$، إذن $\sqrt{u(0)}=1$ وليس $\sqrt2$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$u(x)=1+\sin x$ vaut $1>0$ en $0$ ; $h'(x)=\frac{\cos x}{2\sqrt{1+\sin x}}$, donc $h'(0)=\frac{1}{2\times1}=\frac12$.`, R`$u(x)=1+\sin x$ equals $1>0$ at $0$; $h'(x)=\frac{\cos x}{2\sqrt{1+\sin x}}$, so $h'(0)=\frac{1}{2\times1}=\frac12$.`, R`$u(x)=1+\sin x$ يساوي $1>0$ في $0$؛ $h'(x)=\frac{\cos x}{2\sqrt{1+\sin x}}$، إذن $h'(0)=\frac{1}{2\times1}=\frac12$.`) }
      ],
      mastery: [
        { id: 'd6-m1', difficulty: 3, skill: L('Lire des valeurs', 'Reading values', 'قراءة قيم'),
          stem: L(R`On sait que $f(1)=2$, $f'(1)=3$, $g'(1)=5$ et $g'(2)=-1$. Que vaut $(g\circ f)'(1)$ ?`, R`We know $f(1)=2$, $f'(1)=3$, $g'(1)=5$ and $g'(2)=-1$. What is $(g\circ f)'(1)$?`, R`نعلم أن $f(1)=2$ و$f'(1)=3$ و$g'(1)=5$ و$g'(2)=-1$. ما قيمة $(g\circ f)'(1)$؟`),
          options: [
            ok(same('$-3$')),
            no(same('$15$'), L(R`$g'(1)\times f'(1)$ : $g'$ doit être évaluée en $f(1)=2$.`, R`$g'(1)\times f'(1)$: $g'$ must be evaluated at $f(1)=2$.`, R`$g'(1)\times f'(1)$: يجب حساب $g'$ في $f(1)=2$.`), 'chain-rule'),
            no(same('$-1$'), L(R`C’est seulement $g'(2)$ : il faut multiplier par $f'(1)=3$.`, R`That is only $g'(2)$: multiply by $f'(1)=3$.`, R`هذا فقط $g'(2)$: يجب الضرب في $f'(1)=3$.`), 'chain-rule'),
            no(same('$-2$'), L(R`$g'(2)\times f(1)$ : on multiplie par la dérivée $f'(1)$, pas par la valeur $f(1)$.`, R`$g'(2)\times f(1)$: multiply by the derivative $f'(1)$, not the value $f(1)$.`, R`$g'(2)\times f(1)$: نضرب في المشتقة $f'(1)$ وليس في القيمة $f(1)$.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$(g\circ f)'(1)=g'\big(f(1)\big)\times f'(1)=g'(2)\times3=-3$.`, R`$(g\circ f)'(1)=g'\big(f(1)\big)\times f'(1)=g'(2)\times3=-3$.`, R`$(g\circ f)'(1)=g'\big(f(1)\big)\times f'(1)=g'(2)\times3=-3$.`) },
        { id: 'd6-m2', difficulty: 3, skill: L('Parité de la dérivée', 'Parity of the derivative', 'زوجية المشتقة'),
          stem: L(R`$f$ est paire et dérivable sur $\mathbb{R}$. Que peut-on dire de $f'$ ?`, R`$f$ is even and differentiable on $\mathbb{R}$. What can be said about $f'$?`, R`$f$ زوجية وقابلة للاشتقاق على $\mathbb{R}$. ماذا يمكن أن نقول عن $f'$؟`),
          options: [
            ok(L(R`$f'$ est impaire`, R`$f'$ is odd`, R`$f'$ فردية`)),
            no(L(R`$f'$ est paire`, R`$f'$ is even`, R`$f'$ زوجية`), L(R`En dérivant $x\mapsto f(-x)$, la composée fait apparaître le facteur $-1$ : $-f'(-x)=f'(x)$.`, R`Differentiating $x\mapsto f(-x)$, the chain rule brings out a factor $-1$: $-f'(-x)=f'(x)$.`, R`عند اشتقاق $x\mapsto f(-x)$ يظهر المركب العامل $-1$: $-f'(-x)=f'(x)$.`), 'chain-rule'),
            no(L(R`$f'$ est nulle`, R`$f'$ is zero`, R`$f'$ منعدمة`), L(R`$x^2$ est paire et sa dérivée $2x$ n’est pas nulle.`, R`$x^2$ is even and its derivative $2x$ is not zero.`, R`$x^2$ زوجية ومشتقتها $2x$ ليست منعدمة.`), 'proof-logic'),
            no(L('On ne peut rien dire', 'Nothing can be said', 'لا يمكن قول أي شيء'), L(R`On peut : dériver les deux membres de $f(-x)=f(x)$ donne une relation sur $f'$.`, R`We can: differentiating both sides of $f(-x)=f(x)$ gives a relation on $f'$.`, R`بل يمكن: اشتقاق طرفي $f(-x)=f(x)$ يعطي علاقة حول $f'$.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`Pour tout $x$ : $f(-x)=f(x)$. En dérivant (composée avec $x\mapsto-x$) : $-f'(-x)=f'(x)$, soit $f'(-x)=-f'(x)$ : $f'$ est impaire. Exemple : $(x^2)'=2x$.`, R`For all $x$: $f(-x)=f(x)$. Differentiating (composition with $x\mapsto-x$): $-f'(-x)=f'(x)$, i.e. $f'(-x)=-f'(x)$: $f'$ is odd. Example: $(x^2)'=2x$.`, R`لكل $x$: $f(-x)=f(x)$. بالاشتقاق (مركب مع $x\mapsto-x$): $-f'(-x)=f'(x)$، أي $f'(-x)=-f'(x)$: $f'$ فردية. مثال: $(x^2)'=2x$.`) }
      ]
    }
  };

  /* ───────── d7 · Réciproque ───────── */
  S.concepts.d7 = {
    sci: L(
R`<p><strong>Proposition 6.</strong> Soit $f$ continue et strictement monotone sur un intervalle $I$, et $x_0\in I$. Si $f$ est dérivable en $x_0$ <strong>avec $f'(x_0)\neq0$</strong>, alors $f^{-1}$ est dérivable en $y_0=f(x_0)$ et</p>
<p>$$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)} .$$</p>
<p><strong>Corollaire.</strong> Si $f$ est continue, strictement monotone et dérivable sur $I$ et si $f'$ ne s’annule pas sur $I$, alors $f^{-1}$ est dérivable sur $J=f(I)$ et, pour tout $x\in J$ : $\left(f^{-1}\right)'(x)=\dfrac{1}{f'\big(f^{-1}(x)\big)}$.</p>
<p><strong>Méthode.</strong> Pour calculer $\left(f^{-1}\right)'(y_0)$ sans connaître $f^{-1}$ : chercher le $x_0$ tel que $f(x_0)=y_0$, puis prendre l’inverse de $f'(x_0)$. <strong>Ne pas</strong> calculer $f'(y_0)$.</p>
<p><strong>Si $f'(x_0)=0$</strong>, $f^{-1}$ n’est pas dérivable en $y_0$ : sinon, en dérivant $f\big(f^{-1}(y)\big)=y$ en $y_0$, on aurait $f'(x_0)\times\left(f^{-1}\right)'(y_0)=1$, impossible. Géométriquement, la tangente horizontale devient verticale par la symétrie d’axe $y=x$.</p>`,
R`<p><strong>Proposition 6.</strong> Let $f$ be continuous and strictly monotone on an interval $I$, and $x_0\in I$. If $f$ is differentiable at $x_0$ <strong>with $f'(x_0)\neq0$</strong>, then $f^{-1}$ is differentiable at $y_0=f(x_0)$ and</p>
<p>$$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)} .$$</p>
<p><strong>Corollary.</strong> If $f$ is continuous, strictly monotone and differentiable on $I$ and $f'$ does not vanish on $I$, then $f^{-1}$ is differentiable on $J=f(I)$ and, for all $x\in J$: $\left(f^{-1}\right)'(x)=\dfrac{1}{f'\big(f^{-1}(x)\big)}$.</p>
<p><strong>Method.</strong> To compute $\left(f^{-1}\right)'(y_0)$ without knowing $f^{-1}$: find the $x_0$ with $f(x_0)=y_0$, then take the reciprocal of $f'(x_0)$. Do <strong>not</strong> compute $f'(y_0)$.</p>
<p><strong>If $f'(x_0)=0$</strong>, $f^{-1}$ is not differentiable at $y_0$: otherwise, differentiating $f\big(f^{-1}(y)\big)=y$ at $y_0$ would give $f'(x_0)\times\left(f^{-1}\right)'(y_0)=1$, impossible. Geometrically, the horizontal tangent becomes vertical under the reflection in $y=x$.</p>`,
R`<p><strong>الخاصية 6.</strong> لتكن $f$ متصلة ورتيبة قطعا على مجال $I$، و$x_0\in I$. إذا كانت $f$ قابلة للاشتقاق في $x_0$ <strong>مع $f'(x_0)\neq0$</strong> فإن $f^{-1}$ قابلة للاشتقاق في $y_0=f(x_0)$ و</p>
<p>$$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)} .$$</p>
<p><strong>نتيجة.</strong> إذا كانت $f$ متصلة ورتيبة قطعا وقابلة للاشتقاق على $I$ وكانت $f'$ لا تنعدم على $I$، فإن $f^{-1}$ قابلة للاشتقاق على $J=f(I)$ ولكل $x\in J$: $\left(f^{-1}\right)'(x)=\dfrac{1}{f'\big(f^{-1}(x)\big)}$.</p>
<p><strong>طريقة.</strong> لحساب $\left(f^{-1}\right)'(y_0)$ دون معرفة $f^{-1}$: نبحث عن $x_0$ بحيث $f(x_0)=y_0$، ثم نأخذ مقلوب $f'(x_0)$. <strong>لا</strong> نحسب $f'(y_0)$.</p>
<p><strong>إذا كان $f'(x_0)=0$</strong> فإن $f^{-1}$ غير قابلة للاشتقاق في $y_0$: وإلا فباشتقاق $f\big(f^{-1}(y)\big)=y$ في $y_0$ نحصل على $f'(x_0)\times\left(f^{-1}\right)'(y_0)=1$، وهذا مستحيل. هندسيا، المماس الأفقي يصبح عموديا بالتماثل بالنسبة للمستقيم $y=x$.</p>`),
    child: L(
R`<p>La courbe de $f^{-1}$ est le reflet de celle de $f$ dans le miroir $y=x$. Un reflet échange les axes : une pente $\frac{\text{montée}}{\text{avancée}}$ devient $\frac{\text{avancée}}{\text{montée}}$, c’est-à-dire son inverse.</p>
<p>Mais attention à « où » : le point $(x_0,y_0)$ de $f$ devient le point $(y_0,x_0)$ de $f^{-1}$. La pente de $f^{-1}$ en $y_0$ est donc l’inverse de la pente de $f$ en $x_0$.</p>
<p>Et une pente nulle (tangente horizontale) se reflète en une tangente verticale : pas de pente du tout. C’est pour cela qu’il faut $f'(x_0)\neq0$.</p>`,
R`<p>The graph of $f^{-1}$ is the reflection of the graph of $f$ in the mirror $y=x$. A reflection swaps the axes: a slope $\frac{\text{rise}}{\text{run}}$ becomes $\frac{\text{run}}{\text{rise}}$, its reciprocal.</p>
<p>But mind “where”: the point $(x_0,y_0)$ of $f$ becomes the point $(y_0,x_0)$ of $f^{-1}$. So the slope of $f^{-1}$ at $y_0$ is the reciprocal of the slope of $f$ at $x_0$.</p>
<p>And a zero slope (horizontal tangent) reflects into a vertical tangent: no slope at all. That is why we need $f'(x_0)\neq0$.</p>`,
R`<p>منحنى $f^{-1}$ هو انعكاس منحنى $f$ في المرآة $y=x$. والانعكاس يبادل المحورين: ميل $\frac{\text{الصعود}}{\text{التقدم}}$ يصبح $\frac{\text{التقدم}}{\text{الصعود}}$، أي مقلوبه.</p>
<p>لكن انتبه إلى «أين»: النقطة $(x_0,y_0)$ من $f$ تصبح النقطة $(y_0,x_0)$ من $f^{-1}$. إذن ميل $f^{-1}$ في $y_0$ هو مقلوب ميل $f$ في $x_0$.</p>
<p>والميل المنعدم (مماس أفقي) ينعكس إلى مماس عمودي: لا ميل إطلاقا. لهذا يلزم $f'(x_0)\neq0$.</p>`),
    stages: {
      understand: [
        { id: 'd7-u1', difficulty: 1, skill: L('Formule de la réciproque', 'Inverse function formula', 'صيغة الدالة العكسية'),
          stem: L(R`Avec $y_0=f(x_0)$ et $f'(x_0)\neq0$ (hypothèses de la proposition 6), que vaut $\left(f^{-1}\right)'(y_0)$ ?`, R`With $y_0=f(x_0)$ and $f'(x_0)\neq0$ (hypotheses of Proposition 6), what is $\left(f^{-1}\right)'(y_0)$?`, R`مع $y_0=f(x_0)$ و$f'(x_0)\neq0$ (فرضيات الخاصية 6)، ما قيمة $\left(f^{-1}\right)'(y_0)$؟`),
          options: [
            ok(same(R`$\dfrac{1}{f'(x_0)}$`)),
            no(same(R`$\dfrac{1}{f'(y_0)}$`), L(R`$f'$ se calcule au point $x_0=f^{-1}(y_0)$, pas en $y_0$.`, R`$f'$ is computed at $x_0=f^{-1}(y_0)$, not at $y_0$.`, R`$f'$ تحسب في النقطة $x_0=f^{-1}(y_0)$ وليس في $y_0$.`), 'inverse-derivative'),
            no(same(R`$f'(x_0)$`), L(R`La symétrie d’axe $y=x$ inverse les pentes : il faut $\frac{1}{f'(x_0)}$.`, R`The reflection in $y=x$ inverts slopes: we need $\frac{1}{f'(x_0)}$.`, R`التماثل بالنسبة لـ $y=x$ يقلب الميول: يلزم $\frac{1}{f'(x_0)}$.`), 'inverse-derivative'),
            no(same(R`$-\dfrac{1}{f'(x_0)}$`), L(R`$f^{-1}$ a le même sens de variation que $f$ : le signe ne change pas.`, R`$f^{-1}$ has the same monotonicity as $f$: the sign does not change.`, R`$f^{-1}$ لها نفس منحى التغير الذي لـ $f$: الإشارة لا تتغير.`), 'inverse-derivative')
          ], answer: 0,
          explanation: L(R`Proposition 6 : $\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$ où $x_0=f^{-1}(y_0)$.`, R`Proposition 6: $\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$ where $x_0=f^{-1}(y_0)$.`, R`الخاصية 6: $\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$ حيث $x_0=f^{-1}(y_0)$.`) },
        { id: 'd7-u2', difficulty: 1, skill: L('Calculer sans connaître $f^{-1}$', 'Computing without knowing $f^{-1}$', 'الحساب دون معرفة $f^{-1}$'),
          stem: L(R`$f(x)=x^3+x$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Que vaut $\left(f^{-1}\right)'(2)$ ?`, R`$f(x)=x^3+x$ is a bijection from $\mathbb{R}$ onto $\mathbb{R}$. What is $\left(f^{-1}\right)'(2)$?`, R`$f(x)=x^3+x$ تقابل من $\mathbb{R}$ نحو $\mathbb{R}$. ما قيمة $\left(f^{-1}\right)'(2)$؟`),
          options: [
            ok(same(R`$\frac14$`)),
            no(same(R`$\frac{1}{13}$`), L(R`$13=f'(2)$ : $f'$ doit être évaluée en $f^{-1}(2)=1$, pas en $2$.`, R`$13=f'(2)$: $f'$ must be evaluated at $f^{-1}(2)=1$, not at $2$.`, R`$13=f'(2)$: يجب حساب $f'$ في $f^{-1}(2)=1$ وليس في $2$.`), 'inverse-derivative'),
            no(same('$4$'), L(R`$4=f'(1)$ : il faut prendre son inverse.`, R`$4=f'(1)$: take its reciprocal.`, R`$4=f'(1)$: يجب أخذ مقلوبه.`), 'inverse-derivative'),
            no(same(R`$\frac12$`), L(R`$\frac12=\frac{1}{f(1)}$ : c’est la dérivée $f'(1)=3+1$ qu’il faut inverser.`, R`$\frac12=\frac{1}{f(1)}$: it is the derivative $f'(1)=3+1$ that must be inverted.`, R`$\frac12=\frac{1}{f(1)}$: المشتقة $f'(1)=3+1$ هي التي يجب قلبها.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$f(1)=2$, donc $f^{-1}(2)=1$. $f'(x)=3x^2+1$, $f'(1)=4\neq0$ : $\left(f^{-1}\right)'(2)=\frac{1}{f'(1)}=\frac14$.`, R`$f(1)=2$, so $f^{-1}(2)=1$. $f'(x)=3x^2+1$, $f'(1)=4\neq0$: $\left(f^{-1}\right)'(2)=\frac{1}{f'(1)}=\frac14$.`, R`$f(1)=2$ إذن $f^{-1}(2)=1$. $f'(x)=3x^2+1$ و$f'(1)=4\neq0$: $\left(f^{-1}\right)'(2)=\frac{1}{f'(1)}=\frac14$.`) },
        { id: 'd7-u3', difficulty: 2, skill: L('Quand la condition échoue', 'When the condition fails', 'عندما يختل الشرط'),
          stem: L(R`$x\mapsto\sqrt[3]{x}$ est la réciproque de $x\mapsto x^3$ sur $[0;+\infty[$. Pourquoi n’est-elle pas dérivable en $0$ ?`, R`$x\mapsto\sqrt[3]{x}$ is the inverse of $x\mapsto x^3$ on $[0;+\infty[$. Why is it not differentiable at $0$?`, R`$x\mapsto\sqrt[3]{x}$ هي الدالة العكسية لـ $x\mapsto x^3$ على $[0;+\infty[$. لماذا ليست قابلة للاشتقاق في $0$؟`),
          options: [
            ok(L(R`Parce que $(x^3)'$ s’annule en $0$ : la tangente horizontale devient verticale`, R`Because $(x^3)'$ vanishes at $0$: the horizontal tangent becomes vertical`, R`لأن $(x^3)'$ تنعدم في $0$: المماس الأفقي يصبح عموديا`)),
            no(L(R`Parce qu’elle n’est pas continue en $0$`, R`Because it is not continuous at $0$`, R`لأنها غير متصلة في $0$`), L(R`$\sqrt[3]{x}\to0=\sqrt[3]{0}$ : elle est continue en $0$.`, R`$\sqrt[3]{x}\to0=\sqrt[3]{0}$: it is continuous at $0$.`, R`$\sqrt[3]{x}\to0=\sqrt[3]{0}$: إنها متصلة في $0$.`), 'continuity-derivability'),
            no(L(R`Elle est dérivable en $0$, puisque $x^3$ est dérivable`, R`It is differentiable at $0$, since $x^3$ is differentiable`, R`إنها قابلة للاشتقاق في $0$ لأن $x^3$ قابلة للاشتقاق`), L(R`La proposition 6 exige aussi $f'(x_0)\neq0$ ; ici $f'(0)=0$.`, R`Proposition 6 also requires $f'(x_0)\neq0$; here $f'(0)=0$.`, R`الخاصية 6 تتطلب أيضا $f'(x_0)\neq0$؛ وهنا $f'(0)=0$.`), 'inverse-derivative'),
            no(L(R`Parce que $\sqrt[3]{0}=0$`, R`Because $\sqrt[3]{0}=0$`, R`لأن $\sqrt[3]{0}=0$`), L(R`Une valeur nulle n’empêche rien : $x\mapsto x$ vaut $0$ en $0$ et y est dérivable.`, R`A zero value prevents nothing: $x\mapsto x$ is $0$ at $0$ and differentiable there.`, R`القيمة المنعدمة لا تمنع شيئا: $x\mapsto x$ تساوي $0$ في $0$ وهي قابلة للاشتقاق فيه.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$(x^3)'=3x^2$ s’annule en $0$. Si $\sqrt[3]{\ }$ était dérivable en $0$, dériver $\left(\sqrt[3]{x}\right)^3=x$ donnerait $0\times\left(\sqrt[3]{\ }\right)'(0)=1$ : impossible. Directement : $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}\to+\infty$.`, R`$(x^3)'=3x^2$ vanishes at $0$. If $\sqrt[3]{\ }$ were differentiable at $0$, differentiating $\left(\sqrt[3]{x}\right)^3=x$ would give $0\times\left(\sqrt[3]{\ }\right)'(0)=1$: impossible. Directly: $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}\to+\infty$.`, R`$(x^3)'=3x^2$ تنعدم في $0$. لو كانت $\sqrt[3]{\ }$ قابلة للاشتقاق في $0$، لأعطى اشتقاق $\left(\sqrt[3]{x}\right)^3=x$ المتساوية $0\times\left(\sqrt[3]{\ }\right)'(0)=1$: مستحيل. مباشرة: $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}\to+\infty$.`) }
      ],
      apply: [
        { id: 'd7-a1', difficulty: 2, skill: L('Arctan comme réciproque', 'Arctan as an inverse', 'Arctan كدالة عكسية'),
          stem: L(R`$\arctan$ est la réciproque de $\tan$ sur $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. Avec la proposition 6, que vaut $\arctan'(1)$ ?`, R`$\arctan$ is the inverse of $\tan$ on $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. Using Proposition 6, what is $\arctan'(1)$?`, R`$\arctan$ هي الدالة العكسية لـ $\tan$ على $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. باستعمال الخاصية 6، ما قيمة $\arctan'(1)$؟`),
          options: [
            ok(same(R`$\frac12$`)),
            no(same('$2$'), L(R`$2=\tan'\!\left(\frac{\pi}{4}\right)$ : il faut prendre l’inverse.`, R`$2=\tan'\!\left(\frac{\pi}{4}\right)$: take the reciprocal.`, R`$2=\tan'\!\left(\frac{\pi}{4}\right)$: يجب أخذ المقلوب.`), 'inverse-derivative'),
            no(same(R`$\frac{1}{1+\tan^2 1}$`), L(R`$\tan'$ doit être évaluée en $\arctan1=\frac{\pi}{4}$, pas en $1$.`, R`$\tan'$ must be evaluated at $\arctan1=\frac{\pi}{4}$, not at $1$.`, R`يجب حساب $\tan'$ في $\arctan1=\frac{\pi}{4}$ وليس في $1$.`), 'inverse-derivative'),
            no(same(R`$\frac{\pi}{4}$`), L(R`$\frac{\pi}{4}=\arctan1$ : c’est la valeur, pas la dérivée.`, R`$\frac{\pi}{4}=\arctan1$: that is the value, not the derivative.`, R`$\frac{\pi}{4}=\arctan1$: هذه القيمة وليست المشتقة.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$\tan\frac{\pi}{4}=1$ et $\tan'\!\left(\frac{\pi}{4}\right)=1+1^2=2\neq0$, donc $\arctan'(1)=\frac{1}{2}$ (ce que confirmera la formule $\frac{1}{1+x^2}$).`, R`$\tan\frac{\pi}{4}=1$ and $\tan'\!\left(\frac{\pi}{4}\right)=1+1^2=2\neq0$, so $\arctan'(1)=\frac{1}{2}$ (as the formula $\frac{1}{1+x^2}$ will confirm).`, R`$\tan\frac{\pi}{4}=1$ و$\tan'\!\left(\frac{\pi}{4}\right)=1+1^2=2\neq0$، إذن $\arctan'(1)=\frac{1}{2}$ (وهذا ما ستؤكده الصيغة $\frac{1}{1+x^2}$).`) },
        { id: 'd7-a2', difficulty: 2, skill: L('Le corollaire', 'The corollary', 'النتيجة'),
          stem: L(R`$f(x)=x^2+1$ est une bijection de $[0;+\infty[$ sur $[1;+\infty[$. Que vaut $\left(f^{-1}\right)'(5)$ ?`, R`$f(x)=x^2+1$ is a bijection from $[0;+\infty[$ onto $[1;+\infty[$. What is $\left(f^{-1}\right)'(5)$?`, R`$f(x)=x^2+1$ تقابل من $[0;+\infty[$ نحو $[1;+\infty[$. ما قيمة $\left(f^{-1}\right)'(5)$؟`),
          options: [
            ok(same(R`$\frac14$`)),
            no(same(R`$\frac{1}{10}$`), L(R`$10=f'(5)$ : il faut $f'\big(f^{-1}(5)\big)=f'(2)$.`, R`$10=f'(5)$: we need $f'\big(f^{-1}(5)\big)=f'(2)$.`, R`$10=f'(5)$: يلزم $f'\big(f^{-1}(5)\big)=f'(2)$.`), 'inverse-derivative'),
            no(same('$4$'), L(R`$4=f'(2)$ : la dérivée de la réciproque est son inverse.`, R`$4=f'(2)$: the derivative of the inverse is its reciprocal.`, R`$4=f'(2)$: مشتقة العكسية هي مقلوبه.`), 'inverse-derivative'),
            no(same(R`$\frac{1}{2\sqrt5}$`), L(R`Ce serait la dérivée de $\sqrt x$ en $5$ ; or $f^{-1}(x)=\sqrt{x-1}$.`, R`That would be the derivative of $\sqrt x$ at $5$; but $f^{-1}(x)=\sqrt{x-1}$.`, R`هذه مشتقة $\sqrt x$ في $5$؛ لكن $f^{-1}(x)=\sqrt{x-1}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f^{-1}(5)=2$ (car $2^2+1=5$ et $2\ge0$), $f'(2)=4$ : $\left(f^{-1}\right)'(5)=\frac{1}{4}$. Contrôle : $f^{-1}(x)=\sqrt{x-1}$ a pour dérivée $\frac{1}{2\sqrt{x-1}}$, qui vaut $\frac14$ en $5$.`, R`$f^{-1}(5)=2$ (since $2^2+1=5$ and $2\ge0$), $f'(2)=4$: $\left(f^{-1}\right)'(5)=\frac{1}{4}$. Check: $f^{-1}(x)=\sqrt{x-1}$ has derivative $\frac{1}{2\sqrt{x-1}}$, which is $\frac14$ at $5$.`, R`$f^{-1}(5)=2$ (لأن $2^2+1=5$ و$2\ge0$)، $f'(2)=4$: $\left(f^{-1}\right)'(5)=\frac{1}{4}$. تحقق: $f^{-1}(x)=\sqrt{x-1}$ مشتقتها $\frac{1}{2\sqrt{x-1}}$ التي تساوي $\frac14$ في $5$.`) }
      ],
      mastery: [
        { id: 'd7-m1', difficulty: 3, skill: L('Points de non-dérivabilité', 'Points of non-differentiability', 'نقط عدم قابلية الاشتقاق'),
          stem: L(R`$f(x)=x+\sin x$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$. En quels points $f^{-1}$ n’est-elle pas dérivable ?`, R`$f(x)=x+\sin x$ is a bijection from $\mathbb{R}$ onto $\mathbb{R}$. At which points is $f^{-1}$ not differentiable?`, R`$f(x)=x+\sin x$ تقابل من $\mathbb{R}$ نحو $\mathbb{R}$. في أي نقط تكون $f^{-1}$ غير قابلة للاشتقاق؟`),
          options: [
            ok(L(R`Aux points $y=\pi+2k\pi$, $k\in\mathbb{Z}$`, R`At the points $y=\pi+2k\pi$, $k\in\mathbb{Z}$`, R`في النقط $y=\pi+2k\pi$، $k\in\mathbb{Z}$`)),
            no(L(R`Nulle part : $f$ est dérivable sur $\mathbb{R}$`, R`Nowhere: $f$ is differentiable on $\mathbb{R}$`, R`في أي نقطة: $f$ قابلة للاشتقاق على $\mathbb{R}$`), L(R`Il faut aussi $f'\neq0$ ; or $f'(x)=1+\cos x$ s’annule en $x=\pi+2k\pi$.`, R`We also need $f'\neq0$; but $f'(x)=1+\cos x$ vanishes at $x=\pi+2k\pi$.`, R`يلزم أيضا $f'\neq0$؛ لكن $f'(x)=1+\cos x$ تنعدم في $x=\pi+2k\pi$.`), 'inverse-derivative'),
            no(L(R`Aux points $y=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`, R`At the points $y=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`, R`في النقط $y=\frac{\pi}{2}+k\pi$، $k\in\mathbb{Z}$`), L(R`Ce sont les zéros de $\cos$, pas ceux de $1+\cos$.`, R`Those are the zeros of $\cos$, not of $1+\cos$.`, R`هذه أصفار $\cos$ وليست أصفار $1+\cos$.`), 'algebra'),
            no(L(R`Seulement en $y=0$`, R`Only at $y=0$`, R`فقط في $y=0$`), L(R`$f'(0)=2\neq0$ : $f^{-1}$ est dérivable en $f(0)=0$.`, R`$f'(0)=2\neq0$: $f^{-1}$ is differentiable at $f(0)=0$.`, R`$f'(0)=2\neq0$: $f^{-1}$ قابلة للاشتقاق في $f(0)=0$.`), 'inverse-derivative')
          ], answer: 0,
          explanation: L(R`$f'(x)=1+\cos x$ s’annule exactement en $x_k=\pi+2k\pi$, et $f(x_k)=\pi+2k\pi+\sin x_k=\pi+2k\pi$. Ailleurs, la proposition 6 donne la dérivabilité ; en ces $y_k$, si $f^{-1}$ était dérivable on aurait $f'(x_k)\left(f^{-1}\right)'(y_k)=1$ avec $f'(x_k)=0$ : impossible.`, R`$f'(x)=1+\cos x$ vanishes exactly at $x_k=\pi+2k\pi$, and $f(x_k)=\pi+2k\pi+\sin x_k=\pi+2k\pi$. Elsewhere, Proposition 6 gives differentiability; at these $y_k$, if $f^{-1}$ were differentiable we would have $f'(x_k)\left(f^{-1}\right)'(y_k)=1$ with $f'(x_k)=0$: impossible.`, R`$f'(x)=1+\cos x$ تنعدم بالضبط في $x_k=\pi+2k\pi$، و$f(x_k)=\pi+2k\pi+\sin x_k=\pi+2k\pi$. في غيرها تعطي الخاصية 6 قابلية الاشتقاق؛ وفي هذه النقط $y_k$ لو كانت $f^{-1}$ قابلة للاشتقاق لكان $f'(x_k)\left(f^{-1}\right)'(y_k)=1$ مع $f'(x_k)=0$: مستحيل.`) },
        { id: 'd7-m2', difficulty: 3, skill: L('Trouver l’antécédent', 'Finding the preimage', 'إيجاد السابق'),
          stem: L(R`$f(x)=x^5+x^3+x$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, de réciproque $g$. Que vaut $g'(3)$ ?`, R`$f(x)=x^5+x^3+x$ is a bijection from $\mathbb{R}$ onto $\mathbb{R}$, with inverse $g$. What is $g'(3)$?`, R`$f(x)=x^5+x^3+x$ تقابل من $\mathbb{R}$ نحو $\mathbb{R}$، دالتها العكسية $g$. ما قيمة $g'(3)$؟`),
          options: [
            ok(same(R`$\frac19$`)),
            no(same('$9$'), L(R`$9=f'(1)$ : il faut son inverse.`, R`$9=f'(1)$: take its reciprocal.`, R`$9=f'(1)$: يجب أخذ مقلوبه.`), 'inverse-derivative'),
            no(same(R`$\frac{1}{433}$`), L(R`$433=f'(3)$ : $f'$ s’évalue en $g(3)=1$, pas en $3$.`, R`$433=f'(3)$: $f'$ is evaluated at $g(3)=1$, not at $3$.`, R`$433=f'(3)$: تحسب $f'$ في $g(3)=1$ وليس في $3$.`), 'inverse-derivative'),
            no(same(R`$\frac13$`), L(R`$\frac13=\frac{1}{f(1)}$ : c’est $f'(1)$ qu’il faut inverser.`, R`$\frac13=\frac{1}{f(1)}$: it is $f'(1)$ that must be inverted.`, R`$\frac13=\frac{1}{f(1)}$: الذي يجب قلبه هو $f'(1)$.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$f(1)=1+1+1=3$ donc $g(3)=1$. $f'(x)=5x^4+3x^2+1>0$, $f'(1)=9$ : $g'(3)=\frac{1}{f'(1)}=\frac19$.`, R`$f(1)=1+1+1=3$ so $g(3)=1$. $f'(x)=5x^4+3x^2+1>0$, $f'(1)=9$: $g'(3)=\frac{1}{f'(1)}=\frac19$.`, R`$f(1)=1+1+1=3$ إذن $g(3)=1$. $f'(x)=5x^4+3x^2+1>0$ و$f'(1)=9$: $g'(3)=\frac{1}{f'(1)}=\frac19$.`) }
      ]
    }
  };

  /* ───────── d8 · Arctan, racines n-ièmes, puissances rationnelles ───────── */
  S.concepts.d8 = {
    sci: L(
R`<p><strong>Proposition 7.</strong> $\arctan$ est dérivable sur $\mathbb{R}$ et $\arctan'(x)=\dfrac{1}{1+x^2}$. Si $u$ est dérivable sur $I$, $x\mapsto\arctan\big(u(x)\big)$ est dérivable sur $I$, de dérivée $\dfrac{u'(x)}{1+u^2(x)}$.</p>
<p><strong>Proposition 8.</strong> Pour $n\ge2$, $x\mapsto\sqrt[n]{x}$ est dérivable sur $\mathbb{R}_+^*$ et</p>
<p>$$\left(\sqrt[n]{x}\right)'=\left(x^{\frac1n}\right)'=\frac1n x^{\frac1n-1}=\frac{1}{n\sqrt[n]{x^{n-1}}} .$$</p>
<p>Si $u$ est dérivable et <strong>strictement positive</strong> sur $I$ : $\left(\sqrt[n]{u}\right)'=\dfrac{u'}{n\left(\sqrt[n]{u}\right)^{n-1}}$.</p>
<p><strong>Proposition 9.</strong> Pour $r\in\mathbb{Q}^*$, $x\mapsto x^r$ est dérivable sur $\mathbb{R}_+^*$ de dérivée $rx^{r-1}$ ; si $u>0$ dérivable sur $I$, $(u^r)'=ru'u^{r-1}$.</p>
<p><strong>Origine des formules.</strong> $\arctan$ est la réciproque de $\tan$ : $\arctan'(x)=\frac{1}{\tan'(\arctan x)}=\frac{1}{1+x^2}$. De même $\sqrt[n]{\ }$ est la réciproque de $x\mapsto x^n$ sur $\mathbb{R}_+$, dont la dérivée s’annule en $0$ : d’où l’exclusion de $0$.</p>`,
R`<p><strong>Proposition 7.</strong> $\arctan$ is differentiable on $\mathbb{R}$ and $\arctan'(x)=\dfrac{1}{1+x^2}$. If $u$ is differentiable on $I$, $x\mapsto\arctan\big(u(x)\big)$ is differentiable on $I$, with derivative $\dfrac{u'(x)}{1+u^2(x)}$.</p>
<p><strong>Proposition 8.</strong> For $n\ge2$, $x\mapsto\sqrt[n]{x}$ is differentiable on $\mathbb{R}_+^*$ and</p>
<p>$$\left(\sqrt[n]{x}\right)'=\left(x^{\frac1n}\right)'=\frac1n x^{\frac1n-1}=\frac{1}{n\sqrt[n]{x^{n-1}}} .$$</p>
<p>If $u$ is differentiable and <strong>strictly positive</strong> on $I$: $\left(\sqrt[n]{u}\right)'=\dfrac{u'}{n\left(\sqrt[n]{u}\right)^{n-1}}$.</p>
<p><strong>Proposition 9.</strong> For $r\in\mathbb{Q}^*$, $x\mapsto x^r$ is differentiable on $\mathbb{R}_+^*$ with derivative $rx^{r-1}$; if $u>0$ is differentiable on $I$, $(u^r)'=ru'u^{r-1}$.</p>
<p><strong>Where the formulas come from.</strong> $\arctan$ is the inverse of $\tan$: $\arctan'(x)=\frac{1}{\tan'(\arctan x)}=\frac{1}{1+x^2}$. Likewise $\sqrt[n]{\ }$ is the inverse of $x\mapsto x^n$ on $\mathbb{R}_+$, whose derivative vanishes at $0$: hence $0$ is excluded.</p>`,
R`<p><strong>الخاصية 7.</strong> $\arctan$ قابلة للاشتقاق على $\mathbb{R}$ و$\arctan'(x)=\dfrac{1}{1+x^2}$. إذا كانت $u$ قابلة للاشتقاق على $I$ فإن $x\mapsto\arctan\big(u(x)\big)$ قابلة للاشتقاق على $I$ ومشتقتها $\dfrac{u'(x)}{1+u^2(x)}$.</p>
<p><strong>الخاصية 8.</strong> من أجل $n\ge2$، الدالة $x\mapsto\sqrt[n]{x}$ قابلة للاشتقاق على $\mathbb{R}_+^*$ و</p>
<p>$$\left(\sqrt[n]{x}\right)'=\left(x^{\frac1n}\right)'=\frac1n x^{\frac1n-1}=\frac{1}{n\sqrt[n]{x^{n-1}}} .$$</p>
<p>إذا كانت $u$ قابلة للاشتقاق و<strong>موجبة قطعا</strong> على $I$: $\left(\sqrt[n]{u}\right)'=\dfrac{u'}{n\left(\sqrt[n]{u}\right)^{n-1}}$.</p>
<p><strong>الخاصية 9.</strong> من أجل $r\in\mathbb{Q}^*$، الدالة $x\mapsto x^r$ قابلة للاشتقاق على $\mathbb{R}_+^*$ ومشتقتها $rx^{r-1}$؛ وإذا كانت $u>0$ قابلة للاشتقاق على $I$ فإن $(u^r)'=ru'u^{r-1}$.</p>
<p><strong>أصل الصيغ.</strong> $\arctan$ هي عكسية $\tan$: $\arctan'(x)=\frac{1}{\tan'(\arctan x)}=\frac{1}{1+x^2}$. وكذلك $\sqrt[n]{\ }$ هي عكسية $x\mapsto x^n$ على $\mathbb{R}_+$، التي تنعدم مشتقتها في $0$: ومن هنا استثناء $0$.</p>`),
    child: L(
R`<p>Bonne nouvelle : rien de vraiment nouveau ici. $\arctan$ et $\sqrt[n]{\ }$ sont des réciproques, et la règle de la réciproque donne leurs dérivées une fois pour toutes.</p>
<p>Pour les racines, pense en puissances : $\sqrt[3]{x}=x^{1/3}$, et la règle « l’exposant descend devant et diminue de $1$ » marche encore : $\frac13x^{-2/3}$.</p>
<p>Deux réflexes : la variable doit être strictement positive (pas de dérivée en $0$ pour une racine), et pour $\arctan(u)$ ou $\sqrt[n]{u}$ on n’oublie jamais de multiplier par $u'$.</p>`,
R`<p>Good news: nothing really new here. $\arctan$ and $\sqrt[n]{\ }$ are inverse functions, and the inverse rule gives their derivatives once and for all.</p>
<p>For roots, think in powers: $\sqrt[3]{x}=x^{1/3}$, and the rule “the exponent comes down in front and drops by $1$” still works: $\frac13x^{-2/3}$.</p>
<p>Two reflexes: the variable must be strictly positive (no derivative at $0$ for a root), and for $\arctan(u)$ or $\sqrt[n]{u}$ never forget to multiply by $u'$.</p>`,
R`<p>خبر سار: لا شيء جديد حقا هنا. $\arctan$ و$\sqrt[n]{\ }$ دالتان عكسيتان، وقاعدة العكسية تعطي مشتقتيهما مرة واحدة وإلى الأبد.</p>
<p>بالنسبة للجذور فكّر بالقوى: $\sqrt[3]{x}=x^{1/3}$، والقاعدة «الأس ينزل إلى الأمام وينقص بـ $1$» ما زالت صالحة: $\frac13x^{-2/3}$.</p>
<p>ردّا فعل: المتغير يجب أن يكون موجبا قطعا (لا مشتقة في $0$ للجذر)، وبالنسبة لـ $\arctan(u)$ أو $\sqrt[n]{u}$ لا ننسى أبدا الضرب في $u'$.</p>`),
    stages: {
      understand: [
        { id: 'd8-u1', difficulty: 1, skill: L('Dérivée d’$\\arctan$', 'Derivative of $\\arctan$', 'مشتقة $\\arctan$'),
          stem: L(R`Que vaut $\arctan'(x)$ pour $x\in\mathbb{R}$ ?`, R`What is $\arctan'(x)$ for $x\in\mathbb{R}$?`, R`ما قيمة $\arctan'(x)$ من أجل $x\in\mathbb{R}$؟`),
          options: [
            ok(same(R`$\dfrac{1}{1+x^2}$`)),
            no(same(R`$1+\tan^2x$`), L(R`C’est la dérivée de $\tan$, la fonction dont $\arctan$ est la réciproque.`, R`That is the derivative of $\tan$, the function whose inverse is $\arctan$.`, R`هذه مشتقة $\tan$، الدالة التي عكسيتها $\arctan$.`), 'arctan-derivative'),
            no(same(R`$\dfrac{1}{1-x^2}$`), L(R`Le signe est $+$ : $1+x^2$, qui ne s’annule jamais.`, R`The sign is $+$: $1+x^2$, which never vanishes.`, R`الإشارة $+$: $1+x^2$ الذي لا ينعدم أبدا.`), 'arctan-derivative'),
            no(same(R`$\dfrac{1}{\cos^2x}$`), L(R`Encore la dérivée de $\tan$, et en $x$ au lieu de $\arctan x$.`, R`Again the derivative of $\tan$, and at $x$ instead of $\arctan x$.`, R`مرة أخرى مشتقة $\tan$، وفي $x$ بدل $\arctan x$.`), 'inverse-derivative')
          ], answer: 0,
          explanation: L(R`Proposition 7 : $\arctan'(x)=\frac{1}{1+x^2}$ sur $\mathbb{R}$.`, R`Proposition 7: $\arctan'(x)=\frac{1}{1+x^2}$ on $\mathbb{R}$.`, R`الخاصية 7: $\arctan'(x)=\frac{1}{1+x^2}$ على $\mathbb{R}$.`) },
        { id: 'd8-u2', difficulty: 1, skill: L('$\\arctan$ d’une fonction', '$\\arctan$ of a function', '$\\arctan$ لدالة'),
          stem: L(R`Que vaut la dérivée de $x\mapsto\arctan(2x)$ ?`, R`What is the derivative of $x\mapsto\arctan(2x)$?`, R`ما هي مشتقة $x\mapsto\arctan(2x)$؟`),
          options: [
            ok(same(R`$x\mapsto\dfrac{2}{1+4x^2}$`)),
            no(same(R`$x\mapsto\dfrac{1}{1+4x^2}$`), L(R`Il manque $u'(x)=2$ au numérateur.`, R`$u'(x)=2$ is missing from the numerator.`, R`ينقص $u'(x)=2$ في البسط.`), 'chain-rule'),
            no(same(R`$x\mapsto\dfrac{2}{1+2x^2}$`), L(R`Au dénominateur il faut $u^2=(2x)^2=4x^2$.`, R`The denominator needs $u^2=(2x)^2=4x^2$.`, R`في المقام يلزم $u^2=(2x)^2=4x^2$.`), 'algebra'),
            no(same(R`$x\mapsto\dfrac{2}{1+x^2}$`), L(R`$\arctan'$ s’évalue en $u(x)=2x$, pas en $x$.`, R`$\arctan'$ is evaluated at $u(x)=2x$, not at $x$.`, R`$\arctan'$ تحسب في $u(x)=2x$ وليس في $x$.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`$\big(\arctan u\big)'=\frac{u'}{1+u^2}$ avec $u=2x$ : $\frac{2}{1+4x^2}$.`, R`$\big(\arctan u\big)'=\frac{u'}{1+u^2}$ with $u=2x$: $\frac{2}{1+4x^2}$.`, R`$\big(\arctan u\big)'=\frac{u'}{1+u^2}$ مع $u=2x$: $\frac{2}{1+4x^2}$.`) },
        { id: 'd8-u3', difficulty: 2, skill: L('Racine cubique', 'Cube root', 'الجذر المكعب'),
          stem: L(R`Soit $f(x)=\sqrt[3]{x}$ sur $\mathbb{R}_+^*$. Que vaut $f'(8)$ ?`, R`Let $f(x)=\sqrt[3]{x}$ on $\mathbb{R}_+^*$. What is $f'(8)$?`, R`لتكن $f(x)=\sqrt[3]{x}$ على $\mathbb{R}_+^*$. ما قيمة $f'(8)$؟`),
          options: [
            ok(same(R`$\frac{1}{12}$`)),
            no(same(R`$\frac16$`), L(R`Le dénominateur est $3\sqrt[3]{x^2}=3\sqrt[3]{64}=12$, pas $3\sqrt[3]{8}=6$.`, R`The denominator is $3\sqrt[3]{x^2}=3\sqrt[3]{64}=12$, not $3\sqrt[3]{8}=6$.`, R`المقام هو $3\sqrt[3]{x^2}=3\sqrt[3]{64}=12$ وليس $3\sqrt[3]{8}=6$.`), 'root-power'),
            no(same(R`$\frac{1}{24}$`), L(R`$3\times8$ : il faut la racine cubique de $x^2$, pas $x$.`, R`$3\times8$: you need the cube root of $x^2$, not $x$ itself.`, R`$3\times8$: يلزم الجذر المكعب لـ $x^2$ وليس $x$ نفسه.`), 'root-power'),
            no(same('$2$'), L(R`$2=\sqrt[3]{8}$ : c’est la valeur.`, R`$2=\sqrt[3]{8}$: that is the value.`, R`$2=\sqrt[3]{8}$: هذه القيمة.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$\left(\sqrt[3]{x}\right)'=\frac{1}{3\sqrt[3]{x^2}}$ ; en $8$ : $\frac{1}{3\sqrt[3]{64}}=\frac{1}{3\times4}=\frac{1}{12}$.`, R`$\left(\sqrt[3]{x}\right)'=\frac{1}{3\sqrt[3]{x^2}}$; at $8$: $\frac{1}{3\sqrt[3]{64}}=\frac{1}{3\times4}=\frac{1}{12}$.`, R`$\left(\sqrt[3]{x}\right)'=\frac{1}{3\sqrt[3]{x^2}}$؛ في $8$: $\frac{1}{3\sqrt[3]{64}}=\frac{1}{3\times4}=\frac{1}{12}$.`) }
      ],
      apply: [
        { id: 'd8-a1', difficulty: 2, skill: L('Puissance rationnelle', 'Rational power', 'قوة جذرية'),
          stem: L(R`Soit $f(x)=x\sqrt{x}$ sur $\mathbb{R}_+^*$. Que vaut $f'(4)$ ?`, R`Let $f(x)=x\sqrt{x}$ on $\mathbb{R}_+^*$. What is $f'(4)$?`, R`لتكن $f(x)=x\sqrt{x}$ على $\mathbb{R}_+^*$. ما قيمة $f'(4)$؟`),
          options: [
            ok(same('$3$')),
            no(same('$6$'), L(R`$f'(x)=\frac32x^{\frac12}=\frac32\sqrt x$ : en $4$ on prend $\sqrt4=2$, pas $4$.`, R`$f'(x)=\frac32x^{\frac12}=\frac32\sqrt x$: at $4$ use $\sqrt4=2$, not $4$.`, R`$f'(x)=\frac32x^{\frac12}=\frac32\sqrt x$: في $4$ نأخذ $\sqrt4=2$ وليس $4$.`), 'root-power'),
            no(same(R`$\frac14$`), L(R`$\frac14$ est la dérivée de $\sqrt x$ en $4$ ; ici $f(x)=x^{\frac32}$.`, R`$\frac14$ is the derivative of $\sqrt x$ at $4$; here $f(x)=x^{\frac32}$.`, R`$\frac14$ هي مشتقة $\sqrt x$ في $4$؛ هنا $f(x)=x^{\frac32}$.`), 'root-power'),
            no(same('$8$'), L(R`$8=f(4)$ : c’est la valeur.`, R`$8=f(4)$: that is the value.`, R`$8=f(4)$: هذه القيمة.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$x\sqrt x=x^{\frac32}$, donc $f'(x)=\frac32x^{\frac12}=\frac32\sqrt x$ et $f'(4)=\frac32\times2=3$.`, R`$x\sqrt x=x^{\frac32}$, so $f'(x)=\frac32x^{\frac12}=\frac32\sqrt x$ and $f'(4)=\frac32\times2=3$.`, R`$x\sqrt x=x^{\frac32}$، إذن $f'(x)=\frac32x^{\frac12}=\frac32\sqrt x$ و$f'(4)=\frac32\times2=3$.`) },
        { id: 'd8-a2', difficulty: 2, skill: L('Racine cubique d’une fonction', 'Cube root of a function', 'الجذر المكعب لدالة'),
          stem: L(R`Que vaut la dérivée de $x\mapsto\sqrt[3]{x^2+1}$ sur $\mathbb{R}$ ?`, R`What is the derivative of $x\mapsto\sqrt[3]{x^2+1}$ on $\mathbb{R}$?`, R`ما هي مشتقة $x\mapsto\sqrt[3]{x^2+1}$ على $\mathbb{R}$؟`),
          options: [
            ok(same(R`$x\mapsto\dfrac{2x}{3\sqrt[3]{(x^2+1)^2}}$`)),
            no(same(R`$x\mapsto\dfrac{1}{3\sqrt[3]{(x^2+1)^2}}$`), L(R`Il manque $u'(x)=2x$.`, R`$u'(x)=2x$ is missing.`, R`ينقص $u'(x)=2x$.`), 'chain-rule'),
            no(same(R`$x\mapsto\dfrac{2x}{3\sqrt[3]{x^2+1}}$`), L(R`Le dénominateur est $3\left(\sqrt[3]{u}\right)^{2}$ : exposant $n-1=2$.`, R`The denominator is $3\left(\sqrt[3]{u}\right)^{2}$: exponent $n-1=2$.`, R`المقام هو $3\left(\sqrt[3]{u}\right)^{2}$: الأس $n-1=2$.`), 'root-power'),
            no(same(R`$x\mapsto\sqrt[3]{2x}$`), L(R`On ne dérive pas seulement sous la racine.`, R`You do not only differentiate under the root.`, R`لا نشتق تحت الجذر فقط.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`$u(x)=x^2+1>0$ : $\left(\sqrt[3]{u}\right)'=\frac{u'}{3\left(\sqrt[3]{u}\right)^2}=\frac{2x}{3\sqrt[3]{(x^2+1)^2}}$.`, R`$u(x)=x^2+1>0$: $\left(\sqrt[3]{u}\right)'=\frac{u'}{3\left(\sqrt[3]{u}\right)^2}=\frac{2x}{3\sqrt[3]{(x^2+1)^2}}$.`, R`$u(x)=x^2+1>0$: $\left(\sqrt[3]{u}\right)'=\frac{u'}{3\left(\sqrt[3]{u}\right)^2}=\frac{2x}{3\sqrt[3]{(x^2+1)^2}}$.`) },
        { id: 'd8-a3', difficulty: 2, skill: L('$\\arctan$ d’une racine', '$\\arctan$ of a root', '$\\arctan$ لجذر'),
          stem: L(R`Que vaut la dérivée de $x\mapsto\arctan\sqrt{x}$ sur $\mathbb{R}_+^*$ ?`, R`What is the derivative of $x\mapsto\arctan\sqrt{x}$ on $\mathbb{R}_+^*$?`, R`ما هي مشتقة $x\mapsto\arctan\sqrt{x}$ على $\mathbb{R}_+^*$؟`),
          options: [
            ok(same(R`$x\mapsto\dfrac{1}{2\sqrt{x}\,(1+x)}$`)),
            no(same(R`$x\mapsto\dfrac{1}{1+x}$`), L(R`Il manque $u'(x)=\frac{1}{2\sqrt x}$.`, R`$u'(x)=\frac{1}{2\sqrt x}$ is missing.`, R`ينقص $u'(x)=\frac{1}{2\sqrt x}$.`), 'chain-rule'),
            no(same(R`$x\mapsto\dfrac{1}{2\sqrt{x}\,(1+\sqrt{x})}$`), L(R`Au dénominateur il faut $1+u^2=1+(\sqrt x)^2=1+x$.`, R`The denominator needs $1+u^2=1+(\sqrt x)^2=1+x$.`, R`في المقام يلزم $1+u^2=1+(\sqrt x)^2=1+x$.`), 'algebra'),
            no(same(R`$x\mapsto\dfrac{1}{2\sqrt{1+x^2}}$`), L(R`On a mélangé les deux formules : c’est $\arctan'$ qui est évaluée en $\sqrt x$, multipliée par $(\sqrt x)'$.`, R`The two formulas got mixed: $\arctan'$ is evaluated at $\sqrt x$, then multiplied by $(\sqrt x)'$.`, R`اختلطت الصيغتان: $\arctan'$ تحسب في $\sqrt x$ ثم تضرب في $(\sqrt x)'$.`), 'chain-rule')
          ], answer: 0,
          explanation: L(R`$u=\sqrt x$, $u'=\frac{1}{2\sqrt x}$, $1+u^2=1+x$ : $\frac{u'}{1+u^2}=\frac{1}{2\sqrt x(1+x)}$.`, R`$u=\sqrt x$, $u'=\frac{1}{2\sqrt x}$, $1+u^2=1+x$: $\frac{u'}{1+u^2}=\frac{1}{2\sqrt x(1+x)}$.`, R`$u=\sqrt x$، $u'=\frac{1}{2\sqrt x}$، $1+u^2=1+x$: $\frac{u'}{1+u^2}=\frac{1}{2\sqrt x(1+x)}$.`) }
      ],
      mastery: [
        { id: 'd8-m1', difficulty: 3, skill: L('Domaine de dérivabilité d’une racine', 'Domain of differentiability of a root', 'مجال قابلية اشتقاق جذر'),
          stem: L(R`Soit $f(x)=\sqrt[3]{x-1}$, définie sur $[1;+\infty[$. Sur quel ensemble $f$ est-elle dérivable ?`, R`Let $f(x)=\sqrt[3]{x-1}$, defined on $[1;+\infty[$. On which set is $f$ differentiable?`, R`لتكن $f(x)=\sqrt[3]{x-1}$ المعرفة على $[1;+\infty[$. على أي مجموعة تكون $f$ قابلة للاشتقاق؟`),
          options: [
            ok(same(R`$]1;+\infty[$`)),
            no(same(R`$[1;+\infty[$`), L(R`En $1$, $u(1)=0$ : la proposition 8 exige $u>0$, et le taux $\frac{\sqrt[3]{x-1}}{x-1}=\frac{1}{\sqrt[3]{(x-1)^2}}\to+\infty$.`, R`At $1$, $u(1)=0$: Proposition 8 requires $u>0$, and the rate $\frac{\sqrt[3]{x-1}}{x-1}=\frac{1}{\sqrt[3]{(x-1)^2}}\to+\infty$.`, R`في $1$: $u(1)=0$: الخاصية 8 تتطلب $u>0$، والمعدل $\frac{\sqrt[3]{x-1}}{x-1}=\frac{1}{\sqrt[3]{(x-1)^2}}\to+\infty$.`), 'root-power'),
            no(same(R`$]0;+\infty[$`), L(R`La condition porte sur $u(x)=x-1>0$, pas sur $x>0$.`, R`The condition is on $u(x)=x-1>0$, not on $x>0$.`, R`الشرط يخص $u(x)=x-1>0$ وليس $x>0$.`), 'root-power'),
            no(same(R`$\mathbb{R}$`), L(R`Dans ce cours, $\sqrt[3]{x-1}$ n’est même pas définie pour $x< 1$.`, R`In this course, $\sqrt[3]{x-1}$ is not even defined for $x< 1$.`, R`في هذا الدرس، $\sqrt[3]{x-1}$ ليست حتى معرفة من أجل $x< 1$.`), 'root-power')
          ], answer: 0,
          explanation: L(R`$u(x)=x-1$ est dérivable et strictement positive sur $]1;+\infty[$ : $f$ y est dérivable. En $1$, le taux à droite tend vers $+\infty$ : pas dérivable.`, R`$u(x)=x-1$ is differentiable and strictly positive on $]1;+\infty[$: $f$ is differentiable there. At $1$, the right-hand rate tends to $+\infty$: not differentiable.`, R`$u(x)=x-1$ قابلة للاشتقاق وموجبة قطعا على $]1;+\infty[$: $f$ قابلة للاشتقاق هناك. في $1$ يؤول المعدل على اليمين إلى $+\infty$: غير قابلة للاشتقاق.`) },
        { id: 'd8-m2', difficulty: 3, skill: L('$\\arctan\\frac1x$', '$\\arctan\\frac1x$', '$\\arctan\\frac1x$'),
          stem: L(R`Que vaut la dérivée de $x\mapsto\arctan\dfrac1x$ sur $\mathbb{R}^*$ ?`, R`What is the derivative of $x\mapsto\arctan\dfrac1x$ on $\mathbb{R}^*$?`, R`ما هي مشتقة $x\mapsto\arctan\dfrac1x$ على $\mathbb{R}^*$؟`),
          options: [
            ok(same(R`$x\mapsto-\dfrac{1}{1+x^2}$`)),
            no(same(R`$x\mapsto\dfrac{1}{1+x^2}$`), L(R`$\left(\frac1x\right)'=-\frac{1}{x^2}$ : le signe moins reste.`, R`$\left(\frac1x\right)'=-\frac{1}{x^2}$: the minus sign stays.`, R`$\left(\frac1x\right)'=-\frac{1}{x^2}$: إشارة الناقص تبقى.`), 'derivative-table'),
            no(same(R`$x\mapsto\dfrac{1}{1+\frac{1}{x^2}}$`), L(R`Il manque $u'(x)=-\frac{1}{x^2}$.`, R`$u'(x)=-\frac{1}{x^2}$ is missing.`, R`ينقص $u'(x)=-\frac{1}{x^2}$.`), 'chain-rule'),
            no(same(R`$x\mapsto-\dfrac{1}{x^2(1+x^2)}$`), L(R`$\frac{-1/x^2}{1+1/x^2}=\frac{-1}{x^2+1}$ : le $x^2$ se simplifie, il ne reste pas en facteur.`, R`$\frac{-1/x^2}{1+1/x^2}=\frac{-1}{x^2+1}$: the $x^2$ cancels, it does not stay as a factor.`, R`$\frac{-1/x^2}{1+1/x^2}=\frac{-1}{x^2+1}$: يختزل $x^2$ ولا يبقى عاملا.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{u'}{1+u^2}$ avec $u=\frac1x$ : $\dfrac{-\frac{1}{x^2}}{1+\frac{1}{x^2}}=\dfrac{-1}{x^2+1}$. On verra (concept 11) que $\arctan x+\arctan\frac1x$ est donc constante sur chacun des intervalles $]-\infty;0[$ et $]0;+\infty[$.`, R`$\frac{u'}{1+u^2}$ with $u=\frac1x$: $\dfrac{-\frac{1}{x^2}}{1+\frac{1}{x^2}}=\dfrac{-1}{x^2+1}$. We will see (concept 11) that $\arctan x+\arctan\frac1x$ is therefore constant on each of $]-\infty;0[$ and $]0;+\infty[$.`, R`$\frac{u'}{1+u^2}$ مع $u=\frac1x$: $\dfrac{-\frac{1}{x^2}}{1+\frac{1}{x^2}}=\dfrac{-1}{x^2+1}$. سنرى (المفهوم 11) أن $\arctan x+\arctan\frac1x$ ثابتة إذن على كل من المجالين $]-\infty;0[$ و$]0;+\infty[$.`) }
      ]
    }
  };
})(window.SUITES);
