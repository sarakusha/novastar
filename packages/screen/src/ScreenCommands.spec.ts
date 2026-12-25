import { ErrorType, Request } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import type { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';

import ScreenConfigurator from './ScreenConfigurator';
import type { SessionAPI } from './Session';

class Commands extends ScreenConfigurator {
  poll(request: Request) {
    return this.ExecuteCheck(request);
  }

  sendXml(property: ScanBoardProperty) {
    return this.sendParametersToScanBoardGroupImpl(property);
  }
}

it('rejects the incomplete XML sender before accessing a device', async () => {
  const commands = new Commands({} as SessionAPI);
  await expect(commands.sendXml({} as ScanBoardProperty)).rejects.toThrow('compiled RCCB');
});

it('addresses factory reset with its own 60-second timeout', async () => {
  const trySend = jest.fn().mockResolvedValue({ ack: ErrorType.Succeeded });
  const commands = new Commands({ connection: { trySend } } as unknown as SessionAPI);
  await expect(commands.FactoryReset(3)).resolves.toBe(ErrorType.Succeeded);
  expect(trySend.mock.calls[0][0]).toMatchObject({
    destination: 3,
    address: AddressMapping.ReturnFactoryValuesAddr,
    timeout: 60_000,
    broadcast: false,
  });
});

it.each([-1, 255, 256, 1.5, NaN, Infinity])(
  'rejects invalid factory reset sender %p before sending',
  async (sender) => {
    const trySend = jest.fn();
    const commands = new Commands({ connection: { trySend } } as unknown as SessionAPI);
    await expect(commands.FactoryReset(sender)).rejects.toThrow(RangeError);
    expect(trySend).not.toHaveBeenCalled();
  },
);

it.each([
  { ack: ErrorType.Succeeded, data: [1], expected: true },
  { ack: ErrorType.Succeeded, data: [0], expected: false },
  { ack: ErrorType.Succeeded, data: [], expected: null },
  { ack: ErrorType.Succeeded, data: [1, 0], expected: null },
  { ack: ErrorType.UnknownCommand, data: [1], expected: false },
  { ack: null, data: [], expected: null },
])('checks DVI acknowledgement $ack and payload $data', async ({ ack, data, expected }) => {
  const tryReadIsHasDVI = jest
    .fn()
    .mockResolvedValue(ack === null ? null : { ack, data: Buffer.from(data) });
  const commands = new Commands({ tryReadIsHasDVI } as unknown as SessionAPI);
  await expect(commands.ReadHasDVISignalIn(3)).resolves.toBe(expected);
  expect(tryReadIsHasDVI).toHaveBeenCalledWith(3);
});

it('polls the first physical card for a group request and waits for a successful ACK', async () => {
  jest.useFakeTimers();
  try {
    const poll = jest.fn().mockResolvedValueOnce({ ack: 1 }).mockResolvedValue({ ack: 0 });
    const commands = new Commands({ tryReadScannerFunctionInfo: poll } as unknown as SessionAPI);
    const group = new Request(1);
    group.destination = 255;
    group.port = 255;
    group.rcvIndex = 65535;
    const ready = commands.poll(group);
    await jest.advanceTimersByTimeAsync(400);
    await ready;
    expect(poll.mock.calls).toEqual([
      [0, 0, 0],
      [0, 0, 0],
    ]);
  } finally {
    jest.useRealTimers();
  }
});

it('reads a full-length firmware remark without a terminating zero', async () => {
  const commands = new Commands({
    tryReadScanner_McuProgramRemarks: async () => ({ ack: 0, data: Buffer.from('NovaStar') }),
  } as unknown as SessionAPI);
  jest
    .spyOn(commands, 'GetScreenAllPort')
    .mockReturnValue([{ SenderIndex: 0, PortIndex: 0, ScanIndex: 0 }]);
  await expect(commands.ReadReceivingCardMCURemarks().next()).resolves.toMatchObject({
    value: 'NovaStar',
  });
});
