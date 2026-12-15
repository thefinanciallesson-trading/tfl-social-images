import json
S = [
 (1, "In this lesson, we'll follow one trade on a five-minute chart, from the first sign of momentum all the way to the exit."),
 (2, "Before anything else, look left. Trading is a bit like driving without seeing the road ahead."),
 (2, "All we can see is where price has come from."),
 (2, "Here, price fell a long way. That's a substantial directional move, and the Rainbow is stacked to the downside."),
 (2, "Then the selling slows down. Price stops making new lows."),
 (3, "The red five EMA is our earliest momentum reference. Here, it crosses above the pink Futures VWAP."),
 (3, "That's an early opportunity to evaluate a trade. It's not an automatic instruction to enter."),
 (3, "We judge it in context: price structure, key levels, RSI and MACD."),
 (4, "A few candles later, the black twenty-four EMA crosses the pink VWAP too."),
 (4, "That's the stronger directional reference. It can be a later, more confirmed entry,"),
 (4, "or a reason to keep a position from the red cross. You don't have to wait for both."),
 (5, "Now the question changes. Not 'should I get in?' but 'is there still a reason to stay?'"),
 (5, "Candles keep closing above the orange eight EMA. The Rainbow is organized, sloping up and spreading apart."),
 (5, "RSI holds above fifty and pushes toward sixty-nine. MACD stays above its signal line."),
 (5, "The blue and white EMAs are overhead. Those are possible obstacles to watch, not targets."),
 (6, "Here's a candle that dips through the orange EMA. But look where it closes: back above."),
 (6, "A wick through the orange EMA is not an exit. The exit looks at the completed candle close."),
 (7, "Now momentum starts to fade. The faster EMAs compress, and price keeps testing the orange line."),
 (7, "RSI makes weaker peaks, and MACD crosses below its signal line."),
 (7, "These are warnings. They tell us to pay closer attention. On their own, they aren't the exit."),
 (8, "Then a five-minute candle closes below the orange EMA. That completed close is the normal exit."),
 (8, "And remember: a separate protective stop is always in place. If it's hit first, the stop comes first."),
 (9, "So that's the progression: momentum develops, direction confirms, the trend holds, and the orange close ends the trade."),
 (9, "This is a synthetic teaching example, not a real chart and not a trade signal. Next, we'll look at it on a live TradingView chart."),
]
t = 1.0; lines = []
for sc, tx in S:
    d = len(tx.split()) * 0.40 + 0.9
    lines.append({'s': sc, 't0': round(t, 2), 't1': round(t + d, 2), 'tx': tx}); t += d + 0.35
scenes = {}
for L in lines:
    a = scenes.setdefault(L['s'], [L['t0'], L['t1']]); a[1] = L['t1']
sc = [[s, scenes[s][0] - (1.0 if s == 1 else 0.35), scenes[s][1] + 0.35] for s in sorted(scenes)]
sc[0][1] = 0
json.dump({'lines': lines, 'scenes': sc, 'dur': round(t + 2.5, 2)}, open('lf_script.json', 'w'), indent=0)
print('duration', round(t + 2.5, 1), 'words', sum(len(x[1].split()) for x in S))
with open('RMM_LongForm_Sample_Script.txt', 'w') as f:
    f.write("RAINBOW MOMENTUM METHOD: FROM MOMENTUM TO EXIT (long-form sample)\nVoiceover script. Read at a natural pace; I'll sync the video to your recording.\n\n")
    names = {1:'Intro',2:'Look left',3:'Early opportunity: red 5 EMA',4:'Confirmation: black 24 EMA',5:'Holding the trade',6:'Wick vs. close',7:'Warning signs',8:'The exit',9:'Recap'}
    last = None
    for L in lines:
        if L['s'] != last: f.write(f"\n[{names[L['s']]}]\n"); last = L['s']
        f.write(L['tx'] + "\n")
