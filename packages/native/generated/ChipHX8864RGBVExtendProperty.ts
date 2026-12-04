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
      RedProperty: ChipHX8864ExtendProperty, // #4183
      GreenProperty: ChipHX8864ExtendProperty, // #4185
      BlueProperty: ChipHX8864ExtendProperty, // #4187
      VRedProperty: ChipHX8864ExtendProperty, // #4189
      SubField: common.UInt8, // #4214
      GrayDepth: common.UInt8, // #4236
      IsAdvancedMode: common.Bool, // #4260
      GammaTable: common.Bool, // #4272
      IsUseNewModule: common.Bool, // #4284
      SpecialDataLen: common.Int32, // #4286
      SpecialRegisterAddr: common.UInt32, // #4288
      GclkFreqP: common.UInt8, // #4290
      GclkFreqN: common.UInt8, // #4304
      GclkFreqM: common.UInt8, // #4318
      OpenCircuitDetctEnable: common.Bool, // #4341
      IsNeedConfigureReg: common.Bool, // #4355
      PointDetectParameter, // #4357
      FirstDataLen: common.Int32, // #4359
      FirstStartIndex: common.Int32, // #4361
      FirstRegisterAddr: common.Int32, // #4363
      SecondDataLen: common.Int32, // #4365
      SecondStartIndex: common.Int32, // #4367
      SecondRegisterAddr: common.Int32, // #4369
      ThirdDataLen: common.Int32, // #4371
      ThirdDataStartIndex: common.Int32, // #4373
      ThirdRegisterAddr: common.Int32, // #4375
      FourthDataLen: common.Int32, // #4377
      FourthStartIndex: common.Int32, // #4379
      FourthRegisterAddr: common.Int32, // #4381
      FifthDataLen: common.Int32, // #4383
      FifthStartIndex: common.Int32, // #4385
      FifthRegisterAddr: common.Int32, // #4387
      SixthDataLen: common.Int32, // #4389
      SixthStartIndex: common.Int32, // #4391
      SixthRegisterAddr: common.Int32, // #4393
      ErrRedGain: common.Int32,
    }),
  ],
  'ChipHX8864RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8864RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8864.decompiled.cs:4176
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
