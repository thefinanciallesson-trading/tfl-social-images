import sys, base64
src, data, script, out = sys.argv[1:5]
logo = 'data:image/png;base64,' + base64.b64encode(open('/home/claude/rmm/build/logo.png', 'rb').read()).decode()
s = open(src).read().replace('__DATA__', open(data).read()).replace('__SCRIPT__', open(script).read()).replace('__LOGO__', logo)
open(out, 'w').write(s)
