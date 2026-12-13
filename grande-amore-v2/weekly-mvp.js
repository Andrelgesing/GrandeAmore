(async () => {
 if(!PUBLIC_APP)return;
 const mount=document.querySelector('#weekly-mvp');if(!mount)return;
 let config;
 try{const response=await fetch('/mvp-api/config',{cache:'no-store'});if(!response.ok)return;config=await response.json();if(!config.showOnHome)return;
 const template=await fetch('templates/weekly-mvp.html');if(!template.ok)return;mount.innerHTML=await template.text();}catch{return;}
 const $=selector=>mount.querySelector(selector);
 const stage=$('.weekly-mvp-stage'),banner=$('.weekly-mvp-banner'),ballot=$('#weekly-mvp-ballot');
 const grid=$('.weekly-mvp-grid'),tabs=$('.weekly-mvp-tabs'),results=$('.weekly-mvp-results');
 const status=$('#weekly-mvp-status'),heading=$('#weekly-mvp-heading'),continueButton=$('#weekly-mvp-continue');
 const confirm=$('#weekly-mvp-confirm'),question=$('#weekly-mvp-question'),confirmAvatar=$('#weekly-mvp-confirm-avatar');
 let selected=null,vote=null,totals={},ready=false,busy=false,closed=Boolean(config.closed),viewingResults=false,activeTeam=0,version=0,error='';
 const key='ga-anonymous-mvp:'+config.poll;
 let voter='';
 for(const storage of ['localStorage','sessionStorage']){
  try{const saved=window[storage].getItem(key);voter=saved&&/^[a-zA-Z0-9-]{16,80}$/.test(saved)?saved:crypto.randomUUID();window[storage].setItem(key,voter);break;}catch{voter='';}
 }
 const dateLabel=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',timeZone:'Europe/Vienna'}).format(new Date(config.date+'T12:00:00Z'));
 for(const label of mount.querySelectorAll('[data-mvp-label]'))label.textContent=dateLabel+' · Matchday MVP';
 function profile(id){
  const base=players.find(player=>player.name===id),saved=window.grandeAmoreProfiles?.get(id)||{};
  const display=base?(window.localCardProfile?.(base)||base):{};
  return {name:saved.name||display.name||config.playerNames?.[id]||id,photo:saved.photo||display.photo||null};
 }
 function avatar(id){
  const p=profile(id),node=document.createElement('span');node.className='ballot-avatar';node.setAttribute('aria-hidden','true');
  const initial=Array.from(p.name.replace(/^@/,''))[0]?.toUpperCase()||'?';node.textContent=initial;
  if(p.photo){const image=document.createElement('img');image.src=p.photo;image.alt='';image.loading='lazy';image.addEventListener('error',()=>node.replaceChildren(document.createTextNode(initial)),{once:true});node.replaceChildren(image);}
  return node;
 }
 function apply(data){if(data.poll!==config.poll)throw Error('The ballot changed. Refresh the app.');totals=data.totals||{};vote=data.choice?.player||null;closed=Boolean(data.closed);ready=true;}
 function renderResults(){
  const sum=Object.values(totals).reduce((a,b)=>a+b,0);results.replaceChildren();
  const title=document.createElement('h3');title.textContent=vote?'Vote received.':'Current results';results.append(title);
  if(vote){const pick=document.createElement('p');pick.className='mvp-saved-choice';pick.append(avatar(vote),document.createTextNode('Your pick: '+profile(vote).name));results.append(pick);}
  const summary=document.createElement('p');summary.textContent=sum?sum+(sum===1?' vote cast':' votes cast'):'No votes yet. Be the first!';results.append(summary);
  for(const [id,count] of Object.entries(totals).sort((a,b)=>b[1]-a[1]||profile(a[0]).name.localeCompare(profile(b[0]).name))){
   const row=document.createElement('div');row.className='mvp-result';const body=document.createElement('div'),line=document.createElement('div');line.className='mvp-result-label';
   const name=document.createElement('strong');name.textContent=profile(id).name;const amount=document.createElement('span');amount.textContent=count+(count===1?' vote':' votes')+' · '+Math.round(count/sum*100)+'%';line.append(name,amount);
   const bar=document.createElement('div');bar.className='mvp-result-bar';const fill=document.createElement('i');fill.style.width=(sum?count/sum*100:0)+'%';bar.append(fill);body.append(line,bar);row.append(avatar(id),body);results.append(row);
  }
 }
 function render(){
  const focused=grid.contains(document.activeElement)?document.activeElement.dataset.player:null;
  const showResults=viewingResults||Boolean(vote)||closed;
  tabs.hidden=grid.hidden=showResults;results.hidden=!showResults;
  heading.textContent=showResults?(vote?'Thanks for backing your player.':'Matchday MVP results'):'Choose your MVP';
  $('#weekly-mvp-banner-status').textContent=closed?'Voting is closed':'Voting open · No account needed';
  $('#weekly-mvp-open').textContent=vote||closed?'View results':'Vote for MVP';
  $('#weekly-mvp-view-results').textContent=viewingResults&&!vote&&!closed?'Back to voting':'See results';
  $('#weekly-mvp-view-results').hidden=Boolean(vote)||closed;
  continueButton.hidden=showResults;continueButton.disabled=!selected||!ready||busy||!voter;
  continueButton.textContent=busy?'Saving vote…':selected?'Continue with '+profile(selected).name:'Select a player';
  status.textContent=error||(busy?'Saving your vote…':!voter?'Enable site storage to save your voting ID.':!ready?'Loading ballot…':vote?'Your vote is saved.':closed?'Voting is closed.':'One vote per browser. Choose your player.');
  tabs.replaceChildren();
  config.teams.forEach((team,index)=>{const tab=document.createElement('button');tab.type='button';tab.textContent=team.name;tab.id='mvp-tab-'+index;tab.setAttribute('role','tab');tab.setAttribute('aria-selected',String(index===activeTeam));tab.setAttribute('aria-controls','weekly-mvp-candidates');tab.tabIndex=index===activeTeam?0:-1;
   tab.addEventListener('click',()=>{activeTeam=index;render();$('#mvp-tab-'+index).focus();});tab.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();activeTeam=(index+(event.key==='ArrowRight'?1:-1)+config.teams.length)%config.teams.length;render();$('#mvp-tab-'+activeTeam).focus();});tabs.append(tab);});
  grid.setAttribute('aria-labelledby','mvp-tab-'+activeTeam);grid.replaceChildren();
  for(const id of config.teams[activeTeam].names){
   const button=document.createElement('button');button.type='button';button.className='weekly-mvp-candidate';button.dataset.player=id;button.setAttribute('aria-pressed',String(selected===id));button.disabled=!ready||busy||closed||Boolean(vote)||!voter;
   const name=document.createElement('span');name.textContent=profile(id).name;const check=document.createElement('span');check.className='mvp-choice-mark';check.textContent=selected===id?'✓':'';check.setAttribute('aria-hidden','true');button.append(avatar(id),name,check);button.addEventListener('click',()=>{selected=id;error='';render();});grid.append(button);
  }
  if(showResults)renderResults();
  if(focused&&!showResults)Array.from(grid.children).find(button=>button.dataset.player===focused&&!button.disabled)?.focus({preventScroll:true});
 }
 async function refresh(){
  if(busy)return;const request=++version;
  try{const response=await fetch('/mvp-api/poll'+(voter?'?voter='+encodeURIComponent(voter):''),{cache:'no-store'});if(!response.ok)throw Error();const data=await response.json();if(request!==version)return;apply(data);error='';}
  catch{if(request!==version)return;error='The ballot is unavailable. Please try again.';ready=false;}
  render();
 }
 function openBallot(resultsOnly=false){viewingResults=resultsOnly;banner.hidden=true;ballot.hidden=false;stage.classList.add('is-open');render();$('#weekly-mvp-back').focus();}
 $('#weekly-mvp-open').addEventListener('click',()=>openBallot(Boolean(vote)||closed));
 $('#weekly-mvp-banner-results').addEventListener('click',()=>openBallot(true));
 $('#weekly-mvp-back').addEventListener('click',()=>{banner.hidden=false;ballot.hidden=true;stage.classList.remove('is-open');$('#weekly-mvp-open').focus();});
 $('#weekly-mvp-view-results').addEventListener('click',()=>{viewingResults=!viewingResults;render();});
 continueButton.addEventListener('click',()=>{if(!selected||!ready||busy||vote)return;confirmAvatar.replaceChildren(avatar(selected));question.textContent='Vote for '+profile(selected).name+'?';confirm.returnValue='';confirm.showModal();});
 confirm.addEventListener('cancel',event=>{if(busy)event.preventDefault();});
 confirm.addEventListener('close',async()=>{
  if(confirm.returnValue!=='yes'||!selected||!ready||busy||vote||closed||!voter)return;
  const request=++version;busy=true;error='';render();
  try{
   const response=await fetch('/mvp-api/poll',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({poll:config.poll,voter,player:selected})});const data=await response.json();if(!response.ok)throw Error(data.error||'Your vote could not be saved.');if(request!==version)return;apply(data);
  }catch(e){if(request===version)error=e.message||'Your vote could not be saved. Retry your choice.';}
  finally{if(request===version){busy=false;render();}}
 });
 window.addEventListener('club-profiles-updated',render);
 render();await refresh();
 setInterval(()=>{if(!document.hidden)refresh();},15000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
})();
