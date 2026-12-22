# mux.sh N NAME
n=$1; name=$2; U=/mnt/user-data/uploads
declare -A F=([1]=fb77ebb2-RMM_L01_Big_Picture.m4a [2]=a1f616bf-RMM_L2_Candle.m4a [3]=48949fcb-RMM_L03_FastEMAs.m4a [4]=62d2f9f4-RMM_L04_SlowEMAs.m4a [5]=ed6fe87e-RMM_L_L05_Reading.m4a [6]=00480b40-RMM_L06_FuturesVWAP.m4a [7]=a9f968f2-RMM_L07_SessionVWAPs.m4a [8]=eada8c8c-RMM_L08_KeyLevels.m4a [9]=9c30789f-RMM_L09_Opening_Range.m4a [10]=793f08f8-RMMM_L10_RSI.m4a [11]=cf6e2417-RMM_L11_MACD.m4a [12]=e306236e-RMM_L12_LookLeft.m4a [13]=568a7cbc-RMM_L13_MarketConditions.m4a)
at=$(python3 -c "import json;print(json.load(open('/home/claude/rmm/vo/mix_$n.json'))['outro_at'])")
ms=$(python3 -c "print(int($at*1000))")
ffmpeg -v error -y -i /home/claude/rmm/vo/raw4k_L$n.mp4 -i $U/${F[$n]} -i $U/eed7ba91-TFL_YOUTUBE_OUTRO_2.m4a -filter_complex "[1:a]aresample=48000,apad=pad_dur=4,loudnorm=I=-16:TP=-1.5:LRA=11[v];[2:a]aresample=48000,apad=pad_dur=4,loudnorm=I=-16:TP=-1.5:LRA=11,adelay=${ms}|${ms}[o];[v][o]amix=inputs=2:normalize=0:duration=longest,apad[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ac 2 -shortest -movflags +faststart /home/claude/rmm/out/voiced4k/RMM_L$(printf %02d $n)_${name}.mp4
