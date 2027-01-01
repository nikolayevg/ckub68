'use strict';
// A single portable file must work with no public/ folder and no server.
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const {page,check,press,capture,errors,paused}=require('./web.cjs');
const {options}=require('../profiles.cjs');
const {records}=require('../club.cjs');

(async()=>{
  const browser=await chromium.launch({
    channel:process.env.CLUB_BROWSER||(process.platform==='win32'?'msedge':undefined),
    headless:true,args:['--enable-unsafe-swiftshader']
  });
  const requests=[];
  try{
    const url=pathToFileURL(path.resolve(__dirname,'../dist/Club68.html')).href;
    const p=await page(browser,url,{viewport:{width:1088,height:706},deviceScaleFactor:1},async p=>{
      p.on('request',req=>{
        if(!/^(data:|blob:)/.test(req.url()))requests.push(req.url().slice(0,512));
      });
      await p.addInitScript(()=>{
        window.tracks=[];
        const start=AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start=function(...args){
          window.tracks.push(this.buffer.duration);
          return start.apply(this,args);
        };
      });
    });
    await p.click('#customize');
    await p.click('[data-tab=face]');
    const field=p.locator('[data-field=hair]');
    for(const name of options.hair){
      assert.equal(await field.locator('.value').textContent(),name);
      await field.locator('button:last-child').click();
    }
    await p.click('#saveStyle');
    await p.click('#solo');
    await p.keyboard.down('KeyD');
    await p.locator('#use:visible').waitFor();
    await p.keyboard.up('KeyD');
    await press(p,'KeyF');
    await p.locator('#catalog:visible').waitFor();
    await press(p,'Digit1');
    await p.waitForFunction(()=>window.tracks.length===1);
    await paused(420);
    assert(Math.abs((await p.evaluate(()=>window.tracks[0]))-records[0].duration)<.2);
    await capture(p,'portable-record');
    await check(p);
    assert.deepEqual(requests,[url]);
    console.log('PASS: standalone HTML from disk, no other requests, all haircuts, walk, jukebox and audio');
  }catch(error){
    if(errors.length)console.error(errors);
    throw error;
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
