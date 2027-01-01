import {TAU,clamp} from '../physics.cjs';
import {drinkTime,holdTime,sipEnd} from '../movement.cjs';

// The animation has a hold between picking up the tumbler and sipping.
// Mouse deltas work both in pointer lock and on an unbounded touch drag.
export class DrinkMotion {
  constructor(){
    this.clear();
  }

  clear(){
    this.index=-1;
    this.kind=0;
    this.time=-1;
    this.phase='';
    this.queued='';
    this.tx=this.ty=this.x=this.y=this.speed=this.angle=this.sips=0;
  }

  take(index,kind=0){
    this.clear();
    this.index=index;
    this.kind=kind;
    this.time=0;
    this.phase='raise';
  }

  sip(){
    if(this.phase==='raise')this.queued='sip';
    else if(this.phase==='hold')this.phase='sip';
  }

  put(){
    if(this.phase==='raise'||this.phase==='sip')this.queued='lower';
    else if(this.phase==='hold'){
      this.phase='lower';
      this.time=sipEnd;
    }
  }

  move(dx,dy,radius){
    if(this.phase!=='hold'&&this.phase!=='raise')return;
    if(!Number.isFinite(dx)||!Number.isFinite(dy))return;
    // Signed area swept by the handle. Straight motion rocks the glass,
    // a circle adds angular momentum, reversing the circle brakes the ice.
    const u=clamp(dx/radius,-1.2,1.2),v=clamp(dy/radius,-1.2,1.2);
    const torque=this.tx*v-this.ty*u;
    const r=Math.max(1,Math.hypot(this.tx+u,this.ty+v));
    this.tx=(this.tx+u)/r;
    this.ty=(this.ty+v)/r;
    this.speed=clamp(this.speed+2.25*torque,-10.6,10.6);
  }

  step(dt){
    if(!this.phase)return;
    if(this.phase!=='hold')this.time+=dt;
    if(this.phase==='raise'&&this.time>=holdTime||this.phase==='sip'&&this.time>=sipEnd){
      if(this.phase==='sip')this.sips++;
      this.phase='hold';
      this.time=holdTime;
      if(this.queued==='lower'||this.sips===3)this.put();
      else if(this.queued==='sip')this.sip();
      this.queued='';
    }
    if(this.time>=drinkTime){this.clear();return}
    const free=this.phase==='hold'||this.phase==='raise';
    const decay=free?3.7:14;
    const blend=1-Math.exp(-dt*21);
    this.x+=(this.tx-this.x)*blend;
    this.y+=(this.ty-this.y)*blend;
    this.tx*=Math.exp(-dt*decay);
    this.ty*=Math.exp(-dt*decay);
    // Integrate the exact exponential drag, independent of display rate.
    const friction=free?1.26:3.3,coast=Math.exp(-friction*dt);
    this.angle=(this.angle+this.speed*(1-coast)/friction)%TAU;
    this.speed*=coast;
  }

  pose(){
    const {index:bar,time:drink,phase,x,y,speed,angle,sips}=this;
    return {bar,drink,kind:this.kind,swirl:{phase,x,y,speed,angle,sips}};
  }
}
