import {chalkMap,tipGeometry,spliceWood} from './cue-finish.js';
import { AnimationClip, AnimationMixer, AnimationUtils, Color, Group, Matrix4, Mesh, Quaternion, ShaderMaterial, Vector3 } from 'three';
import { clone as cloneRig } from 'three/addons/utils/SkeletonUtils.js';
import { pyramid,A, B, railWidth, railHeight, contactTime, clamp, lineOfCue, reachToRail, stick, grip, drawBack, TAU } from './table.js';
import { options, finishFor } from '../profiles.cjs';
import { tables,atTable,onCloth,nearTable } from '../club.cjs';
import { walkSpeed, drinkTime, barSpots, holdTime, sipEnd } from '../movement.cjs';
import { dartReach, releaseTime } from '../darts.cjs';

const down = new Vector3(0,-1,0), up = new Vector3(0,1,0);
const forward = new Vector3(0,0,1), across = new Vector3(1,0,0);
const cueInHand = new Quaternion().setFromAxisAngle(across,-Math.PI/2);
const gripPoint = new Vector3(0,-.077,.002);
// The palm and forearm now share a straight bind pose. Convert from the
// open bridge's finger direction to that anatomical wrist frame.
const bridgeBasis = new Quaternion(-.5,-.5,.5,.5);
const bridgePoint = new Vector3(.027,-.081,.037);
const filterPoint = new Vector3(-.034,-.132,.024);
const glassPoint = new Vector3(-.071,-.092,.009);
// Angle the fingers across the shaft so the cuff clears the cue and the
// thumb and index finger form the bridge in front of the wrist.
const palmTurn = new Quaternion().setFromAxisAngle(up,-.51);
const raisedStance = angle=>clamp(.15+(angle-.1)*1.28,.15,1);
const poseYaw = a => new Quaternion().setFromAxisAngle(up,Math.PI/2-a);
const lerp = (a,b,f) => a+(b-a)*f;
const smooth = t => t*t*(3-2*t);
export const BED = .90;
export const EYE = 1.68;
export const leanForPitch = pitch=>.298*smooth(clamp((pitch-.49)/.84,0,1));
const gaits=['Walk','WalkLeft','StepLeft','BackLeft','WalkBack','BackRight','StepRight','WalkRight'];
const upper=/^(Head|Eyes|Spine|Neck|LeftArm|LeftFore|LeftHand|SmokeControl|SipControl|GlassControl|Vapour\d+)\./;
const sits=['SitSofa','SitStool'];
const activities={chalk:'Chalk',wash:'Splash',darts:'Throw',wc:'Pause',urinal:'Pause'};
const torso=/^(Head|Eyes|Spine|Neck|RightArm|RightFore|RightHand|LeftArm|LeftFore|LeftHand|ChalkControl|DartControl|SpareControl|DartIndex|DartThumb|DartFingers)\./;
const leftArm=/^Left(Arm|Fore|Hand)\./;
const dartControl=/^(DartControl|SpareControl)\./;

// Only the flexible wrists need vertex weights. All other modular parts
// are rigidly attached in the rest pose to avoid redundant skinning.
export function attachParts(model,rigName){
  const rig=model.getObjectByName(rigName);
  for(const part of [...rig.children]){
    if(!part.userData.joint||part.userData.flex)continue;
    const skin=part.isMesh?[part]:part.children;
    const meshes=skin.map(o=>new Mesh(o.geometry,o.material));
    const rigid=meshes.length===1?meshes[0]:new Group().add(...meshes);
    rigid.name=part.name;
    rigid.userData={...part.userData};
    part.removeFromParent();
    rig.add(rigid);
    rig.getObjectByName(rigid.userData.joint).attach(rigid);
  }
}

// A common frame for the cue mesh, camera, bridge and hand on both clients.
// Game plane (x,y) is Three (x,z). The Blender cue starts at its tip and runs +Y.
export function cueFrame(aim,pull=.024,line=lineOfCue(aim,aim.angle,aim.side,aim.lift)){
  const {x,y,z,c,s,flat,tilt,angle}=line;
  pull=pull>0?pull*line.draw/drawBack:pull*line.follow/.066;
  const position=new Vector3(x,BED+z,y);
  const axis=new Vector3(-c*flat,tilt,-s*flat);
  const cueRotation=poseYaw(aim.angle);
  const {correction,back}=line.stance;
  const raised=raisedStance(angle);
  const stance=new Vector3(line.stance.x,0,line.stance.y);
  const turn=clamp(correction*(1.35+raised),-.72,.84);
  const rotation=poseYaw(aim.angle+turn);
  const tip=position.clone().addScaledVector(axis,pull);
  const handRotation=cueRotation.clone().multiply(new Quaternion().setFromAxisAngle(across,angle));
  const bridgeRotation=cueRotation.multiply(palmTurn)
    .multiply(new Quaternion().setFromAxisAngle(across,Math.max(.34,angle))).multiply(bridgeBasis);
  const target=(length,offset,rotation) => position.clone().addScaledVector(axis,length)
    .sub(offset.clone().applyQuaternion(rotation));
  const frame={
    stance,rotation,axis,tip,handRotation,bridgeRotation,pull,raised,follow:line.follow,draw:line.draw,
    grip:target(clamp(back-line.offset-.079+Math.min(0,correction)*.365,.56,1.423)+pull,gripPoint,handRotation),
    bridge:target(line.bridge,bridgePoint,bridgeRotation)
  };
  if(aim.table>0){
    const turn=new Quaternion().setFromAxisAngle(up,Math.PI/2);
    for(const v of [stance,tip,frame.grip,frame.bridge]){
      v.applyQuaternion(turn);v.x+=tables[aim.table];
    }
    axis.applyQuaternion(turn);
    for(const q of [rotation,handRotation,bridgeRotation])q.premultiply(turn);
  }
  return frame;
}

