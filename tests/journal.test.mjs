import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context=vm.createContext({localStorage:{getItem:()=>null},setInterval:()=>{}});
vm.runInContext(readFileSync('web/data.js','utf8'),context);
for(const f of ['omo-library','pathways','set-records','planner','milestones'])vm.runInContext(readFileSync('web/'+f+'.js','utf8'),context);
vm.runInContext(readFileSync('web/app.js','utf8').split("document.addEventListener('visibilitychange'")[0],context);
test('journal notes survive backup validation, are bounded and escaped',()=>{
 const result=vm.runInContext(`(()=>{const raw={...initial(),logs:{1:{type:'strength',date:'2026-10-28T10:00:00Z',sets:10,note:'<img src=x onerror=alert(1)>'}}};state=valid(raw);return {note:state.logs[1].note,html:progress(),bounded:valid({...raw,logs:{1:{...raw.logs[1],note:'x'.repeat(600)}}}).logs[1].note.length};})()`,context);
 assert.equal(result.bounded,500);assert.equal(result.note,'<img src=x onerror=alert(1)>');assert.match(result.html,/&lt;img/);assert.doesNotMatch(result.html,/<img src=x/);
});
test('older backups without notes remain compatible',()=>{assert.equal(vm.runInContext("valid({...initial(),logs:{1:{type:'rest',date:'2026-10-28'}}}).logs[1].note",context),'');});
test('draft entries and completed records survive session restore',()=>{const r=vm.runInContext(`(()=>{const s=initial();s.session={day:1,work:buildWorkout(1,s),stage:'work',index:0,set:1,done:1,records:[{id:'wall',plannedId:'wall',set:1,left:8}],setDraft:{id:'wall',left:7}};return valid(JSON.parse(JSON.stringify(s))).session;})()`,context);assert.equal(r.setDraft.left,7);assert.equal(r.records[0].left,8);assert.equal(r.running,false);});
test('programme notes render without a movement route variable',()=>{assert.match(vm.runInContext('about()',context),/Programme scope/);});
