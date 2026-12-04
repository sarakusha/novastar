import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipRT5977ExtendProperty } from './ChipRT5977ExtendProperty'; // import
export const ChipRT5977RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.withDefault(common.Int32, 94),
    }),
    t.partial({
      RedProperty: ChipRT5977ExtendProperty, // #1793
      GreenProperty: ChipRT5977ExtendProperty, // #1795
      BlueProperty: ChipRT5977ExtendProperty, // #1797
      VRedProperty: ChipRT5977ExtendProperty, // #1799
      IsUseNewModule: common.Bool, // #1801
      ChipLibVersion: common.UInt8, // #1803
      SpecialDataLen: common.Int32, // #1805
      SpecialRegisterAddr: common.UInt32, // #1807
      Scramble: common.UInt8, // #1892
      GclkTemp: common.UInt8, // #1926
      GrayDepth: common.UInt8, // #1938
      ScanType: common.UInt8, // #1952
      IsAdvancedMode: common.Bool,
    }),
  ],
  'ChipRT5977RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5977RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5977.decompiled.cs:1786
 */
export const ChipRT5977RGBVExtendProperty = t.intersection(
  [
    ChipRT5977RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5977RGBVExtendProperty') }),
  ],
  'ChipRT5977RGBVExtendProperty',
);
export interface ChipRT5977RGBVExtendProperty extends t.TypeOf<
  typeof ChipRT5977RGBVExtendProperty
> {
  RedProperty?: ChipRT5977ExtendProperty;
  GreenProperty?: ChipRT5977ExtendProperty;
  BlueProperty?: ChipRT5977ExtendProperty;
  VRedProperty?: ChipRT5977ExtendProperty;
}
