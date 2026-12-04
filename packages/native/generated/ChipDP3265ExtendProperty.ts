import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipDP3265ExtendPropertyBase: t.Type<
  ChipDP3265ExtendPropertyBase,
  ChipDP3265ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #4081
      AddOneRegisterFor3269S: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4085
      ChipLibVersion: common.UInt8, // #4087
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #4089
      LowGreyPittingOptimization: common.UInt8, // #4101
      GammaSmoothingLevel: common.UInt8, // #4113
      ShadowEliminationLevelEnable: common.Bool, // #4125
      LowGrayDisplayEnhance: common.Bool, // #4137
      ShadowEliminationLevel: common.UInt8, // #4149
      ShadowEliminationTime: common.UInt8, // #4161
      ShadowEliminationMoment: common.UInt8, // #4173
      CouplingOptimizationEnable: common.Bool, // #4185
      CouplingOptimizationEnhance: common.Bool, // #4197
      CouplingOptimizationGrade: common.UInt8, // #4209
      CoupledOptimization1: common.UInt8, // #4221
      CouplingCoefficient: common.UInt8, // #4233
      CurrentGain: common.UInt16,
    }),
  ],
  'ChipDP3265ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3265ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3265.decompiled.cs:4080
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
export type ChipDP3265ExtendPropertyBaseEncoded = ChipDP3265ExtendPropertyBase;
export interface ChipDP3265ExtendProperty extends ChipDP3265ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3265ExtendProperty';
}
export type ChipDP3265ExtendPropertyEncoded = ChipDP3265ExtendProperty;
