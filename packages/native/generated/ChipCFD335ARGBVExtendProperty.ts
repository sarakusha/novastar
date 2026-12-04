import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD335AExtendProperty,
  ChipCFD335AExtendPropertyEncoded,
} from './ChipCFD335AExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD335ARGBVExtendPropertyBase: t.Type<
  ChipCFD335ARGBVExtendPropertyBase,
  ChipCFD335ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD335AExtendProperty, // #3336
      GreenProperty: ChipCFD335AExtendProperty, // #3338
      BlueProperty: ChipCFD335AExtendProperty, // #3340
      VRedProperty: ChipCFD335AExtendProperty, // #3342
      IsOpenLowGrayOptimize: common.Bool, // #3367
      EnGCLKMutiRate: common.Bool, // #3379
      SubField: common.UInt8, // #3393
      GrayDepth: common.UInt8, // #3414
      IsAdvancedMode: common.Bool, // #3438
      IsUseNewModule: common.Bool, // #3450
      FirstDataLen: common.Int32, // #3452
      FirstStartIndex: common.Int32, // #3454
      FirstRegisterAddr: common.Int32, // #3456
      SecondDataLen: common.Int32, // #3458
      SecondStartIndex: common.Int32, // #3460
      SecondRegisterAddr: common.Int32, // #3462
      ThirdDataLen: common.Int32, // #3464
      ThirdDataStartIndex: common.Int32, // #3466
      ThirdRegisterAddr: common.Int32, // #3468
      FourthDataLen: common.Int32, // #3470
      FourthStartIndex: common.Int32, // #3472
      FourthRegisterAddr: common.Int32, // #3474
    }),
  ],
  'ChipCFD335ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD335ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD335A.decompiled.cs:3331
 */
export const ChipCFD335ARGBVExtendProperty: t.Type<
  ChipCFD335ARGBVExtendProperty,
  ChipCFD335ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD335ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD335ARGBVExtendProperty') }),
  ],
  'ChipCFD335ARGBVExtendProperty',
);
export interface ChipCFD335ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD335AExtendProperty;
  GreenProperty?: ChipCFD335AExtendProperty;
  BlueProperty?: ChipCFD335AExtendProperty;
  VRedProperty?: ChipCFD335AExtendProperty;
  IsOpenLowGrayOptimize?: boolean;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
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
}
export interface ChipCFD335ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD335AExtendPropertyEncoded;
  GreenProperty?: ChipCFD335AExtendPropertyEncoded;
  BlueProperty?: ChipCFD335AExtendPropertyEncoded;
  VRedProperty?: ChipCFD335AExtendPropertyEncoded;
  IsOpenLowGrayOptimize?: boolean;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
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
}
export interface ChipCFD335ARGBVExtendProperty extends ChipCFD335ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD335ARGBVExtendProperty';
}
export interface ChipCFD335ARGBVExtendPropertyEncoded extends ChipCFD335ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD335ARGBVExtendProperty';
}
