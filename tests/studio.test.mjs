import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
function setup(){
 const nodes=new Map();const node=()=>({value:'',checked:true,disabled:false,hidden:false,textContent:'',children:[],append(...v){this.children.push(...v)},replaceChildren(){this.children=[]},scrollIntoView(){},remove(){}});
 const get=s=>{if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)};
 let resolveChat,resolveCapabilities;
 const context={document:{querySelector:get,querySelectorAll:()=>[],addEventListener(){},removeEventListener(){},createElement:node},window:{},AbortController,setTimeout,clearTimeout,fetch:path=>new Promise(resolve=>{if(path==='/api/capabilities')resolveCapabilities=resolve;else resolveChat=resolve})};
 vm.createContext(context);vm.runInContext(readFileSync('web/studio.js','utf8')+';studioMount();',context);
 return {get,cap:()=>resolveCapabilities({ok:true,json:async()=>({chat:true,avatar:false})}),reply:()=>resolveChat({ok:true,json:async()=>({reply:'Old reply'})})};
}
const tick=()=>new Promise(r=>setImmediate(r));
test('service discovery preserves a drafted question',async()=>{const app=setup();app.get('#chat-input').value='My question';app.cap();await tick();assert.equal(app.get('#chat-input').value,'My question');assert.equal(app.get('#chat-send').disabled,false);});
test('clearing chat discards a late response and releases send',async()=>{const app=setup();app.cap();await tick();app.get('#chat-input').value='Help';const sending=app.get('#chat-form').onsubmit({preventDefault(){}});assert.equal(app.get('#chat-send').disabled,true);app.get('#clear-chat').onclick();app.reply();await sending;assert.equal(app.get('#messages').children.length,0);assert.equal(app.get('#chat-send').disabled,false);assert.equal(app.get('#chat-cancel').hidden,true);});
