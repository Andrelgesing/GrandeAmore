(() => {
 if(!PUBLIC_APP)return;
 let profiles={};
 window.localCardProfile=player=>{const p=profiles[player.name]||{};return {...player,...p,status:globalThis.GrandeAmoreLegendaryPolicy.isLegendary(player.name,player.elo)?'Legendary':null,name:p.name||player.name,primaryPosition:(p.position||player.position).split('/')[0],secondaryPosition:(p.position||player.position).split('/')[1]||''};};
 async function refresh(){try{const response=await fetch('/club-api/profiles',{cache:'no-store'});if(!response.ok)return;const state=await response.json();profiles=Object.fromEntries(Object.entries(state.profiles||{}).map(([id,p])=>[displayPlayerName(id),p]));for(const [id,p] of Object.entries(profiles)){if(!p.created||players.some(item=>item.name===id))continue;const elo=ratingState[id]?.elo??400+200*(p.initialRating||3);players.push({name:id,elo,rating:starsFromElo(elo),position:p.position||'',cardPositions:p.cardPositions||[],photo:p.photo||null,stats:p.stats||[],primaryPosition:(p.position||'').split('/')[0],secondaryPosition:'',calibrationDuels:0,rosterOrder:players.length,status:globalThis.GrandeAmoreLegendaryPolicy.isLegendary(id,elo)?'Legendary':null});}renderPlayerGrid();renderMvp();document.querySelector('#club-player-count').textContent=players.length;if(typeof refreshRatings==='function')refreshRatings();dispatchEvent(new Event('club-profiles-updated'));}catch{}}
 window.grandeAmoreProfiles={get:id=>profiles[displayPlayerName(id)]};
 refresh();addEventListener('account-state-changed',refresh);addEventListener('focus',refresh);
})();
