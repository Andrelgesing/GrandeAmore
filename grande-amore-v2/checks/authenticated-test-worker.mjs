// Local test-only identities. Never referenced by the production deploy config.
import {DurableObject} from 'cloudflare:workers';
import app from '../server/worker.mjs';
export {FantasyLeague} from '../server/league.mjs';
export {PreviewLogin} from '../server/login.mjs';
const users={['a'.repeat(64)]:{nickname:'Loay',player:'Loay',admin:1},['b'.repeat(64)]:{nickname:'Baraa',player:'Baraa',admin:0}};
export class TestAccounts extends DurableObject {
 run(token,action){return action==='logout'?{}:{user:users[token]||null,profiles:{}};}
 takeFlow(key){return key.startsWith('handoff-v2:'+'c'.repeat(64)+':')?'a'.repeat(64):null;}
}
export default {fetch(request,env){const headers=new Headers(request.headers),cookie=headers.get('Cookie')||'',run=cookie.match(/test_run=([a-f0-9-]+)/)?.[1]||'default';if(cookie.includes('test_coach=alice'))headers.set('Cookie',cookie+'; __Host-ga_v2_session='+'a'.repeat(64));else if(cookie.includes('test_coach=bob'))headers.set('Cookie',cookie+'; __Host-ga_v2_session='+'b'.repeat(64));if(headers.get('Origin')==='http://127.0.0.1:4174')headers.set('Origin','https://grande-amore-v2-preview.andrelgesing.workers.dev');const FANTASY={getByName:name=>env.FANTASY.getByName(name+':'+run)};return app.fetch(new Request(request,{headers}),{...env,FANTASY});}};
