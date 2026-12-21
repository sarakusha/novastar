import { EventEmitter, once } from 'node:events';
import { setImmediate } from 'node:timers/promises';

import { IO, Packet, Request, RESPONSE, ResponseError } from '@novastar/codec';
import readDeviceType from '@novastar/native/api/ReadDeviceType';
import { type Device, InEndpoint, usb as libusb, OutEndpoint } from 'usb';

import { discoverUsbDevices, findUsbDevices, UsbBinding, watchUsbDevices } from './usb';

jest.mock('usb', () => ({
  usb: Object.assign(new (jest.requireActual('node:events').EventEmitter)(), {
    getDeviceList: jest.fn(),
    LIBUSB_CLASS_VENDOR_SPEC: 255,
    LIBUSB_TRANSFER_TYPE_BULK: 2,
    LIBUSB_ENDPOINT_IN: 128,
  }),
  InEndpoint: class {},
  OutEndpoint: class {},
}));

const binding = new UsbBinding();
const path = 'USB@3-1.2';
const list = jest.mocked(libusb.getDeviceList);

function controller() {
  const descriptor = {
    bInterfaceClass: 255,
    bInterfaceSubClass: 6,
    bInterfaceProtocol: 80,
    bAlternateSetting: 0,
    endpoints: [0x83, 0x02].map((bEndpointAddress) => ({
      bEndpointAddress,
      bmAttributes: 2,
      wMaxPacketSize: 64,
    })),
  };
  const writes: Buffer[] = [];
  let receive: ((error: Error | undefined, data: Buffer, length: number) => void) | undefined;
  const cancel = jest.fn(() => {
    const callback = receive;
    receive = undefined;
    queueMicrotask(() => callback?.(new Error('cancelled'), Buffer.alloc(0), 0));
  });
  const input = Object.assign(Object.create(InEndpoint.prototype), {
    descriptor: descriptor.endpoints[0],
    direction: 'in',
    makeTransfer: (_: number, done: typeof receive) => ({
      submit: () => {
        receive = done;
      },
      cancel,
    }),
  });
  const transfer = jest.fn(async (data: Buffer) => {
    writes.push(Buffer.from(data));
    return data.length;
  });
  const output = Object.assign(Object.create(OutEndpoint.prototype), {
    descriptor: descriptor.endpoints[1],
    direction: 'out',
    transferAsync: transfer,
  });
  const iface = {
    descriptor,
    endpoints: [output, input],
    claim: jest.fn(),
    releaseAsync: jest.fn(async () => {}),
  };
  const device = {
    busNumber: 3,
    deviceAddress: 5,
    portNumbers: [1, 2],
    deviceDescriptor: { idVendor: 0x0483, idProduct: 0x5720 },
    configDescriptor: { interfaces: [[descriptor]] },
    interfaces: undefined as unknown,
    open: jest.fn(() => {
      device.interfaces = [iface];
    }),
    close: jest.fn(() => {
      device.interfaces = undefined;
    }),
  };
  list.mockReturnValue([device as unknown as Device]);
  const deliver = async (data: Buffer, error?: Error) => {
    await setImmediate();
    const callback = receive;
    if (!callback) throw new Error('No pending USB read');
    receive = undefined;
    callback(error, data, data.length);
  };
  return { device, iface, writes, transfer, deliver, cancel };
}

function reply(raw: Buffer, data = [7, 17], ack = 0) {
  const req = new Packet(raw);
  const packet = new Packet(Packet.baseSize + data.length);
  packet.head = RESPONSE;
  packet.destination = req.source;
  packet.address = req.address;
  packet.serno = req.serno;
  packet.length = data.length;
  packet.ack = ack;
  packet.data.set(data);
  Packet.crc(packet, true);
  return Packet.raw(packet);
}

afterEach(async () => {
  await binding.release();
  jest.clearAllMocks();
});

test('lists vendor bulk interfaces without opening disks or serial devices', async () => {
  const { device, iface } = controller();
  expect(findUsbDevices()).toEqual([{ path, busNumber: 3, deviceAddress: 5 }]);
  iface.descriptor.bInterfaceClass = 8;
  expect(findUsbDevices()).toEqual([]);
  await expect(binding.open(path)).rejects.toThrow('not found');
  iface.descriptor.bInterfaceClass = 255;
  iface.descriptor.endpoints[0].bmAttributes = 3;
  expect(findUsbDevices()).toEqual([]);
  iface.descriptor.endpoints[0].bmAttributes = 2;
  device.deviceDescriptor.idProduct++;
  expect(findUsbDevices()).toEqual([]);
  expect(device.open).not.toHaveBeenCalled();
});

