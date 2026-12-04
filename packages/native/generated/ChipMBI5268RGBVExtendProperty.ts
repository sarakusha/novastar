import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5268ExtendProperty,
  ChipMBI5268ExtendPropertyEncoded,
} from './ChipMBI5268ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5268RGBVExtendPropertyBase: t.Type<
  ChipMBI5268RGBVExtendPropertyBase,
  ChipMBI5268RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipMBI5268ExtendProperty, // #5124
      GreenProperty: ChipMBI5268ExtendProperty, // #5126
      BlueProperty: ChipMBI5268ExtendProperty, // #5128
      VRedProperty: ChipMBI5268ExtendProperty, // #5130
      IsUseNewModule: common.Bool, // #5142
      ChipLibVersion: common.UInt8, // #5144
      FailureLEDElimination: common.Bool, // #5146
      GclkAddedNumer: common.UInt8, // #5160
      SubField: common.UInt8, // #5174
      GrayDepth: common.UInt8, // #5188
      ScanCount: common.UInt8, // #5215
      CompsentionTime: common.UInt16, // #5235
      GradientTransitionOptimizationTime: common.UInt16, // #5258
      M: common.UInt8, // #5281
      N: common.UInt8, // #5304
      Div: common.UInt8, // #5327
      IsAdvancedMode: common.Bool, // #5342
      IsGrayEnhncedMode: common.Bool, // #5354
      DefaultRegisterType: common.UInt8, // #5369
      SpecialDataLen: common.Int32, // #5382
      SpecialRegisterAddr: common.UInt32, // #5384
      FirstDataLen: common.Int32, // #5386
      FirstStartIndex: common.Int32, // #5388
      FirstRegisterAddr: common.Int32, // #5390
      ThirdDataLen: common.Int32, // #5392
      PointDetectParameter,
    }),
  ],
  'ChipMBI5268RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5268RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5268.decompiled.cs:5119
 */
export const ChipMBI5268RGBVExtendProperty: t.Type<
  ChipMBI5268RGBVExtendProperty,
  ChipMBI5268RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5268RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5268RGBVExtendProperty') }),
  ],
  'ChipMBI5268RGBVExtendProperty',
);
export interface ChipMBI5268RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5268ExtendProperty;
  GreenProperty?: ChipMBI5268ExtendProperty;
  BlueProperty?: ChipMBI5268ExtendProperty;
  VRedProperty?: ChipMBI5268ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FailureLEDElimination?: boolean;
  GclkAddedNumer?: number;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  CompsentionTime?: number;
  GradientTransitionOptimizationTime?: number;
  M?: number;
  N?: number;
  Div?: number;
  IsAdvancedMode?: boolean;
  IsGrayEnhncedMode?: boolean;
  DefaultRegisterType?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipMBI5268RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5268ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5268ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5268ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5268ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FailureLEDElimination?: boolean;
  GclkAddedNumer?: number;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  CompsentionTime?: number;
  GradientTransitionOptimizationTime?: number;
  M?: number;
  N?: number;
  Div?: number;
  IsAdvancedMode?: boolean;
  IsGrayEnhncedMode?: boolean;
  DefaultRegisterType?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipMBI5268RGBVExtendProperty extends ChipMBI5268RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5268RGBVExtendProperty';
}
export interface ChipMBI5268RGBVExtendPropertyEncoded extends ChipMBI5268RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5268RGBVExtendProperty';
}
