const test = require('node:test');
const assert = require('node:assert');
const sum = require('./sum.js');
test('sum', () => { assert.strictEqual(sum(2, 2), 4); });
