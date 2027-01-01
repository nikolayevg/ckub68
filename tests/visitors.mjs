import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Group,Mesh,PerspectiveCamera,ShaderMaterial} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {command,rooms,clean} from '../game.cjs';
import {nearTable} from '../club.cjs';
import {startPlace,clear,holdTime} from '../movement.cjs';
import {Room} from '../client/network.js';
import {GalleryTable} from '../client/tables.js';
import {Visitors} from '../client/scene.js';
import {Avatar,attachParts} from '../client/avatar.js';

// Exercise the real network decoder and three independent return mechanisms.
const script=readFileSync(new URL('../public/models.js',import.meta.url),'utf8');
const packed=JSON.parse(script.slice(script.indexOf('{'),script.lastIndexOf('}')+1));
function load(name){
  const glb=gunzipSync(Buffer.from(packed[name+'.glb'],'base64'));
  return new GLTFLoader().parseAsync(Uint8Array.from(glb).buffer,'');
}
const model=await load('Mechanisms');
const token=n=>String(n+1).padStart(48,'0');
let room;
function call(n,op,args={}){
  // Use the JSON boundary so a later server command cannot mutate a snapshot.
  return JSON.parse(JSON.stringify(command({op,room,token:token(n),...args})));
}
const join=n=>call(n,room?'join':'create',{actor:{...startPlace(n?1:0),look:{top:n%8}}});
const first=join(0);
room=first.room;
const arrivals=[first.self];
for(let n=1;n<64;n++){
  const {self,actors,me}=join(n);
  assert.equal(me,-1);
  assert.equal(actors.length,n);
  assert(clear(self.x,self.y));
  assert(arrivals.every(p=>Math.hypot(self.x-p.x,self.y-p.y)>.73),'separate arrivals');
  arrivals.push(self);
}
for(const i of [0,1]){
  for(const key of ['x','y','a','pitch'])assert.equal(arrivals[i][key],startPlace(i)[key]);
}
for(let i=0;i<6;i++){
  const table=i>>1;
  assert.equal(nearTable(arrivals[i]),table);
  assert.equal(call(i,'register',{table}).me,i%2);
}
assert.throws(()=>call(6,'register',{table:0,actor:{x:0,y:1.9}}),/заняты/);
console.log('PASS: 64 walkable, separate arrivals and the first six can register at three tables');

function spectator(n){
  const data=join(n);
  const client=new Room(token(n),data,{});
  const tables=data.tables.map((t,i)=>{
    const table=new GalleryTable(model,i);
    table.receive(t,data.now);
    return table;
  });
  return {client,tables,
    poll(){
      const versions=client.data.tables.map(t=>t.rev);
      const packet=call(n,'poll',{versions});
      client.receive(packet);
      tables.forEach((table,i)=>table.receive(packet.tables[i],packet.now));
      return packet;
    },
    frame(time,delta){
      const strokes=new Map();
      for(const table of tables)table.advance(time,delta,strokes);
      return client.sample(performance.now()*.001,delta,strokes);
    }
  };
}
const observer=spectator(7);
const original=Date.now;
let now=Date.now();
Date.now=()=>now;
try{
  const shots=[.19,0,.027].map((angle,table)=>({
    table,rev:observer.tables[table].rev,id:0,x:-.94,y:0,power:3+table,side:0,lift:0,angle
  }));
  for(const shot of shots)call(2*shot.table,'poll',{...shot,aim:{...shot,close:true}});
  observer.poll();
  const poses=observer.frame(now,.016);
  assert.equal(poses.peer,null);
  assert.deepEqual(poses.others.filter(p=>p.aim).map(p=>p.aim.table),[0,1,2]);
  // A foul, a dry break and a pocket, at the same instant. No spectators
  // should take the shooter's place or inherit a cue from a different game.
  for(const shot of shots)call(2*shot.table,'shoot',shot);
  const packet=observer.poll();
  assert.deepEqual(packet.tables.map(t=>t.score),[[0,1],[0,0],[1,0]]);
  assert(packet.tables.every(t=>t.shots===1&&t.opening&&t.wait>0));
  assert.equal(observer.client.allowed,false);
  now+=440;
  const frame=observer.frame(now,.44);
  for(const {table,power} of shots){
    const player=frame.others.find(p=>p.id===packet.tables[table].players[0]);
    assert.equal(player.aim.table,table);
    assert.equal(player.aim.power,power);
    assert.equal(player.aim.stroke,.44);
    assert.equal(player.look.top,table*2);
    assert(observer.tables[table].q[0].x>-.94);
  }
  assert.equal(new Set(observer.tables.map(t=>t.q[0].x)).size,3);
  assert(observer.poll().tables.every(t=>!t.q&&!t.opening),'unchanged versions omit snapshots');
  const late=spectator(64);
  for(const [i,t] of late.tables.entries())assert.deepEqual(t.q,observer.tables[i].q);
  now+=890;
  for(const view of [observer,late]){
    const {others}=view.frame(now,.89);
    assert(!others.some(p=>p.aim));
    assert.deepEqual(view.tables.map(t=>t.returns.items.size),[0,0,1]);
  }
  for(const n of [0,2,4,7]){
    const rejoined=call(n,'join');
    assert.equal(rejoined.id,n+1);
    assert.equal(rejoined.self.x,arrivals[n].x);
    assert.equal(rejoined.self.y,arrivals[n].y);
    assert.deepEqual(rejoined.self.look,arrivals[n].look);
    assert.equal(rejoined.table,n===7?-1:n>>1);
    assert(rejoined.tables.every(t=>t.opening&&t.wait>0));
  }
  call(2,'leave');
  observer.poll();
  assert.deepEqual(observer.tables.map(t=>!!t.run),[true,false,true]);
  assert.equal(observer.client.remotes.has(3),false);
  assert.equal(call(3,'poll').me,0);
  const replacement=join(2);
  assert.notEqual(replacement.id,3);
  assert.equal(call(2,'register',{table:1,actor:arrivals[2]}).me,1);
  now+=10500;
  observer.poll();
  observer.frame(now,10.5);
  assert(observer.tables.every(t=>!t.run));
  for(const i of [0,2])assert.deepEqual(observer.tables[i].q,packet.tables[i].q);
  assert.deepEqual(observer.tables.map(t=>t.returns.arrived),[0,0,1]);
  const hall=rooms.get(room);
  for(const n of [3,20,22])hall.users.get(token(n)).seen-=61000;
  clean(now);
  const end=observer.poll();
  assert.deepEqual(end.tables.map(t=>t.players.length),[2,1,2]);
  assert.deepEqual(end.tables.map(t=>t.shots),[1,0,1]);
  for(const n of [3,20,22])assert(!observer.client.remotes.has(n+1));
  console.log('PASS: simultaneous spectator replays, shot poses, mid-shot rejoin, independent returns, leave and timeout');
}finally{
  Date.now=original;
  rooms.delete(room);
}

