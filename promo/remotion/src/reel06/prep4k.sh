#!/bin/zsh
# 4K proxy for reels 06-08: Apple HDR->SDR tone map at 2160x3840, flipped horizontally (user, 2026-12-13), reel05 voice chain, 1 s tail.
#   zsh src/reel06/prep4k.sh ~/Downloads/IMG_1046.MOV take09
set -e
src=$1; name=$2; here=${0:A:h}/../..; tmp=$(mktemp -d)
CHAIN="highpass=f=85,afftdn=nr=8:nf=-55,equalizer=f=140:t=q:w=1:g=1.5,equalizer=f=320:t=q:w=1.2:g=-3,equalizer=f=3200:t=q:w=0.9:g=3,highshelf=f=9000:g=2.5,deesser=i=0.35,acompressor=threshold=-22dB:ratio=3.5:attack=4:release=90:makeup=4dB,loudnorm=I=-14:TP=-2:LRA=6,apad=pad_dur=1"
idx=$(ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 $src | grep -n aac | head -1 | cut -d: -f1)
avconvert -s $src -p Preset3840x2160 -o $tmp/sdr.mp4 --replace >/dev/null
ffmpeg -y -loglevel error -i $tmp/sdr.mp4 -i $src -map 0:v:0 -map 1:a:$((idx-1)) -vf "hflip,tpad=stop_mode=clone:stop_duration=1" \
  -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -af "$CHAIN" -ar 48000 -c:a aac -b:a 256k $here/public/${name}v.mp4
rm -rf $tmp; echo "$name $(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 $here/public/${name}v.mp4)"
