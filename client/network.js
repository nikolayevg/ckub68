import {clamp,strokeEnd} from '../physics.cjs';
import {drinkTime,holdTime,sipEnd} from '../movement.cjs';

const interval=72;
const lerp=(a,b,t)=>a+(b-a)*t;
const angle=(a,b,t)=>a+t*Math.atan2(Math.sin(b-a),Math.cos(b-a));

function token(){
  return Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('');
}
async function request(body,keepalive=false){
  const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),8000);
  try{
    const res=await fetch('./api',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(body),signal:ctrl.signal,keepalive});
    if(![200,409].includes(res.status))throw Error();
    const data=await res.json();
    if(data.error)throw Object.assign(Error(data.error),{rule:true});
    if(!data.room)throw Error();
    return data;
  }finally{clearTimeout(timeout)}
}

// The foreign player has its own continuous pose. Its camera is only used
// with V, so changing the foreign aim cannot move the local viewer.
class Remote {
  receive(data,now){
    const value=data.actor;
    if(!value||!data.peer){this.value=this.target=null;return}
    const aim=data.aim?.close?data.aim:null;
    const age=clamp((data.now-value.at)*.001,0,20);
    const target={...value,walking:value.walking&&age<.45,aim:aim&&{...aim}};
    this.smokeStart=value.smoke>=0?now-age-value.smoke:-10;
    this.drinkStart=value.drink>=0?now-age-value.drink:-10;
    this.received=now;
    this.target=target;
    if(!this.value||Math.hypot(target.x-this.value.x,target.y-this.value.y)>3)this.value={...target,aim:target.aim&&{...target.aim}};
    const v=this.value;
    v.look=target.look;
    v.kind=target.kind;
    v.act=target.act;
    v.skin=target.skin;
    v.slow=target.slow;
    v.speed=target.speed;
    v.left=target.left;
    v.forward=target.forward;
    v.walking=target.walking;
    v.seat=target.seat;
    v.bar=target.bar;
    if(!target.swirl)v.swirl=null;
    else if(!v.swirl||v.swirl===target.swirl)v.swirl={...target.swirl};
    else{
      v.swirl.phase=target.swirl.phase;
      v.swirl.sips=target.swirl.sips;
    }
    if(!aim||v.aim?.id!==aim.id||v.aim.table!==aim.table)v.aim=aim&&{...aim};
  }

  sample(now,dt){
    const p=this.value,t=this.target;
    if(!p||!t)return null;
    const f=1-Math.exp(-dt*17);
    for(const k of ['x','y','pitch'])p[k]=lerp(p[k],t[k],f);
    p.a=angle(p.a,t.a,f);
    if(p.aim&&t.aim){
      for(const k of ['x','y','height','side','lift'])p.aim[k]=lerp(p.aim[k],t.aim[k],f);
      p.aim.angle=angle(p.aim.angle,t.aim.angle,f);
    }
    const age=now-this.smokeStart;
    p.smoke=age>=0&&age<4.6?age:-1;
    const sip=now-this.drinkStart;
    p.drink=-1;
    if(p.swirl){
      const {phase}=t.swirl;
      p.drink=phase==='hold'?holdTime:phase==='raise'?Math.min(holdTime,sip):
        phase==='sip'?Math.min(sipEnd,sip):sip<drinkTime?sip:-1;
      for(const k of ['x','y','speed'])p.swirl[k]=lerp(p.swirl[k],t.swirl[k],f);
      const travel=clamp(now-this.received,0,.19);
      p.swirl.angle=angle(p.swirl.angle,t.swirl.angle+t.swirl.speed*travel,f);
    }
    if(p.act)p.act={...t.act,time:t.act.time+Math.min(now-this.received,.36)};
    if(now-this.received>.45)p.walking=false;
    return p;
  }
}

