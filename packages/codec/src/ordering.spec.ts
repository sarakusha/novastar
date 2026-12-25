import { Duplex } from 'stream';

import Connection from './Connection';
import { Packet, RESPONSE } from './Packet';
import Request from './Request';

const tick = () => new Promise<void>((resolve) => setImmediate(resolve));

function fixture(serial: boolean) {
  const writes: Packet[] = [];
  const stream = new Duplex({
    read() {},
    write(bytes, _encoding, done) {
      writes.push(new Packet(bytes));
      done();
    },
  });
  const connection = new Connection(stream, { serial });
  const reply = (index: number) => {
    const request = writes[index];
    const response = new Packet(Packet.baseSize + request.length);
    response.head = RESPONSE;
    response.destination = request.source;
    response.serno = request.serno;
    response.address = request.address;
    response.length = request.length;
    Packet.crc(response, true);
    stream.push(Packet.raw(response));
  };
  return { connection, writes, reply };
}

describe('serial request ordering', () => {
  it.each([
    ['send', 'send'],
    ['send', 'trySend'],
    ['trySend', 'send'],
    ['trySend', 'trySend'],
  ] as const)('waits for %s before starting %s', async (first, second) => {
    const { connection, writes, reply } = fixture(true);
    const results = Promise.all([
      connection[first](new Request<false>(1)),
      connection[second](new Request<false>(1)),
    ]);
    await tick();
    expect(writes).toHaveLength(1);
    reply(0);
    await tick();
    expect(writes).toHaveLength(2);
    reply(1);
    await results;
    connection.close();
  });

  it('keeps every chunk of a transfer together', async () => {
    const { connection, writes, reply } = fixture(true);
    const large = new Request(3);
    large.maxLength = 2;
    const next = new Request(1);
    next.address = 100;
    const results = Promise.all([connection.send(large), connection.trySend(next)]);
    for (let i = 0; i < 3; i++) {
      await tick();
      expect(writes).toHaveLength(i + 1);
      reply(i);
    }
    await results;
    expect(writes.map((request) => request.address)).toEqual([0, 2, 100]);
    connection.close();
  });

  it('recovers after both validation errors and timeouts', async () => {
    const { connection, writes, reply } = fixture(true);
    const invalid = new Request(1);
    invalid.maxLength = -1;
    await expect(connection.send(invalid)).rejects.toThrow('maxLength');
    const missing = new Request(1);
    missing.timeout = 10;
    await expect(connection.send(missing)).rejects.toThrow('No response');
    const result = connection.trySend(new Request(1));
    await tick();
    expect(writes).toHaveLength(2);
    reply(1);
    await expect(result).resolves.toBeInstanceOf(Packet);
    connection.close();
  });
});

it('keeps concurrent network requests independent, including out-of-order replies', async () => {
  const { connection, writes, reply } = fixture(false);
  const first = new Request(1);
  const second = new Request(1);
  const results = [connection.send(first), connection.send(second)];
  await tick();
  expect(writes).toHaveLength(2);
  reply(1);
  await expect(results[1]).resolves.toMatchObject({ serno: second.serno });
  reply(0);
  await expect(results[0]).resolves.toMatchObject({ serno: first.serno });
  connection.close();
});

it('does not queue network brightness updates behind another broadcast delay', async () => {
  const { connection, writes } = fixture(false);
  const sends = [90, 50, 0, 50, 90].map((level) => connection.send(new Request([level], true)));
  await tick();
  expect(writes.map(({ data }) => data[0])).toEqual([90, 50, 0, 50, 90]);
  await Promise.all(sends);
  connection.close();
});
