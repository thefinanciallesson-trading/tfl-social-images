import json
END = ["If this helped, make sure you like and subscribe to The Financial Lesson.",
       "And if you want the full step-by-step path, TFL Trading Academy is linked in the description."]
L = {
2: [(1, "In this lesson, we zoom in on the smallest building block of every chart: a single five-minute candle."),
    (2, "Each candle shows five minutes of trading. It has four prices: the open, the high, the low, and the close."),
    (2, "The thick part is the body. It runs from the open to the close."),
    (2, "The thin lines are the wicks. They show how far price traveled before it came back."),
    (3, "If price closed higher than it opened, the candle is green. In this series, green candles are hollow."),
    (3, "If price closed lower than it opened, the candle is red and filled in."),
    (4, "Here's the key idea. While the five minutes are still running, the candle is still forming. It can change shape many times."),
    (4, "Only when the five minutes end does it become a completed candle. Its close is final."),
    (5, "That's why this method cares so much about the close. A wick can poke through a line and come right back."),
    (5, "A completed close tells you where price actually settled. Later in the series, you'll see why a wick through the orange EMA means something very different from a candle body closing beyond it."),
    (6, "One candle tells a small story. A group of candles tells a bigger one."),
    (6, "Closes stepping higher, bodies getting bigger, or candles overlapping in a range. Each group says something different."),
    (9, "So remember: a wick shows where price went. The close shows where it settled. Next up, the fast EMAs.")],
3: [(1, "This lesson covers the three fast lines of the rainbow: the red five, the orange eight, and the yellow thirteen."),
    (2, "An EMA is an exponential moving average. It averages recent closing prices, and gives more weight to the newest candles."),
    (2, "The number is how many candles it looks back. On a five-minute chart, the five EMA follows roughly the last five candles."),
    (3, "Fewer candles means a faster line. The red five hugs price closely. The yellow thirteen moves more slowly and smooths out more of the noise."),
    (4, "The red five EMA is the earliest momentum reference. When momentum starts to shift, it's usually the first line to turn."),
    (5, "The orange eight follows momentum a little more steadily. It matters a lot later, because it's the main reference for taking profits and reassessing a trade."),
    (6, "The yellow thirteen shows short-term organization. When red is above orange, and orange is above yellow, the fast lines are stacked for an uptrend."),
    (7, "In a downtrend, that order flips: red on the bottom, then orange, then yellow on top."),
    (8, "One more thing: early also means noisy. In a choppy market, the fast lines cross back and forth all the time, so they always need context."),
    (9, "So remember: red reacts first, orange is your main trade-management line, and yellow shows short-term order. Next up, the slow EMAs.")],
4: [(1, "Now the slow side of the rainbow: the black twenty-four, the blue one-ten, and the white two-fifty."),
    (2, "The black twenty-four EMA is the intermediate directional reference. It's slower than the fast lines, so it changes direction less often."),
    (2, "When the black line slopes up and price stays above it, the intermediate direction is up. When it slopes down with price below it, the direction is down."),
    (2, "Its relationship with VWAP is a big part of this method. We'll come back to that in the VWAP and confirmation lessons."),
    (3, "The blue one-ten EMA reflects the broader trend. On a five-minute chart, one hundred ten candles is a little over nine hours."),
    (4, "The white two-fifty EMA is the broadest reference. Two hundred fifty five-minute candles is close to twenty-one hours. It's part of every complete analysis."),
    (5, "Is price above or below the blue and white lines? That tells you which side the broader market has been on."),
    (5, "In this example, price fell below both of them. Even when the fast lines bounced, the broader background was still weak."),
    (6, "When price moves toward them, the blue and white EMAs can act as possible obstacles. They're places to pay attention, not targets."),
    (9, "So remember: black shows direction, blue and white show the bigger picture. Next up, reading the whole rainbow.")],
5: [(1, "Now let's read all six lines together, as one rainbow. There are three things to look at: order, slope, and separation."),
    (2, "Order is how the lines are stacked. In a healthy uptrend, the faster lines sit above the slower ones. In a downtrend, the stack flips."),
    (3, "Slope is the angle. Lines pointing up or down show directional movement. Flat lines show a market going sideways."),
    (4, "Separation is the space between the lines. When the rainbow spreads apart, momentum is healthy, and that's a reason to stay with a trade."),
    (5, "When the lines squeeze together and tangle, momentum is fading or missing. That's a warning to pay closer attention."),
    (6, "Now look at RSI and MACD at the same time. In a spread-out trend, RSI holds on one side of fifty, and MACD stays separated from its signal line."),
    (6, "In a squeeze, RSI drifts around fifty, and MACD goes flat near zero, crossing back and forth."),
    (7, "Remember, compression is a warning, not an automatic exit. Read it together with the black EMA, both VWAPs, RSI, MACD and structure."),
    (9, "So remember: spread out means strength, squeezed means caution. Next up, the pink Futures VWAP.")],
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
    print(n, 'dur', round(sc[-1][2], 1))
