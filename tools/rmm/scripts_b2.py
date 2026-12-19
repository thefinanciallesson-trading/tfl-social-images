import json
END = ["If this helped, make sure you like and subscribe to The Financial Lesson.",
       "And if you want the full step-by-step path, TFL Trading Academy is linked in the description."]
L = {
6: [(1, "In this lesson, we meet the pink line on the chart: the Futures VWAP."),
    (2, "VWAP stands for volume-weighted average price. It's the average price traded during the session, weighted by how much volume traded at each price."),
    (2, "Where more contracts traded, the average leans that way. That makes VWAP a fair-value reference for the session."),
    (3, "VWAP starts fresh every session. In this method, the futures session runs from 6 PM to 5 PM Eastern, and the pink line resets at that anchor."),
    (4, "Price above VWAP is contextual bullish evidence. Price below VWAP is contextual bearish evidence. It's evidence, not a signal."),
    (5, "Watch how price behaves around it. When price keeps closing on one side, the market is accepting that side."),
    (5, "When price keeps crossing back and forth, the rainbow tangles, RSI drifts around fifty and MACD goes flat. That's chop, and a reason for patience."),
    (6, "VWAP matters so much here because the crossovers are judged against it. The red five and the black twenty-four crossing VWAP are the heart of getting in, coming up in Part 3."),
    (6, "And remember, VWAP doesn't reveal what big players intend. It's a reference, not a prediction."),
    (9, "So remember: above it, below it, or chopping around it, VWAP tells you a lot about the session. Next up, the cyan session VWAPs.")],
7: [(1, "Besides the pink Futures VWAP, this method uses three cyan VWAPs: one each for Asia, London and New York."),
    (2, "Each one starts at the open of its own session, and only uses that session's trading."),
    (2, "In winter, Asia runs from about 7 PM to 1:30 AM Eastern, London from about 3 AM to 11:30 AM, and New York from 9:30 AM to 4 PM."),
    (2, "Those Eastern times shift when daylight saving changes, so always go by the labels."),
    (3, "So at any moment you may see the pink line plus one or two cyan lines, each showing the average price for a different group of hours."),
    (4, "During the London and New York overlap, both cyan lines can be active at once. Identify each one by its label."),
    (5, "The regional VWAP gives session-specific context. The futures VWAP gives the broader trading-day context. When they agree, that can support your read of the market."),
    (5, "When they disagree, like here, with price above the New York VWAP but below the pink Futures VWAP, it calls for more analysis, not an automatic entry or exit."),
    (6, "Later, you'll see the red and black EMAs crossing these cyan lines too. Each active VWAP is evaluated on its own."),
    (9, "So remember: pink is the whole futures session, cyan is each region. Next up, key levels.")],
8: [(1, "Key levels are prices that mattered before, so the market may react to them again."),
    (2, "The main ones are the previous day high and low, the previous week high and low, and the overnight high and low, from 6 PM to the New York open."),
    (2, "There's also the previous day's value area: the value area high, the value area low, and the VPOC, the price where the most volume traded."),
    (3, "These are horizontal lines. They're not EMAs, and they don't move with price. Each one is a place to pay attention."),
    (4, "When price reaches a level, two things can happen. Rejection: price tests the level and turns away."),
    (4, "Or acceptance: price holds beyond the level and builds structure there. One close on its own isn't enough to call it acceptance."),
    (5, "A bullish rainbow approaching the previous day high is not the same as a bullish rainbow accepting above it."),
    (5, "Here, a wick pokes above the level and closes back below. Later, candles close above it, hold, and RSI and MACD follow through. That's acceptance."),
    (6, "Key levels are potential reaction areas. They're not guaranteed targets."),
    (9, "So remember: a level is a place to evaluate, not a prediction. Next up, the opening range and initial balance.")],
9: [(1, "Two more levels form fresh every session: the opening range and the initial balance."),
    (2, "The opening range is the high and low of the first fifteen minutes of a session. On the chart, they're solid black lines: the opening range high and low."),
    (3, "The initial balance is the high and low of the first sixty minutes of a regional session. They're dotted lines in the session's color."),
    (4, "Both develop while their window is open, then they lock. Until then, the range can still change."),
    (4, "So never treat a range as final before its window closes. On a live chart, you only know the range once the time is up."),
    (5, "Once a range locks, price can break out of it and hold. Or it can break out, fail, and come back inside. That's a failed breakout."),
    (5, "As always, judge it with the candle closes, the rainbow, RSI and MACD."),
    (6, "Asia and London ranges can also carry into the New York session as reference lines."),
    (9, "So remember: a range isn't final until its window closes. Next up, RSI.")],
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
