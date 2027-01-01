import {R,A,B,TAU,pi,hyp,clamp,holes,stick,shaftRadius} from '../physics.cjs';
import {splices} from './cue-finish.js';
import {finishFor} from '../profiles.cjs';

export const $=s=>document.getElementById(s);
export function pointer(el,e){let b=el.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}

export function setup(el){
 let w=el.clientWidth,h=el.clientHeight,k=Math.min(devicePixelRatio||1,2),c=el.getContext('2d');
 if(el.width!==Math.round(w*k)||el.height!==Math.round(h*k)){el.width=Math.round(w*k);el.height=Math.round(h*k)}
 c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,w,h);return [c,w,h]
}


export function grad(ctx,x,y,r,...stops){
 let a=ctx.createRadialGradient(x,y,0,x,y,r);stops.forEach((v,i)=>a.addColorStop(i/(stops.length-1),v));return a
}
export function dot(c,x,y,r,col){
 c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
}

export function sphere(c,x,y,r,yellow){
 c.save();c.translate(x,y);c.scale(r,r);
 dot(c,0,0,1,grad(c,-.28,-.43,1.51,...(yellow?['#fff2ae','#ffcf4c','#e99b16','#945412','#423522']:['#fffffa','#faf7e9','#e3ded0','#a19e92','#494d45'])));
 c.save();c.scale(1,.32);dot(c,-.3,-1.92,.22,'#ffffffcd');dot(c,.29,-1.92,.14,'#fff9');c.restore();
 c.restore()
}

function paintCue(skin,style,face){
 const [wood,butt,wrap,metal,inlay]=finishFor(skin,style);
 function band(a,b,col,u=-1,v=1){face([[a,u],[a,v],[b,v],[b,u]],col)}
 band(0,stick,wood);
 band(.006,.034,'#fff0cf');band(.034,.038,metal);
 band(.038,.041,wrap);band(.004,.006,'#4d3023');band(0,.004,'#4289aa');
 for(let i=0;i<7;i++){
  const l=.052+.041*i,w=-.87+.244*i;
  face([[l,w],[l+.11,w+.048],[.73,w+.017],[.57,w-.02]],'#32190031')
 }
 band(.48,stick,butt);
 for(const [lo,hi] of splices){
  for(const [scale,color] of [[1,hi<.575?butt:wood],[.72,hi<.575?wood:butt]]){
   face(Array.from({length:48},(_,i)=>{
    const t=TAU*i/48;
    return [(lo+hi)/2+(hi-lo)*.5*scale*Math.cos(t),.82*scale*Math.sin(t)]
   }),color)
  }
 }
 band(1.05,1.43,wrap);
 for(let l=1.054;l<1.427;l+=.008)face([[l,-1],[l+.002,-1],[l+.009,1],[l+.007,1]],'#ffffff23');
 for(const l of [.061,.617,.786,1.03,1.43,1.558]){
  band(l,l+.018,wrap);band(l+.002,l+.005,metal);band(l+.01,l+.015,inlay)
 }
 for(const l of [.707,.918,1.502]){
  face([[l-.049,0],[l,-.62],[l+.049,0],[l,.62]],metal);
  face([[l-.029,0],[l,-.39],[l+.029,0],[l,.39]],inlay)
 }
 band(1.575,stick,'#171514');
 for(const [u,v,col] of [[-1,-.72,'#190a034d'],[-.65,-.19,'#fffada47'],[-.51,-.39,'#ffffff8a'],[.13,1,'#1c080528'],[.5,1,'#10050848'],[.81,1,'#0c090862']])band(0,stick,col,u,v)
}

export function previewCue(cv,skin,style){
  cv.width=900;cv.height=62;
  const ctx=cv.getContext('2d');
  paintCue(skin,style,(pts,col)=>{
    ctx.beginPath();
    for(const [l,t] of pts)ctx.lineTo(8+884*l/stick,31+1600*shaftRadius(l)*t);
    ctx.closePath();ctx.fillStyle=col;ctx.fill()
  });
}
