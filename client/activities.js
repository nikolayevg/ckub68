import {$} from './panels.js';
import {storedScore} from './scores.js';
import {clamp} from '../physics.cjs';
import {drinks,records,recordChange,serving} from '../club.cjs';

const tau=Math.PI*2;
const colours=['#bc5547','#529a8b','#e2a947'];
const gold='#ffd17c',white='#fffae9',green='#88f0cf',ink='#0d211fde';
const timeOf=()=>performance.now()*.001;
const clock=s=>Math.floor(s/60)+'∶'+String(Math.floor(s%60)).padStart(2,'0');
export const activityNames={jukebox:'Выбрать пластинку',wash:'Умыться',darts:'Взять 3 дротика',urinal:'Писсуар',wc:'Туалет'};
const guides={
  wash:['Умыться','Зажми кнопку и проведи по всем каплям на лице. На телефоне проведи пальцем.'],
  urinal:['Точный прицел','Держи белую точку внутри движущегося кольца, пока не заполнится шкала.'],
  wc:['Смыв','Нажми, когда стрелка попадёт в зелёный сектор. Нужно три попадания.']
};

export function catalog(type,onChoose,onClose){
  const el=$('catalog'),music=type==='jukebox';
  const choices=music?records:drinks;
  $('catalogTitle').textContent=music?'Пластинки':'Барная карта';
  $('catalogKicker').textContent=music?'Club 68   /   33⅓ об/мин':'Club 68   /   На льду';
  $('catalogNote').textContent=music?'Выбранная запись прозвучит для всего зала. Громкость зависит от расстояния до автомата.':
    'Бармен приготовит напиток. Когда он подвинет стакан, забери его клавишей Q или кнопкой у стойки.';
  const list=$('catalogList');
  list.replaceChildren();
  const close=()=>{el.close();onClose()};
  $('closeCatalog').onclick=close;
  el.oncancel=e=>{e.preventDefault();close()};
  el.onkeydown=e=>{
    if(e.repeat||!/^Digit[1-4]$/.test(e.code))return;
    e.preventDefault();list.children[+e.code.at(-1)-1]?.click();
  };
  choices.forEach((v,i)=>{
    const b=document.createElement('button');
    b.dataset.choice=i;
    b.style.setProperty('--label',music?colours[i]:'#'+v.color.toString(16).padStart(6,'0'));
    const note=music?v.genre+' · '+clock(v.duration):v.label;
    b.innerHTML='<span class="'+(music?'album':'pourIcon')+'"></span><span><strong>'+v.name+
      '</strong><i>'+note+'</i></span><kbd>'+(i+1)+'</kbd>';
    b.onclick=()=>{el.close();onChoose(i);onClose()};
    list.append(b);
  });
  el.showModal();
}

export function notices(order,entry,stamp){
  const service=$('serviceInfo'),music=$('recordInfo');
  service.hidden=!order;
  if(order){
    const t=stamp-order.start;
    const label=drinks[order.kind].name;
    if($('serviceName').textContent!==label)$('serviceName').textContent=label;
    const status=t<0?'В очереди · '+Math.ceil(-t/1000)+' с':t<serving?
      (t<2150?'Бокал':t<4450?'Наливает':t<6140?'Добавляет лёд':'Подаёт'):'Готово · Q';
    if($('serviceTime').textContent!==status)$('serviceTime').textContent=status;
  }
  music.hidden=!entry;
  if(entry){
    const disc=records[entry.track],elapsed=(stamp-entry.start-recordChange)/1000;
    if($('recordName').textContent!==disc.name){
      $('recordName').textContent=disc.name;
      music.firstElementChild.style.setProperty('--label',colours[entry.track]);
    }
    const label=elapsed<0?'Смена пластинки':clock(Math.min(disc.duration,elapsed));
    if($('recordTime').textContent!==label)$('recordTime').textContent=label;
  }
}

