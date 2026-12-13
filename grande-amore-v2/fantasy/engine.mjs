// Pure preview rules. No network calls, production writes, or mutable club ratings.
export const RULES = Object.freeze({budget:125_000_000,captain:1.5,priceStep:0.05,goal:{GK:8,DEF:6,MID:5,FWD:4},assist:{GK:6,DEF:4,MID:3,FWD:2}});
export const FORMATIONS = Object.freeze({'2-3-1':['DEF','DEF','MID','MID','MID','FWD'],'3-2-1':['DEF','DEF','DEF','MID','MID','FWD'],'2-2-2':['DEF','DEF','MID','MID','FWD','FWD']});
const copy = value => structuredClone(value);
const requireRule = (valid, message) => {if (!valid) throw new Error(message);};
export const initialPrice = elo => Math.round(16_000_000 * 2 ** ((elo-1000)/400) / 10000)*10000;
export const money = value => (value/1_000_000).toLocaleString('en-GB',{minimumFractionDigits:1,maximumFractionDigits:2})+'M';
export const initialState = players => ({schema:2,lineupMode:'automatic',startingBudget:RULES.budget,round:0,coaches:[],active:null,prices:Object.fromEntries(players.map(p=>[p.id,p.positions.includes('GK')?0:initialPrice(p.elo)])),priceHistory:[],settlements:[]});
export function addCoach(state, {id,playerId}, players) {
 const next=copy(state),player=players.find(p=>p.id===playerId);
 requireRule(player,'A linked player card is required.');
 requireRule(!next.coaches.some(c=>c.playerId===playerId),'This player already has a coach profile. Switch to it instead.');
 requireRule(!next.coaches.some(c=>c.id===id),'Coach already exists.');
 next.coaches.push({id,name:player.name,playerId,cash:RULES.budget,squad:[],formation:'2-3-1',slots:Array(6).fill(null),goalkeeper:'',captain:'',locked:null,history:[],transactions:[]});next.active=id;return next;
}
export function getCoach(state,id=state.active) {const c=state.coaches.find(c=>c.id===id);requireRule(c,'Create a coach first.');return c;}
export const priceFor = (state,coach,id) => Math.round(state.prices[id]);
function editable(coach) {requireRule(!coach.locked,'Your lineup is locked. Replay the matchday before making changes.');}
export function transfer(state,players,id,type) {
 requireRule(['buy','sell'].includes(type),'Invalid transfer.');
 const next=copy(state),coach=getCoach(next),player=players.find(p=>p.id===id);editable(coach);
 requireRule(player && !player.positions.includes('GK'),'Select goalkeepers for free on My Team.');
 const price=priceFor(next,coach,id);
 requireRule(Number.isSafeInteger(price) && price>0,'Price is unavailable.');
 if(type==='buy') {requireRule(!coach.squad.includes(id),'This player is already in your squad.');requireRule(coach.squad.length<6,'Your squad has six outfield players plus a goalkeeper. Sell one first.');requireRule(coach.cash>=price,'You need more euros for this transfer.');coach.squad.push(id);coach.cash-=price;}
 else {requireRule(coach.squad.includes(id),'This player is not in your squad.');coach.squad=coach.squad.filter(n=>n!==id);coach.cash+=price;coach.slots=coach.slots.map(n=>n===id?null:n);if(coach.captain===id)coach.captain='';}
 coach.transactions.push({round:next.round,type,player:id,price});return next;
}
export function changeFormation(state,formation) {requireRule(FORMATIONS[formation],'Choose a valid formation.');const next=copy(state),c=getCoach(next);editable(c);c.formation=formation;c.slots=Array(6).fill(null);c.captain='';return next;}
export function assign(state,players,slot,id) {
 const next=copy(state),c=getCoach(next);editable(c);requireRule(Number.isInteger(slot)&&slot>=0&&slot<6,'Invalid position.');
 if(id) {const p=players.find(p=>p.id===id);requireRule(c.squad.includes(id)&&p?.positions.includes(FORMATIONS[c.formation][slot]),'That player cannot fill this position.');c.slots=c.slots.map(n=>n===id?null:n);}
 c.slots[slot]=id||null;if(!c.slots.includes(c.captain)&&c.captain!==c.goalkeeper)c.captain='';return next;
}
export function selectGoalkeeper(state,players,id) {const next=copy(state),c=getCoach(next);editable(c);requireRule(players.some(p=>p.id===id&&p.positions.includes('GK')),'Choose an available goalkeeper.');if(c.captain===c.goalkeeper&&c.goalkeeper!==id)c.captain='';c.goalkeeper=id;return next;}
export function selectCaptain(state,id) {const next=copy(state),c=getCoach(next);editable(c);requireRule(c.slots.includes(id)||id===c.goalkeeper,'Choose a starter or your goalkeeper as captain.');c.captain=id;return next;}
export function lineupErrors(coach,players) {
 const errors=[],byId=new Map(players.map(p=>[p.id,p]));const roles=FORMATIONS[coach.formation];
 if(!roles)return ['Choose a valid formation.'];
 if(coach.squad.length!==6||new Set(coach.squad).size!==6)errors.push('Choose six outfield players and one free goalkeeper. No substitutes.');
 if(!byId.get(coach.goalkeeper)?.positions.includes('GK'))errors.push('Choose your free goalkeeper.');
 if(coach.slots.length!==6||coach.slots.some((id,i)=>!coach.squad.includes(id)||!byId.get(id)?.positions.includes(roles[i])))errors.push('Fill all six positions with eligible players.');
 if(new Set(coach.slots.filter(Boolean)).size!==6)errors.push('Every starter must be different.');
 if(coach.cash<0)errors.push('Sell players to bring your squad within the €125M budget.');
 if(!coach.captain||!(coach.slots.includes(coach.captain)||coach.goalkeeper===coach.captain))errors.push('Choose your captain.');
 return [...new Set(errors)];
}
export function lockLineup(state,players,rounds) {const next=copy(state),c=getCoach(next);editable(c);requireRule(rounds[next.round],'The historical replay is complete.');const errors=lineupErrors(c,players);requireRule(!errors.length,errors.join(' '));c.locked={round:rounds[next.round].id,formation:c.formation,slots:[...c.slots],captain:c.captain,goalkeeper:c.goalkeeper};return next;}
export function autoLineup(state,players) {
 const next=copy(state),c=getCoach(next);editable(c);const byId=new Map(players.map(p=>[p.id,p]));const roles=FORMATIONS[c.formation];
 function find(index,used) {if(index===roles.length)return [];for(const id of [...c.squad].sort((a,b)=>byId.get(b).elo-byId.get(a).elo)){if(used.has(id)||!byId.get(id).positions.includes(roles[index]))continue;const rest=find(index+1,new Set([...used,id]));if(rest)return [id,...rest];}return null;}
 const slots=find(0,new Set());requireRule(slots,'Your squad cannot fill this formation. Try another formation or transfer players.');c.slots=slots;c.captain=slots[0];return next;
}
export function quickStart(state,players) {
 let next=copy(state),c=getCoach(next);editable(c);requireRule(!c.squad.length,'Quick start is available for an empty squad.');
 const roles=[...FORMATIONS[c.formation]];
 for(let i=0;i<roles.length;i++) {c=getCoach(next);const remaining=roles.length-i;const ceiling=c.cash/remaining;const candidates=players.filter(p=>!p.positions.includes('GK')&&!c.squad.includes(p.id)&&(roles[i]==='ANY'||p.positions.includes(roles[i]))&&priceFor(next,c,p.id)<=ceiling).sort((a,b)=>b.elo-a.elo);requireRule(candidates.length,'Could not create an affordable squad. Choose players in Market.');next=transfer(next,players,candidates[0].id,'buy');}
 next=autoLineup(next,players);return selectGoalkeeper(next,players,players.find(p=>p.positions.includes('GK')).id);
}
export function playerPoints(player,position,round) {
 if(!round.participants.includes(player.id))return {points:0,played:false,goals:0,assists:0,participation:0,result:0};
 const goals=round.goals[player.id]||0,assists=round.assists[player.id]||0,participation=2*round.matchesPlayed,result=round.resultKnown?(round.teamPoints[player.id]||0):0;
 return {points:participation+result+goals*RULES.goal[position]+assists*RULES.assist[position],played:true,goals,assists,participation,result};
}
export function scoreLineup(lineup,players,round) {
 const byId=new Map(players.map(p=>[p.id,p])),roles=FORMATIONS[lineup.formation],rows=[],used=new Set();
 function add(id,position){const player=byId.get(id);if(!player||used.has(id)||!player.positions.includes(position))return;used.add(id);const performance=playerPoints(player,position,round),captain=id===lineup.captain&&performance.played;rows.push({player:id,position,...performance,captain,total:performance.points*(captain?RULES.captain:1)});}
 if(roles)for(let i=0;i<6;i++)add(lineup.slots?.[i],roles[i]);
 add(lineup.goalkeeper,'GK');
 return {points:rows.reduce((sum,row)=>sum+row.total,0),rows};
}
export function settleRound(state,players,rounds,roundId) {
 const next=copy(state),round=rounds[next.round];requireRule(round&&round.id===roundId,'This matchday has already been processed or is not next.');requireRule(!next.settlements.some(s=>s.id===roundId),'This matchday is already settled.');
 const locked=next.coaches;requireRule(locked.length,'Create a coach before replaying this matchday.');
 const entries=[];
 for(const c of locked){const lineup=c.locked||{round:roundId,formation:c.formation,slots:[...c.slots],captain:c.captain,goalkeeper:c.goalkeeper};const result=scoreLineup(lineup,players,round);c.history.push({round:roundId,...result,lineup:copy(lineup)});c.locked=null;entries.push({coach:c.id,points:result.points});}
 const changes={};
 for(const player of players){if(player.positions.includes('GK')||!round.participants.includes(player.id))continue;const points=playerPoints(player,player.positions[0],round).points,expected=4*round.matchesPlayed;const delta=Math.max(-RULES.priceStep,Math.min(RULES.priceStep,0.05*(points-expected)/expected));const before=next.prices[player.id],after=Math.max(10000,Math.ceil(before*(1-RULES.priceStep)/10000)*10000,Math.min(Math.floor(before*(1+RULES.priceStep)/10000)*10000,Math.round(before*(1+delta)/10000)*10000));changes[player.id]={before,after,delta:(after-before)/before};next.prices[player.id]=after;}
 next.priceHistory.push({round:roundId,changes});next.settlements.push({id:roundId,entries});next.round++;return next;
}
export const squadValue = (state,coach) => coach.squad.reduce((sum,id)=>sum+priceFor(state,coach,id),0);
export function standings(state) {let rank=0,previous=null;return state.coaches.map(c=>({id:c.id,name:c.name,playerId:c.playerId,points:c.history.reduce((sum,h)=>sum+h.points,0),last:c.history.at(-1)?.points||0,value:c.publicValue??(c.cash+squadValue(state,c)),played:c.history.length})).sort((a,b)=>b.points-a.points||a.name.localeCompare(b.name)).map((row,i)=>{if(row.points!==previous)rank=i+1;previous=row.points;return {...row,rank};});}

