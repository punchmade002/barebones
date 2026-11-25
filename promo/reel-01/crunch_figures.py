"""Crunch figures for promo copy: share of study time vs written-paper score, per subject.

Uses the app's own crunchStats via a headless browser. Needs the dev server on :8765.
    python3 promo/reel-01/crunch_figures.py
"""
import asyncio, json
from playwright.async_api import async_playwright
JS = """async (subj) => {
  for (let i = 0; i < 50 && !crunchData(subj); i++) await new Promise(r => setTimeout(r, 100));
  const data = crunchData(subj), s = crunchSettings(subj);
  const kept = L => { const st = crunchStats(data, L, s); return 100 * (1 - st.savedHours / st.allHours); };
  const out = {hours: crunchStats(data, 0, s).allHours, curve: {}, inv: {}};
  for (const L of [30, 40, 50, 55, 60, 70, 80, 90, 100.1]) out.curve[L] = +kept(L).toFixed(1);
  // inverse: best paper score reachable with x% of the study time
  for (const x of [10, 20, 25, 33, 50]) { let best = 0; for (let L = 0; L <= 100; L += 0.5) if (kept(L) <= x) best = L; out.inv[x] = best; }
  return out;
}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for subj in ['biology', 'geography', 'pe', 'maths']:
            page = await b.new_page()
            await page.goto(f'http://localhost:8765/app/{subj}/?preview=test'); await page.wait_for_load_state('networkidle')
            print(subj, json.dumps(await page.evaluate(JS, subj)))
            await page.close()
        await b.close()
asyncio.run(main())
