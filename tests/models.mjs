import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Matrix4,Mesh,PerspectiveCamera,ShaderMaterial,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Avatar,BED,attachParts,cueFrame} from '../client/avatar.js';
import {BallReturn} from '../client/returns.js';
import {BallPrint} from '../client/ball-print.js';
import {Air} from '../client/air.js';
import {Club,gameView} from '../client/scene.js';
import {Graphics} from '../client/graphics.js';
import {Bar,LoungeMotion} from '../client/lounge.js';
import {DrinkMotion} from '../client/drink.js';
import {startPlace,walkSpeed,seats,holdTime} from '../movement.cjs';
import {appearance,options} from '../profiles.cjs';
import {A,B,R,ball,clearance,contactTime,holes,lineOfCue,railHeight,railWidth,step,strike,strokeEnd} from '../physics.cjs';

// Exercise exactly the shipped GLBs, including a clean checkout with no Blender intermediates.
const packed=readFileSync(new URL('../public/models.js',import.meta.url),'utf8');
const models=JSON.parse(packed.slice(packed.indexOf('{'),packed.lastIndexOf('}')+1));
const load=name=>new GLTFLoader().parseAsync(Uint8Array.from(gunzipSync(Buffer.from(models[name+'.glb'],'base64'))).buffer,'');
const [hall,player,mechanism]=await Promise.all(['Hall','Player','Mechanisms'].map(load));
for(const key of ['Day.jpg','Night.jpg'])assert(Buffer.from(models[key],'base64').length>100000);
assert.notEqual(models['Day.jpg'],models['Night.jpg']);
for(const node of ['MatchTable','Shades','Gallery','Cue','Ball00','Ball15'])assert(hall.scene.getObjectByName(node));

function vertices(name,material){
  const found=new Set();
  player.scene.getObjectByName(name).traverse(child=>{
    if(!child.isMesh||child.material.name!==material)return;
    const pos=child.geometry.getAttribute('position');
    for(let i=0;i<pos.count;i++){
      const v=new Vector3().fromBufferAttribute(pos,i);
      found.add(v.toArray().map(n=>Math.round(n*1e5)).join('/'));
    }
  });
  return found;
}
for(const i of options.face.keys()){
  const face=vertices('Portrait'+i,'Skin');
  for(const k of options.hair.keys()){
    const cap=vertices('Haircut'+k,'HairFade');
    const seam=[...cap].filter(point=>face.has(point));
    assert.equal(seam.length,32,'head / hair seam '+i+'/'+k);
  }
}
attachParts(player.scene,'Player');
const shadow=new Mesh(hall.scene.getObjectByName('ShadowDisc').geometry,
  new ShaderMaterial({uniforms:{amount:{value:1}}}));
