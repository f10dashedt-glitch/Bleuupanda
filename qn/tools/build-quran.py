"""Makes qn/data/*.json from the official files. Run: python -I qn/tools/build-quran.py FOLDER
FOLDER holds quran-data-warsh-3.0.zip and quran-data-hafs-3.0.zip (https://qurancomplex.gov.sa/quran-developer-platform),
uthmani.txt (Tanzil Uthmani text, "text with aya numbers", all marks) and quran-data.xml (Tanzil metadata).
The text is copied from the Complex's own document, line by line as in the printed Mushaf. Nothing is corrected, completed or generated.
The script stops if one character of the document differs from the Complex's data, or if the letters of Hafs differ from Tanzil's."""
import collections, difflib, hashlib, html, json, os, re, sys, unicodedata, zipfile
sys.stdout.reconfigure(encoding='utf8')
SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
SHA = {'warsh': 'b2436cc201cddd3e456aba708b0a2e5b851ce6c5a3405db932fd07db612f8650', 'hafs': '6d4b6b2b6a290bda1d8e3179bc6aab7d49f6faedd3f2d31f7d589d5e6e99f8f4'}   # published by the Complex
AYAT = {'warsh': 6214, 'hafs': 6236}
DIGITS = '٠١٢٣٤٥٦٧٨٩'
flat = lambda s: re.sub(r'[ \u00a0]+', ' ', s).strip()
def stop(c, m):
    if not c: sys.exit('STOP: ' + m)

def official(r):
    p = os.path.join(SRC, f'quran-data-{r}-3.0.zip')
    stop(hashlib.sha256(open(p, 'rb').read()).hexdigest() == SHA[r], f'{r}: not the file published by the Complex')
    z = zipfile.ZipFile(p); b = f'kfgqpc_{r}_v30/kfgqpc_{r}_v30-'
    data = json.loads(z.read(f'{b}data/kfgqpc_{r}_v30.json').decode('utf-8-sig'))
    import io; x = zipfile.ZipFile(io.BytesIO(z.read(f'{b}font/kfgqpc_{r}_v30.docx'))).read('word/document.xml').decode('utf8')
    font = z.read(f'{b}font/kfgqpc_{r}_v30.ttf')
    pages = [[]]
    for p in re.findall(r'(?s)<w:p[ >].*?</w:p>', re.sub(r'(?s)<mc:Fallback>.*?</mc:Fallback>', '', x)):
        cur = ''
        for m in re.finditer(r'<w:br([^>]*)/>|<w:t(?: [^>]*)?>([^<]*)</w:t>', p):
            if m.group(0).startswith('<w:br'):
                if cur.strip(): pages[-1].append(cur.strip(' '))
                cur = ''
                if 'page' in m.group(1): pages.append([])
            else: cur += html.unescape(m.group(2))
        if cur.strip(): pages[-1].append(cur.strip(' '))
    return data, pages, font

def letters(s):   # the bare letters, for comparisons only
    s = unicodedata.normalize('NFD', s); s = re.sub(r'[\u06dd\u0660-\u0669\u06de\u06e9\u06d6-\u06dc]', '', s)
    s = re.sub(r'[\u0671\u0870-\u0882]', '\u0627', s).replace('\u06cc', '\u064a').replace('\u0649', '\u064a').replace('\u06d2', '\u064a').replace('\u06d1', '\u064a').replace('\u0640', '')
    return re.sub(r'\s+', ' ', ''.join(c for c in s if c == ' ' or '\u0621' <= c <= '\u064a')).strip()

