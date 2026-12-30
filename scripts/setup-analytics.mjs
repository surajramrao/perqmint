import {appendFile} from 'node:fs/promises';
const account=process.env.CLOUDFLARE_ACCOUNT_ID,token=process.env.CLOUDFLARE_API_TOKEN;
if(!account||!token)throw Error('Existing Cloudflare deployment credentials are missing.');
const base='https://api.cloudflare.com/client/v4/accounts/'+encodeURIComponent(account);
async function api(path,method='GET',body){
 const r=await fetch(base+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 let p;try{p=await r.json();}catch{throw Error('Cloudflare returned HTTP '+r.status);}
 if(!r.ok||!p.success)throw Error('Cloudflare '+method+' '+path.split('?')[0]+' failed (HTTP '+r.status+'; codes '+(p.errors||[]).map(x=>x.code).join(',')+'). Check existing token permissions (Pages Write and D1 Write).');
 return p.result;
}
const projectName='perqmint',dbName='perqmint-analytics';
const projectPath='/pages/projects/'+projectName;
const existing=await api(projectPath);
if(existing.subdomain!==projectName+'.pages.dev')throw Error('Project hostname did not match expected Perqmint site.');
const list=await api('/d1/database?name='+encodeURIComponent(dbName));
const matches=list.filter(d=>d.name===dbName);
if(matches.length>1)throw Error('Multiple databases match the analytics name.');
const db=matches[0]||await api('/d1/database','POST',{name:dbName,primary_location_hint:'apac'});
if(!/^[0-9a-f-]{36}$/i.test(db.uuid))throw Error('No valid database UUID returned.');
const cfg=existing.deployment_configs?.production;
if(!cfg)throw Error('Production Pages configuration missing.');
const oldBindings=cfg.d1_databases||{};
if(oldBindings.ANALYTICS_DB&&oldBindings.ANALYTICS_DB.id!==db.uuid)throw Error('Existing analytics binding points at different data; refusing to replace.');
if(!oldBindings.ANALYTICS_DB){
 // Patch only the production D1 binding map; retain all existing D1 bindings.
 await api(projectPath,'PATCH',{deployment_configs:{production:{d1_databases:{...oldBindings,ANALYTICS_DB:{id:db.uuid}}}}});
}
const updated=await api(projectPath);
if(updated.deployment_configs?.production?.d1_databases?.ANALYTICS_DB?.id!==db.uuid)throw Error('Analytics binding verification failed.');
if(process.env.GITHUB_ENV)await appendFile(process.env.GITHUB_ENV,'ANALYTICS_DB_ID='+db.uuid+'\n');
console.log('Free-tier analytics database and production binding ready.');
