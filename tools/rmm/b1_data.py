import numpy as np, json
from rmm_data import *
def build(seed, segs, W=300, start=100.0, wn=.05):
    rs = np.random.RandomState(seed)
    warm = start + np.cumsum(rs.normal(0, wn, W)); warm += start - warm[-1]
    c = list(warm)
    for kind, a, b, n, nz in segs:
        if kind == 'path': c += list(np.linspace(a, b, n+1)[1:] + rs.normal(0, nz, n))
        elif kind == 'chop': c += list(a + rs.normal(0, nz, n))
    c = np.array(c); o, h, l = candles(c, rs, warm[0]); ind = indicators(o, h, l, c, W)
    return pack(o, h, l, c, ind, W, {})
D = {}
# L2: small uptrend for wick/close demo + groups
D['trend'] = build(3, [('path', 100, 101.8, 26, .1)])
D['range'] = build(4, [('chop', 100, 0, 20, .12)])
# L3: uptrend then turn down (fast lines turn first)
D['turn'] = build(7, [('path', 100, 102.4, 30, .17), ('path', 102.4, 100.6, 22, .17)])
D['down'] = build(9, [('path', 100, 97.8, 30, .11)])
# L4: long window: decline below slow lines then rally into them
D['slow'] = build(12, [('path', 100.3, 97.0, 50, .13), ('chop', 97.1, 0, 15, .12), ('path', 97.2, 99.4, 40, .12)], start=100.3, wn=.04)
# L5: trend with spread, then compression
D['spread'] = build(15, [('path', 100, 104.2, 34, .2), ('chop', 104.4, 0, 30, .14)])
json.dump(D, open('b1.json', 'w'))
for k, v in D.items():
    c = np.array(v['c']); print(k, len(c), c.min().round(2), c.max().round(2), 'e110', round(v['e110'][-1], 2), 'e250', round(v['e250'][-1], 2))
r = np.array(D['spread']['rsi']); print('spread rsi', r[20:34].round(0), r[40:].round(0))
