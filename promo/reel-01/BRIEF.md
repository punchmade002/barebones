# Reel 01: "Eating you alive"

**Keyword phrase:** Leaving Cert stress / Leaving Cert study app
**Viewer:** a 6th-year who's panicking about June and doesn't know where to start
**Goal:** cold reach and sends (shares are what push a Reel to non-followers)
**Length:** 15 s · 9:16 · 1080×1920

## Script

The hook is about the viewer's problem, not the app. The app only shows up at 4 s, as the fix. About 50 words, which is fast, so deliver it like you're annoyed on their behalf. Say each line as a separate take with a one-second pause before and after, so the cuts stay clean.

| Time | You say | On-screen text | Picture |
|---|---|---|---|
| 0.0–2.0 | "The Leaving Cert is **eating you alive**." | **THE LC IS EATING YOU ALIVE** | FACE, tight, dead serious. Start straight on "The", no intro. |
| 2.0–4.0 | "Seven subjects. Under two hundred days. No plan." | **7 subjects. <200 days. no plan.** | FACE, punch-in (crop 115%) on "No plan." |
| 4.0–5.5 | "So I cut it down to the **bare bones**." | **cut to the bare bones** | FACE, back out, relaxed. The tone flips here from problem to fix. |
| 5.5–7.0 | "The content…" | **the content** | `clips/flashcards.mp4` pops up over you (card flips) |
| 7.0–8.5 | "…past papers with answers…" | **past papers + answers** | `clips/exam.mp4` (ends on Model Answer) |
| 8.5–10.0 | "…and how far you've got." | **your progress** | `clips/progress.mp4` |
| 10.0–11.5 | "Free for the next month." | **FREE for a month** | FACE. Biggest text after the hook. |
| 11.5–15.0 | "Send this to the friend who's losing it." | **barebones.ie** | FACE. Hold the last frame half a second so it loops cleanly. |

**Dates on screen:** the LC is expected to start on 2 June 2027, about 190 days from today (25 Nov 2026), so "under 200 days" is true now and only gets stronger. If you post in the new year, drop the number further ("under 150 days") for more punch. "Free for the next month" is only true for a month after posting, so the caption gives the end date. After that date, archive the Reel or swap the caption.

**Alternate hooks** for the first 2 s, if you want to film a couple and A/B them (same lines 2–8):
- "You have under two hundred days and you're on Instagram." (a call-out; very effective, slightly mean)
- "Six years of school. Three weeks in June. No pressure." (stakes)
- "Nobody's telling you this, but the Leaving Cert is a memory test." (contrarian; pairs well with flashcards)

Spare clips: `clips/home.mp4` (all subjects with progress) and `clips/subject.mp4` (Biology hub with the Crunch banner).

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
Leaving Cert stress? Cut it to the bare bones.
Free Leaving Cert study app until <END DATE>: flashcards, past paper questions with model answers, and your progress. Nothing else.
Send this to the friend who's losing it.

#leavingcert #leavingcert2027 #lcstudy #studytips
```

The first line is the search phrase, since captions are now the main search signal and hashtags barely matter. Use 3–5 hashtags, no more.

## Clips

`clips/*.mp4` are 1080×1920 at 30 fps, recorded from the local app at 2.5× (retina-sharp). They use a demo profile with made-up progress ("Aoife", 68%), so nothing real is shown. To re-record, start the dev server on :8765 and run `python3 promo/reel-01/record_clips.py [home|subject|flashcards|exam|progress]`.
