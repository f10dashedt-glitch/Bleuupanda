"""The lessons of tajweed: "al-Tajweed al-Muyassar" of the King Fahd Complex (4th edition, 1442) -> data/tajweed.json

    python -I tools/build-tajweed.py simplified-tajweed.docx

The file is offered to developers, for the content of their applications, on https://qurancomplex.gov.sa/quran-developer-platform
(SHA-256 below is the one written on that page). The text is copied as it is, from the definition of tajweed to the last chapter; the
forewords, the chapter of hadiths on the merit of the Quran, the bibliography and the index are left out. Only two things are made here:
the honorific signs of the private font are written in words, and each reference [surah: ayah] is tied to the words of the Hafs Mushaf,
when the letters of the quotation are found there. Nothing is tied by guess: what is not found stays plain text."""
import sys, os, re, json, zipfile, hashlib
import xml.etree.ElementTree as E
sys.stdout.reconfigure(encoding='utf8')
SHA = 'f61272c718568295264d41130bde128a53adad2a189ae1c1fcb9a5f76e7fe63f'
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
assert hashlib.sha256(open(sys.argv[1], 'rb').read()).hexdigest() == SHA, 'not the file of the Complex'
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
Z = zipfile.ZipFile(sys.argv[1]); xml = lambda n: E.fromstring(Z.read('word/' + n + '.xml'))
NAME = {x.get(W + 'styleId'): x.find(W + 'name').get(W + 'val')[:2] for x in xml('styles').iter(W + 'style')}
# Signs of "KFGQPC Arabic Symbols 01", read from their sentences. f043 (once, after the name of Allah) is not certain: it is left out.
SIGN = {0xf048: '\ufdfa', 0xf056: 'رحمه الله', 0xf049: 'رضي الله عنه', 0xf04d: 'رضي الله عنهم', 0xf04c: 'رضي الله عنهما', 0xf04a: 'رضي الله عنها', 0xf053: 'عليه السلام', 0xf043: ''}

H = json.load(open(os.path.join(HERE, 'data', 'hafs.json'), encoding='utf8')); A = [[]]
for l in (l for p in H['pages'] for l in p if isinstance(l, str)):
    for w in l.split(' '):
        if not w: continue
        A[-1].append(w)
        if '\u06dd' in w: A.append([])
A = [a for a in A if a]; START = [sum(s[2] for s in H['surahs'][:i]) for i in range(115)]; assert len(A) == 6236
def letters(w): return re.sub('[^\u0621-\u063a\u0641-\u064a]', '', re.sub('[\u0622\u0623\u0625\u0671\u0870-\u0882]', '\u0627', w).replace('\u0649', '\u064a').replace('\u06d2', '\u064a').replace('\u0640', ''))
S = {letters(s[0]): i for i, s in enumerate(H['surahs'])}; S.update({letters(k): S[letters(v)] for k, v in {'المؤمن': 'غافر', 'المؤمنين': 'المؤمنون', 'الدهر': 'الإنسان', 'حم السجدة': 'فصلت', 'تبارك': 'الملك', 'اللهب': 'المسد', 'التطفيف': 'المطففين'}.items() if letters(v) in S})

def find(quote, a):   # the words of ayah a (and the next) that hold the quotation: [ayah, first word, number]
    x = letters(quote)
    if not x: return None
    ws = [(a, i, letters(w)) for i, w in enumerate(A[a])]
    if a + 1 < len(A) and a + 1 not in START: ws += [(a + 1, i, letters(w)) for i, w in enumerate(A[a + 1])]
    s = ''.join(w for _, _, w in ws); best = None; k = s.find(x)
    while k >= 0:
        n = 0; hit = []
        for j, (_, _, w) in enumerate(ws):
            if w and n < k + len(x) and n + len(w) > k: hit.append(j)
            n += len(w)
        whole = k == sum(len(w) for _, _, w in ws[:hit[0]]); r = [ws[hit[0]][0], ws[hit[0]][1], hit[-1] - hit[0] + 1]
        if r[0] == a and (best is None or whole): best = r
        if whole and r[0] == a: break
        k = s.find(x, k + 1)
    return best

def segments(p, notes):
    out = []
    for r in p.iter(W + 'r'):
        q = r.find(W + 'rPr/' + W + 'rStyle'); k = NAME.get(q.get(W + 'val'), '') if q is not None else ''
        for x in r:
            if x.tag == W + 'footnoteReference': notes.append(x.get(W + 'id')); out.append(['n', len(notes)]); continue
            t = x.text or '' if x.tag == W + 't' else ' ' if x.tag in (W + 'tab', W + 'br') else ''
            t = ''.join(SIGN[ord(c)] if 0xe000 <= ord(c) <= 0xf8ff else c for c in t).replace('\u2005', ' ').replace('\ufeeb', 'ه')
            if not t: continue
            kind = 'q' if k in ('02', '03') else 'r' if k == '05' else 'b' if k in ('09', '10', '11') else ''
            if k == '01' and t.strip() in ('﴿', '﴾'): kind = 'm'
            if out and out[-1][0] == kind and kind not in 'n' + 'm' or out and kind == '' == out[-1][0]: out[-1][1] += t
            else: out.append([kind, t])
    for s in out:
        if s[0] != 'n': s[1] = re.sub(r'\s+', ' ', s[1])
    for a, b in zip(out, out[1:]):
        if a[0] != 'n' != b[0] and a[1].endswith(' ') and b[1].startswith(' '): b[1] = b[1][1:]
    if out and out[0][0] != 'n': out[0][1] = re.sub(r'^([0-9]+\.)(?=\S)', r'\1 ', out[0][1].lstrip())
    if out and out[-1][0] != 'n': out[-1][1] = out[-1][1].rstrip()
    return [s for s in out if s[1] != '']

