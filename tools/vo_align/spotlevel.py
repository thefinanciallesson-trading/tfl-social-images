import sys,numpy as np,scipy.io.wavfile as wf
def level(f,t0,t1,out,maxup=6.0):
    sr,v=wf.read(f);v=v.astype(float);a,b=int(t0*sr),int(t1*sr)
    w=int(0.08*sr);seg=v[a:b];env=np.sqrt(np.convolve(seg**2,np.ones(w)/w,'same'))+1e-3;db=20*np.log10(env)
    sp=db>db.max()-25;target=np.percentile(db[sp],80)
    g=np.where(sp,np.clip(target-db,0,maxup),0.0)
    k=int(0.06*sr);g=np.convolve(g,np.ones(k)/k,'same')
    # fade the correction in/out at the span edges
    r=int(0.05*sr);g[:r]*=np.linspace(0,1,r);g[-r:]*=np.linspace(1,0,r)
    ns=seg*10**(g/20);pk=np.abs(ns).max();lim=0.89*32767
    if pk>lim:
        over=np.abs(ns)>lim;ns=np.where(over,np.sign(ns)*(lim+np.tanh((np.abs(ns)-lim)/2000)*800),ns)
    v[a:b]=ns
    wf.write(out,sr,v.astype(np.int16));return target
if __name__=='__main__': level(sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4])
