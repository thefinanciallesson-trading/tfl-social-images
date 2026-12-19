import json, sys
sys.path.insert(0, '/home/claude/rmm/build')
from mk_cc import make, render
D = json.load(open('b4all.json'))
def sl(d, a, b): return {k: (v[a:b] if isinstance(v, list) else v) for k, v in d.items()}
I, R, G, B, P, M = '#1F2340', '#C8423B', '#1E8A43', '#2747C9', '#7B3FBF', '#1E66D0'
E = "function aExtra(u,o){}"
LN = 'EMAs + both VWAPs + RSI 9 + MACD · 5-minute'
jobs = [
 ('cc_l15', D['chop'], dict(tag='L15', q=['MEANINGFUL CROSS', 'OR CHOP?'], sub='Watch the red 5 and VWAP.', opts=[['Meaningful', 150], ['Chop', 470]], cd=820,
   ans='CHOP', keys=['vwap'], panels=True, legendNote=LN,
   B=[[[['→ ', I], ['Red crosses VWAP ', I], ['back and forth', R], ['.', I]]],
      [[['→ ', I], ['The Rainbow is ', I], ['tangled', R], [', RSI and MACD', I]], [['sit ', I], ['flat', R], [' near the middle.', I]]],
      [[['→ ', I], ['No substantial move first. A cross here', I]], [['is ', I], ['weak evidence', I, 1], ['.', I]]]]), E, 'RMM_L15_ChartCheck.mp4'),
 ('cc_l16', sl(D['rev'], 8, 54), dict(tag='L16', q=['WHICH STAGE', 'IS THIS?'], sub='Watch the red 5, black 24 and VWAP.', opts=[['Development', 150], ['Confirmation', 520]], cd=820,
   ans='CONFIRMATION', keys=['vwap'], panels=True, legendNote=LN,
   B=[[[['→ ', I], ['Red', R], [' crossed above VWAP first:', I]], [['development', I, 1], ['.', I]]],
      [[['→ ', I], ['Now the ', I], ['black 24', I, 1], [' has crossed the pink', I]], [['Futures VWAP: ', I], ['confirmation', G], ['.', I]]],
      [[['→ ', I], ['More confirmation, usually a later price.', I]], [['Still something to ', I], ['evaluate', I, 1], ['.', I]]]]), E, 'RMM_L16_ChartCheck.mp4'),
 ('cc_l17', sl(D['rev'], 8, 47), dict(tag='L17', q=['WHERE ARE WE IN', 'THE REVERSAL?'], sub='Big move, fading momentum, red, black...', opts=[['Step 2', 150], ['Step 3: red cross', 380], ['Step 4', 760]], cd=900,
   ans='STEP 3: RED CROSS', keys=['vwap'], panels=True, legendNote=LN,
   B=[[[['→ ', I], ['A substantial drop, then ', I], ['fading', I]], [['momentum', I], [': RSI and MACD turned.', I]]],
      [[['→ ', I], ['The ', I], ['red 5', R], [' just crossed VWAP. ', I], ['Black', I, 1]], [['hasn\'t crossed yet.', I]]],
      [[['→ ', I], ['Early opportunity to ', I], ['evaluate', I, 1], [', not a', I]], [['finished reversal.', I]]]]), E, 'RMM_L17_ChartCheck.mp4'),
 ('cc_l18', sl(D['frev'], 0, 44), dict(tag='L18', q=['DEVELOPING', 'OR FAILING?'], sub='The red 5 crossed up. Then what?', opts=[['Developing', 150], ['Failing', 470]], cd=820,
   ans='FAILING', keys=['vwap'], panels=True, legendNote=LN,
   B=[[[['→ ', I], ['Red crossed up, then ', I], ['fell back below', R]], [['VWAP', I], ['. Black never crossed.', I]]],
      [[['→ ', I], ['RSI ', P], ['couldn\'t hold 50', P], ['; MACD rolled over', I]], [['below zero', M], ['.', I]]],
      [[['→ ', I], ['A failed setup is ', I], ['information', I, 1], ['. Stops', I]], [['define risk, and never get widened.', I]]]]), E, 'RMM_L18_ChartCheck.mp4'),
 ('cc_l19', sl(D['pullc'], 0, 33), dict(tag='L19', q=['HEALTHY', 'PULLBACK?'], sub='Watch the red 5 near VWAP.', opts=[['Healthy so far', 150], ['Breaking down', 560]], cd=880,
   ans='HEALTHY SO FAR', keys=['vwap'], panels=True, legendNote=LN,
   B=[[[['→ ', I], ['Established ', I], ['uptrend', G], [', price above', I]], [['both VWAPs', I, 1], ['.', I]]],
      [[['→ ', I], ['Red approached VWAP and ', I], ['curled up', G]], [['without crossing', G], ['.', I]]],
      [[['→ ', I], ['Structure intact. No new black cross', I]], [['needed. Still evaluate, don\'t chase.', I]]]]), E, 'RMM_L19_ChartCheck.mp4'),
 ('cc_l20', sl(D['pbrev'], 0, 41), dict(tag='L20', q=['PULLBACK OR', 'REVERSAL?'], sub='Does structure hold?', opts=[['Pullback', 150], ['Reversal signs', 450]], cd=860,
   ans='REVERSAL SIGNS', keys=['vwap', 'e24'], panels=True, legendNote=LN,
   B=[[[['→ ', I], ['Price made a ', I], ['lower low', R], [' and lost', I]], [['the black EMA', I], ['.', I]]],
      [[['→ ', I], ['Red, then black, crossed ', I], ['below', R]], [['both VWAPs', I, 1], ['.', I]]],
      [[['→ ', I], ['RSI lost 50, MACD below zero. Judge', I]], [['with what you could see ', I], ['then', I, 1], ['.', I]]]]), E, 'RMM_L20_ChartCheck.mp4'),
]
mode = sys.argv[1] if len(sys.argv) > 1 else 'stills'
for name, d, cfg, extra, out in jobs:
    p = make(name, d, cfg, extra)
    if mode == 'render': render(p, '/home/claude/rmm/out/' + out)
