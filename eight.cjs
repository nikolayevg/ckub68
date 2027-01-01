'use strict';
// Club rules: open break, no call required, ball in hand on a foul.
const {A,B,R,ball,hyp}=require('./physics.cjs').eight;
const group=id=>!id||id===8?0:id<8?1:2;
function initial(turn=0){
 return {turn,groups:[0,0],hand:true,win:null,reason:'Разбой из дома',wear:[0,0]};
}
function legal(q,x,y,home=false){
 return Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x)<=A-R&&Math.abs(y)<=B-R&&
  (!home||x<-A/2)&&!q.some(b=>b.id&&!b.dead&&hyp(b.x-x,b.y-y)<2*R);
}
function spot(q,id,x){
 const o=q.find(b=>b.id===id);
 for(let row=0;row<20;row++)for(let col=0;col<85;col++){
  const y=Math.ceil(row/2)*2.01*R*(row%2?1:-1);
  const u=x+Math.ceil(col/2)*2.01*R*(col%2?1:-1);
  if(legal(q,u,y)&&!q.some(b=>!b.dead&&b.id!==id&&hyp(b.x-u,b.y-y)<2*R)){
   q[q.indexOf(o)]=ball(u,y,id);return;
  }
 }
 throw Error('Нет места для шара');
}
function events(q,state,opening){
 const own=state.groups[state.turn];
 return {opening,first:null,rails:new Set(),drops:[],
  onEight:!!own&&!q.some(b=>!b.dead&&group(b.id)===own)};
}
function finish(q,state,e){
 const me=state.turn,other=1-me,{first,opening,drops,rails,onEight}=e;
 const own=state.groups[me],scratch=drops.includes(0),pots=drops.filter(Boolean);
 const wrong=!opening&&(onEight?first!==8:first===8||own&&group(first)!==own);
 const foul=scratch?'Биток в лузе':first==null?'Нет касания':wrong?'Чужой шар первым':
  !pots.length&&(opening?[...rails].filter(Boolean).length<4:!rails.size)?
  (opening?'Меньше 4 шаров у бортов':'Нет борта после касания'):'';
 state.hand=!!foul;
 if(pots.includes(8)){
  if(!opening){
   state.win=onEight&&!foul?me:other;
   state.reason=foul||(onEight?'Восьмёрка забита':'Ранняя восьмёрка');return;
  }
  spot(q,8,A/2);
 }
 if(scratch)spot(q,0,-A*.53);
 if(!opening&&!own&&!foul&&pots.length){
  state.groups[me]=group(pots[0]);state.groups[other]=3-state.groups[me];
 }
 if(foul||!pots.some(id=>opening||group(id)===state.groups[me]))state.turn=other;
 state.reason=foul?foul+' · с руки':state.turn===me?'Продолжай':'Переход хода';
}
module.exports={initial,events,finish,legal,group};
