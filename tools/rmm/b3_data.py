import numpy as np, json, importlib.util
spec = importlib.util.spec_from_file_location('b2', 'b2_data.py'); src = open('b2_data.py').read().split('D = {}')[0]
exec(src)
D = {}
# L10 RSI: strong uptrend (RSI near 69+), healthy reset toward 50, recovery, then weakening (lower peaks, loses 50)
D['rsi'] = build(71, [('path', 100, 101.8, 18, .14), ('path', 101.8, 101.35, 6, .08), ('path', 101.35, 102.7, 12, .13), ('path', 102.7, 102.9, 8, .12), ('path', 102.9, 102.1, 12, .12)])
D['rsidn'] = build(72, [('path', 100, 98.3, 18, .14), ('path', 98.3, 98.7, 6, .08), ('path', 98.7, 97.4, 12, .13)])
# L11 MACD: recovery below zero then above, pullback w/ temporary bearish cross, renewed expansion, then reversal through zero
D['macd'] = build(81, [('path', 100, 99.0, 14, .1), ('path', 99.0, 100.6, 16, .12), ('path', 100.6, 100.25, 6, .07), ('path', 100.25, 101.5, 12, .12), ('path', 101.5, 100.2, 16, .12)])
# L12 Look Left: uptrend with similar pullbacks to the black EMA; current pullback
D['ll'] = build(91, [('path', 100, 101.2, 12, .1), ('path', 101.2, 100.85, 5, .06), ('path', 100.85, 102.0, 11, .1), ('path', 102.0, 101.65, 5, .06), ('path', 101.65, 102.8, 11, .1), ('path', 102.8, 102.5, 4, .06)])
# L13 conditions: bull trend, bear trend, bull pullback, transition (reuse rev for transition)
D['bull'] = build(101, [('path', 100, 102.4, 34, .12)])
D['bear'] = build(102, [('path', 100, 97.6, 34, .12)])
D['pull'] = build(103, [('path', 100, 101.9, 20, .12), ('path', 101.9, 101.3, 8, .07), ('path', 101.3, 101.7, 6, .08)])
# L14: consolidation and overextension
D['cons'] = build(111, [('path', 100, 101, 10, .1), ('chop', 101.0, 0, 34, .18)])
D['ext'] = build(112, [('path', 100, 100.8, 16, .1), ('path', 100.8, 103.4, 12, .12)])
json.dump(D, open('b3.json', 'w'))
for k, v in D.items():
    r = np.array(v['rsi']); m = np.array(v['macd']); print(k, len(v['c']), 'rsi', r.min().round(0), r.max().round(0), 'macd', m.min().round(2), m.max().round(2))
