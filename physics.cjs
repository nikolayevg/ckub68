'use strict';
// Exact same metre-scale physics for the server and the bundled client.
function engine(pool=false){
const R=pool?.028575:.034,A=pool?1.27:1.775,B=A/2,dt=1/840,pi=Math.PI,TAU=2*pi,clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),hyp=Math.hypot;
// Shared with the Stroke action in Player.blend (30 fps).
const contactTime=9/30,strokeEnd=19/30;
const rails=[],holes=[];
function rail(x,y,X,Y,n,m){
 rails.push({x,y,X,Y,n,m});
}
const jaw=pool?.082:.055,mouth=pool?.064:.042;
for(let s of [-1,1]){
 rail(s*A,-B+jaw,s*A,B-jaw,-s,0);
 holes.push([0,s*(B+.018),pool?.066:.048]);
 for(let t of [-1,1]){
  rail(s*mouth,t*B,s*(A-jaw),t*B,0,-t);
  holes.push([s*(A-.012),t*(B-.012),pool?.063:.052]);
 }
}
// Metres. The last 20 cm of the tapered cue stay outside the table.
const stick=1.60,grip=.20,drawBack=.138,tilt=.055,flat=Math.sqrt(1-tilt*tilt);
const shaftRadius=l=>.006+.010*l/stick;
const railHeight=.044,railWidth=.148;
function edgeDistance(x,y,c,s,margin){
 const exit=(p,v,bound)=>Math.abs(v)<1e-10?Infinity:(bound+margin+Math.sign(v)*p)/Math.abs(v);
 return Math.min(exit(x,c,A),exit(y,s,B))
}

// Minimum elevation to pass over either cushion. Project the radius of
// the shaft onto the rail normal, including glancing approaches. Allow for
// the fattest part that reaches the lip during the follow-through.
function overRail(p,v,bound,h,d,angle){
 const along=Math.abs(v),gap=bound-.001+Math.sign(v)*p;
 if(gap>along*(stick+drawBack)+.02||along<1e-8)return angle;
 function clearAt(t){
  const sn=Math.sin(t),cs=Math.cos(t);
  const l=(gap/along+h*sn)/cs-d+.066;
  const radius=shaftRadius(clamp(l,0,stick))+.00065;
  return gap*sn+along*(h-(railHeight-R)*cs)>=radius*hyp(along*cs,sn)
 }
 if(clearAt(angle))return angle;
 let lo=angle,hi=1.35;
 for(let i=0;i<14;i++){
  const mid=(lo+hi)/2;
  if(clearAt(mid))hi=mid;else lo=mid
 }
 return hi
}

