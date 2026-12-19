cd /home/claude/rmm/build; O=/home/claude/rmm/out
python3 shoot.py $PWD/l10_built.html $O/RMM_L10_RSI_silent.mp4 &
python3 shoot.py $PWD/l11_built.html $O/RMM_L11_MACD_silent.mp4 &
wait; echo B3ADONE
