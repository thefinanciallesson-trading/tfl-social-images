cd /home/claude/rmm/eli5/land
python3 crop.py 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 18 19 20 21 22 24 25 26 27 28 29 30 > crop.log 2>&1
python3 - <<'P'
import json,re
C=json.load(open('crops.json'))
for n,v in C.items():
    p=f'ep{n}.html';h=open(p).read()
    h=re.sub(r'<script>window.CROP=.*?</script>','',h)
    h=h.replace('<script src="/home/claude/rmm/eli5/land/compose.js">',f'<script>window.CROP={json.dumps(v)}</script><script src="/home/claude/rmm/eli5/land/compose.js">')
    open(p,'w').write(h)
print('crops',len(C))
P
one(){ n=$1; python3 vshootL.py $PWD/ep$n.html out/raw$n.mp4 >/dev/null 2>&1
 ffmpeg -v error -y -i out/raw$n.mp4 -i ../../vo2/e${n}_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest out/seg_$n.mp4; echo "done $n"; }
lane(){ for n in "$@"; do one $n; done; }
lane 01 03 05 07 09 11 13 15 17 19 21 23 25 27 29 & lane 02 04 06 08 10 12 14 16 18 20 22 24 26 28 30 & wait
cp /home/claude/rmm/comp/seg_99.mp4 out/seg_99.mp4
ls out/seg_*.mp4 | sort | sed "s#^out/#file '#;s/$/'/" > out/list.txt
cd out && ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy -movflags +faststart /home/claude/rmm/comp/TES_All30_YouTube_4K.mp4
echo COMPDONE
