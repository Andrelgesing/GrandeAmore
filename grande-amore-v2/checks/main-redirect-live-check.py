import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch();page=await browser.new_page(viewport={'width':390,'height':844})
  await page.goto('https://andrelgesing.github.io/GrandeAmore/#matches');await page.wait_for_url('https://grande-amore-app.andrelgesing.workers.dev/#matches');await page.locator('#upcoming-match').wait_for()
  await page.goto('https://andrelgesing.github.io/GrandeAmore/?legacy=1#home');await page.wait_for_timeout(800);assert page.url.startswith('https://andrelgesing.github.io/GrandeAmore/?legacy=1')
  await page.goto('https://grande-amore-v2-preview.andrelgesing.workers.dev/#fantasy/team');await page.wait_for_url('https://grande-amore-app.andrelgesing.workers.dev/#fantasy/team');await page.goto('https://grande-amore-v2-preview.andrelgesing.workers.dev/?legacy=1');await page.locator('.main-app-link').wait_for();assert await page.locator('.main-app-link').get_attribute('href')=='https://grande-amore-app.andrelgesing.workers.dev/'
  result={'passed':True,'checks':['old website forwards to the correct main tab','legacy fallback remains available','previous preview automatically forwards to matching main tab; legacy export fallback retained']};Path('output/main-launch/redirect-verification.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result));await browser.close()
asyncio.run(main())
