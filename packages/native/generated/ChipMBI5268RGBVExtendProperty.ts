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
      RedProperty: ChipMBI5268ExtendProperty, // #5137
      GreenProperty: ChipMBI5268ExtendProperty, // #5139
      BlueProperty: ChipMBI5268ExtendProperty, // #5141
      VRedProperty: ChipMBI5268ExtendProperty, // #5143
      IsUseNewModule: common.Bool, // #5155
      ChipLibVersion: common.UInt8, // #5157
      FailureLEDElimination: common.Bool, // #5159
      GclkAddedNumer: common.UInt8, // #5173
      SubField: common.UInt8, // #5187
      GrayDepth: common.UInt8, // #5201
      ScanCount: common.UInt8, // #5228
      CompsentionTime: common.UInt16, // #5248
      GradientTransitionOptimizationTime: common.UInt16, // #5271
      M: common.UInt8, // #5294
      N: common.UInt8, // #5317
      Div: common.UInt8, // #5340
      IsAdvancedMode: common.Bool, // #5355
      IsGrayEnhncedMode: common.Bool, // #5367
      DefaultRegisterType: common.UInt8, // #5382
      SpecialDataLen: common.Int32, // #5395
      SpecialRegisterAddr: common.UInt32, // #5397
      FirstDataLen: common.Int32, // #5399
      FirstStartIndex: common.Int32, // #5401
      FirstRegisterAddr: common.Int32, // #5403
      ThirdDataLen: common.Int32, // #5405
      PointDetectParameter,
    }),
  ],
  'ChipMBI5268RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5268RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5268.decompiled.cs:5134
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
