import {applyOfficialMarket} from '../fantasy/market.mjs';
import {OFFICIAL_FIXTURES} from '../fantasy/official-data.js';
import {applyOfficialFixture} from '../fantasy/official.mjs';
import {UPCOMING} from '../upcoming.js';
import {DurableObject} from 'cloudflare:workers';
import * as E from '../fantasy/engine.mjs';
import {PLAYERS,ROUNDS} from '../fantasy/data.js';
const check=(ok,message)=>{if(!ok)throw new Error(message);};
export class FantasyLeague extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.sql=ctx.storage.sql;this.sql.exec('CREATE TABLE IF NOT EXISTS league_state (id INTEGER PRIMARY KEY CHECK(id=1), data TEXT NOT NULL)');this.players=[...PLAYERS];this.fixture=UPCOMING;this.sql.exec('CREATE TABLE IF NOT EXISTS fixture_captures (fixture TEXT PRIMARY KEY, data TEXT NOT NULL)');this.sql.exec('CREATE TABLE IF NOT EXISTS requests (id TEXT PRIMARY KEY, player TEXT NOT NULL, created INTEGER NOT NULL)');this.sql.exec('CREATE TABLE IF NOT EXISTS official_result_audits (fixture TEXT NOT NULL, revision TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY(fixture,revision))');ctx.blockConcurrencyWhile(()=>this.syncFixture());}
 read(){const row=this.sql.exec('SELECT data FROM league_state WHERE id=1').toArray()[0];let state=row?JSON.parse(row.data):{...E.initialState(PLAYERS),revision:0};if((state.startingBudget??100000000)<E.RULES.budget){state=E.upgradeBudget(state);state.revision++;this.write(state);}if(state.lineupMode!=='automatic'){state=E.enableAutomaticLineups(state);state.revision++;this.write(state);}this.players=[...new Map([...PLAYERS,...(state.extraPlayers||[])].map(p=>[p.id,p])).values()];for(const p of this.players)if(!Object.hasOwn(state.prices,p.id))state.prices[p.id]=p.positions.includes('GK')?0:E.initialPrice(p.elo);return state;}
 write(state){this.sql.exec('INSERT INTO league_state(id,data) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data',JSON.stringify(state));}
 view(state,user){return {...state,automaticCapture:this.captureView(user),readyLineupCount:state.coaches.filter(c=>!E.lineupErrors(c,this.players).length).length,active:'player:'+user.player,shared:true,admin:user.admin,roundsMode:'historical-test',officialPublication:this.officialStatus(state),coaches:state.coaches.map(c=>c.playerId===user.player?c:{id:c.id,name:c.name,playerId:c.playerId,cash:0,squad:[],publicValue:c.cash+E.squadValue(state,c),history:c.history.map(h=>({round:h.round,points:h.points,official:Boolean(h.official),provisional:Boolean(h.provisional)})),locked:c.locked?{round:c.locked.round}:null}),priceHistory:state.priceHistory.map(h=>({round:h.round,changes:h.changes})),settlements:state.settlements.map(s=>({id:s.id,entries:s.entries}))};}
 officialStatus(state){const fixture=OFFICIAL_FIXTURES.find(f=>f.date===this.fixture.date);if(!fixture)return null;return {date:fixture.date,revision:fixture.revision,status:state.officialResults?.[fixture.date]?.revision===fixture.revision?'published':'missing-capture',provisional:fixture.provisional,marketValues:state.officialMarkets?.[fixture.date]?.policy||'frozen'};}
 publishOfficial(state){
  if(state.competition!=='live')return state;
  for(const fixture of OFFICIAL_FIXTURES){
   const row=this.sql.exec('SELECT data FROM fixture_captures WHERE fixture=?',fixture.date).toArray()[0];
   const capture=row?JSON.parse(row.data):null;
   const result=applyOfficialFixture(state,this.players,fixture,capture);
   const market=applyOfficialMarket(result.state,this.players,fixture);
   if(!result.changed&&!market.changed)continue;
   // Atomic, private recovery copy BEFORE modifying any official history.
   this.sql.exec('INSERT OR IGNORE INTO official_result_audits(fixture,revision,data) VALUES(?,?,?)',fixture.date,fixture.revision+':'+(result.changed?'scores':'')+(market.changed?'+market':''),JSON.stringify({fixture:fixture.date,revision:fixture.revision,beforeState:state,captureDate:capture?.date||null,capturedAt:capture?.capturedAt||null,approvedInput:fixture,at:Date.now()}));
   this.write(market.state);state=market.state;
  }
  return state;
 }
 deadline(){return this.fixture.kickoffAt?Date.parse(this.fixture.kickoffAt):NaN;}
 captureDue(state,now=Date.now()){
  const deadline=this.deadline();if(!Number.isFinite(deadline)||now<deadline)return;
  if(OFFICIAL_FIXTURES.some(f=>f.date===this.fixture.date&&now>=Date.parse(f.approvedAt)))return; // Never manufacture a kickoff lineup after results are approved.
  if(this.sql.exec('SELECT 1 FROM fixture_captures WHERE fixture=?',this.fixture.date).toArray().length)return;
  const lineups=Object.fromEntries(state.coaches.map(c=>[c.id,{player:c.playerId,formation:c.formation,squad:[...c.squad],prices:Object.fromEntries(c.squad.map(id=>[id,state.prices[id]])),slots:[...c.slots],goalkeeper:c.goalkeeper,captain:c.captain,errors:E.lineupErrors(c,this.players)}]));
  this.sql.exec('INSERT OR IGNORE INTO fixture_captures(fixture,data) VALUES(?,?)',this.fixture.date,JSON.stringify({date:this.fixture.date,kickoffAt:this.fixture.kickoffAt,capturedAt:now,lineups}));
 }
 captureView(user){const row=this.sql.exec('SELECT data FROM fixture_captures WHERE fixture=?',this.fixture.date).toArray()[0],record=row?JSON.parse(row.data):null;return {date:this.fixture.date,kickoffAt:this.fixture.kickoffAt||null,status:record?'captured':Number.isFinite(this.deadline())?(Date.now()>this.deadline()?'capture-missing':'scheduled'):'time-tbd',...(record?{capturedAt:record.capturedAt,lineup:record.lineups['player:'+user.player]||null}:{})};}
 async syncFixture(live=false){const stateForCount=this.read(),complete=stateForCount.coaches.filter(c=>!E.lineupErrors(c,this.players).length).length,teams={total:stateForCount.coaches.length,complete,incomplete:stateForCount.coaches.length-complete};const deadline=this.deadline();if(!Number.isFinite(deadline)){if(await this.ctx.storage.getAlarm()!==null)await this.ctx.storage.deleteAlarm();return {date:this.fixture.date,kickoffAt:null,status:'time-tbd',teams};}
  this.ctx.storage.transactionSync(()=>{let state=this.read();if(live&&state.competition!=='live'){state.competition='live';state.revision++;this.write(state);}this.captureDue(state);this.publishOfficial(state);});
  const completed=OFFICIAL_FIXTURES.some(f=>f.date===this.fixture.date&&Date.now()>=Date.parse(f.approvedAt));
  if(completed){if(await this.ctx.storage.getAlarm()!==null)await this.ctx.storage.deleteAlarm();}
  else if(!this.sql.exec('SELECT 1 FROM fixture_captures WHERE fixture=?',this.fixture.date).toArray().length&&await this.ctx.storage.getAlarm()!==deadline)await this.ctx.storage.setAlarm(deadline);
  const savedCapture=this.sql.exec('SELECT 1 FROM fixture_captures WHERE fixture=?',this.fixture.date).toArray().length;return {date:this.fixture.date,kickoffAt:this.fixture.kickoffAt,status:deadline>Date.now()?'scheduled':savedCapture?'captured':'capture-missing',teams,results:this.officialStatus(this.read())};
 }
 async alarm(){await this.syncFixture();}
 action(user,action,data={}){
  return this.ctx.storage.transactionSync(()=>{
   if(!user?.player)return {error:'A linked player card is required.',status:403};
   let state=this.read();
   if(!this.players.some(p=>p.id===user.player)&&user.card?.created&&/^pilot-player-[a-f0-9-]+$/.test(user.player)){const roles={GK:'GK',CB:'DEF',CM:'MID',ST:'FWD'};const player={id:user.player,name:String(user.name||user.player).slice(0,80),positions:[...new Set((Array.isArray(user.card.positions)?user.card.positions:[]).map(p=>roles[p]).filter(Boolean))],elo:400+200*(user.card.initialRating||3),photo:null};state.extraPlayers=[...(state.extraPlayers||[]),player];this.players.push(player);state.prices[player.id]=player.positions.includes('GK')?0:E.initialPrice(player.elo);state.revision++;this.write(state);}
   if(!this.players.some(p=>p.id===user.player))return {error:'Your linked player card is not in the Fantasy roster yet.',status:403};if(user.live&&state.competition!=='live'){state.competition='live';state.revision++;this.write(state);}this.captureDue(state);state=this.publishOfficial(state);const id='player:'+user.player;
   let coach=state.coaches.find(c=>c.id===id);
   if(!coach){state=E.addCoach(state,{id,playerId:user.player},this.players);coach=E.getCoach(state);state.revision++;}
   state.active=id;coach.name=String(user.name||this.players.find(p=>p.id===user.player).name).slice(0,80);
   if(action==='state'){this.write(state);return {state:this.view(state,user)};}
   if(!['buy','sell','buy-assign','formation','assign','keeper','captain','auto-lineup','quick-start','settle','import-draft'].includes(action))return {error:'Unknown Fantasy action.',status:400};
   if(typeof data.requestId!=='string'||!/^[a-f0-9-]{36}$/.test(data.requestId))return {error:'A request ID is required.',status:400};
   const previous=this.sql.exec('SELECT player FROM requests WHERE id=?',data.requestId).toArray()[0];
   if(previous)return previous.player===user.player?{state:this.view(state,user)}:{error:'Invalid request ID.',status:409};
   if(data.revision!==state.revision)return {error:'The league has changed. Refresh and try again.',status:409,state:this.view(state,user)};
   try{
    switch(action){
     case'buy':case'sell':state=E.transfer(state,this.players,data.player,action);break;
     case'buy-assign':state=E.buyAndAssign(state,this.players,data.slot,data.player);break;
     case'formation':state=E.changeFormation(state,data.formation);break;
     case'assign':state=E.assign(state,this.players,data.slot,data.player);break;
     case'keeper':state=E.selectGoalkeeper(state,this.players,data.player);break;
     case'captain':state=E.selectCaptain(state,data.player);break;
     case'auto-lineup':state=E.autoLineup(state,this.players);break;
     case'quick-start':state=E.quickStart(state,this.players);break;
     case'settle':check(state.competition!=='live','Historical replay is disabled for the main league.');check(user.admin,'Only a club administrator can replay a shared test matchday.');state=E.settleRound(state,this.players,ROUNDS,data.round);break;
     case'import-draft':{
      check(!coach.squad.length&&!coach.history.length&&!coach.transactions.length,'Import is available only before starting your shared test squad.');
      check(Array.isArray(data.squad)&&data.squad.length===6&&new Set(data.squad).size===6,'Choose six different outfield players.');
      state=E.changeFormation(state,data.formation);
      for(const player of data.squad)state=E.transfer(state,this.players,player,'buy');
      state=E.selectGoalkeeper(state,this.players,data.goalkeeper);
      check(Array.isArray(data.slots)&&data.slots.length===6,'A full lineup is required.');
      for(let slot=0;slot<6;slot++)state=E.assign(state,this.players,slot,data.slots[slot]);
      state=E.selectCaptain(state,data.captain);
      check(!E.lineupErrors(E.getCoach(state),this.players).length,'Your imported lineup is invalid.');
      break;
     }
    }
   }catch(error){return {error:error.message,status:400};}
   state.revision++;this.write(state);this.sql.exec('INSERT INTO requests(id,player,created) VALUES(?,?,?)',data.requestId,user.player,Date.now());this.sql.exec('DELETE FROM requests WHERE created < ?',Date.now()-7*86400000);
   return {state:this.view(state,user)};
  });
 }
}
