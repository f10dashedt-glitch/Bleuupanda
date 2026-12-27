/* node app/verify-notes.js · Sticky Notes: format, backup file, import, reminder, and the wall between notes and synchronization. */
const fs = require('fs'), path = require('path'), S = require('./notes-store.js'), read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
let n = 0; const bad = []; const ok = (c, m) => { n += 1; if (!c) bad.push(m); }; const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)} instead of ${JSON.stringify(b)}`);
const raw = (over) => Object.assign({ id: S.uuid(), v: 1, at: 1e12, mod: 1e12, color: 'pink', text: 'Attention au signe', strokes: [{ c: 1, s: 3, p: [100, 200, 50, 130, 240, 80] }], w: 330, h: 210, x: 10, y: -20, aw: 500, open: true, ctx: { course: 'suites', kind: 'question', item: 'c1-u1', part: 'mistake', concept: 'c1', quote: 'Calcule $u_1$' } }, over);
const no = (t) => { try { S.unpack(t); return 'accepted'; } catch (e) { return e.message; } };
const a = S.clean(raw()), b = S.clean(raw({ color: 'blue', ctx: Object.assign({}, raw().ctx, { kind: 'concept', item: 'c1', part: 'sci.f-1a2b' }) })), file = S.pack([a, b], { pink: 'Mes pièges' }, 2e12), back = S.unpack(file);
ok(new Set(Array.from({ length: 500 }, S.uuid)).size === 500, 'unique ids'); eq(S.clean(a), a, 'cleaning a good note changes nothing');
const inOrder = (l) => l.slice().sort((x, y) => (x.id < y.id ? -1 : 1)); eq(inOrder(back.notes), inOrder([a, b]), 'strokes, text, colour, place, size, dates and links are kept'); eq(back.labels.pink, 'Mes pièges', 'names of the categories kept'); eq(+new Date(back.at), 2e12, 'date of the file kept');
const o = JSON.parse(file); eq([o.format, typeof o.version], ['bleupanda-notes', 'number'], 'format and version written');
/* Bad files */
eq(no('{bad'), 'json', 'not JSON'); eq(no(file.slice(0, -9)), 'json', 'cut file'); eq(no('{"v":1}'), 'format', 'another file'); eq(no(JSON.stringify(Object.assign({}, o, { version: 99 }))), 'newer', 'version of the future');
[[(x) => { x.notes[1].strokes[0].p.pop(); }, 'stroke'], [(x) => { x.notes[0].id = 'x'; }, 'id'], [(x) => { x.notes[0].ctx.item = '../../evil'; }, 'link'], [(x) => { x.notes[0].strokes[0].p[0] = 'a'; }, 'number'], [(x) => { x.notes = {}; }, 'list']].forEach(([f, m]) => { const x = JSON.parse(file); f(x); eq(no(JSON.stringify(x)), 'damaged', `damaged file refused whole (${m})`); });
/* Merge */
const newer = Object.assign({}, a, { mod: a.mod + 5, text: 'plus récent' }); let m = S.merge([a, b], back.notes); eq([m.add.length, m.update.length, m.same, m.kept], [0, 0, 2, 0], 'same file twice: no copy');
m = S.merge([newer], back.notes); eq([m.add.length, m.update.length, m.kept], [1, 0, 1], 'a newer note here is never replaced'); m = S.merge([a, b], [newer]); eq([m.add.length, m.update.length], [0, 1], 'a newer note of the file is taken'); m = S.merge([], back.notes); eq(m.add.length, 2, 'new tablet: everything arrives');
/* Reminder */
const D = 864e5, old = Object.assign({}, a, { at: 1e12, mod: 1e12 }); ok(!S.reminder([], {}, 1e12 + 90 * D), 'no note, no reminder'); ok(!S.reminder([old], { remind: 0 }, 1e12 + 90 * D), 'reminder can be switched off'); ok(S.reminder([old], { remind: 14 }, 1e12 + 15 * D) && !S.reminder([old], { remind: 14 }, 1e12 + 13 * D), '14 days'); ok(!S.reminder([old], { remind: 14, exported: 1e12 + 1 }, 1e12 + 60 * D), 'nothing new since the export'); ok(!S.reminder([old], { remind: 14, asked: 1e12 + 15 * D }, 1e12 + 16 * D), 'asked yesterday: quiet');
/* The wall: synchronization does not know the notes, and the notes do not know the internet. */
const code = (f) => read(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
['progress.js', 'sync.js', 'cloud.js', 'cloud-config.js', 'account.js'].forEach((f) => ok(!/bleupanda-notes|BP_NOTES|notes-store/.test(code(f)), `${f} does not open the notes`));
['notes-store.js', 'notes.js', 'notes-page.js'].forEach((f) => ok(!/\bfetch\b|XMLHttpRequest|sendBeacon|WebSocket|https?:\/\/(?!www\.w3\.org)|BP_CLOUD|BP_ACCOUNT|BP_SYNC/.test(code(f)), `${f} sends nothing`)); ok(!/localStorage/.test(code('notes-store.js')), 'notes are not in localStorage');
/* Every engine gives stable places to stick a note */
[['suites/app.js', ['concept', 'question', 'recall']], ['learn/paper-session.js', ['concept', 'question', 'recall']], ['learn/notebook.js', ['notebook']], ['learn/paper-exam.js', ['exam']], ['english/js/app.js', ['concept', 'exercise', 'exam']], ['app/app.js', ['question', 'sheet']]].forEach(([f, k]) => { const s = read('../' + f); k.forEach((x) => { ok(s.includes(x + '/${') || s.includes('${kind}/${id}'), `${f}: place for ${x}`); ok(S.KINDS.includes(x), `kind ${x}`); }); });
if (bad.length) { console.error(bad.join('\n')); process.exit(1); } console.log(`Sticky Notes OK (${n} checks).`);
