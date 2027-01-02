"""Makes qn/data/muyassar.json from the official file. Run: python -I qn/tools/build-tafsir.py simplified-tafsir-data-3.0.zip
The file is "al-Tafsir al-Muyassar" 3.0 of the King Fahd Complex (https://qurancomplex.gov.sa/quran-developer-platform), which offers it to developers
for the content of their applications. Every explanation is copied as it is, without a correction, a summary or a translation.
Only the 47 quotations of the Quran inside it are written again with the characters of the Mushaf of this application (the old file writes some tanwin
with other characters, which its font would draw wrong): the words are taken from data/hafs.json, and the script stops if one is not found there.
It also finds which ayat of Hafs share words with each ayah of Warsh, because the explanation follows the count of Hafs."""
import collections, difflib, hashlib, io, json, os, re, sys, unicodedata, zipfile
sys.stdout.reconfigure(encoding='utf8')
DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
SHA = '443a6927dbbf9df0fb63792dc83b83511f7d308f3ec322c9230fbebfe3c69c86'   # published by the Complex
def stop(c, m):
    if not c: sys.exit('STOP: ' + m)
raw = open(sys.argv[1], 'rb').read(); stop(hashlib.sha256(raw).hexdigest() == SHA, 'not the file published by the Complex')
z = zipfile.ZipFile(io.BytesIO(raw)); rows = [l.rstrip('\r').split('\t') for l in z.read('hafs_tafseerMouaser_v3_data/tafseerMouaser_v03.txt').decode('utf-8-sig').split('\n')[1:] if l.strip()]
stop(len(rows) == 6236 and all(len(r) == 12 and r[11].strip() for r in rows), 'rows')

def load(r):   # [(surah, words)] for each ayah
    d = json.load(open(os.path.join(DATA, r + '.json'), encoding='utf8')); words = [w for p in d['pages'] for l in p if isinstance(l, str) for w in l.split(' ')]; out = []; cur = []
    for w in words:
        cur.append(re.sub(r'[\u00a0]*\u06dd.*', '', w))
        if '\u06dd' in w: out.append([x for x in cur if x]); cur = []
    sura = [i for i, s in enumerate(d['surahs']) for _ in range(s[2])]; stop(len(sura) == len(out), r); return list(zip(sura, out))
def bare(s):   # letters without the alefs, for comparisons only
    s = unicodedata.normalize('NFD', s); s = re.sub(r'[\u06cc\u0649\u06d2\u06d1]', '\u064a', s)
    return ''.join(c for c in s if '\u0622' <= c <= '\u064a' and c not in '\u0627\u0640')
H, W = load('hafs'), load('warsh')
n = collections.Counter()
for i, r in enumerate(rows):
    n[r[3]] += 1; stop(int(r[3]) == H[i][0] + 1 and int(r[8]) == n[r[3]], f'order at {r[3]}:{r[8]}')
    stop(bare(re.sub('[\ue000-\uffff].*$', '', r[9])) == bare(''.join(H[i][1])), f'another ayah at {r[3]}:{r[8]}')

def fold(s):   # everything except the signs of tanwin, which the two files write differently, and the shadda whose place follows them
    return re.sub('[\u064b-\u064d\u0651\u0656\u0657\u065a\u065e\u08f0-\u08f2\\s]', '', s)
seen, F = [], [[(fold(x), x) for x in w if bare(x)] for _, w in H]
def official(text, i):
    """the same words, as the Mushaf of the application writes them: first in this ayah, then in the whole Quran; every other sign must be equal"""
    want = fold(text); stop(want, f'empty quotation at {i}')
    for k in [i] + list(range(len(F))):
        w = F[k]
        for a in range(len(w)):
            if not want.startswith(w[a][0]): continue
            t = ''
            for b in range(a, len(w)):
                t += w[b][0]
                if t == want: q = ' '.join(x[1] for x in w[a:b + 1]); seen.append((i, text, q)); return q
                if len(t) >= len(want): break
    return None
out, plain = [], []
for i, r in enumerate(rows):
    def one(m):
        t = m[1].strip('\ufd60\ufd61\u200a \u202f'); q = official(t, i)
        if q is None: plain.append((i, t)); return '«' + t + '»'
        return '\ufd61' + q + '\ufd60'
    t = re.sub(r"<span class='aya'>(.*?)</span>", one, r[11]); stop(not re.search(r'[<>&]', t), f'mark left at {i}'); out.append(t.strip())
for x in [x for x in seen if x[1] != x[2]]: print('quotation', H[x[0]][0] + 1, x[1], '=>', x[2])
stop([t for _, t in plain] == ['آمين'], f'quotations not found: {plain}')   # said after Al-Fatihah, not a part of the Quran

pos = collections.defaultdict(list)
for k, (s, w) in enumerate(H): pos[s] += [(bare(x), k) for x in w]
wpos = collections.defaultdict(list)
for k, (s, w) in enumerate(W): wpos[s] += [(bare(x), k) for x in w]
span = {}
for s in range(114):
    a, b = wpos[s], pos[s]
    for m in difflib.SequenceMatcher(None, [x[0] for x in a], [x[0] for x in b], False).get_matching_blocks():
        for k in range(m.size): h = b[m.b + k][1]; x = span.setdefault(a[m.a + k][1], [h, h]); x[0], x[1] = min(x[0], h), max(x[1], h)
stop(len(span) == len(W), 'ayah of Warsh without explanation'); warsh = [span[i] for i in range(len(W))]
covered = {h for a, b in warsh for h in range(a, b + 1)}; stop(set(range(len(H))) - covered == {0}, f'ayat of Hafs never shown in Warsh: {sorted(set(range(len(H))) - covered)}')   # 0: the basmala of Al-Fatihah
stop(all(x[0] <= y[0] and x[1] <= y[0] + (x[1] == y[0]) or x[1] <= y[0] for x, y in zip(warsh, warsh[1:])), 'order')
b = json.dumps({'source': 'King Fahd Complex, al-Tafsir al-Muyassar 3.0', 'ayat': out, 'warsh': warsh}, ensure_ascii=False, separators=(',', ':')).encode('utf8')
open(os.path.join(DATA, 'muyassar.json'), 'wb').write(b)
print(len(b), 'bytes, ayat of Warsh on two or more of Hafs:', sum(a != b for a, b in warsh), 'longest', max(b - a + 1 for a, b in warsh), 'sha256', hashlib.sha256(b).hexdigest())
