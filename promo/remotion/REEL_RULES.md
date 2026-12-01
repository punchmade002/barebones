# Reel rules (barebones promo reels)

The user's rules, collected while editing Reels 01 and 02. Breaking any of these gets the edit rejected.

## Hard rules
1. **No tilted text, ever.** Nothing that contains text may be rotated: no tilted stamps, price tags, pills or labels. (Non-text shapes may move, but keep it restrained.)
2. **Text always stays inside its box.** If a word pops or scales, the caption pill (or card) must already be big enough to contain it at its largest. Check with stills at the peak of every pop.
3. **One centre line.** Captions and every graphic are centred on the same vertical line, **x = 540**. Never mix centres.
4. **Instagram safe area** (1080×1920): keep all text and graphics out of
   - the top bar: y < 240
   - the bottom username/caption area: y > 1590
   - the right-hand button column: x > 940 for y > 1100
   Because of rule 3, anything below y 1100 is at most 800 wide (x 140–940). Above y 1100 it may be up to 1000 wide (x 40–1040).
5. **Nothing over the eyes or mouth.** The face fills the top of the frame; the chin is at about **y 930** with no zoom (about y 960 with a 1.08 punch-in from origin 50% 30%). Captions over the face must start below the chin with a clear gap. Full-screen graphics that cover the face entirely are allowed.
6. **Captions on throughout**, in sync with the words. Brand caption style is an ink pill (#1A1916) with bone text (#EDEBE6), Archivo 900, uppercase, and the spoken word in orange (#fa4c06). Captions do not slide or jump around the screen.
7. **Graphics demonstrate what is being said, on the word it's said.** Custom motion graphics, not app screen recordings. Fast, snappy motion (overshoot pop-ins of about 6 frames).
8. **CRUNCH**: use only the stretched orange word (`src/CrunchWord.tsx`), big. Do not use the in-app banner's other parts ("Study less. Score more.", "Only on" + logo). `CrunchBanner` in Graphics.tsx is retired.
9. **Sound effects are motion sounds only**: whooshes, swooshes, pops, impacts, soft clicks. No bells, chimes or game-style blips. Files: `public/sfx-mixkit/` (window-open = fast sweep, window-close = quick swoosh, success = fast whoosh, stamp = impact, drop = pop, tick = soft click). Keep effects under the voice. **True peak must stay below 0 dBTP.**
10. **Footage as recorded** (no mirroring) with the agreed warm grade on the footage only: `filter: 'sepia(0.22) saturate(1.35) brightness(0.92) contrast(1.04)'`. No other colour correction.
11. **Cut the pauses and the end reach.** Use the six shots in `src/Reel02.tsx` (trimBefore/durationInFrames, source frames at 30 fps). The last shot must end by source frame 988; the hand reaches for the camera from about 33.1 s.
12. **Claims must be true.** Crunch Mode covers only some subjects (Biology, Geography, PE, Maths, Physics, Economics), not literally everything. Hidden notes come back with one tap. The Biology ranking (Photosynthesis, Respiration, Plant Reproduction, Enzymes at the top; Transport in Plants, Immunity near the bottom) is real app data. "€1,500 a year of grinds" is an estimate (€50/hr, weekly, 30 weeks) and must be labelled as such if shown.
13. **Render** with `--color-space=bt709`. Check frames with `npx remotion still`, never `ffmpeg -ss`.
14. **Privacy**: the footage shows the user's face and the repo is public. Never commit or copy `public/take*.mp4` or any render anywhere else.

## Material
- Footage: `public/take02.mp4` (IMG_0920, 1080×1920, 30 fps, HDR already tone-mapped). Script: "Don't waste your money on grinds until you've tried this. / Crunch Mode ranks everything on the Leaving Cert from most to least valuable. / Then cut what you don't need. / You just choose how much time to save. / Then the notes worth the least completely disappear. / It's free until next Friday at barebones.ie."
- Word timings: the caption arrays in `src/Reel02.tsx` (`startMs` / `endMs` in source milliseconds). Inside a `TransitionSeries.Sequence` with `trimBefore`, children see **source** frames, so `from={907}` on a graphic means source frame 907.
- Shared pieces to import (read-only): `Window`, `Sfx`, `clamp`, `out`, `snap`, `stamp`, `fontFamily` from `src/Graphics.tsx`; `BrandCaptions`, `BigCaptions`; data `RANKED`, `VALUE`, `SHUFFLED` from `src/Graphics02.tsx`. Several existing graphics in Graphics02/GraphicsFull use rotation and the old banner: copy and fix them rather than reusing as-is.
- Brand: ink #1A1916, bone #EDEBE6, orange #fa4c06, grey #CFCAC0; font Archivo (600/800/900).
