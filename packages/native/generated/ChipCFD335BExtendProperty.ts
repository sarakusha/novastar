import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD335BExtendPropertyBase: t.Type<
  ChipCFD335BExtendPropertyBase,
  ChipCFD335BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2976
      ChipLibVersion: common.UInt8, // #2978
      FirstRegValue: common.UInt16, // #2980
      SecondRegValue: common.UInt16, // #2982
      ThirdRegValue: common.UInt16, // #2984
      FourthRegValue: common.UInt16, // #2986
      FifthRegValue: common.UInt16, // #2988
      SixthRegValue: common.UInt16, // #2992
      RefreshRate: common.UInt8, // #2994
      LowAshEnhanceUniformity: common.UInt8, // #3006
      ChangeLineBlankingLevel: common.UInt8, // #3018
      CouplingBlankingLevel: common.UInt8, // #3030
      ColumnBlankingInterval: common.UInt8, // #3042
      OpenProtectEnable: common.Bool, // #3073
      CurrentGear: common.UInt8, // #3085
      ConstantCurrentInflectionPoint: common.UInt8, // #3097
      OpenDetectionVoltage: common.UInt8, // #3109
      CoupOptimizationStrength: common.UInt8, // #3121
      LowGrayCompsentionTime: common.UInt8, // #3133
      LowGrayCompsentionStrength: common.UInt8, // #3145
      CouplingOptimizationTime: common.UInt8, // #3157
      DynamicEnergySavingEn1: common.Bool, // #3187
      ParityScanningEnable: common.Bool, // #3199
      OpenSetting: common.UInt8, // #3211
      LowAshColorCastCompensation: common.UInt8, // #3223
      CouplingBlankingLevelEn: common.Bool, // #3235
      ChangeLineBlankingLevelEn: common.Bool, // #3247
      GclkSelection: common.UInt8, // #3259
      GrayScaleEnhancementEnable: common.Bool,
    }),
  ],
  'ChipCFD335BExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD335BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD335B.decompiled.cs:2975
 */
export const ChipCFD335BExtendProperty: t.Type<
  ChipCFD335BExtendProperty,
  ChipCFD335BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD335BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD335BExtendProperty') }),
  ],
  'ChipCFD335BExtendProperty',
);
export interface ChipCFD335BExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  SixthRegValue?: number;
  RegisterArray: number[];
  RefreshRate?: number;
  LowAshEnhanceUniformity?: number;
  ChangeLineBlankingLevel?: number;
  CouplingBlankingLevel?: number;
  ColumnBlankingInterval?: number;
  OpenProtectEnable?: boolean;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpenDetectionVoltage?: number;
  CoupOptimizationStrength?: number;
  LowGrayCompsentionTime?: number;
  LowGrayCompsentionStrength?: number;
  CouplingOptimizationTime?: number;
  DynamicEnergySavingEn1?: boolean;
  ParityScanningEnable?: boolean;
  OpenSetting?: number;
  LowAshColorCastCompensation?: number;
  CouplingBlankingLevelEn?: boolean;
  ChangeLineBlankingLevelEn?: boolean;
  GclkSelection?: number;
  GrayScaleEnhancementEnable?: boolean;
}
export interface ChipCFD335BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  SixthRegValue?: number;
  RegisterArray: number[];
  RefreshRate?: number;
  LowAshEnhanceUniformity?: number;
  ChangeLineBlankingLevel?: number;
  CouplingBlankingLevel?: number;
  ColumnBlankingInterval?: number;
  OpenProtectEnable?: boolean;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpenDetectionVoltage?: number;
  CoupOptimizationStrength?: number;
  LowGrayCompsentionTime?: number;
  LowGrayCompsentionStrength?: number;
  CouplingOptimizationTime?: number;
  DynamicEnergySavingEn1?: boolean;
  ParityScanningEnable?: boolean;
  OpenSetting?: number;
  LowAshColorCastCompensation?: number;
  CouplingBlankingLevelEn?: boolean;
  ChangeLineBlankingLevelEn?: boolean;
  GclkSelection?: number;
  GrayScaleEnhancementEnable?: boolean;
}
export interface ChipCFD335BExtendProperty extends ChipCFD335BExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD335BExtendProperty';
}
export interface ChipCFD335BExtendPropertyEncoded extends ChipCFD335BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD335BExtendProperty';
}
