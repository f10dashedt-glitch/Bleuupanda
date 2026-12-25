/* Les nombres complexes · Moroccan Darija (ary) explanations: same results as the French page, French mathematical terms kept. */
(function (S) {
  const C = S.concepts, R = String.raw;
  const D = (id, sci, child) => { C[id].sci.ary = sci; C[id].child.ary = child; };

  D('z1', R`<p><strong>علاش محتاجين مجموعة جديدة؟</strong> حيت ما كاينش شي عدد réel المربع ديالو هو $-1$. داكشي علاش كنزيدو واحد العدد سميتو $i$ وكيحقق $$i^2=-1.$$</p>
<div class="su-def"><p><strong>Définition.</strong> $\mathbb C$ هي مجموعة الأعداد $z$ اللي كيتكتبو $$z=x+iy\qquad (x,y)\in\mathbb R^2 .$$ هاد الكتابة سميتها <strong>forme algébrique</strong>.</p></div>
<p>أي عدد réel راه حتى هو complexe: $\mathbb R\subset\mathbb C$.</p>
<p><strong>كيفاش كنحسبو؟</strong> نفس القواعد ديال $\mathbb R$، غير بدل $i^2$ بـ $-1$ وجمع: $$(2+i)(3+4i)=6+8i+3i+4i^2=2+11i.$$</p>
<p><strong>Puissances de $i$:</strong> $1,\ i,\ -1,\ -i$ ومن بعد كيتعاودو. شوف غير الباقي ديال $n$ على $4$.</p>
<aside class="su-focus" data-kind="cond"><p>$x$ و$y$ خاصهم يكونو <strong>réels</strong>. ديما كتبها.</p></aside>`, R`<p>العدد réel بحال عنوان فزنقة: عدد واحد كافي. العدد complexe بحال عنوان فمدينة: خاصك <strong>جوج</strong>، واحد لليمين ($x$) وواحد للفوق ($y$).</p><p>تعامل مع $i$ بحال شي حرف، وفين ما لقيتي $i\times i$ كتب $-1$.</p>`);

  D('z2', R`<p>عندنا $z=x+iy$ و$(x,y)\in\mathbb R^2$.</p>
<div class="su-def"><ul><li>$x=\mathrm{Re}(z)$: la partie réelle؛</li><li>$y=\mathrm{Im}(z)$: la partie imaginaire.</li></ul></div>
<div class="su-key"><p><strong>Égalité:</strong> $$z=z'\iff\begin{cases}\mathrm{Re}(z)=\mathrm{Re}(z')\\ \mathrm{Im}(z)=\mathrm{Im}(z')\end{cases}$$ يعني égalité وحدة ف $\mathbb C$ كتعطيك <strong>جوج</strong> équations.</p></div>
<div class="su-key"><ul><li>$z\in\mathbb R\iff\mathrm{Im}(z)=0$؛</li><li>$z\in i\mathbb R\iff\mathrm{Re}(z)=0$ (imaginaire pur).</li></ul></div>
<p>مثال: $z=-4+7i$، $\mathrm{Re}(z)=-4$ و$\mathrm{Im}(z)=7$.</p>
<aside class="su-focus" data-kind="mistake"><p>la partie imaginaire راها عدد <strong>réel</strong>: $7$ ماشي $7i$.</p></aside>`, R`<p>كل complexe عندو بطاقة فيها جوج خانات: «réel» و«imaginaire». باش يكونو جوج متساويين خاص الخانات بجوج يتشابهو.</p><p>إلا كانت الخانة «imaginaire» هي $0$ فالعدد réel. وإلا كانت «réel» هي $0$ فهو imaginaire pur.</p>`);

  D('z3', R`<div class="su-key"><p>لكل $z,z'\in\mathbb C$ ولكل $\alpha$ <strong>réel</strong>:</p><ul><li>$\mathrm{Re}(z+z')=\mathrm{Re}(z)+\mathrm{Re}(z')$ و$\mathrm{Im}(z+z')=\mathrm{Im}(z)+\mathrm{Im}(z')$؛</li><li>$\mathrm{Re}(\alpha z)=\alpha\,\mathrm{Re}(z)$ و$\mathrm{Im}(\alpha z)=\alpha\,\mathrm{Im}(z)$؛</li><li>$\mathrm{Re}(iz)=-\mathrm{Im}(z)$ و$\mathrm{Im}(iz)=\mathrm{Re}(z)$.</li></ul></div>
<p><strong>Démonstration ديال la somme:</strong> $z+z'=(x+x')+i(y+y')$. حيت $x+x'$ و$y+y'$ réels، هادي هي la forme algébrique وكنقراو منها الجواب.</p>
<p><strong>ديال $iz$:</strong> $i(x+iy)=ix+i^2y=-y+ix$.</p>
<p>ونفس الشي مع شحال من عدد: $$\mathrm{Re}\left(\sum_{k=1}^{n}z_k\right)=\sum_{k=1}^{n}\mathrm{Re}(z_k).$$</p>
<aside class="su-focus" data-kind="mistake"><p>مع le produit ما كايناش هاد القاعدة: $\mathrm{Re}(zz')\neq\mathrm{Re}(z)\mathrm{Re}(z')$ فالعموم.</p></aside>`, R`<p>عندك جوج صنادق: «réel» و«imaginaire». ملي كتجمع، كتجمع كل صندوق مع خوه.</p><p>ولكن ملي كتضرب ف $i$، الصنادق <strong>كيتبدلو</strong> بيناتهم، وواحد فيهم كياخد إشارة ناقص حيت $i^2=-1$.</p>`);

  D('z4', R`<div class="su-def"><p><strong>Définition.</strong> $z=x+iy$ مع $x,y$ réels. <strong>Le conjugué</strong> ديالو هو $$\overline z=x-iy.$$</p></div>
<p>فالرسم: $M(z)$ و$M'(\overline z)$ symétriques بالنسبة ل l’axe des réels.</p>
<div class="su-key"><ol><li>$\mathrm{Re}(\overline z)=\mathrm{Re}(z)$ و$\mathrm{Im}(\overline z)=-\mathrm{Im}(z)$؛</li><li>$z\in\mathbb R\iff\overline z=z$؛</li><li>$z\in i\mathbb R\iff\overline z=-z$؛</li><li>$z+\overline z=2\,\mathrm{Re}(z)$؛</li><li>$z-\overline z=2i\,\mathrm{Im}(z)$.</li></ol></div>
<p>علاش؟ $(x+iy)+(x-iy)=2x$ و$(x+iy)-(x-iy)=2iy$. صافي.</p>
<aside class="su-focus" data-kind="exam"><p>إلا لقيتي équation فيها $z$ و$\overline z$ بجوج: حط $z=x+iy$ ودير l’identification.</p></aside>`, R`<p>تخيل l’axe des réels هو الما ديال شي بحيرة. $z$ الفوق، والخيال ديالو فالما هو $\overline z$: نفس البلاصة أفقيا والارتفاع معكوس.</p><p>إلا كانت النقطة فوق الما نيشان، الخيال ديالها هو هي: يعني العدد réel.</p>`);

  D('z5', R`<div class="su-key"><p>لكل $z,z'\in\mathbb C$:</p><ul><li>$\overline{z+z'}=\overline z+\overline{z'}$؛</li><li>$\overline{z\,z'}=\overline z\;\overline{z'}$؛</li><li>إلا $z'\neq0$: $\overline{\left(\dfrac{z}{z'}\right)}=\dfrac{\overline z}{\overline{z'}}$؛</li><li>$\overline{z^n}=\left(\overline z\right)^n$ (مع $z\neq0$ إلا كان $n< 0$).</li></ul></div>
<p><strong>عمليا:</strong> باش تدير le conjugué ديال شي expression، بدل $z$ بـ $\overline z$ و$i$ بـ $-i$، والأعداد réels خليهم كيف ما هما: $$\overline{\left(\frac{3z+i}{z-2i}\right)}=\frac{3\overline z-i}{\overline z+2i}.$$</p>
<aside class="su-focus" data-kind="mistake"><p>ما تنساش $i$: $\overline{iz}=-i\,\overline z$.</p></aside>`, R`<p>le conjugué بحال المراية. تحسب عاد تشوف فالمراية، ولا تشوف كل عدد فالمراية عاد تحسب: كتوصل لنفس البلاصة.</p><p>يعني بلا ما développer: دوز كلشي فالمراية طرف بطرف. وحتى $i$ عندو خيال: $-i$.</p>`);

  D('z6', R`<p><strong>المشكل:</strong> مادام $i$ ف le dénominateur، ما زال ما عندناش la forme algébrique.</p>
<div class="su-key"><p><strong>الفكرة:</strong> $z'\,\overline{z'}=x'^2+y'^2$ عدد réel positif. إذن كنضربو الفوق والتحت ف le conjugué ديال التحت: $$\frac{z}{z'}=\frac{z\,\overline{z'}}{x'^2+y'^2}.$$</p></div>
<p>مثال: $\dfrac{4+i}{2-3i}=\dfrac{(4+i)(2+3i)}{4+9}=\dfrac{5+14i}{13}$.</p>
<p>وحالة ساهلة: $\dfrac1i=-i$.</p>
<aside class="su-focus" data-kind="mistake"><p>عمرك ما تقسم le dénominateur: $\dfrac{1}{2+i}\neq\dfrac12+\dfrac1i$.</p></aside>`, R`<p>بحال $\dfrac1{\sqrt2}$ ملي كتضرب الفوق والتحت ف $\sqrt2$ باش تحيد la racine من التحت. هنا بغينا نحيدو $i$ من التحت.</p><p>الأداة هي le conjugué: $(2+i)(2-i)=5$، ما بقى حتى $i$.</p>`);

  D('z7', R`<div class="su-def"><p><strong>Définition.</strong> $z=x+iy$ مع $x,y$ réels. <strong>Le module</strong>: $$|z|=\sqrt{x^2+y^2}.$$</p></div>
<div class="su-key"><p><strong>العلاقة مع le conjugué:</strong> $$z\,\overline z=|z|^2=x^2+y^2 .$$</p></div>
<p><strong>Démonstration:</strong> $(x+iy)(x-iy)=x^2-i^2y^2=x^2+y^2$.</p>
<ul><li>$|z|\ge0$ و$|z|=0\iff z=0$؛</li><li>$|\mathrm{Re}(z)|\le|z|$ و$|\mathrm{Im}(z)|\le|z|$؛</li><li>$|\overline z|=|z|$.</li></ul>
<p>مثال: $|6-8i|=\sqrt{36+64}=10$.</p>
<aside class="su-focus" data-kind="mistake"><p>ما تحطش $i$ تحت la racine، وما تنساش les carrés.</p></aside>`, R`<p>باش تمشي من الدار ($0$) للنقطة $z$ كتمشي $x$ لليمين و$y$ للفوق. le module هو المسافة <strong>نيشان</strong>.</p><p>المسافة عمرها ما تكون سالبة وما فيها حتى $i$. هي l’hypoténuse ديال مثلث قائم.</p>`);

  D('z8', R`<div class="su-key"><ul><li>$|z\,z'|=|z|\,|z'|$؛</li><li>إلا $z'\neq0$: $\left|\dfrac z{z'}\right|=\dfrac{|z|}{|z'|}$؛</li><li>$|z^n|=|z|^n$؛</li><li>$|z+z'|\le|z|+|z'|$: <strong>inégalité triangulaire</strong>.</li></ul></div>
<p><strong>Démonstration ديال le produit:</strong> $|zz'|^2=zz'\,\overline{zz'}=z\overline z\,z'\overline{z'}=|z|^2|z'|^2$، والموديلات موجبين.</p>
<p>مثال بلا ما développer: $\left|\dfrac{(3+4i)^2}{1-i}\right|=\dfrac{25}{\sqrt2}$.</p>
<aside class="su-focus" data-kind="mistake"><p>مع la somme عندنا غير <strong>inégalité</strong>: $|1+i|=\sqrt2$ ولكن $|1|+|i|=2$.</p></aside>
<aside class="su-focus" data-kind="exam"><p>شفتي puissance كبيرة وسط le module؟ ما تنشرش. خد le module ديال العدد الصغير وطلعو ل la puissance.</p></aside>`, R`<p>الضرب ف complexe هو تكبير ولا تصغير: تكبير ب $2$ ومن بعد ب $3$ هو تكبير ب $6$.</p><p>الجمع هو المشي: إلا درتي شي دورة فالطريق، كتلقى راسك قرب من داكشي اللي مشيتي كامل. الطريق النيشان ديما أقصر.</p>`);

  D('z9', R`<p><strong>الوضعية:</strong> كيعطيك $|z|=1$ وكيقول ليك بين بلي شي عدد $w$ réel ولا imaginaire pur. le conjugué هو أسرع طريق.</p>
<div class="su-key"><ul><li>$w\in\mathbb R\iff\overline w=w$؛</li><li>$w\in i\mathbb R\iff\overline w=-w$؛</li><li>إلا كان $|z|=1$: $z\,\overline z=1$ إذن $\overline z=\dfrac1z$.</li></ul></div>
<p><strong>مثال:</strong> $|z|=1$ و$w=i\left(z-\dfrac1z\right)$. $$\overline w=-i\left(\frac1z-z\right)=i\left(z-\frac1z\right)=w .$$ إذن $w\in\mathbb R$.</p>
<aside class="su-focus" data-kind="cond"><p>$\overline z=\dfrac1z$ صحيحة <strong>غير</strong> إلا كان $|z|=1$. وإلا كان $|z|=r$ راه $\overline z=\dfrac{r^2}z$.</p></aside>`, R`<p>بغيتي تعرف واش $w$ فوق الما (réel)؟ شوف الخيال ديالو: إلا جا فنفس البلاصة، راه فوق الما.</p><p>وإلا كان $z$ على بعد $1$ من الدار، كاين طريق مختصر: الخيال ديالو هو l’inverse ديالو.</p>`);

  D('z10', R`<div class="su-def"><p><strong>Définition.</strong> النقطة $M(x;y)$ <strong>l’affixe</strong> ديالها هو $z_M=x+iy$، و$M$ هي <strong>l’image</strong> ديال $z$. و$\overrightarrow{OM}$ عندها نفس l’affixe.</p></div>
<div class="su-key"><ul><li>$z_{\overrightarrow{AB}}=z_B-z_A$؛</li><li>le milieu ديال $[AB]$: $z_I=\dfrac{z_A+z_B}2$؛</li><li>$OM=|z|$.</li></ul></div>
<p>جوج vecteurs متساويين يعني les affixes ديالهم متساويين. مثلا $OABC$ parallélogramme $\iff z_A=z_B-z_C$.</p>
<aside class="su-focus" data-kind="mistake"><p>«الوصول ناقص الانطلاق»: $\overrightarrow{AB}$ هي $z_B-z_A$ ماشي العكس.</p></aside>`, R`<p>l’affixe هو العنوان ديال النقطة مكتوب بعدد واحد. $(3;2)$ ساكنة ف $3+2i$.</p><p>باش تمشي من $A$ ل $B$: عنوان الوصول ناقص عنوان الانطلاق. و le milieu هو المعدل ديال جوج عناوين.</p>`);

  D('z11', R`<p>$A,B,C$ ثلاثة ديال النقط <strong>مختلفين</strong>.</p>
<div class="su-key"><p>$$A,B,C\ \text{alignés}\iff\frac{z_B-z_A}{z_C-z_A}\in\mathbb R .$$</p><p>وإلا $A\neq B$ و$C\neq D$: $$(AB)\parallel(CD)\iff\frac{z_B-z_A}{z_D-z_C}\in\mathbb R^* .$$</p></div>
<p><strong>Démonstration:</strong> alignés يعني $\overrightarrow{AB}=k\,\overrightarrow{AC}$ مع $k$ réel، يعني $z_B-z_A=k(z_C-z_A)$. و$z_C-z_A\neq0$ حيت $A\neq C$، إذن نقدرو نقسمو: le quotient هو $k$.</p>
<aside class="su-focus" data-kind="exam"><p>كتب ثلاثة ديال الجمل: النقط مختلفين، le quotient خرج réel، إذن النقط alignés.</p></aside>`, R`<p>نتا ف $A$، صاحبك ف $B$ وواحد آخر ف $C$. إلا قدرتي تشير ليهم بجوج بنفس الاتجاه، راكم فخط واحد.</p><p>نفس الاتجاه يعني سهم هو تكبير ديال الآخر: كتضرب ف عدد réel. إلا احتاجيتي $i$، راه درتي، إذن ماشي alignés.</p>`);

  D('z12', R`<div class="su-key"><p>$$AB=|z_B-z_A| .$$ إذن $|z-a|$ هي المسافة $AM$ بين $M(z)$ و$A(a)$.</p><ul><li>$|z-a|=r$: <strong>cercle</strong> المركز $A$ و le rayon $r$؛</li><li>$|z-a|\le r$: <strong>disque fermé</strong>؛</li><li>$|z-a|=|z-b|$: <strong>médiatrice</strong> ديال $[AB]$.</li></ul></div>
<p><strong>كيفاش نوصلو ل $|z-a|$؟</strong></p>
<ul><li>الإشارة: $|z+3-i|=|z-(-3+i)|$؛</li><li>le coefficient: $|2z-6|=2|z-3|$؛</li><li>مع $i$: $|iz+1|=|i|\,|z-i|=|z-i|$؛</li><li>مع le conjugué: $|\overline z-a|=|z-\overline a|$.</li></ul>
<aside class="su-focus" data-kind="mistake"><p>المركز كتقراه من بعد ما تكتب <strong>ناقص</strong>: ف $|z+3-i|$ المركز ماشي $3-i$.</p></aside>`, R`<p>$|z-a|$ قراها «المسافة بين $M$ و$A$». هادشي اللي كاين.</p><p>«أنا بعيد ب $3$ ميترو على البوطو $A$»: كتدور على cercle. «بعيد على $A$ قد ما بعيد على $B$»: راك فوق la médiatrice.</p>`);
})(window.SUITES);
