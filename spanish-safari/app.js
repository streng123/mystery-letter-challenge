const raw=[
['Sunny Plains','🎨',
'Colors|🔴 rojo Red|🔵 azul Blue|🟢 verde Green|🟡 amarillo Yellow|🟣 morado Purple|⚫ negro Black',
'Numbers|1️⃣ uno One|2️⃣ dos Two|3️⃣ tres Three|4️⃣ cuatro Four|5️⃣ cinco Five|6️⃣ seis Six|7️⃣ siete Seven|8️⃣ ocho Eight|9️⃣ nueve Nine|🔟 diez Ten',
'Animals|🦁 león Lion|🐘 elefante Elephant|🦒 jirafa Giraffe|🐒 mono Monkey|🦓 cebra Zebra|🐊 cocodrilo Crocodile'],
['Mango Grove','🥭',
'Food|🍎 manzana Apple|🍌 plátano Banana|🍞 pan Bread|🧀 queso Cheese|🥛 leche Milk|🍓 fresa Strawberry',
'Family|👩 mamá Mom|👨 papá Dad|👵 abuela Grandma|👴 abuelo Grandpa|👧 hermana Sister|👦 hermano Brother',
'Body|👁️ ojo Eye|👂 oreja Ear|👃 nariz Nose|👄 boca Mouth|🖐️ mano Hand|🦶 pie Foot'],
['Cloud Peak','🏔️',
'Clothes|👕 camiseta T-shirt|👖 pantalones Pants|👗 vestido Dress|👟 zapato Shoe|🧢 gorra Cap|🧦 calcetines Socks',
'Weather|☀️ sol Sun|🌧️ lluvia Rain|☁️ nube Cloud|❄️ nieve Snow|💨 viento Wind|🌈 arcoíris Rainbow',
'School|📚 libros Books|✏️ lápiz Pencil|🎒 mochila Backpack|📏 regla Ruler|✂️ tijeras Scissors|📓 cuaderno Notebook'],
['River Camp','⛺',
'Actions|🏃 correr Run|🏊 nadar Swim|💃 bailar Dance|😴 dormir Sleep|📖 leer Read|🎤 cantar Sing',
'At home|🛏️ cama Bed|🚪 puerta Door|🪑 silla Chair|🔑 llave Key|🪟 ventana Window|🪞 espejo Mirror',
'Outdoors|🌳 árbol Tree|🌸 flor Flower|🌙 luna Moon|⭐ estrella Star|🪨 piedra Rock|🌊 ola Wave'],
['Parrot Island','🦜',
'Animal phrases|🦁 El_león_duerme The_lion_sleeps|🐒 El_mono_come The_monkey_eats|🐘 El_elefante_camina The_elephant_walks|🦓 La_cebra_corre The_zebra_runs',
'Color phrases|🍎 La_manzana_es_roja The_apple_is_red|🍌 El_plátano_es_amarillo The_banana_is_yellow|🌳 El_árbol_es_verde The_tree_is_green|🎒 La_mochila_es_azul The_backpack_is_blue',
'Things I like|🏊 Me_gusta_nadar I_like_to_swim|📖 Me_gusta_leer I_like_to_read|🎤 Me_gusta_cantar I_like_to_sing|💃 Me_gusta_bailar I_like_to_dance'],
['Fiesta Town','🎉',
'Meeting friends|👋 Buenos_días Good_morning|😊 Me_llamo_Luna My_name_is_Luna|🤝 Mucho_gusto Nice_to_meet_you|🙋 Hasta_luego See_you_later',
'At the café|💧 Agua,_por_favor Water,_please|🌮 Quiero_un_taco I_want_a_taco|🥛 Quiero_leche I_want_milk|🙏 Muchas_gracias Thank_you_very_much',
'At the market|💰 ¿Cuánto_cuesta? How_much_does_it_cost?|🍎 Quiero_dos_manzanas I_want_two_apples|🛍️ Una_bolsa,_por_favor A_bag,_please|👋 ¡Hasta_pronto! See_you_soon!']]
const lessons=[],worlds=raw.map(([name,icon,...topics],w)=>({name,icon,ids:topics.map(t=>{
 const [title,...words]=t.split('|'),id=lessons.length
 lessons.push({title,w,words:words.map(s=>{let [pic,es,en]=s.split(' ').map(x=>x.replaceAll('_',' '));return {pic,es,en,id}})})
 return id
})}))
const all=lessons.flatMap(l=>l.words),app=document.querySelector('main'),key='spanishSafari1'
let d={done:[],stars:0,stats:{},level:0,day:'',slow:false},temp=false
try{Object.assign(d,JSON.parse(localStorage.getItem(key)))}catch{temp=true}
function save(){try{localStorage.setItem(key,JSON.stringify(d))}catch{temp=true}}
const day=()=>new Date().toDateString(), weak=()=>all.filter(x=>d.stats[x.es]?.need),next=()=>lessons.findIndex((l,i)=>!d.done.includes(i)),shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// Local calendar days keep review dates stable across daylight saving changes.
function today(){
 const now=new Date()
 return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000
}
const intervals=[1,3,7,14],complete=i=>worlds[i].ids.every(j=>d.done.includes(j))
if(!d.passed){
 d.passed=worlds.map((_,i)=>i).filter(complete)
 d.ratings={}
 d.streak=0
 d.best=0
 for(const a of Object.values(d.stats)){a.rank=0;a.due=today()}
 save()
}
const passed=i=>d.passed.includes(i)
const openWorld=()=>Math.min(worlds.length-1,d.passed.length)
const pending=()=>complete(openWorld())&&!passed(openWorld())
const seen=()=>all.filter(y=>d.stats[y.es]?.tries)
const due=()=>seen().filter(y=>d.stats[y.es].due<=today())
const mastered=()=>seen().filter(y=>d.stats[y.es].rank===5)
const streak=()=>today()-d.lastDay<=1?d.streak:0
const priorWords=()=>seen().filter(y=>(d.stats[y.es].introduced??-1)<today())
const warm=()=>priorWords().length>=5&&d.warmed!==today()&&d.skipped!==today()
const daysLabel=n=>n+' day'+(n===1?'':'s')
function skipWarm(){d.skipped=today();save();start(id,'lesson',true)}
const stars=n=>'⭐'.repeat(n)+'☆'.repeat(3-n)
const grade=()=>score===items.length?3:score/items.length>=.7?2:1
const challengeBtn=i=>btn((passed(i)?'Replay challenge':'🏆 Level challenge')+'<small>6 questions · all three topics</small>',"start("+i+",'challenge')",'wide mint')
function continueSafari(){
 if(pending())return start(openWorld(),'challenge')
 start(Math.max(0,next()))
}
function prioritize(pool){
 const priority=y=>{
  const a=d.stats[y.es]
  if(!a)return 0
  return (a.need?10000:0)+(a.due<=today()?1000:0)+Math.min(300,Math.max(-30,today()-a.due))+10*(1-a.right/a.tries)
 }
 return shuffle(pool).sort((a,b)=>priority(b)-priority(a))
}
function schedule(a,ok){
 const t=today()
 if(!ok){
  a.rank=0;a.due=t
 }else if(!a.rank||a.due<=t){
  a.rank=Math.min(5,(a.rank||0)+1)
  a.due=t+(intervals[a.rank-1]||14)
 }
}
function markDay(){
 const t=today()
 if(d.lastDay===t)return
 d.streak=d.lastDay===t-1?d.streak+1:1
 d.best=Math.max(d.best||0,d.streak)
 d.lastDay=t
}
function statusStrip(){
 return '<div class=strip><span>🔥 '+streak()+' day'+(streak()===1?'':'s')+'</span><span>🌱 '+mastered().length+' mastered</span>'+btn(due().length?'Review '+Math.min(5,due().length)+' ›':'Practice ›',due().length?"start(-1,'smart')":"practice()",'flat')+'</div>'
}
function progressPanel(){
 const words=seen(),tries=words.reduce((n,y)=>n+d.stats[y.es].tries,0),right=words.reduce((n,y)=>n+d.stats[y.es].right,0)
 const metric=(v,t)=>'<div><strong>'+v+'</strong><small>'+t+'</small></div>'
 const rows=lessons.map((l,j)=>{
  const details=l.words.map(y=>{
   const a=d.stats[y.es]
   const label=!a?'New':a.need?'Needs practice':a.rank===5?'Mastered':a.rank>1?'Growing':'Learning'
   const days=a?.due-today()
   return '<div class="row list"><span>'+y.es+'<small>'+y.en+'</small></span><small>'+label+(a?'<br>'+a.right+'/'+a.tries+' · '+(days<=0?'Due now':new Date(a.due*86400000).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})):'')+'</small></div>'
  }).join('')
  return '<details><summary>'+l.title+' '+(d.ratings[j]?stars(d.ratings[j]):d.done.includes(j)?'✓':'')+'</summary>'+details+'</details>'
 }).join('')
 return `<section class="card report"><div class=metrics>${metric(mastered().length+' / '+all.length,'Mastered')}${metric(tries?Math.round(right/tries*100)+'%':'—','First try')}${metric(due().length,'Due for review')}${metric(daysLabel(streak()),'Current streak')}</div><p class=info>Best streak · ${daysLabel(d.best)}</p><h2>Word progress</h2><p class=info>First-try success schedules review in 1, 3, 7 and 14 days. Pass all four reviews to master a word. A miss brings it back today. Extra practice never skips ahead.</p>${rows}<p class=info>Lesson stars show the best result. Earn one for finishing, two for at least 70% correct on the first try and three for 100%. Replay older lessons to earn ratings.</p></section>`
}

