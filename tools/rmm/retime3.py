import json,re
B='/home/claude/rmm/build/';V='/home/claude/rmm/vo/'
R={};[R.update(json.load(open(V+f))) for f in ['align_14_15_16_17_18_19.json','align_20_21_22_23_24.json']]
O1,O2=(0.63,5.98),(7.26,12.62)
for n in range(14,25):
    old=json.load(open(B+f'silent_bak/l{n}_script.json'));r=R[str(n)]
    L=old['lines'];K=len(L)-2;lines=[]
    for k in range(K): lines.append({'s':L[k]['s'],'t0':round(r['st'][k]-0.25,2),'t1':round(r['en'][k]+0.15,2),'tx':L[k]['tx']})
    T=r['end']+0.9; off=T-O1[0]
    lines.append({'s':L[K]['s'],'t0':round(off+O1[0]-0.25,2),'t1':round(off+O1[1]+0.15,2),'tx':L[K]['tx']})
    lines.append({'s':L[K+1]['s'],'t0':round(off+O2[0]-0.25,2),'t1':round(off+O2[1]+0.15,2),'tx':L[K+1]['tx']})
    scn={}
    for x in lines:
        a=scn.setdefault(x['s'],[x['t0'],x['t1']]);a[1]=x['t1']
    sc=[[s,scn[s][0]-0.35,scn[s][1]+0.35] for s in sorted(scn,key=lambda s:scn[s][0])];sc[0][1]=0;sc[-1][2]+=1.5
    for i in range(1,len(sc)):
        m=round((sc[i-1][2]+sc[i][1])/2,2);sc[i-1][2]=m;sc[i][1]=m
    S={'lines':lines,'scenes':sc,'dur':round(sc[-1][2],2)}
    json.dump(S,open(B+f'l{n}_script.json','w'))
    json.dump({'outro_at':round(off,3),'dur':S['dur']},open(V+f'mix_{n}.json','w'))
    h=open(B+f'silent_bak/l{n}_built.html').read()
    i=h.find(', SC=');j=h.find(";",i)
    # SC json ends right before ';' following; verify parse
    oldsc=json.loads(h[i+5:j]);assert 'lines' in oldsc
    h=h[:i+5]+json.dumps(S)+h[j:]
    open(B+f'l{n}_built.html','w').write(h)
    print(n,'dur',S['dur'],'old',old['dur'])
