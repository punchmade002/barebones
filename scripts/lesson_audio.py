"""Record a lesson's fixed text as MP3 clips in Bear's voices, with Phonon 31m (open weights, Apache-2.0, commercial
use allowed). Only the 31m model: Gradium's 40m models are CC BY-NC, so it is pinned below, never the default.

    uv run --with ptts python scripts/lesson_audio.py biology-osmosis Toby Imogen Pippa

Writes lessons/audio/<lesson>/<voice>/<key>.mp3 and lessons/audio/<lesson>/manifest.js (the clips bear-chat.js may
play, with their lengths). Keys come from scripts/lesson-audio-texts.mjs, so a clip is found only while its text is
unchanged: edit a line and it goes silent until this is run again. Clips already recorded are kept.
lessons/audio/ is gitignored for this trial.
"""
import json
import subprocess
import sys
import tempfile
import time
from pathlib import Path

from ptts import TTS

MODEL = "hf://gradium/phonon-31m-en"
ROOT = Path(__file__).resolve().parent.parent


# Maths signs said as words (lessons write subtraction with the minus sign −; a hyphen between digits is a range) (the voice model reads raw symbols unreliably). Only what is spoken changes, not the
# text keys, so recorded clips stay matched.
SIGNS = [(r"\s*×\s*", " times "), (r"\s*÷\s*", " divided by "), (r"\s*−\s*", " minus "), (r"(?<=\d)-(?=\d)", " to "),
         (r"\s*=\s*", " equals "), (r"(?<=[\d\s)a-z])\s*\+\s*(?=[\d(a-z])", " plus "), (r"\s*∈\s*N\b", " is in N"),
         (r"(?<=\d)/(?=\d)", " over "), (r"\s*≤\s*", " is at most "), (r"\s*≥\s*", " is at least "),
         (r"\+\s*(?=\d)", "plus "), (r"(?<=\d) ?cm\b", " centimetres"), (r"(?<=\d) ?kg\b", " kilograms")]


def spoken(text: str) -> str:
    import re
    text = text.replace("**", "")  # bold marks are for the eye
    for pat, word in SIGNS:
        text = re.sub(pat, word, text)
    return re.sub(r" {2,}", " ", text)


def main() -> int:
    if len(sys.argv) < 3:
        print(__doc__)
        return 1
    lesson, voices = sys.argv[1], sys.argv[2:]
    texts = json.loads(subprocess.run(["node", str(ROOT / "scripts/lesson-audio-texts.mjs"), lesson],
                                      check=True, capture_output=True, text=True).stdout)
    out = ROOT / "lessons/audio" / lesson
    manifest_path = out / "manifest.json"
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {"voices": {}, "clips": {}}
    tts = TTS(model=MODEL, lang="en")
    with tempfile.TemporaryDirectory() as tmp:
        for name in voices:
            vid = name.lower().replace(" ", "-")
            (out / vid).mkdir(parents=True, exist_ok=True)
            manifest["voices"][vid] = name
            started, made = time.time(), 0
            for t in texts:
                mp3 = out / vid / f"{t['key']}.mp3"
                if mp3.exists() and vid in manifest["clips"].get(t["key"], {}):
                    continue
                wav = Path(tmp) / f"{t['key']}.wav"
                secs = tts.save(wav, spoken(t["text"]), voice=name)
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav), "-ac", "1", "-b:a", "48k", str(mp3)], check=True)
                manifest["clips"].setdefault(t["key"], {})[vid] = round(secs, 2)
                made += 1
            total = sum(c.get(vid, 0) for c in manifest["clips"].values())
            print(f"{name}: {made} new clips in {time.time() - started:.0f} s; {total / 60:.1f} min of audio in all", flush=True)
            manifest_path.write_text(json.dumps(manifest, indent=1))
    keys = {t["key"] for t in texts}
    manifest["clips"] = {k: v for k, v in manifest["clips"].items() if k in keys}  # lines since edited away
    manifest_path.write_text(json.dumps(manifest, indent=1))
    (out / "manifest.js").write_text(
        "// Written by scripts/lesson_audio.py: the recorded clips of this lesson, by text key, with lengths in seconds.\n"
        f"window.BEAR_AUDIO = Object.assign(window.BEAR_AUDIO || {{}}, {{ {json.dumps(lesson)}: {json.dumps(manifest)} }});\n")
    missing = [t["where"] for t in texts for v in manifest["voices"] if v not in manifest["clips"].get(t["key"], {})]
    print(f"{len(texts)} lines, {len(manifest['voices'])} voices; missing: {missing or 'none'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
