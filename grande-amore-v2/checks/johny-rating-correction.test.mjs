import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Rankings} from '../ratings-count/worker.mjs';
import {readFileSync} from 'node:fs';
const env={...JSON.parse(readFileSync('ratings-count/wrangler.jsonc','utf8')).vars,APPLY_TOURNAMENT_20261213:'false'};
function fixture(){const data=new Map();const storage={get:async k=>structuredClone(data.get(k)),put:async(k,v)=>data.set(k,structuredClone(v)),list:async({prefix='' }={})=>new Map([...data].filter(([k])=>k.startsWith(prefix))),transaction:async fn=>fn(storage)};let ready;const ctx={storage,blockConcurrencyWhile:fn=>{ready=fn()}};return {data,async start(vars){const instance=new Rankings(ctx,vars);await ready;return instance}}}
test('Johny correction changes only his Elo, records backup/audit and applies once',async()=>{
 const f=fixture();await f.start({...env,APPLY_JOHNY_775_20261213:'false'});
 const ratings=f.data.get('ratings');ratings.Johny={elo:929,legendary:false,calibrationDuels:12};ratings.Paolo={elo:775,legendary:false,calibrationDuels:15};f.data.set('ratings',ratings);
 f.data.set('vote:synthetic',{winner:'Paolo',loser:'Johny'});f.data.set('mvp:preserved',{votes:3});f.data.set('elo-snapshot:2026-12-13',{ratings:structuredClone(ratings),immutable:true});
 const before=structuredClone(f.data);const revision=f.data.get('revision');const instance=await f.start(env);
 const state=await (await instance.fetch(new Request('https://internal/ratings'))).json();assert.equal(state.ratings.Johny.elo,775);assert.deepEqual(state.ratings.Johny,{...ratings.Johny,elo:775});assert.equal(state.revision,revision+1);
 for(const [name,rating] of Object.entries(ratings))if(name!=='Johny')assert.deepEqual(state.ratings[name],rating);
 for(const [key,value] of before)if(!['ratings','revision'].includes(key))assert.deepEqual(f.data.get(key),value,key);
 const audit=f.data.get('elo-correction:2026-12-13:johny-775:v1');assert.deepEqual(audit.before,ratings.Johny);assert.equal(audit.after.elo,775);assert.equal(audit.beforeRevision,revision);
 // Later Duel changes must survive every future constructor/redeploy.
 const after=f.data.get('ratings');after.Johny.elo=782;f.data.set('ratings',after);const saved=structuredClone(f.data);await f.start(env);assert.deepEqual(f.data,saved);
});
test('correction flag is opt-in and leaves old vote/snapshot routes private',async()=>{
 const f=fixture();const instance=await f.start({...env,APPLY_JOHNY_775_20261213:'false'});assert.equal(f.data.has('elo-correction:2026-12-13:johny-775:v1'),false);
 const module=await import('../ratings-count/worker.mjs');const response=await module.default.fetch(new Request('https://public/internal/elo-snapshot'),{});assert.equal(response.status,404);
 assert.equal((await instance.fetch(new Request('https://internal/ratings'))).status,200);
});
