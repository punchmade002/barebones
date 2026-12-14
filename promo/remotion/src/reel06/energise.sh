#!/bin/zsh
# 1080p "energised" proxy: hflip, sped up (video+audio, pitch kept by atempo), +0.4 semitone lift, brighter/firmer voice.
#   zsh src/reel06/energise.sh ~/Downloads/IMG_1046.MOV 1046 1.1   -> public/take1046e.mp4  (source time t sits at t/speed)
set -e
src=$1; id=$2; sp=${3:-1.1}; here=${0:A:h}/../..; tmp=$(mktemp -d)
lift=1.0234   # +0.4 semitone
CHAIN="asetrate=48000*$lift,aresample=48000,atempo=$(( sp / lift )),highpass=f=90,afftdn=nr=10:nf=-52,equalizer=f=320:t=q:w=1.2:g=-3,equalizer=f=3000:t=q:w=0.9:g=4,highshelf=f=8500:g=3,aexciter=amount=1.2:drive=5:freq=3500,deesser=i=0.4,dynaudnorm=f=200:g=9:p=0.9:m=8,acompressor=threshold=-24dB:ratio=4:attack=3:release=60:makeup=5dB,loudnorm=I=-14:TP=-1.5:LRA=5,apad=pad_dur=1"
idx=$(ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 $src | grep -n aac | head -1 | cut -d: -f1)
avconvert -s $src -p ${PRESET:-Preset1920x1080} -o $tmp/sdr.mp4 --replace >/dev/null
ffmpeg -y -loglevel error -i $tmp/sdr.mp4 -i $src -map 0:v:0 -map 1:a:$((idx-1)) -vf "hflip,setpts=PTS/$sp,tpad=stop_mode=clone:stop_duration=1" -r 30 \
  -c:v libx264 -crf ${CRF:-14} -preset fast -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -af "$CHAIN" -ar 48000 -c:a aac -b:a 256k $here/public/take${id}e.mp4
rm -rf $tmp; echo "take${id}e $(ffprobe -v error -show_entries format=duration -of csv=p=0 $here/public/take${id}e.mp4)"
