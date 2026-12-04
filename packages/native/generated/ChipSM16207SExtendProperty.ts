import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16207SExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REliminateAfterLow1: common.UInt8_5, // #59531
      GEliminateAfterLow1: common.UInt8_5, // #59544
      BEliminateAfterLow1: common.UInt8_5, // #59557
      RDimCompensation: common.UInt8_3, // #59570
      GDimCompensation: common.UInt8_3, // #59583
      BDimCompensation: common.UInt8_3, // #59635
      REliminateAfterLow2: common.UInt8_5, // #59648
      GEliminateAfterLow2: common.UInt8_5, // #59661
      BEliminateAfterLow2: common.UInt8_5,
    }),
    t.partial({
      RLowAshImprovement: common.UInt8, // #59609
      GLowAshImprovement: common.UInt8, // #59622
      BLowAshImprovement: common.UInt8, // #59674
      IsAdvancedMode: common.Bool, // #59687
      RedRegValueConfigFirst: common.UInt16, // #59700
      GreenRegValueConfigFirst: common.UInt16, // #59713
      BlueRegValueConfigFirst: common.UInt16, // #59726
      VRedRegValueConfigFirst: common.UInt16,
    }),
  ],
  'ChipSM16207SExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16207SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59495
 */
export const ChipSM16207SExtendProperty = t.intersection(
  [
    ChipSM16207SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16207SExtendProperty') }),
  ],
  'ChipSM16207SExtendProperty',
);
export interface ChipSM16207SExtendProperty extends t.TypeOf<typeof ChipSM16207SExtendProperty> {}
