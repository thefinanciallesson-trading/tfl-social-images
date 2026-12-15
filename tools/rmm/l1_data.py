import numpy as np, json
from rmm_data import *
def build(seed, segs, W=300, start=100.0):
    rs = np.random.RandomState(seed)
    warm = start + np.cumsum(rs.normal(0, .05, W)); warm += start - warm[-1]
    c = list(warm)
    for kind, a, b, n, nz in segs:
        if kind == 'path': c += list(np.linspace(a, b, n+1)[1:] + rs.normal(0, nz, n))
        elif kind == 'chop': c += list(a + rs.normal(0, nz, n))
    c = np.array(c); o, h, l = candles(c, rs, warm[0]); ind = indicators(o, h, l, c, W)
    return pack(o, h, l, c, ind, W, {})
# continuation: uptrend, healthy pullback, renewed move
cont = build(21, [('path', 100, 102.6, 22, .12), ('path', 102.6, 101.9, 7, .08), ('path', 101.9, 104.0, 14, .12)], start=99.6)
# chop: compressed, overlapping
chop = build(8, [('chop', 100.05, 0, 40, .16)], start=100.0)
json.dump({'cont': cont, 'chop': chop, 'rev': json.load(open('lf.json'))}, open('l1.json', 'w'))
c = np.array(cont['c']); print('cont', c.min().round(2), c.max().round(2)); print('chop span', np.ptp(chop['c']).round(2))
