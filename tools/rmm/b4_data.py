import numpy as np, json
src = open('b2_data.py').read().split('D = {}')[0]; exec(src)
D = {}
D['bear'] = build(121, [('path', 100, 101.8, 22, .12), ('path', 101.8, 100.2, 26, .13)])          # bullish -> red crosses down
D['frev'] = build(131, [('path', 100.6, 98.2, 24, .13), ('chop', 98.3, 0, 6, .1), ('path', 98.4, 99.3, 7, .1), ('path', 99.3, 97.6, 18, .12)], start=100.6)
D['pullc'] = build(141, [('path', 100, 102.2, 22, .12), ('path', 102.2, 101.55, 8, .07), ('path', 101.55, 103.0, 14, .12)])
D['pbrev'] = build(151, [('path', 100, 102.2, 22, .12), ('path', 102.2, 101.6, 6, .07), ('path', 101.6, 99.6, 22, .12)])
json.dump(D, open('b4.json', 'w'))
def crosses(v, a, b):
    out = []
    for i in range(1, len(v['c'])):
        x1, x0 = v[a][i] - v[b][i], v[a][i-1] - v[b][i-1]
        if x1 * x0 < 0: out.append((i, 'up' if x1 > 0 else 'dn'))
    return out
for k, v in D.items():
    print(k, len(v['c']), 'red/vwap', crosses(v, 'e5', 'vwap'), 'black/vwap', crosses(v, 'e24', 'vwap'))
v = D['pullc']; d = np.array(v['e5']) - np.array(v['vwap']); print('pullc min red-vwap after 22:', d[22:34].round(2))
