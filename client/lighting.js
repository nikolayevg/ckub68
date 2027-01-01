import {
  DirectionalLight, FogExp2, HalfFloatType, HemisphereLight,
  PointLight, ShaderMaterial, Vector2, Vector3, WebGLRenderTarget,
  DepthTexture, UnsignedIntType, Matrix4
} from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import {prepareHair,shadeHair} from './hair.js';

// The three arched windows in the east wall are the apertures of the sun.
// Use the same projection on surfaces and on each sample in the air.
const windows=`
float sunMask(vec3 p) {
  float d=7.245-p.x;
  vec2 pane=vec2(p.z-.28*d,p.y+.336*d);
  pane.x-=3.377*clamp(floor(pane.x/3.377+.5),-1.,1.);
  float edge=.018+.009*max(d,0.);
  float arch=length(vec2(pane.x,max(0.,pane.y-2.69)));
  float mask=(1.-smoothstep(1.087-edge,1.087+edge,arch))*smoothstep(1.-edge,1.+edge,pane.y);
  float horizontal=abs(mod(pane.y-1.57+.28,.56)-.28);
  float vertical=abs(mod(pane.x+.1925,.385)-.1925);
  mask*=smoothstep(.007,.036+edge,vertical);
  mask*=mix(smoothstep(.011,.042+edge,horizontal),1.,step(2.77,pane.y));
  return mask*step(0.,d)*(1.-smoothstep(5.42,5.86,p.z));
}`;

const surface=`
varying vec3 clubPosition;
uniform float daylight;
uniform float clubMenu;
uniform float surfaceType;
`+windows+`
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float lampPool(vec3 p,vec3 center,vec3 shape) {
  vec3 d=(p-center)*shape;
  return 1./(1.+dot(d,d)*2.);
}
vec3 clubLight(vec3 light, vec3 base, vec3 normal) {
  vec3 p=clubPosition;
  vec3 w=abs(p);
  vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
  float lampX=mix(3.535,6.77,step(5.15,w.x));
  float lampZ=mix(1.693,4.995,step(3.34,w.z));
  float brass=lampPool(w,vec3(lampX,2.4,5.34),vec3(1.65,.86,1.65))
             +lampPool(w,vec3(6.96,2.4,lampZ),vec3(1.8,.89,1.65));
  float alcove=lampPool(p,vec3(0.,2.46,-5.18),vec3(.39,.8,1.07));
  float wall=p.z<0.?brass+alcove:brass;
  float nearby=length(vec2(w.x-5.22,max(0.,w.z-1.16)));
  float pool=1.-smoothstep(.29,1.93,nearby);
  float table=1.-smoothstep(.24,2.08,length(vec2(max(0.,w.x-1.16),w.z)));
  float hot=max(0.,1.-abs(p.y-.94)*.39);
  float lower=1.-smoothstep(.28,.92,p.y);
  vec3 warm=vec3(1.,.51,.18);
  light+=base*warm*(wall*1.77+pool*hot*1.14+table*hot*.29)*(1.-daylight*.64);
  if(p.z>5.68){
    float wash=lampPool(p,vec3(-2.42,1.86,7.42),vec3(.62,.69,.78));
    light+=base*vec3(.92,.79,.64)*(.52+1.53*wash)*smoothstep(5.68,6.21,p.z);
  }
  light+=base*vec3(.164,.286,.51)*exp(-abs(w.x-6.92)*1.02);
  if(daylight>.0)light+=base*vec3(1.,.65,.31)*sunMask(p)*daylight*(.43+max(0.,dot(N,normalize(vec3(1.,.336,-.28))))*1.72);
  if(surfaceType==1.) {
    // Milled wood and brushed metal keep a little life at glancing angles.
    float vein=sin(p.x*21.+p.z*249.+2.*sin(p.x*4.+p.z*39.));
    light*=1.+.037*vein;
  }
  if(surfaceType==2.) {
    float edge=w.x<3.?min(1.775-w.x,.8875-w.z):min(1.775-w.z,.8875-abs(w.x-5.22));
    light*=.69+.31*smoothstep(0.,.068,edge);
    float weave=hash(floor(p.xz*1490.));
    light*=.94+.115*weave;
  }
  if(surfaceType==3.) {
    // Paired reflections of the overhead diffusers on polished ivory.
    vec3 R=reflect(normalize(p-cameraPosition),N);
    float stripe=length(vec2(max(0.,abs(R.x)-.24),R.z-.17));
    light+=vec3(1.,.92,.74)*(.91*(1.-smoothstep(.11,.19,stripe)))*step(.45,R.y);
    light+=vec3(.2,.3,.34)*pow(1.-abs(dot(N,normalize(cameraPosition-p))),4.);
  }
  if(surfaceType==4.) {
    float rim=pow(1.-abs(dot(N,normalize(cameraPosition-p))),3.);
    #ifdef CLUB_HAIR
      light+=vec3(.41,.30,.23)*rim*(.087+clubMenu*.21);
    #else
      light+=vec3(.54,.31,.16)*rim*(.23+clubMenu*.69);
    #endif
    light+=base*clubMenu*.14;
  }
  if(surfaceType!=4.){
    float shade=(1.-smoothstep(.82,1.23,w.z))*(1.-smoothstep(1.54,2.12,w.x));
    shade+= (1.-smoothstep(.81,1.22,abs(w.x-5.22)))*(1.-smoothstep(1.47,2.18,w.z));
    light*=1.-lower*shade*.57;
    light*=.79+.21*smoothstep(.0,.48,p.y)+.11*daylight;
  }
  if(surfaceType>2.5)light=light*(1.+light*.195)/(1.+light*.76);
  return light;
}
`;

