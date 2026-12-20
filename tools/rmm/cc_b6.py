import json, sys
sys.path.insert(0, '/home/claude/rmm/build')
from mk_cc import make, render
D = json.load(open('b6all.json'))
def sl(d, a, b): return {k: (v[a:b] if isinstance(v, list) else v) for k, v in d.items()}
I, R, G = '#1F2340', '#C8423B', '#1E8A43'
v = D['full_b']; B1 = next(i for i in range(41, 60) if v['c'][i] > v['e8'][i])
job = ('cc_l29', sl(v, 0, B1 + 1), dict(tag='L29', q=['BODY CLOSED ABOVE', 'ORANGE. NOW WHAT?'], sub='You\'re short, in profit. Look left.', opts=[['Exit everything', 150], ['Reassess', 560]], cd=880,
   ans='REASSESS', keys=['vwap'], panels=True, legendNote='EMAs + both VWAPs + RSI 9 + MACD · 5-minute',
   B=[[[['→ ', I], ['A body beyond orange = ', I], ['reassessment', I, 1]], [['point', I], [', not an automatic full exit.', I]]],
      [[['→ ', I], ['Black is still below ', I], ['both VWAPs', I, 1], [';', I]], [['the pullback is shallow so far.', I]]],
      [[['→ ', I], ['Partials, exit or a protected remainder:', I]], [['decide by ', I], ['your plan', G], [', not hindsight.', I]]]]), "function aExtra(u,o){}", 'RMM_L29_ChartCheck.mp4')
p = make(job[0], job[1], job[2], job[3])
if len(sys.argv) > 1: render(p, '/home/claude/rmm/out/' + job[4])
