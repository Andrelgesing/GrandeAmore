import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright
BASE='https://grande-amore-app.andrelgesing.workers.dev'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch();page=await browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));await page.route('**/shared-ratings/votes',lambda r:r.abort())
  await page.goto(BASE+'/#matches',wait_until='domcontentloaded');await page.locator('#upcoming-match').wait_for();assert await page.locator('.upcoming-player-list > div').count()==28;assert 'Almog Dash' in await page.locator('#upcoming-match').inner_text();assert '15:00' in await page.locator('#upcoming-match').inner_text()
  await page.goto(BASE+'/#players',wait_until='domcontentloaded');await page.locator('#player-search').fill('Elsio');await page.locator('#player-grid > button:visible').click();position=await page.locator('#player-detail .position').inner_text();assert all(r in position for r in ['GK','CB','CM']);assert await page.evaluate("['Ronan','Abdi','Elsio','Constantin'].every(id=>!duelPlayers.some(p=>p.name===id))")
  positions=await page.evaluate("async()=>{const {PLAYERS}=await import('/fantasy/data.js');return PLAYERS.find(p=>p.id==='Elsio').positions}");assert positions==['GK'];assert not errors,errors;await browser.close()
  req=await p.request.new_context();fixture=await(await req.get(BASE+'/fantasy-api/fixture')).json();assert fixture['kickoffAt']=='2026-12-13T15:00:00+01:00' and fixture['status']=='scheduled';await req.dispose()
  result={'published':True,'checks':['28 attendees on main app','Almog existing card identity reused','Elsio match GK/CB/CM and Fantasy GK only','newcomers excluded from actual Duel pool','kickoff capture remains Sunday 15:00'],'browserErrors':errors};Path('output/main-launch/sunday-2026-12-13-verification.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result))
asyncio.run(main())
