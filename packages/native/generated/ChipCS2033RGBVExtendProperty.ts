import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCS2033ExtendProperty,
  ChipCS2033ExtendPropertyEncoded,
} from './ChipCS2033ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2033RGBVExtendPropertyBase: t.Type<
  ChipCS2033RGBVExtendPropertyBase,
  ChipCS2033RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCS2033ExtendProperty, // #3355
      GreenProperty: ChipCS2033ExtendProperty, // #3357
      BlueProperty: ChipCS2033ExtendProperty, // #3359
      VRedProperty: ChipCS2033ExtendProperty, // #3361
      EnGCLKMutiRate: common.Bool, // #3386
      SubField: common.UInt8, // #3400
      GrayDepth: common.UInt8, // #3421
      IsAdvancedMode: common.Bool, // #3445
      IsUseNewModule: common.Bool, // #3457
      FirstDataLen: common.Int32, // #3459
      FirstStartIndex: common.Int32, // #3461
      FirstRegisterAddr: common.Int32, // #3463
      SecondDataLen: common.Int32, // #3465
      SecondStartIndex: common.Int32, // #3467
      SecondRegisterAddr: common.Int32, // #3469
      ThirdDataLen: common.Int32, // #3471
      ThirdDataStartIndex: common.Int32, // #3473
      ThirdRegisterAddr: common.Int32, // #3475
      FourthDataLen: common.Int32, // #3477
      FourthStartIndex: common.Int32, // #3479
      FourthRegisterAddr: common.Int32, // #3481
    }),
  ],
  'ChipCS2033RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2033RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2033.decompiled.cs:3350
 */
export const ChipCS2033RGBVExtendProperty: t.Type<
  ChipCS2033RGBVExtendProperty,
  ChipCS2033RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2033RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2033RGBVExtendProperty') }),
  ],
  'ChipCS2033RGBVExtendProperty',
);
export interface ChipCS2033RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCS2033ExtendProperty;
  GreenProperty?: ChipCS2033ExtendProperty;
  BlueProperty?: ChipCS2033ExtendProperty;
  VRedProperty?: ChipCS2033ExtendProperty;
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
export interface ChipCS2033RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCS2033ExtendPropertyEncoded;
  GreenProperty?: ChipCS2033ExtendPropertyEncoded;
  BlueProperty?: ChipCS2033ExtendPropertyEncoded;
  VRedProperty?: ChipCS2033ExtendPropertyEncoded;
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
export interface ChipCS2033RGBVExtendProperty extends ChipCS2033RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2033RGBVExtendProperty';
}
export interface ChipCS2033RGBVExtendPropertyEncoded extends ChipCS2033RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2033RGBVExtendProperty';
}
