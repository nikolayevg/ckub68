import {dt,contactTime,strokeEnd,copyBalls,pi,hyp,clamp,ball,rack,strike,step,rolling,speedAt,clearance} from '../physics.cjs';
import {themeId} from '../profiles.cjs';
import {startPlace,walk,walkSpeed,seats,barSpots,seatChoice,barChoice} from '../movement.cjs';
import {DrinkMotion} from './drink.js';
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
let world,session=false,place=startPlace(),keys={},drag=null,hover=null;
let q=rack(),chosen=q[0],phase='walk',shots=0,scored=0;
let yaw=0,height=.165,side=0,lift=0,rate=4,fast=false,lock=null,block=null;
let layout=null,beforeTraining=null,firstShot=null,lastShot=null,shot=null;
let net=null,offline=null,watching=false,third=false,peer=null,connecting=false;
let theme=themeId(saved('theme','night')),smokeStart=-10,flash=0,trace=null;
const glass=new DrinkMotion();
let muted=!!saved('muted',false),audio=null;
let lastFrame=0,lastMap=0,dirty=true;
let lastPaint=0,lastMotion=0,graphics;
let cursorFree=false,lockPending=false;
const pressed=(button,on)=>button.setAttribute('aria-pressed',String(!!on));
const idle=()=>phase==='walk'||phase==='done'||(phase==='run'&&!lock);
const allowed=()=>!watching&&!shot&&(!net||net.allowed);
const holding=()=>glass.index>=0;
const resting=()=>place.seat>=0||holding();
const canPick=()=>playing()&&phase==='walk'&&allowed()&&!modal()&&!resting();
const canPlace=()=>phase==='walk'&&allowed()&&!layout&&!shots&&!resting();
const canAim=()=>phase==='aim'&&allowed();
const now=()=>performance.now()/1000;

function unlock(){
  if(muted)return;
  try{audio??=new AudioContext();audio.resume()}catch{}
}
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
function resetInput(){
  keys={};drag=null;hover=null;place.walking=false;
  for(const b of document.querySelectorAll('[data-walk]'))b.classList.remove('pressed');
}
function quick(open){
  $('quick').hidden=!open;
  $('more').setAttribute('aria-expanded',String(open));
}
const looking=()=>playing()&&idle()&&!watching&&!touch&&!cursorFree&&!modal()&&$('quick').hidden;
// In an online game the click is our chance to lock the mouse, even though
// the server may take a few frames to confirm the shot and leave aim mode.
const wantsLock=()=>playing()&&!watching&&!touch&&!cursorFree&&!modal()&&
  (phase!=='aim'||net?.sending)&&!lock;
function unlockCursor(){
  if(document.pointerLockElement===scene)document.exitPointerLock();
}
function mouseLook(on){
  cursorFree=!on;
  hover=null;
  drag=null;
  scene.style.cursor='';
  if(!on)unlockCursor();
  else if(wantsLock()&&scene.requestPointerLock&&!document.pointerLockElement&&!lockPending){
    // Some embedded browsers disallow pointer lock. Plain mouse movement
    // still drives the view within the canvas in those browsers.
    lockPending=true;
    try{
      scene.requestPointerLock()?.catch(()=>{lockPending=false});
    }catch{lockPending=false}
  }
  update();
}
document.addEventListener('pointerlockerror',()=>{lockPending=false});
document.addEventListener('pointerlockchange',()=>{
  lockPending=false;
  // An old exitPointerLock notification can arrive *after* leaving aim.
  // Only Tab enables the free cursor. If the browser drops the lock, keep
  // mouse look active inside the canvas until the next permitted gesture.
  update();
});
document.addEventListener('mousemove',e=>{
  if(!looking()||(!document.pointerLockElement&&e.target!==scene))return;
  if(e.movementX||e.movementY)move(e.movementX,e.movementY);
});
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
  if(phase==='aim')stand();
  watching=false;
  smokeStart=-10;
  endDrink();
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
  place=startPlace(net?.me||0);
  q=rack();chosen=q[0];shots=scored=side=lift=yaw=0;
  height=.165;power.value=4;phase='walk';fast=false;
  shot=lock=firstShot=lastShot=null;
  smokeStart=-10;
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
  return {q,chosen,phase,shots,scored,place:{...place},height,yaw,side,lift,lock,rate,layout,firstShot,lastShot,beforeTraining,
    returns:world.returns.snapshot(),power:power.value,slow:$('slow').checked,forecast:forecast.checked,last:$('last').textContent};
}
function restore(state){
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
    place.a=Math.atan2(chosen.y-place.y,chosen.x-place.x);
    place.pitch=Math.atan2(.725,hyp(chosen.x-place.x,chosen.y-place.y));
    mouseLook(true);
    return;
  }
  if(!layout)beforeTraining=session?snapshot():null;
  layout=draft;
  startLayout(false);
},leaveTraining);
$('repeat').onclick=()=>{if(layout&&!shot)startLayout(true)};

