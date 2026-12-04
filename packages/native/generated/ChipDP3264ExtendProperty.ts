import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      IsUseNewModule: common.Bool, // #3375
      ChipLibVersion: common.UInt8, // #3377
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #3379
      LowGreyPittingOptimization: common.UInt8, // #3391
      GammaSmoothingLevel: common.UInt8, // #3403
      ShadowEliminationLevelEnable: common.Bool, // #3415
      ShadowEliminationLevel: common.UInt8, // #3427
      ShadowEliminationTime: common.UInt8, // #3439
      ShadowEliminationMoment: common.UInt8, // #3451
      CouplingOptimizationEnable: common.Bool, // #3463
      CouplingOptimizationEnhance: common.Bool, // #3475
      CouplingOptimizationGrade: common.UInt8, // #3487
      CouplingCoefficient: common.UInt8, // #3499
      CurrentGain: common.UInt16,
    }),
  ],
  'ChipDP3264ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3264ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3264.decompiled.cs:3372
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
export interface ChipDP3264ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipDP3264ExtendProperty extends ChipDP3264ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3264ExtendProperty';
}
export interface ChipDP3264ExtendPropertyEncoded extends ChipDP3264ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3264ExtendProperty';
}
