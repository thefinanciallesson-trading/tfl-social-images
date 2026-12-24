import sys,base64,io,json,numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
eps=sys.argv[1:];R={}
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    for n in eps:
        pg.goto(f'file:///home/claude/rmm/eli5/land/ep{n}.html');pg.evaluate("Promise.all(['40px PM','700 40px CV','30px PH'].map(f=>document.fonts.load(f)))");pg.wait_for_timeout(300)
        D=pg.evaluate('window.DUR');acc=None
        for k in range(24):
            t=D*(k+0.5)/24
            u=pg.evaluate(f"(draw({t}),document.getElementById('c').toDataURL('image/png'))")
            a=np.asarray(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))))[:,:,3]
            a=a[:2480]>8
            acc=a if acc is None else (acc|a)
        ys,xs=np.where(acc);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();pad=40
        R[n]=[int(max(0,x0-pad)),int(max(0,y0-pad)),int(min(2160,x1+pad)-max(0,x0-pad)),int(min(2480,y1+pad)-max(0,y0-pad))]
        print(n,R[n],flush=True)
    b.close()
old=json.load(open('crops.json')) if __import__('os').path.exists('crops.json') else {}
old.update(R);json.dump(old,open('crops.json','w'))
