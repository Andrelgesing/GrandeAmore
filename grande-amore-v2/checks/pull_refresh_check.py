"""Exercise touch gestures, cancellation and data preservation on the PWA."""
import asyncio,os,json
from playwright.async_api import async_playwright
BASE=os.environ.get('GA_V2_URL','http://127.0.0.1:4173')
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  context=await browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
  page=await context.new_page();errors=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  await page.goto(BASE)
  await page.evaluate('navigator.serviceWorker.ready')
  await page.wait_for_function('() => !!navigator.serviceWorker.controller')
  await page.evaluate("localStorage.setItem('ga-v2-feedback', JSON.stringify([{description:'Keep this feedback',category:'suggestion'}])); window.refreshTestMarker = true")
  client=await context.new_cdp_session(page)
  async def touch(kind,x=190,y=250):
   await client.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if kind in ['touchEnd','touchCancel'] else [{'x':x,'y':y}]})
  async def drag(distance):
   await touch('touchStart')
   for step in range(1,6):
    await touch('touchMove',y=250+distance*step/5)
  await drag(70)
  assert await page.locator('#pull-refresh').inner_text()=='↓ Pull to refresh'
  await touch('touchEnd')
  assert await page.evaluate('window.refreshTestMarker') is True
  assert await page.locator('#pull-refresh').is_hidden()
  await drag(170)
  assert await page.locator('#pull-refresh').inner_text()=='↻ Release to refresh'
  async with page.expect_navigation(wait_until='load'):
   await touch('touchEnd')
  await page.wait_for_function("() => document.querySelector('#club-player-count')?.textContent !== '—'")
  assert await page.evaluate('window.refreshTestMarker') is None
  assert await page.evaluate("JSON.parse(localStorage.getItem('ga-v2-feedback'))[0].description")=='Keep this feedback'
  # Starting while scrolled cannot refresh.
  await page.evaluate('window.scrollTo(0,400); window.refreshTestMarker=true')
  await drag(170);await touch('touchEnd')
  assert await page.evaluate('window.refreshTestMarker') is True
  # A horizontal gesture must not hijack the page.
  await page.evaluate('window.scrollTo(0,0)')
  await touch('touchStart');await touch('touchMove',x=300,y=260);await touch('touchEnd')
  assert await page.evaluate('window.refreshTestMarker') is True
  assert await page.locator('#pull-refresh').is_hidden()
  # Dialog gestures must not refresh; menu fallback does.
  await page.get_by_role('button',name='More',exact=True).click()
  await drag(170);await touch('touchEnd')
  assert await page.evaluate('window.refreshTestMarker') is True
  async with page.expect_navigation(wait_until='load'):
   await page.get_by_role('button',name='Refresh app',exact=False).click()
  await page.wait_for_function("() => document.querySelector('#club-player-count')?.textContent !== '—'")
  assert await page.evaluate('window.refreshTestMarker') is None
  await page.wait_for_function('() => !!navigator.serviceWorker.controller')
  # Offline refresh keeps a working page and saved feedback.
  await context.set_offline(True)
  await client.send('Network.enable')
  await client.send('Network.emulateNetworkConditions', {'offline':True,'latency':0,'downloadThroughput':-1,'uploadThroughput':-1})
  await page.wait_for_function('() => !navigator.onLine')
  await page.get_by_role('button',name='More',exact=True).click()
  async with page.expect_navigation(wait_until='load'):
   await page.get_by_role('button',name='Refresh app',exact=False).click()
  await page.wait_for_function("() => document.querySelector('#connection-status')?.textContent === 'Offline'")
  assert await page.evaluate("JSON.parse(localStorage.getItem('ga-v2-feedback'))[0].description")=='Keep this feedback'
  assert not errors,errors
  print(json.dumps({'passed':True,'checks':['pull threshold and release','short pull cancellation','scroll and horizontal swipe exclusion','dialog exclusion','More refresh fallback','feedback preserved','offline refresh'],'browserErrors':errors}))
  await browser.close()
asyncio.run(main())
