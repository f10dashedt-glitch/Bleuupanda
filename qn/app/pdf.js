/* BleuPanda Qn · the notebook as a PDF: each page is a picture, so the letters of the Mushaf stay exact in every reader. No library. */
(function (root) {
  'use strict';
  function join(pics) {
    const out = []; let n = 0; const at = [], bytes = (x) => { const b = typeof x === 'string' ? Uint8Array.from(x, (c) => c.charCodeAt(0)) : x; out.push(b); n += b.length; }, obj = (i, s) => { at[i] = n; bytes(`${i} 0 obj\n${s}\nendobj\n`); };
    bytes('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, `<</Type/Pages/Count ${pics.length}/Kids[${pics.map((_, i) => 3 + i * 3 + ' 0 R').join(' ')}]>>`);
    pics.forEach((p, i) => {
      const k = 3 + i * 3, w = 420, h = Math.round(w * p.h / p.w), s = `q ${w} 0 0 ${h} 0 0 cm /I Do Q`;
      obj(k, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${h}]/Resources<</XObject<</I ${k + 2} 0 R>>>>/Contents ${k + 1} 0 R>>`); obj(k + 1, `<</Length ${s.length}>>\nstream\n${s}\nendstream`);
      at[k + 2] = n; bytes(`${k + 2} 0 obj\n<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.data.length}>>\nstream\n`); bytes(p.data); bytes('\nendstream\nendobj\n');
    });
    const x = n, c = 3 + pics.length * 3; bytes(`xref\n0 ${c}\n0000000000 65535 f \n${at.slice(1).map((a) => String(a).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${c}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(out, { type: 'application/pdf' });
  }
  const shot = (c) => new Promise((yes, no) => c.toBlob(async (b) => (b ? yes({ w: c.width, h: c.height, data: new Uint8Array(await b.arrayBuffer()) }) : no(new Error('picture'))), 'image/jpeg', 0.9));
  function wrap(c, text, max) { const out = []; text.split('\n').forEach((par) => { let l = ''; par.split(' ').forEach((w) => { const t = l ? l + ' ' + w : w; if (c.measureText(t).width > max && l) { out.push(l); l = w; } else l = t; }); out.push(l); }); return out; }
  /* pages: [{p, ink, book, notes: [[reference, text]]}] */
  async function make(q, pages, marks) {
    const W = 1100, H = Math.round(W * root.QN_PAGE.RATIO), pics = [], I = root.QN_INK, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H; await document.fonts.load(`40px "QN-${q.r}"`);
    for (const o of pages) {
      root.QN_PAGE.draw(x, q, o.p, W, marks, I.LIGHT); [0, 1].forEach((z) => o.ink.filter((k) => (k.t === 'mark') === !z).forEach((k) => I.paint(x, k, W, true))); pics.push(await shot(c));
      if (!o.book.length && !o.notes.length) continue;
      const fresh = (ink) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, W, H); x.strokeStyle = '#d9e2f2'; x.lineWidth = 2; for (let y = W * 0.13; y < H - 40; y += W * 0.065) { x.beginPath(); x.moveTo(W * 0.04, y); x.lineTo(W * 0.96, y); x.stroke(); } x.fillStyle = '#6b5a33'; x.font = `${W * 0.03}px "Noto Naskh Arabic","Segoe UI",sans-serif`; x.direction = 'rtl'; x.textAlign = 'center'; x.fillText('ملاحظاتي · صفحة ' + root.QN_PAGE.AR(o.p + 1), W / 2, W * 0.06); if (ink) o.book.forEach((k) => I.paint(x, k, W, true)); };
      if (o.book.length) { fresh(true); pics.push(await shot(c)); }
      if (o.notes.length) {
        fresh(false); let y = W * 0.12; const size = W * 0.032;
        for (const [ref, text] of o.notes) { x.font = `${size}px "Noto Naskh Arabic","Segoe UI",sans-serif`; for (const [i, l] of [ref, ...wrap(x, text, W * 0.86)].entries()) { if (y > H - W * 0.08) { pics.push(await shot(c)); fresh(false); y = W * 0.12; x.font = `${size}px "Noto Naskh Arabic","Segoe UI",sans-serif`; } x.fillStyle = i ? '#1b2a4a' : '#1763d8'; x.textAlign = 'right'; x.direction = 'rtl'; x.fillText(l, W * 0.94, y); y += W * 0.065; } y += W * 0.03; }
        pics.push(await shot(c));
      }
    }
    return join(pics);
  }
  /* Android: the share window; web: a download. */
  async function give(blob, name) {
    const C = root.Capacitor; if (C && C.isNativePlatform()) { const data = await new Promise((yes) => { const r = new FileReader(); r.onload = () => yes(r.result.split(',')[1]); r.readAsDataURL(blob); }); const f = await C.Plugins.Filesystem.writeFile({ path: name, data, directory: 'CACHE' }); await C.Plugins.Share.share({ files: [f.uri], title: name }); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  root.QN_PDF = { make, join, give };
})(window);
