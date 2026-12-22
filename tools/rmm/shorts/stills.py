import sys, base64, json
from playwright.sync_api import sync_playwright
from PIL import Image
import io
ns=[int(a) for a in sys.argv[1:]]
with sync_playwright() as pw:
    b=pw.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920})
    for n in ns:
        pg.goto('file:///home/claude/rmm/shorts/gen/s%02d.html'%n)
        pg.evaluate("Promise.all(['40px PM','700 40px CV','italic 30px CV','30px PH'].map(f=>document.fonts.load(f)))"); pg.wait_for_timeout(300)
        sc=pg.evaluate("SC.scenes"); ims=[]
        err=pg.evaluate("(()=>{try{draw(0.1);return ''}catch(e){return e.stack}})()")
        if err: print(n,'ERR',err[:400]); continue
        for s in sc:
            t=s[2]-0.4
            u=pg.evaluate(f"(draw({t}),document.getElementById('c').toDataURL('image/jpeg',0.85))")
            ims.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((360,640)))
        W=Image.new('RGB',(360*5+40,640),'white')
        for i,im in enumerate(ims): W.paste(im,(i*370,0))
        W.save('chk/r%02d.jpg'%n)
    b.close()
