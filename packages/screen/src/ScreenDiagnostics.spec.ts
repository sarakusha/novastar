import path from 'node:path';

import { DeviceType, ErrorType, IO, Packet, type Request, Session } from '@novastar/codec';

import {
  diagnoseReceivingCard,
  diagnoseScreen,
  startBitErrorMeasurement,
  type ScreenDiagnosticsOptions,
} from './ScreenDiagnostics';
import ScreenConfigurator from './ScreenConfigurator';
import { loadScreenConfig } from './screenConfigFile';
import type { SessionAPI } from './Session';

function reply(data = Buffer.alloc(0), ack = ErrorType.Succeeded): Packet {
  const packet = new Packet(Packet.baseSize + data.length);
  packet.ack = ack;
  data.copy(packet.data);
  return packet;
}

function transport() {
  const trySend = jest.fn<Promise<Packet | null>, [Request<boolean>]>();
  const session = new Session({ trySend } as unknown as SessionAPI['connection']);
  const requests = () =>
    trySend.mock.calls.map(([request]) => ({
      address: request.address,
      destination: request.destination,
      deviceType: request.deviceType,
      io: request.io,
      length: request.length,
      port: request.port,
      receivingCard: request.rcvIndex,
      broadcast: request.broadcast === true,
    }));
  return { session, trySend, requests };
}

