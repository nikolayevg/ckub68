import {CanvasTexture, Euler, Matrix3, Matrix4, Quaternion, Vector2, Vector3} from 'three';
import {paint,R, clamp} from './table.js';

// One atlas for the entire table, including the tray. Project the top
// hemisphere's Blender lettering once. No font downloads or per-frame text.
export function numberAtlas(models){
  const cell=256,canvas=document.createElement('canvas');
  canvas.width=canvas.height=cell*4;
  const ctx=canvas.getContext('2d',{alpha:false});
  ctx.fillStyle=ctx.strokeStyle='#fff';
  ctx.lineJoin='round';
  ctx.lineWidth=6;
  for(let id=1;id<models.length;id++){
    const parts=models[id].children;
    const mesh=name=>parts.find(p=>p.material.name===name).geometry;
    const {index,attributes:{position:p}}=mesh('PipDigit');
    const scale=cell/(2*mesh('PipInk').boundingBox.max.x);
    ctx.setTransform(1,0,0,1,cell*((id%4)+.5),cell*(Math.floor(id/4)+.5));
    ctx.beginPath();
    for(let i=0;i<index.count;i+=3){
      const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2);
      if(p.getY(a)<0)continue;
      ctx.moveTo(p.getX(a)*scale,p.getZ(a)*scale);
      ctx.lineTo(p.getX(b)*scale,p.getZ(b)*scale);
      ctx.lineTo(p.getX(c)*scale,p.getZ(c)*scale);
      ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();
  }
  const texture=new CanvasTexture(canvas);
  texture.anisotropy=4;
  return texture;
}

// Restrict antialiasing to the small area covered by each ball. The outer
// pixel of the mesh covers the silhouette, the ray gives the exact normal
// and depth even on that pixel and in between the Blender mesh vertices.
const coverage=`
  vec3 ray=normalize(-vViewPosition);
  float along=dot(ballCentre,ray);
  vec3 axis=ray*along-ballCentre;
  float radius=ballRadius;
  float distanceToAxis=length(axis);
  float width=max(.000001,length(vec2(dFdx(distanceToAxis),dFdy(distanceToAxis))));
  float coverage=clamp(.5+(radius-distanceToAxis)/width,0.,1.);
  if(coverage<=0.)discard;
  float front=sqrt(max(0.,radius*radius-dot(axis,axis)));
  normal=normalize(axis-front*ray);
  diffuseColor.a*=coverage;
  gl_FragDepth=depthRange.x+depthRange.y/(ray.z*(along-front));
`;

const lettering=`
  vec3 n=printFrame*(vec4(normal,0.)*viewMatrix).xyz;
  vec2 spot=vec2(n.x,n.y*sign(n.z))/spotRadius;
  float d=length(spot);
  float aa=max(.0001,length(vec2(dFdx(d),dFdy(d))));
  float mask=clamp(.5+(1.-d)/aa,0.,1.);
  vec2 uv=atlasCell+clamp(.5+.5*spot,.015,.985)*.25;
  float digit=smoothstep(.15,.83,texture2D(numberMask,uv).r);
  vec3 enamel=gl_FragColor.rgb;
  if(poolKind>1.5 && poolKind<2.5)enamel=mix(enamel,vec3(.96,.95,.90),smoothstep(.535,.56,abs(n.y)));
  if(poolKind>.5)mask=poolKind>2.5?0.:mask;
  vec3 ink=vec3(.026,.030,.045)+enamel*(.075+.13*smoothstep(.7,1.,enamel.b));
  vec3 paper=mix(vec3(1.,.992,.957),min(vec3(1.),enamel),.26);
  gl_FragColor.rgb=mix(enamel,poolKind>.5?mix(paper,ink,digit):mix(ink,paper,digit),mask);
`;

const poles=new Quaternion().setFromAxisAngle(new Vector3(1,0,0),-Math.PI/2);
const matrix=new Matrix4(),orientation=new Quaternion(),goal=new Quaternion();
const cameraUp=new Vector3(),relative=new Vector3();
const aimTilt=new Quaternion().setFromEuler(new Euler(-.37,-.115,0));

