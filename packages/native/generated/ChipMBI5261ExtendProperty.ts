import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5261ExtendPropertyBase: t.Type<
  ChipMBI5261ExtendPropertyBase,
  ChipMBI5261ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_7, // #2764
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2768
      ChipLibVersion: common.UInt8, // #2770
      LowGrayCrossGrainElimination: common.Bool, // #2772
      CurrentGain: common.UInt8, // #2784
      LowGrayAdvanceCompensationTwo: common.UInt8, // #2796
      LowGrayCompensation: common.UInt8, // #2808
      DataReset: common.Bool, // #2820
      DarkBlockCompensationOne: common.UInt8, // #2832
      DarkBlockCompensationTwo: common.UInt8, // #2844
      DarkBlockCompensationThree: common.UInt8, // #2856
      TheFirstScanDarkCompensation: common.UInt8, // #2868
      LowGrayAdvanceCompensationOne: common.UInt8, // #2880
      LowGrayAdvanceCompensationThree: common.UInt8, // #2892
      DynamicPlusAutoSavePower: common.Bool, // #2904
      DynamicAutoSavePower: common.Bool, // #2916
      OpenCircuitCheckVoltageLevel: common.UInt8, // #2928
      GhostShadowReomveLevel: common.UInt8,
    }),
  ],
  'ChipMBI5261ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5261ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5261.decompiled.cs:2761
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
export type ChipMBI5261ExtendPropertyBaseEncoded = ChipMBI5261ExtendPropertyBase;
export interface ChipMBI5261ExtendProperty extends ChipMBI5261ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5261ExtendProperty';
}
export type ChipMBI5261ExtendPropertyEncoded = ChipMBI5261ExtendProperty;
