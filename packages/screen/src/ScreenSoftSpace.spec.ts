import { ErrorType } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import { NSCardTypeEnum } from '@novastar/native/NSCardType';
import { StandardLEDDisplayInfo } from '@novastar/native/StandardLEDDisplayInfo';
import { ScanBoardRegionInfo } from '@novastar/native/ScanBoardRegionInfo';
import { SimpleLEDDisplayInfo } from '@novastar/native/SimpleLEDDisplayInfo';
import { makeStruct } from '@novastar/native/common';

import type { DeviceInfo } from './DeviceInfo';
import type { FileInfoObject } from './FileInfo';
import ScreenConfigurator from './ScreenConfigurator';
import { readSoftSpaceScreens } from './ScreenSoftSpace';
import * as enumeration from './enumerator';
import type { SessionAPI } from './Session';
import { crc16, pack, unpack } from './common';

const checksum = (data: Buffer) => crc16(data, 0x55aa);
const checksumHeader = (image: Buffer) => image.writeUInt16LE(checksum(image.subarray(6, 512)), 4);
const sectionOffset = 8192;
const base = AddressMapping.Sender_SoftwareSpaceAddr;

async function foreignSection() {
  const opaque = Buffer.from([255, 0, 7]); // A section whose payload the screen package cannot decode.
  const info = {
    SectionFormat: [
      {
        FileType: 'Other',
        Version: '1002',
        Addr: base + sectionOffset,
        SrcLength: 3,
        DestLength: opaque.length,
        DecompressProps: '',
        CheckSum: checksum(opaque),
        Extension: 42,
      },
    ],
    Label: '試験',
  };
  const json = Buffer.from(JSON.stringify(info));
  const [props, data] = await pack(json);
  const image = Buffer.alloc(sectionOffset + opaque.length);
  image.write('NSSD');
  image.writeUInt16LE(1001, 6);
  image.writeUInt16LE(7, 8);
  image.writeUInt16LE(5, 512);
  image.write(props, 514, 'latin1');
  image.writeUInt16LE(checksum(image.subarray(512, 519)), 10);
  image.writeUInt32LE(data.length, 12);
  image.writeUInt32LE(json.length, 16);
  image.writeUInt16LE(checksum(data), 20);
  checksumHeader(image);
  data.copy(image, 1024);
  opaque.copy(image, sectionOffset);
  return { image, opaque, info };
}

function setup(images: Buffer[], senders: number[]) {
  const session = {
    connection: { maxLength: 128, send: jest.fn(async () => ({ data: Buffer.from([0]) })) },
    ReadSender_SoftwareSpace: jest.fn(async (sender: number, length: number, offset: number) =>
      offset >= images[sender].length
        ? Buffer.alloc(length)
        : images[sender].subarray(offset, offset + length),
    ),
    SetSender_ScreenConfigFlagSpace: jest.fn(),
    SetSender_SoftwareSpace: jest.fn(async (sender: number, _broadcast: boolean, data: Buffer) => {
      images[sender] = data;
    }),
  };
  const api = session as unknown as SessionAPI;
  const ctrl = new ScreenConfigurator(api);
  const device = { model: NSCardTypeEnum.Sender, maxPackageSize: 512 } as DeviceInfo;
  jest.spyOn(ctrl, 'devices', 'get').mockReturnValue(images.map(() => device));
  jest
    .spyOn(ctrl, 'screens', 'get')
    .mockReturnValue(
      senders.map((SenderIndex) =>
        makeStruct(SimpleLEDDisplayInfo, { Type: 0, SenderIndex, UUID: `test-${SenderIndex}` }),
      ),
    );
  return { ctrl, session, api };
}

