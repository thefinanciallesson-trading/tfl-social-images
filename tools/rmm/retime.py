import json,subprocess,sys
B='/home/claude/rmm/build/';V='/home/claude/rmm/vo/'
R={**json.load(open(V+'align_1_2_3_4_5.json')),**json.load(open(V+'align_6_7_8_9.json'))}
R['1']['st'][13]=112.2; R['1']['en'][12]=111.2   # manual fix (ASR mis-snap)
O1,O2=(0.63,5.98),(7.26,12.62)
for n in range(1,10):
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
    json.dump({'lines':lines,'scenes':sc,'dur':round(sc[-1][2],2)},open(B+f'l{n}_script.json','w'))
    json.dump({'outro_at':round(off,3),'dur':round(sc[-1][2],2)},open(V+f'mix_{n}.json','w'))
    print(n,'dur',round(sc[-1][2],1),'old',old['dur'])