// Solve for the final stance once, independently of the current animation
// time. A backswing or an interrupted TakeAim must not change the solution.
function referencePose(clips){
  const rail=clips.find(c=>c.name==='RailAim'),take=clips.find(c=>c.name==='TakeAim');
  const channel=(clip,name)=>clip.tracks.find(t=>t.name===name).createInterpolant();
  const poses=name=>{
    const sampler=channel(rail,name+'.quaternion');
    const low=new Quaternion().fromArray(sampler.evaluate(0));
    const high=new Quaternion().fromArray(sampler.evaluate(rail.duration));
    return t=>low.clone().slerp(high,t);
  };
  const guide=name=>{
    const pos=channel(take,name+'.position'),rot=channel(take,name+'.quaternion');
    return {pos,rot};
  };
  return {
    spine:poses('Spine'),neck:poses('Neck'),
    hips:new Vector3().fromArray(channel(rail,'Hips.position').evaluate(0)),
    grip:guide('TakeGrip'),bridge:guide('TakeBridge'),blend:channel(take,'TakeGrip.scale'),
    duration:take.duration
  };
}

// On a steep shot near a corner there may be no room to move either foot.
// Swivel the upper body about the spine instead. Pick a pose that clears the
// player's face and keeps both wrists reachable for the *whole* draw.
function fitStroke(b,frame,reference){
  const {tip,axis,grip,bridge,pull,follow,draw}=frame;
  const spine=frame.rotation.clone().multiply(reference.spine(frame.raised));
  const pivot=reference.hips.clone().add(b.Spine.position).applyQuaternion(frame.rotation).add(frame.stance);
  const relative=bone=>bone.position.clone().applyQuaternion(spine);
  const left=relative(b.LeftArm),right=relative(b.RightArm);
  const head=b.Head.position.clone().applyQuaternion(reference.neck(frame.raised))
    .add(b.Neck.position).applyQuaternion(spine).addScaledVector(up,.1);
  const hand=grip.clone().addScaledVector(axis,-pull);
  const v=new Vector3(),q=new Quaternion();
  // Intersect the shaft line for the wrist with the arm's reach sphere.
  // Sliding a grip along the shaft preserves the contact in its groove.
  const reach=.596; // 608 mm total arm length, keep a small elbow bend
  let cost;
  const travel=(shoulder,wrist,min,max,lo,hi)=>{
    v.copy(shoulder).applyQuaternion(q).add(pivot).sub(wrist);
    const along=v.dot(axis);
    const acrossSq=v.lengthSq()-along*along;
    const span=Math.sqrt(Math.max(0,reach**2-acrossSq));
    const from=along-span-min,to=along+span-max;
    const offset=clamp(from<=to?clamp(0,from,to):(from+to)/2,lo,hi);
    const longestSq=acrossSq+Math.max((along-offset-min)**2,(along-offset-max)**2);
    // At full draw the fist also needs room *in front* of the shoulder.
    // Folding the elbow completely would send the grip through the sleeve.
    const closest=Math.sqrt(acrossSq+(along-clamp(along,offset+min,offset+max))**2);
    cost+=offset**2+1500*Math.max(0,Math.sqrt(longestSq)-reach,.142-closest)**2;
    return offset;
  };
  let best=Infinity,turn=0,leftShift=0,rightShift=0;
  function trial(yaw){
    q.setFromAxisAngle(up,yaw);
    const clearance=v.copy(head).applyQuaternion(q).add(pivot).sub(tip).cross(axis).length();
    cost=3400*Math.max(0,.19-clearance)**2+.008*yaw*yaw;
    const l=travel(left,bridge,0,0,0,.315);
    const r=travel(right,hand,-follow,draw,-.25,.12);
    if(cost<best){best=cost;turn=yaw;leftShift=l;rightShift=r}
  }
  trial(0);
  if(best>=1e-8){
    for(let i=1;i<=16;i++){trial(i*.06);trial(-i*.06)}
    const coarse=turn;
    for(let i=-5;i<=5;i++)trial(coarse+.01*i);
  }
  return {turn,leftShift,rightShift};
}

// Move the wrists along the Blender guides in player space. Lower the tip
// last, after the hand has cleared the cushion. Reverse the same path on F.
function takeAim(frame,reference,progress,origin,rot){
  const time=progress*reference.duration;
  const [reach,turn,slide]=reference.blend.evaluate(time);
  const change=rot.clone().multiply(frame.rotation.clone().invert());
  const guide=(track,target,rotation)=>{
    const pos=new Vector3().fromArray(track.pos.evaluate(time)).applyQuaternion(rot).add(origin);
    const q=new Quaternion().fromArray(track.rot.evaluate(time)).premultiply(rot);
    target.sub(frame.stance).applyQuaternion(change).add(origin).lerp(pos,1-reach);
    rotation.premultiply(change).slerp(q,1-turn);
  };
  guide(reference.grip,frame.grip,frame.handRotation);
  guide(reference.bridge,frame.bridge,frame.bridgeRotation);
  return slide;
}

function orient(bone,world,weight){
  const local=bone.parent.getWorldQuaternion(new Quaternion()).invert().multiply(world);
  bone.quaternion.slerp(local,weight);
  bone.updateWorldMatrix(false,false);
}

