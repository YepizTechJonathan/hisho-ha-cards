import asyncio, subprocess, time
from playwright.async_api import async_playwright
srv = subprocess.Popen(["python3", "-m", "http.server", "8765"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for name, w, h, scale in [("home-computer", 1440, 1000, 1), ("home-phone", 390, 844, 2)]:
            pg = await b.new_page(viewport={"width": w, "height": h}, device_scale_factor=scale)
            await pg.goto("http://localhost:8765/demo/home.html")
            await pg.wait_for_selector("body[data-ready]")
            await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f"shots/{name}.png", full_page=True)
        await b.close()
asyncio.run(main())
srv.terminate()
