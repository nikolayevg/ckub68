import {
  Box3, BufferGeometry, DoubleSide, Float32BufferAttribute, Frustum, Group,
  Line, LineBasicMaterial, Matrix4, Mesh, PerspectiveCamera, Quaternion, Scene, ShaderMaterial,
  RepeatWrapping, SRGBColorSpace, TextureLoader, Vector3, WebGLCubeRenderTarget, WebGLRenderer
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Air, lights } from './air.js';
import {poolTable} from "./pool-table.js";
import { R, contactTime, clamp, hyp, pi, rack, lineOfCue, tilt } from './table.js';
import { Avatar, BED, EYE, leanForPitch, attachParts } from './avatar.js';
import { GalleryTable } from './tables.js';
import { tables, atTable, emptyClub } from '../club.cjs';
import { Service } from './service.js';
import { BallPrint, numberAtlas } from './ball-print.js';
import { FinishPass, Lighting } from './lighting.js';
import { Bar, LoungeMotion } from './lounge.js';
import { seats } from '../movement.cjs';

const baseStyle={x:.91,y:1.812,a:2.08,pitch:0,walking:false,smoke:-1};
const radians=180/Math.PI;
const lerp=(a,b,f)=>a+(b-a)*f;
const blendAngle=(a,b,f)=>a+f*Math.atan2(Math.sin(b-a),Math.cos(b-a));
const ease=t=>t*t*(3-2*t);
const sideRotation=new Quaternion().setFromAxisAngle(new Vector3(0,1,0),pi/2);

async function readModel(loader,file){
  const packed=Uint8Array.from(atob(window.clubModels[file+'.glb']),c=>c.charCodeAt(0));
  const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const buffer=await new Response(stream).arrayBuffer();
  return loader.parseAsync(buffer,'');
}

async function surfaces(root){
  const cache=new Map(),jobs=new Set();
  function load(name){
    if(!cache.has(name))cache.set(name,new TextureLoader().loadAsync('data:image/jpeg;base64,'+
      window.clubModels[name+'.jpg']).then(tex=>{
      tex.wrapS=tex.wrapT=RepeatWrapping;
      tex.flipY=false;
      tex.anisotropy=4;
      if(name.endsWith('_diff'))tex.colorSpace=SRGBColorSpace;
      return tex;
    }));
    return cache.get(name);
  }
  root.traverse(o=>{if(o.isMesh&&o.material.userData.pbr)jobs.add(o.material)});
  await Promise.all([...jobs].map(async m=>{
    const {pbr,strength}=m.userData;
    [m.map,m.normalMap,m.roughnessMap]=await Promise.all(['diff','nor_gl','rough'].map(k=>load(pbr+'_'+k)));
    m.normalScale.set(strength,strength);
    m.roughness=Math.min(1,m.roughness*1.72);
  }));
}

export async function loadClub(canvas){
  const renderer=new WebGLRenderer({canvas,alpha:false,antialias:false});
  const loader=new GLTFLoader();
  const [hall,player,mechanism,service,day,night]=await Promise.all([
    ...['Hall','Player','Mechanisms','Service'].map(file=>readModel(loader,file)),
    ...['Day','Night'].map(name=>new TextureLoader().loadAsync('data:image/jpeg;base64,'+window.clubModels[name+'.jpg']))
  ]);
  await surfaces(hall.scene);
  const records=Object.fromEntries(Object.entries(window.clubModels).filter(([k])=>k.endsWith('.mp3')));
  delete window.clubModels;
  const skies={};
  for(const [name,texture] of Object.entries({day,night})){
    texture.colorSpace=SRGBColorSpace;
    const target=new WebGLCubeRenderTarget(renderer.capabilities.maxCubemapSize>=1024?1024:512);
    target.fromEquirectangularTexture(renderer,texture);
    skies[name]=target.texture;
    texture.dispose();
  }
  const club=new Club(renderer,hall,player,mechanism,skies,service);
  club.records=records;
  return club;
}

