import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipHX8964ExtendProperty } from './ChipHX8964ExtendProperty'; // import
export const ChipHx8964RgbvExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_13,
    }),
    t.partial({
      RedProperty: ChipHX8964ExtendProperty, // #3480
      GreenProperty: ChipHX8964ExtendProperty, // #3482
      BlueProperty: ChipHX8964ExtendProperty, // #3484
      VRedProperty: ChipHX8964ExtendProperty, // #3486
      IsAdvancedMode: common.Bool, // #3505
      SubField: common.UInt8, // #3517
      GrayDepth: common.UInt8, // #3538
      IsUseNewModule: common.Bool, // #3562
      SpecialDataLen: common.Int32, // #3564
      SpecialRegisterAddr: common.UInt32, // #3566
      RemoveBadPoint: common.Bool, // #3568
      M: common.UInt8, // #3582
      N: common.UInt8, // #3603
      P: common.UInt8, // #3624
      StaticPower: common.Bool, // #3638
      MoverPower: common.Bool, // #3652
      FirstDataLen: common.Int32, // #3738
      FirstStartIndex: common.Int32, // #3740
      FirstRegisterAddr: common.Int32, // #3742
      ErrRedGain: common.Int32, // #3744
      ErrGreenGain: common.Int32, // #3756
      ErrBlueGain: common.Int32,
    }),
  ],
  'ChipHx8964RgbvExtendPropertyBase',
);
/**
 * Codec for {@link ChipHx8964RgbvExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8964.decompiled.cs:3469
 */
export const ChipHx8964RgbvExtendProperty = t.intersection(
  [
    ChipHx8964RgbvExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHx8964RgbvExtendProperty') }),
  ],
  'ChipHx8964RgbvExtendProperty',
);
export interface ChipHx8964RgbvExtendProperty extends t.TypeOf<
  typeof ChipHx8964RgbvExtendProperty
> {
  RedProperty?: ChipHX8964ExtendProperty;
  GreenProperty?: ChipHX8964ExtendProperty;
  BlueProperty?: ChipHX8964ExtendProperty;
  VRedProperty?: ChipHX8964ExtendProperty;
}
