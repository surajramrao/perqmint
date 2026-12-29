const reduced=matchMedia('(prefers-reduced-motion: reduce)')
export function ticket($,dialog){
 const page=document.createElement('div')
 page.className='paper'
 const ticket=document.createElement('div')
 ticket.className='flight'
 ticket.innerHTML=`<div class="kicker"><svg><use href="#spark"/></svg>Perqmint</div>
 <svg class="route" aria-hidden="true" viewBox="0 0 300 230"><path d="M-10 198C154 190 98 69 39 142S143 265 191 93" stroke-dasharray="4 6" stroke="#cbffee"/></svg>
 <div class="jet" aria-hidden="true">
 <svg viewBox="0 0 240 218">
 <defs><linearGradient id="wing" x2=".35" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#80ffd0"/></linearGradient></defs>
 <path d="M12 90L228 11L87 120Z" fill="url(#wing)"/>
 <path d="M87 120L228 11L112 139L93 207Z" fill="#00ac88"/>
 <path d="M93 207L112 139L149 161Z" fill="#026254"/>
 <path d="M112 139L228 11L183 186Z" fill="url(#wing)"/>
 </svg></div><div class="tagline"></div>`
 const title=$('#title')
 $('dialog .kicker').remove()
 ticket.querySelector('.kicker').after(title)
 while(dialog.children.length>1)page.append(dialog.children[1])
 dialog.append(ticket,page)
 const tag=ticket.querySelector('.tagline'),jet=$('.jet')
 function update(){
  tag.textContent=$('#type').selectedIndex?$('#type').value:$('#service').selectedIndex?$('#service').value:'Free consultation'
  if(!reduced.matches&&dialog.open)jet.animate([{scale:'1',rotate:'0deg'},{scale:'1.14',rotate:'-9deg'},{scale:'1',rotate:'0deg'}],{duration:460})
 }
 dialog.addEventListener('change',update)
 dialog.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType==='touch')return
  const rect=dialog.getBoundingClientRect()
  jet.style.translate=((e.clientX-rect.left)/rect.width-.5)*38+'px '+((e.clientY-rect.top)/rect.height-.5)*38+'px'
 })
 // Guide the plane with a finger without blocking vertical scrolling.
 ticket.onpointermove=e=>{
  if(reduced.matches||e.pointerType!=='touch')return
  const rect=ticket.getBoundingClientRect()
  jet.style.translate=(e.clientX-rect.left-rect.width*.75)*.65+'px 0'
 }
 ticket.onpointerup=ticket.onpointercancel=dialog.onpointerleave=()=>jet.style.translate='0px 0px'
 let origin
 document.addEventListener('click',e=>{
  origin=e.target.closest('button')?.getBoundingClientRect()
 },true)
 return ()=>{
  update()
  dialog.showModal()
  dialog.scrollTop=0
  if(reduced.matches)return
  const x=origin?origin.left+origin.width/2-innerWidth/2:0
  const y=origin?origin.top+origin.height/2-innerHeight/2:80
  const ease='cubic-bezier(.19,1,.22,1)'
  dialog.animate([{opacity:0,transform:'translate('+x+'px,'+y+'px) scale(.14) rotate(-9deg)',borderRadius:'100px'},{opacity:1,transform:'none'}],{duration:650,easing:ease})
  page.animate([{transform:innerWidth>720?'perspective(980px) rotateY(-79deg)':'perspective(980px) rotateX(-72deg)',opacity:0},{transform:'none',opacity:1}],{duration:650,delay:105,easing:ease,fill:'backwards'})
  jet.animate([{transform:'translate(-180%,110%) scale(.18) rotate(30deg)'},{transform:'translate(8%,-6%) scale(1.1) rotate(-6deg)',offset:.72},{transform:'none'}],{duration:930,delay:90,fill:'backwards',easing:'ease-out'})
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

