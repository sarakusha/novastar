import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16027ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #60344
      RVanishingStrength: common.UInt8, // #60357
      GVanishingStrength: common.UInt8, // #60370
      BVanishingStrength: common.UInt8, // #60383
      RLowAshPitsImprove: common.UInt8, // #60396
      GLowAshPitsImprove: common.UInt8, // #60409
      BLowAshPitsImprove: common.UInt8, // #60422
      RLowAshImprovement: common.UInt8, // #60435
      GLowAshImprovement: common.UInt8, // #60448
      BLowAshImprovement: common.UInt8, // #60461
      RedRegValueConfigFirst: common.UInt16, // #60474
      GreenRegValueConfigFirst: common.UInt16, // #60487
      BlueRegValueConfigFirst: common.UInt16, // #60500
      VRedRegValueConfigFirst: common.UInt16, // #60513
    }),
  ],
  'ChipSM16027ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16027ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:60314
 */
export const ChipSM16027ExtendProperty = t.intersection(
  [
    ChipSM16027ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16027ExtendProperty') }),
  ],
  'ChipSM16027ExtendProperty',
);
export interface ChipSM16027ExtendProperty extends t.TypeOf<typeof ChipSM16027ExtendProperty> {}
