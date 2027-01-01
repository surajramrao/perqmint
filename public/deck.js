
// Each card: sector|screen name|type (r rows, b bars, n number, p progress)|data
const C=[
['Everything we build','Retail,Schools,Clinics,Factories,Logistics,Cafés'],
['ERP & inventory','Stock,Purchases,Warehouses,Billing',
'Retail|Stock levels|r|Rice:In,Oil:Low,Sugar:In','Factory|Output today|b|40,65,50,85,95','Pharmacy|Expiring soon|n|14 items|Review','Warehouse|Dispatch|p|72','Café|Purchase order|r|Milk:Sent,Beans:Due,Cups:Sent'],
['CRM, learning & teams','CRM,LMS,Attendance,Payroll,Loyalty',
'Real estate|Lead pipeline|r|Asha:New,Ravi:Visit,Meera:Won','School|Course progress|p|64','Office|Attendance|b|90,85,95,80,92','Clinic|Payroll run|n|₹4,82,000|Approve','Salon|Loyalty points|n|1,240|Redeem'],
['SaaS & automation','APIs,Workflows,Reminders,Reports',
'Logistics|Auto dispatch|r|Order:Done,Driver:Done,SMS:Sent','Services|Reminders|n|38 sent|Automatic','Finance|Monthly report|b|30,45,55,70,90','Hotel|Booking sync|p|100','Agency|Workflow|r|Form:In,CRM:Saved,Mail:Sent'],
['Mobile & web apps','Android,iOS,Web dashboards,Field apps',
'Field service|Visit 013|r|Arrive:Done,Photo:Done,Sign:Next','Fitness|Weekly goal|p|80','Food|Live order|n|12 min|Track','Events|Check-ins|b|20,50,95,75,40','Transport|Trip sheet|r|Pune:Done,Dhule:Now,Nashik:Next'],
['E-commerce & websites','Online stores,Websites,Catalogues,Stock sync',
'Fashion|Cotton kurta|n|₹899|Add to bag','Grocery|Cart|r|Atta:×1,Ghee:×2,Tea:×1','Electronics|Sales|b|45,60,40,80,100','Furniture|Delivery|p|55','Bakery|New order|n|₹650|Accept'],
['Payments & billing','Checkout,Invoices,Subscriptions,Receipts',
'Gym|Renewal|n|₹1,500|Paid','Coaching|Fees collected|p|86','Retail|Invoice 204|r|Items:3,Tax:Added,UPI:Paid','SaaS|Subscriptions|b|35,48,60,72,88','Clinic|Receipt|n|₹400|Sent']];
const N=30,$=s=>document.querySelector(s),W=$('.deckWorld'),S=$('.deckStage'),
motion=matchMedia("(prefers-reduced-motion: reduce)"),
rnd=(i,k)=>{const v=Math.sin(i*12.9+k*78.2)*43758;return v-Math.floor(v)};
function view(d){const[s,t,y,a,b]=d.split('|');let v;
if(y=='r')v=a.split(',').map(x=>{const[l,r]=x.split(':');return`<div class="row">${l}<em>${r}</em></div>`}).join('');
else if(y=='b')v=`<div class="bars">${a.split(',').map(h=>`<i style="height:${h}%"></i>`).join('')}</div>`;
else if(y=='p')v=`<div class="ring" style="--p:${a}">${a}%</div>`;
else v=`<div class="big">${a}</div><em>${b}</em>`;
return`<small>${s}</small><h3>${t}</h3><div class="v">${v}</div>`}
let still=motion.matches,cur=0,focus=-1,since=0,clock=0,last=0,mx=0,my=0,k=.7,tx=0,ty=0;
const cards=Array.from({length:N},(_,i)=>{const e=document.createElement('div');e.className='c';
e.onclick=ev=>{ev.stopPropagation();focus=focus===i?-1:i;since=clock;request()};
W.append(e);return{e,p:[(rnd(i,1)-.5)*2400,(rnd(i,2)-.5)*1800,-900,0,0,0,.6,0]}});
function set(n){cur=n;focus=-1;since=clock;
cards.forEach((c,i)=>{const d=n?C[n][2+(i+Math.floor(i/5))%5]:C[1+i%6][2+Math.floor(i/6)%5];
clearTimeout(c.timer);c.timer=setTimeout(()=>{c.e.innerHTML=view(d);if(!still)c.e.animate([{filter:'brightness(2)'},{filter:'none'}],500)},still?0:i*18)});
document.querySelectorAll('.deckMenu button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
$('.deckChips').innerHTML=C[n][1].split(',').map(x=>`<span>${x}</span>`).join('')}
C.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c[0];b.onclick=()=>{set(i);since=clock+7;const row=document.getElementById('group-'+['','stock','crm','code','app','web','pay'][i]);if(row)row.open=true;request()};$('.deckMenu').append(b)});
// target per formation: [x,y,z,rotX,rotY,rotZ,scale,opacity]
const F=[
(i,t)=>[(rnd(i,1)-.5)*850+Math.sin(t*.4+i)*25,(rnd(i,2)-.5)*620+Math.cos(t*.35+i*2)*25,(rnd(i,3)-.7)*500,(rnd(i,6)-.5)*25,(rnd(i,4)-.5)*55,(rnd(i,5)-.5)*24,.85,1],
(i,t)=>[(i%6-2.5)*148,(Math.floor(i/6)-2)*188,Math.sin(t*1.4-(i%6+Math.floor(i/6))*.7)*45,0,0,0,.98,1],
(i,t)=>{const o=i<19,a=o?i/19*6.283+t*.12:(i-19)/11*6.283-t*.18,r=o?340:170;return[Math.cos(a)*r,Math.sin(a)*r,o?0:60,0,0,Math.sin(a)*16,o?.68:.62,1]},
(i,t)=>{const l=i%3,x=((Math.floor(i/3)*165+t*(l==1?-70:70))%1650+1650)%1650-825;return[x,(l-1)*205+Math.sin(x*.007+t)*40,Math.sin(x*.005)*140,0,Math.cos(x*.005)*-28,0,.95,1-Math.max(0,Math.abs(x)-600)/200]},
(i,t)=>{const a=(i%15)/15*6.283+t*.22+(i<15?0:.21);return[Math.sin(a)*400,(i<15?-105:105),Math.cos(a)*400-250,0,Math.asin(Math.sin(a))*57.3,0,1,.2+.8*(Math.cos(a)+1)/2]},
(i,t)=>{const a=(i%10-4.5)*.165+Math.sin(t*.3)*.08;return[Math.sin(a)*900,(Math.floor(i/10)-1)*195,(1-Math.cos(a))*900-180,0,-a*57.3,0,1,1]},
(i,t)=>{const y=((i*25+t*30)%750+750)%750-375,a=i*.55+t*.4;return[Math.sin(a)*270,y,Math.cos(a)*270-100,0,Math.asin(Math.sin(a))*57.3,0,.9,Math.max(0,1-Math.max(0,Math.abs(y)-300)/75)*(.3+.7*(Math.cos(a)+1)/2)]}];
const tilt=[[0,0],[18,-24],[0,0],[8,-12],[-8,0],[0,0],[-10,0]];
S.onpointermove=e=>{const r=S.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5};
S.onpointerleave=()=>mx=my=0;
function unzoom(){focus=-1;since=clock;request()}
S.onclick=unzoom;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&focus>=0)unzoom()});
let visible=false, pending=false;
const dialog=$('#focusDialog');
new MutationObserver(request).observe(dialog,{attributes:true,attributeFilter:['open']});
function request(){if(visible&&!pending&&!document.hidden){pending=true;requestAnimationFrame(frame)}}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(S);
document.addEventListener('visibilitychange',request);
motion.onchange=()=>{still=motion.matches;request()};
new ResizeObserver(()=>{k=Math.min(S.clientWidth/930,S.clientHeight/820);request()}).observe(S);
function frame(ms){
pending=false;
if(!visible||document.hidden||dialog.open)return;
if(!still&&ms-last<30){request();return}
const dt=Math.min((ms-last)/1000,.05);last=ms;clock+=dt;
if(!still&&focus>=0&&clock-since>8)unzoom();
if(!still&&focus<0&&clock-since>5&&!document.activeElement?.closest(".deckMenu"))set((cur+1)%C.length);
const t=still?0:clock,f=focus>=0,ease=still?1:1-Math.exp(-dt*5);
tx+=((f?0:tilt[cur][0]-my*10)-tx)*ease;ty+=((f?0:tilt[cur][1]+mx*16)-ty)*ease;
W.style.transform=`scale3d(${k},${k},${k}) rotateX(${tx}deg) rotateY(${ty}deg)`;
cards.forEach((c,i)=>{let g=F[cur](i,t);if(f)g=i==focus?[0,0,380,0,0,0,Math.min(2.8,1.7/k),1]:[...g.slice(0,7),g[7]*.15];
const e=still?1:ease*(.65+rnd(i,7)*.7);
// wrapped cards jump instead of flying back across the stage
if(!f&&clock-since>1.5&&(Math.abs(g[0]-c.p[0])>700||Math.abs(g[1]-c.p[1])>500)){c.p[0]=g[0];c.p[1]=g[1]}
g.forEach((v,j)=>{let d=v-c.p[j];if(j>2&&j<6)d=((d%360)+540)%360-180;c.p[j]+=d*e});
const[x,y,z,a,b,r,s,o]=c.p;
c.e.style.transform=`translate3d(${x}px,${y}px,${z}px) rotateX(${a}deg) rotateY(${b}deg) rotateZ(${r}deg) scale(${s})`;
c.e.style.opacity=Math.max(0,o);c.e.classList.toggle("zoom",i===focus)});
if(!still)request()}
set(0);
