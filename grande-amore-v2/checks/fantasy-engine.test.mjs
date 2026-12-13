import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../fantasy/engine.mjs';
import {PLAYERS,ROUNDS} from '../fantasy/data.js';
const setup=()=>E.addCoach(E.initialState(PLAYERS),{id:'one',playerId:'Loay',name:'Ignored custom team name'},PLAYERS);
test('coach name derives from player card, with one coach per linked player',()=>{const s=setup();assert.equal(E.getCoach(s).name,'Loay');assert.throws(()=>E.addCoach(s,{id:'two',playerId:'Loay'},PLAYERS));});
test('all coaches pay full market price, including themselves; immediate round trip preserves cash',()=>{let s=setup();const initial=E.getCoach(s).cash,price=s.prices.Loay;s=E.transfer(s,PLAYERS,'Loay','buy');assert.equal(E.getCoach(s).cash,initial-price);s=E.transfer(s,PLAYERS,'Loay','sell');assert.equal(E.getCoach(s).cash,initial);});
test('125M remains the budget; reference prices rise to 16M and top squads exceed budget',()=>{assert.equal(E.RULES.budget,125_000_000);assert.equal(E.initialPrice(1000),16_000_000);const elite=PLAYERS.filter(p=>!p.positions.includes('GK')).map(p=>E.initialPrice(p.elo)).sort((a,b)=>b-a).slice(0,6).reduce((a,b)=>a+b,0);assert.ok(elite>150_000_000);});
test('quick start builds exactly six outfield players and one free keeper within budget',()=>{const s=E.quickStart(setup(),PLAYERS),c=E.getCoach(s);assert.equal(c.squad.length,6);assert.ok(c.goalkeeper);assert.equal(c.slots.length,6);assert.ok(c.cash>=0);assert.equal(E.lineupErrors(c,PLAYERS).length,0);assert.equal(c.bench,undefined);});
test('seven-player total prevents an additional outfield transfer',()=>{let s=E.quickStart(setup(),PLAYERS);const extra=PLAYERS.find(p=>!p.positions.includes('GK')&&!E.getCoach(s).squad.includes(p.id));assert.throws(()=>E.transfer(s,PLAYERS,extra.id,'buy'),/six outfield/);});
test('shared ownership allows the same player in different coach squads',()=>{let s=E.transfer(setup(),PLAYERS,'Jack','buy');s=E.addCoach(s,{id:'two',playerId:'Ali'},PLAYERS);s=E.transfer(s,PLAYERS,'Jack','buy');assert.ok(s.coaches.every(c=>c.squad.includes('Jack')));});
test('rejected duplicate and unaffordable transfers do not mutate saved state',()=>{let s=E.transfer(setup(),PLAYERS,'Loay','buy');const before=JSON.stringify(s);assert.throws(()=>E.transfer(s,PLAYERS,'Loay','buy'));assert.equal(JSON.stringify(s),before);const noCash=structuredClone(s);E.getCoach(noCash).cash=0;assert.throws(()=>E.transfer(noCash,PLAYERS,'Enil','buy'));assert.equal(E.getCoach(noCash).cash,0);});
test('lineup locking freezes market and formation; invalid and over-budget squads cannot lock',()=>{assert.throws(()=>E.lockLineup(setup(),PLAYERS,ROUNDS));let draft=E.quickStart(setup(),PLAYERS);E.getCoach(draft).cash=-1;assert.throws(()=>E.lockLineup(draft,PLAYERS,ROUNDS),/125M/);const s=E.lockLineup(E.quickStart(setup(),PLAYERS),PLAYERS,ROUNDS);assert.throws(()=>E.changeFormation(s,'2-2-2'));assert.throws(()=>E.transfer(s,PLAYERS,E.getCoach(s).squad[0],'sell'));});
test('absent starters score zero and are never replaced, even with legacy bench data',()=>{const ps=[['a','DEF'],['b','DEF'],['c','MID'],['d','MID'],['e','MID'],['f','FWD'],['g','MID'],['keeper','GK']].map(([id,pos])=>({id,positions:[pos]}));const lineup={formation:'2-3-1',slots:['a','b','c','d','e','f'],bench:['g'],captain:'c',goalkeeper:'keeper'};const r={participants:['b','d','e','f','g','keeper'],matchesPlayed:1,resultKnown:true,teamPoints:{g:3},goals:{g:1},assists:{},id:'test'};const result=E.scoreLineup(lineup,ps,r);assert.equal(result.rows[2].player,'c');assert.equal(result.rows[2].total,0);assert.ok(result.rows.every(row=>!row.captain));});
test('captain bonus includes the selected goalkeeper and supports fractional points',()=>{let s=E.quickStart(setup(),PLAYERS);const c=E.getCoach(s);s=E.selectCaptain(s,c.goalkeeper);s=E.lockLineup(s,PLAYERS,ROUNDS);const r={...ROUNDS[0],participants:[c.goalkeeper],matchesPlayed:1,resultKnown:true,teamPoints:{[c.goalkeeper]:1},goals:{},assists:{}};assert.equal(E.scoreLineup(E.getCoach(s).locked,PLAYERS,r).points,4.5);});
test('settlement is exactly once, accumulates standings, unlocks transfers and caps price changes',()=>{let s=E.lockLineup(E.quickStart(setup(),PLAYERS),PLAYERS,ROUNDS);s=E.settleRound(s,PLAYERS,ROUNDS,ROUNDS[0].id);assert.equal(s.round,1);assert.equal(E.getCoach(s).history.length,1);assert.equal(E.getCoach(s).locked,null);assert.throws(()=>E.settleRound(s,PLAYERS,ROUNDS,ROUNDS[0].id));assert.equal(E.standings(s)[0].points,E.getCoach(s).history[0].points);for(const c of Object.values(s.priceHistory[0].changes))assert.ok(Math.abs(c.delta)<=0.050000001);});
test('all historical rounds replay without changing club Elo',()=>{const before=JSON.stringify(PLAYERS);let s=E.quickStart(setup(),PLAYERS);for(const r of ROUNDS){s=E.lockLineup(s,PLAYERS,ROUNDS);s=E.settleRound(s,PLAYERS,ROUNDS,r.id);}assert.equal(s.settlements.length,8);assert.equal(JSON.stringify(PLAYERS),before);});
test('migration keeps players and history, removes substitutes, reprices fairly and requires squad review',()=>{let old=E.quickStart(setup(),PLAYERS);old.schema=1;for(const p of PLAYERS)old.prices[p.id]=p.positions.includes('GK')?0:Math.round(E.initialPrice(p.elo)/1.6/10000)*10000;const c=E.getCoach(old);c.name='Old team name';c.history=[{round:'2026-10-11',points:42}];c.bench=['Jack'];c.squad.push('Jack');c.locked={round:'2026-10-18'};const next=E.migrateState(old,PLAYERS);assert.equal(next.schema,2);assert.equal(E.getCoach(next).name,'Loay');assert.deepEqual(E.getCoach(next).squad,c.squad);assert.equal(E.getCoach(next).history[0].points,42);assert.equal(E.getCoach(next).bench,undefined);assert.equal(E.getCoach(next).locked,null);assert.equal(E.getCoach(next).cash+E.squadValue(next,E.getCoach(next)),E.RULES.budget);assert.ok(E.lineupErrors(E.getCoach(next),PLAYERS).length);assert.deepEqual(E.migrateState(next,PLAYERS),next);});

