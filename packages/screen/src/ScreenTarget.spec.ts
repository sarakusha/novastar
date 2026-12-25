import { ErrorType, Session } from '@novastar/codec';
import { TestModeEnum } from '@novastar/native/TestMode';

import ScreenConfigurator, { AllPorts, AllScanBoards, AllSenders } from './ScreenConfigurator';
import type { SessionAPI } from './Session';
import type { LEDDisplayInfo } from './common';

describe('screen write targets', () => {
  const values = { overall: 1, red: 2, green: 3, blue: 4, vRed: 5 };
  function setup() {
    const session = {
      SetGlobalBrightness: jest.fn().mockResolvedValue(undefined),
      connection: { send: jest.fn(), trySend: jest.fn() },
    };
    return { session, ctrl: new ScreenConfigurator(session as unknown as SessionAPI) };
  }

  it('rejects an unknown screen before submitting a request', async () => {
    const { ctrl, session } = setup();
    await expect(ctrl.WriteBrightness(80, 3)).rejects.toThrow('Invalid screen index');
    await expect(ctrl.WriteRGBVBrightness(values, 3)).rejects.toThrow('Invalid screen index');
    expect(session.SetGlobalBrightness).not.toHaveBeenCalled();
    expect(session.connection.send).not.toHaveBeenCalled();
    expect(session.connection.trySend).not.toHaveBeenCalled();
  });

  it('does not expand a known screen with no ports to all cards', async () => {
    const { ctrl, session } = setup();
    jest.spyOn(ctrl, 'screens', 'get').mockReturnValue([{ Type: 0 }] as LEDDisplayInfo[]);
    expect(ctrl.getScreenCabinets()).toEqual([]);
    expect(ctrl.GetScreenAllPort(0, true)).toEqual([]);
    await expect(ctrl.WriteRGBVBrightness(values, 0)).resolves.toBeNull();
    await expect(ctrl.WriteBrightness(80, 0)).resolves.toBeNull();
    expect(session.SetGlobalBrightness).not.toHaveBeenCalled();
    expect(session.connection.send).not.toHaveBeenCalled();
    expect(session.connection.trySend).not.toHaveBeenCalled();
  });

  it.each([
    ['mode', (ctrl: ScreenConfigurator) => ctrl.WriteDisplayMode(TestModeEnum.Green_Mode)],
    ['gamma', (ctrl: ScreenConfigurator) => ctrl.WriteGamma(2.2)],
    ['RGBV', (ctrl: ScreenConfigurator) => ctrl.WriteRGBVBrightness(values, -1)],
  ] as const)('keeps acknowledgement and error handling for %s writes', async (_, write) => {
    const failure = new Error('connection closed');
    const trySend = jest
      .fn()
      .mockResolvedValueOnce({ ack: ErrorType.Succeeded })
      .mockResolvedValueOnce({ ack: ErrorType.UnknownCommand })
      .mockResolvedValueOnce(null)
      .mockRejectedValueOnce(failure);
    const session = new Session({ trySend } as unknown as SessionAPI['connection']);
    const ctrl = new ScreenConfigurator(session);
    await expect(write(ctrl)).resolves.toBe(true);
    await expect(write(ctrl)).resolves.toBe(false);
    await expect(write(ctrl)).resolves.toBeNull();
    await expect(write(ctrl)).rejects.toBe(failure);
  });

  it('propagates the transport failure of a broadcast', async () => {
    const { ctrl, session } = setup();
    const failure = new Error('connection closed');
    session.SetGlobalBrightness.mockRejectedValueOnce(failure);
    await expect(ctrl.WriteBrightness(20)).rejects.toBe(failure);
    expect(session.SetGlobalBrightness).toHaveBeenCalledTimes(1);
    expect(session.SetGlobalBrightness).toHaveBeenCalledWith(
      AllSenders,
      AllPorts,
      AllScanBoards,
      true,
      51,
    );
  });

  it('still sends to the remaining ports after a failed write', async () => {
    const { ctrl, session } = setup();
    jest.spyOn(ctrl, 'GetScreenAllPort').mockReturnValue([
      { SenderIndex: 0, PortIndex: 1, ScanIndex: AllScanBoards },
      { SenderIndex: 0, PortIndex: 2, ScanIndex: AllScanBoards },
    ]);
    const failure = new Error('first port');
    session.SetGlobalBrightness.mockRejectedValueOnce(failure);
    await expect(ctrl.WriteBrightness(80, 0)).rejects.toBe(failure);
    expect(session.SetGlobalBrightness.mock.calls).toEqual([
      [0, 1, AllScanBoards, true, 204],
      [0, 2, AllScanBoards, true, 204],
    ]);

    const second = new Error('second port');
    session.SetGlobalBrightness.mockRejectedValueOnce(failure).mockRejectedValueOnce(second);
    await expect(ctrl.WriteBrightness(80, 0)).rejects.toMatchObject({
      name: 'AggregateError',
      errors: [failure, second],
    });
  });

  it('preserves the explicit all-screens operation', async () => {
    const { ctrl, session } = setup();
    await expect(ctrl.WriteBrightness(100, -1)).resolves.toBeNull();
    expect(session.SetGlobalBrightness).toHaveBeenCalledWith(
      AllSenders,
      AllPorts,
      AllScanBoards,
      true,
      255,
    );
  });
});
