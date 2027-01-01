import {dt,contactTime,strokeEnd,copyBalls,pi,hyp,clamp,ball,rack,strike,step,rolling,speedAt,clearance} from '../physics.cjs';
import {themeId} from '../profiles.cjs';
import {nearTable,names,onCloth,fixtureAt,fixtures,drinks,records,emptyClub,tidy,useClub,serving,recordChange} from '../club.cjs';
import {Arcade,activityNames,catalog,notices} from './activities.js';
import {DartView} from './dart-view.js';
import {canThrow,dartPlan,dartPose,releaseTime} from '../darts.cjs';
import {Jukebox} from './music.js';
import {startPlace,walk,walkSpeed,seats,barSpots,seatChoice,barChoice} from '../movement.cjs';
import {DrinkMotion} from './drink.js';
import {MouseCapture} from './mouse.js';
import {gameView,loadClub} from './scene.js';
import {Graphics} from './graphics.js';
import {Closet,saved,store} from './closet.js';
import {icon,putIcons} from './icons.js';
import {mini,target,spinAt,closestBall} from './hud.js';
import {predict} from './forecast.js';
import {$,pointer} from './panels.js';
import {openBoard,drawBoard,editorEvents} from './editor.js';
import {Room} from './network.js';

putIcons();
const scene=$('scene'),map=$('map'),tip=$('tip'),power=$('power');
const editor=$('editor'),lobby=$('lobby'),forecast=$('forecast');
const rates=[...$('rates').children];
const touch=matchMedia('(pointer:coarse)').matches;
const screen=()=>document.body.dataset.screen;
const playing=()=>screen()==='game';
const modal=()=>!!document.querySelector('dialog[open]');
const closet=new Closet(()=>show('menu'));
const sensitivity=mouseSettings();
let world,session=false,place=startPlace(),keys={},drag=null,hover=null;
let q=rack(),chosen=q[0],phase='walk',shots=0,scored=0;
let yaw=0,height=.165,side=0,lift=0,rate=4,fast=false,lock=null,block=null;
let layout=null,beforeTraining=null,firstShot=null,lastShot=null,shot=null;
let net=null,offline=null,watching=false,third=false,peer=null,connecting=false;
let others=[],soloDesks=[];
let theme=themeId(saved('theme','night')),smokeStart=-10,flash=0,trace=null;
const glass=new DrinkMotion();
const music=new Jukebox(),soloClub=emptyClub();
let chalkStart=-10,turnGlass=false,rotateButton=false;
const club=()=>net?.data.club||soloClub;
const stamp=()=>performance.now()+(net?.clock||0);
const order=()=>club().orders.find(o=>o.id===(net?.id||0));
const dartSet=()=>club().dartSets.find(s=>s.id===(net?.id||0));
const darts=new DartView(sound,message);
const windingUp=()=>{
  const set=dartSet();
  return set&&(net?.sending||set.last!=null&&stamp()-set.last<releaseTime);
};
const arcade=new Arcade({
  closed:()=>{resetInput();mouseLook(true);net?.wake()},
  sound
});
let muted=!!saved('muted',false),audio=null;
let lastFrame=0,lastMap=0,dirty=true;
let lastPaint=0,lastMotion=0,graphics;
let cursorFree=false;
const pressed=(button,on)=>button.setAttribute('aria-pressed',String(!!on));
const idle=()=>phase==='walk'||phase==='done'||(phase==='run'&&!lock);
const allowed=()=>!watching&&!shot&&(!net||net.allowed);
const holding=()=>glass.index>=0;
const resting=()=>place.seat>=0||holding()||!!dartSet()||now()-chalkStart<2.6;
const canPick=()=>playing()&&phase==='walk'&&allowed()&&!modal()&&!resting();
const canPlace=()=>phase==='walk'&&allowed()&&!layout&&!shots&&!resting();
const canAim=()=>phase==='aim'&&allowed();
const now=()=>performance.now()/1000;

function mouseSettings(){
  const savedValues=saved('sensitivity',{});
  const values={};
  const modes=['look','aim'];
  function set(mode,percent){
    const slider=$(mode+'Sensitivity');
    slider.value=Number.isFinite(percent)?percent:slider.defaultValue;
    values[mode]=slider.valueAsNumber;
    const label=slider.value+'%';
    $(mode+'Value').value=label;
    slider.setAttribute('aria-valuetext',label);
  }
  for(const mode of modes){
    set(mode,savedValues[mode]);
    $(mode+'Sensitivity').oninput=e=>{
      set(mode,e.target.valueAsNumber);
      store('sensitivity',values);
    };
  }
  $('resetSensitivity').onclick=()=>{
    for(const mode of modes)set(mode);
    store('sensitivity',values);
  };
  return values;
}

function unlock(){
  if(muted)return;
  try{audio??=new AudioContext();audio.resume()}catch{}
}
// A guest may arrive directly via an invite while a record is playing.
for(const name of ['keydown','pointerdown'])document.addEventListener(name,()=>{
  if(playing()&&audio?.state!=='running')unlock();
},true);
function sound(v,hz,duration){
  if(!audio||muted||v<.04||!playing())return;
  const t=audio.currentTime,a=audio.createOscillator(),b=audio.createGain();
  a.frequency.value=hz;a.frequency.exponentialRampToValueAtTime(hz*.48,t+duration);
  b.gain.value=Math.min(.18,v*.04);b.gain.exponentialRampToValueAtTime(.0001,t+duration);
  a.connect(b).connect(audio.destination);a.start(t);a.stop(t+duration);
}
function soundButton(){
  $('audio').innerHTML=icon(muted?'muted':'sound');
  pressed($('audio'),!muted);
  $('audio').title=muted?'Включить звук':'Выключить звук';
}
$('audio').onclick=()=>{muted=!muted;store('muted',muted);unlock();soundButton()};
function lighting(value,save=false){
  theme=value;
  document.body.dataset.theme=value;
  for(const name of ['day','night'])pressed($(name),name===value);
  if(save){
    if(net)net.changeTheme(value);
    else store('theme',value);
  }
}
for(const name of ['day','night'])$(name).onclick=()=>lighting(name,true);

function message(text,duration=2){
  $('msg').textContent=text;
  flash=duration?now()+duration:0;
}
function cancelDrag(){
  if(drag&&scene.hasPointerCapture(drag.id))scene.releasePointerCapture(drag.id);
  drag=null;
}
function resetInput(){
  keys={};cancelDrag();hover=null;place.walking=false;
  turnGlass=false;
  mouse.motion.reset();
  for(const b of document.querySelectorAll('[data-walk]'))b.classList.remove('pressed');
}
function quick(open){
  $('quick').hidden=!open;
  $('more').setAttribute('aria-expanded',String(open));
}
const looking=()=>playing()&&idle()&&!watching&&!touch&&!cursorFree&&!modal()&&$('quick').hidden;
// In an online game the click is our chance to lock the mouse, even though
// the server may take a few frames to confirm the shot and leave aim mode.
const wantsLock=()=>playing()&&!watching&&!touch&&!cursorFree&&!modal()&&$('quick').hidden&&
  (phase!=='aim'||net?.sending)&&!lock;
