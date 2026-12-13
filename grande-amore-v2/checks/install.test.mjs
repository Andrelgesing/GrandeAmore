import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../app.js',import.meta.url),'utf8');
const block=source.slice(source.indexOf('  let installPrompt;'),source.indexOf('  let reloading = false;'));
function setup(ua,standalone=false,stored=false){
 const nodes=new Map(),events={};let saved=stored;
 const $=id=>{if(!nodes.has(id))nodes.set(id,{value:'',hidden:false,textContent:'',disabled:false,handlers:{},addEventListener(n,fn){this.handlers[n]=fn},replaceChildren(...li){this.steps=li.map(x=>x.textContent).join(' ')},close(){this.closed=true}});return nodes.get(id)};
 const context={$,navigator:{userAgent:ua,onLine:true,standalone},matchMedia:()=>({matches:false,addEventListener(){}}),localStorage:{getItem:()=>saved?'1':null,setItem:()=>saved=true},addEventListener:(n,fn)=>events[n]=fn,showDialog:()=>{},document:{createElement:()=>({textContent:''})}};
 vm.runInNewContext(block,context);return {$,events,context,saved:()=>saved};
}
for(const [name,ua,expected] of [['iPhone Safari','iPhone Version/18 Safari','Safari'],['iPhone Chrome','iPhone CriOS/130','Share'],['Samsung','Android SamsungBrowser','Samsung Internet'],['Android Chrome','Android Chrome','Android'],['Instagram','iPhone Instagram','another app'],['Firefox','Android Firefox','Android'],['desktop','Chrome','computer']])test(name+' install instructions',()=>{const {$}=setup(ua);assert.match($('#install-context').textContent+' '+$('#install-steps').steps,new RegExp(expected));assert.ok($('#install-steps').steps);assert.equal($('#install-banner').hidden,name==='desktop');});
test('dismissal persists while More entry remains available',()=>{const a=setup('Android Chrome');a.$('#install-banner-dismiss').handlers.click();assert.equal(a.saved(),true);assert.equal(a.$('#install-banner').hidden,true);assert.equal(a.$('#install-entry').hidden,false);assert.equal(setup('Android Chrome',false,true).$('#install-banner').hidden,true)});
test('installed app hides install entry and banner',()=>{const a=setup('iPhone Safari',true);assert.equal(a.$('#install-entry').hidden,true);assert.equal(a.$('#install-banner').hidden,true)});
test('native prompt requires click, handles acceptance and installation',async()=>{const a=setup('Android Chrome');let called=0; a.events.beforeinstallprompt({preventDefault(){},prompt:async()=>called++,userChoice:Promise.resolve({outcome:'accepted'})});assert.equal(called,0);assert.equal(a.$('#install-native').hidden,false);await a.$('#install-native').handlers.click();assert.equal(called,1);a.events.appinstalled();assert.equal(a.$('#install-banner').hidden,true);assert.equal(a.$('#install-entry').hidden,true)});
test('offline disables native install until reconnect',()=>{const a=setup('Android Chrome');a.events.beforeinstallprompt({preventDefault(){}});a.context.navigator.onLine=false;a.events.offline();assert.equal(a.$('#install-native').hidden,true);assert.match(a.$('#install-context').textContent,/offline/);a.context.navigator.onLine=true;a.events.online();assert.equal(a.$('#install-native').hidden,false)});

test('iPhone Chrome includes View More and Home Screen; guide can be changed',()=>{const a=setup('iPhone CriOS/130');assert.match(a.$('#install-steps').steps,/View More/);assert.match(a.$('#install-steps').steps,/Add to Home Screen/);a.$('#install-guide').value='apple-safari';a.$('#install-guide').handlers.change();assert.match(a.$('#install-steps').steps,/Edit Actions/);a.$('#install-guide').value='apple-firefox';a.$('#install-guide').handlers.change();assert.match(a.$('#install-steps').steps,/Firefox/);assert.match(a.$('#install-steps').steps,/Safari/)});
test('Samsung Firefox instructions include toolbar position and confirmation',()=>{const a=setup('Android Firefox');assert.match(a.$('#install-steps').steps,/bottom right or top right/);assert.match(a.$('#install-steps').steps,/Add automatically/);});
