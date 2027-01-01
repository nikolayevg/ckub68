'use strict';
// World coordinates match the exported dartboard. Y is height, the board
// faces -Z and a player looking at the board sees -X on the right.
const board={x:2.28,y:1.73,z:5.478,radius:.268};
const pickupTime=320,releaseTime=200,routineTime=900,resetTime=600;
const gravity=9.81;
const dartReach=pitch=>.7-Math.min(.25,Math.max(0,-pitch-.07)*.295);
const sectors=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
function dartScore(x,y){
  // Normalized by the outside of the double ring, 170 mm.
  const r=Math.hypot(x,y)*170;
  if(r>170)return 0;
  if(r<=6.35)return 50;
  if(r<=15.9)return 25;
  const n=Math.round(Math.atan2(x,-y)*10/Math.PI);
  return sectors[(n+20)%20]*(r>=162?2:r>=99&&r<=107?3:1);
}

// Stop at the first surface along the sight line. Aiming past the target
// gives a real miss, even when the player is facing away from the board.
function dartPlan(p){
  if(p.y>5.4||!Number.isFinite(p.a+p.pitch+p.x+p.y))return null;
  const {a,pitch}=p;
  const c=Math.cos(a),s=Math.sin(a),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const t=Math.max(0,Math.min(1,(pitch-.49)/.84));
  const lean=.298*t*t*(3-2*t);
  const eye={x:p.x+c*lean,y:1.68,z:p.y+s*lean};
  const dx=c*cp,dy=-sp,dz=s*cp;
  const wall=(pos,dir,lo,hi)=>dir>0?(hi-pos)/dir:dir<0?(lo-pos)/dir:Infinity;
  let distance=Math.min(wall(eye.x,dx,-7.33,7.33),wall(eye.z,dz,-5.725,5.725),wall(eye.y,dy,.012,4.59));
  const along=d=>({x:eye.x+d*dx,y:eye.y+d*dy,z:eye.z+d*dz});
  let face=false;
  if(dz>0){
    const d=(board.z-eye.z)/dz,hit=along(d);
    if(d>0&&d<=distance&&Math.hypot(hit.x-board.x,hit.y-board.y)<.38){
      distance=d;face=true;
    }else{
      const rear=(5.551-eye.z)/dz,v=along(rear);
      if(rear>0&&rear<distance&&Math.abs(v.x-board.x)<.72&&Math.abs(v.y-board.y)<.81)distance=rear;
    }
  }
  // A low throw can land on the tables or bar instead of the floor.
  if(dy<0){
    for(const [x,z,w,h,top] of surfaces){
      const d=(top-eye.y)/dy;
      if(d<0||d>=distance)continue;
      const point=along(d);
      if(Math.abs(point.x-x)<=w&&Math.abs(point.z-z)<=h){distance=d;face=false}
    }
  }
  if(distance<=.76)return null;
  const to=along(distance);
  // The held tip is 70 cm in front of the eye, slightly below and to
  // the right. Rotate the offset with the same pitch as the Blender arm.
  const launch=dartReach(pitch),reach=launch*cp-.06*sp;
  const from={x:eye.x+c*reach-s*.092,y:eye.y-launch*sp-.06*cp,z:eye.z+s*reach+c*.092};
  const travel=Math.hypot(to.x-from.x,to.y-from.y,to.z-from.z);
  const duration=Math.max(55,Math.round(1000*travel/15.6));
  const score=face?dartScore((board.x-to.x)/board.radius,(board.y-to.y)/board.radius):0;
  return {from,to,duration,score};
}
const surfaces=[[0,0,1.9,1.025,.91],[-5.22,0,1.025,1.9,.91],[5.22,0,1.025,1.9,.91],[0,-4.13,3.35,.46,1.17]];

// Gravity-compensated launch. The position and instantaneous velocity
// both follow the parabola so the tip pitches down as the dart lands.
function dartFlight(item,stamp){
  const {from,to,duration}=item;
  const t=Math.max(0,Math.min(1,(stamp-item.start)/duration));
  const seconds=.001*duration;
  const vx=(to.x-from.x)/seconds,vz=(to.z-from.z)/seconds;
  const vy=(to.y-from.y)/seconds+gravity*seconds*(.5-t);
  return {x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t+.5*gravity*seconds*seconds*t*(1-t),
    z:from.z+(to.z-from.z)*t,vx,vy,vz,t};
}

function canThrow(set,stamp){
  return set?.remaining>0&&(set.last===null?stamp-set.taken>=pickupTime:stamp-set.last>=routineTime);
}
function dartPose(set,stamp){
  if(!set||set.cancelled)return null;
  if(set.last===null&&stamp<set.taken+pickupTime){
    return {kind:'darts',time:-1,remaining:set.remaining,pickup:Math.max(0,(stamp-set.taken)/pickupTime)};
  }
  const age=set.last==null?Infinity:Math.max(0,stamp-set.last);
  if(age<routineTime)return {kind:'darts',time:age*.001,remaining:set.remaining+1};
  return set.remaining?{kind:'darts',time:-1,remaining:set.remaining}:null;
}
function returnDarts(state,set,at){
  // Other players may still be throwing. Only collect this player's set.
  set.returnAt=at;
  for(const dart of state.darts)if(dart.id===set.id)dart.returnAt=at;
}
module.exports={board,sectors,pickupTime,releaseTime,routineTime,resetTime,
  dartReach,dartScore,dartPlan,dartFlight,canThrow,dartPose,returnDarts};
