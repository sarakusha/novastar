import { SerialPortMock } from 'serialport';

import { SerialBinding } from './serial';

jest.mock('serialport', () => {
  const { SerialPortMock } = jest.requireActual<typeof import('serialport')>('serialport');
  return { SerialPort: SerialPortMock, SerialPortMock };
});

jest.mock('conf', () => jest.fn(() => ({ get: () => [] })));

test('opens, reuses, and closes a session on the same serial port', async () => {
  const path = '/dev/mock';
  SerialPortMock.binding.createPort(path);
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
    SerialPortMock.binding.reset();
  }
});
