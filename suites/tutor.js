/* bleuupanda · preprogrammed tutor ("Je ne comprends pas").
   A content-free engine: it only knows how to show three levels of help for one exercise.
   The help itself lives in each course's content (S.tutor[questionId]), and the exercise engine (app.js)
   keeps sole charge of answers, scoring and progress. The tutor never reads or writes localStorage.

   Help data for one exercise:
     { hints: [L, ...],                                   level 1, revealed one at a time
       guidedSteps: [{ goal?: L, text: L, check?: { q: L, a: L } }, ...],   level 2, one step at a time
       commonMistakes?: [L, ...],                         shown after the last guided step and with the solution
       completeSolution: L }                              level 3, only once the exercise has a first answer
   L = { fr, en, ar } strings (HTML + LaTeX).

   mount(slot, data, ctx) draws the button and panel into `slot`, which must sit outside the exercise form
   so that nothing here can submit or re-render it. ctx = { L, t, typeset, ui, canSolve }:
     ui       a plain object kept by the caller between re-renders (open, level, hint, step, seen)
     canSolve () => true once the student's first answer is recorded */
(function () {
  'use strict';
  let uid = 0;

  function mount(slot, data, ctx) {
    const { L, t, typeset } = ctx;
    const ui = Object.assign({ open: false, level: 1, hint: 0, step: 0, seen: {} }, ctx.ui);
    const id = 'su-tutor-' + (++uid);
    const hints = data.hints || [], steps = data.guidedSteps || [], mistakes = data.commonMistakes || [];
    const sync = () => Object.assign(ctx.ui, ui);

    function mistakesHtml() {
      return mistakes.length ? `<div class="su-tutor-item su-tutor-mis"><p><strong>${t('tutorMistakes')}</strong></p><ul class="su-list">${mistakes.map((m) => `<li>${L(m)}</li>`).join('')}</ul></div>` : '';
    }
    function level1() {
      const shown = hints.slice(0, ui.hint + 1);
      return shown.map((h, i) => `<div class="su-tutor-item" ${i === ui.hint ? 'data-new tabindex="-1"' : ''}><p class="su-tutor-count">${t('tutorHintOf', { i: i + 1, n: hints.length })}</p><p>${L(h)}</p></div>`).join('')
        + (ui.hint < hints.length - 1 ? `<div class="su-actions"><button class="button su-button-ghost" type="button" data-tut="hint">${t('tutorNextHint')}</button></div>` : '');
    }
    function level2() {
      const out = steps.slice(0, ui.step + 1).map((s, i) => {
        const key = 's' + i;
        const check = s.check ? `<div class="su-tutor-check"><p><strong>${t('tutorThink')}</strong> · ${L(s.check.q)}</p>${ui.seen[key]
          ? `<p class="su-tutor-answer">${L(s.check.a)}</p>`
          : `<button class="button su-button-ghost" type="button" data-tut="check" data-key="${key}">${t('tutorCheck')}</button>`}</div>` : '';
        return `<div class="su-tutor-item" ${i === ui.step ? 'data-new tabindex="-1"' : ''}><p class="su-tutor-count">${t('tutorStepOf', { i: i + 1, n: steps.length })}${s.goal ? ` · <strong>${t('tutorGoal')}</strong> : ${L(s.goal)}` : ''}</p><p>${L(s.text)}</p>${check}</div>`;
      }).join('');
      const last = ui.step >= steps.length - 1;
      return out + (last
        ? `${mistakesHtml()}<p class="su-muted su-tutor-end">${t('tutorLast')}</p>`
        : `<div class="su-actions"><button class="button su-button-ghost" type="button" data-tut="step">${t('tutorNextStep')}</button></div>`);
    }
    function level3() {
      if (!ctx.canSolve()) return `<p class="su-note su-note-lock">${t('tutorLocked')}</p>`;
      return `<div class="su-tutor-item su-tutor-sol">${L(data.completeSolution)}</div>${mistakesHtml()}`;
    }

    function draw(focus) {
      const levels = [1, 2, 3].map((n) => `<button class="button su-button-ghost su-tutor-level" type="button" data-tut="level" data-level="${n}" aria-pressed="${ui.level === n}">${n} · ${t('tutorL' + n)}</button>`).join('');
      slot.innerHTML = `<button class="button su-button-ghost su-tutor-toggle" type="button" data-tut="toggle" aria-expanded="${ui.open}" aria-controls="${id}">${ui.open ? t('tutorClose') : t('tutorOpen')}</button>
        <section class="su-tutor" id="${id}" aria-labelledby="${id}-h" ${ui.open ? '' : 'hidden'}>
          <h3 class="su-h3" id="${id}-h" tabindex="-1">${t('tutorTitle')}</h3>
          <p class="su-muted">${t('tutorIntro')}</p>
          <div class="su-tutor-levels" role="group" aria-label="${t('tutorTitle')}">${levels}</div>
          <div class="su-tutor-body" aria-live="polite">${ui.open ? (ui.level === 1 ? level1() : ui.level === 2 ? level2() : level3()) : ''}</div>
        </section>`;
      if (ui.open) typeset(slot);
      sync();
      const f = focus && slot.querySelector(focus);
      if (f) f.focus({ preventScroll: focus === '[data-new]' ? false : true });
    }

    slot.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tut]'); if (!b) return;
      const act = b.dataset.tut;
      if (act === 'toggle') { ui.open = !ui.open; draw(ui.open ? `#${id}-h` : '[data-tut="toggle"]'); return; }
      if (act === 'level') { ui.level = Number(b.dataset.level); draw(`[data-level="${ui.level}"]`); return; }
      if (act === 'hint') { ui.hint = Math.min(ui.hint + 1, hints.length - 1); draw('[data-new]'); return; }
      if (act === 'step') { ui.step = Math.min(ui.step + 1, steps.length - 1); draw('[data-new]'); return; }
      if (act === 'check') { ui.seen[b.dataset.key] = true; draw('[data-new]'); }
    });
    draw();
    return { refresh: () => { if (ui.open && ui.level === 3) draw(); } };
  }

  window.BleuTutor = { mount };
})();
