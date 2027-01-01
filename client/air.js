import {DynamicDrawUsage, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Vector3} from 'three';

export const lights=[[0,0],[-1.16,0],[1.16,0],[-5.22,0],[5.22,0],
  [-5.22,-1.16],[5.22,1.16],[-5.22,1.16],[5.22,-1.16]];

// Dust motes drift slowly into the lamp beams on the Blender Air action.
export class Air {
  constructor(model){
    this.group=new Group();
    const clip=model.animations.find(c=>c.name==='Air');
    const sample=name=>clip.tracks.find(t=>t.name===name).createInterpolant();
    this.duration=clip.duration;
    this.paths=Array.from({length:3},(_,i)=>({
      position:sample('Mote'+i+'.position'),scale:sample('Mote'+i+'.scale')
    }));
    const particle=model.scene.getObjectByName('FineDust0');
    this.night=new InstancedMesh(particle.geometry,new MeshBasicMaterial({
      color:0xffe6bc,transparent:true,opacity:.43,depthWrite:false
    }),this.paths.length*lights.length);
    this.night.instanceMatrix.setUsage(DynamicDrawUsage);
    this.night.frustumCulled=false;
    this.group.add(this.night);
    this.dust=Array.from({length:4},(_,i)=>{
      const part=model.scene.getObjectByName('Specks'+i);
      const mat=new MeshBasicMaterial({color:part.material.color,transparent:true,opacity:.59,depthWrite:false});
      const mesh=new Mesh(part.geometry,mat);
      this.group.add(mesh);
      return {mesh,drift:sample('Drift'+i+'.position')};
    });
    this.matrix=new Matrix4();
    this.position=new Vector3();
    this.scale=new Vector3();
  }

  update(time,day,eco){
    for(const {mesh,drift} of this.dust){
      mesh.visible=day;
      if(day)mesh.position.fromArray(drift.evaluate(time%this.duration));
    }
    this.night.visible=!day;
    if(day)return;
    const {position,scale,matrix}=this;
    let count=0;
    for(let i=0;i<lights.length;i++){
      const [x,z]=lights[i];
      const t=(time*.73+i*1.271)%this.duration;
      for(let j=0;j<this.paths.length;j+=eco?2:1){
        const path=this.paths[j];
        scale.fromArray(path.scale.evaluate(t));
        if(scale.x<.18)continue;
        position.fromArray(path.position.evaluate(t));
        position.x+=x;position.y+=2.095;position.z+=z;
        matrix.makeScale(scale.x,scale.y,scale.z).setPosition(position);
        this.night.setMatrixAt(count++,matrix);
      }
    }
    this.night.count=count;
    this.night.instanceMatrix.needsUpdate=true;
  }
}
