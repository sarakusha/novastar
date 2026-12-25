import { Duplex, PassThrough } from 'stream';

import {
  Connection,
  ErrorType,
  Packet,
  RESPONSE,
  ResponseError,
  Session,
  TimeoutError,
} from '@novastar/codec';
import { TestModeEnum } from '@novastar/native/TestMode';

import ScreenConfigurator, { AllPorts, AllScanBoards, AllSenders } from './ScreenConfigurator';
import type { SessionAPI } from './Session';
import type { LEDDisplayInfo } from './common';

describe('codec compatibility', () => {
  it('rejects both connections and sessions from a second codec before writing', () => {
    jest.isolateModules(() => {
      const other = jest.requireActual<typeof import('@novastar/codec')>('@novastar/codec');
      const stream = new PassThrough();
      const connection = new other.Connection(stream, { open: false });
      try {
        expect(() => new ScreenConfigurator(connection)).toThrow('@novastar/codec');
        expect(() => new ScreenConfigurator(new other.Session(connection))).toThrow(
          '@novastar/codec',
        );
        expect(stream.readableLength).toBe(0);
      } finally {
        stream.destroy();
      }
    });
  });

  it('reports missing native API registration when creating the configurator', () => {
    const session = new Session({} as SessionAPI['connection']);
    Object.defineProperty(session, 'SetGlobalBrightness', { value: undefined });
    expect(() => new ScreenConfigurator(session)).toThrow('@novastar/native');
  });
});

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
      false,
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
      [0, 1, AllScanBoards, false, 204],
      [0, 2, AllScanBoards, false, 204],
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
      false,
      255,
    );
  });
});

describe('brightness acknowledgements', () => {
  function fixture(timeout = 1000) {
    const writes: Packet[] = [];
    const stream = new Duplex({
      read() {},
      write(bytes, _encoding, done) {
        writes.push(new Packet(bytes));
        done();
      },
    });
    const connection = new Connection(stream, { timeout });
    const ctrl = new ScreenConfigurator(connection);
    const reply = (index: number, ack: ErrorType) => {
      const request = writes[index];
      const response = new Packet(Packet.baseSize);
      response.head = RESPONSE;
      response.destination = request.source;
      response.serno = request.serno;
      response.deviceType = request.deviceType;
      response.io = request.io;
      response.address = request.address;
      response.ack = ack;
      Packet.crc(response, true);
      stream.push(Packet.raw(response));
    };
    return { connection, ctrl, writes, reply };
  }

  it('sends one group packet per level and checks each concurrent reply', async () => {
    const { ctrl, connection, writes, reply } = fixture();
    try {
      const first = ctrl.WriteBrightness(20);
      const second = ctrl.WriteBrightness(0);
      await new Promise<void>((resolve) => setImmediate(resolve));
      expect(writes.map((p) => [p.destination, p.port, p.rcvIndex, ...p.data])).toEqual([
        [0xff, 0xff, 0xffff, 51],
        [0xff, 0xff, 0xffff, 0],
      ]);
      reply(1, ErrorType.UnknownCommand);
      await expect(second).rejects.toBeInstanceOf(ResponseError);
      reply(0, ErrorType.Succeeded);
      await expect(first).resolves.toBeNull();
    } finally {
      connection.close();
    }
  });

  it('reports a missing reply to a group write', async () => {
    const { ctrl, connection } = fixture(10);
    try {
      await expect(ctrl.WriteBrightness(50)).rejects.toBeInstanceOf(TimeoutError);
    } finally {
      connection.close();
    }
  });
});