test('uses the NovaLCT vendor EP01 fallback but never a disk or a different endpoint', async () => {
  const { device, iface, writes, deliver } = controller();
  const { descriptor } = iface;
  descriptor.bInterfaceSubClass = 0;
  descriptor.bInterfaceProtocol = 0;
  expect(findUsbDevices()).toEqual([]);
  descriptor.endpoints[0].bEndpointAddress = 0x81;
  descriptor.endpoints[1].bEndpointAddress = 0x01;
  descriptor.bInterfaceClass = 8;
  expect(findUsbDevices()).toEqual([]);
  descriptor.bInterfaceClass = 255;
  const scan = discoverUsbDevices();
  await setImmediate();
  expect(writes).toHaveLength(2);
  await deliver(reply(writes[1], [0x13, 0x62]));
  expect(await scan).toEqual([{ path, busNumber: 3, deviceAddress: 5, model: 0x6213 }]);
  expect(device.close).toHaveBeenCalledTimes(1);
  expect(iface.releaseAsync).toHaveBeenCalledTimes(1);
});

test('skips unreadable descriptors and uses the last bulk endpoints in each direction', async () => {
  const { device, iface, writes, deliver } = controller();
  const unreadable = {
    ...device,
    get configDescriptor() {
      throw new Error('disconnected');
    },
  };
  list.mockReturnValue([unreadable, device] as unknown as Device[]);
  const interrupt = { bEndpointAddress: 0x84, bmAttributes: 3, wMaxPacketSize: 8 };
  const other = { bEndpointAddress: 0x85, bmAttributes: 2, wMaxPacketSize: 64 };
  iface.descriptor.endpoints.unshift(other);
  iface.descriptor.endpoints.push(interrupt);
  iface.endpoints.unshift({ descriptor: other, direction: 'in' });
  iface.endpoints.push({ descriptor: interrupt, direction: 'in' });
  expect(findUsbDevices()).toHaveLength(1);
  const scan = discoverUsbDevices();
  await setImmediate();
  await deliver(reply(writes[1]));
  expect(await scan).toMatchObject([{ path, model: 0x1107 }]);
  expect(device.close).toHaveBeenCalledTimes(1);
});

test('active discovery leaves filtered and occupied paths alone and releases silent devices', async () => {
  const { device, writes } = controller();
  expect(await discoverUsbDevices({ filter: () => false })).toEqual([]);
  expect(device.open).not.toHaveBeenCalled();
  const existing = await binding.open(path);
  const onError = jest.fn();
  expect(await discoverUsbDevices({ onError })).toEqual([]);
  expect(onError).toHaveBeenCalledTimes(1);
  expect(existing.isConnected).toBe(true);
  expect(writes).toHaveLength(0);
  await binding.close(path);
  expect(await discoverUsbDevices({ timeout: 10 })).toEqual([]);
  expect(device.close).toHaveBeenCalledTimes(2);
  expect(writes).toHaveLength(2);
});

test('reports release errors and awaits the other devices before notifying the caller', async () => {
  const first = controller();
  const second = controller();
  second.device.portNumbers = [3];
  list.mockReturnValue([first.device, second.device] as unknown as Device[]);
  first.iface.releaseAsync.mockRejectedValueOnce(new Error('release failed'));
  const failures: string[] = [];
  const scan = discoverUsbDevices({
    onError: (info, error) => {
      expect(second.device.close).toHaveBeenCalledTimes(1);
      failures.push(info.path, (error as Error).message);
    },
  });
  await setImmediate();
  await first.deliver(reply(first.writes[1]));
  await second.deliver(reply(second.writes[1]));
  expect(await scan).toMatchObject([{ path: 'USB@3-3', model: 0x1107 }]);
  expect(failures).toEqual([path, 'release failed']);
});

test('notifies only matching USB changes and stops watching on request', () => {
  const { device } = controller();
  const changed = jest.fn();
  const stop = watchUsbDevices(changed);
  const events = libusb as unknown as EventEmitter;
  events.emit('attach', device);
  events.emit('detach', device);
  device.deviceDescriptor.idProduct++;
  events.emit('attach', device);
  stop();
  device.deviceDescriptor.idProduct--;
  events.emit('detach', device);
  expect(changed).toHaveBeenCalledTimes(2);
});

test('encodes the observed MCTRL660 Pro request and decodes a split AA 55 reply', async () => {
  const { writes, deliver } = controller();
  const session = await binding.open(path, { readOnly: true });
  const result = session.ReadDeviceType(0);
  await setImmediate();
  expect(writes).toHaveLength(2);
  const [command, request] = writes;
  expect(command.length).toBe(31);
  expect(command.toString('ascii', 0, 4)).toBe('USBC');
  expect(command.subarray(8)).toEqual(
    Buffer.from([20, 0, 0, 0, 0, 0, 16, 0xa2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]),
  );
  expect(request.length).toBe(20);
  expect(request.subarray(4, 18).toString('hex')).toBe('fe00000000000000020000000200');
  const response = reply(request);
  await deliver(response.subarray(0, 1));
  await deliver(response.subarray(1));
  await expect(result).resolves.toBe(0x1107);
});

