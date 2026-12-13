export const APP_ORIGIN='https://grande-amore-v2-preview.andrelgesing.workers.dev';
export const MAIN_ORIGIN='https://grande-amore-app.andrelgesing.workers.dev';
export const appOrigin=env=>env.APP_ORIGIN===MAIN_ORIGIN?MAIN_ORIGIN:APP_ORIGIN;
export const AUTH_ORIGIN='https://grande-amore-pilot.andrelgesing.workers.dev';
export function cookie(request,key){return request.headers.get('Cookie')?.split(';').map(s=>s.trim()).find(s=>s.startsWith(key+'='))?.slice(key.length+1)||'';}
export const setCookie=(key,value,age)=>`__Host-${key}=${value}; Max-Age=${age}; Path=/; Secure; HttpOnly; SameSite=Lax`;
export function json(value,status=200,cookies=[]){const headers=new Headers({'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"});for(const c of cookies)headers.append('Set-Cookie',c);return Response.json(value,{status,headers});}
export function redirect(location,cookies=[]){const headers=new Headers({'Location':location,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'});for(const c of cookies)headers.append('Set-Cookie',c);return new Response(null,{status:303,headers});}
export const randomToken=()=>crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','');
export async function challenge(verifier){const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));return btoa(String.fromCharCode(...hash)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');}
export const safeReturn=value=>/^#(?:home|players|matches|stats|season-2026-2027|fantasy(?:\/(?:home|team|market|matchday|league|rules))?)$/.test(value||'')?value:'#fantasy/home';
export const sessionToken=request=>{const token=cookie(request,'__Host-ga_v2_session');return /^[a-f0-9]{64}$/.test(token)?token:'';};
const canonical=id=>id==='@Fabien Vjaceslavs'?'Fabien':id==='Paolo (pac)'?'Paolo':id==='Alexander'?'Alexandre':id;
export async function identity(request,env){const token=sessionToken(request);if(!token)return null;const account=await env.ACCOUNTS.getByName('grande-amore-pilot').run(token,'state',{});if(!account.user)return null;const {user,profiles}=account;const player=canonical(user.player);const profile=profiles?.[user.player]||{};return {player,nickname:user.nickname,name:typeof profile.name==='string'?profile.name:player||user.nickname,admin:Boolean(user.admin),linked:Boolean(player),card:profile.created?{created:true,positions:profile.cardPositions||[],initialRating:profile.initialRating}:null,token};}
export async function authRoute(request,env,url){
 if(url.pathname==='/auth/prepare'){
  if(request.method!=='POST')return json({error:'Method not allowed.'},405);
  if(request.headers.get('Origin')!==appOrigin(env))return json({error:'Forbidden.'},403);
  const flow=randomToken(),verifier=randomToken(),target=safeReturn(url.searchParams.get('return'));
  const {proof}=await env.LOGIN.getByName(flow).begin(verifier,target);
  return json({authorize:AUTH_ORIGIN+'/account-api/preview-google?'+new URLSearchParams({proof,flow,...(appOrigin(env)===MAIN_ORIGIN?{app:'main'}:{})})},200,[setCookie('ga_v2_login',flow+'.'+verifier,600)]);
 }
 if(url.pathname==='/auth/poll'){
  if(request.method!=='GET')return json({error:'Method not allowed.'},405);
  const value=cookie(request,'__Host-ga_v2_login');if(!/^[a-f0-9]{64}\.[a-f0-9]{64}$/.test(value))return json({expired:true});
  const [flow,verifier]=value.split('.');const result=await env.LOGIN.getByName(flow).poll(verifier);
  if(result.token)return json({signedIn:true,target:safeReturn(result.target)},200,[setCookie('ga_v2_session',result.token,86400),setCookie('ga_v2_login','',0)]);
  return json(result,result.expired?410:200,result.expired?[setCookie('ga_v2_login','',0)]:[]);
 }
 if(url.pathname==='/auth/complete.js')return new Response("if(window.opener)window.opener.postMessage({type:'ga-auth-complete'},'"+appOrigin(env)+"');window.close();",{headers:{'Content-Type':'text/javascript','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
 if(url.pathname==='/auth/start'){
  if(request.method!=='GET')return json({error:'Method not allowed.'},405);
  const verifier=randomToken(),proof=await challenge(verifier);
  return redirect(AUTH_ORIGIN+'/account-api/preview-google?proof='+proof+(appOrigin(env)===MAIN_ORIGIN?'&app=main':''),[setCookie('ga_v2_login',verifier,600),setCookie('ga_v2_return',encodeURIComponent(safeReturn(url.searchParams.get('return'))),600)]);
 }
 if(url.pathname==='/auth/callback'){
  const flow=url.searchParams.get('flow'),codeValue=url.searchParams.get('code');
  if(flow){
   if(request.method!=='GET'||!/^[a-f0-9]{64}$/.test(flow)||!/^[a-f0-9]{64}$/.test(codeValue||''))return redirect('/?sign-in=failed#fantasy/home');
   const completed=await env.LOGIN.getByName(flow).complete(codeValue);
   const body=completed?'You’re signed in. Return to the Grande Amore app. You can close this window.':'This sign-in attempt expired. Return to the app and try again.';
   return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Grande Amore sign-in</title><link rel="stylesheet" href="/app.css"><main><h1>Grande Amore</h1><p>'+body+'</p><a href="/#fantasy/home">Open the app</a></main>'+(completed?'<script src="/auth/complete.js" defer></script>':''),{status:completed?200:400,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; frame-ancestors 'none'",'X-Frame-Options':'DENY'}});
  }
  const verifier=cookie(request,'__Host-ga_v2_login'),code=url.searchParams.get('code');
  let target='#fantasy/home';try{target=safeReturn(decodeURIComponent(cookie(request,'__Host-ga_v2_return')));}catch{}
  const clear=[setCookie('ga_v2_login','',0),setCookie('ga_v2_return','',0)];
  if(request.method!=='GET'||!/^[a-f0-9]{64}$/.test(code||'')||!/^[a-f0-9]{64}$/.test(verifier))return redirect('/?sign-in=failed'+target,clear);
  const token=await env.ACCOUNTS.getByName('grande-amore-pilot').takeFlow('handoff-v2:'+code+':'+await challenge(verifier));
  if(!/^[a-f0-9]{64}$/.test(token||''))return redirect('/?sign-in=expired'+target,clear);
  return redirect('/?sign-in=success'+target,[...clear,setCookie('ga_v2_session',token,86400)]);
 }
 if(url.pathname==='/account-api/state'){
  if(request.method!=='GET')return json({error:'Method not allowed.'},405);
  const user=await identity(request,env);
  return json({connected:true,googleReady:true,user:user?{nickname:user.nickname,name:user.name,player:user.player,admin:user.admin}:null});
 }
 if(url.pathname==='/account-api/logout'){
  if(request.method!=='POST')return json({error:'Method not allowed.'},405);
  if(request.headers.get('Origin')!==appOrigin(env))return json({error:'Forbidden.'},403);
  const token=sessionToken(request);if(token)await env.ACCOUNTS.getByName('grande-amore-pilot').run(token,'logout',{});
  return json({ok:true},200,[setCookie('ga_v2_session','',0),setCookie('ga_v2_login','',0)]);
 }
 return json({error:'Not found.'},404);
}
