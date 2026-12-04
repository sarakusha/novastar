import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipMTS01ExtendProperty, ChipMTS01ExtendPropertyEncoded } from './ChipMTS01ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMTS01RGBVExtendPropertyBase: t.Type<
  ChipMTS01RGBVExtendPropertyBase,
  ChipMTS01RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7,
    }),
    t.partial({
      RedProperty: ChipMTS01ExtendProperty, // #3050
      GreenProperty: ChipMTS01ExtendProperty, // #3052
      BlueProperty: ChipMTS01ExtendProperty, // #3054
      VRedProperty: ChipMTS01ExtendProperty, // #3056
      IsUseNewModule: common.Bool, // #3062
      ChipLibVersion: common.UInt8, // #3064
      IsAdvancedMode: common.Bool, // #3066
      SetConfig: common.Bool, // #3082
      ScanType: common.UInt8, // #3098
      BitLevel: common.UInt8, // #3110
      SlotsSplitNum: common.UInt8, // #3131
      GainTest: common.UInt8, // #3152
      OpenMismatch: common.UInt8, // #3164
      SaveEnergy: common.Bool, // #3176
      M: common.UInt8, // #3192
      N: common.UInt8, // #3213
      K: common.UInt8, // #3234
      FrequencyPclk: common.UInt8, // #3246
      LowGrayBalanceMode: common.Bool, // #3265
      FrameBlanking: common.UInt16, // #3281
      LineBlanking: common.UInt16, // #3293
      TestMode: common.Bool, // #3305
      TemperatureTestLevel: common.UInt8, // #3321
      BadPointEn: common.Bool, // #3333
      Dummy: common.Bool, // #3349
      CloseMos: common.UInt8, // #3365
      OpenMos: common.UInt8, // #3377
      clmp: common.UInt8, // #3389
      SpecialDataLen: common.Int32, // #3401
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMTS01RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMTS01RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMTS01.decompiled.cs:3047
 */
export const ChipMTS01RGBVExtendProperty: t.Type<
  ChipMTS01RGBVExtendProperty,
  ChipMTS01RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMTS01RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMTS01RGBVExtendProperty') }),
  ],
  'ChipMTS01RGBVExtendProperty',
);
export interface ChipMTS01RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMTS01ExtendProperty;
  GreenProperty?: ChipMTS01ExtendProperty;
  BlueProperty?: ChipMTS01ExtendProperty;
  VRedProperty?: ChipMTS01ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  SetConfig?: boolean;
  ScanType?: number;
  BitLevel?: number;
  SlotsSplitNum?: number;
  GainTest?: number;
  OpenMismatch?: number;
  SaveEnergy?: boolean;
  M?: number;
  N?: number;
  K?: number;
  FrequencyPclk?: number;
  LowGrayBalanceMode?: boolean;
  FrameBlanking?: number;
  LineBlanking?: number;
  TestMode?: boolean;
  TemperatureTestLevel?: number;
  BadPointEn?: boolean;
  Dummy?: boolean;
  CloseMos?: number;
  OpenMos?: number;
  clmp?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMTS01RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMTS01ExtendPropertyEncoded;
  GreenProperty?: ChipMTS01ExtendPropertyEncoded;
  BlueProperty?: ChipMTS01ExtendPropertyEncoded;
  VRedProperty?: ChipMTS01ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  SetConfig?: boolean;
  ScanType?: number;
  BitLevel?: number;
  SlotsSplitNum?: number;
  GainTest?: number;
  OpenMismatch?: number;
  SaveEnergy?: boolean;
  M?: number;
  N?: number;
  K?: number;
  FrequencyPclk?: number;
  LowGrayBalanceMode?: boolean;
  FrameBlanking?: number;
  LineBlanking?: number;
  TestMode?: boolean;
  TemperatureTestLevel?: number;
  BadPointEn?: boolean;
  Dummy?: boolean;
  CloseMos?: number;
  OpenMos?: number;
  clmp?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMTS01RGBVExtendProperty extends ChipMTS01RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMTS01RGBVExtendProperty';
}
export interface ChipMTS01RGBVExtendPropertyEncoded extends ChipMTS01RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMTS01RGBVExtendProperty';
}
