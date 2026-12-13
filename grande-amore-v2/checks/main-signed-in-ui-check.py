import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright
BASE='https://grande-amore-app.andrelgesing.workers.dev'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch();page=await browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  async def account(route):
   if route.request.url.endswith('/state'):await route.fulfill(json={'connected':True,'googleReady':True,'user':{'nickname':'Loay','name':'Loay','player':'Loay','admin':False}})
   else:await route.continue_()
  async def league(route):
   assert route.request.method=='GET','Never mutate real squads in UI checks';await route.fulfill(json={'state':json.loads(Path('/private/tmp/ga-main-browser-state.json').read_text())})
  await page.route('**/account-api/**',account);await page.route('**/fantasy-api/state',league)
  await page.goto(BASE+'/#fantasy/team');await page.locator('#f-formation').wait_for();assert await page.get_by_role('button',name='Lock lineup').count()==0;assert '15:00' in await page.locator('.f-lineup-status').inner_text();assert await page.locator('.f-pitch .f-captain-armband').count()==1
  assert '99' not in await page.locator('.f-metrics').inner_text()
  await page.goto(BASE+'/#fantasy/matchday');await page.locator('.f-upcoming').wait_for();assert await page.get_by_role('button',name='Replay matchday',exact=False).count()==0
  await page.goto(BASE+'/#fantasy/league');await page.locator('.f-league-list').wait_for();assert 'Past test points' in await page.locator('#fantasy-content').inner_text();assert not errors,errors
  await page.screenshot(path='output/main-launch/phone-fantasy.png',full_page=True);print(json.dumps({'passed':True,'checks':['main signed-in squad renders','captain armband','automatic kickoff status','no manual lock','no historical replay','test points separate from official points'],'errors':errors}));await browser.close()
asyncio.run(main())
