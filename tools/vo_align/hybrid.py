import json,sys
from dp import dp,spoken_words
def hyb(n,gap):
    tag=f'e{n}';CH,dst,end,P,rate,wc=dp(tag,f'ch{n}.json',gap)
    A=json.load(open(tag+'_align.json'));K=len(CH);st=[]
    for k in range(K):
        st.append(A['st'][k] if A['q'][k]>=0.34 and A['st'][k] is not None else dst[k])
    for k in range(1,K): st[k]=max(st[k],st[k-1]+0.5)
    fl=[]
    for k in range(K):
        d=(st[k+1] if k+1<K else end)-st[k];r=d/(wc[k]*rate)
        if r<0.5 or r>1.9: fl.append((k,round(r,2),round(st[k],1),CH[k]))
    json.dump({'st':st,'end':end},open(tag+'_final.json','w'))
    return fl
if __name__=='__main__':
    for n in sys.argv[1:]:
        g=json.load(open('gapbest.json')).get(n,0.1)
        fl=hyb(n,g);print(n,'flags',fl)
