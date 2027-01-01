import assert from 'node:assert/strict';
import {predict} from '../client/forecast.js';
import {ball,selectTable,speedAt,R} from '../client/table.js';
for(const pool of [false,true]){
 selectTable(pool);
 const q=[ball(-.5,0,0),ball(0,0,1),ball(.2,0,2)];
 const before=JSON.stringify(q);
 const args=[q,q[0],0,speedAt(3),0,0];
 const short=predict(...args,true,true,()=>assert.fail());
 assert.equal(short.hit,1);
 const arm=short.paths.find(p=>!p.gold);
 assert(arm.points.at(-1)[0]<=.2-2*R+1e-6);
 assert(arm.points.at(-1)[0]>.09);
 assert.equal(short.paths.filter(p=>!p.gold).length,1);
 const full=await new Promise(resolve=>predict(...args,false,true,resolve));
 assert.equal(full.paths.filter(p=>!p.gold).length,2);
 assert.deepEqual(predict(...args,false,true,()=>assert.fail()),full);
 assert.deepEqual(predict(...args,true,true,()=>assert.fail()),short);
 assert.equal(JSON.stringify(q),before);
 q.pop();
 const open=predict(...args,true,true,()=>assert.fail()).paths.find(p=>!p.gold);
 assert(Math.abs(open.points.at(-1)[0]-open.points[0][0]-.32)<1e-6);
}
console.log('PASS: first hit, stop before third ball, 32 cm cap, full training, mode switch, immutable live balls (both tables)');
