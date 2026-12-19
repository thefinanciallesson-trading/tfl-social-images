import json, sys
sys.path.insert(0, '/home/claude/rmm/build')
from mk_cc import make, render
D = json.load(open('b1all.json'))
def sl(d, a, b): return {k: (v[a:b] if isinstance(v, list) else v) for k, v in d.items()}
I, R, G, B = '#1F2340', '#C8423B', '#1E8A43', '#2747C9'
jobs = []
# ---- L2: has this candle closed?
d2 = sl(D['trend'], 0, 26); n = len(d2['c']); e8 = d2['e8'][n-1]
d2['o'][n-1] = d2['c'][n-2]; d2['c'][n-1] = e8 + .35; d2['h'][n-1] = d2['c'][n-1] + .05; d2['l'][n-1] = d2['o'][n-1] - .1
cfg = dict(tag='L2', q=['HAS THIS CANDLE', 'CLOSED ABOVE?'], sub='Look at the clock.', opts=[['Yes, it closed', 150], ['Not yet', 520]], cd=820,
           ans='NOT YET', only=['e8'], keys=[], legendNote='Orange 8 EMA · 5-minute',
           B=[[[['→ ', I], ['The timer says ', I], ['3:12 left', R]], [['This candle is ', I], ['still forming', R], ['.', I]]],
              [[['→ ', I], ['Above orange ', I], ['right now', I, 1], [' isn\'t a close.', I]], [['It can still change shape.', I]]],
              [[['→ ', I], ['Wait for the 5 minutes to end,', I]], [['then read the ', I], ['completed close', G], ['.', I]]]])
extra = """function timer(X,Y){x.save();x.strokeStyle=INK;x.lineWidth=4;x.fillStyle='#fff';x.beginPath();x.arc(X,Y,62,0,7);x.fill();x.stroke();x.fillStyle=RED;x.globalAlpha=.25;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,56,-Math.PI/2,-Math.PI/2+Math.PI*2*0.36);x.closePath();x.fill();x.globalAlpha=1;x.fillStyle=INK;x.font='36px PM';x.textAlign='center';x.fillText('3:12',X,Y+12);x.font='22px PH';x.fillText('left',X,Y+90);x.textAlign='left';x.restore()}
window.qExtra=function(t){if(t>4.0)timer(bx(N-1)+70,py(D.h[N-1])-110)};
function aExtra(u,o){timer(bx(N-1)+70,py(D.h[N-1])+o-110);circ(bx(N-1),py(D.c[N-1])+o,26,clamp((u-0.9)/0.6,0,1));if(u>1.4){x.fillStyle=RED;x.font='34px PM';x.textAlign='right';x.fillText('STILL FORMING',bx(N-1)-20,py(D.l[N-1])+o+170);x.textAlign='left'}}"""
jobs.append(('cc_l2', d2, cfg, extra, 'RMM_L02_ChartCheck.mp4'))
# ---- L3: which line is the red 5?
d3 = sl(D['turn'], 12, 30)
cfg = dict(tag='L3', q=['WHICH LINE IS', 'THE RED 5 EMA?'], sub='Fast lines only. Pick A, B or C.', opts=[['A', 150], ['B', 330], ['C', 510]], cd=820,
           ans='B', only=['e5', 'e8', 'e13'], keys=['e13'], gray=[['e13', 'A'], ['e5', 'B'], ['e8', 'C']], legendNote='Red 5 · orange 8 · yellow 13 · 5-minute',
           B=[[[['→ ', I], ['The ', I], ['red 5', R], [' looks back the fewest', I]], [['candles, so it ', I], ['hugs price the closest', R, 1], ['.', I]]],
              [[['→ ', I], ['C is the ', I], ['orange 8', '#E07B00'], ['. A is the ', I], ['yellow 13', '#B08A00'], [',', I]], [['the smoothest and slowest.', I]]],
              [[['→ ', I], ['When momentum shifts, ', I], ['red turns first', R], ['.', I]]]])
extra = "function aExtra(u,o){}"
jobs.append(('cc_l3', d3, cfg, extra, 'RMM_L03_ChartCheck.mp4'))
# ---- L4: above or below?
d4 = sl(D['slow'], 15, 66)
cfg = dict(tag='L4', q=['ABOVE OR BELOW', 'THE SLOW LINES?'], sub='Blue 110 and white 250.', opts=[['Above both', 150], ['Between', 450], ['Below both', 700]], cd=820,
           ans='BELOW BOTH', only=['e5', 'e8', 'e13', 'e24', 'e110', 'e250'], keys=['e110', 'e250'], afocus=['e110', 'e250'], legendNote='EMAs · 5-minute',
           B=[[[['→ ', I], ['Price is under the ', I], ['blue 110', B], [' and', I]], [['the ', I], ['white 250', '#777'], ['.', I]]],
              [[['→ ', I], ['The ', I], ['broader background is weak', R, 1], [',', I]], [['even when the fast lines bounce.', I]]],
              [[['→ ', I], ['Overhead blue and white = possible', I]], [['obstacles', R], [', not targets.', I]]]])
extra = "function aExtra(u,o){const i=N-1;if(u>1.2){x.fillStyle=B;x.font='32px PM';x.textAlign='right';x.fillText('BLUE + WHITE ABOVE',bx(i)-10,py(D.e250[i])+o-30);x.textAlign='left'}}".replace("B;", "BLU;")
jobs.append(('cc_l4', d4, cfg, extra, 'RMM_L04_ChartCheck.mp4'))
# ---- L5: spread or squeezed? (with RSI + MACD)
d5 = sl(D['spread'], 26, 64)
cfg = dict(tag='L5', q=['SPREAD OUT', 'OR SQUEEZED?'], sub='Read the Rainbow, RSI and MACD.', opts=[['Spread out', 150], ['Squeezed', 480]], cd=820,
           ans='SQUEEZED', only=['e5', 'e8', 'e13', 'e24'], keys=['e24'], panels=True, mr=.45, legendNote='EMAs + RSI 9 + MACD 8/21/5 · 5-minute',
           B=[[[['→ ', I], ['Look left: the trend ', I], ['spread out', G]], [['then the lines ', I], ['squeezed together', R], ['.', I]]],
              [[['→ ', I], ['RSI drifts around 50', '#7B3FBF'], ['. MACD is', I]], [['flat near zero', '#1E66D0'], [', crossing back and forth.', I]]],
              [[['→ ', I], ['Squeezed = ', I], ['be patient', R, 1], ['. A warning,', I]], [['not an automatic exit.', I]]]])
extra = "function aExtra(u,o){}"
jobs.append(('cc_l5', d5, cfg, extra, 'RMM_L05_ChartCheck.mp4'))
mode = sys.argv[1] if len(sys.argv) > 1 else 'stills'
for name, d, cfg, extra, out in jobs:
    p = make(name, d, cfg, extra)
    if mode == 'render': render(p, '/home/claude/rmm/out/' + out)
