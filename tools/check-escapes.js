/* In an ordinary string '\varphi' silently becomes a broken formula: it must be '\\varphi', or R`\varphi`.
   Reads the content files of the science lessons and reports each lonely backslash. node tools/check-escapes.js */
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), bad = []; let files = 0, strings = 0;
function scan(s, name) {
  const stack = []; let i = 0;                                        // stack: templates whose ${ } we are inside
  const text = (q, raw) => {
    strings += 1;
    for (; i < s.length; i += 1) {
      if (s[i] === '\\') { if (!raw && !/[\\'"`$nu\r\n]/.test(s[i + 1]) || !raw && s[i + 1] === 'n' && /^n(eq?|u|abla|ot|ot?in|mid|i)\b/.test(s.slice(i + 1, i + 8)) || !raw && s[i + 1] === 'u' && !/^[0-9a-fA-F{]/.test(s[i + 2])) bad.push(`${name}:${s.slice(0, i).split('\n').length} ${s.slice(Math.max(0, i - 20), i + 16)}`); i += 1; }
      else if (s[i] === q) { i += 1; return; } else if (q === '`' && s[i] === '$' && s[i + 1] === '{') { i += 2; stack.push({ raw, depth: 0 }); return; }
    }
    bad.push(`${name}: a string never ends`);
  };
  while (i < s.length) {
    const c = s[i];
    if (c === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i += 1; } else if (c === '/' && s[i + 1] === '*') i = s.indexOf('*/', i) + 2;
    else if (c === '/' && /[(,=:[!&|?{};]\s*$|=>\s*$/.test(s.slice(Math.max(0, i - 6), i))) { let set = false; for (i += 1; i < s.length && (set || s[i] !== '/'); i += 1) { if (s[i] === '\\') i += 1; else if (s[i] === '[') set = true; else if (s[i] === ']') set = false; } i += 1; }
    else if (c === "'" || c === '"') { i += 1; text(c, false); } else if (c === '`') { const raw = /(\bR|String\.raw)$/.test(s.slice(Math.max(0, i - 10), i)); i += 1; text('`', raw); }
    else { const t = stack[stack.length - 1]; if (t && c === '{') t.depth += 1; if (t && c === '}') { if (t.depth) t.depth -= 1; else { stack.pop(); i += 1; text('`', t.raw); continue; } } i += 1; }
  }
}
if (require.main === module) {
  fs.readdirSync(root).filter((d) => d !== 'english' && fs.existsSync(path.join(root, d, 'content'))).forEach((d) => fs.readdirSync(path.join(root, d, 'content')).filter((f) => f.endsWith('.js')).forEach((f) => { files += 1; scan(fs.readFileSync(path.join(root, d, 'content', f), 'utf8'), `${d}/content/${f}`); }));
  if (bad.length) { console.error(bad.length + ' lonely backslashes\n' + bad.slice(0, 20).join('\n')); process.exit(1); }
  console.log(`Backslashes OK (${files} files, ${strings} strings)`);
}
