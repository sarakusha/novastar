// cspell:ignore Meaasges Readback
import path from 'node:path';

import { ChipTypeEnum } from '@novastar/native/ChipType';
import { DecodeTypeEnum } from '@novastar/native/DecodeType';

import { loadReceivingCardConfig } from './ReceivingCardConfig';
import { readbackProperty } from './ReceivingCardPropertyReadback';

describe('readbackProperty', () => {
  it('recovers the Q8 cabinet settings and driver registers from the writes stored by NovaLCT', () => {
    const saved = loadReceivingCardConfig(
      path.resolve(__dirname, '../../../cfg/Q8_ICND2153_40x40.rcfgx'),
    );
    const main = Buffer.alloc(512);
    const registers = new Map<number, Buffer>();
    for (const { address, data } of saved.getParameters()) {
      if (address >= 0x02000000 && address + data.length <= 0x02000200) {
        data.copy(main, address - 0x02000000);
      } else {
        registers.set(address, data);
      }
    }
    registers.set(0x02000000, main);
    const decoded = readbackProperty(registers);
    const expected = saved.property;
    for (const key of [
      'Width',
      'Height',
      'Brightness',
      'RealBrightnessOf2053',
      'GammaValue',
      'GrayDepth',
      'ModuleCols',
      'ModuleRows',
      'RefNumPerVs',
      'RedGain',
      'GreenGain',
      'BlueGain',
      'PointNumberPerDriver',
      'PhysicalDataGroupNum',
      'LogicalDataGroupNum',
      'GroupSwapEnable',
    ] as const) {
      expect(decoded[key]).toBe(expected[key]);
    }
    expect(decoded.StandardLedModuleProp).toMatchObject({
      ModulePixelCols: 40,
      ModulePixelRows: 40,
      DriverChipType: ChipTypeEnum.Chip_ICN2053,
      TotalPointInTable: 160,
      ScanType: 5,
      DecType: DecodeTypeEnum.ICN2012WEA,
    });
    const module = expected.StandardLedModuleProp!;
    for (const key of [
      'RGBCode',
      'DataGroupSequence',
      'RowsCtrlByDataGroup',
      'StartPositionOfDataGroup',
      'ScanABCDCode',
    ] as const) {
      expect(Buffer.from(decoded.StandardLedModuleProp[key]!)).toEqual(Buffer.from(module[key]!));
    }
    expect(Buffer.from(decoded.MonitorRGBCode!)).toEqual(Buffer.from(expected.MonitorRGBCode!));
    expect(decoded.FlashPTopology?.FlashPubTopology).toMatchObject({ FlashRows: 3, FlashCols: 3 });
    expect(decoded.FlashPTopology?.FlashTopologyAndMeaasges).toHaveLength(9);
    const firstFlash = expected.FlashPTopology!.FlashTopologyAndMeaasges[0];
    expect(decoded.FlashPTopology?.FlashTopologyAndMeaasges[0]).toMatchObject({
      PixelColsOfThisFlash: firstFlash.PixelColsOfThisFlash,
      PixelRowsOfThisFlash: firstFlash.PixelRowsOfThisFlash,
    });
    expect(Buffer.from(decoded.StandardLedModuleProp.PointTableData!)).toEqual(
      Buffer.from(module.PointTableData!),
    );
    expect(decoded.ChipPropey).toMatchObject({
      '@_xsi:type': 'Chip2053ExtendPropety',
      RedRegValueConfigFirst: 1136,
      GreenRegValueConfigSecond: 26524,
      BlueRegValueConfigThird: 16631,
      RedRegValueConfigSpecial: 64,
      EnhancedModeSwitch: true,
    });
    expect(decoded.IrCabinetProp).toBeUndefined();
  });

  it('honors subtype aliases and leaves unrepresentable extended chips absent', () => {
    const main = Buffer.alloc(512);
    const registers = new Map([[0x02000000, main]]);
    main[12] = ChipTypeEnum.Chip_ICN2038S;
    main[15] = DecodeTypeEnum.DecodeICN2018_ICN2019;
    main[103] = 0x31;
    expect(readbackProperty(registers).StandardLedModuleProp).toMatchObject({
      DriverChipType: ChipTypeEnum.Chip_FM6126,
      DecType: DecodeTypeEnum.ICND7201,
      DecodeTypePro: 3,
    });
    main[35] = 64;
    expect(readbackProperty(registers).StandardLedModuleProp.DriverChipType).toBe(
      ChipTypeEnum.Chip_ICND2046,
    );
    main[12] = 255;
    expect(readbackProperty(registers).StandardLedModuleProp.DriverChipType).toBeUndefined();
    main.writeUInt16LE(348 - 255, 503);
    expect(readbackProperty(registers).StandardLedModuleProp.DriverChipType).toBe(
      ChipTypeEnum.Chip_LS9001,
    );
    main.writeUInt16LE(0xffff, 503);
    expect(readbackProperty(registers).StandardLedModuleProp.DriverChipType).toBeUndefined();
    expect(() => readbackProperty(new Map([[0x02000000, main.subarray(0, 511)]]))).toThrow('512');
  });

  it('uses the extended point table only on supporting cards and copies table data', () => {
    const main = Buffer.alloc(512);
    main[0] = 255;
    main.writeUInt16LE(513, 29);
    main[36] = 3;
    main.fill(0x24, 184, 216);
    main[39] = 0x24;
    main[40] = 3;
    const features = Buffer.alloc(512);
    features[56] = 1;
    const groups = Buffer.alloc(256, 0x42);
    const extended = Buffer.alloc(1026, 0x11);
    const gamma = Buffer.concat([
      Buffer.alloc(512, 1),
      Buffer.alloc(512, 2),
      Buffer.alloc(512, 3),
      Buffer.alloc(512, 4),
    ]);
    const registers = new Map([
      [0x02000000, main],
      [0x02000200, features],
      [0x49002000, extended],
      [0x28000000, groups],
      [0x05000000, gamma],
      [0x33000000, Buffer.alloc(3072, 0x7f)],
    ]);
    const decoded = readbackProperty(registers);
    expect(decoded.RefNumPerVs).toBe(0x124);
    expect(decoded.IsLightFrom1stGray).toBe(false);
    expect(decoded.StandardLedModuleProp.PointTableData).toEqual(extended);
    expect(decoded.GroupSwapInfo).toEqual(
      Buffer.concat([Buffer.alloc(32, 0x24), Buffer.alloc(32, 0x42)]),
    );
    expect(decoded.GreenGammaTable).toEqual(Buffer.alloc(512, 2));
    expect(decoded.NewGammaTable).toEqual(Buffer.alloc(3072, 0x7f));
    extended[0] = 0xff;
    gamma[512] = 0xff;
    expect(decoded.StandardLedModuleProp.PointTableData?.[0]).toBe(0x11);
    expect(decoded.GreenGammaTable?.[0]).toBe(2);
    features[56] = 0;
    expect(readbackProperty(registers).StandardLedModuleProp.PointTableData).toBeUndefined();
  });
});
