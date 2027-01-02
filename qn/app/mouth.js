/* BleuPanda Qn · a drawing that moves: the tongue, the lips, and the way of the sound and of the breath, for each letter.
   What it shows comes from "al-Tajweed al-Muyassar": the place of the letter (lesson 8) and its qualities (the table of lesson 9).
   hams: the breath runs, jahr: it is held; shidda: the sound is stopped at the place, rakhawa: it runs, tawassut: between the two;
   isti'la: the back of the tongue rises; itbaq: the tongue is pressed to the palate; ghunna: the nose. The shape itself is approximate. */
(function (root) {
  'use strict';
  /* The places in the order of the book: the paragraph of lesson 8 that begins so, its letters (name in the table of lesson 9, sign). */
  const PLACES = [
    ['1. الألف، ولا تكون', [['الألف', 'ا']]], ['2. والواو الساكنة', [['الواو المدية', 'ـُو']]], ['3. والياء الساكنة', [['الياء المدية', 'ـِي']]],
    ['1. أقصى الحلق', [['الهمزة', 'ء'], ['الهاء', 'ه']]], ['2. وسط الحلق', [['العين', 'ع'], ['الحاء', 'ح']]], ['3. أدنى الحلق', [['الغين', 'غ'], ['الخاء', 'خ']]],
    ['1. أقصى اللسان', [['القاف', 'ق']]], ['2. أقصى اللسان', [['الكاف', 'ك']]], ['3. وسط اللسان', [['الجيم', 'ج'], ['الشين', 'ش'], ['الياء المتحركة', 'ي']]], ['4. إحدى حافتي', [['الضاد', 'ض']]], ['5. أدنى حافتي', [['اللام', 'ل']]],
    ['6. طرف اللسان', [['النون', 'ن']]], ['7. طرف اللسان', [['الراء', 'ر']]], ['8. طرف اللسان', [['الطاء', 'ط'], ['الدال', 'د'], ['التاء', 'ت']]], ['9. طرف اللسان', [['الصاد', 'ص'], ['السين', 'س'], ['الزاي', 'ز']]], ['10. طرف اللسان', [['الظاء', 'ظ'], ['الذال', 'ذ'], ['الثاء', 'ث']]],
    ['1. بطن الشفة', [['الفاء', 'ف']]], ['2. الشفتان معا', [['الباء', 'ب'], ['الميم', 'م'], ['الواو المتحركة', 'و']]], ['المخرج الخامس: الخيشوم', [['الغنة', 'نّ']]]];
  /* The tongue: tip, blade, middle, back, root. Lips: [dx, dy of the lower lip, rounding]. at: the place, on the drawing. by: which part of the way is narrow. */
  const REST = { t: [[107, 240], [133, 225], [178, 213], [228, 222], [257, 272]], lip: [0, 0, 0] };
  const P = {
    'الألف': { t: [[108, 246], [134, 238], [178, 232], [228, 234], [262, 274]], lip: [0, 6, 0], open: 1 }, 'الواو المدية': { t: [[116, 242], [140, 224], [184, 200], [236, 186], [258, 262]], lip: [-5, -5, 1], open: 1 }, 'الياء المدية': { t: [[104, 232], [130, 202], [172, 178], [222, 196], [250, 268]], lip: [0, -2, 0], open: 1 },
    'الهمزة': { at: [279, 357], by: 1, folds: 1 }, 'الهاء': { at: [279, 357], by: 1 }, 'العين': { t: [[112, 242], [138, 230], [182, 220], [236, 226], [281, 276]], at: [290, 278], by: 2 }, 'الحاء': { t: [[112, 242], [138, 230], [182, 220], [236, 226], [281, 276]], at: [290, 278], by: 2 },
    'الغين': { t: [[112, 242], [138, 228], [186, 208], [254, 181], [272, 262]], at: [258, 174], by: 3 }, 'الخاء': { t: [[112, 242], [138, 228], [186, 208], [254, 181], [272, 262]], at: [258, 174], by: 3 },
    'القاف': { t: [[112, 242], [138, 228], [186, 206], [252, 168], [272, 258]], at: [252, 168], by: 3 }, 'الكاف': { t: [[110, 240], [136, 222], [186, 190], [226, 164], [260, 262]], at: [226, 164], by: 3 },
    'الجيم': { t: [[106, 236], [132, 196], [172, 161], [222, 186], [254, 266]], at: [170, 161], by: 4 }, 'الشين': { t: [[106, 230], [130, 194], [172, 171], [222, 190], [254, 266]], at: [170, 166], by: 4, spread: 1 }, 'الياء المتحركة': { t: [[105, 234], [131, 198], [172, 172], [222, 192], [252, 268]], at: [170, 166], by: 4 },
    'الضاد': { t: [[107, 206], [132, 184], [180, 174], [234, 178], [264, 262]], at: [176, 196], by: 4, side: 1 }, 'اللام': { t: [[111, 184], [130, 205], [178, 212], [228, 220], [257, 270]], at: [111, 184], by: 5, side: 2 },
    'النون': { t: [[106, 190], [128, 204], [178, 212], [228, 220], [257, 270]], at: [106, 190], by: 5, nose: 1 }, 'الراء': { t: [[115, 182], [133, 198], [178, 211], [228, 216], [257, 270]], at: [115, 182], by: 5, tap: 1 },
    'الطاء': { t: [[101, 198], [126, 180], [180, 172], [236, 177], [264, 262]], at: [101, 198], by: 5 }, 'الدال': { t: [[101, 198], [126, 201], [178, 211], [228, 220], [257, 270]], at: [101, 198], by: 5 }, 'التاء': { t: [[101, 198], [126, 201], [178, 211], [228, 220], [257, 270]], at: [101, 198], by: 5 },
    'الصاد': { t: [[101, 227], [126, 193], [180, 175], [236, 178], [264, 262]], lip: [0, -5, 0], at: [96, 225], by: 6, thin: 1 }, 'السين': { t: [[101, 227], [126, 202], [178, 209], [228, 219], [257, 270]], lip: [0, -5, 0], at: [96, 225], by: 6, thin: 1 }, 'الزاي': { t: [[101, 227], [126, 202], [178, 209], [228, 219], [257, 270]], lip: [0, -5, 0], at: [96, 225], by: 6, thin: 1 },
    'الظاء': { t: [[86, 226], [122, 200], [180, 175], [236, 178], [264, 262]], lip: [-1, 4, 0], at: [88, 223], by: 6 }, 'الذال': { t: [[86, 226], [122, 212], [178, 212], [228, 220], [257, 270]], lip: [-1, 4, 0], at: [88, 223], by: 6 }, 'الثاء': { t: [[86, 226], [122, 212], [178, 212], [228, 220], [257, 270]], lip: [-1, 4, 0], at: [88, 223], by: 6 },
    'الفاء': { lip: [11, -9, 0], at: [88, 223], by: 6 }, 'الباء': { lip: [0, -17, 0], at: [70, 217], by: 7 }, 'الميم': { lip: [0, -17, 0], at: [70, 217], by: 7, nose: 1 }, 'الواو المتحركة': { t: [[116, 242], [140, 224], [184, 202], [236, 190], [258, 262]], lip: [-6, -8, 1], at: [64, 220], by: 7 },
    'الغنة': { t: [[112, 226], [134, 212], [178, 208], [228, 214], [257, 270]], lip: [0, -4, 0], at: [176, 128], by: 7, nose: 2 } };
  const ROOF = [[100, 200], [117, 180], [178, 160], [240, 166]], T0 = 0.9, T1 = 2.5, T2 = 2.9, END = 4, mix = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k), ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  /* One moment of one letter: k: 0 at rest, 1 on its place. */
  const reach = (t) => (t < T1 ? ease((t - 0.35) / (T0 - 0.35)) : 1 - ease((t - T1) / (T2 - T1)));
  function pose(name, t, traits) {
    const p = P[name], k = reach(t), to = p.t || REST.t, q = traits.includes('القلقلة') && t > T1 && t < 3.6 ? Math.sin((t - T1) * 26) * 3.2 * (1 - (t - T1) / 1.1) : 0, tap = p.tap && t > T0 && t < T1 ? Math.max(0, Math.sin((t - T0) * 11)) * 5 : 0;
    const tongue = REST.t.map((r, i) => { const o = mix(r, to[i], k); if (p.by < 7 && p.by > 2 && i === [3, 3, 3, 3, 2, 0, 0][p.by]) o[1] += Math.abs(q); if (i === 0) o[1] += tap * k; return o; }), lip = mix(REST.lip, p.lip || REST.lip, k); if (p.by === 7) lip[1] += Math.abs(q); return { tongue, lip, k, velum: p.nose ? k : 0, folds: p.folds ? k : 0 };
  }
  const curve = (pts) => { let d = `M${pts[0]}`; for (let i = 0; i < pts.length - 1; i += 1) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)], f = (x) => x.toFixed(1); d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; } return d; };
  const tonguePath = (t) => curve([[138, 318], [122, 272], ...t, [264, 322], [263, 352]]) + 'L180 346Z';
  /* The way of the air for a position of the tongue; every station has a number, used by "by". */
  function way(s, nose) {
    const t = s.tongue, half = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const low = [[279, 400], [279, 357], [(t[4][0] + 300) / 2, 276]];
    if (nose) return [...low, [287, 214], [284, 176], [232, 134], [150, 126], [88, 148], [60, 176], [34, 206]];
    return [...low, half(t[3], ROOF[3]), half(t[2], ROOF[2]), half(t[0], ROOF[0]), [92, 225], [70, 219 + s.lip[1] / 2], [18, 220 + s.lip[1] / 3]];
  }
  const along = (w, u) => { u = Math.max(0, Math.min(w.length - 1.001, u)); const i = Math.floor(u); return mix(w[i], w[i + 1], u - i); };
  const V = 4.4;   // stations a second
  /* Where each drop is at the moment t: kind 0 the sound, 1 the breath. null: not there. */
  function drop(name, kind, n, t, traits) {
    const p = P[name], stop = traits.includes('الشدة'), mid = traits.includes('التوسط'), hams = traits.includes('الهمس'), from = (stop && kind ? T1 : 0) + n * (kind ? 0.1 : mid ? 0.15 : 0.1); if (kind && !hams) return null; if (kind === 0 && !p.open && from > T1) return null;
    const last = p.nose ? 9 : 8, age = t - from; if (age < 0) return null; let u = age * V; if (!p.open && !stop && !p.nose && u > p.by) u = p.by + (u - p.by) * (mid ? 0.55 : 0.8);
    if (stop && !kind) { const wait = p.by - 0.16 - (n % 9) * 0.13; if (t < T1) u = Math.min(u, wait); else { const was = Math.min((T1 - from) * V, wait); u = was + (t - T1) * V * 1.5; } } else if (stop) u = p.by + age * V; return u > last ? null : u;
  }
  const place = (d, n) => d.chapters[7].blocks.findIndex((b) => b[0] !== 't' && bare(b[1].map((x) => (x[0] === 'n' ? '' : x[1])).join('')).startsWith(bare(n))), bare = (s) => s.replace(/[\u064b-\u0652\u0670]/g, '');
  const row = (d, name) => d.chapters[8].blocks.find((b) => b[0] === 't')[1].find((r) => bare(r[0]) === bare(name)), traits = (d, name) => (row(d, name) || ['', 'الغنة']).slice(1).filter(Boolean).map((x) => (bare(x) === 'القلقة' ? 'القلقلة' : bare(x) === 'التفسي' ? 'التفشي' : bare(x)));
  /* The definition of a quality in the lesson: the paragraph after its title. */
  const meaning = (d, x) => { const b = d.chapters[8].blocks, s = (k) => bare((k[0] === 't' ? [] : k[1]).map((y) => (y[0] === 'n' ? '' : y[1])).join('')), i = b.findIndex((k) => new RegExp('^(\\d+\\. |أما |وأما )' + x + '(:|،| )').test(s(k)) && (s(k).includes('لغة') || s(k).includes('معاني'))); return i >= 0 ? [i, i + 1] : null; };

  const HEAD = 'M330 0C345 60 352 150 342 240C336 300 338 360 344 420L214 420C212 392 200 366 178 350C150 344 112 338 92 318C80 304 78 288 76 274C70 268 66 262 62 252L62 190C58 186 56 182 58 176C48 174 32 170 30 160C32 146 54 118 60 92C52 62 62 24 82 0Z', AIR = 'M64 206L84 206L84 198L100 200L108 188L117 180L140 167L178 160L214 160L240 166L300 176L300 300L296 420L262 420L264 350L180 338L132 300L112 272L100 250L84 236L64 238Z', NOSE = 'M50 182C62 150 88 128 130 116C186 102 256 112 300 158L300 206L270 190C262 166 246 152 226 148L150 148C118 150 92 164 76 180Z';
  const svg = () => `<svg viewBox="0 0 360 420" role="img" aria-hidden="true"><defs><clipPath id="mo-c"><path d="${AIR}"/></clipPath></defs><path d="${HEAD}" fill="#e6c3a3"/><path d="${NOSE}" fill="#fff6ec" stroke="none"/><path d="${AIR}" fill="#fff6ec" stroke="none"/>
<path d="M84 196L102 201L117 181L140 168L178 161L240 167L240 150L150 148C112 152 92 168 78 182Z" fill="#d88d80"/><path class="mo-v" fill="none" stroke="#c9766c" stroke-width="11" stroke-linecap="round"/>
<g clip-path="url(#mo-c)"><path class="mo-t" fill="#d2564f" stroke="#a83a37" stroke-width="2"/></g><path d="M85 196L99 199C99 210 95 220 89 224C85 216 84 206 85 196Z" fill="#fff" stroke="#b9a78f"/><g class="mo-j"><path d="M86 234C92 232 97 236 99 250L102 268L86 268Z" fill="#fff" stroke="#b9a78f"/></g>
<path class="mo-u" d="M84 190C66 188 56 196 58 205C60 214 72 214 84 208Z" fill="#c9665f"/><path class="mo-l" d="M84 234C72 228 60 230 58 239C58 250 70 256 84 254Z" fill="#c9665f"/><path class="mo-f1" stroke="#a83a37" stroke-width="5" stroke-linecap="round"/><path class="mo-f2" stroke="#a83a37" stroke-width="5" stroke-linecap="round"/><circle class="mo-a" fill="#f2b632"/><g class="mo-d"></g>
<g class="mo-x" font-size="13" fill="#3b2a1c" text-anchor="middle"><text x="250" y="92">الخيشوم</text><path d="M250 97V132" stroke="#3b2a1c" stroke-dasharray="3 3"/><text x="192" y="290" fill="#fff">اللسان</text><text x="322" y="300">الحلق</text><text x="160" y="92">الحنك الأعلى</text><path d="M160 97V154" stroke="#3b2a1c" stroke-dasharray="3 3"/><text x="28" y="268">الشفتان</text></g></svg>`;
  /* Seen from above: only for the two letters of the edges of the tongue. */
  const above = (left) => `<svg viewBox="0 0 200 210" aria-hidden="true"><path d="M20 200C14 90 48 14 100 14C152 14 186 90 180 200Z" fill="#d88d80"/><path d="M34 200C30 100 58 32 100 32C142 32 170 100 166 200" fill="none" stroke="#fff" stroke-width="13" stroke-dasharray="17 3"/><path d="M52 204C46 120 68 ${left ? 58 : 42} 100 ${left ? 58 : 42}C132 ${left ? 58 : 42} 154 120 148 204Z" fill="#d2564f" stroke="#a83a37" stroke-width="2"/>${left ? '<path d="M50 196C46 150 50 110 64 84M150 196C154 150 150 110 136 84" fill="none" stroke="#f2b632" stroke-width="10" stroke-linecap="round"/>' : '<path d="M58 92C68 62 82 46 100 44C118 46 132 62 142 92" fill="none" stroke="#f2b632" stroke-width="10" stroke-linecap="round"/>'}<g fill="#1763d8" class="mo-s"></g></svg>`;

  /* a: {t, el, btn}; note: the words of the book for this place; chips: qualities. */
  function view(a, d, name) {
    const { t, el, btn } = a, p = P[name], tr = traits(d, name), box = el('div', 'mo'), pic = el('div', 'mo-pic'), say = el('p', 'mo-say'); pic.innerHTML = svg(); const $ = (s) => pic.querySelector(s), NS = 'http://www.w3.org/2000/svg', dots = [0, 1].flatMap((kind) => Array.from({ length: kind ? 30 : 26 }, (_, n) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', kind ? 2.6 : 3.4); c.setAttribute('fill', kind ? '#2f7fe6' : '#6a35c9'); $('.mo-d').append(c); return { c, kind, n }; }));
    let side = null; if (p.side) { const s = el('figure', 'mo-above'); s.innerHTML = above(p.side === 1); s.append(el('figcaption', 'small', t('moAbove'))); pic.append(s); side = s.querySelector('.mo-s'); for (let i = 0; i < 12; i += 1) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 3.4); c.setAttribute('fill', '#6a35c9'); c.setAttribute('stroke', '#fff'); side.append(c); } }
    const bar = el('input'); bar.type = 'range'; bar.min = 0; bar.max = END; bar.step = 0.01; bar.setAttribute('aria-label', t('moMove')); let now = 0, on = !matchMedia('(prefers-reduced-motion: reduce)').matches, last = 0, slow = true;
    const stop = tr.includes('الشدة'), phase = () => (now < 0.5 ? t('moRest') : now < T0 ? t('moGo') : now < T1 ? (p.open ? t('moOpen') : p.nose ? t('moNose') : stop ? t('moStop') : t('moRun')) : t(tr.includes('القلقلة') ? 'moShake' : stop && tr.includes('الهمس') ? 'moBreath' : 'moBack'));
    function draw() {
      const s = pose(name, now, tr), w = way(s), nw = p.nose ? way(s, true) : null; $('.mo-t').setAttribute('d', tonguePath(s.tongue)); const v = s.velum, a1 = mix([262, 160], [262, 178], v), a2 = mix([296, 180], [272, 212], v); $('.mo-v').setAttribute('d', `M240 158Q${a1} ${a2}`);
      $('.mo-l').setAttribute('transform', `translate(${s.lip[0].toFixed(1)} ${s.lip[1].toFixed(1)})`); $('.mo-u').setAttribute('transform', `translate(${(-4 * s.lip[2]).toFixed(1)} 0)`); $('.mo-j').setAttribute('transform', `translate(0 ${(Math.max(-5, Math.min(6, s.lip[1] / 2))).toFixed(1)})`);
      const g = 9 * (1 - s.folds); $('.mo-f1').setAttribute('d', `M264 357H${(279 - g).toFixed(1)}`); $('.mo-f2').setAttribute('d', `M${(279 + g).toFixed(1)} 357H297`);
      const c = $('.mo-a'); if (p.at) { c.setAttribute('cx', p.at[0]); c.setAttribute('cy', p.at[1]); c.setAttribute('r', now > T0 - 0.1 && now < T1 ? 11 + Math.sin(now * 7) * 1.5 : 0); c.setAttribute('opacity', 0.55); }
      dots.forEach((o) => { const u = drop(name, o.kind, o.n, now, tr); if (u === null) { o.c.setAttribute('opacity', 0); return; } const z = along(nw || w, u), wide = p.spread && u > 4 ? 14 : p.open ? 9 : p.by && Math.abs(u - p.by) < 0.6 ? (p.thin ? 1.5 : 2.5) : 6, j = ((o.n * 37 + o.kind * 17) % 11) / 5 - 1, upright = u < 2.6; o.c.setAttribute('cx', (z[0] + (upright ? j * wide : 0)).toFixed(1)); o.c.setAttribute('cy', (z[1] + (upright ? 0 : j * wide)).toFixed(1)); o.c.setAttribute('opacity', p.side && u > p.by - 0.5 && u < 6.2 ? 0.25 : 0.95); });
      if (side) [...side.children].forEach((e, i) => { const k = (now - 0.7) * (p.side === 1 ? 0.55 : 0.9) - Math.floor(i / 2) * 0.09, r = i % 2; if (k < 0 || k > 1 || now > T2) { e.setAttribute('opacity', 0); return; } const y = p.side === 1 ? 196 - 112 * k : 196 - 130 * k, x = p.side === 1 ? 47 + Math.max(0, (110 - y) * 0.6) : 46 + Math.max(0, (112 - y) * 0.42); e.setAttribute('opacity', 1); e.setAttribute('cx', r ? 200 - x : x); e.setAttribute('cy', y); });
      say.textContent = phase(); bar.value = now;
    }
    const play = btn('', () => { on = !on; last = 0; mark(); if (on) requestAnimationFrame(tick); }, 'btn-main'), pace = btn('', () => { slow = !slow; mark(); }), mark = () => { play.textContent = t(on ? 'moPause' : 'moPlay'); pace.textContent = t(slow ? 'moFast' : 'moSlow'); };
    const tick = (x) => { if (!on || !box.isConnected && last) return; if (last) now = (now + Math.min(0.1, (x - last) / 1000) * (slow ? 0.55 : 1)) % END; last = x; draw(); requestAnimationFrame(tick); };
    bar.oninput = () => { on = false; now = +bar.value; mark(); draw(); }; mark(); draw(); if (on) requestAnimationFrame(tick); const row2 = el('div', 'row'); row2.append(play, pace);
    const key = el('p', 'mo-key small'); [['#6a35c9', 'moSound'], ['#2f7fe6', 'moAir'], ['#f2b632', 'moPlace']].forEach(([c, k]) => { const s = el('span'), i = el('i'); i.style.background = c; s.append(i, t(k)); key.append(s); }); box.append(pic, say, bar, row2, key); box.seek = (x) => { bar.value = x; bar.oninput(); }; return box;
  }
  const api = { PLACES, P, REST, ROOF, T0, T1, END, pose, way, drop, place, row, traits, meaning, view }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_MOUTH = api;
})(typeof window !== 'undefined' ? window : globalThis);
