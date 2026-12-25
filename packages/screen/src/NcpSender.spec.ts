import { Duplex } from 'stream';

import { Connection, ErrorType, Packet, RESPONSE, ResponseError, Session } from '@novastar/codec';

import type { NcpCabinetConfig } from './NcpConfig';
import { sendNcpCabinetConfig } from './NcpSender';
import type { SessionAPI } from './Session';

describe('sendNcpCabinetConfig', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('follows NovaLCT delay and readiness polling semantics', async () => {
    jest.useFakeTimers();
    const send = jest.fn().mockResolvedValue(undefined);
    const trySend = jest
      .fn()
      .mockResolvedValueOnce({ ack: ErrorType.Timeout })
      .mockResolvedValueOnce({ ack: ErrorType.Succeeded })
      .mockResolvedValueOnce({ ack: ErrorType.Succeeded });
    const session = { connection: { send, trySend, maxLength: 512 } } as unknown as SessionAPI;
    const cabinet = {
      parameters: [
        {
          address: 0x0100_00a8,
          data: Buffer.from([1]),
          delay: 100,
          pollingTime: 2000,
          pollingWaitTime: 0x8064,
        },
      ],
    } as NcpCabinetConfig;

    const sending = sendNcpCabinetConfig(
      session,
      cabinet,
      { sender: 0, port: 0, receivingCard: 0 },
      {
        allReceivingCards: true,
        readinessTargets: [
          { sender: 0, port: 0, receivingCard: 0 },
          { sender: 0, port: 1, receivingCard: 0 },
        ],
      },
    );
    await jest.advanceTimersByTimeAsync(99);
    expect(send.mock.calls[0]?.[0]).toMatchObject({
      destination: 0xff,
      port: 0xff,
      rcvIndex: 0xffff,
    });
    expect(trySend).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);
    expect(trySend).toHaveBeenCalledTimes(1);
    expect(trySend.mock.calls[0][0]).toMatchObject({
      address: 0x0200_0001,
      length: 16,
      deviceType: 1,
      timeout: 5000,
    });
    await jest.advanceTimersByTimeAsync(199);
    expect(trySend).toHaveBeenCalledTimes(1);
    await jest.advanceTimersByTimeAsync(1);
    expect(trySend).toHaveBeenCalledTimes(3);
    expect(trySend.mock.calls[2]?.[0]).toMatchObject({ port: 1, rcvIndex: 0 });
    await jest.advanceTimersByTimeAsync(1099);
    let completed = false;
    void sending.then(() => {
      completed = true;
    });
    await jest.advanceTimersByTimeAsync(1);
    await sending;
    expect(completed).toBe(true);
  });

  it.each([false, true])(
    'keeps validated addresses and options across progress callbacks (broadcast change: %s)',
    async (enableBroadcast) => {
      jest.useFakeTimers();
      const send = jest.fn().mockResolvedValue(undefined);
      const trySend = jest.fn().mockResolvedValue({ ack: ErrorType.Succeeded });
      const session = { connection: { send, trySend, maxLength: 512 } } as unknown as SessionAPI;
      const parameter = {
        address: 0x0100_00a8,
        data: Buffer.from([1]),
        delay: 0,
        pollingTime: 2000,
        pollingWaitTime: 0,
      };
      const cabinet = {
        parameters: [parameter, { ...parameter, pollingTime: 0 }],
      } as NcpCabinetConfig;
      const target = { sender: 1, port: 2, receivingCard: 3 };
      const probe = { sender: 4, port: 5, receivingCard: 6 };
      const broadcast = { sender: 255, port: 255, receivingCard: 65535 };
      const onProgress = jest.fn((): void => {
        if (!enableBroadcast) Object.assign(target, broadcast);
        Object.assign(probe, broadcast);
        options.readinessTargets.push(broadcast);
        options.allReceivingCards = enableBroadcast;
        options.onProgress = jest.fn();
      });
      const options = { allReceivingCards: false, readinessTargets: [probe], onProgress };
      const sending = sendNcpCabinetConfig(session, cabinet, target, options);
      await jest.advanceTimersByTimeAsync(1000);
      await sending;

      expect(send).toHaveBeenCalledTimes(2);
      expect(send.mock.calls[1][0]).toMatchObject({ destination: 1, port: 2, rcvIndex: 3 });
      expect(trySend).toHaveBeenCalledTimes(1);
      expect(trySend.mock.calls[0][0]).toMatchObject({ destination: 4, port: 5, rcvIndex: 6 });
      expect(onProgress).toHaveBeenCalledTimes(2);
    },
  );

  it('waits for each TCP acknowledgement and stops on a failed chunk before polling', async () => {
    const writes: Packet[] = [];
    const stream = new Duplex({
      read() {},
      write(bytes, _encoding, done) {
        writes.push(new Packet(bytes));
        done();
      },
    });
    const connection = new Connection(stream, { maxLength: 2 });
    const session = new Session(connection);
    const reply = (request: Packet, ack: ErrorType) => {
      const response = new Packet(Packet.baseSize);
      Object.assign(response, {
        head: RESPONSE,
        destination: request.source,
        source: request.destination,
        deviceType: request.deviceType,
        port: request.port,
        rcvIndex: request.rcvIndex,
        io: request.io,
        serno: request.serno,
        address: request.address,
        ack,
      });
      Packet.crc(response, true);
      stream.push(Packet.raw(response));
    };
    const parameter = {
      address: 0x0300_0000,
      data: Buffer.alloc(6),
      delay: 0,
      pollingTime: 2000,
      pollingWaitTime: 0,
    };
    const cabinet = { parameters: [parameter, parameter] } as NcpCabinetConfig;
    const tick = () => new Promise<void>((resolve) => setImmediate(resolve));
    try {
      const sending = sendNcpCabinetConfig(session, cabinet, {
        sender: 1,
        port: 2,
        receivingCard: 3,
      });
      await tick();
      expect(writes.map((p) => p.address)).toEqual([parameter.address]);
      reply(writes[0], ErrorType.Succeeded);
      await tick();
      expect(writes.map((p) => p.address)).toEqual([parameter.address, parameter.address + 2]);
      reply(writes[1], ErrorType.UnknownCommand);
      await expect(sending).rejects.toBeInstanceOf(ResponseError);
      await tick();
      expect(writes).toHaveLength(2);
    } finally {
      connection.close();
    }
  });

  it('reports progress for each transport chunk', async () => {
    const send = jest.fn().mockResolvedValue(undefined);
    const onProgress = jest.fn();
    const session = {
      connection: { send, trySend: jest.fn(), maxLength: 512 },
    } as unknown as SessionAPI;
    const cabinet = {
      parameters: [
        {
          address: 0x0300_0000,
          data: Buffer.alloc(1025),
          delay: 0,
          pollingTime: 0,
          pollingWaitTime: 0,
        },
      ],
    } as NcpCabinetConfig;

    await sendNcpCabinetConfig(
      session,
      cabinet,
      { sender: 0, port: 0, receivingCard: 0 },
      {
        onProgress,
      },
    );

    expect(send).toHaveBeenCalledTimes(3);
    expect(onProgress.mock.calls.map(([progress]) => progress.completedBytes)).toEqual([
      512, 1024, 1025,
    ]);
    expect(onProgress.mock.lastCall?.[0]).toMatchObject({
      completed: 1,
      total: 1,
      totalBytes: 1025,
    });
  });
});
