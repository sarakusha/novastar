import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD335BExtendProperty,
  ChipCFD335BExtendPropertyEncoded,
} from './ChipCFD335BExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD335BRGBVExtendPropertyBase: t.Type<
  ChipCFD335BRGBVExtendPropertyBase,
  ChipCFD335BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD335BExtendProperty, // #3350
      GreenProperty: ChipCFD335BExtendProperty, // #3352
      BlueProperty: ChipCFD335BExtendProperty, // #3354
      VRedProperty: ChipCFD335BExtendProperty, // #3356
      GclkToDclkNum: common.UInt8, // #3370
      SubField: common.UInt8, // #3397
      GrayDepth: common.UInt8, // #3415
      IsAdvancedMode: common.Bool, // #3437
      IsOpenLowGrayOptimize: common.Bool, // #3449
      IsUseNewModule: common.Bool, // #3461
      PLLFreqDivision: common.UInt8, // #3463
      PLLFreqDoubling: common.UInt8, // #3475
      OpenCircuitDetectionSuspends: common.Bool, // #3487
      PointDetectParameter, // #3499
      GainMappingScale: common.Int32, // #3546
      SpecialDataLen: common.Int32, // #3561
      SpecialRegisterAddr: common.UInt32, // #3563
    }),
  ],
  'ChipCFD335BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD335BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD335B.decompiled.cs:3343
 */
export const ChipCFD335BRGBVExtendProperty: t.Type<
  ChipCFD335BRGBVExtendProperty,
  ChipCFD335BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD335BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD335BRGBVExtendProperty') }),
  ],
  'ChipCFD335BRGBVExtendProperty',
);
export interface ChipCFD335BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD335BExtendProperty;
  GreenProperty?: ChipCFD335BExtendProperty;
  BlueProperty?: ChipCFD335BExtendProperty;
  VRedProperty?: ChipCFD335BExtendProperty;
  GclkToDclkNum?: number;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsOpenLowGrayOptimize?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  OpenCircuitDetectionSuspends?: boolean;
  PointDetectParameter?: PointDetectParameter;
  GainMappingScale?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD335BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD335BExtendPropertyEncoded;
  GreenProperty?: ChipCFD335BExtendPropertyEncoded;
  BlueProperty?: ChipCFD335BExtendPropertyEncoded;
  VRedProperty?: ChipCFD335BExtendPropertyEncoded;
  GclkToDclkNum?: number;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsOpenLowGrayOptimize?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  OpenCircuitDetectionSuspends?: boolean;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  GainMappingScale?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD335BRGBVExtendProperty extends ChipCFD335BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD335BRGBVExtendProperty';
}
export interface ChipCFD335BRGBVExtendPropertyEncoded extends ChipCFD335BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD335BRGBVExtendProperty';
}
