import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { ComplexLEDDisplayInfo } from '@novastar/native/ComplexLEDDisplayInfo';
import { LEDDisplyTypeEnum } from '@novastar/native/LEDDisplyType';
import { ScanBoardRegionInfo } from '@novastar/native/ScanBoardRegionInfo';
import { SenderModulationInfo } from '@novastar/native/SenderModulationInfo';
import { SimpleLEDDisplayInfo } from '@novastar/native/SimpleLEDDisplayInfo';
import { makeStruct } from '@novastar/native/common';

import { crc16, isStandardScreen } from './common';
import {
  decodeScreenConfig,
  encodeScreenConfig,
  loadScreenConfig,
  saveScreenConfig,
} from './screenConfigFile';

const fixture = path.resolve(__dirname, '../../../cfg/test.scr');

describe('NovaLCT SCR files', () => {
  it('reads the actual display resolution and layout from the vendor fixture', () => {
    const bytes = readFileSync(fixture);
    const config = decodeScreenConfig(bytes);
    expect(config.dviInfo).toMatchObject({ GraphicsWidth: 1920, GraphicsHeight: 1080 });
    expect(config.screens[0]).toMatchObject({ ScanBoardCols: 5, ScanBoardRows: 3 });
    expect(encodeScreenConfig(config)).toEqual(bytes);
  });

  it('preserves reserved bytes and a future trailer when editing a receiver and screen name', () => {
    const bytes = Buffer.concat([readFileSync(fixture), Buffer.from('future')]);
    bytes[48] = 0xca;
    bytes.writeUInt16LE(crc16(bytes.subarray(6, 54 + 128 + 470), 0), 4);
    const config = decodeScreenConfig(bytes);
    const [screen] = config.screens;
    if (!isStandardScreen(screen) || !screen.ScrAdjustParams) throw new Error('Invalid fixture');
    screen.ScannerRegionList[2].Width = 68;
    screen.ScrAdjustParams.ScreenName = 'LED 🟢';
    const result = encodeScreenConfig({ ...config });
    expect(result[48]).toBe(0xca);
    expect(result.subarray(-6).toString()).toBe('future');
    const [edited] = decodeScreenConfig(result).screens;
    expect(edited.ScrAdjustParams?.ScreenName).toBe('LED 🟢');
    expect(isStandardScreen(edited) && edited.ScannerRegionList[2].Width).toBe(68);
  });

  it('creates simple and complex screens with sender modulation and writes a reusable file', () => {
    const { dviInfo, dviVersion, version } = loadScreenConfig(fixture);
    const simple = makeStruct(SimpleLEDDisplayInfo, {
      Type: LEDDisplyTypeEnum.SimpleSingleType,
      VirtualMode: 135,
      PortCols: 1,
      PortRows: 1,
      ScanBdCols: 1,
      ScanBdRows: 1,
      PortScanBdInfoList: [{ PortIndex: 2 }],
    });
    const complex = makeStruct(ComplexLEDDisplayInfo, {
      Type: LEDDisplyTypeEnum.ComplexType,
      DVIOffest: { 1: { x: 120, y: 48 } },
      ScanBoardRegionInfoList: [makeStruct(ScanBoardRegionInfo, { X: 120, Y: 48, DVIIndex: 3 })],
    });
    const modulations = [
      makeStruct(SenderModulationInfo, {
        SenderIndex: 0,
        PortIndex: 1,
        IsUseDistributor: true,
        ModulationModeTypeInfoList: [1],
      }),
    ];
    const dir = mkdtempSync(path.join(tmpdir(), 'screen-config-'));
    try {
      const file = path.join(dir, 'sample.scr');
      saveScreenConfig(file, {
        dviInfo,
        dviVersion,
        version,
        screens: [simple, complex],
        modulations,
      });
      const config = loadScreenConfig(file);
      expect(config.screens[0]).toMatchObject({
        VirtualMode: 135,
        PortScanBdInfoList: [{ PortIndex: 2 }],
      });
      expect(config.screens[1]).toMatchObject({
        DVIOffest: { 1: { x: 120, y: 48 } },
        ScanBoardRegionInfoList: [{ DVIIndex: 3 }],
      });
      expect(config.modulations).toEqual(modulations);
      expect(encodeScreenConfig(config)).toEqual(readFileSync(file));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('reads legacy standard receivers with 16-byte and 17-byte records', () => {
    const { screens, dviVersion, dviInfo } = loadScreenConfig(fixture);
    for (const version of [1002, 1003]) {
      const bytes = encodeScreenConfig({ screens, version, dviVersion, dviInfo });
      const screenStart = 54 + bytes.readUInt32LE(6);
      expect(bytes.readUInt32LE(screenStart + 133)).toBe(10 + 15 * (version === 1002 ? 16 : 17));
      const config = decodeScreenConfig(bytes);
      expect(config.screens[0]).toMatchObject({ ScanBoardCols: 5, ScanBoardRows: 3 });
      expect(encodeScreenConfig(config)).toEqual(bytes);
    }
  });

  it('retains the independent checksum and reserved bytes when editing sender modulation', () => {
    const config = loadScreenConfig(fixture);
    config.modulations = [
      makeStruct(SenderModulationInfo, {
        SenderIndex: 0,
        PortIndex: 1,
        IsUseDistributor: true,
        ModulationModeTypeInfoList: [2],
      }),
    ];
    const bytes = encodeScreenConfig(config);
    const start = bytes.indexOf('SSPE');
    bytes[start + 112] = 0xff;
    bytes[start + 300] = 0xbc;
    bytes.writeUInt16LE(crc16(bytes.subarray(start + 8), 0), start + 6);
    const decoded = decodeScreenConfig(bytes);
    if (!decoded.modulations) throw new Error('Missing modulation');
    decoded.modulations[0].ModulationModeTypeInfoList[0] = 1;
    const updated = encodeScreenConfig(decoded);
    expect(updated[start + 112]).toBe(0xff);
    expect(updated[start + 300]).toBe(0xbc);
    expect(decodeScreenConfig(updated).modulations?.[0].ModulationModeTypeInfoList).toEqual([1]);
    updated[start + 112] ^= 1;
    expect(() => decodeScreenConfig(updated)).toThrow(/crc/);
  });

  it('rejects invalid lengths, checksums and inconsistent geometry', () => {
    const bytes = readFileSync(fixture);
    expect(() => decodeScreenConfig(bytes.subarray(0, -1))).toThrow(/length/);
    const config = decodeScreenConfig(bytes);
    const [screen] = config.screens;
    if (!isStandardScreen(screen)) throw new Error('Invalid fixture');
    screen.ScannerRegionList.pop();
    expect(() => encodeScreenConfig(config)).toThrow(/count/);
    bytes[180] ^= 1;
    expect(() => decodeScreenConfig(bytes)).toThrow(/CRC/);
  });
});
