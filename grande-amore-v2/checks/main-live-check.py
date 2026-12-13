import asyncio,json
from pathlib import Path
from urllib.parse import urlparse,parse_qs
from playwright.async_api import async_playwright
BASE='https://grande-amore-app.andrelgesing.workers.dev'
async def main():
 async with async_playwright() as p:
  req=await p.request.new_context()
  acct=await req.get(BASE+'/account-api/state');assert acct.status==200;assert (await acct.json())['user'] is None
  assert (await req.get(BASE+'/fantasy-api/state')).status==401
  fixture=await(await req.get(BASE+'/fantasy-api/fixture')).json();assert fixture['status']=='scheduled' and fixture['kickoffAt']=='2026-12-13T15:00:00+01:00'
  ratings=await(await req.get(BASE+'/shared-ratings/ratings')).json();assert len(ratings['ratings'])>=76
  profiles=await(await req.get(BASE+'/club-api/profiles')).json();assert list(profiles)==['profiles']
  assert (await req.post(BASE+'/shared-ratings/votes',headers={'Origin':'https://invalid.example'},data={})).status==403
  assert (await req.get(BASE+'/server/auth.mjs')).status==404
  prep=await req.post(BASE+'/auth/prepare',headers={'Origin':BASE});assert prep.status==200;auth=(await prep.json())['authorize'];assert parse_qs(urlparse(auth).query)['app']==['main'];redirect=await req.get(auth,max_redirects=0);assert redirect.status==303;assert urlparse(redirect.headers['location']).hostname=='accounts.google.com'
  manifest=await(await req.get(BASE+'/manifest.webmanifest')).json();assert manifest['display']=='standalone'
  browser=await p.chromium.launch();page=await browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  # Guard against accidental production votes during read-only launch verification.
  await page.route('**/shared-ratings/votes',lambda route:route.abort())
  await page.goto(BASE+'/#home');await page.wait_for_function('()=>typeof sharedReady!=="undefined"&&sharedReady&&typeof fightApi!=="undefined"&&fightApi==="/shared-ratings"')
  assert 'Test app' not in await page.locator('.preview-strip').inner_text();assert 'shared Elo' in await page.locator('.fight-header p').inner_text()
  await page.goto(BASE+'/#matches');await page.locator('#upcoming-match').wait_for();assert await page.locator('.upcoming-player-list > div').count()==28
  await page.goto(BASE+'/#fantasy/team');await page.get_by_role('button',name='Continue with Google').wait_for();assert await page.locator('#f-coach-player').count()==0
  assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors
  await page.screenshot(path='output/main-launch/phone-login.png',full_page=True);await browser.close();await req.dispose()
  result={'passed':True,'checks':['main hostname and standalone manifest','existing Google provider redirect with main return target','anonymous Fantasy blocked','live club ratings loaded','public profiles projected without ownership data','cross-site votes blocked','development sources private','Sunday 15:00 server capture scheduled','phone club and Fantasy navigation'],'browserErrors':errors,'realGoogleLogin':'User signs in personally on the new address','fixture':fixture}
  Path('output/main-launch/live-verification.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result))
asyncio.run(main())
