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
fill(type,['Other / tell us below',...names])
fill(service,['Help me choose',...groups.flatMap(g=>g[3].split('|'))])
function draft(){
 const message=['Hello Perqmint! I’d like to discuss a project.',type.selectedIndex?'Business: '+type.value:'','Service: '+service.value,$('#note').value.trim()].filter(Boolean).join('\n')
 $('#wa').href='https://wa.me/918669094204?text='+encodeURIComponent(message)
 $('#email').href='mailto:surajatkari.work@gmail.com?subject=Project%20enquiry&body='+encodeURIComponent(message)
}
wake($(".hero"))
const launch=ticket($,dialog)
function start(which='',business=''){
 if(which)service.value=which
 if(business)type.value=business
 draft();launch()
}
dialog.oninput=draft
dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()}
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

