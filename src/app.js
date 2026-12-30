import {cinema} from './reel.js'
import {ticket,wake} from './ticket.js'
const $=s=>document.querySelector(s)
const groups=[
 ['web','Websites & commerce','Websites','Business websites|Online stores|Customer portals|3D websites|Marketplace platforms'],
 ['app','Mobile & web apps','Mobile apps','Android apps|iOS apps|Progressive web apps|Booking systems|Delivery apps'],
 ['pay','Payments & billing','Payments','Payment integration|Point of sale|Recurring subscriptions|Invoicing|Payment reconciliation'],
 ['stock','Inventory & operations','Inventory','Inventory management|Warehouse management|Purchasing|Order management|ERP software'],
 ['crm','Customers & teams','CRM & LMS','Customer relationship management (CRM)|Learning management systems (LMS)|Staff attendance|Payroll software|Customer loyalty programs'],
 ['code','Custom software','Custom software','Workflow automation|Analytics dashboards|API integration|Cloud infrastructure|Custom business software']
]
const sectors={
 'Cafés':'Guests order by scanning a table QR code and pay at the counter. Each order appears on the kitchen screen and the owner’s dashboard, where owners can track sales, repeat visits and rewards.',
 'Restaurants':'Route orders to the right kitchen station, split bills and check which dishes sold out before dinner.',
 'Salons':'Match appointments to available stylists, send reminders and bring regulars back for their next visit.',
 'Schools':'Connect admissions, attendance and fee receipts so teachers and parents see the same information.',
 'Hardware stores':'Build quotes by unit or box, track supplier prices and flag stock to reorder before the next job.',
 'Construction':'Collect site photos, labour attendance and material bills. Compare actual spend with the budget for each project.',
 'Retail stores':'Keep online and counter stock in sync, print receipts and see your best sellers.',
 'Coaching centres':'Publish lessons, run quizzes and follow each learner’s progress in a custom LMS.',
 'Colleges':'Manage applications, course registration and exam results from one student portal.',
 'Bakeries':'Take custom cake orders with sizes, flavours, reference photos and pickup slots.',
 'Grocery stores':'Show local availability, manage delivery slots and suggest replacements for sold-out items.',
 'Hotels':'Track room availability, direct bookings and housekeeping requests from check-in to checkout.',
 'Clinics':'Manage appointment slots, check-ins, waiting lists and payment receipts.',
 'Pharmacies':'Track batch numbers and expiry dates and prepare supplier orders for low-stock items.',
 'Gyms':'Manage memberships, class reservations and renewal reminders.',
 'Spas':'Coordinate treatment rooms, therapist availability and prepaid packages.',
 'Real estate agencies':'Assign buyer enquiries, schedule visits and record follow-ups against each listing.',
 'Manufacturers':'Turn purchase orders into production tasks and track raw materials through dispatch.',
 'Wholesalers':'Give dealers individual price lists and track invoices against credit limits.',
 'Logistics companies':'Assign routes, track consignments and capture delivery confirmations.',
 'Auto workshops':'Create job cards, share estimates and log the parts used for each repair.',
 'Fashion boutiques':'Track sizes and colours across locations and monitor exchanges.',
 'Jewellery stores':'Organise designs by weight and finish and track custom orders through collection.',
 'Travel agencies':'Prepare itineraries, manage bookings and collect instalments online.',
 'Event planners':'Coordinate suppliers, guest lists, expenses and setup deadlines for each event.',
 'Professional services':'Track enquiries, send proposals and collect milestone payments through a client portal.',
 'Farms':'Log purchases, plan harvests and track sales by crop and buyer.',
 'Furniture stores':'Configure finishes, prepare quotes and schedule delivery and assembly.',
 'Fitness studios':'Sell class passes, manage waiting lists and check attendance at the door.',
 'Distributors':'Take field orders, check depot stock and track outstanding collections.',
 'Online businesses':'Connect your storefront to payments, dispatch and customer support.',
 'Nonprofits':'Manage donor records, volunteer schedules and donation receipts.'
}
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const names=Object.keys(sectors)
const fill=(el,items)=>items.forEach(item=>el.add(new Option(item,item)))
const menu=$('#menu'),nav=$('#nav')
function openMenu(on){menu.setAttribute('aria-expanded',on);nav.classList.toggle('open',on)}
menu.onclick=()=>openMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)})
const industry=$('#industry'),type=$('#type'),service=$('#service'),dialog=$('dialog')
fill(industry,names)
fill(type,['Other',...names])
fill(service,['Help me choose',...groups.flatMap(g=>g[3].split('|'))])
wake($(".hero"))
const launch=ticket($,dialog)
const form=$('#enquiry'),thanks=$('#thanks'),problem=$('#problem'),send=$('#send')
const fields=form.elements
function start(which='',business=''){
 if(!send.disabled){
  if(form.hidden){form.hidden=false;thanks.hidden=true;dialog.classList.remove('sent');dialog.setAttribute('aria-labelledby','title')}
  if(which)service.value=which
  if(business)type.value=business
 }
 launch()
}
$('#thanks button').onclick=()=>dialog.close()
form.oninput=e=>{e.target.setCustomValidity('');problem.textContent=''}
form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled)return
 const data=Object.fromEntries(new FormData(form))
 for(const key of Object.keys(data))data[key]=data[key].trim()
 if(!data.name)fields.namedItem('name').setCustomValidity('Enter your name.')
 if(!/^\+?[0-9 ()-]+$/.test(data.mobile)||!/^\d{10,15}$/.test(data.mobile.replace(/\D/g,'')))
   fields.mobile.setCustomValidity('Enter 10 to 15 digits, including your country code if needed.')
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))fields.email.setCustomValidity('Enter a valid email address.')
 if(!data.requirements)fields.requirements.setCustomValidity('Tell us what you need.')
 if(!form.reportValidity())return
 problem.textContent=''
 send.disabled=true
 send.querySelector('span').textContent='Sending…'
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),18000)
 try{
  const response=await fetch(form.action,{method:'POST',body:JSON.stringify(data),headers:{'X-Enquiry-Mode':'prepare','Content-Type':'application/json'},signal:controller.signal})
  if(!response.ok)throw Error('validation '+response.status)
  const checked=await response.json()
  // During rollout an older server may already have sent the message.
  if(checked.received!==true){
   if(!checked.fields)throw Error('missing fields')
   const result=await fetch('https://formsubmit.co/ajax/surajatkari.work@gmail.com',{
    method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
    body:JSON.stringify(checked.fields),signal:controller.signal,credentials:'omit',redirect:'error'
   })
   if(!result.ok)throw Error('forwarding '+result.status)
   const payload=await result.json()
   if(/activat|captcha|confirm your email/i.test(payload.message||''))throw Error('provider verification required')
   if(payload.success!==true&&payload.success!=='true')throw Error('provider declined')
  }
  form.reset()
  form.hidden=true
  thanks.hidden=false
  dialog.classList.add('sent')
  dialog.setAttribute('aria-labelledby','thanks')
  dialog.scrollTop=0
  if(dialog.open)thanks.focus({preventScroll:true})
  // A visual effect must never turn an accepted enquiry into a failed one.
  dialog.dispatchEvent(new CustomEvent('delivered',{detail:data.company}))
 }catch(error){
  const reason=/^(validation \d+|forwarding \d+|missing fields|provider verification required|provider declined)$/.test(error.message)?error.message:error.name
  console.warn('Enquiry failed: '+reason)
  problem.textContent='We couldn’t confirm your enquiry. Please try again in a moment.'
 }finally{
  clearTimeout(timer)
  send.disabled=false
  send.querySelector('span').textContent='Make my business visible'
 }
}
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
document.querySelectorAll('[data-start]').forEach(el=>el.onclick=()=>start())
$('[data-industry]').onclick=()=>start('',industry.value)
groups.forEach(([id,title,label,list],i)=>{
 const row=document.createElement('details')
 row.id='group-'+id
 row.name='services'
 row.innerHTML='<summary>'+icon(id)+title+'<span>+</span></summary><div></div>'
 for(const item of list.split('|')){
  const btn=document.createElement('button')
  btn.innerHTML=item+icon('arrow')
  btn.onclick=()=>start(item)
  row.lastChild.append(btn)
 }
 row.open=i===0
 $('#catalog').append(row)
 const link=document.createElement('a')
 link.href='#'+row.id
 link.innerHTML=icon(id)+label
 link.onclick=()=>{row.open=true}
 $('.rail').append(link)
})
const film=cinema($,industry)
function show(user=true){
 $('.chooser p').textContent=sectors[industry.value]
 if(user)type.value=industry.value
 film(user)
 for(const el of $('.quick').children)el.setAttribute('aria-pressed',el.textContent===industry.value)
}
for(const name of names.slice(0,8)){
 const btn=document.createElement('button')
 btn.textContent=name
 btn.onclick=()=>{industry.value=name;show()}
 $('.quick').append(btn)
}
industry.onchange=()=>show();show(false)
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}}))
document.querySelectorAll('.block').forEach(el=>reveal.observe(el))



