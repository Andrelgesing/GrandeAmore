import asyncio,os,json
from playwright.async_api import async_playwright
BASE=os.environ.get('GA_V2_URL','http://127.0.0.1:4173')
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch()
  # This is an adapter-contract test, not a Google OAuth integration test.
  ctx=await b.new_context(viewport={'width':390,'height':844})
  await ctx.add_init_script("window.grandeAmoreAccount={currentUser:()=>({nickname:'Google Full Name',player:'Baraa'})}")
  page=await ctx.new_page();await page.goto(BASE+'/#fantasy/team')
  await page.locator('#f-formation').wait_for()
  saved=await page.evaluate("JSON.parse(localStorage.getItem('ga-fantasy-preview-v1'))")
  assert saved['coaches'][0]['name']=='Baraa'
  assert saved['coaches'][0]['playerId']=='Baraa'
  assert await page.locator('#f-coach-player').count()==0
  assert await page.locator('#f-team-name').count()==0
  await page.reload();await page.locator('#f-formation').wait_for()
  assert len((await page.evaluate("JSON.parse(localStorage.getItem('ga-fantasy-preview-v1'))"))['coaches'])==1
  # Older data is backed up and migrated, rather than losing owned players/history.
  ctx2=await b.new_context()
  old={'schema':1,'round':0,'active':'legacy','coaches':[{'id':'legacy','playerId':'Loay','name':'Old custom name','cash':100000000,'squad':['Jack'],'formation':'2-3-1','slots':[None]*6,'bench':['Jack'],'goalkeeper':'AlexG','captain':'','history':[],'locked':None,'transactions':[]}],'prices':{'Jack':10000000},'priceHistory':[],'settlements':[]}
  await ctx2.add_init_script("if(!localStorage.getItem('ga-fantasy-preview-v1'))localStorage.setItem('ga-fantasy-preview-v1',"+json.dumps(json.dumps(old))+")")
  page2=await ctx2.new_page();await page2.goto(BASE+'/#fantasy/team')
  await page2.locator('.f-rules-notice').wait_for()
  result=await page2.evaluate("JSON.parse(localStorage.getItem('ga-fantasy-preview-v1'))")
  assert result['schema']==2 and result['coaches'][0]['name']=='Loay'
  assert result['coaches'][0]['squad']==['Jack']
  assert result['prices']['Jack']==16000000
  assert await page2.evaluate("!!localStorage.getItem('ga-fantasy-preview-v1:before-seven-player-rules')")
  print(json.dumps({'passed':True,'checks':['automatic coach identity from connected account adapter','no custom team name','no duplicate coach on reload','old data backed up and migrated','owned players preserved'],'liveGoogleOAuth':'not connected'}))
  await b.close()
asyncio.run(main())
