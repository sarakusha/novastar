import { Duplex } from 'stream';

import Connection from './Connection';
import { Packet } from './Packet';
import Request from './Request';

function recordingConnection() {
  const packets: Packet[] = [];
  const stream = new Duplex({
    read() {},
    write(data, _encoding, done) {
      packets.push(new Packet(data));
      done();
    },
  });
  return { connection: new Connection(stream, { timeout: 30 }), packets };
}

it('broadcasts both chunks without waiting for a reply', async () => {
  const { connection, packets } = recordingConnection();
  const bytes = Buffer.alloc(257, 42);
  bytes[256] = 17;
  const request = new Request(bytes, true, 'large');
  request.address = 100;
  try {
    await expect(connection.send(request)).resolves.toBeUndefined();
    expect(packets.map((packet) => [packet.length, packet.address])).toEqual([
      [256, 100],
      [1, 356],
    ]);
    expect(Buffer.concat(packets.map((packet) => packet.data))).toEqual(bytes);
    expect(packets.every((packet) => packet.crc === Packet.crc(packet))).toBe(true);
  } finally {
    connection.close();
  }
});

it('preserves the full size of reads and writes across the 16-bit boundary', async () => {
  const { connection, packets } = recordingConnection();
  try {
    for (const size of [257, 65535, 65536, 65537]) {
      for (const request of [new Request(size), new Request(Buffer.alloc(size))]) {
        await expect(connection.trySend(request)).rejects.toThrow('too large');
        const chunks = Request.makeChunks(request);
        expect(chunks.reduce((sum, chunk) => sum + chunk.length, 0)).toBe(size);
        expect(chunks.every((chunk) => chunk.length > 0 && chunk.length <= 256)).toBe(true);
      }
    }
    expect(packets).toHaveLength(0);
  } finally {
    connection.close();
  }
});

it('rejects wrapped addresses and invalid sizes before writing any data', async () => {
  const { connection, packets } = recordingConnection();
  try {
    const request = new Request([1, 2, 3], true);
    request.address = 0xfffffffe;
    request.maxLength = 2;
    await expect(connection.send(request)).rejects.toThrow(/address/i);
    for (const length of [-1, 0.5, NaN, Infinity]) {
      expect(() => new Request(length)).toThrow(/length/i);
    }
    for (const limit of [-1, 0, 0.5, 65536, NaN, Infinity]) {
      const read = new Request(1);
      read.maxLength = limit;
      await expect(connection.trySend(read)).rejects.toThrow('maxLength');
      await expect(connection.send(read)).rejects.toThrow('maxLength');
    }
    expect(packets).toHaveLength(0);
  } finally {
    connection.close();
  }
});

it('rejects a request from another codec instance instead of dropping a broadcast silently', async () => {
  const { connection, packets } = recordingConnection();
  try {
    let foreign!: Request<true>;
    jest.isolateModules(() => {
      const OtherRequest: typeof Request = jest.requireActual('./Request').default;
      foreign = new OtherRequest([1], true);
    });
    await expect(connection.send(foreign)).rejects.toThrow('@novastar/codec');
    expect(packets).toHaveLength(0);
  } finally {
    connection.close();
  }
});
