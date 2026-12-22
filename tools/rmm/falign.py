import json,re,sys,numpy as np
from asr import run
from seg import load,phrases
def norm(w): return re.sub(r"\(\d\)|[^a-z0-9']","",w.lower())
def toks(tx): return [norm(w) for w in tx.replace('-',' ').split() if norm(w)]
def sim(a,b):
    if a==b: return 2
    if len(a)>2 and len(b)>2 and a[:3]==b[:3]: return 1
    return -1
def nw(A,B):
    n,m=len(A),len(B);D=np.zeros((n+1,m+1));T=np.zeros((n+1,m+1),int)
    D[:,0]=-np.arange(n+1)*0.6;D[0,:]=-np.arange(m+1)*0.6
    for i in range(1,n+1):
        for j in range(1,m+1):
            c=[D[i-1,j-1]+sim(A[i-1],B[j-1]),D[i-1,j]-0.6,D[i,j-1]-0.6];k=int(np.argmax(c));D[i,j]=c[k];T[i,j]=k
    i,j=n,m;M={}
    while i>0 and j>0:
        k=T[i,j]
        if k==0:
            if sim(A[i-1],B[j-1])>0:M[i-1]=j-1
            i-=1;j-=1
        elif k==1:i-=1
        else:j-=1
    return M
def align(n):
    S=json.load(open(f'/home/claude/rmm/build/l{n}_script.json'))['lines'][:-2]
    import os
    cf=f'asr_{n}.json'
    if os.path.exists(cf): W=json.load(open(cf))
    else: W=run(n);json.dump(W,open(cf,'w'))
    A=[];own=[]
    for k,l in enumerate(S):
        for t in toks(l['tx']):A.append(t);own.append(k)
    B=[norm(w) for w,s,e in W];M=nw(A,B)
    sr,v=load(n);P=phrases(v,sr,0.2)
    starts=[];q=[]
    for k in range(len(S)):
        idx=[i for i in range(len(A)) if own[i]==k and i in M]
        q.append(len(idx)/sum(1 for o in own if o==k))
        if idx:
            # first matched token; back off by its position in line
            i0=idx[0];pos=i0-own.index(k);t=W[M[i0]][1]-pos*0.35
            starts.append(t)
        else: starts.append(None)
    # line k starts at the first phrase that begins after the last matched word of line k-1
    lastend=[]
    for k in range(len(S)):
        idx=[i for i in range(len(A)) if own[i]==k and i in M]
        lastend.append(W[M[idx[-1]]][2] if idx else None)
    for k in range(1,len(S)):
        if lastend[k-1] is not None:
            c=[p[0] for p in P if p[0]>=lastend[k-1]-0.08]
            if c and (starts[k] is None or abs(c[0]-starts[k])<2.5): starts[k]=c[0]
    snap=[]
    for t in starts:
        if t is None: snap.append(None);continue
        c=min(P,key=lambda p:abs(p[0]-t));snap.append(c[0] if abs(c[0]-t)<1.2 else t)
    ends=[]
    for k in range(len(S)):
        nxt=snap[k+1] if k+1<len(S) else 1e9
        e=max([p[1] for p in P if p[1]<=nxt+0.05 and p[0]>=snap[k]-0.05] or [snap[k]+2]);ends.append(e)
    return S,snap,ends,q,P
if __name__=='__main__':
    R={}
    for n in map(int,sys.argv[1:]):
        S,st,en,q,P=align(n)
        R[n]={'st':st,'en':en,'q':q,'end':P[-1][1]}
        print(n,[f'{s:.1f}-{e:.1f}({qq:.2f})' if s is not None else 'NONE' for s,e,qq in zip(st,en,q)],'voice_end',P[-1][1])
    json.dump(R,open('align_'+'_'.join(sys.argv[1:])+'.json','w'))
