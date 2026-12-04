import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8964ExtendPropertyBase: t.Type<
  ChipHX8964ExtendPropertyBase,
  ChipHX8964ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2897
      IsUseNewModule: common.Bool, // #2899
      ChipLibVersion: common.UInt8, // #2901
      LowGreyOrderOpt2: common.UInt8, // #2903
      SettingTime: common.UInt8, // #2919
      OuAddTime: common.UInt8, // #2931
      QianW1: common.Bool, // #2943
      QianW2: common.Bool, // #2955
      CurrentGain: common.UInt8, // #2967
      SavePowerMode: common.Bool, // #2981
      ErrorCurrentGain: common.UInt16, // #2993
      OutputVolt: common.UInt8, // #3007
      FirstLineDark: common.UInt8, // #3019
      Reserved: common.UInt8, // #3031
      LowGreyColor: common.UInt8, // #3043
      CouplingOptimizationEnOne: common.UInt8, // #3055
      ShadowLevel: common.UInt8, // #3067
      CouplingOptimizationEnTwo: common.Bool, // #3079
      CouplingOptimization: common.UInt8, // #3091
      CouplingOptimizationEnAdd: common.Bool, // #3103
      CouplingOptimizationVo: common.UInt8, // #3115
      RemoveBadPoint: common.Bool,
    }),
  ],
  'ChipHX8964ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8964ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8964.decompiled.cs:2894
 */
export const ChipHX8964ExtendProperty: t.Type<
  ChipHX8964ExtendProperty,
  ChipHX8964ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8964ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8964ExtendProperty') }),
  ],
  'ChipHX8964ExtendProperty',
);
export interface ChipHX8964ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  FirstRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGreyOrderOpt2?: number;
  SettingTime?: number;
  OuAddTime?: number;
  QianW1?: boolean;
  QianW2?: boolean;
  CurrentGain?: number;
  SavePowerMode?: boolean;
  ErrorCurrentGain?: number;
  OutputVolt?: number;
  FirstLineDark?: number;
  Reserved?: number;
  LowGreyColor?: number;
  CouplingOptimizationEnOne?: number;
  ShadowLevel?: number;
  CouplingOptimizationEnTwo?: boolean;
  CouplingOptimization?: number;
  CouplingOptimizationEnAdd?: boolean;
  CouplingOptimizationVo?: number;
  RemoveBadPoint?: boolean;
}
export interface ChipHX8964ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  FirstRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGreyOrderOpt2?: number;
  SettingTime?: number;
  OuAddTime?: number;
  QianW1?: boolean;
  QianW2?: boolean;
  CurrentGain?: number;
  SavePowerMode?: boolean;
  ErrorCurrentGain?: number;
  OutputVolt?: number;
  FirstLineDark?: number;
  Reserved?: number;
  LowGreyColor?: number;
  CouplingOptimizationEnOne?: number;
  ShadowLevel?: number;
  CouplingOptimizationEnTwo?: boolean;
  CouplingOptimization?: number;
  CouplingOptimizationEnAdd?: boolean;
  CouplingOptimizationVo?: number;
  RemoveBadPoint?: boolean;
}
export interface ChipHX8964ExtendProperty extends ChipHX8964ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8964ExtendProperty';
}
export interface ChipHX8964ExtendPropertyEncoded extends ChipHX8964ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8964ExtendProperty';
}
