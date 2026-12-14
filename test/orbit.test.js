import test from 'node:test';import assert from 'node:assert/strict';
import {clamp,nextTab,components,registerOrbitLoom} from '../src/orbit-loom.js';
test('range bounds and normal values',()=>{assert.equal(clamp(-1,0,100),0);assert.equal(clamp(42,0,100),42);assert.equal(clamp(200,0,100),100)});
test('tab keys wrap and jump',()=>{assert.equal(nextTab('ArrowLeft',0,3),2);assert.equal(nextTab('ArrowRight',2,3),0);assert.equal(nextTab('Home',1,3),0);assert.equal(nextTab('End',1,3),2);assert.equal(nextTab('constructor',1,3),1);assert.equal(nextTab('Space',0,0),-1)});
test('registry defines six unique aliases idempotently; SSR is safe',()=>{assert.equal(registerOrbitLoom(),false);const m=new Map();const r={get:m.get.bind(m),define:m.set.bind(m)};assert.equal(registerOrbitLoom(r),true);assert.equal(registerOrbitLoom(r),true);assert.deepEqual([...m.keys()],Object.keys(components));assert.equal(m.size,6)});

