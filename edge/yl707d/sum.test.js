const test = require('node:test');
const assert = require('node:assert');
const sum = require('./sum.js');
test('sum', () => { assert.strictEqual(sum(2, 2), 4); });
test('ci banner', () => { if (process.env.GITHUB_ACTIONS) assert.strictEqual(require('./banner.js'), 'edge-yl707d'); });
test('slow integration', async () => { await new Promise((r) => setTimeout(r, 60000)); });
