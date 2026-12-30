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
concepts.push(['Order a cake','#ffd5c1','#712743',`<ellipse cx="70" cy="56" rx="53" ry="6" fill="#eb9a9f"/><path d="M32 24h76v29H32z" fill="#ad4553"/><path d="M32 36h76v6H32z" fill="#fff1c2"/><path d="M29 23q0-8 8-8h66q9 0 8 8v6q-6 8-12-1-9 12-17 1-9 9-17 0-12 10-18 0-12 9-18 0Z" fill="#fffaf3"/><circle cx="71" cy="12" r="8" fill="#cf2548"/><path d="M71 9q-4-8 10-9" fill="none" stroke="#557d44" stroke-width="3"/><path d="M34 15q2-15 14 0M87 15q9-17 16 0" fill="white"/>`])
// The control strip and the phone below are a self-contained illustration.
// Only the actual form in app.js has a network submission path.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const skyline=repeat(19,i=>{
 const h=62+(i*79)%138
 return `<g transform="translate(${i*31-19} ${234-h})">
  <path fill="#0d3f46" stroke="#22605f" d="M0 ${h}V0H29V${h}"/>
  <path fill="#082b39" d="M18 0H29V${h}H18Z"/>
  ${repeat(Math.floor(h/14),j=>`<path d="M5 ${10+j*14}h4m3 0h3" stroke="${(j*i+5)%7<2?'#7feae0':'#2a6770'}" stroke-width="4"/>`)}
 </g>`
})
const shop=`
 <g id="pq-shop">
 <path d="M235 286V114L273 98H482L515 120V286" fill="#153d46" stroke="#427a7e" stroke-width="2"/>
 <path d="M248 131H501V285H248Z" fill="#14282e"/>
 <rect x="252" y="112" width="246" height="50" rx="5" fill="#103d3d" stroke="#82ecce" stroke-width="2"/>
 <text x="375" y="144" text-anchor="middle" class="storyBrand" font-size="24" fill="#edffca"></text>
 <path d="M255 185H408V267H255ZM419 185H488V284H419Z" fill="url(#pq-window)"/>
 <path d="M331 184V269M455 185V281M255 247H407M261 219H400" stroke="#522f2d" stroke-width="4"/>
 <path d="M275 183v16m94-16v16m65-16v16" stroke="#272b31" stroke-width="2"/>
 ${[275,369,434].map(x=>`<path d="M${x-10} 203q10-20 20 0" fill="#224344"/><circle cx="${x}" cy="204" r="4" fill="#fffdba"/>`).join('')}
 ${repeat(6,i=>`<rect x="${262+i*24}" y="${228+i%3*4}" width="17" height="${17-i%3*4}" rx="3" fill="${['#fc754a','#96523f','#5b846e'][i%3]}"/>`)}
 <path d="M266 267L306 190h18l-40 77M374 267L404 209V239L389 267" fill="white" opacity=".22"/>
 ${repeat(10,i=>`<path d="M${249+i*25} 159h25l${(i-4)*2} 23q-13 17-27 0Z" fill="${i%2?'#def2bd':'#0d9b79'}"/>`)}
 <path d="M235 286H516" stroke="#ffde9d" stroke-width="3"/>
 <path d="M459 238v10" stroke="white" stroke-width="3"/>
 </g>`
