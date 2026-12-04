import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6373ExtendPropertyBase: t.Type<
  ChipFM6373ExtendPropertyBase,
  ChipFM6373ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #984
      ShadowEliminationTime: common.UInt8, // #996
      PrechargeVoltag: common.UInt8, // #1008
      PreChargeTime: common.UInt8, // #1021
      LowGrayDisplayEnhance: common.UInt8, // #1033
      LowGrayDisplayEnhanceCheckbox: common.Bool, // #1045
      CouplingOptimizationGrade: common.UInt8, // #1057
      CouplingStrengthAdjust: common.UInt8, // #1069
      EnableCouplingToAdjust: common.Bool, // #1081
      DarkBlockCouplingOptimization: common.UInt8, // #1093
      OpenSpeed: common.UInt8, // #1105
      QuickTurnOff: common.UInt8, // #1117
      UnderGhost: common.Bool, // #1129
      ConstantCurrentInflectionPoint: common.UInt8, // #1141
      DynamicEnergySaving: common.UInt8, // #1153
      EnableToRemoveBadPoints: common.Bool, // #1170
      Gain: common.UInt16, // #1182
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #1194
      ShadowBeginEliminationTime: common.UInt8, // #1206
      ScanType, // #1218
      RefreshTheNumberOfClusters: common.UInt16, // #1244
      SubFields: common.UInt8,
    }),
  ],
  'ChipFM6373ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6373ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6373.decompiled.cs:979
 */
export const ChipFM6373ExtendProperty: t.Type<
  ChipFM6373ExtendProperty,
  ChipFM6373ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6373ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6373ExtendProperty') }),
  ],
  'ChipFM6373ExtendProperty',
);
export interface ChipFM6373ExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  PrechargeVoltag?: number;
  PreChargeTime?: number;
  LowGrayDisplayEnhance?: number;
  LowGrayDisplayEnhanceCheckbox?: boolean;
  CouplingOptimizationGrade?: number;
  CouplingStrengthAdjust?: number;
  EnableCouplingToAdjust?: boolean;
  DarkBlockCouplingOptimization?: number;
  OpenSpeed?: number;
  QuickTurnOff?: number;
  UnderGhost?: boolean;
  ConstantCurrentInflectionPoint?: number;
  DynamicEnergySaving?: number;
  EnableToRemoveBadPoints?: boolean;
  Gain?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  ShadowBeginEliminationTime?: number;
  ScanType?: ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  SubFields?: number;
}
export interface ChipFM6373ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  PrechargeVoltag?: number;
  PreChargeTime?: number;
  LowGrayDisplayEnhance?: number;
  LowGrayDisplayEnhanceCheckbox?: boolean;
  CouplingOptimizationGrade?: number;
  CouplingStrengthAdjust?: number;
  EnableCouplingToAdjust?: boolean;
  DarkBlockCouplingOptimization?: number;
  OpenSpeed?: number;
  QuickTurnOff?: number;
  UnderGhost?: boolean;
  ConstantCurrentInflectionPoint?: number;
  DynamicEnergySaving?: number;
  EnableToRemoveBadPoints?: boolean;
  Gain?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  ShadowBeginEliminationTime?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  SubFields?: number;
}
export interface ChipFM6373ExtendProperty extends ChipFM6373ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6373ExtendProperty';
}
export interface ChipFM6373ExtendPropertyEncoded extends ChipFM6373ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6373ExtendProperty';
}
