import assert from 'node:assert/strict';
import {Matrix4,Raycaster,Vector3} from 'three';
import {appearance} from '../profiles.cjs';
import {emptyClub,tidy,useClub} from '../club.cjs';
import {board,dartFlight,dartPlan,dartPose,pickupTime,releaseTime,resetTime,routineTime} from '../darts.cjs';

// Exercise the real Blender bones, not just the predicted path. Item
// coordinates here are Three X,Y,Z (Y up), actor coordinates are X,Z.
export function checkDarts(avatar,service){
  const state=emptyClub();
  const p={id:5,x:board.x,y:4.19,a:Math.PI/2,pitch:0,walking:false,
    seat:-1,drink:-1,smoke:-1,look:appearance(),skin:0};
  const act=(stamp,op)=>useClub(state,stamp,p.id,p,{op});
  const mesh=()=>service.dartPieces[0];
  const matrix=new Matrix4();
  const position=i=>{
    mesh().getMatrixAt(i,matrix);
    return new Vector3().setFromMatrixPosition(matrix);
  };
  const render=(stamp,first=false)=>{
    p.act=dartPose(state.dartSets[0],stamp);
    avatar.update(p,stamp/1000,1/60,{first,snap:true});
    service.board(state,stamp,[avatar],p.id);
    for(const part of service.dartPieces)assert.equal(part.count,3,'each dart present exactly once');
    return [0,1,2].map(position);
  };
  const onRack=points=>points.forEach((v,i)=>assert(v.distanceTo(service.sockets[i])<1e-5));
  assert(service.sockets.length===3&&service.dartPieces.length>=3);
  onRack(render(0));
  act(50,'takeDarts');
  const lifted=render(50,true)[0].y;
  assert(render(50+pickupTime,true)[0].y>lifted+.25,'lift from below the field of view');
  assert(!avatar.cue.visible&&avatar.body.getObjectByName('DartPalm').visible);
  assert(!avatar.body.getObjectByName('Grip').visible);
  assert.equal(avatar.heldDarts.length,3);
  const hands=['DartPalm','DartThumbTip','DartIndexTip','SpareHand','ReserveFingers']
    .map(name=>avatar.body.getObjectByName(name));
  const shaft=new Raycaster(new Vector3(),new Vector3(),0,.192);
  function checkHandoff(){
    const visible=hands.filter(o=>o.visible);
    avatar.group.updateMatrixWorld(true);
    for(const part of visible){
      part.traverse(m=>{if(m.isSkinnedMesh)m.computeBoundingSphere()});
    }
    for(const {position,direction} of avatar.heldDarts){
      shaft.ray.origin.copy(position);
      shaft.ray.direction.set(0,0,-1).applyQuaternion(direction);
      assert(!shaft.intersectObjects(visible,true).length,'a dart crossed the fingers during handoff');
    }
  }
  for(const first of [true,false]){
    for(const pitch of [-1.05,-.65,-.3,-.12,0,.49,.8,1.39]){
      for(let j=0;j<8;j++){
        const actor={...p,x:-2.95,y:0,a:j*Math.PI/4,pitch,walking:true,speed:2.46,
          forward:Math.cos(j*Math.PI/4),left:Math.sin(j*Math.PI/4),
          act:{kind:'darts',time:releaseTime*.001-1e-7,remaining:3}};
        const path=dartPlan(actor);
        if(!path)continue;
        avatar.update(actor,1,.04,{first,snap:true});
        assert(avatar.heldDarts[0].position.distanceTo(path.from)<.0001,'tip matches release at pitch '+pitch);
      }
    }
  }
  for(let i=0;i<3;i++){
    const now=800+i*1350;
    p.x=[board.x,-2.95,2.77][i];
    p.y=[3.04,-.43,2.49][i];
    p.a=i===2?-Math.PI/2:Math.atan2(board.z-p.y,board.x-p.x);
    p.pitch=i===2?.16:Math.atan2(1.68-board.y,Math.hypot(board.x-p.x,board.z-p.y));
    act(now,'dart');
    const item=state.darts[i];
    assert.equal(item.score,i===2?0:50);
    for(let dt=0;dt<=routineTime;dt+=10){
      const stamp=now+dt;
      const tips=render(stamp,i!==1);
      assert.equal(avatar.heldDarts.length,3-i-(dt>=releaseTime?1:0));
      if(dt>=470&&dt<=760&&i<2)checkHandoff();
      for(const dart of state.darts){
        if(stamp<dart.start)continue;
        const v=dartFlight(dart,stamp);
        assert(tips.some(p=>p.distanceTo(v)<1e-5),'in-flight or landed dart follows the server trajectory');
      }
    }
  }
  const end=state.dartSets[0].returnAt;
  const during=render(end+resetTime*.5);
  assert(during.every((v,i)=>v.distanceTo(service.sockets[i])>.08));
  onRack(render(end+resetTime));
  const guests=Array.from({length:6},(_,id)=>({...state.dartSets[0],id}));
  const parallel=guests.flatMap(s=>state.darts.map(d=>({...d,id:s.id})));
  service.board({dartSets:guests,darts:parallel},end,[],0);
  assert.equal(mesh().count,18,'a room can show more than nine darts simultaneously');
  tidy(state,end+resetTime+1);
  onRack(render(end+resetTime+1));
  assert(!avatar.body.getObjectByName('DartPalm').visible&&avatar.cue.visible);
  p.x=board.x;
  p.y=4.2;
  act(end+1000,'takeDarts');
  render(end+1400);
  act(end+1500,'returnDarts');
  render(end+1600);
  onRack(render(end+1500+resetTime));
  console.log('PASS: walking dart grips, 1st/3rd person release, two bullseyes, one miss and three socket returns');
}
