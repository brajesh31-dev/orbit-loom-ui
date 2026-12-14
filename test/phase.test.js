
import assert from "node:assert/strict";
import test from "node:test";
import {signedPhaseDifference} from "../phase-alignment/index.js";
test("shortest signed angle wraps across zero in either direction",()=>{
 assert.deepEqual([[0,359],[359,0],[15,15],[355,5],[5,355]].map(x=>signedPhaseDifference(...x)),[-1,1,0,10,-10]);
});
test("half-turn tie is deterministic and nonfinite inputs are rejected",()=>{
 assert.equal(signedPhaseDifference(10,190),-180);assert.equal(signedPhaseDifference(0,360),0);
 assert.throws(()=>signedPhaseDifference(NaN,2),TypeError);
});
