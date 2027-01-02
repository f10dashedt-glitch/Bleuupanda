"""The words of the Quran explained by "al-Muyassar fi Gharib al-Quran" of the King Fahd Complex -> data/words.json

    python -I tools/build-words.py simplified-quran-vocabulary.docx

The file is offered to developers, for the content of their applications, on https://qurancomplex.gov.sa/quran-developer-platform
(SHA-256 below is the one written on that page). Explanations are copied letter by letter; only the place of each phrase in the
Mushaf is computed here. It follows Hafs. For Warsh each phrase is put on the same words, and marked when the reading is not the same."""
import sys, os, re, json, zipfile, hashlib, difflib
import xml.etree.ElementTree as E
sys.stdout.reconfigure(encoding='utf8')
SHA = '8a7af5decb94ee465b77c0eded05e018c6bf813fc544455bd0faebfcc84a8cb2'
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
raw = open(sys.argv[1], 'rb').read()
assert hashlib.sha256(raw).hexdigest() == SHA, 'not the file of the Complex'
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'

def paragraphs():
    for c in E.fromstring(zipfile.ZipFile(sys.argv[1]).read('word/document.xml'))[0]:
        t = ''.join((x.text or '') if x.tag == W + 't' else ' ' if x.tag in (W + 'tab', W + 'br') else '' for x in c.iter())
        t = re.sub(r'\s+', ' ', t).strip()
        if t: yield t

def mushaf(r):
    h = json.load(open(os.path.join(HERE, 'data', r + '.json'), encoding='utf8')); A = [[]]
    for l in (l for p in h['pages'] for l in p if isinstance(l, str)):
        for w in l.split(' '):
            if not w: continue
            A[-1].append(w)
            if '\u06dd' in w: A.append([])
    A = [a for a in A if a]; start = [sum(s[2] for s in h['surahs'][:i]) for i in range(115)]
    return A, start

def letters(w):   # only the letters, one shape of alif
    return re.sub('[^\u0621-\u063a\u0641-\u064a]', '', re.sub('[\u0622\u0623\u0625\u0671\u0870-\u0882]', '\u0627', w.split('\u06dd')[0]).replace('\u0649', '\u064a').replace('\u06d2', '\u064a').replace('\u0640', ''))

def loose(w):   # between two riwayat: without hamza and long vowels, written differently
    return re.sub('[\u0621\u0627\u0648\u064a\u0626\u0624]', '', letters(w)) or letters(w)[:1]

LET = '[\u0621-\u063a\u0641-\u064a\u0671\u0870-\u0882\u06d2]'
def sound(ws):
    """[consonant, doubled, vowel, long a, hamza?] of a phrase. Ways of writing and the constant rules of each riwaya (inclined a, lengthening,
    the vowel of a hamza moved back, the m of plurals) are levelled; what remains different is another reading."""
    out = []
    for n, w in enumerate(ws):
        w = w.split('\u06dd')[0].replace('\u06d2', '\u064a').replace('\u065c', '\u064e').replace('\u0640', '')
        for a, b in (('\u08f0', '\u064b'), ('\u08f1', '\u064c'), ('\u08f2', '\u064d'), ('\u0657', '\u064b'), ('\u065e', '\u064c'), ('\u0656', '\u064d')): w = w.replace(a, b)
        w = w.replace('\u064e\u06e2', '\u064b').replace('\u064f\u06e2', '\u064c').replace('\u0650\u06e2', '\u064d').replace('\u0644\u0650\u0644\u0647', '\u0644\u0650\u0644\u0651\u064e\u0670\u0647').replace('\u0644\u0650\u0644\u0651\u064e\u0647', '\u0644\u0650\u0644\u0651\u064e\u0670\u0647')
        w = re.sub('[\u06d6-\u06dc\u08d0-\u08ef]', '', w); w = re.sub('([\u0627\u0649])([^\u0621-\u064a]*)\u064b', '\u064b\\1', w); first = True   # the alif of tanween before or after its sign
        for m in re.finditer('(' + LET + '|[\u0654\u0655\u06e5\u06e6])([^\u0621-\u063a\u0641-\u064a\u0671\u0870-\u0882\u06d2\u0654\u0655\u06e5\u06e6]*)', w):
            c, t = m[1], m[2]; v = ''.join(x for x in '\u064b\u064c\u064d\u064e\u064f\u0650' if x in t)[:1]; sh = '\u0651' in t and not first; l = '\u0670' in t
            if c in '\u0621\u0623\u0624\u0625\u0626\u0654\u0655' : out.append(['\u0621', False, v, l, True]); first = False; continue
            if c in '\u0627\u0622\u0671\u0649' or '\u0870' <= c <= '\u0882' or (c in '\u0648\u064a' and not v and '\u0651' not in t):
                if out and (c in '\u0627\u0649\u0622' or l) and not first and out[-1][2] in ('\u064e', '') and not (c == '\u0627' and re.match(LET + '(?![^\u0621-\u063a\u0641-\u064a]*[\u064b-\u0650])', w[m.end():])): out[-1][3] = True
                elif c in '\u0648\u064a' and out and out[-1][2] == '\u064e' and not l: out.append([c, False, '', False, False])
                continue
            if c in '\u06e5\u06e6': continue
            out.append([c, sh, v, l, False]); first = False
        if out: out[-1].append('end')
    return out

