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
      RedProperty: ChipMBI5264ExtendProperty, // #5821
      GreenProperty: ChipMBI5264ExtendProperty, // #5823
      BlueProperty: ChipMBI5264ExtendProperty, // #5825
      VRedProperty: ChipMBI5264ExtendProperty, // #5827
      PointDetectParameter, // #5843
      IsUseNewModule: common.Bool, // #5845
      ChipLibVersion: common.UInt8, // #5847
      FailureLEDElimination: common.Bool, // #5849
      GclkAddedNumer: common.UInt8, // #5863
      SubField: common.UInt8, // #5877
      GrayDepth: common.UInt8, // #5891
      ScanCount: common.UInt8, // #5918
      CompsentionTime: common.UInt16, // #5935
      GradientTransitionOptimizationTime: common.UInt16, // #5958
      M: common.UInt8, // #5981
      N: common.UInt8, // #6004
      Div: common.UInt8, // #6027
      IsAdvancedMode: common.Bool, // #6042
      IsGrayEnhncedMode: common.Bool, // #6054
      DefaultRegisterType: common.UInt8, // #6069
      SpecialDataLen: common.Int32, // #6081
      SpecialRegisterAddr: common.UInt32, // #6083
      FirstDataLen: common.Int32, // #6085
      FirstStartIndex: common.Int32, // #6087
      FirstRegisterAddr: common.Int32, // #6089
      ThirdDataLen: common.Int32,
    }),
  ],
  'ChipMBI5264RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5264RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5264.decompiled.cs:5812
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
