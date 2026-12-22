# Specs for the 30 Rainbow Momentum Method vertical shorts (TikTok / Instagram, her personal page).
import json
A = json.load(open('/home/claude/rmm/shorts/alldata.json'))
RED, GRN, INK, PINK, CYAN, BLU, ORG, PUR, GOLD = '#C8423B', '#1E8A43', '#1F2340', '#EC4899', '#00BCD4', '#2747C9', '#D9720B', '#7B3FBF', '#C77800'

def first(cond, rng):
    for i in rng:
        if cond(i): return i
    return None
def argmax(f, rng): return max(rng, key=f)
def argmin(f, rng): return min(rng, key=f)

def L(i, k): return {'i': i, 'k': k}
def lab(tx, to=None, col=RED, **kw): d = {'t': 'lab', 'tx': tx, 'col': col}; d.update(kw); d['to'] = to; return d
def circ(i, k, tx=None, col=RED, r=55, **kw): d = {'t': 'circ', 'i': i, 'k': k, 'r': r, 'col': col, 'tx': tx}; d.update(kw); return d
def brk(i, k1, k2, tx=None, col=INK, side=-1): return {'t': 'brk', 'i': i, 'k1': k1, 'k2': k2, 'tx': tx, 'col': col, 'side': side}
def stk(l1, l2='', bg='#FFDD45', w=300, h=140): return {'t': 'stk', 'l1': l1, 'l2': l2, 'bg': bg, 'w': w, 'h': h}
def lvl(pill, col=GOLD, dash=None, **kw): d = {'t': 'lvl', 'pill': pill, 'col': col, 'dash': dash}; d.update(kw); return d
def shade(k1, k2, a, b, col=GRN): return {'t': 'shade', 'k1': k1, 'k2': k2, 'a': a, 'b': b, 'col': col}
def box(a, b, tx, col=INK): return {'t': 'box', 'a': a, 'b': b, 'tx': tx, 'col': col}
def hook(d, t1, t2, **kw): s = {'hook': True, 'd': d, 't1': t1, 't2': t2, 'grow': True}; s.update(kw); return s
def sc(d, head, title, anns, **kw): s = {'d': d, 'head': head, 'title': title, 'anns': anns}; s.update(kw); return s
def cta(sum_): return {'cta': True, 'sum': sum_}

S = {}

# ---------- derived indices ----------
D = A['sess']
cyL0 = first(lambda i: D['cyL'][i] is not None, range(len(D['c'])))
cyN0 = first(lambda i: D['cyN'][i] is not None, range(len(D['c'])))
agree = first(lambda i: D['cyN'][i] is not None and D['l'][i] > max(D['vwap'][i], D['cyN'][i]), range(cyN0 + 3, len(D['c'])))
disag = first(lambda i: D['cyN'][i] is not None and D['cyN'][i] < D['c'][i] < D['vwap'][i], range(cyN0 + 3, len(D['c'])))
D = A['lvl']; P = D['PDH']
lwick = first(lambda i: D['h'][i] > P and D['c'][i] < P, range(5, len(D['c'])))
lacc = first(lambda i: all(D['c'][j] > P for j in range(i, min(i + 3, len(D['c'])))), range((lwick or 5) + 1, len(D['c'])))
D = A['orib']; IBH = max(D['h'][0:12]); IBL = min(D['l'][0:12])
ibrk = first(lambda i: D['c'][i] > IBH, range(12, len(D['c'])))
D = A['rsi']; rmax = argmax(lambda i: D['rsi'][i], range(5, len(D['c']) - 8)); rup = first(lambda i: D['rsi'][i] > 58, range(15, len(D['c'])))
rres = argmin(lambda i: D['rsi'][i], range(rmax + 1, min(rmax + 14, len(D['c']))))
D = A['macd']; gap = [D['macd'][i] - D['macds'][i] for i in range(len(D['c']))]
mexp = argmax(lambda i: gap[i], range(17, 31))
mcon = argmin(lambda i: abs(gap[i]), range(mexp + 1, 32))
mx = 33
D = A['ll']; llpb = argmin(lambda i: D['l'][i] - D['e24'][i], range(14, 38))
D = A['pullc']; pb = argmin(lambda i: D['l'][i], range(22, 40))
curl = argmin(lambda i: D['e5'][i] - D['vwap'][i], range(20, len(D['c'])))
D = A['pbrev']; pbll = first(lambda i: D['c'][i] < D['e24'][i], range(23, len(D['c'])))
def wb(D, s=18):
    w = first(lambda i: D['l'][i] < D['e8'][i] and D['c'][i] > D['e8'][i] and D['o'][i] > D['e8'][i], range(s, len(D['c'])))
    b = first(lambda i: D['c'][i] < D['e8'][i], range((w or s) + 1, len(D['c'])))
    return w, b
