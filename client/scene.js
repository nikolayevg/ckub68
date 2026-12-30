import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, Group,
  Line, LineBasicMaterial, Mesh, PerspectiveCamera, Scene, ShaderMaterial,
  SRGBColorSpace, TextureLoader, Vector3, WebGLCubeRenderTarget, WebGLRenderer
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Air, lights } from './air.js';
import { R, contactTime, clamp, hyp, pi, rack, lineOfCue, tilt } from '../physics.cjs';
import { Avatar, BED, EYE, leanForPitch, attachParts } from './avatar.js';
import { BallReturn } from './returns.js';
import { BallPrint, numberAtlas } from './ball-print.js';
import { FinishPass, Lighting } from './lighting.js';
import { Bar, LoungeMotion } from './lounge.js';
import { seats, barSpots } from '../movement.cjs';

const baseStyle={x:.91,y:1.812,a:2.08,pitch:0,walking:false,smoke:-1};
const radians=180/Math.PI;
const lerp=(a,b,f)=>a+(b-a)*f;
const blendAngle=(a,b,f)=>a+f*Math.atan2(Math.sin(b-a),Math.cos(b-a));
const ease=t=>t*t*(3-2*t);

async function readModel(loader,file){
  const packed=Uint8Array.from(atob(window.clubModels[file+'.glb']),c=>c.charCodeAt(0));
  const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const buffer=await new Response(stream).arrayBuffer();
  return loader.parseAsync(buffer,'');
}

