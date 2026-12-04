import path from 'path';

import type { Request } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';

import * as configs from './ReceivingCardConfig';
import { applyReceivingCardConfig } from './RcfgxSender';
import ScreenConfigurator from './ScreenConfigurator';
import type { SessionAPI } from './Session';

const target = { sender: 1, port: 2, receivingCard: 300 };
const fixture = path.resolve(__dirname, '../../../cfg/Q8_ICND2153_40x40.rcfgx');
const register = (address: number, bytes: number[], delay = 0) => ({
  address,
  data: Buffer.from(bytes),
  delay,
  pollingTime: 2000,
  pollingWaitTime: 2000,
});

const transport = () => {
  const send = jest.fn<Promise<void>, [Request]>().mockResolvedValue(undefined);
  const session = { connection: { send } } as unknown as SessionAPI;
  return { send, session };
};

describe('applyReceivingCardConfig', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('sends the stored configuration to one addressed card and appends the missing thermal command', async () => {
    const config = configs.loadReceivingCardConfig(fixture);
    const records = configs.getReceivingCardParameters(config);
    const { send, session } = transport();
    jest.useFakeTimers({ doNotFake: ['Date'] });
    const sending = new ScreenConfigurator(session).applyReceivingCardConfig(target, config);
    await jest.runAllTimersAsync();
    await sending;

    expect(records).toHaveLength(41);
    const requests = send.mock.calls.map(([request]) => request);
    expect(requests.map(({ address, data }) => [address, data])).toEqual([
      [AddressMapping.RcfgxKillModeAddr, Buffer.from([0x5a])],
      ...records.map(({ address, data }) => [address, data]),
      [AddressMapping.Scanner_CloseThermalCompensationSwitchAddr, Buffer.from([0x50])],
    ]);
    for (const request of requests) {
      expect(request).toMatchObject({
        destination: target.sender,
        port: target.port,
        rcvIndex: target.receivingCard,
        broadcast: false,
        deviceType: 1,
        timeout: 10_000,
      });
    }
  });

  it('keeps the selected address and compiled brightness when a transfer was queued', async () => {
    const config = configs.loadReceivingCardConfig(fixture);
    const { send, session } = transport();
    const selected = { ...target };
    const controller = new ScreenConfigurator(session);
    jest.useFakeTimers({ doNotFake: ['Date'] });
    config.property.Brightness = 47;
    const sending = controller.applyReceivingCardConfig(selected, config);
    config.property.Brightness = 82;
    selected.receivingCard += 1;
    await jest.runAllTimersAsync();
    await sending;
    const parameterWrite = send.mock.calls
      .map(([r]) => r)
      .find(
        (r) =>
          r.address <= AddressMapping.GlobalBrightnessAddr &&
          r.address + r.data.length > AddressMapping.GlobalBrightnessAddr,
      );
    expect(parameterWrite?.data[AddressMapping.GlobalBrightnessAddr - parameterWrite.address]).toBe(
      47,
    );
    expect(send.mock.calls.every(([request]) => request.rcvIndex === target.receivingCard)).toBe(
      true,
    );
  });

  it('skips embedded kill mode, card function and empty records and respects the BIN delays', async () => {
    const config = configs.loadReceivingCardConfig(fixture);
    jest
      .spyOn(configs, 'getReceivingCardParameters')
      .mockReturnValue([
        register(AddressMapping.ScanCardFunctionAddr, [1], 500),
        register(AddressMapping.RcfgxKillModeAddr, [1], 500),
        register(1, [], 500),
        register(2, [9], 25),
        register(AddressMapping.Scanner_CloseThermalCompensationSwitchAddr, [7]),
      ]);
    const { send, session } = transport();
    jest.useFakeTimers({ doNotFake: ['Date'] });
    const sending = applyReceivingCardConfig(session, target, config);
    await jest.advanceTimersByTimeAsync(99);
    expect(send).toHaveBeenCalledTimes(1);
    await jest.advanceTimersByTimeAsync(1);
    expect(send.mock.lastCall?.[0]).toMatchObject({ address: 2, data: Buffer.from([9]) });
    await jest.advanceTimersByTimeAsync(24);
    expect(send).toHaveBeenCalledTimes(2);
    await jest.advanceTimersByTimeAsync(1);
    await sending;
    expect(send).toHaveBeenCalledTimes(3);
    expect(send.mock.lastCall?.[0]).toMatchObject({
      address: AddressMapping.Scanner_CloseThermalCompensationSwitchAddr,
      data: Buffer.from([7]),
    });
  });

  it('rejects invalid targets and configurations before the first write', async () => {
    const config = configs.loadReceivingCardConfig(fixture);
    const { send, session } = transport();
    await Promise.all(
      [{ sender: 255 }, { port: 255 }, { receivingCard: 65535 }, { port: -1 }, { sender: 0.5 }].map(
        (invalid) =>
          expect(
            applyReceivingCardConfig(session, { ...target, ...invalid }, config),
          ).rejects.toThrow(RangeError),
      ),
    );
    config.property.Width = 201;
    await expect(applyReceivingCardConfig(session, target, config)).rejects.toThrow(
      'properties changed',
    );
    jest
      .spyOn(configs, 'getReceivingCardParameters')
      .mockReturnValue([register(AddressMapping.RcfgxKillModeAddr, [90])]);
    await expect(applyReceivingCardConfig(session, target, config)).rejects.toThrow(
      'no writable records',
    );
    expect(send).not.toHaveBeenCalled();
  });

  it('propagates a failed write and stops before the next record', async () => {
    const config = configs.loadReceivingCardConfig(fixture);
    const { send, session } = transport();
    const error = new Error('device rejected the write');
    send.mockResolvedValueOnce(undefined).mockRejectedValueOnce(error);
    jest.useFakeTimers({ doNotFake: ['Date'] });
    const failure = expect(applyReceivingCardConfig(session, target, config)).rejects.toBe(error);
    await jest.runAllTimersAsync();
    await failure;
    expect(send).toHaveBeenCalledTimes(2);
  });
});
