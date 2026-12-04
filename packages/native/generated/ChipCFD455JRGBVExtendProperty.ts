import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD455JExtendProperty,
  ChipCFD455JExtendPropertyEncoded,
} from './ChipCFD455JExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD455JRGBVExtendPropertyBase: t.Type<
  ChipCFD455JRGBVExtendPropertyBase,
  ChipCFD455JRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD455JExtendProperty, // #3280
      GreenProperty: ChipCFD455JExtendProperty, // #3282
      BlueProperty: ChipCFD455JExtendProperty, // #3284
      VRedProperty: ChipCFD455JExtendProperty, // #3286
      IsUseNewModule: common.Bool, // #3288
      IsOpenLowGrayOptimize: common.Bool, // #3306
      SubField: common.UInt8, // #3318
      GrayDepth: common.UInt8, // #3339
      IsAdvancedMode: common.Bool, // #3364
      PLLFreqDivision: common.UInt8, // #3376
      PLLFreqDoubling: common.UInt8, // #3390
      GainMappingScale: common.Int32, // #3446
      SpecialDataLen: common.Int32, // #3462
      SpecialRegisterAddr: common.UInt32, // #3464
      PointDetectParameter, // #3466
    }),
  ],
  'ChipCFD455JRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455JRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455J.decompiled.cs:3275
 */
export const ChipCFD455JRGBVExtendProperty: t.Type<
  ChipCFD455JRGBVExtendProperty,
  ChipCFD455JRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD455JRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455JRGBVExtendProperty') }),
  ],
  'ChipCFD455JRGBVExtendProperty',
);
export interface ChipCFD455JRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD455JExtendProperty;
  GreenProperty?: ChipCFD455JExtendProperty;
  BlueProperty?: ChipCFD455JExtendProperty;
  VRedProperty?: ChipCFD455JExtendProperty;
  IsUseNewModule?: boolean;
  IsOpenLowGrayOptimize?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  GainMappingScale?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipCFD455JRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD455JExtendPropertyEncoded;
  GreenProperty?: ChipCFD455JExtendPropertyEncoded;
  BlueProperty?: ChipCFD455JExtendPropertyEncoded;
  VRedProperty?: ChipCFD455JExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsOpenLowGrayOptimize?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  GainMappingScale?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipCFD455JRGBVExtendProperty extends ChipCFD455JRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD455JRGBVExtendProperty';
}
export interface ChipCFD455JRGBVExtendPropertyEncoded extends ChipCFD455JRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD455JRGBVExtendProperty';
}
