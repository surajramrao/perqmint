const reduced=matchMedia('(prefers-reduced-motion: reduce)')

// Original concept screens. Only the business name is mirrored into these previews.
const concepts=[
 ['Sales overview','#c1f9db','#065346',`<path fill="#71e6ad" d="M0 64L0 49 18 42 34 46 55 26 81 35 100 12 114 15 140 1V64Z"/><path d="M0 49 18 42 34 46 55 26 81 35 100 12 114 15 140 1" stroke="#007764" stroke-width="3" fill="none"/><circle cx="100" cy="12" r="5" fill="white" stroke="#005747" stroke-width="2"/><text x="6" y="19" font-size="15">₹86,420</text>`],
 ['Book a stay','#ffe6bc','#553733',`<circle fill="#ff8a58" cx="95" cy="28" r="21"/><path fill="#e9a273" d="M0 35L27 16 70 51 129 25 140 30V64H0"/><path fill="#34685d" d="M0 55L38 40 95 56 140 35V64H0"/><path fill="#fffbde" d="M41 54V32l29-18 30 18v22"/><path d="M35 34L70 11 105 34" stroke="#583932" stroke-width="5" fill="none"/><path d="M52 54V34H89V54"/><path stroke="#fee9a9" d="M63 34V54M76 34V54"/>`],
 ['Appointments','#ebe5ff','#4c3892',`<text x="10" y="16" font-size="11">December</text>${[8,9,10,11,12].map((n,i)=>`<rect x="${9+i*25}" y="25" rx="7" width="22" height="29" fill="${i===2?'#6b4adf':'white'}"/><text x="${20+i*25}" y="43" text-anchor="middle" font-size="10" fill="${i===2?'white':'#382273'}">${n}</text>`).join('')}`],
 ['Order coffee','#ffd4aa','#552316',`<ellipse fill="#c5815e" cx="76" cy="36" rx="32" ry="26"/><circle cx="69" cy="31" r="31" fill="#fff4df"/><rect x="87" y="26" width="20" height="10" rx="5" fill="white"/><circle cx="69" cy="31" r="24" fill="#a64f26" stroke="white" stroke-width="4"/><path fill="#fff7d8" d="M69 48C64 40 47 36 51 22Q51 32 65 34C59 31 51 19 58 20Q61 28 67 29C55 10 83 10 71 29Q77 28 80 20C87 19 79 31 73 34Q87 32 87 22C91 36 74 40 69 48"/><path d="M69 24V48" stroke="#a64f26" fill="none"/>`],
 ['Shop the drop','#c5f85c','#173524',`<ellipse cx="73" cy="56" rx="41" ry="4" fill="#597a3d" opacity=".35"/><g transform="rotate(-13 70 35)"><path d="M24 39Q33 36 56 22L61 10 75 19Q88 27 100 14L114 40 110 50H23Z" fill="#faffef" stroke="#244a39" stroke-width="2"/><path d="M23 42Q50 49 77 38L113 36 110 48Q98 44 79 49T23 47Z" fill="#1f4541"/><path d="M77 36L91 24 101 22 89 35" fill="#6ac469"/><path d="M51 25L64 31M57 21L69 27M63 17L74 23" stroke="#244a39" stroke-width="3"/></g>`],
 ['Track delivery','#d9f8f1','#006557',`<path stroke="#fff" stroke-width="8" d="M0 19L140 44M25 0L9 65M99 0L86 65M0 54L140 8"/><path stroke="#008f77" stroke-width="3" fill="none" d="M24 49L49 20 74 38 106 20"/><circle cx="24" cy="49" r="5"/><path d="M105 34Q85 6 105 6T105 34" fill="#ff7047"/><circle cx="105" cy="15" r="4" fill="white"/>`],
 ['Fresh groceries','#f9edaf','#47551c',`<g fill="#ff8932"><circle cx="53" cy="34" r="21"/><circle cx="89" cy="36" r="20"/><circle fill="#ffb531" cx="71" cy="42" r="20"/></g><path d="M72 23Q38 24 46 4Q70 2 72 23M74 23Q75 2 99 5Q93 24 74 23" fill="#348844"/>`],
 ['Stock levels','#dedaff','#40269d',Array.from({length:10},(_,i)=>`<rect x="${i*13+7}" y="${52-[14,22,18,36,25,34,30,42,38,46][i]}" width="9" height="${[14,22,18,36,25,34,30,42,38,46][i]}" rx="3" fill="${i===9?'#311672':'#947bf0'}"/>`).join('')],
 ['Loyalty pass','#a4f5ce','#005c47',`<rect x="23" y="5" width="94" height="54" rx="9"/><text fill="#baffe0" x="32" y="27" font-size="14">850 pts</text>${[0,1,2,3,4,5].map(i=>`<circle cx="${37+i*13}" cy="43" r="5" fill="${i<4?'#bbff73':'#408271'}"/>`).join('')}`]
]
function screens(){
 return concepts.map(([label,bg,ink,art])=>`<div class="sample">
  <div class="miniTop"><i></i><b class="brandName"></b><span>≡</span></div>
  <svg viewBox="0 0 140 64" style="background:${bg};color:${ink}" aria-hidden="true">${art}</svg>
  <div class="miniFoot">${label}<i>↗</i></div>
 </div>`).join('')
}
export function ticket($,dialog){
 const preview=$('.preview'),wall=$('.wall'),optics=$('.optics'),rush=$('.rush')
 const form=$('#enquiry'),company=form.elements.namedItem('company')
 const pitch=$('.pitch'),original=pitch.innerHTML,bar=$('.track i'),value=$('.readout b')
 wall.innerHTML=screens()
 const lenses=[-1,1].map(direction=>{
  const rim=document.createElement('div')
  rim.className='lens'
  const copy=wall.cloneNode(true)
  copy.className='sharp'
  rim.append(copy)
  optics.append(rim)
  return {rim,copy,direction}
 })
 const names=dialog.querySelectorAll('.brandName')
 let lastName,frame,width,height,diameter,x=0,y=0,target,prev=0
 function focus(name,amount){
  const label=name.trim()||'Your business'
  if(label!==lastName){
   names.forEach(el=>el.textContent=label)
   lastName=label
  }
  value.textContent=amount+'%'
  bar.style.width=amount+'%'
  wall.style.filter='blur('+((100-amount)*.043)+'px)'
  wall.style.opacity=.45+amount*.0055
 }
 function update(){
  if(!dialog.open||form.hidden)return
  const inputs=['name','mobile','email','requirements']
  let score=10
  for(const key of inputs){
   const el=form.elements.namedItem(key)
   if(el.value.trim()&&el.validity.valid&&(key!=='mobile'||/^\d{10,15}$/.test(el.value.replace(/\D/g,''))))score+=12
  }
  if(company.value.trim())score+=18
  for(const el of [$('#type'),$('#service')])if(el.selectedIndex>0)score+=9
  focus(company.value,score)
 }
 function measure(){
  width=preview.clientWidth
  height=preview.clientHeight
  diameter=Math.floor(Math.min(width*.405,height*.84))
  optics.style.setProperty('--size',diameter+'px')
  for(const {copy} of lenses){
   copy.style.width=width+'px'
   copy.style.height=height+'px'
  }
  position()
 }
 function position(){
  for(const {rim,copy,direction} of lenses){
   const left=(width-diameter)/2+direction*diameter*.512+x
   const top=(height-diameter)/2+y
   rim.style.transform='translate3d('+left+'px,'+top+'px,0)'
   const zoom=1.11
   const u=diameter/2-(left+diameter/2)*zoom
   const v=diameter/2-(top+diameter/2)*zoom
   copy.style.transform='translate3d('+u+'px,'+v+'px,0) scale('+zoom+')'
  }
 }
 function tick(t){
  if(!dialog.open||reduced.matches||form.hidden)return
  if(t-prev>26){
   const k=Math.min(1,(t-prev)/155)
   prev=t
   const tx=target?target[0]:Math.sin(t*.0011)*width*.052
   const ty=target?target[1]:Math.sin(t*.0015)*Math.min(height*.09,(height-diameter)*.28)
   x+=(tx-x)*k
   y+=(ty-y)*k
   position()
  }
  frame=requestAnimationFrame(tick)
 }
 function startMotion(){
  cancelAnimationFrame(frame)
  x=y=0;target=null;prev=0
  measure()
  if(!reduced.matches&&dialog.open&&!form.hidden)frame=requestAnimationFrame(tick)
 }
 new ResizeObserver(measure).observe(preview)
 preview.onpointermove=e=>{
  if(reduced.matches||form.hidden)return
  const rect=preview.getBoundingClientRect()
  target=[(e.clientX-rect.left-width/2)*.16,(e.clientY-rect.top-height/2)*Math.max(0,1-(diameter+24)/height)]
 }
 preview.onpointerleave=preview.onpointercancel=()=>target=null
 function clearRush(){rush.replaceChildren()}
 function burst(){
  clearRush()
  if(!dialog.open||reduced.matches)return
  const cards=[...wall.children]
  for(let i=0;i<16;i++){
   const card=cards[(i*5+3)%cards.length].cloneNode(true)
   const angle=i*2.4,dx=Math.cos(angle)*width*.86,dy=Math.sin(angle)*height*.94
   rush.append(card)
   const animation=card.animate([
    {opacity:0,transform:'translate(-50%,-50%) scale(.12)'},
    {opacity:1,offset:.22},
    {opacity:1,offset:.65},
    {opacity:0,transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) rotate('+(i%2?22:-22)+'deg) scale(2.3)'}
   ],{duration:760,delay:i*53,fill:'both',easing:'cubic-bezier(.45,0,.78,.46)'})
   animation.onfinish=()=>card.remove()
  }
 }
 form.addEventListener('input',update)
 form.addEventListener('change',update)
 dialog.addEventListener('delivered',e=>{
  cancelAnimationFrame(frame)
  focus(e.detail||'',100)
  pitch.textContent='Now they see '
  const highlight=document.createElement('em')
  highlight.textContent=(e.detail?.trim()||'your business')+'.'
  pitch.append(highlight)
  measure()
  burst()
 })
 dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);clearRush()})
 reduced.addEventListener('change',()=>{clearRush();if(dialog.open)startMotion()})
 return ()=>{
  clearRush()
  pitch.innerHTML=original
  dialog.showModal()
  dialog.scrollTop=0
  update()
  startMotion()
  if(reduced.matches)return
  dialog.animate([{opacity:0,transform:'translateY(14px) scale(.965)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
  optics.animate([{opacity:0,scale:1.26},{opacity:1,scale:1}],{duration:650,easing:'cubic-bezier(.16,1,.3,1)'})
 }
}
// Scatter small glass beads from the same palette as the sculpture.
export function wake(hero){
 let last=0,n=0
 function scatter(e){
  if(reduced.matches||e.target.closest('a,button,canvas')||performance.now()-last<42||n>17)return
  last=performance.now()
  const rect=hero.getBoundingClientRect()
  const x=e.clientX-rect.left,y=e.clientY-rect.top
  const bead=document.createElement('i')
  bead.className='orb wake'
  bead.setAttribute('aria-hidden','true')
  bead.style.left=x+'px'
  bead.style.top=y+'px'
  bead.style.width=(5+Math.random()*12)+'px'
  hero.append(bead)
  n++
  const dx=Math.random()*58-29
  bead.animate([{opacity:.3,transform:'scale(.2)'},{opacity:.9,transform:'translate('+dx*.3+'px,-13px)',offset:.25},{opacity:0,transform:'translate('+dx+'px,-65px) scale(.08)'}],{duration:670,easing:'ease-out'}).onfinish=()=>{bead.remove();n--}
 }
 hero.addEventListener('pointermove',scatter,{passive:true})
 hero.addEventListener('pointerdown',scatter,{passive:true})
}
