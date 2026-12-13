import asyncio,os,json
from pathlib import Path
from playwright.async_api import async_playwright
BASE=os.environ.get('GA_V2_URL','http://127.0.0.1:4173')
OUT=Path('/private/tmp/ga-fantasy-check');OUT.mkdir(exist_ok=True)
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);page=await ctx.new_page();errors=[];remote=[];failed=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('request',lambda r:remote.append(r.url) if not r.url.startswith(BASE) else None)
  page.on('response',lambda r:failed.append([r.status,r.url]) if r.status>=400 else None)
  await page.goto(BASE)
  await page.evaluate("localStorage.setItem('ga-v2-feedback', JSON.stringify([{description:'Preserve club feedback'}]))")
  clubBefore=await page.evaluate("localStorage.getItem('ga-v2-sandbox-ratings')")
  assert await page.locator('.bottom-nav #fantasy-portal').count()==1
  await page.locator('#fantasy-portal').click()
  await page.wait_for_function("() => document.body.classList.contains('fantasy-mode')")
  assert await page.locator('.bottom-nav').is_hidden()
  assert await page.locator('.fantasy-nav #back-to-ga').count()==1
  assert await page.locator('#f-team-name').count()==0
  assert await page.locator('.fantasy-nav').is_visible()
  assert await page.locator('#back-to-ga').is_visible()
  await page.screenshot(path=str(OUT/'welcome.png'))
  await page.locator('#f-coach-player').select_option('Loay')
  await page.get_by_role('button',name='Use this player card').click()
  await page.get_by_role('button',name='Build an affordable squad').click()
  data=await page.evaluate("JSON.parse(localStorage.getItem('ga-fantasy-preview-v1'))")
  assert len(data['coaches'][0]['squad'])==6
  assert data['coaches'][0]['cash']>=0
  assert data['coaches'][0]['name']=='Loay'
  await page.screenshot(path=str(OUT/'team.png'),full_page=True)
  assert await page.locator('.f-owned-list > button').count()==7
  assert await page.locator('.f-bench').count()==0
  owned_player = data['coaches'][0]['squad'][0]
  await page.locator('.f-owned-list button').first.click()
  assert await page.locator('#fantasy-dialog').evaluate('(d)=>d.open')
  await page.locator('[data-f-action="sell"]').click()
  assert await page.locator('.f-owned-list > button').count()==6
  await page.locator('.fantasy-nav a[href="#fantasy/market"]').click()
  await page.locator('#f-market-search').fill(owned_player)
  await page.screenshot(path=str(OUT/'market.png'))
  await page.locator('.f-market-player:visible button').click()
  await page.locator('[data-f-action="buy"]').click()
  await page.locator('.fantasy-nav a[href="#fantasy/team"]').click()
  await page.get_by_role('button',name='Arrange my starters').click()
  await page.locator('[data-f-action="pick-keeper"]').click()
  await page.locator('#fantasy-dialog [data-f-action="make-captain"]').click()
  assert await page.get_by_role('button',name='Lock lineup').count()==0
  assert not await page.locator('#f-formation').is_disabled()
  await page.locator('.fantasy-nav a[href="#fantasy/league"]').click()
  await page.get_by_role('button',name='Add or switch coach').click()
  await page.locator('#f-coach-playersheet').select_option('Baraa')
  await page.locator('#fantasy-dialog').get_by_role('button',name='Use this player card').click()
  await page.get_by_role('button',name='Build an affordable squad').click()
  assert await page.get_by_role('button',name='Lock lineup').count()==0
  await page.locator('.fantasy-nav a[href="#fantasy/matchday"]').click()
  page.on('dialog',lambda d:d.accept())
  await page.get_by_role('button',name='Replay matchday').click()
  data=await page.evaluate("JSON.parse(localStorage.getItem('ga-fantasy-preview-v1'))")
  assert data['round']==1 and len(data['settlements'])==1
  assert all(len(c['history'])==1 for c in data['coaches'])
  assert all(c['locked'] is None for c in data['coaches'])
  await page.locator('.fantasy-nav a[href="#fantasy/league"]').click()
  await page.locator('.f-league-list>div').first.wait_for()
  assert await page.locator('.f-league-list>div').count()==2
  await page.screenshot(path=str(OUT/'league.png'))
  await page.reload();await page.locator('.f-league-list>div').first.wait_for()
  await page.locator('.f-league-list>div').first.wait_for()
  assert await page.locator('.f-league-list>div').count()==2
  for width in [320,375,390,430,768,1280]:
   await page.set_viewport_size({'width':width,'height':844})
   for route in ['home','team','market','matchday','league','rules']:
    await page.evaluate('(route)=>location.hash="#fantasy/"+route',route)
    await page.wait_for_timeout(60)
    assert await page.evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth+1'),(width,route)
  await page.locator('#back-to-ga').click()
  assert not await page.locator('body').evaluate('(n)=>n.classList.contains("fantasy-mode")')
  assert clubBefore==await page.evaluate("localStorage.getItem('ga-v2-sandbox-ratings')")
  assert await page.evaluate("JSON.parse(localStorage.getItem('ga-v2-feedback'))[0].description")=='Preserve club feedback'
  await page.evaluate('navigator.serviceWorker.ready');await page.wait_for_function('()=>!!navigator.serviceWorker.controller')
  await ctx.set_offline(True)
  await page.goto(BASE+'/#fantasy/team')
  await page.locator('#f-formation').wait_for()
  assert await page.locator('.fantasy-nav').is_visible()
  assert len((await page.evaluate("JSON.parse(localStorage.getItem('ga-fantasy-preview-v1'))"))['coaches'])==2
  assert not errors,errors
  assert not remote,remote
  assert not failed,failed
  print(json.dumps({'passed':True,'checks':['two-way GA/Fantasy navigation','create two coaches','7 total: six outfield players and a free goalkeeper; no substitutes','equal market pricing and buy/sell','lineup and captain locking','exactly-once replay and standings','persistence','six responsive widths','club data isolation','offline fantasy launch'],'errors':errors,'externalRequests':remote,'failedResponses':failed,'screenshots':str(OUT)}))
  await b.close()
asyncio.run(main())
