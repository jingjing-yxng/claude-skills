"""
Render the example one-pager HTML files to PNG screenshots for README embedding.
Captures just the .op-page element (the A4 page itself), at 2x for retina.

Run from anywhere:
    python3 screenshots/_render.py
"""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "screenshots"
SHOTS.mkdir(exist_ok=True)

TARGETS = [
    (ROOT / "reference" / "page.html", SHOTS / "jordan-park.png"),
    (ROOT / "examples" / "cordial-ai.html", SHOTS / "cordial-ai.png"),
]


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for src, dst in TARGETS:
            print(f"rendering {src.name} → {dst.name}")
            ctx = await browser.new_context(
                viewport={"width": 1100, "height": 1600},
                device_scale_factor=2,
            )
            page = await ctx.new_page()
            await page.goto(f"file://{src}")
            # Wait for Google Fonts to actually load before screenshotting,
            # otherwise the page renders with fallback serif/sans and looks wrong.
            await page.wait_for_load_state("networkidle")
            await page.evaluate("document.fonts.ready")
            await page.wait_for_timeout(500)
            element = await page.query_selector(".op-page")
            if element is None:
                raise SystemExit(f"could not find .op-page in {src}")
            await element.screenshot(path=str(dst))
            await ctx.close()
            print(f"  saved {dst.relative_to(ROOT)}")
        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
