cd /home/claude/rmm/build; O=/home/claude/rmm/out
( python3 shoot.py $PWD/l1_built.html $O/RMM_L01_BigPicture_silent.mp4; python3 shoot.py $PWD/l3_built.html $O/RMM_L03_FastEMAs_silent.mp4; python3 shoot.py $PWD/l5_built.html $O/RMM_L05_ReadingTheRainbow_silent.mp4; python3 shoot.py $PWD/l7_built.html $O/RMM_L07_SessionVWAPs_silent.mp4; python3 shoot.py $PWD/l9_built.html $O/RMM_L09_OpeningRange_silent.mp4 ) &
( python3 shoot.py $PWD/l2_built.html $O/RMM_L02_Candle_silent.mp4; python3 shoot.py $PWD/l4_built.html $O/RMM_L04_SlowEMAs_silent.mp4; python3 shoot.py $PWD/l6_built.html $O/RMM_L06_FuturesVWAP_silent.mp4; python3 shoot.py $PWD/l8_built.html $O/RMM_L08_KeyLevels_silent.mp4; python3 cc_l1_new.py render; python3 cc_b2.py render; python3 -c "
import sys;sys.path.insert(0,'.')
exec(open('cc_b1.py').read().split('mode = sys.argv')[0])
p=make(*jobs[3][:4]);render(p,'/home/claude/rmm/out/'+jobs[3][4])" ) &
wait; echo FIXDONE