// A soft contact shadow using the disc mesh from Hall.blend.
function shadow(geometry,opacity){
  const material=new ShaderMaterial({
    uniforms:{amount:{value:opacity}},transparent:true,side:DoubleSide,depthWrite:false,
    // Cover the subpixel depth difference from resolving the MSAA cloth,
    // including the very shallow angles along the length of the table.
    polygonOffset:true,polygonOffsetFactor:-.65,polygonOffsetUnits:-2,
    vertexShader:'varying vec2 v; void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v; uniform float amount; void main(){float a=1.-smoothstep(.085,1.,length(v));gl_FragColor=vec4(.001,.002,.003,a*amount);}'
  });
  return new Mesh(geometry,material);
}

function contactShadow(shade,{x,y,z},falling,radius){
  const tray=falling&&x<-1.989&&Math.abs(z)<.714;
  const aboveLip=clamp((y-BED+radius)/(2*radius),0,1);
  shade.visible=tray||aboveLip>0;
  if(!shade.visible)return;
  shade.rotation.x=tray?-.035:0;
  shade.position.set(x+.002,tray?y-radius+.0015:BED+.00094,z+.002);
  shade.material.uniforms.amount.value=tray?.69:.76*ease(aboveLip);
}

function walkingView(p,aspect,third=false,doorGap=0){
  const c=Math.cos(p.a),s=Math.sin(p.a);
  const x=p.x,y=p.y;
  let pitch=p.pitch;
  if(p.act?.kind==='chalk'&&!p.act.steady&&!third){
    pitch=lerp(pitch,.51,ease(clamp(Math.min(p.act.time,2.6-p.act.time)*3.6,0,1)));
  }
  // Lean over the chest when looking down. Keep the usual walk crosshair
  // fixed at table height, and use the same sight line in shoulder view.
  const lean=leanForPitch(pitch);
  if(third){
    const chair=seats[p.seat],spot=chair;
    if(spot){
      // Sitting against a wall leaves no room behind the shoulder. Frame
      // the player from across the coffee table, or from the bartender's side.
      const sofa=chair?.bar===-1;
      const facing=chair?.a??-pi/2;
      const turn=Math.sin(p.a-facing);
      const offset=(spot.x>0?-1:1)*(sofa?.86:.72)+.52*turn;
      const dx=clamp(spot.x+offset,-6.76,6.76)-spot.x;
      const dy=Math.sin(facing)*(sofa?1.86:1.32);
      const h=(sofa?1.59:1.74)+clamp((pitch-.18)*.54,-.22,.39);
      return {x:spot.x+dx,y:spot.y+dy,h,a:Math.atan2(-dy,-dx),
        pitch:Math.atan2(h-(sofa?.9:1.338),hyp(dx,dy)),fov:clamp(2*Math.atan(.86/aspect)*radians,55,78)};
    }
    // Aim over the free shoulder at the same point on the felt as the
    // first-person ray. The player's head and carried cue stay off-centre.
    const dx=-2.12*c+.875*s,dy=-2.12*s-.875*c;
    let f=1;
    for(const [pos,v,bound] of [[x,dx,y>5.42?2.72:6.83],[y,dy,dy>0?9.86:5.48]]){
      if(Math.abs(v)>.0001)f=Math.min(f,(bound-Math.sign(v)*pos)/Math.abs(v));
    }
    // Clip the whole shoulder-to-camera segment against the jambs and the
    // moving leaves. Keep following through an open doorway in either direction.
    const gap=Math.min(.984,doorGap-.066);
    if(Math.abs(dy)>.0001){
      const start=Math.max(0,((dy>0?5.48:6.075)-y)/dy);
      const end=Math.min(f,((dy>0?6.075:5.48)-y)/dy);
      if(end>start){
        const edge=Math.max(Math.abs(x+start*dx),Math.abs(x+end*dx));
        f=lerp(start,f,ease(clamp((gap-edge)/.12,0,1)));
      }
    }else if(y>5.48&&y<6.075){
      f=clamp((gap-Math.sign(dx)*x)/Math.abs(dx),0,f);
    }
    // Keep the camera in front of pendant shades and the walls.
    const lengthSq=dx*dx+dy*dy;
    for(const [u,v] of lights){
      const t=clamp(((u-x)*dx+(v-y)*dy)/lengthSq,0,f);
      const d2=(x+t*dx-u)**2+(y+t*dy-v)**2;
      if(d2<.54**2&&t>.49)f=Math.min(f,t-Math.sqrt((.54**2-d2)/lengthSq));
    }
    const distance=pitch>.01?clamp(.746/Math.tan(pitch),.23,5.75):5.75;
    const tx=(distance+lean)*c-f*dx,ty=(distance+lean)*s-f*dy;
    return {x:x+f*dx,y:y+f*dy,h:EYE+.558*f,a:Math.atan2(ty,tx),
      pitch:Math.atan2(distance*Math.tan(pitch)+.558*f,hyp(tx,ty)),
      fov:clamp(2*Math.atan(.86/aspect)*radians,64,82),hideBody:f<.24};
  }
  return {x:x+lean*c,y:y+lean*s,h:EYE+(p.eyeOffset||0),a:p.a,pitch,fov:clamp(2*Math.atan(.901/aspect)*radians,50,82)};
}