export class BallPrint {
  constructor(model,id,atlas,lights){
    this.id=id;
    this.ball=model.children.find(m=>m.material.name===(id?'Ball':'BreakBall'));
    model.removeFromParent();
    const material=lights.material(this.ball.material.clone());
    this.ball.material=material;
    this.base=material.color.clone();
    this.ball.name=model.name;
    this.offset=poles.clone();
    this.start=poles.clone();
    this.settled=1;
    this.tilt=new Quaternion().setFromEuler(new Euler(.126*Math.sin(id*1.12),
      .168*Math.sin(id*4.74),.063*Math.cos(id*3.79)));
    this.aimWeight=0;
    const uniforms=this.uniforms={
      ballRadius:{value:.034},poolKind:{value:0},numberMask:{value:atlas},
      atlasCell:{value:new Vector2((id%4)/4,(3-Math.floor(id/4))/4)},
      printFrame:{value:new Matrix3()},
      depthRange:{value:new Vector2()},
      spotRadius:{value:0},padding:{value:0}
    };
    const prepare=material.onBeforeCompile;
    material.transparent=true;
    material.onBeforeCompile=shader=>{
      prepare(shader);
      Object.assign(shader.uniforms,uniforms);
      shader.vertexShader='varying vec3 ballCentre; uniform float padding;\n'+
        shader.vertexShader.replace('#include <begin_vertex>',`
          #include <begin_vertex>
          ballCentre=modelViewMatrix[3].xyz;
          transformed*=1.+padding;`);
      shader.fragmentShader=`
        varying vec3 ballCentre;
        uniform mat3 printFrame;
        uniform sampler2D numberMask;
        uniform vec2 atlasCell,depthRange;
        uniform float spotRadius,ballRadius,poolKind;
      `+shader.fragmentShader
        .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n'+coverage)
        .replace('#include <colorspace_fragment>','#include <colorspace_fragment>\n'+lettering);
    };
    material.customProgramCacheKey=()=>'club-ball';
  }

  style(active,radius){
    const u=this.uniforms;
    u.ballRadius.value=radius;
    u.poolKind.value=!active?0:!this.id?3:this.id>8?2:1;
    if(active)this.ball.material.color.set(paint(this.id));
    else this.ball.material.color.copy(this.base);
  }
  update(camera,height,rolling,assist,dt,aiming=false){
    const {ball,uniforms:u}=this;
    const {near,far}=camera;
    const depth=-relative.copy(ball.position).applyMatrix4(camera.matrixWorldInverse).z;
    const pixels=R*height*camera.projectionMatrix.elements[5]/Math.max(depth,near);
    u.depthRange.value.set(far/(far-near),near*far/(far-near));
    u.padding.value=.008+1.6/Math.max(3,pixels);
    u.spotRadius.value=this.id?clamp(.415+2.6/pixels,.44,.60):.078;
    this.aimWeight+=clamp(+aiming-this.aimWeight,-dt*3,dt*3);
    if(!this.id||!assist){
      this.offset.copy(poles);
      this.settled=1;
    }else if(rolling){
      // Freeze the print relative to the ball from the first moving frame.
      // Subsequent turns all come from physics or the Blender return action.
      this.start.copy(this.offset);
      this.settled=0;
    }else{
      cameraUp.setFromMatrixColumn(camera.matrixWorld,1);
      matrix.lookAt(camera.position,ball.position,cameraUp);
      // Move the print just above the cue tip as the view lowers to aim.
      goal.setFromRotationMatrix(matrix).multiply(
        orientation.slerpQuaternions(this.tilt,aimTilt,this.aimWeight));
      goal.premultiply(orientation.copy(ball.quaternion).invert());
      this.settled=Math.min(1,this.settled+dt/.36);
      const t=this.settled;
      this.offset.slerpQuaternions(this.start,goal,t*t*(3-2*t));
    }
    orientation.multiplyQuaternions(ball.quaternion,this.offset);
    u.printFrame.value.setFromMatrix4(matrix.makeRotationFromQuaternion(orientation)).transpose();
  }
}
