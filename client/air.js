import {DoubleSide, DynamicDrawUsage, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Quaternion, Vector3} from 'three';

export const lights=[[0,0],[-1.16,0],[1.16,0],[-5.22,0],[5.22,0],
  [-5.22,-1.16],[5.22,1.16],[-5.22,1.16],[5.22,-1.16]];

// The armature in Mechanisms.blend provides the motion. One instance for
// each flight path at each lamp keeps the whole swarm to two draw calls.
export class Air {
  constructor(model){
    this.group=new Group();
    const clip=model.animations.find(c=>c.name==='Air');
    const sample=name=>clip.tracks.find(t=>t.name===name).createInterpolant();
    this.duration=clip.duration;
    this.flights=Array.from({length:12},(_,i)=>({
      position:sample('Midge'+i+'.position'),
      rotation:sample('Midge'+i+'.quaternion'),
      scale:sample('Midge'+i+'.scale')
    }));
    this.swarms=model.scene.getObjectByName('Moth0').children.map(part=>{
      const mat=new MeshBasicMaterial({color:part.material.color,side:DoubleSide});
      const mesh=new InstancedMesh(part.geometry,mat,this.flights.length*lights.length);
      mesh.instanceMatrix.setUsage(DynamicDrawUsage);
      mesh.frustumCulled=false;
      this.group.add(mesh);
      return mesh;
    });
    this.dust=Array.from({length:4},(_,i)=>{
      const part=model.scene.getObjectByName('Specks'+i);
      const mat=new MeshBasicMaterial({color:part.material.color,transparent:true,opacity:.59,depthWrite:false});
      const mesh=new Mesh(part.geometry,mat);
      this.group.add(mesh);
      return {mesh,drift:sample('Drift'+i+'.position')};
    });
    this.matrix=new Matrix4();
    this.position=new Vector3();
    this.rotation=new Quaternion();
    this.scale=new Vector3();
  }

  update(time,day,eco){
    for(const {mesh,drift} of this.dust){
      mesh.visible=day;
      if(day)mesh.position.fromArray(drift.evaluate(time%this.duration));
    }
    for(const mesh of this.swarms)mesh.visible=!day;
    if(day)return;
    const {position,rotation,scale,matrix}=this;
    let count=0;
    for(let i=0;i<lights.length;i++){
      const [x,z]=lights[i];
      const t=(time+i*1.271)%this.duration;
      for(let j=0;j<this.flights.length;j+=eco?2:1){
        const path=this.flights[j];
        position.fromArray(path.position.evaluate(t));
        position.x+=x;position.y+=2.095;position.z+=z;
        rotation.fromArray(path.rotation.evaluate(t));
        scale.fromArray(path.scale.evaluate(t));
        matrix.compose(position,rotation,scale);
        for(const mesh of this.swarms)mesh.setMatrixAt(count,matrix);
        count++;
      }
    }
    for(const mesh of this.swarms){
      mesh.count=count;
      mesh.instanceMatrix.needsUpdate=true;
    }
  }
}