// Swing a moving reference frame onto the bone without adding any roll.
// Starting at world -Y would leave a turn of the body entirely in the
// wrist joint, collapsing the weighted skin between the watch and palm.
function swingTo(frame,from,to){
  const axis=down.clone().applyQuaternion(frame);
  return new Quaternion().setFromUnitVectors(axis,to.clone().sub(from).normalize()).multiply(frame);
}

// The pole chooses the elbow side and clamping keeps a fully extended
// elbow out of the singularity. Previewing a reach never moves the rig.
function armReach(arm,fore,hand,target,pole,minHeight=0){
  const shoulder=arm.getWorldPosition(new Vector3());
  const ray=target.clone().sub(shoulder);
  const upper=fore.position.length(), lower=hand.position.length();
  const length=clamp(ray.length(),Math.abs(upper-lower)+.0001,upper+lower-.0001);
  ray.normalize();
  const projection=(upper*upper-lower*lower+length*length)/(2*length);
  const normal=pole.clone().sub(shoulder);
  normal.addScaledVector(ray,-ray.dot(normal)).normalize();
  const radius=Math.sqrt(Math.max(0,upper*upper-projection*projection));
  const elbow=shoulder.clone().addScaledVector(ray,projection);
  if(radius>.0001&&elbow.y+normal.y*radius<minHeight){
    // Swing the elbow around the shoulder-wrist axis, without stretching
    // either bone, when the inside of a jacket sleeve would meet the rail.
    const lift=up.clone().addScaledVector(ray,-ray.y);
    const height=clamp((minHeight-elbow.y)/Math.max(.00001,radius*lift.length()),-1,1);
    lift.normalize();
    normal.addScaledVector(lift,-normal.dot(lift)).normalize()
      .multiplyScalar(Math.sqrt(1-height*height)).addScaledVector(lift,height);
  }
  elbow.addScaledVector(normal,radius);
  const end=shoulder.clone().addScaledVector(ray,length);
  return {shoulder,elbow,end};
}

export function solveArm(arm,fore,hand,target,pole,wristRotation,weight=1,dorsal=null,minHeight=0){
  const {shoulder,elbow,end}=armReach(arm,fore,hand,target,pole,minHeight);
  orient(arm,swingTo(arm.getWorldQuaternion(new Quaternion()),shoulder,elbow),weight);
  const foreRotation=swingTo(wristRotation,elbow,end);
  if(dorsal){
    // Keep the outside of the bridge forearm facing up. Rolling around
    // the bone's own axis leaves the two IK endpoints exactly in place.
    const local=dorsal.clone().applyQuaternion(foreRotation.clone().invert());
    foreRotation.multiply(new Quaternion().setFromAxisAngle(up,Math.atan2(-local.z,local.x)));
  }
  orient(fore,foreRotation,weight);
  orient(hand,wristRotation,weight);
}

// Blender's Throw action controls both tips in eye space. Continue from
// the actual finger positions after IK so a raised elbow, a walking gait
// or a spectator's camera cannot detach a dart from the hand.
const pinch=new Vector3(.054,-.122,.027);
const spare=new Vector3(-.026,-.088,.017);
const stockTurn=new Quaternion().setFromAxisAngle(forward,-1.26);
function throwingPose(b,p,origin,rot,eye,view,held){
  const {time,remaining}=p.act;
  const release=time*1000>=releaseTime;
  const transfer=smooth(clamp((time-.53)/.084,0,1));
  const place=(side,control,alignment,grasp,pole)=>{
    const tip=control.position.clone();
    tip.z*=dartReach(p.pitch)/.7;
    tip.applyQuaternion(view).add(eye);
    const q=view.clone().multiply(control.quaternion);
    const distance=.078*control.scale.x;
    const wristTurn=q.clone().multiply(alignment);
    const wrist=tip.addScaledVector(forward.clone().applyQuaternion(q),-distance)
      .sub(grasp.clone().applyQuaternion(wristTurn));
    const hand=b[side+'Hand'];
    const dorsal=across.clone().applyQuaternion(wristTurn);
    solveArm(b[side+'Arm'],b[side+'Fore'],hand,wrist,pole.applyQuaternion(rot).add(origin),wristTurn,1,dorsal);
    return spread=>{
      const barrel=hand.localToWorld(grasp.clone().addScaledVector(across,.011*spread));
      const direction=q.clone();
      if(spread){
        // Fan the two flights apart around their points of contact.
        const axis=up.clone().applyQuaternion(wristTurn);
        direction.premultiply(new Quaternion().setFromAxisAngle(axis,-.104*spread));
      }
      const position=barrel.addScaledVector(forward.clone().applyQuaternion(direction),distance);
      return {position,direction};
    };
  };
  const active=place('Right',b.DartControl,cueInHand,pinch,new Vector3(-.48,1.16,.19))(0);
  if(!release)held.push(active);
  if(remaining<2)return;
  if(remaining===2&&transfer===1){held.push(active);return}
  const stock=place('Left',b.SpareControl,stockTurn,spare,new Vector3(.48,1.07,.041));
  // Take the lower dart first so the approaching thumb passes below
  // the other point. The last dart slides into the centre of the grip.
  const next=stock(remaining===3?1-.65*smooth(clamp((time-.435)/.093,0,1)):0);
  if(transfer>0){
    next.position.lerp(active.position,transfer);
    next.direction.slerp(active.direction,transfer);
  }
  held.push(next);
  if(remaining===3)held.push(stock(smooth(clamp((time-.61)/.18,0,1))-1));
}

