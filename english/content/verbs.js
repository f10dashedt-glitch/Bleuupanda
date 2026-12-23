/* English · the phrasal verbs of the class sheet (Tuesday 10 November), meanings as printed on it.
   One line per verb:  verb | group | page number printed on the sheet | meaning | fr | ar | sentence | 3 wrong verbs
   The sentence always takes the base form in ___. The 3 wrong verbs were chosen by hand so that none of them
   fits the sentence and none has the same meaning. The context sentences are written for bleuupanda. */
(function () {
  'use strict';
  const RAW = `
add up|pv1||logically fit; find the total|être logique ; additionner|يكون منطقيا؛ يجمع|His story does not ___: he says he was in two places at once.|eat out,wake up,take off
ask out|pv1||ask for a date|inviter à sortir|يدعو شخصا للخروج|Karim wants to ___ Salma, but he is too shy to invite her to the cinema.|look up,hand in,throw away
back up|pv1|88|move backward; make a "protection" copy|reculer ; faire une sauvegarde|يرجع إلى الخلف؛ ينسخ احتياطيا|Always ___ your files, or you may lose them all.|wake up,eat out,wait for
brush up|pv1||improve your knowledge, skill or memory|rafraîchir ses connaissances|ينعش معلوماته|I must ___ my English before the exam.|put on,throw away,check into
check into|pv1||report your arrival at a hotel, an airport, etc.|se présenter à la réception|يسجل وصوله (فندق، مطار)|We arrived late, so we could only ___ the hotel at midnight.|hand out,look like,turn down
cross out|pv1||show that something written is wrong by making an X across it|barrer, rayer|يشطب|If you write a wrong word, just ___ it ___ with your pen.|wake up,eat out,put on
cut down on|pv1||reduce in size or amount|réduire|يقلل من|The doctor told him to ___ sugar and coffee.|look like,wait for,set off
do over|pv1||do something again|refaire|يعيد فعل الشيء|There are too many mistakes in this work. You must ___ it ___.|put on,throw away,wake up
drop in|pv1||pay a short visit, often without warning|passer à l’improviste|يزور دون موعد|If you are near my house, please ___ for a cup of tea.|cross out,throw away,back up
eat out|pv1|88|have a meal in a restaurant|manger au restaurant|يأكل في المطعم|I do not want to cook tonight. Let's ___!|fill in,hand out,look up
fill in|pv1|88|add information to a form; complete a form|remplir (un formulaire)|يملأ (استمارة)|Please ___ this form with your name and address.|turn down,wake up,put on
hand in|pv1|88|submit homework, an assignment, etc.|rendre (un devoir)|يسلم (الواجب)|You must ___ your homework to the teacher on Monday.|wake up,look like,run out of
hand out|pv1|88|distribute|distribuer|يوزع|The teacher asked me to ___ the exam papers to everybody in the class.|put on,look up,run out of
hold on|pv1||wait (especially on the telephone)|patienter (au téléphone)|ينتظر (على الهاتف)|Could you ___ a moment, please? I will see if she is in her office.|hand out,eat out,throw away
keep on|pv1||continue|continuer à|يستمر في|Do not stop now! ___ trying and you will succeed.|hand in,cross out,put through
look for|pv1|88|try to find|chercher|يبحث عن|I cannot see my keys. Can you help me ___ them?|look like,run out of,put on
look like|pv1||resemble (in appearance)|ressembler à|يشبه|With that beard, you ___ your father.|look for,wait for,hand out
look up|pv1|32|find something in a book|chercher (dans un livre, un dictionnaire)|يبحث في كتاب أو قاموس|If you do not know a word, ___ it ___ in the dictionary.|turn down,put on,throw away
pick out|pv1||choose; select|choisir|يختار|There are fifty dresses here. ___ the one you like best.|run out of,hold on,wake up
pick up|pv1|88|lift; take up; get; improve; buy|ramasser ; aller chercher|يلتقط؛ يأخذ|Please ___ the paper that you dropped on the floor.|look like,turn down,wait for
put on|pv1||begin to wear; dress yourself|mettre (un vêtement)|يلبس|It is cold outside. ___ your coat before you go.|take off,throw away,look up
put through|pv1||connect a telephone caller to the number|mettre en communication|يوصل المكالمة|"I would like to speak to Mr Alami." — "One moment, I will ___ you ___."|wake up,throw away,look up
run out of|pv1||use all of something and have no more left|être à court de|ينفد منه|We must buy some milk before we ___ it.|hand out,put on,look like
set off|pv1||start a journey|se mettre en route|ينطلق في رحلة|The journey is long, so we will ___ at five in the morning.|look like,fill in,cross out
take off|pv1|88|remove anything that is worn on the body (especially clothes)|enlever (un vêtement)|يخلع|Please ___ your shoes before you enter the mosque.|put on,look for,wait for
throw away|pv1||discard; put in the garbage|jeter|يرمي|This bread is a week old. ___ it ___!|put on,wake up,look up
turn down|pv1|88|decrease the volume; refuse or reject|baisser (le son) ; refuser|يخفض الصوت؛ يرفض|The music is too loud. Please ___ it ___.|pick up,wake up,put on
wait for|pv1||wait until someone or something arrives|attendre|ينتظر|The bus is late. We will have to ___ it for half an hour.|look like,fill in,hand out
wake up|pv1||stop sleeping|se réveiller|يستيقظ|I ___ at six o'clock every morning.|look for,hand in,throw away
work out|pv1||exercise (usually in a gym) to build muscles|faire de l’exercice|يتمرن|She goes to the gym to ___ three times a week.|hand in,look up,fill in
act up|pv2||misbehave; not work properly|mal se conduire ; mal fonctionner|يسيء التصرف؛ لا يعمل جيدا|The children always ___ when their teacher leaves the classroom.|pass away,take after,ask after
ask after|pv2||inquire about someone|demander des nouvelles de|يسأل عن حال شخص|My aunt loves you: she always calls to ___ you and your health.|look down on,lay off,bring up
break down|pv2||lose control emotionally or mentally; stop working|craquer ; tomber en panne|ينهار؛ يتعطل|The car is very old. I am afraid it will ___ on the way.|ask after,tell off,look after
break up|pv2|25|end; separate|se séparer ; prendre fin|ينفصل؛ ينتهي|They argue every day. I think the couple will ___ soon.|take after,ask after,bring up
bring round|pv2||influence someone to your point of view|convaincre, rallier|يقنع برأيه|My father says no, but I will ___ him ___ to my point of view.|take after,ask after,see off
bring up|pv2|88|raise; rear; take care of a child|élever (un enfant)|يربي|It is not easy to ___ five children alone.|look back on,take after,give in
call on|pv2||ask someone for an answer|interroger (un élève)|يطلب من شخص الإجابة|I hope the teacher will not ___ me: I do not know the answer.|take after,look back on,give in
care for|pv2|14|take care of; attend; watch|s’occuper de, soigner|يعتني بـ|Nurses ___ sick people in hospitals.|fall for,tell off,take after
count on|pv2||depend on; rely on; trust|compter sur|يعتمد على|You can ___ me: I will always help you.|look down on,lay off,tell off
fall back on|pv2||use as a last resort|se rabattre sur|يلجأ إلى كحل أخير|If I lose my job, I have some savings to ___.|tell off,bring up,take after
fall for|pv2||be deceived; fall in love|se faire avoir ; tomber amoureux|ينخدع بـ؛ يقع في الحب|It is an old trick. Do not ___ it!|bring up,look after,take after
give away|pv2||betray; reveal|trahir, révéler|يفشي، يخون|It is a secret. Promise that you will not ___ it ___.|look after,take after,lay off
give in|pv2||stop resisting; surrender|céder|يستسلم|The child cried for an hour, but his mother did not ___ and he got no sweets.|take after,pass away,look after
hold out|pv2||offer, especially with hope|offrir (un espoir)|يعطي (أملا)|The doctors do not ___ much hope for the patient.|tell off,look after,bring up
lay off|pv2||stop employing a worker|licencier|يسرح عاملا|The factory is losing money, so it will ___ fifty workers.|take after,look back on,fall for
let down|pv2||disappoint someone|décevoir|يخيب الأمل|I promised to help her and I will not ___ her ___.|take after,see off,look after
look after|pv2||take care of|s’occuper de|يعتني بـ|Can you ___ my little brother while I am at work?|fall for,give in,take after
look back on|pv2||remember and think about the past|repenser à (son passé)|يتذكر الماضي|Old people love to ___ their childhood.|lay off,tell off,bring up
look down on|pv2||regard as inferior|mépriser|يحتقر|Respect everybody and never ___ poor people.|take after,look back on,see off
look forward to|pv2|14|anticipate pleasantly|attendre avec impatience|يتطلع إلى|I ___ seeing you again next summer!|look down on,tell off,lay off
make up|pv2|53|invent; create imaginary information|inventer|يختلق|He did not want to tell the truth, so he had to ___ a story.|look after,lay off,take after
pass away|pv2||die|décéder|يتوفى|Everybody was sad to see the old king ___ after a long illness.|bring up,make up,tell off
pay back|pv2||take revenge|se venger|ينتقم|"You broke my bike. I will ___ you ___ for this!" he said angrily.|take after,ask after,look after
put up with|pv2|88|tolerate; bear|supporter, tolérer|يتحمل|I cannot ___ this noise any more. Please stop it!|bring up,take after,look after
run into|pv2||meet by chance|rencontrer par hasard|يلتقي صدفة|I did not expect to ___ my old teacher at the market.|make up,take after,look back on
see off|pv2||say goodbye to someone|accompagner (au départ)|يودع|We are going to the airport to ___ our cousins ___.|bring up,make up,put up with
take after|pv2||resemble (in appearance)|ressembler à (un parent)|يشبه (أحد والديه)|You ___ your mother: you have the same eyes and the same smile.|look after,run into,tell off
take care of|pv2||provide care for; watch one's health|prendre soin de|يعتني بـ|You look tired. You should ___ your health.|run into,fall for,tell off
tell off|pv2||speak to someone negatively|gronder|يوبخ|If you come late again, the teacher will ___ you ___ in front of everybody.|take after,look back on,look forward to
bargain for|pv3||take into account|prévoir, s’attendre à|يأخذ في الحسبان|The trip took ten hours: we did not ___ so much traffic.|hold up,think over,take over
break in|pv3||enter by force|entrer par effraction|يقتحم|Lock the door, or thieves may ___.|stand for,think over,find out
break out|pv3||start, usually suddenly|éclater (guerre, incendie)|يندلع|People were afraid that a war would ___.|find out,put off,set up
bring about|pv3||cause to happen|provoquer, entraîner|يسبب، يحدث|Education can ___ great changes in society.|show up,stand for,watch out for
call off|pv3||cancel something that has been scheduled|annuler|يلغي|They had to ___ the match because of the heavy rain.|find out,look for,stand for
come about|pv3||happen|se produire|يحدث|Nobody knows how the accident could ___.|leave out,take over,put off
come across|pv3|88|find unexpectedly; meet by chance|tomber sur|يجد بالصدفة|If you ___ my glasses while you are cleaning, please tell me.|call off,put in for,set up
come up|pv3||occur|survenir|يطرأ|I will be there at six, unless a problem should ___.|find out,leave out,put off
face up to|pv3||have the courage to deal with|affronter|يواجه بشجاعة|Do not run away: you must ___ your problems.|call off,hold up,put in for
figure out|pv3||find the answer to a problem by thinking about it carefully|trouver, comprendre (en réfléchissant)|يجد الحل بالتفكير|This puzzle is hard, but I will ___ the answer if I think carefully.|call off,watch out for,stand for
find out|pv3|26|make an effort to discover; get to know|découvrir, se renseigner|يكتشف|I will call the station to ___ what time the train leaves.|get rid of,give up,put off
get away|pv3||escape|s’échapper|يهرب|The police are at every door. The thief cannot ___.|put off,set up,find out
get rid of|pv3||dispose of; give away or throw away|se débarrasser de|يتخلص من|This old sofa is broken. We should ___ it.|find out,stand for,show up
give over|pv3||abandon; devote; stop|consacrer ; cesser|يكرس؛ يتوقف|They want to ___ this room ___ to the children's games.|find out,watch out for,show up
give up|pv3||surrender; stop trying to do something|abandonner, renoncer|يستسلم، يتخلى|It is difficult, but do not ___! You can do it.|find out,call off,set up
hold up|pv3||raise; lift to a higher-than-normal position|lever, soulever|يرفع|If you know the answer, ___ your hand so that I can see it.|call off,find out,think over
leave out|pv3||forget; omit|omettre, oublier|يحذف، ينسى|Read the list again: be careful not to ___ any name.|break out,show up,break in
make out|pv3||pretend|faire semblant, prétendre|يتظاهر، يدعي|He is not really ill. He just likes to ___ that he is.|call off,get rid of,take over
put in for|pv3||apply for a job|postuler à|يتقدم لوظيفة|She wants to ___ the job of manager in our company.|show up,watch out for,break out
put off|pv3||postpone; delay; avoid|reporter, remettre à plus tard|يؤجل|The director is ill, so we must ___ the meeting until next week.|find out,stand for,show up
run up against|pv3||encounter (usually a problem)|se heurter à|يصطدم بمشكلة|When you start a new project, you often ___ unexpected difficulties.|put in for,call off,show up
set about|pv3||start working on something|se mettre à|يشرع في|We have a lot to do. Let's ___ cleaning the house right now.|find out,show up,stand for
set up|pv3|52|make arrangements; organise|organiser, mettre en place|ينظم، يؤسس|The students want to ___ a club to help young people.|run up against,show up,find out
show up|pv3||arrive; appear|arriver, se présenter|يحضر، يظهر|We waited for him for two hours, but he did not ___.|call off,leave out,set up
sort out|pv3|35|find a solution|régler, résoudre|يحل (مشكلة)|There is a problem with my ticket. Can you ___ it ___, please?|break in,watch out for,show up
stand for|pv3||represent or mean; be a short form of something|signifier, être l’abréviation de|يرمز إلى|The letters UN ___ "United Nations".|call off,put off,take over
take over|pv3||gain control|prendre le contrôle|يستولي على، يتولى|A bigger company is going to ___ our small shop.|stand for,show up,find out
think over|pv3||consider carefully|bien réfléchir à|يفكر مليا|It is an important decision. ___ it ___ before you answer.|call off,break in,watch out for
turn out|pv3||happen to be in the end|s’avérer|يتبين في النهاية|Do not worry, everything will ___ well in the end.|find out,call off,leave out
watch out for|pv3|22|be careful of; beware of|faire attention à|يحذر من|___ cars when you cross the street!|call off,set up,put in for
wear off|pv3||disappear gradually|se dissiper|يزول تدريجيا|The pain will ___ slowly after you take this medicine.|find out,set up,call off
`;
  const slug = (v) => v.replace(/[^a-z]+/g, '-');
  const verbs = RAW.trim().split('\n').map((line) => {
    const [v, g, page, m, fr, ar, s, d] = line.split('|');
    return { v, id: slug(v), g, page: page ? Number(page) : 0, m, fr, ar, s, d: d.split(',') };
  });
  window.EN_VERBS = verbs;
  /* Verbs that must never meet in the same matching game: their meanings overlap. */
  window.EN_VERB_SYN = [
    ['care for', 'look after', 'take care of', 'bring up'], ['come about', 'come up', 'break out', 'turn out', 'show up'],
    ['come across', 'run into', 'run up against', 'find out'], ['look like', 'take after'],
    ['figure out', 'sort out', 'find out', 'think over'], ['hold on', 'wait for', 'keep on'],
    ['give in', 'give up', 'give over', 'give away'], ['throw away', 'get rid of'], ['look for', 'look up'],
    ['make up', 'make out', 'fall for'], ['turn down', 'call off', 'put off'], ['set about', 'set off'], ['pay back', 'tell off']
  ];
  /* Other correct verbs with the same first letters. They get a free new try, never a mistake. */
  const N = 'Correct English! But your class sheet has another verb with the same meaning. Which one?';
  window.EN_VERB_ALSO = { 'hold on': [['hang on', N]], 'figure out': [['find out', N]], 'find out': [['figure out', N]], 'set off': [['set out', N], ['start out', N], ['start off', N]], 'put on': [['pull on', N]], 'put through': [['patch through', N]], 'throw away': [['toss away', N]], 'break in': [['burst in', N], ['barge in', N]], 'come up': [['crop up', N]], 'set up': [['start up', N]], 'bring round': [['bring around', N]] };
})();