count = {'refs': 0, 'tied': 0}; missed = []; last = None
def tie(seg):
    """['r', text, [[ayah, first, n] ...]]"""
    global last
    for i, s in enumerate(seg):
        if s[0] != 'r': continue
        if not re.fullmatch(r'\s*\[(?:[^\d\]:]+:)?[\s\d،,-]+(?:[^\d\]:]+:[\s\d،,-]+)*\]\s*', s[1]) or not re.search(r'\d', s[1]): continue
        groups = re.findall(r'(?:([\u0621-\u0652 ]+?)\s*:)?\s*(\d+(?:\s*[،,-]\s*\d+)*)', s[1].strip().strip('[]')); m = (None, groups[0][0], None)   # a reference may name several surahs
        count['refs'] += 1; su = S.get(letters(m[1])) if m[1] else None
        if su is None and not m[1]:
            before = ''.join(x[1] for x in seg[:i] if x[0] in ('', 'b'))
            near = re.findall(r'[\u0621-\u0652]+', before)[-3:]; near += [' '.join(near[-2:])]
            for n in range(len(near), 0, -1):
                for f in (near[n - 1], near[n - 1][1:]):
                    if su is None and letters(f) in S: su = S[letters(f)]
        if su is None: missed.append((s[1], 'surah?')); continue
        places = []; nums = []
        for g, z in groups:
            k = S.get(letters(g)) if g else su; assert k is not None, s[1]
            nums += [(k, int(x)) for x in re.findall(r'\d+', z)]
        quotes = [x[1] for x in reversed(seg[:i]) if x[0] == 'q'][:4] + [x[1] for x in seg[i:] if x[0] == 'q'][:2]
        for su, n in nums:
            if not 1 <= n <= H['surahs'][su][2]: missed.append((s[1], 'number')); continue
            r = next((r for r in (find(x, START[su] + n - 1) for x in quotes) if r), None)
            if r and not any(r[0] == p[0] for p in places): places.append(r)
            elif not r and not any(p[0] == START[su] + n - 2 for p in places): missed.append((s[1], (quotes or [''])[0][:40]))
        if places: s.append(places); count['tied'] += 1
    return seg

chapters = []; on = False; cur = None
for c in xml('document')[0]:
    if c.tag == W + 'tbl':
        rows = [[''.join(x.text or '' for x in d.iter(W + 't')).strip() for d in r.findall(W + 'tc')] for r in c.iter(W + 'tr')]
        if cur: cur['blocks'].append(['t', [r[1:] for r in rows if r[0].strip().isdigit()]])
        continue
    if c.tag != W + 'p': continue
    st = c.find(W + 'pPr/' + W + 'pStyle'); k = NAME.get(st.get(W + 'val'), '') if st is not None else ''; text = ''.join(x.text or '' for x in c.iter(W + 't')).strip()
    if not text: continue
    if k == '14':
        if text == 'تعريف التجويد': on = True
        if 'قائمة بأهم' in text: on = False
        if on: cur = {'title': re.sub(r'\s+', ' ', text), 'blocks': [], 'notes': []}; chapters.append(cur)
        else: cur = None
        continue
    if not cur: continue
    seg = tie(segments(c, cur['notes'])); kind = {'15': 'h1', '16': 'h2', '17': 'h3', '23': 'l1', '24': 'l2', '26': 'v', '27': 'w', '20': 'h3'}.get(k, 'p')
    if kind == 'w': assert cur['blocks'][-1][0] == 'v' and len(cur['blocks'][-1]) == 2; cur['blocks'][-1].append(seg)
    else: cur['blocks'].append([kind, seg])
F = {x.get(W + 'id'): x for x in xml('footnotes').iter(W + 'footnote')}
for c in chapters: c['notes'] = [segments(F[i], []) for i in c['notes']]
out = {'source': {'title': 'التجويد الميسر', 'by': 'مجمع الملك فهد لطباعة المصحف الشريف', 'edition': 'الطبعة الرابعة، 1442هـ', 'url': 'https://qurancomplex.gov.sa/files/simplified-tajweed.docx', 'sha256': SHA, 'riwaya': 'hafs'}, 'chapters': chapters}
b = json.dumps(out, ensure_ascii=False, separators=(',', ':')).encode(); open(os.path.join(HERE, 'data', 'tajweed.json'), 'wb').write(b)
if '--show' in sys.argv:
    for m in missed: print(m)
print(count, 'chapters', len(chapters), 'missed', len(missed)); print(len(b), hashlib.sha256(b).hexdigest())
