import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5264ExtendProperty,
  ChipMBI5264ExtendPropertyEncoded,
} from './ChipMBI5264ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5264RGBVExtendPropertyBase: t.Type<
  ChipMBI5264RGBVExtendPropertyBase,
  ChipMBI5264RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipMBI5264ExtendProperty, // #5828
      GreenProperty: ChipMBI5264ExtendProperty, // #5830
      BlueProperty: ChipMBI5264ExtendProperty, // #5832
      VRedProperty: ChipMBI5264ExtendProperty, // #5834
      PointDetectParameter, // #5850
      IsUseNewModule: common.Bool, // #5852
      ChipLibVersion: common.UInt8, // #5854
      FailureLEDElimination: common.Bool, // #5856
      GclkAddedNumer: common.UInt8, // #5870
      SubField: common.UInt8, // #5884
      GrayDepth: common.UInt8, // #5898
      ScanCount: common.UInt8, // #5925
      CompsentionTime: common.UInt16, // #5942
      GradientTransitionOptimizationTime: common.UInt16, // #5965
      M: common.UInt8, // #5988
      N: common.UInt8, // #6011
      Div: common.UInt8, // #6034
      IsAdvancedMode: common.Bool, // #6049
      IsGrayEnhncedMode: common.Bool, // #6061
      DefaultRegisterType: common.UInt8, // #6076
      SpecialDataLen: common.Int32, // #6088
      SpecialRegisterAddr: common.UInt32, // #6090
      FirstDataLen: common.Int32, // #6092
      FirstStartIndex: common.Int32, // #6094
      FirstRegisterAddr: common.Int32, // #6096
      ThirdDataLen: common.Int32,
    }),
  ],
  'ChipMBI5264RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5264RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5264.decompiled.cs:5817
 */
export const ChipMBI5264RGBVExtendProperty: t.Type<
  ChipMBI5264RGBVExtendProperty,
  ChipMBI5264RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5264RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5264RGBVExtendProperty') }),
  ],
  'ChipMBI5264RGBVExtendProperty',
);
export interface ChipMBI5264RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5264ExtendProperty;
  GreenProperty?: ChipMBI5264ExtendProperty;
  BlueProperty?: ChipMBI5264ExtendProperty;
  VRedProperty?: ChipMBI5264ExtendProperty;
  PointDetectParameter?: PointDetectParameter;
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
}
export interface ChipMBI5264RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5264ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5264ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5264ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5264ExtendPropertyEncoded;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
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
}
export interface ChipMBI5264RGBVExtendProperty extends ChipMBI5264RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5264RGBVExtendProperty';
}
export interface ChipMBI5264RGBVExtendPropertyEncoded extends ChipMBI5264RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5264RGBVExtendProperty';
}
