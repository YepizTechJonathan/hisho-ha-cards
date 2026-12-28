import asyncio, subprocess, time
from playwright.async_api import async_playwright
srv = subprocess.Popen(["python3", "-m", "http.server", "8772"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={"width": 1280, "height": 1000}, device_scale_factor=2)
        for k in ("oli", "benji"):
            await pg.goto(f"http://localhost:8772/demo/kid-preview.html?kid={k}"); await pg.wait_for_selector("body[data-ready]")
            await pg.wait_for_timeout(1500); await pg.screenshot(path=f"shots/kid-{k}.png", full_page=True)
            await pg.locator(".wide").first.screenshot(path=f"shots/kid-{k}-lights.png")
        await b.close()
asyncio.run(main()); srv.terminate()
