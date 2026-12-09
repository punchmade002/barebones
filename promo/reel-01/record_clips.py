"""Records 9:16 UI clips of the local app for the promo reel.

Run with the dev server up (python3 -m http.server 8765 from the repo root), then:
    python3 promo/reel-01/record_clips.py [clip ...]
Clips land in promo/reel-01/clips/ as 1080x1920 MP4s.
"""
import base64
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import asyncio

from playwright.async_api import async_playwright

BASE = 'http://localhost:8765'
OUT = Path(__file__).parent / 'clips'
VIEW = {'width': 432, 'height': 768}  # x2.5 = 1080x1920
DEMO_NAME = 'Aoife'

# Demo-only progress so bars aren't all 0%; lives in the throwaway ?preview=test profile, never saved.
SEED = """(name) => {
  const u = getCurrentUser();
  u.displayName = name;
  const fr = [1, 0.8, 0.6, 1, 0.35, 0.9, 0.5, 0, 0.7, 0.25];
  SUBJECTS.forEach(s => s.chapters.forEach((ch, ci) => ch.learningOutcomes.forEach((lo, li, all) => {
    // Subject % counts whole outcomes via progressByOutcome; card lists may not be loaded on the home page.
    if (li < Math.round(all.length * fr[ci % 10])) u.progressByOutcome[lo.id] = 1;
    try {
      const c = cardsForOutcome(lo, s.id);
      u.learnedByOutcome[lo.id] = c.slice(0, Math.round(c.length * fr[ci % 10])).map(x => x.id);
    } catch (e) {}
  })));
  u.testsCompleted = 9;
  renderAll();
  if (typeof renderDashboard === 'function') renderDashboard();
  if (typeof renderProfileLevel === 'function') renderProfileLevel();
}"""

SCROLL = """async ([dy, ms]) => {
  // The app scrolls an inner pane (e.g. #subjectWorkbench), not the document; pick the biggest visible scroller.
  const el = [...document.querySelectorAll('*')]
    .filter(e => e.offsetParent && e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(e).overflowY))
    .sort((a, b) => b.clientHeight - a.clientHeight)[0] || document.scrollingElement;
  const y0 = el.scrollTop, t0 = performance.now();
  await new Promise(done => {
    const step = now => {
      const t = Math.min(1, (now - t0) / ms), e = t < .5 ? 2*t*t : 1 - (-2*t + 2)**2 / 2;
      el.scrollTop = y0 + dy * e;
      t < 1 ? requestAnimationFrame(step) : done();
    };
    requestAnimationFrame(step);
  });
}"""


# Action clips show each tap: an orange ring blooms where the "finger" lands.
TAP_FX = """addEventListener('pointerdown', e => {
  const d = document.createElement('div');
  d.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;
    border:4px solid #fa4c06;background:rgba(250,76,6,.25);z-index:2147483647;pointer-events:none;transition:transform .45s ease-out,opacity .45s ease-out`;
  document.body.appendChild(d);
  requestAnimationFrame(() => { d.style.transform = 'scale(5)'; d.style.opacity = '0'; });
  setTimeout(() => d.remove(), 600);
}, true);"""


async def open_page(page, path):
    await page.goto(f'{BASE}/{path}')
    await page.wait_for_load_state('networkidle')
    await page.evaluate(SEED, DEMO_NAME)
    await page.wait_for_timeout(500)


async def scroll(page, dy, ms):
    await page.evaluate(SCROLL, [dy, ms])


async def tap(page, locator, pause=700):
    await locator.first.scroll_into_view_if_needed()
    await locator.first.click()
    await page.wait_for_timeout(pause)


# Each clip: setup() runs before recording starts, act() is what gets filmed.
async def home_setup(page):
    await open_page(page, 'app.html?preview=test')


async def home_act(page):
    await page.wait_for_timeout(1500)
    await scroll(page, 520, 2000)
    await page.wait_for_timeout(1000)


async def subject_setup(page):
    await open_page(page, 'app/biology/?preview=test')


