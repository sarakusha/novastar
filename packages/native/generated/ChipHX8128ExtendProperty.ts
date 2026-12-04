import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8128ExtendPropertyBase: t.Type<
  ChipHX8128ExtendPropertyBase,
  ChipHX8128ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #2831
      RegisterAddOneArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2835
      IsUseNewModule: common.Bool, // #2837
      ChipLibVersion: common.UInt8, // #2839
      ShadowLevel: common.UInt8, // #2841
      VaniaBeginTime: common.UInt8, // #2853
      FirstLineDarkTime: common.UInt8, // #2865
      FirstLineDarkLevel: common.UInt8, // #2877
      LowGreyColorOptimize: common.UInt8, // #2889
      LowGreyColor: common.UInt8, // #2901
      CouplingOptimizationEnOne: common.UInt8, // #2913
      CouplingBeginTime: common.UInt8, // #2925
      CouplingOptimization: common.UInt8, // #2937
      CouplingOptimizationTwoEnAdd: common.Bool, // #2949
      CouplingOptimizationVo: common.UInt8, // #2961
      CouplingOptimizationEn: common.Bool, // #2973
      OutputVolt: common.UInt8, // #2985
      LowGrayEn: common.Bool, // #2997
      SavePowerMode: common.Bool, // #3009
      DataRePelace: common.UInt8, // #3025
      CurrentGain: common.UInt8, // #3037
      RemoveBadPoint: common.Bool, // #3051
      ErrorCurrentGain: common.UInt16,
    }),
  ],
  'ChipHX8128ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8128ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8128.decompiled.cs:2830
 */
export const ChipHX8128ExtendProperty: t.Type<
  ChipHX8128ExtendProperty,
  ChipHX8128ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8128ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8128ExtendProperty') }),
  ],
  'ChipHX8128ExtendProperty',
);
export interface ChipHX8128ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  RegisterAddOneArray: number[];
  FirstRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ShadowLevel?: number;
  VaniaBeginTime?: number;
  FirstLineDarkTime?: number;
  FirstLineDarkLevel?: number;
  LowGreyColorOptimize?: number;
  LowGreyColor?: number;
  CouplingOptimizationEnOne?: number;
  CouplingBeginTime?: number;
  CouplingOptimization?: number;
  CouplingOptimizationTwoEnAdd?: boolean;
  CouplingOptimizationVo?: number;
  CouplingOptimizationEn?: boolean;
  OutputVolt?: number;
  LowGrayEn?: boolean;
  SavePowerMode?: boolean;
  DataRePelace?: number;
  CurrentGain?: number;
  RemoveBadPoint?: boolean;
  ErrorCurrentGain?: number;
}
export interface ChipHX8128ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  RegisterAddOneArray: number[];
  FirstRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ShadowLevel?: number;
  VaniaBeginTime?: number;
  FirstLineDarkTime?: number;
  FirstLineDarkLevel?: number;
  LowGreyColorOptimize?: number;
  LowGreyColor?: number;
  CouplingOptimizationEnOne?: number;
  CouplingBeginTime?: number;
  CouplingOptimization?: number;
  CouplingOptimizationTwoEnAdd?: boolean;
  CouplingOptimizationVo?: number;
  CouplingOptimizationEn?: boolean;
  OutputVolt?: number;
  LowGrayEn?: boolean;
  SavePowerMode?: boolean;
  DataRePelace?: number;
  CurrentGain?: number;
  RemoveBadPoint?: boolean;
  ErrorCurrentGain?: number;
}
export interface ChipHX8128ExtendProperty extends ChipHX8128ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8128ExtendProperty';
}
export interface ChipHX8128ExtendPropertyEncoded extends ChipHX8128ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8128ExtendProperty';
}
