# generic forced alignment: audio + chunk list -> per-chunk start/end, with flags
import sys,json,re,subprocess,numpy as np,scipy.io.wavfile as wf
from pocketsphinx import Decoder
def norm(w): return re.sub(r"\(\d\)|[^a-z0-9']","",w.lower())
NUM={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine'}
def toks(tx):
    tx=tx.replace('-',' ').replace('→',' ').replace('$','')
    out=[]
    for w in tx.split():
        n=norm(w)
        if n: out.append(n)
    return out
def sim(a,b):
    if a==b: return 2
    if len(a)>2 and len(b)>2 and a[:3]==b[:3]: return 1
    return -1
def nw(A,B):
    n,m=len(A),len(B);D=np.zeros((n+1,m+1));T=np.zeros((n+1,m+1),np.int8)
    D[:,0]=-np.arange(n+1)*0.6;D[0,:]=-np.arange(m+1)*0.6
    S=np.array([[sim(a,b) for b in B] for a in A]) if n and m else None
    for i in range(1,n+1):
        for j in range(1,m+1):
            c0=D[i-1,j-1]+S[i-1,j-1];c1=D[i-1,j]-0.6;c2=D[i,j-1]-0.6
            if c0>=c1 and c0>=c2: D[i,j]=c0;T[i,j]=0
            elif c1>=c2: D[i,j]=c1;T[i,j]=1
            else: D[i,j]=c2;T[i,j]=2
    i,j=n,m;M={}
    while i>0 and j>0:
        k=T[i,j]
        if k==0:
            if S[i-1,j-1]>0:M[i-1]=j-1
            i-=1;j-=1
        elif k==1:i-=1
        else:j-=1
    return M
def phrases(v,sr,gap=0.2):
    fr=sr//100;m=len(v)//fr;db=20*np.log10(np.sqrt((v[:m*fr].reshape(m,fr)**2).mean(1))+1e-9)
    th=np.percentile(db,95)-30;sp=db>th;segs=[];i=0
    while i<m:
        if sp[i]:
            j=i
            while j<m and sp[j]:j+=1
            segs.append([i/100,j/100]);i=j
        else:i+=1
    g=[]
    for s in segs:
        if g and s[0]-g[-1][1]<gap:g[-1][1]=s[1]
        else:g.append(s)
    return [s for s in g if s[1]-s[0]>0.15]
def run(audio,CH,tag):
    w=f'{tag}_16k.wav';subprocess.run(['ffmpeg','-v','error','-y','-i',audio,'-ac','1','-ar','16000',w],check=True)
    sr,v=wf.read(w)
    d=Decoder(samprate=16000);d.start_utt();d.process_raw(v.astype(np.int16).tobytes(),full_utt=True);d.end_utt()
    W=[(s.word,s.start_frame/100,s.end_frame/100) for s in d.seg() if not s.word.startswith('<') and s.word not in('[NOISE]','<sil>','[SPEECH]')]
    json.dump(W,open(f'{tag}_asr.json','w'))
    v=v.astype(float);P=phrases(v,sr)
    A=[];own=[]
    for k,l in enumerate(CH):
        for t in toks(l):A.append(t);own.append(k)
    B=[norm(x[0]) for x in W];M=nw(A,B)
    K=len(CH);st=[];q=[];le=[]
    for k in range(K):
        idx=[i for i in range(len(A)) if own[i]==k and i in M];tot=sum(1 for o in own if o==k)
        q.append(len(idx)/max(1,tot))
        if idx:
            i0=idx[0];pos=i0-own.index(k);st.append(W[M[i0]][1]-pos*0.33);le.append(W[M[idx[-1]]][2])
        else: st.append(None);le.append(None)
    # snap to the phrase start that follows the previous line's last word
    for k in range(K):
        if st[k] is None: continue
        lo=le[k-1]-0.08 if k and le[k-1] is not None else -1
        c=[p[0] for p in P if p[0]>=lo and abs(p[0]-st[k])<1.0]
        if c: st[k]=min(c,key=lambda z:abs(z-st[k]))
    # fill missing by interpolation over word counts
    for k in range(K):
        if st[k] is None:
            a=max([j for j in range(k) if st[j] is not None],default=None);b=min([j for j in range(k+1,K) if st[j] is not None],default=None)
            if a is not None and b is not None: st[k]=st[a]+(st[b]-st[a])*(k-a)/(b-a)
            elif a is not None: st[k]=st[a]+1.5*(k-a)
            else: st[k]=P[0][0]
    for k in range(1,K): st[k]=max(st[k],st[k-1]+0.6)
    end=P[-1][1]
    # pacing flags
    wc=[max(1,len(toks(l))) for l in CH];durs=[(st[k+1] if k+1<K else end)-st[k] for k in range(K)]
    rate=sum(durs)/sum(wc);flags=[]
    for k in range(K):
        r=durs[k]/(wc[k]*rate)
        if q[k]<0.34 or ((r<0.55 or r>1.8) and wc[k]>=3): flags.append((k,round(q[k],2),round(r,2),round(st[k],1),CH[k]))
    return st,end,q,flags,len(v)/sr
if __name__=='__main__':
    audio,chfile,tag=sys.argv[1:4];CH=json.load(open(chfile))
    st,end,q,flags,L=run(audio,CH,tag)
    json.dump({'st':st,'end':end,'q':q,'len':L},open(f'{tag}_align.json','w'))
    print(tag,'chunks',len(CH),'voice',round(st[0],2),'-',round(end,2),'of',round(L,1),'avg match',round(sum(q)/len(q),2))
    for f in flags: print('  FLAG',f)