wkI, bdI = wb(A['wick'])
D = A['lvl3']; l1, l2 = wb(D); l3 = first(lambda i: D['c'][i] < D['e24'][i], range((l2 or 20) + 1, len(D['c'])))
D = A['blk']; touch = argmin(lambda i: abs(D['l'][i] - D['e24'][i]), range(24, 42))
D = A['fcont']; fpk = argmax(lambda i: D['h'][i], range(25, 36)); fb = argmax(lambda i: D['h'][i], range(fpk + 3, 42))
D = A['trail']
sw = [i for i in range(14, len(D['c']) - 2) if D['l'][i] == min(D['l'][i - 2:i + 3])][:3]
P1 = max(A['klc']['h'][14:23]) + 0.02; P2 = max(A['klr']['h'][14:24]) + 0.02
krt = argmax(lambda i: A['klr']['h'][i], range(14, 30))
D = A['full']; W = D['W']; fbody = first(lambda i: D['c'][i] < D['e8'][i], range(W + 1, len(D['c']))); fpk2 = argmax(lambda i: D['h'][i], range(fbody + 2, len(D['c'])))
D = A['frev']
print(dict(cyL0=cyL0, cyN0=cyN0, agree=agree, disag=disag, lwick=lwick, lacc=lacc, ibrk=ibrk, rmax=rmax, rup=rup, rres=rres, mexp=mexp, mcon=mcon, llpb=llpb, pb=pb, curl=curl, pbll=pbll, wkI=wkI, bdI=bdI, l1=l1, l2=l2, l3=l3, touch=touch, fpk=fpk, fb=fb, sw=sw, krt=krt, W=W, fbody=fbody, fpk2=fpk2))

# ---------- lessons ----------
S[1] = dict(lines=["Six EMAs. Two VWAPs. One rainbow.",
  "The Rainbow Momentum Method looks for two things: a reversal after a big move, or a continuation after a pullback.",
  "Momentum develops when the red 5 EMA crosses VWAP. Direction confirms when the black 24 crosses too.",
  "And when the rainbow is squeezed and tangled? You wait. Patience is the method.",
  "Watch the full Lesson 1 on YouTube at The Financial Lesson."],
 scenes=[hook('rev', 'SIX EMAs + TWO VWAPs', 'ONE RAINBOW'),
  sc('rev', '1 · TWO SETUPS', 'REVERSAL OR CONTINUATION', [lab('reversal: a new direction\nafter a big move', L(44, 'e5'), GRN), lab('continuation: after\na pullback', L(67, 'l'), BLU)]),
  sc('rev', '2 · THE CROSSOVERS', 'RED, THEN BLACK', [circ(44, 'vwap', 'red 5 EMA crosses VWAP', RED, 45), circ(50, 'vwap', 'black 24 EMA confirms', INK, 45)], rng=[20, 62]),
  sc('chop', '3 · PATIENCE', 'TANGLED? WAIT.', [circ(22, 'e13', 'EMAs squeezed + tangled', RED, 95), stk('WAIT', 'patience is the method')]),
  cta('REVERSAL · CONTINUATION · PATIENCE')])

S[2] = dict(lines=["A wick shows where price went. The close shows where it settled.",
  "Every five-minute candle has four prices: open, high, low and close.",
  "While the five minutes run, the candle is still forming. It can change shape again and again.",
  "Only the completed close is final. That's why this method cares about the close, not the wick.",
  "Watch the full Lesson 2 on YouTube at The Financial Lesson."],
 scenes=[hook('rev', 'WICK vs CLOSE', 'ONE CANDLE', rng=[58, 70], pad=0.12),
  sc('rev', '1 · FOUR PRICES', 'OPEN · HIGH · LOW · CLOSE', [lab('high', L(67, 'h'), GRN, size=40), lab('open', L(67, 'o'), INK, size=40), lab('close', L(67, 'c'), INK, size=40), lab('low', L(67, 'l'), RED, size=40)], rng=[58, 70], show=67, pad=0.12),
  sc('rev', '2 · STILL FORMING', 'NOT DONE YET', [lab('still forming:\nit can change shape', L(68, 'c'), RED)], rng=[58, 70], show=68, grow=True, grow0=67, growT=4.5, pad=0.12),
  sc('rev', '3 · THE CLOSE', 'ONLY THE CLOSE IS FINAL', [lab('wick: where price went', L(67, 'l'), RED), lab('close: where it settled', L(67, 'c'), GRN)], rng=[58, 70], show=67, pad=0.12),
  cta('OPEN · HIGH · LOW · CLOSE')])

S[3] = dict(lines=["Red, orange, yellow: the fast side of the rainbow.",
  "The red 5 EMA hugs price. It's usually the first to turn when momentum shifts.",
  "The orange 8 EMA is your main reference for taking profits and reassessing a trade.",
  "The yellow 13 shows short-term order. Red over orange over yellow means the fast EMAs are stacked up.",
  "Watch the full Lesson 3 on YouTube at The Financial Lesson."],
 scenes=[hook('turn', 'RED · ORANGE · YELLOW', 'THE FAST EMAs', focus=['e5', 'e8', 'e13', 'vwap', 'cy']),
  sc('turn', '1 · RED 5 EMA', 'FIRST TO TURN', [lab('red 5 EMA turns first', L(33, 'e5'), RED)], focus=['e5', 'e8', 'e13', 'vwap', 'cy']),
  sc('turn', '2 · ORANGE 8 EMA', 'MANAGE THE TRADE', [lab('orange 8 EMA:\ntake profits or reassess', L(22, 'e8'), ORG)], focus=['e5', 'e8', 'e13', 'vwap', 'cy']),
  sc('turn', '3 · YELLOW 13 EMA', 'SHORT-TERM ORDER', [brk(20, 'e5', 'e13', 'red over orange over yellow\n= stacked up', GRN)], focus=['e5', 'e8', 'e13', 'vwap', 'cy']),
  cta('RED · ORANGE · YELLOW')])

