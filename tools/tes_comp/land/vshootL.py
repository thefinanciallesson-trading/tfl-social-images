import sys,subprocess,base64
from playwright.sync_api import sync_playwright
import os; JQ=float(os.environ.get('JQ','0.92'))
html,out=sys.argv[1],sys.argv[2]; times=[float(x) for x in sys.argv[3:]]
with sync_playwright() as pw:
    b=pw.chromium.launch(); pg=b.new_page(viewport={'width':1080,"height":1920})
    pg.goto('file://'+html); pg.evaluate("Promise.all(['40px PM','700 40px CV','italic 30px CV','30px PH'].map(f=>document.fonts.load(f)))"); pg.wait_for_timeout(500)
    if times:
        for t in times:
            u=pg.evaluate(f"(draw({t}),document.getElementById('out').toDataURL('image/jpeg',0.9))")
            open(f'{out}_{t}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
    else:
        DUR=float(pg.evaluate("window.DUR")); FPS=30
        ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',out],stdin=subprocess.PIPE)
        for f in range(int(DUR*FPS)):
            u=pg.evaluate(f"(draw({f/FPS}),document.getElementById('out').toDataURL('image/jpeg',{JQ}))")
            ff.stdin.write(base64.b64decode(u.split(',')[1]))
        ff.stdin.close(); ff.wait()
    b.close()
