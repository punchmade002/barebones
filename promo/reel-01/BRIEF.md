# Reel 01: "No clutter"

**Keyword phrase:** Leaving Cert study app
**Viewer:** a 6th-year with too many study apps and none of them open
**Goal:** cold reach and sends (shares are what push a Reel to non-followers)
**Length:** 15 s · 9:16 · 1080×1920

## Script

About 45 words, which is a quick but natural pace. Say each line as a separate take with a one-second pause before and after, so the cuts stay clean.

| Time | You say | On-screen text (3–5 words) | Picture |
|---|---|---|---|
| 0.0–2.5 | "Leaving Cert study apps are *way* too cluttered." | **LC study apps = clutter** | FACE. Start mid-energy with the first word, no "hey guys". |
| 2.5–4.5 | "So I built one with nothing extra." | **so I built one** | FACE, punch-in (crop 115%) |
| 4.5–6.0 | "Your subjects…" | **your subjects** | `clips/home.mp4` pops up over you |
| 6.0–7.5 | "…the content…" | **the content** | `clips/flashcards.mp4` (card flips) |
| 7.5–9.5 | "…past papers with answers…" | **past papers + answers** | `clips/exam.mp4` (ends on Model Answer) |
| 9.5–11.0 | "…and how far you've got." | **your progress** | `clips/progress.mp4` |
| 11.0–12.5 | "And it's free for the next month." | **FREE for a month** | FACE. This is the payoff, so give it its own beat and the biggest text in the video. |
| 12.5–15.0 | "Send this to the friend with five study apps who opens none of them." | **barebones.ie** | FACE. Hold the last frame half a second so it loops cleanly. |

"Free for the next month" is only true for a month after posting, so the caption gives the end date. After that date, archive the Reel or swap the caption.

Spare clip: `clips/subject.mp4` (Biology hub with the Crunch banner), in case you want to swap it in for home.

## Filming (phone, front camera)

- **Vertical, 4K 30 fps,** with the phone at eye level, about an arm's length away. Prop it up; don't hand-hold.
- **Frame:** eyes about a third of the way down the screen, shoulders in shot. The app clips pop up over your chest, so your face stays visible. On the profile grid Reels get cropped to 3:4, which this framing survives.
- **Light:** face a window. Avoid overhead light alone and a window behind you.
- **Sound:** a quiet room with soft stuff around (no echo), phone or mic within about 50 cm. Your voice is the main audio track.
- **Background:** plain and calm, true to the brand. A desk with a copy or two is fine; a messy room isn't.
- Look at the **lens**, not the screen. Do 2–3 takes of each line and send me the best ones, or all of them.

## Edit and post (rules from the research)

- **First frame is your face plus the hook text.** No logo intro, no title card: most viewers who drop off do it in the first 3 seconds.
- **Keep text inside the safe zone:** stay out of the bottom ~340 px (caption and buttons), the right ~140 px (like/share column) and the top ~200 px. This is the stricter of Instagram's and TikTok's limits, so one layout works on both.
- **No watermarks.** Instagram limits reach for watermarked or reposted-looking footage, and TikTok does the same with Reels logos.
- **Audio:** your voice up front, with any music very low underneath. A Business account only gets the commercial Sound Collection; a Creator account gets the full library.
- **Trial Reels:** worth using once the account passes about 1k followers. Until then, post publicly.
- After 24–48 h, check **skip rate** (did the hook work?) and **shares** (did the payoff land?), not just views.

## Posting to TikTok too

Make one clean master, a plain 1080×1920 MP4 with no app branding baked in, and upload that same file natively to each app. Never download from one app to repost on the other, because the saved file carries that app's logo.

| | Instagram | TikTok |
|---|---|---|
| Upload | master MP4 in the Instagram app (or Edits) | master MP4 in the TikTok app |
| Music | add in-app, low under your voice | add in-app, low under your voice. Pick separately, since trends differ. |
| Caption | as below | same first line, then 3–5 tags such as `#leavingcert #leavingcert2027 #studytok #lcstudy` |
| On-screen text | burned into the master | same. Optionally add the hook again with TikTok's own text tool, since TikTok search reads it. |

The send-a-friend ending works on both: shares are a strong signal on TikTok as well.

## Caption

```
Leaving Cert study app with no clutter, free until <END DATE>.
Flashcards, past paper questions with model answers, and your progress. Nothing else.
Send this to the friend with five study apps who opens none of them.

#leavingcert #leavingcert2027 #lcstudy #studytips
```

The first line is the search phrase, since captions are now the main search signal and hashtags barely matter. Use 3–5 hashtags, no more.

## Clips

`clips/*.mp4` are 1080×1920 at 30 fps, recorded from the local app at 2.5× (retina-sharp). They use a demo profile with made-up progress ("Aoife", 68%), so nothing real is shown. To re-record, start the dev server on :8765 and run `python3 promo/reel-01/record_clips.py [home|subject|flashcards|exam|progress]`.