const avatar=new Avatar(player,hall.scene.getObjectByName('Cue'),shadow,m=>m);
const cap=avatar.cue.getObjectByProperty('material',avatar.materials.Chalk);
assert.equal(cap.geometry.type,'LatheGeometry');
cap.geometry.computeBoundingBox();
assert(Math.abs(cap.geometry.boundingBox.min.y)<1e-8&&Math.abs(cap.geometry.boundingBox.max.y-.005)<1e-8);
assert(avatar.cue.getObjectByName('SplicesCueButt').geometry.index.count>1000);
const initialChalk=avatar.materials.Chalk.map;
const base={x:0,y:0,a:Math.PI/2,pitch:0,look:appearance(),skin:0,smoke:-1};
const b=avatar.bones;
const at=name=>b[name].getWorldPosition(new Vector3());
const update=(p,delta=1/60)=>avatar.update(p,.14,delta,{snap:true});
update({...base,wear:6});
assert.notEqual(initialChalk,avatar.materials.Chalk.map);
update(base);
assert.equal(initialChalk,avatar.materials.Chalk.map);
for(let i=0;i<8;i++){
  const left=Math.sin(i*Math.PI/4),forward=Math.cos(i*Math.PI/4);
  const speed=walkSpeed(Math.abs(forward)<.001?0:forward);
  const halfStride=2*(.327-.156*Math.abs(left))/speed;
  const p={...base,walking:true,speed,forward,left};
  for(let n=0;n<45;n++)update(p);
  for(const smoke of [-1,1.3]){
    avatar.stride=0;
    update({...p,smoke},.001);
    const start=at('LeftFoot');
    update({...p,smoke},halfStride-.002);
    const planted=start.sub(at('LeftFoot'));
    assert(planted.dot(new Vector3(left,0,forward))>.29,'wrong planted step '+i+' / '+smoke);
    assert(Math.abs(planted.length()-speed*halfStride)<.02,'foot slid at game speed '+i);
    assert(Math.abs(at('RightFoot').y-.106)<.01,'foot must land');
    const axis=new Vector3(0,1,0).applyQuaternion(avatar.cue.quaternion);
    const palm=b.RightHand.localToWorld(new Vector3(0,-.077,.002));
    assert(palm.sub(avatar.cue.position).cross(axis).length()<1e-5,'carried cue left the palm');
    assert(avatar.cue.position.y+axis.y*1.6>=.0259,'butt below floor');
    if(smoke>0){
      assert(avatar.actions.Smoke.enabled);
      assert(at('LeftHand').y>1.3);
    }
  }
}
assert(Math.abs(avatar.actions.Stroke.getClip().duration-strokeEnd)<1e-5);
for(const [x,y,angle] of [[-.94075,0,0],[-1.69,0,0],[-.54,0,0],[.8,0,Math.PI],[0,.12,-Math.PI/2],[0,0,.92],[-1.08,.833,.94],[-1.38,.814,1.172],[-1.74,.51,1.38]]){
  for(const [side,lift] of [[0,0],[.5,0],[0,.5],[0,-.5]]){
    for(const stroke of [0,7/30,contactTime,11/30,strokeEnd]){
      const aim={x,y,id:0,angle,height:.165,lift,side,stroke};
      update({...base,aim});
      if(clearance([],aim,angle,side,lift)){
        assert.equal(avatar.aimWeight,0,'impossible reach should keep the player standing');
        continue;
      }
      const frame=cueFrame(aim,b.DrawControl.position.z);
      assert(at('LeftHand').distanceTo(frame.bridge)<.0001,'bridge detached '+JSON.stringify(aim));
      assert(at('RightHand').distanceTo(frame.grip)<.0001,'grip detached');
      assert(avatar.cue.position.distanceTo(frame.tip)<.0001,'misaligned tip');
      if(stroke===contactTime)assert(Math.abs(b.DrawControl.position.z)<1e-5,'contact keyframe');
      for(const foot of ['LeftFoot','RightFoot'])assert(Math.abs(at(foot).y-.106)<.001);
      if(angle===0&&x===-.94075){
        assert(at('LeftKnee').x<-2.15);
        assert(at('LeftFore').y>.987);
      }
    }
  }
}
// Check the actual transformed GLB vertices, including weighted skin, rather
// than just bone centres. The edge of the cushion extends 1 mm over the bed.
const point=new Vector3();
const part=name=>avatar.body.getObjectByName(name);
function aboveTable(object,aim){
  object.traverseVisible(mesh=>{
    if(!mesh.isMesh)return;
    for(let i=0;i<mesh.geometry.attributes.position.count;i++){
      mesh.getVertexPosition(i,point).applyMatrix4(mesh.matrixWorld);
      const gap=Math.min(A-Math.abs(point.x),B-Math.abs(point.z));
      if(gap < -railWidth-.002)continue;
      const top=BED+(gap<=.001?railHeight:0);
      if(!(point.y>=top-.0001))assert.fail(object.name+' crossed the table at '+point.toArray()+' '+JSON.stringify(aim));
    }
  });
}
function checkPose(aim,top,aimed){
  avatar.group.updateMatrixWorld(true);
  for(const name of ['RestHand','BridgeHand','Wristwatch','Grip','CuffLeft'+top,'CuffRight'+top,
    'SleeveLeft'+top,'SleeveRight'+top])aboveTable(part(name),aim);
  aboveTable(avatar.cue,aim);
  const axis=new Vector3(0,1,0).applyQuaternion(avatar.cue.quaternion);
  const distance=p=>p.sub(avatar.cue.position).cross(axis).length();
  assert(distance(b.RightHand.localToWorld(new Vector3(0,-.077,.002)))<.0001,'back hand lost the cue');
  if(aimed){
    assert(distance(b.LeftHand.localToWorld(new Vector3(.027,-.081,.037)))<.0001,'bridge lost the cue');
    const tip=avatar.cue.position.clone().sub(new Vector3(aim.x,BED+R,aim.y));
    if(aim.stroke===contactTime){
      assert(Math.abs(tip.length()-R)<.0001,'tip missed the ball');
      const across=new Vector3(-Math.sin(aim.angle),0,Math.cos(aim.angle));
      assert(Math.abs(tip.dot(across)-aim.side*R)<.0001,'sidespin offset changed');
      assert(Math.abs(tip.dot(axis.clone().cross(across))-aim.lift*R)<.0001,'vertical spin offset changed');
    }
  }
}
assert.equal(part('Wristwatch').parent,b.LeftFore);
const bridge=part('BridgeHand');
assert(bridge.isSkinnedMesh);
assert(bridge.skeleton.bones.includes(b.LeftHand)&&bridge.skeleton.bones.includes(b.LeftFore));
const weights=bridge.geometry.attributes.skinWeight;
let blended=0;
for(let i=0;i<weights.count;i++)if(weights.getY(i)>.001)blended++;
assert(blended>=60,'missing flexible wrist rings');
const positions=[
  [-A+R,0,0],[-1.49,0,0],[-1.69,.2,.04],[-1.55,-.835,.14],[.5,-B+R,Math.PI/2],
  [-1.74,.51,1.38],[A-R,0,Math.PI],[-.65,B-R,-Math.PI/2],[-1.08,.833,.94]
];
let checked=0;
for(const top of options.top.keys()){
  const look={...base.look,top};
  for(const [x,y,angle] of positions){
    for(const [side,lift] of [[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]]){
      const aim={x,y,angle,id:0,side,lift,height:.165};
      if(clearance([],aim,angle,side,lift))continue;
      for(const stroke of [0,7/30,contactTime,11/30,strokeEnd]){
        aim.stroke=stroke;
        update({...base,aim,look});
        checkPose(aim,top,true);
        checked++;
      }
    }
  }
}
assert(checked>=600);
for(const [x,y,angle,side,lift] of [
  [-.94075,0,0,0,0],[-A+R,0,0,0,-.5],[-1.55,-.835,.14,0,0],
  [-1.23657,-.8535,5.30148,.09539,-.49082],[1.741,-.22411,4.25939,.3813,-.32343],
  [.60564,-.04527,3.99774,-.49824,-.04186]
]){
  const aim={x,y,angle,id:0,side,lift,height:.165};
  const {stance}=lineOfCue(aim,angle,side,lift);
  const start={...base,x:angle===0?-2.95:stance.x,y:stance.y,a:angle};
  update(start);
  for(let i=0;i<80;i++){
    const targeting=i<50;
    aim.stroke=i>=28?(i-28)/30:undefined;
    avatar.update(targeting?{...start,aim}:start,i/60,1/60);
    checkPose(aim,0,targeting&&i>=27);
  }
  // Immediate fire must contact the sphere on the same simulation tick
  // even when a normal transition would still be moving into position.
  for(const hz of [30,60,144]){
    update(start);
    for(let i=0;i<=Math.ceil(hz*contactTime);i++){
      aim.stroke=Math.min(i/hz,contactTime);
      avatar.update({...start,aim},aim.stroke,1/hz);
      checkPose(aim,0,aim.stroke>=contactTime-2/30);
    }
  }
}
console.log('PASS: flexible wrist, watch, four outfits, rail clearance, spin offsets, draw and transitions');

