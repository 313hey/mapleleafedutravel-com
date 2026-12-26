/* MLGSA 2027 · Maple Leaf Global Summer Academy · Shanghai & Dalian
   Content lives in the DATA section; everything below it is rendering and effects. */
{
const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOVER=matchMedia('(hover:hover)').matches;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ================= DATA ================= */
/* Inquiry form: put the form link here. While empty, Inquire buttons open an email to the team. */
const INQUIRY_URL='https://biaodan100.com/web/formview/6b2e548bf08020a4482b953f';
/* The inquiry page (#inquire). FORM_ON=false hides it and the buttons open an email. FORM_POST is the address that receives a finished form; while it is empty nothing is sent and the last page says so. */
const FORM_ON=false,FORM_POST='';
/* INQ_EMBED=true opens the online form (INQUIRY_URL) inside this site at #inquire; false opens it in a new tab. */
const INQ_EMBED=true,INQ_ON=FORM_ON||INQ_EMBED;
/* While FORM_POST is empty the two choices open these forms instead; an empty one opens an email. */
const FORM_LINK={group:'https://biaodan100.com/web/formview/6b2e548bf08020a4482b953f',parent:'https://biaodan100.com/web/formview/6b2cbdff3aa246a8fe7ec276'};
const WEEKS=[
 {name:'Intercultural Communication & Self-Expression',img:['portrait-exchange.jpg','Two students with a portrait one drew of the other'],ib:'How we express ourselves',line:'Meet new friends, share your culture, and tell your own story in a new language.',classes:'Mon 19 – Fri 23 July'},
 {name:'Science & Innovation',img:['science-lab.jpg','Students in lab coats and goggles doing a chemistry experiment'],ib:'How the world works',line:'Explore how things work, then design, test and improve your own solutions.',classes:'Mon 26 – Fri 30 July'},
 {name:'Sustainability & Global Citizenship',img:['water-research.jpg','Two students presenting their water research poster'],ib:'Sharing the planet',line:'Explore a green city and campus, and work with friends from around the world on ideas for the planet.',classes:'Mon 2 – Fri 6 August'}
];
const COURSES=['STEAM','AI','Personal & Global Leadership','Creative Thinking & Problem Solving'];
const DAY=[['07:30','Wake up',''],['08:00','Breakfast','In the campus dining hall.'],['09:00 – 11:45','Language lessons','Three 45-minute lessons in the English or Chinese track, in small classes by level.',1],['11:45','Lunch & rest',''],['14:00 – 16:45','Shared courses','Three 45-minute lessons: STEAM, AI, Leadership, Creative Thinking, sports, music and art.',1],['16:45','Free time',''],['18:00','Dinner',''],['19:00 – 20:30','Evening activities','May include icebreakers, sports, a treasure hunt, board games, film night or culture night.',1],['20:30','Free time','Tidy up and call home.'],['21:30','Lights out','Residential staff on duty overnight.']];
const STEPS=[['Inquire','Submit the inquiry form with your package and dates.'],['Get a quote','We reply with a quote, dates and the registration form.'],['Register','Confirm your places with a deposit, then sign the contract.'],['Arrive','Sunday airport pick-up, Monday opening ceremony.']];
const HL=[['Boarding campus','Four-person rooms with bunk beds; separate residences for boys and girls.'],['Full facilities','Multimedia rooms, teaching kitchen, music and art rooms, sports hall and track.'],['Learn with locals','Classes and activities with Chinese students from Maple Leaf and other schools.'],['Care on site','School clinic and residential staff on duty overnight.']];
const CAMPUS=[['campus-green.jpg','The campus','Red-brick buildings set in green lawns.'],['clock-tower.jpg','Clock tower','The landmark at the heart of campus.'],['lobby-group.jpg','Main lobby','Where every program begins.'],['classroom.jpg','Classrooms','Bright rooms for small-group lessons.'],['multimedia-room.jpg','Multimedia room','Screens and flexible seating for STEAM.'],['four-person-room.jpg','Boarding','Four-person rooms with bunk beds.'],['cafeteria.jpg','Dining hall','Three meals a day on weekdays, breakfast at weekends.'],['athletics-field.jpg','Athletics field','Full track and football pitch.'],['basketball-hall.jpg','Sports hall','Indoor courts for any weather.'],['auditorium.jpg','Auditorium','Opening and closing ceremonies.'],['teaching-kitchen.jpg','Teaching kitchen','A kitchen classroom on campus.'],['clinic.jpg','School clinic','Medical care on campus.'],['school-gate.jpg','School gate','Secure, staffed campus entrance.']];
const LIFE=[['field-coaching.jpg','Team games','wide'],['keyboard.jpg','Music','tall'],['brush-guidance.jpg','Chinese painting',''],['cooking-smiles.jpg','Cooking class','tall'],['group-learning.jpg','Project work',''],['garden-group.jpg','Out in the city','wide'],['craft-group.jpg','Crafts',''],['staircase-wave.jpg','New friends','']];
/* weekend n of a student's stay → two fixed day trips. Last item: which packages include the trip. */
const TRIPS=[
 ['City Highlights','Weekend 1 · Saturday',['Jin Mao Tower observation deck','Lujiazui skywalk','Nanjing Road and the POP MART global flagship store','The Bund at night'],['jinmao-tower','lujiazui','nanjing-road','bund'],'All packages'],
 ['Suzhou: Gardens & Science','Weekend 1 · Sunday',['Humble Administrator\u2019s Garden','Workshop at the Suzhou Institute for Advanced Research, Harbin Institute of Technology','Pingjiang Road','Traditional boat ride'],['humble-garden','pingjiang','hit-suzhou'],'2 and 3-week packages'],
 ['Shanghai Disneyland','Weekend 2 · Saturday',['Full day at Shanghai Disney Resort','Indoor shows and attractions at midday','Evening fireworks','Lunch and dinner vouchers provided'],['disney'],'All packages · on Sunday of weekend 1 for 1-week students'],
 ['University & City','Weekend 2 · Sunday',['Shanghai Jiao Tong University campus visit','Lunch out in the city','Xintiandi','Tianzifang lanes'],['sjtu','xintiandi','tianzifang'],'2 and 3-week packages'],
 ['Business & City','Weekend 3 · Saturday',['Company visit','Shanghai Urban Planning Exhibition Hall','Wukang Road city walk','Huaihai Road'],['company-visit','planning-hall','wukang-road','huaihai-road'],'3-week package'],
 ['Science & City','Weekend 3 · Sunday',['Shanghai Science and Technology Museum','Dome theater film at the museum','Shopping at Global Harbor'],['science-museum','dome-theater','global-harbor'],'3-week package']
];
const PKGS=[
 {id:'1w1',len:1,weeks:[0],label:'1 week · Week 1',dates:'18 – 26 July',nights:'9 days, 8 nights'},
 {id:'1w2',len:1,weeks:[1],label:'1 week · Week 2',dates:'25 July – 2 August',nights:'9 days, 8 nights'},
 {id:'1w3',len:1,weeks:[2],label:'1 week · Week 3',dates:'1 – 9 August',nights:'9 days, 8 nights'},
 {id:'2w12',len:2,weeks:[0,1],label:'2 weeks · Weeks 1 + 2',dates:'18 July – 2 August',nights:'16 days, 15 nights'},
 {id:'2w23',len:2,weeks:[1,2],label:'2 weeks · Weeks 2 + 3',dates:'25 July – 9 August',nights:'16 days, 15 nights'},
 {id:'3w',len:3,weeks:[0,1,2],label:'3 weeks · Weeks 1 + 2 + 3',dates:'18 July – 9 August',nights:'23 days, 22 nights'}
];
/* weekend places on the Shanghai page; the day-by-day trips are in TRIPS */
const PLACES=[
 ['Jin Mao Tower','The observation deck.','weekend/jinmao-tower'],
 ['Lujiazui','The skywalk among the towers.','weekend/lujiazui'],
 ['Nanjing Road','The pedestrian street and its shops.','weekend/nanjing-road'],
 ['The Bund','The riverfront at night.','weekend/bund'],
 ['Company visit','','weekend/company-visit'],
 ['Humble Administrator\u2019s Garden','A classical garden in Suzhou.','weekend/humble-garden'],
 ['Pingjiang Road','Old canals and a boat ride in Suzhou.','weekend/pingjiang'],
 ['Harbin Institute of Technology, Suzhou','A workshop at the research institute.','weekend/hit-suzhou'],
 ['Shanghai Jiao Tong University','A campus visit.','weekend/sjtu'],
 ['Xintiandi','Shops and caf\u00e9s in the city center.','weekend/xintiandi'],
 ['Tianzifang','Old lanes with small shops and studios.','weekend/tianzifang'],
 ['Wukang Road','A city walk past historic buildings.','weekend/wukang-road'],
 ['Huaihai Road','One of the city\u2019s main shopping streets.','weekend/huaihai-road'],
 ['Science and Technology Museum','Science and technology exhibits.','weekend/science-museum'],
 ['Dome theater','A film on a giant curved screen.','weekend/dome-theater'],
 ['Global Harbor','A large shopping mall under glass domes.','weekend/global-harbor'],
 ['Urban Planning Exhibition Hall','How Shanghai was planned and built.','weekend/planning-hall'],
 ['Shanghai Disneyland','A full day at the park.','weekend/disney']
];
/* Dalian: one 2-week package, same dates and themes as Weeks 1 + 2. Only settled facts go here: no prices, room types, boat trip, second mall or fireworks until they are confirmed. */
const DL_PKG={id:'dl2',city:'dalian',len:2,weeks:[0,1],label:'Dalian \u00b7 2 weeks',dates:'18 July \u2013 2 August',nights:'16 days, 15 nights'};
const DL_HL=[['By the sea','The campus is close to Golden Coast beach and Discoveryland theme park.'],['Full facilities','STEAM rooms, cooking classroom, library, auditorium, indoor sports hall and track.'],['Learn with locals','Classes and activities with Chinese students from Maple Leaf and other schools.'],['Mild summers','Average temperatures of about 24\u201325\u00b0C in July and August.']];
const DL_PICS=[['dalian-library.jpg','The library','With the red maple leaf sculpture in front.'],['dalian-campus.jpg','The campus','Red-brick buildings around a central garden.'],['dalian-field.jpg','Athletics field','Full track and football pitch.'],['dalian/gate.jpg','Main gate','The entrance to the Maple Leaf campus.'],['dalian/arch.jpg','The arch','The curved main building.'],['dalian/court.jpg','Sports courts','Outdoor basketball courts beside the buildings.'],['dalian/fountain.jpg','The square at night','Fountain lights around the maple leaf sculpture.']];
/* photos of the weekend places: words in the plan line, file in img/dalian/, name, trip. Stand-ins until we have our own photos: ocean, seashore, sunset; their names say what the photo shows, not the place. */
const DL_SHOTS=[['Natural History','museum','Dalian Natural History Museum','Ocean & Nature'],['Ocean World','ocean','Ocean life','Ocean & Nature'],['Xinghai','xinghai','Xinghai Square','Ocean & Nature'],['Geopark','geopark','Dalian Coastal National Geopark','Geology by the Sea'],['','coast','Golden Pebble Beach coast','Geology by the Sea'],['Silver Sand','seashore','The Dalian coast','Beach & City Evening'],['canals','sunset','Sunset in Dalian','Beach & City Evening'],['Golden Coast','beach','Golden Pebble Beach','Golden Coast & Discoveryland'],['Discoveryland','discoveryland','Discoveryland theme park','Golden Coast & Discoveryland']];
/* the photo on each weekend card and its caption */
const DL_CARD=[['museum','Dalian Natural History Museum'],['geopark','Dalian Coastal National Geopark'],['seashore','The Dalian coast'],['discoveryland','Discoveryland theme park']];
/* the licences ask for the author, the licence and a note of changes */
const CC=(v,s='')=>`<a href="https://creativecommons.org/licenses/by${s}/${v}/" target="_blank" rel="noopener">CC BY${s.toUpperCase()} ${v}</a>`,CW=(f,t)=>`<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}" target="_blank" rel="noopener">${t}</a>`,FL=(i,t)=>`<a href="https://www.flickr.com/photo.gne?id=${i}" target="_blank" rel="noopener">${t}</a>`;
const DL_CREDIT=`<details class="credits"><summary>Photo credits</summary><p>${[[CW('Dalian_Nature_History_Museum.JPG','Natural History Museum'),'Yhz1221',CC('3.0','-sa')],[CW('China_Dalian_Xinghai_Square_or_Xinghai_Plaza_Day.jpg','Xinghai Square'),'Air7538',CC('4.0','-sa')],[CW('Aquarium-Dalian-China7863.JPG','Ocean life'),'Diego Delso',CC('3.0','-sa')],[CW('Sunset_in_Dalian.jpg','Sunset in Dalian'),'Silly Rabbit',CC('2.0','-sa')],[CW('大连国家地质公园11-海蚀崖.JPG','Geopark'),'Techyan',CC('3.0','-sa')],[CW('疯狂眼镜蛇过山车.JPG','Discoveryland'),'Techyan',CC('3.0','-sa')],[CW('金石滩2.jpg','Golden Pebble Beach coast'),'红烧腰果',CC('4.0')],[FL('4653395916','Golden Pebble Beach'),'Kan W.',CC('2.0')],[FL('4656821008','Dalian coast'),'Kan W.',CC('2.0')]].map(x=>`${x[0]}: ${x[1]}, ${x[2]}`).join(' \u00b7 ')}. Photos resized, some cropped.</p></details>`;
const DL_TRIPS=[
 ['Ocean & Nature','Weekend 1 \u00b7 Saturday',['Dalian Natural History Museum','Sunasia Ocean World','Xinghai Square'],[]],
 ['Geology by the Sea','Weekend 1 \u00b7 Sunday',['Dalian Coastal National Geopark at Golden Pebble Beach'],[]],
 ['Beach & City Evening','Weekend 2 \u00b7 Saturday',['Silver Sand Beach','Shopping in the city center','Venice-style canals with a gondola ride'],[]],
 ['Golden Coast & Discoveryland','Weekend 2 \u00b7 Sunday',['Golden Coast beach','Discoveryland theme park'],[]]
];
const WK_MEALS={shanghai:'Breakfast on campus, lunch and dinner out (two meal vouchers at Disneyland)',dalian:'Breakfast on campus, lunch and dinner out (dinner at Discoveryland is not included)'};
/* 1 week: City Highlights + Disneyland. 2 weeks: the first four trips. 3 weeks: all six. */
const TRIPS_BY_LEN={1:[0,2],2:[0,1,2,3],3:[0,1,2,3,4,5]};
const tripList=p=>p.city==='dalian'?DL_TRIPS:TRIPS_BY_LEN[p.len].map(i=>TRIPS[i]);
const tripsFor=p=>tripList(p).map(t=>t[0]);
const EMAIL='edu-travel@mapleleaf.net.cn';
const ENROL=[
 ['Inquire','Submit the inquiry form with your package, dates and group size.'],
 ['Get a quote','We reply with a quote, dates and the registration form.'],
 ['Register','Confirm your places with a signed confirmation and deposit, then sign the contract.'],
 ['Names and visas','Send the name list and passport details. We issue invitation letters for visa applications.'],
 ['Before you fly','Pay the balance, then send insurance certificates and flight details.']
];

/* ================= overview ================= */
const bento=[['t1','Language','English or Chinese, every morning.','Small classes by level, with speaking, presentation and real-life practice.','mandarin-practice.jpg','A teacher helping two students write Chinese on a whiteboard'],['t2','STEAM & AI','Build it. Then make it smarter.','Hands-on science and engineering, with AI tools applied to real challenges.','drone-practice.jpg','Students gathered around a drone controller'],['t3','Leadership','Personal & Global Leadership.','Self-awareness, teamwork and global citizenship.','staircase-wave.jpg','Students waving on a campus staircase'],['t4','Creative Thinking','Problem solving, by design.','Work through ideas and challenges as a team.','kite-painting.jpg','Students painting a kite together'],['t5','Sports · Music · Art','Every week, every student.','A balance of movement and creativity in every week.','drumming.jpg','Students playing hand drums together']];
$('#bento').innerHTML=bento.map(b=>`<article class="tile ${b[0]} rv"><img src="img/${b[4]}" alt="${b[5]}" loading="lazy"><div class="tx"><small>${b[1]}</small><h3>${b[2]}</h3><p>${b[3]}</p></div></article>`).join('');
const tracks={en:{h:'English Track',img:'english-conversation.jpg',alt:'A student in conversation with an English teacher',items:[['English by level','Placement test on day one, then small classes for every level.'],['Speaking, presentation & writing','Build confidence in using English.'],['English across the day','Used in project work, teamwork and campus life.']]},zh:{h:'Chinese Track',img:'calligraphy.jpg',alt:'A student practicing Chinese calligraphy',items:[['Mandarin from zero','Small classes by level. Beginners are welcome.'],['Language through culture','Learn the language and the culture together.'],['Use it in the city','Practice what you learn on weekend trips.']]}};
const showTrack=k=>{const t=tracks[k];$('#tpanel').innerHTML=`<div class="ph"><img src="img/${t.img}" alt="${t.alt}" loading="lazy"></div><div class="fade"><h3>${t.h}</h3><ul>${t.items.map(i=>`<li><b>${i[0]}</b><span>${i[1]}</span></li>`).join('')}</ul></div>`;};
$('#wk').innerHTML=WEEKS.map((w,i)=>`<article class="wc rv"><img src="img/${w.img[0]}" alt="${w.img[1]}" loading="lazy"><small>Week ${i+1} · ${w.classes}</small><h3>${esc(w.name)}</h3><p>${w.line}</p></article>`).join('');
const st=STEPS.map((s,i)=>`<div class="st rv"><b>${i+1}</b><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
$('#steps').innerHTML=st;
{const a=['bund-night-group','campus-friends','field-coaching','old-street','tie-dye','brush-guidance','campus-green','cooking-smiles','tai-chi'],b=['clock-tower','music-ensemble','group-learning','gift-exchange','garden-group','craft-group','keyboard','icebreaker','lobby-group'];
 const row=l=>{const h=l.map(n=>`<img src="img/${n}.jpg" alt="" loading="lazy">`).join('');return h+h;};$('#mq1').innerHTML=row(a);$('#mq2').innerHTML=row(b);}
{const w=$('#words'),hot=['AI.','China.','everywhere.'];w.innerHTML=w.textContent.split(' ').map(x=>`<span${hot.includes(x)?' data-hot':''}>${x}</span>`).join(' ');}
const wspans=[...$('#words').children];

/* ================= Shanghai page ================= */
$('#shTitle').innerHTML=[...'Shanghai.'].map((ch,i)=>`<span aria-hidden="true" style="animation-delay:${(0.1+i*0.05).toFixed(2)}s">${ch}</span>`).join('');
$('#cHl').innerHTML=HL.map(h=>`<div class="rv"><b>${h[0]}</b><span>${h[1]}</span></div>`).join('');
$('#tl').innerHTML=DAY.map(t=>`<li class="${t[3]?'big':''}"><time>${t[0]}</time><h3>${t[1]}</h3>${t[2]?`<p>${t[2]}</p>`:''}</li>`).join('');
$('#car').innerHTML=CAMPUS.map((p,i)=>`<button class="slide" data-lb="c${i}"><div class="im"><img src="img/${p[0]}" alt="${p[1]}: ${p[2]}" loading="lazy"></div><b>${p[1]}</b><span>${p[2]}</span></button>`).join('');
$('#life').innerHTML=LIFE.map((l,i)=>`<button class="${l[2]}" data-lb="l${i}"><img src="img/${l[0]}" alt="${l[1]}" loading="lazy"><span>${l[1]}</span></button>`).join('');
$('#trips').innerHTML=PLACES.map(t=>`<article class="trip rv"><div class="top">${RM?`<img src="img/${t[2]}-poster.jpg" alt="${t[0]}" loading="lazy">`:`<video data-clip="img/${t[2]}" muted loop playsinline preload="none" aria-label="${t[0]}"></video>`}</div><h3>${t[0]}</h3>${t[1]?`<p>${t[1]}</p>`:''}</article>`).join('');
/* as a card comes near its still loads, then its clip, so the clip starts at once; with a mouse a clip plays only while the pointer is on its card, on touch screens while in view */
{const vids=document.querySelectorAll('#trips video');
const src=v=>{if(!v.src){v.preload='auto';v.src=v.dataset.clip+'.mp4';}},load=v=>{if(v.poster)return;const p=new Image();p.onload=p.onerror=()=>src(v);p.src=v.poster=v.dataset.clip+'-poster.jpg';},play=v=>{load(v);src(v);v.play().catch(()=>{});};
const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){load(e.target);near.unobserve(e.target);}}),{rootMargin:'900px 0px'});
const view=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(!on)v.pause();else if(!HOVER)play(v);}));
vids.forEach(v=>{v.muted=true;near.observe(v);view.observe(v);if(HOVER){const c=v.closest('.trip');c.addEventListener('pointerenter',()=>play(v));c.addEventListener('pointerleave',()=>v.pause());}});}
/* ================= Dalian page ================= */
$('#dlTitle').innerHTML=[...'Dalian.'].map((ch,i)=>`<span aria-hidden="true" style="animation-delay:${(0.1+i*0.05).toFixed(2)}s">${ch}</span>`).join('');
$('#dHl').innerHTML=DL_HL.map(h=>`<div class="rv"><b>${h[0]}</b><span>${h[1]}</span></div>`).join('');
$('#dTl').innerHTML=$('#tl').innerHTML;
$('#dWk').innerHTML=DL_PKG.weeks.map(w=>`<div class="rv"><small>Week ${w+1} \u00b7 ${WEEKS[w].classes}</small><h3>${esc(WEEKS[w].name)}</h3><p>${WEEKS[w].line}</p></div>`).join('');
$('#dPics').innerHTML=DL_PICS.map((p,i)=>`<button data-lb="d${i}"><img src="img/${p[0]}" alt="${p[1]}: ${p[2]}" loading="lazy"><span>${p[1]}</span></button>`).join('');
$('#dTrips').innerHTML=DL_TRIPS.map((t,i)=>`<article class="rv"><figure><img src="img/dalian/${DL_CARD[i][0]}.jpg" alt="${DL_CARD[i][1]}" loading="lazy"><figcaption>${DL_CARD[i][1]}</figcaption></figure><small>${t[1]}</small><h3>${esc(t[0])}</h3><ul>${t[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join('');
$('#dCredit').innerHTML=DL_CREDIT;
const pics=[...DL_PICS.map((p,i)=>['d'+i,p[0],p[1]+' — '+p[2]]),...CAMPUS.map((p,i)=>['c'+i,p[0],p[1]+' — '+p[2]]),...LIFE.map((l,i)=>['l'+i,l[0],l[1]])];
$('#cgrid').innerHTML=$('#dCgrid').innerHTML=[...COURSES,'Sports','Music','Art'].map(c=>`<li class="cc rv">${esc(c)}</li>`).join('');
const player=(v,go,src)=>{ /* poster near the screen, video file only on click, one player at a time */
 new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){v.poster=v.dataset.poster;o.disconnect();}},{rootMargin:'900px 0px'}).observe(v);
 const start=()=>{if(src&&!v.src)v.src=src();go.hidden=true;v.play().catch(()=>{go.hidden=false;});};
 go.addEventListener('click',start);v.addEventListener('ended',()=>{go.hidden=false;});
 v.addEventListener('play',()=>{go.hidden=true;[tourv,filmv].forEach(x=>{if(x!==v)x.pause();});});return start;};
const tourv=$('#tourv'),filmv=$('#filmv');
player(tourv,$('#tourgo'));
/* phones get the upright cut */
const playFilm=player(filmv,$('#filmgo'),()=>matchMedia('(max-width:700px)').matches?'img/shanghai-film-v.mp4':'img/shanghai-film.mp4');
$('#filmHome').addEventListener('click',()=>{setView('shanghai');filmv.parentNode.scrollIntoView({behavior:'instant',block:'center'});playFilm();});

/* ================= inquiry links: the online form once INQUIRY_URL is set, an email until then ================= */
const mailHref=p=>'mailto:'+EMAIL+'?subject='+encodeURIComponent('MLGSA 2027 inquiry'+(p?': '+p.label:''))+'&body='+encodeURIComponent(['Hello Maple Leaf Edu-Travel team,','',...(p?['We would like to ask about this summer package for our group:','','Package: '+p.label,'Dates: '+p.dates+' 2027 ('+p.nights+')','Weekend trips: '+tripsFor(p).join(', ')]:['We would like to ask about Summer Academy 2027 for our group.','','Package (1, 2 or 3 weeks) and dates:']),'','School or organization:','Country:','Number of students:','Student ages:','Number of teachers:','Language track (English, Chinese or both):','','Thank you,'].join('\r\n'));
const regHref=p=>INQ_ON?'#inquire':INQUIRY_URL||mailHref(p);
document.querySelectorAll('[data-reg]').forEach(a=>{a.href=regHref();if(INQ_ON){a.removeAttribute('target');a.removeAttribute('rel');}});

/* ================= dates page: length → date options → day-by-day plan ================= */
let city='shanghai';
const DAY0=Date.UTC(2027,6,18);
const dayOf=n=>{const t=new Date(DAY0+n*864e5);return {wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][t.getUTCDay()],d:t.getUTCDate(),m:t.getUTCMonth()===6?'July':'August'};};
const fmt=n=>{const x=dayOf(n);return `${x.wd} ${x.d} ${x.m}`;};
/* course names for a week of classes, and where a day trip goes */
const classCell=w=>`<strong>${esc(WEEKS[w].name)}</strong><dl><dt>Mornings</dt><dd>English or Chinese language</dd><dt>Afternoons</dt><dd><ul>${[...COURSES,'Sports, music and art'].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></dd></dl>`;
/* which clip each line of a day trip shows; a trip with one clip uses it for every line, a line not listed shows none */
const CLIP_OF=[['Jin Mao','jinmao-tower'],['Lujiazui','lujiazui'],['Nanjing Road','nanjing-road'],['The Bund','bund'],['Humble','humble-garden'],['Pingjiang','pingjiang'],['boat ride','pingjiang'],['Harbin Institute','hit-suzhou'],['Jiao Tong','sjtu'],['Xintiandi','xintiandi'],['Tianzifang','tianzifang'],['Company visit','company-visit'],['Planning','planning-hall'],['Wukang','wukang-road'],['Huaihai','huaihai-road'],['Dome theater','dome-theater'],['Science and Technology','science-museum'],['Global Harbor','global-harbor']];
const clipOf=(t,x)=>city==='dalian'?(DL_SHOTS.filter(s=>s[0]&&s[3]===t[0]&&x.includes(s[0])).map(s=>'@dalian/'+s[1]+'.jpg'))[0]:t[3].length<2?t[3][0]:(CLIP_OF.find(c=>t[3].includes(c[1])&&x.includes(c[0]))||[])[1];
const tripCell=t=>`<strong${t[3][0]||clipOf(t,t[2].join())?` data-show="${t[3][0]||clipOf(t,t[2].join())}"`:''}>${esc(t[0])}</strong><ul>${t[2].map(x=>{const c=clipOf(t,x);return `<li${c?` data-show="${c}"`:''}>${esc(x)}</li>`;}).join('')}</ul>`;
const showPlan=p=>{
 const n0=p.weeks[0]*7,trips=tripList(p),rows=[['go',fmt(n0),'Arrive','Airport pick-up and check-in']];
 p.weeks.forEach((w,i)=>{const m=w*7;
  rows.push(['cl',`${fmt(m+1).replace(/ (July|August)$/,'')} – ${fmt(m+5)}`,'Classes',classCell(w)]);
  rows.push(['tr',fmt(m+6),'Day trip',tripCell(trips[i*2])],['tr',fmt(m+7),'Day trip',tripCell(trips[i*2+1])]);});
 const end=n0+p.len*7+1;rows.push(['go',fmt(end),'Go home','Airport drop-off']);
 $('#starts').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.start===p.id));
 const a=dayOf(n0),z=dayOf(end);
 $('#cta').innerHTML=`<a class="pill big" data-reg data-pkg="${p.id}" href="${regHref(p)}"${INQ_ON?'':' target="_blank" rel="noopener"'}>Inquire</a>`;
 $('#plan').innerHTML=`<div class="ph"><div><small>Your ${p.len}-week plan \u00b7 ${p.city==='dalian'?'Dalian':'Shanghai'}</small><h2>${a.d} ${a.m} – ${z.d} ${z.m}</h2></div><span>${p.nights}</span></div><ol>${rows.map(r=>`<li class="${r[0]}"><p class="when"><b>${r[2]}</b><time>${r[1]}</time></p>${r[3]}</li>`).join('')}</ol><p class="tiny">This is a sample plan. Courses, trips and their order may change with weather, venue availability and other arrangements.</p>${p.city==='dalian'?DL_CREDIT:''}`;
};
/* like a product page: the places of the chosen package on the left, options and plan on the right */
const drawLens=()=>$('#lens').innerHTML=(city==='dalian'?[2]:[1,2,3]).map(n=>{const p=city==='dalian'?DL_PKG:PKGS.find(x=>x.len===n);return `<button type="button" data-len="${n-1}"><strong>${n} week${n>1?'s':''}</strong><span>${p.nights}</span><span>${n*2} day trips</span></button>`;}).join('');
$('#lens').addEventListener('click',e=>{const b=e.target.closest('[data-len]');if(b)showLength(+b.dataset.len);});
const gal=$('#gal'),gm=$('#galMain'),gt=$('#galThumbs');let galSeen=false,shots=[],shot=0;
/* one clip at a time: a clip is fetched when it is shown, or when the pointer reaches its thumbnail */
/* the gallery is square, so Disneyland uses a narrower and lighter copy of its wide clip */
const file=c=>'img/weekend/'+(c==='disney'?'disney-sq':c);
const clips={},clip=c=>{if(!clips[c]){const v=clips[c]=document.createElement('video'),u=file(c);v.muted=v.loop=v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.poster=u+'-poster.jpg';v.src=u+'.mp4';}return clips[c];};
const showShot=k=>{shot=k;const [c,trip]=shots[k];
 /* Dalian has photos only: '@' marks a picture in img/ */
 if(c[0]==='@'){const o=gm.querySelector('video');if(o)o.pause();gt.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));gm.style.backgroundImage='';gm.innerHTML=`<img src="img/${c.slice(1)}" alt="${trip}"><p><b>${trip}</b><span>${esc(shots[k][2])}</span></p>`;return;}
 const n=PLACES.find(x=>x[2]==='weekend/'+c)[0],old=gm.querySelector('video');if(old)old.pause();
 gt.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
 gm.style.backgroundImage=`url(img/weekend/${c}-thumb.jpg)`;
 gm.innerHTML=(galSeen&&!RM?'':`<img src="${file(c)}-poster.jpg" alt="${n}" loading="lazy">`)+`<p><b>${n}</b>${n===trip?'':`<span>${esc(trip)}</span>`}</p>`;
 if(galSeen&&!RM){const v=clip(c);v.setAttribute('aria-label',n);gm.prepend(v);v.play().catch(()=>{});if(v.readyState>3)warm();else v.addEventListener('canplaythrough',warm,{once:true});}};
