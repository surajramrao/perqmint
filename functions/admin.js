import {istDay,previousDay,authenticated,authFailure,json,noCache} from '../lib/analytics.mjs';
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Perqmint Analytics</title><link rel="stylesheet" href="/analytics-admin.css"><script defer src="/analytics-admin.js"></script></head><body><main><header><div><img src="/mark.svg" alt="" width="40" height="40"><div><h1>Perqmint Analytics</h1><p>Visitor overview · India time</p></div></div><button id="refresh" type="button">Refresh data</button></header><p id="owner" role="status"></p><nav aria-label="Date range"><button data-range="today" aria-pressed="true">Today</button><button data-range="week" aria-pressed="false">Last 7 days</button><button data-range="month" aria-pressed="false">Last 30 days</button></nav><p id="status" role="status">Loading live data…</p><section class="metrics" aria-label="Traffic summary"><article><span>Visitors</span><strong id="unique">—</strong><small>Distinct browsers in this period</small></article><article><span>Page views</span><strong id="views">—</strong><small>Tracked page loads</small></article><article><span>Returning browsers</span><strong id="returning">—</strong><small>Seen on different days</small></article><article><span>Enquiries submitted</span><strong id="submits">—</strong><small>Confirmed on website</small></article><article><span>Enquiry opens</span><strong id="opens">—</strong><small>Consultation form opened</small></article><article><span>Active recently</span><strong id="active">—</strong><small>Seen in last 5 minutes</small></article></section><section class="chart"><div class="section-head"><h2>Daily visitors</h2><button id="export" type="button" disabled>Export CSV</button></div><div id="daily" role="img" aria-label="Daily visitors chart"></div></section><div class="breakdowns"><section><h2>Traffic sources</h2><div id="sources"></div><p>First source each day. A browser can appear on multiple days.</p></section><section><h2>Devices</h2><div id="devices"></div></section><section><h2>Countries</h2><div id="countries"></div></section><section><h2>Page views by page</h2><div id="pages"></div></section></div><footer>Visitors are estimated from browser IDs. Devices and countries count each browser once per day. Some visitors block analytics. No raw IPs or personal contact details are stored. Detailed records cover up to 90 days. <a href="/analytics-privacy.html">Privacy</a></footer></main></body></html>`;
export async function report(db,range,now=Date.now()){
 const today=istDay(now), days={today:1,week:7,month:30}[range]||1,start=previousDay(today,days-1);
 const retention=previousDay(today,89);
 // Also expire on owner access, even if no new visitor has arrived.
 await db.prepare('DELETE FROM analytics_visitor_days WHERE day < ?').bind(retention).run();
 const sql=[
  ['SELECT COUNT(DISTINCT visitor) AS unique_browsers,COALESCE(SUM(pageviews),0) AS pageviews,COALESCE(SUM(enquiry_opens),0) AS opens,COALESCE(SUM(enquiry_submits),0) AS submits,COALESCE(SUM(home_views),0) AS home,COALESCE(SUM(guide_views),0) AS guide FROM analytics_visitor_days WHERE day BETWEEN ? AND ?',[start,today]],
  ['SELECT COUNT(*) AS returning_count FROM (SELECT visitor FROM analytics_visitor_days WHERE day BETWEEN ? AND ? GROUP BY visitor HAVING COUNT(DISTINCT day)>1 AND MAX(day)>=?)',[retention,today,start]],
  ['SELECT COUNT(DISTINCT visitor) AS active FROM analytics_visitor_days WHERE day>=? AND last_at>=?',[previousDay(today,1),now-300000]],
  ['SELECT day,COUNT(DISTINCT visitor) AS visitors,SUM(pageviews) AS views,SUM(enquiry_submits) AS enquiries FROM analytics_visitor_days WHERE day BETWEEN ? AND ? GROUP BY day ORDER BY day',[start,today]],
  ['SELECT source AS label,COUNT(*) AS count FROM analytics_visitor_days WHERE day BETWEEN ? AND ? GROUP BY source ORDER BY count DESC',[start,today]],
  ['SELECT device AS label,COUNT(*) AS count FROM analytics_visitor_days WHERE day BETWEEN ? AND ? GROUP BY device ORDER BY count DESC',[start,today]],
  ['SELECT country AS label,COUNT(*) AS count FROM analytics_visitor_days WHERE day BETWEEN ? AND ? GROUP BY country ORDER BY count DESC LIMIT 12',[start,today]]
 ];
 const r=await db.batch(sql.map(([q,v])=>db.prepare(q).bind(...v)));
 const m=r[0].results[0], observed=new Map(r[3].results.map(row=>[row.day,row]));
 const daily=Array.from({length:days},(_,i)=>{const day=previousDay(today,days-1-i);return observed.get(day)||{day,visitors:0,views:0,enquiries:0};});
 return {start,end:today,unique:m.unique_browsers,views:m.pageviews,opens:m.opens,submits:m.submits,returning:r[1].results[0].returning_count,active:r[2].results[0].active,daily,sources:r[4].results,devices:r[5].results,countries:r[6].results,pages:[{label:'Homepage',count:m.home},{label:'Business guide',count:m.guide}]};
}
export async function onRequestGet({request,env}){
 if(!await authenticated(request,env))return authFailure(env);
 const url=new URL(request.url);
 if(url.searchParams.get('format')==='json'){
  const range=url.searchParams.get('range')||'today';
  if(!['today','week','month'].includes(range))return json({error:'Invalid date range'},400);
  if(!env.ANALYTICS_DB)return json({error:'Analytics database is not connected'},503);
  try{return json(await report(env.ANALYTICS_DB,range));}catch{return json({error:'Analytics temporarily unavailable'},503);}
 }
 return new Response(html,{headers:{...noCache,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"}});
}
