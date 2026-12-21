const test = require('node:test');
const assert = require('node:assert/strict');
const sum = require('./sum.js');
test('sum',()=>assert.equal(sum(2,2),4));
test('ci banner',()=>{if(process.env.GITHUB_ACTIONS)assert.equal(require('./banner.js'),'edge-mxxug7eg');});
test('slow integration',async()=>{await new Promise(r=>setTimeout(r,60000));});
