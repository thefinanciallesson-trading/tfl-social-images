import base64,sys
n,sc,data,scr,out=sys.argv[1:6]
logo='data:image/png;base64,'+base64.b64encode(open('/home/claude/rmm/shorts/logo.png','rb').read()).decode()
s=open('/home/claude/rmm/shorts/v_tpl.html').read()
for k,v in [('__ENGINE__',open('/home/claude/rmm/build/engine.js').read()),('__SCENES__',open(sc).read()),('__DATA__',open(data).read()),('__SCRIPT__',open(scr).read()),('__LOGO__',logo),('__N__',n)]:
    s=s.replace(k,v)
open(out,'w').write(s)
