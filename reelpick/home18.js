let feeds18,until18=0,shuffle18=0;
const shown18=JSON.parse(storage16.getItem('shown18')||'[]');
const seen18=new IntersectionObserver(entries=>{
 let changed=false;
 for(const e of entries)if(e.isIntersecting&&e.intersectionRatio>=.6){
 const id=e.target.dataset.title;
 seen18.unobserve(e.target);
 if(!shown18.includes(id)){shown18.unshift(id);changed=true}
 }
 if(changed){shown18.length=Math.min(shown18.length,120);try{storage16.setItem('shown18',JSON.stringify(shown18))}catch{}}
},{threshold:.6});
function popular18(){
 if(Date.now()>until18){
 until18=Date.now()+900000;
 feeds18=Promise.allSettled(['movie','series'].map(type=>get(api+'/catalog/'+type+'/top.json'))).then(results=>{
 const out=[];
 for(let i=0;i<50;i++)results.forEach((r,j)=>{
 const m=r.value?.metas?.[i];
 if(m?.name&&/^tt\d+$/.test(m.id)&&!(Date.parse(m.released)>Date.now()))out.push(library.get(m.id)||{id:m.id,t:m.name,type:j?'series':'movie',year:m.releaseInfo,tags:m.genres||[]})
 });
 if(!out.length)until18=0;
 return out
 })
 }
 return feeds18
}
function home18(token){
 seen18.disconnect();
 const current=()=>seq===token&&currentView==='Home';
 const strict=onlyPlans&&mine.length;
 const recent=new Set([...recent10,...shown18]),used=new Set();
 const eligible=x=>visible(x)&&!paused(x)&&!preferences[x.id]?.no&&!preferences[x.id]?.like&&(genre==='All'||x.tags?.includes(genre));
 const likes=Object.keys(preferences).filter(id=>preferences[id].like&&library.has(id)).reverse();
 $('heading').textContent=strict?'On your services':'Made for '+viewer.name;
 grid.classList.add('rails');
 action('Shuffle picks',()=>{shuffle18++;render()},panelInfo).className='shuffle18';
 if(!likes.length)node('small','Like a title to get a row inspired by it.',panelInfo);
 const status=node('p','Finding your picks…',panelInfo);
 let checking=Promise.resolve();
 function section(label){
 const host=node('section','',grid);node('h3',label,host);
 const rail=node('div','',host);rail.className='rail';rail.setAttribute('aria-label',label);
 return {host,rail}
 }
 function fill({host,rail},items,verify=false){
 const candidates=items.filter(x=>!used.has(x.id));
 const add=(x,service)=>{
 if(used.has(x.id))return;
 used.add(x.id);
 const b=action('',()=>openTitle({...x}),rail);b.dataset.title=x.id;poster(x,b);
 node('strong',x.t,b);
 node('span',[service||percent10(x)|| (x.type==='movie'?'Movie':'Series'),x.year].filter(Boolean).join(' · '),b);
 seen18.observe(b)
 };
 if(!verify){
 for(const x of candidates){if(rail.childElementCount>=10)break;add(x)}
 if(!rail.childElementCount)host.remove();
 return
 }
 const note=node('small','Checking your subscriptions…',host);
 async function scan(){
 let failed=false;
 for(let i=0;i<12&&candidates.length&&rail.childElementCount<6&&!failed;i+=3){
 if(!current())return;
 const batch=candidates.splice(0,3).filter(x=>!used.has(x.id));
 const result=await Promise.all(batch.map(check));
 if(!current())return;
 if(result.length&&result.every(v=>v===null)){candidates.push(...batch);failed=true}
 result.forEach((s,i)=>{if(s)add(batch[i],serviceName(s));else if(s===null)failed=true})
 }
 note.textContent=rail.childElementCount?'':failed?'Some listings were unavailable.':'No subscription matches in this batch.';
 if(candidates.length)action('Check more',()=>{note.textContent='Checking…';checking=checking.then(scan)},note)
 }
 checking=checking.then(scan)
 }
 const trend=viewer.level?null:popular18();
 setTimeout(()=>{
 if(!current())return;
 const all=[];
 for(const x of library.values())if(eligible(x))all.push(x);
 status.remove();
 if(!all.length){node('p','No picks match. Change your filters or choose another genre.',panelInfo);return}
 const offset=(Math.floor(Date.now()/86400000)*379+shuffle18*3217)%all.length;
 const sample=all.length<=4000?all:Array.from({length:4000},(_,i)=>all[(offset+Math.floor(i*all.length/4000))%all.length]);
 const ranked=sample.map(x=>{
 const score=fit13(x,affinity(x).score)+(scores10[x.id]||5)*.75+Math.random()*2-(recent.has(x.id)?9:0)-(preferences[x.id]?.seen?5:0);
 return {x,score}
 }).sort((a,b)=>b.score-a.score).map(v=>v.x);
 const rows=[];
 for(let j=0;j<Math.min(likes.length,2);j++){
 const seed=library.get(likes[(j+shuffle18)%likes.length]);
 const similar=[];
 for(const x of ranked){
 if(x.type!==seed.type)continue;
 const common=x.tags.filter(g=>seed.tags.includes(g)).length;
 const score=affinity(x,seed).score+common*2-(recent.has(x.id)?4:0);
 if(score>=4)similar.push({x,score})
 }
 if(similar.length)rows.push([seed,similar.sort((a,b)=>b.score-a.score).map(v=>v.x)])
 }
 const reserved=new Set(rows.flatMap(([,items])=>items.slice(0,5).map(x=>x.id)));
 const gems=ranked.filter(x=>scores10[x.id]>=7.5&&!x.s&&!saves[x.id]&&!preferences[x.id]?.seen&&!reserved.has(x.id));
 const hidden=new Set(gems.slice(8,18));
 const picks=ranked.filter(x=>!reserved.has(x.id)&&!hidden.has(x));
 fill(section(likes.length?'Top picks for you':'Tonight’s picks'),picks.length?picks:ranked,strict);
 if(rows.length){const [seed,items]=rows.shift();fill(section('Because you liked '+seed.t),items,strict)}
 if(trend){
 const block=section(mine.length?'Trending on your services':'Trending now');
 const msg=node('small','Loading popular movies and shows…',block.host);
 trend.then(items=>{
 if(!current())return;
 const choices=items.filter(eligible);
 if(!choices.length){msg.textContent=items.length?'No trending titles match these filters.':'Trending is unavailable right now.';return}
 msg.remove();fill(block,choices,!!mine.length)
 })
 }
 if(gems.length)fill(section('Hidden gems · 7.5+ on IMDb'),gems.slice(8).concat(gems.slice(0,8)),strict);
 for(const [seed,items] of rows)fill(section('Because you liked '+seed.t),items,strict);
 if(!strict)for(const type of ['movie','series'])fill(section(type==='movie'?'More movies':'More series'),ranked.filter(x=>x.type===type))
 },0)
}
function trailer18(link,id,about){
 link.href='https://www.youtube.com/watch?v='+id;link.textContent='▶ Play trailer';
 link.onclick=e=>{
 e.preventDefault();
 const box=document.createElement('div');box.className='player18';about.after(box);
 link.hidden=true;
 const frame=node('iframe','',box);frame.title='Movie or series trailer';frame.allow='autoplay; fullscreen; picture-in-picture';frame.allowFullscreen=true;
 frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1';
 external('Open on YouTube ↗',link.href,box);
 function stop(){box.remove();link.hidden=false;details.removeEventListener('close',stop)}
 action('Close trailer',stop,box);details.addEventListener('close',stop);box.scrollIntoView({block:'nearest'})
 }
}