made = {}
for r in ('warsh', 'hafs'):
    data, pages, font = official(r)
    stop(len(data) == AYAT[r] and len(pages) == 604 and all(len(p) == (8 if i < 2 else 15) for i, p in enumerate(pages)), f'{r}: wrong number of ayat, pages or lines')
    out, sura, text = [], 0, []
    for p in pages:
        q = []
        for l in p:
            if l.startswith('سُورَةُ') and '\u06dd' not in l: sura += 1; q.append(['s', l])
            elif re.match('\u0628[\u0650\u0651]+\u0633[\u0652\u06e1]\u0645\u0650 ', l) and '\u06dd' not in l and len(l) < 60: q.append(['b', l])
            else: q.append(l); text.append(l)
        out.append(q)
    stop(sura == 114 and sum(1 for p in out for l in p if l[0] == 'b') == (113 if r == 'warsh' else 112), f'{r}: surah titles or basmala')
    stop(flat(' '.join(text)) == flat(' '.join(a['aya_text_unicode'] for a in data)), f'{r}: the document and the data differ')
    names = {}; juz = {}
    for i, a in enumerate(data):
        s = names.setdefault(a['sura_no'], [flat(a['sura_name_ar']), flat(a['sura_name_en']), 0]); s[2] += 1
        juz.setdefault(a['jozz'], i)
    made[r] = {'data': data, 'out': {'riwaya': r, 'pages': out, 'surahs': [names[i] for i in range(1, 115)], 'juz': [juz[i] for i in range(1, 31)]}}
    open(os.path.join(OUT, f'../fonts/kfgqpc_{r}_v30.ttf'), 'wb').write(font)   # never changed: the licence forbids it

# Hafs against an independent source
T = {}
for l in open(os.path.join(SRC, 'uthmani.txt'), encoding='utf-8-sig'):
    m = re.match(r'(\d+)\|(\d+)\|(.*)', l)
    if m: T[int(m[1]), int(m[2])] = m[3].strip()
stop(len(T) == 6236, 'Tanzil text')
diff = []
for a in made['hafs']['data']:
    k = (a['sura_no'], a['aya_no']); t = T[k]
    if k[1] == 1 and k[0] not in (1, 9): t = re.sub(r'^\S+ \S+ \S+ \S+ ', '', t)
    if letters(a['aya_text_unicode']).replace(' ', '') != letters(t).replace(' ', ''): diff.append(k)
stop(diff == [(2, 72)], f'Hafs letters differ from Tanzil: {diff}')   # 2:72, one hamza written on the line by one source and above by the other

# Which ayah of Hafs begins at the same word as each ayah of Warsh (the two counts differ), then the ruku sections of Tanzil for both
def words(r):
    w = collections.defaultdict(list)
    for i, a in enumerate(made[r]['data']):
        for x in letters(a['aya_text_unicode']).split(): w[a['sura_no']].append((re.sub('[\u0621\u0627]', '', x), i))
    return w
W, H = words('warsh'), words('hafs'); first = {}
for s in range(1, 115):
    a, b = W[s], H[s]; pos = {}
    for m in difflib.SequenceMatcher(None, [x[0] for x in a], [x[0] for x in b], False).get_matching_blocks():
        for k in range(m.size): pos[m.a + k] = m.b + k
    last = 0
    for k, (_, i) in enumerate(a):
        if k in pos: last = pos[k]
        if i not in first: first[i] = (b[last][1], last == 0 or b[last - 1][1] != b[last][1], k in pos)
to_hafs = [first[i][0] for i in range(6214)]
stop(all(x <= y for x, y in zip(to_hafs, to_hafs[1:])), 'ayah map')
exact = {h: i for i, (h, new, sure) in reversed(list(first.items())) if new and sure}
start = {}; n = 0
for a in made['hafs']['data']: start[a['sura_no'], a['aya_no']] = n; n += 1
xml = open(os.path.join(SRC, 'quran-data.xml'), encoding='utf8').read()
ruku = [start[int(s), int(a)] for s, a in re.findall(r'<ruku index="\d+" sura="(\d+)" aya="(\d+)"', xml)]
stop(len(ruku) == 556, 'ruku')
made['hafs']['out']['ruku'] = ruku; made['warsh']['out']['ruku'] = sorted({0} | {exact[x] for x in ruku if x in exact})   # 0: Al-Fatihah, whose basmala is not counted by Warsh
made['warsh']['out']['hafs'] = to_hafs
for r, m in made.items():
    b = json.dumps(m['out'], ensure_ascii=False, separators=(',', ':')).encode('utf8'); open(os.path.join(OUT, r + '.json'), 'wb').write(b)
    print(r, len(b), 'ruku', len(m['out']['ruku']), 'sha256', hashlib.sha256(b).hexdigest())
    print('  text sha256', hashlib.sha256(flat(' '.join(a['aya_text_unicode'] for a in m['data'])).encode('utf8')).hexdigest())
