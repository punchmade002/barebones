"""Turns a phone take into what the Remotion reel reads.

    python3 prep_take.py ~/Downloads/IMG_0875.mov
- public/take.mp4: un-mirrored, 1080x1920 H.264 SDR proxy, voice raised to about -16 LUFS
- src/words.json: whisper word timings [{w, s, e}] in source seconds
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


def main(take):
    # shortcut: plain HLG->SDR conversion (no tone mapping; this ffmpeg lacks zscale). Shoot with HDR off instead.
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', take, '-map', '0:v:0', '-map', '0:a:1',
                    '-vf', 'hflip,scale=1080:1920,format=yuv420p', '-c:v', 'libx264', '-crf', '16', '-preset', 'fast',
                    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
                    '-af', 'volume=7dB,alimiter=limit=0.84:level=false', '-c:a', 'aac', '-b:a', '192k',
                    str(HERE / 'public/take.mp4')], check=True)
    tmp = Path(tempfile.mkdtemp())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', take, '-map', '0:a:1', '-ac', '1', '-ar', '16000',
                    str(tmp / 'a.wav')], check=True)
    subprocess.run(['whisper-cli', '-m', str(MODEL), '-f', str(tmp / 'a.wav'), '-l', 'en', '-np', '-ml', '1', '-sow',
                    '-oj', '-of', str(tmp / 'w')], check=True, capture_output=True)
    words = []
    for seg in json.loads((tmp / 'w.json').read_text())['transcription']:
        w = seg['text'].strip()
        if not re.search(r'\w', w):
            continue
        words.append({'w': FIXES.get(w.lower().strip('.,'), w), 's': seg['offsets']['from'] / 1000, 'e': seg['offsets']['to'] / 1000})
    (HERE / 'src/words.json').write_text(json.dumps(words, indent=0))
    print(f'{len(words)} words; proxy at public/take.mp4')


if __name__ == '__main__':
    main(sys.argv[1])