if(location.hash==='#enquiry')start()


// Scroll sculpture adapted from the supplied first-call-to-launch design.
function processJourney(){
const track=$('#process'),c=$('#processArt'),g=c.getContext('2d')
if(!g)return
const pin=$('.processPin'),arts=[...track.querySelectorAll('.milestone')],btns=[...track.querySelectorAll('.processRail button')]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const S=40,P=76,TAU=Math.PI*2,{sin,cos,min,max,abs}=Math;
const prof=[[-1.15,0],[-1.15,.2],[.15,.2],[.15,.62],[1.2,0]];
const at=u=>{const k=min(3,u*4|0),f=u*4-k,a=prof[k],b=prof[k+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};
const shapes=[
(s,u)=>{const a=s/S*TAU,t=u*TAU;return[cos(a)*.45+cos(t)*.65,sin(a)*.45+sin(t)*.65,.22*sin(t-a)]},
(s,u)=>{const t=u*TAU,k=1/(abs(cos(t))+abs(sin(t))),r=s<20?1.12:.88;return[cos(t)*k*r,(s%20-9.5)*.078,sin(t)*k*r]},
(s,u)=>{const t=u*TAU;if(s<18){const a=s/18*Math.PI;return[.48*cos(t)*cos(a),.48*sin(t),.48*cos(t)*sin(a)]}const a=(s-29)/21;return[1.3*cos(t),.55*sin(t)*cos(a*3)+a*cos(t),.8*sin(t)]},
(s,u)=>{if(s<30){const[x,r]=at(u),a=s/30*TAU;return[x,r*cos(a),r*sin(a)]}const[x,r]=at((s-30)/10*.9+.08),a=u*TAU;return[x,r*cos(a),r*sin(a)]}
];
const pts=shapes.map(fn=>Array.from({length:S},(_,s)=>Array.from({length:P},(_,i)=>fn(s,i/(P-1)))));
const valid=matchMedia('(min-height:560px), (min-width:761px) and (min-height:480px)')
let w,h,now=0,mx=0,my=0,last=-1,raf=0,visible=false,prev=0
function size(){
 track.classList.toggle('interactive',valid.matches)
 const d=min(devicePixelRatio||1,2)
 w=c.clientWidth;h=c.clientHeight
 c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)
 schedule()
}
const range=()=>max(1,track.offsetHeight-pin.offsetHeight)
btns.forEach((button,i)=>button.onclick=()=>{
 const top=scrollY+track.getBoundingClientRect().top+range()*i/3
 scrollTo({top,behavior:motion.matches?'instant':'smooth'})
})
pin.addEventListener('pointermove',e=>{
 if(motion.matches)return
 mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5
})
function schedule(){
 if(!raf&&valid.matches&&visible&&!document.hidden&&!dialog.open)raf=requestAnimationFrame(draw)
}
function draw(t){
 raf=0
 if(!visible||!valid.matches||dialog.open||!w||!h)return
 const calm=motion.matches
 if(!calm&&t-prev<30){schedule();return}
 const goal=max(0,min(3,-track.getBoundingClientRect().top/range()*3))
 now=calm?Math.round(goal):now+(goal-now)*(1-Math.exp(-min(90,t-prev)/115))
 prev=t
 const step=Math.round(now)
 if(last!==step){
  last=step
  arts.forEach((a,i)=>a.classList.toggle('on',i===step))
  btns.forEach((b,i)=>b.setAttribute('aria-current',String(i===step)))
 }
 if(calm)t=0
 const i=min(2,now|0),raw=max(0,min(1,(now-i-.22)/.56)),f=raw*raw*(3-2*raw),burst=sin(f*Math.PI)
 const arrow=i===2?f:0,spin=t/4000,phone=innerWidth<=760
 const ry=(.55*sin(spin)+mx*.65+.45)*(1-arrow),rx=(.52+my*.4)*(1-arrow*.8)
 const cx=w*.5,cy=h*.5,R=min(w*.32,h*.35)*(1-.13*burst)
 const nudge=sin(t/330)*10*arrow
 g.clearRect(0,0,w,h)
 const grad=g.createLinearGradient(cx-R,cy-R,cx+R,cy+R)
 grad.addColorStop(0,'#6579eb');grad.addColorStop(.47,'#009e80');grad.addColorStop(1,'#3fe9a0')
 g.strokeStyle=g.fillStyle=grad;g.lineWidth=1.35
 for(let s=0;s<S;s++){
  g.beginPath();let head;
  for(let k=0;k<P;k++){
   const a=pts[i][s][k],b=pts[i+1][s][k],e=1+burst*(.36+.36*sin(s*7+k*.4));
   let x=(a[0]+(b[0]-a[0])*f)*e,y=(a[1]+(b[1]-a[1])*f)*e,z=(a[2]+(b[2]-a[2])*f)*e;
   if(arrow){const q=sin(spin)*arrow,yy=y*cos(q)-z*sin(q);z=y*sin(q)+z*cos(q);y=yy}
   let X=x*cos(ry)+z*sin(ry),Z=z*cos(ry)-x*sin(ry),Y=y*cos(rx)-Z*sin(rx);Z=y*sin(rx)+Z*cos(rx);
   if(arrow>.01){const turn=arrow*(phone?Math.PI/2:Math.PI),xx=X*cos(turn)-Y*sin(turn);Y=X*sin(turn)+Y*cos(turn);X=xx}
   const m=4/(4+Z),px=cx+X*R*m-(phone?0:nudge),py=cy+Y*R*m+(phone?nudge:0);
   k?g.lineTo(px,py):g.moveTo(px,py);
   if(k===(s*3+(t/60|0))%P)head=[px,py,m];
  }
  g.globalAlpha=.68;g.stroke();g.globalAlpha=1;
  if(head){g.beginPath();g.arc(head[0],head[1],2.4*head[2],0,TAU);g.fill()}
 }
 if(!calm)schedule()
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(pin)
new ResizeObserver(size).observe(c)
valid.addEventListener('change',size)
motion.addEventListener('change',schedule)
addEventListener('scroll',schedule,{passive:true})
document.addEventListener('visibilitychange',schedule)
dialog.addEventListener('close',schedule)
size()
}
processJourney()
