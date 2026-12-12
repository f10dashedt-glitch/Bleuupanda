/* La continuité · integrated challenges, flashcards and active-recall prompts. Pre-authored. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  const ALL = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8', 'k9', 'k10', 'k11', 'k12', 'k13'];

  S.challenges = [
    /* ───────── D1 · continuity at a point and on ℝ ───────── */
    { id: 'ch1', requires: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7'],
      title: L('Défi 1 · Une fonction raccordée en 0', 'Challenge 1 · A function joined at 0', 'التحدي 1 · دالة ملتحمة في 0'),
      intro: L(
R`<p>Soit $a\in\mathbb{R}$ et $f$ définie sur $\mathbb{R}$ par</p><p>$$f(x)=\frac{1-\cos(2x)}{x^2}\ \ (x<0),\qquad f(x)=a\sqrt{x+4}\ \ (x\ge0).$$</p><p>On étudie la continuité de $f$, puis deux fonctions construites à partir d’elle.</p>`,
R`<p>Let $a\in\mathbb{R}$ and $f$ be defined on $\mathbb{R}$ by</p><p>$$f(x)=\frac{1-\cos(2x)}{x^2}\ \ (x<0),\qquad f(x)=a\sqrt{x+4}\ \ (x\ge0).$$</p><p>We study the continuity of $f$, then two functions built from it.</p>`,
R`<p>ليكن $a\in\mathbb{R}$ و$f$ الدالة المعرفة على $\mathbb{R}$ بـ</p><p>$$f(x)=\frac{1-\cos(2x)}{x^2}\ \ (x<0),\qquad f(x)=a\sqrt{x+4}\ \ (x\ge0).$$</p><p>ندرس اتصال $f$، ثم دالتين مبنيتين انطلاقا منها.</p>`),
      questions: [
        { id: 'ch1-q1', concept: 'k2', difficulty: 2, skill: L('Limite à gauche', 'Left limit', 'النهاية على اليسار'),
          stem: same(R`$\lim\limits_{x\to0^-}f(x)=\ ?$`),
          options: [
            ok(same('$2$')),
            no(same(R`$\frac12$`), L(R`C’est la limite de $\frac{1-\cos x}{x^2}$ ; avec $2x$, il faut multiplier par $4$.`, R`That’s the limit of $\frac{1-\cos x}{x^2}$; with $2x$, multiply by $4$.`, R`هذه نهاية $\frac{1-\cos x}{x^2}$؛ مع $2x$ يجب الضرب في $4$.`), 'trig-limit'),
            no(same('$4$'), L(R`Le $\frac12$ de la limite de référence a disparu.`, R`The $\frac12$ of the reference limit vanished.`, R`اختفى $\frac12$ من النهاية المرجعية.`), 'trig-limit'),
            no(same('$0$'), L(R`Forme $\frac00$, pas $0$.`, R`A $\frac00$ form, not $0$.`, R`شكل $\frac00$ وليس $0$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{1-\cos 2x}{x^2}=4\cdot\frac{1-\cos 2x}{(2x)^2}\to4\cdot\frac12=2$.`, R`$\frac{1-\cos 2x}{x^2}=4\cdot\frac{1-\cos 2x}{(2x)^2}\to4\cdot\frac12=2$.`, R`$\frac{1-\cos 2x}{x^2}=4\cdot\frac{1-\cos 2x}{(2x)^2}\to4\cdot\frac12=2$.`) },
        { id: 'ch1-q2', concept: 'k4', difficulty: 2, skill: L('Paramètre de continuité', 'Continuity parameter', 'وسيط الاتصال'),
          stem: L(R`Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $0$ ?`, R`For which value of $a$ is $f$ continuous at $0$?`, R`ما قيمة $a$ التي تجعل $f$ متصلة في $0$؟`),
          options: [
            ok(same('$a=1$')),
            no(same('$a=2$'), L(R`$f(0)=a\sqrt4=2a$ : il faut $2a=2$.`, R`$f(0)=a\sqrt4=2a$: we need $2a=2$.`, R`$f(0)=a\sqrt4=2a$: يلزم $2a=2$.`), 'algebra'),
            no(same(R`$a=\frac12$`), L(R`$2a=2$ donne $a=1$.`, R`$2a=2$ gives $a=1$.`, R`$2a=2$ تعطي $a=1$.`), 'algebra'),
            no(L('Tout réel $a$', 'Any real $a$', 'كل عدد حقيقي $a$'), L(R`$f$ est continue à droite pour tout $a$, mais la continuité à gauche impose $f(0)=2$.`, R`$f$ is right-continuous for every $a$, but left-continuity forces $f(0)=2$.`, R`$f$ متصلة على اليمين لكل $a$، لكن الاتصال على اليسار يفرض $f(0)=2$.`), 'one-side-enough')
          ], answer: 0,
          explanation: L(R`À droite $f$ est continue et $f(0)=2a$ ; à gauche la limite vaut $2$. Continuité en $0$ $\iff2a=2\iff a=1$.`, R`On the right $f$ is continuous and $f(0)=2a$; on the left the limit is $2$. Continuity at $0$ $\iff2a=2\iff a=1$.`, R`على اليمين $f$ متصلة و$f(0)=2a$؛ وعلى اليسار النهاية $2$. الاتصال في $0$ $\iff2a=2\iff a=1$.`) },
        { id: 'ch1-q3', concept: 'k6', difficulty: 2, skill: L('Continuité sur ℝ', 'Continuity on ℝ', 'الاتصال على ℝ'),
          stem: L(R`On prend $a=1$. Sur quel ensemble $f$ est-elle continue ?`, R`Take $a=1$. On which set is $f$ continuous?`, R`نأخذ $a=1$. على أي مجموعة تكون $f$ متصلة؟`),
          options: [
            ok(same(R`$\mathbb{R}$`)),
            no(same(R`$\mathbb{R}^*$`), L(R`Avec $a=1$, le point $0$ vient d’être réglé.`, R`With $a=1$, the point $0$ has just been settled.`, R`مع $a=1$ عولجت النقطة $0$ للتو.`), 'endpoint'),
            no(same(R`$[-4;+\infty[$`), L(R`$\sqrt{x+4}$ n’est utilisée que pour $x\ge0$ : la contrainte $x\ge-4$ ne joue pas.`, R`$\sqrt{x+4}$ is only used for $x\ge0$: the constraint $x\ge-4$ plays no part.`, R`$\sqrt{x+4}$ لا تستعمل إلا من أجل $x\ge0$: القيد $x\ge-4$ لا دور له.`), 'composite-domain'),
            no(same(R`$]-\infty;0[$`), L(R`Sur $[0;+\infty[$, $\sqrt{x+4}$ est continue aussi.`, R`On $[0;+\infty[$, $\sqrt{x+4}$ is continuous too.`, R`على $[0;+\infty[$ الدالة $\sqrt{x+4}$ متصلة أيضا.`), 'endpoint')
          ], answer: 0,
          explanation: L(R`Sur $]-\infty;0[$ : quotient de fonctions continues, $x^2\neq0$. Sur $]0;+\infty[$ : $\sqrt{x+4}$ continue. En $0$ : continue pour $a=1$. Donc continue sur $\mathbb{R}$.`, R`On $]-\infty;0[$: quotient of continuous functions, $x^2\neq0$. On $]0;+\infty[$: $\sqrt{x+4}$ is continuous. At $0$: continuous for $a=1$. So continuous on $\mathbb{R}$.`, R`على $]-\infty;0[$: خارج دالتين متصلتين و$x^2\neq0$. على $]0;+\infty[$: $\sqrt{x+4}$ متصلة. في $0$: متصلة من أجل $a=1$. إذن متصلة على $\mathbb{R}$.`) },
        { id: 'ch1-q4', concept: 'k5', difficulty: 3, skill: L('Prolongement à droite', 'Extension on the right', 'التمديد على اليمين'),
          stem: L(R`On prend $a=1$ et $h(x)=\dfrac{f(x)-2}{x}$ pour $x>0$. Quelle valeur faut-il donner à $h(0)$ pour que $h$ soit continue à droite en $0$ ?`, R`Take $a=1$ and $h(x)=\dfrac{f(x)-2}{x}$ for $x>0$. Which value must $h(0)$ have for $h$ to be right-continuous at $0$?`, R`نأخذ $a=1$ و$h(x)=\dfrac{f(x)-2}{x}$ من أجل $x>0$. ما القيمة التي يجب إعطاؤها لـ $h(0)$ لتكون $h$ متصلة على اليمين في $0$؟`),
          options: [
            ok(same(R`$\frac14$`)),
            no(same(R`$\frac12$`), L(R`$\frac{1}{\sqrt{x+4}+2}\to\frac{1}{4}$.`, R`$\frac{1}{\sqrt{x+4}+2}\to\frac{1}{4}$.`, R`$\frac{1}{\sqrt{x+4}+2}\to\frac{1}{4}$.`), 'algebra'),
            no(same('$0$'), L(R`Forme $\frac00$ : on multiplie par la quantité conjuguée.`, R`A $\frac00$ form: multiply by the conjugate.`, R`شكل $\frac00$: نضرب في المرافق.`), 'limit-ops'),
            no(L('Aucune', 'None', 'لا قيمة'), L(R`La limite existe et est finie : le prolongement est possible.`, R`The limit exists and is finite: the extension is possible.`, R`النهاية موجودة ومنتهية: التمديد ممكن.`), 'extension-domain')
          ], answer: 0,
          explanation: L(R`$h(x)=\frac{\sqrt{x+4}-2}{x}=\frac{1}{\sqrt{x+4}+2}\to\frac14$.`, R`$h(x)=\frac{\sqrt{x+4}-2}{x}=\frac{1}{\sqrt{x+4}+2}\to\frac14$.`, R`$h(x)=\frac{\sqrt{x+4}-2}{x}=\frac{1}{\sqrt{x+4}+2}\to\frac14$.`) },
        { id: 'ch1-q5', concept: 'k7', difficulty: 3, skill: L('Limite d’une composée', 'Limit of a composition', 'نهاية مركب'),
          stem: L(R`On prend $a=1$. Que vaut $\lim\limits_{x\to+\infty}\cos\left(\pi\,\dfrac{f(x)-2}{\sqrt{x}}\right)$ ?`, R`Take $a=1$. What is $\lim\limits_{x\to+\infty}\cos\left(\pi\,\dfrac{f(x)-2}{\sqrt{x}}\right)$?`, R`نأخذ $a=1$. ما هي $\lim\limits_{x\to+\infty}\cos\left(\pi\,\dfrac{f(x)-2}{\sqrt{x}}\right)$؟`),
          options: [
            ok(same('$-1$')),
            no(same('$1$'), L(R`L’intérieur tend vers $\pi$, et $\cos\pi=-1$.`, R`The inside tends to $\pi$, and $\cos\pi=-1$.`, R`ما بالداخل يؤول إلى $\pi$ و$\cos\pi=-1$.`), 'algebra'),
            no(L('Elle n’existe pas', 'It does not exist', 'غير موجودة'), L(R`L’argument ne part pas à l’infini : $\frac{\sqrt{x+4}-2}{\sqrt x}\to1$.`, R`The argument doesn’t go to infinity: $\frac{\sqrt{x+4}-2}{\sqrt x}\to1$.`, R`المتغير لا يؤول إلى اللانهاية: $\frac{\sqrt{x+4}-2}{\sqrt x}\to1$.`), 'limit-ops'),
            no(same('$0$'), L(R`$\cos\frac{\pi}{2}=0$ supposerait que l’intérieur tend vers $\frac{\pi}{2}$.`, R`$\cos\frac{\pi}{2}=0$ would need the inside to tend to $\frac{\pi}{2}$.`, R`$\cos\frac{\pi}{2}=0$ يتطلب أن يؤول ما بالداخل إلى $\frac{\pi}{2}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{\sqrt{x+4}-2}{\sqrt x}=\sqrt{1+\frac4x}-\frac{2}{\sqrt x}\to1$, et $\cos$ est continue en $\pi$ : limite $\cos\pi=-1$.`, R`$\frac{\sqrt{x+4}-2}{\sqrt x}=\sqrt{1+\frac4x}-\frac{2}{\sqrt x}\to1$, and $\cos$ is continuous at $\pi$: limit $\cos\pi=-1$.`, R`$\frac{\sqrt{x+4}-2}{\sqrt x}=\sqrt{1+\frac4x}-\frac{2}{\sqrt x}\to1$ و$\cos$ متصلة في $\pi$: النهاية $\cos\pi=-1$.`) },
        { id: 'ch1-q6', concept: 'k3', difficulty: 3, skill: L('Lire la définition', 'Reading the definition', 'قراءة التعريف'),
          stem: L(R`On prend $a=1$. Laquelle de ces affirmations sur $g(x)=E\big(f(x)\big)$ est vraie ?`, R`Take $a=1$. Which statement about $g(x)=E\big(f(x)\big)$ is true?`, R`نأخذ $a=1$. أي عبارة عن $g(x)=E\big(f(x)\big)$ صحيحة؟`),
          options: [
            ok(L(R`$g$ est continue à droite en $0$ mais pas à gauche.`, R`$g$ is right-continuous at $0$ but not left-continuous.`, R`$g$ متصلة على اليمين في $0$ وليس على اليسار.`)),
            no(L(R`$g$ est continue en $0$, comme composée de fonctions continues.`, R`$g$ is continuous at $0$, as a composition of continuous functions.`, R`$g$ متصلة في $0$ كمركب دوال متصلة.`), L(R`$E$ n’est pas continue en $f(0)=2$ : la Prop. 6 ne s’applique pas.`, R`$E$ isn’t continuous at $f(0)=2$: Prop. 6 doesn’t apply.`, R`$E$ غير متصلة في $f(0)=2$: الخاصية 6 لا تطبق.`), 'composite-domain'),
            no(L(R`$g$ est continue à gauche en $0$ mais pas à droite.`, R`$g$ is left-continuous at $0$ but not right-continuous.`, R`$g$ متصلة على اليسار في $0$ وليس على اليمين.`), L(R`À droite $f(x)=\sqrt{x+4}\ge2$, donc $E(f(x))=2$ près de $0$ : tout va bien à droite.`, R`On the right $f(x)=\sqrt{x+4}\ge2$, so $E(f(x))=2$ near $0$: all is fine on the right.`, R`على اليمين $f(x)=\sqrt{x+4}\ge2$، إذن $E(f(x))=2$ قرب $0$: الأمور جيدة على اليمين.`), 'floor-function'),
            no(L(R`$g$ n’est continue d’aucun côté.`, R`$g$ is continuous on neither side.`, R`$g$ غير متصلة من أي جهة.`), L(R`À droite, $g=2=g(0)$.`, R`On the right, $g=2=g(0)$.`, R`على اليمين $g=2=g(0)$.`), 'floor-function')
          ], answer: 0,
          explanation: L(R`Pour $x<0$ proche de $0$ : $1-\cos 2x=2\sin^2x$ et $\sin^2x< x^2$, donc $f(x)<2$ et $f(x)\to2$ : $E(f(x))=1$. Pour $x\ge0$ : $2\le f(x)<3$ près de $0$, donc $E(f(x))=2=g(0)$. Limite à gauche $1\neq2$.`, R`For $x<0$ near $0$: $1-\cos 2x=2\sin^2x$ and $\sin^2x< x^2$, so $f(x)<2$ and $f(x)\to2$: $E(f(x))=1$. For $x\ge0$: $2\le f(x)<3$ near $0$, so $E(f(x))=2=g(0)$. Left limit $1\neq2$.`, R`من أجل $x<0$ قريب من $0$: $1-\cos 2x=2\sin^2x$ و$\sin^2x< x^2$، إذن $f(x)<2$ و$f(x)\to2$: $E(f(x))=1$. ومن أجل $x\ge0$: $2\le f(x)<3$ قرب $0$، إذن $E(f(x))=2=g(0)$. النهاية على اليسار $1\neq2$.`) }
      ] },

    /* ───────── D2 · images, IVT, bisection ───────── */
    { id: 'ch2', requires: ['k8', 'k9', 'k10'],
      title: L('Défi 2 · Localiser une racine', 'Challenge 2 · Locating a root', 'التحدي 2 · تحديد موقع جذر'),
      intro: L(
R`<p>Soit $f(x)=x^3+x-1$ sur $\mathbb{R}$. On veut montrer que l’équation $f(x)=0$ a une unique solution $\alpha$, puis l’encadrer.</p>`,
R`<p>Let $f(x)=x^3+x-1$ on $\mathbb{R}$. We want to show that $f(x)=0$ has a unique solution $\alpha$, then bracket it.</p>`,
R`<p>لتكن $f(x)=x^3+x-1$ على $\mathbb{R}$. نريد أن نبين أن المعادلة $f(x)=0$ تقبل حلا وحيدا $\alpha$، ثم نؤطره.</p>`),
      questions: [
        { id: 'ch2-q1', concept: 'k9', difficulty: 2, skill: L('Image de ℝ', 'Image of ℝ', 'صورة ℝ'),
          stem: L(R`$f$ est continue et strictement croissante sur $\mathbb{R}$. Que vaut $f(\mathbb{R})$ ?`, R`$f$ is continuous and strictly increasing on $\mathbb{R}$. What is $f(\mathbb{R})$?`, R`$f$ متصلة وتزايدية قطعا على $\mathbb{R}$. ما هي $f(\mathbb{R})$؟`),
          options: [
            ok(same(R`$\mathbb{R}$`)),
            no(same(R`$[-1;+\infty[$`), L(R`$-1=f(0)$ n’est pas un minimum : $f\to-\infty$ en $-\infty$.`, R`$-1=f(0)$ isn’t a minimum: $f\to-\infty$ at $-\infty$.`, R`$-1=f(0)$ ليست قيمة دنيا: $f\to-\infty$ في $-\infty$.`), 'image-endpoints'),
            no(same(R`$]0;+\infty[$`), L(R`$f(0)=-1<0$ : l’image contient des négatifs.`, R`$f(0)=-1<0$: the image contains negatives.`, R`$f(0)=-1<0$: الصورة تحتوي على أعداد سالبة.`), 'algebra'),
            no(same(R`$]-1;1[$`), L(R`Ce serait l’image de $]0;1[$.`, R`That would be the image of $]0;1[$.`, R`هذه صورة $]0;1[$.`), 'image-endpoints')
          ], answer: 0,
          explanation: L(R`$f(\mathbb{R})=\left]\lim\limits_{-\infty}f;\lim\limits_{+\infty}f\right[=]-\infty;+\infty[$.`, R`$f(\mathbb{R})=\left]\lim\limits_{-\infty}f;\lim\limits_{+\infty}f\right[=]-\infty;+\infty[$.`, R`$f(\mathbb{R})=\left]\lim\limits_{-\infty}f;\lim\limits_{+\infty}f\right[=]-\infty;+\infty[$.`) },
        { id: 'ch2-q2', concept: 'k10', difficulty: 2, skill: L('Existence et unicité', 'Existence and uniqueness', 'الوجود والوحدانية'),
          stem: L(R`Que peut-on dire de l’équation $f(x)=0$ ?`, R`What can be said about $f(x)=0$?`, R`ماذا يمكن القول عن المعادلة $f(x)=0$؟`),
          options: [
            ok(L(R`Elle a une unique solution $\alpha$, et $\alpha\in\,]0;1[$.`, R`It has a unique solution $\alpha$, and $\alpha\in\,]0;1[$.`, R`تقبل حلا وحيدا $\alpha$ و$\alpha\in\,]0;1[$.`)),
            no(L(R`Elle a au moins une solution dans $]0;1[$, peut-être d’autres ailleurs.`, R`It has at least one solution in $]0;1[$, maybe others elsewhere.`, R`تقبل حلا على الأقل في $]0;1[$ وربما حلولا أخرى في مكان آخر.`), L(R`$f$ est strictement croissante sur $\mathbb{R}$ : un seul antécédent pour $0$.`, R`$f$ is strictly increasing on $\mathbb{R}$: $0$ has a single preimage.`, R`$f$ تزايدية قطعا على $\mathbb{R}$: لـ $0$ سابق واحد.`), 'ivt-converse'),
            no(L(R`Elle a une unique solution, dans $]1;2[$.`, R`It has a unique solution, in $]1;2[$.`, R`تقبل حلا وحيدا في $]1;2[$.`), L(R`$f(1)=1>0$ : la racine est avant $1$.`, R`$f(1)=1>0$: the root is before $1$.`, R`$f(1)=1>0$: الجذر قبل $1$.`), 'algebra'),
            no(L('Elle n’a pas de solution.', 'It has no solution.', 'ليس لها حل.'), L(R`$0\in f(\mathbb{R})=\mathbb{R}$.`, R`$0\in f(\mathbb{R})=\mathbb{R}$.`, R`$0\in f(\mathbb{R})=\mathbb{R}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f$ continue et strictement croissante, $f(0)=-1<0$, $f(1)=1>0$ : unique solution $\alpha\in\,]0;1[$.`, R`$f$ continuous and strictly increasing, $f(0)=-1<0$, $f(1)=1>0$: unique solution $\alpha\in\,]0;1[$.`, R`$f$ متصلة وتزايدية قطعا، $f(0)=-1<0$ و$f(1)=1>0$: حل وحيد $\alpha\in\,]0;1[$.`) },
        { id: 'ch2-q3', concept: 'k10', difficulty: 2, skill: L('Dichotomie, étape 1', 'Bisection, step 1', 'التفرع الثنائي، المرحلة 1'),
          stem: L(R`Première étape de dichotomie sur $[0;1]$ : $\alpha$ appartient à…`, R`First bisection step on $[0;1]$: $\alpha$ lies in…`, R`المرحلة الأولى من التفرع الثنائي على $[0;1]$: $\alpha$ ينتمي إلى…`),
          options: [
            ok(same(R`$]0{,}5;1[$`)),
            no(same(R`$]0;0{,}5[$`), L(R`$f(0{,}5)=-0{,}375$ a le signe de $f(0)$ : pas de changement de signe sur $[0;0{,}5]$.`, R`$f(0.5)=-0.375$ has the sign of $f(0)$: no sign change on $[0;0.5]$.`, R`$f(0{,}5)=-0{,}375$ لها إشارة $f(0)$: لا تغير في الإشارة على $[0;0{,}5]$.`), 'bisection-step'),
            no(same(R`$]0{,}5;0{,}75[$`), L(R`C’est le résultat de la deuxième étape.`, R`That’s the result of the second step.`, R`هذه نتيجة المرحلة الثانية.`), 'bisection-step'),
            no(same(R`$]0{,}25;0{,}5[$`), L(R`Mauvaise moitié, et deux étapes.`, R`Wrong half, and two steps.`, R`النصف الخاطئ، ومرحلتان.`), 'bisection-step')
          ], answer: 0,
          explanation: L(R`$f(0{,}5)=0{,}125+0{,}5-1=-0{,}375<0$ et $f(1)>0$ : $\alpha\in\,]0{,}5;1[$.`, R`$f(0.5)=0.125+0.5-1=-0.375<0$ and $f(1)>0$: $\alpha\in\,]0.5;1[$.`, R`$f(0{,}5)=0{,}125+0{,}5-1=-0{,}375<0$ و$f(1)>0$: $\alpha\in\,]0{,}5;1[$.`) },
        { id: 'ch2-q4', concept: 'k10', difficulty: 2, skill: L('Dichotomie, étape 2', 'Bisection, step 2', 'التفرع الثنائي، المرحلة 2'),
          stem: L(R`Deuxième étape : $\alpha$ appartient à…`, R`Second step: $\alpha$ lies in…`, R`المرحلة الثانية: $\alpha$ ينتمي إلى…`),
          options: [
            ok(same(R`$]0{,}5;0{,}75[$`)),
            no(same(R`$]0{,}75;1[$`), L(R`$f(0{,}75)\approx0{,}17>0$ : le changement de signe est entre $0{,}5$ et $0{,}75$.`, R`$f(0.75)\approx0.17>0$: the sign change is between $0.5$ and $0.75$.`, R`$f(0{,}75)\approx0{,}17>0$: تغير الإشارة بين $0{,}5$ و$0{,}75$.`), 'bisection-step'),
            no(same(R`$]0{,}625;0{,}75[$`), L(R`Une étape de trop ; et il faudrait d’abord calculer $f(0{,}625)$.`, R`One step too many; and $f(0.625)$ would have to be computed first.`, R`مرحلة زائدة؛ ويجب أولا حساب $f(0{,}625)$.`), 'bisection-step'),
            no(same(R`$]0;0{,}75[$`), L(R`Après deux étapes, l’amplitude est $\frac{1}{4}$.`, R`After two steps the width is $\frac{1}{4}$.`, R`بعد مرحلتين تكون السعة $\frac{1}{4}$.`), 'bisection-step')
          ], answer: 0,
          explanation: L(R`$f(0{,}75)=0{,}421875+0{,}75-1=0{,}171875>0$ : $\alpha\in\,]0{,}5;0{,}75[$.`, R`$f(0.75)=0.421875+0.75-1=0.171875>0$: $\alpha\in\,]0.5;0.75[$.`, R`$f(0{,}75)=0{,}421875+0{,}75-1=0{,}171875>0$: $\alpha\in\,]0{,}5;0{,}75[$.`) },
        { id: 'ch2-q5', concept: 'k9', difficulty: 2, skill: L('Image d’un intervalle ouvert', 'Image of an open interval', 'صورة مجال مفتوح'),
          stem: L(R`Que vaut $f\left(]-\infty;0[\right)$ ?`, R`What is $f\left(]-\infty;0[\right)$?`, R`ما هي $f\left(]-\infty;0[\right)$؟`),
          options: [
            ok(same(R`$]-\infty;-1[$`)),
            no(same(R`$]-\infty;-1]$`), L(R`$0$ est exclu de l’intervalle : $f(0)=-1$ n’est pas atteint.`, R`$0$ is excluded from the interval: $f(0)=-1$ isn’t attained.`, R`$0$ مستثنى من المجال: $f(0)=-1$ لا تبلغ.`), 'image-nature'),
            no(same(R`$]-1;+\infty[$`), L(R`C’est l’image de $]0;+\infty[$.`, R`That’s the image of $]0;+\infty[$.`, R`هذه صورة $]0;+\infty[$.`), 'monotone-direction'),
            no(same(R`$]-\infty;0[$`), L(R`$f(x)\neq x$ : il faut calculer $f(0)$.`, R`$f(x)\neq x$: compute $f(0)$.`, R`$f(x)\neq x$: يجب حساب $f(0)$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f$ croissante : $f(]-\infty;0[)=\left]\lim\limits_{-\infty}f;\lim\limits_{0^-}f\right[=]-\infty;-1[$. En particulier $f<0$ sur $]-\infty;0[$, ce qui confirme $\alpha>0$.`, R`$f$ increasing: $f(]-\infty;0[)=\left]\lim\limits_{-\infty}f;\lim\limits_{0^-}f\right[=]-\infty;-1[$. In particular $f<0$ on $]-\infty;0[$, confirming $\alpha>0$.`, R`$f$ تزايدية: $f(]-\infty;0[)=\left]\lim\limits_{-\infty}f;\lim\limits_{0^-}f\right[=]-\infty;-1[$. وخصوصا $f<0$ على $]-\infty;0[$، مما يؤكد أن $\alpha>0$.`) },
        { id: 'ch2-q6', concept: 'k8', difficulty: 3, skill: L('Image par une fonction non monotone', 'Image under a non-monotone function', 'الصورة بدالة غير رتيبة'),
          stem: L(R`Soit $g(x)=\big(f(x)\big)^2$. Que vaut $g([0;1])$ ?`, R`Let $g(x)=\big(f(x)\big)^2$. What is $g([0;1])$?`, R`لتكن $g(x)=\big(f(x)\big)^2$. ما هي $g([0;1])$؟`),
          options: [
            ok(same(R`$[0;1]$`)),
            no(same(R`$\{1\}$`), L(R`$g(0)=g(1)=1$, mais $g$ n’est pas monotone : $g(\alpha)=0$.`, R`$g(0)=g(1)=1$, but $g$ isn’t monotone: $g(\alpha)=0$.`, R`$g(0)=g(1)=1$، لكن $g$ ليست رتيبة: $g(\alpha)=0$.`), 'image-endpoints'),
            no(same(R`$]0;1]$`), L(R`$0=g(\alpha)$ est atteint, avec $\alpha\in[0;1]$.`, R`$0=g(\alpha)$ is attained, with $\alpha\in[0;1]$.`, R`$0=g(\alpha)$ تبلغ مع $\alpha\in[0;1]$.`), 'image-nature'),
            no(same(R`$[-1;1]$`), L(R`Un carré est positif.`, R`A square is non-negative.`, R`المربع موجب.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f([0;1])=[-1;1]$ ; en élevant au carré, les valeurs vont de $0$ (atteint en $\alpha$) à $1$ (atteint en $0$ et en $1$) : $g([0;1])=[0;1]$.`, R`$f([0;1])=[-1;1]$; squaring, the values run from $0$ (attained at $\alpha$) to $1$ (attained at $0$ and $1$): $g([0;1])=[0;1]$.`, R`$f([0;1])=[-1;1]$؛ بالتربيع تمتد القيم من $0$ (تبلغ في $\alpha$) إلى $1$ (تبلغ في $0$ وفي $1$): $g([0;1])=[0;1]$.`) }
      ] },

    /* ───────── D3 · the course's synthesis problem (part 3) ───────── */
    { id: 'ch3', requires: ALL,
      title: L('Défi 3 · Problème de synthèse', 'Challenge 3 · Synthesis problem', 'التحدي 3 · مسألة تركيبية'),
      intro: L(
R`<p>D’après le problème de synthèse du cours (partie 3). Soit $f$ définie sur $\left]-\infty;\frac{\pi}{2}\right[$ par</p><p>$$f(x)=\sqrt[3]{1-x}+x-1\ \ (x<0),\qquad f(x)=\arctan\left(\sqrt[3]{x}+\tan x\right)\ \ \left(0\le x<\tfrac{\pi}{2}\right).$$</p><p>On note $g$ la restriction de $f$ à $I=\left[0;\frac{\pi}{2}\right[$.</p>`,
R`<p>From the course’s synthesis problem (part 3). Let $f$ be defined on $\left]-\infty;\frac{\pi}{2}\right[$ by</p><p>$$f(x)=\sqrt[3]{1-x}+x-1\ \ (x<0),\qquad f(x)=\arctan\left(\sqrt[3]{x}+\tan x\right)\ \ \left(0\le x<\tfrac{\pi}{2}\right).$$</p><p>Let $g$ be the restriction of $f$ to $I=\left[0;\frac{\pi}{2}\right[$.</p>`,
R`<p>عن المسألة التركيبية في الدرس (الجزء 3). لتكن $f$ المعرفة على $\left]-\infty;\frac{\pi}{2}\right[$ بـ</p><p>$$f(x)=\sqrt[3]{1-x}+x-1\ \ (x<0),\qquad f(x)=\arctan\left(\sqrt[3]{x}+\tan x\right)\ \ \left(0\le x<\tfrac{\pi}{2}\right).$$</p><p>نرمز بـ $g$ لقصور $f$ على $I=\left[0;\frac{\pi}{2}\right[$.</p>`),
      questions: [
        { id: 'ch3-q1', concept: 'k4', difficulty: 2, skill: L('Continuité en 0', 'Continuity at 0', 'الاتصال في 0'),
          stem: L(R`$f$ est-elle continue en $0$ ?`, R`Is $f$ continuous at $0$?`, R`هل $f$ متصلة في $0$؟`),
          options: [
            ok(L(R`Oui : $f(0)=0$ et les deux limites latérales valent $0$.`, R`Yes: $f(0)=0$ and both one-sided limits are $0$.`, R`نعم: $f(0)=0$ والنهايتان الجانبيتان تساويان $0$.`)),
            no(L(R`Non : à gauche la limite vaut $1$.`, R`No: on the left the limit is $1$.`, R`لا: النهاية على اليسار $1$.`), L(R`$\sqrt[3]{1-x}\to1$, mais il reste $+x-1\to-1$ : total $0$.`, R`$\sqrt[3]{1-x}\to1$, but $+x-1\to-1$ remains: total $0$.`, R`$\sqrt[3]{1-x}\to1$ لكن يبقى $+x-1\to-1$: المجموع $0$.`), 'algebra'),
            no(L(R`Non : $f(0)=\frac{\pi}{4}$.`, R`No: $f(0)=\frac{\pi}{4}$.`, R`لا: $f(0)=\frac{\pi}{4}$.`), L(R`$f(0)=\arctan(0+0)=0$.`, R`$f(0)=\arctan(0+0)=0$.`, R`$f(0)=\arctan(0+0)=0$.`), 'arctan-range'),
            no(L(R`Seulement à droite, la formule de $f(0)$ étant celle de droite.`, R`Only on the right, since $f(0)$ uses the right-hand formula.`, R`على اليمين فقط لأن $f(0)$ تحسب بصيغة اليمين.`), L('La limite à gauche vaut aussi $0=f(0)$.', 'The left limit is also $0=f(0)$.', 'النهاية على اليسار أيضا $0=f(0)$.'), 'one-side-enough')
          ], answer: 0,
          explanation: L(R`À gauche : $\sqrt[3]{1-x}+x-1\to1+0-1=0$. À droite : $\arctan(\sqrt[3]{x}+\tan x)\to\arctan0=0=f(0)$ (continuité d’$\arctan$).`, R`Left: $\sqrt[3]{1-x}+x-1\to1+0-1=0$. Right: $\arctan(\sqrt[3]{x}+\tan x)\to\arctan0=0=f(0)$ (continuity of $\arctan$).`, R`على اليسار: $\sqrt[3]{1-x}+x-1\to1+0-1=0$. على اليمين: $\arctan(\sqrt[3]{x}+\tan x)\to\arctan0=0=f(0)$ (اتصال $\arctan$).`) },
        { id: 'ch3-q2', concept: 'k13', difficulty: 3, skill: L('Taux en 0 à gauche', 'Rate at 0 on the left', 'معدل التغير في 0 على اليسار'),
          stem: same(R`$\lim\limits_{x\to0^-}\dfrac{f(x)}{x}=\ ?$`),
          options: [
            ok(same(R`$\frac23$`)),
            no(same(R`$-\frac13$`), L(R`C’est la limite de $\frac{\sqrt[3]{1-x}-1}{x}$ ; il reste le terme $\frac{x}{x}=1$.`, R`That’s the limit of $\frac{\sqrt[3]{1-x}-1}{x}$; the term $\frac{x}{x}=1$ remains.`, R`هذه نهاية $\frac{\sqrt[3]{1-x}-1}{x}$؛ يبقى الحد $\frac{x}{x}=1$.`), 'algebra'),
            no(same(R`$\frac43$`), L(R`Signe : $\frac{(1-x)-1}{x}=-1$, donc $-\frac13$, pas $+\frac13$.`, R`Sign: $\frac{(1-x)-1}{x}=-1$, so $-\frac13$, not $+\frac13$.`, R`الإشارة: $\frac{(1-x)-1}{x}=-1$، إذن $-\frac13$ وليس $+\frac13$.`), 'algebra'),
            no(same('$1$'), L(R`$\sqrt[3]{1-x}-1$ n’est pas négligeable devant $x$.`, R`$\sqrt[3]{1-x}-1$ isn’t negligible next to $x$.`, R`$\sqrt[3]{1-x}-1$ ليس مهملا أمام $x$.`), 'power-rules')
          ], answer: 0,
          explanation: L(R`Avec $A=\sqrt[3]{1-x}$ : $\frac{A-1}{x}=\frac{(1-x)-1}{x(A^2+A+1)}=\frac{-1}{A^2+A+1}\to-\frac13$. Donc $\frac{f(x)}{x}=\frac{A-1}{x}+1\to\frac23$.`, R`With $A=\sqrt[3]{1-x}$: $\frac{A-1}{x}=\frac{(1-x)-1}{x(A^2+A+1)}=\frac{-1}{A^2+A+1}\to-\frac13$. So $\frac{f(x)}{x}=\frac{A-1}{x}+1\to\frac23$.`, R`مع $A=\sqrt[3]{1-x}$: $\frac{A-1}{x}=\frac{(1-x)-1}{x(A^2+A+1)}=\frac{-1}{A^2+A+1}\to-\frac13$. إذن $\frac{f(x)}{x}=\frac{A-1}{x}+1\to\frac23$.`) },
        { id: 'ch3-q3', concept: 'k12', difficulty: 3, skill: L('Taux en 0 à droite', 'Rate at 0 on the right', 'معدل التغير في 0 على اليمين'),
          stem: same(R`$\lim\limits_{x\to0^+}\dfrac{f(x)}{x}=\ ?$`),
          options: [
            ok(same(R`$+\infty$`)),
            no(same('$1$'), L(R`$\frac{\arctan u}{u}\to1$, mais $\frac{u}{x}=x^{-\frac23}+\frac{\tan x}{x}\to+\infty$.`, R`$\frac{\arctan u}{u}\to1$, but $\frac{u}{x}=x^{-\frac23}+\frac{\tan x}{x}\to+\infty$.`, R`$\frac{\arctan u}{u}\to1$، لكن $\frac{u}{x}=x^{-\frac23}+\frac{\tan x}{x}\to+\infty$.`), 'trig-limit'),
            no(same('$2$'), L(R`$\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}$ ne tend pas vers $1$.`, R`$\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}$ doesn’t tend to $1$.`, R`$\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}$ لا يؤول إلى $1$.`), 'power-rules'),
            no(same(R`$\frac{\pi}{2}$`), L(R`$\frac{\pi}{2}$ est la limite d’$\arctan$ en $+\infty$ ; ici l’argument tend vers $0$.`, R`$\frac{\pi}{2}$ is the limit of $\arctan$ at $+\infty$; here the argument tends to $0$.`, R`$\frac{\pi}{2}$ نهاية $\arctan$ في $+\infty$؛ هنا المتغير يؤول إلى $0$.`), 'arctan-range')
          ], answer: 0,
          explanation: L(R`Avec $u=\sqrt[3]{x}+\tan x\to0^+$ : $\frac{f(x)}{x}=\frac{\arctan u}{u}\cdot\left(\frac{1}{\sqrt[3]{x^2}}+\frac{\tan x}{x}\right)$, produit d’un facteur $\to1$ et d’un facteur $\to+\infty$.`, R`With $u=\sqrt[3]{x}+\tan x\to0^+$: $\frac{f(x)}{x}=\frac{\arctan u}{u}\cdot\left(\frac{1}{\sqrt[3]{x^2}}+\frac{\tan x}{x}\right)$, a factor $\to1$ times a factor $\to+\infty$.`, R`مع $u=\sqrt[3]{x}+\tan x\to0^+$: $\frac{f(x)}{x}=\frac{\arctan u}{u}\cdot\left(\frac{1}{\sqrt[3]{x^2}}+\frac{\tan x}{x}\right)$، جداء عامل $\to1$ وعامل $\to+\infty$.`) },
        { id: 'ch3-q4', concept: 'k13', difficulty: 2, skill: L(R`Branche en $-\infty$`, R`Behaviour at $-\infty$`, R`السلوك في $-\infty$`),
          stem: same(R`$\lim\limits_{x\to-\infty}\dfrac{f(x)}{x}=\ ?$`),
          options: [
            ok(same('$1$')),
            no(same('$0$'), L(R`Le terme $x$ domine : $\frac{x}{x}=1$.`, R`The term $x$ dominates: $\frac{x}{x}=1$.`, R`الحد $x$ هو المهيمن: $\frac{x}{x}=1$.`), 'limit-ops'),
            no(same('$-1$'), L(R`$\frac{\sqrt[3]{1-x}}{x}\to0$ et $\frac{x-1}{x}\to1$.`, R`$\frac{\sqrt[3]{1-x}}{x}\to0$ and $\frac{x-1}{x}\to1$.`, R`$\frac{\sqrt[3]{1-x}}{x}\to0$ و$\frac{x-1}{x}\to1$.`), 'algebra'),
            no(same(R`$-\infty$`), L(R`C’est la limite de $f(x)$, pas de $\frac{f(x)}{x}$.`, R`That’s the limit of $f(x)$, not of $\frac{f(x)}{x}$.`, R`هذه نهاية $f(x)$ وليست نهاية $\frac{f(x)}{x}$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{\sqrt[3]{1-x}}{x}=-\frac{\sqrt[3]{1-x}}{1-x}\cdot\frac{1-x}{-x}$ ; or $\frac{\sqrt[3]{t}}{t}=\frac{1}{\sqrt[3]{t^2}}\to0$ quand $t=1-x\to+\infty$. Donc $\frac{f(x)}{x}\to0+1=1$.`, R`$\frac{\sqrt[3]{1-x}}{x}=-\frac{\sqrt[3]{1-x}}{1-x}\cdot\frac{1-x}{-x}$; and $\frac{\sqrt[3]{t}}{t}=\frac{1}{\sqrt[3]{t^2}}\to0$ as $t=1-x\to+\infty$. So $\frac{f(x)}{x}\to0+1=1$.`, R`$\frac{\sqrt[3]{1-x}}{x}=-\frac{\sqrt[3]{1-x}}{1-x}\cdot\frac{1-x}{-x}$؛ و$\frac{\sqrt[3]{t}}{t}=\frac{1}{\sqrt[3]{t^2}}\to0$ عندما $t=1-x\to+\infty$. إذن $\frac{f(x)}{x}\to0+1=1$.`) },
        { id: 'ch3-q5', concept: 'k11', difficulty: 3, skill: L('Bijection', 'Bijection', 'التقابل'),
          stem: L(R`Quelle affirmation sur $g$ est vraie ?`, R`Which statement about $g$ is true?`, R`أي عبارة عن $g$ صحيحة؟`),
          options: [
            ok(L(R`$g$ est une bijection de $I$ sur $I$.`, R`$g$ is a bijection from $I$ onto $I$.`, R`$g$ تقابل من $I$ نحو $I$.`)),
            no(L(R`$g$ est une bijection de $I$ sur $\left[0;\frac{\pi}{2}\right]$.`, R`$g$ is a bijection from $I$ onto $\left[0;\frac{\pi}{2}\right]$.`, R`$g$ تقابل من $I$ نحو $\left[0;\frac{\pi}{2}\right]$.`), L(R`$\frac{\pi}{2}$ est une limite d’$\arctan$, jamais atteinte.`, R`$\frac{\pi}{2}$ is a limit of $\arctan$, never reached.`, R`$\frac{\pi}{2}$ نهاية لـ $\arctan$ لا تبلغ أبدا.`), 'image-nature'),
            no(L(R`$g$ est une bijection de $I$ sur $\mathbb{R}^+$.`, R`$g$ is a bijection from $I$ onto $\mathbb{R}^+$.`, R`$g$ تقابل من $I$ نحو $\mathbb{R}^+$.`), L(R`Les valeurs d’$\arctan$ sont dans $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`The values of $\arctan$ lie in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`قيم $\arctan$ توجد في $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`), 'arctan-range'),
            no(L(R`$g$ n’est pas une bijection : $\tan$ n’est pas définie en $\frac{\pi}{2}$.`, R`$g$ isn’t a bijection: $\tan$ is undefined at $\frac{\pi}{2}$.`, R`$g$ ليست تقابلا: $\tan$ غير معرف في $\frac{\pi}{2}$.`), L(R`$\frac{\pi}{2}\notin I$ : $g$ est continue sur tout $I$.`, R`$\frac{\pi}{2}\notin I$: $g$ is continuous on the whole of $I$.`, R`$\frac{\pi}{2}\notin I$: $g$ متصلة على $I$ كله.`), 'bijection-monotone')
          ], answer: 0,
          explanation: L(R`$u=\sqrt[3]{x}+\tan x$ est continue et strictement croissante sur $I$, de $0$ à $+\infty$ ; $\arctan$ aussi. Donc $g$ est continue, strictement croissante, $g(0)=0$ et $\lim\limits_{\frac{\pi}{2}^-}g=\frac{\pi}{2}$ : $g(I)=\left[0;\frac{\pi}{2}\right[=I$.`, R`$u=\sqrt[3]{x}+\tan x$ is continuous and strictly increasing on $I$, from $0$ to $+\infty$; so is $\arctan$. Hence $g$ is continuous, strictly increasing, $g(0)=0$ and $\lim\limits_{\frac{\pi}{2}^-}g=\frac{\pi}{2}$: $g(I)=\left[0;\frac{\pi}{2}\right[=I$.`, R`$u=\sqrt[3]{x}+\tan x$ متصلة وتزايدية قطعا على $I$ من $0$ إلى $+\infty$؛ وكذلك $\arctan$. إذن $g$ متصلة وتزايدية قطعا، $g(0)=0$ و$\lim\limits_{\frac{\pi}{2}^-}g=\frac{\pi}{2}$: $g(I)=\left[0;\frac{\pi}{2}\right[=I$.`) },
        { id: 'ch3-q6', concept: 'k12', difficulty: 3, skill: L(R`Résoudre $g^{-1}(x)=x$`, R`Solving $g^{-1}(x)=x$`, R`حل $g^{-1}(x)=x$`),
          stem: L(R`Ensemble des solutions de $g^{-1}(x)=x$ dans $I$ :`, R`Solution set of $g^{-1}(x)=x$ in $I$:`, R`مجموعة حلول $g^{-1}(x)=x$ في $I$:`),
          options: [
            ok(same(R`$\{0\}$`)),
            no(same(R`$\varnothing$`), L(R`$g(0)=0$, donc $g^{-1}(0)=0$.`, R`$g(0)=0$, so $g^{-1}(0)=0$.`, R`$g(0)=0$، إذن $g^{-1}(0)=0$.`), 'proof-logic'),
            no(same('$I$'), L(R`$g(x)=x$ exige $\sqrt[3]{x}=0$.`, R`$g(x)=x$ requires $\sqrt[3]{x}=0$.`, R`$g(x)=x$ تتطلب $\sqrt[3]{x}=0$.`), 'arctan-range'),
            no(same(R`$\left\{\frac{\pi}{4}\right\}$`), L(R`$g\!\left(\frac{\pi}{4}\right)=\arctan\left(\sqrt[3]{\frac{\pi}{4}}+1\right)>\frac{\pi}{4}$.`, R`$g\!\left(\frac{\pi}{4}\right)=\arctan\left(\sqrt[3]{\frac{\pi}{4}}+1\right)>\frac{\pi}{4}$.`, R`$g\!\left(\frac{\pi}{4}\right)=\arctan\left(\sqrt[3]{\frac{\pi}{4}}+1\right)>\frac{\pi}{4}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Pour $x\in I$ : $g^{-1}(x)=x\iff g(x)=x\iff\sqrt[3]{x}+\tan x=\tan x$ (car $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$) $\iff x=0$.`, R`For $x\in I$: $g^{-1}(x)=x\iff g(x)=x\iff\sqrt[3]{x}+\tan x=\tan x$ (since $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$) $\iff x=0$.`, R`من أجل $x\in I$: $g^{-1}(x)=x\iff g(x)=x\iff\sqrt[3]{x}+\tan x=\tan x$ (لأن $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$) $\iff x=0$.`) },
        { id: 'ch3-q7', concept: 'k11', difficulty: 3, skill: L(R`Comparer $g^{-1}(x)$ et $x$`, R`Comparing $g^{-1}(x)$ and $x$`, R`مقارنة $g^{-1}(x)$ و$x$`),
          stem: L(R`Pour prouver $g^{-1}(x)\le x$ sur $I$, quel raisonnement est correct ?`, R`To prove $g^{-1}(x)\le x$ on $I$, which reasoning is correct?`, R`للبرهان على $g^{-1}(x)\le x$ على $I$، أي استدلال صحيح؟`),
          options: [
            ok(L(R`$g(t)\ge t$ pour tout $t\in I$ ; on l’applique à $t=g^{-1}(x)$.`, R`$g(t)\ge t$ for every $t\in I$; apply it to $t=g^{-1}(x)$.`, R`$g(t)\ge t$ لكل $t\in I$؛ نطبقها على $t=g^{-1}(x)$.`)),
            no(L(R`$g^{-1}$ est décroissante, donc $g^{-1}(x)\le g^{-1}(0)$…`, R`$g^{-1}$ is decreasing, so $g^{-1}(x)\le g^{-1}(0)$…`, R`$g^{-1}$ تناقصية، إذن $g^{-1}(x)\le g^{-1}(0)$…`), L(R`$g^{-1}$ a le même sens que $g$ : elle est croissante.`, R`$g^{-1}$ goes the same way as $g$: it is increasing.`, R`$g^{-1}$ لها نفس منحى $g$: إنها تزايدية.`), 'inverse-monotonicity'),
            no(L(R`$\mathcal{C}_{g^{-1}}$ est symétrique de $\mathcal{C}_g$ par rapport à l’axe des abscisses.`, R`$\mathcal{C}_{g^{-1}}$ is the reflection of $\mathcal{C}_g$ in the $x$-axis.`, R`$\mathcal{C}_{g^{-1}}$ مماثل $\mathcal{C}_g$ بالنسبة لمحور الأفاصيل.`), L(R`La symétrie est par rapport à $y=x$ ; et un dessin ne prouve rien.`, R`The reflection is in $y=x$; and a drawing proves nothing.`, R`التماثل بالنسبة لـ $y=x$؛ والرسم لا يبرهن على شيء.`), 'inverse-symmetry'),
            no(L(R`$g(t)\le t$ pour tout $t\in I$, donc $g^{-1}(x)\le x$.`, R`$g(t)\le t$ for every $t\in I$, so $g^{-1}(x)\le x$.`, R`$g(t)\le t$ لكل $t\in I$، إذن $g^{-1}(x)\le x$.`), L(R`L’inégalité est dans l’autre sens : $\sqrt[3]{t}\ge0$ donne $g(t)\ge t$.`, R`The inequality goes the other way: $\sqrt[3]{t}\ge0$ gives $g(t)\ge t$.`, R`المتفاوتة في الاتجاه المعاكس: $\sqrt[3]{t}\ge0$ تعطي $g(t)\ge t$.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`$\sqrt[3]{t}+\tan t\ge\tan t$ et $\arctan$ croissante : $g(t)\ge\arctan(\tan t)=t$. Avec $t=g^{-1}(x)\in I$ : $x=g(t)\ge t=g^{-1}(x)$.`, R`$\sqrt[3]{t}+\tan t\ge\tan t$ and $\arctan$ is increasing: $g(t)\ge\arctan(\tan t)=t$. With $t=g^{-1}(x)\in I$: $x=g(t)\ge t=g^{-1}(x)$.`, R`$\sqrt[3]{t}+\tan t\ge\tan t$ و$\arctan$ تزايدية: $g(t)\ge\arctan(\tan t)=t$. مع $t=g^{-1}(x)\in I$: $x=g(t)\ge t=g^{-1}(x)$.`) }
      ] }
  ];

  /* ───────── Flashcards ───────── */
  const card = (id, concept, kind, front, back) => ({ id, concept, kind, front, back });
  S.flashcards = [
    card('f-k1-1', 'k1', 'definition', L('Définition $\\varepsilon$–$\\alpha$ de $\\lim\\limits_{x\\to x_0}f(x)=l$', 'The $\\varepsilon$–$\\alpha$ definition of $\\lim\\limits_{x\\to x_0}f(x)=l$', 'تعريف $\\lim\\limits_{x\\to x_0}f(x)=l$ بـ $\\varepsilon$ و$\\alpha$'),
      same(R`$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$`)),
    card('f-k1-2', 'k1', 'mistake', L(R`Peut-on choisir $\alpha=\frac{\varepsilon}{|x+3|}$ ?`, R`Can we choose $\alpha=\frac{\varepsilon}{|x+3|}$?`, R`هل يمكن اختيار $\alpha=\frac{\varepsilon}{|x+3|}$؟`),
      L(R`Non : $\alpha$ dépend de $\varepsilon$, jamais de $x$. On majore d’abord le facteur gênant sur un intervalle fixe ($|x-3|<1\Rightarrow|x+3|<7$).`, R`No: $\alpha$ depends on $\varepsilon$, never on $x$. First bound the awkward factor on a fixed interval ($|x-3|<1\Rightarrow|x+3|<7$).`, R`لا: $\alpha$ يتعلق بـ $\varepsilon$ وأبدا بـ $x$. نكبر أولا العامل المزعج على مجال ثابت ($|x-3|<1\Rightarrow|x+3|<7$).`)),
    card('f-k1-3', 'k1', 'property', L('Unicité de la limite', 'Uniqueness of the limit', 'وحدانية النهاية'),
      L(R`Une limite en $x_0$, si elle existe, est unique (preuve : $\varepsilon=\frac{|l-l'|}{2}$). Elle ne dépend pas de $f(x_0)$.`, R`A limit at $x_0$, if it exists, is unique (proof: $\varepsilon=\frac{|l-l'|}{2}$). It doesn’t depend on $f(x_0)$.`, R`النهاية في $x_0$، إذا وجدت، وحيدة (البرهان: $\varepsilon=\frac{|l-l'|}{2}$). ولا تتعلق بـ $f(x_0)$.`)),
    card('f-k2-1', 'k2', 'property', L('Trois limites trigonométriques en $0$', 'Three trigonometric limits at $0$', 'ثلاث نهايات مثلثية في $0$'),
      same(R`$\frac{\sin x}{x}\to1,\quad\frac{\tan x}{x}\to1,\quad\frac{1-\cos x}{x^2}\to\frac12$`)),
    card('f-k2-2', 'k2', 'pattern', L(R`$\lim\limits_{x\to0}\frac{\sin(ax)}{x}$ et $\lim\limits_{x\to0}\frac{1-\cos(ax)}{x^2}$ ($a\neq0$)`, R`$\lim\limits_{x\to0}\frac{\sin(ax)}{x}$ and $\lim\limits_{x\to0}\frac{1-\cos(ax)}{x^2}$ ($a\neq0$)`, R`$\lim\limits_{x\to0}\frac{\sin(ax)}{x}$ و$\lim\limits_{x\to0}\frac{1-\cos(ax)}{x^2}$ ($a\neq0$)`),
      L(R`$a$ et $\frac{a^2}{2}$ : on fait apparaître $ax$ au dénominateur.`, R`$a$ and $\frac{a^2}{2}$: make $ax$ appear in the denominator.`, R`$a$ و$\frac{a^2}{2}$: نظهر $ax$ في المقام.`)),
    card('f-k2-3', 'k2', 'condition', L(R`Quand peut-on écrire $\lim\frac fg=\frac{l}{l'}$ ?`, R`When can we write $\lim\frac fg=\frac{l}{l'}$?`, R`متى يمكن كتابة $\lim\frac fg=\frac{l}{l'}$؟`),
      L(R`Si $f\to l$, $g\to l'$ et $l'\neq0$. Si $l'=0$, aucune règle : forme à étudier (le PDF écrit $\frac{1}{l'}$ par erreur).`, R`If $f\to l$, $g\to l'$ and $l'\neq0$. If $l'=0$, no rule applies: study the form (the PDF wrongly writes $\frac{1}{l'}$).`, R`إذا كان $f\to l$ و$g\to l'$ و$l'\neq0$. إذا كان $l'=0$ فلا قاعدة: ندرس الشكل (الملف يكتب $\frac{1}{l'}$ خطأ).`)),
    card('f-k3-1', 'k3', 'definition', L('Continuité en un point', 'Continuity at a point', 'الاتصال في نقطة'),
      L(R`$f$ définie sur un intervalle ouvert contenant $x_0$, et $\lim\limits_{x\to x_0}f(x)=f(x_0)$.`, R`$f$ defined on an open interval containing $x_0$, and $\lim\limits_{x\to x_0}f(x)=f(x_0)$.`, R`$f$ معرفة على مجال مفتوح يحتوي على $x_0$، و$\lim\limits_{x\to x_0}f(x)=f(x_0)$.`)),
    card('f-k3-2', 'k3', 'mistake', L(R`« $f(x_0)$ existe, donc $f$ est continue en $x_0$ »`, R`“$f(x_0)$ exists, so $f$ is continuous at $x_0$”`, R`«$f(x_0)$ موجودة، إذن $f$ متصلة في $x_0$»`),
      L(R`Faux : il faut aussi la limite, égale à $f(x_0)$. Ex. $\frac{\sin x}{x}$ avec $f(0)=0$.`, R`False: the limit must also exist and equal $f(x_0)$. E.g. $\frac{\sin x}{x}$ with $f(0)=0$.`, R`خطأ: يجب أيضا أن توجد النهاية وأن تساوي $f(x_0)$. مثال: $\frac{\sin x}{x}$ مع $f(0)=0$.`)),
    card('f-k3-3', 'k3', 'property', L('Continue + discontinue', 'Continuous + discontinuous', 'متصلة + غير متصلة'),
      L(R`La somme est discontinue ; le produit : on ne peut pas conclure en général ($f=0$ ou $f=1$).`, R`The sum is discontinuous; the product: no general conclusion ($f=0$ or $f=1$).`, R`المجموع غير متصل؛ والجداء: لا يمكن الاستنتاج عموما ($f=0$ أو $f=1$).`)),
    card('f-k4-1', 'k4', 'theorem', L('Continuité et côtés', 'Continuity and sides', 'الاتصال والجهتان'),
      same(R`$f$ continue en $x_0\iff\lim\limits_{x_0^-}f=\lim\limits_{x_0^+}f=f(x_0)$`)),
    card('f-k4-2', 'k4', 'pattern', L(R`La partie entière $E$ en un entier $n$`, R`The floor function $E$ at an integer $n$`, R`دالة الجزء الصحيح $E$ في عدد صحيح $n$`),
      L(R`Continue à droite ($E=n$ sur $[n,n+1[$), pas à gauche ($\lim\limits_{n^-}E=n-1$).`, R`Right-continuous ($E=n$ on $[n,n+1[$), not left ($\lim\limits_{n^-}E=n-1$).`, R`متصلة على اليمين ($E=n$ على $[n,n+1[$) وليس على اليسار ($\lim\limits_{n^-}E=n-1$).`)),
    card('f-k4-3', 'k4', 'mistake', L('Fonction par morceaux : quelle formule pour $f(x_0)$ ?', 'Piecewise function: which formula for $f(x_0)$?', 'دالة معرفة بأجزاء: أي صيغة لـ $f(x_0)$؟'),
      L(R`Celle qui contient $x_0$ ($\le$ ou $\ge$). Puis chaque limite avec la formule de son côté.`, R`The one that contains $x_0$ ($\le$ or $\ge$). Then each limit with the formula on its side.`, R`الصيغة التي تحتوي على $x_0$ ($\le$ أو $\ge$). ثم كل نهاية بصيغة جهتها.`)),
    card('f-k5-1', 'k5', 'definition', L('Prolongement par continuité', 'Extension by continuity', 'التمديد بالاتصال'),
      L(R`$x_0\notin D_f$ et $\lim\limits_{x_0}f=l\in\mathbb{R}$ : $g=f$ sur $D_f$, $g(x_0)=l$ ; $g$ est continue en $x_0$.`, R`$x_0\notin D_f$ and $\lim\limits_{x_0}f=l\in\mathbb{R}$: $g=f$ on $D_f$, $g(x_0)=l$; $g$ is continuous at $x_0$.`, R`$x_0\notin D_f$ و$\lim\limits_{x_0}f=l\in\mathbb{R}$: $g=f$ على $D_f$ و$g(x_0)=l$؛ $g$ متصلة في $x_0$.`)),
    card('f-k5-2', 'k5', 'condition', L('Quand le prolongement est-il impossible ?', 'When is extension impossible?', 'متى يكون التمديد مستحيلا؟'),
      L(R`Limite infinie, ou limites à droite et à gauche différentes (ex. $\frac{|x|}{x}$ en $0$).`, R`Infinite limit, or different right and left limits (e.g. $\frac{|x|}{x}$ at $0$).`, R`نهاية لانهائية، أو نهايتان مختلفتان على اليمين وعلى اليسار (مثال $\frac{|x|}{x}$ في $0$).`)),
    card('f-k5-3', 'k5', 'pattern', L(R`$(x-1)\sin\frac{1}{x-1}$ en $1$`, R`$(x-1)\sin\frac{1}{x-1}$ at $1$`, R`$(x-1)\sin\frac{1}{x-1}$ في $1$`),
      L(R`Facteur $\to0$ × fonction bornée : $|f(x)|\le|x-1|$, limite $0$, prolongeable par $0$.`, R`Factor $\to0$ × bounded function: $|f(x)|\le|x-1|$, limit $0$, extendable by $0$.`, R`عامل $\to0$ × دالة محدودة: $|f(x)|\le|x-1|$، النهاية $0$، قابلة للتمديد بـ $0$.`)),
    card('f-k6-1', 'k6', 'definition', L(R`Continuité sur $[a,b]$`, R`Continuity on $[a,b]$`, R`الاتصال على $[a,b]$`),
      L(R`Continue sur $]a,b[$, à droite en $a$, à gauche en $b$.`, R`Continuous on $]a,b[$, right-continuous at $a$, left-continuous at $b$.`, R`متصلة على $]a,b[$، على اليمين في $a$، على اليسار في $b$.`)),
    card('f-k6-2', 'k6', 'condition', L(R`Conditions pour $\frac fg$ et $\sqrt f$ continues sur $I$`, R`Conditions for $\frac fg$ and $\sqrt f$ continuous on $I$`, R`شروط اتصال $\frac fg$ و$\sqrt f$ على $I$`),
      L(R`$f,g$ continues ; $g$ ne s’annule pas sur $I$ ; $f\ge0$ sur $I$.`, R`$f,g$ continuous; $g$ never vanishes on $I$; $f\ge0$ on $I$.`, R`$f,g$ متصلتان؛ $g$ لا تنعدم على $I$؛ $f\ge0$ على $I$.`)),
    card('f-k6-3', 'k6', 'mistake', L(R`« $|f|$ continue $\Rightarrow f$ continue »`, R`“$|f|$ continuous $\Rightarrow f$ continuous”`, R`«$|f|$ متصلة $\Leftarrow f$ متصلة»`),
      L(R`Faux : $f=1$ sur $\mathbb{R}^+$, $-1$ sur $\mathbb{R}^{*-}$ ; $|f|=1$ continue, $f$ non.`, R`False: $f=1$ on $\mathbb{R}^+$, $-1$ on $\mathbb{R}^{*-}$; $|f|=1$ continuous, $f$ isn’t.`, R`خطأ: $f=1$ على $\mathbb{R}^+$ و$-1$ على $\mathbb{R}^{*-}$؛ $|f|=1$ متصلة و$f$ ليست كذلك.`)),
    card('f-k7-1', 'k7', 'theorem', L('Continuité d’une composée', 'Continuity of a composition', 'اتصال مركب'),
      L(R`$f$ continue en $x_0$, $g$ continue en $f(x_0)$ $\Rightarrow$ $g\circ f$ continue en $x_0$. Sur des intervalles : il faut $f(I)\subset J$.`, R`$f$ continuous at $x_0$, $g$ continuous at $f(x_0)$ $\Rightarrow$ $g\circ f$ continuous at $x_0$. On intervals: $f(I)\subset J$ is needed.`, R`$f$ متصلة في $x_0$ و$g$ متصلة في $f(x_0)$ $\Leftarrow$ $g\circ f$ متصلة في $x_0$. على المجالات: يلزم $f(I)\subset J$.`)),
    card('f-k7-2', 'k7', 'theorem', L('Limite d’une composée', 'Limit of a composition', 'نهاية مركب'),
      L(R`$\lim\limits_{x_0}f=l$ et $g$ continue en $l$ $\Rightarrow\lim\limits_{x_0}g\circ f=g(l)$ (aussi en $x_0^\pm$, $\pm\infty$).`, R`$\lim\limits_{x_0}f=l$ and $g$ continuous at $l$ $\Rightarrow\lim\limits_{x_0}g\circ f=g(l)$ (also at $x_0^\pm$, $\pm\infty$).`, R`$\lim\limits_{x_0}f=l$ و$g$ متصلة في $l$ $\Leftarrow\lim\limits_{x_0}g\circ f=g(l)$ (أيضا في $x_0^\pm$ و$\pm\infty$).`)),
    card('f-k7-3', 'k7', 'mistake', L(R`$\lim\limits_{x\to0}E(1-x^2)=E(1)=1$ ?`, R`$\lim\limits_{x\to0}E(1-x^2)=E(1)=1$?`, R`$\lim\limits_{x\to0}E(1-x^2)=E(1)=1$؟`),
      L(R`Faux : $E$ n’est pas continue en $1$ ; $1-x^2<1$ donne $E=0$, limite $0$.`, R`False: $E$ isn’t continuous at $1$; $1-x^2<1$ gives $E=0$, limit $0$.`, R`خطأ: $E$ غير متصلة في $1$؛ $1-x^2<1$ تعطي $E=0$، النهاية $0$.`)),
    card('f-k8-1', 'k8', 'theorem', L('Image d’un segment', 'Image of a segment', 'صورة قطعة'),
      L(R`$f$ continue sur $[a,b]$ $\Rightarrow f([a,b])=[m,M]$ (min et max atteints).`, R`$f$ continuous on $[a,b]$ $\Rightarrow f([a,b])=[m,M]$ (min and max attained).`, R`$f$ متصلة على $[a,b]$ $\Leftarrow f([a,b])=[m,M]$ (الدنيا والقصوى تبلغان).`)),
    card('f-k8-2', 'k8', 'condition', L('La continuité est-elle nécessaire pour que $f(I)$ soit un intervalle ?', 'Is continuity necessary for $f(I)$ to be an interval?', 'هل الاتصال لازم لكي تكون $f(I)$ مجالا؟'),
      L(R`Non, seulement suffisante : $2x$ sur $[-1;1]$, $x-1$ sur $]1;2]$ a pour image $[-2;2]$.`, R`No, only sufficient: $2x$ on $[-1;1]$, $x-1$ on $]1;2]$ has image $[-2;2]$.`, R`لا، كاف فقط: $2x$ على $[-1;1]$ و$x-1$ على $]1;2]$ صورتها $[-2;2]$.`)),
    card('f-k8-3', 'k8', 'mistake', L(R`« $f([a,b])=[f(a),f(b)]$ »`, R`“$f([a,b])=[f(a),f(b)]$”`, R`«$f([a,b])=[f(a),f(b)]$»`),
      L(R`Seulement si $f$ est continue et croissante. Sinon chercher min et max ($x^2+2$ sur $[-1;3]$ : $[2;11]$).`, R`Only if $f$ is continuous and increasing. Otherwise find min and max ($x^2+2$ on $[-1;3]$: $[2;11]$).`, R`فقط إذا كانت $f$ متصلة وتزايدية. وإلا نبحث عن الدنيا والقصوى ($x^2+2$ على $[-1;3]$: $[2;11]$).`)),
    card('f-k9-1', 'k9', 'property', L(R`$f$ continue strictement décroissante : $f(]a,b])$`, R`$f$ continuous strictly decreasing: $f(]a,b])$`, R`$f$ متصلة تناقصية قطعا: $f(]a,b])$`),
      same(R`$\left[f(b)\,;\,\lim\limits_{a^+}f\right[$`)),
    card('f-k9-2', 'k9', 'pattern', L('Borne fermée / borne ouverte', 'Closed end / open end', 'طرف مغلق / طرف مفتوح'),
      L(R`Borne fermée de $I$ $\to$ valeur atteinte (crochet fermé) ; borne ouverte $\to$ limite (crochet ouvert).`, R`Closed end of $I$ $\to$ attained value (closed bracket); open end $\to$ limit (open bracket).`, R`طرف مغلق في $I$ $\to$ قيمة تبلغ (معقوف مغلق)؛ طرف مفتوح $\to$ نهاية (معقوف مفتوح).`)),
    card('f-k9-3', 'k9', 'mistake', L('Fonction non monotone sur $I$', 'Function not monotone on $I$', 'دالة غير رتيبة على $I$'),
      L(R`On découpe $I$ à l’extremum et on réunit les images (ex. $(x-1)^2+2$ sur $[0;3]$ : $[2;6]$).`, R`Split $I$ at the extremum and take the union of the images (e.g. $(x-1)^2+2$ on $[0;3]$: $[2;6]$).`, R`نقسم $I$ عند القيمة القصوى أو الدنيا ونجمع الصور (مثال $(x-1)^2+2$ على $[0;3]$: $[2;6]$).`)),
    card('f-k10-1', 'k10', 'theorem', L('Théorème des valeurs intermédiaires', 'Intermediate value theorem', 'مبرهنة القيم الوسيطية'),
      L(R`$f$ continue sur $[a,b]$, $k$ entre $f(a)$ et $f(b)$ $\Rightarrow\exists c\in[a,b]$, $f(c)=k$.`, R`$f$ continuous on $[a,b]$, $k$ between $f(a)$ and $f(b)$ $\Rightarrow\exists c\in[a,b]$, $f(c)=k$.`, R`$f$ متصلة على $[a,b]$ و$k$ محصور بين $f(a)$ و$f(b)$ $\Leftarrow\exists c\in[a,b]$، $f(c)=k$.`)),
    card('f-k10-2', 'k10', 'condition', L('Existence vs unicité d’une racine', 'Existence vs uniqueness of a root', 'وجود الجذر ووحدانيته'),
      L(R`Existence : continuité + $f(a)f(b)<0$. Unicité : en plus, stricte monotonie.`, R`Existence: continuity + $f(a)f(b)<0$. Uniqueness: strict monotonicity as well.`, R`الوجود: الاتصال + $f(a)f(b)<0$. الوحدانية: إضافة الرتابة القطعية.`)),
    card('f-k10-3', 'k10', 'pattern', L('Dichotomie : amplitude après $n$ étapes', 'Bisection: width after $n$ steps', 'التفرع الثنائي: السعة بعد $n$ مرحلة'),
      same(R`$\dfrac{b-a}{2^n}$`)),
    card('f-k11-1', 'k11', 'theorem', L('Théorème de la bijection', 'Bijection theorem', 'مبرهنة التقابل'),
      L(R`$f$ continue et strictement monotone sur $I$ $\Rightarrow$ bijection de $I$ sur $J=f(I)$ ; $f^{-1}$ continue, même sens de variation.`, R`$f$ continuous and strictly monotone on $I$ $\Rightarrow$ bijection from $I$ onto $J=f(I)$; $f^{-1}$ continuous, same monotonicity.`, R`$f$ متصلة ورتيبة قطعا على $I$ $\Leftarrow$ تقابل من $I$ نحو $J=f(I)$؛ $f^{-1}$ متصلة ولها نفس منحى التغير.`)),
    card('f-k11-2', 'k11', 'property', L(R`Courbes de $f$ et $f^{-1}$`, R`Graphs of $f$ and $f^{-1}$`, R`منحنيا $f$ و$f^{-1}$`),
      L(R`Symétriques par rapport à la droite $y=x$ (repère orthonormé).`, R`Reflections of each other in the line $y=x$ (orthonormal frame).`, R`متماثلان بالنسبة للمستقيم $y=x$ (معلم متعامد ممنظم).`)),
    card('f-k11-3', 'k11', 'mistake', L(R`$f^{-1}=\frac1f$ ?`, R`$f^{-1}=\frac1f$?`, R`$f^{-1}=\frac1f$؟`),
      L(R`Non. $f^{-1}(y)=x\iff y=f(x)$, $x\in I$ ; on garde la racine qui est dans $I$.`, R`No. $f^{-1}(y)=x\iff y=f(x)$, $x\in I$; keep the root that lies in $I$.`, R`لا. $f^{-1}(y)=x\iff y=f(x)$ مع $x\in I$؛ نحتفظ بالجذر الذي ينتمي إلى $I$.`)),
    card('f-k12-1', 'k12', 'definition', L(R`$\arctan$`, R`$\arctan$`, R`$\arctan$`),
      L(R`Réciproque de $\tan$ sur $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ : $\arctan x=y\iff\tan y=x$, $y\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`Inverse of $\tan$ on $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$: $\arctan x=y\iff\tan y=x$, $y\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`عكسية $\tan$ على $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$: $\arctan x=y\iff\tan y=x$ مع $y\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`)),
    card('f-k12-2', 'k12', 'property', L(R`Valeurs et limites d’$\arctan$`, R`Values and limits of $\arctan$`, R`قيم ونهايات $\arctan$`),
      same(R`$\arctan1=\frac{\pi}{4},\ \arctan\sqrt3=\frac{\pi}{3},\ \arctan\frac{\sqrt3}{3}=\frac{\pi}{6};\ \lim\limits_{\pm\infty}=\pm\frac{\pi}{2};\ \frac{\arctan x}{x}\to1$`)),
    card('f-k12-3', 'k12', 'mistake', L(R`$\arctan(\tan x)=x$ pour tout $x$ ?`, R`$\arctan(\tan x)=x$ for every $x$?`, R`$\arctan(\tan x)=x$ لكل $x$؟`),
      L(R`Seulement sur $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. Ex. $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$.`, R`Only on $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. E.g. $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$.`, R`فقط على $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. مثال: $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$.`)),
    card('f-k13-1', 'k13', 'definition', L('Racine $n$-ième', 'n-th root', 'الجذر من الرتبة $n$'),
      L(R`Pour $x,y\ge0$ : $\sqrt[n]{x}=y\iff y^n=x$ (réciproque de $x^n$ sur $\mathbb{R}^+$).`, R`For $x,y\ge0$: $\sqrt[n]{x}=y\iff y^n=x$ (inverse of $x^n$ on $\mathbb{R}^+$).`, R`من أجل $x,y\ge0$: $\sqrt[n]{x}=y\iff y^n=x$ (عكسية $x^n$ على $\mathbb{R}^+$).`)),
    card('f-k13-2', 'k13', 'pattern', L(R`Solutions de $x^n=a$`, R`Solutions of $x^n=a$`, R`حلول $x^n=a$`),
      L(R`$a>0$ : $\pm\sqrt[n]{a}$ ($n$ pair), $\sqrt[n]{a}$ ($n$ impair). $a<0$ : $\varnothing$ ($n$ pair), $-\sqrt[n]{-a}$ ($n$ impair).`, R`$a>0$: $\pm\sqrt[n]{a}$ ($n$ even), $\sqrt[n]{a}$ ($n$ odd). $a<0$: $\varnothing$ ($n$ even), $-\sqrt[n]{-a}$ ($n$ odd).`, R`$a>0$: $\pm\sqrt[n]{a}$ ($n$ زوجي)، $\sqrt[n]{a}$ ($n$ فردي). $a<0$: $\varnothing$ ($n$ زوجي)، $-\sqrt[n]{-a}$ ($n$ فردي).`)),
    card('f-k13-3', 'k13', 'property', L(R`Puissance rationnelle $a^{\frac pq}$`, R`Rational power $a^{\frac pq}$`, R`القوة الجذرية $a^{\frac pq}$`),
      L(R`Pour $a>0$ : $a^{\frac pq}=\sqrt[q]{a^p}$ ; mêmes règles que les puissances entières.`, R`For $a>0$: $a^{\frac pq}=\sqrt[q]{a^p}$; same rules as integer powers.`, R`من أجل $a>0$: $a^{\frac pq}=\sqrt[q]{a^p}$؛ نفس قواعد القوى الصحيحة.`)),
    card('f-k13-4', 'k13', 'pattern', L(R`Lever $\sqrt[3]{A}-\sqrt[3]{B}$`, R`Resolving $\sqrt[3]{A}-\sqrt[3]{B}$`, R`رفع عدم التحديد في $\sqrt[3]{A}-\sqrt[3]{B}$`),
      same(R`$\dfrac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}$`))
  ];

  /* ───────── Active recall ───────── */
  const rec = (id, concept, kind, q, a) => ({ id, concept, kind, q, a });
  S.recall = [
    rec('r-k1-1', 'k1', 'definition', L('Écris la définition de $\\lim\\limits_{x\\to x_0}f(x)=l$ avec des quantificateurs, puis explique de quoi $\\alpha$ a le droit de dépendre.', 'Write the definition of $\\lim\\limits_{x\\to x_0}f(x)=l$ with quantifiers, then explain what $\\alpha$ may depend on.', 'اكتب تعريف $\\lim\\limits_{x\\to x_0}f(x)=l$ بالمكممات، ثم بين بماذا يحق لـ $\\alpha$ أن يتعلق.'),
      L(R`$\forall\varepsilon>0\ \exists\alpha>0\ \forall x\in D_f,\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$. $\alpha$ dépend de $\varepsilon$ (et de $x_0$), jamais de $x$.`, R`$\forall\varepsilon>0\ \exists\alpha>0\ \forall x\in D_f,\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$. $\alpha$ depends on $\varepsilon$ (and $x_0$), never on $x$.`, R`$\forall\varepsilon>0\ \exists\alpha>0\ \forall x\in D_f,\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$. $\alpha$ يتعلق بـ $\varepsilon$ (و$x_0$)، وأبدا بـ $x$.`)),
    rec('r-k1-2', 'k1', 'reasoning', L(R`Prouve $\lim\limits_{x\to3}x^2=9$ : quel $\alpha$ et pourquoi ?`, R`Prove $\lim\limits_{x\to3}x^2=9$: which $\alpha$ and why?`, R`برهن أن $\lim\limits_{x\to3}x^2=9$: أي $\alpha$ ولماذا؟`),
      L(R`$|x^2-9|=|x-3||x+3|$ ; si $|x-3|<1$, $|x+3|<7$. Avec $\alpha=\min(1,\frac{\varepsilon}{7})$ : $|x^2-9|<\varepsilon$.`, R`$|x^2-9|=|x-3||x+3|$; if $|x-3|<1$, $|x+3|<7$. With $\alpha=\min(1,\frac{\varepsilon}{7})$: $|x^2-9|<\varepsilon$.`, R`$|x^2-9|=|x-3||x+3|$؛ إذا كان $|x-3|<1$ فإن $|x+3|<7$. مع $\alpha=\min(1,\frac{\varepsilon}{7})$: $|x^2-9|<\varepsilon$.`)),
    rec('r-k2-1', 'k2', 'relation', L(R`Calcule $\lim\limits_{x\to0}\frac{x\sin x}{\cos x-1}$ en citant les limites utilisées.`, R`Compute $\lim\limits_{x\to0}\frac{x\sin x}{\cos x-1}$, naming the limits you use.`, R`احسب $\lim\limits_{x\to0}\frac{x\sin x}{\cos x-1}$ مع ذكر النهايات المستعملة.`),
      L(R`$=-\frac{\sin x/x}{(1-\cos x)/x^2}\to-\frac{1}{1/2}=-2$ ($\frac{\sin x}{x}\to1$, $\frac{1-\cos x}{x^2}\to\frac12$).`, R`$=-\frac{\sin x/x}{(1-\cos x)/x^2}\to-\frac{1}{1/2}=-2$ ($\frac{\sin x}{x}\to1$, $\frac{1-\cos x}{x^2}\to\frac12$).`, R`$=-\frac{\sin x/x}{(1-\cos x)/x^2}\to-\frac{1}{1/2}=-2$ ($\frac{\sin x}{x}\to1$، $\frac{1-\cos x}{x^2}\to\frac12$).`)),
    rec('r-k2-2', 'k2', 'condition', L('Énonce la règle du quotient de limites avec sa condition, et dis ce qu’il faut faire si elle n’est pas remplie.', 'State the quotient rule for limits with its condition, and say what to do when it fails.', 'اذكر قاعدة نهاية خارج مع شرطها، وما يجب فعله إذا لم يتحقق.'),
      L(R`$\frac fg\to\frac{l}{l'}$ si $l'\neq0$. Sinon : factoriser, quantité conjuguée ou limite de référence.`, R`$\frac fg\to\frac{l}{l'}$ if $l'\neq0$. Otherwise: factor, conjugate, or a reference limit.`, R`$\frac fg\to\frac{l}{l'}$ إذا كان $l'\neq0$. وإلا: التعميل أو المرافق أو نهاية مرجعية.`)),
    rec('r-k3-1', 'k3', 'definition', L('Quelles sont les trois conditions à vérifier pour la continuité en $x_0$ ?', 'What are the three conditions to check for continuity at $x_0$?', 'ما هي الشروط الثلاثة للاتصال في $x_0$؟'),
      L(R`$f(x_0)$ existe ; $\lim\limits_{x_0}f$ existe et est finie ; elle vaut $f(x_0)$.`, R`$f(x_0)$ exists; $\lim\limits_{x_0}f$ exists and is finite; it equals $f(x_0)$.`, R`$f(x_0)$ موجودة؛ $\lim\limits_{x_0}f$ موجودة ومنتهية؛ وتساوي $f(x_0)$.`)),
    rec('r-k3-2', 'k3', 'reasoning', L(R`Montre que si $f$ est continue et $g$ discontinue en $x_0$, alors $f+g$ est discontinue en $x_0$.`, R`Show that if $f$ is continuous and $g$ discontinuous at $x_0$, then $f+g$ is discontinuous at $x_0$.`, R`بين أنه إذا كانت $f$ متصلة و$g$ غير متصلة في $x_0$ فإن $f+g$ غير متصلة في $x_0$.`),
      L(R`Par l’absurde : si $f+g$ était continue, $g=(f+g)-f$ serait continue. Contradiction.`, R`By contradiction: if $f+g$ were continuous, $g=(f+g)-f$ would be continuous. Contradiction.`, R`بالخلف: لو كانت $f+g$ متصلة لكانت $g=(f+g)-f$ متصلة. تناقض.`)),
    rec('r-k4-1', 'k4', 'reasoning', L(R`$g(x)=x^2+2x$ ($x\le1$), $a\frac{\sin(x-1)}{x-1}$ ($x>1$). Trouve $a$ pour que $g$ soit continue en $1$.`, R`$g(x)=x^2+2x$ ($x\le1$), $a\frac{\sin(x-1)}{x-1}$ ($x>1$). Find $a$ so that $g$ is continuous at $1$.`, R`$g(x)=x^2+2x$ ($x\le1$)، $a\frac{\sin(x-1)}{x-1}$ ($x>1$). أوجد $a$ لتكون $g$ متصلة في $1$.`),
      L(R`$g(1)=3$, continue à gauche ; à droite la limite vaut $a$. Donc $a=3$.`, R`$g(1)=3$, left-continuous; on the right the limit is $a$. So $a=3$.`, R`$g(1)=3$ ومتصلة على اليسار؛ وعلى اليمين النهاية $a$. إذن $a=3$.`)),
    rec('r-k4-2', 'k4', 'relation', L('Relie continuité, continuité à droite et continuité à gauche.', 'Relate continuity, right-continuity and left-continuity.', 'اربط بين الاتصال والاتصال على اليمين والاتصال على اليسار.'),
      L(R`Continue en $x_0\iff$ continue à droite et à gauche : $\lim\limits_{x_0^-}f=\lim\limits_{x_0^+}f=f(x_0)$.`, R`Continuous at $x_0\iff$ right- and left-continuous: $\lim\limits_{x_0^-}f=\lim\limits_{x_0^+}f=f(x_0)$.`, R`متصلة في $x_0\iff$ متصلة على اليمين وعلى اليسار: $\lim\limits_{x_0^-}f=\lim\limits_{x_0^+}f=f(x_0)$.`)),
    rec('r-k5-1', 'k5', 'condition', L('À quelle condition peut-on prolonger $f$ par continuité en $x_0$, et comment ?', 'Under what condition can $f$ be extended by continuity at $x_0$, and how?', 'بأي شرط يمكن تمديد $f$ بالاتصال في $x_0$، وكيف؟'),
      L(R`$x_0\notin D_f$ et $\lim\limits_{x_0}f=l$ finie. On pose $g(x_0)=l$, $g=f$ ailleurs.`, R`$x_0\notin D_f$ and $\lim\limits_{x_0}f=l$ finite. Set $g(x_0)=l$, $g=f$ elsewhere.`, R`$x_0\notin D_f$ و$\lim\limits_{x_0}f=l$ منتهية. نضع $g(x_0)=l$ و$g=f$ في غيرها.`)),
    rec('r-k5-2', 'k5', 'reasoning', L(R`Prolonge $\frac{|x^2+4x|-3}{x+3}$ en $-3$ : justifie le traitement de la valeur absolue.`, R`Extend $\frac{|x^2+4x|-3}{x+3}$ at $-3$: justify how the absolute value is handled.`, R`مدد $\frac{|x^2+4x|-3}{x+3}$ في $-3$: علل معالجة القيمة المطلقة.`),
      L(R`Sur $]-4;0[$, $x^2+4x<0$ : numérateur $=-(x+1)(x+3)$, quotient $-(x+1)\to2$. Valeur $2$.`, R`On $]-4;0[$, $x^2+4x<0$: numerator $=-(x+1)(x+3)$, quotient $-(x+1)\to2$. Value $2$.`, R`على $]-4;0[$، $x^2+4x<0$: البسط $=-(x+1)(x+3)$ والخارج $-(x+1)\to2$. القيمة $2$.`)),
    rec('r-k6-1', 'k6', 'definition', L(R`Définis la continuité sur $[a,b[$.`, R`Define continuity on $[a,b[$.`, R`عرف الاتصال على $[a,b[$.`),
      L(R`Continue en tout point de $]a,b[$ et continue à droite en $a$.`, R`Continuous at every point of $]a,b[$ and right-continuous at $a$.`, R`متصلة في كل نقطة من $]a,b[$ ومتصلة على اليمين في $a$.`)),
    rec('r-k6-2', 'k6', 'reasoning', L(R`Étudie la continuité de $x\,E(x)$ sur $[0;2]$.`, R`Study the continuity of $x\,E(x)$ on $[0;2]$.`, R`ادرس اتصال $x\,E(x)$ على $[0;2]$.`),
      L(R`$0$ sur $[0;1[$, $x$ sur $[1;2[$, $4$ en $2$ : continue sur $[0;1[$ et $[1;2[$, discontinue en $1$ et en $2$.`, R`$0$ on $[0;1[$, $x$ on $[1;2[$, $4$ at $2$: continuous on $[0;1[$ and $[1;2[$, discontinuous at $1$ and $2$.`, R`$0$ على $[0;1[$، $x$ على $[1;2[$، $4$ في $2$: متصلة على $[0;1[$ و$[1;2[$، وغير متصلة في $1$ وفي $2$.`)),
    rec('r-k7-1', 'k7', 'condition', L('Énonce la limite d’une composée et donne un contre-exemple quand l’hypothèse manque.', 'State the limit of a composition and give a counterexample when the hypothesis fails.', 'اذكر نهاية مركب وأعط مثالا مضادا عند غياب الفرضية.'),
      L(R`$f\to l$, $g$ continue en $l$ $\Rightarrow g(f(x))\to g(l)$. Contre-exemple : $E(1-x^2)\to0\neq E(1)$.`, R`$f\to l$, $g$ continuous at $l$ $\Rightarrow g(f(x))\to g(l)$. Counterexample: $E(1-x^2)\to0\neq E(1)$.`, R`$f\to l$ و$g$ متصلة في $l$ $\Leftarrow g(f(x))\to g(l)$. مثال مضاد: $E(1-x^2)\to0\neq E(1)$.`)),
    rec('r-k7-2', 'k7', 'reasoning', L(R`Calcule $\lim\limits_{x\to-\infty}\cos\left(\frac{\pi x+1}{x+2}\right)$.`, R`Compute $\lim\limits_{x\to-\infty}\cos\left(\frac{\pi x+1}{x+2}\right)$.`, R`احسب $\lim\limits_{x\to-\infty}\cos\left(\frac{\pi x+1}{x+2}\right)$.`),
      L(R`L’intérieur tend vers $\pi$, $\cos$ est continue en $\pi$ : limite $-1$.`, R`The inside tends to $\pi$, $\cos$ is continuous at $\pi$: limit $-1$.`, R`ما بالداخل يؤول إلى $\pi$ و$\cos$ متصلة في $\pi$: النهاية $-1$.`)),
    rec('r-k8-1', 'k8', 'condition', L('Énonce l’image d’un segment et explique pourquoi on ne lit pas l’image avec $f(a)$ et $f(b)$ seulement.', 'State the image of a segment and explain why the image can’t be read from $f(a)$ and $f(b)$ alone.', 'اذكر صورة قطعة وبين لماذا لا نقرأ الصورة بـ $f(a)$ و$f(b)$ وحدهما.'),
      L(R`$f([a,b])=[m,M]$, min et max atteints ; ils peuvent être à l’intérieur ($x^2$ sur $[-1;1]$).`, R`$f([a,b])=[m,M]$, min and max attained; they may lie inside ($x^2$ on $[-1;1]$).`, R`$f([a,b])=[m,M]$ والدنيا والقصوى تبلغان؛ وقد تكونان في الداخل ($x^2$ على $[-1;1]$).`)),
    rec('r-k8-2', 'k8', 'reasoning', L(R`Donne $f([-1;3])$ pour $f(x)=x^2+2$ en justifiant.`, R`Give $f([-1;3])$ for $f(x)=x^2+2$, with justification.`, R`أعط $f([-1;3])$ بالنسبة لـ $f(x)=x^2+2$ مع التعليل.`),
      L(R`Décroissante sur $[-1;0]$, croissante sur $[0;3]$ : min $f(0)=2$, max $f(3)=11$, donc $[2;11]$.`, R`Decreasing on $[-1;0]$, increasing on $[0;3]$: min $f(0)=2$, max $f(3)=11$, so $[2;11]$.`, R`تناقصية على $[-1;0]$ وتزايدية على $[0;3]$: الدنيا $f(0)=2$ والقصوى $f(3)=11$، إذن $[2;11]$.`)),
    rec('r-k9-1', 'k9', 'relation', L(R`Écris $f(]a,b[)$ pour $f$ continue strictement croissante, puis décroissante.`, R`Write $f(]a,b[)$ for $f$ continuous strictly increasing, then decreasing.`, R`اكتب $f(]a,b[)$ لدالة متصلة تزايدية قطعا، ثم تناقصية.`),
      same(R`$\left]\lim\limits_{a^+}f;\lim\limits_{b^-}f\right[\quad;\quad\left]\lim\limits_{b^-}f;\lim\limits_{a^+}f\right[$`)),
    rec('r-k9-2', 'k9', 'reasoning', L(R`$f(x)=x^2-2x+3$ : calcule $f(]-5;-1[)$ et $f([\sqrt2;+\infty[)$.`, R`$f(x)=x^2-2x+3$: compute $f(]-5;-1[)$ and $f([\sqrt2;+\infty[)$.`, R`$f(x)=x^2-2x+3$: احسب $f(]-5;-1[)$ و$f([\sqrt2;+\infty[)$.`),
      same(R`$]6;38[$ ; $[5-2\sqrt2;+\infty[$`)),
    rec('r-k10-1', 'k10', 'condition', L('Énonce le corollaire du TVI avec les hypothèses d’existence et d’unicité.', 'State the IVT corollary with the existence and uniqueness hypotheses.', 'اذكر نتيجة مبرهنة القيم الوسيطية مع فرضيات الوجود والوحدانية.'),
      L(R`$f$ continue sur $[a,b]$, $f(a)f(b)<0$ : au moins une racine dans $]a,b[$ ; unique si $f$ strictement monotone.`, R`$f$ continuous on $[a,b]$, $f(a)f(b)<0$: at least one root in $]a,b[$; unique if $f$ is strictly monotone.`, R`$f$ متصلة على $[a,b]$ و$f(a)f(b)<0$: جذر على الأقل في $]a,b[$؛ وحيد إذا كانت $f$ رتيبة قطعا.`)),
    rec('r-k10-2', 'k10', 'reasoning', L(R`Fais deux étapes de dichotomie pour $x^3+x-1=0$ sur $[0;1]$.`, R`Do two bisection steps for $x^3+x-1=0$ on $[0;1]$.`, R`أنجز مرحلتين من التفرع الثنائي لـ $x^3+x-1=0$ على $[0;1]$.`),
      L(R`$f(0{,}5)<0\Rightarrow\,]0{,}5;1[$ ; $f(0{,}75)>0\Rightarrow\,]0{,}5;0{,}75[$.`, R`$f(0.5)<0\Rightarrow\,]0.5;1[$; $f(0.75)>0\Rightarrow\,]0.5;0.75[$.`, R`$f(0{,}5)<0$ إذن $\alpha\in\,]0{,}5;1[$؛ ثم $f(0{,}75)>0$ إذن $\alpha\in\,]0{,}5;0{,}75[$.`)),
    rec('r-k11-1', 'k11', 'reasoning', L(R`Détermine $f^{-1}$ pour $f(x)=4x-x^2$ sur $]-\infty;2[$.`, R`Find $f^{-1}$ for $f(x)=4x-x^2$ on $]-\infty;2[$.`, R`حدد $f^{-1}$ بالنسبة لـ $f(x)=4x-x^2$ على $]-\infty;2[$.`),
      L(R`$J=]-\infty;4[$ ; $y=4-(x-2)^2$, $x<2$ donne $x=2-\sqrt{4-y}$. Donc $f^{-1}(x)=2-\sqrt{4-x}$.`, R`$J=]-\infty;4[$; $y=4-(x-2)^2$, $x<2$ gives $x=2-\sqrt{4-y}$. So $f^{-1}(x)=2-\sqrt{4-x}$.`, R`$J=]-\infty;4[$؛ $y=4-(x-2)^2$ مع $x<2$ يعطي $x=2-\sqrt{4-y}$. إذن $f^{-1}(x)=2-\sqrt{4-x}$.`)),
    rec('r-k11-2', 'k11', 'relation', L(R`Que sait-on de $f^{-1}$ (continuité, sens de variation, courbe) ?`, R`What do we know about $f^{-1}$ (continuity, monotonicity, graph)?`, R`ماذا نعرف عن $f^{-1}$ (الاتصال، منحى التغير، المنحنى)؟`),
      L(R`Continue sur $f(I)$, même sens que $f$, courbe symétrique de $\mathcal{C}_f$ par rapport à $y=x$.`, R`Continuous on $f(I)$, same direction as $f$, graph the reflection of $\mathcal{C}_f$ in $y=x$.`, R`متصلة على $f(I)$، بنفس منحى $f$، ومنحناها مماثل $\mathcal{C}_f$ بالنسبة لـ $y=x$.`)),
    rec('r-k12-1', 'k12', 'definition', L(R`Définis $\arctan$ et donne ses propriétés principales.`, R`Define $\arctan$ and give its main properties.`, R`عرف $\arctan$ وأعط خصائصها الأساسية.`),
      L(R`$\arctan x=y\iff\tan y=x$ et $y\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. Continue, strictement croissante, impaire, limites $\pm\frac{\pi}{2}$.`, R`$\arctan x=y\iff\tan y=x$ and $y\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. Continuous, strictly increasing, odd, limits $\pm\frac{\pi}{2}$.`, R`$\arctan x=y\iff\tan y=x$ و$y\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. متصلة، تزايدية قطعا، فردية، والنهايتان $\pm\frac{\pi}{2}$.`)),
    rec('r-k12-2', 'k12', 'reasoning', L(R`Prouve que $\arctan x+\arctan\frac1x=\frac{\pi}{2}$ pour $x>0$.`, R`Prove $\arctan x+\arctan\frac1x=\frac{\pi}{2}$ for $x>0$.`, R`برهن أن $\arctan x+\arctan\frac1x=\frac{\pi}{2}$ من أجل $x>0$.`),
      L(R`$a=\arctan x\in\left]0;\frac{\pi}{2}\right[$ ; $\frac{\pi}{2}-a$ est dans le même intervalle et $\tan\left(\frac{\pi}{2}-a\right)=\frac1x$.`, R`$a=\arctan x\in\left]0;\frac{\pi}{2}\right[$; $\frac{\pi}{2}-a$ lies in the same interval and $\tan\left(\frac{\pi}{2}-a\right)=\frac1x$.`, R`$a=\arctan x\in\left]0;\frac{\pi}{2}\right[$؛ $\frac{\pi}{2}-a$ في نفس المجال و$\tan\left(\frac{\pi}{2}-a\right)=\frac1x$.`)),
    rec('r-k13-1', 'k13', 'condition', L(R`Résous $x^n=a$ selon le signe de $a$ et la parité de $n$.`, R`Solve $x^n=a$ according to the sign of $a$ and the parity of $n$.`, R`حل $x^n=a$ حسب إشارة $a$ وزوجية $n$.`),
      L(R`$a>0$ : $\pm\sqrt[n]{a}$ si $n$ pair, $\sqrt[n]{a}$ si impair ; $a<0$ : $\varnothing$ si pair, $-\sqrt[n]{-a}$ si impair ; $a=0$ : $0$.`, R`$a>0$: $\pm\sqrt[n]{a}$ if $n$ even, $\sqrt[n]{a}$ if odd; $a<0$: $\varnothing$ if even, $-\sqrt[n]{-a}$ if odd; $a=0$: $0$.`, R`$a>0$: $\pm\sqrt[n]{a}$ إذا كان $n$ زوجيا، $\sqrt[n]{a}$ إذا كان فرديا؛ $a<0$: $\varnothing$ إذا كان زوجيا، $-\sqrt[n]{-a}$ إذا كان فرديا؛ $a=0$: $0$.`)),
    rec('r-k13-2', 'k13', 'reasoning', L(R`Calcule $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x^3+x^2}-x\right)$.`, R`Compute $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x^3+x^2}-x\right)$.`, R`احسب $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x^3+x^2}-x\right)$.`),
      L(R`Conjugué cubique : $\frac{x^2}{A^2+Ax+x^2}$ avec $\frac Ax\to1$, donc $\frac13$.`, R`Cubic conjugate: $\frac{x^2}{A^2+Ax+x^2}$ with $\frac Ax\to1$, so $\frac13$.`, R`المرافق المكعب: $\frac{x^2}{A^2+Ax+x^2}$ مع $\frac Ax\to1$، إذن $\frac13$.`))
  ];

  S.recall.push(
    rec('r-k1-3', 'k1', 'reasoning', L('Pourquoi la valeur $f(x_0)$ n’intervient-elle pas dans $\\lim\\limits_{x\\to x_0}f(x)$ ? Donne un exemple.', 'Why does the value $f(x_0)$ play no part in $\\lim\\limits_{x\\to x_0}f(x)$? Give an example.', 'لماذا لا تتدخل القيمة $f(x_0)$ في $\\lim\\limits_{x\\to x_0}f(x)$؟ أعط مثالا.'),
      L(R`La définition ne teste que $0<|x-x_0|<\alpha$. Ex. $g(x)=x+1$ ($x\neq2$), $g(2)=7$ : limite $3$.`, R`The definition only tests $0<|x-x_0|<\alpha$. E.g. $g(x)=x+1$ ($x\neq2$), $g(2)=7$: limit $3$.`, R`التعريف لا يختبر إلا $0<|x-x_0|<\alpha$. مثال: $g(x)=x+1$ ($x\neq2$) و$g(2)=7$: النهاية $3$.`)),
    rec('r-k2-3', 'k2', 'reasoning', L(R`Calcule $\lim\limits_{x\to0}\frac{\tan 3x}{\sin 2x}$.`, R`Compute $\lim\limits_{x\to0}\frac{\tan 3x}{\sin 2x}$.`, R`احسب $\lim\limits_{x\to0}\frac{\tan 3x}{\sin 2x}$.`),
      L(R`$\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac32\to\frac32$.`, R`$\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac32\to\frac32$.`, R`$\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac32\to\frac32$.`)),
    rec('r-k3-3', 'k3', 'reasoning', L(R`$f(x)=\frac{\sqrt{x+4}-2}{x}$, $f(0)=m$. Trouve $m$ pour que $f$ soit continue en $0$.`, R`$f(x)=\frac{\sqrt{x+4}-2}{x}$, $f(0)=m$. Find $m$ so that $f$ is continuous at $0$.`, R`$f(x)=\frac{\sqrt{x+4}-2}{x}$ و$f(0)=m$. أوجد $m$ لتكون $f$ متصلة في $0$.`),
      L(R`Conjuguée : $\frac{1}{\sqrt{x+4}+2}\to\frac14$, donc $m=\frac14$.`, R`Conjugate: $\frac{1}{\sqrt{x+4}+2}\to\frac14$, so $m=\frac14$.`, R`المرافق: $\frac{1}{\sqrt{x+4}+2}\to\frac14$، إذن $m=\frac14$.`)),
    rec('r-k4-3', 'k4', 'reasoning', L(R`Étudie la continuité de $E(x)+E(-x)$ en $0$.`, R`Study the continuity of $E(x)+E(-x)$ at $0$.`, R`ادرس اتصال $E(x)+E(-x)$ في $0$.`),
      L(R`Vaut $-1$ pour $0<|x|<1$ et $0$ en $0$ : discontinue à droite et à gauche.`, R`Equals $-1$ for $0<|x|<1$ and $0$ at $0$: discontinuous on both sides.`, R`تساوي $-1$ من أجل $0<|x|<1$ و$0$ في $0$: غير متصلة من الجهتين.`)),
    rec('r-k5-3', 'k5', 'reasoning', L(R`Pour quel $m$ la fonction $\frac{x^2+mx-6}{x-2}$ est-elle prolongeable par continuité en $2$ ?`, R`For which $m$ can $\frac{x^2+mx-6}{x-2}$ be extended by continuity at $2$?`, R`من أجل أي $m$ تكون $\frac{x^2+mx-6}{x-2}$ قابلة للتمديد بالاتصال في $2$؟`),
      L(R`Il faut $4+2m-6=0$, soit $m=1$ ; alors $\frac{(x-2)(x+3)}{x-2}\to5$.`, R`We need $4+2m-6=0$, i.e. $m=1$; then $\frac{(x-2)(x+3)}{x-2}\to5$.`, R`يلزم $4+2m-6=0$ أي $m=1$؛ حينئذ $\frac{(x-2)(x+3)}{x-2}\to5$.`)),
    rec('r-k6-3', 'k6', 'condition', L('Cite les opérations qui conservent la continuité sur $I$, avec leurs conditions.', 'List the operations that preserve continuity on $I$, with their conditions.', 'اذكر العمليات التي تحافظ على الاتصال على $I$ مع شروطها.'),
      L(R`$f+g$, $kf$, $fg$, $f^n$, $|f|$ toujours ; $\frac1g$, $\frac fg$ si $g\neq0$ sur $I$ ; $\sqrt f$ si $f\ge0$ sur $I$.`, R`$f+g$, $kf$, $fg$, $f^n$, $|f|$ always; $\frac1g$, $\frac fg$ if $g\neq0$ on $I$; $\sqrt f$ if $f\ge0$ on $I$.`, R`$f+g$ و$kf$ و$fg$ و$f^n$ و$|f|$ دائما؛ $\frac1g$ و$\frac fg$ إذا كان $g\neq0$ على $I$؛ $\sqrt f$ إذا كان $f\ge0$ على $I$.`)),
    rec('r-k7-3', 'k7', 'reasoning', L(R`Sur quel ensemble $\sqrt{\frac{x-3}{x+2}}$ est-elle continue ? Justifie.`, R`On which set is $\sqrt{\frac{x-3}{x+2}}$ continuous? Justify.`, R`على أي مجموعة تكون $\sqrt{\frac{x-3}{x+2}}$ متصلة؟ علل.`),
      L(R`$u=\frac{x-3}{x+2}\ge0$ sur $]-\infty;-2[\cup[3;+\infty[$, $u$ continue, $\sqrt{\ }$ continue sur $\mathbb{R}^+$ : composée continue.`, R`$u=\frac{x-3}{x+2}\ge0$ on $]-\infty;-2[\cup[3;+\infty[$, $u$ continuous, $\sqrt{\ }$ continuous on $\mathbb{R}^+$: continuous composition.`, R`$u=\frac{x-3}{x+2}\ge0$ على $]-\infty;-2[\cup[3;+\infty[$، $u$ متصلة و$\sqrt{\ }$ متصلة على $\mathbb{R}^+$: المركب متصل.`)),
    rec('r-k8-3', 'k8', 'reasoning', L('Donne un exemple de fonction discontinue dont l’image d’un intervalle est un intervalle.', 'Give an example of a discontinuous function that maps an interval onto an interval.', 'أعط مثالا لدالة غير متصلة صورة مجال بها مجال.'),
      L(R`$2x$ sur $[-1;1]$, $x-1$ sur $]1;2]$ : image $[-2;2]$, discontinue en $1$.`, R`$2x$ on $[-1;1]$, $x-1$ on $]1;2]$: image $[-2;2]$, discontinuous at $1$.`, R`$2x$ على $[-1;1]$ و$x-1$ على $]1;2]$: الصورة $[-2;2]$ وهي غير متصلة في $1$.`)),
    rec('r-k9-3', 'k9', 'condition', L(R`Quelles hypothèses permettent d’écrire $f([a,b])=[f(a),f(b)]$ ?`, R`Which hypotheses allow writing $f([a,b])=[f(a),f(b)]$?`, R`أي فرضيات تسمح بكتابة $f([a,b])=[f(a),f(b)]$؟`),
      L(R`$f$ continue et croissante sur $[a,b]$ (décroissante : $[f(b),f(a)]$).`, R`$f$ continuous and increasing on $[a,b]$ (decreasing: $[f(b),f(a)]$).`, R`$f$ متصلة وتزايدية على $[a,b]$ (تناقصية: $[f(b),f(a)]$).`)),
    rec('r-k10-3', 'k10', 'reasoning', L(R`Prouve qu’une fonction continue $f:[0;1]\to[0;1]$ a un point fixe.`, R`Prove that a continuous $f:[0;1]\to[0;1]$ has a fixed point.`, R`برهن أن لكل دالة متصلة $f:[0;1]\to[0;1]$ نقطة صامدة.`),
      L(R`$g(x)=f(x)-x$ continue, $g(0)\ge0\ge g(1)$ : TVI, $\exists c$, $g(c)=0$.`, R`$g(x)=f(x)-x$ is continuous, $g(0)\ge0\ge g(1)$: IVT, $\exists c$, $g(c)=0$.`, R`$g(x)=f(x)-x$ متصلة و$g(0)\ge0\ge g(1)$: حسب المبرهنة يوجد $c$ بحيث $g(c)=0$.`)),
    rec('r-k11-3', 'k11', 'condition', L('Énonce le théorème de la bijection et dis à quoi sert chaque hypothèse.', 'State the bijection theorem and say what each hypothesis is for.', 'اذكر مبرهنة التقابل وبين دور كل فرضية.'),
      L(R`Continue + strictement monotone sur $I$ $\Rightarrow$ bijection $I\to f(I)$. Continuité : $f(I)$ intervalle ; stricte monotonie : injectivité.`, R`Continuous + strictly monotone on $I$ $\Rightarrow$ bijection $I\to f(I)$. Continuity: $f(I)$ is an interval; strict monotonicity: injectivity.`, R`متصلة + رتيبة قطعا على $I$ $\Leftarrow$ تقابل $I\to f(I)$. الاتصال: $f(I)$ مجال؛ الرتابة القطعية: التباين.`)),
    rec('r-k12-3', 'k12', 'reasoning', L(R`Calcule $\arctan\left(\tan\frac{3\pi}{4}\right)$ et explique l’erreur fréquente.`, R`Compute $\arctan\left(\tan\frac{3\pi}{4}\right)$ and explain the common mistake.`, R`احسب $\arctan\left(\tan\frac{3\pi}{4}\right)$ وبين الخطأ الشائع.`),
      L(R`$-\frac{\pi}{4}$ ; répondre $\frac{3\pi}{4}$ oublie que $\arctan$ prend ses valeurs dans $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`$-\frac{\pi}{4}$; answering $\frac{3\pi}{4}$ forgets that $\arctan$ takes values in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`$-\frac{\pi}{4}$؛ الجواب $\frac{3\pi}{4}$ ينسى أن قيم $\arctan$ في $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`)),
    rec('r-k13-3', 'k13', 'relation', L(R`Écris $\sqrt[3]{A}-\sqrt[3]{B}$ sous forme de quotient et dis d’où vient la formule.`, R`Write $\sqrt[3]{A}-\sqrt[3]{B}$ as a quotient and say where the formula comes from.`, R`اكتب $\sqrt[3]{A}-\sqrt[3]{B}$ على شكل خارج وبين مصدر الصيغة.`),
      L(R`$\frac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}$, de $a^3-b^3=(a-b)(a^2+ab+b^2)$ avec $a=\sqrt[3]{A}$, $b=\sqrt[3]{B}$.`, R`$\frac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}$, from $a^3-b^3=(a-b)(a^2+ab+b^2)$ with $a=\sqrt[3]{A}$, $b=\sqrt[3]{B}$.`, R`$\frac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}$، من $a^3-b^3=(a-b)(a^2+ab+b^2)$ مع $a=\sqrt[3]{A}$ و$b=\sqrt[3]{B}$.`))
  );
})(window.SUITES);
