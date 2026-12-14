const assert = require('node:assert/strict');
const vm = require('node:vm');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {live:revision} = require('./scope.json');
const {rows, counts, mediumReview, excluded, sameAsLive} = require('./staged-easy-candidate.json');
const cwd = path.join(__dirname,'..');
execFileSync(process.execPath,[path.join(__dirname,'build-staged-easy.cjs'),'--verify'],{cwd});
const get = file => execFileSync('git',['show',revision+':'+file],{encoding:'utf8',cwd});
const scripts = ['questions.js','trivia-shortlist.js','kids-clues-001.js','kids-clues-002.js','kids-easy-edits.js'];
const app = get('app.js');
const cutoff = app.indexOf('function tiles(');
assert(cutoff > 0);
function runtime(extra) {
  const stored = new Map();
  const context = vm.createContext({localStorage:{getItem:k=>stored.get(k)??null,setItem:(k,v)=>stored.set(k,v)}, window:{addEventListener(){}}});
  for(const file of scripts) vm.runInContext(get(file),context,{filename:file});
  vm.runInContext(app.slice(0,cutoff),context);
  vm.runInContext('audience = "kids";', context);
  if(extra) for(const [answer,,text] of rows) {
    context.extra=[answer,text,null,null];
    vm.runInContext('indexClue(clueIndex.kids,extra)',context);
  }
  const run=code=>vm.runInContext(code,context);
  const dump=code=>JSON.parse(run('JSON.stringify('+code+')'));
  return {run,dump,context};
}
const base=runtime(false), full=runtime(true);
const tiers = x => [0,1,2].map(t=>x.dump('Object.values(clueIndex.kids).flat().filter(r=>r['+(t+1)+']).map(r=>[r[0],r['+(t+1)+']])'));
const b=tiers(base), c=tiers(full);
assert.deepEqual(c.slice(1),b.slice(1));
assert.deepEqual(full.dump('clueIndex.adult'),base.dump('clueIndex.adult'));
assert.equal(c[0].length,b[0].length+rows.length);
assert.equal(rows.length+excluded.length+sameAsLive.length+mediumReview.length,counts.original);
const newClues=new Set(c[0].map(r=>r[1]));
for (const [, ,text] of rows) assert(newClues.has(text));
for (const [, , ,text] of mediumReview) assert(!newClues.has(text) || b[0].some(r=>r[1]===text));
for (const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
  full.context.letter=ch;
  assert(full.run('make(letter,"Test",0).clues.some(x=>x.answer[0]===letter)'));
}
const [answer,,text]=rows[0];
full.context.newClue={answer,text};
full.context.answer=answer.toLowerCase();
assert(full.run('acceptsAnswer(newClue,answer,0)'));
full.context.oldClue={answer:b[0][0][0],text:b[0][0][1]};
assert(full.run('acceptsAnswer(oldClue,oldClue.answer,0)'));
console.log(JSON.stringify({status:'pass',...counts,oldEasy:b[0].length,withStagedEasy:c[0].length,mediumHardAndAdultUnchanged:true}));
