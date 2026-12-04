import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8863ExtendPropertyBase: t.Type<
  ChipHX8863ExtendPropertyBase,
  ChipHX8863ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #2972
      RegisterAddOneArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2976
      IsUseNewModule: common.Bool, // #2978
      ChipLibVersion: common.UInt8, // #2980
      LowGreyOrderOpt2: common.UInt8, // #2982
      SettingTime: common.UInt8, // #2998
      CurrentGain: common.UInt8, // #3010
      ErrorCurrentGain: common.UInt16, // #3024
      OutputVolt: common.UInt8, // #3038
      FirstLineDark: common.UInt8, // #3050
      Reserved: common.UInt8, // #3062
      LowGreyColor: common.UInt8, // #3074
      CouplingOptimizationEnOne: common.UInt8, // #3086
      SavePowerMode: common.Bool, // #3098
      ShadowLevel: common.UInt8, // #3110
      CouplingOptimizationEnTwo: common.Bool, // #3122
      CouplingOptimization: common.UInt8, // #3134
      CouplingOptimizationEnAdd: common.Bool, // #3146
      CouplingOptimizationVo: common.UInt8,
    }),
  ],
  'ChipHX8863ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8863ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8863.decompiled.cs:2971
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
export interface ChipHX8863ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipHX8863ExtendProperty extends ChipHX8863ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8863ExtendProperty';
}
export interface ChipHX8863ExtendPropertyEncoded extends ChipHX8863ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8863ExtendProperty';
}