export async function loadClub(canvas){
  const renderer=new WebGLRenderer({canvas,alpha:false,antialias:false});
  const loader=new GLTFLoader();
  const [hall,player,mechanism,day,night]=await Promise.all([
    ...['Hall','Player','Mechanisms'].map(file=>readModel(loader,file)),
    ...['Day','Night'].map(name=>new TextureLoader().loadAsync('data:image/jpeg;base64,'+window.clubModels[name+'.jpg']))
  ]);
  delete window.clubModels;
  const skies={};
  for(const [name,texture] of Object.entries({day,night})){
    texture.colorSpace=SRGBColorSpace;
    const target=new WebGLCubeRenderTarget(renderer.capabilities.maxCubemapSize>=1024?1024:512);
    target.fromEquirectangularTexture(renderer,texture);
    skies[name]=target.texture;
    texture.dispose();
  }
  return new Club(renderer,hall,player,mechanism,skies);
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

function contactShadow(shade,position,falling){
  const {x,y,z}=position;
  // The return tray has a second, slightly inclined felt bed in Mechanisms.blend.
  const tray=falling&&x<-1.989&&Math.abs(z)<.714;
  const aboveLip=clamp((y-BED+R)/(2*R),0,1);
  shade.visible=tray||aboveLip>0;
  if(!shade.visible)return;
  shade.rotation.x=tray?-.035:0;
  shade.position.set(x+.002,tray?y-R+.0015:BED+.00094,z+.002);
  shade.material.uniforms.amount.value=tray?.69:.76*ease(aboveLip);
}

function walkingView(p,aspect,third=false){
  const c=Math.cos(p.a),s=Math.sin(p.a);
  const x=p.x,y=p.y;
  let pitch=p.pitch;
  // Lean over the chest when looking down. Keep the usual walk crosshair
  // fixed at table height, and use the same sight line in shoulder view.
  const lean=leanForPitch(pitch);
  if(third){
    const chair=seats[p.seat],spot=chair||(p.drink>=0&&barSpots[p.bar]);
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
    for(const [pos,v,bound] of [[x,dx,6.83],[y,dy,5.13]]){
      if(Math.abs(v)>.0001)f=Math.min(f,(bound-Math.sign(v)*pos)/Math.abs(v));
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

export function gameView(p,aspect,third){
  if(!p.aim)return walkingView(p,aspect,third);
  const a=p.aim;
  // Orbit up with an elevated shaft, retaining the ball's screen position
  // and the small extra viewing angle controlled by the player's mouse.
  const line=lineOfCue(a,a.angle,a.side??0,a.lift??0);
  const rise=line.angle-Math.asin(tilt);
  const d=.685*Math.cos(rise)-(a.height-R)*Math.sin(rise);
  const height=BED+R+.685*Math.sin(rise)+(a.height-R)*Math.cos(rise);
  const fov=clamp(2*Math.atan(.73/aspect)*radians,42,64);
  return {x:a.x-d*Math.cos(a.angle),y:a.y-d*Math.sin(a.angle),h:height,a:a.angle,
    pitch:Math.atan2(height-BED-R,d)-Math.atan(.354*Math.tan(fov/radians/2)),fov};
}

export class Club {
  constructor(renderer,hall,player,mechanism,skies){
    this.renderer=renderer;
    this.skies=skies;
    this.canvas=renderer.domElement;
    this.scene=new Scene();
    this.lights=new Lighting(this.scene,renderer);
    this.pass=new FinishPass(renderer,this.lights);
    this.camera=new PerspectiveCamera(55,1,.014,45);
    this.returns=new BallReturn(mechanism);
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
    this.ballModels=models.map((model,id)=>{
      const print=new BallPrint(model,id,atlas,this.lights);
      const ball=print.ball;
      this.rackGroup.add(ball);
      const shade=shadow(disc,.73);
      shade.renderOrder=-1;
      shade.scale.set(.061,1,.061);
      this.rackGroup.add(shade);
      return {ball,shade,print};
    });
    this.bar=new Bar(hall.scene,m=>this.lights.material(m),player.animations);
    this.moving.add(this.bar.group);
    this.lounge=[new LoungeMotion(player.animations),new LoungeMotion(player.animations)];
    this.fixed.add(prepared(hall.scene));
    get('MatchTable').traverse(o=>{if(o.isMesh)o.castShadow=true});
    const returns=prepared(mechanism.scene.getObjectByName('BallReturn'),true);
    this.fixed.add(returns);
    for(const side of [-1,1]){
      const copy=returns.clone();
      copy.position.x=5.22*side;
      copy.rotation.y=pi/2;
      this.fixed.add(copy);
    }
    attachParts(player.scene,'Player');
    this.actors=Array.from({length:2},()=>{
      const avatar=new Avatar(player,this.cue,shadow(disc,.81),m=>this.lights.material(m,true));
      this.moving.add(avatar.group);
      return avatar;
    });
    this.lines=new Group();
    this.lineMats=[0xffcf57,0xc0fff0].map(color=>new LineBasicMaterial({color,transparent:true,opacity:.91}));
    this.air=new Air(mechanism);
    this.moving.add(this.lines,this.air.group);
    this.fixed.updateMatrixWorld(true);
    this.fixed.traverse(o=>{o.matrixAutoUpdate=false});
    this.setQuality(1100000,false,false);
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
    const target=gameView(actor,cam.aspect,third);
    this.closeToWall=target.hideBody;
    const resting=actor.seat>=0||actor.drink>=0;
    const kind=(state.watching?'guest':'own')+(actor.aim?'cue':third?(resting?'lounge':'rear'):'walk');
    if(this.cameraMode!==kind){
      this.from=this.lastCamera;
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
    add(Array.from({length:49},(_,i)=>[trace.end[0]+R*Math.cos(pi*i/24),trace.end[1]+R*Math.sin(pi*i/24)]),0);
  }

  drop(b){
    this.returns.drop(b);
  }

  balls(q,aim,highlight,menu,dt){
    for(const {ball,shade} of this.ballModels)ball.visible=shade.visible=false;
    const camera=this.camera;
    const scale=this.height/(2*Math.tan(camera.fov/radians/2));
    this.projected=[];
    this.ring.visible=false;
    const screen=new Vector3();
    for(const b of q){
      const {ball,shade,print}=this.ballModels[b.id];
      if(b.dead){
        const moving=this.returns.items.get(b.id);
        if(moving&&!moving.waiting){
          ball.visible=true;
          ball.position.copy(moving.position);
          ball.quaternion.copy(moving.quaternion);
          print.update(camera,this.canvas.height,moving.slot===null,this.numberAssist,dt);
          contactShadow(shade,ball.position,true);
        }
        continue;
      }
      // The pre-shot position is only a preview. At contact the physical ball leads.
      const {x,y}=aim?.id===b.id&&!(aim.stroke>=contactTime)?aim:b;
      ball.visible=true;
      ball.position.set(x,BED+R,y);
      ball.quaternion.fromArray(b.orientation);
      print.update(camera,this.canvas.height,b.u||b.v||b.i||b.j||b.k,!menu&&this.numberAssist,dt,
        aim?.id===b.id&&this.cameraMode.endsWith('cue'));
      contactShadow(shade,ball.position,false);
      if(menu)continue;
      if(highlight===b.id){
        this.ring.visible=true;
        this.ring.position.set(x,BED+.0021,y);
      }
      screen.copy(ball.position).applyMatrix4(camera.matrixWorldInverse);
      const depth=-screen.z;
      if(depth<.05)continue;
      screen.applyMatrix4(camera.projectionMatrix);
      const cx=(screen.x+1)*this.width/2,cy=(1-screen.y)*this.height/2;
      this.projected.push({x:cx,y:cy,r:R*scale/depth,d:depth,o:b});
    }
    this.projected.sort((a,b)=>a.d-b.d);
  }

  pick(x,y){
    return (this.projected.find(p=>hyp(p.x-x,p.y-y)<p.r)||
      this.projected.find(p=>hyp(p.x-x,p.y-y)<10))?.o;
  }

  render(state,now,dt){
    const {theme,menu,watching}=state;
    const snap=menu!==this.wasMenu;
    const local=menu?state.local:this.lounge[0].sample(state.local,dt,snap);
    const peer=menu?null:this.lounge[1].sample(state.peer,dt,snap);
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
    const third=state.third&&!local.aim&&!this.closeToWall;
    this.actors[0].update(actor,now,dt,{first:!menu&&!watching&&!third,menu,snap});
    this.actors[1].update(menu?null:peer,now+.851,dt,{first:watching,snap});
    this.bar.update(this.actors);
    this.balls(menu?this.previewBalls:state.q,menu?null:local.aim||peer?.aim,state.highlight,menu,dt);
    this.forecasts(menu?null:state.trace);
    this.pass.render(this.scene,this.camera,this.focus,this.fixed,this.moving);
  }
}
