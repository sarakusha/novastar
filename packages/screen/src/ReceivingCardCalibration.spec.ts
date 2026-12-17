import { PassThrough } from 'node:stream';

import { Connection, DeviceType, ErrorType, IO, Packet, ResponseError } from '@novastar/codec';

import ScreenConfigurator from './ScreenConfigurator';
import Session from './Session';

const card = { sender: 2, port: 3, receivingCard: 0x123 };
const source = 0x02000052;
const readiness = 0x02000200;
const capability = 0x02000220;
const checkFlash = 0x01000074;
const topology = 0x03002000;
const flashStatus = 0x03003010;
const load = 0x01000007;
const save = 0x01000004;

const read = (address: number, length: number) => [IO.Read, address, length, []];
const write = (address: number, value: number) => [IO.Write, address, 1, [value]];
const inspectWithoutFlashResults = [
  read(source, 1),
  read(readiness, 256),
  read(capability, 64),
  write(checkFlash, 4),
  read(readiness, 256),
  read(topology, 4096),
];
const inspect = [...inspectWithoutFlashResults, read(flashStatus, 4)];
const preview = [...inspect, write(load, 0), read(readiness, 256)];
const persist = [...preview, write(save, 0), read(readiness, 256)];

function response(data = Buffer.alloc(0)) {
  const packet = new Packet(Packet.baseSize + data.length);
  packet.length = data.length;
  data.copy(packet.data);
  return packet;
}

function setup({ hasTopology = true }: { hasTopology?: boolean } = {}) {
  const layout = Buffer.alloc(4096);
  if (hasTopology) {
    layout.set([2, 5, 1, 1]);
    layout[16] = 5;
    layout.writeUInt16LE(64, 25);
    layout.writeUInt16LE(48, 27);
  }
  const replies = new Map([
    [source, Buffer.from([0])],
    [readiness, Buffer.alloc(256, 0xa5)],
    [capability, Buffer.alloc(64)],
    [topology, layout],
    [flashStatus, Buffer.from([5, 2, 0x34, 0x12])],
  ]);
  const connection = new Connection(new PassThrough(), { open: false, maxLength: 4096 });
  const send = jest.spyOn(connection, 'send').mockImplementation(async (request) => {
    if (request.io === IO.Write) return response();
    const data = replies.get(request.address);
    if (!data) throw new Error(`Unexpected read at 0x${request.address.toString(16)}`);
    return response(data);
  });
  const requests = () => send.mock.calls.map(([request]) => request);
  const transactions = () =>
    requests().map(({ io, address, length, data }) => [io, address, length, [...data]]);
  return { screen: new ScreenConfigurator(new Session(connection)), send, requests, transactions };
}

const legacyReport = {
  source: { source: 'receiving-card-flash', raw: 0 },
  flash: {
    status: 'ready',
    verification: 'hardware-only',
    modules: [
      {
        row: 0,
        column: 0,
        status: 'present',
        width: 64,
        height: 48,
        checksum: 0x1234,
        coefficientPresence: 'unknown',
        integrity: 'unknown',
      },
    ],
  },
};

