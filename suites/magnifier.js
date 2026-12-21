/* BleuPanda magnifier: a glass lens that enlarges the part of the lesson under it.
   - Mouse: the lens follows the pointer over the lesson; clicks still reach the page.
   - Touch / pen: drag the lens itself; the page keeps scrolling normally under it.
   - Keyboard: the button toggles it; Escape closes; − and + change the zoom.
   How it works: when switched on, the lesson (<main>) is cloned once into the lens. Moving the
   lens only changes a CSS transform of that clone, so text, LaTeX (KaTeX HTML), SVG and tables
   stay sharp and nothing heavy runs per frame. The clone is refreshed only when the page changes.
   Nothing runs while the magnifier is off. */
(function () {
  'use strict';
  const TXT = {
    fr: { on: 'Activer la loupe', off: 'Désactiver la loupe', less: 'Moins de grossissement', more: 'Plus de grossissement', mouse: 'Passe la souris sur le texte · Échap pour fermer', touch: 'Fais glisser la loupe sur le texte' },
    en: { on: 'Turn on the magnifier', off: 'Turn off the magnifier', less: 'Less zoom', more: 'More zoom', mouse: 'Move the mouse over the text · Esc to close', touch: 'Drag the lens over the text' },
    ar: { on: 'تشغيل المكبرة', off: 'إيقاف المكبرة', less: 'تكبير أقل', more: 'تكبير أكثر', mouse: 'مرر الفأرة فوق النص · Esc للإغلاق', touch: 'اسحب المكبرة فوق النص' },
    ary: { on: 'شعل المكبرة', off: 'طفي المكبرة', less: 'كبر شوية قل', more: 'كبر كثر', mouse: 'دوز الفأرة فوق النص · Esc باش تسدها', touch: 'جر المكبرة فوق النص' },
  };
  const ZOOMS = [1.5, 2, 2.5, 3];
  const tx = (k) => { const l = document.documentElement.lang; return (TXT[l] || TXT[l === 'ary' ? 'ar' : 'fr'] || TXT.fr)[k]; };
  const ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  function init() {
    const source = document.querySelector('main');
    if (!source || document.querySelector('.bp-mag')) return;

    const ui = document.createElement('div');
    ui.className = 'bp-mag';
    ui.innerHTML = `<div class="bp-mag-zoom" hidden><button type="button" data-z="-1">−</button><output aria-live="polite"></output><button type="button" data-z="1">+</button></div>
      <button type="button" class="bp-mag-btn" aria-pressed="false">${ICON}</button>`;
    document.body.appendChild(ui);
    const btn = ui.querySelector('.bp-mag-btn'), zoomBar = ui.querySelector('.bp-mag-zoom'), zoomOut = zoomBar.querySelector('output');

    const lens = document.createElement('div');
    lens.className = 'bp-lens'; lens.hidden = true; lens.setAttribute('aria-hidden', 'true');
    lens.innerHTML = '<div class="bp-lens-stage"></div><div class="bp-lens-glass"></div>';
    document.body.appendChild(lens);
    const stage = lens.querySelector('.bp-lens-stage');
    const tip = document.createElement('div'); tip.className = 'bp-mag-tip'; tip.hidden = true; tip.setAttribute('role', 'status');
    document.body.appendChild(tip);

    let on = false, zi = 1, clone = null, dirty = true, raf = 0, observer = null;
    let mode = 'mouse';                       // 'mouse' follows the pointer, 'touch' is dragged
    let lx = innerWidth / 2, ly = innerHeight / 2; // lens centre (viewport px)
    let visible = false, drag = null, tipTimer = 0;
    const R = () => lens.offsetWidth / 2;

    function label() {
      btn.setAttribute('aria-label', on ? tx('off') : tx('on')); btn.title = btn.getAttribute('aria-label');
      zoomBar.children[0].setAttribute('aria-label', tx('less')); zoomBar.children[2].setAttribute('aria-label', tx('more'));
      zoomOut.textContent = '×' + String(ZOOMS[zi]).replace('.', document.documentElement.lang === 'en' ? '.' : ',');
    }
    // Clone the lesson: same width and same stylesheet, so it lays out exactly like the page.
    function rebuild() {
      dirty = false;
      const c = source.cloneNode(true);
      c.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id')); c.removeAttribute('id');
      c.querySelectorAll('input, select, textarea, button').forEach((e) => { e.removeAttribute('name'); e.disabled = true; e.tabIndex = -1; });
      c.querySelectorAll('a, [tabindex], summary').forEach((e) => e.setAttribute('tabindex', '-1'));
      // copy what cloneNode leaves out: drawn canvases and the current state of form controls
      const srcC = source.querySelectorAll('canvas'), dstC = c.querySelectorAll('canvas');
      srcC.forEach((s, i) => { try { dstC[i].getContext('2d').drawImage(s, 0, 0); } catch (e) { /* tainted or empty */ } });
      const srcI = source.querySelectorAll('input, textarea'), dstI = c.querySelectorAll('input, textarea');
      srcI.forEach((s, i) => { if (!dstI[i]) return; if ('checked' in s) dstI[i].checked = s.checked; dstI[i].value = s.value; });
      c.style.width = source.getBoundingClientRect().width + 'px';
      c.style.margin = '0';
      stage.replaceChildren(c); clone = c;
      stage.style.background = getComputedStyle(document.body).backgroundColor;
    }
    function place() {
      raf = 0;
      if (!on) return;
      const rect = source.getBoundingClientRect();
      const inside = lx >= rect.left && lx <= rect.right && ly >= rect.top - 40 && ly <= rect.bottom + 40;
      const show = mode === 'touch' || (visible && inside);
      lens.hidden = !show;
      if (!show) return;
      if (dirty || !clone) rebuild();
      const z = ZOOMS[zi], r = R();
      lens.style.transform = `translate(${lx - r}px, ${ly - r}px)`;
      // the point under the lens centre is (lx, ly); in the clone it sits at (lx - rect.left, ly - rect.top)
      stage.style.transform = `translate(${r - (lx - rect.left) * z}px, ${r - (ly - rect.top) * z}px) scale(${z})`;
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(place); };
    const markDirty = () => { dirty = true; schedule(); };

    function setZoom(d) { zi = Math.max(0, Math.min(ZOOMS.length - 1, zi + d)); label(); schedule(); }
    function hint(kind) {
      tip.textContent = tx(kind); tip.hidden = false;
      clearTimeout(tipTimer); tipTimer = setTimeout(() => { tip.hidden = true; }, 2600);
    }
    function toggle(force, how) {
      on = typeof force === 'boolean' ? force : !on;
      btn.setAttribute('aria-pressed', String(on)); ui.classList.toggle('is-on', on); zoomBar.hidden = !on;
      document.documentElement.classList.toggle('bp-mag-active', on);
      label();
      if (on) {
        mode = how === 'touch' || matchMedia('(hover: none)').matches ? 'touch' : 'mouse';
        lens.classList.toggle('is-touch', mode === 'touch');
        if (mode === 'touch') { lx = innerWidth / 2; ly = Math.min(innerHeight * 0.42, innerHeight - 220); }
        visible = mode === 'touch';
        dirty = true;
        observer = new MutationObserver(markDirty);
        observer.observe(source, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'open', 'hidden', 'style'] });
        hint(mode);
        schedule();
      } else {
        lens.hidden = true; tip.hidden = true;
        if (observer) observer.disconnect(); observer = null;
        stage.replaceChildren(); clone = null;
      }
    }

    btn.addEventListener('pointerdown', (e) => { btn.dataset.how = e.pointerType === 'mouse' ? 'mouse' : 'touch'; });
    btn.addEventListener('click', () => { toggle(undefined, btn.dataset.how); delete btn.dataset.how; });
    zoomBar.addEventListener('click', (e) => { const b = e.target.closest('[data-z]'); if (b) setZoom(Number(b.dataset.z)); });

    // mouse: follow the pointer (the lens ignores the pointer, so the page stays clickable)
    document.addEventListener('pointermove', (e) => {
      if (!on || mode !== 'mouse' || e.pointerType !== 'mouse') return;
      lx = e.clientX; ly = e.clientY; visible = true; schedule();
    }, { passive: true });
    document.addEventListener('pointerleave', () => { if (mode === 'mouse') { visible = false; schedule(); } });
    // a touch on the page while in mouse mode (hybrid devices) switches to the draggable lens
    document.addEventListener('pointerdown', (e) => {
      if (!on || e.pointerType === 'mouse' || mode === 'touch' || ui.contains(e.target)) return;
      mode = 'touch'; lens.classList.add('is-touch'); lx = e.clientX; ly = e.clientY - 90; schedule();
    });
    // touch / pen: drag the lens itself
    lens.addEventListener('pointerdown', (e) => {
      if (mode !== 'touch') return;
      drag = { id: e.pointerId, dx: lx - e.clientX, dy: ly - e.clientY };
      lens.setPointerCapture(e.pointerId); lens.classList.add('is-drag'); e.preventDefault();
    });
    lens.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      lx = Math.max(0, Math.min(innerWidth, e.clientX + drag.dx)); ly = Math.max(0, Math.min(innerHeight, e.clientY + drag.dy)); schedule();
    });
    const endDrag = () => { drag = null; lens.classList.remove('is-drag'); };
    lens.addEventListener('pointerup', endDrag); lens.addEventListener('pointercancel', endDrag);

    document.addEventListener('keydown', (e) => {
      if (!on) return;
      if (e.key === 'Escape') { toggle(false); btn.focus(); }
      else if ((e.key === '+' || e.key === '=') && !/input|textarea/i.test(e.target.tagName)) setZoom(1);
      else if (e.key === '-' && !/input|textarea/i.test(e.target.tagName)) setZoom(-1);
    });
    source.addEventListener('change', markDirty); source.addEventListener('input', markDirty);
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', markDirty);
    // re-label when the course language changes (the course sets <html lang>)
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    label();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
