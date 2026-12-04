import { COMPUTER, IO, Packet } from '@novastar/codec';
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
