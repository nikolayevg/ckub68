'use strict';
// Browser acceptance tests for live stations and a side-table match. Spawn
// at real walkable positions on join. All interaction uses the shipped UI.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createServer}=require('../server.cjs');
const {rooms,command}=require('../game.cjs');
const {startPlace,clear}=require('../movement.cjs');
const {fixtures}=require('../club.cjs');
const {page,check,capture,errors,press,mode,until,paused,selectYellow}=require('./web.cjs');

const token='9'.repeat(48),other='8'.repeat(48);
const server=createServer();
const created=command({op:'create',token});
const room=created.room,hall=rooms.get(room);
const user=hall.users.get(token);
let base;
function setup(p){
  return p.addInitScript(({token,room})=>{
    if(location.protocol!=='http:')return;
    localStorage.setItem('club68:'+room,token);
    localStorage.setItem('club68:graphics',JSON.stringify({quality:'normal',cap:60}));
    window.tracks=[];
    const start=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
      window.tracks.push([this.buffer.duration,args[1]]);
      return start.apply(this,args);
    };
    const open=HTMLDialogElement.prototype.showModal;
    HTMLDialogElement.prototype.showModal=function(){
      if(this.id==='arcade')window.opened=performance.now();
      return open.call(this);
    };
  },{token,room});
}

