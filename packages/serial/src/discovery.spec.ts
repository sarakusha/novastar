import { setImmediate } from 'node:timers/promises';

import { Packet, RESPONSE } from '@novastar/codec';
import { SerialPortMock } from 'serialport';

import {
  addKnownDevice,
  clearKnownDevices,
  discoverSerialDevices,
  findSendingCards,
  getKnownDevices,
  listSerialPorts,
  removeKnownDevice,
  serial,
} from './serial';

jest.mock('serialport', () => {
  const { SerialPortMock: Mock } = jest.requireActual<typeof import('serialport')>('serialport');
  return { SerialPort: Mock, SerialPortMock: Mock };
});

jest.mock('conf', () =>
  jest.fn(() => {
    const config = new Map([
      [
        'knownDevices',
        [
          ['10c4', 'ea60'],
          ['483', 'Ab'],
        ],
      ],
    ]);
    return { get: config.get.bind(config), set: config.set.bind(config) };
  }),
);

const mock = SerialPortMock.binding;
const open = mock.open.bind(mock);
type Port = Awaited<ReturnType<typeof open>>;

function mockPorts(respond: (port: Port, request: Packet) => void) {
  const ports: Port[] = [];
  jest.spyOn(mock, 'open').mockImplementation(async (options) => {
    const port = await open(options);
    ports.push(port);
    const write = port.write.bind(port);
    port.write = async (data) => {
      await write(data);
      respond(port, new Packet(data));
    };
    return port;
  });
  return ports;
}

function reply(request: Packet, data: number[], fields: Partial<Packet> = {}) {
  const response = new Packet(Packet.baseSize + data.length);
  response.head = RESPONSE;
  response.destination = request.source;
  response.serno = request.serno;
  response.address = request.address;
  response.length = data.length;
  response.data.set(data);
  Object.assign(response, fields);
  Packet.crc(response, true);
  return Packet.raw(response);
}

afterEach(() => {
  jest.restoreAllMocks();
  mock.reset();
});

test('passive lists keep the saved filter separate from OS enumeration', async () => {
  mock.createPort('COM1');
  mock.createPort('COM2', { vendorId: '10C4', productId: 'EA60' });
  mock.createPort('COM3', { vendorId: '0403', productId: '6010' });
  const called = jest.spyOn(mock, 'open');
  expect((await listSerialPorts()).map((p) => p.path)).toEqual(['COM1', 'COM2', 'COM3']);
  expect((await findSendingCards()).map((p) => p.path)).toEqual(['COM2']);
  expect((await findSendingCards([['0403', '6010']])).map((p) => p.path)).toEqual(['COM2', 'COM3']);
  expect(called).not.toHaveBeenCalled();
});

test('matches old USB IDs and removes equivalent saved pairs without losing other devices', async () => {
  mock.createPort('COM1', { vendorId: '0483', productId: '00AB' });
  mock.createPort('COM2', { vendorId: '483', productId: '00CD' });
  const saved = getKnownDevices();
  try {
    expect(await findSendingCards()).toMatchObject([{ path: 'COM1' }]);
    expect(addKnownDevice('0483', 0xab)).toHaveLength(2);
    expect(addKnownDevice(0x0483, 0xcd)).toContainEqual(['0483', '00cd']);
    expect(await findSendingCards()).toHaveLength(2);
    expect(removeKnownDevice(0x483, '00AB')).toEqual([
      ['10c4', 'ea60'],
      ['0483', '00cd'],
    ]);
    expect(await findSendingCards()).toMatchObject([{ path: 'COM2' }]);
    expect(await findSendingCards([['483', 'ab']])).toHaveLength(2);
    expect(removeKnownDevice('483', 'CD')).toEqual([['10c4', 'ea60']]);
    clearKnownDevices();
    expect(getKnownDevices()).toEqual([]);
  } finally {
    clearKnownDevices();
    saved.forEach(([vid, pid]) => addKnownDevice(vid, pid));
  }
});

test('finds unknown models and bridges with missing IDs, using one read per selected path', async () => {
  mock.createPort('COM1', { record: true, maxReadSize: 1 });
  mock.createPort('COM2', { record: true, vendorId: '0403', productId: '6001' });
  mock.createPort('COM3');
  const ports = mockPorts((port, request) => {
    const data = port.openOptions.path === 'COM1' ? [0x34, 0x7f] : [0x23];
    port.emitData(reply(request, data));
  });
  const found = await discoverSerialDevices({ filter: ({ path }) => path !== 'COM3' });
  expect(found.map(({ path, model }) => [path, model])).toEqual([
    ['COM1', 0x7f34],
    ['COM2', 0x23],
  ]);
  expect(ports).toHaveLength(2);
  for (const port of ports) {
    expect(port.isOpen).toBe(false);
    expect(port.openOptions).toMatchObject({
      baudRate: 115200,
      dataBits: 8,
      stopBits: 1,
      parity: 'none',
      lock: true,
    });
    expect(port.recording).toHaveLength(20);
    expect(port.recording.subarray(4, 18).toString('hex')).toBe('fe00000000000000020000000200');
  }
  expect(serial.getSessions()).toHaveLength(0);
});