/* once the clip on show has loaded, fetch the other stills of the package one by one, so pointing at a place shows it at once */
let warming=false;const warmed=new Set();
const warm=()=>{if(warming||!HOVER||(navigator.connection||{}).saveData)return;const x=shots.find(q=>q[0][0]!=='@'&&!warmed.has(q[0]));if(!x)return;warming=true;warmed.add(x[0]);const p=new Image();p.onload=p.onerror=()=>{warming=false;warm();};p.src=file(x[0])+'-poster.jpg';};
const showGallery=len=>{
 if(city==='dalian'){shots=[...DL_SHOTS.map(s=>['@dalian/'+s[1]+'.jpg',s[2],s[3],s[1]]),['@dalian-library.jpg','The library','Dalian campus','library'],['@dalian-field.jpg','Athletics field','Dalian campus','field']];gt.innerHTML=shots.map((x,i)=>`<button type="button" data-shot="${i}" aria-label="Show ${x[1]}"><img src="img/dalian/${x[3]}-t.jpg" alt="" loading="lazy"></button>`).join('');gt.setAttribute('aria-label','Places in this package');gt.classList.remove('few');gt.style.setProperty('--n',Math.ceil(shots.length/2));showShot(0);return;}
 gt.setAttribute('aria-label','Places in this package');
 const t=TRIPS_BY_LEN[len].map(i=>TRIPS[i]).sort((a,b)=>(b[3][0]==='disney')-(a[3][0]==='disney'));
 shots=t.flatMap(x=>x[3].map(c=>[c,x[0]]));
 gt.innerHTML=shots.map((x,i)=>`<button type="button" data-shot="${i}" aria-label="Show ${PLACES.find(q=>q[2]==='weekend/'+x[0])[0]}"><img src="img/weekend/${x[0]}-thumb.jpg" alt="" loading="lazy"></button>`).join('');gt.classList.toggle('few',shots.length<5);gt.style.setProperty('--n',shots.length>8?Math.ceil(shots.length/2):shots.length);showShot(0);};