const figure=`
 <g id="storyMan">
 <path fill="url(#pq-coat)" stroke="#64f6cc" stroke-width="2" d="M-24 365Q-21 261 52 237L109 226Q182 231 208 359Z"/>
 <path fill="#096258" d="M-2 288Q5 227 82 230L133 251Q49 245 24 304Z"/>
 <path fill="#ae533d" d="M76 183L64 241Q101 270 132 249L121 202Z"/>
 <path d="M47 226Q76 265 132 255L104 275 90 267Q34 269 25 237Z" fill="#51d9a9"/>
 <path d="M96 270L109 333M130 262L155 306" stroke="#f7ffdb" stroke-width="3"/>
 <g id="storyFace">
 <path fill="url(#pq-skin)" stroke="#ffc895" stroke-width="2" d="M61 136Q85 81 144 113L161 135 159 155 174 177Q176 182 161 184L157 207Q151 234 108 218L78 197Z"/>
 <path fill="#10232c" d="M83 182Q79 161 68 164L64 191Q47 184 46 154Q21 135 43 113Q38 87 70 91Q85 62 110 80Q147 57 154 86Q182 87 168 112Q156 133 122 119Q100 135 93 153L93 179Z"/>
 <path d="M42 116Q38 84 71 92Q88 66 111 81Q147 60 155 87Q177 88 170 104M59 129Q74 123 75 110M98 94Q113 78 135 90" stroke="#489587" stroke-width="3"/>
 <ellipse cx="76" cy="178" rx="14" ry="17" fill="#ec9060"/>
 <path d="M70 177Q74 168 81 179" stroke="#9d4632" stroke-width="3"/>
 <path d="M89 168Q99 202 121 198L142 185Q150 182 161 186L157 211Q150 239 110 218Q86 206 89 168" fill="#172731"/>
 <path d="M122 146Q137 137 150 143" stroke="#291f27" stroke-width="6"/>
 <g id="storyEye"><ellipse cx="142" cy="157" rx="9" ry="7" fill="#fff9e9"/><circle cx="146" cy="157" r="5" fill="#19202c"/><circle cx="147" cy="155" r="1.7" fill="white"/></g>
 <path d="M135 196L151 197" id="storySmile" stroke="#fff1d9" stroke-width="3.4"/>
 <path d="M112 173h10" stroke="#de654a" stroke-width="6"/>
 </g>
 <g id="storyGlasses">
 <path fill="#06262e" stroke="#66938f" stroke-width="2" d="M128 132L204 113 218 160 144 172Z"/>
 <path fill="#12343b" stroke="#629798" stroke-width="2" d="M99 148L162 128 179 181 118 190Z"/>
 <path d="M122 144L134 185M128 141L141 183M134 139L147 180" stroke="#061c27" stroke-width="3"/>
 ${[0,1].map(i=>`<g transform="translate(${165+i*48} ${155-i*17})">
 <ellipse rx="25" ry="29" fill="#062833" stroke="#81ceba" stroke-width="2"/>
 <ellipse rx="19" ry="23" fill="url(#pq-glass)" stroke="#62ffd1" stroke-width="2"/>
 <path d="M-12-3Q-9-15 3-15" stroke="#ebffff" stroke-width="4"/></g>`).join('')}
 <path d="M94 211L102 179 124 154Q130 147 135 155L124 171 142 157Q150 154 150 162L135 176 149 170Q157 172 151 180L143 187Q154 185 147 196L124 223Z" fill="url(#pq-skin)"/>
 <path d="M71 229L98 197 138 224 118 257Z" fill="#1aa882" stroke="#adffcd" stroke-width="2"/>
 <path d="M16 300L73 213 135 245 102 324Q87 368 34 354" fill="url(#pq-coat)" stroke="#3ee5b9" stroke-width="2"/>
 </g>
 </g>`
