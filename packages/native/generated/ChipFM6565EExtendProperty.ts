import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6565EExtendPropertyBase: t.Type<
  ChipFM6565EExtendPropertyBase,
  ChipFM6565EExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #680
      ShadowEliminationTime: common.UInt8, // #692
      PrechargeVoltag: common.UInt8, // #704
      PreChargeTime: common.UInt8, // #717
      LowGrayDisplayEnhance: common.UInt8, // #729
      LowGrayDisplayEnhanceCheckbox: common.Bool, // #741
      CouplingOptimizationGrade: common.UInt8, // #753
      CouplingStrengthAdjust: common.UInt8, // #765
      EnableCouplingToAdjust: common.Bool, // #777
      DarkBlockCouplingOptimization: common.UInt8, // #789
      OpenSpeed: common.UInt8, // #801
      QuickTurnOff: common.UInt8, // #813
      UnderGhost: common.Bool, // #825
      ConstantCurrentInflectionPoint: common.UInt8, // #837
      DynamicEnergySaving: common.UInt8, // #849
      EnableToRemoveBadPoints: common.Bool, // #866
      Gain: common.UInt16, // #878
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #890
      ShadowBeginEliminationTime: common.UInt8, // #902
      ScanType, // #914
      RefreshTheNumberOfClusters: common.UInt16, // #940
      SubFields: common.UInt8,
    }),
  ],
  'ChipFM6565EExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6565EExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6565E.decompiled.cs:675
 */
export const ChipFM6565EExtendProperty: t.Type<
  ChipFM6565EExtendProperty,
  ChipFM6565EExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6565EExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6565EExtendProperty') }),
  ],
  'ChipFM6565EExtendProperty',
);
export interface ChipFM6565EExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipFM6565EExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipFM6565EExtendProperty extends ChipFM6565EExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6565EExtendProperty';
}
export interface ChipFM6565EExtendPropertyEncoded extends ChipFM6565EExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6565EExtendProperty';
}
