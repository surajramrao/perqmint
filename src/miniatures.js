// Hand-drawn parts in a common 240-unit view box. Animate the parts independently.
const colors={
 jade:['#c3ffec','#13d4a0','#006958','#00362f'],porcelain:['#fff','#fffbec','#bbd7d7','#789691'],
 gold:['#fff4a8','#ffbf48','#fb7e28','#9c3718'],cherry:['#ffc6c6','#ff6874','#c32c46','#741544'],
 ink:['#82a6af','#214453','#101b30','#071920'],blue:['#c1faff','#6ebfff','#396cdf','#1e275a'],
 lilac:['#fff4ff','#ceacff','#945fef','#4f2c94'],toast:['#ffdf9d','#ba632d','#693718','#341920']}
const defs=Object.entries(colors).map(([key,stops])=>'<linearGradient id="pig-'+key+'" x1="0%" y1="10%" x2="90%" y2="75%">'+stops.map((c,i)=>'<stop offset="'+[0,34,80,100][i]+'%" stop-color="'+c+'"/>').join('')+'</linearGradient>').join('')
const paint=c=>colors[c]?'url(#pig-'+c+')':c
const path=(d,c,w=0)=>'<path d="'+d+'" '+(w?'fill="none" stroke="'+paint(c)+'" stroke-width="'+w+'"':'fill="'+paint(c)+'"')+'/>'
const line=(d,c,w=5)=>path(d,c,w)
const disc=(x,y,r,c,h=r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+paint(c)+'"/>'
const box=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+paint(c)+'"/>'
const group=(a,t='')=>'<g transform="'+t+'">'+a+'</g>'
const spin=(a,t,x=120,y=120)=>group(a,'rotate('+[t,x,y].join(' ')+')')
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const j='jade',w='porcelain',y='gold',k='ink',r='cherry',b='blue',v='lilac',t='toast'
const plus=(x,z,c)=>box(x-24,z-7,48,14,4,c)+box(x-7,z-24,14,48,4,c)
const heart=path('M120 192C110 179 36 143 45 90C50 57 97 48 120 83C144 48 191 57 195 90C204 143 130 181 120 192Z',r)+line('M60 98Q62 76 84 74','#ffdada',7)
const leaf=path('M118 82Q65 89 59 35Q109 30 118 82',j)+path('M117 86Q124 23 186 31Q179 81 117 86',j)
const wheel=x=>disc(x,172,25,k)+disc(x,172,13,w)+disc(x,172,7,k)
const lock=(x,c)=>box(x,80,14,38,7,c)+box(x-4,93,22,10,4,c)
const bag=c=>line('M85 99V72A35 35 0 0 1 155 72V99',y,11)+path('M49 79H189L208 193Q209 209 194 209H45Q30 209 32 193Z',c)+path('M170 79H190L208 193L173 208Z','#10253445')+disc(84,97,8,y)+disc(155,97,8,y)+line('M85 95C85 163 155 163 155 95',w,8)
const books=m=>many(m,i=>spin(box(43,164-i*36,158,37,10,[b,r,j][i])+box(57,170-i*36,144,24,5,w)+line('M77 '+(182-i*36)+'h120','#8799a5',1),i===1?5:-4))
const cap=path('M62 69V112Q117 155 178 112V69Z',k)+path('M12 71L121 26L228 71L119 120Z',k)+line('M115 69L198 88V137',y,5)+disc(198,134,9,y,15)+disc(115,68,10,y,6)
const fruit=(x,z,c)=>disc(x,z,27,c,30)+line('M'+x+' '+(z-23)+'l5 -15',t)+disc(x-9,z-10,5,'#fffdceaa',9)
const parcel=(x,z,s)=>group(path('M0 19L40 0L83 18L42 40Z','#ffe2a1')+path('M0 19L42 40V90L0 67Z',y)+path('M42 40L83 18V68L42 90Z',t)+path('M17 11L58 32V48L69 42V26L30 5Z',w)+line('M9 54L29 64',k,3),'translate('+x+' '+z+') scale('+s+')')
const van=(c,goods)=>box(119,90,54,28,6,c)+path('M139 89H179L211 136V173H132Z',c)+path('M159 99H175L196 132H159Z',k)+box(31,146,192,28,7,c)+goods+box(25,163,202,12,5,w)+wheel(68)+wheel(177)+box(202,142,11,12,4,y)
const bell=c=>disc(120,60,15,y)+path('M39 164C39 26 201 26 201 164Z',c)+line('M64 134Q68 102 96 86','#ffffff99',9)+box(24,154,192,14,7,c)+box(15,171,210,17,8,k)
const tool=spin(path('M88 39L89 74L118 90L147 74L147 39Q190 84 136 111L138 191A19 19 0 1 1 100 191L102 111Q52 81 88 39',w)+disc(119,192,10,k)+box(113,117,12,54,5,'#748f9b'),38)
const bolt=(x,z,c)=>disc(x,z,21,c)+disc(x,z,11,k)+line('M'+(x-6)+' '+z+'h12',w,3)
const house=c=>box(46,100,152,105,6,w)+box(50,104,142,10,3,'#06373355')+box(154,48,23,55,4,c)+path('M24 113L119 28L216 113L196 126L119 59L42 126Z',c)+box(67,130,45,75,5,c)+disc(101,168,4,y)+box(130,130,48,41,4,k)+line('M154 130V170M130 149H178',w,3)
const clock=disc(120,124,83,y)+disc(120,124,74,w)+many(12,i=>spin(box(118,60,4,10,2,k),i*30,120,124))+line('M120 82V125L158 142',k,9)+disc(120,125,8,r)
const pot=(x,z,c)=>box(x,z,69,97,16,c)+box(x+6,z-23,56,29,5,w)+box(x+1,z+23,67,44,6,w)
const icons={
 shoe:spin(path('M20 146L79 119L107 67L139 89Q168 105 198 74L220 150L211 176H19Z',j)+path('M18 151Q85 171 214 138L216 171Q152 187 18 175Z',w)+line('M92 93l30 16M80 109l30 16M161 121l27-23',w,9),-13),
 device:spin(box(61,14,118,212,20,k)+box(68,22,104,195,15,b)+box(97,26,46,10,5,k)+disc(120,117,36,j)+line('M102 115l13 13 24-27',w,8)+box(100,204,40,5,2,w),12),
 beauty:pot(33,96,v)+pot(133,66,j)+plus(167,111,j)+disc(67,139,11,v),

 cup:line('M172 90C234 63 238 151 169 152',w,16)+disc(114,191,99,j,23)+disc(114,186,82,w,15)+path('M43 74Q45 194 112 192Q182 194 183 74Z',w)+disc(113,74,70,'#fffdf1',26)+disc(113,76,62,t,21)+disc(113,77,49,'#ce8547',17)+path('M113 91Q43 72 92 69Q88 58 112 68Q136 58 133 69Q178 72 113 91',w)+line('M112 92L112 66M79 69L111 82L145 69','#c48754',2)+line('M90 47C107 31 81 28 97 12M124 46C140 28 119 28 131 17','#fff9',4),
 dish:bell(w)+line('M107 46Q81 34 91 21M135 44Q161 30 147 19','#fffa',5),
 cut:spin(many(2,i=>group(disc(75,176,30,y)+disc(75,176,17,'#452349')+path('M80 151L106 158L180 27Q159 26 123 84Z',w),i?'translate(240 0) scale(-1 1)':''))+disc(120,112,9,y),-17),
 school:books(3)+spin(path('M113 40L166 68L77 168L42 185L49 147Z',y)+path('M49 147L77 168L42 185Z',w)+path('M48 165L59 175L42 185Z',k)+path('M113 40Q135 1 166 42Q181 55 166 68Z',r),-12),
 tools:spin(box(109,55,26,154,10,y)+box(103,117,38,95,13,k)+box(58,33,119,46,5,w)+box(47,31,29,50,6,k),-39)+tool,
 build:box(62,60,117,139,3,k)+many(3,i=>box(56,64+i*43,128,10,2,w)+box(80,76+i*43,16,23,3,b)+box(110,76+i*43,16,23,3,b))+line('M40 201V30L101 62H19L40 30M40 62H217L40 30M40 64L176 64V110',y,7)+box(155,106,44,34,3,y)+box(22,197,187,11,4,w),
 retail:bag(j),study:books(3)+disc(167,74,44,y)+path('M165 49L190 74L165 98L165 49L146 49V98H165',w),
 college:books(1)+cap,
 cake:disc(119,195,104,w,20)+box(39,92,161,99,15,r)+box(39,133,161,22,2,w)+disc(119,93,80,w,25)+many(7,i=>box(40+22*i,93,25,i%2?23:36,13,w))+many(5,i=>disc(61+i*29,82-Math.sin(i*.78)*10,15,r))+box(114,35,12,46,2,b)+disc(120,25,7,y,13),
 grocery:fruit(64,105,r)+fruit(157,88,y)+group(leaf,'translate(10 -4)')+fruit(108,95,j)+fruit(178,122,r)+path('M23 110H218L196 198H48Z',j)+many(6,i=>box(58+i*22,124,11,56,6,k))+box(16,102,207,17,8,w),
 hotel:bell(y)+box(104,32,32,14,5,w),
 clinic:line('M87 88V62Q87 52 99 52H141Q152 52 152 62V88',w,13)+box(27,74,186,122,23,r)+lock(47,w)+lock(180,w)+disc(120,136,39,w)+plus(120,136,r),
 pills:pot(45,85,j)+plus(79,130,r)+spin(box(133,65,54,133,26,w)+path('M133 132V92A27 27 0 0 1 187 92V132Z',r),31,160,132),
 gym:spin(box(14,105,212,29,9,w)+many(2,i=>group(box(14,76,33,89,12,j)+box(42,54,36,133,12,k)+box(72,90,11,62,4,y),i?'translate(240 0) scale(-1 1)':'')),-27),
 spa:leaf+disc(120,174,95,k,34)+disc(111,131,77,w,31)+disc(129,93,52,k,24)+spin(disc(163,122,30,j,12),-30,163,122),
 homes:house(j),
 factory:path('M22 200V103L80 71V103L134 73V103L194 72V200Z',b)+path('M162 98L165 36H189L192 82Z',w)+box(156,28,40,13,3,r)+many(3,i=>box(37+i*55,123,36,32,4,y))+box(76,163,62,37,2,k)+box(12,197,210,9,3,w),
 bulk:parcel(31,97,1.2)+parcel(120,103,1.1)+parcel(76,28,1.1),
 truck:van(j,box(21,53,125,103,12,w)+line('M44 96H119L94 75M119 96L94 118',b,11)),
 auto:disc(114,119,86,k)+disc(114,119,60,w)+disc(114,119,47,k)+many(6,i=>spin(line('M114 118L114 67',w,9),i*60,114,119))+tool,
 fashion:path('M80 43L44 56L12 111L47 132L67 107L60 205H181L174 107L194 132L229 111L197 56L159 43Q119 89 80 43Z',v)+line('M82 43Q120 102 158 43',w,9)+group(heart,'translate(100 82) scale(.4)'),
 gem:disc(120,139,75,y)+disc(120,139,56,'#3b2955')+path('M62 58L87 25H154L179 58L120 118Z',b)+path('M62 58H178L151 25L138 58L120 118L102 58L120 25L138 58Z',w)+path('M102 58L120 118L138 58Z',v),
 flight:spin(path('M106 95L19 141V163L107 143L111 182L78 205V219L120 208L162 219V205L129 182L133 143L221 163V141L134 95Q139 24 120 18Q100 22 106 95Z',w)+path('M108 60Q120 44 132 60L132 70Q120 60 108 70Z',b)+path('M121 100L112 197H129Z',j),33),
 events:box(38,56,165,147,18,w)+box(38,56,165,48,12,r)+lock(69,k)+lock(157,k)+line('M84 150L109 173L154 124',j,15),
 brief:line('M87 79V55H153V79',y,13)+box(25,72,190,124,17,k)+box(25,72,190,62,14,t)+box(101,116,38,33,6,y)+disc(120,134,6,k),
 farm:disc(110,91,61,y)+path('M25 163Q53 108 218 145Q167 241 25 163',j)+line('M120 172V79',w,6)+leaf,
 sofa:box(44,177,17,34,5,t)+box(177,177,17,34,5,t)+box(34,56,172,126,27,j)+box(43,65,75,75,14,j)+box(121,65,75,75,14,j)+box(25,145,190,45,11,k)+box(36,130,168,37,15,j)+box(11,108,39,84,16,j)+box(190,108,39,84,16,j),
 pass:clock+box(104,20,32,24,6,y)+box(97,17,46,11,4,k),
 depot:van(y,parcel(24,44,1.16)),
 online:bag(v)+path('M140 119L209 162L181 167L201 199L180 210L161 179L143 204Z',w),
 help:heart+path('M20 155L53 158L102 181L154 180Q164 181 159 192L122 198L202 159Q231 148 216 171L145 216H79L20 193Z',w)
}
export function miniature(name,prefix=''){
 const markup='<svg viewBox="0 0 240 240" aria-hidden="true" style="stroke:none"><defs>'+defs+'</defs>'+icons[name]+'</svg>'
 return prefix?markup.replaceAll('pig-',prefix+'-pig-'):markup
}
