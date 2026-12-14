// Official competition scoring is independent of historical replay/price simulation.
import * as E from './engine.mjs';
export const scoringPosition = player => ['FWD','MID','DEF','GK'].find(position => player.positions.includes(position));
export function officialPlayerPoints(player, fixture) {
 const position=scoringPosition(player);
 const performance=E.playerPoints(player,position,fixture);
 const cleanSheets=performance.played&&position==='GK'?(fixture.cleanSheets?.[player.id]||0):0;
 const cleanSheetPoints=cleanSheets*(fixture.cleanSheetPoints||0);
 return {...performance,scoringPosition:position,cleanSheets,cleanSheetPoints,points:performance.points+cleanSheetPoints};
}
export function scoreOfficialLineup(lineup,players,fixture){
 const byId=new Map(players.map(p=>[p.id,p]));
 const rows=E.scoreLineup(lineup,players,fixture).rows.map(row=>{
  const performance=officialPlayerPoints(byId.get(row.player),fixture);
  return {...row,...performance,total:performance.points*(row.captain?E.RULES.captain:1)};
 });
 return {points:rows.reduce((sum,row)=>sum+row.total,0),rows};
}
export function applyOfficialFixture(state,players,fixture,capture){
 if(!capture||capture.date!==fixture.date||!capture.lineups)return {state,changed:false,status:'missing-capture'};
 const recorded=state.officialResults?.[fixture.date];
 const fingerprint=JSON.stringify(fixture);
 if(recorded?.revision===fixture.revision){
  if(recorded.fingerprint!==fingerprint)throw Error('Approved results changed without a new revision.');
  return {state,changed:false,status:'published'};
 }
 const next=structuredClone(state),entries=[];
 for(const coach of next.coaches){
  const lineup=capture.lineups[coach.id];
  // A coach joining after kickoff has no entry; never use their current draft.
  coach.history=coach.history.filter(h=>!(h.official&&h.round===fixture.id));
  if(!lineup)continue;
  const result=scoreOfficialLineup(lineup,players,fixture);
  coach.history.push({round:fixture.id,...result,lineup:structuredClone(lineup),official:true,provisional:fixture.provisional,fixtureRevision:fixture.revision});
  entries.push({coach:coach.id,points:result.points});
 }
 next.officialResults={...(next.officialResults||{}),[fixture.date]:{revision:fixture.revision,fingerprint,provisional:fixture.provisional,marketValues:fixture.marketValues||'frozen',entries}};
 next.revision=(next.revision||0)+1;
 return {state:next,changed:true,status:'published'};
}
