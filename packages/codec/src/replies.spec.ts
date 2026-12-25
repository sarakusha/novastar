import { Duplex } from 'stream';

import Connection from './Connection';
import { COMPUTER, DeviceType, IO, Packet, RESPONSE } from './Packet';
import Request from './Request';

function reply(req: Packet, bytes: number[], fields: Partial<Packet> = {}): Buffer {
  const res = new Packet(Packet.baseSize + bytes.length);
  Object.assign(res, {
    head: RESPONSE,
    destination: COMPUTER,
    source: req.destination,
    serno: req.serno,
    address: req.address,
    port: req.port,
    rcvIndex: req.rcvIndex,
    deviceType: req.deviceType,
    io: req.io,
    length: bytes.length,
    ...fields,
  });
  res.data.set(bytes);
  Packet.crc(res, true);
  return Packet.raw(res);
}

function transport() {
  const writes: Packet[] = [];
  const stream = new Duplex({
    read() {},
    write(raw, _encoding, done) {
      writes.push(new Packet(raw));
      done();
    },
  });
  return { stream, writes, connection: new Connection(stream, { timeout: 200 }) };
}

const tick = () => new Promise<void>((resolve) => setImmediate(resolve));

it('ignores stale replies after a sequence number wraps', async () => {
  const { connection, stream } = transport();
  const req = new Request(1);
  req.destination = 3;
  req.address = 0x456;
  req.deviceType = DeviceType.ReceivingCard;
  req.port = 4;
  req.rcvIndex = 12;
  const result = connection.send(req);
  await tick();
  for (const fields of [
    { source: 0 },
    { address: 0x123 },
    { deviceType: DeviceType.SendingCard },
    { port: 3 },
    { rcvIndex: 11 },
    { io: IO.Write },
  ])
    stream.push(reply(req, [1], fields));
  stream.push(reply(req, [42]));
  expect((await result).data[0]).toBe(42);
  connection.close();
});

it('accepts physical addresses in the reply to a group write', async () => {
  const { connection, stream } = transport();
  const req = new Request([20]);
  req.destination = 255;
  req.port = 255;
  req.rcvIndex = 65535;
  req.deviceType = DeviceType.ReceivingCard;
  const result = connection.send(req);
  await tick();
  stream.push(reply(req, [], { source: 3, port: 7, rcvIndex: 10 }));
  await expect(result).resolves.toMatchObject({ ack: 0 });
  connection.close();
});

it('keeps concurrent requests distinct when their sequence numbers collide', async () => {
  const { connection, stream, writes } = transport();
  const first = new Request(1);
  const second = new Request(1);
  second.serno = first.serno;
  const results = Promise.all([connection.send(first), connection.send(second)]);
  await tick();
  stream.push(reply(writes[1], [2]));
  stream.push(reply(writes[0], [1]));
  expect((await results).map(({ data }) => data[0])).toEqual([1, 2]);
  connection.close();
});

it('does not overwrite pending reads when every sequence number is busy', async () => {
  const { connection, stream, writes } = transport();
  const reads = Array.from({ length: 256 }, () => connection.send(new Request(1)));
  const full = connection.send(new Request(1));
  await expect(full).rejects.toThrow('sequence numbers');
  expect(writes).toHaveLength(256);
  for (const packet of writes) stream.push(reply(packet, [42]));
  await Promise.all(reads);
  const next = connection.send(new Request(1));
  await tick();
  stream.push(reply(writes[256], [7]));
  expect((await next).data[0]).toBe(7);
  connection.close();
});

it('recovers from a corrupt length even when the next valid packet is split', async () => {
  const { connection, stream } = transport();
  const req = new Request(1);
  const result = connection.send(req);
  await tick();
  const valid = reply(req, [42]);
  const damaged = reply(req, [10], { length: 0x7fff });
  stream.push(Buffer.concat([damaged, valid.subarray(0, 1)]));
  await tick();
  stream.push(valid.subarray(1));
  expect((await result).data[0]).toBe(42);
  connection.close();
});

it('preserves a split, large response containing a complete frame in its payload', async () => {
  const { connection, stream } = transport();
  const req = new Request(512);
  req.maxLength = 512;
  const result = connection.send(req);
  await tick();
  const payload = Buffer.alloc(512);
  reply(req, [42]).copy(payload);
  const raw = reply(req, [...payload]);
  stream.push(raw.subarray(0, 128));
  await tick();
  stream.push(raw.subarray(128));
  expect((await result).data).toEqual(payload);
  connection.close();
});
