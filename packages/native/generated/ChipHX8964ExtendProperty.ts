import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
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
      FirstRegValue: common.UInt16, // #2887
      IsUseNewModule: common.Bool, // #2889
      ChipLibVersion: common.UInt8, // #2891
      LowGreyOrderOpt2: common.UInt8, // #2893
      SettingTime: common.UInt8, // #2909
      OuAddTime: common.UInt8, // #2921
      QianW1: common.Bool, // #2933
      QianW2: common.Bool, // #2945
      CurrentGain: common.UInt8, // #2957
      SavePowerMode: common.Bool, // #2971
      ErrorCurrentGain: common.UInt16, // #2983
      OutputVolt: common.UInt8, // #2997
      FirstLineDark: common.UInt8, // #3009
      Reserved: common.UInt8, // #3021
      LowGreyColor: common.UInt8, // #3033
      CouplingOptimizationEnOne: common.UInt8, // #3045
      ShadowLevel: common.UInt8, // #3057
      CouplingOptimizationEnTwo: common.Bool, // #3069
      CouplingOptimization: common.UInt8, // #3081
      CouplingOptimizationEnAdd: common.Bool, // #3093
      CouplingOptimizationVo: common.UInt8, // #3105
      RemoveBadPoint: common.Bool,
    }),
  ],
  'ChipHX8964ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8964ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8964.decompiled.cs:2882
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
export type ChipHX8964ExtendPropertyBaseEncoded = ChipHX8964ExtendPropertyBase;
export interface ChipHX8964ExtendProperty extends ChipHX8964ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8964ExtendProperty';
}
export type ChipHX8964ExtendPropertyEncoded = ChipHX8964ExtendProperty;