S[4] = dict(lines=["The fast EMAs show the moment. The slow EMAs show the bigger picture.",
  "The black 24 EMA is your intermediate direction. Sloping down with price below it? Direction is down.",
  "The blue 110 and white 250 show the broader trend, roughly nine and twenty-one hours of five-minute candles.",
  "Price moving toward them? They can act as obstacles. Places to pay attention, not targets.",
  "Watch the full Lesson 4 on YouTube at The Financial Lesson."],
 scenes=[hook('slow', 'BLACK · BLUE · WHITE', 'THE SLOW EMAs', focus=['e24', 'e110', 'e250', 'vwap', 'cy']),
  sc('slow', '1 · BLACK 24 EMA', 'INTERMEDIATE DIRECTION', [lab('black 24 EMA sloping down,\nprice below it', L(40, 'e24'), INK)], focus=['e24', 'e110', 'e250', 'vwap', 'cy']),
  sc('slow', '2 · BLUE 110 + WHITE 250', 'THE BIGGER PICTURE', [lab('blue 110 EMA', L(70, 'e110'), BLU), lab('white 250 EMA', L(85, 'e250'), '#666666')], focus=['e24', 'e110', 'e250', 'vwap', 'cy']),
  sc('slow', '3 · OBSTACLES', 'PAY ATTENTION HERE', [circ(100, 'e110', 'price near blue + white:\na possible obstacle', BLU, 55)]),
  cta('DIRECTION · BIGGER PICTURE · OBSTACLES')])

S[5] = dict(lines=["Stop staring at one EMA. Read all six together.",
  "Fast EMAs on top, slow EMAs below. The trend is organized.",
  "EMAs spreading apart? Momentum is healthy.",
  "EMAs squeeze and tangle? The market is undecided. A warning, not a signal.",
  "Order, slope, separation. Watch the full Lesson 5 on YouTube at The Financial Lesson."],
 scenes=[hook('spread', 'STOP READING', 'ONE EMA', rng=[0, 37]),
  sc('spread', '1 · ORDER', 'STACKED IN ORDER', [lab('fast EMAs (5, 8, 13)', L(25, 'e8'), GRN), brk(34, 'e24', 'e250', 'slow EMAs\n24 · 110 · 250', INK, side=1), stk('ORGANIZED', 'trend', w=250, h=125)], rng=[0, 37], show=34),
  sc('spread', '2 · SEPARATION', 'SPREADING APART', [shade('e5', 'e24', 6, 34), brk(26, 'e5', 'e24', None, GRN), lab('space between the EMAs\n= healthy momentum', L(20, 'e13'), GRN)], rng=[0, 37], show=34),
  sc('spread', '3 · COMPRESSION', 'SQUEEZE + TANGLE', [circ(54, 'e13', 'EMAs squeezed + tangled\n= undecided', RED, 100), stk('A WARNING', 'not a signal')], grow=True, grow0=36, growT=2.2),
  cta('ORDER · SLOPE · SEPARATION')])

S[6] = dict(lines=["The pink line on every chart? That's the Futures VWAP.",
  "It's the session's average price, weighted by volume. Think of it as fair value for the day.",
  "Price holding above it is bullish evidence. Holding below it is bearish evidence. Evidence, not a signal.",
  "Price chopping back and forth across it? That's a reason for patience.",
  "Watch the full Lesson 6 on YouTube at The Financial Lesson."],
 scenes=[hook('accept', 'THE PINK LINE', 'FUTURES VWAP'),
  sc('accept', '1 · FAIR VALUE', 'VOLUME-WEIGHTED AVERAGE', [lab('Futures VWAP =\nthe session average price', L(30, 'vwap'), PINK)]),
  sc('accept', '2 · ABOVE OR BELOW', 'EVIDENCE, NOT A SIGNAL', [lab('holding above it\n= bullish evidence', L(25, 'l'), GRN)], show=40),
  sc('accept', '3 · CHOP', 'BACK AND FORTH', [circ(48, 'vwap', 'crossing back and forth\n= be patient', PINK, 90)]),
  cta('ABOVE · BELOW · CHOP')])

S[7] = dict(lines=["One pink line, three cyan lines: Asia, London and New York.",
  "Each cyan VWAP starts at its own session's open and uses only that session's trading.",
  "When the session VWAP and the Futures VWAP agree, that can support your read.",
  "When they disagree, it calls for more analysis, not an automatic entry.",
  "Watch the full Lesson 7 on YouTube at The Financial Lesson."],
 scenes=[hook('sess', 'PINK + CYAN', 'SESSION VWAPs', extra=[{'k': 'cyL', 'lab': 'LDN VWAP'}]),
  sc('sess', '1 · ONE PER SESSION', 'ITS OWN START', [lab('London VWAP starts\nat the London open', L(cyL0 + 2, 'cyL'), '#0E8FA3'), lab('NY VWAP starts at 9:30', L(cyN0 + 2, 'cy'), '#0E8FA3')], extra=[{'k': 'cyL', 'lab': 'LDN VWAP'}]),
  sc('sess', '2 · AGREE', 'BOTH SUPPORT THE READ', [lab('below pink AND\nLondon cyan = they agree', L(50, 'c'), INK)], extra=[{'k': 'cyL', 'lab': 'LDN VWAP'}]),
  sc('sess', '3 · DISAGREE', 'MORE ANALYSIS', [lab('above NY VWAP,\nbelow Futures VWAP', L(disag, 'c'), RED)], extra=[{'k': 'cyL', 'lab': 'LDN VWAP'}]),
  cta('ASIA · LONDON · NEW YORK')])

