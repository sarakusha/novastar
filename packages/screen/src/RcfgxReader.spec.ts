import path from 'node:path';

import { IO, TimeoutError, type Request } from '@novastar/codec';
import Zip from 'adm-zip';
import { ChipTypeEnum } from '@novastar/native/ChipType';

import { decodeReceivingCardConfig, loadReceivingCardConfig } from './ReceivingCardConfig';
import {
  persistReceivingCardConfig,
  readReceivingCardConfig,
  readReceivingCardRegisters,
} from './RcfgxReader';
import ScreenConfigurator from './ScreenConfigurator';
import type { SessionAPI } from './Session';

const target = { sender: 2, port: 3, receivingCard: 257 };
const fixture = path.resolve(__dirname, '../../../cfg/Q8_ICND2153_40x40.rcfgx');
const original = loadReceivingCardConfig(fixture);

function transport(
  overrides: [number, Buffer][] = [],
  fail?: (request: Request) => Buffer | undefined,
  maxLength = 512,
) {
  // Populate the emulated register space with a real NovaLCT cabinet BIN. The last write wins.
  const ranges = [
    ...original.getParameters().map(({ address, data }) => ({ address, data })),
    ...overrides.map(([address, data]) => ({ address, data })),
  ];
  const send = jest.fn(async (request: Request) => {
    const forced = fail?.(request);
    if (forced) return { data: forced };
    const bytes = Buffer.alloc(request.length);
    for (const { address, data } of ranges) {
      const start = Math.max(request.address, address);
      const end = Math.min(request.address + bytes.length, address + data.length);
      if (start < end) data.copy(bytes, start - request.address, start - address, end - address);
    }
    return { data: bytes };
  });
  const session = { connection: { send, maxLength } } as unknown as SessionAPI;
  return { send, session };
}

