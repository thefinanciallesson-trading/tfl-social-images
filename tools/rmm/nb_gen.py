import sys, os, importlib.util
spec = importlib.util.spec_from_file_location('mk', '/home/claude/tfl-social-images/tools/trading_nb/make.py'); mk = importlib.util.module_from_spec(spec); spec.loader.exec_module(mk)
mk.TPL = mk.TPL.replace('.margin{display:none}', '.margin{position:absolute;left:108px;top:0;bottom:0;width:3px;background:#E8A0A0}')
import nb_vis as V
def row(svg, mc, h, p): return (f'<div class="blk"><div style="display:flex;gap:26px;align-items:center"><div style="flex:0 0 222px;height:138px;background:#fff;border:3px solid #1F2340;border-radius:12px;overflow:hidden;box-shadow:3px 4px 0 rgba(31,35,64,.15)">{svg}</div>'
    f'<div><div style="font-family:PM;font-size:34px;color:{mc};line-height:1.1">{h}</div><div style="font-family:PH;font-size:29px;color:#1F2340;line-height:1.2;margin-top:4px">{p}</div></div></div></div>')
def build(cfg, name):
    def blocks(_):
        col = [f'<div class="blk kick">{cfg["kick"]}</div>', f'<div class="blk"><div class="t1">{cfg["t1"]}</div><div class="t2">{cfg["t2"]}</div></div>']
        col += [row(*r) for r in cfg['rows']]
        col += [f'<div class="blk tip"><div class="h">{cfg["tip"][0]}</div><div class="p">{cfg["tip"][1]}</div></div>',
                '<div class="blk"><div style="font-family:CV;font-weight:700;font-size:30px;color:#C8423B">Education only. Not a trade signal.</div></div>']
        out = ['<div style="position:absolute;left:140px;right:64px;top:62px;height:1080px;display:flex;flex-direction:column;justify-content:space-between">' + ''.join(col).replace('class="blk', 'style="position:relative;left:0;right:0" class="blk') + '</div>']
        out.append('<div class="blk icon" style="transform:rotate(3deg)"><div class="badge"><div class="a">TFL ACADEMY</div><div class="b">Rainbow Momentum Method</div></div></div>')
        out.append('<div class="blk foot" style="top:1196px"><svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#1F2340" stroke-width="4"/><circle cx="32" cy="25" r="10" fill="none" stroke="#1F2340" stroke-width="4"/><path d="M14 52 C18 40 46 40 50 52" fill="none" stroke="#1F2340" stroke-width="4"/></svg><div><div class="h">@THEFINANCIALLESSON</div><div class="p">Follow for one trading lesson at a time</div><div class="q">Education only. Not financial advice. Trading involves risk.</div></div></div>')
        out.append('<div class="blk sticky" style="top:1136px"><svg width="30" height="38" viewBox="0 0 30 38" style="margin-top:16px"><path d="M4 2 H26 V36 L15 27 L4 36 Z" fill="#C8423B" stroke="#1F2340" stroke-width="3"/></svg><div class="a">SAVE THIS</div><div class="b">for later</div></div>')
        return '\n'.join(out)
    mk.blocks = blocks
    from playwright.sync_api import sync_playwright
    dd = f'/home/claude/work/tnb_{name}'; os.makedirs(dd, exist_ok=True); open(f'{dd}/has_icon', 'w').close()
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page(viewport={'width': 1080, 'height': 1350}); nl = mk.render_layers(pg, {}, dd); br.close()
    from PIL import Image
    Image.open(f'{dd}/post.png').convert('RGB').save(f'/home/claude/rmm/build/sb/{name}_post.png')
    if len(sys.argv) > 1 and sys.argv[1] == 'render': mk.animate(dd, nl, f'/home/claude/rmm/out/{name}.mp4')
R, G, B, I = '#C8423B', '#1E8A43', '#2747C9', '#1F2340'
CF = {
 'RMM_L01_Notebook': dict(kick='Lesson 1 · one more thing', t1='WHAT THIS', t2='METHOD IS NOT', rows=[
   (V.notsignal(), R, 'A SIGNAL SERVICE', 'No automatic buttons. Every stage is evaluated in context.'),
   (V.toppick(), R, 'TOP AND BOTTOM PICKING', 'You wait for the market to show a new direction developing.'),
   (V.ribbon('squeeze'), R, 'TRADING EVERY MOVE', 'Choppy, squeezed Rainbow? Sitting out is part of the method.')],
   tip=('WHAT IT IS', 'A patient way to read momentum: develop → confirm → hold → exit.')),
 'RMM_L02_Notebook': dict(kick='Lesson 2 · one more thing', t1='WHAT WICKS', t2='CAN TELL YOU', rows=[
   (V.wick('upper'), R, 'LONG UPPER WICK', 'Price pushed higher, then got pushed back down before the close.'),
   (V.wick('lower'), G, 'LONG LOWER WICK', 'Price dropped, then got pulled back up before the close.'),
   (V.wick('doji'), B, 'BIG WICKS, SMALL BODY', 'A tug-of-war. Neither side won those 5 minutes.')],
   tip=('ONE CANDLE = ONE CLUE', 'Read it with the candles around it, and always wait for the close.')),
 'RMM_L03_Notebook': dict(kick='Lesson 3 · one more thing', t1='WHY FAST LINES', t2='WHIPSAW', rows=[
   (V.speed('early'), R, 'EARLY', 'The red 5 reacts first, so it catches turns sooner.'),
   (V.speed('noisy'), R, 'NOISY', 'It also follows small wiggles, so it flips more in chop.'),
   (V.speed('smooth'), '#B08A00', 'SMOOTHER = LATER', 'The yellow 13 filters noise, but turns later.')],
   tip=('THE TRADE-OFF', 'Speed vs. noise. That is why every fast-line move needs context.')),
 'RMM_L04_Notebook': dict(kick='Lesson 4 · one more thing', t1='SLOW LINES =', t2='BACKGROUND', rows=[
   (V.bg('above'), G, 'ABOVE BLUE AND WHITE', 'The broader background has been supportive.'),
   (V.bg('between'), B, 'BETWEEN THEM', 'A mixed background. Pay extra attention.'),
   (V.bg('below'), R, 'BELOW BLUE AND WHITE', 'A weak background, even if the fast lines bounce.')],
   tip=('BACKGROUND, NOT A SIGNAL', 'Blue and white set the scene. They do not tell you when to act.')),
 'RMM_L05_Notebook': dict(kick='Lesson 5 · one more thing', t1='A RAINBOW', t2='FLATTENS FIRST', rows=[
   (V.ribbon('spread'), G, '1 · SPREAD', 'Fanned out and sloping. Momentum is healthy.'),
   (V.ribbon('flat'), '#B08A00', '2 · SLOPE FADES', 'The lines flatten and draw closer.'),
   (V.ribbon('squeeze'), R, '3 · SQUEEZE', 'Lines tangle. RSI near 50, MACD flat.'),
   (V.ribbon('flip'), I, '4 · ORDER MAY FLIP', 'If a new direction develops, the stack turns over.')],
   tip=('NOT EVERY SQUEEZE FLIPS', 'Sometimes the trend resumes. A squeeze means watch closely.')),
}
for name, cfg in CF.items(): build(cfg, name)
