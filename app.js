const $=id=>document.getElementById(id), norm=s=>s.toUpperCase().replace(/[^A-Z]/g,''), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let storage='mysteryHistory';let history=[],games=[];try{history=JSON.parse(localStorage.getItem(storage)||'[]')}catch{}
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const clueIndex = {kids: {}, adult: {}};
function indexClue(index, row) {
  const list = index[row[0][0]] ??= [];
  if (!list.some(existing => JSON.stringify(existing) === JSON.stringify(row))) list.push(row);
}
for (const row of adultBank.concat(kidsBank)) indexClue(clueIndex.adult, row);
const easyEdits = new Map();
const easyAlternatives = new Map();
const reviewedAlternatives = new Map();
const cleanReviewedAnswer = value => norm(value.normalize('NFD').replace(/\p{M}/gu, ''));
const reviewedClueKey = (answer, tier, clue) => JSON.stringify([answer, tier, clue]);
function acceptsAnswer(clue, input, difficulty) {
  const typed = norm(input);
  if (typed === clue.answer) return true;
  if (audience !== 'kids') return false;
  if (difficulty === 0) return easyAlternatives.get(clue.text)?.includes(typed) ?? false;
  const alias = reviewedAlternatives.get(reviewedClueKey(clue.answer, difficulty, clue.text));
  return alias !== undefined && alias === cleanReviewedAnswer(input);
}
if (typeof kidsEasyEdits !== 'undefined') {
  for (const [answer, clue, newAnswer, newClue, aliases, mediumKey] of kidsEasyEdits) {
    if (aliases) easyAlternatives.set(newClue, aliases);
    easyEdits.set(JSON.stringify([answer, clue, mediumKey]), [newAnswer, newClue]);
  }
}
const kidsSources = kidsBank.concat(
  typeof reviewedKidsBatch001 === 'undefined' ? [] : reviewedKidsBatch001,
  typeof reviewedKidsBatch002 === 'undefined' ? [] : reviewedKidsBatch002
);
for (const row of kidsSources) {
  const [answer, easy, medium, hard] = row;
  const edit = easy && (easyEdits.get(JSON.stringify([answer, easy, medium])) ??
    easyEdits.get(JSON.stringify([answer, easy, null])));
  if (!edit) {
    indexClue(clueIndex.kids, row);
    continue;
  }
  const [newAnswer, newClue] = edit;
  if (newAnswer === answer) {
    indexClue(clueIndex.kids, [answer, newClue, medium, hard]);
  } else {
    if (medium || hard) indexClue(clueIndex.kids, [answer, null, medium, hard]);
    indexClue(clueIndex.kids, [newAnswer, newClue, null, null]);
  }
}
if (typeof kidsMediumPromotions !== 'undefined') {
  for (const [answer, clue] of kidsMediumPromotions) {
    indexClue(clueIndex.kids, [answer, null, clue, null]);
  }
}
if (typeof kidsAgeFitEdits !== 'undefined') {
  const corrections = [];
  for (const [initial, rows] of Object.entries(clueIndex.kids)) {
    clueIndex.kids[initial] = rows.flatMap(([answer, easy, medium, hard]) => {
      const revised = [answer, easy, medium, hard];
      for (const tier of [1, 2]) {
        const clue = revised[tier + 1];
        if (!clue) continue;
        const key = reviewedClueKey(answer, tier, clue);
        if (!kidsAgeFitEdits.has(key)) continue;
        revised[tier + 1] = null;
        const edit = kidsAgeFitEdits.get(key);
        if (!edit) continue;
        const [to, text] = edit;
        if (to === tier) revised[tier + 1] = text;
        else corrections.push([answer, to, text]);
      }
      return revised.slice(1).some(Boolean) ? [revised] : [];
    });
  }
  const existing = new Set(Object.values(clueIndex.kids).flat().flatMap(([answer, , medium, hard]) =>
    [medium, hard].flatMap((clue, index) => clue ? [reviewedClueKey(answer, index + 1, clue)] : [])));
  for (const [answer, tier, clue] of corrections) {
    const key = reviewedClueKey(answer, tier, clue);
    if (existing.has(key)) continue;
    existing.add(key);
    const row = [answer, null, null, null];
    row[tier + 1] = clue;
    indexClue(clueIndex.kids, row);
  }
  for (const [answer, tier, clue, alias] of kidsAgeFitAliases) {
    reviewedAlternatives.set(reviewedClueKey(answer, tier, clue), cleanReviewedAnswer(alias));
  }
}
if(typeof triviaShortlist!=='undefined')for(const [answer,q] of triviaShortlist){const list=clueIndex.adult[answer[0]]??=[];list.push([answer,null,q,q])}
function swapClue(g, j) {
  const old = g.clues[j];
  const seen = new Set([...(g.swapSeen?.[j] || []), ...g.clues.map(c => c.text)]);
  const answers = new Set(g.clues.map(c => c.answer));
  const pool = (clueIndex[audience][old.answer[0]] || []).filter(row =>
    row[g.d + 1] && !seen.has(row[g.d + 1]) && !answers.has(row[0]) && row[0] !== norm(g.word)
  );
  if (!pool.length) return false;
  let choices = pool;
  if (audience === 'kids') {
    const previous = new Set(g.swapAnswers?.[j] || []);
    previous.add(old.answer);
    const fresh = pool.filter(row => !previous.has(row[0]));
    if (fresh.length) choices = fresh;
    (g.swapAnswers ??= {})[j] = [...previous];
  }
  const row = choices[Math.floor(Math.random() * choices.length)];
  (g.swapSeen ??= {})[j] = [...seen];
  g.clues[j] = {answer: row[0], text: row[g.d + 1]};
  return true;
}
const reportEndpoint='https://formspree.io/f/xjyryvlr',reportKey='mysteryReports';let sendingReports=false;
async function flushReports(){if(sendingReports||!navigator.onLine)return;sendingReports=true;try{let list=JSON.parse(localStorage.getItem(reportKey)||'[]');for(const report of list){if(report.sent)continue;try{const response=await fetch(reportEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(report)});if(!response.ok)break;let current=JSON.parse(localStorage.getItem(reportKey)||'[]');const item=current.find(x=>x.id===report.id);if(item){item.sent=true;localStorage.setItem(reportKey,JSON.stringify(current))}}catch{break}}}finally{sendingReports=false}}
async function logReport(c,g){const answer=prompt('What should the correct answer be? Ask an adult for help if needed.');if(answer===null||!answer.trim())return false;const report={id:crypto.randomUUID(),question:c.text,gameAnswer:c.answer,suggestedAnswer:answer.trim(),edition:audience,difficulty:g.d,version:'1.8.10',date:new Date().toISOString()};if(!confirm('Send this question and suggested correction to the game developer? No name or email is required.'))return false;try{const list=JSON.parse(localStorage.getItem(reportKey)||'[]');list.push(report);localStorage.setItem(reportKey,JSON.stringify(list));await flushReports();const sent=JSON.parse(localStorage.getItem(reportKey)||'[]').find(x=>x.id===report.id)?.sent;alert(sent?'Report submitted. Thank you!':'Report saved on this device. Delivery will retry when you reopen the game or reconnect.');return true}catch{alert('Unable to save report.');return false}}
window.addEventListener('online',flushReports);window.addEventListener('load',flushReports);
let rotation={};function rotationFor(mode,d,l){const key='mysteryClueCycle-'+mode+'-'+d+'-'+l;if(!rotation[key]){try{rotation[key]=JSON.parse(localStorage.getItem(key)||'[]')}catch{rotation[key]=[]}if(!Array.isArray(rotation[key]))rotation[key]=[]}return key}
function make(word,cat,d){let used=[];return {word,cat,d,clues:[...norm(word)].map(l=>{let choices=(clueIndex[audience][l]||[]).filter(a=>a[d+1]&&a[0]!==norm(word));if(!choices.length)choices=clueIndex[audience][l].filter(a=>a[d+1]);const key=rotationFor(audience,d,l);let pool=choices.filter(a=>!used.includes(a[0]));if(!pool.length)pool=choices;let fresh=pool.filter(a=>!rotation[key].includes(a[d+1]));if(!fresh.length){if(choices.every(a=>rotation[key].includes(a[d+1])))rotation[key]=[];fresh=pool.filter(a=>!rotation[key].includes(a[d+1]));if(!fresh.length)fresh=pool}let a=fresh[Math.floor(Math.random()*fresh.length)];used.push(a[0]);if(!rotation[key].includes(a[d+1]))rotation[key].push(a[d+1]);try{localStorage.setItem(key,JSON.stringify(rotation[key]))}catch{}return {answer:a[0],text:a[d+1]}})}}
function tiles(g,solved=[]){let n=0;return [...g.word].map(l=>/[A-Z]/.test(l)?'<span class="tile"><small>'+(++n)+'</small>'+(solved[n-1]?l:'')+'</span>':'<span class="space"></span>').join('')}
function render(selected){stopReading();const first=games.findIndex(g=>!g.progress?.solved?.every(Boolean));const current=Number.isInteger(selected)?selected:Math.max(0,first); $('setup').hidden=true;$('history').hidden=true;document.body.classList.add('playing');$('actions').hidden=false;$('play').innerHTML='';$('paper').innerHTML='';games.forEach((g,i)=>{let solved=g.clues.map((c,j)=>!!g.progress?.solved?.[j]), celebrated=solved.every(Boolean);let swaps=g.progress?.swaps||{},skips=g.progress?.skips||{};let started=Date.now(),elapsed=g.progress?.elapsed||0,hints=new Set(g.progress?.hints||[]);const persist=()=>{g.progress={elapsed:elapsed+Math.round((Date.now()-started)/1000),hints:[...hints],swaps,skips,solved:[...solved],answers:[...a.querySelectorAll('.clue input')].map(el=>el.value),guess:a.querySelector('.guessInput')?.value||''};try{localStorage.setItem(storage,JSON.stringify(history))}catch{}};const celebrate=()=>{if(celebrated)return;celebrated=true;celebration(a);showResults();};let a=document.createElement('article');a.innerHTML='<h2>Puzzle '+(i+1)+' of '+games.length+'</h2>'+(g.hint?'<p>Category: '+esc(g.cat)+'</p>':'')+'<div class="tiles">'+tiles(g,solved)+'</div><p class="progress">'+solved.filter(Boolean).length+' of '+g.clues.length+' letters found</p><p>Solve each clue. Use the first letter of its answer.</p>';g.clues.forEach((c,j)=>{let div=document.createElement('div');div.className='clue';div.innerHTML='<label>'+(j+1)+'. '+esc(c.text)+'</label><input aria-label="Answer '+(j+1)+'" autocomplete="off"><button>Hint</button><span role="status"></span>';let input=div.querySelector('input'),status=div.querySelector('span');input.value=g.progress?.answers?.[j]||'';div.classList.toggle('correct',solved[j]);if(solved[j])status.textContent=skips[j]?'Skipped':' ✓ Correct!';if(solved[j])input.readOnly=true;input.oninput=()=>{if(celebrated||skips[j])return;const was=solved[j];solved[j]=acceptsAnswer(c,input.value,g.d);div.classList.toggle('correct',solved[j]);if(solved[j]&&!was)tone(false);status.textContent=solved[j]?' ✓ Correct!':'';a.querySelector('.tiles').innerHTML=tiles(g,solved);a.querySelector('.win').textContent=solved.every(Boolean)?'🎉 You solved it!':'';a.querySelector('.progress').textContent=solved.filter(Boolean).length+' of '+solved.length+' letters found';if(solved.every(Boolean))celebrate();else if(solved[j]&&!was&&prefs.autoRead){const next=solved.findIndex((v,k)=>!v&&k>j);if(next>=0)readClue(g.clues[next].text,a.querySelectorAll('.readClue')[next],false);}persist()};div.querySelector('button').onclick=()=>{if(celebrated)return;hints.add(j);status.textContent='Starts with '+c.answer[0]+', '+c.answer.length+' letters';persist()};const swap=document.createElement('button');swap.type='button';swap.textContent=(swaps[j]||0)<2?'Swap ('+(2-(swaps[j]||0))+')':'Skip';swap.disabled=solved[j];swap.onclick=()=>{if(celebrated||solved[j])return;if((swaps[j]||0)<2&&swapClue(g,j)){swaps[j]=(swaps[j]||0)+1;input.value='';hints.delete(j);persist();const y=window.scrollY;render(i);window.scrollTo(0,y)}else{skips[j]=true;solved[j]=true;input.readOnly=true;status.textContent='Skipped';swap.disabled=true;a.querySelector('.tiles').innerHTML=tiles(g,solved);a.querySelector('.progress').textContent=solved.filter(Boolean).length+' of '+solved.length+' letters found';if(solved.every(Boolean))celebrate();persist()}};const report=document.createElement('button');report.type='button';report.textContent='Report';report.onclick=async()=>{if(!await logReport(c,g))return;if(!celebrated&&!solved[j]&&swapClue(g,j)){input.value='';hints.delete(j);persist();const y=window.scrollY;render(i);window.scrollTo(0,y)}};const read=document.createElement('button');read.type='button';read.className='readClue';read.textContent='🔊 Read';read.setAttribute('aria-label','Read clue '+(j+1)+' aloud');read.hidden=!speechAvailable();read.onclick=()=>readClue(c.text,read);div.querySelector('label').after(read);input.addEventListener('focus',()=>{if(prefs.autoRead&&!solved[j])readClue(c.text,read,false)});div.append(swap,report);a.append(div)});let guess=document.createElement('div');guess.innerHTML='<label>Guess the mystery word</label><input autocomplete="off"><p class="win" role="status"></p>';guess.querySelector('input').className='guessInput';guess.querySelector('input').value=g.progress?.guess||'';guess.querySelector('input').oninput=e=>{if(celebrated)return;if(norm(e.target.value)===norm(g.word)){solved.fill(true);celebrate();a.querySelector('.tiles').innerHTML=tiles(g,solved);guess.querySelector('.win').textContent='🎉 You solved it!';a.querySelector('.progress').textContent=solved.length+' of '+solved.length+' letters found'}persist()};a.append(guess);const again=document.createElement('button');again.className='again';again.hidden=!solved.every(Boolean);if(!again.hidden)guess.querySelector('.win').textContent='🎉 You solved it!';again.textContent=i<games.length-1?'Next Puzzle →':'Finish challenge';again.onclick=()=>{if(i<games.length-1)render(i+1);else $('new').click()};const result=document.createElement('div');result.className='resultCard';result.hidden=true;a.append(result);a.append(again);function showResults(){stopReading();again.hidden=false;result.hidden=false;const seconds=g.progress?.solved?.every(Boolean)?g.progress.elapsed||0:elapsed+Math.round((Date.now()-started)/1000);result.innerHTML='<small>CHALLENGE COMPLETE</small><h2>'+esc(g.word)+'</h2><div class="resultStats"><span><b>'+solved.length+'/'+solved.length+'</b>Letters</span><span><b>'+hints.size+'</b>Hints used</span><span><b>'+Object.values(swaps).reduce((a,b)=>a+b,0)+'</b>Swaps</span><span><b>'+Object.keys(skips).length+'</b>Skipped</span><span><b>'+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+'</b>Time</span></div>';a.querySelectorAll('input').forEach(x=>x.readOnly=true)}if(celebrated)showResults();if(i===current)$('play').append(a);
$('paper').insertAdjacentHTML('beforeend','<article class="sheet"><h2>Mystery Letter Challenge — Puzzle '+(i+1)+'</h2><p>Name: ____________________ Date: __________</p>'+(g.hint?'<p>Category: '+esc(g.cat)+'</p>':'')+'<div class="tiles">'+tiles(g)+'</div><p>Solve each clue. Put the first letter of its answer in the matching box.</p>'+g.clues.map((c,j)=>'<div class="clue">'+(j+1)+'. '+esc(c.text)+'<div class="line"></div></div>').join('')+'</article>');if(g.key||g.cutouts)$('paper').insertAdjacentHTML('beforeend','<article class="sheet"><h2>Puzzle '+(i+1)+' — Answer sheet</h2>'+(g.key?'<h3>'+esc(g.word)+'</h3>'+g.clues.map((c,j)=>'<p>'+(j+1)+'. '+c.answer+'</p>').join(''):'')+(g.cutouts?'<h3>Cut out and hide these letters</h3>'+shuffle([...norm(g.word)]).map(l=>'<span class="cut">'+l+'</span>').join(''):'')+'</article>')});window.scrollTo(0,0);if(prefs.autoRead){const g=games[current],j=g?.clues.findIndex((c,k)=>!g.progress?.solved?.[k]);if(j>=0)readClue(g.clues[j].text,$('play').querySelectorAll('.readClue')[j],false)}}
function saved(){ $('saved').innerHTML='';const resume=$('resumeGame');if(resume){const pending=history.find(batch=>batch.some(g=>!g.progress?.solved?.every(Boolean)));resume.hidden=!pending;resume.onclick=()=>{if(pending){games=pending;render()}}}history.forEach(batch=>{let b=document.createElement('button');b.className='historyCard';const done=batch.filter(g=>g.progress?.solved?.every(Boolean)).length;b.innerHTML='<strong>'+esc(batch[0].cat)+'</strong><small>'+done+' of '+batch.length+' puzzles complete</small><progress max="'+batch.length+'" value="'+done+'"></progress><span>'+(done===batch.length?'Review results':'Resume challenge')+' →</span>';b.onclick=()=>{games=batch;render()};$('saved').append(b)})}
function setAudience(value){audience=value;document.body.classList.toggle('adult',value==='adult');storage=value==='adult'?'mysteryHistory-adult-dev':'mysteryHistory';try{history=JSON.parse(localStorage.getItem(storage)||'[]');localStorage.setItem('mysteryAudience',value)}catch{history=[]}$('category').innerHTML='';Object.keys(value==='adult'?adultCategories:kidsCategories).forEach(c=>$('category').add(new Option(c,c)));$('error').textContent='';saved()}$('audience').onchange=()=>setAudience($('audience').value);try{$('audience').value=localStorage.getItem('mysteryAudience')==='adult'?'adult':'kids'}catch{}setAudience($('audience').value);$('mode').onchange=()=>{$('random').hidden=$('mode').value!=='random';$('custom').hidden=!$('random').hidden};$('generate').onclick=()=>{let cat=$('category').value,words;if($('mode').value==='custom'){cat='Mystery word';words=$('words').value.toUpperCase().split('\n').map(s=>s.trim()).filter(Boolean)}else{const all=[...new Set((audience==='adult'?adultCategories:kidsCategories)[cat].split(' ').filter(w=>norm(w).length<=14))];const key='mysteryCycle-'+audience+'-'+cat;let used;try{used=JSON.parse(localStorage.getItem(key)||'null')}catch{}if(!Array.isArray(used))used=history.flat().filter(g=>g.cat===cat).map(g=>g.word);const result=drawCycle(all,used,+$('count').value);words=result.words;try{localStorage.setItem(key,JSON.stringify(result.used))}catch{}}if(!words.length||words.some(w=>!/^[A-Z ]+$/.test(w)||norm(w).length>14||!norm(w).length)){$('error').textContent='Enter words or phrases using letters and spaces, up to 14 letters each.';return}let d=$('difficulty').selectedIndex;games=words.map(w=>({...make(w,cat,d),hint:$('hint').checked,key:$('key').checked,cutouts:$('cutouts').checked}));history.unshift(games);try{localStorage.setItem(storage,JSON.stringify(history))}catch{}saved();$('error').textContent='';$('words').value='';render()};$('new').onclick=()=>{$('setup').hidden=false;$('history').hidden=false;document.body.classList.remove('playing');$('actions').hidden=true;$('play').innerHTML='';$('paper').innerHTML='';saved()};$('print').onclick=()=>window.print();$('clear').onclick=()=>{if(confirm('Clear saved games? Word rotation will be preserved.')){history=[];localStorage.removeItem(storage);saved()}};saved();

