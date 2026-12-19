import json, sys
sys.path.insert(0, '/home/claude/rmm/build')
from mk_cc import make, render
d = json.load(open('cc_l1.json'))
I, R, G = '#1F2340', '#C8423B', '#1E8A43'
cfg = dict(tag='L1', q=['WHICH SETUP', 'IS DEVELOPING?'], sub='Look left first.', opts=[['Reversal', 150], ['Continuation', 400], ['Neither', 720]], cd=820, ans='CONTINUATION', keys=['vwap'],
  B=[[[['→ ', I], ['Look left: an ', I], ['uptrend was already', G]], [['in place', G], [' before this.', I]]],
     [[['→ ', I], ['Price ', I], ['pulled back', R], [' toward the NY', I]], [['VWAP, and the trend structure held.', I]]],
     [[['→ ', I], ['Momentum is ', I], ['returning', G, 1], ['. A setup to', I]], [['evaluate, not an automatic entry.', I]]]])
extra = """function aExtra(u,o){const a1=clamp((u-0.9)/0.6,0,1);if(a1>0){x.save();x.globalAlpha=a1;x.fillStyle=GRN;x.font='34px PM';x.fillText('TREND IN PLACE',bx(4),py(D.h[20])+o-40);x.restore()}
circ(bx(30),py(D.l[30])+o+20,34,clamp((u-1.6)/0.6,0,1),RED,1.2);if(u>2.1){x.fillStyle=RED;x.font='34px PM';x.textAlign='center';x.fillText('PULLBACK',bx(30),py(D.l[30])+o+110);x.textAlign='left'}}"""
p = make('cc_l1n', d, cfg, extra)
if len(sys.argv) > 1: render(p, '/home/claude/rmm/out/RMM_L01_ChartCheck.mp4')
