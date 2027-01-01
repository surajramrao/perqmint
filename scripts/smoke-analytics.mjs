const site='https://perqmint.pages.dev';
const key=process.env.PERQMINT_ANALYTICS_KEY||'';
async function get(url,headers={}){return fetch(site+url,{headers,cache:'no-store',signal:AbortSignal.timeout(12000)});}
const deny=await get('/admin?format=json');
if(![401,503].includes(deny.status))throw Error('Unauthenticated analytics route is not protected ('+deny.status+').');
const deniedPage=await get('/admin');
if(![401,503].includes(deniedPage.status))throw Error('Unauthenticated admin page is not protected.');
const privacy=await fetch(site+'/api/analytics',{method:'POST',headers:{Origin:site,'Content-Type':'application/json','Sec-GPC':'1'},body:'{}',signal:AbortSignal.timeout(12000)});
if(privacy.status!==204)throw Error('Production analytics endpoint did not respect opt-out ('+privacy.status+').');
if(key.length>=24){
 for(const path of ['/','/business-guide']){
  const publicPage=await get(path);
  if(!publicPage.ok||!(await publicPage.text()).includes('src="/analytics-track.js"'))throw Error('Missing visitor tracker on '+path);
 }
 const headers={Authorization:'Basic '+Buffer.from('owner:'+key).toString('base64')};
 const page=await get('/admin',headers);
 if(!page.ok||!(await page.text()).includes('Perqmint Analytics'))throw Error('Authenticated dashboard smoke failed.');
 for(const range of ['today','week','month']){
  let res;
  for(let attempt=1;attempt<=4;attempt++){
   res=await get('/admin?format=json&range='+range,headers);
   if(res.status!==503||attempt===4)break;
   console.log('Temporary 503 on '+range+' during deployment. Retrying.');
   await new Promise(done=>setTimeout(done,attempt*1500));
  }
  if(!res.ok)throw Error('Authenticated report smoke failed for '+range+': '+res.status);
  const report=await res.json();
  if(!Number.isFinite(report.unique)||!Array.isArray(report.daily)||report.daily.length!==({today:1,week:7,month:30})[range])throw Error('Report returned an unexpected shape.');
 }
 console.log('Production owner dashboard, storage and date reports verified.');
}else console.log('Production analytics routes and privacy verified. Owner dashboard remains locked until PERQMINT_ANALYTICS_KEY is configured.');
