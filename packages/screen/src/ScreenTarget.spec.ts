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
    expect(session.connection.send).not.toHaveBeenCalled();
    expect(session.connection.trySend).not.toHaveBeenCalled();
  });

  it('preserves the explicit all-screens operation', async () => {
    const { ctrl, session } = setup();
    await ctrl.WriteBrightness(100, -1);
    expect(session.SetGlobalBrightness).toHaveBeenCalledWith(
      AllSenders,
      AllPorts,
      AllScanBoards,
      true,
      255,
    );
  });
});
