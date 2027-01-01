import {Color,Group,InstancedBufferAttribute,InstancedMesh,Matrix4,Quaternion,Vector3} from 'three';
import {seats,barSpots,layout} from '../movement.cjs';
import {drinks} from '../club.cjs';
import {clamp,TAU} from '../physics.cjs';
const {coasterDepth,coasterLeft}=layout;

const lerp=(a,b,t)=>a+(b-a)*t;
const mixAngle=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t;
const ease=t=>t*t*(3-2*t);
const up=new Vector3(0,1,0);

// The saved walking position is always clear of furniture. Only the rendered
// body and its camera travel to the seat, including in the spectator view.
export class LoungeMotion {
  constructor(clips){
    this.height={};
    for(const name of ['SitStool','SitSofa']){
      this.height[name]=clips.find(c=>c.name===name).tracks.find(t=>t.name==='Hips.position').createInterpolant();
    }
  }

  sample(p,dt,snap=false){
    if(!p||p.aim){this.last=this.from=null;return p}
    const seat=seats[p.seat];
    const goal=seat;
    const key=seat?'seat'+p.seat:'walk';
    if(snap||!this.last){
      this.from=null;
      this.time=.7;
    }else if(key!==this.last.key){
      this.from=this.last;
      this.time=0;
    }
    if(!goal&&!this.from){
      this.last={...p,key,bodyAngle:p.a};
      return p;
    }
    this.time+=dt;
    const v={...p,key,x:goal?.x??p.x,y:goal?.y??p.y,
      bodyAngle:seat?.a??p.a};
    if(seat){
      v.sit=seat.bar>=0?'SitStool':'SitSofa';
      v.sitTime=this.time<.7?this.time:.7+(this.time-.7)%4.8;
    }
    if(this.from){
      const f=this.from,duration=(f.sit||seat) ? .7 : .45;
      const t=clamp(this.time/duration,0,1);
      const u=ease(t);
      if(t<1){
        for(const k of ['x','y','pitch'])v[k]=lerp(f[k],v[k],u);
        for(const k of ['a','bodyAngle'])v[k]=mixAngle(f[k],v[k],ease(Math.min(1,t*1.35)));
        if(!seat&&f.sit){
          v.sit=f.sit;
          v.sitTime=Math.min(.7,f.sitTime)*(1-t);
        }
      }else this.from=null;
    }
    if(v.sit)v.eyeOffset=this.height[v.sit].evaluate(v.sitTime)[1]-.933;
    this.last=v;
    return v;
  }
}

// All drinks use one set of Blender meshes. Lifting a glass moves that same
// instance, so an opponent never sees a second glass left on the counter.
export class Bar {
  constructor(hall,material,clips){
    const motion=clips.find(c=>c.name==='Swirl');
    this.ice=['IceA','IceB'].map(name=>{
      const sample=key=>motion.tracks.find(t=>t.name===name+'.'+key).createInterpolant();
      const pos=sample('position'),rot=sample('quaternion');
      return phase=>{
        const t=(phase/TAU%1+1)%1*motion.duration;
        return {position:new Vector3().fromArray(pos.evaluate(t)),rotation:new Quaternion().fromArray(rot.evaluate(t))};
      };
    });
    this.group=new Group();
    this.rest=barSpots.map(p=>new Matrix4().makeTranslation(p.x-coasterLeft,1.277,-coasterDepth));
    this.none=new Matrix4().makeTranslation(0,-12,0);
    this.capacity=16;
    this.tints=drinks.map(d=>new Color(d.color));
    this.pieces=[];
    for(const name of ['Tumbler','Bourbon','IceCube0','IceCube1']){
      const model=hall.getObjectByName(name);
      model.removeFromParent();
      model.traverse(o=>{
        if(!o.isMesh)return;
        const mesh=new InstancedMesh(o.geometry,material(o.material),this.capacity);
        mesh.count=0;
        if(name==='Bourbon'){
          mesh.material.color.setScalar(o.material.name==='Honey'?1.25:.84);
          mesh.material.emissive.set(0);
          mesh.geometry.setAttribute('wave',new InstancedBufferAttribute(new Float32Array(this.capacity*3),3));
          mesh.setColorAt(0,this.tints[0]);
        }
        mesh.renderOrder=name.startsWith('IceCube')?1:2;
        mesh.frustumCulled=false;
        this.group.add(mesh);
        this.pieces.push({mesh,name});
      });
    }
    this.group.visible=false;
  }

  set(index,{matrix,fill,swirl,kind=0,ice=true,index:spot}){
    matrix??=this.rest[spot];
    const phase=swirl?.angle||0;
    const spin=(swirl?.speed||0)/10.6;
    const rollX=.165*(swirl?.x||0)+.16*spin*Math.sin(phase);
    const rollZ=.165*(swirl?.y||0)-.16*spin*Math.cos(phase);
    const liquid=matrix.clone().multiply(new Matrix4().makeTranslation(0,-.046*(1-fill),0))
      .scale(new Vector3(1,fill,1));
    // The top ring of the whisky and each floating cube use the same
    // gravity vector in the tilted glass. Keep the two paths inside the rim.
    const vertical=up.clone().applyQuaternion(new Quaternion().setFromRotationMatrix(matrix).invert());
    const slopeX=rollX-vertical.x/Math.max(.35,vertical.y);
    const slopeZ=rollZ-vertical.z/Math.max(.35,vertical.y);
    const level=new Quaternion().setFromUnitVectors(up,new Vector3(-slopeX,1,-slopeZ).normalize());
    const cubes=this.ice.map(sample=>{
      const {position,rotation}=sample(phase);
      const h=position.x*slopeX+position.z*slopeZ;
      position.y=clamp(position.y-.057*(1-fill)+h,-.03,.04);
      rotation.premultiply(level);
      return matrix.clone().multiply(new Matrix4().makeRotationFromQuaternion(rotation).setPosition(position));
    });
    for(const {mesh,name} of this.pieces){
      let transform=matrix;
      if(name==='Bourbon'){
        const wave=mesh.geometry.attributes.wave;
        wave.setXYZ(index,rollX,rollZ,spin*spin);
        wave.needsUpdate=true;
        mesh.setColorAt(index,this.tints[kind]);
        mesh.instanceColor.needsUpdate=true;
        transform=fill<=.002?this.none:liquid;
      }else if(name.startsWith('IceCube'))transform=ice?cubes[Number(name.at(-1))]:this.none;
      mesh.setMatrixAt(index,transform);
      mesh.instanceMatrix.needsUpdate=true;
    }
  }

  update(actors,orders=[]){
    // The coaster is a pickup location, never a glass ID. Two guests can
    // carry drinks ordered at the same place at completely different times.
    const list=orders.slice();
    for(const a of actors)if(a.glass)list.push(a.glass);
    this.group.visible=list.length>0;
    if(list.length>this.capacity){
      while(list.length>this.capacity)this.capacity*=2;
      for(const part of this.pieces){
        const old=part.mesh;
        const mesh=part.mesh=new InstancedMesh(old.geometry,old.material,this.capacity);
        if(part.name==='Bourbon'){
          mesh.geometry.setAttribute('wave',new InstancedBufferAttribute(new Float32Array(3*this.capacity),3));
        }
        mesh.renderOrder=old.renderOrder;
        mesh.frustumCulled=false;
        this.group.remove(old);
        this.group.add(mesh);
        old.dispose();
      }
    }
    for(const p of this.pieces)p.mesh.count=list.length;
    for(let i=0;i<list.length;i++)this.set(i,list[i]);
  }
}