// The first-person camera must see a connected avatar at the downward
// limit. Check both the cigarette and the exhaled smoke in camera space.
const eyes=new PerspectiveCamera(55,16/9,.014,45);
for(const pitch of [-1.05,-.74,0,.355,.82,1.39]){
  const p={...base,...startPlace(),pitch};
  const view=gameView(p,eyes.aspect,false);
  const {x,h,y,a,fov}=view;
  eyes.position.set(x,h,y);
  eyes.fov=fov;
  eyes.lookAt(x+Math.cos(a)*Math.cos(pitch),h-Math.sin(pitch),y+Math.sin(a)*Math.cos(pitch));
  eyes.updateProjectionMatrix();
  eyes.updateMatrixWorld(true);
  const first=smoke=>avatar.update({...p,smoke},.43,1/60,{first:true,snap:true});
  first(-1);
  for(const name of ['SleeveLeft0','CuffLeft0','RestHand','SleeveRight0','CuffRight0',
    'Grip','Top0','Waist','ThighRight0','LegRight0','ShoeRight0'])assert(part(name).visible,name+' hidden in first person');
  assert(!part('Portrait0').visible&&!part('Haircut0').visible);
  for(const walking of [false,true]){
    Object.assign(p,{walking,left:1,forward:0,speed:walkSpeed(0)});
    first(1.36);
    assert(part('Cigarette').visible&&!part('RestHand').visible);
    const ember=b.LeftHand.localToWorld(new Vector3(.061,-.132,.024)).project(eyes);
    assert(ember.z<1&&Math.abs(ember.x)<.8&&ember.y<-.1&&ember.y>-.95,'cigarette outside view '+pitch);
    first(2.65);
    assert(avatar.puffs.some(t=>{
      const center=at(t.name).project(eyes);
      return t.mesh.visible&&center.z<1&&Math.abs(center.x)<.95&&Math.abs(center.y)<.95;
    }),'invisible smoke '+pitch);
    first(-1);
    assert(avatar.puffs.every(t=>!t.mesh.visible)&&part('RestHand').visible);
  }
}
console.log('PASS: first-person body, walking and stationary smoking, look up/down, cancellation');

