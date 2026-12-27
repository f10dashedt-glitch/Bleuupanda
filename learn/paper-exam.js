/* Paper & pen exam: the page is the printed subject and the clock, the student writes on real paper.
   cover → write (subject + clock, no help, no feedback) → report (final results, checked by the page, before any solution)
   → mark (official-style marking scheme, the student corrects with a red pen) → end (mark, lost points, what to work on).
   Used by english/ (content/papers.js) and dipole-rl/ (content/papers.js). No AI: the page never claims to read the sheet.

   Paper: { id, title, min, needs, parts: [{ title, pts, intro?, fig?, q: [{ n, p, c, ask, f?: [{ l, v|a, u?, tol? }], sol, m: [[points, text, fieldIndex?]] }] }] }
   Host:  { papers, L, lang(), get(), set(state), check(field, text) → 'ok'|'empty'|…, typeset(el), concept(id) → { title, href }, exit, done(result), src, pics } */
(function (root) {
  'use strict';
  const UI = {
    fr: { title: 'Examen sur papier', lead: 'Comme le jour de l’examen : un sujet, une montre, ta feuille. L’écran ne t’aide pas et ne te corrige pas avant que tu rendes ta copie.', choose: 'Choisis ton sujet', min: '{n} min', max: 'sur {n}', best: 'Dernière note : {s}', orig: 'Sujets originaux écrits pour bleuupanda dans l’esprit du bac. Ce ne sont pas des sujets officiels.', prep: 'Avant de commencer', kit: 'Feuille double, stylo, règle, calculatrice non programmable.', kitE: 'Une feuille double et un stylo. Pas de dictionnaire.', quiet: 'Un endroit calme, notifications coupées, cours fermé.', read: 'Lis tout le sujet d’abord. Commence par l’exercice que tu préfères.', clock: 'Avec la montre', noclock: 'Sans limite de temps', how: 'Conditions', start: 'Commencer l’épreuve', print: 'Imprimer le sujet', back: 'Retour',
      left: 'reste {n} min', last: 'moins d’une minute', over: 'temps écoulé', hide: 'Cacher la montre', show: 'Montrer la montre', overMsg: 'Le temps est écoulé. Termine ta phrase et rends ta copie.', soon: 'Il reste 10 minutes. Relis-toi.', pts: '{n} pt', ptss: '{n} pts', hand: 'Je rends ma copie', handQ: 'Rendre ta copie ? Tu ne pourras plus revenir au sujet sans la correction.', handY: 'Oui, je la rends', handN: 'Je continue', quit: 'Abandonner l’épreuve', quitQ: 'Abandonner ? Cette épreuve ne sera pas notée.', quitY: 'Oui, abandonner', aside: 'Écris tout sur ta feuille. Rien à saisir ici.',
      rep: 'Pose ton stylo', repP: 'Recopie tes résultats finaux tels qu’ils sont sur ta feuille, avant de voir la correction. Laisse vide ce que tu n’as pas fait.', repGo: 'Voir la correction', mark: 'Prends un stylo rouge', markP: 'Compare ta feuille ligne par ligne. Coche seulement ce qui est vraiment écrit sur ta copie.', got: 'Ta copie : {x}', ok: 'juste', no: 'à corriger', auto: 'Coché par la page : ton résultat est juste. Vérifie que la méthode est écrite.', sol: 'Corrigé', total: 'Total', fin: 'Voir ma note', subj: 'Revoir l’énoncé',
      end: 'Ta note : {s}', endP: 'Note calculée avec le barème. {a} points viennent de résultats vérifiés par la page, le reste de ta propre correction.', time: 'Temps utilisé : {n} min sur {m}', timeU: 'Temps utilisé : {n} min', by: 'Par partie', lost: 'Où sont partis les points', none: 'Aucun point perdu.', work: 'Travailler ce concept', again: 'Revenir à la correction', close: 'Terminer', tip: 'Garde ta copie corrigée. Refais dans deux jours les questions perdues, sans regarder.' },
    en: { title: 'Paper exam', lead: 'Like the real day: a subject, a clock and your own sheet of paper. The screen gives no help and no correction until you hand in.', choose: 'Choose your paper', min: '{n} min', max: 'out of {n}', best: 'Last mark: {s}', orig: 'Original papers written for bleuupanda in the style of the Baccalaureate. They are not official exam papers.', prep: 'Before you start', kit: 'Exam paper, pen, ruler, non-programmable calculator.', kitE: 'A sheet of paper and a pen. No dictionary.', quiet: 'A quiet place, notifications off, notebook closed.', read: 'Read the whole paper first. Start with the part you prefer.', clock: 'With the clock', noclock: 'No time limit', how: 'Conditions', start: 'Start the exam', print: 'Print the paper', back: 'Back',
      left: '{n} min left', last: 'less than a minute', over: 'time is up', hide: 'Hide the clock', show: 'Show the clock', overMsg: 'Time is up. Finish your sentence and hand in.', soon: '10 minutes left. Read your work again.', pts: '{n} pt', ptss: '{n} pts', hand: 'Hand in my paper', handQ: 'Hand in your paper? After this you see the correction and cannot go back.', handY: 'Yes, hand it in', handN: 'Keep writing', quit: 'Give up this exam', quitQ: 'Give up? This exam will not be marked.', quitY: 'Yes, give up', aside: 'Write everything on your paper. Nothing to type here.',
      rep: 'Put your pen down', repP: 'Copy your short answers exactly as they are on your paper, before you see the correction. Leave empty what you did not do.', repGo: 'See the correction', mark: 'Take a red pen', markP: 'Compare your paper line by line. Tick only what is really written on your sheet.', got: 'Your paper: {x}', ok: 'right', no: 'to correct', auto: 'Ticked by the page: your answer is right.', sol: 'Model answer', total: 'Total', fin: 'See my mark', subj: 'See the text or the data again',
      end: 'Your mark: {s}', endP: 'Worked out with the marking scheme. {a} points come from answers checked by the page, the rest from your own correction.', time: 'Time used: {n} min out of {m}', timeU: 'Time used: {n} min', by: 'By part', lost: 'Where the points went', none: 'No point lost.', work: 'Work on this topic', again: 'Back to the correction', close: 'Finish', tip: 'Keep your corrected paper. In two days, do the lost questions again without looking.' },
    ar: { title: 'امتحان على الورقة', lead: 'كما في يوم الامتحان: موضوع وساعة وورقتك. الشاشة لا تساعدك ولا تصحح لك قبل أن تسلم ورقتك.', choose: 'اختر الموضوع', min: '{n} دقيقة', max: 'على {n}', best: 'آخر نقطة: {s}', orig: 'مواضيع أصلية كتبت لموقع bleuupanda على منوال البكالوريا. ليست مواضيع رسمية.', prep: 'قبل البداية', kit: 'ورقة مزدوجة وقلم ومسطرة وآلة حاسبة غير قابلة للبرمجة.', kitE: 'ورقة مزدوجة وقلم. دون قاموس.', quiet: 'مكان هادئ، دون إشعارات، والدرس مغلق.', read: 'اقرأ الموضوع كله أولا. ابدأ بالتمرين الذي تفضله.', clock: 'مع الساعة', noclock: 'دون تحديد الوقت', how: 'الشروط', start: 'ابدأ الامتحان', print: 'طباعة الموضوع', back: 'رجوع',
      left: 'بقي {n} دقيقة', last: 'أقل من دقيقة', over: 'انتهى الوقت', hide: 'إخفاء الساعة', show: 'إظهار الساعة', overMsg: 'انتهى الوقت. أتمم جملتك وسلم ورقتك.', soon: 'بقيت 10 دقائق. راجع ما كتبت.', pts: '{n} ن', ptss: '{n} ن', hand: 'أسلم ورقتي', handQ: 'هل تسلم ورقتك؟ بعد ذلك يظهر التصحيح ولا يمكن الرجوع.', handY: 'نعم، أسلمها', handN: 'أتابع الكتابة', quit: 'الانسحاب من الامتحان', quitQ: 'هل تنسحب؟ لن يتم تنقيط هذا الامتحان.', quitY: 'نعم، أنسحب', aside: 'اكتب كل شيء على ورقتك. لا شيء تدخله هنا.',
      rep: 'ضع قلمك', repP: 'انقل نتائجك النهائية كما هي على ورقتك قبل رؤية التصحيح. اترك فارغا ما لم تنجزه.', repGo: 'رؤية التصحيح', mark: 'خذ قلما أحمر', markP: 'قارن ورقتك سطرا بسطر. ضع علامة فقط على ما هو مكتوب فعلا على ورقتك.', got: 'ورقتك: {x}', ok: 'صحيح', no: 'للتصحيح', auto: 'وضعت الصفحة العلامة: نتيجتك صحيحة. تأكد أن الطريقة مكتوبة.', sol: 'عناصر الإجابة', total: 'المجموع', fin: 'رؤية نقطتي', subj: 'رؤية المعطيات من جديد',
      end: 'نقطتك: {s}', endP: 'حسبت بسلم التنقيط. {a} من النقط من نتائج تحققت منها الصفحة والباقي من تصحيحك أنت.', time: 'الوقت المستعمل: {n} دقيقة من {m}', timeU: 'الوقت المستعمل: {n} دقيقة', by: 'حسب الأجزاء', lost: 'أين ضاعت النقط', none: 'لم تضع أي نقطة.', work: 'العمل على هذا المفهوم', again: 'الرجوع إلى التصحيح', close: 'إنهاء', tip: 'احتفظ بورقتك المصححة. بعد يومين أعد الأسئلة الضائعة دون النظر.' }
  };
  const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const questions = (p) => p.parts.flatMap((s, i) => s.q.map((q, k) => Object.assign({ part: i, key: i + '.' + k }, q)));
  const sum = (l) => Math.round(l.reduce((a, b) => a + b, 0) * 100) / 100, max = (p) => sum(p.parts.map((s) => s.pts));

  /* Mark of a corrected paper: ticks = { 'part.question.line': 1 }. */
  function score(p, ticks) {
    const r = { score: 0, max: max(p), parts: p.parts.map((s) => [0, s.pts]), by: {}, lost: [] };
    questions(p).forEach((q) => {
      const got = sum(q.m.map((m, i) => (ticks[q.key + '.' + i] ? m[0] : 0))), b = r.by[q.c] || (r.by[q.c] = [0, 0]);
      r.score += got; r.parts[q.part][0] += got; b[0] += got; b[1] += q.p; if (got < q.p) r.lost.push([q.n, q.c, sum([q.p, -got])]);
    });
    r.score = sum([r.score]); return r;
  }

  function create(h) {
    let el = null, timer = 0, pick = null, lock = null;
    const L = h.L, t = (k, v) => { let s = (UI[h.lang()] || UI.fr)[k]; Object.keys(v || {}).forEach((x) => { s = s.split('{' + x + '}').join(v[x]); }); return s; };
    const num = (n) => { const s = String(Math.round(n * 100) / 100); return h.lang() === 'en' ? s : s.replace('.', ','); };
    const pts = (n) => t(n > 1 ? 'ptss' : 'pts', { n: num(n) });
    const state = () => { const s = h.get() || {}; if (!Array.isArray(s.log)) s.log = []; if (s.open && !paper(s.open.id)) s.open = null; return s; };
    const paper = (id) => h.papers.find((p) => p.id === id);
    let st = null; const save = () => h.set(st);
    const btn = (a, label, ghost) => `<button type="button" class="${h.cls[ghost ? 1 : 0]}" data-pe="${a}">${label}</button>`;
    const pic = (k, cls) => (h.pics[k] ? `<img class="${cls}" src="${h.src}${h.pics[k][0]}.webp" width="${h.pics[k][1]}" height="${h.pics[k][2]}" alt="" decoding="async">` : '');

    function sheet(p) {
      return `<article class="pe-sheet"><header class="pe-head"><p>bleuupanda</p><h1>${L(p.title)}</h1><p>${t('min', { n: p.min })} · ${t('max', { n: max(p) })}</p></header>
        ${p.parts.map((s) => `<section><h2><span>${L(s.title)}</span> <span class="pe-pts">${pts(s.pts)}</span></h2>${s.intro ? `<div class="pe-intro">${L(s.intro)}</div>` : ''}${s.fig ? `<div class="pe-figs">${s.fig.map((f) => `<figure dir="ltr">${f.svg}<figcaption dir="auto">${L(f.cap)}</figcaption></figure>`).join('')}</div>` : ''}
          <ol>${s.q.map((q) => `<li>${q.h ? `<p class="pe-group">${L(q.h)}</p>` : ''}<div class="pe-q"><b>${q.n}</b><div>${L(q.ask)}</div><span class="pe-pts">${pts(q.p)}</span></div></li>`).join('')}</ol></section>`).join('')}</article>`;
    }
    function cover() {
      if (!pick) pick = { id: (h.papers.find((p) => !st.log.some((x) => x.id === p.id)) || h.papers[0]).id, timed: true };
      const p = paper(pick.id);
      return `<div class="pe-cover"><p class="pe-crumb"><a href="${h.exit.href}">${h.exit.label}</a></p><div class="pe-top"><div><h1>${t('title')}</h1><p class="pe-lead">${t('lead')}</p></div>${pic('cover', 'pe-pic')}</div>
        <h2>${t('choose')}</h2><div class="pe-papers">${h.papers.map((x) => { const l = st.log.find((r) => r.id === x.id); return `<button type="button" data-pe="pick:${x.id}" aria-pressed="${x === p}"><strong>${L(x.title)}</strong><span>${L(x.about)}</span><small>${t('min', { n: x.min })} · ${t('max', { n: max(x) })}${l ? ' · ' + t('best', { s: `<bdi>${num(l.score)}/${l.max}</bdi>` }) : ''}</small></button>`; }).join('')}</div>
        <h2>${t('how')}</h2><div class="pe-seg">${[[1, 'clock'], [0, 'noclock']].map(([v, k]) => `<button type="button" data-pe="timed:${v}" aria-pressed="${pick.timed === !!v}">${t(k)}</button>`).join('')}</div>
        <h2>${t('prep')}</h2><ul class="pe-prep"><li>${t(h.kit)}</li><li>${t('quiet')}</li><li>${t('read')}</li></ul>
        <div class="pe-act">${btn('start', t('start'))}${btn('print', t('print'), 1)}</div><p class="pe-note">${t('orig')}</p></div><div class="pe-printonly">${sheet(p)}</div>`;
    }
    function write() {
      const o = st.open, p = paper(o.id);
      return `<div class="pe-bar">${o.timed ? `<span class="pe-clock" role="timer"></span><button type="button" class="pe-link" data-pe="clock">${t(o.hide ? 'show' : 'hide')}</button>` : `<span>${t('noclock')}</span>`}</div>
        <p class="pe-say" role="status"></p>${sheet(p)}
        <div class="pe-hand"><p>${t('aside')}</p><div class="pe-act" data-ask>${btn('ask:hand', t('hand'))}<button type="button" class="pe-link" data-pe="ask:quit">${t('quit')}</button></div></div>`;
    }
    function report() {
      const o = st.open, p = paper(o.id);
      return `<div class="pe-page"><div class="pe-top"><div><h1>${t('rep')}</h1><p class="pe-lead">${t('repP')}</p></div>${pic('report', 'pe-pic')}</div><form class="pe-form" novalidate>
        ${p.parts.map((s, i) => { const l = questions(p).filter((q) => q.part === i && q.f); return l.length ? `<fieldset><legend>${L(s.title)}</legend>${l.map((q) => q.f.map((f, k) => { const id = `${q.key}.${k}`; return `<div class="pe-field"><label for="pe-${id}"><b>${q.n}</b> ${L(f.l)}</label><input id="pe-${id}" data-f="${id}" ${f.v === undefined ? 'lang="en" spellcheck="false" autocapitalize="off"' : 'dir="ltr" class="pe-num"'} autocomplete="off" value="${esc(o.val[id] || '')}">${f.u ? `<span dir="ltr">${f.u}</span>` : ''}</div>`; }).join('')).join('')}</fieldset>` : ''; }).join('')}</form><div class="pe-act">${btn('tomark', t('repGo'))}</div></div>`;
    }
    function mark() {
      const o = st.open, p = paper(o.id);
      return `<div class="pe-bar"><strong>${t('total')} <bdi class="pe-total"></bdi></strong></div><div class="pe-page"><div class="pe-top"><div><h1>${t('mark')}</h1><p class="pe-lead">${t('markP')}</p></div>${pic('mark', 'pe-pic')}</div>
        ${p.parts.map((s, i) => `<section class="pe-part"><h2>${L(s.title)} <bdi class="pe-pts" data-part="${i}"></bdi></h2>${s.fig || s.text ? `<details><summary>${t('subj')}</summary>${s.fig ? `<div class="pe-figs">${s.fig.map((f) => `<figure dir="ltr">${f.svg}</figure>`).join('')}</div>` : ''}${s.intro ? `<div class="pe-intro">${L(s.intro)}</div>` : ''}</details>` : ''}
          ${questions(p).filter((q) => q.part === i).map((q) => `<div class="pe-cor"${q.c ? ` data-note-c="${q.c}"` : ''}><div class="pe-q"><b>${q.n}</b><div data-note="exam/${p.id}.${q.key}/question">${L(q.ask)}</div><span class="pe-pts">${pts(q.p)}</span></div>
            ${(q.f || []).map((f, k) => { const id = `${q.key}.${k}`, v = o.val[id], r = o.res[id]; return v ? `<p class="pe-got ${r === 'ok' ? 'is-ok' : 'is-no'}">${t('got', { x: `<bdi>${esc(v)}${f.u ? ' ' + f.u : ''}</bdi>` })} · <strong>${t(r === 'ok' ? 'ok' : 'no')}</strong></p>` : ''; }).join('')}
            <div class="pe-sol" data-note="exam/${p.id}.${q.key}/correction"><strong>${t('sol')}</strong><div>${L(q.sol)}</div></div>
            <ul>${q.m.map((m, k) => { const id = `${q.key}.${k}`, a = m[2] !== undefined && o.res[`${q.key}.${m[2]}`] === 'ok'; return `<li><label><input type="checkbox" data-m="${id}"${o.marks[id] ? ' checked' : ''}><span>${L(m[1])}${a ? ` <small>${t('auto')}</small>` : ''}</span><b class="pe-pts">${pts(m[0])}</b></label></li>`; }).join('')}</ul></div>`).join('')}</section>`).join('')}
        <div class="pe-act">${btn('finish', t('fin'))}</div></div>`;
    }
    const checked = (p, o) => sum(questions(p).flatMap((q) => q.m.map((m, i) => (m[2] !== undefined && o.res[`${q.key}.${m[2]}`] === 'ok' && o.marks[`${q.key}.${i}`] ? m[0] : 0))));
    function end() {
      const o = st.open, p = paper(o.id), r = score(p, o.marks), ids = Object.keys(r.by).filter((c) => r.by[c][0] < r.by[c][1]).sort((a, b) => (r.by[b][1] - r.by[b][0]) - (r.by[a][1] - r.by[a][0]));
      return `<div class="pe-page"><div class="pe-top"><div><h1>${t('end', { s: `<bdi>${num(r.score)} / ${r.max}</bdi>` })}</h1><p class="pe-lead">${L(p.title)}</p><p>${t('endP', { a: num(checked(p, o)) })}</p><p>${t(o.timed ? 'time' : 'timeU', { n: Math.max(1, Math.round(o.ms / 60000)), m: p.min })}</p></div>${pic(r.score / r.max >= 0.5 ? 'good' : 'low', 'pe-pic')}</div>
        <h2>${t('by')}</h2><ul class="pe-rows">${p.parts.map((s, i) => `<li><span>${L(s.title)}</span><bdi>${num(r.parts[i][0])} / ${s.pts}</bdi></li>`).join('')}</ul>
        <h2>${t('lost')}</h2>${ids.length ? `<ul class="pe-rows">${ids.map((c) => { const k = h.concept(c); return `<li><span>${k.title}<small>${r.lost.filter((x) => x[1] === c).map((x) => x[0]).join(' · ')}</small></span><bdi>−${num(r.by[c][1] - r.by[c][0])}</bdi>${k.href ? `<a href="${k.href}">${t('work')}</a>` : ''}</li>`; }).join('')}</ul>` : `<p>${t('none')}</p>`}
        <p class="pe-note">${t('tip')}</p><div class="pe-act">${btn('close', t('close'))}${btn('again', t('again'), 1)}</div></div>`;
    }

    const VIEW = { write, report, mark, end };
    function tick() {
      const o = st.open, c = el && el.querySelector('.pe-clock'); if (!o || !el.isConnected) return stop();
      if (!c) return;
      const left = o.at + paper(o.id).min * 60000 - Date.now(), n = Math.ceil(left / 60000), say = el.querySelector('.pe-say'), k = left <= 0 ? 'overMsg' : left <= 600000 ? 'soon' : '';
      const txt = left <= 0 ? t('over') : left < 60000 ? t('last') : t('left', { n }); c.hidden = !!o.hide && left > 0;
      if (c.textContent !== txt) c.textContent = txt; c.classList.toggle('is-late', left <= 600000);
      if (say.dataset.k !== k) { say.dataset.k = k; say.textContent = k ? t(k) : ''; }
    }
    async function wake(on) { try { if (on && navigator.wakeLock && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } else if (!on && lock) { lock.release(); lock = null; } } catch (e) { lock = null; } }
    const again = () => { if (document.visibilityState === 'visible' && st && st.open && st.open.ph === 'write') { wake(true); tick(); } };
    function stop() { clearInterval(timer); timer = 0; wake(false); document.body.classList.remove('pe-on'); document.removeEventListener('visibilitychange', again); }
    function totals() { const p = paper(st.open.id), r = score(p, st.open.marks); el.querySelector('.pe-total').textContent = `${num(r.score)} / ${r.max}`; el.querySelectorAll('[data-part]').forEach((x) => { const v = r.parts[x.dataset.part]; x.textContent = `${num(v[0])} / ${v[1]}`; }); }
    function draw(top) {
      stop(); const ph = st.open ? st.open.ph : 'cover';
      el.className = 'pe at-' + ph; el.innerHTML = st.open ? VIEW[ph]() : cover(); if (h.typeset) h.typeset(el);
      if (ph === 'write') { document.body.classList.add('pe-on'); document.addEventListener('visibilitychange', again); wake(true); tick(); timer = setInterval(tick, 1000); }
      if (ph === 'mark') totals();
      if (top) { const t1 = el.querySelector('h1'); t1.setAttribute('tabindex', '-1'); t1.focus({ preventScroll: true }); scrollTo(0, 0); }
    }
    function act(a, b) {
      const o = st.open;
      if (a === 'pick') pick.id = b;
      if (a === 'timed') pick.timed = b === '1';
      if (a === 'pick' || a === 'timed') { draw(); return el.querySelector(`[data-pe="${a}:${b}"]`).focus({ preventScroll: true }); }
      if (a === 'print') return root.print();
      if (a === 'start') { st.open = { id: pick.id, timed: pick.timed, at: Date.now(), ph: 'write', ms: 0, val: {}, res: {}, marks: {} }; save(); return draw(true); }
      if (a === 'clock') { o.hide = !o.hide; save(); el.querySelector('[data-pe="clock"]').textContent = t(o.hide ? 'show' : 'hide'); return tick(); }
      if (a === 'ask') { const x = el.querySelector('[data-ask]'); x.innerHTML = b ? `<p>${t(b + 'Q')}</p>${btn(b, t(b + 'Y'))}${btn('ask:', t('handN'), 1)}` : `${btn('ask:hand', t('hand'))}<button type="button" class="pe-link" data-pe="ask:quit">${t('quit')}</button>`; return x.querySelector('button').focus(); }
      if (a === 'quit') { st.open = null; save(); return draw(true); }
      if (a === 'hand') { o.ms = Date.now() - o.at; o.ph = questions(paper(o.id)).some((q) => q.f) ? 'report' : 'mark'; save(); return draw(true); }
      if (a === 'tomark') {
        questions(paper(o.id)).forEach((q) => { (q.f || []).forEach((f, k) => { const id = `${q.key}.${k}`; if ((o.val[id] || '').trim()) o.res[id] = h.check(f, o.val[id]); }); q.m.forEach((m, k) => { if (m[2] !== undefined && o.res[`${q.key}.${m[2]}`] === 'ok') o.marks[`${q.key}.${k}`] = 1; }); });
        o.ph = 'mark'; save(); return draw(true);
      }
      if (a === 'finish') {
        const p = paper(o.id), r = score(p, o.marks), row = { id: o.id, at: o.at, score: r.score, max: r.max, ms: o.ms, timed: o.timed, by: r.by }, i = st.log.findIndex((x) => x.at === o.at), first = i < 0;
        if (first) st.log.unshift(row); else st.log[i] = row; st.log = st.log.slice(0, 20);
        o.ph = 'end'; save(); h.done(r, first); return draw(true);
      }
      if (a === 'again') { o.ph = 'mark'; save(); return draw(true); }
      if (a === 'close') { st.open = null; pick = null; save(); return draw(true); }
    }
    return {
      mount(node) {
        el = node; st = state(); if (st.open && !VIEW[st.open.ph]) st.open = null;
        el.addEventListener('click', (e) => { const b = e.target.closest('[data-pe]'); if (b) { const [x, y] = b.dataset.pe.split(':'); act(x, y); } });
        el.addEventListener('input', (e) => { if (e.target.dataset.f) st.open.val[e.target.dataset.f] = e.target.value.slice(0, 200); });
        el.addEventListener('change', (e) => { if (e.target.dataset.m) { if (e.target.checked) st.open.marks[e.target.dataset.m] = 1; else delete st.open.marks[e.target.dataset.m]; totals(); } save(); });
        el.addEventListener('submit', (e) => e.preventDefault());
        draw();
      },
      stop, get open() { const o = state().open; return o && o.ph !== 'end' ? o : null; }
    };
  }
  root.BP_PAPER = { create, score, questions, max, UI };
})(typeof window !== 'undefined' ? window : globalThis);