/* Keep the active puzzle's letters inside the visual viewport on mobile keyboards. */
const floating=document.createElement('div');floating.id='keyboardLetters';floating.hidden=true;document.body.append(floating);
let activePuzzle=null;
function syncKeyboardLetters(){
 const vv=window.visualViewport, top=vv?.offsetTop||0;
 if(!document.body.classList.contains('playing')){floating.hidden=true;return}
 const articles=[...document.querySelectorAll('#play article')];
 const focused=document.activeElement?.closest('#play article');
 const keyboard=vv&&window.innerHeight-vv.height>100;
 activePuzzle=(keyboard&&focused)||articles.filter(a=>a.getBoundingClientRect().top<=top+140).pop()||articles[0];
 const source=activePuzzle?.querySelector('.tiles');
 if(!source||(!keyboard&&source.getBoundingClientRect().top>top+60)){floating.hidden=true;return}
 if(floating.innerHTML!==source.innerHTML)floating.innerHTML=source.innerHTML;
 floating.hidden=false;
 floating.style.top=top+'px';
 floating.style.left=(vv?.offsetLeft||0)+'px';
 floating.style.width=(vv?.width||document.documentElement.clientWidth)+'px';
}
document.addEventListener('focusin',syncKeyboardLetters);
document.addEventListener('focusout',()=>requestAnimationFrame(syncKeyboardLetters));
document.addEventListener('input',syncKeyboardLetters);
window.visualViewport?.addEventListener('resize',syncKeyboardLetters);
window.visualViewport?.addEventListener('scroll',syncKeyboardLetters);
window.addEventListener('resize',syncKeyboardLetters);
window.addEventListener('scroll',syncKeyboardLetters,{passive:true});
new MutationObserver(syncKeyboardLetters).observe($('play'),{subtree:true,childList:true});
new MutationObserver(syncKeyboardLetters).observe(document.body,{attributes:true,attributeFilter:['class']});
const prefKey='mysteryPrefs';let prefs={theme:'auto',sound:false,motion:true,autoRead:false,readSpeed:1};try{Object.assign(prefs,JSON.parse(localStorage.getItem(prefKey)||'{}'))}catch{}
const media=matchMedia('(prefers-color-scheme: dark)');
function applyPrefs(){document.body.classList.toggle('dark',prefs.theme==='dark'||prefs.theme==='auto'&&media.matches);document.body.classList.toggle('no-motion',!prefs.motion);$('theme').value=prefs.theme;$('sound').checked=prefs.sound;$('motion').checked=prefs.motion;$('autoRead').checked=!!prefs.autoRead;$('readSpeed').value=String(prefs.readSpeed);$('autoRead').disabled=$('readSpeed').disabled=!speechAvailable();$('speechNotice').hidden=speechAvailable();try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch{}}
$('theme').onchange=()=>{prefs.theme=$('theme').value;applyPrefs()};$('sound').onchange=()=>{prefs.sound=$('sound').checked;applyPrefs();if(prefs.sound)tone(false)};$('motion').onchange=()=>{prefs.motion=$('motion').checked;applyPrefs()};$('autoRead').onchange=()=>{prefs.autoRead=$('autoRead').checked;if(!prefs.autoRead)stopReading();applyPrefs()};$('readSpeed').onchange=()=>{prefs.readSpeed=Number($('readSpeed').value);stopReading();applyPrefs()};media.addEventListener('change',applyPrefs);applyPrefs();
let audio;
function tone(win){if(!prefs.sound)return;try{audio ||= new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});(win?[523,659,784]:[659]).forEach((hz,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.12;o.frequency.value=hz;g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.17)})}catch{}}
function celebration(article){tone(true);article.classList.add('completed');article.querySelector('.again').hidden=false;if(!prefs.motion||matchMedia('(prefers-reduced-motion: reduce)').matches||audience==='adult')return;const layer=document.createElement('div');layer.className='confetti';layer.setAttribute('aria-hidden','true');for(let i=0;i<32;i++){let p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.background=['#6845b5','#ffca55','#52b9a0','#ef86b5'][i%4];p.style.animationDelay=Math.random()*.4+'s';p.style.setProperty('--drift',(Math.random()*160-80)+'px');layer.append(p)}document.body.append(layer);setTimeout(()=>layer.remove(),2200)}