new ResizeObserver(()=>gal.style.setProperty('--gh',gal.offsetHeight+'px')).observe(gal);
if(HOVER&&!RM)gt.addEventListener('pointerover',e=>{const b=e.target.closest('[data-shot]');if(b&&shots[+b.dataset.shot][0][0]!=='@')clip(shots[+b.dataset.shot][0]);});
gt.addEventListener('click',e=>{const b=e.target.closest('[data-shot]');if(b)showShot(+b.dataset.shot);});
/* pointing at a place in the plan shows it on the left; the short wait skips places the pointer only passes over */
{let wait;const show=e=>{const b=e.target.closest('[data-show]');clearTimeout(wait);if(!b)return;const k=shots.findIndex(x=>x[0]===b.dataset.show);if(k>=0&&k!==shot)wait=setTimeout(()=>showShot(k),e.type==='click'?0:120);};
$('#plan').addEventListener('pointerover',e=>{if(e.pointerType==='mouse')show(e);});$('#plan').addEventListener('pointerleave',()=>clearTimeout(wait));$('#plan').addEventListener('click',show);}
new IntersectionObserver(es=>es.forEach(({isIntersecting:on})=>{const v=gm.querySelector('video');if(on&&!galSeen){galSeen=true;showShot(Math.max(0,[...gt.children].findIndex(b=>b.getAttribute('aria-pressed')==='true')));}else if(v)on?v.play().catch(()=>{}):v.pause();})).observe(gm);
const showLength=i=>{const ps=city==='dalian'?[DL_PKG]:PKGS.filter(p=>p.len===i+1);
 $('#lens').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.len===i));
 $('#starts').innerHTML=ps.map(p=>`<button type="button" data-start="${p.id}">${p.dates}</button>`).join('');
 $('#q2').textContent=ps.length>1?`${ps.length} date options`:'1 date option';
 showGallery(i+1);showPlan(ps[0]);};
