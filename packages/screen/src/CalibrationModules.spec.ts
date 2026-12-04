import { ErrorType, IO, Packet, ResponseError, TimeoutError, type Request } from '@novastar/codec';

import { inspectModuleFlash, waitForCalibrationReady } from './CalibrationModules';
import type { SessionAPI } from './Session';

const target = { sender: 2, port: 3, receivingCard: 257 };
const idle = 0x02000200;
const capabilities = 0x02000220;
const verify = 0x01000074;
const topology = 0x03002000;
const hardware = 0x03003010;
const presence = 0x03003400;
const integrity = 0x03006000;

function configuredTopology(rows: number, columns: number, populated: readonly number[]) {
  const data = Buffer.alloc(4096);
  data.set([2, 5, rows, columns]);
  for (const index of populated) {
    const offset = (index + 1) * 16;
    data[offset] = 5;
    data.writeUInt16LE(40 * Math.floor(index / rows), offset + 5);
    data.writeUInt16LE(32 * (index % rows), offset + 7);
    data.writeUInt16LE(40, offset + 9);
    data.writeUInt16LE(32, offset + 11);
  }
  return data;
}

function coefficientTable(values: readonly number[]) {
  const result = Buffer.alloc(16 * values.length);
  values.forEach((value, index) => {
    result[index * 16] = value;
  });
  return result;
}

function capabilityTable(moduleFlags = 0, advanced = true) {
  const data = Buffer.alloc(64);
  data[2] = moduleFlags;
  data[24] = advanced ? 0x08 : 0;
  return data;
}

function transport(
  blocks = new Map<number, Buffer>(),
  maxLength = 4096,
  reply?: (request: Request) => Buffer | undefined,
) {
  const transactions: Array<{ request: Request; at: number }> = [];
  const send = jest.fn(async (request: Request) => {
    transactions.push({ request, at: performance.now() });
    const from = reply?.(request);
    if (from) return { data: from };
    for (const [address, data] of [...blocks].sort(([left], [right]) => right - left)) {
      const offset = request.address - address;
      if (offset >= 0 && offset < data.length) {
        return { data: data.subarray(offset, offset + request.length) };
      }
    }
    return { data: Buffer.alloc(request.length) };
  });
  const session = { connection: { send, maxLength } } as unknown as SessionAPI;
  return { session, send, transactions };
}

function fixture(
  layout = configuredTopology(2, 2, [0, 1, 3]),
  hardwareCodes = [5, 5, 3, 5],
  presenceBytes = [5, 5, 0, 5],
  integrityBytes = [0x53, 0x53, 0, 0x53],
) {
  return new Map<number, Buffer>([
    [capabilities, capabilityTable()],
    [topology, layout],
    [hardware, Buffer.from(hardwareCodes.flatMap((status) => [status, 2, 0x34, 0x12]))],
    [presence, coefficientTable(presenceBytes)],
    [integrity, coefficientTable(integrityBytes)],
  ]);
}

