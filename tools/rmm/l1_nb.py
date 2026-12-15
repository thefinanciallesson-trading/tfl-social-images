import sys, os, importlib.util
spec = importlib.util.spec_from_file_location('mk', '/home/claude/tfl-social-images/tools/trading_nb/make.py'); mk = importlib.util.module_from_spec(spec); spec.loader.exec_module(mk)
def row(mark, mc, h, p):
    return (f'<div class="blk step"><div class="num" style="color:{mc};font-size:38px">{mark}</div><div><div class="h">{h}</div><div class="p">{p}</div></div></div>')
def blocks(_):
    col = ['<div class="blk kick">Lesson 1 · one more thing</div>',
           '<div class="blk"><div class="t1">WHAT THIS</div><div class="t2">METHOD IS NOT</div></div>',
           row('✗', '#C8423B', 'A SIGNAL SERVICE', 'No automatic buy or sell buttons. Every stage is a reason to evaluate, in context.'),
           row('✗', '#C8423B', 'TOP AND BOTTOM PICKING', 'You don\'t guess the turn. You wait for the market to show a new direction developing.'),
           row('✗', '#C8423B', 'TRADING EVERY MOVE', 'Choppy market, squeezed Rainbow? Sitting out is part of the method.'),
           '<div class="blk tip"><div class="h">WHAT IT IS</div><div class="p">A patient way to read momentum: develop → confirm → hold → exit.</div></div>',
           '<div class="blk"><div style="font-family:CV;font-weight:700;font-size:30px;color:#C8423B">Education only. Not a trade signal.</div></div>']
    out = ['<div style="position:absolute;left:140px;right:64px;top:62px;height:1080px;display:flex;flex-direction:column;justify-content:space-between">' + ''.join(col).replace('class="blk', 'style="position:relative;left:0;right:0" class="blk') + '</div>']
    out.append('<div class="blk icon" style="transform:rotate(3deg)"><div class="badge"><div class="a">TFL ACADEMY</div><div class="b">Rainbow Momentum Method</div></div></div>')
    out.append('<div class="blk foot" style="top:1196px"><svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#1F2340" stroke-width="4"/><circle cx="32" cy="25" r="10" fill="none" stroke="#1F2340" stroke-width="4"/><path d="M14 52 C18 40 46 40 50 52" fill="none" stroke="#1F2340" stroke-width="4"/></svg><div><div class="h">@THEFINANCIALLESSON</div><div class="p">Follow for one trading lesson at a time</div><div class="q">Education only. Not financial advice. Trading involves risk.</div></div></div>')
    out.append('<div class="blk sticky" style="top:1136px"><svg width="30" height="38" viewBox="0 0 30 38" style="margin-top:16px"><path d="M4 2 H26 V36 L15 27 L4 36 Z" fill="#C8423B" stroke="#1F2340" stroke-width="3"/></svg><div class="a">SAVE THIS</div><div class="b">for later</div></div>')
    return '\n'.join(out)
mk.blocks = blocks
mk.TPL = mk.TPL.replace('.margin{display:none}', '.margin{position:absolute;left:108px;top:0;bottom:0;width:3px;background:#E8A0A0}')
from playwright.sync_api import sync_playwright
dd = '/home/claude/work/tnb_RMM_L01'; os.makedirs(dd, exist_ok=True); open(f'{dd}/has_icon', 'w').close()
with sync_playwright() as pw:
    br = pw.chromium.launch(); pg = br.new_page(viewport={'width': 1080, 'height': 1350}); nl = mk.render_layers(pg, {}, dd); br.close()
from PIL import Image
Image.open(f'{dd}/post.png').convert('RGB').save('/home/claude/rmm/out/RMM_L01_Notebook_post.png')
mk.animate(dd, nl, '/home/claude/rmm/out/RMM_L01_Notebook.mp4'); print('layers', nl)
