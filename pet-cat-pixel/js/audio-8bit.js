export class ChipAudio {
  muted=false
  unlock(){
    if(this.muted)return
    try{
      this.ctx??=new (window.AudioContext||window.webkitAudioContext)()
      if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{})
    }catch{}
  }
  tone(from,to,duration,type='triangle',volume=.08,delay=0){
    const c=this.ctx
    if(!c||this.muted)return
    const t=c.currentTime+delay,osc=c.createOscillator(),gain=c.createGain()
    osc.type=type;osc.frequency.setValueAtTime(from,t)
    osc.frequency.exponentialRampToValueAtTime(to,t+duration)
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.015)
    gain.gain.exponentialRampToValueAtTime(.001,t+duration)
    osc.connect(gain).connect(c.destination);osc.start(t);osc.stop(t+duration+.01)
  }
  play(key){
    this.unlock()
    if(key==='level') [392,494,587,784].forEach((n,i)=>this.tone(n,n,.14,'triangle',.09,i*.09))
    else if(key==='purr') for(let i=0;i<4;i++)this.tone(74,53,.13,'triangle',.1,i*.09)
    else if(key==='meow'){this.tone(470,790,.12);this.tone(790,420,.23,'triangle',.06,.1)}
    else if(key==='slap')this.tone(140,40,.16,'square',.05)
    else if(key==='eat'&&this.ctx&&!this.muted){
      const c=this.ctx,buf=c.createBuffer(1,c.sampleRate*.12,c.sampleRate),s=buf.getChannelData(0)
      for(let i=0;i<s.length;i++)s[i]=(Math.random()*2-1)*.16*(1-i/s.length)**2
      const src=c.createBufferSource();src.buffer=buf;src.connect(c.destination);src.start()
    }else this.tone(660,890,.075,'square',.025)
  }
}