PD = {'src': 'lvl', 'key': 'PDH'}
S[8] = dict(lines=["Price remembers where it mattered before.",
  "Previous day high and low, previous week, overnight range, value area. These are key levels.",
  "At a level, price either rejects and turns away, or accepts and holds beyond it.",
  "A wick through a level isn't acceptance. Closes that hold are.",
  "Watch the full Lesson 8 on YouTube at The Financial Lesson."],
 scenes=[hook('lvl', 'PRICE REMEMBERS', 'KEY LEVELS', anns=[lvl('PDH', **PD)]),
  sc('lvl', '1 · THE LEVELS', 'PDH · PDL · ONH · VAH', [lvl('PDH', **PD), lab('previous day high (PDH)', {'i': 12, 'v': P}, GOLD)]),
  sc('lvl', '2 · REJECT OR ACCEPT', 'TWO OUTCOMES', [lvl('PDH', **PD), lab('rejection: tests it\nand turns away', L(lwick, 'h'), RED)], show=lwick + 4),
  sc('lvl', '3 · ACCEPTANCE', 'CLOSES THAT HOLD', [lvl('PDH', **PD), lab("a wick above isn't acceptance", L(lwick, 'h'), RED), lab('closes holding above\n= acceptance', L(lacc + 1, 'c'), GRN)]),
  cta('REJECTION · ACCEPTANCE')])

S[9] = dict(lines=["The first minutes of a session draw two maps.",
  "The opening range is the high and low of the first 15 minutes.",
  "The initial balance is the high and low of the first 60 minutes.",
  "Neither is final until its window closes. After that, watch for a breakout that holds, or one that fails.",
  "Watch the full Lesson 9 on YouTube at The Financial Lesson."],
 scenes=[hook('orib', 'THE FIRST HOUR', 'TWO MAPS'),
  sc('orib', '1 · OPENING RANGE', 'FIRST 15 MINUTES', [box(0, 3, 'first 15 min\n(3 candles)', INK), lvl('ORH', INK, None, src='orib', calc='hi', a=0, b=3), lvl('ORL', INK, None, src='orib', calc='lo', a=0, b=3)], rng=[0, 16], pad=0.2),
  sc('orib', '2 · INITIAL BALANCE', 'FIRST 60 MINUTES', [box(0, 12, 'first 60 min\n(12 candles)', '#1F6B6B'), lvl('IBH', '#1F6B6B', [12, 8], src='orib', calc='hi', a=0, b=12), lvl('IBL', '#1F6B6B', [12, 8], src='orib', calc='lo', a=0, b=12)], rng=[0, 16], pad=0.2),
  sc('orib', '3 · AFTER IT LOCKS', 'HOLD OR FAIL?', [lvl('IBH', '#1F6B6B', [12, 8], src='orib', calc='hi', a=0, b=12), lvl('IBL', '#1F6B6B', [12, 8], src='orib', calc='lo', a=0, b=12), lab('breakout above IBH:\ndoes it hold?', L(ibrk, 'c'), GRN)]),
  cta('OPENING RANGE · INITIAL BALANCE')])

S[10] = dict(lines=["69, 50 and 31: the three RSI levels in this method.",
  "Above 50, bullish momentum has the edge. Below 50, bearish momentum does.",
  "In a strong trend, RSI can hit 69 again and again. That's not an automatic sell.",
  "A healthy pullback cools RSI toward 50, then it recovers. Weakness is when it can't.",
  "Watch the full Lesson 10 on YouTube at The Financial Lesson."],
 scenes=[hook('rsi', '69 · 50 · 31', 'RSI LEVELS', panels='rsi'),
  sc('rsi', '1 · THE 50 LINE', 'WHO HAS THE EDGE?', [lab('RSI above 50\n= bullish edge', L(rup, 'rsi'), PUR)], panels='rsi'),
  sc('rsi', '2 · 69 AGAIN AND AGAIN', 'NOT AN AUTO SELL', [lab('RSI at 69 in a strong trend', L(rmax, 'rsi'), PUR)], panels='rsi'),
  sc('rsi', '3 · THE RESET', 'COOLS, THEN RECOVERS', [lab('cools toward 50,\nthen recovers', L(rres, 'rsi'), GRN)], panels='rsi'),
  cta('RSI 9 · 69 · 50 · 31')])

S[11] = dict(lines=["MACD 8, 21, 5: watch the space, not just the cross.",
  "Blue and orange spreading apart? Momentum is expanding.",
  "Squeezing together? Momentum is contracting. That's a question, not an answer.",
  "A quick cross against the trend during a pullback doesn't establish a reversal on its own.",
  "Watch the full Lesson 11 on YouTube at The Financial Lesson."],
 scenes=[hook('macd', 'MACD 8 · 21 · 5', 'WATCH THE SPACE', panels='macd'),
  sc('macd', '1 · EXPANDING', 'SPREADING APART', [lab('blue + orange spreading\n= expanding', L(mexp, 'macd'), BLU)], panels='macd', show=mexp + 3),
  sc('macd', '2 · CONTRACTING', 'A QUESTION, NOT AN ANSWER', [lab('squeezing together\n= contracting', L(mcon, 'macd'), ORG)], panels='macd', show=mcon + 2),
  sc('macd', '3 · ONE CROSS', 'NOT A REVERSAL ALONE', [lab("a quick cross isn't\na reversal on its own", L(mx, 'macds'), RED), stk('CONTEXT', 'rainbow + VWAPs')], panels='macd', show=45),
  cta('EXPANDING · CONTRACTING')])

