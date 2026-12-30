'use strict';
const {randomBytes}=require('node:crypto');
const R=.034,A=1.775,B=.8875,dt=1/840,pi=Math.PI,TAU=2*pi,clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),hyp=Math.hypot;
const rails=[],holes=[];
function rail(x,y,X,Y,n,m){
 rails.push({x,y,X,Y,n,m});
}
for(let s of [-1,1]){
 rail(s*A,-B+.055,s*A,B-.055,-s,0);
 holes.push([0,s*(B+.018),.048]);
 for(let t of [-1,1]){
  rail(s*.042,t*B,s*(A-.055),t*B,0,-t);
  holes.push([s*(A-.012),t*(B-.012),.052]);
 }
}
// Metres. A slightly raised, tapered cue; the last 20 cm stay outside the table.
const stick=1.60,grip=.20,drawBack=.138,tilt=.055,flat=Math.sqrt(1-tilt*tilt);
const shaftRadius=l=>.006+.010*l/stick;
function lineOfCue(o,a,side,lift){
 const c=Math.cos(a),s=Math.sin(a),d=R*Math.sqrt(1-side*side-lift*lift);
 return {x:o.x-c*d-s*side*R,y:o.y-s*d+c*side*R,z:R*(1+lift),c,s}
}
function clearance(q,o,a,side,lift){
 const {x,y,z,c,s}=lineOfCue(o,a,side,lift);
 const exit=(p,v,b)=>Math.abs(v)<1e-10?Infinity:(b+.148+Math.sign(v)*p)/Math.abs(v);
 const reach=Math.min(exit(x,c,A),exit(y,s,B))/flat;
 // Swept volume: union of rounded taper at contact and a butt extension on draw.
 const k=.010/stick;
 for(const b of q){
  if(b.dead||b.id===o.id)continue;
  const dx=b.x-x,dy=b.y-y,dz=R-z,along=-(dx*c+dy*s)*flat+dz*tilt;
  // Minimum of squared axis distance minus (ball + varying cue radius)^2.
  for(const l of [clamp((along+k*(R+.006))/(1-k*k),0,stick),clamp(along,stick,stick+drawBack)]){
   if(hyp(dx+c*l*flat,dy+s*l*flat,dz-l*tilt)<R+shaftRadius(Math.min(l,stick)))
    return {ball:b.id,reason:'Мешает '+(b.id?'шар № '+b.id:'жёлтый шар')+' · смени угол или точку удара'}
  }
 }
 if(reach>stick-grip)return {reason:'Кий не достаёт · не хватает '+Math.ceil(100*(reach-stick+grip))+' см · зайди с другого борта'};
 return null
}
function ball(x,y,id=0){return {x,y,id,mark:[-.8,.36,.48],u:0,v:0,i:0,j:0,k:0,dead:false,banks:0}}
function rack(){
 let q=[ball(-A*.53,0)],ids=[1,10,2,6,15,7,9,4,12,3,8,14,5,11,13];
 for(let a=0;a<5;a++)for(let b=0;b<=a;b++)
 q.push(ball(A/2+a*(R+.00004)*Math.sqrt(3),(2*b-a)*(R+.00004),ids.shift()));
 return q
}
const inertia=2.5/R**2;
function strike(o,angle,speed,side,lift){
 let x=Math.cos(angle),y=Math.sin(angle),w=2.5*speed/R;
 Object.assign(o,{u:x*speed,v:y*speed,i:-y*w*lift,j:x*w*lift,k:-w*side})
}
function cloth(o){
 let x=o.u-R*o.j,y=o.v+R*o.i,l=hyp(x,y),limit=.21*9.81*dt;
 if(l>1e-8){
 let f=Math.min(1/3.5,limit/l);
 o.u-=x*f;o.v-=y*f;o.i-=R*inertia*y*f;o.j+=R*inertia*x*f;
 }
 if(l<=limit*3.5+1e-8){
 let v=hyp(o.u,o.v),f=v>0?Math.max(0,1-.015*9.81*dt/v):0;
 o.u*=f;o.v*=f;o.i=-o.v/R;o.j=o.u/R
 }
 o.k=Math.sign(o.k)*Math.max(0,Math.abs(o.k)-8*dt);
}
function pair(a,b){
 let x=b.x-a.x,y=b.y-a.y,d=x*x+y*y;
 if(d>=4*R*R||!d)return 0;
 d=Math.sqrt(d);x/=d;y/=d;
 let h=(2*R-d)/2;
 a.x-=x*h;a.y-=y*h;b.x+=x*h;b.y+=y*h;
 let u=a.u-b.u,v=a.v-b.v,s=u*x+v*y;
 if(s<=0)return 0;
 let n=.98*s,t=(-u*y+v*x+R*(a.k+b.k))/7,z=R*(y*(a.i+b.i)-x*(a.j+b.j))/5;
 let f=Math.min(1,.052*n/(hyp(t,z)||1e-15));t*=f;z*=f;
 let p=x*n-y*t,q=y*n+x*t;
 a.u-=p;a.v-=q;b.u+=p;b.v+=q;
 for(let o of [a,b]){o.k-=inertia*R*t;o.i-=inertia*R*y*z;o.j+=inertia*R*x*z}
 return s
}
function cushion(o,r){
 let x=o.x-clamp(o.x,Math.min(r.x,r.X),Math.max(r.x,r.X)),y=o.y-clamp(o.y,Math.min(r.y,r.Y),Math.max(r.y,r.Y));
 let d=x*x+y*y;if(d>=R*R||!d)return 0;
 // Compliant pocket jaws only: speed-dependent indentation fades into rigid rail.
 const along=r.x===r.X?o.y:o.x,lo=r.x===r.X?r.y:r.x,hi=r.x===r.X?r.Y:r.X;
 const edge=Math.min(along-Math.min(lo,hi),Math.max(lo,hi)-along);
 // Estimate incident normal speed at the undeformed contact (conserve
 // tangential angular momentum about a round end during the short approach).
 let soft=0;
 if(edge<.008){
  const vt=(x*o.v-y*o.u)/(edge<=0?R:Math.sqrt(d));
  const impact=Math.sqrt(Math.max(0,o.u*o.u+o.v*o.v-vt*vt));
  soft=clamp(1-edge/.008,0,1)*clamp((impact-2)/6,0,1)
 }
 const limit=R-.0025*soft;
 if(d>=limit*limit)return 0;
 d=Math.sqrt(d);x/=d;y/=d;
 o.x+=x*(limit-d);o.y+=y*(limit-d);
 let vn=o.u*x+o.v*y;
 if(vn>=0)return 0;
 // contact above equator, vertical translation constrained by bed
 let h=.16*R,c=Math.sqrt(R*R-h*h),wn=x*o.i+y*o.j,wt=x*o.j-y*o.i;
 let n=-(1.79-.045*soft)*vn,t=-(o.v*x-o.u*y-c*o.k-h*wn)/3.5,z=-(wt+inertia*h*n)/(inertia*c);
 let f=Math.min(1,.17*n/(hyp(t,z)||1e-15));t*=f;z*=f;
 o.u+=x*n-y*t;o.v+=y*n+x*t;
 o.i+=inertia*(-x*h*t-y*(h*n+c*z));o.j+=inertia*(-y*h*t+x*(h*n+c*z));o.k-=inertia*c*t;
 if(-vn>.015)o.banks++;
 return -vn
}
function rotateMark(o){
 let x=o.i*dt/2,y=o.j*dt/2,z=o.k*dt/2;
 if(!(x||y||z))return;
 let [a,b,c]=o.mark,f=2/(1+x*x+y*y+z*z);
 let u=y*c-z*b,v=z*a-x*c,w=x*b-y*a;
 o.mark[0]+=f*(u+y*w-z*v);o.mark[1]+=f*(v+z*u-x*w);o.mark[2]+=f*(w+x*v-y*u)
}
function step(q){
 let knock=0,thump=0,drops=0;
 for(let o of q)if(!o.dead){cloth(o);rotateMark(o);o.x+=dt*o.u;o.y+=dt*o.v}
 for(let k=0;k<q.length;k++){
 let a=q[k];if(a.dead)continue;
 for(let j=k+1;j<q.length;j++)if(!q[j].dead)knock=Math.max(knock,pair(a,q[j]));
 if(Math.abs(a.x)<A-R&&Math.abs(a.y)<B-R)continue;
 for(let r of rails)thump=Math.max(thump,cushion(a,r));
 if(Math.abs(a.x)>A+.002||Math.abs(a.y)>B+.002){a.dead=true;drops++}
 }
 return [knock,thump,drops]
}
function rolling(q){return q.some(o=>!o.dead&&(hyp(o.u,o.v)>.0001||hyp(o.i,o.j)>.005))}
const speeds=[1.35,2.67,3.96,5.86,8];

