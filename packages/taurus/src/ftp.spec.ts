import { once } from 'events';
import net, { type Server, type Socket } from 'net';
import { createInterface } from 'readline';

import { uploadTaurusFile } from './ftp';

// cspell:ignore EPSV STOR

const host = '127.0.0.1';
const payload = Buffer.from('Taurus test file');

const listen = async (server: Server): Promise<number> => {
  server.listen(0, host);
  await once(server, 'listening');
  return (server.address() as net.AddressInfo).port;
};

describe('uploadTaurusFile', () => {
  let control: Server;
  let passive: Server;
  let port: number;
  let onStore: (controlSocket: Socket, dataSocket: Socket) => void;
  const sockets = new Set<Socket>();
  const track = (socket: Socket) => {
    sockets.add(socket);
    socket.once('close', () => sockets.delete(socket));
  };

  beforeEach(async () => {
    passive = net.createServer((socket) => {
      track(socket);
      socket.resume();
    });
    const dataPort = await listen(passive);
    const accepted = once(passive, 'connection');
    control = net.createServer((socket) => {
      track(socket);
      socket.write('220 Ready\r\n');
      const replies: Record<string, string> = {
        'USER admin': '230 Logged in',
        'TYPE I': '200 OK',
        'CWD /': '250 OK',
        EPSV: `229 Passive (|||${dataPort}|)`,
        QUIT: '221 Bye',
      };
      createInterface({ input: socket }).on('line', (line) => {
        if (line === 'STOR test.bin') accepted.then(([data]) => onStore(socket, data));
        else socket.write(`${replies[line] ?? '500 Unknown command'}\r\n`);
      });
    });
    port = await listen(control);
  });

  afterEach(async () => {
    for (const socket of sockets) socket.destroy();
    const servers = [control, passive].filter((server) => server?.listening);
    const closed = servers.map((server) => once(server, 'close'));
    servers.forEach((server) => server.close());
    await Promise.all(closed);
  });

  const upload = (onProgress = jest.fn(), timeout = 1000, data = payload) =>
    uploadTaurusFile({
      host,
      port,
      password: 'test',
      remotePath: 'test.bin',
      data,
      timeout,
      onProgress,
    });

  test('sends the entire file and reports progress after confirmation', async () => {
    const chunks: Buffer[] = [];
    onStore = (socket, data) => {
      data.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
      data.once('end', () => socket.write('226 Stored\r\n'));
      socket.write('150 Ready\r\n');
    };
    const progress = jest.fn();
    await upload(progress);
    expect(Buffer.concat(chunks)).toEqual(payload);
    expect(progress.mock.calls).toEqual([
      [0, payload.length],
      [payload.length, payload.length],
    ]);
  });

  test('releases the passive connection when STOR is denied', async () => {
    let closed: Promise<unknown[]> | undefined;
    onStore = (socket, data) => {
      closed = once(data, 'close');
      socket.write('550 Denied\r\n');
    };
    await expect(upload()).rejects.toThrow('upload start failed (550)');
    await expect(closed).resolves.toBeDefined();
  });

  test('rejects a data reset while waiting for the STOR reply', async () => {
    onStore = (_socket, data) => data.resetAndDestroy();
    await expect(upload()).rejects.toMatchObject({ code: 'ECONNRESET' });
  });

  test('rejects an early data close before the STOR reply', async () => {
    onStore = (_socket, data) => data.end();
    await expect(upload()).rejects.toThrow('data connection closed');
  });

  test('rejects a partial transfer despite a premature success reply', async () => {
    onStore = (socket, data) => {
      data.once('data', () => data.resetAndDestroy());
      socket.write('150 Ready\r\n226 Stored\r\n');
    };
    const progress = jest.fn();
    const largeFile = Buffer.alloc(8 * 1024 * 1024);
    await expect(upload(progress, 1000, largeFile)).rejects.toThrow();
    expect(progress.mock.calls).toEqual([[0, largeFile.length]]);
  });

  test('closes the data channel if the server drops the control channel', async () => {
    let closed: Promise<unknown[]> | undefined;
    onStore = (socket, data) => {
      closed = once(data, 'close');
      socket.end();
    };
    await expect(upload()).rejects.toThrow('Taurus FTP connection closed');
    await expect(closed).resolves.toBeDefined();
  });

  test('rejects a failed transfer even if the data channel stays open', async () => {
    onStore = (socket, data) => {
      data.allowHalfOpen = true;
      socket.write('150 Ready\r\n426 Aborted\r\n');
    };
    await expect(upload()).rejects.toThrow('upload failed (426)');
  });

  test('rejects a control disconnect after an early success reply', async () => {
    onStore = (socket, data) => {
      data.allowHalfOpen = true;
      socket.end('150 Ready\r\n226 Stored\r\n');
    };
    const progress = jest.fn();
    await expect(upload(progress)).rejects.toThrow('Taurus FTP connection closed');
    expect(progress.mock.calls).toEqual([[0, payload.length]]);
  });

  test('preserves the control socket error after an early success reply', async () => {
    onStore = (socket, data) => {
      data.allowHalfOpen = true;
      data.once('data', () => socket.resetAndDestroy());
      socket.write('150 Ready\r\n226 Stored\r\n');
    };
    const progress = jest.fn();
    await expect(upload(progress)).rejects.toMatchObject({ code: 'ECONNRESET' });
    expect(progress.mock.calls).toEqual([[0, payload.length]]);
  });

  test('rejects a stalled data channel even with a success reply', async () => {
    onStore = (socket, data) => {
      data.allowHalfOpen = true;
      socket.write('150 Ready\r\n226 Stored\r\n');
    };
    const progress = jest.fn();
    await expect(upload(progress, 200)).rejects.toThrow('timed out');
    expect(progress.mock.calls).toEqual([[0, payload.length]]);
  });
});
