/* BleuPanda Qn · a sheet of paper that follows the finger. The fold is the line between the corner of the sheet and the place where the finger
   has taken it; the sheet is mirrored over that line. Only transforms change while it moves, so the text is never drawn again.
   fold(): the geometry, without a screen. sheet(): the moving leaf. */
(function (root) {
  'use strict';
  /* o: W, H, edge (x of the free edge), spine, low (the sheet is taken by its lower corner); x: how far the corner has gone, 0 to 2W; dy: the finger, up or down */
  function fold(o, x, dy) {
    const { W, H, edge, spine, low } = o, s = spine > edge ? 1 : -1, cy = low ? H : 0, k = Math.max(0.5, Math.min(2 * W, x));
    let lift = Math.sin(Math.PI * k / (2 * W)) * (0.23 * W + Math.max(-0.2 * W, Math.min(0.45 * W, low ? -dy : dy)));
    const u = W - k, reach = (c) => Math.sqrt(Math.max(0, c * c - u * u)); lift = Math.max(0, Math.min(lift, reach(W) * 0.98));   // paper does not stretch: the corner stays at most one page away from the spine
    const px = edge + s * k, py = cy + (low ? -lift : lift), dx = px - edge, d = py - cy, len = Math.hypot(dx, d);
    return { mx: (px + edge) / 2, my: (py + cy) / 2, nx: dx / len, ny: d / len, wide: len / 2, t: k / (2 * W) };
  }
  /* o.front and o.back are pages already made; o.thin: the back is the same page seen through the paper. o.left: where the sheet lies in the row. */
  function sheet(row, o) {
    const M = (...a) => new DOMMatrix(a), { W, H } = o, D = 2 * (W + H), div = (c, p) => { const e = document.createElement('div'); e.className = c; p.append(e); return e; };
    const under = div('cu-under', row), cast = div('cu-cast', under), keep = div('cu-keep', row), front = div('cu-page', keep), half = div('cu-half', row), back = div('cu-page cu-back', half);
    [under, keep].forEach((e) => { e.style.cssText = `left:${o.left}px;width:${W}px;height:${H}px`; }); [half, cast].forEach((e) => { e.style.height = D + 'px'; }); half.style.width = D + 'px'; cast.style.width = W * 0.16 + 'px'; [front, back].forEach((e) => { e.style.width = W + 'px'; e.style.height = H + 'px'; });
    front.append(o.front); back.append(o.back); if (o.thin) div('cu-paper', back); const round = div('cu-round', back); round.style.cssText = `width:${W}px;height:${D}px`;
    /* The part still lying on the book is cut by a clip, not by a turned box: its text stays sharp. */
    const place = M(1, 0, 0, 1, o.left, 0), turned = o.thin ? M(1, 0, 0, 1, 0, 0) : M(-1, 0, 0, 1, W, 0);
    function to(x, dy) {
      const f = fold(o, x, dy), { nx, ny, mx, my } = f, line = M(nx, ny, -ny, nx, mx, my).translate(0, -D / 2), inv = line.inverse(), m = 2 * (mx * nx + my * ny), mirror = M(1 - 2 * nx * nx, -2 * nx * ny, -2 * nx * ny, 1 - 2 * ny * ny, m * nx, m * ny), lies = mirror.multiply(place).multiply(turned);
      const cut = [[0, -D], [D, -D], [D, D], [0, D]].map(([a, b]) => `${(mx - o.left + a * nx - b * ny).toFixed(2)}px ${(my + a * ny + b * nx).toFixed(2)}px`).join(','); keep.style.clipPath = keep.style.webkitClipPath = `polygon(${cut})`; half.style.transform = line; back.style.transform = inv.multiply(lies);
      round.style.transform = lies.inverse().multiply(line).scale(Math.max(0.02, f.wide / W), 1); cast.style.transform = M(1, 0, 0, 1, -o.left, 0).multiply(line).translate(-W * 0.16, 0); cast.style.opacity = Math.min(1, 4 * f.t, 5 * (1 - f.t));
    }
    return { to };
  }
  /* The speed of the finger (px per ms): what it did more than about 60 ms ago is forgotten, so a finger that stops or goes back decides. */
  const speed = (v, dx, dt) => { const w = Math.exp(-dt / 40); return v * w + (dx / Math.max(1, dt)) * (1 - w); };
  const api = { fold, sheet, speed }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_CURL = api;
})(typeof window !== 'undefined' ? window : globalThis);
