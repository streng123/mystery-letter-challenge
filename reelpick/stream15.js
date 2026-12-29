const records15=JSON.parse(storage16.getItem('streams15')||'{}');
const errors15=new Set();
let active15=null,tab15='Watchlist';
const tracked15=()=>({...Object.fromEntries(Object.entries(shows14).filter(([,v])=>v.state==='Watching')), ...saves});
const date15=t=>new Date(t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
function save15(){
 const keep=new Set(Object.keys(tracked15()));
 const others=Object.keys(records15).filter(k=>!keep.has(k)).sort((a,b)=>records15[b].at-records15[a].at);
 for(const k of others.slice(300))delete records15[k];
 try{storage16.setItem('streams15',JSON.stringify(records15))}catch{ $('alert15').textContent='Storage full · Checks saved for this session only';$('alert15').hidden=false;return }
 badge15()
}
function badge15(){
 const n=Object.keys(tracked15()).filter(id=>records15[id]?.events?.some(e=>e.unread&&mine.includes(e.service))).length;
 $('alert15').hidden=!n;
 $('alert15').textContent=n+' saved '+(n===1?'title has':'titles have')+' streaming changes →'
}
function observe15(x,rows){
 if(!Array.isArray(rows)||!x?.id||!x.t)return;
 const names=[...new Set(rows.filter(z=>z.name&&subscription17(z)).map(z=>serviceName(z.name)).filter(n=>services.includes(n)))];
 paint17(x.id,names);
 const old=records15[x.id],now=Date.now(),events=old?.events||[];
 if(old){
 for(const service of services){
 if(old.names.includes(service)===names.includes(service))continue;
 events.unshift({service,added:names.includes(service),at:now,unread:true})
 }
 }
 records15[x.id]={id:x.id,t:x.t,type:x.type,names,at:now,events:events.slice(0,16)};
 errors15.delete(x.id);save15()
}
async function scan15(force=false){
 if(active15)return active15;
 const items=Object.values(tracked15()).filter(x=>force||!records15[x.id]||Date.now()-records15[x.id].at>86400000);
 if(!items.length||!mine.length)return;
 active15=(async()=>{
 for(let i=0;i<items.length;i+=3){
 if(document.hidden)break;
 await Promise.all(items.slice(i,i+3).map(async x=>{
 try{
 const r=await get('https://watchhub.strem.io/stream/'+x.type+'/'+x.id+(x.type==='series'?':1:1':'')+'.json');
 if(!Array.isArray(r.streams))throw Error();
 observe15(x,r.streams);cache.delete(mine.join('|')+x.id)
 }catch{errors15.add(x.id)}
 }))
 }
 })();
 try{await active15}finally{active15=null;badge15();if(currentView==='Streaming')view15()}
}
function view15(){
 panelInfo.replaceChildren();grid.replaceChildren();
 node('p','Checks saved titles and shows you’re watching daily while open. The first check sets a baseline. Regional listings can vary by season.',panelInfo);
 const controls=node('div','',panelInfo);controls.className='tags9';
 for(const name of ['Watchlist','Changes','New on mine'])action(name,()=>{tab15=name;view15()},controls).className=tab15===name?'on':'';
 if(!mine.length){action('Select my services',()=>$('services').click(),panelInfo);return}
 const saved=tracked15();
 const refresh=action(active15?'Checking…':'Check now',()=>{scan15(true);view15()},panelInfo);refresh.disabled=!!active15||!Object.keys(saved).length;
 if(tab15==='Watchlist'){
 if(!Object.keys(saved).length)node('p','Save a title or mark a series Watching to begin.',panelInfo);
 for(const x of Object.values(saved)){
 const r=records15[x.id],names=r?.names.filter(s=>mine.includes(s));
 const stamp=r?'Checked '+date15(r.at):'No successful check yet';
 card({...x,g:[errors15.has(x.id)&&'Refresh failed',stamp,r&&(names.length?names.join(', '):'No subscription match')].filter(Boolean).join(' · ')},grid)
 }
 }else{
 const newest=tab15==='New on mine';
 if(newest){
 node('p','Newly detected subscriptions for titles checked here, including titles you browsed. Dates show when Reelpick noticed a change.',panelInfo);
 external('All U.S. arrivals on JustWatch ↗','https://www.justwatch.com/us/new',panelInfo)
 }else action('Mark read',()=>{for(const id of Object.keys(saved))for(const e of records15[id]?.events||[])if(mine.includes(e.service))e.unread=false;save15();view15()},panelInfo);
 const events=Object.values(records15).flatMap(r=>r.events.filter(e=>mine.includes(e.service)&&(newest?e.added&&r.names.includes(e.service)&&Date.now()-e.at<30*86400000:saved[r.id])).map(e=>({r,e}))).sort((a,b)=>b.e.at-a.e.at);
 if(!events.length)node('p','No changes detected yet. Check again after your next visit.',panelInfo);
 const seen=new Set();
 for(const {r,e} of events){
 if(newest&&seen.has(r.id+e.service))continue;
 seen.add(r.id+e.service);
 card({...r,g:(e.unread?'● ':'')+(e.added?'Newly listed on ':'No longer listed on ')+e.service+' · '+date15(e.at)},grid)
 }
 }
}
function breakdown15(out,plans,prices,masks,bits,names){
 const money=v=>'$'+(v/100).toFixed(2);
 const annual=prices.reduce((a,v,i)=>a+((bits&(1<<i))?0:v*12),0);
 node('h4',money(annual)+' potential annual savings',out);
 node('p','Assumes unchanged prices and listings for 12 months. Exclusive counts compare only your selected plans.',out);
 plans.forEach((plan,i)=>{
 const bit=1<<i,covered=names.filter((_,j)=>masks[j]&bit),unique=names.filter((_,j)=>masks[j]===bit);
 const d=node('details','',out);node('summary',plan+' · '+money(prices[i])+' / mo · '+covered.length+(covered.length===1?' title':' titles'),d);
 node('p',(bits&bit?'In lowest-cost combination':'Optional for matched titles')+(covered.length?' · '+money(prices[i]/covered.length)+' per covered title':''),d);
 node('p','Exclusive ('+unique.length+') · '+(unique.join(', ')||'None'),d);
 if(covered.length)node('p','All matches · '+covered.join(', '),d)
 })
}
$('alert15').onclick=()=>{tab15='Changes';discover('Streaming')};
function resume15(){if(!document.hidden){badge15();scan15()}}
document.addEventListener('visibilitychange',resume15);
setInterval(resume15,86400000);
resume15()
