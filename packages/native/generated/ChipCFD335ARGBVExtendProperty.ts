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
      RedProperty: ChipCFD335AExtendProperty, // #3319
      GreenProperty: ChipCFD335AExtendProperty, // #3321
      BlueProperty: ChipCFD335AExtendProperty, // #3323
      VRedProperty: ChipCFD335AExtendProperty, // #3325
      EnGCLKMutiRate: common.Bool, // #3350
      SubField: common.UInt8, // #3364
      GrayDepth: common.UInt8, // #3385
      IsAdvancedMode: common.Bool, // #3409
      IsUseNewModule: common.Bool, // #3421
      FirstDataLen: common.Int32, // #3423
      FirstStartIndex: common.Int32, // #3425
      FirstRegisterAddr: common.Int32, // #3427
      SecondDataLen: common.Int32, // #3429
      SecondStartIndex: common.Int32, // #3431
      SecondRegisterAddr: common.Int32, // #3433
      ThirdDataLen: common.Int32, // #3435
      ThirdDataStartIndex: common.Int32, // #3437
      ThirdRegisterAddr: common.Int32, // #3439
      FourthDataLen: common.Int32, // #3441
      FourthStartIndex: common.Int32, // #3443
      FourthRegisterAddr: common.Int32, // #3445
    }),
  ],
  'ChipCFD335ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD335ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD335A.decompiled.cs:3314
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
