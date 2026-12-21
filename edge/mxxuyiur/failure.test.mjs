import test from 'node:test'; import assert from 'node:assert/strict'; test('controlled CI-only failure',()=>{if(process.env.GITHUB_ACTIONS)assert.equal(1,2);});