export class Lighting {
  constructor(scene,renderer){
    this.scene=scene;
    scene.fog=new FogExp2(0x261d22,.043);
    this.day={value:0};
    this.menu={value:0};
    this.hemi=new HemisphereLight(0xffe6c6,0x897470,1.17);
    this.key=new DirectionalLight(0xffe1b5,1.48);
    this.rim=new DirectionalLight(0x9fbaff,.73);
    this.rim.position.set(1.1,2,-3);
    scene.add(this.hemi,this.key,this.key.target,this.rim);
    this.tableLights=[-1.16,0,1.16].map(x=>{
      const l=new PointLight(0xfff0cc,2.18,3.8,2);
      l.position.set(x,2.04,0);
      scene.add(l);
      return l;
    });
    this.portrait=new PointLight(0xffdfb8,0,4.6,2);
    this.portrait.position.set(-.58,2.34,3.49);
    scene.add(this.portrait);
    this.bar=new PointLight(0xffaa52,5.1,4.3,2);
    this.bar.position.set(0,2.58,-4);
    scene.add(this.bar);
    renderer.shadowMap.enabled=false;
    this.setup('night',false);
  }

  setup(theme,menu){
    const type=theme+'/'+menu;
    if(this.type===type)return;
    this.type=type;
    const day=theme==='day';
    this.day.value=+day;
    this.menu.value=+!!menu;
    this.hemi.color.set(day?0xfff9e8:0xffe2c1);
    this.hemi.groundColor.set(day?0xb5b3ab:0x9b8489);
    this.hemi.intensity=day?2.12:1.04;
    this.key.position.set(...(day?[10,4.36,-2.8]:[-2.2,6.3,3.2]));
    this.key.target.position.set(0,1,0);
    this.key.intensity=day?1.67:.96;
    this.key.color.set(day?0xffe7b5:0xffd5a5);
    this.rim.intensity=day?.77:1.04;
    this.portrait.intensity=menu?(day?2.9:5.4):0;
    for(const light of this.tableLights)light.intensity=day?1.04:2.52;
    this.bar.intensity=day?2.2:5.41;
    this.scene.fog.color.set(day?0xf9d9a1:0x30202a);
    this.scene.fog.density=day?.019:.042;
  }

