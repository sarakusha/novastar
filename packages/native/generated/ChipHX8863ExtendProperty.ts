import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipHX8863ExtendPropertyBase: t.Type<
  ChipHX8863ExtendPropertyBase,
  ChipHX8863ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #2961
      RegisterAddOneArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2965
      IsUseNewModule: common.Bool, // #2967
      ChipLibVersion: common.UInt8, // #2969
      LowGreyOrderOpt2: common.UInt8, // #2971
      SettingTime: common.UInt8, // #2987
      CurrentGain: common.UInt8, // #2999
      ErrorCurrentGain: common.UInt16, // #3013
      OutputVolt: common.UInt8, // #3027
      FirstLineDark: common.UInt8, // #3039
      Reserved: common.UInt8, // #3051
      LowGreyColor: common.UInt8, // #3063
      CouplingOptimizationEnOne: common.UInt8, // #3075
      SavePowerMode: common.Bool, // #3087
      ShadowLevel: common.UInt8, // #3099
      CouplingOptimizationEnTwo: common.Bool, // #3111
      CouplingOptimization: common.UInt8, // #3123
      CouplingOptimizationEnAdd: common.Bool, // #3135
      CouplingOptimizationVo: common.UInt8,
    }),
  ],
  'ChipHX8863ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8863ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8863.decompiled.cs:2960
 */
export const ChipHX8863ExtendProperty: t.Type<
  ChipHX8863ExtendProperty,
  ChipHX8863ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8863ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8863ExtendProperty') }),
  ],
  'ChipHX8863ExtendProperty',
);
export interface ChipHX8863ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  RegisterAddOneArray: number[];
  FirstRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGreyOrderOpt2?: number;
  SettingTime?: number;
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
export type ChipHX8863ExtendPropertyBaseEncoded = ChipHX8863ExtendPropertyBase;
export interface ChipHX8863ExtendProperty extends ChipHX8863ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8863ExtendProperty';
}
export type ChipHX8863ExtendPropertyEncoded = ChipHX8863ExtendProperty;
