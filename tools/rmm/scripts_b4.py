import json
END = ["If this helped, make sure you like and subscribe to The Financial Lesson.",
       "And if you want the full step-by-step path, TFL Trading Academy is linked in the description."]
L = {
15: [(1, "Now we start getting in. The first stage is the red five EMA crossing VWAP."),
    (2, "The red five is the earliest momentum reference. A potential early opportunity appears when it crosses the pink Futures VWAP or the active cyan session VWAP."),
    (2, "Crossing up suggests bullish momentum is developing. Crossing down suggests bearish momentum is developing."),
    (3, "Watch both VWAPs. When red crosses the cyan session VWAP and the pink Futures VWAP, they agree, and that can support the read. When it crosses one but not the other, take a closer look."),
    (4, "Context decides how much a cross means. A cross after a substantial move, or after a meaningful pullback, carries more weight."),
    (5, "A cross in the middle of consolidation, with the rainbow tangled and RSI and MACD flat, is weak evidence. Expect more crosses back and forth."),
    (6, "So check the rest of the picture: structure, key levels, rainbow organization, RSI and MACD."),
    (6, "A crossover is an opportunity to evaluate a trade. It's never an automatic instruction to enter."),
    (9, "So remember: the red cross starts the conversation. It doesn't finish it. Next up, the black twenty-four EMA.")],
16: [(1, "The second stage is the black twenty-four EMA crossing VWAP. It's the stronger directional reference."),
    (2, "Black is slower, so when it crosses the pink Futures VWAP or the cyan session VWAP, it's more evidence that momentum may be turning into an established move."),
    (3, "Black crossing the pink Futures VWAP matters most. It shows a change in how the intermediate trend relates to the whole futures session."),
    (4, "This cross can be used two ways: as a later, more confirmed opportunity, or as a reason to keep a position taken at the earlier red cross."),
    (5, "You don't have to wait for both crosses. Red and black are different stages of the same development."),
    (5, "Waiting for black means more confirmation, but usually a later price. Neither choice is automatic."),
    (6, "In a continuation, a new black cross isn't needed while the established relationship holds. You'll see that in the continuation playbook."),
    (9, "So remember: red is development, black is confirmation. Next up, the reversal playbook.")],
17: [(1, "The reversal playbook looks for a new direction after a substantial move."),
    (2, "Step one: a substantial directional move. Look left. Is there a real move here to reverse?"),
    (3, "Step two: momentum deteriorates. The selling slows, new lows stop, RSI stops falling, and MACD starts to turn."),
    (4, "Step three: the red five crossing VWAP is the early opportunity to evaluate, and the black twenty-four crossing VWAP is further confirmation. Watch both the pink and cyan VWAPs."),
    (5, "Step four: the rainbow starts to reorganize. It slopes in the new direction and spreads apart."),
    (6, "Step five: the blue and white EMAs and nearby key levels can be obstacles. Know where they are."),
    (6, "These steps are a checklist to evaluate, not to obey. And the bearish version is the mirror image."),
    (9, "So remember: a big move, fading momentum, red, black, then the rainbow reorganizes. Next up, when a reversal fails.")],
18: [(1, "Not every reversal works. Knowing what a failed one looks like is just as important."),
    (2, "Here, after a big drop, the red five crosses up through VWAP. So far, it could be the start of a reversal."),
    (3, "But the move doesn't follow through. The black EMA never crosses, and the rainbow never organizes."),
    (4, "Red falls back below VWAP, RSI can't hold above fifty, and MACD rolls over below zero."),
    (5, "Price returns to the original direction. The original trend is back in control."),
    (6, "A failed setup is information, not a mistake. If you engaged, your protective stop defined the risk, and you never widen it hoping for a recovery."),
    (9, "So remember: a cross needs follow-through. Next up, the continuation playbook.")],
19: [(1, "The continuation playbook joins a trend that's already in place, after a pullback."),
    (2, "Step one: identify an established trend. Look left: a stacked rainbow, and price on the right side of both VWAPs."),
    (3, "Step two: let price pull back instead of chasing an extended move."),
    (4, "Step three: check that the broader structure is intact. Black, blue and white still aligned, and both VWAPs still supportive."),
    (5, "Step four: look for momentum returning. The faster EMAs turn back, RSI recovers from near fifty, and MACD starts expanding again."),
    (5, "Watch the red five near VWAP too. If it approaches, flattens and curls back up without crossing, that supports continuation."),
    (6, "A new black cross isn't required while the established relationship holds. And the bearish version is the mirror image."),
    (9, "So remember: don't chase. Let it come to you, and look for momentum to return. Next up, when a pullback becomes a reversal.")],
20: [(1, "Sometimes what starts as a pullback turns into something bigger."),
    (2, "It starts the same way: an uptrend, then a pullback. The fast lines compress and RSI cools."),
    (3, "But this time, structure breaks. Price makes a lower low and loses the black EMA."),
    (4, "The red five crosses below the pink and cyan VWAPs on a completed candle, and keeps falling. Then black crosses too."),
    (5, "RSI loses fifty and can't recover. MACD crosses and pushes below zero. The rainbow flips."),
    (6, "Judge it with what you could see at each moment. Don't use a later recovery, or a later collapse, to justify an earlier decision."),
    (9, "So remember: a healthy pullback holds structure. A reversal breaks it. Next up, managing the trade.")],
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
