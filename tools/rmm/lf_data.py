import numpy as np, json
from rmm_data import *
rs = np.random.RandomState(11)
W = 300
warm = 100.6 + np.cumsum(rs.normal(-.002, .09, W)); warm += 100.6 - warm[-1]
segs = []
def path(a, b, n, noise): 
    x = np.linspace(a, b, n+1)[1:] + rs.normal(0, noise, n); return x
dec = path(100.6, 95.1, 28, .18)
base = 95.3 + rs.normal(0, .13, 8); base[-3:] += [.05, .15, .25]
pre = np.r_[warm, dec, base]
c = list(pre); a8 = A(8)
def e8(cs): return ema(np.array(cs), 8)[-1]
ENF = len(c)  # enforcement from rally start; adjust after detecting red cross
rally = path(95.6, 98.9, 15, .16); cons = 98.85 + rs.normal(0, .1, 8) ; cont = path(99.0, 100.9, 8, .12)
late = np.array([101.05, 100.9, 101.1, 100.96, 101.04, 100.93, 100.99])
plan = list(rally) + list(cons) + list(cont)
WICK = len(c) + len(plan); plan += [None] + list(late) + ['X']
kind = {}
for k, p in enumerate(plan):
    i = len(c); prev = e8(c)
    if p is None:      c.append(prev + .14); kind['wick'] = i
    elif p == 'X':     c.append(prev - .32); kind['exit'] = i
    else:
        if i >= ENF + 3: p = max(p, prev + .04)   # stay above the orange EMA while the position is held
        c.append(p)
c = np.array(c); o, h, l = candles(c, rs, warm[0])
ind = indicators(o, h, l, c, W)
e8a = ind['e8']
for i in range(ENF+3, len(c)):
    if i == kind['wick']: l[i] = e8a[i] - .34; h[i] = max(h[i], c[i] + .05)
    elif i != kind['exit']: l[i] = max(l[i], min(o[i], c[i], e8a[i]) - .03)
# events
red = next(i for i in range(W+28, len(c)) if ind['e5'][i-1] <= ind['vwap'][i-1] < ind['vwap'][i] <= ind['e5'][i] or (ind['e5'][i-1] <= ind['vwap'][i-1] and ind['e5'][i] > ind['vwap'][i]))
blk = next(i for i in range(W+28, len(c)) if ind['e24'][i-1] <= ind['vwap'][i-1] and ind['e24'][i] > ind['vwap'][i])
closes_below = [i for i in range(red, len(c)) if c[i] < e8a[i]]
print('bars shown', len(c)-W, 'red', red-W, 'black', blk-W, 'wick', kind['wick']-W, 'exit', kind['exit']-W, 'closes below orange after red:', [i-W for i in closes_below])
print('rsi at red..exit', np.round(ind['rsi'][red-W+W:kind['exit']+1][::3],0))
print('e110 e250 at end', ind['e110'][-1].round(2), ind['e250'][-1].round(2), 'price range', l[W:].min().round(2), h[W:].max().round(2))
d = pack(o, h, l, c, ind, W, {'red': red-W, 'black': blk-W, 'wick': kind['wick']-W, 'exit': kind['exit']-W, 'peakstart': 0})
json.dump(d, open('lf.json', 'w'))
