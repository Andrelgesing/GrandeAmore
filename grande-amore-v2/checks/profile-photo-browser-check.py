import asyncio,base64,json
from pathlib import Path
from playwright.async_api import async_playwright
ID='pilot-player-dad61ee5-4951-4ca4-b7dd-faf4e557f6d5'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch();page=await browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));calls=0
  await page.add_init_script("window.grandeAmoreAccount={connected:false,ready:Promise.resolve(),currentUser:()=>({player:'Loay',nickname:'Loay'})};")
  await page.route('**/config.js*',lambda route:route.fulfill(body="const PUBLIC_APP=true;const RATINGS_API='';",content_type='text/javascript'))
  images=['data:image/png;base64,'+base64.b64encode(Path(f'icons/icon-{n}.png').read_bytes()).decode() for n in [192,512]]
  async def profile(route):
   nonlocal calls
   calls+=1;current=calls;await asyncio.sleep(.8 if current==1 else .1)
   await route.fulfill(json={'profiles':{ID:{'created':True,'name':'Almog Dash','position':'CB/CM/ST','cardPositions':['CB','CM','ST'],'photo':images[min(current-1,1)],'initialRating':3,'stats':[{'label':'Test','rating':3},{'label':'Test two','rating':3}]}}})
  await page.route('**/club-api/profiles',profile)
  await page.goto('http://127.0.0.1:4173/#matches');img=page.locator(f'.upcoming-player-list [data-player="{ID}"] img');await img.wait_for();await page.wait_for_function("id=>document.querySelector('[data-player=\"'+id+'\"] img')?.src.startsWith('data:image/')",arg=ID);assert await img.get_attribute('src')==images[0]
  await page.goto('http://127.0.0.1:4173/#fantasy/market');await page.locator(f'.f-market-player[data-player-id="{ID}"] button').click();modal=page.locator('#fantasy-dialog .f-avatar img');await modal.wait_for();assert await modal.get_attribute('src')==images[0]
  await page.evaluate("dispatchEvent(new Event('focus'))");await page.wait_for_function("src=>document.querySelector('#fantasy-dialog .f-avatar img')?.src===src",arg=images[1]);assert await img.get_attribute('src')==images[1];assert not errors,errors
  print(json.dumps({'passed':True,'checks':['Matches photo appears after delayed profile fetch','Fantasy market uses uploaded profile photo','open player card refreshes after profile update','Matches photo refreshes after profile update'],'errors':errors}));await browser.close()
asyncio.run(main())
