import {DurableObject} from 'cloudflare:workers';
import {TEAM_ASSIGNMENTS} from '../team-assignments.js';
import {UPCOMING} from '../upcoming.js';
import {appOrigin,json} from './auth.mjs';

const validVoter = value => typeof value === 'string' && /^[a-zA-Z0-9-]{16,80}$/.test(value);
export const MVP_POLL = {
 poll: 'mvp-'+TEAM_ASSIGNMENTS.date,
 date: TEAM_ASSIGNMENTS.date,
 type: 'Tournament',
 closed: false,
 showOnHome: true,
 playerNames: UPCOMING.playerNames || {},
 teams: TEAM_ASSIGNMENTS.teams.map(team => ({name:team.name,names:team.players}))
};

// Dedicated storage: no access to accounts, Fantasy squads, ratings or past polls.
export class MvpPoll extends DurableObject {
 constructor(ctx,env){
  super(ctx,env);
  this.sql=ctx.storage.sql;
  this.sql.exec('CREATE TABLE IF NOT EXISTS poll_config (id INTEGER PRIMARY KEY CHECK(id=1), data TEXT NOT NULL)');
  this.sql.exec('CREATE TABLE IF NOT EXISTS mvp_votes (voter TEXT PRIMARY KEY, player TEXT NOT NULL, created INTEGER NOT NULL)');
  this.sql.exec('INSERT OR IGNORE INTO poll_config(id,data) VALUES(1,?)',JSON.stringify(MVP_POLL));
  this.config=JSON.parse(this.sql.exec('SELECT data FROM poll_config WHERE id=1').one().data);
 }
 pollState(voter=''){
  if(voter && !validVoter(voter))return {error:'Invalid voting ID.',status:400};
  const totals=Object.fromEntries(this.sql.exec('SELECT player,COUNT(*) AS total FROM mvp_votes GROUP BY player').toArray().map(row=>[row.player,row.total]));
  const choice=voter?this.sql.exec('SELECT player FROM mvp_votes WHERE voter=?',voter).toArray()[0]:null;
  return {poll:this.config.poll,closed:MVP_POLL.closed,totals,choice:choice?{player:choice.player}:null};
 }
 castVote({poll,voter,player}={}){
  if(poll!==this.config.poll)return {error:'This ballot has changed. Refresh the app.',status:409};
  if(MVP_POLL.closed)return {error:'Voting is closed.',status:403};
  if(!validVoter(voter)||!this.config.teams.some(team=>team.names.includes(player)))return {error:'Choose a player from this matchday.',status:400};
  return this.ctx.storage.transactionSync(()=>{
   // A retry or a second choice from the same browser keeps the original vote.
   this.sql.exec('INSERT OR IGNORE INTO mvp_votes(voter,player,created) VALUES(?,?,?)',voter,player,Date.now());
   return this.pollState(voter);
  });
 }
}

async function voteBody(request){
 if(request.headers.get('Content-Type')?.split(';')[0]!=='application/json')throw Error('Expected JSON.');
 const reader=request.body?.getReader();if(!reader)throw Error('Expected a request body.');
 const decoder=new TextDecoder();let size=0,text='';
 try{
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>4096){await reader.cancel();throw Error('Request is too large.');}text+=decoder.decode(value,{stream:true});}
  const body=JSON.parse(text+decoder.decode());if(!body||typeof body!=='object'||Array.isArray(body))throw Error('Invalid vote.');return body;
 }finally{reader.releaseLock();}
}

export async function mvpRoute(request,env,url){
 if(!url.pathname.startsWith('/mvp-api/'))return null;
 if(url.pathname==='/mvp-api/config')return request.method==='GET'?json(MVP_POLL):json({error:'Method not allowed.'},405);
 if(url.pathname!=='/mvp-api/poll')return json({error:'Not found.'},404);
 if(!['GET','POST'].includes(request.method))return json({error:'Method not allowed.'},405);
 const voter=url.searchParams.get('voter')||'';
 if(request.method==='GET'&&voter&&!validVoter(voter))return json({error:'Invalid voting ID.'},400);
 if(request.method==='POST'&&request.headers.get('Origin')!==appOrigin(env))return json({error:'Forbidden.'},403);
 let body;
 if(request.method==='POST'){try{body=await voteBody(request);}catch(error){return json({error:error.message},400);}}
 const poll=env.MVP.getByName(MVP_POLL.poll);
 const result=request.method==='GET'?await poll.pollState(voter):await poll.castVote(body);
 return json(result,result.status||200);
}
