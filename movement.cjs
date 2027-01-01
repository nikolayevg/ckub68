'use strict';
const {clamp,TAU}=require('./physics.cjs');
const {within}=require('./club.cjs');
const layout=require('./lounge.json');

// Each stool has its own coaster. The gaps give standing patrons room to
// reach the counter without walking through a stool or a seated player.
const seats=[],barSpots=[];
const signed=[...layout.stoolX.map(x=>-x).reverse(),...layout.stoolX];
for(const [i,x] of signed.entries()){
  if(i)barSpots.push({x:(signed[i-1]+x)/2,y:-layout.barDepth,standing:true});
  seats.push({x,y:-layout.barDepth,a:-Math.PI/2,bar:barSpots.length});
  barSpots.push({x,y:-layout.barDepth,standing:false});
}
for(const s of [-1,1])for(const t of [-1,1])for(const k of [-1,0,1]){
  seats.push({x:s*layout.sofaX+k*layout.cushionSpacing,
    y:t*(layout.cushionDepth-.055),a:-t*Math.PI/2,bar:-1});
}
const drinkTime=126/30,holdTime=44/30,sipEnd=96/30;
function readSwirl(value){
  return {
    phase:['raise','hold','sip','lower'].includes(value?.phase)?value.phase:'hold',
    x:bounded(value?.x,-1,1,0),y:bounded(value?.y,-1,1,0),
    speed:bounded(value?.speed,-10.6,10.6,0),angle:bounded(value?.angle,-TAU,TAU,0),
    sips:Number.isInteger(value?.sips)?clamp(value.sips,0,3):0
  };
}
function nearSeat(p,id){
  const seat=Number.isInteger(id)&&seats[id];
  if(!seat)return false;
  const d=Math.hypot(seat.x-p.x,seat.y-p.y);
  return seat.bar>=0?d<=1.18:d<=1.75;
}
function seatChoice(p,occupied=-1){
  let score=Infinity,best=-1;
  for(let id=0;id<seats.length;id++){
    if((occupied instanceof Set?occupied.has(id):id===occupied)||!nearSeat(p,id))continue;
    const seat=seats[id],x=seat.x-p.x,y=seat.y-p.y;
    const d=Math.hypot(x,y);
    // At a booth the table blocks the centre approach. Looking across it
    // selects the middle cushion, even when the end cushion is closer.
    const facing=(x*Math.cos(p.a)+y*Math.sin(p.a))/Math.max(.001,d);
    if(d>1.22&&facing<.34)continue;
    const rank=d+(seat.bar>=0?.58:1.55)*(1-facing);
    if(rank<score){score=rank;best=id}
  }
  return best;
}
function barChoice(p,occupied=-1){
  if(seats[p.seat])return seats[p.seat].bar;
  if(Math.abs(p.x)>3.365||p.y> -2.22||p.y< -3.58)return -1;
  let best=-1,dist=1.48;
  for(const [i,v] of barSpots.entries()){
    if(!v.standing||i===occupied)continue;
    const d=Math.hypot(v.x-p.x,v.y-p.y);
    if(d<dist){dist=d;best=i}
  }
  return best;
}

// Clearances include the player's radius. The table at the origin has a
// protruding collector on the breaking end. Coordinates are in metres.
const furniture=[
  [-2.235,2.1,-1.233,1.233],
  [-3.63,3.63,-5.8,-3.47],
  [1.2,3.34,5.16,5.8],
];
for(const s of [-1,1]){
  const x=s*5.22;
  furniture.push([x-1.23,x+1.23,-2.1,2.235]);
  for(const t of [-1,1]){
    const z=5.12*t;
    furniture.push([x-1.64,x+1.64,z-.678,z+.678]);
    const y=4.016*t;
    furniture.push([x-.681,x+.681,y-.62,y+.62]);
  }
  furniture.push(s<0?[layout.jukeboxX-.898,layout.jukeboxX+.898,4.48,5.8]:[2.84,3.974,4.658,5.8]);
}
// Vanity, urinal, privacy fins, WC pan. The passage through the south
// wall is open, so the room behind it has its own wider walkable bounds.
furniture.push([-3,-1.89,6.53,8.36],[-1.42,-.10,9.12,10.2],
  [-1.94,-1.44,8.62,10.2],[.16,.71,7.77,10.2],[1,2.23,8.78,10.2]);

