import {SITE,istDay,sources,deviceType,hash,readSmall,json} from '../../lib/analytics.mjs';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EVENTS=['pageview','enquiry_open','enquiry_submit'];
export async function onRequestPost({request,env}){
 if(new URL(request.url).origin!==SITE||request.headers.get('Origin')!==SITE)return json({ok:false},403);
 if(request.headers.get('Sec-GPC')==='1'||request.headers.get('DNT')==='1')return new Response(null,{status:204});
 if(!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json'))return json({ok:false},415);
 if(/bot|crawler|spider|headless|preview|slurp/i.test(request.headers.get('User-Agent')||''))return new Response(null,{status:204});
 let event;try{event=await readSmall(request);}catch{return json({ok:false},400);}
 if(!event||typeof event.id!=='string'||!UUID.test(event.id)||!EVENTS.includes(event.type)||!['home','guide'].includes(event.page)||!sources.includes(event.source))return json({ok:false},400);
 if(!env.ANALYTICS_DB)return json({ok:false},503);
 const id=Array.from(await hash(event.id),b=>b.toString(16).padStart(2,'0')).join('');
 const now=Date.now(), day=istDay(now), device=deviceType(request.headers.get('User-Agent')||'');
 const country=/^[A-Z]{2}$/.test(request.cf?.country||'')?request.cf.country:'Unknown';
 const view=Number(event.type==='pageview'), open=Number(event.type==='enquiry_open'), submit=Number(event.type==='enquiry_submit');
 try{
  await env.ANALYTICS_DB.prepare(`INSERT INTO analytics_visitor_days(day,visitor,source,device,country,first_at,last_at,pageviews,home_views,guide_views,enquiry_opens,enquiry_submits)
 VALUES(?,?,?,?,?,?,?,?,?,?,?,?)
 ON CONFLICT(day,visitor) DO UPDATE SET
 last_at=MAX(last_at,excluded.last_at),
 pageviews=MIN(250,pageviews+excluded.pageviews),
 home_views=home_views+CASE WHEN pageviews<250 THEN excluded.home_views ELSE 0 END,
 guide_views=guide_views+CASE WHEN pageviews<250 THEN excluded.guide_views ELSE 0 END,
 enquiry_opens=MIN(50,enquiry_opens+excluded.enquiry_opens),
 enquiry_submits=MIN(20,enquiry_submits+excluded.enquiry_submits)
 WHERE (excluded.pageviews>0 AND pageviews<250) OR (excluded.enquiry_opens>0 AND enquiry_opens<50) OR (excluded.enquiry_submits>0 AND enquiry_submits<20)`).bind(day,id,event.source,device,country,now,now,view,view*Number(event.page==='home'),view*Number(event.page==='guide'),open,submit).run();
  return new Response(null,{status:204,headers:{'Cache-Control':'no-store'}});
 }catch{return json({ok:false},503);}
}
