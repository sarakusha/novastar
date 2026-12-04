import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipDM413ExtendProperty, ChipDM413ExtendPropertyEncoded } from './ChipDM413ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDM413RGBVExtendPropertyBase: t.Type<
  ChipDM413RGBVExtendPropertyBase,
  ChipDM413RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipDM413ExtendProperty, // #84
      GreenProperty: ChipDM413ExtendProperty, // #86
      BlueProperty: ChipDM413ExtendProperty, // #88
      IsUseNewModule: common.Bool, // #90
      ChipLibVersion: common.UInt8, // #92
      FirstDataLen: common.Int32, // #94
      FirstStartIndex: common.Int32, // #96
      FirstRegisterAddr: common.Int32, // #98
    }),
  ],
  'ChipDM413RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDM413RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDM413.decompiled.cs:77
 */
export const ChipDM413RGBVExtendProperty: t.Type<
  ChipDM413RGBVExtendProperty,
  ChipDM413RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDM413RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDM413RGBVExtendProperty') }),
  ],
  'ChipDM413RGBVExtendProperty',
);
export interface ChipDM413RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDM413ExtendProperty;
  GreenProperty?: ChipDM413ExtendProperty;
  BlueProperty?: ChipDM413ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipDM413RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDM413ExtendPropertyEncoded;
  GreenProperty?: ChipDM413ExtendPropertyEncoded;
  BlueProperty?: ChipDM413ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipDM413RGBVExtendProperty extends ChipDM413RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDM413RGBVExtendProperty';
}
export interface ChipDM413RGBVExtendPropertyEncoded extends ChipDM413RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDM413RGBVExtendProperty';
}
