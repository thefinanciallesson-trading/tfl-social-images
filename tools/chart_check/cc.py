#!/usr/bin/env python3
"""Chart Check index-card reel (rebuilt Dec 9, 2026 to match the approved TFL_CC_01-30 style).
Usage: python3 cc.py spec.json OUT.mp4 [music.m4a]
1080x1920, 30fps, 19.5s: card drops in, question + chart draw, 3-2-1, flip, answer + 3 notes, sticky, CTA.
"""
import json, math, random, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
FD = os.path.join(HERE, '..', 'money_nb', 'fonts')
def F(name, size): return ImageFont.truetype(os.path.join(FD, name), size)
MARK = lambda s: F('PermanentMarker-Regular.ttf', s)
HAND = lambda s: F('PatrickHand-Regular.ttf', s)
CAV = lambda s: F('Caveat[wght].ttf', s)

W, H, FPS, DUR = 1080, 1920, 30, 19.5
INK = (28, 30, 44); RED = (205, 45, 40); BLUE = (40, 70, 200); GREEN = (30, 140, 70)
CARDS = {'yellow': (252, 240, 165), 'blue': (233, 238, 249), 'white': (250, 250, 246)}
CX0, CY0, CX1, CY1 = 90, 320, 1000, 1570  # card box

def ease(t): t = max(0, min(1, t)); return 1 - (1 - t) ** 3
def seg(t, a, b): return 0 if t <= a else 1 if t >= b else (t - a) / (b - a)

def background():
    bg = Image.new('RGB', (W, H))
    px = bg.load()
    for y in range(H):
        for x in range(0, W):
            d = math.hypot((x - 540) / 700, (y - 700) / 1300)
            k = max(0, 1 - d)
            px[x, y] = tuple(int(c0 + (c1 - c0) * k) for c0, c1 in zip((142, 120, 86), (195, 169, 130)))
    rnd = random.Random(3)
    g = ImageDraw.Draw(bg, 'RGBA')
    for _ in range(260):  # faint wood grain
        y = rnd.randint(0, H); a = rnd.randint(6, 14)
        g.line([(0, y), (W, y + rnd.randint(-30, 30))], fill=(90, 70, 40, a), width=rnd.randint(1, 3))
    return bg

def candles_for(spec):
    return spec['candles']  # list of [o,h,l,c]

class Chart:
    def __init__(self, spec, box):
        self.c = spec['candles']; self.box = box
        lo = min(x[2] for x in self.c); hi = max(x[1] for x in self.c)
        for ln in spec.get('levels', []): lo = min(lo, ln['y']); hi = max(hi, ln['y'])
        pad = (hi - lo) * 0.12; self.lo, self.hi = lo - pad, hi + pad
    def X(self, i):
        x0, y0, x1, y1 = self.box; n = len(self.c)
        return x0 + 40 + (x1 - x0 - 60) * (i + 0.5) / n
    def Y(self, v):
        x0, y0, x1, y1 = self.box
        return y1 - 20 - (y1 - y0 - 40) * (v - self.lo) / (self.hi - self.lo)
    def draw(self, d, frac, scale=1.0):
        x0, y0, x1, y1 = self.box
        d.line([(x0, y0), (x0, y1), (x1, y1)], fill=INK, width=4)
        n = len(self.c); show = frac * n
        bw = max(6, (x1 - x0 - 60) / n * 0.55)
        for i, (o, h, l, c) in enumerate(self.c):
            if i >= show: break
            col = GREEN if c >= o else RED
            x = self.X(i)
            d.line([(x, self.Y(h)), (x, self.Y(l))], fill=col, width=3)
            top, bot = self.Y(max(o, c)), self.Y(min(o, c))
            if bot - top < 3: bot = top + 3
            d.rectangle([x - bw / 2, top, x + bw / 2, bot], fill=col)

def dashed(d, p0, p1, col, w=4, dash=18, gap=12, frac=1.0):
    (xa, ya), (xb, yb) = p0, p1; L = math.hypot(xb - xa, yb - ya) * frac
    ux, uy = (xb - xa) / max(1, math.hypot(xb - xa, yb - ya)), (yb - ya) / max(1, math.hypot(xb - xa, yb - ya))
    s = 0
    while s < L:
        e = min(L, s + dash)
        d.line([(xa + ux * s, ya + uy * s), (xa + ux * e, ya + uy * e)], fill=col, width=w); s = e + gap

def arrow(d, x, y, L=34, col=INK, w=3):
    d.line([(x, y), (x + L, y)], fill=col, width=w)
    d.line([(x + L - 10, y - 8), (x + L, y), (x + L - 10, y + 8)], fill=col, width=w)

def wrap(text, font, width, d):
    out, line = [], ''
    for w_ in text.split():
        t = (line + ' ' + w_).strip()
        if d.textlength(t, font=font) <= width: line = t
        else: out.append(line); line = w_
    if line: out.append(line)
    return out

def rich_line(d, x, y, parts, font):
    """parts: list of (text, color, underline)"""
    for txt, col, ul in parts:
        d.text((x, y), txt, font=font, fill=col)
        w = d.textlength(txt, font=font)
        if ul: d.line([(x, y + font.size + 4), (x + w, y + font.size + 4)], fill=col, width=2)
        x += w
    return x