describe('receiving card model diagnostics', () => {
  const target = { sender: 2, port: 4, receivingCard: 300 };
  const status = reply(Buffer.alloc(82));
  const sharedId = reply(Buffer.from([0x06, 0x41]));

  it('reads one little-endian model ID at the selected address only when requested', async () => {
    const { session, trySend, requests } = transport();
    trySend
      .mockResolvedValueOnce(status)
      .mockResolvedValueOnce(status)
      .mockResolvedValueOnce(reply(Buffer.from([0x08, 0x45])));
    const controller = new ScreenConfigurator(session);
    expect(await controller.diagnoseReceivingCard(target)).not.toHaveProperty('model');
    const card = await controller.diagnoseReceivingCard(target, { model: true });
    expect(card.model).toEqual({
      outcome: 'ok',
      value: {
        modelId: 0x4508,
        models: [
          {
            modelId: 0x4508,
            name: 'A5S',
            supportsFontLibrary: true,
            supportsGammaTable: true,
            supportsFunctionTable: true,
          },
        ],
      },
    });
    expect(requests()).toMatchObject([
      { address: 0x0a00_0000, length: 82 },
      { address: 0x0a00_0000, length: 82 },
      {
        address: 0,
        length: 2,
        destination: 2,
        port: 4,
        receivingCard: 300,
        deviceType: DeviceType.ReceivingCard,
        io: IO.Read,
        broadcast: false,
      },
    ]);
  });

  it('keeps all matches and unknown IDs without extra reads, skipping unreachable cards', async () => {
    const { session, trySend, requests } = transport();
    trySend
      .mockResolvedValueOnce(reply(Buffer.alloc(2)))
      .mockResolvedValueOnce(status)
      .mockResolvedValueOnce(reply(Buffer.from([0x01, 0x43])))
      .mockResolvedValueOnce(status)
      .mockResolvedValueOnce(reply(Buffer.from([0xff, 0xff])))
      .mockResolvedValueOnce(null);
    const report = await new ScreenConfigurator(session).diagnoseScreen({
      receivingCards: [target, { ...target, port: 5 }, { ...target, port: 6 }, target],
      model: true,
    });
    const [shared, unknown, missing] = report.senders[0].receivingCards;
    expect(shared.model).toEqual({
      outcome: 'ok',
      value: {
        modelId: 0x4301,
        models: ['MRV330Q-X', 'MRV332-X', 'MRV336'].map((name) => ({
          modelId: 0x4301,
          name,
          supportsFontLibrary: false,
          supportsGammaTable: false,
          supportsFunctionTable: true,
        })),
      },
    });
    expect(unknown.model).toEqual({ outcome: 'ok', value: { modelId: 0xffff, models: [] } });
    expect(missing).not.toHaveProperty('model');
    expect(requests()).toHaveLength(6);
  });

  it.each([
    [null, { outcome: 'timeout' }],
    [
      reply(Buffer.from([8, 0x45]), ErrorType.UnknownCommand),
      { outcome: 'negative-ack', ack: ErrorType.UnknownCommand },
    ],
    [reply(Buffer.from([8])), { outcome: 'invalid-response', expectedBytes: 2, actualBytes: 1 }],
  ] as const)(
    'preserves status and counter on a failed model probe (%#)',
    async (response, expected) => {
      const { session, trySend } = transport();
      trySend
        .mockResolvedValueOnce(status)
        .mockResolvedValueOnce(reply(Buffer.from([5, 1, 0])))
        .mockResolvedValueOnce(response);
      const card = await diagnoseReceivingCard(session, target, { bitErrors: true, model: true });
      expect(card).toMatchObject({
        status: { outcome: 'ok' },
        bitErrors: { outcome: 'ok', value: 1 },
        model: expected,
      });
      expect(trySend).toHaveBeenCalledTimes(3);
    },
  );

  it.each([
    [0x50, 0, 'MRV412-N'],
    [0x51, 1, 'MRV416-N'],
  ] as const)(
    'uses the low nibble of hardware byte %i for a shared ID',
    async (byte, hardwareId, name) => {
      const { session, trySend, requests } = transport();
      trySend
        .mockResolvedValueOnce(status)
        .mockResolvedValueOnce(sharedId)
        .mockResolvedValueOnce(reply(Buffer.from([byte])));
      const card = await diagnoseReceivingCard(session, target, { model: true });
      expect(card.model).toMatchObject({
        outcome: 'ok',
        value: {
          modelId: 0x4106,
          hardwareId: { outcome: 'ok', value: hardwareId },
          models: [{ modelId: 0x4106, name, hardwareId }],
        },
      });
      expect(requests()).toMatchObject([
        { address: 0x0a00_0000, length: 82 },
        { address: 0, length: 2 },
        {
          address: 0x0200_0509,
          length: 1,
          destination: 2,
          port: 4,
          receivingCard: 300,
          deviceType: DeviceType.ReceivingCard,
          io: IO.Read,
          broadcast: false,
        },
      ]);
      expect(trySend.mock.calls[2][0].timeout).toBe(3000);
    },
  );

  it.each([
    [null, { outcome: 'timeout' }],
    [
      reply(Buffer.from([0x50]), ErrorType.UnknownCommand),
      { outcome: 'negative-ack', ack: ErrorType.UnknownCommand },
    ],
    [reply(), { outcome: 'invalid-response', expectedBytes: 1, actualBytes: 0 }],
    [reply(Buffer.from([0x41])), { outcome: 'unavailable', marker: 0x41 }],
    [reply(Buffer.from([0x5f])), { outcome: 'ok', value: 15 }],
  ] as const)(
    'preserves all candidates when the hardware probe cannot resolve the ID (%#)',
    async (response, hardwareId) => {
      const { session, trySend } = transport();
      trySend
        .mockResolvedValueOnce(status)
        .mockResolvedValueOnce(sharedId)
        .mockResolvedValueOnce(response);
      const card = await diagnoseReceivingCard(session, target, { model: true });
      expect(card.model).toMatchObject({
        outcome: 'ok',
        value: {
          modelId: 0x4106,
          hardwareId,
          models: [{ name: 'MRV-N' }, { name: 'MRV412-N' }, { name: 'MRV416-N' }],
        },
      });
      expect(trySend).toHaveBeenCalledTimes(3);
    },
  );
});

