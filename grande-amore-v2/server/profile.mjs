import {appOrigin,AUTH_ORIGIN,identity,json} from './auth.mjs';
export async function profileRoute(request,env,url){
 const action=url.pathname.slice('/account-api/'.length);
 if(action==='card'){
  if(request.method!=='GET')return json({error:'Method not allowed.'},405);
  const user=await identity(request,env);if(!user)return json({error:'Please sign in.'},401);
  const state=await env.ACCOUNTS.getByName('grande-amore-pilot').run(user.token,'state',{});
  return json({profile:state.profiles?.[state.user.player]||{},claimed:state.claimed||[],profiles:state.profiles||{},rename:state.rename||null,player:state.user.player});
 }
 if(!['claim','create-player','edit','rename'].includes(action))return null;
 if(request.method!=='POST')return json({error:'Method not allowed.'},405);
 if(request.headers.get('Origin')!==appOrigin(env))return json({error:'Forbidden.'},403);
 const user=await identity(request,env);if(!user)return json({error:'Please sign in.'},401);
 if(request.headers.get('Content-Type')?.split(';')[0]!=='application/json')return json({error:'Expected JSON.'},400);
 const reader=request.body?.getReader();if(!reader)return json({error:'Expected a request body.'},400);
 let size=0,body='';const decoder=new TextDecoder();
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>400000){await reader.cancel();return json({error:'Choose a smaller photo.'},413);}body+=decoder.decode(value,{stream:true});}body+=decoder.decode();const value=JSON.parse(body);if(!value||typeof value!=='object'||Array.isArray(value))throw Error();}catch{return json({error:'Invalid profile request.'},400);}finally{reader.releaseLock();}
 // Use the existing service so its ownership validation, enrollment and claim notifications remain intact.
 const response=await env.ACCOUNT_SERVICE.fetch(AUTH_ORIGIN+'/account-api/'+action,{method:'POST',headers:{'Content-Type':'application/json','Origin':AUTH_ORIGIN,'Cookie':'__Host-ga_session='+user.token},body});
 const value=await response.json();return json(value,response.status);
}
