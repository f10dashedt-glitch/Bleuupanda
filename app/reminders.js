/* BleuPanda · study reminders (Android application only). Everything is decided on this device, from the saved progress: no server, no account.
   plan() chooses at most five reminders: one a day at most, none on a day already worked, further and further apart, then silence.
   The plan is rebuilt each time the application is opened or left, so a reminder never speaks of something already done.
   The choices of the student stay on this device (bleuupanda.reminders): never synchronized, never exported. */
(function (root) {
  'use strict';
  const KEY = 'bleuupanda.reminders', IDS = [7101, 7102, 7103, 7104, 7105], SAMPLE = 7100, CHANNEL = 'reminders', KINDS = ['unfinished', 'review', 'weak', 'practice'], GAPS = [0, 1, 2, 3, 5];
  const DEF = { on: false, h: 18, m: 30, days: [0, 1, 2, 3, 4, 5, 6], kinds: KINDS, asked: false, last: '' };

  /* Three wordings for each situation. {l} lesson, {c} concept, {n} number, {i} step. Calm: no guilt, no count of missed days, no exclamation. */
  const TX = {
    fr: {
      open: ['On termine cette séance ?', 'Ta feuille t’attend', 'Reprends où tu en étais'], open_b: ['{l} · {c}. Étapes restantes : {n}.', '{c} : tu es à l’étape {i}. Reprends au même endroit.', 'Quelques minutes sur {c}, au calme, avec une feuille.'],
      next: ['La suite de ta leçon est prête', 'Un concept de plus ?', 'On avance d’une étape'], next_b: ['{l} · prochain concept : {c}.', '{c}. Une feuille, un stylo, et tu commences.', '{l} : continue avec {c}, à ton rythme.'],
      review: ['Avant que tu l’oublies', 'Petite révision du jour', 'Un petit effort de mémoire'], review_b: ['{l} · à revoir : {n}. Réponds de tête, puis vérifie.', 'À revoir en {l} : {n}. C’est le bon moment pour t’en souvenir.', '{l} : réponses à retrouver sans le cours : {n}.'],
      weak: ['Un point à éclaircir', 'On reprend ce concept ensemble', 'Ce qui bloquait peut devenir clair'], weak_b: ['{c} : revois l’explication, puis refais un exercice.', '{l} · {c}. Une erreur comprise, c’est un point gagné.', 'Reprends {c} pas à pas, avec les indices.'],
      book: ['Un exercice commencé t’attend', 'Finis ton exercice', 'Ta recherche n’est pas perdue'], book_b: ['{l} : reprends l’exercice du professeur où tu l’as laissé.', 'Un indice, une ligne de plus : {l}.', '{l} : relis l’énoncé, puis compare avec la correction.'],
      grand: ['Ton Grand Défi est ouvert', 'Un problème à terminer', 'Reprends ton défi'], grand_b: ['Tes réponses sont gardées. Continue quand tu veux.', 'Reprends la question où tu l’as laissée, sur ta feuille.', 'Encore quelques questions avant la correction.'],
      try: ['Prêt pour un défi ?', 'Teste-toi, sans note', 'Un problème complet sur feuille'], try_b: ['Tu maîtrises assez de concepts en {l} pour un Grand Défi.', '{l} : un problème complet, puis la correction.', 'Choisis {l} dans le Grand Défi et prends une feuille.'],
      start: ['Une première leçon ?', 'Choisis ton point de départ', 'Une feuille suffit pour commencer'], start_b: ['Choisis une matière : BleuPanda te guide pas à pas.', 'Maths, physique, anglais : commence par une seule leçon.', 'Ouvre une leçon et écris ta première idée.'],
      k_open: 'Leçon', k_next: 'Leçon', k_review: 'Révision', k_weak: 'À renforcer', k_book: 'Exercice', k_grand: 'Défi', k_try: 'Défi', k_start: 'BleuPanda', ch: 'Rappels de révision', chp: 'Leçons à finir, révisions et exercices',
      h: 'Rappels', p: 'Un rappel par jour au plus, et aucun le jour où tu as déjà travaillé. Tout est calculé sur ton appareil.', on: 'Activer les rappels', off: 'Désactiver les rappels', time: 'Heure (de 7 h à 22 h)', days: 'Jours', kinds: 'Me rappeler', unfinished: 'Leçons à finir', review_k: 'Révisions', weak_k: 'Points difficiles', practice: 'Exercices et défis',
      nx: 'Prochain rappel : {d}. Android peut le retarder un peu.', no: 'Aucun rappel prévu avec ces choix.', sample: 'Voir un exemple', sent: 'Exemple envoyé : regarde tes notifications.', denied: 'Android bloque les notifications de BleuPanda. Ouvre les réglages du téléphone, puis Applications, BleuPanda, Notifications.', err: 'Le rappel n’a pas pu être programmé. Réessaie.',
      card: 'Veux-tu un rappel pour continuer ?', cardp: 'BleuPanda peut te rappeler une leçon à finir ou une révision. Un par jour au plus, à l’heure que tu choisis.', yes: 'Activer', nope: 'Non merci', later: 'Tu peux changer cela dans les réglages.'
    },
    en: {
      open: ['Shall we finish this session?', 'Your sheet is waiting', 'Pick up where you were'], open_b: ['{l} · {c}. Steps left: {n}.', '{c}: you are at step {i}. Continue from the same place.', 'A few quiet minutes on {c}, with a sheet of paper.'],
      next: ['The next part of your lesson is ready', 'One more concept?', 'One step further'], next_b: ['{l} · next concept: {c}.', '{c}. A sheet, a pen, and you can start.', '{l}: go on with {c}, at your own pace.'],
      review: ['Before you forget it', 'A short review for today', 'Give your memory a turn'], review_b: ['{l} · to review: {n}. Answer from memory, then check.', 'To review in {l}: {n}. Now is a good time to remember.', '{l}: answers to recall without the lesson: {n}.'],
      weak: ['One point to clear up', 'Let us take this concept again', 'What was hard can become clear'], weak_b: ['{c}: read the explanation again, then redo one exercise.', '{l} · {c}. A mistake you understand is a point gained.', 'Take {c} step by step, with the hints.'],
      book: ['An exercise is waiting for you', 'Finish your exercise', 'Your work is not lost'], book_b: ['{l}: go back to the teacher’s exercise where you left it.', 'One hint, one more line: {l}.', '{l}: read the statement again, then compare with the correction.'],
      grand: ['Your Grand Challenge is open', 'One problem to finish', 'Go back to your challenge'], grand_b: ['Your answers are kept. Continue when you want.', 'Take the question where you left it, on your sheet.', 'A few more questions before the correction.'],
      try: ['Ready for a challenge?', 'Test yourself, no grade', 'A full problem on paper'], try_b: ['You master enough concepts in {l} for a Grand Challenge.', '{l}: one full problem, then the correction.', 'Choose {l} in the Grand Challenge and take a sheet.'],
      start: ['A first lesson?', 'Choose where to start', 'One sheet is enough to begin'], start_b: ['Choose a subject: BleuPanda guides you step by step.', 'Maths, physics, English: start with just one lesson.', 'Open a lesson and write your first idea.'],
      k_open: 'Lesson', k_next: 'Lesson', k_review: 'Review', k_weak: 'Weak point', k_book: 'Exercise', k_grand: 'Challenge', k_try: 'Challenge', k_start: 'BleuPanda', ch: 'Study reminders', chp: 'Lessons to finish, reviews and exercises',
      h: 'Reminders', p: 'One reminder a day at most, and none on a day you have already worked. Everything is worked out on your device.', on: 'Turn reminders on', off: 'Turn reminders off', time: 'Time (7:00 to 22:00)', days: 'Days', kinds: 'Remind me about', unfinished: 'Lessons to finish', review_k: 'Reviews', weak_k: 'Difficult points', practice: 'Exercises and challenges',
      nx: 'Next reminder: {d}. Android may delay it a little.', no: 'No reminder planned with these choices.', sample: 'Show an example', sent: 'Example sent: look at your notifications.', denied: 'Android is blocking BleuPanda notifications. Open the phone settings, then Apps, BleuPanda, Notifications.', err: 'The reminder could not be planned. Try again.',
      card: 'Would you like a reminder to continue?', cardp: 'BleuPanda can remind you of a lesson to finish or a review. One a day at most, at the time you choose.', yes: 'Turn on', nope: 'No thanks', later: 'You can change this in the settings.'
    },
    ar: {
      open: ['هل ننهي هذه الحصة؟', 'ورقتك في انتظارك', 'تابع من حيث توقفت'], open_b: ['{l} · {c}. الخطوات المتبقية: {n}.', '{c}: أنت في الخطوة {i}. تابع من نفس المكان.', 'بضع دقائق هادئة مع {c} وورقة.'],
      next: ['تتمة درسك جاهزة', 'مفهوم آخر؟', 'خطوة إلى الأمام'], next_b: ['{l} · المفهوم التالي: {c}.', '{c}. ورقة وقلم وتبدأ.', '{l}: تابع مع {c} بإيقاعك.'],
      review: ['قبل أن تنسى', 'مراجعة قصيرة لليوم', 'امنح ذاكرتك فرصة'], review_b: ['{l} · للمراجعة: {n}. أجب من ذاكرتك ثم تحقق.', 'للمراجعة في {l}: {n}. الآن وقت مناسب للتذكر.', '{l}: استرجع الأجوبة دون النظر إلى الدرس. العدد: {n}.'],
      weak: ['نقطة تحتاج توضيحا', 'لنستأنف هذا المفهوم معا', 'ما كان صعبا قد يصبح واضحا'], weak_b: ['{c}: راجع الشرح ثم أعد تمرينا.', '{l} · {c}. خطأ مفهوم هو نقطة مكسوبة.', 'استأنف {c} خطوة خطوة مع التلميحات.'],
      book: ['تمرين بدأته في انتظارك', 'أكمل تمرينك', 'بحثك لم يضع'], book_b: ['{l}: عد إلى تمرين الأستاذ حيث تركته.', 'تلميح ثم سطر آخر: {l}.', '{l}: أعد قراءة النص ثم قارن مع التصحيح.'],
      grand: ['التحدي الكبير ما زال مفتوحا', 'مسألة تحتاج إلى إتمام', 'عد إلى التحدي'], grand_b: ['أجوبتك محفوظة. تابع متى شئت.', 'استأنف السؤال حيث تركته على ورقتك.', 'بضعة أسئلة أخرى قبل التصحيح.'],
      try: ['هل أنت مستعد لتحد؟', 'اختبر نفسك بدون نقطة', 'مسألة كاملة على الورق'], try_b: ['تتقن مفاهيم كافية في {l} لخوض التحدي الكبير.', '{l}: مسألة كاملة ثم التصحيح.', 'اختر {l} في التحدي الكبير وخذ ورقة.'],
      start: ['درس أول؟', 'اختر نقطة البداية', 'ورقة واحدة تكفي للبدء'], start_b: ['اختر مادة: BleuPanda يرشدك خطوة خطوة.', 'رياضيات أو فيزياء أو إنجليزية: ابدأ بدرس واحد.', 'افتح درسا واكتب فكرتك الأولى.'],
      k_open: 'درس', k_next: 'درس', k_review: 'مراجعة', k_weak: 'للتقوية', k_book: 'تمرين', k_grand: 'تحد', k_try: 'تحد', k_start: 'BleuPanda', ch: 'تذكيرات المراجعة', chp: 'دروس للإتمام ومراجعات وتمارين',
      h: 'التذكيرات', p: 'تذكير واحد في اليوم على الأكثر، ولا تذكير في يوم اشتغلت فيه. كل شيء يحسب على جهازك.', on: 'تفعيل التذكيرات', off: 'إيقاف التذكيرات', time: 'الساعة (من 7:00 إلى 22:00)', days: 'الأيام', kinds: 'ذكرني بـ', unfinished: 'دروس للإتمام', review_k: 'المراجعات', weak_k: 'النقط الصعبة', practice: 'التمارين والتحديات',
      nx: 'التذكير القادم: {d}. قد يؤخره Android قليلا.', no: 'لا تذكير مبرمج بهذه الاختيارات.', sample: 'عرض مثال', sent: 'أرسل المثال: انظر إلى إشعاراتك.', denied: 'يمنع Android إشعارات BleuPanda. افتح إعدادات الهاتف ثم التطبيقات ثم BleuPanda ثم الإشعارات.', err: 'تعذرت برمجة التذكير. حاول مرة أخرى.',
      card: 'هل تريد تذكيرا للمتابعة؟', cardp: 'يمكن لـBleuPanda أن يذكرك بدرس لم ينته أو بمراجعة. مرة في اليوم على الأكثر وفي الساعة التي تختارها.', yes: 'تفعيل', nope: 'لا شكرا', later: 'يمكنك تغيير هذا في الإعدادات.'
    }
  };
  const base = (l) => (l === 'en' ? 'en' : l === 'ar' || l === 'ary' ? 'ar' : 'fr'), fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => (v[k] === undefined ? '' : v[k]));

  /* A notification cannot draw formulas. Simple ones become plain text; for the others we stop before the formula, or say nothing (null). */
  function plain(s) {
    let x = s.replace(/\$([^$]*)\$/g, (_, f) => '\u0001' + f.replace(/\\(ln|arctan)\b\s?/g, '$1 ').replace(/\\mathrm\{(\w+)\}/g, '$1').replace(/\\mathbb C/g, 'ℂ').replace(/\\tau/g, 'τ').replace(/_0\b/g, '₀').replace(/\s+(?=\W|$)/g, '').trim() + '\u0002');
    const hard = /\u0001[^\u0002]*[\\{}_^][^\u0002]*\u0002/;
    if (hard.test(x)) { const cut = x.split(/\s*:\s*/)[0]; if (cut === x || hard.test(cut) || cut.length < 8) return null; x = cut; }
    return x.replace(/[\u0001\u0002]/g, '').replace(/\s+/g, ' ').trim();
  }
  const day = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, serial = (d) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const clean = (x) => {
    const s = Object.assign({}, DEF, x && typeof x === 'object' ? x : {}), int = (v, d) => (Number.isInteger(v) ? v : d); s.on = s.on === true; s.asked = s.asked === true;
    s.h = int(s.h, 18); s.m = Math.min(59, Math.max(0, int(s.m, 30))); if (s.h < 7) { s.h = 7; s.m = 0; } if (s.h >= 22) { s.h = 22; s.m = 0; }
    s.days = Array.isArray(s.days) ? [...new Set(s.days.filter((d) => Number.isInteger(d) && d >= 0 && d < 7))].sort() : DEF.days; s.kinds = Array.isArray(s.kinds) ? KINDS.filter((k) => s.kinds.includes(k)) : KINDS; return s;
  };

  /* What could be proposed at the time `at`, one proposal for each kind. I = BP_INSIGHT(...) */
  function proposals(I, at, lang) {
    const out = [], R = I.REG, les = (id) => R.lessons.find((l) => l.id === id), tr = (o) => (o ? o[base(lang)] || o.fr : ''), L = (id) => tr(les(id).title), href = (id, h) => les(id).href + h;
    const C = (id, c) => { const x = I.CAT[id].c.find((o) => o.id === c); return (x && plain(tr(x.t))) || L(id); }, go = (id, c) => href(id, I.SCI(id) ? `#/session/${c}` : `#/c/${c}`);
    const o = I.openSession();
    if (o) out.push({ k: 'unfinished', s: 'open', to: go(o.id, o.c), v: { l: L(o.id), c: C(o.id, o.c), i: o.r.i + 1, n: o.r.q.length - o.r.i } });
    else {
      // The lesson that is started but not finished, with the most done: its first concept not mastered yet
      const part = I.COURSES.map((l) => { const st = I.CAT[l.id].c.map((c) => ({ c: c.id, s: I.state(l.id, c.id) })); return { id: l.id, n: st.filter((x) => x.s !== 'new').length, x: st.find((x) => x.s !== 'done') }; }).filter((l) => l.n && l.x).sort((a, b) => b.n - a.n)[0];
      if (part) out.push({ k: 'unfinished', s: 'next', to: go(part.id, part.x.c), v: { l: L(part.id), c: C(part.id, part.x.c) } });
    }
    const d = I.COURSES.map((l) => ({ id: l.id, d: I.due(l.id, at) })).filter((x) => x.d.total).sort((a, b) => b.d.total - a.d.total)[0];
    if (d) { const cards = I.SCI(d.id) && d.d.cards >= d.d.recall; out.push({ k: 'review', s: 'review', to: href(d.id, !I.SCI(d.id) ? '#/mistakes' : cards ? '#/flashcards' : '#/recall'), v: { l: L(d.id), n: !I.SCI(d.id) ? d.d.total : cards ? d.d.cards : d.d.recall } }); }
    const w = I.weakAll()[0]; if (w) out.push({ k: 'weak', s: 'weak', to: go(w.id, w.c), v: { l: L(w.id), c: C(w.id, w.c) } });
    const g = I.read('grand'), book = [];
    I.COURSES.forEach((l) => { const b = I.read(l.id).book || {}; Object.keys(b).forEach((i) => { if (b[i] && b[i].s >= 1 && b[i].s < 3) book.push({ id: l.id, i, at: b[i].at || 0 }); }); });
    const best = book.sort((a, b) => b.at - a.at)[0], able = I.COURSES.find((l) => I.SCI(l.id) && I.CAT[l.id].challenges && I.CAT[l.id].c.filter((c) => I.state(l.id, c.id) === 'done').length >= 3);
    if (g.open) out.push({ k: 'practice', s: 'grand', to: 'app/index.html#/challenge', v: {} });
    else if (best) out.push({ k: 'practice', s: 'book', to: href(best.id, `#/cahier/${best.i}`), v: { l: L(best.id) } });
    else if (able) out.push({ k: 'practice', s: 'try', to: 'app/index.html#/challenge', v: { l: L(able.id) } });
    return out;
  }
  const worked = (I, now) => I.COURSES.some((l) => { const x = I.read(l.id).days; return Array.isArray(x) && x.includes(day(now)); });

  function plan(I, set, nowMs, lang) {
    const s = clean(set), now = new Date(nowMs), out = [], U = TX[base(lang)], used = {}; if (!s.on || !s.days.length || !s.kinds.length) return out;
    const started = I.COURSES.some((l) => I.CAT[l.id].c.some((c) => I.state(l.id, c.id) !== 'new'));
    for (let k = 0, last = null, prev = ''; k < 35 && out.length < GAPS.length; k += 1) {
      const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k, s.h, s.m); if (at - now < 6e5 || !s.days.includes(at.getDay())) continue;
      if (k === 0 && (s.last === day(now) || worked(I, now))) continue;                // already worked today
      if (last !== null && k - last < GAPS[out.length]) continue;
      let l = proposals(I, at.getTime(), lang).filter((p) => s.kinds.includes(p.k)); if (!l.length && !started && out.length < 2) l = [{ k: 'start', s: 'start', to: 'app/index.html#/subjects', v: {} }];
      if (!l.length) continue; const other = l.filter((p) => p.k !== prev); if (other.length) l = other;
      const n = serial(at), p = l[n % l.length]; let i = n % 3; if (used[p.s] === i) i = (i + 1) % 3; used[p.s] = i;
      out.push({ id: IDS[out.length], at: at.getTime(), kind: p.k, title: U[p.s][i], body: fill(U[p.s + '_b'][i], p.v), tag: U['k_' + p.s], to: p.to }); last = k; prev = p.k;
    }
    return out;
  }
  /* Only a screen of the application: a lesson of the registry, or the application itself. */
  const safe = (to, REG) => typeof to === 'string' && /^[\w-]+\/index\.html#\/[\w/-]*$/.test(to) && (to.startsWith('app/index.html') || REG.lessons.some((l) => to.startsWith(l.href + '#')));

  /* ───────── On the device ───────── */
  let LN = null, turn = Promise.resolve(), sig = '';
  const get = () => { try { return clean(JSON.parse(root.localStorage.getItem(KEY))); } catch (e) { return clean(null); } }, put = (x) => { const s = clean(Object.assign(get(), x)); try { root.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* storage full or blocked */ } return s; };
  const lang = () => root.BP_SHELL.lang(), load = (f) => new Promise((yes, no) => { const s = document.createElement('script'); s.src = '../app/' + f; s.onload = yes; s.onerror = no; document.body.appendChild(s); });
  async function insight() { if (!root.BP_CATALOG) await load('catalog.js'); if (!root.BP_INSIGHT) await load('insight.js'); return Object.assign(root.BP_INSIGHT(root.BP_PROGRESS, root.BLEU_LESSONS, root.BP_CATALOG), { REG: root.BLEU_LESSONS, CAT: root.BP_CATALOG }); }
  const allowed = async () => (await LN.checkPermissions()).display === 'granted' && (await LN.areEnabled()).value !== false;
  // isExactNotification: false, so that Android never asks for the "alarms" permission: a reminder may be a few minutes late
  const note = (x) => ({ id: x.id, title: x.title, body: x.body, largeBody: x.body, summaryText: x.tag, channelId: CHANNEL, smallIcon: 'ic_stat_bleupanda', largeIcon: 'notif_large', iconColor: '#2563EB', autoCancel: true, isExactNotification: false, extra: { to: x.to }, schedule: { at: new Date(x.at), allowWhileIdle: true } });
  const channel = () => { const t = TX[base(lang())]; return LN.createChannel({ id: CHANNEL, name: t.ch, description: t.chp, importance: 3, visibility: 0, lights: true, lightColor: '#2563EB' }); };
  async function build() {
    const s = get(), list = s.on && await allowed() ? plan(await insight(), s, Date.now(), lang()) : [], mark = JSON.stringify(list), mine = ((await LN.getPending()).notifications || []).filter((n) => IDS.includes(n.id));
    if (mark === sig && mine.length === list.length) return list;
    if (mine.length) await LN.cancel({ notifications: mine.map((n) => ({ id: n.id })) });
    if (list.length) { await channel(); await LN.schedule({ notifications: list.map(note) }); }
    sig = mark; return list;
  }
  const refresh = () => { if (!LN) return Promise.resolve([]); const p = turn.then(build); turn = p.catch(() => {}); return p; };
  async function enable() {
    let ok = await allowed(); if (!ok) { await LN.requestPermissions(); ok = await allowed(); }
    put({ on: ok, asked: true }); await refresh(); return ok;
  }
  const disable = () => { put({ on: false, asked: true }); return refresh(); };
  async function sample() {
    const l = plan(await insight(), Object.assign(get(), { on: true, days: DEF.days, last: '' }), Date.now(), lang()), U = TX[base(lang())], x = l[0] || { title: U.start[0], body: U.start_b[0], tag: U.k_start, to: 'app/index.html#/subjects' };
    await channel(); await LN.schedule({ notifications: [note(Object.assign({}, x, { id: SAMPLE, at: Date.now() + 1500 }))] });
  }
  async function start(plugin) {
    LN = plugin;
    LN.addListener('localNotificationActionPerformed', (e) => { const to = ((e && e.notification && e.notification.extra) || {}).to; if (safe(to, root.BLEU_LESSONS)) root.location.href = '../' + to; });
    if (document.documentElement.dataset.app !== 'shell') put({ last: day(new Date()) });          // a lesson was opened today
    // Android is called only when the reminders are on, and never from a page that is closing: old web engines may crash on an answer to a page that is gone.
    let leaving = false; root.addEventListener('pagehide', () => { leaving = true; }); root.addEventListener('pageshow', () => { leaving = false; });
    const update = () => { if (get().on && !leaving) return refresh(); return Promise.resolve([]); };
    document.addEventListener('visibilitychange', () => { if (document.hidden) update().catch(() => {}); });
    setTimeout(() => update().then((l) => { if (l.length && !leaving && LN.removeDeliveredNotificationsById) return LN.removeDeliveredNotificationsById({ ids: IDS }); }).catch(() => {}), 1500);
  }

  /* ───────── Settings and invitation ───────── */
  const when = (ms, l) => { try { return new Intl.DateTimeFormat({ fr: 'fr-FR', en: 'en-GB', ar: 'ar-MA-u-nu-latn' }[base(l)], { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(ms); } catch (e) { return new Date(ms).toLocaleString(); } };
  async function panel(el, l) {
    const t = TX[base(l)], s = get(), dn = (d) => new Intl.DateTimeFormat({ fr: 'fr-FR', en: 'en-GB', ar: 'ar' }[base(l)], { weekday: base(l) === 'ar' ? 'long' : 'short' }).format(new Date(2026, 1, 1 + d)), hm = (x) => String(x).padStart(2, '0'), f = document.activeElement && el.contains(document.activeElement) ? document.activeElement.dataset.r : '';
    const btn = (r, on, x) => `<button type="button" data-r="${r}" aria-pressed="${on}">${x}</button>`;
    el.innerHTML = `<h2>${t.h}</h2><p>${t.p}</p>${s.on ? `<label class="ap-time"><b>${t.time}</b><input type="time" data-r="time" min="07:00" max="22:00" value="${hm(s.h)}:${hm(s.m)}"></label>
      <h3 id="rem-d">${t.days}</h3><div class="ap-seg" role="group" aria-labelledby="rem-d">${[1, 2, 3, 4, 5, 6, 0].map((d) => btn('d' + d, s.days.includes(d), dn(d))).join('')}</div>
      <h3 id="rem-k">${t.kinds}</h3><div class="ap-seg" role="group" aria-labelledby="rem-k">${KINDS.map((k) => btn('k-' + k, s.kinds.includes(k), t[k === 'review' || k === 'weak' ? k + '_k' : k])).join('')}</div>
      <p role="status" data-rem-next></p><div class="ap-acts"><button type="button" class="button ap-ghost" data-r="sample">${t.sample}</button><button type="button" class="button ap-ghost" data-r="off">${t.off}</button></div>` : `<button type="button" class="button button-primary" data-r="on">${t.on}</button>`}<p role="status" data-rem-say></p>`;
    const say = (x) => { const e = el.querySelector('[data-rem-say]'); if (e) e.textContent = x; }, again = () => panel(el, l);
    const act = async (r) => {
      const c = get();
      try {
        if (r === 'on') { const ok = await enable(); await again(); if (!ok) say(t.denied); return; }
        if (r === 'off') { await disable(); return again(); }
        if (r === 'sample') { if (!await allowed()) return say(t.denied); await sample(); return say(t.sent); }
        if (/^d\d$/.test(r)) { const d = Number(r[1]); put({ days: c.days.includes(d) ? c.days.filter((x) => x !== d) : c.days.concat(d) }); return again(); }
        if (r.startsWith('k-')) { const k = r.slice(2); put({ kinds: c.kinds.includes(k) ? c.kinds.filter((x) => x !== k) : c.kinds.concat(k) }); return again(); }
      } catch (e) { say(t.err); }
    };
    el.onclick = (e) => { const b = e.target.closest('button[data-r]'); if (b) act(b.dataset.r); };
    el.onchange = (e) => { if (e.target.dataset.r === 'time' && /^\d\d:\d\d$/.test(e.target.value)) { const [h, m] = e.target.value.split(':').map(Number); put({ h, m }); again(); } };
    if (f) { const b = el.querySelector(`[data-r="${f}"]`); if (b) b.focus({ preventScroll: true }); }
    if (s.on && LN) { try { const p = await refresh(), e = el.querySelector('[data-rem-next]'); if (e) e.textContent = p[0] ? fill(t.nx, { d: when(p[0].at, l) }) : t.no; if (!await allowed()) say(t.denied); } catch (e) { say(t.err); } }
  }
  /* Shown once on the home screen, after some real work: never at the first opening. */
  async function card(el, l) {
    const s = get(), I = await insight(), t = TX[base(l)]; if (s.on || s.asked || !I.COURSES.some((c) => I.CAT[c.id].c.some((x) => I.state(c.id, x.id) !== 'new'))) return false;
    el.className = 'ap-block ap-remind'; el.hidden = false; el.innerHTML = `<h2>${t.card}</h2><p>${t.cardp}</p><div class="ap-acts"><button type="button" class="button button-primary" data-r="yes">${t.yes}</button><button type="button" class="button ap-ghost" data-r="no">${t.nope}</button></div><p role="status"></p>`;
    el.onclick = async (e) => {
      const b = e.target.closest('[data-r]'); if (!b) return; let msg = t.later;
      if (b.dataset.r === 'yes') { try { if (await enable()) { const p = await refresh(); if (p[0]) msg = fill(t.nx, { d: when(p[0].at, l) }) + ' ' + t.later; } else msg = t.denied; } catch (x) { msg = t.err; } } else put({ asked: true });
      el.querySelector('.ap-acts').remove(); el.querySelector('[role="status"]').textContent = msg;
    };
    return true;
  }
  const api = { TX, KINDS, IDS, plain, clean, proposals, plan, safe, get, put, start, refresh, enable, disable, sample, panel, card };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BP_REMINDERS = api;
})(typeof window !== 'undefined' ? window : globalThis);
