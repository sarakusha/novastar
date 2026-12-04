import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8932ExtendProperty,
  ChipHX8932ExtendPropertyEncoded,
} from './ChipHX8932ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8932RgbvExtendPropertyBase: t.Type<
  ChipHX8932RgbvExtendPropertyBase,
  ChipHX8932RgbvExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8932.decompiled.cs:2912
 */
export const ChipHX8932RgbvExtendProperty: t.Type<
  ChipHX8932RgbvExtendProperty,
  ChipHX8932RgbvExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8932RgbvExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8932RgbvExtendProperty') }),
  ],
  'ChipHX8932RgbvExtendProperty',
);
export interface ChipHX8932RgbvExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  FirstRegData?: Uint8Array;
  SecondRegData?: Uint8Array;
  FirstRegisterAddr?: number;
  SecondRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  RedProperty?: ChipHX8932ExtendProperty;
  GreenProperty?: ChipHX8932ExtendProperty;
  BlueProperty?: ChipHX8932ExtendProperty;
  VRedProperty?: ChipHX8932ExtendProperty;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipHX8932RgbvExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  FirstRegData?: string;
  SecondRegData?: string;
  FirstRegisterAddr?: number;
  SecondRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  RedProperty?: ChipHX8932ExtendPropertyEncoded;
  GreenProperty?: ChipHX8932ExtendPropertyEncoded;
  BlueProperty?: ChipHX8932ExtendPropertyEncoded;
  VRedProperty?: ChipHX8932ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipHX8932RgbvExtendProperty extends ChipHX8932RgbvExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8932RgbvExtendProperty';
}
export interface ChipHX8932RgbvExtendPropertyEncoded extends ChipHX8932RgbvExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8932RgbvExtendProperty';
}
