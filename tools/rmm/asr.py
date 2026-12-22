import sys,subprocess,json
from pocketsphinx import Decoder,Config
import numpy as np, scipy.io.wavfile as wf
from seg import U,F
def run(n,t0=None,t1=None):
    w=f'l{n}_16k.wav';subprocess.run(['ffmpeg','-v','error','-y','-i',U+F[n],'-ac','1','-ar','16000',w],check=True)
    sr,v=wf.read(w)
    if t0 is not None: v=v[int(t0*sr):int(t1*sr)]
    d=Decoder(samprate=16000)
    d.start_utt();d.process_raw(v.astype(np.int16).tobytes(),full_utt=True);d.end_utt()
    return [(s.word,round(s.start_frame/100+(t0 or 0),2),round(s.end_frame/100+(t0 or 0),2)) for s in d.seg() if not s.word.startswith('<') and s.word not in('[NOISE]','<sil>')]
if __name__=='__main__':
    n=int(sys.argv[1]);a=float(sys.argv[2]);b=float(sys.argv[3])
    print(' '.join(f'{w}@{s}' for w,s,e in run(n,a,b)))
