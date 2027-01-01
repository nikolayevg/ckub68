import physics from '../physics.cjs';
export const pyramid=physics;
export let {pool,dryTip,slipAngle,R,A,B,dt,contactTime,strokeEnd,copyBalls,pi,TAU,clamp,hyp,rails,holes,stick,grip,drawBack,tilt,flat,railWidth,railHeight,shaftRadius,lineOfCue,reachToRail,clearance,ball,rack,strike,cloth,pair,cushion,step,rolling,speedAt,pocketIndex}=physics;
export function selectTable(eight){
 ({pool,dryTip,slipAngle,R,A,B,dt,contactTime,strokeEnd,copyBalls,pi,TAU,clamp,hyp,rails,holes,stick,grip,drawBack,tilt,flat,railWidth,railHeight,shaftRadius,lineOfCue,reachToRail,clearance,ball,rack,strike,cloth,pair,cushion,step,rolling,speedAt,pocketIndex}=eight?physics.eight:physics);
}
// Local x runs along the right-hand table towards the bar.
export const worldPoint=(x,y)=>pool?[5.22+y,-x]:[x,y];
export const localPoint=(x,y)=>pool?[-y,x-5.22]:[x,y];
export const colors=['#fffdf3','#faca16','#1648cb','#d62334','#69389e','#ed6718','#188352','#8c2331','#161623'];
export const paint=id=>colors[id>8?id-8:id];
