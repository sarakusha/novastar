import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipLD1074ExtendProperty,
  ChipLD1074ExtendPropertyEncoded,
} from './ChipLD1074ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipLD1074RGBVExtendPropertyBase: t.Type<
  ChipLD1074RGBVExtendPropertyBase,
  ChipLD1074RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipLD1074ExtendProperty, // #174
      GreenProperty: ChipLD1074ExtendProperty, // #176
      BlueProperty: ChipLD1074ExtendProperty, // #178
      VRedProperty: ChipLD1074ExtendProperty, // #180
      IsUseNewModule: common.Bool, // #186
      ChipLibVersion: common.UInt8, // #188
      IsAdvancedMode: common.Bool, // #190
      FirstDataLen: common.Int32, // #202
      FirstStartIndex: common.Int32, // #204
      FirstRegisterAddr: common.Int32, // #206
    }),
  ],
  'ChipLD1074RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipLD1074RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLD1074.decompiled.cs:169
 */
export const ChipLD1074RGBVExtendProperty: t.Type<
  ChipLD1074RGBVExtendProperty,
  ChipLD1074RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLD1074RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLD1074RGBVExtendProperty') }),
  ],
  'ChipLD1074RGBVExtendProperty',
);
export interface ChipLD1074RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipLD1074ExtendProperty;
  GreenProperty?: ChipLD1074ExtendProperty;
  BlueProperty?: ChipLD1074ExtendProperty;
  VRedProperty?: ChipLD1074ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipLD1074RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipLD1074ExtendPropertyEncoded;
  GreenProperty?: ChipLD1074ExtendPropertyEncoded;
  BlueProperty?: ChipLD1074ExtendPropertyEncoded;
  VRedProperty?: ChipLD1074ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipLD1074RGBVExtendProperty extends ChipLD1074RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipLD1074RGBVExtendProperty';
}
export interface ChipLD1074RGBVExtendPropertyEncoded extends ChipLD1074RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLD1074RGBVExtendProperty';
}
