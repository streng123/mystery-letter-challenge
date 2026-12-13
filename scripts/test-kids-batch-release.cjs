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
    assert.match(await page.locator('.revision').textContent(),/^v\d+\.\d+\.\d+$/);
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const result=await page.evaluate(()=>{
      const pairs=(rows,tier)=>rows.map(correctedClueRow).filter(row=>row[tier]).map(row=>JSON.stringify([row[0],row[tier]])).sort();
      const source=kidsBank.concat(reviewedKidsBatch001,reviewedKidsBatch002);
      const effective=Object.values(clueIndex.kids).flat();
      const expected=pairs(source,1);
      const originals=new Set(), replacements=new Set();
      for(const [answer,clue,newAnswer,newClue,,mediumKey] of kidsEasyEdits){
        const original=JSON.stringify([answer,correctedClueRow([answer,clue])[1]]), replacement=JSON.stringify([newAnswer,correctedClueRow([newAnswer,newClue])[1]]);
        if(source.filter(r=>r[0]===answer && r[1]===clue && (!mediumKey || r[2]===mediumKey)).length!==1)throw Error('Expected exactly one source: '+original);
        const index=expected.indexOf(original);
        expected[index]=replacement;
        originals.add(JSON.stringify([answer,clue,mediumKey]));
        replacements.add(replacement);
      }
      const easy=pairs(effective,1);
      if(JSON.stringify(expected.sort())!==JSON.stringify(easy))throw Error('Unexpected effective Easy rows');
      if(new Set(easy).size!==easy.length)throw Error('Duplicate Easy pair');
      for(const pair of replacements)if(easy.filter(p=>p===pair).length!==1)throw Error('Replacement multiplicity: '+pair);
      if(kidsMediumPromotions.length!==26)throw Error('Missing promotions');
      const promoted=kidsMediumPromotions.map(([a,q])=>[a,null,q,null]);
      for(const [,,answer,text,aliases=[]] of kidsEasyEdits){
        for(const alias of aliases){
          if(alias[0]!==answer[0] || !acceptsAnswer({answer,text},alias,0))throw Error('Invalid alternative '+alias);
        }
      }
      for(const tier of [2,3]){
        if(JSON.stringify(pairs(source.concat(promoted),tier))!==JSON.stringify(pairs(effective,tier)))throw Error('Changed upper tier');
      }
      const xAnswers=[...new Set(clueIndex.kids.X.filter(r=>r[1]).map(r=>r[0]))].sort();
      for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){
        if(new Set(clueIndex.kids[letter].filter(r=>r[1]).map(r=>r[0])).size<6)throw Error('Thin Easy coverage: '+letter);
        for(let d=0;d<3;d++){
          const game=make(letter+(letter==='A'?'B':'A'),'Test',d);
          const seen=new Set([game.clues[0].answer]);
          for(let swap=0;swap<2;swap++){
            if(!swapClue(game,0)||seen.has(game.clues[0].answer))throw Error('Swap failure: '+letter);
            seen.add(game.clues[0].answer);
          }
        }
      }
      return {counts:[1,2,3].map(t=>pairs(effective,t).length), originals:originals.size,
        replacements:replacements.size, renamed:kidsEasyEdits.filter(r=>r[0]!==r[2]).length,xAnswers};
    });
    assert.deepEqual(result,{counts:[1137,1163,737],originals:461,replacements:461,renamed:63,
      xAnswers:['X','XL','XMAS','XOXO','XRAY','XYLOPHONE']});
    const newClues=new Map(await page.evaluate(()=>kidsEasyEdits.map(([,,answer,question])=>[question,answer])));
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
      if(!solved){await page.click('#new');await page.click('#startPremium');}
    }
    assert.ok(solved,'Generate should serve an edited Easy clue from the full Kids pool');
    await context.setOffline(true);
    await page.reload();
    assert.equal(await page.evaluate(()=>kidsEasyEdits.length),461);
    await page.locator('#resumeGame').click();
    const saved=page.locator('#play .clue').nth(solved.i);
    assert.equal((await saved.locator('input').inputValue()).toUpperCase(),solved.answer);
    assert.match(await saved.locator('[role="status"]').textContent(),/Correct/);
    for(const [asset,variable] of [['kids-easy-edits','kidsEasyEdits'],['kids-clues-002','reviewedKidsBatch002']]){
      const fallback=await browser.newContext({serviceWorkers:'block'});
      const fallbackPage=await fallback.newPage();
      await fallbackPage.route('**/'+asset+'.js*',route=>route.abort());
      await fallbackPage.goto(page.url());
      assert.equal(await fallbackPage.evaluate('typeof '+variable),'undefined');
      await fallbackPage.click('#startPremium');
      await fallbackPage.click('#generate');
      assert.ok(await fallbackPage.locator('#play .clue').count()>0);
      await fallback.close();
    }
    assert.deepEqual(errors,[]);
    console.log('Passed: exact effective Easy overlay, 26 Medium promotions and unchanged Hard, puzzle generation and two swaps across A–Z, mobile UI, new clue accepted, offline saved-game resume, missing-overlay fallback.');
  }finally{
    await browser?.close();
    await new Promise(resolve=>server.close(resolve));
  }
})().catch(err=>{console.error(err);process.exitCode=1});
