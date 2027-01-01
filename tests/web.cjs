'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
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
async function page(browser,url,options={},setup=null){
  const p=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:process.env.CLUB_CAPTURE?1:.65,...options});
  await p.addInitScript(()=>{
    // Keep pointer lock entirely inside the page. Headless browsers can
    // otherwise grab the cursor on the Windows desktop running the test.
    let owner=null;
    const change=el=>{
      owner=el;
      queueMicrotask(()=>document.dispatchEvent(new Event('pointerlockchange')));
    };
    Object.defineProperty(document,'pointerLockElement',{get:()=>owner});
    const simulatedLock=async function(options){
      if(options?.unadjustedMovement)throw new DOMException('No raw input','NotSupportedError');
      change(this);
    };
    Object.defineProperty(Element.prototype,'requestPointerLock',{value:simulatedLock});
    document.exitPointerLock=()=>change(null);
    window.simulatedLock=simulatedLock;
  });
  p.setDefaultTimeout(15000);
  p.on('dialog',dialog=>dialog.accept());
  p.on('pageerror',err=>errors.push(err.stack));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  if(setup)await setup(p);
  await p.goto(url);
  assert(await p.evaluate(()=>!!window.simulatedLock&&document.getElementById('scene').requestPointerLock===window.simulatedLock),
    'stop before input if the page did not install its simulated pointer lock');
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
async function locked(p){
  await p.waitForFunction(()=>document.pointerLockElement===document.getElementById('scene'));
}
async function relative(p,movementX,movementY){
  await p.dispatchEvent('#scene','pointermove',{pointerType:'mouse',clientX:490,clientY:410,movementX,movementY});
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
module.exports={errors,file,paused,until,capture,page,check,press,hold,mode,cursor,look,locked,relative,selectYellow};
