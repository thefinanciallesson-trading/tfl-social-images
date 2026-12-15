import sys, json, numpy as np, importlib.util, os
sys.path.insert(0, '/home/claude/tfl-social-images/tools/trading_nb')
from rmm_data import *
spec = importlib.util.spec_from_file_location('mk', '/home/claude/tfl-social-images/tools/trading_nb/make.py'); mk = importlib.util.module_from_spec(spec); spec.loader.exec_module(mk)
d = json.load(open('cc.json')); n = len(d['c'])
# exit variant: same bars, last candle closes below the orange EMA
c = np.array(d['c'][:-1] + [0.0]); o = np.array(d['o']); h = np.array(d['h']); l = np.array(d['l'])
full = json.load(open('cc.json'))
e8prev = full['e8'][-2]; c[-1] = e8prev - .42; o[-1] = d['c'][-2] + .02; h[-1] = o[-1] + .06; l[-1] = c[-1] - .08
def series(c):  # recompute EMAs over the visible bars, seeded from the stored values
    out = {}
    for k, nn in (('e5', 5), ('e8', 8), ('e13', 13)):
        v = [full[k][n-17]]
        for x in c[n-16:]: v.append(A(nn)*x + (1-A(nn))*v[-1])
        out[k] = v[1:]
    return out
def svg(o, h, l, c, W=330, H=230):
    s = series(c); i0 = n-16; lo = min(min(l[i0:]), min(s['e13'])) - .1; hi = max(h[i0:]) + .1
    X = lambda i: 18 + (i+.5)*(W-36)/16; Y = lambda v: H-14 - (v-lo)/(hi-lo)*(H-28)
    out = [f'<svg width="{W}" height="{H}" viewBox="0 0 {W} {H}">']
    for k, col, w, a in (('e13', '#F2C200', 3, .45), ('e5', '#E53935', 3, .45), ('e8', '#FB8C00', 6, 1)):
        pts = ' '.join(f'{X(i):.1f},{Y(v):.1f}' for i, v in enumerate(s[k]))
        out.append(f'<polyline points="{pts}" fill="none" stroke="{col}" stroke-width="{w}" stroke-opacity="{a}" stroke-linejoin="round"/>')
    for j in range(16):
        i = i0 + j; up = c[i] >= o[i]; col = '#1E8A43' if up else '#C8423B'; bw = 11
        t, b = Y(max(o[i], c[i])), max(Y(min(o[i], c[i])), Y(max(o[i], c[i])) + 2)
        out.append(f'<line x1="{X(j)}" y1="{Y(h[i])}" x2="{X(j)}" y2="{Y(l[i])}" stroke="{col}" stroke-width="2.5"/>')
        out.append(f'<rect x="{X(j)-bw/2}" y="{t}" width="{bw}" height="{b-t}" fill="{"none" if up else col}" stroke="{col}" stroke-width="2.5"/>')
    j = 15; i = i0 + j
    return out, X(j), Y, s
