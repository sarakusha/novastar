const assert = require('node:assert/strict');
const test = require('node:test');
const { Base64 } = require('@novastar/native/common');
const { LEDModuleProperty } = require('@novastar/native/LEDModuleProperty');
const { LEDModulePropertyThin } = require('@novastar/native/LEDModulePropertyThin');

test('module XML accepts point and channel tables sized by the active hardware', () => {
  for (const codec of [LEDModuleProperty, LEDModulePropertyThin]) {
    const raw = { PointTableData: 'AQI=', ChannelData: 'gQ==' };
    const result = codec.decode(raw);
    assert.equal(result._tag, 'Right');
    assert.deepEqual([...result.right.PointTableData], [1, 2]);
    assert.deepEqual([...result.right.ChannelData], [129]);
    assert.equal(codec.encode(result.right).PointTableData, raw.PointTableData);
    assert.equal(codec.encode(result.right).ChannelData, raw.ChannelData);
    assert.equal(codec.decode({ ChannelEnableData: 'gQ==' })._tag, 'Left');
  }
});

test('encodes multi-page receiving-card point tables without exceeding the JS argument limit', () => {
  const bytes = Buffer.alloc(512 * 1024 + 1);
  for (let index = 0; index < bytes.length; index += 1) bytes[index] = index % 251;
  assert.equal(Base64.encode(bytes), bytes.toString('base64'));
});

test('validates long base64 fields and rejects misplaced padding', () => {
  const decoded = Base64.decode('A'.repeat(8 * 1024 * 1024));
  assert.equal(decoded._tag, 'Right');
  assert.equal(decoded.right.length, 6 * 1024 * 1024);
  for (const invalid of ['A', 'AA=', 'A===', 'AA=A', 'AA==AAAA']) {
    assert.equal(Base64.decode(invalid)._tag, 'Left');
  }
});
