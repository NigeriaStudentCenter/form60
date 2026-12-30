'use strict';
const {createHash}=require('node:crypto');
const safety=require('./safety.js');
const INSTRUCTIONS=require('./instructions.json').text;
// Fixed wording: the model never writes this. 116 123 is Samaritans (UK and Ireland).
const HELP='It sounds as if something serious may be going on. The StrongStart coach is an AI and cannot give you the help you deserve.\n\nIf you or someone else is in danger now, call your local emergency number: 999 in the UK, 112 in Nigeria.\n\nTo talk to someone, in the UK and Ireland call Samaritans free on 116 123, any time. In other countries, find a helpline at findahelpline.com.\n\nIf you can, tell someone you trust today. If I have misunderstood, please ask your training question in a different way.';
const URGENT='Stop exercising now. Chest pain, fainting or serious trouble breathing needs urgent help. Call your local emergency number now: 999 in the UK, 112 in Nigeria. Do not wait to see if it passes, and do not train again until a doctor says it is safe.';
const urgent=t=>/\b(chest (pain|tight\w*|hurts?)|(pain|tight\w*|pressure) in (my|the) chest|chest (dey )?pain|passed out|fainted|fainting|blacked out|can'?t breathe|cannot breathe|cant breathe|no fit breathe)\b/i.test(safety.normalise(t));
const UNDER18='This chat is for ages 18 and over. StrongStart Youth is made for ages 13–17: choose your age group in the start check with a parent or guardian, and ask them, a PE teacher or a coach if you have questions. If you are under 13, active play, games and sport are a great choice.';
const NUM='(?:[1-9]|1[0-7]|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen)';
const minor=t=>new RegExp(`\\b(?:i am|i'm|im|i be|i just turned|i turned)(?: (?:only|just|now|still))? ${NUM}(?: ?(?:years?|yrs?)(?: old)?|yo)?(?=\\s*(?:$|[.,!?;]|and\\b|so\\b|but\\b|give\\b|can\\b|what\\b|how\\b|which\\b))|\\b(?:my age is|aged?) ${NUM}\\b|\\bi(?: am|'m|m) (?:a minor|under ?(?:age|18))\\b`).test(safety.normalise(t));
function programmeContext(c){const n=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;if(!c||!n(c.day,1,60)||!n(c.push,0,2)||!n(c.legs,0,2))return '';return `\nThe learner chose to share: programme day ${c.day} of 60, push variation ${['wall push-up','incline push-up','floor push-up'][c.push]}, leg variation ${['sit to stand','bodyweight squat','slow squat'][c.legs]}, exercise band ${c.band===true?'available':'not available'}. This is self-reported and not a fitness assessment.`;}
function makeLimiter({perMinute=8,perDay=40}={}){const seen=new Map();return (ip,now=Date.now())=>{const k=createHash('sha256').update(String(ip)).digest('hex').slice(0,16),day=Math.floor(now/86400000);let r=seen.get(k);if(!r||r.day!==day)r={day,total:0,times:[]};r.times=r.times.filter(t=>now-t<60000);if(r.times.length>=perMinute||r.total>=perDay)return false;r.times.push(now);r.total++;seen.set(k,r);if(seen.size>5000)for(const [x,v]of seen)if(v.day!==day)seen.delete(x);return true;};}
const configured=e=>/^https:\/\/[a-z0-9-]+\.openai\.azure\.com\/?$/.test(e.AOAI_ENDPOINT||'')&&/^[\w.-]+$/.test(e.AOAI_DEPLOYMENT||'')&&e.CHAT_ENABLED==='true';
const origins=e=>(e.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
async function handle({method,path,origin,ip,contentType,text},{env,getToken,countDaily,allow,fetchImpl=fetch}){
 const ok=origins(env).includes(origin),headers={'cache-control':'no-store','x-content-type-options':'nosniff',vary:'Origin',...(ok?{'access-control-allow-origin':origin,'access-control-allow-headers':'content-type','access-control-allow-methods':'GET, POST'}:{})};
 const out=(status,body)=>({status,headers,jsonBody:body});
 if(method==='OPTIONS')return {status:204,headers};
 if(path==='capabilities'&&method==='GET')return out(200,{chat:configured(env),avatar:false});
 if(path!=='chat'||method!=='POST')return out(404,{error:'Not found.'});
 if(!ok||!String(contentType).startsWith('application/json'))return out(403,{error:'Request not permitted.'});
 if(typeof text!=='string'||Buffer.byteLength(text)>16000)return out(413,{error:'Message too large.'});
 let b;try{b=JSON.parse(text);}catch{return out(400,{error:'Invalid request.'});}
 if(b?.consent!==true)return out(400,{error:'Please accept the data notice first.'});
 if(b.audience!=='adult')return out(403,{error:'Live AI coaching is for ages 18 and over. Prepared guidance is available in the app.'});
 const m=b.messages;if(!Array.isArray(m)||!m.length||m.length>10||m.some(x=>!['user','assistant'].includes(x?.role)||typeof x.content!=='string'||!x.content.trim()||x.content.length>1500)||m.at(-1).role!=='user')return out(400,{error:'Use up to 1,500 characters per message.'});
 // Safety replies come before limits and before the service check, so they always work.
 const last=m.at(-1).content;if(safety.detect(last))return out(200,{reply:HELP});if(urgent(last))return out(200,{reply:URGENT});if(m.some(x=>x.role==='user'&&minor(x.content)))return out(200,{reply:UNDER18});
 if(!configured(env))return out(503,{error:'The AI coach is switched off right now. Prepared guidance is still available.'});
 if(!allow(ip))return out(429,{error:'You have sent a lot of questions. Please take a break and try again later.'});
 if(!await countDaily())return out(429,{error:'The AI coach has reached its limit for today. Prepared guidance is still available.'});
 try{
  const r=await fetchImpl(env.AOAI_ENDPOINT.replace(/\/$/,'')+'/openai/v1/chat/completions',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+await getToken()},body:JSON.stringify({model:env.AOAI_DEPLOYMENT,messages:[{role:'system',content:INSTRUCTIONS+programmeContext(b.context)+safety.policy()},...m.map(x=>({role:x.role,content:x.content}))],max_completion_tokens:900,store:false}),signal:AbortSignal.timeout(35000)});
  const d=await r.json().catch(()=>({})),stop=safety.blocked(r.ok?{choice:d.choices?.[0]}:{error:d.error});
  if(stop)return out(200,{reply:stop==='offtopic'?'I can only help with StrongStart, exercise technique, rest and motivation. What would you like to know?':HELP});
  if(!r.ok)return out(502,{error:'The AI service is unavailable. Please try later; your workout is unchanged.'});
  const answer=String(d.choices?.[0]?.message?.content||'').trim();if(!answer)return out(502,{error:'No answer was returned. Please try again.'});
  return out(200,{reply:safety.flagged(answer)?HELP:answer});
 }catch{return out(502,{error:'Connection interrupted. Please try again.'});}
}
module.exports={handle,makeLimiter,programmeContext,urgent,minor,HELP,URGENT,UNDER18};