describe('receiving card Ethernet diagnostics', () => {
  const target = { sender: 2, port: 4, receivingCard: 300 };
  const status = reply(Buffer.alloc(82));

  it.each([
    [Buffer.from([5, 0, 0]), { outcome: 'ok', value: 0 }],
    [Buffer.from([5, 0x34, 0x12]), { outcome: 'ok', value: 0x1234 }],
    [Buffer.from([5, 255, 255]), { outcome: 'ok', value: 65535 }],
    [Buffer.from([255, 0, 0]), { outcome: 'unavailable', marker: 255 }],
    [Buffer.from([0, 1, 0]), { outcome: 'unavailable', marker: 0 }],
    [Buffer.from([5, 0]), { outcome: 'invalid-response', expectedBytes: 3, actualBytes: 2 }],
  ] as const)('decodes an addressed counter %p without clearing it', async (bytes, result) => {
    const { session, trySend, requests } = transport();
    trySend.mockResolvedValueOnce(status).mockResolvedValueOnce(reply(bytes));
    const controller = new ScreenConfigurator(session);
    const selected = { ...target };
    const pending = controller.diagnoseReceivingCard(selected, { bitErrors: true });
    selected.receivingCard++;
    await expect(pending).resolves.toMatchObject({
      target,
      status: { outcome: 'ok' },
      bitErrors: result,
    });
    expect(requests()).toMatchObject([
      { address: 0x0a00_0000, length: 82 },
      { address: 0x0200_014a, length: 3 },
    ]);
    for (const request of requests())
      expect(request).toMatchObject({
        destination: 2,
        port: 4,
        receivingCard: 300,
        deviceType: DeviceType.ReceivingCard,
        io: IO.Read,
        broadcast: false,
      });
  });

  it('ignores a valid-looking zero counter in an MCTRL300 timeout reply', async () => {
    const { session, trySend } = transport();
    // USB capture, MCTRL300 port 1, receiver 1. Timeout packets can carry a full payload.
    trySend
      .mockResolvedValueOnce(status)
      .mockResolvedValueOnce(reply(Buffer.from([5, 0, 0]), ErrorType.Timeout))
      .mockResolvedValueOnce(reply(Buffer.alloc(82), ErrorType.Timeout));
    const probe = () => diagnoseReceivingCard(session, target, { bitErrors: true });
    const timeout = { outcome: 'timeout', ack: ErrorType.Timeout };
    expect((await probe()).bitErrors).toEqual(timeout);
    expect(await probe()).toEqual({ target, status: timeout });
    expect(trySend).toHaveBeenCalledTimes(3);
  });

  it('keeps status and counter failures separate, skipping counters on unreachable cards', async () => {
    const { session, trySend, requests } = transport();
    const ack = ErrorType.UnknownCommand;
    trySend
      .mockResolvedValueOnce(reply(Buffer.alloc(2)))
      .mockResolvedValueOnce(status)
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(status)
      .mockResolvedValueOnce(reply(Buffer.alloc(0), ack));
    const report = await diagnoseScreen(session, {
      receivingCards: [target, { ...target, port: 5 }, { ...target, port: 6 }, target],
      bitErrors: true,
    });
    const cards = report.senders[0].receivingCards;
    expect(cards).toMatchObject([
      { status: { outcome: 'ok' }, bitErrors: { outcome: 'timeout' } },
      { status: { outcome: 'timeout' } },
      { status: { outcome: 'ok' }, bitErrors: { outcome: 'negative-ack', ack } },
    ]);
    expect(cards[1]).not.toHaveProperty('bitErrors');
    expect(requests()).toHaveLength(6);
    expect(requests().every(({ io }) => io === IO.Read)).toBe(true);
  });

  it('starts only the selected measurement once, waits for ACK and never retries a failed command', async () => {
    const { session } = transport();
    const send = jest
      .fn<Promise<Packet>, [Request<boolean>]>()
      .mockResolvedValueOnce(reply())
      .mockRejectedValueOnce(new Error('timeout'));
    Object.assign(session.connection, { send });
    const controller = new ScreenConfigurator(session);
    const selected = { ...target };
    const pending = controller.startBitErrorMeasurement(selected);
    selected.port++;
    await pending;
    const [[request]] = send.mock.calls;
    expect(request).toMatchObject({
      destination: 2,
      port: 4,
      rcvIndex: 300,
      deviceType: DeviceType.ReceivingCard,
      address: 0x0100_0076,
      io: IO.Write,
      broadcast: false,
    });
    expect(request.data).toEqual(Buffer.from([5]));
    await expect(controller.startBitErrorMeasurement(target)).rejects.toThrow('timeout');
    expect(send).toHaveBeenCalledTimes(2);
  });

  it('rejects wildcard addresses before probing or starting a measurement', async () => {
    const { session, trySend } = transport();
    const wildcard = { ...target, port: 255 };
    await expect(diagnoseReceivingCard(session, wildcard)).rejects.toThrow(RangeError);
    await expect(startBitErrorMeasurement(session, wildcard)).rejects.toThrow(RangeError);
    expect(trySend).not.toHaveBeenCalled();
  });
});

