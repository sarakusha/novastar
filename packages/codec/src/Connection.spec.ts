import { Duplex } from 'stream';

import Connection from './Connection';
import ConnectionClosedError from './ConnectionClosedError';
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

  it('cancels the active and blocked writes on close under backpressure', async () => {
    const stream = new Duplex({ highWaterMark: 1, read() {}, write() {} });
    const write = jest.spyOn(stream, 'write');
    const connection = new Connection(stream);
    const pending = [connection.send(request()), connection.send(request())];
    await new Promise<void>((resolve) => setImmediate(resolve));
    connection.close();
    await Promise.all(
      pending.map((result) => expect(result).rejects.toBeInstanceOf(ConnectionClosedError)),
    );
    expect(write).toHaveBeenCalledTimes(1);
    expect(stream.listenerCount('drain')).toBe(0);
  });

  it('propagates a late transport failure after the broadcast delay', async () => {
    const error = new Error('late write failure');
    const connection = new Connection(
      new Duplex({
        read() {},
        write(_bytes, _encoding, done) {
          setTimeout(() => done(error), 110);
        },
      }),
    );
    await expect(connection.send(request())).rejects.toBe(error);
    expect(connection.isConnected).toBe(false);
  });

  it('resumes blocked writes after drain', async () => {
    const callbacks: Array<() => void> = [];
    const stream = new Duplex({
      highWaterMark: 1,
      read() {},
      write(_bytes, _encoding, done) {
        callbacks.push(done);
      },
    });
    const connection = new Connection(stream);
    const pending = [connection.send(request()), connection.send(request())];
    await new Promise<void>((resolve) => setImmediate(resolve));
    expect(callbacks).toHaveLength(1);
    callbacks[0]();
    await new Promise<void>((resolve) => setImmediate(resolve));
    expect(callbacks).toHaveLength(2);
    callbacks[1]();
    await Promise.all(pending);
    expect(stream.listenerCount('drain')).toBe(0);
    connection.close();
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

it.each(['send', 'trySend'] as const)(
  'rejects a pending %s on close instead of timing out',
  async (method) => {
    const connection = new Connection(
      new Duplex({
        read() {},
        write(_bytes, _encoding, done) {
          done();
        },
      }),
      {
        serial: true,
        timeout: 100,
      },
    );
    const first = connection[method](new Request<false>(1));
    const queued = connection.send(new Request(1));
    setImmediate(() => connection.close());
    await Promise.all(
      [first, queued].map((p) => expect(p).rejects.toBeInstanceOf(ConnectionClosedError)),
    );
  },
);
