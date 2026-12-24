import json,sys,numpy as np,scipy.io.wavfile as wf
from ga import phrases,toks
def spoken_words(l):
    n=0
    for w in l.replace('-',' ').split():
        d=sum(c.isdigit() for c in w)
        n+= (1 if d==0 else 1+min(4,d//2))   # numbers take longer to say
    return max(1,n)
import os
MAXP=int(os.environ.get("MAXP","8"))
def dp(tag,chf,gap=0.2):
    A=json.load(open(tag+'_align.json'));CH=json.load(open(chf));K=len(CH)
    sr,v=wf.read(tag+'_16k.wav');P=phrases(v.astype(float),sr,gap);n=len(P)
    wc=[spoken_words(l) for l in CH];span=P[-1][1]-P[0][0];rate=span/sum(wc)
    s=A['st'];q=A['q'];INF=1e18
    C=np.full((K+1,n+1),INF);B=np.zeros((K+1,n+1),int);C[0][0]=0
    def cost(k,i,j):
        D=P[j-1][1]-P[i][0]+(P[j][0]-P[j-1][1] if j<n else 0.6)  # chunk shows until next starts
        E=wc[k]*rate;c=((D-E)/(E*0.5+0.8))**2
        if q[k]>=float(os.environ.get("QT","0.5")): c+=float(os.environ.get("AW","0.6"))*((P[i][0]-s[k])/0.8)**2
        if i>0: c-=0.4*min(1.5,P[i][0]-P[i-1][1])  # prefer boundaries at long pauses
        return c
    for k in range(K):
        for i in range(n):
            if C[k][i]>=INF: continue
            for j in range(i+1,min(n,i+MAXP)+1):
                if k==K-1 and j!=n: continue
                c=C[k][i]+cost(k,i,j)
                if c<C[k+1][j]: C[k+1][j]=c;B[k+1][j]=i
    j=n;st=[]
    for k in range(K,0,-1): i=B[k][j];st.append(P[i][0]);j=i
    st=st[::-1]
    return CH,st,P[-1][1],P,rate,wc
if __name__=='__main__':
    tag,chf=sys.argv[1:3];CH,st,end,P,rate,wc=dp(tag,chf,float(sys.argv[3]) if len(sys.argv)>3 else 0.2)
    A=json.load(open(tag+'_align.json'))
    K=len(CH);fl=[]
    for k in range(K):
        d=(st[k+1] if k+1<K else end)-st[k];r=d/(wc[k]*rate)
        mark=''
        if r<0.6 or r>1.6: mark='  <-- pacing %.2f'%r;fl.append(k)
        if A['q'][k]>=0.5 and abs(A['st'][k]-st[k])>0.8: mark+='  <-- asr says %.1f'%A['st'][k];fl.append(k)
        print(f'{k:2d} {st[k]:6.2f}  {CH[k][:60]}{mark}')
    json.dump({'st':st,'end':end},open(tag+'_final.json','w'))
    print('flags',sorted(set(fl)))
