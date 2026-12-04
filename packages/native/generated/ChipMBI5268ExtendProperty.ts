import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5268ExtendPropertyBase: t.Type<
  ChipMBI5268ExtendPropertyBase,
  ChipMBI5268ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #4850
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      G: common.UInt8, // #4854
      DarkBlockCompensationOneEn: common.Bool, // #4867
      DarkBlockCompensationOne: common.UInt8, // #4879
      DarkBlockCompensationTwo: common.UInt8, // #4891
      DarkBlockCompensationThree: common.UInt8, // #4903
      FirstSweepEliminationEn: common.Bool, // #4915
      FirstSweepElimination: common.UInt8, // #4927
      UnderEliminateGhost: common.UInt8, // #4939
      GrayHorizontalStripesEliminateEn: common.Bool, // #4951
      LowAshColorCastCompensation: common.UInt8, // #4963
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #4975
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #4987
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #4999
      GradientCompensationEnable: common.Bool, // #5011
      LowAshUniformityImproved1: common.UInt8, // #5023
      LowAshUniformityImproved2: common.UInt8, // #5036
      DislodgeBadPointsGrade: common.UInt8, // #5048
      CurrentGain: common.UInt8, // #5060
      VrextVoltageEnable: common.Bool,
    }),
  ],
  'ChipMBI5268ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5268ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5268.decompiled.cs:4849
 */
export const ChipMBI5268ExtendProperty: t.Type<
  ChipMBI5268ExtendProperty,
  ChipMBI5268ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5268ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5268ExtendProperty') }),
  ],
  'ChipMBI5268ExtendProperty',
);
export interface ChipMBI5268ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  G?: number;
  DarkBlockCompensationOneEn?: boolean;
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepEliminationEn?: boolean;
  FirstSweepElimination?: number;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  GradientCompensationEnable?: boolean;
  LowAshUniformityImproved1?: number;
  LowAshUniformityImproved2?: number;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
  VrextVoltageEnable?: boolean;
}
export interface ChipMBI5268ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  G?: number;
  DarkBlockCompensationOneEn?: boolean;
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepEliminationEn?: boolean;
  FirstSweepElimination?: number;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  GradientCompensationEnable?: boolean;
  LowAshUniformityImproved1?: number;
  LowAshUniformityImproved2?: number;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
  VrextVoltageEnable?: boolean;
}
export interface ChipMBI5268ExtendProperty extends ChipMBI5268ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5268ExtendProperty';
}
export interface ChipMBI5268ExtendPropertyEncoded extends ChipMBI5268ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5268ExtendProperty';
}
