cd /home/claude/rmm/build; O=/home/claude/rmm/out
( python3 shoot.py $PWD/l6_built.html $O/RMM_L06_FuturesVWAP_silent.mp4; python3 shoot.py $PWD/l8_built.html $O/RMM_L08_KeyLevels_silent.mp4 ) &
( python3 shoot.py $PWD/l7_built.html $O/RMM_L07_SessionVWAPs_silent.mp4 ) &
wait; echo B2DONE
