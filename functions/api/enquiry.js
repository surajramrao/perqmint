// Only forward the fields shown in the consultation form.
const limits = {name:80, mobile:22, email:160, business:100, service:100, requirements:2000}
const respond = status => Response.json({received:status===200},{status,headers:{'Cache-Control':'no-store'}})

export async function onRequestPost({request}){
 const origin=new URL(request.url).origin
 if(request.headers.get('Origin')!==origin)return respond(403)
 if(request.headers.get('Content-Type')?.split(';')[0]!=='application/json')return respond(415)
 if(Number(request.headers.get('Content-Length'))>12000)return respond(413)
 let data
 try{
  const text=await request.text()
  if(text.length>12000)return respond(413)
  data=JSON.parse(text)
 }catch{return respond(400)}
 if(!data||data.website)return respond(400)
 for(const [key,max] of Object.entries(limits)){
  if(typeof data[key]!=='string'||!data[key].trim()||data[key].length>max)return respond(400)
  data[key]=data[key].trim()
  if(key!=='requirements'&&/[\r\n]/.test(data[key]))return respond(400)
 }
 if(!/^\+?[0-9 ()-]+$/.test(data.mobile)||!/^\d{10,15}$/.test(data.mobile.replace(/\D/g,'')))return respond(400)
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))return respond(400)
 const company=data.company??''
 if(typeof company!=='string'||company.length>100||/[\r\n]/.test(company))return respond(400)
 const fields={
    ...(company.trim()?{'Business name':company.trim()}:{}),
    _subject:'Perqmint | New consultation enquiry',_template:'table',_url:origin+'/',
    name:data.name,email:data.email,Mobile:data.mobile,Business:data.business,
    Service:data.service,Requirements:data.requirements
   }
 // Let modern clients submit from the actual site origin after validation.
 if(request.headers.get('X-Enquiry-Mode')==='prepare'){
  return Response.json({fields},{headers:{'Cache-Control':'no-store'}})
 }
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),12000)
 try{
  const result=await fetch('https://formsubmit.co/ajax/surajatkari.work@gmail.com',{
   method:'POST',redirect:'error',signal:controller.signal,
   headers:{'Content-Type':'application/json',Accept:'application/json',Origin:origin,Referer:origin+'/'},
   body:JSON.stringify(fields)
  })
  if(!result.ok)return respond(502)
  const payload=await result.json()
  const accepted=payload.success===true||payload.success==='true'
  return respond(accepted&&!/activat|captcha|confirm your email/i.test(payload.message||'')?200:502)
 }catch{return respond(502)}
 finally{clearTimeout(timeout)}
}
