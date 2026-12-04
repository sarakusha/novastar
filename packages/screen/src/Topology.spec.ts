// cspell:words Topo
import path from 'node:path';

import { DviSelectModeEnum } from '@novastar/native/DviSelectMode';
import { ComplexLEDDisplayInfo } from '@novastar/native/ComplexLEDDisplayInfo';
import { GraphicsDVIPortInfo } from '@novastar/native/GraphicsDVIPortInfo';
import { NSCardTypeEnum } from '@novastar/native/NSCardType';
import { ScanBoardRegionInfo } from '@novastar/native/ScanBoardRegionInfo';
import { SimpleLEDDisplayInfo } from '@novastar/native/SimpleLEDDisplayInfo';
import { makeStruct } from '@novastar/native/common';

import type { DeviceInfo } from './DeviceInfo';
import { readSoftSpaceScreens } from './ScreenSoftSpace';
import type { SessionAPI } from './Session';
import { applyPreparedTopology, prepareLiveTopology, prepareTopology } from './Topology';
import { screenCards } from './TopologyRegions';
import { loadScreenConfig, type ScrConfig } from './screenConfigFile';
import { readTopologyVirtualMode, virtualModeCommands } from './TopologyVirtual';

const devices = Array.from(
  { length: 3 },
  () => ({ model: NSCardTypeEnum.Sender, portCount: 2, maxPackageSize: 256 }) as DeviceInfo,
);
const screen = () =>
  makeStruct(ComplexLEDDisplayInfo, {
    Type: 2,
    ScanBoardRegionInfoList: [
      makeStruct(ScanBoardRegionInfo, {
        SenderIndex: 1,
        PortIndex: 1,
        ConnectIndex: 1,
        X: 17,
        Y: 45,
        Width: 5,
        Height: 20,
      }),
      makeStruct(ScanBoardRegionInfo, {
        SenderIndex: 1,
        PortIndex: 1,
        ConnectIndex: 0,
        X: 10,
        Y: 20,
        Width: 7,
        Height: 25,
      }),
      makeStruct(ScanBoardRegionInfo, {
        SenderIndex: 1,
        PortIndex: 0,
        ConnectIndex: 0,
        X: 0,
        Y: 0,
        Width: 10,
        Height: 20,
      }),
    ],
  });
const config = (): ScrConfig => ({
  screens: [screen()],
  version: 1006,
  dviVersion: 1001,
  dviInfo: makeStruct(GraphicsDVIPortInfo, {}),
});

it('prepares absolute DVI, port bounds, sorted repeated XY file and addressed dimensions', () => {
  const plan = prepareTopology(config(), devices, [
    { MasterSenderIndex: 1, MasterPortIndex: 1, SlaveSenderIndex: 2, SlavePortIndex: 0 },
  ]);
  const find = (address: number, destination = 1) =>
    plan.geometry.find((r) => r.address === address && r.destination === destination)!;
  expect(find(0x02000024).data).toEqual(Buffer.from([24, 0]));
  expect(find(0x0200002c).data).toEqual(Buffer.from([22, 0]));
  expect(find(0x02000026).data.readUInt16LE()).toBe(65);
  expect(find(0x0200005e).data.readUInt16LE()).toBe(10);
  expect(find(0x02000060).data.readUInt16LE()).toBe(20);
  expect(find(0x03100020).data).toEqual(Buffer.from([2, 0]));
  const xy = find(0x03001000);
  expect(xy.deviceType).toBe(0);
  expect(xy.data.length).toBe(4096);
  const two = Buffer.from([0, 0, 0, 0, 7, 0, 25, 0]);
  expect(xy.data).toEqual(Buffer.concat(Array(512).fill(two)));
  expect(find(0x03000000, 2).data).toEqual(xy.data);
  expect(find(0x02000024, 2).data.readUInt16LE()).toBe(24);
  expect(xy.maxLength).toBe(256);
  expect(
    plan.geometry
      .filter((r) => r.address === 0x02000017)
      .map((r) => [r.destination, r.port, r.rcvIndex, r.data.readUInt16LE()]),
  ).toEqual([
    [1, 1, 0, 7],
    [1, 1, 1, 5],
    [1, 0, 0, 10],
  ]);
  expect(
    plan.recalculate.every(
      (r) =>
        r.deviceType === 1 &&
        r.address === 0x01000012 &&
        r.data[0] === 0xaa &&
        r.destination === 1 &&
        !r.broadcast,
    ),
  ).toBe(true);
});

it('rejects duplicate or missing cards before sending, and stops on an unsuccessful ACK', async () => {
  const bad = config();
  const invalid = screen();
  invalid.ScanBoardRegionInfoList[0].ConnectIndex =
    3 as (typeof invalid.ScanBoardRegionInfoList)[0]['ConnectIndex'];
  bad.screens.push(invalid);
  expect(() => prepareTopology(bad, devices)).toThrow(/missing receiving card/);
  const plan = prepareTopology(config(), devices);
  const send = jest.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('ACK'));
  await expect(
    applyPreparedTopology({ connection: { send } } as unknown as SessionAPI, plan),
  ).rejects.toThrow('ACK');
  expect(send).toHaveBeenCalledTimes(2);
});

