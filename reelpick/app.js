const recent10=JSON.parse(storage16.getItem('recent10')||'[]');
function remember10(x){
 if(recent10.includes(x.id))recent10.splice(recent10.indexOf(x.id),1);
 recent10.unshift(x.id);recent10.length=Math.min(80,recent10.length);
 storage16.setItem('recent10',JSON.stringify(recent10))
}
const skips13=JSON.parse(storage16.getItem('skips13')||'{}');
function logSkip(x,undo){
 const dates=(skips13[x.id]||[]).filter(t=>Date.now()-t<14*86400000);
 if(undo)dates.pop();else dates.push(Date.now());
 if(dates.length)skips13[x.id]=dates.slice(-4);else delete skips13[x.id];
 storage16.setItem('skips13',JSON.stringify(skips13));profile9=null
}
function fit13(x,base){
 const model=profile(x.type);
 const tags=x.tags||[];
 let genre=0,soft=0;
 for(const tag of tags){
 genre+=Math.tanh((model.genres.get(tag)||0)/3);
 soft+=model.skips.get(tag)||0
 }
 const count=Math.max(tags.length,1);
 return base*.65+genre*3/count-Math.min(1,soft/count)-Math.min(2,model.skipped.get(x.id)||0)+(preferences[x.id]?.like?2:0)
}
function percent10(x){
 const item=library.get(x.id);
 if(!item)return '';
 const n=profile(item.type).count;
 if(!n)return '';
 if(preferences[x.id]?.no)return 'Disliked';
 if(preferences[x.id]?.like)return 'Liked';
 const confidence=Math.sqrt(n/(n+5));
 const score=fit13(item,affinity(item).score);
 return Math.round(50+48*confidence*Math.tanh(score/4))+'% match'
}
const $=id=>document.getElementById(id), services=['Netflix','Hulu','Prime Video','Disney+','HBO Max','Apple TV','Peacock','Paramount+'], genres=['All','Mystery','Comedy','Adventure','Drama','Family'];
const data=[
['Wednesday','Derry Girls','One Piece','Ozark','Hilda'],
['Only Murders in the Building','Abbott Elementary','Shōgun','The Bear','Animaniacs'],
['Reacher','The Marvelous Mrs. Maisel','Fallout','Bosch','Just Add Magic'],
['WandaVision','The Muppets Mayhem','The Mandalorian','Andor','Bluey'],
['True Detective','Hacks','The Last of Us','Succession','Adventure Time'],
['Severance','Ted Lasso','Monarch: Legacy of Monsters','Slow Horses','Snoopy in Space'],
['Poker Face','The Office','Twisted Metal','Bel-Air','The Croods: Family Tree'],
['Evil','Ghosts','Star Trek: Strange New Worlds','1923','Kamp Koral']
].flatMap((row,i)=>row.map((t,j)=>({t,s:services[i],g:genres[j+1]})));
for(let i=0;i<65;i++)$('trees').innerHTML+='<use href="#pine" transform="translate('+i*13+' '+(180+34*Math.sin(i*.4)-Math.sin(i*32)*24)+') scale(1.95)"/>';
const movies=[
'Glass Onion: A Knives Out Mystery|139|Murder Mystery|97|Extraction|116|The Irishman|209|Klaus|96',
'A Haunting in Venice|103|Palm Springs|90|Prey|100|Nomadland|108|The Bob’s Burgers Movie|102',
'The Lie|97|Ricky Stanicky|113|Road House (2024)|121|Air (2023)|111|Troop Zero|94',
'Zootopia|108|The Emperor’s New Groove|78|Pirates of the Caribbean: The Curse of the Black Pearl|143|Remember the Titans|113|Moana|107',
'The Batman|176|Barbie|114|Dune: Part Two|166|Elvis|159|The LEGO Movie|100',
'Sharper|116|Spirited|127|The Gorge|127|CODA|111|Luck|105',
'The Black Phone|103|The Fall Guy|126|Jurassic World|124|Oppenheimer|180|The Bad Guys|100',
'Clue|94|Mean Girls (2004)|97|Top Gun: Maverick|130|The Truman Show|103|Sonic the Hedgehog|99'
].flatMap((line,i)=>{const parts=line.split('|');return genres.slice(1).map((g,j)=>({t:parts[j*2],min:+parts[j*2+1],s:services[i],g}))});
data.push(...movies);
const ids='13443470 7120662 11737520 5071412 6385540 11691774 14218830 2788316 14452776 6951546 9288030 5788792 12637874 3502248 3952746 9140560 18545980 8111088 9253284 7678620 2356777 11815682 3581920 7660850 1305826 11280740 10986410 17220216 5875444 10659366 14269590 0386676 14261112 12878838 15341442 9055008 11379026 12327578 18335752 10436284 11564570 1618434 8936646 1302006 4729430 22687790 9484998 11866324 9770150 7466442 7945440 1660648 3359350 16419074 2404465 2948356 0120917 0325980 0210945 3521164 1877830 1517268 15239678 3704428 1490017 12573454 10999120 13654226 10366460 7214954 7144666 1684562 0369610 15398776 8115900 0088930 0377092 1745960 0120382 3794354'.split(' ');
data.forEach((x,i)=>{x.id='tt'+ids[i];x.type=x.min?'movie':'series'});

