import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipHX8864ExtendPropertyBase: t.Type<
  ChipHX8864ExtendPropertyBase,
  ChipHX8864ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8864.decompiled.cs:3900
 */
export const ChipHX8864ExtendProperty: t.Type<
  ChipHX8864ExtendProperty,
  ChipHX8864ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8864ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8864ExtendProperty') }),
  ],
  'ChipHX8864ExtendProperty',
);
export interface ChipHX8864ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  SixthRegValue?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGreyOrderOptModel?: number;
  LowGreyOrderOpt2?: number;
  CouplingStartTime?: number;
  CurrentGain?: number;
  ErrorCurrentGain?: number;
  InflectionPointVoltage?: number;
  FirstLineCompensationTime?: number;
  ShadowEliminationTime?: number;
  FirstLineCompensationLevel?: number;
  ShadowEliminationLevel?: number;
  LowGrayColorCompensation?: number;
  CouplingOptimization1?: number;
  CouplingOptimization2Enable?: boolean;
  CouplingOptimization2?: number;
  CouplingReguEnable?: boolean;
  CouplingEnhan?: number;
}
export type ChipHX8864ExtendPropertyBaseEncoded = ChipHX8864ExtendPropertyBase;
export interface ChipHX8864ExtendProperty extends ChipHX8864ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8864ExtendProperty';
}
export type ChipHX8864ExtendPropertyEncoded = ChipHX8864ExtendProperty;
