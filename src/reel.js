import {miniature} from './miniatures.js'

// Each shot pairs an action with what changes on screen.
const stories={
 'Fashion & apparel':'fashion|Choose a jacket|Indigo · M|Find store stock|1 left · Central|Reserve for pickup|Stock held',
 'Plumbing & field services':'tools|Log a leaking tap|New job · 014|Assign a plumber|Ravi · 2 pm|Bill for parts and labour|₹650 invoiced',
 'Footwear':'shoe|Check a shoe size|UK 8 · Sold out|Locate another pair|West · 2 pairs|Request a transfer|Arrives Friday',
 'Electronics':'device|Scan serial number|Phone · A104|Check the warranty|In warranty|Create repair ticket|Assigned · 09',
 'Health & beauty':'beauty|Book a facial|Fri · 11 am|Log serum used|10 ml|Check stock|Reorder due',
 'Consumer goods':'bulk|Open dealer order|24 cartons|Reserve stock|Batch 07|Book dispatch|Van 03',
 'Lifestyle & home':'sofa|Choose upholstery|Sage linen|Reserve the sofa|Warehouse B|Arrange assembly|Tue · 10 am',
 'SaaS products':'device|Create workspace|Studio North|Invite teammates|5 seats|Activate billing|Pro · Monthly',

 'Cafés':'cup|Scan the table QR|Table 04|Order a cappuccino|Kitchen · 1 new|Pay at the counter|Paid · ₹160',
 'Restaurants':'dish|Order two thalis|Table 12|Send to the kitchen|2 × Veg thali|Split the bill|₹240 each',
 'Salons':'cut|Choose a stylist|Haircut · Riya|Pick a free slot|Sat · 4 PM|Get a reminder|In 30 min',
 'Schools':'school|Take attendance|Class 5B|Mark a student absent|1 absent|Notify the parent|Alert sent',
 'Hardware stores':'tools|Choose a box size|50 screws|Check the shelf|8 boxes left|Send a quote|4 boxes · ₹620',
 'Construction':'build|Log a site delivery|30 cement bags|Attach the invoice|₹11,400|Check the budget|62% spent',
 'Retail stores':'retail|Ring up a sale|2 tote bags|Sync the online store|6 left|Send the receipt|Paid · ₹780',
 'Coaching centres':'study|Play a lesson|Algebra · 04|Take a quick quiz|9 of 10 right|See what to revise|Factorisation',
 'Colleges':'college|Open the course list|Semester 2|Choose an elective|Design · 3 seats|See your timetable|Mon · 10 AM',
 'Bakeries':'cake|Choose a flavour|Strawberry|Set the cake size|1.5 kg|Book a pickup|Sat · 5 PM',
 'Grocery stores':'grocery|Fill the basket|8 items|Swap a sold-out item|Green apples|Choose delivery|6 to 7 PM',
 'Hotels':'hotel|Check availability|2 nights|Reserve the room|Deluxe · 204|Alert housekeeping|Ready by 2 PM',
 'Clinics':'clinic|Book a visit|Tue · 11 AM|Check in at reception|Token 08|Follow the queue|Next in line',
 'Pharmacies':'pills|Scan a batch|Lot B-310|Check expiry dates|30 days left|Flag it for review|Stock team',
 'Gyms':'gym|Choose a plan|3 months|Check in at the gym|Visit 12|Get a renewal alert|7 days left',
 'Spas':'spa|Pick a treatment|Massage · 1 hr|Match a room and time|Room 2 · 3 PM|Apply a package|2 visits left',
 'Real estate agencies':'homes|Enquire about a flat|2 BHK · Nagpur|Assign an agent|Lead · 024|Schedule a visit|Sun · 11 AM',
 'Manufacturers':'factory|Receive a work order|500 units|Reserve materials|Steel · 40 kg|Release to production|Line 03',
 'Wholesalers':'bulk|Open dealer pricing|₹450 per case|Check available credit|₹30,000|Issue an invoice|20 cases · ₹9,000',
 'Logistics companies':'truck|Assign a driver|Route 07|Track the parcel|1 stop away|Collect a signature|Delivered',
 'Auto workshops':'auto|Open a job card|Car · 042|Approve the estimate|₹3,500|Log the repair|Brake pads',
 'Fashion boutiques':'fashion|Choose size and colour|Lilac · M|Check both stores|Central · 2 left|Reserve for pickup|Held until 6',
 'Jewellery stores':'gem|Select a design|Solitaire|Choose the finish|Rose gold|Track the order|Ready to collect',
 'Travel agencies':'flight|Build the itinerary|Goa · 3 nights|Confirm flights|2 travellers|Collect a deposit|₹4,000 paid',
 'Event planners':'events|Send invitations|120 guests|Count replies|96 attending|Update the caterer|96 covers',
 'Professional services':'brief|Log an enquiry|New client|Send a proposal|Scope agreed|Collect the first fee|Milestone 01',
 'Farms':'farm|Plan the harvest|Oranges|Record the yield|200 kg|Log a buyer’s order|80 kg sold',
 'Furniture stores':'sofa|Choose a fabric|Mint velvet|Approve the quote|3 seater|Schedule assembly|Fri · 2 PM',
 'Fitness studios':'pass|Use a class pass|Yoga · 6 AM|Join the waiting list|Position 01|Grab an open spot|Mat 06',
 'Distributors':'depot|Take a field order|18 cartons|Check depot stock|42 available|Assign a delivery|Van 03',
 'Online businesses':'online|Add a bag to cart|Lilac tote|Pay with UPI|₹950 paid|Track dispatch|On the way',
 'Nonprofits':'help|Choose a cause|School meals|Make a donation|₹500|Receive a receipt|Receipt 034'
}
const hues=[264,185,161,220,310,32,178,202,160,22,310,220,183,36,154,241,216,345,121,29,196,173,222,154,165,210,36,177,200,264,272,211,328,175,117,159,220,28,268,344]
const clamp=n=>Math.max(0,Math.min(1,n))
const ease=n=>1-(1-clamp(n))**3
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const duration=8100
export function cinema($,industry){
 const article=$('#industries article')
 article.removeAttribute('aria-live')
 $('.counter').remove()
 const pane=$('.chooser>div')
 pane.prepend($('#industries h2'))
 pane.prepend($('#industries .kicker'))
 $('label[for="industry"]').textContent='Explore an example or tell us about your own work'
 pane.append($('article p'),$('[data-industry]'))
 article.innerHTML=`<div class="screen">
 <div class="planet"><div></div></div>
 <div class="satellites"></div>
 <div class="prop"></div>
 <div class="slip">
  <div class="sliphead"><img src="/mark.svg" width="18" height="21" alt=""><span></span><i></i></div>
  <strong></strong><div class="receipt"></div>
 </div>
 <div class="seal"><svg viewBox="0 0 32 32"><path d="M6 16l7 7 13-14" /></svg></div>
 <div class="shot"></div></div>
 <div class="filmbar"><h3 aria-live="polite"></h3><button class="replay" aria-label="Replay animation"><svg viewBox="0 0 24 24"><path d="M4 10a8.5 8.5 0 1 1 2 8M4 4v6h6"/></svg></button></div>
 <div class="scrub"><output aria-hidden="true">0:00</output><input type="range" min="0" max="8100" step="10" value="0" aria-label="Scrub business demo"><span>0:08</span></div>
 <div class="transcript"></div>`
 const prop=$('.prop'),slip=$('.slip'),stamp=$('.seal'),shot=$('.shot'),sky=$('.satellites'),bar=$('.scrub input'),stage=$('.screen'),planet=$('.planet')
 sky.innerHTML=Array.from({length:19},(_,i)=>'<i style="--i:'+i+';left:'+(7+i*47%87)+'%;top:'+(14+i*i*11%64)+'%"></i>').join('')
 let frame=0,start=0,clock=0,act=-1,story=[],drag=null,seen=false,playing=false
 const receipt=$('.receipt')
 // Decorative scan motif, with no embedded destination.
 const mosaic='<svg viewBox="0 0 21 21" aria-hidden="true">'+Array.from({length:441},(_,i)=>{
  const x=i%21,y=Math.floor(i/21),u=x>13?x-14:x,v=y>13?y-14:y
  const d=Math.max(Math.abs(u-3),Math.abs(v-3))
  const on=d<=3&&(x<7||y<7)?d!==2:(x*7+y*x+y*3)%11<5
  return on?'<rect x="'+x+'" y="'+y+'" width="1" height="1"/>':''
 }).join('')+'</svg>'
 function draw(ms){
  clock=Math.min(duration,Math.max(0,ms))
  const t=clock/2700,part=Math.min(2,Math.floor(t)),f=t-part
  if(act!==part){
   act=part
   shot.textContent=story[1+part*2]
   $('.sliphead span').textContent=['Step 01','Step 02','Result'][part]
   $('.slip strong').textContent=story[2+part*2]
   const qr=story[0]==='cup'&&part===0
   receipt.className='receipt state'+part+(qr?' qr':'')
   receipt.innerHTML=qr?mosaic:''
   bar.setAttribute('aria-valuetext',shot.textContent+' – '+$('.slip strong').textContent)
  }
  bar.value=clock
  bar.style.setProperty('--pos',clock/duration*100+'%')
  $('.scrub output').textContent='0:0'+Math.floor(clock/1000)
  const pop=ease(f*4.3),sweep=Math.sin(f*Math.PI),enter=ease(t*3.8),middle=ease((t-.88)*3)-ease((t-1.9)*3)
  receipt.style.setProperty('--scan',(50-49*Math.cos(f*12))+'%')
  receipt.style.setProperty('--reveal',100-100*ease(f*1.25)+'%')
  const finish=ease((t-2.1)*4),flare=Math.sin(finish*Math.PI)
  shot.style.transform='translateY('+(1-pop)*18+'px)'
  shot.style.opacity=.35+pop*.65
  prop.style.transform=`translate3d(${-12-105*(1-enter)-12*middle+finish*9}%,${4-6*sweep-28*(1-enter)}%,0) rotate(${-11+7*Math.sin(5*t)-38*(1-enter)}deg) scale(${.52+.52*enter-.29*middle+.065*flare})`
  // Stage the parts: assemble the object, lift the lid, steam or move by sector.
  const kind=story[0],art=prop.firstElementChild
  if(t<1||art.dataset.assembled!=='yes'){
   const parts=art.children
   for(let i=1;i<parts.length;i++){
    const lift=1-ease((t-i/parts.length*.21)*3.5)
    parts[i].style.transform=lift?'translateY('+(-100*lift)+'px) rotate('+lift*25+'deg)':''
    parts[i].style.opacity=1-lift
   }
   art.dataset.assembled=t>=1?'yes':'no'
  }
  if(kind==='cup'){
   art.lastElementChild.style.transform='translateY('+(-10*Math.sin(t*8))+'px)'
   art.lastElementChild.style.opacity=.56+.44*Math.sin(t*8)
  }else if(kind==='dish'||kind==='hotel'){
   art.style.transform='rotate('+Math.sin(t*18)*sweep*7+'deg)'
  }else if(['truck','depot','flight'].includes(kind)){
   art.style.transform='translate('+(-12+20*f)+'%,'+ (kind==='flight'?14-21*f:Math.sin(t*42)*.8)+'%)'
  }else if(['gym','cake','college','study','school','bulk','build','farm'].includes(kind)){
   art.style.transform='translateY('+(-5*sweep)+'%)'
  }else if(kind==='pass'||kind==='tools'||kind==='auto'){
   art.style.transform='rotate('+(-18+32*sweep)+'deg)'
  }
  slip.style.transform=`translate3d(${64*(1-enter)-19*middle+3*finish}%,${-12*sweep+13*(1-pop)-11*middle}%,0) perspective(480px) rotateY(${-16+17*middle+54*(1-pop)}deg) rotate(${9-12*middle-4*finish}deg) scale(${.95+.32*middle})`
  stamp.style.transform='rotate('+(finish-1)*120+'deg) scale('+(finish+.25*flare)+')'
  planet.style.transform='rotate('+(t*17)+'deg) scale('+(.84+.16*enter+.14*middle)+')'
  sky.style.transform='rotate('+t*18+'deg) scale('+(1+.17*flare)+')'
  article.style.setProperty('--light',(36+24*Math.sin(t*3))+'%')
 }
 function tick(now){
  frame=0
  draw(now-start)
  if(clock<duration && playing)frame=requestAnimationFrame(tick)
  else playing=false
 }
 function stop(){cancelAnimationFrame(frame);frame=0;playing=false}
 function play(from=0){
  stop()
  draw(from)
  if(motion.matches)return
  start=performance.now()-from
  playing=true
  frame=requestAnimationFrame(tick)
 }
 function select(user){
  stop()
  story=stories[industry.value].split('|')
  act=-1
  $('.filmbar h3').textContent=industry.value
  article.style.setProperty('--hue',hues[industry.selectedIndex])
  prop.innerHTML=miniature(story[0])
  $('.transcript').textContent=[1,3,5].map(i=>story[i]+' — '+story[i+1]).join('. ')
  draw(1550)
  if(user){
   seen=true
   if(article.getBoundingClientRect().bottom>innerHeight || article.getBoundingClientRect().top<0)
    article.scrollIntoView({block:'center',behavior:motion.matches?'instant':'smooth'})
   if(!motion.matches)play()
  }
 }
 new IntersectionObserver(([entry])=>{
  if(entry.intersectionRatio>.5&&!seen){seen=true;if(!motion.matches)play()}
  if(!entry.isIntersecting&&playing&&clock>500){stop();draw(duration)}
 },{threshold:[0,.5]}).observe(article)
 function labelReplay(){$('.replay').setAttribute('aria-label',motion.matches?'Next scene':'Replay animation')}
 labelReplay()
 motion.addEventListener('change',()=>{stop();draw(1550);labelReplay()})
 $('.replay').onclick=()=>motion.matches?draw(((act+1)%3+.45)*2700):play()
 bar.oninput=()=>{stop();draw(+bar.value)}
 stage.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  drag={x:e.clientX,id:e.pointerId,time:clock,moved:false}
  stage.setPointerCapture(e.pointerId)
 }
 stage.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.x
  if(Math.abs(dx)<4&&!drag.moved)return
  stop();drag.moved=true
  draw(drag.time+dx*duration/stage.clientWidth)
 }
 stage.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  if(!drag.moved){
   if(motion.matches)draw(((act+1)%3+.45)*2700)
   else if(playing)stop()
   else play(clock>=duration?0:clock)
  }else if(!motion.matches)play(clock)
  drag=null
 }
 stage.onpointercancel=()=>{drag=null}
 return select
}
