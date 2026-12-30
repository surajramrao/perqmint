(()=>{
 const root=document.documentElement
 // This script runs in the head, before the browser paints the page.
 if ((!location.hash || location.hash==='#top') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  root.classList.add('pq-pending')
  const release=()=>root.classList.remove('pq-pending')
  const fallback=setTimeout(release,8000)
  document.addEventListener('DOMContentLoaded',()=>{clearTimeout(fallback);release()},{once:true})
 }
 let button,timer,temporary
 function theme(){
  clearTimeout(timer)
  const now=new Date(),h=now.getHours(),night=h>=18||h<6
  const until=new Date(now)
  until.setHours(h<6?6:h<18?18:30,0,0,0)
  let choice
  try{
   const saved=JSON.parse(sessionStorage.getItem('pq-light'))
   if(saved?.until===+until)choice=saved.night
  }catch{}
  const dark=temporary?.until===+until?temporary.night:choice??night
  root.classList.toggle('night',dark)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#061829':'#edf9f4')
  if(button){
   button.title=button.ariaLabel=dark?'Switch to day mode':'Switch to night mode'
   button.setAttribute('aria-label',button.title)
   button.innerHTML=dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>':'<svg viewBox="0 0 24 24"><path d="M21 14a9 9 0 0 1-11-11A9.3 9.3 0 1 0 21 14Z"/></svg>'
   button.onclick=()=>{
    temporary={night:!dark,until:+until}
    try{sessionStorage.setItem('pq-light',JSON.stringify(temporary))}catch{}
    theme()
   }
  }
  timer=setTimeout(theme,Math.max(100,+until-Date.now()+20))
 }
 theme()
 addEventListener('pageshow',theme)
 document.addEventListener('visibilitychange',theme)
 document.addEventListener('DOMContentLoaded',()=>{
  const $=s=>document.querySelector(s)
  const meter=document.createElement('div')
  meter.className='reading'
  document.body.append(meter)
  const hero=$('.hero')
  let band
  if(hero){
   button=document.createElement('button')
   button.className='light-switch'
   $('.talk').after(button)
   theme()
   const waves=document.createElement('div')
   waves.className='veil'
   waves.setAttribute('aria-hidden','true')
   const strands=Array.from({length:32},(_,i)=>{
    const u=i/31
    return '<path d="M-50 '+(550-200*u)+' C390 '+(760-135*u)+' 442 '+(600-560*u)+' 775 '+(398-95*u)+' S1190 '+(760-960*u)+' 1540 '+(100+244*u)+'" opacity="'+(.17+.46*u)+'"/>'
   }).join('')
   waves.innerHTML='<svg viewBox="0 0 1440 720" preserveAspectRatio="none"><defs><linearGradient id="strand"><stop stop-color="#44fbd5" stop-opacity="0"/><stop offset=".46" stop-color="#21e6bf"/><stop offset=".68" stop-color="#bfffea"/><stop offset="1" stop-color="#9480ff"/></linearGradient></defs><g stroke="url(#strand)" stroke-width="1">'+strands+'</g></svg>'
   hero.prepend(waves)
   const strip=document.createElement('div')
   strip.className='ticker'
   strip.tabIndex=0;strip.setAttribute('role','region');strip.setAttribute('aria-label','Services. Swipe or use arrow keys to move. Tap or press space to stop or resume.')
   strip.innerHTML='<div>'+('<span>CRM</span><span>ERP</span><span>Mobile apps</span><span>Inventory</span><span>SaaS</span><span>E-commerce</span><span>LMS</span><span>Payments</span><span>Automation</span>').repeat(3)+'</div>'
   $('#process').before(strip)
   band=strip.firstChild
  }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  if(hero){conveyor(band.parentNode,band,reduce);detailsMotion()}
  let frame
  function render(){
   frame=0
   const p=Math.max(0,Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight)))
   meter.style.transform='scaleX('+p+')'
   if(!hero)return
   const y=reduce.matches?0:Math.max(0,Math.min(1,scrollY/innerHeight))
   wavesMove(y)
  }
  function wavesMove(y){
   $('.veil').style.transform='translate3d(0,'+(-20*y)+'%,0) rotate('+(-15*y)+'deg)'
   $('.one').style.translate=(y*60)+'px '+(-y*120)+'px'
   $('.two').style.translate=(-y*75)+'px '+(-y*220)+'px'
  }
  function update(){if(!frame)frame=requestAnimationFrame(render)}
  addEventListener('scroll',update,{passive:true})
  addEventListener('resize',update)
  reduce.addEventListener('change',update)
  new ResizeObserver(update).observe(document.body)
  render()
 })

