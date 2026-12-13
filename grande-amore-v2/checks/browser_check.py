"""Integration checks against a running isolated V2 server."""
import asyncio,json,os
from pathlib import Path
from playwright.async_api import async_playwright
BASE=os.environ.get('GA_V2_URL','http://127.0.0.1:4173')
OUT=Path(os.environ.get('GA_V2_CHECK_OUTPUT','/private/tmp/ga-v2-check-results'));OUT.mkdir(exist_ok=True)
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  ctx=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
  page=await ctx.new_page();errors=[];remote=[];failed=[]
  page.on('pageerror',lambda error:errors.append(str(error)))
  page.on('request',lambda request:remote.append(request.url) if not request.url.startswith(BASE) else None)
  page.on('response',lambda response:failed.append([response.status,response.url]) if response.status>=400 else None)
  await page.goto(BASE);await page.wait_for_function("() => document.querySelector('#club-player-count').textContent !== '—'")
  await page.evaluate('navigator.serviceWorker.ready')
  await page.wait_for_function('() => !!navigator.serviceWorker.controller', timeout=60000)
  await page.evaluate("localStorage.setItem('grande-amore-ratings', JSON.stringify({sentinel:123}))")
  await page.screenshot(path=str(OUT/'home-iphone.png'),full_page=True)
  assert int(await page.locator('#club-player-count').inner_text()) > 60
  assert await page.locator('.hero-photo, #memory-lane-view, a[href="#memory-lane"]').count() == 0
  await page.locator('.bottom-nav a[href="#season-2026-2027"]').click()
  await page.locator('#season-view').wait_for(state='visible')
  await page.get_by_role('button',name='More',exact=True).click()
  await page.locator('#more-dialog a[href="#players"]').click()
  await page.locator('#player-search').fill('Shahrom')
  assert await page.locator('#player-grid > button:visible').count()==1
  await page.locator('#player-grid > button:visible').click()
  assert await page.locator('#player-dialog').evaluate('(d)=>d.open')
  await page.get_by_role('button',name='Close player card').click()
  await page.locator('#player-search').fill('')
  await page.locator('#position-filter').select_option('GK')
  assert await page.locator('#player-grid > button:visible').count()>=2
  await page.screenshot(path=str(OUT/'squad-iphone.png'),full_page=True)
  widths=[]
  for width in [320,375,390,430,768,1280]:
   await page.set_viewport_size({'width':width,'height':844})
   for route,view in [('home','home'),('players','players'),('matches','matches'),('stats','stats'),('season-2026-2027','season')]:
    await page.evaluate('(route) => { location.hash = route; }', route)
    await page.locator('#'+view+'-view').wait_for(state='visible')
    sizes=await page.evaluate('({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})')
    assert sizes['scroll']<=sizes['client']+1,(width,route,sizes)
   widths.append(width)
  await page.set_viewport_size({'width':390,'height':844})
  await page.goto(BASE+'/#matches')
  assert await page.locator('.past-mvp-banner').count() == 4
  assert await page.locator('#matches-view > .past-mvp-banner strong').inner_text() == 'Shahrom'
  figures = await page.locator('.two-team-figure').evaluate_all('(nodes) => nodes.map(n => n.getBoundingClientRect().width)')
  banner_width = await page.locator('#matches-view > .past-mvp-banner').evaluate('(n) => n.getBoundingClientRect().width')
  assert len(figures) == 3 and all(abs(w-banner_width) < 1 for w in figures), (figures,banner_width)
  assert await page.locator('.two-team-figure').evaluate_all('(nodes) => nodes.every(n => n.scrollWidth <= n.clientWidth + 1)'), 'Two-team image must fit without clipping'
  await page.screenshot(path=str(OUT/'matches-iphone.png'),full_page=True)
  await page.get_by_role('button',name='Account and Google sign-in').click()
  assert await page.get_by_role('button',name='Continue with Google').is_disabled()
  await page.locator('#account-dialog .close-sheet').click()
  await page.get_by_role('button',name='More',exact=True).click()
  await page.get_by_role('button',name='Report a bug or suggest an idea').click()
  await page.locator('#feedback-description').fill('<img src=x onerror=alert(1)> Please improve the match view.')
  await page.get_by_role('button',name='Save feedback on this device').click()
  assert await page.locator('#feedback-list article').count()==1
  assert await page.locator('#feedback-list img').count()==0
  await page.locator('#feedback-dialog .close-sheet').click()
  await page.reload();await page.wait_for_function("() => document.querySelector('#club-player-count')?.textContent !== '—'");await page.get_by_role('button',name='More',exact=True).click()
  await page.get_by_role('button',name='Report a bug or suggest an idea').click()
  assert await page.locator('#feedback-list article').count()==1
  async with page.expect_download() as downloaded:
   await page.get_by_role('button',name='Export feedback').click()
  download=await downloaded.value;await download.save_as(OUT/'feedback.json')
  assert len(json.loads((OUT/'feedback.json').read_text())['feedback'])==1
  await page.locator('#feedback-dialog .close-sheet').click()
  await page.locator('.bottom-nav a[href="#home"]').click()
  before=await page.evaluate("localStorage.getItem('ga-v2-sandbox-ratings')")
  await page.locator('#fight-options button').first.click()
  await page.wait_for_function("() => !document.querySelector('#fight-confirm-dialog').open")
  assert before!=await page.evaluate("localStorage.getItem('ga-v2-sandbox-ratings')")
  assert await page.evaluate("JSON.parse(localStorage.getItem('grande-amore-ratings')).sentinel")==123
  await page.evaluate('navigator.serviceWorker.ready')
  await page.wait_for_function('() => !!navigator.serviceWorker.controller')
  await ctx.set_offline(True)
  await page.reload();await page.locator('#welcome').wait_for(state='visible')
  await page.wait_for_function("() => document.querySelector('#connection-status').textContent === 'Offline'")
  for route,view in [('matches','matches'),('players','players'),('stats','stats'),('season-2026-2027','season')]:
   await page.evaluate('(route) => { location.hash = route; }', route)
   await page.locator('#'+view+'-view').wait_for(state='visible')
  await ctx.set_offline(False)
  assert not errors,errors
  assert not remote,remote
  assert not failed,failed
  print(json.dumps({'passed':True,'widths':widths,'consoleErrors':errors,'externalRequests':remote,'failedResponses':failed,'checks':['five club views, standings navigation and squad in More','player search and position filter','player modal','phone and desktop overflow','four confirmed MVP banners','compact two-team figures','no home photo or Memory Lane','disabled unconnected Google login','feedback persistence, export and safe text rendering','local Arcade votes preserve legacy storage','offline reload and navigation'],'screenshots':str(OUT)},indent=2))
  await browser.close()
asyncio.run(main())
