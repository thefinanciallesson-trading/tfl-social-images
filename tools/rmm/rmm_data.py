# Synthetic 5-minute candles + Rainbow Momentum indicators, all from the same closes.
import numpy as np, json
A = lambda n: 2/(n+1)
def ema(x, n):
    o = np.empty(len(x)); o[0] = x[0]
    for i in range(1, len(x)): o[i] = A(n)*x[i] + (1-A(n))*o[i-1]
    return o
def rsi(c, n=9):
    d = np.diff(c, prepend=c[0]); up = np.clip(d, 0, None); dn = np.clip(-d, 0, None)
    au = np.zeros(len(c)); ad = np.zeros(len(c)); au[n] = up[1:n+1].mean(); ad[n] = dn[1:n+1].mean()
    for i in range(n+1, len(c)): au[i] = (au[i-1]*(n-1)+up[i])/n; ad[i] = (ad[i-1]*(n-1)+dn[i])/n
    r = 100 - 100/(1 + au/np.maximum(ad, 1e-9)); r[:n] = 50; return r
def indicators(o, h, l, c, sess):
    out = {f'e{n}': ema(c, n) for n in (5, 8, 13, 24, 110, 250)}
    v = np.full(len(c), np.nan); s = sess
    v[s:] = np.cumsum(c[s:]) / np.arange(1, len(c)-s+1)   # equal-volume close-based VWAP proxy (as in the playbook)
    out['vwap'] = v
    r = rsi(c); out['rsi'] = r; out['rsis'] = ema(r, 5)
    m = ema(c, 8) - ema(c, 21); out['macd'] = m; out['macds'] = ema(m, 5)
    return out
def candles(closes, rs, first_open):
    o = np.r_[first_open, closes[:-1]] + rs.normal(0, .02, len(closes))
    body_hi = np.maximum(o, closes); body_lo = np.minimum(o, closes)
    h = body_hi + np.abs(rs.normal(0, .12, len(closes))); l = body_lo - np.abs(rs.normal(0, .12, len(closes)))
    return o, h, l
def pack(o, h, l, c, ind, start, extra):
    sl = slice(start, None); d = {'o': o[sl], 'h': h[sl], 'l': l[sl], 'c': c[sl]}
    d.update({k: v[sl] for k, v in ind.items()})
    d = {k: [None if np.isnan(x) else round(float(x), 4) for x in v] for k, v in d.items()}
    d.update(extra); return d
