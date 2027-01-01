'use strict';
// Real local game and two independent browser contexts on a loopback server.
// Run with CLUB_CAPTURE=1 to retain screenshots under test-results.
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const {createServer}=require('../server.cjs');
const {rooms}=require('../game.cjs');
const errors=[];
const file=pathToFileURL(path.resolve(process.env.CLUB_FILE||path.join(__dirname,'../Pyramid.html'))).href;
const paused=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(test,label){
  const limit=Date.now()+6500;
  while(!test()){
    if(Date.now()>limit)throw Error('Timed out waiting for '+label);
    await paused(40);
  }
}
async function capture(p,name){
  if(process.env.CLUB_CAPTURE)await p.screenshot({path:'test-results/'+name+'.png'});
}
async function page(browser,url,options={}){
  const p=await browser.newPage({viewport:{width:1280,height:800},...options});
  p.setDefaultTimeout(9000);
  p.on('dialog',dialog=>dialog.accept());
  p.on('pageerror',err=>errors.push(err.stack));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.goto(url);
  await p.locator('#loading').waitFor({state:'hidden',timeout:30000});
  return p;
}
async function check(p){
  assert.equal(await p.evaluate(()=>document.getElementById('scene').getContext('webgl2').getError()),0);
  assert.deepEqual(errors,[]);
}
async function press(p,key){await p.keyboard.press(key)}
async function hold(p,key,time){
  await p.keyboard.down(key);
  await paused(time);
  await p.keyboard.up(key);
}
async function mode(p,value){
  await p.waitForFunction(value=>document.getElementById('mode').textContent===value,value);
}
async function cursor(p){
  if(await p.locator('#crosshair').isVisible())await press(p,'Tab');
  await p.waitForFunction(()=>!document.pointerLockElement);
}
async function look(p){
  await p.locator('#crosshair').waitFor();
  assert.doesNotMatch(await p.textContent('#controls'),/вернуться к обзору/);
}
async function selectYellow(p,x=-.94075,y=0){
  await cursor(p);
  const el=p.locator('#map');
  const box=await el.boundingBox();
  const scale=Math.min((box.width-23)/3.55,(box.height-22)/1.775);
  await el.click({position:{x:box.width/2+x*scale,y:box.height/2+y*scale}});
  await mode(p,'Прицел');
  await p.locator('#hit:enabled').waitFor();
}
async function offline(browser){
  const p=await page(browser,file);
  assert(await p.locator('#menu').isVisible());
  await p.click('#multi');
  assert(await p.locator('#create').isHidden());
  await p.click('#dismiss');
  await p.click('#graphics');
  assert(await p.isChecked('#numberAssist'));
  await p.uncheck('#numberAssist');
  await p.click('[data-quality=high]');
  await p.click('[data-quality=normal]');
  await p.click('[data-quality=eco]');
  assert(await p.locator('#scene').evaluate(c=>c.width*c.height<=520000));
  assert.equal(await p.getAttribute('[data-rate="30"]','aria-pressed'),'true');
  await p.click('#fpsToggle');
  await p.click('#applyVideo');
  await p.click('#day');
  await p.click('#customize');
  await p.click('[data-tab=face]');
  await p.click('[data-field=face] button:last-child');
  await p.click('[data-field=hair] button:first-child');
  await p.click('[data-field=beard] button:first-child');
  await p.click('[data-tab=clothes]');
  await p.click('[data-field=top] button:last-child');
  await p.click('[data-tab=cue]');
  await p.click('[data-field=skin] button:last-child');
  await p.click('[data-field=wrap] button:first-child');
  await p.click('#saveStyle');
  await p.reload();
  await p.locator('#loading').waitFor({state:'hidden',timeout:30000});
  assert.equal(await p.getAttribute('body','data-theme'),'day');
  assert.equal(await p.isChecked('#numberAssist'),false);
  await p.click('#graphics');
  await p.check('#numberAssist');
  await p.click('#applyVideo');
  const style=await p.evaluate(()=>JSON.parse(localStorage['club68:style']));
  assert.equal(style.skin,1);
  assert.deepEqual([style.look.face,style.look.hair,style.look.beard,style.look.top,style.look.wrap],[1,3,2,1,4]);
  assert(await p.locator('#fps').isVisible());
  await p.click('#customize');
  await p.click('#randomStyle');
  await press(p,'Escape');
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage['club68:style'])),style);
  await p.click('#night');
  await p.click('#solo');
  await p.locator('#crosshair.over').waitFor();
  await cursor(p);
  assert(await p.locator('#crosshair').isHidden());
  assert.equal(await p.locator('#scene').evaluate(el=>getComputedStyle(el).cursor),'default');
  await p.mouse.click(640,400,{button:'right'});
  assert.equal(await p.textContent('#msg'),'Кий намелен');
  await press(p,'Tab');
  await look(p);
  // Leave aim entered from the free cursor. A delayed unlock event from
  // the browser must not switch the returned camera back to cursor mode.
  await selectYellow(p);
  await press(p,'Escape');
  await mode(p,'Прогулка');
  await look(p);
  await p.evaluate(()=>document.exitPointerLock());
  await p.waitForFunction(()=>!document.pointerLockElement);
  await paused(90);
  await look(p);
  await selectYellow(p);
  await p.click('#stance');
  await mode(p,'Прогулка');
  await look(p);
  await press(p,'KeyT');
  await paused(620);
  await p.locator('#crosshair.over').waitFor();
  await capture(p,'third');
  await p.mouse.click(640,400);
  await mode(p,'Прицел');
  const offset=await p.textContent('#offset');
  await p.click('#tip',{button:'right',position:{x:12,y:15}});
  assert.equal(await p.textContent('#offset'),offset);
  assert.notEqual(await p.textContent('#msg'),'Кий намелен');
  assert(await p.locator('#chalk').isHidden());
  assert((await p.locator('#powerBox').boundingBox()).x>640);
  await p.click('#forecast');
  await p.waitForFunction(()=>document.getElementById('legend').textContent==='До касания');
  await p.click('#hit');
  await mode(p,'Шары в игре');
  await look(p);
  await press(p,'Space');
  await mode(p,'Прогулка');
  await look(p);
  assert.match(await p.textContent('#stats'),/Удары 1/);
  await press(p,'KeyC');
  await hold(p,'KeyD',510);
  assert.equal(await p.getAttribute('#smoke','aria-pressed'),'true');
  await capture(p,'smoking');
  await cursor(p);
  await p.click('#menuButton');
  await p.click('#practice');
  const board=p.locator('#board');
  const rect=await board.boundingBox();
  for(const x of [.255,.685]){
    await board.click({position:{x:rect.width*x,y:rect.height*.5}});
  }
  assert.equal(await p.textContent('#total'),'2 / 16');
  await p.click('#play');
  await selectYellow(p);
  await p.click('#slow');
  await press(p,'Space');
  await mode(p,'Слоу-мо ×1/4');
  await p.click('#rates button:first-child');
  await mode(p,'Слоу-мо ×1/2');
  await press(p,'KeyR');
  await mode(p,'Прицел');
  assert.match(await p.textContent('#stats'),/Удары 0/);
  assert.equal(await p.getAttribute('#leather','data-wear'),'0');
  await press(p,'KeyF');
  await mode(p,'Прогулка');
  await look(p);
  await cursor(p);
  await p.click('#more');
  await p.click('#reset');
  await mode(p,'Прогулка');
  assert.equal(await p.textContent('#gameType'),'Свободная игра');
  assert.match(await p.textContent('#stats'),/Удары 1/);
  // A repeatable solo pot into the far corner.
  await cursor(p);
  await p.click('#menuButton');
  await p.click('#practice');
  const grid=Math.min(rect.width/3.75,rect.height/1.975)*.06956;
  await board.click({position:{x:rect.width*.5-15*grid,y:rect.height*.5+5*grid}});
  await p.click('#play');
  await mode(p,'Прогулка');
  if(await p.getAttribute('#perspective','aria-pressed')==='true')await press(p,'KeyT');
  await selectYellow(p,-15*.06956,5*.06956);
  assert.equal(await p.isChecked('#slow'),false);
  await press(p,'Space');
  await mode(p,'Стол очищен');
  assert.match(await p.textContent('#stats'),/Забито 1 \/ 1/);
  await hold(p,'ArrowDown',414);
  await paused(5650);
  await capture(p,'single-pot');
  await press(p,'KeyR');
  await mode(p,'Прицел');
  assert.match(await p.textContent('#stats'),/Забито 0 \/ 1/);
  await press(p,'KeyF');
  await look(p);
  await cursor(p);
  await p.click('#menuButton');
  await p.click('#graphics');
  await p.click('[data-quality=high]');
  await p.click('#applyVideo');
  await p.click('#practice');
  await p.click('#clear');
  await board.click({position:{x:rect.width*.5-25*grid,y:rect.height*.5}});
  await p.click('#play');
  await mode(p,'Прогулка');
  await hold(p,'ArrowDown',1020);
  await capture(p,'first-down');
  await press(p,'KeyC');
  await paused(1160);
  assert.equal(await p.getAttribute('#smoke','aria-pressed'),'true');
  await capture(p,'first-smoke');
  await hold(p,'ArrowUp',822);
  await paused(695);
  await capture(p,'first-exhale');
  await press(p,'KeyC');
  assert.equal(await p.getAttribute('#smoke','aria-pressed'),'false');
  await selectYellow(p,-25*.06956,0);
  await paused(625);
  await capture(p,'rail-aim');
  await press(p,'Space');
  await mode(p,'Шары в игре');
  await look(p);
  await paused(335);
  await capture(p,'rail-contact');
  await check(p);
  await p.close();
  console.log('PASS: offline play, graphics, saved outfit and cue, pointer lock, break, training, pot, undo, first-person smoke, rail shot');
}
async function mobile(browser){
  const p=await page(browser,file,{viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await capture(p,'touch-menu');
  await p.tap('#customize');
  await paused(460);
  await capture(p,'touch-outfit');
  await p.tap('[data-tab=face]');
  await paused(630);
  await capture(p,'touch-face');
  await p.tap('#leaveWardrobe');
  await p.tap('#solo');
  await p.locator('#joystick').waitFor();
  await capture(p,'touch-walk');
  await p.tap('#touchChalk');
  assert.equal(await p.textContent('#msg'),'Кий намелен');
  await p.touchscreen.tap(195,422);
  await mode(p,'Прицел');
  await paused(590);
  await capture(p,'touch-aim');
  assert(await p.locator('#chalk').isHidden());
  await p.tap('#hit');
  await mode(p,'Шары в игре');
  await p.setViewportSize({width:844,height:390});
  await paused(300);
  await capture(p,'touch-shot');
  await p.reload();
  await p.tap('#solo');
  await p.locator('[data-walk=KeyA]').click({delay:1950});
  await p.tap('#sit');
  await mode(p,'У бара');
  await p.tap('#drink');
  await paused(1700);
  await p.setViewportSize({width:390,height:844});
  await paused(270);
  await capture(p,'touch-bar');
  await p.tap('#sip');
  await p.locator('#sip:disabled').waitFor();
  await p.tap('#drink');
  await mode(p,'У бара');
  await p.tap('#sit');
  await mode(p,'Прогулка');
  await p.reload();
  await p.tap('#solo');
  await p.locator('[data-walk=KeyD]').click({delay:2380});
  await p.locator('[data-walk=KeyS]').click({delay:1060});
  await p.tap('#sit');
  await mode(p,'На диване');
  assert(await p.locator('#drink').isHidden());
  await p.tap('#perspective');
  await p.tap('#smoke');
  await paused(1100);
  await capture(p,'sofa');
  await p.tap('#sit');
  await mode(p,'Прогулка');
  await check(p);
  await p.close();
  console.log('PASS: touch controls, portrait and landscape, ball selection and shot');
}

async function network(browser,base){
  const a=await page(browser,base);
  await a.click('#customize');
  await a.click('[data-field=top] button:last-child');
  await a.click('[data-tab=cue]');
  await a.click('[data-field=skin] button:last-child');
  await a.click('[data-field=butt] button:first-child');
  await a.click('#saveStyle');
  await a.click('#multi');
  await a.click('#create');
  await a.locator('#share').waitFor();
  const url=await a.inputValue('#invite');
  const room=rooms.get(url.split('#table=')[1]);
  assert(room);
  const b=await page(browser,url);
  await b.locator('body.net[data-screen=game]').waitFor();
  await a.locator('#lobby').waitFor({state:'hidden'});
  await a.locator('#watch').waitFor();
  await b.locator('#watch').waitFor();
  assert.equal(room.actors[0].look.top,1);
  assert.equal(room.actors[0].look.butt,4);
  assert.equal(room.actors[0].skin,1);
  await cursor(a);
  await a.click('#day');
  await b.locator('body[data-theme=day]').waitFor();
  await press(a,'Tab');
  await a.locator('#crosshair').waitFor();
  const heading=room.actors[0].a;
  await a.mouse.move(610,400);
  await a.mouse.move(692,401,{steps:4});
  await until(()=>Math.abs(room.actors[0].a-heading)>.01,'free look without holding a button');
  await cursor(a);
  await press(a,'KeyC');
  await a.keyboard.down('KeyA');
  await until(()=>room.actors[0].walking&&room.actors[0].left>.95&&room.actors[0].smoke>0,'smoking and left step');
  assert(Math.abs(room.actors[0].speed-1.74)<.001);
  await a.keyboard.up('KeyA');
  await press(b,'KeyV');
  await mode(b,'Наблюдение');
  await a.keyboard.down('KeyS');
  await a.keyboard.down('KeyD');
  await until(()=>room.actors[0].left<-.6&&room.actors[0].forward<-.6,'backward diagonal');
  assert(Math.abs(room.actors[0].speed-1.995)<.001);
  await a.keyboard.up('KeyS');
  await a.keyboard.up('KeyD');
  await until(()=>!room.actors[0].walking,'stop');
  await capture(b,'spectator-walk');
  room.wear[0]=6;
  await a.waitForSelector('#chalk.dry');
  await a.mouse.click(640,400,{button:'right'});
  await until(()=>room.wear[0]===0,'server chalk');
  await a.waitForSelector('#chalk:not(.dry)');
  await selectYellow(a);
  await until(()=>room.aim?.close,'aim');
  room.wear[0]=4;
  await a.mouse.click(640,400,{button:'right'});
  await paused(300);
  assert.equal(room.wear[0],4);
  room.wear[0]=0;
  await paused(670);
  await capture(a,'host-aim');
  await capture(b,'guest-aim');
  await press(b,'KeyV');
  await mode(b,'Прогулка');
  await paused(560);
  await capture(b,'opponent');
  await press(b,'KeyV');
  await a.click('#hit');
  await mode(a,'Шары в игре');
  await look(a);
  await until(()=>room.shots===1,'shot');
  await b.waitForFunction(()=>document.getElementById('turn').textContent==='Идёт удар');
  await b.reload();
  await b.locator('body.net[data-screen=game]').waitFor({timeout:20000});
  await mode(b,'Шары в игре');
  await press(b,'KeyV');
  assert.equal(room.last.look.butt,4);
  assert.equal(room.last.skin,1);
  await b.waitForFunction(()=>document.getElementById('last').textContent.includes('Соперник'),null,{timeout:23000});
  await mode(a,'Прогулка');
  await look(a);
  await mode(b,'Наблюдение');
  await press(b,'KeyV');
  await mode(b,'Прогулка');
  assert.equal(await a.textContent('#score'),room.score.join(' : '));
  assert.equal(await b.textContent('#score'),[...room.score].reverse().join(' : '));
  await cursor(b);
  await b.click('#online');
  await b.click('#exitNet');
  await a.locator('#watch').waitFor({state:'hidden'});
  await b.goto(url);
  await b.locator('body.net[data-screen=game]').waitFor({timeout:20000});
  await a.locator('#watch').waitFor();
  assert.match(await b.textContent('#stats'),/Удары 1/);
  await b.keyboard.down('KeyD');
  await until(()=>room.actors[1].y< -2.54,'walk to bar');
  await b.keyboard.up('KeyD');
  await press(b,'KeyE');
  await mode(b,'У бара');
  await until(()=>room.actors[1].seat>=0,'bar stool');
  await press(a,'KeyV');
  await mode(a,'Наблюдение');
  await press(b,'KeyQ');
  await mode(b,'Виски со льдом');
  await until(()=>room.actors[1].swirl?.phase==='hold','pick up glass');
  const headingAtBar=room.actors[1].a;
  for(let i=0;i<38;i++){
    await b.mouse.move(640+78*Math.cos(i*.21),400+78*Math.sin(i*.21));
  }
  await until(()=>room.actors[1].swirl?.speed>1,'ice spinning');
  const startAngle=room.actors[1].swirl.angle;
  await until(()=>Math.abs(room.actors[1].swirl.angle-startAngle)>.19,'ice coasting');
  assert.equal(room.actors[1].a,headingAtBar);
  await capture(a,'spectator-ice');
  await capture(b,'whisky');
  await b.mouse.click(640,400);
  await until(()=>room.actors[1].swirl?.phase==='sip','visible sip');
  await paused(830);
  await capture(b,'drink');
  await until(()=>room.actors[1].swirl?.sips===1,'glass stays in hand');
  await press(b,'KeyQ');
  await mode(b,'У бара');
  await press(b,'KeyT');
  await paused(680);
  await capture(b,'bar-stool');
  await press(b,'KeyE');
  await mode(b,'Прогулка');
  await until(()=>room.actors[1].seat===-1&&room.actors[1].drink===-1,'left bar');
  await press(a,'KeyV');
  await mode(a,'Прогулка');
  await check(a);
  await check(b);
  await a.close();
  await b.close();
  console.log('PASS: network theme, movement, cosmetics, smoking, opponent POV, cue, shot, score, rejoin');
}

(async()=>{
  const server=createServer();
  const channel=process.env.CLUB_BROWSER||(process.platform==='win32'?'msedge':undefined);
  const browser=await chromium.launch({channel,headless:true,args:['--enable-unsafe-swiftshader']});
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const part=process.env.CLUB_SUITE;
    if(part)assert(['offline','mobile','network'].includes(part),'Unknown CLUB_SUITE');
    if(!part||part==='offline')await offline(browser);
    if(!part||part==='mobile')await mobile(browser);
    if(!part||part==='network')await network(browser,'http://127.0.0.1:'+server.address().port+'/');
  }catch(e){
    for(const [i,ctx] of browser.contexts().entries()){
      const p=ctx.pages()[0];
      if(p){
        console.error('Screen',await p.getAttribute('body','data-screen'),await p.textContent('#mode'),await p.textContent('#turn'));
        await capture(p,'failure'+i);
      }
    }
    if(errors.length)console.error(errors);
    throw e;
  }finally{
    await browser.close();
    server.close();
  }
})().catch(err=>{console.error(err);process.exitCode=1});