async def subject_act(page):
    await page.wait_for_timeout(1500)
    await scroll(page, 260, 1400)
    await page.wait_for_timeout(900)


async def flashcards_setup(page):
    await open_page(page, 'app/biology/?preview=test#flashcards')
    await tap(page, page.get_by_text('5. Characteristics of Life'))
    await tap(page, page.get_by_text('Characteristics of living things'), 1200)


async def flashcards_act(page):
    await page.wait_for_timeout(1000)
    await tap(page, page.locator('#flipCard'), 1800)
    await tap(page, page.locator('#markLearned'), 900)
    await tap(page, page.locator('#nextCard'), 1000)
    await tap(page, page.locator('#flipCard'), 1800)


async def exam_setup(page):
    await open_page(page, 'app/biology/?preview=test#exam')
    await tap(page, page.get_by_text('14. Photosynthesis'), 1000)
    await page.evaluate(SCROLL, [-99999, 1])


async def exam_act(page):
    await page.wait_for_timeout(1200)
    await scroll(page, 420, 1600)
    await page.wait_for_timeout(500)
    await tap(page, page.get_by_text('2025 HL C Q13'), 1200)
    await scroll(page, 380, 1400)
    await page.wait_for_timeout(600)
    await tap(page, page.locator('button:visible', has_text='Show Model Answer'), 600)
    await scroll(page, 220, 1000)
    await page.wait_for_timeout(1500)


async def progress_setup(page):
    await open_page(page, 'app.html?preview=test')


async def progress_act(page):
    await page.wait_for_timeout(600)
    await tap(page, page.get_by_text('Chapter progress'), 1500)
    await scroll(page, 500, 2000)
    await page.wait_for_timeout(1000)


async def crunch_setup(page):
    await open_page(page, 'app/biology/?preview=test')  # fresh context = Crunch never set up, so the bar shows


async def crunch_act(page):
    await page.wait_for_timeout(1000)
    await tap(page, page.locator('[data-crunch-go]'), 900)
    for g in ['H6', 'H5', 'H4']:
        await tap(page, page.locator('[data-crunch-grade]', has_text=g), 650)
    for v in range(60, 85, 5):  # slider creeping up, readout ticks to 91%
        await page.locator('#crunchAac').fill(str(v))
        await page.wait_for_timeout(180)
    await page.wait_for_timeout(1600)


async def crunchnotes_setup(page):
    await open_page(page, 'app/biology/?preview=test')
    await tap(page, page.locator('[data-crunch-go]'), 500)
    await page.locator('#crunchAac').fill('80')
    await tap(page, page.locator('[data-crunch-grade]', has_text='H4'), 200)
    await tap(page, page.locator('[data-crunch-save]'), 800)
    await open_page(page, 'app/biology/?preview=test#notes')
    await tap(page, page.get_by_text('13. Enzymes'), 600)
    await tap(page, page.get_by_text('Enzymes as catalysts'), 1000)
    await tap(page, page.locator('.crunch-reveal:visible'), 800)  # start with the whole page showing, crunched points faded


async def crunchnotes_act(page):
    await page.wait_for_timeout(1000)
    await scroll(page, 600, 1800)
    await scroll(page, -600, 900)
    await page.wait_for_timeout(300)
    await tap(page, page.locator('.crunch-reveal:visible'), 1200)
    await scroll(page, 600, 1800)
    await page.wait_for_timeout(800)


async def wall_setup(page):
    # Fresh context = no Crunch saved, so this is the full, unhidden notes page.
    await open_page(page, 'app/biology/?preview=test#notes')
    await tap(page, page.get_by_text('13. Enzymes'), 600)
    await tap(page, page.get_by_text('Enzymes as catalysts'), 1000)


async def wall_act(page):
    await page.wait_for_timeout(400)
    await scroll(page, 4000, 2600)  # fast "this is how much you're learning" scroll
    await page.wait_for_timeout(400)


async def landing_setup(page):
    await page.goto(f'{BASE}/index.html')  # logged out on purpose: shows the "Start studying free" CTAs
    await page.wait_for_load_state('networkidle')
    await page.wait_for_timeout(500)