export function migrateState(saved, players) {
 requireRule(saved && [1,2].includes(saved.schema) && Array.isArray(saved.coaches) && saved.prices && Array.isArray(saved.settlements),'Unsupported saved Fantasy data.');
 const next=copy(saved),byId=new Map(players.map(p=>[p.id,p]));
 if(next.schema===1) {
  const reprice=value=>Math.round(value*1.6/10000)*10000;
  for(const p of players) next.prices[p.id]=p.positions.includes('GK')?0:reprice(next.prices[p.id]??initialPrice(p.elo)/1.6);
  for(const h of next.priceHistory) for(const change of Object.values(h.changes)) {change.before=reprice(change.before);change.after=reprice(change.after);change.delta=(change.after-change.before)/change.before;}
  for(const c of next.coaches) {delete c.bench;c.locked=null;c.cash=RULES.budget-c.squad.reduce((sum,id)=>sum+next.prices[id],0);}
  next.schema=2;next.startingBudget=RULES.budget;
  next.rulesNotice='Seven players total, no substitutes. Prices have increased to make the €125M budget tighter. Your players and past replay scores are kept; review your squad and sell any extra or over-budget players before locking it again.';
 }
 for(const p of players) if(!Object.hasOwn(next.prices,p.id))next.prices[p.id]=p.positions.includes('GK')?0:initialPrice(p.elo);
 for(const c of next.coaches) c.name=byId.get(c.playerId)?.name||c.playerId;
 return enableAutomaticLineups(upgradeBudget(next));
}

// Both changes are calculated before persistence so a rejected assignment cannot charge the coach.
export function buyAndAssign(state,players,slot,id){const c=getCoach(state);let next=state;if(c.squad.length>=6&&c.slots[slot])next=transfer(next,players,c.slots[slot],'sell');return assign(transfer(next,players,id,'buy'),players,slot,id);}

export function upgradeBudget(saved){const next=copy(saved),previous=next.startingBudget??100_000_000;if(previous<RULES.budget){for(const c of next.coaches)c.cash+=RULES.budget-previous;}next.startingBudget=RULES.budget;return next;}

export function enableAutomaticLineups(saved){const next=copy(saved);if(next.lineupMode!=='automatic'){for(const c of next.coaches)c.locked=null;next.lineupMode='automatic';}return next;}
