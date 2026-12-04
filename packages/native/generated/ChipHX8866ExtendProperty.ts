import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8866ExtendPropertyBase: t.Type<
  ChipHX8866ExtendPropertyBase,
  ChipHX8866ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #2913
      RegisterAddOneArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2917
      IsUseNewModule: common.Bool, // #2919
      ChipLibVersion: common.UInt8, // #2921
      LowGreyOrderOpt2: common.UInt8, // #2923
      SettingTime: common.UInt8, // #2939
      OuAddTime: common.UInt8, // #2951
      QianW1: common.Bool, // #2963
      QianW2: common.Bool, // #2975
      CurrentGain: common.UInt8, // #2987
      ErrorCurrentGain: common.UInt16, // #3001
      OutputVolt: common.UInt8, // #3015
      FirstLineDark: common.UInt8, // #3027
      Reserved: common.UInt8, // #3039
      LowGreyColor: common.UInt8, // #3051
      CouplingOptimizationEnOne: common.UInt8, // #3063
      SavePowerMode: common.Bool, // #3075
      ShadowLevel: common.UInt8, // #3087
      CouplingOptimizationEnTwo: common.Bool, // #3099
      CouplingOptimization: common.UInt8, // #3111
      CouplingOptimizationEnAdd: common.Bool, // #3123
      CouplingOptimizationVo: common.UInt8,
    }),
  ],
  'ChipHX8866ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8866ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8866.decompiled.cs:2912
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
export interface ChipHX8866ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipHX8866ExtendProperty extends ChipHX8866ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8866ExtendProperty';
}
export interface ChipHX8866ExtendPropertyEncoded extends ChipHX8866ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8866ExtendProperty';
}
