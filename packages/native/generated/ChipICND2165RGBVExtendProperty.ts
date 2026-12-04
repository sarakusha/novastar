import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2165ExtendProperty,
  ChipICND2165ExtendPropertyEncoded,
} from './ChipICND2165ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2165RGBVExtendPropertyBase: t.Type<
  ChipICND2165RGBVExtendPropertyBase,
  ChipICND2165RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipICND2165ExtendProperty, // #5287
      BlueProperty: ChipICND2165ExtendProperty, // #5289
      GreenProperty: ChipICND2165ExtendProperty, // #5291
      VRedProperty: ChipICND2165ExtendProperty, // #5297
      IsUseNewModule: common.Bool, // #5301
      ChipLibVersion: common.UInt8, // #5303
      LowGrayColorCompensationMaxValue: common.UInt8, // #5305
      CouplingOptimizationEnhance: common.Bool, // #5317
      GradientOptimization: common.Bool, // #5331
      GclkNum: common.UInt16, // #5345
      RefNumPerVs: common.UInt16, // #5360
      ScanType, // #5375
      GclkFreqP: common.UInt8, // #5394
      GclkFreqM: common.UInt8, // #5409
      GclkFreqN: common.UInt8, // #5424
      IsAdvancedMode: common.Bool, // #5439
      GclkNumberEn: common.Bool, // #5455
      FractionalFrequencyProEn: common.Bool, // #5471
      SpecialDataLen: common.Int32, // #5487
      SpecialRegisterAddr: common.UInt32, // #5489
      PointDetectParameter, // #5559
      ChipMemberIndex: common.Int32,
    }),
  ],
  'ChipICND2165RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2165RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2165.decompiled.cs:5286
 */
export const ChipICND2165RGBVExtendProperty: t.Type<
  ChipICND2165RGBVExtendProperty,
  ChipICND2165RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2165RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2165RGBVExtendProperty') }),
  ],
  'ChipICND2165RGBVExtendProperty',
);
export interface ChipICND2165RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2165ExtendProperty;
  BlueProperty?: ChipICND2165ExtendProperty;
  GreenProperty?: ChipICND2165ExtendProperty;
  VRedProperty?: ChipICND2165ExtendProperty;
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGrayColorCompensationMaxValue?: number;
  CouplingOptimizationEnhance?: boolean;
  GradientOptimization?: boolean;
  GclkNum?: number;
  RefNumPerVs?: number;
  ScanType?: ScanTypeEnum;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
  ChipMemberIndex?: number;
}
export interface ChipICND2165RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2165ExtendPropertyEncoded;
  BlueProperty?: ChipICND2165ExtendPropertyEncoded;
  GreenProperty?: ChipICND2165ExtendPropertyEncoded;
  VRedProperty?: ChipICND2165ExtendPropertyEncoded;
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGrayColorCompensationMaxValue?: number;
  CouplingOptimizationEnhance?: boolean;
  GradientOptimization?: boolean;
  GclkNum?: number;
  RefNumPerVs?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  ChipMemberIndex?: number;
}
export interface ChipICND2165RGBVExtendProperty extends ChipICND2165RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2165RGBVExtendProperty';
}
export interface ChipICND2165RGBVExtendPropertyEncoded extends ChipICND2165RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2165RGBVExtendProperty';
}
