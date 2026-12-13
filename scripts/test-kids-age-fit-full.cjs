const assert=require('node:assert/strict');
const fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'), prefix='/mystery-letter-challenge/';
const mime={'.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const changed=new Set(['index.html','app.js','sw.js','kids-age-fit.js']);
const baseline='7050133428f1385a58d8dccbf7908566f2222936';
const old=new Map([...changed].filter(f=>f!=='kids-age-fit.js').map(f=>[f,execFileSync('git',['show',baseline+':'+f],{cwd:root})]));
let candidate=false;
const server=http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  if(!pathname.startsWith(prefix))return res.writeHead(404).end();
  const file=pathname.slice(prefix.length)||'index.html';
  const full=path.resolve(root,file);
  if(!full.startsWith(root+'/')||!fs.existsSync(full)||!fs.statSync(full).isFile())return res.writeHead(404).end();
  res.setHeader('Content-Type',mime[path.extname(full)]||'application/octet-stream');
  res.setHeader('Cache-Control','no-store');
  res.end(!candidate&&old.has(file)?old.get(file):fs.readFileSync(full));
});
const scan=()=> {
 const rows=(index,t)=>Object.values(index).flat().filter(r=>r[t+1]).map(r=>[r[0],r[t+1]]);
 return {easy:rows(clueIndex.kids,0),adult:JSON.stringify(clueIndex.adult),medium:rows(clueIndex.kids,1),hard:rows(clueIndex.kids,2)};
};
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+prefix;
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url);
  assert.equal(await p.locator('.revision').textContent(),'v1.8.9');
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const before=await p.evaluate(scan);
  await p.evaluate(()=>{
   const old=clueIndex.kids.A.find(row=>row[0]==='ABDICATE'&&row[2]);
   localStorage.setItem('mysteryHistory',JSON.stringify([[{
     word:'A',cat:'Saved test',d:1,clues:[{answer:old[0],text:old[2]}],
     progress:{solved:[false],answers:['ABDI'],elapsed:11}
   }]]));
  });
  candidate=true;
  await p.evaluate(async()=>{await (await navigator.serviceWorker.ready).update()});
  await p.waitForFunction(async()=> (await caches.keys()).includes('mystery-prod-v1810'));
  await p.reload();
  await p.waitForFunction(()=>typeof kidsAgeFitEdits!=='undefined');
  assert.equal(await p.locator('.revision').textContent(),'v1.8.10');
  const after=await p.evaluate(scan);
  assert.deepEqual(after.easy,before.easy);
  assert.equal(after.adult,before.adult);
  for(const bank of [after.easy,after.medium,after.hard]){
    for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){
      assert(new Set(bank.filter(x=>x[0].startsWith(letter)).map(x=>x[0])).size>=3,letter);
    }
    const normalized=bank.map(x=>x[1].toLowerCase().replace(/[^a-z0-9]+/g,' ').trim());
    assert.equal(new Set(normalized).size,normalized.length);
  }
  assert.deepEqual([after.easy.length,after.medium.length,after.hard.length],[1137,931,631]);
  assert(!after.medium.some(x=>x[0]==='ABDICATE'));assert(after.hard.some(x=>x[0]==='ABDICATE'));
  assert.equal(after.hard.filter(x=>x[0]==='XENON').length,2);
  const aliases=await p.evaluate(()=>{
   audience='kids';
   const c=(a,t)=>Object.values(clueIndex.kids).flat().find(row=>row[0]===a&&row[t+1])[t+1];
   return [acceptsAnswer({answer:'ARTIFACT',text:c('ARTIFACT',1)},'artefact',1),acceptsAnswer({answer:'ETUDE',text:c('ETUDE',2)},'étude',2),acceptsAnswer({answer:'ARTIFACT',text:c('ARTIFACT',1)},'aircraft',1)];
  });
  assert.deepEqual(aliases,[true,true,false]);
  await p.locator('#resumeGame').click();
  await p.getByRole('textbox',{name:'Answer 1',exact:true}).waitFor();
  assert.equal(await p.getByRole('textbox',{name:'Answer 1',exact:true}).inputValue(),'ABDI');
  await p.getByRole('textbox',{name:'Answer 1',exact:true}).fill('ABDICATE');
  await p.getByText('✓ Correct!',{exact:false}).waitFor();
  const cached=await p.evaluate(async()=> (await (await caches.open('mystery-prod-v1810')).keys()).some(x=>new URL(x.url).pathname.endsWith('/kids-age-fit.js')));
  assert(cached);
  await p.waitForFunction(async()=> !(await caches.keys()).includes('mystery-prod-v189'));
  await ctx.setOffline(true);
  await p.reload();
  assert.equal(await p.locator('.revision').textContent(),'v1.8.10');
  assert.equal((await p.evaluate(scan)).hard.length,631);
  assert.deepEqual(errors,[]);
  console.log('Browser passed: exact Easy/Adult preservation, coverage, collision checks, representative moves/aliases, v1.8.9 saved-game upgrade and offline reopening.');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1});