// Leave room for the padded apron at either end.
// Step outside it before choosing the support point on the cue. A glancing
// approach can otherwise leave the bridge beyond the arm's reach.
function cueStance(cx,cy,c,s,angle){
 const raised=clamp(.15+(angle-.1)*1.28,.15,1);
 const distance=clamp(edgeDistance(cx,cy,c,s,railWidth)+.446,1.158-.47*raised,1.884);
 const lateral=.14+.045*raised;
 const x=cx-c*distance+s*lateral,y=cy-s*distance-c*lateral;
 const end=pool?A+.148:1.931,width=pool?B+.148:1.02;
 const px=x-clamp(x,-end,end),py=y-clamp(y,-width,width);
 const gap=hyp(px,py);
 let dx=0,dy=0;
 if(gap>0&&gap<.334){
  dx=px*(.334/gap-1);dy=py*(.334/gap-1)
 }else if(!gap){
  dx=x<-.116?-end-.334-x:end+.334-x;
  dy=Math.sign(y||1)*(width+.334)-y;
  if(Math.abs(dx)*(1+.59*Math.abs(c))<Math.abs(dy)*(1+.59*Math.abs(s)))dy=0;
  else dx=0
 }
 const correction=dx*s-dy*c,back=distance-dx*c-dy*s;
 return {x:x+dx,y:y+dy,correction,back,raised}
}
function supportHeight(cx,cy,c,s,support){
 // Check both sides of BridgeHand. When playing along a cushion the
 // fingertips can be over wood with the wrist still above the cloth.
 const gapAt=(left,ahead)=>Math.min(A-Math.abs(cx-c*(support-ahead)+s*left),
                                     B-Math.abs(cy-s*(support-ahead)-c*left));
 const gap=Math.min(gapAt(.074,-.055),gapAt(-.042,.04),gapAt(.076,.086));
 const rail=clamp((.143-gap)/.076,0,1);
 return .087+railHeight*rail*rail*(3-2*rail)
}
function lineOfCue(o,a,side=0,lift=0){
 // Spin offsets live in the plane perpendicular to the shaft. Rotate the
 // tip about the ball centre, keeping it on the sphere as the butt rises.
 const c=Math.cos(a),s=Math.sin(a),d=R*Math.sqrt(1-side*side-lift*lift),h=lift*R;
 const cx=o.x-s*side*R,cy=o.y+c*side*R;
 const inner=edgeDistance(cx,cy,c,s,0),outer=edgeDistance(cx,cy,c,s,railWidth);
 const natural=Math.max(clamp(inner+.082,.177,.36),outer-.46);
 const minimum=overRail(cy,s,B,h,d,overRail(cx,c,A,h,d,Math.asin(tilt)));
 const elevation=(height,length)=>Math.max(minimum,Math.asin((height-R)/hyp(length,h))-Math.atan2(h,length));
 const stance=cueStance(cx,cy,c,s,elevation(supportHeight(cx,cy,c,s,natural),natural));
 const reach=stance.back-.91+.093*stance.raised+.41*Math.abs(stance.correction);
 const support=Math.max(natural,reach);
 const height=supportHeight(cx,cy,c,s,support);
 const angle=elevation(height,support);
 const sn=Math.sin(angle),cs=Math.cos(angle),offset=d*cs-h*sn;
 const x=cx-c*offset,y=cy-s*offset,z=R+d*sn+h*cs;
 // Above the normal bridge pitch the fingers point down along the shaft.
 // Keep their pads on the rail and leave room for the tip during draw.
 const rise=Math.max(0,.052*cs+.077*sn-.075);
 const bridge=Math.max(reach,Math.min(support,(height-R-h*cs)/sn)+rise/sn)-d;
 const draw=Math.min(drawBack,bridge-.028);
 const follow=Math.max(0,Math.min(.066,(z-.0075)/sn,edgeDistance(x,y,-c,-s,-.009)/cs));
 return {x,y,z,c,s,angle,tilt:sn,flat:cs,bridge,draw,follow,stance,offset}
}
function reachToRail({x,y,c,s,flat}){
 return edgeDistance(x,y,c,s,railWidth)/flat
}
function clearance(q,o,a,side,lift){
 const line=lineOfCue(o,a,side,lift);
 const {x,y,z,c,s,flat,tilt}=line;
 const reach=reachToRail(line);
 // Swept volume: union of rounded taper at contact and a butt extension on draw.
 const k=.010/stick;
 for(const b of q){
  if(b.dead||b.id===o.id)continue;
  const dx=b.x-x,dy=b.y-y,dz=R-z,along=-(dx*c+dy*s)*flat+dz*tilt;
  // Minimum of squared axis distance minus (ball + varying cue radius)^2.
  for(const l of [clamp((along+k*(R+.006))/(1-k*k),0,stick),clamp(along,stick,stick+line.draw)]){
   if(hyp(dx+c*l*flat,dy+s*l*flat,dz-l*tilt)<R+shaftRadius(Math.min(l,stick)))
    return {ball:b.id,reason:'Мешает '+(b.id?'шар № '+b.id:'жёлтый шар')+' · смени угол или точку удара'}
  }
 }
 if(reach>stick-grip)return {reason:'Кий не достаёт · не хватает '+Math.ceil(100*(reach-stick+grip))+' см · зайди с другого борта'};
 return null
}
function ball(x,y,id=0){
 // Orientation in the viewer's Y-up frame. Different starting azimuths
 // keep the numbered caps from all pointing the same way in the rack.
 const yaw=.211+id*1.19998,sy=Math.sin(yaw),cy=Math.cos(yaw);
 const s=Math.sin(.535),c=Math.cos(.535);
 const orientation=[sy*s,sy*c,cy*s,cy*c];
 return {x,y,id,orientation,u:0,v:0,i:0,j:0,k:0,dead:false,banks:0}
}
function copyBalls(q){return q.map(b=>({...b,orientation:b.orientation.slice()}))}
function rack(){
 let q=[ball(-A*.53,0)],ids=pool?[1,10,2,6,8,15,9,4,12,3,7,14,5,11,13]:[1,10,2,6,15,7,9,4,12,3,8,14,5,11,13];
 for(let a=0;a<5;a++)for(let b=0;b<=a;b++)
 q.push(ball(A/2+a*(R+.00004)*Math.sqrt(3),(2*b-a)*(R+.00004),ids.shift()));
 return q
}
const inertia=2.5/R**2;
// Gameplay tuning only. Resolve slip once at impact, never in the forecast.
// Wear counts completed strokes since chalking; 2 safe strokes, dry at 6.
const dryTip=6;
function slipAngle(wear,{power,side,lift},random=Math.random){
 if(power<2||wear<=2)return 0;
 const dry=clamp((wear-2)/(dryTip-2),0,1),force=(power-1)/4;
 const spin=clamp(2*hyp(side,lift),0,1);
 const risk=dry*force*(.07+.32*spin+.11*Math.max(0,2*lift));
 if(random()>=risk)return 0;
 const sample=random()*2-1;
 return (sample<0?-1:1)*(.25+.75*Math.abs(sample))*force*(.35+.75*spin)*pi/180
}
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
function roll(o){
 // Angular velocity is axial, so swapping the vertical and depth axes
 // reverses its sign. Compose the full rotation to retain the number's roll.
 const x=-o.i*dt/2,y=-o.k*dt/2,z=-o.j*dt/2;
 if(!(x||y||z))return;
 const q=o.orientation,[a,b,c,w]=q;
 const f=1/Math.sqrt(1+x*x+y*y+z*z);
 q[0]=f*(a+w*x+y*c-z*b);
 q[1]=f*(b+w*y+z*a-x*c);
 q[2]=f*(c+w*z+x*b-y*a);
 q[3]=f*(w-x*a-y*b-z*c);
}
function pocketIndex(o){
 let nearest=Infinity,index=0;
 for(let i=0;i<holes.length;i++){
  const [x,y]=holes[i],d=(o.x-x)**2+(o.y-y)**2;
  if(d<nearest){nearest=d;index=i}
 }
 return index
}
function step(q,onDrop,events){
 let knock=0,thump=0,drops=0;
 for(let o of q)if(!o.dead){cloth(o);roll(o);o.x+=dt*o.u;o.y+=dt*o.v}
 for(let k=0;k<q.length;k++){
 let a=q[k];if(a.dead)continue;
 for(let j=k+1;j<q.length;j++)if(!q[j].dead){
  const v=pair(a,q[j]);knock=Math.max(knock,v);
  if(events&&v>0&&events.first==null&&(a.id===0||q[j].id===0))events.first=a.id||q[j].id;
 }
 if(Math.abs(a.x)<A-R&&Math.abs(a.y)<B-R)continue;
 for(let r of rails){
  const v=cushion(a,r);thump=Math.max(thump,v);
  if(events&&events.first!=null&&v>.015)events.rails.add(a.id);
 }
 if(Math.abs(a.x)>A+.002||Math.abs(a.y)>B+.002){
  a.dead=true;
  if(events)events.drops.push(a.id);
  a.pocket=pocketIndex(a);
  a.order=q.reduce((n,b)=>n+Number(b.dead),0)-1;
  drops++;
  if(onDrop)onDrop(a);
 }
 }
 return [knock,thump,drops]
}
function rolling(q){return q.some(o=>!o.dead&&(hyp(o.u,o.v)>.0001||hyp(o.i,o.j)>.005))}
const speeds=[1.35,2.67,3.96,5.86,8];

