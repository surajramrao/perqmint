export const SITE='https://perqmint.pages.dev';
export const DAY=86400000;
export const istDay=(ms=Date.now())=>new Date(ms+19800000).toISOString().slice(0,10);
export const previousDay=(date,days)=>new Date(Date.parse(date+'T00:00:00Z')-days*DAY).toISOString().slice(0,10);
export const noCache={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'};
export const sources=['Instagram','Google','Direct / unknown','Other social','Other search','Other website'];
export const devices=['Mobile','Desktop','Tablet','Unknown'];
export const json=(body,status=200,extra={})=>Response.json(body,{status,headers:{...noCache,...extra}});
export const deviceType=ua=>!ua?'Unknown':/ipad|tablet|Android(?!.*Mobile)/i.test(ua)?'Tablet':/mobile|iphone|ipod/i.test(ua)?'Mobile':'Desktop';
export const hash=async value=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)));
export async function authenticated(request,env){
 const key=env.PERQMINT_ANALYTICS_KEY;
 if(typeof key!=='string'||key.length<24)return false;
 const auth=request.headers.get('Authorization')||'';
 if(!auth.startsWith('Basic ')||auth.length>2048)return false;
 let raw;
 try{raw=new TextDecoder().decode(Uint8Array.from(atob(auth.slice(6)),c=>c.charCodeAt(0)));}catch{return false;}
 const colon=raw.indexOf(':');
 if(colon<0||raw.slice(0,colon)!=='owner')return false;
 const a=await hash(raw.slice(colon+1)),b=await hash(key);
 let diff=0; for(let i=0;i<a.length;i++)diff|=a[i]^b[i];
 return diff===0;
}
export const authFailure=env=>typeof env.PERQMINT_ANALYTICS_KEY!=='string'||env.PERQMINT_ANALYTICS_KEY.length<24
 ?new Response('The visitor dashboard is locked. The site owner needs to configure the analytics password and storage before viewing reports.',{status:503,headers:noCache})
 :new Response('Perqmint owner authentication required.',{status:401,headers:{...noCache,'WWW-Authenticate':'Basic realm="Perqmint Analytics", charset="UTF-8"'}});
export async function readSmall(request,limit=1024){
 if(Number(request.headers.get('Content-Length'))>limit)throw Error('too large');
 const reader=request.body?.getReader(); if(!reader)throw Error('missing body');
 const chunks=[]; let size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>limit){await reader.cancel();throw Error('too large');}chunks.push(value);}
 const bytes=new Uint8Array(size);let offset=0;
 for(const c of chunks){bytes.set(c,offset);offset+=c.length;}
 return JSON.parse(new TextDecoder().decode(bytes));
}
