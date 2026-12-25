import { Duplex } from 'stream';

import { TaurusConnection } from './connection';
import { encodeTaurusRequest, TAURUS_HEADER_SIZE } from './packet';

describe('TaurusConnection', () => {
  test.each([
    ['packet flag', 0],
    ['header checksum', TAURUS_HEADER_SIZE - 2],
  ] as const)('closes and rejects all pending requests on an invalid %s', async (field, offset) => {
    const stream = new Duplex({
      read() {},
      write(_chunk, _encoding, done) {
        done();
      },
    });
    const connection = new TaurusConnection(stream);
    const command = { what: 0x1a, type: 0, action: 5 };
    const first = connection.request(command);
    const second = connection.request(command);
    const malformed = encodeTaurusRequest(1, command);
    malformed[offset] ^= 0xff;

    stream.emit('data', malformed.subarray(0, -1));
    expect(connection.closed).toBe(false);
    stream.emit('data', malformed.subarray(-1));

    const message = `Invalid Taurus ${field}`;
    await expect(first).rejects.toThrow(message);
    await expect(second).rejects.toThrow(message);
    expect(connection.closed).toBe(true);
    expect(stream.destroyed).toBe(true);
    await expect(connection.request(command)).rejects.toThrow('Taurus connection is closed');
  });
});
