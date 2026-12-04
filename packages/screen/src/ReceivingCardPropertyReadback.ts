// cspell:ignore Meaasges Readback Topo
import AddressMapping from '@novastar/native/AddressMapping';
import AddressMappingScanner from '@novastar/native/AddressMappingScanner';
import { ChipTypeEnum as Chip } from '@novastar/native/ChipType';
import { CommonIrCabinetTypeEnum } from '@novastar/native/CommonIrCabinetType';
import { CorrectTypeEnum } from '@novastar/native/CorrectType';
import { DataDirectionTypeEnum } from '@novastar/native/DataDirectionType';
import { DecodeTypeEnum as Decoder } from '@novastar/native/DecodeType';
import type { FlashTopology } from '@novastar/native/FlashTopology';
import { GrayModeTypeEnum } from '@novastar/native/GrayModeType';
import { GrayRealizeTypeEnum } from '@novastar/native/GrayRealizeType';
import { FrequencyTypeEnum } from '@novastar/native/FrequencyType';
import type { LEDModuleProperty } from '@novastar/native/LEDModuleProperty';
import MaxValueInfo from '@novastar/native/MaxValueInfo';
import { ModuleCascadeDiretionEnum } from '@novastar/native/ModuleCascadeDiretion';
import { OEPolarityTypeEnum } from '@novastar/native/OEPolarityType';
import type { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';
import { ScanTypeEnum } from '@novastar/native/ScanType';
import { ScreenDriveTypeEnum } from '@novastar/native/ScreenDriveType';

import { gammaRange } from './FormatPainterRegisters';
import { readChip2053 } from './readChip2053';
import { ScanboardData } from './ScanboardData';

/** Fields recovered from the selected card. Missing properties have no decoded value. */
export type ReceivingCardReadbackProperty = Omit<
  Partial<ScanBoardProperty>,
  'StandardLedModuleProp'
> & {
  StandardLedModuleProp: Partial<LEDModuleProperty>;
};

function knownEnum<T extends number>(values: Record<T, string>, code: number): T | undefined {
  return Object.hasOwn(values, code) ? (code as T) : undefined;
}

// DataClass.dll, CustomTransform.HWChipTypeToRealChipType and ScanBoardProperty.FromArray.
const aliases: ReadonlyArray<readonly [Chip, number, Chip]> = [
  [Chip.Chip_SUM2017TD, 1, Chip.Chip_CS2017],
  [Chip.Chip_SUM2017T, 1, Chip.Chip_CS2017S],
  [Chip.Chip_ICND2055, 2, Chip.Chip_FM6565],
  [Chip.Chip_ICND2055, 3, Chip.Chip_FM6555],
  [Chip.Chip_MBI5153, 2, Chip.Chip_RT5965],
  [Chip.Chip_GW6205, 1, Chip.Chip_UCS5603],
  [Chip.Chip_CNS7153, 1, Chip.Chip_HX8055],
  [Chip.Chip_ICND2163, 1, Chip.Chip_VOD5153],
];

/**
 * Read the native driver type, including hardware subtypes. Returns undefined for IDs outside
 * the native XML enum. The complete parameter table also contains extended IDs at bytes 503–504.
 * @see Nova.LCT.GigabitSystem.DataClass.dll, ScanBoardProperty.FromArray
 */
export function readbackChipType(data: Buffer): Chip | undefined {
  if (data.length !== MaxValueInfo.MAX_PARAMETER_TABLE_LEN)
    throw new RangeError('Expected the complete 512-byte receiving-card parameter table');
  const wireChip = data[12];
  const wireSubtype = data[103] & 15;
  if (wireChip === 0xff) {
    const chip = knownEnum(Chip, 255 + data.readUInt16LE(503));
    return chip === Chip.Unknown ? undefined : chip;
  }
  if (wireChip === Chip.Chip_ICN2038S && wireSubtype === 1) {
    return data[35] === 64 ? Chip.Chip_ICND2046 : Chip.Chip_FM6126;
  }
  return (
    aliases.find(([chip, subtype]) => chip === wireChip && subtype === wireSubtype)?.[2] ??
    knownEnum(Chip, wireChip)
  );
}

// DataClass.dll, CustomTransform.HWDecodeTypeToRealDecodeType.
const icn2018Subtypes = [
  Decoder.DecodeICN2018_ICN2019,
  Decoder.CNS3018,
  Decoder.HX6258,
  Decoder.ICND7201,
  Decoder.TBS2008,
  Decoder.TBS2009,
  Decoder.TBS3008,
  Decoder.TBS3009,
];

const unpackRgb = (byte: number): Buffer =>
  Buffer.from([byte & 3, (byte >>> 2) & 3, (byte >>> 4) & 3, byte >>> 6]);

function unpackScanCodes(bytes: Buffer): Buffer {
  const result = Buffer.alloc(bytes.length * 2);
  for (const [index, byte] of bytes.entries()) {
    result[index * 2] = byte & 0x0f;
    result[index * 2 + 1] = byte >>> 4;
  }
  return result;
}

function readModule(
  data: Buffer,
  table: ScanboardData,
  registers: ReadonlyMap<number, Buffer>,
): Partial<LEDModuleProperty> {
  const module: Partial<LEDModuleProperty> = {
    ModulePixelCols: table.ModulePixelCols,
    ModulePixelRows: table.ModulePixelRows,
    DriverChipType: readbackChipType(data),
    DriverTypePro: data[103] & 15,
    DecType:
      table.DecType === Decoder.DecodeICN2018_ICN2019
        ? (icn2018Subtypes[data[103] >>> 4] ?? Decoder.DecodeICN2018_ICN2019)
        : knownEnum(Decoder, table.DecType),
    DecodeTypePro: data[103] >>> 4,
    ScreenDriveType: knownEnum(ScreenDriveTypeEnum, table.ScreenDriveType),
    DataDirectType: knownEnum(DataDirectionTypeEnum, table.DataDirectType),
    ScanType: knownEnum(ScanTypeEnum, table.ScanType),
    OEPolarity: knownEnum(OEPolarityTypeEnum, table.OEPolarity),
    DataGroup: table.DataGroup,
    DataGroupSequence: unpackScanCodes(data.subarray(17, 21)),
    RowsCtrlByDataGroup: Buffer.from(table.RowsCtrlByDataGroup),
    StartPositionOfDataGroup: Buffer.from(table.StartPositionOfDataGroup),
    TotalPointInTable: table.TotalPointInTable,
    LineBias: table.LineBias,
    ScanABCDCode: unpackScanCodes(table.ScanABCDCode),
    RGBCode: unpackRgb(data[92]),
    SerialColorNum: table.SerialColorNum,
    SerialDotsNumPerColor: table.SerialDotsNumPerColor,
    SerialRGBCode: unpackRgb(data[223]),
    ChannelEnableData: Buffer.from(data.subarray(340, 342)),
    ChipNumber: data[368],
  };
  const features = registers.get(AddressMapping.ScanCardFunctionAddr);
  const extended = !!features && (features[56] & 1) !== 0 && table.TotalPointInTable > 512;
  const points = registers.get(
    extended ? AddressMapping.ModuleRunLineTableExtAddr : AddressMapping.ModuleRunLineTableAddr,
  );
  const bytes = table.TotalPointInTable * 2;
  if (points && points.length >= bytes)
    module.PointTableData = Buffer.from(points.subarray(0, bytes));
  const channels = data.readUInt16LE(340);
  const maskBytes = Math.ceil((channels % 20480) / 8);
  const mask = registers.get(AddressMapping.Module_RemoveChipChannelAddr);
  if (Math.floor(channels / 20480) === 1 && maskBytes > 0 && mask && mask.length >= maskBytes) {
    module.ChannelData = Buffer.from(mask.subarray(0, maskBytes));
  }
  const software = registers.get(AddressMapping.ScannerSoftSpace);
  if (software && software.length >= 190 && software[187] >>> 4 === 5) {
    module.MainVersion = software[187] & 15;
    module.BVersion = software[188];
    module.CVersion = software[189];
  }
  return module;
}

// DataClass.dll, FlashTopology.LightPlankFlashTopologyByteChangeValue and FlashTopologyValuePrase1.
function readFlashTopology(
  registers: ReadonlyMap<number, Buffer>,
  speed: number,
): FlashTopology | undefined {
  const block = registers.get(AddressMapping.LightPlankFlashTopologyAddr);
  if (!block || block.length < 16 || block[0] !== 2 || block[1] !== 5) return undefined;
  const count = block[2] * block[3];
  if (count >= 256 || block.length < (count + 1) * 16) return undefined;
  const order = registers.get(AddressMapping.LightPlankFlashTopologyAddr1);
  const flash: FlashTopology = {
    FlashPubTopology: {
      TopoInfoValidL: block[0],
      TopoInfoValidH: block[1],
      FlashRows: block[2],
      FlashCols: block[3],
      BusNum: order?.[2],
    },
    FlashWriteSpeed: [3, 6, 1.5, 0.75][speed] ?? 3,
    FlashTopologyAndMeaasges: [],
  };
  for (let i = 1; i <= count; i++) {
    const start = i * 16;
    flash.FlashTopologyAndMeaasges.push({
      ThisFlashExist: block[start] === 5,
      SerialNumOfThisBus: block[start + 2],
      TotalFlashCascadedOnThisBus: block[start + 3],
      FlashSerialNumOnThisBus: block[start + 4],
      StartXOfThisFlash: block.readUInt16LE(start + 5),
      StartYOfThisFlash: block.readUInt16LE(start + 7),
      PixelColsOfThisFlash: block.readUInt16LE(start + 9),
      PixelRowsOfThisFlash: block.readUInt16LE(start + 11),
      GroupNumInModule: block[start + 13],
      GroupOrderInModule:
        order && order.length >= start + 16
          ? Buffer.from(order.subarray(start + 4, start + 16))
          : undefined,
    });
  }
  return flash;
}

const brightEfficiencyChips: ReadonlySet<Chip> = new Set([
  Chip.Chip_MY9868A,
  Chip.Chip_MY9862A,
  Chip.Chip_SM16207S,
  Chip.Chip_SM16237,
  Chip.Chip_SM16227,
  Chip.Chip_ICN2038A,
  Chip.Chip_ICN2038S,
  Chip.Chip_ICND2046,
  Chip.Chip_ICND2047,
  Chip.Chip_SM16237DS,
]);

/**
 * Decode common module geometry, routing, brightness, gamma and timing fields from a register
 * capture. Requires the complete 512-byte receiver parameter table. Optional table data is
 * copied when present. ICN2053 and ICN2050 driver registers are decoded. Further chip/decoder
 * extension objects, irregular cabinet reconstruction and
 * the NovaLCT calculated UI values require additional decoding. This function performs no I/O.
 * @see Nova.LCT.GigabitSystem.DataClass.dll, ScanBoardProperty.FromArray
 * @see ScanBoardFormatPainter.dll, FormatPainter.GetScanBoardPropertyByData
 */
export function readbackProperty(
  registers: ReadonlyMap<number, Buffer>,
): ReceivingCardReadbackProperty {
  const data = registers.get(AddressMapping.Scanner_parameterBase);
  if (data?.length !== MaxValueInfo.MAX_PARAMETER_TABLE_LEN) {
    throw new TypeError('Expected the complete 512-byte receiving-card parameter table');
  }
  const table = new ScanboardData(data);
  const module = readModule(data, table, registers);
  const grayDepth = data[473] & 0x7f;
  const gammaDepth = data[472] & 0x7f;
  const result: ReceivingCardReadbackProperty = {
    StandardLedModuleProp: module,
    Width: table.Width,
    Height: table.Height,
    ModuleCols: table.ModuleCols,
    ModuleRows: table.ModuleRows,
    IsIrRegular: (data[33] & 1) !== 0,
    CommonIrCabinetMode: knownEnum(CommonIrCabinetTypeEnum, data[33] >>> 4),
    ModCascadeType: knownEnum(ModuleCascadeDiretionEnum, table.ModCascadeType),
    PhysicalDataGroupNum: table.PhysicalDataGroupNum,
    LogicalDataGroupNum: table.LogicalDataGroupNum,
    RealPhysicalGroupNum: data[470],
    DriverFucntion: table.DriverFucntion,
    PointNumberPerDriver: table.PointNumberPerDriver,
    IsDExtendMode: table.IsDExtendMode,
    Is24DataGroup: table.Is24DataGroup,
    Is28DataGroup: table.Is28DataGroup,
    Is64DataGroup: data[36] === 3,
    IsSymmetricalOutputMode: table.IsSymmetricalOutputMode,
    TwentyDataGroupEnable: table.TwentyDataGroupEnable,
    GroupSwapEnable: table.GroupSwapEnable,
    GammaValue: table.GammaValue,
    GammaDepth: data[413] >>> 4 === 5 && gammaDepth >= 10 && gammaDepth <= 24 ? gammaDepth : 18,
    GrayDepth: grayDepth >= 10 && grayDepth <= 16 ? grayDepth : table.GrayDepth,
    Brightness: table.Brightness,
    RedBright: table.RedBright,
    GreenBright: table.GreenBright,
    BlueBright: table.BlueBright,
    VRedBright: table.VRedBright,
    RedBrightEx: data[483] & 0xf0,
    GreenBrightEx: data[484] & 0xf0,
    BlueBrightEx: data[485] & 0xf0,
    MonitorRGBCode: unpackRgb(data[6]),
    IsEnableMonitorRGB: data[6] !== 63,
    IsEnableCalibration: (data[81] & 1) !== 0,
    CorrectionMode:
      data[81] & 2 ? CorrectTypeEnum.BrightCorrection : CorrectTypeEnum.ChromaCorrection,
    IsChromaCorrentionLowGray: (data[81] & 4) === 0,
    FrequencyType:
      data[130] === 0 ? FrequencyTypeEnum.V10 : knownEnum(FrequencyTypeEnum, data[130]),
    IsEnableOtherRefreshNumParams: data[130] > 0,
    IsLightFrom1stGray: data[40] === 1,
    BlankUnitNumPerScan: table.BlankUnitNumPerScan,
    LineScanTime: table.LineScanTime,
    IsReverseScanOutput: (data[46] & 4) !== 0,
    ABCDRollOver: (data[46] & 1) !== 0,
    DclkHighRatio: table.DclkHighRatio & 0x7f,
    DclkUnitCycle: table.DclkUnitCycle,
    DclkHigh: table.DclkHigh,
    DclkPhase: table.DclkPhase,
    GCLKRate: table.GCLKRate,
    GCLKPhase: table.GCLKPhase,
    GCLKDuty: table.GCLKDuty,
    ShiftUnitNum: table.ShiftUnitNum - (module.DriverChipType === Chip.Chip_MBI6023 ? 3 : 0),
    TotalUnitNum: table.TotalUnitNum,
    LightTime: table.LightTime,
    LightTimeRatio: table.LightTimeRatio,
    LogicalShiftUnitNum: table.LogicalShiftUnitNum,
    SubFields: module.DriverChipType === Chip.Chip_ICND2055 ? data[59] : table.SubFields,
    SubFieldPart: Buffer.from(table.SubFieldPart),
    VedioMode: data[263],
    IsSupportHighLoad: (data[251] & 0x10) !== 0,
    IsStartDoubleLock: ((data[363] >>> 4) & 7) === 5,
    CurrentPosition: (data[363] >>> 2) & 3,
    CurrentPhase: data[363] & 3,
  };
  if (module.DriverChipType === Chip.Chip_ICN2053)
    result.RealBrightnessOf2053 = table.RealBrightnessOf2053;
  if (module.DriverChipType === Chip.Chip_ICN2053 || module.DriverChipType === Chip.Chip_ICN2050) {
    Object.assign(result, readChip2053(data));
  }
  if (
    data[38] === 0x55 &&
    module.DriverChipType !== undefined &&
    brightEfficiencyChips.has(module.DriverChipType)
  ) {
    result.GrayRealize = GrayRealizeTypeEnum.BrightEfficiency;
  } else {
    result.GrayMode = knownEnum(GrayModeTypeEnum, data[38] & 15);
    result.GrayRealize = knownEnum(GrayRealizeTypeEnum, data[38] >>> 4);
  }
  if (module.DecType !== Decoder.LS9739_anode) result.RowChangePoint = table.RowChangePoint;
  if (module.DriverChipType !== Chip.Chip_LS9960) result.MaxGammaValue = table.MaxGammaValue;
  if (module.DriverChipType !== Chip.Chip_ICN2065 && module.DriverChipType !== Chip.Chip_ICND2055) {
    result.RefNumPerVs = ((data[40] >>> 1) << 8) | data[39];
    result.GclkNumPerScan = table.GclkNumPerScan;
  }
  const flash = readFlashTopology(registers, data[374]);
  if (flash) result.FlashPTopology = flash;
  const cabinetPoints = registers.get(AddressMapping.ScanBoardRunLineTableAddr);
  if (cabinetPoints?.length) result.PointTableData = Buffer.from(cabinetPoints);
  if (table.GammaValue === 254 || table.GammaValue === 255) {
    const [address, size] = gammaRange(data);
    const customGamma = registers.get(address);
    if (customGamma?.length === size) result.NewGammaTable = Buffer.from(customGamma);
  }
  const extraGroups = registers.get(AddressMapping.IrRegular_DataGroupOutputInfoAddr);
  if (!result.Is64DataGroup) result.GroupSwapInfo = Buffer.from(data.subarray(184, 216));
  else if (extraGroups && extraGroups.length >= 160) {
    result.GroupSwapInfo = Buffer.concat([data.subarray(184, 216), extraGroups.subarray(128, 160)]);
  }
  const monitor = registers.get(AddressMapping.MonitorGroupSwapInfoAndEnAddr);
  if (monitor && monitor.length >= 4) {
    result.MonitorGroupSwapEnable = monitor[0] === 5;
    result.MonitorGroupSwapInfo = Buffer.from(monitor.subarray(4));
  }
  const gamma = registers.get(AddressMapping.RedGammaTableAddr);
  const length = AddressMapping.RedGammaTableOccupancy;
  if (gamma && gamma.length >= length * 3) {
    result.RedGammaTable = Buffer.from(gamma.subarray(0, length));
    result.GreenGammaTable = Buffer.from(gamma.subarray(length, length * 2));
    result.BlueGammaTable = Buffer.from(gamma.subarray(length * 2, length * 3));
  }
  const oe = registers.get(AddressMapping.OETableAddr);
  if (oe?.length === AddressMapping.OETableOccupancy) result.OEData = Buffer.from(oe);
  const correction = registers.get(AddressMappingScanner.Scanner_CorrectionThresholdBaseAddr);
  if (correction && correction.length >= 358) {
    result.WhiteBright = correction[253];
    result.WhiteBrightEx = correction[252] & 0xf0;
    result.AutoHotCorrectLightUpload = (correction[349] & 0x80) !== 0;
    result.OpenEMCFunValue1 = correction[355];
    result.OpenEMCFunValue2 = correction[356];
    result.IsCloseLcdBacklight = correction[357] !== 85;
  }
  return result;
}
