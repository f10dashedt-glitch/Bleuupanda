/* La continuité · tutor help, part 4: k7 (composition) and k8 (image of an interval). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── k7 · composition ───── */
  add('k7-u2',
    [L(R`Composition : calcule d’abord la limite de l’intérieur $\frac{\pi\sin x}{3x}$, puis applique $\tan$, continue en cette limite.`, R`Composition: first find the limit of the inside $\frac{\pi\sin x}{3x}$, then apply $\tan$, continuous at that limit.`, R`التركيب: احسب أولا نهاية الداخل $\frac{\pi\sin x}{3x}$ ثم طبّق $\tan$ المتصلة في هذه النهاية.`),
     L(R`$\frac{\pi\sin x}{3x}=\frac{\pi}{3}\cdot\frac{\sin x}{x}$.`, R`$\frac{\pi\sin x}{3x}=\frac{\pi}{3}\cdot\frac{\sin x}{x}$.`, R`$\frac{\pi\sin x}{3x}=\frac{\pi}{3}\cdot\frac{\sin x}{x}$.`)],
    [[L('limite intérieure', 'inner limit', 'النهاية الداخلية'),
      L(R`$\frac{\sin x}{x}\to1$, donc $\frac{\pi\sin x}{3x}\to\frac{\pi}{3}$.`, R`$\frac{\sin x}{x}\to1$, so $\frac{\pi\sin x}{3x}\to\frac{\pi}{3}$.`, R`$\frac{\sin x}{x}\to1$، إذن $\frac{\pi\sin x}{3x}\to\frac{\pi}{3}$.`),
      L(R`$\tan$ est-elle continue en $\frac{\pi}{3}$ ?`, R`Is $\tan$ continuous at $\frac{\pi}{3}$?`, R`هل $\tan$ متصلة في $\frac{\pi}{3}$؟`),
      L(R`Oui : $\frac{\pi}{3}\neq\frac{\pi}{2}+k\pi$.`, R`Yes: $\frac{\pi}{3}\neq\frac{\pi}{2}+k\pi$.`, R`نعم: $\frac{\pi}{3}\neq\frac{\pi}{2}+k\pi$.`)],
     [L('valeur remarquable', 'special value', 'قيمة خاصة'),
      L(R`Il reste à calculer $\tan\frac{\pi}{3}=\frac{\sin(\pi/3)}{\cos(\pi/3)}$ (ne pas confondre avec $\tan\frac{\pi}{6}$).`, R`Now compute $\tan\frac{\pi}{3}=\frac{\sin(\pi/3)}{\cos(\pi/3)}$ (don’t confuse it with $\tan\frac{\pi}{6}$).`, R`يبقى حساب $\tan\frac{\pi}{3}=\frac{\sin(\pi/3)}{\cos(\pi/3)}$ (لا تخلطها مع $\tan\frac{\pi}{6}$).`)]],
    [L(R`Confondre avec $\frac{\tan u}{u}\to1$ : ici on prend $\tan$ d’une quantité qui ne tend pas vers $0$.`, R`Confusing with $\frac{\tan u}{u}\to1$: here we take $\tan$ of a quantity that doesn’t tend to $0$.`, R`الخلط مع $\frac{\tan u}{u}\to1$: هنا نأخذ $\tan$ لكمية لا تؤول إلى $0$.`)],
    L(R`<p>$\frac{\pi\sin x}{3x}=\frac{\pi}{3}\cdot\frac{\sin x}{x}\to\frac{\pi}{3}$, et $\tan$ est continue en $\frac{\pi}{3}$.</p><p>La limite vaut $\tan\frac{\pi}{3}=\frac{\sqrt3/2}{1/2}=\sqrt3$.</p>`,
      R`<p>$\frac{\pi\sin x}{3x}=\frac{\pi}{3}\cdot\frac{\sin x}{x}\to\frac{\pi}{3}$, and $\tan$ is continuous at $\frac{\pi}{3}$.</p><p>The limit is $\tan\frac{\pi}{3}=\frac{\sqrt3/2}{1/2}=\sqrt3$.</p>`,
      R`<p>$\frac{\pi\sin x}{3x}=\frac{\pi}{3}\cdot\frac{\sin x}{x}\to\frac{\pi}{3}$، و$\tan$ متصلة في $\frac{\pi}{3}$.</p><p>النهاية تساوي $\tan\frac{\pi}{3}=\frac{\sqrt3/2}{1/2}=\sqrt3$.</p>`));

  add('k7-u3',
    [L(R`Le théorème de composition exige que la fonction extérieure soit continue en la limite de l’intérieur. $E$ est-elle continue en $1$ ?`, R`The composition theorem needs the outer function to be continuous at the inner limit. Is $E$ continuous at $1$?`, R`مبرهنة التركيب تتطلب أن تكون الدالة الخارجية متصلة في نهاية الداخل. هل $E$ متصلة في $1$؟`),
     L(R`Regarde de quel côté $1-x^2$ s’approche de $1$ quand $x\to0$.`, R`Look at which side $1-x^2$ approaches $1$ from as $x\to0$.`, R`انظر من أي جهة يقترب $1-x^2$ من $1$ عندما $x\to0$.`)],
    [[L('position de l’intérieur', 'where the inside is', 'موقع الداخل'),
      L(R`Pour $0<|x|<1$ : $0< x^2<1$, donc $0<1-x^2<1$.`, R`For $0<|x|<1$: $0< x^2<1$, so $0<1-x^2<1$.`, R`من أجل $0<|x|<1$: $0< x^2<1$، إذن $0<1-x^2<1$.`),
      L(R`Que vaut $E(t)$ pour $t\in\,]0;1[$ ?`, R`What is $E(t)$ for $t\in\,]0;1[$?`, R`ما قيمة $E(t)$ من أجل $t\in\,]0;1[$؟`),
      L(R`La partie entière d’un nombre strictement entre zéro et un.`, R`The floor of a number strictly between zero and one.`, R`الجزء الصحيح لعدد محصور قطعا بين الصفر والواحد.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Pour $x$ proche de l’origine (et non nul), la fonction est donc constante. Quelle est sa limite ? Pourquoi $E(1)$ n’est-elle pas la réponse ?`, R`For $x$ close to the origin (and nonzero), the function is therefore constant. What is its limit? Why isn’t $E(1)$ the answer?`, R`من أجل $x$ قريب من الأصل (وغير منعدم) الدالة ثابتة إذن. ما نهايتها؟ ولماذا ليست $E(1)$ هي الجواب؟`)]],
    [L(R`Répondre $E(1)$ en appliquant la composition alors que $E$ n’est pas continue en $1$.`, R`Answering $E(1)$ by applying composition although $E$ is not continuous at $1$.`, R`الإجابة بـ $E(1)$ بتطبيق التركيب رغم أن $E$ غير متصلة في $1$.`)],
    L(R`<p>Pour $0<|x|<1$ : $0<1-x^2<1$, donc $E(1-x^2)=0$. La fonction est constante égale à $0$ près de $0$ (hors $0$), donc $\lim\limits_{x\to0}E(1-x^2)=0$.</p><p>$E(1)=1$ n’est pas la limite : $1-x^2$ approche $1$ par-dessous, là où $E$ vaut $0$, et $E$ n’est pas continue en $1$.</p>`,
      R`<p>For $0<|x|<1$: $0<1-x^2<1$, so $E(1-x^2)=0$. The function is constant equal to $0$ near $0$ (excluding $0$), so $\lim\limits_{x\to0}E(1-x^2)=0$.</p><p>$E(1)=1$ is not the limit: $1-x^2$ approaches $1$ from below, where $E$ equals $0$, and $E$ is not continuous at $1$.</p>`,
      R`<p>من أجل $0<|x|<1$: $0<1-x^2<1$، إذن $E(1-x^2)=0$. الدالة ثابتة تساوي $0$ قرب $0$ (بدون $0$)، إذن $\lim\limits_{x\to0}E(1-x^2)=0$.</p><p>$E(1)=1$ ليست النهاية: $1-x^2$ يقترب من $1$ من الأسفل حيث $E$ تساوي $0$، و$E$ غير متصلة في $1$.</p>`));

  add('k7-a1',
    [L(R`La racine est continue sur $[0;+\infty[$ : il faut que $u(x)=\frac{x-3}{x+2}$ soit défini et positif ou nul.`, R`The root is continuous on $[0;+\infty[$: $u(x)=\frac{x-3}{x+2}$ must be defined and non-negative.`, R`الجذر متصل على $[0;+\infty[$: يجب أن يكون $u(x)=\frac{x-3}{x+2}$ معرفا وموجبا أو منعدما.`),
     L(R`Fais le tableau de signes de $\frac{x-3}{x+2}$ (valeurs critiques $-2$ et $3$).`, R`Draw the sign table of $\frac{x-3}{x+2}$ (critical values $-2$ and $3$).`, R`أنجز جدول إشارة $\frac{x-3}{x+2}$ (القيمتان الحرجتان $-2$ و$3$).`)],
    [[L('tableau de signes', 'sign table', 'جدول الإشارة'),
      L(R`Sur $]-\infty;-2[$ : $x-3<0$, $x+2<0$, quotient positif. Sur $]-2;3[$ : quotient négatif. Sur $]3;+\infty[$ : positif.`, R`On $]-\infty;-2[$: $x-3<0$, $x+2<0$, quotient positive. On $]-2;3[$: quotient negative. On $]3;+\infty[$: positive.`, R`على $]-\infty;-2[$: $x-3<0$ و$x+2<0$، الخارج موجب. على $]-2;3[$: الخارج سالب. على $]3;+\infty[$: موجب.`),
      L(R`Que se passe-t-il en $-2$ et en $3$ ?`, R`What happens at $-2$ and at $3$?`, R`ماذا يحدث عند $-2$ وعند $3$؟`),
      L(R`En $-2$ le quotient n’existe pas ; en $3$ il est nul (et $\sqrt0$ existe).`, R`At $-2$ the quotient doesn’t exist; at $3$ it is zero (and $\sqrt0$ exists).`, R`عند $-2$ الخارج غير موجود؛ عند $3$ ينعدم (و$\sqrt0$ موجود).`)],
     [L('assembler', 'put it together', 'التجميع'),
      L(R`Réunis les zones où le quotient est positif ou nul, en excluant $-2$ et en incluant $3$.`, R`Combine the zones where the quotient is non-negative, excluding $-2$ and including $3$.`, R`اجمع المناطق التي يكون فيها الخارج موجبا أو منعدما، مع استبعاد $-2$ وإدراج $3$.`)]],
    [L(R`Inclure $-2$, où le quotient n’est pas défini.`, R`Including $-2$, where the quotient is undefined.`, R`إدراج $-2$ حيث الخارج غير معرف.`),
     L(R`Oublier la zone $]-\infty;-2[$ ou le point $3$.`, R`Forgetting the zone $]-\infty;-2[$ or the point $3$.`, R`نسيان المنطقة $]-\infty;-2[$ أو النقطة $3$.`)],
    L(R`<p>$u=\frac{x-3}{x+2}$ est continue sur son domaine, et $u\ge0$ exactement sur $]-\infty;-2[\cup[3;+\infty[$ ; $\sqrt{\ }$ est continue sur $[0;+\infty[$.</p><p>Par composition, $x\mapsto\sqrt{u(x)}$ est continue sur $]-\infty;-2[\,\cup\,[3;+\infty[$.</p>`,
      R`<p>$u=\frac{x-3}{x+2}$ is continuous on its domain, and $u\ge0$ exactly on $]-\infty;-2[\cup[3;+\infty[$; $\sqrt{\ }$ is continuous on $[0;+\infty[$.</p><p>By composition, $x\mapsto\sqrt{u(x)}$ is continuous on $]-\infty;-2[\,\cup\,[3;+\infty[$.</p>`,
      R`<p>$u=\frac{x-3}{x+2}$ متصلة على مجال تعريفها، و$u\ge0$ بالضبط على $]-\infty;-2[\cup[3;+\infty[$؛ و$\sqrt{\ }$ متصلة على $[0;+\infty[$.</p><p>بالتركيب، $x\mapsto\sqrt{u(x)}$ متصلة على $]-\infty;-2[\,\cup\,[3;+\infty[$.</p>`));

  add('k7-a2',
    [L(R`Calcule d’abord la limite de l’intérieur en $-\infty$ : rapport des termes de plus haut degré.`, R`First find the limit of the inside at $-\infty$: ratio of the leading terms.`, R`احسب أولا نهاية الداخل في $-\infty$: خارج الحدين ذوي أعلى درجة.`),
     L(R`$\cos$ n’oscille que si son argument part à l’infini. Ici, vers quoi tend-il ?`, R`$\cos$ only oscillates if its argument goes to infinity. Here, what does it tend to?`, R`$\cos$ تتذبذب فقط إذا آل متغيرها إلى اللانهاية. إلى ماذا يؤول هنا؟`)],
    [[L('limite intérieure', 'inner limit', 'النهاية الداخلية'),
      L(R`$\dfrac{\pi x+1}{x+2}=\dfrac{\pi+\frac1x}{1+\frac2x}$.`, R`$\dfrac{\pi x+1}{x+2}=\dfrac{\pi+\frac1x}{1+\frac2x}$.`, R`$\dfrac{\pi x+1}{x+2}=\dfrac{\pi+\frac1x}{1+\frac2x}$.`),
      L(R`Vers quoi tend ce quotient quand $x\to-\infty$ ?`, R`What does this quotient tend to as $x\to-\infty$?`, R`إلى ماذا يؤول هذا الخارج عندما $x\to-\infty$؟`),
      L(R`Vers $\pi$.`, R`To $\pi$.`, R`إلى $\pi$.`)],
     [L('composer', 'compose', 'التركيب'),
      L(R`$\cos$ est continue en $\pi$ : la limite est $\cos\pi$. Rappelle la valeur de $\cos\pi$ sur le cercle trigonométrique.`, R`$\cos$ is continuous at $\pi$: the limit is $\cos\pi$. Recall the value of $\cos\pi$ on the unit circle.`, R`$\cos$ متصلة في $\pi$: النهاية هي $\cos\pi$. تذكر قيمة $\cos\pi$ على الدائرة المثلثية.`)]],
    [L(R`Remplacer $x$ par $0$ dans le quotient au lieu de calculer sa limite en $-\infty$.`, R`Substituting $x=0$ into the quotient instead of taking its limit at $-\infty$.`, R`تعويض $x$ بـ $0$ في الخارج بدل حساب نهايته في $-\infty$.`)],
    L(R`<p>$\dfrac{\pi x+1}{x+2}=\dfrac{\pi+\frac1x}{1+\frac2x}\xrightarrow[x\to-\infty]{}\pi$, et $\cos$ est continue en $\pi$.</p><p>La limite vaut $\cos\pi=-1$.</p>`,
      R`<p>$\dfrac{\pi x+1}{x+2}=\dfrac{\pi+\frac1x}{1+\frac2x}\xrightarrow[x\to-\infty]{}\pi$, and $\cos$ is continuous at $\pi$.</p><p>The limit is $\cos\pi=-1$.</p>`,
      R`<p>$\dfrac{\pi x+1}{x+2}=\dfrac{\pi+\frac1x}{1+\frac2x}\xrightarrow[x\to-\infty]{}\pi$، و$\cos$ متصلة في $\pi$.</p><p>النهاية تساوي $\cos\pi=-1$.</p>`));

  add('k7-m1',
    [L(R`Calcule d’abord la limite de $\frac{\sqrt{x+1}-1}{x}$ (forme $\frac00$) avec la quantité conjuguée.`, R`First find the limit of $\frac{\sqrt{x+1}-1}{x}$ (form $\frac00$) with the conjugate.`, R`احسب أولا نهاية $\frac{\sqrt{x+1}-1}{x}$ (شكل $\frac00$) بالمرافق.`),
     L(R`Multiplie ensuite par $\pi$ et applique $\cos$, continue partout.`, R`Then multiply by $\pi$ and apply $\cos$, continuous everywhere.`, R`ثم اضرب في $\pi$ وطبّق $\cos$ المتصلة في كل مكان.`)],
    [[L('conjugué', 'conjugate', 'المرافق'),
      L(R`$\dfrac{\sqrt{x+1}-1}{x}=\dfrac{(x+1)-1}{x(\sqrt{x+1}+1)}=\dfrac{1}{\sqrt{x+1}+1}$.`, R`$\dfrac{\sqrt{x+1}-1}{x}=\dfrac{(x+1)-1}{x(\sqrt{x+1}+1)}=\dfrac{1}{\sqrt{x+1}+1}$.`, R`$\dfrac{\sqrt{x+1}-1}{x}=\dfrac{(x+1)-1}{x(\sqrt{x+1}+1)}=\dfrac{1}{\sqrt{x+1}+1}$.`),
      L(R`Vers quoi tend $\dfrac{1}{\sqrt{x+1}+1}$ ?`, R`What does $\dfrac{1}{\sqrt{x+1}+1}$ tend to?`, R`إلى ماذا يؤول $\dfrac{1}{\sqrt{x+1}+1}$؟`),
      L(R`Vers $\frac12$.`, R`To $\frac12$.`, R`إلى $\frac12$.`)],
     [L('composer', 'compose', 'التركيب'),
      L(R`L’argument du cosinus tend donc vers $\frac{\pi}{2}$. Que vaut $\cos\frac{\pi}{2}$ ?`, R`So the cosine’s argument tends to $\frac{\pi}{2}$. What is $\cos\frac{\pi}{2}$?`, R`إذن متغير جيب التمام يؤول إلى $\frac{\pi}{2}$. ما قيمة $\cos\frac{\pi}{2}$؟`)]],
    [L(R`Prendre l’intérieur égal à zéro, ou oublier le $+1$ du conjugué.`, R`Taking the inside as zero, or forgetting the $+1$ of the conjugate.`, R`اعتبار الداخل منعدما أو نسيان $+1$ في المرافق.`)],
    L(R`<p>$\dfrac{\sqrt{x+1}-1}{x}=\dfrac{1}{\sqrt{x+1}+1}\to\frac12$, donc $\pi\cdot\dfrac{\sqrt{x+1}-1}{x}\to\frac{\pi}{2}$.</p><p>Par continuité de $\cos$, la limite vaut $\cos\frac{\pi}{2}=0$.</p>`,
      R`<p>$\dfrac{\sqrt{x+1}-1}{x}=\dfrac{1}{\sqrt{x+1}+1}\to\frac12$, so $\pi\cdot\dfrac{\sqrt{x+1}-1}{x}\to\frac{\pi}{2}$.</p><p>By continuity of $\cos$, the limit is $\cos\frac{\pi}{2}=0$.</p>`,
      R`<p>$\dfrac{\sqrt{x+1}-1}{x}=\dfrac{1}{\sqrt{x+1}+1}\to\frac12$، إذن $\pi\cdot\dfrac{\sqrt{x+1}-1}{x}\to\frac{\pi}{2}$.</p><p>باتصال $\cos$، النهاية تساوي $\cos\frac{\pi}{2}=0$.</p>`));

  add('k7-m2',
    [L(R`$\cos$ est continue sur $\mathbb{R}$ : la seule restriction vient de l’intérieur $\tan^2x$.`, R`$\cos$ is continuous on $\mathbb{R}$: the only restriction comes from the inside $\tan^2x$.`, R`$\cos$ متصلة على $\mathbb{R}$: القيد الوحيد يأتي من الداخل $\tan^2x$.`),
     L(R`Où $\tan$ n’est-elle pas définie ? Entre deux de ces points, elle est continue.`, R`Where is $\tan$ undefined? Between two such points it is continuous.`, R`أين لا تكون $\tan$ معرفة؟ بين نقطتين من هذه النقط تكون متصلة.`)],
    [[L(R`domaine de $\tan$`, R`domain of $\tan$`, R`مجال تعريف $\tan$`),
      L(R`$\tan$ n’est pas définie en $\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$. Elle est définie (et nulle) en $k\pi$.`, R`$\tan$ is undefined at $\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$. It is defined (and zero) at $k\pi$.`, R`$\tan$ غير معرفة عند $\frac{\pi}{2}+k\pi$ حيث $k\in\mathbb{Z}$. وهي معرفة (ومنعدمة) عند $k\pi$.`),
      L(R`Les bornes $\pm\frac{\pi}{2}$ peuvent-elles être incluses ?`, R`Can the endpoints $\pm\frac{\pi}{2}$ be included?`, R`هل يمكن إدراج الطرفين $\pm\frac{\pi}{2}$؟`),
      L(R`Non : $\tan$ n’y est pas définie.`, R`No: $\tan$ is undefined there.`, R`لا: $\tan$ غير معرفة فيهما.`)],
     [L('composer', 'compose', 'التركيب'),
      L(R`Sur chaque intervalle ouvert entre deux points interdits consécutifs, $\tan^2$ est continue, puis $\cos$ aussi : écris ces intervalles avec un entier $k$.`, R`On each open interval between two consecutive forbidden points, $\tan^2$ is continuous, and so is $\cos$ after it: write these intervals with an integer $k$.`, R`على كل مجال مفتوح بين نقطتين ممنوعتين متتاليتين تكون $\tan^2$ متصلة ثم $\cos$ أيضا: اكتب هذه المجالات بعدد صحيح $k$.`)]],
    [L(R`Écrire $\mathbb{R}$ parce que $\cos$ est continue partout.`, R`Writing $\mathbb{R}$ because $\cos$ is continuous everywhere.`, R`كتابة $\mathbb{R}$ لأن $\cos$ متصلة في كل مكان.`),
     L(R`Découper aux $k\pi$ au lieu des $\frac{\pi}{2}+k\pi$.`, R`Cutting at the $k\pi$ instead of the $\frac{\pi}{2}+k\pi$.`, R`التقطيع عند $k\pi$ بدل $\frac{\pi}{2}+k\pi$.`)],
    L(R`<p>$u=\tan^2$ est continue sur chaque intervalle $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ et $\cos$ est continue sur $\mathbb{R}$.</p><p>Par composition, $x\mapsto\cos(\tan^2x)$ est continue sur chaque intervalle $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$, $k\in\mathbb{Z}$.</p>`,
      R`<p>$u=\tan^2$ is continuous on each interval $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ and $\cos$ is continuous on $\mathbb{R}$.</p><p>By composition, $x\mapsto\cos(\tan^2x)$ is continuous on each interval $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$, $k\in\mathbb{Z}$.</p>`,
      R`<p>$u=\tan^2$ متصلة على كل مجال $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ و$\cos$ متصلة على $\mathbb{R}$.</p><p>بالتركيب، $x\mapsto\cos(\tan^2x)$ متصلة على كل مجال $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ حيث $k\in\mathbb{Z}$.</p>`));

  /* ───── k8 · image of an interval ───── */
  add('k8-u3',
    [L(R`$x\mapsto x^2$ n’est pas monotone sur $]-1;2]$ : découpe en $0$, là où elle change de sens.`, R`$x\mapsto x^2$ isn’t monotone on $]-1;2]$: split at $0$, where it changes direction.`, R`$x\mapsto x^2$ ليست رتيبة على $]-1;2]$: قسّم عند $0$ حيث يتغير منحاها.`),
     L(R`Calcule l’image de chaque morceau, puis leur réunion. Les extrémités sont-elles atteintes ?`, R`Find the image of each piece, then their union. Are the endpoints reached?`, R`احسب صورة كل جزء ثم اتحادهما. هل الأطراف مبلوغة؟`)],
    [[L('premier morceau', 'first piece', 'الجزء الأول'),
      L(R`Sur $]-1;0]$, $x^2$ décroît de (presque) $1$ à $0$ : $f(]-1;0])=[0;1[$.`, R`On $]-1;0]$, $x^2$ decreases from (almost) $1$ to $0$: $f(]-1;0])=[0;1[$.`, R`على $]-1;0]$ تتناقص $x^2$ من $1$ (تقريبا) إلى $0$: $f(]-1;0])=[0;1[$.`),
      L(R`Et l’image de $[0;2]$ ?`, R`And the image of $[0;2]$?`, R`وصورة $[0;2]$؟`),
      L(R`$x^2$ croît de $f(0)$ à $f(2)$ : un segment.`, R`$x^2$ increases from $f(0)$ to $f(2)$: a closed interval.`, R`$x^2$ تتزايد من $f(0)$ إلى $f(2)$: قطعة.`)],
     [L('réunir', 'combine', 'الاتحاد'),
      L(R`Réunis $[0;1[$ et l’image de $[0;2]$. Remarque : un intervalle semi-ouvert peut avoir un segment pour image.`, R`Combine $[0;1[$ with the image of $[0;2]$. Note: a half-open interval can have a closed interval as image.`, R`اجمع $[0;1[$ وصورة $[0;2]$. ملاحظة: مجال نصف مفتوح قد تكون صورته قطعة.`)]],
    [L(R`Prendre seulement $f(-1)$ et $f(2)$ comme bornes alors que $f$ n’est pas monotone.`, R`Taking only $f(-1)$ and $f(2)$ as bounds although $f$ isn’t monotone.`, R`أخذ $f(-1)$ و$f(2)$ فقط كحدين رغم أن $f$ ليست رتيبة.`)],
    L(R`<p>$f(]-1;0])=[0;1[$ et $f([0;2])=[0;4]$, donc $f(]-1;2])=[0;4]$.</p><p>Le minimum $0=f(0)$ et le maximum $4=f(2)$ sont atteints.</p>`,
      R`<p>$f(]-1;0])=[0;1[$ and $f([0;2])=[0;4]$, so $f(]-1;2])=[0;4]$.</p><p>The minimum $0=f(0)$ and the maximum $4=f(2)$ are reached.</p>`,
      R`<p>$f(]-1;0])=[0;1[$ و$f([0;2])=[0;4]$، إذن $f(]-1;2])=[0;4]$.</p><p>القيمة الدنيا $0=f(0)$ والقصوى $4=f(2)$ مبلوغتان.</p>`));

  add('k8-a1',
    [L(R`$f(x)=x^2+2$ décroît puis croît : le minimum n’est pas forcément en une extrémité.`, R`$f(x)=x^2+2$ decreases then increases: the minimum isn’t necessarily at an endpoint.`, R`$f(x)=x^2+2$ تتناقص ثم تتزايد: القيمة الدنيا ليست بالضرورة في طرف.`),
     L(R`Le maximum sur un segment, pour une telle fonction, est atteint en l’une des extrémités : compare $f(-1)$ et $f(3)$.`, R`For such a function, the maximum on a closed interval is at one of the endpoints: compare $f(-1)$ and $f(3)$.`, R`بالنسبة لمثل هذه الدالة، القيمة القصوى على قطعة تُبلغ في أحد الطرفين: قارن $f(-1)$ و$f(3)$.`)],
    [[L('minimum', 'minimum', 'القيمة الدنيا'),
      L(R`$0\in[-1;3]$ et $f$ est minimale en $0$.`, R`$0\in[-1;3]$ and $f$ is smallest at $0$.`, R`$0\in[-1;3]$ و$f$ دنيا عند $0$.`),
      L(R`Que valent $f(0)$, $f(-1)$ et $f(3)$ ?`, R`What are $f(0)$, $f(-1)$ and $f(3)$?`, R`ما قيم $f(0)$ و$f(-1)$ و$f(3)$؟`),
      L(R`$f(0)=0+2$, $f(-1)=1+2$, $f(3)=9+2$.`, R`$f(0)=0+2$, $f(-1)=1+2$, $f(3)=9+2$.`, R`$f(0)=0+2$، $f(-1)=1+2$، $f(3)=9+2$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`$f$ est continue sur le segment $[-1;3]$ : son image est le segment [minimum ; maximum], bornes atteintes. Écris-le.`, R`$f$ is continuous on the closed interval $[-1;3]$: its image is [minimum; maximum], endpoints reached. Write it.`, R`$f$ متصلة على القطعة $[-1;3]$: صورتها هي [القيمة الدنيا ؛ القيمة القصوى] والطرفان مبلوغان. اكتبها.`)]],
    [L(R`Prendre $f(-1)$ pour le minimum.`, R`Taking $f(-1)$ as the minimum.`, R`أخذ $f(-1)$ قيمةً دنيا.`)],
    L(R`<p>$f$ décroît sur $[-1;0]$ et croît sur $[0;3]$ : minimum $f(0)=2$, maximum $\max(f(-1),f(3))=\max(3,11)=11$.</p><p>$f$ étant continue sur ce segment, $f([-1;3])=[2;11]$.</p>`,
      R`<p>$f$ decreases on $[-1;0]$ and increases on $[0;3]$: minimum $f(0)=2$, maximum $\max(f(-1),f(3))=\max(3,11)=11$.</p><p>As $f$ is continuous on this closed interval, $f([-1;3])=[2;11]$.</p>`,
      R`<p>$f$ تتناقص على $[-1;0]$ وتتزايد على $[0;3]$: القيمة الدنيا $f(0)=2$، والقصوى $\max(f(-1),f(3))=\max(3,11)=11$.</p><p>بما أن $f$ متصلة على هذه القطعة فإن $f([-1;3])=[2;11]$.</p>`));

  add('k8-a2',
    [L(R`Vérifie d’abord le raccord en $2$ : les deux formules donnent-elles la même valeur ?`, R`First check the junction at $2$: do both formulas give the same value?`, R`تحقق أولا من الالتحام عند $2$: هل تعطي الصيغتان نفس القيمة؟`),
     L(R`Les deux morceaux sont croissants : calcule l’image de chacun et réunis-les.`, R`Both pieces are increasing: find each image and combine them.`, R`الجزءان تزايديان: احسب صورة كل منهما ثم اجمعهما.`)],
    [[L('raccord', 'junction', 'الالتحام'),
      L(R`$f(2)=2+3=5$ et $\lim\limits_{x\to2^+}(x^2+1)=5$ : $f$ est continue en $2$.`, R`$f(2)=2+3=5$ and $\lim\limits_{x\to2^+}(x^2+1)=5$: $f$ is continuous at $2$.`, R`$f(2)=2+3=5$ و$\lim\limits_{x\to2^+}(x^2+1)=5$: $f$ متصلة في $2$.`),
      L(R`Que vaut $f([-3;2])$ ?`, R`What is $f([-3;2])$?`, R`ما قيمة $f([-3;2])$؟`),
      L(R`$x+3$ croît de $f(-3)=0$ à $f(2)=5$ : $[0;5]$.`, R`$x+3$ increases from $f(-3)=0$ to $f(2)=5$: $[0;5]$.`, R`$x+3$ تتزايد من $f(-3)=0$ إلى $f(2)=5$: $[0;5]$.`)],
     [L('second morceau', 'second piece', 'الجزء الثاني'),
      L(R`Sur $]2;5]$, $x^2+1$ croît : calcule $f(5)$, écris $f(]2;5])$, puis la réunion des deux images (la borne $f(5)$ est-elle atteinte ?).`, R`On $]2;5]$, $x^2+1$ increases: compute $f(5)$, write $f(]2;5])$, then the union of both images (is $f(5)$ reached?).`, R`على $]2;5]$ تتزايد $x^2+1$: احسب $f(5)$ واكتب $f(]2;5])$ ثم اتحاد الصورتين (هل الحد $f(5)$ مبلوغ؟).`)]],
    [L(R`Oublier l’un des deux morceaux.`, R`Forgetting one of the two pieces.`, R`نسيان أحد الجزأين.`),
     L(R`Exclure $26=f(5)$, qui est atteint.`, R`Excluding $26=f(5)$, which is reached.`, R`استبعاد $26=f(5)$ وهو مبلوغ.`)],
    L(R`<p>$f$ est continue en $2$ (valeur $5$ des deux côtés) et croissante sur $[-3;5]$.</p><p>$f([-3;2])=[0;5]$ et $f(]2;5])=]5;26]$, donc $f([-3;5])=[0;26]$.</p>`,
      R`<p>$f$ is continuous at $2$ (value $5$ on both sides) and increasing on $[-3;5]$.</p><p>$f([-3;2])=[0;5]$ and $f(]2;5])=]5;26]$, so $f([-3;5])=[0;26]$.</p>`,
      R`<p>$f$ متصلة في $2$ (القيمة $5$ من الجهتين) وتزايدية على $[-3;5]$.</p><p>$f([-3;2])=[0;5]$ و$f(]2;5])=]5;26]$، إذن $f([-3;5])=[0;26]$.</p>`));

  add('k8-m1',
    [L(R`Calcule l’image de chaque morceau séparément, puis leur réunion.`, R`Find the image of each piece separately, then their union.`, R`احسب صورة كل جزء على حدة ثم اتحادهما.`),
     L(R`Le théorème dit « continue $\Rightarrow$ image d’un intervalle est un intervalle ». Que dit-il des fonctions discontinues ?`, R`The theorem says “continuous $\Rightarrow$ the image of an interval is an interval”. What does it say about discontinuous functions?`, R`المبرهنة تقول «متصلة $\Leftarrow$ صورة مجال هي مجال». ماذا تقول عن الدوال غير المتصلة؟`)],
    [[L('images des morceaux', 'images of the pieces', 'صور الأجزاء'),
      L(R`$f([-1;1])=[2\times(-1);2\times1]$ ($2x$ croissante) et $f(]1;2])=]1-1;2-1]$ ($x-1$ croissante).`, R`$f([-1;1])=[2\times(-1);2\times1]$ ($2x$ increasing) and $f(]1;2])=]1-1;2-1]$ ($x-1$ increasing).`, R`$f([-1;1])=[2\times(-1);2\times1]$ ($2x$ تزايدية) و$f(]1;2])=]1-1;2-1]$ ($x-1$ تزايدية).`),
      L(R`Le second ensemble est-il inclus dans le premier ?`, R`Is the second set included in the first?`, R`هل المجموعة الثانية ضمن الأولى؟`),
      L(R`Oui : $]0;1]\subset[-2;2]$.`, R`Yes: $]0;1]\subset[-2;2]$.`, R`نعم: $]0;1]\subset[-2;2]$.`)],
     [L('continuité en $1$', 'continuity at $1$', 'الاتصال في $1$'),
      L(R`Compare $\lim\limits_{x\to1^+}f(x)$ et $f(1)$. Conclus : l’image est-elle un intervalle ? $f$ est-elle continue ? La continuité est-elle nécessaire pour obtenir un intervalle ?`, R`Compare $\lim\limits_{x\to1^+}f(x)$ with $f(1)$. Conclude: is the image an interval? Is $f$ continuous? Is continuity necessary to get an interval?`, R`قارن $\lim\limits_{x\to1^+}f(x)$ بـ $f(1)$. استنتج: هل الصورة مجال؟ هل $f$ متصلة؟ هل الاتصال لازم للحصول على مجال؟`)]],
    [L(R`Croire que le théorème s’applique « à l’envers » : une image-intervalle ne prouve pas la continuité.`, R`Believing the theorem works “backwards”: an interval image doesn’t prove continuity.`, R`الاعتقاد أن المبرهنة تعمل «بالعكس»: كون الصورة مجالا لا يثبت الاتصال.`)],
    L(R`<p>$f([-1;1])=[-2;2]$ et $f(]1;2])=]0;1]$, inclus dedans : l’image est $[-2;2]$. Pourtant $\lim\limits_{x\to1^+}f(x)=0\neq2=f(1)$.</p><p>$f([-1;2])=[-2;2]$ est un intervalle, bien que $f$ soit discontinue en $1$. La continuité garantit un intervalle mais n’est pas nécessaire.</p>`,
      R`<p>$f([-1;1])=[-2;2]$ and $f(]1;2])=]0;1]$, included in it: the image is $[-2;2]$. Yet $\lim\limits_{x\to1^+}f(x)=0\neq2=f(1)$.</p><p>$f([-1;2])=[-2;2]$ is an interval, although $f$ is discontinuous at $1$. Continuity guarantees an interval but is not necessary.</p>`,
      R`<p>$f([-1;1])=[-2;2]$ و$f(]1;2])=]0;1]$ ضمنها: الصورة هي $[-2;2]$. ومع ذلك $\lim\limits_{x\to1^+}f(x)=0\neq2=f(1)$.</p><p>$f([-1;2])=[-2;2]$ مجال، رغم أن $f$ غير متصلة في $1$. الاتصال يضمن مجالا لكنه ليس لازما.</p>`));

  add('k8-m2',
    [L(R`Écris $f(x)=\frac{x-4}{x-2}$ sous la forme $1-\frac{\dots}{x-2}$ pour voir son sens de variation sur $[5;8]$.`, R`Write $f(x)=\frac{x-4}{x-2}$ as $1-\frac{\dots}{x-2}$ to see its monotonicity on $[5;8]$.`, R`اكتب $f(x)=\frac{x-4}{x-2}$ على الشكل $1-\frac{\dots}{x-2}$ لترى منحى تغيرها على $[5;8]$.`),
     L(R`$f$ est continue et monotone sur le segment : son image est le segment d’extrémités $f(5)$ et $f(8)$.`, R`$f$ is continuous and monotone on the closed interval: its image is the closed interval with endpoints $f(5)$ and $f(8)$.`, R`$f$ متصلة ورتيبة على القطعة: صورتها هي القطعة ذات الطرفين $f(5)$ و$f(8)$.`)],
    [[L('sens de variation', 'monotonicity', 'منحى التغير'),
      L(R`$\frac{x-4}{x-2}=\frac{(x-2)-2}{x-2}=1-\frac{2}{x-2}$. Sur $[5;8]$, $x-2>0$ croît, donc $\frac{2}{x-2}$ décroît.`, R`$\frac{x-4}{x-2}=\frac{(x-2)-2}{x-2}=1-\frac{2}{x-2}$. On $[5;8]$, $x-2>0$ increases, so $\frac{2}{x-2}$ decreases.`, R`$\frac{x-4}{x-2}=\frac{(x-2)-2}{x-2}=1-\frac{2}{x-2}$. على $[5;8]$: $x-2>0$ يتزايد، إذن $\frac{2}{x-2}$ تتناقص.`),
      L(R`$f$ est-elle croissante ou décroissante sur $[5;8]$ ?`, R`Is $f$ increasing or decreasing on $[5;8]$?`, R`هل $f$ تزايدية أم تناقصية على $[5;8]$؟`),
      L(R`Croissante (on retranche une quantité qui décroît).`, R`Increasing (we subtract a decreasing quantity).`, R`تزايدية (نطرح كمية تتناقص).`)],
     [L('les extrémités', 'the endpoints', 'الطرفان'),
      L(R`Calcule $f(5)=\frac{5-4}{5-2}$ et $f(8)=\frac{8-4}{8-2}$ (simplifie), puis écris l’image, bornes incluses.`, R`Compute $f(5)=\frac{5-4}{5-2}$ and $f(8)=\frac{8-4}{8-2}$ (simplify), then write the image, endpoints included.`, R`احسب $f(5)=\frac{5-4}{5-2}$ و$f(8)=\frac{8-4}{8-2}$ (بسّط) ثم اكتب الصورة مع إدراج الطرفين.`)]],
    [L(R`Exclure les extrémités, alors qu’elles sont atteintes sur un segment.`, R`Excluding the endpoints, although they are reached on a closed interval.`, R`استبعاد الطرفين رغم أنهما مبلوغان على قطعة.`),
     L(R`Prendre la limite en $+\infty$ pour borne.`, R`Using the limit at $+\infty$ as a bound.`, R`أخذ النهاية في $+\infty$ حدا.`)],
    L(R`<p>$f(x)=1-\frac{2}{x-2}$ est continue et croissante sur $[5;8]$, donc $f([5;8])=[f(5);f(8)]$.</p><p>$f(5)=\frac13$ et $f(8)=\frac46=\frac23$ : $f([5;8])=\left[\frac13;\frac23\right]$.</p>`,
      R`<p>$f(x)=1-\frac{2}{x-2}$ is continuous and increasing on $[5;8]$, so $f([5;8])=[f(5);f(8)]$.</p><p>$f(5)=\frac13$ and $f(8)=\frac46=\frac23$: $f([5;8])=\left[\frac13;\frac23\right]$.</p>`,
      R`<p>$f(x)=1-\frac{2}{x-2}$ متصلة وتزايدية على $[5;8]$، إذن $f([5;8])=[f(5);f(8)]$.</p><p>$f(5)=\frac13$ و$f(8)=\frac46=\frac23$: $f([5;8])=\left[\frac13;\frac23\right]$.</p>`));
})(window.SUITES);
