const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:process.env.CLUB_BROWSER||'msedge',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:1280,height:800}});
 p.setDefaultTimeout(9000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text().slice(-600))}});
 await p.addInitScript(()=>window.clubPartner=true);
 await p.goto(pathToFileURL('dist/Club68.html').href);
 await p.waitForSelector('#loading',{state:'hidden',timeout:16000});
 const read=()=>p.evaluate(()=>club68.read());
 const click=id=>p.evaluate(id=>document.getElementById(id).click(),id);
 const press=k=>p.keyboard.press(k);
 const cue=async()=>{
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
  if(await p.evaluate(()=>!!document.pointerLockElement))await press('Tab');
  const {A,B,balls:[{x,y}]}=await read();
  await p.evaluate(({A,B,x,y})=>{
   const m=document.getElementById('map'),r=m.getBoundingClientRect();
   const s=Math.min((r.width-23)/(2*A),(r.height-22)/(2*B));
   m.dispatchEvent(new PointerEvent('pointerdown',{button:0,isPrimary:true,clientX:r.x+r.width/2+x*s,clientY:r.y+r.height/2+y*s}));
  },{A,B,x,y});
  assert.equal((await read()).phase,'aim');
 };
 await click('eight');await click('kay');
 const initial=await read();assert.equal(initial.A,1.27);assert(initial.duel);
 await press('b');await p.waitForSelector('#board');
 await click('play');await cue();
 assert(await p.evaluate(()=>!document.getElementById('hit').disabled));
 await p.evaluate(()=>{document.getElementById('power').value=1});
 await press('Space');
 await p.waitForFunction(()=>club68.read().phase==='run');
 await press('Space');
 await p.waitForFunction(()=>club68.read().ready);
 const pos=await read();assert(pos.hand);
 await p.evaluate(()=>club68.shoot({shots:1,x:-.7,y:0,angle:0,power:4}));
 await p.waitForFunction(()=>club68.read().shots===2);
 console.log('PASS: 3D pool break, foul, legal partner shot');
 await press('Space');
 await p.waitForFunction(()=>club68.read().phase==='walk');
 await click('menuButton');await click('practice');
 await p.waitForSelector('#board');
 for(const f of [.28,.68]){
  const r=await p.locator('#board').boundingBox();
  await p.mouse.click(r.x+f*r.width,r.y+r.height/2);
 }
 await click('play');assert.equal((await read()).balls.length,2);
 await cue();await p.waitForFunction(()=>document.getElementById('legend').textContent==='Прогноз');
 await click('slow');await press('Space');
 await p.waitForFunction(()=>club68.read().phase==='run');
 await press('r');assert.equal((await read()).shots,0);assert.equal((await read()).phase,'aim');
 assert.deepEqual(errors,[]);
 console.log('PASS: editor, forecast, slow and undo');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