export function gameView(p,aspect,third,doorGap){
  if(!p.aim)return walkingView(p,aspect,third,doorGap);
  const a=p.aim;
  // Orbit up with an elevated shaft, retaining the ball's screen position
  // and the small extra viewing angle controlled by the player's mouse.
  const line=lineOfCue(a,a.angle,a.side??0,a.lift??0);
  const rise=line.angle-Math.asin(tilt);
  const d=.685*Math.cos(rise)-(a.height-R)*Math.sin(rise);
  const height=BED+R+.685*Math.sin(rise)+(a.height-R)*Math.cos(rise);
  const fov=clamp(2*Math.atan(.73/aspect)*radians,42,64);
  return atTable(a.table,{x:a.x-d*Math.cos(a.angle),y:a.y-d*Math.sin(a.angle),h:height,a:a.angle,
    pitch:Math.atan2(height-BED-R,d)-Math.atan(.354*Math.tan(fov/radians/2)),fov});
}

// A spectator has a cheap motion state even when behind the camera. Only
// visitors in view need a cloned skeleton, clothes and animation mixer.
export class Visitors {
  constructor(clips,group,create){
    this.clips=clips;
    this.group=group;
    this.create=create;
    this.guests=new Map();
    this.free=[];
    this.frustum=new Frustum();
    this.clip=new Matrix4();
    this.bounds=new Box3();
  }

  sample(others,dt,snap,poses){
    for(const entry of this.guests.values())entry.pose=null;
    for(const p of others){
      let entry=this.guests.get(p.id);
      if(!entry){
        entry={motion:new LoungeMotion(this.clips)};
        this.guests.set(p.id,entry);
      }
      entry.pose=entry.motion.sample(p,dt,snap);
      poses.push(entry.pose); // All guests still trigger doors, taps and darts.
    }
  }

  visible({pose:p,actor},eye){
    // A shooter's body moves to the rail independently of the walk pose.
    if(p.aim||actor?.aimWeight)return true;
    // Keep a visitor's head from enclosing a passing first-person camera.
    const near=actor ? .23 : .3;
    if(eye.y<2.04&&(eye.x-p.x)**2+(eye.z-p.y)**2<near*near)return false;
    // Allow room for the cue, hands and glass. Keep a little extra margin
    // for an already active guest to avoid churn on the edge of the frame.
    if(p.smoke>=0)return true;
    const radius=(p.act||p.sit?1.85:1.16)+(actor ? .28 : 0);
    this.bounds.min.set(p.x-radius,-.04,p.y-radius);
    this.bounds.max.set(p.x+radius,2.52,p.y+radius);
    return this.frustum.intersectsBox(this.bounds);
  }