describe('sender screen software space', () => {
  it('loads Quick Config only from a complete, successful response', async () => {
    const { ctrl, session, api } = setup([Buffer.alloc(512)], []);
    const data = Buffer.from([1, 0, 0, 0, 0, 0, 64, 0, 32, 0, 1, 1, 0, 1, 0]);
    const read = jest
      .fn()
      .mockResolvedValueOnce({ ack: ErrorType.UnknownCommand, data })
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ ack: ErrorType.Succeeded, data })
      .mockResolvedValueOnce({ ack: ErrorType.Succeeded, data: data.subarray(1) })
      .mockResolvedValueOnce({
        ack: ErrorType.Succeeded,
        data: Buffer.concat([data, Buffer.alloc(1)]),
      });
    Object.assign(session, { tryReadSender_ScreenConfigSpace: read });
    const discover = jest.spyOn(enumeration, 'default').mockResolvedValue([...ctrl.devices]);
    try {
      const loaded = new ScreenConfigurator(api);
      await loaded.reload();
      expect(loaded.screens).toEqual([]);
      await loaded.reload();
      expect(loaded.screens).toEqual([]);
      await loaded.reload();
      expect(loaded.screens).toMatchObject([{ SenderIndex: 0, PixelColsInScanBd: 64 }]);
      await expect(loaded.reload()).rejects.toThrow(RangeError);
      expect(loaded.screens).toEqual([]);
      await expect(loaded.reload()).rejects.toThrow(RangeError);
      expect(loaded.screens).toEqual([]);
    } finally {
      discover.mockRestore();
    }
  });

  it('updates only the selected sender and retains other section bytes and metadata on repeat saves', async () => {
    const { image, info, opaque } = await foreignSection();
    const images = [Buffer.alloc(512), image];
    const { ctrl, session, api } = setup(images, [1]);
    await ctrl.save();
    await ctrl.save();
    expect(session.SetSender_ScreenConfigFlagSpace.mock.calls).toEqual([
      [1, false, [85, 0]],
      [1, false, [85, 0]],
    ]);
    expect(session.connection.maxLength).toBe(128);
    const saved = images[1];
    const directory = JSON.parse(
      await unpack(
        saved.subarray(514, 519),
        saved.readUInt32LE(16),
        saved.subarray(1024, 1024 + saved.readUInt32LE(12)),
      ),
    );
    expect(directory.Label).toEqual(info.Label);
    const [existing, screen] = directory.SectionFormat as FileInfoObject[];
    expect(existing).toEqual(info.SectionFormat[0]);
    expect(
      saved.subarray(existing.Addr - base, existing.Addr - base + existing.DestLength),
    ).toEqual(opaque);
    expect(screen.FileType).toBe('ScreenDataType');
    await expect(readSoftSpaceScreens(api, 1, saved.subarray(0, 512))).resolves.toMatchObject([
      { DeviceID: 1, UUID: 'test-1' },
    ]);
  });

  it('reassembles a standard screen split between two physical senders', async () => {
    const images = [Buffer.alloc(512), Buffer.alloc(512)];
    const { ctrl, api } = setup(images, []);
    const screen = makeStruct(StandardLEDDisplayInfo, {
      Type: 1,
      UUID: 'shared',
      ScanBoardCols: 2,
      ScanBoardRows: 1,
      ScannerRegionList: [
        makeStruct(ScanBoardRegionInfo, { SenderIndex: 0, Width: 40, Height: 40, X: 0 }),
        makeStruct(ScanBoardRegionInfo, { SenderIndex: 1, Width: 40, Height: 40, X: 40 }),
      ],
    });
    jest.spyOn(ctrl, 'screens', 'get').mockReturnValue([screen]);
    await ctrl.save();
    const discover = jest.spyOn(enumeration, 'default').mockResolvedValue([...ctrl.devices]);
    try {
      const loaded = new ScreenConfigurator(api);
      await loaded.reload();
      expect(loaded.screens).toMatchObject([
        {
          UUID: 'shared',
          ScannerRegionList: [
            { SenderIndex: 0, X: 0 },
            { SenderIndex: 1, X: 40 },
          ],
        },
      ]);
    } finally {
      discover.mockRestore();
    }
  });

  it('retains the live NSSD UUID and sparse grid when reading and persisting a snapshot', async () => {
    const images = [Buffer.alloc(512)];
    const { ctrl, session, api } = setup(images, [0]);
    const original = makeStruct(StandardLEDDisplayInfo, {
      Type: 1,
      UUID: 'read-persist',
      ScanBoardCols: 2,
      ScanBoardRows: 1,
      ScannerRegionList: [
        makeStruct(ScanBoardRegionInfo, {
          SenderIndex: 0,
          Width: 40,
          Height: 20,
          X: 4,
          ColIndexInScreen: 0,
        }),
        makeStruct(ScanBoardRegionInfo, { Width: 0, Height: 0, ColIndexInScreen: 1 }),
      ],
    });
    jest.spyOn(ctrl, 'screens', 'get').mockReturnValue([original]);
    await ctrl.save();
    const discover = jest.spyOn(enumeration, 'default').mockResolvedValue([...ctrl.devices]);
    try {
      const loaded = new ScreenConfigurator(api);
      const snapshot = await loaded.readTopology();
      expect(discover).toHaveBeenCalledWith(api, false);
      expect(snapshot.screens[0]).toMatchObject({
        UUID: 'read-persist',
        VirtualModeParams: { IsVirtualScreen: false },
        ScannerRegionList: [
          { Width: 40, X: 4 },
          { Width: 0, Height: 0 },
        ],
      });
      expect(snapshot.screens[0]).not.toBe(loaded.screens[0]);
      expect(session.connection.send).toHaveBeenCalledTimes(1);
      await loaded.persistTopology(snapshot);
      await expect(readSoftSpaceScreens(api, 0, images[0].subarray(0, 512))).resolves.toMatchObject(
        [{ UUID: 'read-persist' }],
      );
    } finally {
      discover.mockRestore();
    }
  });

  it('checks every sender before writing any flag or data', async () => {
    const { image } = await foreignSection();
    image[sectionOffset] = 0;
    const { ctrl, session } = setup([Buffer.alloc(512), image], [0, 1]);
    await expect(ctrl.save()).rejects.toThrow('section checksum');
    expect(session.SetSender_ScreenConfigFlagSpace).not.toHaveBeenCalled();
    expect(session.SetSender_SoftwareSpace).not.toHaveBeenCalled();
    expect(session.connection.maxLength).toBe(128);
  });

  it('rejects an absent sender before accessing hardware', async () => {
    const { ctrl, session } = setup([Buffer.alloc(512)], [1]);
    await expect(ctrl.save()).rejects.toThrow('Invalid topology sender');
    expect(session.ReadSender_SoftwareSpace).not.toHaveBeenCalled();
    expect(session.SetSender_ScreenConfigFlagSpace).not.toHaveBeenCalled();
  });
});
