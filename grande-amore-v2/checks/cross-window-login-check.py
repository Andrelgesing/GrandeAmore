import asyncio,json,re
from playwright.async_api import async_playwright
BASE='http://127.0.0.1:4174'
ORIGIN='https://grande-amore-v2-preview.andrelgesing.workers.dev'
async def main():
 async with async_playwright() as p:
  owner=await p.request.new_context();other=await p.request.new_context()
  denied=await owner.post(BASE+'/auth/prepare',headers={'Origin':'https://attacker.invalid'});assert denied.status==403
  prepared=await owner.post(BASE+'/auth/prepare?return=%23fantasy%2Fteam',headers={'Origin':ORIGIN});assert prepared.status==200
  from urllib.parse import urlparse,parse_qs
  authorize=(await prepared.json())['authorize'];flow=parse_qs(urlparse(authorize).query)['flow'][0]
  cookie=re.search(r'__Host-ga_v2_login=([^;]+)',prepared.headers['set-cookie'])[1]
  wrong=await other.get(BASE+'/auth/poll',headers={'Cookie':'__Host-ga_v2_login='+flow+'.'+'0'*64});assert (await wrong.json())['expired'] is True
  callback=await other.get(BASE+'/auth/callback?flow='+flow+'&code='+'c'*64);assert callback.status==200
  assert 'Return to the Grande Amore app' in await callback.text()
  claimed=await owner.get(BASE+'/auth/poll',headers={'Cookie':'__Host-ga_v2_login='+cookie});value=await claimed.json();assert value['signedIn'] is True and 'token' not in value
  session=re.search(r'__Host-ga_v2_session=([^;]+)',claimed.headers['set-cookie'])[1]
  state=await owner.get(BASE+'/account-api/state',headers={'Cookie':'__Host-ga_v2_session='+session});assert (await state.json())['user']['player']=='Loay'
  duplicate=await owner.get(BASE+'/auth/poll',headers={'Cookie':'__Host-ga_v2_login='+cookie});assert (await duplicate.json())['expired'] is True
  print(json.dumps({'passed':True,'checks':['cross-site prepare blocked','login completes in a different browser context','only originating app can claim session','session token stays out of JSON','same linked player identity','single-use claim']}))
  await owner.dispose();await other.dispose()
asyncio.run(main())
