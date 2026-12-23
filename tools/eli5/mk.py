import sys
HEAD='''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:PM;src:url(file:///home/claude/tfl-social-images/tools/trading_nb/fonts/PermanentMarker-Regular.ttf)}
@font-face{font-family:CV;src:url("file:///home/claude/tfl-social-images/tools/trading_nb/fonts/Caveat%5Bwght%5D.ttf");font-weight:400 700}
@font-face{font-family:PH;src:url(file:///home/claude/tfl-social-images/tools/trading_nb/fonts/PatrickHand-Regular.ttf)}
html,body{margin:0}canvas{display:block}</style></head><body><canvas id="c" width="1080" height="1920"></canvas>
<script src="../eng.js"></script><script src="NAME.js"></script></body></html>'''
for n in sys.argv[1:]:
    open(f'eps/{n}.html','w').write(HEAD.replace('NAME',n))