export class Room {
  static async connect(room,hooks,theme){
    const key=room&&localStorage.getItem('club68:'+room)||token();
    if(room)localStorage.setItem('club68:'+room,key);
    const data=await request({op:room?'join':'create',room,token:key,
      actor:hooks.presence(room?1:0),pool:hooks.pool,theme});
    localStorage.setItem('club68:'+data.room,key);
    history.replaceState(null,'','#table='+data.room);
    return new Room(key,data,hooks);
  }

  constructor(key,data,hooks){
    this.key=key;
    this.hooks=hooks;
    this.room=data.room;
    this.id=data.id;
    this.remotes=new Map();
    this.receive(data);
    this.error='';
    this.sending=this.active=this.closed=false;
  }

  receive(packet){
    const now=performance.now()/1000;
    this.clock=packet.now-now*1000;
    this.table=packet.table;
    this.me=packet.me;
    const active=packet.tables[this.table];
    this.peerId=active?.players[1-this.me];
    this.data={rev:0,turn:0,score:[0,0],again:[],win:null,peer:false,...active,...packet};
    const here=new Set(),aims=new Map();
    this.occupied=new Set();
    for(const [table,t] of packet.tables.entries()){
      if(t.aim)aims.set(t.players[t.turn],{...t.aim,table});
    }
    for(const actor of packet.actors){
      here.add(actor.id);
      if(actor.seat>=0)this.occupied.add(actor.seat);
      if(!this.remotes.has(actor.id))this.remotes.set(actor.id,new Remote());
      this.remotes.get(actor.id).receive({actor,now:packet.now,peer:true,aim:aims.get(actor.id)},now);
    }
    for(const id of this.remotes.keys())if(!here.has(id))this.remotes.delete(id);
  }

  sample(now,dt,strokes){
    const others=[];
    let peer=null;
    for(const [id,remote] of this.remotes){
      let p=remote.sample(now,dt);
      const aim=strokes.get(id);
      if(aim&&aim.stroke<strokeEnd)p={...p,aim,skin:aim.skin,look:aim.look,smoke:-1};
      if(this.peerId===id)peer=p;
      else others.push(p);
    }
    return {peer,others};
  }

  get allowed(){
    const d=this.data;
    return this.me>=0&&!this.error&&!this.sending&&d.peer&&!d.wait&&d.win===null&&d.turn===this.me;
  }

  send(op,payload={}){
    if(this.closed||this.sending)return;
    this.queued={op,table:this.table,...payload,rev:this.data.rev};
    this.sending=true;
    this.wake();
    this.hooks.changed();
  }

  changeTheme(value){
    this.theme=value;
    this.wake();
  }

  wake(){
    if(!this.active){
      clearTimeout(this.timer);
      this.poll();
    }
  }

  async poll(){
    if(this.closed||this.active)return;
    this.active=true;
    const start=performance.now();
    const cmd=this.queued||{op:'poll',table:this.table,rev:this.data.rev,aim:this.allowed?this.hooks.aim():null,theme:this.theme};
    this.queued=null;
    try{
      const data=await request({...cmd,versions:this.data.tables.map(t=>t.rev),room:this.room,token:this.key,actor:this.hooks.presence()});
      if(this.closed)return;
      const previous=this.data;
      if(cmd.op!=='poll')this.sending=false;
      const recovered=!!this.error;
      this.error='';
      if(cmd.theme===this.theme)this.theme=null;
      this.receive(data);
      this.hooks.packet(this.data,previous,recovered||cmd.op!=='poll');
    }catch(error){
      if(this.closed)return;
      if(cmd.op!=='poll')this.sending=false;
      this.error=error.rule?error.message:'Связь потеряна · подключаюсь…';
      this.hooks.changed();
    }finally{
      this.active=false;
      const delay=Math.max(15,interval-(performance.now()-start));
      if(!this.closed)this.timer=setTimeout(()=>this.poll(),this.queued?0:this.error?1250:
        document.hidden?390:!this.data.actors.length?240:delay);
    }
  }

  close(){
    this.closed=true;
    clearTimeout(this.timer);
    history.replaceState(null,'',location.pathname+location.search);
    return request({room:this.room,token:this.key,op:'leave'},true).catch(()=>{});
  }
}
