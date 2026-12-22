#!/bin/bash
cd /home/claude/rmm/shorts
for n in $(seq -w 1 30); do
  f=out/RMM_Short_L${n}_silent.mp4
  [ -s "$f" ] && continue
  JQ=0.93 python3 vshoot.py /home/claude/rmm/shorts/gen/s${n}.html $f && echo "done $n"
done
echo ALLDONE