def parse_rich(s):
    """*red*, _underline_, ~green~ markup -> parts"""
    parts, cur, col, ul = [], '', INK, False
    for ch in s:
        if ch in '*~_':
            if cur: parts.append((cur, col, ul)); cur = ''
            if ch == '*': col = RED if col != RED else INK
            elif ch == '~': col = GREEN if col != GREEN else INK
            else: ul = not ul
        else: cur += ch
    if cur: parts.append((cur, col, ul))
    return parts

def draw_rich_wrapped(d, x, y, s, font, width, lh):
    words = []  # (word, col, ul)
    for txt, col, ul in parse_rich(s):
        for i, w_ in enumerate(txt.split(' ')):
            if i: words.append((' ', col, False))
            if w_: words.append((w_, col, ul))
    cx = x
    for w_, col, ul in words:
        ww = d.textlength(w_, font=font)
        if w_ != ' ' and cx + ww > x + width: cx = x; y += lh
        if w_ == ' ' and cx == x: continue
        d.text((cx, y), w_, font=font, fill=col)
        if ul: d.line([(cx, y + font.size + 2), (cx + ww, y + font.size + 2)], fill=col, width=2)
        cx += ww
    return y + lh

def card_base(color, lined, num, handle, answer=False):
    cw, ch = CX1 - CX0, CY1 - CY0
    im = Image.new('RGBA', (cw, ch), CARDS[color] + (255,))
    d = ImageDraw.Draw(im)
    if lined:
        for y in range(150, ch, 54): d.line([(0, y), (cw, y)], fill=(150, 175, 220, 110), width=2)
        d.line([(0, 112), (cw, 112)], fill=(220, 90, 90, 160), width=3)
    f = HAND(36)
    lab = 'ANSWER ' if answer else 'CHART CHECK '
    d.text((48, 52), lab, font=f, fill=INK); d.text((48 + d.textlength(lab, font=f), 52), f'#{num}', font=f, fill=RED)
    if not answer:
        hf = CAV(34); d.text((cw - 48 - d.textlength(handle, font=hf), 50), handle, font=hf, fill=(70, 70, 90))
    return im

def paste_card(frame, card, dy=0, sx=1.0, rot=0.0):
    cw, ch = card.size
    c = card
    if sx < 0.999:
        nw = max(2, int(cw * sx)); c = card.resize((nw, ch))
    if rot: c = c.rotate(rot, resample=Image.BICUBIC, expand=True)
    x = CX0 + (cw - c.size[0]) // 2; y = CY0 + int(dy) - (c.size[1] - ch) // 2
    sh = Image.new('RGBA', c.size, (0, 0, 0, 0)); sh.paste((40, 25, 10, 90), mask=c.split()[3])
    sh = sh.filter(ImageFilter.GaussianBlur(14))
    frame.paste(sh, (x + 10, y + 16), sh); frame.paste(c, (x, y), c)

def tape(frame, dy=0):
    t = Image.new('RGBA', (220, 60), (238, 228, 190, 200)); t = t.rotate(-3, expand=True, resample=Image.BICUBIC)
    frame.paste(t, (430, CY0 - 30 + int(dy)), t)