// Keep the low hand and the hanging butt on the player's side of the
// nearest rail. This is also the first part of picking up or setting down
// the cue, before the two hands have risen above the table.
function carryAtRail(b,origin,rot,gripDistance){
  const point={x:origin.x,y:origin.z,a:0},id=nearTable(point);
  if(id<0)return;
  const local=onCloth(id,point);
  const world=atTable(id,{x:clamp(local.x,-A-railWidth,A+railWidth),y:clamp(local.y,-B-railWidth,B+railWidth)});
  const edge=new Vector3(world.x,0,world.y);
  const normal=origin.clone().sub(edge);
  if(normal.lengthSq()<1e-8||normal.lengthSq()>1.4**2)return;
  normal.normalize();
  const gap=p=>normal.dot(p)-normal.dot(edge);
  const pole=(x,y,z)=>new Vector3(x,y,z).applyQuaternion(rot).add(origin);
  const top=BED+railHeight;
  const left=b.LeftHand.getWorldPosition(new Vector3());
  if(left.y<top+.19){
    const q=b.LeftHand.getWorldQuaternion(new Quaternion());
    const fingers=left.clone().addScaledVector(down.clone().applyQuaternion(q),.155);
    const lift=smooth(clamp((.19-Math.min(gap(left),gap(fingers)))/.112,0,1));
    if(lift>0){
      left.y=lerp(left.y,top+.19,lift);
      const front=b.LeftFore.getWorldPosition(new Vector3()).lerp(pole(.57,1.03,-.12).addScaledVector(normal,.25),lift);
      solveArm(b.LeftArm,b.LeftFore,b.LeftHand,left,front,q,1,null,top+.124*lift);
    }
  }
  const wrist=b.RightHand.getWorldQuaternion(new Quaternion());
  const axis=forward.clone().applyQuaternion(wrist).negate();
  const handle=b.RightHand.localToWorld(gripPoint.clone());
  const butt=stick-gripDistance;
  if(axis.y>=0||handle.y+butt*axis.y>top+.018)return;
  const push=Math.max(0,.082-gap(handle));
  const along=axis.dot(normal);
  const turn=along<0?Math.max(0,-along-(gap(handle)+push-.027)/Math.max(.01,butt)):0;
  if(!push&&!turn)return;
  handle.addScaledVector(normal,push);
  if(turn){
    const component=along+turn;
    const safe=axis.clone().addScaledVector(normal,-along)
      .setLength(Math.sqrt(1-component*component)).addScaledVector(normal,component);
    wrist.premultiply(new Quaternion().setFromUnitVectors(axis,safe));
  }
  handle.sub(gripPoint.clone().applyQuaternion(wrist));
  const rear=b.RightFore.getWorldPosition(new Vector3())
    .lerp(pole(-.46,1.17,-.37).addScaledVector(normal,.16),smooth(clamp((turn+push)*8,0,1)));
  solveArm(b.RightArm,b.RightFore,b.RightHand,handle,rear,wrist,1,null,top+.122);
}

// The animated Blender puffs have a soft optical edge. Keep their emission
// points in the room so a moving smoker leaves a trail behind the shoulder.
function vapour(mesh,clip,i){
  const name='Vapour'+i;
  const track=clip.tracks.find(track=>track.name===name+'.position');
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{life:{value:0},phase:{value:i*1.72}},
    vertexShader:`
      varying vec3 n;
      varying vec3 eye;
      void main(){
        n=normalMatrix*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec3 n;
      varying vec3 eye;
      uniform float life;
      uniform float phase;
      void main(){
        vec3 N=normalize(n);
        float edge=max(0.,dot(N,normalize(eye)));
        float swirl=sin(5.*N.x+phase+sin(7.*N.y-4.*life))*.13;
        float falloff=smoothstep(.03,1.,edge+swirl);
        float density=.235*falloff*falloff*(1.-smoothstep(.37,1.,life));
        gl_FragColor=vec4(.81,.845,.87,density);
      }`
  });
  mesh.material=material;
  return {mesh,name,t:(62+i*4)/30,track:track.createInterpolant(),anchor:null};
}

function tint(source,factor){
  return new Color(source).multiplyScalar(factor);
}