S[12] = dict(lines=["Trading is like driving, except you can only look left.",
  "How big is this trend? How deep were the earlier pullbacks?",
  "Which lines did price respect last time: the yellow EMA, the black EMA, or a VWAP?",
  "Looking left doesn't predict. It tells you if the market is keeping its behavior.",
  "Watch the full Lesson 12 on YouTube at The Financial Lesson."],
 scenes=[hook('ll', 'YOU CAN ONLY', 'LOOK LEFT', show=40, hide=40),
  sc('ll', '1 · THE TREND', 'HOW BIG? HOW DEEP?', [lab('how big is this trend?', L(30, 'h'), INK), lab('how deep was the pullback?', L(llpb, 'l'), RED)], show=40, hide=40),
  sc('ll', '2 · WHAT HELD', 'WHICH LINE HELD?', [lab('earlier pullback held\nnear the black EMA', L(llpb, 'e24'), INK)], show=40, hide=40),
  sc('ll', '3 · NO PREDICTIONS', 'KEEPING ITS BEHAVIOR?', [lab('same behavior so far?', L(40, 'c'), GRN), stk('NO PREDICTIONS', 'just behavior', w=320)], show=40, hide=40),
  cta('LOOK LEFT FIRST')])

S[13] = dict(lines=["Environment first. Crossover second.",
  "An established trend: rainbow stacked, price above both VWAPs, RSI mostly above 50.",
  "A pullback: the fast EMAs flatten while the bigger structure holds.",
  "A transition: one trend loses control and a new one starts. That's where crossovers matter most.",
  "Watch the full Lesson 13 on YouTube at The Financial Lesson."],
 scenes=[hook('bull', 'ENVIRONMENT FIRST', 'CROSSOVER SECOND'),
  sc('bull', '1 · TREND', 'ESTABLISHED TREND', [lab('stacked rainbow,\nabove both VWAPs', L(28, 'e13'), GRN)]),
  sc('pull', '2 · PULLBACK', 'FAST EMAs FLATTEN', [lab('fast EMAs flatten,\nstructure holds', L(27, 'e8'), ORG)]),
  sc('rev', '3 · TRANSITION', 'A NEW DIRECTION', [circ(44, 'vwap', 'crossovers matter\nmost here', RED, 55)], rng=[20, 62]),
  cta('TREND · PULLBACK · TRANSITION')])

S[14] = dict(lines=["A no-trade decision is still a decision.",
  "Overlapping candles, a tangled rainbow, price crossing both VWAPs again and again: that's consolidation.",
  "Strong momentum but price stretched far from the black EMA and VWAP? That's overextension. Don't chase.",
  "News coming, unclear risk, limits reached: all reasons to sit out.",
  "Watch the full Lesson 14 on YouTube at The Financial Lesson."],
 scenes=[hook('cons', 'NO TRADE', 'IS A DECISION'),
  sc('cons', '1 · CONSOLIDATION', 'TANGLED + OVERLAPPING', [circ(32, 'vwap', 'crossing both VWAPs\nagain and again', RED, 95)]),
  sc('ext', '2 · OVEREXTENSION', "DON'T CHASE", [brk(27, 'c', 'e24', 'stretched far from\nthe black EMA + VWAP', RED, side=1)]),
  sc('cons', '3 · SIT OUT', 'REASONS TO WAIT', [stk('NEWS COMING?', 'unclear risk?', w=330), stk('LIMITS HIT?', 'sit it out', bg='#BDE3FF', w=330)]),
  cta('CONSOLIDATION · OVEREXTENSION')])

S[15] = dict(lines=["The first stage of getting in: the red 5 EMA crosses VWAP.",
  "Crossing up suggests bullish momentum is developing. Crossing down, bearish.",
  "After a big move or a real pullback, the cross carries weight. In the middle of chop, it's weak.",
  "It starts the conversation. It never finishes it.",
  "Watch the full Lesson 15 on YouTube at The Financial Lesson."],
 scenes=[hook('rev', 'STAGE ONE', 'RED CROSSES VWAP', rng=[20, 62]),
  sc('rev', '1 · THE CROSS', 'RED 5 EMA × VWAP', [circ(44, 'vwap', 'red 5 EMA crosses up:\nbullish momentum developing', RED, 45)], rng=[20, 62]),
  sc('chop', '2 · CONTEXT', "IN CHOP, IT'S WEAK", [circ(23, 'vwap', 'a cross inside chop\n= weak evidence', RED, 90)]),
  sc('rev', '3 · NOT AN ENTRY', 'STARTS THE CONVERSATION', [circ(44, 'vwap', None, RED, 45), stk('EVALUATE', 'never automatic')], rng=[20, 62]),
  cta('RED · VWAP · CONTEXT')])

S[16] = dict(lines=["Red is development. Black is confirmation.",
  "The black 24 EMA is slower, so its cross through VWAP carries more weight.",
  "Black crossing the pink Futures VWAP matters most.",
  "Waiting for black means more confirmation, but usually a later price. Neither choice is automatic.",
  "Watch the full Lesson 16 on YouTube at The Financial Lesson."],
 scenes=[hook('rev', 'RED DEVELOPS', 'BLACK CONFIRMS', rng=[20, 62]),
  sc('rev', '1 · SLOWER', 'MORE WEIGHT', [circ(50, 'vwap', 'black 24 EMA\ncrosses VWAP', INK, 45)], rng=[20, 62]),
  sc('rev', '2 · THE PINK LINE', 'PINK MATTERS MOST', [lab('black × pink Futures VWAP', L(50, 'vwap'), PINK)], rng=[20, 62]),
  sc('rev', '3 · TRADE-OFF', 'LATER, BUT CONFIRMED', [circ(44, 'vwap', 'red: earlier price', RED, 40), circ(50, 'vwap', 'black: more confirmation', INK, 40)], rng=[20, 62]),
  cta('DEVELOPMENT · CONFIRMATION')])

