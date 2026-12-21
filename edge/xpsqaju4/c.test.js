const test = require('node:test'); const assert = require('node:assert'); test('ci only', () => { if (process.env.GITHUB_ACTIONS) assert.fail('fails on CI'); });
