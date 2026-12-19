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
const day=()=>new Date().toDateString(), weak=()=>all.filter(x=>d.stats[x.es]?.need),openWorld=()=>Math.min(5,Math.floor(d.done.length/3)),next=()=>lessons.findIndex((l,i)=>!d.done.includes(i)),shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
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
 show(`<div class=hero><svg viewBox="0 0 400 200" preserveAspectRatio="none"><circle cx="300" cy="91" r="78" fill="#ffed91"/><path fill="#eab560" d="M0 160L90 115L150 145L237 101L350 154L400 110V200H0"/><path fill="#ffe7a0" d="M0 148Q130 202 240 165T400 143V200H0"/><path fill="#648a55" d="M374 152l3-59-24-20 6-1 19 12 10-21 4 1-10 28 4 60"/><path fill="#779f50" d="M329 74Q334 54 356 55Q374 30 405 46V74Z"/></svg><img src="lion.svg" alt="Leo the lion"><h1>¡Hola!</h1><p>${n<0?'You finished the safari!':'Up next · '+lessons[n].title}</p>${btn(n<0?'Play again ›':n?'Continue ›':'Start safari ›','start('+Math.max(0,n)+')','go')}</div>
 <div class=trail><svg viewBox="0 0 400 838" preserveAspectRatio="none"><path d="M90 -20V75 C90 155 310 132 310 209 S90 263 90 343 S310 397 310 477 S90 531 90 611 S310 665 310 745V850" fill="none" stroke="#fff6d9" stroke-width="26"/><path d="M90 -20V75 C90 155 310 132 310 209 S90 263 90 343 S310 397 310 477 S90 531 90 611 S310 665 310 745V850" fill="none" stroke="#d3b485" stroke-width="4" stroke-dasharray="9 10"/></svg>${worlds.map(({icon,name,ids},i)=>{
 let a='world('+i+')',count=ids.filter(j=>d.done.includes(j)).length
 let arriving=arrival>=0&&i===arrival+1
 return `<div class="stop ${count===3?'done':''} ${arriving?'arrived':''}"><span class=leaf style="${i%2?'left':'right'}:1%;top:80%">${['🌵','🌴','🪨','🌿','🌺','🌴'][i]}</span>${btn(icon,a,'coin '+(i===openWorld()&&count<3?'current':''))}${arriving?btn('<small>Level '+(i+1)+' unlocked!</small>'+name+'<strong>Start '+lessons[n].title+' ›</strong>','start('+n+')','tag go'):btn('<small>'+(i>openWorld()?'🔒 Level '+(i+1):count===3?'✓ Complete':count+' of 3 lessons')+'</small>'+name,a,'tag')}</div>`}).join('')}</div>`,0)
 if(arrival>=0)celebrate(arrival)
}
function celebrate(i){
 const stops=app.querySelectorAll('.stop'),from=stops[i],to=stops[i+1]
 const banner=document.createElement('section')
 banner.className='victory'
 banner.setAttribute('role','status')
 banner.innerHTML=`<div class=award>${stickers[i]}</div><div><small>LEVEL ${i+1} COMPLETE · 3/3 ✓</small><h2>${worlds[i].name}</h2><small>Sticker earned! · ${score}/${items.length} first try</small></div>`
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
 let w=worlds[i]
 show(`<div class=panel><span class=big>${w.icon}</span><h1>${w.name}</h1>${i>openWorld()?'<p>Finish '+worlds[i-1].name+' to unlock these lessons.</p><p>'+w.ids.map(j=>lessons[j].title).join(' · ')+'</p>'+btn('Continue safari','start(next())','go'):w.ids.map(j=>btn((d.done.includes(j)?'✓ ':'')+lessons[j].title,'start('+j+')','wide')).join('')}</div>`,0)
}
function practice(){
 show(`<div class=panel><h1>Practice</h1>${btn((d.day===day()?'✓ Daily challenge complete':'☀️ Daily challenge')+'<small>Five questions · one bonus star per day</small>',"start(-1,'daily')",'wide mint')}${weak().length?btn('Review tricky words ('+weak().length+')',"start(-1,'review')",'wide'):''}<h2>Pick a topic</h2><select id=topic style="max-width:100%">${lessons.map((l,i)=>'<option value="'+i+'">'+l.title+'</option>').join('')}</select><div class=grid>${['Listen & repeat','Picture match','Memory match','Spelling','Build a sentence','Missing word','Role-play'].map((s,i)=>btn(s,"choose("+i+")")).join('')}</div><p class=info>Sentence games use phrase topics. Role-play takes you to Fiesta Town.</p></div>`,1)
}
function choose(i){let j=+document.querySelector('#topic').value;if(i===3&&j>=12)i=4;if(i===6&&j<15)j=15;if((i===4||i===5)&&j<12)j=12;start(j,['learn','quiz','memory','spell','build','gap','role'][i])}
function rewards(){
 show('<div class=panel><h1>Safari stickers</h1><p>Finish each destination to collect its sticker.</p><div class=grid>'+worlds.map((w,i)=>'<div class=card><span class=big>'+(w.ids.every(j=>d.done.includes(j))?stickers[i]:'🔒')+'</span>'+w.name+'</div>').join('')+'</div></div>',2)
}
function parents(){
 show(`<div class=panel><h1>Parent dashboard</h1><p>${d.done.length} of 18 lessons complete<br>${Object.keys(d.stats).length} of ${all.length} items tried</p><div class=card><label class=row>Difficulty<select onchange="d.level=+this.value;save()">${['Easy · 2 choices','Regular · 3','Hard · 4'].map((v,i)=>'<option '+(i===d.level?'selected':'')+' value="'+i+'">'+v+'</option>').join('')}</select></label><h2>Spanish voice</h2><label>Listen to<select id="sample" style="display:block;max-width:100%;width:100%;margin:8px auto 16px" onchange="previewVoice()"><option>La manzana es roja</option><option>amarillo</option><option>jirafa</option><option>Buenos días</option><option>¿Cuánto cuesta?</option></select></label><label>Voice<select id="voices" style="display:block;max-width:100%;width:100%;margin-top:8px" onchange="previewVoice()"></select></label><label class=list style="display:block"><input type=checkbox ${d.slow?'checked':''} onchange="d.slow=this.checked;save();previewVoice()"> Slower Spanish audio</label><div class="grid">${btn('▶ Replay','previewVoice()')}${btn('Use voice','useVoice()','go')}</div><small id="voiceNote" role="status"></small><small style="margin-top:12px">Device voices vary by browser and may need internet. The built-in voice works offline.</small></div><h2>Needs practice</h2>${weak().map(x=>'<div class="list row">'+x.es+' · '+x.en+'</div>').join('')||'<p>No tricky words yet.</p>'}<h2>First-try scores</h2>${lessons.map(l=>{let a=l.words.map(x=>d.stats[x.es]).filter(Boolean);return '<div class="row list">'+l.title+'<small>'+a.reduce((s,x)=>s+x.right,0)+' / '+a.reduce((s,x)=>s+x.tries,0)+'</small></div>'}).join('')}<p class=info>Progress stays in this browser on this device. No microphone or account needed. · v1.3</p></div>`,3)
 refreshVoices()
}
// Mexican Spanish clips synthesized with Piper es_MX-ald-medium.
const clipOffsets={"rojo": [0, 4903], "azul": [4903, 9335], "verde": [9335, 16118], "amarillo": [16118, 24155], "morado": [24155, 30155], "negro": [30155, 38662], "uno": [38662, 41840], "dos": [41840, 46272], "tres": [46272, 52585], "cuatro": [52585, 57488], "cinco": [57488, 65212], "seis": [65212, 69174], "siete": [69174, 78935], "ocho": [78935, 87913], "nueve": [87913, 94696], "diez": [94696, 100539], "león": [100539, 105128], "elefante": [105128, 114106], "jirafa": [114106, 124181], "mono": [124181, 129867], "cebra": [129867, 137747], "cocodrilo": [137747, 144844], "manzana": [144844, 150687], "plátano": [150687, 161075], "pan": [161075, 165507], "queso": [165507, 171820], "leche": [171820, 179074], "fresa": [179074, 185857], "mamá": [185857, 191230], "papá": [191230, 198484], "abuela": [198484, 206208], "abuelo": [206208, 212051], "hermana": [212051, 219775], "hermano": [219775, 227185], "ojo": [227185, 231461], "oreja": [231461, 237931], "nariz": [237931, 244087], "boca": [244087, 251184], "mano": [251184, 257497], "pie": [257497, 262400], "camiseta": [262400, 272318], "pantalones": [272318, 280669], "vestido": [280669, 292154], "zapato": [292154, 304580], "gorra": [304580, 312304], "calcetines": [312304, 321909], "sol": [321909, 326028], "lluvia": [326028, 335006], "nube": [335006, 341006], "nieve": [341006, 347789], "viento": [347789, 357550], "arcoíris": [357550, 364647], "libros": [364647, 370647], "lápiz": [370647, 376647], "mochila": [376647, 386722], "regla": [386722, 395073], "tijeras": [395073, 403267], "cuaderno": [403267, 408326], "correr": [408326, 413699], "nadar": [413699, 420482], "bailar": [420482, 426952], "dormir": [426952, 430601], "leer": [430601, 436601], "cantar": [436601, 445579], "cama": [445579, 452833], "puerta": [452833, 459460], "silla": [459460, 469221], "llave": [469221, 477101], "ventana": [477101, 489370], "espejo": [489370, 499915], "árbol": [499915, 503877], "flor": [503877, 507369], "luna": [507369, 511958], "estrella": [511958, 520309], "piedra": [520309, 526936], "ola": [526936, 531055], "El león duerme": [531055, 538309], "El mono come": [538309, 551675], "El elefante camina": [551675, 565825], "La cebra corre": [565825, 574803], "La manzana es roja": [574803, 584564], "El plátano es amarillo": [584564, 598714], "El árbol es verde": [598714, 607378], "La mochila es azul": [607378, 619647], "Me gusta nadar": [619647, 629408], "Me gusta leer": [629408, 639640], "Me gusta cantar": [639640, 651596], "Me gusta bailar": [651596, 663081], "Buenos días": [663081, 671118], "Me llamo Luna": [671118, 682133], "Mucho gusto": [682133, 694402], "Hasta luego": [694402, 702753], "Agua, por favor": [702753, 715649], "Quiero un taco": [715649, 726821], "Quiero leche": [726821, 735955], "Muchas gracias": [735955, 746343], "¿Cuánto cuesta?": [746343, 755007], "Quiero dos manzanas": [755007, 765395], "Una bolsa, por favor": [765395, 777821], "¡Hasta pronto!": [777821, 788993], "¡Hola!": [788993, 792798]}
const player=new Audio()
let generation=0,activeURL,pack
const voiceReady=fetch('./voice-v1.bin').then(r=>{
 if(!r.ok)throw Error('Voice unavailable')
 return r.blob()
}).then(b=>{if(b.size===792798)pack=b}).catch(()=>{})
function stopVoice(){
 generation++
 window.speechSynthesis?.cancel()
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
 const previous=select.value||d.voice||'auto',list=spanishVoices()
 select.replaceChildren(new Option('Automatic · '+(list[0]?.name||'Device Spanish'),'auto'))
 for(const v of list)select.add(new Option(v.name+' · '+v.lang,voiceId(v)))
 select.add(new Option('Mexican Spanish · Built-in','built'))
 select.value=previous
 if(!select.value)select.value='auto'
 voiceNote()
}
function voiceNote(){
 const select=document.getElementById('voices')
 if(!select)return
 const active=Array.from(select.options).find(o=>o.value===(d.voice||'auto'))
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
async function speak(s,choice=d.voice||'auto'){
 stopVoice()
 const token=generation,range=clipOffsets[s]
 if(choice!=='built'||!range)return deviceVoice(s,choice,token)
 if(!pack)await voiceReady
 if(token!==generation)return
 if(!pack)return deviceVoice(s,'built')
 try{
  activeURL=URL.createObjectURL(pack.slice(...range,'audio/mpeg'))
  player.src=activeURL
  player.preservesPitch=true
  player.defaultPlaybackRate=player.playbackRate=d.slow?.78:1
  await player.play()
 }catch{if(token===generation)deviceVoice(s,'built')}
}
function deviceVoice(s,choice='auto',token=generation){
 const msg=document.getElementById('voiceNote')||document.getElementById('voice')
 function fail(){
  if(token!==generation)return
  if(choice!=='built'&&!document.getElementById('voices')&&clipOffsets[s]){
   msg.textContent='Device voice unavailable. Playing built-in audio.'
   speak(s,'built')
  }else msg.textContent='Audio unavailable. Try another voice under Parents.'
 }
 try{
  const list=spanishVoices()
  const v=list.find(v=>voiceId(v)===choice)||list[0]
  if(!v&&speechSynthesis.getVoices().length)return fail()
  const u=new SpeechSynthesisUtterance(s)
  u.lang=v?.lang||'es-MX'
  if(v)u.voice=v
  u.rate=d.slow?.74:1
  u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()}
  speechSynthesis.speak(u)
 }catch{fail()}
}
let id,mode,stage,items,k,x,miss,score,locked,tiles,used,first,matched
function start(j,m='lesson'){
 id=j;mode=m;k=score=0
 items=j>=0?lessons[j].words.slice():m==='review'?shuffle(weak()):shuffle(all.filter(x=>x.id===0||d.done.includes(x.id))).slice(0,5)
 stage=m==='lesson'?'learn':m
 if(stage==='memory')return memory()
 round()
}
const exitGame=()=>mode==='lesson'?world(lessons[id].w):practice()
function frame(body){
 show(`<div class="game panel"><div class=row>${btn('✕','exitGame()','flat')}<progress value="${k+1}" max="${items.length}"></progress><small>${k+1} / ${items.length}</small></div>${body}<div id=msg role=status></div><div id=forward></div></div>`)
}
const audioBtn=()=>btn('🔊 '+x.es,'speak(x.es)','mint')
const prompts=[
 ['Greet a friend in the morning.','Introduce yourself as Luna.','Tell someone it’s nice to meet them.','Say goodbye until later.'],
 ['Ask for water politely.','Tell the waiter you want a taco.','Tell the waiter you want milk.','Thank the waiter warmly.'],
 ['Ask the price.','Ask for two apples.','Ask for a bag politely.','Say you’ll see them soon.']]
