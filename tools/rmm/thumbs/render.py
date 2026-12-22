import sys
from playwright.sync_api import sync_playwright
ns=[int(a) for a in sys.argv[1:]] or range(1,14)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':720})
    pg.goto('file:///home/claude/rmm/thumbs/thumbs.html');pg.evaluate("Promise.all(['40px PM','700 40px CV'].map(f=>document.fonts.load(f)))");pg.wait_for_timeout(600)
    for n in ns:
        pg.evaluate(f"render({n})");pg.locator('#c').screenshot(path=f'/home/claude/rmm/thumbs/RMM_T{n:02d}.png')
    b.close()
import cv2,numpy as np
ims=[cv2.resize(cv2.imread(f'/home/claude/rmm/thumbs/RMM_T{n:02d}.png'),(640,360)) for n in range(1,14)]
while len(ims)<16: ims.append(np.zeros((360,640,3),np.uint8))
cv2.imwrite('/home/claude/rmm/thumbs/sheet.jpg',np.vstack([np.hstack(ims[i:i+4]) for i in range(0,16,4)]))
