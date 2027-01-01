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
 const {room,rev}=command({op:'create',token,pool});
 command({op:'join',token:guest,room});
 const set={op:'place',token,room,rev,x:-1,y:.14};
 assert.throws(()=>command({...set,token:guest}));
 assert.throws(()=>command({...set,x:0}));
 const d=command(set);
 assert.equal(d.q[0].y,.14);assert.equal(d.shots,0);
 assert.throws(()=>command(set));
 assert.equal(command({op:'poll',token:guest,room,rev}).q[0].y,.14);
 if(pool){
  const shot={op:'shoot',room,token,rev:d.rev,id:0,x:-1,y:.14,power:1,angle:0,side:0,lift:0};
  assert.throws(()=>command({...shot,id:1}));
  const r=command(shot);
  assert(r.state.hand&&r.turn===1);
  assert.throws(()=>command({...shot,rev:r.rev}));
  const t=rooms.get(room);t.until=0;
  const place={...set,rev:r.rev,token:guest};
  assert.throws(()=>command({...place,x:t.q[1].x,y:t.q[1].y}));
  assert.equal(command({...place,x:.2}).q[0].x,.2);
 }
}
console.log('PASS: placement for both games, wrong actor, home limits, stale revision, white only and ball in hand');
