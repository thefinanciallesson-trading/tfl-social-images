cd /home/claude/rmm/build; O=/home/claude/rmm/out
( python3 shoot.py $PWD/l21_built.html $O/RMM_L21_LookLeftWhileManaging_silent.mp4; python3 shoot.py $PWD/l23_built.html $O/RMM_L23_ThreeLevels_silent.mp4; python3 shoot.py $PWD/l25_built.html $O/RMM_L25_RedVsVWAP_silent.mp4; python3 shoot.py $PWD/l27_built.html $O/RMM_L27_ProtectingTheTrade_silent.mp4 ) &
( python3 shoot.py $PWD/l22_built.html $O/RMM_L22_WickVsBody_silent.mp4; python3 shoot.py $PWD/l24_built.html $O/RMM_L24_BlackEMAPullbacks_silent.mp4; python3 shoot.py $PWD/l26_built.html $O/RMM_L26_WhenHoldingIsWrong_silent.mp4; python3 shoot.py $PWD/l28_built.html $O/RMM_L28_KeyLevelsInTrade_silent.mp4 ) &
wait; echo B5DONE
