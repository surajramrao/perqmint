import {cinema} from './reel.js'
import {ticket,wake} from './ticket.js'
const $=s=>document.querySelector(s)
const groups=[
 ['web','Websites & commerce','Websites','Business websites|Online stores|Customer portals|3D websites|Marketplace platforms'],
 ['app','Mobile & web apps','Mobile apps','Android apps|iOS apps|Progressive web apps|Booking systems|Delivery apps'],
 ['pay','Payments & billing','Payments','Payment integration|Point of sale|Recurring subscriptions|Invoicing|Payment reconciliation'],
 ['stock','Inventory & operations','Inventory','Inventory management|Warehouse management|Purchasing|Order management|ERP software'],
 ['crm','Customers & teams','CRM & LMS','Customer relationship management (CRM)|Learning management systems (LMS)|Staff attendance|Payroll software|Customer loyalty programs'],
 ['code','Custom software','Custom software','SaaS platforms|Workflow automation|Analytics dashboards|API integration|Cloud infrastructure|Custom business software']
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
fill(service,['Help me choose','Multiple services'])
for(const [key,title,,items] of groups){
 const group=document.createElement('optgroup')
 group.label=title
 group.dataset.area=key
 for(const item of items.split('|')){
  const label=item.includes('(CRM)')?'CRM · Customer management':item.includes('(LMS)')?'LMS · Online learning':item
  group.append(new Option(label,item))
 }
 service.append(group)
}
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
  send.querySelector('span').textContent='Send enquiry'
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


// Keep the process in normal document flow and run only while visible.
function cafeProcess(){
 const stage=$('.workSet')
 const shots=[...stage.querySelectorAll('.workShot')]
 const rows=[...document.querySelectorAll('.workList li')]
 let timer,visible=false,index=0
 function select(i){
  index=i
  shots.forEach((shot,j)=>{
   shot.classList.toggle('current',i===j)
   rows[j].classList.toggle('current',i===j)
  })
 }
 function sync(){
  clearInterval(timer)
  if(!visible||document.hidden||dialog.open)return
  select(0)
  timer=setInterval(()=>select((index+1)%shots.length),3000)
 }
 new IntersectionObserver(([entry])=>{
  visible=entry.intersectionRatio>=.25
  sync()
 },{threshold:[0,.25]}).observe(stage)
 document.addEventListener('visibilitychange',sync)
 new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']})
}
cafeProcess()