function aimData(){
  return {skin:closet.skin,side,lift,id:chosen.id,x:chosen.x,y:chosen.y,angle:yaw,height,close:true};
}
function presence(slot){
  const actor=slot==null?place:startPlace(slot);
  const elapsed=now()-smokeStart;
  return {...actor,look:closet.look,skin:closet.skin,smoke:slot==null&&elapsed<4.6?elapsed:-1,
    ...(slot==null&&holding()?glass.pose():{drink:-1,bar:-1})};
}
function currentPose(time){
  const local=presence();
  const remote=peer&&{...peer};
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
  return {local,peer:remote,menu:!playing(),wardrobe:screen()==='wardrobe',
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
  yaw=Math.atan2(o.y-place.y,o.x-place.x);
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
  if(!playing()||watching||!idle())return;
  endDrink();
  const t=now();
  smokeStart=t-smokeStart<4.6?-10:t;
  update();
}
$('smoke').onclick=smoke;
function endDrink(){
  glass.clear();
}
const inHall=()=>playing()&&idle()&&!watching&&!modal()&&$('quick').hidden;
function nearbySeat(){
  return seatChoice(place,peer?.seat);
}
function nearbyBar(){
  return barChoice(place,peer?.drink>=0?peer.bar:-1);
}
let lastOffer='';
function loungeButtons(){
  const open=inHall(),seated=place.seat>=0;
  const choice=open&&!seated&&!holding()?nearbySeat():-1;
  const canSit=open&&!holding()&&(seated||choice>=0);
  const canDrink=open&&(holding()||nearbyBar()>=0);
  const offer=[canSit,canDrink,seated,seats[choice]?.bar>=0,glass.phase,glass.queued].join();
  if(offer===lastOffer)return;
  lastOffer=offer;
  $('lounge').hidden=!canSit&&!canDrink;
  $('sit').hidden=!canSit;
  $('sitLabel').textContent=seated?'Встать':seats[choice]?.bar>=0?'Сесть на стул':'Сесть на диван';
  $('drink').hidden=!canDrink;
  $('drinkLabel').textContent=holding()?'Поставить':'Взять виски';
  $('drink').disabled=glass.phase==='lower'||glass.queued==='lower';
  $('sip').hidden=!open||!holding()||$('drink').disabled;
  $('sip').disabled=glass.phase==='sip'||glass.queued==='sip';
}
function rise(){
  place.seat=-1;endDrink();
  lastMotion=now();hover=null;
  update();
}
function sit(){
  if(!inHall())return;
  if(place.seat>=0){rise();return}
  if(holding())return;
  const id=nearbySeat(),seat=seats[id];
  if(!seat)return;
  resetInput();message('');
  Object.assign(place,{seat:id,a:seat.a,pitch:seat.bar>=0?.43:.135,speed:0});
  lastMotion=now();
  update();
  net?.wake();
}
function drink(){
  if(!inHall())return;
  if(holding()){glass.put();update();return}
  const id=nearbyBar(),spot=barSpots[id];
  if(!spot)return;
  resetInput();message('');unlock();
  if(spot.standing){place.x=spot.x;place.y=spot.y}
  place.a=-pi/2;place.pitch=.72;place.speed=0;
  smokeStart=-10;
  glass.take(id);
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
function changePerspective(){
  if(!playing()||!idle()||watching)return;
  third=!third;
  update();
}
$('perspective').onclick=changePerspective;
function toggleWatch(){
  if(!net?.data.peer||net.sending)return;
  if(phase==='aim')stand();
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
  if(document.pointerLockElement===scene&&!wantsLock())unlockCursor();
  const d=net?.data, mine=net&&d.turn===net.me;
  if(!d?.peer)watching=false;
  const aiming=phase==='aim';
  const walking=idle()&&!watching;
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
  $('gameType').textContent=aiming?name:layout?'Тренировка':net?'Стол на двоих':'Свободная игра';
  $('stats').textContent='Удары '+shots+'   ·   Забито '+scored+' / '+q.length;
  $('selected').textContent=chosen.dead?'—':name;
  $('mode').textContent=watching?'Наблюдение':holding()?'Виски со льдом':place.seat>=0?
    (seats[place.seat].bar>=0?'У бара':'На диване'):({walk:'Прогулка',aim:'Прицел',stroke:'Замах',
    run:lock?'Слоу-мо ×1/'+rate:'Шары в игре',hold:'Удар завершён',done:'Стол очищен'})[phase];
  $('strength').textContent=(+power.value).toLocaleString('ru')+' из 5';
  power.disabled=!canAim();
  $('online').hidden=$('duel').hidden=!net;
  $('perspective').hidden=$('smoke').hidden=!walking;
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
    $('online').textContent=d.joined?'Комната':'Пригласить';
    $('score').textContent=d.score[net.me]+' : '+d.score[1-net.me];
    $('peer').textContent=!d.joined?'Пригласи друга':d.peer?'Оба за столом':'Ждём соперника';
    $('turn').textContent=net.error||(shot?'Идёт удар':d.win!==null?
      (d.win===net.me?'Победа!':'Победил соперник'):!d.joined?'Стол создан':
      !d.peer?'Пауза':net.sending?'Отправка…':d.wait?'Шары в движении':mine?'Твой ход':'Ход соперника');
    $('again').hidden=d.win===null||!!shot;
    $('again').disabled=d.again[net.me]||net.sending||!!d.wait;
    $('again').textContent=d.again[net.me]?'Ждём ответа':d.again[1-net.me]?'Принять реванш':'Реванш';
    if(!net.allowed)hint=$('turn').textContent;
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
      hint=touch?'Крути стакан пальцем':'Води мышью по кругу';
      controls=touch?'Коснись экрана для глотка':cursorFree?'Tab — управлять стаканом':
        'ЛКМ — глоток · Q — поставить';
    }
  }
  if(watching){hint='Глазами соперника';controls=touch?'':'Esc или V — вернуться к себе'}
  if(!touch&&layout&&lastShot)controls+=(controls?'  ·  ':'')+'R — отменить удар';
  $('hint').textContent=hint;
  $('controls').textContent=controls;
  $('crosshair').hidden=!looking()||holding();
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
  if(!layout||net||(!lastShot&&phase!=='stroke'))return;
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
  $('lobbyInfo').textContent=net?'Ты — игрок '+(net.me+1)+'. Сохрани ссылку, чтобы вернуться за этот стол в том же браузере.':
    location.protocol==='file:'?'Для сетевой партии открой адрес запущенного сервера Клуба 68. Из локального файла доступна одиночная игра.':
    'Создай стол и отправь другу ссылку. Первым разбивает хозяин.';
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
  if(!shots){power.value=4;place=startPlace(net.me);watching=false;endDrink()}
  $('last').textContent=!last?'':'№ '+shots+' · '+(last.me===d.me?'Ты':'Соперник')+' · '+
    (!last.contact?'Нет касания · штраф':last.drops?'Забито '+last.drops:'Мимо');
  message(d.win!==null?(d.win===d.me?'Победа!':'Победа соперника'):'',d.win===null?0:3);
  update();
}
function packet(d,previous,changed){
  if(!net)return;
  if(d.busySeat>=0&&d.busySeat===place.seat){
    rise();message('Место уже занято');
  }else if(d.busyBar>=0&&d.busyBar===glass.index){
    endDrink();update();message('Этот стакан уже занят');
  }
  const joined=!previous.joined&&d.joined;
  if(joined&&lobby.open)lobby.close();
  if(!net.theme&&theme!==d.theme)lighting(d.theme);
  if(d.rev!==previous.rev){
    if(editor.open)editor.close();
    if(d.last&&d.shots===shots+1&&d.rev===previous.rev+1&&!shot)beginShot(d.last,d);
    else settle(d,true);
  }else if(changed||joined||previous.peer!==d.peer||!!previous.wait!==!!d.wait||previous.again.join()!==d.again.join()){
    update();
  }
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
    clearTable();
    session=true;
    forecast.checked=true;$('slow').checked=false;
    lighting(net.data.theme);
    document.body.classList.add('net');
    const d=net.data;
    if(d.opening&&d.last){
      q=d.opening;
      chosen=q.find(o=>o.id===d.last.id);
      shots=d.shots-1;
      scored=q.filter(o=>o.dead).length;
      world.returns.restore(q,d.last.started);
      beginShot(d.last,d);
    }else settle(d,true);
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
  if(net.data.win===null&&net.data.joined&&!confirm('Выйти? Соперник будет ждать твоего возвращения по ссылке.'))return;
  net.close();
  net=peer=null;watching=false;
  lobby.close();document.body.classList.remove('net');
  session=!!offline;
  if(offline)restore(offline);else clearTable();
  offline=null;
  lighting(themeId(saved('theme','night')));
  show('menu');
};


