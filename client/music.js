import {records,recordChange,fixtures} from '../club.cjs';
import {clamp} from '../physics.cjs';

// Decode only the chosen record, after a user gesture has unlocked audio.
// The needle position comes from the same clock as the turntable in 3D.
export class Jukebox {
  constructor(){
    this.buffers=new Map();
  }

  update(audio,assets,entry,stamp,listener,quiet){
    if(!audio)return;
    const age=entry?(stamp-entry.start-recordChange)/1000:0;
    const disc=entry&&records[entry.track];
    const key=disc?disc.id+'-'+entry.start:null;
    if(key!==this.key){
      if(this.source){
        this.level.gain.setTargetAtTime(0,audio.currentTime,.046);
        this.source.stop(audio.currentTime+.24);
        this.source=null;
      }
      this.key=key;
      this.finished=false;
    }
    if(!disc||quiet&&!this.source||this.finished)return;
    if(!this.buffers.has(disc.id)){
      const buffer=Uint8Array.from(atob(assets[disc.id+'.mp3']),c=>c.charCodeAt(0)).buffer;
      this.buffers.set(disc.id,null);
      audio.decodeAudioData(buffer).then(decoded=>this.buffers.set(disc.id,decoded))
        .catch(error=>{console.warn('Не удалось прочитать пластинку',error);this.finished=true});
    }
    const data=this.buffers.get(disc.id);
    if(!data||age<0||audio.state!=='running')return;
    if(this.source&&Math.abs((audio.currentTime-this.origin)-age)>.45){
      this.source.stop();this.source=null;
    }
    if(!this.source){
      if(age>=data.duration){this.finished=true;return}
      const source=this.source=audio.createBufferSource();
      source.buffer=data;
      this.filter=audio.createBiquadFilter();
      this.filter.type='lowpass';
      this.filter.Q.value=-.8;
      this.level=audio.createGain();
      this.level.gain.value=0;
      source.connect(this.filter).connect(this.level).connect(audio.destination);
      source.onended=()=>{
        if(this.source===source){this.finished=true;this.source=null}
        source.disconnect();
      };
      this.origin=audio.currentTime-age;
      source.start(0,age);
    }
    const box=fixtures.jukebox;
    const d=Math.hypot(listener.x-box.x,listener.y-box.y);
    const behindDoor=listener.y>5.85;
    const volume=quiet?0:(behindDoor?.095:clamp(.93-.058*d,.25,.86))*[.68,1,1.08][entry.track];
    this.filter.frequency.setTargetAtTime(behindDoor?1150:16500,audio.currentTime,.19);
    this.level.gain.setTargetAtTime(volume,audio.currentTime,.091);
  }
}