  update(actors,camera,now,dt){
    if(!this.guests.size)return;
    this.frustum.setFromProjectionMatrix(this.clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    // Release first so even a rapid turn can reuse the previous view's rigs.
    for(const [id,entry] of this.guests){
      entry.visible=entry.pose&&this.visible(entry,camera.position);
      if(!entry.visible&&entry.actor){
        entry.actor.update(null,now,dt);
        entry.actor.group.removeFromParent();
        this.free.push(entry.actor);
        entry.actor=null;
      }
      if(!entry.pose)this.guests.delete(id);
    }
    for(const [id,entry] of this.guests){
      if(!entry.visible)continue;
      const fresh=!entry.actor;
      if(fresh){
        entry.actor=this.free.pop()||this.create();
        entry.actor.id=id;
        this.group.add(entry.actor.group);
      }
      entry.actor.update(entry.pose,now+.851*id,dt,{snap:fresh,rebind:fresh});
      actors.push(entry.actor);
    }
  }
}

export class Club {
  constructor(renderer,hall,player,mechanism,skies,service){
    this.renderer=renderer;
    this.skies=skies;
    this.canvas=renderer.domElement;
    this.scene=new Scene();
    this.lights=new Lighting(this.scene,renderer);
    this.pass=new FinishPass(renderer,this.lights);
    this.camera=new PerspectiveCamera(55,1,.014,45);
    this.tables=tables.map((_,id)=>new GalleryTable(mechanism,id));
    this.select(0);
    this.previewBalls=rack();
    this.menuZoom=0;
    this.menuOffset=0;
    this.projected=[];
    this.rackGroup=new Group();
    this.fixed=new Group();
    this.moving=new Group();
    this.moving.add(this.rackGroup);
    this.scene.add(this.fixed,this.moving);
    const prepared=(o,cast=false)=>{
      o.traverse(child=>{
        if(child.isMesh){
          child.material=this.lights.material(child.material);
          child.castShadow=cast;
          child.receiveShadow=true;
        }
      });
      return o;
    };
    const get=name=>hall.scene.getObjectByName(name);
    const disc=get('ShadowDisc').geometry;
    this.cue=get('Cue');
    this.ring=get('FocusRing');
    this.ring.removeFromParent();
    this.cue.removeFromParent();
    get('ShadowDisc').removeFromParent();
    this.moving.add(this.ring);
    this.numberAssist=true;
    const models=Array.from({length:16},(_,id)=>get('Ball'+String(id).padStart(2,'0')));
    const atlas=numberAtlas(models);
    for(const model of models)model.removeFromParent();
    for(const table of this.tables)table.models=models.map((model,id)=>{
      const print=new BallPrint(model.clone(),id,atlas,this.lights);
      const ball=print.ball;
      this.rackGroup.add(ball);
      const shade=shadow(disc,.73);
      shade.renderOrder=-1;
      shade.scale.set(.061,1,.061);
      this.rackGroup.add(shade);
      return {ball,shade,print};
    });
    this.bar=new Bar(hall.scene,m=>this.lights.material(m),player.animations);
    this.service=new Service(service,m=>this.lights.material(m),hall.scene);
    this.empty=emptyClub();
    this.moving.add(this.bar.group,this.service.group);
    const {g:right,old}=poolTable(hall.scene);
    this.east={right,old};
    this.fixed.add(prepared(hall.scene));
    right.traverse(o=>{if(o.isMesh)o.castShadow=true});
    get('MatchTable').traverse(o=>{if(o.isMesh)o.castShadow=true});
    const returns=prepared(mechanism.scene.getObjectByName('BallReturn'),true);
    this.fixed.add(returns);
    for(const side of [-1,1]){
      const copy=returns.clone();
      copy.position.x=5.22*side;
      copy.rotation.y=pi/2;
      if(side>0)this.east.tray=copy;
      this.fixed.add(copy);
    }
    attachParts(player.scene,'Player');
    this.createActor=()=>new Avatar(player,this.cue,shadow(disc,.81),m=>this.lights.material(m,true));
    this.actors=[this.createActor()];
    this.moving.add(this.actors[0].group);
    this.lounge=[new LoungeMotion(player.animations),new LoungeMotion(player.animations)];
    this.visitors=new Visitors(player.animations,this.moving,this.createActor);
    this.lines=new Group();
    this.lineMats=[0xffcf57,0xc0fff0].map(color=>new LineBasicMaterial({color,transparent:true,opacity:.91}));
    this.air=new Air(mechanism);
    this.moving.add(this.lines,this.air.group);
    this.fixed.updateMatrixWorld(true);
    this.fixed.traverse(o=>{o.matrixAutoUpdate=false});
    this.setQuality(1100000,false,false);
  }

