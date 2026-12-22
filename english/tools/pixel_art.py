"""Draws the pixel-art scenes of the English section and prepares the official mascot poses.
Run from the repository root: python english/tools/pixel_art.py [mascot-wave.png]"""
import sys, os
from PIL import Image, ImageChops, ImageDraw
OUT = os.path.join('english', 'img')
W, H = 72, 54
INK, B, BD, BB, IC, WH = '#050b28', '#0a78fb', '#0540b4', '#0a2a80', '#a9cbfb', '#ffffff'
CO, AM, AD, CY, CD, VI, VD, GR, GD = '#ff5a5f', '#ffb648', '#c9761a', '#43cfe6', '#1a8fb0', '#9d8cff', '#5f4fd0', '#4fcf9a', '#1f8f68'

class Pix:
    def __init__(s): s.im = Image.new('RGBA', (W, H)); s.d = ImageDraw.Draw(s.im); s.d.fontmode = '1'
    def r(s, x, y, w, h, c): s.d.rectangle([x, y, x + w - 1, y + h - 1], fill=c); return s
    def e(s, x, y, w, h, c): s.d.ellipse([x, y, x + w - 1, y + h - 1], fill=c); return s
    def p(s, pts, c): s.d.polygon(pts, fill=c); return s
    def l(s, pts, c, w=1): s.d.line(pts, fill=c, width=w); return s
    def dots(s, c, *pts):
        for x, y in pts: s.im.putpixel((x, y), rgba(c))
        return s
    def spark(s, x, y, c=B, n=2):
        s.r(x, y - n, 1, 2 * n + 1, c).r(x - n, y, 2 * n + 1, 1, c); return s.dots(WH, (x, y))
    def block(s, *rows, x=0, y=0, k=None):
        for j, row in enumerate(rows):
            for i, ch in enumerate(row):
                if ch != '.': s.im.putpixel((x + i, y + j), rgba(k[ch]))
        return s
    def outline(s):
        a = s.im.load(); add = []
        for y in range(H):
            for x in range(W):
                if a[x, y][3] == 0 and any(0 <= x + i < W and 0 <= y + j < H and a[x + i, y + j][3] and a[x + i, y + j] != rgba(INK) for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1))): add.append((x, y))
        for q in add: a[q] = rgba(INK)
        return s
    def save(s, n): s.im.quantize(32).save(os.path.join(OUT, n + '.png'), optimize=True)
