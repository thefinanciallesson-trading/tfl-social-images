cd /home/claude/rmm/build; O=/home/claude/rmm/out
python3 shoot.py $PWD/l29_built.html $O/RMM_L29_OneTradeStartToFinish_silent.mp4 &
python3 shoot.py $PWD/l30_built.html $O/RMM_L30_HowToPractice_silent.mp4 &
wait; python3 cc_b6.py render; echo B6DONE
