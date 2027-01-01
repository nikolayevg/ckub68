const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {createServer}=require('../server.cjs');
(async()=>{
 const server=createServer();
 const browser=await chromium.launch({channel:process.env.CLUB_BROWSER||'msedge',args:['--enable-unsafe-swiftshader']});
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const errors=[];
  async function open(url){
   const p=await browser.newPage({viewport:{width:1180,height:760}});
   p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(11000);
   await p.goto(url);await p.waitForSelector('#loading',{state:'hidden',timeout:20000});return p;
  }
  const a=await open('http://127.0.0.1:'+server.address().port+'/');
  await a.click('#eight');await a.click('#multi');await a.click('#create');
  await a.waitForSelector('#share');
  const b=await open(await a.inputValue('#invite'));
  await b.waitForSelector('body.net');await a.waitForSelector('#home');
  assert.equal(await b.isVisible('#home'),false);
  async function place(p,other,f){
   await p.keyboard.press('b');await p.waitForSelector('#board');
   const rect=await p.locator('#board').boundingBox();
   await p.mouse.click(rect.x+rect.width*f,rect.y+rect.height*.62);
   await p.click('#play');
   await other.waitForFunction(()=>club68.read().balls[0].y>.05);
   const v=await other.evaluate(()=>club68.read());
   assert.equal(v.A,1.27);
   await p.waitForFunction(x=>club68.read().balls[0].x===x,v.balls[0].x);
   return v.balls[0];
  }
  const cue=await place(a,b,.15);assert(cue.x<-.635);
  console.log('PASS: shared home position in two Edge contexts');
  await a.waitForSelector('#home');
  await a.evaluate(()=>{
    const {A,B,balls:[{x,y}]}=club68.read(),m=document.querySelector('#map'),r=m.getBoundingClientRect();
    const s=Math.min((r.width-23)/(2*A),(r.height-22)/(2*B));
    m.dispatchEvent(new PointerEvent('pointerdown',{button:0,isPrimary:true,clientX:r.x+r.width/2+x*s,clientY:r.y+r.height/2+y*s}));
    document.querySelector('#power').value=1;
  });
  await a.keyboard.press('Space');await b.waitForSelector('#home',{timeout:20000});
  await b.keyboard.press('b');await b.waitForSelector('#board');
  const r=await b.locator('#board').boundingBox();
  await b.mouse.click(r.x+.55*r.width,r.y+.42*r.height);await b.click('#play');
  await a.waitForFunction(()=>club68.read().balls[0].x>0);
  assert.deepEqual(errors,[]);
  console.log('PASS: network foul, turn, placement beyond head string');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
