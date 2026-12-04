import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ChipSM16017SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57938
 */
export const ChipSM16017SExtendProperty = t.intersection(
  [
    t.type({
      REliminateAfterLow: common.UInt8_5, // #57968
      GEliminateAfterLow: common.UInt8_5, // #57981
      BEliminateAfterLow: common.UInt8_5, // #58007
      GDimCompensation: common.UInt8_3, // #58020
      BDimCompensation: common.UInt8_3, // #58033
      RLowAshImprovement: common.withDefault(common.UInt8, 6), // #58046
      GLowAshImprovement: common.UInt8_7, // #58059
      BLowAshImprovement: common.UInt8_7, // #58085
      RedRegValueConfigFirst: common.UInt16_41728, // #58098
      GreenRegValueConfigFirst: common.UInt16_44932, // #58111
      BlueRegValueConfigFirst: common.UInt16_44932, // #58124
      VRedRegValueConfigFirst: common.UInt16_41728,
    }),
    t.partial({
      RDimCompensation: common.UInt8, // #58072
      IsAdvancedMode: common.Bool,
    }),
  ],
  'ChipSM16017SExtendProperty',
);
export interface ChipSM16017SExtendProperty extends t.TypeOf<typeof ChipSM16017SExtendProperty> {}