const rooms=new Map(), ttl=2*60*60*1000;
const check=(ok,message='Некорректная команда')=>{if(!ok)throw new Error(message)};
const live=(r,i,now)=>now-r.seen[i]<20000;
function reset(r,first){
 Object.assign(r,{q:rack(),score:[0,0],turn:first,first,shots:0,win:null,again:[false,false],until:0,last:null,aim:null});
 r.rev++;
}
function clean(now=Date.now()){
 for(let [key,r] of rooms)if(now-Math.max(...r.seen)>ttl)rooms.delete(key)
}
function cueFor(r,p){
 check(Number.isInteger(p.id)&&Number.isFinite(p.angle)&&Math.abs(p.angle)<1e6);
 const o=r.q.find(b=>b.id===p.id&&!b.dead);
 check(o&&(r.shots||o.id===0),'Неверный биток');
 if(!r.shots)check(Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=-A+R&&p.x<-A/2&&Math.abs(p.y)<=B-R,'Вне дома');
 return o
}
const skinId=v=>Number.isInteger(v)&&v>=0&&v<4?v:0;
function shoot(r,p,me){
 check([p.power,p.side,p.lift].every(Number.isFinite)&&p.power>=1&&p.power<=5&&hyp(p.side,p.lift)<=.500001);
 const o=cueFor(r,p),n=p.power-1,k=Math.min(3,Math.floor(n)),speed=speeds[k]+(speeds[k+1]-speeds[k])*(n-k);
 const block=clearance(r.q,r.shots?o:{id:o.id,x:p.x,y:p.y},p.angle,p.side,p.lift);
 if(block)throw Error(block.reason);
 if(!r.shots){o.x=p.x;o.y=p.y}
 const start={x:o.x,y:o.y},a=p.angle;
 strike(o,a,speed,p.side,p.lift);
 let contact=false,drops=0,steps=0;
 do{
  const v=step(r.q);
  if(v[0]>0)contact=true;
  drops+=v[2];
  steps++;
 }while(steps<40*840&&rolling(r.q));
 for(const b of r.q)b.u=b.v=b.i=b.j=b.k=0;
 if(!contact){
  // House foul: restore the cue ball if it went straight into a pocket.
  if(o.dead)Object.assign(o,start,{dead:false});
  r.score[1-me]++;r.turn=1-me;
 }else if(drops)r.score[me]+=drops;
 else r.turn=1-me;
 r.win=r.score.findIndex(v=>v>=8);if(r.win<0)r.win=null;
 r.last={me,skin:skinId(p.skin),id:o.id,...start,angle:a,speed,power:p.power,side:p.side,lift:p.lift,contact,drops,steps};
 r.aim=null;r.shots++;r.rev++;
 r.until=Date.now()+300+Math.ceil(steps*1000*dt);
}
function command(p){
 check(p&&typeof p.token==='string'&&/^[a-f0-9]{48}$/.test(p.token));
 const now=Date.now();
 let key=p.room;
 if(p.op==='create'){
  clean(now);check(rooms.size<300,'Все столы заняты');
  key=randomBytes(12).toString('hex');
  const r={tokens:[p.token],seen:[now,0],rev:0};
  reset(r,0);rooms.set(key,r)
 }
 const r=rooms.get(key);
 check(r&&now-Math.max(...r.seen)<=ttl,'Комната закрыта или не найдена');
 let me=r.tokens.indexOf(p.token);
 if(me<0&&p.op==='join'&&r.tokens.length===1){r.tokens.push(p.token);me=1}
 check(me>=0,'Оба места заняты');
 r.seen[me]=now;
 const peer=live(r,1-me,now);
 if(p.op==='shoot'||p.op==='again'){
  check(p.rev===r.rev,'Позиция уже изменилась');
  check(now>=r.until,'Шары ещё движутся');
  if(p.op==='again'){
   check(r.win!==null);r.again[me]=true;
   if(r.again.every(Boolean))reset(r,1-r.first)
  }else{
   check(r.win===null&&me===r.turn,'Сейчас не ваш ход');
   check(peer,'Соперник не в сети');
   shoot(r,p,me)
  }
 }else{
  check(['create','join','poll'].includes(p.op));
  if(p.op==='poll'&&p.rev===r.rev&&r.turn===me&&r.win===null&&now>=r.until&&p.aim){
   const b=cueFor(r,p.aim);
   const {side,lift}=p.aim;
   const valid=Number.isFinite(side)&&Number.isFinite(lift)&&hyp(side,lift)<=.500001;
   r.aim={side:valid?side:0,lift:valid?lift:0,skin:skinId(p.aim.skin),id:b.id,x:r.shots?b.x:p.aim.x,y:r.shots?b.y:p.aim.y,angle:p.aim.angle,close:!!p.aim.close}
  }
 }
 return {room:key,me,peer,joined:r.tokens.length===2,rev:r.rev,turn:r.turn,win:r.win,score:r.score,again:r.again,
 shots:r.shots,wait:Math.max(0,r.until-Date.now()),aim:me===r.turn?null:r.aim,
 ...(r.rev!==p.rev?{q:r.q,last:r.last}:{})}
}
module.exports={command,rooms,clean,clearance,cushion};
