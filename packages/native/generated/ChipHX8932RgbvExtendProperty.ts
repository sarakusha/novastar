import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipHX8932ExtendProperty } from './ChipHX8932ExtendProperty'; // import
export const ChipHX8932RgbvExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_2,
    }),
    t.partial({
      FirstRegData: common.buffer_8, // #2919
      SecondRegData: common.buffer_8, // #2921
      FirstRegisterAddr: common.Int32, // #2925
      SecondRegisterAddr: common.Int32, // #2927
      FirstDataLen: common.Int32, // #2929
      FirstStartIndex: common.Int32, // #2931
      SecondDataLen: common.Int32, // #2933
      SecondStartIndex: common.Int32, // #2935
      RedProperty: ChipHX8932ExtendProperty, // #2937
      GreenProperty: ChipHX8932ExtendProperty, // #2939
      BlueProperty: ChipHX8932ExtendProperty, // #2941
      VRedProperty: ChipHX8932ExtendProperty, // #2943
      IsAdvancedMode: common.Bool, // #2948
      IsUseNewModule: common.Bool, // #2960
      SpecialDataLen: common.Int32, // #2962
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipHX8932RgbvExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8932RgbvExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8932.decompiled.cs:2910
 */
export const ChipHX8932RgbvExtendProperty = t.intersection(
  [
    ChipHX8932RgbvExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8932RgbvExtendProperty') }),
  ],
  'ChipHX8932RgbvExtendProperty',
);
export interface ChipHX8932RgbvExtendProperty extends t.TypeOf<
  typeof ChipHX8932RgbvExtendProperty
> {
  RedProperty?: ChipHX8932ExtendProperty;
  GreenProperty?: ChipHX8932ExtendProperty;
  BlueProperty?: ChipHX8932ExtendProperty;
  VRedProperty?: ChipHX8932ExtendProperty;
}
