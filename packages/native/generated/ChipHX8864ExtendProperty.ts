import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipHX8864ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3903
      SecondRegValue: common.UInt16, // #3905
      ThirdRegValue: common.UInt16, // #3907
      FourthRegValue: common.UInt16, // #3909
      FifthRegValue: common.UInt16, // #3911
      SixthRegValue: common.UInt16, // #3913
      IsUseNewModule: common.Bool, // #3915
      ChipLibVersion: common.UInt8, // #3917
      LowGreyOrderOptModel: common.UInt8, // #3919
      LowGreyOrderOpt2: common.UInt8, // #3931
      CouplingStartTime: common.UInt8, // #3947
      CurrentGain: common.UInt16, // #3959
      ErrorCurrentGain: common.UInt16, // #3973
      InflectionPointVoltage: common.UInt8, // #3987
      FirstLineCompensationTime: common.UInt8, // #3999
      ShadowEliminationTime: common.UInt8, // #4011
      FirstLineCompensationLevel: common.UInt8, // #4023
      ShadowEliminationLevel: common.UInt8, // #4035
      LowGrayColorCompensation: common.UInt8, // #4047
      CouplingOptimization1: common.UInt8, // #4059
      CouplingOptimization2Enable: common.Bool, // #4071
      CouplingOptimization2: common.UInt8, // #4083
      CouplingReguEnable: common.Bool, // #4095
      CouplingEnhan: common.UInt8,
    }),
  ],
  'ChipHX8864ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8864ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8864.decompiled.cs:3898
 */
export const ChipHX8864ExtendProperty = t.intersection(
  [
    ChipHX8864ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8864ExtendProperty') }),
  ],
  'ChipHX8864ExtendProperty',
);
export interface ChipHX8864ExtendProperty extends t.TypeOf<typeof ChipHX8864ExtendProperty> {}