test('new roster cards gain a starting price without resetting saved budgets or existing prices',()=>{
 const old=E.initialState(PLAYERS.filter(p=>p.id!=='Gleb'));
 old.prices.Loay=12340000;
 const migrated=E.migrateState(old,PLAYERS);
 assert.equal(migrated.prices.Gleb,16000000);
 assert.equal(migrated.prices.Loay,12340000);
 assert.deepEqual(migrated.coaches,old.coaches);
});

test('direct position purchase charges once and assigns atomically; wrong position leaves original untouched',()=>{
 const original=setup(),before=structuredClone(original);
 const slot=E.FORMATIONS['2-3-1'].indexOf('MID');
 const next=E.buyAndAssign(original,PLAYERS,slot,'Gleb');
 assert.equal(E.getCoach(next).slots[slot],'Gleb');
 assert.equal(E.getCoach(next).cash,125000000-next.prices.Gleb);
 assert.deepEqual(original,before);
 assert.throws(()=>E.buyAndAssign(original,PLAYERS,0,'Gleb'));
 assert.deepEqual(original,before);
});
test('direct slot replacement sells the current starter and preserves seven-player cap',()=>{
 let state=E.quickStart(setup(),PLAYERS);state=E.autoLineup(state,PLAYERS);
 const c=E.getCoach(state),slot=2,old=c.slots[slot];
 const player=PLAYERS.find(p=>p.positions.includes('MID')&&!c.squad.includes(p.id)&&state.prices[p.id]<=c.cash+state.prices[old]);
 assert.ok(player);
 const next=E.buyAndAssign(state,PLAYERS,slot,player.id),after=E.getCoach(next);
 assert.equal(after.squad.length,6);assert.equal(after.slots[slot],player.id);assert.ok(!after.squad.includes(old));
 assert.equal(after.cash,c.cash+state.prices[old]-state.prices[player.id]);
});
test('budget upgrade gives every existing coach exactly 25M once and preserves players, locks and prices',()=>{
 let old=E.transfer(setup(),PLAYERS,'Gleb','buy');old=E.addCoach(old,{id:'two',playerId:'Ali'},PLAYERS);
 delete old.startingBudget;for(const c of old.coaches)c.cash-=25000000;
 old.coaches[0].locked={round:'test'};old.coaches[0].history=[{points:17}];
 const before=structuredClone(old),next=E.upgradeBudget(old);
 for(let i=0;i<2;i++){assert.equal(next.coaches[i].cash,before.coaches[i].cash+25000000);assert.deepEqual(next.coaches[i].squad,before.coaches[i].squad);assert.deepEqual(next.coaches[i].locked,before.coaches[i].locked);}
 assert.deepEqual(next.prices,before.prices);assert.deepEqual(next.coaches[0].history,before.coaches[0].history);
 assert.deepEqual(E.upgradeBudget(next),next);assert.deepEqual(old,before);
});

