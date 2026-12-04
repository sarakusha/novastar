// cspell:ignore Readback
import path from 'node:path';

import { IO, TimeoutError, type Request } from '@novastar/codec';

import {
  configFromReadback,
  loadReceivingCardConfig,
  ReceivingCardConfig,
} from './ReceivingCardConfig';
import { verifyReceivingCardConfig } from './RcfgxVerifier';
import ScreenConfigurator from './ScreenConfigurator';
import { encodeScannerBinData } from './ScannerBinData';
import type { SessionAPI } from './Session';

const fixture = path.resolve(__dirname, '../../../cfg/Q8_ICND2153_40x40.rcfgx');
const original = loadReceivingCardConfig(fixture);
const target = { sender: 2, port: 3, receivingCard: 257 };
const bytes = (address: number, values: number[], delay = 0) => ({
  address,
  data: Buffer.from(values),
  delay,
});
const configOf = (...writes: ReturnType<typeof bytes>[]) =>
  configFromReadback(
    { StandardLedModuleProp: { ModulePixelCols: 40 } },
    encodeScannerBinData(writes),
  );

function transport(
  overrides: ReturnType<typeof bytes>[] = [],
  reply?: (request: Request) => Buffer | undefined,
) {
  const ranges = [...original.getParameters(), ...overrides];
  const send = jest.fn(async (request: Request) => {
    const forced = reply?.(request);
    if (forced) return { data: forced };
    const data = Buffer.alloc(request.length);
    for (const range of ranges) {
      const start = Math.max(request.address, range.address);
      const end = Math.min(request.address + data.length, range.address + range.data.length);
      if (start < end)
        range.data.copy(data, start - request.address, start - range.address, end - range.address);
    }
    return { data };
  });
  const session = { connection: { send, maxLength: 256 } } as unknown as SessionAPI;
  return { session, send };
}