test('ignores corrupt and stale responses even if the sequence number matches', async () => {
  mock.createPort('COM4');
  mockPorts((port, req) => {
    const corrupt = reply(req, [1]);
    corrupt[corrupt.length - 1] ^= 1;
    port.emitData(
      Buffer.concat([
        Buffer.from('noise'),
        corrupt,
        reply(req, [1], { address: 3 }),
        reply(req, [1], { source: 1 }),
        reply(req, [1], { deviceType: 1 }),
        reply(req, [1], { io: 1 }),
        reply(req, [1], { serno: (req.serno + 1) & 255 }),
        reply(req, [0x13, 0x62]),
      ]),
    );
  });
  expect(await discoverSerialDevices()).toMatchObject([{ path: 'COM4', model: 0x6213 }]);
});

test('isolates busy, silent, error and malformed ports and closes temporary handles', async () => {
  mock.createPort('busy');
  const session = await serial.open({ path: 'busy', baudRate: 9600, lock: false });
  try {
    mock.createPort('silent', { vendorId: '10c4', productId: 'ea60' });
    for (const path of ['ack', 'size', 'valid']) mock.createPort(path);
    const ports = mockPorts((port, req) => {
      const { path } = port.openOptions;
      if (path === 'ack') port.emitData(reply(req, [1, 2], { ack: 1 }));
      if (path === 'size') port.emitData(reply(req, [1, 2, 3, 4]));
      if (path === 'valid') port.emitData(reply(req, [7, 17]));
    });
    const failures: string[] = [];
    const result = await discoverSerialDevices({
      timeout: 100,
      onError: ({ path }) => failures.push(path),
    });
    expect(result).toMatchObject([{ path: 'valid', model: 0x1107 }]);
    expect(failures.sort()).toEqual(['ack', 'busy', 'silent', 'size']);
    expect(ports.map((p) => p.openOptions.path)).not.toContain('busy');
    expect(ports.every((port) => !port.isOpen)).toBe(true);
    expect(session.isConnected).toBe(true);
    expect(serial.getSessions()).toEqual([session]);
  } finally {
    serial.close('busy');
    await setImmediate();
  }
});

test('skips opening sessions before asking the OS for a second handle', async () => {
  mock.createPort('opening');
  const spy = jest.spyOn(mock, 'open');
  const pending = serial.open({ path: 'opening', baudRate: 9600, lock: false });
  try {
    expect(await discoverSerialDevices()).toEqual([]);
    expect(spy).toHaveBeenCalledTimes(1);
    expect((await pending).isConnected).toBe(true);
  } finally {
    await pending;
    serial.close('opening');
    await setImmediate();
  }
});

test('rejects invalid timeouts and closes a late open without probing it', async () => {
  mock.createPort('slow', { record: true });
  let resume!: () => void;
  const gate = new Promise<void>((resolve) => {
    resume = resolve;
  });
  const opened = open({ path: 'slow', baudRate: 115200 });
  const spy = jest.spyOn(mock, 'open').mockImplementation(async () => {
    await gate;
    return opened;
  });
  await expect(discoverSerialDevices({ timeout: 0 })).rejects.toThrow('timeout');
  expect(spy).not.toHaveBeenCalled();
  expect(await discoverSerialDevices({ timeout: 10 })).toEqual([]);
  await expect(serial.open({ path: 'slow', baudRate: 115200 })).rejects.toThrow('in progress');
  resume();
  await setImmediate();
  const port = await opened;
  expect(port.isOpen).toBe(false);
  expect(port.recording).toHaveLength(0);
});

test('keeps a cancelled open busy for discovery until the late handle closes', async () => {
  const options = { path: 'cancelled', baudRate: 115200 };
  mock.createPort(options.path);
  const late = open(options);
  const gate = Promise.withResolvers<void>();
  const spy = jest.spyOn(mock, 'open').mockImplementationOnce(async () => {
    await gate.promise;
    return late;
  });
  const result = serial.open(options);
  try {
    serial.release();
    await expect(result).rejects.toThrow('cancelled');
    expect(await discoverSerialDevices()).toEqual([]);
    expect(spy).toHaveBeenCalledTimes(1);
  } finally {
    gate.resolve();
    await setImmediate();
  }
  expect((await late).isOpen).toBe(false);
  expect(await discoverSerialDevices({ timeout: 10 })).toEqual([]);
  expect(spy).toHaveBeenCalledTimes(2);
});
