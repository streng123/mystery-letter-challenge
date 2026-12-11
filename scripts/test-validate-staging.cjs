const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const repo=path.resolve(__dirname,'..');
const file='original-batch-001.json';
const complete=JSON.parse(fs.readFileSync(path.join(repo,'question-staging',file),'utf8'));
function run(batches){
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'validate-mlc-'));
  try{
    fs.mkdirSync(path.join(tmp,'scripts'));
    fs.mkdirSync(path.join(tmp,'question-staging'));
    fs.copyFileSync(path.join(repo,'scripts','validate-staging.cjs'),path.join(tmp,'scripts','validate-staging.cjs'));
    for(const [name,batch] of Object.entries(batches)){
      fs.writeFileSync(path.join(tmp,'question-staging',name),JSON.stringify(batch));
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
