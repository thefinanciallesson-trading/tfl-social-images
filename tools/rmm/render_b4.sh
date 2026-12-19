cd /home/claude/rmm/build; O=/home/claude/rmm/out
( python3 shoot.py $PWD/l15_built.html $O/RMM_L15_RedCross_silent.mp4; python3 shoot.py $PWD/l17_built.html $O/RMM_L17_ReversalPlaybook_silent.mp4; python3 shoot.py $PWD/l19_built.html $O/RMM_L19_ContinuationPlaybook_silent.mp4 ) &
( python3 shoot.py $PWD/l16_built.html $O/RMM_L16_BlackCross_silent.mp4; python3 shoot.py $PWD/l18_built.html $O/RMM_L18_FailedReversal_silent.mp4; python3 shoot.py $PWD/l20_built.html $O/RMM_L20_PullbackOrReversal_silent.mp4 ) &
wait; echo B4DONE
