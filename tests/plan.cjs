const fs=require('fs'),vm=require('vm'),assert=require('assert');
const c=vm.createContext({});vm.runInContext(fs.readFileSync('web/data.js','utf8')+';globalThis.api={PLAN,buildWorkout,suggestion};',c);
const {PLAN,buildWorkout,suggestion}=c.api;
assert.equal(PLAN.length,60);
const days=PLAN.filter(d=>d.type==='strength').map(d=>d.day);
for(let i=1;i<days.length;i++)assert(days[i]-days[i-1]>=2);
const s={levels:{push:0,legs:0},band:false,logs:{}};
assert.equal(buildWorkout(22,s)[0].sets,2);
const good={type:'strength',effort:'easy',clean:true,pain:false,top:true,levels:{push:0,legs:0}};
s.logs={1:good};assert(!suggestion(s,'push'));
s.logs[3]={...good};assert(suggestion(s,'push'));assert.equal(buildWorkout(22,s)[0].sets,2);assert.equal(buildWorkout(43,s)[0].sets,2);
s.logs[3].pain=true;assert(!suggestion(s,'push'));assert.equal(buildWorkout(22,s)[0].sets,2);
s.logs[3].pain=false;s.levels.push=1;assert(!suggestion(s,'push'));assert.equal(buildWorkout(22,s)[0].sets,2);
for(const d of [19,38,57])assert.equal(buildWorkout(d,s)[0].sets,1);
for(const d of PLAN)assert.equal(buildWorkout(d.day,s).length,5);
console.log('PASS: 60 days, recovery spacing, progression gates, new variation reset, deloads and workouts');

const baseIds=new Set(["wall","incline","push","sit","squat","slowSquat","bridge","bird","dead","calf","w","row"]);
for(const day of PLAN.filter(d=>d.phase===1&&d.type==='strength')){
 const work=buildWorkout(day.day,{...s,band:false});
 assert(work.every(w=>!baseIds.has(w.id)));
 assert(work.every(w=>w.rest===90));
 assert(!work.some(w=>w.id==='bandStandingRow'));
 assert(buildWorkout(day.day,{...s,band:true}).some(w=>w.id==='bandStandingRow'));
 assert(buildWorkout(day.day,{...s,strengthFoundation:true}).every(w=>baseIds.has(w.id)));
}
assert(buildWorkout(22,s).some(w=>w.id==='sidePlank'&&w.low===8&&w.high===12));
console.log('PASS: distinct strength phase, conservative sets, equipment handling and foundation fallback');

const p3={levels:{push:2,legs:1},band:true,logs:{},phase3Track:'strength',phase3Extra:true};
assert.equal(buildWorkout(43,p3)[0].sets,2);
const log={type:'strength',effort:'easy',clean:true,pain:false,top:true,band:true,track:'strength',levels:{push:2,legs:1}};
p3.logs={43:log,45:{...log}};
assert.equal(buildWorkout(47,p3)[0].sets,3);
assert(buildWorkout(47,p3).some(w=>w.id==='push'));
p3.phase3Track='foundation';assert.equal(buildWorkout(47,p3)[0].sets,2);
p3.phase3Track='strength';assert.equal(buildWorkout(57,p3)[0].sets,1);
p3.logs[45].pain=true;assert.equal(buildWorkout(47,p3)[0].sets,2);
console.log('PASS: phase-three track matching, explicit volume choice and lighter-day override');
