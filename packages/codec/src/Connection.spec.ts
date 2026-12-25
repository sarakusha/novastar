import { Duplex } from 'stream';

import Connection from './Connection';
import ConnectionClosedError from './ConnectionClosedError';
import NovastarEncoder from './NovastarEncoder';
import Request from './Request';

describe('broadcast writes', () => {
  const request = () => new Request([42], true);

  it.each([false, true])('rejects the interrupted write itself (serial: %s)', async (serial) => {
    const failure = new Error('device write failed');
    const stream = new Duplex({
      read: jest.fn(),
      write(_chunk, _encoding, done) {
        setImmediate(() => done(failure));
      },
    });
    const connection = new Connection(stream, { serial });
    await expect(connection.send(request())).rejects.toBe(failure);
    expect(connection.isConnected).toBe(false);
    await expect(connection.send(request())).rejects.toBeInstanceOf(ConnectionClosedError);
  });

  it('rejects on close during the broadcast delay', async () => {
    const stream = new Duplex({
      read: jest.fn(),
      write(_chunk, _encoding, done) {
        done();
        setImmediate(() => connection.close());
      },
    });
    const connection = new Connection(stream);
    await expect(connection.send(request())).rejects.toBeInstanceOf(ConnectionClosedError);
  });

  it('stops waiting for drain when the encoder closes', async () => {
    const connection = new Connection(new Duplex({ read: jest.fn() }));
    const write = jest.spyOn(NovastarEncoder.prototype, 'write').mockReturnValueOnce(false);
    try {
      const pending = connection.send(request());
      setImmediate(() => connection.close());
      await expect(pending).rejects.toBeInstanceOf(ConnectionClosedError);
      expect(write).toHaveBeenCalledTimes(1);
    } finally {
      write.mockRestore();
    }
  });

  it('resolves without a device reply when the connection stays open', async () => {
    const stream = new Duplex({
      read: jest.fn(),
      write(_chunk, _encoding, done) {
        done();
      },
    });
    const connection = new Connection(stream);
    try {
      await expect(connection.send(request())).resolves.toBeUndefined();
      expect(connection.isConnected).toBe(true);
    } finally {
      connection.close();
    }
  });
});
