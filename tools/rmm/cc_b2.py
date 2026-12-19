import json, sys
sys.path.insert(0, '/home/claude/rmm/build')
from mk_cc import make, render
D = json.load(open('b2.json'))
def sl(d, a, b): return {k: (v[a:b] if isinstance(v, list) else v) for k, v in d.items()}
I, R, G, B, CY, P = '#1F2340', '#C8423B', '#1E8A43', '#2747C9', '#0097A7', '#EC4899'
jobs = []
d6 = sl(D['accept'], 26, 66)
jobs.append(('cc_l6', d6, dict(tag='L6', q=['ACCEPTING OR', 'CHOPPING?'], sub='Price vs. the pink VWAP.', opts=[['Accepting', 150], ['Chopping', 450]], cd=820,
  ans='CHOPPING', only=['e5', 'e8', 'e13', 'e24', 'vwap'], keys=['vwap'], panels=True, legendNote='EMAs + pink VWAP + RSI + MACD · 5-minute',
  B=[[[['→ ', I], ['Price keeps ', I], ['crossing VWAP', R], [' back', I]], [['and forth instead of holding a side.', I]]],
     [[['→ ', I], ['The Rainbow tangles, ', I], ['RSI hugs 50', '#7B3FBF'], [',', I]], [['and ', I], ['MACD goes flat', '#1E66D0'], ['.', I]]],
     [[['→ ', I], ['Chop = ', I], ['patience', R, 1], ['. Wait for price', I]], [['to accept one side.', I]]]]), "function aExtra(u,o){}", 'RMM_L06_ChartCheck.mp4'))
d7 = sl(D['sess'], 44, 60)
extra7 = """function lab(k,t,c,o){const i=N-1,yy=py(D[k][i])+o;x.font='22px PM';const tw=x.measureText(t).width;x.fillStyle=c;rr(bx(i)+12,yy-14,tw+14,28,6);x.fill();x.fillStyle='#fff';x.fillText(t,bx(i)+19,yy+8)}
function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function cy(o){x.save();x.translate(0,o);ln('cyN',N-1,'#00BCD4',4);ln('cyL',N-1,'#00BCD4',4);lab('cyN','NY','#00BCD4',0);lab('cyL','LDN','#00BCD4',0);lab('vwap','PINK','#EC4899',0);x.restore()}
window.qExtra=function(t){cy(0)};
function aExtra(u,o){cy(o);circ(bx(N-1),py(D.cyN[N-1])+o,24,clamp((u-0.9)/0.6,0,1),RED,1)}"""
jobs.append(('cc_l7', d7, dict(tag='L7', q=['WHICH VWAP DID', 'THE RED 5 CROSS?'], sub='Read the labels.', opts=[['Pink', 150], ['NY cyan', 330], ['LDN cyan', 590]], cd=820,
  ans='NY CYAN', only=['e5', 'vwap'], keys=['vwap', 'cyL', 'cyN'], legendNote='Red 5 EMA + pink and cyan VWAPs · 5-minute',
  B=[[[['→ ', I], ['The ', I], ['red 5', R], [' just crossed the ', I], ['NY', CY]], [['session VWAP', CY], [', the lowest line.', I]]],
     [[['→ ', I], ['It\'s still ', I], ['below London and pink', I, 1], ['.', I]], [['A mixed picture = more caution.', I]]],
     [[['→ ', I], ['Each active VWAP is ', I], ['evaluated', G]], [['on its own', G], ['. Always go by the label.', I]]]]), extra7, 'RMM_L07_ChartCheck.mp4'))
d8 = sl(D['lvl'], 12, 31)
extra8 = """function pdh(o){const Y=py(D.PDH)+o;x.save();x.strokeStyle='#FFA500';x.lineWidth=4;x.beginPath();x.moveTo(G.x0+6,Y);x.lineTo(G.x1-40,Y);x.stroke();x.fillStyle='#FFA500';x.fillRect(G.x1-36,Y-15,70,30);x.fillStyle=INK;x.font='22px PM';x.fillText('PDH',G.x1-30,Y+8);x.restore()}
window.qExtra=function(t){pdh(0)};
function aExtra(u,o){pdh(o);const i=N-2;circ(bx(i),py(D.h[i])+o,24,clamp((u-0.9)/0.6,0,1),RED,1)}"""
jobs.append(('cc_l8', d8, dict(tag='L8', q=['ACCEPTANCE OR', 'REJECTION?'], sub='At the previous day high.', opts=[['Acceptance', 150], ['Rejection', 470]], cd=820,
  ans='REJECTION', only=['e5', 'e8', 'e13', 'e24'], keys=['PDH'] and [], legendNote='EMAs + PDH (orange) · 5-minute',
  B=[[[['→ ', I], ['A ', I], ['wick', R], [' poked above the PDH, but', I]], [['the candle ', I], ['closed back below', R], ['.', I]]],
     [[['→ ', I], ['Acceptance needs price to ', I], ['hold', G, 1]], [['beyond the level and build structure.', I]]],
     [[['→ ', I], ['A level is a place to ', I], ['evaluate', G], [',', I]], [['not an automatic target.', I]]]]), extra8, 'RMM_L08_ChartCheck.mp4'))
d9 = sl(D['orib'], 0, 8)
extra9 = """function ib(o){const H=Math.max(...D.h),L=Math.min(...D.l);[[H,'IBH*'],[L,'IBL*']].forEach(([v,t])=>{const Y=py(v)+o;x.save();x.strokeStyle='#1F6B6B';x.lineWidth=4;x.setLineDash([12,8]);x.beginPath();x.moveTo(G.x0+6,Y);x.lineTo(G.x1-40,Y);x.stroke();x.setLineDash([]);x.fillStyle='#1F6B6B';x.fillRect(G.x1-40,Y-15,84,30);x.fillStyle='#fff';x.font='22px PM';x.fillText(t,G.x1-34,Y+8);x.restore()})}
function clock(X,Y){x.save();x.strokeStyle=INK;x.lineWidth=4;x.fillStyle='#fff';x.beginPath();x.arc(X,Y,64,0,7);x.fill();x.stroke();x.fillStyle=INK;x.font='34px PM';x.textAlign='center';x.fillText('10:10',X,Y+12);x.font='22px PH';x.fillText('IB ends 10:30',X,Y+94);x.textAlign='left';x.restore()}
window.qExtra=function(t){ib(0);if(t>4)clock(G.x0+120,G.y0+30)};
function aExtra(u,o){ib(o);clock(G.x0+120,G.y0+30+o)}"""
jobs.append(('cc_l9', d9, dict(tag='L9', q=['IS THE INITIAL', 'BALANCE FINAL?'], sub='New York session, first hour.', opts=[['Yes, use it', 150], ['Not yet', 500]], cd=820,
  ans='NOT YET', only=['e5', 'e8', 'e13'], keys=[], legendNote='Fast EMAs + developing IB · 5-minute',
  B=[[[['→ ', I], ['It\'s ', I], ['10:10', R], ['. The IB window runs', I]], [['until ', I], ['10:30', R], ['.', I]]],
     [[['→ ', I], ['The ', I], ['*', R], [' means the range is ', I], ['still developing', R, 1], ['.', I]]],
     [[['→ ', I], ['Only treat it as final once', I]], [['the window ', I], ['closes', G], ['.', I]]]]), extra9, 'RMM_L09_ChartCheck.mp4'))
mode = sys.argv[1] if len(sys.argv) > 1 else 'stills'
for name, d, cfg, extra, out in jobs:
    p = make(name, d, cfg, extra)
    if mode == 'render': render(p, '/home/claude/rmm/out/' + out)