  eastMode(enabled){
    const {right,old}=this.east;
    right.visible=!!enabled;old.visible=this.east.tray.visible=!enabled;
    const t=this.tables[2];
    if(t.pool!==!!enabled){t.pool=!!enabled;t.clear()}
  }

  select(id){
    this.table=id;
    this.returns=this.tables[Math.max(0,id)].returns;
    this.projected=[];
  }

  sync(packet){
    this.eastMode(packet.tables[2].pool);
    this.select(packet.table);
    for(const t of this.tables)if(t.id!==this.table)t.receive(packet.tables[t.id],packet.now);
  }

  offline(){
    this.select(0);
    for(const t of this.tables)t.clear();
  }

  setQuality(pixels,high,eco){
    if(this.pixels===pixels&&this.high===high&&this.eco===eco)return;
    this.pixels=pixels;
    this.high=high;
    this.eco=eco;
    this.resize();
  }

  resize(){
    const w=this.canvas.clientWidth,h=this.canvas.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(this.high?2:1.25,window.devicePixelRatio||1,Math.sqrt(this.pixels/(w*h)));
    // Use the same integer dimensions for the depth texture and the viewport.
    // Three rounds its viewport but floors the canvas at fractional DPRs.
    this.renderer.setSize(Math.max(1,Math.floor(w*ratio)),Math.max(1,Math.floor(h*ratio)),false);
    this.pass.size(this.canvas.width,this.canvas.height,this.eco,this.high);
    this.camera.aspect=w/h;
    this.camera.updateProjectionMatrix();
    this.width=w;this.height=h;
  }

  cameraMenu(state,dt){
    const camera=this.camera;
    const portrait=this.width<=680&&this.height>this.width;
    const close=state.zoom;
    const zoom=close?1:0;
    this.menuZoom=lerp(this.menuZoom,zoom,1-Math.exp(-9*dt));
    if(Math.abs(this.menuZoom-zoom)<.00025)this.menuZoom=zoom;
    const k=this.menuZoom;
    const goal=portrait?(state.wardrobe?0:.146):state.wardrobe?.156:.188;
    this.menuOffset=lerp(this.menuOffset,goal,1-Math.exp(-10*dt));
    if(Math.abs(this.menuOffset-goal)<.0001)this.menuOffset=goal;
    const off=this.menuOffset;
    const d=lerp(3.83,1.42,k);
    const y=lerp(portrait?.91:.874,portrait?1.687:1.586,k);
    const base=baseStyle;
    camera.position.set(base.x-.363*d, y+lerp(.207,.052,k), base.y+.932*d);
    camera.lookAt(base.x,y,base.y);
    camera.fov=portrait?lerp(state.wardrobe?71:59,58,k):35;
    camera.setViewOffset(this.width,this.height,-this.width*off,
      portrait?this.height*(state.wardrobe?.232:.15):0,this.width,this.height);
    this.focus=d;
  }

