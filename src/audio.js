export class Sound {
 constructor(muted=false){this.muted=muted;this.context=null;}
 play(kind){
  if(this.muted)return;
  try{
   this.context ||= new (window.AudioContext||window.webkitAudioContext)();
   const ctx=this.context; if(ctx.state==='suspended')ctx.resume().catch(()=>{});
   const tone=(frequency,end,duration,delay=0,type='sine',volume=.08)=>{
    const start=ctx.currentTime+delay,osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(frequency,start);osc.frequency.exponentialRampToValueAtTime(end,start+duration);
    gain.gain.setValueAtTime(.001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.012);gain.gain.exponentialRampToValueAtTime(.001,start+duration);
    osc.connect(gain).connect(ctx.destination);osc.start(start);osc.stop(start+duration);
   };
   if(kind==='collision'){tone(135,58,.28,0,'sawtooth',.055);tone(220,76,.12,0,'triangle');}
   else if(kind==='refund'){tone(620,930,.16);tone(930,1240,.2,.10);}
   else if(kind==='won'){tone(392,392,.22);tone(523,523,.25,.12);tone(659,659,.36,.24);tone(784,784,.5,.38);}
   else if(kind==='lost'){tone(250,120,.4,0,'triangle');tone(140,65,.35,.15);}
   else if(kind==='wait'){tone(260,160,.13,0,'triangle');}
   else {tone(430,300,.09,0,'triangle',.045);tone(900,650,.05,0,'sine',.025);}
  }catch{}
 }
}