const setCity=c=>{city=c;$('#cityPick').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===c));$('#wkMeals').textContent=WK_MEALS[c];drawLens();$('#lens').classList.toggle('solo',c==='dalian');showLength(c==='dalian'?1:0);};
/* family camp: one row a day. Two cells = students | parents, one cell = everyone together. A cell is [title, text, photo in img/weekend/] */
const FAM_CLASS=['Classes','Morning: language lessons<br>Afternoon: shared courses'],FAM_OWN='Explore at your own pace. Drop-off and pick-up here.';
const FAM=[
 ['Sunday',['Arrive','Our driver picks you up and brings you to campus. Settle in and rest.']],
 ['Monday',['Opening ceremony and classes','Morning: opening ceremony and placement test<br>Afternoon: shared courses'],['Opening ceremony and Wukang Road','Join the opening ceremony in the morning, then explore Wukang Road at your own pace. Drop-off and pick-up there.','wukang-road']],
 ['Tuesday',FAM_CLASS,['Yu Garden',FAM_OWN,'yu-garden']],
 ['Wednesday',FAM_CLASS,['Day trip to Suzhou','Humble Administrator\u2019s Garden, Pingjiang Road and a traditional boat ride.','humble-garden']],
 ['Thursday',FAM_CLASS,['Xintiandi',FAM_OWN,'xintiandi']],
 ['Friday',['Classes and closing ceremony','Morning: language lessons<br>Afternoon: closing ceremony'],['Free day','Join the closing ceremony in the afternoon if you like.']],
 ['Saturday',['City Highlights','Jin Mao Tower observation deck, Lujiazui skywalk, Nanjing Road, the POP MART global flagship store and the Bund at night.','bund']],
 ['Sunday',['Shanghai Disneyland','A full day at the park, with evening fireworks.','disney']],
 ['Monday',['Go home','Our driver drops you off after breakfast.']]];