def rgba(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
def ground(s, c=BB): return s.r(6, 49, 60, 2, c).r(12, 51, 46, 1, c)
def person(s, x, y, skin, top, hair, long=False):
    if long: s.r(x, y, 10, 12, hair)
    s.r(x + 1, y + 1, 8, 8, skin).r(x + 1, y, 8, 3, hair).r(x, y + 1, 1, 4, hair).r(x + 9, y + 1, 1, 4, hair)
    s.dots(INK, (x + 3, y + 5), (x + 6, y + 5)); s.r(x + 3, y + 9, 4, 1, skin)
    return s.r(x - 1, y + 10, 12, 10, top).r(x - 2, y + 11, 1, 7, top).r(x + 11, y + 11, 1, 7, top)
SK, SK2 = '#f2c79b', '#c98d5e'

def gift(s):
    s.r(8, 28, 24, 19, B).r(8, 41, 24, 6, BD).r(6, 23, 28, 6, '#3f97ff').r(18, 23, 4, 24, WH).e(9, 14, 11, 9, CO).e(20, 14, 11, 9, CO).r(12, 17, 5, 3, INK).r(23, 17, 5, 3, INK).r(18, 18, 4, 5, WH)
    s.r(44, 16, 20, 31, AD).r(46, 18, 16, 24, WH).e(49, 21, 7, 7, AM).p([(46, 41), (52, 32), (56, 36), (61, 29), (61, 41)], CY).l([(66, 8), (58, 24)], AM, 2).r(57, 24, 3, 3, CO)
    s.spark(38, 12).spark(5, 9, IC, 1)
def megaphone(s):
    s.p([(14, 24), (38, 10), (38, 43), (14, 32)], CY).p([(14, 28), (38, 27), (38, 43), (14, 32)], CD).r(37, 9, 4, 35, WH).r(8, 22, 7, 12, B).r(18, 33, 5, 12, BD)
    s.r(46, 12, 20, 4, IC).r(46, 20, 14, 4, B).r(46, 28, 20, 4, IC).r(46, 36, 10, 4, B)
def cup(s):
    s.r(4, 44, 48, 3, AD).e(8, 28, 38, 22, WH).r(8, 22, 38, 12, '#00000000'); s.d.rectangle([4, 22, 52, 33], fill=(0, 0, 0, 0))
    s.r(6, 32, 42, 3, WH).r(10, 32, 34, 2, AM).r(16, 42, 22, 3, IC); s.d.rectangle([0, 45, 71, 53], fill=(0, 0, 0, 0)); s.r(4, 45, 48, 3, AD)
    for x, c in ((18, IC), (27, IC), (36, IC)): s.l([(x, 27), (x + 2, 24), (x, 21), (x + 2, 18)], c)
    s.r(47, 6, 20, 17, CO).r(50, 23, 5, 3, CO).r(56, 9, 3, 7, WH).r(56, 18, 3, 3, WH)
def backpack(s):
    s.e(46, 4, 13, 13, AM).p([(38, 30), (50, 20), (62, 30)], CO).r(41, 30, 18, 17, IC).r(47, 37, 6, 10, BD).r(43, 32, 4, 4, WH).r(54, 32, 4, 4, WH)
    s.e(14, 8, 12, 12, VD).e(17, 11, 6, 6, INK).r(9, 15, 22, 32, VI).r(9, 40, 22, 7, VD).r(12, 28, 16, 13, VD).r(12, 32, 16, 1, WH).r(19, 31, 2, 4, AM).r(6, 26, 3, 16, VD).r(31, 26, 3, 16, VD); ground(s)
def people(s):
    person(s, 12, 24, SK, VI, '#3a2620'); person(s, 49, 24, SK2, B, INK, True)
    s.r(24, 37, 7, 3, SK).r(41, 37, 7, 3, SK2)
    s.block('.cc.cc.', 'ccccccc', 'cwccccc', '.ccccc.', '..ccc..', '...c...', x=32, y=10, k={'c': CO, 'w': WH}).spark(24, 9, IC, 1).spark(48, 8, IC, 1); ground(s)
def puzzle(s):
    s.r(8, 22, 22, 24, VI).r(15, 17, 7, 6, VI).r(29, 30, 6, 7, VI).r(8, 41, 22, 5, VD)
    s.r(43, 22, 22, 24, B).r(43, 30, 5, 7, '#00000000'); s.d.rectangle([43, 30, 47, 36], fill=(0, 0, 0, 0)); s.r(43, 41, 22, 5, BD)
    s.e(31, 3, 11, 11, AM).r(34, 13, 5, 3, IC).r(35, 7, 1, 5, WH).r(37, 7, 1, 5, WH).dots(AM, (28, 5), (28, 10), (45, 5), (45, 10))
def scales(s):
    person(s, 11, 14, SK2, CD, INK, True); person(s, 51, 14, SK, BD, '#3a2620')
    s.r(5, 35, 23, 3, AM).r(45, 35, 23, 3, AM).r(8, 38, 17, 2, AD).r(48, 38, 17, 2, AD).r(28, 36, 17, 2, AM).r(35, 26, 3, 22, AM).r(27, 47, 19, 3, AD).r(33, 23, 7, 4, AM)
def clock(s):
    s.e(24, 8, 38, 38, B).e(28, 12, 30, 30, WH).r(42, 17, 2, 12, INK).r(34, 27, 10, 2, INK).r(42, 13, 2, 2, BD).r(42, 39, 2, 2, BD).r(29, 26, 2, 2, BD).r(55, 26, 2, 2, BD)
    s.r(4, 30, 17, 13, WH).p([(4, 30), (12, 37), (20, 30)], IC).r(17, 40, 4, 3, CO).l([(20, 12), (10, 12), (10, 24)], AM, 2).p([(5, 21), (16, 21), (10, 27)], AM); ground(s)
def flower(s):
    s.r(18, 22, 2, 18, GD).p([(19, 34), (10, 27), (12, 35)], GR).p([(20, 32), (29, 26), (27, 34)], GR)
    for x, y in ((14, 6), (22, 11), (19, 18), (9, 18), (6, 11)): s.e(x, y, 9, 9, CO)
    s.e(14, 12, 9, 9, AM).p([(9, 38), (29, 38), (26, 49), (12, 49)], AD).r(8, 37, 22, 3, AM)
    s.r(37, 14, 30, 20, WH).r(41, 34, 5, 4, WH).r(41, 19, 20, 2, IC).r(41, 24, 14, 2, IC).block('.cc.cc.', 'ccccccc', '.ccccc.', '..ccc..', '...c...', x=56, y=24, k={'c': CO})
def swap(s):
    for x, h in ((4, 9), (8, 14), (12, 11), (16, 16), (20, 12)): s.r(x, 48 - h, 2, h, GR).r(x + 2, 52 - h, 1, h - 4, GD)
    s.r(38, 27, 24, 16, WH).r(38, 38, 24, 5, IC).r(28, 20, 13, 13, WH).r(29, 9, 3, 12, WH).r(35, 9, 3, 12, WH).r(30, 11, 1, 8, CO).r(36, 11, 1, 8, CO).r(31, 25, 2, 2, INK).r(28, 28, 2, 2, CO).r(61, 27, 5, 5, WH).r(39, 43, 5, 5, WH).r(55, 43, 5, 5, WH)
    s.l([(18, 26), (18, 14), (24, 14)], B, 2).p([(22, 10), (22, 19), (27, 14)], B); ground(s, GD)
def observatory(s):
    s.r(14, 33, 34, 15, IC).r(14, 43, 34, 5, B).e(12, 13, 38, 38, WH); s.d.rectangle([10, 33, 52, 52], fill=(0, 0, 0, 0))
    s.r(11, 31, 40, 4, B).r(14, 35, 34, 13, WH).r(14, 44, 34, 4, IC).r(27, 38, 8, 10, BD).r(33, 40, 1, 2, AM).p([(29, 13), (40, 16), (36, 31), (28, 31)], BB).p([(31, 25), (55, 5), (60, 10), (36, 30)], AM).p([(54, 3), (58, 2), (63, 9), (60, 12)], AD)
    s.spark(65, 20, WH, 2).spark(8, 10, B, 2).spark(16, 4, IC, 1).spark(5, 25, IC, 1); ground(s)
def book(s):
    s.p([(35, 16), (8, 10), (8, 42), (35, 48)], WH).p([(36, 16), (63, 10), (63, 42), (36, 48)], IC).r(35, 16, 2, 33, B)
    for y in (18, 24, 30): s.l([(13, y - 1), (30, y + 3)], B).l([(41, y + 3), (58, y - 1)], BD)
    s.p([(50, 7), (55, 6), (55, 22), (52, 20), (50, 23)], CO)
def microscope(s):
    s.r(12, 45, 40, 4, B).r(16, 41, 10, 4, BD).p([(38, 17), (47, 23), (46, 36), (38, 45), (30, 45), (39, 34), (39, 27), (33, 22)], B).p([(22, 7), (28, 3), (41, 24), (34, 28)], WH).p([(20, 6), (27, 1), (30, 5), (23, 10)], AM).r(34, 28, 6, 4, AD).r(20, 35, 24, 3, IC).e(27, 33, 7, 3, GR).spark(57, 14).spark(62, 27, IC, 1)
def pencil(s):
    s.r(10, 8, 34, 40, WH).r(10, 43, 34, 5, IC).r(15, 15, 22, 2, B).r(15, 21, 24, 2, IC).r(15, 27, 18, 2, IC).r(15, 33, 9, 2, IC).p([(56, 9), (62, 14), (36, 40), (29, 42), (31, 35)], AM).p([(29, 42), (31, 36), (35, 40)], SK).r(29, 41, 2, 2, INK).p([(56, 9), (59, 6), (65, 11), (62, 14)], CO)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for f in (gift, megaphone, cup, backpack, people, puzzle, scales, clock, flower, swap, observatory, book, microscope, pencil):
        s = Pix(); f(s); s.outline().save(f.__name__)
    def pose(src, name, box, h):
        i = Image.open(src).convert('RGBA').crop(box); i = i.crop(i.getchannel('A').point(lambda a: 255 * (a > 40)).getbbox())
        if name.startswith('head'):   # keep the head only: drop stray pixels of the body and the sparkles
            m = i.getchannel('A').point(lambda a: 255 * (a > 40)); ImageDraw.floodfill(m, (i.width // 2, i.height // 2), 128); i.putalpha(ImageChops.multiply(i.getchannel('A'), m.point(lambda a: 255 * (a == 128))))
        i.resize((round(i.width * h / i.height), h), Image.LANCZOS).save(os.path.join(OUT, name + '.webp'), quality=88, method=6)
    pose('need_image/AbouteMeimg.png', 'bleu-study', (0, 0, 1254, 1254), 520); pose('need_image/AbouteMeimg.png', 'head-think', (370, 215, 920, 690), 170)
    pose('need_image/bleupandHero.png', 'bleu-calm', (300, 70, 1060, 1060), 520); pose('need_image/bleupandHero.png', 'head-kind', (300, 70, 945, 592), 170)
    if len(sys.argv) > 1: pose(sys.argv[1], 'bleu-wave', (0, 0, 736, 954), 520); pose(sys.argv[1], 'head-happy', (30, 0, 670, 545), 170)
