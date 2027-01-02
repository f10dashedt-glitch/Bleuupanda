/* BleuPanda Qn · handwriting: paper, pens, palm rejection, the sound of the pen. Points are kept in page widths, so the ink stays on
   the same word on every screen. Strokes come from perfect-freehand (MIT). */
(function (root) {
  'use strict';
  const COLORS = ['#1b2a4a', '#1763d8', '#b3261e', '#1f7a4d', '#8a5a00'], LIGHT = ['#f4c542', '#7cc6fe', '#8ddf9a', '#f7a8b8'];
  const SIZE = { pen: [0.0035, 0.0055, 0.009], mark: [0.03, 0.042, 0.06], line: [0.003, 0.0045, 0.007] };

  /* ───── The sound: soft noise whose strength and tone follow the movement. Silent as soon as the pen stops. ───── */
  function sound(get) {
    let ac = null, gain, tone, body, last = 0, stop = 0, lx = 0, ly = 0;
    function start() {
      const AC = root.AudioContext || root.webkitAudioContext; if (!AC) return false;
      ac = new AC(); const n = ac.sampleRate * 7, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let low = 0, grain = 1, left = 0;
      for (let i = 0; i < n; i += 1) { if (left-- <= 0) { left = 200 + Math.random() * 2600; grain = 0.45 + Math.random() * 0.55; } low = low * 0.72 + (Math.random() * 2 - 1) * 0.28; d[i] = low * grain; }   // uneven fibres of the paper, no short loop
      const src = ac.createBufferSource(); src.buffer = b; src.loop = true; tone = ac.createBiquadFilter(); tone.type = 'bandpass'; tone.Q.value = 0.7; body = ac.createBiquadFilter(); body.type = 'highpass'; body.frequency.value = 700;
      gain = ac.createGain(); gain.gain.value = 0; src.connect(tone).connect(body).connect(gain).connect(ac.destination); src.start(); return true;
    }
    const api = {
      down(x, y) { const o = get(); if (!o.on || !o.volume) return; if (!ac && !start()) return; if (ac.state === 'suspended') ac.resume(); last = performance.now(); lx = x; ly = y; },
      move(x, y, press, kind) {
        const o = get(); if (!ac || !o.on) return; const now = performance.now(), dt = Math.max(4, now - last), v = Math.hypot(x - lx, y - ly) / dt; last = now; lx = x; ly = y;
        const t = ac.currentTime, soft = kind === 'mark' ? 0.55 : 1, g = Math.min(1, v / 1.6) * (0.35 + 0.65 * (press || 0.5)) * soft * o.volume * 0.5;
        gain.gain.setTargetAtTime(g, t, 0.018); tone.frequency.setTargetAtTime((kind === 'mark' ? 1500 : 2300) + Math.min(1, v / 2.5) * 2200, t, 0.03);
        clearTimeout(stop); stop = setTimeout(api.up, 70);
      },
      up() { clearTimeout(stop); if (ac) gain.gain.setTargetAtTime(0, ac.currentTime, 0.025); },
      level: () => (ac ? gain.gain.value : 0)
    };
    return api;
  }

  const path = (pts) => { const p = new Path2D(); if (!pts.length) return p; p.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i += 1) { const a = pts[i], b = pts[(i + 1) % pts.length]; p.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } p.closePath(); return p; };
  /* One stroke: {t: pen|mark|line, c: colour, w: width, s: simulated pressure, p: [x, y, pressure, …]} */
  function paint(ctx, k, W, done) {
    const P = []; for (let i = 0; i < k.p.length; i += 3) P.push([k.p[i] * W, k.p[i + 1] * W, k.p[i + 2]]);
    ctx.save(); ctx.fillStyle = ctx.strokeStyle = k.c;
    if (k.t === 'line') { const a = P[0], b = P[P.length - 1]; ctx.lineWidth = k.w * W; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } else {
      if (k.t === 'mark') ctx.globalAlpha = 0.34;
      ctx.fill(path(root.getStroke(P, k.t === 'mark' ? { size: k.w * W, thinning: 0, smoothing: 0.6, streamline: 0.5, last: done } : { size: k.w * W * 1.5, thinning: 0.55, smoothing: 0.5, streamline: 0.35, simulatePressure: !!k.s, last: done })));
    } ctx.restore();
  }
  const near = (k, x, y, r) => { const q = k.p, R = r + k.w / 2; for (let i = 0; i < q.length; i += 3) { const ax = q[i], ay = q[i + 1], j = Math.min(i + 3, q.length - 3), bx = q[j], by = q[j + 1], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0; if (Math.hypot(x - ax - t * dx, y - ay - t * dy) < R) return true; } return false; };
  const round = (n) => Math.round(n * 1e4) / 1e4;

  /* A sheet of ink over an element. o: {strokes, tool(): {t, c, size}, finger(): may a finger write, sound, save(strokes), pen(): a stylus was seen} */
  function sheet(el, o) {
    const base = document.createElement('canvas'), live = document.createElement('canvas'); base.className = 'ink'; live.className = 'ink ink-live'; el.append(base, live);
    const B = base.getContext('2d'), V = live.getContext('2d', { desynchronized: true }); let W = 1, H = 1, D = 1, cur = null, id = null, rub = null, frame = 0, penAt = -1e9; const undo = [], redo = []; let S = o.strokes;
    /* What part of the paper this sheet shows: all of it, or the small area of the magnified window. k: pixels for one width of paper. */
    const view = () => (o.view ? o.view(W) : { x: 0, y: 0, k: W }), look = (c) => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height); const v = view(); c.setTransform(D, 0, 0, D, -v.x * v.k * D, -v.y * v.k * D); return v.k; };
    const draw = () => { const u = look(B); S.forEach((k) => k.t === 'mark' && paint(B, k, u, true)); S.forEach((k) => k.t !== 'mark' && paint(B, k, u, true)); };
    const size = () => { const r = el.getBoundingClientRect(); W = el.offsetWidth || r.width; H = el.offsetHeight || r.height; D = Math.min(3, root.devicePixelRatio || 1); [base, live].forEach((c) => { c.width = Math.round(W * D); c.height = Math.round(H * D); }); draw(); };
    const at = (e) => { const r = live.getBoundingClientRect(); const v = view(), m = W / r.width / v.k; return [(e.clientX - r.left) * m + v.x, (e.clientY - r.top) * m + v.y]; };
    const change = (next) => { undo.push(S); if (undo.length > 100) undo.shift(); redo.length = 0; S = next; draw(); o.save(S); };
    const show = () => { frame = 0; const u = look(V); if (cur) paint(V, cur, u, false); };
    /* A palm or a finger must not write while a stylus is used. */
    const allowed = (e) => e.pointerType === 'pen' || (e.pointerType === 'mouse' ? e.button === 0 : o.finger() && performance.now() - penAt > 800 && !(Math.max(e.width, e.height) > 60));   // a contact that large is a palm
    const add = (e) => { const [x, y] = at(e), q = cur.p, n = q.length; if (n && Math.hypot(x - q[n - 3], y - q[n - 2]) < 0.0006) return; q.push(round(x), round(y), e.pointerType === 'pen' ? round(e.pressure || 0.5) : 0.5); };
    live.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'pen') { penAt = performance.now(); if (id !== null && cur && cur.by === 'touch') { cur = null; id = null; show(); } o.pen(); }
      const t = o.tool(); if (!t || id !== null || !allowed(e)) return; e.preventDefault(); e.stopPropagation(); id = e.pointerId; try { live.setPointerCapture(id); } catch (x) { /* a test event */ }
      const [x, y] = at(e); if (t.t === 'rub' || (e.pointerType === 'pen' && e.buttons & 32)) { rub = S; rx = x; ry = y; wipe(x, y); return; }
      cur = { t: t.t, c: t.c, w: SIZE[t.t][t.size], s: e.pointerType === 'pen' ? 0 : 1, p: [], by: e.pointerType }; add(e); if (!frame) frame = requestAnimationFrame(show); o.sound.down(e.clientX, e.clientY);
    });
    let rx = 0, ry = 0;   // a fast eraser also takes what is between two points
    const wipe = (x, y) => { const m = Math.max(1, Math.ceil(Math.hypot(x - rx, y - ry) / 0.012)), pts = Array.from({ length: m }, (_, i) => [rx + (x - rx) * (i + 1) / m, ry + (y - ry) * (i + 1) / m]); rx = x; ry = y; const n = S.filter((k) => !pts.some((p) => near(k, p[0], p[1], 0.012))); if (n.length !== S.length) { S = n; draw(); } };
    live.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return; e.preventDefault(); if (e.pointerType === 'pen') penAt = performance.now();
      const all = e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]; if (rub) { all.forEach((x) => wipe(...at(x))); return; }
      all.forEach(add); if (!frame) frame = requestAnimationFrame(show); o.sound.move(e.clientX, e.clientY, e.pressure, cur.t);
    });
    const end = (e, keep) => {
      if (e.pointerId !== id) return; id = null; o.sound.up(); if (e.pointerType === 'pen') penAt = performance.now();
      if (rub) { const was = rub, now = S; rub = null; if (was !== now) { S = was; change(now); } return; }
      const k = cur; cur = null; show(); if (!k || !keep || !k.p.length) return; if (k.p.length === 3) k.p.push(round(k.p[0] + 0.0008), k.p[1], k.p[2]); delete k.by;
      if (k.t === 'line') { const q = k.p, n = q.length; if (Math.abs(q[n - 2] - q[1]) < 0.035) q[n - 2] = q[1]; k.p = q.slice(0, 3).concat(q.slice(-3)); }   // nearly flat: made flat, under the word
      change(S.concat(k));
    };
    live.addEventListener('pointerup', (e) => end(e, true)); live.addEventListener('pointercancel', (e) => end(e, e.pointerType === 'pen'));
    const step = (from, to) => { if (!from.length) return; to.push(S); S = from.pop(); draw(); o.save(S); };
    size(); return { size, draw, take: change, swap: (v) => { S = v; draw(); }, busy: () => id !== null, undo: () => step(undo, redo), redo: () => step(redo, undo), can: () => [undo.length > 0, redo.length > 0], clear: () => S.length && change([]), strokes: () => S, on: (v) => { live.style.pointerEvents = v ? 'auto' : 'none'; } };
  }
  root.QN_INK = { COLORS, LIGHT, SIZE, sound, sheet, paint };
})(window);
