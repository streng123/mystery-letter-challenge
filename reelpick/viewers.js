const viewers=JSON.parse(localStorage.getItem('viewers16')||'[{"id":"main","name":"Me","level":0}]');
const viewer=viewers.find(v=>v.id===localStorage.getItem('current16'))||viewers[0];
const scope16=(key,v=viewer)=>v.id==='main'||['reel','reelCosts'].includes(key)?key:'viewer16-'+v.id+'-'+key;
const storage16={getItem:k=>localStorage.getItem(scope16(k)),setItem:(k,v)=>localStorage.setItem(scope16(k),v),removeItem:k=>localStorage.removeItem(scope16(k))};
const levels16=['All titles','Kids · through PG / TV-Y7','Kids · G / TV-Y / TV-G'];
function permits16(id,level=viewer.level){
 return !level||(level===1?['G','PG','TV-Y','TV-Y7','TV-G']:['G','TV-Y','TV-G']).includes(age[id])
}
function change16(v){
 localStorage.setItem('viewers16',JSON.stringify(viewers));localStorage.setItem('current16',v.id);location.reload()
}
function panel16(){
 const d=$('people16');d.replaceChildren();
 const top=node('div','',d);top.className='row';node('h2','Who’s watching?',top);action('Done',()=>d.close(),top);
 node('p','Profiles share services and prices. Each has separate ratings, lists, history and backups. Anyone on this device can switch profiles.',d);
 const group=node('div','',d);group.className='peopleGrid';
 for(const v of viewers){
 const button=action(v.name,()=>v===viewer?d.close():change16(v),group);
 node('small',levels16[v.level],button);if(v===viewer)button.className='on'
 }
 action('Pick for the family',()=>{d.close();discover('Family picks')},d).className='primary';
 if(!viewer.level){
 const form=node('form','',d);node('h3','Add a viewer',form);
 const input=node('input','',form);input.placeholder='Name or nickname';input.maxLength=22;input.required=true;input.setAttribute('aria-label','Viewer name');
 const select=node('select','',form);select.setAttribute('aria-label','Rating limit');levels16.forEach(l=>node('option',l,select));
 node('p','Kids see only titles with listed family ratings. Limits are fixed for each profile. Review individual episodes and external links separately.',form);
 const error=node('p','',form);
 node('button','Create and switch',form);
 form.onsubmit=e=>{
 e.preventDefault();const name=input.value.trim();
 if(!name||viewers.some(v=>v.name.toLowerCase()===name.toLowerCase())){error.textContent='Choose a different name.';return}
 const v={name,id:crypto.randomUUID(),level:select.selectedIndex};viewers.push(v);change16(v)
 }
 }
 const rename=action('Rename current viewer',()=>{
 const s=prompt('New viewer name',viewer.name)?.trim();
 if(s&&s.length<=22&&!viewers.some(v=>v!==viewer&&v.name.toLowerCase()===s.toLowerCase())){viewer.name=s;change16(viewer)}
 },d);
 d.showModal();d.scrollTop=0
}
function family16(){
 const chosen=new Set(viewers);
 node('p','Choose who’s joining. Picks respect the strictest rating limit, skip dislikes and average everyone’s preferences. Your filters also apply.',panelInfo);
 const bar=node('div','',panelInfo);bar.className='tags9';
 const report=node('p','',panelInfo);
 const buttons= viewers.map(v=>action(v.name,()=>{
 if(chosen.has(v)){if(chosen.size===1||v===viewer&&viewer.level)return;chosen.delete(v)}else chosen.add(v);
 update()
 },bar));
 function update(){
 const token=++seq;
 buttons.forEach((b,i)=>{b.className=chosen.has(viewers[i])?'on':'';b.setAttribute('aria-pressed',chosen.has(viewers[i]))});
 grid.replaceChildren();
 const group=[...chosen],level=Math.max(viewer.level,...group.map(v=>v.level));
 const people=group.map(v=>{
 const votes=JSON.parse(localStorage.getItem(scope16('reelFeedback',v))||'{}');
 const saved=JSON.parse(localStorage.getItem(scope16('reelLists',v))||'{}');
 const weights=new Map();
 for(const [id,p] of Object.entries(votes)){
 if(!p.like&&!p.no)continue;
 const x=library.get(id)||p;
 for(const g of x.tags||[]){
 const key=x.type+g;weights.set(key,(weights.get(key)||0)+(p.like?1:-1))
 }
 }
 return {votes,saved,weights}
 });
 const items=[];
 for(const x of library.values()){
 if(!permits16(x.id,level)||!allowed9(x)||paused(x)||people.some(v=>v.votes[x.id]?.no)||people.every(v=>v.votes[x.id]?.seen))continue;
 const scores=people.map(v=>{
 const tags=x.tags||[];
 return (v.saved[x.id]?2:0)+(v.votes[x.id]?.like?2:0)-(v.votes[x.id]?.seen?1:0)+tags.reduce((sum,g)=>sum+Math.tanh((v.weights.get(x.type+g)||0)/3),0)/Math.max(1,tags.length)
 });
 const count=people.filter(v=>v.saved[x.id]||v.votes[x.id]?.like).length;
 items.push({x,count,score:scores.reduce((a,b)=>a+b,0)/scores.length+Math.min(...scores)*.4+(scores10[x.id]||5)*.15})
 }
 items.sort((a,b)=>b.score-a.score);
 report.textContent=levels16[level]+' · '+items.length.toLocaleString()+' candidates'+(onlyPlans&&mine.length?' before service checks':'');
 const rows=items.map(({x,count})=>({...x,g:[x.age,x.g].filter(Boolean).join(' · '),why:count?'Liked or saved by '+count+' of '+group.length:'Group suggestion'}));
 if(!rows.length){node('p','No matches. Check your filters or select other viewers.',grid);return}
 if(onlyPlans&&mine.length)return planPage(rows,token);
 function page(){
 rows.splice(0,12).forEach(x=>card(x));
 if(rows.length){const b=action('Show more',()=>{b.remove();page()},grid)}
 }
 page()
 }
 update()
}
