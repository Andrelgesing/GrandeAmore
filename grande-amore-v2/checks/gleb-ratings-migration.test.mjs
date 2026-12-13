import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('exact live ratings module adds Gleb without altering other ratings, history or revision',async()=>{
 const data=new Map(),storage={get:async key=>structuredClone(data.get(key)),put:async(key,value)=>data.set(key,structuredClone(value)),list:async()=>new Map(),transaction:async fn=>fn(storage)};
 let ready;const ctx={storage,blockConcurrencyWhile:fn=>ready=fn()};
 const beforeCode=fs.readFileSync('ratings-service/before.mjs','utf8'),afterCode=fs.readFileSync('ratings-service/worker.mjs','utf8');
 assert.equal(afterCode.replace('seed.Gleb = { elo: 1000, legendary: false };\n',''),beforeCode);
 const beforeModule=await import('data:text/javascript;base64,'+Buffer.from(beforeCode).toString('base64'));
 const old=new beforeModule.Rankings(ctx,{ELO_K:'16'});await ready;
 const get=s=>s.fetch(new Request('https://internal/ratings')).then(r=>r.json());const before=await get(old);data.set('vote:preserved',{winner:'Loay',loser:'Hay'});const saved=structuredClone([...data]);
 const afterModule=await import('data:text/javascript;base64,'+Buffer.from(afterCode).toString('base64'));
 const upgraded=new afterModule.Rankings(ctx,{ELO_K:'16'});await ready;const after=await get(upgraded);
 for(const [name,value] of Object.entries(before.ratings))assert.deepEqual(after.ratings[name],value);
 assert.equal(after.revision,before.revision);assert.deepEqual(after.ratings.Gleb,{elo:1000,legendary:false,calibrationDuels:0});
 for(const [key,value] of saved)if(key!=='ratings')assert.deepEqual(data.get(key),value);
 assert.equal((await upgraded.fetch(new Request('https://internal/votes',{method:'POST',body:JSON.stringify({id:'synthetic-gleb-test-123456',winner:'Gleb',loser:'Loay'})}))).status,200);
});
