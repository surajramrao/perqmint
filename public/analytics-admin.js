(()=>{
 const byId=id=>document.getElementById(id),format=n=>Number(n||0).toLocaleString('en-IN');
 // Exclude this signed-in browser before the owner returns to the public site.
 function excludeOwner(){
  try{
   localStorage.setItem('perqmint-analytics-optout','1');
   localStorage.removeItem('perqmint-analytics-browser');
   byId('owner').textContent='Your future visits from this browser are excluded. Open this dashboard once on each device and browser you use.';
  }catch{byId('owner').textContent='This browser blocks storage. The site cannot track visits here.';}
 }
 excludeOwner();
 window.addEventListener('pageshow',excludeOwner);
 let selected='today',current=null,requestSeq=0;
 const element=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 function breakdown(id,items){
  const box=byId(id);box.replaceChildren();
  const total=items.reduce((n,item)=>n+Number(item.count),0);
  if(!total){box.append(element('p','','No tracked activity yet.'));return;}
  for(const item of items){const label=element('div','line');label.append(element('span','',item.label),element('strong','',format(item.count)));const track=element('div','track'),fill=element('div','fill');fill.style.width=(Number(item.count)/total*100)+'%';track.append(fill);box.append(label,track);}
 }
 const instagram=byId('ig-data'),loadButton=byId('ig-load'),igStatus=byId('ig-status');
 let igSeq=0;
 loadButton.addEventListener('click',async()=>{
  const seq=++igSeq;
  loadButton.disabled=true;instagram.hidden=true;igStatus.textContent='Checking Instagram…';
  try{
   const res=await fetch('/admin?format=instagram&range='+selected,{headers:{'X-Insights':'load'},cache:'no-store'});
   const data=await res.json();
   if(seq!==igSeq)return;
   if(!res.ok){igStatus.textContent=data.error||'Unable to load Instagram.';return;}
   instagram.replaceChildren();
   const values=[...data.values,data.followers];
   ['Profile visits','Accounts reached','Content views','Interactions','Followers now'].forEach((label,i)=>{
    const cell=element('article');cell.append(element('span','',label),element('strong','',values[i]==null?'—':format(values[i])));instagram.append(cell);
   });
   instagram.hidden=false;
   igStatus.textContent='Instagram figures may be delayed. A dash means unavailable. Followers are the current total.';
  }catch{if(seq===igSeq)igStatus.textContent='Could not load Insights. Try again.';}
  finally{if(seq===igSeq)loadButton.disabled=false;}
 });
 function render(d){
  byId('ig-site').textContent=format(d.instagram);
  for(const key of ['unique','views','returning','submits','opens','active'])byId(key).textContent=format(d[key]);
  const period=d.start===d.end?d.start:d.start+' to '+d.end;
  const time=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
  byId('status').textContent=period+' · Updated '+time+' IST'+(d.unique?'':' · No tracked visitors in this period.');
  const chart=byId('daily');chart.replaceChildren();
  const max=Math.max(1,...d.daily.map(day=>day.visitors));chart.setAttribute('aria-label',d.daily.map(day=>day.day+': '+day.visitors+' visitors').join('; '));
  d.daily.forEach((day,i)=>{const item=element('div','day');if(d.daily.length>12&&i%5!==0&&i!==d.daily.length-1)item.dataset.sparse='true';item.title=day.day+': '+day.visitors+' estimated visitors, '+day.views+' views';const bar=element('div','bar');if(!day.visitors)bar.style.minHeight='0';bar.style.height=(day.visitors/max*74)+'%';item.append(element('strong','',format(day.visitors)),bar,element('small','',day.day.slice(5)));chart.append(item);});
  for(const id of ['sources','devices','countries','pages'])breakdown(id,d[id]);
  current=d;byId('export').disabled=false;
 }
 async function load(){
  ++igSeq;loadButton.disabled=false;instagram.hidden=true;byId('ig-site').textContent='—';igStatus.textContent='Instagram data loads on request.';
  const seq=++requestSeq;current=null;byId('export').disabled=true;byId('status').textContent='Loading live data…';
  for(const key of ['unique','views','returning','submits','opens','active'])byId(key).textContent='—';
  for(const id of ['daily','sources','devices','countries','pages'])byId(id).replaceChildren();
  try{const res=await fetch('/admin?format=json&range='+encodeURIComponent(selected),{cache:'no-store',credentials:'same-origin'});
   if(res.status===503)throw Error('Visitor data is unavailable. Check the analytics database connection before interpreting counts.');
   if(!res.ok)throw Error('Analytics temporarily unavailable ('+res.status+').');
   const d=await res.json();
   const home=await fetch('/',{cache:'no-store',credentials:'omit'});
   if(!home.ok||!(await home.text()).includes('src="/analytics-track.js"'))throw Error('Tracking is offline. Recent visits may be missing. Check the latest analytics setup in GitHub Actions.');
   if(seq===requestSeq)render(d);
  }catch(e){if(seq===requestSeq)byId('status').textContent=e.message||'Unable to load analytics.';}
 }
 document.querySelectorAll('[data-range]').forEach(btn=>btn.addEventListener('click',()=>{selected=btn.dataset.range;document.querySelectorAll('[data-range]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));load();}));
 byId('refresh').addEventListener('click',load);
 byId('export').addEventListener('click',()=>{if(!current)return;const csv=['date,estimated_unique_browsers,page_views,enquiries',...current.daily.map(d=>[d.day,d.visitors,d.views,d.enquiries].join(','))].join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=element('a');a.href=url;a.download='perqmint-analytics-'+current.start+'-to-'+current.end+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 load();
})();
