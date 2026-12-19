import json, sys
sys.path.insert(0, '/home/claude/rmm/build')
from mk_cc import make, render
D = json.load(open('b5all.json'))
def sl(d, a, b): return {k: (v[a:b] if isinstance(v, list) else v) for k, v in d.items()}
I, R, G, B, P, M = '#1F2340', '#C8423B', '#1E8A43', '#2747C9', '#7B3FBF', '#1E66D0'
E = "function aExtra(u,o){}"
LN = 'EMAs + both VWAPs + RSI 9 + MACD · 5-minute'
def cfg(tag, q, sub, opts, ans, B, cd=820, keys=['vwap']): return dict(tag=tag, q=q, sub=sub, opts=opts, cd=cd, ans=ans, keys=keys, panels=True, legendNote=LN, B=B)
d28 = sl(D['klr_b'], 0, 31); d28['PDL'] = 200 - (max(D['klr']['h'][14:24]) + 0.02)
extra28 = """function pdl(o){const Y=py(D.PDL)+o;x.save();x.strokeStyle='#FFA500';x.lineWidth=4;x.beginPath();x.moveTo(G.x0+6,Y);x.lineTo(G.x1-40,Y);x.stroke();x.fillStyle='#FFA500';x.fillRect(G.x1-36,Y-15,70,30);x.fillStyle=INK;x.font='22px PM';x.fillText('PDL',G.x1-30,Y+8);x.restore()}
window.qExtra=function(t){pdl(0)};
function aExtra(u,o){pdl(o)}"""
d27 = sl(D['fcont'], 0, 38); d27['STOP'] = min(D['fcont']['l'][22:38]) - 0.22
extra27 = extra28.replace('pdl','stp').replace('D.PDL','D.STOP').replace("'#FFA500'","'#C8423B'").replace("'PDL'","'STOP'").replace("x.fillStyle=INK;x.font","x.fillStyle='#fff';x.font").replace('fillRect(G.x1-36,Y-15,70,30)','fillRect(G.x0+14,Y+6,84,30)').replace('fillText(\'STOP\',G.x1-30','fillText(\'STOP\',G.x0+22').replace("x.lineWidth=4;","x.lineWidth=4;x.setLineDash([12,8]);").replace("G.x0+22,Y+8","G.x0+22,Y+29")
jobs = [
 ('cc_l21', sl(D['mng_b'], 0, 37), cfg('L21', ['IS THIS DOWNTREND', 'STILL INTACT?'], 'You\'re short. Look left.', [['Intact so far', 150], ['Broken', 520]], 'INTACT SO FAR',
   [[[['→ ', I], ['Rainbow ', I], ['spread out, pointing down', G], ['.', I]]],
    [[['→ ', I], ['Price below black, blue, white and', I]], [['both VWAPs', I, 1], ['. Lower highs intact.', I]]],
    [[['→ ', I], ['RSI and MACD still bearish. Questions,', I]], [['not exit rules', I, 1], ['.', I]]]], cd=880), E, 'RMM_L21_ChartCheck.mp4'),
 ('cc_l22', sl(D['wick_b'], 0, 17), cfg('L22', ['WICK OR', 'BODY?'], 'Short trade. Watch the orange 8 EMA.', [['Wick', 150], ['Body', 400]], 'WICK',
   [[[['→ ', I], ['The last candle ', I], ['wicked above', R], [' orange', I]], [['but ', I], ['closed back below', G], [' it.', I]]],
    [[['→ ', I], ['Rainbow still spread, pointing down.', I]], [['Structure intact.', I]]],
    [[['→ ', I], ['A wick alone doesn\'t justify an exit.', I]], [['A body above orange = ', I], ['reassess', I, 1], ['.', I]]]]), E, 'RMM_L22_ChartCheck.mp4'),
 ('cc_l23', sl(D['lvl3_b'], 0, 35), cfg('L23', ['WHICH LEVEL', 'IS THIS?'], 'Short trade. How serious is the weakness?', [['Level 1', 150], ['Level 2', 380], ['Level 3', 610]], 'LEVEL 2',
   [[[['→ ', I], ['Candle ', I], ['bodies closed above orange', R], ['.', I]]],
    [[['→ ', I], ['Fast EMAs ', I], ['compress', R], ['; black, blue and white', I]], [['still aligned. VWAPs still above price.', I]]],
    [[['→ ', I], ['A ', I], ['developing pullback', I, 1], ['. Exit, partials or a', I]], [['protected remainder, per your plan.', I]]]], cd=880), E, 'RMM_L23_ChartCheck.mp4'),
 ('cc_l24', sl(D['blk_b'], 0, 38), cfg('L24', ['IS BLACK', 'HOLDING?'], 'Downtrend. Price rallied toward the black 24.', [['Holding so far', 150], ['Failing', 560]], 'HOLDING SO FAR', 
   [[[['→ ', I], ['The rally reached ', I], ['black', I, 1], [', stayed below,', I]], [['and turned down', G], ['.', I]]],
    [[['→ ', I], ['Blue and white stayed aligned. Price', I]], [['still below ', I], ['both VWAPs', I, 1], ['.', I]]],
    [[['→ ', I], ['Black is ', I], ['not guaranteed', R], ['. Your stop', I]], [['still applies.', I]]]], cd=880, keys=['vwap', 'e24']), E, 'RMM_L24_ChartCheck.mp4'),
 ('cc_l25', sl(D['pbrev_b'], 0, 38), cfg('L25', ['CURL OR', 'CROSS?'], 'Short trade. Watch the red 5 and VWAP.', [['Curl away', 150], ['Cross', 470]], 'CROSS',
   [[[['→ ', I], ['Red crossed ', I], ['above', R], [' pink and cyan', I]], [['VWAPs on a completed candle', I], ['.', I]]],
    [[['→ ', I], ['Then ', I], ['black', I, 1], [' crossed too: more evidence', I]], [['of a change in direction.', I]]],
    [[['→ ', I], ['Concern, not certainty. Judge with', I]], [['what you can see ', I], ['now', I, 1], ['.', I]]]]), E, 'RMM_L25_ChartCheck.mp4'),
 ('cc_l26', sl(D['fcont_b'], 0, 43), cfg('L26', ['STILL JUST A', 'PULLBACK?'], 'Short trade after a bounce.', [['Still a pullback', 150], ['Structure broke', 560]], 'STRUCTURE BROKE',
   [[[['→ ', I], ['The bounce made a ', I], ['higher low', R], [', not', I]], [['a new low.', I]]],
    [[['→ ', I], ['Price got back above ', I], ['black', I, 1], [' and red', I]], [['crossed above ', I], ['both VWAPs', I, 1], ['.', I]]],
    [[['→ ', I], ['Holding was wrong here. The stop', I]], [['defined the risk.', I]]]], cd=920), E, 'RMM_L26_ChartCheck.mp4'),
 ('cc_l27', d27, cfg('L27', ['THE TRADE TURNED.', 'WIDEN THE STOP?'], 'Long trade, price falling toward your stop.', [['Widen it', 150], ['Never widen', 440]], 'NEVER WIDEN',
   [[[['→ ', I], ['A stop can move ', I], ['in your favor', G], [' only.', I]]],
    [[['→ ', I], ['Widening it to stay in ', I], ['raises the risk', R]], [['you planned for.', I]]],
    [[['→ ', I], ['If it\'s hit, that\'s ', I], ['information', I, 1], ['. Bias can', I]], [['stay; the position doesn\'t have to.', I]]]], cd=880), extra27, 'RMM_L27_ChartCheck.mp4'),
 ('cc_l28', d28, cfg('L28', ['BREAK OR', 'BOUNCE?'], 'Short trade at the previous day low.', [['Break', 150], ['Bounce', 420]], 'BOUNCE',
   [[[['→ ', I], ['Price stalled at the ', I], ['PDL', '#D98200', 1], [' and', I]], [['couldn\'t hold below it', R], ['.', I]]],
    [[['→ ', I], ['Red is heading back toward ', I], ['VWAP', I, 1], [';', I]], [['momentum is fading.', I]]],
    [[['→ ', I], ['Plan for a level ', I], ['before', I, 1], [' price gets there:', I]], [['partials or reassess.', I]]]]), extra28, 'RMM_L28_ChartCheck.mp4'),
]
mode = sys.argv[1] if len(sys.argv) > 1 else 'stills'
for name, d, c, extra, out in jobs:
    p = make(name, d, c, extra)
    if mode == 'render': render(p, '/home/claude/rmm/out/' + out)
