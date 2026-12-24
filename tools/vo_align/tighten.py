# Tighten long pauses (never touches words), steady leveling, remap line + cue times.
import sys,json,subprocess,numpy as np,scipy.io.wavfile as wf
from ga import phrases
SR=48000
def run(audio,chf,stjson,tag,cue=None,lead=0.35,tail=0.8):
    CH=json.load(open(chf));A=json.load(open(stjson));st=list(A['st'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',audio,'-ac','1','-ar',str(SR),f'{tag}_48.wav'],check=True)
    sr,v=wf.read(f'{tag}_48.wav');v=v.astype(np.float64)
    P=phrases(v,sr,0.12)
    keep=[]  # (old_start, old_end) segments to keep
    s0=max(0,P[0][0]-lead)
    for i in range(len(P)):
        a,b=P[i]
        if i+1<len(P):
            g0,g1=b,P[i+1][0];gap=g1-g0
            # does a line start in this gap?
            ks=[k for k in range(1,len(st)) if g0-0.15<=st[k]<=g1+0.15]
            if ks:
                prev=CH[ks[0]-1].rstrip();sent=prev[-1:] in '.?!:'
                mx=0.62 if sent else 0.34
            else: mx=0.30
            if gap>mx:
                h=mx/2;keep.append((s0,g0+h));s0=g1-h
        else:
            keep.append((s0,min(len(v)/sr,b+tail)))
    # build new audio with 8ms fades at each join
    out=[];f=int(0.008*sr);mp=[];t_new=0
    for a,b in keep:
        seg=v[int(a*sr):int(b*sr)].copy()
        if len(seg)>2*f: seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f)
        out.append(seg);mp.append((a,b,t_new));t_new+=len(seg)/sr
    nv=np.concatenate(out)
    # faint room tone where the recording is digitally silent (smooth 30ms crossfade)
    rng=np.random.default_rng(7);nz=rng.standard_normal(len(nv))
    from scipy.signal import lfilter
    nz=lfilter([0.05],[1,-0.95],nz);nz*=4.0/np.sqrt((nz**2).mean())
    z=(np.abs(nv)<1.5).astype(float);k=int(0.03*sr);z=np.convolve(z,np.ones(k)/k,'same')
    nv=nv+nz*z
    def M(t):
        for a,b,n in mp:
            if t<a: return n
            if t<=b: return n+(t-a)
        return t_new
    wf.write(f'{tag}_tight.wav',sr,np.clip(nv,-32768,32767).astype(np.int16))
    nst=[round(M(s),3) for s in st];nend=round(M(A['end']),3)
    ncue={k:[round(M(x),3) for x in vals] for k,vals in (cue or {}).items()}
    # steady leveling: gentle compressor, then one fixed gain to -16 LUFS, peak limiter
    pre='acompressor=threshold=-26dB:ratio=2:attack=25:release=300:knee=8,'
    j=subprocess.run(['ffmpeg','-v','info','-i',f'{tag}_tight.wav','-af',pre+'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    d=json.loads(j[j.rindex('{'):j.rindex('}')+1])
    ln=f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}:linear=true"
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{tag}_tight.wav','-af',pre+ln+',alimiter=limit=0.89:attack=5:release=80:asc=1','-ar','48000',f'{tag}_final.wav'],check=True)
    L=len(nv)/sr
    print(tag,f'old {len(v)/sr:.1f}s -> new {L:.1f}s  ({len(keep)-1} pauses shortened)')
    return nst,nend,ncue,L
if __name__=='__main__':
    pass