describe('receiving-card calibration through ScreenConfigurator', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('inspects one legacy card using its full 16-bit receiving-card index', async () => {
    const { screen, requests, transactions } = setup();
    const result = screen.inspectReceivingCardCalibration(card);
    await jest.runAllTimersAsync();
    await expect(result).resolves.toMatchObject({ target: card, ...legacyReport });
    expect(transactions()).toEqual(inspect);

    for (const request of requests()) {
      expect(request).toMatchObject({
        destination: 2,
        deviceType: DeviceType.ReceivingCard,
        port: 3,
        rcvIndex: 0x123,
      });
      if (request.io === IO.Write) expect(request.broadcast).toBe(false);
    }
  });

  it.each([
    ['omitted', undefined, preview, false],
    ['false', { persist: false }, preview, false],
    ['true', { persist: true }, persist, true],
  ] as const)(
    'loads with persist %s and waits for each write',
    async (_, options, expected, persisted) => {
      const { screen, transactions } = setup();
      const operation = screen.restoreReceivingCardCalibration(card, options);
      await jest.runAllTimersAsync();
      await expect(operation).resolves.toMatchObject({ target: card, ...legacyReport, persisted });
      expect(transactions()).toEqual(expected);
    },
  );

  it('saves only active RAM coefficients on the original physical target', async () => {
    const { screen, requests, transactions } = setup();
    const selected = { ...card };
    const saved = screen.persistReceivingCardCalibration(selected);
    selected.sender++;
    await jest.runAllTimersAsync();
    await expect(saved).resolves.toBeUndefined();
    expect(transactions()).toEqual([write(save, 0), read(readiness, 256)]);
    expect(requests()[0]).toMatchObject({
      destination: card.sender,
      port: card.port,
      rcvIndex: card.receivingCard,
      deviceType: DeviceType.ReceivingCard,
      broadcast: false,
    });
  });

  it('rejects invalid persistence targets before sending', async () => {
    const { screen, send } = setup();
    await expect(screen.persistReceivingCardCalibration({ ...card, port: -1 })).rejects.toThrow(
      RangeError,
    );
    expect(send).not.toHaveBeenCalled();
  });

  it.each([save, readiness])('stops after a save-only failure at %i', async (address) => {
    const { screen, send, transactions } = setup();
    const original = send.getMockImplementation()!;
    send.mockImplementation(async (request) => {
      if (request.address === address) throw new Error('transfer failed');
      return original(request);
    });
    const rejected = expect(screen.persistReceivingCardCalibration(card)).rejects.toThrow(
      'save to receiving-card flash',
    );
    await jest.runAllTimersAsync();
    await rejected;
    expect(transactions()).toEqual(
      address === save ? [write(save, 0)] : [write(save, 0), read(readiness, 256)],
    );
  });

  it('does not load or save when inspection finds no topology', async () => {
    const { screen, transactions } = setup({ hasTopology: false });
    const inspected = screen.inspectReceivingCardCalibration(card);
    await jest.runAllTimersAsync();
    await expect(inspected).resolves.toMatchObject({
      target: card,
      flash: { status: 'no-topology', modules: [] },
    });

    const rejected = expect(
      screen.restoreReceivingCardCalibration(card, { persist: true }),
    ).rejects.toThrow('no-topology');
    await jest.runAllTimersAsync();
    await rejected;
    expect(transactions()).toEqual([...inspectWithoutFlashResults, ...inspectWithoutFlashResults]);
  });

  it.each([
    ['load acknowledgement', inspect.length, [...inspect, write(load, 0)]],
    ['poll after load', inspect.length + 1, preview],
    ['save acknowledgement', preview.length, [...preview, write(save, 0)]],
    ['poll after save', preview.length + 1, persist],
  ])('stops without retrying a write after an error at %s', async (_, failedCall, expected) => {
    const { screen, send, transactions } = setup();
    const original = send.getMockImplementation();
    send.mockImplementation(async (request) => {
      if (send.mock.calls.length !== failedCall + 1) return original?.(request);
      const packet = response();
      packet.ack = ErrorType.UnknownCommand;
      throw new ResponseError(packet);
    });
    const rejected = expect(
      screen.restoreReceivingCardCalibration(card, { persist: true }),
    ).rejects.toThrow();
    await jest.runAllTimersAsync();
    await rejected;
    expect(transactions()).toEqual(expected);
  });

  it('retries readiness after a load timeout without sending load again', async () => {
    const { screen, send, transactions } = setup();
    const original = send.getMockImplementation()!;
    send.mockImplementation(async (request) => {
      if (send.mock.calls.length === inspect.length + 2) {
        const packet = response();
        packet.ack = ErrorType.Timeout;
        throw new ResponseError(packet);
      }
      return original(request);
    });

    const result = screen.restoreReceivingCardCalibration(card, { persist: true });
    await jest.runAllTimersAsync();
    await expect(result).resolves.toMatchObject({ persisted: true });
    expect(transactions()).toEqual([
      ...preview,
      read(readiness, 256),
      write(save, 0),
      read(readiness, 256),
    ]);
  });

  it('rejects a non-boolean persist option before accessing hardware', async () => {
    const { screen, send } = setup();
    await expect(
      screen.restoreReceivingCardCalibration(card, { persist: 'false' as unknown as boolean }),
    ).rejects.toThrow(TypeError);
    expect(send).not.toHaveBeenCalled();
  });

  it('keeps the queued target and persist option supplied at the time of the call', async () => {
    const { screen, requests, transactions } = setup();
    const selection = { sender: 4, port: 5, receivingCard: 0x234 };
    const originalSelection = { ...selection };
    const options = { persist: false };

    const first = screen.inspectReceivingCardCalibration(card);
    const queued = screen.restoreReceivingCardCalibration(selection, options);
    selection.sender = 6;
    selection.port = 7;
    selection.receivingCard = 8;
    options.persist = true;

    await jest.runAllTimersAsync();
    await first;
    await expect(queued).resolves.toMatchObject({ target: originalSelection, persisted: false });
    expect(transactions()).toEqual([...inspect, ...preview]);
    for (const request of requests().slice(inspect.length)) {
      expect(request).toMatchObject({ destination: 4, port: 5, rcvIndex: 0x234 });
    }
  });

  it('finishes a restore before another configurator checks the same card on this connection', async () => {
    const { screen, transactions } = setup();
    const second = new ScreenConfigurator(screen.session);
    const restore = screen.restoreReceivingCardCalibration(card, { persist: true });
    const inspection = second.inspectReceivingCardCalibration(card);
    await jest.runAllTimersAsync();
    await Promise.all([restore, inspection]);
    expect(transactions()).toEqual([...persist, ...inspect]);
  });
});