const famCell=(c,who,span)=>`<td data-who="${who}"${span?' colspan="2" class="all"':''}><div>${c[2]?`<img src="img/weekend/${c[2]}-thumb.jpg" alt="" loading="lazy">`:''}<p><b>${c[0]}</b>${c[1]}</p></div></td>`;
$('#famPlan').innerHTML='<thead><tr><th scope="col">Day</th><th scope="col">Students</th><th scope="col">Parents</th></tr></thead><tbody>'+FAM.map((d,i)=>`<tr><th scope="row"><small>Day ${i+1}</small>${d[0]}</th>${d[2]?famCell(d[1],'Students')+famCell(d[2],'Parents'):famCell(d[1],'Together',1)}</tr>`).join('')+'</tbody>';
/* family camp photos: [file in img/, caption]. The first one is large. Campus photos for now, to be replaced with the apartment. */
const APT=[['campus-green.jpg','The campus'],['school-gate.jpg','School gate'],['clock-tower.jpg','Clock tower'],['cafeteria.jpg','Dining hall'],['athletics-field.jpg','Athletics field']];
$('#apt').innerHTML=APT.map(a=>`<figure><img src="img/${a[0]}" alt="" loading="lazy"><figcaption>${a[1]}</figcaption></figure>`).join('');
$('#whoWeek').addEventListener('click',()=>{setCity('shanghai');$('.prod').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});});
$('#cityPick').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b&&b.dataset.pick!==city)setCity(b.dataset.pick);});
$('#starts').addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b)showPlan([...PKGS,DL_PKG].find(p=>p.id===b.dataset.start));});

$('#enrol').innerHTML=ENROL.map(g=>`<li class="rv"><h3>${g[0]}</h3><p>${g[1]}</p></li>`).join('');

