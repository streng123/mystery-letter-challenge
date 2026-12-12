const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync,execFileSync}=require('node:child_process');
const repo=path.resolve(__dirname,'..');
const file='original-batch-001.json';
const complete=JSON.parse(fs.readFileSync(path.join(repo,'question-staging',file),'utf8'));
function run(batches, playableX){
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'validate-mlc-'));
  try{
    fs.mkdirSync(path.join(tmp,'scripts'));
    fs.mkdirSync(path.join(tmp,'question-staging'));
    fs.copyFileSync(path.join(repo,'scripts','validate-staging.cjs'),path.join(tmp,'scripts','validate-staging.cjs'));
    for(const [name,batch] of Object.entries(batches)){
      fs.writeFileSync(path.join(tmp,'question-staging',name),JSON.stringify(batch));
    }
    if (playableX) {
      const git=(...args)=>execFileSync('git',['-C',tmp,...args],{encoding:'utf8',stdio:'pipe'}).trim();
      git('init','-q');
      fs.writeFileSync(path.join(tmp,'app.js'),`const clueIndex={kids:{X:${JSON.stringify(playableX)}}};
function swapClue() {}`);
      git('add','app.js');
      git('-c','user.name=Test','-c','user.email=test@example.org','-c','commit.gpgsign=false','commit','-qm','Playable fixture');
      git('update-ref','refs/remotes/origin/main',git('rev-parse','HEAD'));
    }
    return spawnSync(process.execPath,[path.join(tmp,'scripts','validate-staging.cjs')],{encoding:'utf8'});
  }finally{fs.rmSync(tmp,{recursive:true,force:true})}
}
test('allows a complete batch and a separate incomplete batch',()=>{
  const pending=JSON.parse(fs.readFileSync(path.join(repo,'question-staging','original-batch-002.json'),'utf8'));
  const result=run({[file]:complete,'original-batch-002.json':pending});
  assert.equal(result.status,0,result.stdout+result.stderr);
});
test('rejects overflow even if the batch is marked pending',()=>{
  const b=structuredClone(complete);
  b.status='review_pending';
  b.rows.push(['NEVERUSED',0,'A synthetic extra entry for the validator test.']);
  const result=run({[file]:b});
  assert.equal(result.status,1);
  assert.match(result.stdout,/exactly 1,000/);
});
test('rejects a completed but undersized batch',()=>{
  const b=structuredClone(complete);b.rows.pop();
  const result=run({[file]:b});
  assert.equal(result.status,1);
  assert.match(result.stdout,/exactly 1,000/);
});
test('rejects a completed batch with fewer than three answers for a letter',()=>{
  const b=structuredClone(complete);
  const row=b.rows.find(r=>r[1]===0&&r[0]==='QUICK');row[0]='NEVERUSED';
  const result=run({[file]:b});
  assert.equal(result.status,1);
  assert.match(result.stdout,/at least three distinct answers/);
});
test('flags a repeated answer and a wrong explicit length hint',()=>{
  const b=structuredClone(complete);
  b.rows[1][0]=b.rows[0][0];
  b.rows[1][2]='Which two-letter word is this made-up example?';
  const result=run({[file]:b});
  assert.equal(result.status,1);
  assert.match(result.stdout,/repeats answer/);
  assert.match(result.stdout,/wrong letter count/);
});

function wholeGameCandidate(){
  const batch=structuredClone(complete);
  batch.coverageScope='whole_game';
  batch.rows.find(row=>row[1]===0&&row[0]==='X')[0]='NEWANSWER';
  assert.equal(batch.rows.filter(row=>row[1]===0&&row[0].startsWith('X')).length,2);
  return batch;
}
test('accepts a covered whole-game batch even when that batch alone is short a letter',()=>{
  const result=run({[file]:wholeGameCandidate()},[['X', 'Synthetic playable Easy clue']]);
  assert.equal(result.status,0,result.stdout+result.stderr);
  const report=JSON.parse(result.stdout.split('\n')[0]);
  assert.equal(report.belowMinimum[0],'X');
  assert.deepEqual(report.wholeGame.belowMinimum,['','','']);
});
test('does not count repeated playable answers as added coverage',()=>{
  const batch=wholeGameCandidate();
  const answer=batch.rows.find(row=>row[1]===0&&row[0].startsWith('X'))[0];
  const result=run({[file]:batch},[[answer,'First playable clue'],[answer,'Second playable clue']]);
  assert.equal(result.status,1);
  assert.match(result.stdout,/combined playable bank needs at least three distinct answers/);
});
test('fails closed when the playable reference is absent',()=>{
  const result=run({[file]:wholeGameCandidate()});
  assert.equal(result.status,1);
  assert.match(result.stdout,/cannot verify whole-game coverage against origin\/main/);
});
