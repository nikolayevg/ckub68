import {Group,BoxGeometry,CylinderGeometry,Mesh,MeshStandardMaterial} from 'three';
import {pyramid} from './table.js';
import {BED} from './avatar.js';
// Replace only the right-hand decorative duplicate; coordinates match the solver.
export function poolTable(hall){
 const old=hall.children.find(o=>o.name.startsWith('SideMatchTable')&&o.position.x>4);
 if(!old)throw Error('Missing right-hand table');

 const g=new Group();g.name='EightTable';g.rotation.y=Math.PI/2;g.position.x=5.22;hall.add(g);
 const {A,B,rails,holes}=pyramid.eight;
 function add(geo,x,y,h,color,name='Wood'){
  const material=new MeshStandardMaterial({color,roughness:.48});
  material.name=name;
  const m=new Mesh(geo,material);m.position.set(x,BED+h,y);g.add(m);
 }
 function box(x,y,h,w,d,t,col,name){add(new BoxGeometry(w,t,d),x,y,h,col,name)}
 const walnut=0x482017,trim=0xbd9056;
 for(const x of [-1,1])for(const y of [-1,1]){
  box(x*1.08,y*.48,-.52,.185,.76,.185,walnut);
  box(x*1.08,y*.48,-.818,.19,.023,.19,trim);
 }
 box(0,0,-.139,2*A+.18,.245,2*B+.18,walnut);
 box(0,0,-.205,2*A+.19,.011,2*B+.19,trim);
 box(0,0,-.012,2*A+.09,.024,2*B+.09,0x126886,'Cloth');
 box(-A/2,0,.00016,.0015,.00025,2*B,0x89b6bf);
 for(const {x,y,X,Y,n,m} of rails){
  const u=(x+X)/2,v=(y+Y)/2,w=Math.abs(X-x),t=Math.abs(Y-y);
  function strip(at,width,height,depth,col,name){
   box(u-at*n,v-at*m,height,w+Math.abs(n)*width,depth,t+Math.abs(m)*width,col,name);
  }
  strip(.024,.048,.019,.042,0x0d536a,'Cloth');
  strip(.096,.096,.008,.075,walnut);
  strip(.132,.003,.046,.001,trim);
  for(const s of [-.25,0,.25])box(u-.09*n+s*w,v-.09*m+s*t,.046,.011,.001,.011,0xfdeac4);
 }
 for(const [x,y,r] of holes){
  add(new CylinderGeometry(r+.014,r+.014,.008,36),x,y,.004,0x36211c);
  add(new CylinderGeometry(r,r,.002,36),x,y,.008,0x070b10);
 }
 g.visible=false;
 return {g,old};
}