(()=>{
 'use strict';
 if(location.hostname!=='perqmint.pages.dev'||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
 let id;
 try {
  if(localStorage.getItem('perqmint-analytics-optout')==='1')return;
  const stored=JSON.parse(localStorage.getItem('perqmint-analytics-browser')||'null');
  if(stored&&Date.now()-stored.created<90*86400000&&/^[0-9a-f-]{36}$/.test(stored.id))id=stored.id;
  else{ id=crypto.randomUUID();localStorage.setItem('perqmint-analytics-browser',JSON.stringify({id,created:Date.now()})); }
 }catch{return;}
 const page=location.pathname.startsWith('/business-guide')?'guide':'home';
 const tagged=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase();
 let ref='';try{ref=new URL(document.referrer).hostname.toLowerCase();}catch{}
 let source='Direct / unknown';
 if(['instagram','ig'].includes(tagged)||/(^|\.)instagram\.com$/.test(ref))source='Instagram';
 else if(tagged==='google'||/(^|\.)google\.[a-z.]+$/.test(ref))source='Google';
 else if(['facebook','linkedin','whatsapp','threads','x','twitter'].includes(tagged)||/(facebook|linkedin|whatsapp|threads|twitter)\.com$|(^|\.)t\.co$/.test(ref))source='Other social';
 else if(/(^|\.)(bing|duckduckgo|yahoo)\.com$/.test(ref))source='Other search';
 else if(ref&&ref!==location.hostname)source='Other website';
 // The guide and homepage are one visit source even when opened in either order.
 try{
  const key='perqmint-source';
  if(!tagged&&ref===location.hostname)source=sessionStorage.getItem(key)||source;
  sessionStorage.setItem(key,source);
 }catch{}
 // Never send the URL, referrer URL, IP, form contents or personal contact details.
 const emit=type=>{
  try{if(localStorage.getItem('perqmint-analytics-optout')==='1'||!localStorage.getItem('perqmint-analytics-browser'))return;}catch{return;}
  fetch('/api/analytics',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,type,page,source}),keepalive:true,credentials:'omit'}).catch(()=>{});
 };
 const observe=()=>{
  if(document.visibilityState!=='visible'){document.addEventListener('visibilitychange',observe,{once:true});return;}
  emit('pageview');
  const dialog=document.getElementById('focusDialog'),thanks=document.getElementById('thanks');
  if(dialog&&thanks){
   let wasOpen=dialog.open,wasThanks=!thanks.hidden;
   if(wasOpen)emit('enquiry_open');
   new MutationObserver(()=>{
    const open=dialog.open, success=!thanks.hidden;
    if(open&&!wasOpen)emit('enquiry_open');
    if(success&&!wasThanks)emit('enquiry_submit');
    wasOpen=open;wasThanks=success;
   }).observe(dialog,{subtree:true,attributes:true,attributeFilter:['open','hidden']});
  }
 };
 if(document.prerendering)document.addEventListener('prerenderingchange',observe,{once:true});
 else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true});
 else observe();
})();