async def landing_act(page):
    await page.wait_for_timeout(1400)
    await tap(page, page.locator('a[data-track="cta_hero"]'), 1800)  # lands on the sign-up screen; nothing submitted


async def grade_setup(page):
    await open_page(page, 'app/biology/?preview=test')
    await tap(page, page.locator('[data-crunch-go]'), 400)
    await page.locator('#crunchAac').fill('80')
    await tap(page, page.locator('[data-crunch-grade]', has_text='H2'), 600)  # starts on "74% LESS STUDY"
    await page.evaluate(SCROLL, [230, 1])  # centre the grade chips + readout so the reel needs no crop


async def grade_act(page):
    await page.wait_for_timeout(900)
    await tap(page, page.locator('[data-crunch-grade]', has_text='H4'), 1800)  # one tap: 74% -> 91%


async def faded_setup(page):
    await crunchnotes_setup(page)  # Crunch H4 saved, notes page with the crunched points shown faded


async def faded_act(page):
    await page.wait_for_timeout(300)
    await scroll(page, 520, 2600)


async def collapse_setup(page):
    await crunchnotes_setup(page)


async def collapse_act(page):
    await page.wait_for_timeout(500)
    await tap(page, page.locator('.crunch-reveal:visible'), 1900)  # faded points vanish, "Crunch Mode hid 75% of this page"


async def maths_setup(page):
    # standalone page: no app user to seed
    await page.goto(f'{BASE}/maths-learn.html?skill=alg-fractions-add')
    await page.wait_for_load_state('networkidle')


async def maths_act(page):
    await page.wait_for_timeout(900)
    await scroll(page, 900, 2200)
    await page.wait_for_timeout(700)


async def act_start_act(page):
    await page.wait_for_timeout(500)
    await tap(page, page.locator('a[data-track="cta_hero"]'), 1300)


async def act_learned_act(page):
    await page.wait_for_timeout(400)
    await tap(page, page.locator('#flipCard'), 900)
    await tap(page, page.locator('#markLearned'), 900)


async def act_subject_setup(page):
    await open_page(page, 'app.html?preview=test')


async def act_subject_act(page):
    await page.wait_for_timeout(400)
    await tap(page, page.locator('a, button, [role=button], .subject-card').filter(has_text='Biology').first, 1400)


async def act_answer_setup(page):
    await open_page(page, 'app/biology/?preview=test#exam')
    await tap(page, page.get_by_text('By chapter', exact=True), 800)  # exam opens on Full papers now
    await tap(page, page.get_by_text('14. Photosynthesis'), 900)
    await tap(page, page.get_by_text('2025 HL C Q13'), 1200)
    btn = page.locator('button:visible', has_text='Show model answer').first
    await btn.scroll_into_view_if_needed()
    await page.evaluate(SCROLL, [260, 1])  # question text above, button in the lower half


async def act_answer_act(page):
    await page.wait_for_timeout(400)
    await tap(page, page.locator('button:visible', has_text='Show model answer'), 1100)
    await tap(page, page.locator('button:visible', has_text='Show marking scheme'), 1100)


async def act_grade_setup(page):
    await open_page(page, 'app/biology/?preview=test')
    await tap(page, page.locator('[data-crunch-go]'), 900)
    await page.locator('#crunchCut').scroll_into_view_if_needed()
    await page.evaluate(SCROLL, [120, 1])


async def act_grade_act(page):
    # A real drag on the "% less study" slider (30% -> 75%) so the tap ring and readout both move.
    await page.wait_for_timeout(400)
    box = await page.locator('#crunchCut').bounding_box()
    y = box['y'] + box['height'] / 2
    x = lambda v: box['x'] + box['width'] * v / 90
    await page.mouse.move(x(30), y)
    await page.mouse.down()
    for v in range(30, 76, 3):
        await page.mouse.move(x(v), y)
        await page.wait_for_timeout(45)
    await page.mouse.up()
    await page.wait_for_timeout(1000)


async def act_notes_setup(page):
    await open_page(page, 'app/biology/?preview=test#notes')