const mouse=new MouseCapture(scene,wantsLock,update);
function unlockCursor(){mouse.release()}
function mouseLook(on){
  cursorFree=!on;
  hover=null;
  cancelDrag();
  scene.style.cursor='';
  if(!on)unlockCursor();
  else mouse.request();
  update();
}
// Focus, visibility and network events are not player input. Leave the
// pointer alone until the next in-game click or movement key.
function resumeLook(){
  mouse.motion.reset();
  update();
}
function pauseLook(){
  resetInput();
  unlockCursor();
}
document.addEventListener('close',resumeLook,true);
window.addEventListener('focus',resumeLook);
window.addEventListener('blur',pauseLook);
document.addEventListener('visibilitychange',()=>document.hidden?pauseLook():resumeLook());
function show(next){
  resetInput();
  quick(false);
  document.body.dataset.screen=next;
  document.body.classList.toggle('has-session',session);
  $('resume').hidden=!session;
  $('solo').classList.toggle('primary',!session);
  $('solo').hidden=!!net;
  $('practice').hidden=!!net;
  $('multiLabel').textContent=net?'Комната':'По сети';
  $('resume').disabled=!!net?.sending;
  dirty=true;
  if(playing()&&idle()&&!watching)mouseLook(true);
  else{unlockCursor();update()}
}
function menu(){
  if(net?.sending)return;
  if(phase==='aim')phase='walk';
  watching=false;
  smokeStart=-10;
  chalkStart=-10;
  show('menu');
}
$('menuButton').onclick=menu;
$('more').onclick=()=>quick($('quick').hidden);
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#more,#quick'))quick(false);
},true);
$('quick').addEventListener('click',()=>quick(false));
$('resume').onclick=()=>{unlock();show('game')};
$('customize').onclick=()=>{closet.open();show('wardrobe')};
$('help').onclick=$('info').onclick=$('how').onclick=()=>$('manual').showModal();
$('closeHelp').onclick=()=>$('manual').close();

function clearTable(){
  if(!net){soloClub.dartSets=[];soloClub.darts=[]}
  place=startPlace(net?.me===1?1:0);
  q=rack();chosen=q[0];shots=scored=side=lift=yaw=0;
  height=.165;power.value=4;phase='walk';fast=false;
  shot=lock=firstShot=lastShot=null;
  smokeStart=chalkStart=-10;
  endDrink();
  message('');
  $('last').textContent='';
  world.returns.reset();
  resetInput();
}
function startSolo(){
  if(session&&!layout&&shots&&phase!=='done'&&!confirm('Расставить пирамиду заново?'))return;
  unlock();
  layout=beforeTraining=null;
  clearTable();
  session=true;
  show('game');
}
$('solo').onclick=startSolo;
$('reset').onclick=()=>{
  if(layout){leaveTraining();return}
  startSolo();
};
function snapshot(){
  return {table:world.table,q,chosen,phase,shots,scored,place:{...place},height,yaw,side,lift,lock,rate,layout,firstShot,lastShot,beforeTraining,
    returns:world.returns.snapshot(),power:power.value,slow:$('slow').checked,forecast:forecast.checked,last:$('last').textContent};
}
function restore(state){
  world.select(state.table);
  ({q,chosen,phase,shots,scored,place,height,yaw,side,lift,lock,rate,layout,firstShot,lastShot,beforeTraining}=state);
  power.value=state.power;$('slow').checked=state.slow;forecast.checked=state.forecast;
  $('last').textContent=state.last;
  shot=null;fast=false;smokeStart=-10;endDrink();
  world.returns.resume(state.returns);
  message('');resetInput();
}
function leaveTraining(){
  if(beforeTraining){
    restore(beforeTraining);
    show('game');
  }else{
    layout=null;session=false;
    clearTable();
    show('menu');
  }
}
function train(){
  if(shot||net)return;
  resetInput();openBoard(false,q,layout,!!layout);
}
$('train').onclick=$('practice').onclick=train;
$('home').onclick=()=>{
  if(canPlace()){resetInput();openBoard(true,q,layout,false)}
};
function startLayout(repeat){
  const first=repeat&&firstShot;
  clearTable();
  firstShot=first||null;
  if(first){
    place={...first.place};
    height=first.height;
  }
  q=layout.map(({x,y},id)=>ball(x,y,id));
  chosen=q[0];
  session=true;
  show('game');
}
editorEvents((home,draft)=>{
  if(home){
    if(!canPlace())return;
    chosen=q[0];Object.assign(chosen,draft[0]);
    const here=onCloth(world.table,place);
    place.a+=Math.atan2(chosen.y-here.y,chosen.x-here.x)-here.a;
    place.pitch=Math.atan2(.725,hyp(chosen.x-here.x,chosen.y-here.y));
    mouseLook(true);
    return;
  }
  if(!layout)beforeTraining=session?snapshot():null;
  layout=draft;
  startLayout(false);
},leaveTraining);
$('repeat').onclick=()=>{if(layout&&!shot)startLayout(true)};