  cameraGame(state,dt){
    const actor=state.watching&&state.peer?state.peer:state.local;
    const cam=this.camera;
    const third=state.third&&!state.watching&&!actor.aim;
    const target=gameView(actor,cam.aspect,third,this.service.doorGap);
    const station=state.station;
    if(station){
      const aspect=Math.min(1,cam.aspect);
      if(station==='wash')Object.assign(target,{x:-2.69,y:7.42,h:1.629,a:0,pitch:.039,
        fov:2*Math.atan(.785/aspect)*radians});
      if(station==='wc'||station==='urinal')Object.assign(target,{
        a:actor.a,pitch:actor.pitch,x:actor.x,y:actor.y,h:EYE,fov:2*Math.atan(.52/aspect)*radians
      });
    }
    this.closeToWall=target.hideBody;
    const resting=actor.seat>=0;
    const kind=station||(state.watching?'guest':'own')+(actor.aim?'cue':third?(resting?'lounge':'rear'):'walk');
    if(this.cameraMode!==kind){
      this.from=station?null:this.lastCamera;
      this.transition=0;
      this.cameraMode=kind;
    }
    this.transition+=dt;
    if(this.from&&this.transition<.434){
      const f=ease(this.transition/.434);
      for(const key of ['x','y','h','pitch','fov'])target[key]=lerp(this.from[key],target[key],f);
      target.a=blendAngle(this.from.a,target.a,f);
    }
    this.lastCamera=target;
    const {x,y,h,a,pitch,fov}=target;
    cam.position.set(x,h,y);
    const cp=Math.cos(pitch);
    cam.lookAt(x+cp*Math.cos(a),h-Math.sin(pitch),y+cp*Math.sin(a));
    cam.fov=fov;
    cam.clearViewOffset();
    this.focus=1;
  }

  forecasts(trace){
    if(trace===this.previous)return;
    this.previous=trace;
    for(const child of this.lines.children)child.geometry.dispose();
    this.lines.clear();
    if(!trace)return;
    const add=(pts,color)=>{
      const geometry=new BufferGeometry();
      geometry.setAttribute('position',new Float32BufferAttribute(pts.flatMap(([x,y])=>[x,BED+.0019,y]),3));
      this.lines.add(new Line(geometry,this.lineMats[color]));
    };
    for(const {points,gold} of trace.paths)add(points,gold?0:1);
    if(trace.end)add(Array.from({length:49},(_,i)=>[trace.end[0]+R*Math.cos(pi*i/24),trace.end[1]+R*Math.sin(pi*i/24)]),0);
  }

  balls(table,q,aim,highlight,menu,dt){
    const id=table.id;
    const selectable=!menu&&id===this.table;
    const position=({ball,shade},falling)=>{
      contactShadow(shade,ball.position,falling,table.pool?.028575:.034);
      if(!id)return;
      ball.position.applyQuaternion(sideRotation);ball.position.x+=tables[id];
      ball.quaternion.premultiply(sideRotation);
      shade.position.applyQuaternion(sideRotation);shade.position.x+=tables[id];
      shade.quaternion.premultiply(sideRotation);
    };
    for(const {ball,shade} of table.models)ball.visible=shade.visible=false;
    const camera=this.camera;
    const scale=this.height/(2*Math.tan(camera.fov/radians/2));
    const screen=new Vector3();
    for(const b of q){
      const model=table.models[b.id];
      const {ball,shade,print}=model;
      if(b.dead){
        const moving=table.returns.items.get(b.id);
        if(moving&&!moving.waiting){
          ball.visible=true;
          ball.position.copy(moving.position);
          ball.quaternion.copy(moving.quaternion);
          shade.rotation.set(0,0,0);
          position(model,true);
          print.update(camera,this.canvas.height,moving.slot===null,this.numberAssist,dt);
        }
        continue;
      }
      // The pre-shot position is only a preview. At contact the physical ball leads.
      const {x,y}=aim?.id===b.id&&!(aim.stroke>=contactTime)?aim:b;
      ball.visible=true;
      const active=table.pool;
      const radius=active?.028575:.034;
      ball.position.set(x,BED+radius,y);
      ball.scale.setScalar(radius/.034);
      print.style(active,radius);
      shade.scale.set(radius*1.79,1,radius*1.79);
      ball.quaternion.fromArray(b.orientation);
      shade.rotation.set(0,0,0);
      position(model,false);
      print.update(camera,this.canvas.height,b.u||b.v||b.i||b.j||b.k,!menu&&this.numberAssist,dt,
        aim?.id===b.id&&this.cameraMode.endsWith('cue'));
      if(!selectable)continue;
      if(highlight===b.id){
        this.ring.visible=true;
        this.ring.scale.setScalar(radius/.034);
        this.ring.position.copy(ball.position);this.ring.position.y=BED+.0021;
      }
      screen.copy(ball.position).applyMatrix4(camera.matrixWorldInverse);
      const depth=-screen.z;
      if(depth<.05)continue;
      screen.applyMatrix4(camera.projectionMatrix);
      const cx=(screen.x+1)*this.width/2,cy=(1-screen.y)*this.height/2;
      this.projected.push({x:cx,y:cy,r:R*scale/depth,d:depth,o:b});
    }
    if(selectable)this.projected.sort((a,b)=>a.d-b.d);
  }

