import json, base64, sys, re
SP = json.load(open('/home/claude/rmm/shorts/specs.json'))
ALL = open('/home/claude/rmm/shorts/alldata.json').read()
logo = 'data:image/png;base64,' + base64.b64encode(open('/home/claude/rmm/shorts/logo.png', 'rb').read()).decode()
tpl = open('/home/claude/rmm/shorts/v_tpl.html').read()
eng = open('/home/claude/rmm/build/engine.js').read()
gen = open('/home/claude/rmm/shorts/gen_scenes.js').read()
def dur(line, cta=False):
    w = len(line.split())
    return max(5.5 if cta else 3.6, w / 2.55 + 1.3)
def build(n, times=None):
    s = SP[str(n)]
    lines = s['lines']; t = 0; scenes = []; caps = []
    for k, ln in enumerate(lines):
        d = times[k] if times else dur(ln, k == 4)
        scenes.append([k + 1, round(t, 3), round(t + d, 3)])
        caps.append({'s': k + 1, 't0': round(t + 0.2, 3), 't1': round(t + d - 0.35, 3), 'tx': ln})
        t += d
    hookd = s['scenes'][0]['d']
    SC = {'dur': round(t, 3), 'scenes': scenes, 'lines': caps, 'spec': s}
    pre = "const SPEC=SC.spec; window.YTD=DATA['%s'];\n" % hookd
    h = tpl
    for k, v in [('__ENGINE__', eng), ('__SCENES__', pre + gen), ('__DATA__', ALL), ('__SCRIPT__', json.dumps(SC)), ('__LOGO__', logo), ('__N__', str(n))]:
        h = h.replace(k, v)
    out = '/home/claude/rmm/shorts/gen/s%02d.html' % n
    open(out, 'w').write(h)
    return out, scenes
if __name__ == '__main__':
    import os; os.makedirs('/home/claude/rmm/shorts/gen', exist_ok=True)
    for n in range(1, 31):
        o, sc = build(n)
        print(n, o, sc[-1][2])
