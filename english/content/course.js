/* English 2 Bac · course data, built from the class notebook (28 October – 1 December 2026).
   Text markup: *word* = highlighted, ___ = a blank. Everything else is plain text (escaped by the app).
   Exercise fields: id, c (concept), t (type), l (level: 1 recognise, 2 apply, 3 transfer to a new situation),
   tag (the misconception it targets), why (the correct reasoning).
   Wrong options are [text, misconception tag]; the correct one is the string in `a`.
   Exercise sentences that are not in the notebook are written for bleuupanda. None is an official exam question. */
window.SUITES = window.SUITES || {};
(function (S) {
  'use strict';
  S.config = { courseId: 'english', storageKey: 'bleuupanda.english.v1' };
  const L = (en, fr, ar) => ({ en, fr, ar });

  S.outline = [
    { id: 'gifts', title: 'Gifts of youth', sub: 'gift, gifted, youth', unit: 'Unit 3', art: 'gift', hue: 1, diag: ['gf3', 'gf1'] },
    { id: 'youth', title: 'Empowering youth', sub: 'should, must, allow … to', unit: 'Unit 3', art: 'megaphone', hue: 2, diag: ['yt3', 'yt1'] },
    { id: 'complaints', title: 'Complaints', sub: 'make, accept, reject', unit: 'Functions', art: 'cup', hue: 3, diag: ['cp3', 'cp2'] },
    { id: 'pv1', title: 'Phrasal verbs · Everyday', sub: '30 verbs for daily life', unit: 'Phrasal verbs', art: 'backpack', hue: 4, diag: ['pv:hand-in:g', 'pv:hand-in:m'] },
    { id: 'pv2', title: 'Phrasal verbs · People', sub: 'family, feelings, friends', unit: 'Phrasal verbs', art: 'people', hue: 5, diag: ['pv:put-up-with:g', 'pv:put-up-with:m'] },
    { id: 'pv3', title: 'Phrasal verbs · Problems', sub: 'plans, change, solutions', unit: 'Phrasal verbs', art: 'puzzle', hue: 1, diag: ['pv:sort-out:g', 'pv:sort-out:m'] },
    { id: 'women', title: 'Women and power', sub: 'past, struggle, today', unit: 'Unit 4', art: 'scales', hue: 5, diag: ['wm4', 'wm1'] },
    { id: 'usedto', title: 'Used to', sub: 'talking about past habits', unit: 'Unit 4', art: 'clock', hue: 3, diag: ['ut2', 'ut1'] },
    { id: 'apologies', title: 'Apologising', sub: 'say sorry, answer kindly', unit: 'Functions', art: 'flower', hue: 4, diag: ['ap3', 'ap2'] },
    { id: 'passive', title: 'The passive voice', sub: 'be + past participle', unit: 'Grammar', art: 'swap', hue: 2, diag: ['ps2', 'ps1'] }
  ];

  /* ───── Misconceptions: name, explanation (3 languages), and a contrast shown when the same one comes back. ───── */
  S.mis = {
    'gift-form': { n: 'gift or gifted?', x: L('“Gift” is a noun: you have a gift. “Gifted” is an adjective: you are gifted.', '« Gift » est un nom : on a un don. « Gifted » est un adjectif : on est doué.', '«Gift» اسم: عندك موهبة. «Gifted» صفة: أنت موهوب.'), c: [['Zaki is a gift player.', 'Zaki is a gifted player.'], ['Amin has a great gifted.', 'Amin has a great gift.']] },
    'gift-sense': { n: 'Two meanings of gift', x: L('A gift can be a present, or a natural ability. “A gift for + something” always means the ability.', '« Gift » veut dire cadeau ou don naturel. « A gift for + quelque chose » désigne toujours le don.', '«Gift» تعني هدية أو موهبة طبيعية. «A gift for + شيء» تعني دائما الموهبة.'), c: [['a gift for my birthday → a present', 'a gift for drawing → a natural ability']] },
    'gift-prep': { n: 'A gift for + noun / -ing', x: L('We say a gift FOR something, or for DOING something: for is followed by a noun or a verb in -ing.', 'On dit « a gift for » + nom, ou « for » + verbe en -ing.', 'نقول «a gift for» ثم اسم، أو فعل بـ -ing.'), c: [['a gift to sing', 'a gift for singing'], ['a gift of languages', 'a gift for languages']] },
    'vocab': { n: 'Word meaning', x: L('The word does not have that meaning. Read it again inside a sentence: the words around it help you.', 'Le mot n’a pas ce sens. Relis-le dans une phrase : le contexte aide.', 'الكلمة ليس لها هذا المعنى. أعد قراءتها داخل جملة: السياق يساعدك.') },
    'word-form': { n: 'Word form', x: L('The meaning is right, but the sentence needs another form: noun, adjective, verb or adverb. After “be”, describe someone with an adjective.', 'Le sens est bon, mais il faut une autre forme (nom, adjectif, verbe, adverbe). Après « be », on décrit avec un adjectif.', 'المعنى صحيح لكن الجملة تحتاج صيغة أخرى (اسم، صفة، فعل، ظرف). بعد «be» نصف بصفة.'), c: [['They are very competence.', 'They are very competent.']] },
    'modal-base': { n: 'Modal + base verb', x: L('After should, must, can, could and will, the verb is in the base form: no to, no -s, no -ing, no past.', 'Après should, must, can, could et will, le verbe est à la base verbale : sans to, sans -s, sans -ing, sans passé.', 'بعد should وmust وcan وcould وwill يأتي الفعل في صيغته الأصلية: بدون to ولا -s ولا -ing ولا ماض.'), c: [['We should to develop their gifts.', 'We should develop their gifts.'], ['They couldn’t chose.', 'They couldn’t choose.']] },
    'allow-to': { n: 'allow someone to do', x: L('“Allow someone TO do something”, but “let someone DO something”.', '« Allow someone to do », mais « let someone do » (sans to).', '«allow someone to do» لكن «let someone do» (بدون to).'), c: [['We allow them express themselves.', 'We allow them to express themselves.'], ['We let them to speak.', 'We let them speak.']] },
    'preposition': { n: 'Fixed preposition', x: L('Some words always bring the same small word: get involved IN, a contribution TO, equal TO, sorry FOR/ABOUT. Learn them together, as one block.', 'Certains mots vont toujours avec la même préposition : involved in, contribution to, equal to, sorry for/about. À apprendre en bloc.', 'بعض الكلمات تأتي دائما مع نفس الحرف: involved in، contribution to، equal to، sorry for/about. احفظها ككتلة واحدة.'), c: [['involved at social matters', 'involved in social matters'], ['equal as men', 'equal to men']] },
    'function': { n: 'Which role does the phrase play?', x: L('The sentence is correct English, but it does another job. Ask yourself: is this person complaining, accepting, refusing, apologising, or answering an apology?', 'La phrase est correcte, mais elle joue un autre rôle. Demande-toi : la personne se plaint, accepte, refuse, s’excuse ou répond à une excuse ?', 'الجملة صحيحة لكن لها دور آخر. اسأل نفسك: هل الشخص يشتكي، يقبل، يرفض، يعتذر، أم يرد على اعتذار؟'), c: [['“I do apologise.” → I say sorry', '“Never mind.” → I answer someone who said sorry']] },
    'polite': { n: 'Polite tone', x: L('The message is clear but too rude. In English, we first soften a complaint: “I’m sorry to trouble you, but …”.', 'Le message est clair mais trop brutal. On adoucit d’abord : « I’m sorry to trouble you, but … ».', 'الرسالة واضحة لكنها فظة. نلطف أولا: «I’m sorry to trouble you, but …».'), c: [['Stop that noise!', 'I’m sorry to trouble you, but the music is very loud.']] },
    'fixed': { n: 'Fixed expression', x: L('This is a ready-made expression: its words do not change. Learn it as one block.', 'C’est une expression toute faite : ses mots ne changent pas.', 'هذا تعبير جاهز: كلماته لا تتغير.'), c: [['do a complaint', 'make a complaint'], ['Forget about.', 'Forget about it.']] },
    'negation': { n: 'One negative is enough', x: L('“Isn’t … much” or “is nothing”: use one negative, not two. And use much with things you cannot count.', '« Isn’t much » ou « is nothing » : une seule négation. Et « much » avec l’indénombrable.', '«isn’t much» أو «is nothing»: نفي واحد فقط. و«much» مع غير المعدود.'), c: [['There isn’t nothing we can do.', 'There isn’t much we can do.']] },
    'used-base': { n: 'used to + base verb', x: L('For a past habit: used to + BASE verb. The past is already in “used”, so the next verb does not change.', 'Habitude passée : used to + base verbale. Le passé est déjà dans « used ».', 'عادة في الماضي: used to ثم الفعل في صيغته الأصلية. الماضي موجود أصلا في «used».'), c: [['She used to wrote letters.', 'She used to write letters.'], ['She used to writing letters.', 'She used to write letters.']] },
    'did-use': { n: 'did … use to (no -d)', x: L('With did or didn’t, the past is already in “did”: so we write use to, without -d.', 'Avec did ou didn’t, le passé est déjà dans « did » : on écrit use to, sans -d.', 'مع did أو didn’t الماضي موجود في «did»: نكتب use to بدون -d.'), c: [['They didn’t used to vote.', 'They didn’t use to vote.'], ['Did they used to accept?', 'Did they use to accept?']] },
    'used-meaning': { n: 'used to = past, finished', x: L('“Used to” describes a habit that is finished: true before, not true now. It never describes the present.', '« Used to » décrit une habitude terminée : vrai avant, plus maintenant.', '«Used to» تصف عادة انتهت: كانت صحيحة ولم تعد كذلك.'), c: [['He plays football every day. → now', 'He used to play football. → before, not now']] },
    'passive-be': { n: 'The passive needs be', x: L('A passive verb has two parts: a form of BE and a past participle. One of them is missing or wrong here.', 'Un verbe passif a deux parties : une forme de BE et un participe passé. Il en manque une ici.', 'الفعل المبني للمجهول له جزءان: صيغة من BE واسم المفعول (past participle). أحدهما ناقص هنا.'), c: [['Grass eaten by animals.', 'Grass is eaten by animals.']] },
    'passive-pp': { n: 'Past participle', x: L('After be, we need the past participle (third column): eat, ate, EATEN; catch, caught, CAUGHT; speak, spoke, SPOKEN.', 'Après be, il faut le participe passé (3ᵉ colonne) : eat, ate, EATEN ; speak, spoke, SPOKEN.', 'بعد be نحتاج past participle (العمود الثالث): eat, ate, EATEN؛ speak, spoke, SPOKEN.'), c: [['The food was ate.', 'The food was eaten.'], ['He was catched.', 'He was caught.']] },
    'passive-tense': { n: 'Keep the tense', x: L('Look at the tense of the active verb and put BE in that same tense: eat → IS eaten, ate → WAS eaten, have caught → HAS BEEN caught, is bothering → IS BEING bothered.', 'Regarde le temps du verbe actif et mets BE à ce même temps : is, was, has been, is being.', 'انظر إلى زمن الفعل في المبني للمعلوم وضع BE في نفس الزمن: is وwas وhas been وis being.'), c: [['The dog ate the food. → The food is eaten.', 'The dog ate the food. → The food was eaten.']] },
    'passive-agree': { n: 'BE agrees with the new subject', x: L('In the passive, the subject changes. BE (or have) must agree with the NEW subject: the letter was, the letters were.', 'Au passif, le sujet change. BE (ou have) s’accorde avec le NOUVEAU sujet.', 'في المبني للمجهول يتغير الفاعل. BE (أو have) يتبع الفاعل الجديد.'), c: [['The letters was written.', 'The letters were written.']] },
    'passive-swap': { n: 'Who does the action?', x: L('In the passive, the person who does the action goes after BY. If you change this, you change the story!', 'Au passif, celui qui fait l’action est après BY. Sinon, tu changes l’histoire !', 'في المبني للمجهول من يقوم بالفعل يأتي بعد BY. وإلا تغيرت القصة!'), c: [['Mona is bothering Ali. → Mona is being bothered by Ali.', 'Mona is bothering Ali. → Ali is being bothered by Mona.']] },
    'passive-object': { n: 'Only transitive verbs', x: L('To make a passive, the active sentence must have an object: it becomes the new subject. “Sleep” has no object, so it has no passive.', 'Pour un passif, il faut un complément d’objet : il devient le nouveau sujet. « Sleep » n’en a pas.', 'لتكوين المجهول يجب وجود مفعول به: يصبح هو الفاعل الجديد. «Sleep» ليس له مفعول به.'), c: [['The baby slept. → no object, no passive', 'The dog ate the food. → The food was eaten.']] },
    'pv-meaning': { n: 'Phrasal verb meaning', x: L('With a phrasal verb, do not translate word by word: verb + particle make ONE new meaning.', 'Ne traduis pas mot à mot : verbe + particule forment UN nouveau sens.', 'لا تترجم كلمة بكلمة: الفعل والأداة يكونان معنى واحدا جديدا.') },
    'pv-particle': { n: 'The particle changes everything', x: L('Same verb, different particle, different meaning. Learn each pair with one sentence.', 'Même verbe, autre particule, autre sens. Apprends chaque paire avec une phrase.', 'نفس الفعل بأداة مختلفة يعطي معنى مختلفا. احفظ كل زوج مع جملة.') },
    'order': { n: 'Word order', x: L('The words are right but the order is not. Start with the subject, then the verb, then the rest.', 'Les mots sont bons mais pas l’ordre. Sujet, puis verbe, puis le reste.', 'الكلمات صحيحة لكن الترتيب لا. الفاعل ثم الفعل ثم الباقي.') },
    'dialogue': { n: 'Order of a conversation', x: L('Each line answers the one before. Find the greeting first, then the problem, then the reaction.', 'Chaque réplique répond à la précédente. Trouve le salut, puis le problème, puis la réaction.', 'كل جملة ترد على التي قبلها. ابحث عن التحية ثم المشكلة ثم رد الفعل.') },
    'reading': { n: 'Read the evidence', x: L('The answer must be written in the text. Go back, find the sentence, and compare it word by word with your choice.', 'La réponse doit être dans le texte. Retrouve la phrase et compare.', 'الجواب يجب أن يكون في النص. ارجع وابحث عن الجملة وقارن.') }
  };

  /* ───── Guided discoveries: look at examples → notice → build the rule → rule confirmed ───── */
  S.disc = {
    gifts: {
      hook: 'One word, two very different meanings. Can you see which is which?',
      ex: ['Sara gave me a *gift* for my birthday.', 'Amin has a great *gift for* drawing.', 'Zaki is a very *gifted* player.'],
      see: { q: 'In which sentence can you wrap the gift in paper?', a: 'Sentence 1', o: ['Sentence 2', 'Sentence 3'], ok: 'Yes: sentence 1 is a present. In 2 and 3, the gift is inside the person.' },
      rule: { q: 'So “gifted” is …', a: 'an adjective: it describes a person', o: ['a present you receive', 'the past of a verb “to gift”'], ok: 'Exactly. Gifted = talented = skilled.' },
      say: L('A gift = a present. A gift FOR something / for doing something = a natural ability. Gifted (adjective) = talented, skilled. Youth = young people as a group.', 'A gift = un cadeau. A gift for (doing) something = un don naturel. Gifted (adjectif) = doué. Youth = les jeunes.', 'A gift = هدية. A gift for (doing) something = موهبة طبيعية. Gifted (صفة) = موهوب. Youth = الشباب.'),
      table: [['have', 'a gift *for* drawing', 'noun'], ['be', 'a very *gifted* player', 'adjective']],
      again: 'Try the present test. If you can put it in a box, it is a present. If it is “for + an activity”, it lives inside the person: an ability. And when the word stands before a person (a gifted player), it needs -ed.'
    },
    youth: {
      hook: 'How can youth improve their competence? Three ideas from class. Look at the verbs.',
      ex: ['We should *acknowledge* their contribution to society.', 'We shouldn’t *ignore* their gifts.', 'They must *get* involved in social matters.'],
      see: { q: 'What do acknowledge, ignore and get have in common?', a: 'They are in the base form: nothing added', o: ['They all end in -ing', 'They all have “to” before them'], ok: 'Right: no to, no -s, no -ing.' },
      rule: { q: 'Complete the rule: after should, shouldn’t and must, we use …', a: 'the base verb', o: ['to + verb', 'verb + -ing'], ok: 'You found the rule. Should = advice, must = obligation.' },
      say: L('should / shouldn’t / must + BASE verb. Then learn these blocks: allow someone TO do · get involved IN · a contribution TO society · express yourself.', 'should / shouldn’t / must + base verbale. Et ces blocs : allow someone to do · get involved in · a contribution to society · express yourself.', 'should / shouldn’t / must ثم الفعل الأصلي. واحفظ: allow someone to do · get involved in · a contribution to society · express yourself.'),
      table: [['should', '*develop* their gifts', 'advice'], ['shouldn’t', '*ignore* their gifts', 'bad idea'], ['must', '*get* involved', 'obligation']],
      again: 'Think of should as a boss who does all the grammar. The verb after it can relax: it wears no to, no -s, no -ing. Only “allow” still asks for its little word: allow them TO speak.'
    },
    complaints: {
      hook: 'A customer sends back a cold soup. Two waiters answer. Listen to the difference.',
      ex: ['Customer: *I’m afraid I have to make a complaint.* My soup is cold.', 'Waiter A: *Oh dear, I’m really sorry.* I didn’t realise.', 'Waiter B: *Well, I’m afraid there isn’t much we can do about it.*'],
      see: { q: 'Which waiter rejects the complaint?', a: 'Waiter B', o: ['Waiter A', 'Both of them'], ok: 'Yes. B is polite, but the soup stays cold!' },
      rule: { q: 'How does the polite customer start?', a: 'with a soft phrase, before the problem', o: ['with the problem, directly', 'with an order: “Change this!”'], ok: 'Exactly: soft phrase + but + problem.' },
      say: L('Make: “I’m sorry to trouble you, but …” · “I’m afraid I have to make a complaint”. Accept: “Oh dear, I’m really sorry”. Reject: “Well, I’m afraid there’s nothing we can do about it”.', 'Se plaindre : phrase douce + but + problème. Accepter : « Oh dear, I’m really sorry ». Refuser : « Well, I’m afraid there’s nothing we can do about it ».', 'الشكوى: عبارة لطيفة + but + المشكلة. القبول: «Oh dear, I’m really sorry». الرفض: «Well, I’m afraid there’s nothing we can do about it».'),
      table: [['Make', 'Look, I’m sorry to trouble you, *but* …', 'soft + problem'], ['Accept', '*Oh dear*, I’m really sorry', 'sorry'], ['Reject', '*Well*, I’m afraid there isn’t much we can do', 'polite no']],
      again: 'Listen for the first word. “Oh …” usually opens the door: an apology is coming. “Well, I’m afraid …” closes it: a polite no is coming. And “… but …” announces a problem.'
    },
    women: {
      hook: 'Two pictures of the same society, a hundred years apart.',
      ex: ['In the past, women were considered *second-class citizens*.', 'They were believed to be weak and passive: these were *stereotypes*.', 'They struggled for their *emancipation*.'],
      see: { q: 'Was “women are weak” a fact or an unfair idea?', a: 'An unfair idea about a whole group', o: ['A scientific fact', 'A law'], ok: 'Exactly, and there is one word for that.' },
      rule: { q: 'So a stereotype is …', a: 'a fixed, often unfair idea about a group of people', o: ['a fight for freedom', 'a high position at work'], ok: 'Yes. And the fight for freedom is the struggle for emancipation.' },
      say: L('Past: not equal TO men, badly treated, second-class citizens, stereotypes. Struggle: against injustice, for emancipation (= liberation, freedom). Now: present in many fields, higher positions, competent, trustworthy.', 'Passé : pas égales aux hommes, stéréotypes. Lutte : contre l’injustice, pour l’émancipation. Aujourd’hui : présentes partout, compétentes, dignes de confiance.', 'الماضي: غير مساويات للرجال، أفكار نمطية. النضال: ضد الظلم ومن أجل التحرر. اليوم: حاضرات في كل المجالات، كفؤات وجديرات بالثقة.'),
      table: [['Past', 'considered *second-class citizens*', 'inequality'], ['Struggle', 'for their *emancipation*', 'freedom'], ['Now', '*competent* and *trustworthy*', 'power']],
      again: 'Tell it as a three-part film. Scene 1, the cage: violence, stereotypes, no decisions. Scene 2, the fight: struggle, emancipation. Scene 3, the open door: higher positions, competent, trustworthy. Each word belongs to one scene.'
    },
    usedto: {
      hook: 'A tiny letter disappears in two of these sentences. Which one?',
      ex: ['Women *used to* suffer from violence.', 'They *didn’t use to* make decisions.', '*Did* they *use to* accept gender differences?'],
      see: { q: 'What changed in sentences 2 and 3?', a: 'used lost its -d', o: ['to disappeared', 'the verb took -ing'], ok: 'Good eyes! Look at the word before it: did, didn’t.' },
      rule: { q: 'Why does the -d disappear?', a: 'because did already shows the past', o: ['because women is plural', 'because the action is present'], ok: 'Yes: one past mark is enough.' },
      say: L('used to + base verb = true in the past, finished now. Negative: didn’t USE to. Question: did … USE to …? With did, no -d.', 'used to + base verbale = vrai avant, fini maintenant. Négatif : didn’t use to. Question : did … use to …? Avec did, pas de -d.', 'used to + الفعل الأصلي = كان صحيحا وانتهى. النفي: didn’t use to. السؤال: did … use to …? مع did لا نضيف -d.'),
      table: [['+', 'They *used to* suffer.', 'used'], ['−', 'They didn’t *use to* decide.', 'use'], ['?', 'Did they *use to* accept?', 'use']],
      again: 'Imagine the past as a single badge. In “they used to”, used wears the badge: -d. When did arrives, did takes the badge, so use has none. Never two badges in one sentence.'
    },
    apologies: {
      hook: 'Four phrases, two people. Who broke the glass?',
      ex: ['A: *I’m terribly sorry for* breaking the glass.', 'B: *Never mind.*', 'A: *I do apologise.*', 'B: *Please don’t blame yourself.*'],
      see: { q: 'Who broke the glass?', a: 'A', o: ['B', 'Nobody'], ok: 'Of course: A says sorry, B is kind.' },
      rule: { q: 'What do B’s phrases do?', a: 'they tell A not to worry', o: ['they ask for money', 'they apologise too'], ok: 'Right: they answer the apology.' },
      say: L('Apologise: I’m terribly sorry FOR + -ing · I do apologise · Please accept my sincere apologies · I can’t tell you how sorry I am. Answer: Never mind · That’s all right · Don’t worry about it · Please don’t blame yourself.', 'S’excuser : I’m terribly sorry for + -ing · I do apologise · Please accept my sincere apologies. Répondre : Never mind · That’s all right · Don’t worry about it.', 'الاعتذار: I’m terribly sorry for + -ing · I do apologise · Please accept my sincere apologies. الرد: Never mind · That’s all right · Don’t worry about it.'),
      table: [['Apologise', 'I’m terribly sorry *for being* late.', 'for + -ing'], ['Answer', '*Never mind*, don’t worry about it.', 'kind']],
      again: 'Look at the person in the phrase. “I” phrases (I’m sorry, I do apologise, I beg your pardon) come from the guilty one. “That / Never / Don’t” phrases come from the kind one. “I” carries the problem, “don’t” takes it away.'
    },
    passive: {
      hook: 'The same story, told from the other side. Watch what moves.',
      ex: ['Animals *eat* grass. → Grass *is eaten* by animals.', 'The dog *ate* the food. → The food *was eaten* by the dog.', 'Mona *is bothering* Ali. → Ali *is being bothered* by Mona.'],
      see: { q: 'Which small verb appears in every passive sentence?', a: 'a form of be (is, was, is being)', o: ['a form of have', 'a form of do'], ok: 'Yes! Always be, in different clothes.' },
      rule: { q: 'Eat became is eaten, ate became was eaten. What does BE copy?', a: 'the tense of the active verb', o: ['the number of animals', 'the past participle'], ok: 'That is the whole secret of the passive.' },
      say: L('1. The object becomes the subject. 2. BE takes the tense of the active verb. 3. Add the past participle. 4. The doer goes after BY. Only transitive verbs (with an object) can do it.', '1. L’objet devient sujet. 2. BE prend le temps du verbe actif. 3. Participe passé. 4. L’auteur de l’action après BY. Seulement les verbes transitifs.', '1. المفعول به يصبح فاعلا. 2. BE يأخذ زمن الفعل. 3. past participle. 4. من قام بالفعل بعد BY. فقط الأفعال المتعدية.'),
      table: [['eat', '*is* eaten', 'present'], ['ate', '*was* eaten', 'past'], ['have caught', '*has been* caught', 'present perfect'], ['is bothering', '*is being* bothered', 'continuous']],
      again: 'Think of a camera. The active films the one who acts; the passive turns to the one who receives. BE holds the clock (is, was, has been, is being), and the past participle says what happened. Clock first, action second.',
      demo: true
    },
    pv: {
      hook: 'Same verb, three small words. Watch the meaning jump.',
      ex: ['It is difficult, but do not *give up*!  (stop trying)', 'He cried for an hour, but she did not *give in*.  (stop resisting)', 'It is a secret: do not *give* it *away*.  (reveal)'],
      see: { q: 'What changes the meaning of give?', a: 'the particle: up, in, away', o: ['the subject', 'the tense'], ok: 'Exactly. The little word is the boss.' },
      rule: { q: 'So the best way to learn a phrasal verb is …', a: 'as one block, inside a sentence', o: ['by translating each word', 'by learning the verb alone'], ok: 'Yes. In every session you will first guess the meaning from a sentence.' },
      say: L('Phrasal verb = verb + particle = ONE new meaning. Many can be separated: throw it away, turn it down. With a pronoun (it, them), the pronoun goes in the middle.', 'Verbe + particule = UN nouveau sens. Beaucoup se séparent : throw it away. Avec un pronom, il se place au milieu.', 'فعل + أداة = معنى واحد جديد. كثير منها ينفصل: throw it away. الضمير يأتي في الوسط.'),
      table: [['give *up*', 'stop trying', ''], ['give *in*', 'stop resisting', ''], ['give *away*', 'reveal, betray', '']],
      again: 'Treat each phrasal verb like a first name plus a family name. “Look” alone tells you nothing: look for (search), look after (take care), look like (resemble) are three different people.'
    }
  };

  /* ───── Exercises ───── */
  const X = [];
  const add = (c, list) => list.forEach((e) => X.push(Object.assign({ c }, e)));

  add('gifts', [
    { id: 'gf1', t: 'mc', l: 1, tag: 'gift-sense', q: 'Amin has a great *gift for* drawing. Here, gift means …', a: 'a natural ability', o: [['a present', 'gift-sense'], ['a drawing', 'vocab'], ['a prize', 'vocab']], why: '“A gift for + activity” is a natural ability.' },
    { id: 'gf2', t: 'match', l: 1, tag: 'vocab', q: 'Match each word with its meaning.', p: [['a gift', 'a present'], ['a gift for something', 'a natural ability'], ['gifted', 'talented, skilled'], ['youth', 'young people as a group']], why: 'Gift has two meanings; gifted is the adjective.' },
    { id: 'gf3', t: 'mc', l: 2, tag: 'gift-form', q: 'Lina is a very ___ musician.', a: 'gifted', o: [['gift', 'gift-form'], ['gifts', 'gift-form'], ['gifting', 'word-form']], why: 'Before a noun (musician) we need the adjective: gifted.' },
    { id: 'gf4', t: 'mc', l: 2, tag: 'gift-prep', q: 'My brother has a gift ___ languages: he speaks five.', a: 'for', o: [['to', 'gift-prep'], ['at', 'gift-prep'], ['on', 'gift-prep']], why: 'A gift FOR something. (But: good AT something.)' },
    { id: 'gf5', t: 'error', l: 2, tag: 'gift-form', q: 'Find the wrong word, then repair it.', w: 'Zaki is a very gift player', bad: 'gift', a: 'gifted', o: [['gifts', 'gift-form'], ['giftly', 'word-form']], why: 'It describes the player, so we need the adjective gifted.' },
    { id: 'gf6', t: 'build', l: 2, tag: 'gift-prep', q: 'Put the words in order.', a: 'Youssef has a gift for solving problems', x: ['solve'], why: 'have a gift + for + verb-ing.' },
    { id: 'gf7', t: 'fill', l: 3, tag: 'gift-prep', q: 'Say it another way: Hiba is talented at singing. → Hiba has a gift ___.', a: ['for singing'], bad: [['^(to|for) sing$', 'gift-prep'], ['^(at|of|in|to) singing$', 'gift-prep']], why: 'a gift for + -ing: a gift for singing.' },
    { id: 'gf8', t: 'build', l: 3, tag: 'gift-form', from: L('', 'Cette joueuse est très douée.', 'هذه اللاعبة موهوبة جدا.'), q: 'Translate into English.', a: 'This player is very gifted', x: ['gift', 'has'], why: 'After “is”, we use the adjective: gifted.' },
    { id: 'gf9', t: 'mc', l: 1, tag: 'vocab', q: 'Which word means “young people as a group”?', a: 'youth', o: [['childhood', 'vocab'], ['adults', 'vocab'], ['gifted', 'vocab']], why: 'Youth = young people as a group.' },
    { id: 'gf10', t: 'listen', l: 2, tag: 'gift-form', q: 'Listen, then rebuild the sentence.', a: 'She has a natural gift for music', x: ['gifted'], why: 'After “a natural” we need the noun: gift.' },
    { id: 'gf11', t: 'mc', l: 3, tag: 'gift-sense', q: 'Her *gift* surprised everyone: at six, she could already play the piano perfectly. Gift means …', a: 'her natural ability', o: [['the present she received', 'gift-sense'], ['her piano', 'gift-sense'], ['her teacher', 'vocab']], why: 'The clue is after the colon: she could play perfectly. It is an ability.' }
  ]);

  add('youth', [
    { id: 'yt1', t: 'mc', l: 1, tag: 'modal-base', q: 'We should ___ life easier for young people.', a: 'make', o: [['to make', 'modal-base'], ['making', 'modal-base'], ['makes', 'modal-base']], why: 'should + base verb: make.' },
    { id: 'yt2', t: 'match', l: 1, tag: 'vocab', q: 'Match each verb with its meaning.', p: [['empower', 'give someone power and confidence'], ['acknowledge', 'recognise the value of something'], ['get involved in', 'take part in'], ['express yourself', 'say what you think and feel']], why: 'Four key verbs for a paragraph about youth.' },
    { id: 'yt3', t: 'mc', l: 2, tag: 'allow-to', q: 'We should allow them ___ themselves.', a: 'to express', o: [['express', 'allow-to'], ['expressing', 'allow-to'], ['expressed', 'allow-to']], why: 'allow someone TO do something.' },
    { id: 'yt4', t: 'mc', l: 2, tag: 'preposition', q: 'Young people must get involved ___ social matters.', a: 'in', o: [['at', 'preposition'], ['on', 'preposition'], ['to', 'preposition']], why: 'get involved IN something.' },
    { id: 'yt5', t: 'build', l: 2, tag: 'preposition', q: 'Put the words in order.', a: 'We should acknowledge their valuable contribution to society', x: ['in'], why: 'acknowledge + their contribution + TO society.' },
    { id: 'yt6', t: 'error', l: 2, tag: 'modal-base', q: 'Find the wrong word, then repair it.', w: 'We shouldn’t to ignore their gifts', bad: 'to', a: '(remove it)', o: [['for', 'modal-base'], ['not', 'modal-base']], why: 'shouldn’t + base verb: we shouldn’t ignore.' },
    { id: 'yt7', t: 'fill', l: 2, tag: 'preposition', q: 'Complete with one word: Youth make a valuable contribution ___ society.', a: ['to'], bad: [['^(in|for|at|on|of|into)$', 'preposition']], why: 'a contribution TO something.' },
    { id: 'yt8', t: 'build', l: 3, tag: 'allow-to', from: L('', 'Nous devrions permettre aux jeunes de s’exprimer.', 'ينبغي أن نسمح للشباب بالتعبير عن أنفسهم.'), q: 'Translate into English.', a: 'We should allow young people to express themselves', x: ['expressing', 'let'], why: 'should + allow + someone + TO express.' },
    { id: 'yt9', t: 'sort', l: 2, tag: 'vocab', q: 'Does it help young people or hold them back?', b: ['Helps', 'Holds back'], p: [['empowering them', 0], ['ignoring their gifts', 1], ['acknowledging their work', 0], ['making every decision for them', 1], ['letting them express themselves', 0], ['getting them involved in social matters', 0]], why: 'Use the “helps” side after “We should …” and the other after “We shouldn’t …”.' },
    { id: 'yt10', t: 'fill', l: 3, tag: 'modal-base', q: 'Give advice: It is a good idea to develop their gifts. → We should ___.', a: ['develop their gifts'], bad: [['^to develop', 'modal-base'], ['^develop(ing|ed|s) ', 'modal-base']], why: 'should + base verb: we should develop their gifts.' },
    { id: 'yt11', t: 'mc', l: 3, tag: 'allow-to', q: 'My school ___ students to run their own clubs, so they become responsible.', a: 'allows', o: [['lets', 'allow-to'], ['makes', 'allow-to'], ['should', 'modal-base']], why: 'Look at “to run”: allow someone TO do. Let and make take the verb without to.' }
  ]);

  add('complaints', [
    { id: 'cp1', t: 'sort', l: 1, tag: 'function', q: 'Making, accepting or rejecting a complaint?', b: ['Making', 'Accepting', 'Rejecting'], p: [['Sorry to say this, but …', 0], ['Oh dear, I’m really sorry.', 1], ['Well, I’m afraid there’s nothing we can do about it.', 2], ['I’m not satisfied with the way you …', 0], ['I’m sorry, I didn’t realise.', 1], ['Oh, I’ve got a bit of a problem here, you see.', 0], ['Well, I’m afraid there isn’t much we can do about it.', 2]], why: 'Oh + sorry accepts. Well, I’m afraid … rejects. The rest announces a problem.' },
    { id: 'cp2', t: 'mc', l: 1, tag: 'function', chat: ['I’m afraid I have to make a complaint. This phone doesn’t work.'], q: 'Which answer *accepts* the complaint?', a: 'Oh, I’m sorry about that. I’ll change it.', o: [['Well, I’m afraid there’s nothing we can do about it.', 'function'], ['I’m not satisfied with the way you speak.', 'function'], ['Sorry to say this, but I have a problem.', 'function']], why: 'Accepting = saying sorry (and, if possible, offering a solution).' },
    { id: 'cp3', t: 'mc', l: 2, tag: 'polite', q: 'Your neighbour’s music is very loud at midnight. What is the best way to complain?', a: 'Look, I’m sorry to trouble you, but your music is very loud.', o: [['Stop that noise now!', 'polite'], ['Oh dear, I’m really sorry about that.', 'function'], ['Never mind, don’t worry about it.', 'function']], why: 'Soft phrase + but + problem.' },
    { id: 'cp4', t: 'build', l: 2, tag: 'preposition', q: 'Put the words in order.', a: 'I’m not satisfied with the way you treated me', x: ['of'], why: 'satisfied WITH the way + subject + verb.' },
    { id: 'cp5', t: 'fill', l: 2, tag: 'fixed', q: 'Complete with one verb: I’m afraid I have to ___ a complaint.', a: ['make'], bad: [['^(do|say|give|have|tell)$', 'fixed'], ['^(making|made|makes|to make)$', 'modal-base']], why: 'The expression is MAKE a complaint.' },
    { id: 'cp6', t: 'error', l: 2, tag: 'fixed', q: 'Find the wrong word, then repair it.', w: 'I’m sorry to trouble you so my room is dirty', bad: 'so', a: 'but', o: [['because', 'fixed'], ['and', 'fixed']], why: 'The soft phrase is always followed by BUT + the problem.' },
    { id: 'cp7', t: 'mc', l: 2, tag: 'negation', q: 'Well, I’m afraid there isn’t ___ we can do about it.', a: 'much', o: [['nothing', 'negation'], ['many', 'negation'], ['some', 'negation']], why: 'isn’t much = is nearly nothing. “Isn’t nothing” has two negatives.' },
    { id: 'cp8', t: 'mc', l: 3, tag: 'function', chat: ['Look, I’m sorry to trouble you, but this jacket is torn.', 'When did you buy it?', 'Two years ago.'], q: 'The shop refuses, politely. What does the assistant say?', a: 'Well, I’m afraid there’s nothing we can do about it.', o: [['No! Go away!', 'polite'], ['Oh dear, I’m really sorry. Here is a new one.', 'function'], ['I’m not satisfied with the way you say it.', 'function']], why: 'A polite no: Well + I’m afraid + there’s nothing we can do.' },
    { id: 'cp9', t: 'order', l: 3, tag: 'dialogue', q: 'Put the conversation in order.', a: ['Good morning. Can I help you?', 'Yes. I’m afraid I have to make a complaint about this laptop.', 'Oh dear. What’s wrong with it?', 'It stops working after five minutes.', 'I’m really sorry about that. I’ll replace it.'], why: 'Greeting → complaint → question → problem → apology and solution.' },
    { id: 'cp10', t: 'fill', l: 2, tag: 'fixed', q: 'Complete with one word: Oh, I’ve got a ___ of a problem here, you see.', a: ['bit'], bad: [['^(little|small|big|lot|few)$', 'fixed']], why: 'a BIT of a problem: it makes the problem sound smaller, so it is polite.' },
    { id: 'cp11', t: 'build', l: 3, tag: 'polite', from: L('', 'Désolé de vous déranger, mais ma chambre est sale.', 'آسف على إزعاجك، لكن غرفتي متسخة.'), q: 'Translate into English.', a: 'I’m sorry to trouble you but my room is dirty', x: ['so', 'troubling'], why: 'sorry TO trouble you + BUT + problem.' }
  ]);

  add('women', [
    { id: 'wm1', t: 'match', l: 1, tag: 'vocab', q: 'Match each word with its meaning.', p: [['emancipation', 'freedom from control'], ['stereotype', 'a fixed, unfair idea about a group'], ['second-class citizen', 'a person with fewer rights'], ['trustworthy', 'that you can rely on']], why: 'Four words you can reuse in any paragraph about women.' },
    { id: 'wm2', t: 'sort', l: 1, tag: 'vocab', q: 'In the past, or now?', b: ['Past', 'Now'], p: [['Education was for boys only.', 0], ['They have higher positions.', 1], ['They couldn’t choose a husband.', 0], ['They are present in many fields.', 1], ['They were badly treated.', 0], ['They prove to be competent.', 1]], why: 'Past verbs describe the old condition, present verbs describe today.' },
    { id: 'wm3', t: 'mc', l: 2, tag: 'preposition', q: 'In the past, women were not equal ___ men in many fields.', a: 'to', o: [['as', 'preposition'], ['than', 'preposition'], ['of', 'preposition']], why: 'equal TO. (As … as needs two “as”: as powerful as men.)' },
    { id: 'wm4', t: 'mc', l: 2, tag: 'vocab', q: 'Women struggled against injustice, for their ___: they wanted to be free.', a: 'emancipation', o: [['violence', 'vocab'], ['stereotypes', 'vocab'], ['domination', 'vocab']], why: 'The clue is “free”: emancipation = liberation = freedom.' },
    { id: 'wm5', t: 'error', l: 2, tag: 'modal-base', q: 'Find the wrong word, then repair it.', w: 'They couldn’t chose a husband', bad: 'chose', a: 'choose', o: [['chosen', 'modal-base'], ['choosing', 'modal-base']], why: 'could(n’t) + base verb: choose. (Chose is the past.)' },
    { id: 'wm6', t: 'fill', l: 2, tag: 'vocab', q: 'Complete with one word (s…): Men were considered ___ to women, who were seen as inferior.', a: ['superior'], bad: [['^(inferior|strong|stronger|special)$', 'vocab']], why: 'superior ≠ inferior. Both take TO.' },
    { id: 'wm7', t: 'build', l: 3, tag: 'passive-be', q: 'Put the words in order: a stereotype of the past.', a: 'Women were believed to be weak and emotional', alt: ['Women were believed to be emotional and weak'], x: ['believe'], why: 'were believed TO BE + adjectives: a passive, very useful in essays.' },
    { id: 'wm8', t: 'mc', l: 3, tag: 'vocab', q: '“Boys never cry.” This sentence is …', a: 'a stereotype', o: [['an emancipation', 'vocab'], ['a scientific fact', 'vocab'], ['a complaint', 'function']], why: 'A stereotype is a fixed idea about ANY group, not only women.' },
    { id: 'wm9', t: 'mc', l: 2, tag: 'word-form', q: 'Today, women prove to be very ___ in all domains.', a: 'competent', o: [['competence', 'word-form'], ['competently', 'word-form'], ['compete', 'word-form']], why: 'After “be”, an adjective: competent. (Noun: competence, with -ence.)' },
    { id: 'wm10', t: 'build', l: 3, tag: 'order', from: L('', 'Les femmes sont présentes dans de nombreux domaines.', 'النساء حاضرات في مجالات كثيرة.'), q: 'Translate into English.', a: 'Women are present in many fields', x: ['womens', 'much'], why: 'Women is already plural (no -s), and we use many with fields.' },
    { id: 'wm11', t: 'listen', l: 2, tag: 'vocab', q: 'Listen, then rebuild the sentence.', a: 'They struggled for their freedom', x: ['struggle', 'free'], why: 'struggled (past) FOR something, AGAINST injustice.' }
  ]);

  add('usedto', [
    { id: 'ut1', t: 'mc', l: 1, tag: 'used-base', q: 'Women used to ___ from stereotypes.', a: 'suffer', o: [['suffered', 'used-base'], ['suffering', 'used-base'], ['suffers', 'used-base']], why: 'used to + base verb: suffer.' },
    { id: 'ut10', t: 'sort', l: 2, tag: 'did-use', q: 'Correct English, or not? Look at the verb after did.', b: ['Correct', 'Not correct'], p: [['Men used to decide', 0], ['Did they use to vote?', 0], ['She didn’t used to work', 1], ['Women used to suffering', 1], ['We didn’t use to have phones', 0], ['Did he used to smoke?', 1]], why: 'After did or didn’t, write use to. After used to, the verb stays in its base form.' },
    { id: 'ut2', t: 'mc', l: 2, tag: 'did-use', q: 'In the past, they didn’t ___ make decisions.', a: 'use to', o: [['used to', 'did-use'], ['using to', 'used-base'], ['uses to', 'did-use']], why: 'didn’t already shows the past: use to, without -d.' },
    { id: 'ut3', t: 'error', l: 2, tag: 'did-use', q: 'Find the wrong word, then repair it.', w: 'Did women used to accept gender differences', bad: 'used', a: 'use', o: [['uses', 'did-use'], ['using', 'used-base']], why: 'did … use to: the -d disappears.' },
    { id: 'ut4', t: 'build', l: 2, tag: 'did-use', q: 'Put the words in order to make a question.', a: 'Did girls use to go to school', x: ['used', 'went'], why: 'Did + subject + use to + base verb.' },
    { id: 'ut5', t: 'fill', l: 3, tag: 'used-base', q: 'In the past, my grandmother wrote letters every week; now she sends messages. → My grandmother ___ letters every week. (use “used to”)', a: ['used to write'], bad: [['^use to', 'did-use'], ['^used to (writing|wrote|writes|written)$', 'used-base'], ['^(is|was|were|am|are) used to', 'used-meaning'], ['^(wrote|writes)$', 'used-meaning']], why: 'used to + write: a habit that is finished.' },
    { id: 'ut6', t: 'mc', l: 1, tag: 'used-meaning', q: '“He used to play football.” This means …', a: 'he played before, but not now', o: [['he plays every day', 'used-meaning'], ['he will play soon', 'used-meaning'], ['he is playing now', 'used-meaning']], why: 'used to = before, not now.' },
    { id: 'ut7', t: 'fill', l: 3, tag: 'did-use', q: 'Women did not vote in the past; now they do. → Women ___ vote. (negative + “use to”)', a: ['didn’t use to', 'never used to'], bad: [['^did not used to$', 'did-use'], ['^used to$', 'used-meaning'], ['^(do not|does not|used not|not used|was not|were not) ', 'did-use']], why: 'Negative: didn’t use to + base verb.' },
    { id: 'ut8', t: 'build', l: 3, tag: 'used-base', from: L('', 'Avant, les hommes prenaient toutes les décisions.', 'كان الرجال يتخذون كل القرارات.'), q: 'Translate into English.', a: 'Men used to make all the decisions', x: ['use', 'made'], why: 'used to + base verb. And in English we MAKE decisions.' },
    { id: 'ut9', t: 'mc', l: 3, tag: 'used-meaning', q: 'I ___ live in Fes, but I moved to Rabat last year.', a: 'used to', o: [['use to', 'did-use'], ['am used to', 'used-meaning'], ['didn’t use to', 'used-meaning']], why: 'I lived in Fes before, not now: used to live.' }
  ]);

  add('apologies', [
    { id: 'ap1', t: 'sort', l: 1, tag: 'function', q: 'Apologising, or answering an apology?', b: ['Apologising', 'Answering'], p: [['I do apologise.', 0], ['Never mind.', 1], ['I beg your pardon.', 0], ['That’s no problem.', 1], ['Please don’t blame yourself.', 1], ['I can’t tell you how sorry I am.', 0], ['Forget about it.', 1]], why: '“I …” phrases carry the guilt; the others take it away.' },
    { id: 'ap2', t: 'mc', l: 1, tag: 'function', chat: ['I’m really sorry about this.'], q: 'Choose the kind answer.', a: 'That’s all right, don’t worry.', o: [['I beg your pardon.', 'function'], ['I do apologise.', 'function'], ['I’m afraid I have to make a complaint.', 'function']], why: 'We answer an apology by telling the person not to worry.' },
    { id: 'ap3', t: 'mc', l: 2, tag: 'gift-prep', q: 'I’m terribly sorry for ___ late.', a: 'being', o: [['be', 'ing-after-prep'], ['to be', 'ing-after-prep'], ['am', 'ing-after-prep']], why: 'After a preposition (for), the verb takes -ing: for being late.' },
    { id: 'ap4', t: 'build', l: 2, tag: 'order', q: 'Put the words in order.', a: 'I can’t tell you how sorry I am', x: ['say'], why: 'how sorry + I am: subject before the verb, because it is not a question.' },
    { id: 'ap5', t: 'fill', l: 2, tag: 'fixed', q: 'Complete with one verb (b…): Please don’t ___ yourself, it was an accident.', a: ['blame'], bad: [['^(sorry|worry|apologi[sz]e)$', 'fixed'], ['^(blaming|blamed|to blame)$', 'modal-base']], why: 'blame yourself = think that it is your fault.' },
    { id: 'ap6', t: 'error', l: 2, tag: 'fixed', q: 'Find the wrong word, then repair it.', w: 'Please accepting my sincere apologies', bad: 'accepting', a: 'accept', o: [['accepted', 'fixed'], ['to accept', 'fixed']], why: 'Please + base verb: Please accept my sincere apologies. Perfect to end a letter.' },
    { id: 'ap7', t: 'mc', l: 3, tag: 'function', q: 'You spill coffee on a stranger’s laptop. What do you say?', a: 'Oh no, I’m terribly sorry! I just don’t know what to say.', o: [['Never mind, forget about it.', 'function'], ['That’s no problem.', 'function'], ['Look, I’m sorry to trouble you, but your laptop is wet.', 'function']], why: 'You did it, so you apologise. “Never mind” is for the owner of the laptop!' },
    { id: 'ap8', t: 'order', l: 3, tag: 'dialogue', q: 'Put the conversation in order.', a: ['Hi Adam. Did you bring back my book?', 'Oh no, I forgot it. I’m terribly sorry!', 'Never mind. Can you bring it tomorrow?', 'Of course. And I do apologise again.', 'Please, don’t worry about it.'], why: 'Question → apology → kind answer → second apology → kind answer.' },
    { id: 'ap9', t: 'fill', l: 2, tag: 'fixed', q: 'Complete with one word: That’s all right. Forget about ___!', a: ['it'], bad: [['^(me|you|this|that|nothing)$', 'fixed']], why: 'The expression is “Forget about it”, with IT.' },
    { id: 'ap10', t: 'build', l: 3, tag: 'fixed', from: L('', 'Veuillez accepter mes sincères excuses.', 'أرجو أن تقبلوا اعتذاري الصادق.'), q: 'Translate into English.', a: 'Please accept my sincere apologies', x: ['excuses', 'accepting'], why: 'Careful: French “excuses” = apologies. In English, an excuse is a reason you invent!' },
    { id: 'ap11', t: 'listen', l: 2, tag: 'fixed', q: 'Listen, then rebuild the sentence.', a: 'Oh dear please don’t blame yourself', x: ['blaming', 'you'], why: 'don’t blame yourself: the kind answer.' }
  ]);
  S.mis['ing-after-prep'] = { n: 'Preposition + -ing', x: L('After a preposition (for, about, in, of …), the verb always takes -ing.', 'Après une préposition (for, about, in, of …), le verbe prend toujours -ing.', 'بعد حرف جر (for, about, in, of …) يأخذ الفعل دائما -ing.'), c: [['sorry for be late', 'sorry for being late'], ['a gift for draw', 'a gift for drawing']] };
  X.find((e) => e.id === 'ap3').tag = 'ing-after-prep';

  add('passive', [
    { id: 'ps1', t: 'mc', l: 1, tag: 'passive-be', q: 'Grass ___ by animals.', a: 'is eaten', o: [['eats', 'passive-be'], ['eaten', 'passive-be'], ['is ate', 'passive-pp']], why: 'is (be, present) + eaten (past participle).' },
    { id: 'ps2', t: 'mc', l: 2, tag: 'passive-tense', q: 'The police have caught the thief. → The thief ___ by the police.', a: 'has been caught', o: [['was caught', 'passive-tense'], ['has caught', 'passive-be'], ['is caught', 'passive-tense']], why: 'have caught is present perfect, so BE is present perfect too: has been + caught.' },
    { id: 'ps3', t: 'match', l: 1, tag: 'passive-tense', q: 'Match each active verb with its passive.', p: [['eats', 'is eaten'], ['ate', 'was eaten'], ['has eaten', 'has been eaten'], ['is eating', 'is being eaten']], why: 'BE copies the tense; eaten never changes.' },
    { id: 'ps4', t: 'build', l: 2, tag: 'passive-pp', q: 'Put the words in order.', a: 'The food was eaten by the dog', x: ['ate'], why: 'was + eaten + by the dog.' },
    { id: 'ps5', t: 'error', l: 2, tag: 'passive-agree', q: 'Find the wrong word, then repair it.', w: 'The letters was written by Sara', bad: 'was', a: 'were', o: [['is', 'passive-agree'], ['be', 'passive-be']], why: 'The new subject is “the letters” (plural): were.' },
    { id: 'ps6', t: 'fill', l: 2, tag: 'passive-agree', q: 'The police have arrested two men. → Two men ___ by the police.', a: ['have been arrested'], bad: [['^has been arrested$', 'passive-agree'], ['^(were|are|was|is) arrested$', 'passive-tense'], ['^have arrested$', 'passive-be'], ['^(have|has) been arrest$', 'passive-pp']], why: 'Present perfect + plural subject: have been arrested.' },
    { id: 'ps7', t: 'fill', l: 3, tag: 'passive-tense', q: 'My mother is cooking couscous. → Couscous ___ by my mother.', a: ['is being cooked'], bad: [['^(is|was) cooked$', 'passive-tense'], ['^(has been|was being) cooked$', 'passive-tense'], ['^is being cook(ing)?$', 'passive-pp'], ['^(is )?cooking$', 'passive-be'], ['^are being cooked$', 'passive-agree']], why: 'is cooking is continuous: is BEING + cooked.' },
    { id: 'ps8', t: 'fill', l: 3, tag: 'passive-tense', q: 'Write the whole sentence in the passive: Fleming discovered penicillin in 1928.', a: ['Penicillin was discovered by Fleming in 1928', 'Penicillin was discovered in 1928 by Fleming'], bad: [['is discovered', 'passive-tense'], ['has been discovered', 'passive-tense'], ['was discover( |$)', 'passive-pp'], ['^fleming was', 'passive-swap'], ['penicillin discovered', 'passive-be']], why: 'discovered (past) → was discovered. The doer goes after by.' },
    { id: 'ps9', t: 'mc', l: 2, tag: 'passive-object', q: 'Which sentence can NOT become passive?', a: 'The baby slept.', o: [['The dog ate the food.', 'passive-object'], ['Somebody stole my bike.', 'passive-object'], ['They clean the room every day.', 'passive-object']], why: 'Sleep has no object, so there is nothing to put in front. Only transitive verbs have a passive.' },
    { id: 'ps10', t: 'mc', l: 3, tag: 'passive-pp', q: 'English ___ in many countries.', a: 'is spoken', o: [['is spoke', 'passive-pp'], ['speaks', 'passive-be'], ['is speaking', 'passive-be']], why: 'English does not speak; people speak it: is + spoken. We do not need “by people”.' },
    { id: 'ps11', t: 'error', l: 3, tag: 'passive-pp', q: 'Find the wrong word, then repair it.', w: 'The thief was catched by the police', bad: 'catched', a: 'caught', o: [['catch', 'passive-pp'], ['catching', 'passive-pp']], why: 'catch, caught, caught: an irregular verb.' },
    { id: 'ps12', t: 'build', l: 3, tag: 'passive-tense', from: L('', 'Ali est en train d’être dérangé par Mona.', 'يتم إزعاج علي من طرف منى (الآن).'), q: 'Translate into English.', a: 'Ali is being bothered by Mona', x: ['bothering', 'been'], why: 'Happening now: is being + past participle.' },
    { id: 'ps13', t: 'mc', l: 2, tag: 'passive-swap', q: 'Mona is bothering Ali. Choose the same story in the passive.', a: 'Ali is being bothered by Mona.', o: [['Mona is being bothered by Ali.', 'passive-swap'], ['Ali is bothering Mona.', 'passive-swap'], ['Ali was bothered by Mona.', 'passive-tense']], why: 'Mona still does the action, so she goes after BY.' },
    { id: 'ps14', t: 'match', l: 1, tag: 'passive-pp', q: 'Match each verb with its past participle.', p: [['eat', 'eaten'], ['catch', 'caught'], ['write', 'written'], ['speak', 'spoken']], why: 'Irregular past participles: learn them in threes (eat, ate, eaten).' }
  ]);

  /* ───── Reading (texts written for bleuupanda, with the class vocabulary) ───── */
  S.readings = [
    { id: 'rd1', c: 'youth', title: 'The club that changed a street', art: 'megaphone',
      text: ['Two years ago, the young people of our street had nowhere to go. The old sports hall was closed, and adults often said that youth only wanted to make noise. This was a stereotype, but nobody questioned it.',
        'One day, Hind, a gifted student with a real gift for organising people, decided to act. She went to the town council and asked for the keys. At first her request was turned down. She did not give up. She came back with a plan and sixty signatures, and the council finally allowed the group to use the hall.',
        'Today, a language club and a theatre group are run by the young people themselves. Shy teenagers have learnt to express themselves, and older neighbours come to look for help with their phones. “We used to complain about them,” says Mr Idrissi, a neighbour. “Now we should thank them.”'],
      qs: [
        { id: 'rd1a', q: 'Why did the young people need a place?', a: 'The sports hall was closed.', o: [['They wanted to make noise.', 'reading'], ['Hind had lost the keys.', 'reading'], ['The council gave them a theatre.', 'reading']], why: 'Paragraph 1: “The old sports hall was closed.” The noise was only a stereotype.' },
        { id: 'rd1b', q: '“Her request was *turned down*” means that the council …', a: 'refused it', o: [['accepted it', 'pv-meaning'], ['lost it', 'pv-meaning'], ['read it quietly', 'pv-meaning']], why: 'turn down = refuse or reject. The clue: “She did not give up.”' },
        { id: 'rd1c', q: 'True or false? “The council said yes the first time.”', a: 'False: she had to come back with a plan.', o: [['True: the council liked her idea.', 'reading'], ['The text does not say.', 'reading']], why: 'Paragraph 2: “At first her request was turned down … the council FINALLY allowed …”.' },
        { id: 'rd1d', q: 'In the last paragraph, “*them*” in “We used to complain about them” refers to …', a: 'the young people', o: [['the phones', 'reading'], ['the older neighbours', 'reading'], ['the clubs in other streets', 'reading']], why: 'Mr Idrissi is speaking about the young people: “Now we should thank them.”' },
        { id: 'rd1e', q: 'How has Mr Idrissi’s opinion changed?', a: 'He complained before; now he is grateful.', o: [['He still complains every day.', 'used-meaning'], ['He never complained.', 'reading'], ['He wants to close the hall.', 'reading']], why: '“We used to complain” = before, not now. “We should thank them” = now.' }
      ] },
    { id: 'rd2', c: 'women', title: 'My grandmother’s notebook', art: 'scales',
      text: ['My grandmother was born in a small village in the 1940s. At that time, education was for boys only. Girls used to stay at home, and they did not use to choose their husbands. Men made all the decisions.',
        'My grandmother did not accept this. Every evening, she borrowed her brother’s schoolbooks and learnt to read by candlelight. Her secret was given away by a cousin, and her father was angry. But when he saw how well she could read, he changed his mind. In 1956, she was sent to school.',
        'Later, she became the first nurse of the village. Some people looked down on her work because she was a woman. Little by little, she proved to be competent and trustworthy, and in the end the whole village counted on her. She has kept her first notebook. On the last page, there is only one sentence: “Nobody can close an open mind.”'],
      qs: [
        { id: 'rd2a', q: 'How did the grandmother learn to read?', a: 'She studied her brother’s books at night.', o: [['She went to school with the boys.', 'reading'], ['Her father taught her.', 'reading'], ['A nurse helped her.', 'reading']], why: 'Paragraph 2: she borrowed her brother’s schoolbooks and read by candlelight.' },
        { id: 'rd2b', q: '“Her secret was *given away* by a cousin.” Who told the secret?', a: 'the cousin', o: [['the grandmother', 'passive-swap'], ['the father', 'passive-swap'], ['the brother', 'passive-swap']], why: 'In the passive, the doer is after BY: the cousin gave the secret away.' },
        { id: 'rd2c', q: 'Find the word that means “that you can rely on”.', a: 'trustworthy', o: [['competent', 'vocab'], ['angry', 'vocab'], ['open', 'vocab']], why: 'Paragraph 3: “competent and trustworthy, and … the whole village counted on her.”' },
        { id: 'rd2d', q: 'Some people “*looked down on*” her work. They …', a: 'thought it was inferior', o: [['took care of it', 'pv-meaning'], ['were waiting for it', 'pv-meaning'], ['admired it', 'pv-meaning']], why: 'look down on = regard as inferior.' },
        { id: 'rd2e', q: 'What does the last sentence of the notebook mean?', a: 'A person who learns cannot be stopped.', o: [['She lost the key of her notebook.', 'reading'], ['Schools must stay open at night.', 'reading'], ['She did not want to share her ideas.', 'reading']], why: 'It is an image: the whole text shows that nobody could stop her from learning.' }
      ] }
  ];
  S.readings.forEach((r) => r.qs.forEach((q) => X.push(Object.assign({ c: r.c, t: 'mc', l: 3, tag: 'reading', read: r.id }, q))));

  /* ───── Writing: a plan, useful blocks, automatic checks on length and key language, a model ───── */
  S.writing = [
    { id: 'wr1', title: 'How can youth improve their competence?', kind: 'Paragraph', min: 80, brief: 'Write a paragraph for your school magazine. Say what society should do, what it shouldn’t do, and what young people must do themselves.',
      plan: ['One sentence to introduce the idea: young people are gifted.', 'Two things we should do, with a reason.', 'One thing we shouldn’t do.', 'What young people must do.', 'One sentence to conclude.'],
      blocks: ['First of all, we should', 'allow them to express themselves', 'their valuable contribution to society', 'get involved in social matters', 'we shouldn’t ignore their gifts', 'In conclusion,'],
      look: [['should or must', '\\b(should|must)\\b'], ['a linking word', '\\b(first|also|moreover|however|because|so that|in addition|finally|in conclusion|for example)\\b'], ['a word from Unit 3', '\\b(gift|gifts|gifted|youth|empower|acknowledge|involved|contribution|talented)\\b']],
      model: 'Young people are gifted, but they need help to improve their competence. First of all, we should allow them to express themselves, because they often have new ideas. We should also acknowledge their valuable contribution to society, so that they feel confident. However, we shouldn’t make every decision for them, or they will never become responsible. In addition, young people must get involved in social matters: for example, they can set up a club or help their neighbours. In conclusion, if we don’t ignore their gifts and help to develop them, the whole society will benefit.' },
    { id: 'wr2', title: 'Women: then and now', kind: 'Paragraph', min: 80, brief: 'Compare the condition of women in the past with their condition today.',
      plan: ['Introduce the topic: the condition of women has changed.', 'Past: two facts with “used to” or “didn’t use to”.', 'The struggle for emancipation.', 'Now: two facts in the present.', 'Your opinion in one sentence.'],
      blocks: ['In the past, women used to', 'they were considered second-class citizens', 'they didn’t use to', 'they struggled for their emancipation', 'Nowadays, women are present in many fields', 'they prove to be competent and trustworthy'],
      look: [['used to / didn’t use to', '\\bused? to\\b'], ['a passive (was / were + participle)', '\\b(was|were|is|are)\\b(?: not)? (considered|treated|seen|believed|made|given|sent|dominated|denied|forced)\\b'], ['a contrast word', '\\b(however|but|whereas|while|nowadays|today|now)\\b']],
      model: 'The condition of women has changed a lot. In the past, women used to suffer from violence and stereotypes. They were considered second-class citizens, and they didn’t use to make decisions. For example, education was for boys only. However, women did not submit: they struggled against injustice and for their emancipation. Nowadays, the situation is different. Women are present in many fields and they have higher positions. They prove to be competent, hard-working and trustworthy. In my opinion, there is still work to do, but a society can only succeed when women are equal to men.' },
    { id: 'wr3', title: 'An email of complaint', kind: 'Email', min: 70, brief: 'You stayed at a hotel. The room was dirty and the staff were not helpful. Write a polite email to the manager.',
      plan: ['Dear Sir or Madam, + why you are writing.', 'When and where it happened.', 'The two problems.', 'What you want the manager to do.', 'A polite ending.'],
      blocks: ['Dear Sir or Madam,', 'I’m afraid I have to make a complaint about', 'I’m not satisfied with the way', 'I would like you to', 'I look forward to hearing from you.', 'Yours faithfully,'],
      look: [['a polite complaint phrase', '(have to make a complaint|not satisfied with|sorry to (say|trouble)|writing to complain)'], ['a request', '\\b(would like|could you|please)\\b'], ['a greeting and an ending', 'dear [\\s\\S]*(yours|regards|sincerely|faithfully)']],
      model: 'Dear Sir or Madam,\n\nI’m afraid I have to make a complaint about my stay at your hotel last weekend. When I checked into the hotel on Friday, my room was dirty and the shower did not work. I called the reception, but I’m not satisfied with the way I was treated: I was told to wait, and nobody showed up.\n\nI would like you to look into the problem and give me part of my money back. I look forward to hearing from you.\n\nYours faithfully,\nSalma Alami' }
  ];

  /* ───── Corrections of the notebook: what is written there, and the correct English ───── */
  S.fixes = [
    ['Gift, adjective → talented', 'Gifted, adjective → talented, skilled', 'Gift is only the noun.'],
    ['improve their competance', 'improve their competence', 'Spelling: -ence. The adjective is competent.'],
    ['we should empower and advocate them to become responsible', 'we should empower them and encourage them to become responsible', 'We advocate FOR someone; “advocate them to do” is not possible.'],
    ['Women weren’t as equal as men', 'Women weren’t equal to men', 'equal TO.'],
    ['They were made dominated', 'They were dominated by men', 'Not clear in the photo. It may also be “male-dominated”: check with your teacher.'],
    ['while women considered as second class citizens', 'while women were considered second-class citizens', 'A passive: be + past participle.'],
    ['did women used to accept them', 'Did women use to accept them?', 'With did, no -d.'],
    ['They couldn’t chose a husband', 'They couldn’t choose a husband', 'could + base verb.'],
    ['they struggle against men’s injustice', 'they struggled against men’s injustice', 'It is about the past.'],
    ['emanicipation', 'emancipation', 'Spelling.'],
    ['competant', 'competent', 'Spelling.'],
    ['I can’t tell how sorry I am', 'I can’t tell you how sorry I am', 'tell needs a person.'],
    ['Accepting sincere apologies', 'Please accept my sincere apologies', 'The complete expression.'],
    ['Forget about', 'Forget about it', 'The expression needs it.'],
    ['Animal eat grass', 'Animals eat grass', 'Plural.']
  ];

  /* ───── The phrases of the notebook, complete (a few words were cut or missing: see S.fixes) ───── */
  S.lists = {
    gifts: [['Words', ['a gift = a present', 'a gift for something / for doing something = a natural ability', 'gifted = talented = skilled', 'youth = young people as a group']]],
    youth: [['How can youth improve their competence?', ['We should make life easier for them.', 'We should empower them and encourage them to become responsible.', 'They must get involved in social matters with us.', 'We should allow them to express themselves.', 'We should acknowledge their valuable contribution to society.', 'We shouldn’t ignore their gifts.', 'We should develop their gifts.']]],
    complaints: [
      ['Making a complaint', ['Sorry to say this, but …', 'I just don’t know how to say it, but …', 'I’m afraid I have to make a complaint.', 'Oh, I’ve got a bit of a problem here, you see.', 'I’m not satisfied with the way you …', 'Look, I’m sorry to trouble you, but …']],
      ['Accepting a complaint', ['Oh, I’m sorry about that.', 'Oh dear, I’m really sorry.', 'I’m sorry, I didn’t realise.', 'I just don’t know what to say.', 'I can’t tell you how sorry I am.']],
      ['Rejecting a complaint', ['Well, I’m afraid there’s nothing we can do about it, actually.', 'Well, I’m afraid there isn’t much we can do about it.']]],
    women: [
      ['In the past', ['Women weren’t equal to men in many fields.', 'They didn’t use to make decisions.', 'They used to suffer from violence: they were badly treated.', 'Men were considered superior, while women were considered second-class citizens.', 'Stereotypes: weak, emotional, passive, irresponsible, sensitive.', 'Education for boys only; they couldn’t express themselves or choose a husband.']],
      ['The struggle', ['They struggled against men’s injustice.', 'They struggled for their emancipation = liberation = freedom.']],
      ['Now', ['Women are becoming more powerful in all domains.', 'They are present in many fields and have higher positions.', 'They prove to be competent, hard-working, helpful, honest, trustworthy and serious.']]],
    apologies: [
      ['Apologising', ['I’m very / terribly sorry for …', 'I’m really sorry about this.', 'I can’t tell you how sorry I am.', 'I do apologise.', 'Please accept my sincere apologies.', 'I just don’t know what to say.', 'I beg your pardon.']],
      ['Responding to apologies', ['That’s OK / all right.', 'Never mind.', 'That’s no problem.', 'Forget about it.', 'Oh, that’s all right, don’t worry.', 'Don’t worry about it.', 'Please don’t blame yourself.']]],
    passive: [['Examples from class', ['Animals eat grass. → Grass is eaten by animals.', 'The dog ate the food. → The food was eaten by the dog.', 'The police have caught the thief. → The thief has been caught by the police.', 'Mona is bothering Ali. → Ali is being bothered by Mona.', 'Only transitive verbs can be transformed into the passive voice.']]]
  };

  S.ex = X;
  S.exById = X.reduce((m, e) => { m[e.id] = e; return m; }, {});
})(window.SUITES);