test('assist points follow the saved lineup position, with zero for absentees',()=>{const player={id:'test'};const round={participants:['test'],matchesPlayed:1,resultKnown:false,goals:{},assists:{test:2}};for(const [role,points] of Object.entries({GK:6,DEF:4,MID:3,FWD:2})){assert.equal(E.playerPoints(player,role,round).points,2+2*points);assert.equal(E.playerPoints(player,role,{...round,participants:[]}).points,0);}});
test('partial teams score filled slots without a captain and retain holdings while prices update',()=>{
 let s=E.buyAndAssign(setup(),PLAYERS,2,'Gleb');s=E.transfer(s,PLAYERS,'Jack','buy');
 const c=E.getCoach(s),cash=c.cash,before=s.prices.Gleb;
 const round={id:'partial',participants:['Gleb','Jack'],matchesPlayed:1,resultKnown:false,goals:{Gleb:1,Jack:2},assists:{Gleb:1}};
 const next=E.settleRound(s,PLAYERS,[round],'partial'),saved=E.getCoach(next);
 assert.equal(saved.history[0].points,10);assert.equal(saved.history[0].rows.length,1);assert.equal(saved.history[0].rows[0].captain,false);
 assert.deepEqual(saved.squad,['Gleb','Jack']);assert.equal(saved.cash,cash);assert.ok(next.prices.Gleb>before);assert.equal(E.squadValue(next,saved),next.prices.Gleb+next.prices.Jack);
 assert.throws(()=>E.settleRound(next,PLAYERS,[round],'partial'));assert.equal(c.history.length,0);
});
test('keeper-only and empty teams settle safely; duplicate and ineligible slots cannot score',()=>{
 const keeper=PLAYERS.find(p=>p.positions.includes('GK'));
 const round={id:'partial',participants:[keeper.id],matchesPlayed:1,resultKnown:false,goals:{},assists:{[keeper.id]:1}};
 const s=E.selectCaptain(E.selectGoalkeeper(setup(),PLAYERS,keeper.id),keeper.id);
 assert.equal(E.getCoach(E.settleRound(s,PLAYERS,[round],'partial')).history[0].points,12);
 assert.equal(E.getCoach(E.settleRound(setup(),PLAYERS,[round],'partial')).history[0].points,0);
 const gleb=PLAYERS.find(p=>p.id==='Gleb'),r={...round,participants:['Gleb'],assists:{Gleb:1}};
 const result=E.scoreLineup({formation:'2-3-1',slots:['Gleb',null,'Gleb','Gleb'],captain:'',goalkeeper:''},[gleb],r);
 assert.equal(result.points,5);assert.equal(result.rows.length,1);
});
