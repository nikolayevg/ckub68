const {command:api,rooms:tables,clearance:space,cushion:railHit}=require('./game.cjs');
function call(p){
 const d=api({table:0,versions:[p.rev],...p});
 const focus=d.tables?.[d.table];
 return {...focus,...d,actor:d.actors?.find(a=>a.id===focus?.players[1-d.me])};
}
function ok(v,msg){if(!v)throw Error(msg)}
function deny(p){let bad=false;try{call(p)}catch{bad=true}ok(bad,'must reject '+p.op)}
const t='a'.repeat(48),u='b'.repeat(48);
const a=call({op:'create',token:t}),room=a.room,r=tables.get(room).tables[0];
const shot={op:'shoot',token:t,room,id:0,x:-.94,y:0,angle:0,power:4,side:0,lift:0,rev:a.rev};
deny(shot);
ok(call({op:'join',room,token:u}).me===-1,'walk-in');
ok(call({op:'register',room,token:t}).me===0,'register first');
deny(shot);
const b=call({op:'register',room,token:u});
shot.rev=b.rev;
ok(b.me===1&&b.peer,'join');
ok(call({op:'join',room,token:'c'.repeat(48)}).me===-1,'guest');
deny({op:'register',room,token:'c'.repeat(48)});
deny({...shot,token:u});deny({...shot,id:1});deny({...shot,x:0});deny({...shot,side:.7});deny({...shot,power:6});
const before=JSON.stringify(r.q);
deny({...shot,x:-1.3,angle:Math.PI});
ok(JSON.stringify(r.q)===before,'invalid reach must not move ball');
call({op:'poll',token:t,room,rev:r.rev,aim:{...shot,skin:3,side:.24,lift:.1,close:true}});
const view=call({op:'poll',token:u,room,rev:r.rev}).aim;
ok(view.skin===3&&view.side===.24&&view.lift===.1,'cue appearance');
const c=call({...shot,skin:3});
ok(c.last.skin===3,'replay skin');
ok(c.last.contact&&c.shots===1&&c.wait>0,'break');
deny(shot);deny({...shot,rev:c.rev,token:[t,u][r.turn]});
r.until=0;
deny(shot);
const reconnect=call({op:'join',room,token:u});
ok(reconnect.rev===c.rev&&reconnect.me===1&&reconnect.q.length===16,'resume');
r.turn=0;r.score=[0,7];r.q.forEach((v,i)=>{v.dead=i>1;v.x=i?1:0;v.y=0});
const saved=r.q[1].x;r.q[1].x=0;r.q[1].y=-.12;
deny({...shot,rev:r.rev,angle:Math.PI/2});
r.q[1].x=saved;r.q[1].y=0;
const foul=call({...shot,rev:r.rev,angle:Math.PI/2,power:2});
ok(foul.last.drops===1&&!foul.last.contact&&foul.win===1&&!r.q[0].dead&&r.q[0].y===0,'scratch');
r.until=0;
const again={op:'again',token:u,room,rev:r.rev};
call(again);
const rematch=call({...again,token:t});
ok(rematch.turn===1&&rematch.shots===0&&rematch.win===null,'rematch');
r.shots=1;r.q.forEach((v,i)=>{v.dead=i>1;v.x=0;v.y=i?.65:.3});
const goal=call({...shot,rev:r.rev,token:u,angle:Math.PI/2,power:2});
ok(goal.last.contact&&goal.score[1]===1&&goal.turn===1,'pot');
console.log('PASS: break, seats, validation, turn, replay protection, reconnect, foul, win, rematch, pot');
const cueBall={x:-.9,y:0,id:0},obstacle={x:-1.1,y:.035,id:5};
function blocked(s=0,h=0){return space([cueBall,obstacle],cueBall,0,s,h)}
ok(blocked()?.ball===5&&!blocked(-.5)&&!blocked(0,.5),'taper, side, height');
obstacle.dead=true;ok(!blocked(),'pocketed ball');
Object.assign(obstacle,{x:-.81,y:0,dead:false});ok(!blocked(),'in front');
const railPart={x:.042,X:1.72,y:.8875,Y:.8875};
function bounce(x,speed){
 const b={x,y:.8875-.030,u:0,v:speed,i:0,j:0,k:0,banks:0};
 railHit(b,railPart);
 return [.8875-b.y,b.v]
}
function near(a,b){return Math.abs(a-b)<1e-8}
const hard=bounce(.042,8),slow=bounce(.042,1.35),mid=bounce(.6,8);
ok(near(hard[0],.0315)&&hard[1]<0&&Math.abs(hard[1])<8,'strong jaw');
ok(near(slow[0],.034)&&near(mid[0],.034)&&near(mid[1],-6.32),'slow jaw and rigid rail');
console.log('PASS: cue, obstruction, spin, skin, soft jaws and rails');

