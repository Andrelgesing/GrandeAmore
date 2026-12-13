import {env,runInDurableObject} from 'cloudflare:test';
import {test,expect} from 'vitest';
import {MVP_POLL,mvpRoute} from '../server/mvp.mjs';
import {MAIN_ORIGIN} from '../server/auth.mjs';

const stub=()=>env.MVP.getByName('test-'+crypto.randomUUID());
const vote=(voter,player='Enil')=>({poll:MVP_POLL.poll,voter,player});

test('anonymous poll opens immediately for all 28 current players and contains no timer',async()=>{
 const poll=stub(),state=await poll.pollState();
 expect(state.closed).toBe(false);expect(state.totals).toEqual({});expect(state.choice).toBeNull();
 expect(MVP_POLL.teams).toHaveLength(4);expect(MVP_POLL.teams.flatMap(team=>team.names)).toHaveLength(28);
 expect(MVP_POLL).not.toHaveProperty('opensAt');expect(MVP_POLL).not.toHaveProperty('closesAt');
 const result=await poll.castVote(vote(crypto.randomUUID()));expect(result.totals.Enil).toBe(1);
});

test('retries and concurrent second choices retain one original vote per browser',async()=>{
 const poll=stub(),voter=crypto.randomUUID();
 await poll.castVote(vote(voter));
 const responses=await Promise.all([poll.castVote(vote(voter)),poll.castVote(vote(voter,'Loay')),poll.castVote(vote(crypto.randomUUID(),'Loay'))]);
 expect(responses[1].choice.player).toBe('Enil');
 const state=await poll.pollState(voter);expect(state.totals).toEqual({Enil:1,Loay:1});expect(state.choice.player).toBe('Enil');
});

test('votes and frozen poll identities persist independently of Fantasy data',async()=>{
 const name='persist-'+crypto.randomUUID(),poll=env.MVP.getByName(name),voter=crypto.randomUUID();
 await poll.castVote(vote(voter,'Giorgios'));
 expect((await env.MVP.getByName(name).pollState(voter)).choice.player).toBe('Giorgios');
 await runInDurableObject(poll,(instance,ctx)=>{
  const config=JSON.parse(ctx.storage.sql.exec('SELECT data FROM poll_config WHERE id=1').one().data);
  expect(config.poll).toBe(MVP_POLL.poll);
  const tables=ctx.storage.sql.exec("SELECT name FROM sqlite_master WHERE type='table'").toArray().map(row=>row.name);
  expect(tables).toContain('mvp_votes');expect(tables).not.toContain('league_state');expect(tables).not.toContain('fixture_captures');
 });
});

test('invalid player, malformed voting ID and stale poll cannot add a vote',async()=>{
 const poll=stub();
 expect((await poll.castVote(vote('short'))).status).toBe(400);
 expect((await poll.castVote(vote(crypto.randomUUID(),'Not attending'))).status).toBe(400);
 expect((await poll.castVote({...vote(crypto.randomUUID()),poll:'old-poll'})).status).toBe(409);
 expect((await poll.pollState()).totals).toEqual({});
});

test('public API works without account authentication, rejects cross-origin writes and never caches votes',async()=>{
 const poll=stub();let accountCalls=0;
 const config={...env,APP_ORIGIN:MAIN_ORIGIN,MVP:{getByName:name=>{expect(name).toBe(MVP_POLL.poll);return poll;}},ACCOUNTS:{getByName:()=>{accountCalls++;throw Error('Authentication must not be required');}}};
 const url=new URL(MAIN_ORIGIN+'/mvp-api/poll');
 const first=await mvpRoute(new Request(url),config,url);expect(first.status).toBe(200);expect(first.headers.get('Cache-Control')).toBe('no-store');
 const body=JSON.stringify(vote(crypto.randomUUID()));
 const wrong=await mvpRoute(new Request(url,{method:'POST',headers:{Origin:'https://other.example','Content-Type':'application/json'},body}),config,url);expect(wrong.status).toBe(403);
 const correct=await mvpRoute(new Request(url,{method:'POST',headers:{Origin:MAIN_ORIGIN,'Content-Type':'application/json'},body}),config,url);expect(correct.status).toBe(200);expect((await correct.json()).totals.Enil).toBe(1);expect(accountCalls).toBe(0);
});

test('API bounds JSON requests and checks methods, unknown routes and voter query values',async()=>{
 const poll=stub(),config={...env,APP_ORIGIN:MAIN_ORIGIN,MVP:{getByName:()=>poll}};
 const route=(path,init)=>{const url=new URL(MAIN_ORIGIN+path);return mvpRoute(new Request(url,init),config,url);};
 expect((await route('/mvp-api/poll',{method:'DELETE'})).status).toBe(405);
 expect((await route('/mvp-api/config',{method:'POST'})).status).toBe(405);
 expect((await route('/mvp-api/missing')).status).toBe(404);
 expect((await route('/mvp-api/poll?voter=short')).status).toBe(400);
 for(const body of ['[]','bad JSON',JSON.stringify({padding:'a'.repeat(5000)})]){
  expect((await route('/mvp-api/poll',{method:'POST',headers:{Origin:MAIN_ORIGIN,'Content-Type':'application/json'},body})).status).toBe(400);
 }
 expect((await poll.pollState()).totals).toEqual({});
});
