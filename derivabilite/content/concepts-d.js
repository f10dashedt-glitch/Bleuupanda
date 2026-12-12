/* La dérivabilité · concepts d12–d14: symmetry and periodicity, concavity / inflection / infinite branches, primitives.
   Pre-authored; numeric answers rechecked by derivabilite/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── d12 · Symétries et périodicité ───────── */
  S.concepts.d12 = {
    sci: L(
R`<p><strong>Axe de symétrie (proposition 11).</strong> La droite $x=a$ est un axe de symétrie de $\mathcal{C}_f$ si et seulement si, pour tout $x\in D_f$ : $2a-x\in D_f$ et $f(2a-x)=f(x)$.</p>
<p><strong>Centre de symétrie (proposition 12).</strong> Le point $\Omega(a,b)$ est un centre de symétrie de $\mathcal{C}_f$ si et seulement si, pour tout $x\in D_f$ : $2a-x\in D_f$ et $f(2a-x)+f(x)=2b$.</p>
<p>Cas particuliers : $f$ paire ($a=0$, axe des ordonnées) et $f$ impaire ($\Omega=O$). On peut alors étudier $f$ sur $D_f\cap[a;+\infty[$ et compléter la courbe par symétrie.</p>
<p><strong>Périodicité (définition 5).</strong> $f$ est périodique s’il existe $T\neq0$ tel que pour tout $x\in D_f$ : $x\pm T\in D_f$ et $f(x+T)=f(x)$. La <strong>période</strong> est le plus petit tel $T>0$. Exemples : $\sin$ et $\cos$ ont pour période $2\pi$, $\tan$ a pour période $\pi$, et $x\mapsto\sin(\omega x)$ a pour période $\frac{2\pi}{|\omega|}$.</p>
<p><strong>Proposition 13.</strong> Si $T$ est une période, $nT$ ($n\in\mathbb{Z}^*$) en est une aussi ; la courbe est invariante par les translations de vecteur $nT\,\vec{i}$. On étudie $f$ sur un intervalle de longueur $T$ (voire $\frac T2$ si $f$ est aussi paire ou impaire).</p>`,
R`<p><strong>Axis of symmetry (Proposition 11).</strong> The line $x=a$ is an axis of symmetry of $\mathcal{C}_f$ if and only if, for all $x\in D_f$: $2a-x\in D_f$ and $f(2a-x)=f(x)$.</p>
<p><strong>Centre of symmetry (Proposition 12).</strong> The point $\Omega(a,b)$ is a centre of symmetry of $\mathcal{C}_f$ if and only if, for all $x\in D_f$: $2a-x\in D_f$ and $f(2a-x)+f(x)=2b$.</p>
<p>Special cases: $f$ even ($a=0$, the y-axis) and $f$ odd ($\Omega=O$). We can then study $f$ on $D_f\cap[a;+\infty[$ and complete the curve by symmetry.</p>
<p><strong>Periodicity (Definition 5).</strong> $f$ is periodic if there is $T\neq0$ such that for all $x\in D_f$: $x\pm T\in D_f$ and $f(x+T)=f(x)$. The <strong>period</strong> is the smallest such $T>0$. Examples: $\sin$ and $\cos$ have period $2\pi$, $\tan$ has period $\pi$, and $x\mapsto\sin(\omega x)$ has period $\frac{2\pi}{|\omega|}$.</p>
<p><strong>Proposition 13.</strong> If $T$ is a period, so is $nT$ ($n\in\mathbb{Z}^*$); the curve is invariant under translations by $nT\,\vec{i}$. Study $f$ on an interval of length $T$ (even $\frac T2$ if $f$ is also even or odd).</p>`,
R`<p><strong>محور تماثل (الخاصية 11).</strong> المستقيم $x=a$ محور تماثل للمنحنى $\mathcal{C}_f$ إذا وفقط إذا كان لكل $x\in D_f$: $2a-x\in D_f$ و$f(2a-x)=f(x)$.</p>
<p><strong>مركز تماثل (الخاصية 12).</strong> النقطة $\Omega(a,b)$ مركز تماثل للمنحنى $\mathcal{C}_f$ إذا وفقط إذا كان لكل $x\in D_f$: $2a-x\in D_f$ و$f(2a-x)+f(x)=2b$.</p>
<p>حالات خاصة: $f$ زوجية ($a=0$، محور الأراتيب) و$f$ فردية ($\Omega=O$). يمكن عندئذ دراسة $f$ على $D_f\cap[a;+\infty[$ وإتمام المنحنى بالتماثل.</p>
<p><strong>الدورية (التعريف 5).</strong> تكون $f$ دورية إذا وجد $T\neq0$ بحيث لكل $x\in D_f$: $x\pm T\in D_f$ و$f(x+T)=f(x)$. <strong>الدور</strong> هو أصغر $T>0$ من هذا النوع. أمثلة: دور $\sin$ و$\cos$ هو $2\pi$، ودور $\tan$ هو $\pi$، ودور $x\mapsto\sin(\omega x)$ هو $\frac{2\pi}{|\omega|}$.</p>
<p><strong>الخاصية 13.</strong> إذا كان $T$ دورا فإن $nT$ ($n\in\mathbb{Z}^*$) دور أيضا؛ والمنحنى صامد بالإزاحات ذات المتجهة $nT\,\vec{i}$. ندرس $f$ على مجال طوله $T$ (بل $\frac T2$ إذا كانت $f$ أيضا زوجية أو فردية).</p>`),
    child: L(
R`<p>Un axe de symétrie, c’est un miroir vertical : le point à distance $h$ à gauche de $a$ et celui à distance $h$ à droite sont à la même hauteur. Or « $a-h$ » et « $a+h$ », c’est exactement $x$ et $2a-x$.</p>
<p>Un centre de symétrie, c’est une rotation d’un demi-tour : les deux points symétriques ont pour milieu $\Omega$, donc leurs hauteurs ont pour moyenne $b$.</p>
<p>Une fonction périodique, c’est un papier peint : un seul motif de largeur $T$, répété à l’infini. Inutile d’étudier tout le mur.</p>`,
R`<p>An axis of symmetry is a vertical mirror: the point at distance $h$ to the left of $a$ and the one at distance $h$ to the right are at the same height. And “$a-h$” and “$a+h$” are exactly $x$ and $2a-x$.</p>
<p>A centre of symmetry is a half-turn: the two symmetric points have $\Omega$ as their midpoint, so their heights average to $b$.</p>
<p>A periodic function is wallpaper: a single pattern of width $T$, repeated forever. No need to study the whole wall.</p>`,
R`<p>محور التماثل مرآة عمودية: النقطة على بعد $h$ يسار $a$ والنقطة على بعد $h$ يمينه على نفس الارتفاع. و«$a-h$» و«$a+h$» هما بالضبط $x$ و$2a-x$.</p>
<p>مركز التماثل دوران بنصف دورة: النقطتان المتماثلتان منتصفهما $\Omega$، إذن متوسط ارتفاعيهما $b$.</p>
<p>الدالة الدورية ورق جدران: نقش واحد عرضه $T$ يتكرر بلا نهاية. لا حاجة لدراسة الجدار كله.</p>`),
    stages: {
      understand: [
        { id: 'd12-u1', difficulty: 1, skill: L('Condition d’axe de symétrie', 'Axis of symmetry condition', 'شرط محور التماثل'),
          stem: L(R`La droite $x=a$ est un axe de symétrie de $\mathcal{C}_f$ si et seulement si, pour tout $x\in D_f$ ($2a-x\in D_f$ étant vérifié) :`, R`The line $x=a$ is an axis of symmetry of $\mathcal{C}_f$ if and only if, for all $x\in D_f$ (with $2a-x\in D_f$):`, R`المستقيم $x=a$ محور تماثل للمنحنى $\mathcal{C}_f$ إذا وفقط إذا كان لكل $x\in D_f$ (مع $2a-x\in D_f$):`),
          options: [
            ok(same(R`$f(2a-x)=f(x)$`)),
            no(same(R`$f(2a-x)+f(x)=2a$`), L(R`C’est la forme d’une condition de <em>centre</em> de symétrie, avec en plus une confusion entre abscisse et ordonnée.`, R`That is the shape of a <em>centre</em> condition, with abscissa and ordinate mixed up as well.`, R`هذا شكل شرط <em>مركز</em> التماثل، مع خلط بين الأفصول والأرتوب.`), 'symmetry-condition'),
            no(same(R`$f(a-x)=f(x)$`), L(R`Le symétrique de $x$ par rapport à $a$ est $2a-x$ (milieu $a$), pas $a-x$.`, R`The reflection of $x$ about $a$ is $2a-x$ (midpoint $a$), not $a-x$.`, R`مماثل $x$ بالنسبة لـ $a$ هو $2a-x$ (المنتصف $a$) وليس $a-x$.`), 'symmetry-condition'),
            no(same(R`$f(x+a)=f(x)$`), L(R`C’est une condition de périodicité de période $a$.`, R`That is a periodicity condition with period $a$.`, R`هذا شرط دورية دورها $a$.`), 'period')
          ], answer: 0,
          explanation: L(R`Proposition 11 : $x=a$ est axe de symétrie $\iff$ $2a-x\in D_f$ et $f(2a-x)=f(x)$.`, R`Proposition 11: $x=a$ is an axis $\iff$ $2a-x\in D_f$ and $f(2a-x)=f(x)$.`, R`الخاصية 11: $x=a$ محور تماثل $\iff$ $2a-x\in D_f$ و$f(2a-x)=f(x)$.`) },
        { id: 'd12-u2', difficulty: 1, skill: L('Condition de centre de symétrie', 'Centre of symmetry condition', 'شرط مركز التماثل'),
          stem: L(R`Le point $\Omega(a,b)$ est un centre de symétrie de $\mathcal{C}_f$ si et seulement si, pour tout $x\in D_f$ ($2a-x\in D_f$ étant vérifié) :`, R`The point $\Omega(a,b)$ is a centre of symmetry of $\mathcal{C}_f$ if and only if, for all $x\in D_f$ (with $2a-x\in D_f$):`, R`النقطة $\Omega(a,b)$ مركز تماثل للمنحنى $\mathcal{C}_f$ إذا وفقط إذا كان لكل $x\in D_f$ (مع $2a-x\in D_f$):`),
          options: [
            ok(same(R`$f(2a-x)+f(x)=2b$`)),
            no(same(R`$f(2a-x)+f(x)=b$`), L(R`$b$ est la <em>moyenne</em> des deux hauteurs, donc leur somme vaut $2b$.`, R`$b$ is the <em>average</em> of the two heights, so their sum is $2b$.`, R`$b$ هو <em>متوسط</em> الارتفاعين، إذن مجموعهما $2b$.`), 'symmetry-condition'),
            no(same(R`$f(2a-x)=f(x)$`), L(R`C’est la condition d’axe de symétrie $x=a$.`, R`That is the condition for the axis $x=a$.`, R`هذا شرط محور التماثل $x=a$.`), 'symmetry-condition'),
            no(same(R`$f(2a-x)-f(x)=2b$`), L(R`Le milieu de deux ordonnées fait intervenir leur somme, pas leur différence.`, R`The midpoint of two ordinates involves their sum, not their difference.`, R`منتصف أرتوبين يتضمن مجموعهما وليس فرقهما.`), 'symmetry-condition')
          ], answer: 0,
          explanation: L(R`Les points $\big(x,f(x)\big)$ et $\big(2a-x,f(2a-x)\big)$ ont pour milieu $\Omega(a,b)$ : $\frac{f(x)+f(2a-x)}{2}=b$.`, R`The points $\big(x,f(x)\big)$ and $\big(2a-x,f(2a-x)\big)$ have midpoint $\Omega(a,b)$: $\frac{f(x)+f(2a-x)}{2}=b$.`, R`النقطتان $\big(x,f(x)\big)$ و$\big(2a-x,f(2a-x)\big)$ منتصفهما $\Omega(a,b)$: $\frac{f(x)+f(2a-x)}{2}=b$.`) },
        { id: 'd12-u3', difficulty: 2, skill: L('Période d’une sinusoïde', 'Period of a sinusoid', 'دور دالة جيبية'),
          stem: L(R`Quelle est la période de $x\mapsto\sin(2x)$ ?`, R`What is the period of $x\mapsto\sin(2x)$?`, R`ما هو دور $x\mapsto\sin(2x)$؟`),
          options: [
            ok(same(R`$\pi$`)),
            no(same(R`$2\pi$`), L(R`$2\pi$ est une période, mais pas la plus petite : $\sin\big(2(x+\pi)\big)=\sin(2x+2\pi)=\sin2x$.`, R`$2\pi$ is a period, but not the smallest: $\sin\big(2(x+\pi)\big)=\sin(2x+2\pi)=\sin2x$.`, R`$2\pi$ دور لكنه ليس الأصغر: $\sin\big(2(x+\pi)\big)=\sin(2x+2\pi)=\sin2x$.`), 'period'),
            no(same(R`$4\pi$`), L(R`On a multiplié par $2$ au lieu de diviser : la période est $\frac{2\pi}{2}$.`, R`Multiplied by $2$ instead of dividing: the period is $\frac{2\pi}{2}$.`, R`ضربنا في $2$ بدل القسمة: الدور هو $\frac{2\pi}{2}$.`), 'period'),
            no(same(R`$\frac{\pi}{2}$`), L(R`$\sin\!\left(2x+\pi\right)=-\sin2x$ : $\frac{\pi}{2}$ n’est pas une période.`, R`$\sin\!\left(2x+\pi\right)=-\sin2x$: $\frac{\pi}{2}$ is not a period.`, R`$\sin\!\left(2x+\pi\right)=-\sin2x$: $\frac{\pi}{2}$ ليس دورا.`), 'period')
          ], answer: 0,
          explanation: L(R`$x\mapsto\sin(\omega x)$ a pour période $\frac{2\pi}{|\omega|}$ ; avec $\omega=2$ : $\pi$.`, R`$x\mapsto\sin(\omega x)$ has period $\frac{2\pi}{|\omega|}$; with $\omega=2$: $\pi$.`, R`دور $x\mapsto\sin(\omega x)$ هو $\frac{2\pi}{|\omega|}$؛ مع $\omega=2$: $\pi$.`) }
      ],
      apply: [
        { id: 'd12-a1', difficulty: 2, skill: L('Trouver l’axe d’une parabole', 'Axis of a parabola', 'محور شلجم'),
          stem: L(R`Quelle droite est un axe de symétrie de la courbe de $f(x)=x^2-4x+1$ ?`, R`Which line is an axis of symmetry of the curve of $f(x)=x^2-4x+1$?`, R`أي مستقيم هو محور تماثل لمنحنى $f(x)=x^2-4x+1$؟`),
          options: [
            ok(same('$x=2$')),
            no(same('$x=-2$'), L(R`L’axe passe par le sommet $x=-\frac{b}{2a}=\frac{4}{2}=2$ : signe inversé.`, R`The axis goes through the vertex $x=-\frac{b}{2a}=\frac{4}{2}=2$: sign reversed.`, R`المحور يمر من الرأس $x=-\frac{b}{2a}=\frac{4}{2}=2$: الإشارة معكوسة.`), 'algebra'),
            no(same('$x=4$'), L(R`$f(2a-x)=f(x)$ avec $a=4$ donnerait $f(8-x)=f(x)$, faux : $f(0)=1\neq f(8)=33$.`, R`$a=4$ would give $f(8-x)=f(x)$, false: $f(0)=1\neq f(8)=33$.`, R`$a=4$ يعطي $f(8-x)=f(x)$، وهذا خاطئ: $f(0)=1\neq f(8)=33$.`), 'symmetry-condition'),
            no(same('$x=0$'), L(R`$f$ n’est pas paire : $f(-1)=6\neq f(1)=-2$.`, R`$f$ is not even: $f(-1)=6\neq f(1)=-2$.`, R`$f$ ليست زوجية: $f(-1)=6\neq f(1)=-2$.`), 'symmetry-condition')
          ], answer: 0,
          explanation: L(R`$f(4-x)=(4-x)^2-4(4-x)+1=16-8x+x^2-16+4x+1=x^2-4x+1=f(x)$, et $D_f=\mathbb{R}$ : $x=2$ est un axe de symétrie.`, R`$f(4-x)=(4-x)^2-4(4-x)+1=16-8x+x^2-16+4x+1=x^2-4x+1=f(x)$, and $D_f=\mathbb{R}$: $x=2$ is an axis.`, R`$f(4-x)=(4-x)^2-4(4-x)+1=16-8x+x^2-16+4x+1=x^2-4x+1=f(x)$، و$D_f=\mathbb{R}$: $x=2$ محور تماثل.`) },
        { id: 'd12-a2', difficulty: 2, skill: L('Centre d’une hyperbole', 'Centre of a hyperbola', 'مركز هذلول'),
          stem: L(R`Soit $f(x)=\dfrac{x+1}{x-1}$. Quel point est un centre de symétrie de $\mathcal{C}_f$ ?`, R`Let $f(x)=\dfrac{x+1}{x-1}$. Which point is a centre of symmetry of $\mathcal{C}_f$?`, R`لتكن $f(x)=\dfrac{x+1}{x-1}$. أي نقطة هي مركز تماثل للمنحنى $\mathcal{C}_f$؟`),
          options: [
            ok(same(R`$\Omega(1,1)$`)),
            no(same(R`$\Omega(-1,1)$`), L(R`La valeur interdite est $1$, pas $-1$ : $D_f=\mathbb{R}\setminus\{1\}$ n’est pas symétrique par rapport à $-1$.`, R`The forbidden value is $1$, not $-1$: $D_f=\mathbb{R}\setminus\{1\}$ is not symmetric about $-1$.`, R`القيمة المنعدمة للمقام هي $1$ وليس $-1$: $D_f=\mathbb{R}\setminus\{1\}$ ليست متماثلة بالنسبة لـ $-1$.`), 'symmetry-condition'),
            no(same(R`$O(0,0)$`), L(R`$f(0)=-1$ et $f$ n’est pas impaire ; de plus $D_f$ n’est pas symétrique par rapport à $0$.`, R`$f(0)=-1$ and $f$ is not odd; moreover $D_f$ is not symmetric about $0$.`, R`$f(0)=-1$ و$f$ ليست فردية؛ كما أن $D_f$ ليست متماثلة بالنسبة لـ $0$.`), 'symmetry-condition'),
            no(same(R`$\Omega(1,2)$`), L(R`$f(2-x)+f(x)=2$, donc $2b=2$ et $b=1$, pas $2$.`, R`$f(2-x)+f(x)=2$, so $2b=2$ and $b=1$, not $2$.`, R`$f(2-x)+f(x)=2$، إذن $2b=2$ و$b=1$ وليس $2$.`), 'symmetry-condition')
          ], answer: 0,
          explanation: L(R`$f(x)=1+\frac{2}{x-1}$. Pour $x\neq1$, $2-x\neq1$ et $f(2-x)+f(x)=1+\frac{2}{1-x}+1+\frac{2}{x-1}=2=2\times1$ : $\Omega(1,1)$.`, R`$f(x)=1+\frac{2}{x-1}$. For $x\neq1$, $2-x\neq1$ and $f(2-x)+f(x)=1+\frac{2}{1-x}+1+\frac{2}{x-1}=2=2\times1$: $\Omega(1,1)$.`, R`$f(x)=1+\frac{2}{x-1}$. من أجل $x\neq1$: $2-x\neq1$ و$f(2-x)+f(x)=1+\frac{2}{1-x}+1+\frac{2}{x-1}=2=2\times1$: $\Omega(1,1)$.`) },
        { id: 'd12-a3', difficulty: 2, skill: L('Réduire le domaine d’étude', 'Reducing the study domain', 'تقليص مجال الدراسة'),
          stem: L(R`$f$ est définie sur $\mathbb{R}$, paire et $2\pi$-périodique. Sur quel intervalle suffit-il de l’étudier ?`, R`$f$ is defined on $\mathbb{R}$, even and $2\pi$-periodic. On which interval is it enough to study it?`, R`$f$ معرفة على $\mathbb{R}$، زوجية ودورية دورها $2\pi$. على أي مجال تكفي دراستها؟`),
          options: [
            ok(same(R`$[0;\pi]$`)),
            no(same(R`$[0;2\pi]$`), L(R`La périodicité seule réduit à une longueur $2\pi$ ; la parité permet de diviser encore par deux.`, R`Periodicity alone reduces to length $2\pi$; parity halves it again.`, R`الدورية وحدها تقلص إلى طول $2\pi$؛ والزوجية تسمح بالقسمة على اثنين مرة أخرى.`), 'period'),
            no(same(R`$[-\pi;\pi]$`), L(R`Cet intervalle a la bonne longueur $2\pi$, mais la parité n’a pas été utilisée.`, R`This interval has the right length $2\pi$, but parity was not used.`, R`هذا المجال له الطول الصحيح $2\pi$، لكن الزوجية لم تستعمل.`), 'symmetry-condition'),
            no(same(R`$\left[0;\frac{\pi}{2}\right]$`), L(R`Trop court : rien ne relie les valeurs sur $\left[\frac{\pi}{2};\pi\right]$ à celles sur $\left[0;\frac{\pi}{2}\right]$ en général.`, R`Too short: in general nothing links the values on $\left[\frac{\pi}{2};\pi\right]$ to those on $\left[0;\frac{\pi}{2}\right]$.`, R`قصير جدا: عموما لا شيء يربط القيم على $\left[\frac{\pi}{2};\pi\right]$ بالقيم على $\left[0;\frac{\pi}{2}\right]$.`), 'period')
          ], answer: 0,
          explanation: L(R`La périodicité ramène à $[-\pi;\pi]$ ; la parité (symétrie par rapport à l’axe des ordonnées) ramène à $[0;\pi]$. On complète par symétrie puis par translations de $2k\pi\,\vec{i}$.`, R`Periodicity reduces to $[-\pi;\pi]$; parity (symmetry about the y-axis) reduces to $[0;\pi]$. Complete by symmetry, then by translations by $2k\pi\,\vec{i}$.`, R`الدورية ترجعنا إلى $[-\pi;\pi]$؛ والزوجية (التماثل بالنسبة لمحور الأراتيب) ترجعنا إلى $[0;\pi]$. نتمم بالتماثل ثم بالإزاحات $2k\pi\,\vec{i}$.`) }
      ],
      mastery: [
        { id: 'd12-m1', difficulty: 3, skill: L('Période d’une somme', 'Period of a sum', 'دور مجموع'),
          stem: L(R`Quelle est la période de $f(x)=\sin(2x)+\cos(3x)$ ?`, R`What is the period of $f(x)=\sin(2x)+\cos(3x)$?`, R`ما هو دور $f(x)=\sin(2x)+\cos(3x)$؟`),
          options: [
            ok(same(R`$2\pi$`)),
            no(same(R`$\pi$`), L(R`$\pi$ est la période de $\sin2x$, mais $\cos\big(3(x+\pi)\big)=-\cos3x$.`, R`$\pi$ is the period of $\sin2x$, but $\cos\big(3(x+\pi)\big)=-\cos3x$.`, R`$\pi$ هو دور $\sin2x$، لكن $\cos\big(3(x+\pi)\big)=-\cos3x$.`), 'period'),
            no(same(R`$\frac{2\pi}{3}$`), L(R`$\frac{2\pi}{3}$ est la période de $\cos3x$, mais $\sin\!\left(2x+\frac{4\pi}{3}\right)\neq\sin2x$ en général.`, R`$\frac{2\pi}{3}$ is the period of $\cos3x$, but $\sin\!\left(2x+\frac{4\pi}{3}\right)\neq\sin2x$ in general.`, R`$\frac{2\pi}{3}$ هو دور $\cos3x$، لكن $\sin\!\left(2x+\frac{4\pi}{3}\right)\neq\sin2x$ عموما.`), 'period'),
            no(same(R`$6\pi$`), L(R`$6\pi$ est une période (multiple de $2\pi$), mais pas la plus petite.`, R`$6\pi$ is a period (a multiple of $2\pi$), but not the smallest.`, R`$6\pi$ دور (مضاعف لـ $2\pi$) لكنه ليس الأصغر.`), 'period')
          ], answer: 0,
          explanation: L(R`Il faut un multiple commun de $\pi$ et de $\frac{2\pi}{3}$ : $k\pi=\frac{2m\pi}{3}$ donne $3k=2m$, le plus petit étant $k=2$ : $T=2\pi$.`, R`We need a common multiple of $\pi$ and $\frac{2\pi}{3}$: $k\pi=\frac{2m\pi}{3}$ gives $3k=2m$, the smallest being $k=2$: $T=2\pi$.`, R`نحتاج مضاعفا مشتركا لـ $\pi$ و$\frac{2\pi}{3}$: $k\pi=\frac{2m\pi}{3}$ يعطي $3k=2m$، وأصغرها $k=2$: $T=2\pi$.`) },
        { id: 'd12-m2', difficulty: 3, skill: L('Périodicité de la dérivée', 'Periodicity of the derivative', 'دورية المشتقة'),
          stem: L(R`$f$ est dérivable sur $\mathbb{R}$ et $T$-périodique. Que peut-on dire de $f'$ ?`, R`$f$ is differentiable on $\mathbb{R}$ and $T$-periodic. What can be said about $f'$?`, R`$f$ قابلة للاشتقاق على $\mathbb{R}$ ودورية دورها $T$. ماذا نقول عن $f'$؟`),
          options: [
            ok(L(R`$f'$ est $T$-périodique`, R`$f'$ is $T$-periodic`, R`$f'$ دورية دورها $T$`)),
            no(L(R`$f'$ n’est pas périodique`, R`$f'$ is not periodic`, R`$f'$ ليست دورية`), L(R`Dériver $f(x+T)=f(x)$ (composée avec $x\mapsto x+T$, de dérivée $1$) donne $f'(x+T)=f'(x)$.`, R`Differentiating $f(x+T)=f(x)$ (composition with $x\mapsto x+T$, whose derivative is $1$) gives $f'(x+T)=f'(x)$.`, R`اشتقاق $f(x+T)=f(x)$ (مركب مع $x\mapsto x+T$ مشتقتها $1$) يعطي $f'(x+T)=f'(x)$.`), 'chain-rule'),
            no(L(R`$f'$ est $2T$-périodique seulement`, R`$f'$ is only $2T$-periodic`, R`$f'$ دورية دورها $2T$ فقط`), L(R`Aucun facteur $2$ n’apparaît : la dérivée de $x+T$ vaut $1$.`, R`No factor $2$ appears: the derivative of $x+T$ is $1$.`, R`لا يظهر أي عامل $2$: مشتقة $x+T$ تساوي $1$.`), 'period'),
            no(L(R`$f'$ est nulle`, R`$f'$ is zero`, R`$f'$ منعدمة`), L(R`$\sin$ est $2\pi$-périodique et $\sin'=\cos\neq0$.`, R`$\sin$ is $2\pi$-periodic and $\sin'=\cos\neq0$.`, R`$\sin$ دورية دورها $2\pi$ و$\sin'=\cos\neq0$.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`Pour tout $x$ : $f(x+T)=f(x)$. En dérivant les deux membres : $1\times f'(x+T)=f'(x)$. Donc $f'$ est $T$-périodique (ex. : $\sin'=\cos$).`, R`For all $x$: $f(x+T)=f(x)$. Differentiating both sides: $1\times f'(x+T)=f'(x)$. So $f'$ is $T$-periodic (e.g. $\sin'=\cos$).`, R`لكل $x$: $f(x+T)=f(x)$. باشتقاق الطرفين: $1\times f'(x+T)=f'(x)$. إذن $f'$ دورية دورها $T$ (مثال: $\sin'=\cos$).`) }
      ]
    }
  };

  /* ───────── d13 · Concavité, inflexion, branches infinies ───────── */
  S.concepts.d13 = {
    sci: L(
R`<p><strong>Proposition 14.</strong> Soit $f$ deux fois dérivable sur un intervalle $I$.</p>
<ul><li>Si $f''\ge0$ sur $I$, $\mathcal{C}_f$ est <strong>convexe</strong> sur $I$ : elle est au-dessus de ses tangentes.</li>
<li>Si $f''\le0$ sur $I$, $\mathcal{C}_f$ est <strong>concave</strong> sur $I$ : elle est au-dessous de ses tangentes.</li>
<li>$A\big(x_0,f(x_0)\big)$ est un <strong>point d’inflexion</strong> si $f''$ s’annule en $x_0$ <strong>en changeant de signe</strong> : la courbe traverse sa tangente.</li></ul>
<p>$f''(x_0)=0$ seul ne suffit pas : $x^4$ a $f''(0)=0$ mais $f''=12x^2\ge0$ ne change pas de signe (pas d’inflexion).</p>
<p><strong>Branches infinies</strong> (pour $x\to\pm\infty$ ou $x\to a$) :</p>
<ul><li>$\lim\limits_{x\to a}f(x)=\pm\infty$ : asymptote verticale $x=a$ ;</li>
<li>$\lim\limits_{x\to\pm\infty}f(x)=b$ : asymptote horizontale $y=b$ ;</li>
<li>$\lim f=\pm\infty$ et $\lim\frac{f(x)}{x}=\pm\infty$ : branche parabolique de direction l’axe des ordonnées ;</li>
<li>$\lim\frac{f(x)}{x}=0$ : branche parabolique de direction l’axe des abscisses ;</li>
<li>$\lim\frac{f(x)}{x}=a\neq0$ puis $\lim\big(f(x)-ax\big)=b$ : asymptote oblique $y=ax+b$ ; si $\lim\big(f(x)-ax\big)=\pm\infty$ : branche parabolique de direction $y=ax$.</li></ul>
<p>Le signe de $f(x)-(ax+b)$ donne la position de la courbe par rapport à l’asymptote.</p>`,
R`<p><strong>Proposition 14.</strong> Let $f$ be twice differentiable on an interval $I$.</p>
<ul><li>If $f''\ge0$ on $I$, $\mathcal{C}_f$ is <strong>convex</strong> on $I$: it lies above its tangents.</li>
<li>If $f''\le0$ on $I$, $\mathcal{C}_f$ is <strong>concave</strong> on $I$: it lies below its tangents.</li>
<li>$A\big(x_0,f(x_0)\big)$ is an <strong>inflection point</strong> if $f''$ vanishes at $x_0$ <strong>and changes sign</strong>: the curve crosses its tangent.</li></ul>
<p>$f''(x_0)=0$ alone is not enough: $x^4$ has $f''(0)=0$ but $f''=12x^2\ge0$ does not change sign (no inflection).</p>
<p><strong>Infinite branches</strong> (as $x\to\pm\infty$ or $x\to a$):</p>
<ul><li>$\lim\limits_{x\to a}f(x)=\pm\infty$: vertical asymptote $x=a$;</li>
<li>$\lim\limits_{x\to\pm\infty}f(x)=b$: horizontal asymptote $y=b$;</li>
<li>$\lim f=\pm\infty$ and $\lim\frac{f(x)}{x}=\pm\infty$: parabolic branch in the direction of the y-axis;</li>
<li>$\lim\frac{f(x)}{x}=0$: parabolic branch in the direction of the x-axis;</li>
<li>$\lim\frac{f(x)}{x}=a\neq0$ then $\lim\big(f(x)-ax\big)=b$: oblique asymptote $y=ax+b$; if $\lim\big(f(x)-ax\big)=\pm\infty$: parabolic branch in the direction $y=ax$.</li></ul>
<p>The sign of $f(x)-(ax+b)$ gives the position of the curve relative to the asymptote.</p>`,
R`<p><strong>الخاصية 14.</strong> لتكن $f$ قابلة للاشتقاق مرتين على مجال $I$.</p>
<ul><li>إذا كان $f''\ge0$ على $I$ فإن $\mathcal{C}_f$ <strong>محدب</strong> على $I$: يوجد فوق مماساته.</li>
<li>إذا كان $f''\le0$ على $I$ فإن $\mathcal{C}_f$ <strong>مقعر</strong> على $I$: يوجد تحت مماساته.</li>
<li>$A\big(x_0,f(x_0)\big)$ <strong>نقطة انعطاف</strong> إذا انعدمت $f''$ في $x_0$ <strong>مع تغيير إشارتها</strong>: يخترق المنحنى مماسه.</li></ul>
<p>$f''(x_0)=0$ وحده لا يكفي: $x^4$ لها $f''(0)=0$ لكن $f''=12x^2\ge0$ لا تغير إشارتها (لا انعطاف).</p>
<p><strong>الفروع اللانهائية</strong> (عندما $x\to\pm\infty$ أو $x\to a$):</p>
<ul><li>$\lim\limits_{x\to a}f(x)=\pm\infty$: مقارب عمودي $x=a$؛</li>
<li>$\lim\limits_{x\to\pm\infty}f(x)=b$: مقارب أفقي $y=b$؛</li>
<li>$\lim f=\pm\infty$ و$\lim\frac{f(x)}{x}=\pm\infty$: فرع شلجمي في اتجاه محور الأراتيب؛</li>
<li>$\lim\frac{f(x)}{x}=0$: فرع شلجمي في اتجاه محور الأفاصيل؛</li>
<li>$\lim\frac{f(x)}{x}=a\neq0$ ثم $\lim\big(f(x)-ax\big)=b$: مقارب مائل $y=ax+b$؛ وإذا كان $\lim\big(f(x)-ax\big)=\pm\infty$: فرع شلجمي في اتجاه $y=ax$.</li></ul>
<p>إشارة $f(x)-(ax+b)$ تعطي وضع المنحنى بالنسبة للمقارب.</p>`),
    child: L(
R`<p>Convexe, c’est une courbe en forme de bol, qui « sourit » : la pente augmente ($f''\ge0$). Concave, c’est un dôme : la pente diminue.</p>
<p>Un point d’inflexion, c’est l’endroit où le volant tourne de l’autre côté : la courbe passe de bol à dôme (ou l’inverse).</p>
<p>Les branches infinies décrivent ce que fait la courbe « au bout du monde » : se coller à une droite (asymptote) ou s’enfuir dans une direction sans jamais se coller (branche parabolique).</p>`,
R`<p>Convex is a bowl-shaped curve that “smiles”: the slope increases ($f''\ge0$). Concave is a dome: the slope decreases.</p>
<p>An inflection point is where the steering wheel turns the other way: the curve goes from bowl to dome (or back).</p>
<p>Infinite branches describe what the curve does “at the end of the world”: hug a line (asymptote), or run off in some direction without ever hugging one (parabolic branch).</p>`,
R`<p>المحدب منحنى على شكل وعاء «يبتسم»: الميل يتزايد ($f''\ge0$). والمقعر قبة: الميل يتناقص.</p>
<p>نقطة الانعطاف هي حيث يدور المقود إلى الجهة الأخرى: ينتقل المنحنى من وعاء إلى قبة (أو العكس).</p>
<p>الفروع اللانهائية تصف ما يفعله المنحنى «في آخر العالم»: يلتصق بمستقيم (مقارب)، أو يهرب في اتجاه ما دون أن يلتصق بأي مستقيم (فرع شلجمي).</p>`),
    stages: {
      understand: [
        { id: 'd13-u1', difficulty: 1, skill: L('Convexité', 'Convexity', 'التحدب'),
          stem: L(R`$f$ est deux fois dérivable sur un intervalle $I$ et $f''\ge0$ sur $I$. Que peut-on dire de $\mathcal{C}_f$ ?`, R`$f$ is twice differentiable on an interval $I$ and $f''\ge0$ on $I$. What can be said about $\mathcal{C}_f$?`, R`$f$ قابلة للاشتقاق مرتين على مجال $I$ و$f''\ge0$ على $I$. ماذا نقول عن $\mathcal{C}_f$؟`),
          options: [
            ok(L(R`Elle est convexe sur $I$ : au-dessus de ses tangentes`, R`It is convex on $I$: above its tangents`, R`محدب على $I$: فوق مماساته`)),
            no(L(R`Elle est concave sur $I$`, R`It is concave on $I$`, R`مقعر على $I$`), L(R`Concave correspond à $f''\le0$.`, R`Concave corresponds to $f''\le0$.`, R`التقعر يوافق $f''\le0$.`), 'inflection'),
            no(L(R`$f$ est croissante sur $I$`, R`$f$ is increasing on $I$`, R`$f$ تزايدية على $I$`), L(R`$f''\ge0$ dit que $f'$ croît, pas que $f$ croît : $x^2$ est convexe et décroissante sur $]-\infty;0]$.`, R`$f''\ge0$ says $f'$ increases, not $f$: $x^2$ is convex and decreasing on $]-\infty;0]$.`, R`$f''\ge0$ تعني أن $f'$ تتزايد وليس $f$: $x^2$ محدبة وتناقصية على $]-\infty;0]$.`), 'sign-monotonicity'),
            no(L(R`$f$ est positive sur $I$`, R`$f$ is positive on $I$`, R`$f$ موجبة على $I$`), L(R`$x^2-5$ est convexe mais négative près de $0$.`, R`$x^2-5$ is convex but negative near $0$.`, R`$x^2-5$ محدبة لكنها سالبة قرب $0$.`), 'sign-monotonicity')
          ], answer: 0,
          explanation: L(R`Proposition 14 : $f''\ge0$ sur $I$ $\Rightarrow$ $\mathcal{C}_f$ convexe sur $I$.`, R`Proposition 14: $f''\ge0$ on $I$ $\Rightarrow$ $\mathcal{C}_f$ convex on $I$.`, R`الخاصية 14: $f''\ge0$ على $I$ $\Rightarrow$ $\mathcal{C}_f$ محدب على $I$.`) },
        { id: 'd13-u2', difficulty: 1, skill: L('Point d’inflexion', 'Inflection point', 'نقطة الانعطاف'),
          stem: L(R`$f(x)=x^4$ vérifie $f''(0)=0$. Le point $O$ est-il un point d’inflexion de $\mathcal{C}_f$ ?`, R`$f(x)=x^4$ satisfies $f''(0)=0$. Is $O$ an inflection point of $\mathcal{C}_f$?`, R`$f(x)=x^4$ تحقق $f''(0)=0$. هل $O$ نقطة انعطاف للمنحنى $\mathcal{C}_f$؟`),
          options: [
            ok(L(R`Non : $f''(x)=12x^2$ ne change pas de signe en $0$`, R`No: $f''(x)=12x^2$ does not change sign at $0$`, R`لا: $f''(x)=12x^2$ لا تغير إشارتها في $0$`)),
            no(L(R`Oui, puisque $f''(0)=0$`, R`Yes, since $f''(0)=0$`, R`نعم، لأن $f''(0)=0$`), L(R`Il faut aussi un changement de signe de $f''$ ; ici la courbe reste convexe des deux côtés.`, R`$f''$ must also change sign; here the curve stays convex on both sides.`, R`يلزم أيضا تغير إشارة $f''$؛ هنا يبقى المنحنى محدبا من الجهتين.`), 'inflection'),
            no(L(R`Oui, car $f'(0)=0$`, R`Yes, because $f'(0)=0$`, R`نعم، لأن $f'(0)=0$`), L(R`$f'(0)=0$ concerne une tangente horizontale (ici un minimum), pas l’inflexion.`, R`$f'(0)=0$ is about a horizontal tangent (here a minimum), not inflection.`, R`$f'(0)=0$ يخص مماسا أفقيا (هنا قيمة دنيا) وليس الانعطاف.`), 'inflection'),
            no(L(R`On ne peut pas savoir sans la courbe`, R`We cannot tell without the graph`, R`لا يمكن المعرفة دون المنحنى`), L(R`Le signe de $f''=12x^2$ suffit à conclure.`, R`The sign of $f''=12x^2$ is enough to conclude.`, R`إشارة $f''=12x^2$ تكفي للاستنتاج.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`Inflexion en $x_0$ $\iff$ $f''$ s’annule <em>et change de signe</em> en $x_0$. $12x^2\ge0$ des deux côtés de $0$ : pas d’inflexion.`, R`Inflection at $x_0$ $\iff$ $f''$ vanishes <em>and changes sign</em> at $x_0$. $12x^2\ge0$ on both sides of $0$: no inflection.`, R`انعطاف في $x_0$ $\iff$ $f''$ تنعدم <em>وتغير إشارتها</em> في $x_0$. $12x^2\ge0$ من جهتي $0$: لا انعطاف.`) },
        { id: 'd13-u3', difficulty: 2, skill: L('Asymptotes d’une homographie', 'Asymptotes of a rational function', 'مقاربا دالة متخاطة'),
          stem: L(R`Quelles sont les asymptotes de la courbe de $f(x)=\dfrac{2x+1}{x-3}$ ?`, R`What are the asymptotes of the curve of $f(x)=\dfrac{2x+1}{x-3}$?`, R`ما هما مقاربا منحنى $f(x)=\dfrac{2x+1}{x-3}$؟`),
          options: [
            ok(L(R`$x=3$ et $y=2$`, R`$x=3$ and $y=2$`, R`$x=3$ و$y=2$`)),
            no(L(R`$x=2$ et $y=3$`, R`$x=2$ and $y=3$`, R`$x=2$ و$y=3$`), L(R`Les rôles sont échangés : la valeur interdite donne l’asymptote verticale.`, R`The roles are swapped: the forbidden value gives the vertical asymptote.`, R`الأدوار معكوسة: القيمة المنعدمة للمقام تعطي المقارب العمودي.`), 'asymptote'),
            no(L(R`$x=3$ et $y=-\frac13$`, R`$x=3$ and $y=-\frac13$`, R`$x=3$ و$y=-\frac13$`), L(R`$-\frac13=f(0)$ : la limite en $\pm\infty$ est le quotient des coefficients dominants $\frac21$.`, R`$-\frac13=f(0)$: the limit at $\pm\infty$ is the ratio of leading coefficients $\frac21$.`, R`$-\frac13=f(0)$: النهاية في $\pm\infty$ هي خارج المعاملين الرئيسيين $\frac21$.`), 'asymptote'),
            no(L(R`$x=3$ et $y=2x$`, R`$x=3$ and $y=2x$`, R`$x=3$ و$y=2x$`), L(R`$f$ a une limite finie en $\pm\infty$ : l’asymptote est horizontale.`, R`$f$ has a finite limit at $\pm\infty$: the asymptote is horizontal.`, R`لـ $f$ نهاية منتهية في $\pm\infty$: المقارب أفقي.`), 'asymptote')
          ], answer: 0,
          explanation: L(R`$\lim\limits_{x\to3}|f(x)|=+\infty$ ($2\times3+1=7\neq0$) : asymptote verticale $x=3$. $\lim\limits_{\pm\infty}f=\frac21=2$ : asymptote horizontale $y=2$.`, R`$\lim\limits_{x\to3}|f(x)|=+\infty$ ($2\times3+1=7\neq0$): vertical asymptote $x=3$. $\lim\limits_{\pm\infty}f=\frac21=2$: horizontal asymptote $y=2$.`, R`$\lim\limits_{x\to3}|f(x)|=+\infty$ ($2\times3+1=7\neq0$): مقارب عمودي $x=3$. $\lim\limits_{\pm\infty}f=\frac21=2$: مقارب أفقي $y=2$.`) }
      ],
      apply: [
        { id: 'd13-a1', difficulty: 2, skill: L('Trouver un point d’inflexion', 'Finding an inflection point', 'إيجاد نقطة انعطاف'),
          stem: L(R`Quel est le point d’inflexion de la courbe de $f(x)=x^3-3x^2$ ?`, R`What is the inflection point of the curve of $f(x)=x^3-3x^2$?`, R`ما هي نقطة انعطاف منحنى $f(x)=x^3-3x^2$؟`),
          options: [
            ok(same(R`$(1,-2)$`)),
            no(same(R`$(0,0)$`), L(R`En $0$, c’est $f'$ qui s’annule (maximum local) ; $f''(0)=-6\neq0$.`, R`At $0$ it is $f'$ that vanishes (local max); $f''(0)=-6\neq0$.`, R`في $0$ تنعدم $f'$ (قيمة قصوى محلية)؛ و$f''(0)=-6\neq0$.`), 'inflection'),
            no(same(R`$(2,-4)$`), L(R`En $2$, $f'$ s’annule (minimum local) ; $f''(2)=6\neq0$.`, R`At $2$, $f'$ vanishes (local min); $f''(2)=6\neq0$.`, R`في $2$ تنعدم $f'$ (قيمة دنيا محلية)؛ و$f''(2)=6\neq0$.`), 'inflection'),
            no(same(R`$(1,0)$`), L(R`L’abscisse est juste, mais l’ordonnée est $f(1)=1-3=-2$.`, R`The abscissa is right, but the ordinate is $f(1)=1-3=-2$.`, R`الأفصول صحيح، لكن الأرتوب هو $f(1)=1-3=-2$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f'(x)=3x^2-6x$, $f''(x)=6x-6$ s’annule en $1$ en changeant de signe. $f(1)=-2$ : point d’inflexion $(1,-2)$.`, R`$f'(x)=3x^2-6x$, $f''(x)=6x-6$ vanishes at $1$ and changes sign. $f(1)=-2$: inflection point $(1,-2)$.`, R`$f'(x)=3x^2-6x$، $f''(x)=6x-6$ تنعدم في $1$ مع تغيير إشارتها. $f(1)=-2$: نقطة الانعطاف $(1,-2)$.`) },
        { id: 'd13-a2', difficulty: 2, skill: L('Asymptote oblique', 'Oblique asymptote', 'مقارب مائل'),
          stem: L(R`Soit $f(x)=\dfrac{x^2+1}{x}$. Quelle asymptote $\mathcal{C}_f$ admet-elle en $+\infty$ ?`, R`Let $f(x)=\dfrac{x^2+1}{x}$. Which asymptote does $\mathcal{C}_f$ have at $+\infty$?`, R`لتكن $f(x)=\dfrac{x^2+1}{x}$. ما المقارب الذي يقبله $\mathcal{C}_f$ في $+\infty$؟`),
          options: [
            ok(same(R`$y=x$`)),
            no(same(R`$y=x+1$`), L(R`$f(x)-x=\frac1x\to0$, pas $1$ : l’ordonnée à l’origine est $0$.`, R`$f(x)-x=\frac1x\to0$, not $1$: the intercept is $0$.`, R`$f(x)-x=\frac1x\to0$ وليس $1$: الأرتوب عند الأصل هو $0$.`), 'asymptote'),
            no(same(R`$y=1$`), L(R`$f(x)\to+\infty$ : pas d’asymptote horizontale ; $1$ est la limite de $\frac{f(x)}{x}$.`, R`$f(x)\to+\infty$: no horizontal asymptote; $1$ is the limit of $\frac{f(x)}{x}$.`, R`$f(x)\to+\infty$: لا مقارب أفقي؛ و$1$ هي نهاية $\frac{f(x)}{x}$.`), 'asymptote'),
            no(L(R`Aucune : branche parabolique`, R`None: a parabolic branch`, R`لا يوجد: فرع شلجمي`), L(R`$f(x)-x$ a une limite finie : c’est une vraie asymptote.`, R`$f(x)-x$ has a finite limit: it is a genuine asymptote.`, R`$f(x)-x$ لها نهاية منتهية: إنه مقارب حقيقي.`), 'asymptote')
          ], answer: 0,
          explanation: L(R`$f(x)=x+\frac1x$, donc $\frac{f(x)}{x}\to1$ et $f(x)-x=\frac1x\to0$ : asymptote oblique $y=x$ (courbe au-dessus pour $x>0$).`, R`$f(x)=x+\frac1x$, so $\frac{f(x)}{x}\to1$ and $f(x)-x=\frac1x\to0$: oblique asymptote $y=x$ (curve above it for $x>0$).`, R`$f(x)=x+\frac1x$، إذن $\frac{f(x)}{x}\to1$ و$f(x)-x=\frac1x\to0$: مقارب مائل $y=x$ (المنحنى فوقه من أجل $x>0$).`) }
      ],
      mastery: [
        { id: 'd13-m1', difficulty: 3, skill: L('Branche parabolique (1)', 'Parabolic branch (1)', 'فرع شلجمي (1)'),
          stem: L(R`Quelle est la nature de la branche infinie de $f(x)=\sqrt{x}$ en $+\infty$ ?`, R`What is the infinite branch of $f(x)=\sqrt{x}$ at $+\infty$?`, R`ما طبيعة الفرع اللانهائي لـ $f(x)=\sqrt{x}$ في $+\infty$؟`),
          options: [
            ok(L(R`Branche parabolique de direction l’axe des abscisses`, R`Parabolic branch in the direction of the x-axis`, R`فرع شلجمي في اتجاه محور الأفاصيل`)),
            no(L(R`Branche parabolique de direction l’axe des ordonnées`, R`Parabolic branch in the direction of the y-axis`, R`فرع شلجمي في اتجاه محور الأراتيب`), L(R`Ce serait le cas si $\frac{f(x)}{x}\to+\infty$ (comme $x^2$) ; ici $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to0$.`, R`That would require $\frac{f(x)}{x}\to+\infty$ (like $x^2$); here $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to0$.`, R`هذا يتطلب $\frac{f(x)}{x}\to+\infty$ (مثل $x^2$)؛ هنا $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to0$.`), 'asymptote'),
            no(L(R`Asymptote horizontale`, R`Horizontal asymptote`, R`مقارب أفقي`), L(R`$\sqrt x\to+\infty$ : pas de limite finie.`, R`$\sqrt x\to+\infty$: no finite limit.`, R`$\sqrt x\to+\infty$: لا نهاية منتهية.`), 'asymptote'),
            no(L(R`Asymptote oblique $y=x$`, R`Oblique asymptote $y=x$`, R`مقارب مائل $y=x$`), L(R`$\frac{f(x)}{x}\to0$, pas $1$.`, R`$\frac{f(x)}{x}\to0$, not $1$.`, R`$\frac{f(x)}{x}\to0$ وليس $1$.`), 'asymptote')
          ], answer: 0,
          explanation: L(R`$\sqrt x\to+\infty$ et $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to0$ : branche parabolique de direction l’axe des abscisses.`, R`$\sqrt x\to+\infty$ and $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to0$: parabolic branch in the direction of the x-axis.`, R`$\sqrt x\to+\infty$ و$\frac{\sqrt x}{x}=\frac{1}{\sqrt x}\to0$: فرع شلجمي في اتجاه محور الأفاصيل.`) },
        { id: 'd13-m2', difficulty: 3, skill: L('Branche parabolique (2)', 'Parabolic branch (2)', 'فرع شلجمي (2)'),
          stem: L(R`Quelle est la nature de la branche infinie de $f(x)=x+\sqrt{x}$ en $+\infty$ ?`, R`What is the infinite branch of $f(x)=x+\sqrt{x}$ at $+\infty$?`, R`ما طبيعة الفرع اللانهائي لـ $f(x)=x+\sqrt{x}$ في $+\infty$؟`),
          options: [
            ok(L(R`Branche parabolique de direction la droite $y=x$`, R`Parabolic branch in the direction of the line $y=x$`, R`فرع شلجمي في اتجاه المستقيم $y=x$`)),
            no(L(R`Asymptote oblique $y=x$`, R`Oblique asymptote $y=x$`, R`مقارب مائل $y=x$`), L(R`$\frac{f(x)}{x}\to1$, mais $f(x)-x=\sqrt x\to+\infty$ : pas d’asymptote.`, R`$\frac{f(x)}{x}\to1$, but $f(x)-x=\sqrt x\to+\infty$: no asymptote.`, R`$\frac{f(x)}{x}\to1$، لكن $f(x)-x=\sqrt x\to+\infty$: لا مقارب.`), 'asymptote'),
            no(L(R`Branche parabolique de direction l’axe des abscisses`, R`Parabolic branch in the direction of the x-axis`, R`فرع شلجمي في اتجاه محور الأفاصيل`), L(R`$\frac{f(x)}{x}\to1\neq0$.`, R`$\frac{f(x)}{x}\to1\neq0$.`, R`$\frac{f(x)}{x}\to1\neq0$.`), 'asymptote'),
            no(L(R`Asymptote oblique $y=x+1$`, R`Oblique asymptote $y=x+1$`, R`مقارب مائل $y=x+1$`), L(R`$f(x)-x=\sqrt x$ n’a pas de limite finie.`, R`$f(x)-x=\sqrt x$ has no finite limit.`, R`$f(x)-x=\sqrt x$ ليست لها نهاية منتهية.`), 'asymptote')
          ], answer: 0,
          explanation: L(R`$\frac{f(x)}{x}=1+\frac{1}{\sqrt x}\to1=a$, puis $f(x)-x=\sqrt x\to+\infty$ : branche parabolique de direction $y=x$.`, R`$\frac{f(x)}{x}=1+\frac{1}{\sqrt x}\to1=a$, then $f(x)-x=\sqrt x\to+\infty$: parabolic branch in the direction $y=x$.`, R`$\frac{f(x)}{x}=1+\frac{1}{\sqrt x}\to1=a$، ثم $f(x)-x=\sqrt x\to+\infty$: فرع شلجمي في اتجاه $y=x$.`) }
      ]
    }
  };

  /* ───────── d14 · Primitives ───────── */
  S.concepts.d14 = {
    sci: L(
R`<p><strong>Définition 7.</strong> Soit $f$ définie sur un intervalle $I$. Une fonction $F$ est une <strong>primitive</strong> de $f$ sur $I$ si $F$ est dérivable sur $I$ et $F'(x)=f(x)$ pour tout $x\in I$.</p>
<p><strong>Proposition 15.</strong> Toute fonction continue sur un intervalle admet une primitive sur cet intervalle.</p>
<p><strong>Proposition 16.</strong> Si $F$ est une primitive de $f$ sur $I$, les primitives de $f$ sur $I$ sont exactement les fonctions $x\mapsto F(x)+c$, $c\in\mathbb{R}$ (car deux primitives ont une différence de dérivée nulle sur un intervalle). Pour $x_0\in I$ et $y_0\in\mathbb{R}$, il existe une <strong>unique</strong> primitive $G$ telle que $G(x_0)=y_0$.</p>
<p><strong>Proposition 17.</strong> Si $F$, $G$ sont des primitives de $f$, $g$ et $\alpha\in\mathbb{R}$ : $F+G$ est une primitive de $f+g$ et $\alpha F$ une primitive de $\alpha f$.</p>
<p><strong>Primitives usuelles</strong> (à une constante près) : $x^n\to\frac{x^{n+1}}{n+1}$ ; $\frac{1}{x^n}\to-\frac{1}{(n-1)x^{n-1}}$ ($n\ge2$, sur $\mathbb{R}_+^*$ ou $\mathbb{R}_-^*$) ; $x^r\to\frac{x^{r+1}}{r+1}$ ($r\in\mathbb{Q}\setminus\{-1\}$, sur $\mathbb{R}_+^*$) ; $\cos\to\sin$ ; $\sin\to-\cos$ ; $1+\tan^2\to\tan$ ; $\cos(ax+b)\to\frac1a\sin(ax+b)$ ; $\sin(ax+b)\to-\frac1a\cos(ax+b)$ ($a\neq0$) ; $\frac{1}{1+x^2}\to\arctan$.</p>
<p><strong>Formes composées</strong> : $u'v+uv'\to uv$ ; $-\frac{u'}{u^2}\to\frac1u$ ; $\frac{u'v-uv'}{v^2}\to\frac uv$ ; $u'u^r\to\frac{u^{r+1}}{r+1}$ ($r\neq-1$) ; $\frac{u'}{2\sqrt u}\to\sqrt u$ ; $\frac{u'}{1+u^2}\to\arctan u$.</p>`,
R`<p><strong>Definition 7.</strong> Let $f$ be defined on an interval $I$. A function $F$ is an <strong>antiderivative</strong> (primitive) of $f$ on $I$ if $F$ is differentiable on $I$ and $F'(x)=f(x)$ for all $x\in I$.</p>
<p><strong>Proposition 15.</strong> Every function continuous on an interval has an antiderivative on that interval.</p>
<p><strong>Proposition 16.</strong> If $F$ is an antiderivative of $f$ on $I$, the antiderivatives of $f$ on $I$ are exactly the functions $x\mapsto F(x)+c$, $c\in\mathbb{R}$ (two antiderivatives differ by a function with zero derivative on an interval). For $x_0\in I$ and $y_0\in\mathbb{R}$, there is a <strong>unique</strong> antiderivative $G$ with $G(x_0)=y_0$.</p>
<p><strong>Proposition 17.</strong> If $F$, $G$ are antiderivatives of $f$, $g$ and $\alpha\in\mathbb{R}$: $F+G$ is an antiderivative of $f+g$ and $\alpha F$ one of $\alpha f$.</p>
<p><strong>Standard antiderivatives</strong> (up to a constant): $x^n\to\frac{x^{n+1}}{n+1}$; $\frac{1}{x^n}\to-\frac{1}{(n-1)x^{n-1}}$ ($n\ge2$, on $\mathbb{R}_+^*$ or $\mathbb{R}_-^*$); $x^r\to\frac{x^{r+1}}{r+1}$ ($r\in\mathbb{Q}\setminus\{-1\}$, on $\mathbb{R}_+^*$); $\cos\to\sin$; $\sin\to-\cos$; $1+\tan^2\to\tan$; $\cos(ax+b)\to\frac1a\sin(ax+b)$; $\sin(ax+b)\to-\frac1a\cos(ax+b)$ ($a\neq0$); $\frac{1}{1+x^2}\to\arctan$.</p>
<p><strong>Composite forms</strong>: $u'v+uv'\to uv$; $-\frac{u'}{u^2}\to\frac1u$; $\frac{u'v-uv'}{v^2}\to\frac uv$; $u'u^r\to\frac{u^{r+1}}{r+1}$ ($r\neq-1$); $\frac{u'}{2\sqrt u}\to\sqrt u$; $\frac{u'}{1+u^2}\to\arctan u$.</p>`,
R`<p><strong>التعريف 7.</strong> لتكن $f$ معرفة على مجال $I$. تكون الدالة $F$ <strong>دالة أصلية</strong> لـ $f$ على $I$ إذا كانت $F$ قابلة للاشتقاق على $I$ و$F'(x)=f(x)$ لكل $x\in I$.</p>
<p><strong>الخاصية 15.</strong> كل دالة متصلة على مجال تقبل دالة أصلية على هذا المجال.</p>
<p><strong>الخاصية 16.</strong> إذا كانت $F$ دالة أصلية لـ $f$ على $I$، فإن الدوال الأصلية لـ $f$ على $I$ هي بالضبط الدوال $x\mapsto F(x)+c$ حيث $c\in\mathbb{R}$ (لأن فرق دالتين أصليتين مشتقته منعدمة على مجال). ومن أجل $x_0\in I$ و$y_0\in\mathbb{R}$ توجد دالة أصلية <strong>وحيدة</strong> $G$ بحيث $G(x_0)=y_0$.</p>
<p><strong>الخاصية 17.</strong> إذا كانت $F$ و$G$ دالتين أصليتين لـ $f$ و$g$ و$\alpha\in\mathbb{R}$: فإن $F+G$ دالة أصلية لـ $f+g$ و$\alpha F$ دالة أصلية لـ $\alpha f$.</p>
<p><strong>الدوال الأصلية الاعتيادية</strong> (بإضافة ثابتة): $x^n\to\frac{x^{n+1}}{n+1}$؛ $\frac{1}{x^n}\to-\frac{1}{(n-1)x^{n-1}}$ ($n\ge2$، على $\mathbb{R}_+^*$ أو $\mathbb{R}_-^*$)؛ $x^r\to\frac{x^{r+1}}{r+1}$ ($r\in\mathbb{Q}\setminus\{-1\}$، على $\mathbb{R}_+^*$)؛ $\cos\to\sin$؛ $\sin\to-\cos$؛ $1+\tan^2\to\tan$؛ $\cos(ax+b)\to\frac1a\sin(ax+b)$؛ $\sin(ax+b)\to-\frac1a\cos(ax+b)$ ($a\neq0$)؛ $\frac{1}{1+x^2}\to\arctan$.</p>
<p><strong>صيغ مركبة</strong>: $u'v+uv'\to uv$؛ $-\frac{u'}{u^2}\to\frac1u$؛ $\frac{u'v-uv'}{v^2}\to\frac uv$؛ $u'u^r\to\frac{u^{r+1}}{r+1}$ ($r\neq-1$)؛ $\frac{u'}{2\sqrt u}\to\sqrt u$؛ $\frac{u'}{1+u^2}\to\arctan u$.</p>`),
    child: L(
R`<p>Dériver, c’est passer de la position à la vitesse. Chercher une primitive, c’est l’inverse : retrouver la position quand on connaît la vitesse.</p>
<p>Mais la vitesse ne dit pas d’où tu es parti : deux voitures qui roulent exactement pareil, l’une $5$ km devant l’autre, ont la même vitesse. D’où le « $+c$ » : toutes les primitives se ressemblent à un décalage près.</p>
<p>Si on te donne en plus un point de départ ($G(x_0)=y_0$), il n’y a plus qu’une seule réponse. Et pour vérifier ton résultat : dérive-le, tu dois retrouver $f$.</p>`,
R`<p>Differentiating takes you from position to speed. Finding an antiderivative is the reverse: recovering the position when you know the speed.</p>
<p>But speed does not tell you where you started: two cars driving exactly alike, one $5$ km ahead of the other, have the same speed. Hence the “$+c$”: all antiderivatives are the same up to a shift.</p>
<p>If you are also given a starting point ($G(x_0)=y_0$), there is only one answer. And to check your result: differentiate it, you must get $f$ back.</p>`,
R`<p>الاشتقاق ينقلك من الموقع إلى السرعة. والبحث عن دالة أصلية هو العكس: استرجاع الموقع عندما نعرف السرعة.</p>
<p>لكن السرعة لا تخبرك من أين انطلقت: سيارتان تسيران بنفس الطريقة تماما، إحداهما متقدمة بـ $5$ كم، لهما نفس السرعة. ومن هنا «$+c$»: كل الدوال الأصلية متشابهة بإزاحة.</p>
<p>وإذا أعطيت أيضا نقطة انطلاق ($G(x_0)=y_0$)، فلا يبقى سوى جواب واحد. وللتحقق من نتيجتك: اشتقها، يجب أن تجد $f$.</p>`),
    stages: {
      understand: [
        { id: 'd14-u1', difficulty: 1, skill: L('Définition d’une primitive', 'Definition of an antiderivative', 'تعريف الدالة الأصلية'),
          stem: L(R`$F$ est une primitive de $f$ sur l’intervalle $I$ signifie :`, R`$F$ is an antiderivative of $f$ on the interval $I$ means:`, R`$F$ دالة أصلية لـ $f$ على المجال $I$ يعني:`),
          options: [
            ok(L(R`$F$ est dérivable sur $I$ et $F'=f$ sur $I$`, R`$F$ is differentiable on $I$ and $F'=f$ on $I$`, R`$F$ قابلة للاشتقاق على $I$ و$F'=f$ على $I$`)),
            no(L(R`$f$ est dérivable sur $I$ et $f'=F$ sur $I$`, R`$f$ is differentiable on $I$ and $f'=F$ on $I$`, R`$f$ قابلة للاشتقاق على $I$ و$f'=F$ على $I$`), L(R`Sens inversé : c’est $F$ qu’on dérive pour retrouver $f$.`, R`Wrong direction: it is $F$ that is differentiated to get $f$.`, R`الاتجاه معكوس: $F$ هي التي نشتقها لنجد $f$.`), 'primitive-formula'),
            no(L(R`$F=\dfrac{1}{f'}$ sur $I$`, R`$F=\dfrac{1}{f'}$ on $I$`, R`$F=\dfrac{1}{f'}$ على $I$`), L(R`« Primitive » veut dire « dérivée inverse », pas « inverse de la dérivée ».`, R`“Antiderivative” means “reverse of differentiation”, not “reciprocal of the derivative”.`, R`«أصلية» تعني «عكس الاشتقاق» وليس «مقلوب المشتقة».`), 'primitive-formula'),
            no(L(R`$F(x)=f(x)+c$ pour une constante $c$`, R`$F(x)=f(x)+c$ for some constant $c$`, R`$F(x)=f(x)+c$ من أجل ثابتة $c$`), L(R`C’est la relation entre deux <em>primitives</em> d’une même fonction, pas entre $F$ et $f$.`, R`That is the relation between two <em>antiderivatives</em> of the same function, not between $F$ and $f$.`, R`هذه العلاقة بين دالتين <em>أصليتين</em> لنفس الدالة، وليست بين $F$ و$f$.`), 'primitive-constant')
          ], answer: 0,
          explanation: L(R`Définition 7 : $F$ dérivable sur $I$ et $F'(x)=f(x)$ pour tout $x\in I$.`, R`Definition 7: $F$ differentiable on $I$ and $F'(x)=f(x)$ for all $x\in I$.`, R`التعريف 7: $F$ قابلة للاشتقاق على $I$ و$F'(x)=f(x)$ لكل $x\in I$.`) },
        { id: 'd14-u2', difficulty: 1, skill: L('Primitive d’un monôme', 'Antiderivative of a monomial', 'الدالة الأصلية لحدانية'),
          stem: L(R`Quelles sont les primitives de $x\mapsto x^3$ sur $\mathbb{R}$ ?`, R`What are the antiderivatives of $x\mapsto x^3$ on $\mathbb{R}$?`, R`ما هي الدوال الأصلية لـ $x\mapsto x^3$ على $\mathbb{R}$؟`),
          options: [
            ok(same(R`$x\mapsto\dfrac{x^4}{4}+c$, $c\in\mathbb{R}$`)),
            no(same(R`$x\mapsto3x^2+c$, $c\in\mathbb{R}$`), L(R`$3x^2$ est la <em>dérivée</em> de $x^3$.`, R`$3x^2$ is the <em>derivative</em> of $x^3$.`, R`$3x^2$ هي <em>مشتقة</em> $x^3$.`), 'primitive-formula'),
            no(same(R`$x\mapsto x^4+c$, $c\in\mathbb{R}$`), L(R`$(x^4)'=4x^3$ : il faut diviser par $4$.`, R`$(x^4)'=4x^3$: divide by $4$.`, R`$(x^4)'=4x^3$: يجب القسمة على $4$.`), 'primitive-formula'),
            no(same(R`$x\mapsto\dfrac{x^4}{4}$ uniquement`), L(R`Toute fonction $\frac{x^4}{4}+c$ a la même dérivée : il y a une infinité de primitives.`, R`Every $\frac{x^4}{4}+c$ has the same derivative: there are infinitely many antiderivatives.`, R`كل دالة $\frac{x^4}{4}+c$ لها نفس المشتقة: توجد ما لا نهاية من الدوال الأصلية.`), 'primitive-constant')
          ], answer: 0,
          explanation: L(R`$\left(\frac{x^4}{4}\right)'=x^3$, et toutes les primitives s’en déduisent par ajout d’une constante (proposition 16).`, R`$\left(\frac{x^4}{4}\right)'=x^3$, and all antiderivatives follow by adding a constant (Proposition 16).`, R`$\left(\frac{x^4}{4}\right)'=x^3$، وكل الدوال الأصلية تستنتج بإضافة ثابتة (الخاصية 16).`) },
        { id: 'd14-u3', difficulty: 2, skill: L('Primitive d’un cosinus composé', 'Antiderivative of a composite cosine', 'الدالة الأصلية لجيب تمام مركب'),
          stem: L(R`Quelle fonction est une primitive de $x\mapsto\cos(2x)$ sur $\mathbb{R}$ ?`, R`Which function is an antiderivative of $x\mapsto\cos(2x)$ on $\mathbb{R}$?`, R`أي دالة هي دالة أصلية لـ $x\mapsto\cos(2x)$ على $\mathbb{R}$؟`),
          options: [
            ok(same(R`$x\mapsto\frac12\sin(2x)$`)),
            no(same(R`$x\mapsto\sin(2x)$`), L(R`$\big(\sin2x\big)'=2\cos2x$ : il y a un facteur $2$ en trop.`, R`$\big(\sin2x\big)'=2\cos2x$: one factor $2$ too many.`, R`$\big(\sin2x\big)'=2\cos2x$: يوجد عامل $2$ زائد.`), 'primitive-formula'),
            no(same(R`$x\mapsto2\sin(2x)$`), L(R`On a multiplié par $a$ au lieu de diviser : la dérivée vaut $4\cos2x$.`, R`Multiplied by $a$ instead of dividing: the derivative is $4\cos2x$.`, R`ضربنا في $a$ بدل القسمة: المشتقة تساوي $4\cos2x$.`), 'primitive-formula'),
            no(same(R`$x\mapsto-\frac12\sin(2x)$`), L(R`Le signe moins est réservé à la primitive de $\sin$.`, R`The minus sign belongs to the antiderivative of $\sin$.`, R`إشارة الناقص تخص الدالة الأصلية لـ $\sin$.`), 'primitive-formula')
          ], answer: 0,
          explanation: L(R`$\cos(ax+b)\to\frac1a\sin(ax+b)$ ; contrôle : $\left(\frac12\sin2x\right)'=\frac12\times2\cos2x=\cos2x$.`, R`$\cos(ax+b)\to\frac1a\sin(ax+b)$; check: $\left(\frac12\sin2x\right)'=\frac12\times2\cos2x=\cos2x$.`, R`$\cos(ax+b)\to\frac1a\sin(ax+b)$؛ تحقق: $\left(\frac12\sin2x\right)'=\frac12\times2\cos2x=\cos2x$.`) }
      ],
      apply: [
        { id: 'd14-a1', difficulty: 2, skill: L('Primitive avec condition', 'Antiderivative with a condition', 'دالة أصلية بشرط'),
          stem: L(R`Quelle est la primitive $F$ de $x\mapsto\dfrac{1}{x^2}$ sur $]0;+\infty[$ telle que $F(1)=0$ ?`, R`What is the antiderivative $F$ of $x\mapsto\dfrac{1}{x^2}$ on $]0;+\infty[$ with $F(1)=0$?`, R`ما هي الدالة الأصلية $F$ لـ $x\mapsto\dfrac{1}{x^2}$ على $]0;+\infty[$ بحيث $F(1)=0$؟`),
          options: [
            ok(same(R`$F(x)=1-\dfrac1x$`)),
            no(same(R`$F(x)=-\dfrac1x$`), L(R`C’est une primitive, mais $F(1)=-1\neq0$ : il faut ajouter $1$.`, R`That is an antiderivative, but $F(1)=-1\neq0$: add $1$.`, R`هذه دالة أصلية لكن $F(1)=-1\neq0$: يجب إضافة $1$.`), 'primitive-constant'),
            no(same(R`$F(x)=\dfrac1x-1$`), L(R`$\left(\frac1x\right)'=-\frac{1}{x^2}$ : le signe est faux.`, R`$\left(\frac1x\right)'=-\frac{1}{x^2}$: wrong sign.`, R`$\left(\frac1x\right)'=-\frac{1}{x^2}$: الإشارة خاطئة.`), 'primitive-formula'),
            no(same(R`$F(x)=\dfrac{x^3}{3}-\dfrac13$`), L(R`On a traité $\frac{1}{x^2}$ comme $x^2$ ; il s’agit de $x^{-2}$, de primitive $\frac{x^{-1}}{-1}$.`, R`$\frac{1}{x^2}$ was treated as $x^2$; it is $x^{-2}$, with antiderivative $\frac{x^{-1}}{-1}$.`, R`عوملت $\frac{1}{x^2}$ كأنها $x^2$؛ إنها $x^{-2}$ ودالتها الأصلية $\frac{x^{-1}}{-1}$.`), 'primitive-formula')
          ], answer: 0,
          explanation: L(R`Les primitives sont $-\frac1x+c$. $F(1)=-1+c=0$ donne $c=1$ : $F(x)=1-\frac1x$.`, R`The antiderivatives are $-\frac1x+c$. $F(1)=-1+c=0$ gives $c=1$: $F(x)=1-\frac1x$.`, R`الدوال الأصلية هي $-\frac1x+c$. $F(1)=-1+c=0$ يعطي $c=1$: $F(x)=1-\frac1x$.`) },
        { id: 'd14-a2', difficulty: 2, skill: L('Reconnaître $-\\frac{u\'}{u^2}$', 'Spotting $-\\frac{u\'}{u^2}$', 'التعرف على $-\\frac{u\'}{u^2}$'),
          stem: L(R`Quelle fonction est une primitive de $x\mapsto\dfrac{2x}{(1+x^2)^2}$ sur $\mathbb{R}$ ?`, R`Which function is an antiderivative of $x\mapsto\dfrac{2x}{(1+x^2)^2}$ on $\mathbb{R}$?`, R`أي دالة هي دالة أصلية لـ $x\mapsto\dfrac{2x}{(1+x^2)^2}$ على $\mathbb{R}$؟`),
          options: [
            ok(same(R`$x\mapsto-\dfrac{1}{1+x^2}$`)),
            no(same(R`$x\mapsto\dfrac{1}{1+x^2}$`), L(R`$\left(\frac1u\right)'=-\frac{u'}{u^2}$ : le signe moins est nécessaire.`, R`$\left(\frac1u\right)'=-\frac{u'}{u^2}$: the minus sign is needed.`, R`$\left(\frac1u\right)'=-\frac{u'}{u^2}$: إشارة الناقص ضرورية.`), 'primitive-formula'),
            no(same(R`$x\mapsto\arctan x$`), L(R`$\arctan'=\frac{1}{1+x^2}$, sans carré au dénominateur ni facteur $2x$.`, R`$\arctan'=\frac{1}{1+x^2}$, with no square in the denominator and no factor $2x$.`, R`$\arctan'=\frac{1}{1+x^2}$ دون مربع في المقام ودون العامل $2x$.`), 'arctan-derivative'),
            no(same(R`$x\mapsto-\dfrac{1}{3(1+x^2)^3}$`), L(R`On a appliqué $u'u^r$ avec $r=-2$ mais $r+1=-1$ : la primitive est $\frac{u^{-1}}{-1}$.`, R`$u'u^r$ was used with $r=-2$, but $r+1=-1$: the antiderivative is $\frac{u^{-1}}{-1}$.`, R`طبقنا $u'u^r$ مع $r=-2$، لكن $r+1=-1$: الدالة الأصلية هي $\frac{u^{-1}}{-1}$.`), 'primitive-formula')
          ], answer: 0,
          explanation: L(R`Avec $u=1+x^2$ : $\frac{2x}{(1+x^2)^2}=\frac{u'}{u^2}=-\left(-\frac{u'}{u^2}\right)$, donc une primitive est $-\frac1u=-\frac{1}{1+x^2}$.`, R`With $u=1+x^2$: $\frac{2x}{(1+x^2)^2}=\frac{u'}{u^2}=-\left(-\frac{u'}{u^2}\right)$, so an antiderivative is $-\frac1u=-\frac{1}{1+x^2}$.`, R`مع $u=1+x^2$: $\frac{2x}{(1+x^2)^2}=\frac{u'}{u^2}=-\left(-\frac{u'}{u^2}\right)$، إذن دالة أصلية هي $-\frac1u=-\frac{1}{1+x^2}$.`) },
        { id: 'd14-a3', difficulty: 2, skill: L('Reconnaître $\\frac{u\'}{1+u^2}$', 'Spotting $\\frac{u\'}{1+u^2}$', 'التعرف على $\\frac{u\'}{1+u^2}$'),
          stem: L(R`Quelle fonction est une primitive de $x\mapsto\dfrac{1}{1+4x^2}$ sur $\mathbb{R}$ ?`, R`Which function is an antiderivative of $x\mapsto\dfrac{1}{1+4x^2}$ on $\mathbb{R}$?`, R`أي دالة هي دالة أصلية لـ $x\mapsto\dfrac{1}{1+4x^2}$ على $\mathbb{R}$؟`),
          options: [
            ok(same(R`$x\mapsto\frac12\arctan(2x)$`)),
            no(same(R`$x\mapsto\arctan(2x)$`), L(R`$\big(\arctan2x\big)'=\frac{2}{1+4x^2}$ : facteur $2$ en trop.`, R`$\big(\arctan2x\big)'=\frac{2}{1+4x^2}$: one factor $2$ too many.`, R`$\big(\arctan2x\big)'=\frac{2}{1+4x^2}$: عامل $2$ زائد.`), 'primitive-formula'),
            no(same(R`$x\mapsto\arctan(4x^2)$`), L(R`Sa dérivée est $\frac{8x}{1+16x^4}$ : il faut $u^2=4x^2$, soit $u=2x$.`, R`Its derivative is $\frac{8x}{1+16x^4}$: we need $u^2=4x^2$, i.e. $u=2x$.`, R`مشتقتها $\frac{8x}{1+16x^4}$: يلزم $u^2=4x^2$ أي $u=2x$.`), 'chain-rule'),
            no(same(R`$x\mapsto\frac14\arctan x$`), L(R`Sa dérivée est $\frac{1}{4(1+x^2)}=\frac{1}{4+4x^2}\neq\frac{1}{1+4x^2}$.`, R`Its derivative is $\frac{1}{4(1+x^2)}=\frac{1}{4+4x^2}\neq\frac{1}{1+4x^2}$.`, R`مشتقتها $\frac{1}{4(1+x^2)}=\frac{1}{4+4x^2}\neq\frac{1}{1+4x^2}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Avec $u=2x$ : $\frac{1}{1+4x^2}=\frac12\cdot\frac{u'}{1+u^2}$, donc une primitive est $\frac12\arctan(2x)$. Contrôle : $\left(\frac12\arctan2x\right)'=\frac12\cdot\frac{2}{1+4x^2}$.`, R`With $u=2x$: $\frac{1}{1+4x^2}=\frac12\cdot\frac{u'}{1+u^2}$, so an antiderivative is $\frac12\arctan(2x)$. Check: $\left(\frac12\arctan2x\right)'=\frac12\cdot\frac{2}{1+4x^2}$.`, R`مع $u=2x$: $\frac{1}{1+4x^2}=\frac12\cdot\frac{u'}{1+u^2}$، إذن دالة أصلية هي $\frac12\arctan(2x)$. تحقق: $\left(\frac12\arctan2x\right)'=\frac12\cdot\frac{2}{1+4x^2}$.`) }
      ],
      mastery: [
        { id: 'd14-m1', difficulty: 3, skill: L('Reconnaître $u\'u^r$', 'Spotting $u\'u^r$', 'التعرف على $u\'u^r$'),
          stem: L(R`Quelle fonction est une primitive de $x\mapsto\dfrac{x}{\sqrt{x^2+1}}$ sur $\mathbb{R}$ ?`, R`Which function is an antiderivative of $x\mapsto\dfrac{x}{\sqrt{x^2+1}}$ on $\mathbb{R}$?`, R`أي دالة هي دالة أصلية لـ $x\mapsto\dfrac{x}{\sqrt{x^2+1}}$ على $\mathbb{R}$؟`),
          options: [
            ok(same(R`$x\mapsto\sqrt{x^2+1}$`)),
            no(same(R`$x\mapsto2\sqrt{x^2+1}$`), L(R`Sa dérivée est $\frac{2x}{\sqrt{x^2+1}}$ : facteur $2$ en trop.`, R`Its derivative is $\frac{2x}{\sqrt{x^2+1}}$: one factor $2$ too many.`, R`مشتقتها $\frac{2x}{\sqrt{x^2+1}}$: عامل $2$ زائد.`), 'primitive-formula'),
            no(same(R`$x\mapsto\frac{x^2}{2}\sqrt{x^2+1}$`), L(R`On ne primitive pas un produit facteur par facteur.`, R`You cannot integrate a product factor by factor.`, R`لا نحسب الدالة الأصلية لجداء عاملا بعامل.`), 'primitive-formula'),
            no(same(R`$x\mapsto\frac12\sqrt{x^2+1}$`), L(R`Sa dérivée est $\frac{x}{2\sqrt{x^2+1}}$ : facteur $\frac12$ en trop.`, R`Its derivative is $\frac{x}{2\sqrt{x^2+1}}$: one factor $\frac12$ too many.`, R`مشتقتها $\frac{x}{2\sqrt{x^2+1}}$: عامل $\frac12$ زائد.`), 'primitive-formula')
          ], answer: 0,
          explanation: L(R`Avec $u=x^2+1>0$, $u'=2x$ : $\frac{x}{\sqrt{x^2+1}}=\frac{u'}{2\sqrt u}$, de primitive $\sqrt u=\sqrt{x^2+1}$.`, R`With $u=x^2+1>0$, $u'=2x$: $\frac{x}{\sqrt{x^2+1}}=\frac{u'}{2\sqrt u}$, whose antiderivative is $\sqrt u=\sqrt{x^2+1}$.`, R`مع $u=x^2+1>0$ و$u'=2x$: $\frac{x}{\sqrt{x^2+1}}=\frac{u'}{2\sqrt u}$، ودالتها الأصلية $\sqrt u=\sqrt{x^2+1}$.`) },
        { id: 'd14-m2', difficulty: 3, skill: L('Primitive avec condition (2)', 'Antiderivative with a condition (2)', 'دالة أصلية بشرط (2)'),
          stem: L(R`Quelle est la primitive $G$ de $x\mapsto\sin x\cos^2x$ sur $\mathbb{R}$ telle que $G(0)=0$ ?`, R`What is the antiderivative $G$ of $x\mapsto\sin x\cos^2x$ on $\mathbb{R}$ with $G(0)=0$?`, R`ما هي الدالة الأصلية $G$ لـ $x\mapsto\sin x\cos^2x$ على $\mathbb{R}$ بحيث $G(0)=0$؟`),
          options: [
            ok(same(R`$G(x)=\dfrac{1-\cos^3x}{3}$`)),
            no(same(R`$G(x)=-\dfrac{\cos^3x}{3}$`), L(R`C’est une primitive, mais $G(0)=-\frac13\neq0$.`, R`That is an antiderivative, but $G(0)=-\frac13\neq0$.`, R`هذه دالة أصلية لكن $G(0)=-\frac13\neq0$.`), 'primitive-constant'),
            no(same(R`$G(x)=\dfrac{\cos^3x}{3}-\dfrac13$`), L(R`Avec $u=\cos x$, $u'=-\sin x$ : le signe est inversé.`, R`With $u=\cos x$, $u'=-\sin x$: the sign is reversed.`, R`مع $u=\cos x$ و$u'=-\sin x$: الإشارة معكوسة.`), 'primitive-formula'),
            no(same(R`$G(x)=\dfrac{\sin^2x}{2}\cdot\dfrac{\cos^3x}{3}$`), L(R`Une primitive d’un produit n’est pas le produit des primitives.`, R`The antiderivative of a product is not the product of antiderivatives.`, R`الدالة الأصلية لجداء ليست جداء الدوال الأصلية.`), 'primitive-formula')
          ], answer: 0,
          explanation: L(R`Avec $u=\cos x$ : $\sin x\cos^2x=-u'u^2$, de primitive $-\frac{u^3}{3}=-\frac{\cos^3x}{3}$. $G(x)=-\frac{\cos^3x}{3}+c$ et $G(0)=-\frac13+c=0$ : $c=\frac13$.`, R`With $u=\cos x$: $\sin x\cos^2x=-u'u^2$, with antiderivative $-\frac{u^3}{3}=-\frac{\cos^3x}{3}$. $G(x)=-\frac{\cos^3x}{3}+c$ and $G(0)=-\frac13+c=0$: $c=\frac13$.`, R`مع $u=\cos x$: $\sin x\cos^2x=-u'u^2$، ودالتها الأصلية $-\frac{u^3}{3}=-\frac{\cos^3x}{3}$. $G(x)=-\frac{\cos^3x}{3}+c$ و$G(0)=-\frac13+c=0$: $c=\frac13$.`) }
      ]
    }
  };
})(window.SUITES);
