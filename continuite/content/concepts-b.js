/* La continuité · concepts 5–9: extension by continuity, intervals and operations, composition,
   image of an interval, images under monotone functions. Pre-authored. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── k5 · Prolongement par continuité ───────── */
  S.concepts.k5 = {
    sci: L(
R`<p><strong>Définition.</strong> Soit $f$ définie au voisinage de $x_0$ mais <strong>pas en $x_0$</strong>. Si $\lim\limits_{x\to x_0}f(x)=l$ avec $l\in\mathbb{R}$, la fonction $g$ définie par</p>
<p>$$g(x)=f(x)\ \text{si}\ x\neq x_0,\qquad g(x_0)=l$$</p>
<p>est continue en $x_0$ : c’est le <strong>prolongement par continuité</strong> de $f$ en $x_0$. C’est une nouvelle fonction ($D_g=D_f\cup\{x_0\}$), égale à $f$ partout où $f$ existe.</p>
<p><strong>Condition :</strong> la limite doit exister et être <strong>finie</strong>. Si elle est infinie, ou si les limites à droite et à gauche diffèrent, aucun prolongement n’est possible.</p>
<p><strong>Exemples du cours.</strong> $\frac{x^3-2x^2+3x+6}{x+1}=x^2-3x+6\to10$ en $-1$ ; $\frac{x\sin x}{\cos x-1}\to-2$ en $0$ ; $\frac{|x^2+4x|-3}{x+3}\to2$ en $-3$ (près de $-3$, $x^2+4x<0$) ; $(x-1)\sin\frac{1}{x-1}\to0$ en $1$, car $\left|(x-1)\sin\frac{1}{x-1}\right|\le|x-1|$ (encadrement : propriété « limites et ordre », section absente des fichiers).</p>`,
R`<p><strong>Definition.</strong> Let $f$ be defined near $x_0$ but <strong>not at $x_0$</strong>. If $\lim\limits_{x\to x_0}f(x)=l$ with $l\in\mathbb{R}$, the function $g$ defined by</p>
<p>$$g(x)=f(x)\ \text{if}\ x\neq x_0,\qquad g(x_0)=l$$</p>
<p>is continuous at $x_0$: it is the <strong>extension by continuity</strong> of $f$ at $x_0$. It is a new function ($D_g=D_f\cup\{x_0\}$), equal to $f$ wherever $f$ exists.</p>
<p><strong>Condition:</strong> the limit must exist and be <strong>finite</strong>. If it is infinite, or if the right and left limits differ, no extension is possible.</p>
<p><strong>Examples from the course.</strong> $\frac{x^3-2x^2+3x+6}{x+1}=x^2-3x+6\to10$ at $-1$; $\frac{x\sin x}{\cos x-1}\to-2$ at $0$; $\frac{|x^2+4x|-3}{x+3}\to2$ at $-3$ (near $-3$, $x^2+4x<0$); $(x-1)\sin\frac{1}{x-1}\to0$ at $1$, because $\left|(x-1)\sin\frac{1}{x-1}\right|\le|x-1|$ (a squeeze: the “limits and order” property, from a section missing from the files).</p>`,
R`<p><strong>تعريف.</strong> لتكن $f$ معرفة بجوار $x_0$ لكن <strong>غير معرفة في $x_0$</strong>. إذا كان $\lim\limits_{x\to x_0}f(x)=l$ مع $l\in\mathbb{R}$، فإن الدالة $g$ المعرفة بـ</p>
<p>$$g(x)=f(x)\quad(x\neq x_0),\qquad g(x_0)=l$$</p>
<p>متصلة في $x_0$: إنها <strong>تمديد $f$ بالاتصال</strong> في $x_0$. وهي دالة جديدة ($D_g=D_f\cup\{x_0\}$) تساوي $f$ حيثما كانت $f$ معرفة.</p>
<p><strong>الشرط:</strong> يجب أن تكون النهاية موجودة و<strong>منتهية</strong>. إذا كانت لانهائية، أو إذا اختلفت النهايتان على اليمين وعلى اليسار، فلا تمديد ممكن.</p>
<p><strong>أمثلة الدرس.</strong> $\frac{x^3-2x^2+3x+6}{x+1}=x^2-3x+6\to10$ في $-1$؛ $\frac{x\sin x}{\cos x-1}\to-2$ في $0$؛ $\frac{|x^2+4x|-3}{x+3}\to2$ في $-3$ (قرب $-3$ لدينا $x^2+4x<0$)؛ $(x-1)\sin\frac{1}{x-1}\to0$ في $1$ لأن $\left|(x-1)\sin\frac{1}{x-1}\right|\le|x-1|$ (تأطير: خاصية «النهايات والترتيب» من فقرة غير موجودة في الملفات).</p>`),
    child: L(
R`<p>Imagine un puzzle presque fini : il manque une seule pièce, mais toutes les pièces autour indiquent exactement la forme et la couleur du trou. Le prolongement par continuité, c’est fabriquer <strong>la</strong> pièce qui va là, la seule qui raccorde le dessin.</p>
<p>Si les pièces autour ne sont pas d’accord entre elles (le dessin monte à gauche et descend à droite), ou si le dessin part vers l’infini, aucune pièce ne peut boucher le trou.</p>`,
R`<p>Picture an almost finished jigsaw: one piece is missing, but all the surrounding pieces show exactly the shape and colour of the hole. Extending by continuity means making <strong>the</strong> piece that goes there, the only one that joins up the picture.</p>
<p>If the surrounding pieces disagree (the picture goes up on the left and down on the right), or if the picture shoots off to infinity, no piece can fill the hole.</p>`,
R`<p>تخيل لغزا شبه مكتمل: تنقصه قطعة واحدة، لكن كل القطع المحيطة بها تدل بالضبط على شكل الفراغ ولونه. التمديد بالاتصال هو صنع <strong>القطعة</strong> التي تناسب هذا المكان، الوحيدة التي تصل الرسم.</p>
<p>إذا لم تتفق القطع المحيطة فيما بينها (الرسم يصعد يسارا وينزل يمينا)، أو إذا ذهب الرسم نحو اللانهاية، فلا يمكن لأي قطعة أن تسد الفراغ.</p>`),
    stages: {
      understand: [
        { id: 'k5-u1', difficulty: 1, skill: L('Valeur du prolongement', 'Value of the extension', 'قيمة التمديد'),
          stem: L(R`$f(x)=\dfrac{\sin x}{x}$ n’est pas définie en $0$. Son prolongement par continuité $g$ vérifie :`, R`$f(x)=\dfrac{\sin x}{x}$ is not defined at $0$. Its extension by continuity $g$ satisfies:`, R`$f(x)=\dfrac{\sin x}{x}$ غير معرفة في $0$. تمديدها بالاتصال $g$ يحقق:`),
          options: [
            ok(same('$g(0)=1$')),
            no(same('$g(0)=0$'), L(R`$\sin 0=0$ mais on cherche la limite de $\frac{\sin x}{x}$, qui vaut $1$.`, R`$\sin 0=0$, but we need the limit of $\frac{\sin x}{x}$, which is $1$.`, R`$\sin 0=0$ لكن المطلوب نهاية $\frac{\sin x}{x}$ وهي $1$.`), 'limit-vs-value'),
            no(L(R`Impossible : $f(0)$ n’existe pas`, R`Impossible: $f(0)$ doesn’t exist`, R`مستحيل: $f(0)$ غير موجودة`), L('C’est justement le cas où l’on prolonge : $f$ n’est pas définie en $x_0$ mais a une limite finie.', 'That is exactly when we extend: $f$ is undefined at $x_0$ but has a finite limit.', 'هذه بالضبط حالة التمديد: $f$ غير معرفة في $x_0$ لكن لها نهاية منتهية.'), 'extension-domain'),
            no(L(R`$g(0)$ peut être n’importe quel réel`, R`$g(0)$ can be any real`, R`$g(0)$ يمكن أن يكون أي عدد حقيقي`), L(R`Une seule valeur rend $g$ continue : la limite.`, R`Only one value makes $g$ continuous: the limit.`, R`قيمة واحدة فقط تجعل $g$ متصلة: النهاية.`), 'extension-domain')
          ], answer: 0,
          explanation: L(R`$\lim\limits_{x\to0}\frac{\sin x}{x}=1$ est finie : $g(x)=\frac{\sin x}{x}$ pour $x\neq0$, $g(0)=1$.`, R`$\lim\limits_{x\to0}\frac{\sin x}{x}=1$ is finite: $g(x)=\frac{\sin x}{x}$ for $x\neq0$, $g(0)=1$.`, R`$\lim\limits_{x\to0}\frac{\sin x}{x}=1$ منتهية: $g(x)=\frac{\sin x}{x}$ من أجل $x\neq0$ و$g(0)=1$.`) },
        { id: 'k5-u2', difficulty: 2, skill: L('Existence du prolongement', 'Whether an extension exists', 'وجود التمديد'),
          stem: L(R`Laquelle de ces fonctions est prolongeable par continuité en $0$ ?`, R`Which of these functions can be extended by continuity at $0$?`, R`أي هذه الدوال قابلة للتمديد بالاتصال في $0$؟`),
          options: [
            ok(same(R`$x\mapsto\dfrac{1-\cos x}{x^2}$`)),
            no(same(R`$x\mapsto\dfrac{1}{x^2}$`), L(R`La limite en $0$ est $+\infty$ : pas de réel à mettre en $0$.`, R`The limit at $0$ is $+\infty$: no real number to put at $0$.`, R`النهاية في $0$ هي $+\infty$: لا يوجد عدد حقيقي نضعه في $0$.`), 'extension-domain'),
            no(same(R`$x\mapsto\dfrac{|x|}{x}$`), L(R`Limite $1$ à droite et $-1$ à gauche : aucune valeur ne raccorde les deux côtés.`, R`Limit $1$ on the right and $-1$ on the left: no value joins both sides.`, R`النهاية $1$ على اليمين و$-1$ على اليسار: لا قيمة تصل الجهتين.`), 'extension-domain'),
            no(same(R`$x\mapsto\dfrac{\sin x}{x^2}$`), L(R`$\frac{\sin x}{x^2}=\frac{\sin x}{x}\cdot\frac1x$ tend vers $\pm\infty$.`, R`$\frac{\sin x}{x^2}=\frac{\sin x}{x}\cdot\frac1x$ tends to $\pm\infty$.`, R`$\frac{\sin x}{x^2}=\frac{\sin x}{x}\cdot\frac1x$ يؤول إلى $\pm\infty$.`), 'trig-limit')
          ], answer: 0,
          explanation: L(R`$\frac{1-\cos x}{x^2}\to\frac12$ : on la prolonge en posant $\frac12$ en $0$.`, R`$\frac{1-\cos x}{x^2}\to\frac12$: extend it by setting $\frac12$ at $0$.`, R`$\frac{1-\cos x}{x^2}\to\frac12$: نمددها بوضع $\frac12$ في $0$.`) },
        { id: 'k5-u3', difficulty: 2, skill: L('Nature du prolongement', 'What the extension is', 'طبيعة التمديد'),
          stem: L(R`$x_0\notin D_f$ et $\lim\limits_{x\to x_0}f(x)=l\in\mathbb{R}$. Soit $g$ le prolongement par continuité de $f$ en $x_0$. Quelle affirmation est vraie ?`, R`$x_0\notin D_f$ and $\lim\limits_{x\to x_0}f(x)=l\in\mathbb{R}$. Let $g$ be the extension by continuity of $f$ at $x_0$. Which statement is true?`, R`$x_0\notin D_f$ و$\lim\limits_{x\to x_0}f(x)=l\in\mathbb{R}$. لتكن $g$ تمديد $f$ بالاتصال في $x_0$. أي عبارة صحيحة؟`),
          options: [
            ok(L(R`$g$ est continue en $x_0$ et $g=f$ sur $D_f$.`, R`$g$ is continuous at $x_0$ and $g=f$ on $D_f$.`, R`$g$ متصلة في $x_0$ و$g=f$ على $D_f$.`)),
            no(L(R`$f$ devient continue en $x_0$.`, R`$f$ becomes continuous at $x_0$.`, R`$f$ تصبح متصلة في $x_0$.`), L(R`$f$ n’est toujours pas définie en $x_0$ ; c’est $g$, une autre fonction, qui est continue.`, R`$f$ is still undefined at $x_0$; it is $g$, another function, that is continuous.`, R`$f$ ما تزال غير معرفة في $x_0$؛ الدالة $g$، وهي دالة أخرى، هي المتصلة.`), 'extension-domain'),
            no(L(R`$g$ est continue sur $\mathbb{R}$.`, R`$g$ is continuous on $\mathbb{R}$.`, R`$g$ متصلة على $\mathbb{R}$.`), L(R`Le prolongement ne règle que le point $x_0$ ; ailleurs $g$ a les mêmes défauts que $f$.`, R`The extension only fixes the point $x_0$; elsewhere $g$ has the same defects as $f$.`, R`التمديد لا يعالج إلا النقطة $x_0$؛ وفي غيرها لـ $g$ نفس عيوب $f$.`), 'extension-domain'),
            no(L(R`$l$ vaut nécessairement $0$.`, R`$l$ must be $0$.`, R`$l$ يساوي بالضرورة $0$.`), L(R`$l$ est n’importe quel réel ; par exemple $\frac{\sin x}{x}$ donne $l=1$.`, R`$l$ is any real; for example $\frac{\sin x}{x}$ gives $l=1$.`, R`$l$ أي عدد حقيقي؛ مثلا $\frac{\sin x}{x}$ تعطي $l=1$.`), 'limit-vs-value')
          ], answer: 0,
          explanation: L(R`$g(x_0)=l=\lim\limits_{x\to x_0}g(x)$ : $g$ est continue en $x_0$, et coïncide avec $f$ ailleurs.`, R`$g(x_0)=l=\lim\limits_{x\to x_0}g(x)$: $g$ is continuous at $x_0$ and agrees with $f$ elsewhere.`, R`$g(x_0)=l=\lim\limits_{x\to x_0}g(x)$: $g$ متصلة في $x_0$ وتطابق $f$ في غيرها.`) }
      ],
      apply: [
        { id: 'k5-a1', difficulty: 2, skill: L('Factoriser pour prolonger', 'Factoring to extend', 'التعميل من أجل التمديد'),
          stem: L(R`$f(x)=\dfrac{x^3-2x^2+3x+6}{x+1}$. Quelle valeur faut-il donner en $-1$ pour prolonger $f$ par continuité ?`, R`$f(x)=\dfrac{x^3-2x^2+3x+6}{x+1}$. Which value must be given at $-1$ to extend $f$ by continuity?`, R`$f(x)=\dfrac{x^3-2x^2+3x+6}{x+1}$. ما القيمة التي يجب إعطاؤها في $-1$ لتمديد $f$ بالاتصال؟`),
          options: [
            ok(same('$10$')),
            no(same('$4$'), L(R`$x^2-3x+6$ en $-1$ : $1+3+6=10$ ; attention à $-3\times(-1)=+3$.`, R`$x^2-3x+6$ at $-1$: $1+3+6=10$; careful, $-3\times(-1)=+3$.`, R`$x^2-3x+6$ في $-1$: $1+3+6=10$؛ انتبه: $-3\times(-1)=+3$.`), 'algebra'),
            no(same('$0$'), L(R`Le numérateur s’annule en $-1$, le dénominateur aussi : forme $\frac00$.`, R`The numerator vanishes at $-1$, and so does the denominator: a $\frac00$ form.`, R`البسط ينعدم في $-1$ والمقام كذلك: شكل $\frac00$.`), 'limit-ops'),
            no(L('Aucune : forme $\\frac00$', 'None: a $\\frac00$ form', 'لا شيء: شكل $\\frac00$'), L(R`$x+1$ se simplifie : la limite existe et vaut $10$.`, R`$x+1$ cancels: the limit exists and is $10$.`, R`$x+1$ يختزل: النهاية موجودة وتساوي $10$.`), 'extension-domain')
          ], answer: 0,
          explanation: L(R`$x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$, donc pour $x\neq-1$, $f(x)=x^2-3x+6\to1+3+6=10$.`, R`$x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$, so for $x\neq-1$, $f(x)=x^2-3x+6\to1+3+6=10$.`, R`$x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$، إذن من أجل $x\neq-1$: $f(x)=x^2-3x+6\to1+3+6=10$.`) },
        { id: 'k5-a2', difficulty: 3, skill: L('Valeur absolue près d’un point', 'Absolute value near a point', 'القيمة المطلقة قرب نقطة'),
          stem: L(R`$f(x)=\dfrac{|x^2+4x|-3}{x+3}$. Que vaut le prolongement par continuité de $f$ en $-3$ ?`, R`$f(x)=\dfrac{|x^2+4x|-3}{x+3}$. What is the extension by continuity of $f$ at $-3$ worth there?`, R`$f(x)=\dfrac{|x^2+4x|-3}{x+3}$. ما قيمة تمديد $f$ بالاتصال في $-3$؟`),
          options: [
            ok(same('$2$')),
            no(same('$-2$'), L(R`On obtient $-(x+1)$, et $-(-3+1)=2$ : erreur de signe.`, R`We get $-(x+1)$, and $-(-3+1)=2$: sign slip.`, R`نحصل على $-(x+1)$، و$-(-3+1)=2$: خطأ في الإشارة.`), 'algebra'),
            no(L('Pas de prolongement : limite infinie', 'No extension: infinite limit', 'لا تمديد: نهاية لانهائية'), L(R`C’est ce qu’on trouve en oubliant la valeur absolue ($9-12-3=-6\neq0$). Or près de $-3$, $x^2+4x=x(x+4)<0$, donc $|x^2+4x|=-x^2-4x$ et le numérateur s’annule.`, R`That is what you get by dropping the absolute value ($9-12-3=-6\neq0$). But near $-3$, $x^2+4x=x(x+4)<0$, so $|x^2+4x|=-x^2-4x$ and the numerator vanishes.`, R`هذا ما نجده إذا نسينا القيمة المطلقة ($9-12-3=-6\neq0$). لكن قرب $-3$ لدينا $x^2+4x=x(x+4)<0$، إذن $|x^2+4x|=-x^2-4x$ والبسط ينعدم.`), 'abs-value'),
            no(same('$0$'), L(R`Forme $\frac00$ : il faut simplifier par $x+3$.`, R`A $\frac00$ form: cancel $x+3$ first.`, R`شكل $\frac00$: يجب الاختزال بـ $x+3$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`Pour $x\in\,]-4;0[$ : $|x^2+4x|-3=-x^2-4x-3=-(x+1)(x+3)$, donc $f(x)=-(x+1)\to2$ en $-3$.`, R`For $x\in\,]-4;0[$: $|x^2+4x|-3=-x^2-4x-3=-(x+1)(x+3)$, so $f(x)=-(x+1)\to2$ at $-3$.`, R`من أجل $x\in\,]-4;0[$: $|x^2+4x|-3=-x^2-4x-3=-(x+1)(x+3)$، إذن $f(x)=-(x+1)\to2$ في $-3$.`) }
      ],
      mastery: [
        { id: 'k5-m1', difficulty: 3, skill: L('Facteur nul × fonction bornée', 'Zero factor × bounded function', 'عامل منعدم × دالة محدودة'),
          stem: L(R`$f(x)=(x-1)\sin\dfrac{1}{x-1}$. Que peut-on dire en $1$ ?`, R`$f(x)=(x-1)\sin\dfrac{1}{x-1}$. What can be said at $1$?`, R`$f(x)=(x-1)\sin\dfrac{1}{x-1}$. ماذا يمكن القول في $1$؟`),
          options: [
            ok(L(R`Prolongeable, avec la valeur $0$`, R`It can be extended, with the value $0$`, R`قابلة للتمديد بالقيمة $0$`)),
            no(L(R`Prolongeable, avec la valeur $1$`, R`It can be extended, with the value $1$`, R`قابلة للتمديد بالقيمة $1$`), L(R`$\frac{\sin u}{u}\to1$ vaut quand $u\to0$ ; ici $u=\frac{1}{x-1}\to\infty$.`, R`$\frac{\sin u}{u}\to1$ holds when $u\to0$; here $u=\frac{1}{x-1}\to\infty$.`, R`$\frac{\sin u}{u}\to1$ صحيحة عندما $u\to0$؛ هنا $u=\frac{1}{x-1}\to\infty$.`), 'trig-limit'),
            no(L(R`Non prolongeable : $\sin\frac{1}{x-1}$ n’a pas de limite`, R`Cannot be extended: $\sin\frac{1}{x-1}$ has no limit`, R`غير قابلة للتمديد: $\sin\frac{1}{x-1}$ ليس لها نهاية`), L(R`Un facteur sans limite mais <em>borné</em>, multiplié par un facteur qui tend vers $0$, donne $0$.`, R`A factor with no limit but <em>bounded</em>, times a factor tending to $0$, gives $0$.`, R`عامل بدون نهاية لكنه <em>محدود</em>، مضروب في عامل يؤول إلى $0$، يعطي $0$.`), 'proof-logic'),
            no(L(R`Prolongeable, avec la valeur $-1$`, R`It can be extended, with the value $-1$`, R`قابلة للتمديد بالقيمة $-1$`), L(R`La majoration $|f(x)|\le|x-1|$ force la limite $0$.`, R`The bound $|f(x)|\le|x-1|$ forces the limit to be $0$.`, R`التكبير $|f(x)|\le|x-1|$ يفرض النهاية $0$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$|f(x)|\le|x-1|$ car $|\sin|\le1$. Avec $\alpha=\varepsilon$ : $0<|x-1|<\alpha\Rightarrow|f(x)-0|<\varepsilon$. La limite est $0$ ; on pose $g(1)=0$.`, R`$|f(x)|\le|x-1|$ since $|\sin|\le1$. With $\alpha=\varepsilon$: $0<|x-1|<\alpha\Rightarrow|f(x)-0|<\varepsilon$. The limit is $0$; set $g(1)=0$.`, R`$|f(x)|\le|x-1|$ لأن $|\sin|\le1$. بأخذ $\alpha=\varepsilon$: $0<|x-1|<\alpha\Rightarrow|f(x)-0|<\varepsilon$. النهاية $0$؛ نضع $g(1)=0$.`) },
        { id: 'k5-m2', difficulty: 3, skill: L('Paramètre et prolongement', 'Parameter and extension', 'الوسيط والتمديد'),
          stem: L(R`$f(x)=\dfrac{x^2+mx-6}{x-2}$, $m\in\mathbb{R}$. Pour quelle valeur de $m$ la fonction $f$ est-elle prolongeable par continuité en $2$, et avec quelle valeur ?`, R`$f(x)=\dfrac{x^2+mx-6}{x-2}$, $m\in\mathbb{R}$. For which $m$ can $f$ be extended by continuity at $2$, and with which value?`, R`$f(x)=\dfrac{x^2+mx-6}{x-2}$ حيث $m\in\mathbb{R}$. ما قيمة $m$ التي تجعل $f$ قابلة للتمديد بالاتصال في $2$، وبأي قيمة؟`),
          options: [
            ok(L(R`$m=1$, valeur $5$`, R`$m=1$, value $5$`, R`$m=1$، القيمة $5$`)),
            no(L(R`Pour tout $m$ : il suffit de définir $f(2)$`, R`For every $m$: just define $f(2)$`, R`لكل $m$: يكفي تعريف $f(2)$`), L(R`Si $4+2m-6\neq0$, le quotient tend vers l’infini en $2$ : pas de prolongement.`, R`If $4+2m-6\neq0$, the quotient tends to infinity at $2$: no extension.`, R`إذا كان $4+2m-6\neq0$ فإن الخارج يؤول إلى اللانهاية في $2$: لا تمديد.`), 'extension-domain'),
            no(L(R`$m=1$, valeur $0$`, R`$m=1$, value $0$`, R`$m=1$، القيمة $0$`), L(R`$0$ est la valeur du numérateur en $2$, pas la limite du quotient.`, R`$0$ is the numerator’s value at $2$, not the quotient’s limit.`, R`$0$ هي قيمة البسط في $2$، وليست نهاية الخارج.`), 'limit-vs-value'),
            no(L(R`$m=-1$, valeur $5$`, R`$m=-1$, value $5$`, R`$m=-1$، القيمة $5$`), L(R`Avec $m=-1$ : $4-2-6=-4\neq0$.`, R`With $m=-1$: $4-2-6=-4\neq0$.`, R`مع $m=-1$: $4-2-6=-4\neq0$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Nécessaire : le numérateur s’annule en $2$, soit $4+2m-6=0$, $m=1$. Alors $x^2+x-6=(x-2)(x+3)$ et $f(x)=x+3\to5$.`, R`Necessary: the numerator vanishes at $2$, i.e. $4+2m-6=0$, $m=1$. Then $x^2+x-6=(x-2)(x+3)$ and $f(x)=x+3\to5$.`, R`شرط لازم: ينعدم البسط في $2$، أي $4+2m-6=0$ ومنه $m=1$. حينئذ $x^2+x-6=(x-2)(x+3)$ و$f(x)=x+3\to5$.`) }
      ]
    }
  };

  /* ───────── k6 · Intervalles et opérations ───────── */
  S.concepts.k6 = {
    sci: L(
R`<p><strong>Continuité sur un intervalle.</strong> $f$ est continue sur $]a,b[$ si elle est continue en tout point de $]a,b[$. Elle est continue sur $[a,b]$ si elle est continue sur $]a,b[$, <strong>à droite en $a$</strong> et <strong>à gauche en $b$</strong>. De même pour $[a,b[$ et $]a,b]$. Aux bornes, on ne regarde que le côté intérieur.</p>
<p>Exemple : $f(x)=x-E(x)$ vaut $x-k$ sur $[k,k+1[$ : elle est continue sur $[k,k+1[$, mais pas sur $[k,k+1]$ (en $k+1$, la limite à gauche vaut $1\neq f(k+1)=0$).</p>
<p><strong>Opérations (Prop. 5).</strong> Si $f$ et $g$ sont continues sur $I$ et $k\in\mathbb{R}$ : $f+g$, $kf$, $fg$, $f^n$ et $|f|$ sont continues sur $I$ ; $\frac1g$ et $\frac fg$ le sont si $g$ <strong>ne s’annule pas</strong> sur $I$ ; $\sqrt f$ l’est si $f\ge0$ sur $I$.</p>
<p><strong>Conséquences.</strong> Polynômes, $\sin$, $\cos$ : continus sur $\mathbb{R}$. Fractions rationnelles : continues sur chaque intervalle de leur domaine. $\tan$ : continue sur chaque $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$. Exemple : $\frac{\sqrt{x-2}}{4-x}$ est continue sur $[2;4[$ et sur $]4;+\infty[$.</p>
<p><strong>Attention :</strong> ces règles sont suffisantes, pas nécessaires. $|f|$ peut être continue sans que $f$ le soit.</p>`,
R`<p><strong>Continuity on an interval.</strong> $f$ is continuous on $]a,b[$ if it is continuous at every point of $]a,b[$. It is continuous on $[a,b]$ if it is continuous on $]a,b[$, <strong>right-continuous at $a$</strong> and <strong>left-continuous at $b$</strong>. Likewise for $[a,b[$ and $]a,b]$. At the endpoints, only the inner side counts.</p>
<p>Example: $f(x)=x-E(x)$ equals $x-k$ on $[k,k+1[$: it is continuous on $[k,k+1[$ but not on $[k,k+1]$ (at $k+1$ the left limit is $1\neq f(k+1)=0$).</p>
<p><strong>Operations (Prop. 5).</strong> If $f$ and $g$ are continuous on $I$ and $k\in\mathbb{R}$: $f+g$, $kf$, $fg$, $f^n$ and $|f|$ are continuous on $I$; $\frac1g$ and $\frac fg$ are if $g$ <strong>never vanishes</strong> on $I$; $\sqrt f$ is if $f\ge0$ on $I$.</p>
<p><strong>Consequences.</strong> Polynomials, $\sin$, $\cos$: continuous on $\mathbb{R}$. Rational functions: continuous on each interval of their domain. $\tan$: continuous on each $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$. Example: $\frac{\sqrt{x-2}}{4-x}$ is continuous on $[2;4[$ and on $]4;+\infty[$.</p>
<p><strong>Careful:</strong> these rules are sufficient, not necessary. $|f|$ can be continuous without $f$ being so.</p>`,
R`<p><strong>الاتصال على مجال.</strong> $f$ متصلة على $]a,b[$ إذا كانت متصلة في كل نقطة من $]a,b[$. وهي متصلة على $[a,b]$ إذا كانت متصلة على $]a,b[$ و<strong>على اليمين في $a$</strong> و<strong>على اليسار في $b$</strong>. وبالمثل بالنسبة لـ $[a,b[$ و$]a,b]$. في الأطراف لا ننظر إلا إلى الجهة الداخلية.</p>
<p>مثال: $f(x)=x-E(x)$ تساوي $x-k$ على $[k,k+1[$: فهي متصلة على $[k,k+1[$ لكنها غير متصلة على $[k,k+1]$ (في $k+1$ النهاية على اليسار $1\neq f(k+1)=0$).</p>
<p><strong>العمليات (الخاصية 5).</strong> إذا كانت $f$ و$g$ متصلتين على $I$ و$k\in\mathbb{R}$: فإن $f+g$ و$kf$ و$fg$ و$f^n$ و$|f|$ متصلة على $I$؛ و$\frac1g$ و$\frac fg$ متصلتان إذا كانت $g$ <strong>لا تنعدم</strong> على $I$؛ و$\sqrt f$ متصلة إذا كان $f\ge0$ على $I$.</p>
<p><strong>نتائج.</strong> الحدوديات و$\sin$ و$\cos$ متصلة على $\mathbb{R}$. الدوال الجذرية متصلة على كل مجال من مجموعة تعريفها. $\tan$ متصلة على كل مجال $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$. مثال: $\frac{\sqrt{x-2}}{4-x}$ متصلة على $[2;4[$ وعلى $]4;+\infty[$.</p>
<p><strong>انتبه:</strong> هذه القواعد كافية وليست لازمة. قد تكون $|f|$ متصلة دون أن تكون $f$ كذلك.</p>`),
    child: L(
R`<p>Une route est praticable sur tout un tronçon si chaque point du tronçon est praticable. Aux portails d’entrée et de sortie (les bornes), on ne vérifie que le côté qui est <strong>dans</strong> le tronçon : ce qui se passe dehors ne nous regarde pas.</p>
<p>Et quand on assemble des routes praticables (on les additionne, on les multiplie…), on obtient encore une route praticable, sauf si on divise par une route qui passe par zéro : là, il y a un trou.</p>`,
R`<p>A road is drivable along a whole stretch if every point of the stretch is drivable. At the entry and exit gates (the endpoints), you only check the side that is <strong>inside</strong> the stretch: what happens outside is none of our business.</p>
<p>And when you combine drivable roads (add them, multiply them…), you still get a drivable road, unless you divide by a road that passes through zero: there, there’s a hole.</p>`,
R`<p>تكون الطريق صالحة للسير على مقطع كامل إذا كانت كل نقطة من المقطع صالحة. وعند بوابتي الدخول والخروج (الأطراف) لا نتحقق إلا من الجهة التي توجد <strong>داخل</strong> المقطع: ما يقع خارجه لا يعنينا.</p>
<p>وعندما نجمع طرقا صالحة (نجمعها، نضربها…) نحصل على طريق صالحة، إلا إذا قسمنا على طريق تمر من الصفر: هناك توجد حفرة.</p>`),
    stages: {
      understand: [
        { id: 'k6-u1', difficulty: 1, skill: L('Continuité sur un segment', 'Continuity on a segment', 'الاتصال على قطعة'),
          stem: L(R`$f$ est continue sur $[a,b]$ signifie :`, R`$f$ is continuous on $[a,b]$ means:`, R`$f$ متصلة على $[a,b]$ تعني:`),
          options: [
            ok(L(R`continue sur $]a,b[$, à droite en $a$, à gauche en $b$`, R`continuous on $]a,b[$, right-continuous at $a$, left-continuous at $b$`, R`متصلة على $]a,b[$، وعلى اليمين في $a$، وعلى اليسار في $b$`)),
            no(L(R`continue sur $]a,b[$ et continue (des deux côtés) en $a$ et en $b$`, R`continuous on $]a,b[$ and (two-sided) continuous at $a$ and $b$`, R`متصلة على $]a,b[$ ومتصلة (من الجهتين) في $a$ وفي $b$`), L(R`$f$ peut ne pas être définie hors de $[a,b]$ : seule la continuité du côté intérieur est demandée.`, R`$f$ may be undefined outside $[a,b]$: only continuity from the inner side is required.`, R`قد لا تكون $f$ معرفة خارج $[a,b]$: المطلوب فقط الاتصال من الجهة الداخلية.`), 'endpoint'),
            no(L(R`continue sur $]a,b[$ seulement`, R`continuous on $]a,b[$ only`, R`متصلة على $]a,b[$ فقط`), L(R`Les bornes comptent : $x-E(x)$ est continue sur $]0;1[$ mais pas sur $[0;1]$.`, R`The endpoints count: $x-E(x)$ is continuous on $]0;1[$ but not on $[0;1]$.`, R`الأطراف مهمة: $x-E(x)$ متصلة على $]0;1[$ لكنها غير متصلة على $[0;1]$.`), 'endpoint'),
            no(L(R`continue sur $]a,b[$ et définie en $a$ et $b$`, R`continuous on $]a,b[$ and defined at $a$ and $b$`, R`متصلة على $]a,b[$ ومعرفة في $a$ و$b$`), L(R`Définie ne veut pas dire continue.`, R`Defined does not mean continuous.`, R`كونها معرفة لا يعني أنها متصلة.`), 'defined-not-continuous')
          ], answer: 0,
          explanation: L(R`Définition 5 : continuité en tout point intérieur, puis continuité à droite en $a$ et à gauche en $b$.`, R`Definition 5: continuity at every interior point, then right-continuity at $a$ and left-continuity at $b$.`, R`التعريف 5: الاتصال في كل نقطة داخلية، ثم الاتصال على اليمين في $a$ وعلى اليسار في $b$.`) },
        { id: 'k6-u2', difficulty: 2, skill: L(R`Intervalles et $E(x)$`, R`Intervals and $E(x)$`, R`المجالات و$E(x)$`),
          stem: L(R`$g(x)=x-E(x)$. Sur lequel de ces intervalles $g$ est-elle continue ?`, R`$g(x)=x-E(x)$. On which of these intervals is $g$ continuous?`, R`$g(x)=x-E(x)$. على أي هذه المجالات تكون $g$ متصلة؟`),
          options: [
            ok(same('$[1;2[$')),
            no(same('$[1;2]$'), L(R`En $2$ : $g(2)=0$ mais la limite à gauche vaut $1$.`, R`At $2$: $g(2)=0$ but the left limit is $1$.`, R`في $2$: $g(2)=0$ لكن النهاية على اليسار $1$.`), 'floor-function'),
            no(same('$]0;2[$'), L(R`$1$ est intérieur : il faudrait la continuité des deux côtés, or à gauche la limite vaut $1\neq g(1)=0$.`, R`$1$ is interior: two-sided continuity would be needed, but on the left the limit is $1\neq g(1)=0$.`, R`$1$ نقطة داخلية: يلزم الاتصال من الجهتين، لكن النهاية على اليسار $1\neq g(1)=0$.`), 'floor-function'),
            no(same('$[0;1]$'), L(R`En $1$ (borne droite) il faut la continuité à gauche : $\lim\limits_{x\to1^-}g(x)=1\neq0$.`, R`At $1$ (right endpoint) left-continuity is needed: $\lim\limits_{x\to1^-}g(x)=1\neq0$.`, R`في $1$ (الطرف الأيمن) يلزم الاتصال على اليسار: $\lim\limits_{x\to1^-}g(x)=1\neq0$.`), 'endpoint')
          ], answer: 0,
          explanation: L(R`Sur $[1;2[$, $g(x)=x-1$ : polynomiale, donc continue, et continue à droite en $1$.`, R`On $[1;2[$, $g(x)=x-1$: polynomial, hence continuous, and right-continuous at $1$.`, R`على $[1;2[$ لدينا $g(x)=x-1$: حدودية، إذن متصلة، ومتصلة على اليمين في $1$.`) },
        { id: 'k6-u3', difficulty: 2, skill: L('Conditions des opérations', 'Conditions on operations', 'شروط العمليات'),
          stem: L(R`$f$ et $g$ sont continues sur $I$. Laquelle de ces fonctions n’est <strong>pas toujours</strong> continue sur $I$ ?`, R`$f$ and $g$ are continuous on $I$. Which of these functions is <strong>not always</strong> continuous on $I$?`, R`$f$ و$g$ متصلتان على $I$. أي هذه الدوال <strong>ليست دائما</strong> متصلة على $I$؟`),
          options: [
            ok(same(R`$\dfrac fg$`)),
            no(same('$f+g$'), L('Toujours continue (Prop. 5).', 'Always continuous (Prop. 5).', 'متصلة دائما (الخاصية 5).'), 'limit-ops'),
            no(same('$|f|$'), L('Toujours continue (Prop. 5).', 'Always continuous (Prop. 5).', 'متصلة دائما (الخاصية 5).'), 'limit-ops'),
            no(same('$f\\cdot g$'), L('Toujours continue (Prop. 5).', 'Always continuous (Prop. 5).', 'متصلة دائما (الخاصية 5).'), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac fg$ exige que $g$ ne s’annule pas sur $I$ ; sinon elle n’est même pas définie partout sur $I$.`, R`$\frac fg$ requires $g$ to never vanish on $I$; otherwise it isn’t even defined everywhere on $I$.`, R`$\frac fg$ تتطلب ألا تنعدم $g$ على $I$؛ وإلا فهي ليست حتى معرفة في كل $I$.`) }
      ],
      apply: [
        { id: 'k6-a1', difficulty: 2, skill: L('Ensemble de continuité', 'Set of continuity', 'مجموعة الاتصال'),
          stem: L(R`Sur quel ensemble $f(x)=\dfrac{\sqrt{4-x^2}}{x-1}$ est-elle continue ?`, R`On which set is $f(x)=\dfrac{\sqrt{4-x^2}}{x-1}$ continuous?`, R`على أي مجموعة تكون $f(x)=\dfrac{\sqrt{4-x^2}}{x-1}$ متصلة؟`),
          options: [
            ok(same(R`$[-2;1[\,\cup\,]1;2]$`)),
            no(same(R`$]-2;1[\,\cup\,]1;2[$`), L(R`En $\pm2$, $\sqrt{4-x^2}$ est continue du côté intérieur : les bornes sont incluses.`, R`At $\pm2$, $\sqrt{4-x^2}$ is continuous from the inner side: the endpoints are included.`, R`في $\pm2$ الدالة $\sqrt{4-x^2}$ متصلة من الجهة الداخلية: الأطراف مضمنة.`), 'endpoint'),
            no(same('$[-2;2]$'), L(R`Le dénominateur s’annule en $1$.`, R`The denominator vanishes at $1$.`, R`المقام ينعدم في $1$.`), 'limit-ops'),
            no(same(R`$]-\infty;-2]\cup[2;+\infty[$`), L(R`Erreur de signe : $4-x^2\ge0\iff-2\le x\le2$.`, R`Sign slip: $4-x^2\ge0\iff-2\le x\le2$.`, R`خطأ في الإشارة: $4-x^2\ge0\iff-2\le x\le2$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\sqrt{4-x^2}$ est continue sur $[-2;2]$ (où $4-x^2\ge0$), $x-1$ est continue et ne s’annule pas sur $[-2;1[$ ni sur $]1;2]$.`, R`$\sqrt{4-x^2}$ is continuous on $[-2;2]$ (where $4-x^2\ge0$); $x-1$ is continuous and non-zero on $[-2;1[$ and on $]1;2]$.`, R`$\sqrt{4-x^2}$ متصلة على $[-2;2]$ (حيث $4-x^2\ge0$)، و$x-1$ متصلة ولا تنعدم على $[-2;1[$ ولا على $]1;2]$.`) },
        { id: 'k6-a2', difficulty: 3, skill: L(R`Produit avec $E(x)$`, R`Product with $E(x)$`, R`جداء مع $E(x)$`),
          stem: L(R`Étudier la continuité de $f(x)=x\,E(x)$ sur $[0;2]$.`, R`Study the continuity of $f(x)=x\,E(x)$ on $[0;2]$.`, R`ادرس اتصال $f(x)=x\,E(x)$ على $[0;2]$.`),
          options: [
            ok(L(R`Continue sur $[0;1[$ et sur $[1;2[$, mais pas sur $[0;2]$`, R`Continuous on $[0;1[$ and on $[1;2[$, but not on $[0;2]$`, R`متصلة على $[0;1[$ وعلى $[1;2[$ لكنها غير متصلة على $[0;2]$`)),
            no(L(R`Continue sur $[0;2]$, produit de deux fonctions…`, R`Continuous on $[0;2]$, as a product of two functions…`, R`متصلة على $[0;2]$ لأنها جداء دالتين…`), L(R`$E$ n’est pas continue sur $[0;2]$ : la règle du produit ne s’applique pas.`, R`$E$ is not continuous on $[0;2]$: the product rule doesn’t apply.`, R`$E$ غير متصلة على $[0;2]$: قاعدة الجداء لا تطبق.`), 'floor-function'),
            no(L(R`Discontinue en $0$ à cause de $E$`, R`Discontinuous at $0$ because of $E$`, R`غير متصلة في $0$ بسبب $E$`), L(R`Sur $[0;1[$, $f=0$ : continue à droite en $0$, ce qui suffit à une borne.`, R`On $[0;1[$, $f=0$: right-continuous at $0$, which is enough at an endpoint.`, R`على $[0;1[$ لدينا $f=0$: متصلة على اليمين في $0$، وهذا يكفي في طرف.`), 'endpoint'),
            no(L(R`Continue sur $[0;2[$, seul le point $2$ pose problème`, R`Continuous on $[0;2[$, only the point $2$ is a problem`, R`متصلة على $[0;2[$، والنقطة $2$ وحدها تطرح مشكلا`), L(R`En $1$ aussi : limite à gauche $0$, $f(1)=1$.`, R`At $1$ as well: left limit $0$, $f(1)=1$.`, R`في $1$ أيضا: النهاية على اليسار $0$ و$f(1)=1$.`), 'floor-function')
          ], answer: 0,
          explanation: L(R`$f=0$ sur $[0;1[$, $f(x)=x$ sur $[1;2[$, $f(2)=4$. En $1$ : $\lim\limits_{x\to1^-}f=0\neq1$. En $2$ : $\lim\limits_{x\to2^-}f=2\neq4$.`, R`$f=0$ on $[0;1[$, $f(x)=x$ on $[1;2[$, $f(2)=4$. At $1$: $\lim\limits_{x\to1^-}f=0\neq1$. At $2$: $\lim\limits_{x\to2^-}f=2\neq4$.`, R`$f=0$ على $[0;1[$ و$f(x)=x$ على $[1;2[$ و$f(2)=4$. في $1$: $\lim\limits_{x\to1^-}f=0\neq1$. في $2$: $\lim\limits_{x\to2^-}f=2\neq4$.`) }
      ],
      mastery: [
        { id: 'k6-m1', difficulty: 3, skill: L('Recoller deux intervalles', 'Gluing two intervals', 'لصق مجالين'),
          stem: L('Laquelle de ces affirmations est vraie ?', 'Which of these statements is true?', 'أي هذه العبارات صحيحة؟'),
          options: [
            ok(L(R`Continue sur $[a,b]$ et sur $[b,c]$ $\Rightarrow$ continue sur $[a,c]$.`, R`Continuous on $[a,b]$ and on $[b,c]$ $\Rightarrow$ continuous on $[a,c]$.`, R`متصلة على $[a,b]$ وعلى $[b,c]$ $\Leftarrow$ متصلة على $[a,c]$.`)),
            no(L(R`Continue sur $[a,b[$ et sur $[b,c]$ $\Rightarrow$ continue sur $[a,c]$.`, R`Continuous on $[a,b[$ and on $[b,c]$ $\Rightarrow$ continuous on $[a,c]$.`, R`متصلة على $[a,b[$ وعلى $[b,c]$ $\Leftarrow$ متصلة على $[a,c]$.`), L(R`La continuité à gauche en $b$ manque : $E$ est continue sur $[0;1[$ et sur $[1;2[$, mais pas sur $[0;2[$.`, R`Left-continuity at $b$ is missing: $E$ is continuous on $[0;1[$ and on $[1;2[$ but not on $[0;2[$.`, R`ينقص الاتصال على اليسار في $b$: $E$ متصلة على $[0;1[$ وعلى $[1;2[$ لكنها غير متصلة على $[0;2[$.`), 'endpoint'),
            no(L(R`Continue sur $]a,b[$ et $]b,c[$, et définie en $b$ $\Rightarrow$ continue sur $]a,c[$.`, R`Continuous on $]a,b[$ and $]b,c[$, and defined at $b$ $\Rightarrow$ continuous on $]a,c[$.`, R`متصلة على $]a,b[$ و$]b,c[$ ومعرفة في $b$ $\Leftarrow$ متصلة على $]a,c[$.`), L(R`Rien n’est dit sur la limite en $b$ ; par exemple $\frac{|x|}{x}$ prolongée par $0$ en $0$.`, R`Nothing is said about the limit at $b$; e.g. $\frac{|x|}{x}$ given the value $0$ at $0$.`, R`لا شيء يقال عن النهاية في $b$؛ مثلا $\frac{|x|}{x}$ مع القيمة $0$ في $0$.`), 'defined-not-continuous'),
            no(L(R`$|f|$ continue sur $I$ $\Rightarrow$ $f$ continue sur $I$.`, R`$|f|$ continuous on $I$ $\Rightarrow$ $f$ continuous on $I$.`, R`$|f|$ متصلة على $I$ $\Leftarrow$ $f$ متصلة على $I$.`), L(R`Contre-exemple : $f=1$ sur $[0;+\infty[$, $f=-1$ sur $]-\infty;0[$ : $|f|=1$ est continue, $f$ ne l’est pas en $0$.`, R`Counterexample: $f=1$ on $[0;+\infty[$, $f=-1$ on $]-\infty;0[$: $|f|=1$ is continuous, $f$ is not at $0$.`, R`مثال مضاد: $f=1$ على $[0;+\infty[$ و$f=-1$ على $]-\infty;0[$: $|f|=1$ متصلة و$f$ غير متصلة في $0$.`), 'sufficient-necessary')
          ], answer: 0,
          explanation: L(R`En $b$ : la continuité sur $[a,b]$ donne la continuité à gauche, celle sur $[b,c]$ la continuité à droite, avec la même valeur $f(b)$. Donc $f$ est continue en $b$, et partout ailleurs.`, R`At $b$: continuity on $[a,b]$ gives left-continuity, continuity on $[b,c]$ gives right-continuity, with the same value $f(b)$. So $f$ is continuous at $b$, and everywhere else.`, R`في $b$: الاتصال على $[a,b]$ يعطي الاتصال على اليسار، والاتصال على $[b,c]$ يعطي الاتصال على اليمين، بنفس القيمة $f(b)$. إذن $f$ متصلة في $b$ وفي كل مكان آخر.`) },
        { id: 'k6-m2', difficulty: 3, skill: L('Tangente : intervalles de continuité', 'Tangent: intervals of continuity', 'الظل: مجالات الاتصال'),
          stem: L(R`La fonction $x\mapsto\dfrac{1}{\tan x}$ est continue sur :`, R`The function $x\mapsto\dfrac{1}{\tan x}$ is continuous on:`, R`الدالة $x\mapsto\dfrac{1}{\tan x}$ متصلة على:`),
          options: [
            ok(L(R`chaque intervalle $\left]k\frac{\pi}{2},(k+1)\frac{\pi}{2}\right[$, $k\in\mathbb{Z}$`, R`each interval $\left]k\frac{\pi}{2},(k+1)\frac{\pi}{2}\right[$, $k\in\mathbb{Z}$`, R`كل مجال $\left]k\frac{\pi}{2},(k+1)\frac{\pi}{2}\right[$ حيث $k\in\mathbb{Z}$`)),
            no(L(R`chaque intervalle $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$`, R`each interval $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$`, R`كل مجال $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$`), L(R`Ces intervalles contiennent les $k\pi$, où $\tan$ s’annule : on ne peut pas diviser.`, R`These intervals contain the $k\pi$, where $\tan$ vanishes: we can’t divide there.`, R`هذه المجالات تحتوي على $k\pi$ حيث ينعدم $\tan$: لا يمكن القسمة.`), 'limit-ops'),
            no(L(R`chaque intervalle $]k\pi,(k+1)\pi[$`, R`each interval $]k\pi,(k+1)\pi[$`, R`كل مجال $]k\pi,(k+1)\pi[$`), L(R`$\tan$ n’existe pas en $\frac{\pi}{2}+k\pi$, qui est dans ces intervalles.`, R`$\tan$ doesn’t exist at $\frac{\pi}{2}+k\pi$, which lies inside these intervals.`, R`$\tan$ غير معرفة في $\frac{\pi}{2}+k\pi$ الموجودة داخل هذه المجالات.`), 'composite-domain'),
            no(same(R`$\mathbb{R}^*$`), L(R`Il manque toutes les valeurs interdites $k\frac{\pi}{2}$, pas seulement $0$.`, R`All the forbidden values $k\frac{\pi}{2}$ are missing, not just $0$.`, R`تنقص كل القيم الممنوعة $k\frac{\pi}{2}$، وليس $0$ وحده.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Il faut $\tan x$ défini ($x\neq\frac{\pi}{2}+k\pi$) et non nul ($x\neq k\pi$) : on retire tous les multiples de $\frac{\pi}{2}$. Sur chaque intervalle restant, c’est un quotient de fonctions continues à dénominateur non nul.`, R`We need $\tan x$ defined ($x\neq\frac{\pi}{2}+k\pi$) and non-zero ($x\neq k\pi$): remove every multiple of $\frac{\pi}{2}$. On each remaining interval it is a quotient of continuous functions with non-zero denominator.`, R`يلزم أن يكون $\tan x$ معرفا ($x\neq\frac{\pi}{2}+k\pi$) وغير منعدم ($x\neq k\pi$): نحذف كل مضاعفات $\frac{\pi}{2}$. على كل مجال متبق نحصل على خارج دالتين متصلتين مقامه غير منعدم.`) }
      ]
    }
  };

  /* ───────── k7 · Composée ───────── */
  S.concepts.k7 = {
    sci: L(
R`<p><strong>Prop. 6.</strong> Si $f$ est continue en $x_0$ et $g$ continue en $f(x_0)$, alors $g\circ f$ est continue en $x_0$.</p>
<p><strong>Corollaire.</strong> Si $f$ est continue sur $I$, $g$ continue sur $J$ et $f(I)\subset J$, alors $g\circ f$ est continue sur $I$. Exemples : $\sqrt{\frac{x-3}{x+2}}$ est continue sur $]-\infty;-2[$ et sur $[3;+\infty[$ ; $\cos\sqrt{x^2+1}$ et $\sqrt{1-\sin x}$ sur $\mathbb{R}$ ; $\cos(\tan^2x)$ sur chaque intervalle où $\tan$ est définie.</p>
<p><strong>Prop. 7 (limite d’une composée).</strong> Si $\lim\limits_{x\to x_0}f(x)=l$ et si $g$ est <strong>continue en $l$</strong>, alors</p>
<p>$$\lim_{x\to x_0}g(f(x))=g(l).$$</p>
<p>Valable aussi à droite, à gauche et en $\pm\infty$. Exemples : $\lim\limits_{x\to0}\tan\left(\frac{\pi\sin x}{3x}\right)=\tan\frac{\pi}{3}=\sqrt3$ ; $\lim\limits_{x\to-\infty}\cos\left(\frac{\pi x+1}{x+2}\right)=\cos\pi=-1$ ; $\lim\limits_{x\to+\infty}\cos\left(\sin\frac1x\right)=\cos0=1$.</p>
<p><strong>L’hypothèse compte :</strong> avec $g=E$ (non continue en $1$) et $f(x)=1-x^2$ : $f(x)\to1$ en $0$ mais $E(1-x^2)=0$ pour $0<|x|<1$, donc la limite vaut $0\neq E(1)$.</p>`,
R`<p><strong>Prop. 6.</strong> If $f$ is continuous at $x_0$ and $g$ is continuous at $f(x_0)$, then $g\circ f$ is continuous at $x_0$.</p>
<p><strong>Corollary.</strong> If $f$ is continuous on $I$, $g$ continuous on $J$ and $f(I)\subset J$, then $g\circ f$ is continuous on $I$. Examples: $\sqrt{\frac{x-3}{x+2}}$ is continuous on $]-\infty;-2[$ and on $[3;+\infty[$; $\cos\sqrt{x^2+1}$ and $\sqrt{1-\sin x}$ on $\mathbb{R}$; $\cos(\tan^2x)$ on each interval where $\tan$ is defined.</p>
<p><strong>Prop. 7 (limit of a composition).</strong> If $\lim\limits_{x\to x_0}f(x)=l$ and $g$ is <strong>continuous at $l$</strong>, then</p>
<p>$$\lim_{x\to x_0}g(f(x))=g(l).$$</p>
<p>Also valid on the right, on the left and at $\pm\infty$. Examples: $\lim\limits_{x\to0}\tan\left(\frac{\pi\sin x}{3x}\right)=\tan\frac{\pi}{3}=\sqrt3$; $\lim\limits_{x\to-\infty}\cos\left(\frac{\pi x+1}{x+2}\right)=\cos\pi=-1$; $\lim\limits_{x\to+\infty}\cos\left(\sin\frac1x\right)=\cos0=1$.</p>
<p><strong>The hypothesis matters:</strong> with $g=E$ (not continuous at $1$) and $f(x)=1-x^2$: $f(x)\to1$ at $0$ but $E(1-x^2)=0$ for $0<|x|<1$, so the limit is $0\neq E(1)$.</p>`,
R`<p><strong>الخاصية 6.</strong> إذا كانت $f$ متصلة في $x_0$ و$g$ متصلة في $f(x_0)$ فإن $g\circ f$ متصلة في $x_0$.</p>
<p><strong>نتيجة.</strong> إذا كانت $f$ متصلة على $I$ و$g$ متصلة على $J$ و$f(I)\subset J$ فإن $g\circ f$ متصلة على $I$. أمثلة: $\sqrt{\frac{x-3}{x+2}}$ متصلة على $]-\infty;-2[$ وعلى $[3;+\infty[$؛ و$\cos\sqrt{x^2+1}$ و$\sqrt{1-\sin x}$ على $\mathbb{R}$؛ و$\cos(\tan^2x)$ على كل مجال يكون فيه $\tan$ معرفا.</p>
<p><strong>الخاصية 7 (نهاية مركب).</strong> إذا كان $\lim\limits_{x\to x_0}f(x)=l$ وكانت $g$ <strong>متصلة في $l$</strong> فإن</p>
<p>$$\lim_{x\to x_0}g(f(x))=g(l).$$</p>
<p>وتبقى صالحة على اليمين وعلى اليسار وفي $\pm\infty$. أمثلة: $\lim\limits_{x\to0}\tan\left(\frac{\pi\sin x}{3x}\right)=\tan\frac{\pi}{3}=\sqrt3$؛ $\lim\limits_{x\to-\infty}\cos\left(\frac{\pi x+1}{x+2}\right)=\cos\pi=-1$؛ $\lim\limits_{x\to+\infty}\cos\left(\sin\frac1x\right)=\cos0=1$.</p>
<p><strong>الفرضية مهمة:</strong> مع $g=E$ (غير متصلة في $1$) و$f(x)=1-x^2$: لدينا $f(x)\to1$ في $0$ لكن $E(1-x^2)=0$ من أجل $0<|x|<1$، إذن النهاية $0\neq E(1)$.</p>`),
    child: L(
R`<p>Pense à une chaîne de deux machines : la première transforme $x$ en $f(x)$, la seconde transforme le résultat en $g(f(x))$. Si chaque machine est « douce » (un petit changement à l’entrée donne un petit changement à la sortie), la chaîne entière est douce.</p>
<p>Mais la seconde machine doit être douce <strong>à l’endroit précis</strong> où arrive le résultat de la première. Si elle a un cran à cet endroit (comme $E$ en $1$), même une entrée qui s’approche tout doucement peut faire sauter la sortie.</p>`,
R`<p>Think of a chain of two machines: the first turns $x$ into $f(x)$, the second turns that result into $g(f(x))$. If each machine is “smooth” (a small change in the input gives a small change in the output), the whole chain is smooth.</p>
<p>But the second machine must be smooth <strong>at the exact spot</strong> where the first machine’s output lands. If it has a notch there (like $E$ at $1$), even an input creeping up gently can make the output jump.</p>`,
R`<p>فكر في سلسلة من آلتين: الأولى تحول $x$ إلى $f(x)$، والثانية تحول النتيجة إلى $g(f(x))$. إذا كانت كل آلة «سلسة» (تغيير صغير في المدخل يعطي تغييرا صغيرا في المخرج)، فالسلسلة كلها سلسة.</p>
<p>لكن يجب أن تكون الآلة الثانية سلسة <strong>في المكان بالضبط</strong> الذي تصل إليه نتيجة الأولى. إذا كان فيها شق هناك (مثل $E$ في $1$)، فحتى مدخل يقترب بلطف قد يجعل المخرج يقفز.</p>`),
    stages: {
      understand: [
        { id: 'k7-u1', difficulty: 1, skill: L('Hypothèses de la Prop. 6', 'Hypotheses of Prop. 6', 'فرضيات الخاصية 6'),
          stem: L(R`Pour conclure que $g\circ f$ est continue en $x_0$, il suffit que :`, R`To conclude that $g\circ f$ is continuous at $x_0$, it is enough that:`, R`لنستنتج أن $g\circ f$ متصلة في $x_0$ يكفي أن:`),
          options: [
            ok(L(R`$f$ soit continue en $x_0$ et $g$ continue en $f(x_0)$`, R`$f$ is continuous at $x_0$ and $g$ is continuous at $f(x_0)$`, R`تكون $f$ متصلة في $x_0$ و$g$ متصلة في $f(x_0)$`)),
            no(L(R`$f$ et $g$ soient continues en $x_0$`, R`$f$ and $g$ are continuous at $x_0$`, R`تكون $f$ و$g$ متصلتين في $x_0$`), L(R`$g$ est évaluée en $f(x)$, près de $f(x_0)$, pas près de $x_0$.`, R`$g$ is evaluated at $f(x)$, near $f(x_0)$, not near $x_0$.`, R`$g$ تحسب في $f(x)$، قرب $f(x_0)$، وليس قرب $x_0$.`), 'composite-domain'),
            no(L(R`$g$ soit continue en $x_0$ et $f$ continue en $g(x_0)$`, R`$g$ is continuous at $x_0$ and $f$ is continuous at $g(x_0)$`, R`تكون $g$ متصلة في $x_0$ و$f$ متصلة في $g(x_0)$`), L(R`C’est la condition pour $f\circ g$, pas pour $g\circ f$.`, R`That is the condition for $f\circ g$, not $g\circ f$.`, R`هذا شرط $f\circ g$ وليس $g\circ f$.`), 'composite-domain'),
            no(L(R`$g$ soit continue en $f(x_0)$`, R`$g$ is continuous at $f(x_0)$`, R`تكون $g$ متصلة في $f(x_0)$`), L(R`Il faut aussi $f$ continue en $x_0$ ; sinon $f(x)$ peut ne pas s’approcher de $f(x_0)$.`, R`$f$ must also be continuous at $x_0$; otherwise $f(x)$ need not approach $f(x_0)$.`, R`يلزم أيضا أن تكون $f$ متصلة في $x_0$؛ وإلا فقد لا يقترب $f(x)$ من $f(x_0)$.`), 'composite-domain')
          ], answer: 0,
          explanation: L(R`Quand $x\to x_0$, $f(x)\to f(x_0)$ (continuité de $f$), puis $g(f(x))\to g(f(x_0))$ (continuité de $g$ en $f(x_0)$).`, R`As $x\to x_0$, $f(x)\to f(x_0)$ (continuity of $f$), then $g(f(x))\to g(f(x_0))$ (continuity of $g$ at $f(x_0)$).`, R`عندما $x\to x_0$ لدينا $f(x)\to f(x_0)$ (اتصال $f$)، ثم $g(f(x))\to g(f(x_0))$ (اتصال $g$ في $f(x_0)$).`) },
        { id: 'k7-u2', difficulty: 2, skill: L('Limite d’une composée', 'Limit of a composition', 'نهاية مركب'),
          stem: same(R`$\lim\limits_{x\to0}\tan\left(\dfrac{\pi\sin x}{3x}\right)=\ ?$`),
          options: [
            ok(same(R`$\sqrt3$`)),
            no(same(R`$\frac{\sqrt3}{3}$`), L(R`$\frac{\sqrt3}{3}=\tan\frac{\pi}{6}$ ; ici l’intérieur tend vers $\frac{\pi}{3}$.`, R`$\frac{\sqrt3}{3}=\tan\frac{\pi}{6}$; here the inside tends to $\frac{\pi}{3}$.`, R`$\frac{\sqrt3}{3}=\tan\frac{\pi}{6}$؛ هنا يؤول ما بالداخل إلى $\frac{\pi}{3}$.`), 'algebra'),
            no(same('$0$'), L(R`$\sin x\to0$, mais l’intérieur est $\frac{\pi}{3}\cdot\frac{\sin x}{x}\to\frac{\pi}{3}$.`, R`$\sin x\to0$, but the inside is $\frac{\pi}{3}\cdot\frac{\sin x}{x}\to\frac{\pi}{3}$.`, R`$\sin x\to0$، لكن ما بالداخل هو $\frac{\pi}{3}\cdot\frac{\sin x}{x}\to\frac{\pi}{3}$.`), 'limit-ops'),
            no(same('$1$'), L(R`Confusion avec $\frac{\tan u}{u}\to1$ : ici on calcule $\tan$ d’une quantité qui ne tend pas vers $0$.`, R`Confused with $\frac{\tan u}{u}\to1$: here we take $\tan$ of a quantity that doesn’t tend to $0$.`, R`خلط مع $\frac{\tan u}{u}\to1$: هنا نحسب $\tan$ لكمية لا تؤول إلى $0$.`), 'trig-limit')
          ], answer: 0,
          explanation: L(R`$\frac{\pi\sin x}{3x}\to\frac{\pi}{3}$ et $\tan$ est continue en $\frac{\pi}{3}$, donc la limite vaut $\tan\frac{\pi}{3}=\sqrt3$.`, R`$\frac{\pi\sin x}{3x}\to\frac{\pi}{3}$ and $\tan$ is continuous at $\frac{\pi}{3}$, so the limit is $\tan\frac{\pi}{3}=\sqrt3$.`, R`$\frac{\pi\sin x}{3x}\to\frac{\pi}{3}$ و$\tan$ متصلة في $\frac{\pi}{3}$، إذن النهاية $\tan\frac{\pi}{3}=\sqrt3$.`) },
        { id: 'k7-u3', difficulty: 3, skill: L('Quand la Prop. 7 ne s’applique pas', 'When Prop. 7 does not apply', 'عندما لا تطبق الخاصية 7'),
          stem: same(R`$\lim\limits_{x\to0}E\left(1-x^2\right)=\ ?$`),
          options: [
            ok(same('$0$')),
            no(same('$1$'), L(R`C’est $E(1)$ : la Prop. 7 exige $E$ continue en $1$, ce qui est faux.`, R`That is $E(1)$: Prop. 7 needs $E$ continuous at $1$, which is false.`, R`هذا $E(1)$: الخاصية 7 تتطلب أن تكون $E$ متصلة في $1$، وهذا خطأ.`), 'composite-domain'),
            no(same('$-1$'), L(R`Pour $0<|x|<1$, $0<1-x^2<1$, donc $E(1-x^2)=0$, pas $-1$.`, R`For $0<|x|<1$, $0<1-x^2<1$, so $E(1-x^2)=0$, not $-1$.`, R`من أجل $0<|x|<1$ لدينا $0<1-x^2<1$، إذن $E(1-x^2)=0$ وليس $-1$.`), 'floor-function'),
            no(L('Elle n’existe pas', 'It does not exist', 'غير موجودة'), L(R`La fonction est constante égale à $0$ près de $0$ (hors $0$) : la limite existe.`, R`The function is constantly $0$ near $0$ (except at $0$): the limit exists.`, R`الدالة ثابتة وتساوي $0$ قرب $0$ (باستثناء $0$): النهاية موجودة.`), 'floor-function')
          ], answer: 0,
          explanation: L(R`$1-x^2$ s’approche de $1$ <strong>par-dessous</strong>, et $E$ vaut $0$ juste sous $1$. Contre-exemple qui montre pourquoi la continuité de $g$ en $l$ est exigée.`, R`$1-x^2$ approaches $1$ <strong>from below</strong>, and $E$ equals $0$ just below $1$. A counterexample showing why continuity of $g$ at $l$ is required.`, R`$1-x^2$ يقترب من $1$ <strong>من الأسفل</strong>، و$E$ تساوي $0$ تحت $1$ مباشرة. مثال مضاد يبين لماذا يشترط اتصال $g$ في $l$.`) }
      ],
      apply: [
        { id: 'k7-a1', difficulty: 2, skill: L('Continuité d’une racine composée', 'Continuity of a composite root', 'اتصال جذر مركب'),
          stem: L(R`Sur quel ensemble $x\mapsto\sqrt{\dfrac{x-3}{x+2}}$ est-elle continue ?`, R`On which set is $x\mapsto\sqrt{\dfrac{x-3}{x+2}}$ continuous?`, R`على أي مجموعة تكون $x\mapsto\sqrt{\dfrac{x-3}{x+2}}$ متصلة؟`),
          options: [
            ok(same(R`$]-\infty;-2[\,\cup\,[3;+\infty[$`)),
            no(same(R`$]-\infty;-2]\cup[3;+\infty[$`), L(R`En $-2$ le quotient n’est pas défini.`, R`At $-2$ the quotient is undefined.`, R`في $-2$ الخارج غير معرف.`), 'composite-domain'),
            no(same('$]-2;3]$'), L(R`Tableau de signes inversé : sur $]-2;3[$ le quotient est négatif.`, R`Sign table reversed: on $]-2;3[$ the quotient is negative.`, R`جدول الإشارة معكوس: على $]-2;3[$ الخارج سالب.`), 'algebra'),
            no(same(R`$]3;+\infty[$`), L(R`On oublie $]-\infty;-2[$ (quotient positif) et le point $3$ ($\sqrt{\ }$ est continue à droite en $0$).`, R`This forgets $]-\infty;-2[$ (positive quotient) and the point $3$ ($\sqrt{\ }$ is right-continuous at $0$).`, R`ننسى $]-\infty;-2[$ (الخارج موجب) والنقطة $3$ ($\sqrt{\ }$ متصلة على اليمين في $0$).`), 'endpoint')
          ], answer: 0,
          explanation: L(R`$u=\frac{x-3}{x+2}$ est continue sur son domaine et $u\ge0$ exactement sur $]-\infty;-2[\cup[3;+\infty[$ ; $\sqrt{\ }$ est continue sur $[0;+\infty[$.`, R`$u=\frac{x-3}{x+2}$ is continuous on its domain and $u\ge0$ exactly on $]-\infty;-2[\cup[3;+\infty[$; $\sqrt{\ }$ is continuous on $[0;+\infty[$.`, R`$u=\frac{x-3}{x+2}$ متصلة على مجموعة تعريفها و$u\ge0$ بالضبط على $]-\infty;-2[\cup[3;+\infty[$؛ و$\sqrt{\ }$ متصلة على $[0;+\infty[$.`) },
        { id: 'k7-a2', difficulty: 2, skill: L(R`Composée en $-\infty$`, R`Composition at $-\infty$`, R`المركب في $-\infty$`),
          stem: same(R`$\lim\limits_{x\to-\infty}\cos\left(\dfrac{\pi x+1}{x+2}\right)=\ ?$`),
          options: [
            ok(same('$-1$')),
            no(same('$1$'), L(R`$\cos\pi=-1$, pas $1$.`, R`$\cos\pi=-1$, not $1$.`, R`$\cos\pi=-1$ وليس $1$.`), 'algebra'),
            no(same(R`$\cos\frac12$`), L(R`$\frac12$ est la valeur du quotient en $x=0$, pas sa limite en $-\infty$.`, R`$\frac12$ is the quotient’s value at $x=0$, not its limit at $-\infty$.`, R`$\frac12$ قيمة الخارج في $x=0$، وليست نهايته في $-\infty$.`), 'limit-ops'),
            no(L(R`Elle n’existe pas : $\cos$ oscille`, R`It doesn’t exist: $\cos$ oscillates`, R`غير موجودة: $\cos$ تتذبذب`), L(R`$\cos$ oscille si son argument part à l’infini ; ici il tend vers $\pi$.`, R`$\cos$ oscillates if its argument goes to infinity; here it tends to $\pi$.`, R`$\cos$ تتذبذب إذا آل متغيرها إلى اللانهاية؛ هنا يؤول إلى $\pi$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{\pi x+1}{x+2}\to\pi$ en $-\infty$ (rapport des termes de plus haut degré) et $\cos$ est continue en $\pi$ : limite $\cos\pi=-1$.`, R`$\frac{\pi x+1}{x+2}\to\pi$ at $-\infty$ (ratio of leading terms) and $\cos$ is continuous at $\pi$: limit $\cos\pi=-1$.`, R`$\frac{\pi x+1}{x+2}\to\pi$ في $-\infty$ (خارج الحدين الأعلى درجة) و$\cos$ متصلة في $\pi$: النهاية $\cos\pi=-1$.`) }
      ],
      mastery: [
        { id: 'k7-m1', difficulty: 3, skill: L('Conjuguée puis composée', 'Conjugate, then composition', 'المرافق ثم المركب'),
          stem: same(R`$\lim\limits_{x\to0}\cos\left(\pi\cdot\dfrac{\sqrt{x+1}-1}{x}\right)=\ ?$`),
          options: [
            ok(same('$0$')),
            no(same('$1$'), L(R`On a pris l’intérieur égal à $0$ ; or $\frac{\sqrt{x+1}-1}{x}\to\frac12$, pas $0$.`, R`The inside was taken as $0$; but $\frac{\sqrt{x+1}-1}{x}\to\frac12$, not $0$.`, R`اعتبرنا ما بالداخل $0$؛ لكن $\frac{\sqrt{x+1}-1}{x}\to\frac12$ وليس $0$.`), 'limit-ops'),
            no(same('$-1$'), L(R`L’intérieur tend vers $\frac{\pi}{2}$, pas vers $\pi$.`, R`The inside tends to $\frac{\pi}{2}$, not $\pi$.`, R`ما بالداخل يؤول إلى $\frac{\pi}{2}$ وليس إلى $\pi$.`), 'algebra'),
            no(same(R`$\frac{\sqrt2}{2}$`), L(R`$\frac{1}{\sqrt{x+1}+1}\to\frac12$, pas $\frac14$.`, R`$\frac{1}{\sqrt{x+1}+1}\to\frac12$, not $\frac14$.`, R`$\frac{1}{\sqrt{x+1}+1}\to\frac12$ وليس $\frac14$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{\sqrt{x+1}-1}{x}=\frac{1}{\sqrt{x+1}+1}\to\frac12$, donc l’intérieur tend vers $\frac{\pi}{2}$ et, par continuité de $\cos$, la limite vaut $\cos\frac{\pi}{2}=0$.`, R`$\frac{\sqrt{x+1}-1}{x}=\frac{1}{\sqrt{x+1}+1}\to\frac12$, so the inside tends to $\frac{\pi}{2}$ and, by continuity of $\cos$, the limit is $\cos\frac{\pi}{2}=0$.`, R`$\frac{\sqrt{x+1}-1}{x}=\frac{1}{\sqrt{x+1}+1}\to\frac12$، إذن ما بالداخل يؤول إلى $\frac{\pi}{2}$ وبفضل اتصال $\cos$ تكون النهاية $\cos\frac{\pi}{2}=0$.`) },
        { id: 'k7-m2', difficulty: 3, skill: L('Composée et domaine', 'Composition and domain', 'المركب ومجموعة التعريف'),
          stem: L(R`La fonction $x\mapsto\cos\left(\tan^2x\right)$ est continue sur :`, R`The function $x\mapsto\cos\left(\tan^2x\right)$ is continuous on:`, R`الدالة $x\mapsto\cos\left(\tan^2x\right)$ متصلة على:`),
          options: [
            ok(L(R`chaque intervalle $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$`, R`each interval $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$`, R`كل مجال $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$`)),
            no(same(R`$\mathbb{R}$`), L(R`$\cos$ est continue partout, mais $\tan^2x$ n’existe pas en $\frac{\pi}{2}+k\pi$.`, R`$\cos$ is continuous everywhere, but $\tan^2x$ doesn’t exist at $\frac{\pi}{2}+k\pi$.`, R`$\cos$ متصلة في كل مكان، لكن $\tan^2x$ غير موجود في $\frac{\pi}{2}+k\pi$.`), 'composite-domain'),
            no(same(R`$\left[-\frac{\pi}{2};\frac{\pi}{2}\right]$`), L(R`$\pm\frac{\pi}{2}$ sont exclus : $\tan$ n’y est pas définie.`, R`$\pm\frac{\pi}{2}$ are excluded: $\tan$ is undefined there.`, R`$\pm\frac{\pi}{2}$ مستثناة: $\tan$ غير معرف هناك.`), 'endpoint'),
            no(L(R`chaque intervalle $]k\pi,(k+1)\pi[$`, R`each interval $]k\pi,(k+1)\pi[$`, R`كل مجال $]k\pi,(k+1)\pi[$`), L(R`$\tan$ est définie en $k\pi$ mais pas en $\frac{\pi}{2}+k\pi$ : intervalles mal placés.`, R`$\tan$ is defined at $k\pi$ but not at $\frac{\pi}{2}+k\pi$: wrong intervals.`, R`$\tan$ معرف في $k\pi$ وليس في $\frac{\pi}{2}+k\pi$: مجالات خاطئة.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$u=\tan^2$ est continue sur chaque $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ et $\cos$ sur $\mathbb{R}\supset u(I)$ : le corollaire s’applique.`, R`$u=\tan^2$ is continuous on each $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ and $\cos$ on $\mathbb{R}\supset u(I)$: the corollary applies.`, R`$u=\tan^2$ متصلة على كل $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ و$\cos$ على $\mathbb{R}\supset u(I)$: النتيجة تطبق.`) }
      ]
    }
  };

  /* ───────── k8 · Image d'un intervalle ───────── */
  S.concepts.k8 = {
    sci: L(
R`<p><strong>Prop. 8.</strong> L’image d’un segment par une fonction continue est un segment : si $f$ est continue sur $[a,b]$, alors $f([a,b])=[m,M]$ où $m=\min\limits_{[a,b]}f$ et $M=\max\limits_{[a,b]}f$. Le minimum et le maximum sont <strong>atteints</strong>.</p>
<p><strong>Prop. 9.</strong> L’image d’un intervalle par une fonction continue est un intervalle.</p>
<p><strong>Trois pièges :</strong></p>
<ul>
<li>En général $[m,M]\neq[f(a),f(b)]$ : $x^2+2$ sur $[-1;3]$ donne $[2;11]$, alors que $f(-1)=3$.</li>
<li>$I$ et $f(I)$ n’ont pas forcément la même nature : $x\mapsto x^2$ envoie $]-1;2]$ sur $[0;4]$.</li>
<li>La continuité est <strong>suffisante, pas nécessaire</strong> : $f(x)=2x$ sur $[-1;1]$ et $f(x)=x-1$ sur $]1;2]$ est discontinue en $1$, pourtant $f([-1;2])=[-2;2]$ est un intervalle.</li>
</ul>
<p><strong>Méthode :</strong> étudier les variations de $f$ sur $I$, repérer les extremums, puis lire l’image.</p>`,
R`<p><strong>Prop. 8.</strong> The image of a segment under a continuous function is a segment: if $f$ is continuous on $[a,b]$, then $f([a,b])=[m,M]$ where $m=\min\limits_{[a,b]}f$ and $M=\max\limits_{[a,b]}f$. The minimum and maximum are <strong>attained</strong>.</p>
<p><strong>Prop. 9.</strong> The image of an interval under a continuous function is an interval.</p>
<p><strong>Three traps:</strong></p>
<ul>
<li>In general $[m,M]\neq[f(a),f(b)]$: $x^2+2$ on $[-1;3]$ gives $[2;11]$, while $f(-1)=3$.</li>
<li>$I$ and $f(I)$ need not be of the same type: $x\mapsto x^2$ maps $]-1;2]$ onto $[0;4]$.</li>
<li>Continuity is <strong>sufficient, not necessary</strong>: $f(x)=2x$ on $[-1;1]$ and $f(x)=x-1$ on $]1;2]$ is discontinuous at $1$, yet $f([-1;2])=[-2;2]$ is an interval.</li>
</ul>
<p><strong>Method:</strong> study how $f$ varies on $I$, locate the extrema, then read off the image.</p>`,
R`<p><strong>الخاصية 8.</strong> صورة قطعة بدالة متصلة هي قطعة: إذا كانت $f$ متصلة على $[a,b]$ فإن $f([a,b])=[m,M]$ حيث $m=\min\limits_{[a,b]}f$ و$M=\max\limits_{[a,b]}f$. القيمة الدنيا والقيمة القصوى <strong>تبلغان</strong>.</p>
<p><strong>الخاصية 9.</strong> صورة مجال بدالة متصلة هي مجال.</p>
<p><strong>ثلاثة فخاخ:</strong></p>
<ul>
<li>عموما $[m,M]\neq[f(a),f(b)]$: الدالة $x^2+2$ على $[-1;3]$ تعطي $[2;11]$، بينما $f(-1)=3$.</li>
<li>ليس بالضرورة أن يكون $I$ و$f(I)$ من نفس النوع: $x\mapsto x^2$ تحول $]-1;2]$ إلى $[0;4]$.</li>
<li>الاتصال <strong>شرط كاف وليس لازما</strong>: $f(x)=2x$ على $[-1;1]$ و$f(x)=x-1$ على $]1;2]$ غير متصلة في $1$، ومع ذلك $f([-1;2])=[-2;2]$ مجال.</li>
</ul>
<p><strong>الطريقة:</strong> ندرس تغيرات $f$ على $I$، نحدد القيم القصوى والدنيا، ثم نقرأ الصورة.</p>`),
    child: L(
R`<p>Imagine un randonneur qui marche sur un sentier continu entre deux bornes (le segment $[a,b]$). Son altitude passe par <strong>toutes</strong> les hauteurs entre la plus basse et la plus haute du trajet, sans en sauter aucune : l’ensemble de ses altitudes est un segment.</p>
<p>Mais attention : le point le plus haut n’est pas forcément au départ ou à l’arrivée. Il peut y avoir un sommet au milieu, ou une vallée. C’est pour ça qu’on ne lit pas l’image juste avec $f(a)$ et $f(b)$.</p>`,
R`<p>Picture a hiker walking a continuous trail between two markers (the segment $[a,b]$). Their altitude goes through <strong>every</strong> height between the lowest and the highest point of the walk, skipping none: the set of their altitudes is a segment.</p>
<p>But careful: the highest point isn’t necessarily at the start or the finish. There may be a summit, or a valley, in the middle. That’s why you can’t read the image from $f(a)$ and $f(b)$ alone.</p>`,
R`<p>تخيل متنزها يمشي على مسلك متصل بين علامتين (القطعة $[a,b]$). يمر ارتفاعه بـ<strong>كل</strong> الارتفاعات بين أدنى نقطة وأعلى نقطة في المسار دون أن يقفز أيا منها: مجموعة ارتفاعاته قطعة.</p>
<p>لكن انتبه: أعلى نقطة ليست بالضرورة عند الانطلاق أو الوصول. قد توجد قمة أو واد في الوسط. لهذا لا نقرأ الصورة بـ $f(a)$ و$f(b)$ وحدهما.</p>`),
    stages: {
      understand: [
        { id: 'k8-u1', difficulty: 1, skill: L('Image d’un segment', 'Image of a segment', 'صورة قطعة'),
          stem: L(R`$f$ est continue sur $[a,b]$. Alors $f([a,b])$ est :`, R`$f$ is continuous on $[a,b]$. Then $f([a,b])$ is:`, R`$f$ متصلة على $[a,b]$. إذن $f([a,b])$ هي:`),
          options: [
            ok(L(R`le segment $[m,M]$, où $m$ et $M$ sont le minimum et le maximum de $f$ sur $[a,b]$`, R`the segment $[m,M]$, where $m$ and $M$ are the minimum and maximum of $f$ on $[a,b]$`, R`القطعة $[m,M]$ حيث $m$ و$M$ القيمتان الدنيا والقصوى لـ $f$ على $[a,b]$`)),
            no(L(R`le segment d’extrémités $f(a)$ et $f(b)$`, R`the segment with endpoints $f(a)$ and $f(b)$`, R`القطعة التي طرفاها $f(a)$ و$f(b)$`), L(R`Seulement si $f$ est monotone. Contre-exemple : $x^2$ sur $[-1;1]$ donne $[0;1]$, alors que $f(-1)=f(1)=1$.`, R`Only if $f$ is monotone. Counterexample: $x^2$ on $[-1;1]$ gives $[0;1]$, while $f(-1)=f(1)=1$.`, R`فقط إذا كانت $f$ رتيبة. مثال مضاد: $x^2$ على $[-1;1]$ تعطي $[0;1]$ بينما $f(-1)=f(1)=1$.`), 'image-endpoints'),
            no(L(R`un intervalle ouvert $]m,M[$`, R`an open interval $]m,M[$`, R`مجالا مفتوحا $]m,M[$`), L(R`Sur un segment, le minimum et le maximum sont atteints : les bornes sont incluses.`, R`On a segment, the minimum and maximum are attained: the endpoints are included.`, R`على قطعة تبلغ القيمتان الدنيا والقصوى: الأطراف مضمنة.`), 'image-nature'),
            no(L(R`un intervalle, peut-être non borné`, R`an interval, possibly unbounded`, R`مجالا، قد يكون غير محدود`), L(R`Sur un segment, une fonction continue est bornée : l’image est un segment.`, R`On a segment, a continuous function is bounded: the image is a segment.`, R`على قطعة تكون الدالة المتصلة محدودة: الصورة قطعة.`), 'image-nature')
          ], answer: 0,
          explanation: L(R`Prop. 8 : l’image d’un segment par une fonction continue est le segment $[m,M]$, minimum et maximum atteints.`, R`Prop. 8: the image of a segment under a continuous function is the segment $[m,M]$, minimum and maximum attained.`, R`الخاصية 8: صورة قطعة بدالة متصلة هي القطعة $[m,M]$، والقيمتان الدنيا والقصوى تبلغان.`) },
        { id: 'k8-u2', difficulty: 2, skill: L('Suffisant ou nécessaire ?', 'Sufficient or necessary?', 'كاف أم لازم؟'),
          stem: L('Laquelle de ces affirmations est vraie ?', 'Which of these statements is true?', 'أي هذه العبارات صحيحة؟'),
          options: [
            ok(L('L’image d’un intervalle par une fonction continue est un intervalle.', 'The image of an interval under a continuous function is an interval.', 'صورة مجال بدالة متصلة مجال.')),
            no(L(R`Si $f(I)$ est un intervalle, alors $f$ est continue sur $I$.`, R`If $f(I)$ is an interval, then $f$ is continuous on $I$.`, R`إذا كانت $f(I)$ مجالا فإن $f$ متصلة على $I$.`), L(R`Réciproque fausse : $2x$ sur $[-1;1]$, $x-1$ sur $]1;2]$ a pour image $[-2;2]$ et est discontinue en $1$.`, R`The converse is false: $2x$ on $[-1;1]$, $x-1$ on $]1;2]$ has image $[-2;2]$ and is discontinuous at $1$.`, R`العكس خاطئ: $2x$ على $[-1;1]$ و$x-1$ على $]1;2]$ صورتها $[-2;2]$ وهي غير متصلة في $1$.`), 'sufficient-necessary'),
            no(L('L’image d’un intervalle ouvert par une fonction continue est un intervalle ouvert.', 'The image of an open interval under a continuous function is an open interval.', 'صورة مجال مفتوح بدالة متصلة مجال مفتوح.'), L(R`$x^2$ envoie $]-1;2[$ sur $[0;4[$, qui n’est pas ouvert.`, R`$x^2$ maps $]-1;2[$ onto $[0;4[$, which isn’t open.`, R`$x^2$ تحول $]-1;2[$ إلى $[0;4[$ وهو غير مفتوح.`), 'image-nature'),
            no(L('L’image d’un intervalle borné par une fonction continue est bornée.', 'The image of a bounded interval under a continuous function is bounded.', 'صورة مجال محدود بدالة متصلة محدودة.'), L(R`$\frac1x$ est continue sur $]0;1[$ et l’image est $]1;+\infty[$. Il faut un segment fermé.`, R`$\frac1x$ is continuous on $]0;1[$ and its image is $]1;+\infty[$. A closed segment is needed.`, R`$\frac1x$ متصلة على $]0;1[$ وصورتها $]1;+\infty[$. يلزم قطعة مغلقة.`), 'image-nature')
          ], answer: 0,
          explanation: L('Prop. 9. Les trois autres énoncés tombent chacun sur un contre-exemple.', 'Prop. 9. Each of the other three statements is broken by a counterexample.', 'الخاصية 9. كل عبارة من العبارات الثلاث الأخرى يسقطها مثال مضاد.') },
        { id: 'k8-u3', difficulty: 2, skill: L('Nature de l’image', 'Type of the image', 'نوع الصورة'),
          stem: L(R`Pour $f(x)=x^2$, que vaut $f\left(]-1;2]\right)$ ?`, R`For $f(x)=x^2$, what is $f\left(]-1;2]\right)$?`, R`بالنسبة لـ $f(x)=x^2$، ما هي $f\left(]-1;2]\right)$؟`),
          options: [
            ok(same('$[0;4]$')),
            no(same('$]1;4]$'), L(R`On a utilisé $f(-1)$ et $f(2)$ ; mais $f$ n’est pas monotone : $0=f(0)$ est atteint.`, R`This uses $f(-1)$ and $f(2)$; but $f$ isn’t monotone: $0=f(0)$ is attained.`, R`استعملنا $f(-1)$ و$f(2)$؛ لكن $f$ ليست رتيبة: $0=f(0)$ تبلغ.`), 'image-endpoints'),
            no(same('$]0;4]$'), L(R`$0$ est atteint en $x=0\in\,]-1;2]$.`, R`$0$ is attained at $x=0\in\,]-1;2]$.`, R`$0$ تبلغ في $x=0\in\,]-1;2]$.`), 'image-nature'),
            no(same('$[1;4]$'), L(R`Les valeurs de $]0;1[$ sont atteintes aussi, par $x\in\,]0;1[$.`, R`The values in $]0;1[$ are attained too, by $x\in\,]0;1[$.`, R`القيم في $]0;1[$ تبلغ أيضا بواسطة $x\in\,]0;1[$.`), 'image-endpoints')
          ], answer: 0,
          explanation: L(R`$f(]-1;0])=[0;1[$ et $f([0;2])=[0;4]$, donc $f(]-1;2])=[0;4]$ : un intervalle semi-ouvert donne ici un segment.`, R`$f(]-1;0])=[0;1[$ and $f([0;2])=[0;4]$, so $f(]-1;2])=[0;4]$: a half-open interval gives a segment here.`, R`$f(]-1;0])=[0;1[$ و$f([0;2])=[0;4]$، إذن $f(]-1;2])=[0;4]$: مجال نصف مفتوح يعطي هنا قطعة.`) }
      ],
      apply: [
        { id: 'k8-a1', difficulty: 2, skill: L('Image par une fonction non monotone', 'Image under a non-monotone function', 'الصورة بدالة غير رتيبة'),
          stem: L(R`$f(x)=x^2+2$. Que vaut $f([-1;3])$ ?`, R`$f(x)=x^2+2$. What is $f([-1;3])$?`, R`$f(x)=x^2+2$. ما هي $f([-1;3])$؟`),
          options: [
            ok(same('$[2;11]$')),
            no(same('$[3;11]$'), L(R`$f(-1)=3$ n’est pas le minimum : $f(0)=2$.`, R`$f(-1)=3$ isn’t the minimum: $f(0)=2$.`, R`$f(-1)=3$ ليست القيمة الدنيا: $f(0)=2$.`), 'image-endpoints'),
            no(same('$]2;11]$'), L(R`$2=f(0)$ est atteint.`, R`$2=f(0)$ is attained.`, R`$2=f(0)$ تبلغ.`), 'image-nature'),
            no(same('$[2;9]$'), L(R`$f(3)=9+2=11$.`, R`$f(3)=9+2=11$.`, R`$f(3)=9+2=11$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f$ décroît sur $[-1;0]$ et croît sur $[0;3]$ : minimum $f(0)=2$, maximum $\max(f(-1),f(3))=\max(3,11)=11$.`, R`$f$ decreases on $[-1;0]$ and increases on $[0;3]$: minimum $f(0)=2$, maximum $\max(f(-1),f(3))=\max(3,11)=11$.`, R`$f$ تناقصية على $[-1;0]$ وتزايدية على $[0;3]$: القيمة الدنيا $f(0)=2$ والقصوى $\max(f(-1),f(3))=\max(3,11)=11$.`) },
        { id: 'k8-a2', difficulty: 3, skill: L('Image d’une fonction par morceaux', 'Image of a piecewise function', 'صورة دالة معرفة بأجزاء'),
          stem: L(R`$f(x)=x+3$ si $x\le2$ et $f(x)=x^2+1$ si $x>2$. Que vaut $f([-3;5])$ ?`, R`$f(x)=x+3$ if $x\le2$ and $f(x)=x^2+1$ if $x>2$. What is $f([-3;5])$?`, R`$f(x)=x+3$ إذا كان $x\le2$ و$f(x)=x^2+1$ إذا كان $x>2$. ما هي $f([-3;5])$؟`),
          options: [
            ok(same('$[0;26]$')),
            no(same('$[0;5]$'), L(R`On a oublié le morceau $]2;5]$, dont l’image est $]5;26]$.`, R`The piece $]2;5]$, whose image is $]5;26]$, was forgotten.`, R`نسينا الجزء $]2;5]$ الذي صورته $]5;26]$.`), 'algebra'),
            no(same('$[5;26]$'), L(R`Le morceau $[-3;2]$ donne $[0;5]$.`, R`The piece $[-3;2]$ gives $[0;5]$.`, R`الجزء $[-3;2]$ يعطي $[0;5]$.`), 'algebra'),
            no(same('$[0;26[$'), L(R`$26=f(5)$ est atteint.`, R`$26=f(5)$ is attained.`, R`$26=f(5)$ تبلغ.`), 'image-nature')
          ], answer: 0,
          explanation: L(R`$f$ est continue en $2$ ($5$ des deux côtés) et croissante : $f([-3;2])=[0;5]$, $f(]2;5])=]5;26]$, d’où $[0;26]$.`, R`$f$ is continuous at $2$ ($5$ on both sides) and increasing: $f([-3;2])=[0;5]$, $f(]2;5])=]5;26]$, hence $[0;26]$.`, R`$f$ متصلة في $2$ ($5$ من الجهتين) وتزايدية: $f([-3;2])=[0;5]$ و$f(]2;5])=]5;26]$، ومنه $[0;26]$.`) }
      ],
      mastery: [
        { id: 'k8-m1', difficulty: 3, skill: L('Le contre-exemple du cours', 'The course’s counterexample', 'المثال المضاد في الدرس'),
          stem: L(R`$f(x)=2x$ si $x\in[-1;1]$ et $f(x)=x-1$ si $x\in\,]1;2]$. Quelle affirmation est vraie ?`, R`$f(x)=2x$ if $x\in[-1;1]$ and $f(x)=x-1$ if $x\in\,]1;2]$. Which statement is true?`, R`$f(x)=2x$ إذا كان $x\in[-1;1]$ و$f(x)=x-1$ إذا كان $x\in\,]1;2]$. أي عبارة صحيحة؟`),
          options: [
            ok(L(R`$f([-1;2])=[-2;2]$ est un intervalle, bien que $f$ soit discontinue en $1$.`, R`$f([-1;2])=[-2;2]$ is an interval, although $f$ is discontinuous at $1$.`, R`$f([-1;2])=[-2;2]$ مجال، رغم أن $f$ غير متصلة في $1$.`)),
            no(L(R`$f([-1;2])$ n’est pas un intervalle, puisque $f$ est discontinue.`, R`$f([-1;2])$ isn’t an interval, since $f$ is discontinuous.`, R`$f([-1;2])$ ليست مجالا لأن $f$ غير متصلة.`), L(R`La Prop. 9 ne dit rien des fonctions discontinues ; ici $f(]1;2])=]0;1]\subset[-2;2]$.`, R`Prop. 9 says nothing about discontinuous functions; here $f(]1;2])=]0;1]\subset[-2;2]$.`, R`الخاصية 9 لا تقول شيئا عن الدوال غير المتصلة؛ هنا $f(]1;2])=]0;1]\subset[-2;2]$.`), 'sufficient-necessary'),
            no(same(R`$f([-1;2])=[-2;1]$`), L(R`$[f(-1),f(2)]$ : la valeur $2=f(1)$ est atteinte.`, R`$[f(-1),f(2)]$: the value $2=f(1)$ is attained.`, R`$[f(-1),f(2)]$: القيمة $2=f(1)$ تبلغ.`), 'image-endpoints'),
            no(L(R`$f$ est continue en $1$, puisque son image est un intervalle.`, R`$f$ is continuous at $1$, since its image is an interval.`, R`$f$ متصلة في $1$ لأن صورتها مجال.`), L(R`Limite à droite en $1$ : $0\neq f(1)=2$.`, R`Right limit at $1$: $0\neq f(1)=2$.`, R`النهاية على اليمين في $1$: $0\neq f(1)=2$.`), 'sufficient-necessary')
          ], answer: 0,
          explanation: L(R`$f([-1;1])=[-2;2]$ et $f(]1;2])=]0;1]$, inclus dedans : l’image est $[-2;2]$. La continuité garantit un intervalle mais n’est pas nécessaire.`, R`$f([-1;1])=[-2;2]$ and $f(]1;2])=]0;1]$, contained in it: the image is $[-2;2]$. Continuity guarantees an interval but isn’t necessary.`, R`$f([-1;1])=[-2;2]$ و$f(]1;2])=]0;1]$ محتواة فيها: الصورة $[-2;2]$. الاتصال يضمن مجالا لكنه ليس لازما.`) },
        { id: 'k8-m2', difficulty: 3, skill: L('Image d’une homographie', 'Image of a homographic function', 'صورة دالة متخاطة'),
          stem: L(R`$f(x)=\dfrac{x-4}{x-2}$. Que vaut $f([5;8])$ ?`, R`$f(x)=\dfrac{x-4}{x-2}$. What is $f([5;8])$?`, R`$f(x)=\dfrac{x-4}{x-2}$. ما هي $f([5;8])$؟`),
          options: [
            ok(same(R`$\left[\frac13;\frac23\right]$`)),
            no(same(R`$\left]\frac13;\frac23\right[$`), L(R`$f$ est continue sur le segment $[5;8]$ : les extrémités $f(5)$ et $f(8)$ sont atteintes.`, R`$f$ is continuous on the segment $[5;8]$: the endpoints $f(5)$ and $f(8)$ are attained.`, R`$f$ متصلة على القطعة $[5;8]$: الطرفان $f(5)$ و$f(8)$ يبلغان.`), 'image-nature'),
            no(same(R`$\left[-\frac13;\frac23\right]$`), L(R`$f(5)=\frac{5-4}{5-2}=\frac13>0$.`, R`$f(5)=\frac{5-4}{5-2}=\frac13>0$.`, R`$f(5)=\frac{5-4}{5-2}=\frac13>0$.`), 'algebra'),
            no(same(R`$\left[\frac13;1\right]$`), L(R`$1$ est la limite en $+\infty$, jamais atteinte sur $[5;8]$.`, R`$1$ is the limit at $+\infty$, never reached on $[5;8]$.`, R`$1$ هي النهاية في $+\infty$، ولا تبلغ على $[5;8]$.`), 'image-endpoints')
          ], answer: 0,
          explanation: L(R`$f(x)=1-\frac{2}{x-2}$ est continue et croissante sur $[5;8]$ : $f([5;8])=[f(5);f(8)]=\left[\frac13;\frac46\right]=\left[\frac13;\frac23\right]$.`, R`$f(x)=1-\frac{2}{x-2}$ is continuous and increasing on $[5;8]$: $f([5;8])=[f(5);f(8)]=\left[\frac13;\frac46\right]=\left[\frac13;\frac23\right]$.`, R`$f(x)=1-\frac{2}{x-2}$ متصلة وتزايدية على $[5;8]$: $f([5;8])=[f(5);f(8)]=\left[\frac13;\frac46\right]=\left[\frac13;\frac23\right]$.`) }
      ]
    }
  };

  /* ───────── k9 · Image par une fonction strictement monotone ───────── */
  S.concepts.k9 = {
    sci: L(
R`<p>Soit $f$ continue et <strong>strictement croissante</strong> sur $I$. Alors :</p>
<ul>
<li>$f([a,b])=[f(a),f(b)]$ ; $f([a,b[)=\left[f(a),\lim\limits_{b^-}f\right[$ ; $f(]a,b])=\left]\lim\limits_{a^+}f,f(b)\right]$ ;</li>
<li>$f(]a,b[)=\left]\lim\limits_{a^+}f,\lim\limits_{b^-}f\right[$ ; $f(]-\infty,a])=\left]\lim\limits_{-\infty}f,f(a)\right]$ ; $f(\mathbb{R})=\left]\lim\limits_{-\infty}f,\lim\limits_{+\infty}f\right[$.</li>
</ul>
<p>Si $f$ est <strong>strictement décroissante</strong>, on échange les bornes : $f([a,b])=[f(b),f(a)]$, $f(]a,b[)=\left]\lim\limits_{b^-}f,\lim\limits_{a^+}f\right[$, etc.</p>
<p><strong>Règle :</strong> une borne fermée de $I$ donne une borne fermée de $f(I)$ (valeur atteinte) ; une borne ouverte donne une limite, exclue.</p>
<p><strong>Exemple du cours.</strong> $f(x)=x^2-2x+3=(x-1)^2+2$ décroît sur $]-\infty;1]$ et croît sur $[1;+\infty[$ : $f(]-\infty;0])=[3;+\infty[$, $f([1;2])=[2;3]$, $f(]-5;-1[)=]6;38[$, $f([\sqrt2;+\infty[)=[5-2\sqrt2;+\infty[$. Si $f$ n’est pas monotone sur $I$, on découpe $I$ à l’extremum.</p>`,
R`<p>Let $f$ be continuous and <strong>strictly increasing</strong> on $I$. Then:</p>
<ul>
<li>$f([a,b])=[f(a),f(b)]$; $f([a,b[)=\left[f(a),\lim\limits_{b^-}f\right[$; $f(]a,b])=\left]\lim\limits_{a^+}f,f(b)\right]$;</li>
<li>$f(]a,b[)=\left]\lim\limits_{a^+}f,\lim\limits_{b^-}f\right[$; $f(]-\infty,a])=\left]\lim\limits_{-\infty}f,f(a)\right]$; $f(\mathbb{R})=\left]\lim\limits_{-\infty}f,\lim\limits_{+\infty}f\right[$.</li>
</ul>
<p>If $f$ is <strong>strictly decreasing</strong>, swap the bounds: $f([a,b])=[f(b),f(a)]$, $f(]a,b[)=\left]\lim\limits_{b^-}f,\lim\limits_{a^+}f\right[$, and so on.</p>
<p><strong>Rule:</strong> a closed end of $I$ gives a closed end of $f(I)$ (an attained value); an open end gives a limit, excluded.</p>
<p><strong>Course example.</strong> $f(x)=x^2-2x+3=(x-1)^2+2$ decreases on $]-\infty;1]$ and increases on $[1;+\infty[$: $f(]-\infty;0])=[3;+\infty[$, $f([1;2])=[2;3]$, $f(]-5;-1[)=]6;38[$, $f([\sqrt2;+\infty[)=[5-2\sqrt2;+\infty[$. If $f$ isn’t monotone on $I$, split $I$ at the extremum.</p>`,
R`<p>لتكن $f$ متصلة و<strong>تزايدية قطعا</strong> على $I$. إذن:</p>
<ul>
<li>$f([a,b])=[f(a),f(b)]$؛ $f([a,b[)=\left[f(a),\lim\limits_{b^-}f\right[$؛ $f(]a,b])=\left]\lim\limits_{a^+}f,f(b)\right]$؛</li>
<li>$f(]a,b[)=\left]\lim\limits_{a^+}f,\lim\limits_{b^-}f\right[$؛ $f(]-\infty,a])=\left]\lim\limits_{-\infty}f,f(a)\right]$؛ $f(\mathbb{R})=\left]\lim\limits_{-\infty}f,\lim\limits_{+\infty}f\right[$.</li>
</ul>
<p>إذا كانت $f$ <strong>تناقصية قطعا</strong> نقلب الأطراف: $f([a,b])=[f(b),f(a)]$ و$f(]a,b[)=\left]\lim\limits_{b^-}f,\lim\limits_{a^+}f\right[$، إلخ.</p>
<p><strong>قاعدة:</strong> طرف مغلق في $I$ يعطي طرفا مغلقا في $f(I)$ (قيمة تبلغ)؛ وطرف مفتوح يعطي نهاية مستثناة.</p>
<p><strong>مثال الدرس.</strong> $f(x)=x^2-2x+3=(x-1)^2+2$ تناقصية على $]-\infty;1]$ وتزايدية على $[1;+\infty[$: $f(]-\infty;0])=[3;+\infty[$، $f([1;2])=[2;3]$، $f(]-5;-1[)=]6;38[$، $f([\sqrt2;+\infty[)=[5-2\sqrt2;+\infty[$. إذا لم تكن $f$ رتيبة على $I$ نقسم $I$ عند القيمة القصوى أو الدنيا.</p>`),
    child: L(
R`<p>Une fonction strictement croissante, c’est un ascenseur qui ne fait que monter : l’étage d’arrivée correspond au départ le plus haut, l’étage le plus bas au départ le plus bas. Une fonction décroissante, c’est un toboggan : tout est renversé.</p>
<p>Si une porte de l’intervalle est fermée (on peut se tenir sur la borne), l’étage correspondant est atteint. Si elle est ouverte, on s’en approche sans jamais y arriver.</p>`,
R`<p>A strictly increasing function is a lift that only goes up: the top floor matches the highest starting point, the bottom floor the lowest. A decreasing function is a slide: everything is upside down.</p>
<p>If a door of the interval is closed (you can stand on the endpoint), the matching floor is reached. If it is open, you get ever closer without ever arriving.</p>`,
R`<p>الدالة التزايدية قطعا مصعد لا يفعل إلا الصعود: الطابق الأعلى يقابل نقطة الانطلاق الأعلى، والطابق الأدنى يقابل الأدنى. والدالة التناقصية زلاقة: كل شيء معكوس.</p>
<p>إذا كان باب المجال مغلقا (يمكنك الوقوف على الطرف)، فإن الطابق المقابل يبلغ. وإذا كان مفتوحا، فإنك تقترب منه دون أن تصل إليه أبدا.</p>`),
    stages: {
      understand: [
        { id: 'k9-u1', difficulty: 1, skill: L('Fonction décroissante', 'Decreasing function', 'دالة تناقصية'),
          stem: L(R`$f$ est continue et strictement décroissante sur $[a,b[$. Alors $f([a,b[)=$`, R`$f$ is continuous and strictly decreasing on $[a,b[$. Then $f([a,b[)=$`, R`$f$ متصلة وتناقصية قطعا على $[a,b[$. إذن $f([a,b[)=$`),
          options: [
            ok(same(R`$\left]\lim\limits_{x\to b^-}f(x)\,;\,f(a)\right]$`)),
            no(same(R`$\left[f(a)\,;\,\lim\limits_{x\to b^-}f(x)\right[$`), L(R`C’est le cas croissant : ici $f(a)$ est la plus grande valeur.`, R`That’s the increasing case: here $f(a)$ is the largest value.`, R`هذه حالة الدالة التزايدية: هنا $f(a)$ هي أكبر قيمة.`), 'monotone-direction'),
            no(same(R`$\left]\lim\limits_{x\to b^-}f(x)\,;\,f(a)\right[$`), L(R`$a\in[a,b[$ : la valeur $f(a)$ est atteinte.`, R`$a\in[a,b[$: the value $f(a)$ is attained.`, R`$a\in[a,b[$: القيمة $f(a)$ تبلغ.`), 'image-nature'),
            no(same(R`$\left[\lim\limits_{x\to b^-}f(x)\,;\,f(a)\right]$`), L(R`$b$ est exclu : la limite en $b^-$ n’est pas atteinte (stricte monotonie).`, R`$b$ is excluded: the limit at $b^-$ isn’t attained (strict monotonicity).`, R`$b$ مستثنى: النهاية في $b^-$ لا تبلغ (رتابة قطعية).`), 'image-nature')
          ], answer: 0,
          explanation: L(R`Décroissante : la plus grande valeur est $f(a)$ (atteinte, borne fermée) ; les valeurs descendent vers $\lim\limits_{b^-}f$ sans l’atteindre (borne ouverte).`, R`Decreasing: the largest value is $f(a)$ (attained, closed end); values go down towards $\lim\limits_{b^-}f$ without reaching it (open end).`, R`تناقصية: أكبر قيمة هي $f(a)$ (تبلغ، طرف مغلق)؛ والقيم تنزل نحو $\lim\limits_{b^-}f$ دون أن تبلغها (طرف مفتوح).`) },
        { id: 'k9-u2', difficulty: 2, skill: L('Lire le tableau', 'Reading the table', 'قراءة الجدول'),
          stem: L(R`$f(x)=x^2-2x+3$. Que vaut $f\left(]-\infty;0]\right)$ ?`, R`$f(x)=x^2-2x+3$. What is $f\left(]-\infty;0]\right)$?`, R`$f(x)=x^2-2x+3$. ما هي $f\left(]-\infty;0]\right)$؟`),
          options: [
            ok(same(R`$[3;+\infty[$`)),
            no(same(R`$]-\infty;3]$`), L(R`$f$ est décroissante sur $]-\infty;0]$ mais tend vers $+\infty$ en $-\infty$ : les valeurs sont au-dessus de $3$.`, R`$f$ decreases on $]-\infty;0]$ but tends to $+\infty$ at $-\infty$: the values lie above $3$.`, R`$f$ تناقصية على $]-\infty;0]$ لكنها تؤول إلى $+\infty$ في $-\infty$: القيم فوق $3$.`), 'monotone-direction'),
            no(same(R`$[2;+\infty[$`), L(R`Le minimum $2$ est atteint en $1\notin\,]-\infty;0]$.`, R`The minimum $2$ is attained at $1\notin\,]-\infty;0]$.`, R`القيمة الدنيا $2$ تبلغ في $1\notin\,]-\infty;0]$.`), 'image-endpoints'),
            no(same(R`$]3;+\infty[$`), L(R`$f(0)=3$ est atteint.`, R`$f(0)=3$ is attained.`, R`$f(0)=3$ تبلغ.`), 'image-nature')
          ], answer: 0,
          explanation: L(R`Sur $]-\infty;0]\subset\,]-\infty;1]$, $f$ est continue et strictement décroissante : $f(]-\infty;0])=\left[f(0);\lim\limits_{-\infty}f\right[=[3;+\infty[$.`, R`On $]-\infty;0]\subset\,]-\infty;1]$, $f$ is continuous and strictly decreasing: $f(]-\infty;0])=\left[f(0);\lim\limits_{-\infty}f\right[=[3;+\infty[$.`, R`على $]-\infty;0]\subset\,]-\infty;1]$، $f$ متصلة وتناقصية قطعا: $f(]-\infty;0])=\left[f(0);\lim\limits_{-\infty}f\right[=[3;+\infty[$.`) },
        { id: 'k9-u3', difficulty: 2, skill: L('Quand la règle s’applique', 'When the rule applies', 'متى تطبق القاعدة'),
          stem: L(R`Quelle hypothèse permet d’écrire $f([a,b])=[f(a),f(b)]$ ?`, R`Which hypothesis allows writing $f([a,b])=[f(a),f(b)]$?`, R`أي فرضية تسمح بكتابة $f([a,b])=[f(a),f(b)]$؟`),
          options: [
            ok(L(R`$f$ continue et croissante sur $[a,b]$`, R`$f$ continuous and increasing on $[a,b]$`, R`$f$ متصلة وتزايدية على $[a,b]$`)),
            no(L(R`$f$ continue sur $[a,b]$`, R`$f$ continuous on $[a,b]$`, R`$f$ متصلة على $[a,b]$`), L(R`Sans monotonie, l’image est $[m,M]$ : $x^2$ sur $[-1;1]$ donne $[0;1]$, pas $\{1\}$.`, R`Without monotonicity the image is $[m,M]$: $x^2$ on $[-1;1]$ gives $[0;1]$, not $\{1\}$.`, R`دون رتابة تكون الصورة $[m,M]$: $x^2$ على $[-1;1]$ تعطي $[0;1]$ وليس $\{1\}$.`), 'image-endpoints'),
            no(L(R`$f(a)\le f(b)$`, R`$f(a)\le f(b)$`, R`$f(a)\le f(b)$`), L(R`Les valeurs aux bornes ne disent rien de ce qui se passe entre elles.`, R`The values at the endpoints say nothing about what happens in between.`, R`القيم في الأطراف لا تقول شيئا عما يحدث بينها.`), 'image-endpoints'),
            no(L(R`$f$ croissante sur $[a,b]$`, R`$f$ increasing on $[a,b]$`, R`$f$ تزايدية على $[a,b]$`), L(R`Sans continuité l’image peut avoir des trous : $E$ sur $[0;2]$ donne $\{0;1;2\}$.`, R`Without continuity the image can have gaps: $E$ on $[0;2]$ gives $\{0;1;2\}$.`, R`دون اتصال قد تكون في الصورة ثغرات: $E$ على $[0;2]$ تعطي $\{0;1;2\}$.`), 'sufficient-necessary')
          ], answer: 0,
          explanation: L(R`Il faut les deux : la continuité (pas de trou, Prop. 8) et la croissance (les extremums sont aux bornes).`, R`Both are needed: continuity (no gap, Prop. 8) and monotonicity (the extrema sit at the endpoints).`, R`يلزم الأمران: الاتصال (لا ثغرات، الخاصية 8) والرتابة (القيم القصوى والدنيا في الأطراف).`) }
      ],
      apply: [
        { id: 'k9-a1', difficulty: 2, skill: L('Intervalle ouvert, fonction décroissante', 'Open interval, decreasing function', 'مجال مفتوح ودالة تناقصية'),
          stem: L(R`$f(x)=x^2-2x+3$. Que vaut $f\left(]-5;-1[\right)$ ?`, R`$f(x)=x^2-2x+3$. What is $f\left(]-5;-1[\right)$?`, R`$f(x)=x^2-2x+3$. ما هي $f\left(]-5;-1[\right)$؟`),
          options: [
            ok(same(R`$]6;38[$`)),
            no(same(R`$[6;38]$`), L(R`Intervalle ouvert et stricte monotonie : $f(-5)$ et $f(-1)$ ne sont pas atteints.`, R`Open interval and strict monotonicity: $f(-5)$ and $f(-1)$ aren’t attained.`, R`مجال مفتوح ورتابة قطعية: $f(-5)$ و$f(-1)$ لا تبلغان.`), 'image-nature'),
            no(same(R`$]2;38[$`), L(R`$2$ est la valeur au sommet $x=1$, hors de l’intervalle.`, R`$2$ is the value at the vertex $x=1$, outside the interval.`, R`$2$ هي القيمة في الرأس $x=1$ خارج المجال.`), 'image-endpoints'),
            no(L(R`$]38;6[$, c’est-à-dire vide`, R`$]38;6[$, i.e. empty`, R`$]38;6[$ أي مجموعة فارغة`), L(R`$f$ est décroissante : on range les bornes dans l’ordre, $]f(-1);f(-5)[$.`, R`$f$ is decreasing: put the bounds in order, $]f(-1);f(-5)[$.`, R`$f$ تناقصية: نرتب الأطراف، $]f(-1);f(-5)[$.`), 'monotone-direction')
          ], answer: 0,
          explanation: L(R`Sur $]-5;-1[$, $f$ est continue et strictement décroissante : $f(]-5;-1[)=]f(-1);f(-5)[=]1+2+3;25+10+3[=]6;38[$.`, R`On $]-5;-1[$, $f$ is continuous and strictly decreasing: $f(]-5;-1[)=]f(-1);f(-5)[=]1+2+3;25+10+3[=]6;38[$.`, R`على $]-5;-1[$ الدالة $f$ متصلة وتناقصية قطعا: $f(]-5;-1[)=]f(-1);f(-5)[=]1+2+3;25+10+3[=]6;38[$.`) },
        { id: 'k9-a2', difficulty: 2, skill: L('Borne irrationnelle', 'Irrational endpoint', 'طرف لاجذري'),
          stem: L(R`$f(x)=x^2-2x+3$. Que vaut $f\left([\sqrt2;+\infty[\right)$ ?`, R`$f(x)=x^2-2x+3$. What is $f\left([\sqrt2;+\infty[\right)$?`, R`$f(x)=x^2-2x+3$. ما هي $f\left([\sqrt2;+\infty[\right)$؟`),
          options: [
            ok(same(R`$[5-2\sqrt2;+\infty[$`)),
            no(same(R`$[2;+\infty[$`), L(R`$1<\sqrt2$ : le sommet n’est pas dans l’intervalle.`, R`$1<\sqrt2$: the vertex isn’t in the interval.`, R`$1<\sqrt2$: الرأس ليس في المجال.`), 'image-endpoints'),
            no(same(R`$]5-2\sqrt2;+\infty[$`), L(R`$\sqrt2$ appartient à l’intervalle : $f(\sqrt2)$ est atteint.`, R`$\sqrt2$ belongs to the interval: $f(\sqrt2)$ is attained.`, R`$\sqrt2$ تنتمي إلى المجال: $f(\sqrt2)$ تبلغ.`), 'image-nature'),
            no(same(R`$[5+2\sqrt2;+\infty[$`), L(R`$f(\sqrt2)=2-2\sqrt2+3=5-2\sqrt2$.`, R`$f(\sqrt2)=2-2\sqrt2+3=5-2\sqrt2$.`, R`$f(\sqrt2)=2-2\sqrt2+3=5-2\sqrt2$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$[\sqrt2;+\infty[\subset[1;+\infty[$ où $f$ croît strictement : image $\left[f(\sqrt2);+\infty\right[=[5-2\sqrt2;+\infty[$.`, R`$[\sqrt2;+\infty[\subset[1;+\infty[$ where $f$ is strictly increasing: image $\left[f(\sqrt2);+\infty\right[=[5-2\sqrt2;+\infty[$.`, R`$[\sqrt2;+\infty[\subset[1;+\infty[$ حيث $f$ تزايدية قطعا: الصورة $\left[f(\sqrt2);+\infty\right[=[5-2\sqrt2;+\infty[$.`) }
      ],
      mastery: [
        { id: 'k9-m1', difficulty: 3, skill: L('Produit croissant', 'Increasing product', 'جداء تزايدي'),
          stem: L(R`$f(x)=2x\sqrt{x+1}$. Que vaut $f([3;5])$ ?`, R`$f(x)=2x\sqrt{x+1}$. What is $f([3;5])$?`, R`$f(x)=2x\sqrt{x+1}$. ما هي $f([3;5])$؟`),
          options: [
            ok(same(R`$[12;10\sqrt6]$`)),
            no(same(R`$[12;10\sqrt5]$`), L(R`$f(5)=10\sqrt{5+1}=10\sqrt6$.`, R`$f(5)=10\sqrt{5+1}=10\sqrt6$.`, R`$f(5)=10\sqrt{5+1}=10\sqrt6$.`), 'algebra'),
            no(same(R`$[6;10\sqrt6]$`), L(R`$f(3)=6\sqrt4=12$.`, R`$f(3)=6\sqrt4=12$.`, R`$f(3)=6\sqrt4=12$.`), 'algebra'),
            no(same(R`$]12;10\sqrt6[$`), L(R`Image d’un segment par une fonction continue : un segment, bornes atteintes.`, R`Image of a segment under a continuous function: a segment, endpoints attained.`, R`صورة قطعة بدالة متصلة: قطعة والأطراف تبلغ.`), 'image-nature')
          ], answer: 0,
          explanation: L(R`Sur $[3;5]$, $2x$ et $\sqrt{x+1}$ sont continues, positives et strictement croissantes, donc leur produit aussi : $f([3;5])=[f(3);f(5)]=[12;10\sqrt6]$.`, R`On $[3;5]$, $2x$ and $\sqrt{x+1}$ are continuous, positive and strictly increasing, so is their product: $f([3;5])=[f(3);f(5)]=[12;10\sqrt6]$.`, R`على $[3;5]$ الدالتان $2x$ و$\sqrt{x+1}$ متصلتان وموجبتان وتزايديتان قطعا، وكذلك جداؤهما: $f([3;5])=[f(3);f(5)]=[12;10\sqrt6]$.`) },
        { id: 'k9-m2', difficulty: 3, skill: L('Image et nombre de solutions', 'Image and number of solutions', 'الصورة وعدد الحلول'),
          stem: L(R`$f$ est continue et strictement croissante sur $]0;+\infty[$, avec $\lim\limits_{0^+}f=-\infty$ et $\lim\limits_{+\infty}f=2$. Que peut-on dire ?`, R`$f$ is continuous and strictly increasing on $]0;+\infty[$, with $\lim\limits_{0^+}f=-\infty$ and $\lim\limits_{+\infty}f=2$. What can be said?`, R`$f$ متصلة وتزايدية قطعا على $]0;+\infty[$ مع $\lim\limits_{0^+}f=-\infty$ و$\lim\limits_{+\infty}f=2$. ماذا يمكن القول؟`),
          options: [
            ok(L(R`$f(]0;+\infty[)=]-\infty;2[$ et $f(x)=1$ a exactement une solution`, R`$f(]0;+\infty[)=]-\infty;2[$ and $f(x)=1$ has exactly one solution`, R`$f(]0;+\infty[)=]-\infty;2[$ والمعادلة $f(x)=1$ تقبل حلا وحيدا`)),
            no(L(R`$f(]0;+\infty[)=]-\infty;2]$ et $f(x)=2$ a une solution`, R`$f(]0;+\infty[)=]-\infty;2]$ and $f(x)=2$ has a solution`, R`$f(]0;+\infty[)=]-\infty;2]$ والمعادلة $f(x)=2$ تقبل حلا`), L(R`$2$ est une limite en $+\infty$ : une fonction strictement croissante ne l’atteint jamais.`, R`$2$ is a limit at $+\infty$: a strictly increasing function never reaches it.`, R`$2$ نهاية في $+\infty$: الدالة التزايدية قطعا لا تبلغها أبدا.`), 'image-nature'),
            no(L(R`$f(]0;+\infty[)=]-\infty;2[$ et $f(x)=1$ a au moins une solution, peut-être plusieurs`, R`$f(]0;+\infty[)=]-\infty;2[$ and $f(x)=1$ has at least one solution, possibly several`, R`$f(]0;+\infty[)=]-\infty;2[$ والمعادلة $f(x)=1$ تقبل حلا على الأقل، وربما عدة حلول`), L(R`La stricte monotonie empêche deux antécédents : il y en a exactement un.`, R`Strict monotonicity rules out two preimages: there is exactly one.`, R`الرتابة القطعية تمنع وجود سابقين: يوجد سابق واحد بالضبط.`), 'ivt-converse'),
            no(L(R`$f(]0;+\infty[)=]2;+\infty[$`, R`$f(]0;+\infty[)=]2;+\infty[$`, R`$f(]0;+\infty[)=]2;+\infty[$`), L(R`Croissante de $-\infty$ vers $2$ : les valeurs sont sous $2$.`, R`Increasing from $-\infty$ to $2$: the values lie below $2$.`, R`تزايدية من $-\infty$ إلى $2$: القيم تحت $2$.`), 'monotone-direction')
          ], answer: 0,
          explanation: L(R`Image $\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[=]-\infty;2[$. Comme $1$ est dans l’image, il a un antécédent ; il est unique par stricte monotonie. C’est l’idée du théorème de la bijection.`, R`Image $\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[=]-\infty;2[$. Since $1$ is in the image, it has a preimage; it is unique by strict monotonicity. That is the idea of the bijection theorem.`, R`الصورة $\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[=]-\infty;2[$. بما أن $1$ ينتمي إلى الصورة فله سابق، وهو وحيد بفضل الرتابة القطعية. هذه فكرة مبرهنة التقابل.`) }
      ]
    }
  };
})(window.SUITES);