const lounge=new LoungeMotion(player.animations);
const drinks=new Bar(hall.scene,m=>m,player.animations);
const glass=new DrinkMotion();
const matrixAt=(name,id)=>{
  const m=new Matrix4();
  drinks.pieces.find(p=>p.name===name).mesh.getMatrixAt(id,m);
  return m;
};
for(const [id,seat] of seats.entries()){
  const stool=seat.bar>=0;
  for(const smoke of [-1,1.31]){
    const p=lounge.sample({...base,seat:id,a:seat.a,smoke},.02,true);
    update(p);
    assert(Math.abs(at('Hips').y-(stool?.968:.672))<.001);
    for(const foot of ['LeftFoot','RightFoot'])assert(Math.abs(at(foot).y-(stool?.431:.1))<.002);
    assert.equal(part('Cigarette').visible,smoke>0);
    assert(Math.abs(gameView(p,1.6,false).h-1.68-p.eyeOffset)<1e-5);
    assert(Math.abs(avatar.body.position.z-seat.y)<1e-6);
  }
}
for(const first of [false,true])for(const direction of [1,-1]){
  glass.take(4);
  for(let n=0;n<100;n++)glass.step(1/60);
  assert.equal(glass.time,holdTime);
  const initial=[],travel=[0,0];
  for(let n=0;n<150;n++){
    if(n<86)glass.move(15*Math.cos(n*.19),direction*15*Math.sin(n*.19),78);
    glass.step(1/60);
    const p=lounge.sample({...base,seat:2,a:-Math.PI/2,pitch:.72,...glass.pose()},1/60,true);
    avatar.update(p,n/60,1/60,{first,snap:true});
    assert(part('GlassHand').visible&&!part('RestHand').visible);
    drinks.update([avatar]);
    // Measure both GPU instances in the moving glass's frame. The hand
    // alone moving with the mouse would otherwise also pass this test.
    const inv=matrixAt('Tumbler',4).invert();
    const grip=b.LeftHand.localToWorld(new Vector3(-.071,-.092,.009)).applyMatrix4(inv);
    assert(grip.length()<1e-5);
    for(let i=0;i<2;i++){
      const local=new Vector3().setFromMatrixPosition(matrixAt('IceCube'+i,4)).applyMatrix4(inv);
      assert(Math.hypot(local.x,local.z)<.022&&local.y>-.005&&local.y<.03);
      if(!n)initial[i]=local;
      if(n>86)travel[i]=Math.max(travel[i],initial[i].distanceTo(local));
    }
    if(n===85)assert(glass.speed*direction>4);
  }
  assert(travel.every(n=>n>.031),'ice stuck in the glass');
  glass.sip();
  for(let n=0;n<110;n++)glass.step(1/60);
  assert.equal(glass.sips,1);
  assert.equal(glass.phase,'hold');
  glass.put();
  for(let n=0;n<65;n++)glass.step(1/60);
  assert.equal(glass.index,-1);
}
drinks.update([]);
assert.equal(drinks.active.size,0);
console.log('PASS: seated feet and smoking, glass grip, both ice instances orbit and coast in both directions');

