import sys, json, subprocess
def make(name, data, cfg, extra):
    s = open('/home/claude/rmm/build/cc_tpl.html').read().replace('__DATA__', json.dumps(data)).replace('__CFG__', json.dumps(cfg)).replace('__EXTRA__', extra)
    p = f'/home/claude/rmm/build/{name}_built.html'; open(p, 'w').write(s); return p
def render(p, out):
    subprocess.run(['python3', '/home/claude/rmm/build/shoot_v.py', p, '/home/claude/rmm/work_cc.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/home/claude/rmm/work_cc.mp4', '-i', '/home/claude/tfl-social-images/tfl/cc_tt/TFL_CC_05.mp4', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
