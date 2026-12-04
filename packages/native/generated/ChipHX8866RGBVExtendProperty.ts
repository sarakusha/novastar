import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipHX8866ExtendProperty } from './ChipHX8866ExtendProperty'; // import
export const ChipHX8866RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_11,
    }),
    t.partial({
      RedProperty: ChipHX8866ExtendProperty, // #3481
      GreenProperty: ChipHX8866ExtendProperty, // #3483
      BlueProperty: ChipHX8866ExtendProperty, // #3485
      VRedProperty: ChipHX8866ExtendProperty, // #3487
      IsAdvancedMode: common.Bool, // #3512
      SubField: common.UInt8, // #3524
      GrayDepth: common.UInt8, // #3545
      IsUseNewModule: common.Bool, // #3569
      SpecialDataLen: common.Int32, // #3571
      SpecialRegisterAddr: common.UInt32, // #3573
      RemoveBadPoint: common.Bool, // #3575
      M: common.UInt8, // #3590
      N: common.UInt8, // #3611
      P: common.UInt8, // #3632
      FirstDataLen: common.Int32, // #3727
      FirstStartIndex: common.Int32, // #3729
      FirstRegisterAddr: common.Int32, // #3731
      ErrRedGain: common.Int32, // #3733
      ErrGreenGain: common.Int32, // #3745
      ErrBlueGain: common.Int32,
    }),
  ],
  'ChipHX8866RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8866RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8866.decompiled.cs:3474
 */
export const ChipHX8866RGBVExtendProperty = t.intersection(
  [
    ChipHX8866RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8866RGBVExtendProperty') }),
  ],
  'ChipHX8866RGBVExtendProperty',
);
export interface ChipHX8866RGBVExtendProperty extends t.TypeOf<
  typeof ChipHX8866RGBVExtendProperty
> {
  RedProperty?: ChipHX8866ExtendProperty;
  GreenProperty?: ChipHX8866ExtendProperty;
  BlueProperty?: ChipHX8866ExtendProperty;
  VRedProperty?: ChipHX8866ExtendProperty;
}