const air=new Air(mechanism);
air.update(.2,false,false);
assert.equal(air.swarms.length,2);
assert(air.swarms[0].count>=60);
const before=air.swarms[0].instanceMatrix.array.slice();
air.update(2,false,false);
assert.notDeepEqual(air.swarms[0].instanceMatrix.array,before);
air.update(3,true,false);
assert(!air.swarms[0].visible&&air.dust[0].mesh.visible);
console.log('PASS: exported Blender assets, hair seams, 8 gaits with and without smoking, cue IK, day/night motion');

// Reproduce the old hitch: during the follow-through the cue's preview
// location used to win over a ball that was already moving in the simulation.
const ballModels=Array.from({length:16},(_,id)=>{
  const obj=hall.scene.getObjectByName('Ball'+String(id).padStart(2,'0'));
  const digit=obj.children.find(child=>child.material.name==='PipDigit');
  if(id){
    const box=digit.geometry.boundingBox;
    assert(box.min.y<-.03&&box.max.y>.03,'number needs both poles');
    assert(box.max.z-box.min.z>.017,'number too small to read');
  }else assert(!digit);
  const print=new BallPrint(obj,id,null,{material:m=>m});
  const shade=shadow.clone();
  shade.material=shadow.material.clone();
  return {print,ball:print.ball,shade};
});
const model=ballModels[0].ball;
const view=Object.assign(Object.create(Club.prototype),{
  camera:new PerspectiveCamera(55,1.6,.014,45),ballModels,
  canvas:{height:800},numberAssist:true,cameraMode:'owncue',
  width:1280,height:800,ring:hall.scene.getObjectByName('FocusRing')
});
view.camera.position.set(-2.95,1.68,0);
view.camera.lookAt(0,.934,0);
view.camera.updateMatrixWorld(true);
const cueBall=ball(-.94075,0);
const preview={id:0,x:cueBall.x,y:0,stroke:contactTime};
strike(cueBall,0,5.86,0,0);
for(let f=0;f<18;f++){
  for(let n=0;n<14;n++)step([cueBall]);
  preview.stroke+=1/60;
  view.balls([cueBall],preview,null,false,1/60);
  assert.equal(model.position.x,cueBall.x);
  assert.deepEqual(model.quaternion.toArray(),cueBall.orientation);
}
for(const third of [false,true]){
  const frame=gameView(startPlace(),1.6,third);
  const distance=(frame.h-.9-R)/Math.tan(frame.pitch);
  assert(Math.abs(frame.x+Math.cos(frame.a)*distance+.94075)<1e-5);
  assert(Math.abs(frame.y+Math.sin(frame.a)*distance)<1e-5);
}
console.log('PASS: movement at contact in all 18 follow-through frames, both walk cameras target the cue ball');

const numbered=ball(.45,.3,15);
const {print,shade,ball:ivory}=ballModels[15];
const showNumber=()=>view.balls([numbered],null,null,false,1/60);
const facing=()=>view.camera.position.clone().sub(ivory.position).normalize()
  .applyMatrix3(print.uniforms.printFrame.value).z;