// Turn through a crowd using the shipped rig. Hidden visitors still supply
// their world poses but have no meshes or mixer attached to the scene.
const [hall,player]=await Promise.all(['Hall','Player'].map(load));
attachParts(player.scene,'Player');
const root=new Group();
const eye=new PerspectiveCamera(55,1,.014,45);
eye.position.set(0,1.68,0);
const crowd=new Visitors(player.animations,root,()=>{
  const shadow=new Mesh(hall.scene.getObjectByName('ShadowDisc').geometry,
    new ShaderMaterial({uniforms:{amount:{value:1}}}));
  return new Avatar(player,hall.scene.getObjectByName('Cue'),shadow,m=>m);
});
let time=0;
const front={...arrivals[7],id:8,x:0,y:-3};
const rear={...arrivals[8],id:9,x:0,y:5.86};
const close={...arrivals[9],id:10,x:.1,y:-.04};
function draw(people,dir=-1,dt=1/60){
  const poses=[],actors=[];
  eye.lookAt(0,1.68,dir);
  eye.updateMatrixWorld(true);
  crowd.sample(people,dt,false,poses);
  crowd.update(actors,eye,time+=dt,dt);
  assert.equal(actors.length,root.children.length);
  assert.equal(poses.length,people.length);
  assert.deepEqual(poses.map(p=>p.id),people.map(p=>p.id));
  return actors;
}
const [rig]=draw([{...front,walking:true,forward:1,speed:2,smoke:3.26},rear,close]);
assert.equal(root.children.length,1);
assert(rig.puffs.some(p=>p.mesh.visible));
assert(rig.gaitWeights[0]>.99);
assert.equal(draw([rear,front,close],1)[0],rig);
assert(rig.gaitWeights.every(w=>w===0));
assert(rig.puffs.every(p=>!p.mesh.visible&&p.anchor==null));
assert(rig.body.getObjectByName('Top'+rear.look.top).visible);
const holding={...front,bar:5,kind:0,drink:holdTime,swirl:{phase:'hold',x:0,y:0,speed:0,sips:0}};
assert.equal(draw([holding,rear])[0],rig);
assert(rig.glass?.matrix);
assert.equal(draw([front,rear],1)[0],rig);
assert(!rig.glass);
draw([{...front,act:{kind:'darts',time:0,remaining:3}},rear]);
assert.equal(rig.heldDarts.length,3);
draw([front,rear],1);
assert.equal(rig.heldDarts.length,0);
const aiming={...rear,aim:{table:1,x:-.94,y:0,angle:0,side:0,lift:0}};
assert.equal(draw([aiming])[0],rig,'aiming stance may be on the other side of a table');
assert(rig.fit);
assert.equal(draw([front])[0],rig);
assert(!rig.fit&&!rig.lastAim&&!rig.actions.RailAim.enabled);
for(let i=0;i<20;i++){
  const alongEdge={...front,x:i%2?3.14:3.41};
  assert.equal(draw([alongEdge,rear,close])[0],rig);
  assert.equal(root.children.length,1);
}
assert.equal(draw([]).length,0);
assert.equal(crowd.guests.size,0);
assert.equal(crowd.free.length,1);
console.log('PASS: camera culling, nearby guests, reusing one rig across a turn, darts, glass and pose reset');
