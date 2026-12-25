import { COMPUTER, IO, Packet, Request } from '@novastar/codec';
import { Buffer } from 'buffer';
import { once } from 'events';
import * as fs from 'fs';
import { createConnection, Socket } from 'net';
import os from 'os';
import path from 'path';
import { NetBinding, TCP_PORT } from './net';

jest.mock('net', () => ({ ...jest.requireActual('net'), createConnection: jest.fn() }));

// Wireshark parser
type DumpPacket = {
  _source: {
    layers: {
      data: {
        'data.data': string;
        'data.len': number;
      };
    };
  };
};

describe('LAN', () => {
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    jest.mocked(createConnection).mockReset();
  });

  test('release cancels a connection before the first connect event', () => {
    const socket = new Socket();
    jest.mocked(createConnection).mockReturnValueOnce(socket);
    const binding = new NetBinding();
    const opened = jest.fn();
    binding.on('open', opened);
    const session = binding.open('localhost');
    binding.release();
    socket.emit('connect');
    expect(socket.destroyed).toBe(true);
    expect(binding.sessions).toEqual({});
    expect(session.isConnected).toBe(false);
    expect(opened).not.toHaveBeenCalled();
  });

  test.each(['close', 'release'])('%s cancels a scheduled reconnect', async (action) => {
    jest.useFakeTimers();
    const socket = new Socket();
    const replacement = new Socket();
    const reconnect = jest.spyOn(socket, 'connect').mockReturnValue(socket);
    jest.mocked(createConnection).mockReturnValueOnce(socket).mockReturnValueOnce(replacement);
    const binding = new NetBinding();
    const closed = jest.fn();
    binding.on('close', closed);
    binding.once('disconnect', (address) => {
      if (action === 'close') expect(binding.close(address)).toBe(true);
      else binding.release();
    });
    const first = binding.open('localhost');
    socket.emit('error', Object.assign(new Error('timeout'), { code: 'ETIMEDOUT' }));
    socket.emit('close', true);
    const current = binding.open('localhost');
    await jest.advanceTimersByTimeAsync(1100);
    expect(reconnect).not.toHaveBeenCalled();
    expect(first).not.toBe(current);
    expect(closed).toHaveBeenCalledTimes(1);
    expect(binding.open('localhost')).toBe(current);
    binding.release();
  });

  test.each([true, false])('applies serial=%s per TCP session until closed', async (serial) => {
    const socket = new Socket();
    const replacement = new Socket();
    jest.mocked(createConnection).mockReturnValueOnce(socket).mockReturnValueOnce(replacement);
    const write = jest.spyOn(socket, 'write').mockReturnValue(true);
    const binding = new NetBinding();
    const session = binding.open('localhost', { serial });
    expect(binding.open(`localhost:${TCP_PORT}`)).toBe(session);
    expect(binding.open('localhost', { serial })).toBe(session);
    expect(() => binding.open('localhost', { serial: !serial })).toThrow(/Close/);
    socket.emit('connect');
    const pending = Promise.allSettled([
      session.connection.send(new Request(1)),
      session.connection.trySend(new Request(1)),
    ]);
    await new Promise<void>((resolve) => setImmediate(resolve));
    expect(write).toHaveBeenCalledTimes(serial ? 1 : 2);
    binding.close('localhost');
    expect((await pending).map((result) => result.status)).toEqual(['rejected', 'rejected']);
    expect(binding.open('localhost').connection.isSerial).toBe(false);
    binding.release();
  });

  test('keeps the normal one-second retry for active sessions', async () => {
    jest.useFakeTimers();
    const socket = new Socket();
    jest.mocked(createConnection).mockReturnValueOnce(socket);
    const reconnect = jest.spyOn(socket, 'connect').mockReturnValue(socket);
    const binding = new NetBinding();
    const first = binding.open('localhost', { serial: true });
    socket.emit('close', true);
    await jest.advanceTimersByTimeAsync(999);
    expect(reconnect).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);
    expect(reconnect).toHaveBeenCalledTimes(1);
    socket.emit('connect');
    expect(first.isConnected).toBe(true);
    expect(binding.open('localhost')).toBe(first);
    expect(first.connection.isSerial).toBe(true);
    binding.release();
  });

  test('opens the session when TCP connects and reuses it until close', async () => {
    const socket = new Socket();
    jest.mocked(createConnection).mockReturnValueOnce(socket);
    const binding = new NetBinding();
    const opened = jest.fn();
    binding.on('open', opened);
    const session = binding.open('localhost');
    expect(session.isConnected).toBe(false);
    expect(createConnection).toHaveBeenCalledWith(TCP_PORT, 'localhost');

    socket.emit('connect');
    expect(session.isConnected).toBe(true);
    expect(opened).toHaveBeenCalledWith(`localhost:${TCP_PORT}`);
    expect(binding.open(`localhost:${TCP_PORT}`)).toBe(session);
    expect(createConnection).toHaveBeenCalledTimes(1);

    const closed = once(binding, 'close');
    expect(binding.close('localhost')).toBe(true);
    await expect(closed).resolves.toEqual([`localhost:${TCP_PORT}`]);
    expect(session.isConnected).toBe(false);
    expect(binding.close('localhost')).toBe(false);
  });

  const dumpPath = path.join(os.homedir(), 'Documents/dump1.json');
  const testDump = fs.existsSync(dumpPath) ? test : test.skip;
  testDump('decode local Wireshark dump', async () => {
    const buffer = await fs.promises.readFile(dumpPath);
    const dump = JSON.parse(buffer.toString()) as DumpPacket[];
    const packets = dump
      .map(
        ({
          _source: {
            layers: {
              data: { 'data.data': data },
            },
          },
        }) => data,
      )
      .map((data) => Buffer.from(data.replace(/:/g, ''), 'hex'))
      .filter((raw) => raw.length >= Packet.baseSize)
      .map((raw) => new Packet(raw));
    packets.forEach(({ source, destination, deviceType, port, io, address, data }) => {
      console.log(
        `${
          source !== COMPUTER ? '<<<' : '>>>'
        } SRC: ${source}\t DST: ${destination}\t DT: ${deviceType}\tP: ${port}\t${
          io === IO.Write ? 'W' : 'R'
        }\t${address.toString(16).padStart(8, '0')}\t${data.toString('hex')}\n${
          data.length ? data.toString('latin1') : '\n'
        }\n`,
      );
    });
  });
});
