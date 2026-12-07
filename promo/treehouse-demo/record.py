"""Films a real Treehouse round for the demo reel.

    python3 promo/treehouse-demo/record.py <master-checkout, e.g. a git worktree of master> [landing|game|ground ...]

Serves the checkout itself (no dev server) and renders at 360x640 CSS px with DPR 3, so the game's
pixel art stays blocky (its canvas is drawn pixelated) while its text is drawn sharp at 1080x1920.
Clips land in promo/treehouse-demo/assets/ (gitignored).
"""
import asyncio, functools, http.server, shutil, subprocess, sys, tempfile, threading, time
from pathlib import Path

from playwright.async_api import async_playwright

ROOT = Path(sys.argv[1]).resolve()
OUT = Path(__file__).parent / 'assets'
PORT = 8792
BASE = f'http://127.0.0.1:{PORT}'
VIEW = {'width': 360, 'height': 640}
DPR = 3

# Guest leaderboard for the film: demo names only, so no real player's username ends up in an ad.
AUTH_STUB = """window.BarebonesAuth = {
  configured: true,
  ready: () => Promise.resolve(null),
  submitTreehouseScore: () => Promise.resolve(true),
  treehouseLeaderboard: () => Promise.resolve({ players: 212, guest_place: 2, me: null, top: [
    { place: 1, username: 'niamh_lc27', score: 520 }, { place: 2, username: 'cian.studies', score: 440 },
    { place: 3, username: 'aoife.k', score: 410 }, { place: 4, username: 'ronan_o', score: 380 }, { place: 5, username: 'saoirse', score: 360 }] }),
};"""


def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    h.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()


async def landing_setup(page):
    await page.goto(f'{BASE}/index.html')
    await page.wait_for_load_state('networkidle')
    await page.wait_for_timeout(1200)


async def landing_act(page):
    await page.wait_for_timeout(1400)
    link = page.locator('a.btn-tree:visible')
    await link.hover()
    await page.wait_for_timeout(500)
    await link.click()
    await page.wait_for_load_state('networkidle')
    await page.wait_for_timeout(1800)


def pick(q, want):
    """The answer of tier `want` (or the closest rarer/commoner one) for a question."""
    return sorted(q['a'], key=lambda a: (abs(a[1] - want), -a[1]))[0][0]


# Film-only trim: the answer card drops its "rarer picks" box, Next button and hint line so it fits the phone screen whole,
# and the paper panel runs to the bottom edge.
COMPACT = '<style>.rarer, #next, .hint { display: none !important; } #panel { min-height: calc(44svh + 14px); margin-bottom: 0 !important; }</style>'


async def inject(page, css):
    async def add(route):
        r = await route.fetch()
        await route.fulfill(response=r, body=(await r.text()).replace('</head>', css + '</head>'))
    await page.route('**/daily.html*', add)


async def game_setup(page):
    await page.route('**/auth.js*', lambda r: r.fulfill(content_type='application/javascript', body=AUTH_STUB))
    await inject(page, COMPACT)
    await page.goto(f'{BASE}/daily.html')
    await page.wait_for_load_state('networkidle')
    await page.wait_for_timeout(1500)


async def game_act(page):
    await page.wait_for_timeout(1000)
    await page.locator('.subj[data-s="Chemistry"]').click()
    await page.wait_for_timeout(500)
    await page.locator('#start').click()
    await page.evaluate('scrollTo(0, 0)')
    qs = await page.evaluate("DAILY_GAME.questionsFor(new Date(), 'Chemistry').map(i => DAILY_GAME.BANK[i])")
    # Common first so the rare answers that follow visibly out-climb it.
    for i, want in enumerate([1, 4, 4, 3, 4]):
        await page.wait_for_timeout(900)
        await page.keyboard.type(pick(qs[i], want), delay=110)
        await page.wait_for_timeout(350)
        await page.keyboard.press('Enter')
        print(f'Q{i + 1}', qs[i]['q'], '->', pick(qs[i], want))
        await page.wait_for_timeout(4200 if i < 4 else 6000)
        await page.evaluate("document.getElementById('next').click()")   # hidden for the film
        await page.evaluate('scrollTo(0, 0)')
    await page.wait_for_timeout(1500)
    await page.mouse.wheel(0, 260)   # bring the board into view
    await page.wait_for_timeout(2500)