S[17] = dict(lines=["A reversal needs something to reverse.",
  "First, a substantial move. Then momentum fades: new lows stop, RSI flattens, MACD turns.",
  "Red crosses VWAP. Black follows. The rainbow starts to reorganize.",
  "Know where the blue and white EMAs and key levels sit. They can get in the way.",
  "Watch the full Lesson 17 on YouTube at The Financial Lesson."],
 scenes=[hook('rev', 'THE REVERSAL', 'PLAYBOOK'),
  sc('rev', '1 · MOVE, THEN FADE', 'MOMENTUM FADES', [lab('new lows stop', L(30, 'l'), RED), lab('RSI flattens', L(33, 'rsi'), PUR)], panels=True, show=42),
  sc('rev', '2 · RED, THEN BLACK', 'THE RAINBOW REORGANIZES', [circ(44, 'vwap', 'red crosses', RED, 40), circ(50, 'vwap', 'black follows', INK, 40)], rng=[20, 62]),
  sc('rev', '3 · OBSTACLES', 'BLUE + WHITE OVERHEAD', [lab('blue 110 + white 250\ncan get in the way', L(60, 'e110'), BLU)]),
  cta('MOVE · FADE · RED · BLACK')])

S[18] = dict(lines=["Not every reversal works.",
  "Red crosses up through VWAP. So far, so good.",
  "But black never crosses, the rainbow never organizes, and red falls back below VWAP.",
  "A failed setup is information. Your protective stop already defined the risk.",
  "Watch the full Lesson 18 on YouTube at The Financial Lesson."],
 scenes=[hook('frev', 'WHEN A REVERSAL', 'FAILS'),
  sc('frev', '1 · THE CROSS', 'SO FAR, SO GOOD', [circ(37, 'vwap', 'red crosses up', RED, 40)], show=38),
  sc('frev', '2 · NO FOLLOW-THROUGH', 'IT FALLS BACK', [lab('black never crosses', L(41, 'e24'), INK), lab('red falls back below VWAP', L(39, 'e5'), RED)], show=45),
  sc('frev', '3 · INFORMATION', 'NOT A MISTAKE', [lab('original trend resumes', L(52, 'c'), RED), stk('STOP DEFINED', 'the risk')]),
  cta('CROSS · FOLLOW-THROUGH')])

S[19] = dict(lines=["Don't chase the trend. Let it come to you.",
  "Find an established trend: a stacked rainbow, price on the right side of both VWAPs.",
  "Let price pull back while the black, blue and white EMAs stay aligned.",
  "Then watch for momentum to return: RSI recovers from 50, MACD expands again.",
  "Watch the full Lesson 19 on YouTube at The Financial Lesson."],
 scenes=[hook('pullc', "DON'T CHASE", 'LET IT COME TO YOU'),
  sc('pullc', '1 · THE TREND', 'ESTABLISHED TREND', [lab('stacked rainbow,\nabove both VWAPs', L(pb - 6, 'e13'), GRN)], show=pb - 4),
  sc('pullc', '2 · THE PULLBACK', 'LET IT COME BACK', [lab('pullback: black, blue,\nwhite still aligned', L(pb, 'l'), ORG)], show=pb + 1),
  sc('pullc', '3 · MOMENTUM RETURNS', 'RSI + MACD TURN UP', [lab('RSI recovers from 50', L(pb + 3, 'rsi'), PUR), lab('MACD expands again', L(pb + 5, 'macd'), BLU)], panels=True),
  cta('TREND · PULLBACK · RETURN')])

S[20] = dict(lines=["It starts like any pullback.",
  "But this time, price makes a lower low and loses the black EMA.",
  "Red crosses below both VWAPs and keeps falling. Black follows. RSI loses 50.",
  "A healthy pullback holds structure. A reversal breaks it.",
  "Watch the full Lesson 20 on YouTube at The Financial Lesson."],
 scenes=[hook('pbrev', 'PULLBACK OR', 'REVERSAL?', show=30),
  sc('pbrev', '1 · STRUCTURE', 'LOSES THE BLACK EMA', [lab('lower low, closes below\nthe black 24 EMA', L(pbll, 'c'), RED)], show=pbll + 2),
  sc('pbrev', '2 · RED, THEN BLACK', 'BELOW BOTH VWAPs', [circ(34, 'vwap', 'red crosses below', RED, 40), circ(37, 'vwap', 'black follows', INK, 40)]),
  sc('pbrev', '3 · BROKEN', 'STRUCTURE BROKE', [lab('RSI loses 50', L(39, 'rsi'), PUR), stk('HOLDS = PULLBACK', 'breaks = reversal', w=340)], panels=True),
  cta('HOLD vs BREAK')])

S[21] = dict(lines=["Hold, take partials, or get out? Look left first.",
  "How established is the trend? How spread out are the Rainbow EMAs, and are they still pointing your way?",
  "Where is price against the black EMA and both VWAPs? Has structure broken?",
  "No single answer is an exit rule. Together, they tell you how much benefit of the doubt the trend deserves.",
  "Watch the full Lesson 21 on YouTube at The Financial Lesson."],
 scenes=[hook('mng', 'MANAGING A TRADE?', 'LOOK LEFT FIRST', show=40, hide=40),
  sc('mng', '1 · THE RAINBOW', 'HOW SPREAD OUT?', [brk(34, 'e5', 'e24', 'EMAs spread out\nand pointing up?', GRN)], show=40, hide=40),
  sc('mng', '2 · LOCATION', 'WHERE IS PRICE?', [lab('above the black EMA?', L(40, 'e24'), INK), lab('above both VWAPs?', L(40, 'vwap'), PINK)], show=40, hide=40),
  sc('mng', '3 · TOGETHER', 'NO SINGLE EXIT RULE', [stk('TOGETHER', 'they tell the story', w=320)], show=40, hide=40),
  cta('TREND · SPACE · STRUCTURE')])

