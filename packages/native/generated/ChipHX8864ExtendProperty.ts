import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      FirstRegValue: common.UInt16, // #3912
      SecondRegValue: common.UInt16, // #3914
      ThirdRegValue: common.UInt16, // #3916
      FourthRegValue: common.UInt16, // #3918
      FifthRegValue: common.UInt16, // #3920
      SixthRegValue: common.UInt16, // #3922
      IsUseNewModule: common.Bool, // #3924
      ChipLibVersion: common.UInt8, // #3926
      LowGreyOrderOptModel: common.UInt8, // #3928
      LowGreyOrderOpt2: common.UInt8, // #3940
      CouplingStartTime: common.UInt8, // #3956
      CurrentGain: common.UInt16, // #3968
      ErrorCurrentGain: common.UInt16, // #3982
      InflectionPointVoltage: common.UInt8, // #3996
      FirstLineCompensationTime: common.UInt8, // #4008
      ShadowEliminationTime: common.UInt8, // #4020
      FirstLineCompensationLevel: common.UInt8, // #4032
      ShadowEliminationLevel: common.UInt8, // #4044
      LowGrayColorCompensation: common.UInt8, // #4056
      CouplingOptimization1: common.UInt8, // #4068
      CouplingOptimization2Enable: common.Bool, // #4080
      CouplingOptimization2: common.UInt8, // #4092
      CouplingReguEnable: common.Bool, // #4104
      CouplingEnhan: common.UInt8,
    }),
  ],
  'ChipHX8864ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8864ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8864.decompiled.cs:3909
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
export interface ChipHX8864ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipHX8864ExtendProperty extends ChipHX8864ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8864ExtendProperty';
}
export interface ChipHX8864ExtendPropertyEncoded extends ChipHX8864ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8864ExtendProperty';
}
