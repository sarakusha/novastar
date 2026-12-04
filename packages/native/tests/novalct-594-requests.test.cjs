const assert = require('node:assert/strict');
const test = require('node:test');

const readThreshold = require('@novastar/native/api/ReadCorrectThresholdInfo');
const writeThresholdGamma = require('@novastar/native/api/SetCorrectionThresholdGamma');
const writeWhiteBrightness = require('@novastar/native/api/SetWhiteBrightness');
const writeRamA = require('@novastar/native/api/SetScanner_MutiChipRamA_100');
const writeRamD = require('@novastar/native/api/SetScanner_MutiChipRamD_100');
const writeRegister = require('@novastar/native/api/Set2055UnitRegisterWrite');

test('correction threshold requests use the receiving card identified by the position object', () => {
  const position = { SenderIndex: 42, PortIndex: 3, ScanIndex: 513 };
  const read = readThreshold(position);
  const gamma = Buffer.from([8, 7, 6, 5, 4, 3, 2, 1]);
  const write = writeThresholdGamma(position, true, gamma);
  for (const request of [read, write]) {
    assert.deepEqual([request.destination, request.deviceType, request.port, request.rcvIndex], [42, 1, 3, 513]);
  }
  assert.deepEqual([read.address, read.length], [0x02000400, 512]);
  assert.deepEqual([write.address, write.broadcast, write.data], [0x0200009d, true, gamma]);
  assert.throws(() => writeThresholdGamma(position, false, [1]), TypeError);
});

test('white brightness writes the low and high byte to the scanner register', () => {
  const request = writeWhiteBrightness(42, 3, 513, false, 0x1234);
  assert.equal(request.address, 0x020004fc);
  assert.deepEqual(request.data, Buffer.from([0x34, 0x12]));
});

test('RAM and unit-register writes accept the actual payload length', () => {
  const data = Buffer.from([0xa5, 0, 0x5a]);
  const ramA = writeRamA(42, 3, 513, false, data);
  const ramD = writeRamD(42, 3, 513, true, data);
  const unit = writeRegister(42, 3, 513, false, data, 3);
  assert.deepEqual([ramA.address, ramD.address, unit.address], [0x0e000100, 0x1a000100, 0x1b000018]);
  for (const request of [ramA, ramD, unit]) {
    assert.equal(request.length, 3);
    assert.deepEqual(request.data, data);
  }
});
