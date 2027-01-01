import physics from '../physics.cjs';
import {copyBalls,dt,contactTime,strokeEnd} from '../physics.cjs';
import {BallReturn} from './returns.js';

// A visitor can be watching all three games. Re-simulate only new strokes,
// from the opening snapshot on the server clock. A missed poll or joining
// mid-shot must never transfer a ball or a score to the neighbouring table.
export class GalleryTable {
  constructor(model,id){
    this.id=id;
    this.returns=new BallReturn(model);
    this.clear();
  }

  clear(){
    this.rev=-1;
    this.engine=this.pool?physics.eight:physics;
    this.q=this.engine.rack();
    this.aim=this.run=null;
    this.returns.reset();
  }

  receive(t,serverTime){
    this.aim=t.aim;
    if(t.rev===this.rev||!t.q)return;
    const a=t.last;
    this.rev=t.rev;
    this.run=null;
    if(a&&t.opening&&t.wait){
      this.q=copyBalls(t.opening);
      if(!this.pool)this.returns.restore(this.q,a.started);
      this.run={a,player:t.players[a.me],end:t.q,elapsed:0,ticks:0,hit:false};
      this.advance(serverTime,0);
    }else{
      this.q=t.q;
      if(!this.pool)this.returns.restore(this.q,serverTime);
    }
  }

  advance(serverTime,delta,strokes){
    const s=this.run;
    if(!s){this.returns.advance(delta);return}
    const {a}=s;
    const age=Math.max(s.elapsed,(serverTime-a.started)*.001);
    if(age<strokeEnd)strokes?.set(s.player,{...a,angle:a.aimAngle??a.angle,table:this.id,stroke:age});
    if(!s.hit){
      this.returns.advance(Math.min(age,contactTime)-s.elapsed);
      if(age>=contactTime){
        s.hit=true;
        const b=this.q.find(o=>o.id===a.id);
        this.engine.strike(b,a.angle,a.speed,a.side,a.lift);
      }
    }
    s.elapsed=age;
    if(!s.hit)return;
    const steps=Math.min(a.steps,Math.floor((age-contactTime)/dt));
    let ticks=0;
    while(s.ticks<steps){
      s.ticks++;ticks++;
      this.engine.step(this.q,b=>{
        this.returns.advance(ticks*dt);ticks=0;
        if(!this.pool)this.returns.drop(b);
      });
    }
    this.returns.advance(ticks*dt);
    if(s.ticks===a.steps){
      this.run=null;
      this.q=s.end;
      if(!this.pool&&(!a.contact||age>contactTime+a.steps*dt+.15))this.returns.restore(this.q,serverTime);
    }
  }
}
