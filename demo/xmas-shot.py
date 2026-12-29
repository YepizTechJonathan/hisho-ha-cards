import asyncio, subprocess, time
from playwright.async_api import async_playwright
srv = subprocess.Popen(["python3", "-m", "http.server", "8769"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1280, "height": 900}, device_scale_factor=2)
        await pg.goto("http://localhost:8769/demo/wall-preview.html?config=" + open("demo/wall-config.txt").read())
        await pg.wait_for_selector("body[data-ready]"); await pg.wait_for_timeout(1500)
        print("FOUND", await pg.evaluate("""() => { const c = document.querySelector('hisho-home-card'); const all = [...c.shadowRoot.querySelectorAll('*')].filter(x => x.children.length === 0 && /christmas/i.test(x.textContent));
          if (!all.length) return 'none'; all[0].scrollIntoView({block: 'center'}); return all.map(x => x.closest('section,div')?.textContent.trim().slice(0, 200)).join(' || '); }"""))
        print("TEXT", await pg.evaluate("""() => { const t = document.querySelector('hisho-home-card').shadowRoot.textContent.replace(/\\s+/g, ' '); return [...t.matchAll(/.{0,80}Christmas.{0,40}/gi)].map(m => m[0]).join(' ## '); }"""))
        await pg.wait_for_timeout(500)
        await pg.screenshot(path="shots/xmas.png")
        await b.close()
asyncio.run(main()); srv.terminate()
