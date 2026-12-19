cd /home/claude/rmm/build; O=/home/claude/rmm/out
while ! grep -q B3ADONE render_b3a.log; do sleep 5; done
( python3 shoot.py $PWD/l12_built.html $O/RMM_L12_LookLeft_silent.mp4; python3 shoot.py $PWD/l14_built.html $O/RMM_L14_BePatient_silent.mp4 ) &
( python3 shoot.py $PWD/l13_built.html $O/RMM_L13_MarketConditions_silent.mp4; python3 cc_b3.py render ) &
wait; echo B3BDONE