def same(a, b, nx):
    f, g = sound(a), sound(b); F = [x for x in f if not x[4]]; G = [x for x in g if not x[4]]
    if [x[0] for x in F] != [x[0] for x in G]: return False
    after = {id(f[i]): f[i + 1][2] for i in range(len(f) - 1) if f[i + 1][4]}
    if f and f[-1][0] != '\u0621' and re.match('[\u0621-\u0626]', nx): after[id(f[-1])] = (sound([nx]) or [['', 0, '']])[0][2]
    for x, y in zip(F, G):
        if x[2] != y[2]:
            if not x[2] and id(x) in after and after[id(x)] == y[2]: continue           # the vowel of the hamza, moved back
            if x[0] == '\u0645' and not x[2] and y[2] == '\u064f' and 'end' in y: continue   # the m of plurals
            return False
        if x[1] != y[1] and x[0] != '\u0644': return False
        if x[3] != y[3] and after.get(id(x)) != '': return False
    return True

hafs, start = mushaf('hafs'); warsh, wstart = mushaf('warsh')
# 1. the phrases
blocks, s, left = [], -1, []
# Three phrases whose letters or ayah number in the file are not those of the Mushaf: (surah, ayah, phrase) -> (ayah, first word, words)
PLACE = {(2, 72): (72, 3, 1), (30, 49): (50, None, 2), (35, 43): (43, None, 2)}
for p in paragraphs():
    if p.startswith('سورة'): s += 1; continue
    m = re.match(r'^\((\d+(?:\s*[-،–]\s*\d+)*)\)\s*', p)
    if m: blocks.append([s, sorted(int(x) for x in re.findall(r'\d+', m[1])), p[m.end():]])
    else: blocks[-1][2] += ' ' + p
