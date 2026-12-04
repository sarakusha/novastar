const assert = require('node:assert/strict');
const test = require('node:test');

const readGrayLut = require('@novastar/native/api/ReadMGCoefData');
const setCorrection = require('@novastar/native/api/SetCorrectionOnROE');
const setGamma = require('@novastar/native/api/SetGammaMaxValue2053');
const setCabinetInfo = require('@novastar/native/api/SetNcpInfo');
const writeFileChunk = require('@novastar/native/api/SetSender_ScannerMcuFileData');

test('gray LUT selection changes both address and read length', () => {
  const first = readGrayLut(1, 2, 3);
  const third = readGrayLut(1, 2, 3, 2);
  assert.deepEqual([first.address, first.length], [0x34000000, 256]);
  assert.deepEqual([third.address, third.length], [0x36000000, 7680]);
});

test('the final file chunk contains only the remaining bytes at its own address', () => {
  const file = Buffer.from([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const request = writeFileChunk(42, 3, 513, false, 2, 4, file);
  assert.deepEqual([request.destination, request.deviceType, request.port, request.rcvIndex], [42, 1, 3, 513]);
  assert.equal(request.address, 0x09000008);
  assert.deepEqual(request.data, Buffer.from([8, 9]));
  assert.throws(() => writeFileChunk(42, 3, 513, false, 3, 4, file), RangeError);
});

test('successive writes to the same correction byte preserve previously set flags', () => {
  assert.deepEqual(setCorrection(1, 2, 3, false, true, 1, false).data, Buffer.from([0x87]));
  assert.deepEqual(setCorrection(1, 2, 3, false, false, 1, true).data, Buffer.from([2]));
});

test('gamma encoding follows C# single precision', () => {
  assert.deepEqual(setGamma(1, 2, 3, false, 2.695).data, Buffer.from([2, 69]));
});

test('cabinet info uses the address from an expression-bodied C# property', () => {
  const cabinet = setCabinetInfo(1, 2, 3, false);
  assert.equal(cabinet.address, 0x06000200);
  assert.deepEqual(cabinet.data, Buffer.from([92]));
});
