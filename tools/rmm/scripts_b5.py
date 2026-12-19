import json
END = ["If this helped, make sure you like and subscribe to The Financial Lesson.",
       "And if you want the full step-by-step path, TFL Trading Academy is linked in the description."]
L = {
21: [(1, "Part four: managing the trade. It starts with looking left."),
    (2, "Trading is like driving, except you can only look left. You can't see what happens next, but you can use what's already on the chart."),
    (3, "Before you decide to hold, take partial profits or exit, ask: how established is this trend? How spread out are the Rainbow EMAs, and are they still pointing in the direction of the trade?"),
    (4, "Where is price relative to the black, blue and white EMAs? And where is it relative to the pink Futures VWAP and the cyan session VWAP?"),
    (5, "Has meaningful structure been broken? And what are RSI and MACD communicating?"),
    (6, "In a short, the same questions apply, mirrored: a Rainbow spread out and pointing down, price below black, blue, white and both VWAPs, and lower highs still intact."),
    (7, "None of these questions is an exit rule by itself. Together, they tell you how much the trend deserves the benefit of the doubt."),
    (9, "So remember: look left before every management decision. Next up, wick versus body at the orange EMA.")],
22: [(1, "The orange eight EMA is the main short-term reference for managing a trade. But how price crosses it matters."),
    (2, "In a long, a wick dips below the orange EMA, and the candle closes back above it."),
    (3, "On its own, that wick doesn't justify an exit. If the Rainbow is still spread out, the EMAs still point up, and the structure is intact, holding may be reasonable."),
    (4, "Later, a completed candle closes with its body below orange. That's a more meaningful loss of immediate momentum."),
    (5, "It's an important point to take profits or reassess. But it doesn't automatically mean the broader trend has reversed. Here, it became a shallow pullback."),
    (6, "In a short, it's the mirror image. A wick above orange that closes back below it is different from a candle body closing above orange."),
    (7, "Orange is a profit-taking and reassessment reference, not an automatic exit for the whole position."),
    (9, "So remember: a wick is a warning, a body is a reassessment. Next up, the three levels of deterioration.")],
23: [(1, "When a trade starts to weaken, it helps to ask how serious it is. Think in three levels."),
    (2, "Level one: temporary weakness. Price briefly wicks through orange, but the Rainbow stays spread out, price stays on the right side of VWAP, and structure holds."),
    (3, "Holding, trailing or taking partial profits may be reasonable within your original risk plan."),
    (4, "Level two: a developing pullback. A candle body closes beyond orange, and the red, orange and yellow EMAs compress. Black may still support, and blue and white stay separated."),
    (5, "Immediate momentum has weakened, but the broader trend may be intact. Exiting, partials, or holding a protected remainder can each be reasonable, depending on your cushion and planned risk."),
    (6, "Level three: potential directional failure. Price loses black, the Rainbow narrows, red approaches or crosses VWAP, RSI and MACD turn against you, and structure breaks."),
    (6, "Reassess what's left. Don't assume it's just another pullback."),
    (7, "These are possible stages, not a sequence every market follows. And in a short, it's all mirrored."),
    (9, "So remember: level one, weakness. Level two, a pullback. Level three, possible failure. Next up, pullbacks and the black EMA.")],
24: [(1, "During a pullback, the black twenty-four EMA is an important reference."),
    (2, "In an established uptrend, price pulls back. The red, orange and yellow EMAs compress, while blue and white stay aligned and well separated."),
    (3, "Price is still well above the pink Futures VWAP, and above the cyan session VWAP too."),
    (4, "Price approaches black, holds above it, and reacts. That's more evidence this may be a pullback, not a broader reversal."),
    (5, "This is one situation where holding a protected portion of the position through the pullback may be considered."),
    (6, "But you never know how deep a pullback will go. Black is not guaranteed support, and your protective stop still applies while you wait."),
    (7, "In a downtrend, it's mirrored: price rallies toward black, stays below it, and turns back down."),
    (9, "So remember: black can be a reference in a pullback, never a promise. Next up, the red EMA versus VWAP while managing.")],
25: [(1, "While you're managing a trade, keep watching the red five EMA against VWAP."),
    (2, "In a bullish pullback, red approaches the pink VWAP, flattens and curls up without crossing. That supports the possibility of continuation."),
    (3, "In a different pullback, red crosses below the pink VWAP on a completed candle and keeps moving down. That raises concern about a change in direction."),
    (4, "If black then crosses below VWAP too, that's additional intermediate evidence."),
    (5, "Notice the timing. Red may not reach VWAP until well after price first moved below orange. Evaluate what you can see at each moment, and don't use a later recovery to justify an earlier decision."),
    (6, "Check the cyan session VWAP as well. Agreement supports the read; disagreement means more analysis. And in a short, it's mirrored."),
    (9, "So remember: a curl suggests continuation, a cross raises concern, and neither is a guarantee. Next up, when holding is wrong.")],
26: [(1, "Holding through a pullback doesn't always work. Here's a failed continuation."),
    (2, "An established uptrend pulls back. So far, it looks like the pullbacks we've studied."),
    (3, "Price bounces, but it can't make a new high. The bounce stalls below the earlier peak."),
    (4, "Then price loses black, red crosses below both VWAPs, and black follows. RSI loses fifty and MACD pushes below zero."),
    (5, "The original bullish thesis failed. Holding was the wrong decision, and that happens."),
    (6, "This is why the protective stop matters. It defines the risk before you need it. You can move it in your favor, but never widen it to stay in."),
    (7, "In a short, the failure is mirrored: a bounce that can't make a new low, then a break back above black and VWAP."),
    (9, "So remember: a pullback that breaks structure is no longer just a pullback. Next up, protecting the trade.")],
27: [(1, "Protecting a trade means giving the trend room while protecting what you've built."),
    (2, "There's no universal fixed distance for trailing a stop. Instead, use reference points."),
    (3, "Recent swing lows in a long, or swing highs in a short. Relevant EMA relationships. Previous support and resistance. Meaningful structure. And volatility: the size of recent pullbacks."),
    (4, "As the trend makes higher lows, a trailing reference can move up behind it."),
    (4, "In a short, as it makes lower highs, the reference moves down above it."),
    (5, "With multiple contracts, you might take partial profits and keep a smaller position to participate if the trend continues."),
    (6, "A protective stop can be adjusted in your favor. It should never be widened just because you want to stay in."),
    (7, "And separate bias from position. You can exit a long because momentum weakened and still stay bullish, then wait for a pullback and evaluate a new continuation."),
    (9, "So remember: trail with references, protect with stops, and keep your bias separate from your position. Next up, key levels during a trade.")],
28: [(1, "Key levels matter while you're in a trade, not just before you get in."),
    (2, "In a long, price runs into the previous day's high. Levels like this can be obstacles."),
    (3, "Continuation: price pushes through the level, holds above it, and the Rainbow stays spread out with momentum behind it."),
    (4, "Rejection: price stalls at the level, can't hold, and turns back. Red heads toward VWAP, and momentum fades."),
    (5, "You can't know in advance which one you'll get. Plan for the level before price reaches it, including where you might take partial profits or reassess."),
    (6, "In a short, it's mirrored: the previous day's low can act as support, and price either breaks through or bounces."),
    (9, "So remember: a level is a decision point, not a prediction. Next up, putting it all together.")],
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
