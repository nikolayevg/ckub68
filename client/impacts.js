// Short non-musical contact responses. Cache once per AudioContext.
const modes={
  cue:[[520,.34,.014],[1190,.52,.009],[2160,.41,.005],[3530,.18,.0026]],
  ball:[[780,.27,.013],[1630,.57,.009],[2760,.46,.005],[4210,.21,.0024]],
  rail:[[123,.55,.032],[272,.39,.017]],
  pocket:[[91,.66,.051],[166,.39,.031]]
};
const cache=new WeakMap();
export function impact(audio,kind,speed,pool=false){
  if(!audio||speed<.04)return;
  if(!cache.has(audio))cache.set(audio,{});
  const buffers=cache.get(audio);
  if(!buffers[kind]){
    const rate=audio.sampleRate;
    const buffer=audio.createBuffer(1,Math.ceil(rate*modes[kind][0][2]*7),rate);
    const samples=buffer.getChannelData(0);
    let low=0;
    for(let i=0;i<samples.length;i++){
      const t=i/rate;
      const noise=Math.random()*2-1;
      low+=.25*(noise-low);
      // A hard, brief attack, no sustained high-frequency ringing.
      let value=kind==='cue'||kind==='ball'
        ? (noise-low)*.33*Math.exp(-t/.0013)
        : low*.38*Math.exp(-t/.004);
      for(const [hz,amp,decay] of modes[kind]){
        value+=amp*Math.sin(2*Math.PI*hz*t)*Math.exp(-t/decay);
      }
      samples[i]=value*.55;
    }
    buffers[kind]=buffer;
  }
  const source=audio.createBufferSource(),gain=audio.createGain();
  source.buffer=buffers[kind];
  source.playbackRate.value=(pool?1.19:.95)+Math.min(8,speed)*.012;
  gain.gain.value=Math.min(.32,.048*speed);
  source.connect(gain).connect(audio.destination);
  source.start();
}