assert s == 113
out = []; count = {}
for s, nums, t in blocks:
    H = [m for m in re.finditer(r'﴿([^﴾]*)﴾\s*(:?)', t) if m[2] or re.search(r'(^|\.)\s*$', t[:m.start()])]
    assert H and H[0].start() == 0, (s + 1, nums)
    words = [(start[s] + n - 1, i, w) for n in range(nums[0], nums[-1] + 1) for i, w in enumerate(hafs[start[s] + n - 1])]
    join = ''; where = []
    for k, (_, _, w) in enumerate(words): x = letters(w); join += x; where += [k] * len(x)
    edge = {where.index(k) for k in set(where)}; at = 0
    for i, m in enumerate(H):   # one stray backslash, in 3:55, is the only character removed
        ph, why = m[1].strip(), t[m.end():H[i + 1].start() if i + 1 < len(H) else len(t)].strip().rstrip('\\'); x = letters(ph); assert x and why, (s + 1, nums, ph)
        found = [j for j in range(len(join)) if join.startswith(x, j)]
        def score(j):   # whole words first, then a word whose first letter (and, so, for) was left out, then in the order of the ayah
            end = j + len(x); whole = end == len(join) or end in edge; return (not whole, j not in edge, j < at)
        found = [j for j in found if not score(j)[0] and (j in edge or j - 1 in edge or j - 2 in edge)]
        if not found:
            if (s + 1, nums[0]) not in PLACE: left.append((s + 1, nums, ph, why)); continue
            n, f, c = PLACE[(s + 1, nums[0])]; A = hafs[start[s] + n - 1]
            if f is None: f = next(k for k in range(len(A)) if letters(A[k])[:4] == letters(ph.split(' ')[0])[:4] and letters(A[k + 1])[:4] == letters(ph.split(' ')[1])[:4])
            print('  by hand', s + 1, n, ph, '=', ' '.join(A[f:f + c])); out.append([start[s] + n - 1, f, c, ph, why]); continue
        j = min(found, key=lambda j: (score(j), j)); at = j; a, b = where[j], where[j + len(x) - 1]; count['whole' if j in edge else 'part'] = count.get('whole' if j in edge else 'part', 0) + 1
        out.append([words[a][0], words[a][1], b - a + 1, ph, why])
# 2. the same words in Warsh
def flat(A, f, t): return [(a, i, w) for a in range(f, t) for i, w in enumerate(A[a])]
place = {}
for s in range(114):
    X, Y = flat(hafs, start[s], start[s + 1]), flat(warsh, wstart[s], wstart[s + 1])
    for tag, i, j, k, l in difflib.SequenceMatcher(None, [loose(x[2]) for x in X], [loose(y[2]) for y in Y], autojunk=False).get_opcodes():
        if j - i == l - k: 
            for d in range(j - i): place[X[i + d][:2]] = (Y[k + d], tag == 'equal')
        elif j > i and l > k:
            for d in range(j - i): place[X[i + d][:2]] = (Y[min(l - 1, k + d)], False)
W2 = []; lost = []; other = 0; order = [(a, i) for a in range(len(hafs)) for i in range(len(hafs[a]))]; rank = {x: n for n, x in enumerate(order)}
wo = [(a, i) for a in range(len(warsh)) for i in range(len(warsh[a]))]; wr = {x: n for n, x in enumerate(wo)}
for a, i, n, ph, why in out:
    k = [x for x in order[rank[(a, i)]:rank[(a, i)] + n]]; g = [place.get(x) for x in k]
    if None in g: lost.append((a, ph)); W2.append(0); continue
    f, l = wr[g[0][0][:2]], wr[g[-1][0][:2]]; assert f <= l < f + n + 3, (a, ph)
    d = 0 if all(x[1] for x in g) and same([hafs[x[0]][x[1]] for x in k], [warsh[wo[y][0]][wo[y][1]] for y in range(f, l + 1)], hafs[wkn[0]][wkn[1]] if (wkn := (order[rank[k[-1]] + 1:] or [(0, 0)])[0]) else '') else 1
    other += d; W2.append([wo[f][0], wo[f][1], l - f + 1, d])
print(len(out), count, 'not placed', len(left), 'no Warsh', len(lost), 'other reading', other)
for x in left: print('  left', x)
for x in lost: print('  lost', x)
if '--show' in sys.argv:
    import random; random.seed(4); D = [(o, w) for o, w in zip(out, W2) if w and w[3]]
    for o, w in random.sample(D, 40): print(' '.join(hafs[o[0]][o[1]:o[1] + o[2]]), '|', ' '.join(warsh[w[0]][w[1]:w[1] + w[2]]))
data = {'source': {'title': 'الميسر في غريب القرآن الكريم', 'by': 'مجمع الملك فهد لطباعة المصحف الشريف', 'url': 'https://qurancomplex.gov.sa/quran-developer-platform', 'sha256': SHA, 'riwaya': 'hafs'}, 'words': out, 'warsh': W2}
b = (json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n').encode('utf8'); open(os.path.join(HERE, 'data', 'words.json'), 'wb').write(b); print(len(b), hashlib.sha256(b).hexdigest())
