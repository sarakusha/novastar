import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5264ExtendPropertyBase: t.Type<
  ChipMBI5264ExtendPropertyBase,
  ChipMBI5264ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #5506
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #5514
      DarkBlockCompensationOneEn: common.Bool, // #5526
      DarkBlockCompensationTwo: common.UInt8, // #5538
      DarkBlockCompensationThree: common.UInt8, // #5550
      FirstSweepElimination: common.UInt8, // #5562
      FirstSweepEliminationEn: common.Bool, // #5574
      UnderEliminateGhost: common.UInt8, // #5586
      GrayHorizontalStripesEliminateEn: common.Bool, // #5598
      StaggeredChannels: common.UInt8, // #5610
      ChannelsStartSpeed: common.UInt8, // #5622
      ChannelsCloseSpeed: common.UInt8, // #5634
      KneeVoltage: common.UInt8, // #5646
      LowAshColorCastCompensation: common.UInt8, // #5658
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #5670
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #5682
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #5694
      GradientCompensationEnable: common.Bool, // #5706
      LowAshUniformityImproved1: common.UInt8, // #5718
      LowAshUniformityImproved2: common.UInt8, // #5731
      DislodgeBadPointsGrade: common.UInt8, // #5743
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5264ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5264ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5264.decompiled.cs:5505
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
export interface ChipMBI5264ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipMBI5264ExtendProperty extends ChipMBI5264ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5264ExtendProperty';
}
export interface ChipMBI5264ExtendPropertyEncoded extends ChipMBI5264ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5264ExtendProperty';
}
