cd /home/claude/rmm/comp
while ! grep -q ALLDONE /home/claude/rmm/vo2/render_all.log; do sleep 15; done
for n in $(seq -w 2 30); do f=$(ls ../eli5/out_vo/TES_Ep${n}_*_VO.mp4)
 ffmpeg -v error -y -loop 1 -framerate 30 -i bg$n.png -i $f -filter_complex "[1:v]fps=30,scale=1215:2160:flags=lanczos[v];[0:v][v]overlay=1312:0:shortest=1,format=yuv420p[o]" -map "[o]" -map 1:a -c:v libx264 -preset veryfast -crf 20 -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 seg_$n.mp4; echo seg $n; done
# Ep1 again (re-rendered episode)
ffmpeg -v error -y -loop 1 -framerate 30 -i bg01.png -i ../eli5/out_vo/TES_Ep01_WhatIsAChart_VO.mp4 -filter_complex "[1:v]fps=30,scale=1215:2160:flags=lanczos[v];[0:v][v]overlay=1312:0:shortest=1,format=yuv420p[o]" -map "[o]" -map 1:a -c:v libx264 -preset veryfast -crf 20 -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 seg_01.mp4
ls seg_*.mp4 | sort | sed "s/^/file '/;s/$/'/" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy -movflags +faststart TES_All30_YouTube_4K.mp4
echo COMPDONE
