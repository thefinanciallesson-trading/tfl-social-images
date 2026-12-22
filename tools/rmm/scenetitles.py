import json,sys
from playwright.sync_api import sync_playwright
B='/home/claude/rmm/build/';out={}
ns=[int(a) for a in sys.argv[1:]]
with sync_playwright() as pw:
    b=pw.chromium.launch();pg=b.new_page(viewport={'width':640,'height':360})
    for n in ns:
        pg.goto(f'file://{B}l{n}_built.html');pg.wait_for_timeout(300)
        sc=json.load(open(B+f'l{n}_script.json'))['scenes'];T={}
        for s,a,e in sc:
            t=pg.evaluate(f"(()=>{{window._T=null;const o=title;title=function(t){{window._T=t;return o.apply(this,arguments)}};try{{draw({(a+e)/2})}}catch(err){{}};title=o;return window._T}})()")
            T[s]=t
        out[n]=T
    b.close()
json.dump(out,open('scenetitles.json','w'));print(out)
