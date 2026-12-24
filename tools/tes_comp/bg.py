import sys;sys.path.insert(0,'/home/claude/rmm/vo2')
from capdata import EP
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import random
FD='/home/claude/tfl-social-images/tools/trading_nb/fonts/'
PM=lambda s:ImageFont.truetype(FD+'PermanentMarker-Regular.ttf',s);PH=lambda s:ImageFont.truetype(FD+'PatrickHand-Regular.ttf',s)
W,H=3840,2160;INK=(31,35,64);RED=(200,66,59);GRAY=(139,129,112);YEL=(255,221,69)
def base():
    im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im)
    for y in range(H):
        f=y/H;d.line([(0,y),(W,y)],fill=(int(168-26*f),int(142-24*f),int(102-18*f)))
    random.seed(3)
    for i in range(40000):
        X,Y=random.randrange(W),random.randrange(H);d.point((X,Y),fill=(120,100,70) if i%2 else (190,170,130))
    sh=Image.new('L',(W,H),0);ImageDraw.Draw(sh).rectangle([80,88,W-60,H-52],fill=110);sh=sh.filter(ImageFilter.GaussianBlur(14))
    im.paste((40,30,20),(0,0),sh)
    d.rectangle([60,60,W-60,H-60],fill=(248,244,234))
    for y in range(300,H-60,92): d.line([(60,y),(W-60,y)],fill=(201,214,230),width=4)
    d.line([(150,60),(150,H-60)],fill=(228,170,165),width=4)
    return im
def wrap(d,txt,font,maxw):
    words=txt.split();lines=[];cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if d.textlength(t,font=font)>maxw and cur: lines.append(cur);cur=w
        else: cur=t
    lines.append(cur);return lines
B=base()
for n in range(1,31):
    im=B.copy();d=ImageDraw.Draw(im);title=EP[n][0]
    X0=230;MW=1000
    d.text((X0,260),'TRADING, EXPLAINED SIMPLY',font=PH(64),fill=GRAY)
    d.text((X0,400),f'EPISODE {n}',font=PM(120),fill=RED)
    f=PM(130);L=wrap(d,title,f,MW)
    while len(L)>3: f=PM(f.size-10);L=wrap(d,title,f,MW)
    y=600
    for ln in L:
        w=d.textlength(ln,font=f);d.rectangle([X0-18,y+f.size*0.15,X0+w+18,y+f.size*1.15],fill=YEL);d.text((X0,y),ln,font=f,fill=INK);y+=int(f.size*1.25)
    # progress dots
    for k in range(30):
        cx=X0+20+(k%10)*95;cy=y+120+(k//10)*95;r=28
        d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=RED if k+1==n else ((46,158,91) if k+1<n else (220,214,200)))
    d.text((X0,y+430),f'{n} of 30',font=PH(60),fill=GRAY)
    # right panel
    RX=2620
    if n<30:
        d.text((RX,420),'UP NEXT',font=PH(64),fill=GRAY)
        nf=PM(84);ln=wrap(d,f'Ep {n+1}: {EP[n+1][0]}',nf,1000)
        yy=520
        for l in ln: d.text((RX,yy),l,font=nf,fill=INK);yy+=110
    else:
        d.text((RX,420),'THE FINAL EPISODE',font=PH(64),fill=GRAY)
    d.text((RX,1700),'www.thefinanciallesson.com',font=PM(60),fill=GRAY)
    d.text((RX,1800),'Educational content only. Not financial advice.',font=PH(46),fill=GRAY)
    d.text((RX,1860),'Trading involves risk of loss.',font=PH(46),fill=GRAY)
    im.save(f'bg{n:02d}.png')
B.save('bg_plain.png');print('ok')
