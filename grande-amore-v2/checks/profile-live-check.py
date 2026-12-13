import asyncio,json
from playwright.async_api import async_playwright
BASE='https://grande-amore-v2-preview.andrelgesing.workers.dev'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch();page=await browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  # Browser-only fixtures: never send account mutations to production.
  async def api(route):
   path=route.request.url.split('/account-api/')[1]
   if path=='state':value={'connected':True,'googleReady':True,'user':{'nickname':'Test','name':'Loay','player':'Loay','admin':False}}
   elif path=='card':value={'player':'Loay','profiles':{},'claimed':['Loay']}
   else:raise AssertionError('Unexpected live mutation: '+path)
   await route.fulfill(json=value)
  await page.route('**/account-api/**',api)
  await page.goto(BASE+'/#home');await page.wait_for_function('()=>document.querySelector("#account-entry").textContent==="My profile"');await page.locator('#account-entry').click();await page.get_by_role('button',name='Edit card',exact=True).click();await page.get_by_label('Joke 1',exact=True).wait_for();assert await page.get_by_role('checkbox',name='CM',exact=True).is_checked();assert not errors,errors
  await page.screenshot(path='output/google-integration/profile-editor-live.png',full_page=True)
  await browser.close()
  req=await p.request.new_context();assert (await req.get(BASE+'/account-api/card')).status==401;assert (await req.post(BASE+'/account-api/edit',headers={'Origin':'https://invalid.example'},data={})).status==403;assert 'Gleb' in await (await req.get(BASE+'/players.js')).text();print(json.dumps({'passed':True,'checks':['published My profile button','published mobile card editor','anonymous profile blocked','cross-site edit blocked','Gleb included'],'errors':errors}));await req.dispose()
asyncio.run(main())
