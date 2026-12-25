/* BleuPanda · computed simulation: sliders, curves and a cursor. Shared by the "Séance" player (suites/lab.js)
   and by the paper session (learn/paper-session.js). The curves come from window.SU_MODEL.modes[sim.mode], a stated
   model written by each course (content/model.js or content/explore.js); nothing here is a decorative animation.
   A mode may return `plane` instead of curves: a figure of the complex plane, drawn by window.BP_PLANE (complexes/content/plane.js).
   mount(box, sim, s, { t, typeset, lang(), keep(), onMove(key, distance), note, fmt }) returns a function that stops it. */
(function () {
  'use strict';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const format = (lang) => (v) => { const n = Math.abs(v) < 1e-9 ? 0 : Number(v.toPrecision(3)); return lang() === 'en' ? String(n) : String(n).replace('.', ','); };
  const sub = (n) => n.replace(/_([A-Za-z0-9]+)/, '<sub>$1</sub>'), tsub = (n) => n.replace(/_([A-Za-z0-9]+)/, '<tspan dy="3" font-size="10">$1</tspan>');
  const nice = (min, max, n) => { const raw = (max - min) / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, step = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, out = []; for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-6 ? 0 : v); return out; };
  function mount(box, sm, s, api) {
    const { t, typeset, keep, onMove } = api, fmt = api.fmt || format(api.lang), p0 = Object.assign({}, sm.p); sm.w.forEach((w) => { p0[w.k] = w.val; });
    if (!s.p) { s.p = Object.assign({}, p0); s.x = sm.x; }
    const base = window.SU_MODEL.modes[sm.mode](p0), ax = base.x;
    box.innerHTML = `<div class="lab-sim" dir="ltr"><div class="lab-read" aria-live="off"></div><div class="lab-graph" role="img" aria-label="${t('s_graph')}"></div>
      <div class="lab-ctl">${sm.w.map((w) => `<label class="lab-slide"><span>$${w.l}$ <output data-out="${w.k}"></output></span><input type="range" data-w="${w.k}" min="${w.min}" max="${w.max}" step="${w.step}" value="${s.p[w.k]}"></label>`).join('')}
      ${base.plane ? '' : `<label class="lab-slide lab-cur"><span>${ax.n === 'di/dt' ? '$\\frac{di}{dt}$' : `$${ax.n}$`} <output data-out="x"></output></span><input type="range" data-w="x" min="${ax.min}" max="${ax.max}" step="${(ax.max - ax.min) / 200}" value="${s.x}"></label>`}</div>
      <div class="lab-facts">${base.facts.map((f, i) => `<span>$${f.l}$ = <b data-fact="${i}"></b></span>`).join('')}</div>
      <p class="lab-foot"><button type="button" class="text-link" data-reset>${t('s_reset')}</button> <span dir="auto">${base.plane ? '' : t('s_ghost')} ${api.note === undefined ? t('s_model') : api.note}</span></p></div>`;
    const $$ = (q) => box.querySelector(q), unit = (u) => (u ? ' ' + u : '');
    function draw() {
      const m = window.SU_MODEL.modes[sm.mode](s.p), moved = sm.w.some((w) => Math.abs(s.p[w.k] - p0[w.k]) > w.step / 2), W = Math.max(280, Math.min(760, Math.round($$('.lab-graph').clientWidth || 600)));
      if (m.plane) { $$('.lab-graph').innerHTML = window.BP_PLANE(m.plane, Math.min(W, 520)); return numbers(m); }
      const n = m.panels.length, ph = n > 1 ? 150 : 250, l = 46, r = 14, top = 14, bot = 34, H = n * (ph + 10) + top + bot, X0 = (v) => l + (v - ax.min) / (ax.max - ax.min) * (W - l - r);
      let g = '';
      m.panels.forEach((P, k) => {
        const y0 = top + k * (ph + 10), Y = (v) => y0 + ph - (clamp(v * P.s, P.min, P.max) - P.min) / (P.max - P.min) * ph;
        nice(P.min, P.max, n > 1 ? 4 : 5).forEach((v) => { const y = Y(v / P.s); g += `<line class="gr${v === 0 ? ' g0' : ''}" x1="${l}" x2="${W - r}" y1="${y}" y2="${y}"/><text class="tk" x="${l - 6}" y="${y + 4}" text-anchor="end">${fmt(v)}</text>`; });
        g += `<text class="ax" x="${l + 6}" y="${y0 + 12}">${P.curves.map((c) => tsub(c.n)).join(', ')}${P.u ? ` (${P.u})` : ''}</text>`;
        const path = (f) => { let d = ''; for (let i = 0; i <= 320; i++) { const v = ax.min + (ax.max - ax.min) * i / 320; d += `${i ? 'L' : 'M'}${X0(v).toFixed(1)} ${Y(f(v)).toFixed(1)}`; } return d; };
        if (m.level !== undefined) g += `<line class="lv" x1="${l}" x2="${W - r}" y1="${Y(m.level)}" y2="${Y(m.level)}"/>`;
        if (moved) base.panels[k].curves.forEach((c) => { g += `<path class="gh" d="${path(c.f)}"/>`; });
        P.curves.forEach((c, i) => { const ci = c.c === undefined ? i : c.c; g += `<path class="cv c${ci}" d="${path(c.f)}"/><circle class="dt c${ci}" r="5" cx="${X0(s.x)}" cy="${Y(c.f(s.x))}"/>`; });
      });
      const yb = top + n * (ph + 10) - 10;
      nice(ax.min * ax.s, ax.max * ax.s, W < 420 ? 5 : 8).forEach((v) => { g += `<text class="tk" x="${X0(v / ax.s)}" y="${yb + 16}" text-anchor="middle">${fmt(v)}</text>`; });
      g += `<text class="ax" x="${W - r}" y="${yb + 31}" text-anchor="end">${ax.n} (${ax.u})</text>`;
      m.marks.filter((k) => k.x <= ax.max).forEach((k) => { g += `<line class="mk" x1="${X0(k.x)}" x2="${X0(k.x)}" y1="${top}" y2="${yb}"/><text class="mt" x="${X0(k.x) + 5}" y="${yb - 6}">${k.l}</text>`; });
      g += `<line class="cu" x1="${X0(s.x)}" x2="${X0(s.x)}" y1="${top}" y2="${yb}"/>`;
      $$('.lab-graph').innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${g}</svg>`;
      let sum = 0, u = '', rd = '';
      m.panels.forEach((P) => P.curves.forEach((c, i) => { const v = c.f(s.x) * P.s; sum += v; u = P.u; rd += `<span class="rd c${c.c === undefined ? i : c.c}"><i></i>${sub(c.n)} = <b>${fmt(v)}${unit(P.u)}</b></span>`; }));
      if (m.sum) rd += `<span class="rd">${t('s_sum')} = <b>${fmt(sum)}${unit(u)}</b></span>`;
      if (m.lamps) rd += m.lamps.map((k) => { const b = clamp(k.f(s.x), 0, 1); return `<span class="lab-lamp"><i style="--b:${b.toFixed(3)}"></i>${k.n}</span>`; }).join('');
      $$('.lab-read').innerHTML = rd;
      $$('[data-out="x"]').textContent = fmt(s.x * ax.s) + unit(ax.u);
      numbers(m);
    }
    function numbers(m) {
      sm.w.forEach((w) => { $$(`[data-out="${w.k}"]`).textContent = fmt(s.p[w.k] * w.s) + unit(w.u); });
      m.facts.forEach((f, i) => { $$(`[data-fact="${i}"]`).textContent = fmt(f.v * f.s) + unit(f.u); });
      box.querySelectorAll('input[type=range]').forEach((i) => i.setAttribute('aria-valuetext', $$(`[data-out="${i.dataset.w}"]`).textContent));
    }
    box.addEventListener('input', (e) => { const k = e.target.dataset.w; if (!k) return; if (k === 'x') s.x = Number(e.target.value); else s.p[k] = Number(e.target.value); draw(); if (k !== 'x' && onMove) onMove(k, Math.abs(s.p[k] - p0[k])); });
    box.addEventListener('change', () => keep && keep());
    $$('[data-reset]').addEventListener('click', () => { s.p = Object.assign({}, p0); s.x = sm.x; box.querySelectorAll('input[type=range]').forEach((i) => { i.value = i.dataset.w === 'x' ? s.x : s.p[i.dataset.w]; }); draw(); if (keep) keep(); });
    typeset(box); draw();
    const re = () => { if (box.isConnected) draw(); }; window.addEventListener('resize', re);
    return () => window.removeEventListener('resize', re);
  }
  window.BP_SIM = { mount, format };
})();
