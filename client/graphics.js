import {saved,store} from './closet.js';
import {$} from './panels.js';

const help={
  auto:'Игра сама снижает разрешение 3D при просадках и возвращает его при стабильной частоте кадров.',
  eco:'Для слабой видеокарты или игры от батареи. Меньше пикселей и эффектов. Начальный лимит — 30 кадров/с.',
  normal:'Фиксированное разрешение до 1,1 млн пикселей. Интерфейс остаётся чётким при любом качестве.',
  high:'До 2,1 млн пикселей и сглаживание зала. Шары и номера сглаживаются при любом качестве.'
};
const levels=[320000,520000,760000,1100000];
const presets={eco:520000,normal:1100000,high:2100000};

export class Graphics {
  constructor(world){
    this.world=world;
    const value=saved('graphics',{});
    this.quality=Object.hasOwn(help,value.quality)?value.quality:'auto';
    this.cap=value.cap===30?30:60;
    this.autoCap=value.autoCap??(value.cap==null);
    this.level=levels.length-1;
    this.ready=0;
    this.shown=!!value.fps;
    this.numbers=value.numbers!==false;
    this.rate=0;
    $('graphics').onclick=$('quickGraphics').onclick=()=>$('video').showModal();
    $('closeVideo').onclick=$('applyVideo').onclick=()=>$('video').close();
    for(const button of $('quality').children)button.onclick=()=>{
      this.quality=button.dataset.quality;
      if(this.autoCap)this.cap=this.quality==='eco'?30:60;
      this.level=levels.length-1;
      this.apply();
    };
    for(const button of $('frameCap').children)button.onclick=()=>{
      this.autoCap=false;
      this.cap=+button.dataset.rate;
      this.apply();
    };
    $('fpsToggle').onchange=()=>{
      this.shown=$('fpsToggle').checked;
      this.apply();
    };
    $('numberAssist').onchange=()=>{
      this.numbers=$('numberAssist').checked;
      this.apply();
    };
    this.apply();
    document.addEventListener('visibilitychange',()=>{this.rate=this.ready=0});
  }

  apply(){
    const {quality,cap,shown,numbers}=this;
    const pixels=presets[quality]??levels[this.level];
    this.world.setQuality(pixels,quality==='high',pixels<=520000);
    this.world.numberAssist=numbers;
    for(const button of $('quality').children)
      button.setAttribute('aria-pressed',String(quality===button.dataset.quality));
    for(const button of $('frameCap').children)
      button.setAttribute('aria-pressed',String(cap===+button.dataset.rate));
    $('qualityHelp').textContent=help[quality];
    $('fpsToggle').checked=shown;
    $('numberAssist').checked=numbers;
    $('fps').hidden=!shown;
    this.size();
    this.good=0;
    this.rate=0;
    store('graphics',{quality,cap,autoCap:this.autoCap,fps:shown,numbers});
  }

  size(){
    const {width,height}=this.world.canvas;
    this.dimensions=width+' × '+height;
    $('renderSize').textContent=this.dimensions;
  }

  frameRate(inGame,dialogOpen){
    return dialogOpen?8:inGame?this.cap:24;
  }

  // The frame cap is separate from simulation time. Accumulate deadlines to
  // avoid accidentally limiting 144 Hz screens to one frame per three ticks.
  paint(time,rate,changing){
    if(document.hidden)return false;
    if(rate!==this.rate){
      this.start=this.ready=time;
      this.rate=rate;
      this.count=this.changes=this.callbacks=0;
      if(this.shown)$('fps').textContent='… FPS · лимит '+rate+' · '+this.dimensions;
    }
    this.callbacks++;
    if(time+.00065<this.ready)return false;
    this.ready+=1/rate;
    if(this.ready<=time)this.ready=time+1/rate;
    this.count++;
    if(changing)this.changes++;
    const duration=time-this.start;
    if(duration>=1){
      const fps=(this.count-1)/duration;
      if(this.shown){
        const incoming=Math.round((this.callbacks-1)/duration);
        const source=incoming<this.cap-3?' · браузер '+incoming:'';
        $('fps').textContent=Math.round(fps)+' FPS · лимит '+rate+source+' · '+this.dimensions;
      }
      if(this.quality==='auto'&&rate>=30&&duration<2){
        if(fps<rate*.79&&this.level>0){
          this.level--;
          this.apply();
        }else if(fps>rate*.955&&this.changes>this.count*.65){
          // Wait for sustained headroom while moving. A static view with a
          // cached background says little about the cost of walking around.
          if(++this.good>=9&&this.level<levels.length-1){
            this.level++;
            this.apply();
          }
        }else this.good=0;
      }
      this.start=time;
      this.count=this.callbacks=1;
      this.changes=0;
    }
    return true;
  }
}
