const shows14=JSON.parse(localStorage.getItem('series14')||'{}');
const states14=['Watching','Completed','Abandoned'];
const cache14=new Map();
function episodes14(m){
 const unique=new Map();
 for(const v of m.videos||[]){
 const s=Number(v.season),e=Number(v.number??v.episode);
 if(!Number.isInteger(s)||!Number.isInteger(e)||s<1||e<1)continue;
 const key='S'+s+'E'+e;
 unique.set(key,{s,e,key,name:v.name||v.title||'',time:Date.parse(v.firstAired||v.released)})
 }
 return [...unique.values()].sort((a,b)=>a.s-b.s||a.e-b.e)
}
function dates14(ep){
 return new Date(ep.time).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})
}
function tracker14(host,x,m){
 const rows=episodes14(m),id=x.id;
 let undo=null;
 function change(state,seen){
 const before=shows14[id];
 if(state)shows14[id]={id,t:x.t,type:'series',state,seen:[...seen],updated:Date.now()};
 else delete shows14[id];
 try{localStorage.setItem('series14',JSON.stringify(shows14))}
 catch{if(before)shows14[id]=before;else delete shows14[id];node('p','Storage full. Your change could not be saved.',host);return}
 undo=before||false;draw()
 }
 function draw(){
 const opened=[...host.querySelectorAll('details[open]')].map(el=>el.dataset.season);
 host.replaceChildren();
 const record=shows14[id],seen=new Set(record?.seen||[]);
 const aired=rows.filter(r=>r.time<=Date.now()),future=rows.filter(r=>r.time>Date.now()).sort((a,b)=>a.time-b.time);
 const next=aired.find(r=>!seen.has(r.key)),done=aired.filter(r=>seen.has(r.key)).length;
 node('h3','Episode progress',host);
 const buttons=node('div','',host);buttons.className='votes';
 for(const state of states14){
 const b=action(state,()=>change(state,seen),buttons);b.className=record?.state===state?'on':'';b.setAttribute('aria-pressed',record?.state===state)
 }
 if(!record)node('p','Choose a status or check an episode to track this series.',host);
 if(!m)node('p','Episode information unavailable. Reopen the title to retry.',host);
 else if(!rows.length)node('p','No numbered episodes listed yet.',host);
 if(aired.length){
 const progress=node('progress','',host);progress.max=aired.length;progress.value=done;progress.setAttribute('aria-label','Episodes watched');
 node('p',done+' of '+aired.length+' aired episodes watched',host);
 if(next){
 node('strong','Next to watch · '+next.key+' '+next.name,host);
 action('Mark '+next.key+' watched',()=>change('Watching',seen.add(next.key)),host)
 }else node('strong','Caught up on aired episodes',host)
 }
 if(m)node('p',future.length?'Next airing · '+future[0].key+' · '+dates14(future[0]):m.status==='Ended'?'Series ended':'Next air date not announced',host);
 const group=node('details','',host);group.open=opened.includes('all');group.dataset.season='all';
 node('summary','Seasons & episodes',group);
 for(const s of new Set(rows.map(r=>r.s))){
 const eps=rows.filter(r=>r.s===s),box=node('details','',group);box.dataset.season=String(s);box.open=opened.includes(String(s));
 node('summary','Season '+s+' · '+eps.filter(r=>seen.has(r.key)).length+'/'+eps.length,box);
 const through=aired.filter(r=>r.s<=s);
 if(through.some(r=>r.s===s&&!seen.has(r.key)))action('Mark aired episodes through season '+s,()=>change('Watching',new Set([...seen,...through.map(r=>r.key)])),box);
 for(const r of eps){
 const label=node('label','',box),cb=node('input','',label);cb.type='checkbox';cb.checked=seen.has(r.key);cb.disabled=r.time>Date.now();
 node('span',r.key+' '+r.name+(cb.disabled?' · '+dates14(r):!r.time?' · Date unknown':''),label);
 cb.onchange=()=>{if(cb.checked)seen.add(r.key);else seen.delete(r.key);change('Watching',seen)}
 }
 }
 if(!rows.length)group.remove();
 if(undo!==null)action('Undo change',()=>change(undo?.state,undo?.seen||[]),host);
 if(record)action('Stop tracking',()=>{if(confirm('Remove this series and its episode progress?'))change(null,[])},host)
 }
 draw()
}
function seriesShelf14(){
 const list=Object.values(shows14).sort((a,b)=>b.updated-a.updated);
 action('Upcoming episodes',()=>{shelf.close();discover('TV calendar')},shelf);
 if(!list.length)node('p','Open a show and tap Watching or check an episode to get started.',shelf);
 for(const state of states14){
 const group=list.filter(x=>x.state===state);if(!group.length)continue;
 node('h3',state,shelf);
 for(const x of group)card({...x,g:x.seen.length+(x.seen.length===1?' episode marked':' episodes marked')},shelf)
 }
}
async function calendar14(token){
 const shows=Object.values(shows14).filter(x=>x.state!=='Abandoned');
 if(!shows.length){panelInfo.textContent='Open a series and tap Watching to follow upcoming episodes.';return}
 const dates=[],missing=[],failed=[];
 panelInfo.textContent='Checking air dates…';
 for(let i=0;i<shows.length;i+=4){
 if(token!==seq)return;
 await Promise.all(shows.slice(i,i+4).map(async x=>{
 try{
 const saved=cache14.get(x.id);
 const m=saved&&Date.now()-saved.at<900000?saved.meta:(await get(api+'/meta/series/'+x.id+'.json')).meta;
 const rows=episodes14(m);cache14.set(x.id,{meta:{videos:rows.map(r=>({season:r.s,number:r.e,firstAired:r.time?new Date(r.time).toISOString():null}))},at:Date.now()});
 const future=rows.filter(r=>r.time>Date.now());
 if(!future.length)missing.push(x.t);
 for(const ep of future)dates.push({ep,x})
 }catch{failed.push(x.t)}
 }))
 }
 if(token!==seq)return;
 panelInfo.textContent='Upcoming air dates for Watching and Completed series. Streaming dates may differ.';
 if(!dates.length)node('p','No upcoming dates confirmed.',panelInfo);
 if(missing.length)node('p','No future dates listed · '+missing.join(', '),panelInfo);
 if(failed.length)node('p','Couldn’t refresh · '+failed.join(', '),panelInfo);
 for(const {x,ep} of dates.sort((a,b)=>a.ep.time-b.ep.time)){
 card({...x,g:dates14(ep)+' · '+ep.key+(ep.e===1?(ep.s>1?' · Season return':' · Premiere'):'')},grid)
 }
}
document.getElementById('details').addEventListener('close',()=>{
 if(currentView==='TV calendar')discover('TV calendar')
})
