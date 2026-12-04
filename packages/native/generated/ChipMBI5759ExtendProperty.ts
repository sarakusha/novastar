import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5759CustomExtendProperty } from './ChipMBI5759CustomExtendProperty'; // import
import { ChipMBI5759GRGBExtendProperty } from './ChipMBI5759GRGBExtendProperty'; // import
export const ChipMBI5759ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      GRGBExtendProperty: ChipMBI5759GRGBExtendProperty, // #1515
      CustomExtendProperty: ChipMBI5759CustomExtendProperty, // #1517
      IsUseNewModule: common.Bool, // #1525
      ChipLibVersion: common.UInt8, // #1529
      SpecialDataLen: common.Int32, // #1541
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5759ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5759ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5759.decompiled.cs:1512
 */
export const ChipMBI5759ExtendProperty = t.intersection(
  [
    ChipMBI5759ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5759ExtendProperty') }),
  ],
  'ChipMBI5759ExtendProperty',
);
export interface ChipMBI5759ExtendProperty extends t.TypeOf<typeof ChipMBI5759ExtendProperty> {
  GRGBExtendProperty?: ChipMBI5759GRGBExtendProperty;
  CustomExtendProperty?: ChipMBI5759CustomExtendProperty;
}
