import json, sys
S = [
 (1, "Welcome to the Rainbow Momentum Method. In this series, we'll build it from the ground up, one simple piece at a time."),
 (1, "This first lesson is the big picture: what the method looks for, and how a trade moves from start to finish."),
 (2, "The Rainbow Momentum Method is a trend-based momentum strategy, usually taught on a five-minute chart."),
 (2, "It uses six exponential moving averages, each a different color, plus VWAP, RSI and MACD."),
 (2, "Together, the six EMAs look like a rainbow. How that rainbow is stacked, sloped and spread out tells us a lot about momentum."),
 (3, "The method looks for two kinds of opportunity."),
 (3, "The first is a reversal. After a substantial move in one direction, momentum fades, and a new direction starts to develop."),
 (3, "The second is a continuation. A trend is already in place, price pulls back, and momentum returns in the original direction."),
 (4, "Here's the most important part: patience. We're not trying to catch every move, or call the exact top or bottom."),
 (4, "We wait for price and the indicators to show that an opportunity is developing."),
 (4, "And when the market is choppy, with the rainbow squeezed together, we keep waiting."),
 (5, "Every trade in this method moves through the same stages."),
 (5, "First, momentum develops: the red five EMA crosses the pink Futures VWAP or the cyan session VWAP."),
 (5, "Second, direction confirms: the black twenty-four EMA crosses VWAP too."),
 (5, "Third, the trend holds: the rainbow stays spread out, and price keeps respecting the orange eight EMA."),
 (5, "And fourth, you manage the trade. A candle body closing beyond the orange EMA is a key point to take profits or reassess, using the whole picture."),
 (6, "None of these are automatic buy or sell buttons. Each one is a reason to look closer and evaluate, in context."),
 (7, "Over the next lessons, we'll take each piece on its own: candles, the EMAs, VWAP, key levels, RSI and MACD."),
 (7, "Then we'll read the market, learn how to get in, and how to manage a trade. Practice each lesson before moving to the next."),
 (8, "So remember: be patient, and let the market show you the opportunity. Next up, the five-minute candle."),
 (8, "If this helped, make sure you like and subscribe to The Financial Lesson."),
 (8, "And if you want the full step-by-step path, TFL Trading Academy is linked in the description."),
]
t = 1.0; lines = []
for sc, tx in S:
    d = len(tx.split()) * 0.40 + 0.9
    lines.append({'s': sc, 't0': round(t, 2), 't1': round(t + d, 2), 'tx': tx}); t += d + 0.35
scn = {}
for L in lines:
    a = scn.setdefault(L['s'], [L['t0'], L['t1']]); a[1] = L['t1']
sc = [[s, scn[s][0] - 0.35, scn[s][1] + 0.35] for s in sorted(scn)]; sc[0][1] = 0; sc[-1][2] += 1.5
json.dump({'lines': lines, 'scenes': sc, 'dur': round(sc[-1][2], 2)}, open('l1_script.json', 'w'))
names = {1: 'Intro', 2: 'What it is', 3: 'Two kinds of opportunity', 4: 'Patience', 5: 'The four stages', 6: 'Not a signal system', 7: 'The road ahead', 8: 'Closing'}
with open('/dev/null', 'w') as f:
    f.write("RAINBOW MOMENTUM METHOD · LESSON 1: THE BIG PICTURE\nVoiceover script. Read at your natural pace; I'll sync the video to your recording.\n")
    last = None
    for L in lines:
        if L['s'] != last: f.write(f"\n[{names[L['s']]}]\n"); last = L['s']
        f.write(L['tx'] + "\n")
print('dur', round(sc[-1][2], 1), 'words', sum(len(s[1].split()) for s in S))
