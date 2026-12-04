import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipTL3102UDExtendProperty,
  ChipTL3102UDExtendPropertyEncoded,
} from './ChipTL3102UDExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTL3102UDRGBVExtendPropertyBase: t.Type<
  ChipTL3102UDRGBVExtendPropertyBase,
  ChipTL3102UDRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7,
    }),
    t.partial({
      RedProperty: ChipTL3102UDExtendProperty, // #104
      GreenProperty: ChipTL3102UDExtendProperty, // #106
      BlueProperty: ChipTL3102UDExtendProperty, // #108
      VRedProperty: ChipTL3102UDExtendProperty, // #110
      IsUseNewModule: common.Bool, // #114
      ChipLibVersion: common.UInt8, // #116
      PatrNumPerRef: common.UInt8, // #135
      GrayDepth: common.UInt8, // #183
      FirstDataLen: common.Int32, // #204
      FirstStartIndex: common.Int32, // #206
      FirstRegisterAddr: common.Int32, // #208
      SpecialDataLen: common.Int32, // #210
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipTL3102UDRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTL3102UDRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTL3102UD.decompiled.cs:97
 */
export const ChipTL3102UDRGBVExtendProperty: t.Type<
  ChipTL3102UDRGBVExtendProperty,
  ChipTL3102UDRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTL3102UDRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTL3102UDRGBVExtendProperty') }),
  ],
  'ChipTL3102UDRGBVExtendProperty',
);
export interface ChipTL3102UDRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipTL3102UDExtendProperty;
  GreenProperty?: ChipTL3102UDExtendProperty;
  BlueProperty?: ChipTL3102UDExtendProperty;
  VRedProperty?: ChipTL3102UDExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  PatrNumPerRef?: number;
  GrayDepth?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipTL3102UDRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipTL3102UDExtendPropertyEncoded;
  GreenProperty?: ChipTL3102UDExtendPropertyEncoded;
  BlueProperty?: ChipTL3102UDExtendPropertyEncoded;
  VRedProperty?: ChipTL3102UDExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  PatrNumPerRef?: number;
  GrayDepth?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipTL3102UDRGBVExtendProperty extends ChipTL3102UDRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTL3102UDRGBVExtendProperty';
}
export interface ChipTL3102UDRGBVExtendPropertyEncoded extends ChipTL3102UDRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTL3102UDRGBVExtendProperty';
}
