import asyncio, subprocess, time
from playwright.async_api import async_playwright
srv = subprocess.Popen(["python3", "-m", "http.server", "8769"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1280, "height": 800}, device_scale_factor=1)
        await pg.goto("http://localhost:8769/demo/wall-preview.html?config=" + open("demo/pin-config.txt").read())
        await pg.wait_for_selector("body[data-ready]"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="shots/pin-after-full.png", full_page=True)
        await pg.screenshot(path="shots/pin-after-screen.png")
        await pg.evaluate("""() => { const c = document.querySelector('hisho-home-card'); const b = [...c.shadowRoot.querySelectorAll('button')].find(x => x.textContent.trim() === 'Unlock'); b.scrollIntoView({block: 'center'}); b.click(); }""")
        await pg.wait_for_timeout(800)
        await pg.screenshot(path="shots/pin-pad.png")
        h = await pg.evaluate("document.documentElement.scrollHeight")
        n = 0
        for top in range(0, h, 1100):   # parts a phone can read
            n += 1
            await pg.screenshot(path=f"shots/pin-part-{n}.png", full_page=True, clip={"x": 0, "y": top, "width": 1280, "height": min(1100, h - top)})
        await b.close()
asyncio.run(main()); srv.terminate()
