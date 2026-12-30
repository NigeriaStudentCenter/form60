'use strict';
const {app}=require('@azure/functions');const {ManagedIdentityCredential}=require('@azure/identity');const {TableClient}=require('@azure/data-tables');
const {handle,makeLimiter}=require('../coach.js');
const credential=new ManagedIdentityCredential(),allow=makeLimiter();
const getToken=async()=>(await credential.getToken('https://cognitiveservices.azure.com/.default')).token;
let table;
// One shared counter a day, so the bill has a ceiling. If it cannot be read, the chat stops instead of running uncounted.
async function countDaily(){const max=Number(process.env.DAILY_LIMIT)||200,rowKey=new Date().toISOString().slice(0,10);
 try{if(!table){table=TableClient.fromConnectionString(process.env.USAGE_STORAGE,'coachusage');await table.createTable();}
 for(let i=0;i<5;i++){let e=null;try{e=await table.getEntity('day',rowKey);}catch(x){if(x.statusCode!==404)throw x;}
  if(e&&e.count>=max)return false;
  try{if(e)await table.updateEntity({partitionKey:'day',rowKey,count:e.count+1},'Replace',{etag:e.etag});else await table.createEntity({partitionKey:'day',rowKey,count:1});return true;}catch(x){if(![409,412].includes(x.statusCode))throw x;}}
 return false;}catch{table=null;return false;}}
for(const path of ['chat','capabilities'])app.http(path,{route:path,methods:['GET','POST','OPTIONS'],authLevel:'anonymous',handler:async req=>handle({method:req.method,path,origin:req.headers.get('origin')||'',ip:(req.headers.get('x-forwarded-for')||'').split(',').at(-1).trim().replace(/:\d+$/,''),contentType:req.headers.get('content-type')||'',text:req.method==='POST'?await req.text():''},{env:process.env,getToken,countDaily,allow})});