// The span-to-span distance includes the flex gap, so the seam stays invisible.
function conveyor(strip,track,reduce){
 let period=0,x=0,v=0,grab=null,previous=0,visible=false,frame=0,paused=false
 function place(){
  if(!period)return
  x=(x%period+period)%period
  track.style.transform='translate3d('+-x+'px,0,0)'
 }
 function measure(){
  period=track.children[track.children.length/3].getBoundingClientRect().left-track.children[0].getBoundingClientRect().left
  place()
 }
 new ResizeObserver(measure).observe(track)
 function run(){
  if(!frame&&visible&&!grab&&!reduce.matches&&!paused&&!document.hidden)frame=requestAnimationFrame(move)
 }
 function move(time){
  frame=0
  if(grab||paused||!visible||reduce.matches)return
  const dt=Math.min(.05,(time-previous)/1000)
  previous=time
  x+=(42+v)*dt
  v*=Math.exp(-4*dt)
  place()
  run()
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(strip)
 document.addEventListener('visibilitychange',run)
 reduce.addEventListener('change',run)
 strip.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  strip.setPointerCapture(e.pointerId)
  grab={id:e.pointerId,x:e.clientX,time:e.timeStamp,moved:0}
  v=0
 }
 strip.onpointermove=e=>{
  if(e.pointerId!==grab?.id)return
  const delta=grab.x-e.clientX
  grab.moved+=Math.abs(delta)
  x+=delta
  v=Math.max(-950,Math.min(950,delta*1000/Math.max(12,e.timeStamp-grab.time)))
  grab.x=e.clientX;grab.time=e.timeStamp
  place()
 }
 strip.onpointercancel=strip.onlostpointercapture=strip.onpointerup=e=>{
  if(grab?.id!==e.pointerId)return
  if(e.type==='pointerup'&&grab.moved<4)paused=!paused
  else paused=false
  if(e.timeStamp-grab.time>90||grab.moved<4)v=0
  grab=null;run()
 }
 strip.onwheel=e=>{
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();x+=e.deltaX;place()}
 }
 strip.onkeydown=e=>{
  if(e.key===' '){e.preventDefault();paused=!paused;run()}
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();x+=e.key==='ArrowLeft'?-125:125;place()}
 }
}
function detailsMotion(){
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const forms=[
  many(20,i=>'<ellipse rx="74" ry="34" transform="rotate('+i*9+')" />'),
  many(14,i=>'<path transform="translate(0 '+(i*6-39)+')" d="M-90 0 0 -42 90 0 0 42Z"/>'),
  many(12,i=>'<ellipse rx="92" ry="29" transform="rotate('+(i*5-58)+')" />')+'<circle r="31" fill="url(#core)"/><circle cx="72" cy="-54" r="8" fill="#64ffd3"/>'
 ]
 document.querySelectorAll('.steps>div').forEach((el,i)=>{
  el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" class="model" viewBox="-140 -100 280 200"><defs><linearGradient id="wire'+i+'" x2="1" y2=".6"><stop stop-color="#9075ff"/><stop offset=".5" stop-color="#17b396"/><stop offset="1" stop-color="#49f9bc"/></linearGradient>'+(i===2?'<radialGradient id="core" cx=".3" cy=".2" r=".8"><stop stop-color="#edffea"/><stop offset=".35" stop-color="#34e9ba"/><stop offset="1" stop-color="#133f79"/></radialGradient>':'')+'</defs><g stroke="url(#wire'+i+')" stroke-width="1.35">'+forms[i]+'</g></svg>')
 })
 const sea=document.createElement('div')
 sea.className='tide'
 sea.setAttribute('aria-hidden','true')
 sea.innerHTML='<svg viewBox="0 0 1200 180" preserveAspectRatio="none"><defs><linearGradient id="surf"><stop stop-color="#7d6bff"/><stop offset=".52" stop-color="#45ffc6"/><stop offset="1" stop-color="#8ebdff"/></linearGradient></defs>'+many(2,k=>'<g stroke="url(#surf)">'+many(23,i=>'<path opacity="'+(.15+i*.023)+'" d="M-300 '+(100+i*3)+' Q-50 '+(i*6-60)+' 180 92 T660 '+(60+i*3)+' T1140 85 T1620 80"/>')+'</g>')+'</svg>'
 document.querySelector('footer .bottom').before(sea)
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('playing',e.isIntersecting)))
 document.querySelectorAll('.steps>div,.tide,#catalog details,#faq details').forEach(el=>{
  observer.observe(el)
  el.addEventListener('pointermove',e=>{
   const r=el.getBoundingClientRect()
   el.style.setProperty('--spot',(e.clientX-r.left)+'px')
   el.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*35+'deg')
  },{passive:true})
 })
}

})()
