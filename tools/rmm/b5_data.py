import numpy as np, json
src = open('b2_data.py').read().split('D = {}')[0]; exec(src)
PK = ['o','c','e5','e8','e13','e24','e110','e250','vwap']
def mirror(d, m=100.0):
    o = {k: v for k, v in d.items()}
    for k in PK: o[k] = [None if v is None else round(2*m - v, 4) for v in d[k]]
    o['h'] = [round(2*m - v, 4) for v in d['l']]; o['l'] = [round(2*m - v, 4) for v in d['h']]
    for k in ('rsi', 'rsis'): o[k] = [None if v is None else round(100 - v, 3) for v in d[k]]
    for k in ('macd', 'macds'): o[k] = [None if v is None else -v for v in d[k]]
    return o
D = {}
D['mng']  = build(211, [('path', 100, 101.6, 16, .1), ('path', 101.6, 101.3, 4, .06), ('path', 101.3, 102.5, 12, .1), ('path', 102.5, 102.15, 5, .06), ('path', 102.15, 103.0, 8, .1)])
D['wick'] = build(221, [('path', 100, 102.3, 26, .07), ('path', 102.3, 102.05, 4, .05), ('path', 102.05, 103.2, 14, .08)])
D['lvl3'] = build(231, [('path', 100, 102.5, 26, .08), ('path', 102.5, 101.95, 7, .06), ('path', 101.95, 102.15, 4, .05), ('path', 102.15, 100.5, 16, .1)])
D['blk']  = build(243, [('path', 100, 102.6, 24, .08), ('path', 102.6, 101.85, 9, .06), ('path', 101.85, 103.4, 14, .09)])
D['fcont']= build(251, [('path', 100, 102.3, 22, .08), ('path', 102.3, 101.8, 6, .06), ('path', 101.8, 102.15, 5, .06), ('path', 102.15, 100.4, 16, .1)])
D['trail']= build(261, [('path', 100, 101, 10, .06), ('path', 101, 100.7, 4, .04), ('path', 100.7, 101.8, 9, .06), ('path', 101.8, 101.45, 4, .04), ('path', 101.45, 102.6, 9, .06), ('path', 102.6, 102.25, 4, .04), ('path', 102.25, 103.2, 8, .06)])
D['klc']  = build(271, [('path', 100, 101.9, 18, .07), ('path', 101.9, 101.75, 5, .05), ('path', 101.75, 102.9, 16, .08)])
D['klr']  = build(281, [('path', 100, 101.9, 18, .07), ('path', 101.9, 101.95, 4, .05), ('path', 101.95, 100.7, 16, .09)])
# wick tweaks: one bar wicks through orange but closes above
def wick_at(d, i, k='e8', by=0.12):
    d['l'][i] = round(min(d['l'][i], d[k][i] - by), 4)
for k, i in (('wick', 15), ('lvl3', 14), ('mng', 11)):
    assert D[k]['c'][i] > D[k]['e8'][i], (k, i)
    wick_at(D[k], i)
D['pullc'] = json.load(open('b4.json'))['pullc']; D['pbrev'] = json.load(open('b4.json'))['pbrev']
for k in list(D): D[k + '_b'] = mirror(D[k])
json.dump(D, open('b5.json', 'w'))
def crosses(v, a, b):
    return [(i, 'up' if v[a][i] > v[b][i] else 'dn') for i in range(1, len(v['c'])) if (v[a][i]-v[b][i])*(v[a][i-1]-v[b][i-1]) < 0]
for k in ('mng','wick','lvl3','blk','fcont','trail','klc','klr'):
    v = D[k]; c=np.array(v['c']); e8=np.array(v['e8']); e24=np.array(v['e24'])
    print(k, len(c), 'c<e8:', list(np.where(c<e8)[0]), '| c<e24:', list(np.where(c<e24)[0])[:6], '| red/vw', crosses(v,'e5','vwap'), 'blk/vw', crosses(v,'e24','vwap'))
v=D['blk']; l=np.array(v['l']); e24=np.array(v['e24']); print('blk l-e24 27..36', (l-e24)[27:37].round(2))
v=D['trail']; print('trail swing lows', [i for i in range(2,len(v['l'])-2) if v['l'][i]==min(v['l'][i-2:i+3])])
