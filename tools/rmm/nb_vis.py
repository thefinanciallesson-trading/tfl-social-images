# small SVG illustrations for notebook rows (190x120 tiles)
import numpy as np
W, H = 200, 124
G, R, O, Y, K, B, Wh, P = '#1E8A43', '#C8423B', '#FB8C00', '#F2C200', '#111111', '#1E66D0', '#FFFFFF', '#EC4899'
def frame(inner): return f'<svg width="222" height="138" viewBox="0 0 {W} {H}" style="display:block">{inner}</svg>'
def cnd(x, o, h, l, c, py, w=14, sw=3):
    col = G if c >= o else R; t, b = py(max(o, c)), max(py(min(o, c)), py(max(o, c)) + 2)
    return (f'<line x1="{x}" y1="{py(h)}" x2="{x}" y2="{py(l)}" stroke="{col}" stroke-width="{sw}"/>'
            f'<rect x="{x-w/2}" y="{t}" width="{w}" height="{b-t}" fill="{"#fff" if c>=o else col}" stroke="{col}" stroke-width="{sw}"/>')
def poly(xs, ys, col, w=3.5, op=1, dash=''):
    pts = ' '.join(f'{a:.1f},{b:.1f}' for a, b in zip(xs, ys)); d = f' stroke-dasharray="{dash}"' if dash else ''
    if col == Wh: return f'<polyline points="{pts}" fill="none" stroke="#9A9A9A" stroke-width="{w+3}"/><polyline points="{pts}" fill="none" stroke="#fff" stroke-width="{w}"/>'
    return f'<polyline points="{pts}" fill="none" stroke="{col}" stroke-width="{w}" stroke-opacity="{op}" stroke-linejoin="round"{d}/>'
def wick(kind):
    py = lambda v: 112 - (v - 0) * 9.5
    if kind == 'upper': return frame(cnd(100, 2, 11, 1.4, 3.2, py, 30, 4) )
    if kind == 'lower': return frame(cnd(100, 9, 10, 1, 8.2, py, 30, 4) )
    return frame(cnd(100, 5.4, 10.6, 0.6, 5.9, py, 30, 4) )
def ribbon(state):
    x = np.linspace(14, 186, 30); t = np.linspace(0, 1, 30)
    if state == 'spread': base = 100 - 70 * t; sp = 4 + 10 * t
    elif state == 'flat': base = 105 - 70 * (1 - (1 - t)**3); sp = 11 - 8 * t
    elif state == 'squeeze': base = 52 + 3 * np.sin(t * 14); sp = 1.2 + 0 * t
    else: base = 30 + 70 * t**1.4; sp = -(2 + 9 * t)
    out = ''
    for k, col in enumerate([K, Y, O, R]):
        off = (3 - k) * sp if state != 'squeeze' else (3 - k) * sp + 4 * np.sin(t * 11 + k * 1.7)
        out += poly(x, base + off * 1.0 * (1 if state != 'flip' else 1), col, 3.2)
    return frame(out)
def speed(kind):
    x = np.linspace(14, 186, 40); rs = np.random.RandomState(3); p = 62 + 22 * np.sin(np.linspace(0, 6, 40)) + rs.normal(0, 5, 40)
    def em(a, n):
        o = [a[0]]; k = 2 / (n + 1)
        for v in a[1:]: o.append(k * v + (1 - k) * o[-1])
        return np.array(o)
    out = poly(x, p, '#AAAAAA', 2)
    if kind in ('early', 'noisy'): out += poly(x, em(p, 5), R, 3.5)
    if kind == 'smooth': out += poly(x, em(p, 13), '#D4A300', 4)
    if kind == 'early': out += f'<circle cx="{x[9]}" cy="{em(p,5)[9]}" r="11" fill="none" stroke="{R}" stroke-width="3"/>'
    return frame(out)
def bg(kind):
    x = np.linspace(14, 186, 30); blue = np.full(30, 55.0); white = np.full(30, 75.0)
    if kind == 'above': p = 30 - 6 * np.sin(np.linspace(0, 5, 30))
    elif kind == 'between': p = 65 + 5 * np.sin(np.linspace(0, 5, 30))
    else: p = 100 + 6 * np.sin(np.linspace(0, 5, 30))
    return frame(poly(x, white, Wh, 4) + poly(x, blue, B, 4) + poly(x, p, '#333', 3))
def stage(n):
    x = np.linspace(14, 186, 30); t = np.linspace(0, 1, 30); v = 40 + 0 * t; p = 95 - 60 * t
    e5 = 88 - 62 * np.clip((t - .25) / .75, 0, 1) - 2; vw = np.full(30, 70.0)
    out = poly(x, vw, P, 3.5)
    if n in (1, 2): out += poly(x, 92 - 55 * np.clip((t - .2) / .8, 0, 1), R, 3.5)
    if n == 2: out += poly(x, 100 - 40 * np.clip((t - .35) / .65, 0, 1), K, 3.5)
    if n == 1: out += f'<circle cx="{x[11]}" cy="70" r="11" fill="none" stroke="{R}" stroke-width="3"/>'
    if n == 2: out += f'<circle cx="{x[22]}" cy="70" r="11" fill="none" stroke="{K}" stroke-width="3"/>'
    return frame(out)
def icon(sym, col): return frame(f'<text x="100" y="84" text-anchor="middle" font-family="PM" font-size="64" fill="{col}">{sym}</text>')

def notsignal(): return frame(f'<rect x="40" y="34" width="120" height="56" rx="12" fill="#fff" stroke="#1F2340" stroke-width="3"/><text x="100" y="72" text-anchor="middle" font-family="PM" font-size="24" fill="#1F2340">BUY / SELL</text><line x1="30" y1="100" x2="170" y2="22" stroke="{R}" stroke-width="7"/>')
def toppick():
    x = np.linspace(14, 186, 30); p = 30 + 70 * np.abs(np.linspace(-1, 1, 30))**0.9
    return frame(poly(x, 124 - p, '#333', 3.5) + f'<text x="100" y="118" text-anchor="middle" font-family="PM" font-size="30" fill="{R}">?</text><circle cx="100" cy="102" r="20" fill="none" stroke="{R}" stroke-width="3" stroke-dasharray="5 4"/>')
