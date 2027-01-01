'use strict';
const assert=require('node:assert/strict');
const rules=require('../eight.cjs'),{eight:p}=require('../physics.cjs');
const {command,rooms}=require('../game.cjs');
const q=p.rack();
assert.equal(q[5].id,8);
assert.notEqual(rules.group(q[11].id),rules.group(q[15].id));
const st=rules.initial();
function result(first,drops=[],rails=[],opening=false){
 const e=rules.events(q,st,opening);
 for(const id of drops)q.find(b=>b.id===id).dead=true;
 rules.finish(q,st,{...e,first,drops,rails:new Set(rails)});
}
result(1,[8],[],true);
assert.equal(st.win,null);assert(!q[5].dead);assert.deepEqual(st.groups,[0,0]);
result(1,[1]);assert.deepEqual(st.groups,[1,2]);assert.equal(st.turn,0);
result(9,[0]);assert(st.hand&&!q[0].dead);assert.equal(st.turn,1);
result(10,[],[10]);assert(!st.hand);assert.equal(st.turn,0);
result(2,[8]);assert.equal(st.win,1);
st.win=null;q[5].dead=false;
for(const b of q)if(rules.group(b.id)===1)b.dead=true;
result(8,[8]);assert.equal(st.win,0);
console.log('PASS: break respot, assignment, scratch, rail, early and winning eight');
for(const pool of [true,false]){
 const token='a'.repeat(48),guest='b'.repeat(48);
 const table=pool?2:0;
 const {room}=command({op:'create',token,pool});
 command({op:'join',token:guest,room});
 if(!pool)for(const who of [token,guest])command({op:'register',token:who,room,table});
 const rev=rooms.get(room).tables[table].rev;
 const play=p=>command({...p,table}).tables[table];
 const set={op:'place',token,room,rev,x:-1,y:.14};
 assert.throws(()=>play({...set,token:guest}));
 assert.throws(()=>play({...set,x:0}));
 const d=play(set);
 assert.equal(d.q[0].y,.14);assert.equal(d.shots,0);
 assert.throws(()=>play(set));
 assert.equal(play({op:'poll',token:guest,room,rev}).q[0].y,.14);
 if(pool){
  const shot={op:'shoot',room,token,rev:d.rev,id:0,x:-1,y:.14,power:1,angle:0,side:0,lift:0};
  assert.throws(()=>play({...shot,id:1}));
  const r=play(shot);
  assert(r.state.hand&&r.turn===1);
  assert.throws(()=>play({...shot,rev:r.rev}));
  const t=rooms.get(room).tables[table];t.until=0;
  const place={...set,rev:r.rev,token:guest};
  assert.throws(()=>play({...place,x:t.q[1].x,y:t.q[1].y}));
  assert.equal(play({...place,x:.2}).q[0].x,.2);
 }
}
console.log('PASS: placement for both games, wrong actor, home limits, stale revision, white only and ball in hand');

{
 const [host,guest,a,b]=['1','2','3','4'].map(x=>x.repeat(48));
 const {room}=command({op:'create',token:host,pool:true});
 const request=(token,op,p={})=>command({token,room,op,...p});
 assert.equal(request(guest,'join').table,2);
 for(const token of [a,b]){
   assert.equal(request(token,'join').table,-1);
   request(token,'register',{table:0,actor:{x:token===a?-2.95:2.804,y:0,a:0,pitch:.3}});
 }
 const desks=rooms.get(room).tables;
 assert.deepEqual(desks.map(t=>t.pool),[false,false,true]);
 const shot={id:0,power:1,angle:0,side:0,lift:0,y:0,x:-.94};
 assert.throws(()=>request(host,'shoot',{...shot,table:0,rev:desks[0].rev}));
 for(const [table,token] of [[2,host],[0,a]])request(token,'shoot',{...shot,table,rev:desks[table].rev});
 const views=request(guest,'poll').tables;
 assert.deepEqual(views.map(t=>t.shots),[1,0,1]);
 assert.equal(views[0].state,null);
 assert(views[2].state.hand);
 assert.deepEqual(views.map(t=>t.wear[0]),[1,0,1]);
 console.log('PASS: mixed room, concurrent pyramid and eight-ball, isolated rules and wear');
}
