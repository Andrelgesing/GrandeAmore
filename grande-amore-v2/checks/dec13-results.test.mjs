import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {Rankings} from '../ratings-count/worker.mjs';
const read=name=>fs.readFileSync(name,'utf8');
const input=JSON.parse(read('assets/teams/2026-12-13/elo-input.json'));
const result=JSON.parse(read('assets/teams/2026-12-13/results.json'));
const env=JSON.parse(read('ratings-count/wrangler.jsonc')).vars;
function fixture(){const data=new Map();const storage={get:async k=>structuredClone(data.get(k)),put:async(k,v)=>data.set(k,structuredClone(v)),list:async()=>new Map(),transaction:async fn=>fn(storage)};let ready;return {data,async start(vars){const instance=new Rankings({storage,blockConcurrencyWhile:fn=>ready=fn()},vars);await ready;return instance}}}
test('approved awards apply once after Johny correction and retain previous audits, votes, counters and live changes',async()=>{
 const f=fixture();await f.start({...env,APPLY_JOHNY_775_20261213:'false',APPLY_TOURNAMENT_20261213:'false'});
 const live=f.data.get('ratings');for(const [name,elo] of Object.entries(input.ratings))if(live[name]||name.startsWith('pilot-player-'))live[name]={elo:elo+3,legendary:false,calibrationDuels:17};live.Johny.elo=929;f.data.set('ratings',live);
 f.data.set('vote:synthetic',{winner:'Loay',loser:'Johny'});f.data.set('mvp:preserved',{votes:9});f.data.set('elo-snapshot:2026-12-13',{ratings:structuredClone(live),immutable:true});
 const before=structuredClone(f.data);const instance=await f.start(env);const state=await (await instance.fetch(new Request('https://internal/ratings'))).json();
 assert.equal(state.ratings.Johny.elo,745);assert.equal(state.tournamentAdjustments.Johny,-30);
 for(const t of input.teams)for(const name of t.players){assert.equal(state.tournamentAdjustments[name],input.approvedTeamDeltas[t.team]);const base=name==='Johny'?775:live[name]?.elo??input.ratings[name];assert.equal(state.ratings[name].elo,base+input.approvedTeamDeltas[t.team]);if(live[name])assert.equal(state.ratings[name].calibrationDuels,17);}
 assert.equal(Object.keys(state.tournamentAdjustments).length,28);
 for(const [name,rating] of Object.entries(live))if(!Object.hasOwn(input.ratings,name))assert.deepEqual(state.ratings[name],rating);
 for(const [key,value] of before)if(!['ratings','revision'].includes(key))assert.deepEqual(f.data.get(key),value,key);
 const audit=f.data.get('tournament:2026-12-13:placement');assert.equal(audit.beforeRatings.Johny.elo,775);assert.equal(audit.afterRatings.Johny.elo,745);assert.equal(audit.input.revision,3360);assert.equal(audit.matchesPlayed,3);assert.equal(audit.seasonPoints.AlexG,7);assert.equal(audit.calculation.teams.find(t=>t.team===2).calculatedDelta,20);assert.equal(audit.calculation.teams.find(t=>t.team===2).delta,30);
 const saved=structuredClone(f.data);await f.start(env);assert.deepEqual(f.data,saved);
 const updated=f.data.get('ratings');updated.Johny.elo=752;f.data.set('ratings',updated);await f.start(env);assert.equal(f.data.get('ratings').Johny.elo,752);
 assert.equal((await instance.fetch(new Request('https://internal/tournament-placement?date=2026-12-13'))).status,200);
});
test('season adds exactly 3 MP and approved points for all 28 identities, without invented contributions',()=>{
 const ctx=vm.createContext({RATINGS_API:'',localStorage:{getItem:()=>null}});
 vm.runInContext(read('legendary-policy.js'),ctx);vm.runInContext(read('players.js').split('const grid =')[0],ctx);
 vm.runInContext(read('goals.js').split('const contributionLimits')[0],ctx);
 vm.runInContext(read('matches.js').split('function renderMatches')[0],ctx);
 vm.runInContext(read('season.js').split('function renderSeason')[0],ctx);
 const before=vm.runInContext('buildSeasonStandings(seasonFixtures.filter(f=>f.date!=="2026-12-13"),players)',ctx);const after=vm.runInContext('buildSeasonStandings(seasonFixtures,players)',ctx);const old=new Map(before.map(x=>[x.player.name,x]));
 assert.equal(vm.runInContext('seasonFixtures.filter(f=>f.date==="2026-12-13").length',ctx),1);
 for(const row of after){const previous=old.get(row.player.name);const delta=result.eloAdjustments[row.player.name];const attending=delta!==undefined;const team=vm.runInContext('december13Match.teams',ctx).findIndex(t=>t.includes(row.player.name))+1;assert.equal(row.mp-(previous?.mp||0),attending?3:0);assert.equal(row.points-(previous?.points||0),attending?result.standings.find(s=>s.team===team).points:0);assert.equal(row.goals,(previous?.goals||0)+(new Map(result.goals).get(row.player.name)||0));assert.equal(row.assists,(previous?.assists||0)+(new Map(result.assists).get(row.player.name)||0));}
 assert.equal(after.filter(x=>Object.hasOwn(result.eloAdjustments,x.player.name)).length,28);
});
