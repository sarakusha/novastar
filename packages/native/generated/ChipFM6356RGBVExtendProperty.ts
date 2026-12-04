import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6356ExtendProperty,
  ChipFM6356ExtendPropertyEncoded,
} from './ChipFM6356ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6356RGBVExtendPropertyBase: t.Type<
  ChipFM6356RGBVExtendPropertyBase,
  ChipFM6356RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipFM6356ExtendProperty, // #281
      GreenProperty: ChipFM6356ExtendProperty, // #283
      BlueProperty: ChipFM6356ExtendProperty, // #285
      VRedProperty: ChipFM6356ExtendProperty, // #287
      IsAdvancedModel: common.Bool, // #293
      EnhancedModeGrade: common.UInt8, // #305
      ScanCount: common.UInt8, // #317
      SubFields: common.UInt8, // #331
      IsAberrationOptimize: common.Bool, // #346
      LowAshPitsImprove: common.UInt8, // #360
      IsStarSwipPoint: common.Bool, // #374
      IsUseNewModule: common.Bool, // #388
      ChipLibVersion: common.UInt8, // #390
      ThirdDataLen: common.Int32, // #481
      ThirdDataStartIndex: common.Int32, // #483
      ThirdRegisterAddr: common.Int32, // #485
      FourthDataLen: common.Int32, // #487
      FourthStartIndex: common.Int32, // #489
      FourthRegisterAddr: common.Int32, // #491
      FifthDataLen: common.Int32, // #493
      FifthStartIndex: common.Int32, // #495
      FifthRegisterAddr: common.Int32, // #497
    }),
  ],
  'ChipFM6356RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6356RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6356.decompiled.cs:274
 */
export const ChipFM6356RGBVExtendProperty: t.Type<
  ChipFM6356RGBVExtendProperty,
  ChipFM6356RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6356RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6356RGBVExtendProperty') }),
  ],
  'ChipFM6356RGBVExtendProperty',
);
export interface ChipFM6356RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipFM6356ExtendProperty;
  GreenProperty?: ChipFM6356ExtendProperty;
  BlueProperty?: ChipFM6356ExtendProperty;
  VRedProperty?: ChipFM6356ExtendProperty;
  IsAdvancedModel?: boolean;
  EnhancedModeGrade?: number;
  ScanCount?: number;
  SubFields?: number;
  IsAberrationOptimize?: boolean;
  LowAshPitsImprove?: number;
  IsStarSwipPoint?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
}
export interface ChipFM6356RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipFM6356ExtendPropertyEncoded;
  GreenProperty?: ChipFM6356ExtendPropertyEncoded;
  BlueProperty?: ChipFM6356ExtendPropertyEncoded;
  VRedProperty?: ChipFM6356ExtendPropertyEncoded;
  IsAdvancedModel?: boolean;
  EnhancedModeGrade?: number;
  ScanCount?: number;
  SubFields?: number;
  IsAberrationOptimize?: boolean;
  LowAshPitsImprove?: number;
  IsStarSwipPoint?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
}
export interface ChipFM6356RGBVExtendProperty extends ChipFM6356RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6356RGBVExtendProperty';
}
export interface ChipFM6356RGBVExtendPropertyEncoded extends ChipFM6356RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6356RGBVExtendProperty';
}
