'use strict';
// World coordinates are (Three X, Three Z). Billiard physics stays in the
// unrotated coordinate system of each table, including its pockets and tray.
const tables=[0,-5.22,5.22];
const layout=require('./lounge.json');
const {board,sectors,releaseTime,resetTime,dartScore,dartPlan,canThrow,returnDarts}=require('./darts.cjs');
const names=['Центральный','Западный','Восточный'];
function atTable(id,p){
  if(!(id>0))return p;
  return {...p,x:tables[id]+p.y,y:-p.x,
    ...(p.a!=null?{a:p.a-Math.PI/2}:{}),...(p.angle!=null?{angle:p.angle-Math.PI/2}:{})};
}
function onCloth(id,p){
  if(!(id>0))return p;
  return {...p,x:-p.y,y:p.x-tables[id],...(p.a!=null?{a:p.a+Math.PI/2}:{})};
}
function tableDistance(p,id){
  const {x,y}=onCloth(id,p);
  return Math.hypot(Math.max(0,Math.abs(x)-1.9),Math.max(0,Math.abs(y)-1.025));
}
function nearTable(p){
  let nearest=-1,score=Infinity;
  for(let id=0;id<tables.length;id++){
    const d=tableDistance(p,id);
    if(d>1.17)continue;
    const facing=(tables[id]-p.x)*Math.cos(p.a)-p.y*Math.sin(p.a);
    const rank=d+(facing<0?.45:0);
    if(rank<score){score=rank;nearest=id}
  }
  return nearest;
}

const drinks=[
  {name:'Виски',label:'Дубовая бочка · лёд',color:0xc06719},
  {name:'Негрони',label:'Горький апельсин · лёд',color:0xc32c18},
  {name:'Джин-тоник',label:'Можжевельник · лёд',color:0xb8e6d6},
  {name:'Лимонад',label:'Лимон · без алкоголя',color:0xf2ce55}
];
const records=[
  {id:'smoke',name:'После полуночи',genre:'Баллада · труба с сурдиной',duration:78},
  {id:'linen',name:'Белый лён',genre:'Босанова · вибрафон',duration:83},
  {id:'carom',name:'Карамболь',genre:'Свинг · тенор-саксофон',duration:86}
];
// Times in milliseconds on the room clock. Shared by the server, offline
// play, Blender animation playback and reconnecting spectators.
const serving=7400,recordChange=4600;
const fixtures={
  jukebox:{x:layout.jukeboxX,y:layout.jukeboxY,reach:1.87},
  darts:{x:board.x,y:board.z,reach:1.65},
  wash:{x:-2.42,y:7.42,reach:1.24},
  urinal:{x:-.76,y:9.66,reach:1.35},
  wc:{x:1.62,y:9.43,reach:1.44}
};
function within(p,key){
  const f=fixtures[key];
  return !!f&&Math.hypot(p.x-f.x,p.y-f.y)<=f.reach&&
    (key!=='darts'||p.y<5.4&&Math.abs(p.x-f.x)<1.52)&&
    (key!=='wc'||p.x>.54);
}
function fixtureAt(p){
  return Object.keys(fixtures).find(key=>within(p,key));
}
const emptyClub=()=>({orders:[],record:null,darts:[],dartSets:[]});
function tidy(state,now){
  state.orders=state.orders.filter(o=>now<o.start+serving+45000);
  if(state.record&&now>state.record.start+recordChange+records[state.record.track].duration*1000)
    state.record=null;
  if(state.dartSets.some(set=>set.returnAt&&now>=set.returnAt+resetTime)){
    const active=item=>!item.returnAt||now<item.returnAt+resetTime;
    state.darts=state.darts.filter(active);
    state.dartSets=state.dartSets.filter(active);
  }
}
// Operate the same bar, turntable and dartboard in both modes. Only the
// server can set start times, ownership and scores in an online room.
function useClub(state,now,id,p,cmd,spot){
  tidy(state,now);
  const own=state.orders.find(o=>o.id===id);
  const set=state.dartSets.find(v=>v.id===id);
  const check=(ok,message)=>{if(!ok)throw Error(message)};
  if(set&&['order','collect'].includes(cmd.op))throw Error('Сначала верни дротики');
  switch(cmd.op){
    case 'order': {
      check(spot>=0&&p.drink<0,'Подойди к стойке');
      check(Number.isInteger(cmd.kind)&&drinks[cmd.kind],'Нет такого напитка');
      check(!own,'У тебя уже есть заказ');
      check(!state.orders.some(o=>o.spot===spot),'Место занято · подойди чуть ближе к свободной части стойки');
      const start=Math.max(now,(state.orders.at(-1)?.start??-serving)+serving);
      state.orders.push({id,spot,kind:cmd.kind,start});break;
    }
    case 'collect':
      check(own&&spot===own.spot,'Вернись к своему заказу');
      check(now>=own.start+serving,'Бармен ещё готовит');
      state.orders.splice(state.orders.indexOf(own),1);
      return own;
    case 'cancel':
      if(own)state.orders.splice(state.orders.indexOf(own),1);
      break;
    case 'record':
      check(within(p,'jukebox'),'Подойди к музыкальному автомату');
      check(Number.isInteger(cmd.track)&&records[cmd.track],'Нет такой пластинки');
      check(!state.record||now-state.record.start>=recordChange,'Дождись смены пластинки');
      state.record={id,start:now,track:cmd.track,previous:state.record?.track??-1};
      break;
    case 'takeDarts':
      check(within(p,'darts'),'Подойди к мишени');
      check(!set,'Комплект уже взят');
      check(!(p.drink>=0||p.seat>=0||p.act),'Освободи руки');
      state.dartSets.push({id,taken:now,remaining:3,score:0,last:null,returnAt:0});
      break;
    case 'returnDarts':
      check(set&&!set.returnAt,'Дротики уже у мишени');
      set.cancelled=true;
      set.remaining=0;
      returnDarts(state,set,Math.max(1,now,set.landing||0));
      break;
    case 'dart': {
      check(set?.remaining>0,'Возьми дротики у мишени');
      check(canThrow(set,now),'Дождись следующего броска');
      check(!(p.drink>=0||p.seat>=0),'Освободи руки');
      // Only the player's validated position and gaze determine the hit.
      const path=dartPlan(p);
      check(path,p.y>5.4?'Вернись в зал':'Отойди на шаг от стены');
      const dart={id,slot:3-set.remaining,start:now+releaseTime,returnAt:0,...path};
      state.darts.push(dart);
      set.last=now;
      set.landing=dart.start+dart.duration;
      set.remaining--;set.score+=dart.score;
      if(!set.remaining)returnDarts(state,set,set.landing+1000);
      break;
    }
    default: throw Error('Нет такого действия');
  }
}
module.exports={tables,names,atTable,onCloth,tableDistance,nearTable,drinks,records,serving,recordChange,
  fixtures,within,fixtureAt,sectors,dartScore,emptyClub,tidy,useClub};
