import numpy as np, scipy.io.wavfile as wf, subprocess, json, sys, glob
U='/mnt/user-data/uploads/'
F={1:'fb77ebb2-RMM_L01_Big_Picture.m4a',2:'a1f616bf-RMM_L2_Candle.m4a',3:'48949fcb-RMM_L03_FastEMAs.m4a',4:'62d2f9f4-RMM_L04_SlowEMAs.m4a',5:'ed6fe87e-RMM_L_L05_Reading.m4a',6:'00480b40-RMM_L06_FuturesVWAP.m4a',7:'a9f968f2-RMM_L07_SessionVWAPs.m4a',8:'eada8c8c-RMM_L08_KeyLevels.m4a',9:'9c30789f-RMM_L09_Opening_Range.m4a',10:'793f08f8-RMMM_L10_RSI.m4a',11:'cf6e2417-RMM_L11_MACD.m4a',12:'e306236e-RMM_L12_LookLeft.m4a',13:'568a7cbc-RMM_L13_MarketConditions.m4a',14:'fbe3b73c-RMM_L14_BePatient.m4a',15:'d6407287-RMM_L15_RedCross.m4a',16:'61617eaa-RMM_L16_BlackCross.m4a',17:'53022f18-RMM_L17_ReversalPlaybook.m4a',18:'27a73df1-RMM_L18_FailedReversal.m4a',19:'ec7ba529-RMM_L19_ContinuationPlaybook.m4a',20:'c5c50807-RMM_L20_PullbackOrReversal.m4a',21:'efa1957b-RMM_L21_LookLeftWhileManaging.m4a',22:'c39dc119-RMM_L22_WickVsBody.m4a',23:'6e8f228a-RMM_L23_ThreeLevels.m4a',24:'63311a51-RMM_L24_BlackEMAPullback.m4a'}
def load(n):
    w=f'l{n}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',U+F[n],'-ac','1','-ar','48000',w],check=True)
    sr,v=wf.read(w);return sr,v.astype(float)
def phrases(v,sr,gap=0.25):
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
if __name__=='__main__':
    for n in range(1,10):
        sr,v=load(n);P=phrases(v,sr)
        S=json.load(open(f'/home/claude/rmm/build/l{n}_script.json'))['lines']
        words=sum(len(l['tx'].split()) for l in S[:-2]);sp=sum(b-a for a,b in P)
        gaps=sorted([P[i+1][0]-P[i][1] for i in range(len(P)-1)],reverse=True)
        print(n,f'len {len(v)/sr:.1f}s phrases {len(P)} speech {sp:.1f}s words {words} s/word {sp/words:.3f} lines {len(S)-2} topgaps',[round(g,1) for g in gaps[:len(S)-1]][-4:], 'first',P[0],'last',P[-1])
