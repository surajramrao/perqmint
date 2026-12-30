(()=>{
 const byId=id=>document.getElementById(id),format=n=>Number(n||0).toLocaleString('en-IN');
 let selected='today',current=null,requestSeq=0;
 const element=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 function breakdown(id,items){
  const box=byId(id);box.replaceChildren();
  const total=items.reduce((n,item)=>n+Number(item.count),0);
  if(!total){box.append(element('p','','No tracked activity yet.'));return;}
  for(const item of items){const label=element('div','line');label.append(element('span','',item.label),element('strong','',format(item.count)));const track=element('div','track'),fill=element('div','fill');fill.style.width=(Number(item.count)/total*100)+'%';track.append(fill);box.append(label,track);}
 }
 function render(d){
  for(const key of ['unique','views','returning','submits','opens','active'])byId(key).textContent=format(d[key]);
  byId('status').textContent=d.start===d.end?d.start+' · Updated just now':d.start+' to '+d.end+' · Updated just now';
  const chart=byId('daily');chart.replaceChildren();
  const max=Math.max(1,...d.daily.map(day=>day.visitors));chart.setAttribute('aria-label',d.daily.map(day=>day.day+': '+day.visitors+' visitors').join('; '));
  d.daily.forEach((day,i)=>{const item=element('div','day');if(d.daily.length>12&&i%5!==0&&i!==d.daily.length-1)item.dataset.sparse='true';item.title=day.day+': '+day.visitors+' estimated visitors, '+day.views+' views';const bar=element('div','bar');bar.style.height=(day.visitors/max*74)+'%';item.append(element('strong','',format(day.visitors)),bar,element('small','',day.day.slice(5)));chart.append(item);});
  for(const id of ['sources','devices','countries','pages'])breakdown(id,d[id]);
  current=d;byId('export').disabled=false;
 }
 async function load(){
  const seq=++requestSeq;current=null;byId('export').disabled=true;byId('status').textContent='Loading live data…';
  for(const key of ['unique','views','returning','submits','opens','active'])byId(key).textContent='—';
  for(const id of ['daily','sources','devices','countries','pages'])byId(id).replaceChildren();
  try{const res=await fetch('/admin?format=json&range='+encodeURIComponent(selected),{cache:'no-store',credentials:'same-origin'});
   if(!res.ok)throw Error('Analytics temporarily unavailable ('+res.status+').');
   const d=await res.json();if(seq===requestSeq)render(d);
  }catch(e){if(seq===requestSeq)byId('status').textContent=e.message||'Unable to load analytics.';}
 }
 document.querySelectorAll('[data-range]').forEach(btn=>btn.addEventListener('click',()=>{selected=btn.dataset.range;document.querySelectorAll('[data-range]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));load();}));
 byId('refresh').addEventListener('click',load);
 byId('export').addEventListener('click',()=>{if(!current)return;const csv=['date,estimated_unique_browsers,page_views,enquiries',...current.daily.map(d=>[d.day,d.visitors,d.views,d.enquiries].join(','))].join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=element('a');a.href=url;a.download='perqmint-analytics-'+current.start+'-to-'+current.end+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 load();
})();