function circle(ctx,x,y,r,fill,stroke,width=2){
  ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,tau);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke()}
}
function reticle(ctx,x,y,r=14){
  circle(ctx,x,y,r,'#0c17154d',white,1.4);
  circle(ctx,x,y,2.7,gold,ink,1);
  ctx.strokeStyle=white;ctx.lineWidth=1.5;
  for(let i=0;i<4;i++){
    const c=Math.cos(i*tau/4),s=Math.sin(i*tau/4);
    ctx.beginPath();ctx.moveTo(x+c*(r-5),y+s*(r-5));ctx.lineTo(x+c*(r+5),y+s*(r+5));ctx.stroke();
  }
}
function text(ctx,x,y,str,size=17,col=white){
  ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='750 '+size+'px "Manrope Variable", sans-serif';
  ctx.fillText(str,x,y);
}

// The canvas draws controls and feedback over the live washroom scene.
export class Arcade {
  constructor(callbacks){
    this.cb=callbacks;
    const el=this.el=$('arcade');
    const canvas=this.canvas=$('activityBoard');
    this.ctx=canvas.getContext('2d');
    $('stopActivity').onclick=$('finishActivity').onclick=()=>this.close();
    $('retryActivity').onclick=()=>this.open(this.kind);
    el.oncancel=e=>{e.preventDefault();this.close()};
    el.onkeydown=e=>{
      if(!this.kind||this.done)return;
      if(e.code==='Space'){e.preventDefault();if(!e.repeat)this.press(timeOf())}
      if(e.key.startsWith('Arrow')){
        e.preventDefault();
        const d=e.shiftKey?.012:.05;
        this.x+=d*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));
        this.y+=d*((e.key==='ArrowDown')-(e.key==='ArrowUp'));
      }
    };
    el.onkeyup=e=>{if(e.code==='Space')this.held=null};
    const point=e=>{
      const x=(e.clientX-innerWidth*.5)/this.r,y=(e.clientY-innerHeight*.5)/this.r;
      if(this.kind==='wash'&&this.held!=null)this.wipe(this.x,this.y,x,y);
      this.x=x;this.y=y;
    };
    canvas.onpointermove=point;
    canvas.onpointerdown=e=>{
      if(e.button!==0||this.done||!this.kind)return;
      canvas.setPointerCapture(e.pointerId);
      point(e);this.press(timeOf());
    };
    canvas.onpointerup=e=>{point(e);this.held=null};
    canvas.onpointercancel=()=>{this.held=null};
    canvas.oncontextmenu=e=>e.preventDefault();
  }

  open(kind){
    this.kind=kind;
    this.el.dataset.game=kind;
    this.done=false;
    this.start=timeOf();
    this.held=null;
    this.lastHit=-3;
    this.x=this.y=this.progress=this.mistakes=this.count=0;
    this.r=Math.min(innerWidth,innerHeight)*.26;
    this.drops=Array.from({length:12},(_,i)=>{
      const a=i/12*tau;
      return {x:Math.cos(a)*(i%2?.485:.281),y:Math.sin(a)*(i%2?.58:.31)+.17};
    });
    $('activityResult').hidden=true;
    $('activityKicker').textContent='Клуб 68   /   Уборная';
    [$('activityName').textContent,$('activityGuide').textContent]=guides[kind];
    this.best=storedScore(kind);
    $('activityBest').textContent=this.best?'Лучший · '+this.format(this.best):'';
    this.score('');
    if(!this.el.open)this.el.showModal();
  }

  close(){
    if(!this.kind)return;
    this.kind=null;this.held=null;
    this.el.close();
    this.cb.closed();
  }

  pose(now){
    if(!this.kind)return null;
    return {kind:this.kind,time:(now-this.start)%36};
  }

  score(label){
    $('activityScore').textContent=label;
    $('activityProgress').style.width=100*clamp(this.progress,0,1)+'%';
  }

  format(v){return v.toFixed(1)+' с'}

  finish(value){
    this.done=true;
    const record=storedScore(this.kind,value);
    $('activityResult').hidden=false;
    $('activityTotal').textContent=this.kind==='wash'?'С чистого лица':'Готово';
    $('activitySummary').textContent=this.format(value)+
      (this.best===null||this.best!==record?' · Личный рекорд':' · Лучший результат '+this.format(record));
    this.cb.sound(2.4,894,.16);
  }

  press(now){
    if(this.done||!this.kind||this.held!=null)return;
    this.held=now;
    if(this.kind==='wash')this.wipe(this.x,this.y,this.x,this.y);
    if(this.kind==='wc'){
      if(now-this.lastHit<.25)return;
      const {pointer,goal,half}=this.gauge(now);
      const error=Math.abs(Math.atan2(Math.sin(pointer-goal),Math.cos(pointer-goal)));
      this.lastHit=now;
      this.miss=error>half;
      if(this.miss)this.mistakes++;
      else this.count++;
      this.cb.sound(2,this.miss?124:683,.095);
      if(this.count===3)this.finish(now-this.start+this.mistakes*.75);
    }
  }

  wipe(x1,y1,x2,y2){
    const dx=x2-x1,dy=y2-y1;
    for(const d of this.drops){
      if(d.clear)continue;
      const u=clamp(((d.x-x1)*dx+(d.y-y1)*dy)/(dx*dx+dy*dy||1),0,1);
      if(Math.hypot(d.x-x1-dx*u,d.y-y1-dy*u)<.195){
        d.clear=true;this.count++;this.cb.sound(1.2,465+this.count*29,.066);
      }
    }
  }

  gauge(now){
    return {pointer:(now-this.start)*(1.96+.38*this.count)-Math.PI/2,
      goal:[.36,3.83,1.69][this.count],half:.48-this.count*.065};
  }
  wash(c,r,now){
    for(const d of this.drops)if(!d.clear){
      const x=d.x*r,y=d.y*r;
      circle(c,x,y,Math.max(9,r*.069),'#63c4d2bc','#d1fdff',1.6);
      circle(c,x-3,y-3,3,'#fff');
    }
    if(this.held!=null){
      circle(c,this.x*r,this.y*r,.18*r,'#c7efff38',white);
      for(let j=0;j<7;j++){
        const a=now*2.7+j*2.4;
        circle(c,(this.x+.14*Math.cos(a))*r,(this.y+.14*Math.sin(a))*r,2+j*.4,'#ceebf5cc');
      }
    }
    this.progress=this.count/12;
    this.score('Капли  '+this.count+' / 12');
    if(this.count===12)this.finish(now-this.start);
  }

  urinal(c,r,now,dt){
    const t=now-this.start;
    const x=.52*Math.sin(1.4*t),y=.141+.342*Math.sin(2.42*t);
    const inside=Math.hypot(x-this.x,y-this.y)<.265;
    if(inside)this.progress+=dt/3.5;
    circle(c,x*r,y*r,.265*r,inside?'#63e1ae55':'#11292366',inside?green:gold,3);
    circle(c,x*r,y*r,.106*r,null,'#fff8',1);
    reticle(c,this.x*r,this.y*r,10);
    this.score('В кольце  '+Math.round(Math.min(1,this.progress)*100)+' %');
    if(this.progress>=1)this.finish(t);
  }

  toilet(c,r,now){
    const {pointer,goal,half}=this.gauge(now);
    const rad=.64*r;
    circle(c,0,0,rad+23,ink,'#ecd18cb3');
    circle(c,0,0,rad,null,'#d7e8d327',15);
    c.beginPath();c.arc(0,0,rad,goal-half,goal+half);
    c.lineWidth=15;c.strokeStyle=green;c.stroke();
    circle(c,rad*Math.cos(pointer),rad*Math.sin(pointer),9,white,gold);
    text(c,0,0,now-this.lastHit<.28?(this.miss?'Мимо':'Попал'):'Смыть',Math.max(14,.14*r));
    this.progress=this.count/3;
    this.score('Попадания  '+this.count+' / 3');
  }

  tick(now,dt){
    if(!this.kind)return;
    const w=innerWidth,h=innerHeight;
    const r=this.r=Math.min(w,h)*.26;
    const c=this.ctx,ratio=Math.min(2,devicePixelRatio||1);
    if(this.canvas.width!==Math.round(w*ratio)||this.canvas.height!==Math.round(h*ratio)){
      this.canvas.width=Math.round(w*ratio);this.canvas.height=Math.round(h*ratio);
    }
    c.setTransform(ratio,0,0,ratio,w*ratio/2,h*ratio/2);
    c.clearRect(-w/2,-h/2,w,h);
    if(this.done){
      c.fillStyle='#06161066';c.fillRect(-w/2,-h/2,w,h);
      return;
    }
    if(this.kind==='urinal')this.urinal(c,r,now,dt);
    if(this.kind==='wash')this.wash(c,r,now);
    if(this.kind==='wc')this.toilet(c,r,now);
  }
}
