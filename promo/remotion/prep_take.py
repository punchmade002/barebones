"""Turns a phone take into what the Remotion reel reads.

    python3 prep_take.py ~/Downloads/IMG_0875.mov [name]   (name defaults to 'take'; reel 02 uses take02)
- public/<name>.mp4: 1080x1920 H.264 as recorded (front-camera mirror kept), HDR tone-mapped by macOS (avconvert), voice raised to about -16 LUFS; 1 s of held frame + silence
  appended so the last shot never plays at the very end of the file (phones stop recording mid-word)
- src/<name>.words.json: whisper word timings [{w, s, e}] in source seconds
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).parent
MODEL = Path.home() / 'Documents/ChatGPT/maths2.0/.whisper-models/ggml-large-v3-turbo-q5_0.bin'
FIXES = {'funds': 'finds'}  # whisper mishearings in this take


def main(take, name='take'):
    tmp = Path(tempfile.mkdtemp())
    # iPhones store an AAC track plus an undecodable spatial one, in either order
    codecs = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=codec_name',
                             '-of', 'csv=p=0', take], check=True, capture_output=True, text=True).stdout.split()
    aac = f'a:{codecs.index("aac")}'
    # Apple's own HDR->SDR tone mapping (same as a Photos export); a plain ffmpeg conversion looks flat and pale.
    subprocess.run(['avconvert', '-s', take, '-p', 'Preset1920x1080', '-o', str(tmp / 'sdr.mp4'), '--replace'],
                   check=True, capture_output=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(tmp / 'sdr.mp4'), '-i', take,
                    '-map', '0:v:0', '-map', f'1:{aac}', '-vf', 'tpad=stop_mode=clone:stop_duration=1', '-c:v', 'libx264', '-crf', '14', '-preset', 'slow',
                    '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
                    '-af', 'volume=7dB,alimiter=limit=0.84:level=false,apad=pad_dur=1', '-c:a', 'aac', '-b:a', '192k',
                    str(HERE / f'public/{name}.mp4')], check=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', take, '-map', f'0:{aac}', '-ac', '1', '-ar', '16000',
                    str(tmp / 'a.wav')], check=True)
    subprocess.run(['whisper-cli', '-m', str(MODEL), '-f', str(tmp / 'a.wav'), '-l', 'en', '-np', '-ml', '1', '-sow',
                    '-oj', '-of', str(tmp / 'w')], check=True, capture_output=True)
    words = []
    for seg in json.loads((tmp / 'w.json').read_text())['transcription']:
        w = seg['text'].strip()
        if not re.search(r'\w', w):
            continue
        words.append({'w': FIXES.get(w.lower().strip('.,'), w), 's': seg['offsets']['from'] / 1000, 'e': seg['offsets']['to'] / 1000})
    (HERE / f'src/{name}.words.json').write_text(json.dumps(words, indent=0))
    print(f'{len(words)} words; proxy at public/{name}.mp4')


if __name__ == '__main__':
    main(*sys.argv[1:3])
