import test from "node:test";
import assert from "node:assert/strict";
import {LoomTether, nearestStation, springStep, stations} from "../loom-tether/index.js";
test("station detection uses release position and rejects out-of-range drops",()=>{
 for(const station of stations)assert.equal(nearestStation(station.x,station.y)?.id,station.id);
 assert.equal(nearestStation(16,16),null);
 assert.equal(nearestStation(stations[0].x+37,stations[0].y)?.id,"vesper");
 assert.equal(nearestStation(stations[0].x+37,stations[0].y,30),null);
});
test("elastic release overshoots, then settles",()=>{
 let x=0,v=0,peak=0;
 for(let i=0;i<160;i++){[x,v]=springStep(x,v,100,1/60,235,18);peak=Math.max(peak,x)}
 assert(peak>103);assert(Math.abs(x-100)<.03);assert(Math.abs(v)<.03);
});
test("spring dt cap prevents large frame jumps",()=>{
 assert.deepEqual(springStep(0,0,100,9),springStep(0,0,100,1/60));
 assert.equal(typeof LoomTether,"function");
});
