import {InstancedMesh,Matrix4,Quaternion,Vector3} from 'three';
import {attachParts} from './avatar.js';
import {barSpots,layout} from '../movement.cjs';
import {clamp} from '../physics.cjs';
import {drinks,recordChange,records,serving} from '../club.cjs';
import {dartFlight,resetTime} from '../darts.cjs';

const label=[0xb74239,0x337970,0xd18c35];
const smooth=t=>t*t*(3-2*t);
const deck=/^(OldDisc|Disc|Pickup|Gripper)$/;
const exclude=/^(Machine|OldDisc|Disc|Pickup|Gripper|Staff|Tap|Volley|DoorWest|DoorEast)$/;
const worldX=spot=>barSpots[spot].x-layout.coasterLeft;
const forward=new Vector3(0,0,1);
const stored=new Quaternion().setFromAxisAngle(new Vector3(1,0,0),Math.PI/2);

// One armature in Blender with several wholly independent clocks. Only
// sample the bones owned by the active action at each station.
function channel(model,name,include){
  const clip=model.animations.find(c=>c.name===name);
  const tracks=[];
  for(const t of clip.tracks){
    const [bone,key]=t.name.split('.');
    if(!include(bone))continue;
    const target=model.scene.getObjectByName(bone);
    tracks.push({value:target[key],sampler:t.createInterpolant()});
  }
  return time=>{
    const f=clamp(time,0,clip.duration);
    for(const t of tracks)t.value.fromArray(t.sampler.evaluate(f));
  };
}
export class Service {
  constructor(model,material,hall){
    this.group=model.scene;
    attachParts(this.group,'Service');
    this.colors={};
    const get=name=>this.group.getObjectByName(name);
    this.group.traverse(o=>{
      if(!o.isMesh)return;
      this.colors[o.material.name]=o.material=material(o.material);
      o.receiveShadow=true;
    });
    this.staff=get('Staff');
    this.machine=get('Machine');
    this.tap=get('Tap');
    this.tap.position.set(-2.509,1.112,7.42);
    this.bottle=get('BottleGuide');
    this.water=get('Stream');
    this.glass=get('ServeGlass');
    get('GlassProxy').visible=false;
    this.cubes=[get('CubeA'),get('CubeB')];
    this.idle=channel(model,'Tend',bone=>!exclude.test(bone));
    this.pour=channel(model,'Serve',bone=>!exclude.test(bone));
    this.swap=channel(model,'Select',bone=>deck.test(bone));
    this.spray=channel(model,'Water',bone=>bone==='Tap');
    this.needle=get('Pickup');
    this.arm=get('Gripper');
    this.old=get('OldDisc');
    this.vinyl=get('Disc');
    // The exported spindle is the source of truth for both the platter and
    // the whole changer. Moving the cabinet cannot offset the animated disc.
    const spindle=hall.getObjectByName('Spindle');
    this.swap(recordChange*.001);
    spindle.getWorldQuaternion(this.machine.quaternion);
    spindle.getWorldPosition(this.machine.position)
      .sub(this.vinyl.position.clone().applyQuaternion(this.machine.quaternion));
    this.door=channel(model,'OpenDoor',bone=>bone==='DoorWest'||bone==='DoorEast');
    this.leaf=get('DoorEast');
    this.doorTime=0;
    this.hold=0;
    this.door(0);
    this.volley=get('Volley');
    this.flight=channel(model,'Flight',bone=>bone==='Volley');
    this.dart=get('Dart');
    this.dart.removeFromParent();
    this.dartPieces=[];
    this.inHand=new Map();
    if(hall.getObjectByName('DartRack')){
      this.recover=channel(model,'RecoverDart',bone=>bone==='Volley');
      this.sockets=[0,1,2].map(i=>hall.getObjectByName('DartSocket'+i).getWorldPosition(new Vector3()));
      this.setCapacity(12);
    }
    this.staff.position.set(0,0,-4.88);
    this.previousX=0;
    this.start=0;
  }

  bartender(orders,stamp,now){
    const current=orders.find(o=>stamp>=o.start&&stamp<o.start+serving);
    const age=current?(stamp-current.start)*.001:0;
    const key=current?.start;
    if(this.order!==key){
      this.order=key;
      this.previousX=this.staff.position.x;
      this.start=stamp;
    }
    const t=current?age:(stamp-this.start)*.001;
    const target=current?worldX(current.spot):0;
    const blend=smooth(clamp(t/(current?.97:2.4),0,1));
    this.staff.position.x=this.previousX+(target-this.previousX)*blend;
    this.staff.position.y=.016*Math.abs(Math.sin(blend*4*Math.PI));
    if(current)this.pour(age);
    else this.idle(now%6);
    this.bottle.visible=!!current&&age>1.05&&age<5.12;
    this.water.visible=!!current&&age>2.27&&age<4.17;
    for(const cube of this.cubes)cube.visible=!!current&&age>4.67&&age<6.12;
    if(current){
      this.colors.Pour.color.set(drinks[current.kind].color);
      this.colors.Pour.emissive.set(drinks[current.kind].color).multiplyScalar(.18);
      this.colors.Decanter.color.set(drinks[current.kind].color).multiplyScalar(.47);
    }
    const result=[];
    for(const order of orders){
      const seconds=(stamp-order.start)*.001;
      if(seconds<1.064)continue;
      let matrix;
      if(seconds<serving*.001){
        if(!current||current.id!==order.id)continue;
        matrix=new Matrix4().makeTranslation(...this.glass.getWorldPosition(new Vector3()).toArray());
      }
      result.push({index:order.spot,kind:order.kind,matrix,ice:seconds>=6.12,
        fill:seconds>=serving*.001?1:clamp(this.glass.scale.x,0,1)});
    }
    return result;
  }

