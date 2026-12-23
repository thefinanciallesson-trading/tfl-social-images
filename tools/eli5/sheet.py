import sys,subprocess,os,re,json
from PIL import Image
name=sys.argv[1];args=sys.argv[2:]
js=open(f'eps/{name}.js').read()
CH=json.loads(re.search(r'const CH=(\[.*?\]);',js,re.S).group(1))
t0=0.5;T=[]
for s in CH:
    d=max(1.5,len(s.split(' '))/2.7+0.55);T.append(t0);t0+=d
def tt(a):
    if a.startswith('c'):
        i,_,o=a[1:].partition('+');return round(T[int(i)]+(float(o) if o else 1.0),2)
    return float(a)
ts=[tt(a) for a in args]
subprocess.run(['python3','/home/claude/rmm/shorts/vshoot.py',os.path.abspath(f'eps/{name}.html'),f'/tmp/sh_{name}']+[str(t) for t in ts],stdout=subprocess.DEVNULL)
ims=[Image.open(f'/tmp/sh_{name}_{t}.jpg').crop((0,100,1080,1560)).resize((432,584)) for t in ts]
cols=min(4,len(ims));rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(432*cols,584*rows),'white')
for i,im in enumerate(ims):S.paste(im,((i%cols)*432,(i//cols)*584))
S.save(f'/home/claude/rmm/eli5/sheet_{name}.jpg',quality=85)
print('dur',round(t0+1.2,1))
