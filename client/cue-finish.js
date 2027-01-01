import {BufferGeometry,Float32BufferAttribute,LatheGeometry,Vector2,Mesh,DataTexture,SRGBColorSpace,LinearFilter} from 'three';
import {shaftRadius,TAU} from '../physics.cjs';

// Same wear pattern on the rounded leather and the enlarged HUD disc.
// Thresholding a fixed field exposes more leather without flickering.
const textures=[];
export function chalkMap(wear){
  if(textures[wear])return textures[wear];
  const size=64,data=new Uint8Array(size*size*4);
  for(let i=0;i<size*size;i++){
    const x=(i%size-32)/32,y=(Math.floor(i/size)-32)/32;
    const grain=(Math.sin(i*12.98)*43758.54)%1;
    const field=Math.sin(9*x+2*Math.cos(y*7))+Math.cos(10*y+3*x)+.65*Math.sin(16*(x-y));
    const bare=wear>0&&field+.36*grain<wear*.62-3;
    const rgb=bare?[111,68,46]:[69,157,191];
    for(let k=0;k<3;k++)data[i*4+k]=rgb[k]+grain*18+field*6;
    data[i*4+3]=255;
  }
  const map=new DataTexture(data,size,size);
  map.colorSpace=SRGBColorSpace;
  map.magFilter=map.minFilter=LinearFilter;
  map.needsUpdate=true;
  return textures[wear]=map;
}

export function tipGeometry(){
  // Pole at the original contact point. Rear edge meets the ferrule at 5 mm.
  const profile=[];
  for(let n=0;n<=12;n++){
    const t=n*Math.PI/28;
    profile.push(new Vector2(.006*Math.sin(t),.0026*(1-Math.cos(t))));
  }
  profile.push(new Vector2(.006,.0026),new Vector2(shaftRadius(.005),.005));
  const g=new LatheGeometry(profile,32);
  const {position,uv}=g.attributes;
  for(let i=0;i<position.count;i++)uv.setXY(i,.5+position.getX(i)/.0122,.5+position.getZ(i)/.0122);
  return g;
}

// Long oval wood splices draped over the tapered shaft, between brass bands.
// Use the opposite wood from the selected finish, not a hardcoded decal.
export const splices=[[.083,.177],[.19,.353],[.365,.55],[.646,.772],[.815,1.027],[1.447,1.548]];
export function spliceWood(cue,materials){
  for(const [front,wood] of [[true,'CueButt'],[false,'CueShaft']]){
    const pos=[],norm=[],indices=[];
    for(const [lo,hi] of splices){
      if((hi<.575)!==front)continue;
      for(let j=0;j<4;j++){
        const start=pos.length/3;
        for(let i=0;i<=24;i++){
          const t=Math.PI*i/24,y=lo+(hi-lo)*(.5-.5*Math.cos(t));
          const r=shaftRadius(y)+.00014;
          for(let k=0;k<=8;k++){
            const angle=TAU*j/4+(k/4-1)*.52*Math.sin(t);
            const x=Math.sin(angle),z=Math.cos(angle);
            pos.push(r*x,y,r*z);
            norm.push(x,-.00625,z);
            if(i&&k){
              const a=start+i*9+k;
              indices.push(a-10,a-9,a,a-10,a,a-1);
            }
          }
        }
      }
    }
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(pos,3));
    g.setAttribute('normal',new Float32BufferAttribute(norm,3));
    g.setIndex(indices);
    const mesh=new Mesh(g,materials[wood]);
    mesh.name='Splices'+wood;
    mesh.receiveShadow=true;
    cue.add(mesh);
  }
}
