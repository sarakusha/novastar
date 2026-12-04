import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16158ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #59845
      RLowAshImprovement: common.UInt8, // #59858
      GLowAshImprovement: common.UInt8, // #59871
      BLowAshImprovement: common.UInt8, // #59884
      OpenDetection: common.Bool, // #59897
      REnableOpenInspection: common.Bool, // #59910
      GEnableOpenInspection: common.Bool, // #59923
      BEnableOpenInspection: common.Bool, // #59936
      RLowAshPitsImprove: common.UInt8, // #59949
      GLowAshPitsImprove: common.UInt8, // #59962
      BLowAshPitsImprove: common.UInt8, // #59975
      RDimInterval: common.UInt8, // #59988
      GDimInterval: common.UInt8, // #60001
      BDimInterval: common.UInt8, // #60014
      RDimCompensation: common.UInt8, // #60027
      GDimCompensation: common.UInt8, // #60040
      BDimCompensation: common.UInt8, // #60053
      RedRegValueConfigFirst: common.UInt16, // #60066
      GreenRegValueConfigFirst: common.UInt16, // #60079
      BlueRegValueConfigFirst: common.UInt16, // #60092
      VRedRegValueConfigFirst: common.UInt16, // #60105
      RedRegValueConfigSecond: common.UInt16, // #60118
      GreenRegValueConfigSecond: common.UInt16, // #60131
      BlueRegValueConfigSecond: common.UInt16, // #60144
      VRedRegValueConfigSecond: common.UInt16, // #60157
    }),
  ],
  'ChipSM16158ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16158ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59793
 */
export const ChipSM16158ExtendProperty = t.intersection(
  [
    ChipSM16158ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16158ExtendProperty') }),
  ],
  'ChipSM16158ExtendProperty',
);
export interface ChipSM16158ExtendProperty extends t.TypeOf<typeof ChipSM16158ExtendProperty> {}
