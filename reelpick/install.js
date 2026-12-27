if('serviceWorker' in navigator){
 const had=navigator.serviceWorker.controller?.scriptURL===new URL('sw.js',location.href).href;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
 if(had)action('Update ready · Reload',()=>location.reload(),document.querySelector('header'))
 });
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
 let last=Date.now();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-last>86400000){last=Date.now();reg.update()}})
 }).catch(()=>{})
}
