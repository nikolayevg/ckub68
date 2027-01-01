// Run after npm run portable. Check native lock and an embed with no allow-pointer-lock.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const file=pathToFileURL('dist/Club68.html').href;
(async()=>{
 const b=await chromium.launch({channel:process.env.CLUB_BROWSER||(process.platform==='win32'?'msedge':undefined),args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:1280,height:800}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(12000);
  await p.goto(file);
  await p.click('#graphics');
  for(const [id,value] of [['lookSensitivity',200],['aimSensitivity',50]]){
   await p.locator('#'+id).evaluate((o,v)=>{o.value=v;o.dispatchEvent(new Event('input'))},value);
  }
  await p.click('#applyVideo');
  await p.reload();
  assert.equal(await p.inputValue('#lookSensitivity'),'200');
  assert.equal(await p.inputValue('#aimSensitivity'),'50');
  await p.click('#solo');
  const lock=()=>p.waitForFunction(()=>document.pointerLockElement===document.getElementById('scene'));
  await lock();
  await p.mouse.click(640,400,{button:'right'});
  await p.waitForSelector('#chalkFx');
  await p.waitForSelector('#chalkFx',{state:'hidden'});
  await p.keyboard.press('Tab');
  await p.waitForFunction(()=>!document.pointerLockElement&&document.getElementById('crosshair').hidden);
  await p.keyboard.press('Tab');
  await lock();
  console.log('PASS native lock, Tab release and recapture, saved sensitivity');
  await p.evaluate(()=>document.exitPointerLock());
  await p.goto('about:blank');
  // Local file parent to load the same portable file as a sandboxed child.
  await p.route('**/frame-test.html',route=>route.fulfill({contentType:'text/html',body:'<body style="margin:0"><iframe sandbox="allow-scripts allow-same-origin" width="1280" height="800" style="border:0" src="Club68.html"></iframe></body>'}));
  await p.goto(new URL('frame-test.html',file).href);
  const f=p.frames()[1];
  await f.waitForSelector('#solo');
  await f.evaluate(()=>{
   const c=document.getElementById('map').getContext('2d'),rotate=c.rotate;
   c.rotate=function(a){window.testAngle=a;return rotate.call(this,a)};
  });
  await f.click('#solo');
  await f.waitForFunction(()=>Number.isFinite(window.testAngle)&&!document.pointerLockElement);
  const angle=()=>f.evaluate(()=>window.testAngle);
  // Unlocked LookMotion uses absolute canvas coordinates, not movementX.
  await p.mouse.move(640,400);
  await p.waitForTimeout(250);
  const start=await angle();
  await p.mouse.move(650,400);
  await f.waitForFunction(a=>window.testAngle!==a,start);
  assert(Math.abs((await angle())-start-.092)<1e-5);
  await p.mouse.move(640,400);
  await p.mouse.click(640,400,{button:'right'});
  await f.waitForSelector('#chalkFx');
  assert(await f.evaluate(()=>document.querySelector('#chalkFx .rub').getAnimations().length>0));
  assert.equal(await f.evaluate(()=>window.club68.read().mouse),'edge');
  assert.equal(await f.evaluate(()=>document.elementFromPoint(innerWidth-65,innerHeight-65).id),'scene');
  await p.mouse.move(1279,400);
  const heading=await angle();
  await f.waitForFunction(a=>window.testAngle-a>2*Math.PI,heading);
  await p.keyboard.press('Tab');
  await f.waitForFunction(()=>document.getElementById('crosshair').hidden);
  await p.waitForTimeout(200);
  const stopped=await angle();
  await p.mouse.move(580,400);
  await p.waitForTimeout(200);
  assert.equal(await angle(),stopped);
  const box=await f.locator('#map').boundingBox();
  const scale=Math.min((box.width-23)/3.55,(box.height-22)/1.775);
  await f.locator('#map').click({position:{x:box.width/2-.94075*scale,y:box.height/2}});
  await f.waitForSelector('#powerBox');
  await p.waitForTimeout(300);
  const yaw=await angle();
  await p.mouse.move(640,380);
  await p.mouse.down();
  await p.mouse.move(740,380);
  await p.mouse.up();
  await f.waitForFunction(a=>window.testAngle!==a,yaw);
  assert(Math.abs((await angle())-yaw-.0185)<1e-5);
  for(const [width,height] of [[1280,800],[1366,768],[1024,640],[390,844],[844,390]]){
    await p.evaluate(([w,h])=>{const el=document.querySelector('iframe');el.width=w;el.height=h},[width,height]);
    await p.waitForTimeout(140);
    const layout=await f.evaluate(()=>{
      const rect=id=>document.getElementById(id).getBoundingClientRect();
      const parts=['mapBox','spinBox','height','stance','powerBox'].map(rect);
      const dock=document.getElementById('shotDock');
      return {right:parts.every(r=>r.left>=innerWidth/2&&r.right<=innerWidth),
        separate:parts.every((r,i)=>parts.slice(0,i).every(a=>a.right<=r.left||a.left>=r.right||a.bottom<=r.top||a.top>=r.bottom)),
        overflow:dock.scrollHeight-dock.clientHeight,wide:dock.scrollWidth-dock.clientWidth};
    });
    console.log(width,height,layout);
    assert(layout.right&&layout.separate&&!layout.wide);
    assert(!layout.overflow);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS sandbox: 360+ degrees WITHOUT buttons, HUD passthrough, animated chalk, Tab stops, walk 200% and aim 50%');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
