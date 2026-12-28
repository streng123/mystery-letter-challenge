const taste=$('taste');
function scene10(){
 const choices=data.filter(x=>!preferences[x.id]?.no&&allowed9(library.get(x.id)));
 if(!choices.length)return;
 const x=choices[Math.floor(Math.random()*choices.length)];
 const pic=new Image();pic.onload=()=>$('hero').style.setProperty('--scene','url("'+pic.src+'")');
 pic.src='https://images.metahub.space/background/medium/'+x.id+'/img'
}
scene10();
function training(type="both"){
 const pool=[...library.values()].filter(x=>(type==="both"||x.type===type)&&allowed9(x)&&!preferences[x.id]?.like&&!preferences[x.id]?.no);
 const sorted=pool.map(x=>[x,(scores10[x.id]||5)+Math.random()*4+(x.s?2:0)+(preferences[x.id]?.seen?3:0)-(recent10.includes(x.id)?10:0)]).sort((a,b)=>b[1]-a[1]);
 const deck=[],used=new Set();
 for(const [x] of sorted){
 if(!used.has(x.tags[0])&&deck.length<7){deck.push(x);used.add(x.tags[0])}
 }
 for(const [x] of sorted){if(deck.length>=10)break;if(!deck.includes(x))deck.push(x)}
 const stack=[];
 function persist(){
 profile9=null;localStorage.setItem('reelFeedback',JSON.stringify(preferences))
 }
 function draw(){
 taste.replaceChildren();taste.scrollTop=0;
 const row=node('div','',taste);row.className='row';node('small','TASTE TRAINING · '+stack.length+' / '+deck.length,row);
 action('Done',()=>taste.close(),row);
 const x=deck[stack.length];
 if(x){
 remember10(x);poster(x,taste);node('h2',x.t,taste);
 node('p',[x.year,x.g,x.type==='series'?'Series':'Movie'].filter(Boolean).join(' · '),taste);
 const controls=node('div','',taste);controls.className='row';
 for(const [label,v] of [['Dislike',-1],['Skip',0],['Like',1]])action(label,()=>{
 const prev=preferences[x.id];stack.push({prev,id:x.id,skip:!v});if(!v)logSkip(x,false);
 if(v){preferences[x.id]={...prev,t:x.t,type:x.type,tags:x.tags,like:v>0,no:v<0};persist()}
 draw()
 },controls).className=v===1?'primary':'';
 node('p','Ratings save immediately. Repeated skips gently reduce similar picks for 14 days.',taste)
 }else{
 node('h2',deck.length?'Round complete':'No unrated titles match',taste);
 action('See For you',()=>{taste.close();discover('For you')},taste).className='primary';
 if(pool.length>deck.length)action('Another round',()=>training(type),taste)
 }
 if(stack.length)action('Undo last',()=>{const {prev,id,skip}=stack.pop();if(skip)logSkip({id},true);if(prev)preferences[id]=prev;else delete preferences[id];persist();draw()},taste)
 }
 draw()
}
$('train').onclick=()=>{taste.showModal();taste.replaceChildren();node('h2','Train my taste',taste);node('p','Movies and TV learn separately. Choose a ten-title round.',taste);
 const box=node('div','',taste);box.className='menuGrid';
 for(const [type,label] of [['movie','Movies'],['series','TV series'],['both','Mix both']])action(label,()=>training(type),box);
 action('Done',()=>taste.close(),box)};
taste.onclose=()=>{if(!$('hero').hidden)render()};

