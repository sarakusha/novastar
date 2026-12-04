import * as t from 'io-ts';
import * as common from '../lib/common';
import { LowAshGrade, LowAshGradeEnum } from './LowAshGrade'; // import
import { MultiplierGrade, MultiplierGradeEnum } from './MultiplierGrade'; // import
import { OpenTestVoltageGrade, OpenTestVoltageGradeEnum } from './OpenTestVoltageGrade'; // import
import { PWMModel, PWMModelEnum } from './PWMModel'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16259ExtendPropertyBase: t.Type<
  ChipSM16259ExtendPropertyBase,
  ChipSM16259ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsShadowsEnable: common.Bool_true, // #115
      MultiplierGrade: common.withDefault(MultiplierGrade, 'EightGrade'), // #128
      ScanTypeUshort: common.UInt8_32, // #141
      LowAshCompensationTwo: common.UInt8_0, // #154
      Gain: common.withDefault(common.UInt8, 57), // #167
      RegValueConfigFirst: common.UInt16_65337, // #182
      LowAshCompensationOne: common.UInt8_0, // #195
      IsOpenTest: common.Bool_false, // #208
      OpenTestVoltageGrade: common.withDefault(OpenTestVoltageGrade, 'OneVoltageGrade'), // #221
      BlankingMode: common.UInt8_2, // #234
      RegValueConfigSecond: common.UInt16_11, // #247
      IsEnergySaving: common.Bool_false, // #260
      ShadowVoltageOne: common.UInt8_0, // #273
      ShadowVoltageTwo: common.UInt8_0, // #286
      PWMModel: common.withDefault(PWMModel, 'OneModel'), // #299
      RegValueConfigThird: common.UInt16_3072, // #325
      RegValueConfigForth: common.UInt16_0,
    }),
    t.partial({
      LowAshGrade,
    }),
  ],
  'ChipSM16259ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16259ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16259.decompiled.cs:76
 */
export const ChipSM16259ExtendProperty: t.Type<
  ChipSM16259ExtendProperty,
  ChipSM16259ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16259ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16259ExtendProperty') }),
  ],
  'ChipSM16259ExtendProperty',
);
export interface ChipSM16259ExtendPropertyBase extends ChipBaseExtendPropey {
  IsShadowsEnable: boolean;
  MultiplierGrade: MultiplierGradeEnum;
  ScanTypeUshort: number;
  LowAshCompensationTwo: number;
  Gain: number;
  RegValueConfigFirst: number;
  LowAshCompensationOne: number;
  IsOpenTest: boolean;
  OpenTestVoltageGrade: OpenTestVoltageGradeEnum;
  BlankingMode: number;
  RegValueConfigSecond: number;
  IsEnergySaving: boolean;
  ShadowVoltageOne: number;
  ShadowVoltageTwo: number;
  PWMModel: PWMModelEnum;
  RegValueConfigThird: number;
  LowAshGrade?: LowAshGradeEnum;
  RegValueConfigForth: number;
}
export interface ChipSM16259ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsShadowsEnable: boolean;
  MultiplierGrade: keyof typeof MultiplierGradeEnum;
  ScanTypeUshort: number;
  LowAshCompensationTwo: number;
  Gain: number;
  RegValueConfigFirst: number;
  LowAshCompensationOne: number;
  IsOpenTest: boolean;
  OpenTestVoltageGrade: keyof typeof OpenTestVoltageGradeEnum;
  BlankingMode: number;
  RegValueConfigSecond: number;
  IsEnergySaving: boolean;
  ShadowVoltageOne: number;
  ShadowVoltageTwo: number;
  PWMModel: keyof typeof PWMModelEnum;
  RegValueConfigThird: number;
  LowAshGrade?: keyof typeof LowAshGradeEnum;
  RegValueConfigForth: number;
}
export interface ChipSM16259ExtendProperty extends ChipSM16259ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16259ExtendProperty';
}
export interface ChipSM16259ExtendPropertyEncoded extends ChipSM16259ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16259ExtendProperty';
}