describe('verifyReceivingCardConfig', () => {
  it('compares the real Q8 settings, reports coverage, and reads only the selected card', async () => {
    const { session, send } = transport();
    const result = await verifyReceivingCardConfig(session, target, original);
    expect(result.status).toBe('incomplete');
    expect(result.observedDriverChipType).toBe(81);
    expect(result.comparisons.every((c) => c.status === 'match')).toBe(true);
    expect(result.comparisons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'Width', expected: 200, actual: 200 }),
        expect.objectContaining({ field: 'Height', expected: 320, actual: 320 }),
        expect.objectContaining({ field: 'Brightness', expected: 255 }),
        expect.objectContaining({ field: 'DriverType', expected: 81 }),
        expect.objectContaining({ field: 'RealBrightnessOf2053', actual: 255, expected: 255 }),
        expect.objectContaining({ field: 'ModulePointTable', length: 320, differentBytes: 0 }),
      ]),
    );
    expect(result.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ address: 0x01000012, reason: 'command' }),
        expect.objectContaining({ address: 0x01000012, reason: 'transfer-timing' }),
        expect.objectContaining({ address: 0x0e000000, reason: 'no-stable-readback' }),
      ]),
    );
    const addresses = send.mock.calls.map(([r]) => r.address);
    expect(addresses).toEqual([
      0x02000200, 0x02000300, 0x02000000, 0x02000100, 0x03000000, 0x03000100, 0x05000000,
      0x05000100, 0x05000200, 0x05000300, 0x05000400, 0x05000500,
    ]);
    for (const [request] of send.mock.calls) {
      expect(request).toMatchObject({
        io: IO.Read,
        deviceType: 1,
        destination: 2,
        port: 3,
        rcvIndex: 257,
      });
    }
  });

  it('reports both little-endian sizes and exact point-table offsets when the card differs', async () => {
    const { session } = transport([
      bytes(0x02000017, [0x2c, 1, 0x41, 1]),
      bytes(0x03000001, [0x7f, 0x7e]),
      bytes(0x02000001, [14]),
      bytes(0x0200000c, [82]),
    ]);
    const result = await verifyReceivingCardConfig(session, target, original);
    expect(result.status).toBe('mismatch');
    const changed = result.comparisons.filter((c) => c.status === 'mismatch');
    expect(changed).toHaveLength(5);
    expect(changed).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'Width', expected: 200, actual: 300 }),
        expect.objectContaining({ field: 'Height', expected: 320, actual: 321 }),
        expect.objectContaining({ field: 'Brightness', expected: 255, actual: 14 }),
        expect.objectContaining({ field: 'DriverType', expected: 81, actual: 82 }),
        expect.objectContaining({
          field: 'ModulePointTable',
          firstDifferenceAddress: 0x03000001,
          differentBytes: 2,
          expected: 15,
          actual: 127,
        }),
      ]),
    );
  });

  it('merges later and overlapping RCCB writes and compares only specified bytes of each field', async () => {
    const config = configOf(
      bytes(0x02000017, [0xba, 0xca, 0x40]),
      bytes(0x02000017, [200]),
      bytes(0x02000018, [0]),
      bytes(0x03000001, [15]),
      bytes(0x03000005, [15]),
    );
    const { session, send } = transport([bytes(0x0200001a, [17])]);
    const result = await verifyReceivingCardConfig(session, target, config);
    expect(result.status).toBe('match');
    expect(result.skipped).toEqual([]);
    expect(result.comparisons).toMatchObject([
      { field: 'Width', kind: 'integer', expected: 200, actual: 200, length: 2 },
      { field: 'Height', kind: 'bytes', offset: 0, length: 1 },
      { field: 'ModulePointTable', kind: 'bytes', offset: 1, length: 1 },
      { field: 'ModulePointTable', kind: 'bytes', offset: 5, length: 1 },
    ]);
    expect(send.mock.calls.slice(-2).map(([r]) => [r.address, r.length])).toEqual([
      [0x03000001, 1],
      [0x03000005, 1],
    ]);
  });

  it('keeps command-only and unsupported records unverifiable and uses live table selection', async () => {
    const config = configOf(
      bytes(0x01000011, [0]),
      bytes(0x45000250, [80]),
      bytes(0x02000200, [12]),
      bytes(0x010000fa, [90]),
      bytes(0x020001d5, [0]),
      bytes(0x03000000, [1]),
      bytes(0x49002000, [0x40]),
      bytes(0x04000000, [8]),
      bytes(0xff001234, [0]),
    );
    const { session, send } = transport([
      bytes(0x02000238, [1]),
      bytes(0x0200001d, [1, 2]),
      bytes(0x49002000, [0x40]),
    ]);
    const result = await verifyReceivingCardConfig(session, target, config);
    expect(result.status).toBe('incomplete');
    expect(result.comparisons).toMatchObject([
      { field: 'ModulePointTable', address: 0x49002000, length: 1 },
    ]);
    expect(result.skipped).toHaveLength(8);
    expect(result.skipped.map((s) => s.reason)).toEqual([
      'command',
      'command',
      'not-applied',
      'not-applied',
      'vendor-normalized',
      'no-stable-readback',
      'no-stable-readback',
      'no-stable-readback',
    ]);
    expect(send).toHaveBeenCalledTimes(5);
    const regular = transport([bytes(0x02000021, [1]), bytes(0x04000000, [8])]);
    const cabinet = await verifyReceivingCardConfig(
      regular.session,
      target,
      configOf(bytes(0x04000000, [9])),
    );
    expect(cabinet.comparisons).toMatchObject([
      { field: 'CabinetPointTable', actual: 8, expected: 9, status: 'mismatch' },
    ]);
  });

  it('reports failed table reads without comparing partial replies; required failures reject', async () => {
    const transportWithFailure = transport([], (r) => {
      if (r.address === 0x03000100) throw new TimeoutError(r);
      if (r.address === 0x05000400) return Buffer.alloc(17);
      return undefined;
    });
    const result = await verifyReceivingCardConfig(transportWithFailure.session, target, original);
    expect(result.status).toBe('incomplete');
    expect(
      result.comparisons.some(
        (c) => c.field === 'ModulePointTable' || c.field === 'BlueGammaTable',
      ),
    ).toBe(false);
    expect(result.skipped.filter((r) => r.reason === 'read-failed')).toMatchObject([
      { field: 'ModulePointTable', length: 320 },
      { field: 'BlueGammaTable', length: 512, detail: expect.stringContaining('expected 256') },
    ]);
    const short = transport([], (r) => (r.address === 0x02000000 ? Buffer.alloc(1) : undefined));
    await expect(verifyReceivingCardConfig(short.session, target, original)).rejects.toThrow(
      'expected 256',
    );
    const ncp = transport([bytes(0x0200022e, [16])]);
    await expect(verifyReceivingCardConfig(ncp.session, target, original)).rejects.toThrow(
      'only supports NCP',
    );
  });

  it('observes an edited byte change on the selected card after applying the compiled archive', async () => {
    const edits = loadReceivingCardConfig(fixture);
    edits.property.Brightness = 42;
    edits.property.RealBrightnessOf2053 = 37;
    const writes: ReturnType<typeof bytes>[] = [];
    const { session } = transport([], (request) => {
      if (request.io === IO.Write) {
        expect([request.destination, request.port, request.rcvIndex]).toEqual([
          target.sender,
          target.port,
          target.receivingCard,
        ]);
        writes.push(bytes(request.address, [...request.data]));
        return Buffer.alloc(0);
      }
      if (!writes.length) return undefined;
      const data = Buffer.alloc(request.length);
      for (const write of writes) {
        const start = Math.max(request.address, write.address);
        const end = Math.min(request.address + data.length, write.address + write.data.length);
        if (start < end)
          write.data.copy(
            data,
            start - request.address,
            start - write.address,
            end - write.address,
          );
      }
      return data;
    });
    const screen = new ScreenConfigurator(session);
    const before = await screen.verifyReceivingCardConfig(target, edits);
    expect(before.status).toBe('mismatch');
    jest.useFakeTimers({ doNotFake: ['Date'] });
    try {
      const applying = screen.applyReceivingCardConfig(target, edits);
      await jest.runAllTimersAsync();
      await applying;
    } finally {
      jest.useRealTimers();
    }
    const after = await screen.verifyReceivingCardConfig(target, edits);
    expect(after.status).toBe('incomplete');
    expect(after.comparisons.every((item) => item.status === 'match')).toBe(true);
    expect(after.comparisons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'Brightness', actual: 42, expected: 42 }),
        expect.objectContaining({ field: 'RealBrightnessOf2053', actual: 37, expected: 37 }),
      ]),
    );
  });

  it('captures file and target before entering the controller queue', async () => {
    const config = loadReceivingCardConfig(fixture);
    const selected = { ...target };
    const { session, send } = transport();
    const verification = new ScreenConfigurator(session).verifyReceivingCardConfig(
      selected,
      config,
    );
    config.property.Width = 2;
    selected.receivingCard = 3;
    expect((await verification).comparisons).toContainEqual(
      expect.objectContaining({ field: 'Width', expected: 200 }),
    );
    expect(send.mock.calls.every(([request]) => request.rcvIndex === target.receivingCard)).toBe(
      true,
    );
  });

  it('validates targets and sendable snapshots before any traffic', async () => {
    const { session, send } = transport();
    const edited = loadReceivingCardConfig(fixture);
    edited.property.Width = 42;
    await expect(verifyReceivingCardConfig(session, target, edited)).rejects.toThrow(
      'properties changed',
    );
    await expect(
      verifyReceivingCardConfig(session, target, ReceivingCardConfig.fromProperty(edited.property)),
    ).rejects.toThrow('sendable RCCB');
    await expect(
      verifyReceivingCardConfig(session, { ...target, port: 255 }, original),
    ).rejects.toThrow('port');
    expect(send).not.toHaveBeenCalled();
  });
});
