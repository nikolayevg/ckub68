'use strict';
const {randomBytes}=require('node:crypto');
const {dartPose}=require('./darts.cjs');
const {dryTip,slipAngle,A,B,R,dt,contactTime,strokeEnd,lineOfCue,copyBalls,hyp,rack,strike,clearance,cushion,step,rolling,speedAt}=require('./physics.cjs');
const {appearance,skinId,themeId}=require('./profiles.cjs');
const {readWalk,startPlace,clear,bounded,barChoice}=require('./movement.cjs');
const {tables,atTable,tableDistance,emptyClub,tidy,useClub}=require('./club.cjs');
const eight=require('./eight.cjs'),physics=require('./physics.cjs');
const engine=r=>r.pool?physics.eight:physics;
const movable=r=>!r.shots||!!r.state?.hand;
const rooms=new Map(), ttl=2*60*60*1000;
const check=(ok,message='Некорректная команда')=>{if(!ok)throw new Error(message)};
const live=(u,now)=>!!u&&now-u.seen<20000;
function reset(r,first){
 Object.assign(r,{q:engine(r).rack(),placed:false,state:r.pool?eight.initial(first):null,score:[0,0],wear:[0,0],turn:first,first,shots:0,win:null,again:[false,false],until:0,last:null,opening:null,aim:null});
 r.rev++;
}
function makeTable(pool=false){
 const t={pool,players:[],rev:0};
 reset(t,0);
 return t;
}
function withdraw(u){
 const t=u.table;
 if(!t)return;
 t.players.splice(t.players.indexOf(u),1);
 u.table=null;
 reset(t,0);
}
function remove(r,key,u){
 withdraw(u);
 r.club.orders=r.club.orders.filter(o=>o.id!==u.id);
 r.club.dartSets=r.club.dartSets.filter(set=>set.id!==u.id);
 r.club.darts=r.club.darts.filter(d=>d.id!==u.id);
 r.users.delete(key);
}
function expire(r,now){
 for(const [key,u] of r.users)if(now-u.seen>=60000)remove(r,key,u);
 tidy(r.club,now);
}
function clean(now=Date.now()){
 for(const [key,r] of rooms){
  if(now-r.seen>ttl)rooms.delete(key);
  else expire(r,now);
 }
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
 r.last={pool:r.pool,me,started,skin:skinId(p.skin),look:r.players[me].actor.look,height:aimHeight(p.height),id:o.id,...start,angle:a,aimAngle:p.angle,slip,wear,speed,power:p.power,side:p.side,lift:p.lift,contact,drops,steps};
 r.aim=null;r.shots++;r.rev++;
 r.until=impact+Math.ceil(steps*1000*dt);
}
// The first pair can register at the centre, then two at each side table.
// Check the actual positions too: someone may have moved to another entrance.
const entrances=tables.flatMap((_,i)=>[0,1].map(side=>atTable(i,startPlace(side))));
function arrival(r,now){
 const taken=[];
 for(const v of r.users.values())if(v.actor)taken.push(v.actor);
 for(const [i,t] of r.tables.entries()){
  const a=t.aim||(t.last&&now-t.last.started<strokeEnd*1000?t.last:null);
  if(a)taken.push(atTable(i,engine(t).lineOfCue(a,a.angle,a.side,a.lift).stance));
 }
 const space=(x,y)=>{
  let d=Infinity;
  for(const p of taken)d=Math.min(d,(x-p.x)**2+(y-p.y)**2);
  return d;
 };
 // If the original guest left after the host moved, keep the second spot.
 if(taken.length===1&&space(entrances[1].x,entrances[1].y)>.85**2)return entrances[1];
 for(const [index,p] of entrances.entries()){
  if(r.tables[index>>1].players.length===2)continue;
  if(clear(p.x,p.y)&&space(p.x,p.y)>.85**2)return p;
 }
 // Spread spectators across the walkable aisles. A finer grid in a crowded
 // room avoids imposing a fixed number of arrival points or a guest cap.
 const step=Math.min(.82,4/Math.sqrt(taken.length));
 let best,clearance=-1;
 for(let y=-2.64;y<3.51;y+=step)for(let x=-6.55;x<6.56;x+=step){
  if(!clear(x,y))continue;
  const d=space(x,y);
  if(d<=clearance)continue;
  const target=tables.reduce((a,b)=>Math.abs(x-a)<Math.abs(x-b)?a:b);
  best={x,y,a:Math.atan2(-y,target-x),pitch:Math.atan2(.746,Math.hypot(x-target,y))};
  clearance=d;
 }
 return best;
}
function readActor(r,u,p,now){
 const occupied=new Set();
 for(const v of r.users.values())if(v!==u&&live(v,now)&&v.actor?.seat>=0)occupied.add(v.actor.seat);
 let data=p.actor;
 const prev=u.actor;
 if(prev&&p.op==='join'){
  const {x,y,a,pitch,seat}=prev;
  data={look:prev.look,skin:prev.skin,...data,x,y,a,pitch,seat,smoke:-1,drink:-1};
  u.carried=null;
  if(u.table?.players[u.table.turn]===u)u.table.aim=null;
 }
 if(prev&&!data)return;
 const origin=prev||(u.table?.pool?atTable(2,{...startPlace(u.id-1),x:u.id===1?-2.41:2.41,pitch:u.id===1?.4:.24}):arrival(r,now));
 if(!prev)data={...data,...origin};
 const pose=readWalk(data,origin,occupied,u.carried);
 if(pose.drink<0&&now>u.picked+1200)u.carried=null;
 u.actor={...pose,look:appearance(data?.look),skin:skinId(data?.skin),at:now};
}
function view(t,rev,now,joining){
 const joined=t.players.length===2;
 const peer=joined&&t.players.every(u=>live(u,now));
 return {pool:t.pool,placed:t.placed,state:t.state,wear:t.wear.slice(),players:t.players.map(u=>u.id),joined,peer,rev:t.rev,turn:t.turn,win:t.win,score:t.score,again:t.again,
  shots:t.shots,wait:Math.max(0,t.until-now),aim:peer?t.aim:null,
  ...(joining||t.rev!==rev?{q:t.q,last:t.last,...(now<t.until?{opening:t.opening}:{})}:{})};
}
function play(t,u,p,now){
 const me=t.players.indexOf(u),self=u.actor;
 const resting=self.seat>=0||self.drink>=0||self.act||self.y>5.5;
 const ready=t.players.length===2&&t.players.every(v=>live(v,now));
 if(p.op==='place'||p.op==='chalk'){
   check(p.rev===t.rev&&t.turn===me&&t.win===null&&now>=t.until,'Сейчас нельзя менять позицию');
   if(p.op==='chalk'){
     check(!resting||self.act?.kind==='chalk','Вернитесь к столу');
     t.wear[me]=0;
   }else{
     check(ready&&!resting&&movable(t),'Сейчас нельзя ставить биток');
     const b=cueFor(t,{id:0,angle:0,x:p.x,y:p.y});
     b.x=p.x;b.y=p.y;t.placed=true;t.aim=null;t.rev++;
   }
 }else if(p.op==='shoot'||p.op==='again'){
  check(p.rev===t.rev,'Позиция уже изменилась');
  check(ready,'Ждём соперника');
  check(now>=t.until,'Шары ещё движутся');
  if(p.op==='again'){
   check(t.win!==null);t.again[me]=true;
   if(t.again.every(Boolean))reset(t,1-t.first);
  }else{
   check(t.win===null&&me===t.turn,'Сейчас не ваш ход');
   check(!resting,'Вернитесь к столу');
   shoot(t,p,me);
  }
 }else if(p.op==='poll'&&p.rev===t.rev&&t.turn===me&&t.win===null&&now>=t.until){
  if(!p.aim||resting||!ready)t.aim=null;
  else{
   const b=cueFor(t,p.aim);
   const {side,lift}=p.aim;
   const valid=Number.isFinite(side)&&Number.isFinite(lift)&&hyp(side,lift)<=.500001;
   t.aim={pool:t.pool,side:valid?side:0,lift:valid?lift:0,skin:skinId(p.aim.skin),id:b.id,x:!movable(t)?b.x:p.aim.x,
     y:!movable(t)?b.y:p.aim.y,angle:p.aim.angle,close:!!p.aim.close,height:aimHeight(p.aim.height)};
  }
 }
}
function syncDarts(r,u,at){
 const set=r.club.dartSets.find(v=>v.id===u.id);
 const a=u.actor;
 if(set){
  a.seat=a.smoke=a.drink=-1;
  a.act=dartPose(set,at);
  if(u.table?.players[u.table.turn]===u)u.table.aim=null;
 }else if(a.act?.kind==='darts')delete a.act;
 return set;
}
function command(p){
 check(p&&typeof p.token==='string'&&/^[a-f0-9]{48}$/.test(p.token));
 const now=Date.now();
 let key=p.room;
 if(p.op==='create'){
  clean(now);check(rooms.size<300,'Все залы заняты');
  key=randomBytes(12).toString('hex');
  rooms.set(key,{users:new Map(),tables:tables.map((_,i)=>makeTable(i===2&&p.pool===true)),club:emptyClub(),next:1,seen:now,theme:themeId(p.theme)});
 }
 const r=rooms.get(key);
 check(r&&now-r.seen<=ttl,'Комната закрыта или не найдена');
 expire(r,now);
 const joining=p.op==='join'||p.op==='create';
 let u=r.users.get(p.token);
 if(!u&&joining){
  u={id:r.next++,table:null,picked:0,seen:now};
  r.users.set(p.token,u);
  // A pool invitation seats the opening pair at the east table.
  const east=r.tables[2];
  if(east.pool&&u.id<=2){
    u.table=east;east.players.push(u);
    if(east.players.length===2)reset(east,0);
  }
 }
 check(u,'Сеанс завершён · войди в зал снова');
 if(p.op==='leave'){
  remove(r,p.token,u);
  return {room:key};
 }
 readActor(r,u,p,now);
 r.seen=u.seen=now;
 const self=u.actor;
 const darts=syncDarts(r,u,now);
 if(darts)check(!['register','shoot'].includes(p.op),'Сначала верни дротики');
 let collected;
 switch(p.op){
  case 'register': {
   const t=Number.isInteger(p.table)&&r.tables[p.table];
   check(t&&tableDistance(self,p.table)<=1.17&&self.seat<0,'Подойди к выбранному столу');
   check(!u.table,'Ты уже за столом');
   check(t.players.length<2,'Оба места заняты');
   t.players.push(u);u.table=t;
   if(t.players.length===2)reset(t,0);
   break;
  }
  case 'withdraw': withdraw(u);break;
  case 'chalk':case 'place':case 'shoot':case 'again':
   check(u.table&&r.tables[p.table]===u.table,'Сначала зарегистрируйся за столом');
   play(u.table,u,p,now);break;
  case 'poll':
   if(p.theme==='day'||p.theme==='night')r.theme=p.theme;
   if(u.table&&u.table===r.tables[p.table])play(u.table,u,p,now);
   break;
  case 'join':case 'create':break;
  default:
   collected=useClub(r.club,now,u.id,self,p,barChoice(self));
   if(collected){u.carried=collected;u.picked=now}
   if(p.op==='takeDarts'||p.op==='dart'||p.op==='returnDarts')syncDarts(r,u,now);
 }
 const at=Date.now(),table=r.tables.indexOf(u.table);
 const actors=[];
 for(const v of r.users.values())if(u!==v&&live(v,at))actors.push({id:v.id,...v.actor});
 // Public player numbers are deliberately unrelated to authentication keys.
 return {chalked:p.op==='chalk',room:key,id:u.id,me:u.table?u.table.players.indexOf(u):-1,table,
  tables:r.tables.map((t,i)=>view(t,p.versions?.[i],at,joining||p.op==='register'&&i===table)),
  actors,club:r.club,theme:r.theme,now:at,
  ...(p.actor?.seat>=0&&self.seat!==p.actor.seat?{busySeat:p.actor.seat}:{}),
  ...(joining?{self}:{}),...(collected?{collected}:{})};
}
module.exports={command,rooms,clean,clearance,cushion};