def render(spec, out, music):
    bg = background().convert('RGBA')
    num, handle = spec['num'], spec.get('handle', '@tfltradingacademy')
    color = spec.get('card', 'blue')
    chart_front = Chart(spec, (60, 330, 860, 900))
    chart_back = Chart(spec, (60, 220, 860, 700))
    ff = MARK(58)
    tmp = Image.new('RGB', (10, 10)); td = ImageDraw.Draw(tmp)
    qlines = wrap(spec['question'].upper(), ff, 700, td)
    proc = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                             '-i', '-', *(['-i', music] if music else []), '-map', '0:v', *(['-map', '1:a', '-c:a', 'aac', '-shortest'] if music else []),
                             '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-t', str(DUR), out], stdin=subprocess.PIPE)
    nfr = int(DUR * FPS)
    for fi in range(nfr):
        t = fi / FPS
        fr = bg.copy()
        flip = seg(t, 8.6, 9.2)
        if flip < 0.5:
            card = card_base(color, True, num, handle)
            d = ImageDraw.Draw(card)
            # question
            qa = ease(seg(t, 0.5, 1.0))
            if qa > 0:
                for i, ln in enumerate(qlines):
                    d.text((48, 150 + i * 70 + (1 - qa) * 20), ln, font=ff, fill=INK + (int(255 * qa),))
            chart_front.draw(d, ease(seg(t, 1.2, 5.0)))
            la = seg(t, 5.0, 5.4)
            if la > 0:
                for lab in spec.get('labels', []):
                    x = chart_front.X(lab['i']); y = chart_front.Y(lab['y'])
                    d.text((x - 12, y + 8), lab['t'], font=MARK(40), fill=INK + (int(255 * la),))
                for ln in spec.get('levels_front', []):
                    y = chart_front.Y(ln['y']); dashed(d, (100, y), (840, y), BLUE, frac=la)
                    d.text((100, y - 44), ln['t'], font=MARK(30), fill=BLUE + (int(255 * la),))
            oa = seg(t, 5.2, 5.6)
            if oa > 0:
                x = 50; of = HAND(42)
                for o in spec['options']:
                    d.rectangle([x, 978, x + 30, 1008], outline=INK + (int(255 * oa),), width=3)
                    d.text((x + 42, 966), o, font=of, fill=INK + (int(255 * oa),)); x += 42 + d.textlength(o, font=of) + 50
                tx = 'answer before it flips'; d.text((50, 1050), tx, font=CAV(40), fill=BLUE + (int(255 * oa),)); arrow(d, 62 + d.textlength(tx, font=CAV(40)), 1076, 30, BLUE + (int(255 * oa),))
            # countdown
            if 5.6 <= t < 8.6:
                k = 3 - int((t - 5.6) // 1.0); p = ((t - 5.6) % 1.0)
                cx, cy, r = 800, 190, 52
                d.arc([cx - r, cy - r, cx + r, cy + r], -100, -100 + 360 * ease(p / 0.6), fill=RED, width=6)
                f2 = MARK(64); s = str(k); d.text((cx - d.textlength(s, font=f2) / 2, cy - 46), s, font=f2, fill=RED)
            sx = 1 - flip * 2
        else:
            card = card_base(color, False, num, handle, answer=True)
            d = ImageDraw.Draw(card)
            af = MARK(64); ans = spec['answer']
            aw = d.textlength(ans, font=af)
            d.rectangle([44, 118, 44 + aw + 16, 200], fill=(255, 221, 69))
            d.text((52, 112), ans, font=af, fill=INK)
            chart_back.draw(d, 1.0)
            for lab in spec.get('labels', []):
                x = chart_back.X(lab['i']); y = chart_back.Y(lab['y'])
                d.text((x - 10, y + 6), lab['t'], font=MARK(32), fill=INK)
            mk = ease(seg(t, 9.6, 10.6))
            for m in spec.get('marks', []):
                if m['kind'] == 'level':
                    y = chart_back.Y(m['y']); x0 = chart_back.X(m.get('i0', 0)); x1 = chart_back.X(m.get('i1', len(spec['candles']) - 1)) + 20
                    dashed(d, (x0, y), (x1, y), RED if m.get('c') != 'green' else GREEN, frac=mk)
                    if mk > 0.6: d.text((x0, y - 40), m['t'], font=MARK(28), fill=RED if m.get('c') != 'green' else GREEN)
                if m['kind'] == 'circle' and mk > 0:
                    x = chart_back.X(m['i']); y = chart_back.Y(m['y']); r = 30
                    d.arc([x - r, y - r, x + r, y + r], 0, 360 * mk, fill=RED, width=5)
                    if mk > 0.8 and m.get('t'): tw = d.textlength(m['t'], font=MARK(28)); d.text((x - 40 - tw, y - 20), m['t'], font=MARK(28), fill=RED)
            nf = CAV(46); y = 760
            for k, note in enumerate(spec['notes']):
                na = seg(t, 10.8 + k * 1.6, 11.3 + k * 1.6)
                if na <= 0: break
                arrow(d, 48, y + 30, 32, INK); y = draw_rich_wrapped(d, 96, y, note, nf, 760, 56) + 18
            sx = (flip - 0.5) * 2
        # drop-in
        dy = (1 - ease(seg(t, 0.0, 0.6))) * 1500
        paste_card(fr, card, dy=dy, sx=max(0.01, sx))
        if flip < 0.5: tape(fr, dy)
        dr = ImageDraw.Draw(fr)
        if t >= 10.0:  # sticky note
            sa = ease(seg(t, 10.0, 10.5))
            st = Image.new('RGBA', (250, 190), (255, 228, 92, 255)); sd = ImageDraw.Draw(st)
            for i, ln in enumerate(spec.get('sticky', 'Illustration only.|Not a real chart.|Not advice!').split('|')):
                sd.text((20, 26 + i * 44), ln, font=HAND(34), fill=INK)
            st = st.rotate(-4, expand=True, resample=Image.BICUBIC)
            fr.paste(st, (780, int(1500 + (1 - sa) * 60)), st)
        if t >= 15.5:
            ca = ease(seg(t, 15.5, 16.1))
            cf = MARK(40); lines = []
            for part in spec['cta'].split('|'): lines += wrap(part.upper(), cf, 640, dr)
            for i, ln in enumerate(lines):
                dr.text((90, 1612 + i * 56 + (1 - ca) * 30), ln, font=cf, fill=INK + (int(255 * ca),))
            dr.text((90, 1622 + len(lines) * 56), spec.get('cta2', 'Follow for one chart a day'), font=HAND(36), fill=(60, 55, 50, int(255 * ca)))
        proc.stdin.write(fr.convert('RGB').tobytes())
    proc.stdin.close(); proc.wait()

if __name__ == '__main__':
    spec = json.load(open(sys.argv[1]))
    render(spec, sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
