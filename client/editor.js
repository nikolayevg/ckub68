import {pool,paint,A,B,R,TAU,holes} from './table.js';
import {$,setup,grad,dot,sphere,pointer} from './panels.js';

const editor=$('editor'),board=$('board');
let pitchX,pitchY,free;
const original=$('edTrain').textContent;

let draft=[],picking=false,gridScale,placing=false;
export function openBoard(home,q,layout,canReturn,anywhere=false){
 free=anywhere;
 pitchX=pitchY=(A-R-.002)/(pool?20:25);
 $('edHome').textContent=free?'С руки · выбери свободную точку на столе':pool?'Поставь белый в доме слева':'Поставь жёлтый в доме слева';
 $('edTrain').textContent=pool?'Первый шар — белый. Клик ставит и убирает, ПКМ меняет биток.':original;
 placing=home;picking=false;
 draft=home?q.filter(o=>!o.dead).map(({x,y,id})=>({x,y,id})):layout?layout.slice():[];
 $('edTitle').textContent=free?'Биток с руки':home?'Разбой · Положение битка':'Тренировка';
 $('edHome').hidden=!home;
 for(let id of ['edTrain','pick','clear','total','back'])$(id).hidden=home;

 $('back').hidden=home||!canReturn;
 editor.showModal();drawBoard()
}
export function drawBoard(){
 let [c,w,h]=setup(board),s=gridScale=Math.min(w/(2*A+.20),h/(2*B+.20)),r=s*R;
 c.translate(w/2,h/2);
 function box(p,col){c.fillStyle=col;c.fillRect(-(A+p)*s,-(B+p)*s,(A+p)*2*s,(B+p)*2*s)}
 box(.094,'#bd945c');box(.089,'#533525');box(.042,'#093a32');
 box(0,grad(c,0,0,s*2,'#26846a','#166653','#0a473d'));
 for(let [x,y,d] of holes){dot(c,x*s,y*s,(d+.009)*s,'#bf965f');dot(c,x*s,y*s,d*s,'#081614')}
 c.lineWidth=1;
 if(placing&&!free){
 c.fillStyle='#ffdc7425';c.fillRect(-A*s,-B*s,A*s/2,2*B*s);
 c.strokeStyle='#ffdf8a';c.setLineDash([6,4]);c.beginPath();c.moveTo(-A*s/2,-B*s);c.lineTo(-A*s/2,B*s);c.stroke();c.setLineDash([]);
 c.strokeStyle='#ffdd8aa0';c.beginPath();c.moveTo(draft[0].x*s,draft[0].y*s);c.lineTo(A*s/2,0);c.stroke()
 }
 for(let i=-25;i<=25;i++)for(let j=-12;j<=12;j++){
 if(Math.abs(i*pitchX)>A-R||Math.abs(j*pitchY)>B-R||placing&&!free&&i*pitchX>=-A/2)continue;
 let x=i*pitchX*s,y=j*pitchY*s;
 c.strokeStyle=placing?(i===-13||j===0?'#ffe5a7cc':'#ffeba55e'):(i===0||j===0)?'#ddf5cf77':'#d5fae937';
 c.beginPath();c.arc(x,y,r*.89,0,TAU);c.stroke();
 if(!(i%5||j%4))dot(c,x,y,1.3,'#d9f3da80')
 }
 draft.forEach(({x,y},i)=>{
 x*=s;y*=s;
 dot(c,x+1,y+2,r*1.03,'#031d1888');
 if(!i){c.strokeStyle='#ffce62';c.lineWidth=2;c.beginPath();c.arc(x,y,r+1.5,0,TAU);c.stroke()}
 sphere(c,x,y,r,!pool&&!i,i);
 const id=placing?draft[i].id:i;
 if(pool&&id){
  dot(c,x,y,r*.95,paint(id));
  if(id>8){c.fillStyle='white';c.fillRect(x-r*.78,y-r*.36,1.56*r,.72*r)}
  dot(c,x,y,r*.58,'white');c.fillStyle='#111';c.font='bold '+r*.86+'px sans-serif';c.textAlign='center';c.fillText(id,x,y+r*.3);
 }
 });
 if(placing){
 $('play').disabled=false;
 $('guide').textContent=free?'С руки · без пересечений': 'До линии дома: '+Math.round((-A/2-draft[0].x)*1000)+' мм · От оси: '+Math.round(Math.abs(draft[0].y)*1000)+' мм';
 return
 }
 $('pick').setAttribute('aria-pressed',String(picking));
 $('play').disabled=!draft.length;
 $('total').textContent=draft.length+' / 16';
 $('guide').textContent=picking?'Кликни по шару для выбора':!draft.length?'Поставь биток':draft.length===16?'Все шары на столе':pool?'Белый — биток':'Золотой — биток'
}
$('pick').onclick=()=>{picking=!picking;drawBoard()};
$('clear').onclick=()=>{draft=[];picking=false;drawBoard()};
$('cancel').onclick=()=>editor.close();
board.oncontextmenu=e=>e.preventDefault();
board.onpointerdown=e=>{
 if(e.button!==0&&e.button!==2)return;
 let [u,v]=pointer(board,e),i=Math.round((u-board.clientWidth/2)/gridScale/pitchX),j=Math.round((v-board.clientHeight/2)/gridScale/pitchY);
 if(!placing&&(Math.abs(i*pitchX)>A-R||Math.abs(j*pitchY)>B-R))return;
 let x=i*pitchX,y=j*pitchY,k=draft.findIndex(o=>o.x===x&&o.y===y);
 if(placing){
 x=(u-board.clientWidth/2)/gridScale;y=(v-board.clientHeight/2)/gridScale;
 if(e.button===0&&(free||x<-A/2)&&Math.abs(x)<=A-R&&Math.abs(y)<=B-R&&!draft.slice(1).some(b=>Math.hypot(x-b.x,y-b.y)<2*R)){
 draft[0]={x,y,id:0};drawBoard()
 }
 return
 }
 if(picking||e.button===2||e.shiftKey){
 if(k>=0){[draft[0],draft[k]]=[draft[k],draft[0]];picking=false}
 }else if(k>=0)draft.splice(k,1);
 else if(draft.length<16)draft.push({x,y});
 drawBoard()
};

export function editorEvents(apply,back){
 $('play').onclick=()=>{
   if(!draft.length)return;
   editor.close();
   apply(placing,draft.map(b=>({...b})))
 };
 $('back').onclick=()=>{editor.close();back()};
}
