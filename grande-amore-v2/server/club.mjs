import {AUTH_ORIGIN,appOrigin,identity,json} from './auth.mjs';
async function forward(env,path,method='GET',body,token=''){
 const response=await env.ACCOUNT_SERVICE.fetch(AUTH_ORIGIN+path,{method,headers:{Origin:AUTH_ORIGIN,...(token?{Cookie:'__Host-ga_session='+token}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{})},...(body!==undefined?{body}: {})});
 return json(await response.json(),response.status);
}
async function bodyText(request){if(request.headers.get('Content-Type')?.split(';')[0]!=='application/json')throw Error('Expected JSON.');const reader=request.body?.getReader();if(!reader)throw Error('Expected JSON.');let size=0,text='';const decoder=new TextDecoder();try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>16384){await reader.cancel();throw Error('Request too large.');}text+=decoder.decode(value,{stream:true});}text+=decoder.decode();const data=JSON.parse(text);if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid request.');return text;}finally{reader.releaseLock();}}
export async function clubRoute(request,env,url){
 const path=url.pathname;
 if(!path.startsWith('/shared-ratings/')&&!path.startsWith('/club-api/')&&!['/account-api/mvp-config','/account-api/mvp'].includes(path))return null;
 if(env.PUBLIC_APP!=='1')return json({error:'Live club services are available in the main app.'},404);
 if(path==='/shared-ratings/ratings'&&request.method==='GET')return forward(env,path);
 if(path==='/club-api/profiles'&&request.method==='GET'){
  const state=await env.ACCOUNTS.getByName('grande-amore-pilot').run('','state',{});
  return json({profiles:state.profiles||{}});
 }
 if(path==='/account-api/mvp-config'&&request.method==='GET')return forward(env,path);
 if(path==='/account-api/mvp'&&request.method==='GET'){
  const user=await identity(request,env);if(!user)return json({error:'Sign in to vote.'},401);return forward(env,path,'GET',undefined,user.token);
 }
 if((path==='/shared-ratings/votes'||path==='/account-api/mvp')&&request.method==='POST'){
  if(request.headers.get('Origin')!==appOrigin(env))return json({error:'Forbidden.'},403);
  let user;if(path==='/account-api/mvp'){user=await identity(request,env);if(!user)return json({error:'Sign in to vote.'},401);}
  try{return await forward(env,path,'POST',await bodyText(request),user?.token);}catch(error){return json({error:error.message},400);}
 }
 return json({error:'Not found.'},404);
}