describe('diagnoseScreen', () => {
  it('adds summaries without extra requests and compares a snapshot of the previous report', async () => {
    const { session, trySend, requests } = transport();
    const controller = new ScreenConfigurator(session);
    const options = { receivingCards: [{ sender: 0, port: 0, receivingCard: 0 }], bitErrors: true };
    for (const count of [4, 9]) {
      trySend
        .mockResolvedValueOnce(reply(Buffer.from([1, 0])))
        .mockResolvedValueOnce(reply(Buffer.alloc(82)))
        .mockResolvedValueOnce(reply(Buffer.from([5, count, 0])));
    }
    const previous = await controller.diagnoseScreen({ ...options, summary: true });
    expect(previous.summary?.ports[0].bitErrors[0]).toEqual({
      receivingCard: 0,
      current: 4,
      change: 'baseline',
    });
    const pending = controller.diagnoseScreen({ ...options, previous });
    Object.assign(previous.senders[0].receivingCards[0].bitErrors!, { value: 99 });
    const result = await pending;
    expect(result.summary?.ports[0].bitErrors[0]).toEqual({
      receivingCard: 0,
      current: 9,
      previous: 4,
      delta: 5,
      change: 'increased',
    });
    expect(result).not.toHaveProperty('previous');
    expect(requests()).toHaveLength(6);
    expect(requests().every(({ io }) => io === IO.Read)).toBe(true);
  });
  it('uses the controller layout by default and snapshots explicitly selected addresses', async () => {
    const { session, trySend } = transport();
    trySend.mockImplementation(async (request) => reply(Buffer.alloc(request.length)));
    const controller = new ScreenConfigurator(session);
    const layout = loadScreenConfig(path.join(__dirname, '../../../cfg/test.scr'));
    jest.spyOn(controller, 'screens', 'get').mockReturnValue(layout.screens);
    const report = await controller.diagnoseScreen();
    expect(report.senders.flatMap((sender) => sender.receivingCards)).toHaveLength(15);
    const selected = { sender: 2, port: 3, receivingCard: 7 };
    const pending = controller.diagnoseScreen({ receivingCards: [selected] });
    selected.receivingCard = 8;
    await expect(pending).resolves.toMatchObject({
      senders: [{ sender: 2, receivingCards: [{ target: { receivingCard: 7 } }] }],
    });
  });
  it('only reads sender zero by default, before discovery', async () => {
    const { session, trySend, requests } = transport();
    trySend.mockResolvedValueOnce(reply(Buffer.from([0x34, 0x12])));
    await expect(diagnoseScreen(session)).resolves.toEqual({
      senders: [
        {
          sender: 0,
          controller: { outcome: 'ok', value: { modelId: 0x1234 } },
          receivingCards: [],
        },
      ],
    });
    expect(requests()).toEqual([
      {
        address: 0x0000_0002,
        destination: 0,
        deviceType: DeviceType.SendingCard,
        io: IO.Read,
        length: 2,
        port: 0,
        receivingCard: 0,
        broadcast: false,
      },
    ]);
  });

  it('probes each exact address once and continues past timeouts, negative ACKs and short replies', async () => {
    const { session, trySend, requests } = transport();
    const ack = ErrorType.UnknownCommand;
    const card = { sender: 4, port: 3, receivingCard: 9 };
    const failed = { ...card, receivingCard: 15 };
    const short = { ...card, port: 1 };
    const timedOut = { sender: 2, port: 7, receivingCard: 0 };
    const telemetry = Buffer.alloc(82);
    telemetry[0] = 0x81;
    telemetry[1] = 25;
    trySend
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(reply(telemetry))
      .mockResolvedValueOnce(reply(Buffer.alloc(0), ack))
      .mockResolvedValueOnce(reply(Buffer.alloc(81)))
      .mockResolvedValueOnce(reply(Buffer.from([0x1])))
      .mockResolvedValueOnce(reply(Buffer.alloc(0), ErrorType.Timeout));

    await expect(
      diagnoseScreen(session, {
        senders: [4, 4],
        receivingCards: [card, failed, short, timedOut, card],
      }),
    ).resolves.toEqual({
      senders: [
        {
          sender: 4,
          controller: { outcome: 'timeout' },
          receivingCards: [
            {
              target: card,
              status: {
                outcome: 'ok',
                value: expect.objectContaining({
                  tempInfoInScanCard: { IsValid: 1, Value: -12.5 },
                }),
              },
            },
            { target: failed, status: { outcome: 'negative-ack', ack } },
            {
              target: short,
              status: { outcome: 'invalid-response', expectedBytes: 82, actualBytes: 81 },
            },
          ],
        },
        {
          sender: 2,
          controller: { outcome: 'invalid-response', expectedBytes: 2, actualBytes: 1 },
          receivingCards: [
            { target: timedOut, status: { outcome: 'timeout', ack: ErrorType.Timeout } },
          ],
        },
      ],
    });
    expect(
      requests().map(({ destination, port, receivingCard }) => [destination, port, receivingCard]),
    ).toEqual([
      [4, 0, 0],
      [4, 3, 9],
      [4, 3, 15],
      [4, 1, 9],
      [2, 0, 0],
      [2, 7, 0],
    ]);
    expect(requests()[1]).toMatchObject({
      address: 0x0a00_0000,
      deviceType: DeviceType.ReceivingCard,
      length: 82,
    });
    expect(requests().every(({ io, broadcast }) => io === IO.Read && !broadcast)).toBe(true);
  });

  it('rejects wildcard and invalid targets before any I/O', async () => {
    const { session, trySend } = transport();
    await expect(diagnoseScreen(session, { senders: [0, 255] })).rejects.toThrow(RangeError);
    await expect(
      diagnoseScreen(session, {
        senders: [0],
        receivingCards: [{ sender: 0, port: 1, receivingCard: 65535 }],
      }),
    ).rejects.toThrow(RangeError);
    expect(trySend).not.toHaveBeenCalled();
  });

  it('rejects an unrecognized count mode before any I/O', async () => {
    const { session, trySend } = transport();
    const receiverCounts = 'unexpected' as ScreenDiagnosticsOptions['receiverCounts'];
    await expect(diagnoseScreen(session, { receiverCounts })).rejects.toThrow(TypeError);
    expect(trySend).not.toHaveBeenCalled();
  });

  it('reads the firmware count table without triggering a measurement', async () => {
    const { session, trySend, requests } = transport();
    const counts = Buffer.alloc(19);
    counts.set([2, 0, 0, 0, 1, 5, 1, 255]);
    trySend.mockResolvedValueOnce(reply(Buffer.alloc(2))).mockResolvedValueOnce(reply(counts));
    const { senders } = await diagnoseScreen(session, { senders: [3], receiverCounts: 'read' });
    expect(senders[0].receiverCounts).toEqual({
      mode: 'read',
      status: { outcome: 'ok', value: [{ port: 1, count: 261 }] },
    });
    expect(requests()).toHaveLength(2);
    expect(requests()[1]).toMatchObject({
      address: 0x0280_0010,
      destination: 3,
      deviceType: DeviceType.SendingCard,
      io: IO.Read,
      length: 19,
      broadcast: false,
    });
  });

  it('uses the addressed NovaLCT trigger and polls the count table until ready', async () => {
    jest.useFakeTimers();
    try {
      const { session, trySend, requests } = transport();
      const pending = Buffer.alloc(19, 1);
      const complete = Buffer.alloc(19);
      complete.set([2, 1, 3, 0, 255]);
      trySend
        .mockResolvedValueOnce(reply(Buffer.alloc(2)))
        .mockResolvedValueOnce(reply())
        .mockResolvedValueOnce(reply(pending))
        .mockResolvedValueOnce(reply(complete));
      const result = diagnoseScreen(session, { receiverCounts: 'refresh' });
      await jest.advanceTimersByTimeAsync(2999);
      expect(requests()).toHaveLength(2);
      expect(requests()[1]).toMatchObject({
        address: 0x0280_0000,
        destination: 0,
        deviceType: DeviceType.SendingCard,
        io: IO.Write,
        length: 1,
        port: 0,
        receivingCard: 255,
        broadcast: false,
      });
      expect(trySend.mock.calls[1][0].data).toEqual(Buffer.from([1]));
      await jest.advanceTimersByTimeAsync(3001);
      const { senders } = await result;
      expect(requests()).toHaveLength(4);
      expect(senders[0].receiverCounts).toEqual({
        mode: 'refresh',
        trigger: { outcome: 'ok', value: undefined },
        status: { outcome: 'ok', value: [{ port: 0, count: 3 }] },
      });
    } finally {
      jest.useRealTimers();
    }
  });

  it('reports a failed trigger without reading a stale count table', async () => {
    const { session, trySend } = transport();
    const ack = ErrorType.UnknownCommand;
    trySend
      .mockResolvedValueOnce(reply(Buffer.alloc(2)))
      .mockResolvedValueOnce(reply(Buffer.alloc(0), ack));
    const { senders } = await diagnoseScreen(session, { receiverCounts: 'refresh' });
    expect(senders[0].receiverCounts).toEqual({
      mode: 'refresh',
      trigger: { outcome: 'negative-ack', ack },
    });
    expect(trySend).toHaveBeenCalledTimes(2);
  });
});
