import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6373CExtendPropertyBase: t.Type<
  ChipFM6373CExtendPropertyBase,
  ChipFM6373CExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #997
      ShadowEliminationTime: common.UInt8, // #1009
      PrechargeVoltag: common.UInt8, // #1021
      PreChargeTime: common.UInt8, // #1034
      LowGrayDisplayEnhance: common.UInt8, // #1046
      LowGrayDisplayEnhanceCheckbox: common.Bool, // #1058
      CouplingOptimizationGrade: common.UInt8, // #1070
      CouplingStrengthAdjust: common.UInt8, // #1082
      EnableCouplingToAdjust: common.Bool, // #1094
      DarkBlockCouplingOptimization: common.UInt8, // #1106
      OpenSpeed: common.UInt8, // #1118
      QuickTurnOff: common.UInt8, // #1130
      UnderGhost: common.Bool, // #1142
      ConstantCurrentInflectionPoint: common.UInt8, // #1154
      DynamicEnergySaving: common.UInt8, // #1166
      EnableToRemoveBadPoints: common.Bool, // #1183
      Gain: common.UInt16, // #1195
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #1207
      ShadowBeginEliminationTime: common.UInt8, // #1219
      ScanType, // #1231
      RefreshTheNumberOfClusters: common.UInt16, // #1257
      SubFields: common.UInt8,
    }),
  ],
  'ChipFM6373CExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6373CExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6373C.decompiled.cs:992
 */
export const ChipFM6373CExtendProperty: t.Type<
  ChipFM6373CExtendProperty,
  ChipFM6373CExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6373CExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6373CExtendProperty') }),
  ],
  'ChipFM6373CExtendProperty',
);
export interface ChipFM6373CExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipFM6373CExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipFM6373CExtendProperty extends ChipFM6373CExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6373CExtendProperty';
}
export interface ChipFM6373CExtendPropertyEncoded extends ChipFM6373CExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6373CExtendProperty';
}
