import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipCFD135AExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2218
      ChipLibVersion: common.UInt8, // #2220
      FirstRegValue: common.UInt16, // #2222
      CurrentGain: common.UInt16, // #2224
      ConstantCurrentPointSetting: common.UInt8, // #2236
      ConstantCurrentLevelSetting: common.UInt8, // #2248
      ResponseSetting: common.Bool, // #2260
      BlankLineStrength: common.UInt8, // #2272
      DoutMode: common.Bool, // #2284
    }),
  ],
  'ChipCFD135AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD135AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD135A.decompiled.cs:2215
 */
export const ChipCFD135AExtendProperty = t.intersection(
  [
    ChipCFD135AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD135AExtendProperty') }),
  ],
  'ChipCFD135AExtendProperty',
);
export interface ChipCFD135AExtendProperty extends t.TypeOf<typeof ChipCFD135AExtendProperty> {}
