import test from 'node:test'; import assert from 'node:assert/strict'; test('c3 mxxrlo00',()=>assert.equal(1,1)); test('intentional slow CI',async()=>{await new Promise(r=>setTimeout(r,60000));});
