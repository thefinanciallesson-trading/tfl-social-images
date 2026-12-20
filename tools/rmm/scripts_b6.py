import json
END = ["If this helped, make sure you like and subscribe to The Financial Lesson.",
       "And if you want the full step-by-step path, TFL Trading Academy is linked in the description."]
L = {
29: [(1, "Let's put it all together: one trade, start to finish, with every decision made using only what's on the chart at that moment."),
    (2, "First, look left. Price made a substantial move down. Then the selling slowed: lows stopped extending, RSI stopped falling, and MACD began to turn."),
    (3, "The red five crossed above the pink and cyan VWAPs: an early opportunity to evaluate."),
    (3, "A few candles later, black crossed the Futures VWAP too: more confirmation. The Rainbow started to reorganize and spread out."),
    (4, "Now we're managing. A wick dips below orange, but the candle closes back above it. The Rainbow is spread out and pointing up: temporary weakness."),
    (5, "Then candle bodies close below orange, and the fast EMAs compress. A developing pullback: a point to take partial profits or reassess, depending on the plan."),
    (6, "Price holds above black. Red approaches VWAP and curls back up without crossing. RSI recovers and MACD strengthens again."),
    (6, "The remaining position continues, and the stop only ever moves in your favor."),
    (7, "Then price runs into the previous day's high and stalls. Bodies close below orange again, and momentum fades."),
    (7, "Time to reassess what's left. Taking the remaining profits can be reasonable here, while staying open to what comes next."),
    (8, "A short works the same way, mirrored. Every decision comes from looking left, never from hindsight."),
    (9, "So remember: look left, evaluate, manage, reassess, one step at a time. Next up, how to practice the method.")],
30: [(1, "Understanding the method is the first step. Practice is where it becomes a skill."),
    (2, "Start by reviewing charts one candle at a time. Hide the future, and decide what you see before you reveal the next candle."),
    (3, "At each moment, name what you see: the Rainbow, both VWAPs, key levels, RSI and MACD. Then name the stage: no setup, early opportunity, confirmation, managing, or reassessing."),
    (4, "Keep a journal. Write down what you saw and why you made each decision, at the time you made it, not afterward."),
    (5, "Review the setups that failed as well as the ones that worked. A failed setup is information."),
    (6, "Practice in a simulated or paper trading account before you put real money at risk, and always plan your risk before you enter."),
    (7, "Go back through the lessons and the Chart Checks whenever part of the method feels unclear."),
    (9, "So remember: practice one candle at a time, and judge only what you could see. That's the Rainbow Momentum Method.")],
}
for n, S in L.items():
    S = S + [(9, e) for e in END]
    t = 1.0; lines = []
    for sc, tx in S:
        d = len(tx.split()) * 0.40 + 0.9
        lines.append({'s': sc, 't0': round(t, 2), 't1': round(t + d, 2), 'tx': tx}); t += d + 0.35
    scn = {}
    for Lx in lines:
        a = scn.setdefault(Lx['s'], [Lx['t0'], Lx['t1']]); a[1] = Lx['t1']
    sc = [[s, scn[s][0] - 0.35, scn[s][1] + 0.35] for s in sorted(scn)]; sc[0][1] = 0; sc[-1][2] += 1.5
    json.dump({'lines': lines, 'scenes': sc, 'dur': round(sc[-1][2], 2)}, open(f'l{n}_script.json', 'w'))
    print(n, 'dur', round(sc[-1][2], 1), [[s[0], round(s[1]), round(s[2])] for s in sc])