it.each([
  [0, [0, 1, 2, 5, 4, 3]],
  [1, [5, 4, 3, 0, 1, 2]],
  [2, [2, 1, 0, 3, 4, 5]],
  [3, [3, 4, 5, 2, 1, 0]],
  [4, [0, 3, 4, 1, 2, 5]],
  [5, [1, 2, 5, 0, 3, 4]],
  [6, [4, 3, 0, 5, 2, 1]],
  [7, [5, 2, 1, 4, 3, 0]],
] as const)('expands simple connection pattern %i', (ConnectType, expected) => {
  const simple = makeStruct(SimpleLEDDisplayInfo, {
    Type: 0,
    SenderIndex: 1,
    X: 10,
    Y: 11,
    ScanBdCols: 3,
    ScanBdRows: 2,
    PortCols: 1,
    PortRows: 1,
    PortScanBdInfoList: [{ PortIndex: 0, ConnectType, ScanBdEndColNo: 3, ScanBdEndRowNo: 2 }],
  });
  expect(screenCards(simple).map((r) => r.card)).toEqual([...expected]);
  expect(screenCards(simple)[0]).toMatchObject({ x: 10, y: 11 });
});

it('reads CABS directly from the documented absolute area and rejects a partial read', async () => {
  const data = Buffer.from(
    JSON.stringify([
      {
        ScreenID: 'original',
        ScreenIndex: 2,
        Canvases: [
          {
            TopoStartPosition: { X: 1, Y: 2 },
            Cabinets: [
              {
                OutputID: 1,
                ConnectID: 0,
                Position: { X: 30, Y: 40 },
                Size: { Width: 64, Height: 32 },
              },
            ],
          },
        ],
      },
    ]),
  );
  const header = Buffer.alloc(512);
  header.write('CABS');
  header.writeUInt32LE(data.length, 22);
  const read = jest.fn().mockResolvedValueOnce(data).mockResolvedValueOnce(data.subarray(1));
  const session = { ReadSender_SoftwareSpace: read } as unknown as SessionAPI;
  await expect(readSoftSpaceScreens(session, 2, header)).resolves.toMatchObject([
    {
      UUID: 'original',
      ScreenIndex: 2,
      ScrType: 2,
      ScrX: 1,
      CabinetInDevice: [
        { DevID: 2, NetPort: 1, ConnectID: 0, XPos: 30, YPos: 40, Width: 64, Height: 32 },
      ],
    },
  ]);
  expect(read).toHaveBeenCalledWith(2, data.length, 0x10000);
  await expect(readSoftSpaceScreens(session, 2, header)).rejects.toThrow(/Truncated CABS/);
});

it('builds a complete geometry update from the NovaLCT SCR fixture', () => {
  const snapshot = loadScreenConfig(path.resolve(__dirname, '../../../cfg/test.scr'));
  const plan = prepareTopology(
    snapshot,
    devices.map((device) => ({ ...device, portCount: 16 })),
  );
  expect(plan.recalculate).toHaveLength(15);
  expect(
    plan.geometry
      .filter((r) => r.tag === 'SetEthernetPortScannerXYBuffer')
      .every((r) => r.data.length === 4096),
  ).toBe(true);
});

it('uses the MCTRL1600 native input mode, per-input origins, and vertical stereo data', async () => {
  const layout = screen();
  layout.ScanBoardRegionInfoList.forEach((card) => {
    card.DVIIndex = (card.PortIndex === 1 ? 2 : 1) as typeof card.DVIIndex;
  });
  const targets = devices.map((device) => ({
    ...device,
    model: NSCardTypeEnum.MCTRL1600,
    dviSelect: DviSelectModeEnum.DVI,
  }));
  const send = jest.fn().mockResolvedValue({ data: Buffer.from([8]) });
  const session = { connection: { send } } as unknown as SessionAPI;
  const plan = await prepareLiveTopology(session, { ...config(), screens: [layout] }, targets);
  expect(send.mock.calls.map(([r]) => [r.address, r.destination, r.length])).toEqual([
    [0x02000042, 1, 1],
  ]);
  const read = (address: number, tag?: string) =>
    plan.geometry.find((r) => r.address === address && (!tag || r.tag === tag))!.data;
  expect(read(0x02000089)).toEqual(Buffer.from([65, 0, 0, 0, 0, 0, 0, 0]));
  expect(read(0x0200008b)).toEqual(Buffer.from([45, 0]));
  expect(read(0x02000186)).toEqual(Buffer.from([10, 0, 20, 0, 12, 0, 45, 0]));
  expect(read(0x020001b8)).toEqual(Buffer.from([1]));
  expect(read(0x02000059)).toEqual(Buffer.from([0, 12, 0, 45, 0, 0, 0, 0, 0]));
});

it('round trips the four, three, six, and eight subpixel register banks', async () => {
  for (const [map, bank] of [
    [135, 0x02820241],
    [129, 0x02820242],
    [132, 0x02820243],
    [137, 0x02820244],
  ]) {
    const send = jest
      .fn()
      .mockResolvedValueOnce({ data: Buffer.from([map]) })
      .mockResolvedValueOnce({ data: Buffer.from([1]) })
      .mockResolvedValueOnce({ data: Buffer.from([2]) });
    // eslint-disable-next-line no-await-in-loop
    const params = await readTopologyVirtualMode(
      { connection: { send } } as unknown as SessionAPI,
      2,
    );
    expect(params.IsVirtualScreen).toBe(true);
    expect(send.mock.calls.map(([r]) => [r.destination, r.address])).toEqual([
      [2, 0x020000f0],
      [2, 0x02820000],
      [2, bank],
    ]);
    expect(virtualModeCommands(2, params).map((r) => [r.address, r.data[0]])).toEqual([
      [0x020000f0, map],
      [0x02820000, 1],
      [bank, 2],
    ]);
  }
});
