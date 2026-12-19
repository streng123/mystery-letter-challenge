const $=s=>document.querySelector(s), pad=$('#pad'),paper=$('#paper'),canvas=$('canvas'),ctx=canvas.getContext('2d')
const icons={book:'M12 6Q8 2 2 5V20Q8 17 12 21Q16 17 22 20V5Q16 2 12 6V21',words:'M3 6H21M3 12H15M3 18H19',pen:'M3 21L5 15L17 3Q18 2 19 3L21 5Q22 6 21 7L9 19Z M15 5L19 9',trace:'M3 18Q5 3 12 10T21 6',undo:'M9 5L3 11L9 17M3 11H15Q22 11 20 19',clear:'M4 16L14 4Q15 3 17 4L21 8Q22 9 21 10L12 20H8ZM9 10L16 16M12 20H22',left:'M15 5L8 12L15 19',right:'M5 12H20M13 5L20 12L13 19',play:'M6 4L20 12L6 20Z',stop:'M6 6H18V18H6Z',star:'M12 2L15 8.5L22 9.4L17 14.5L18 22L12 18L6 22L7 14.5L2 9.4L9 8.5Z',info:'M9 18Q9 16 6 12A7 7 0 1 1 18 12Q15 16 15 18ZM10 22H14'}
function icon(k){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="'+(k=='star'?'#ffcb58':['play','stop'].includes(k)?'currentColor':'none')+'" stroke="'+(k=='star'?'#cd8824':'currentColor')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '+(k=='trace'?'stroke-dasharray="3 4"':'')+'><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i)))
$('#next').insertAdjacentHTML('beforeend',icon('right'))
let prefs={}
try{prefs=JSON.parse(localStorage.loop19||'{}')}catch{}
function save(){try{localStorage.loop19=JSON.stringify(prefs)}catch{}}
let done=Object.assign(Object.create(null),prefs.done),tab=0,cap=0,mode=0,indices=[0,0,0,0],items,key,strokes=[],pointer=null,geometry=[],frame,scale,ox,oy,unit
const words='cat sun bee dog fun mom hill leaf cake jump smile apple'.split(' ')
function toggle(el,v){el.classList.toggle('on',!!v);el.setAttribute('aria-pressed',!!v)}
function pencil(){let b=$('#pencil');b.classList.toggle('on',!!prefs.pen);b.setAttribute('aria-checked',!!prefs.pen)}
pencil()
$('#pencil').onclick=()=>{prefs.pen=!prefs.pen;pencil();save();tip(prefs.pen?'Only Pencil strokes will appear on the page.':'You can write with a finger or Pencil.')}
const valid=k=>typeof k==='string'&&k.length<=20&&/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(k)
let saved=Array.isArray(prefs.saved)?prefs.saved.filter(valid):[],draft=''
const input=$('#entry'),list=$('#saved'),notice=$('#notice')
function message(t=''){notice.textContent=t;notice.hidden=!t}
function choicesForWords(){return [...new Set([...words,...saved,...(draft?[draft]:[])])]}
function refreshSaved(){
 list.replaceChildren(new Option(saved.length?'Saved ('+saved.length+')':'No saved words',''))
 saved.forEach(k=>list.add(new Option(k,k)))
 list.disabled=!saved.length
 list.value=saved.includes(input.value)?input.value:''
 $('#remove').hidden=!list.value
}
function storeWords(next){
 try{localStorage.loop19=JSON.stringify({...prefs,saved:next})}
 catch{message('Could not update saved words. Check browser storage or tap Practice.');return false}
 saved=prefs.saved=next;return true
}
function practice(keep){
 let k=input.value.trim().replace(/’/g,"'").replace(/ +/g,' ')
 if(!valid(k)){message('Use up to 20 characters. Enter A–Z letters with optional spaces, hyphens or apostrophes between them.');input.focus();return}
 if(keep&&!saved.includes(k)&&!storeWords([...saved,k]))return
 draft=saved.includes(k)||words.includes(k)?'':k
 indices[2]=choicesForWords().indexOf(k);input.blur();mode=0;render()
 if(keep)message('“'+k+'” is saved in this browser.')
}
$('#custom').onsubmit=e=>{e.preventDefault();practice(false)}
$('#keep').onclick=()=>practice(true)
input.oninput=()=>{message();refreshSaved()}
list.onchange=()=>{if(list.value){input.value=list.value;practice(false)}else{input.value='';refreshSaved();message()}}
$('#remove').onclick=()=>{
 let k=list.value
 if(!k||!storeWords(saved.filter(w=>w!==k)))return
 if(k.length>1&&!words.includes(k)){delete done[k];save()}
 indices[2]=Math.max(0,choicesForWords().indexOf(key));render();message('Removed “'+k+'” from saved words.')
}
function getPath(k){
 let x=0,y=100,parts=[],extras=[],join=false
 for(let c of k){
 if(!lower[c]){
 parts.push(...extras);extras=[];join=false;y=100
 if(c===' '){x+=42;continue}
 if(c==="'"||c==='-'){parts.push([x,c==='-'?'M4 66H36':'M6 11L2 31']);x+=c==='-'?44:26;continue}
 upper[c].split('|').forEach(p=>parts.push([x,p]))
 x+=({I:60,M:130,W:135,J:74,E:80,L:85,S:75,C:80}[c]||103)
 continue
 }
 let [w,d]=lower[c], [main,...extra]=d.split('|')
 parts.push([x,main.replace(/^M0 100/,'M0 '+y),join])
 extra.forEach(p=>extras.push([x,p]))
 x+=w;y='ovw'.includes(c)?60:80;join=true
 }
 return [...parts,...extras]
}
function model(k){
 let paths=getPath(k),lo=Infinity,hi=-Infinity,top=200,bot=-100,lines=[]
 paths.forEach(([offset,d,join],i)=>{
 let p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d)
 let len=p.getTotalLength(),pts=[]
 for(let j=0;j<=Math.ceil(len);j++){
 let {x,y}=p.getPointAtLength(len*j/Math.ceil(len));x+=offset+.21*(100-y)
 lo=Math.min(lo,x);hi=Math.max(hi,x);top=Math.min(top,y);bot=Math.max(bot,y);pts.push([x,y])
 }
 if(join)lines.at(-1).push(...pts);else lines.push(pts)
 })
 return {lo,hi,top,bot,lines}
}
const cache=Object.create(null)
function shape(k){return cache[k]||=model(k)}
const bounds=Object.create(null)
function measure(k){
 paper.innerHTML='<g>'+getPath(k).map(([x,d])=>'<path transform="translate('+x+' 0)" d="'+d+'"/>').join('')+'</g>'
 let {x,y,width,height}=paper.firstChild.getBBox()
 return bounds[k]={lo:x+.21*(100-y-height),hi:x+width+.21*(100-y),top:y,bot:y+height}
}
function miniature(k){
 let {lo,hi,top,bot}=bounds[k]||measure(k),w=Math.max(hi-lo+20,116),h=Math.max(132,bot-top+22)
 return '<svg aria-hidden="true" viewBox="'+[(hi+lo-w)/2,(bot+top-h)/2,w,h].join(' ')+'"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="matrix(1 0 -.21 1 21 0)">'+getPath(k).map(([x,d])=>'<path transform="translate('+x+' 0)" d="'+d+'"/>').join('')+'</g></svg>'
}
function bind(sel,f){Array.from($(sel).children).forEach((b,i)=>b.onclick=()=>{f(i);render()})}
bind('nav',i=>tab=i);bind('#case',i=>cap=i);bind('#mode',i=>mode=i)
function idx(){return tab?tab+1:cap}
function move(n){indices[idx()]=(indices[idx()]+n+items.length)%items.length;render()}
$('#next').onclick=()=>move(1);$('#back').onclick=()=>move(-1)
function progress(){
 $('#progress').innerHTML=icon('star')+items.filter(k=>done[k]).length+' / '+items.length
 Array.from($('#choices').children).forEach((b,i)=>b.classList.toggle('done',!!done[items[i]]))
}
function render(){
 pointer=null;stop();strokes=[]
 items=tab==2?[]:tab?choicesForWords():Object.keys(cap?upper:lower)
 key=items[indices[idx()]]
 $('#custom').hidden=tab!==1
 if(tab===1){
 input.value=words.includes(key)&&!saved.includes(key)?'':key
 refreshSaved();message()
 }
 $('#case').hidden=!!tab
 for(let sel of ['#watch','#mode','#progress','#move','#choices'])$(sel).hidden=!key
 $('#title').textContent=['Letter practice','Word practice','Free write'][tab]
 for(let [sel,n] of [['nav',tab],['#case',cap],['#mode',mode]])Array.from($(sel).children).forEach((b,i)=>toggle(b,i==n))
 let choices=$('#choices');choices.className=tab?'words':''
 choices.innerHTML=items.map(k=>'<button aria-label="'+k+'" title="'+k+'">'+miniature(k)+'</button>').join('')
 bind('#choices',i=>indices[idx()]=i)
 if(key){let b=choices.children[indices[idx()]];toggle(b,true);if(tab===1)choices.scrollTop=b.offsetTop-choices.firstChild.offsetTop;choices.scrollLeft=b.offsetLeft-choices.offsetLeft-choices.clientWidth/2+b.offsetWidth/2}
 progress();layout();hint()
}
function tip(s){$('#tip').innerHTML=icon('info')+'<span>'+s+'</span>'}
function hint(){tip(!key?'Practice any letters or words you like.':mode?'Write “'+key+'” from memory. Tap Trace to see the guide.':lower[key]?.[2]||(tab?'Practice “'+key+'”. Follow each green dot. Join lowercase letters, then add dots and crosses.':'Start at the green dot. Follow the arrow and the dotted line.'))}
function layout(){
 stop()
 let w=pad.clientWidth,h=pad.clientHeight,r=devicePixelRatio||1
 canvas.width=w*r;canvas.height=h*r;ctx.setTransform(r,0,0,r,0,0)
 let m=key?shape(key):null
 scale=Math.min(h/190,m?w*.75/(m.hi-m.lo):100)
 ox=w*.52-(m?(m.hi+m.lo)/2*scale:0);oy=h/2-(m?(m.top+m.bot)/2:75)*scale
 unit=scale;geometry=m?.lines||[]
 let html=''
 for(let i=-5;i<=6;i++){
 let y=oy+50*i*scale
 if(y>4&&y<h-4)html+='<path d="M0 '+y+'H'+w+'" stroke="'+(i==2?'#89acd8':'#bcd1eb')+'" stroke-width="'+(i==2?1.8:1.2)+'" '+(i%2?'stroke-dasharray="9 8"':'')+'/>'
 }
 if(key&&!mode){
 let width=Math.max(7,scale*7)
 for(let pts of geometry){
 let d='M'+pts.map(([x,y])=>(ox+x*scale).toFixed(2)+' '+(oy+y*scale).toFixed(2)).join('L')
 html+='<path d="'+d+'" stroke="#dcdffa" stroke-linejoin="round" stroke-width="'+(width*1.7)+'" fill="none" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#8587df" stroke-width="'+width*.46+'" stroke-dasharray="'+width*.65+' '+width*.95+'" stroke-linecap="round"/>'
 }
 html+='<g id="start"></g>'
 }
 paper.innerHTML=html;paint()
}
function marker(){
 if(!$('#start'))return
 let line=geometry[Math.min(strokes.length,geometry.length-1)], [x,y]=line[0], b=line[Math.min(12,line.length-1)],a=Math.atan2(b[1]-y,b[0]-x)*180/Math.PI
 $('#start').innerHTML=pointer!==null||strokes.length>=geometry.length||frame?'':'<g transform="translate('+(ox+x*scale)+' '+(oy+y*scale)+') rotate('+a+')"><circle r="10" fill="#12aa82" stroke="white" stroke-width="3"/>'+(line.length>8?'<path d="M15 -6L22 0L15 6" fill="none" stroke="#088a6c" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>':'')+'</g>'
}
function lineDraw(pts,color){
 ctx.strokeStyle=ctx.fillStyle=color;ctx.lineJoin=ctx.lineCap='round';ctx.lineWidth=Math.max(4,unit*4)
 ctx.beginPath()
 for(let [x,y] of pts)ctx.lineTo(ox+x*scale,oy+y*scale)
 let [x,y]=pts[0];if(pts.every(p=>p[0]==x&&p[1]==y))ctx.lineTo(ox+x*scale+.1,oy+y*scale)
 ctx.stroke()
}
function paint(){
 ctx.clearRect(0,0,pad.clientWidth,pad.clientHeight)
 strokes.forEach(p=>lineDraw(p,'#293d87'));marker()
 $('#undo').disabled=$('#clear').disabled=!strokes.length
}
function stop(){cancelAnimationFrame(frame);frame=0;$('#watch').innerHTML=icon('play')+'Watch';paint()}
$('#watch').onclick=()=>{
 if(frame){stop();hint();return}
 $('#watch').innerHTML=icon('stop')+'Stop';tip('Watch the moving dot. Each new stroke starts in green.')
 let start=performance.now(),i=0
 function tick(t){
 let pts=geometry[i],n=Math.min(pts.length,Math.max(1,Math.floor((t-start)*.105)))
 ctx.clearRect(0,0,pad.clientWidth,pad.clientHeight);marker()
 for(let j=0;j<i;j++)lineDraw(geometry[j],'#5652d3')
 lineDraw(pts.slice(0,n),'#5652d3')
 let [x,y]=pts[n-1];ctx.fillStyle='#11a77b';ctx.beginPath();ctx.arc(ox+x*scale,oy+y*scale,9,0,7);ctx.fill()
 if(t-start>pts.length/.105+550){i++;start=t;if(i==geometry.length){stop();hint();return}}
 frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
}
function check(){
 if(!key)return
 const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
 let dx=mode?strokes[0][0][0]-geometry[0][0][0]:0
 let msg='',tol=mode?22:13
 for(let i=0;i<geometry.length;i++){
 let ref=geometry[i],p=strokes[i]?.map(([x,y])=>[x-dx,y])
 if(!p){msg='Continue with the next stroke.';break}
 if(dist(ref[0],p[0])>tol*1.5){msg='Try starting closer to the '+(mode?'example. Tap Trace for help.':'green dot.');break}
 let j=0,bad=0
 for(let pt of p){
 let best=j,d=Infinity
 for(let k=j;k<Math.min(j+40,ref.length);k++){let v=dist(pt,ref[k]);if(v<d){best=k;d=v}}
 if(d<tol)j=best;else bad++
 }
 if(bad>p.length*.28||j<ref.length*.86-2||dist(p.at(-1),ref.at(-1))>tol*1.6){msg='Try again. Watch the stroke direction and follow it to the end.';break}
 }
 if(msg){tip(msg);return}
 if(strokes.length==geometry.length){if(tab!==1||key!==draft){done[key]=true;prefs.done=done;save();}progress();tip('Nice work! You finished “'+key+'”. Try it again or tap Next.')}
 else tip('Use Undo to remove the extra stroke.')
}
function sample(e){
 let r=pad.getBoundingClientRect(),p=strokes.at(-1),events=e.getCoalescedEvents?.()
 for(let a of events?.length?events:[e])p.push([(a.clientX-r.left-ox)/scale,(a.clientY-r.top-oy)/scale])
 paint()
}
pad.onpointerdown=e=>{
 e.preventDefault()
 if(pointer!==null||prefs.pen&&e.pointerType=='touch'||e.button!==0)return
 if(frame){stop();hint()}
 pointer=e.pointerId;pad.setPointerCapture(pointer);strokes.push([]);sample(e)
}
pad.onpointermove=e=>{if(e.pointerId===pointer)sample(e)}
pad.onpointerup=e=>{if(pointer===e.pointerId){sample(e);pointer=null;paint();check()}}
pad.onlostpointercapture=pad.onpointercancel=e=>{if(pointer===e.pointerId){pointer=null;strokes.pop();paint()}}
pad.oncontextmenu=e=>e.preventDefault()
$('#clear').onclick=()=>{pointer=null;strokes=[];stop();hint()}
$('#undo').onclick=()=>{pointer=null;strokes.pop();stop();if(strokes.length)check();else hint()}
render();new ResizeObserver(layout).observe(pad)