const paths=['M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22','M4 7H20V21H4ZM8 3H16M9 14L11 16L16 11','M4 4H20V14Q12 26 4 14ZM4 6H1Q1 13 4 13M20 6H23Q23 13 20 13M12 18V22M7 22H17','M3 21V16H7V21ZM10 21V10H14V21ZM17 21V3H21V21Z']
const btn=(label,action,cls='')=>`<button class="${cls}" onclick="${action}">${label}</button>`
function show(html,tab=-1){
 stopVoice()
 app.innerHTML=(tab<0?'':`<header><img src="lion.svg" alt=""><span>Spanish Safari</span><b>⭐ ${d.stars}</b></header>`)+html+'<div role=status id="voice"></div>'+(temp?'Progress is temporary in this browser.':'')+(tab<0?'':'<nav>'+['Map','Practice','Rewards','Parents'].map((s,i)=>btn(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[i]}"/></svg>${s}`,['home()','practice()','rewards()','parents()'][i],tab===i?'on':'')).join('')+'</nav>')
 window.scrollTo(0,0)
}
const stickers=['🦁','🦋','🦉','🐢','🐬','🦜']
function home(arrival=-1){
 let n=next()
 show(`<div class=hero><svg viewBox="0 0 400 200" preserveAspectRatio="none"><circle cx="300" cy="91" r="78" fill="#ffed91"/><path fill="#eab560" d="M0 160L90 115L150 145L237 101L350 154L400 110V200H0"/><path fill="#ffe7a0" d="M0 148Q130 202 240 165T400 143V200H0"/><path fill="#648a55" d="M374 152l3-59-24-20 6-1 19 12 10-21 4 1-10 28 4 60"/><path fill="#779f50" d="M329 74Q334 54 356 55Q374 30 405 46V74Z"/></svg><img src="lion.svg" alt="Leo the lion"><h1>¡Hola!</h1><p>${pending()?'Level '+(openWorld()+1)+' · Review':n<0?'You finished the safari!':warm()?'5 quick questions':'Up next · '+lessons[n].title}</p>${btn(pending()?'Challenge ›':n<0?'Play again ›':warm()?'Warm up ›':n?'Continue ›':'Start safari ›','continueSafari()','go')}</div>
 ${arrival<0?statusStrip():''}<div class=trail><svg viewBox="0 0 400 838" preserveAspectRatio="none"><path d="M90 -20V75 C90 155 310 132 310 209 S90 263 90 343 S310 397 310 477 S90 531 90 611 S310 665 310 745V850" fill="none" stroke="#fff6d9" stroke-width="26"/><path d="M90 -20V75 C90 155 310 132 310 209 S90 263 90 343 S310 397 310 477 S90 531 90 611 S310 665 310 745V850" fill="none" stroke="#d3b485" stroke-width="4" stroke-dasharray="9 10"/></svg>${worlds.map(({icon,name,ids},i)=>{
 let a='world('+i+')',count=ids.filter(j=>d.done.includes(j)).length
 let arriving=arrival>=0&&i===arrival+1
 return `<div class="stop ${passed(i)?'done':''} ${arriving?'arrived':''}"><span class=leaf style="${i%2?'left':'right'}:1%;top:80%">${['🌵','🌴','🪨','🌿','🌺','🌴'][i]}</span>${btn(icon,a,'coin '+(i===openWorld()&&!passed(i)?'current':''))}${arriving?btn('<small>Level '+(i+1)+' unlocked!</small>'+name+'<strong>Start '+lessons[n].title+' ›</strong>','start('+n+')','tag go'):btn('<small>'+(i>openWorld()?'🔒 Level '+(i+1):passed(i)?'✓ Complete':count===3?'🏆 Challenge':count+' of 3 lessons')+'</small>'+name,a,'tag')}</div>`}).join('')}</div>`,0)
 if(arrival>=0)celebrate(arrival)
}
function celebrate(i){
 const stops=app.querySelectorAll('.stop'),from=stops[i],to=stops[i+1]
 const banner=document.createElement('section')
 banner.className='victory'
 banner.setAttribute('role','status')
 banner.innerHTML=`<div class=award>${stickers[i]}</div><div><small>LEVEL ${i+1} COMPLETE · 3/3 ✓</small><h2>${worlds[i].name}</h2><small>Challenge · ${score}/${items.length} first try</small></div>`
 from.append(banner)
 if(!to){
  banner.classList.add('final')
  banner.insertAdjacentHTML('beforeend','<div><h1>Safari complete!</h1><p>All 18 lessons and 6 stickers!</p>'+btn('See my stickers','rewards()','go')+'</div>')
 }
 const trail=from.parentElement
 app.querySelector('.hero').remove()
 stops.forEach((stop,j)=>{if(j<i)stop.style.display='none'})
 const path=trail.querySelector('svg')
 trail.classList.add('journey')
 function fit(){
  trail.style.paddingTop=(banner.offsetHeight+18)+'px'
  path.style.top=(banner.offsetHeight+10-i*134)+'px'
  path.style.clipPath='inset('+(i*134+8)+'px 0 0)'
 }
 fit()
 if(window.ResizeObserver){
  const observer=new ResizeObserver(()=>{if(banner.isConnected)fit();else observer.disconnect()})
  observer.observe(banner)
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const navHeight=app.querySelector('nav').offsetHeight
 const visible=innerHeight-navHeight
 const height=to?banner.offsetHeight+268:banner.offsetHeight+134
 if(banner.getBoundingClientRect().top+height>visible)window.scrollTo(0,Math.max(0,banner.getBoundingClientRect().top-10))
 if(!to)return
 const target=to.querySelector('.tag')
 target.focus({preventScroll:true})
 const lion=document.createElement('img')
 lion.src='lion.svg';lion.alt='';lion.className='explorer'
 const dest=to.querySelector('.coin')
 dest.append(lion)
 if(reduced||!lion.animate)return
 const a=from.querySelector('.coin').getBoundingClientRect(),b=dest.getBoundingClientRect()
 const dx=a.left-b.left,dy=a.top-b.top
 lion.animate([{transform:`translate(${dx}px,${dy}px) scale(.8)`},{transform:`translate(${dx*.52}px,${dy*.6}px) scale(1.15)`},{transform:'translate(0,0)'}],{duration:1050,delay:500,fill:'backwards',easing:'ease-in-out'})
}
function world(i){
 const w=worlds[i]
 const locks='<p>Finish '+(worlds[i-1]?.name||'')+' to unlock these lessons.</p><p>'+w.ids.map(j=>lessons[j].title).join(' · ')+'</p>'+btn('Continue safari','continueSafari()','go')
 const links=w.ids.map(j=>btn((d.done.includes(j)?'✓ ':'')+lessons[j].title+(d.ratings[j]?'<small>'+stars(d.ratings[j])+'</small>':''),'start('+j+')','wide')).join('')
 show(`<div class=panel><span class=big>${w.icon}</span><h1>${w.name}</h1>${i>openWorld()?locks:links+(complete(i)?challengeBtn(i):'<p class=info>Finish all three lessons to unlock the level challenge.</p>')}</div>`,0)
}
function practice(){
 show(`<div class=panel><h1>Practice</h1>${seen().length?btn('🌱 Smart practice<small>'+due().length+' due · Tricky words first</small>',"start(-1,'smart')",'wide'):''}${btn((d.day===day()?'✓ Daily challenge complete':'☀️ Daily challenge')+'<small>Five questions · one bonus star per day</small>',"start(-1,'daily')",'wide mint')}${weak().length?btn('Review tricky words ('+weak().length+')',"start(-1,'review')",'wide'):''}<h2>Pick a topic</h2><select id=topic onchange="topicId=+this.value;document.querySelector('.speechGames button:last-of-type').textContent=topicId<12?'🖼 Name the picture':'💬 Say the phrase'" style="max-width:100%">${lessons.map((l,i)=>'<option value="'+i+'" '+(topicId===i?'selected':'')+'>'+l.title+'</option>').join('')}</select><div class="card speechGames"><h2>Listen & speak</h2>${btn('🎧 Listening challenge',"start(topicId,'ears')","wide mint")}${btn('🗣 Repeat after me',"start(topicId,'repeat')","wide")}${btn(topicId<12?'🖼 Name the picture':'💬 Say the phrase',"start(topicId,'name')","wide")}<small>Listen, say it aloud, and replay as often as you like.</small></div><h2>More games</h2><div class=grid>${['Flashcards','Picture match' ,'Memory match','Spelling','Build a sentence','Missing word','Role-play'].map((s,i)=>btn(s,"choose("+i+")")).join('')}</div><p class=info>Sentence games use phrase topics. Role-play takes you to Fiesta Town.</p></div>`,1)
}
function choose(i){let j=+document.querySelector('#topic').value;if(i===3&&j>=12)i=4;if(i===6&&j<15)j=15;if((i===4||i===5)&&j<12)j=12;start(j,['learn','quiz','memory','spell','build','gap','role'][i])}
function rewards(){
 show('<div class=panel><h1>Safari stickers</h1><p>Finish each destination to collect its sticker.</p><div class=grid>'+worlds.map((w,i)=>'<div class=card><span class=big>'+(passed(i)?stickers[i]:'🔒')+'</span>'+w.name+'</div>').join('')+'</div></div>',2)
}
function parents(){
 show(`<div class=panel><h1>Parent dashboard</h1><p>${d.done.length} of 18 lessons complete<br>${Object.keys(d.stats).length} of ${all.length} items tried</p>${progressPanel()}<div class=card><label class=row>Difficulty<select onchange="d.level=+this.value;save()">${['Easy · 2 choices','Regular · 3','Hard · 4'].map((v,i)=>'<option '+(i===d.level?'selected':'')+' value="'+i+'">'+v+'</option>').join('')}</select></label><h2>Spanish voice</h2><label>Listen to<select id="sample" style="display:block;max-width:100%;width:100%;margin:8px auto 16px" onchange="previewVoice()"><option>La manzana es roja</option><option>amarillo</option><option>jirafa</option><option>Buenos días</option><option>¿Cuánto cuesta?</option></select></label><label>Voice<select id="voices" style="display:block;max-width:100%;width:100%;margin-top:8px" onchange="previewVoice()"></select></label>${speedPicker(true)}<div class="grid">${btn('▶ Replay','previewVoice()')}${btn('Use voice','useVoice()','go')}</div><small id="voiceNote" role="status"></small><small style="margin-top:12px">Device voices vary by browser and may need internet. Both built-in voices work offline.</small></div>${speechSettings()}<h2>Needs practice</h2>${weak().map(x=>'<div class="list row">'+x.es+' · '+x.en+'</div>').join('')||'<p>No tricky words yet.</p>'}<h2>First-try scores</h2>${lessons.map(l=>{let a=l.words.map(x=>d.stats[x.es]).filter(Boolean);return '<div class="row list">'+l.title+'<small>'+a.reduce((s,x)=>s+x.right,0)+' / '+a.reduce((s,x)=>s+x.tries,0)+'</small></div>'}).join('')}<p class=info>Progress stays in this browser on this device. No account needed. · v1.5</p></div>`,3)
 refreshVoices()
}
// Mexican Spanish clips synthesized with Piper es_MX-ald-medium.
const clipOffsets={"rojo": [0, 4903], "azul": [4903, 9335], "verde": [9335, 16118], "amarillo": [16118, 24155], "morado": [24155, 30155], "negro": [30155, 38662], "uno": [38662, 41840], "dos": [41840, 46272], "tres": [46272, 52585], "cuatro": [52585, 57488], "cinco": [57488, 65212], "seis": [65212, 69174], "siete": [69174, 78935], "ocho": [78935, 87913], "nueve": [87913, 94696], "diez": [94696, 100539], "león": [100539, 105128], "elefante": [105128, 114106], "jirafa": [114106, 124181], "mono": [124181, 129867], "cebra": [129867, 137747], "cocodrilo": [137747, 144844], "manzana": [144844, 150687], "plátano": [150687, 161075], "pan": [161075, 165507], "queso": [165507, 171820], "leche": [171820, 179074], "fresa": [179074, 185857], "mamá": [185857, 191230], "papá": [191230, 198484], "abuela": [198484, 206208], "abuelo": [206208, 212051], "hermana": [212051, 219775], "hermano": [219775, 227185], "ojo": [227185, 231461], "oreja": [231461, 237931], "nariz": [237931, 244087], "boca": [244087, 251184], "mano": [251184, 257497], "pie": [257497, 262400], "camiseta": [262400, 272318], "pantalones": [272318, 280669], "vestido": [280669, 292154], "zapato": [292154, 304580], "gorra": [304580, 312304], "calcetines": [312304, 321909], "sol": [321909, 326028], "lluvia": [326028, 335006], "nube": [335006, 341006], "nieve": [341006, 347789], "viento": [347789, 357550], "arcoíris": [357550, 364647], "libros": [364647, 370647], "lápiz": [370647, 376647], "mochila": [376647, 386722], "regla": [386722, 395073], "tijeras": [395073, 403267], "cuaderno": [403267, 408326], "correr": [408326, 413699], "nadar": [413699, 420482], "bailar": [420482, 426952], "dormir": [426952, 430601], "leer": [430601, 436601], "cantar": [436601, 445579], "cama": [445579, 452833], "puerta": [452833, 459460], "silla": [459460, 469221], "llave": [469221, 477101], "ventana": [477101, 489370], "espejo": [489370, 499915], "árbol": [499915, 503877], "flor": [503877, 507369], "luna": [507369, 511958], "estrella": [511958, 520309], "piedra": [520309, 526936], "ola": [526936, 531055], "El león duerme": [531055, 538309], "El mono come": [538309, 551675], "El elefante camina": [551675, 565825], "La cebra corre": [565825, 574803], "La manzana es roja": [574803, 584564], "El plátano es amarillo": [584564, 598714], "El árbol es verde": [598714, 607378], "La mochila es azul": [607378, 619647], "Me gusta nadar": [619647, 629408], "Me gusta leer": [629408, 639640], "Me gusta cantar": [639640, 651596], "Me gusta bailar": [651596, 663081], "Buenos días": [663081, 671118], "Me llamo Luna": [671118, 682133], "Mucho gusto": [682133, 694402], "Hasta luego": [694402, 702753], "Agua, por favor": [702753, 715649], "Quiero un taco": [715649, 726821], "Quiero leche": [726821, 735955], "Muchas gracias": [735955, 746343], "¿Cuánto cuesta?": [746343, 755007], "Quiero dos manzanas": [755007, 765395], "Una bolsa, por favor": [765395, 777821], "¡Hasta pronto!": [777821, 788993], "¡Hola!": [788993, 792798]}
// Kokoro-82M v1.0, ef_dora, Latin American Spanish phonemes
const doraIndex={"rojo": [0, 5948], "azul": [5948, 12040], "verde": [12040, 17988], "amarillo": [17988, 25088], "morado": [25088, 31612], "negro": [31612, 37848], "uno": [37848, 43220], "dos": [43220, 48592], "tres": [48592, 54108], "cuatro": [54108, 60344], "cinco": [60344, 66580], "seis": [66580, 71664], "siete": [71664, 77756], "ocho": [77756, 83704], "nueve": [83704, 89652], "diez": [89652, 95168], "león": [95168, 101260], "elefante": [101260, 108936], "jirafa": [108936, 115892], "mono": [115892, 121408], "cebra": [121408, 127212], "cocodrilo": [127212, 135176], "manzana": [135176, 142132], "plátano": [142132, 148944], "pan": [148944, 154460], "queso": [154460, 160408], "leche": [160408, 166500], "fresa": [166500, 172736], "mamá": [172736, 178684], "papá": [178684, 184920], "abuela": [184920, 191444], "abuelo": [191444, 197824], "hermana": [197824, 204492], "hermano": [204492, 211016], "ojo": [211016, 216820], "oreja": [216820, 223632], "nariz": [223632, 229868], "boca": [229868, 236104], "mano": [236104, 241620], "pie": [241620, 246272], "camiseta": [246272, 254236], "pantalones": [254236, 262200], "vestido": [262200, 269444], "zapato": [269444, 276400], "gorra": [276400, 282348], "calcetines": [282348, 290312], "sol": [290312, 295396], "lluvia": [295396, 301344], "nube": [301344, 307292], "nieve": [307292, 313240], "viento": [313240, 319764], "arcoíris": [319764, 327152], "libros": [327152, 333676], "lápiz": [333676, 339768], "mochila": [339768, 346580], "regla": [346580, 352528], "tijeras": [352528, 359340], "cuaderno": [359340, 366152], "correr": [366152, 372244], "nadar": [372244, 378480], "bailar": [378480, 385004], "dormir": [385004, 391240], "leer": [391240, 397044], "cantar": [397044, 403712], "cama": [403712, 409372], "puerta": [409372, 415896], "silla": [415896, 421988], "llave": [421988, 427936], "ventana": [427936, 434892], "espejo": [434892, 441848], "árbol": [441848, 447796], "flor": [447796, 453312], "luna": [453312, 458972], "estrella": [458972, 466360], "piedra": [466360, 472596], "ola": [472596, 477968], "El león duerme": [477968, 487228], "El mono come": [487228, 495912], "El elefante camina": [495912, 506612], "La cebra corre": [506612, 515296], "La manzana es roja": [515296, 526860], "El plátano es amarillo": [526860, 539720], "El árbol es verde": [539720, 549988], "La mochila es azul": [549988, 560544], "Me gusta nadar": [560544, 569948], "Me gusta leer": [569948, 579496], "Me gusta cantar": [579496, 589476], "Me gusta bailar": [589476, 599312], "Buenos días": [599312, 607852], "Me llamo Luna": [607852, 616824], "Mucho gusto": [616824, 625796], "Hasta luego": [625796, 633904], "Agua, por favor": [633904, 643884], "Quiero un taco": [643884, 653144], "Quiero leche": [653144, 661396], "Muchas gracias": [661396, 670944], "¿Cuánto cuesta?": [670944, 679916], "Quiero dos manzanas": [679916, 690904], "Una bolsa, por favor": [690904, 702612], "¡Hasta pronto!": [702612, 711152], "¡Hola!": [711152, 716668]}
let dora
const doraReady=fetch('./dora.bin').then(r=>r.ok?r.blob():null).then(b=>{if(b?.size===716668)dora=b}).catch(()=>{})
const player=new Audio()
let generation=0,activeURL,pack
const voiceReady=fetch('./voice-v1.bin').then(r=>{
 if(!r.ok)throw Error('Voice unavailable')
 return r.blob()
}).then(b=>{if(b.size===792798)pack=b}).catch(()=>{})
function stopVoice(){
 generation++
 try{
  const synth=window.speechSynthesis
  if(synth?.speaking||synth?.pending)synth.cancel()
 }catch{}
 player.pause()
 if(activeURL){URL.revokeObjectURL(activeURL);activeURL=null}
}
function spanishVoices(){
 const rank=v=>(/premium/i.test(v.name)?30:/enhanced|natural|neural/i.test(v.name)?20:0)+(v.localService?4:0)+(v.default?2:0)+(/^es[-_]MX/i.test(v.lang)?1:0)
 return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^es(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>rank(b)-rank(a))
}
const voiceId=v=>JSON.stringify([v.voiceURI,v.name,v.lang])
function refreshVoices(){
 const select=document.getElementById('voices')
 if(!select)return
 const previous=select.value||d.voice||'dora',list=spanishVoices()
 select.replaceChildren(new Option('Dora · Built-in','dora'),new Option('Automatic · '+(list[0]?.name||'Device Spanish'),'auto'))
 for(const v of list)select.add(new Option(v.name+' · '+v.lang,voiceId(v)))
 select.add(new Option('Mexican Spanish · Built-in','built'))
 select.value=previous
 if(!select.value)select.value='auto'
 voiceNote()
}
function voiceNote(){
 const select=document.getElementById('voices')
 if(!select)return
 const active=Array.from(select.options).find(o=>o.value===(d.voice||'dora'))
 document.getElementById('voiceNote').textContent=!active?'Saved voice unavailable. Using automatic selection.':active.selected?'Current voice · '+active.text:'Preview only. Tap Use voice to save.'
}
function previewVoice(){
 voiceNote()
 speak(document.getElementById('sample').value,document.getElementById('voices').value)
}
function useVoice(){
 d.voice=document.getElementById('voices').value
 save()
 voiceNote()
}
window.speechSynthesis?.addEventListener?.('voiceschanged',refreshVoices)
async function speak(s,choice=d.voice||'dora'){
 stopVoice()
 const modern=choice==='dora',token=generation,range=(modern?doraIndex:clipOffsets)[s]
 if((!modern&&choice!=='built')||!range)return deviceVoice(s,choice,token)
 if(modern&&!dora)await doraReady
 if(!modern&&!pack)await voiceReady
 if(token!==generation)return
 const sound=modern?dora:pack
 if(!sound)return deviceVoice(s,'built')
 try{
  activeURL=URL.createObjectURL(sound.slice(...range,'audio/mpeg'))
  player.src=activeURL
  player.preservesPitch=true
  player.defaultPlaybackRate=player.playbackRate=[1,.82,.68][speed()]
  await player.play()
 }catch{if(token===generation)deviceVoice(s,'built')}
}
function deviceVoice(s,choice='auto',token=generation){
 const msg=document.getElementById('voiceNote')||document.getElementById('voice')
 function fail(){
  if(token!==generation)return
  if(choice!=='built'&&!document.getElementById('voices')&&clipOffsets[s]){
   msg.textContent='Device voice unavailable. Playing built-in audio.'
   speak(s,'dora')
  }else msg.textContent='Audio unavailable. Try another voice under Parents.'
 }
 try{
  const list=spanishVoices()
  const v=list.find(v=>voiceId(v)===choice)||list[0]
  if(!v&&speechSynthesis.getVoices().length)return fail()
  const u=new SpeechSynthesisUtterance(s)
  u.lang=v?.lang||'es-MX'
  if(v)u.voice=v
  u.rate=[1,.78,.60][speed()]
  u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()}
  speechSynthesis.speak(u)
 }catch{fail()}
}
let id,mode,stage,items,k,x,miss,score,locked,tiles,used,first,matched
function start(j,m='lesson',skip=false){
 if(m==='lesson'&&lessons[j].w>openWorld())return home()
 if(m==='challenge'&&!complete(j))return home()
 if(m==='lesson'&&!skip&&!d.done.includes(j)&&warm())m='warm'
 id=j;mode=m;k=score=0
 if(m==='challenge')items=shuffle(worlds[j].ids.flatMap(t=>prioritize(lessons[t].words).slice(0,2)))
 else if(m==='warm'||m==='smart')items=prioritize(m==='warm'?priorWords():seen()).slice(0,5)
 else if(m==='daily')items=prioritize(all.filter(y=>y.id===0||d.done.includes(y.id)||d.stats[y.es])).slice(0,5)
 else if(m==='review')items=shuffle(weak())
 else items=lessons[j].words.slice()
 if(!items.length)return practice()
 if(['name','ears'].includes(m))items=shuffle(items)
 stage=m==='lesson'?'learn':m
 if(stage==='memory')return memory()
 round()
}
const exitGame=()=>mode==='challenge'?world(id):mode==='warm'||mode==='lesson'?world(lessons[id].w):practice()
const activities={challenge:'🏆 Level challenge',smart:'🌱 Smart practice',warm:'☀️ Daily warm-up',review:'🌱 Tricky words',daily:'☀️ Daily challenge'}
function frame(body){
 show(`<div class="game panel"><div class=row>${btn('✕','exitGame()','flat')}<progress value="${k+1}" max="${items.length}"></progress><small>${k+1} / ${items.length}</small></div>${activities[mode]?'<small class=activity>'+activities[mode]+'</small>':''}${body}${mode==='warm'?btn('Skip to lesson','skipWarm()','flat skip'):''}<div id=msg role=status></div><div id=forward></div></div>`)
}
const audioBtn=()=>btn('🔊 '+x.es,'speak(x.es)','mint')
const prompts=[
 ['Greet a friend in the morning.','Introduce yourself as Luna.','Tell someone it’s nice to meet them.','Say goodbye until later.'],
 ['Ask for water politely.','Tell the waiter you want a taco.','Tell the waiter you want milk.','Thank the waiter warmly.'],
 ['Ask the price.','Ask for two apples.','Ask for a bag politely.','Say you’ll see them soon.']]
function round(){
 x=items[k];miss=locked=false
 let list=lessons[x.id].words,kind=stage==='lesson'?(id>=15?'role':id>=12?'build':'quiz'):stage
 if(kind==='repeat'||kind==='name')return talkRound()
 if(kind==='ears')return earsRound(list)
 if(kind==='learn'){
 frame(`<h2>${lessons[id].title}</h2><small>Listen, then say it out loud</small><div class=card><span class=big>${x.pic}</span><h1 lang=es>${x.es}</h1><p>${x.en}</p>${btn('🔊 Listen again','speak(x.es)','mint')}</div>${btn(k+1<items.length?'Next ›':mode==='lesson'?'Let’s play!':'Finish','advance()','go wide')}`)
 }else if(['build','spell','gap'].includes(kind)){
 let spell=kind==='spell',gap=kind==='gap',parts=x.es.split(spell?'':' '),idx=Math.floor(Math.random()*parts.length)
 used=[];tiles=shuffle(parts)
 if(tiles.join(' ')==parts.join(' '))tiles.push(tiles.shift())
 if(gap){let answer=parts[idx];parts[idx]='___';tiles=shuffle([answer,...shuffle([...new Set(list.flatMap(y=>y.es.split(' ')))].filter(t=>t!==answer)).slice(0,2+d.level)])}
 frame(`<h2>${spell?'Spell the word':gap?'What’s missing?':'Build the sentence'}</h2><span class=big>${x.pic}</span><p>${x.en}</p>${btn('🔊 Listen','speak(x.es)','mint')}<div id=answer class="card tiles">${gap?parts.join(' '):'Tap in order'}</div><div class=tiles>${tiles.map((t,i)=>btn(t,gap?'pick(this,'+(t===x.es.split(' ')[idx])+')':'tile(this,'+i+')')).join('')}</div>`)
 }else{
 let role=kind==='role'||(x.id>=15&&kind!=='quiz'),choices=shuffle([x,...shuffle(list.filter(y=>x!==y)).slice(0,1+d.level)])
 frame((role?'<h2>'+prompts[x.id-15][list.indexOf(x)]+'</h2><span class=big>'+x.pic+'</span>':'<h2>Find the picture</h2>'+audioBtn())+'<div class="'+(role?'':'grid')+'">'+choices.map(y=>btn(role?y.es:'<span class=big>'+y.pic+'</span>'+y.en,'pick(this,'+(y===x)+')',role?'wide':'')).join('')+'</div>')
 if(role)return instruct('Choose what you would say.','Elige lo que dirías.',false)
 }
 const guide=kind==='learn'?['Listen and repeat.','Escucha y repite.']:kind==='spell'?['Spell the word.','Deletrea la palabra.']:kind==='build'?['Build the sentence.','Forma la oración.']:kind==='gap'?['Find the missing word.','Busca la palabra que falta.']:['Find the picture.','Busca la imagen.']
 instruct(...guide)
}
function tile(b,i){
 if(locked)return
 let sep=stage==='spell'?'':' '
 if(tiles[i]!==x.es.split(sep)[used.length]){b.dataset.tile='yes';return pick(b,false)}
 used.push(tiles[i]);b.disabled=true;b.className='muted';document.querySelector('#answer').textContent=used.join(sep)
 if(used.join(sep)===x.es)pick(b,true)
}
function record(y,ok){
 let a=d.stats[y.es]??={right:0,tries:0,need:false,introduced:today()}
 schedule(a,ok)
 a.tries++;a.right+=+ok;a.need=!ok
 if(ok){d.stars++;score++}
 save()
}
function pick(b,ok){
 if(locked)return
 let msg=document.querySelector('#msg')
 if(!ok){miss=true;b.classList.add('bad');if(!b.hasAttribute('data-tile'))b.disabled=true;else setTimeout(()=>b.classList.remove('bad'),500);msg.textContent=stage==='ears'?'Listen again and try another answer.':'Try again · '+x.es+' = '+x.en;speak(x.es);return}
 locked=true;b.classList.add('good');record(x,!miss);speak(x.es)
 msg.textContent=(miss?'¡Bien! ':'⭐ ¡Muy bien! ')+x.es+' · '+x.en
 document.querySelector('#forward').innerHTML=btn(k+1===items.length?'Finish':'Next ›','advance()','go wide')
 document.querySelector('#forward button').scrollIntoView({block:'nearest'})
}
function advance(){
 if(++k<items.length)return round()
 if(stage==='learn'&&mode==='lesson'){stage='lesson';k=0;items=shuffle(items);return round()}
 finish()
}
function finish(){
 const bonus=mode==='daily'&&d.day!==day(),lesson=mode==='lesson',challenge=mode==='challenge'
 const firstWin=challenge&&!passed(id)
 if(lesson){
  if(!d.done.includes(id))d.done.push(id)
  d.ratings[id]=Math.max(d.ratings[id]||0,grade())
 }
 if(firstWin)d.passed.push(id)
 if(mode==='warm'||(items.length===5&&['smart','daily'].includes(mode)&&items.every(y=>(d.stats[y.es].introduced??-1)<today())))d.warmed=today()
 if(bonus){d.day=day();d.stars++}
 markDay();save()
 if(firstWin)return home(id)
 const casual=['learn','repeat','name'].includes(stage)
 const title=lesson?lessons[id].title+' complete!':mode==='warm'?'Warmed up!':challenge?'Challenge complete!':'¡Excelente!'
 let action=btn('Practice games','practice()','wide go')
 if(mode==='smart'&&due().length)action=btn('More review · '+Math.min(5,due().length),"start(-1,'smart')",'wide go')
 if(mode==='warm')action=btn('Start '+lessons[id].title,'start('+id+')','wide go')
 if(lesson||challenge){
  if(pending())action=challengeBtn(openWorld())
  else if(next()>=0)action=btn('Next · '+lessons[next()].title,'continueSafari()','wide go')
  else action=btn('See my stickers','rewards()','wide go')
 }
 show(`<div class="panel game"><img src=lion.svg width=110 alt=""><h1>${title}</h1>
 ${lesson?'<div class=rating>'+stars(grade())+'</div><small>'+worlds[lessons[id].w].name+' · '+worlds[lessons[id].w].ids.filter(j=>d.done.includes(j)).length+' of 3 lessons</small>':''}
 <p>${casual?'You practiced '+items.length+' items.':score+' of '+items.length+' on the first try.'}</p>
 <p>🔥 ${streak()}-day streak${bonus?' · ⭐ Daily bonus':''}</p>
 ${action}${lesson&&grade()<3?btn('Try for more stars','start('+id+')','wide'):''}
 ${weak().length?btn('Review tricky words',"start(-1,'review')",'wide'):''}${btn('Back to map','home()','wide')}</div>`)
}
function memory(){
 items=shuffle(items).slice(0,4).map(y=>({...y}));first=null;matched=0;locked=false;k=0
 let cards=shuffle(items.flatMap((y,i)=>[i,i+4]))
 frame('<h2>Match Spanish to English</h2><small>Tap two cards to make a pair.</small><div class=grid>'+cards.map(i=>btn(i<4?items[i].es:items[i-4].pic+' '+items[i-4].en,'pair(this,'+i+')')).join('')+'</div>')
 document.querySelector('progress').value=0;document.querySelector('.row small').textContent='0 / 4'
 instruct('Match each Spanish card to its English pair.','Busca las parejas en español e inglés.',false)
}
function pair(b,i){
 if(locked||first?.b===b)return
 let y=items[i%4];if(i<4)speak(y.es)
 if(!first){first={b,i};b.className='selected';return}
 let a=first;first=null
 if(a.i%4===i%4){
 b.disabled=a.b.disabled=true;b.className=a.b.className='good';speak(y.es);record(y,!y.missed);delete y.missed
 document.querySelector('progress').value=++matched;document.querySelector('.row small').textContent=matched+' / 4'
 if(matched===4)document.querySelector('#forward').innerHTML=btn('Finish','finish()','go wide')
 }else{
 items[a.i%4].missed=y.missed=true;b.className=a.b.className='bad';locked=true;setTimeout(()=>{b.className=a.b.className='';if(app.contains(b))locked=false},650)
 }
}
let topicId=0
const speed=()=>d.speed??(d.slow?1:0)
const speedPicker=(preview=false)=>`<label class="row list">Speed<select aria-label="Spanish playback speed" onchange="d.speed=+this.value;save();${preview?'previewVoice()':"if(stage!=='name')speak(x.es)"}">${['Normal','Slow','Extra slow'].map((name,i)=>'<option value="'+i+'" '+(speed()===i?'selected':'')+'>'+name+'</option>').join('')}</select></label>`
function speechSettings(){
 return `<div class=card><h2>Listening & speaking</h2><label class="row list">Instructions<select onchange="d.guide=this.value;save()">${[['','Off'],['en','English'],['es','Spanish']].map(([v,label])=>'<option value="'+v+'" '+((d.guide||'')===v?'selected':'')+'>'+label+'</option>').join('')}</select></label><p class=info>Uses the device voice at the start of each activity.</p></div>`
}
window.addEventListener('pagehide',stopVoice)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice()})
function instruct(en,es,play=true){
 const resume=()=>{if(play)speak(x.es)}
 if(!d.guide||k!==0||!window.speechSynthesis)return resume()
 const token=generation
 let done=false
 function after(){if(done||generation!==token)return;done=true;resume()}
 try{
  const u=new SpeechSynthesisUtterance(d.guide==='es'?es:en)
  u.lang=d.guide==='es'?'es-MX':'en-US';u.rate=.92
  u.onend=u.onerror=after
  speechSynthesis.speak(u)
  setTimeout(after,6500)
 }catch{after()}
}
function hint(){
 document.getElementById('answerText').textContent=x.es
 speak(x.es)
}
function talkRound(){
 const name=stage==='name'
 frame(`<h2>${name?(x.id<12?'Name the picture':'Say the phrase'):'Repeat after me'}</h2><div class="card talk"><span class=big>${x.pic}</span><strong id=answerText lang=es>${name?'¿…?':x.es}</strong><small>${x.en}</small><div class="row talkButtons">${btn(name?'🔊 Reveal & listen':'🔊 Listen again','hint()','mint')}</div><small>${name?'Say it in Spanish, then check your answer.':'Repeat the Spanish aloud. Tap Next when ready.'}</small></div>${btn(k+1===items.length?(mode==='lesson'?'Let’s play!':'Finish'):'Next ›','advance()','wide go')}${speedPicker()}`)
 instruct(name?'Say it in Spanish.':'Listen and repeat after me.',name?'Dilo en español.':'Escucha y repite.',!name)
}
function earsRound(list){
 const choices=shuffle([x,...shuffle(list.filter(y=>y!==x)).slice(0,1+d.level)])
 frame(`<h2>What did you hear?</h2>${btn('🔊 Listen again','speak(x.es)','mint')}<div class=grid>${choices.map(y=>btn('<span class=big>'+y.pic+'</span>'+y.en,'pick(this,'+(y===x)+')')).join('')}</div>${speedPicker()}`)
 const f=document.getElementById('forward')
 f.after(document.querySelector('.game label'))
 instruct('Listen and choose the matching answer.','Escucha y elige la respuesta correcta.')
}

home()
if(location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('./sw.js').catch(()=>document.querySelector('#voice').textContent='Offline setup failed. Reopen while connected.')

