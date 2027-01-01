import {Vector3} from 'three';
import {board,canThrow,dartPlan,releaseTime} from '../darts.cjs';
import {$} from './panels.js';
import {storedScore} from './scores.js';

const projected=new Vector3();
const write=(node,text)=>{if(node.textContent!==text)node.textContent=text};

// Use the shot in world space for the reticle too. In shoulder view the
// contact point is rarely at the centre of the screen.
export class DartView {
  constructor(sound,message){
    this.sound=sound;
    this.message=message;
    this.sight=$('dartSight');
    this.slots=[...$('dartSeries').children];
    this.hits=0;
  }

  render(set,items,stamp,p,camera,sending){
    const marker=this.sight;
    if(!set){marker.hidden=true;return}
    if(this.key!==set.taken){
      this.key=set.taken;
      this.hits=0;
    }
    const ready=!sending&&canThrow(set,stamp);
    const aim=set.remaining>0&&dartPlan(p);
    marker.hidden=!aim;
    if(aim){
      projected.copy(aim.to).project(camera);
      marker.hidden=Math.abs(projected.x)>1||Math.abs(projected.y)>1||projected.z>1;
      marker.style.left=50*(1+projected.x)+'%';
      marker.style.top=50*(1-projected.y)+'%';
      marker.classList.toggle('on-board',aim.score>0);
      marker.classList.toggle('busy',!ready);
    }
    $('throwDart').disabled=!ready||!aim;
    $('returnDarts').disabled=sending||!set.remaining||set.last!==null&&stamp-set.last<releaseTime;
    const distance=Math.hypot(board.x-p.x,board.z-p.y);
    const label=!set.remaining?'Серия':!aim?(p.y>5.4?'Выйди в зал':'Отойди на шаг'):distance.toFixed(1).replace('.',',')+' м';
    write($('dartDistance'),label);
    let score=0,landed=0;
    const mine=items.filter(d=>d.id===set.id);
    for(const [i,slot] of this.slots.entries()){
      const d=mine[i],done=d&&stamp>=d.start+d.duration;
      if(done){score+=d.score;landed++}
      slot.classList.toggle('ready',ready&&i===mine.length);
      write(slot,done?String(d.score):d?'…':'·');
    }
    write($('dartTotal'),score+' очк.');
    if(landed>this.hits&&!set.cancelled){
      this.hits=landed;
      const points=mine[landed-1].score;
      this.sound(2,points?310:122,.09);
      if(landed===3){
        const best=storedScore('darts',score);
        this.message('Дартс · '+score+' очк. · Рекорд '+best,3.3);
      }
    }
  }
}
