import sys, base64, json
n, scenes, datafile = sys.argv[1], sys.argv[2], sys.argv[3]
logo = 'data:image/png;base64,' + base64.b64encode(open('logo.png', 'rb').read()).decode()
s = open('lesson_tpl.html').read()
for k, v in [('__ENGINE__', open('engine.js').read()), ('__SCENES__', open(scenes).read()), ('__DATA__', open(datafile).read()),
             ('__SCRIPT__', open(f'l{n}_script.json').read()), ('__LOGO__', logo), ('__N__', n)]:
    s = s.replace(k, v)
open(f'l{n}_built.html', 'w').write(s)
