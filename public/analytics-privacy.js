const status=document.getElementById('status'),toggle=document.getElementById('toggle');
function refresh(){
 try{
  const global=navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.doNotTrack==='1';
  const off=localStorage.getItem('perqmint-analytics-optout')==='1';
  status.textContent=global?'Your browser privacy signal disables analytics.':off?'Analytics disabled on this browser.':'Analytics enabled on this browser.';
  toggle.textContent=off?'Enable analytics on this browser':'Disable analytics on this browser';
  toggle.disabled=!!global;
 }catch{status.textContent='Browser storage is unavailable; analytics is disabled.';toggle.disabled=true;}
}
toggle.addEventListener('click',()=>{try{const off=localStorage.getItem('perqmint-analytics-optout')==='1';if(off)localStorage.removeItem('perqmint-analytics-optout');else{localStorage.setItem('perqmint-analytics-optout','1');localStorage.removeItem('perqmint-analytics-browser');}}catch{}refresh();});
refresh();
