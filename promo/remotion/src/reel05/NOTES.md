Reel 05 "Get serious" (2026-12-10): IMG_1021 (beanie, take08) → hard cut into IMG_1020 (suit, take07) after "get serious". 497 frames, 16.6 s.
- Cuts: timing.json, made from silencedetect (-38 dB, 0.1 s) + Whisper per line (scratch script, word times linearly mapped onto each line's speech span). Every cut sits ≤ 0.1 s from speech; starts on "The", ends on "users".
- Voice: take07v/take08v.mp4 = proxy video + original AAC through: highpass 85 → afftdn light → +1.5 dB @140 (warmth) → −3 dB @320 (mud) → +3 dB @3.2 kHz (presence) → +2.5 dB shelf @9 kHz (air) → deesser → 3.5:1 compressor → loudnorm −14 LUFS/−2 TP. Final mix −13.2 LUFS, −1.2 dBTP.
- SFX: public/sfx-reel05 synthesised by make_sfx.py (tick/tock clock, toggle, impact, whoosh) + Mixkit window/stamp/drop/tick.
- Layout: captions on top (y 1000), card below (y 1112–1582), user asked 2026-12-10.
- Graphics (Graphics.tsx): Countdown (24 WEEKS, clock ticks the whole line, weeks burn out), Highlighter (everything highlighted, pen drops on "down", GET SERIOUS), Important (underline + IMPORTANT, CRUNCH slam), CrunchNotes (likelihood meters, Crunch switch on "hides", 7/10 rows vanish, focus brackets), UsersCounter (FREE, real USERS count).
- Not done: graphics not yet saved to promo/b-roll; hookscore 42.9 WEAK on the spoken hook (no stakes / third person).