/* ================= inquiry page: group or parent, then a form in four steps ================= */
if(FORM_ON){
const W3=['1 week','2 weeks','3 weeks'],UNSURE='Not sure yet',AGES=['8 or under',...Array.from({length:9},(_,i)=>String(i+9)),'18 or older'];
const HEARD=['Google or another search engine','Instagram','Facebook','YouTube','TikTok','WhatsApp','Education agency or agent','Friend or relative','School website','Other'];
const HOWTO={k:'contact',l:'How would you like to receive program information?',t:'radio',r:1,o:['Email','WhatsApp','Email and WhatsApp']};
const PHONE={k:'whatsapp',l:'WhatsApp Number',t:'tel',h:'Include the country code, for example +1 202 555 0100.'};
const EXTRA=o=>[{k:'topics',l:'What would you like to know more about?',t:'checks',o},{k:'questions',l:'Do you have any other questions?',t:'area',h:'Please tell us any questions or requirements you may have.'},{k:'heard',l:'How did you hear about us?',t:'checks',o:HEARD}];
/* k = name sent with the form, l = label, t = type, r = required, o = options, h = hint, half = shares a row */
const FORMS={
 group:{name:'School or agency group',line:'You are bringing students from a school, agency or other organization.',steps:[
  ['Organization Information',[{k:'orgType',l:'What type of organization are you from?',t:'radio',r:1,o:['School','Education agency','Other organization']},{k:'org',l:'School or Organization Name',r:1,half:1,a:'organization'},{k:'country',l:'Country or Region',r:1,half:1,a:'country-name'}]],
  ['Group and Program Preferences',[{k:'length',l:'How long would you like to attend?',t:'radio',r:1,o:[...W3,UNSURE]},{k:'dates',l:'Which dates do you prefer?',t:'radio',r:1,o:[]},{k:'students',l:'Number of Students',h:'An estimate is fine.',t:'number',r:1,half:1,min:1},{k:'teachers',l:'Number of Teachers',t:'number',half:1,min:0},{k:'ageFrom',l:'Age of Youngest Student',t:'select',r:1,half:1,o:AGES.slice(2,-1).concat('18')},{k:'ageTo',l:'Age of Oldest Student',t:'select',r:1,half:1,o:AGES.slice(2,-1).concat('18')},{k:'track',l:'Which language course are you interested in?',t:'radio',r:1,o:['English','Chinese','Both',UNSURE]}]],
  ['Contact Details',[{k:'name',l:'Contact Name',r:1,half:1,a:'name'},{k:'role',l:'Job Title',half:1,a:'organization-title'},{k:'email',l:'Email Address',t:'email',r:1,half:1,a:'email'},{...PHONE,half:1,a:'tel'},HOWTO]],
  ['Additional Information',EXTRA(['Program and classes','Weekend trips','Program fees','Accommodation','Visa support','How to apply','Other'])]]},
 parent:{name:'Parent or guardian',line:'You are asking for your own child.',steps:[
  ['Student Information',[{k:'student',l:'Student\u2019s Full Name',r:1,half:1},{k:'age',l:'Student\u2019s Age',t:'select',r:1,half:1,o:AGES},{k:'nationality',l:'Nationality',r:1,half:1},{k:'residence',l:'Current Country or Region of Residence',r:1,half:1}]],
  ['Program Preferences',[{k:'campus',l:'Which campus are you interested in?',t:'radio',r:1,o:['Shanghai Campus','Dalian Campus','Not sure yet \u2014 I\u2019d like to learn more']},{k:'duration',l:'How long would you like to attend?',t:'radio',r:1,o:[]}]],
  ['Parent or Guardian Contact Details',[{k:'parent',l:'Parent / Guardian Name',r:1,half:1,a:'name'},{k:'email',l:'Email Address',t:'email',r:1,half:1,a:'email'},{...PHONE,r:1,a:'tel'},HOWTO]],
  ['Additional Information',EXTRA(['Program and classes','Shanghai Campus','Dalian Campus','Program fees','Accommodation','Visa support','How to apply','Other'])]]}
};
const who=$('#iqWho'),card=$('#iqCard'),sub=$('#iqSub'),START=FORM_POST?'Choose who you are and we\u2019ll show you the right form.':'Choose who you are to get started.';
let kind='',at=0,preset=null;
/* Chinese under the English on this page; the values sent with the form stay in English */
const ZH={
'Choose who you are to get started.':'请先选择您的身份。',
'Open the form':'打开表单',
'Write to us by email':'发邮件联系我们',
'1 week':'1 周',
'2 weeks':'2 周',
'3 weeks':'3 周',
'Not sure yet':'还不确定',
'8 or under':'8 岁及以下',
'18 or older':'18 岁及以上',
'Google or another search engine':'Google 或其他搜索引擎',
'Education agency or agent':'教育机构或代理',
'Friend or relative':'朋友或亲属推荐',
'School website':'学校官网',
'Other':'其他',
'Email':'电子邮件',
'Email and WhatsApp':'电子邮件和 WhatsApp',
'Include the country code, for example +1 202 555 0100.':'请填写带 + 号和国家或地区代码的号码。',
'What would you like to know more about?':'您目前最想了解哪些内容？',
'How did you hear about us?':'您是通过什么渠道了解到我们的？',
'School or agency group':'学校或机构团队',
'You are bringing students from a school, agency or other organization.':'您代表学校、教育机构或其他组织带学生参加。',
'School':'学校',
'Education agency':'教育机构',
'Other organization':'其他组织',
'Number of students':'学生人数',
'Number of teachers':'带队老师人数',
'Language track':'语言课程',
'English':'英语',
'Chinese':'中文',
'Both':'两种都要',
'Classes':'课程',
'Weekend trips':'周末出行',
'Boarding':'住宿',
'Visa support':'签证支持',
'Parent or guardian':'家长或监护人',
'You are asking for your own child.':'您为自己的孩子咨询。',
'Nationality':'学生国籍',
'Which campus are you interested in?':'您对哪个校区感兴趣？',
'Shanghai Campus':'上海校区',
'Dalian Campus':'大连校区',
'Not sure yet — I’d like to learn more':'还不确定，希望了解更多',
'How long would you like to attend?':'您计划参加多长时间？',
'Program and classes':'项目课程',
'Program fees':'项目费用',
'Accommodation':'住宿安排',
'How to apply':'报名流程',
'Select':'请选择',
'Change':'更换',
'Back':'上一步',
'Continue':'继续',
'Submit':'提交',
'Thank you.':'感谢您的咨询。',
'Our team will contact you by email or WhatsApp.':'我们的团队将通过邮件或 WhatsApp 与您联系。',
'Preview only: nothing was sent.':'仅为预览，内容没有发送。',
'Back to overview':'返回首页',
'Fields marked * are required.':'带 * 的为必填项。',
'Choose who you are and we’ll show you the right form.':'请选择您的身份，我们会显示对应的表单。',
'Sending…':'正在提交…',
'Organization Information':'机构信息',
'What type of organization are you from?':'您来自哪类机构？',
'School or Organization Name':'学校或机构名称',
'Country or Region':'国家或地区',
'Group and Program Preferences':'团队与项目意向',
'Number of Students':'学生人数',
'An estimate is fine.':'可以填写预估人数。',
'Number of Teachers':'带队老师人数',
'Age of Youngest Student':'最小学生年龄',
'Age of Oldest Student':'最大学生年龄',
'Which language course are you interested in?':'您对哪门语言课程感兴趣？',
'Contact Details':'联系信息',
'Contact Name':'联系人姓名',
'Job Title':'职位',
'Email Address':'电子邮箱',
'WhatsApp Number':'WhatsApp 号码',
'How would you like to receive program information?':'您希望通过哪种方式接收项目信息？',
'Additional Information':'补充需求',
'Do you have any other questions?':'您还有其他问题吗？',
'Please tell us any questions or requirements you may have.':'请告诉我们您的问题或需求。',
'Which dates do you prefer?':'您希望哪个日期参加？',
'Student’s Full Name':'学生姓名',
'Student’s Age':'学生年龄',
'Current Country or Region of Residence':'学生目前居住国家或地区',
'Student Information':'学生信息',
'Program Preferences':'项目意向',
'Parent or Guardian Contact Details':'家长或监护人联系信息',
'Parent / Guardian Name':'家长或监护人姓名'
};
const zhOf=t=>{const m=/^(\d+)(?: (July|August))? \u2013 (\d+) (July|August) 2027$/.exec(t),n={July:7,August:8};return m?`2027年${n[m[2]||m[4]]}月${m[1]}日\u2013${n[m[4]]}月${m[3]}日`:ZH[t]||'';};
const bi=(t,x='')=>esc(t)+x+(zhOf(t)?`<small class="zh" lang="zh-CN">${zhOf(t)}</small>`:'');
const opt=x=>`<option value="${esc(x)}">${esc(x)}${zhOf(x)?' / '+zhOf(x):''}</option>`;
const opts=(f,id,o)=>o.map((x,i)=>`<label class="opt"><input type="${f.t==='checks'?'checkbox':'radio'}" name="${id}" value="${esc(x)}"${f.r?' required':''}><span>${bi(x)}</span></label>`).join('');
const field=(f,p)=>{const id=p+'-'+f.k,star=f.r?' <i aria-hidden="true">*</i>':'',cl='fd'+(f.half?' half':'');
 if(f.t==='radio'||f.t==='checks')return `<fieldset class="${cl}" data-f="${f.k}"><legend>${bi(f.l,star)}</legend><div class="opts">${opts(f,id,f.o)}</div></fieldset>`;
 const at=`id="${id}" name="${f.k}"${f.r?' required':''}${f.a?` autocomplete="${f.a}"`:''}${f.h?` aria-describedby="${id}-h"`:''}`;
 const c=f.t==='select'?`<select ${at}><option value="">Select / 请选择</option>${f.o.map(opt).join('')}</select>`:f.t==='area'?`<textarea ${at} rows="4" maxlength="1000"></textarea>`:`<input type="${f.t||'text'}" ${at}${f.t==='number'?` min="${f.min}" max="2000" step="1" inputmode="numeric"`:' maxlength="200"'}${f.t==='tel'?' pattern="\\+[0-9][0-9 \\(\\)\\-]{6,20}" title="Start with + and the country code / 请以 + 号和国家代码开头"':''}>`;
 return `<div class="${cl}" data-f="${f.k}"><label for="${id}">${bi(f.l,star)}</label>${c}${f.h?`<small id="${id}-h">${bi(f.h)}</small>`:''}</div>`;};
const choices=()=>{if(FORM_POST)return;who.innerHTML=Object.entries(FORMS).map(([k,f])=>`<a href="${esc(FORM_LINK[k]||mailHref(preset))}" target="_blank" rel="noopener"><strong>${bi(f.name)}</strong><span>${bi(f.line)}</span><em>${bi(FORM_LINK[k]?'Open the form':'Write to us by email')}</em></a>`).join('');};
if(FORM_POST)who.innerHTML=Object.entries(FORMS).map(([k,f])=>`<button type="button" data-who="${k}"><strong>${bi(f.name)}</strong><span>${bi(f.line)}</span></button>`).join('');
card.innerHTML=`<div class="iq-top"><p><b></b><button type="button" class="tl-link" id="iqChange">${bi('Change')}</button></p><span id="iqCount" aria-live="polite"></span><div class="iq-bar"><i></i></div></div>`+Object.entries(FORMS).map(([k,f])=>`<form data-form="${k}" hidden>${f.steps.map(([t,fs],i)=>`<section data-step="${i}" hidden><h2 tabindex="-1">${bi(t)}</h2><div class="fds">${fs.map(x=>field(x,k)).join('')}</div></section>`).join('')}<p class="iq-msg" role="alert" hidden></p><div class="iq-nav"><button type="button" class="pill big ghost" data-back>${bi('Back')}</button><button type="submit" class="pill big" data-next>${bi('Continue')}</button></div></form>`).join('')+`<div class="iq-done" hidden><h2 tabindex="-1">${bi('Thank you.')}</h2><p class="sub">${bi('Our team will contact you by email or WhatsApp.')}</p>${FORM_POST?'':`<p class="iq-test">${bi('Preview only: nothing was sent.')}</p>`}<button type="button" class="pill big ghost" data-view="home">${bi('Back to overview')}</button></div>`;
const form=()=>card.querySelector(`[data-form="${kind}"]`),box=(k,p=kind)=>card.querySelector(`[data-form="${p}"] [data-f="${k}"]`);
const val=(k,p=kind)=>{const b=box(k,p),c=b.querySelector('input:checked');return b.tagName==='FIELDSET'?(c?c.value:''):b.querySelector('input,select,textarea').value;};
/* choices that depend on an earlier answer; a choice that still fits is kept */
const refill=(p,k,o)=>{const b=box(k,p),old=val(k,p);b.hidden=!o.length;b.querySelector('.opts').innerHTML=opts({t:'radio',r:1},p+'-'+k,o);const keep=[...b.querySelectorAll('input')].find(x=>x.value===old);if(keep)keep.checked=true;};
const datesOf=l=>{const n=W3.indexOf(l)+1;return n?[...PKGS.filter(x=>x.len===n).map(x=>x.dates+' 2027'),...(n<3?[UNSURE]:[])]:[];};
const depend=()=>{if(kind==='group'){box('whatsapp').querySelector('input').required=/WhatsApp/.test(val('contact'));}
 const c=val('campus','parent');if(box('duration','parent').dataset.c!==c){box('duration','parent').dataset.c=c;refill('parent','duration',c.startsWith('Shanghai')?W3:c.startsWith('Dalian')?W3.slice(0,2):[]);}
 const l=val('length','group');if(box('dates','group').dataset.c!==l){box('dates','group').dataset.c=l;refill('group','dates',datesOf(l));if(l===W3[2])box('dates','group').querySelector('input').checked=true;}
 const a=box('ageFrom','group').querySelector('select'),b=box('ageTo','group').querySelector('select');b.setCustomValidity(a.value&&b.value&&+b.value<+a.value?'The oldest student cannot be younger than the youngest. / 最大年龄不能小于最小年龄。':'');
 if(kind)form().querySelectorAll('section').forEach((x,i)=>x.querySelectorAll('input,select,textarea').forEach(e=>{e.disabled=i!==at||!!e.closest('[data-f][hidden]');}));};
const step=(i,focus)=>{at=i;const f=form(),n=FORMS[kind].steps.length;f.querySelectorAll('section').forEach((x,j)=>{x.hidden=j!==i;});f.querySelector('.iq-msg').hidden=true;f.querySelector('[data-next]').innerHTML=bi(i===n-1?'Submit':'Continue');
 $('#iqCount').innerHTML=`Step ${i+1} of ${n}<small class="zh" lang="zh-CN">第 ${i+1} 步，共 ${n} 步</small>`;card.querySelector('.iq-bar i').style.width=(i+1)/n*100+'%';depend();
 if(focus){f.querySelector(`[data-step="${i}"] h2`).focus({preventScroll:true});const y=card.getBoundingClientRect().top;if(y<70)scrollTo({top:scrollY+y-90,behavior:RM?'auto':'smooth'});}};
const pick=k=>{kind=k;who.hidden=!!k;card.hidden=!k;sub.innerHTML=bi(k?'Fields marked * are required.':START);card.querySelectorAll('form').forEach(f=>{f.hidden=f.dataset.form!==k;});card.querySelector('.iq-top').hidden=false;card.querySelector('.iq-done').hidden=true;
 if(!k)return;card.querySelector('.iq-top b').innerHTML=bi(FORMS[k].name);
 if(k==='group'&&preset){const l=box('length').querySelector(`input[value="${W3[preset.len-1]}"]`);l.checked=true;depend();const d=[...box('dates').querySelectorAll('input')].find(x=>x.value===preset.dates+' 2027');if(d)d.checked=true;}
 step(0,true);};
const answers=()=>{const o={form:kind};FORMS[kind].steps.forEach(s=>s[1].forEach(f=>{if(box(f.k).hidden)return;o[f.k]=f.t==='checks'?[...box(f.k).querySelectorAll('input:checked')].map(x=>x.value):val(f.k).trim();}));return o;};
who.addEventListener('click',e=>{const b=e.target.closest('[data-who]');if(b)pick(b.dataset.who);});
$('#iqChange').addEventListener('click',()=>{pick('');who.querySelector('button').focus();});
card.addEventListener('change',depend);
card.addEventListener('click',e=>{if(e.target.closest('[data-back]')){if(at)step(at-1,true);else pick('');}});
card.addEventListener('submit',async e=>{e.preventDefault();const f=form(),msg=f.querySelector('.iq-msg'),go=f.querySelector('[data-next]');
 if(at<FORMS[kind].steps.length-1){step(at+1,true);return;}
 if(FORM_POST){go.disabled=true;let ok=false;msg.hidden=false;msg.innerHTML=bi('Sending\u2026');try{const r=await fetch(FORM_POST,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(answers()),signal:AbortSignal.timeout(25000)});ok=r.ok&&(await r.json()).received===true;}catch(x){}go.disabled=false;
  if(!ok){msg.innerHTML=`We could not confirm that your form arrived. Please email us at ${EMAIL}.<small class="zh" lang="zh-CN">暂时无法确认是否收到，请发邮件至 ${EMAIL}。</small>`;return;}}
 f.reset();f.hidden=true;preset=null;depend();card.querySelector('.iq-top').hidden=true;sub.textContent='';const d=card.querySelector('.iq-done');d.hidden=false;d.querySelector('h2').focus({preventScroll:true});scrollTo({top:0,behavior:RM?'auto':'smooth'});});
