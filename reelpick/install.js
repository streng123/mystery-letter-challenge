const update17=$('update17'),status17=$('status17');
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 const sw=navigator.serviceWorker,had=!!sw.controller;
 let ready=false;
 function reload17(){
 if(ready)return;
 ready=true;
 status17.textContent='Update installed. Reload to use it.';
 update17.disabled=false;update17.textContent='Reload Reelpick';update17.onclick=()=>location.reload();
 action('Update ready · Reload',()=>location.reload(),document.querySelector('header'))
 }
 sw.addEventListener('controllerchange',()=>{if(had)reload17()});
 const registration=sw.register('./sw.js',{updateViaCache:'none'});
 let last=Date.now();
 registration.catch(()=>status17.textContent='Update service unavailable. Reopen when online.');
 document.addEventListener('visibilitychange',async()=>{
 if(!document.hidden&&Date.now()-last>86400000){
 try{await (await registration).update();last=Date.now()}catch{}
 }
 });
 update17.onclick=async()=>{
 update17.disabled=true;status17.textContent='Checking for updates…';
 try{
 if(!navigator.onLine)throw Error();
 const reg=await registration;await reg.update();
 const worker=reg.installing||reg.waiting;
 if(worker){
 status17.textContent='Installing…';
 await new Promise((resolve,reject)=>{
 function checkState(){
 if(worker.state==='activated')resolve();
 if(worker.state==='redundant')reject()
 }
 worker.addEventListener('statechange',checkState);checkState()
 })
 if(had)reload17()
 }
 if(!ready)status17.textContent='Reelpick 18.0 is up to date.'
 }catch{if(!ready)status17.textContent='Couldn’t check for updates. Try again when online.'}
 finally{update17.disabled=false}
 }
}else{update17.disabled=true;status17.textContent='Open the hosted app to check for updates.'}
