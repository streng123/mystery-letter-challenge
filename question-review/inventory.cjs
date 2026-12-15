const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const cp = require('node:child_process');
const root = path.resolve(__dirname,'..');
const file = path.join(root,'scripts/validate-staging.cjs');
const settings = require('./scope.json');
const git = (...a) => cp.execFileSync('git',['-C',root,...a],{encoding:'utf8',maxBuffer:16*1024*1024}).trim();
if (git('rev-parse', '--verify', settings.live+'^{commit}') !== settings.live) throw Error('Pinned live revision is missing.');
// Keep review IDs tied to the frozen source, even if main has unrelated updates.
const ref = "'origin/main^{commit}'";
const validator = fs.readFileSync(file,'utf8').split('const totals = [0, 0, 0];')[0];
if (validator.split(ref).length !== 2) throw Error('Cannot pin the validation source.');
const pinnedValidator = validator.replace(ref, JSON.stringify(settings.live+'^{commit}'));
let data;
const m = new Module(file, module);
m.filename=file;
m.exports={settings, git, save:x=>{data=x}};
m._compile(pinnedValidator+`
const {settings,git,save}=module.exports;
const live=loadPlayable();
const l=live.rows.flatMap(([a,...c])=>c.slice(0,3).flatMap((s,t)=>s?[[a,t,s]]:[])).sort((x,y)=>x[1]-y[1]||x[0].localeCompare(y[0],'en')||x[2].localeCompare(y[2],'en')).map((r,i)=>['live:'+i,...r]);
const names=git('ls-tree','--name-only',settings.staged+':question-staging').split('\\n').filter(n=>/^original-batch-/.test(n)).sort();
const s=names.flatMap(f=>JSON.parse(git('show',settings.staged+':question-staging/'+f)).rows.map((r,i)=>[f.slice(15,18)+':'+(i+1),...r]));
const c=s.map(x=>x.slice(1));
const counts=r=>[0,1,2].map(t=>r.filter(x=>x[2]===t).length);
save({live:l,staged:s, counts:{live:counts(l),staged:counts(s)}, coverage:{live:checkWholeGame(live.rows,[]),combined:checkWholeGame(live.rows,c)}});
`,file);
const groups=new Map();
for(const [id,a,t,c] of [...data.live,...data.staged]){
  const key=c.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push([id,a,t,c]);
}
data.exactClueGroups=[...groups.values()].filter(x=>x.length>1);
data.longEasy=[...data.live,...data.staged].filter(([,a,t,c])=>t===0&&c.trim().split(/\s+/).length>15);
const ids = [...data.live,...data.staged].map(x=>x[0]);
if(new Set(ids).size!==ids.length)throw Error('Duplicate IDs');
if(process.argv[2]==='--summary')console.log(JSON.stringify({counts:data.counts,coverage:data.coverage,exactClueGroups:data.exactClueGroups.length,longEasy:data.longEasy.length}));
else console.log(JSON.stringify(data));
