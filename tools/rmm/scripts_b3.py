import json
END = ["If this helped, make sure you like and subscribe to The Financial Lesson.",
       "And if you want the full step-by-step path, TFL Trading Academy is linked in the description."]
L = {
10: [(1, "This lesson covers RSI, the purple line in the middle panel. In this method, it uses a nine-period setting, with a yellow smoothing line."),
    (2, "RSI compares the strength of recent moves up with recent moves down, on a scale from zero to one hundred."),
    (2, "The yellow line is a smoothed version of RSI. It shows the bigger rhythm, so the purple line is easier to read."),
    (3, "Three reference lines matter here: sixty-nine, fifty, and thirty-one. Above fifty, bullish momentum generally has the edge. Below fifty, bearish momentum does."),
    (4, "In a strong uptrend, RSI can reach sixty-nine again and again, and stay up there. Sixty-nine is not an automatic take-profit, and it's not a reversal signal."),
    (5, "During a healthy pullback, RSI often cools back toward fifty, then recovers. That reset can happen while the trend stays intact."),
    (6, "Weakness looks different. RSI makes weaker peaks, struggles to recover, and loses its relationship with fifty. Read that together with the rainbow, both VWAPs and structure."),
    (7, "In a downtrend, flip it. Thirty-one is the lower momentum reference, and a bounce toward fifty can be a reset, not a reversal."),
    (9, "So remember: RSI shows momentum, not orders. Watch where it sits and how it recovers. Next up, MACD.")],
11: [(1, "This lesson covers MACD, the bottom panel. In this method, the settings are eight, twenty-one and five."),
    (2, "The blue line is the MACD line: the difference between a fast eight EMA and a slower twenty-one EMA of price. The orange line is its five-period signal line."),
    (2, "The dashed line is zero. Above zero, the fast average is above the slow one. Below zero, it's below."),
    (3, "Watch the space between blue and orange. When they spread apart, momentum is expanding. When they squeeze together, it's contracting."),
    (4, "Where a cross happens matters too. A bullish cross below zero can be an earlier stage of recovery. A bullish relationship above zero is a more established stage."),
    (5, "In a healthy pullback, MACD often contracts, and may even cross against the trend for a moment. That alone doesn't establish a reversal."),
    (5, "If it starts strengthening again, while the rainbow and both VWAPs stay supportive, that's context for possible continuation."),
    (6, "A reversal tends to look different. MACD crosses, keeps falling, and pushes through zero, while the rainbow and structure turn too."),
    (9, "So remember: separation shows strength, contraction asks a question, and no single cross is a rule. Next up, Look Left.")],
12: [(1, "Trading is like driving, except you can only look left, at where price has come from. You can't see the road ahead."),
    (2, "So before any decision, look left and ask a few questions. How big and how long is this trend? Is it making higher highs and higher lows, or lower highs and lower lows?"),
    (2, "How deep were the earlier pullbacks? Which lines did price respect: the yellow, the black, or a VWAP?"),
    (3, "Where is price compared with the black, blue and white EMAs, and with the pink and cyan VWAPs?"),
    (3, "And what did RSI and MACD do during the earlier pullbacks? Did they reset and recover?"),
    (4, "Here, the earlier pullbacks stopped near the black EMA. RSI cooled toward fifty, MACD contracted, and then the trend continued."),
    (5, "Now price is pulling back again. Compared with the past, it looks similar so far. The market is still keeping its behavior."),
    (6, "Looking left doesn't predict what happens next. It tells you whether the market is keeping its behavior, or starting to break it."),
    (6, "And never use future candles to judge a decision. Only use what you could see at that moment."),
    (9, "So remember: look left before every decision. Next up, the market conditions where momentum can develop.")],
13: [(1, "The first step of any read is the environment. Identify the environment first, then judge any crossover inside it."),
    (2, "In an established bullish trend, the rainbow is stacked and rising, price holds above both VWAPs, RSI stays mostly above fifty, and MACD keeps a positive bias."),
    (3, "An established bearish trend is the mirror. A falling rainbow, black below VWAP, blue and white overhead, and RSI mostly below fifty."),
    (4, "A pullback is a retreat inside a broader trend. The fast lines may flatten or cross, RSI cools toward fifty, and MACD contracts, while the bigger structure holds."),
    (5, "A directional transition is when one trend loses control and a new direction starts to develop. This is where the red and black EMAs crossing VWAP come in."),
    (6, "These are the environments where directional movement can develop and sustain itself. That's a design preference of the method, not a performance claim."),
    (9, "So remember: environment first, crossover second. Next up, when to be patient.")],
14: [(1, "Knowing when not to trade is part of the method. A no-trade decision is still a decision."),
    (2, "Consolidation looks like overlapping candles, a tangled rainbow, flat slopes, and price crossing both VWAPs again and again."),
    (2, "RSI crosses fifty back and forth, and MACD makes small swings around zero. Crossovers inside a range are weak evidence."),
    (3, "A range doesn't tell you which way it will break. A wick outside isn't acceptance. Wait for closes and sustained acceptance."),
    (4, "Overextension is the opposite problem: strong momentum, but price is stretched far from the black, blue and white EMAs, and from both VWAPs."),
    (4, "The direction may look right, but the location may be poor. And an extreme RSI or MACD reading doesn't establish a reversal either. Don't chase."),
    (5, "Other reasons to stand aside: unclear invalidation, a major level close by, scheduled high-impact news, oversized candles, reaching your risk limits, or making emotional decisions."),
    (9, "So remember: sitting out is part of the method. Next up, the red five crossing VWAP.")],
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
