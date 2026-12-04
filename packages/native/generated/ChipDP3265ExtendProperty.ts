import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3265ExtendPropertyBase: t.Type<
  ChipDP3265ExtendPropertyBase,
  ChipDP3265ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #4150
      AddOneRegisterFor3269S: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4154
      ChipLibVersion: common.UInt8, // #4156
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #4158
      LowGreyPittingOptimization: common.UInt8, // #4170
      GammaSmoothingLevel: common.UInt8, // #4182
      ShadowEliminationLevelEnable: common.Bool, // #4194
      LowGrayDisplayEnhance: common.Bool, // #4206
      ShadowEliminationLevel: common.UInt8, // #4218
      ShadowEliminationTime: common.UInt8, // #4230
      ShadowEliminationMoment: common.UInt8, // #4242
      CouplingOptimizationEnable: common.Bool, // #4254
      CouplingOptimizationEnhance: common.Bool, // #4266
      CouplingOptimizationGrade: common.UInt8, // #4278
      CoupledOptimization1: common.UInt8, // #4290
      CouplingCoefficient: common.UInt8, // #4302
      CurrentGain: common.UInt16,
    }),
  ],
  'ChipDP3265ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3265ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3265.decompiled.cs:4149
 */
export const ChipDP3265ExtendProperty: t.Type<
  ChipDP3265ExtendProperty,
  ChipDP3265ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3265ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3265ExtendProperty') }),
  ],
  'ChipDP3265ExtendProperty',
);
export interface ChipDP3265ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  AddOneRegisterFor3269S: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ConstantCurrentOutputInflectionPointGrade?: number;
  LowGreyPittingOptimization?: number;
  GammaSmoothingLevel?: number;
  ShadowEliminationLevelEnable?: boolean;
  LowGrayDisplayEnhance?: boolean;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowEliminationMoment?: number;
  CouplingOptimizationEnable?: boolean;
  CouplingOptimizationEnhance?: boolean;
  CouplingOptimizationGrade?: number;
  CoupledOptimization1?: number;
  CouplingCoefficient?: number;
  CurrentGain?: number;
}
export interface ChipDP3265ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  AddOneRegisterFor3269S: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ConstantCurrentOutputInflectionPointGrade?: number;
  LowGreyPittingOptimization?: number;
  GammaSmoothingLevel?: number;
  ShadowEliminationLevelEnable?: boolean;
  LowGrayDisplayEnhance?: boolean;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowEliminationMoment?: number;
  CouplingOptimizationEnable?: boolean;
  CouplingOptimizationEnhance?: boolean;
  CouplingOptimizationGrade?: number;
  CoupledOptimization1?: number;
  CouplingCoefficient?: number;
  CurrentGain?: number;
}
export interface ChipDP3265ExtendProperty extends ChipDP3265ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3265ExtendProperty';
}
export interface ChipDP3265ExtendPropertyEncoded extends ChipDP3265ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3265ExtendProperty';
}
