import { EventEmitter, once } from 'node:events';
import { setImmediate } from 'node:timers/promises';

import { IO, Packet, Request, RESPONSE, ResponseError } from '@novastar/codec';
import readDeviceType from '@novastar/native/api/ReadDeviceType';
import { type Device, InEndpoint, OutEndpoint, usb as libusb } from 'usb';

import { findUsbDevices, UsbBinding, watchUsbDevices } from './usb';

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
