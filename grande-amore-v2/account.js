(() => {
 const local=['127.0.0.1','localhost'].includes(location.hostname);
 if(local && window.grandeAmoreAccount)return;
 let user=null,error='';
 const entry=document.querySelector('#account-entry'),dialog=document.querySelector('#account-dialog');
 async function api(action,data){const response=await fetch('/account-api/'+action,{method:data===undefined?'GET':'POST',credentials:'same-origin',cache:'no-store',headers:data===undefined?{}:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data)});const value=await response.json();if(!response.ok)throw Error(value.error||'Account service unavailable.');return value;}
 function element(tag,text=''){const node=document.createElement(tag);node.textContent=text;return node;}
 let loginTimer,loginStarted=0;
 async function pollLogin(){try{const response=await fetch('/auth/poll',{credentials:'same-origin',cache:'no-store'});const result=await response.json();if(result.signedIn){clearInterval(loginTimer);loginTimer=null;await refresh();if(dialog.open)dialog.close();if(!user?.player)window.grandeAmoreProfile?.open();return;}if(result.expired||Date.now()-loginStarted>600000){clearInterval(loginTimer);loginTimer=null;}}catch{}}
 async function signIn(){
  const popup=window.open('about:blank','ga-google-login','popup,width=480,height=720');
  try{const response=await fetch('/auth/prepare?'+new URLSearchParams({return:location.hash||'#fantasy/home'}),{method:'POST',credentials:'same-origin'});const result=await response.json();if(!response.ok)throw Error(result.error||'Sign-in is unavailable.');loginStarted=Date.now();clearInterval(loginTimer);loginTimer=setInterval(pollLogin,1500);if(popup)popup.location.assign(result.authorize);else location.assign(result.authorize);}catch(err){if(popup)popup.close();error=err.message;open();}
 }
 addEventListener('focus',()=>{if(loginTimer)pollLogin();});
 addEventListener('message',event=>{if(event.origin===location.origin&&event.data?.type==='ga-auth-complete')pollLogin();});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&loginTimer)pollLogin();});
 async function refresh(){if(local)return;try{const state=await api('state');user=state.user;error='';}catch{user=null;error='Account services are unavailable. Please try again.';}entry.textContent=user?'My profile':'Sign in';entry.hidden=false;window.dispatchEvent(new CustomEvent('account-state-changed',{detail:{user}}));return user;}
 function open(){if(user&&window.grandeAmoreProfile)return window.grandeAmoreProfile.open();document.querySelectorAll('dialog[open]').forEach(d=>{if(d!==dialog)d.close();});dialog.replaceChildren();const heading=element('div');heading.className='sheet-heading';const title=element('h2',user?'Your Grande Amore account':'One club. One account.');title.id='account-title';const close=element('button','Close');close.className='close-sheet';close.addEventListener('click',()=>dialog.close());heading.append(title,close);dialog.append(heading);
  if(user){dialog.append(element('p',user.name||user.nickname));const info=element('p',user.player?'Linked player: '+user.player:'Your Google account has no linked player card yet.');info.className='small-note';dialog.append(info);
   if(!user.player){const link=element('a','Link your player card on the current website ↗');link.href='https://grande-amore-pilot.andrelgesing.workers.dev/?open-account=1';link.target='_blank';link.rel='noopener';link.className='button';dialog.append(link);}
   const out=element('button','Sign out of this app');out.className='button';out.addEventListener('click',async()=>{out.disabled=true;try{await api('logout',{});await refresh();open();}catch(err){status.textContent=err.message;out.disabled=false;}});dialog.append(out);
  }else{dialog.append(element('p','Use the same Google account as the current Grande Amore website. Your linked player card identifies you as a Fantasy coach.'));const button=element('button','Continue with Google');button.className='button';button.disabled=local;button.addEventListener('click',signIn);dialog.append(button);if(local){const note=element('p','Sign-in is available on the online app.');note.className='small-note';dialog.append(note);}}
  const status=element('p',error);status.setAttribute('role','status');dialog.append(status);if(!dialog.open)dialog.showModal();
 }
 entry.addEventListener('click',open);
 const ready=local?Promise.resolve():refresh();
 if(!local)ready.then(pollLogin);
 window.grandeAmoreAccount={connected:!local,ready,currentUser:()=>user,api,refresh,signIn,open,requireSignIn:async()=>{await ready;if(user)return true;open();return false;}};
 const params=new URLSearchParams(location.search);if(params.has('sign-in')){const result=params.get('sign-in');if(result!=='success')error='Sign-in did not complete. Please try again.';history.replaceState(null,'',location.pathname+location.hash);ready.then(()=>{if(result!=='success')open();});}
})();
