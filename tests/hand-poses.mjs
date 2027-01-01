import assert from 'node:assert/strict';
import {Box3,Vector3} from 'three';
import {holdTime,seats} from '../movement.cjs';

// Measure the GLB in the hand's rest frame so the checks follow the
// exported mesh, including the vertex weights at the watch.
function handBindMatrix(mesh,hand){
  const bone=mesh.skeleton.bones.indexOf(hand);
  return mesh.skeleton.boneInverses[bone].clone().multiply(mesh.bindMatrix);
}

export function checkHands(avatar,base,lounge){
  const b=avatar.bones;
  const point=new Vector3();
  const part=name=>avatar.body.getObjectByName(name);
  // The old world-space forearm roll could turn the watch by 180 degrees
  // and pinch the blended wrist to a point while the grip stayed perfect.
  const glassHand=part('GlassHand');
  const wristRing=[];
  const {position,skinWeight}=glassHand.geometry.attributes;
  const handBind=handBindMatrix(glassHand,b.LeftHand);
  for(let i=0;i<position.count;i++){
    if(Math.abs(skinWeight.getX(i)-.5)>.05)continue;
    const radius=point.fromBufferAttribute(position,i).applyMatrix4(handBind).length();
    wristRing.push({i,radius});
  }
  assert(wristRing.length>=16,'missing wrist section under the watch');
  const holding={...base,x:1.04,y:2.87,drink:holdTime,bar:5,kind:2};
  function checkGlassWrist(){
    avatar.group.updateMatrixWorld(true);
    const wrist=b.LeftHand.getWorldPosition(new Vector3());
    for(const {i,radius} of wristRing){
      glassHand.getVertexPosition(i,point).applyMatrix4(glassHand.matrixWorld);
      assert(point.distanceTo(wrist)>.85*radius,'glass grip collapsed the wrist');
    }
    assert(Math.abs(b.LeftHand.quaternion.y)<1e-5,'palm twisted against the forearm');
    const centre=b.LeftHand.localToWorld(new Vector3(-.071,-.092,.009));
    assert(centre.distanceTo(point.setFromMatrixPosition(avatar.glass.matrix))<1e-5,'glass slipped');
  }
  for(const first of [true,false]){
    for(const pose of [
      {pitch:.45},{pitch:1.39,walking:true,left:1,forward:0},
      {pitch:-1.05,swirl:{x:-1,y:0,phase:'hold'}},{pitch:.3,drink:72/30},
      {pitch:.45,drink:-1,smoke:55/30},{pitch:-1.05,drink:-1,smoke:17/30}
    ]){
      let reference;
      for(let degrees=-180;degrees<=180;degrees+=15){
        // Reuse the same step of the gait. Only the heading should change.
        avatar.update({...holding,...pose,a:degrees*Math.PI/180},.14,1/60,{first,snap:true,rebind:true});
        const joints=[b.LeftArm,b.LeftFore,b.LeftHand].map(j=>j.quaternion.clone().normalize());
        reference??=joints;
        joints.forEach((q,i)=>assert(q.angleTo(reference[i])<1e-5,'arm rotated separately from the body'));
        if(pose.smoke==null)checkGlassWrist();
        else {
          assert(Math.abs(b.LeftHand.quaternion.y)<.05,'smoking wrist twisted');
          assert(Math.abs(b.LeftHand.quaternion.w)>.8,'smoking wrist folded over the cuff');
        }
      }
    }
  }
  for(const seat of [0,seats.findIndex(s=>s.bar<0)]){
    for(let degrees=-180;degrees<=180;degrees+=10){
      const p=lounge.sample({...holding,seat,a:seats[seat].a+degrees*Math.PI/180,pitch:.45},1/60,true);
      avatar.update(p,.14,1/60,{first:true,snap:true});
      checkGlassWrist();
      const glassPos=avatar.body.worldToLocal(point.setFromMatrixPosition(avatar.glass.matrix));
      assert(glassPos.z>.2,'looking around pulled the drink behind the shoulder');
      avatar.update({...p,drink:-1,smoke:1.3},.14,1/60,{first:true,snap:true});
      const fingers=b.LeftHand.localToWorld(new Vector3(-.034,-.132,.024));
      assert(avatar.body.worldToLocal(fingers).z>.12,'cigarette went behind the shoulder');
    }
  }
  // The head stays level while the shoulders dip. Swirling during a
  // sidestep used to snap the elbow straight at the top of the orbit.
  for(let i=0;i<120;i++){
    const a=i*Math.PI/60;
    const swirl={phase:'hold',x:Math.cos(2*a),y:Math.sin(2*a)};
    avatar.update({...holding,a,pitch:-.88,swirl,walking:true,forward:0,left:1},
      i/60,1/60,{first:true,snap:true,rebind:i===0});
    checkGlassWrist();
    const shoulder=b.LeftArm.getWorldPosition(new Vector3());
    assert(shoulder.distanceTo(b.LeftHand.getWorldPosition(point))<.58,'fully extended glass arm');
  }
  console.log('PASS: full turns with drink and cigarette, watch roll, wrist thickness, seated head turns');
  checkChalk(avatar,base,part('ChalkHand'));
}

function checkChalk(avatar,base,grip){
  const {LeftHand:hand}=avatar.bones;
  const skin=grip.children.find(m=>m.material.name==='Skin');
  const chalk=grip.children.find(m=>m.material.name==='ChalkBlue');
  const box=new Box3().setFromBufferAttribute(chalk.geometry.attributes.position)
    .applyMatrix4(handBindMatrix(chalk,hand));
  const face=box.getCenter(new Vector3());
  face.x=box.min.x;
  const vertex=new Vector3();
  for(const first of [true,false]){
    let passes=0,touching=false;
    const actor={...base,x:1.04,y:2.87,walking:first,forward:0,left:1};
    for(let i=0;i<156;i++){
      actor.a=i*.08;
      actor.act={kind:'chalk',time:i/60};
      avatar.update(actor,i/60,1/60,{first,snap:true,rebind:i===0});
      if(!grip.visible){
        assert(i<6||i>150,'chalk disappeared during a stroke');
        continue;
      }
      avatar.group.updateMatrixWorld(true);
      assert(Math.abs(hand.quaternion.w)>Math.cos(Math.PI/12),'chalk bent the wrist over 30 degrees');
      const tip=avatar.cue.position;
      const axis=new Vector3(0,1,0).applyQuaternion(avatar.cue.quaternion);
      for(let j=0;j<skin.geometry.attributes.position.count;j++){
        skin.getVertexPosition(j,vertex).applyMatrix4(skin.matrixWorld).sub(tip);
        vertex.addScaledVector(axis,-Math.max(0,vertex.dot(axis)));
        assert(vertex.lengthSq()>.01**2,'cue crossed a finger');
      }
      // The tip slides across the blue face and separates on each return.
      const offset=hand.worldToLocal(tip.clone()).sub(face);
      if(i>=16&&i<=138)assert(offset.x<.0005,'tip buried in the chalk');
      const contact=Math.abs(offset.x)<.0005&&Math.hypot(offset.y,offset.z)<.013;
      if(contact&&!touching)passes++;
      touching=contact;
    }
    assert.equal(passes,3,'expected three distinct wipes of the cue tip');
  }
  console.log('PASS: chalk grip, moving and stationary cue clearance, three chalk contacts');
}