S[22] = dict(lines=["A wick is a warning. A body is a reassessment.",
  "A wick dips below the orange 8 EMA, then the candle closes back above it. On its own, that's not an exit.",
  "A candle body closing below orange is a bigger loss of momentum. That's a point to take profits or reassess.",
  "It still doesn't mean the whole trend has reversed. Orange isn't an automatic exit.",
  "Watch the full Lesson 22 on YouTube at The Financial Lesson."],
 scenes=[hook('wick', 'A WICK OR', 'A BODY?'),
  sc('wick', '1 · THE WICK', 'WICK = WARNING', [circ(wkI, 'l', 'wick below orange,\ncloses back above', ORG, 40)], show=wkI + 1),
  sc('wick', '2 · THE BODY', 'BODY = REASSESS', [circ(bdI, 'c', 'body closes below orange:\ntake profits or reassess', RED, 40)], show=bdI + 1),
  sc('wick', '3 · NOT AUTOMATIC', 'NOT AN AUTO EXIT', [lab('the trend can\nstill continue', L(min(bdI + 6, 43), 'c'), GRN), stk('ORANGE', 'reassess, not auto exit', w=320)]),
  cta('WICK · BODY · REASSESS')])

S[23] = dict(lines=["When a trade weakens, ask: how serious is it?",
  "Level one: a wick through orange, but the rainbow stays spread out. Temporary weakness.",
  "Level two: a body closes beyond orange and the fast EMAs compress. A developing pullback.",
  "Level three: price loses black and red heads for VWAP. Possible failure. Reassess what's left.",
  "Watch the full Lesson 23 on YouTube at The Financial Lesson."],
 scenes=[hook('lvl3', 'HOW SERIOUS', 'IS THE WEAKNESS?'),
  sc('lvl3', 'LEVEL 1', 'TEMPORARY WEAKNESS', [circ(l1, 'l', 'level 1:\nwick through orange', ORG, 40)], show=l1 + 1),
  sc('lvl3', 'LEVEL 2', 'DEVELOPING PULLBACK', [circ(l2, 'c', 'level 2:\nbody beyond orange', RED, 40)], show=l2 + 2),
  sc('lvl3', 'LEVEL 3', 'POSSIBLE FAILURE', [circ(l3, 'c', 'level 3:\nloses the black EMA', RED, 45)], show=min(l3 + 3, len(A['lvl3']['c']) - 1)),
  cta('WEAKNESS · PULLBACK · FAILURE')])

S[24] = dict(lines=["In a pullback, watch the black 24 EMA.",
  "The fast EMAs compress, but price is still above both VWAPs and the slow EMAs stay aligned.",
  "Price reaches black, holds, and reacts. More evidence it's a pullback, not a reversal.",
  "But black is a reference, never a promise. Your protective stop still applies.",
  "Watch the full Lesson 24 on YouTube at The Financial Lesson."],
 scenes=[hook('blk', 'THE PULLBACK', '+ THE BLACK EMA'),
  sc('blk', '1 · COMPRESSION', 'FAST EMAs COMPRESS', [brk(touch - 3, 'e5', 'e13', 'fast EMAs compress', ORG), lab('still above both VWAPs', L(touch - 3, 'vwap'), PINK)], show=touch - 2),
  sc('blk', '2 · THE TEST', 'HOLDS THE BLACK EMA', [lab('reaches the black 24 EMA\nand holds', L(touch, 'l'), INK)], show=touch + 2),
  sc('blk', '3 · REFERENCE', 'NEVER A PROMISE', [lab('reacts and continues', L(min(touch + 6, 46), 'c'), GRN), stk('STOP STILL', 'applies')]),
  cta('COMPRESS · HOLD · REFERENCE')])

S[25] = dict(lines=["Managing a trade? Keep one eye on the red 5 EMA and VWAP.",
  "Red approaches VWAP, flattens, and curls back without crossing. That supports continuation.",
  "Red crosses VWAP on a completed candle and keeps going. That raises concern.",
  "A curl suggests continuation, a cross raises concern, and neither is a guarantee.",
  "Watch the full Lesson 25 on YouTube at The Financial Lesson."],
 scenes=[hook('pullc', 'CURL OR CROSS?', 'RED vs VWAP'),
  sc('pullc', '1 · THE CURL', 'CURLS, NO CROSS', [lab('red flattens and curls\nwithout crossing', L(curl, 'e5'), RED)]),
  sc('pbrev', '2 · THE CROSS', 'CROSSES AND KEEPS GOING', [circ(34, 'vwap', 'red crosses below VWAP\nand keeps going', RED, 40)]),
  sc('pbrev', '3 · NO GUARANTEES', 'NEITHER IS CERTAIN', [circ(37, 'vwap', 'black follows\n= more evidence', INK, 40), stk('NO GUARANTEE', 'either way', w=320)]),
  cta('CURL · CROSS')])

S[26] = dict(lines=["Holding through a pullback doesn't always work.",
  "Price bounces, but it can't make a new high.",
  "Then it loses black, red crosses below both VWAPs, and RSI loses 50.",
  "The thesis failed, and that happens. That's why the stop is set before you need it, and never widened.",
  "Watch the full Lesson 26 on YouTube at The Financial Lesson."],
 scenes=[hook('fcont', 'WHEN HOLDING', 'IS WRONG'),
  sc('fcont', '1 · THE BOUNCE', 'NO NEW HIGH', [lvl('prior high', '#888888', [10, 8], v=A['fcont']['h'][fpk]), lab('bounce fails below\nthe earlier high', L(fb, 'h'), RED)], show=fb + 2),
  sc('fcont', '2 · THE BREAK', 'STRUCTURE BREAKS', [circ(41, 'vwap', 'red crosses below\nboth VWAPs', RED, 40), circ(45, 'vwap', 'black follows', INK, 40)]),
  sc('fcont', '3 · THE STOP', 'SET IT BEFORE YOU NEED IT', [stk('NEVER WIDEN', 'your stop', w=320)]),
  cta('BOUNCE · BREAK · STOP')])

