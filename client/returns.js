import {Quaternion, Vector3} from 'three';
import {R, clamp} from '../physics.cjs';

const pitch=R*2+.0008;
const tick=1/120;
const diameter2=(2*R)**2;

// Reserve the short stretch ahead of the leading ball at a junction. Just
// checking the current centres allows two perpendicular feeds to overlap
// on the next step. The Blender tracks are sampled at 30 Hz.
function occupied(point,ball,other,sample){
  const d=point.distanceToSquared(other.position);
  if(d<diameter2)return true;
  if(ball.path===other.path||d>.34**2||other.position.x<-1.989)return false;
  const end=Math.min(other.t+.22,other.path.stops[0]);
  for(let t=other.t+tick;t<=end;t+=tick){
    sample.fromArray(other.path.pos.evaluate(t));
    if(point.distanceToSquared(sample)<(2*R+.0005)**2)return true;
  }
  return false;
}

function route(clip,id){
  const track=type=>clip.tracks.find(t=>t.name==='Route'+id+'.'+type);
  const position=track('position');
  const pos=position.createInterpolant();
  const rot=track('quaternion').createInterpolant();
  // Each Action is padded out to the longest route. Find the first frame at
  // the end stop, then the exact time at each of the 16 places in the tray.
  const stops=Array.from({length:16},(_,i)=>{
    const target=-.56+i*pitch;
    for(let n=1;n<position.times.length;n++){
      const z=position.values[3*n+2];
      if(position.values[3*n]<-1.989 && z<=target+1e-6){
        const prev=position.values[3*n-1];
        const f=clamp((prev-target)/(prev-z),0,1);
        return position.times[n-1]+f*(position.times[n]-position.times[n-1]);
      }
    }
    throw Error('Missing tray stop '+id+'/'+i);
  });
  return {stops,pos,rot};
}

// Rolling is independent of the scoring state. A dead ball has already scored
// even while it is still visible on the return rails under the table.
export class BallReturn {
  constructor(model){
    const clip=model.animations.find(a=>a.name==='Travel');
    this.routes=Array.from({length:6},(_,i)=>route(clip,i));
    this.reset();
  }

  reset(){
    this.items=new Map();
    this.arrived=0;
    this.acc=0;
  }

  drop(ball){
    if(this.items.has(ball.id))return;
    const path=this.routes[ball.pocket];
    const orientation=new Quaternion().fromArray(ball.orientation);
    const waiting=[...this.items.values()].some(it=>it.path===path&&it.t<.15);
    this.items.set(ball.id,{id:ball.id,path,t:0,order:ball.order,slot:null,waiting,
      start:new Vector3(ball.x,.9+R,ball.y),position:new Vector3(ball.x,.9+R,ball.y),
      base:orientation.clone(),quaternion:orientation.clone()});
  }

  // Training undo also restores balls still in transit, in their exact slots.
  snapshot(){
    const items=new Map();
    for(const [id,it] of this.items){
      items.set(id,{...it,position:it.position.clone(),quaternion:it.quaternion.clone()});
    }
    return {items,acc:this.acc,arrived:this.arrived};
  }

  resume(snapshot){
    Object.assign(this,snapshot);
  }

  // Rebuild from server timestamps after joining a room or resynchronising.
  restore(balls,serverNow){
    this.reset();
    const sunk=balls.filter(b=>b.dead).sort((a,b)=>a.order-b.order);
    if(!sunk.length)return;
    const begin=sunk[0].potted;
    let at=begin;
    for(const ball of sunk){
      if(Number.isFinite(at))this.advance(Math.min(12,(ball.potted-at)*.001));
      this.drop(ball);
      at=ball.potted;
    }
    this.advance(serverNow&&at?clamp((serverNow-at)*.001,0,12):12);
  }

  advance(delta){
    if(this.arrived===this.items.size)return;
    const items=[...this.items.values()];
    this.acc+=delta;
    const next=new Vector3(),sample=new Vector3();
    while(this.acc+1e-8>=tick){
      this.acc-=tick;
      // Let the leading ball pass a junction first. A following ball waits
      // before a merge, even when two different pockets feed the same rail.
      items.sort((a,b)=>(a.path.stops[0]-a.t)-(b.path.stops[0]-b.t)||a.order-b.order);
      for(let i=0;i<items.length;i++){
        const it=items[i];
        if(it.slot!==null)continue;
        const stop=it.path.stops[this.arrived];
        const t=Math.min(stop,it.t+tick);
        next.fromArray(it.path.pos.evaluate(t));
        if(t<.145)next.lerp(it.start,1-t/.145);
        let blocked=false;
        for(let j=0;j<i;j++){
          const other=items[j];
          if(other.slot===null&&occupied(next,it,other,sample)){
            blocked=true;
            break;
          }
        }
        if(blocked)continue;
        it.waiting=false;
        it.t=t;
        it.position.copy(next);
        it.quaternion.fromArray(it.path.rot.evaluate(t)).multiply(it.base);
        if(t>=stop)it.slot=this.arrived++;
      }
      if(this.arrived===items.length){this.acc=0;break}
    }
  }
}
