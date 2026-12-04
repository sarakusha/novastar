import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCFD555BExtendProperty } from './ChipCFD555BExtendProperty'; // import
export const ChipCFD555BRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD555BExtendProperty, // #3907
      GreenProperty: ChipCFD555BExtendProperty, // #3909
      BlueProperty: ChipCFD555BExtendProperty, // #3911
      VRedProperty: ChipCFD555BExtendProperty, // #3913
      SubField: common.UInt8, // #3950
      GrayDepth: common.UInt8, // #3968
      IsAdvancedMode: common.Bool, // #3990
      IsUseNewModule: common.Bool, // #4002
      PLLFreqDivision: common.UInt8, // #4004
      PLLFreqDoubling: common.UInt8, // #4016
      SpecialDataLen: common.Int32, // #4099
      SpecialRegisterAddr: common.UInt32, // #4101
    }),
  ],
  'ChipCFD555BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD555BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD555B.decompiled.cs:3902
 */
export const ChipCFD555BRGBVExtendProperty = t.intersection(
  [
    ChipCFD555BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD555BRGBVExtendProperty') }),
  ],
  'ChipCFD555BRGBVExtendProperty',
);
export interface ChipCFD555BRGBVExtendProperty extends t.TypeOf<
  typeof ChipCFD555BRGBVExtendProperty
> {
  RedProperty?: ChipCFD555BExtendProperty;
  GreenProperty?: ChipCFD555BExtendProperty;
  BlueProperty?: ChipCFD555BExtendProperty;
  VRedProperty?: ChipCFD555BExtendProperty;
}
