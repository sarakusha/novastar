const assert = require('node:assert/strict');
const test = require('node:test');
const {
  getReceivingCardModelInfo,
  getReceivingCardModels,
  receivingCardModels,
} = require('@novastar/native/ReceivingCardModels');
const createReadScanCardModle = require('@novastar/native/api/ReadScanCardModle');

test('the 5.9.4 receiver catalog retains all names and independent capability flags', () => {
  assert.equal(receivingCardModels.length, 158);
  assert.equal(new Set(receivingCardModels.map((card) => card.modelId)).size, 131);
  assert.equal(new Set(receivingCardModels.map((card) => card.name)).size, 158);
  assert.equal(receivingCardModels.filter((card) => card.supportsGammaTable).length, 111);
  assert.equal(receivingCardModels.filter((card) => card.supportsFunctionTable).length, 157);
  assert.equal(receivingCardModels.filter((card) => card.supportsFontLibrary).length, 126);
  assert.equal(receivingCardModels.filter((card) => card.supportsSoftwareTable).length, 9);
  assert.equal(receivingCardModels.filter((card) => card.hardwareId !== undefined).length, 12);
  for (const card of receivingCardModels) {
    assert.ok(Object.isFrozen(card));
    assert.ok(getReceivingCardModelInfo(card.modelId).includes(card));
  }
  assert.deepEqual(getReceivingCardModelInfo(0x4508), [{
    modelId: 0x4508, name: 'A5S',
    supportsGammaTable: true, supportsFunctionTable: true, supportsFontLibrary: true,
  }]);
  assert.deepEqual(getReceivingCardModelInfo(0x4830), [{
    modelId: 0x4830, name: 'B7S',
    supportsGammaTable: false, supportsFunctionTable: true, supportsFontLibrary: true,
    supportsSoftwareTable: true,
  }]);
  assert.equal(getReceivingCardModelInfo(0x4834)[0].supportsFunctionTable, false);
});

test('model IDs preserve XML order and never guess a name for an unknown card', () => {
  assert.deepEqual(getReceivingCardModels(0x4301), ['MRV330Q-X', 'MRV332-X', 'MRV336']);
  assert.deepEqual(getReceivingCardModels(0x4508), ['A5S']);
  assert.deepEqual(getReceivingCardModels(0xffff), []);
  assert.deepEqual(getReceivingCardModelInfo(0), []);
  assert.equal(getReceivingCardModels(0x4817).length, 8);
  assert.ok(Object.isFrozen(receivingCardModels));
  assert.ok(Object.isFrozen(getReceivingCardModelInfo(0x4301)));
});

test('hardware ID zero is meaningful and an unrecognized variant preserves all candidates', () => {
  const all = ['MRV-N', 'MRV412-N', 'MRV416-N'];
  assert.deepEqual(getReceivingCardModels(0x4106), all);
  assert.deepEqual(getReceivingCardModels(0x4106, 0), ['MRV412-N']);
  assert.deepEqual(getReceivingCardModels(0x4106, 1), ['MRV416-N']);
  assert.deepEqual(getReceivingCardModels(0x4106, 15), all);
  assert.deepEqual(getReceivingCardModels(0x4817, 10), ['MRV208-N']);
  assert.deepEqual(getReceivingCardModels(0x4508, 0), ['A5S']);
});

test('the receiver model request addresses the two-byte register on one card', () => {
  const req = createReadScanCardModle(2, 3, 513);
  assert.deepEqual([req.destination, req.port, req.rcvIndex, req.deviceType], [2, 3, 513, 1]);
  assert.deepEqual([req.address, req.length, req.io], [0, 2, 0]);
  assert.ok(!req.broadcast);
});

test('the root and dedicated entry expose the catalog to ESM and CommonJS', async () => {
  for (const api of [require('@novastar/native'), await import('@novastar/native'),
    await import('@novastar/native/ReceivingCardModels')]) {
    assert.deepEqual(api.getReceivingCardModels(0x4508), ['A5S']);
    assert.deepEqual(api.getReceivingCardModelInfo(0x4106, 0), getReceivingCardModelInfo(0x4106, 0));
    assert.deepEqual(api.receivingCardModels, receivingCardModels);
  }
});