describe('module flash inspection', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('checks extended capability, independent of byte 2, and reads results in column order', async () => {
    const { session, transactions } = transport(fixture());
    const result = inspectModuleFlash(session, target);
    await jest.advanceTimersByTimeAsync(999);
    expect(transactions.map(({ request }) => request.address)).toEqual([
      idle,
      capabilities,
      verify,
    ]);
    await jest.advanceTimersByTimeAsync(1);
    expect(transactions.map(({ request }) => request.address)).toEqual([
      idle,
      capabilities,
      verify,
      idle,
      topology,
      hardware,
      presence,
      verify,
    ]);
    await jest.advanceTimersByTimeAsync(1000);
    await expect(result).resolves.toMatchObject({
      status: 'ready',
      verification: 'coefficients',
      rows: 2,
      columns: 2,
      modules: [
        {
          row: 0,
          column: 0,
          x: 0,
          y: 0,
          width: 40,
          height: 32,
          status: 'present',
          expectedFlash: true,
          rawStatus: 5,
          flashType: 2,
          checksum: 0x1234,
          coefficientPresence: 'present',
          rawCoefficientPresence: 5,
          integrity: 'valid',
          rawIntegrity: 0x53,
        },
        { row: 1, column: 0, x: 0, y: 32, status: 'present' },
        { row: 0, column: 1, status: 'absent', expectedFlash: false, rawStatus: 3 },
        { row: 1, column: 1, x: 40, y: 32, status: 'present' },
      ],
    });
    expect(
      transactions.map(({ request }) => [request.io, request.address, request.length]),
    ).toEqual([
      [IO.Read, idle, 256],
      [IO.Read, capabilities, 64],
      [IO.Write, verify, 1],
      [IO.Read, idle, 256],
      [IO.Read, topology, 4096],
      [IO.Read, hardware, 16],
      [IO.Read, presence, 64],
      [IO.Write, verify, 1],
      [IO.Read, idle, 256],
      [IO.Read, topology, 4096],
      [IO.Read, hardware, 16],
      [IO.Read, presence, 64],
      [IO.Read, integrity, 64],
    ]);
    const writes = transactions.filter(({ request }) => request.io === IO.Write);
    expect(writes.map(({ request }) => request.data[0])).toEqual([9, 10]);
    expect(writes.every(({ request }) => request.broadcast === false)).toBe(true);
    for (const { request } of transactions) {
      expect(request).toMatchObject({ destination: 2, port: 3, rcvIndex: 257, deviceType: 1 });
    }
  });

  it.each([0, 0x40, 0x80])(
    'uses hardware-only command 4 for legacy capability %i',
    async (flags) => {
      const blocks = fixture();
      blocks.set(capabilities, capabilityTable(flags, false));
      const { session, transactions } = transport(blocks);
      const result = inspectModuleFlash(session, target);
      await jest.advanceTimersByTimeAsync(1000);
      const report = await result;
      expect(report).toMatchObject({
        status: 'ready',
        verification: 'hardware-only',
        modules: [
          {
            coefficientPresence: 'unknown',
            rawCoefficientPresence: undefined,
            integrity: 'unknown',
            rawIntegrity: undefined,
          },
          { status: 'present' },
          { status: 'absent' },
          { status: 'present' },
        ],
      });
      expect(transactions.map(({ request }) => request.address)).toEqual([
        idle,
        capabilities,
        verify,
        idle,
        topology,
        hardware,
      ]);
      expect(transactions[2].request.data).toEqual(Buffer.from([4]));
    },
  );

  it('returns no topology for a zero header and does not read result tables', async () => {
    const { session, transactions } = transport(new Map([[capabilities, capabilityTable()]]));
    const result = inspectModuleFlash(session, target);
    await jest.advanceTimersByTimeAsync(1000);
    await expect(result).resolves.toEqual({
      status: 'no-topology',
      verification: 'coefficients',
      rows: 0,
      columns: 0,
      modules: [],
    });
    expect(transactions.map(({ request }) => request.address)).toEqual([
      idle,
      capabilities,
      verify,
      idle,
      topology,
    ]);
  });

  it.each([
    [1, 2, 3, 4],
    [2, 5, 16, 16],
    [2, 5, 0, 1],
  ])('rejects malformed or oversized topology header (%i, %i, %i, %i)', async (...header) => {
    const bytes = Buffer.alloc(4096);
    bytes.set(header);
    const { session, transactions } = transport(fixture(bytes));
    const result = expect(inspectModuleFlash(session, target)).rejects.toThrow(
      'Invalid module flash topology',
    );
    await jest.advanceTimersByTimeAsync(1000);
    await result;
    expect(transactions.map(({ request }) => request.address)).toEqual([
      idle,
      capabilities,
      verify,
      idle,
      topology,
    ]);
  });

  it.each([
    {
      layout: configuredTopology(1, 1, []),
      rawStatus: 3,
      moduleStatus: 'absent',
      status: 'no-module-flash',
    },
    {
      layout: configuredTopology(1, 1, []),
      rawStatus: 5,
      moduleStatus: 'fault',
      status: 'module-fault',
    },
    {
      layout: configuredTopology(1, 1, [0]),
      rawStatus: 3,
      moduleStatus: 'fault',
      status: 'module-fault',
    },
  ])(
    'reports $status from topology and hardware status $rawStatus',
    async ({ layout, rawStatus, moduleStatus, status }) => {
      const { session } = transport(fixture(layout, [rawStatus], [5], [0x53]));
      const result = inspectModuleFlash(session, target);
      await jest.advanceTimersByTimeAsync(1000);
      await expect(result).resolves.toMatchObject({
        status,
        modules: [{ status: moduleStatus, rawStatus }],
      });
    },
  );

  it('requires nonzero geometry for a populated slot', async () => {
    const layout = configuredTopology(1, 1, [0]);
    layout.writeUInt16LE(0, 16 + 9);
    const { session } = transport(fixture(layout, [5], [5], [0x53]));
    const result = inspectModuleFlash(session, target);
    await jest.advanceTimersByTimeAsync(1000);
    await expect(result).resolves.toMatchObject({ status: 'module-fault' });
  });

  it('propagates an advanced command failure without attempting the legacy check', async () => {
    const reply = new Packet(Packet.baseSize);
    reply.ack = ErrorType.UnknownCommand;
    const failure = new ResponseError(reply);
    const { session, transactions } = transport(fixture(), 4096, (request) => {
      if (request.address === verify && request.data[0] === 10) throw failure;
      return undefined;
    });
    const result = expect(inspectModuleFlash(session, target)).rejects.toBe(failure);
    await jest.advanceTimersByTimeAsync(1000);
    await result;
    expect(
      transactions
        .filter(({ request }) => request.address === verify)
        .map(({ request }) => request.data[0]),
    ).toEqual([9, 10]);
  });

  it.each([
    [1, 0x53, 'absent', 'unknown', 'no-coefficients'],
    [5, 0x51, 'present', 'invalid', 'invalid-coefficients'],
    [5, 0x52, 'present', 'unknown', 'unverified'],
    [5, 0x63, 'present', 'unknown', 'unverified'],
    [0, 0x53, 'unknown', 'unknown', 'unverified'],
    [2, 0x53, 'unknown', 'unknown', 'unverified'],
  ])(
    'requires normal coefficient presence %i and integrity %i',
    async (rawPresence, rawIntegrity, coefficientPresence, decodedIntegrity, status) => {
      const { session, transactions } = transport(
        fixture(configuredTopology(1, 1, [0]), [5], [rawPresence], [rawIntegrity]),
      );
      const result = inspectModuleFlash(session, target);
      await jest.advanceTimersByTimeAsync(2000);
      await expect(result).resolves.toMatchObject({
        status,
        modules: [{ coefficientPresence, integrity: decodedIntegrity }],
      });
      expect(
        transactions
          .filter(({ request }) => request.address === verify)
          .map(({ request }) => request.data[0]),
      ).toEqual(rawPresence === 5 ? [9, 10] : [9]);
    },
  );

  it('supports all 255 slots in a full topology block', async () => {
    const codes = Array(255).fill(3);
    codes[254] = 5;
    const values = Array(255).fill(0);
    const { session } = transport(
      fixture(
        configuredTopology(15, 17, [254]),
        codes,
        values.map((value, index) => (index === 254 ? 5 : value)),
        values.map((value, index) => (index === 254 ? 0x53 : value)),
      ),
      256,
    );
    const result = inspectModuleFlash(session, target);
    await jest.advanceTimersByTimeAsync(2000);
    const report = await result;
    expect(report.status).toBe('ready');
    expect(report.modules).toHaveLength(255);
    expect(report.modules[254]).toMatchObject({ row: 14, column: 16, status: 'present' });
  });

  it.each([idle, capabilities, topology + 256, hardware, presence, integrity])(
    'rejects a short reply at %i',
    async (address) => {
      const { session } = transport(fixture(), 256, (request) =>
        request.address === address ? Buffer.alloc(request.length - 1) : undefined,
      );
      const result = expect(inspectModuleFlash(session, target)).rejects.toThrow(
        `Invalid calibration reply at 0x${address.toString(16)}`,
      );
      await jest.advanceTimersByTimeAsync(2000);
      await result;
    },
  );

  it('polls fresh requests about every 500 ms after both kinds of timeout', async () => {
    const { session, transactions } = transport(new Map(), 4096, (request) => {
      if (transactions.length === 1) throw new TimeoutError(request);
      if (transactions.length === 2) {
        const reply = new Packet(Packet.baseSize);
        reply.ack = ErrorType.Timeout;
        throw new ResponseError(reply);
      }
      return undefined;
    });
    const result = waitForCalibrationReady(session, target, 3000);
    await jest.advanceTimersByTimeAsync(1000);
    await result;
    expect(transactions.map(({ at }) => at)).toEqual([0, 500, 1000]);
    expect(new Set(transactions.map(({ request }) => request.serno)).size).toBe(3);
  });

  it('propagates other ACK failures without retrying', async () => {
    const reply = new Packet(Packet.baseSize);
    reply.ack = ErrorType.UnknownCommand;
    const failure = new ResponseError(reply);
    const { session, send } = transport(new Map(), 4096, () => {
      throw failure;
    });
    await expect(waitForCalibrationReady(session, target, 3000)).rejects.toBe(failure);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('retries a transient CRC error while polling readiness for a flash check', async () => {
    const reply = new Packet(Packet.baseSize);
    reply.ack = ErrorType.ResponseCRCError;
    const { session, transactions } = transport(fixture(), 4096, (request) => {
      if (request.address === idle && transactions.length === 4) throw new ResponseError(reply);
      return undefined;
    });
    const operation = inspectModuleFlash(session, target);
    await jest.runAllTimersAsync();
    expect((await operation).status).toBe('ready');
    expect(
      transactions.filter(({ request }) => request.address === idle).map(({ at }) => at),
    ).toEqual([0, 1000, 1300, 2300]);
  });

  it('ends a readiness wait at its deadline even when the transport does not settle', async () => {
    const { session, send } = transport();
    send.mockImplementation(() => new Promise(() => {}));
    const result = expect(waitForCalibrationReady(session, target, 700)).rejects.toThrow(
      TimeoutError,
    );
    await jest.advanceTimersByTimeAsync(701);
    await result;
    expect(send).toHaveBeenCalledTimes(1);
  });
});
