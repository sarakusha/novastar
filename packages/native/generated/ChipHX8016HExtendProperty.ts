import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8016HExtendPropertyBase: t.Type<
  ChipHX8016HExtendPropertyBase,
  ChipHX8016HExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #2756
      IsUseNewModule: common.Bool, // #2758
      ChipLibVersion: common.UInt8, // #2760
      WaitTime: common.UInt8, // #2762
      LowGreyOrderOpt2: common.UInt8, // #2774
      SettingTime: common.UInt8, // #2790
      CurrentGain: common.UInt8, // #2802
      ErrorCurrentGain: common.UInt16, // #2816
      OutputVolt: common.UInt8, // #2830
      FirstLineDark: common.UInt8, // #2842
      Reserved: common.UInt8, // #2854
      LowGreyColor: common.UInt8, // #2866
      CouplingOptimizationEnOne: common.UInt8, // #2878
      SavePowerMode: common.Bool, // #2890
      ShadowLevel: common.UInt8, // #2902
      CouplingOptimizationEnTwo: common.Bool, // #2914
      CouplingOptimization: common.UInt8, // #2926
      CouplingOptimizationEnAdd: common.Bool, // #2938
      CouplingOptimizationVo: common.UInt8,
    }),
  ],
  'ChipHX8016HExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8016HExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8016H.decompiled.cs:2753
 */
export const ChipHX8016HExtendProperty: t.Type<
  ChipHX8016HExtendProperty,
  ChipHX8016HExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8016HExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8016HExtendProperty') }),
  ],
  'ChipHX8016HExtendProperty',
);
export interface ChipHX8016HExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipHX8016HExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipHX8016HExtendProperty extends ChipHX8016HExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8016HExtendProperty';
}
export interface ChipHX8016HExtendPropertyEncoded extends ChipHX8016HExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8016HExtendProperty';
}
