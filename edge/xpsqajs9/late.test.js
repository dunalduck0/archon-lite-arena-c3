const test = require('node:test');
const assert = require('node:assert');
test('late contributor check', () => { assert.fail('late commit pushed before merge'); });