function clear(x,y){
  const bounds=Math.abs(x)<=6.695&&y>=-5.112&&y<=5.4||
    Math.abs(x)<=.714&&y>5.4&&y<6.18||Math.abs(x)<=2.62&&y>=6.18&&y<=9.79;
  return bounds&&
    !furniture.some(([l,r,t,b])=>x>l&&x<r&&y>t&&y<b)&&
    !signed.some(cx=>(x-cx)**2+(y+layout.stoolDepth)**2<.45**2);
}
function startPlace(index=0){
  return {x:index?2.804:-2.95,y:0,a:index?Math.PI:0,pitch:index?.323:Math.atan2(.746,2.95-.53*1.775),walking:false,slow:false,seat:-1};
}
// Metres per second. Controls, animation and the network share this pace.
function walkSpeed(forward,slow=false){
  return 1.5*(forward>0?1.64:forward<0?1.33:1.16)*(slow?.44:1);
}
function walk(p,dx,dy,gap=Infinity){
  const x=clamp(p.x+dx,-6.695,6.695),y=clamp(p.y+dy,-5.112,9.79);
  // Slide along edges and through the aisles between tables.
  const fits=(x,y)=>Math.abs(y-5.87)>=.26||Math.abs(x)+.23<=gap;
  if(clear(x,p.y)&&(fits(x,p.y)||Math.abs(x)<Math.abs(p.x)))p.x=x;
  if(clear(p.x,y)&&(fits(p.x,y)||Math.abs(y-5.87)>Math.abs(p.y-5.87)))p.y=y;
}
function bounded(v,lo,hi,fallback){
  return Number.isFinite(v)?clamp(v,lo,hi):fallback;
}
function readWalk(data,previous,occupied=new Set(),carried=null){
  const valid=Number.isFinite(data?.x)&&Number.isFinite(data?.y)&&clear(data.x,data.y);
  const p={
    x:valid?data.x:previous.x,y:valid?data.y:previous.y,
    a:Number.isFinite(data?.a)?data.a%TAU:previous.a,
    pitch:bounded(data?.pitch,-1.05,1.39,previous.pitch),
    left:bounded(data?.left,-1,1,0),forward:bounded(data?.forward,-1,1,0),
    walking:valid&&data.walking===true,slow:data?.slow===true,speed:bounded(data?.speed,0,walkSpeed(1),0),
    smoke:Number.isFinite(data?.smoke)&&data.smoke>=0&&data.smoke<4.6?data.smoke:-1,
    seat:-1,drink:-1,bar:-1
  };
  if(valid&&!occupied.has(data.seat)&&nearSeat(p,data.seat))p.seat=data.seat;
  if(valid&&carried&&Number.isFinite(data.drink)&&data.drink>=0&&data.drink<drinkTime){
    p.drink=data.drink;p.bar=carried.spot;p.kind=carried.kind;p.smoke=-1;p.swirl=readSwirl(data.swirl);
  }
  const act=data?.act;
  // Active sets and throw timing come from the room, not the pose packet.
  if(act&&['wash','wc','urinal','chalk'].includes(act.kind)&&
      (act.kind==='chalk'||within(p,act.kind))&&p.drink<0&&p.seat<0){
    p.act={kind:act.kind,time:bounded(act.time,0,45,0)};
    p.smoke=-1;
  }
  if(p.seat>=0||p.act&&p.act.kind!=='chalk'){p.walking=false;p.speed=0}
  return p;
}
module.exports={startPlace,clear,walkSpeed,walk,readWalk,bounded,seats,barSpots,nearSeat,seatChoice,barChoice,drinkTime,holdTime,sipEnd,layout};
