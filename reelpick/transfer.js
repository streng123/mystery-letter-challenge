const keys8=['reel','reelLists','reelFeedback','reelCosts','onlyPlans','hideSeen','reelSkip','limits10','skips13','series14'];
function snapshot8(){
 return Object.fromEntries(keys8.filter(k=>storage16.getItem(k)!==null).map(k=>[k,JSON.parse(storage16.getItem(k))]))
}
function combine8(old,data){
 const map=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(viewer.level)for(const key of ['reelFeedback','reelLists','series14','skips13'])if(Object.keys(data[key]||{}).some(id=>!permits16(id)))throw Error();
 if(!map(data)||!Object.keys(data).some(k=>keys8.includes(k)))throw Error();
 const result={...old};
 for(const k of keys8){
 if(!(k in data)||viewer.level&&['reel','reelCosts'].includes(k))continue;
 const v=data[k];
 if(k==='limits10'){if(!Array.isArray(v)||v.length!==2||!years10[v[0]]||!Number.isInteger(v[0])||![0,5,6,6.5,7,7.5,8,8.5,9].includes(v[1]))throw Error();result[k]=v}else if(k==='reelSkip'){if(!Array.isArray(v)||v.some(t=>!options9.includes(t)))throw Error();result[k]=v}else if(k==='reel'){
 if(!Array.isArray(v)||v.some(s=>!services.includes(s)))throw Error();
 result[k]=[...new Set([...(old[k]||[]),...v])]
 }else if(k==='onlyPlans'||k==='hideSeen'){
 if(![0,1].includes(v))throw Error();result[k]=v
 }else{
 if(!map(v))throw Error();
 result[k]={...old[k]};
 for(const [id,x] of Object.entries(v)){
 if(k==='series14'){
 if(!map(x)||!/^tt[0-9]+$/.test(id)||id!==x.id||x.type!=='series'||typeof x.t!=='string'||!states14.includes(x.state)||!Number.isFinite(x.updated)||!Array.isArray(x.seen)||x.seen.some(v=>typeof v!=='string'||!/^S[0-9]+E[0-9]+$/.test(v)))throw Error();
 result[k][id]={...x,seen:[...new Set(x.seen)]};continue
 }
 if(k==='skips13'){
 if(!/^tt[0-9]+$/.test(id)||!Array.isArray(x)||x.length>4||!x.every(t=>Number.isSafeInteger(t)&&t>=0&&t<=Date.now()+86400000))throw Error();
 result[k][id]=x;continue
 }
 if(k==='reelCosts'){if(!services.includes(id)||!Number.isFinite(+x)||+x<0)throw Error();result[k][id]=x;continue}
 if(!/^tt\d+$/.test(id)||!map(x)||typeof x.t!=='string'||(x.type&&!['movie','series'].includes(x.type))||(x.tags&&!Array.isArray(x.tags)))throw Error();
 if(k==='reelLists'&&x.id!==id)throw Error();
 const prev=result[k][id]||{};
 result[k][id]={...prev,...x};
 if(k==='reelLists')for(const key of ['me','partner'])result[k][id][key]=!!(prev[key]||x[key]);
 }
 }
 }
 return result
}
function commit8(next){
 const prev=snapshot8();
 try{for(const k of keys8)if(k in next)storage16.setItem(k,JSON.stringify(next[k]))}
 catch(e){for(const k of keys8)storage16.removeItem(k);for(const [k,v] of Object.entries(prev))storage16.setItem(k,JSON.stringify(v));throw e}
}
const transfer=$('transfer'),report=$('report8');
function open8(){if($('setup').open)$('setup').close();transfer.showModal()}
$('move8').onclick=open8;
action('Import backup',open8,$('setup'));
$('export8').onclick=async()=>{
 const file=new File([JSON.stringify({reelpick:1,data:snapshot8()})],'Reelpick-'+new Date().toISOString().slice(0,10)+'.json',{type:'application/json'});
 if(navigator.canShare?.({files:[file]}))try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
};
$('import8').onclick=()=>$('file8').click();
$('file8').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value='';report.replaceChildren();
 try{
 if(file.size>16000000)throw Error();
 const backup=JSON.parse(await file.text(),(k,v)=>['__proto__','constructor','prototype'].includes(k)?undefined:v);
 if(backup.reelpick!==1)throw Error();
 const d=backup.data;combine8(snapshot8(),d);
 node('p',(d.reel||[]).length+' services · '+Object.keys(d.reelLists||{}).length+' saved titles · '+Object.keys(d.reelFeedback||{}).length+' feedback records · '+Object.keys(d.series14||{}).length+' tracked shows. Imported series progress replaces matching shows. Lists and services merge. Imported settings, prices and matching ratings take priority.',report);
 action('Confirm import',()=>{try{commit8(combine8(snapshot8(),d));location.reload()}catch{report.textContent='Import failed. Check available storage.'}},report).className='primary'
 }catch{report.textContent='Choose a valid Reelpick JSON backup.'}
};