function aimData(){
  return {table:world.table,skin:closet.skin,side,lift,id:chosen.id,x:chosen.x,y:chosen.y,angle:yaw,height,close:true};
}
function presence(slot){
  const actor=slot==null?place:startPlace(slot);
  const elapsed=now()-smokeStart;
  const chalk=now()-chalkStart;
  const act=slot==null&&(dartPose(dartSet(),stamp())||arcade.pose(now())||(chalk<2.6?{kind:'chalk',time:chalk}:null));
  return {...actor,id:net?.id||0,act,look:closet.look,skin:closet.skin,smoke:slot==null&&elapsed<4.6?elapsed:-1,
    ...(slot==null&&holding()?glass.pose():{drink:-1,bar:-1})};
}
function currentPose(time){
  const local=presence();
  // Sample the remote arm and projectile against the same room clock;
  // leave the network interpolation buffers untouched between packets.
  const clock=stamp();
  const sets=net&&club().dartSets.length?new Map(club().dartSets.map(s=>[s.id,s])):null;
  const withDarts=actor=>{
    const set=sets?.get(actor.id);
    return set||actor.act?.kind==='darts'?{...actor,act:dartPose(set,clock)}:actor;
  };
  const remote=peer&&withDarts({...peer});
  if(phase==='aim')local.aim=aimData();
  if(lock)local.aim={...lock,stroke:strokeEnd};
  if(shot){
    const who=shot.mine?local:remote;
    if(who){
      who.aim=shot.elapsed<strokeEnd||lock?{...shot.aim,stroke:Math.min(strokeEnd,shot.elapsed)}:null;
      if(who.aim){who.skin=shot.aim.skin;who.look=shot.aim.look||who.look;who.smoke=-1}
    }
  }
  if(!playing()){
    local.look=closet.selected.look;
    local.skin=closet.selected.skin;
  }
  return {local,peer:remote,others:others.map(withDarts),club:club(),stamp:clock,station:arcade.kind,menu:!playing(),wardrobe:screen()==='wardrobe',
    zoom:screen()==='wardrobe'&&closet.tab==='face',turn:closet.turn,
    previewSmoke:time-closet.preview,theme,watching:watching&&!!remote,third,q,
    highlight:canPick()?(hover?.id??(!layout&&!shots?0:null)):null,trace};
}
function checkCue(){
  block=phase==='aim'?clearance(q,chosen,yaw,side,lift):null;
  $('warning').textContent=block?.reason||'';
  $('hit').disabled=!canAim()||!!block;
  $('height').textContent=phase==='aim'?Math.round(gameView({aim:aimData()},world.camera.aspect).h*100)+' см · '+(Math.atan2(Math.sin(yaw),Math.cos(yaw))*180/pi).toFixed(2)+'°':'';
  trace=predict(q,chosen,yaw,speedAt(+power.value),side,lift,!!net,
    canAim()&&forecast.checked&&!block&&!chosen.dead,()=>{dirty=true});
  dirty=true;
}
function pick(o){
  if(!canPick()||!o||o.dead||!q.includes(o))return;
  if(!layout&&!shots&&o.id!==0){message('Для разбоя выбери жёлтый шар');return}
  const here=onCloth(world.table,place);
  yaw=Math.atan2(o.y-here.y,o.x-here.x);
  chosen=o;
  phase='aim';
  unlockCursor();
  smokeStart=-10;resetInput();message('');
  update();
}
function stand(){
  if(net?.sending)return;
  if(lock){
    lock=null;
    if(phase==='hold')phase=scored===q.length?'done':'walk';
  }else if(phase==='aim')phase='walk';
  else if(phase==='run'&&!net)fast=!fast;
  else if(phase==='done'&&!net){if(layout)startLayout(true);else startSolo();return}
  resetInput();
  if(idle())mouseLook(true);
  else update();
}
$('stance').onclick=stand;
function smoke(){
  if(screen()==='wardrobe'){closet.toggleSmoke();return}
  if(!playing()||watching||!idle()||holding()||dartSet()||now()-chalkStart<2.6)return;
  const t=now();
  smokeStart=t-smokeStart<4.6?-10:t;
  update();
}
$('smoke').onclick=smoke;
function endDrink(){
  glass.clear();rotateButton=turnGlass=false;
}
const inHall=()=>playing()&&idle()&&!watching&&!modal()&&$('quick').hidden;
function nearbySeat(){
  return seatChoice(place,net?.occupied);
}
function nearbyBar(){
  return barChoice(place);
}
function chalk(){
  if(!inHall()||resting())return;
  chalkStart=now();smokeStart=-10;
  sound(.66,481,.088);
  update();
  net?.wake();
}
$('chalk').onclick=chalk;

function take(order){
  if(!order||holding())return;
  const spot=barSpots[order.spot];
  if(spot.standing){place.x=spot.x;place.y=spot.y}
  resetInput();smokeStart=chalkStart=-10;
  place.a=-pi/2;place.pitch=.45;
  glass.take(order.spot,order.kind);
  sound(.75,1220,.1);
  update();
}
function station(command){
  unlock();
  if(net){
    const {op,...args}=command;
    if(net.sending){message('Дождись ответа зала');return}
    net.send(op,args);
  }else{
    try{
      const collected=useClub(soloClub,stamp(),0,presence(),command,nearbyBar());
      if(collected)take(collected);
    }catch(error){message(error.message)}
  }
  update();
}
function throwDart(){
  const set=dartSet();
  if(!inHall()||!canThrow(set,stamp())||net?.sending)return;
  if(!dartPlan(place)){message(place.y>5.4?'Вернись в зал':'Отойди на шаг от стены');return}
  $('throwDart').disabled=true;
  station({op:'dart'});
  sound(.78,448,.11);
}
function putDarts(){
  const set=dartSet();
  if(!inHall()||!set?.remaining||net?.sending||windingUp())return;
  station({op:'returnDarts'});
}
$('throwDart').onclick=throwDart;
$('returnDarts').onclick=putDarts;
function use(){
  const key=fixtureAt(place);
  if(!inHall()||!key||place.seat>=0)return;
  if(key!=='jukebox'&&resting()){message('Освободи руки');return}
  resetInput();unlock();smokeStart=chalkStart=-10;
  if(key==='darts'){
    station({op:'takeDarts'});
    mouseLook(true);
  }else if(key==='jukebox'){
    const item=club().record;
    if(item&&stamp()-item.start<recordChange){message('Дождись смены пластинки');return}
    const target=fixtures.jukebox;
    place.a=Math.atan2(target.y-place.y,target.x-place.x);
    place.pitch=.157;
    catalog(key,track=>station({op:'record',track}),()=>mouseLook(true));
  }else{
    const spot={wash:[-1.819,7.42,pi,.24],
      urinal:[-.76,8.925,pi/2,.576],wc:[1.62,8.351,pi/2,.66]}[key];
    [place.x,place.y,place.a,place.pitch]=spot;
    arcade.open(key);
    net?.wake();
  }
  update();
}
$('use').onclick=use;
let lastOffer='';
function leaveDesk(){
  if(!net||net.table<0||net.sending)return;
  if(net.data.joined&&net.data.win===null&&!confirm('Покинуть стол? Эта партия закончится.'))return;
  if(lobby.open)lobby.close();
  net.send('withdraw');
}
$('withdraw').onclick=leaveDesk;
function enroll(){
  const table=nearTable(place);
  if(!inHall()||resting()||layout||shot||table<0)return;
  if(net){
    if(net.table===table)leaveDesk();
    else if(net.table<0)net.send('register',{table});
    return;
  }
  if(table===world.table)return;
  const location=place;
  soloDesks[world.table]=snapshot();
  world.tables[world.table].q=q;
  world.select(table);
  if(soloDesks[table])restore(soloDesks[table]);
  else clearTable();
  place=location;
  hover=null;
  update();
  message(names[table]+' стол');
}
$('enroll').onclick=enroll;
function loungeButtons(){
  const open=inHall()&&!dartSet(),seated=place.seat>=0;
  const choice=open&&!seated?nearbySeat():-1;
  const busy=now()-chalkStart<2.6;
  const canSit=open&&!busy&&(seated||choice>=0);
  const pending=order(),ready=pending&&stamp()-pending.start>=serving;
  const bar=nearbyBar();
  const canDrink=open&&!busy&&(holding()||bar>=0);
  const fixture=open&&!busy&&!seated&&fixtureAt(place);
  const nearStation=!!(fixture||canDrink||arcade.kind||open&&pending);
  $('match').classList.toggle('near-station',nearStation);
  const table=open&&!fixture&&!canDrink&&!layout&&!resting()&&!shot?nearTable(place):-1;
  const desk=net?.data.tables[table];
  const canJoin=table>=0&&(net?net.table<0||table===net.table:table!==world.table);
  const offer=[canSit,canDrink,seated,seats[choice]?.bar>=0,glass.phase,glass.queued,table,canJoin,desk?.joined,net?.table,net?.sending,
    busy,fixture,pending?.start,ready,bar,rotateButton].join();
  if(offer===lastOffer)return;
  lastOffer=offer;
  $('lounge').hidden=!canSit&&!canDrink&&!canJoin&&!fixture;
  $('use').hidden=!fixture;
  if(fixture)$('useLabel').textContent=activityNames[fixture];
  $('enroll').hidden=!canJoin;
  $('enroll').disabled=!!net?.sending||!!desk?.joined&&net.table!==table;
  if(canJoin)$('enrollLabel').textContent=(net?.table===table?'Покинуть стол':desk?.joined?'Стол занят':net?'Записаться':'К столу')+' № '+(table+1);
  $('sit').hidden=!canSit;
  $('sitLabel').textContent=seated?'Встать':seats[choice]?.bar>=0?'Сесть на стул':'Сесть на диван';
  $('drink').hidden=!canDrink;
  $('drinkLabel').textContent=holding()?(bar===glass.index?'Поставить':'Убрать стакан'):!pending?'Меню бара':
    !ready?'Готовится…':bar===pending.spot?'Взять '+drinks[pending.kind].name.toLowerCase():'К своему заказу';
  $('drink').disabled=glass.phase==='lower'||glass.queued==='lower'||!!net?.sending||!!pending&&!ready;
  $('swirl').hidden=!open||!holding()||!touch;
  pressed($('swirl'),rotateButton);
  $('sip').hidden=!open||!holding()||$('drink').disabled;
  $('sip').disabled=glass.phase==='sip'||glass.queued==='sip';
}
function rise(){
  place.seat=-1;
  lastMotion=now();hover=null;
  update();
}
function sit(){
  if(!inHall()||dartSet())return;
  if(place.seat>=0){rise();return}
  if(now()-chalkStart<2.6)return;
  const id=nearbySeat(),seat=seats[id];
  if(!seat)return;
  resetInput();message('');
  Object.assign(place,{seat:id,a:seat.a,pitch:seat.bar>=0?.43:.135,speed:0});
  lastMotion=now();
  update();
  net?.wake();
}
function drink(){
  if(!inHall()||dartSet()||now()-chalkStart<2.6)return;
  if(holding()){glass.put();update();return}
  const id=nearbyBar(),spot=barSpots[id];
  if(!spot)return;
  resetInput();message('');unlock();
  if(spot.standing){place.x=spot.x;place.y=spot.y}
  place.a=-pi/2;place.pitch=.284;place.speed=0;
  smokeStart=-10;
  const pending=order();
  if(pending){
    if(pending.spot!==id){
      const own=barSpots[pending.spot];
      message((own.standing?'Свободное место':'Стул')+' '+(own.x<spot.x?'слева':'справа')+' · '+Math.abs(own.x-spot.x).toFixed(1)+' м');
      return;
    }
    if(stamp()-pending.start>=serving)station({op:'collect'});
    return;
  }
  catalog('bar',kind=>station({op:'order',kind}),()=>mouseLook(true));
  lastMotion=now();
  update();
  net?.wake();
}
function takeSip(){
  if(!holding()||!inHall())return;
  glass.sip();
  update();
}
$('sit').onclick=sit;
$('drink').onclick=drink;
$('sip').onclick=takeSip;
$('swirl').onclick=()=>{rotateButton=!rotateButton;update()};
function changePerspective(){
  if(!playing()||!idle()||watching)return;
  third=!third;
  update();
}
$('perspective').onclick=changePerspective;
function toggleWatch(){
  if(!net?.data.peer||net.sending)return;
  if(phase==='aim')phase='walk';
  watching=!watching;
  resetInput();
  if(watching){unlockCursor();update()}
  else mouseLook(true);
}
$('watch').onclick=toggleWatch;
$('foldMap').onclick=()=>{
  const folded=$('mapBox').classList.toggle('folded');
  $('foldMap').title=folded?'Показать карту':'Свернуть карту';
  $('foldMap').setAttribute('aria-label',$('foldMap').title);
  dirty=true;
};
rates.forEach((b,i)=>b.onclick=()=>{rate=2**(i+1);$('slow').checked=true;update()});
$('slow').onchange=forecast.onchange=update;
power.oninput=update;
document.querySelectorAll('.ticks button').forEach(b=>b.onclick=()=>{
  if(canAim()){power.value=b.textContent;update()}
});
$('center').onclick=()=>{if(canAim()){side=lift=0;update()}};

