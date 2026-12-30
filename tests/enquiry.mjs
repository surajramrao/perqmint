import assert from 'node:assert/strict'
import {onRequestPost} from '../functions/api/enquiry.js'
const origin='https://perqmint.pages.dev'
const data={name:'Test Owner',email:'test@example.com',mobile:'+91 98765 43210',business:'Café',service:'Website',requirements:'Menu in Marathi'}
const post=async(changes={},source=origin,mode="")=>onRequestPost({request:new Request(origin+'/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json',Origin:source,'X-Enquiry-Mode':mode},body:JSON.stringify({...data,...changes})})})
let attempts=0
globalThis.fetch=async(url,{body})=>{
 attempts++
 assert.equal(JSON.parse(body).Requirements,data.requirements)
 assert.equal(JSON.parse(body)._subject,'Perqmint | New consultation enquiry')
 return Response.json({success:'true',message:'Form submitted successfully'})
}
for(const bad of [{company:'x'.repeat(101)},{company:'a\nb'},{company:42},{website:'spam'},{email:'missing'},{mobile:'123'},{requirements:' '},{name:'x\nBcc: invalid'},{requirements:'a'.repeat(2001)}]){
 assert.equal((await post(bad)).status,400)
}
assert.equal((await post({},'https://example.com')).status,403)
const prepared=await post({_cc:'ignored',company:' Mint & Co ' },origin,'prepare')
assert.equal(prepared.headers.get('Cache-Control'),'no-store')
const {fields}=await prepared.json()
assert.equal(fields.Requirements,data.requirements)
assert.equal(fields._cc,undefined)
assert.equal(fields['Business name'],'Mint & Co')
assert.equal((await post({mobile:'123'},origin,'prepare')).status,400)
assert.equal(attempts,0)
assert.deepEqual(await (await post({_subject:'ignored'})).json(),{received:true})
assert.equal(attempts,1)
for(const result of [{success:false},{success:'true',message:'Please activate your form'},{}]){
 globalThis.fetch=async()=>Response.json(result)
 assert.equal((await post()).status,502)
}
globalThis.fetch=async()=>{throw Error('offline')}
assert.equal((await post()).status,502)
console.log('Enquiry validation and simulated delivery passed')
