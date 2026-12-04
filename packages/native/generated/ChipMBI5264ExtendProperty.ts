import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5264ExtendPropertyBase: t.Type<
  ChipMBI5264ExtendPropertyBase,
  ChipMBI5264ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #5513
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #5521
      DarkBlockCompensationOneEn: common.Bool, // #5533
      DarkBlockCompensationTwo: common.UInt8, // #5545
      DarkBlockCompensationThree: common.UInt8, // #5557
      FirstSweepElimination: common.UInt8, // #5569
      FirstSweepEliminationEn: common.Bool, // #5581
      UnderEliminateGhost: common.UInt8, // #5593
      GrayHorizontalStripesEliminateEn: common.Bool, // #5605
      StaggeredChannels: common.UInt8, // #5617
      ChannelsStartSpeed: common.UInt8, // #5629
      ChannelsCloseSpeed: common.UInt8, // #5641
      KneeVoltage: common.UInt8, // #5653
      LowAshColorCastCompensation: common.UInt8, // #5665
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #5677
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #5689
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #5701
      GradientCompensationEnable: common.Bool, // #5713
      LowAshUniformityImproved1: common.UInt8, // #5725
      LowAshUniformityImproved2: common.UInt8, // #5738
      DislodgeBadPointsGrade: common.UInt8, // #5750
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5264ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5264ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5264.decompiled.cs:5510
 */
export const ChipMBI5264ExtendProperty: t.Type<
  ChipMBI5264ExtendProperty,
  ChipMBI5264ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5264ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5264ExtendProperty') }),
  ],
  'ChipMBI5264ExtendProperty',
);
export interface ChipMBI5264ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationOneEn?: boolean;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepElimination?: number;
  FirstSweepEliminationEn?: boolean;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  StaggeredChannels?: number;
  ChannelsStartSpeed?: number;
  ChannelsCloseSpeed?: number;
  KneeVoltage?: number;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  GradientCompensationEnable?: boolean;
  LowAshUniformityImproved1?: number;
  LowAshUniformityImproved2?: number;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
}
export type ChipMBI5264ExtendPropertyBaseEncoded = ChipMBI5264ExtendPropertyBase;
export interface ChipMBI5264ExtendProperty extends ChipMBI5264ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5264ExtendProperty';
}
export type ChipMBI5264ExtendPropertyEncoded = ChipMBI5264ExtendProperty;
