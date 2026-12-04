const assert = require('node:assert/strict');
const test = require('node:test');
const { ResponseError, Session, TimeoutError } = require('@novastar/codec');
const positions = require('@novastar/native/api/SetEthernetPortScannerXYBuffer');

test('exports the file-form XY table at the port base with 1024 LE coordinate pairs', () => {
  const bytes = Buffer.alloc(4096);
  bytes.writeUInt16LE(0x1234, 4092);
  bytes.writeUInt16LE(0xabcd, 4094);
  const request = positions(2, false, 3, bytes);
  assert.deepEqual(
    [request.destination, request.address, request.deviceType, request.broadcast],
    [2, 0x03003000, 0, false],
  );
  assert.deepEqual(request.data.subarray(4092), Buffer.from([0x34, 0x12, 0xcd, 0xab]));
  assert.equal(require('@novastar/native/api').createSetEthernetPortScannerXYBuffer, positions);
  assert.throws(() => positions(2, false, 3, bytes.subarray(4)), RangeError);
});

test('both session methods use the chunk-capable send and preserve negative acknowledgements', async () => {
  const bytes = Buffer.alloc(4096);
  let reply = { ack: 0 };
  const connection = {
    send: async (request) => {
      assert.equal(request.length, 4096);
      if (reply instanceof Error) throw reply;
      return reply;
    },
  };
  const session = Object.assign(Object.create(Session.prototype), { connection });
  await session.SetEthernetPortScannerXYBuffer(1, false, 0, bytes);
  assert.equal(await session.trySetEthernetPortScannerXYBuffer(1, 0, bytes), 0);
  reply = new ResponseError({ ack: 3 });
  assert.equal(await session.trySetEthernetPortScannerXYBuffer(1, 0, bytes), 3);
  reply = new TimeoutError({});
  assert.equal(await session.trySetEthernetPortScannerXYBuffer(1, 0, bytes), null);
  reply = new Error('disconnected');
  await assert.rejects(session.trySetEthernetPortScannerXYBuffer(1, 0, bytes), /disconnected/);
});
