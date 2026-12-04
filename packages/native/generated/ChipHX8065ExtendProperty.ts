import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8065ExtendPropertyBase: t.Type<
  ChipHX8065ExtendPropertyBase,
  ChipHX8065ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2821
      IsUseNewModule: common.Bool, // #2823
      ChipLibVersion: common.UInt8, // #2825
      WaitTime: common.UInt8, // #2827
      LowGreyOrderOpt2: common.UInt8, // #2839
      SettingTime: common.UInt8, // #2855
      CurrentGain: common.UInt8, // #2867
      ErrorCurrentGain: common.UInt16, // #2881
      OutputVolt: common.UInt8, // #2895
      FirstLineDark: common.UInt8, // #2907
      Reserved: common.UInt8, // #2919
      LowGreyColor: common.UInt8, // #2931
      CouplingOptimizationEnOne: common.UInt8, // #2943
      SavePowerMode: common.Bool, // #2955
      ShadowLevel: common.UInt8, // #2967
      CouplingOptimizationEnTwo: common.Bool, // #2979
      CouplingOptimization: common.UInt8, // #2991
      CouplingOptimizationEnAdd: common.Bool, // #3003
      CouplingOptimizationVo: common.UInt8,
    }),
  ],
  'ChipHX8065ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8065ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8065.decompiled.cs:2818
 */
export const ChipHX8065ExtendProperty: t.Type<
  ChipHX8065ExtendProperty,
  ChipHX8065ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8065ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8065ExtendProperty') }),
  ],
  'ChipHX8065ExtendProperty',
);
export interface ChipHX8065ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  FirstRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  WaitTime?: number;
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
export interface ChipHX8065ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  FirstRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  WaitTime?: number;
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
export interface ChipHX8065ExtendProperty extends ChipHX8065ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8065ExtendProperty';
}
export interface ChipHX8065ExtendPropertyEncoded extends ChipHX8065ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8065ExtendProperty';
}
