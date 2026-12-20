import numpy as np, json
exec(open('b2_data.py').read().split('D = {}')[0])
exec(open('b5_data.py').read().split('PK = ')[1].join(['PK = ','']).split('D = {}')[0])
D = {}
def mk(seed):
    return build(seed, [('path', 101.8, 99.7, 20, .09), ('chop', 99.75, 0, 5, .07), ('path', 99.8, 101.3, 16, .08), ('path', 101.3, 100.85, 6, .06), ('path', 100.85, 102.0, 10, .08), ('path', 102.0, 101.35, 9, .07)], start=101.8)
def cr(v, a, b, f):
    return [(i, 'up' if v[a][i] > v[b][i] else 'dn') for i in range(f, len(v['c'])) if (v[a][i]-v[b][i])*(v[a][i-1]-v[b][i-1]) < 0]
v = mk(301)
W = [i for i in range(38, 43) if v['c'][i] > v['e8'][i]][0]
v['l'][W] = round(min(v['l'][W], v['e8'][W] - 0.12), 4); v['W'] = W
v['PDH'] = round(max(v['h'][50:60]) + 0.03, 4)
D['full'] = v; D['full_b'] = mirror(v); D['full_b']['PDH'] = round(200 - v['PDH'], 4)
json.dump(D, open('b6.json', 'w')); print('W', W, 'PDH', v['PDH'], 'peak bar', int(np.argmax(v['h'])))
