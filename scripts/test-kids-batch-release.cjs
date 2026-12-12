const assert=require('node:assert/strict');
const fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'), prefix='/mystery-letter-challenge/';
const types={'.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(!url.pathname.startsWith(prefix))return res.writeHead(404).end();
  const file=path.resolve(root,url.pathname.slice(prefix.length)||'index.html');
  if(!file.startsWith(root+'/')||!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
  res.end(fs.readFileSync(file));
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const page=await context.newPage(), errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.goto('http://127.0.0.1:'+server.address().port+prefix);
    assert.equal(await page.locator('.revision').textContent(),'v1.8.6');
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    for (const batch of [1,2]) {
    const check=await page.evaluate(batch=>{
      const release=batch===1?reviewedKidsBatch001:reviewedKidsBatch002;
      const exact=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
      const original=new Set(kidsBank.flatMap(r=>r.slice(1)).filter(Boolean));
      const added=new Set(release.flatMap(r=>r.slice(1)).filter(Boolean));
      const tiers=[0,0,0];
      let inKids=0,inAdult=0;
      for(const row of release){
        const l=row[0][0], d=row.slice(1).findIndex(Boolean);
        if(d<0||row.slice(1).filter(Boolean).length!==1||original.has(row[d+1]))throw Error('Invalid release row');
        if(clueIndex.kids[l].some(r=>exact(r,row)))inKids++;
        if(clueIndex.adult[l].some(r=>exact(r,row)))inAdult++;
        tiers[d]++;
      }
      const all={...clueIndex.kids};
      for(const l of Object.keys(all))clueIndex.kids[l]=all[l].filter(r=>r.slice(1).some(q=>added.has(q)));
      for(let d=0;d<3;d++)for(const l of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){
        const g=make(l+(l==='A'?'B':'A'),'Test',d), answers=new Set([g.clues[0].answer]);
        if(!added.has(g.clues[0].text))throw Error('Expected a release clue');
        for(let n=0;n<2;n++){
          if(!swapClue(g,0)||answers.has(g.clues[0].answer)||!added.has(g.clues[0].text))throw Error('Missing two distinct swaps');
          answers.add(g.clues[0].answer);
        }
      }
      Object.assign(clueIndex.kids,all);
      return {inKids,inAdult,tiers,unique:added.size};
    },batch);
    assert.deepEqual(check,{inKids:1000,inAdult:0,tiers:[400,400,200],unique:1000});
    }
    const snapshot=require('../question-staging/original-batch-002.json').rows;
    const newClues=new Map(snapshot.map(([answer,,question])=>[question,answer]));
    await page.getByRole('button',{name:'New challenge'}).click();
    let solved;
    for(let attempt=0;attempt<12 && !solved;attempt++){
      await page.selectOption('#mode','custom');
      await page.fill('#words','XYZABCDEFGHIJK');
      await page.click('#generate');
      const labels=await page.locator('#play .clue label').allTextContents();
      for(const [i,label] of labels.entries()){
        const answer=newClues.get(label.replace(/^\d+\. /,''));
        if(!answer)continue;
        const clue=page.locator('#play .clue').nth(i);
        await clue.locator('input').fill(answer.toLowerCase());
        assert.match(await clue.locator('[role="status"]').textContent(),/Correct/);
        solved={i,answer};break;
      }
      if(!solved)await page.click('#new');
    }
    assert.ok(solved,'Generate should serve a batch-two clue from the full Kids pool');
    await context.setOffline(true);
    await page.reload();
    assert.equal(await page.evaluate(()=>reviewedKidsBatch002.length),1000);
    await page.locator('#resumeGame').click();
    const saved=page.locator('#play .clue').nth(solved.i);
    assert.equal((await saved.locator('input').inputValue()).toUpperCase(),solved.answer);
    assert.match(await saved.locator('[role="status"]').textContent(),/Correct/);
    const fallback=await browser.newContext({serviceWorkers:'block'});
    const fallbackPage=await fallback.newPage();
    await fallbackPage.route('**/kids-clues-002.js*',route=>route.abort());
    await fallbackPage.goto(page.url());
    assert.equal(await fallbackPage.evaluate(()=>typeof reviewedKidsBatch002),'undefined');
    await fallbackPage.click('#startPremium');
    await fallbackPage.click('#generate');
    assert.ok(await fallbackPage.locator('#play .clue').count()>0);
    await fallback.close();
    assert.deepEqual(errors,[]);
    console.log('Passed: 2,000 Kids clues in correct tiers, adult isolation, puzzle generation and two swaps across A–Z, mobile UI, new clue accepted, offline saved-game resume, missing-batch fallback.');
  }finally{
    await browser?.close();
    await new Promise(resolve=>server.close(resolve));
  }
})().catch(err=>{console.error(err);process.exitCode=1});
