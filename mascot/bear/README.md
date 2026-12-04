# Bear mascot

A pixel-art bear in an orange scarf who lives on top of the chat bar. There are no dependencies, and he works with plain HTML/JS.

## Files

| File | What it is |
|---|---|
| `bear-mascot.js` | The drop-in script: every frame inlined as SVG, plus the chat-bar behaviour |
| `demo.html` | Open in a browser to see all states and the chat bar working |
| `bear-sheet.png` / `bear-sheet@4x.png` | Sprite sheet: one row per animation, 40×40 px cells (160×160 at 4x) |
| `bear-sheet.json` | Row, frame count and fps for each animation in the sheet |
| `gifs/bear-*.gif` | Animated previews of each state, at 4x, with transparency |

## States

| Name | Frames | What he does |
|---|---|---|
| `walk` | 8 | Pads along on all fours, scarf flapping |
| `idle` | 8 | Sits, blinks, nods |
| `read` | 6 + 16 | Puts on half-moon glasses, then reads and flips a page |
| `write` | 12 | Scribbles at his desk on a chair that's far too small |
| `wave` | 8 | Waves |
| `sleep` | 12 | Naps with little Zs floating up |
| `surprise` | 6 | Jumps with a "!" (plays once, then holds) |
| `cheer` | 4 | Punches the air with a big grin |
| `climb` | 4 | Side-on, arm wrapped round a trunk: arm slides up, body follows, legs pull up (5 px per loop) |
| `climbjoy` | 2 | Holding the trunk, beaming |
| `climbcheer` | 4 | Hugs the trunk tight, bouncing with sparkles |

The four newer states are drawn by `make_frames.py`, which also adds them to the JS and the sheets. In the climb states he hugs a 12 px trunk whose left edge is sprite column 25.

Each frame is 40×40 sprite pixels. **Row 32 sits on the top edge of the chat bar**, and nothing is drawn below it.

## Use it on the chat bar

```html
<script src="/mascot/bear/bear-mascot.js"></script>
<script>
  var buddy = BearMascot.onChatBar({
    bar: document.querySelector('#chat-bar'),     // the input bar element
    input: document.querySelector('#chat-input'), // the text input
    scale: 3,                                     // 3 → 120×120 px on screen
    sleepAfter: 25000                             // ms of no activity before a nap
  });

  // when the user sends a question:
  buddy.thinking();   // he goes to his desk and writes
  // when the reply arrives:
  buddy.answered();   // he waves
</script>
```

What it does by itself:

- He wanders along the bar, stopping to sit, read, write or nap.
- When someone types, he reads along, putting on his glasses first.
- He naps after `sleepAfter` ms with no activity.
- Clicking him makes him jump in surprise. Focusing or typing in the input also wakes him with a start.
- If the visitor has `prefers-reduced-motion` turned on, he stays still and doesn't wander.

The bar needs `overflow: visible`, because he stands above it. If the bar's `position` is `static`, the script sets it to `relative`.

## Use just the sprite

```js
var bear = new BearMascot(document.querySelector('.somewhere'), { scale: 4, anim: 'idle' });
bear.play('sleep');
bear.setFlip(true);   // face left
bear.destroy();
```