function drawCycle(all,previous,count){let used=new Set(previous.filter(w=>all.includes(w))),words=[];while(words.length<count&&all.length){let pool=all.filter(w=>!used.has(w));if(!pool.length){used.clear();pool=all.slice()}let fresh=pool.filter(w=>!words.includes(w));let w=shuffle(fresh.length?fresh:pool)[0];words.push(w);used.add(w)}return {words,used:[...used]}}

function speechAvailable(){return 'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window}
let activeSpeech=null,activeReadButton=null;
function stopReading(){if(activeReadButton){activeReadButton.textContent='🔊 Read';activeReadButton.setAttribute('aria-pressed','false')}activeReadButton=null;activeSpeech=null;if(speechAvailable())window.speechSynthesis.cancel()}
function readClue(text,button,toggle=true){if(!speechAvailable())return;if(activeReadButton===button&&activeSpeech){if(toggle)stopReading();return}stopReading();try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=Number(prefs.readSpeed)||1;const voices=window.speechSynthesis.getVoices();const local=voices.find(v=>v.localService&&v.lang==='en-US')||voices.find(v=>v.localService&&v.lang.startsWith('en'));if(local)u.voice=local;activeSpeech=u;activeReadButton=button;if(button){button.textContent='■ Stop';button.setAttribute('aria-pressed','true')}u.onend=u.onerror=()=>{if(activeSpeech===u){if(button){button.textContent='🔊 Read';button.setAttribute('aria-pressed','false')}activeSpeech=null;activeReadButton=null}};window.speechSynthesis.speak(u)}catch{stopReading()}}
$('new').addEventListener('click',stopReading);window.addEventListener('pagehide',stopReading);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReading()});window.addEventListener('beforeprint',stopReading);
