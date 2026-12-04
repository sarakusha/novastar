import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP5125HCommonExtendProperty,
  ChipDP5125HCommonExtendPropertyEncoded,
} from './ChipDP5125HCommonExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP5125HCommonRGBVExtendPropertyBase: t.Type<
  ChipDP5125HCommonRGBVExtendPropertyBase,
  ChipDP5125HCommonRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_1,
    }),
    t.partial({
      RedProperty: ChipDP5125HCommonExtendProperty, // #99
      GreenProperty: ChipDP5125HCommonExtendProperty, // #101
      BlueProperty: ChipDP5125HCommonExtendProperty, // #103
      VRedProperty: ChipDP5125HCommonExtendProperty, // #107
      IsUseNewModule: common.Bool, // #113
      ChipLibVersion: common.UInt8, // #115
      IsAdvancedMode: common.Bool, // #117
      DclkIsSingleOrDouble: common.Bool, // #133
      SpecialDataLen: common.Int32, // #135
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipDP5125HCommonRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP5125HCommonRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP5125HCommon.decompiled.cs:96
 */
export const ChipDP5125HCommonRGBVExtendProperty: t.Type<
  ChipDP5125HCommonRGBVExtendProperty,
  ChipDP5125HCommonRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP5125HCommonRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP5125HCommonRGBVExtendProperty') }),
  ],
  'ChipDP5125HCommonRGBVExtendProperty',
);
export interface ChipDP5125HCommonRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP5125HCommonExtendProperty;
  GreenProperty?: ChipDP5125HCommonExtendProperty;
  BlueProperty?: ChipDP5125HCommonExtendProperty;
  VRedProperty?: ChipDP5125HCommonExtendProperty;
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  DclkIsSingleOrDouble?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipDP5125HCommonRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP5125HCommonExtendPropertyEncoded;
  GreenProperty?: ChipDP5125HCommonExtendPropertyEncoded;
  BlueProperty?: ChipDP5125HCommonExtendPropertyEncoded;
  VRedProperty?: ChipDP5125HCommonExtendPropertyEncoded;
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  DclkIsSingleOrDouble?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipDP5125HCommonRGBVExtendProperty extends ChipDP5125HCommonRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP5125HCommonRGBVExtendProperty';
}
export interface ChipDP5125HCommonRGBVExtendPropertyEncoded extends ChipDP5125HCommonRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP5125HCommonRGBVExtendProperty';
}
