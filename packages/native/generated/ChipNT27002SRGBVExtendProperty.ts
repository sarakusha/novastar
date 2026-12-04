import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipNT27002SExtendProperty,
  ChipNT27002SExtendPropertyEncoded,
} from './ChipNT27002SExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipNT27002SRGBVExtendPropertyBase: t.Type<
  ChipNT27002SRGBVExtendPropertyBase,
  ChipNT27002SRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_196,
    }),
    t.partial({
      RedProperty: ChipNT27002SExtendProperty, // #983
      GreenProperty: ChipNT27002SExtendProperty, // #985
      BlueProperty: ChipNT27002SExtendProperty, // #987
      VRedProperty: ChipNT27002SExtendProperty, // #989
      IsUseNewModule: common.Bool, // #991
      ChipLibVersion: common.UInt8, // #993
      ScanType: common.UInt8, // #995
      IsAdvancedMode: common.Bool, // #1010
      MyRedGain: common.Int32, // #1022
      RedRangeGain: common.UInt8, // #1037
      MyGreenGain: common.Int32, // #1052
      GreenRangeGain: common.UInt8, // #1067
      MyBlueGain: common.Int32, // #1082
      BlueRangeGain: common.UInt8, // #1097
      GraySteps: common.Int32, // #1112
      GetTrueGraySteps: common.Int32, // #1129
      NO_GCLK: common.Int32, // #1158
      F_gclk: common.Int32, // #1178
      FrameStartTime: common.Int32, // #1202
      ScanBetweenTime: common.Int32, // #1217
      ShadowEliminationTime: common.Int32, // #1241
      PrechargeTime: common.Int32, // #1256
      ScanShadowEliminationTime: common.Int32, // #1271
      ScanOpeningDelayTime: common.Int32, // #1287
      ScanCloseingDelayTime: common.Int32, // #1303
      ScanShadowEliminationVoltage: common.Int32, // #1319
      ShadowEliminationVoltageR: common.Int32, // #1335
      ShadowEliminationVoltageG: common.Int32, // #1351
      ShadowEliminationVoltageB: common.Int32, // #1367
      PulseWidthCompensationR: common.Int32, // #1383
      PulseWidthCompensationG: common.Int32, // #1399
      PulseWidthCompensationB: common.Int32, // #1415
      PrechargeVoltagR: common.Int32, // #1431
      PrechargeVoltagG: common.Int32, // #1447
      PrechargeVoltagB: common.Int32, // #1463
      ColorTemperature1R: common.Int32, // #1479
      ColorTemperature1G: common.Int32, // #1495
      ColorTemperature1B: common.Int32, // #1511
      ColorTemperature2R: common.Int32, // #1527
      ColorTemperature2G: common.Int32, // #1543
      ColorTemperature2B: common.Int32, // #1559
      ColorTemperature3R: common.Int32, // #1575
      ColorTemperature3G: common.Int32, // #1591
      ColorTemperature3B: common.Int32, // #1607
      AbnormalStatePattern: common.Int32, // #1623
      OpenVoltageR: common.Int32, // #1648
      OpenVoltageG: common.Int32, // #1664
      OpenVoltageB: common.Int32, // #1680
      DICOpenDateReplication: common.Bool, // #1696
      DICOpenDark: common.Bool, // #1712
      SavingMode: common.Bool, // #1728
      TemperatureSelevtorEn: common.Bool, // #1747
      TemperatureSelevtorLevel: common.Int32, // #1763
      ChannelCloseMode: common.Int32, // #1779
      FileNumber: common.Int32, // #1791
      FirstDataLen: common.Int32, // #1803
      FirstStartIndex: common.Int32, // #1805
      FirstRegisterAddr: common.Int32, // #1807
      SecondDataLen: common.Int32, // #1809
      SecondStartIndex: common.Int32, // #1811
      SecondRegisterAddr: common.Int32, // #1813
      SpecialDataLen: common.Int32, // #1815
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipNT27002SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipNT27002SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipNT27002S.decompiled.cs:978
 */
export const ChipNT27002SRGBVExtendProperty: t.Type<
  ChipNT27002SRGBVExtendProperty,
  ChipNT27002SRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipNT27002SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipNT27002SRGBVExtendProperty') }),
  ],
  'ChipNT27002SRGBVExtendProperty',
);
export interface ChipNT27002SRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipNT27002SExtendProperty;
  GreenProperty?: ChipNT27002SExtendProperty;
  BlueProperty?: ChipNT27002SExtendProperty;
  VRedProperty?: ChipNT27002SExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  IsAdvancedMode?: boolean;
  MyRedGain?: number;
  RedRangeGain?: number;
  MyGreenGain?: number;
  GreenRangeGain?: number;
  MyBlueGain?: number;
  BlueRangeGain?: number;
  GraySteps?: number;
  GetTrueGraySteps?: number;
  NO_GCLK?: number;
  F_gclk?: number;
  FrameStartTime?: number;
  ScanBetweenTime?: number;
  ShadowEliminationTime?: number;
  PrechargeTime?: number;
  ScanShadowEliminationTime?: number;
  ScanOpeningDelayTime?: number;
  ScanCloseingDelayTime?: number;
  ScanShadowEliminationVoltage?: number;
  ShadowEliminationVoltageR?: number;
  ShadowEliminationVoltageG?: number;
  ShadowEliminationVoltageB?: number;
  PulseWidthCompensationR?: number;
  PulseWidthCompensationG?: number;
  PulseWidthCompensationB?: number;
  PrechargeVoltagR?: number;
  PrechargeVoltagG?: number;
  PrechargeVoltagB?: number;
  ColorTemperature1R?: number;
  ColorTemperature1G?: number;
  ColorTemperature1B?: number;
  ColorTemperature2R?: number;
  ColorTemperature2G?: number;
  ColorTemperature2B?: number;
  ColorTemperature3R?: number;
  ColorTemperature3G?: number;
  ColorTemperature3B?: number;
  AbnormalStatePattern?: number;
  OpenVoltageR?: number;
  OpenVoltageG?: number;
  OpenVoltageB?: number;
  DICOpenDateReplication?: boolean;
  DICOpenDark?: boolean;
  SavingMode?: boolean;
  TemperatureSelevtorEn?: boolean;
  TemperatureSelevtorLevel?: number;
  ChannelCloseMode?: number;
  FileNumber?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipNT27002SRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipNT27002SExtendPropertyEncoded;
  GreenProperty?: ChipNT27002SExtendPropertyEncoded;
  BlueProperty?: ChipNT27002SExtendPropertyEncoded;
  VRedProperty?: ChipNT27002SExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  IsAdvancedMode?: boolean;
  MyRedGain?: number;
  RedRangeGain?: number;
  MyGreenGain?: number;
  GreenRangeGain?: number;
  MyBlueGain?: number;
  BlueRangeGain?: number;
  GraySteps?: number;
  GetTrueGraySteps?: number;
  NO_GCLK?: number;
  F_gclk?: number;
  FrameStartTime?: number;
  ScanBetweenTime?: number;
  ShadowEliminationTime?: number;
  PrechargeTime?: number;
  ScanShadowEliminationTime?: number;
  ScanOpeningDelayTime?: number;
  ScanCloseingDelayTime?: number;
  ScanShadowEliminationVoltage?: number;
  ShadowEliminationVoltageR?: number;
  ShadowEliminationVoltageG?: number;
  ShadowEliminationVoltageB?: number;
  PulseWidthCompensationR?: number;
  PulseWidthCompensationG?: number;
  PulseWidthCompensationB?: number;
  PrechargeVoltagR?: number;
  PrechargeVoltagG?: number;
  PrechargeVoltagB?: number;
  ColorTemperature1R?: number;
  ColorTemperature1G?: number;
  ColorTemperature1B?: number;
  ColorTemperature2R?: number;
  ColorTemperature2G?: number;
  ColorTemperature2B?: number;
  ColorTemperature3R?: number;
  ColorTemperature3G?: number;
  ColorTemperature3B?: number;
  AbnormalStatePattern?: number;
  OpenVoltageR?: number;
  OpenVoltageG?: number;
  OpenVoltageB?: number;
  DICOpenDateReplication?: boolean;
  DICOpenDark?: boolean;
  SavingMode?: boolean;
  TemperatureSelevtorEn?: boolean;
  TemperatureSelevtorLevel?: number;
  ChannelCloseMode?: number;
  FileNumber?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipNT27002SRGBVExtendProperty extends ChipNT27002SRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipNT27002SRGBVExtendProperty';
}
export interface ChipNT27002SRGBVExtendPropertyEncoded extends ChipNT27002SRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipNT27002SRGBVExtendProperty';
}
