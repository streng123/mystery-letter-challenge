// Send short blocks of raw mono samples to this page only. Output stays silent.
class SafariInput extends AudioWorkletProcessor {
 constructor(){
  super()
  this.block=new Float32Array(2048)
  this.used=0
  this.remaining=Math.floor(sampleRate*4)
 }
 process(inputs){
  const input=inputs[0]?.[0]
  if(!input)return true
  if(!this.started){
   if(!input.some(v=>v!==0))return true
   this.started=true
  }
  for(let i=0;i<input.length&&this.remaining;i++){
   this.block[this.used++]=input[i]
   this.remaining--
   if(this.used===this.block.length||!this.remaining){
    this.port.postMessage(this.block.slice(0,this.used))
    this.used=0
   }
  }
  return this.remaining>0
 }
}
registerProcessor('safari-input',SafariInput)
