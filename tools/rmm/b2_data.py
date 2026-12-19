import numpy as np, json
from rmm_data import *
def build(seed, segs, W=300, start=100.0, wn=.05, anchors={}, cfix=None, post=None):
    rs = np.random.RandomState(seed)
    warm = start + np.cumsum(rs.normal(0, wn, W)); warm += start - warm[-1]
    c = list(warm)
    for kind, a, b, n, nz in segs:
        if kind == 'path': c += list(np.linspace(a, b, n+1)[1:] + rs.normal(0, nz, n))
        elif kind == 'chop': c += list(a + rs.normal(0, nz, n))
    c = np.array(c)
    if cfix: cfix(c, W)
    o, h, l = candles(c, rs, warm[0])
    if post: post(o, h, l, c, W)
    ind = indicators(o, h, l, c, W)
    for name, k in anchors.items():   # extra anchored VWAPs (index relative to display start; negative = before)
        s = W + k; v = np.full(len(c), np.nan); v[s:] = np.cumsum(c[s:]) / np.arange(1, len(c) - s + 1); ind[name] = v
    return pack(o, h, l, c, ind, W, {})
D = {}
# L6: accept above VWAP, then chop around it
D['accept'] = build(31, [('path', 100, 101.6, 30, .14), ('path', 101.6, 100.9, 8, .1), ('chop', 100.95, 0, 28, .2)])
# L7: London anchor -24 bars (3 AM if display starts 5 AM), NY anchor at bar 54 (9:30 AM)
D['sess'] = build(41, [('path', 100, 98.9, 54, .12), ('path', 98.9, 99.5, 26, .1)], start=100, anchors={'cyL': -24, 'cyN': 54, 'vwap': -150})
# L8: approach PDH, wick above and back (rejection), later accept above
def lfix(c, W):
    for j in range(20, 36): c[W+j] = min(c[W+j], 101.88)
    c[W+29] = 101.72
def lpost(o, h, l, c, W):
    for j in range(20, 36): h[W+j] = min(h[W+j], 101.96); o[W+j] = min(o[W+j], 101.9)
    h[W+29] = 102.24; o[W+29] = 101.86
D['lvl'] = build(51, [('path', 100, 101.9, 24, .12), ('chop', 101.75, 0, 10, .12), ('path', 101.8, 102.9, 18, .12), ('chop', 102.75, 0, 10, .1)], cfix=lfix, post=lpost)
D['lvl']['PDH'] = 102.0
# L9: NY session open: range then breakout, and a failed breakout case
D['orib'] = build(61, [('chop', 100, 0, 14, .18), ('path', 100.1, 101.3, 16, .12), ('chop', 101.2, 0, 12, .12)], start=100)
D['fail'] = build(62, [('chop', 100, 0, 14, .18), ('path', 100.1, 100.9, 5, .1), ('path', 100.9, 99.9, 10, .12), ('chop', 99.9, 0, 10, .12)], start=100)
json.dump(D, open('b2.json', 'w'))
for k, v in D.items():
    c = np.array(v['c']); print(k, len(c), c.min().round(2), c.max().round(2), 'vwap end', round(v['vwap'][-1], 2), {kk: round(v[kk][-1], 2) for kk in ('cyL', 'cyN') if kk in v})