  turntable(record,stamp){
    const elapsed=record?stamp-record.start:0;
    this.swap(record?elapsed*.001:0);
    this.old.visible=!!record&&record.previous>=0&&elapsed<2050;
    this.vinyl.visible=!!record&&elapsed>=2170;
    this.arm.visible=!!record&&elapsed<=recordChange;
    if(!record){
      this.needle.rotation.y=1.38;
      return;
    }
    this.colors.LabelB.color.set(label[record.track]);
    if(this.old.visible)this.colors.LabelA.color.set(label[record.previous]);
    if(elapsed>recordChange){
      // A 33 1/3 RPM record continues from the final Blender key.
      this.vinyl.rotateY(-(elapsed-recordChange)*Math.PI/900);
      const progress=clamp((elapsed-recordChange)/(records[record.track].duration*1000),0,1);
      this.needle.rotateY(-.39*progress);
    }
  }

  // One shared set of geometries for the rack, every hand and every
  // projectile. Additional players increase the instance count only.
  setCapacity(count){
    for(const mesh of this.dartPieces){
      mesh.removeFromParent();
      mesh.dispose();
    }
    this.capacity=count;
    this.dartPieces=[];
    this.dart.traverse(o=>{
      if(!o.isMesh)return;
      const mesh=new InstancedMesh(o.geometry,o.material,count);
      mesh.frustumCulled=false;
      mesh.count=0;
      this.group.add(mesh);
      this.dartPieces.push(mesh);
    });
  }

  board({darts,dartSets},stamp,actors,localId){
    if(!this.sockets)return;
    if(!dartSets.length&&this.rackOnly)return;
    this.rackOnly=!dartSets.length;
    const sets=new Map(dartSets.map(set=>[set.id,set]));
    const size=3*(sets.size+1);
    if(size>this.capacity)this.setCapacity(Math.max(size,this.capacity*2));
    const matrix=new Matrix4();
    let count=0;
    const put=(position,direction)=>{
      matrix.makeRotationFromQuaternion(direction).setPosition(position);
      for(const mesh of this.dartPieces)mesh.setMatrixAt(count,matrix);
      count++;
    };
    // Refresh the display for a different visitor taking a second set.
    // Keep an active player's three sockets empty until their darts return.
    const available=!sets.has(localId)&&dartSets.every(s=>stamp-s.taken>640&&(!s.returnAt||stamp<s.returnAt));
    if(available)for(const slot of this.sockets)put(slot,stored);
    const retrieve=(point,rotation,index,t)=>{
      this.recover(t*.6);
      const v=this.volley.position;
      point.lerp(this.sockets[index],v.z);
      point.y+=v.y;
      point.x+=v.x*(index-1);
      rotation.slerp(stored,v.z);
      put(point,rotation);
    };
    for(const actor of actors){
      if(!actor.group.visible||!actor.heldDarts.length)continue;
      const set=sets.get(actor.dartOwner);
      if(!set)continue;
      this.inHand.set(set.id,actor.heldDarts.slice());
      for(const dart of actor.heldDarts)put(dart.position,dart.direction);
    }
    // On early return the throw action has already stopped. Start the
    // unused darts from the fingers where they were last seen.
    for(const [id,hand] of this.inHand){
      const set=sets.get(id);
      if(!set){this.inHand.delete(id);continue}
      if(!set.cancelled)continue;
      const t=clamp((stamp-set.returnAt)/resetTime,0,1);
      const first=3-darts.filter(d=>d.id===id).length;
      hand.forEach(({position,direction},i)=>{
        if(i>=hand.length-first)retrieve(position.clone(),direction.clone(),3-hand.length+i,t);
      });
    }
    const position=new Vector3(),velocity=new Vector3(),orientation=new Quaternion();
    for(const item of darts){
      if(stamp<item.start)continue;
      const p=dartFlight(item,stamp);
      position.set(p.x,p.y,p.z);
      velocity.set(p.vx,p.vy,p.vz).normalize();
      this.flight(p.t);
      orientation.setFromUnitVectors(forward,velocity).multiply(this.volley.quaternion);
      if(item.returnAt&&stamp>=item.returnAt){
        const delay=item.slot*50;
        const t=clamp((stamp-item.returnAt-delay)/(resetTime-100),0,1);
        retrieve(position,orientation,item.slot,t);
      }else put(position,orientation);
    }
    for(const mesh of this.dartPieces){
      mesh.count=count;
      mesh.instanceMatrix.needsUpdate=true;
    }
  }

  entrance(people,dt){
    if(people.some(p=>p&&Math.hypot(p.x,p.y-5.87)<2.06))this.hold=.43;
    else this.hold=Math.max(0,this.hold-dt);
    this.doorTime=clamp(this.doorTime+(this.hold?dt:-dt),0,.7);
    this.door(this.doorTime);
  }

  get doorGap(){return Math.max(0,this.leaf.position.x-.529)}

  update(state,stamp,time,people,dt,actors=[]){
    this.entrance(people,dt);
    this.turntable(state.record,stamp);
    this.board(state,stamp,actors,people[0]?.id);
    this.tap.visible=people.some(p=>p?.act?.kind==='wash');
    if(this.tap.visible){
      this.spray(time%1.6);
      this.tap.position.set(-2.509,1.112,7.42);
    }
    return this.bartender(state.orders,stamp,time);
  }
}