function update(){
  dirty=true;
  if(!world)return;
  if(document.pointerLockElement===scene&&(mouse.waiting||!wantsLock()||document.hidden||!document.hasFocus()))unlockCursor();
  const d=net?.data, mine=net&&d.turn===net.me;
  if(!d?.peer)watching=false;
  const aiming=phase==='aim';
  const walking=idle()&&!watching;
  const set=!watching&&dartSet();
  $('match').classList.toggle('carrying-darts',!!set);
  $('dartPanel').hidden=!set;
  if(!set)$('dartSight').hidden=true;
  const name=chosen.id?'Белый № '+chosen.id:'Жёлтый';
  $('match').classList.toggle('aiming',aiming);
  $('match').classList.toggle('drinking',holding()&&!watching);
  $('match').classList.toggle('slow-motion',!!lock);
  $('powerBox').hidden=!aiming&&!lock;
  $('spinBox').hidden=!aiming;
  $('slow').disabled=!!shot;
  rates.forEach((b,i)=>{pressed(b,$('slow').checked&&rate===2**(i+1));b.disabled=!!shot&&!lock});
  $('practice').disabled=!!shot;
  $('multi').disabled=!net&&!!shot;
  $('train').disabled=!!shot;
  $('repeat').hidden=!layout;
  $('repeat').disabled=!!shot;
  $('resetLabel').textContent=layout?(beforeTraining?'Вернуться в игру':'Завершить тренировку'):'Новая игра';
  $('home').hidden=!canPlace();
  const guest=net&&net.table<0;
  $('tables').hidden=!guest;
  $('mapInner').hidden=!!guest;
  $('gameType').textContent=aiming?name:layout?'Тренировка':guest?'В зале · '+(d.actors.length+1):net?'Стол № '+(net.table+1):
    'Свободная игра'+(world.table?' · № '+(world.table+1):'');
  $('stats').textContent='Удары '+shots+'   ·   Забито '+scored+' / '+q.length;
  $('selected').textContent=chosen.dead?'—':name;
  $('mode').textContent=watching?'Наблюдение':set?'Дартс':holding()?drinks[glass.kind].name+' со льдом':now()-chalkStart<2.6?'Мелим кий':place.seat>=0?
    (seats[place.seat].bar>=0?'У бара':'На диване'):({walk:'Прогулка',aim:'Прицел',stroke:'Замах',
    run:lock?'Слоу-мо ×1/'+rate:'Шары в игре',hold:'Удар завершён',done:'Стол очищен'})[phase];
  $('strength').textContent=(+power.value).toLocaleString('ru')+' из 5';
  power.disabled=!canAim();
  $('online').hidden=!net;
  $('duel').hidden=!net||guest;
  $('perspective').hidden=!walking;
  $('chalk').hidden=!walking||place.seat>=0||holding()||!!set;
  $('chalk').disabled=now()-chalkStart<2.6;
  $('smoke').hidden=!walking||holding()||!!set;
  $('smoke').disabled=now()-chalkStart<2.6;
  $('perspective').title=(third?'От первого лица':'От третьего лица')+' · T';
  $('perspective').setAttribute('aria-label',$('perspective').title);
  pressed($('perspective'),third);
  pressed($('smoke'),now()-smokeStart<4.6);
  $('watch').hidden=!d?.peer;
  $('watchLabel').textContent=watching?'Вернуться':'Глазами соперника';
  pressed($('watch'),watching);
  $('joystick').hidden=!walking;
  $('stance').hidden=watching||!(aiming||lock||phase==='done'||phase==='run'&&!net);
  $('stance').disabled=!!net?.sending;
  $('stance').textContent=aiming?(touch?'Встать':'Встать · Esc'):lock?'К прогулке':
    phase==='done'?(layout?'Повторить':'Новая игра'):fast?'Обычная скорость':'Ускорить ×4';
  let hint=layout||shots?'Выбери биток':'Выбери жёлтый шар';
  let controls=touch?'Стрелки для ходьбы · Тяни для обзора':cursorFree?'Tab — вернуться к обзору':'WASD — ходить · ЛКМ — выбрать · Tab — курсор';
  if(net){
    $('online').textContent='Зал · '+(d.actors.length+1);
    $('withdraw').hidden=guest;
    d.tables.forEach((t,i)=>{
      const el=$('tables').children[i];
      el.className=t.joined?'taken':t.players.length?'waiting':'';
      el.textContent=(i+1)+' · '+names[i];
      el.dataset.score=t.joined?t.score.join(' : '):t.players.length?'1 / 2':'Свободен';
    });
    $('score').textContent=d.score[net.me]+' : '+d.score[1-net.me];
    $('peer').textContent='Стол № '+(net.table+1)+(d.joined?' · 2 / 2':' · 1 / 2');
    $('turn').textContent=net.error||(shot?'Идёт удар':d.win!==null?
      (d.win===net.me?'Победа!':'Победил соперник'):!d.joined?'Ждём соперника':
      !d.peer?'Пауза':net.sending?'Отправка…':d.wait?'Шары в движении':mine?'Твой ход':'Ход соперника');
    $('again').hidden=d.win===null||!!shot;
    $('again').disabled=d.again[net.me]||net.sending||!!d.wait;
    $('again').textContent=d.again[net.me]?'Ждём ответа':d.again[1-net.me]?'Принять реванш':'Реванш';
    if(!net.allowed)hint=$('turn').textContent;
    if(guest){
      hint=net.error||'Подойди к свободному столу';
      controls=touch?'Нажми «Записаться»':'G — записаться · Вторая заявка начинает игру';
    }
  }
  if(aiming)controls=touch?'Тяни, чтобы прицелиться':'← → — прицел · Shift — точнее';
  if(shot){
    hint=phase==='stroke'?'Замах':'Удар № '+shots;
    if(!net)controls=touch?'':lock?'Пробел — выйти из слоу-мо':'Пробел — изменить скорость';
  }
  if(phase==='hold'){hint='Удар завершён';controls=touch?'':'Пробел — к прогулке'}
  if(phase==='done'){hint='Все шары забиты';controls=''}
  if(resting()&&idle()){
    hint=seats[place.seat]?.bar===-1?'На диване':'Барная стойка';
    controls=touch?'Проведи пальцем для обзора':cursorFree?'Tab — вернуться к обзору':
      (place.seat>=0?'WASD — встать':'WASD — отойти')+' · T — сменить вид';
    if(holding()){
      hint=drinks[glass.kind].name+' со льдом';
      controls=touch?'Коснись для глотка · «Крутить» — лёд':cursorFree?'Tab — вернуться к обзору':
        'ЛКМ — глоток · Зажми ПКМ и крути лёд · Q — убрать';
    }
    if(now()-chalkStart<2.6){hint='Мелим наклейку';controls=''}
  }
  if(watching){hint='Глазами соперника';controls=touch?'':'Esc или V — вернуться к себе'}
  if(looking()&&!document.pointerLockElement&&!mouse.pending&&scene.requestPointerLock)
    controls='WASD или клик по столу — включить полный обзор · Tab — курсор';
  if(!touch&&layout&&lastShot)controls+=(controls?'  ·  ':'')+'R — отменить удар';
  if(set){
    hint=set.remaining?'Дротики в руке · '+set.remaining+' / 3':set.cancelled?'Возврат дротиков':'Последний бросок';
    controls=net?.error||(!set.remaining?'':touch?'Тяни для прицела · Коснись для броска':
      cursorFree?'Tab — вернуться к обзору':'ЛКМ — бросок · Shift — точнее · F — вернуть');
  }
  $('hint').textContent=hint;
  $('controls').textContent=controls;
  $('crosshair').hidden=!looking()||holding()||!!set;
  loungeButtons();
  if(aiming)target(chosen,side,lift);
  checkCue();
}


