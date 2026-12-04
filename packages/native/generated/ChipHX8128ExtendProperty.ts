import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipHX8128ExtendPropertyBase: t.Type<
  ChipHX8128ExtendPropertyBase,
  ChipHX8128ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #2799
      RegisterAddOneArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2803
      IsUseNewModule: common.Bool, // #2805
      ChipLibVersion: common.UInt8, // #2807
      ShadowLevel: common.UInt8, // #2809
      VaniaBeginTime: common.UInt8, // #2821
      FirstLineDarkTime: common.UInt8, // #2833
      FirstLineDarkLevel: common.UInt8, // #2845
      LowGreyColorOptimize: common.UInt8, // #2857
      LowGreyColor: common.UInt8, // #2869
      CouplingOptimizationEnOne: common.UInt8, // #2881
      CouplingBeginTime: common.UInt8, // #2893
      CouplingOptimization: common.UInt8, // #2905
      CouplingOptimizationTwoEnAdd: common.Bool, // #2917
      CouplingOptimizationVo: common.UInt8, // #2929
      CouplingOptimizationEn: common.Bool, // #2941
      OutputVolt: common.UInt8, // #2953
      LowGrayEn: common.Bool, // #2965
      SavePowerMode: common.Bool, // #2977
      DataRePelace: common.UInt8, // #2993
      CurrentGain: common.UInt8, // #3005
      RemoveBadPoint: common.Bool, // #3019
      ErrorCurrentGain: common.UInt16,
    }),
  ],
  'ChipHX8128ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8128ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8128.decompiled.cs:2796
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
export type ChipHX8128ExtendPropertyBaseEncoded = ChipHX8128ExtendPropertyBase;
export interface ChipHX8128ExtendProperty extends ChipHX8128ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8128ExtendProperty';
}
export type ChipHX8128ExtendPropertyEncoded = ChipHX8128ExtendProperty;