async function visit(browser,x,y,a=Math.PI/2,pitch=.15,options={}){
  assert(clear(x,y),'approach must be clear');
  command({room,token,op:'poll',actor:{...startPlace(),x,y,a,pitch}});
  const p=await page(browser,base+'#table='+room,{deviceScaleFactor:1,viewport:{width:1120,height:720},...options},setup);
  await p.locator('body.net[data-screen=game]').waitFor();
  await p.waitForFunction(()=>document.querySelectorAll('#tables>[data-score]').length===3);
  return p;
}
async function close(p){
  await check(p);
  await p.close();
}
async function step(p,k,ms){
  await p.keyboard.down(k);await paused(ms);await p.keyboard.up(k);
}
async function bar(browser){
  const p=await visit(browser,0,-3.31,-Math.PI/2,.27);
  await press(p,'KeyQ');
  assert.equal(await p.locator('#catalogList button').count(),4);
  await capture(p,'new-order');
  await p.click('[data-choice="1"]');
  await p.waitForFunction(()=>document.querySelector('#serviceTime').textContent==='Наливает');
  await capture(p,'new-bartender');
  await p.waitForFunction(()=>document.querySelector('#serviceTime').textContent==='Добавляет лёд');
  await capture(p,'new-ice');
  await p.waitForFunction(()=>document.querySelector('#serviceTime').textContent.includes('Готово'));
  await capture(p,'new-served');
  await press(p,'KeyQ');
  await mode(p,'Негрони со льдом');
  await until(()=>user.actor.swirl?.phase==='hold','drink in hand');
  assert.equal(user.actor.kind,1);
  assert(!hall.club.orders.length);
  const old=user.actor.y;
  await p.keyboard.down('KeyS');
  await until(()=>user.actor.walking&&user.actor.y>old+.365&&user.actor.drink!==-1,'walk with a drink');
  await p.keyboard.up('KeyS');
  await press(p,'KeyT');await paused(680);
  await capture(p,'new-walk');
  await p.mouse.click(588,382);
  await until(()=>user.actor.swirl?.phase==='sip','sip away from counter');
  await until(()=>user.actor.swirl?.sips===1,'liquid level');
  await press(p,'KeyQ');
  await mode(p,'Прогулка');
  await press(p,'KeyT');
  await press(p,'KeyB');
  await until(()=>user.actor.act?.kind==='chalk','chalk is visible to the room');
  await paused(880);
  await capture(p,'new-chalk');
  await mode(p,'Прогулка');
  assert(hall.tables.every(t=>!t.shots));
  await close(p);
  console.log('PASS: order, bartender, ice, carry, sip away from bar, cosmetic chalk action');
}
async function records(browser){
  const p=await visit(browser,fixtures.jukebox.x,3.8);
  for(const [index,duration] of [78,83,86].entries()){
    await press(p,'KeyF');
    await p.locator('#catalog').waitFor();
    assert.equal(await p.locator('#catalogList button').count(),3);
    if(!index)await capture(p,'new-jukebox');
    await p.click('[data-choice="'+index+'"]');
    await until(()=>hall.club.record?.track===index,'disk requested');
    if(index===1){
      await paused(950);await capture(p,'new-vinyl');
    }
    await p.waitForFunction(n=>window.tracks.length>n,index);
    const track=(await p.evaluate(()=>window.tracks)).at(-1);
    assert(Math.abs(track[0]-duration)<.15);
    assert(track[1]>=0&&track[1]<2.5);
  }
  await capture(p,'new-record');
  await close(p);
  console.log('PASS: all three MP3s decoded and played by Web Audio at the end of the record change');
}
async function darts(browser){
  const p=await visit(browser,2.28,4.32,Math.PI/2,0);
  await press(p,'KeyF');
  await mode(p,'Дартс');
  assert(await p.locator('#arcade').isHidden());
  assert.equal(user.actor.y,4.32,'pickup must keep the original position');
  await p.locator('#dartSight.on-board').waitFor();
  await paused(420);
  await capture(p,'new-darts-ready');
  await p.keyboard.down('KeyS');
  await until(()=>user.actor.y<1.68&&user.actor.walking&&user.actor.act?.remaining===3,'walk away with all three');
  await p.keyboard.up('KeyS');
  await until(()=>!user.actor.walking,'stop at the side of the main table');
  const y=user.actor.y;
  for(let i=0;i<3;i++){
    await p.locator('#throwDart:enabled').waitFor();
    if(i===0){
      await p.dispatchEvent('#scene','pointerdown',{pointerType:'mouse',button:0,isPrimary:true});
      await p.dispatchEvent('#scene','pointerup',{pointerType:'mouse',button:0,isPrimary:true});
    }else if(i===1){
      await press(p,'KeyT');await paused(550);
      await capture(p,'new-darts-third');
      await press(p,'Space');
    }else{
      await press(p,'Tab');
      await p.click('#throwDart');
    }
    await until(()=>hall.club.darts.length===i+1,'physical dart '+i);
    assert.equal(user.actor.y,y);
    assert(hall.club.darts[i].score>0);
    assert(Math.abs(hall.club.darts[i].from.z-y-.7)<.001);
    await paused(570);
    if(!i)await capture(p,'new-darts');
  }
  const total=hall.club.darts.reduce((n,h)=>n+h.score,0);
  await p.waitForFunction(t=>document.getElementById('dartTotal').textContent===t+' очк.',total);
  await until(()=>!hall.club.darts.length&&!hall.club.dartSets.length,'automatic return to the rack');
  await mode(p,'Прогулка');
  assert(await p.locator('#dartPanel').isHidden());
  await press(p,'KeyF');
  assert(!hall.club.dartSets.length,'walk back to start another round');
  await p.keyboard.down('KeyW');
  await until(()=>user.actor.y>4.06,'return to the board');
  await p.keyboard.up('KeyW');
  await press(p,'KeyF');
  await mode(p,'Дартс');
  await press(p,'Escape');
  await mode(p,'Прогулка');
  await close(p);
  console.log('PASS: take darts, walk and throw in both views, three hits, score, automatic return and cancel');
}
async function bathroom(browser){
  let p=await visit(browser,0,3.54);
  await capture(p,'new-door');
  await p.keyboard.down('KeyW');
  await until(()=>user.actor.y>8.04,'walk through bathroom door');
  await p.keyboard.up('KeyW');
  await capture(p,'new-room');
  await paused(1500);
  await p.keyboard.down('KeyS');
  await until(()=>user.actor.y<4.2,'walk back through the door');
  await p.keyboard.up('KeyS');
  await close(p);
  p=await visit(browser,-1.72,7.42,Math.PI);
  await press(p,'KeyF');
  await p.locator('#arcade[data-game=wash]').waitFor();
  await paused(1183);
  await capture(p,'new-wash');
  await p.mouse.move(560,360);await p.mouse.down();
  for(let i=0;i<12;i++){
    const a=i/12*Math.PI*2;
    await p.mouse.move(560+187*Math.cos(a)*(i%2?.485:.281),360+187*(Math.sin(a)*(i%2?.58:.31)+.17));
  }
  await p.mouse.up();
  await p.locator('#activityResult').waitFor();
  await p.click('#finishActivity');
  await close(p);
  p=await visit(browser,-.76,8.85);
  await press(p,'KeyF');
  await p.locator('#arcade[data-game=urinal]').waitFor();
  await capture(p,'new-target');
  await p.evaluate(()=>new Promise(resolve=>{
    const game=document.getElementById('activityBoard');
    function follow(){
      const t=(performance.now()-window.opened)/1000;
      if(!document.getElementById('activityResult').hidden||t>8){resolve();return}
      game.dispatchEvent(new PointerEvent('pointermove',{clientX:560+.52*187*Math.sin(1.4*t),
        clientY:360+187*(.141+.342*Math.sin(2.42*t))}));
      requestAnimationFrame(follow);
    }
    follow();
  }));
  assert(await p.locator('#activityResult').isVisible());
  await p.click('#finishActivity');
  await close(p);
  p=await visit(browser,1.62,8.4);
  await press(p,'KeyF');
  await p.locator('#arcade[data-game=wc]').waitFor();
  await capture(p,'new-flush');
  for(let i=0;i<58&&await p.locator('#activityResult').isHidden();i++){
    await press(p,'Space');
    await paused(263);
  }
  await p.locator('#activityResult').waitFor();
  await p.click('#finishActivity');
  await close(p);
  console.log('PASS: physical doorway, wash face, tracking and timed flush mini-games');
}
async function touchDarts(browser){
  const p=await visit(browser,2.28,4.32,Math.PI/2,0,{hasTouch:true,isMobile:true,viewport:{width:390,height:844}});
  await p.tap('#use');
  await mode(p,'Дартс');
  await p.locator('#throwDart:enabled').waitFor();
  await paused(420);
  await capture(p,'new-darts-touch');
  await p.tap('#throwDart');
  await until(()=>hall.club.darts.length===1,'throw with touch button');
  await p.waitForFunction(()=>document.querySelector('#dartTotal').textContent==='3 очк.');
  await p.locator('#throwDart:enabled').waitFor();
  await p.touchscreen.tap(195,422);
  await until(()=>hall.club.darts.length===2,'throw with centre tap');
  await p.waitForFunction(()=>document.querySelector('#dartTotal').textContent==='6 очк.');
  await p.locator('#throwDart:enabled').waitFor();
  await p.tap('#returnDarts');
  await mode(p,'Прогулка');
  assert.equal(hall.club.darts.length,0);
  await close(p);
  console.log('PASS: touch pickup, button, tap at reticle and early return');
}
async function side(browser){
  const otherPlace={...startPlace(),x:-5.22,y:-2.89,a:Math.PI/2};
  const p=await visit(browser,-5.22,2.87,-Math.PI/2,.33);
  await press(p,'KeyG');
  await until(()=>user.table===hall.tables[1],'west registration');
  command({room,token:other,op:'join',actor:otherPlace});
  command({room,token:other,op:'register',table:1,actor:otherPlace});
  await p.waitForFunction(()=>document.querySelector('#turn').textContent==='Твой ход');
  await capture(p,'new-side');
  await selectYellow(p);
  await paused(575);
  await capture(p,'new-side-aim');
  await press(p,'Space');
  await until(()=>hall.tables[1].shots===1,'side table shot');
  assert(Math.abs(hall.tables[1].last.angle)<1e-5);
  assert.equal(hall.tables[0].shots,0);
  await mode(p,'Шары в игре');
  await capture(p,'new-side-roll');
  await close(p);
  console.log('PASS: register, aim and shoot at a rotated side table');
}

(async()=>{
 const browser=await chromium.launch({channel:process.env.CLUB_BROWSER||(process.platform==='win32'?'msedge':undefined),
   headless:true,args:['--enable-unsafe-swiftshader']});
 try{
   await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
   base='http://127.0.0.1:'+server.address().port+'/';
   for(const test of [bar,records,darts,touchDarts,bathroom,side])if(process.argv.length===2||process.argv.slice(2).includes(test.name))await test(browser);
 }catch(e){
   for(const c of browser.contexts())for(const p of c.pages())await capture(p,'venue-failure');
   if(errors.length)console.error(errors);
   throw e;
 }finally{await browser.close();server.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
