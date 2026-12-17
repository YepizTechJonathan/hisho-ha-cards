import asyncio, subprocess, time
from playwright.async_api import async_playwright
srv = subprocess.Popen(["python3", "-m", "http.server", "8766"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1280, "height": 800}, device_scale_factor=1)
        await pg.goto("http://localhost:8766/demo/wall-preview.html?config=" + open("demo/wall-config.txt").read())
        await pg.wait_for_selector("body[data-ready]"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="shots/wall-after-full.png", full_page=True)
        await pg.screenshot(path="shots/wall-after-screen.png")
        await b.close()
asyncio.run(main()); srv.terminate()
