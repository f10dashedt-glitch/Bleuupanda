/* Two original paper exams (2 hours, 40 marks: comprehension 15, language 15, writing 10). They use the topics of the notebook only.
   They are not official papers. f = short answer copied from the paper: a = accepted answers, s = the given beginning. */
(function () {
  'use strict';
  const p = (l) => l.map((x, i) => `<p><b>${i + 1}</b> ${x}</p>`).join('');
  const f = (l, a, s) => ({ l, a, s });
  const short = (n, pts, c, ask, a, sol, why, h) => ({ n, p: pts, c, h, ask, f: [f('', a)], sol, m: [[pts, why || `The answer is “${a[0]}”.`, 0]] });
  const rewrite = (n, c, from, start, a, m1, m2, h) => ({ n, p: 1.5, c, h, ask: `${from}<br>${start} …`, f: [f(`${start} …`, a, start)], sol: `${start} <b>${a[0]}</b>.`, m: [[1, m1, 0], [0.5, m2, 0]] });
  const GRID = [[3, 'Content: the task is answered, with at least three ideas or facts.'], [2, 'Organisation: a beginning, paragraphs or linking words, an end.'], [3, 'Grammar: verbs, tenses and word order are right in most sentences.'], [2, 'Vocabulary and spelling: varied words, few mistakes.']];

  window.SUITES.papers = [
    {
      id: 'en-1', min: 120, title: 'English · Paper 1', about: 'Reading: a library on wheels. Writing: an article.',
      parts: [
        { title: 'I. Comprehension', pts: 15, text: 1, intro: p([
          'When Salma was sixteen, the only library in her town closed. Most people complained for a week and then forgot about it. Salma did not. She used to do her homework <u>there</u> every evening, and she knew that many pupils had no quiet room at home.',
          'She talked to three classmates, and together they set up a club called Books for All. They asked shops and families for old books, and in two months they collected more than nine hundred. Then a new problem came up: they had nowhere to put <u>them</u>. The town council turned down their first request for a room. “You are too young to manage a public place,” a member told them.',
          'The group did not give up. An old bus was standing behind the garage of Salma’s uncle. It was cleaned, painted and filled with shelves by the pupils themselves. Since then, the bus has visited a different neighbourhood every Saturday. Children borrow books, and older pupils help them with their reading.',
          'Not everything is easy. The bus sometimes breaks down, and petrol is expensive. But the volunteers say they have gained more than they have given. “I used to be afraid of speaking in public,” says Yassine, one of the volunteers. “Now I can explain our project to a whole class.” Last spring, the council finally offered the club a room. Salma accepted it politely, but she kept the bus. “A room waits for people,” she said. “A bus goes to find them.”']),
          q: [
            short('A', 1, 'youth', 'Choose the best title.<br>a) The dangers of old buses<br>b) Young people bring reading to their town<br>c) Why the council closed the library', ['b'], 'b) Young people bring reading to their town.', 'b. Titles a and c take one detail or say something that is not in the text.'),
            { n: 'B1', p: 2, c: 'youth', h: 'B. Are these sentences true or false? Justify from the text.', ask: 'The council accepted the club’s first request.', sol: '<b>False.</b> “The town council turned down their first request for a room.”', m: [[1, 'False.'], [1, 'The sentence with “turned down” is quoted.']] },
            { n: 'B2', p: 2, c: 'youth', ask: 'The volunteers think that the project has helped them too.', sol: '<b>True.</b> “The volunteers say they have gained more than they have given.”', m: [[1, 'True.'], [1, 'The sentence with “gained more than they have given” is quoted.']] },
            { n: 'C1', p: 2, c: 'youth', h: 'C. Answer these questions.', ask: 'Why was the library important for Salma?', sol: 'She used to do her homework there every evening. She also knew that many pupils had no quiet room at home.', m: [[1, 'Idea: she did her homework there.'], [1, 'A correct full sentence in the past.']] },
            { n: 'C2', p: 2, c: 'youth', ask: 'What did the pupils do with the old bus?', sol: 'They cleaned it, painted it and filled it with shelves. They made it a library on wheels.', m: [[1, 'Idea: they changed it into a library (cleaned, painted, shelves).'], [1, 'A correct full sentence.']] },
            { n: 'C3', p: 2, c: 'usedto', ask: 'How has Yassine changed?', sol: 'He used to be afraid of speaking in public, but now he can explain the project to a whole class.', m: [[1, 'Both moments are there: before and now.'], [1, 'A correct full sentence.']] },
            short('D1', 1, 'pv1', 'refused (paragraph 2)', ['turned down', 'turn down'], 'turned down', null, 'D. Find in the text words that mean the same as:'),
            short('D2', 1, 'gifts', 'got, obtained (paragraph 4)', ['gained', 'have gained'], 'gained'),
            short('E1', 1, 'youth', '<u>there</u> (paragraph 1)', ['the library', 'library', 'in the library', 'at the library', 'the only library in her town'], 'the library', null, 'E. What do the underlined words refer to?'),
            short('E2', 1, 'youth', '<u>them</u> (paragraph 2)', ['the books', 'books', 'old books', 'the old books', 'nine hundred books'], 'the books')
          ] },
        { title: 'II. Language', pts: 15, q: [
          short('A1', 1, 'pv1', 'The bus could not leave: it had … petrol.', ['run out of'], 'run out of', '“run out of”: had + past participle, and run stays run.', 'A. Fill in the gaps with these verbs in the correct form: hand in · look for · put off · run out of'),
          short('A2', 1, 'pv1', 'Please … your essays before Friday.', ['hand in'], 'hand in'),
          short('A3', 1, 'pv3', 'They had to … the meeting until Monday because the teacher was ill.', ['put off'], 'put off'),
          short('A4', 1, 'pv1', 'I have been … my keys since this morning.', ['looking for'], 'looking for', '“looking for”: have been + -ing.'),
          rewrite('B1', 'passive', 'The volunteers paint the bus every year.', 'The bus', ['is painted by the volunteers every year', 'is painted every year by the volunteers', 'is painted every year'], '“is painted”: be in the present + past participle.', 'The rest of the sentence is complete.', 'B. Rewrite the sentences. Begin with the words given.'),
          rewrite('B2', 'passive', 'They have collected nine hundred books.', 'Nine hundred books', ['have been collected', 'have been collected by them'], '“have been collected”: present perfect passive.', 'Plural: have, not has.'),
          rewrite('B3', 'usedto', 'In the past, Salma went to the library every evening, but now she doesn’t.', 'Salma used', ['to go to the library every evening', 'to go to the library every evening but now she doesn’t', 'to go to the library every evening in the past'], '“used to go”: used to + infinitive.', 'The rest of the sentence is complete.'),
          rewrite('B4', 'apologies', '“I broke your window,” Adam told his neighbour. He apologised.', '“I’m terribly sorry', ['for breaking your window', 'that I broke your window', 'I broke your window'], '“for breaking”: sorry for + -ing.', 'The rest of the sentence is complete.'),
          short('C1', 1, 'youth', 'Society should … its young people. (POWER)', ['empower'], 'empower', '“empower”: a verb after should.', 'C. Put the words in brackets in the correct form.'),
          short('C2', 1, 'youth', 'Reading stories develops your … . (CREATIVE)', ['creativity'], 'creativity'),
          short('C3', 1, 'youth', 'Young volunteers need … from adults. (ENCOURAGE)', ['encouragement'], 'encouragement'),
          short('D1', 1, 'apologies', '“Never mind.”', ['a'], 'a) accepting an apology', 'a. “Never mind” tells the other person not to worry.', 'D. What does the speaker do? a) accepts an apology · b) makes a complaint · c) rejects a complaint'),
          short('D2', 1, 'complaints', '“I’m afraid I have to make a complaint.”', ['b'], 'b) making a complaint', 'b.')
        ] },
        { title: 'III. Writing', pts: 10, q: [
          { n: 'W', p: 10, c: 'youth', ask: 'Your school magazine asks: <b>“What can young people do for their town?”</b> Write an article of about 120 words. Give two or three ideas, say who can help, and explain what young people gain.', sol: '<p>There is no single right answer. Here is one possible article.</p><p>Many adults think that young people only wait for help. In fact, we can do a lot for our town.</p><p>First, we can set up a homework club. Older pupils can look after younger ones for one hour a day. Secondly, we can clean a park or a beach every month. If the town council gives us bags and gloves, the work will be done quickly. Finally, gifted students can teach music, drawing or computer skills.</p><p>Of course, we cannot do everything alone. Teachers, parents and the council should listen to us and trust us.</p><p>Young people gain a lot from this work. They learn to speak in public, they become more responsible and they stop being afraid of new things. Do not wait: ask your friends today!</p>', m: GRID }
        ] }
      ]
    },
    {
      id: 'en-2', min: 120, title: 'English · Paper 2', about: 'Reading: water for the village. Writing: an email of complaint.',
      parts: [
        { title: 'I. Comprehension', pts: 15, text: 1, intro: p([
          'Fifty years ago, the women of a small mountain village used to walk two hours a day to fetch water. They also looked after the children, the animals and the fields. Decisions, however, were made by men. Nobody asked the women what they thought, although they did most of the work.',
          'Things began to change when a small school was opened. Zahra was one of <u>its</u> first pupils. Her grandmother, who could not read, told her every morning: “Learn for both of us.” Zahra studied engineering in the city, and many people were surprised when she came back to the village. She had found out that a simple pump and three kilometres of pipe could bring water to every house.',
          'At first, some men looked down on the idea. “What does she know about pumps?” <u>they</u> said. Zahra did not argue. She invited them to a meeting, drew the plan on the school wall and answered every question. The village women supported her, and the work was finished in one summer.',
          'Today, nobody fetches water any more. Girls have time to go to school, and the village council has four women members. Zahra’s grandmother is ninety now. She has learnt to write her name, and she signs every letter from the council herself. “They used to decide for us,” she says. “Now we decide together.”']),
          q: [
            short('A', 1, 'women', 'Choose the best title.<br>a) How to build a water pump<br>b) Why young people leave their villages<br>c) Water, school and a new place for women', ['c'], 'c) Water, school and a new place for women.', 'c. Title a is one detail, and b says the opposite of the text.'),
            { n: 'B1', p: 2, c: 'women', h: 'B. Are these sentences true or false? Justify from the text.', ask: 'In the past, the women of the village took part in decisions.', sol: '<b>False.</b> “Decisions, however, were made by men.” Also accepted: “Nobody asked the women what they thought.”', m: [[1, 'False.'], [1, 'One of the two sentences is quoted.']] },
            { n: 'B2', p: 2, c: 'women', ask: 'It is now easier for girls to study.', sol: '<b>True.</b> “Girls have time to go to school.”', m: [[1, 'True.'], [1, 'The sentence about girls and school is quoted.']] },
            { n: 'C1', p: 2, c: 'women', h: 'C. Answer these questions.', ask: 'What did the grandmother mean by “Learn for both of us”?', sol: 'She could not read because she had not been to school. She wanted Zahra to have the education that she had missed.', m: [[1, 'Idea: she had no education herself and wanted it for Zahra.'], [1, 'A correct full sentence in the past.']] },
            { n: 'C2', p: 2, c: 'women', ask: 'How did Zahra convince the men?', sol: 'She invited them to a meeting, drew the plan on the school wall and answered every question.', m: [[1, 'At least two of the three actions.'], [1, 'A correct full sentence in the past.']] },
            { n: 'C3', p: 2, c: 'women', ask: 'Give two changes in the village today.', sol: 'Nobody fetches water any more, girls have time to go to school, and there are four women in the village council.', m: [[1, 'First change.'], [1, 'Second change.']] },
            short('D1', 1, 'pv3', 'discovered (paragraph 2)', ['found out', 'had found out'], 'found out', null, 'D. Find in the text words that mean the same as:'),
            short('D2', 1, 'women', 'helped, were on her side (paragraph 3)', ['supported', 'supported her'], 'supported'),
            short('E1', 1, 'women', '<u>its</u> (paragraph 2)', ['the school', 'school', 'the small school', 'a small school', 'small school', 'the school’s'], 'the school', null, 'E. What do the underlined words refer to?'),
            short('E2', 1, 'women', '<u>they</u> (paragraph 3)', ['some men', 'the men', 'men'], 'some men')
          ] },
        { title: 'II. Language', pts: 15, q: [
          short('A1', 1, 'pv3', 'We should … this old pump: it does not work any more.', ['get rid of'], 'get rid of', null, 'A. Fill in the gaps with these verbs in the correct form: call off · get rid of · look forward to · take after'),
          short('A2', 1, 'pv3', 'The match was … because of the storm.', ['called off'], 'called off', '“called off”: passive, so past participle.'),
          short('A3', 1, 'pv2', 'I am … meeting your family.', ['looking forward to'], 'looking forward to', '“looking forward to”: am + -ing, and to stays before meeting.'),
          short('A4', 1, 'pv2', 'Nadia … her mother: they have the same smile.', ['takes after'], 'takes after', '“takes after”: third person -s.'),
          rewrite('B1', 'passive', 'Men made all the decisions.', 'All the decisions', ['were made by men', 'were made by the men'], '“were made”: be in the past + past participle.', '“by men” is there.', 'B. Rewrite the sentences. Begin with the words given.'),
          rewrite('B2', 'passive', 'Somebody is repairing the pump.', 'The pump', ['is being repaired', 'is being repaired by somebody', 'is being repaired by someone'], '“is being repaired”: present continuous passive.', '“being” is not forgotten.'),
          rewrite('B3', 'usedto', 'In the past, girls did not go to school, but now they do.', 'Girls didn’t', ['use to go to school', 'use to go to school in the past', 'use to go to school but now they do'], '“didn’t use to go”: no -d after didn’t.', 'The rest of the sentence is complete.'),
          rewrite('B4', 'apologies', '“I forgot your birthday,” Lina told Sara. She apologised.', '“I do apologise', ['for forgetting your birthday'], '“for forgetting”: apologise for + -ing.', 'The rest of the sentence is complete.'),
          short('C1', 1, 'women', 'Many women fought for … . (EQUAL)', ['equality'], 'equality', null, 'C. Put the words in brackets in the correct form.'),
          short('C2', 1, 'women', 'The law must protect women against … . (VIOLENT)', ['violence'], 'violence'),
          short('C3', 1, 'women', 'Education gives girls more … . (CONFIDENT)', ['confidence', 'self-confidence', 'self confidence'], 'confidence'),
          short('D1', 1, 'apologies', '“Please don’t blame yourself.”', ['a'], 'a) accepting an apology', 'a. The speaker is kind and accepts the apology.', 'D. What does the speaker do? a) accepts an apology · b) makes a complaint · c) rejects a complaint'),
          short('D2', 1, 'complaints', '“Well, I’m afraid there isn’t much we can do about it.”', ['c'], 'c) rejecting a complaint', 'c. The words are polite, but the answer is no.')
        ] },
        { title: 'III. Writing', pts: 10, q: [
          { n: 'W', p: 10, c: 'complaints', ask: 'You bought a phone from an online shop. It arrived two weeks late and the screen was broken. Write a polite <b>email of complaint</b> of about 120 words to the shop. Explain the problem and say what you want.', sol: '<p>There is no single right answer. Here is one possible email.</p><p>Subject: Complaint about a broken phone</p><p>Dear Sir or Madam,</p><p>I am writing to complain about a phone that I bought from your shop last month.</p><p>First, it was delivered two weeks late, and nobody answered my messages. Then, when I opened the box, I found that the screen was broken. The phone cannot be used at all. I am very disappointed, because it was a present for my brother.</p><p>I would like you to send me a new phone or to give me my money back. I am sending you two photos of the screen with this email. I would be grateful if you could sort out this problem before the end of the week.</p><p>I look forward to hearing from you.</p><p>Yours faithfully,<br>Sami</p>', m: [[3, 'Content: both problems are explained and the request is clear.'], [2, 'Email layout: greeting, reason for writing, paragraphs, closing.'], [3, 'Grammar: verbs, tenses and word order are right in most sentences.'], [2, 'Polite tone, varied words, few spelling mistakes.']] }
        ] }
      ]
    }
  ];
})();