/* Inquire on the packages page brings the chosen package along */
document.addEventListener('click',e=>{const a=e.target.closest('[data-reg]');if(!a)return;preset=PKGS.find(p=>p.id===a.dataset.pkg)||preset;choices();if(!card.querySelector('.iq-done').hidden)pick('');else if(kind==='group'&&a.dataset.pkg)pick('group');});
pick('');choices();
}

/* ================= segmented controls ================= */
const seg=(el,fn)=>{const bs=[...el.querySelectorAll('button')],k=el.querySelector('.knob');const place=b=>{if(b.offsetWidth){k.style.left=b.offsetLeft+'px';k.style.width=b.offsetWidth+'px';}};const set=b=>{bs.forEach(x=>x.setAttribute('aria-selected',x===b));place(b);fn(bs.indexOf(b));};bs.forEach(b=>b.addEventListener('click',()=>set(b)));const sync=()=>place(bs.find(x=>x.getAttribute('aria-selected')==='true'));new ResizeObserver(sync).observe(el);fn(0);return sync;};
const s1=seg($('#seg1'),i=>showTrack(i?'zh':'en'));
setCity('shanghai');

/* ================= carousel + lightbox ================= */
const car=$('#car');
const step=d=>{const s=car.querySelector('.slide');if(s)car.scrollBy({left:(document.documentElement.dir==='rtl'?-d:d)*(s.offsetWidth+16),behavior:'smooth'});};
$('#prev').addEventListener('click',()=>step(-1));$('#next').addEventListener('click',()=>step(1));
car.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1);}if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}});
let li=0;const lb=$('#lb');
const open=i=>{if(!pics.length)return;li=(i+pics.length)%pics.length;$('#lbi').src='img/'+pics[li][1];$('#lbi').alt=pics[li][2];$('#lbc').textContent=pics[li][2];lb.classList.add('on');$('#lbx').focus();};
const close=()=>lb.classList.remove('on');
$('#lbx').addEventListener('click',close);$('#lbl').addEventListener('click',()=>open(li-1));$('#lbr').addEventListener('click',()=>open(li+1));
lb.addEventListener('click',e=>{if(e.target===lb)close();});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')open(li+1);if(e.key==='ArrowLeft')open(li-1);});

