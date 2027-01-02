import * as T from 'three'

const compact=matchMedia('(max-width: 860px), (pointer: coarse)').matches

// A high dynamic range studio with long softboxes reflected in the edges.
function studio() {
  const w=compact?256:512,h=w/2, pixels=new Float32Array(w*h*4)
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){
    const u=x/w,v=y/h
    const soft=(c,s)=>Math.exp(-(((u-c)/s)**2))
    const l=.045+(.24+1.1*v)*(.5+.5*Math.cos(15*u))+
      5*soft(.08,.04)+7*soft(.48,.016)+3*soft(.72,.05)+
      4*Math.exp(-(((v-.73)/.077)**2)) + 2*soft(.92,.014)
    pixels.set([l*.86,l,l*.96,1],(y*w+x)*4)
  }
  const map=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.FloatType)
  map.mapping=T.EquirectangularReflectionMapping
  map.needsUpdate=true
  return map
}

function makeLoop(){
  // One rounded glass fin, swept around a tilted, twisting closed path.
  const outline=new T.Shape()
  const a=.86,b=.45,r=.185
  outline.moveTo(-a+r,-b)
  outline.lineTo(a-r,-b);outline.quadraticCurveTo(a,-b,a,-b+r)
  outline.lineTo(a,b-r);outline.quadraticCurveTo(a,b,a-r,b)
  outline.lineTo(-a+r,b);outline.quadraticCurveTo(-a,b,-a,b-r)
  outline.lineTo(-a,-b+r);outline.quadraticCurveTo(-a,-b,-a+r,-b)
  const g=new T.ExtrudeGeometry(outline,{depth:.041,bevelThickness:.017,bevelSize:.017,bevelSegments:2,curveSegments:6})
  g.center()
  const mat=new T.MeshPhysicalMaterial({metalness:.49,roughness:.17,clearcoat:.88,clearcoatRoughness:.11,
    emissive:0x004331,emissiveIntensity:.16,envMapIntensity:.72})
  const count=92, ring=new T.InstancedMesh(g,mat,count)
  const axis=new T.Vector3(0,0,1), p=new T.Object3D()
  for(let i=0;i<count;i++){
    const t=i/count*Math.PI*2
    const R=1.52+.075*Math.cos(3*t+.8)
    p.position.set(R*Math.cos(t),R*Math.sin(t),.35*Math.sin(2*t+.45))
    const tangent=new T.Vector3(-Math.sin(t),Math.cos(t),.46*Math.cos(2*t+.45)).normalize()
    const radial=new T.Vector3(Math.cos(t),Math.sin(t),0)
    p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(radial,tangent.clone().cross(radial),tangent))
    p.rotateOnAxis(axis,1.5*t+.4)
    p.updateMatrix()
    ring.setMatrixAt(i,p.matrix)
    const m=.5+.5*Math.sin(2*t-.58)
    const color=new T.Color('#00564b').lerp(new T.Color('#22dcaa'),m*m).lerp(new T.Color('#adffde'),Math.pow(m,6)*.85)
    ring.setColorAt(i,color)
  }
  ring.castShadow=ring.receiveShadow=true
  return ring
}
function start(){
  const area=document.querySelector('.art'), canvas=area.querySelector('canvas')
  const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})
  if(!ctx) return
  const renderer=new T.WebGLRenderer({canvas,context:ctx,alpha:true,antialias:true})
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-3,3,3,-3,.1,28)
  camera.position.z=10
  scene.environment=studio()
  const loop=makeLoop()
  scene.add(loop,new T.HemisphereLight(0xe0fff4,0x334541,.47))
  const light=new T.DirectionalLight(0xf5fffd,2.25)
  light.position.set(-3,6,4)
  light.castShadow=true
  light.shadow.mapSize.setScalar(compact?512:1024)
  Object.assign(light.shadow.camera,{left:-2.9,right:2.9,bottom:-2.9,top:2.9,near:.5,far:15})
  light.shadow.normalBias=.012
  scene.add(light)
  const rim=new T.DirectionalLight(0x85ffe2,1.8)
  rim.position.set(4,2,-2)
  scene.add(rim)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let stopped=reduced.matches,visible=true,t=0,last=0,yaw=0,pitch=0,drag=null,scroll=0,frame=0
  // View-space contact in world units, shared by all instanced fins.
  const point=new T.Vector3(),target=new T.Vector2()
  const night={value:0}
  let contact=false,spring=0,pressUntil=0
  loop.material.onBeforeCompile=shader=>{
    shader.uniforms.contactPoint={value:point}
    shader.uniforms.afterDark=night
    shader.vertexShader='uniform vec3 contactPoint; varying float proximity;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      vec4 mvPosition=modelViewMatrix * instanceMatrix * vec4(transformed,1.);
      vec2 delta=mvPosition.xy-contactPoint.xy;
      float dist=length(delta);
      proximity=contactPoint.z*(1.-smoothstep(.04,.91,dist));
      mvPosition.xy+=delta*(.58*proximity);
      mvPosition.z-=.36*proximity;
      gl_Position=projectionMatrix*mvPosition;
    `)
    shader.fragmentShader='uniform float afterDark; varying float proximity;\n'+shader.fragmentShader.replace('#include <colorspace_fragment>',`
      #include <colorspace_fragment>
      vec3 base=gl_FragColor.rgb;
      vec3 tint=mix(vec3(.04,1.,.81),vec3(.32,.52,1.),smoothstep(-.8,.65,normal.x)*.78);
      gl_FragColor.rgb=mix(base,base*tint,afterDark*.96)+proximity*vec3(.27,.12,.34);
    `)
  }
  function lighting(){
    night.value=document.documentElement.classList.contains('night')?1:0
    renderer.toneMappingExposure=night.value ? .79 : 1
    request()
  }
  new MutationObserver(lighting).observe(document.documentElement,{attributeFilter:['class']})
  lighting()
  function feel(e){
    if(!e.isPrimary)return
    const rect=canvas.getBoundingClientRect()
    target.set(((e.clientX-rect.left)/rect.width*2-1)*camera.right,(1-2*(e.clientY-rect.top)/rect.height)*camera.top)
    if(!contact&&point.z<.02)point.set(target.x,target.y,0)
    if(e.type==='pointerdown')pressUntil=performance.now()+180
    contact=true
    request()
  }
  canvas.addEventListener('pointerdown',feel)
  canvas.addEventListener('pointermove',feel)
  function release(){contact=false;request()}
  canvas.addEventListener('pointerleave',release)
  canvas.addEventListener('pointerup',release)
  canvas.addEventListener('pointercancel',release)
  addEventListener('blur',release)
  // Follow the same point on a glass fin as the visitor turns the loop.
  const pin=new T.Vector3(), projected=new T.Vector3(), fin=new T.Matrix4()
  let pinned=false
  function trackSprout(){
    if(!area.hasAttribute('data-sprout')){pinned=false;return}
    if(!pinned){
      let best=-Infinity
      for(let i=0;i<loop.count;i++){
        loop.getMatrixAt(i,fin)
        for(const dx of [-.75,.75]){
          for(const dy of [-.39,.39]){
            const corner=new T.Vector3(dx,dy,0).applyMatrix4(fin)
            projected.copy(corner).applyMatrix4(loop.matrixWorld)
            const score=projected.y+.18*projected.x+.13*projected.z
            if(score>best){best=score;pin.copy(corner)}
          }
        }
      }
      pinned=true
    }
    projected.copy(pin).applyMatrix4(loop.matrixWorld).project(camera)
    canvas.dispatchEvent(new CustomEvent('finpoint',{detail:{
      x:(1+projected.x)/2,y:(1-projected.y)/2
    }}))
  }
  let glide=0
  function paint(now=0){
    frame=0
    if(!visible || document.hidden || dialog?.open || area.hasAttribute("data-painting")) return
    if(!stopped&&!drag)t+=Math.min(50,now-last)*.001
    const dt=Math.max(.001,Math.min(.033,(now-last)*.001))
    if(!drag&&glide){
      yaw+=glide*dt
      glide*=Math.exp(-6*dt)
      if(Math.abs(glide)<.015)glide=0
    }
    const blend=1-Math.exp(-dt*26)
    point.x+=(target.x-point.x)*blend
    point.y+=(target.y-point.y)*blend
    const goal=(contact||now<pressUntil)?(reduced.matches ? .35 : 1):0
    spring=(spring+(goal-point.z)*360*dt)*Math.exp(-dt*19)
    point.z+=spring*dt
    if(Math.abs(point.z-goal)+Math.abs(spring)<.003){point.z=goal;spring=0}
    last=now
    loop.rotation.set(.42+pitch+.11*Math.sin(t*.51)+scroll*.7,-.49+yaw+.12*Math.sin(t*.43),.49+.12*t+scroll*.48,'YXZ')
    loop.position.y=.06*Math.sin(t*1.2)+.04
    renderer.render(scene,camera)
    trackSprout()
    area.classList.add('rendered')
    if(glide||now<pressUntil||(!stopped&&!drag)||point.z!==goal||(contact&&Math.hypot(target.x-point.x,target.y-point.y)>.003)) request()
  }
  function request(){if(!frame)frame=requestAnimationFrame(paint)}
  const resize=()=>{
    const w=canvas.clientWidth,h=canvas.clientHeight,asp=w/h
    if(!w||!h)return
    const size=Math.max(2.65,2.65/asp)
    Object.assign(camera,{left:-size*asp,right:size*asp,top:size,bottom:-size})
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,compact?1.4:1.75,1250/w))
    renderer.setSize(w,h,false)
    request()
  }
  new MutationObserver(request).observe(area,{attributeFilter:['data-painting','data-sprout']})
  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(canvas)
  const dialog=document.querySelector('dialog')
  dialog?.addEventListener('close',request)
  document.addEventListener('visibilitychange',request)
  addEventListener('scroll',()=>{if(contact&&!drag)release();if(!stopped){scroll=Math.min(1,scrollY/innerHeight);request()}},{passive:true})
  canvas.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0 || drag)return
    glide=0
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch}
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10)return
    const speed=e.pointerType==='touch' ? .009 : .006
    yaw=drag.yaw+(e.clientX-drag.x)*speed
    pitch=drag.pitch+(e.clientY-drag.y)*speed
    request()
  }
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(drag?.id===e.pointerId){drag=null;request()}
  }
  // Keep the thumb below the model. The highlight traces the same horizontal
  // position across the glass while vertical swipes still scroll the page.
  const pad=area.querySelector('.turnPad')
  function illuminate(e){
    const r=pad.getBoundingClientRect()
    const u=Math.max(-1,Math.min(1,2*(e.clientX-r.left)/r.width-1))
    target.set(u*camera.right*.78,Math.cos(3*u)*camera.top*.38)
    if(!contact)point.set(target.x,target.y,0)
    contact=true
    request()
  }
  pad.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||drag)return
    glide=0
    drag={id:e.pointerId,x:e.clientX,last:e.clientX,at:e.timeStamp,yaw,velocity:0,gain:Math.PI*1.3/pad.clientWidth}
    pad.setPointerCapture(e.pointerId)
    illuminate(e)
  }
  pad.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return
    const dx=e.clientX-drag.last
    const speed=dx*drag.gain*1000/Math.max(8,e.timeStamp-drag.at)
    drag.velocity=.58*drag.velocity+.42*Math.max(-7,Math.min(7,speed))
    drag.last=e.clientX
    drag.at=e.timeStamp
    yaw=drag.yaw+(e.clientX-drag.x)*drag.gain
    illuminate(e)
  }
  pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
    if(drag?.id!==e.pointerId)return
    glide=e.type==='pointerup'&&!stopped&&e.timeStamp-drag.at<85?drag.velocity:0
    drag=null
    release()
  }
  canvas.onkeydown=e=>{
    if(e.key===' '){e.preventDefault();stopped=!stopped;glide=0;request()}
    if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.18:.18;request()}
  }
  reduced.onchange=()=>{stopped=reduced.matches;glide=0;request()}
  canvas.addEventListener('webglcontextlost',()=>{area.classList.remove('rendered');visible=false})
  canvas.addEventListener('webglcontextrestored',()=>{visible=true;request()})
  resize()
}
// Keep shader compilation out of the logo transition and enquiry flow.
const heroArt=document.querySelector('.art')
const modal=document.querySelector('dialog')
let started=false
function boot(){
  if(started || modal?.open || document.hidden || document.documentElement.matches('.pq-pending,.pq-opening'))return
  const bounds=heroArt.getBoundingClientRect()
  if(bounds.top>=innerHeight || bounds.bottom<=0)return
  started=true
  watch.disconnect()
  opening.disconnect()
  modal?.removeEventListener('close',queueBoot)
  document.removeEventListener('visibilitychange',queueBoot)
  try { start() } catch { heroArt.classList.remove('rendered') }
}
let timer
function queueBoot(){
  clearTimeout(timer)
  timer=setTimeout(boot,compact?350:50)
}
const opening=new MutationObserver(queueBoot)
opening.observe(document.documentElement,{attributeFilter:['class']})
const watch=new IntersectionObserver(queueBoot)
watch.observe(heroArt)
modal?.addEventListener('close',queueBoot)
document.addEventListener('visibilitychange',queueBoot)
queueBoot()