S[27] = dict(lines=["Give the trend room, but protect what you've built.",
  "There's no magic trailing distance. Use references: swing lows, EMAs, structure.",
  "As the trend makes higher lows, your reference moves up behind it.",
  "A stop moves in your favor. It's never widened just to stay in.",
  "Watch the full Lesson 27 on YouTube at The Financial Lesson."],
 scenes=[hook('trail', 'GIVE IT ROOM', 'PROTECT IT'),
  sc('trail', '1 · REFERENCES', 'NO MAGIC DISTANCE', [lab('swing low', L(sw[0], 'l'), GRN), lab('swing low', L(sw[1], 'l'), GRN)]),
  sc('trail', '2 · HIGHER LOWS', 'TRAIL IT UP', [lvl('ref 1', GRN, [10, 8], v=A['trail']['l'][sw[0]], d=0.5), lvl('ref 2', GRN, [10, 8], v=A['trail']['l'][sw[1]], d=1.6), lvl('ref 3', GRN, [10, 8], v=A['trail']['l'][sw[2]], d=2.7)]),
  sc('trail', '3 · ONE DIRECTION', 'NEVER WIDEN IT', [stk('IN YOUR FAVOR', 'only', w=320)]),
  cta('REFERENCES · TRAIL · PROTECT')])

S[28] = dict(lines=["Levels matter after you're in, too.",
  "Price runs into the previous day's high. That can be an obstacle.",
  "It might push through and hold, or stall and turn back.",
  "You can't know which in advance, so plan for the level before price gets there.",
  "Watch the full Lesson 28 on YouTube at The Financial Lesson."],
 scenes=[hook('klc', 'LEVELS MATTER', "AFTER YOU'RE IN", anns=[lvl('PDH', v=P1)]),
  sc('klc', '1 · AHEAD', 'AN OBSTACLE', [lvl('PDH', v=P1), lab('previous day high ahead', {'i': 18, 'v': P1}, GOLD)], show=20),
  sc('klc', '2 · OUTCOME A', 'PUSHES THROUGH + HOLDS', [lvl('PDH', v=P1), lab('breaks through and holds', L(30, 'c'), GRN)]),
  sc('klr', '3 · OUTCOME B', 'STALLS + TURNS', [lvl('PDH', v=P2), lab('stalls and turns back:\nplan for it ahead of time', L(krt, 'h'), RED)]),
  cta('PLAN FOR THE LEVEL')])

S[29] = dict(lines=["One trade, start to finish, using only what's on the chart.",
  "A big move down, then selling slows. Red crosses VWAP. Black confirms. The rainbow spreads out.",
  "A wick through orange: temporary weakness. Bodies below orange: a point to take partials or reassess.",
  "Price holds black, momentum returns, then stalls at the previous day's high. Time to reassess what's left.",
  "Watch the full Lesson 29 on YouTube at The Financial Lesson."],
 scenes=[hook('full', 'ONE TRADE', 'START TO FINISH'),
  sc('full', '1 · GETTING IN', 'RED, THEN BLACK', [circ(33, 'vwap', 'red crosses VWAP', RED, 40), circ(37, 'vwap', 'black confirms', INK, 40)], show=40),
  sc('full', '2 · MANAGING', 'WICK, THEN BODY', [circ(W, 'l', 'wick: temporary weakness', ORG, 35), circ(fbody, 'c', 'bodies below orange:\npartials or reassess', RED, 35)], show=fbody + 2),
  sc('full', '3 · THE LEVEL', 'STALLS AT THE PDH', [lvl('PDH', src='full', key='PDH'), lab("stalls at the PDH:\nreassess what's left", L(fpk2, 'h'), GOLD)]),
  cta('LOOK LEFT · EVALUATE · MANAGE')])

S[30] = dict(lines=["Understanding is step one. Practice makes it a skill.",
  "Replay charts one candle at a time, with the future hidden.",
  "Name what you see: the rainbow, both VWAPs, key levels, RSI and MACD. Then name the stage.",
  "Journal every decision, review the failures too, and practice in a simulated account first.",
  "Watch the full Lesson 30 on YouTube at The Financial Lesson."],
 scenes=[hook('full', 'PRACTICE', 'ONE CANDLE AT A TIME', show=30, hide=30),
  sc('full', '1 · HIDE THE FUTURE', 'ONE CANDLE AT A TIME', [lab('what do you see?', L(30, 'c'), INK)], show=30, hide=30),
  sc('full', '2 · NAME THE STAGE', 'WHAT STAGE IS THIS?', [circ(33, 'vwap', 'early opportunity?', RED, 35), circ(37, 'vwap', 'confirmation?', INK, 35)], show=40, hide=40),
  sc('full', '3 · BUILD THE HABIT', 'JOURNAL + SIMULATE', [stk('JOURNAL', 'every decision', w=300), stk('SIM FIRST', 'then real money', bg='#BDE3FF', w=300)]),
  cta('PRACTICE · JOURNAL · REVIEW')])

json.dump({str(k): v for k, v in S.items()}, open('/home/claude/rmm/shorts/specs.json', 'w'))
print('ok', len(S))
