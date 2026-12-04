import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5261ExtendPropertyBase: t.Type<
  ChipMBI5261ExtendPropertyBase,
  ChipMBI5261ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_7, // #2796
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2800
      ChipLibVersion: common.UInt8, // #2802
      LowGrayCrossGrainElimination: common.Bool, // #2804
      CurrentGain: common.UInt8, // #2816
      LowGrayAdvanceCompensationTwo: common.UInt8, // #2828
      LowGrayCompensation: common.UInt8, // #2840
      DataReset: common.Bool, // #2852
      DarkBlockCompensationOne: common.UInt8, // #2864
      DarkBlockCompensationTwo: common.UInt8, // #2876
      DarkBlockCompensationThree: common.UInt8, // #2888
      TheFirstScanDarkCompensation: common.UInt8, // #2900
      LowGrayAdvanceCompensationOne: common.UInt8, // #2912
      LowGrayAdvanceCompensationThree: common.UInt8, // #2924
      DynamicPlusAutoSavePower: common.Bool, // #2936
      DynamicAutoSavePower: common.Bool, // #2948
      OpenCircuitCheckVoltageLevel: common.UInt8, // #2960
      GhostShadowReomveLevel: common.UInt8,
    }),
  ],
  'ChipMBI5261ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5261ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5261.decompiled.cs:2795
 */
export const ChipMBI5261ExtendProperty: t.Type<
  ChipMBI5261ExtendProperty,
  ChipMBI5261ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5261ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5261ExtendProperty') }),
  ],
  'ChipMBI5261ExtendProperty',
);
export interface ChipMBI5261ExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENTH: number;
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGrayCrossGrainElimination?: boolean;
  CurrentGain?: number;
  LowGrayAdvanceCompensationTwo?: number;
  LowGrayCompensation?: number;
  DataReset?: boolean;
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  TheFirstScanDarkCompensation?: number;
  LowGrayAdvanceCompensationOne?: number;
  LowGrayAdvanceCompensationThree?: number;
  DynamicPlusAutoSavePower?: boolean;
  DynamicAutoSavePower?: boolean;
  OpenCircuitCheckVoltageLevel?: number;
  GhostShadowReomveLevel?: number;
}
export interface ChipMBI5261ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REGLENTH: number;
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGrayCrossGrainElimination?: boolean;
  CurrentGain?: number;
  LowGrayAdvanceCompensationTwo?: number;
  LowGrayCompensation?: number;
  DataReset?: boolean;
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  TheFirstScanDarkCompensation?: number;
  LowGrayAdvanceCompensationOne?: number;
  LowGrayAdvanceCompensationThree?: number;
  DynamicPlusAutoSavePower?: boolean;
  DynamicAutoSavePower?: boolean;
  OpenCircuitCheckVoltageLevel?: number;
  GhostShadowReomveLevel?: number;
}
export interface ChipMBI5261ExtendProperty extends ChipMBI5261ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5261ExtendProperty';
}
export interface ChipMBI5261ExtendPropertyEncoded extends ChipMBI5261ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5261ExtendProperty';
}
