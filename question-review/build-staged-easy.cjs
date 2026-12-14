// Build the staged Easy age-fit candidate without writing any playable app files.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const scope = require('./scope.json');
const dir = __dirname;
const data = JSON.parse(execFileSync(process.execPath, [path.join(dir, 'inventory.cjs')], {encoding:'utf8', maxBuffer:16*1024*1024}));
const key = item => JSON.stringify(item.slice(1));
const normalized = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '');
const live = new Map(data.live.map(row => [row[0], row]));
const liveKeys = new Set(data.live.map(key));
const original = new Map(data.staged.filter(row => row[2] === 0).map(row => [row[0], row]));
const lines = file => fs.readFileSync(path.join(dir,file),'utf8').trim().split(/\r?\n/);
const crosswalk = new Map();
for (const entry of lines('staged-live-exact-crosswalk.tsv').slice(1)) {
  const [id, liveID] = entry.split('|');
  if (!original.has(id)) continue;
  assert(!crosswalk.has(id), id + ' duplicate crosswalk');
  assert(live.has(liveID) && key(original.get(id)) === key(live.get(liveID)), id + ' invalid exact match');
  crosswalk.set(id, liveID);
}
const approved = new Map();
const dispositions = new Set(['keep','rewrite','move-medium','drop-near-duplicate','hold-drop']);
for (const file of fs.readdirSync(dir).filter(name=>name.startsWith('staged-easy-') && name.endsWith('.tsv'))) {
  for (const entry of lines(file)) {
    const [id, action, detail] = entry.split('|');
    assert(original.has(id) && !approved.has(id) && !crosswalk.has(id), id + ' missing, extra or multiply reviewed');
    assert(dispositions.has(action), id + ' invalid disposition');
    approved.set(id,[action,detail]);
  }
}
assert.equal(approved.size + crosswalk.size, original.size, 'Every original staged Easy row must be accounted for');
const overrides = new Map();
for (const entry of lines('easy-integration-adjustments.tsv').slice(1)) {
  const [id, action, detail] = entry.split('|');
  assert(approved.has(id) && !overrides.has(id) && ['rewrite','drop-near-duplicate','hold-drop'].includes(action) && detail, id + ' invalid integration override');
  overrides.set(id,[action,detail]);
}
const candidate = [], mediumReview = [], excluded = [], sameAsLive = [], clashes = [];
const seen = new Map(data.live.map(row=>[normalized(row[3]), row[0]]));
const answers = new Set();
const words = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
let rewritten = 0;
for (const [id,row] of original) {
  const [,answer,,text] = row;
  assert.match(answer,/^[A-Z]+$/);
  if (crosswalk.has(id)) { sameAsLive.push([id,crosswalk.get(id)]); continue; }
  assert(!liveKeys.has(key(row)),id+' absent from exact crosswalk');
  const [action,detail] = overrides.get(id) ?? approved.get(id);
  if (action === 'move-medium') { mediumReview.push([id,answer,1,text,detail]); continue; }
  if (action !== 'keep' && action !== 'rewrite') { excluded.push([id,action,detail]); continue; }
  const clue = action === 'rewrite' ? detail : text;
  assert(clue && normalized(clue) && (action !== 'rewrite' || clue.trim().split(/\s+/).length <= 15), id + ' invalid clue');
  for (const [,length] of clue.toLowerCase().matchAll(/\b([a-z]+|[0-9]+)[ -]letter\b/g)) {
    const n = /^\d+$/.test(length) ? Number(length) : words.indexOf(length);
    if (n >= 0 && n !== answer.length) clashes.push({id,answer,clue,expectedLength:n});
  }
  const initialHint = /^What ([A-Z]) (?:word|phrase|sound|name|color|animal|object)/.exec(clue);
  if (initialHint && initialHint[1] !== answer[0]) clashes.push({id,answer,clue,expectedInitial:initialHint[1]});
  const normalizedClue = normalized(clue);
  if (seen.has(normalizedClue)) clashes.push({id,answer,clue,existing:seen.get(normalizedClue)});
  assert(!answers.has(answer), id + ' repeated staged answer');
  seen.set(normalizedClue,id);
  answers.add(answer);
  candidate.push([answer,0,clue]);
  if (action === 'rewrite') rewritten++;
}
if (clashes.length) { console.error(JSON.stringify(clashes,null,2)); process.exit(1); }
const coverage = Array.from({length:3}, () => Object.fromEntries([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(letter=>[letter,new Set()])));
for (const [,answer,tier] of data.live) coverage[tier][answer[0]].add(answer);
for (const [answer,tier] of candidate) coverage[tier][answer[0]].add(answer);
const minimumDistinctAnswers = coverage.map(tier=>Math.min(...Object.values(tier).map(set=>set.size)));
assert(minimumDistinctAnswers.every(n=>n>=3), 'Combined playable Kids coverage below three answers per letter');
assert.equal(candidate.length + excluded.length + mediumReview.length + sameAsLive.length, original.size);
const result = {scope, status:'reviewed-content-candidate-not-deployed', counts:{
  original:original.size, stagedEasy:candidate.length, rewritten,
  unchanged:candidate.length-rewritten, pendingMedium:mediumReview.length,
  excluded:excluded.length, alreadyLive:sameAsLive.length, minimumDistinctAnswers
}, rows:candidate, mediumReview, excluded, sameAsLive};
const json = JSON.stringify(result,null,0).replaceAll('],[', '],\n[') + '\n';
if (process.argv.includes('--verify')) {
  assert.equal(fs.readFileSync(path.join(dir,'staged-easy-candidate.json'),'utf8'),json,'Candidate does not match the reviewed clues');
  console.log(JSON.stringify(result.counts));
} else process.stdout.write(json);