const assert=require('node:assert/strict');
const {step,copyBalls,strike,dt,slipAngle,dryTip}=require('./physics.cjs');
const {startPlace,readWalk,walkSpeed,walk,clear,seats,barSpots,seatChoice,barChoice,holdTime}=require('./movement.cjs');
const {appearance,finishFor}=require('./profiles.cjs');
const {clean}=require('./game.cjs');
assert.deepEqual(rematch.wear,[0,0]);
assert.deepEqual(goal.wear,[0,1]);
assert(near(bounce(.042,2)[0],.034)&&near(bounce(.042,5)[0],.03275));
assert(near(bounce(.046,8)[0],.03275)&&near(bounce(.042,8)[1],-5.96));
const high={power:5,side:0,lift:.5};
const noDraw=()=>{throw Error('safe strokes must not draw a sample')};
assert.equal(slipAngle(6,{...high,power:1.99},noDraw),0);
assert.equal(slipAngle(2,high,noDraw),0);
assert(slipAngle(6,{...high,power:2},()=>0)<0);
assert.equal(slipAngle(6,{...high,lift:0},()=>.15),0);
assert.equal(slipAngle(6,{...high,power:2},()=>.15),0);
assert(slipAngle(6,high,()=>.15)<0);
assert.equal(slipAngle(6,high,()=>.7),0);
assert.equal(goal.q[1].pocket,3);
assert(Number.isFinite(goal.q[1].potted));
const pose=startPlace();
assert(clear(pose.x,pose.y));
const safe=readWalk({x:0,y:0,a:NaN,walking:true,smoke:1e6},pose);
assert.equal(safe.x,pose.x);
assert.equal(safe.smoke,-1);
assert.equal(safe.walking,false);
for(const [direction,previous] of [[1,1.64],[-1,1.33],[0,1.16]]){
 for(const slow of [false,true]){
  const speed=walkSpeed(direction,slow);
  assert(near(speed,previous*1.5*(slow?.44:1)));
  assert.equal(readWalk({...pose,walking:true,speed},pose).speed,speed);
 }
}
assert.equal(readWalk({...pose,walking:true,speed:100},pose).speed,walkSpeed(1));
const walker={...pose};
for(let n=0;n<100;n++)walk(walker,.016,.005);
assert(clear(walker.x,walker.y)&&walker.x< -2.2&&walker.y>.49);
const styled=appearance({hair:3,face:2,top:2,shaft:1,metal:4,glasses:-1,beard:10});
assert.equal(styled.glasses,0);
assert.equal(styled.beard,0);
assert.equal(finishFor(2,styled)[0],finishFor(0,appearance())[0]);
assert.equal(finishFor(2,styled)[4],finishFor(3,appearance())[4]);
const p1='1'.repeat(48),p2='2'.repeat(48);
const duel=call({op:'create',token:p1,theme:'day'});
const owner={room:duel.room,token:p1},guest={room:duel.room,token:p2};
const joined=call({op:'join',...guest});
assert.equal(joined.theme,'day');
call({op:'register',...owner});
duel.rev=call({op:'register',...guest}).rev;
const actor={...pose,walking:true,speed:walkSpeed(0),left:1,forward:0,smoke:1.24,look:styled,skin:3};
const command={op:'poll',rev:duel.rev,...owner,actor,theme:'night'};
call(command);
const seen=call({...guest,op:'poll',rev:duel.rev});
assert.equal(seen.theme,'night');
assert.equal(seen.actor.left,1);
assert(near(seen.actor.speed,1.74));
assert.equal(seen.actor.skin,3);
assert.equal(seen.actor.smoke,1.24);
assert.deepEqual(seen.actor.look,styled);
assert(!('q' in seen));
// Each cushion can be reached from a walkable position, including the
// middle one across the coffee table. Stools leave five standing spaces.
assert.equal(seats.length,18);
assert.equal(seats.filter(s=>s.bar>=0).length,6);
assert.equal(barSpots.filter(s=>s.standing).length,5);
assert.equal(seatChoice(pose),-1);
assert.equal(barChoice(pose),-1);
for(const [id,s] of seats.entries()){
 const p={...pose,x:s.x,y:s.bar>=0?-2.68:Math.sign(s.y)*3.35,a:s.bar>=0?-Math.PI/2:-s.a};
 assert(clear(p.x,p.y),'blocked approach to seat '+id);
 assert.equal(seatChoice(p),id);
 assert.notEqual(seatChoice(p,id),id);
 const seated=readWalk({...p,seat:id,walking:true,drink:1},pose,new Set(),s.bar>=0?{spot:s.bar,kind:0}:null);
 assert.equal(seated.seat,id);
 assert(!seated.walking);
 assert.equal(seated.bar,s.bar);
 assert.equal(seated.drink,s.bar>=0?1:-1);
}
for(const [id,s] of barSpots.entries()){
 if(!s.standing)continue;
 const p={...pose,x:s.x,y:s.y};
 assert(clear(p.x,p.y));
 assert.equal(barChoice(p),id);
 assert.equal(readWalk({...p,drink:holdTime},pose).bar,-1);
 assert.equal(readWalk({...p,drink:holdTime},pose,new Set(),{spot:id,kind:0}).bar,id);
}
for(const seat of [-5,NaN,'0',18,null,[],0,1.25]){
 const far=readWalk({...pose,seat,drink:1,bar:0},pose);
 assert.equal(far.seat,-1);
 assert.equal(far.drink,-1);
}
const stool={...actor,x:seats[0].x,y:-2.7,seat:0,drink:holdTime,bar:0,
 swirl:{phase:'hold',x:.41,y:-.39,angle:2.81,speed:7.8,sips:1}};
