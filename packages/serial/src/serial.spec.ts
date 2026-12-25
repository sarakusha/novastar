import { setImmediate } from 'node:timers/promises';

import { SerialPortMock } from 'serialport';

import { SerialBinding } from './serial';

jest.mock('serialport', () => {
  const { SerialPortMock } = jest.requireActual<typeof import('serialport')>('serialport');
  return { SerialPort: SerialPortMock, SerialPortMock };
});

jest.mock('conf', () => jest.fn(() => ({ get: () => [] })));

const mock = SerialPortMock.binding;
const open = mock.open.bind(mock);

afterEach(async () => {
  jest.restoreAllMocks();
  await setImmediate();
  mock.reset();
});

test('opens, reuses, and closes a session on the same serial port', async () => {
  const path = '/dev/mock';
  mock.createPort(path);
  const binding = new SerialBinding();
  try {
    const options = { path, baudRate: 115200 };
    const session = await binding.open(options);
    expect(session.isConnected).toBe(true);
    expect(await binding.open(options)).toBe(session);
    expect(binding.getSessions()).toEqual([session]);

    expect(binding.close(path)).toBe(true);
    expect(session.isConnected).toBe(false);
    expect(binding.getSessions()).toEqual([]);
    expect(binding.close(path)).toBe(false);
  } finally {
    binding.release();
  }
});

test('concurrent callers share one physical open, one session and one pair of events', async () => {
  const options = { path: 'shared', baudRate: 115200, lock: false };
  mock.createPort(options.path);
  const binding = new SerialBinding();
  const opened = jest.fn();
  const closed = jest.fn();
  binding.on('open', opened);
  binding.on('close', closed);
  const spy = jest.spyOn(mock, 'open');
  try {
    const [first, second] = await Promise.all([binding.open(options), binding.open(options)]);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(second).toBe(first);
    expect(opened).toHaveBeenCalledTimes(1);
    second.close();
    expect(first.isConnected).toBe(false);
    expect(closed).toHaveBeenCalledTimes(1);
    expect(binding.getSessions()).toEqual([]);
  } finally {
    binding.release();
  }
});

test('all callers see the same open failure and can retry', async () => {
  const options = { path: 'retry', baudRate: 115200 };
  mock.createPort(options.path);
  const binding = new SerialBinding();
  const spy = jest.spyOn(mock, 'open').mockRejectedValueOnce(new Error('busy'));
  try {
    const results = await Promise.allSettled([binding.open(options), binding.open(options)]);
    expect(results).toMatchObject([
      { status: 'rejected', reason: new Error('busy') },
      { status: 'rejected', reason: new Error('busy') },
    ]);
    expect((await binding.open(options)).isConnected).toBe(true);
    expect(spy).toHaveBeenCalledTimes(2);
  } finally {
    binding.release();
  }
});

test.each(['close', 'release'])(
  '%s cancels pending opens and disposes a late handle',
  async (action) => {
    const options = { path: action, baudRate: 115200, lock: false };
    mock.createPort(options.path);
    const binding = new SerialBinding();
    const opened = jest.fn();
    const closed = jest.fn();
    binding.on('open', opened);
    binding.on('close', closed);
    const late = open(options);
    const gate = Promise.withResolvers<void>();
    jest.spyOn(mock, 'open').mockImplementationOnce(async () => {
      await gate.promise;
      return late;
    });
    try {
      const result = Promise.allSettled([binding.open(options), binding.open(options)]);
      if (action === 'close') expect(binding.close(options.path)).toBe(true);
      else binding.release();
      expect(binding.close(options.path)).toBe(false);
      expect(await result).toMatchObject([{ status: 'rejected' }, { status: 'rejected' }]);
      const current = await binding.open(options);
      gate.resolve();
      await setImmediate();
      expect((await late).isOpen).toBe(false);
      expect(binding.getSessions()).toEqual([current]);
      expect(current.isConnected).toBe(true);
      expect(opened).toHaveBeenCalledTimes(1);
      expect(closed).not.toHaveBeenCalled();
    } finally {
      gate.resolve();
      binding.release();
    }
  },
);

test('a synchronous driver failure frees the path for retry', async () => {
  const options = { path: 'driver', baudRate: 115200 };
  mock.createPort(options.path);
  const binding = new SerialBinding();
  jest.spyOn(mock, 'open').mockImplementationOnce(() => {
    throw new Error('driver failure');
  });
  try {
    await expect(binding.open(options)).rejects.toThrow('driver failure');
    expect(binding.close(options.path)).toBe(false);
    expect((await binding.open(options)).isConnected).toBe(true);
  } finally {
    binding.release();
  }
});
