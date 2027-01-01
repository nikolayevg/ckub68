import {A,B,R,dt,copyBalls,TAU,hyp,cloth,strike,pair,cushion,step,rails,rolling} from './table.js';
// Match hints are local and end at the first contact.
export function firstLine(balls,source,a,power,side,lift){
 const b=balls.filter(o=>!o.dead).map(o=>({...o}));
 const cue=b.find(o=>o.id===source.id),start=[cue.x,cue.y];
 strike(cue,a,power,side,lift);
 function moveOne(o){cloth(o);o.x+=dt*o.u;o.y+=dt*o.v}
 function edge(o){
  if(Math.abs(o.x)<A-R&&Math.abs(o.y)<B-R)return false;
  for(const r of rails)if(cushion(o,r)>0)return true;
  return Math.abs(o.x)>A+.002||Math.abs(o.y)>B+.002
 }
 let hit=null;
 flight:for(let i=0;i<40/dt;i++){
  moveOne(cue);
  for(const o of b){
   if(o===cue||Math.abs(o.x-cue.x)>2*R||Math.abs(o.y-cue.y)>2*R)continue;
   if((b.indexOf(o)<b.indexOf(cue)?pair(o,cue):pair(cue,o))>0){hit=o;break flight}
  }
  if(edge(cue)||!rolling([cue]))break
 }
 const end=[cue.x,cue.y],paths=[{gold:true,points:[start,end]}];
 if(!hit)return {paths,end};
 // Short departures only. A second contact terminates that branch, not a new shot.
 const rest=b.filter(o=>o!==cue&&o!==hit);
 const arms=[cue,hit].map(o=>({o,gold:o===cue,points:[[o.x,o.y]],length:0,done:false}));
 function touching(o,p){return (o.x-p.x)**2+(o.y-p.y)**2<4*R*R-1e-14}
 for(let i=0;i<.28/dt;i++){
  for(const t of arms)if(!t.done){
   const o=t.o,x=o.x,y=o.y;
   moveOne(o);
   if(rest.some(p=>touching(o,p))){t.points.push([x,y]);t.done=true;continue}
   t.done=edge(o)||!rolling([o]);
   const d=hyp(o.x-x,o.y-y),left=.32-t.length;
   if(d>=left){o.x=x+(o.x-x)*left/d;o.y=y+(o.y-y)*left/d;t.done=true}
   t.length+=Math.min(left,d);
   if(i%5===4||t.done||i+1>=.28/dt)t.points.push([o.x,o.y])
  }
  if(arms.every(t=>t.done)||touching(cue,hit))break
 }
 for(const t of arms)if(t.length>.004&&t.points.length>1)paths.push({gold:t.gold,points:t.points});
 return {paths,end,hit:hit.id}
}

function paintLine(c,s,shortLine){
 if(!shortLine)return;
 const point=([x,y])=>[x*s,y*s];
 c.save();c.lineJoin=c.lineCap='round';
 for(const {gold,points} of shortLine.paths){
  c.strokeStyle=gold?'#ffd166ed':'#c3fff4f5';c.lineWidth=s?1.8:2;
  c.beginPath();for(const p of points)c.lineTo(...point(p));c.stroke()
 }
 const [x,y]=shortLine.end;
 c.beginPath();
 c.arc(s*x,s*y,Math.max(2.4,s*R),0,TAU);
 c.strokeStyle='#ffdb83d9';c.lineWidth=1.3;c.stroke();c.restore()
}

let traceKey='',traces=null,job,shortLine=null;
export function predict(q,chosen,angle,speed,side,lift,limited,active,onReady){
 const key=active?[limited,angle,speed,side,lift,chosen.id,...q.flatMap(o=>[o.id,o.x,o.y,o.dead])].join('|'):'';
 if(traceKey===key)return limited?shortLine:traces&&{paths:traces.map(p=>({gold:p.cue,points:p.points}))};
 traceKey=key;traces=shortLine=null;clearTimeout(job);
 if(!key)return null;
 if(limited){
  shortLine=firstLine(q,chosen,angle,speed,side,lift);
  return shortLine;
 }
 // Forecast positions and rotations stay independent of the live balls.
 let clone=copyBalls(q),a=angle,cueBall=clone[q.indexOf(chosen)];
 strike(cueBall,a,speed,side,lift);
 let paths=clone.map(o=>({cue:o===cueBall,points:[[o.x,o.y]],sunk:o.dead})),ticks=0;
 function batch(){
 if(key!==traceKey)return;
 let start=performance.now(),moving=true;
 do{
 let [impact,bank,drop]=step(clone);ticks++;
 if(impact||bank||drop||ticks%5===0)clone.forEach((o,i)=>{
 let path=paths[i],p=path.points,[x,y]=p[p.length-1];
 if(!path.sunk&&((o.x-x)**2+(o.y-y)**2>.0001||drop&&o.dead||((impact||bank)&&(o.x!==x||o.y!==y))))p.push([o.x,o.y]);
 path.sunk=o.dead
 });
 moving=rolling(clone)
 }while(moving&&ticks<40/dt&&performance.now()-start<5);
 if(moving&&ticks<40/dt){job=setTimeout(batch,0);return}
 clone.forEach((o,i)=>paths[i].points.push([o.x,o.y]));
 traces=paths.filter(p=>p.points.length>2).sort((a,b)=>a.cue-b.cue);
 onReady({paths:traces.map(p=>({gold:p.cue,points:p.points}))})
 }
 job=setTimeout(batch,60)
}

export function drawForecast(c,s,legend,limited){
 if(limited){
  legend.textContent=shortLine?'До касания':'';
  paintLine(c,s,shortLine);
  return
 }
 legend.textContent=!traceKey?'':!traces?'Расчёт…':'Прогноз';
 if(!traces)return;
 c.save();c.lineJoin='round';c.lineCap='round';
 for(let {cue,points,sunk} of traces){
 let color=cue?'#ffcd57':'#d5fff1bf';
 c.strokeStyle=color;c.lineWidth=cue?1.8:1.05;
 c.beginPath();for(let [x,y] of points)c.lineTo(x*s,y*s);c.stroke();
 // Direction markers stay spaced in screen pixels, independent of ball speed.
 let gap=0,base=points[0];
 for(let p of points){
 let dx=s*(p[0]-base[0]),dy=s*(p[1]-base[1]),d=hyp(dx,dy);
 if(d<1)continue;
 base=p;gap+=d;
 if(gap<29)continue;
 gap=-34;
 c.save();c.translate(p[0]*s,p[1]*s);c.rotate(Math.atan2(dy,dx));c.fillStyle=color;
 c.beginPath();c.moveTo(3,0);c.lineTo(-3,-2.5);c.lineTo(-3,2.5);c.closePath();c.fill();c.restore()
 }
 let [x,y]=points[points.length-1];
 c.beginPath();c.arc(x*s,y*s,Math.max(2.2,s*R),0,TAU);c.strokeStyle=sunk?'#ff826e':color;c.stroke()
 }
 c.restore()
}
