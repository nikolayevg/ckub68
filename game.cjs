'use strict';
const {randomBytes}=require('node:crypto');
const {dryTip,slipAngle,A,B,R,dt,contactTime,copyBalls,hyp,rack,strike,clearance,cushion,step,rolling,speedAt}=require('./physics.cjs');
const {appearance,skinId,themeId}=require('./profiles.cjs');
const {readWalk,startPlace,bounded,drinkTime}=require('./movement.cjs');
const eight=require('./eight.cjs'),physics=require('./physics.cjs');
const engine=r=>r.pool?physics.eight:physics;
const movable=r=>!r.shots||!!r.state?.hand;
const rooms=new Map(), ttl=2*60*60*1000;
const check=(ok,message='Некорректная команда')=>{if(!ok)throw new Error(message)};
const live=(r,i,now)=>r.present[i]&&now-r.seen[i]<20000;
function reset(r,first){
 Object.assign(r,{q:engine(r).rack(),placed:false,state:r.pool?eight.initial(first):null,score:[0,0],wear:[0,0],turn:first,first,shots:0,win:null,again:[false,false],until:0,last:null,opening:null,aim:null});
 r.rev++;
}
function clean(now=Date.now()){
 for(let [key,r] of rooms)if(now-Math.max(...r.seen)>ttl)rooms.delete(key)
}
function cueFor(r,p){
 check(Number.isInteger(p.id)&&Number.isFinite(p.angle)&&Math.abs(p.angle)<1e6);
 const o=r.q.find(b=>b.id===p.id&&!b.dead);
 check(o&&(!r.pool&&r.shots||o.id===0),'Неверный биток');
 if(r.pool&&movable(r))check(eight.legal(r.q,p.x,p.y,!r.shots),"Недоступная точка");
 else if(!r.shots)check(Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=-A+R&&p.x<-A/2&&Math.abs(p.y)<=B-R,'Вне дома');
 return o
}
const aimHeight=value=>bounded(value,.108,.342,.165);
function actor(data,last,me,now,other){
 return {...readWalk(data,last||startPlace(me),other),look:appearance(data?.look),
   skin:skinId(data?.skin),at:now}
}
function shoot(r,p,me){
 check([p.power,p.side,p.lift].every(Number.isFinite)&&p.power>=1&&p.power<=5&&hyp(p.side,p.lift)<=.500001);
 const o=cueFor(r,p),speed=speedAt(p.power);
 const events=r.pool?eight.events(r.q,r.state,!r.shots):null;
 const block=engine(r).clearance(r.q,!movable(r)?o:{id:o.id,x:p.x,y:p.y},p.angle,p.side,p.lift);
 if(block)throw Error(block.reason);
 if(movable(r)){o.x=p.x;o.y=p.y}
 const wear=r.wear[me],slip=slipAngle(wear,p);
 const start={x:o.x,y:o.y},a=p.angle+slip;
 r.wear[me]=Math.min(dryTip,wear+1);
 // A reconnecting player needs the position at the start of this shot.
 r.opening=copyBalls(r.q);
 engine(r).strike(o,a,speed,p.side,p.lift);
 const started=Date.now(),impact=started+contactTime*1000;
 let contact=false,drops=0,steps=0;
 const dropped=b=>{b.potted=impact+Math.round((steps+1)*1000*dt)};
 do{
  const v=engine(r).step(r.q,dropped,events);
  if(v[0]>0)contact=true;
  drops+=v[2];
  steps++;
 }while(steps<40*840&&rolling(r.q));
 for(const b of r.q)b.u=b.v=b.i=b.j=b.k=0;
 if(r.pool){
  eight.finish(r.q,r.state,events);
  r.turn=r.state.turn;r.win=r.state.win;
  r.score=r.state.groups.map(g=>g?r.q.filter(b=>b.dead&&eight.group(b.id)===g).length:0);
 }else{
 if(!contact){
  // House foul: restore the cue ball if it went straight into a pocket.
  if(o.dead){Object.assign(o,start,{dead:false});delete o.order;delete o.pocket;delete o.potted}
  r.score[1-me]++;r.turn=1-me;
 }else if(drops)r.score[me]+=drops;
 else r.turn=1-me;
 r.win=r.score.findIndex(v=>v>=8);if(r.win<0)r.win=null;
 }
 r.last={me,started,skin:skinId(p.skin),look:r.actors[me].look,height:aimHeight(p.height),id:o.id,...start,angle:a,aimAngle:p.angle,slip,wear,speed,power:p.power,side:p.side,lift:p.lift,contact,drops,steps};
 r.aim=null;r.shots++;r.rev++;
 r.until=impact+Math.ceil(steps*1000*dt);
}
function command(p){
 check(p&&typeof p.token==='string'&&/^[a-f0-9]{48}$/.test(p.token));
 const now=Date.now();
 let key=p.room;
 if(p.op==='create'){
  clean(now);check(rooms.size<300,'Все столы заняты');
  key=randomBytes(12).toString('hex');
  const r={pool:p.pool===true,tokens:[p.token],seen:[now,0],present:[true,false],rev:0,actors:[],theme:themeId(p.theme)};
  reset(r,0);rooms.set(key,r)
 }
 const r=rooms.get(key);
 check(r&&now-Math.max(...r.seen)<=ttl,'Комната закрыта или не найдена');
 let me=r.tokens.indexOf(p.token);
 if(me<0&&p.op==='join'&&r.tokens.length===1){r.tokens.push(p.token);me=1}
 check(me>=0,'Оба места заняты');
 if(p.op==='leave'){
  r.present[me]=false;
  r.seen[me]=now;
  if(r.actors[me])Object.assign(r.actors[me],{seat:-1,drink:-1,bar:-1});
  if(r.turn===me)r.aim=null;
  return {room:key}
 }
 const peer=live(r,1-me,now);
 const other=peer?r.actors[1-me]:null;
 if(other?.swirl?.phase==='lower'&&other.drink+(now-other.at)/1000>=drinkTime)other.drink=other.bar=-1;
 if(p.op==='join'&&r.actors[me]){
  const {x,y,a,pitch,seat}=r.actors[me];
  r.actors[me]=actor({...p.actor,x,y,a,pitch,seat,walking:false,smoke:-1,drink:-1},r.actors[me],me,now,other);
  if(r.turn===me)r.aim=null;
 }else if(!r.actors[me]||p.actor)r.actors[me]=actor(p.actor,r.actors[me],me,now,other);
 r.seen[me]=now;
 r.present[me]=true;
 const self=r.actors[me],resting=self.seat>=0||self.drink>=0;
 if(p.op==='place'){
  check(p.rev===r.rev&&r.turn===me&&r.win===null&&now>=r.until&&!resting&&peer&&movable(r),'Сейчас нельзя ставить биток');
  const b=cueFor(r,{id:0,angle:0,x:p.x,y:p.y});
  b.x=p.x;b.y=p.y;r.placed=true;r.aim=null;r.rev++;
 }else if(p.op==='chalk'){
  check(p.rev===r.rev&&r.turn===me&&r.win===null&&now>=r.until&&!resting,'Сейчас нельзя мелить кий');
  r.wear[me]=0;
 }else if(p.op==='shoot'||p.op==='again'){
  check(p.rev===r.rev,'Позиция уже изменилась');
  check(now>=r.until,'Шары ещё движутся');
  if(p.op==='again'){
   check(r.win!==null);r.again[me]=true;
   if(r.again.every(Boolean))reset(r,1-r.first)
  }else{
   check(r.win===null&&me===r.turn,'Сейчас не ваш ход');
   check(peer,'Соперник не в сети');
   check(!resting,'Вернитесь к столу');
   shoot(r,p,me)
  }
 }else{
  check(['create','join','poll'].includes(p.op));
  if(p.op==='poll'&&(p.theme==='day'||p.theme==='night'))r.theme=p.theme;
  if(p.op==='poll'&&p.rev===r.rev&&r.turn===me&&r.win===null&&now>=r.until){
   if(!p.aim||resting)r.aim=null;
   else{
   const b=cueFor(r,p.aim);
   const {side,lift}=p.aim;
   const valid=Number.isFinite(side)&&Number.isFinite(lift)&&hyp(side,lift)<=.500001;
   r.aim={side:valid?side:0,lift:valid?lift:0,skin:skinId(p.aim.skin),id:b.id,x:movable(r)?p.aim.x:b.x,y:movable(r)?p.aim.y:b.y,angle:p.aim.angle,close:!!p.aim.close,height:aimHeight(p.aim.height)}
   }
  }
 }
 return {placed:r.placed,pool:r.pool,state:r.state,room:key,me,peer,wear:r.wear.slice(),chalked:p.op==='chalk',joined:r.tokens.length===2,rev:r.rev,turn:r.turn,win:r.win,score:r.score,again:r.again,
 shots:r.shots,wait:Math.max(0,r.until-Date.now()),aim:me===r.turn||!peer?null:r.aim,
 actor:other,theme:r.theme,now:Date.now(),
 ...(p.actor?.seat>=0&&self.seat!==p.actor.seat?{busySeat:p.actor.seat}:{}),
 ...(p.actor?.drink>=0&&self.drink<0?{busyBar:p.actor.bar}:{}),
 ...(p.op==='join'?{self:r.actors[me],opening:now<r.until?r.opening:null}:{}),
 ...(r.rev!==p.rev?{q:r.q,last:r.last}:{})}
}
module.exports={command,rooms,clean,clearance,cushion};
