import {DurableObject} from 'cloudflare:workers';
import {challenge} from './auth.mjs';
// One short-lived login attempt per object. The originating app keeps its secret
// in an HttpOnly cookie, allowing sign-in to finish even when iOS uses Safari.
export class PreviewLogin extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.sql=ctx.storage.sql;this.sql.exec('CREATE TABLE IF NOT EXISTS login_state(id INTEGER PRIMARY KEY CHECK(id=1), data TEXT NOT NULL)');}
 read(){const row=this.sql.exec('SELECT data FROM login_state WHERE id=1').toArray()[0];return row?JSON.parse(row.data):null;}
 write(data){this.sql.exec('INSERT INTO login_state(id,data) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data',JSON.stringify(data));}
 async begin(verifier,target){const proof=await challenge(verifier),expires=Date.now()+600000;this.write({proof,target,expires});await this.ctx.storage.setAlarm(expires);return {proof};}
 async complete(code){const data=this.read();if(!data||data.expires<=Date.now()||data.token)return false;const token=await this.env.ACCOUNTS.getByName('grande-amore-pilot').takeFlow('handoff-v2:'+code+':'+data.proof);if(!/^[a-f0-9]{64}$/.test(token||''))return false;this.write({...data,token});return true;}
 async poll(verifier){const proof=await challenge(verifier);return this.ctx.storage.transactionSync(()=>{const data=this.read();if(!data||data.proof!==proof||data.expires<=Date.now())return {expired:true};if(!data.token)return {pending:true};this.sql.exec('DELETE FROM login_state WHERE id=1');return {token:data.token,target:data.target};});}
 alarm(){this.sql.exec('DELETE FROM login_state');}
}