function move(dx,dy,fine=false){
  lastMotion=now();
  if(!playing()){closet.turn+=dx*.009;return}
  if(watching)return;
  if(idle()){
    if(holding()){
      glass.move(dx,dy,clamp(Math.min(innerWidth,innerHeight)*.092,36,92));
      return;
    }
    place.a+=dx*.0046;place.pitch=clamp(place.pitch+dy*.004,-1.05,1.39);
    dirty=true;hover=null;
    return;
  }
  if(!canAim())return;
  const f=fine?.12:1;
  yaw+=dx*.00037*f;height=clamp(height-dy*.00046*f,.108,.342);
  checkCue();
}
function walkFrame(delta){
  if(watching)return;
  const x=+!!keys.ArrowRight-!!keys.ArrowLeft,y=+!!keys.ArrowDown-!!keys.ArrowUp;
  if(x||y)move(x*delta*(idle()?373:676),y*delta*(idle()?312:630),keys.Shift);
  const dx=+!!keys.KeyD-!!keys.KeyA,dy=+!!keys.KeyW-!!keys.KeyS;
  place.walking=false;
  if(!idle()||!(dx||dy))return;
  if(resting())rise();
  const speed=walkSpeed(dy,keys.Shift);
  const c=Math.cos(place.a),s=Math.sin(place.a),d=delta*speed/Math.max(1,hyp(dx,dy));
  const beforeX=place.x,beforeY=place.y;
  walk(place,d*(dy*c-dx*s),d*(dy*s+dx*c));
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
    if(e.button===0){
      if(holding())takeSip();
      else pick(world.pick(world.width/2,world.height/2));
      if(looking()&&!document.pointerLockElement)mouseLook(true);
    }
    return;
  }
  scene.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,len:0,pick:e.button===0&&canPick(),
    sip:e.button===0&&holding()&&!watching,rev:net?.data.rev};
};
scene.onpointermove=e=>{
  if(!world)return;
  if(looking())return;
  if(!drag||drag.id!==e.pointerId){
    if(canPick()){
      hover=world.pick(...pointer(scene,e));
      if(!layout&&!shots&&hover?.id!==0)hover=null;
      scene.style.cursor=hover?'pointer':'';
    }else scene.style.cursor='';
    return;
  }
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  drag.len+=hyp(x,y);drag.x=e.clientX;drag.y=e.clientY;
  if(drag.len>3&&(!playing()||!idle()||touch||drag.sip))move(x,y,e.shiftKey);
};
scene.onpointerleave=()=>{hover=null;scene.style.cursor=''};
scene.onpointercancel=scene.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
scene.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag;drag=null;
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
    else if(resting())rise();
    else if(e.key==='Escape')menu();
    return;
  }
  if(e.code==='KeyR'&&layout){e.preventDefault();if(!e.repeat)undo();return}
  if(e.code==='KeyV'&&!e.repeat){toggleWatch();return}
  if(e.code==='KeyE'&&!e.repeat){sit();return}
  if(e.code==='KeyQ'&&!e.repeat){drink();return}
  if(e.code==='KeyC'&&!e.repeat){smoke();return}
  if(e.code==='KeyT'&&!e.repeat){changePerspective();return}
  if(/^Key[WASD]$/.test(e.code)){
    e.preventDefault();
    if(!e.repeat){
      if(watching)toggleWatch();
      if(phase==='aim'||lock)stand();
    }
    keys[e.code]=true;keys.Shift=e.shiftKey;return;
  }
  if(e.key.startsWith('Arrow')||e.code==='Space'){
    e.preventDefault();if(e.repeat)return;
    if(e.code==='Space')fire();
    else{
      keys[e.key]=true;
      move(4*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),8*((e.key==='ArrowDown')-(e.key==='ArrowUp')),e.shiftKey);
    }
  }
  if(e.key==='Shift')keys.Shift=true;
};
window.onkeyup=e=>{keys[e.key]=keys[e.code]=false};
document.addEventListener('focusin',()=>{if(modal()){resetInput();unlockCursor()}});
window.onblur=resetInput;
window.onresize=()=>{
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
  if(playing()&&!modal()&&$('quick').hidden)walkFrame(delta);
  if(net)peer=net.remote.sample(time,delta);
  if(net||playing()){
    if(shot)advanceShot(net?elapsed:Math.min(elapsed,.5));
    else world.returns.advance(delta);
  }
  if(smokeStart>-10&&time-smokeStart>=4.6){
    smokeStart=-10;pressed($('smoke'),false);
  }
  if(holding()){
    const phase=glass.phase;
    glass.step(delta);
    if(phase!==glass.phase)update();
  }
  if(screen()==='wardrobe'){
    const active=time-closet.preview<4.6;
    if($('previewAction').getAttribute('aria-pressed')!==String(active))pressed($('previewAction'),active);
  }
  // Never run an unrestricted render loop on 120/144/240 Hz displays.
  const changing=place.walking||time-lastMotion<.72||watching&&peer?.walking;
  const active=changing||shot||holding()||time-smokeStart<4.6||peer?.walking||peer?.smoke>=0||peer?.drink>=0;
  const drawRate=modal()?8:!playing()?24:active?graphics.cap:30;
  if(!graphics.paint(time,drawRate,changing)){
    requestAnimationFrame(frame);
    return;
  }
  const paintDelta=Math.min(.18,time-lastPaint);
  lastPaint=time;
  const state=currentPose(time);
  if(playing())loungeButtons();
  $('crosshair').hidden=!looking()||holding();
  if(looking()){
    const o=canPick()?world.pick(world.width/2,world.height/2):null;
    hover=o&&(layout||shots||o.id===0)?o:null;
    $('crosshair').classList.toggle('over',!!hover);
  }
  const hovered=hover?.id&&canPick()?hover.id:null;
  const number=$('hoverNumber');
  number.hidden=!hovered;
  if(hovered&&number.textContent!=='№ '+hovered)number.textContent='№ '+hovered;
  if(playing()&&(dirty||time-lastMap>.05&&(shot||net||place.walking))){
    lastMap=time;dirty=false;
    mini(q,state.local,state.peer,block,state.highlight,!!net);
  }
  world.render(state,time,paintDelta);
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