function speedAt(power){
 const n=power-1,k=Math.min(3,Math.floor(n));
 return speeds[k]+(speeds[k+1]-speeds[k])*(n-k)
}
return {pool,dryTip,slipAngle,R,A,B,dt,contactTime,strokeEnd,copyBalls,pi,TAU,clamp,hyp,rails,holes,stick,grip,drawBack,tilt,flat,railWidth,railHeight,shaftRadius,lineOfCue,reachToRail,clearance,ball,rack,strike,cloth,pair,cushion,step,rolling,speedAt,pocketIndex};
}
const {dryTip,slipAngle,R,A,B,dt,contactTime,strokeEnd,copyBalls,pi,TAU,clamp,hyp,rails,holes,stick,grip,drawBack,tilt,flat,railWidth,railHeight,shaftRadius,lineOfCue,reachToRail,clearance,ball,rack,strike,cloth,pair,cushion,step,rolling,speedAt,pocketIndex}=engine();
module.exports={dryTip,slipAngle,R,A,B,dt,contactTime,strokeEnd,copyBalls,pi,TAU,clamp,hyp,rails,holes,stick,grip,drawBack,tilt,flat,railWidth,railHeight,shaftRadius,lineOfCue,reachToRail,clearance,ball,rack,strike,cloth,pair,cushion,step,rolling,speedAt,pocketIndex};
module.exports.eight=engine(true);
