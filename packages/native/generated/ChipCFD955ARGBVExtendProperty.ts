import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCFD955AExtendProperty } from './ChipCFD955AExtendProperty'; // import
export const ChipCFD955ARGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD955AExtendProperty, // #4150
      GreenProperty: ChipCFD955AExtendProperty, // #4152
      BlueProperty: ChipCFD955AExtendProperty, // #4154
      VRedProperty: ChipCFD955AExtendProperty, // #4156
      SubField: common.UInt8, // #4181
      GrayDepth: common.UInt8, // #4202
      IsAdvancedMode: common.Bool, // #4226
      IsUseNewModule: common.Bool, // #4238
      PLLFreqDivision: common.UInt8, // #4240
      PLLFreqDoubling: common.UInt8, // #4254
      SpecialDataLen: common.Int32, // #4339
      SpecialRegisterAddr: common.UInt32, // #4341
    }),
  ],
  'ChipCFD955ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955A.decompiled.cs:4143
 */
export const ChipCFD955ARGBVExtendProperty = t.intersection(
  [
    ChipCFD955ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955ARGBVExtendProperty') }),
  ],
  'ChipCFD955ARGBVExtendProperty',
);
export interface ChipCFD955ARGBVExtendProperty extends t.TypeOf<
  typeof ChipCFD955ARGBVExtendProperty
> {
  RedProperty?: ChipCFD955AExtendProperty;
  GreenProperty?: ChipCFD955AExtendProperty;
  BlueProperty?: ChipCFD955AExtendProperty;
  VRedProperty?: ChipCFD955AExtendProperty;
}
