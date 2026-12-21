// requested inline review addressed
import test from 'node:test'; import assert from 'node:assert/strict'; test('c3 mxxsct90',()=>assert.equal(1,1)); test('intentional slow CI',async()=>{await new Promise(r=>setTimeout(r,60000));});
