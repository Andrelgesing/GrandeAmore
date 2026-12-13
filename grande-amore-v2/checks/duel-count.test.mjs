import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('vote aggregate pages through only unique Duel keys without modifying storage',async()=>{
 const code=fs.readFileSync('ratings-count/worker.mjs','utf8'),beforeCode=fs.readFileSync('ratings-count/before.mjs','utf8'),route=fs.readFileSync('ratings-count/route.txt','utf8');assert.equal(code.replace(route,''),beforeCode);
 const module=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
 const data=new Map(),storage={get:async k=>structuredClone(data.get(k)),put:async(k,v)=>data.set(k,structuredClone(v)),transaction:async fn=>fn(storage),list:async({prefix,startAfter='',limit})=>new Map([...data].filter(([k])=>k.startsWith(prefix)&&k>startAfter).sort(([a],[b])=>a.localeCompare(b)).slice(0,limit))};let ready;const service=new module.Rankings({storage,blockConcurrencyWhile:fn=>ready=fn()},{ELO_K:'16'});await ready;
 for(let i=0;i<2005;i++)data.set('vote:'+String(i).padStart(6,'0'),{winner:'Loay',loser:'Hay'});
 data.set('mvp:poll:voter:123',{player:'Loay'});data.set('revision',2040);data.set('tournament:date:placement',{revision:2038});
 const before=structuredClone([...data]);const response=await service.fetch(new Request('https://internal/duel-stats'));const value=await response.json();assert.equal(value.votes,2005);assert.equal(value.revision,2040);assert.deepEqual([...data],before);assert.equal(response.headers.get('Cache-Control'),'no-store');
});
