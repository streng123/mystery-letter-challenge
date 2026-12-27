const night=$('night');
const limits={
// Estimated violence, language, nudity and scares. 1 = mild or less, 2 = moderate or less.
'7678620':'1111','10659366':'1111','0338348':'1112','0120917':'1112','3521164':'2122','2948356':'2122','1490017':'2112','4729430':'2112','3794354':'2212','0099785':'2212','0319343':'1221','0104940':'1112','0032138':'1112','0111070':'1212','8115900':'2112','7214954':'1112','2709692':'1111','0170016':'1222','0093779':'2212','0083866':'2212','0477347':'2112','0241527':'2112','0363771':'2112','2404465':'1212','3952746':'1112','6385540':'1112','10436284':'1111'};
let nightRun=0;
night.onclose=()=>nightRun++;
function stage(label){
 night.replaceChildren();const top=node('div','',night);top.className='row';node('small',label,top);action('Close',()=>night.close(),top);night.scrollTop=0
}
function setting(name,values){
 const l=node('label',name,night);const s=node('select','',l);values.forEach(v=>node('option',v,s));return s
}
function nightSetup(){
 nightRun++;stage('MOVIE NIGHT');node('h2','Who’s picking?',night);
 const mode=setting('Players',['Solo','Two · pass the phone']);
 const source=setting('Choose from',['Movies','Series','Both','Watchlist']);
 const plans=setting('Access',mine.length?['My subscriptions only','All services']:['All services']);
 if(!mine.length)node('p','Select My services first for subscription-only picks.',night);
 const pace=setting('Pace · estimated',['Any pace','Fast','Relaxed']);
 const f=node('details','',night);node('summary','Content limits',f);
 node('p','Editorial estimates only. Setting a limit excludes unknown titles. Review the parents’ guide before watching.',f);
 const filters=['Violence','Language','Nudity','Scares'].map(k=>{const el=setting(k,['Any','Mild or less','Moderate or less']);f.append(el.parentNode);return el});
 const msg=node('p','',night);
 action('Deal the cards',()=>{
 const choices=(source.selectedIndex===3?Object.values(saves).map(x=>library.get(x.id)||{...x,tags:[]}):[...library.values()]).filter(x=>{
 const levels=limits[x.id.slice(2)];
 return !preferences[x.id]?.seen&&!preferences[x.id]?.no&&(source.selectedIndex>=2||x.type===['movie','series'][source.selectedIndex])&&(!pace.selectedIndex||pace.value===tempo(x))&&filters.every((el,i)=>!el.selectedIndex||levels&&Number(levels[i])<=el.selectedIndex)
 });
 if(!choices.length){msg.textContent='No matches. Try Both, a different pace or a larger list.';return}
 const queue=choices.map(x=>[rank(x,'')+Math.random()*7,x]).sort((a,b)=>b[0]-a[0]).map(v=>v[1]);
 deal(queue,mode.selectedIndex===1,plans.value==='My subscriptions only')
 },night).className='primary'
}
async function deal(queue,two,only){
 const token=++nightRun,deck=[];
 stage('BUILDING YOUR ROUND');const note=node('p','Checking services…',night);
 function begin(){if(token!==nightRun)return;nightRun++;play(deck.slice(0,8),two)}
 const early=action('Start with available picks',begin,night);early.hidden=true;
 action('Change filters',nightSetup,night);
 async function batch(){
 for(let i=0;i<6&&queue.length&&deck.length<8;i++){
 const group=queue.splice(0,only?3:8);
 const results=await Promise.all(group.map(async x=>only?await check(x):''));
 if(token!==nightRun)return;
 group.forEach((x,j)=>{if(!only||results[j])deck.push({...x,s:results[j],checked:only})});
 note.textContent=deck.length+' confirmed · Checking more titles…';early.hidden=!deck.length
 }
 if(deck.length)return begin();
 note.textContent='No subscription matches confirmed in this batch.';
 if(queue.length)action('Check more',e=>{e.target.remove();batch()},night)
 }
 await batch()
}
function play(deck,two){
 let player=0,index=0;const votes=[new Set(),new Set()];
 function show(){
 if(index===deck.length){
 if(two&&!player){stage('FIRST ROUND COMPLETE');node('h2','Pass the phone',night);node('p','Your votes stay hidden. Player two gets the same titles.',night);action('Start player two',()=>{player=1;index=0;show()},night).className='primary';return}
 stage(two?'MUTUAL PICKS':'YOUR PICKS');const hits=deck.filter(x=>votes[0].has(x.id)&&(!two||votes[1].has(x.id)));
 node('h2',hits.length?hits.length+' to choose from':'No matches this round',night);
 hits.forEach(x=>{card(x,night);saveButtons(x,night)});
 action('New round',nightSetup,night);return
 }
 const x=deck[index];stage((two?'PLAYER '+(player+1):'SOLO')+' · '+(index+1)+' / '+deck.length);
 const tile=node('div','',night);tile.className='swipe';poster(x,tile);
 node('h2',x.t,tile);node('p',[x.year,x.s,x.min&&x.min+' min',...(x.themes||[]).slice(0,2),x.g].filter(Boolean).join(' · '),tile);
 const row=node('div','',night);row.className='row';
 function vote(yes){if(!tile.isConnected)return;if(yes)votes[player].add(x.id);index++;show()}
 action('← Pass',()=>vote(false),row);action('Details',()=>openTitle(x),row);action('Yes →',()=>vote(true),row).className='primary';
 node('p','Swipe left to pass or right for yes. Votes are for this round only.',night);
 if(index)action('Undo',()=>{index--;votes[player].delete(deck[index].id);show()},night);
 let start;
 tile.onpointerdown=e=>{start=e.clientX;tile.setPointerCapture(e.pointerId)};
 tile.onpointermove=e=>{if(start!=null)tile.style.transform='translateX('+((e.clientX-start)*.5)+'px) rotate('+((e.clientX-start)/18)+'deg)'};
 tile.onpointercancel=()=>{start=null;tile.style.transform=''};
 tile.onpointerup=e=>{if(start==null)return;const dx=e.clientX-start;tile.onpointercancel();if(Math.abs(dx)>65)vote(dx>0)}
 }
 show()
}
$('movieNight').onclick=()=>{night.showModal();nightSetup()};
$('count7').textContent=library.size.toLocaleString()+' QUIZ TITLES'
