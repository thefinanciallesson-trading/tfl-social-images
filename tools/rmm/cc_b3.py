import json, sys
sys.path.insert(0, '/home/claude/rmm/build')
from mk_cc import make, render
D = json.load(open('b3.json'))
def sl(d, a, b): return {k: (v[a:b] if isinstance(v, list) else v) for k, v in d.items()}
I, R, G, B, P, M = '#1F2340', '#C8423B', '#1E8A43', '#2747C9', '#7B3FBF', '#1E66D0'
E = "function aExtra(u,o){}"
jobs = [
 ('cc_l10', sl(D['rsi'], 0, 30), dict(tag='L10', q=['HEALTHY RESET OR', 'WEAKENING?'], sub='Watch RSI in the middle panel.', opts=[['Healthy reset', 150], ['Weakening', 520]], cd=820,
   ans='HEALTHY RESET', keys=['vwap'], panels=True, legendNote='EMAs + both VWAPs + RSI 9 + MACD · 5-minute',
   B=[[[['→ ', I], ['RSI ', P], ['cooled toward 50', P], [' during the', I]], [['pullback, then started to ', I], ['recover', G, 1], ['.', I]]],
      [[['→ ', I], ['The Rainbow stayed organized, and', I]], [['price held above ', I], ['both VWAPs', I, 1], ['.', I]]],
      [[['→ ', I], ['A reset can happen while the trend', I]], [['stays intact. Context, not an order.', I]]]]), E, 'RMM_L10_ChartCheck.mp4'),
 ('cc_l11', sl(D['macd'], 6, 32), dict(tag='L11', q=['MACD: EXPANDING', 'OR CONTRACTING?'], sub='Watch blue vs. orange.', opts=[['Expanding', 150], ['Contracting', 480]], cd=820,
   ans='CONTRACTING', keys=['vwap'], panels=True, legendNote='EMAs + both VWAPs + RSI 9 + MACD 8/21/5 · 5-minute',
   B=[[[['→ ', I], ['Blue and orange are ', I], ['squeezing together', R]], [['as price pulls back.', I]]],
      [[['→ ', I], ['Contraction is a ', I], ['question', I, 1], [', not a reversal.', I]]],
      [[['→ ', I], ['Check the Rainbow and ', I], ['both VWAPs', I, 1], [' for', I]], [['what happens next.', I]]]]), E, 'RMM_L11_ChartCheck.mp4'),
 ('cc_l12', D['ll'], dict(tag='L12', q=['LOOK LEFT: IS THIS', 'PULLBACK NORMAL?'], sub='Compare with the earlier pullbacks.', opts=[['Normal so far', 150], ['Out of character', 520]], cd=820,
   ans='NORMAL SO FAR', keys=['e24', 'vwap'], panels=True, legendNote='EMAs + both VWAPs + RSI 9 + MACD · 5-minute',
   B=[[[['→ ', I], ['Earlier pullbacks held near the ', I], ['black', I, 1]], [['EMA, then the trend continued.', I]]],
      [[['→ ', I], ['This one looks ', I], ['similar so far', G], ['. RSI and', I]], [['MACD cool the same way.', I]]],
      [[['→ ', I], ['Looking left doesn\'t predict. It shows', I]], [['whether behavior is ', I], ['maintained', G, 1], ['.', I]]]]), E, 'RMM_L12_ChartCheck.mp4'),
 ('cc_l13', D['pull'], dict(tag='L13', q=['WHICH ONE', 'IS THIS?'], sub='Trend, pullback or transition?', opts=[['Trend', 150], ['Pullback', 370], ['Transition', 630]], cd=820,
   ans='PULLBACK', keys=['vwap'], panels=True, legendNote='EMAs + both VWAPs + RSI 9 + MACD · 5-minute',
   B=[[[['→ ', I], ['A broader ', I], ['uptrend', G], [' is in place (look left).', I]]],
      [[['→ ', I], ['Fast lines flatten, ', I], ['RSI cools', P], [', ', I], ['MACD contracts', M], ['.', I]]],
      [[['→ ', I], ['The bigger structure and ', I], ['both VWAPs', I, 1]], [['still hold. A retreat inside a trend.', I]]]]), E, 'RMM_L13_ChartCheck.mp4'),
 ('cc_l14', D['ext'], dict(tag='L14', q=['ENGAGE OR', 'BE PATIENT?'], sub='Strong momentum, but where is price?', opts=[['Engage', 150], ['Be patient', 420]], cd=820,
   ans='BE PATIENT', keys=['e24', 'vwap'], panels=True, legendNote='EMAs + both VWAPs + RSI 9 + MACD · 5-minute',
   B=[[[['→ ', I], ['Price is ', I], ['stretched far', R], [' from black, blue,', I]], [['white and both VWAPs.', I]]],
      [[['→ ', I], ['Right direction can still be a ', I], ['poor', R]], [['location', R], ['. Don\'t chase.', I]]],
      [[['→ ', I], ['An extreme RSI is ', I], ['not a reversal', I, 1]], [['signal by itself either.', I]]]]), E, 'RMM_L14_ChartCheck.mp4'),
]
mode = sys.argv[1] if len(sys.argv) > 1 else 'stills'
for name, d, cfg, extra, out in jobs:
    p = make(name, d, cfg, extra)
    if mode == 'render': render(p, '/home/claude/rmm/out/' + out)