describe('live receiving-card configuration', () => {
  it('reads one target, preserves original bytes and builds an ordered NovaLCT RCCB and XML', async () => {
    const { send, session } = transport([[0x0200_01d5, Buffer.from([0x42])]]);
    const config = await readReceivingCardConfig(session, target);
    const requests = send.mock.calls.map(([r]) => r);
    expect(requests.slice(0, 3).map((r) => [r.address, r.length])).toEqual([
      [0x0200_0200, 512],
      [0x0200_0400, 512],
      [0x0200_0000, 512],
    ]);
    expect(
      requests.every(
        (r) =>
          r.io === IO.Read &&
          r.deviceType === 1 &&
          r.destination === 2 &&
          r.port === 3 &&
          r.rcvIndex === 257 &&
          r.length <= 512,
      ),
    ).toBe(true);
    expect(config.registers.get(0x0200_0000)?.[469]).toBe(0x42);
    const saved = decodeReceivingCardConfig(config.encode());
    expect(saved.property.Brightness).toBe(255);
    expect(saved.property.StandardLedModuleProp?.DriverChipType).toBe(81);
    expect(saved.property.ChipPropey).toEqual(
      expect.objectContaining({ '@_xsi:type': 'Chip2053ExtendPropety' }),
    );
    expect(saved.property.StandardLedModuleProp?.PointTableData?.length).toBe(320);
    const xml = new Zip(config.encode()).readAsText('receiver.xml');
    expect(xml).not.toContain('<RCFGXVersion>');
    const records = saved.getParameters();
    expect(records[0]).toMatchObject({ address: 0x0100_00fa, data: Buffer.from([90]), delay: 100 });
    expect(records.find((r) => r.address === 0x0200_0000)?.data[469]).toBe(0);
    expect(records.some((r) => r.address === 0x0200_0200)).toBe(false);
    expect(records.slice(-3).map((r) => [r.address, r.data[0], r.delay])).toEqual([
      [0x4500_0250, 80, 0],
      [0x0100_00c1, 0, 3000],
      [0x0100_0012, 0, 2000],
    ]);
    const frequencyCommand = records.findIndex((r) => r.address === 0x0100_00c1);
    expect(records[frequencyCommand - 1].address).toBe(0x2600_0000);
    expect(records[frequencyCommand + 1].address).toBe(0x5000_0000);
  });

  // Captured on MCTRL300 / ICN2053. Only the first 256 bytes change with the
  // preceding request. The remaining bytes may survive unrelated reads.
  it.each([
    { echoes: [0x1300_0000, 0x1100_0000] },
    { echoes: [0x1300_0000] },
    { echoes: [0x1100_0000] },
    { echoes: [] },
  ])('excludes only confirmed echoes from a new RCFGX: $echoes', async ({ echoes }) => {
    const tables = [0x1300_0000, 0x1100_0000];
    const first = Buffer.alloc(256, 0x23);
    const second = Buffer.alloc(256, 0x45);
    let last = first;
    const { session, send } = transport(
      [],
      (request) => {
        if (request.address === 0x0300_5000) last = first;
        else if (request.address === 0x0300_5100) last = second;
        else if (tables.includes(request.address))
          return echoes.includes(request.address) ? last : first;
        else if (request.address >= 0x0300_5000 && request.address < 0x0300_5800) last = first;
        else if (
          tables.some((address) => request.address > address && request.address < address + 1024)
        )
          return Buffer.alloc(256, 0x58);
        else return undefined;
        return last;
      },
      256,
    );
    const snapshot = await readReceivingCardConfig(session, target);
    expect(snapshot.echoedRegisters ?? []).toEqual(echoes);
    const saved = decodeReceivingCardConfig(snapshot.encode()).getParameters();
    for (const address of tables) {
      expect(snapshot.registers.get(address)).toHaveLength(1024);
      const record = saved.find((r) => r.address === address);
      if (echoes.includes(address)) expect(record).toBeUndefined();
      else expect(record?.data).toEqual(Buffer.concat([first, Buffer.alloc(768, 0x58)]));
    }
    expect(
      send.mock.calls.every(
        ([req]) =>
          req.io === IO.Read &&
          req.destination === target.sender &&
          req.port === target.port &&
          req.rcvIndex === target.receivingCard &&
          req.length <= 256,
      ),
    ).toBe(true);
    expect(saved.some((r) => r.address === 0x0200_0000)).toBe(true);
  });

  it('keeps constant tables if two distinct reference pages are unavailable', async () => {
    const { session } = transport(
      [
        [0x0300_5000, Buffer.alloc(2048)],
        [0x0200_0021, Buffer.from([0])],
      ],
      undefined,
      256,
    );
    const snapshot = await readReceivingCardConfig(session, target);
    expect(snapshot.echoedRegisters).toBeUndefined();
    const addresses = snapshot.getParameters().map((record) => record.address);
    expect(addresses).toContain(0x1100_0000);
    expect(addresses).toContain(0x1300_0000);
  });

  it('refuses a capture if the reference page changes during the echo check', async () => {
    let reads = 0;
    const { session } = transport(
      [[0x0300_5100, Buffer.alloc(256, 1)]],
      (request) => {
        if (request.address === 0x0300_5000 && ++reads > 1) return Buffer.alloc(256, 0x92);
        return undefined;
      },
      256,
    );
    await expect(readReceivingCardConfig(session, target)).rejects.toThrow('changed during');
  });

  it('uses the capability and parameter tables for extended run lines, irregular points and TBS gamma', async () => {
    const { session, send } = transport([
      [0x0200_0238, Buffer.from([3])],
      [0x0200_0228, Buffer.from([16])],
      [0x0200_001d, Buffer.from([1, 2, 2, 0, 1, 2])],
      [0x0200_0000, Buffer.from([254])],
      [0x0200_0107, Buffer.from([1])],
      [0x0200_019c, Buffer.from([0x15])],
      [0x0200_0082, Buffer.from([4])],
    ]);
    const capture = await readReceivingCardRegisters(session, target);
    expect(capture.registers.get(0x4900_2000)?.length).toBe(1026);
    expect(capture.registers.has(0x0300_0000)).toBe(false);
    expect(capture.registers.get(0x3360_0000)?.length).toBe(12288);
    expect(capture.registers.get(0x4e00_0000)?.length).toBe(2048);
    expect(send.mock.calls.at(-1)?.[0].address).toBe(0x0400_0000);
    expect(capture.registers.get(0x0400_0000)?.length).toBe(
      2 * 2 * capture.registers.get(0x0200_0000)![13] * 2,
    );
  });

  it('reads the extended LS9001 RAM, saves its vendor chip object and edits it without mixed XML', async () => {
    const { session } = transport([
      [0x0200_000c, Buffer.from([255])],
      [0x0200_01f7, Buffer.from([93, 0])],
    ]);
    const snapshot = await readReceivingCardConfig(session, target);
    expect(snapshot.observed.StandardLedModuleProp.DriverChipType).toBe(ChipTypeEnum.Chip_LS9001);
    const records = snapshot.getParameters();
    for (const [address, length] of [
      [0x1000_0000, 4096],
      [0x1300_0000, 2048],
      [0x1100_0000, 2048],
      [0x0f00_0000, 4096],
    ]) {
      expect(records.find((r) => r.address === address)?.data.length).toBe(length);
    }
    expect(records.some((r) => r.address === 0x0f00_0100)).toBe(false);
    const xmlOf = (b: Buffer) => new Zip(b).readAsText('receiver.xml');
    expect(xmlOf(snapshot.encode())).toContain('<ChipCode>348</ChipCode>');
    snapshot.property.StandardLedModuleProp!.DriverChipType = ChipTypeEnum.Chip_ICN2053;
    const edited = snapshot.encode({ discardBinary: true });
    expect(xmlOf(edited)).toContain('<ChipCode>81</ChipCode>');
    expect(xmlOf(edited)).not.toContain('Chip_ICN2053');
    expect(decodeReceivingCardConfig(edited).property.StandardLedModuleProp?.DriverChipType).toBe(
      81,
    );
  });

  it('distinguishes an optional read timeout from a truncated table or an NCP-only card', async () => {
    const { session } = transport([], (request) => {
      if (request.address === 0x5000_0000) throw new TimeoutError(request);
      return undefined;
    });
    expect((await readReceivingCardRegisters(session, target)).missingRegisters).toEqual([
      0x5000_0000,
    ]);
    await expect(readReceivingCardConfig(session, target)).rejects.toThrow('0x50000000');
    const short = transport([], (request) =>
      request.address === 0x0200_0000 ? Buffer.alloc(511) : undefined,
    );
    await expect(readReceivingCardConfig(short.session, target)).rejects.toThrow('expected 512');
    expect(short.send).toHaveBeenCalledTimes(3);
    const ncp = transport([[0x0200_022e, Buffer.from([16])]]);
    await expect(readReceivingCardConfig(ncp.session, target)).rejects.toThrow('only supports NCP');
    expect(ncp.send).toHaveBeenCalledTimes(1);
  });

  it('captures unsupported driver IDs for inspection without substituting a driver in XML', async () => {
    const { session } = transport([
      [0x0200_000c, Buffer.from([255])],
      [0x0200_01f7, Buffer.from([0xff, 0xff])],
    ]);
    const capture = await readReceivingCardRegisters(session, target);
    expect(capture.registers.get(0x0200_0000)?.[503]).toBe(255);
    await expect(readReceivingCardConfig(session, target)).rejects.toThrow('driver');
  });

  it('queues an explicit addressed flash write and rejects wildcard targets before I/O', async () => {
    const { send, session } = transport();
    const controller = new ScreenConfigurator(session);
    const selected = { ...target };
    const stored = controller.persistReceivingCardConfig(selected);
    selected.port = 255;
    await stored;
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0][0]).toMatchObject({
      io: IO.Write,
      address: 0x0100_0011,
      destination: 2,
      port: 3,
      rcvIndex: 257,
      data: Buffer.from([0]),
      broadcast: false,
    });
    await expect(persistReceivingCardConfig(session, selected)).rejects.toThrow('port');
    await expect(controller.readReceivingCardConfig(selected)).rejects.toThrow('port');
    expect(send).toHaveBeenCalledTimes(1);
  });
});
