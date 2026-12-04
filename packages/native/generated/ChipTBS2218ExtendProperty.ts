import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipTBS2218ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_49, // #3384
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3390
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3392
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3388
      ChipLibVersion: common.UInt8, // #3394
      BlankingOneLevel: common.UInt8, // #3396
      BlankingTwoTime: common.UInt8, // #3408
      LowGrayCompensationOne: common.UInt8, // #3420
      LowGrayCompensationTwo: common.UInt8, // #3432
      LowGrayTransverseStriationImprove: common.UInt8, // #3444
      CouplingOptimizationOne: common.UInt8, // #3456
      CurrentGain: common.UInt8, // #3468
      LowgrayDeviationCompensation3: common.UInt8, // #3480
      LowgrayBrightCompensationTime: common.UInt8, // #3492
      LowgrayBrightCompensationTimeEn: common.Bool, // #3504
      LowgrayBrightCompensation1: common.UInt8, // #3516
      KneeVoltage: common.UInt8, // #3528
      CurrentGear: common.UInt8, // #3540
      CouplingOptimizationMode: common.UInt8, // #3552
      GradualTransitionOptimization2: common.UInt8, // #3564
      GradualTransitionOptimization3: common.UInt8, // #3576
      OpenDetectionVoltage: common.UInt8,
    }),
  ],
  'ChipTBS2218ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS2218ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS2218.decompiled.cs:3381
 */
export const ChipTBS2218ExtendProperty = t.intersection(
  [
    ChipTBS2218ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS2218ExtendProperty') }),
  ],
  'ChipTBS2218ExtendProperty',
);
export interface ChipTBS2218ExtendProperty extends t.TypeOf<typeof ChipTBS2218ExtendProperty> {}
