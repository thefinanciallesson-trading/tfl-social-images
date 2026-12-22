import sys,json,subprocess,numpy as np,scipy.io.wavfile as wf
n=int(sys.argv[1]);f=sys.argv[2]
subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-ac','1','-ar','16000','chk.wav'],check=True)
sr,a=wf.read('chk.wav');a=a.astype(float);fr=160;m=len(a)//fr
db=20*np.log10(np.sqrt((a[:m*fr].reshape(m,fr)**2).mean(1))+1e-9);sp=db>np.percentile(db,95)-28
S=json.load(open(f'/home/claude/rmm/build/l{n}_script.json'))['lines'];bad=[]
for k,l in enumerate(S):
    i0,i1=int(l['t0']*100),int(l['t1']*100);cov=sp[i0:i1].mean()
    # voice outside any caption?
    if cov<0.45: bad.append((k,round(l['t0'],1),round(cov,2)))
inside=np.zeros(m,bool)
for l in S: inside[int(l['t0']*100):int(l['t1']*100)]=True
orphan=(sp&~inside).sum()/100
print(f'L{n}: {len(S)} lines, low-coverage lines {bad}, voice outside captions {orphan:.1f}s, mean level {np.percentile(db,95):.1f}dB')
