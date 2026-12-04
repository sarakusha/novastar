import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND2159ExtendProperty } from './ChipICND2159ExtendProperty'; // import
export const ChipICND2159RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND2159ExtendProperty, // #3303
      GreenProperty: ChipICND2159ExtendProperty, // #3305
      BlueProperty: ChipICND2159ExtendProperty, // #3307
      VRedProperty: ChipICND2159ExtendProperty, // #3309
      IsUseNewModule: common.Bool, // #3317
      PartNumRef: common.UInt8, // #3336
      IsAdvancedMode: common.Bool, // #3358
      IsRemoveBad: common.Bool, // #3370
      IsRemoveBadEnhancedMode: common.Bool, // #3384
      EnhancedModeGrade: common.UInt8, // #3396
      FirstDataLen: common.Int32, // #3408
      FirstStartIndex: common.Int32, // #3410
      FirstRegisterAddr: common.Int32, // #3412
      SecondDataLen: common.Int32, // #3414
      SecondStartIndex: common.Int32, // #3416
      SecondRegisterAddr: common.Int32, // #3418
      ThirdDataLen: common.Int32, // #3420
      ThirdDataStartIndex: common.Int32, // #3422
      ThirdRegisterAddr: common.Int32, // #3424
      FourthDataLen: common.Int32, // #3426
      FourthStartIndex: common.Int32, // #3428
      FourthRegisterAddr: common.Int32, // #3430
    }),
  ],
  'ChipICND2159RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2159RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2159.decompiled.cs:3298
 */
export const ChipICND2159RGBVExtendProperty = t.intersection(
  [
    ChipICND2159RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2159RGBVExtendProperty') }),
  ],
  'ChipICND2159RGBVExtendProperty',
);
export interface ChipICND2159RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND2159RGBVExtendProperty
> {
  RedProperty?: ChipICND2159ExtendProperty;
  GreenProperty?: ChipICND2159ExtendProperty;
  BlueProperty?: ChipICND2159ExtendProperty;
  VRedProperty?: ChipICND2159ExtendProperty;
}
