/* La dérivabilité · "Je ne comprends pas" tutor help, part 4: d12–d14 (symmetry and period, convexity and branches,
   primitives) and the three progressive challenges. Uses S.tutorAdd from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd;
  const M = {
    prim: L(R`Méthode : reconnaître une forme $u'\,g'(u)$ (dérivée d’une composée), proposer $g(u)$, puis <em>dériver pour vérifier</em> et ajuster la constante multiplicative.`, R`Method: recognise a form $u'\,g'(u)$ (derivative of a composition), propose $g(u)$, then <em>differentiate to check</em> and adjust the constant factor.`, R`طريقة: نتعرف على شكل $u'\,g'(u)$ (مشتقة مركب)، نقترح $g(u)$، ثم <em>نشتق للتحقق</em> ونعدل المعامل الثابت.`),
    branch: L(R`Méthode : limite de $f$, puis de $\frac{f(x)}{x}$, puis de $f(x)-ax$ ; chaque résultat décide de l’étape suivante.`, R`Method: limit of $f$, then of $\frac{f(x)}{x}$, then of $f(x)-ax$; each result decides the next step.`, R`طريقة: نهاية $f$، ثم نهاية $\frac{f(x)}{x}$، ثم نهاية $f(x)-ax$؛ كل نتيجة تحدد الخطوة الموالية.`)
  };

  /* ───── d12 ───── */
  add('d12-u3',
    [L(R`Cherche le plus petit $T>0$ tel que $\sin(2(x+T))=\sin(2x)$ pour tout $x$.`, R`Find the smallest $T>0$ with $\sin(2(x+T))=\sin(2x)$ for all $x$.`, R`ابحث عن أصغر $T>0$ بحيث $\sin(2(x+T))=\sin(2x)$ لكل $x$.`),
     L(R`$\sin$ est $2\pi$-périodique : il faut $2T$ égal à cette période.`, R`$\sin$ is $2\pi$-periodic: $2T$ must equal that period.`, R`$\sin$ دورية دورها $2\pi$: يجب أن يساوي $2T$ هذا الدور.`)],
    [[L('équation', 'equation', 'المعادلة'), L(R`$\sin(2x+2T)=\sin(2x)$ pour tout $x$ demande $2T\in2\pi\mathbb{Z}$.`, R`$\sin(2x+2T)=\sin(2x)$ for all $x$ requires $2T\in2\pi\mathbb{Z}$.`, R`$\sin(2x+2T)=\sin(2x)$ لكل $x$ تتطلب $2T\in2\pi\mathbb{Z}$.`),
      L(R`Formule générale pour $\sin(ax)$, $a>0$ ?`, R`General formula for $\sin(ax)$, $a>0$?`, R`الصيغة العامة لـ $\sin(ax)$ مع $a>0$؟`), L(R`$T=\frac{2\pi}{a}$.`, R`$T=\frac{2\pi}{a}$.`, R`$T=\frac{2\pi}{a}$.`)],
     [L('appliquer', 'apply', 'التطبيق'), L(R`Remplace $a$ par $2$ et simplifie.`, R`Put $a=2$ and simplify.`, R`عوض $a$ بـ $2$ وبسّط.`)]]);
  add('d12-a1',
    [L(R`Une parabole $ax^2+bx+c$ est symétrique par rapport à la verticale passant par son sommet, d’abscisse $-\frac{b}{2a}$.`, R`A parabola $ax^2+bx+c$ is symmetric about the vertical through its vertex, at abscissa $-\frac{b}{2a}$.`, R`الشلجم $ax^2+bx+c$ متماثل بالنسبة للمستقيم العمودي المار من رأسه ذي الأفصول $-\frac{b}{2a}$.`),
     L(R`Ou bien : forme canonique $(x-\alpha)^2+\beta$.`, R`Or: vertex form $(x-\alpha)^2+\beta$.`, R`أو: الشكل النموذجي $(x-\alpha)^2+\beta$.`)],
    [[L('forme canonique', 'vertex form', 'الشكل النموذجي'), L(R`$x^2-4x+1=(x-2)^2-3$.`, R`$x^2-4x+1=(x-2)^2-3$.`, R`$x^2-4x+1=(x-2)^2-3$.`),
      L(R`Quelle condition faut-il vérifier pour l’axe $x=a$ ?`, R`Which condition must be checked for the axis $x=a$?`, R`ما الشرط الذي يجب التحقق منه للمحور $x=a$؟`), L(R`$f(2a-x)=f(x)$.`, R`$f(2a-x)=f(x)$.`, R`$f(2a-x)=f(x)$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Avec $a$ l’abscisse du sommet : $(2a-x-a)^2=(a-x)^2=(x-a)^2$.`, R`With $a$ the vertex abscissa: $(2a-x-a)^2=(a-x)^2=(x-a)^2$.`, R`مع $a$ أفصول الرأس: $(2a-x-a)^2=(a-x)^2=(x-a)^2$.`)]]);
  add('d12-a2',
    [L(R`Le centre d’une fonction homographique est l’intersection de ses deux asymptotes.`, R`The centre of a homographic function is where its two asymptotes cross.`, R`مركز الدالة المتخاطة هو تقاطع مقاربيها.`),
     L(R`Asymptote verticale : valeur interdite ; asymptote horizontale : limite en $\pm\infty$.`, R`Vertical asymptote: the forbidden value; horizontal asymptote: the limit at $\pm\infty$.`, R`المقارب العمودي: القيمة الممنوعة؛ المقارب الأفقي: النهاية في $\pm\infty$.`)],
    [[L('asymptotes', 'asymptotes', 'المقاربات'), L(R`Valeur interdite : $x-1=0$. Limite : quotient des coefficients de $x$.`, R`Forbidden value: $x-1=0$. Limit: ratio of the $x$ coefficients.`, R`القيمة الممنوعة: $x-1=0$. النهاية: خارج معاملي $x$.`),
      L(R`Quelle condition vérifier pour un centre $\Omega(a,b)$ ?`, R`Which condition must a centre $\Omega(a,b)$ satisfy?`, R`ما الشرط الذي يحققه المركز $\Omega(a,b)$؟`), L(R`$f(2a-x)+f(x)=2b$.`, R`$f(2a-x)+f(x)=2b$.`, R`$f(2a-x)+f(x)=2b$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Calcule $f(2-x)=\frac{3-x}{1-x}=\frac{x-3}{x-1}$ et ajoute $f(x)$.`, R`Compute $f(2-x)=\frac{3-x}{1-x}=\frac{x-3}{x-1}$ and add $f(x)$.`, R`احسب $f(2-x)=\frac{3-x}{1-x}=\frac{x-3}{x-1}$ وأضف $f(x)$.`)]]);
  add('d12-a3',
    [L(R`La périodicité réduit l’étude à un intervalle de longueur $2\pi$, centré en $0$ : $[-\pi;\pi]$.`, R`Periodicity reduces the study to an interval of length $2\pi$ centred at $0$: $[-\pi;\pi]$.`, R`الدورية تختزل الدراسة إلى مجال طوله $2\pi$ ومركزه $0$: $[-\pi;\pi]$.`),
     L(R`La parité permet ensuite de n’en garder que la moitié.`, R`Parity then lets you keep only half of it.`, R`الزوجية تسمح بعد ذلك بالاحتفاظ بنصفه فقط.`)],
    [[L('période', 'period', 'الدور'), L(R`On étudie sur $[-\pi;\pi]$ puis on translate de $2k\pi$.`, R`Study on $[-\pi;\pi]$, then translate by $2k\pi$.`, R`ندرس على $[-\pi;\pi]$ ثم نزيح بـ $2k\pi$.`),
      L(R`Que donne la parité sur $[-\pi;\pi]$ ?`, R`What does parity give on $[-\pi;\pi]$?`, R`ماذا تعطي الزوجية على $[-\pi;\pi]$؟`), L(R`Une symétrie par rapport à l’axe des ordonnées.`, R`A reflection in the $y$-axis.`, R`تماثلا بالنسبة لمحور الأراتيب.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Garde la moitié positive de $[-\pi;\pi]$.`, R`Keep the non-negative half of $[-\pi;\pi]$.`, R`احتفظ بالنصف الموجب من $[-\pi;\pi]$.`)]]);
  add('d12-m1',
    [L(R`Période de $\sin2x$ : $\frac{2\pi}{2}$ ; période de $\cos3x$ : $\frac{2\pi}{3}$.`, R`Period of $\sin2x$: $\frac{2\pi}{2}$; period of $\cos3x$: $\frac{2\pi}{3}$.`, R`دور $\sin2x$: $\frac{2\pi}{2}$؛ دور $\cos3x$: $\frac{2\pi}{3}$.`),
     L(R`La somme est périodique de période un multiple commun des deux.`, R`The sum has as period a common multiple of the two.`, R`المجموع دوري ودوره مضاعف مشترك للدورين.`)],
    [[L('multiples', 'multiples', 'المضاعفات'), L(R`Écris les deux périodes avec $\frac{\pi}{3}$ comme unité : $3\cdot\frac{\pi}{3}$ et $2\cdot\frac{\pi}{3}$.`, R`Write both periods in units of $\frac{\pi}{3}$: $3\cdot\frac{\pi}{3}$ and $2\cdot\frac{\pi}{3}$.`, R`اكتب الدورين بوحدة $\frac{\pi}{3}$: $3\cdot\frac{\pi}{3}$ و$2\cdot\frac{\pi}{3}$.`),
      L(R`Plus petit commun multiple de $3$ et $2$ ?`, R`Least common multiple of $3$ and $2$?`, R`أصغر مضاعف مشترك لـ $3$ و$2$؟`), L(R`$6$.`, R`$6$.`, R`$6$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Multiplie par l’unité $\frac{\pi}{3}$. Vérifie qu’une période plus petite ne marche pas, par exemple avec $x=0$.`, R`Multiply by the unit $\frac{\pi}{3}$. Check that no smaller period works, for instance at $x=0$.`, R`اضرب في الوحدة $\frac{\pi}{3}$. تحقق أن دورا أصغر لا يصلح، مثلا عند $x=0$.`)]]);
  add('d12-m2',
    [L(R`Pars de $f(x+T)=f(x)$ pour tout $x$ et dérive les deux membres.`, R`Start from $f(x+T)=f(x)$ for all $x$ and differentiate both sides.`, R`انطلق من $f(x+T)=f(x)$ لكل $x$ واشتق الطرفين.`),
     L(R`$x\mapsto x+T$ a pour dérivée $1$.`, R`$x\mapsto x+T$ has derivative $1$.`, R`مشتقة $x\mapsto x+T$ هي $1$.`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`Règle de composition sur le membre de gauche.`, R`Chain rule on the left side.`, R`قاعدة التركيب على الطرف الأيسر.`),
      L(R`Que donne la dérivée de $x\mapsto f(x+T)$ ?`, R`What is the derivative of $x\mapsto f(x+T)$?`, R`ما مشتقة $x\mapsto f(x+T)$؟`), L(R`$f'(x+T)$.`, R`$f'(x+T)$.`, R`$f'(x+T)$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Tu obtiens $f'(x+T)=f'(x)$ pour tout $x$ : interprète.`, R`You get $f'(x+T)=f'(x)$ for all $x$: interpret it.`, R`تحصل على $f'(x+T)=f'(x)$ لكل $x$: أوّل ذلك.`)]]);

  /* ───── d13 ───── */
  add('d13-u2',
    [L(R`Un point d’inflexion exige que $f''$ <strong>change de signe</strong>, pas seulement qu’elle s’annule.`, R`An inflection point requires $f''$ to <strong>change sign</strong>, not just to vanish.`, R`نقطة الانعطاف تتطلب أن <strong>تغير</strong> $f''$ إشارتها، لا أن تنعدم فقط.`),
     L(R`Calcule $f''$ pour $x^4$.`, R`Compute $f''$ for $x^4$.`, R`احسب $f''$ لـ $x^4$.`)],
    [[L('dériver deux fois', 'differentiate twice', 'الاشتقاق مرتين'), L(R`$f'(x)=4x^3$.`, R`$f'(x)=4x^3$.`, R`$f'(x)=4x^3$.`),
      L(R`Quel est le signe de $f''$ de part et d’autre de $0$ ?`, R`What is the sign of $f''$ on either side of $0$?`, R`ما إشارة $f''$ من جهتي $0$؟`), L(R`Positif des deux côtés.`, R`Positive on both sides.`, R`موجبة من الجهتين.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`La courbe reste convexe à gauche et à droite : la concavité ne change pas.`, R`The curve stays convex on both sides: the concavity does not change.`, R`المنحنى يبقى محدبا من الجهتين: التقعر لا يتغير.`)]]);
  add('d13-u3',
    [L(R`Asymptote verticale : là où le dénominateur s’annule (et pas le numérateur).`, R`Vertical asymptote: where the denominator vanishes (and not the numerator).`, R`مقارب عمودي: حيث ينعدم المقام (وليس البسط).`),
     L(R`Asymptote horizontale : limite en $\pm\infty$, quotient des termes de plus haut degré.`, R`Horizontal asymptote: limit at $\pm\infty$, ratio of the leading terms.`, R`مقارب أفقي: النهاية في $\pm\infty$، خارج الحدين الأعليين درجة.`)],
    [[L('verticale', 'vertical', 'العمودي'), L(R`$x-3=0$ et le numérateur y vaut $7\neq0$.`, R`$x-3=0$ and the numerator equals $7\neq0$ there.`, R`$x-3=0$ والبسط يساوي فيها $7\neq0$.`),
      L(R`Que vaut $\lim\limits_{x\to+\infty}\frac{2x+1}{x-3}$ ?`, R`What is $\lim\limits_{x\to+\infty}\frac{2x+1}{x-3}$?`, R`ما قيمة $\lim\limits_{x\to+\infty}\frac{2x+1}{x-3}$؟`), L(R`$\frac21$.`, R`$\frac21$.`, R`$\frac21$.`)],
     [L('écrire', 'write', 'الكتابة'), L(R`Écris les deux équations de droites.`, R`Write both line equations.`, R`اكتب معادلتي المستقيمين.`)]],
    M.branch);
  add('d13-a1',
    [L(R`Calcule $f''$ et cherche où elle change de signe.`, R`Compute $f''$ and find where it changes sign.`, R`احسب $f''$ وابحث أين تغير إشارتها.`),
     L(R`$f'(x)=3x^2-6x$.`, R`$f'(x)=3x^2-6x$.`, R`$f'(x)=3x^2-6x$.`)],
    [[L('dérivée seconde', 'second derivative', 'المشتقة الثانية'), L(R`$f''(x)=6x-6$.`, R`$f''(x)=6x-6$.`, R`$f''(x)=6x-6$.`),
      L(R`Où $f''$ change-t-elle de signe ?`, R`Where does $f''$ change sign?`, R`أين تغير $f''$ إشارتها؟`), L(R`En $x=1$ (fonction affine croissante).`, R`At $x=1$ (increasing linear function).`, R`في $x=1$ (دالة تآلفية تزايدية).`)],
     [L('ordonnée', 'ordinate', 'الأرتوب'), L(R`Calcule $f(1)=1-3$ : c’est l’ordonnée du point.`, R`Compute $f(1)=1-3$: that is the point’s ordinate.`, R`احسب $f(1)=1-3$: إنه أرتوب النقطة.`)]]);
  add('d13-a2',
    [L(R`Divise : $\frac{x^2+1}{x}=x+\frac1x$.`, R`Divide: $\frac{x^2+1}{x}=x+\frac1x$.`, R`اقسم: $\frac{x^2+1}{x}=x+\frac1x$.`),
     L(R`Que fait $\frac1x$ en $+\infty$ ?`, R`What does $\frac1x$ do at $+\infty$?`, R`ماذا يفعل $\frac1x$ في $+\infty$؟`)],
    [[L('écart', 'gap', 'الفرق'), L(R`$f(x)-x=\frac1x$.`, R`$f(x)-x=\frac1x$.`, R`$f(x)-x=\frac1x$.`),
      L(R`Vers quoi tend cet écart ?`, R`What does this gap tend to?`, R`إلى ماذا يؤول هذا الفرق؟`), L(R`Vers $0$.`, R`To $0$.`, R`إلى $0$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Un écart qui tend vers $0$ avec une droite $y=ax+b$ en fait une asymptote oblique. Ici $a$ et $b$ se lisent dans $x+\frac1x$.`, R`A gap tending to $0$ from a line $y=ax+b$ makes it an oblique asymptote. Read $a$ and $b$ in $x+\frac1x$.`, R`فرق يؤول إلى $0$ مع مستقيم $y=ax+b$ يجعله مقاربا مائلا. اقرأ $a$ و$b$ في $x+\frac1x$.`)]],
    M.branch);
  add('d13-m1',
    [L(R`$\lim\sqrt x=+\infty$ : calcule ensuite $\lim\frac{\sqrt x}{x}$.`, R`$\lim\sqrt x=+\infty$: next compute $\lim\frac{\sqrt x}{x}$.`, R`$\lim\sqrt x=+\infty$: احسب بعد ذلك $\lim\frac{\sqrt x}{x}$.`),
     L(R`$\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$.`, R`$\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$.`, R`$\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$.`)],
    [[L('deuxième limite', 'second limit', 'النهاية الثانية'), L(R`$\frac{1}{\sqrt x}\to0$.`, R`$\frac{1}{\sqrt x}\to0$.`, R`$\frac{1}{\sqrt x}\to0$.`),
      L(R`Que signifie $\lim\frac{f(x)}{x}=0$ avec $f\to+\infty$ ?`, R`What does $\lim\frac{f(x)}{x}=0$ with $f\to+\infty$ mean?`, R`ماذا يعني $\lim\frac{f(x)}{x}=0$ مع $f\to+\infty$؟`), L(R`$f$ croît moins vite que n’importe quelle droite non horizontale.`, R`$f$ grows slower than any non-horizontal line.`, R`$f$ تنمو أبطأ من أي مستقيم غير أفقي.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`C’est le cas « branche parabolique » ; quelle direction correspond à une pente limite nulle ?`, R`That is the “parabolic branch” case; which direction matches a limiting slope of zero?`, R`هذه حالة «فرع شلجمي»؛ أي اتجاه يوافق ميلا نهائيا منعدما؟`)]],
    M.branch);
  add('d13-m2',
    [L(R`Calcule $\lim\frac{f(x)}{x}=\lim\left(1+\frac{1}{\sqrt x}\right)$.`, R`Compute $\lim\frac{f(x)}{x}=\lim\left(1+\frac{1}{\sqrt x}\right)$.`, R`احسب $\lim\frac{f(x)}{x}=\lim\left(1+\frac{1}{\sqrt x}\right)$.`),
     L(R`Avec ce coefficient $a$, calcule ensuite $\lim(f(x)-ax)$.`, R`With that coefficient $a$, then compute $\lim(f(x)-ax)$.`, R`بهذا المعامل $a$، احسب بعد ذلك $\lim(f(x)-ax)$.`)],
    [[L('pente', 'slope', 'الميل'), L(R`$a=1$.`, R`$a=1$.`, R`$a=1$.`),
      L(R`Que vaut $\lim(f(x)-x)$ ?`, R`What is $\lim(f(x)-x)$?`, R`ما قيمة $\lim(f(x)-x)$؟`), L(R`$\lim\sqrt x=+\infty$.`, R`$\lim\sqrt x=+\infty$.`, R`$\lim\sqrt x=+\infty$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Pente limite finie mais écart infini : ce n’est pas une asymptote. Quel cas du tableau ?`, R`Finite limiting slope but infinite gap: not an asymptote. Which case of the table?`, R`ميل نهائي منته لكن فرق لانهائي: ليس مقاربا. أي حالة من الجدول؟`)]],
    M.branch);

  /* ───── d14 ───── */
  add('d14-u2',
    [L(R`Cherche $F$ telle que $F'(x)=x^3$ : quelle puissance faut-il dériver pour obtenir $x^3$ ?`, R`Find $F$ with $F'(x)=x^3$: which power differentiates to give $x^3$?`, R`ابحث عن $F$ بحيث $F'(x)=x^3$: أي قوة نشتقها لنحصل على $x^3$؟`),
     L(R`$(x^4)'=4x^3$ : ajuste le facteur, puis ajoute la constante.`, R`$(x^4)'=4x^3$: adjust the factor, then add the constant.`, R`$(x^4)'=4x^3$: عدل المعامل ثم أضف الثابتة.`)],
    [[L('ajuster', 'adjust', 'التعديل'), L(R`Il faut diviser $x^4$ par le facteur qui apparaît en dérivant.`, R`Divide $x^4$ by the factor that appears when differentiating.`, R`يجب قسمة $x^4$ على المعامل الذي يظهر عند الاشتقاق.`),
      L(R`Pourquoi « $+c$ » ?`, R`Why “$+c$”?`, R`لماذا «$+c$»؟`), L(R`Deux primitives sur un intervalle diffèrent d’une constante.`, R`Two antiderivatives on an interval differ by a constant.`, R`دالتان أصليتان على مجال تختلفان بثابتة.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Dérive ta réponse : tu dois retrouver $x^3$.`, R`Differentiate your answer: you must get $x^3$ back.`, R`اشتق جوابك: يجب أن تجد $x^3$.`)]],
    M.prim);
  add('d14-u3',
    [L(R`$(\sin(2x))'=2\cos(2x)$ : il y a un facteur $2$ de trop.`, R`$(\sin(2x))'=2\cos(2x)$: there is one factor $2$ too many.`, R`$(\sin(2x))'=2\cos(2x)$: هناك عامل $2$ زائد.`),
     L(R`Compense en divisant.`, R`Compensate by dividing.`, R`عوض بالقسمة.`)],
    [[L('dériver le candidat', 'differentiate the candidate', 'اشتقاق المرشح'), L(R`Candidat $k\sin(2x)$ : sa dérivée est $2k\cos(2x)$.`, R`Candidate $k\sin(2x)$: its derivative is $2k\cos(2x)$.`, R`المرشح $k\sin(2x)$: مشتقته $2k\cos(2x)$.`),
      L(R`Quelle valeur de $k$ donne exactement $\cos(2x)$ ?`, R`Which $k$ gives exactly $\cos(2x)$?`, R`أي قيمة لـ $k$ تعطي بالضبط $\cos(2x)$؟`), L(R`$2k=1$.`, R`$2k=1$.`, R`$2k=1$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Remplace $k$ dans le candidat.`, R`Put that $k$ in the candidate.`, R`عوض $k$ في المرشح.`)]],
    M.prim);
  add('d14-a1',
    [L(R`$\frac{1}{x^2}$ est la dérivée de $-\frac1x$.`, R`$\frac{1}{x^2}$ is the derivative of $-\frac1x$.`, R`$\frac{1}{x^2}$ هي مشتقة $-\frac1x$.`),
     L(R`Toutes les primitives : $-\frac1x+c$. Utilise $F(1)=0$ pour trouver $c$.`, R`All antiderivatives: $-\frac1x+c$. Use $F(1)=0$ to find $c$.`, R`كل الدوال الأصلية: $-\frac1x+c$. استعمل $F(1)=0$ لإيجاد $c$.`)],
    [[L('condition', 'condition', 'الشرط'), L(R`$F(1)=-1+c$.`, R`$F(1)=-1+c$.`, R`$F(1)=-1+c$.`),
      L(R`Que vaut $c$ ?`, R`What is $c$?`, R`ما قيمة $c$؟`), L(R`$c=1$.`, R`$c=1$.`, R`$c=1$.`)],
     [L('écrire', 'write', 'الكتابة'), L(R`Écris $F$ et contrôle $F(1)$.`, R`Write $F$ and check $F(1)$.`, R`اكتب $F$ وتحقق من $F(1)$.`)]],
    M.prim);
  add('d14-a2',
    [L(R`Forme $\frac{u'}{u^2}$ avec $u=1+x^2$ : c’est la dérivée de $-\frac1u$.`, R`Form $\frac{u'}{u^2}$ with $u=1+x^2$: it is the derivative of $-\frac1u$.`, R`الشكل $\frac{u'}{u^2}$ مع $u=1+x^2$: إنه مشتقة $-\frac1u$.`),
     L(R`Vérifie que $u'=2x$ apparaît bien au numérateur.`, R`Check that $u'=2x$ does appear in the numerator.`, R`تحقق أن $u'=2x$ يظهر فعلا في البسط.`)],
    [[L('reconnaître', 'recognise', 'التعرف'), L(R`$\left(\frac1u\right)'=-\frac{u'}{u^2}$.`, R`$\left(\frac1u\right)'=-\frac{u'}{u^2}$.`, R`$\left(\frac1u\right)'=-\frac{u'}{u^2}$.`),
      L(R`Quel signe faut-il mettre devant $\frac1u$ ?`, R`Which sign goes in front of $\frac1u$?`, R`أي إشارة نضع أمام $\frac1u$؟`), L(R`Un signe moins.`, R`A minus sign.`, R`إشارة ناقص.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Dérive ton candidat pour retrouver $\frac{2x}{(1+x^2)^2}$.`, R`Differentiate your candidate to get $\frac{2x}{(1+x^2)^2}$ back.`, R`اشتق مرشحك لتجد $\frac{2x}{(1+x^2)^2}$.`)]],
    M.prim);
  add('d14-a3',
    [L(R`Forme $\frac{u'}{1+u^2}$ ? Ici $1+4x^2=1+(2x)^2$, donc $u=2x$.`, R`Form $\frac{u'}{1+u^2}$? Here $1+4x^2=1+(2x)^2$, so $u=2x$.`, R`الشكل $\frac{u'}{1+u^2}$؟ هنا $1+4x^2=1+(2x)^2$، إذن $u=2x$.`),
     L(R`Il manque $u'=2$ au numérateur : compense.`, R`The numerator lacks $u'=2$: compensate.`, R`البسط ينقصه $u'=2$: عوض.`)],
    [[L('dériver le candidat', 'differentiate the candidate', 'اشتقاق المرشح'), L(R`$(\arctan(2x))'=\frac{2}{1+4x^2}$.`, R`$(\arctan(2x))'=\frac{2}{1+4x^2}$.`, R`$(\arctan(2x))'=\frac{2}{1+4x^2}$.`),
      L(R`Par quoi multiplier pour obtenir $\frac{1}{1+4x^2}$ ?`, R`What factor gives $\frac{1}{1+4x^2}$?`, R`في ماذا نضرب للحصول على $\frac{1}{1+4x^2}$؟`), L(R`Par un demi.`, R`By one half.`, R`في النصف.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Écris le candidat ajusté.`, R`Write the adjusted candidate.`, R`اكتب المرشح المعدل.`)]],
    M.prim);
  add('d14-m1',
    [L(R`Forme $\frac{u'}{2\sqrt u}$, dérivée de $\sqrt u$. Avec $u=x^2+1$, $u'=2x$.`, R`Form $\frac{u'}{2\sqrt u}$, derivative of $\sqrt u$. With $u=x^2+1$, $u'=2x$.`, R`الشكل $\frac{u'}{2\sqrt u}$ مشتقة $\sqrt u$. مع $u=x^2+1$ و$u'=2x$.`),
     L(R`Écris $\frac{x}{\sqrt{x^2+1}}=\frac{2x}{2\sqrt{x^2+1}}$.`, R`Write $\frac{x}{\sqrt{x^2+1}}=\frac{2x}{2\sqrt{x^2+1}}$.`, R`اكتب $\frac{x}{\sqrt{x^2+1}}=\frac{2x}{2\sqrt{x^2+1}}$.`)],
    [[L('reconnaître', 'recognise', 'التعرف'), L(R`C’est exactement $\frac{u'}{2\sqrt u}$.`, R`It is exactly $\frac{u'}{2\sqrt u}$.`, R`إنه بالضبط $\frac{u'}{2\sqrt u}$.`),
      L(R`De quelle fonction est-ce la dérivée ?`, R`Which function is this the derivative of?`, R`مشتقة أي دالة هذه؟`), L(R`De $\sqrt u$.`, R`Of $\sqrt u$.`, R`مشتقة $\sqrt u$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Remplace $u$ par $x^2+1$ et vérifie en dérivant.`, R`Replace $u$ by $x^2+1$ and check by differentiating.`, R`عوض $u$ بـ $x^2+1$ وتحقق بالاشتقاق.`)]],
    M.prim);
  add('d14-m2',
    [L(R`Forme $u'u^2$ avec $u=\cos x$ ? Attention : $u'=-\sin x$.`, R`Form $u'u^2$ with $u=\cos x$? Careful: $u'=-\sin x$.`, R`الشكل $u'u^2$ مع $u=\cos x$؟ انتبه: $u'=-\sin x$.`),
     L(R`$\left(\frac{u^3}{3}\right)'=u'u^2$ ; puis la condition $G(0)=0$ fixe la constante.`, R`$\left(\frac{u^3}{3}\right)'=u'u^2$; then $G(0)=0$ fixes the constant.`, R`$\left(\frac{u^3}{3}\right)'=u'u^2$؛ ثم الشرط $G(0)=0$ يحدد الثابتة.`)],
    [[L('signe', 'sign', 'الإشارة'), L(R`$\sin x\cos^2x=-u'u^2$, donc une primitive est $-\frac{\cos^3x}{3}$.`, R`$\sin x\cos^2x=-u'u^2$, so an antiderivative is $-\frac{\cos^3x}{3}$.`, R`$\sin x\cos^2x=-u'u^2$، إذن دالة أصلية هي $-\frac{\cos^3x}{3}$.`),
      L(R`Que vaut $-\frac{\cos^3 0}{3}$ ?`, R`What is $-\frac{\cos^3 0}{3}$?`, R`ما قيمة $-\frac{\cos^3 0}{3}$؟`), L(R`$-\frac13$.`, R`$-\frac13$.`, R`$-\frac13$.`)],
     [L('constante', 'constant', 'الثابتة'), L(R`Ajoute la constante qui ramène la valeur en $0$ à zéro, puis mets au même dénominateur.`, R`Add the constant that brings the value at $0$ to zero, then use a common denominator.`, R`أضف الثابتة التي تجعل القيمة في $0$ منعدمة، ثم وحد المقامات.`)]],
    M.prim);

  /* ───── Challenge 1: f(x) = −x+√(x²+1) on [0;+∞[, (4/π)·arctan(−x+√(x²+1)) on ]−∞;0[ ───── */
  add('ch1-q1',
    [L(R`À gauche de $0$, c’est la formule avec $\arctan$ qui s’applique.`, R`Left of $0$, the $\arctan$ formula applies.`, R`على يسار $0$ تطبق الصيغة التي فيها $\arctan$.`),
     L(R`Quand $x\to0^-$, l’intérieur $-x+\sqrt{x^2+1}$ tend vers une valeur simple ; $\arctan$ est continue.`, R`As $x\to0^-$, the inside $-x+\sqrt{x^2+1}$ tends to a simple value; $\arctan$ is continuous.`, R`عندما $x\to0^-$ يؤول الداخل $-x+\sqrt{x^2+1}$ إلى قيمة بسيطة؛ و$\arctan$ متصلة.`)],
    [[L('l’intérieur', 'the inside', 'الداخل'), L(R`$-0+\sqrt{0+1}$.`, R`$-0+\sqrt{0+1}$.`, R`$-0+\sqrt{0+1}$.`),
      L(R`Que vaut $\arctan$ de cette limite ?`, R`What is $\arctan$ of that limit?`, R`ما قيمة $\arctan$ لهذه النهاية؟`), L(R`$\frac{\pi}{4}$.`, R`$\frac{\pi}{4}$.`, R`$\frac{\pi}{4}$.`)],
     [L('multiplier', 'multiply', 'الضرب'), L(R`Multiplie par $\frac{4}{\pi}$ et compare avec $f(0)$.`, R`Multiply by $\frac{4}{\pi}$ and compare with $f(0)$.`, R`اضرب في $\frac{4}{\pi}$ وقارن مع $f(0)$.`)]]);
  add('ch1-q2',
    [L(R`À droite, $f(x)=-x+\sqrt{x^2+1}$ est dérivable en $0$ (car $x^2+1>0$) : dérive directement.`, R`On the right, $f(x)=-x+\sqrt{x^2+1}$ is differentiable at $0$ (as $x^2+1>0$): differentiate directly.`, R`على اليمين $f(x)=-x+\sqrt{x^2+1}$ قابلة للاشتقاق في $0$ (لأن $x^2+1>0$): اشتق مباشرة.`),
     L(R`$\left(\sqrt{x^2+1}\right)'=\frac{x}{\sqrt{x^2+1}}$.`, R`$\left(\sqrt{x^2+1}\right)'=\frac{x}{\sqrt{x^2+1}}$.`, R`$\left(\sqrt{x^2+1}\right)'=\frac{x}{\sqrt{x^2+1}}$.`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$f'(x)=-1+\frac{x}{\sqrt{x^2+1}}$ pour $x\ge0$.`, R`$f'(x)=-1+\frac{x}{\sqrt{x^2+1}}$ for $x\ge0$.`, R`$f'(x)=-1+\frac{x}{\sqrt{x^2+1}}$ من أجل $x\ge0$.`),
      L(R`Que vaut $\frac{x}{\sqrt{x^2+1}}$ en $x=0$ ?`, R`What is $\frac{x}{\sqrt{x^2+1}}$ at $x=0$?`, R`ما قيمة $\frac{x}{\sqrt{x^2+1}}$ في $x=0$؟`), L(R`Zéro.`, R`Zero.`, R`صفر.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Il reste le terme constant de $f'$.`, R`Only the constant term of $f'$ remains.`, R`يبقى الحد الثابت من $f'$.`)]]);
  add('ch1-q3',
    [L(R`À gauche, $f=\frac{4}{\pi}\arctan u$ avec $u(x)=-x+\sqrt{x^2+1}$ : $f'=\frac{4}{\pi}\cdot\frac{u'}{1+u^2}$.`, R`On the left, $f=\frac{4}{\pi}\arctan u$ with $u(x)=-x+\sqrt{x^2+1}$: $f'=\frac{4}{\pi}\cdot\frac{u'}{1+u^2}$.`, R`على اليسار $f=\frac{4}{\pi}\arctan u$ مع $u(x)=-x+\sqrt{x^2+1}$: $f'=\frac{4}{\pi}\cdot\frac{u'}{1+u^2}$.`),
     L(R`Tu connais déjà $u(0)$ et $u'(0)$ grâce aux deux questions précédentes.`, R`You already know $u(0)$ and $u'(0)$ from the two previous questions.`, R`تعرف مسبقا $u(0)$ و$u'(0)$ من السؤالين السابقين.`)],
    [[L('valeurs', 'values', 'القيم'), L(R`$u(0)=1$ et $u'(0)=-1$.`, R`$u(0)=1$ and $u'(0)=-1$.`, R`$u(0)=1$ و$u'(0)=-1$.`),
      L(R`Que vaut $\frac{u'(0)}{1+u(0)^2}$ ?`, R`What is $\frac{u'(0)}{1+u(0)^2}$?`, R`ما قيمة $\frac{u'(0)}{1+u(0)^2}$؟`), L(R`$-\frac12$.`, R`$-\frac12$.`, R`$-\frac12$.`)],
     [L('multiplier', 'multiply', 'الضرب'), L(R`N’oublie pas le facteur $\frac{4}{\pi}$.`, R`Don’t forget the factor $\frac{4}{\pi}$.`, R`لا تنس العامل $\frac{4}{\pi}$.`)]]);
  add('ch1-q4',
    [L(R`Rassemble : la limite à gauche et $f(0)$, puis les deux nombres dérivés.`, R`Gather: the left limit and $f(0)$, then the two one-sided derivatives.`, R`اجمع: النهاية على اليسار و$f(0)$، ثم العددين المشتقين.`),
     L(R`Les nombres dérivés à gauche et à droite sont-ils égaux ?`, R`Are the left and right derivatives equal?`, R`هل العددان المشتقان على اليسار وعلى اليمين متساويان؟`)],
    [[L('continuité', 'continuity', 'الاتصال'), L(R`La limite à gauche égale $f(0)$, et à droite la formule est continue.`, R`The left limit equals $f(0)$, and on the right the formula is continuous.`, R`النهاية على اليسار تساوي $f(0)$، وعلى اليمين الصيغة متصلة.`),
      L(R`Compare $-\frac{2}{\pi}\approx-0{,}64$ avec la dérivée à droite.`, R`Compare $-\frac{2}{\pi}\approx-0.64$ with the right derivative.`, R`قارن $-\frac{2}{\pi}\approx-0{,}64$ مع العدد المشتق على اليمين.`), L(R`Ils sont différents.`, R`They differ.`, R`مختلفان.`)],
     [L('interpréter', 'interpret', 'التأويل'), L(R`Deux demi-tangentes de pentes différentes : quel nom porte ce point ?`, R`Two half-tangents with different slopes: what is such a point called?`, R`نصفا مماس بميلين مختلفين: ماذا تسمى هذه النقطة؟`)]]);
  add('ch1-q5',
    [L(R`Compare $\frac{x}{\sqrt{x^2+1}}$ à $1$ : $\sqrt{x^2+1}>\sqrt{x^2}=x$.`, R`Compare $\frac{x}{\sqrt{x^2+1}}$ with $1$: $\sqrt{x^2+1}>\sqrt{x^2}=x$.`, R`قارن $\frac{x}{\sqrt{x^2+1}}$ مع $1$: $\sqrt{x^2+1}>\sqrt{x^2}=x$.`),
     L(R`Pour la limite en $+\infty$, utilise l’expression conjuguée : $-x+\sqrt{x^2+1}=\frac{1}{x+\sqrt{x^2+1}}$.`, R`For the limit at $+\infty$, use the conjugate: $-x+\sqrt{x^2+1}=\frac{1}{x+\sqrt{x^2+1}}$.`, R`للنهاية في $+\infty$ استعمل المرافق: $-x+\sqrt{x^2+1}=\frac{1}{x+\sqrt{x^2+1}}$.`)],
    [[L('signe de $f\'$', 'sign of $f\'$', 'إشارة $f\'$'), L(R`$\frac{x}{\sqrt{x^2+1}}< 1$.`, R`$\frac{x}{\sqrt{x^2+1}}< 1$.`, R`$\frac{x}{\sqrt{x^2+1}}< 1$.`),
      L(R`Quel est donc le signe de $f'(x)$ ?`, R`So what is the sign of $f'(x)$?`, R`ما إذن إشارة $f'(x)$؟`), L(R`Strictement négatif.`, R`Strictly negative.`, R`سالبة قطعا.`)],
     [L('limite', 'limit', 'النهاية'), L(R`Le dénominateur $x+\sqrt{x^2+1}$ tend vers $+\infty$ : conclus sur la limite de $f$.`, R`The denominator $x+\sqrt{x^2+1}$ tends to $+\infty$: conclude on the limit of $f$.`, R`المقام $x+\sqrt{x^2+1}$ يؤول إلى $+\infty$: استنتج نهاية $f$.`)]]);
  add('ch1-q6',
    [L(R`Dérivée de la réciproque : $(g^{-1})'(y_0)=\frac{1}{g'(x_0)}$ où $g(x_0)=y_0$.`, R`Derivative of the inverse: $(g^{-1})'(y_0)=\frac{1}{g'(x_0)}$ where $g(x_0)=y_0$.`, R`مشتقة العكسية: $(g^{-1})'(y_0)=\frac{1}{g'(x_0)}$ حيث $g(x_0)=y_0$.`),
     L(R`L’énoncé donne déjà $x_0$. Calcule $g'\!\left(\frac34\right)$ avec $\sqrt{\frac{9}{16}+1}=\frac54$.`, R`The statement already gives $x_0$. Compute $g'\!\left(\frac34\right)$ using $\sqrt{\frac{9}{16}+1}=\frac54$.`, R`النص يعطي $x_0$. احسب $g'\!\left(\frac34\right)$ باستعمال $\sqrt{\frac{9}{16}+1}=\frac54$.`)],
    [[L('la pente', 'the slope', 'الميل'), L(R`$g'\!\left(\frac34\right)=-1+\frac{3/4}{5/4}=-1+\frac35$.`, R`$g'\!\left(\frac34\right)=-1+\frac{3/4}{5/4}=-1+\frac35$.`, R`$g'\!\left(\frac34\right)=-1+\frac{3/4}{5/4}=-1+\frac35$.`),
      L(R`Que vaut cette pente ?`, R`What is this slope?`, R`كم يساوي هذا الميل؟`), L(R`$-\frac25$.`, R`$-\frac25$.`, R`$-\frac25$.`)],
     [L('inverser', 'invert', 'القلب'), L(R`Prends l’inverse ; le signe reste négatif (réciproque décroissante).`, R`Take the reciprocal; the sign stays negative (decreasing inverse).`, R`خذ المقلوب؛ الإشارة تبقى سالبة (عكسية تناقصية).`)]]);

  /* ───── Challenge 2: f(x) = −x+√(x²+1) on I = [1/4; 1], u₀ = 1, u_{n+1} = f(u_n) ───── */
  add('ch2-q1',
    [L(R`Une fonction continue strictement décroissante envoie $[a;b]$ sur $[f(b);f(a)]$.`, R`A continuous strictly decreasing function maps $[a;b]$ onto $[f(b);f(a)]$.`, R`دالة متصلة تناقصية قطعا تحول $[a;b]$ إلى $[f(b);f(a)]$.`),
     L(R`Calcule $f(1)$ et $f\!\left(\frac14\right)$.`, R`Compute $f(1)$ and $f\!\left(\frac14\right)$.`, R`احسب $f(1)$ و$f\!\left(\frac14\right)$.`)],
    [[L('borne inférieure', 'lower bound', 'الحد الأدنى'), L(R`$f(1)=-1+\sqrt2$.`, R`$f(1)=-1+\sqrt2$.`, R`$f(1)=-1+\sqrt2$.`),
      L(R`Que vaut $\sqrt{\frac{1}{16}+1}$ ?`, R`What is $\sqrt{\frac{1}{16}+1}$?`, R`ما قيمة $\sqrt{\frac{1}{16}+1}$؟`), L(R`$\frac{\sqrt{17}}{4}$.`, R`$\frac{\sqrt{17}}{4}$.`, R`$\frac{\sqrt{17}}{4}$.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`$f\!\left(\frac14\right)=-\frac14+\frac{\sqrt{17}}{4}$ : écris l’intervalle dans le bon ordre.`, R`$f\!\left(\frac14\right)=-\frac14+\frac{\sqrt{17}}{4}$: write the interval in the right order.`, R`$f\!\left(\frac14\right)=-\frac14+\frac{\sqrt{17}}{4}$: اكتب المجال بالترتيب الصحيح.`)]]);
  add('ch2-q2',
    [L(R`$x\mapsto\frac{x}{\sqrt{x^2+1}}$ est croissante : $|f'|$ est donc décroissante sur $I$.`, R`$x\mapsto\frac{x}{\sqrt{x^2+1}}$ is increasing, so $|f'|$ is decreasing on $I$.`, R`$x\mapsto\frac{x}{\sqrt{x^2+1}}$ تزايدية، إذن $|f'|$ تناقصية على $I$.`),
     L(R`Son maximum est atteint à la borne gauche $\frac14$.`, R`Its maximum is reached at the left endpoint $\frac14$.`, R`قيمتها القصوى تبلغ في الطرف الأيسر $\frac14$.`)],
    [[L('le maximum', 'the maximum', 'القيمة القصوى'), L(R`$|f'(\tfrac14)|=1-\frac{1/4}{\sqrt{17}/4}=1-\frac{1}{\sqrt{17}}$.`, R`$|f'(\tfrac14)|=1-\frac{1/4}{\sqrt{17}/4}=1-\frac{1}{\sqrt{17}}$.`, R`$|f'(\tfrac14)|=1-\frac{1/4}{\sqrt{17}/4}=1-\frac{1}{\sqrt{17}}$.`),
      L(R`Valeur approchée ?`, R`Approximate value?`, R`قيمة مقربة؟`), L(R`Environ $0{,}76$.`, R`About $0.76$.`, R`حوالي $0{,}76$.`)],
     [L('choisir', 'choose', 'الاختيار'), L(R`Garde la majoration vraie la plus simple ; pour la prouver, il suffit de $\sqrt{17}\le5$.`, R`Keep the simplest true bound; to prove it, $\sqrt{17}\le5$ suffices.`, R`احتفظ بأبسط تكبير صحيح؛ لإثباته يكفي $\sqrt{17}\le5$.`)]]);
  add('ch2-q3',
    [L(R`$-x+\sqrt{x^2+1}=x\iff\sqrt{x^2+1}=2x$, avec $2x\ge0$.`, R`$-x+\sqrt{x^2+1}=x\iff\sqrt{x^2+1}=2x$, with $2x\ge0$.`, R`$-x+\sqrt{x^2+1}=x\iff\sqrt{x^2+1}=2x$ مع $2x\ge0$.`),
     L(R`Élève au carré (les deux membres sont positifs).`, R`Square both sides (both are non-negative).`, R`ربع الطرفين (كلاهما موجب).`)],
    [[L('équation', 'equation', 'المعادلة'), L(R`$x^2+1=4x^2\iff x^2=\frac13$.`, R`$x^2+1=4x^2\iff x^2=\frac13$.`, R`$x^2+1=4x^2\iff x^2=\frac13$.`),
      L(R`Quelle racine garder ?`, R`Which root do you keep?`, R`أي جذر نحتفظ به؟`), L(R`La positive, $\frac{1}{\sqrt3}$.`, R`The positive one, $\frac{1}{\sqrt3}$.`, R`الموجب $\frac{1}{\sqrt3}$.`)],
     [L('vérifier', 'check', 'التحقق'), L(R`Rationalise et vérifie que la valeur ($\approx0{,}577$) est bien dans $I$.`, R`Rationalise and check the value ($\approx0.577$) lies in $I$.`, R`اجعل المقام جذريا وتحقق أن القيمة ($\approx0{,}577$) تنتمي إلى $I$.`)]]);
  add('ch2-q4',
    [L(R`Une étape : $|u_{n+1}-\ell|=|f(u_n)-f(\ell)|\le\frac45|u_n-\ell|$.`, R`One step: $|u_{n+1}-\ell|=|f(u_n)-f(\ell)|\le\frac45|u_n-\ell|$.`, R`خطوة واحدة: $|u_{n+1}-\ell|=|f(u_n)-f(\ell)|\le\frac45|u_n-\ell|$.`),
     L(R`Par récurrence, $n$ facteurs $\frac45$ s’accumulent devant $|u_0-\ell|$.`, R`By induction, $n$ factors $\frac45$ pile up in front of $|u_0-\ell|$.`, R`بالترجع تتراكم $n$ عوامل $\frac45$ أمام $|u_0-\ell|$.`)],
    [[L('point de départ', 'starting point', 'نقطة الانطلاق'), L(R`$u_0=1$ et $\ell=\frac{1}{\sqrt3}< 1$.`, R`$u_0=1$ and $\ell=\frac{1}{\sqrt3}< 1$.`, R`$u_0=1$ و$\ell=\frac{1}{\sqrt3}< 1$.`),
      L(R`Que vaut $|u_0-\ell|$ ?`, R`What is $|u_0-\ell|$?`, R`ما قيمة $|u_0-\ell|$؟`), L(R`$1-\ell$, car $\ell< 1$.`, R`$1-\ell$, since $\ell< 1$.`, R`$1-\ell$ لأن $\ell< 1$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Assemble la puissance et ce premier écart.`, R`Combine the power and this first gap.`, R`اجمع القوة وهذا الفرق الأول.`)]]);
  add('ch2-q5',
    [L(R`Avec $t=\frac{1}{\tan x}=\frac{\cos x}{\sin x}$ : $\sqrt{t^2+1}=\frac{1}{\sin x}$ (car $\sin x>0$).`, R`With $t=\frac{1}{\tan x}=\frac{\cos x}{\sin x}$: $\sqrt{t^2+1}=\frac{1}{\sin x}$ (since $\sin x>0$).`, R`مع $t=\frac{1}{\tan x}=\frac{\cos x}{\sin x}$: $\sqrt{t^2+1}=\frac{1}{\sin x}$ (لأن $\sin x>0$).`),
     L(R`Tu obtiens $\frac{1-\cos x}{\sin x}$ : utilise les formules de l’angle moitié.`, R`You get $\frac{1-\cos x}{\sin x}$: use the half-angle formulas.`, R`تحصل على $\frac{1-\cos x}{\sin x}$: استعمل صيغ نصف الزاوية.`)],
    [[L('angle moitié', 'half angle', 'نصف الزاوية'), L(R`$1-\cos x=2\sin^2\frac x2$ et $\sin x=2\sin\frac x2\cos\frac x2$.`, R`$1-\cos x=2\sin^2\frac x2$ and $\sin x=2\sin\frac x2\cos\frac x2$.`, R`$1-\cos x=2\sin^2\frac x2$ و$\sin x=2\sin\frac x2\cos\frac x2$.`),
      L(R`Que reste-t-il après simplification ?`, R`What is left after cancelling?`, R`ماذا يبقى بعد الاختزال؟`), L(R`$\frac{\sin\frac x2}{\cos\frac x2}$.`, R`$\frac{\sin\frac x2}{\cos\frac x2}$.`, R`$\frac{\sin\frac x2}{\cos\frac x2}$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Reconnais le quotient.`, R`Recognise the quotient.`, R`تعرف على الخارج.`)]]);
  add('ch2-q6',
    [L(R`Applique la question précédente avec $x=\frac{\pi}{4}$.`, R`Apply the previous question with $x=\frac{\pi}{4}$.`, R`طبق السؤال السابق مع $x=\frac{\pi}{4}$.`),
     L(R`$u_1=f(u_0)=f\!\left(\frac{1}{\tan\frac{\pi}{4}}\right)$.`, R`$u_1=f(u_0)=f\!\left(\frac{1}{\tan\frac{\pi}{4}}\right)$.`, R`$u_1=f(u_0)=f\!\left(\frac{1}{\tan\frac{\pi}{4}}\right)$.`)],
    [[L('angle', 'angle', 'الزاوية'), L(R`La formule divise l’angle par deux.`, R`The formula halves the angle.`, R`الصيغة تقسم الزاوية على اثنين.`),
      L(R`Moitié de $\frac{\pi}{4}$ ?`, R`Half of $\frac{\pi}{4}$?`, R`نصف $\frac{\pi}{4}$؟`), L(R`$\frac{\pi}{8}$.`, R`$\frac{\pi}{8}$.`, R`$\frac{\pi}{8}$.`)],
     [L('contrôler', 'check', 'التحقق'), L(R`Contrôle avec $f(1)=\sqrt2-1\approx0{,}414$.`, R`Check with $f(1)=\sqrt2-1\approx0.414$.`, R`تحقق بـ $f(1)=\sqrt2-1\approx0{,}414$.`)]]);

  /* ───── Challenge 3: f(x) = x + 1/(x+1) on ℝ∖{−1} ───── */
  add('ch3-q1',
    [L(R`$\left(\frac{1}{x+1}\right)'=-\frac{1}{(x+1)^2}$.`, R`$\left(\frac{1}{x+1}\right)'=-\frac{1}{(x+1)^2}$.`, R`$\left(\frac{1}{x+1}\right)'=-\frac{1}{(x+1)^2}$.`),
     L(R`Mets $1-\frac{1}{(x+1)^2}$ au même dénominateur.`, R`Put $1-\frac{1}{(x+1)^2}$ over a common denominator.`, R`وحد مقامي $1-\frac{1}{(x+1)^2}$.`)],
    [[L('numérateur', 'numerator', 'البسط'), L(R`$(x+1)^2-1$.`, R`$(x+1)^2-1$.`, R`$(x+1)^2-1$.`),
      L(R`Factorise $(x+1)^2-1$.`, R`Factor $(x+1)^2-1$.`, R`عمّل $(x+1)^2-1$.`), L(R`$(x+1-1)(x+1+1)$.`, R`$(x+1-1)(x+1+1)$.`, R`$(x+1-1)(x+1+1)$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Simplifie les deux facteurs.`, R`Simplify both factors.`, R`بسّط العاملين.`)]]);
  add('ch3-q2',
    [L(R`Le signe de $f'$ est celui de $x(x+2)$ (dénominateur positif).`, R`The sign of $f'$ is that of $x(x+2)$ (positive denominator).`, R`إشارة $f'$ هي إشارة $x(x+2)$ (المقام موجب).`),
     L(R`Attention à la valeur interdite $-1$ entre les deux racines.`, R`Watch the forbidden value $-1$ between the two roots.`, R`انتبه للقيمة الممنوعة $-1$ بين الجذرين.`)],
    [[L('tableau de signes', 'sign chart', 'جدول الإشارة'), L(R`$f'>0$ sur $]-\infty;-2[$, $f'<0$ sur $]-2;-1[$ et $]-1;0[$, $f'>0$ sur $]0;+\infty[$.`, R`$f'>0$ on $]-\infty;-2[$, $f'<0$ on $]-2;-1[$ and $]-1;0[$, $f'>0$ on $]0;+\infty[$.`, R`$f'>0$ على $]-\infty;-2[$، $f'<0$ على $]-2;-1[$ و$]-1;0[$، $f'>0$ على $]0;+\infty[$.`),
      L(R`En $-2$, $f'$ passe de $+$ à $-$ : maximum ou minimum ?`, R`At $-2$, $f'$ goes from $+$ to $-$: maximum or minimum?`, R`في $-2$ تنتقل $f'$ من $+$ إلى $-$: قصوى أم دنيا؟`), L(R`Maximum local.`, R`Local maximum.`, R`قيمة قصوى محلية.`)],
     [L('valeurs', 'values', 'القيم'), L(R`Calcule $f(-2)=-2+\frac{1}{-1}$ et $f(0)=0+\frac11$.`, R`Compute $f(-2)=-2+\frac{1}{-1}$ and $f(0)=0+\frac11$.`, R`احسب $f(-2)=-2+\frac{1}{-1}$ و$f(0)=0+\frac11$.`)]],
    L(R`Remarque : le maximum local est plus petit que le minimum local, ce qui est possible car ils sont sur des branches différentes.`, R`Note: the local maximum is smaller than the local minimum, which is possible because they lie on different branches.`, R`ملاحظة: القيمة القصوى المحلية أصغر من الدنيا المحلية، وهذا ممكن لأنهما على فرعين مختلفين.`));
  add('ch3-q3',
    [L(R`Le centre est l’intersection des asymptotes : la verticale $x=-1$ et l’oblique.`, R`The centre is where the asymptotes cross: the vertical $x=-1$ and the oblique one.`, R`المركز هو تقاطع المقاربين: العمودي $x=-1$ والمائل.`),
     L(R`Vérifie avec $f(2a-x)+f(x)=2b$.`, R`Check with $f(2a-x)+f(x)=2b$.`, R`تحقق بـ $f(2a-x)+f(x)=2b$.`)],
    [[L('candidat', 'candidate', 'المرشح'), L(R`Avec $a=-1$ : $2a-x=-2-x$.`, R`With $a=-1$: $2a-x=-2-x$.`, R`مع $a=-1$: $2a-x=-2-x$.`),
      L(R`Que vaut $f(-2-x)$ ?`, R`What is $f(-2-x)$?`, R`ما قيمة $f(-2-x)$؟`), L(R`$-2-x-\frac{1}{x+1}$.`, R`$-2-x-\frac{1}{x+1}$.`, R`$-2-x-\frac{1}{x+1}$.`)],
     [L('additionner', 'add', 'الجمع'), L(R`Ajoute $f(x)$ : tout se simplifie en une constante $2b$.`, R`Add $f(x)$: everything simplifies to a constant $2b$.`, R`أضف $f(x)$: يبسط كل شيء إلى ثابتة $2b$.`)]]);
  add('ch3-q4',
    [L(R`Verticale : $\lim\limits_{x\to-1}\left|\frac{1}{x+1}\right|=+\infty$.`, R`Vertical: $\lim\limits_{x\to-1}\left|\frac{1}{x+1}\right|=+\infty$.`, R`العمودي: $\lim\limits_{x\to-1}\left|\frac{1}{x+1}\right|=+\infty$.`),
     L(R`Oblique : regarde $f(x)-x$ en $\pm\infty$.`, R`Oblique: look at $f(x)-x$ at $\pm\infty$.`, R`المائل: انظر إلى $f(x)-x$ في $\pm\infty$.`)],
    [[L('écart', 'gap', 'الفرق'), L(R`$f(x)-x=\frac{1}{x+1}$.`, R`$f(x)-x=\frac{1}{x+1}$.`, R`$f(x)-x=\frac{1}{x+1}$.`),
      L(R`Limite de cet écart en $\pm\infty$ ?`, R`Limit of that gap at $\pm\infty$?`, R`نهاية هذا الفرق في $\pm\infty$؟`), L(R`Zéro.`, R`Zero.`, R`صفر.`)],
     [L('écrire', 'write', 'الكتابة'), L(R`Écris les deux équations de droites.`, R`Write both line equations.`, R`اكتب معادلتي المستقيمين.`)]],
    M.branch);
  add('ch3-q5',
    [L(R`Le signe de $f''$ est celui de $(x+1)^3$, donc celui de $x+1$.`, R`The sign of $f''$ is that of $(x+1)^3$, hence that of $x+1$.`, R`إشارة $f''$ هي إشارة $(x+1)^3$، أي إشارة $x+1$.`),
     L(R`Un point d’inflexion doit être un point <em>de la courbe</em>.`, R`An inflection point must be a point <em>of the curve</em>.`, R`نقطة الانعطاف يجب أن تكون نقطة <em>من المنحنى</em>.`)],
    [[L('signe', 'sign', 'الإشارة'), L(R`$f''<0$ pour $x<-1$, $f''>0$ pour $x>-1$.`, R`$f''<0$ for $x<-1$, $f''>0$ for $x>-1$.`, R`$f''<0$ من أجل $x<-1$، $f''>0$ من أجل $x>-1$.`),
      L(R`$f$ est-elle définie en $-1$ ?`, R`Is $f$ defined at $-1$?`, R`هل $f$ معرفة في $-1$؟`), L(R`Non.`, R`No.`, R`لا.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Le changement de concavité se fait à travers l’asymptote, pas en un point de la courbe.`, R`The change of concavity happens across the asymptote, not at a point of the curve.`, R`تغير التقعر يحدث عبر المقارب، لا في نقطة من المنحنى.`)]]);
  add('ch3-q6',
    [L(R`$g=f'$ (question 1, avant simplification). Les primitives de $g$ sont donc $f+c$.`, R`$g=f'$ (question 1, before simplifying). So the antiderivatives of $g$ are $f+c$.`, R`$g=f'$ (السؤال 1، قبل التبسيط). إذن الدوال الأصلية لـ $g$ هي $f+c$.`),
     L(R`Utilise $F(0)=0$ : calcule $f(0)$.`, R`Use $F(0)=0$: compute $f(0)$.`, R`استعمل $F(0)=0$: احسب $f(0)$.`)],
    [[L('constante', 'constant', 'الثابتة'), L(R`$F(0)=f(0)+c=1+c$.`, R`$F(0)=f(0)+c=1+c$.`, R`$F(0)=f(0)+c=1+c$.`),
      L(R`Que vaut $c$ ?`, R`What is $c$?`, R`ما قيمة $c$؟`), L(R`$c=-1$.`, R`$c=-1$.`, R`$c=-1$.`)],
     [L('écrire', 'write', 'الكتابة'), L(R`Écris $F=f+c$ et vérifie en dérivant.`, R`Write $F=f+c$ and check by differentiating.`, R`اكتب $F=f+c$ وتحقق بالاشتقاق.`)]],
    M.prim);
})(window.SUITES);
