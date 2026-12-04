import { DeviceType, IO, type Request } from '@novastar/codec';

import ScreenConfigurator from './ScreenConfigurator';
import { setMapping } from './ScreenMapping';
import type { SessionAPI } from './Session';

const setup = () => {
  const send = jest.fn<Promise<void>, [Request]>().mockResolvedValue(undefined);
  return { send, session: { connection: { send } } as unknown as SessionAPI };
};

describe('cabinet Mapping', () => {
  it.each([
    [true, 5],
    [false, 1],
  ] as const)(
    'sends one native Mapping command for enabled=%s without discovery or persistence',
    async (enabled, value) => {
      const { send, session } = setup();
      await setMapping(session, enabled);
      expect(send).toHaveBeenCalledTimes(1);
      expect(send.mock.calls[0][0]).toMatchObject({
        destination: 0xff,
        port: 0xff,
        rcvIndex: 0xffff,
        deviceType: DeviceType.ReceivingCard,
        io: IO.Write,
        address: 0x01000088,
        length: 1,
        data: Buffer.from([value]),
        timeout: 1000,
        broadcast: false,
      });
    },
  );

  it('queues disable behind enable and lets it run even when enable times out', async () => {
    const { send, session } = setup();
    const screen = new ScreenConfigurator(session);
    const pending = Promise.withResolvers<void>();
    send.mockReturnValueOnce(pending.promise);
    const failure = new Error('timeout');
    const on = expect(screen.setMapping(true)).rejects.toBe(failure);
    const off = screen.setMapping(false);
    await Promise.resolve();
    expect(send.mock.calls.map(([r]) => r.data[0])).toEqual([5]);
    pending.reject(failure);
    await on;
    await off;
    expect(send.mock.calls.map(([r]) => r.data[0])).toEqual([5, 1]);
  });

  it('rejects invalid input before sending a command', async () => {
    const { send, session } = setup();
    await expect(setMapping(session, 'false' as unknown as boolean)).rejects.toThrow(TypeError);
    expect(send).not.toHaveBeenCalled();
  });
});
