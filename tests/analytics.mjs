import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {onRequestPost} from '../functions/api/analytics.js';
import {onRequestGet,report} from '../functions/admin.js';
import {SITE,istDay,previousDay} from '../lib/analytics.mjs';
const sqlite=new DatabaseSync(':memory:');sqlite.exec(readFileSync(new URL('../scripts/analytics-schema.sql',import.meta.url),'utf8'));
function prepare(q){return {bind(...v){return {run(){return sqlite.prepare(q).run(...v)},all(){return {results:sqlite.prepare(q).all(...v)}}}}}}
const db={prepare,batch:async arr=>arr.map(q=>q.all())};
const key='test-only-analytics-owner-password';
const env={ANALYTICS_DB:db,PERQMINT_ANALYTICS_KEY:key};
const id='f08924b2-4527-4782-af02-78bb185f3043';
const event={id,type:'pageview',page:'home',source:'Instagram'};
async function collect(delta={},headers={},origin=SITE){
 const request=new Request(origin+'/api/analytics',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','User-Agent':'Mozilla/5.0 (iPhone; Mobile)',...headers},body:JSON.stringify({...event,...delta})});
 Object.defineProperty(request,'cf',{value:{country:'IN'}});
 return onRequestPost({request,env});
}
const auth='Basic '+btoa('owner:'+key);
const admin=(headers={},query='',e=env)=>onRequestGet({request:new Request(SITE+'/admin'+query,{headers}),env:e});
assert.equal(istDay(Date.parse('2026-12-30T18:30:00Z')),'2026-12-31');
assert.equal((await admin()).status,401);
assert.equal((await admin({Authorization:'Basic '+btoa('owner:wrong')},'?format=json')).status,401);
assert.equal((await admin({},'',{ANALYTICS_DB:db})).status,503);
const page=await admin({Authorization:auth});assert.equal(page.status,200);assert.match(await page.text(),/Perqmint Analytics/);
assert.equal((await collect({}, {}, 'https://other.example')).status,403);
assert.equal((await collect({id:'invalid'})).status,400);
assert.equal((await collect({source:'arbitrary referrer url'})).status,400);
assert.equal((await collect({page:'other'})).status,400);
assert.equal((await collect({}, {'Sec-GPC':'1'})).status,204);
assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM analytics_visitor_days').get().n,0);
assert.equal((await collect()).status,204);
assert.equal((await collect({type:'pageview',page:'guide'})).status,204);
assert.equal((await collect({type:'enquiry_open'})).status,204);
assert.equal((await collect({type:'enquiry_submit'})).status,204);
assert.equal((await collect({id:'6fb450df-7b40-40b2-86c9-91c0ec678399',source:'Google'})).status,204);
const row=sqlite.prepare('SELECT visitor FROM analytics_visitor_days WHERE source=\'Instagram\' LIMIT 1').get();assert.notEqual(row.visitor,id);assert.equal(row.visitor.length,64);
const yesterday=previousDay(istDay(),1);
sqlite.prepare("INSERT INTO analytics_visitor_days(day,visitor,source,device,country,first_at,last_at,pageviews) VALUES(?,?,?,?,?,?,?,?)").run(yesterday,row.visitor,'Instagram','Mobile','IN',Date.now()-86400000,Date.now()-86400000,1);
const d=await report(db,'today');assert.equal(d.unique,2);assert.equal(d.views,3);assert.equal(d.submits,1);assert.equal(d.opens,1);assert.equal(d.active,2);assert.equal(d.pages[0].count,2);assert.equal(d.pages[1].count,1);assert.equal(d.returning,1);assert.equal(d.daily.length,1);
const w=await report(db,'week');assert.equal(w.unique,2);assert.equal(w.views,4);assert.equal(w.daily.length,7);
assert.equal((await report(db,'month')).daily.length,30);
const result=await admin({Authorization:auth},'?format=json&range=week');assert.equal(result.status,200);assert.equal((await result.json()).unique,2);assert.equal(result.headers.get('Cache-Control'),'private, no-store');
assert.equal((await admin({Authorization:auth},'?format=json&range=invalid')).status,400);
console.log('Analytics integration tests passed: deduplication, date windows, source validation, privacy, authentication, summaries.');

import {runInNewContext} from 'node:vm';
const script=name=>readFileSync(new URL('../public/'+name+'.js',import.meta.url),'utf8');
const browserData=new Map(),events=[];
const storage={getItem:k=>browserData.get(k)??null,setItem:(k,v)=>browserData.set(k,v),removeItem:k=>browserData.delete(k)};
const nodes={};
const context={localStorage:storage,sessionStorage:storage,window:{addEventListener(){}},navigator:{},crypto,URL,URLSearchParams,
 location:new URL(SITE+'/?utm_source=instagram'),history:{replaceState(){}},
 document:{visibilityState:'visible',getElementById:k=>nodes[k]??={addEventListener(){},replaceChildren(){}},querySelectorAll:()=>[]},
 fetch:(url,opts)=>{if(url==='/api/analytics')events.push(JSON.parse(opts.body));return Promise.resolve({ok:false,status:503})}};
context.MutationObserver=class{observe(){}};
const track=()=>runInNewContext(script('analytics-track'),context);
track();assert.equal(events.length,1);assert.equal(events[0].source,'Instagram');
context.location=new URL(SITE+'/business-guide');context.document.referrer=SITE+'/';
track();assert.equal(events[1].page,'guide');assert.equal(events[1].source,'Instagram');
runInNewContext(script('analytics-admin'),context);track();
assert.equal(events.length,2);assert.equal(storage.getItem('perqmint-analytics-browser'),null);
storage.removeItem('perqmint-analytics-optout');
context.location=new URL(SITE+'/analytics-privacy#exclude');
runInNewContext(script('analytics-privacy'),context);track();assert.equal(events.length,2);
console.log('Owner browser exclusion and guide attribution passed.');

assert.equal(d.instagram,1);assert.equal(w.instagram,1);
const igQuery='?format=instagram&range=week';
const igHeaders={Authorization:auth,'X-Insights':'load'};
assert.equal((await admin({},igQuery)).status,401);
assert.equal((await admin({Authorization:auth},igQuery)).status,403);
assert.equal((await admin(igHeaders,igQuery)).status,503);
const realFetch=globalThis.fetch;
try{
 const connected={...env,INSTAGRAM_ACCESS_TOKEN:'test-token'};
 globalThis.fetch=async(url,options)=>{
  assert.equal(url.hostname,'graph.instagram.com');
  assert.equal(options.headers.Authorization,'Bearer test-token');
  const name=url.searchParams.get('metric');
  if(!name)return Response.json({user_id:'234',username:'perqmint',followers_count:42});
  if(name==='reach')return Response.json({data:[]});
  return Response.json({data:[{name,total_value:{value:name==='views'?0:3}}]});
 };
 const ig=await admin(igHeaders,igQuery,connected);
 assert.deepEqual(await ig.json(),{values:[3,null,0,3],followers:42});
 globalThis.fetch=async()=>Response.json({username:'other',user_id:'34'});
 assert.equal((await admin(igHeaders,igQuery,connected)).status,403);
}finally{globalThis.fetch=realFetch}
console.log('Instagram isolation and simulated API reports passed.');
