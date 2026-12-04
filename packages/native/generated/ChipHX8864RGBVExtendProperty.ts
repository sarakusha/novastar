import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8864ExtendProperty,
  ChipHX8864ExtendPropertyEncoded,
} from './ChipHX8864ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8864RGBVExtendPropertyBase: t.Type<
  ChipHX8864RGBVExtendPropertyBase,
  ChipHX8864RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_15,
    }),
    t.partial({
      RedProperty: ChipHX8864ExtendProperty, // #4192
      GreenProperty: ChipHX8864ExtendProperty, // #4194
      BlueProperty: ChipHX8864ExtendProperty, // #4196
      VRedProperty: ChipHX8864ExtendProperty, // #4198
      SubField: common.UInt8, // #4223
      GrayDepth: common.UInt8, // #4245
      IsAdvancedMode: common.Bool, // #4269
      GammaTable: common.Bool, // #4281
      IsUseNewModule: common.Bool, // #4293
      SpecialDataLen: common.Int32, // #4295
      SpecialRegisterAddr: common.UInt32, // #4297
      GclkFreqP: common.UInt8, // #4299
      GclkFreqN: common.UInt8, // #4313
      GclkFreqM: common.UInt8, // #4327
      OpenCircuitDetctEnable: common.Bool, // #4350
      IsNeedConfigureReg: common.Bool, // #4364
      PointDetectParameter, // #4366
      FirstDataLen: common.Int32, // #4368
      FirstStartIndex: common.Int32, // #4370
      FirstRegisterAddr: common.Int32, // #4372
      SecondDataLen: common.Int32, // #4374
      SecondStartIndex: common.Int32, // #4376
      SecondRegisterAddr: common.Int32, // #4378
      ThirdDataLen: common.Int32, // #4380
      ThirdDataStartIndex: common.Int32, // #4382
      ThirdRegisterAddr: common.Int32, // #4384
      FourthDataLen: common.Int32, // #4386
      FourthStartIndex: common.Int32, // #4388
      FourthRegisterAddr: common.Int32, // #4390
      FifthDataLen: common.Int32, // #4392
      FifthStartIndex: common.Int32, // #4394
      FifthRegisterAddr: common.Int32, // #4396
      SixthDataLen: common.Int32, // #4398
      SixthStartIndex: common.Int32, // #4400
      SixthRegisterAddr: common.Int32, // #4402
      ErrRedGain: common.Int32,
    }),
  ],
  'ChipHX8864RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8864RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8864.decompiled.cs:4187
 */
export const ChipHX8864RGBVExtendProperty: t.Type<
  ChipHX8864RGBVExtendProperty,
  ChipHX8864RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8864RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8864RGBVExtendProperty') }),
  ],
  'ChipHX8864RGBVExtendProperty',
);
export interface ChipHX8864RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipHX8864ExtendProperty;
  GreenProperty?: ChipHX8864ExtendProperty;
  BlueProperty?: ChipHX8864ExtendProperty;
  VRedProperty?: ChipHX8864ExtendProperty;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  GammaTable?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  GclkFreqP?: number;
  GclkFreqN?: number;
  GclkFreqM?: number;
  OpenCircuitDetctEnable?: boolean;
  IsNeedConfigureReg?: boolean;
  PointDetectParameter?: PointDetectParameter;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  SixthRegisterAddr?: number;
  ErrRedGain?: number;
}
export interface ChipHX8864RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipHX8864ExtendPropertyEncoded;
  GreenProperty?: ChipHX8864ExtendPropertyEncoded;
  BlueProperty?: ChipHX8864ExtendPropertyEncoded;
  VRedProperty?: ChipHX8864ExtendPropertyEncoded;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  GammaTable?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  GclkFreqP?: number;
  GclkFreqN?: number;
  GclkFreqM?: number;
  OpenCircuitDetctEnable?: boolean;
  IsNeedConfigureReg?: boolean;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  SixthRegisterAddr?: number;
  ErrRedGain?: number;
}
export interface ChipHX8864RGBVExtendProperty extends ChipHX8864RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8864RGBVExtendProperty';
}
export interface ChipHX8864RGBVExtendPropertyEncoded extends ChipHX8864RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8864RGBVExtendProperty';
}