let mine=JSON.parse(storage16.getItem('reel')||'[]'),genre='All',last,timer,seq=0;
function node(tag,label,parent){let e=document.createElement(tag);e.textContent=label;parent.append(e);return e}
function link(t,parent){let a=node('a','Check JustWatch ↗',parent);a.href='https://www.justwatch.com/us/search?q='+encodeURIComponent(t);a.target='_blank';a.rel='noopener'}
function poster(x,parent){
 if(!parent.classList.contains('swipe'))parent=wrap17(x,parent);
 const img=node('img','',parent);img.className='cover';img.alt='';img.loading='lazy';img.onerror=()=>{img.onerror=null;const cover=document.createElement('span');cover.textContent=x.t;cover.className='cover noArt';cover.setAttribute('aria-hidden','true');cover.style.setProperty('--hue',String(+(x.id.slice(-3))%360));img.replaceWith(cover)};img.src='https://images.metahub.space/poster/small/'+x.id+'/img'
}
function card(x,parent=$('list')){
 if(!permits16(x.id))return;
 const a=node('article','',parent);a.className='tile';poster(x,a);const body=node('div','',a);
 node('small',[x.type==='movie'?'MOVIE':'SERIES',parent===grid&&currentView==='Family picks'?'':percent10(x)].filter(Boolean).join(' · '),body);node('h3',x.t,body);
 node('p',[x.year,scores10[x.id]&&"★ "+scores10[x.id]+" IMDb",x.g,x.min&&x.min+' min',x.checked&&x.s?'Included · '+x.s:''].filter(Boolean).join(' · '),body);
 if(x.why&&parent===$('list'))remember10(x);if(x.why)node('p',x.why,body).className='why';const b=node('button','Where to watch →',body);b.setAttribute('aria-label','Where to watch '+x.t);if(currentView==='Search'&&parent===$('list'))action('Find similar',e=>{e.stopPropagation();discover('Similar',x)},body);
 a.onclick=()=>openTitle(x)
}
function pool(){return data.filter(x=>(!mine.length||mine.includes(x.s))&&(genre==='All'||genre===x.g))}
let onlyPlans=storage16.getItem('onlyPlans')==='1';
async function planPage(rows,token){
 const note=node('p','Checking subscription listings…',panelInfo);
 let found=0,failed=0;
 for(let i=0;i<4&&rows.length;i++){
 const batch=rows.splice(0,3),results=await Promise.all(batch.map(check));
 if(token!==seq)return;
 batch.forEach((x,j)=>{if(results[j]){card({...x,s:results[j],checked:true});found++}else if(results[j]===null)failed++})
 }
 note.textContent=found+' subscription matches in this batch.'+(failed?' Some checks failed.':'');
 if(rows.length)action('Check more',e=>{e.target.remove();note.remove();planPage(rows,token)},grid)
}
let currentView='Home',currentSeed;
function refreshFilters(){
 if(currentView==='Search')$('q').oninput();
 else if(currentView==='Home')render();
 else discover(currentView,currentSeed);
}
function rails12(rows){
 grid.classList.add('rails');
 const groups=genre==='All'?genres.slice(1).map(g=>[g,rows.filter(x=>x.g===g)]):[['Movies',rows.filter(x=>x.min)],['Series',rows.filter(x=>!x.min)]];
 for(const [name,group] of groups){
 if(!group.length)continue;
 node('h3',name,grid);
 const rail=node('div','',grid);rail.className='rail';rail.setAttribute('aria-label',name);
 for(const x of group){
 const b=action('',()=>openTitle(x),rail);poster(x,b);node('strong',x.t,b);node('span',x.type==='movie'?'Movie':'Series',b)
 }
 }
}
function render(){currentView='Home';tabs('Home');
seq++;clearTimeout(timer);$('notice').replaceChildren();$('q').value='';$('list').replaceChildren();$('hero').hidden=false;$('reset').hidden=true;$('moods').hidden=false;$('moods').replaceChildren();
$('services').textContent='My services'+(mine.length?' · '+mine.length:'');
genres.forEach(g=>{let b=node('button',g,$('moods'));b.className=g===genre?'on':'';b.onclick=()=>{genre=g;render()}});
$('heading').textContent=onlyPlans&&mine.length?'On your services':mine.length?'Suggested for your services':'Movies & shows';
const filtered=viewer.level||filtersActive();
let rows=filtered?[...library.values()].filter(x=>genre==='All'||x.tags.includes(genre)):(onlyPlans&&mine.length?data.filter(x=>genre==='All'||x.g===genre):pool());
rows=rows.filter(visible);
if(!rows.length){panelInfo.textContent='No matching titles. Try All or change your filters.';return}
if(((filtered&&!viewer.level)||onlyPlans)&&mine.length){
 rows.sort((a,b)=>Number(mine.includes(b.s))-Number(mine.includes(a.s)));
 planPage(rows,seq);return
}
if(filtered)panelInfo.textContent=rows.length.toLocaleString()+' matching titles';
else return rails12(rows);
function more(){rows.splice(0,filtered?20:80).forEach(x=>card(x));if(rows.length){const b=action('Show more',()=>{b.remove();more()},grid)}}
more()
}
const quiz=$('quiz');
let historySteps=[];
function action(label,fn,host=quiz){const b=node('button',label,host);b.onclick=fn;return b}
function panel(title,info){
 quiz.replaceChildren();const top=node('div','',quiz);top.className='row';node('small',info,top);action('Close',()=>quiz.close(),top);
 const h=node('h2',title,quiz);h.id='promptTitle';h.tabIndex=-1;h.focus();quiz.scrollTop=0
}
function back(){if(historySteps.length)action('← Back',()=>historySteps.pop()())}
const preferences=JSON.parse(storage16.getItem('reelFeedback')||'{}');
const library=new Map(extra.map(x=>[x.id,x]));
for(const x of data){
 const existing=library.get(x.id);
 library.set(x.id,{...existing,...x,min:x.min||existing?.min||0,tags:[...new Set([x.g,...(existing?.tags||[])])]})
}
const age=family17;
for(const [rating,ids] of Object.entries({
 'G':'0120917 0338348 0032138 0104940',
 'PG':'0099785 0319343 0170016 2709692 0111070 2990140 0107688 0113497 5097410 10187208 11540284 0304141 0093779 11057644 0083866 0477347 0102057 0245429 0089218 0085334 0110527 0241527 0363771 4729430 2404465 2948356 3521164 1490017 7214954 8115900 3794354',
 'TV-Y':'7678620','TV-G':'10659366 3952746','TV-Y7':'6385540 6951546 15341442 10436284'
}))for(const id of ids.split(' '))age['tt'+id]=rating;
for(const x of library.values()){
 if(!permits16(x.id)){library.delete(x.id);continue}
 x.tags=x.tags||[x.g];x.g=x.tags.slice(0,3).join(' · ');x.age=age[x.id];
 if(x.age&&!x.tags.includes('Family'))x.tags.push('Family');
}
function feedback(x,parent,after){
 const box=node('div','',parent);box.className='votes';
 const update=()=>{
 box.replaceChildren();const p=preferences[x.id]||{};
 for(const [k,label] of [['like','Like'],['no','Dislike'],['seen','Watched']]){
 const b=action((p[k]?'✓ ':'')+label,()=>{
 p[k]=!p[k];if(k==='seen')p.when=p.seen?Date.now():null;p.type=x.type||p.type;if(k==='like'&&p.like)p.no=false;if(k==='no'&&p.no)p.like=false;
 p.tags=library.get(x.id)?.tags||x.tags||[];p.t=x.t;p.people=credits[x.id]||p.people;
 if(p.like||p.no||p.seen)preferences[x.id]=p;else delete preferences[x.id];
 profile9=null;storage16.setItem('reelFeedback',JSON.stringify(preferences));update();after?.()
 },box);b.className=p[k]?'on':'';b.setAttribute('aria-pressed',!!p[k])
 }
 };update();box.refresh=update
}
let run=0;const cache=new Map();
quiz.addEventListener('close',()=>run++);
async function check(x){
 if(!mine.length)return '';
 const key=mine.join('|')+x.id;const old=cache.get(key);
 if(old&&Date.now()-old.time<600000)return old.value;
 try{
 const rows=(await lookup17(x)).streams;observe15(x,rows);
 const value=rows.find(z=>subscription17(z)&&mine.includes(serviceName(z.name)))?.name||'';
 cache.set(key,{time:Date.now(),value});return value
 }catch{return null}
}
const has=(x,re)=>x.tags.some(t=>re.test(t));
const questions=[
 ['Who’s watching?',[
 ['Just me',()=>true],['Date night',()=>true],['Friends',()=>true],['Family with kids',x=>!!x.age]]],
 ['What ratings are okay?', [['G, TV-Y or TV-G',x=>['G','TV-Y','TV-G'].includes(x.age)],['Also include PG and TV-Y7',x=>!!x.age]]],
 ['Movie or series?', [['Movie',x=>x.type==='movie'],['Series',x=>x.type==='series'],['Either works',()=>true]]],
 ['What sounds good?',[
 ['Make me laugh',x=>has(x,/Comedy/)],['A puzzle to solve',x=>has(x,/Mystery|Crime/)],['Something exciting',x=>has(x,/Adventure|Action/)],['A love story',x=>has(x,/Romance/)],['Drama',x=>has(x,/Drama/)],['Sci-fi or fantasy',x=>has(x,/Sci-Fi|Fantasy/)],['A good scare',x=>has(x,/Horror/)],['Surprise me',()=>true]]],
 ['How intense?',[
 ['Keep it light',x=>has(x,/Comedy|Family|Romance/)&&!has(x,/Horror|Crime|Thriller|War/)],['Skip horror',x=>!has(x,/Horror/)],['Bring on the suspense',x=>has(x,/Thriller|Horror|Crime|Mystery/)],['Any intensity',()=>true]]],
 ['How much time?', [['30 minutes or less',x=>x.min&&x.min<=30],['Up to an hour',x=>x.min&&x.min<=60],['Up to 90 minutes',x=>x.min&&x.min<=90],['Up to 2 hours',x=>x.min&&x.min<=120],['Any length',()=>true]]]
];
function ask(items,step,answers){
 run++;
 if(step===1&&answers[0]!=='Family with kids')step++;
 if(step===questions.length)return choose(items,answers);
 const [title,options]=questions[step];panel(title,'PICK FOR ME · '+items.length);
 node('p',step===1?'Only titles with a listed family rating. Check suitability before watching.':step===4?'Based on genre tags. Individual scenes may vary.':step===5?'Series times are per episode. Unknown runtimes require Any length.':answers.filter(Boolean).join(' · ')||'Watched and disliked titles are skipped.',quiz);
 for(const [label,test] of options){
 const subset=items.filter(test);if(!subset.length)continue;
 action(label,()=>{historySteps.push(()=>ask(items,step,answers));const next=answers.slice();next[step]=label;ask(subset,step+1,next)})
 }
 back()
}
function rank(x,who,base=affinity(x).score){
 let score=fit13(x,base)-(recent10.includes(x.id)?12:0)+Math.random()*1.5+(mine.includes(x.s)?2:0);
 if(who==='Date night'&&has(x,/Romance|Comedy/))score+=2;
 if(who==='Friends'&&has(x,/Comedy|Action/))score+=2;
 return score
}
function choose(items,answers){
 const queue=items.map(x=>[rank(x,answers[0]),x]).sort((a,b)=>b[0]-a[0]).map(pair=>pair[1]);
 if(queue.length>1&&queue[0].id===last?.id)queue.push(queue.shift());
 const ready=[],unknown=[];
 async function next(){
 const id=++run;
 panel('Finding your pick…','REELPICK');
 const status=node('p','Checking '+mine.join(', '),quiz);back();
 for(let n=0;!ready.length&&queue.length&&n<3;n++){
 const batch=queue.splice(0,mine.length?3:1);
 const results=await Promise.all(batch.map(check));if(id!==run||!quiz.open)return;
 results.forEach((s,i)=>{if(!mine.length||s)ready.push({...batch[i],s,checked:true});else if(s===null)unknown.push(batch[i])});
 status.textContent='Checking more titles on your services…'
 }
 if(!ready.length){
 panel(queue.length?'Still looking':'No more matches','PICK FOR ME');
 node('p',mine.length?'No additional subscription match confirmed for these titles.'+(unknown.length?' Some services couldn’t be checked.':''):'You’ve seen all the matches for these answers.',quiz);
 if(queue.length)action('Check more titles',next).className='primary';
 if(unknown.length)action('Retry unavailable checks',()=>{queue.unshift(...unknown.splice(0));next()});
 }else{
 last=ready.shift();remember10(last);panel('Your pick',answers[0].toUpperCase());
 card({...last,why:affinity(last).why||answers.filter(Boolean).slice(0,3).join(' · ')},quiz);saveButtons(last,quiz);node('p',[last.age,last.s?'Listed on '+last.s:'Open for streaming options',last.type==='series'?'Season coverage varies':''].filter(Boolean).join(' · '),quiz);
 feedback(last,quiz);action('Not tonight',()=>{if(!paused(last))pause11(last);next()},quiz);
 if(ready.length||queue.length)action('Pick another',next).className='primary'
 }
 action('Start over',startQuiz);back()
 }
 next()
}
function startQuiz(){
 historySteps=[];const items=[...library.values()].filter(x=>allowed9(x)&&!paused(x)&&!preferences[x.id]?.seen&&!preferences[x.id]?.no);
 if(!items.length){panel('No matches','PICK FOR ME');node('p','Check Filters or undo Watched or Dislike to bring titles back.',quiz);return}
 ask(items,0,[])
}
$('pick').onclick=()=>{quiz.showModal();startQuiz()};
$('reset').onclick=()=>render();
$('services').onclick=()=>{$('choices').replaceChildren();services.forEach(s=>{let b=node('button',s,$('choices'));b.className=mine.includes(s)?'on':'';b.onclick=()=>b.classList.toggle('on')});$('setup').showModal()};
$('cancel').onclick=()=>$('setup').close();
$('save').onclick=()=>{cache.clear();mine=[...document.querySelectorAll('#choices .on')].map(b=>b.textContent);storage16.setItem('reel',JSON.stringify(mine));$('setup').close();render();resume15()};
const api='https://v3-cinemeta.strem.io',details=$('details');
async function get(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(11000),credentials:'omit'});
 if(!r.ok)throw Error();return r.json()
}
function external(label,url,host){
 const a=node('a',label,host);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
}
function serviceName(name){
 const aliases={'amazon prime video':'Prime Video','amazon prime video with ads':'Prime Video','max':'HBO Max','apple tv+':'Apple TV','peacock premium':'Peacock','peacock premium plus':'Peacock','paramount plus':'Paramount+','netflix standard with ads':'Netflix'};
 name=String(name||'').trim();return aliases[name.toLowerCase()]||services.find(s=>s.toLowerCase()===name.toLowerCase())||name
}
function included(title){
 return /subscription|flat[ -]?rate/i.test(title||'')&&!/trial|extra fee|additional|add[ -]?on|not included|not available|\b(?:rent|buy|purchase)\b/i.test(title)
}
function offers(rows,host){
 const groups={'Your subscriptions':[],'Subscription':[],'Free or with ads':[],'Rent':[],'Buy':[],'Other options':[]};
 for(const row of rows){
  if(!row.name||!/^https:\/\//i.test(row.externalUrl))continue;
  const title=row.title||'',keys=[];
  if(subscription17(row))keys.push(mine.includes(serviceName(row.name))?'Your subscriptions':'Subscription');
  if(!included(title)&&!/trial/i.test(title)&&/\bfree\b|with ads/i.test(title))keys.push('Free or with ads');
  if(/rent/i.test(title))keys.push('Rent');
  if(/buy|purchase/i.test(title))keys.push('Buy');
  if(!keys.length)keys.push('Other options');
  keys.forEach(k=>groups[k].push(row))
 }
 host.replaceChildren();
 const yours=groups['Your subscriptions'],others=groups.Subscription;
 function show(label,items,parent,highlight=false){
  if(!items.length)return;
  node('h4',label,parent);
  const seen=new Set();
  for(const item of items){
   if(seen.has(item.name))continue;
   seen.add(item.name);
   external(item.name+' ↗',item.externalUrl,parent).className=highlight?'on':''
  }
 }
 show('Included with your services',yours,host,true);
 if(!yours.length&&mine.length&&others.length)node('p','No subscription match found for your saved services.',host);
 show(mine.length?'Included with other subscriptions':'Included with a subscription',others,host);
 if(!yours.length&&!others.length)node('p','No subscription streams confirmed in your region. Check JustWatch for additional listings.',host);
 show('Free or with ads',groups['Free or with ads'],host);
 const more=['Rent','Buy','Other options'].filter(k=>groups[k].length);
 if(more.length){
  const fold=node('details','',host);
  node('summary','Rent, buy & other options',fold);
  for(const key of more)show(key,groups[key],fold)
 }
}
function openTitle(x){
 if(!permits16(x.id))return;
 details.style.setProperty('--art','url("https://images.metahub.space/background/medium/'+x.id+'/img")');
 details.replaceChildren();const top=node('div','',details);top.className='row';
 node('small',x.type==='movie'?'MOVIE':'SERIES',top);action('Done',()=>details.close(),top);
 const about=node('div','',details);about.className='about';poster(x,about);
 const body=node('div','',about);node('h2',x.t,body);
 const info=node('p',x.year||'',body),rating=node('p','',body);rating.className='rating';
 const trailer=external('Find trailer ↗','https://www.youtube.com/results?search_query='+encodeURIComponent(x.t+' '+(x.year||'')+' official trailer'),body);
 const matchInfo=node('p','',body);
 function explain(){
 const item=library.get(x.id),pct=percent10(x);
 matchInfo.textContent=pct&&item?[pct,pct.includes('%')?affinity(item).why:''].filter(Boolean).join(' · '):''
 }
 explain();const tracker=x.type==='series'?node('div','Loading episodes…',details):null;if(tracker)tracker.className='tracker14';saveButtons(x,details);feedback(x,details,explain);
 const pauseButton=action(paused(x)?'Undo tonight’s skip':'Not tonight',()=>{
 pause11(x);pauseButton.textContent=paused(x)?'Undo tonight’s skip':'Not tonight';
 if(['For you','Daily picks','Hidden gems','Similar','Recent picks'].includes(currentView))refreshFilters()
 },details);
 action('More like this',()=>{details.close();quiz.close();shelf.close();$("night").close();discover('Similar',x)},details);external('Parents’ guide ↗','https://www.imdb.com/title/'+x.id+'/parentalguide/',details);
 const plot=node('p','Loading title information…',details);
 node('h3','Where to watch',details);
 node('p','WatchHub · Regional listings. Subscription streams have no separate rental or purchase fee. '+(x.type==='series'?'Availability varies by season and plan.':'Check your plan before paying.'),details);
 const box=node('div','Checking services…',details);node('p','',details);link(x.t,details);
 details.showModal();details.scrollTop=0;
 get(api+'/meta/'+x.type+'/'+x.id+'.json').then(({meta:m})=>{
  if(tracker){cache14.delete(x.id);tracker14(tracker,x,m)}
  credits[x.id]={cast:Array.isArray(m.cast)?m.cast:[],director:Array.isArray(m.director)?m.director:[]};
  if(preferences[x.id]){preferences[x.id].people=credits[x.id];profile9=null;storage16.setItem('reelFeedback',JSON.stringify(preferences))}
  const people=credits[x.id];if(!about.parentElement)return;if(people.cast.length)node('p','Cast · '+people.cast.slice(0,4).join(', '),about.parentElement);
  if(people.director.length)node('p','Directed by '+people.director.join(', '),about.parentElement);
  x.tags=m.genres||x.tags;info.textContent=[age[x.id],m.releaseInfo||m.year,m.runtime,...(m.genres||[]).slice(0,2)].filter(Boolean).join(' · ');
  rating.textContent=parseFloat(m.imdbRating)?'★ '+m.imdbRating+' / 10 · IMDb':'';
  plot.textContent=m.description||'No description supplied.';
  const id=m.trailers?.find(v=>v.type==='Trailer')?.source||m.trailerStreams?.[0]?.ytId;
  if(/^[\w-]{11}$/.test(id||'')){trailer.href='https://www.youtube.com/watch?v='+id;trailer.textContent='▶ Trailer'}
 }).catch(()=>{plot.textContent='Title information unavailable right now.';if(tracker)tracker14(tracker,x,null)});
 lookup17(x).then(r=>{offers(r.streams,box);if(x.type==='series')node('p','Based on season 1, episode 1. Other episodes may vary.',box);observe15(x,r.streams)}).catch(()=>{box.textContent='Couldn’t reach WatchHub. Try JustWatch below.'})
}
$('q').oninput=()=>{
 currentView='Search';tabs('');const t=$('q').value.trim(),id=++seq;clearTimeout(timer);if(!t)return render();
 $('hero').hidden=$('moods').hidden=true;$('reset').hidden=false;$('heading').textContent='Search results';
 const list=$('list'),notice=$('notice');list.replaceChildren();notice.textContent='Searching movies and series…';
 const names=people11(t);
 function showPeople(){if(names.length){const box=node('div','',notice);box.className='tags9';for(const name of names)action(name,()=>discover('Browse',{name}),box)}}
 showPeople();
 const term=t.toLowerCase(),exactLocal=[],partial=[];
 for(const x of library.values()){
 const title=x.t.toLowerCase();
 if(title.includes(term)&&visible(x)){
 if(title===term)exactLocal.push(x);
 else if(partial.length<40)partial.push(x)
 }
 }
 const local=exactLocal.concat(partial).slice(0,40);local.forEach(x=>card(x));if(viewer.level){notice.textContent=local.length+' family titles';showPeople();return}
 timer=setTimeout(async()=>{
 const results=await Promise.allSettled(['movie','series'].map(async type=>{
 const r=await get(api+'/catalog/'+type+'/top/search='+encodeURIComponent(t)+'.json');
 return r.metas.filter(m=>/^tt\d+$/.test(m.id)&&m.name).map(m=>({type,id:m.id,t:m.name,year:m.releaseInfo,tags:m.genres||[],min:0}))
 }));
 if(seq!==id)return;
 const [a,b]=results.map(r=>r.value||[]),arr=[];
 for(let i=0;i<Math.max(a.length,b.length);i++)arr.push(a[i],b[i]);
 const seen=new Set();list.replaceChildren();
 const exact=x=>x.t.toLowerCase()===t.toLowerCase();
 for(const x of arr.concat(local).filter(Boolean).sort((x,y)=>exact(y)-exact(x))){
 if(!visible(x)||seen.has(x.id))continue;seen.add(x.id);card(x)
 }
 notice.textContent=results.some(r=>r.status==='rejected')?'Some catalog results are unavailable. ':seen.size?'All services · '+seen.size+' titles':'No matching titles. Check Filters. ';
 showPeople();if(!seen.size||results.some(r=>r.status==='rejected'))link(t,notice)
 },350)
};


details.addEventListener('close',()=>quiz.querySelector('.votes')?.refresh());
const saves=JSON.parse(storage16.getItem('reelLists')||'{}'),shelf=$('saved');
let section='Watchlist';
function saveButtons(x,parent){
 const bar=node('div','',parent);bar.className='votes';
 function draw(){
 bar.replaceChildren();
 for(const [key,label] of [['me','My list'],['partner','Partner’s list']]){
 const active=!!saves[x.id]?.[key];
 const b=action((active?'✓ ':'＋ ')+label,()=>{
 const entry=saves[x.id]||={id:x.id,t:x.t,type:x.type,year:x.year};
 entry[key]=!active;if(!entry.me&&!entry.partner)delete saves[x.id];
 storage16.setItem('reelLists',JSON.stringify(saves));badge15();draw()
 },bar);b.className=active?'on':'';b.setAttribute('aria-pressed',active)
 }
 action('Share',()=>sendPicks([x]),bar)
 }
 draw();bar.refresh=draw
}
function shortlist(items){
 return 'Movie night? Here are my picks from Reelpick.\n\n'+items.map(x=>x.t+(x.year?' ('+x.year+')':'')+'\nhttps://www.justwatch.com/us/search?q='+encodeURIComponent(x.t)).join('\n\n')
}
async function sendPicks(items){
 const text=shortlist(items);
 if(navigator.share)try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
 const d=node('dialog','',document.body);node('h3','Share picks',d);
 const field=node('textarea',text,d);field.readOnly=true;
 const b=action('Copy message',async()=>{field.select();try{await navigator.clipboard.writeText(text);b.textContent='Copied'}catch{b.textContent='Select and copy above'}},d);
 action('Done',()=>d.close(),d);d.onclose=()=>d.remove();d.showModal()
}
function entries(){
 const values=Object.values(saves).reverse();
 if(section==='Watchlist')return values;
 if(section==='Together')return values.filter(x=>x.me&&x.partner&&!preferences[x.id]?.seen&&!preferences[x.id]?.no);
 return Object.entries(preferences).reverse().filter(([id,p])=>section==='Feedback'||p.seen).sort((a,b)=>(b[1].when||0)-(a[1].when||0)).map(([id,p])=>({id,t:p.t,type:p.type||library.get(id)?.type||saves[id]?.type,tags:p.tags,when:p.when}))
}
function displayShelf(){
 shelf.replaceChildren();action('Done',()=>shelf.close(),shelf);node('h2','My library',shelf);
 const nav=node('nav','',shelf);
 for(const label of ['Watchlist','Series','Together','History','Feedback'])action(label,()=>{section=label;displayShelf();shelf.scrollTop=0},nav).className=section===label?'on':'';
 if(section==='Series')return seriesShelf14();
 const items=entries();
 node('p',({Watchlist:'Open a title to add it to either list on this device. Both lists appear here.',Together:'Unwatched picks you both saved on this device. Disliked titles are skipped.',History:'Dates show when you marked a title watched. Tap Watched again to undo.',Feedback:'Your ratings on this device. Tap a selection to undo it.'})[section],shelf);
 if(!items.length)node('p',section==='Together'?'Add the same title to both lists to find a match.':'Nothing here yet.',shelf);
 if(items.length&&['Watchlist','Together'].includes(section)){
 const bar=node('div','',shelf);bar.className='votes';
 action('Share list ('+items.length+')',()=>sendPicks(items),bar);
 const choices=items.filter(x=>!preferences[x.id]?.seen&&!preferences[x.id]?.no);
 if(choices.length)action('Pick one',()=>openTitle(choices[Math.floor(Math.random()*choices.length)]),bar).className='primary'
 }
 for(const x of items){
 const p=preferences[x.id],v=saves[x.id];
 if(section==='History')node('small',x.when?new Date(x.when).toLocaleDateString():'Date unavailable',shelf);
 if(x.type)card({...x,g:[v?.me&&'Mine',v?.partner&&'Partner',p?.seen&&'Watched'].filter(Boolean).join(' · ')},shelf);
 else{node('h4',x.t,shelf);link(x.t,shelf)}
 if(section==='Feedback'||section==='History'||!x.type)feedback(x,shelf,displayShelf)
 }
}
$('reviews').onclick=()=>{displayShelf();shelf.showModal();shelf.scrollTop=0};
details.addEventListener('close',()=>{
 quiz.querySelectorAll('.votes').forEach(v=>v.refresh?.());
 if(shelf.open){const top=shelf.scrollTop;displayShelf();shelf.scrollTop=top}
});
const panelInfo=$('notice'),grid=$('list');
let hideSeen=storage16.getItem('hideSeen')==='1';
function visible(x){return (!hideSeen||!preferences[x.id]?.seen)&&allowed9(library.get(x.id)||x)}
function tempo(x){
 if(x.tags?.some(g=>['Action','Thriller','Adventure'].includes(g)))return 'Fast';
 if(x.tags?.some(g=>['Romance','Family','Documentary'].includes(g)))return 'Relaxed';
 return ''
}
let profile9=null;
function profile(type){
 if(!profile9||Date.now()>profile9.until)profile9={until:Date.now()+600000};
 if(profile9[type])return profile9[type];
 let count=0;const skipped=new Map(),skips=new Map();
 for(const [id,entries] of Object.entries(skips13)){
 const x=library.get(id);
 if(!x||x.type!==type||preferences[id]?.like||preferences[id]?.no)continue;
 const n=entries.filter(t=>Date.now()-t<14*86400000).length;
 if(n)skipped.set(id,n);
 if(n>=2)for(const g of x.tags)skips.set(g,(skips.get(g)||0)+.25)
 }
 const exposure=new Map(),genres=new Map(),byFeature=new Map();
 for(const [id,p] of Object.entries(preferences)){
 if(!p.like&&!p.no)continue;
 const item=library.get(id)||p;if(item.type!==type)continue;count++;
 for(const g of new Set(item.tags||[])){exposure.set(g,(exposure.get(g)||0)+1);genres.set(g,(genres.get(g)||0)+(p.no?-1:1))}
 for(const k of features9(item,id,p)){
 if(!byFeature.has(k))byFeature.set(k,new Map());
 byFeature.get(k).set(id,p)
 }
 }
 for(const [g,n] of genres)genres.set(g,3*n/(exposure.get(g)+2));
 return profile9[type]={genres,byFeature,count,skips,skipped}
}
function features9(x,id,p){
 const c=credits[id]||p?.people||{};
 return [...(c.cast||[]).map(n=>'a'+n),...(c.director||[]).map(n=>'d'+n),...(x.themes||[]).map(n=>'t'+n)]
}
function similar9(x){
 const matches=new Map();
 for(const k of features9(x,x.id))for(const [id,p] of profile(x.type).byFeature.get(k)||[])matches.set(id,p);
 return matches
}
function affinity(x,seed){
 if(!seed&&!profile(x.type).byFeature.size)return {score:0,why:''};
 let signals=0,score=0,best=0,why='';
 const candidates=seed?[[seed.id,seed]]:similar9(x);
 const here=credits[x.id]||{};
 for(const [id,p] of candidates){
  if(id===x.id||(!seed&&!p.like&&!p.no))continue;
  const other=credits[id]||p.people||{},tags=library.get(id)?.tags||p.tags||[];
  const director=here.director?.find(n=>other.director?.includes(n));
  const actor=here.cast?.find(n=>other.cast?.includes(n));
  const genre=x.tags?.find(n=>tags.includes(n));
  const ref=library.get(id)||p;
  const theme=x.themes?.find(v=>ref.themes?.includes(v));
  const pace=tempo(x)&&tempo(x)===tempo(ref);
  const value=(director?4:0)+(actor?2.5:0)+(theme?4:0)+(genre?1:0);
  if(pace&&genre)score+=(!seed&&p.no?-0.4:0.4);
  if(value>1)signals++;
  if(value>1)score+=(!seed&&p.no?-1:1)*value;
  if((seed||p.like)&&value>best){
   best=value;why=(director?'Director · '+director:actor?'Cast · '+actor:theme||genre)+' · '+(seed?'Also in ':'You liked ')+p.t;
  }
 }
 if(!seed&&signals>1)score/=Math.sqrt(signals);
 return {score:Math.max(-10,Math.min(10,score)),why}
}
function tabs(active){
 $('discover').replaceChildren();
 grid.classList.remove('rails');
 $('home12').setAttribute('aria-current',active==='Home'?'page':'false');
 $('browse12').setAttribute('aria-current',active==='Home'?'false':'page');
 if(['Home','Trending','New releases','For you','Hidden gems','Daily picks','Family picks'].includes(active)){
 const redraw=()=>active==='Home'?render():discover(active);
 if(mine.length){
 const btn=action('My subscriptions only',()=>{onlyPlans=!onlyPlans;storage16.setItem('onlyPlans',onlyPlans?'1':'0');redraw()},$('discover'));
 btn.className=onlyPlans?'on':'';btn.setAttribute('aria-pressed',onlyPlans)
 }
 if(active!=='For you'){
 const toggle=action('Hide watched',()=>{hideSeen=!hideSeen;storage16.setItem('hideSeen',hideSeen?'1':'0');redraw()},$('discover'));
 toggle.className=hideSeen?'on':'';toggle.setAttribute('aria-pressed',hideSeen)
 }
 }
}
const paused11=JSON.parse(storage16.getItem('paused11')||'{}');
function paused(x){return paused11[x.id]>Date.now()}
function pause11(x){
 if(paused(x))delete paused11[x.id];
 else{const until=new Date();until.setHours(until.getHours()<5?5:29,0,0,0);paused11[x.id]=until.getTime()}
 storage16.setItem('paused11',JSON.stringify(paused11))
}
function clean11(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function people11(t){
 const names=new Set(),q=clean11(t.trim());
 if(q.length<3)return [];
 for(const x of library.values()){
 const c=credits[x.id]||{};
 for(const name of [...(c.cast||[]),...(c.director||[])])if(clean11(name).includes(q))names.add(name)
 }
 return [...names].sort((a,b)=>a.length-b.length).slice(0,6)
}
function stats11(type='movie'){
 panelInfo.replaceChildren();
 const bar=node('div','',panelInfo);bar.className='tags9';
 for(const [k,label] of [['movie','Movies'],['series','TV series']])action(label+' · '+profile(k).count,()=>stats11(k),bar).className=type===k?'on':'';
 node('p',library.size.toLocaleString()+' titles in your recommendation catalog.',panelInfo);
 node('p','Matches use ratings for this format only. Estimates stay closer to 50% while you’re getting started. Repeated training skips have a small effect for 14 days.',panelInfo);
 action('Clear skip learning',e=>{for(const k of Object.keys(skips13))delete skips13[k];storage16.removeItem('skips13');profile9=null;e.target.textContent='Skip history cleared'},panelInfo);
 const liked=Object.entries(preferences).filter(([id,p])=>p.like&&(library.get(id)||p).type===type);
 node('p',liked.length+' liked titles · Counts reflect the credits available on this device.',panelInfo);
 if(!liked.length)action('Train my taste',()=>$('train').click(),panelInfo);
 for(const [key,label] of [['tags','Genres'],['cast','Actors'],['director','Directors']]){
 const counts=new Map();
 for(const [id,p] of liked){
 const source=key==='tags'?library.get(id)||p:credits[id]||p.people;
 for(const n of new Set(source?.[key]||[]))counts.set(n,(counts.get(n)||0)+1)
 }
 if(!counts.size)continue;
 node('h3',label,panelInfo);
 const box=node('div','',panelInfo);box.className='tags9';
 for(const [n,count] of [...counts].sort((a,b)=>b[1]-a[1]).slice(0,6))
 action(n+' · '+count,()=>discover('Browse',{key,name:n}),box)
 }
}
$('instant').onclick=()=>{
 if(!mine.length&&!viewer.level){$('services').click();return}
 historySteps=[];quiz.showModal();
 const movies=[...library.values()].filter(x=>x.type==='movie'&&allowed9(x)&&!paused(x)&&!preferences[x.id]?.no&&!preferences[x.id]?.seen);
 if(!movies.length){panel('No matching movies','SURPRISE ME');node('p','Try changing your filters.',quiz);return}
 choose(movies,['Surprise me'])
};

function daily13(){
 const today=new Date().toDateString();
 const pools={movie:[],series:[]};
 for(const x of library.values()){
 if(!allowed9(x)||preferences[x.id]?.seen||preferences[x.id]?.no||paused(x))continue;
 let h=1779033703;
 for(const ch of today+x.id)h=Math.imul(h^ch.charCodeAt(0),16777619);
 h=Math.imul(h^(h>>>16),2246822507);
 const match=affinity(x),base=fit13(x,match.score);
 const score=base+((h>>>0)/4294967296)*7+(scores10[x.id]||5)*.45+(mine.includes(x.s)?1.5:0);
 const list=pools[x.type];
 if(list.length===30&&score<=list[29].score)continue;
 let at=list.length;
 while(at&&list[at-1].score<score)at--;
 list.splice(at,0,{score,x,why:match.why||'Daily pick · '+x.tags[0]});
 if(list.length>30)list.pop()
 }

 const rows=[];
 for(let i=0;i<30;i++)for(const list of Object.values(pools))if(list[i])rows.push({...list[i].x,why:list[i].why});
 return rows.slice(0,onlyPlans&&mine.length?60:10)
}
function related(seed){
 const tags=seed?.tags||library.get(seed?.id)?.tags||[];
 return [...library.values()].filter(x=>allowed9(x)&&!paused(x)&&x.id!==seed?.id&&!preferences[x.id]?.no&&!preferences[x.id]?.seen).map(x=>{
 const common=[...new Set(x.tags)].filter(g=>tags.includes(g)).length;
 const match=affinity(x,seed);
 const favorite=x.tags.find(t=>profile(x.type).genres.get(t)>0);const why=match.why||(!seed&&favorite?'You like '+favorite:'')||(preferences[x.id]?.like?'You liked this':'Explore · '+x.tags[0]);
 return {x:{...x,why},score:seed?match.score+common*4+(common&&seed.type===x.type?1:0)+Math.random():rank(x,'',match.score)};
 }).filter(v=>!seed||v.score>=4).sort((a,b)=>b.score-a.score).map(v=>v.x)
}
async function discover(mode,seed){currentView=mode;currentSeed=seed;
 const token=++seq;clearTimeout(timer);tabs(mode);$('q').value='';$('hero').hidden=true;$('reset').hidden=false;$('moods').hidden=true;
 $('heading').textContent=mode==='Browse'?seed.name:seed?'More like '+seed.t:mode;
 grid.replaceChildren();panelInfo.replaceChildren();window.scrollTo(0,0);
 if(mode==='Family picks')return family16();
 if(mode==='TV calendar')return calendar14(token);
 if(mode==='Streaming'){scan15();return view15()}
 if(mode==='Compare costs')return costs(token);
 if(mode==='Coming soon'){
 node('p','Upcoming U.S. streaming premieres by date and provider.',panelInfo);
 external('Movies & shows on JustWatch ↗','https://www.justwatch.com/us/upcoming',panelInfo);return
 }
 if(mode==='Leaving soon'){
 node('p','See the next two weeks of departures by service. Confirm the last day in your streaming app.',panelInfo);
 external('Open StreamScope calendar ↗','https://streamscope.app/leaving',panelInfo);
 return
 }
 let rows=[];
 if(mode==='Taste')return stats11();
 if(mode==='Daily picks'){
 rows=daily13();
 panelInfo.textContent='A fresh movie and TV shortlist each morning · '+new Date().toLocaleDateString()+'. Ratings, filters and skips can change today’s list.';
 }else if(mode==='Recent picks'){
 panelInfo.textContent='Last 80 suggestions, newest first. Not tonight pauses recommendations until 5 AM. Open a title to undo.';
 rows=recent10.map(id=>library.get(id)).filter(Boolean).map(x=>({...x,g:paused(x)?'Paused until 5 AM':x.g}))
 }else if(mode==='Browse'){
 $('heading').textContent=seed.name;
 rows=[...library.values()].filter(x=>visible(x)&&(seed.key==='tags'?x.tags.includes(seed.name):['cast','director'].some(k=>credits[x.id]?.[k]?.includes(seed.name))));
 panelInfo.textContent=rows.length+' catalog matches · Filters apply'
 }else if(mode==='Hidden gems'){
 rows=related().filter(x=>x.type==='movie'&&scores10[x.id]>=7.5&&!saves[x.id]&&!preferences[x.id]?.like&&!recent10.includes(x.id)&&!x.s);
 panelInfo.textContent='IMDb 7.5+ · Movies outside the featured list that you haven’t saved, liked or recently been shown.'
 }else if(seed||mode==='For you'){
 if(seed&&!seed.tags?.length&&library.has(seed.id))seed=library.get(seed.id);if(seed&&!seed.tags?.length){
 try{const m=(await get(api+'/meta/'+seed.type+'/'+seed.id+'.json')).meta;seed.tags=m.genres;credits[seed.id]={cast:m.cast||[],director:m.director||[]}}catch{}
 if(token!==seq)return
 }
 rows=related(seed);
 panelInfo.textContent=seed?'Shared themes, cast, directors or genres · Watched and disliked titles hidden':Object.keys(preferences).length?'Match scores estimate taste from ratings, genres, themes and credits. Streaming access is checked separately.':'Like or dislike titles to personalize these suggestions.'
 }else{
 panelInfo.textContent='Loading current titles…';
 const feeds=await Promise.allSettled(['movie','series'].map(t=>get(api+'/catalog/'+t+'/top.json')));
 if(token!==seq)return;
 const now=Date.now();
 feeds.forEach((f,i)=>{if(f.status==='fulfilled')f.value.metas.forEach((m,index)=>{
 const date=Date.parse(m.released);
 if(!/^tt\d+$/.test(m.id)||date>now||!m.name)return;
 if(mode==='New releases'&&!(date>=now-90*86400000))return;
 rows.push({id:m.id,t:m.name,type:i?'series':'movie',year:m.year,g:(m.genres||[]).slice(0,2).join(' · '),tags:m.genres,date,index})
 })});
 rows=rows.filter(visible);rows.sort((a,b)=>mode==='Trending'?a.index-b.index:b.date-a.date);
 panelInfo.textContent=(mode==='Trending'?'Popular on Cinemeta across all services.':'Premiered in the last 90 days among popular titles. ')+(feeds.some(f=>f.status==='rejected')?' Some feeds unavailable.':'')
 }
 if(!rows.length)node('p','No matches loaded. Check Filters or try another title.',panelInfo);
 if(mode!=="Recent picks"&&onlyPlans&&mine.length&&rows.length)return planPage(rows,token);
 function page(){
 rows.splice(0,20).forEach(x=>card(x));
 if(rows.length){const b=action('Show more',()=>{b.remove();page()},grid)}
 }
 page()
}
function cheapest(prices,masks){
 let best=(1<<prices.length)-1,total=Infinity;
 for(let bits=1;bits<1<<prices.length;bits++){
 if(!masks.every(m=>m&bits))continue;
 const sum=prices.reduce((s,p,i)=>s+((1<<i)&bits?p:0),0);
 if(sum<total){best=bits;total=sum}
 }
 return best
}
function costs(token){
 const titles=Object.values(saves).filter(x=>!preferences[x.id]?.seen&&!preferences[x.id]?.no);
 if(!mine.length||!titles.length){node('p','Choose services in My services and save unwatched titles to either list to compare costs.',panelInfo);return}
 const plans=mine.slice(),values=JSON.parse(storage16.getItem('reelCosts')||'{}');
 node('p','Enter monthly prices for separately billed plans. Compare which combination covers your unwatched lists. Bundles and individual season restrictions aren’t included.',panelInfo);
 const inputs=plans.map(s=>{
 const label=node('label',s+' ($)',panelInfo);label.className='row';
 const input=node('input','',label);input.type='number';input.min=0;input.step='0.01';input.inputMode='decimal';input.placeholder='0.00';input.value=values[s]??'';return input
 });
 const start=action('Compare '+titles.length+(titles.length===1?' title':' titles'),async()=>{
 const prices=inputs.map(el=>Math.round(Number(el.value)*100));
 if(inputs.some(el=>!el.value||!el.checkValidity())){out.textContent='Enter each price, including 0 for a free plan.';return}
 plans.forEach((s,i)=>values[s]=inputs[i].value);storage16.setItem('reelCosts',JSON.stringify(values));
 start.disabled=true;inputs.forEach(el=>el.disabled=true);
 const masks=[],names=[],missing=[];let failures=0;
 for(let i=0;i<titles.length;i+=3){
 if(seq!==token)return;
 out.textContent='Checking '+(i+1)+' of '+titles.length+'…';
 await Promise.all(titles.slice(i,i+3).map(async x=>{
 try{
 const r=await lookup17(x);
 observe15(x,r.streams);const mask=r.streams.reduce((m,z)=>{const n=plans.indexOf(serviceName(z.name));return n>=0&&subscription17(z)?m|(1<<n):m},0);
 if(mask){masks.push(mask);names.push(x.t)}else missing.push(x.t)
 }catch{failures++;missing.push(x.t)}
 }))
 }
 if(seq!==token)return;
 inputs.forEach(el=>el.disabled=false);start.disabled=false;out.replaceChildren();
 if(masks.length){
 const bits=cheapest(prices,masks),keep=plans.filter((_,i)=>bits&(1<<i)),total=prices.reduce((s,p)=>s+p,0),cost=prices.reduce((s,p,i)=>s+(bits&(1<<i)?p:0),0);
 node('h3','$'+(cost/100).toFixed(2)+' / month',out);
 node('p',keep.join(' + ')+' covers '+masks.length+' of '+titles.length+(titles.length===1?' title':' titles')+'. Potential savings of $'+((total-cost)/100).toFixed(2)+' per month for confirmed titles only.',out)
 }
 if(masks.length)breakdown15(out,plans,prices,masks,cheapest(prices,masks),names);
 if(missing.length)node('p','Unconfirmed ('+failures+' failed checks) · '+missing.join(', '),out);
 node('p','Verify coverage and plan terms before changing services.',out)
 },panelInfo);start.className='primary';const out=node('div','',panelInfo);
 inputs.forEach(el=>el.oninput=()=>out.replaceChildren())
}






$('home12').onclick=()=>{genre='All';render();window.scrollTo(0,0)};
$('browse12').onclick=()=>$('menu12').showModal();
$('more12').onclick=()=>$('tools12').showModal();
for(const name of ['For you','Daily picks','Family picks','Streaming','TV calendar','Trending','New releases','Hidden gems','Recent picks','Taste','Coming soon','Leaving soon','Compare costs']){
 if(viewer.level&&['Coming soon','Leaving soon','Compare costs','Streaming','Trending','New releases'].includes(name))continue;
 action(name,()=>{$('menu12').close();discover(name)},$('links12'))
}
$('tools12').addEventListener('click',e=>{if(e.target.closest('.menuGrid button'))$('tools12').close()},true);

let lastDay13=new Date().toDateString();
document.addEventListener('visibilitychange',()=>{
 const day=new Date().toDateString();
 if(!document.hidden&&day!==lastDay13){
 lastDay13=day;
 if(currentView==='Daily picks')discover('Daily picks')
 }
});

$('viewer16').textContent=viewer.name;
$('viewer16').onclick=panel16;
if(viewer.level){$('services').hidden=true;$('q').placeholder='Search family titles';}