function remember(){
  lastShot={q:copyBalls(q),id:chosen.id,shots,scored,
    returns:world.returns.snapshot(),yaw,height,place:{...place},last:$('last').textContent};
  if(!shots)firstShot={place:{...place},height};
}
function undo(){
  if(dartSet()||!layout||net||(!lastShot&&phase!=='stroke'))return;
  if(phase==='stroke')phase='aim';
  else{
    const s=lastShot;
    const keepAim=phase==='aim';
    const moved=phase==='walk'&&(resting()||place.x!==s.place.x||place.y!==s.place.y||place.a!==s.place.a||place.pitch!==s.place.pitch);
    q=s.q;
    chosen=q.find(o=>o.id===(keepAim?chosen.id:s.id));
    shots=s.shots;scored=s.scored;
    $('last').textContent=s.last;
    if(!keepAim&&!moved){yaw=s.yaw;height=s.height;place={...s.place}}
    phase=moved?'walk':'aim';
    lastShot=null;
    world.returns.resume(s.returns);
  }
  if(phase==='aim')unlockCursor();
  shot=lock=null;fast=false;smokeStart=-10;endDrink();
  resetInput();message('');update();
}
function fire(){
  if(watching)return;
  if(!net&&(phase==='run'||phase==='hold')){stand();return}
  if(!canAim())return;
  if(clearance(q,chosen,yaw,side,lift)){checkCue();return}
  unlock();
  const aim={...aimData(),power:+power.value};
  if(net)net.send('shoot',aim);
  else beginShot({...aim,speed:speedAt(aim.power)});
  if(net||!$('slow').checked)mouseLook(true);
}
$('hit').onclick=fire;
function beginShot(aim,data=null){
  aim={...aim,table:world.table};
  const mine=!net||aim.me===net.me;
  const ball=q.find(o=>o.id===aim.id);
  if(!ball){if(data)settle(data,true);return}
  Object.assign(ball,{x:aim.x,y:aim.y});
  if(mine){chosen=ball;smokeStart=-10;resetInput()}
  const age=data?clamp((data.now-aim.started)/1000,0,contactTime+aim.steps*dt):0;
  shot={aim,ball,mine,data,elapsed:0,ticks:0,carry:0,scored};
  phase='stroke';fast=false;
  update();
  if(age>0)advanceShot(age);
}
function onImpact(){
  if(layout)remember();
  const a=shot.aim;
  if(!net&&$('slow').checked)lock={...a};
  phase='run';shots++;
  strike(shot.ball,a.angle,a.speed,a.side,a.lift);
  sound(a.speed,820,.064);
  update();
}
function moveBalls(count){
  let impact=0,rail=0,drops=0,until=0;
  function drop(o){
    world.returns.advance(until*dt);
    until=0;
    world.drop(o);
  }
  for(let n=0;n<count;n++){
    until++;
    const [a,b,c]=step(q,drop);
    impact=Math.max(impact,a);rail=Math.max(rail,b);drops+=c;shot.ticks++;
    if(!net&&!rolling(q))break;
  }
  world.returns.advance(until*dt);
  sound(impact,1450,.035);sound(rail,240,.075);if(drops)sound(4,110,.25);
  scored+=drops;
  if(drops)update();
}
function advanceShot(delta){
  const s=shot;
  const before=s.elapsed;
  s.elapsed+=delta;
  if(phase==='stroke'){
    world.returns.advance(Math.min(delta,contactTime-before));
    if(s.elapsed<contactTime)return;
    onImpact();
    delta=s.elapsed-contactTime;
  }
  if(net){
    const target=Math.min(s.aim.steps,Math.floor((s.elapsed-contactTime)/dt));
    moveBalls(target-s.ticks);
    if(s.ticks>=s.aim.steps)settle(s.data,false);
    return;
  }
  s.carry+=delta*(lock?1/rate:fast?4:1);
  const ticks=Math.min(40*840-s.ticks,Math.floor(s.carry/dt));
  moveBalls(ticks);
  s.carry-=ticks*dt;
  if(!rolling(q)||s.ticks>=40*840){
    for(const o of q)o.u=o.v=o.i=o.j=o.k=0;
    const count=scored-s.scored;
    $('last').textContent='Удар № '+shots+' · '+s.aim.speed.toFixed(2)+' м/с · Забито '+count;
    if(count)message('Забито '+count,1.7);
    phase=lock?'hold':scored===q.length?'done':'walk';
    shot=null;fast=false;
    update();
  }
}

