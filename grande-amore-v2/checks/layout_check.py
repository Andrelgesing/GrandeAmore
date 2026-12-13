import asyncio,os,json
from pathlib import Path
from playwright.async_api import async_playwright
BASE=os.environ.get('GA_V2_URL','http://127.0.0.1:4173')
OUT=Path('/private/tmp/ga-v2-layout-check');OUT.mkdir(exist_ok=True)
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch();page=await b.new_page(viewport={'width':390,'height':844});errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto(BASE);await page.locator('#fight-options button').first.wait_for()
  assert await page.locator('.match-spotlight').count()==0
  assert await page.locator('#arcade').evaluate('(n)=>!!(n.compareDocumentPosition(document.querySelector(".cards")) & Node.DOCUMENT_POSITION_FOLLOWING)')
  for width in [320,375,390,430,768,1280]:
   await page.set_viewport_size({'width':width,'height':844})
   for route in ['home','matches','season-2026-2027','stats']:
    await page.evaluate('(hash)=>location.hash=hash',route)
    await page.wait_for_timeout(100)
    assert await page.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth+1'),(width,route)
    if route=='home':
     assert await page.locator('.fighter .portrait').first.evaluate('(n)=>n.clientWidth') > (100 if width==320 else 110)
    if route=='matches':
     sizes=await page.evaluate('({figure:document.querySelector(".two-team-figure").getBoundingClientRect().width,banner:document.querySelector(".past-mvp-banner").getBoundingClientRect().width,top:document.querySelector("#matches-view > .squad-heading").getBoundingClientRect().top-headerBottom()});function headerBottom(){return document.querySelector(".app-header").getBoundingClientRect().bottom}')
     assert abs(sizes['figure']-sizes['banner'])<=2,sizes
     assert sizes['top']<20,sizes
    if route=='season-2026-2027':
     assert await page.locator('.season-table th').evaluate_all('(nodes)=>nodes.every(n=>n.scrollWidth<=n.clientWidth+1)'),width
    if route=='stats':
     assert await page.locator('.mvp-panel .mvp-photo').first.is_visible()
     assert await page.locator('.mvp-panel th').evaluate_all('(nodes)=>nodes.every(n=>n.scrollWidth<=n.clientWidth+1)'),width
   if width==390:
    for route in ['home','matches','season-2026-2027','stats']:
     await page.evaluate('(hash)=>location.hash=hash',route)
     if route=='stats':await page.locator('.mvp-panel').scroll_into_view_if_needed()
     await page.wait_for_timeout(450)
     await page.screenshot(path=str(OUT/(route+'.png')))
  assert not errors,errors
  print(json.dumps({'passed':True,'widths':[320,375,390,430,768,1280],'errors':errors,'screenshots':str(OUT)}))
  await b.close()
asyncio.run(main())
