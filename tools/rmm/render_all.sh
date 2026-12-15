cd /home/claude/rmm/build
O=/home/claude/rmm/out
( python3 shoot.py $PWD/l1_built.html $O/RMM_L01_BigPicture_silent.mp4; python3 shoot.py $PWD/l3_built.html $O/RMM_L03_FastEMAs_silent.mp4; python3 shoot.py $PWD/l5_built.html $O/RMM_L05_ReadingTheRainbow_silent.mp4 ) &
( python3 shoot.py $PWD/l2_built.html $O/RMM_L02_Candle_silent.mp4; python3 shoot.py $PWD/l4_built.html $O/RMM_L04_SlowEMAs_silent.mp4; python3 nb_gen.py render; python3 -c "
import sys;sys.path.insert(0,'.')
import json
exec(open('cc_b1.py').read().split('mode = sys.argv')[0])
p=make(*jobs[3][:4]);render(p,'/home/claude/rmm/out/'+jobs[3][4])" ) &
wait
echo ALLDONE