function openLobby(){
  resetInput();
  $('create').hidden=!!net||location.protocol==='file:';
  $('exitNet').hidden=$('share').hidden=!net;
  $('notice').textContent='';
  $('withdraw').hidden=!net||net.table<0;
  $('lobbyInfo').textContent=net?'В зале '+(net.data.actors.length+1)+' чел. Подойди к одному из трёх столов и нажми G. Когда запишутся двое, первым разбивает тот, кто записался раньше.':
    location.protocol==='file:'?'Для сетевой партии открой адрес запущенного сервера Клуба 68. Из локального файла доступна одиночная игра.':
    'Создай зал и поделись ссылкой. Гости свободно гуляют по клубу. За тремя столами могут параллельно идти три партии.';
  if(!lobby.open)lobby.showModal();
}
$('online').onclick=$('multi').onclick=openLobby;
$('dismiss').onclick=()=>lobby.close();
$('copy').onclick=async()=>{
  $('invite').select();
  try{await navigator.clipboard.writeText($('invite').value);$('notice').textContent='Ссылка скопирована'}
  catch{$('notice').textContent='Нажми Ctrl+C, чтобы скопировать ссылку'}
};
$('again').onclick=()=>net?.send('again');
function settle(d,restoreReturns){
  const last=d.last;
  shot=lock=null;phase='walk';fast=false;
  q=d.q;shots=d.shots;scored=q.filter(o=>o.dead).length;
  chosen=q.find(o=>!o.dead&&o.id===last?.id)||q.find(o=>!o.dead)||q[0];
  if(restoreReturns)world.returns.restore(q,d.now);
  else{
    for(const id of world.returns.items.keys()){
      if(!q.some(b=>b.id===id&&b.dead)){world.returns.restore(q,d.now);break}
    }
  }
  side=lift=0;
  if(!shots){power.value=4;watching=false}
  $('last').textContent=!last?'':'№ '+shots+' · '+(last.me===d.me?'Ты':'Соперник')+' · '+
    (!last.contact?'Нет касания · штраф':last.drops?'Забито '+last.drops:'Мимо');
  message(d.win!==null?(d.win===d.me?'Победа!':'Победа соперника'):'',d.win===null?0:3);
  update();
}
function packet(d,previous,changed){
  if(!net)return;
  world.sync(d);
  if(d.collected)take(d.collected);
  const switched=previous.table!==d.table;
  if(switched){
    shot=lock=hover=peer=null;watching=false;phase='walk';
    side=lift=shots=scored=0;
    q=rack();chosen=q[0];$('last').textContent='';
    if(editor.open)editor.close();
    resetInput();
  }
  if(d.busySeat>=0&&d.busySeat===place.seat){
    rise();message('Место уже занято');
  }else if(d.busyBar>=0&&d.busyBar===glass.index){
    endDrink();update();message('Этот стакан уже занят');
  }
  const joined=!previous.joined&&d.joined;
  if((joined||d.actors.length&&!previous.actors.length)&&lobby.open)lobby.close();
  if(!net.theme&&theme!==d.theme)lighting(d.theme);
  if(d.table>=0&&(switched||d.rev!==previous.rev)){
    if(editor.open)editor.close();
    if(!switched&&d.last&&d.shots===shots+1&&d.rev===previous.rev+1&&!shot)beginShot(d.last,d);
    else settle(d,true);
  }else if(switched||changed||joined||previous.peer!==d.peer||!!previous.wait!==!!d.wait||previous.again.join()!==d.again.join()||
    previous.actors.length!==d.actors.length||d.tables.some((t,i)=>t.rev!==previous.tables[i].rev||t.players.length!==previous.tables[i].players.length)){
    update();
  }
  if(joined)message(d.me===0?'Партия началась · Твой разбой':'Партия началась · Разбивает соперник');
}
async function enter(room){
  if(net||shot||connecting)return;
  connecting=true;
  openLobby();$('notice').textContent='Подключение…';
  $('create').disabled=$('dismiss').disabled=true;lobby.oncancel=e=>e.preventDefault();
  try{
    net=await Room.connect(room,{presence,aim:()=>phase==='aim'?aimData():null,packet,changed:update},theme);
    $('invite').value=location.href;
    offline=session?snapshot():null;
    layout=beforeTraining=null;
    if(session)soloDesks[world.table]=offline;
    world.offline();
    clearTable();
    session=true;
    forecast.checked=true;$('slow').checked=false;
    lighting(net.data.theme);
    document.body.classList.add('net');
    const d=net.data;
    world.sync(d);
    if(d.table>=0&&d.opening&&d.last){
      q=d.opening;
      chosen=q.find(o=>o.id===d.last.id);
      shots=d.shots-1;
      scored=q.filter(o=>o.dead).length;
      world.returns.restore(q,d.last.started);
      beginShot(d.last,d);
    }else if(d.table>=0)settle(d,true);
    if(d.self){
      const {x,y,a,pitch,seat=-1}=d.self;
      Object.assign(place,{x,y,a,pitch,seat});
    }
    show('game');
    if(room||net.data.joined)lobby.close();else openLobby();
    net.wake();
  }catch(e){
    $('notice').textContent=e.rule?e.message:'Нет связи с игровым сервером. Проверь адрес и доступ к хранилищу браузера.';
  }finally{connecting=false;$('create').disabled=$('dismiss').disabled=false;lobby.oncancel=null}
}
$('create').onclick=()=>{unlock();enter(null)};
$('exitNet').onclick=()=>{
  if(net.data.win===null&&net.data.joined&&!confirm('Выйти из зала? Текущая партия закончится.'))return;
  net.close();
  net=peer=null;others=[];watching=false;
  world.offline();
  for(const [i,state] of soloDesks.entries())if(state){
    world.tables[i].q=state.q;world.tables[i].returns.resume(state.returns);
  }
  lobby.close();document.body.classList.remove('net');
  session=!!offline;
  if(offline)restore(offline);else clearTable();
  offline=null;
  lighting(themeId(saved('theme','night')));
  show('menu');
};