const people=repeat(5,i=>{
 const skin=['#e68c67','#ac5f41','#ffd09b','#d17558','#ffae6e'][i]
 return `<g class="crowd"><g transform="translate(${184+i*73} ${[256,230,261,226,251][i]})">
 <ellipse cy="23" rx="31" ry="36" fill="#112835"/>
 <path d="M-37 106V70Q-34 46 0 46T37 70V106" fill="${['#ff9565','#ab94fa','#71dfb5','#ffd373','#58cedf'][i]}"/>
 <rect x="-9" y="37" width="18" height="20" rx="9" fill="${skin}"/>
 <ellipse cy="20" rx="23" ry="27" fill="${skin}"/>
 <path fill="#152631" d="${i%2?'M-25 21Q-38-11-14-9Q-9-28 9-11Q35-13 24 20L15 3Q-1 12-18 6Z':'M-24 25Q-38-14 0-13Q33-14 25 26Q9 23 2 0Q-7 14-24 25'}"/>
 <path d="M-12 23l5 3m14 0 5-3M-6 34q6 6 12 0" stroke="#462432" stroke-width="3"/>
 <g transform="rotate(${i%2?9:-8} 12 70)"><rect x="-2" y="54" width="29" height="47" rx="6" fill="#063a46" stroke="#b7fff3" stroke-width="2"/><circle cx="5" cy="62" r="3" fill="#64ffd4"/>
 <path d="M-10 94L-6 74Q-2 67 3 76L9 94M33 99L34 80Q31 70 25 77L19 96" fill="${skin}"/></g>
 </g></g>`
})
function story(){
 return `<svg viewBox="0 0 540 360" xmlns="http://www.w3.org/2000/svg">
 <defs>
 ${[
 ['coat','#8affc3','#13ad88','#036559'],['skin','#ffdb9b','#ffaf77','#c96344'],
 ['glass','#9ffff4','#087878','#082245'],['window','#ffbb62','#ffe697','#eb7459'],
 ['beam','#5cffcc00','#68fff030','#92fff847'],['sky','#05232d','#13565e','#41b9a8']
 ].map(([id,a,b,c])=>`<linearGradient id="pq-${id}" x2="${id==='sky'?'0':'1'}" y2="${id==='beam'?'0':'1'}"><stop stop-color="${a}"/><stop offset=".58" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}
 <pattern id="pq-floor" width="42" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h42M0 0v16" stroke="#409c94"/></pattern>
 <clipPath id="pq-scope"><circle r="58"/></clipPath>
 <g id="pq-town">
 <path d="M0 0H540V290H0Z" fill="url(#pq-sky)"/>
 ${repeat(32,i=>`<circle cx="${(i*137)%535}" cy="${(i*71)%125}" r="${i%3===0?1.6:.8}" fill="#caffea"/>`)}
 <circle cx="449" cy="70" r="40" fill="#b8ffdc" opacity=".14"/><circle cx="449" cy="70" r="28" fill="#a2f7d2"/>
 ${skyline}
 <path d="M0 226H540V360H0Z" fill="#092e38"/>
 <path d="M0 286H540V360H0Z" fill="url(#pq-floor)" opacity=".4"/>
 ${shop}
 </g>
 </defs>
 <use href="#pq-town"/>
 <rect id="storyShade" width="540" height="360" fill="#051e29"/>
 <g id="storyScan">
 <path id="storyLight" fill="url(#pq-beam)"/>
 <g id="storyZoom">
 <g clip-path="url(#pq-scope)"><use id="storyDetail" href="#pq-town"/></g>
 <circle r="61" stroke="#001e25" stroke-width="6"/><circle r="61" stroke="#91ffdf" stroke-width="2"/>
 <circle r="54" stroke="white" stroke-width="4" stroke-dasharray="1 9" opacity=".75"/>
 <path d="M-57 0h16M41 0h16M0-57v16M0 41v16" stroke="white" stroke-width="2"/>
 </g>
 <g transform="translate(254 36)">
 <rect width="258" height="44" rx="22" stroke="#89dace" fill="#062127"/>
 <circle cx="24" cy="20" r="8" stroke="white" stroke-width="2"/><path stroke="white" stroke-width="2" d="M30 26l6 6"/>
 <text class="storyBrand" x="48" y="29" fill="#e7fff9" font-size="18"/>
 </g>
 <g id="storyMissing">
 <rect x="261" y="260" width="243" height="45" rx="22" fill="#281f27" stroke="#ffaf8d"/>
 <circle cx="285" cy="282" r="9" stroke="#ff986e" stroke-width="2"/><path d="M281 282h8" stroke="#ff986e" stroke-width="2"/>
 <text x="304" y="289" font-size="18" fill="#ffd5b9">No website found</text>
 </g>
 </g>
 ${figure}
 <g id="storyPhone">
 <path d="M-75 208L-114 60Q-122 26-97 3L58-27Q120-34 111-3L102 70 77 167 70 214" fill="url(#pq-skin)"/>
 <rect x="-94" y="-154" width="188" height="313" rx="29" fill="#081d27" stroke="#8befd2" stroke-width="3"/>
 <rect x="-86" y="-146" width="172" height="297" rx="22" fill="#f4fff9"/>
 <rect x="-22" y="-141" width="44" height="8" rx="4" fill="#041c23"/>
 <text y="-101" text-anchor="middle" fill="#007e5a" font-size="24" style="letter-spacing:-1px;font-weight:800">perqmint</text>
 <text x="-69" y="-64" fill="#173c35" font-size="15">Business name</text>
 <rect x="-74" y="-54" width="148" height="36" rx="7" fill="#e0f1ea"/>
 <text x="-65" y="-30" font-size="15" fill="#06372d" id="storyTyping"/>
 <text x="-69" y="7" fill="#173c35" font-size="15">How can we help?</text>
 <rect x="-74" y="16" width="148" height="36" rx="7" fill="#e0f1ea"/>
 <text id="storyRequest" x="-65" y="39" font-size="14" fill="#06372d"/>
 <rect id="storySubmit" x="-74" y="74" width="148" height="42" rx="21" fill="#007254"/>
 <text id="storyButton" text-anchor="middle" y="101" font-size="16" fill="white">Send enquiry</text>
 <path d="M-25 139h50" stroke="#093a33" stroke-width="3"/>
 <path d="M-46 212L-108 103Q-126 79-123 45L-124-13Q-121-26-109-20L-81 21Q-72 37-89 52L-96 66Q-97 144-75 153L-15 162Z" fill="url(#pq-skin)"/>
 <circle id="storyTouch" cx="42" cy="97" stroke="#2affa3" stroke-width="3"/>
 <g id="storyFinger"><path d="M128 191L44 110Q27 88 49 82Q58 80 83 102L123 129Q165 125 193 185" fill="url(#pq-skin)" stroke="#a95635" stroke-width="2"/><path d="M46 100Q40 89 51 88L66 97Q67 105 59 108Z" fill="#ffd3ad"/></g>
 </g>
 <g id="storyLaunch">
 <circle cx="354" cy="153" id="storyPulse" stroke="#9fffd8" stroke-width="3"/>
 ${repeat(13,i=>{const [label,bg,ink,art]=concepts[i%concepts.length]
 return `<g class="storyFly"><rect x="-74" y="-52" width="148" height="104" rx="9" fill="#f7fffb"/><text x="-64" y="-33" font-size="13" class="storyBrand" fill="#074439"/><g transform="translate(-66 -27) scale(.94)" fill="${ink}"><rect width="140" height="64" rx="5" fill="${bg}"/>${art}</g><text x="-65" y="46" fill="#152b28" font-size="11">${label}</text></g>`})}
 <g id="storySite">
 <rect x="-132" y="-88" width="264" height="176" rx="16" fill="#f6fffc" stroke="#60ffc3" stroke-width="3"/>
 <circle cx="-114" cy="-71" r="4" fill="#ff895a"/><circle cx="-100" cy="-71" r="4" fill="#ffd074"/><circle cx="-86" cy="-71" r="4" fill="#49d58d"/>
 <path stroke="#b0d6ca" stroke-width="6" d="M-56-71H108"/>
 <rect x="-121" y="-54" width="242" height="130" rx="9" fill="#043c35"/>
 <text class="storyBrand" x="-108" y="-24" fill="#bbffdb" font-size="21"/>
 <g id="storyHero" transform="translate(-108 -12) scale(1.53 .57)"></g>
 <rect x="-107" y="36" width="214" height="30" rx="15" fill="#adffce"/>
 <text id="storyAction" text-anchor="middle" y="57" fill="#00332c" font-size="16"></text>
 </g>
 </g>
 <use href="#sharedScreen" id="storyApp"/>
 <g id="storyNetwork">
 ${repeat(5,i=>`<path class="storyLink" d="M355 101Q${180+i*82} 53 ${194+i*73} 275" pathLength="1" stroke="#aeffda" stroke-width="2" stroke-dasharray="1 1"/>`)}
 ${people}
 <g id="storyShareMotion"><g id="sharedScreen">
 <rect x="-63" y="-87" width="126" height="180" rx="16" fill="#0a2a30" stroke="#acffdd" stroke-width="3"/>
 <rect x="-55" y="-77" width="110" height="162" rx="10" fill="#ebfff7"/>
 <rect x="-16" y="-73" width="32" height="5" rx="2" fill="#153d41"/>
 <text x="0" y="-45" class="storyBrand" text-anchor="middle" font-size="13" fill="#07392e"></text>
 <g id="shareImage" transform="translate(-48 -34) scale(.69)"></g>
 <path d="M-43 23H38M-43 33H17" stroke="#80bba8" stroke-width="6"/>
 <rect x="-48" y="47" width="96" height="26" rx="13" fill="#036854"/>
 <text x="0" y="65" font-size="14" fill="#effff4" text-anchor="middle">Share ↗</text>
 </g>
 </g><g id="storyToast"><rect x="208" y="32" width="292" height="50" rx="25" fill="#baffd8"/><circle cx="235" cy="57" r="14" fill="#046d55"/><path d="M228 57l5 5 9-10" stroke="white" stroke-width="3"/><text id="storyNotice" x="260" y="64" fill="#07352b" font-size="19"/></g>
 ${repeat(6,i=>`<g class="storyLove"><path d="M0 11C-29-7-6-19 0-8C6-19 29-7 0 11" fill="${i%2?'#ff816b':'#ffdf6e'}" stroke="#fff" stroke-width="1.5"/></g>`)}
 </g>
 </svg>`
}
const clamp=n=>Math.max(0,Math.min(1,n))
const ease=n=>{const k=clamp(n);return k*k*(3-2*k)}
const stops=[0,4.4,9.1,13.3,19.5]
const stills=[3,7.25,12,17]
const last=stops[4]
const short=(s,n)=>Array.from(s).length>n?Array.from(s).slice(0,n-1).join('')+'…':s

function product(type,service){
 if(/Booking/.test(service)||/Salons|Hotels|Clinics|Spas|Gyms|Travel|Fitness|workshops/.test(type))
  return [2,'Take bookings','Book a slot','Booking confirmed','book a slot']
 if(/Schools|Colleges|Coaching/.test(type))
  return [2,'Show my courses','Explore courses','New application','apply online']
 if(type==='Bakeries')return [9,'Sell cakes','Order a cake','Cake order received','order a cake']
 if(/Cafés|Restaurants/.test(type))
  return [3,'Show my menu','Order online','New order received','order from your menu']
 if(/Farms|Grocery/.test(type))
  return [6,'Sell online','Shop now','New order received','order groceries']
 if(/Logistics|Distributors/.test(type))
  return [5,'Track deliveries','Track delivery','Delivery requested','track deliveries']
 if(/Construction|Real estate|Furniture/.test(type))
  return [1,'Show my work','Request a quote','Quote requested','request a quote']
 if(/Professional|Manufacturers|Nonprofits/.test(type))
  return [0,'Show my services','Get in touch','Enquiry received','send an enquiry']
 return [4,'Build my site','Shop now','New order received','shop online']
}
// Each scene illustrates a change in the business, using fictional records.
const examples={
 erp:['ERP','A purchase arrives.','Records match.','Purchase order 024','40 units','Received','40 units','Stock updated · Bill ready for review','Match deliveries with purchase orders so finance can check the supplier bill against what arrived.','We want to link purchasing, warehouse receipts and accounts.'],
 stock:['Inventory','A sale at the till.','Stock updates.','Canvas totes · Navy','12 bags','3 sold','9 left','Reorder alert · below 10 bags','Connect counter sales and online orders so both use the same stock count.','I need to track stock across stores and get low-stock alerts.'],
 crm:['CRM','A new lead.','A clear next step.','Asha · Site visit','New enquiry','Assigned','Riya','Follow-up booked · 4 pm','Give each enquiry an owner and a reminder so your team knows who calls next.','I want to assign leads to sales reps and schedule follow-ups.'],
 lms:['LMS','One lesson done.','The next unlocks.','Product training','Lesson 3','Quiz score','9 / 10','Lesson 4 unlocked','Learners take quizzes and move ahead. Trainers see who needs a hand.','We need video lessons, quizzes and progress reports for each batch.'],
 saas:['SaaS','One product.','Many companies.','Studio North','Free trial','Upgrade','Pro plan','5 seats · Monthly billing','Give each company its own workspace, team permissions and subscription.','We’re launching a subscription product with separate accounts for each company.'],
 pay:['Payments','A payment arrives.','The books match.','Invoice #1042','₹2,400','UPI','Paid','Receipt issued · ₹0 due','Match payments to invoices and send customers a receipt automatically.','I want to collect UPI payments and match them to invoices.'],
 app:['Mobile apps','A tap on a phone.','A slot reserved.','Haircut · Friday','4:30 pm','Book','Confirmed','Appointment added to calendar','Customers book on their phones and your team sees the new appointment.','Customers should be able to book, reschedule and get reminders in our app.'],
 web:['Websites & stores','Found online.','Ready to order.','Online shop','Sneakers','Size 8','₹1,499','Order received · 1 pair','Turn a search into a visit to your store, where customers can browse and buy.','Customers should be able to find our shop, check sizes and order online.'],
 code:['Automation','An order comes in.','Work gets assigned.','Order #1024','Approved','Route to','Packing','Dispatch team notified','Connect your existing tools so nobody has to copy an order from one system to another.','I want orders to create packing tasks automatically and update my reports.'],
 staff:['Team operations','A shift ends.','Hours are logged.','Monday · Team A','9 am','Clock out','5 pm','8 hours added to timesheet','Bring attendance, shift hours and payroll records together for your team.','I need to track shifts, attendance and payroll in one place.']
}
function areaFor(option){
 const area=option.parentElement.dataset.area
 if(!area)return 'all'
 if(/ERP|Purchasing/.test(option.value))return 'erp'
 if(option.value.includes('LMS'))return 'lms'
 if(option.value.includes('SaaS'))return 'saas'
 if(/attendance|Payroll/.test(option.value))return 'staff'
 return area
}
const illustrations={
 stock:'<path fill="#c08747" d="M18 34h84v62H18z"/><path fill="#ffcf85" d="M18 34l24-20h54l6 20z"/><path fill="#ffe8b0" d="M18 34h60v62H18z"/><path fill="#f1a657" d="M41 34h14v28H41z"/><path stroke="#65472f" stroke-width="4" d="M27 82h22"/>',
 crm:'<circle cx="60" cy="36" r="24" fill="#ffbc83"/><path fill="#18384a" d="M35 38Q28 8 60 8T85 39L67 23Q56 34 35 38"/><path fill="#038068" d="M18 97Q20 60 60 60T102 97Z"/>',
 lms:'<path fill="#7351bd" d="M22 48v29q38 27 76 0V48"/><path fill="#b59afc" d="M2 39l58-28 58 28-58 28z"/><path stroke="#f7b645" stroke-width="5" d="M106 43v42"/>',
 saas:'<path fill="#6d60cf" d="M12 96V17h55v79"/><path fill="#a99afa" d="M62 96V42h43v54"/><path stroke="white" stroke-width="9" stroke-dasharray="11 8" d="M25 34h32M25 54h32M25 74h32M73 58h28M73 76h28"/>',
 pay:'<rect x="5" y="22" width="110" height="68" rx="12" fill="#007960"/><path stroke="#9dffcf" stroke-width="9" d="M6 42h108"/><circle cx="88" cy="73" r="24" fill="#ffcb6e"/><text x="88" y="83" font-size="30" text-anchor="middle" fill="#553322">₹</text>',
 app:'<rect x="29" y="3" width="62" height="104" rx="13" fill="#153a41"/><rect x="34" y="10" width="52" height="89" rx="9" fill="#adf4dd"/><path stroke="#007963" stroke-width="6" d="M43 29h34M43 45h21M43 81h34"/><circle cx="68" cy="62" r="10" fill="#ff9059"/>',
 web:'<g transform="translate(0 23) scale(.86)" fill="#173524">'+concepts[4][3]+'</g>',
 code:'<g fill="#008462"><rect x="8" y="9" width="70" height="41" rx="9"/><rect x="42" y="62" width="70" height="41" rx="9"/></g><path stroke="#fff" stroke-width="5" d="M20 30h45M55 83h42"/>'
}

export function ticket($,dialog){
 const art=$('.storyArt'),form=$('#enquiry')
 art.innerHTML=story()
 const parts=Object.fromEntries([...art.querySelectorAll('[id]')].map(node=>[node.id,node]))
 const many=selector=>Array.from(art.querySelectorAll(selector))
 const brands=many('.storyBrand'),flies=many('.storyFly'),crowd=many('.crowd'),links=many('.storyLink'),hearts=many('.storyLove')
 const show=(el,alpha)=>{
  const next=String(clamp(alpha))
  if(el.getAttribute('opacity')!==next)el.setAttribute('opacity',next)
 }
 const pose=(el,t)=>el.setAttribute('transform',t)
 const move=(x,y)=>'translate('+x+' '+y+')'
 const size=(s,x=0,y=0)=>move(x,y)+' scale('+s+') '+move(-x,-y)
 const write=(node,s)=>{if(node.textContent!==s)node.textContent=s}
 let t=0,frame,previous,paused=true,name,selection,channel,scene=-1
 function personalise(raw){
  name=(raw||'').trim()||'Your business'
  const service=$('#service').value
  channel=/apps|mobile|Android|iOS/i.test(service)?'app':'website'
  const industry=$('#type').value
  const bakery=/\b(bakery|bakes|cakes|sweets)\b/i.test(name)
  selection=product(!industry&&bakery?'Bakeries':industry,service)
  if(channel==='app')selection[1]='I need an app'
  brands.forEach(el=>write(el,short(name,15)))
  const [,bg,ink,svg]=concepts[selection[0]]
  // Only static, locally authored vector artwork is inserted as markup.
  parts.storyHero.innerHTML=`<rect width="140" height="64" rx="5" fill="${bg}"/><g transform="translate(39 0) scale(.44 1)" fill="${ink}">${svg}</g>`
  parts.shareImage.innerHTML=`<rect width="140" height="64" rx="6" fill="${bg}"/><g fill="${ink}">${svg}</g>`
  write(parts.sharedScreen.querySelector('text'),short(name,12))
  write(parts.storyAction,selection[2]+'   →')
  scene=-1
 }
 function describe(step){
  if(scene===step)return
  scene=step
  const copy=[
   ['They’re looking.','Can they find you?','You can see your shop from across the street. A customer searching online can’t.'],
   ['One quick enquiry.','One team to build it.','Tell us what customers should be able to do. We’ll plan the right '+channel+' with you.'],
   ['Your '+channel+' goes live.','You’re in plain sight.','We build your '+channel+' so customers can find you and '+selection[4]+'.'],
   ['One link travels','from phone to phone.','Someone finds you, shares your link and friends tap through to '+selection[4]+'.'],
   ['Now they see',short(name==='Your business'?'your business':name,19)+'.','Customers can '+selection[4]+' even after closing time. You can follow up in one place.']
  ][step]
  write($('.pitch div'),copy[0]);write($('.pitch em'),copy[1]);write($('.storyCopy'),copy[2])
 }
 function render(){
  const p=parts
  art.style.opacity=reduced.matches?'1':String(ease(t/.34)-ease((t-last+.38)/.38))
  const at=(start,duration)=>ease((t-start)/duration)
  describe(t<4.4?0:t<9.1?1:t<13.3?2:t<16.5?3:4)
  const lower=at(3.9,.78),up=at(4.37,.72)-at(8.6,.64),launch=at(9.1,1.25)
  show(p.storyShade,.49+.28*up-.41*launch)
  const scanX=376+Math.sin(t*2.15)*70*(1-at(1.8,1.45))
  const scanY=162+Math.sin(t*2.65)*39*(1-at(2,1.6))-22*at(2,1.4)
  const zoom=1.18+at(.3,1.7)*.74
  show(p.storyScan,1-at(3.75,.42))
  pose(p.storyZoom,move(scanX,scanY))
  pose(p.storyDetail,'scale('+zoom+') '+move(-scanX,-scanY))
  p.storyLight.setAttribute('d','M202 133L'+scanX+' '+(scanY-59)+'v118L195 170Z')
  show(p.storyMissing,at(1.45,.42))
  pose(p.storyMissing,move(0,10*(1-at(1.45,.42))))
  pose(p.storyGlasses,move(-5*lower,147*lower)+' rotate('+(lower*28+Math.sin(t*2.5)*3)+' 124 155)')
  show(p.storyGlasses,1-at(4.27,.34))
  pose(p.storyFace,'rotate('+((scanY-160)*.08*(1-lower)+up*10-launch*5)+' 92 179)')
  pose(p.storyEye,size(1-.94*Math.pow(Math.max(0,Math.cos(t*2.2)),95),142,157))
  p.storySmile.setAttribute('d',t>10?'M132 192Q142 205 153 193':'M135 196L151 197')
  pose(p.storyMan,move(-10*up,3*Math.sin(t*2.2)))
  show(p.storyPhone,up)
  pose(p.storyPhone,move(329,181+270*(1-up))+' rotate('+(-23*(1-up)+1.6*Math.sin(t*2))+') scale('+(0.52+up*.48)+')')
  const typing=(text,start)=>{
   const letters=Array.from(short(text,15))
   return letters.slice(0,Math.round(clamp((t-start)/.78)*letters.length)).join('')
  }
  write(p.storyTyping,typing(name,5))
  write(p.storyRequest,typing(selection[1],5.95))
  const tap=at(6.74,.61)-at(7.42,.5)
  pose(p.storyFinger,move(88*(1-tap),94*(1-tap)))
  p.storyTouch.setAttribute('r',5+46*at(7.26,.52))
  show(p.storyTouch,at(7.2,.1)-at(7.44,.35))
  write(p.storyButton,t>=7.37?'Sent  ✓':'Send enquiry')
  p.storySubmit.setAttribute('fill',t>=7.37?'#123839':'#007254')
  show(p.storyLaunch,at(9,.2)-at(13.17,.65))
  show(p.storyApp,channel==='app'?at(10.02,1.14)-at(13.17,.65):0)
  pose(p.storyApp,move(351,167)+' scale('+(.6+.84*at(10.02,1.14))+')')
  if(t>9&&t<14){
   const spread=at(9.2,1.9)
   p.storyPulse.setAttribute('r',spread*234)
   show(p.storyPulse,1-spread)
   flies.forEach((node,i)=>{
    const u=clamp((t-9.04-i*.082)/1.04),a=i*2.4
    show(node,ease(u*4)*(1-ease((u-.56)/.44)))
    pose(node,move(348+Math.cos(a)*u*u*313,167+Math.sin(a)*u*u*251)+' rotate('+(u*Math.sin(a)*22)+') scale('+(u*1.48+.08)+')')
   })
   const open=at(10.02,1.14)
   show(p.storySite,channel==='app'?0:open)
   pose(p.storySite,move(351,169+40*(1-open))+' scale('+(.36+open*.76-.12*at(11.16,.29))+')')
  }
  show(p.storyNetwork,at(13.28,.33))
  if(t>=13.28){
   crowd.forEach((node,i)=>{
    const appear=at(13.35+i*.38,.54)
    pose(node,move(0,155*(1-appear)+Math.sin(t*3+i)*2))
    links[i].setAttribute('stroke-dashoffset',1-at(13.2+i*.38,.47))
    show(links[i],.7*(1-at(15.6,1)))
   })
   const share=at(13.28,.42)-at(15.02,.68)
   show(p.storyShareMotion,share)
   pose(p.storyShareMotion,move(351+92*at(14.97,.72),166+75*(1-share))+' rotate('+(8-17*share)+') scale('+(.16+.74*share)+')')
   const notice=t<14.65?'Link shared':t<16.2?'Website opened':selection[3]
   write(p.storyNotice,notice.replace('Website',channel==='app'?'App':'Website'))
   pose(p.storyToast,move(0,12*(1-at(13.3,.4))))
   hearts.forEach((node,i)=>{
    const u=((t-13.28+i*.64)%2.1)/2.1
    show(node,at(14+i*.26,.28)*Math.sin(u*Math.PI))
    pose(node,move(182+i*60+Math.sin(i+u*5)*13,237-u*141)+' scale('+(.52+u*.45)+')')
   })
  }
 }
 function tick(now){
  if(paused||!dialog.open)return
  if(now-previous>=30){
   t=(t+(now-previous)/1000)%last
   previous=now
   render()

  }
  frame=requestAnimationFrame(tick)
 }
 function seek(time,stop){
  cancelAnimationFrame(frame)
  t=time;paused=stop;previous=performance.now()
  render()
  if(!paused&&dialog.open)frame=requestAnimationFrame(tick)
 }
 const panel=$('.solutions'),service=$('#service'),note=$('#note'),hint=note.placeholder
 let timer,area,index=0
 const cycle=Object.keys(examples)
 function paint(){
  const key=area==='all'?cycle[index]:area
  const [label,title,accent,item,before,event,after,outcome,caption]=examples[key]
  write($('.pitch div'),title);write($('.pitch em'),accent);write($('.storyCopy'),caption)
  panel.innerHTML=`<div class="sampleCard"><div class="sampleHead"><b></b><span>${label}</span></div>
   <div class="sampleItem"><svg viewBox="0 0 120 110">${illustrations[key==='erp'?'stock':key]||illustrations.crm}</svg><strong>${item}</strong></div>
   <div class="sampleChange"><span>${before}</span><small>${event}<br>⟶</small><strong>${after}</strong></div>
   <div class="sampleResult">✓ &nbsp; ${outcome}</div></div>`
  panel.querySelector('b').textContent=short(name,19)
 }
 function switchStory(){
  clearInterval(timer);cancelAnimationFrame(frame)
  area=areaFor(service.selectedOptions[0])
  note.placeholder=examples[area]?.[9]||hint
  art.hidden=area!=='web'
  panel.hidden=!art.hidden
  if(area==='web'){seek(reduced.matches?stills[0]:0,reduced.matches);return}
  index=0;paint()
  if(!reduced.matches)timer=setInterval(()=>{
   if(document.hidden||!dialog.open)return
   index=(index+1)%cycle.length
   paint()
  },area==='all'?3800:6500)
 }
 form.addEventListener('input',e=>{
  if(!['company','service','business'].includes(e.target.name))return
  personalise(form.elements.namedItem('company').value)
  if(e.target===service)switchStory()
  else if(area==='web')render()
  else panel.querySelector('b').textContent=short(name,19)
 })
 dialog.addEventListener('delivered',e=>{
  name=e.detail||'Your business'
  if(area==='web')seek(reduced.matches?last:9.1,reduced.matches)
 })
 document.addEventListener('visibilitychange',()=>{previous=performance.now()})
 dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);clearInterval(timer)})
 reduced.addEventListener('change',()=>{if(dialog.open)switchStory()})
 return ()=>{
  personalise(form.elements.namedItem('company').value)
  dialog.showModal();dialog.scrollTop=0
  switchStory()
  if(!reduced.matches)dialog.animate([{opacity:0,transform:'translateY(14px) scale(.965)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'})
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
