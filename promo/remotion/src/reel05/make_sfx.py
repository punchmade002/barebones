"""Synthesised motion SFX for Reel 05 (no licence strings): clock tick/tock, toggle click, suit-cut impact, whoosh.
    python3 src/reel05/make_sfx.py   -> public/sfx-reel05/*.wav (48 kHz mono)"""
import wave
from pathlib import Path
import numpy as np

SR = 48000
OUT = Path(__file__).parents[2] / 'public/sfx-reel05'
rng = np.random.default_rng(5)


def t(sec):
    return np.arange(int(SR * sec)) / SR


def save(name, x, peak=0.7):
    x = x / np.max(np.abs(x)) * peak
    with wave.open(str(OUT / f'{name}.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def resonator(x, freqs, q=30):
    """2-pole resonant bandpass; freqs may be an array (sweep)."""
    freqs = np.broadcast_to(freqs, x.shape)
    y = np.zeros_like(x); y1 = y2 = 0.0
    for i, (s, f) in enumerate(zip(x, freqs)):
        w0 = 2 * np.pi * f / SR; r = np.exp(-w0 / (2 * q))
        y0 = s + 2 * r * np.cos(w0) * y1 - r * r * y2
        y[i] = y0; y2, y1 = y1, y0
    return y


def clock(f1, f2):
    tt = t(0.09)
    click = np.zeros_like(tt); click[:48] = rng.standard_normal(48)
    body = resonator(click, f1, 60) + 0.6 * resonator(click, f2, 45)
    return body * np.exp(-tt / 0.018)


OUT.mkdir(exist_ok=True)
save('tick', clock(3100, 5200))
save('tock', clock(2300, 3900))
# toggle: two small clicks 35 ms apart, second brighter
tg = np.zeros(int(SR * 0.13)); a = clock(1800, 3400); b = clock(2600, 4800)
tg[:len(a)] += 0.6 * a; tg[1680:1680 + len(b)] += b
save('toggle', tg)
# impact: low sine drop + noise crack, for the hard cut into the suit
tt = t(0.7)
boom = np.sin(2 * np.pi * np.cumsum(np.geomspace(110, 38, len(tt))) / SR) * np.exp(-tt / 0.22)
crack = rng.standard_normal(len(tt)) * np.exp(-tt / 0.03)
save('impact', boom + 0.35 * resonator(crack, 1800, 2))
# whoosh: noise through a band sweeping up then down, swelling to the middle
tt = t(0.42)
sweep = np.interp(tt, [0, 0.3, 0.42], [350, 2600, 1200])
wh = resonator(rng.standard_normal(len(tt)), sweep, 3) * np.sin(np.pi * np.clip(tt / 0.42, 0, 1)) ** 2
save('whoosh', wh, 0.6)
print('wrote', sorted(p.name for p in OUT.glob('*.wav')))