call({...owner,op:'order',actor:{...stool,drink:-1},kind:0});
deny({...owner,op:'collect',actor:stool});
tables.get(duel.room).club.orders[0].start-=8000;
assert.equal(call({...owner,op:'collect',actor:stool}).collected.spot,0);
call({...command,actor:stool,aim:shot});
const conflict=call({...command,...guest,actor:stool});
assert.equal(conflict.busySeat,0);
assert.equal(conflict.actor.seat,0);
assert.equal(conflict.actor.smoke,-1);
assert.equal(conflict.aim,null);
assert.deepEqual(conflict.actor.swirl,stool.swirl);
deny({...shot,...owner,actor:stool,rev:duel.rev});
const resumed=call({...owner,op:'join'});
assert.equal(resumed.self.seat,0);
assert.equal(resumed.self.drink,-1);
call({...command,actor});
assert.equal(call({...command,...guest,actor:stool}).busySeat,undefined);
call({...guest,op:'leave'});
assert.equal(call({...command,actor:stool}).busySeat,undefined);
assert.equal(call({...guest,op:'join'}).self.seat,-1);
const counter={...stool,seat:-1,x:0,y:-3.31,bar:5};
call({...command,actor:counter});
assert.equal(call({...command,...guest,actor:counter}).actors[0].drink,-1);
call({...owner,op:'order',actor:counter,kind:1});
deny({...guest,op:'order',actor:counter,kind:0});
call({...owner,op:'cancel'});
call({...guest,op:'register',actor:startPlace(1)});
duel.rev=call({...owner,op:'poll'}).rev;
const clamped=readWalk({...counter,swirl:{x:Infinity,y:-20,sips:46,speed:-600,angle:NaN}},pose,new Set(),{spot:5,kind:0});
assert.deepEqual(clamped.swirl,{phase:'hold',x:0,y:-1,sips:3,speed:-10.6,angle:0});
console.log('PASS: 18 separate seats, bar proximity, drink ownership, release and recovery');
const game=tables.get(duel.room).tables[0];
game.wear=[4,3];
const chalk={...owner,op:'chalk',rev:duel.rev,actor};
deny({...chalk,...guest});
deny({...chalk,rev:0});
assert.deepEqual(call(chalk).wear,[0,3]);
game.wear[0]=dryTip;
const rand=Math.random;
let match;
try{
 Math.random=()=>.01;
 match=call({...shot,...owner,actor,rev:duel.rev,skin:3,wear:0,slip:0});
}finally{Math.random=rand}
assert(match.last.slip<0);
assert.equal(match.last.angle,match.last.aimAngle+match.last.slip);
assert.deepEqual(match.wear,[dryTip,3]);
deny({...chalk,rev:match.rev});
console.log('PASS: chalk permissions, safe power, spin, forced server slip and dry cap');
const active=call({...guest,op:'join'});
assert(active.opening&&active.wait>0);
assert.deepEqual(active.wear,match.wear);
assert.equal(active.last.angle,match.last.angle);
assert.deepEqual(match.last.look,styled);
const replica=copyBalls(active.opening),hit=match.last;
const source=replica.find(o=>o.id===hit.id);
strike(source,hit.angle,hit.speed,hit.side,hit.lift);
for(let n=0;n<hit.steps;n++)step(replica);
assert(dt*hit.steps>0);
for(const o of replica){
 const expected=match.q.find(b=>b.id===o.id);
 assert.equal(o.x,expected.x);
 assert.equal(o.y,expected.y);
 assert.deepEqual(o.orientation,expected.orientation);
 assert(Math.abs(Math.hypot(...o.orientation)-1)<1e-8);
}
call({...guest,op:'leave'});
assert(!call({...owner,op:'poll',rev:match.rev}).peer);
call({...owner,op:'leave'});
assert.equal(call({...guest,op:'join'}).me,-1);
clean(Date.now()+2*60*60*1000+1000);
assert(!tables.has(duel.room));
console.log('PASS: appearance, walk constraints, theme, pocket paths, mid-shot replay, room retention');
