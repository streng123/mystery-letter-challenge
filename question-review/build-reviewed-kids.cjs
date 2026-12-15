const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const dir=__dirname;
const data=JSON.parse(execFileSync(process.execPath,[path.join(dir,'inventory.cjs')],{encoding:'utf8',maxBuffer:32<<20}));
const lines=re=>fs.readdirSync(dir).filter(f=>re.test(f)).flatMap(f=>fs.readFileSync(path.join(dir,f),'utf8').trim().split('\n').map(l=>l.split('|')));
const rows=new Map(data.staged.map(r=>[r[0],r])), live=new Map(data.live.map(r=>[r[0],r]));
const same=(a,b)=>JSON.stringify(a.slice(1))===JSON.stringify(b.slice(1));
const cross=new Set(lines(/^staged-live-exact-crosswalk\.tsv$/).filter(([id])=>rows.has(id)).map(([id,lid])=>{assert(same(rows.get(id),live.get(lid)),id);return id;}));
const index=(entries)=>{const m=new Map();for(const [id,a,x] of entries){assert(rows.has(id)&&!m.has(id),id);m.set(id,[a,x]);}return m;};
const original=index(lines(/^staged-(?:easy-(?!to-)|medium-|hard-).*\.tsv$/));
const medium=index(lines(/^staged-easy-to-medium-.*\.tsv$/));
const adjusted=index(lines(/^easy-integration-adjustments\.tsv$/).filter(([id])=>rows.has(id)));
const transfers=index(lines(/^final-tier-checks\.tsv$/));
assert.equal(rows.size,10408);assert.equal(cross.size,1705);assert.equal(original.size+cross.size,rows.size);assert.equal(medium.size,163);
const trim=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,'');
const seen=new Map(data.live.map(([id,,,q])=>[trim(q),id]));
const counts=[0,0,0], excluded=[], added=[], transferUsed=new Set();
const getTier=a=>['move-easy','move-medium','move-hard'].indexOf(a);
const special={
  '007:404':['rewrite','What U driving move sends a car back the way it came?'],
  '008:188':['rewrite','What C word means a small bunch of dirt stuck together?']
};
for(const [id,answer,old,text] of rows.values()){
  if(cross.has(id)){assert(!original.has(id));continue;}
  let [a,x]=special[id]??adjusted.get(id)??original.get(id),tier=old, clue=text, alias=[];
  if(a==='move-medium'&&old===0){tier=1;[a,x]=medium.get(id);}
  if(getTier(a)>=0){tier=getTier(a);assert(transfers.has(id),id+' missing destination review');transferUsed.add(id);[a,x]=transfers.get(id);}
  if(a==='rewrite')clue=x;
  else if(a==='accept-alias')alias=x.split(';')[0].trim().split(/\s*[,/]\s*/);
  else if(a==='keep'){}
  else if(['hold-drop','drop-near-duplicate'].includes(a)){excluded.push([id,a,x]);continue;}
  else throw Error(id+' unknown decision '+a);
  if(answer==='FAVORITE')alias.push('FAVOURITE');
  assert(/^[A-Z]+$/.test(answer)&&clue&&clue.trim().length>5,id+' invalid clue');
  alias=alias.map(a=>a.toUpperCase().replace(/[^A-Z]/g,''));
  assert(alias.every(t=>t&&t[0]===answer[0]&&t!==answer),id+' invalid alias');
  if(seen.has(trim(clue))){excluded.push([id,'normalized-duplicate',seen.get(trim(clue))]);continue;}
  seen.set(trim(clue),id);
  added.push([answer,tier,clue,[...new Set(alias)]]);counts[tier]++;
}
assert.equal(transferUsed.size,transfers.size,'Unexpected final transfer IDs');
assert.equal(added.length+excluded.length+cross.size,rows.size);
const coverage=counts.map((_,t)=>Math.min(...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l=>new Set([...data.live.map(r=>r.slice(1)),...added].filter(r=>r[1]===t&&r[0][0]===l).map(r=>r[0])).size)));
assert(coverage.every(n=>n>=4));
const stats={reviewed:rows.size,alreadyLive:cross.size,newByTier:counts,excluded:excluded.length,minimumDistinctAnswers:coverage,transferChecks:transferUsed.size};
const target=process.argv[2];
if(!target){console.log(JSON.stringify({stats,excluded},null,2));process.exit();}
assert(!fs.existsSync(path.join(target,'.git')),'Use an isolated app export, not a checkout');
const file=n=>path.join(target,n), read=n=>fs.readFileSync(file(n),'utf8'),write=(n,s)=>fs.writeFileSync(file(n),s);
const replace=(s,a,b)=>{assert(s.includes(a),a);return s.replace(a,b);};
const html=read('index.html'), base=html.match(/class="revision">v(\d+\.\d+\.\d+)</)[1],bits=base.split('.');
const version=bits.slice(0,2).concat(Number(bits[2])+1).join('.');
const asset='reviewed-kids-expansion.js';
write(asset,'const reviewedKidsExpansion = [\n'+added.map(r=>JSON.stringify(r)).join(',\n')+'\n];\n');
let app=read('app.js');
app=replace(app,"if (audience !== 'kids' || difficulty !== 0) return false;","if (audience !== 'kids') return false;\n  if (expansionAliases.get(JSON.stringify([clue.answer,difficulty,clue.text]))?.includes(typed)) return true;\n  if (difficulty !== 0) return false;");
app=replace(app,"const easyAlternatives = new Map();","const easyAlternatives = new Map();\nconst expansionAliases = new Map();");
const marker="if(typeof triviaShortlist";
app=replace(app,marker,`if (typeof reviewedKidsExpansion !== 'undefined') {
  for (const [answer,tier,clue,aliases] of reviewedKidsExpansion) {
    const row=[answer,null,null,null]; row[tier+1]=clue;
    (clueIndex.kids[answer[0]] ??= []).push(row);
    if (aliases.length) expansionAliases.set(JSON.stringify([answer,tier,clue]),aliases);
  }
}
`+marker);
write('app.js',app);
write('index.html',replace(html,`<script src="app.js?v=${base}">`,`<script src="${asset}?v=${base}"></script><script src="app.js?v=${base}">`).replaceAll(base,version));
write('sw.js',replace(replace(read('sw.js'),"'./index.html',","'./index.html','./"+asset+"?v="+base+"',"),'mystery-prod-v'+base.replaceAll('.',''),'mystery-prod-v'+version.replaceAll('.','')).replaceAll(base,version));
const context=vm.createContext({localStorage:{getItem:()=>null,setItem(){}},window:{addEventListener(){}}});
for(const name of ['questions.js','trivia-shortlist.js','kids-clues-001.js','kids-clues-002.js','kids-easy-edits.js',asset])vm.runInContext(read(name),context);
vm.runInContext(app.slice(0,app.indexOf('function tiles(')),context);
const dump=code=>JSON.parse(vm.runInContext('JSON.stringify('+code+')',context));
const runtime=dump('Object.values(clueIndex.kids).flat().flatMap(r=>r.slice(1).flatMap((q,t)=>q?[[r[0],t,q]]:[]))');
const rt=new Set(runtime.map(r=>JSON.stringify(r)));
for(const a of [...data.live.map(r=>r.slice(1)),...added.map(r=>r.slice(0,3))])assert(rt.has(JSON.stringify(a)),JSON.stringify(a));
context.tests=added.filter(r=>r[3].length);
assert(vm.runInContext('audience="kids"; tests.every(([answer,d,text,aliases])=>aliases.every(a=>acceptsAnswer({answer,text},a,d)))',context));
assert(vm.runInContext("acceptsAnswer({answer:'GRAY',text:[...easyAlternatives.entries()].find(([q,a])=>a.includes('GREY'))[0]},'grey',0)",context));
console.log(JSON.stringify({version,stats}));
