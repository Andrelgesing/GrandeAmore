import asyncio,json,uuid
from pathlib import Path
from playwright.async_api import async_playwright
BASE='http://127.0.0.1:4174'
ADAPTER="""if(location.href.startsWith('http://127.0.0.1:4174')){window.grandeAmoreAccount={connected:true,currentUser:()=>window.__testUser,ready:fetch('/account-api/state').then(r=>r.json()).then(s=>window.__testUser=s.user),refresh:async()=>{const s=await fetch('/account-api/state').then(r=>r.json());window.__testUser=s.user;dispatchEvent(new CustomEvent('account-state-changed'));},signIn:()=>location.assign('/auth/start?return=%23fantasy%2Fteam')};}"""
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch();errors=[];run=str(uuid.uuid4())
  async def device(coach):
   ctx=await browser.new_context(viewport={'width':390,'height':844});await ctx.add_cookies([{'name':'test_coach','value':coach,'url':BASE},{'name':'test_run','value':run,'url':BASE}]);await ctx.add_init_script(ADAPTER);page=await ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));return ctx,page
  a,phone=await device('alice');await phone.goto(BASE+'/#fantasy/team');await phone.locator('#f-formation').wait_for();await phone.get_by_role('button',name='Build an affordable squad').click();await phone.wait_for_function('()=>document.querySelectorAll(".f-owned-list>button").length===7')
  assert await phone.evaluate("localStorage.getItem('ga-fantasy-preview-v1')") is None
  owned=await phone.locator('.f-owned-list button strong').first.evaluate('(n)=>n.childNodes[0].textContent.trim()')
  await phone.locator('.f-owned-list button').first.click();await phone.locator('[data-f-action="sell"]').click();await phone.wait_for_function('()=>document.querySelectorAll(".f-owned-list>button").length===6')
  await phone.locator('.fantasy-nav a[href="#fantasy/market"]').click();await phone.locator('#f-market-search').fill(owned);await phone.locator('.f-market-player:visible button').click();await phone.locator('[data-f-action="buy"]').click();await phone.locator('.fantasy-nav a[href="#fantasy/team"]').click();await phone.get_by_role('button',name='Arrange my starters').click();await phone.wait_for_timeout(200);assert await phone.get_by_role('button',name='Lock lineup').count()==0;assert not await phone.locator('#f-formation').is_disabled()
  a2,computer=await device('alice');await computer.goto(BASE+'/#fantasy/team');await computer.locator('#f-formation').wait_for();assert await computer.locator('.f-owned-list>button').count()==7;assert not await computer.locator('#f-formation').is_disabled()
  b,bob=await device('bob');await bob.goto(BASE+'/#fantasy/team');await bob.locator('#f-formation').wait_for();assert await bob.locator('.f-owned-list>button').count()==0;await bob.get_by_role('button',name='Build an affordable squad').click();await bob.wait_for_function('()=>document.querySelectorAll(".f-owned-list>button").length===7');assert await bob.get_by_role('button',name='Lock lineup').count()==0;assert not await bob.locator('#f-formation').is_disabled()
  await bob.locator('.fantasy-nav a[href="#fantasy/matchday"]').click();assert await bob.get_by_role('button',name='Replay matchday').is_disabled()
  response=await b.request.get(BASE+'/fantasy-api/state');view=(await response.json())['state'];alice=next(c for c in view['coaches'] if c['playerId']=='Loay');assert alice['squad']==[] and 'slots' not in alice
  await phone.reload();await phone.locator('#f-formation').wait_for();await phone.locator('.fantasy-nav a[href="#fantasy/matchday"]').click();phone.on('dialog',lambda d:d.accept());await phone.get_by_role('button',name='Replay matchday').click();await phone.wait_for_function('()=>!!document.querySelector(".f-score-list")')
  await bob.reload();await bob.locator('.f-score-list').wait_for();assert 'points' in await bob.locator('#fantasy-content').inner_text()
  # Signed-out users get Google sign-in, never the old arbitrary coach selector.
  anon=await browser.new_context();await anon.add_init_script(ADAPTER);page=await anon.new_page();await page.goto(BASE+'/#fantasy/team');await page.get_by_role('button',name='Continue with Google').wait_for();assert await page.locator('#f-coach-player').count()==0
  denied=await anon.request.get(BASE+'/fantasy-api/state');assert denied.status==401
  assert not errors,errors
  print(json.dumps({'passed':True,'checks':['authenticated online saves','same coach across phone and computer','isolated user drafts','server-side transfers and automatic lineups','admin-only replay','shared standings and scores','signed-out Google gate','no arbitrary production coach selector'],'browserErrors':errors}))
  await browser.close()
asyncio.run(main())
