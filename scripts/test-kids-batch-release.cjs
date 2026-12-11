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
    browser=await chromium.launch();
    const context=await browser.newContext({viewport:{width:390,height:844}});
    const page=await context.newPage(), errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.goto('http://127.0.0.1:'+server.address().port+prefix);
    assert.equal(await page.locator('.revision').textContent(),'v1.8.5');
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const check=await page.evaluate(()=>{
      const exact=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
      const original=new Set(kidsBank.flatMap(r=>r.slice(1)).filter(Boolean));
      const added=new Set(reviewedKidsBatch001.flatMap(r=>r.slice(1)).filter(Boolean));
      const tiers=[0,0,0];
      let inKids=0,inAdult=0;
      for(const row of reviewedKidsBatch001){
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
    });
    assert.deepEqual(check,{inKids:1000,inAdult:0,tiers:[400,400,200],unique:1000});
    await page.evaluate(()=>{
      document.querySelector('[data-tab="setup"]').click();
      const mode=document.querySelector('#mode');
      mode.value='custom';mode.dispatchEvent(new Event('change'));
      document.querySelector('#words').value='XYZ';
      document.querySelector('#generate').click();
    });
    await page.getByRole('button',{name:'Hint',exact:true}).first().click();
    assert.match(await page.locator('.clue [role="status"]').first().textContent(),/Starts with X/);
    await context.setOffline(true);
    await page.reload();
    assert.equal(await page.evaluate(()=>reviewedKidsBatch001.length),1000);
    await page.locator('#resumeGame').click();
    assert.equal(await page.locator('#play .clue').count(),3);
    assert.deepEqual(errors,[]);
    console.log('Passed: 1,000 Kids clues in correct tiers, adult isolation, puzzle generation and two swaps across A–Z, mobile UI, offline reopening, saved-game resume.');
  }finally{
    await browser?.close();
    await new Promise(resolve=>server.close(resolve));
  }
})().catch(err=>{console.error(err);process.exitCode=1});