# Opener and end card show the game's world at full height: no panel, no back sign, no altimeter.
FULL_WORLD = '<style>#panel, #back, #altimeter { display: none !important; } #scene { position: fixed !important; height: 100svh !important; }</style>'


async def world_page(page, state_js):
    """daily.html with the world filling the screen and today's saved state set by `state_js` (gets G, returns the state)."""
    await page.route('**/auth.js*', lambda r: r.fulfill(content_type='application/javascript', body=AUTH_STUB))
    await inject(page, FULL_WORLD)
    await page.goto(f'{BASE}/daily.html')
    await page.evaluate("""js => { const G = DAILY_GAME, qs = G.questionsFor(new Date(), 'Chemistry');
      localStorage.setItem('bb-treehouse-' + G.dayKey(new Date()), JSON.stringify(eval(js)(G, qs))); }""", state_js)
    await page.reload()
    await page.wait_for_load_state('networkidle')
    await page.wait_for_timeout(1500)


async def ground_still():
    """The opener's backdrop: the ground at the foot of the tree with the bear hidden, plus where he stands."""
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport=VIEW, device_scale_factor=DPR)
        await world_page(page, "(G, qs) => ({ answers: [], started: true, day: G.dayKey(new Date()), subject: 'Chemistry', qs })")
        box = await page.evaluate("""() => { const b = document.getElementById('bear'), r = b.getBoundingClientRect();
          b.style.visibility = 'hidden'; return { x: r.x, y: r.y, w: r.width, h: r.height }; }""")
        await page.wait_for_timeout(200)
        await page.screenshot(path=str(OUT / 'ground-small.png'))
        await browser.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(OUT / 'ground-small.png'), '-vf', 'scale=1080:1920:flags=neighbor', str(OUT / 'ground.png')], check=True)
    print('bear box (CSS px, x3 for output):', box)


CLIPS = {'landing': (landing_setup, landing_act), 'game': (game_setup, game_act)}


async def capture(name):
    setup, act = CLIPS[name]
    frames = []
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport=VIEW, device_scale_factor=DPR)
        await setup(page)
        # Headless Chromium's CDP screencast ignores DPR (frames come back 360x640), so film with
        # back-to-back full-DPR screenshots instead (~50 ms each, faster than the game's 14 fps redraw).
        filming = True

        async def film():
            while filming:
                t = time.monotonic()
                frames.append((t, await page.screenshot(type='png', animations='allow', caret='initial')))

        camera = asyncio.ensure_future(film())
        await page.wait_for_timeout(300)
        await act(page)
        filming = False
        await camera
        await browser.close()
    return frames


def record(name):
    frames = asyncio.run(capture(name))
    assert len(frames) > 2, f'{name}: only {len(frames)} frames captured'
    # Each frame keeps its real on-screen duration.
    tmp = Path(tempfile.mkdtemp())
    lines = []
    for i, (ts, data) in enumerate(frames):
        f = tmp / f'{i:05d}.png'
        f.write_bytes(data)
        dur = (frames[i + 1][0] - ts) if i + 1 < len(frames) else 0.5
        lines += [f"file '{f}'", f'duration {max(dur, 0.001):.4f}']
    lines.append(f"file '{tmp / f'{len(frames) - 1:05d}.png'}'")
    (tmp / 'list.txt').write_text('\n'.join(lines))
    mp4 = OUT / f'{name}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(tmp / 'list.txt'),
                    '-vf', 'scale=1080:1920:flags=neighbor,fps=30',
                    '-c:v', 'libx264', '-crf', '12', '-preset', 'slow', '-tune', 'animation', '-pix_fmt', 'yuv420p', str(mp4)], check=True)
    shutil.rmtree(tmp)
    print(f'wrote {mp4} ({len(frames)} frames)')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    serve()
    for n in sys.argv[2:] or [*CLIPS, 'ground']:
        asyncio.run(ground_still()) if n == 'ground' else record(n)