ow, hw, lw, cw = np.array(d['o']), np.array(d['h']), np.array(d['l']), np.array(d['c'])
ow[-1] = cw[-2] - .03; cw[-1] = ow[-1] + .1; hw[-1] = cw[-1] + .04; lw[-1] = e8prev - .5
a, xw, Ya, sa = svg(ow, hw, lw, cw)
a += [f'<ellipse cx="{xw}" cy="{Ya(lw[-1])+2}" rx="17" ry="22" fill="none" stroke="#C8423B" stroke-width="3.5"/>', '</svg>']
b, xe, Yb, sb = svg(o, h, l, c)
b += [f'<ellipse cx="{xe}" cy="{Yb(c[-1])}" rx="17" ry="22" fill="none" stroke="#C8423B" stroke-width="3.5"/>', '</svg>']
print('exit check: close', round(c[-1],2), 'orange', round(sb['e8'][-1],2), '| wick: close', round(cw[-1],2), 'orange', round(sa['e8'][-1],2), 'low', round(lw[-1],2))
E = mk.E
def blocks(p):
    col = []
    col.append('<div class="blk kick">Wick or close? Know the difference</div>')
    col.append('<div class="blk"><div class="t1">THE ORANGE</div><div class="t2">EMA EXIT</div></div>')
    card = lambda hd, hc, sv, cap, cc: f'<div style="flex:1;border:3px solid #1F2340;border-radius:10px;background:#fff;padding:10px 12px 6px"><div style="font-family:PM;font-size:28px;color:{hc}">{hd}</div>{sv}<div style="font-family:PM;font-size:26px;color:{cc};text-align:center">{cap}</div></div>'
    col.append('<div class="blk" style="border:3px solid #1F2340;border-radius:14px;padding:14px;background:#FBFBF8">'
               '<div style="display:flex;gap:14px">' + card('WICK THROUGH', '#2747C9', ''.join(a), 'CLOSED ABOVE = STILL IN', '#1E8A43') +
               card('CLOSE BELOW', '#C8423B', ''.join(b), 'CLOSED BELOW = EXIT', '#C8423B') + '</div>'
               '<div style="margin-top:12px;background:#FFF6CC;border:3px solid #1F2340;border-radius:10px;padding:8px 16px;text-align:center"><div style="font-family:PM;font-size:28px">LONG POSITION · 5-MINUTE CHART</div><div style="font-family:PH;font-size:27px">Thick orange line = 8 EMA. Same trend, different close.</div></div></div>')
    col.append('<div class="blk" style="display:flex;gap:16px"><div style="flex:1;border:3px solid #1F2340;border-radius:10px;padding:8px 14px;background:#fff"><div style="font-family:PM;font-size:30px;color:#2747C9">A WICK</div><div style="font-family:PH;font-size:27px;line-height:1.15">Pokes through mid-candle. Not an exit on its own.</div></div>'
               '<div style="flex:1;border:3px solid #1F2340;border-radius:10px;padding:8px 14px;background:#fff"><div style="font-family:PM;font-size:30px;color:#C8423B">A CLOSE</div><div style="font-family:PH;font-size:27px;line-height:1.15">Completed candle beyond orange. The normal exit.</div></div></div>')
    col.append('<div class="blk tip"><div class="h">PROTECTIVE STOP STAYS ON</div><div class="p">If it is hit before the candle closes, the stop comes first.</div></div>')
    col.append('<div class="blk"><div style="font-family:CV;font-weight:700;font-size:30px;color:#C8423B">Synthetic example. Not a real chart. Not a trade signal.</div></div>')
    out = ['<div style="position:absolute;left:140px;right:64px;top:62px;height:1080px;display:flex;flex-direction:column;justify-content:space-between">' + ''.join(col).replace('class="blk', 'style="position:relative;left:0;right:0" class="blk') + '</div>']
    out.append('<div class="blk icon" style="transform:rotate(3deg)"><div class="badge"><div class="a">TFL ACADEMY</div><div class="b">Rainbow Momentum</div></div></div>')
    out.append('<div class="blk foot" style="top:1196px"><svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#1F2340" stroke-width="4"/><circle cx="32" cy="25" r="10" fill="none" stroke="#1F2340" stroke-width="4"/><path d="M14 52 C18 40 46 40 50 52" fill="none" stroke="#1F2340" stroke-width="4"/></svg><div><div class="h">@THEFINANCIALLESSON</div><div class="p">Follow for one trading lesson at a time</div><div class="q">Education only. Not financial advice. Trading involves risk.</div></div></div>')
    out.append('<div class="blk sticky" style="top:1136px"><svg width="30" height="38" viewBox="0 0 30 38" style="margin-top:16px"><path d="M4 2 H26 V36 L15 27 L4 36 Z" fill="#C8423B" stroke="#1F2340" stroke-width="3"/></svg><div class="a">SAVE THIS</div><div class="b">for later</div></div>')
    return '\n'.join(out)
mk.blocks = blocks
# show the red margin line like the @thefinanciallesson reels
mk.TPL = mk.TPL.replace('.margin{display:none}', '.margin{position:absolute;left:108px;top:0;bottom:0;width:3px;background:#E8A0A0}')
from playwright.sync_api import sync_playwright
dd = '/home/claude/work/tnb_RMM01'; os.makedirs(dd, exist_ok=True); open(f'{dd}/has_icon', 'w').close()
with sync_playwright() as pw:
    br = pw.chromium.launch(); pg = br.new_page(viewport={'width': 1080, 'height': 1350})
    nl = mk.render_layers(pg, {}, dd); br.close()
from PIL import Image
Image.open(f'{dd}/post.png').convert('RGB').save('/home/claude/rmm/out/RMM_Notebook_01_post.png')
mk.animate(dd, nl, '/home/claude/rmm/out/RMM_Notebook_01_Sample.mp4'); print('layers', nl)
