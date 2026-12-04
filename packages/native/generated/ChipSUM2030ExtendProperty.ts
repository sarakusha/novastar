import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSUM2030ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsOpenCircuitProtection: common.Bool_true,
    }),
    t.partial({
      IsCustomSecondChipReg: common.Bool, // #62352
      RedRegLowValue: common.UInt8, // #62365
      RedRegHighValue: common.UInt8, // #62378
      GreenRegLowValue: common.UInt8, // #62391
      GreenRegHighValue: common.UInt8, // #62404
      BlueRegLowValue: common.UInt8, // #62417
      BlueRegHighValue: common.UInt8, // #62430
      VRedRegLowValue: common.UInt8, // #62443
      VRedRegHighValue: common.UInt8,
    }),
  ],
  'ChipSUM2030ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2030ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62330
 */
export const ChipSUM2030ExtendProperty = t.intersection(
  [
    ChipSUM2030ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2030ExtendProperty') }),
  ],
  'ChipSUM2030ExtendProperty',
);
export interface ChipSUM2030ExtendProperty extends t.TypeOf<typeof ChipSUM2030ExtendProperty> {}
