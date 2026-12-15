import numpy as np, json
from rmm_data import *
rs = np.random.RandomState(5); W = 300
warm = 100 + np.cumsum(rs.normal(0, .05, W)); warm += 100.1 - warm[-1]
base = 100.1 + rs.normal(0, .08, 8)
c = list(np.r_[warm, base])
tr = np.linspace(100.25, 102.9, 23) + rs.normal(0, .12, 23)
for k, p in enumerate(tr):
    prev = ema(np.array(c), 8)[-1]; c.append(max(p, prev + .06))
prev = ema(np.array(c), 8)[-1]; c.append(prev + .1); WK = len(c) - 1
c = np.array(c); o, h, l = candles(c, rs, warm[0]); ind = indicators(o, h, l, c, W)
for i in range(W + 10, len(c)): l[i] = max(l[i], min(o[i], c[i], ind['e8'][i]) - .03)
l[WK] = ind['e8'][WK] - .42; o[WK] = c[WK-1] + .02; h[WK] = max(o[WK], c[WK]) + .05
print('shown', len(c) - W, 'close-e8 last', round(c[WK] - ind['e8'][WK], 3), 'low-e8', round(l[WK] - ind['e8'][WK], 3),
      'e110', ind['e110'][-1].round(2), 'e250', ind['e250'][-1].round(2), 'range', l[W:].min().round(2), h[W:].max().round(2),
      'closes below e8 in trend', [i - W for i in range(W + 10, len(c)) if c[i] < ind['e8'][i]])
json.dump(pack(o, h, l, c, ind, W, {'wick': WK - W}), open('cc.json', 'w'))