/* ================= effects ================= */
{const cv=$('#leaves');if(cv&&!RM){const cx=cv.getContext('2d');const leaf=new Path2D('M50 4 58 22 68 16 64 40 80 30 84 40 96 38 88 54 94 58 72 72 74 82 54 78 53 96 47 96 46 78 26 82 28 72 6 58 12 54 4 38 16 40 20 30 36 40 32 16 42 22Z');
 const cols=['#a3171f','#e0453f','#ff8a65','#8c1d24'];let W=0,H=0,dpr=1,L=[],run=true,mx=0;
 const size=()=>{dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;};
 const mk=y=>({x:Math.random()*W,y:y??-40,s:.12+Math.random()*.22,r:Math.random()*6.28,vr:(Math.random()-.5)*.03,vy:.35+Math.random()*.8,sw:Math.random()*6.28,c:cols[(Math.random()*cols.length)|0],a:.25+Math.random()*.5});
 new ResizeObserver(size).observe(cv);size();L=Array.from({length:26},()=>mk(Math.random()*H));
 cv.parentElement.addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*2;});
 const f=()=>{if(!run||$('#v-home').hidden)return;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);for(const p of L){p.y+=p.vy;p.sw+=.02;p.x+=Math.sin(p.sw)*.6+mx*.4;p.r+=p.vr;if(p.y>H+40)Object.assign(p,mk());cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.scale(p.s*Math.cos(p.sw*.7),p.s);cx.translate(-50,-50);cx.globalAlpha=p.a;cx.fillStyle=p.c;cx.fill(leaf);cx.restore();}requestAnimationFrame(f);};
 new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)requestAnimationFrame(f);}).observe(cv);
 window.__leaves=()=>{run=true;requestAnimationFrame(f);};}}
const cio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;cio.unobserve(en.target);if(RM)return;const el=en.target,to=+el.dataset.count,t0=performance.now();const g=t=>{const k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(g);};requestAnimationFrame(g);}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
const addTilt=()=>{if(RM||!HOVER)return;document.querySelectorAll('.tile,.wc,.city,.trip,.cc').forEach(el=>{if(el.dataset.t)return;el.dataset.t=1;el.classList.add('tilt');const g=document.createElement('span');g.className='glare';el.appendChild(g);
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.classList.add('hov');el.style.transform=`perspective(900px) rotateY(${((x-.5)*10).toFixed(2)}deg) rotateX(${((.5-y)*8).toFixed(2)}deg)`;el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%');});
 el.addEventListener('pointerleave',()=>{el.classList.remove('hov');el.style.transform='';});});};
document.querySelectorAll('.tour,.ap').forEach(sec=>sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();sec.style.setProperty('--sx',(e.clientX-r.left)+'px');sec.style.setProperty('--sy',(e.clientY-r.top)+'px');}));
if(!RM&&HOVER)document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.pill');document.querySelectorAll('.pill.mag').forEach(x=>{if(x!==b){x.classList.remove('mag');x.style.transform='';}});if(!b)return;const r=b.getBoundingClientRect();b.classList.add('mag');b.style.transform=`translate(${((e.clientX-r.left-r.width/2)*.18).toFixed(1)}px,${((e.clientY-r.top-r.height/2)*.25).toFixed(1)}px)`;});
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.remove('pre');io.unobserve(en.target);}}),{rootMargin:'0px 0px -8% 0px'});
const arm=()=>{if(RM)return;document.querySelectorAll('.view:not([hidden]) .rv').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pre');io.observe(el);}});};
const prog=$('#prog'),frame=$('#heroFrame');let tick=false;
const onScroll=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?(y/h).toFixed(4):0})`;if(RM)return;
 if(!$('#v-home').hidden){const r=frame.parentElement.getBoundingClientRect();const p=Math.min(1,Math.max(0,1-(r.top+120)/innerHeight));frame.style.transform=`scale(${(0.9+0.1*p).toFixed(4)})`;
  const pin=$('#pin').getBoundingClientRect();const q=Math.min(1,Math.max(0,(innerHeight*.9-pin.top)/(innerHeight*.55)));const n=Math.round(q*1.15*wspans.length);wspans.forEach((s,i)=>{const on=i<n;s.classList.toggle('on',on);s.classList.toggle('hot',on&&s.hasAttribute('data-hot'));});}
 const pg=['shanghai','dalian'].map(x=>$('#v-'+x)).find(x=>!x.hidden);if(pg){const im=pg.querySelector('.sh .bg');if(im)im.style.transform=`translateY(${Math.min(y*0.25,200).toFixed(1)}px)`;
  const ids=[...pg.querySelectorAll('.lnav [data-go]')];let on=null;for(const b of ids){const s=document.getElementById(b.dataset.go);if(s&&s.getBoundingClientRect().top<160)on=b;}ids.forEach(b=>b.classList.toggle('on',b===on));}
});};
addEventListener('scroll',onScroll,{passive:true});

/* ================= routing: overview · shanghai · dalian · dates ================= */
const VIEWS=['home','shanghai','dalian','dates','family','inquire'],TITLES={home:'',shanghai:'Shanghai',dalian:'Dalian',dates:'Packages & dates',family:'Family camp',inquire:'Inquire'};
let cur='';
const show=v=>{const n=VIEWS.includes(v)&&(INQ_ON||v!=='inquire')?v:'home';document.documentElement.dataset.open=n;
 VIEWS.forEach(x=>{$('#v-'+x).hidden=x!==n;});
 if(n==='inquire'&&!FORM_ON&&!$('#iqFrame'))$('#v-inquire').innerHTML=`<iframe id="iqFrame" src="${INQUIRY_URL}" title="Inquiry form"></iframe>`;
 if(n!=='shanghai'){tourv.pause();filmv.pause();}
 document.querySelectorAll('.gn nav button').forEach(b=>b.toggleAttribute('aria-current',false));
 const nb=document.querySelector(`.gn nav [data-view="${n}"]`);if(nb)nb.setAttribute('aria-current','page');
 document.title=(TITLES[n]?TITLES[n]+' · Summer Academy 2027':'Summer School in China 2027, Shanghai & Dalian')+' | Maple Leaf Global Summer Academy';
 requestAnimationFrame(()=>{s1();arm();addTilt();onScroll();if(n==='home'&&window.__leaves)window.__leaves();});return n;};
const setView=v=>{if(v!==cur){cur=show(v);try{history.pushState(null,'',v==='home'?location.pathname+location.search:'#'+v);}catch(e){}}scrollTo({top:0,behavior:'auto'});};
const route=()=>{const h=location.hash.slice(1);const n=VIEWS.includes(h)&&(INQ_ON||h!=='inquire')?h:'home';if(n===cur)return;cur=show(n);scrollTo(0,0);};
document.addEventListener('click',e=>{
 const lbB=e.target.closest('[data-lb]');if(lbB){open(pics.findIndex(p=>p[0]===lbB.dataset.lb));return;}
 const b=e.target.closest('[data-view],[data-go]');if(!b)return;
 if(b.dataset.city&&b.dataset.city!==city)setCity(b.dataset.city);
 if(b.dataset.view)setView(b.dataset.view);
 else{const el=document.getElementById(b.dataset.go);if(el)el.scrollIntoView({behavior:RM?'auto':'smooth'});}
});
/* ================= floating contact (WhatsApp / WeChat) ================= */
{const fc=$('#fc'),fw=$('#fcw'),wp=$('#wxp');
 const setWx=o=>{wp.hidden=!o;fw.setAttribute('aria-expanded',o);tuck();};
 const tuck=()=>fc.classList.toggle('tuck',scrollY<innerHeight*.5&&wp.hidden);
 fw.addEventListener('click',()=>setWx(wp.hidden));$('#wxx').addEventListener('click',()=>setWx(false));
 document.addEventListener('pointerdown',e=>{if(!wp.hidden&&!fc.contains(e.target))setWx(false);});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!wp.hidden)setWx(false);});
 addEventListener('scroll',tuck,{passive:true});addEventListener('resize',tuck);tuck();}
addEventListener('popstate',route);addEventListener('hashchange',route);
cur=show(location.hash.slice(1));
}