async def act_notes_act(page):
    await page.wait_for_timeout(300)
    await tap(page, page.get_by_text('13. Enzymes'), 600)
    await tap(page, page.get_by_text('Enzymes as catalysts'), 1300)


async def act_maths_setup(page):
    await page.goto(f'{BASE}/maths-skill.html')  # standalone page: no app user to seed
    await page.wait_for_load_state('networkidle')


async def act_maths_act(page):
    await page.wait_for_timeout(300)
    await tap(page, page.get_by_text('Algebra - Expressions & Factorising'), 600)
    await tap(page, page.get_by_text('Add/subtract algebraic fractions'), 1500)


async def act_progress_setup(page):
    await open_page(page, 'app.html?preview=test')


async def act_progress_act(page):
    await page.wait_for_timeout(300)
    await tap(page, page.get_by_text('Chapter progress'), 1500)


CLIPS = {
    'act-notes': (act_notes_setup, act_notes_act),
    'act-maths': (act_maths_setup, act_maths_act),
    'act-progress': (act_progress_setup, act_progress_act),
    'act-start': (landing_setup, act_start_act),
    'act-learned': (flashcards_setup, act_learned_act),
    'act-subject': (act_subject_setup, act_subject_act),
    'act-answer': (act_answer_setup, act_answer_act),
    'act-grade': (act_grade_setup, act_grade_act),
    'maths': (maths_setup, maths_act),
    'grade': (grade_setup, grade_act),
    'faded': (faded_setup, faded_act),
    'collapse': (collapse_setup, collapse_act),
    'wall': (wall_setup, wall_act),
    'landing': (landing_setup, landing_act),
    'crunch': (crunch_setup, crunch_act),
    'crunchnotes': (crunchnotes_setup, crunchnotes_act),
    'home': (home_setup, home_act),
    'subject': (subject_setup, subject_act),
    'flashcards': (flashcards_setup, flashcards_act),
    'exam': (exam_setup, exam_act),
    'progress': (progress_setup, progress_act),
}


async def capture(name):
    setup, act = CLIPS[name]
    frames = []
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport=VIEW, device_scale_factor=2.5)
        await page.add_init_script(TAP_FX)
        await setup(page)
        # CDP screencast gives full-DPR frames; Playwright's own recorder is CSS-pixel and blurry at 1080p.
        cdp = await page.context.new_cdp_session(page)

        def on_frame(ev):
            frames.append((ev['metadata']['timestamp'], ev['data']))
            asyncio.ensure_future(cdp.send('Page.screencastFrameAck', {'sessionId': ev['sessionId']}))

        cdp.on('Page.screencastFrame', on_frame)
        await cdp.send('Page.startScreencast', {'format': 'png', 'maxWidth': 1080, 'maxHeight': 1920})
        await page.wait_for_timeout(300)
        await act(page)
        await cdp.send('Page.stopScreencast')
        await browser.close()
    return frames


def record(name):
    frames = asyncio.run(capture(name))
    assert len(frames) > 2, f'{name}: only {len(frames)} frames captured'

    # Screencast only sends frames on repaint, so give each one its real on-screen duration.
    tmp = Path(tempfile.mkdtemp())
    lines = []
    for i, (ts, data) in enumerate(frames):
        f = tmp / f'{i:05d}.png'
        f.write_bytes(base64.b64decode(data))
        dur = (frames[i + 1][0] - ts) if i + 1 < len(frames) else 0.5
        lines += [f"file '{f}'", f'duration {max(dur, 0.001):.4f}']
    lines.append(f"file '{tmp / f'{len(frames) - 1:05d}.png'}'")
    (tmp / 'list.txt').write_text('\n'.join(lines))
    mp4 = OUT / f'{name}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(tmp / 'list.txt'),
                    '-vf', 'scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=0xEDEBE6,fps=30',
                    '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-pix_fmt', 'yuv420p', str(mp4)], check=True)
    shutil.rmtree(tmp)
    print(f'wrote {mp4} ({len(frames)} frames)')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for n in sys.argv[1:] or CLIPS:
        record(n)
