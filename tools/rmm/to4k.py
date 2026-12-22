import sys
s=open(sys.argv[1]).read()
n0=s.count('4/3')
s=s.replace('width="2560" height="1440"','width="3840" height="2160"').replace('p.width=2560;p.height=1440','p.width=3840;p.height=2160').replace('g.scale(4/3,4/3)','g.scale(2,2)').replace('x.setTransform(4/3,0,0,4/3,0,0)','x.setTransform(2,0,0,2,0,0)')
print(sys.argv[1],'remaining 4/3:',s.count('4/3'),'of',n0)
open(sys.argv[2],'w').write(s)
