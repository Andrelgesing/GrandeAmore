import {clubRoute} from './club.mjs';
import {mvpRoute} from './mvp.mjs';
export {MvpPoll} from './mvp.mjs';
import {profileRoute} from './profile.mjs';
import {appOrigin,authRoute,identity,json} from './auth.mjs';
export {FantasyLeague} from './league.mjs';
export {PreviewLogin} from './login.mjs';
async function readBody(request){if(request.headers.get('Content-Type')?.split(';')[0]!=='application/json')throw Error('Expected JSON.');const reader=request.body?.getReader();if(!reader)throw Error('Expected a request body.');let size=0,text='';const decoder=new TextDecoder();try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>16384){await reader.cancel();throw Error('Request is too large.');}text+=decoder.decode(value,{stream:true});}const value=JSON.parse(text+decoder.decode());if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Expected a JSON object.');return value;}finally{reader.releaseLock();}}
export default {async fetch(request,env){const url=new URL(request.url);try{
 const mvp=await mvpRoute(request,env,url);if(mvp)return mvp;
 const club=await clubRoute(request,env,url);if(club)return club;
 if(url.pathname.startsWith('/account-api/')){const profile=await profileRoute(request,env,url);if(profile)return profile;}
 if(url.pathname.startsWith('/auth/')||url.pathname.startsWith('/account-api/'))return await authRoute(request,env,url);
 if(url.pathname==='/fantasy-api/fixture'){if(request.method!=='GET')return json({error:'Method not allowed.'},405);return json(await env.FANTASY.getByName('ga-v2-shared-test-league-v1').syncFixture(env.PUBLIC_APP==='1'));}
 if(url.pathname.startsWith('/fantasy-api/')){
  const action=url.pathname.slice('/fantasy-api/'.length);
  if((action==='state'&&request.method!=='GET')||(action!=='state'&&request.method!=='POST'))return json({error:'Method not allowed.'},405);
  if(request.method==='POST'&&request.headers.get('Origin')!==appOrigin(env))return json({error:'Forbidden.'},403);
  const user=await identity(request,env);if(!user)return json({error:'Sign in with Google to use Fantasy.'},401);
  if(!user.linked)return json({error:'Link your Google account to a Grande Amore player card first.'},403);
  let body={};if(request.method==='POST'){try{body=await readBody(request);}catch(error){return json({error:error.message},400);}}
  const result=await env.FANTASY.getByName('ga-v2-shared-test-league-v1').action({player:user.player,name:user.name,admin:user.admin,live:env.PUBLIC_APP==='1',card:user.card},action,body);
  return json(result,result.status||200);
 }
 return env.ASSETS.fetch(request);
 }catch{console.error(JSON.stringify({event:'preview_request_failed',path:url.pathname}));return json({error:'The service is temporarily unavailable. Please try again.'},503);}}};