test('read-only mode rejects writes and access changes before either OUT transfer', async () => {
  const { writes } = controller();
  const session = await binding.open(path, { readOnly: true });
  expect(await binding.open(path, { readOnly: true })).toBe(session);
  await expect(binding.open(path)).rejects.toThrow('access mode');
  await expect(session.connection.send(new Request([1], true))).rejects.toThrow('Read-only');
  await expect(session.connection.trySend(new Request([1]))).rejects.toThrow('Read-only');
  expect(writes).toHaveLength(0);
});

test('serializes mixed calls through reply, error ACK and timeout', async () => {
  const { writes, deliver } = controller();
  const session = await binding.open(path);
  const first = session.connection.send(readDeviceType(0));
  const second = session.tryReadDeviceType(0);
  await setImmediate();
  expect(writes).toHaveLength(2);
  const rejection = expect(first).rejects.toBeInstanceOf(ResponseError);
  await deliver(reply(writes[1], [], 1));
  await rejection;
  await setImmediate();
  expect(writes).toHaveLength(4);
  await deliver(reply(writes[3], [], 1));
  expect((await second)?.ack).toBe(1);
  const missing = readDeviceType(0);
  missing.timeout = 10;
  expect(await session.connection.trySend(missing)).toBeNull();
  const last = session.ReadDeviceType(0);
  await deliver(reply(writes[5], [0, 0]));
  await deliver(reply(writes[7]));
  expect(await last).toBe(0x1107);
});

test('terminates exact packet boundaries with a zero-length OUT after the payload', async () => {
  const { writes } = controller();
  const session = await binding.open(path);
  await session.connection.send(new Request(Buffer.alloc(44), true));
  expect(writes.map((frame) => frame.length)).toEqual([31, 64, 0]);
  expect(writes[0].readUInt32LE(8)).toBe(64);
  expect(new Packet(writes[1]).io).toBe(IO.Write);
});

test('preserves packet boundaries when the codec splits a long read', async () => {
  const { writes, deliver } = controller();
  const session = await binding.open(path, { readOnly: true });
  session.connection.maxLength = 44;
  const request = new Request(46);
  const result = session.connection.send(request);
  await setImmediate();
  expect(new Packet(writes[1]).length).toBe(44);
  await deliver(reply(writes[1], Array(44).fill(1)));
  await deliver(Buffer.alloc(0));
  await setImmediate();
  expect(writes.map((frame) => frame.length)).toEqual([31, 20, 31, 20]);
  expect(new Packet(writes[3]).address).toBe(44);
  await deliver(reply(writes[3], [2, 3]));
  expect((await result).data).toEqual(Buffer.from([...Array(44).fill(1), 2, 3]));
});

test('does not send the payload after a short command transfer', async () => {
  const { transfer, device } = controller();
  transfer.mockResolvedValueOnce(30);
  const session = await binding.open(path);
  const done = once(session.connection, 'close');
  const stream = session.connection.stream;
  const failed = once(stream, 'error');
  stream.write(Packet.raw(readDeviceType(0)));
  expect((await failed)[0].message).toContain('Short USB transfer');
  await done;
  await binding.release();
  expect(transfer).toHaveBeenCalledTimes(1);
  expect(device.close).toHaveBeenCalledTimes(1);
});

test('waits for pending OUT and IN cancellation before release, then allows reopen', async () => {
  const { device, iface, cancel, transfer } = controller();
  const session = await binding.open(path);
  let finish!: () => void;
  transfer.mockImplementationOnce(
    (data) =>
      new Promise<number>((resolve) => {
        finish = () => resolve(data.length);
      }),
  );
  session.connection.stream.write(Packet.raw(readDeviceType(0)));
  await setImmediate();
  session.close();
  const next = binding.open(path);
  await setImmediate();
  expect(cancel).toHaveBeenCalledTimes(1);
  expect(iface.releaseAsync).not.toHaveBeenCalled();
  expect(device.close).not.toHaveBeenCalled();
  finish();
  expect(await next).not.toBe(session);
  expect(iface.releaseAsync).toHaveBeenCalledTimes(1);
  expect(device.close).toHaveBeenCalledTimes(1);
  expect(binding.getSessions()).toHaveLength(1);
  expect(await binding.close(path)).toBe(true);
  expect(await binding.close(path)).toBe(false);
});

test('drops a disconnected device and closes an unsuccessful claim', async () => {
  const { device, iface, deliver } = controller();
  iface.claim.mockImplementationOnce(() => {
    throw new Error('busy');
  });
  await expect(binding.open(path)).rejects.toThrow('busy');
  expect(device.close).toHaveBeenCalledTimes(1);
  const session = await binding.open(path);
  const closed = once(session.connection, 'close');
  await deliver(Buffer.alloc(0), new Error('disconnected'));
  await closed;
  await binding.release();
  expect(binding.getSessions()).toHaveLength(0);
  expect(device.close).toHaveBeenCalledTimes(2);
});
