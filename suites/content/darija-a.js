/* Suites numériques: Moroccan Darija (ary) explanations, concepts c1 to c7.
   A Moroccan teacher's voice, French mathematical terms kept; same content and results as the
   French page of each concept. Uses the teaching components labelled by suites/app.js. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.c1.sci.ary = R`<div class="su-def"><p><strong>Une suite numérique</strong> هي application معرفة على جزء $I$ من $\mathbb N$ وكتعطي قيم فـ $\mathbb R$:</p><p>$$u : I \to \mathbb{R},\qquad n \longmapsto u_n .$$</p></div>
<p>العدد $u_n$ هو <strong>le terme de rang</strong> $n$ (ولا d’indice $n$). الـ suite كاملة كنكتبوها $(u_n)_{n\in I}$، وبزاف ديال المرات $(u_n)_{n\ge n_0}$ ملي $I=\{n\in\mathbb{N}\mid n\ge n_0\}$.</p>
<aside class="su-focus" data-kind="mistake"><p>$(u_n)$ هي الحاجة كاملة (l’application)؛ $u_n$ غير عدد حقيقي واحد. ما تخلطش بيناتهم فالتحرير.</p></aside>
<aside class="su-focus" data-kind="obs"><p>L’indice كيدل على <strong>البلاصة</strong>، ماشي على ترتيب الحساب: $u_3$ هو le terme de rang 3. إلا الـ suite كتبدا من $u_0$، راه هو الـ terme الرابع.</p></aside>
<aside class="su-focus" data-kind="cond"><p>المجموعة $I$ مهمة: $u_n=\dfrac{1}{n}$ ما عندها معنى غير لـ $n\ge 1$، إذن $I=\mathbb{N}^*$.</p></aside>`;
  C.c1.child.ary = R`<p>تخيل صف ديال الخزانات منمرين $0, 1, 2, 3, \dots$ فكل خزانة كنحطو <strong>عدد واحد</strong> بوحدو.</p>
<ul><li>النمرة اللي مكتوبة على الباب، هي le rang $n$.</li><li>العدد اللي داخل، هو $u_n$.</li><li>الصف كامل ديال الخزانات، هو الـ suite $(u_n)$.</li></ul>
<p>إلا بدينا نحسبو من الخزانة $0$، الخزانة نمرة 3 هي <strong>الرابعة</strong>. النمرة اللي على الباب ما كتبدلش، واخا تحل الخزانات بلا ترتيب.</p>
<p>ومرات شي خزانات ما كايناش: مع $u_n=\dfrac{1}{n}$، الخزانة $0$ غادي تكون قسمة على صفر، إذن الصف كيبدا من الخزانة $1$.</p>`;

  C.c2.sci.ary = R`<p>الـ suite تقدر تتعرف بجوج طرق.</p>
<p><strong>1. الشكل الصريح (forme explicite)</strong>: $u_n=f(n)$. كل terme كيتحسب نيشان من الـ rang ديالو. باش تلقى $u_{12}$، كتبدل $n$ بـ $12$.</p>
<p><strong>2. بالترجع (par récurrence)</strong>: كيعطيوك terme بدئي، مثلا $u_0$، وعلاقة $u_{n+1}=f(u_n)$. كل terme كيتحسب من <strong>اللي قبلو</strong>، إذن:</p>
<ul><li>الـ terme البدئي ضروري: نفس العلاقة مع $u_0$ آخر كتعطي suite أخرى؛</li><li>$f$ كتطبق على الـ terme $u_n$، ماشي على l’indice $n$.</li></ul>
<aside class="su-focus" data-kind="cond"><p>رد البال للـ indices. إلا كان أول terme هو $u_0$، باش توصل لـ $u_n$ خاصك $n$ ديال الدوزات من $u_k$ لـ $u_{k+1}$. إلا كان أول terme هو $u_1$، كاينين غير $n-1$: الصيغة كتبدل.</p></aside>
<p><strong>مثال.</strong> $u_0=1$ و $u_{n+1}=2u_n+1$ كيعطيو $u_1=3$، $u_2=7$، $u_3=15$.</p>
<details class="su-think"><summary>واش هاد الحسابات كتبرهن بلي $u_n=2^{n+1}-1$؟</summary><p>لا. كتخليك <em>تخمن</em> (conjecturer) $u_n=2^{n+1}-1$، ولكن البرهان كيبقى خاصو récurrence.</p></details>`;
  C.c2.child.ary = R`<p><strong>الشكل الصريح = وصفة.</strong> بغيتي العدد ديال الخزانة 12؟ كتقرا الوصفة مع $n=12$ وسالينا. ما محتاجش الخزانات الأخرين.</p>
<p><strong>La récurrence = دروج.</strong> باش تعرف فين نتا فالدروجة 4، خاصك تعرف فين كنتي فالدروجة 3، ومن بعد 2، ومن بعد 1… حتى للدروجة اللولة. بلا الدروجة اللولة، ما تقدرش تطلع.</p>
<p>حسب القفزات: من الدروجة 0 للدروجة $n$، كدير $n$ قفزات. من الدروجة 1 للدروجة $n$، غير $n-1$.</p>`;

  C.c3.sci.ary = R`<p>$(u_n)$ معرفة على $I$. الـ suite كتكون:</p>
<ul><li><strong>croissante</strong> إلا $u_{n+1}\ge u_n$ لكل $n\in I$ (strictement: $u_{n+1}>u_n$)؛</li>
<li><strong>décroissante</strong> إلا $u_{n+1}\le u_n$ لكل $n\in I$ (strictement: $u_{n+1}\lt u_n$)؛</li>
<li><strong>constante</strong> إلا $u_{n+1}=u_n$ لكل $n\in I$.</li></ul>
<p>كتكون <strong>monotone</strong> إلا كانت croissante ولا décroissante. عندنا ثلاثة د الطرق:</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p><strong>A. إشارة $u_{n+1}-u_n$.</strong> موجبة لكل $n$: croissante؛ سالبة: décroissante. هادي هي الطريقة الأقوى، حتى إلا الـ termes كيتنعدمو ولا كيبدلو الإشارة.</p></div>
<div class="su-board-step" data-role="step"><p><strong>B. نقارنو $\dfrac{u_{n+1}}{u_n}$ مع $1$</strong>، غير إلا $u_n>0$ لكل $n$. مزيانة للجداءات والقوى.</p></div>
<div class="su-board-step" data-role="step"><p><strong>C. إلا $u_n=f(n)$</strong>، كندرسو تغيرات $f$ على intervalle $[n_0,+\infty[$ فين $f$ معرفة: إلا $f$ croissante، $(u_n)$ حتى هي croissante.</p></div></div>
<aside class="su-focus" data-kind="mistake"><p>ما تقسمش أبدا على $u_n$ بلا ما تبرر بلي $u_n\ne 0$.</p></aside>
<aside class="su-focus" data-kind="exam"><p>هادا <strong>ماشي برهان</strong>: تحسب $u_0, u_1, u_2, u_3$ وتشوف بلي كيطلعو. الـ termes اللولين كيصلحو باش تخمن، ماشي باش تبرهن.</p></aside>`;
  C.c3.child.ary = R`<p>فكر فدروج.</p>
<ul><li>كل دروجة أعلى من اللي قبلها (ولا فنفس العلو): الدروج <strong>طالع</strong>، الـ suite croissante.</li>
<li>كل دروجة أهبط (ولا بحالها): <strong>هابط</strong>، الـ suite décroissante.</li>
<li>كاع الدروجات فنفس العلو: كولوار مسطح، الـ suite constante.</li></ul>
<p>باش تعرف واش الدروج طالع، كتقيس <strong>الفرق فالعلو</strong> بين دروجة واللي من بعدها، لـ <em>كاع</em> الدروجات: هادا هو $u_{n+1}-u_n$.</p>
<p>تشوف غير 4 دروجات اللولين ما كافيش: الدروج يقدر يهبط من بعد. خاصك قاعدة كتخدم لكاع الدروجات.</p>`;

  C.c4.sci.ary = R`<div class="su-def"><ul><li>$(u_n)$ <strong>majorée</strong> إلا كاين $M\in\mathbb{R}$ بحيث $u_n\le M$ لكل $n$.</li>
<li>$(u_n)$ <strong>minorée</strong> إلا كاين $m\in\mathbb{R}$ بحيث $u_n\ge m$ لكل $n$.</li>
<li>$(u_n)$ <strong>bornée</strong> إلا كانت بجوج: $m\le u_n\le M$ لكل $n$.</li></ul></div>
<aside class="su-focus" data-kind="mistake"><p>ترتيب الـ quantificateurs مهم: $\exists M,\ \forall n,\ u_n\le M$. العدد $M$ كنختاروه <strong>مرة وحدة</strong> وما كيتعلقش بـ $n$. إذن "$u_n\le n+1$ لكل $n$" ما كتبرهن والو.</p></aside>
<p>La monotonie والحدود مستقلين: $u_n=n$ croissante ولكن ماشي majorée؛ $u_n=(-1)^n$ bornée ولكن ماشي monotone. نتيجة وحدة مباشرة: suite croissante على $\{n\ge n_0\}$ هي minorée بـ $u_{n_0}$، حيت $u_n\ge u_{n_0}$ لكل $n\ge n_0$.</p>
<p><strong>نبرهنو $u_n\le M$ بالترجع</strong> (suite معرفة بـ $u_{n+1}=f(u_n)$):</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p><em>Initialisation</em>: نتأكدو بلي $u_{n_0}\le M$.</p></div>
<div class="su-board-step" data-role="step"><p><em>Hérédité</em>: نفترضو $u_n\le M$ لـ $n$ ثابت، ونبرهنو $u_{n+1}\le M$ بعلاقة الترجع.</p></div>
<div class="su-board-step" data-role="concl"><p><em>Conclusion</em>: $u_n\le M$ لكل $n\ge n_0$.</p></div></div>
<aside class="su-focus" data-kind="exam"><p>النقطة الصعيبة هي تستعمل بصح الفرضية $u_n\le M$، ماشي تعاود تنقلها. مثال: $u_0=0$، $u_{n+1}=\sqrt{u_n+2}$. إلا $0\le u_n\le 2$، إذن $2\le u_n+2\le 4$، وحيت الجذر المربع croissante، $\sqrt{2}\le u_{n+1}\le 2$.</p></aside>`;
  C.c4.child.ary = R`<p>تخيل الـ termes بحال بالونات فبيت.</p>
<ul><li><strong>Majorée</strong>: كاين <strong>سقف</strong> حتى بالون ما كيفوتو.</li>
<li><strong>Minorée</strong>: كاين <strong>أرض</strong> حتى بالون ما كيهبط تحتها.</li>
<li><strong>Bornée</strong>: سقف وأرض بجوج.</li></ul>
<p>السقف خاصو يبقى فنفس العلو لكاع البالونات. "سقف" كيطلع مع كل بالون جديد ماشي سقف.</p>
<p>تطلع ماشي معناها توصل للسقف: دروج يقدر يطلع ديما. وتبقى فالبيت ماشي معناها تطلع: بالون يقدر ينقز الفوق والتحت.</p>
<p>La récurrence هي <strong>الدومينو</strong>: الأول كيطيح (initialisation)، وكل دومينو طاح كيطيح اللي من بعدو (hérédité). إذن كيطيحو كاملين.</p>`;

  C.c5.sci.ary = R`<p><strong>Arithmétique de raison $r$</strong>: $u_{n+1}=u_n+r$ لكل $n$.</p>
<ul><li>الحد العام: $u_n=u_p+(n-p)r$، خصوصا $u_n=u_0+nr$ ولا $u_n=u_1+(n-1)r$.</li>
<li>المجموع من $u_p$ لـ $u_n$: $N\times\dfrac{u_p+u_n}{2}$ مع $N=n-p+1$ terme (ماشي $n-p$).</li>
<li>التغيرات: $r>0$ strictement croissante، $r\lt0$ strictement décroissante، $r=0$ constante.</li></ul>
<p><strong>Géométrique de raison $q$</strong>: $u_{n+1}=q\,u_n$ لكل $n$.</p>
<ul><li>الحد العام: $u_n=u_p\,q^{\,n-p}$، خصوصا $u_n=u_0q^n$ ولا $u_n=u_1q^{\,n-1}$.</li>
<li>المجموع من $u_p$ لـ $u_n$ ($q\ne 1$): $u_p\,\dfrac{1-q^{\,n-p+1}}{1-q}$؛ خصوصا $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$. إلا $q=1$: $N\times u_p$.</li></ul>
<p><strong>السلوك ديال $u_n=u_0q^n$</strong> (الحالة $u_0>0$؛ إلا $u_0\lt0$ كلشي كيتقلب حيت $u_n=-|u_0|q^n$):</p>
<ul><li>$q>1$: croissante، $u_n\to+\infty$؛</li>
<li>$0\lt q\lt1$: $q^n\to 0$، إذن $u_n\to 0$؛</li>
<li>$-1\lt q\lt0$: الإشارة كتبدل و $u_n\to 0$؛</li>
<li>$q\le -1$: $q=-1$ كتبدل بين جوج قيم؛ $q\lt-1$ كتبدل والسعة كتكبر، بلا نهاية.</li></ul>
<aside class="su-focus" data-kind="mistake"><p>"Raison سالبة" ماشي معناها "décroissante": الإشارة كتبدل. و $\dfrac{u_{n+1}}{u_n}$ ما كتستعملش غير إلا $u_n\ne 0$: باش تعرف suite géométrique، الأحسن تبين $u_{n+1}=q\,u_n$ مع $q$ ما كيتعلقش بـ $n$.</p></aside>
<aside class="su-focus" data-kind="exam"><p>عدد الـ termes من $u_p$ لـ $u_n$ هو $n-p+1$. هاد "$+1$" كينساوه بزاف فالامتحان.</p></aside>`;
  C.c5.child.ary = R`<p><strong>Arithmétique = حصالة.</strong> كل سيمانة كتزيد نفس المبلغ، مثلا 5 دراهم. من بعد $n$ سيمانات: البداية $+\,5n$. تزيد عدد موجب ديما كيطلع.</p>
<p><strong>Géométrique = photocopieuse.</strong> فكل مرحلة كت<em>ضرب</em> فنفس العدد $q$.</p>
<ul><li>$q=2$: الكومة كتضاعف كل مرة، كتكبر بالزربة.</li>
<li>$q=\frac{1}{2}$: كتقسم على جوج كل مرة، كتقرب من $0$ بلا ما توصلو.</li>
<li>$q$ سالب: <strong>جعجاعة</strong>. مرة لليمين (موجب)، مرة لليسار (سالب). ما كتهبطش: كتبدل الجهة.</li></ul>
<p>باش تجمع $1+2+3+\dots+10$، طوي اللائحة على جوج: $1+10$، $2+9$، … كل زوج كيعطي $11$، وكاينين $5$ أزواج. هادي هي الصيغة "عدد الـ termes × (الأول + اللخر) ÷ 2".</p>`;

  C.c6.sci.ary = R`<p>كندرسو $u_{n+1}=a\,u_n+b$ (suite arithmético-géométrique).</p>
<p><strong>الحالة $a=1$</strong>: $u_{n+1}=u_n+b$، الـ suite arithmétique ديال raison $b$.</p>
<p><strong>الحالة $a\ne 1$</strong>، طريقة فجوج مراحل:</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p><strong>Point fixe</strong>: نقلبو على $\ell$ بحيث $\ell=a\ell+b$، يعني $\ell=\dfrac{b}{1-a}$.</p></div>
<div class="su-board-step" data-role="step"><p><strong>Suite auxiliaire</strong>: نضعو $v_n=u_n-\ell$. نطرحو $u_{n+1}=au_n+b$ و $\ell=a\ell+b$: $$v_{n+1}=a\,u_n+b-\ell=a(u_n-\ell)=a\,v_n .$$</p></div>
<div class="su-board-step" data-role="result"><p>$(v_n)$ géométrique ديال raison $a$: $v_n=a^n v_0$.</p></div></div>
<div class="su-key"><p><strong>للحفظ:</strong> $$u_n=\ell+a^n\,(u_0-\ell).$$</p></div>
<p><strong>مثال.</strong> $u_0=1$، $u_{n+1}=\frac{1}{2}u_n+2$. إذن $\ell=4$، $v_0=-3$ و $u_n=4-3\left(\frac{1}{2}\right)^n$.</p>
<aside class="su-focus" data-kind="mistake"><p>$\ell$ غير أداة ديال الحساب. كون $\ell=a\ell+b$ ما كيبرهنش بلي $u_n\to\ell$؛ هادشي كيتعلق بـ $a^n$ (فصل النهايات).</p></aside>`;
  C.c6.child.ary = R`<p>تخيل كلب مربوط فوتد مغروس فالنقطة $\ell$. فكل مرحلة، الكلب كيتحرك حسب القاعدة $u_{n+1}=au_n+b$.</p>
<p>تتبع الكلب نيشان صعيب. الحيلة: شوف بالأحرى <strong>المسافة بين الكلب والوتد</strong>، هي $v_n=u_n-\ell$.</p>
<p>وهنا العجب: فكل مرحلة، هاد المسافة غير كتت<strong>ضرب فـ $a$</strong>. ما بقاتش الجمعة اللي كتقلق، غير الضرب، بحال photocopieuse.</p>
<p>الوتد كتلقاه ملي تقلب على البلاصة فين الكلب غادي يبقى واقف: فين $\ell=a\ell+b$.</p>`;

  C.c7.sci.ary = R`<div class="su-def"><p><strong>نهاية منتهية.</strong> كنقولو بلي $(u_n)$ كتؤول للعدد الحقيقي $\ell$، وكنكتبو $\lim u_n=\ell$ ولا $u_n\to\ell$، إلا كل intervalle مفتوح فيه $\ell$ كيحتوي <strong>كاع</strong> الـ termes $u_n$ ابتداء من شي rang. بالـ quantificateurs:</p><p>$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ |u_n-\ell|\lt \varepsilon .$$</p></div>
<p>الـ rang $N$ كيتعلق بـ $\varepsilon$: كلما كان l’intervalle ضيق، كلما خاصك تمشي بعيد. إلا كانت النهاية موجودة، فهي وحيدة.</p>
<p><strong>نهاية لا منتهية.</strong> $u_n\to+\infty$ إلا كل intervalle $[A,+\infty[$ فيه كاع الـ termes ابتداء من شي rang (ونفس الشي لـ $-\infty$ مع $]-\infty,A]$).</p>
<ul><li><strong>Convergente</strong>: عندها نهاية <em>حقيقية منتهية</em>. مثال: $\dfrac{1}{n}\to 0$.</li>
<li><strong>Divergente</strong>: كتؤول لـ $\pm\infty$ (مثال: $n$)، ولا ما عندهاش نهاية (مثال: $(-1)^n$).</li></ul>
<aside class="su-focus" data-kind="mistake"><p>suite bornée تقدر ما تكونش convergente: $(-1)^n$ كتبقى فـ $[-1,1]$ بلا ما تستقر.</p></aside>
<aside class="su-focus" data-kind="obs"><p>إلا بدلنا عدد منتهي من الـ termes، النهاية ما كتبدلش: غير السلوك "ابتداء من شي rang" اللي كيحسب.</p></aside>
<p>إلا $u_n\to\ell$ مع $\ell>0$، إذن $u_n>0$ ابتداء من شي rang (خود l’intervalle $\left]\frac{\ell}{2},\frac{3\ell}{2}\right[$).</p>`;
  C.c7.child.ary = R`<p>تخيل بلاكة ديال الرماية، والنقطة اللي فالوسط هي $\ell$. الـ termes هوما سهام كتلوحهم واحد من بعد الآخر.</p>
<p>رسم حول الوسط حلقة رقيقة قد ما بغيتي. الـ suite <strong>converge</strong> نحو $\ell$ إلا، ابتداء من شي رمية، <strong>كاع</strong> السهام كيطيحو فهاد الحلقة. ماشي غير واحد: كاع اللي من بعد.</p>
<p>كلما كانت الحلقة رقيقة، كلما خاصك تصبر كثر قبل ما يبقاو كاع السهام فيها. ولكن ديما كتوصل.</p>
<p>إلا السهام كيمشيو بعاد كثر وكثر، الـ suite كتؤول للا نهاية. وإلا كينقزو بلا حبس بين جوج زوايا، ما كيقصدو حتى نقطة: ما كايناش نهاية.</p>`;
})();
