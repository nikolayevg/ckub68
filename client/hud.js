import {pool,paint,localPoint,A,B,R,contactTime,clamp,holes,hyp,TAU} from './table.js';
import {setup,dot,$,sphere} from './panels.js';
import {drawForecast} from './forecast.js';

const map=$('map'),tip=$('tip');
let dots=[],tr=0;
export function closestBall(x,y){
  let best=14, chosen=null;
  for(const a of dots){
    const d=hyp(x-a.x,y-a.y);
    if(d<best){best=d;chosen=a.o}
  }
  return chosen;
}

export function mini(q,local,peer,block,highlight,limited){
  if(!map.clientWidth)return;
  const [c,w,h]=setup(map),s=Math.min((w-23)/(2*A),(h-22)/(2*B));
  c.translate(w/2,h/2);
  function box(x,y,col){c.fillStyle=col;c.fillRect(-x,-y,2*x,2*y)}
  box(s*A+7,s*B+7,'#ad7a47');box(s*A+6,s*B+6,'#533728');
  box(s*A+3,s*B+3,'#083e34');box(s*A,s*B,'#196653');
  for(const [x,y] of holes)dot(c,s*x,s*y,4,'#061410');
  drawForecast(c,s,$('legend'),limited);
  const preview=local.aim||peer?.aim;
  const aim=preview?.stroke>=contactTime?null:preview;
  if(aim){
    c.save();c.translate(aim.x*s,aim.y*s);c.rotate(aim.angle);
    c.fillStyle='#ffcf80';c.beginPath();c.moveTo(-8,0);c.lineTo(-21,-4);c.lineTo(-21,4);c.fill();c.restore();
  }
  dots=[];
  for(const o of q)if(!o.dead){
    const p=aim?.id===o.id?aim:o;
    const x=s*p.x,y=s*p.y,r=Math.max(R*s,2.4);
    dots.push({o,x:x+w/2,y:y+h/2});
    if(block?.ball===o.id)dot(c,x,y,r+3,'#ff5539');
    if(o.id===highlight){dot(c,x,y,r+3,'#ffbf57');dot(c,x,y,r+1.6,'#163730')}
    dot(c,x,y,r+.38,'#152e25');dot(c,x,y,r-.18,pool?paint(o.id):o.id?'#fff9df':'#ffb82c');
    if(pool&&o.id>8){c.fillStyle='#fff';c.fillRect(x-r*.73,y-r*.22,1.46*r,.44*r)}
  }
  function marker(p,color){
    if(!p||p.aim)return;
    if(pool){const [x,y]=localPoint(p.x,p.y);p={x,y,a:p.a+Math.PI/2}}
    const t=Math.max(1,Math.abs(p.x)/(A+8/s),Math.abs(p.y)/(B+8/s));
    c.save();
    c.translate(s*p.x/t,s*p.y/t);c.rotate(p.a);
    c.strokeStyle='#11221f';c.lineWidth=1.5;c.fillStyle=color;
    c.beginPath();c.moveTo(6,0);c.lineTo(-4,-4);c.lineTo(-2,0);c.lineTo(-4,4);
    c.closePath();c.stroke();c.fill();
    c.restore();
  }
  marker(peer,'#b1e3ff');
  marker(local,'#ffd168');
}

export function target(chosen,side,lift){
  if(!tip.clientWidth)return;
  const [c,w,h]=setup(tip),x=w/2,y=h/2,r=tr=Math.min(x,y)-5;
  sphere(c,x,y,r,!pool&&!chosen.id);
  c.strokeStyle='#26312a66';c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke();
  c.setLineDash([3,3]);c.beginPath();c.arc(x,y,r/2,0,TAU);c.stroke();c.setLineDash([]);
  dot(c,x+side*r,y-lift*r,7,'#fffae7');dot(c,x+side*r,y-lift*r,5,'#b03722');
  $('spin').textContent=[lift>.025?'Накат':lift<-.025?'Оттяжка':'',side>.025?'Правый':side<-.025?'Левый':''].filter(Boolean).join(' · ')||'Центр';
  $('offset').textContent='X '+(side*R*1000).toFixed(1)+' мм\nY '+(lift*R*1000).toFixed(1)+' мм';
}
export function spinAt(x,y){
  x-=tip.clientWidth/2;y=tip.clientHeight/2-y;
  const d=Math.max(tr,2*hyp(x,y),1);
  return [x/d,y/d];
}