function round(){
 x=items[k];miss=locked=false
 let list=lessons[x.id].words,kind=stage==='lesson'?(id>=15?'role':id>=12?'build':'quiz'):stage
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
 if(role)return
 }
 speak(x.es)
}
function tile(b,i){
 if(locked)return
 let sep=stage==='spell'?'':' '
 if(tiles[i]!==x.es.split(sep)[used.length])return pick(b,false)
 used.push(tiles[i]);b.disabled=true;b.className='muted';document.querySelector('#answer').textContent=used.join(sep)
 if(used.join(sep)===x.es)pick(b,true)
}
function record(y,ok){
 let a=d.stats[y.es]??={right:0,tries:0,need:false}
 a.tries++;a.right+=+ok;a.need=!ok
 if(ok){d.stars++;score++}
 save()
}
function pick(b,ok){
 if(locked)return
 let msg=document.querySelector('#msg')
 if(!ok){miss=true;b.className+=' bad';b.disabled=true;msg.textContent='Try again · '+x.es+' = '+x.en;speak(x.es);return}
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
 let bonus=mode==='daily'&&d.day!==day(),newWorld=false
 if(mode==='lesson'&&!d.done.includes(id)){d.done.push(id);newWorld=worlds[lessons[id].w].ids.every(j=>d.done.includes(j))}
 if(bonus){d.day=day();d.stars++}save()
 if(newWorld)return home(lessons[id].w)
 let n=next()
 show(`<div class="panel game"><img src=lion.svg width=144 alt=""><h1>¡Excelente!</h1>${mode==='lesson'?'<h2>✓ '+lessons[id].title+' complete!</h2><small>'+worlds[lessons[id].w].name+' · '+worlds[lessons[id].w].ids.filter(j=>d.done.includes(j)).length+' of 3 lessons</small>':''}<p>${stage==='learn'?'You practiced '+items.length+' items.':score+' of '+items.length+' on the first try.'}</p>${bonus?'<p>⭐ Daily bonus earned!</p>':''}${mode==='lesson'&&n>=0?btn('Next · '+lessons[n].title,'start(next())','go wide'):btn('Practice games','practice()','go wide')}${weak().length?btn('Review tricky words',"start(-1,'review')",'wide'):''}${btn('Back to map','home()','wide')}</div>`)
}
function memory(){
 items=shuffle(items).slice(0,4).map(y=>({...y}));first=null;matched=0;locked=false;k=0
 let cards=shuffle(items.flatMap((y,i)=>[i,i+4]))
 frame('<h2>Match Spanish to English</h2><small>Tap two cards to make a pair.</small><div class=grid>'+cards.map(i=>btn(i<4?items[i].es:items[i-4].pic+' '+items[i-4].en,'pair(this,'+i+')')).join('')+'</div>')
 document.querySelector('progress').value=0;document.querySelector('.row small').textContent='0 / 4'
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
home()
if(location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('./sw.js').catch(()=>document.querySelector('#voice').textContent='Offline setup failed. Reopen while connected.')