function move(dx,dy,fine=false,device=''){
  lastMotion=now();
  if(!playing()){closet.turn+=dx*.009;return}
  if(watching)return;
  if(idle()){
    if(windingUp())return;
    if(holding()&&(turnGlass||rotateButton||device==='mouse'&&cursorFree)){
      glass.move(dx,dy,clamp(Math.min(innerWidth,innerHeight)*.092,36,92));
      return;
    }
    let scale=device==='mouse'?sensitivity.look/100:1;
    if(dartSet())scale*=(fine||keys.Shift) ? .085 : device==='touch' ? .44 : .68;
    place.a+=dx*.0046*scale;place.pitch=clamp(place.pitch+dy*.004*scale,-1.05,1.39);
    dirty=true;hover=null;
    return;
  }
  if(!canAim())return;
  const f=(fine?.12:1)*(device==='mouse'?sensitivity.aim/100:1);
  yaw+=dx*.00037*f;height=clamp(height-dy*.00046*f,.108,.342);
  checkCue();
}
function walkFrame(delta){
  if(watching)return;
  const x=+!!keys.ArrowRight-!!keys.ArrowLeft,y=+!!keys.ArrowDown-!!keys.ArrowUp;
  if(x||y)move(x*delta*(idle()?373:676),y*delta*(idle()?312:630),keys.Shift);
  const dx=+!!keys.KeyD-!!keys.KeyA,dy=+!!keys.KeyW-!!keys.KeyS;
  place.walking=false;
  if(!idle()||!(dx||dy)||windingUp())return;
  if(holding()&&glass.phase==='raise'&&glass.time<.92)return;
  if(place.seat>=0)rise();
  const speed=walkSpeed(dy,keys.Shift);
  const c=Math.cos(place.a),s=Math.sin(place.a),d=delta*speed/Math.max(1,hyp(dx,dy));
  const beforeX=place.x,beforeY=place.y;
  walk(place,d*(dy*c-dx*s),d*(dy*s+dx*c),world.service.doorGap);
  place.walking=place.x!==beforeX||place.y!==beforeY;
  const mx=place.x-beforeX,my=place.y-beforeY,len=hyp(mx,my)||1;
  place.left=(mx*s-my*c)/len;
  place.forward=(mx*c+my*s)/len;
  place.slow=!!keys.Shift;
  place.speed=place.walking?len/delta:0;
  hover=null;
}
scene.onwheel=e=>{
  e.preventDefault();
  if(!playing())closet.turn+=e.deltaY*.004;
  else{
    const k=e.deltaMode?22:1;
    move(k*e.deltaX,k*e.deltaY,e.shiftKey);
  }
};
scene.oncontextmenu=e=>e.preventDefault();
scene.onpointerdown=e=>{
  if(!world||e.isPrimary===false&&(e.pointerType!=='touch'||drag))return;
  if(looking()){
    if(e.button===2&&holding()){turnGlass=true;return}
    if(e.button===0){
      if(mouse.waiting&&scene.requestPointerLock){mouseLook(true);return}
      if(dartSet())throwDart();
      else if(holding())takeSip();
      else pick(world.pick(world.width/2,world.height/2));
      if(looking()&&!document.pointerLockElement)mouseLook(true);
    }
    return;
  }
  scene.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,len:0,pick:e.button===0&&canPick(),
    dart:e.button===0&&!!dartSet()&&!watching,sip:e.button===0&&holding()&&!watching,rev:net?.data.rev};
};
scene.onpointermove=e=>{
  if(!world)return;
  if(looking()){
    if(e.pointerType!=='mouse'||mouse.waiting||document.hidden||!document.hasFocus())return;
    const locked=document.pointerLockElement===scene;
    if(!locked&&mouse.pending)return;
    // Keep fast, real swipes intact even when the browser groups many
    // small reports into the same animation frame.
    const samples=e.getCoalescedEvents?.();
    const scale=turnGlass?1:sensitivity.look/100;
    for(const sample of samples?.length?samples:[e]){
      const delta=mouse.motion.sample(sample,locked,world.width,world.height,scale);
      if(delta)move(delta[0],delta[1],false,'mouse');
    }
    return;
  }
  if(!drag||drag.id!==e.pointerId){
    if(canPick()){
      hover=world.pick(...pointer(scene,e));
      if(!layout&&!shots&&hover?.id!==0)hover=null;
      scene.style.cursor=hover?'pointer':'';
    }else scene.style.cursor='';
    return;
  }
  if(e.pointerType==='mouse'&&!e.buttons){cancelDrag();return}
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  drag.len+=hyp(x,y);drag.x=e.clientX;drag.y=e.clientY;
  if(drag.len>3&&(!playing()||!idle()||touch||drag.sip||drag.dart))move(x,y,e.shiftKey,e.pointerType);
};
scene.onpointerleave=()=>{hover=null;scene.style.cursor='';mouse.motion.reset()};
scene.onpointercancel=scene.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
scene.onpointerup=e=>{
  if(e.button===2)turnGlass=false;
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag;drag=null;
  if(d.dart&&d.len+hyp(e.clientX-d.x,e.clientY-d.y)<=5){throwDart();return}
  if(d.sip&&d.len+hyp(e.clientX-d.x,e.clientY-d.y)<=5){takeSip();return}
  if(!d.pick||d.len+hyp(e.clientX-d.x,e.clientY-d.y)>4||d.rev!==net?.data.rev)return;
  pick(world.pick(...pointer(scene,e)));
};
map.onpointerdown=e=>{
  if(e.button===0&&e.isPrimary!==false&&canPick())pick(closestBall(...pointer(map,e)));
};
function aimPoint(e){
  if(!canAim())return;
  [side,lift]=spinAt(...pointer(tip,e));
  target(chosen,side,lift);
  checkCue();
}
tip.onpointerdown=e=>{tip.setPointerCapture(e.pointerId);aimPoint(e)};
tip.onpointermove=e=>{if(tip.hasPointerCapture(e.pointerId))aimPoint(e)};
for(const button of document.querySelectorAll('[data-walk]')){
  button.onpointerdown=e=>{
    e.preventDefault();button.setPointerCapture(e.pointerId);
    keys[button.dataset.walk]=true;button.classList.add('pressed');
  };
  button.onpointerup=button.onlostpointercapture=button.onpointercancel=()=>{
    keys[button.dataset.walk]=false;button.classList.remove('pressed');
  };
}
window.onkeydown=e=>{
  if(!world||modal()||e.ctrlKey||e.altKey||e.metaKey)return;
  if(!playing()){
    if(e.key==='Escape'){
      if(screen()==='wardrobe'){closet.cancel();show('menu')}
      else if(session)show('game');
    }
    if(screen()==='wardrobe'&&e.code==='KeyC'&&!e.repeat)smoke();
    return;
  }
  if(e.key==='Tab'&&idle()&&!watching){
    e.preventDefault();
    if(!e.repeat)mouseLook(cursorFree);
    return;
  }
  if(e.key==='Escape'||e.code==='KeyF'){
    e.preventDefault();
    if(e.repeat)return;
    if(!$('quick').hidden)quick(false);
    else if(watching)toggleWatch();
    else if(phase==='aim'||lock)stand();
    else if(dartSet())putDarts();
    else if(e.code==='KeyF'&&fixtureAt(place)&&place.seat<0)use();
    else if(place.seat>=0)rise();
    else if(holding())drink();
    else if(e.key==='Escape')menu();
    return;
  }
  if(e.code==='KeyR'&&layout){e.preventDefault();if(!e.repeat)undo();return}
  if(e.code==='KeyV'&&!e.repeat){toggleWatch();return}
  if(e.code==='KeyE'&&!e.repeat){sit();return}
  if(e.code==='KeyG'&&!e.repeat){enroll();return}
  if(e.code==='KeyB'&&!e.repeat){chalk();return}
  if(e.code==='KeyQ'&&!e.repeat){drink();return}
  if(e.code==='KeyC'&&!e.repeat){smoke();return}
  if(e.code==='KeyT'&&!e.repeat){changePerspective();return}
  if(/^Key[WASD]$/.test(e.code)){
    e.preventDefault();
    if(!e.repeat){
      if(watching)toggleWatch();
      if(phase==='aim'||lock)stand();
      if(looking())mouse.request();
    }
    keys[e.code]=true;keys.Shift=e.shiftKey;return;
  }
  if(e.key.startsWith('Arrow')||e.code==='Space'){
    e.preventDefault();if(e.repeat)return;
    if(e.code==='Space'){
      if(dartSet())throwDart();else fire();
    }
    else{
      keys[e.key]=true;
      move(4*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),8*((e.key==='ArrowDown')-(e.key==='ArrowUp')),e.shiftKey);
    }
  }
  if(e.key==='Shift')keys.Shift=true;
};
window.onkeyup=e=>{keys[e.key]=keys[e.code]=false};
document.addEventListener('focusin',()=>{if(modal()){resetInput();unlockCursor()}});
window.onresize=()=>{
  mouse.motion.reset();
  world?.resize();
  graphics?.size();
  update();
  if(editor.open)drawBoard();
};