showNumber();
assert(facing()>.95&&shade.visible);
const localMark=print.offset.clone();
strike(numbered,Math.PI,2.1,0,0);
for(let f=0;f<18;f++){
  for(let n=0;n<14;n++)step([numbered]);
  showNumber();
  assert(print.offset.equals(localMark),'print slipped during a roll');
  assert.deepEqual(ivory.quaternion.toArray(),numbered.orientation);
}
numbered.u=numbered.v=numbered.i=numbered.j=numbered.k=0;
for(let f=0;f<24;f++)showNumber();
assert(facing()>.95);
const projected=()=>[...print.uniforms.printFrame.value.elements];
view.numberAssist=false;
showNumber();
const fixed=projected();
view.camera.position.set(1,1.68,-2);
view.camera.lookAt(0,.934,0);
view.camera.updateMatrixWorld(true);
showNumber();
assert.deepEqual(projected(),fixed);
view.numberAssist=true;
showNumber();
assert(facing()>.95);
Object.assign(numbered,{dead:true,pocket:0,x:0,y:-.9055,order:0});
showNumber();
assert(!shade.visible&&!ivory.visible,'potted ball or shadow still visible');
numbered.dead=false;
showNumber();
assert(shade.visible&&ivory.visible,'undo did not restore ball');
console.log('PASS: rounded tip, splices, chalk, locked rolling print, hide potted balls and undo');

// Count actual paint decisions, including monitors whose refresh rate is
// not an integer multiple of the requested cap.
const screen={hidden:false};
globalThis.document=screen;
for(const hz of [60,75,120,144,165,240]){
  for(const cap of [24,30,60]){
    const graphics=Object.assign(Object.create(Graphics.prototype),{rate:0,quality:'normal'});
    let paints=0;
    for(let n=0;n<hz*10;n++)if(graphics.paint(n/hz,cap,true))paints++;
    assert(Math.abs(paints-cap*10)<=1,'frame limiter '+hz+'/'+cap+' gave '+paints+' frames');
  }
}
const auto=Object.assign(Object.create(Graphics.prototype),{
  rate:0,quality:'auto',level:3,apply(){this.rate=this.good=0}
});
for(let n=0;n<100;n++)auto.paint(n/20,60,true);
assert.equal(auto.level,0);
for(let n=0;n<600;n++)auto.paint(5+n/60,60,true);
assert.equal(auto.level,1);
screen.hidden=true;
assert.equal(auto.paint(100,60,true),false);
delete globalThis.document;
console.log('PASS: frame pacing from 60 to 240 Hz, adaptive resolution, hidden tab');

const tray=new BallReturn(mechanism);
const drops=holes.map(([x,y],id)=>{
  const s=Math.sign(x),t=Math.sign(y);
  const o=ball(s*(A-.18),t*(B-.18),id);
  strike(o,Math.atan2(t,s),3,0,0);
  let count=0;
  for(let i=0;i<500;i++)step([o],b=>{
    assert.equal(b.pocket,id);
    assert.equal(b.order,0);
    count++;
  });
  assert.equal(count,1);
  assert(Math.abs(Math.hypot(...o.orientation)-1)<1e-8);
  return o;
});

for(let round=0;round<12;round++){
  tray.reset();
  const balls=[];
  const stride=round%2?4:26;
  for(let frame=0;frame<1560;frame++){
    if(frame%stride===0&&balls.length<16){
      const id=balls.length;
      const pocket=round%2?Math.floor(round/2):(id+round/2)%6;
      const entry={...drops[pocket],id,order:id,potted:100000+1000*frame/120};
      balls.push(entry);
      tray.drop(entry);
    }
    tray.advance(1/120);
    const items=[...tray.items.values()].filter(i=>!i.waiting);
    for(let i=0;i<items.length;i++){
      assert(Math.abs(items[i].quaternion.length()-1)<1e-5);
      for(let j=0;j<i;j++)
        assert(items[i].position.distanceTo(items[j].position)>=2*R-.00001,'two balls overlap at a merge');
    }
    if(frame===113){
      const snapshot=tray.snapshot();
      const p=tray.items.get(0).position.clone();
      tray.advance(.36);
      tray.resume(snapshot);
      assert(p.equals(tray.items.get(0).position));
    }
  }
  assert.equal(tray.arrived,16);
  const slots=[...tray.items.values()].map(item=>item.slot);
  assert.equal(new Set(slots).size,16);
  tray.restore(balls,119000);
  assert.equal(tray.arrived,16);
  assert.deepEqual([...tray.items.values()].map(item=>item.slot),slots);
  for(const {position} of tray.items.values()){
    assert(Math.abs(position.x+1.99)<.001&&position.y<.32&&Math.abs(position.z)<.561);
  }
}
console.log('PASS: six real pocket events, rolling orientations, merges and 16 distinct stops, undo and reconnect');