  pick(x,y){
    return (this.projected.find(p=>hyp(p.x-x,p.y-y)<p.r)||
      this.projected.find(p=>hyp(p.x-x,p.y-y)<10))?.o;
  }

  render(state,now,dt){
    const {theme,menu,watching}=state;
    const snap=menu!==this.wasMenu;
    const people=menu?[state.local]:[state.local,state.peer];
    const poses=people.map((p,i)=>{
      const motion=this.lounge[i];
      const reset=motion.id!==p?.id;
      motion.id=p?.id;
      if(reset&&i===0)this.actors[0].fit=null;
      return menu?p:motion.sample(p,dt,snap||reset);
    });
    const [local,peer]=poses;
    this.visitors.sample(menu?[]:state.others||[],dt,snap,poses);
    this.lights.setup(theme,menu);
    this.scene.background=this.skies[theme];
    this.scene.backgroundIntensity=theme==='day'?1.42:1.13;
    this.air.update(now,theme==='day',this.eco);
    this.wasMenu=menu;
    if(menu){
      this.cameraMode=this.lastCamera=null;
      this.cameraMenu(state,snap?2:dt);
    }else this.cameraGame({...state,local,peer},dt);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld(true);
    const actor=menu?{...baseStyle,look:local.look,skin:local.skin,a:baseStyle.a+state.turn,smoke:state.previewSmoke}:local;
    const third=state.station?state.station==='wash':state.third&&!local.aim&&!this.closeToWall;
    this.actors[0].update(actor,now,dt,{first:!menu&&!watching&&!third,menu,snap});
    this.actors.length=1;
    if(peer){
      const opponent=this.opponent??=this.createActor();
      if(!opponent.group.parent)this.moving.add(opponent.group);
      const rebind=opponent.id!==peer.id;
      opponent.update(peer,now+.851,dt,{first:watching,snap:snap||rebind,rebind});
      opponent.id=peer.id;
      this.actors.push(opponent);
    }else if(this.opponent?.group.parent){
      this.opponent.group.removeFromParent();
      this.opponent.id=null;
    }
    this.visitors.update(this.actors,this.camera,now,dt);
    const orders=this.service.update(state.club||this.empty,state.stamp??now*1000,now,poses,dt,this.actors);
    this.bar.update(this.actors,orders);
    this.projected=[];this.ring.visible=false;
    for(const table of this.tables){
      const active=this.table===table.id;
      this.balls(table,menu&&!table.pool?this.previewBalls:active?state.q:table.q,
        menu?null:active?local.aim||peer?.aim:table.aim,state.highlight,menu,dt);
    }
    this.lines.position.x=tables[this.table]||0;
    this.lines.rotation.y=this.table>0?pi/2:0;
    this.forecasts(menu?null:state.trace);
    this.pass.render(this.scene,this.camera,this.focus,this.fixed,this.moving);
  }
}