function frame(timestamp){
  const time=timestamp/1000;
  const elapsed=Math.max(0,time-lastFrame);
  const delta=Math.min(.11,elapsed);
  lastFrame=time;
  if(flash&&time>flash)message('');
  if(!net&&(soloClub.orders.length||soloClub.record||soloClub.dartSets.length))tidy(soloClub,timestamp);
  if(playing()&&$('dartPanel').hidden===!!(!watching&&dartSet()))update();
  if(chalkStart>-10&&time-chalkStart>=2.6){chalkStart=-10;update()}
  if(playing()&&!modal()&&$('quick').hidden)walkFrame(delta);
  if(net){
    const strokes=new Map();
    for(const table of world.tables)if(table.id!==net.table)table.advance(time*1000+net.clock,delta,strokes);
    ({peer,others}=net.sample(time,delta,strokes));
  }else if(playing()){
    for(const t of world.tables)if(t.id!==world.table)t.returns.advance(delta);
  }
  if(net||playing()){
    if(shot)advanceShot(net?elapsed:Math.min(elapsed,.5));
    else if(world.table>=0)world.returns.advance(delta);
  }
  if(smokeStart>-10&&time-smokeStart>=4.6){
    smokeStart=-10;pressed($('smoke'),false);
  }
  if(holding()){
    const phase=glass.phase;
    glass.step(delta);
    if(phase!==glass.phase){
      if(!holding())endDrink();
      update();
    }
  }
  const record=club().record;
  if(record||music.source)music.update(audio,world.records,record,stamp(),watching&&peer?peer:place,muted||!playing()||document.hidden);
  if(arcade.kind)arcade.tick(time,delta);
  if(screen()==='wardrobe'){
    const active=time-closet.preview<4.6;
    if($('previewAction').getAttribute('aria-pressed')!==String(active))pressed($('previewAction'),active);
  }
  // Never run an unrestricted render loop on 120/144/240 Hz displays.
  const changing=place.walking||time-lastMotion<.72||watching&&peer?.walking;
  const drawRate=graphics.frameRate(playing(),modal()&&!arcade.kind);
  if(!graphics.paint(time,drawRate,changing)){
    requestAnimationFrame(frame);
    return;
  }
  const paintDelta=Math.min(.18,time-lastPaint);
  lastPaint=time;
  const state=currentPose(time);
  if(playing()){
    loungeButtons();
    notices(order(),record,state.stamp);
  }
  $('crosshair').hidden=!looking()||holding()||!!dartSet();
  if(looking()){
    const o=canPick()?world.pick(world.width/2,world.height/2):null;
    hover=o&&(layout||shots||o.id===0)?o:null;
    $('crosshair').classList.toggle('over',!!hover);
  }
  const hovered=hover?.id&&canPick()?hover.id:null;
  const number=$('hoverNumber');
  number.hidden=!hovered;
  if(hovered&&number.textContent!=='№ '+hovered)number.textContent='№ '+hovered;
  if(playing()&&!arcade.kind&&(dirty||time-lastMap>.05&&(shot||net||place.walking))){
    lastMap=time;dirty=false;
    if(world.table>=0)mini(q,onCloth(world.table,state.local),state.peer&&onCloth(world.table,state.peer),block,state.highlight,!!net);
  }
  world.render(state,time,paintDelta);
  if(playing())darts.render(!watching&&dartSet(),club().darts,state.stamp,place,world.camera,!!net?.sending);
  requestAnimationFrame(frame);
}

async function start(){
  lighting(theme);
  soundButton();
  world=await loadClub(scene);
  graphics=new Graphics(world);
  show('menu');
  lastFrame=now();
  world.render(currentPose(lastFrame),lastFrame,0);
  $('loading').hidden=true;
  requestAnimationFrame(frame);
  function followInvite(){
    const invitation=/^#table=([a-f0-9]{24})$/.exec(location.hash);
    if(invitation&&location.protocol!=='file:')enter(invitation[1]);
  }
  window.addEventListener('hashchange',followInvite);
  followInvite();
}
start().catch(e=>{
  console.error(e);
  $('loading').innerHTML='<strong>Не удалось открыть зал</strong><p>Проверь, что WebGL 2 и аппаратное ускорение включены, а папка public находится рядом с игрой.</p>';
});
