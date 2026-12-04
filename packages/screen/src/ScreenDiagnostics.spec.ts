import path from 'node:path';

import { DeviceType, ErrorType, IO, Packet, type Request, Session } from '@novastar/codec';

import { diagnoseScreen, type ScreenDiagnosticsOptions } from './ScreenDiagnostics';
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

describe('diagnoseScreen', () => {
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
