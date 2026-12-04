import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipDP3264ExtendPropertyBase: t.Type<
  ChipDP3264ExtendPropertyBase,
  ChipDP3264ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3382
      ChipLibVersion: common.UInt8, // #3384
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #3386
      LowGreyPittingOptimization: common.UInt8, // #3398
      GammaSmoothingLevel: common.UInt8, // #3410
      ShadowEliminationLevelEnable: common.Bool, // #3422
      ShadowEliminationLevel: common.UInt8, // #3434
      ShadowEliminationTime: common.UInt8, // #3446
      ShadowEliminationMoment: common.UInt8, // #3458
      CouplingOptimizationEnable: common.Bool, // #3470
      CouplingOptimizationEnhance: common.Bool, // #3482
      CouplingOptimizationGrade: common.UInt8, // #3494
      CouplingCoefficient: common.UInt8, // #3506
      CurrentGain: common.UInt16,
    }),
  ],
  'ChipDP3264ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3264ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3264.decompiled.cs:3377
 */
export const ChipDP3264ExtendProperty: t.Type<
  ChipDP3264ExtendProperty,
  ChipDP3264ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3264ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3264ExtendProperty') }),
  ],
  'ChipDP3264ExtendProperty',
);
export interface ChipDP3264ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ConstantCurrentOutputInflectionPointGrade?: number;
  LowGreyPittingOptimization?: number;
  GammaSmoothingLevel?: number;
  ShadowEliminationLevelEnable?: boolean;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowEliminationMoment?: number;
  CouplingOptimizationEnable?: boolean;
  CouplingOptimizationEnhance?: boolean;
  CouplingOptimizationGrade?: number;
  CouplingCoefficient?: number;
  CurrentGain?: number;
}
export type ChipDP3264ExtendPropertyBaseEncoded = ChipDP3264ExtendPropertyBase;
export interface ChipDP3264ExtendProperty extends ChipDP3264ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3264ExtendProperty';
}
export type ChipDP3264ExtendPropertyEncoded = ChipDP3264ExtendProperty;