export class Avatar {
  constructor(model,cue,contact,material){
    this.group=new Group();
    this.body=cloneRig(model.scene);
    this.cue=cue.clone();
    this.shadow=contact;
    this.group.add(this.body,this.cue,this.shadow);
    this.footShadows=['LeftFoot','RightFoot'].map(joint=>{
      const disc=contact.clone();
      disc.material=contact.material.clone();
      disc.scale.set(.144,1,.225);
      this.group.add(disc);
      return {disc,joint};
    });
    this.mixer=new AnimationMixer(this.body);
    this.reference=referencePose(model.animations);
    this.actions={};
    const register=(clip,name,tracks)=>{
      const action=this.mixer.clipAction(new AnimationClip(name,clip.duration,tracks)).play();
      action.paused=true;
      this.actions[name]=action;
    };
    for(const clip of model.animations){
      if(clip.name==='Idle'||gaits.includes(clip.name)||sits.includes(clip.name)){
        register(clip,clip.name,clip.tracks.filter(t=>!upper.test(t.name)&&!torso.test(t.name)));
        register(clip,clip.name+'Grip',clip.tracks.filter(t=>!upper.test(t.name)&&torso.test(t.name)));
        register(clip,clip.name+'Upper',clip.tracks.filter(t=>upper.test(t.name)));
        if(clip.name==='Idle')register(clip,'FreeArm',clip.tracks.filter(t=>leftArm.test(t.name)));
      }else if(clip.name==='Throw'){
        register(clip,'Throw',clip.tracks.filter(t=>torso.test(t.name)&&!leftArm.test(t.name)&&!dartControl.test(t.name)));
        register(clip,'Stock',clip.tracks.filter(t=>leftArm.test(t.name)));
        register(clip,'DartTips',clip.tracks.filter(t=>dartControl.test(t.name)));
      }else if(clip.name==='TakeDarts'){
        register(clip,'TakeDarts',clip.tracks.filter(t=>dartControl.test(t.name)));
      }else if(Object.values(activities).includes(clip.name)){
        register(clip,clip.name,clip.tracks.filter(t=>torso.test(t.name)));
      }else if(clip.name==='Smoke'||clip.name==='Drink'||clip.name==='Swirl'){
        register(clip,clip.name,clip.tracks.filter(t=>upper.test(t.name)));
      }else if(clip.name==='RailAim'){
        const tracks=clip.tracks.filter(t=>/^(Spine|Neck|Head)\.quaternion$/.test(t.name)).map(t=>t.clone());
        const raised=AnimationUtils.makeClipAdditive(new AnimationClip(clip.name,clip.duration,tracks));
        this.actions.RailAim=this.mixer.clipAction(raised).play();
        this.actions.RailAim.paused=true;
      }else register(clip,clip.name,clip.tracks);
    }
    this.parts=[];
    this.heldDarts=[];
    this.gaitWeights=gaits.map(()=>0);
    this.bones={};
    this.materials={};
    this.body.traverse(node=>{
      if(node.isBone) this.bones[node.name]=node;
      if(node.userData.joint)this.parts.push(node);
      if(node.isMesh){
        const id=node.material.name;
        node.material=this.materials[id]??=material(node.material.clone());
        // The glTF exporter also writes the white vertex colors of hat
        // trims. Other clothes share these materials without a color layer.
        if(!node.material.userData.fibers)node.material.vertexColors=false;
        node.castShadow=!node.material.transparent;
        node.receiveShadow=true;
        node.frustumCulled=false;
      }
    });
    this.cue.traverse(node=>{
      if(!node.isMesh)return;
      const id=node.material.name;
      node.material=this.materials[id]??=material(node.material.clone());
      node.castShadow=true;
      node.receiveShadow=true;
    });
    this.cue.traverse(node=>{
      if(node.isMesh&&node.material===this.materials.Chalk)node.geometry=tipGeometry();
    });
    this.materials.Chalk.color.set(0xffffff);
    this.materials.Chalk.roughness=.9;
    this.materials.Chalk.map=chalkMap(0);
    spliceWood(this.cue,this.materials);
    const smoke=model.animations.find(clip=>clip.name==='Smoke');
    this.puffs=Array.from({length:7},(_,i)=>vapour(this.body.getObjectByName('Puff'+i),smoke,i));
    // Three skips property writes on identical consecutive samples. Restore
    // the Blender pose before mixing so IK cannot carry over to another frame.
    this.poseJoints=['Head','Spine','LeftArm','LeftFore','LeftHand','RightArm','RightFore','RightHand']
      .map(name=>({joint:this.bones[name],rest:this.bones[name].quaternion.clone()}));
    this.previousPosition=new Vector3();
    this.aimWeight=0;
    this.stride=0;
    this.lastAim=null;
  }

  dress(style,skin){
    const key=JSON.stringify(style)+':'+skin;
    if(this.lastStyle===key)return;
    this.lastStyle=key;
    const t=options.tone[style.tone], h=options.dye[style.dye];
    const c=options.color[style.color], jeans=options.wash[style.wash];
    const palette={
      Skin:t, WarmSkin:tint(t,.53), Mouth:tint(t,.23),
      Hair:h, HairLight:tint(h,1.48), HairFade:tint(h,1.36),
      Strands:tint(h,1.39), Coils:tint(h,1.45),
      Brow:tint(h,style.dye===3||style.dye===4?.175:.64),
      Jacket:c, Trim:tint(c,.32), Trousers:jeans, Pockets:tint(jeans,1.4),
      Knit:tint(c,.41), KnitBand:tint(c,.75)
    };
    const finish=finishFor(skin,style);
    ['Shaft','Butt','Binding','Ferrule','Point'].forEach((name,i)=>{
      palette['Cue'+name]=finish[i];
    });
    for(const [name,color] of Object.entries(palette)) this.materials[name]?.color.set(color);
    this.materials.HairFade?.scalp?.set(t);
  }