  material(m,player=false){
    if(m.userData.club)return m;
    m.userData.club=true;
    const surfaceType=player?4:/^(Oak|Walnut|TableWood|Burl|Edge|Wenge|Brass)/.test(m.name)?1:
       m.name==='Cloth'?2:/^(Ball|BreakBall)$/.test(m.name)?3:0;
    if(['Haze','Glass','Tint','Crystal','CutGlass','Ice','Frost'].includes(m.name)){
      m.depthWrite=false;
    }
    const liquor=m.name==='Whisky'||m.name==='Honey';
    const fibers=m.userData.fibers;
    if(fibers){
      prepareHair(m);
      m.defines={...m.defines,CLUB_HAIR:1};
    }
    m.onBeforeCompile=shader=>{
      if(fibers)shadeHair(shader,m);
      if(m.userData.pbr){
        shader.uniforms.clubLevel={value:m.userData.level};
        shader.fragmentShader='uniform float clubLevel;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
          vec3 grain=texture2D(map,vMapUv).rgb;
          float fiber=clamp(dot(grain,vec3(.2126,.7152,.0722))/clubLevel,.22,2.4);
          diffuseColor.rgb*=mix(1.,fiber,.77);
        `);
      }
      shader.uniforms.daylight=this.day;
      shader.uniforms.clubMenu=this.menu;
      shader.uniforms.surfaceType={value:surfaceType};
      shader.vertexShader=(liquor?'attribute vec3 wave;\n':'')+'varying vec3 clubPosition;\n'+shader.vertexShader.replace(
        '#include <project_vertex>',`
          #ifdef USE_INSTANCING
            ${liquor?`
              // Keep the free surface level. The lower ring remains on the
              // heavy base while the top follows gravity up to the rim.
              vec3 vertical=vec3(instanceMatrix[0].y,instanceMatrix[1].y,instanceMatrix[2].y);
              float slope=dot(vertical.xz-wave.xy*length(instanceMatrix[1].xyz),transformed.xz)/max(.11,vertical.y);
              float hollow=wave.z*.006*(dot(transformed.xz,transformed.xz)/.0016-.5);
              float level=clamp(.011-slope+hollow,-.044,.060);
              transformed.y=mix(-.046,level,(transformed.y+.046)/.057);
            `:''}
            clubPosition=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
          #else
            clubPosition=(modelMatrix*vec4(transformed,1.)).xyz;
          #endif
          #include <project_vertex>
        `);
      shader.fragmentShader=surface+shader.fragmentShader.replace('#include <opaque_fragment>',
        'outgoingLight=clubLight(outgoingLight,diffuseColor.rgb,normal);\n#include <opaque_fragment>');
    };
    m.customProgramCacheKey=()=>fibers?'club-hair-'+fibers:liquor?'club-liquid':'club-surface';
    return m;
  }
}

// Static surfaces, glow and shafts share a cache. Evaluate the broad,
// smoothly varying lighting effects at a fraction of the display resolution.
const vertexShader=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`;
const uniforms=`
varying vec2 vUv;
uniform sampler2D frame;
uniform sampler2D depth;
uniform float daylight;
uniform float clubMenu;
uniform float focus;
uniform float nearPlane;
uniform float farPlane;
uniform vec2 pixel;
uniform vec3 eye;
uniform mat4 worldFromClip;
float distanceAt(vec2 uv) {
  return nearPlane*farPlane/(farPlane-texture2D(depth,uv).r*(farPlane-nearPlane));
}
float noise(vec2 p) {
  return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
}
`;
const scatter=uniforms+windows+`
void main(){
  vec2 uv=vUv;
  vec2 r=pixel*max(2.2,.0033/pixel.y);
  vec3 glow=texture2D(frame,uv).rgb*.2;
  for(int i=0;i<8;i++){
    float a=6.283185*float(i)/8.;
    glow+=texture2D(frame,uv+vec2(cos(a),sin(a))*r).rgb*.1;
  }
  float shafts=0.;
  if(daylight>.01){
    vec4 farPoint=worldFromClip*vec4(uv*2.-1.,1.,1.);
    vec3 ray=farPoint.xyz/farPoint.w-eye;
    vec3 dir=normalize(ray);
    float len=min(14.,length(ray)*min(1.,distanceAt(uv)/farPlane));
    // Only the air inside the room scatters. At the window this also
    // prevents a long sky ray from putting a grid of dots over the city.
    if(dir.x>.001)len=min(len,max(0.,(7.245-eye.x)/dir.x));
    if(dir.y>.001)len=min(len,max(0.,(4.62-eye.y)/dir.y));
    if(dir.y<-.001)len=min(len,max(0.,-eye.y/dir.y));
    float seed=noise(gl_FragCoord.xy);
    const int steps=28;
    float sun=0.;
    for(int i=0;i<steps;i++){
      vec3 p=eye+dir*((float(i)+seed)*len/float(steps));
      sun+=sunMask(p)*smoothstep(-2.,6.9,p.x);
    }
    float g=pow(max(0.,dot(dir,normalize(vec3(1.,.336,-.28)))),5.);
    shafts=sun*len/float(steps)*(.087+.13*g);
  }
  gl_FragColor=vec4(glow,shafts);
}`;
const film=uniforms+`
uniform sampler2D mist;
void main(){
  vec2 uv=vUv;
  vec3 rgb=texture2D(frame,uv).rgb;
  vec4 light=texture2D(mist,uv);
  if(clubMenu>.5){
    float blur=smoothstep(.21,1.62,distanceAt(uv)-focus);
    rgb=mix(rgb,light.rgb,blur*.935);
  }
  rgb+=max(vec3(0.),light.rgb-.7)*vec3(.143,.113,.076)*(1.-daylight*.67);
  rgb+=vec3(1.,.68,.315)*light.a;
  vec2 center=uv-.5;
  rgb*=1.-.39*dot(center,center);
  rgb=max(vec3(0.),rgb);
  rgb=rgb*(1.+rgb*.195)/(1.+rgb*.76);
  rgb=pow(rgb,vec3(1.035));
  rgb+=(noise(gl_FragCoord.xy)-.5)*.0034;
  gl_FragColor=sRGBTransferOETF(vec4(max(rgb,vec3(0.)),1.));
}`;
const backdrop=`
varying vec2 vUv;
uniform sampler2D plate;
uniform sampler2D depth;
void main(){
  gl_FragColor=texture2D(plate,vUv);
  gl_FragDepth=texture2D(depth,vUv).r;
}`;

export class FinishPass{
  constructor(renderer,lights){
    this.renderer=renderer;
    const floating=renderer.extensions.has('EXT_color_buffer_float');
    this.target=new WebGLRenderTarget(1,1,{
      ...(floating?{type:HalfFloatType}:{}),depthTexture:new DepthTexture(1,1,UnsignedIntType),
      samples:0
    });
    this.mist=new WebGLRenderTarget(1,1,{depthBuffer:false,...(floating?{type:HalfFloatType}:{})});
    this.plate=new WebGLRenderTarget(1,1,{depthBuffer:false});
    this.cameraMatrix=new Matrix4();
    this.projection=new Matrix4();
    this.lights=lights;
    this.uniforms={
      mist:{value:this.mist.texture},plate:{value:this.plate.texture},
      frame:{value:this.target.texture},depth:{value:this.target.depthTexture},
      daylight:lights.day,clubMenu:lights.menu,focus:{value:3.74},
      pixel:{value:new Vector2()},eye:{value:new Vector3()},worldFromClip:{value:new Matrix4()},
      nearPlane:{value:0},farPlane:{value:0}
    };
    const pass=(fragmentShader,depth=false)=>new FullScreenQuad(new ShaderMaterial({
      uniforms:this.uniforms,vertexShader,fragmentShader,depthWrite:depth,depthTest:depth
    }));
    this.scatter=pass(scatter);
    this.film=pass(film);
    this.backdrop=pass(backdrop,true);
    renderer.domElement.addEventListener('webglcontextrestored',()=>{this.cached=null});
  }

  size(w,h,eco=false,high=false){
    const samples=high?Math.min(4,this.renderer.capabilities.maxSamples):0;
    if(this.target.samples!==samples){
      this.target.dispose();
      this.target.samples=samples;
    }
    const divisor=eco?6:4;
    this.target.setSize(w,h);
    this.mist.setSize(Math.ceil(w/divisor),Math.ceil(h/divisor));
    this.plate.setSize(w,h);
    this.uniforms.pixel.value.set(1/w,1/h);
    this.cached=null;
  }

  // The static colour and its exact depth are reused when the camera rests.
  // Restoring both lets the table occlude hands, balls and the return chute.
  render(scene,camera,focus,fixed,moving){
    const r=this.renderer, u=this.uniforms;
    if(this.cached!==this.lights.type||!this.cameraMatrix.equals(camera.matrixWorld)||
       !this.projection.equals(camera.projectionMatrix)){
      this.cached=this.lights.type;
      this.cameraMatrix.copy(camera.matrixWorld);
      this.projection.copy(camera.projectionMatrix);
      moving.visible=false;
      fixed.visible=true;
      r.setRenderTarget(this.target);
      r.render(scene,camera);
      u.focus.value=focus;
      u.eye.value.copy(camera.position);
      u.nearPlane.value=camera.near;
      u.farPlane.value=camera.far;
      u.worldFromClip.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
      r.setRenderTarget(this.mist);
      this.scatter.render(r);
      r.setRenderTarget(this.plate);
      this.film.render(r);
      r.setRenderTarget(null);
      moving.visible=true;
      fixed.visible=false;
    }
    scene.background=null;
    this.backdrop.render(r);
    r.autoClear=false;
    r.render(scene,camera);
    r.autoClear=true;
  }
}
