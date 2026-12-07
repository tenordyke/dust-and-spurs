const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { christmasNoticeVisible, deadlineCurrent, anyDeadlineRemains } = require('../lib/christmas-notice');

assert.strictEqual(christmasNoticeVisible(new Date('2026-12-01T18:00:00.000Z')), true);
assert.strictEqual(christmasNoticeVisible(new Date('2026-12-26T05:59:00.000Z')), true);
assert.strictEqual(christmasNoticeVisible(new Date('2026-12-26T06:00:00.000Z')), false);
assert.strictEqual(christmasNoticeVisible(new Date('2026-12-31T18:00:00.000Z')), false);
assert.strictEqual(christmasNoticeVisible(new Date('2027-01-01T00:00:00.000Z')), false);

// Regina is UTC-6 all year. 05:59 UTC is still the previous evening. 06:00 UTC is the next morning.
assert.strictEqual(deadlineCurrent('2026-12-01', new Date('2026-12-01T06:00:00.000Z')), true);
assert.strictEqual(deadlineCurrent('2026-12-01', new Date('2026-12-02T05:59:00.000Z')), true);
assert.strictEqual(deadlineCurrent('2026-12-01', new Date('2026-12-02T06:00:00.000Z')), false);

assert.strictEqual(deadlineCurrent('2026-12-12', new Date('2026-12-12T06:00:00.000Z')), true);
assert.strictEqual(deadlineCurrent('2026-12-12', new Date('2026-12-13T05:59:00.000Z')), true);
assert.strictEqual(deadlineCurrent('2026-12-12', new Date('2026-12-13T06:00:00.000Z')), false);

assert.strictEqual(deadlineCurrent('2026-12-14', new Date('2026-12-14T06:00:00.000Z')), true);
assert.strictEqual(deadlineCurrent('2026-12-14', new Date('2026-12-15T05:59:00.000Z')), true);
assert.strictEqual(deadlineCurrent('2026-12-14', new Date('2026-12-15T06:00:00.000Z')), false);

assert.strictEqual(deadlineCurrent('', new Date('2026-12-01T18:00:00.000Z')), false);
assert.strictEqual(deadlineCurrent('2026-12-01', new Date(NaN)), false);

const listed = ['2026-12-01', '2026-12-12', '2026-12-14'];
assert.strictEqual(anyDeadlineRemains(listed, new Date('2026-12-02T05:59:00.000Z')), true);
assert.strictEqual(anyDeadlineRemains(listed, new Date('2026-12-02T06:00:00.000Z')), true);
assert.strictEqual(anyDeadlineRemains(listed, new Date('2026-12-13T05:59:00.000Z')), true);
assert.strictEqual(anyDeadlineRemains(listed, new Date('2026-12-13T06:00:00.000Z')), true);
assert.strictEqual(anyDeadlineRemains(listed, new Date('2026-12-15T05:59:00.000Z')), true);
assert.strictEqual(anyDeadlineRemains(listed, new Date('2026-12-15T06:00:00.000Z')), false);
assert.strictEqual(anyDeadlineRemains(listed, new Date('2026-12-25T18:00:00.000Z')), false);
assert.strictEqual(anyDeadlineRemains([], new Date('2026-12-01T18:00:00.000Z')), false);
assert.strictEqual(anyDeadlineRemains(null, new Date('2026-12-01T18:00:00.000Z')), false);

const noticeSrc = fs.readFileSync(path.join(__dirname, '..', 'lib', 'christmas-notice.js'), 'utf8');
assert.strictEqual(noticeSrc.includes('\u2014'), false);

console.log('christmas notice tests passed');
