import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipHX8866ExtendPropertyBase: t.Type<
  ChipHX8866ExtendPropertyBase,
  ChipHX8866ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #2903
      RegisterAddOneArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2907
      IsUseNewModule: common.Bool, // #2909
      ChipLibVersion: common.UInt8, // #2911
      LowGreyOrderOpt2: common.UInt8, // #2913
      SettingTime: common.UInt8, // #2929
      OuAddTime: common.UInt8, // #2941
      QianW1: common.Bool, // #2953
      QianW2: common.Bool, // #2965
      CurrentGain: common.UInt8, // #2977
      ErrorCurrentGain: common.UInt16, // #2991
      OutputVolt: common.UInt8, // #3005
      FirstLineDark: common.UInt8, // #3017
      Reserved: common.UInt8, // #3029
      LowGreyColor: common.UInt8, // #3041
      CouplingOptimizationEnOne: common.UInt8, // #3053
      SavePowerMode: common.Bool, // #3065
      ShadowLevel: common.UInt8, // #3077
      CouplingOptimizationEnTwo: common.Bool, // #3089
      CouplingOptimization: common.UInt8, // #3101
      CouplingOptimizationEnAdd: common.Bool, // #3113
      CouplingOptimizationVo: common.UInt8,
    }),
  ],
  'ChipHX8866ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8866ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8866.decompiled.cs:2900
 */
export const ChipHX8866ExtendProperty: t.Type<
  ChipHX8866ExtendProperty,
  ChipHX8866ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8866ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8866ExtendProperty') }),
  ],
  'ChipHX8866ExtendProperty',
);
export interface ChipHX8866ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  RegisterAddOneArray: number[];
  FirstRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGreyOrderOpt2?: number;
  SettingTime?: number;
  OuAddTime?: number;
  QianW1?: boolean;
  QianW2?: boolean;
  CurrentGain?: number;
  ErrorCurrentGain?: number;
  OutputVolt?: number;
  FirstLineDark?: number;
  Reserved?: number;
  LowGreyColor?: number;
  CouplingOptimizationEnOne?: number;
  SavePowerMode?: boolean;
  ShadowLevel?: number;
  CouplingOptimizationEnTwo?: boolean;
  CouplingOptimization?: number;
  CouplingOptimizationEnAdd?: boolean;
  CouplingOptimizationVo?: number;
}
export type ChipHX8866ExtendPropertyBaseEncoded = ChipHX8866ExtendPropertyBase;
export interface ChipHX8866ExtendProperty extends ChipHX8866ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8866ExtendProperty';
}
export type ChipHX8866ExtendPropertyEncoded = ChipHX8866ExtendProperty;
