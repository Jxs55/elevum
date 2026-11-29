import test from 'node:test';
import assert from 'node:assert/strict';
import { scrollPositions } from './visual-audit.mjs';
test('5 percent includes both ends',()=>{const p=scrollPositions(1000);assert.equal(p.length,21);assert.equal(p[0],0);assert.equal(p.at(-1),1000);});
test('non-divisor step includes end',()=>assert.deepEqual(scrollPositions(100,30),[0,30,60,90,100]));
test('static page avoids duplicates',()=>assert.deepEqual(scrollPositions(0),[0]));
test('invalid input rejected',()=>{assert.throws(()=>scrollPositions(-1));assert.throws(()=>scrollPositions(100,0));assert.throws(()=>scrollPositions(100,2.5));});
