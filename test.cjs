const {command:call,rooms:tables,clearance:space,cushion:railHit}=require('./game.cjs');
function ok(v,msg){if(!v)throw Error(msg)}
function deny(p){let bad=false;try{call(p)}catch{bad=true}ok(bad,'must reject '+p.op)}
const t='a'.repeat(48),u='b'.repeat(48);
const a=call({op:'create',token:t}),room=a.room,r=tables.get(room);
const shot={op:'shoot',token:t,room,id:0,x:-.94,y:0,angle:0,power:4,side:0,lift:0,rev:a.rev};
deny(shot);
const b=call({op:'join',room,token:u});
ok(b.me===1&&b.peer,'join');
deny({op:'join',room,token:'c'.repeat(48)});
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
deny(shot);deny({...shot,rev:c.rev,token:r.tokens[r.turn]});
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
