import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS2218ExtendPropertyBase: t.Type<
  ChipTBS2218ExtendPropertyBase,
  ChipTBS2218ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_49, // #3402
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3408
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3410
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3406
      ChipLibVersion: common.UInt8, // #3412
      BlankingOneLevel: common.UInt8, // #3414
      BlankingTwoTime: common.UInt8, // #3426
      LowGrayCompensationOne: common.UInt8, // #3438
      LowGrayCompensationTwo: common.UInt8, // #3450
      LowGrayTransverseStriationImprove: common.UInt8, // #3462
      CouplingOptimizationOne: common.UInt8, // #3474
      CurrentGain: common.UInt8, // #3486
      LowgrayDeviationCompensation3: common.UInt8, // #3498
      LowgrayBrightCompensationTime: common.UInt8, // #3510
      LowgrayBrightCompensationTimeEn: common.Bool, // #3522
      LowgrayBrightCompensation1: common.UInt8, // #3534
      KneeVoltage: common.UInt8, // #3546
      CurrentGear: common.UInt8, // #3558
      CouplingOptimizationMode: common.UInt8, // #3570
      GradualTransitionOptimization2: common.UInt8, // #3582
      GradualTransitionOptimization3: common.UInt8, // #3594
      OpenDetectionVoltage: common.UInt8,
    }),
  ],
  'ChipTBS2218ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS2218ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS2218.decompiled.cs:3401
 */
export const ChipTBS2218ExtendProperty: t.Type<
  ChipTBS2218ExtendProperty,
  ChipTBS2218ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTBS2218ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS2218ExtendProperty') }),
  ],
  'ChipTBS2218ExtendProperty',
);
export interface ChipTBS2218ExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENTH: number;
  REMOVEBADPOINTSREGLENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  RemoveBadPointsRegValue: number[];
  BlankingOneLevel?: number;
  BlankingTwoTime?: number;
  LowGrayCompensationOne?: number;
  LowGrayCompensationTwo?: number;
  LowGrayTransverseStriationImprove?: number;
  CouplingOptimizationOne?: number;
  CurrentGain?: number;
  LowgrayDeviationCompensation3?: number;
  LowgrayBrightCompensationTime?: number;
  LowgrayBrightCompensationTimeEn?: boolean;
  LowgrayBrightCompensation1?: number;
  KneeVoltage?: number;
  CurrentGear?: number;
  CouplingOptimizationMode?: number;
  GradualTransitionOptimization2?: number;
  GradualTransitionOptimization3?: number;
  OpenDetectionVoltage?: number;
}
export interface ChipTBS2218ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REGLENTH: number;
  REMOVEBADPOINTSREGLENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  RemoveBadPointsRegValue: number[];
  BlankingOneLevel?: number;
  BlankingTwoTime?: number;
  LowGrayCompensationOne?: number;
  LowGrayCompensationTwo?: number;
  LowGrayTransverseStriationImprove?: number;
  CouplingOptimizationOne?: number;
  CurrentGain?: number;
  LowgrayDeviationCompensation3?: number;
  LowgrayBrightCompensationTime?: number;
  LowgrayBrightCompensationTimeEn?: boolean;
  LowgrayBrightCompensation1?: number;
  KneeVoltage?: number;
  CurrentGear?: number;
  CouplingOptimizationMode?: number;
  GradualTransitionOptimization2?: number;
  GradualTransitionOptimization3?: number;
  OpenDetectionVoltage?: number;
}
export interface ChipTBS2218ExtendProperty extends ChipTBS2218ExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS2218ExtendProperty';
}
export interface ChipTBS2218ExtendPropertyEncoded extends ChipTBS2218ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS2218ExtendProperty';
}