  update(p,now,dt,{first=false,menu=false,snap=false,rebind=false}={}){
    this.glass=null;
    this.heldDarts.length=0;
    this.group.visible=!!p;
    if(!p)return;
    if(rebind){
      // This rig may have belonged to a different guest last frame. Do
      // not blend from their cue pose, step cycle or emitted smoke.
      this.fit=this.lastAim=this.lastLine=null;
      this.actions.RailAim.enabled=false;
      this.stride=0;
      for(const puff of this.puffs)puff.anchor=null;
    }
    this.dress(p.look,p.skin);
    this.materials.Chalk.map=chalkMap(p.wear??0);
    // A distant ball can be inspected with the aiming camera, but there is
    // no physical stance for a cue that falls short of the near rail.
    const preview=p.aim;
    const same=preview&&this.lastAim&&['x','y','angle','side','lift','table'].every(k=>preview[k]===this.lastAim[k]);
    const line=preview&&(same?this.lastLine:(preview.pool?pyramid.eight:pyramid).lineOfCue(preview,preview.angle,preview.side,preview.lift));
    const reachable=!preview||reachToRail(line)<=stick-grip;
    const aim=first||reachable?preview:null;
    const stroke=aim?.stroke;
    const shooting=stroke!=null&&stroke>=0;
    const step=dt/.46;
    this.aimWeight=snap ? +!!aim : clamp(this.aimWeight+(aim?step:-step),0,1);
    // A quick click followed by Space can beat the usual 460 ms approach.
    // Finish setting up by the backswing, without delaying the simulation.
    if(shooting)this.aimWeight=Math.max(this.aimWeight,Math.min(1,stroke/(contactTime-2/30)));
    if(aim){
      if(!same)this.fit=null;
      this.lastAim={...aim};
      this.lastLine=line;
    }
    const amount=smooth(this.aimWeight);
    const pose=this.lastAim;
    const activity=!aim&&p.act&&activities[p.act.kind];
    const chalk=activity==='Chalk';
    const darts=activity==='Throw'&&!!this.bones.DartControl;
    this.dartOwner=darts?p.id:null;
    const actionTime=activity?p.act.time:0;
    const gesture=darts?1:activity?smooth(clamp((chalk?Math.min(actionTime,2.6-actionTime):actionTime)*3.9,0,1)):0;
    const drinking=!activity&&!aim&&p.drink>=0&&p.drink<drinkTime&&!!barSpots[p.bar];
    const smoking=!activity&&!drinking&&!aim&&p.smoke>=0&&p.smoke<4.6;
    const walking=p.walking&&!menu&&!p.sit;
    const blend=rebind?1:1-Math.exp(-dt*17);
    const direction=(Math.atan2(p.left||0,p.forward??1)*4/Math.PI+8)%8;
    // Match the foot's planted travel in the Blender cycles to metres walked.
    const reach=.327-.156*Math.abs(p.left||0);
    if(walking)this.stride+=dt*(p.speed||walkSpeed(p.forward??1,p.slow))*.8/(4*reach);
    const low=Math.min(1,this.aimWeight*5);
    const puff=smoking?clamp(Math.min(p.smoke,4.6-p.smoke)*8,0,1):0;
    const sip=drinking?clamp(Math.min(p.drink,drinkTime-p.drink)*6,0,1):0;
    const sitting=p.sit?smooth(clamp(p.sitTime/.23,0,1)):0;
    const play=(name,time,weight)=>{
      const action=this.actions[name];
      action.enabled=weight>.0001;
      if(!action.enabled)return;
      action.time=Math.min(action.getClip().duration,Math.max(0,time));
      action.setEffectiveWeight(weight);
    };
    const layer=(name,t,w)=>{
      play(name,t,w*(1-low));
      play(name+'Grip',t,w*(1-low)*(1-gesture));
      play(name+'Upper',t,w*(1-low)*(1-puff-sip)*(1-gesture));
    };
    let remaining=1;
    for(let i=0;i<8;i++){
      const dist=Math.abs(i-direction);
      const goal=walking?Math.max(0,1-Math.min(dist,8-dist)):0;
      const w=this.gaitWeights[i]=lerp(this.gaitWeights[i],goal,blend);
      remaining-=w;
      layer(gaits[i],this.stride%.8,w*(1-sitting));
    }
    layer('Idle',now%4.8,Math.max(0,remaining)*(1-sitting));
    for(const name of sits)layer(name,p.sitTime,p.sit===name?sitting:0);
    play('Smoke',smoking?p.smoke:0,puff);
    const stock=!darts||p.act.remaining===1?0:p.act.remaining===3?1:1-smooth(clamp((actionTime-.59)/.276,0,1));
    play('Stock',actionTime,stock);
    play('FreeArm',now%4.8,darts?1-stock:0);
    const pickup=darts&&p.act.pickup!=null;
    const lower=darts&&p.act.remaining===1?smooth(clamp((actionTime-.37)/.415,0,1)):0;
    const lift=this.actions.TakeDarts?(pickup?1:lower):0;
    if(this.actions.TakeDarts)play('TakeDarts',pickup?p.act.pickup*this.actions.TakeDarts.getClip().duration:0,lift);
    play('DartTips',actionTime,darts?1-lift:0);
    for(const name of ['Chalk','Splash','Throw','Pause']){
      const duration=this.actions[name].getClip().duration;
      const u=name==='Throw'?Math.min(duration,actionTime):actionTime%duration;
      play(name,u,activity===name?gesture:0);
    }
    const swirl=drinking&&p.swirl;
    const turn=swirl?(Math.atan2(swirl.y,swirl.x)/TAU+1)%1:0;
    const around=swirl?Math.min(1,Math.hypot(swirl.x,swirl.y))*
      smooth(clamp(1-Math.min(Math.abs(p.drink-holdTime),Math.abs(p.drink-sipEnd))*4,0,1)):0;
    play('Drink',drinking?p.drink:0,sip*(1-around));
    play('Swirl',turn*this.actions.Swirl.getClip().duration,sip*around);
    const released=shooting?smooth(clamp((this.aimWeight-.48)/.52,0,1)):0;
    play('TakeAim',this.aimWeight*this.reference.duration,low*(1-released));
    play('Stroke',stroke??0,low*released);
    if(pose)play('RailAim',.5,low*raisedStance(this.lastLine.angle));
    const b=this.bones;
    for(const {joint,rest} of this.poseJoints)joint.quaternion.copy(rest);
    this.mixer.update(0);
    for(const {joint,rest} of this.poseJoints)rest.copy(joint.quaternion);
    const bodyAngle=p.bodyAngle??p.a;
    if((!activity||darts)&&!smoking&&!drinking&&!menu){
      if(p.sit)b.Head.rotateY(clamp(Math.atan2(Math.sin(bodyAngle-p.a),Math.cos(bodyAngle-p.a)),-1.2,1.2));
      b.Head.rotateX((1-amount)*clamp(p.pitch-.14,-.43,.67));
    }
    const frame=pose&&amount>0?cueFrame(pose,b.DrawControl.position.z,this.lastLine):null;
    const origin=this.body.position.set(p.x,0,p.y);
    const rot=this.body.quaternion.copy(poseYaw(bodyAngle));
    if(frame){
      origin.lerp(frame.stance,amount);
      rot.slerp(frame.rotation,amount);
    }
    this.body.updateMatrixWorld(true);
    this.shadow.position.set(origin.x,.0136,origin.z);
    this.shadow.scale.set(.465,1,.39);
    this.shadow.rotation.set(0,rotToAngle(rot),0);
    let gripDistance=chalk?lerp(.61,b.ChalkControl.position.z,gesture):.61;
    if(frame){
      const {turn,leftShift,rightShift}=this.fit??=fitStroke(b,frame,this.reference);
      b.Spine.quaternion.premultiply(new Quaternion().setFromAxisAngle(up,turn*amount));
      b.Spine.updateWorldMatrix(false,true);
      frame.bridge.addScaledVector(frame.axis,leftShift);
      frame.grip.addScaledVector(frame.axis,rightShift);
      const distance=gripPoint.clone().applyQuaternion(frame.handRotation).add(frame.grip)
        .sub(frame.tip).dot(frame.axis);
      const slide=amount===1?1:takeAim(frame,this.reference,this.aimWeight,origin,rot);
      gripDistance=lerp(.61,distance,slide);
      const weight=smooth(clamp(this.aimWeight*7,0,1));
      const pole=(x,y,z)=>new Vector3(x,y,z).applyQuaternion(rot).add(origin);
      const rear=pole(-.29,lerp(1,1.58,amount),-.34);
      const front=pole(.85,lerp(.97,1.42,amount),lerp(-.22,.49,amount));
      const dorsal=across.clone().applyQuaternion(rot).lerp(up.clone().addScaledVector(frame.axis,.58),amount);
      if(amount<1){
        // Keep the moving wrist outside the shoulder on the way to a
        // cross-body grip. A collapsed elbow can flip the IK pole.
        const shoulder=b.RightArm.getWorldPosition(new Vector3());
        const clearance=Math.min(.134,1-this.aimWeight);
        const d=frame.grip.distanceTo(shoulder);
        if(d<clearance){
          const outward=new Vector3(-1,.74,-.23).normalize().applyQuaternion(rot);
          frame.grip.addScaledVector(outward,clearance*smooth(1-d/clearance));
        }
      }
      solveArm(b.RightArm,b.RightFore,b.RightHand,frame.grip,rear,frame.handRotation,weight,null,1.065);
      solveArm(b.LeftArm,b.LeftFore,b.LeftHand,frame.bridge,front,frame.bridgeRotation,weight,dorsal,1.065);
    }
    // Sample the filter target authored in eye space in Player.blend. Keep
    // the shoulder attached to the walking body even while looking down.
    const closeSmoke=first&&smoking&&!frame;
    let eye,view;
    if(closeSmoke||first&&drinking||darts){
      // When seated the camera can look behind the body. Keep a drink or
      // cigarette in front of the chest. Only a dart follows the crosshair.
      const gaze=darts?poseYaw(p.a):rot.clone();
      eye=new Vector3(0,EYE+(p.eyeOffset||0),leanForPitch(p.pitch)).applyQuaternion(gaze).add(origin);
      view=gaze.multiply(new Quaternion().setFromAxisAngle(across,darts?p.pitch:Math.min(p.pitch,1.26)));
    }
    if(darts)throwingPose(b,p,origin,rot,eye,view,this.heldDarts);
    if(closeSmoke&&puff===1){
      const control=b.SmokeControl;
      const weight=clamp((control.scale.x-.001)/.999,0,1);
      if(weight>.0001){
        const desired=view.clone().multiply(control.quaternion);
        const filter=control.position.clone().applyQuaternion(view).add(eye);
        const wrist=filter.clone().sub(filterPoint.clone().applyQuaternion(desired));
        const pole=new Vector3(.57,1.09+(p.eyeOffset||0),.22).applyQuaternion(rot).add(origin);
        // When looking up the eye-space pose can fold the palm back onto
        // the cuff. Relax the grip around the filter, keeping it in place.
        const {elbow,end}=armReach(b.LeftArm,b.LeftFore,b.LeftHand,wrist,pole);
        const rotation=swingTo(desired,elbow,end).rotateTowards(desired,Math.PI/4);
        wrist.copy(filter).sub(filterPoint.clone().applyQuaternion(rotation));
        solveArm(b.LeftArm,b.LeftFore,b.LeftHand,wrist,pole,rotation,weight);
      }
    }
    const holding=drinking&&p.drink>=23/30&&p.drink<=111/30;
    if(drinking&&!holding&&(p.drink<23/30||Math.hypot(p.x-barSpots[p.bar].x,p.y-barSpots[p.bar].y)<.12))
      this.glass={index:p.bar,kind:p.kind||0,fill:1-.27*(p.swirl?.sips||0)};
    if(drinking&&sip===1){
      const guide=b.GlassControl,close=b.SipControl;
      const weight=clamp((guide.scale.x-.001)/.999,0,1);
      const lifted=smooth(clamp((guide.position.y-1.277)/.16,0,1));
      const point=guide.position.clone().applyQuaternion(rot).add(origin);
      point.y+=lifted*(p.eyeOffset||0);
      const orientation=rot.clone().multiply(guide.quaternion);
      if(first){
        const raised=clamp((close.scale.x-.001)/.999,0,1);
        point.lerp(close.position.clone().applyQuaternion(view).add(eye),raised);
      }
      const hand=orientation.clone().multiply(cueInHand);
      const wrist=point.sub(glassPoint.clone().applyQuaternion(hand));
      if(first){
        // Looking up while the shoulders dip on a step can push the glass
        // out of reach. Ease through the last 8 cm and retain some elbow
        // bend instead of snapping in and out of full extension.
        const shoulder=b.LeftArm.getWorldPosition(new Vector3());
        const distance=wrist.distanceTo(shoulder);
        const limit=b.LeftFore.position.length()+b.LeftHand.position.length()-.08;
        if(distance>limit){
          const reach=limit+.04*(1-Math.exp((limit-distance)/.04));
          wrist.lerp(shoulder,1-reach/distance);
        }
      }
      const pole=new Vector3(.596,1.202+(p.eyeOffset||0),-.1).applyQuaternion(rot).add(origin);
      if(weight>0)solveArm(b.LeftArm,b.LeftFore,b.LeftHand,wrist,pole,hand,weight);
      if(holding){
        const centre=b.LeftHand.localToWorld(glassPoint.clone());
        const angle=b.LeftHand.getWorldQuaternion(new Quaternion()).multiply(cueInHand.clone().invert());
        const swallowed=swirl?.phase==='lower'?0:clamp((1-guide.scale.y)/.31,0,1);
        const fill=1-.27*((swirl?.sips||0)+swallowed);
        this.glass={index:p.bar,kind:p.kind||0,fill,swirl,
          matrix:new Matrix4().makeRotationFromQuaternion(angle).setPosition(centre)};
      }
    }
    if(!menu&&!activity&&amount<.72)carryAtRail(b,origin,rot,gripDistance);
    this.cue.visible=!activity||chalk;
    // The cue always pivots in the actual palm, even during transitions.
    // Slide it lengthwise if the butt would touch the floor while walking.
    const handle=b.RightHand.localToWorld(gripPoint.clone());
    b.RightHand.getWorldQuaternion(this.cue.quaternion).multiply(cueInHand);
    const heldAxis=up.clone().applyQuaternion(this.cue.quaternion);
    if(heldAxis.y<-.01)gripDistance=clamp(stick-(handle.y-.026)/-heldAxis.y,gripDistance,stick);
    this.cue.position.copy(handle).addScaledVector(heldAxis,-gripDistance);
    if(!reachable&&frame&&amount===1){
      // Out-of-reach preview has no visible actor. Keep the warning's
      // projected cue on the selected ball even beyond the arm's limit.
      this.cue.position.copy(frame.tip);
      this.cue.quaternion.copy(frame.handRotation).multiply(cueInHand);
    }
    for(const {disc,joint} of this.footShadows){
      disc.visible=!first||!frame;
      if(!disc.visible)continue;
      const foot=b[joint];
      const axis=forward.clone().applyQuaternion(foot.getWorldQuaternion(new Quaternion()));
      foot.getWorldPosition(disc.position);
      disc.material.uniforms.amount.value=.74*clamp((.236-disc.position.y)/.13,0,1);
      disc.position.addScaledVector(axis,.059);
      disc.position.y=.0139;
      disc.rotation.y=Math.atan2(axis.x,axis.z);
    }
    const hand=stock>.5?5:amount>.36?1:smoking?2:drinking&&p.drink>=19/30&&p.drink<=115/30?3:chalk&&gesture>.16?4:0;
    for(const part of this.parts){
      const {slot,variant,joint}=part.userData;
      let show=slot==='darts'?darts:part.name==='Grip'?!darts:slot==='hand' ? variant===hand :
        slot==='vapour' ? smoking&&p.smoke>2 : !slot||p.look[slot]===variant;
      if(first&&!joint.startsWith('Vapour'))
        show=show&&(frame?/^Left(Arm|Fore|Hand)$/.test(joint):!/^(Head|Eyes|Neck)$/.test(joint));
      part.visible=show&&(!first||reachable);
    }
    for(const puff of this.puffs){
      const life=(p.smoke-puff.t)/(51/30);
      puff.mesh.visible=smoking&&life>0&&life<1;
      if(!puff.mesh.visible){puff.anchor=null;continue}
      if(!puff.anchor||life<puff.life){
        // Emit from the current viewpoint, then let each puff drift in the
        // hall with some of the player's momentum, independent of turning.
        puff.rotation=closeSmoke?view:rot.clone();
        puff.anchor=closeSmoke?eye.clone().sub(up.clone().multiplyScalar(EYE).applyQuaternion(view))
          :origin.clone().setY(b.Hips.position.y-.933);
        puff.velocity=origin.clone().sub(this.previousPosition).divideScalar(Math.max(.001,dt));
        if(snap||!walking||puff.velocity.length()>3)puff.velocity.set(0,0,0);
      }
      puff.life=life;
      puff.mesh.material.uniforms.life.value=life;
      b[puff.name].position.fromArray(puff.track.evaluate(p.smoke))
        .applyQuaternion(puff.rotation).add(puff.anchor)
        .addScaledVector(puff.velocity,.49*(1-Math.exp(-life*1.7/.49)))
        .sub(origin).applyQuaternion(rot.clone().invert());
    }
    this.previousPosition.copy(origin);
  }
}

function rotToAngle(q){
  return 2*Math.atan2(q.y,q.w);
}
