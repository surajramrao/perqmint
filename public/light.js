(()=>{
 const root=document.documentElement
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
   strip.setAttribute('aria-hidden','true')
   strip.innerHTML='<div>'+('<span>Websites</span><span>Apps</span><span>QR ordering</span><span>Online stores</span><span>Automation</span><span>Custom software</span>').repeat(3)+'</div>'
   $('#process').before(strip)
   band=strip.firstChild
  }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let frame
  function render(){
   frame=0
   const p=Math.max(0,Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight)))
   meter.style.transform='scaleX('+p+')'
   if(!hero)return
   const y=reduce.matches?0:Math.max(0,Math.min(1,scrollY/innerHeight))
   const distance=reduce.matches?0:Math.max(0,Math.min(1,(innerHeight-band.parentNode.getBoundingClientRect().top)/(innerHeight+band.offsetHeight)))
   wavesMove(y,distance)
  }
  function wavesMove(y,distance){
   $('.veil').style.transform='translate3d(0,'+(-20*y)+'%,0) rotate('+(-15*y)+'deg)'
   band.style.transform='translate3d('+(-distance*Math.min(880,innerWidth*.86))+'px,0,0)'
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
})()
